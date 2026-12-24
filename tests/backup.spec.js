// Parents can download the iPad save and put a validated copy back. SAVE_V stays 1.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state,answer,reloadGame}=require('./helpers');
const fs=require('fs');
const os=require('os');
const path=require('path');

async function openParents(page){
  await page.click('#nav-pdx');
  await page.click('#parents-link');
  const q=await page.locator('#parent-q').innerText();
  const m=q.match(/(\d+)\s*times\s*(\d+)/i);
  for(const d of String(Number(m[1])*Number(m[2])))await page.locator(`[data-parent-digit="${d}"]`).click();
  await page.click('#parent-go');
  await expect(page.locator('#parent-report')).toBeVisible();
}

test('Parents can export the current pkq-save JSON',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await openParents(page);
  await expect(page.locator('#save-export')).toBeVisible();
  const [download]=await Promise.all([
    page.waitForEvent('download'),
    page.click('#save-export'),
  ]);
  const file=path.join(os.tmpdir(),'pkq-export.json');
  await download.saveAs(file);
  const data=JSON.parse(fs.readFileSync(file,'utf8'));
  expect(data.v).toBe(1);
  expect(data.roster).toBe(1);
  expect(Array.isArray(data.kids)).toBe(true);
  expect(errors).toEqual([]);
});

test('Parents import rejects invalid JSON and asks before replacing a save',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await state(page,()=>{st.stats.math.cor=7;save();});
  await openParents(page);
  await expect(page.locator('#save-import')).toBeVisible();

  const bad=path.join(os.tmpdir(),'pkq-bad.json');
  fs.writeFileSync(bad,'{not json');
  await page.locator('#save-import-file').setInputFiles(bad);
  await expect(page.locator('#save-import-msg')).toContainText(/could not|invalid|not a save/i);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);

  const good=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  good.kids[0].data.stats.math.cor=3;
  good.kids[0].data.extraKeep='yes';
  const goodPath=path.join(os.tmpdir(),'pkq-good.json');
  fs.writeFileSync(goodPath,JSON.stringify(good));
  await page.locator('#save-import-file').setInputFiles(goodPath);
  await expect(page.locator('#save-import-confirm')).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);
  await Promise.all([
    page.waitForEvent('load'),
    page.click('#save-import-yes'),
  ]);
  const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  expect(stored.v).toBe(1);
  expect(stored.kids[0].data.stats.math.cor).toBe(3);
  expect(stored.kids[0].data.extraKeep).toBe('yes');
  expect(errors).toEqual([]);
});

test('a failed restore write does not block later saves',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await state(page,()=>{st.stats.math.cor=7;save();});
  await openParents(page);
  const good=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  good.kids[0].data.stats.math.cor=3;
  const goodPath=path.join(os.tmpdir(),'pkq-restore-fail.json');
  fs.writeFileSync(goodPath,JSON.stringify(good));
  await page.locator('#save-import-file').setInputFiles(goodPath);
  await expect(page.locator('#save-import-confirm')).toBeVisible();
  await page.evaluate(()=>{
    const orig=Storage.prototype.setItem;
    window.__restoreOrig=orig;
    Storage.prototype.setItem=function(key,value){
      if(key==='pkq-save'){
        const err=new Error('quota');
        err.name='QuotaExceededError';
        throw err;
      }
      return orig.call(this,key,value);
    };
  });
  await page.click('#save-import-yes');
  await expect(page.locator('#save-import-msg')).toContainText(/could not save/i);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);
  await page.evaluate(()=>{Storage.prototype.setItem=window.__restoreOrig;});
  await page.click('#parent-back');
  await page.click('#nav-game');
  await answer(page,true);
  const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.att);
  expect(after).toBeGreaterThan(0);
  await reloadGame(page);
  expect(await state(page,()=>st.stats.math.att)).toBe(after);
  expect(errors).toEqual([]);
});

test('import rejects a wrong SAVE_V and a malformed kids list',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await state(page,()=>{st.stats.math.cor=7;save();});
  await openParents(page);

  const wrongV=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  wrongV.v=2;
  const wrongPath=path.join(os.tmpdir(),'pkq-wrong-v.json');
  fs.writeFileSync(wrongPath,JSON.stringify(wrongV));
  await page.locator('#save-import-file').setInputFiles(wrongPath);
  await expect(page.locator('#save-import-msg')).toContainText(/not a save/i);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);

  const badKids=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  badKids.kids='nope';
  const kidsPath=path.join(os.tmpdir(),'pkq-bad-kids.json');
  fs.writeFileSync(kidsPath,JSON.stringify(badKids));
  await page.locator('#save-import-file').setInputFiles(kidsPath);
  await expect(page.locator('#save-import-msg')).toContainText(/not a save/i);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);
  expect(errors).toEqual([]);
});

test('Keep what is here leaves the current save alone',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await state(page,()=>{st.stats.math.cor=7;save();});
  await openParents(page);
  const good=await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')));
  good.kids[0].data.stats.math.cor=3;
  const goodPath=path.join(os.tmpdir(),'pkq-keep.json');
  fs.writeFileSync(goodPath,JSON.stringify(good));
  await page.locator('#save-import-file').setInputFiles(goodPath);
  await expect(page.locator('#save-import-confirm')).toBeVisible();
  await page.click('#save-import-no');
  await expect(page.locator('#save-import-confirm')).toHaveCount(0);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pkq-save')).kids[0].data.stats.math.cor)).toBe(7);
  expect(errors).toEqual([]);
});

test('Choose a backup file is the secondary outlined action',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await openParents(page);
  const styles=await page.evaluate(()=>{
    const primary=getComputedStyle(document.getElementById('save-export'));
    const secondary=getComputedStyle(document.getElementById('save-import'));
    return {
      primaryBg:primary.backgroundColor,
      secondaryBg:secondary.backgroundColor,
      secondaryBorder:secondary.borderTopColor,
      secondaryWidth:secondary.borderTopWidth,
    };
  });
  expect(styles.primaryBg).toBe('rgb(255, 87, 34)');
  expect(styles.secondaryBg).toBe('rgb(255, 255, 255)');
  expect(styles.secondaryBorder).toBe('rgb(26, 26, 46)');
  expect(parseFloat(styles.secondaryWidth)).toBeGreaterThanOrEqual(2);
  expect(errors).toEqual([]);
});
