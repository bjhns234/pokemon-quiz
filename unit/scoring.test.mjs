import {describe, test} from 'node:test';
import assert from 'node:assert/strict';
import {
  xpForStreak,
  milestoneBonus,
  shinyChance,
  SHINY_BASE_CHANCE,
  SHINY_STREAK_CAP,
  SHINY_STREAK_STEP,
  XP_BASE,
  XP_STREAK_STEP,
  XP_STREAK_CAP,
  XP_WITH_HELP,
  XP_AFTER_HINT,
  REVIEW,
  canAskForHelp,
  applyReview,
  rematchDue,
} from '../src/scoring.js';

describe('scoring, help, and Rematches',()=>{
  test('the streak ladder pays 15 at streak 1 and caps at streak 7',()=>{
    assert.equal(xpForStreak(1),XP_BASE+XP_STREAK_STEP);
    assert.equal(xpForStreak(1),15);
    assert.equal(xpForStreak(7),XP_BASE+XP_STREAK_STEP*XP_STREAK_CAP);
    assert.equal(xpForStreak(7),45);
    assert.equal(xpForStreak(20),xpForStreak(7));
  });

  test('milestone bonuses fire on the listed streaks only',()=>{
    assert.equal(milestoneBonus(5),50);
    assert.equal(milestoneBonus(10),100);
    assert.equal(milestoneBonus(6),0);
  });

  test('shiny odds start at 1 in 30 and stop climbing at the streak cap',()=>{
    assert.equal(shinyChance(0),SHINY_BASE_CHANCE);
    assert.equal(shinyChance(5),SHINY_BASE_CHANCE+SHINY_STREAK_STEP*5);
    const cap=SHINY_BASE_CHANCE+SHINY_STREAK_STEP*SHINY_STREAK_CAP;
    assert.equal(shinyChance(SHINY_STREAK_CAP),cap);
    assert.equal(shinyChance(SHINY_STREAK_CAP+20),cap);
    assert.ok(Math.abs(cap-1/6)<0.002);
  });

  test('Ask for help is only offered before the first attempt',()=>{
    const open={q:{hint:'Count'},tries:0,helped:false,cor:false,wildEscape:false};
    assert.equal(canAskForHelp(open),true);
    assert.equal(canAskForHelp({...open,tries:1}),false);
    assert.equal(canAskForHelp({...open,helped:true}),false);
    assert.equal(canAskForHelp({...open,cor:true}),false);
    assert.equal(canAskForHelp({...open,wildEscape:true}),false);
    assert.equal(canAskForHelp({...open,q:null}),false);
    assert.equal(XP_WITH_HELP,XP_BASE);
    assert.equal(XP_AFTER_HINT,2);
  });

  test('a miss queues a Rematch after the short gap, and two clean wins retire it',()=>{
    const tmpl={sub:'math',lv:1,idx:0};
    let review=[];
    let next=applyReview(review,tmpl,false,1);
    review=next.review;
    assert.equal(review.length,1);
    assert.equal(review[0].wins,0);
    assert.equal(review[0].due,1+REVIEW.gap);

    next=applyReview(review,tmpl,true,1+REVIEW.gap);
    review=next.review;
    assert.equal(next.retired,false);
    assert.equal(review[0].wins,1);
    assert.equal(review[0].due,1+REVIEW.gap+REVIEW.long);

    next=applyReview(review,tmpl,true,review[0].due);
    assert.equal(next.retired,true);
    assert.equal(next.review.length,0);
  });

  test('a clean first try does not queue a Rematch that was never missed',()=>{
    const next=applyReview([],{sub:'math',lv:1,idx:0},true,1);
    assert.equal(next.review.length,0);
    assert.equal(next.retired,false);
  });

  test('a due Rematch waits if another Rematch was served inside the gap',()=>{
    const review=[{sub:'math',lv:1,idx:0,wins:0,due:5}];
    assert.equal(rematchDue(review,5,null,REVIEW.gap,'math',()=>true),review[0]);
    assert.equal(rematchDue(review,5,4,REVIEW.gap,'math',()=>true),null);
    assert.equal(rematchDue(review,4,null,REVIEW.gap,'math',()=>true),null);
  });
});
