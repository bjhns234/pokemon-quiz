// log module, split from index.html. Behavior is unchanged.
import { SUBS, TAPE_KEEP } from './constants.js';

export function localISO(d){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return y+'-'+m+'-'+day;
}
export function dayOffset(iso,today){
  const [y,m,d]=String(iso).split('-').map(Number);
  const [ty,tm,td]=String(today).split('-').map(Number);
  if(!y||!ty)return 9999;
  return Math.round((Date.UTC(ty,tm-1,td)-Date.UTC(y,m-1,d))/86400000);
}
export function logKeyOk(key){
  const p=String(key).split('|');
  if(p.length<3||p.length>4)return false;
  if(!SUBS.includes(p[0]))return false;
  if(!p[1]||p[1].length>80)return false;
  const tier=Number(p[2]);
  if(!Number.isInteger(tier)||tier<1||tier>8)return false;
  if(p.length===4&&p[3]==='n'&&p[1]==='@')return true;
  if(p.length===4&&p[3]!=='review'&&p[3]!=='gym')return false;
  return true;
}
export function parseLog(raw){
  const out={};
  if(!raw||typeof raw!=='object')return out;
  Object.keys(raw).forEach(day=>{
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return;
    const bucket=raw[day];
    if(!bucket||typeof bucket!=='object')return;
    const next={};
    Object.keys(bucket).forEach(key=>{
      if(!logKeyOk(key))return;
      const v=bucket[key];
      if(key.split('|')[1]==='@'){
        const parts=key.split('|');
        // Optional. The full day count, kept when the rolling tape has
        // already let some of that day's tries age out. Old saves have none.
        if(parts[3]==='n'){
          const n=Math.max(0,v|0);
          if(n>0&&n<=10000)next[key]=n;
          return;
        }
        if(typeof v==='string'&&/^[01]+$/.test(v))next[key]=v.slice(-TAPE_KEEP);
        return;
      }
      if(!Array.isArray(v))return;
      const att=Math.max(0,v[1]|0);
      if(!att)return;
      const right=Math.min(att,Math.max(0,v[0]|0));
      const hinted=Math.min(att,Math.max(0,v[2]|0));
      next[key]=[right,att,hinted];
    });
    if(Object.keys(next).length)out[day]=next;
  });
  return out;
}
export function mergeLogBucket(into,extra){
  const out=Object.assign({},into||{});
  Object.keys(extra||{}).forEach(key=>{
    const add=extra[key];
    if(typeof add==='string'){out[key]=(out[key]||'')+add;return;}
    if(typeof add==='number'){out[key]=(typeof out[key]==='number'?out[key]:0)+Math.max(0,add|0);return;}
    const cur=Array.isArray(out[key])?out[key]:[0,0,0];
    out[key]=[(cur[0]|0)+(add[0]|0),(cur[1]|0)+(add[1]|0),(cur[2]|0)+(add[2]|0)];
  });
  return out;
}
// Last 30 days stay. A future day is filed under today so a wrong clock
// cannot hide a try past the window the report and the Gym line read.
export function pruneLog(raw){
  const src=parseLog(raw);
  const today=localISO(new Date());
  const out={};
  Object.keys(src).sort().forEach(day=>{
    const age=dayOffset(day,today);
    if(age>30)return;
    const dest=age<0?today:day;
    out[dest]=mergeLogBucket(out[dest],src[day]);
  });
  // Each tier keeps two things. The string is a rolling tape of the last
  // 40 results, so a try inside that window is never thrown away with its
  // day. The optional |n field is the day's full count for the last 14
  // dates that tier was played, and a day still qualifies at 5 even when
  // part of it has aged out of the 40. Old saves have no |n; the string
  // length is the count until the next save writes one.
  const tapeKeys=new Set();
  Object.keys(out).forEach(day=>{
    Object.keys(out[day]||{}).forEach(key=>{
      const p=String(key).split('|');
      if(p[1]!=='@')return;
      tapeKeys.add(p[3]==='n'?p[0]+'|@|'+p[2]:key);
    });
  });
  tapeKeys.forEach(key=>{
    const countKey=key+'|n';
    const days=Object.keys(out).filter(d=>out[d]&&(typeof out[d][key]==='string'||typeof out[d][countKey]==='number')).sort();
    let all='';
    const spans=days.map(d=>{
      const seq=typeof out[d][key]==='string'?out[d][key]:'';
      const n=typeof out[d][countKey]==='number'?out[d][countKey]:seq.length;
      const span={d,start:all.length,len:seq.length,n};
      all+=seq;
      return span;
    });
    const cut=Math.max(0,all.length-TAPE_KEEP);
    spans.forEach(s=>{
      const from=Math.max(s.start,cut);
      const to=Math.min(s.start+s.len,all.length);
      s.kept=from<to?all.slice(from,to):'';
    });
    const recent=new Set(spans.filter(s=>s.n>0).slice(-14).map(s=>s.d));
    days.forEach(d=>{
      if(!out[d])return;
      delete out[d][key];
      delete out[d][countKey];
      if(!Object.keys(out[d]).length)delete out[d];
    });
    spans.forEach(s=>{
      if(!s.kept&&!(recent.has(s.d)&&s.n>0))return;
      if(!out[s.d])out[s.d]={};
      if(s.kept)out[s.d][key]=s.kept;
      if(s.n>0)out[s.d][countKey]=s.n;
    });
  });
  return out;
}
