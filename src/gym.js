// gym module, split from index.html. Behavior is unchanged.
import { BADGE_METALS, END_TAP_PAUSE, GYM_BONUS_XP, GYM_COOLDOWN, GYM_EVERY_LEVEL, GYM_KID_HP, GYM_LEADERS, GYM_LEAD_HP, GYM_PARTNER_LEVEL, GYM_QUESTIONS, GYM_TIMER_KEY, GYM_TIMER_MIN_TIER, GYM_TIMER_MS, LEVEL_NAMES, MASTERY_GYM, PAUSE, SNAME, SUBS, enabledSubjects, subjectOn } from './constants.js';
import { masterySnapshot, mathLock, noteProven, practiceGradeName, tallyPhrase } from './mastery.js';
import { PKM, familyOf, piByName } from './pokemon.js';
import { QB, maxLevel, pullFromBag, recentIndexSet, rememberSeen, seenAge, serveQuestion, shuffle } from './questions.js';
import { escapeHtml, markDex, parseRedo, save } from './save.js';
import { xpToNext } from './scoring.js';
import { gymTick, profiles, setGymTick, st, view } from './state.js';
import { applyLevelUps, commitAttempt, kidMathLevel, loadQuestion, openProfiles, processEvolution, questionPname, render, subjectSnap } from './ui.js';

// A Gym or prize saved before leaders rotated has no name: it was Pikachu.
export function knownLeader(name){return GYM_LEADERS.indexOf(name)>=0?name:'Pikachu';}
// Who the next Gym invite and battle are with. A rematch is someone new.
export function nextGymLeader(){return GYM_LEADERS[(st.gymLeaderNext|0)%GYM_LEADERS.length];}
export function gymLeaderName(g){return g&&g.leader?knownLeader(g.leader):nextGymLeader();}
export function gymTiers(sub){return GYM_EVERY_LEVEL[sub]?maxLevel(sub):maxLevel(sub)-1;}
export function tierName(sub,tier){
  const names=LEVEL_NAMES[sub];
  if(names)return names[Math.max(0,Math.min(names.length-1,(tier|0)-1))];
  return practiceGradeName(tier);
}
// "Kindergarten Math Badge", "1st Grade Math Badge".
export function badgeName(sub,tier){
  if(LEVEL_NAMES[sub])return `${tierName(sub,tier)} Badge`;
  const g=practiceGradeName(tier).replace(/ grade$/,' Grade');
  return `${g} ${SNAME[sub]||''} Badge`;
}
// "Kindergarten math", "1st grade math". Lower-case it mid-sentence.
export function gradeSubject(sub,tier){
  return `${tierName(sub,tier)} ${(SNAME[sub]||'').toLowerCase()}`;
}
export function midSentence(text){return text.replace(/^Kindergarten/,'kindergarten');}
export function hasBadge(sub,tier){return (st.badges[sub]||[]).indexOf(tier)>=0;}
export function gymGradeLabel(tier,sub){
  if(sub&&LEVEL_NAMES[sub])return tierName(sub,tier);
  if((tier|0)<=1)return 'Kindergarten';
  if((tier|0)===2)return '1st-grade';
  if((tier|0)===3)return '2nd-grade';
  if((tier|0)===4)return '3rd-grade';
  return 'Grade '+(tier|0);
}
// Same snapshot the climb and the Gym gate read, including a refill after a
// drop. A met bar does not repeat the threshold. A badge he already holds
// is a climb, not another Gym. Every trainer uses Auto mastery placement.
export function gymLineText(sub,tier,log,extra){
  extra=extra||{};
  if((tier|0)>=maxLevel(sub)&&((tier|0)>gymTiers(sub)||extra.badge))return 'Top level reached.';
  const redo=extra.redo&&(extra.redo.tier|0)===(tier|0)?extra.redo:null;
  const snap=masterySnapshot(log,sub,tier|0,redo);
  const sum=snap.gate||snap;
  const phrase=tallyPhrase(sum);
  const here=tierName(sub,tier);
  const next=tierName(sub,(tier|0)+1);
  const bar='at 85% (needs 30+ tries on 2+ days)';
  const fresh=(sum.att|0)===0;
  if(extra.badge&&sum.open)return `${here}: solid! Back to ${next} next.`;
  if(extra.badge&&fresh)return `${here}: just started. Back to ${next} at 85% right (needs 30+ tries on 2+ days).`;
  if(extra.badge)return `${here}: ${phrase}. Back to ${next} ${bar}.`;
  if(sum.open)return `${gymGradeLabel(tier,sub)} Gym: ready! ${phrase}.`;
  if(fresh)return `${gymGradeLabel(tier,sub)} Gym: just started. Opens at 85% right (needs 30+ tries on 2+ days).`;
  return `${gymGradeLabel(tier,sub)} Gym: ${phrase}. Opens at 85% (needs 30+ tries on 2+ days).`;
}
export function gymLineHTML(kid){
  if(!MASTERY_GYM)return '';
  let h='';
  const live=kid&&kid.id===profiles.activeId;
  enabledSubjects().forEach(sub=>{
    const tier=sub==='math'?kidMathLevel(kid):((kid.data&&kid.data.stats&&kid.data.stats[sub]&&kid.data.stats[sub].level)|0)||1;
    const badges=live?(st.badges[sub]||[]):subjectSnap(kid.data||{},sub).badges;
    const redoAll=live?(st.redo||{}):parseRedo(kid.data&&kid.data.redo);
    const redo=redoAll[sub]&&redoAll[sub].tier===(tier|0)?redoAll[sub]:null;
    const text=gymLineText(sub,tier,live?st.log:(kid.data&&kid.data.log),{
      badge:badges.indexOf(tier|0)>=0,
      redo,
    });
    const body=text==='Top level reached.'?text:text.replace(/^([^:]+):/,'<b>$1:</b>');
    h+=`<div class="prog-gym"><span class="prog-medal" aria-hidden="true">&#127941;</span><div>${body}</div></div>`;
  });
  return h;
}
export function gymQueue(sub,tier){
  const bank=QB[sub]&&QB[sub][tier];
  const n=bank?bank.length:0;
  if(!n)return [];
  // Prefer questions he has not just practiced. A Gym used to shuffle the
  // whole tier on its own, so the battle often opened on a question that was
  // still on screen. A bank shorter than the battle can still repeat, but
  // never the same question twice in a row.
  const recent=recentIndexSet(sub,tier);
  const fresh=[];const old=[];
  for(let i=0;i<n;i++)(recent.has(i)?old:fresh).push(i);
  old.sort((a,b)=>seenAge(sub,tier,a)-seenAge(sub,tier,b));
  const bag=[];
  const used=new Set();
  function take(list){
    const order=shuffle(list);
    if(bag.length&&order.length>1&&order[0]===bag[bag.length-1]){const t=order[0];order[0]=order[1];order[1]=t;}
    for(let i=0;i<order.length&&bag.length<GYM_QUESTIONS;i++){
      if(used.has(order[i]))continue;
      if(bag.length&&order[i]===bag[bag.length-1]&&n>1)continue;
      bag.push(order[i]);
      used.add(order[i]);
    }
  }
  take(fresh);
  if(bag.length<GYM_QUESTIONS)take(old);
  let guard=0;
  while(bag.length<GYM_QUESTIONS&&guard++<n+2){
    const order=shuffle(bank.map((_,i)=>i));
    if(bag.length&&order.length>1&&order[0]===bag[bag.length-1]){const t=order[0];order[0]=order[1];order[1]=t;}
    for(let i=0;i<order.length&&bag.length<GYM_QUESTIONS;i++){
      if(bag.length&&order[i]===bag[bag.length-1]&&n>1)continue;
      bag.push(order[i]);
    }
  }
  return bag;
}
export function gymWaiting(sub){
  const o=st.gymOffer[sub];
  return !!(o&&o.cool<=0&&o.tier===st.stats[sub].level&&!hasBadge(sub,o.tier));
}
export function gymReady(sub){return gymWaiting(sub)&&!st.gymSnooze[sub];}
export function gymTimerEnabled(){
  try{return localStorage.getItem(GYM_TIMER_KEY)==='1';}catch(e){return false;}
}
export function setGymTimerEnabled(on){
  try{localStorage.setItem(GYM_TIMER_KEY,on?'1':'0');}catch(e){}
}
export function gymTimerWanted(g){
  return !!(gymTimerEnabled()&&g&&g.tier>=GYM_TIMER_MIN_TIER);
}
export function gymTimerApplies(){
  return gymTimerWanted(st.gym)&&st.phase==='gym'&&st.gym&&!st.gym.over&&st.tries===0&&!st.helped&&!st.cor;
}
export function gymClockRunning(){
  return view==='game'&&document.visibilityState!=='hidden';
}
export function heartsHTML(n,max,cls){
  let s=`<span class="hp ${cls}">`;
  for(let i=0;i<max;i++)s+=`<span class="heart${i<n?' on':''}">&#9829;</span>`;
  return s+'</span>';
}
// One slot per grade that ends in a Gym: earned ones show the badge with a
// check, the rest wait locked, so he can see where he is and what is next.
export function badgeCaseHTML(){
  let h='<div class="card pdx-badges">';
  enabledSubjects().forEach(sub=>{
    const n=gymTiers(sub);
    if(!n)return;
    h+=`<div class="pdx-badge-hd">${SNAME[sub]} badges</div><div class="badge-case">`;
    for(let t=1;t<=n;t++){
      const got=hasBadge(sub,t);
      const grade=tierName(sub,t);
      h+=got
        ?`<span class="badge-slot got" data-badge="${sub}-${t}" role="img" aria-label="${escapeHtml(badgeName(sub,t))}, won against ${badgeLeader(sub,t)}">${badgeArtHTML(sub,t,72)}</span>`
        :`<span class="badge-slot locked" data-slot="${sub}-${t}" role="img" aria-label="${escapeHtml(badgeName(sub,t))}, not yet"><span class="badge-art m-locked" style="--rim:72px"><span class="badge-rim" aria-hidden="true">&#128274;</span><span class="badge-ribbon">${grade}</span></span></span>`;
    }
    h+='</div>';
  });
  return h+'</div>';
}
export function hasBadgeLeaders(){
  const b=st.badgeLeaders||{};
  return Object.keys(b).some(sub=>b[sub]&&Object.keys(b[sub]).length);
}
// A badge from before leaders were saved was won against Pikachu.
export function badgeLeader(sub,tier){
  const m=(st.badgeLeaders||{})[sub]||{};
  return knownLeader(m[tier]);
}
export function badgeMetal(tier){return BADGE_METALS[Math.max(0,Math.min(BADGE_METALS.length-1,tier-1))];}
// A medal with the leader he beat in the middle and the grade on a ribbon.
export function badgeArtHTML(sub,tier,size){
  const leader=badgeLeader(sub,tier);
  const art=PKM[piByName(leader)].svg(Math.round(size*0.78));
  return `<span class="badge-art m-${badgeMetal(tier)}" style="--rim:${size}px"><span class="badge-rim">${art}</span><span class="badge-ribbon">${tierName(sub,tier)}</span></span>`;
}
export function badgeHTML(sub,tier,big){
  const leader=badgeLeader(sub,tier);
  return `<span class="badge-medal${big?' big':''}" data-badge="${sub}-${tier}" aria-label="${escapeHtml(badgeName(sub,tier))}, won against ${leader}">${badgeArtHTML(sub,tier,big?120:64)}<span class="badge-medal-name">${badgeName(sub,tier)}</span></span>`;
}
export function grantGymPartner(leader){
  const pi=piByName(knownLeader(leader));
  const fam=familyOf(pi);
  const owns=shiny=>fam.some(f=>st.team.some(t=>t.pi===f&&!!t.shiny===!!shiny));
  if(owns(false)&&owns(true))return null;
  const shiny=owns(false);
  st.team.push({pi,level:GYM_PARTNER_LEVEL,xp:0,shiny});
  markDex(pi,shiny);
  return {pi,shiny,level:GYM_PARTNER_LEVEL};
}
export function finishGymWin(){
  const g=st.gym;
  if(!g||g.sealed)return;
  g.sealed=true;
  const sub=g.sub,tier=g.tier;
  if(!hasBadge(sub,tier)){
    st.badges[sub].push(tier);
    if(!st.badgeLeaders)st.badgeLeaders={};
    if(!st.badgeLeaders[sub])st.badgeLeaders[sub]={};
    st.badgeLeaders[sub][tier]=gymLeaderName(g);
  }
  st.badges[sub].sort((a,b)=>a-b);
  noteProven(sub,tier);
  if(st.stats[sub].level===tier&&st.stats[sub].level<maxLevel(sub)){
    const lock=sub==='math'?mathLock():0;
    // A win still earns the badge and the celebration. The lock is what
    // keeps the next tier closed.
    if(!lock||tier<lock)st.stats[sub].level++;
  }
  st.gymOffer[sub]=null;
  const again=st.prizes[sub].indexOf(tier)>=0;
  let candy=0,partner=null,grew=false;
  if(!again){
    st.prizes[sub].push(tier);
    st.prizes[sub].sort((a,b)=>a-b);
    const tm=activeTM();
    const before=tm?tm.level:0;
    if(tm&&!st.pendingEvo){tm.xp+=GYM_BONUS_XP;applyLevelUps();}
    else if(tm){tm.xp+=GYM_BONUS_XP;}
    grew=!!(tm&&tm.level>before);
    candy=1;
    st.items.candy+=1;
    st.items.great+=1;
    partner=grantGymPartner(gymLeaderName(g));
    if(!partner){st.items.candy+=1;candy=2;}
  }
  st.award={
    sub,tier,again,
    partner:partner?{num:PKM[partner.pi].num,shiny:!!partner.shiny,level:partner.level}:null,
    xp:again?0:GYM_BONUS_XP,candy,great:again?0:1,
    grew,
    leader:gymLeaderName(g),
  };
  st.gym=null;
  st.phase='award';
  st.armAt=Date.now()+END_TAP_PAUSE;
  // A Gym is never interrupted, and the award does not start a battle.
  st.trainer=null;
}
export function finishGymLose(){
  const g=st.gym;
  if(!g||g.over)return;
  g.over='lose';
  st.gymOffer[g.sub]={tier:g.tier,cool:GYM_COOLDOWN};
}
// The question list ran out while both sides still had hearts. Help, and a
// correct answer after a miss, do not move hearts, so this is not a loss.
export function finishGymSafe(){
  const g=st.gym;
  if(!g||g.over)return;
  g.over='safe';
  st.gymOffer[g.sub]={tier:g.tier,cool:0};
}
export function finishGymQueue(){
  const g=st.gym;
  if(!g||g.over)return;
  if(g.kid<=0){finishGymLose();return;}
  if(g.lead<=0){finishGymWin();return;}
  finishGymSafe();
}
export function leaveAfterGym(){
  st.gym=null;
  st.phase='play';
  save();
  if(st.pendingEvo)processEvolution();
  else loadQuestion();
}
export function startGym(sub){
  if(!subjectOn(sub)||st.phase!=='play'||(!st.cor&&!st.gymReveal)||!gymReady(sub))return;
  const tier=st.stats[sub].level;
  st.gym={sub,tier,queue:gymQueue(sub,tier),qi:0,kid:GYM_KID_HP,lead:GYM_LEAD_HP,solved:false,over:null,leader:nextGymLeader()};
  st.gymLeaderNext=((st.gymLeaderNext|0)+1)%GYM_LEADERS.length;
  st.gymOffer[sub]=null;
  st.gymReveal=false;
  st.phase='gym';
  save();
  dealGymQuestion();
}
export function dealGymQuestion(resume){
  const g=st.gym;if(!g)return;
  if(!subjectOn(g.sub)||!QB[g.sub]||!QB[g.sub][g.tier]){
    st.gym=null;
    st.phase='play';
    loadQuestion();
    return;
  }
  if(g.qi<0||g.qi>=g.queue.length){finishGymQueue();render();return;}
  pullFromBag(g.sub,g.tier,g.queue[g.qi]);
  st.q=serveQuestion(g.sub,g.tier,g.queue[g.qi],questionPname());
  rememberSeen(st.q);
  st.sel=null;st.cor=false;st.anim='';st.lastXp=0;st.draft='';st.missDraft='';
  st.phase='gym';
  g.deadline=null;
  g.confirmEnd=false;
  if(resume){
    st.tries=Math.max(0,g.tries|0);
    st.helped=!!g.helped;
    st.wrong=Array.isArray(g.wrong)?g.wrong.slice():[];
    st.armAt=Date.now()+Math.max(0,g.armLeft|0);
    const timed=gymTimerWanted(g)&&st.tries===0&&!st.helped;
    if(!timed)g.timerLeft=null;
    else if(typeof g.timerLeft!=='number')g.timerLeft=GYM_TIMER_MS;
  } else {
    st.tries=0;st.helped=false;st.wrong=[];
    st.armAt=Date.now()+PAUSE.first;
    g.timerLeft=gymTimerWanted(g)?GYM_TIMER_MS:null;
    g.timerKnown=true;
  }
  save();
  render();
}
export function gymPayload(){
  const g=st.gym;
  if(!g||g.over)return undefined;
  let timerLeft=g.timerLeft;
  if(g.deadline!=null)timerLeft=Math.max(0,g.deadline-Date.now());
  const timed=gymTimerWanted(g)&&st.tries===0&&!st.helped&&!st.cor;
  if(!timed)timerLeft=null;
  return{
    sub:g.sub,tier:g.tier,queue:g.queue,qi:g.qi,kid:g.kid,lead:g.lead,solved:!!g.solved,leader:gymLeaderName(g),
    tries:st.tries|0,helped:!!st.helped,wrong:(st.wrong||[]).slice(),
    armLeft:Math.max(0,(st.armAt||0)-Date.now()),
    timerLeft,
  };
}
export function pauseGymTimer(){
  if(gymTick){clearInterval(gymTick);setGymTick(null);}
  const g=st.gym;
  if(!g||g.timerLeft==null)return;
  // Snapshot once. A second pause (the tick, then the hide) must not
  // treat the frozen remainder as already expired.
  if(g.deadline!=null){
    g.timerLeft=Math.max(0,g.deadline-Date.now());
    g.deadline=null;
  }
}
export function noteGymHide(){
  pauseGymTimer();
  save();
}
export function onGymNext(){
  const g=st.gym;
  if(!g){st.phase='play';loadQuestion();return;}
  if(g.over){leaveAfterGym();return;}
  if(!st.cor)return;
  g.solved=false;
  g.qi++;
  if(g.qi>=g.queue.length){finishGymQueue();save();render();return;}
  dealGymQuestion();
  save();
}
export function askEndGym(){
  if(st.phase!=='gym'||!st.gym||st.gym.over||!st.cor)return;
  st.gym.confirmEnd=true;
  render();
}
export function cancelEndGym(){
  if(!st.gym)return;
  st.gym.confirmEnd=false;
  render();
}
export function forfeitGym(){
  if(st.phase!=='gym'||!st.gym||st.gym.over||!st.cor)return;
  finishGymLose();
  save();
  render();
}
// Done on the prize goes to who's playing. A waiting evolution is applied
// first so it is not lost.
export function awardDone(){
  if(st.phase!=='award')return;
  if(Date.now()<(st.armAt||0))return;
  if(st.pendingEvo){
    const tm=activeTM();
    const evo=st.pendingEvo;
    if(tm&&tm.pi===evo.fromPi&&PKM[evo.toPi]){
      tm.pi=evo.toPi;
      markDex(evo.toPi,!!tm.shiny);
    }
    st.pendingEvo=null;
  }
  st.award=null;
  st.phase='play';
  st.q=null;
  save();
  openProfiles();
}
export function dismissAward(){
  if(st.phase!=='award')return;
  if(Date.now()<(st.armAt||0))return;
  st.award=null;
  st.phase='play';
  save();
  if(st.pendingEvo)processEvolution();
  else loadQuestion();
}
export function useCandy(){
  if(!st.items.candy||st.pendingEvo)return;
  if(st.phase!=='play'&&st.phase!=='award')return;
  const tm=activeTM();if(!tm)return;
  st.items.candy--;
  tm.xp+=xpToNext(tm.level);
  applyLevelUps();
  save();
  if(st.phase==='award')render();
  else render();
}
export function takeGreatBall(wild){
  // Held, not spent. A reload drops the encounter, and the ball should still
  // be in the bag until the fight actually ends.
  if(st.items.great>0){
    wild.correctStreak=1;
    wild.great=true;
    wild.greatHeld=true;
  }
  return wild;
}
export function spendGreatBall(){
  if(!st.wild||!st.wild.greatHeld)return;
  if(st.items.great>0)st.items.great--;
  st.wild.greatHeld=false;
}
export function tickGymCool(){
  SUBS.forEach(sub=>{
    const o=st.gymOffer[sub];
    if(o&&o.cool>0)o.cool--;
  });
}
export function armGymTimer(){
  if(gymTick){clearInterval(gymTick);setGymTick(null);}
  if(!gymTimerApplies())return;
  const tick=()=>{
    const g=st.gym;
    if(!gymTimerApplies()||!g){clearInterval(gymTick);setGymTick(null);return;}
    // Hidden tab or the Pokédex: freeze the bar. Time spent off the battle
    // is not a miss.
    if(!gymClockRunning()){pauseGymTimer();return;}
    const fill=document.getElementById('gym-time-fill');
    if(Date.now()<st.armAt){
      if(fill)fill.style.transform=`scaleX(${Math.max(0,Math.min(1,(g.timerLeft||0)/GYM_TIMER_MS))})`;
      return;
    }
    if(g.deadline==null)g.deadline=Date.now()+g.timerLeft;
    const left=g.deadline-Date.now();
    g.timerLeft=Math.max(0,left);
    if(fill)fill.style.transform=`scaleX(${Math.max(0,Math.min(1,left/GYM_TIMER_MS))})`;
    if(left<=0){clearInterval(gymTick);setGymTick(null);g.deadline=null;g.timerLeft=0;commitAttempt(false,null);}
  };
  setGymTick(setInterval(tick,200));
  tick();
}
export function gymInviteHTML(){
  // One primary action. An evolution or a level-up already owns the button,
  // so the invite waits and comes back on the next question. The offer itself
  // stays put — this only remembers that it still needs to be shown.
  const blocked=!!(st.pendingEvo||st.lvlUpMsg);
  const ready=enabledSubjects().filter(sub=>gymReady(sub));
  if(!ready.length)return '';
  if(!st.cor&&!st.gymReveal)return '';
  if(blocked){st.gymReveal=true;return '';}
  let h='';
  ready.forEach(sub=>{
    const leader=nextGymLeader();
    h+=`<div class="gym-invite"><div class="gym-invite-txt">${leader} wants a Gym battle!</div><div class="gym-invite-row"><button class="gym-go" data-gym-start="${sub}">Battle!</button><button class="gym-later" data-gym-later="${sub}">Not now</button></div></div>`;
  });
  return h;
}
