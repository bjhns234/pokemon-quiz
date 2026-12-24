// Saving can fail (quota, private browsing) and a trainer payload can be
// unreadable. Neither case may crash the game or silently wipe a Pokédex.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer}=require('./helpers');

function rosterWithKid(data){
  return {
    v:1,roster:1,activeId:'simon',
    kids:[{id:'simon',name:'Simon',avatar:'#001',data}],
  };
}

const unreadable={
  v:1,starter:0,activeIdx:0,
  team:[{num:'#999',level:12,xp:4}],
  dex:['#999'],
  stats:{math:{cor:8,att:9,level:2,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
};

test('a localStorage write failure keeps play going and shows that progress is not saving',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await page.evaluate(()=>{
    const orig=Storage.prototype.setItem;
    Storage.prototype.setItem=function(key,value){
      if(key==='pkq-save'){
        const err=new Error('quota');
        err.name='QuotaExceededError';
        throw err;
      }
      return orig.call(this,key,value);
    };
  });
  await answer(page,true);
  expect(errors).toEqual([]);
  await expect(page.locator('#save-warn')).toBeVisible();
  await expect(page.locator('#save-warn')).toContainText(/not saving|isn't saving|cannot save|can't save/i);
  expect(await state(page,()=>st.stats.math.att)).toBeGreaterThan(0);
});

test('an unreadable trainer payload is kept and a starter pick does not overwrite it',async({page})=>{
  const save=rosterWithKid(unreadable);
  await page.addInitScript(s=>{localStorage.setItem('pkq-save',s);},JSON.stringify(save));
  const errors=await openGame(page);
  await expect(page.locator('#save-recover')).toBeVisible();
  await expect(page.locator('#save-recover')).toContainText(/could not read|can't read|unreadable|couldn’t read/i);
  expect(await state(page,()=>st.phase)).not.toBe('play');
  const before=await page.evaluate(()=>localStorage.getItem('pkq-save'));
  expect(before).toContain('#999');
  const pick=page.locator('#pick-0');
  if(await pick.count())await page.evaluate(()=>pickStarter(0,false));
  const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  expect(after.kids[0].data.team[0].num).toBe('#999');
  expect(errors).toEqual([]);
});

test('a parent can confirm a reset of an unreadable trainer, and only then is it replaced',async({page})=>{
  const save=rosterWithKid(unreadable);
  await page.addInitScript(s=>{localStorage.setItem('pkq-save',s);},JSON.stringify(save));
  const errors=await openGame(page);
  await expect(page.locator('#save-recover')).toBeVisible();
  await page.click('#save-recover-reset');
  await expect(page.locator('#save-recover-confirm')).toBeVisible();
  await expect(page.locator('#save-recover-reset')).toBeHidden();
  await expect(page.locator('#save-recover-no')).toBeVisible();
  await expect(page.locator('#save-recover-yes')).toHaveText("Yes, reset Simon's game");
  await page.click('#save-recover-yes');
  await expect(page.locator('.starter-card, #profile-new, #who-screen')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the recover card keeps its padding, and Back or Forward still shows it',async({page})=>{
  const save=rosterWithKid(unreadable);
  await page.addInitScript(s=>{localStorage.setItem('pkq-save',s);},JSON.stringify(save));
  const errors=await openGame(page);
  await page.setViewportSize({width:390,height:844});
  await expect(page.locator('#save-recover')).toBeVisible();
  const pad=await page.locator('#save-recover').evaluate(el=>{
    const s=getComputedStyle(el);
    return {left:parseFloat(s.paddingLeft),right:parseFloat(s.paddingRight)};
  });
  expect(pad.left).toBeGreaterThanOrEqual(20);
  expect(pad.right).toBeGreaterThanOrEqual(20);
  await page.goBack();
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.goForward();
  await expect(page.locator('#save-recover')).toBeVisible();
  await expect(page.locator('#save-recover')).toContainText("Could not read Simon's save");
  expect(errors).toEqual([]);
});

test('an unreadable trainer can switch to another kid on the same iPad',async({page})=>{
  const save={
    v:1,roster:1,activeId:null,
    kids:[
      {id:'simon',name:'Simon',avatar:'#001',data:unreadable},
      {id:'maya',name:'Maya',avatar:'#004',data:{
        v:1,starter:1,activeIdx:0,team:[{num:'#004',level:6,xp:2}],dex:['#004'],subject:'math',
        stats:{math:{cor:2,att:2,level:1,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
      }},
    ],
  };
  await page.addInitScript(s=>{localStorage.setItem('pkq-save',s);},JSON.stringify(save));
  const errors=await openGame(page);
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.locator('[data-pick="simon"]').click();
  await expect(page.locator('#save-recover')).toBeVisible();
  await expect(page.locator('#save-recover-switch')).toBeVisible();
  await expect(page.locator('#save-recover-switch')).toContainText(/Switch trainer/i);
  await page.click('#save-recover-reset');
  await expect(page.locator('#save-recover-confirm')).toBeVisible();
  await expect(page.locator('#save-recover-reset')).toBeHidden();
  await expect(page.locator('#save-recover-switch')).toBeHidden();
  await page.click('#save-recover-no');
  await expect(page.locator('#save-recover-reset')).toBeVisible();
  await expect(page.locator('#save-recover-switch')).toBeVisible();
  await page.click('#save-recover-switch');
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.locator('[data-pick="maya"]').click();
  await expect(page.locator('.qtext')).toBeVisible();
  expect(await state(page,()=>activeKid().name)).toBe('Maya');
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  expect(stored.kids.find(k=>k.id==='simon').data.team[0].num).toBe('#999');
  expect(errors).toEqual([]);
});

test('Switch trainer can add Noa without touching Simon unreadable save',async({page})=>{
  const save={
    v:1,roster:1,activeId:null,
    kids:[
      {id:'simon',name:'Simon',avatar:'#001',data:unreadable},
      {id:'maya',name:'Maya',avatar:'#004',data:{
        v:1,starter:1,activeIdx:0,team:[{num:'#004',level:6,xp:2}],dex:['#004'],subject:'math',
        stats:{math:{cor:2,att:2,level:1,cs:0,ws:0},reading:{cor:0,att:0,level:1,cs:0,ws:0},science:{cor:0,att:0,level:1,cs:0,ws:0}},
      }},
    ],
  };
  await page.addInitScript(s=>{localStorage.setItem('pkq-save',s);},JSON.stringify(save));
  const errors=await openGame(page);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.locator('[data-pick="simon"]').click();
  await expect(page.locator('#save-recover')).toBeVisible();
  const simonBefore=await page.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('pkq-save')).kids.find(k=>k.id==='simon').data));
  await page.click('#save-recover-switch');
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.click('#profile-new');
  await page.fill('#profile-name','Noa');
  await page.click('#profile-next');
  await expect(page.locator('#save-recover')).toHaveCount(0);
  await expect(page.locator('.starter-card')).toBeVisible();
  await expect(page.locator('.starter-card')).toContainText('Choose your starter!');
  await page.click('#pick-0');
  await expect(page.locator('#welcome-overlay.active')).toBeVisible();
  await page.click('#welcome-go');
  await expect(page.locator('[data-subj="math"]')).toBeVisible();
  await page.click('[data-subj="math"]');
  await expect(page.locator('.qtext')).toBeVisible();
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  const noa=stored.kids.find(k=>k.name==='Noa');
  expect(noa).toBeTruthy();
  expect(noa.data&&noa.data.team&&noa.data.team.length).toBeGreaterThan(0);
  expect(JSON.stringify(stored.kids.find(k=>k.id==='simon').data)).toBe(simonBefore);
  expect(stored.kids.find(k=>k.id==='simon').data.team[0].num).toBe('#999');
  await page.click('#who-btn');
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.locator('[data-pick="simon"]').click();
  await expect(page.locator('#save-recover')).toBeVisible();
  await expect(page.locator('#save-recover')).toContainText("Could not read Simon's save");
  await page.goBack();
  await expect(page.getByText("Who's playing?")).toBeVisible();
  await page.goForward();
  await expect(page.locator('#save-recover')).toBeVisible();
  await expect(page.locator('#save-recover')).toContainText("Could not read Simon's save");
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids.find(k=>k.id==='simon').data.team[0].num)).toBe('#999');
  expect(errors).toEqual([]);
});
