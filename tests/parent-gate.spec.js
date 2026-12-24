// The Parents check uses the same on-screen pad as typed math. A laptop
// keyboard should be able to type the answer too.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state}=require('./helpers');

async function openParentGate(page){
  const errors=await openGame(page);
  await startGame(page,'math');
  await page.click('#nav-pdx');
  await page.click('#parents-link');
  await expect(page.locator('#parent-q')).toBeVisible();
  return errors;
}

test('the parent gate accepts digits, Backspace, and Enter from the keyboard',async({page})=>{
  const errors=await openParentGate(page);
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  const ans=String(Number(m[1])*Number(m[2]));
  for(const d of ans)await page.keyboard.press(d);
  await expect(page.locator('#parent-read')).toHaveText(ans);
  await page.keyboard.press('Backspace');
  await expect(page.locator('#parent-read')).toHaveText(ans.slice(0,-1));
  await page.keyboard.press(ans.slice(-1));
  await expect(page.locator('#parent-read')).toHaveText(ans);
  await page.keyboard.press('Enter');
  await expect(page.locator('#parent-report')).toBeVisible();
  expect(await state(page,()=>parentUnlocked)).toBe(true);
  expect(errors).toEqual([]);
});

test('keyboard digits do nothing on the parent gate after it is unlocked',async({page})=>{
  const errors=await openParentGate(page);
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  for(const d of String(Number(m[1])*Number(m[2])))await page.keyboard.press(d);
  await page.keyboard.press('Enter');
  await expect(page.locator('#parent-report')).toBeVisible();
  await page.keyboard.press('1');
  await expect(page.locator('#parent-report')).toBeVisible();
  expect(errors).toEqual([]);
});
