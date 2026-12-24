// Modules load over HTTP. playwright.config.js starts scripts/serve.mjs.
const GAME_URL='http://127.0.0.1:4173/index.html';

// Local YYYY-MM-DD, matching the game's localISO. Tests that used to hardcode
// November 2026 dates now build them from today so the suite stays inside the
// 30-day log window on any future calendar day.
function localISO(d){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return y+'-'+m+'-'+day;
}
function recentDays(n){
  const out=[];
  const today=new Date();
  for(let i=n;i>=1;i--){
    const d=new Date(today);
    d.setDate(today.getDate()-i);
    out.push(localISO(d));
  }
  return out;
}

// Opens the game with every network request refused, so a run never depends on
// the sprite CDN being up -- a missing sprite is just a broken image. `save`, if
// given, is written to localStorage before the page's own script runs, which is
// how a returning player's session is reproduced.
// Defaults to the shipped ENABLED_SUBJECTS (math and Roots). Pass
// subjects:['math'] for the math-only checks.
async function openGame(page,{save,subjects}={}){
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  // Sprites and any other remote host stay blocked. The game itself is served
  // from localhost so ES modules can load.
  await page.route(/^https?:/,r=>{
    if(r.request().url().startsWith('http://127.0.0.1:4173/'))return r.continue();
    return r.abort();
  });
  // A page variable, not localStorage: a storage write at page start can race
  // the save the previous page just made, and lose it on a reload.
  if(subjects)await page.addInitScript(v=>{window.__PKQ_SUBJECTS=v;},subjects);
  if(save)await page.addInitScript(s=>{
    // about:blank denies localStorage. The reload helper visits it, then the
    // game origin, where this script runs again and writes the save.
    try{localStorage.setItem('pkq-save',s);}catch(e){}
  },JSON.stringify(save));
  await page.goto(GAME_URL);
  return errors;
}

// Playwright 1.56 WebKit crashes on the next navigation after history.pushState,
// including page.reload() and page.goto() of the same game URL. Leaving through
// about:blank first avoids that crash. localStorage stays on the game origin.
async function reloadGame(page){
  const url=page.url();
  await page.goto('about:blank');
  await page.goto(url);
}

// Skips the starter screen and the reveal animation: first starter, not shiny.
// With one subject enabled, that deals the first question. With several, the
// chooser is what deals it, so chooseSubject still runs. Mix is no longer a
// shipped choice, so a missing or hidden subject falls back to math.
async function startGame(page,subject='math'){
  await page.evaluate(sub=>{
    pickStarter(0,false);
    const want=subjectChoices().indexOf(sub)>=0?sub:(subjectOn('math')?'math':enabledSubjects()[0]);
    chooseSubject(want);
  },subject);
}

// Puts reading and science back on offer. The page has to already be open.
async function enableAllSubjects(page){
  await page.evaluate(()=>{
    ENABLED_SUBJECTS.splice(0,ENABLED_SUBJECTS.length,'math','reading','science');
  });
}

// The game's state lives in top-level `let` bindings (st, QB, ...), which page
// functions can name directly. These wrap the calls the tests repeat.
const state=(page,fn,arg)=>page.evaluate(fn,arg);

// Answers the question on screen, skipping the anti-reflex arming pause that
// would otherwise swallow a tap made straight after the question appears.
function answer(page,correct){
  return page.evaluate(ok=>{
    st.armAt=0;
    const i=ok?st.q.correctIndex:st.q.answers.findIndex((_,j)=>j!==st.q.correctIndex&&!st.wrong.includes(j));
    handleAnswer(i);
  },correct);
}

// Deals the next question the way the Next button would, minus the random wild
// encounter roll, so a test decides for itself when an encounter happens.
const nextQuestion=page=>page.evaluate(()=>loadQuestion());

module.exports={GAME_URL,openGame,startGame,enableAllSubjects,state,answer,nextQuestion,localISO,recentDays,reloadGame};

// Line index for each starter the old avatar grid used to offer.
const STARTER_LINE={
  '001':0,'004':1,'007':2,'152':3,'258':8,'387':9,'495':12,'653':17,'722':18,'813':21,
};
// Name step, then the shared chooser. Skips the reveal animation: the pick
// still goes through pickStarter, which is what creates the trainer.
async function addTrainer(page,name,avatarOrLine){
  const key=String(avatarOrLine);
  const line=typeof avatarOrLine==='number'?avatarOrLine:(STARTER_LINE[key]??0);
  await page.click('#profile-new');
  await page.fill('#profile-name',name);
  await page.click('#profile-next');
  await page.locator('#pick-'+line).waitFor();
  await page.evaluate(li=>{
    pickStarter(li,false);
    if(st.phase==='subject')chooseSubject(subjectOn('math')?'math':enabledSubjects()[0]);
  },line);
  await page.locator('.qtext').waitFor({timeout:15000});
}
module.exports.addTrainer=addTrainer;

// Puts a specific question on screen, reset exactly as a fresh deal would be.
// Takes its QB address; with no address it finds the first question in `sub`
// whose stem names the Pokemon, for tests about the name being redrawn.
function serve(page,addr){
  return page.evaluate(a=>{
    loadQuestion();
    let {sub,lv,idx}=a;
    if(idx===undefined){
      lv=1;idx=-1;
      for(const l of Object.keys(QB[sub])){idx=QB[sub][l].findIndex(q=>q[0].includes('{P}'));if(idx>=0){lv=+l;break;}}
    }
    // Take it out of the deck the way a real deal does, or the deck could deal it
    // again a few questions later and throw off anything counting servings.
    const deck=QUEUES[sub][lv];const at=deck.indexOf(idx);if(at>=0)deck.splice(at,1);
    st.q=serveQuestion(sub,lv,idx,questionPname());
    render();
    return {sub,lv,idx};
  },addr);
}

// Levels the active Pokemon well past any evolution with a long way to its next
// level, so XP can be read off `xp` without a level-up or evolution interfering.
const pinXp=page=>page.evaluate(()=>{const t=activeTM();t.level=60;t.xp=0;});

module.exports.serve=serve;
module.exports.pinXp=pinXp;
