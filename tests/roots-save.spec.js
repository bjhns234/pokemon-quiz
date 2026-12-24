// Roots review mix has to survive a reload the same way math does. SAVE_V stays 1.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,reloadGame}=require('./helpers');

test('reviewCount.roots is written to the save and restored',async({page})=>{
  const errors=await openGame(page,{subjects:['math','roots']});
  await startGame(page,'roots');
  await state(page,()=>{st.reviewCount.roots=4;save();});
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data);
  expect(stored.v).toBe(1);
  expect(stored.reviewCount.roots).toBe(4);
  await reloadGame(page);
  expect(await state(page,()=>({v:SAVE_V,roots:st.reviewCount.roots}))).toEqual({v:1,roots:4});
  expect(errors).toEqual([]);
});
