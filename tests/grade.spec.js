// Every trainer uses Auto mastery placement. A leftover settings.grade on an
// old save is ignored, SAVE_V stays 1, and Parents no longer offers a grade lock.
// Past kindergarten, every 5th regular question is earlier work, and that
// answer does not move the level-up or level-down streak.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer,serve,pinXp,addTrainer,reloadGame}=require('./helpers');

const oldSave={
  v:1,starter:0,activeIdx:0,team:[{num:'#001',level:7,xp:3}],dex:['#001'],
  stats:{math:{cor:1,att:1,level:1,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
};

async function passParentGate(page){
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  expect(m,'parent check should be a multiplication').not.toBeNull();
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

async function openParents(page){
  if(await page.locator('#parent-report').count())return;
  if(!(await page.locator('#parents-link').isVisible())){
    if(await page.locator('#nav-pdx').isVisible())await page.click('#nav-pdx');
  }
  await page.click('#parents-link');
  await passParentGate(page);
}

async function backToGame(page){
  await page.click('#parent-back');
  if(await page.locator('#nav-game').isVisible())await page.click('#nav-game');
  await expect(page.locator('#game')).toBeVisible();
}

async function fresh(page){
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page,'math');
  return errors;
}

test('an old save loads as Auto, five in a row does not open a Gym, and a Gym win still moves up',async({page})=>{
  const errors=await openGame(page,{subjects:['math'],save:oldSave});
  expect(await state(page,()=>st.grade)).toBe(0);
  expect(await state(page,()=>st.stats.math.level)).toBe(1);
  await openParents(page);
  await expect(page.locator('#grade-setting, .grade-choice')).toHaveCount(0);
  await backToGame(page);

  for(let i=0;i<5;i++){
    await serve(page,{sub:'math',lv:1,idx:i});
    await answer(page,true);
  }
  expect(await state(page,()=>st.stats.math.level)).toBe(1);
  expect(await state(page,()=>st.gymOffer.math)).toBeNull();
  await state(page,()=>{st.gymOffer.math={tier:1,cool:0};st.cor=true;st.lvlUpMsg=null;st.pendingEvo=null;render();});
  await page.click('[data-gym-start="math"]');
  await state(page,()=>{st.gym.lead=1;});
  await answer(page,true);
  expect(await state(page,()=>({level:st.stats.math.level,badges:[...st.badges.math],phase:st.phase}))).toEqual({
    level:2,badges:[1],phase:'award',
  });
  expect(errors).toEqual([]);
});

test('an unknown or leftover grade lock loads as Auto and keeps the team',async({page})=>{
  const save={...oldSave,settings:{grade:'banana'}};
  const errors=await openGame(page,{save,subjects:['math']});
  expect(await state(page,()=>st.grade)).toBe(0);
  expect(await state(page,()=>st.stats.math.level)).toBe(1);
  expect(await state(page,()=>st.team.map(t=>[PKM[t.pi].num,t.level,t.xp]))).toEqual([['#001',7,3]]);
  expect(errors).toEqual([]);

  const locked=await page.context().newPage();
  const lockedSave={
    v:1,roster:1,activeId:'maya',
    kids:[{
      id:'maya',name:'Maya',avatar:'#001',
      data:{
        v:1,starter:0,activeIdx:0,
        team:[{num:'#001',level:7,xp:3}],
        dex:['#001'],
        stats:{math:{cor:8,att:8,level:3,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
        badges:{math:[1,2],reading:[],science:[]},
        settings:{grade:1},
      },
    }],
  };
  const lockedErrors=await openGame(locked,{save:lockedSave,subjects:['math']});
  expect(await state(locked,()=>({
    grade:st.grade,lock:mathLock(),
    team:st.team.map(t=>[PKM[t.pi].num,t.level,t.xp]),
    dex:st.pdx.filter(Boolean).length,
    badges:[...st.badges.math].sort(),
  }))).toEqual({
    grade:0,lock:0,
    team:[['#001',7,3]],
    dex:1,
    badges:[1,2],
  });
  expect(await state(locked,()=>SAVE_V)).toBe(1);
  expect(lockedErrors).toEqual([]);
  await locked.close();
});

test('Parents has no grade picker, and two trainers both stay on Auto',async({page})=>{
  const errors=await openGame(page,{subjects:['math']});
  await addTrainer(page,'Maya','001');
  await page.evaluate(()=>{pickStarter(0,false);chooseSubject('math');});

  await page.click('#who-btn');
  await addTrainer(page,'Leo','004');
  await page.evaluate(()=>{pickStarter(1,false);chooseSubject('math');});

  await openParents(page);
  await expect(page.locator('#grade-setting')).toHaveCount(0);
  await expect(page.locator('.grade-choice, .grade-row')).toHaveCount(0);
  await expect(page.locator('#parent-page')).not.toContainText('Pick a grade');
  await expect(page.locator('#reset-btn')).toBeVisible();
  await expect(page.locator('#save-backup')).toBeVisible();

  const saved=await page.evaluate(()=>{
    const kids=JSON.parse(localStorage.getItem('pkq-save')).kids;
    return kids.map(k=>({name:k.name,grade:k.data&&k.data.settings&&k.data.settings.grade,level:k.data&&k.data.stats.math.level}));
  });
  expect(saved).toEqual([
    {name:'Maya',grade:'auto',level:1},
    {name:'Leo',grade:'auto',level:1},
  ]);

  await reloadGame(page);
  await expect(page.locator('#who-screen')).toBeVisible();
  await page.click('#parents-link');
  await passParentGate(page);
  await expect(page.locator('#grade-setting, .grade-choice')).toHaveCount(0);

  await page.click('#parent-back');
  await page.locator('[data-pick]').filter({hasText:'Maya'}).click();
  expect(await state(page,()=>({grade:st.grade,level:st.stats.math.level,name:activeKid().name}))).toEqual({grade:0,level:1,name:'Maya'});
  await page.click('#who-btn');
  await page.locator('[data-pick]').filter({hasText:'Leo'}).click();
  expect(await state(page,()=>({grade:st.grade,level:st.stats.math.level,name:activeKid().name}))).toEqual({grade:0,level:1,name:'Leo'});
  expect(errors).toEqual([]);
});

test('every 5th regular question is earlier work, and it leaves the streaks alone',async({page})=>{
  const errors=await fresh(page);
  const dealt=await state(page,()=>{
    st.stats.math.level=4;
    st.stats.math.cs=0;
    st.stats.math.ws=0;
    st.badges.math=[1,2,3];
    st.gymOffer.math=null;
    st.review=[];
    st.seen=[];
    st.reviewCount={math:0,reading:0,science:0};
    st.grade=0;
    const out=[];
    for(let i=0;i<25;i++){
      st.stats.math.level=4;
      loadQuestion();
      out.push({lv:st.q.tmpl.lv,review:!!st.q.bankReview,rematch:!!st.q.rematch});
    }
    return out;
  });
  expect(dealt).toHaveLength(25);
  const reviewTiers=[];
  dealt.forEach((q,i)=>{
    expect(q.rematch).toBe(false);
    if((i+1)%5===0){
      expect(q.review).toBe(true);
      expect(q.lv).toBeLessThan(4);
      reviewTiers.push(q.lv);
    } else {
      expect(q.review).toBe(false);
      expect(q.lv).toBe(4);
    }
  });
  expect(reviewTiers).toEqual([3,3,3,2,1]);
  const labeled=await page.locator('.qcard').innerText();
  expect(labeled).not.toMatch(/\breview\b/i);
  expect(labeled).not.toMatch(/\beasy\b/i);

  const gym=await state(page,()=>{
    const before=st.reviewCount.math;
    st.stats.math.level=2;
    st.badges.math=[1];
    st.gymOffer.math={tier:2,cool:0};
    st.cor=true;
    st.phase='play';
    startGym('math');
    const tiers=[st.q.tmpl.lv];
    const flagged=[!!st.q.bankReview];
    for(let i=0;i<4;i++){
      st.cor=true;
      onGymNext();
      if(st.phase!=='gym')break;
      tiers.push(st.q.tmpl.lv);
      flagged.push(!!st.q.bankReview);
    }
    return {tiers,flagged,count:st.reviewCount.math,before,phase:st.phase};
  });
  expect(gym.phase).toBe('gym');
  expect(gym.tiers.length).toBeGreaterThan(1);
  expect(gym.tiers.every(lv=>lv===2)).toBe(true);
  expect(gym.flagged.every(f=>f===false)).toBe(true);
  expect(gym.count).toBe(gym.before);

  await pinXp(page);
  const scored=await state(page,()=>{
    st.phase='play';
    st.gym=null;
    st.stats.math.level=3;
    st.stats.math.cs=2;
    st.stats.math.ws=1;
    st.reviewCount.math=4;
    st.review=[];
    st.practice=freshPractice();
    const beforeXp=activeTM().xp;
    loadQuestion();
    const dealt={lv:st.q.tmpl.lv,review:!!st.q.bankReview,rematch:!!st.q.rematch};
    st.armAt=0;
    commitAttempt(true,st.q.correctIndex);
    const right={
      dealt,
      cs:st.stats.math.cs,
      ws:st.stats.math.ws,
      cor:st.stats.math.cor,
      xp:activeTM().xp-beforeXp,
      recent:st.practice.recent.length,
    };
    st.stats.math.cs=2;
    st.stats.math.ws=1;
    st.reviewCount.math=4;
    st.review=[];
    loadQuestion();
    const missDeal={lv:st.q.tmpl.lv,review:!!st.q.bankReview,key:reviewKey(st.q.tmpl)};
    st.armAt=0;
    const wrong=st.q.correctIndex===0?1:0;
    commitAttempt(false,wrong);
    return {
      right,
      miss:{
        dealt:missDeal,
        cs:st.stats.math.cs,
        ws:st.stats.math.ws,
        queued:st.review.map(reviewKey),
        recent:st.practice.recent.length,
      },
    };
  });
  expect(scored.right.dealt).toEqual({lv:2,review:true,rematch:false});
  expect(scored.right.cs).toBe(2);
  expect(scored.right.ws).toBe(1);
  expect(scored.right.cor).toBeGreaterThan(0);
  expect(scored.right.xp).toBeGreaterThan(0);
  expect(scored.right.recent).toBe(1);
  expect(scored.miss.dealt.review).toBe(true);
  expect(scored.miss.dealt.lv).toBe(2);
  expect(scored.miss.cs).toBe(2);
  expect(scored.miss.ws).toBe(1);
  expect(scored.miss.queued).toContain(scored.miss.dealt.key);
  expect(scored.miss.recent).toBe(2);

  const skipped=await state(page,()=>{
    st.stats.math.level=3;
    st.reviewCount.math=4;
    st.review=[{sub:'math',lv:3,idx:0,wins:0,due:0,why:'miss'}];
    st.served=10;
    st.lastRematchAt=null;
    loadQuestion();
    const rematch={rematch:!!st.q.rematch,review:!!st.q.bankReview,count:st.reviewCount.math};
    loadQuestion();
    return {rematch,next:{review:!!st.q.bankReview,rematch:!!st.q.rematch,lv:st.q.tmpl.lv,count:st.reviewCount.math}};
  });
  expect(skipped.rematch).toEqual({rematch:true,review:false,count:4});
  expect(skipped.next.rematch).toBe(false);
  expect(skipped.next.review).toBe(true);
  expect(skipped.next.lv).toBeLessThan(3);
  expect(skipped.next.count).toBe(5);
  expect(errors).toEqual([]);
});
