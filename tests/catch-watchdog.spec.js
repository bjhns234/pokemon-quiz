// A catch overlay has no dismiss control. If a step throws or a timer is
// lost, finish() still has to run once, same as evolution and the starter reveal.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state}=require('./helpers');

test('playCatch finishes even if a later animation step never runs',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  const finished=await page.evaluate(()=>new Promise(resolve=>{
    const pi=piByName('Pidgey');
    const later=window.setTimeout;
    let n=0;
    window.setTimeout=(fn,ms)=>{
      n++;
      // Let the watchdog through, drop the animation beats.
      if(ms>=9000)return later(fn,ms);
      return 0;
    };
    playCatch(pi,false,()=>resolve(true));
    later(()=>resolve(false),20000);
  }));
  expect(finished).toBe(true);
  await expect(page.locator('#catch-overlay.active')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('returning to Game from Who\'s playing redraws the question instead of a stale wild card',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await state(page,()=>{
    const pi=piByName('Pidgey');
    st.wild={pi,level:4,shiny:false,correctStreak:1,misses:0};
    st.phase='wild';
    st.tries=0;st.cor=false;
    render();
  });
  await expect(page.locator('.wild-card')).toBeVisible();
  await page.click('#who-btn');
  await expect(page.getByText("Who's playing?")).toBeVisible();
  // Safari swipe-back during a catch can leave the wild card in the hidden
  // game DOM. Coming back has to paint the current phase.
  await page.evaluate(()=>{
    st.wild=null;
    st.phase='play';
    st.q=null;
  });
  await page.locator('[data-pick]').first().click();
  await expect(page.locator('.wild-card')).toHaveCount(0);
  await expect(page.locator('.qtext')).toBeVisible();
  expect(errors).toEqual([]);
});
