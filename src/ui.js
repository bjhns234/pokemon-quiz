// ui module, split from index.html. Behavior is unchanged.
import { gameEl, parentEl, pdxEl, profilesEl } from './dom.js';
import { _clearFanfare, _shinyFanfare, _spawnSparkles, playSfx } from './audio.js';
import { BEST_STREAK_NOTE, CATCH_MISSES_ALLOWED, CATCH_STREAK_NEEDED, END_TAP_PAUSE, GYM_KID_HP, GYM_LEAD_HP, LEVEL_NAMES, LOG_EPOCH, PAUSE, PROFILE_MAX, REVIEW, SAVE_KEY, SAVE_V, SNAME, STARTER_START_LEVEL, STARTER_WILD_CHANCE, SUBJ_BLURB, SUBJ_ICON, SUBJ_MIX, SUBJ_OPT_CLS, SUBS, TRAINER_EVERY, TRAINER_HITS, TRAINER_PRIZE, TRAINER_Q, TYPED_MAX_DIGITS, WILD_CHANCE, XP_AFTER_HINT, XP_BASE, XP_STREAK_CAP, XP_WITH_HELP, enabledSubjects, multiSubject, subjShort, subjTitle, subjectChoices, subjectOn, subjectPicked } from './constants.js';
import { armGymTimer, askEndGym, awardDone, badgeCaseHTML, badgeHTML, badgeName, cancelEndGym, dealGymQuestion, dismissAward, finishGymLose, finishGymQueue, finishGymWin, forfeitGym, gradeSubject, gymInviteHTML, gymLeaderName, gymLineHTML, gymTiers, gymTimerApplies, gymTimerEnabled, heartsHTML, knownLeader, leaveAfterGym, midSentence, onGymNext, pauseGymTimer, setGymTimerEnabled, spendGreatBall, startGym, takeGreatBall, tickGymCool, tierName, useCandy } from './gym.js';
import { dayOffset, localISO, pruneLog } from './log.js';
import { advanceWarmup, applyPlacement, freshPractice, mathLock, notePractice, skillStatus, topicRecentOf, topicStillMissing, updStats } from './mastery.js';
import { GENS, GEN_NAMES, GEN_ROMAN, LINES, NUM_TO_PI, PKM, SHINY_STAR, WILD_BY_GEN, WILD_PDX_BY_GEN, dexId, familyOf, piByName, pkImg, pkSprite, spriteURL } from './pokemon.js';
import { QB, dealRegular, fillQuestion, isTypedQuestion, maxLevel, nextSubject, pullFromBag, questionTopic, rememberSeen, serveQuestion, visualHintHTML } from './questions.js';
import { activeKid, activeTM, avatarPi, captureActive, cleanName, clearSave, ensureProfile, escapeHtml, gradeValue, loadSaved, markDex, mkState, newProfileId, noteSaveFailure, parseBackup, parseGameSave, parseMoves, reshuffleDecks, routeTrainers, save, trainerById, trainerReportLine, writeRoster } from './save.js';
import { canAskForHelp, dueReview, findReview, milestoneBonus, recordReview, rollShiny, wildLevel, xpForStreak, xpToNext } from './scoring.js';
import { addingTrainer, backupMsg, catchSpoken, catchSpokenQ, gameStale, heldTrainer, hist, momentGen, navReady, navSilent, parentDraft, parentMsg, parentQuiz, parentUnlocked, pendingDelete, pendingImport, pendingWelcomeIds, profiles, progressOpen, setAddingTrainer, setBackupMsg, setCatchSpoken, setCatchSpokenQ, setGameStale, setHeldTrainer, setHist, setImportingSave, setLastSubject, setMomentGen, setNavLock, setNavReady, setNavSilent, setOpeningWho, setParentDraft, setParentMsg, setParentQuiz, setParentUnlocked, setPendingDelete, setPendingImport, setProfiles, setSt, setSubjectBag, setUnreadableActive, setView, setViewBeforeParent, setWelcomeOnCommit, setWhoDraft, setWhoMode, st, unreadableActive, view, viewBeforeParent, welcomeOnCommit, whoDraft, whoMode } from './state.js';

export function kidCardLines(kid){
  const d=kid&&kid.data;
  if(kid&&kid.id===profiles.activeId&&st.team.length){
    const t=st.team[Math.min(Math.max(0,st.activeIdx|0),st.team.length-1)]||st.team[0];
    return {
      line:`${t.shiny?'Shiny ':''}${PKM[t.pi].n} · Lv ${t.level|0}`,
      count:st.team.length>1?`${st.team.length} Pokémon`:'',
    };
  }
  if(!d||!Array.isArray(d.team)||!d.team.length)return {line:'Ready to start',count:''};
  const idx=Math.min(Math.max(0,d.activeIdx|0),d.team.length-1);
  const t=d.team[idx]||d.team[0];
  const pk=PKM[NUM_TO_PI[t.num]];
  const name=pk?pk.n:'Pokémon';
  return {
    line:`${t.shiny?'Shiny ':''}${name} · Lv ${t.level|0}`,
    count:d.team.length>1?`${d.team.length} Pokémon`:'',
  };
}
export function kidBlurb(kid){
  const p=kidCardLines(kid);
  return p.count?`${p.line} · ${p.count}`:p.line;
}
// The picture a child looks for is the Pokémon they battle with, not a separate buddy.
export function faceForKid(kid){
  if(kid&&kid.id===profiles.activeId&&st.team&&st.team.length){
    const t=st.team[Math.min(Math.max(0,st.activeIdx|0),st.team.length-1)]||st.team[0];
    return {pi:t.pi,shiny:!!t.shiny};
  }
  const d=kid&&kid.data;
  if(d&&Array.isArray(d.team)&&d.team.length){
    const idx=Math.min(Math.max(0,d.activeIdx|0),d.team.length-1);
    const t=d.team[idx]||d.team[0];
    const pi=NUM_TO_PI[t.num];
    if(pi!==undefined)return {pi,shiny:!!t.shiny};
  }
  return {pi:avatarPi(kid?kid.avatar:'#025'),shiny:false};
}
export function kidPictureNum(kid){return PKM[faceForKid(kid).pi].num;}
export function whoButtonHTML(id){
  const kid=activeKid();
  if(!kid)return '';
  const face=faceForKid(kid);
  const name=String(kid.name||'').trim();
  const unset=!!kid.askName||!name||(kid.askName!==false&&name==='Trainer');
  const label=unset?'Your name?':kid.name;
  return `<button type="button" class="who-btn" id="${id}">${pkSprite(face.pi,28,face.shiny)}<span>${escapeHtml(label)}</span></button>`;
}
export function bigBackHTML(id,label){
  return `<button type="button" class="big-back" id="${id}">&#8592; ${label}</button>`;
}
export function placeParentsLink(){}
export function showGameChrome(){
  shelterMute();
  setView('game');
  profilesEl.style.display='none';
  profilesEl.innerHTML='';
  parentEl.style.display='none';
  parentEl.innerHTML='';
  pdxEl.style.display='none';
  gameEl.style.display='flex';
  document.getElementById('bottom-nav').style.display='flex';
  document.getElementById('nav-game').classList.add('nav-active');
  document.getElementById('nav-pdx').classList.remove('nav-active');
  const link=document.getElementById('parents-link');
  if(link)link.hidden=true;
  placeParentsLink(false);
  const wrap=document.querySelector('.wrap');
  if(wrap)wrap.classList.remove('wide');
}
export function restoreTrainerQuestion(){
  const b=st.trainer;
  if(!b||b.intro||b.over)return;
  const saved=b.q;
  if(!saved||!QB[saved.sub]||!QB[saved.sub][saved.lv]||!QB[saved.sub][saved.lv][saved.idx]){
    dealTrainerQuestion();
    return;
  }
  const raw=QB[saved.sub][saved.lv][saved.idx];
  const order=Array.isArray(saved.order)?saved.order.map(i=>i|0):null;
  const same=order&&order.length===raw[1].length&&raw[1].every((_,i)=>order.includes(i));
  const q=same
    ?fillQuestion({sub:saved.sub,lv:saved.lv|0,idx:saved.idx|0,raw,order,cheer:raw[3]},PKM[activePi()].n)
    :serveQuestion(saved.sub,saved.lv,saved.idx,PKM[activePi()].n);
  if(saved.warmup)q.warmup=true;
  if(saved.bankReview)q.bankReview=true;
  if(saved.rematch)q.rematch=true;
  q.back=false;
  st.q=q;
  st.sel=null;st.cor=false;st.anim='';st.helped=false;st.wrong=[];st.lastXp=0;st.draft='';st.missDraft='';
  st.tries=b.miss?1:0;
  st.helped=!!saved.helped;
  st.armAt=Date.now()+PAUSE.first;
}
export function bootInto(){
  setView('game');
  if(welcomeOwed()&&!st.q&&(st.phase==='play'||st.phase==='subject')){
    showWelcome();
    return;
  }
  if(st.phase==='trainer'&&st.trainer){
    restoreTrainerQuestion();
    render();
    return;
  }
  if(st.phase==='gym'&&st.gym){
    if(st.gym.solved){
      st.gym.solved=false;
      st.gym.qi++;
      if(st.gym.qi>=st.gym.queue.length){finishGymQueue();render();return;}
      dealGymQuestion();
    } else dealGymQuestion(true);
  } else if(st.phase==='play'){
    st.holdSnooze=true;
    loadQuestion();
  } else render();
}
export function selectProfile(id){
  const kid=profiles.kids.find(k=>k.id===id);
  if(!kid)return;
  if(profiles.activeId===id){
    setWhoMode('list');
    setPendingDelete(null);
    setView('game');
    if(unreadableActive){renderRecover();histPush('game');return;}
    if((st.phase==='play'&&!st.q)||(st.phase==='gym'&&st.gym&&!st.q)){bootInto();histPush('game');return;}
    render();
    if(st.phase==='gym')armGymTimer();
    histPush('game');
    return;
  }
  captureActive();
  profiles.activeId=id;
  const parsed=kid.data?parseGameSave(kid.data):null;
  if(kid.data&&!parsed){
    setUnreadableActive(true);
    setView('game');
    renderRecover();
    histPush('game');
    return;
  }
  setUnreadableActive(false);
  setSt(mkState(parsed));
  if(!parsed&&kid.settings){
    st.grade=0;
  }
  reshuffleDecks();
  setSubjectBag([]);
  setLastSubject(null);
  setWhoMode('list');
  setPendingDelete(null);
  writeRoster();
  bootInto();
  histPush('game');
}
export function profileNameMessage(name,exceptId){
  if(!String(name||'').trim())return '';
  const n=cleanName(name).toLowerCase();
  const nameKid=profiles.kids.find(k=>k.id!==exceptId&&k.name.toLowerCase()===n);
  return nameKid?`Someone is already called ${nameKid.name}. Pick a different name.`:'';
}
export function editProfile(id,name){
  const kid=profiles.kids.find(k=>k.id===id);
  if(!kid)return;
  if(profileNameMessage(name,id))return;
  kid.name=cleanName(name);
  kid.askName=false;
  setWhoMode('list');
  setWhoDraft({name:'',avatar:null,editId:null});
  writeRoster();
  renderWho();
  histDropIf('who-form');
}
export function deleteProfile(id){
  pendingWelcomeIds.delete(id);
  const was=profiles.activeId===id;
  profiles.kids=profiles.kids.filter(k=>k.id!==id);
  setPendingDelete(null);
  setWhoMode('list');
  if(was){profiles.activeId=null;setSt(mkState());}
  if(!profiles.kids.length){
    clearSave();
    setProfiles({activeId:null,kids:[]});
    setOpeningWho(true);
    setView('who');
    renderWho();
    return;
  }
  writeRoster();
  setView('who');
  renderWho();
}
export function askResetProfile(){
  if(document.getElementById('reset-confirm'))return;
  const kid=activeKid();
  const name=kid?kid.name:'this trainer';
  const blurb=kid?kidBlurb(kid):'';
  const card=document.createElement('div');
  card.className='card';
  card.id='reset-confirm';
  const face=kid?faceForKid(kid):null;
  card.innerHTML=`<div class="who-ava confirm-ava">${face?pkSprite(face.pi,72,face.shiny):''}</div><div class="parent-title" style="text-align:center">Reset ${escapeHtml(name)}?</div><p class="remove-copy" id="reset-who">${escapeHtml(blurb)}</p><p class="remove-copy">${escapeHtml(name)}'s Pokémon, badges, and answers would be gone. Everyone else stays safe.</p><button type="button" class="who-go" id="reset-no">Keep ${escapeHtml(name)}</button><button type="button" class="who-danger" id="reset-yes">Reset ${escapeHtml(name)}'s game</button>`;
  const host=view==='parent'?parentEl:pdxEl;
  const hdr=host.querySelector('.hdr, .big-back, #parent-report');
  if(hdr&&hdr.nextSibling)host.insertBefore(card,hdr.nextSibling);
  else host.appendChild(card);
  document.getElementById('reset-no').addEventListener('click',()=>card.remove());
  document.getElementById('reset-yes').addEventListener('click',()=>{card.remove();resetCurrentProfile();});
}
export function resetCurrentProfile(){
  const kid=activeKid();
  if(kid)pendingWelcomeIds.delete(kid.id);
  const ov=document.getElementById('welcome-overlay');
  if(ov){
    ov.classList.remove('active');
    ov.setAttribute('aria-hidden','true');
  }
  setSt(mkState());
  if(kid)kid.data=null;
  setWhoMode('list');
  writeRoster();
  setView('game');
  render();
}
export function openProfiles(){
  pauseGymTimer();
  hideMoments();
  if(activeKid())captureActive();
  setWhoMode('list');
  setPendingDelete(null);
  setView('who');
  renderWho();
  histToWho();
}
export function trySaveProfile(){
  const input=document.getElementById('profile-name');
  const name=input?input.value:'';
  if(!String(name).trim())return;
  if(!whoDraft.editId)return;
  if(profileNameMessage(name,whoDraft.editId))return;
  editProfile(whoDraft.editId,name);
}
export function sameJson(a,b){
  if(a===b)return true;
  if(typeof a!==typeof b||!a||typeof a!=='object'||!b)return false;
  if(Array.isArray(a)||Array.isArray(b)){
    if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
    for(let i=0;i<a.length;i++)if(!sameJson(a[i],b[i]))return false;
    return true;
  }
  const ak=Object.keys(a),bk=Object.keys(b);
  if(ak.length!==bk.length)return false;
  for(let i=0;i<ak.length;i++){
    if(!Object.prototype.hasOwnProperty.call(b,ak[i]))return false;
    if(!sameJson(a[ak[i]],b[ak[i]]))return false;
  }
  return true;
}
// True when a re-save did not change any existing trainer. The raw string can
// then be put back so a sibling's Pokédex stays byte for byte.
export function rosterUntouched(raw,next){
  try{
    const a=JSON.parse(raw),b=JSON.parse(next);
    if(!a||!b||a.v!==b.v||a.roster!==b.roster)return false;
    if((a.activeId||null)!==(b.activeId||null))return false;
    if(!Array.isArray(a.kids)||!Array.isArray(b.kids)||a.kids.length!==b.kids.length)return false;
    for(let i=0;i<a.kids.length;i++){
      const x=a.kids[i],y=b.kids[i];
      if(x.id!==y.id||x.name!==y.name||x.avatar!==y.avatar||!!x.askName!==!!y.askName)return false;
      if(!sameJson(x.data??null,y.data??null))return false;
      if(!sameJson(x.settings??null,y.settings??null))return false;
    }
    return true;
  }catch(e){return false;}
}
// The current trainer is written down before the blank chooser replaces the
// game on screen. Nothing is added for the new kid yet.
export function parkForNewTrainer(){
  let raw=null;
  try{raw=localStorage.getItem(SAVE_KEY);}catch(e){}
  setHeldTrainer({activeId:profiles.activeId,state:st});
  if(activeKid()){
    captureActive();
    writeRoster();
    try{
      const next=localStorage.getItem(SAVE_KEY);
      if(raw&&rosterUntouched(raw,next)){
        try{localStorage.setItem(SAVE_KEY,raw);}catch(e){noteSaveFailure();}
        const parsed=JSON.parse(raw);
        profiles.kids.forEach(k=>{
          const row=(parsed.kids||[]).find(r=>r.id===k.id);
          if(!row)return;
          k.data=row.data||null;
          if(row.settings)k.settings=row.settings;
          else delete k.settings;
          if(row.askName)k.askName=true;
          else delete k.askName;
        });
      }
    }catch(e){}
  }
  profiles.activeId=null;
  setAddingTrainer(true);
  setSt(mkState());
  reshuffleDecks();
  setSubjectBag([]);
  setLastSubject(null);
  setView('game');
}
export function openStarterForNewTrainer(){
  parkForNewTrainer();
  render();
}
export function restoreParkedTrainer(){
  if(!addingTrainer&&!heldTrainer)return;
  const held=heldTrainer;
  setHeldTrainer(null);
  setAddingTrainer(false);
  profiles.activeId=(held&&held.activeId)||null;
  if(held&&held.state)setSt(held.state);
  else{
    const kid=activeKid();
    if(kid&&kid.data)setSt(mkState(parseGameSave(kid.data)));
    else{
      setSt(mkState());
      if(kid&&kid.settings){
        st.grade=0;
      }
    }
  }
  reshuffleDecks();
  setSubjectBag([]);
  setLastSubject(null);
}
export function backFromNewStarter(){
  const name=whoDraft.name;
  restoreParkedTrainer();
  setWhoMode('create');
  setWhoDraft({name,avatar:null,editId:null});
  setView('who');
  renderWho();
  histDropIf('new-starter');
}
export function continueNewTrainer(){
  const input=document.getElementById('profile-name');
  const name=input?input.value:(whoDraft.name||'');
  if(!String(name).trim())return;
  if(profileNameMessage(name,null))return;
  if(profiles.kids.length>=PROFILE_MAX)return;
  whoDraft.name=name;
  whoDraft.avatar=null;
  whoDraft.editId=null;
  if(navReady&&!navSilent&&hist[hist.length-1]==='who-form'){
    try{history.replaceState(histState('who-form'),'');}catch(e){}
  }
  openStarterForNewTrainer();
  histPush('new-starter');
}
// The kid exists only once the ball has opened. Back, or closing the tablet
// before that, leaves the roster as it was.
export function commitNewTrainer(){
  if(!addingTrainer)return false;
  const typed=whoDraft.name;
  if(profiles.kids.length>=PROFILE_MAX||!String(typed||'').trim()||profileNameMessage(typed,null)){
    restoreParkedTrainer();
    return false;
  }
  setAddingTrainer(false);
  setHeldTrainer(null);
  setUnreadableActive(false);
  setWhoDraft({name:'',avatar:null,editId:null});
  setWhoMode('list');
  const tm=st.team[0];
  const kid={id:newProfileId(),name:cleanName(typed),avatar:tm?PKM[tm.pi].num:'#025',data:null};
  profiles.kids.push(kid);
  profiles.activeId=kid.id;
  return true;
}
export function renderWho(){
  shelterMute();
  setView('who');
  gameEl.style.display='none';
  pdxEl.style.display='none';
  parentEl.style.display='none';
  parentEl.innerHTML='';
  profilesEl.style.display='block';
  document.getElementById('bottom-nav').style.display='none';
  document.getElementById('nav-game').classList.remove('nav-active');
  document.getElementById('nav-pdx').classList.remove('nav-active');
  const link=document.getElementById('parents-link');
  if(link)link.hidden=false;
  placeParentsLink(true);
  const wrap=document.querySelector('.wrap');
  if(wrap)wrap.classList.remove('wide');
  let h=`<div id="who-screen"><div class="hdr"><span class="app-name">Pokémon Learning Adventure</span></div>`;
  if(whoMode==='confirm'&&pendingDelete){
    const kid=profiles.kids.find(k=>k.id===pendingDelete);
    const name=kid?kid.name:'this trainer';
    const face=kid?faceForKid(kid):null;
    const blurb=kid?kidBlurb(kid):'Ready to start';
    h+=`<div class="card" id="remove-confirm"><div class="who-ava confirm-ava">${face?pkSprite(face.pi,96,face.shiny):''}</div><div class="parent-title" style="text-align:center">Delete ${escapeHtml(name)}?</div><p class="remove-copy" id="remove-who">${escapeHtml(blurb)}</p><p class="remove-copy">${escapeHtml(name)}'s Pokémon, badges, and answers would be gone. Everyone else stays safe.</p><button type="button" class="who-go" id="remove-no">Keep ${escapeHtml(name)}</button><button type="button" class="who-danger" id="remove-yes">Delete ${escapeHtml(name)}'s game</button></div></div>`;
    profilesEl.innerHTML=h;
    document.getElementById('remove-no').addEventListener('click',()=>{setPendingDelete(null);setWhoMode('list');renderWho();});
    document.getElementById('remove-yes').addEventListener('click',()=>deleteProfile(pendingDelete));
    dockMute();
    return;
  }
  if(whoMode==='create'){
    const clash=profileNameMessage(whoDraft.name,null);
    const ready=!!(String(whoDraft.name).trim()&&!clash);
    h+=`<div class="card who-form">`;
    if(profiles.kids.length)h+=bigBackHTML('who-form-back','Back');
    h+=`<div class="parent-title">What's your name?</div>`;
    h+=`<div class="who-form-foot"><label class="sr-only" for="profile-name">Your name</label><input id="profile-name" class="who-field" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${escapeHtml(whoDraft.name)}">`;
    h+=`<p class="parent-err" id="profile-err"${clash?'':' hidden'}>${escapeHtml(clash)}</p>`;
    h+=`<button type="button" class="who-go stick" id="profile-next"${ready?'':' disabled'}>Next</button></div></div></div>`;
    profilesEl.innerHTML=h;
    const back=document.getElementById('who-form-back');
    if(back)back.addEventListener('click',()=>{setWhoMode('list');setWhoDraft({name:'',avatar:null,editId:null});renderWho();histDropIf('who-form');});
    const input=document.getElementById('profile-name');
    const sync=()=>{
      whoDraft.name=input.value;
      const msg=profileNameMessage(input.value,null);
      const err=document.getElementById('profile-err');
      if(err){err.hidden=!msg;err.textContent=msg;}
      const go=document.getElementById('profile-next');
      if(go)go.disabled=!(input.value.trim()&&!msg);
    };
    input.addEventListener('input',sync);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();continueNewTrainer();}});
    document.getElementById('profile-next').addEventListener('click',continueNewTrainer);
    dockMute();
    return;
  }
  if(whoMode==='edit'){
    const editKid=profiles.kids.find(k=>k.id===whoDraft.editId);
    const face=editKid?faceForKid(editKid):null;
    const clash=profileNameMessage(whoDraft.name,whoDraft.editId);
    const ready=!!(String(whoDraft.name).trim()&&!clash);
    const hint=clash||ready?'':'Type a name.';
    h+=`<div class="card who-form">`;
    h+=bigBackHTML('who-form-back','Back');
    h+=`<div class="parent-title">${editKid&&editKid.askName?"What's your name?":'Change the name'}</div>`;
    h+=`<div class="who-ava confirm-ava">${face?pkSprite(face.pi,96,face.shiny):''}</div>`;
    h+=`<p class="parent-lead">This only changes the name. ${escapeHtml(face?PKM[face.pi].n:'This Pokémon')} stays.</p>`;
    h+=`<div class="who-form-foot"><label class="who-label" for="profile-name">Your name</label><input id="profile-name" class="who-field" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${escapeHtml(whoDraft.name)}">`;
    h+=`<p class="form-hint" id="profile-hint"${hint?'':' hidden'}>${escapeHtml(hint)}</p>`;
    h+=`<p class="parent-err" id="profile-err"${clash?'':' hidden'}>${escapeHtml(clash)}</p>`;
    h+=`<button type="button" class="who-go stick" id="profile-save"${ready?'':' disabled'}>Save</button>`;
    if(editKid)h+=`<button type="button" class="who-danger" id="edit-remove">Remove ${escapeHtml(editKid.name)}</button>`;
    h+=`</div></div></div>`;
    profilesEl.innerHTML=h;
    document.getElementById('who-form-back').addEventListener('click',()=>{setWhoMode('list');setWhoDraft({name:'',avatar:null,editId:null});renderWho();histDropIf('who-form');});
    const input=document.getElementById('profile-name');
    const sync=()=>{
      whoDraft.name=input.value;
      const msg=profileNameMessage(input.value,whoDraft.editId);
      const err=document.getElementById('profile-err');
      if(err){err.hidden=!msg;err.textContent=msg;}
      const ok=!!(input.value.trim()&&!msg);
      const go=document.getElementById('profile-save');
      if(go)go.disabled=!ok;
      const hintEl=document.getElementById('profile-hint');
      if(hintEl){
        const next=msg||ok?'':'Type a name.';
        hintEl.hidden=!next;
        hintEl.textContent=next;
      }
    };
    input.addEventListener('input',sync);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();trySaveProfile();}});
    document.getElementById('profile-save').addEventListener('click',trySaveProfile);
    const rm=document.getElementById('edit-remove');
    if(rm&&editKid)rm.addEventListener('click',()=>{setPendingDelete(editKid.id);setWhoMode('confirm');renderWho();});
    dockMute();
    return;
  }
  const back=activeKid()?bigBackHTML('who-back','Back to the game'):'';
  const lead=profiles.kids.length?'Tap your Pokémon. Each trainer keeps their own.':'Add a trainer to start.';
  h+=`${back}<div class="card" style="text-align:center"><div class="parent-title">Who's playing?</div><p class="who-lead">${lead}</p><div class="who-grid">`;
  profiles.kids.forEach(kid=>{
    const now=kid.id===profiles.activeId?' now':'';
    const face=faceForKid(kid);
    const lines=kidCardLines(kid);
    const count=lines.count?`<span class="who-count">${escapeHtml(lines.count)}</span>`:'';
    h+=`<div class="who-card"><button type="button" class="who-play${now}" data-pick="${escapeHtml(kid.id)}"><div class="who-ava">${pkSprite(face.pi,72,face.shiny)}</div><div class="who-name">${escapeHtml(kid.name)}</div><div class="who-sub"><span class="who-mon">${escapeHtml(lines.line)}</span>${count}</div></button><button type="button" class="who-edit" data-edit="${escapeHtml(kid.id)}" aria-label="Edit ${escapeHtml(kid.name)}">Edit</button></div>`;
  });
  if(profiles.kids.length<PROFILE_MAX){
    h+=`<button type="button" class="who-new" id="profile-new">${pkSprite(avatarPi('#025'),40,false)}Add a trainer</button>`;
  } else {
    h+=`<p class="who-lead">This tablet already has ${PROFILE_MAX} trainers.</p>`;
  }
  h+=`</div></div></div>`;
  profilesEl.innerHTML=h;
  const bb=document.getElementById('who-back');
  if(bb)bb.addEventListener('click',()=>{
    if(!activeKid())return;
    setView('game');
    if((st.phase==='play'&&!st.q)||(st.phase==='gym'&&!st.q))bootInto();
    else{render();if(st.phase==='gym')armGymTimer();}
    histPush('game');
  });
  const nw=document.getElementById('profile-new');
  if(nw)nw.addEventListener('click',()=>{
    setWhoMode('create');
    setWhoDraft({name:'',avatar:null,editId:null});
    renderWho();
    histPush('who-form');
  });
  profilesEl.querySelectorAll('[data-pick]').forEach(b=>b.addEventListener('click',()=>selectProfile(b.dataset.pick)));
  profilesEl.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>{
    const kid=profiles.kids.find(k=>k.id===b.dataset.edit);
    if(!kid)return;
    setWhoMode('edit');
    setWhoDraft({name:kid.name,avatar:kidPictureNum(kid),editId:kid.id});
    renderWho();
    histPush('who-form');
  }));
  dockMute();
}
export function subjectSnap(data,sub){
  const s=(data.stats||{})[sub]||{};
  const level=Math.min(maxLevel(sub),Math.max(1,s.level|0||1));
  let badges=[];
  if(data.badges&&Array.isArray(data.badges[sub]))badges=data.badges[sub].map(t=>t|0).filter(t=>t>=1&&t<=gymTiers(sub));
  else for(let t=1;t<level;t++)badges.push(t);
  badges=[...new Set(badges)].sort((a,b)=>a-b);
  return{level,cor:Math.max(0,s.cor|0),att:Math.max(0,s.att|0),badges};
}
export function recentRows(practice,sub){
  if(!practice||!Array.isArray(practice.recent))return [];
  return practice.recent.filter(r=>r&&subjectOn(r.s)&&(!sub||r.s===sub)).slice(-10);
}
export function recentBits(practice,sub){
  const last=recentRows(practice,sub);
  if(!last.length)return null;
  return{right:last.filter(r=>r.ok).length,n:last.length,help:last.filter(r=>r.ok&&r.help).length};
}
export function missList(practice){
  if(!practice||!practice.topics)return [];
  return Object.keys(practice.topics).map(k=>{
    const parts=k.split('|');
    const t=practice.topics[k];
    const recent=topicRecentOf(t);
    if(!subjectOn(parts[0])||!topicStillMissing(recent))return null;
    return{sub:parts[0],topic:parts[1],n:recent.filter(x=>x===0).length,ex:Array.isArray(t.ex)?t.ex:[]};
  }).filter(t=>t&&t.n>0).sort((a,b)=>b.n-a.n).slice(0,5);
}
// `why` is 'help' when the question was queued because they got it right after
// a hint. Those are still asked again in the game, but they were scored right,
// so the parent page does not call them misses. Older saves have no why.
export function liveRematches(data,why){
  const rev=Array.isArray(data.review)?data.review:[];
  const out=[];
  rev.forEach(r=>{
    if(!r||!subjectOn(r.sub))return;
    const helped=r.why==='help';
    if(why==='help'? !helped : helped)return;
    const bank=QB[r.sub]&&QB[r.sub][r.lv]&&QB[r.sub][r.lv][r.idx];
    if(!bank||bank[0]!==r.q)return;
    out.push({sub:r.sub,q:String(r.q).replace(/\{P\}/g,'your Pokémon')});
  });
  return out.slice(0,6);
}
export function practiceLine(kid){
  const data=kid&&kid.data;
  if(!data||!Array.isArray(data.team)||!data.team.length)return "Hasn't started playing yet.";
  const practice=data.practice&&typeof data.practice==='object'?data.practice:freshPractice();
  const misses=missList(practice);
  if(misses.length){
    const topics=misses.slice(0,3).map(m=>String(m.topic).toLowerCase());
    if(topics.length===1)return `Practice ${topics[0]}.`;
    if(topics.length===2)return `Practice ${topics[0]} and ${topics[1]}.`;
    return `Practice ${topics.slice(0,-1).join(', ')}, and ${topics[topics.length-1]}.`;
  }
  const overall=recentBits(practice,null);
  const totalAtt=enabledSubjects().reduce((n,sub)=>n+subjectSnap(data,sub).att,0);
  if(overall)return 'Nothing to practice right now.';
  if(totalAtt>0)return 'Play a little more and this will say what to practice.';
  return "Hasn't started playing yet.";
}
export function scoreLine(kid){
  const data=kid&&kid.data;
  if(!data||!Array.isArray(data.team)||!data.team.length)return '';
  const practice=data.practice&&typeof data.practice==='object'?data.practice:freshPractice();
  const overall=recentBits(practice,null);
  if(overall){
    let s=`Last ${overall.n} answer${overall.n===1?'':'s'}: ${overall.right} right`;
    if(overall.help===1)s+=', 1 after a hint';
    else if(overall.help>1)s+=`, ${overall.help} after a hint`;
    return s;
  }
  const cor=enabledSubjects().reduce((n,sub)=>n+subjectSnap(data,sub).cor,0);
  const att=enabledSubjects().reduce((n,sub)=>n+subjectSnap(data,sub).att,0);
  return att?`${cor} right out of ${att}`:'';
}
export function rematchReportLine(r){
  const name=multiSubject()?(SNAME[r.sub]+': '):'';
  return `<p>${escapeHtml(name+r.q)}</p>`;
}
export function kidMathLevel(kid){
  if(kid&&kid.id===profiles.activeId&&st.stats&&st.stats.math)return st.stats.math.level|0;
  const s=kid&&kid.data&&kid.data.stats&&kid.data.stats.math;
  const n=s?s.level|0:1;
  return n>=1?n:1;
}
export function gradeShort(tier){
  if((tier|0)<=1)return 'K';
  if((tier|0)===2)return '1st grade';
  if((tier|0)===3)return '2nd grade';
  if((tier|0)===4)return '3rd grade';
  return 'Grade '+(tier|0);
}
export function lastPlayedLabel(iso){
  if(!iso)return 'Not yet';
  const today=localISO(new Date());
  if(iso===today)return 'Today';
  const prev=new Date();
  prev.setDate(prev.getDate()-1);
  if(iso===localISO(prev))return 'Yesterday';
  const [y,m,d]=iso.split('-').map(Number);
  const dt=new Date(y,m-1,d);
  const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return WD[dt.getDay()]+', '+MO[m-1]+' '+d;
}
export function trackingStart(kid){
  const raw=kid&&kid.data&&kid.data.logSince;
  if(typeof raw==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(raw))return raw;
  return LOG_EPOCH;
}
export function monthDayLabel(iso){
  const parts=String(iso).split('-');
  const m=Number(parts[1]);
  const d=Number(parts[2]);
  const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return (MO[m-1]||'')+' '+d;
}
export function trackingNote(kid){
  const start=trackingStart(kid);
  if(dayOffset(start,localISO(new Date()))>=7)return '';
  return 'Tracking started '+monthDayLabel(start);
}
export function progressSubtitle(kid){
  const note=trackingNote(kid);
  const base='Last 7 days · first tries without a hint · saved on this iPad only';
  return note?base+' · '+note:base;
}
// Which grade he is playing at, shown in the header while he plays. It is the
// tier of the subject in front of him: the Gym's own tier during a Gym, the
// question's subject otherwise. A warm-up borrows easier questions but does not
// move him, so the pill keeps his real tier through it.
export function gradePillSubject(){
  if(st.phase==='gym'&&st.gym&&st.stats[st.gym.sub])return st.gym.sub;
  if(st.q&&subjectOn(st.q.subject))return st.q.subject;
  if(st.subject&&st.subject!==SUBJ_MIX&&subjectOn(st.subject))return st.subject;
  return enabledSubjects()[0]||'math';
}
export function gradePillHTML(){
  const shown=['play','wild','trainer','gym'];
  if(shown.indexOf(st.phase)<0||!activeTM())return '';
  const sub=gradePillSubject();
  const tier=st.phase==='gym'&&st.gym?(st.gym.tier|0):((st.stats[sub]&&st.stats[sub].level)|0);
  if(!tier)return '';
  const name=tierName(sub,tier);
  const label=multiSubject()?`${SNAME[sub]}: ${name}`:name;
  return `<span class="grade-pill" id="grade-pill" aria-label="Playing at ${label}"><span class="grade-pill-ico" aria-hidden="true">&#127891;</span>${name}</span>`;
}
// Report names only. questionTopic() stays the short label the log uses.
// Ranges are what that tier's math bank actually asks.
export function skillDisplayName(topic,tier){
  const t=tier|0;
  if(topic==='Adding'){
    if(t<=1)return 'Adding within 5';
    if(t===2)return 'Adding within 20';
    if(t===3)return 'Adding within 100';
    return 'Adding 3-digit numbers';
  }
  if(topic==='Subtracting'){
    if(t<=1)return 'Subtracting within 5';
    if(t===2)return 'Subtracting within 20';
    if(t===3)return 'Subtracting within 100';
    return 'Subtracting 3-digit numbers';
  }
  if(topic==='Counting'){
    if(t<=1)return 'Counting to 20';
    if(t===2)return 'Counting by 2s and 5s';
    if(t===3)return 'Counting by 2s, 5s, and 10s';
    return 'Counting by 3s, 4s, and 25s';
  }
  if(topic==='Shapes')return t<=1?'Shapes, sides, and corners':'Sides and corners';
  if(topic==='Comparing')return t<=1?'Comparing numbers and sizes':'Comparing numbers to 20';
  if(topic==='Place value')return t>=4?'Hundreds, tens, and ones':'Tens and ones';
  if(topic==='Word problems with more than one step'){
    if(t<=1)return 'Stories within 5';
    if(t===2)return 'Stories within 20';
    if(t===3)return 'Stories within 100';
    return 'Stories with bigger numbers';
  }
  return topic;
}
export function progressRows(kid){
  const log=pruneLog(kid&&kid.data&&kid.data.log);
  const today=localISO(new Date());
  const rows=new Map();
  function rowFor(sub,topic,tier,review){
    const id=sub+'|'+topic+'|'+tier+'|'+(review?'review':'');
    if(!rows.has(id))rows.set(id,{sub,topic,tier,review,right7:0,att7:0,right14:0,att14:0,days:new Set(),last:''});
    return rows.get(id);
  }
  Object.keys(log).forEach(day=>{
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day))return;
    const age=dayOffset(day,today);
    if(age<0||age>30)return;
    const bucket=log[day]||{};
    Object.keys(bucket).forEach(key=>{
      const p=key.split('|');
      if(p[1]==='@'||!subjectOn(p[0]))return;
      const cell=bucket[key];
      if(!Array.isArray(cell))return;
      const att=cell[1]|0;
      if(att<=0)return;
      const review=p[3]==='review';
      const rec=rowFor(p[0],p[1],p[2]|0,review);
      if(!rec.last||day>rec.last)rec.last=day;
      if(age<=13){
        rec.right14+=cell[0]|0;
        rec.att14+=att;
        rec.days.add(day);
      }
      if(age<=6){
        rec.right7+=cell[0]|0;
        rec.att7+=att;
      }
    });
  });
  enabledSubjects().forEach(sub=>{
    const tier=sub==='math'?kidMathLevel(kid):((kid.data&&kid.data.stats&&kid.data.stats[sub]&&kid.data.stats[sub].level)|0)||1;
    const bank=QB[sub]&&QB[sub][tier];
    if(!bank)return;
    const seen=new Set();
    bank.forEach(q=>{
      const topic=questionTopic(sub,q[0]);
      if(seen.has(topic))return;
      seen.add(topic);
      rowFor(sub,topic,tier,false);
    });
  });
  const rank={Practicing:0,New:1,Solid:2};
  return [...rows.values()].map(r=>{
    r.status=skillStatus(r.att14,r.right14,r.days.size);
    return r;
  }).sort((a,b)=>{
    if(rank[a.status]!==rank[b.status])return rank[a.status]-rank[b.status];
    if(a.last!==b.last){
      if(!a.last)return 1;
      if(!b.last)return -1;
      return a.last<b.last?1:-1;
    }
    return a.topic.localeCompare(b.topic);
  });
}
export function progressCardHTML(kid){
  const name=escapeHtml(kid.name);
  const started=!!(kid.data&&Array.isArray(kid.data.team)&&kid.data.team.length);
  let h=`<div class="card progress-card" data-progress-for="${escapeHtml(kid.id)}"><h2 class="prog-title">${name}'s progress</h2>`;
  h+=`<p class="parent-practice">${escapeHtml(practiceLine(kid))}</p>`;
  h+=`<p class="prog-sub">${escapeHtml(progressSubtitle(kid))}</p>`;
  h+=movesHTML(kid);
  if(!started)return h+`</div>`;
  h+=gymLineHTML(kid);
  h+=`<p class="prog-route">${escapeHtml(trainerReportLine(kid))}</p>`;
  const all=progressRows(kid);
  const open=!!progressOpen[kid.id];
  const shown=open?all:all.slice(0,8);
  h+=`<div class="prog-table" role="table"><div class="prog-head" role="row"><div role="columnheader">Skill</div><div role="columnheader">7 days</div><div role="columnheader">Status</div><div role="columnheader">Last played</div></div>`;
  shown.forEach(r=>{
    const nums=r.att7?`${r.right7} / ${r.att7}`:'\u2014';
    const grade=gradeShort(r.tier)+(r.review?' · review':'');
    h+=`<div class="prog-row" role="row" data-skill="${escapeHtml(r.topic)}" data-tier="${r.tier}" data-review="${r.review?'1':'0'}">`;
    h+=`<div class="prog-skill" role="cell">${escapeHtml(skillDisplayName(r.topic,r.tier))}<div class="prog-grade">${escapeHtml(grade)}</div></div>`;
    h+=`<div class="prog-num" role="cell"><span class="prog-sr">7 days</span>${nums}</div>`;
    h+=`<div class="prog-status" role="cell"><span class="prog-chip prog-${r.status.toLowerCase()}">${r.status}</span></div>`;
    h+=`<div class="prog-when" role="cell"><span class="prog-sr">Last played</span>${escapeHtml(lastPlayedLabel(r.last))}</div></div>`;
  });
  h+=`</div>`;
  if(all.length>8)h+=`<button type="button" class="prog-more" data-progress-more="${escapeHtml(kid.id)}">${open?'Show less':'Show all'}</button>`;
  h+=`<p class="prog-foot">Numbers show the last 7 days. Solid looks at the last 14. <b>Solid</b> = 85%+ right, 10+ tries, 2+ days. <b>Practicing</b> = 10+ tries, not solid yet. <b>New</b> = fewer than 10 tries.</p>`;
  return h+`</div>`;
}
export function moveSentence(m){
  const to=tierName(m.sub,m.tier);
  const when=`on ${monthDayLabel(m.day)} (under 60% right on his last 20 tries).`;
  if(m.from)return `Moved from ${tierName(m.sub,m.from)} to ${to} practice ${when}`;
  return `Moved to ${to} practice ${when}`;
}
export function movesHTML(kid){
  const live=kid&&kid.id===profiles.activeId&&Array.isArray(st.moves)?st.moves:null;
  const list=parseMoves(live||(kid&&kid.data&&kid.data.moves));
  if(!list.length)return '';
  return list.map(m=>`<p class="parent-move">${escapeHtml(moveSentence(m))}</p>`).join('');
}
export function parentKidHTML(kid){
  const data=kid.data;
  const name=escapeHtml(kid.name);
  const face=faceForKid(kid);
  const score=scoreLine(kid);
  let h=`<div class="card" data-kid-name="${name}"><div class="parent-kid">${pkSprite(face.pi,64,face.shiny)}<div><h2>${name}</h2>`;
  if(score)h+=`<p class="parent-score">${escapeHtml(score)}</p>`;
  if(!data||!Array.isArray(data.team)||!data.team.length){
    h+=`<p class="parent-practice">${escapeHtml(practiceLine(kid))}</p></div></div></div>`;
    return h;
  }
  h+=`</div></div>`;
  const passed=[];
  enabledSubjects().forEach(sub=>{
    subjectSnap(data,sub).badges.slice().sort((a,b)=>a-b).forEach(t=>passed.push(gradeSubject(sub,t)));
  });
  // Hidden-subject badges stay out of this list. With nothing visible, skip
  // the line entirely: "Nothing passed yet" is wrong when a hidden badge exists.
  if(passed.length)h+=`<p class="parent-passed">Passed: ${escapeHtml(passed.join(', '))}</p>`;
  const again=liveRematches(data,'miss');
  if(again.length){
    h+=`<div class="parent-again"><h3>Trying these again</h3>`;
    again.forEach(r=>{h+=rematchReportLine(r);});
    h+=`</div>`;
  }
  const hinted=liveRematches(data,'help');
  if(hinted.length){
    h+=`<div class="parent-again"><h3>Right after a hint</h3><p class="parent-note">Got these right after asking for help. The game will ask them again.</p>`;
    hinted.forEach(r=>{h+=rematchReportLine(r);});
    h+=`</div>`;
  }
  return h+`</div>`;
}
export function parentIntroLine(){
  const names=profiles.kids.map(k=>String(k&&k.name||'').trim()).filter(Boolean);
  if(names.length===1)return `See what ${names[0]} is solid on and what to practice.`;
  if(names.length===2)return `See what ${names[0]} and ${names[1]} are solid on and what to practice.`;
  if(!names.length)return '';
  return `See what ${names.slice(0,-1).join(', ')}, and ${names[names.length-1]} are solid on and what to practice.`;
}
export function parentBackLabel(){
  if(viewBeforeParent==='who')return "Back to who's playing";
  if(viewBeforeParent==='pdx')return 'Back to the Pokédex';
  return 'Back to the game';
}
export function rollParentQuiz(){
  // A teen times 6, 7, 8, or 9, and only when the answer is over 100.
  // The hardest multiplication in the game is single-digit facts and times 10,
  // so a child who has reached that step still hasn't practiced this.
  let a,b,ans;
  do{
    a=13+Math.floor(Math.random()*7);
    b=6+Math.floor(Math.random()*4);
    ans=a*b;
  }while(ans<=100);
  setParentQuiz({a,b,ans});
}
export function parentPadHTML(){
  const draft=/^\d{1,3}$/.test(parentDraft)?parentDraft:'';
  let keys='';
  for(const d of ['1','2','3','4','5','6','7','8','9'])keys+=`<button type="button" class="pad-key" data-parent-digit="${d}">${d}</button>`;
  keys+=`<button type="button" class="pad-key pad-erase" data-parent-erase="1" aria-label="Erase">&#9003;</button>`;
  keys+=`<button type="button" class="pad-key" data-parent-digit="0">0</button>`;
  keys+=`<button type="button" class="pad-key" disabled aria-hidden="true" tabindex="-1" style="visibility:hidden"></button>`;
  return `<div class="pad-wrap"><div class="pad-read${draft?'':' empty'}" id="parent-read" aria-live="polite">${draft||'&#8212;'}</div><div class="numpad">${keys}</div></div>`;
}
export function wireParentPad(){
  parentEl.querySelectorAll('[data-parent-digit]').forEach(b=>b.addEventListener('click',()=>{
    const d=b.dataset.parentDigit;
    if(!/^\d$/.test(d)||parentDraft.length>=3)return;
    setParentDraft(parentDraft+d);
    const read=document.getElementById('parent-read');
    if(read){read.textContent=parentDraft;read.classList.remove('empty');}
  }));
  parentEl.querySelectorAll('[data-parent-erase]').forEach(b=>b.addEventListener('click',()=>{
    setParentDraft(parentDraft.slice(0,-1));
    const read=document.getElementById('parent-read');
    if(read){
      read.textContent=parentDraft||'—';
      read.classList.toggle('empty',!parentDraft);
    }
  }));
}
export function submitParentQuiz(){
  const raw=String(parentDraft||'');
  if(!/^\d+$/.test(raw)){setParentMsg('Tap the answer first.');renderParent();return;}
  if(Number(raw)!==parentQuiz.ans){
    setParentMsg("That doesn't open the page. Here's another one.");
    setParentDraft('');
    rollParentQuiz();
    renderParent();
    return;
  }
  setParentUnlocked(true);
  setParentMsg('');
  setParentDraft('');
  renderParent();
}
export function closeParent(){
  setParentUnlocked(false);
  setParentQuiz(null);
  setParentMsg('');
  setParentDraft('');
  const back=(viewBeforeParent==='who'||viewBeforeParent==='pdx')?viewBeforeParent:'game';
  if(back==='who')renderWho();
  else if(back==='pdx')switchView('pdx');
  else{
    setView('game');
    showGameChrome();
    render();
    if(st.phase==='gym')armGymTimer();
  }
  histDropIf('parent');
}
// Missing, blank, or anything that is not a real tier is Auto.
// The welcome line. Auto and the Kindergarten lock share one name. The
// numbered locks use the Parents button's grade with "Grade" spelled out.
export function welcomeGradeLabel(tier){
  const t=tier|0;
  if(t<=1)return 'Kindergarten';
  if(t===2)return '1st Grade';
  if(t===3)return '2nd Grade';
  if(t===4)return '3rd Grade';
  return 'Grade '+t;
}
export function welcomeLine(){
  return 'Answer questions to level up your Pok\u00e9mon and master Kindergarten Math!';
}
export function openParent(){
  if(view!=='parent')setViewBeforeParent(view);
  setParentUnlocked(false);
  setParentQuiz(null);
  setParentMsg('');
  setParentDraft('');
  if(activeKid()){captureActive();writeRoster();}
  setView('parent');
  renderParent();
  histPush('parent');
}
export function resetSettingHTML(){
  const kid=activeKid();
  if(!kid||!st.team.length)return '';
  const name=escapeHtml(kid.name);
  return `<div class="card" id="reset-setting"><div class="parent-title" style="font-size:20px">Reset this trainer</div><p class="parent-lead">Hold the button to reset ${name}. A confirm screen still asks before anything is erased.</p><button class="reset-btn" id="reset-btn" type="button"><span class="reset-fill" id="reset-fill"></span><span class="reset-lbl" id="reset-lbl"><span class="reset-long">Hold to reset this trainer</span><span class="reset-short">Hold to reset</span></span></button></div>`;
}
export function backupCardHTML(){
  return `<div class="card" id="save-backup"><div class="parent-title" style="font-size:20px">Backup and restore</div><p class="parent-lead">Download a copy of every trainer on this iPad, or put a saved copy back. Import asks before it replaces what is here now.</p><button type="button" class="who-go" id="save-export">Download a backup</button><label id="save-import">Choose a backup file<input type="file" id="save-import-file" accept="application/json,.json" hidden></label>${backupMsg?`<p class="parent-err" id="save-import-msg">${escapeHtml(backupMsg)}</p>`:''}${pendingImport?`<div id="save-import-confirm"><p class="parent-lead">Replace the trainers on this iPad with this backup?</p><button type="button" class="who-go" id="save-import-no">Keep what is here</button><button type="button" class="who-danger" id="save-import-yes">Replace with the backup</button></div>`:''}</div>`;
}
export function exportBackup(){
  if(activeKid()){captureActive();}
  let raw=null;
  try{raw=localStorage.getItem(SAVE_KEY);}catch(e){noteSaveFailure();return;}
  if(!raw){
    writeRoster();
    try{raw=localStorage.getItem(SAVE_KEY);}catch(e){noteSaveFailure();return;}
  }
  if(!raw)return;
  const blob=new Blob([raw],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='pkq-save.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
export function wireBackupCard(){
  const exp=document.getElementById('save-export');
  if(exp)exp.addEventListener('click',exportBackup);
  const file=document.getElementById('save-import-file');
  if(file)file.addEventListener('change',()=>{
    const f=file.files&&file.files[0];
    if(!f)return;
    const reader=new FileReader();
    reader.onload=()=>{
      const parsed=parseBackup(String(reader.result||''));
      if(!parsed){
        setPendingImport(null);
        setBackupMsg('That file is not a save this game can read.');
        renderParent();
        return;
      }
      setPendingImport(parsed);
      setBackupMsg('');
      renderParent();
    };
    reader.readAsText(f);
  });
  const no=document.getElementById('save-import-no');
  if(no)no.addEventListener('click',()=>{setPendingImport(null);setBackupMsg('');renderParent();});
  const yes=document.getElementById('save-import-yes');
  if(yes)yes.addEventListener('click',()=>{
    if(!pendingImport)return;
    setImportingSave(true);
    try{
      localStorage.setItem(SAVE_KEY,JSON.stringify(pendingImport));
    }catch(e){
      setImportingSave(false);
      noteSaveFailure();
      setBackupMsg('This iPad could not save the backup.');
      setPendingImport(null);
      renderParent();
      return;
    }
    setPendingImport(null);
    setBackupMsg('Backup restored.');
    location.reload();
  });
}
export function renderParent(){
  const scroller=document.getElementById('app-main');
  const scrollTop=scroller?scroller.scrollTop:0;
  const keepScroll=()=>{if(scroller)scroller.scrollTop=scrollTop;};
  shelterMute();
  setView('parent');
  gameEl.style.display='none';
  pdxEl.style.display='none';
  profilesEl.style.display='none';
  parentEl.style.display='block';
  document.getElementById('bottom-nav').style.display='none';
  document.getElementById('nav-game').classList.remove('nav-active');
  document.getElementById('nav-pdx').classList.remove('nav-active');
  const link=document.getElementById('parents-link');
  if(link)link.hidden=true;
  const wrap=document.querySelector('.wrap');
  if(wrap)wrap.classList.add('wide');
  let h=bigBackHTML('parent-back',parentBackLabel());
  h+=`<div class="hdr"><span class="app-name">Pokémon Learning Adventure</span></div>`;
  if(!parentUnlocked){
    if(!parentQuiz)rollParentQuiz();
    h+=`<div class="card" id="parent-check"><div class="parent-kicker">Grown-ups</div><div class="parent-title">Parents</div><p class="parent-lead">A grown-up question, so a child stays in the game. Tap the answer, then see how they're doing.</p><div class="parent-q" id="parent-q">What is ${parentQuiz.a} times ${parentQuiz.b}?</div>${parentPadHTML()}<button type="button" class="who-go stick" id="parent-go" style="margin-top:10px">See how they're doing</button>${parentMsg?`<p class="parent-err" id="parent-err">${escapeHtml(parentMsg)}</p>`:''}</div>`;
    parentEl.innerHTML=h;
    wireParentPad();
    document.getElementById('parent-go').addEventListener('click',submitParentQuiz);
    document.getElementById('parent-back').addEventListener('click',closeParent);
    dockMute();
    keepScroll();
    return;
  }
  const timerOn=gymTimerEnabled();
  const intro=parentIntroLine();
  h+=`<div id="parent-report">${intro?`<p class="parent-lead" id="parent-intro">${escapeHtml(intro)}</p>`:''}`;
  profiles.kids.forEach(kid=>{h+=progressCardHTML(kid);});
  h+=`<div class="card" id="timer-setting"><div class="parent-title" style="font-size:20px">Thinking time</div><p class="parent-lead">On harder Gym battles, a bar counts down while they think. It stays off unless you turn it on.</p><div class="timer-row"><span>Thinking time</span><button type="button" id="gym-timer-toggle" class="timer-toggle${timerOn?' on':''}" aria-pressed="${timerOn?'true':'false'}">${timerOn?'On':'Off'}</button></div></div>`;
  h+=resetSettingHTML();
  if(!profiles.kids.length){
    h+=`<div class="card"><p class="parent-lead">No trainers yet. A child can make one from the game.</p></div>`;
  } else {
    h+=`<div class="parent-grid">`;
    profiles.kids.forEach(kid=>{h+=parentKidHTML(kid);});
    h+=`</div>`;
  }
  h+=backupCardHTML();
  h+=`</div>`;
  parentEl.innerHTML=h;
  wireBackupCard();
  document.getElementById('parent-back').addEventListener('click',closeParent);
  const timerBtn=document.getElementById('gym-timer-toggle');
  if(timerBtn)timerBtn.addEventListener('click',()=>{setGymTimerEnabled(!gymTimerEnabled());renderParent();});
  wireReset();
  parentEl.querySelectorAll('[data-progress-more]').forEach(b=>b.addEventListener('click',()=>{
    const y=scroller?scroller.scrollTop:0;
    progressOpen[b.dataset.progressMore]=!progressOpen[b.dataset.progressMore];
    renderParent();
    const main=document.getElementById('app-main');
    if(main)main.scrollTop=y;
    const again=parentEl.querySelector('[data-progress-more="'+b.dataset.progressMore+'"]');
    if(again)again.focus({preventScroll:true});
  }));
  dockMute();
  keepScroll();
}
// save: a reload, and every Pokédex from before this screen, skips it.
// Ids of trainers whose reveal just finished and who have not tapped
// Let's go. Not saved. A second new trainer does not erase the first.
export function activePi(){const t=activeTM();return t?t.pi:0;}
export const TYPE_COLOR={Fire:'#FF5722',Water:'#1976D2',Grass:'#16A34A',Electric:'#EAB308',Normal:'#6B7280',Flying:'#0EA5E9',Bug:'#84CC16',Fairy:'#EC4899',Poison:'#9C27B0',Fighting:'#D32F2F',Ground:'#795548',Steel:'#607D8B',Psychic:'#E91E63',Dark:'#424242',Ghost:'#512DA8',Rock:'#A16207',Dragon:'#6D28D9',Ice:'#0891B2'};
export const TYPE_CLASS={Fire:'fire-type',Water:'water-type',Grass:'grass-type',Electric:'electric-type',Normal:'normal-type',Flying:'flying-type',Bug:'bug-type',Fairy:'fairy-type',Poison:'normal-type',Fighting:'normal-type',Ground:'normal-type',Steel:'normal-type',Psychic:'normal-type',Dark:'normal-type',Ghost:'normal-type',Rock:'normal-type',Dragon:'normal-type',Ice:'water-type'};
export const TYPE_OPT_CLASS={Fire:'fire-opt',Water:'water-opt',Grass:'grass-opt'};
export const TYPE_EMOJI={Fire:'&#128293;',Water:'&#128167;',Grass:'&#127807;',Electric:'&#9889;',Normal:'&#11088;',Flying:'&#128038;',Bug:'&#128027;',Fairy:'&#10024;',Poison:'&#128156;',Fighting:'&#128170;',Ground:'&#127759;',Steel:'&#9881;',Psychic:'&#128302;',Dark:'&#127769;',Ghost:'&#128123;',Rock:'&#129704;',Dragon:'&#128009;',Ice:'&#10052;'};
export function typeArr(t){return Array.isArray(t)?t:[t];}
export function typeLabel(t){return typeArr(t).join('/');}
export function typeClass(t){return TYPE_CLASS[typeArr(t)[0]]||'normal-type';}
export function typeEmoji(t){return typeArr(t).map(tp=>TYPE_EMOJI[tp]||'&#11088;').join('');}
export function typeOptClass(t){return TYPE_OPT_CLASS[typeArr(t)[0]]||'grass-opt';}
export function typeBadgesInline(t){return typeArr(t).map(tp=>`<span style="color:${TYPE_COLOR[tp]||'#6B7280'}">${tp}</span>`).join('<span style="color:#D1D5DB"> / </span>');}
export function numpadHTML(q,resolved,arming,armLeft){
  if(resolved){
    const mark='<span class="ans-mark" aria-hidden="true">✓</span> ';
    return `<div class="pad-wrap" data-typed="1"><div class="pad-read ok" id="pad-read">${mark}${q.answers[q.correctIndex]}</div></div>`;
  }
  const draft=/^\d+$/.test(st.draft||'')?st.draft:'';
  const showX=!resolved&&st.tries>0&&!st.cor;
  const attrs=arming?` class="numpad arming" style="--arm:${armLeft}ms"`:' class="numpad"';
  let keys='';
  for(const d of ['1','2','3','4','5','6','7','8','9'])keys+=`<button type="button" class="pad-key" data-digit="${d}">${d}</button>`;
  keys+=`<button type="button" class="pad-key pad-erase" data-pad="erase" aria-label="Erase">&#9003;</button>`;
  keys+=`<button type="button" class="pad-key" data-digit="0">0</button>`;
  keys+=`<button type="button" class="pad-key pad-check" data-pad="check">Check</button>`;
  const shown=draft||(/^\d+$/.test(st.missDraft||'')?st.missDraft:'');
  const body=showX?`<span class="ans-mark" aria-hidden="true">✗</span>${shown?` ${shown}`:''}`:(draft||'&#8212;');
  const cls=`pad-read${showX?' bad':(draft?'':' empty')}`;
  return `<div class="pad-wrap" data-typed="1"><div class="${cls}" id="pad-read">${body}</div><div class="pad-note" id="pad-note" hidden></div><div${attrs}>${keys}</div></div>`;
}
// This sentence is the one announcement. It stays until the next answer:
// the question that follows would otherwise clear the region while it is
// still being spoken. The on-screen label is not a live region, so the
// sentence is not spoken twice.
export function speakCatch(pkIdx,shiny){
  const got=`Gotcha! ${shiny?'SHINY ':''}${PKM[pkIdx].n} was caught!`;
  setCatchSpoken(`${got} ${thatsTeamLine(st.team.length)}`);
  setCatchSpokenQ(st.q);
  syncAnswerLive();
}
export function answerLiveText(){
  if(catchSpoken){
    if(st.q===catchSpokenQ||!st.tries)return catchSpoken;
    setCatchSpoken('');
    setCatchSpokenQ(null);
  }
  if(!st.q||!st.tries)return '';
  if(st.wildEscape){
    const ans=st.q.answers[st.q.correctIndex];
    return `✗ Not quite. It got away! The answer was ${ans}`;
  }
  const ok=!!st.cor;
  // The try number changes on every miss. The same "Not quite" twice in a
  // row would not be spoken again, because this one region only announces
  // when its text actually changes.
  if(!ok)return `✗ Not quite (try ${st.tries})`;
  let text='✓ Correct!';
  if(st.lastXp>0)text+=` +${st.lastXp} XP`;
  return text;
}
export function syncAnswerLive(){
  const live=document.getElementById('answer-live');
  if(!live)return;
  const next=answerLiveText();
  if(live.textContent!==next)live.textContent=next;
}
export function verdictHTML(){
  if(!st.tries)return '';
  const ok=!!st.cor;
  const xp=ok&&st.lastXp>0?` <span class="xp-earn">+${st.lastXp} XP</span>`:'';
  return `<div class="verdict ${ok?'ok':'no'}" aria-hidden="true"><span class="verdict-mark" aria-hidden="true">${ok?'✓':'✗'}</span> ${ok?'Correct!':'Not quite'}${xp}</div>`;
}
export function prizeHTML(){
  if(!st.tries)return '';
  const parts=[];
  if(st.streakMsg)parts.push(st.streakMsg);
  if(st.rematchMsg)parts.push(st.rematchMsg);
  if(!parts.length)return '';
  return `<div class="prize-line">${parts.join(' · ')}</div>`;
}
// A trainer battle every TRAINER_EVERY answers in regular play. The count
// moves on right answers to regular and wild questions, not warm-ups, and
// the battle starts at the next question, never in the middle of one.
export function noteBattleCount(ok){
  if(!ok)return;
  if(st.phase!=='play'&&st.phase!=='wild')return;
  if(st.q&&st.q.warmup)return;
  if(st.battleOwed)return;
  st.sinceBattle=(st.sinceBattle|0)+1;
  if(st.sinceBattle>=TRAINER_EVERY){
    st.sinceBattle=0;
    st.battleOwed=true;
  }
}
// Not during a warm-up: he is already struggling, so the battle waits.
export function battleReady(){
  return !!st.battleOwed&&st.phase==='play'&&!st.warmup&&!st.pendingEvo&&!!activeTM();
}
export function beginTrainerBattle(){
  const list=routeTrainers();
  const t=list[(st.trainerNext|0)%list.length];
  st.trainerNext=((st.trainerNext|0)+1)%list.length;
  st.battleOwed=false;
  st.trainer={
    id:t.id,hits:0,qn:0,gained:0,over:null,intro:true,miss:false,
    showHit:false,prize:false,level:wildLevel(),q:null,results:[],
  };
  st.phase='trainer';
  st.wild=null;
  st.wildEscape=false;
  st.q=null;
  st.armAt=0;
}
export function workedAnswerLine(q){
  if(!q)return 'Good try!';
  const ans=q.answers[q.correctIndex];
  const stem=q.tmpl&&q.tmpl.raw?String(q.tmpl.raw[0]):String(q.question||'');
  let m;
  if((m=stem.match(/^What is (\d+) \+ (\d+)\?$/)))return `Good try! ${m[1]} + ${m[2]} = ${ans}.`;
  if((m=stem.match(/^What is (\d+) - (\d+)\?$/)))return `Good try! ${m[1]} - ${m[2]} = ${ans}.`;
  if((m=stem.match(/^What is (\d+) x (\d+)\?$/)))return `Good try! ${m[1]} x ${m[2]} = ${ans}.`;
  if((m=stem.match(/^What is (\d+) divided by (\d+)\?$/)))return `Good try! ${m[1]} ÷ ${m[2]} = ${ans}.`;
  return `Good try! The answer is ${ans}.`;
}
export function dealTrainerQuestion(){
  const b=st.trainer;
  if(!b||b.over)return;
  b.intro=false;
  b.miss=false;
  b.qn=(b.qn|0)+1;
  st.phase='trainer';
  st.served++;
  const q=pickDealtQuestion(PKM[activePi()].n);
  if(q)q.back=false;
  rememberSeen(q);
  st.q=q;
  st.sel=null;st.cor=false;st.anim='';st.helped=false;
  st.tries=0;st.wrong=[];st.lastXp=0;st.draft='';st.missDraft='';
  st.armAt=Date.now()+PAUSE.first;
}
export function finishTrainer(outcome){
  const b=st.trainer;
  if(!b||b.over)return;
  b.over=outcome==='win'?'win':'lose';
  b.intro=false;
  b.miss=false;
  b.showHit=false;
  if(b.over==='win'&&!b.prize){
    b.prize=true;
    const tm=activeTM();
    if(tm){tm.xp+=TRAINER_PRIZE;applyLevelUps();}
    st.trainerWins=(st.trainerWins|0)+1;
  }
  st.armAt=Date.now()+END_TAP_PAUSE;
}
export function resolveTrainerAnswer(ok){
  const b=st.trainer;
  if(!b||b.over)return;
  if(!Array.isArray(b.results))b.results=[];
  b.results.push(ok?'hit':'miss');
  if(ok){
    b.hits=(b.hits|0)+1;
    b.gained=(b.gained|0)+Math.max(0,st.lastXp|0);
    b.showHit=true;
    b.miss=false;
  }else{
    b.miss=true;
    b.showHit=false;
  }
  if(b.hits>=TRAINER_HITS){finishTrainer('win');return;}
  if(b.miss)return;
  if((b.qn|0)>=TRAINER_Q){finishTrainer('lose');return;}
  dealTrainerQuestion();
}
export function advanceTrainer(){
  const b=st.trainer;
  if(!b||b.over||!b.miss)return;
  b.miss=false;
  if((b.qn|0)>=TRAINER_Q){finishTrainer('lose');return;}
  dealTrainerQuestion();
}
export function leaveTrainer(){
  if(Date.now()<(st.armAt||0))return;
  if(!st.trainer||!st.trainer.over)return;
  st.trainer=null;
  st.q=null;
  st.phase='play';
  if(st.pendingEvo){processEvolution();return;}
  save();
  loadQuestion();
}
export function startTrainerQuestions(){
  if(!st.trainer||!st.trainer.intro||st.trainer.over)return;
  st.trainer.showHit=false;
  dealTrainerQuestion();
  save();
  render();
}
export function trainerDotsHTML(){
  const results=st.trainer&&st.trainer.results||[];
  let s='<span class="trainer-dots" aria-hidden="true">';
  for(let i=0;i<TRAINER_Q;i++){
    const mark=results[i]==='hit'?'hit':results[i]==='miss'?'miss':'open';
    s+=`<span class="trainer-dot" data-mark="${mark}"></span>`;
  }
  return s+'</span>';
}
export function trainerHTML(){
  const b=st.trainer;
  const t=trainerById(b.id)||routeTrainers()[0];
  const me=activeTM();
  const meName=PKM[activePi()].n;
  if(b.intro){
    return `<div class="card trainer-card" id="trainer-card"><div class="trainer-pill">Trainer Battle</div><h2 class="trainer-title" id="trainer-title">${escapeHtml(t.name)} wants to battle!</h2><div class="trainer-versus"><div class="trainer-slide trainer-slide-foe">${pkImg(t.dex,150)}</div><div class="trainer-slide trainer-slide-me trainer-partner">${me?pkSprite(me.pi,84,!!me.shiny):''}<div class="trainer-partner-name">${escapeHtml(meName)}</div></div></div><p class="trainer-line">${escapeHtml(t.kid)} sends out ${escapeHtml(t.mon)}!</p><p class="trainer-line">Get 2 hits to win.</p><button type="button" class="trainer-go" id="trainer-go">Battle!</button></div>`;
  }
  if(b.over){
    const win=b.over==='win';
    const hits=b.hits|0;
    const xp=win?TRAINER_PRIZE:(b.gained|0);
    const title=win?`You beat ${t.name}!`:`${t.mon} ran back to ${t.kid}.`;
    const sub=win?`${t.mon} is all tired out. Great math!`:hits>0?`Nice try! You got ${hits} hit${hits===1?'':'s'}.`:'Nice try!';
    const extra=win?'':'<p class="trainer-line">Every try makes you stronger.</p>';
    const xpLine=win||xp>0?`<p class="trainer-xp" id="trainer-xp">+${xp} XP</p>`:'';
    const foe=win?' trainer-foe fainted':' trainer-foe';
    return `<div class="card trainer-card trainer-result" id="trainer-result"><div class="trainer-pill">Trainer Battle</div><div class="${foe.trim()}">${pkImg(t.dex,150)}</div><h2 class="trainer-title">${escapeHtml(title)}</h2><p class="trainer-line">${escapeHtml(sub)}</p>${extra}${xpLine}<button type="button" class="trainer-go" id="trainer-map">Keep going</button></div>`;
  }
  const hp=Math.max(0,TRAINER_HITS-(b.hits|0));
  const pct=Math.round(hp/TRAINER_HITS*100);
  const tone=hp<=1?' amber':'';
  const hit=b.showHit?'<span class="trainer-hit-tag" id="trainer-hit">Hit!</span>':'';
  const foeCls='trainer-foe'+(b.showHit?' hit':'');
  return `<div class="card trainer-card" id="trainer-card"><div class="trainer-top"><span class="trainer-pill">Trainer Battle</span><span class="trainer-name">${escapeHtml(t.name)}</span></div><div class="trainer-stage"><div class="${foeCls}">${pkImg(t.dex,150)}</div><div class="trainer-foe-meta"><div class="trainer-mon" id="trainer-mon">${escapeHtml(t.kid)}'s ${escapeHtml(t.mon)}</div><div class="hp-track" id="trainer-hp" data-hp="${hp}"><div class="hp-fill${tone}" style="width:${pct}%"></div></div></div><div class="trainer-partner">${me?pkSprite(me.pi,84,!!me.shiny):''}<span class="trainer-partner-name">${escapeHtml(meName)}</span>${hit}</div></div><div class="trainer-progress"><span id="trainer-q">Question ${b.qn|0} of ${TRAINER_Q}</span>${trainerDotsHTML()}</div></div>`;
}
export function qCardHTML(resultMsg,btnLabel){
  if(!st.q)return'';
  const q=st.q;
  // Resolved means there is nothing left to do but move on: he solved it, or the
  // encounter ended under him. Until then the un-ruled-out answers stay live so
  // he can try again on the same question.
  const trainerMiss=st.phase==='trainer'&&st.trainer&&st.trainer.miss;
  const resolved=st.cor||st.wildEscape||trainerMiss;
  // Driven off the time actually left, so a re-render part-way through the wait
  // (a subject change, a team switch) doesn't restart the fade from full.
  const armLeft=Math.max(0,st.armAt-Date.now());
  const arming=!resolved&&armLeft>0;
  const gridAttrs=arming?` class="ans-grid arming" style="--arm:${armLeft}ms"`:` class="ans-grid"`;
  // Pops only when the streak just grew, so the eye is drawn to it climbing
  // rather than to a number that's merely sitting there.
  const grew=st.cor&&st.tries===1;
  const maxed=st.streak>=XP_STREAK_CAP;
  // One tag at most, and only once a run is long enough to notice. Best, shiny
  // odds, rematch, and the subject name stay off this card. A rematch still pays.
  const warming=!!q.warmup&&st.phase!=='trainer';
  const streakPill=!warming&&st.streak>=3
    ?`<span class="streak-pill${maxed?' maxed':''}${grew?' bump':''}">&#128293; ${st.streak} in a row</span>`
    :'';
  const warmTag=warming?'<span class="warmup-tag">Warm-up</span>':'';
  const head=streakPill||warmTag?`<div class="q-head">${streakPill||warmTag}</div>`:'';
  const partner=PKM[activePi()].n;
  // The hello is only the first warm-up question. The tag stays for all three.
  const say=warming&&st.warmup&&(st.warmup.at|0)===0
    ?`<div class="warmup-say"><strong>${partner} says:</strong> Let's do a quick warm-up!</div>`:'';
  const back=q.back&&st.phase!=='trainer'?`<div class="warmup-back">${partner} says: Back to it!</div>`:'';
  let h=`<div class="card qcard">${head}${say}${back}<div class="qtext">${q.question}</div>`;
  if(gymTimerApplies()){
    h+=`<div class="gym-time" id="gym-time"><span class="gym-time-lbl">Thinking time</span><span class="gym-time-track"><span class="gym-time-fill" id="gym-time-fill"></span></span></div>`;
  }
  // The picture rides along only while the text hint is actually up: asked for
  // before answering, or shown after a miss. A solved question and a Pokemon
  // that already fled don't carry one.
  const hintUp=(!resolved&&st.tries===0&&st.helped)||(st.tries>0&&!st.cor&&!st.wildEscape);
  // A Gym badge has to be earned without the picture. The text hint still shows.
  const visual=hintUp&&st.phase!=='gym'?visualHintHTML(q):'';
  // Before the first answer only: after a miss the hint is already on screen. His
  // own Pokemon is the one asked, even mid-encounter -- the wild one isn't his to ask.
  let helpHTML='';
  if(!resolved&&st.tries===0){
    const helper=PKM[activePi()].n;
    if(st.helped){
      // Says outright that the streak is safe, because fear of losing it is the
      // entire reason he was skipping -- the box has to answer that fear, not
      // just carry the hint.
      const keep=st.streak>1?`Get it right and your &#128293; ${st.streak} streak stays!`:'Take your time &#8212; you can do it!';
      helpHTML=`<div class="help-box"><div class="help-say"><strong>${helper} says:</strong> ${q.hint}</div>${visual}<div class="help-keep">${keep}</div></div>`;
    } else {
      helpHTML=`<button class="help-btn" id="help-btn">&#128161; Ask ${helper} for help</button>`;
    }
  }
  if(isTypedQuestion(q)){
    h+=numpadHTML(q,resolved,arming,armLeft);
  }else{
    h+=`<div${gridAttrs}>`;
    q.answers.forEach((a,i)=>{
      let c='ans-btn';
      let mark='';
      const ruled=st.wrong.includes(i);
      if(ruled){c+=' wrg';mark='<span class="ans-mark" aria-hidden="true">✗</span>';}
      else if(resolved&&i===q.correctIndex){c+=' cor';mark='<span class="ans-mark" aria-hidden="true">✓</span>';}
      h+=`<button class="${c}"${resolved||ruled?' disabled':''} data-i="${i}">${mark}${a}</button>`;
    });
    h+=`</div>`;
  }
  if(helpHTML)h+=helpHTML;
  if(trainerMiss){
    h+=`<p id="trainer-worked" class="trainer-worked">${escapeHtml(workedAnswerLine(q))}</p>`;
    h+=`<p id="trainer-praise" class="trainer-praise">You kept trying. That's how trainers get strong!</p>`;
    if(visual)h+=visual;
    h+=`<button type="button" class="trainer-go" id="trainer-next">Next</button>`;
  } else if(st.tries>0){
    h+=verdictHTML();
    h+=prizeHTML();
    if(resultMsg)h+=`<div class="${st.phase==='gym'?'gym-hint':'result-msg'}">${resultMsg}</div>`;
    if(visual)h+=visual;
    if(resolved&&btnLabel)h+=`<button class="nxt-btn" id="nxt">${btnLabel}</button>`;
  }
  return h+`</div>`;
}
export function nameAskHTML(){
  const kid=activeKid();
  if(!kid||!kid.askName)return '';
  return `<div class="name-line" id="name-ask"><label class="name-line-lbl" for="name-ask-input">What's your name?</label><input id="name-ask-input" class="who-field" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Your name"><button type="button" class="name-line-go" id="name-ask-save">This is me</button><p class="parent-err" id="name-ask-err" hidden></p></div>`;
}
export function saveAskedName(){
  const kid=activeKid();
  const input=document.getElementById('name-ask-input');
  if(!kid||!input)return;
  const name=String(input.value||'').trim();
  if(!name)return;
  const msg=profileNameMessage(name,kid.id);
  const err=document.getElementById('name-ask-err');
  if(msg){if(err){err.hidden=false;err.textContent=msg;}return;}
  kid.name=cleanName(name);
  kid.askName=false;
  writeRoster();
  render();
}
export function wireNameAsk(root){
  const nameSave=root.querySelector('#name-ask-save');
  if(nameSave)nameSave.addEventListener('click',saveAskedName);
  const nameIn=root.querySelector('#name-ask-input');
  if(nameIn)nameIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();saveAskedName();}});
}

// The sound button is one element for the whole app. Pages replace their
// HTML, so it has to step out first or that replacement would delete it.
export function shelterMute(){
  const mute=document.getElementById('mute-btn');
  const park=document.querySelector('.wrap');
  if(!mute||!park||mute.parentElement===park)return;
  park.insertBefore(mute,park.firstChild);
}
// Park it in the header row. On the short Parents gate the header is hidden
// so the pad can fit, and the button sits beside Back instead of on top of it.
export function dockMute(){
  const mute=document.getElementById('mute-btn');
  if(!mute)return;
  const page=[gameEl,pdxEl,profilesEl,parentEl].find(el=>el&&getComputedStyle(el).display!=='none');
  if(!page){shelterMute();return;}
  const hdr=[...page.querySelectorAll('.hdr')].find(el=>{
    if(getComputedStyle(el).display==='none')return false;
    const r=el.getBoundingClientRect();
    return r.width>0&&r.height>0;
  });
  if(hdr){
    let slot=hdr.querySelector('.hdr-right');
    if(!slot){
      slot=document.createElement('span');
      slot.className='hdr-right';
      hdr.appendChild(slot);
    }
    if(mute.parentElement!==slot)slot.appendChild(mute);
    return;
  }
  const back=page.querySelector('.big-back');
  if(back){
    let row=back.parentElement&&back.parentElement.classList.contains('back-row')?back.parentElement:null;
    if(!row){
      row=document.createElement('div');
      row.className='back-row';
      back.replaceWith(row);
      row.appendChild(back);
    }
    if(mute.parentElement!==row)row.appendChild(mute);
    return;
  }
  shelterMute();
}
export let render = function render(){
  shelterMute();
  syncAnswerLive();
  if(unreadableActive&&view==='game'&&!addingTrainer&&activeKid()){renderRecover();return;}
  if(view==='who'){renderWho();return;}
  if(view==='parent'){renderParent();return;}
  // A Pokédex visit must not be kicked back to the game just because a timer
  // repainted the question underneath it.
  if(view!=='pdx')showGameChrome();
  if(st.phase==='subject'&&!multiSubject()){
    st.phase=st.subjectReturn||(st.team.length?'play':'starter');
    st.subjectReturn=null;
    if((st.phase==='play'||st.phase==='wild')&&!st.q){loadQuestion();return;}
  }
  const showSubj=multiSubject()&&(st.phase==='play'||st.phase==='wild');
  const gradePill=gradePillHTML();
  // The streak lives beside the subject pill on the question card now, not here.
  const hdrRight=showSubj
    ?`<button class="subj-btn" id="subj-btn">${SUBJ_ICON[st.subject]} ${subjShort(st.subject)}<span class="subj-btn-car">&#9662;</span></button>`
    :'';
  const hdr=`<div class="hdr hdr-tight">${whoButtonHTML('who-btn')}<span class="hdr-right">${gradePill}${hdrRight}</span></div>`;
  let h=hdr;


  if(st.phase==='starter'){
    if(addingTrainer){
      h=`<div class="hdr hdr-tight"><button type="button" class="big-back" id="starter-back">&#8592; Back</button><span class="hdr-right"><span class="new-trainer-pill">New trainer</span></span></div>`;
    }
    h+=`<div class="starter-card"><div style="font-size:22px;font-weight:700;color:#1A1A2E;margin-bottom:3px;text-align:center">Choose your starter!</div><div style="font-size:16px;color:#374151;margin-bottom:14px;text-align:center">Pick your partner for this learning adventure</div>`;
    // Sits above the list so it's reachable without scrolling past every generation.
    h+=`<button class="starter-random" id="pick-random">&#127922; Surprise me!</button>`;
    GENS.forEach((genLines,gi)=>{
      h+=`<div class="gen-section"><div class="gen-label">Gen ${GEN_ROMAN[gi]} &mdash; ${GEN_NAMES[gi]}</div><div class="starter-row">`;
      genLines.forEach(li=>{
        const pk=PKM[LINES[li][0]];
        h+=`<button class="starter-opt ${typeOptClass(pk.type)}" id="pick-${li}">${pk.svg(64)}<div class="starter-opt-name">${pk.n}</div><span class="starter-opt-type ${typeClass(pk.type)}"><span class="type-emoji">${typeEmoji(pk.type)}</span> ${typeLabel(pk.type)}</span></button>`;
      });
      h+=`</div></div>`;
    });
    h+=`</div>`;
    gameEl.innerHTML=h;
    GENS.forEach(genLines=>{genLines.forEach(li=>{document.getElementById(`pick-${li}`).addEventListener('click',()=>choosePickedStarter(li));});});
    const pr=document.getElementById('pick-random');if(pr)pr.addEventListener('click',pickRandomStarter);
    if(addingTrainer){
      document.getElementById('bottom-nav').style.display='none';
      const sb=document.getElementById('starter-back');
      if(sb)sb.addEventListener('click',backFromNewStarter);
    } else {
      const whoEarly=gameEl.querySelector('#who-btn');if(whoEarly)whoEarly.addEventListener('click',openProfiles);
      wireNameAsk(gameEl);
    }
    dockMute();
    return;
  }

  if(st.phase==='subject'){
    h+=`<div class="starter-card"><div class="subj-ask">What do you want to practice?</div><div class="subj-ask-sub">${st.q&&!st.cor&&!st.wildEscape?'Starts after this question':'You can change this any time'}</div><div class="subj-choice-grid">`;
    subjectChoices().forEach(s=>{
      h+=`<button class="subj-opt ${SUBJ_OPT_CLS[s]}${s===st.subject?' sel':''}" data-subj="${s}"><span class="subj-opt-ico">${SUBJ_ICON[s]}</span><span class="subj-opt-name">${subjTitle(s)}</span><span class="subj-opt-sub">${SUBJ_BLURB[s]}</span></button>`;
    });
    h+=`</div></div>`;
  }

  if(st.phase==='switch'){
    h+=`<div class="starter-card">`+
       `<button class="switch-back" id="switch-cancel">&#8592; Never mind</button>`+
       `<div id="switch-title" style="font-size:22px;font-weight:700;color:#1A1A2E;margin-bottom:3px;text-align:center">${yourTeamLine(st.team.length)}</div>`+
       `<div style="font-size:16px;color:#374151;margin-bottom:16px;text-align:center">Tap one to bring it out</div>`+
       `<div class="switch-grid">`;
    // Team order, which is the order he caught them, and deliberately not sorted
    // by level: a grid that reorders itself every time a Pokemon levels up means
    // he can never learn where his favourite lives.
    st.team.forEach((mem,i)=>{
      const mp=PKM[mem.pi];
      const cur=i===st.activeIdx;
      h+=`<button class="switch-opt${cur?' current':''}${mem.shiny?' shiny':''}" data-switch-idx="${i}">`+
         `${cur?'<span class="switch-opt-out">OUT NOW</span>':''}`+
         `${mem.shiny?`<span class="switch-opt-star">${SHINY_STAR}</span>`:''}`+
         `${pkSprite(mem.pi,56,mem.shiny)}`+
         `<div class="switch-opt-name">${mem.shiny?'Shiny ':''}${mp.n}</div>`+
         `<div class="switch-opt-lvl">Lv ${mem.level}</div></button>`;
    });
    h+=`</div></div>`;
  }

  if(st.phase==='trainer'&&st.trainer){
    h+=trainerHTML();
    if(!st.trainer.intro&&!st.trainer.over)h+=qCardHTML('','Next');
  }

  if(st.phase==='play'){
    const tm=activeTM();
    const p=PKM[tm.pi];
    const xpMx=xpToNext(tm.level);
    const pct=Math.min(100,Math.round(tm.xp/xpMx*100));
    // Same rule as the Pokédex Switch button (canOfferSwitch): two or more
    // Pokémon, no evolution waiting, and a practice question. The strip is the
    // button then. Otherwise it is just the picture and the name.
    const offerSwitch=canOfferSwitch();
    const switchLabel='Switch Pokémon';
    const strip=`<div class="psvg ${st.anim}">${offerSwitch?'<span class="switch-mark" aria-hidden="true">&#128260;</span>':''}${pkSprite(tm.pi,96,tm.shiny)}</div><div class="mon-meta"><div class="pname">${p.n}${tm.shiny?` <span class="shiny-badge">${SHINY_STAR} Shiny</span>`:''} <span class="lvl-badge${st.lvlUpMsg?' lvl-up':''}">Lv ${tm.level}</span></div><div class="xp-track" aria-hidden="true"><div class="xp-fill" style="width:${pct}%"></div></div></div>`;
    h+=offerSwitch
      ?`<button type="button" class="card pcard mon-strip" id="mon-switch" aria-label="${switchLabel}">${strip}</button>`
      :`<div class="card pcard mon-strip">${strip}</div>`;
    // No level-up bar here: the Lv pill on the card above is lit instead, and the
    // Pokemon's name is already sitting beside it, so the bar's sentence said nothing
    // the card wasn't. st.lvlUpMsg survives as the flag for that -- the wild phase
    // still needs its text.
    // Nothing under the answers when he gets it right. The XP badge moved up onto the
    // bar it actually fills, and everything else the message said was already being
    // said louder: the button goes green, the Pokemon bounces, the bar grows.
    //
    // A wrong answer still gets one, because that branch is not encouragement -- it is
    // the hint, and it is the only thing standing between him and the same question
    // he just missed.
    const rm=st.cor?'':(st.q?.hint||'Good try!');
    const willEvolve=!!st.pendingEvo;
    const invite=gymInviteHTML();
    const btn=invite?'':(willEvolve?`What's happening to ${p.n}?! &#8594;`:'Next Question &#8594;');
    h+=qCardHTML(rm,btn);
    h+=invite;
  }

  if(st.phase==='wild'&&st.wild){
    const wild=PKM[st.wild.pi];
    const cs=st.wild.correctStreak;
    const misses=st.wild.misses||0;
    const totalBalls=CATCH_MISSES_ALLOWED+1;
    const pips='<div class="catch-pips">'+[0,1,2].map(i=>`<div class="catch-pip${i<cs?' filled':''}"></div>`).join('')+'</div>';
    // Progress is no longer "in a row" — a miss costs a ball but keeps the count.
    // spent balls drop off the right, so the ones still in hand stay left-aligned
    const balls='<div class="catch-balls"><span class="catch-balls-lbl">Pok&eacute; Balls</span>'+
      Array.from({length:totalBalls},(_,i)=>`<div class="miss-ball${i>=totalBalls-misses?' used':''}"></div>`).join('')+'</div>';
    const escaped=st.wildEscape;
    const caught=cs>=CATCH_STREAK_NEEDED;
    // Running away is offered only when no wrong answer is pending. A wrong answer
    // costs a ball, and fleeing past it would dodge that. Before he has committed an
    // answer he's free to go -- fleeWild carries the open question back with him, so
    // running is a way out of the encounter, never out of the question.
    const canFlee=!escaped&&!caught&&(st.tries===0||st.cor);
    const flee=canFlee?`<button class="flee-btn" id="flee">Run away</button>`:'';
    const wsh=!!st.wild.shiny;
    const greatLine=st.wild.great?'<div class="great-note">Your Great Ball is helping!</div>':'';
    h+=`<div class="wild-card${wsh?' shiny':''}"><div class="wild-badge">${wsh?`${SHINY_STAR} Shiny Encounter! ${SHINY_STAR}`:'&#9889; Wild Encounter'}</div><div class="wild-name">A wild ${wsh?`<strong class="shiny-name">shiny ${wild.n}</strong>`:`<strong>${wild.n}</strong>`} appeared! <span class="lvl-badge">Lv ${st.wild.level}</span></div><div class="psvg ${st.anim}">${pkSprite(st.wild.pi,140,wsh)}</div><div class="catch-counter">Answer ${CATCH_STREAK_NEEDED} to catch it! (${cs}/${CATCH_STREAK_NEEDED})</div>${pips}${balls}${greatLine}${flee}</div>`;
    // Both toasts stay HERE, even though the play phase dropped its level-up bar for a
    // lit pill. There is no pill to light: the whole active Pokemon card is behind the
    // wild card, and the "Lv 8" on screen belongs to the WILD Pokemon -- lighting that
    // would say the thing he is trying to catch just levelled up. A milestone bonus is
    // paid during an encounter and can level him up, so without this toast the level
    // would happen and loadQuestion() would clear the message before he ever saw it.
    if(st.lvlUpMsg)h+=`<div class="lvl-up-toast">&#11088; ${st.lvlUpMsg}</div>`;
    // Same rule as the play phase: nothing under the answers when he gets it right.
    // A filled pip, a green button and the Pokemon flinching already say it, and the
    // box was pushing the button he actually needs down the screen.
    //
    // The catch message went with it rather than being kept as a special case. It
    // announced "Gotcha!" BEFORE the button that performs the catch and the animation
    // that shows it -- the news arriving a beat ahead of the event.
    //
    // Escaping keeps its message. It reads red, because it only happens off a wrong
    // answer, and it is the only thing that tells him the Pokemon is gone.
    const gotAway=st.q?st.q.answers[st.q.correctIndex]:'';
    const rm=escaped?`It got away! The answer was ${gotAway}`
      :st.cor?'':`${wild.n} broke free! ${st.q?.hint||'Try again!'}`;
    // Only rendered once resolved, so there's no unsolved branch to label.
    const btn=escaped?'Continue &#8594;':caught?'Catch it! &#8594;':'Next Question &#8594;';
    h+=qCardHTML(rm,btn);
  }

  if(st.phase==='gym'&&st.gym){
    const g=st.gym;
    const leader=gymLeaderName(g);
    const pi=piByName(leader);
    h+=`<div class="card gym-card"><div class="gym-role">Gym Leader</div><div class="gym-name">${leader}</div><div class="psvg">${pkSprite(pi,120,false)}</div>${heartsHTML(g.lead,GYM_LEAD_HP,'lead')}</div>`;
    const me=activeTM();
    const meName=me?PKM[me.pi].n:'You';
    h+=`<div class="you-row gym-you">${me?pkSprite(me.pi,48,!!me.shiny):''}<span class="gym-you-name">${escapeHtml(meName)}</span>${heartsHTML(g.kid,GYM_KID_HP,'you')}</div>`;
    if(g.over==='lose'){
      const hint=st.q&&st.q.hint?`<div class="gym-hint">${st.q.hint}</div>`:'';
      h+=`<div class="card gym-end"><div class="gym-end-scroll"><p>Brave try. Practice a little more, then try the Gym again. A new leader will be waiting.</p>${hint}</div><button class="gym-go" id="gym-back">Back to practice</button></div>`;
    } else if(g.over==='safe'){
      // Help on the later questions does not undo hits that already landed.
      // Saying nobody was touched makes a one-heart leader feel like a glitch.
      const safeMsg=g.lead<GYM_LEAD_HP
        ?`You landed some hits. The leader still has ${g.lead===1?'a heart':'hearts'} left, so the badge waits. Try the battle again and finish it on your own.`
        :`Everybody still has hearts, so this is not a loss. Help keeps your hearts safe, and it doesn't hit the leader. Try the next one on your own.`;
      h+=`<div class="card gym-end"><div class="gym-end-scroll"><p>${safeMsg}</p></div><button class="gym-go" id="gym-back">Back to practice</button></div>`;
    } else {
      const rm=st.cor
        ?(st.helped?"Help keeps your hearts safe, and it doesn't hit the leader. Try the next one on your own.":'')
        :((st.q&&st.q.hint)||'You can do it!');
      h+=qCardHTML(rm, 'Next &#8594;');
      if(st.cor&&g.confirmEnd){
        h+=`<div class="gym-confirm"><p>End this Gym battle? You can try again after a little more practice.</p><div class="gym-confirm-row"><button class="gym-end-btn" id="gym-forfeit-yes" type="button">End the battle</button><button class="gym-later" id="gym-forfeit-no" type="button">Keep going</button></div></div>`;
      } else if(st.cor){
        h+=`<button class="gym-end-link" id="gym-forfeit" type="button">End the battle</button>`;
      }
    }
  }

  if(st.phase==='award'&&st.award){
    const a=st.award;
    const leader=knownLeader(a.leader);
    let prizeBit='';
    if(a.again){
      prizeBit=`<div class="award-prize">You already got the prize for this badge.</div>`;
    } else {
      const partnerPi=a.partner?NUM_TO_PI[a.partner.num]:-1;
      const partnerBit=partnerPi>=0
        ?`<div class="psvg award-pop">${pkSprite(partnerPi,140,a.partner.shiny)}</div><div class="award-prize">${a.partner.shiny?'A shiny ':''}${PKM[partnerPi].n} joined your team!</div>`
        :`<div class="award-prize">${leader} cheered — you already have a partner like that, so here is an extra Rare Candy.</div>`;
      prizeBit=`${partnerBit}<div class="award-prize">+${a.xp} XP · Rare Candy ×${a.candy} · Great Ball ×${a.great}</div>`;
    }
    const grew=a.grew?`<div class="award-prize">${PKM[activePi()].n} grew stronger!</div>`:'';
    // A grade lock still celebrates the badge. It does not pretend the next
    // tier opened, because the questions stay where the parent set them.
    const held=a.sub==='math'&&mathLock()&&st.stats.math.level===a.tier;
    const top=a.tier>=maxLevel(a.sub);
    const waiting=held
      ?'You earned the badge!'
      :top?(LEVEL_NAMES[a.sub]?'More roots are on the way!':'That is every math badge!'):`${gradeSubject(a.sub,a.tier+1)} is next.`;
    h+=`<div class="card award-card"><div class="award-scroll"><div class="award-kicker">Gym prize</div><div class="award-pop">${badgeHTML(a.sub,a.tier,true)}</div><div class="award-title">${LEVEL_NAMES[a.sub]?`You earned the ${badgeName(a.sub,a.tier)}!`:`You passed ${midSentence(gradeSubject(a.sub,a.tier))}!`}</div><div class="award-sub">${waiting}</div>${prizeBit}${grew}</div><div class="round-actions"><button class="award-go round-again" id="award-go" type="button">Keep playing</button><button class="round-leave" id="award-done" type="button">Done</button></div></div>`;
  }

  gameEl.innerHTML=h;
  gameEl.querySelectorAll('[data-i]').forEach(b=>b.addEventListener('click',()=>{
    if(Date.now()<st.armAt){flashHangOn(b);return;}
    handleAnswer(+b.dataset.i);
  }));
  gameEl.querySelectorAll('[data-digit]').forEach(b=>b.addEventListener('click',e=>{
    if(Date.now()<st.armAt){flashHangOn(b);return;}
    typeDigit(b.dataset.digit,e.detail);
  }));
  gameEl.querySelectorAll('[data-pad]').forEach(b=>b.addEventListener('click',()=>{
    if(Date.now()<st.armAt){flashHangOn(b);return;}
    if(b.dataset.pad==='erase')eraseDigit();else submitTyped();
  }));
  gameEl.querySelectorAll('[data-switch-idx]').forEach(b=>b.addEventListener('click',()=>switchPokemon(+b.dataset.switchIdx)));
  const swb=gameEl.querySelector('#switch-btn');if(swb)swb.addEventListener('click',openSwitchPicker);
  const monSw=gameEl.querySelector('#mon-switch');if(monSw)monSw.addEventListener('click',openSwitchPicker);
  const swc=gameEl.querySelector('#switch-cancel');if(swc)swc.addEventListener('click',closeSwitchPicker);
  gameEl.querySelectorAll('[data-subj]').forEach(b=>b.addEventListener('click',()=>chooseSubject(b.dataset.subj)));
  const sb=gameEl.querySelector('#subj-btn');if(sb)sb.addEventListener('click',openSubjectPicker);
  const nb=gameEl.querySelector('#nxt');if(nb)nb.addEventListener('click',onNext);
  const tgo=gameEl.querySelector('#trainer-go');if(tgo)tgo.addEventListener('click',startTrainerQuestions);
  const tnext=gameEl.querySelector('#trainer-next');if(tnext)tnext.addEventListener('click',()=>{advanceTrainer();save();render();revealAnswer();});
  const tmap=gameEl.querySelector('#trainer-map');if(tmap)tmap.addEventListener('click',leaveTrainer);
  const fb=gameEl.querySelector('#flee');if(fb)fb.addEventListener('click',fleeWild);
  const hb=gameEl.querySelector('#help-btn');if(hb)hb.addEventListener('click',askForHelp);
  gameEl.querySelectorAll('[data-gym-start]').forEach(b=>b.addEventListener('click',()=>startGym(b.dataset.gymStart)));
  gameEl.querySelectorAll('[data-gym-later]').forEach(b=>b.addEventListener('click',()=>{
    st.gymSnooze[b.dataset.gymLater]=true;
    st.gymReveal=false;
    save();
    render();
  }));
  const gback=gameEl.querySelector('#gym-back');if(gback)gback.addEventListener('click',leaveAfterGym);
  const gfor=gameEl.querySelector('#gym-forfeit');if(gfor)gfor.addEventListener('click',askEndGym);
  const gyes=gameEl.querySelector('#gym-forfeit-yes');if(gyes)gyes.addEventListener('click',forfeitGym);
  const gno=gameEl.querySelector('#gym-forfeit-no');if(gno)gno.addEventListener('click',cancelEndGym);
  const candy=gameEl.querySelector('#candy-btn');if(candy)candy.addEventListener('click',useCandy);
  const awardGo=gameEl.querySelector('#award-go');if(awardGo)awardGo.addEventListener('click',dismissAward);
  const awardDoneB=gameEl.querySelector('#award-done');if(awardDoneB)awardDoneB.addEventListener('click',awardDone);
  const whoB=gameEl.querySelector('#who-btn');if(whoB)whoB.addEventListener('click',openProfiles);
  wireNameAsk(gameEl);
  armGymTimer();
  syncAnswerLive();
  if(view==='pdx')renderPokedex();
  dockMute();
}

// A shiny slot is rendered only once it has actually been caught. Carrying 237
// permanently-locked "???" shiny twins would bury the real Pokedex under a grid
// that is 99.9% noise, so a shiny appears beside its regular form on earning it
// -- and the two are independent, so either can be filled first.
export function pdxEntryHTML(pi,shiny){
  const pk=PKM[pi];const u=(shiny?st.sdx:st.pdx)[pi];
  if(shiny&&!u)return'';
  const name=u?(shiny?`Shiny ${pk.n}`:pk.n):'???';
  return`<div class="pdx-entry${u?'':' locked'}${shiny?' shiny':''}">${pkSprite(pi,52,shiny,true)}<div class="pdx-num">${pk.num}${shiny?` ${SHINY_STAR}`:''}</div><div class="pdx-name">${name}</div>${u?`<div class="pdx-fact">${pk.fact}</div>`:''}</div>`;
}

// One wording for the team size, so the Pokédex, the switch picker, and the
// catch all agree. Pokémon stays the same word for one or many. One shiny
// uses "is"; more than one uses "are".
export function youHaveLine(n){
  return n===1?'You have 1 Pokémon!':`You have ${n} Pokémon!`;
}
export function yourTeamLine(n){
  return n===1?'Your 1 Pokémon':`Your ${n} Pokémon`;
}
export function thatsTeamLine(n){
  return n===1?"That's 1 Pokémon!":`That's ${n} Pokémon!`;
}
export function shinyTallyText(s){
  return s===1?'1 is shiny ✨':`${s} are shiny ✨`;
}
export function renderPokedex(){
  shelterMute();
  let h=`<div class="hdr">${whoButtonHTML('who-btn-pdx')}<span class="app-name">Pokédex</span></div>`;
  const shinyN=st.team.filter(t=>t.shiny).length;
  const shinyBit=shinyN?`<div class="team-tally-shiny" id="team-tally-shiny">${shinyTallyText(shinyN)}</div>`:'';
  h+=`<div class="team-tally" id="team-tally"><div class="team-tally-n" id="team-tally-n">${youHaveLine(st.team.length)}</div>${shinyBit}</div>`;
  h+=badgeCaseHTML();
  const canSwitch=canOfferSwitch();
  const switchBtn=canSwitch?`<button class="switch-btn" id="switch-btn" type="button"><span>&#128260;</span><span>Switch Pokémon</span></button>`:'';
  const candyBtn=st.items.candy>0&&!st.pendingEvo&&(st.phase==='play'||st.phase==='award')?`<button class="candy-btn" id="candy-btn" type="button">&#127853; Rare Candy · ${st.items.candy}</button>`:'';
  const greatNote=st.items.great>0?`<div class="great-note">Great Ball ready</div>`:'';
  if(switchBtn||candyBtn||greatNote)h+=`<div class="card dex-tools">${switchBtn}${candyBtn}${greatNote}</div>`;
  GENS.forEach((genLines,gi)=>{
    h+=`<div class="pdx-gen-section"><div class="pdx-gen-label">Gen ${GEN_ROMAN[gi]} &mdash; ${GEN_NAMES[gi]}</div><div class="pdx-grid">`;
    genLines.forEach(li=>{
      LINES[li].forEach(pi=>{
        h+=pdxEntryHTML(pi,false)+pdxEntryHTML(pi,true);
      });
    });
    (WILD_PDX_BY_GEN[gi]||[]).forEach(pi=>{
      h+=pdxEntryHTML(pi,false)+pdxEntryHTML(pi,true);
    });
    h+=`</div></div>`;
  });
  pdxEl.innerHTML=h;
  const whoP=pdxEl.querySelector('#who-btn-pdx');if(whoP)whoP.addEventListener('click',openProfiles);
  const swb=pdxEl.querySelector('#switch-btn');
  if(swb)swb.addEventListener('click',()=>{setView('game');showGameChrome();openSwitchPicker();});
  const candy=pdxEl.querySelector('#candy-btn');
  if(candy)candy.addEventListener('click',useCandy);
  dockMute();
}

// Held rather than tapped so a stray finger can't wipe the Pokedex.
export function wireReset(){
  const btn=document.getElementById('reset-btn');
  if(!btn)return;
  const fill=document.getElementById('reset-fill');
  const lbl=document.getElementById('reset-lbl');
  const HOLD=2000;
  let timer=null,raf=null,t0=0;
  function paintReset(text){
    const long=lbl.querySelector('.reset-long');
    const short=lbl.querySelector('.reset-short');
    if(!long||!short){lbl.textContent=text;return;}
    long.textContent=text;
    short.textContent=text==='Hold to reset this trainer'?'Hold to reset':text;
  }
  function stop(){
    if(timer){clearTimeout(timer);timer=null;}
    if(raf){cancelAnimationFrame(raf);raf=null;}
    fill.style.width='0%';
    paintReset('Hold to reset this trainer');
  }
  function tick(){
    const p=Math.min(1,(Date.now()-t0)/HOLD);
    fill.style.width=(p*100)+'%';
    if(p<1)raf=requestAnimationFrame(tick);
  }
  btn.addEventListener('pointerdown',e=>{
    e.preventDefault();
    if(timer)return;
    t0=Date.now();
    paintReset('Keep holding…');
    raf=requestAnimationFrame(tick);
    timer=setTimeout(()=>{
      stop();
      // The hold only asks. A big Keep button is what actually protects them.
      askResetProfile();
    },HOLD);
  });
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,stop));
}
export function switchView(v){
  shelterMute();
  if(v!=='game'){pauseGymTimer();hideMoments();}
  setView(v);
  if(v==='game'){
    setGameStale(false);
    showGameChrome();
    if((st.phase==='play'&&!st.q)||(st.phase==='gym'&&st.gym&&!st.q))bootInto();
    else render();
    dockMute();
    armGymTimer();
    return;
  }
  if(v==='pdx'){
    gameEl.style.display='none';
    profilesEl.style.display='none';
    profilesEl.innerHTML='';
    parentEl.style.display='none';
    parentEl.innerHTML='';
    pdxEl.style.display='block';
    document.getElementById('bottom-nav').style.display='flex';
    document.getElementById('nav-game').classList.remove('nav-active');
    document.getElementById('nav-pdx').classList.add('nav-active');
    const link=document.getElementById('parents-link');
    if(link)link.hidden=false;
    placeParentsLink(false);
    const wrap=document.querySelector('.wrap');
    if(wrap)wrap.classList.remove('wide');
    renderPokedex();
    return;
  }
  if(v==='who'){renderWho();return;}
  if(v==='parent'){renderParent();return;}
}


// The chooser is a phase rather than a modal so it reuses the same render path
// as the starter screen. The phase it interrupted is remembered and restored,
// which is what lets a wild encounter survive a mid-fight subject change.
export function openSubjectPicker(){
  if(!multiSubject()||st.phase==='subject')return;
  st.subjectReturn=st.phase;
  st.phase='subject';
  render();
  histPush('subject');
}
export function chooseSubject(sub){
  if(subjectChoices().indexOf(sub)<0){
    // A hidden subject is not a new pick. Leave the stored choice alone so
    // turning the flag back on restores it. Play already asks an enabled one.
    return;
  }
  st.subject=sub;
  st.phase=st.subjectReturn||'play';
  st.subjectReturn=null;
  save();
  // Always back to the question he left: the new subject starts from the next one.
  // It used to deal a fresh question whenever this one was still open, which made
  // the subject button a free skip for any question that looked hard -- the streak
  // survived, and the question he'd just flinched from was never seen again.
  // (Ask-for-help is the way out of a hard question now.) Only the very first
  // question after picking a starter has nothing to go back to.
  if(st.q)render();
  else loadQuestion();
  // A brand-new trainer's chooser replaced the name form, so it is the
  // only screen above who's playing. Picking a subject turns that entry
  // into the question. Dropping it would leave the question off the stack
  // and the next Back would leave the game.
  if(!navSilent&&navReady&&hist[hist.length-1]==='subject'&&hist[hist.length-2]==='who'){
    hist[hist.length-1]='game';
    try{history.replaceState({pkq:'game',n:hist.length},'');}catch(e){}
    return;
  }
  histDropIf('subject');
}

// The name {P} is filled with: the wild Pokemon during an encounter, his own otherwise.
export function questionPname(){return st.phase==='wild'&&st.wild?PKM[st.wild.pi].n:PKM[activePi()].n;}

// The same picker practice uses: a warm-up queue, then a due Rematch, then
// the regular deal with its review mix. Trainer battles call this too.
export function pickDealtQuestion(pname){
  const w=st.warmup;
  const r=dueReview();
  let q;
  // The warm-up owes a fixed queue. A reload deals the same unanswered one
  // again (at is the next to serve, and it moves only when that one is scored).
  if(w&&w.at<w.queue.length&&QB[w.sub]&&QB[w.sub][w.tier]){
    const idx=w.queue[w.at]|0;
    pullFromBag(w.sub,w.tier,idx);
    q=serveQuestion(w.sub,w.tier,idx,pname);
    q.warmup=true;
  } else if(r){
    // Take it out of the practice bag too, or the bag can deal the same
    // question again a couple of turns after the Rematch.
    pullFromBag(r.sub,r.lv,r.idx);
    q=serveQuestion(r.sub,r.lv,r.idx,pname);
    q.rematch=true;
    st.lastRematchAt=st.served;
  } else {
    const sub=nextSubject(st.subject);
    q=dealRegular(sub,pname);
  }
  if(st.backPending&&!(q&&q.warmup)&&st.phase!=='trainer'){
    q.back=true;
    st.backPending=false;
    // Spent once the return question is dealt, so a second reload does not
    // say it again. Optional on the save; SAVE_V stays 1.
    save();
  }
  return q;
}
export async function loadQuestion(){
  // No question until a subject is picked: Math or Roots, never a blend.
  if(st.phase==='play'&&multiSubject()&&!subjectPicked(st)){
    st.subjectReturn='play';
    st.phase='subject';
    st.q=null;
    render();
    return;
  }
  // A battle that came due starts in place of the next regular question:
  // after a Next, a wild fight, an evolution, a prize, or a reload.
  if(battleReady()){
    beginTrainerBattle();
    save();
    render();
    return;
  }
  st.served++;
  // The question dealt on boot is the one they already snoozed past. Hold
  // that snooze; the next question they actually ask for clears it.
  if(st.holdSnooze)st.holdSnooze=false;
  else SUBS.forEach(s=>{st.gymSnooze[s]=false;});
  const pname=questionPname();
  st.wildEscape=false;
  st.lvlUpMsg=null;
  st.streakMsg=null;
  st.rematchMsg=null;
  // A due Rematch takes the slot without spending the subject bag, so Mix keeps
  // its rotation either way.
  const q=pickDealtQuestion(pname);
  rememberSeen(q);
  st.q=q;st.sel=null;st.cor=false;st.anim="";st.helped=false;
  st.tries=0;st.wrong=[];st.lastXp=0;st.draft='';st.missDraft='';st.armAt=Date.now()+PAUSE.first;
  render();
}

// Redraws the question on screen with whoever {P} should be now, keeping it the
// same question: same option order, same picks ruled out, same everything.
export function refillQuestion(){
  if(!st.q)return;
  const rematch=st.q.rematch;
  const bankReview=st.q.bankReview;
  const warmup=st.q.warmup;
  const back=st.q.back;
  st.q=fillQuestion(st.q.tmpl,questionPname());
  st.q.rematch=rematch;
  if(bankReview)st.q.bankReview=true;
  if(warmup)st.q.warmup=true;
  if(back)st.q.back=true;
}

// Shows the hint before he commits an answer. Only offered on a question he
// hasn't answered yet -- after a miss the hint is already on screen.
export function askForHelp(){
  if(!canAskForHelp(st))return;
  st.helped=true;
  if(st.gym){st.gym.timerLeft=null;st.gym.deadline=null;save();}
  else if(st.phase==='trainer')save();
  render();
}

// Roughly 7.5s, in five beats: anticipation, accelerating flashes with an
// escalating shake, a white-out burst, the reveal, then a celebration hold.
// It's a rare moment -- only when a team member hits its evoAt level -- so it's
// worth the length.
export let playEvolution = function playEvolution(fromIdx,toIdx,shiny,onDone){
  const ov=document.getElementById('evo-overlay');
  const img=document.getElementById('evo-img');
  const lbl=document.getElementById('evo-label');
  const bgw=document.getElementById('evo-bg-white');
  const rays=document.getElementById('evo-rays');
  const burst=document.getElementById('evo-burst');
  const wrap=document.getElementById('evo-sprite-wrap');
  const fromP=PKM[fromIdx],toP=PKM[toIdx];
  const fromId=parseInt(fromP.num.slice(1)),toId=parseInt(toP.num.slice(1));

  // The overlay covers the screen and has no dismiss control, so if any step
  // throws the game would hang with no way forward. finish() is idempotent and a
  // watchdog forces it, guaranteeing onDone() runs exactly once.
  let done=false,watchdog=null;
  function finish(){
    if(done)return;done=true;
    if(watchdog)clearTimeout(watchdog);
    ov.classList.remove('active');
    ov.style.cssText='';ov.style.animation='';
    img.style.cssText='';
    wrap.style.animation='';
    rays.classList.remove('fast');
    burst.style.animation='';burst.style.opacity='0';
    wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
    _clearFanfare(ov);
    lbl.style.animation='';
    onDone();
  }
  const token=momentGen;
  const step=(fn,ms)=>setTimeout(()=>{if(token!==momentGen)return;try{fn();}catch(e){finish();}},ms);

  // Half-cycle delays decaying geometrically: slow, ominous blinks accelerating
  // into a strobe. Total flash time is ~2x their sum, since each index is
  // rendered twice (white, then normal).
  const halfCycles=[];
  for(let i=0;i<16;i++)halfCycles.push(Math.max(26,Math.round(190*Math.pow(0.87,i))));
  const FLASH_MS=2*halfCycles.reduce((a,b)=>a+b,0);
  const TOTAL=1100+FLASH_MS+260+420+900+1500+500;
  // Armed before anything can throw, including the synchronous setup below --
  // that runs after the overlay is already showing, so a throw there would
  // otherwise strand the player behind it.
  watchdog=setTimeout(finish,TOTAL+2500);

  try{

  ov.classList.add('active');
  ov.style.opacity='1';
  img.style.cssText='display:block;object-fit:contain;width:200px;height:200px;filter:none;transition:none';
  img.src=spriteURL(fromId,shiny);
  lbl.textContent=`What?! ${shiny?'Shiny ':''}${fromP.n} is evolving!`;
  bgw.style.cssText='position:absolute;inset:0;background:white;opacity:0;pointer-events:none;transition:none';
  burst.style.opacity='0';burst.style.animation='';
  wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
  _clearFanfare(ov);

  // Beat 1 -- anticipation: the sprite breathes and the screen trembles.
  wrap.style.animation='evo-anticipate 0.8s ease-in-out infinite';
  ov.style.animation='evo-shake-s 0.5s linear infinite';
  playSfx('evoStart');

  let hi=0,isWhite=false;
  function flash(){
    if(hi>=halfCycles.length){climax();return;}
    isWhite=!isWhite;
    img.style.filter=isWhite?'brightness(0) invert(1)':'brightness(1) saturate(1)';
    if(!isWhite)hi++;
    // Beat 2 escalation: bigger shake and faster rays once it's really going.
    if(hi===6){ov.style.animation='evo-shake-l 0.28s linear infinite';rays.classList.add('fast');}
    step(flash,halfCycles[Math.min(hi,halfCycles.length-1)]);
  }

  function climax(){
    // Beat 3 -- white-out and shockwave.
    img.style.filter='brightness(0) invert(1)';
    bgw.style.transition='opacity 0.25s ease';bgw.style.opacity='1';
    burst.style.animation='evo-burst-out 0.75s ease-out forwards';
    playSfx('evoBurst');
    step(()=>{
      // Beat 4 -- the reveal.
      ov.style.animation='';
      img.src=spriteURL(toId,shiny);
      img.style.transition='none';img.style.filter='brightness(0) invert(1)';
      lbl.textContent=`${shiny?'Shiny ':''}${toP.n}!`;
      wrap.style.animation='evo-reveal 0.9s cubic-bezier(.2,.9,.3,1.2)';
      bgw.style.transition='opacity 0.45s ease';bgw.style.opacity='0';
      step(()=>{
        img.style.transition='filter 1.2s ease-out';img.offsetWidth;
        img.style.filter='brightness(1) saturate(1)';
        _spawnSparkles(wrap);
        playSfx('evoDone');
        step(()=>{
          // Beat 5 -- celebration hold, then out.
          const pre=shiny?'Shiny ':'';
          lbl.textContent=`Congratulations! ${pre}${fromP.n} evolved into ${pre}${toP.n}!`;
          lbl.style.animation='evo-label-in 0.4s ease';
          // Only on the celebration beat, not on the reveal: the evolution
          // already has its own white-out burst there, and stacking the gold
          // wash on top of it would just muddy both.
          if(shiny)_shinyFanfare(ov,wrap,'&#10024; SHINY! &#10024;');
          else _spawnSparkles(wrap);
          step(()=>{
            ov.style.transition='opacity 0.5s ease';ov.style.opacity='0';
            step(finish,500);
          },1500);
        },900);
      },420);
    },260);
  }

  step(flash,1100);

  }catch(e){finish();}
}

// One ball, drawn by both overlays: the catch throws it and the starter reveal
// opens it. They are the same object in the fiction, so they are the same markup.
export const BALL_SVG=`<svg width="56" height="56" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="28" fill="#EF4444" stroke="#1A1A2E" stroke-width="3"/><rect x="2" y="27" width="56" height="6" fill="#1A1A2E"/><circle cx="30" cy="30" r="28" fill="none" stroke="#1A1A2E" stroke-width="3"/><circle cx="30" cy="30" r="10" fill="white" stroke="#1A1A2E" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="#F3F4F6"/></svg>`;
// The wobble keyframes settle three times; the sound has to land on those beats.
export const BALL_SHAKE_MS=1900;
export const BALL_SHAKE_BEATS=[140,780,1410];
export function playCatch(pkIdx,shiny,onDone){
  const ov=document.getElementById('catch-overlay');
  const pkmImg=document.getElementById('catch-pkm-img');
  const ball=document.getElementById('catch-ball');
  const lbl=document.getElementById('catch-lbl');
  const sparkleHost=document.getElementById('catch-pkm');
  const pkId=parseInt(PKM[pkIdx].num.slice(1));
  const token=momentGen;
  let done=false,watchdog=null;
  function finish(){
    if(done)return;done=true;
    if(watchdog)clearTimeout(watchdog);
    _clearFanfare(ov);
    ov.classList.remove('active');
    ov.style.cssText='';
    pkmImg.style.cssText='';
    ball.style.display='none';ball.style.animation='none';
    sparkleHost.querySelectorAll('.sparkle').forEach(s=>s.remove());
    if(token!==momentGen)return;
    onDone();
  }
  const later=(fn,ms)=>setTimeout(()=>{
    if(done)return;
    if(token!==momentGen){finish();return;}
    try{fn();}catch(e){finish();}
  },ms);
  const TOTAL=500+750+550+1900+(shiny?2600:1200)+400;
  watchdog=setTimeout(finish,Math.max(10000,TOTAL+2500));
  try{
    ov.style.cssText='';ov.style.opacity='1';ov.classList.add('active');
    sparkleHost.querySelectorAll('.sparkle').forEach(s=>s.remove());
    _clearFanfare(ov);
    pkmImg.src=spriteURL(pkId,shiny);
    pkmImg.style.cssText='display:block;object-fit:contain;width:180px;height:180px;filter:none;transition:none;transform:none;opacity:1;animation:none';
    ball.innerHTML=BALL_SVG;ball.style.display='none';ball.style.animation='none';
    lbl.textContent=`A wild ${shiny?'SHINY ':''}${PKM[pkIdx].n} appeared!`;
    later(()=>{
      ball.style.display='block';ball.offsetWidth;
      ball.style.animation='ball-fly 0.75s cubic-bezier(0.15,0.5,0.5,1) forwards';
      playSfx('throw');
      later(()=>{
        pkmImg.style.cssText='display:block;object-fit:contain;width:180px;height:180px;animation:pkm-absorb 0.55s ease-in forwards';
        playSfx('capture');
        lbl.textContent='...';
        later(()=>{
          ball.style.animation='ball-wobble-seq 1.9s ease-in-out forwards';
          later(()=>playSfx('wobble'),140);
          later(()=>playSfx('wobble'),780);
          later(()=>playSfx('wobble'),1410);
          later(()=>{
            ball.style.animation='ball-pop 0.45s ease forwards';
            playSfx('gotcha');
            lbl.replaceChildren();
            const got=document.createElement('div');
            got.textContent=`Gotcha! ${shiny?'SHINY ':''}${PKM[pkIdx].n} was caught!`;
            const total=document.createElement('div');
            total.className='catch-total';
            total.textContent=thatsTeamLine(st.team.length);
            lbl.append(got,total);
            speakCatch(pkIdx,shiny);
            if(shiny)_shinyFanfare(ov,sparkleHost,'&#10024; SHINY! &#10024;');
            else _spawnSparkles(sparkleHost);
            later(()=>{
              ov.style.transition='opacity 0.4s ease';ov.style.opacity='0';
              later(()=>finish(),400);
            },shiny?2600:1200);
          },1900);
        },550);
      },750);
    },500);
  }catch(e){finish();}
}

// The reveal is a Poke Ball, not a slot machine. The old version flicked candidate
// sprites past like a fruit machine, which made sense only for "Surprise me!" --
// on a deliberate pick it showed other starters after he had already chosen one,
// reading as the game reconsidering. A ball that shakes and bursts open works for
// both: the suspense is the same whether or not he knows what is inside, and it is
// the gesture the whole game is built on. The wobble and the pop are literally the
// catch overlay's, so being given a Pokemon and catching one look like one act.
// Reduced motion: no spinning rays and no wobble. The Pokémon and the
// "is your Pokémon!" line stay up for about a second and a half.
export function playStarterRevealStill(ov,img,ball,lbl,rays,burst,wrap,winnerPi,name,shiny,onDone){
  const token=momentGen;
  let done=false;
  function finish(){
    if(done)return;done=true;
    ov.classList.remove('active');
    ov.style.cssText='';
    img.style.cssText='';
    ball.style.display='none';ball.style.animation='none';
    wrap.style.animation='none';
    rays.style.display='';
    rays.classList.remove('fast');
    burst.style.animation='none';burst.style.opacity='0';
    wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
    _clearFanfare(ov);
    if(token!==momentGen)return;
    onDone();
  }
  ov.classList.add('active');
  ov.style.opacity='1';
  img.style.cssText='display:block;object-fit:contain;width:200px;height:200px;filter:none';
  img.src=spriteURL(dexId(winnerPi),shiny);
  ball.style.display='none';
  ball.style.animation='none';
  rays.style.display='none';
  rays.classList.remove('fast');
  burst.style.opacity='0';
  burst.style.animation='none';
  wrap.style.animation='none';
  wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
  _clearFanfare(ov);
  lbl.textContent=`${shiny?'Shiny ':''}${name} is your Pok\u00e9mon!`;
  setTimeout(finish,1500);
  setTimeout(finish,4000);
}
export let playStarterReveal = function playStarterReveal(lineIdx,shiny,onDone){
  const ov=document.getElementById('pick-overlay');
  const img=document.getElementById('pick-img');
  const ball=document.getElementById('pick-ball');
  const lbl=document.getElementById('pick-label');
  const rays=document.getElementById('pick-rays');
  const burst=document.getElementById('pick-burst');
  const wrap=document.getElementById('pick-sprite-wrap');
  const winnerPi=LINES[lineIdx][0];
  const name=PKM[winnerPi].n;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    playStarterRevealStill(ov,img,ball,lbl,rays,burst,wrap,winnerPi,name,shiny,onDone);
    return;
  }

  // Same hazard as the other overlays: full screen, no dismiss control, so a throw
  // would strand him behind it. Idempotent finish + watchdog + wrapped steps.
  const token=momentGen;
  let done=false,watchdog=null;
  function finish(){
    if(done)return;done=true;
    if(watchdog)clearTimeout(watchdog);
    ov.classList.remove('active');
    ov.style.cssText='';
    img.style.cssText='';
    ball.style.display='none';ball.style.animation='';
    wrap.style.animation='';
    rays.style.display='';
    rays.classList.remove('fast');
    burst.style.animation='';burst.style.opacity='0';
    wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
    _clearFanfare(ov);
    if(token!==momentGen)return;
    onDone();
  }
  const step=(fn,ms)=>setTimeout(()=>{
    if(done)return;
    if(token!==momentGen){finish();return;}
    try{fn();}catch(e){finish();}
  },ms);
  watchdog=setTimeout(finish,700+BALL_SHAKE_MS+260+900+(shiny?2800:1200)+500+2500);

  try{
  ov.classList.add('active');
  ov.style.opacity='1';
  // The ball holds the screen by itself. Showing the Pokemon under this line would
  // be the reveal happening before the reveal -- which is what the old version did
  // on a deliberate pick, where the sprite was up before anything opened.
  img.style.cssText='display:none';
  rays.style.display='';
  ball.innerHTML=BALL_SVG;
  ball.style.display='block';
  ball.style.animation='none';ball.offsetWidth;
  burst.style.opacity='0';burst.style.animation='';
  rays.classList.remove('fast');
  wrap.querySelectorAll('.sparkle').forEach(s=>s.remove());
  _clearFanfare(ov);
  lbl.textContent='Your Pok\u00e9mon is...';

  step(()=>{
    ball.style.animation=`ball-wobble-seq ${BALL_SHAKE_MS}ms ease-in-out forwards`;
    rays.classList.add('fast');
    BALL_SHAKE_BEATS.forEach(t=>setTimeout(()=>playSfx('wobble'),t));
    step(open,BALL_SHAKE_MS);
  },700);

  function open(){
    ball.style.animation='ball-pop 0.45s ease forwards';
    burst.style.animation='evo-burst-out 0.75s ease-out forwards';
    rays.classList.remove('fast');
    playSfx('pickReveal');
    // Swapped at the top of the pop, not after it, so the Pokemon comes OUT of the
    // ball instead of appearing once the ball has finished and gone.
    step(()=>{
      ball.style.display='none';
      img.style.cssText='display:block;object-fit:contain;width:200px;height:200px;filter:none';
      img.src=spriteURL(dexId(winnerPi),shiny);
      wrap.style.animation='pick-land 0.9s cubic-bezier(.2,.9,.3,1.2)';
      lbl.textContent=`${shiny?'SHINY ':''}${name}!`;
      if(shiny)_shinyFanfare(ov,wrap,'&#10024; SHINY! &#10024;');
      else _spawnSparkles(wrap);
      step(()=>{
        lbl.textContent=`${shiny?'Shiny ':''}${name} is your Pok\u00e9mon!`;
        if(!shiny)_spawnSparkles(wrap);
        step(()=>{
          ov.style.transition='opacity 0.5s ease';ov.style.opacity='0';
          step(finish,500);
        },shiny?2800:1200);
      },900);
    },260);
  }
  }catch(e){finish();}
}

// Choosing a starter is the first thing that happens in the game and it happens
// exactly once, so it gets the reveal whether or not the roll came up shiny --
// it used to drop him straight into a question with no acknowledgement at all.
//
// Identical to "Surprise me!", down to the call: the ball is honest suspense either
// way. It withholds a Pokemon he has already named rather than pretending the game
// might hand him a different one, so the two paths stopped needing to differ.
export let choosePickedStarter = function choosePickedStarter(lineIdx){
  const shiny=rollShiny();
  // Captured now: commit clears addingTrainer inside the reveal's callback.
  const welcome=addingTrainer;
  playStarterReveal(lineIdx,shiny,()=>{
    setWelcomeOnCommit(welcome);
    pickStarter(lineIdx,shiny);
  });
}

// Picks across every generation, not just the first -- GENS is a list of
// generations, each holding the line indices offered for it.
export function pickRandomStarter(){
  const all=GENS.reduce((a,g)=>a.concat(g),[]);
  if(!all.length)return;
  const lineIdx=all[Math.floor(Math.random()*all.length)];
  // Rolled up front so the reveal can land on the shiny sprite: the ball is theatre
  // over an already-decided result, colour included.
  const shiny=rollShiny();
  const welcome=addingTrainer;
  playStarterReveal(lineIdx,shiny,()=>{
    setWelcomeOnCommit(welcome);
    pickStarter(lineIdx,shiny);
  });
}
export function renderRecover(){
  shelterMute();
  setView('game');
  gameEl.style.display='flex';
  pdxEl.style.display='none';
  profilesEl.style.display='none';
  parentEl.style.display='none';
  document.getElementById('bottom-nav').style.display='none';
  const kid=activeKid();
  const name=kid?kid.name:'this trainer';
  const switchBtn=profiles.kids.length>1?`<button type="button" id="save-recover-switch">Switch trainer</button>`:'';
  gameEl.innerHTML=`<div class="card" id="save-recover"><div class="parent-kicker">Grown-ups</div><div class="parent-title">Could not read ${escapeHtml(name)}'s save</div><p class="parent-lead">The saved game is still on this iPad, but it could not be opened. Nothing has been overwritten. A grown-up can reset this trainer if they want to start over.</p><button type="button" class="who-go" id="save-recover-reset">Reset ${escapeHtml(name)}'s game</button><div id="save-recover-confirm" hidden><p class="remove-copy">${escapeHtml(name)}'s Pokémon, badges, and answers would be gone. Everyone else stays safe.</p><button type="button" class="who-go" id="save-recover-no">Keep the saved game</button><button type="button" class="who-danger" id="save-recover-yes">Yes, reset ${escapeHtml(name)}'s game</button></div>${switchBtn}</div>`;
  document.getElementById('save-recover-reset').addEventListener('click',()=>{
    document.getElementById('save-recover-reset').hidden=true;
    document.getElementById('save-recover-confirm').hidden=false;
    const sw=document.getElementById('save-recover-switch');
    if(sw)sw.hidden=true;
  });
  document.getElementById('save-recover-no').addEventListener('click',()=>{
    document.getElementById('save-recover-confirm').hidden=true;
    document.getElementById('save-recover-reset').hidden=false;
    const sw=document.getElementById('save-recover-switch');
    if(sw)sw.hidden=false;
  });
  const sw=document.getElementById('save-recover-switch');
  if(sw)sw.addEventListener('click',()=>openProfiles());
  document.getElementById('save-recover-yes').addEventListener('click',()=>{
    setUnreadableActive(false);
    const cur=activeKid();
    if(cur)cur.data=null;
    setSt(mkState());
    writeRoster();
    setView('game');
    render();
  });
  dockMute();
}
export function pickStarter(lineIdx,shiny){
  if(unreadableActive&&!addingTrainer)return;
  st.starter=lineIdx;
  const startPi=LINES[lineIdx][0];
  shiny=!!shiny;
  st.team=[{pi:startPi,level:STARTER_START_LEVEL,xp:0,shiny}];
  st.activeIdx=0;
  markDex(startPi,shiny);
  // One subject skips the chooser and deals a question. Several subjects
  // still stop on the chooser; chooseSubject is what drops him into play.
  enterAfterStarter();
}
export function welcomeOwed(){
  const kid=activeKid();
  return !!(kid&&pendingWelcomeIds.has(kid.id));
}
export function showWelcome(){
  const tm=activeTM();
  const ov=document.getElementById('welcome-overlay');
  if(!welcomeOwed()||!ov||!tm)return;
  const img=document.getElementById('welcome-img');
  img.src=spriteURL(dexId(tm.pi),!!tm.shiny);
  img.alt='';
  document.getElementById('welcome-line').textContent=welcomeLine();
  ov.classList.add('active');
  ov.setAttribute('aria-hidden','false');
  setView('game');
  const go=document.getElementById('welcome-go');
  if(go)go.focus({preventScroll:true});
}
export function dismissWelcome(){
  if(!welcomeOwed())return;
  pendingWelcomeIds.delete(activeKid().id);
  const ov=document.getElementById('welcome-overlay');
  if(ov){
    ov.classList.remove('active');
    ov.setAttribute('aria-hidden','true');
  }
  // New trainers skip the Math/Roots chooser and start on Math question 1.
  // The Math ▾ pill still opens the chooser later.
  if(multiSubject()){
    const sub=subjectOn('math')?'math':enabledSubjects()[0];
    chooseSubject(sub);
    return;
  }
  if(st.phase==='subject')render();
  else loadQuestion();
}
export function enterAfterStarter(){
  // Only a reveal that was adding a trainer. A direct pickStarter, a reset,
  // and a reload leave welcomeOnCommit false and do not touch an id that
  // still belongs to someone else.
  const welcome=welcomeOnCommit;
  setWelcomeOnCommit(false);
  if(addingTrainer)commitNewTrainer();
  if(!activeKid())ensureProfile();
  if(welcome&&activeKid())pendingWelcomeIds.add(activeKid().id);
  // Tests and the starter buttons both land here, sometimes while the
  // "who's playing" screen is still the one on display.
  setView('game');
  if(multiSubject()){
    st.subjectReturn='play';
    st.phase='subject';
  } else {
    st.subjectReturn=null;
    st.phase='play';
  }
  const show=()=>{
    save();
    if(welcomeOwed())showWelcome();
    else if(st.phase==='subject')render();
    else loadQuestion();
  };
  // Name step and chooser drop out of Back once the trainer exists, so one
  // Back returns to who's playing. The question waits until that stack is
  // the one on screen.
  if(collapseNewTrainerHistory(show))return;
  show();
  histPush(st.phase==='subject'?'subject':'game');
}
export function collapseNewTrainerHistory(done){
  if(!navReady||navSilent)return false;
  const top=hist[hist.length-1];
  if(top!=='who-form'&&top!=='new-starter')return false;
  const landed=st.phase==='subject'?'subject':'game';
  let drop=0;
  while(hist.length&&(hist[hist.length-1]==='who-form'||hist[hist.length-1]==='new-starter')){
    hist.pop();
    drop++;
  }
  hist.push(landed);
  if(drop<=1){
    try{history.replaceState(histState(landed),'');}catch(e){}
    done();
    return true;
  }
  setNavLock(true);
  let settled=false;
  const finish=()=>{
    if(settled)return;
    settled=true;
    window.removeEventListener('popstate',onPop);
    try{history.pushState(histState(landed),'');}catch(e){}
    setNavLock(false);
    done();
  };
  const onPop=()=>finish();
  window.addEventListener('popstate',onPop);
  try{history.go(-drop);}catch(e){finish();}
  return true;
}

// Mirrors openSubjectPicker: remember where he came from, take over the screen,
// and hand it back on either exit. The phase is never persisted -- loadSaved
// derives it from whether a team exists -- so quitting mid-switch reopens on the
// game, not on a picker with no question behind it.
// The Pokédex button and the picture on the Game tab both use this, so one
// cannot be tappable while the other is hidden.
export function canOfferSwitch(){
  return st.team.length>1&&!st.pendingEvo&&st.phase==='play';
}
export function openSwitchPicker(){
  if(st.phase==='switch')return;
  st.switchReturn=st.phase;
  st.phase='switch';
  render();
  histPush('switch');
}
export function closeSwitchPicker(){
  st.phase=st.switchReturn||'play';
  st.switchReturn=null;
  render();
  histDropIf('switch');
}
export function switchPokemon(idx){
  const back=st.switchReturn||'play';
  st.phase=back;
  st.switchReturn=null;
  // Tapping the one already out is a cancel, not a switch: no new question.
  if(!st.team[idx]||idx===st.activeIdx){render();histDropIf('switch');return;}
  st.activeIdx=idx;
  save();
  // 187 questions bake the active Pokemon's name in through {P} at serve time, so
  // the question on screen would still be talking about the one he just put away.
  // It used to be re-served outright, which made Switch a second skip button;
  // now it's redrawn with the new name and stays the same question.
  refillQuestion();
  render();
  histDropIf('switch');
}
export function applyLevelUps(){
  // XP earned while an evolution is waiting stays on the Pokémon. The
  // evolution spends it on the new form, the same way a Gym prize does.
  if(st.pendingEvo)return;
  const tm=activeTM();if(!tm)return;
  while(tm.xp>=xpToNext(tm.level)){
    tm.xp-=xpToNext(tm.level);
    tm.level++;
    const evoAt=PKM[tm.pi].evoAt;
    if(evoAt&&tm.level>=evoAt){
      st.pendingEvo={fromPi:tm.pi,toPi:tm.pi+1};
      return;
    }
    st.lvlUpMsg=`${PKM[tm.pi].n} grew to level ${tm.level}!`;
  }
}
export function processEvolution(){
  if(!st.pendingEvo){afterTurn();return;}
  const {fromPi,toPi}=st.pendingEvo;
  // Written down before the animation. A reload during "what's happening",
  // or during the animation itself, already has the new Pokémon.
  const tm=activeTM();
  if(tm&&tm.pi===fromPi){
    tm.pi=toPi;
    markDex(toPi,!!tm.shiny);
  }
  st.pendingEvo=null;
  save();
  const shiny=!!(tm&&tm.shiny);
  const after=()=>{
    applyLevelUps();
    save();
    if(view!=='game')return;
    if(st.pendingEvo)processEvolution();
    else afterTurn();
  };
  if(view!=='game'){after();return;}
  playEvolution(fromPi,toPi,shiny,after);
}

// Encounters are no longer walled off by region. Whichever starter he picked, wild
// Pokemon and stray starters from every generation can turn up and be caught. This
// also removes an old dead end: the pool used to be the 4 wild Pokemon of his own
// generation, so once he had them all, encounters stopped happening entirely.
// Ownership is per colour. A regular Growlithe on the team rules out another
// regular Growlithe but says nothing about a shiny one, so both can be caught.
export function ownedPis(shiny){
  return new Set(st.team.filter(t=>!!t.shiny===!!shiny).map(t=>t.pi));
}
export function getAvailableOtherStarters(shiny){
  const tm=activeTM();if(!tm)return[];
  const allLines=GENS.reduce((a,g)=>a.concat(g),[]);
  const teamPis=ownedPis(shiny);
  return allLines.map(li=>LINES[li][0]).filter(pi=>{
    const line=LINES.find(ln=>ln.includes(pi))||[];
    return !line.some(lpi=>teamPis.has(lpi));
  });
}
// The wild pool used to rule out only the exact Pokemon he held, so owning an
// Arcanine still let a Growlithe turn up -- catch it, level it, and he had two
// Arcanines. Now any member of the family, in the same colour, rules the whole
// family out, the same rule the stray-starter pool already followed.
export function triggerWildEncounter(shiny){
  // Wild rolls belong to practice. A trainer battle never meets one.
  if(st.phase==='trainer')return;
  if(shiny===undefined)shiny=rollShiny();
  const allWild=WILD_BY_GEN.reduce((a,g)=>a.concat(g),[]);
  const teamPis=ownedPis(shiny);
  const available=allWild.filter(pi=>!familyOf(pi).some(f=>teamPis.has(f)));
  if(available.length===0){loadQuestion();return;}
  const wpi=available[Math.floor(Math.random()*available.length)];
  st.wild=takeGreatBall({pi:wpi,level:wildLevel(),shiny,correctStreak:0,misses:0});
  st.phase='wild';
  loadQuestion();
}

// Leaving a wild encounter he doesn't want. The guard is the same invariant the
// button's visibility encodes -- a wrong answer is never escapable -- restated here
// so it holds even if the button is reached some other way.
export function fleeWild(){
  if(st.phase!=='wild'||!st.wild)return;
  if(st.wildEscape||st.wild.correctStreak>=CATCH_STREAK_NEEDED)return;
  if(st.tries>0&&!st.cor)return;
  // The ball is spent only once this fight is actually over.
  spendGreatBall();
  st.wild=null;
  st.wildEscape=false;
  st.phase='play';
  save();
  // An open question comes with him, redrawn with his own Pokemon's name --
  // otherwise running away is one more way to skip a question he doesn't like.
  if(st.q&&!st.cor){refillQuestion();render();}
  else loadQuestion();
}
export function afterTurn(){
  // A trainer battle that came due takes this turn instead of a wild roll.
  if(battleReady()){loadQuestion();return;}
  // A warm-up question is practice, not a hunt. No Poké Ball is rolled for it,
  // and the streak ladder was not paid. The next regular question can meet
  // a Pokémon again.
  if(st.q&&st.q.warmup){loadQuestion();return;}
  // Not after a question he needed help on. Help pauses the streak rather than
  // spending it, so without this he could park at streak 10 and ask on every
  // question to keep rolling encounters at the top shiny odds forever.
  if(st.cor&&st.phase==='play'&&!st.helped){
    // One roll, shared by whichever of the two encounter kinds fires, so the odds
    // are per ENCOUNTER and not per encounter kind. Rolled here rather than inside
    // triggerWildEncounter because the stray-starter branch never goes through it
    // and would otherwise be rolling a second time at the same streak.
    const shiny=rollShiny();
    const starterCands=getAvailableOtherStarters(shiny);
    if(starterCands.length>0&&Math.random()<STARTER_WILD_CHANCE){
      const wpi=starterCands[Math.floor(Math.random()*starterCands.length)];
      st.wild=takeGreatBall({pi:wpi,level:wildLevel(),shiny,correctStreak:0,misses:0});
      st.phase='wild';
      loadQuestion();return;
    }
    if(Math.random()<WILD_CHANCE){triggerWildEncounter(shiny);return;}
  }
  loadQuestion();
}
export function onNext(){
  if(st.phase==='trainer'){
    if(st.trainer&&st.trainer.miss){advanceTrainer();save();render();return;}
    if(st.trainer&&st.trainer.over){leaveTrainer();return;}
    return;
  }
  if(st.phase==='gym'){onGymNext();return;}
  if(st.phase==='award'){dismissAward();return;}
  if(st.phase==='wild'){
    if(st.wildEscape){
      spendGreatBall();
      st.wild=null;st.wildEscape=false;
      st.phase='play';
      save();
      loadQuestion();return;
    }
    if(st.wild&&st.wild.correctStreak>=CATCH_STREAK_NEEDED){
      const wp=st.wild.pi;const wlev=st.wild.level;const wsh=!!st.wild.shiny;
      // The ball, the team, and the Pokédex are saved before the animation,
      // so closing or going back during Gotcha still keeps the Pokémon.
      spendGreatBall();
      st.team.push({pi:wp,level:wlev,xp:0,shiny:wsh});
      markDex(wp,wsh);
      st.wild=null;
      st.wildEscape=false;
      st.phase='play';
      save();
      playCatch(wp,wsh,()=>{if(view==='game')loadQuestion();});
      return;
    }
    loadQuestion();return;
  }
  if(st.pendingEvo){processEvolution();return;}
  // Leaving the level-up screen is what the held invite was waiting for.
  // Leaving any other solved screen spends it, so it does not follow forever.
  if(!st.lvlUpMsg)st.gymReveal=false;
  afterTurn();
}

// Digits only, surrounding whitespace ignored, leading zeros kept as the same
// number ("007" is 7). Anything else — empty, a space in the middle — is not
// an attempt, so a stray Check press can't burn the try.
export function typedValue(raw){
  const s=String(raw==null?'':raw).trim();
  if(!/^\d{1,8}$/.test(s))return null;
  return String(Number(s));
}
export function canCommit(){
  if(st.phase==='trainer'&&st.trainer&&(st.trainer.miss||st.trainer.over||st.trainer.intro))return false;
  return !!(st.q&&!st.cor&&!st.wildEscape&&Date.now()>=st.armAt);
}
export function showPadNote(msg){
  const n=document.getElementById('pad-note');
  if(!n)return;
  n.textContent=msg;
  n.hidden=false;
}
export function clearPadNote(){
  const n=document.getElementById('pad-note');
  if(!n)return;
  n.textContent='';
  n.hidden=true;
}
export function submitTyped(raw){
  if(!st.q||!isTypedQuestion(st.q))return;
  const value=typedValue(raw==null?st.draft:raw);
  if(value==null){
    // A blank Check is not a try. Say so, once the pad is actually taking taps.
    if(canCommit())showPadNote('Type a number first.');
    return;
  }
  const ok=Number(value)===Number(st.q.answers[st.q.correctIndex]);
  // Draft changes only after the attempt is accepted. Writing it first used to
  // wipe a wrong number when Check landed during the arming pause.
  const nextDraft=ok?value:'';
  // choice is null on a typed miss: there is no option index to retire, and
  // reusing one would make the next try look already ruled out.
  // missDraft is set first so the render inside commitAttempt can keep ✗ 99.
  if(!canCommit())return;
  st.missDraft=ok?'':value;
  commitAttempt(ok,ok?st.q.correctIndex:null,nextDraft);
}
export function typeDigit(d,detail){
  if(!st.q||!isTypedQuestion(st.q)||st.cor||st.wildEscape)return;
  if(Date.now()<st.armAt)return;
  if(!/^\d$/.test(d))return;
  // A double-tap is one digit. The second click of a double-click has detail 2.
  if(detail>=2)return;
  clearPadNote();
  if(st.missDraft){st.missDraft='';st.draft='';}
  const cur=/^\d+$/.test(st.draft||'')?st.draft:'';
  // A lone 0 is a placeholder, not a tens digit: 0 then 7 is 7, not 07.
  if(cur==='0')st.draft=d;
  else if(cur.length>=TYPED_MAX_DIGITS)return;
  else st.draft=cur+d;
  paintDraft();
}
export function eraseDigit(){
  if(!st.q||!isTypedQuestion(st.q)||st.cor||st.wildEscape)return;
  if(Date.now()<st.armAt)return;
  if(st.missDraft){st.missDraft='';st.draft='';clearPadNote();paintDraft();return;}
  if(!st.draft)return;
  clearPadNote();
  st.draft=st.draft.slice(0,-1);
  paintDraft();
}
export function paintDraft(){
  const read=document.getElementById('pad-read');
  if(!read){render();return;}
  const d=/^\d+$/.test(st.draft||'')?st.draft:'';
  read.textContent=d||'\u2014';
  read.classList.toggle('empty',!d);
  read.classList.remove('bad');
}
export function handleAnswer(i){
  if(!st.q||st.cor||st.wildEscape)return;
  if(Date.now()<st.armAt)return;        // still arming: ignore the reflex tap
  if(!Number.isInteger(i)||i<0||i>=st.q.answers.length)return;
  if(st.wrong.includes(i))return;       // already ruled out
  commitAttempt(i===st.q.correctIndex,i);
}
export function commitAttempt(ok,choice,nextDraft){
  if(!canCommit())return false;
  // A typed Check passes the readout to keep. It is applied here, after the
  // guard, so a Check the pause ignores leaves the digits where they were.
  if(nextDraft!==undefined)st.draft=nextDraft;
  const firstTry=st.tries===0;
  st.tries++;
  st.sel=choice;st.cor=ok;st.anim=ok?'bk':'sk';
  if(!ok&&choice!=null)st.wrong.push(choice);

  // Only the first attempt scores -- XP, streak, difficulty and catch progress
  // all key off it. A wrong answer used to deal a brand new question, which made
  // guessing a free reroll and left the hint decorative. Now he has to land the
  // question he missed, but landing it late doesn't pay like getting it first go.
  if(firstTry){
    const helped=st.helped;
    // Before the streak moves, so a Rematch he wins lands its bonus alongside
    // whatever the answer itself pays. Help still queues a Rematch; that rule
    // is unchanged. The parent page reads `why` so a helped success is not
    // shown as a miss.
    const clean=ok&&!helped;
    const rematchWon=recordReview(st.q.tmpl,clean)&&!!st.q.rematch;
    if(!clean){
      const queued=findReview(st.q.tmpl);
      if(queued)queued.why=ok&&helped?'help':'miss';
    }
    if(st.q&&st.q.tmpl)notePractice(st.q.tmpl,!ok?'miss':(helped?'help':'right'));
    if(ok&&helped){
      // Asked for help and landed it: the streak is paused, not broken. Nothing
      // that climbs with the streak moves -- not the streak, not the catch pips,
      // not the difficulty tier -- but the promotion run is broken, since needing
      // the hint is a sign this tier isn't comfortable yet.
      // A Gym is the exception: hearts are already the penalty, so help must
      // not wipe the practice run that unlocked the battle.
      const sub=st.stats[st.q.subject];sub.att++;sub.cor++;
      // A review question must not wipe the run it is sitting inside.
      if(st.phase!=='gym'&&!(st.q&&(st.q.bankReview||st.q.warmup)))sub.cs=0;
      if(st.phase==='play'||st.phase==='gym'||st.phase==='trainer'){
        const tm=activeTM();
        if(tm){st.lastXp=XP_WITH_HELP;tm.xp+=st.lastXp;applyLevelUps();}
      }
      if(st.phase!=='gym'&&!(st.q&&(st.q.bankReview||st.q.rematch||st.q.warmup)))applyPlacement(st.q.subject);
    } else if(st.phase==='gym'){
      // Gym answers count toward the subject totals, and nothing else.
      // Misses must not drop a tier, strip a badge, or arm another invite.
      const sub=st.stats[st.q.subject];sub.att++;if(ok)sub.cor++;
    } else {
      updStats(st.q.subject,ok,!!(st.q&&(st.q.bankReview||st.q.rematch)));
    }
    if(st.q&&st.q.warmup)advanceWarmup();
    if(ok&&!helped&&st.q&&st.q.warmup){
      // Flat base XP. The streak ladder, the milestone bonus, and a catch
      // all stay put: a warm-up cannot be farmed into a Gym or a 5-in-a-row.
      const tm=activeTM();
      if(tm&&(st.phase==='play'||st.phase==='gym'||st.phase==='trainer')){st.lastXp=XP_BASE;tm.xp+=st.lastXp;applyLevelUps();}
    } else if(ok&&!helped){
      st.streak++;
      if(st.streak>st.bestStreak){st.bestStreak=st.streak;if(st.streak>=BEST_STREAK_NOTE)st.newRecord=true;}
      const bonus=milestoneBonus(st.streak);
      if(st.phase==='play'||st.phase==='gym'||st.phase==='trainer'){
        const tm=activeTM();
        if(tm){st.lastXp=xpForStreak(st.streak)+bonus;tm.xp+=st.lastXp;applyLevelUps();}
      } else if(st.phase==='wild'&&st.wild){
        st.wild.correctStreak++;
        // A milestone shouldn't be worth less because a wild Pokemon happened to
        // turn up, so the bonus is paid in either phase. A regular wild question
        // has no per-answer XP of its own.
        const tm=activeTM();
        if(tm&&bonus){tm.xp+=bonus;applyLevelUps();}
        st.lastXp=bonus|0;
      }
      if(bonus)st.streakMsg=`${st.streak} in a row! +${bonus} bonus XP!`;
    } else if(!ok&&!(st.q&&st.q.warmup)){
      st.streak=0;
      st.newRecord=false;
      // A miss spends a ball but leaves the catch progress intact; only the last
      // ball running out lets it flee.
      if(st.phase==='wild'&&st.wild){
        st.wild.misses=(st.wild.misses||0)+1;
        if(st.wild.misses>CATCH_MISSES_ALLOWED)st.wildEscape=true;
        st.lastXp=0;
      }
    }
    // Paid in either phase, like a milestone: it's for beating this question, and
    // a wild Pokemon turning up shouldn't make that worth less.
    if(rematchWon){
      const tm=activeTM();
      if(tm){
        tm.xp+=REVIEW.bonus;
        if(st.phase==='play'||st.phase==='gym'||st.phase==='trainer')st.lastXp+=REVIEW.bonus;
        // An evolution already queued will run applyLevelUps itself once it lands.
        if(!st.pendingEvo)applyLevelUps();
      }
      st.rematchMsg=`Rematch won! +${REVIEW.bonus} XP`;
    }
  } else if(ok&&(st.phase==='play'||st.phase==='gym')){
    const tm=activeTM();
    if(tm){st.lastXp=XP_AFTER_HINT;tm.xp+=st.lastXp;applyLevelUps();}
  }

  // Gym hearts move only on the first try, and only when he did it himself.
  // Help, and a correct answer after a miss, leave both hearts alone.
  if(st.phase==='gym'&&st.gym&&!st.gym.over){
    if(firstTry){
      if(ok&&!st.helped)st.gym.lead=Math.max(0,st.gym.lead-1);
      else if(!ok){
        st.gym.kid=Math.max(0,st.gym.kid-1);
        st.gym.timerLeft=null;
        st.gym.deadline=null;
      }
    }
    if(st.gym.lead<=0)finishGymWin();
    else if(st.gym.kid<=0)finishGymLose();
    else if(ok)st.gym.solved=true;
  }

  // Re-arm before the retry: the hint needs reading anyway, and it's what stops
  // a wrong answer from becoming a free rapid-fire second guess.
  if(!ok&&st.phase!=='trainer')st.armAt=Date.now()+PAUSE.retry;
  // Cooldown is practice questions he actually answers, not a reload dealing one.
  if(firstTry&&st.phase==='play'&&!(st.q&&st.q.warmup))tickGymCool();
  noteBattleCount(ok);
  // Only a question asked inside the battle counts as a hit. An intro
  // that just appeared waits for its first question.
  if(st.phase==='trainer'&&st.trainer&&!st.trainer.intro)resolveTrainerAnswer(ok);
  save();
  render();
  // A long answer can leave Next, or the hint, under the Game bar.
  // Bring that one piece into view. Skip it when it is already on screen,
  // and don't move focus — the spoken announcement lives outside this scroller.
  revealAnswer();
}
export function revealAnswer(){
  const main=document.getElementById('app-main');
  const nav=document.getElementById('bottom-nav');
  if(!main||!nav)return;
  const nxt=document.getElementById('nxt');
  const hint=document.querySelector('#game .qcard .result-msg, #game .qcard .gym-hint');
  const target=nxt||hint;
  if(!target)return;
  const tr=target.getBoundingClientRect();
  if(tr.width<1||tr.height<1)return;
  const nr=nav.getBoundingClientRect();
  const mr=main.getBoundingClientRect();
  if(tr.top>=mr.top-0.5&&tr.bottom<=nr.top+0.5)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduce?'auto':'smooth'});
}

export function flashHangOn(el){
  if(!el)return;
  const old=el.querySelector('.hang-on');
  if(old)old.remove();
  const n=document.createElement('span');
  n.className='hang-on show';
  n.textContent='Hang on a second';
  el.appendChild(n);
  setTimeout(()=>{if(n.parentNode)n.remove();},1200);
}
export function hideMoments(){
  setMomentGen(momentGen+1);
  ['catch-overlay','evo-overlay','pick-overlay','welcome-overlay'].forEach(id=>{
    const ov=document.getElementById(id);
    if(!ov)return;
    ov.classList.remove('active');
    ov.style.cssText='';
    if(id==='welcome-overlay')ov.setAttribute('aria-hidden','true');
  });
}
export function histState(screen){
  const state={pkq:screen,n:hist.length};
  if(screen==='who-form'||screen==='new-starter'){
    state.whoMode=screen==='new-starter'?'create':whoMode;
    state.editId=whoDraft.editId;
    state.name=whoDraft.name;
    state.avatar=whoDraft.avatar;
  }
  return state;
}
export function histPush(screen){
  if(!navReady||navSilent)return;
  if(hist[hist.length-1]===screen)return;
  // The new-trainer form is already left behind once a name is saved.
  // Replace it so one Back returns to who's playing. A brand-new trainer
  // is sitting on the subject chooser, so Forward must return there and
  // not deal a question.
  if(hist[hist.length-1]==='who-form'&&(screen==='game'||screen==='subject')){
    const landed=st.phase==='subject'?'subject':screen;
    hist[hist.length-1]=landed;
    try{history.replaceState(histState(landed),'');}catch(e){}
    return;
  }
  hist.push(screen);
  try{history.pushState(histState(screen),'');}catch(e){}
}
export function histDropIf(screen){
  if(!navReady||navSilent)return;
  if(hist[hist.length-1]!==screen)return;
  hist.pop();
  setNavLock(true);
  try{history.back();}catch(e){setNavLock(false);}
}
export function histToWho(){
  if(!navReady||navSilent)return;
  const at=hist.lastIndexOf('who');
  if(at<0){
    setHist(['who']);
    try{history.replaceState({pkq:'who',n:1},'');}catch(e){}
    return;
  }
  if(at===hist.length-1)return;
  const drop=hist.length-1-at;
  setHist(hist.slice(0,at+1));
  setNavLock(true);
  try{history.go(-drop);}catch(e){setNavLock(false);}
}
export function closePickers(){
  if(st.phase==='subject'){st.phase=st.subjectReturn||'play';st.subjectReturn=null;}
  if(st.phase==='switch'){st.phase=st.switchReturn||'play';st.switchReturn=null;}
}
export function applyHistory(screen,extra){
  hideMoments();
  if(screen==='who'){
    if(addingTrainer)restoreParkedTrainer();
    setWhoMode('list');
    setPendingDelete(null);
    setWhoDraft({name:'',avatar:null,editId:null});
    pauseGymTimer();
    if(activeKid())captureActive();
    setView('who');
    renderWho();
    return;
  }
  if(screen==='who-form'){
    pauseGymTimer();
    if(addingTrainer){
      const name=(extra&&extra.name)||whoDraft.name||'';
      restoreParkedTrainer();
      setWhoMode((extra&&extra.whoMode)||'create');
      setWhoDraft({name,avatar:null,editId:(extra&&extra.editId)||null});
      setView('who');
      renderWho();
      return;
    }
    const mode=extra&&extra.whoMode;
    if(mode==='edit'||mode==='create'){
      setWhoMode(mode);
      setWhoDraft({name:(extra.name||''),avatar:extra.avatar||null,editId:extra.editId||null});
    }
    setView('who');
    renderWho();
    return;
  }
  if(screen==='new-starter'){
    pauseGymTimer();
    setWhoMode('create');
    setWhoDraft({name:(extra&&extra.name)||whoDraft.name||'',avatar:null,editId:null});
    if(!addingTrainer)openStarterForNewTrainer();
    else{setView('game');render();}
    return;
  }
  if(screen==='parent'){
    if(view!=='parent'){
      setViewBeforeParent((view==='who'||view==='pdx')?view:'game');
      setParentUnlocked(false);
      setParentQuiz(null);
      setParentMsg('');
      setParentDraft('');
      if(activeKid()){captureActive();writeRoster();}
      setView('parent');
      renderParent();
    }
    return;
  }
  if(screen==='pdx'){closePickers();switchView('pdx');return;}
  if(screen==='subject'){
    setView('game');
    if(!multiSubject()){
      if(st.phase==='subject'){
        st.phase=st.subjectReturn||'play';
        st.subjectReturn=null;
      }
      showGameChrome();
      if((st.phase==='play'&&!st.q)||(st.phase==='gym'&&st.gym&&!st.q))bootInto();
      else render();
      return;
    }
    if(st.phase!=='subject'){
      st.subjectReturn=st.phase==='switch'?(st.switchReturn||'play'):st.phase;
      st.phase='subject';
    }
    showGameChrome();
    render();
    return;
  }
  if(screen==='switch'){
    setView('game');
    if(st.phase!=='switch'){
      st.switchReturn=st.phase==='subject'?(st.subjectReturn||'play'):st.phase;
      st.phase='switch';
    }
    showGameChrome();
    render();
    return;
  }
  closePickers();
  setView('game');
  if(unreadableActive&&!addingTrainer&&activeKid()){renderRecover();return;}
  showGameChrome();
  if((st.phase==='play'&&!st.q)||(st.phase==='gym'&&st.gym&&!st.q))bootInto();
  else{render();if(st.phase==='gym')armGymTimer();}
}
export function onPopState(e){
  if(navLock){setNavLock(false);return;}
  const screen=e.state&&e.state.pkq;
  if(!screen)return;
  const n=e.state.n|0;
  if(n>0&&n<hist.length)setHist(hist.slice(0,n));
  else if(n===hist.length+1)hist.push(screen);
  else if(n>0)hist[n-1]=screen;
  setNavSilent(true);
  try{applyHistory(screen,e.state);}finally{setNavSilent(false);}
}
export function installHistory(){
  setHist(view==='who'?['who']:['who','game']);
  try{
    history.replaceState({pkq:hist[0],n:1},'');
    if(hist.length>1)history.pushState({pkq:'game',n:2},'');
  }catch(e){}
  setNavReady(true);
  window.addEventListener('popstate',onPopState);
}

export function setPlayStarterReveal(v){playStarterReveal=v;}
export function setRender(v){render=v;}
export function setPlayEvolution(v){playEvolution=v;}
export function setChoosePickedStarter(v){choosePickedStarter=v;}
