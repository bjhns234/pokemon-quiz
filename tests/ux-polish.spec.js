// PR 2: Aspasia's approved UX polish, plus Auto-only placement.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer,serve,pinXp,nextQuestion}=require('./helpers');

const KINDERGARTEN='Answer questions to level up your Pokémon and master Kindergarten Math!';

async function toWelcome(page,{name='Maya',line=0}={}){
  await page.click('#profile-new');
  await page.fill('#profile-name',name);
  await page.click('#profile-next');
  await expect(page.locator('.starter-card')).toBeVisible();
  await state(page,()=>{playStarterReveal=function(line,shiny,done){done();};});
  await page.click('#pick-'+line);
  await expect(page.locator('#welcome-overlay.active')).toBeVisible({timeout:8000});
}

async function passParentGate(page){
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  expect(m,'parent check should be a multiplication').not.toBeNull();
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

async function openParents(page){
  if(!(await page.locator('#parents-link').isVisible())){
    if(await page.locator('#nav-pdx').isVisible())await page.click('#nav-pdx');
  }
  await page.click('#parents-link');
  await passParentGate(page);
}

async function offerGym(page,sub,tier){
  await state(page,({sub,tier})=>{
    st.stats[sub].level=tier;
    st.stats[sub].cs=0;
    st.badges[sub]=st.badges[sub].filter(t=>t<tier);
    st.gymOffer[sub]={tier,cool:0};
    st.cor=true;
    st.lvlUpMsg=null;
    st.pendingEvo=null;
    st.phase='play';
    render();
  },{sub,tier});
}

function serveStem(page,needle){
  return page.evaluate(n=>{
    for(const sub of Object.keys(QB))
      for(const lv of Object.keys(QB[sub])){
        const idx=QB[sub][lv].findIndex(q=>q[0].includes(n));
        if(idx<0)continue;
        const deck=QUEUES[sub][lv];
        const at=deck.indexOf(idx);
        if(at>=0)deck.splice(at,1);
        st.q=serveQuestion(sub,+lv,idx,questionPname());
        st.sel=null;st.cor=false;st.anim='';st.helped=false;
        st.tries=0;st.wrong=[];st.lastXp=0;st.draft='';st.armAt=0;st.wildEscape=false;
        st.phase='play';
        render();
        return {sub,lv:+lv,idx,answer:st.q.answers[st.q.correctIndex],text:st.q.question};
      }
    return null;
  },needle).then(found=>{
    expect(found,`no question stem contains ${JSON.stringify(needle)}`).not.toBeNull();
    return found;
  });
}

test("Let's go! lands a new trainer on Math question 1, and Math ▾ still switches subjects",async({page})=>{
  const errors=await openGame(page);
  await toWelcome(page);
  await expect(page.locator('#welcome-line')).toHaveText(KINDERGARTEN);
  await page.click('#welcome-go');
  await expect(page.locator('#welcome-overlay.active')).toHaveCount(0);
  await expect(page.getByText('What do you want to practice?')).toHaveCount(0);
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>({phase:st.phase,sub:st.q&&st.q.subject,subject:st.subject}))).toEqual({
    phase:'play',sub:'math',subject:'math',
  });
  await expect(page.locator('#subj-btn')).toBeVisible();
  await expect(page.locator('#subj-btn')).toContainText('Math');
  await page.click('#subj-btn');
  await expect(page.getByText('What do you want to practice?')).toBeVisible();
  await page.click('[data-subj="roots"]');
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>st.subject)).toBe('roots');
  await expect(page.locator('#subj-btn')).toContainText('Roots');
  await answer(page,true);
  await nextQuestion(page);
  expect(await state(page,()=>st.q.subject)).toBe('roots');
  expect(errors).toEqual([]);
});

test('a wrong typed answer keeps the digits as ✗ and the number',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  const q=await serveStem(page,'What is 25 + 10?');
  await state(page,()=>{st.armAt=0;});
  for(const d of '99')await page.locator(`[data-digit="${d}"]`).click();
  await page.locator('[data-pad="check"]').click();
  await expect(page.locator('#pad-read')).toHaveClass(/bad/);
  await expect(page.locator('#pad-read')).toHaveText(/✗\s*99/);
  expect(await state(page,()=>({tries:st.tries,cor:st.cor,missDraft:st.missDraft}))).toEqual({tries:1,cor:false,missDraft:'99'});
  expect(q.answer).not.toBe('99');
  await state(page,()=>{st.armAt=0;});
  for(const d of String(q.answer))await page.locator(`[data-digit="${d}"]`).click();
  await page.locator('[data-pad="check"]').click();
  expect(await state(page,()=>({cor:st.cor,missDraft:st.missDraft}))).toEqual({cor:true,missDraft:''});
  await page.locator('#nxt').click();
  expect(await state(page,()=>st.missDraft)).toBe('');
  expect(errors).toEqual([]);
});

test('Gym battle shows the partner and keeps End the battle quiet',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await offerGym(page,'math',1);
  await page.click('[data-gym-start="math"]');
  const partner=await state(page,()=>PKM[activePi()].n);
  await expect(page.locator('.gym-you, .you-row')).toContainText(partner);
  await expect(page.locator('.gym-you img, .you-row img')).toHaveCount(1);
  await expect(page.locator('#gym-forfeit')).toHaveCount(0);
  await answer(page,true);
  const end=page.locator('#gym-forfeit');
  await expect(end).toBeVisible();
  await expect(end).toContainText('End the battle');
  const look=await end.evaluate(el=>{
    const s=getComputedStyle(el);
    const r=el.getBoundingClientRect();
    const next=document.getElementById('nxt').getBoundingClientRect();
    return {
      tag:el.tagName,
      width:r.width,
      nextWidth:next.width,
      bg:s.backgroundColor,
      border:s.borderTopWidth,
      decoration:s.textDecorationLine,
    };
  });
  expect(look.width,`End the battle width ${look.width} vs Next ${look.nextWidth}`).toBeLessThan(look.nextWidth*0.7);
  expect(look.bg==='rgba(0, 0, 0, 0)'||look.bg==='transparent'||look.decoration.includes('underline')).toBe(true);
  const contrast=await end.evaluate(el=>{
    const parse=s=>{
      const m=String(s).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m?[+m[1],+m[2],+m[3]]:null;
    };
    const lum=rgb=>{
      const lin=rgb.map(v=>{
        const c=v/255;
        return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);
      });
      return 0.2126*lin[0]+0.7152*lin[1]+0.0722*lin[2];
    };
    const fg=parse(getComputedStyle(el).color);
    let node=el.parentElement,bg=null;
    while(node&&!bg){
      const c=getComputedStyle(node).backgroundColor;
      if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')bg=parse(c);
      node=node.parentElement;
    }
    if(!bg)bg=parse(getComputedStyle(document.body).backgroundColor);
    const L1=lum(fg),L2=lum(bg);
    const hi=Math.max(L1,L2),lo=Math.min(L1,L2);
    return (hi+0.05)/(lo+0.05);
  });
  expect(contrast,'End the battle contrast on its background').toBeGreaterThanOrEqual(4.5);
  await end.click();
  await expect(page.locator('.gym-confirm')).toContainText('End this Gym battle');
  await page.click('#gym-forfeit-no');
  expect(errors).toEqual([]);
});

test('Gym invite makes Battle! the large primary action and Not now a quiet link',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await answer(page,true);
  await expect(page.locator('#nxt')).toBeVisible();
  await offerGym(page,'math',1);
  await expect(page.locator('#nxt')).toHaveCount(0);
  const battle=page.locator('[data-gym-start="math"]');
  const later=page.locator('[data-gym-later="math"]');
  await expect(battle).toHaveText('Battle!');
  await expect(later).toHaveText('Not now');
  const sizes=await page.evaluate(()=>{
    const go=document.querySelector('[data-gym-start="math"]');
    const later=document.querySelector('[data-gym-later="math"]');
    const invite=document.querySelector('.gym-invite');
    const gs=getComputedStyle(go);
    const ls=getComputedStyle(later);
    return {
      goH:go.getBoundingClientRect().height,
      goW:go.getBoundingClientRect().width,
      laterH:later.getBoundingClientRect().height,
      laterW:later.getBoundingClientRect().width,
      inviteW:invite.getBoundingClientRect().width,
      goBg:gs.backgroundColor,
      laterBg:ls.backgroundColor,
      laterDecor:ls.textDecorationLine,
    };
  });
  expect(sizes.goH).toBeGreaterThanOrEqual(52);
  expect(sizes.goW).toBeGreaterThan(sizes.inviteW*0.7);
  expect(sizes.goH).toBeGreaterThan(sizes.laterH);
  expect(sizes.laterDecor.includes('underline')||sizes.laterBg==='rgba(0, 0, 0, 0)'||sizes.laterBg==='transparent').toBe(true);
  await later.click();
  await expect(page.locator('.gym-invite')).toHaveCount(0);
  await expect(page.locator('#nxt')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the new-question pause still blocks taps without greying the answers',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await serve(page,{sub:'math',lv:1,idx:0});
  await state(page,()=>{st.armAt=Date.now()+60000;render();});
  const look=await page.evaluate(()=>{
    const btn=document.querySelector('.ans-btn');
    const s=getComputedStyle(btn);
    return {opacity:Number(s.opacity),filter:s.filter,arming:!!document.querySelector('.ans-grid.arming')};
  });
  expect(look.opacity).toBeGreaterThanOrEqual(0.99);
  expect(look.filter==='none'||look.filter==='').toBe(true);
  await page.locator('.ans-btn').first().click();
  expect(await state(page,()=>st.tries)).toBe(0);

  await serveStem(page,'What is 25 + 10?');
  await state(page,()=>{st.armAt=Date.now()+60000;render();});
  const pad=await page.locator('.pad-key').first().evaluate(el=>Number(getComputedStyle(el).opacity));
  expect(pad).toBeGreaterThanOrEqual(0.99);
  await page.locator('[data-digit="3"]').click();
  expect(await state(page,()=>st.draft)).toBe('');
  expect(errors).toEqual([]);
});

test('Hold to reset lives in Parents, not the Pokédex header',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await page.click('#nav-pdx');
  await expect(page.locator('#pokedex-page .hdr')).toBeVisible();
  await expect(page.locator('#pokedex-page #reset-btn, #pokedex-page .reset-btn')).toHaveCount(0);
  await expect(page.locator('#pokedex-page')).not.toContainText('Hold to reset');
  await openParents(page);
  await expect(page.locator('#parent-page #reset-btn')).toBeVisible();
  await expect(page.locator('#parent-page #reset-btn')).toContainText('Hold to reset');
  await expect(page.locator('#grade-setting, #parent-page .grade-choice')).toHaveCount(0);
  await expect(page.locator('#save-backup')).toBeVisible();
  expect(errors).toEqual([]);
});

test('word-problem pictures use the object named in the question',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  const cases=[
    ['has 2 berries. Gets 3 more','berry'],
    ['had 4 apples. Eats 1','apple'],
    ['had 4 cookies and got 1 more','cookie'],
    ['had 3 cookies and ate 2','cookie'],
    ['had 14 apples and ate 5','apple'],
    ['has 3 Poke Balls','ball'],
    ['has 4 stickers. Gives 1 away','sticker'],
  ];
  for(const [stem,item] of cases){
    await serveStem(page,stem);
    await page.click('#help-btn');
    await expect(page.locator('.hint-visual')).toHaveAttribute('data-item',item);
  }
  const mismatches=await page.evaluate(()=>{
    const bad=[];
    const named=[
      ['poke ball','ball'],['berr','berry'],['apple','apple'],['cookie','cookie'],
      ['flower','flower'],['coin','coin'],['sticker','sticker'],['goal','goal'],
      ['egg','egg'],['pokemon','mon'],['lap','lap'],['mile','mile'],['step','step'],['point','point'],
    ];
    for(const lv of Object.keys(QB.math)){
      QB.math[lv].forEach((raw,idx)=>{
        const q=fillQuestion({sub:'math',lv:+lv,idx,raw,order:raw[1].map((_,i)=>i),cheer:raw[3]},'Pikachu');
        const spec=mathVisualSpec(q);
        if(!spec)return;
        const s=raw[0].toLowerCase();
        const hits=named.filter(([k])=>s.includes(k)).map(([,item])=>item);
        if(hits.length===1&&spec.item!==hits[0])bad.push(`${spec.item} for ${raw[0]}`);
        if(hits.length===0&&!/^what is /i.test(raw[0])&&!/which is /i.test(raw[0])&&!/goes with/i.test(raw[0])&&spec.item==='berry'&&!/berr/.test(s))
          bad.push(`generic berry for ${raw[0]}`);
      });
    }
    return bad;
  });
  expect(mismatches).toEqual([]);
  expect(errors).toEqual([]);
});

test('the XP bar is thicker, the Gym prize is shorter, and the trainer intro has no stray icon',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  await page.setViewportSize({width:768,height:1024});
  const xp=await page.locator('#game .mon-strip .xp-track').evaluate(el=>el.getBoundingClientRect().height);
  expect(xp).toBeGreaterThanOrEqual(12);

  await pinXp(page);
  await offerGym(page,'math',1);
  await page.click('[data-gym-start="math"]');
  await state(page,()=>{st.gym.lead=1;});
  await answer(page,true);
  await expect(page.locator('.award-card')).toBeVisible();
  const prizes=await page.locator('.award-prize').allTextContents();
  expect(prizes.length).toBeLessThanOrEqual(3);
  await expect(page.locator('.award-card')).toContainText('joined your team');
  await expect(page.locator('.award-card')).toContainText('Rare Candy');
  await expect(page.locator('.award-card')).toContainText('Great Ball');

  await state(page,()=>{
    st.phase='play';
    st.award=null;
    st.gym=null;
    st.trainer={id:routeTrainers()[0].id,intro:true,over:null,qn:1,hits:0,results:[],miss:false,showHit:false};
    st.phase='trainer';
    render();
  });
  await expect(page.locator('#trainer-card')).toBeVisible();
  await expect(page.locator('#trainer-card .trainer-icon')).toHaveCount(0);
  await expect(page.locator('#trainer-card')).not.toContainText('🥊');
  expect(errors).toEqual([]);
});

test('Parents has no grade picker, and a legacy settings.grade save still loads as Auto',async({page})=>{
  const save={
    v:1,roster:1,activeId:'maya',
    kids:[{
      id:'maya',name:'Maya',avatar:'#001',
      data:{
        v:1,starter:0,activeIdx:0,
        team:[{num:'#001',level:7,xp:3,shiny:false}],
        dex:['#001'],
        stats:{math:{cor:12,att:14,level:3,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
        badges:{math:[1,2],reading:[],science:[]},
        settings:{grade:3},
      },
    }],
  };
  const errors=await openGame(page,{save,subjects:['math']});
  expect(await state(page,()=>SAVE_V)).toBe(1);
  expect(await state(page,()=>({
    grade:st.grade,
    lock:mathLock(),
    team:st.team.map(t=>[PKM[t.pi].num,t.level,t.xp]),
    dex:st.pdx.filter(Boolean).length,
    badges:[...st.badges.math].sort(),
  }))).toEqual({
    grade:0,lock:0,
    team:[['#001',7,3]],
    dex:1,
    badges:[1,2],
  });
  await openParents(page);
  await expect(page.locator('#grade-setting')).toHaveCount(0);
  await expect(page.locator('#parent-page')).not.toContainText('Pick a grade');
  await expect(page.locator('#parent-page .grade-choice')).toHaveCount(0);
  const raw=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  expect(raw.v).toBe(1);
  expect(raw.kids[0].data.team[0].num).toBe('#001');
  expect(raw.kids[0].data.dex).toEqual(['#001']);
  expect(errors).toEqual([]);
});

function trainerPayload(grade,extra){
  return Object.assign({
    v:1,starter:0,activeIdx:0,
    team:[{num:'#025',level:8,xp:10}],
    dex:['#025'],
    stats:{
      math:{cor:20,att:24,level:1,cs:0,ws:0},
      reading:{cor:0,att:0,level:1,cs:0,ws:0},
      science:{cor:0,att:0,level:1,cs:0,ws:0},
    },
    badges:{math:[1],reading:[],science:[]},
    settings:{grade},
  },extra);
}

test("Parents from Who's playing still shows the Auto climb for a non-live trainer with a leftover grade",async({page})=>{
  for(const grade of [1,'k']){
    const save={
      v:1,roster:1,activeId:null,
      kids:[
        {id:'maya',name:'Maya',avatar:'#001',data:trainerPayload('auto',{team:[{num:'#001',level:7,xp:3}],dex:['#001']})},
        {id:'leo',name:'Leo',avatar:'#025',data:trainerPayload(grade)},
      ],
    };
    const errors=await openGame(page,{subjects:['math'],save});
    await expect(page.locator('#who-screen')).toBeVisible();
    expect(await state(page,()=>profiles.activeId)).toBeNull();
    await openParents(page);
    const leo=page.locator('[data-progress-for="leo"]');
    await expect(leo.locator('.prog-gym')).toContainText('Kindergarten: just started.');
    await expect(leo.locator('.prog-gym')).toContainText('Back to 1st grade at 85% right');
    expect(await state(page,()=>SAVE_V)).toBe(1);
    expect(errors).toEqual([]);
  }
});

test('welcome copy stays Kindergarten even if a leftover grade is sitting in memory',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await toWelcome(page);
  await state(page,()=>{st.grade=3;showWelcome();});
  await expect(page.locator('#welcome-line')).toHaveText(KINDERGARTEN);
  expect(errors).toEqual([]);
});
