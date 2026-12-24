import {describe, test} from 'node:test';
import assert from 'node:assert/strict';
import {SAVE_V, SAVE_KEY, parseGameSave} from '../src/save.js';
import {QB} from '../src/questions.js';

function baseSave(extra={}){
  return {
    v:1,
    starter:0,
    activeIdx:0,
    team:[{num:'#001',level:7,xp:3}],
    dex:['#001'],
    stats:{
      math:{cor:5,att:6,level:2,cs:1,ws:0},
      reading:{cor:0,att:0,level:1,cs:0,ws:0},
      science:{cor:0,att:0,level:1,cs:0,ws:0},
    },
    ...extra,
  };
}

describe('save format',()=>{
  test('SAVE_V stays 1 and the storage key stays pkq-save',()=>{
    assert.equal(SAVE_V,1);
    assert.equal(SAVE_KEY,'pkq-save');
  });

  test('a payload with the wrong version is rejected',()=>{
    assert.equal(parseGameSave({...baseSave(),v:2}),null);
    assert.equal(parseGameSave({...baseSave(),v:0}),null);
    assert.equal(parseGameSave(null),null);
    assert.equal(parseGameSave('nope'),null);
  });

  test('an unreadable payload with no usable team is rejected',()=>{
    assert.equal(parseGameSave(baseSave({team:[{num:'#999',level:12,xp:4}]})),null);
    assert.equal(parseGameSave(baseSave({team:[]})),null);
  });

  test('legacy settings.grade is ignored and every trainer loads as Auto',()=>{
    const parsed=parseGameSave(baseSave({settings:{grade:3},grade:3}));
    assert.ok(parsed);
    assert.equal(parsed.grade,0);
    assert.equal(parsed.stats.math.level,1);
  });

  test('duplicate Pokemon merge to one per family and colour, keeping the stronger copy',()=>{
    const parsed=parseGameSave(baseSave({
      activeIdx:3,
      team:[
        {num:'#001',level:7,xp:3},
        {num:'#058',level:20,xp:0},
        {num:'#059',level:40,xp:5},
        {num:'#059',level:35,xp:0},
        {num:'#059',level:12,xp:0,shiny:true},
      ],
    }));
    assert.ok(parsed);
    assert.deepEqual(parsed.team.map(t=>[t.pi,t.level,!!t.shiny]),[
      [parsed.team[0].pi,7,false],
      [parsed.team[1].pi,40,false],
      [parsed.team[2].pi,12,true],
    ]);
    assert.equal(parsed.team[parsed.activeIdx].level,40);
    assert.equal(parsed.team.filter(t=>t.shiny).length,1);
  });

  test('Roots reviewCount is restored from the save',()=>{
    const parsed=parseGameSave(baseSave({reviewCount:{math:2,roots:4,reading:0,science:0}}));
    assert.ok(parsed);
    assert.equal(parsed.reviewCount.roots,4);
    assert.equal(parsed.reviewCount.math,2);
  });

  test('a saved Rematch whose question text no longer matches is dropped',()=>{
    const stem=QB.math[1][0][0];
    const parsed=parseGameSave(baseSave({
      review:[
        {sub:'math',lv:1,idx:0,q:stem,wins:1},
        {sub:'math',lv:1,idx:1,q:'a question that has since been rewritten',wins:0},
      ],
    }));
    assert.ok(parsed);
    assert.equal(parsed.review.length,1);
    assert.equal(parsed.review[0].idx,0);
    assert.equal(parsed.review[0].wins,1);
  });
});
