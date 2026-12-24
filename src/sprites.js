// sprites module, split from index.html. Behavior is unchanged.
import { nextGymLeader } from './gym.js';
import { LINES, PKM, dexId, piByName, spriteURL } from './pokemon.js';
import { st } from './state.js';
import { activeTM } from './save.js';


// Shiny sprites are deliberately NOT preloaded: 237 extra fetches to cover a
// comparatively rare event would cost every player bandwidth up front.
// They load on demand, which is also why the overlays set .src before animating.
export const PRELOADED_SPRITES=new Set();
export function preloadSprite(pi,shiny){
  if(pi==null||!PKM[pi])return;
  const id=dexId(pi);
  const key=(shiny?'s':'r')+id;
  if(PRELOADED_SPRITES.has(key))return;
  PRELOADED_SPRITES.add(key);
  const i=new Image();
  i.src=spriteURL(id,!!shiny);
}
export function preloadNeeded(){
  if(typeof st!=='undefined'&&st&&st.team&&st.team.length){
    const tm=typeof activeTM==='function'?activeTM():st.team[st.activeIdx|0];
    if(tm)preloadSprite(tm.pi,!!tm.shiny);
  }else{
    LINES.forEach(line=>preloadSprite(line[0],false));
  }
  if(typeof nextGymLeader==='function'&&typeof st!=='undefined'&&st){
    const pi=piByName(nextGymLeader());
    if(pi>=0)preloadSprite(pi,false);
  }
}
