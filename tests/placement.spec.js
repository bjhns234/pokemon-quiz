// A 30-day break used to drop a child back to Kindergarten because pruneLog
// threw away the tapes that placement reads. Proven tiers stay on the save
// (SAVE_V stays 1) so aging out the rolling log cannot undo a tier he already
// showed he could do.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,reloadGame}=require('./helpers');

const DAY=new Date(2026,10,18,12,0,0);
const LATER=new Date(2026,11,24,12,0,0); // 36 days later: the November tapes are gone.

function kid(data){
  return {
    v:1,roster:1,activeId:'simon',
    kids:[{
      id:'simon',name:'Simon',avatar:'#025',
      data:Object.assign({
        v:1,starter:0,activeIdx:0,
        team:[{num:'#025',level:12,xp:0}],
        dex:['#025'],
        subject:'math',
        stats:{
          math:{cor:40,att:40,level:3,cs:0,ws:0},
          reading:{cor:0,att:0,level:1,cs:0,ws:0},
          science:{cor:0,att:0,level:1,cs:0,ws:0},
        },
        badges:{math:[1,2],reading:[],science:[]},
        settings:{grade:'auto'},
      },data),
    }],
  };
}

const solid='1'.repeat(20);
function solidLog(){
  return {
    '2026-11-17':{'math|@|1':solid,'math|@|2':solid},
    '2026-11-18':{'math|@|1':solid,'math|@|2':solid},
  };
}

async function passParentGate(page){
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

test('a proven 2nd-grade save stays at 2nd grade after the 30-day log ages out',async({page})=>{
  await page.clock.install({time:DAY});
  const errors=await openGame(page,{save:kid({log:solidLog()})});
  expect(await state(page,()=>st.stats.math.level)).toBe(3);
  await state(page,()=>save());
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data);
  expect(stored.v).toBe(1);
  expect(stored.proven&&stored.proven.math).toBeGreaterThanOrEqual(2);

  await page.clock.setSystemTime(LATER);
  await reloadGame(page);
  expect(await state(page,()=>({
    v:SAVE_V,level:st.stats.math.level,badges:[...st.badges.math].sort(),
    pruned:Object.keys(pruneLog(st.log)||{}),
  }))).toEqual({v:1,level:3,badges:[1,2],pruned:[]});
  expect(errors).toEqual([]);
});

test('an old save with solid tapes older than 30 days migrates proven tiers on load',async({page})=>{
  await page.clock.install({time:LATER});
  const errors=await openGame(page,{save:kid({log:solidLog()})});
  expect(await state(page,()=>({v:SAVE_V,level:st.stats.math.level,badges:[...st.badges.math].sort()}))).toEqual({
    v:1,level:3,badges:[1,2],
  });
  expect(errors).toEqual([]);
});

test('an empty log with no proven tiers still starts at Kindergarten',async({page})=>{
  await page.clock.install({time:DAY});
  const errors=await openGame(page,{save:kid({})});
  expect(await state(page,()=>({level:st.stats.math.level,badges:[...st.badges.math].sort()}))).toEqual({
    level:1,badges:[1,2],
  });
  expect(errors).toEqual([]);
});

test('Parents still names 2nd grade after a 30-day break, and a Gym waits for fresh mastery',async({page})=>{
  await page.clock.install({time:DAY});
  const errors=await openGame(page,{save:kid({log:solidLog()})});
  await state(page,()=>save());
  await page.clock.setSystemTime(LATER);
  await reloadGame(page);
  expect(await state(page,()=>st.stats.math.level)).toBe(3);
  expect(await state(page,()=>st.gymOffer.math)).toBeNull();
  expect(await state(page,()=>masterySnapshot(st.log,'math',3).open)).toBe(false);

  if(!(await page.locator('#parents-link').isVisible()))await page.click('#nav-pdx');
  await page.click('#parents-link');
  await passParentGate(page);
  const card=page.locator('[data-progress-for="simon"]');
  await expect(card.locator('.prog-gym').first()).toContainText('2nd');
  await expect(card.locator('.prog-gym').first()).not.toContainText('Kindergarten');
  expect(errors).toEqual([]);
});

test('poor play after a break can still drop a proven tier',async({page})=>{
  await page.clock.install({time:DAY});
  const errors=await openGame(page,{save:kid({log:solidLog()})});
  await state(page,()=>save());
  await page.clock.setSystemTime(LATER);
  await reloadGame(page);
  expect(await state(page,()=>st.stats.math.level)).toBe(3);
  await state(page,()=>{
    st.stats.math.level=3;
    const today=localISO(new Date());
    const y=new Date();y.setDate(y.getDate()-1);
    // Last 20 tries have to touch two days, so each day keeps 10 misses.
    st.log={
      [localISO(y)]:{'math|@|3':'0'.repeat(10)},
      [today]:{'math|@|3':'0'.repeat(10)},
    };
    applyPlacement('math');
    maybeAccuracyDrop('math');
  });
  expect(await state(page,()=>st.stats.math.level)).toBeLessThan(3);
  expect(errors).toEqual([]);
});
