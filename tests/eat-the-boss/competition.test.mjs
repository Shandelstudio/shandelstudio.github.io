import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../../static/play/eat-the-boss/engine.js';

const rivals='office-rivals',duel='poopminton';
const tick=(g,seconds,input={})=>{
 for(let n=0;n<Math.round(seconds/.02);n++)g.update(.02,input);
};
function ready(id){
 const g=new Game(()=>.5);
 g.startChallenge(id);
 tick(g,3);
 return g;
}

test('both rooms start independently, countdown and pause are excluded from each 90-second round',()=>{
 for(const id of [rivals,duel]){
  const g=ready(id),match=g.competition;
  assert.equal(g.challengeReady,0);assert.equal(g.elapsed,0);
  assert.equal(match.remaining,90);assert.equal(match.round,1);
  assert.equal(g.review,null);assert.equal(g.shots.length+g.drops.length,0);
  tick(g,45);
  assert.equal(g.state,'playing');assert.ok(Math.abs(match.remaining-45)<1e-7);
  const paused=JSON.stringify(g);
  g.state='paused';tick(g,5,{direction:1});assert.equal(g.shoot(),false);
  g.state='playing';assert.equal(JSON.stringify(g),paused);
  tick(g,44.98);assert.equal(g.state,'playing');
  assert.ok(match.remaining>0);assert.equal(match.outcome,null);
  tick(g,.02);assert.equal(match.remaining,0);
  assert.equal(g.state,'gameover');assert.equal(match.outcome,'loss');
  assert.equal(g.shoot(),false);
  tick(g,3);
  for(const type of ['gameover','fired'])assert.equal(g.events.filter(e=>e.type===type).length,1);
  g.startChallenge(id);
  assert.equal(g.competition.round,1);assert.equal(g.competition.outcome,null);
  assert.ok(g.competition.scores.every(s=>s===0));assert.equal(g.competition.previousScores,null);
  g.startChallenge();assert.equal(g.competition,null);assert.equal(g.lives,3);
  g.start(2,550);assert.equal(g.competition,null);assert.equal(g.score,550);
 }
});

test('closest employee alone gets the catch, missed drops stain the floor and cost nobody a heart',()=>{
 const g=ready(rivals),c=g.competition;
 g.spawnClock=999;
 const drop=x=>g.drops.push({type:'poop',x,y:g.catchY-2,vx:0,vy:300});
 for(const x of [g.x,...c.bots.map(b=>b.x)])drop(x);
 tick(g,.02);assert.deepEqual(c.scores,[1,1,1]);assert.equal(g.drops.length,0);
 g.x=c.bots[0].x+16;
 drop(c.bots[0].x+4);tick(g,.02);assert.deepEqual(c.scores,[1,2,1]);
 drop(g.x-3);tick(g,.02);assert.deepEqual(c.scores,[2,2,1]);
 const lives=g.lives;
 drop(280);tick(g,.5);assert.equal(g.messes.length,1);assert.deepEqual(c.scores,[2,2,1]);
 assert.equal(g.lives,lives);assert.equal(g.score,0);assert.equal(g.quota,0);assert.equal(g.shoot(),false);
});

function contestedCatch(g,offset){
 const [may,max]=g.competition.bots;
 may.x=may.target=g.x-4;
 max.x=max.target=g.x+4;
 g.spawnClock=999;
 g.drops.push({type:'poop',x:g.x+offset,y:g.catchY-2,vx:0,vy:200});
 tick(g,.02);
}

test('overlapping employees give exactly one catch, animation and score to the nearest mouth',()=>{
 for(const [actor,offset] of [[0,1],[1,-3],[2,3]]){
  const g=ready(rivals),c=g.competition;
  assert.equal(c.lastCatch,null);
  contestedCatch(g,offset);
  const feedback={actor,time:g.time};
  assert.deepEqual(c.lastCatch,feedback);
  assert.deepEqual([g,...c.bots].map(p=>p.gulp>0),[0,1,2].map(i=>i===actor));
  // The scorer stays identified after the characters separate, even across a pause.
  tick(g,.2,{direction:1});
  g.state='paused';const pausedAt=g.time;tick(g,2);
  assert.equal(g.time,pausedAt);assert.deepEqual(c.lastCatch,feedback);
  g.state='playing';tick(g,.5);assert.deepEqual(c.lastCatch,feedback);
  tick(g,.04);assert.equal(c.lastCatch,null);
  assert.deepEqual(c.scores,[0,1,2].map(i=>Number(i===actor)));
  assert.deepEqual(g.events.filter(e=>e.type==='catch').map(e=>e.actor),[actor]);
  assert.equal(g.drops.length,0);
 }
});

test('a tie clears the previous catch before the next Office Rivals countdown',()=>{
 const g=ready(rivals);
 g.competition.remaining=.04;
 contestedCatch(g,-3);
 assert.equal(g.competition.lastCatch.actor,1);
 tick(g,.02);
 assert.equal(g.competition.round,2);
 assert.deepEqual(g.competition.previousScores,[0,1,0]);
 assert.equal(g.competition.lastCatch,null);
});

test('Rivals gives each tie priority, but second and third place both lose without a tie',()=>{
 const g=ready(rivals);
 for(const scores of [[4,4,1],[2,4,2],[3,3,3]]){
  const c=g.competition;c.scores=scores;c.remaining=.02;
  tick(g,.02);const next=g.competition;
  assert.equal(g.state,'playing');assert.equal(next.round,c.round+1);
  assert.deepEqual(next.previousScores,scores);assert.deepEqual(next.scores,[0,0,0]);
  assert.equal(next.remaining,90);assert.equal(g.challengeReady,4);
  tick(g,4);assert.equal(next.remaining,90);assert.equal(g.challengeReady,0);
 }
 assert.equal(g.events.filter(e=>e.type==='roundTie').length,3);
 assert.equal(g.events.some(e=>e.type==='gameover'),false);
 for(const [scores,result] of [[[7,6,6],'win'],[[4,2,6],'loss'],[[3,6,6],'loss']]){
  const round=ready(rivals);
  round.competition.scores=scores;round.competition.remaining=.02;
  tick(round,.02);assert.equal(round.competition.outcome,result);
  assert.deepEqual(round.competition.scores,scores);
 }
});

test('Rivals keeps both bots active and the boss drops only poop over a full round',()=>{
 const g=ready(rivals);
 tick(g,90);
 const throws=g.events.filter(e=>e.type==='release');
 assert.ok(throws.length>=70);assert.ok(throws.every(e=>e.itemType==='poop'));
 assert.ok(g.competition.scores.slice(1).every(s=>s>10));
 assert.ok(g.competition.scores.reduce((n,s)=>n+s,0)<=throws.length);
});

test('Poopminton shooting uses a cooldown, scores once per impact and permits dodging',()=>{
 const g=new Game(()=>.5);g.startChallenge(duel);
 assert.equal(g.shoot(),false);tick(g,3);
 assert.equal(g.shoot(),true);assert.equal(g.shoot(),false);
 assert.equal(g.shots.length,1);assert.equal(g.shots[0].owner,0);
 tick(g,.5);assert.equal(g.shoot(),false);tick(g,.18);
 assert.deepEqual(g.competition.scores,[1,0]);assert.ok(g.competition.bots[0].hitTime>0);
 assert.equal(g.shoot(),true);
 tick(g,.56);assert.ok(g.shots.some(s=>s.owner===1));
 tick(g,1,{targetX:460});assert.deepEqual(g.competition.scores,[2,0]);
 tick(g,1.7);assert.deepEqual(g.competition.scores,[2,1]);
 assert.equal(g.events.filter(e=>e.type==='bossHit').length,2);
 assert.equal(g.events.filter(e=>e.type==='damage').length,1);
});

test('each tied Poopminton round starts fresh with a more capable opponent',()=>{
 const g=ready(duel);
 for(let i=1;i<=4;i++){
  const c=g.competition,before=c.bots[0];c.remaining=.02;c.scores=[5,5];
  assert.equal(g.shoot(),true);tick(g,.02);
  const next=g.competition,after=next.bots[0];
  assert.equal(next.round,i+1);assert.equal(g.shoot(),false);assert.equal(g.shots.length,0);
  assert.ok(after.speed>before.speed&&after.delay<before.delay&&after.spread<before.spread);
  assert.ok(after.dodgeChance>before.dodgeChance);assert.deepEqual(next.scores,[0,0]);
  tick(g,4);assert.equal(next.remaining,90);
 }
 // The fifth-round opponent now dodges a centered throw with this fixed seed.
 g.competition.scores=[6,5];g.competition.remaining=1;g.shoot();tick(g,1);
 assert.deepEqual(g.competition.scores,[6,5]);
 assert.equal(g.state,'gameover');assert.equal(g.competition.outcome,'win');
});

test('Poopminton preserves shot direction and time to opponent after resizing midflight',()=>{
 const g=ready(duel);
 g.shoot();tick(g,.25);
 const remaining=s=>((s.owner?g.height-65:66)-s.y)/s.vy;
 for(const h of [1120,420,820]){
  const shot=g.shots[0],before=remaining(shot);
  g.resize(h);assert.ok(Math.abs(remaining(shot)-before)<1e-8);
 }
 tick(g,1.1);assert.deepEqual(g.competition.scores,[1,0]);
 const shot=g.shots[0];assert.equal(shot.owner,1);
 const before=remaining(shot);g.resize(1040);
 assert.ok(Math.abs(remaining(shot)-before)<1e-8);
 tick(g,.8);assert.deepEqual(g.competition.scores,[1,1]);
});
