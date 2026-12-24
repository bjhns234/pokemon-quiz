import {describe, test} from 'node:test';
import assert from 'node:assert/strict';
import {
  masterySnapshot,
  placementTarget,
  skillStatus,
  pruneLog,
  parseProven,
  migrateProven,
  accuracyFailed,
} from '../src/mastery.js';
import {localISO} from '../src/log.js';

function isoDaysAgo(n){
  const d=new Date();
  d.setDate(d.getDate()-n);
  return localISO(d);
}

function tapeLog(days){
  const log={};
  days.forEach(({ago,seq})=>{
    const day=isoDaysAgo(ago);
    log[day]={'math|@|3':seq,'math|@|3|n':seq.length};
  });
  return log;
}

describe('mastery and placement',()=>{
  test('a Gym opens only from a real tape with 30 tries, two qualifying days, and 85%',()=>{
    const ones='1'.repeat(15);
    const snap=masterySnapshot(tapeLog([{ago:2,seq:ones},{ago:1,seq:ones}]),'math',3);
    assert.equal(snap.fromTape,true);
    assert.equal(snap.att,30);
    assert.equal(snap.qualified,2);
    assert.equal(snap.open,true);
  });

  test('skill totals without a tape cannot open a Gym',()=>{
    const log={
      [isoDaysAgo(2)]:{'math|Adding|3':[15,15,0]},
      [isoDaysAgo(1)]:{'math|Adding|3':[15,15,0]},
    };
    const snap=masterySnapshot(log,'math',3);
    assert.equal(snap.fromTape,false);
    assert.equal(snap.open,false);
  });

  test('Solid on the Parents page needs 10 tries, 85%, and two days inside 14 days',()=>{
    assert.equal(skillStatus(9,9,2),'New');
    assert.equal(skillStatus(10,9,1),'Practicing');
    assert.equal(skillStatus(10,9,2),'Solid');
    assert.equal(skillStatus(20,16,2),'Practicing');
  });

  test('the rolling log drops days older than 30',()=>{
    const log={
      [isoDaysAgo(31)]:{'math|@|3':'11111','math|@|3|n':5},
      [isoDaysAgo(2)]:{'math|@|3':'11111','math|@|3|n':5},
    };
    const pruned=pruneLog(log);
    assert.equal(pruned[isoDaysAgo(31)],undefined);
    assert.ok(pruned[isoDaysAgo(2)]);
  });

  test('a previously proved tier stays after the 30-day window ages out',()=>{
    const stats={math:{level:3}};
    const proven=parseProven({math:3});
    const next=placementTarget(stats,{},'math',proven);
    assert.equal(next,3);
  });

  test('placement drops to the first unproved tier when the current tape is not solid',()=>{
    const stats={math:{level:3}};
    const log=tapeLog([{ago:2,seq:'00000'},{ago:1,seq:'00000'}]);
    const next=placementTarget(stats,log,'math',{math:0});
    assert.equal(next,1);
  });

  test('accuracy under 85% after 30 taped tries is a failed tape',()=>{
    const seq='1'.repeat(20)+'0'.repeat(10);
    const snap=masterySnapshot(tapeLog([{ago:2,seq:seq.slice(0,15)},{ago:1,seq:seq.slice(15)}]),'math',3);
    assert.equal(snap.total,30);
    assert.equal(accuracyFailed(snap),true);
    assert.equal(snap.open,false);
  });

  test('migrateProven keeps the higher of saved proven and a currently solid tape',()=>{
    const ones='1'.repeat(15);
    const log=tapeLog([{ago:2,seq:ones},{ago:1,seq:ones}]);
    const proven=migrateProven({math:1},log,{math:{level:3}});
    assert.equal(proven.math,3);
  });
});
