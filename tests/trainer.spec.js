// A trainer battle comes every TRAINER_EVERY right answers, at the next question.
// The foe cannot be caught. A miss does not ask the question again.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer,reloadGame}=require('./helpers');


async function boot(page){
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await state(page,()=>{
    activeKid().name='Simon';
    const tm=activeTM();
    tm.level=60;tm.xp=-8000;st.pendingEvo=null;
    Math.random=()=>0.99;
    save();
  });
  return errors;
}

// One right answer short of a battle. The answer makes it due, and Next
// starts it.
async function dueBattle(page){
  await state(page,()=>{
    st.sinceBattle=TRAINER_EVERY-1;
    st.battleOwed=false;
    st.streak=0;
    st.review=[];
    st.pendingEvo=null;
    st.wild=null;
    st.wildEscape=false;
    st.warmup=null;
    st.trainer=null;
    st.phase='play';
    Math.random=()=>0.99;
    return loadQuestion();
  });
  await answer(page,true);
  expect(await state(page,()=>st.battleOwed)).toBe(true);
  await state(page,()=>{st.armAt=0;});
  await page.click('#nxt');
}

async function openBattle(page){
  await dueBattle(page);
  await expect(page.locator('#trainer-go')).toBeVisible();
  await page.click('#trainer-go');
  await expect(page.locator('.qtext')).toBeVisible();
}

test('every 20th right answer brings the next trainer in turn',async({page})=>{
  const errors=await boot(page);
  expect(await state(page,()=>TRAINER_EVERY)).toBe(20);
  // Nineteen right answers in, the next one is due but has not started.
  await state(page,()=>{st.sinceBattle=18;});
  await answer(page,true);
  expect(await state(page,()=>({since:st.sinceBattle,owed:st.battleOwed}))).toEqual({since:19,owed:false});
  await state(page,()=>{st.armAt=0;});
  await page.click('#nxt');
  await expect(page.locator('.qtext')).toBeVisible();
  // A wrong answer does not count.
  await answer(page,false);
  expect(await state(page,()=>st.sinceBattle)).toBe(19);
  await answer(page,true);
  // Due now, but the battle waits for Next. It never interrupts a question.
  expect(await state(page,()=>({since:st.sinceBattle,owed:st.battleOwed,phase:st.phase}))).toEqual({since:0,owed:true,phase:'play'});
  await state(page,()=>{st.armAt=0;});
  await page.click('#nxt');
  await expect(page.locator('#trainer-title')).toHaveText('Youngster Joey wants to battle!');
  await state(page,()=>{st.trainer.intro=false;st.trainer.over='lose';st.armAt=0;render();});
  await page.click('#trainer-map');
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>st.phase)).toBe('play');
  for(const name of ['Lass Mia','Bug Catcher Sam','Hiker Ben','Picnicker Liz','Youngster Joey']){
    await dueBattle(page);
    await expect(page.locator('#trainer-title')).toHaveText(`${name} wants to battle!`);
    await state(page,()=>{st.trainer.intro=false;st.trainer.over='lose';st.armAt=0;render();});
    await page.click('#trainer-map');
    await expect(page.locator('.qtext')).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('a warm-up holds an owed battle until it is over',async({page})=>{
  const errors=await boot(page);
  await state(page,()=>{
    st.battleOwed=true;
    st.warmup={sub:'math',home:2,tier:1,topic:'',queue:[0,1,2],at:0};
  });
  expect(await state(page,()=>battleReady())).toBe(false);
  await state(page,()=>{st.warmup=null;});
  expect(await state(page,()=>battleReady())).toBe(true);
  expect(errors).toEqual([]);
});

test('two hits win on question 2, and the prize is XP',async({page})=>{
  const errors=await boot(page);
  const items=await state(page,()=>({candy:st.items.candy,great:st.items.great}));
  await openBattle(page);
  await expect(page.locator('#trainer-card')).toContainText('Trainer Battle');
  await expect(page.locator('#trainer-q')).toHaveText('Question 1 of 3');
  await expect(page.locator('#trainer-mon')).toHaveText("Joey's Rattata");
  await state(page,()=>{st.streak=0;});
  const before=await state(page,()=>activeTM().xp);
  await answer(page,true);
  const afterHit=await state(page,()=>activeTM().xp);
  const firstPay=await state(page,()=>xpForStreak(1)+milestoneBonus(1));
  expect(afterHit-before).toBe(firstPay);
  await expect(page.locator('#trainer-hit')).toHaveText('Hit!');
  await expect(page.locator('#trainer-q')).toHaveText('Question 2 of 3');
  expect(await state(page,()=>st.trainer.hits)).toBe(1);
  await expect(page.locator('#trainer-hp')).toHaveAttribute('data-hp','1');
  await answer(page,true);
  const afterWin=await state(page,()=>activeTM().xp);
  const secondPay=await state(page,()=>xpForStreak(2)+milestoneBonus(2));
  expect(afterWin-afterHit-30).toBe(secondPay);
  await expect(page.locator('#trainer-result')).toContainText('You beat Youngster Joey!');
  await expect(page.locator('#trainer-result')).toContainText('Rattata is all tired out. Great math!');
  await expect(page.locator('#trainer-result')).toContainText('+30 XP');
  await expect(page.locator('#trainer-result')).not.toContainText('map');
  await expect(page.getByRole('button',{name:'Keep going'})).toBeVisible();
  expect(await state(page,()=>st.trainerWins)).toBe(1);
  expect(await state(page,()=>activeTM().xp)).toBe(afterWin);
  expect(await state(page,()=>st.team.some(t=>PKM[t.pi].n==='Rattata'))).toBe(false);
  expect(await state(page,()=>({candy:st.items.candy,great:st.items.great}))).toEqual(items);
  const left=await state(page,()=>st.armAt-Date.now());
  expect(left).toBeGreaterThan(500);
  expect(left).toBeLessThanOrEqual(800);
  await page.click('#trainer-map');
  expect(await state(page,()=>st.phase)).toBe('trainer');
  await state(page,()=>{st.armAt=0;});
  await page.click('#trainer-map');
  // Back to regular play, on a fresh question.
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>({phase:st.phase,trainer:st.trainer,cor:st.cor}))).toEqual({phase:'play',trainer:null,cor:false});
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data);
  expect(saved.v).toBe(1);
  expect(saved.trainerWins).toBe(1);
  expect(saved.trainerNext).toBe(1);
  expect(errors).toEqual([]);
});

test('a hit, a miss, and a hit wins on question 3',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await answer(page,true);
  await answer(page,false);
  await expect(page.locator('#trainer-praise')).toHaveText("You kept trying. That's how trainers get strong!");
  await page.click('#trainer-next');
  await expect(page.locator('#trainer-q')).toHaveText('Question 3 of 3');
  expect(await state(page,()=>st.trainer.hits)).toBe(1);
  await answer(page,true);
  await expect(page.locator('#trainer-result')).toContainText('You beat Youngster Joey!');
  expect(await state(page,()=>st.trainer.hits)).toBe(2);
  expect(errors).toEqual([]);
});

test('a miss shows that question\'s worked answer and cannot be tried again',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{
    const idx=QB.math[1].findIndex(q=>q[0]==='What is 2 + 3?');
    st.q=serveQuestion('math',1,idx,questionPname());
    st.tries=0;st.cor=false;st.helped=false;st.wrong=[];st.armAt=0;
    render();
  });
  await answer(page,false);
  await expect(page.locator('#trainer-worked')).toHaveText('Good try! 2 + 3 = 5.');
  await page.click('#trainer-next');
  await state(page,()=>{
    const idx=QB.math[1].findIndex(q=>q[0].includes('berries and ate'));
    st.q=serveQuestion('math',1,idx,questionPname());
    st.tries=0;st.cor=false;st.helped=false;st.wrong=[];st.armAt=0;
    st.trainer.miss=false;
    render();
  });
  await answer(page,false);
  await expect(page.locator('#trainer-worked')).toHaveText('Good try! The answer is 2.');
  await expect(page.locator('#trainer-praise')).toHaveText("You kept trying. That's how trainers get strong!");
  await expect(page.locator('#trainer-next')).toHaveText('Next');
  const tries=await state(page,()=>st.tries);
  await page.locator('.ans-btn').first().click({force:true});
  expect(await state(page,()=>st.tries)).toBe(tries);
  expect(await state(page,()=>st.trainer.hits)).toBe(0);
  expect(errors).toEqual([]);
});

test('help then a right answer is a hit, and the picture hint is allowed',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{
    const idx=QB.math[1].findIndex(q=>q[0]==='What is 2 + 3?');
    st.q=serveQuestion('math',1,idx,questionPname());
    st.tries=0;st.cor=false;st.helped=false;st.wrong=[];st.armAt=0;
    render();
  });
  await state(page,()=>askForHelp());
  await expect(page.locator('.help-box')).toBeVisible();
  for(const size of [{width:768,height:1024},{width:390,height:844}]){
    await page.setViewportSize(size);
    const small=await page.evaluate(()=>{
      const root=document.getElementById('game');
      const out=[];
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      let node;const seen=new Set();
      while((node=walker.nextNode())){
        if(!node.textContent||!node.textContent.trim())continue;
        const el=node.parentElement;
        if(!el||seen.has(el)||el.closest('.hdr'))continue;
        seen.add(el);
        const s=getComputedStyle(el);
        if(s.display==='none'||s.visibility==='hidden')continue;
        const r=el.getBoundingClientRect();
        if(r.width<2||r.height<2)continue;
        const px=parseFloat(s.fontSize);
        if(px<18)out.push(node.textContent.trim().slice(0,24)+' '+px);
      }
      return out;
    });
    expect(small,`${size.width}x${size.height}`).toEqual([]);
  }
  await page.setViewportSize({width:768,height:1024});
  await expect(page.locator('.hint-visual')).toBeVisible();
  await expect(page.locator('.gym-time')).toHaveCount(0);
  await answer(page,true);
  expect(await state(page,()=>st.trainer.hits)).toBe(1);
  await expect(page.locator('#trainer-hit')).toBeVisible();
  expect(errors).toEqual([]);
});

test('three questions without two hits lets the Pokémon get away',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{st.streak=0;});
  await answer(page,false);
  await page.click('#trainer-next');
  await answer(page,false);
  await page.click('#trainer-next');
  await answer(page,false);
  await page.click('#trainer-next');
  await expect(page.locator('#trainer-result')).toContainText('Rattata ran back to Joey.');
  await expect(page.locator('#trainer-result')).toContainText('Nice try!');
  await expect(page.locator('#trainer-result')).not.toContainText('0 hits');
  await expect(page.locator('#trainer-result')).toContainText('Every try makes you stronger.');
  await expect(page.locator('#trainer-xp')).toHaveCount(0);
  expect(await state(page,()=>st.trainerWins|0)).toBe(0);
  await expect(page.getByRole('button',{name:'Keep going'})).toBeVisible();
  await expect(page.getByRole('button',{name:/rematch|battle again/i})).toHaveCount(0);

  await state(page,()=>{st.trainer=null;st.phase='play';return loadQuestion();});
  await openBattle(page);
  await state(page,()=>{st.streak=0;});
  await answer(page,true);
  const gained=await state(page,()=>st.trainer.gained);
  expect(gained).toBeGreaterThan(0);
  await answer(page,false);
  await page.click('#trainer-next');
  await answer(page,false);
  await page.click('#trainer-next');
  await expect(page.locator('#trainer-result')).toContainText('Nice try! You got 1 hit.');
  await expect(page.locator('#trainer-result')).toContainText(`+${gained} XP`);
  await expect(page.locator('#trainer-result')).not.toContainText('+30 XP');
  expect(await state(page,()=>st.trainerWins|0)).toBe(0);
  expect(errors).toEqual([]);
});

test('an evolution from the last question plays before the battle',async({page})=>{
  test.setTimeout(40000);
  const errors=await boot(page);
  await state(page,()=>{
    const tm=activeTM();
    tm.pi=0;tm.level=15;tm.xp=xpToNext(15)-5;tm.shiny=false;
    st.pendingEvo=null;st.streak=0;st.sinceBattle=TRAINER_EVERY-1;
    Math.random=()=>0.99;
  });
  await answer(page,true);
  expect(await state(page,()=>st.battleOwed)).toBe(true);
  await expect(page.locator('#nxt')).toContainText('What\'s happening');
  await expect(page.locator('#trainer-card')).toHaveCount(0);
  await page.click('#nxt');
  await expect(page.locator('#evo-overlay.active')).toBeVisible();
  await expect.poll(()=>page.locator('#trainer-go').count(),{timeout:25000}).toBe(1);
  expect(await state(page,()=>PKM[activeTM().pi].n)).toBe('Ivysaur');
  expect(errors).toEqual([]);
});

test('an evolution earned in the battle plays after it, then play goes on',async({page})=>{
  test.setTimeout(40000);
  const errors=await boot(page);
  await state(page,()=>{
    const tm=activeTM();
    tm.pi=0;tm.level=15;tm.xp=xpToNext(15)-16;tm.shiny=false;
    st.pendingEvo=null;st.streak=0;
  });
  await openBattle(page);
  expect(await state(page,()=>st.pendingEvo)).toBe(null);
  await answer(page,true);
  expect(await state(page,()=>!!st.pendingEvo)).toBe(true);
  await expect(page.locator('#evo-overlay.active')).toHaveCount(0);
  await expect(page.locator('#trainer-q')).toHaveText('Question 2 of 3');
  await answer(page,true);
  await expect(page.locator('#trainer-result')).toBeVisible();
  await expect(page.locator('#evo-overlay.active')).toHaveCount(0);
  expect(await state(page,()=>PKM[activeTM().pi].n)).toBe('Bulbasaur');
  await state(page,()=>{st.armAt=0;});
  await page.click('#trainer-map');
  await expect(page.locator('#evo-overlay.active')).toBeVisible();
  await expect.poll(()=>state(page,()=>!!document.querySelector('#evo-overlay.active')),{timeout:25000}).toBe(false);
  expect(await state(page,()=>PKM[activeTM().pi].n)).toBe('Ivysaur');
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>st.phase)).toBe('play');
  expect(errors).toEqual([]);
});

test('banked battle XP levels the new form, not the one waiting to evolve',async({page})=>{
  test.setTimeout(40000);
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{
    const tm=activeTM();
    tm.pi=0;tm.level=15;tm.shiny=false;
    tm.xp=xpToNext(15)-1;
    st.streak=6;
    st.pendingEvo=null;
  });
  await answer(page,true);
  const queued=await state(page,()=>({
    name:PKM[activeTM().pi].n,
    level:activeTM().level,
    pending:!!st.pendingEvo,
  }));
  expect(queued).toEqual({name:'Bulbasaur',level:16,pending:true});
  await answer(page,true);
  expect(await state(page,()=>({name:PKM[activeTM().pi].n,level:activeTM().level}))).toEqual({name:'Bulbasaur',level:16});
  await expect(page.locator('#trainer-result')).toBeVisible();
  await state(page,()=>{st.armAt=0;});
  await page.click('#trainer-map');
  await expect.poll(()=>state(page,()=>({name:PKM[activeTM().pi].n,level:activeTM().level})),{timeout:25000}).toEqual({name:'Ivysaur',level:17});
  const after=await state(page,()=>{
    const tm=activeTM();
    const banked=(xpToNext(15)-1)+45+45+30-xpToNext(15);
    return {level:tm.level,xp:tm.xp,want:banked-xpToNext(16)};
  });
  expect(after.level).toBe(17);
  expect(after.xp).toBe(after.want);
  expect(errors).toEqual([]);
});

test('a wild already out finishes before the trainer battle',async({page})=>{
  const errors=await boot(page);
  await state(page,()=>{
    st.sinceBattle=TRAINER_EVERY-1;
    st.streak=0;st.pendingEvo=null;
    const pi=PKM.findIndex(p=>p.n==='Pidgey');
    st.wild={pi,level:6,shiny:false,correctStreak:0,misses:0};
    st.phase='wild';
    return loadQuestion();
  });
  await answer(page,true);
  expect(await state(page,()=>({phase:st.phase,owed:st.battleOwed}))).toEqual({phase:'wild',owed:true});
  await state(page,()=>{st.armAt=0;});
  await page.click('#nxt');
  expect(await state(page,()=>st.phase)).toBe('wild');
  await page.click('#flee');
  // Running away keeps the open question, so it is answered before the battle.
  expect(await state(page,()=>({wild:st.wild,phase:st.phase}))).toEqual({wild:null,phase:'play'});
  await expect(page.locator('#trainer-go')).toHaveCount(0);
  await answer(page,true);
  await state(page,()=>{st.armAt=0;});
  await page.click('#nxt');
  await expect(page.locator('#trainer-go')).toBeVisible();
  await expect(page.locator('.wild-card')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('reload mid-battle resumes the same trainer, hits, and question',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  const first=await page.locator('.qtext').innerText();
  await answer(page,true);
  const second=await page.locator('.qtext').innerText();
  expect(second).not.toBe(first);
  await state(page,()=>askForHelp());
  const answers=await state(page,()=>st.q.answers.slice());
  expect(await state(page,()=>st.helped)).toBe(true);
  expect(await state(page,()=>({id:st.trainer.id,hits:st.trainer.hits,qn:st.trainer.qn}))).toEqual({id:'joey',hits:1,qn:2});
  await reloadGame(page);
  await expect(page.locator('#trainer-q')).toHaveText('Question 2 of 3');
  await expect(page.locator('#trainer-mon')).toHaveText("Joey's Rattata");
  await expect(page.locator('.qtext')).toHaveText(second);
  expect(await state(page,()=>st.q.answers.slice())).toEqual(answers);
  await expect(page.locator('.help-box')).toBeVisible();
  expect(await state(page,()=>({phase:st.phase,id:st.trainer.id,hits:st.trainer.hits,qn:st.trainer.qn}))).toEqual({
    phase:'trainer',id:'joey',hits:1,qn:2,
  });
  await answer(page,true);
  await expect(page.locator('#trainer-result')).toContainText('You beat Youngster Joey!');
  expect(errors).toEqual([]);
});

test('no wild Pokémon shows up during a battle',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{Math.random=()=>0;});
  await answer(page,true);
  expect(await state(page,()=>({phase:st.phase,wild:st.wild}))).toEqual({phase:'trainer',wild:null});
  await answer(page,true);
  await expect(page.locator('.wild-card')).toHaveCount(0);
  expect(await state(page,()=>st.phase)).toBe('trainer');
  expect(errors).toEqual([]);
});

test('battle answers do not count toward the next battle, and they do count on the mastery tape',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  expect(await state(page,()=>({since:st.sinceBattle,owed:st.battleOwed}))).toEqual({since:0,owed:false});
  const before=await state(page,()=>{
    const day=localISO(new Date());
    return (st.log[day]&&st.log[day]['math|@|1'])||'';
  });
  await answer(page,true);
  const after=await state(page,()=>{
    const day=localISO(new Date());
    return (st.log[day]&&st.log[day]['math|@|1'])||'';
  });
  expect(after).toBe(before+'1');
  expect(await state(page,()=>st.sinceBattle)).toBe(0);
  await answer(page,false);
  const missed=await state(page,()=>{
    const day=localISO(new Date());
    return (st.log[day]&&st.log[day]['math|@|1'])||'';
  });
  expect(missed).toBe(after+'0');
  expect(await state(page,()=>st.sinceBattle)).toBe(0);
  expect(errors).toEqual([]);
});

test('a warm-up in progress deals those questions and hides the Warm-up tag',async({page})=>{
  const errors=await boot(page);
  await state(page,()=>{
    st.stats.math.level=2;
    st.badges.math=[1];
    const today=new Date();
    const a=new Date(today);a.setDate(today.getDate()-2);
    const b=new Date(today);b.setDate(today.getDate()-1);
    st.log={[localISO(a)]:{'math|@|1':'1'.repeat(20)},[localISO(b)]:{'math|@|1':'1'.repeat(20)}};
    st.stats.math.ws=0;
  });
  // A battle does not start during a warm-up, but a battle miss can start one.
  await dueBattle(page);
  await state(page,()=>{st.warmup={sub:'math',home:2,tier:1,topic:'Adding',queue:[0,1,2],at:0};});
  await page.click('#trainer-go');
  expect(await state(page,()=>!!st.q.warmup)).toBe(true);
  await expect(page.locator('.warmup-tag')).toHaveCount(0);
  await expect(page.locator('.warmup-say')).toHaveCount(0);
  const at=await state(page,()=>st.warmup.at);
  await answer(page,true);
  expect(await state(page,()=>st.warmup&&st.warmup.at)).toBe(at+1);
  expect(errors).toEqual([]);
});

test('a battle miss on this tier can start the warm-up',async({page})=>{
  const errors=await boot(page);
  await openBattle(page);
  await state(page,()=>{st.stats.math.ws=2;st.stats.math.level=1;st.warmup=null;});
  await answer(page,false);
  expect(await state(page,()=>!!st.warmup)).toBe(true);
  expect(await state(page,()=>st.stats.math.level)).toBe(1);
  expect(errors).toEqual([]);
});

test('the battle uses the same review mix as practice',async({page})=>{
  const errors=await boot(page);
  await state(page,()=>{
    st.stats.math.level=2;
    st.badges.math=[1];
    const today=new Date();
    const a=new Date(today);a.setDate(today.getDate()-2);
    const b=new Date(today);b.setDate(today.getDate()-1);
    st.log={[localISO(a)]:{'math|@|1':'1'.repeat(20)},[localISO(b)]:{'math|@|1':'1'.repeat(20)}};
  });
  await dueBattle(page);
  await state(page,()=>{st.reviewCount.math=4;st.review=[];st.warmup=null;});
  await page.click('#trainer-go');
  expect(await state(page,()=>!!st.q.bankReview)).toBe(true);
  expect(errors).toEqual([]);
});

test('Reduce Motion keeps the battle still and the Hit tag visible',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=await boot(page);
  await openBattle(page);
  await answer(page,true);
  await expect(page.locator('#trainer-hit')).toBeVisible();
  const motion=await page.evaluate(()=>{
    const foe=document.querySelector('.trainer-foe');
    const bar=document.querySelector('.hp-fill');
    const tag=document.getElementById('trainer-hit');
    const foeCs=getComputedStyle(foe);
    const barCs=getComputedStyle(bar);
    const tagCs=getComputedStyle(tag);
    return {
      foe:foeCs.animationName,
      bar:barCs.transitionDuration,
      tagAnim:tagCs.animationName,
      tag:tag.textContent,
    };
  });
  expect(motion.foe).toBe('none');
  expect(motion.bar==='0s'||motion.bar==='0ms').toBe(true);
  expect(motion.tagAnim).toBe('none');
  expect(motion.tag).toBe('Hit!');
  expect(errors).toEqual([]);
});

test('an old save without the new fields loads and still saves as version 1',async({page})=>{
  const save={
    v:1,roster:1,activeId:'simon',
    kids:[{
      id:'simon',name:'Simon',avatar:'#001',
      data:{
        v:1,starter:0,activeIdx:0,
        team:[{num:'#001',level:8,xp:10}],
        dex:['#001'],
        subject:'math',
        stats:{
          math:{cor:4,att:4,level:1,cs:0,ws:0},
          reading:{cor:0,att:0,level:1,cs:0,ws:0},
          science:{cor:0,att:0,level:1,cs:0,ws:0},
        },
        badges:{math:[],reading:[],science:[]},
        items:{candy:1,great:2},
      },
    }],
  };
  const errors=await openGame(page,{save,subjects:['math']});
  expect(await state(page,()=>({
    phase:st.phase,
    mon:PKM[activeTM().pi].n,
    level:activeTM().level,
    xp:activeTM().xp,
    candy:st.items.candy,
    great:st.items.great,
    v:SAVE_V,
    since:st.sinceBattle|0,
    owed:!!st.battleOwed,
    wins:st.trainerWins|0,
    trainer:st.trainer||null,
  }))).toEqual({
    phase:'play',mon:'Bulbasaur',level:8,xp:10,candy:1,great:2,
    v:1,since:0,owed:false,wins:0,trainer:null,
  });
  await answer(page,true);
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  expect(stored.v).toBe(1);
  expect(stored.kids[0].data.v).toBe(1);
  expect(stored.kids[0].data.team[0].num).toBe('#001');
  expect(stored.kids[0].data.sinceBattle).toBe(1);
  expect(stored.kids[0].data.battleOwed).toBeUndefined();
  expect(stored.kids[0].data.trainerWins).toBeUndefined();
  expect(stored.kids[0].data.trainer).toBeUndefined();
  expect(errors).toEqual([]);
});

test('a save from the rounds days keeps its owed battle and its trainer stars',async({page})=>{
  const save={
    v:1,roster:1,activeId:'simon',
    kids:[{
      id:'simon',name:'Simon',avatar:'#001',
      data:{
        v:1,starter:0,activeIdx:0,
        team:[{num:'#001',level:8,xp:10}],
        dex:['#001'],
        subject:'math',
        stats:{
          math:{cor:4,att:4,level:1,cs:0,ws:0},
          reading:{cor:0,att:0,level:1,cs:0,ws:0},
          science:{cor:0,att:0,level:1,cs:0,ws:0},
        },
        badges:{math:[],reading:[],science:[]},
        items:{candy:1,great:2},
        settings:{grade:'auto',round:15},
        round:{n:10,right:8,len:10,marks:[1,1,1,1,1,1,1,1,0,0],xp:40,closed:true,battleOwed:true},
        roundsDone:4,
        trainerStars:['joey','mia'],
        trainerNext:2,
        route:{tier:1,step:5},
      },
    }],
  };
  const errors=await openGame(page,{save,subjects:['math']});
  // The owed battle starts on load, with the next trainer in turn.
  await expect(page.locator('#trainer-title')).toHaveText('Bug Catcher Sam wants to battle!');
  expect(await state(page,()=>({wins:st.trainerWins,next:st.trainerNext,owed:st.battleOwed}))).toEqual({wins:2,next:3,owed:false});
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data);
  for(const gone of ['round','roundsDone','trainerStars','route'])expect(stored[gone]).toBeUndefined();
  expect(stored.settings).toEqual({grade:'auto'});
  expect(stored.trainerWins).toBe(2);
  expect(errors).toEqual([]);
});

async function missScreen(page){
  await openBattle(page);
  await state(page,()=>{
    const idx=QB.math[1].findIndex(q=>q[0].startsWith('Which holds'));
    st.q=serveQuestion('math',1,idx,questionPname());
    st.tries=0;st.cor=false;st.helped=false;st.wrong=[];st.armAt=0;
    render();
  });
  await answer(page,false);
  await expect(page.locator('#trainer-next')).toBeVisible();
}

test('a miss keeps Next on screen in landscape',async({page})=>{
  const errors=await boot(page);
  await missScreen(page);
  const sizes=[
    {width:768,height:1024},
    {width:1024,height:768},
    {width:1194,height:834},
    {width:1133,height:744},
    {width:390,height:844},
  ];
  for(const size of sizes){
    await page.setViewportSize(size);
    const fit=await page.evaluate(()=>{
      const main=document.getElementById('app-main');
      const next=document.getElementById('trainer-next').getBoundingClientRect();
      const nav=document.getElementById('bottom-nav').getBoundingClientRect();
      const answers=[...document.querySelectorAll('.ans-btn')].map(el=>el.getBoundingClientRect());
      const q=document.querySelector('.qtext').getBoundingClientRect();
      return {
        scroll:main.scrollHeight-main.clientHeight,
        nextTop:next.top,
        nextBottom:next.bottom,
        navTop:nav.top,
        answers:answers.length,
        answerBottom:answers.reduce((m,r)=>Math.max(m,r.bottom),0),
        qTop:q.top,
      };
    });
    const where=`${size.width}x${size.height}`;
    expect(fit.scroll,where).toBeLessThanOrEqual(1);
    expect(fit.answers,where).toBe(4);
    await expect(page.locator('.ans-btn.cor'),where).toBeVisible();
    expect(fit.qTop,where).toBeGreaterThanOrEqual(0);
    expect(fit.answerBottom,where).toBeLessThanOrEqual(fit.navTop+0.5);
    expect(fit.nextTop,where).toBeGreaterThanOrEqual(0);
    expect(fit.nextBottom,where).toBeLessThanOrEqual(fit.navTop+0.5);
  }
  expect(errors).toEqual([]);
});

test('battle answers are as tall as the tablet question buttons',async({page})=>{
  const errors=await boot(page);
  await missScreen(page);
  const sizes=[
    {width:768,height:1024,min:88,max:104},
    {width:1024,height:768,min:88,max:104},
    {width:390,height:844,min:64,max:88},
  ];
  for(const size of sizes){
    await page.setViewportSize(size);
    const box=await page.locator('.ans-btn').first().boundingBox();
    const font=await page.locator('.ans-btn').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
    const where=`${size.width}x${size.height}`;
    expect(box.height,where).toBeGreaterThanOrEqual(size.min);
    expect(box.height,where).toBeLessThanOrEqual(size.max);
    expect(font,where).toBe(20);
  }
  expect(errors).toEqual([]);
});

test('a hit sits beside the partner, and a miss turns its dot grey',async({page})=>{
  const errors=await boot(page);
  await dueBattle(page);
  await expect(page.locator('#trainer-card .trainer-icon')).toHaveCount(0);
  await page.click('#trainer-go');
  await answer(page,true);
  await expect(page.locator('.trainer-partner #trainer-hit')).toBeVisible();
  await expect(page.locator('#trainer-card .trainer-icon')).toHaveCount(0);
  await expect(page.locator('.trainer-top #trainer-hit')).toHaveCount(0);
  let marks=await page.locator('.trainer-dot').evaluateAll(els=>els.map(el=>el.dataset.mark));
  expect(marks).toEqual(['hit','open','open']);
  const align=await page.locator('.qtext').evaluate(el=>getComputedStyle(el).textAlign);
  expect(align).toBe('center');
  await answer(page,false);
  await expect(page.locator('#trainer-card .trainer-icon')).toHaveCount(0);
  marks=await page.locator('.trainer-dot').evaluateAll(els=>els.map(el=>el.dataset.mark));
  expect(marks).toEqual(['hit','miss','open']);
  const colors=await page.locator('.trainer-dot').evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundColor));
  expect(colors[0]).not.toBe(colors[1]);
  expect(colors[1]).not.toBe(colors[2]);
  expect(errors).toEqual([]);
});

test('a hit keeps Hit! beside the partner on a short landscape screen',async({page})=>{
  const errors=await boot(page);
  await dueBattle(page);
  await page.click('#trainer-go');
  await answer(page,true);
  await expect(page.locator('#trainer-hit')).toBeVisible();
  await state(page,()=>{st.armAt=0;render();});
  for(const size of [{width:1024,height:768},{width:1133,height:744}]){
    await page.setViewportSize(size);
    const where=`${size.width}x${size.height}`;
    await expect(page.locator('.trainer-partner #trainer-hit'),where).toBeVisible();
    const scroll=await page.evaluate(()=>{
      const main=document.getElementById('app-main');
      return main.scrollHeight-main.clientHeight;
    });
    expect(scroll,where).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});

test('trainer battle screens fit an iPad and a phone',async({page})=>{
  test.setTimeout(180000);
  const errors=await boot(page);
  const sizes=[{width:768,height:1024},{width:1024,height:768},{width:390,height:844}];

  async function shot(name){
    for(const size of sizes){
      await page.setViewportSize(size);
      const where=`${name} ${size.width}x${size.height}`;
      const fit=await page.evaluate(()=>{
        const main=document.getElementById('app-main');
        const root=document.getElementById('game');
        const small=[];
        if(root){
          const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
          let node;const seen=new Set();
          while((node=walker.nextNode())){
            if(!node.textContent||!node.textContent.trim())continue;
            const el=node.parentElement;
            if(!el||seen.has(el)||el.closest('.hdr'))continue;
            seen.add(el);
            const s=getComputedStyle(el);
            if(s.display==='none'||s.visibility==='hidden')continue;
            const r=el.getBoundingClientRect();
            if(r.width<2||r.height<2)continue;
            const sizePx=parseFloat(s.fontSize);
            if(sizePx<18)small.push(node.textContent.trim().slice(0,24)+' '+sizePx);
          }
        }
        const next=document.getElementById('trainer-next');
        const nr=next?next.getBoundingClientRect():null;
        const nav=document.getElementById('bottom-nav').getBoundingClientRect();
        return {
          scroll:main.scrollHeight-main.clientHeight,
          small,
          next:nr?nr.top>=0&&nr.bottom<=nav.top+0.5:false,
          hasNext:!!next,
        };
      });
      if(!String(name).includes('round_done'))expect(fit.small,where).toEqual([]);
      if(fit.hasNext){
        expect(fit.scroll,where).toBeLessThanOrEqual(1);
        expect(fit.next,where).toBe(true);
      }
    }
    await page.setViewportSize({width:768,height:1024});
  }

  await dueBattle(page);
  await expect(page.locator('#trainer-go')).toBeVisible();
  const intro=await page.locator('#trainer-card').evaluate(el=>{
    const s=getComputedStyle(el);
    const pill=document.querySelector('.trainer-pill');
    const ps=getComputedStyle(pill);
    return {
      bg:s.backgroundImage,
      border:s.borderTopWidth+' '+s.borderTopColor,
      pillBg:ps.backgroundColor,
      pillFg:ps.color,
    };
  });
  expect(intro.bg).toContain('linear-gradient');
  expect(intro.border.startsWith('3px')).toBe(true);
  expect(intro.pillBg).toBe('rgb(194, 65, 12)');
  expect(intro.pillFg).toBe('rgb(255, 255, 255)');
  const go=await page.locator('#trainer-go').boundingBox();
  expect(go.height).toBeGreaterThanOrEqual(76);
  await shot('battle_intro');

  await page.click('#trainer-go');
  await answer(page,true);
  await expect(page.locator('#trainer-hit')).toBeVisible();
  await state(page,()=>{st.armAt=0;render();});
  const foe=await page.locator('.trainer-foe img').boundingBox();
  expect(foe.height).toBeGreaterThanOrEqual(140);
  expect(foe.height).toBeLessThanOrEqual(160);
  await shot('battle_hit');

  await page.setViewportSize({width:390,height:844});
  const phone=await page.locator('.trainer-foe img').boundingBox();
  expect(phone.height).toBeGreaterThanOrEqual(90);
  expect(phone.height).toBeLessThanOrEqual(100);
  await page.setViewportSize({width:390,height:400});
  await expect(page.locator('.trainer-partner')).toBeHidden();
  await page.setViewportSize({width:768,height:1024});

  await answer(page,false);
  await expect(page.locator('#trainer-worked')).toBeVisible();
  const next=await page.locator('#trainer-next').boundingBox();
  expect(next.height).toBeGreaterThanOrEqual(76);
  await shot('battle_miss');

  await page.click('#trainer-next');
  await answer(page,true);
  await expect(page.locator('#trainer-result')).toContainText('You beat Youngster Joey!');
  const map=await page.locator('#trainer-map').boundingBox();
  expect(map.height).toBeGreaterThanOrEqual(76);
  await shot('battle_won');

  await state(page,()=>{st.armAt=0;});
  await page.click('#trainer-map');
  await expect(page.locator('.qtext')).toBeVisible();

  await state(page,()=>{st.trainerNext=0;});
  await openBattle(page);
  await answer(page,false);
  await page.click('#trainer-next');
  await answer(page,false);
  await page.click('#trainer-next');
  await answer(page,false);
  await page.click('#trainer-next');
  await expect(page.locator('#trainer-result')).toContainText('Nice try!');
  await expect(page.locator('#trainer-result')).not.toContainText('0 hits');
  await shot('battle_got_away');
  expect(errors).toEqual([]);
});
