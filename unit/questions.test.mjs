import {describe, test} from 'node:test';
import assert from 'node:assert/strict';
import {QB, itemFor, parseMathVisual, visualFits, mathVisualSpec, serveQuestion, fillQuestion} from '../src/questions.js';

function all(){
  const out=[];
  for(const sub of Object.keys(QB))
    for(const lv of Object.keys(QB[sub]))
      QB[sub][lv].forEach((q,i)=>out.push({at:`${sub} tier ${lv} #${i}`,sub,lv:+lv,idx:i,q}));
  return out;
}

describe('question banks and picture hints',()=>{
  test('every subject has questions at every tier from 1 up',()=>{
    for(const sub of ['math','reading','science','roots']){
      const tiers=Object.keys(QB[sub]).map(Number).sort((a,b)=>a-b);
      assert.equal(tiers[0],1,sub);
      tiers.forEach((t,i)=>{
        assert.equal(t,i+1,`${sub} skips a tier`);
        assert.ok(QB[sub][t].length>0,`${sub} tier ${t} is empty`);
      });
    }
  });

  test('every question has a stem, 4 unique options, a valid answer, a cheer and a hint',()=>{
    for(const {at,q} of all()){
      assert.equal(q.length,5,at);
      const [stem,opts,idx,cheer,hint]=q;
      for(const s of [stem,cheer,hint])assert.equal(typeof s==='string'&&s.trim().length>0,true,at);
      assert.equal(opts.length,4,at);
      for(const o of opts)assert.equal(typeof o==='string'&&o.trim().length>0,true,at);
      assert.equal(new Set(opts).size,opts.length,at);
      assert.equal(Number.isInteger(idx)&&idx>=0&&idx<opts.length,true,`${at}: answer index ${idx}`);
    }
  });

  test('no tier repeats the same question stem',()=>{
    for(const sub of Object.keys(QB))for(const lv of Object.keys(QB[sub])){
      const seen=new Map();
      QB[sub][lv].forEach((q,i)=>{
        const sig=q[0]+' | '+[...q[1]].sort().join(' / ');
        assert.equal(seen.has(sig),false,`${sub} tier ${lv} #${i} repeats #${seen.get(sig)}`);
        seen.set(sig,i);
      });
    }
  });

  test('word-problem picture hints match the object named in the stem',()=>{
    assert.equal(itemFor('Pikachu has 2 berries. Gets 3 more.'),'berry');
    assert.equal(itemFor('{P} found 4 apples.'),'apple');
    assert.equal(itemFor('There are 3 cookies left.'),'cookie');
    assert.equal(itemFor('She picked 5 flowers.'),'flower');
    assert.equal(itemFor('He earned 6 coins.'),'coin');
    assert.equal(itemFor('2 Poke Balls are in the bag.'),'ball');
    assert.equal(itemFor('How many eggs?'),'egg');
  });

  test('a berry word problem draws berries, and the parsed picture fits the stem',()=>{
    const row=all().find(({q})=>/berr/i.test(q[0])&&parseMathVisual(q[0]));
    assert.ok(row,'expected a berry word problem the picture parser understands');
    const parsed=parseMathVisual(row.q[0]);
    assert.ok(parsed);
    assert.equal(visualFits(parsed),true);
    const served=serveQuestion(row.sub,row.lv,row.idx,'Pikachu');
    const spec=mathVisualSpec(served);
    assert.ok(spec);
    assert.equal(spec.item,'berry');
    assert.equal(spec.op,parsed.op);
  });

  test('serveQuestion keeps the authored answer after shuffling options',()=>{
    const raw=QB.math[1][0];
    const served=serveQuestion('math',1,0,'Pikachu');
    assert.equal(served.answers[served.correctIndex],raw[1][raw[2]].replace(/\{P\}/g,'Pikachu'));
    assert.equal(new Set(served.answers).size,4);
    const filled=fillQuestion(served.tmpl,'Eevee');
    assert.equal(filled.answers[filled.correctIndex],raw[1][raw[2]].replace(/\{P\}/g,'Eevee'));
  });
});
