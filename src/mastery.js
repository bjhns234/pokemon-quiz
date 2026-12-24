// mastery module, split from index.html. Behavior is unchanged.
import { DROP_WINDOW, LEVEL_DOWN_STREAK, SNAME, SUBS, TAPE_KEEP, TIER_PLAIN, TOPIC_CLEAR, TOPIC_WINDOW, WARMUP_N } from './constants.js';
import { gymTiers, hasBadge } from './gym.js';
import { localISO, parseLog, pruneLog } from './log.js';
export { pruneLog };
import { maxLevel, pickWarmup, questionTopic } from './questions.js';
import { save } from './save.js';
import { st } from './state.js';

export function freshPractice(){return{recent:[],topics:{}};}
export function topicRecentOf(t){
  if(!t||typeof t!=='object')return [];
  if(Array.isArray(t.recent))return t.recent.map(x=>(x===1||x==='1')?1:0).slice(-TOPIC_WINDOW);
  const n=Math.max(0,t.n|0);
  return n?Array(Math.min(TOPIC_WINDOW,n)).fill(0):[];
}
export function topicCleared(recent){
  return recent.length>=TOPIC_CLEAR&&recent.slice(-TOPIC_CLEAR).every(x=>x===1);
}
export function topicStillMissing(recent){
  return recent.some(x=>x===0)&&!topicCleared(recent);
}
export function parsePractice(raw){
  const out=freshPractice();
  if(!raw||typeof raw!=='object')return out;
  if(Array.isArray(raw.recent)){
    raw.recent.forEach(r=>{
      if(!r||!SUBS.includes(r.s))return;
      // A correct answer after asking for help is still right. `help` only
      // marks that a hint was used, so the parent page can say so separately.
      out.recent.push({s:r.s,ok:r.ok?1:0,help:r.ok&&r.help?1:0});
    });
    if(out.recent.length>40)out.recent=out.recent.slice(-40);
  }
  const topics=raw.topics;
  if(topics&&typeof topics==='object'){
    Object.keys(topics).forEach(k=>{
      if(Object.keys(out.topics).length>=48)return;
      const parts=String(k).split('|');
      if(!SUBS.includes(parts[0])||!parts[1]||parts[1].length>48)return;
      const t=topics[k];
      const recent=topicRecentOf(t);
      if(!topicStillMissing(recent))return;
      const ex=Array.isArray(t.ex)?t.ex.filter(x=>typeof x==='string').map(x=>x.slice(0,140)).slice(0,3):[];
      out.topics[parts[0]+'|'+parts[1]]={n:recent.filter(x=>x===0).length,ex,recent};
    });
  }
  return out;
}
// `outcome` is how the game itself scored the first try: 'right', 'help'
// (right after asking for help — a success, streak paused), or 'miss'.
// Written beside notePractice. Rematches are skipped so a repeated item is
// not counted twice. Review and Gym get their own keys; both still show on
// the skill row (review on its own line). The @ tape is eligible tries only:
// regular deals and wild encounters, first try, hint-right as 0.
export function noteProgress(tmpl,outcome){
  // A warm-up is a breather, not evidence. It does not touch the current
  // tier's tape, and it does not touch the lower tier's either: three easy
  // rights would puff a thin tape, and three misses would make a cleared
  // tier look weak enough for placement to drop him. The questions stay off
  // the skill rows for the same reason.
  if(st.q&&(st.q.rematch||st.q.warmup))return;
  const sub=tmpl.sub;
  const topic=questionTopic(sub,tmpl.raw[0]);
  const tier=tmpl.lv|0;
  if(!SUBS.includes(sub)||tier<1)return;
  const gym=st.phase==='gym';
  const review=!gym&&!!(st.q&&st.q.bankReview);
  const kind=gym?'gym':review?'review':'';
  const key=sub+'|'+topic+'|'+tier+(kind?'|'+kind:'');
  if(!st.log||typeof st.log!=='object')st.log={};
  const today=localISO(new Date());
  const day=st.log[today]||(st.log[today]={});
  const cur=Array.isArray(day[key])?day[key]:[0,0,0];
  day[key]=[(cur[0]|0)+(outcome==='right'?1:0),(cur[1]|0)+1,(cur[2]|0)+(outcome==='help'?1:0)];
  if(!gym&&!review){
    const tape=sub+'|@|'+tier;
    const prev=typeof day[tape]==='string'?day[tape]:'';
    const countKey=tape+'|n';
    const prevN=typeof day[countKey]==='number'?day[countKey]:prev.length;
    day[countKey]=prevN+1;
    day[tape]=(prev+(outcome==='right'?'1':'0')).slice(-TAPE_KEEP);
    // Tries after a one-tier drop refill that tier's ring. The old tape stays;
    // only the count of new tries is kept, so the tail of this same tape is
    // the refill.
    if(st.redo&&st.redo[sub]&&st.redo[sub].tier===tier)st.redo[sub].fresh=(st.redo[sub].fresh|0)+1;
  }
}
export function notePractice(tmpl,outcome){
  if(!tmpl||!SUBS.includes(tmpl.sub)||!tmpl.raw)return;
  if(outcome!=='right'&&outcome!=='help'&&outcome!=='miss')return;
  noteProgress(tmpl,outcome);
  if(!st.practice)st.practice=freshPractice();
  const sub=tmpl.sub;
  const topic=questionTopic(sub,tmpl.raw[0]);
  const ok=outcome!=='miss';
  st.practice.recent.push({s:sub,ok:ok?1:0,help:outcome==='help'?1:0});
  if(st.practice.recent.length>40)st.practice.recent.splice(0,st.practice.recent.length-40);
  const key=sub+'|'+topic;
  const cur=st.practice.topics[key];
  if(ok){
    if(!cur)return;
    if(!Array.isArray(cur.recent))cur.recent=topicRecentOf(cur);
    cur.recent.push(1);
    if(cur.recent.length>TOPIC_WINDOW)cur.recent.splice(0,cur.recent.length-TOPIC_WINDOW);
    cur.n=cur.recent.filter(x=>x===0).length;
    if(!topicStillMissing(cur.recent))delete st.practice.topics[key];
    return;
  }
  const row=cur||{n:0,ex:[],recent:[]};
  if(!Array.isArray(row.recent))row.recent=topicRecentOf(row);
  row.recent.push(0);
  if(row.recent.length>TOPIC_WINDOW)row.recent.splice(0,row.recent.length-TOPIC_WINDOW);
  row.n=row.recent.filter(x=>x===0).length;
  const stem=String(tmpl.raw[0]).replace(/\{P\}/g,'your Pokémon');
  if(row.ex.indexOf(stem)<0){
    row.ex.unshift(stem);
    row.ex=row.ex.filter(x=>typeof x==='string').slice(0,3);
  }
  if(!topicStillMissing(row.recent)){delete st.practice.topics[key];return;}
  st.practice.topics[key]=row;
  const keys=Object.keys(st.practice.topics);
  if(keys.length>48){
    keys.sort((a,b)=>(st.practice.topics[a].n|0)-(st.practice.topics[b].n|0));
    delete st.practice.topics[keys[0]];
  }
}
export function plainTier(sub,level){
  const map=TIER_PLAIN[sub]||{};
  const top=maxLevel(sub);
  const lv=Math.min(top,Math.max(1,level|0));
  const words=map[lv]||'their current questions';
  return lv>=top?words+' — the hardest '+SNAME[sub].toLowerCase()+' questions right now':words;
}
// Eligible tries: the tape when a day has one, otherwise the skill totals
// for that tier (no review, no gym, no rematch). The Parents line and the
// Gym gate both read this. `att`/`days`/`pct` are the last 40. `total` and
// `qualified` are the whole stored tape (a day counts once it has 5+).
export function masterySnapshot(log,sub,tier,redo,keepOld){
  log=keepOld?parseLog(log):pruneLog(log);
  const days=Object.keys(log||{}).filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  const tapeKey=sub+'|@|'+tier;
  const countKey=tapeKey+'|n';
  const anyTape=days.some(d=>log[d]&&(typeof log[d][tapeKey]==='string'||typeof log[d][countKey]==='number'));
  const parts=[];
  const dayCounts=[];
  days.forEach(d=>{
    const bucket=log[d]||{};
    if(anyTape){
      const seq=typeof bucket[tapeKey]==='string'?bucket[tapeKey]:'';
      const count=typeof bucket[countKey]==='number'?bucket[countKey]:seq.length;
      if(seq)parts.push({d,seq});
      if(count)dayCounts.push(count);
      return;
    }
    let seq='';
    Object.keys(bucket).forEach(key=>{
      const p=key.split('|');
      if(p[0]!==sub||p[1]==='@'||(p[2]|0)!==tier||p[3])return;
      const cell=bucket[key];
      if(!Array.isArray(cell))return;
      const att=Math.max(0,cell[1]|0);
      const right=Math.min(att,Math.max(0,cell[0]|0));
      seq+='1'.repeat(right)+'0'.repeat(att-right);
    });
    if(seq){parts.push({d,seq});dayCounts.push(seq.length);}
  });
  const full=parts.map(p=>p.seq).join('');
  const window=full.slice(-TAPE_KEEP);
  let need=window.length;
  let dayCount=0;
  for(let i=parts.length-1;i>=0&&need>0;i--){
    dayCount++;
    need-=parts[i].seq.length;
  }
  const right=(window.match(/1/g)||[]).length;
  const att=window.length;
  const qualified=dayCounts.filter(n=>n>=5).length;
  const ratio=att?right/att:0;
  // Skill totals fill the Parents line when a day has no tape. They are not
  // eligible tries, so they cannot open a Gym or move him.
  const fromTape=!!(anyTape&&parts.length);
  const open=fromTape&&full.length>=30&&qualified>=2&&att>0&&right*100>=att*85;
  const recent=fromTape?recentWindow(parts):{att:0,right:0,days:0,window:''};
  const gate=redo&&(redo.tier|0)===(tier|0)?gateFromTail(parts,Math.max(0,redo.fresh|0)):null;
  const fullGate={pct:att?Math.floor(100*right/att):0,att,days:dayCount,total:full.length,qualified,right,ratio,open,window,fromTape};
  return Object.assign({recent},fullGate,{gate:gate||fullGate});
}
// The last DROP_WINDOW results on the tape, and how many local days they
// touch. Skill-total fallbacks never get here: they are not a drop signal.
export function recentWindow(parts){
  let need=DROP_WINDOW;
  const chunks=[];
  const days=[];
  for(let i=parts.length-1;i>=0&&need>0;i--){
    const seq=parts[i].seq||'';
    const take=Math.min(need,seq.length);
    if(!take)continue;
    chunks.push(seq.slice(seq.length-take));
    days.push(parts[i].d);
    need-=take;
  }
  const window=chunks.reverse().join('');
  const right=(window.match(/1/g)||[]).length;
  return {att:window.length,right,days:new Set(days).size,window};
}
// Tries appended after a drop. fresh 0 is an empty ring, not the old tape.
export function gateFromTail(parts,freshN){
  const blank={pct:0,att:0,days:0,total:0,qualified:0,right:0,ratio:0,open:false,window:'',fromTape:false};
  if(freshN<=0)return blank;
  let need=freshN;
  const chunks=[];
  const taken=new Map();
  for(let i=parts.length-1;i>=0&&need>0;i--){
    const seq=parts[i].seq||'';
    const take=Math.min(need,seq.length);
    if(!take)continue;
    const bit=seq.slice(seq.length-take);
    chunks.push(bit);
    taken.set(parts[i].d,(taken.get(parts[i].d)||0)+bit.length);
    need-=take;
  }
  const window=chunks.reverse().join('');
  const right=(window.match(/1/g)||[]).length;
  const att=window.length;
  const qualified=[...taken.values()].filter(n=>n>=5).length;
  const ratio=att?right/att:0;
  const open=att>=30&&qualified>=2&&right*100>=att*85;
  return {pct:att?Math.floor(100*right/att):0,att,days:taken.size,total:att,qualified,right,ratio,open,window,fromTape:att>0};
}
export function gymWindow(log,sub,tier){
  const s=masterySnapshot(log,sub,tier);
  return {pct:s.pct,att:s.att,days:s.days};
}
// Accuracy under 85% once 30 tries exist is "not solid". Fewer than 30, or
// 85% that still needs a second day, is not enough evidence to move him.
export function accuracyFailed(snap){
  return !!(snap&&snap.fromTape&&snap.total>=30&&snap.att>0&&snap.right*100<snap.att*85);
}
export function emptyProven(){
  const out={};
  SUBS.forEach(sub=>{out[sub]=0;});
  return out;
}
export function parseProven(raw){
  const out=emptyProven();
  if(!raw||typeof raw!=='object')return out;
  SUBS.forEach(sub=>{
    const n=raw[sub]|0;
    if(n>=1&&n<=8)out[sub]=n;
  });
  return out;
}
export function provenPayload(){
  const src=st.proven||emptyProven();
  const out={};
  let any=false;
  SUBS.forEach(sub=>{
    const n=Math.max(0,src[sub]|0);
    out[sub]=n;
    if(n)any=true;
  });
  return any?out:undefined;
}
// Highest tier whose unpruned tape is currently solid. Used to migrate old
// saves whose 30-day window has already rolled past the days they proved.
export function inferProvenFromLog(log){
  const out=emptyProven();
  SUBS.forEach(sub=>{
    let high=0;
    const top=maxLevel(sub);
    for(let t=1;t<=top;t++){
      if(masterySnapshot(log,sub,t,null,true).open)high=t;
    }
    out[sub]=high;
  });
  return out;
}
export function migrateProven(raw,log,stats){
  const proven=parseProven(raw);
  const inferred=inferProvenFromLog(log);
  SUBS.forEach(sub=>{
    proven[sub]=Math.max(proven[sub]|0,inferred[sub]|0);
    const cap=stats&&stats[sub]?Math.max(0,(stats[sub].level|0)):8;
    if(proven[sub]>cap)proven[sub]=cap;
  });
  return proven;
}
export function noteProven(sub,tier){
  if(!sub||!st.stats[sub])return;
  if(!st.proven)st.proven=emptyProven();
  const n=tier|0;
  if(n>(st.proven[sub]|0))st.proven[sub]=n;
}
export function refreshProvenFromLog(sub){
  if(!sub)return;
  const top=maxLevel(sub);
  for(let t=1;t<=top;t++){
    if(masterySnapshot(st.log,sub,t).open)noteProven(sub,t);
  }
}
export function tierHolds(log,sub,tier,proven){
  const snap=masterySnapshot(log,sub,tier);
  if(snap.open)return true;
  if(accuracyFailed(snap))return false;
  return ((proven&&proven[sub])|0)>=(tier|0);
}
export function placementTarget(stats,log,sub,proven){
  const level=(stats[sub]&&stats[sub].level)|0;
  if(level<1)return 1;
  const held=proven||(typeof st!=='undefined'&&st&&st.proven)||emptyProven();
  // Solid stays. A previously proved tier also stays once the rolling log
  // has aged out, unless the current tape shows he is no longer solid.
  if(tierHolds(log,sub,level,held))return level;
  for(let t=1;t<=level;t++){
    if(!tierHolds(log,sub,t,held))return t;
  }
  return level;
}
export function applyPlacement(sub){
  if(!sub||!st.stats[sub])return;
  if(st.gym&&st.gym.sub===sub)return;
  if(st.gymOffer[sub])return;
  refreshProvenFromLog(sub);
  const next=placementTarget(st.stats,st.log,sub,st.proven);
  if(next<st.stats[sub].level){
    st.stats[sub].level=next;
    if(st.proven&&(st.proven[sub]|0)>next)st.proven[sub]=next;
  }
}
export function practiceGradeName(tier){
  const t=tier|0;
  if(t<=1)return 'Kindergarten';
  if(t===2)return '1st grade';
  if(t===3)return '2nd grade';
  if(t===4)return '3rd grade';
  return 'Grade '+t;
}
export function tallyPhrase(sum){
  const tries=sum.att===1?'try':'tries';
  const days=(sum.days|0)===1?'1 day':(sum.days|0)+' days';
  return `${sum.pct|0}% right over ${sum.att|0} ${tries} on ${days}`;
}
export function skillStatus(att,right,days){
  if(att<10)return 'New';
  if(right/att>=0.85&&days>=2)return 'Solid';
  return 'Practicing';
}
// Difficulty still adapts per subject, but the level is never shown to the player —
// "Lv" in the UI means a Pokemon's level and nothing else.
// 0 means Auto. A lock is a math tier the child does not rise past.
export function mathLock(){
  return 0;
}
// `skipStreak` is a review question from an earlier tier. It still counts as
// an answer (and the caller still pays XP and queues a Rematch) but it does
// not move the level-up or level-down run, and it does not wipe one either.
// Five in a row is only the streak celebration. A Gym, or a quiet step
// back onto a badge he already holds, waits for mastery on this tier.
export function maybeMasteryAdvance(sub){
  const s=st.stats[sub];
  if(!s)return;
  // At the top level only a subject with a Gym there still has one to offer.
  if(s.level>=maxLevel(sub)&&(s.level>gymTiers(sub)||hasBadge(sub,s.level)))return;
  const cur=st.gymOffer[sub];
  if(cur&&cur.tier===s.level)return;
  const snap=masterySnapshot(st.log,sub,s.level,st.redo&&st.redo[sub]);
  if(!snap.gate.open)return;
  noteProven(sub,s.level);
  const lock=sub==='math'?mathLock():0;
  if(hasBadge(sub,s.level)){
    if((lock&&s.level>=lock)||s.level+1>maxLevel(sub))return;
    s.cs=0;
    s.level++;
    if(st.redo&&st.redo[sub]&&st.redo[sub].tier!==s.level)delete st.redo[sub];
    const off=st.gymOffer[sub];
    if(off&&off.tier!==s.level)st.gymOffer[sub]=null;
    return;
  }
  s.cs=0;
  st.gymOffer[sub]={tier:s.level,cool:0};
}
export function updStats(sub,ok,skipStreak){
  const s=st.stats[sub];
  s.att++;
  if(ok)s.cor++;
  if(skipStreak)return;
  // Warm-up answers are not the current tier's run, and they cannot drop him.
  if(st.q&&st.q.warmup)return;
  const rematch=!!(st.q&&st.q.rematch);
  const onTier=!!(st.q&&st.q.tmpl&&(st.q.tmpl.lv|0)===(s.level|0));
  if(ok){
    s.cs++;s.ws=0;
  } else if(onTier){
    s.ws++;s.cs=0;
    if(s.ws>=LEVEL_DOWN_STREAK&&!st.warmup){
      s.ws=0;
      beginWarmup(sub);
      return;
    }
  } else {
    s.cs=0;
  }
  if(rematch||st.phase==='gym')return;
  if(ok)maybeMasteryAdvance(sub);
  if(!maybeAccuracyDrop(sub))applyPlacement(sub);
}
export function beginWarmup(sub){
  const s=st.stats[sub];
  if(!s)return;
  const home=s.level|0;
  // No tier below Kindergarten. Stay there and serve the gentlest questions
  // the bank has, same topic first. Every other tier steps down one.
  const tier=home>1?home-1:home;
  const topic=st.q&&st.q.tmpl?questionTopic(sub,st.q.tmpl.raw[0]):'';
  const avoid=tier===home&&st.q&&st.q.tmpl?(st.q.tmpl.idx|0):-1;
  const queue=pickWarmup(sub,tier,topic,avoid,WARMUP_N);
  if(queue.length<WARMUP_N)return;
  st.warmup={sub,home,tier,topic,queue,at:0};
}
export function advanceWarmup(){
  const w=st.warmup;
  if(!w||!st.q||!st.q.warmup)return;
  w.at=(w.at|0)+1;
  if(w.at>=w.queue.length){
    st.warmup=null;
    st.backPending=true;
  }
}
export function noteMove(sub,tier,fromTier){
  if(!st.moves)st.moves=[];
  const day=localISO(new Date());
  const row={sub,tier:tier|0,day};
  const from=fromTier|0;
  if(from>=1&&from!==row.tier)row.from=from;
  const last=st.moves[st.moves.length-1];
  if(last&&last.sub===row.sub&&last.tier===row.tier&&last.day===row.day)return;
  st.moves.push(row);
  if(st.moves.length>8)st.moves.splice(0,st.moves.length-8);
}
// One tier, and only when placement would have stayed. Placement still owns
// a save that has not proved the tiers under the one he is on: that can move
// more than one tier, and it does not write a Parents line. The accuracy
// drop is the other case — he is already on the lowest unproved tier, and
// the last 20 tries there are under 60% on two days — so he steps into the
// solid tier below. The ring on that tier starts over (redo) so a full old
// tape does not walk him straight back up. Badges stay.
export function maybeAccuracyDrop(sub){
  const s=st.stats[sub];
  if(!s||s.level<=1)return false;
  if(st.gymOffer[sub]&&st.gymOffer[sub].tier===s.level)return false;
  const before=s.level|0;
  const placed=placementTarget(st.stats,st.log,sub,st.proven);
  if(placed<before){
    s.level=placed;
    if(st.proven&&(st.proven[sub]|0)>placed)st.proven[sub]=placed;
    const off=st.gymOffer[sub];
    if(off&&off.tier!==s.level)st.gymOffer[sub]=null;
    return true;
  }
  const recent=masterySnapshot(st.log,sub,before).recent;
  if(!recent||recent.att<DROP_WINDOW||recent.days<2)return false;
  if(recent.right*100>=recent.att*60)return false;
  s.level=before-1;
  if(st.proven&&(st.proven[sub]|0)>=before)st.proven[sub]=s.level;
  s.ws=0;
  const off=st.gymOffer[sub];
  if(off&&off.tier!==s.level)st.gymOffer[sub]=null;
  if(!st.redo)st.redo={};
  st.redo[sub]={tier:s.level,fresh:0};
  noteMove(sub,s.level,before);
  return true;
}
