import {hitsEmployee} from './challenges.js';

const ROUND_SECONDS=90;
export const CATCH_DURATION=.72;
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
const decay=(timer,dt)=>Math.max(0,timer-dt);
const competitor=x=>({x,walk:0,throwTime:0,hitTime:0,cooldown:0,gulp:0,windup:0,target:x});

// Each tied round starts with a clean playfield and its own score.
export function startRound(g,width){
 const last=g.competition,round=last?last.round+1:1;
 const rivals=g.challengeId==='office-rivals';
 const bots=rivals?[competitor(width*.25),competitor(width*.75)]:[competitor(width/2)];
 const skill=1-Math.exp(-(round-1)/3);
 if(!rivals){
  Object.assign(bots[0],{cooldown:1.2,moveTimer:0,speed:196+105*skill,
   delay:1.25-.46*skill,spread:48-32*skill,dodgeChance:.24+.49*skill});
 }
 g.competition={round,remaining:ROUND_SECONDS,outcome:null,scores:rivals?[0,0,0]:[0,0],
  previousScores:last?.scores??null,bots,lastCatch:null,throwTime:0,hitTime:0,cooldown:0};
 g.challengeReady=last?4:3;
 g.x=g.bossX=width/2;g.walk=g.bossWalk=g.gulp=g.windup=g.release=g.spawnCount=g.missedCount=0;
 g.drops=[];g.shots=[];g.particles=[];g.messes=[];g.pendingDrop=null;g.spawnClock=.15;
 if(last)g.event('roundTie');
}

export function updateCompetition(g,dt,oldX,width){
 const c=g.competition;
 dt=Math.min(dt,c.remaining);
 c.remaining-=dt;g.elapsed+=dt;
 if(g.challengeId==='office-rivals')updateRivals(g,dt,oldX,width);
 else updateDuel(g,dt,oldX,width);
 if(c.remaining>1e-8)return;
 c.remaining=0;
 const [player,...others]=c.scores;
 // A tie with either colleague takes precedence, even if a third score is higher.
 if(others.includes(player)){startRound(g,width);return;}
 c.outcome=player>Math.max(...others)?'win':'loss';
 g.state='gameover';g.failureTime=0;g.fired=false;g.pendingDrop=null;g.windup=g.release=0;
 g.drops=[];g.shots=[];g.event('gameover','',{outcome:c.outcome});
}

function move(bot,dt,speed){
 bot.walk=clamp(bot.target-bot.x,-speed*dt,speed*dt);
 bot.x+=bot.walk;
}

function releaseDrop(g,width){
 const d=g.pendingDrop;
 d.x=g.bossX+28;d.y=100;
 d.vy=(g.catchY-d.y)/d.flight;
 d.vx=(d.landing-d.x)/d.flight;
 d.rotation=(g.random()-.5)*.4;d.phase=g.random()*Math.PI*2;
 g.drops.push(d);g.pendingDrop=null;g.spawnCount++;g.release=.38;g.releaseType=d.type;
 g.event('release','',{x:d.x,y:d.y,itemType:d.type});
 // Prefer the coworker on the landing side. A run-up takes time and can miss.
 const nearest=d.landing<width/2?0:1;
 const challenger=g.random()<.9?nearest:1-nearest;
 g.competition.bots.forEach((bot,i)=>{
  const home=width*(i ? .80 : .20);
  if(i!==challenger){
   bot.decision=null;bot.target=home;bot.speed=200;
   return;
  }
  const target=clamp(d.landing+(g.random()-.5)*46,40,width-40);
  const speed=295+g.random()*85;
  const travel=Math.abs(target-bot.x)/speed;
  bot.decision={delay:Math.max(.18,d.flight-travel-.05-g.random()*.16),target,speed};
 });
}

function updateRivals(g,dt,oldX,width){
 const c=g.competition;
 if(c.lastCatch&&g.time-c.lastCatch.time>=CATCH_DURATION)c.lastCatch=null;
 g.spawnClock-=dt;
 const previous=g.bossX;
 if(!g.pendingDrop&&g.release<.22){
  const target=width/2-28+Math.sin(g.time*1.82)*176;
  g.bossX+=clamp(target-g.bossX,-480*dt,480*dt);
 }
 g.bossWalk=g.bossX-previous;
 if(!g.pendingDrop&&g.spawnClock<=0&&c.remaining>1.62){
  const x=g.bossX+28,landing=clamp(x+(g.random()-.5)*256,40,width-40);
  const flight=.86+g.random()*.18;
  g.pendingDrop={type:'poop',landing,flight};g.windup=.46;
  g.spawnClock=flight+.04+g.random()*.06;
 }
 if(g.pendingDrop){g.windup=decay(g.windup,dt);if(!g.windup)releaseDrop(g,width);}
 for(const bot of c.bots){
  bot.gulp=decay(bot.gulp,dt);
  if(bot.decision&&(bot.decision.delay-=dt)<=0){
   bot.target=bot.decision.target;bot.speed=bot.decision.speed;bot.decision=null;
  }
  move(bot,dt,bot.speed??0);
 }
 for(let i=g.drops.length-1;i>=0;i--){
  const d=g.drops[i],x=d.x,y=d.y;
  d.x+=d.vx*dt;d.y+=d.vy*dt;
  if(y<g.catchY&&d.y>=g.catchY){
   // Move aside between catches and leave the next drop's landing spot visible.
   c.bots.forEach((b,index)=>{b.target=width*(index ? .8 : .2);b.speed=220;});
   // Compare all three mouths at the exact instant the drop crosses their lane.
   const t=(g.catchY-y)/(d.y-y),at=x+(d.x-x)*t;
   const positions=[oldX+(g.x-oldX)*t,...c.bots.map(b=>b.x-b.walk*(1-t))];
   const distances=positions.map(pos=>Math.abs(pos-at)),nearest=Math.min(...distances);
   if(nearest<=29){
    const actor=distances.indexOf(nearest),eater=actor?c.bots[actor-1]:g;
    c.scores[actor]++;
    // Keep the scorer after the short gulp, even as all three employees move apart.
    c.lastCatch={actor,time:g.time};
    eater.gulp=.23;g.gulpColor='#9e6a37';
    g.event('catch','',{actor,itemType:'poop',x:at,y:g.catchY});
    g.drops.splice(i,1);continue;
   }
  }
  if(d.y>=g.height-15){g.soilFloor(d);g.drops.splice(i,1);}
 }
}

const TOP=66,LOWER_OFFSET=65;
export function resizeShots(g,nextHeight){
 const ratio=(nextHeight-LOWER_OFFSET-TOP)/(g.height-LOWER_OFFSET-TOP);
 for(const shot of g.shots){shot.y=TOP+(shot.y-TOP)*ratio;shot.vy*=ratio;}
}

function launch(g,owner,x,y,aim,flight){
 const targetY=owner?g.height-LOWER_OFFSET:TOP;
 g.shots.push({owner,x,y,vx:(aim-x)/flight,vy:(targetY-y)/flight,rotation:0});
 g.event('throw','',{actor:owner});
}

export function shoot(g,width){
 const c=g.competition;
 if(g.state!=='playing'||g.challengeId!=='poopminton'||g.challengeReady>0||!c||c.cooldown>0)return false;
 const bot=c.bots[0],aim=g.x+clamp((bot.x-g.x)*.45,-68,68);
 launch(g,0,Math.min(width-16,g.x+25),g.height-90,aim,.66);
 c.throwTime=.26;c.cooldown=.65;
 if(g.random()<bot.dodgeChance)bot.evade={aim,delay:.18+g.random()*.13};
 return true;
}

function updateDuel(g,dt,oldX,width){
 const c=g.competition,bot=c.bots[0];
 for(const actor of [c,bot]){
  actor.throwTime=decay(actor.throwTime,dt);
  actor.hitTime=decay(actor.hitTime,dt);
  actor.cooldown=decay(actor.cooldown,dt);
 }
 bot.moveTimer-=dt;
 if(bot.moveTimer<=0){
  // Sample the available lane so the rival never gets pinned to a camping player.
  const left=Math.max(40,g.x-155),right=Math.min(width-40,g.x+155);
  bot.target=left+g.random()*(right-left);
  bot.moveTimer=.68+g.random()*.8;
 }
 if(bot.evade&&(bot.evade.delay-=dt)<=0){
  const aim=bot.evade.aim;
  if(Math.abs(bot.x-aim)<75){
   const side=aim<100?1:aim>width-100?-1:Math.sign(bot.x-aim)||1;
   bot.target=clamp(aim+side*88,40,width-40);
   bot.moveTimer=.52;
  }
  bot.evade=null;
 }
 const oldBotX=bot.x;
 move(bot,dt,bot.speed);
 bot.windup=bot.cooldown<=.30?bot.cooldown:0;
 if(bot.cooldown===0){
  const aim=clamp(g.x+(g.random()*2-1)*bot.spread,30,width-30);
  launch(g,1,Math.max(16,bot.x-25),72,aim,.61+.14*bot.delay);
  bot.cooldown=bot.delay+g.random()*.26;bot.throwTime=.26;
 }
 for(let i=g.shots.length-1;i>=0;i--){
  const s=g.shots[i],x=s.x,y=s.y;
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.rotation+=(s.owner?1:-1)*dt*8;
  const center=s.owner?g.height-LOWER_OFFSET:TOP;
  if(hitsEmployee(x-(s.owner?oldX:oldBotX),y,s.x-(s.owner?g.x:bot.x),s.y,center-48,center+48)){
   c.scores[s.owner]++;(s.owner?c:bot).hitTime=.38;
   g.burst(s.x,s.y,'#9e6a37',12);g.event(s.owner?'damage':'bossHit','',{actor:s.owner});
   g.shots.splice(i,1);
  }else if(s.y<-20||s.y>g.height+20)g.shots.splice(i,1);
 }
}
