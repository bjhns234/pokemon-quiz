// A mouse wheel beside the centered column still scrolls the page.
const {test,expect}=require('@playwright/test');
const {openGame,startGame}=require('./helpers');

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

async function wheelAt(page,x,y){
  await page.mouse.move(x,y);
  try{
    await page.mouse.wheel(0,400);
  }catch(e){
    // Mobile WebKit has no mouse wheel. The same handler still runs for a
    // dispatched wheel event, which is what the side-of-column path needs.
    await page.evaluate(({x,y})=>{
      const target=document.elementFromPoint(x,y)||document.body;
      target.dispatchEvent(new WheelEvent('wheel',{deltaY:400,clientX:x,clientY:y,bubbles:true,cancelable:true}));
    },{x,y});
  }
}

test('the wheel scrolls Parents from the space beside the column',async({page})=>{
  await page.setViewportSize({width:1440,height:900});
  const errors=await openGame(page,{subjects:['math']});
  await startGame(page);
  await openParents(page);
  const main=page.locator('#app-main');
  for(const x of [100,1340]){
    await main.evaluate(e=>{e.scrollTop=0;});
    const onSide=await page.evaluate(x=>!document.getElementById('app-main').contains(document.elementFromPoint(x,500)),x);
    expect(onSide).toBe(true);
    await wheelAt(page,x,500);
    await expect.poll(()=>main.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
  }
  // Over the column the browser still does its own scrolling.
  await main.evaluate(e=>{e.scrollTop=0;});
  await wheelAt(page,720,500);
  await expect.poll(()=>main.evaluate(e=>e.scrollTop)).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});
