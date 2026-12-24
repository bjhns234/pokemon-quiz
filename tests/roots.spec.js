// Greek and Latin roots: a subject whose levels are named (Stella, Luna, Sol)
// and where every level, the top one included, ends in a Gym.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer,reloadGame}=require('./helpers');

const SHIPPED=['math','roots'];

async function boot(page,sub='roots'){
  const errors=await openGame(page,{subjects:SHIPPED});
  await startGame(page,sub);
  await state(page,()=>{Math.random=()=>0.99;});
  return errors;
}

async function openParents(page){
  await page.evaluate(()=>document.getElementById('parents-link').click());
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

test('the game ships with Math and Roots, and Roots plays at Stella',async({page})=>{
  const errors=await boot(page,'math');
  expect(await state(page,()=>enabledSubjects())).toEqual(SHIPPED);
  await page.locator('.subj-btn').first().click();
  await expect(page.locator('[data-subj="roots"]')).toContainText('Roots');
  await state(page,()=>{chooseSubject('roots');});
  await state(page,()=>loadQuestion());
  expect(await state(page,()=>st.q.subject)).toBe('roots');
  await expect(page.locator('#grade-pill')).toHaveText(/Stella/);
  await expect(page.locator('#grade-pill')).toHaveAttribute('aria-label','Playing at Roots: Stella');
  expect(errors).toEqual([]);
});

test('every Stella question names a topic for the Parents report',async({page})=>{
  await boot(page);
  const topics=await state(page,()=>QB.roots[1].map(q=>questionTopic('roots',q[0])));
  expect(topics.length).toBeGreaterThanOrEqual(40);
  expect(topics.filter(t=>t==='Roots questions')).toEqual([]);
});

test('the Stella Gym is a Gym on the top level, and its badge does not move him on',async({page})=>{
  const errors=await boot(page);
  expect(await state(page,()=>({top:maxLevel('roots'),gyms:gymTiers('roots'),mathGyms:gymTiers('math')}))).toEqual({top:1,gyms:1,mathGyms:4});
  // Mastery at the top level still opens a Gym, because Roots has one there.
  await state(page,()=>{
    const today=new Date();
    const a=new Date(today);a.setDate(today.getDate()-2);
    const b=new Date(today);b.setDate(today.getDate()-1);
    st.log={[localISO(a)]:{'roots|@|1':'1'.repeat(20)},[localISO(b)]:{'roots|@|1':'1'.repeat(20)}};
    st.badges.roots=[];st.gymOffer.roots=null;
  });
  expect(await state(page,()=>masterySnapshot(st.log,'roots',1).gate.open)).toBe(true);
  await state(page,()=>{maybeMasteryAdvance('roots');});
  expect(await state(page,()=>st.gymOffer.roots)).toEqual({tier:1,cool:0});
  await state(page,()=>{st.gymOffer.roots={tier:1,cool:0};st.cor=true;render();});
  await page.click('[data-gym-start="roots"]');
  expect(await state(page,()=>st.q.subject)).toBe('roots');
  await state(page,()=>{st.gym.lead=1;});
  await answer(page,true);
  await expect(page.locator('.award-title')).toHaveText('You earned the Stella Badge!');
  await expect(page.locator('.award-sub')).toHaveText('More roots are on the way!');
  await expect(page.locator('[data-badge="roots-1"]')).toContainText('Stella Badge');
  await expect(page.locator('[data-badge="roots-1"] .badge-ribbon')).toHaveText('Stella');
  expect(await state(page,()=>({level:st.stats.roots.level,badges:st.badges.roots}))).toEqual({level:1,badges:[1]});
  // With the badge held at the top, mastery offers nothing more.
  await state(page,()=>{st.gymOffer.roots=null;maybeMasteryAdvance('roots');});
  expect(await state(page,()=>st.gymOffer.roots)).toBeNull();
  // The badge survives a reload and shows in the Roots badge case.
  await state(page,()=>{st.armAt=0;});
  await page.click('#award-go');
  await reloadGame(page);
  expect(await state(page,()=>st.badges.roots)).toEqual([1]);
  await page.click('#nav-pdx');
  await expect(page.locator('.pdx-badge-hd')).toHaveText(['Math badges','Roots badges']);
  await expect(page.locator('[data-badge="roots-1"]')).toHaveAttribute('aria-label',/^Stella Badge, won against /);
  expect(errors).toEqual([]);
});

test('Parents names the Stella Gym and Roots topics',async({page})=>{
  const errors=await boot(page);
  await state(page,()=>{
    const roots=QB.roots[1].findIndex(q=>/^The root SOL/.test(q[0]));
    st.log={[localISO(new Date())]:{['roots|'+questionTopic('roots',QB.roots[1][roots][0])+'|1']:'1101'}};
    save();
  });
  await openParents(page);
  await expect(page.locator('#parent-report')).toContainText('Stella Gym:');
  expect(errors).toEqual([]);
});

test('a save from before Roots loads with Roots at Stella',async({page})=>{
  const save={
    v:1,roster:1,activeId:'simon',
    kids:[{id:'simon',name:'Simon',avatar:'#001',data:{
      v:1,starter:0,activeIdx:0,team:[{num:'#001',level:8,xp:10}],dex:['#001'],subject:'math',
      stats:{math:{cor:4,att:4,level:2,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
      badges:{math:[1],reading:[],science:[]},items:{candy:0,great:0},settings:{grade:'auto'},
    }}],
  };
  const errors=await openGame(page,{save,subjects:SHIPPED});
  expect(await state(page,()=>({mb:st.badges.math,roots:st.stats.roots.level,rb:st.badges.roots,sub:st.subject}))).toEqual({mb:[1],roots:1,rb:[],sub:'math'});
  expect(errors).toEqual([]);
});

test('there is no Mix, and a new trainer picks Math or Roots before the first question',async({page})=>{
  const errors=await openGame(page,{subjects:SHIPPED});
  await page.evaluate(()=>pickStarter(0,false));
  expect(await state(page,()=>({phase:st.phase,q:st.q}))).toEqual({phase:'subject',q:null});
  await expect(page.locator('.subj-opt')).toHaveCount(2);
  expect(await page.locator('.subj-opt').evaluateAll(b=>b.map(x=>x.dataset.subj))).toEqual(['math','roots']);
  await expect(page.locator('body')).not.toContainText('Mix it up');
  // Dealing a question without a pick sends him back to the chooser.
  await state(page,()=>{st.phase='play';return loadQuestion();});
  expect(await state(page,()=>({phase:st.phase,q:st.q}))).toEqual({phase:'subject',q:null});
  await page.click('[data-subj="roots"]');
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>({sub:st.subject,q:st.q.subject}))).toEqual({sub:'roots',q:'roots'});
  expect(errors).toEqual([]);
});

test('a save left on Mix comes back to the chooser',async({page})=>{
  const save={
    v:1,roster:1,activeId:'simon',
    kids:[{id:'simon',name:'Simon',avatar:'#001',data:{
      v:1,starter:0,activeIdx:0,team:[{num:'#001',level:8,xp:10}],dex:['#001'],subject:'mix',
      stats:{math:{cor:0,att:0,level:1,cs:0,ws:0}},badges:{math:[]},items:{candy:0,great:0},settings:{grade:'auto'},
    }}],
  };
  const errors=await openGame(page,{save,subjects:SHIPPED});
  await expect(page.locator('.subj-opt')).toHaveCount(2);
  expect(await state(page,()=>({phase:st.phase,q:st.q}))).toEqual({phase:'subject',q:null});
  await page.click('[data-subj="math"]');
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>st.subject)).toBe('math');
  expect(errors).toEqual([]);
});
