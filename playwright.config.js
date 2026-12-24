// ES modules cannot load from file://, so the suite serves the repo root over HTTP.
const {defineConfig,devices}=require('@playwright/test');
const ipad={...devices['iPad Mini'],trace:'retain-on-failure'};
module.exports=defineConfig({
  testDir:'tests',
  fullyParallel:true,
  forbidOnly:!!process.env.CI,
  reporter:process.env.CI?[['list'],['github']]:'list',
  webServer:{
    command:'node scripts/serve.mjs',
    url:'http://127.0.0.1:4173/index.html',
    reuseExistingServer:!process.env.CI,
  },
  // A failure in CI keeps a trace (open it with `npx playwright show-trace`).
  projects:[
    {name:'chromium',use:{...ipad,browserName:'chromium'}},
    {name:'webkit',use:{...ipad,browserName:'webkit'}},
  ],
});
