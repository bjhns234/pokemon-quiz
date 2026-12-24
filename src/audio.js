// audio module, split from index.html. Behavior is unchanged.
import { MUTE_KEY } from './constants.js';
import { _audioCtx, _sfxNodes, set_audioCtx } from './state.js';

export function _getAudioCtx(){
  if(!_audioCtx){
    try{set_audioCtx(new (window.AudioContext||window.webkitAudioContext)());}catch(e){return null;}
  }
  if(_audioCtx.state==='suspended'){_audioCtx.resume();}
  return _audioCtx;
}
export function _trackSfx(osc,gain){
  _sfxNodes.push({osc,gain});
  osc.addEventListener('ended',()=>{
    const i=_sfxNodes.findIndex(n=>n.osc===osc);
    if(i>=0)_sfxNodes.splice(i,1);
  });
}
export function stopSfx(){
  const ctx=_audioCtx;
  const when=ctx?ctx.currentTime:0;
  const nodes=_sfxNodes.splice(0,_sfxNodes.length);
  nodes.forEach(({osc,gain})=>{
    try{
      gain.gain.cancelScheduledValues(when);
      gain.gain.setValueAtTime(0,when);
    }catch(e){}
    try{osc.stop(when);}catch(e){}
    try{osc.disconnect();}catch(e){}
  });
}
export function _tone(f,dur,type='sine',vol=0.14,when=0){
  const ctx=_getAudioCtx();if(!ctx)return;
  const t0=ctx.currentTime+when;
  const osc=ctx.createOscillator(),g=ctx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(f,t0);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.linearRampToValueAtTime(vol,t0+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  osc.connect(g);g.connect(ctx.destination);
  osc.start(t0);osc.stop(t0+dur+0.05);
  _trackSfx(osc,g);
}
export function _sweep(f1,f2,dur,type='sine',vol=0.14){
  const ctx=_getAudioCtx();if(!ctx)return;
  const t0=ctx.currentTime;
  const osc=ctx.createOscillator(),g=ctx.createGain();
  osc.type=type;
  osc.frequency.setValueAtTime(f1,t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.linearRampToValueAtTime(vol,t0+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  osc.connect(g);g.connect(ctx.destination);
  osc.start(t0);osc.stop(t0+dur+0.05);
  _trackSfx(osc,g);
}
export function playSfx(name){
  if(soundMuted())return;
  if(name==='throw'){_sweep(880,260,0.42,'triangle',0.12);}
  else if(name==='capture'){_sweep(360,140,0.32,'sine',0.18);}
  else if(name==='wobble'){_tone(520,0.06,'square',0.09);_tone(380,0.08,'square',0.07,0.04);}
  else if(name==='gotcha'){
    _tone(523,0.13,'triangle',0.18,0);
    _tone(659,0.13,'triangle',0.18,0.12);
    _tone(784,0.13,'triangle',0.18,0.24);
    _tone(1047,0.32,'triangle',0.2,0.36);
  }
  // The ball's three shakes borrow the catch overlay's 'wobble'; what is left
  // here is the burst when it opens.
  else if(name==='pickReveal'){
    _sweep(300,1200,0.35,'triangle',0.12);
    _tone(659,0.16,'triangle',0.17,0.16);
    _tone(880,0.16,'triangle',0.17,0.3);
    _tone(1319,0.5,'triangle',0.2,0.44);
  }
  // The shiny chime. Pitched above 'gotcha' and 'pickReveal' and roughly twice
  // as long, because it plays ON TOP of whichever of them is already sounding --
  // it has to be audible as something extra, not blend into the jingle under it.
  else if(name==='shiny'){
    _sweep(700,2600,0.5,'triangle',0.10);
    _tone(1319,0.20,'triangle',0.15,0.06);
    _tone(1760,0.20,'triangle',0.15,0.20);
    _tone(2093,0.24,'triangle',0.15,0.34);
    _tone(2637,0.70,'triangle',0.17,0.50);
    _tone(3136,0.70,'sine',0.09,0.54);
  }
  else if(name==='evoStart'){_sweep(120,300,1.1,'sine',0.09);_sweep(200,760,3.4,'triangle',0.07);}
  else if(name==='evoBurst'){_sweep(1400,220,0.55,'sawtooth',0.11);_tone(880,0.45,'triangle',0.15);}
  else if(name==='evoDone'){
    _tone(523,0.16,'triangle',0.17,0);
    _tone(659,0.16,'triangle',0.17,0.14);
    _tone(784,0.16,'triangle',0.17,0.28);
    _tone(1047,0.22,'triangle',0.19,0.42);
    _tone(1319,0.55,'triangle',0.2,0.58);
  }
}

// `big` is the shiny storm: nearly twice the sparkles, thrown further, in gold
// and white only. Trailing and optional, so the six existing calls keep meaning
// the ordinary burst with no edit.
export function _spawnSparkles(host,big){
  host.querySelectorAll('.sparkle').forEach(s=>s.remove());
  const N=big?26:14;
  for(let i=0;i<N;i++){
    const angle=(i/N)*Math.PI*2+(Math.random()*0.4-0.2);
    const dist=(big?110:70)+Math.random()*(big?90:60);
    const dx=Math.cos(angle)*dist;
    const dy=-Math.sin(angle)*dist;
    const s=document.createElement('div');
    const variant=big?(i%2?' s4':' s2'):(i%3===0?' s2':i%3===1?' s3':'');
    s.className='sparkle'+variant;
    s.style.setProperty('--dx',dx+'px');
    s.style.setProperty('--dy',dy+'px');
    const dur=((big?0.95:0.7)+Math.random()*0.45).toFixed(2);
    const delay=(Math.random()*0.12).toFixed(2);
    s.style.animation=`sparkle-fly ${dur}s ease-out ${delay}s forwards`;
    host.appendChild(s);
  }
}

// One helper for all three shiny moments -- the starter reveal, the catch and
// the evolution -- so they read as the same event rather than three unrelated
// animations that happen to use gold. `overlay` hosts the wash and banner
// (every overlay is position:fixed, so absolute children anchor to it);
// `host` is the sprite wrapper the sparkles fly out of.
export function _shinyFanfare(overlay,host,text){
  _clearFanfare(overlay);
  const wash=document.createElement('div');
  wash.className='shiny-wash';
  overlay.appendChild(wash);
  const banner=document.createElement('div');
  banner.className='shiny-fanfare';
  banner.innerHTML=text;
  overlay.appendChild(banner);
  banner.offsetWidth; // force layout so the animation runs from its start state
  wash.classList.add('in');
  banner.classList.add('in');
  playSfx('shiny');
  _spawnSparkles(host,true);
}
// Every overlay's finish() is idempotent and can fire from a watchdog, so the
// fanfare has to be removable the same way the sparkles are.
export function _clearFanfare(overlay){
  overlay.querySelectorAll('.shiny-fanfare,.shiny-wash').forEach(n=>n.remove());
}
export function soundMuted(){
  try{return localStorage.getItem(MUTE_KEY)==='1';}catch(e){return false;}
}
export function paintMute(){
  const b=document.getElementById('mute-btn');
  if(!b)return;
  const muted=soundMuted();
  b.setAttribute('aria-pressed',muted?'true':'false');
  b.setAttribute('aria-label',muted?'Sound off':'Sound on');
  const ico=b.querySelector('.mute-ico');
  const lbl=b.querySelector('.mute-lbl');
  if(ico)ico.textContent=muted?'\u{1F507}':'\u{1F50A}';
  if(lbl)lbl.textContent=muted?'Off':'On';
}
export function setMuted(muted){
  try{localStorage.setItem(MUTE_KEY,muted?'1':'0');}catch(e){}
  if(muted)stopSfx();
  paintMute();
}
