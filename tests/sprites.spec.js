// Boot must not fetch every official-artwork PNG. Pokédex art can wait until
// that screen opens, and off-screen entries can lazy-load.
const {test,expect}=require('@playwright/test');
const {openGame,startGame,state}=require('./helpers');

test('boot does not request every Pokemon sprite',async({page})=>{
  const sprites=[];
  page.on('request',req=>{
    const url=req.url();
    if(url.includes('/official-artwork/')&&url.endsWith('.png')&&!url.includes('/shiny/'))sprites.push(url);
  });
  // helpers abort http, so count Image() constructions instead by wrapping Image.
  await page.addInitScript(()=>{
    window.__spritePreloads=0;
    const Orig=window.Image;
    window.Image=function(){
      window.__spritePreloads++;
      return new Orig();
    };
    window.Image.prototype=Orig.prototype;
  });
  const errors=await openGame(page);
  const n=await page.evaluate(()=>window.__spritePreloads||0);
  const total=await page.evaluate(()=>PKM.length);
  expect(total).toBeGreaterThan(300);
  expect(n).toBeLessThan(40);
  expect(errors).toEqual([]);
});

test('Pokedex sprites use lazy loading',async({page})=>{
  const errors=await openGame(page);
  await startGame(page,'math');
  await page.click('#nav-pdx');
  const lazy=await page.locator('#pokedex-page .pdx-entry img').evaluateAll(imgs=>imgs.slice(0,12).map(img=>img.getAttribute('loading')));
  expect(lazy.length).toBeGreaterThan(0);
  expect(lazy.every(v=>v==='lazy')).toBe(true);
  expect(errors).toEqual([]);
});
