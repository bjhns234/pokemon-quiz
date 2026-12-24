// scoring module, split from index.html. Behavior is unchanged.
import { REVIEW, SHINY_BASE_CHANCE, SHINY_STREAK_CAP, SHINY_STREAK_STEP, STARTER_START_LEVEL, STREAK_MILESTONES, SUBJ_MIX, WILD_LEVEL_CAP, WILD_LEVEL_SPREAD, XP_AFTER_HINT, XP_BASE, XP_STREAK_CAP, XP_STREAK_STEP, XP_WITH_HELP, activeSubject, subjectOn } from './constants.js';
import { st } from './state.js';

export { REVIEW, SHINY_BASE_CHANCE, SHINY_STREAK_CAP, SHINY_STREAK_STEP, XP_AFTER_HINT, XP_BASE, XP_STREAK_CAP, XP_STREAK_STEP, XP_WITH_HELP };

export function canAskForHelp(s){
  return !!(s&&s.q&&s.tries===0&&!s.helped&&!s.cor&&!s.wildEscape);
}
export function applyReview(review,tmpl,clean,served,cfg=REVIEW){
  const list=(review||[]).map(r=>({...r}));
  const key=`${tmpl.sub}/${tmpl.lv}/${tmpl.idx}`;
  let r=list.find(x=>`${x.sub}/${x.lv}/${x.idx}`===key);
  if(clean){
    if(!r)return {review:list,retired:false};
    r.wins++;
    if(r.wins>=cfg.wins)return {review:list.filter(x=>x!==r),retired:true};
    r.due=served+cfg.long;
    return {review:list,retired:false};
  }
  if(!r){
    r={sub:tmpl.sub,lv:tmpl.lv,idx:tmpl.idx,wins:0};
    list.push(r);
    if(list.length>cfg.max)list.shift();
  }
  r.wins=0;
  r.due=served+cfg.gap;
  return {review:list,retired:false};
}
export function rematchDue(review,served,lastRematchAt,gap,choice,subjectAllowed){
  if(lastRematchAt!=null&&served-lastRematchAt<gap)return null;
  return (review||[])
    .filter(r=>r.due<=served&&subjectAllowed(r.sub)&&(choice==null||choice===r.sub))
    .sort((a,b)=>a.due-b.due)[0]||null;
}

export function xpForStreak(streak){return XP_BASE+XP_STREAK_STEP*Math.min(streak,XP_STREAK_CAP);}
export function milestoneBonus(streak){return STREAK_MILESTONES.includes(streak)?streak*10:0;}
export function shinyChance(streak){
  return SHINY_BASE_CHANCE+SHINY_STREAK_STEP*Math.min(Math.max(0,streak|0),SHINY_STREAK_CAP);
}
// Reads st.streak rather than taking it as an argument so all four call sites keep
// working unchanged -- including the two starter picks, which happen at streak 0 and
// so correctly get the floor.
export let rollShiny = function rollShiny(){return Math.random()<shinyChance(st.streak);}
export function wildLevel(){
  // Best in the team, not the active one, so switching to a freshly caught level-6
  // Pokemon can't drag the whole band down with it.
  const best=st.team.reduce((m,t)=>Math.max(m,t.level|0),STARTER_START_LEVEL);
  const top=Math.min(WILD_LEVEL_CAP,best);
  const lo=Math.max(2,top-WILD_LEVEL_SPREAD);
  return lo+Math.floor(Math.random()*(top-lo+1));
}
// Quadratic, not linear. At 20+level*2 a level cost 30 XP at level 5 and only 120
// at level 50 -- a 4x rise across 45 levels -- while income is FLAT at 45 XP per
// answer once the streak caps at 7. So every level cost roughly one to three
// answers forever, and levels never came to mean more than they did at the start:
// the starter evolved at ~13 correct answers and finished its line at ~37, burning
// the best content in the game inside a single sitting, and reached level 124 by
// 400 answers.
//
// Measured before changing it, the streak milestones were NOT the cause -- removing
// every bonus outright moved the second evolution only from 37 to 49 and still left
// him at level 105. The flat curve was. So the milestone rewards are untouched and
// keep working exactly as designed; they now buy meaningful progress instead of
// trivialising it.
//
// level*level/3 was picked against two competing measurements, not one: it puts the
// second evolution at ~93 correct answers (about three sessions -- a milestone
// rather than an afternoon) while a level still costs only ~8 answers there, so the
// XP bar visibly moves. Steeper curves stretch the evolution nicely but stall the
// bar right before the payoff -- level*level*level/40 reaches ~19 answers per level
// at that same threshold and 70 by level 50.
//
// The first evolution deliberately stays fast (~18 answers). Early levels are cheap
// under every curve, and evolving his starter in the first session is the hook.
export function xpToNext(level){return Math.round(20+level*level/3);}
export function reviewKey(r){return `${r.sub}/${r.lv}/${r.idx}`;}
export function findReview(tmpl){const k=reviewKey(tmpl);return st.review.find(r=>reviewKey(r)===k);}
// The oldest-due Rematch the chosen subject allows, if one is due. Picking "Math
// only" means math only -- a reading Rematch waits for him to come back to reading.
export function dueReview(){
  const choice=activeSubject(st.subject);
  // One miss still comes back after REVIEW.gap. That spacing is the point of a
  // Rematch, and a single miss still hits it exactly. A pile of misses used to
  // pass the same rule and then never let go: each one is due again `gap`
  // questions later, and a due Rematch always took the next slot, so four
  // misses became the only four questions in the game. Measured on kindergarten
  // math, a child who missed the first try of every question saw 4 distinct
  // questions in the next 20. Hold every Rematch after the first until a full
  // gap has passed since the last one, and the same child sees a new question
  // in the other slots.
  if(st.lastRematchAt!=null&&st.served-st.lastRematchAt<REVIEW.gap)return null;
  return st.review
    .filter(r=>r.due<=st.served&&subjectOn(r.sub)&&(choice===SUBJ_MIX||choice===r.sub))
    .sort((a,b)=>a.due-b.due)[0]||null;
}
// Called once per question, off its first answer. `clean` is an unaided first-try
// hit. A question not already queued only joins on a stumble.
export function recordReview(tmpl,clean){
  let r=findReview(tmpl);
  if(clean){
    if(!r)return false;
    r.wins++;
    if(r.wins>=REVIEW.wins)st.review=st.review.filter(x=>x!==r);
    else r.due=st.served+REVIEW.long;
    return true;
  }
  if(!r){
    r={sub:tmpl.sub,lv:tmpl.lv,idx:tmpl.idx,wins:0};
    st.review.push(r);
    // Oldest out first. A long enough losing run could otherwise grow it forever.
    if(st.review.length>REVIEW.max)st.review.shift();
  }
  r.wins=0;
  r.due=st.served+REVIEW.gap;
  return false;
}

export function setRollShiny(v){rollShiny=v;}
