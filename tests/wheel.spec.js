// A mouse wheel beside the centered column still scrolls the page.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,addTrainer}=require('./helpers');

async function openParents(page){
  if(!(await page.locator('#parents-link').isVisible())){
    if(await page.locator('#nav-pdx').isVisible())await page.click('#nav-pdx');
  }
  await page.click('#parents-link');
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

test('the wheel scrolls Parents from the space beside the column',async({page})=>{
  await page.setViewportSize({width:1440,height:900});
  const errors=await openGame(page);
  await startGame(page);
  await openParents(page);
  const main=page.locator('#app-main');
  for(const x of [100,1340]){
    await main.evaluate(e=>{e.scrollTop=0;});
    const onSide=await page.evaluate(x=>!document.getElementById('app-main').contains(document.elementFromPoint(x,500)),x);
    expect(onSide).toBe(true);
    await page.mouse.move(x,500);
    await page.mouse.wheel(0,400);
    await expect.poll(()=>main.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
  }
  // Over the column the browser still does its own scrolling.
  await main.evaluate(e=>{e.scrollTop=0;});
  await page.mouse.move(720,500);
  await page.mouse.wheel(0,400);
  await expect.poll(()=>main.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});

// A laptop window locks the page scroller while Round done shows. Round done
// stays in the hidden game when Parents opens (here from who's playing, the
// path that hit this), and the lock used to follow it.
test('Parents scrolls on a laptop after a round ends',async({page})=>{
  await page.setViewportSize({width:1440,height:782});
  const errors=await openGame(page);
  await startGame(page);
  await state(page,()=>{
    st.phase='round';st.trainer=null;st.wild=null;st.bonusWild=false;
    if(!st.round)st.round=freshRound(10);
    Object.assign(st.round,{n:10,right:8,len:10,closed:true,marks:[1,1,1,1,1,1,1,1,0,0],xp:40});
    render();
  });
  await expect(page.locator('#round-done')).toBeVisible();
  const main=page.locator('#app-main');
  expect(await main.evaluate(e=>getComputedStyle(e).overflowY)).toBe('hidden');
  await page.evaluate(()=>openProfiles());
  await openParents(page);
  expect(await main.evaluate(e=>getComputedStyle(e).overflowY)).toBe('auto');
  await page.mouse.move(720,500);
  await page.mouse.wheel(0,400);
  await expect.poll(()=>main.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});
