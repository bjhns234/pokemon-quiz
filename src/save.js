// save module, split from index.html. Behavior is unchanged.
import { GYM_KID_HP, GYM_LEADERS, GYM_LEAD_HP, LOG_EPOCH, PROFILE_MAX, RECENT_WINDOW, REVIEW, SAVE_KEY, SAVE_PAYLOAD_KEYS, SAVE_V, SUBJ_CHOICES, SUBJ_MIX, SUBS, TRAINERS, TRAINER_EVERY, TRAINER_HITS, TRAINER_Q, WARMUP_N, activeSubject, multiSubject, subjectOn, subjectPicked } from './constants.js';
import { gymPayload, gymTiers, hasBadgeLeaders, knownLeader } from './gym.js';
import { parseLog, pruneLog } from './log.js';
import { freshPractice, mathLock, migrateProven, parsePractice, placementTarget, provenPayload, refreshProvenFromLog } from './mastery.js';
import { NUM_TO_PI, PKM, familyOf } from './pokemon.js';
import { QB, QLEVELS, QUEUES, maxLevel, shuffle } from './questions.js';
import { importingSave, profiles, saveFailed, setOpeningWho, setProfiles, setSaveFailed, setUnreadableActive, st } from './state.js';

export { SAVE_KEY, SAVE_V } from './constants.js';

export function mkStat(){return{cor:0,att:0,level:1,cs:0,ws:0};}
export function mkState(saved){
  const s={
    phase:'starter',
    starter:null,
    team:[],
    activeIdx:0,
    q:null,sel:null,cor:false,
    tries:0,wrong:[],armAt:0,lastXp:0,
    // Digits tapped on the number pad for the question on screen. Not saved:
    // a reload deals a fresh question anyway.
    draft:'',
    missDraft:'',
    // helped: he asked for the hint on this question before answering it.
    helped:false,
    // Rematch queue, and the count of questions served this session that its
    // due-times are measured in. See REVIEW.
    review:[],served:0,rematchMsg:null,
    // Questions dealt in this sitting, oldest first. Saved so a reload does not
    // open on the one he just had. Not a score and not a tier.
    seen:[],
    // served-count of the last Rematch dealt. Session only: a new sitting may
    // lead with a saved Rematch the way it always has.
    lastRematchAt:null,
    pdx:new Array(PKM.length).fill(false),
    // A second, parallel Pokedex. Shinies are tracked apart from regulars so
    // one Pokemon can be recorded twice -- once in each colour.
    sdx:new Array(PKM.length).fill(false),
    streak:0,anim:'',
    // The running streak is deliberately not restored (a session starts fresh),
    // but the record it set is the one streak fact worth keeping.
    bestStreak:0,newRecord:false,streakMsg:null,
    stats:{math:mkStat(),reading:mkStat(),science:mkStat(),roots:mkStat()},
    // Badges already earned, per subject. A tier below the current difficulty
    // counts as earned even in old saves, so nobody replays a step they cleared
    // before Gyms existed.
    badges:{math:[],reading:[],science:[],roots:[]},
    // Who was beaten for each badge: {math:{1:'Eevee'}}. Older badges have none.
    badgeLeaders:{},
    // A pending Gym offer: {tier, cool}. cool is practice questions left before
    // a rematch. Not now does not set this.
    gymOffer:{math:null,reading:null,science:null,roots:null},
    gym:null,
    gymLeaderNext:0,
    award:null,
    items:{candy:0,great:0},
    // Tiers whose Gym prize was already paid. Survives a level drop, so winning
    // the same badge again does not hand out another candy, ball, or partner.
    prizes:{math:[],reading:[],science:[],roots:[]},
    // Not now, kept across a reload. Cleared when the next practice question is dealt.
    gymSnooze:{math:false,reading:false,science:false},
    holdSnooze:false,
    wild:null,
    pendingEvo:null,
    lvlUpMsg:null,
    subject:activeSubject(SUBJ_MIX),
    subjectReturn:null,
    switchReturn:null,
    // 0 is Auto: the same move-up and move-down as always. 1–4 lock math at
    // that tier. Missing on old saves, which is Auto.
    grade:0,
    // Regular questions dealt per subject while the tier is past 1. Every
    // 5th one is a review. Not a score.
    reviewCount:{math:0,reading:0,science:0,roots:0},
    // Miss topics and the last few answers, for the parent page. Empty on old
    // saves: those answers still live in stats, they just were not tagged.
    practice:freshPractice(),
    // Per-day skill totals for the parent report, and the eligible tape the
    // Gym line (and a later mastery check) reads. Missing on old saves.
    log:{},
    // Highest tier per subject that mastery (or a Gym win) has already proved.
    // Optional on old saves. SAVE_V stays 1. Aging the 30-day log must not
    // drop a child who already showed the work.
    proven:{math:0,reading:0,science:0,roots:0},
    // Day tracking began for this child. Optional on old saves.
    logSince:'',
    // Optional. A warm-up in progress, parent notes about a one-tier move,
    // and the ring-refill cursor for the tier he was moved down to.
    warmup:null,
    moves:[],
    redo:{},
    backPending:false,
    // Trainer battles. sinceBattle counts answers toward the next one,
    // battleOwed means one starts at the next question, trainerNext is the
    // rotation, and trainerWins is for the Parents page. Old saves have none.
    sinceBattle:0,
    battleOwed:false,
    trainerNext:0,
    trainerWins:0,
    trainer:null,
  };
  if(saved){
    s.starter=saved.starter;
    s.team=saved.team;
    s.activeIdx=saved.activeIdx;
    s.pdx=saved.pdx;
    s.sdx=saved.sdx;
    s.stats=saved.stats;
    s.badges=saved.badges;
    s.badgeLeaders=saved.badgeLeaders||{};
    s.gymOffer=saved.gymOffer;
    s.gym=saved.gym;
    s.gymLeaderNext=Math.max(0,saved.gymLeaderNext|0);
    s.award=saved.award;
    s.items=saved.items;
    s.prizes=saved.prizes;
    s.gymSnooze=saved.gymSnooze;
    s.subject=saved.subject;
    s.bestStreak=saved.bestStreak;
    s.review=saved.review;
    s.seen=saved.seen||[];
    s.practice=saved.practice||freshPractice();
    s.log=saved.log||{};
    s.proven=saved.proven||{math:0,reading:0,science:0,roots:0};
    s.logSince=saved.logSince||'';
    s.grade=saved.grade|0;
    s.warmup=saved.warmup||null;
    s.moves=Array.isArray(saved.moves)?saved.moves:[];
    s.redo=saved.redo||{};
    s.backPending=!!saved.backPending;
    s.sinceBattle=Math.max(0,saved.sinceBattle|0);
    s.battleOwed=!!saved.battleOwed;
    s.trainerNext=Math.max(0,saved.trainerNext|0);
    s.trainerWins=Math.max(0,saved.trainerWins|0);
    s.trainer=saved.trainer||null;
    if(saved.reviewCount){
      SUBS.forEach(sub=>{s.reviewCount[sub]=Math.max(0,saved.reviewCount[sub]|0);});
    }
    // An award, a Gym, or a trainer battle in progress is resumed. A wild
    // fight still in progress is not. A catch or evolution is written down
    // the moment it happens, so leaving during the animation keeps the Pokémon.
    s.phase=saved.award?'award':saved.gym?'gym':saved.trainer?'trainer':saved.team.length>0?'play':'starter';
  }
  parkHiddenSubject(s);
  return s;
}
// A save can still name reading or science. That choice stays stored, so
// turning the flag back on restores it. Play asks an enabled subject
// instead. The team, XP, levels, badges, and streaks stay. A Gym or award
// for a hidden subject is set aside so load never waits on a question
// that will not be dealt.
export function parkHiddenSubject(s){
  if(s.gym&&!subjectOn(s.gym.sub)){
    s.gym=null;
    if(s.phase==='gym')s.phase=s.team&&s.team.length?'play':'starter';
  }
  if(s.award&&!subjectOn(s.award.sub)){
    s.award=null;
    if(s.phase==='award')s.phase=s.team&&s.team.length?'play':'starter';
  }
  if(s.phase==='subject'&&!multiSubject()){
    s.phase=s.subjectReturn||(s.team&&s.team.length?'play':'starter');
    s.subjectReturn=null;
  }
  // With more than one subject he has to pick one before playing.
  if(multiSubject()&&s.phase==='play'&&!subjectPicked(s)){
    s.subjectReturn='play';
    s.phase='subject';
  }
}

// The one place that decides which of the two Pokedexes an entry lands in.
export function markDex(pi,shiny){(shiny?st.sdx:st.pdx)[pi]=true;}

// One trainer's durable progress. Same shape the game used to store on its own,
// plus `practice` for the parent page. Optional fields stay optional.
// SAVE_V stays 1 — bumping it would wipe Pokedexes to add a feature.
export function gamePayload(){
  const payload={
    v:SAVE_V,
    starter:st.starter,
    activeIdx:st.activeIdx,
    // keyed by dex number, not array index, so PKM can grow without
    // silently remapping someone's team onto the wrong Pokemon
    team:st.team.map(t=>{
      // The animation can still be showing the old form. The save already
      // has the evolved one, from the moment the level-up happened.
      let pi=t.pi;
      const evo=st.pendingEvo;
      if(evo&&t===activeTM()&&evo.fromPi===pi&&PKM[evo.toPi])pi=evo.toPi;
      return {num:PKM[pi].num,level:t.level,xp:t.xp,shiny:!!t.shiny};
    }),
    dex:st.pdx.map((caught,i)=>caught?PKM[i].num:null).filter(Boolean),
    shinyDex:st.sdx.map((caught,i)=>caught?PKM[i].num:null).filter(Boolean),
    stats:st.stats,
    subject:st.subject,
    bestStreak:st.bestStreak,
    // Stored by QB address plus the question text, so an edit to the question
    // bank can't quietly turn a saved Rematch into a different question.
    review:st.review.map(r=>({sub:r.sub,lv:r.lv,idx:r.idx,q:QB[r.sub][r.lv][r.idx][0],wins:r.wins,why:r.why==='help'?'help':'miss'})),
    seen:seenPayload(),
    badges:st.badges,
    badgeLeaders:hasBadgeLeaders()?st.badgeLeaders:undefined,
    gymOffer:st.gymOffer,
    items:{candy:Math.max(0,st.items.candy|0),great:Math.max(0,st.items.great|0)},
    prizes:st.prizes,
    gymSnooze:st.gymSnooze,
    // A battle still being fought, including the open question: tries, help,
    // ruled-out answers, and the thinking time left. A solved one advances
    // on load so the same hit cannot score twice.
    gym:gymPayload(),
    gymLeaderNext:(st.gymLeaderNext|0)>0?st.gymLeaderNext|0:undefined,
    award:st.award||undefined,
    practice:parsePractice(st.practice),
    // Optional. Old saves have none; an empty log is the same as missing.
    log:pruneLog(st.log),
    proven:provenPayload(),
    logSince:/^\d{4}-\d{2}-\d{2}$/.test(st.logSince)?st.logSince:LOG_EPOCH,
    // Auto for every trainer. Legacy grade ceilings are ignored on load. SAVE_V stays 1.
    settings:{grade:'auto'},
    reviewCount:{
      math:Math.max(0,(st.reviewCount&&st.reviewCount.math)|0),
      reading:Math.max(0,(st.reviewCount&&st.reviewCount.reading)|0),
      science:Math.max(0,(st.reviewCount&&st.reviewCount.science)|0),
      roots:Math.max(0,(st.reviewCount&&st.reviewCount.roots)|0),
    },
  };
  // Optional. Missing on old saves, and omitted again while they're empty,
  // so a Pokédex saved before warm-ups still round-trips.
  if(st.warmup)payload.warmup={
    sub:st.warmup.sub,home:st.warmup.home|0,tier:st.warmup.tier|0,
    topic:String(st.warmup.topic||'').slice(0,80),
    queue:(st.warmup.queue||[]).slice(0,WARMUP_N),
    at:st.warmup.at|0,
  };
  if(st.moves&&st.moves.length)payload.moves=st.moves.slice(-8);
  if(st.redo&&Object.keys(st.redo).length)payload.redo=st.redo;
  if(st.backPending)payload.backPending=true;
  // Optional. Missing on old saves, and omitted while empty, so a Pokédex
  // from before trainer battles still round-trips.
  if((st.sinceBattle|0)>0)payload.sinceBattle=st.sinceBattle|0;
  if(st.battleOwed)payload.battleOwed=true;
  if((st.trainerNext|0)>0)payload.trainerNext=st.trainerNext|0;
  if((st.trainerWins|0)>0)payload.trainerWins=st.trainerWins|0;
  const battle=trainerPayload();
  if(battle)payload.trainer=battle;
  return payload;
}
export function seenPayload(){
  const list=(st.seen||[]).map(r=>({sub:r.sub,lv:r.lv,idx:r.idx,q:r.q}));
  const t=st.q&&st.q.tmpl;
  if(t&&t.raw&&QB[t.sub]&&QB[t.sub][t.lv]&&QB[t.sub][t.lv][t.idx]){
    const item={sub:t.sub,lv:t.lv,idx:t.idx,q:t.raw[0]};
    const kept=list.filter(r=>!(r.sub===item.sub&&r.lv===item.lv&&r.idx===item.idx));
    kept.push(item);
    return kept.slice(-RECENT_WINDOW);
  }
  return list.slice(-RECENT_WINDOW);
}
export let save = function save(){
  if(importingSave)return;
  // A brand-new tablet has no trainer until the first starter is picked, unless
  // someone already made a profile from the "who's playing" screen.
  if(!activeKid()){
    if(st.team.length===0)return;
    ensureProfile();
  }
  SUBS.forEach(refreshProvenFromLog);
  captureActive();
  writeRoster();
}
export function clearSave(){
  try{localStorage.removeItem(SAVE_KEY);}catch(e){}
}

// Optional save fields. A bad or missing value is the same as an old save.
export function parseWarmup(raw){
  if(!raw||typeof raw!=='object'||!SUBS.includes(raw.sub))return null;
  const home=raw.home|0,tier=raw.tier|0,at=raw.at|0;
  const bank=QB[raw.sub]&&QB[raw.sub][tier];
  if(!bank||home<1||tier<1||at<0)return null;
  if(!Array.isArray(raw.queue)||raw.queue.length<1||raw.queue.length>WARMUP_N)return null;
  const queue=raw.queue.map(i=>i|0);
  if(!queue.every(i=>i>=0&&i<bank.length)||at>queue.length)return null;
  if(at>=queue.length)return null;
  return {sub:raw.sub,home,tier,at,queue,topic:typeof raw.topic==='string'?raw.topic.slice(0,80):''};
}
export function parseMoves(raw){
  if(!Array.isArray(raw))return [];
  return raw.filter(m=>m&&SUBS.includes(m.sub)&&/^\d{4}-\d{2}-\d{2}$/.test(m.day)&&(m.tier|0)>=1)
    .slice(-8).map(m=>{
      const row={sub:m.sub,tier:m.tier|0,day:m.day};
      const from=m.from|0;
      if(from>=1&&from<=8&&from!==row.tier)row.from=from;
      return row;
    });
}
export function parseRedo(raw){
  const out={};
  if(!raw||typeof raw!=='object')return out;
  SUBS.forEach(sub=>{
    const r=raw[sub];
    if(!r||typeof r!=='object')return;
    const tier=r.tier|0,fresh=r.fresh|0;
    if(tier<1||tier>8||fresh<0||fresh>10000)return;
    out[sub]={tier,fresh};
  });
  return out;
}
export function routeTrainers(){return TRAINERS.filter(t=>!t.door);}
export function trainerById(id){return TRAINERS.find(t=>t.id===id)||null;}
// The Parents line for trainer battles. An old save's trainer stars count.
export function trainerReportLine(kid){
  let wins;
  if(kid&&kid.id===profiles.activeId&&st)wins=st.trainerWins|0;
  else{
    const data=(kid&&kid.data)||{};
    wins=Math.max(0,data.trainerWins|0)||parseStars(data.trainerStars).length;
  }
  return `Trainer battles won: ${wins}.`;
}
export function parseStars(raw){
  if(!Array.isArray(raw))return [];
  const ids=routeTrainers().map(t=>t.id);
  const out=[];
  raw.forEach(id=>{
    if(typeof id==='string'&&ids.indexOf(id)>=0&&out.indexOf(id)<0)out.push(id);
  });
  return out;
}
export function parseTrainer(raw){
  if(!raw||typeof raw!=='object')return null;
  const t=trainerById(raw.id);
  if(!t)return null;
  const over=raw.over==='win'||raw.over==='lose'?raw.over:null;
  let q=null;
  const src=raw.q;
  if(src&&SUBS.includes(src.sub)&&QB[src.sub]&&QB[src.sub][src.lv]&&QB[src.sub][src.lv][src.idx|0]){
    q={sub:src.sub,lv:src.lv|0,idx:src.idx|0,warmup:!!src.warmup,bankReview:!!src.bankReview,rematch:!!src.rematch};
    if(Array.isArray(src.order))q.order=src.order.map(i=>i|0);
    if(src.helped)q.helped=true;
  }
  return {
    id:t.id,
    hits:Math.max(0,Math.min(TRAINER_HITS,raw.hits|0)),
    qn:Math.max(0,Math.min(TRAINER_Q,raw.qn|0)),
    gained:Math.max(0,raw.gained|0),
    over,
    intro:!!raw.intro&&!over,
    miss:!!raw.miss&&!over,
    showHit:!!raw.showHit&&!over,
    prize:!!raw.prize||over==='win',
    level:Math.max(2,raw.level|0),
    q,
    results:Array.isArray(raw.results)?raw.results.filter(x=>x==='hit'||x==='miss').slice(0,TRAINER_Q):[],
  };
}
export function trainerPayload(){
  const b=st.trainer;
  if(!b||!trainerById(b.id))return undefined;
  const out={
    id:b.id,
    hits:b.hits|0,
    qn:b.qn|0,
    gained:Math.max(0,b.gained|0),
    level:Math.max(2,b.level|0),
  };
  if(b.over)out.over=b.over;
  if(b.intro)out.intro=true;
  if(b.miss)out.miss=true;
  if(b.showHit)out.showHit=true;
  if(b.prize)out.prize=true;
  if(b.results&&b.results.length)out.results=b.results.filter(x=>x==='hit'||x==='miss').slice(0,TRAINER_Q);
  const tmpl=st.q&&st.q.tmpl;
  if(!b.intro&&!b.over&&tmpl&&QB[tmpl.sub]&&QB[tmpl.sub][tmpl.lv]){
    out.q={sub:tmpl.sub,lv:tmpl.lv|0,idx:tmpl.idx|0};
    if(Array.isArray(tmpl.order))out.q.order=tmpl.order.slice();
    if(st.helped)out.q.helped=true;
    if(st.q.warmup)out.q.warmup=true;
    if(st.q.bankReview)out.q.bankReview=true;
    if(st.q.rematch)out.q.rematch=true;
  }else if(b.q){
    out.q=b.q;
  }
  return out;
}
export function parseGameSave(data){
  try{
    if(!data||data.v!==SAVE_V)return null;

    const loaded=(data.team||[]).map(t=>{
      const pi=NUM_TO_PI[t&&t.num];
      if(pi===undefined)return null;
      return{pi,level:Math.max(1,t.level|0),xp:Math.max(0,t.xp|0),shiny:!!(t&&t.shiny)};
    }).filter(Boolean);
    if(loaded.length===0)return null;

    // Wild encounters used to offer a family he already had, so some saves hold
    // two of one family in the same colour (two Arcanines, or a Growlithe beside
    // an Arcanine that would grow into a second one). Keep one per family and
    // colour -- the highest level, then the furthest evolved -- in the slot the
    // first copy held, so the team order he's used to barely moves.
    const famKey=t=>familyOf(t.pi)[0]+(t.shiny?'s':'r');
    const better=(a,b)=>b.level!==a.level?b.level>a.level:b.pi>a.pi;
    const keep=new Map();
    loaded.forEach(t=>{const k=famKey(t);if(!keep.has(k)||better(keep.get(k),t))keep.set(k,t);});
    const team=[];const seen=new Set();
    loaded.forEach(t=>{const k=famKey(t);if(!seen.has(k)){seen.add(k);team.push(keep.get(k));}});
    const savedActive=loaded[Math.min(Math.max(0,data.activeIdx|0),loaded.length-1)];
    const activeIdx=team.findIndex(t=>famKey(t)===famKey(savedActive));

    const pdx=new Array(PKM.length).fill(false);
    (data.dex||[]).forEach(n=>{const pi=NUM_TO_PI[n];if(pi!==undefined)pdx[pi]=true;});
    const sdx=new Array(PKM.length).fill(false);
    (data.shinyDex||[]).forEach(n=>{const pi=NUM_TO_PI[n];if(pi!==undefined)sdx[pi]=true;});
    team.forEach(t=>{(t.shiny?sdx:pdx)[t.pi]=true;});

    const stats={};
    SUBS.forEach(sub=>{
      const s=(data.stats||{})[sub]||{};
      stats[sub]={
        cor:Math.max(0,s.cor|0),
        att:Math.max(0,s.att|0),
        level:Math.min(maxLevel(sub),Math.max(1,s.level|0)),
        cs:Math.max(0,s.cs|0),
        ws:Math.max(0,s.ws|0),
      };
    });

    // A saved Rematch is kept only if it still points at the question it was
    // saved from. `due` is session-relative, so it isn't stored: they come back
    // spread through the start of the next session instead, a few questions apart.
    const review=(Array.isArray(data.review)?data.review:[]).filter(r=>
      r&&SUBS.includes(r.sub)&&QB[r.sub][r.lv]&&QB[r.sub][r.lv][r.idx]&&QB[r.sub][r.lv][r.idx][0]===r.q
    ).slice(-REVIEW.max).map((r,i)=>({sub:r.sub,lv:r.lv,idx:r.idx,wins:Math.max(0,r.wins|0),due:2+i*3,why:r.why==='help'?'help':'miss'}));

    // Missing on old saves. A row is kept only while it still names the same
    // question, same rule as a Rematch, so an edited stem cannot block a
    // different question that inherited its slot.
    const seenQs=(Array.isArray(data.seen)?data.seen:[]).filter(r=>
      r&&SUBS.includes(r.sub)&&QB[r.sub]&&QB[r.sub][r.lv]&&QB[r.sub][r.lv][r.idx]&&QB[r.sub][r.lv][r.idx][0]===r.q
    ).slice(-RECENT_WINDOW).map(r=>({sub:r.sub,lv:r.lv|0,idx:r.idx|0,q:r.q}));

    // Tiers below the saved difficulty were already earned, Gym or not. Union
    // them with any badges the save names. A badge above the saved tier stays
    // in the case, but it does not move the tier back up.
    // Legacy settings.grade ceilings are ignored. Every trainer uses Auto
    // mastery placement, and SAVE_V stays 1 so old Pokédexes still load.
    const mathLock=0;
    const badges={};
    SUBS.forEach(sub=>{
      const level=stats[sub].level;
      const set=new Set();
      const locked=sub==='math'&&mathLock;
      for(let t=1;t<level;t++)set.add(t);
      const raw=(data.badges||{})[sub];
      if(Array.isArray(raw))raw.forEach(t=>{t=t|0;if(t>=1&&t<=gymTiers(sub))set.add(t);});
      // A badge never raises the saved level. A 3-miss drop keeps the
      // badge, and loading must not climb back up to it. Tiers below the
      // saved level were already earned, so those badges are filled in.
      stats[sub].level=Math.min(maxLevel(sub),level);
      if(locked&&stats[sub].level>mathLock)stats[sub].level=mathLock;
      for(let t=1;t<stats[sub].level;t++)set.add(t);
      badges[sub]=[...set].filter(t=>t>=1&&t<=gymTiers(sub)).sort((a,b)=>a-b);
    });
    const gymOffer={};
    SUBS.forEach(sub=>{
      const raw=(data.gymOffer||{})[sub];
      if(!raw){gymOffer[sub]=null;return;}
      const tier=raw.tier|0;
      const cool=Math.max(0,raw.cool|0);
      if(tier!==stats[sub].level||tier<1||tier>gymTiers(sub)||badges[sub].indexOf(tier)>=0){gymOffer[sub]=null;return;}
      gymOffer[sub]={tier,cool};
    });
    let gym=null;
    const g=data.gym;
    if(g&&SUBS.includes(g.sub)&&QB[g.sub][g.tier]&&g.tier===stats[g.sub].level&&Array.isArray(g.queue)){
      const n=QB[g.sub][g.tier].length;
      const queue=g.queue.map(i=>i|0);
      const qi=g.qi|0,kid=g.kid|0,lead=g.lead|0;
      if(queue.length&&queue.every(i=>i>=0&&i<n)&&qi>=0&&qi<queue.length&&kid>=1&&kid<=GYM_KID_HP&&lead>=1&&lead<=GYM_LEAD_HP){
        const wrong=Array.isArray(g.wrong)?g.wrong.map(i=>i|0).filter(i=>i>=0&&i<4):[];
        gym={
          sub:g.sub,tier:g.tier|0,queue,qi,kid,lead,solved:!!g.solved,over:null,
          // Saves from before rotating leaders have none: that was Pikachu.
          leader:knownLeader(g.leader),
          tries:Math.max(0,g.tries|0),helped:!!g.helped,wrong,
          armLeft:Math.max(0,g.armLeft|0),
          timerLeft:typeof g.timerLeft==='number'?Math.max(0,g.timerLeft):null,
          timerKnown:typeof g.timerLeft==='number'||g.timerLeft===null,
        };
      }
    }
    const prizes={};
    SUBS.forEach(sub=>{
      const raw=(data.prizes||{})[sub];
      const set=new Set();
      if(Array.isArray(raw))raw.forEach(t=>{t=t|0;if(t>=1&&t<=gymTiers(sub))set.add(t);});
      prizes[sub]=[...set].sort((a,b)=>a-b);
    });
    const gymSnooze={};
    SUBS.forEach(sub=>{gymSnooze[sub]=!!(data.gymSnooze&&data.gymSnooze[sub]);});
    let award=null;
    if(!gym&&data.award&&SUBS.includes(data.award.sub)){
      const a=data.award;
      const tier=a.tier|0;
      if(tier>=1&&tier<=gymTiers(a.sub)){
        let partner=null;
        if(a.partner&&NUM_TO_PI[a.partner.num]!==undefined){
          partner={num:a.partner.num,shiny:!!a.partner.shiny,level:Math.max(1,a.partner.level|0)};
        }
        award={sub:a.sub,tier,again:!!a.again,partner,xp:Math.max(0,a.xp|0),candy:Math.max(0,a.candy|0),great:Math.max(0,a.great|0),grew:!!a.grew,leader:knownLeader(a.leader)};
      }
    }
    const itemN=n=>Math.max(0,(n|0));
    const items={
      candy:itemN(data.items&&data.items.candy),
      great:itemN(data.items&&data.items.great),
    };
    const reviewCount={};
    SUBS.forEach(sub=>{
      const raw=data.reviewCount&&data.reviewCount[sub];
      reviewCount[sub]=Math.max(0,raw|0);
    });

    // Not solid, including a save with no tape: start at the first tier that
    // is not solid. A Gym in progress and a saved invite stay where they are.
    // Badges, tallies, and the log stay. The grade lock is not a floor.
    const placedLog=parseLog(data.log);
    const proven=migrateProven(data.proven,placedLog,stats);
    SUBS.forEach(sub=>{
      if(gym&&gym.sub===sub)return;
      if(gymOffer[sub])return;
      const next=placementTarget(stats,placedLog,sub,proven);
      if(next<stats[sub].level)stats[sub].level=next;
    });

    return{
      starter:typeof data.starter==='number'?data.starter:null,
      activeIdx,
      // Saves written before the chooser existed have no subject; falling back
      // to mix reproduces exactly how they used to behave when every subject
      // is offered, so SAVE_V holds. A subject the flag turned off stays
      // stored. Play asks an enabled subject instead, and turning the flag
      // back on restores this choice. The stored object is not rewritten here.
      subject:SUBJ_CHOICES.includes(data.subject)?data.subject:SUBJ_MIX,
      // Saves from before records existed have none; 0 just means "no record yet",
      // so SAVE_V holds here the same way it did for the subject chooser.
      bestStreak:Math.max(0,data.bestStreak|0),
      // Older saves have no Rematches; an empty queue is exactly what they meant.
      review,
      seen:seenQs,
      // Saves from before shinies existed carry no `shiny` on team members and
      // no shinyDex; both default to "nothing is shiny", which is exactly what
      // those saves meant. SAVE_V holds again -- bumping it would wipe every
      // existing Pokedex to add a feature almost no save has yet used.
      team,pdx,sdx,stats,badges,gymOffer,gym,award,prizes,gymSnooze,
      gymLeaderNext:Math.max(0,data.gymLeaderNext|0)%GYM_LEADERS.length,
      badgeLeaders:parseBadgeLeaders(data.badgeLeaders),
      items,
      practice:parsePractice(data.practice),
      grade:0,
      reviewCount,
      log:placedLog,
      proven,
      logSince:/^\d{4}-\d{2}-\d{2}$/.test(data.logSince)?data.logSince:LOG_EPOCH,
      warmup:parseWarmup(data.warmup),
      moves:parseMoves(data.moves),
      redo:parseRedo(data.redo),
      backPending:data.backPending===true,
      // Rounds and the route map are gone. A battle a finished round still
      // owed starts at the next question, and old trainer stars count as wins.
      sinceBattle:Math.max(0,Math.min(TRAINER_EVERY-1,data.sinceBattle|0)),
      battleOwed:data.battleOwed===true||!!(data.round&&data.round.battleOwed===true),
      trainerNext:Math.max(0,data.trainerNext|0),
      trainerWins:Math.max(0,data.trainerWins|0)||parseStars(data.trainerStars).length,
      trainer:parseTrainer(data.trainer),
    };
  }catch(e){
    // corrupt or half-written save: start fresh rather than fail to a blank screen
    return null;
  }
}
export function escapeHtml(s){
  return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
export function cleanName(s){
  const n=String(s||'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,16);
  return n||'Trainer';
}
export function newProfileId(){
  return 'p'+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);
}
export function avatarPi(num){
  const pi=NUM_TO_PI[num];
  return pi===undefined?0:pi;
}
export function readRawSave(){
  try{
    const raw=localStorage.getItem(SAVE_KEY);
    if(!raw)return null;
    const data=JSON.parse(raw);
    if(!data||typeof data!=='object'||data.v!==SAVE_V)return null;
    return data;
  }catch(e){return null;}
}
export function isRoster(data){return !!(data&&data.roster&&Array.isArray(data.kids));}
export function sanitizeKid(k){
  if(!k||typeof k.id!=='string'||!k.id)return null;
  const avatar=NUM_TO_PI[k.avatar]!==undefined?k.avatar:'#025';
  const data=k.data&&typeof k.data==='object'?k.data:null;
  const kid={id:k.id.slice(0,40),name:cleanName(k.name),avatar,data};
  if(k.askName)kid.askName=true;
  // A grade picked before the first starter has no game payload yet.
  if(!data&&k.settings&&typeof k.settings==='object'){
    kid.settings={grade:gradeValue(k.settings.grade)||'auto'};
  }
  return kid;
}
export function activeKid(){return profiles.kids.find(k=>k.id===profiles.activeId)||null;}
export function ensureProfile(){
  const cur=activeKid();
  if(cur)return cur;
  const tm=st.team[0];
  const kid={id:newProfileId(),name:'Trainer',avatar:tm?PKM[tm.pi].num:'#025',data:null};
  profiles.kids.push(kid);
  profiles.activeId=kid.id;
  return kid;
}
// Copies the trainer on screen into the roster. An empty team means they have
// not picked a starter yet, so the stored game stays empty rather than a stub.
export function kidSaveUnreadable(kid){
  return !!(kid&&kid.data&&!parseGameSave(kid.data));
}
export function captureActive(){
  const kid=activeKid();
  if(!kid)return;
  if(kidSaveUnreadable(kid))return;
  if(st.team.length){
    const t=st.team[Math.min(Math.max(0,st.activeIdx|0),st.team.length-1)]||st.team[0];
    kid.avatar=PKM[t.pi].num;
  }
  if(st.team.length){
    const prev=kid.data;
    kid.data=gamePayload();
    if(prev&&typeof prev==='object'){
      Object.keys(prev).forEach(k=>{
        // Keep fields this version does not know about. Do not put back
        // optional keys the payload left out on purpose, or retired keys
        // such as round and trainerStars.
        if(SAVE_PAYLOAD_KEYS.has(k))return;
        if(!Object.prototype.hasOwnProperty.call(kid.data,k))kid.data[k]=prev[k];
      });
    }
    delete kid.settings;
  } else {
    kid.data=null;
    kid.settings={grade:st.grade>=1&&st.grade<=4?st.grade:'auto'};
  }
}
export function paintSaveWarn(){
  const el=document.getElementById('save-warn');
  if(!el)return;
  el.classList.toggle('on',!!saveFailed);
  if(saveFailed)el.setAttribute('aria-live','polite');
  else el.removeAttribute('aria-live');
}
export function noteSaveFailure(){
  setSaveFailed(true);
  paintSaveWarn();
}
export function writeRoster(){
  if(importingSave)return;
  if(kidSaveUnreadable(activeKid()))return;
  try{
    localStorage.setItem(SAVE_KEY,JSON.stringify({
      v:SAVE_V,
      roster:1,
      activeId:profiles.activeId,
      kids:profiles.kids.map(k=>{
        const row={id:k.id,name:k.name,avatar:k.avatar,data:k.data||null};
        if(k.askName)row.askName=true;
        if(!row.data&&k.settings){
          row.settings={grade:gradeValue(k.settings.grade)||'auto'};
        }
        return row;
      }),
    }));
    setSaveFailed(false);
    paintSaveWarn();
  }catch(e){noteSaveFailure();}
}
export function reshuffleDecks(){
  SUBS.forEach(sub=>{
    QLEVELS[sub].forEach(lv=>{QUEUES[sub][lv]=shuffle(QB[sub][lv].map((_,i)=>i));});
  });
}
export function loadSaved(){
  setProfiles({activeId:null,kids:[]});
  setOpeningWho(false);
  const data=readRawSave();
  if(!data){setOpeningWho(true);return null;}
  if(!isRoster(data)){
    // The old single save. Wrap it; do not reinterpret it.
    if(!Array.isArray(data.team)){setOpeningWho(true);return null;}
    const parsed=parseGameSave(data);
    if(!parsed){setOpeningWho(true);return null;}
    const idx=Math.min(Math.max(0,data.activeIdx|0),data.team.length-1);
    const tm=data.team[idx];
    const avatar=tm&&NUM_TO_PI[tm.num]!==undefined?tm.num:'#001';
    const kid={id:newProfileId(),name:'Trainer',avatar,data,askName:true};
    profiles.kids=[kid];
    profiles.activeId=kid.id;
    writeRoster();
    return parsed;
  }
  const kids=data.kids.map(sanitizeKid).filter(Boolean).slice(0,PROFILE_MAX);
  profiles.kids=kids;
  if(!kids.length){setOpeningWho(true);return null;}
  // Two or more trainers: ask who's playing before opening anyone's game,
  // so a sibling can't keep going on the wrong Pokédex.
  if(kids.length>=2){setOpeningWho(true);profiles.activeId=null;return null;}
  const kid=kids[0];
  profiles.activeId=kid.id;
  if(!kid.data)return null;
  const parsed=parseGameSave(kid.data);
  if(!parsed){setUnreadableActive(true);return null;}
  return parsed;
}
export function parseBackup(text){
  let data;
  try{data=JSON.parse(text);}catch(e){return null;}
  if(!data||typeof data!=='object'||data.v!==SAVE_V)return null;
  if(data.roster){
    if(!Array.isArray(data.kids)||!data.kids.length)return null;
    for(let i=0;i<data.kids.length;i++){
      const kid=sanitizeKid(data.kids[i]);
      if(!kid)return null;
      if(kid.data&&!parseGameSave(kid.data))return null;
    }
    return data;
  }
  if(Array.isArray(data.team)&&parseGameSave(data))return data;
  return null;
}
export function parseBadgeLeaders(raw){
  const out={};
  if(!raw||typeof raw!=='object')return out;
  SUBS.forEach(sub=>{
    const m=raw[sub];
    if(!m||typeof m!=='object')return;
    Object.keys(m).forEach(k=>{
      const t=k|0;
      if(t>=1&&t<=(gymTiers(sub))&&GYM_LEADERS.indexOf(m[k])>=0){
        if(!out[sub])out[sub]={};
        out[sub][t]=m[k];
      }
    });
  });
  return out;
}

export function setSave(v){save=v;}

export function activeTM(){return st.team[st.activeIdx];}
export function gradeValue(raw){
  if(raw==null||raw===false)return 0;
  if(typeof raw==='string'){
    const s=raw.trim().toLowerCase();
    if(!s||s==='auto')return 0;
    if(s==='k'||s==='kindergarten')return 1;
    if(s==='1st'||s==='first')return 2;
    if(s==='2nd'||s==='second')return 3;
    if(s==='3rd'||s==='third')return 4;
    if(/^[1-4]$/.test(s))return parseInt(s,10);
    return 0;
  }
  const n=typeof raw==='number'?raw:NaN;
  if(n===1||n===2||n===3||n===4)return n;
  return 0;
}
