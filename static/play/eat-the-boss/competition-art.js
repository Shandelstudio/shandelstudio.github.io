import {W} from './engine.js';
import {CATCH_DURATION} from './competition.js';

const players=[
 {key:'outfit1',name:'YOU',color:'#d2f86a',height:111,split:.69},
 {key:'rival0',name:'MAY',color:'#6cecf6',height:110,split:.66},
 {key:'rival1',name:'MAX',color:'#ffc16e',height:105,split:.66}
];
const unit=n=>Math.min(1,Math.max(0,n));
const ease=n=>{n=unit(n);return n*n*(3-2*n);};

// Source-pixel landmarks of the rolled sleeves. The hand rotates around the
// elbow, keeping the cuff, face and torso intact during a throw.
const arms=[
 {elbow:[232,247],grip:[247,300],mask:[[210,264],[259,237],[281,237],[281,342],[221,342],[221,280]]},
 {elbow:[105,429],grip:[48,590],mask:[[0,411],[74,411],[144,440],[115,569],[98,642],[0,642]]}
];

function splitArm(source,index){
 const {width,height}=source,{mask}=arms[index];
 function part(operation){
  const layer=document.createElement('canvas');
  layer.width=width;layer.height=height;
  const c=layer.getContext('2d');
  c.drawImage(source,0,0);
  c.globalCompositeOperation=operation;c.beginPath();
  mask.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));
  c.closePath();c.fill();
  return layer;
 }
 return {body:part('destination-out'),arm:part('destination-in')};
}

function ellipse(c,x,y,w,h,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}

// Keep the skyline visible through the tinted court. The net and court are
// fixed to the play area, so only the glass behind them moves with the camera.
function makeCourt(height){
 const layer=document.createElement('canvas');
 layer.width=W;layer.height=height;
 const c=layer.getContext('2d'),mid=height/2;
 for(const side of [-1,1]){
  c.save();c.translate(W/2,mid);c.scale(1,side);
  const end=mid-70,edge=mid-108;
  const tint=c.createLinearGradient(0,0,0,end);
  tint.addColorStop(0,'#1586822b');tint.addColorStop(.55,'#28857d30');tint.addColorStop(1,'#16455300');
  c.fillStyle=tint;c.fillRect(-242,0,484,end);
  c.strokeStyle='#b5ede956';c.lineWidth=2;
  c.beginPath();c.moveTo(-242,0);c.lineTo(-242,edge);
  c.lineTo(242,edge);c.lineTo(242,0);
  c.moveTo(-242,edge*.50);c.lineTo(242,edge*.50);
  c.moveTo(0,edge*.50);c.lineTo(0,edge);c.stroke();
  c.restore();
 }
 // Tensioned net, with a slight sag between the two brass posts.
 const sag=x=>6*(1-((x-W/2)/(W/2-18))**2);
 c.fillStyle='#040a174a';c.fillRect(18,mid-15,W-36,37);
 c.strokeStyle='#b7d8df68';c.lineWidth=1;c.beginPath();
 for(let x=18;x<=W-18;x+=9){
  const y=mid-18+sag(x);c.moveTo(x,y);c.lineTo(x,y+36);
 }
 c.stroke();
 for(let i=0;i<=4;i++){
  c.strokeStyle=i===0?'#eadbb2':i===4?'#a4c3c6a0':'#b7d8df68';
  c.lineWidth=i===0?4:i===4?2:1;
  c.beginPath();c.moveTo(18,mid-18+i*9);c.quadraticCurveTo(W/2,mid-6+i*9,W-18,mid-18+i*9);c.stroke();
 }
 for(const x of [18,W-18]){
  c.fillStyle='#061328';c.fillRect(x-7,mid-27,14,60);
  c.fillStyle='#52657d';c.fillRect(x-4,mid-23,8,52);
  c.fillStyle='#9dbecd';c.fillRect(x-3,mid-23,2,52);
  c.fillStyle='#dbaa5e';c.fillRect(x-6,mid-26,12,6);c.fillRect(x-6,mid+21,12,5);
  c.fillStyle='#ffe6a6';c.fillRect(x-5,mid-26,9,2);
 }
 return layer;
}

function throwArm(r,index,actor,w,h){
 const c=r.ctx,{arm}=r.duelParts[index],{elbow,grip}=arms[index];
 const p=1-actor.throwTime/.26;
 // May winds up for 300 ms before release. Give her the ball before that cue.
 const load=ease(1-(actor.cooldown-(index ? .30 : 0))/.23);
 const wind=actor.windup?Math.sin((1-actor.windup/.30)*Math.PI):0;
 const rest=index ? .2 : -2.45,swing=index ? .78 : .6;
 const angle=actor.throwTime>0?
  (rest-swing*Math.sin(Math.PI*p))*(1-ease((p-.28)/.72)):
  rest*load+(r.reduced?0:wind*1.64);
 const x=(elbow[0]/arm.width-.5)*w,y=(elbow[1]/arm.height-.5)*h;
 c.save();c.translate(x,y);c.rotate(angle);
 c.drawImage(arm,-w/2-x,-h/2-y,w,h);
 if(!actor.throwTime&&load>0){
  c.translate((grip[0]-elbow[0])*w/arm.width,(grip[1]-elbow[1])*h/arm.height);
  c.rotate(-angle);
  const size=load*26;
  r.sprite('poop',index?-3+(r.reduced?0:wind*6):-1,index?-8:-12,size,size*.95);
 }
 c.restore();
}

// Bake a two-tone contour once. The moving legs use the same outlined sprite.
function outlinePlayer(source){
 const layer=document.createElement('canvas'),pad=24;
 layer.width=source.width+pad*2;layer.height=source.height+pad*2;
 const c=layer.getContext('2d');
 for(const [radius,color] of [[21,'#0d1721'],[14,players[0].color]]){
  const mask=document.createElement('canvas');
  mask.width=layer.width;mask.height=layer.height;
  const ink=mask.getContext('2d');
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8;
   ink.drawImage(source,pad+Math.round(Math.cos(a)*radius),pad+Math.round(Math.sin(a)*radius));
  }
  ink.globalCompositeOperation='source-in';ink.fillStyle=color;
  ink.fillRect(0,0,mask.width,mask.height);c.drawImage(mask,0,0);
 }
 c.drawImage(source,pad,pad);
 return layer;
}

function drawPlayer(r,person,t,duel,winner){
 const {index,actor,x:cx,y:cy,jump=0,dim=0}=person;
 const c=r.ctx,player=players[index],end=r.game.competition.outcome;
 const human=index===0,walk=human?r.game.walk:actor.walk,gulp=human?r.game.gulp:actor.gulp;
 const moving=!r.reduced&&!end&&Math.abs(walk)>.1;
 const stride=moving?Math.sin(t*21+index):0;
 const progress=end?unit(r.game.failureTime/1.15):0;
 const hit=end?0:actor.hitTime/.38;
 const lift=r.reduced?0:end?(winner?Math.abs(Math.sin(progress*2*Math.PI))*Math.min(22,cy-56):-ease(progress*2)*7):
  jump+Math.abs(stride)*3+Math.sin(t*3+index)*.7;
 const lean=r.reduced?0:end?(winner?0:.24*ease(progress*2)):
  Math.sign(walk)*.035+Math.sin(hit*17)*hit*.16+
  (index?1:-1)*Math.sin(actor.throwTime/.26*Math.PI)*.12;
 const cheering=human&&end&&winner;
 const outlined=!duel&&human;
 const source=r.textures.get(cheering?'employee':player.key);
 let img=source;
 if(outlined){
  r.playerContours??=new Map();
  if(!r.playerContours.has(source))r.playerContours.set(source,outlinePlayer(source));
  img=r.playerContours.get(source);
 }else if(duel&&!end)img=r.duelParts[index].body;
 const h=player.height*(outlined?img.height/source.height:1);
 const w=img.width*h/img.height;
 c.save();
 c.globalAlpha=1-dim;
 const feet=cy+player.height/2-1;
 ellipse(c,cx,feet,35,7,'#02061494');
 ellipse(c,cx,feet,outlined?37:32,outlined?7:5,outlined?player.color:player.color+'c0');
 ellipse(c,cx,feet,outlined?31:27,3,'#132033');
 c.translate(cx,cy-lift);c.rotate(lean);
 if(moving){
  const hip=player.height*(player.split-.5),split=hip/h+.5,upper=img.height*split;
  for(const side of [-1,1]){
   c.save();c.translate(side*w*.25,hip-1);c.rotate(stride*side*.24);
   c.drawImage(img,side===1?img.width/2:0,upper,img.width/2,img.height-upper,-w*.25,0,w/2,h*(1-split)+1);
   c.restore();
  }
  c.drawImage(img,0,0,img.width,upper,-w/2,-h/2,w,h*split+1);
 }else c.drawImage(img,-w/2,-h/2,w,h);
 if(duel&&!end)throwArm(r,index,actor,w,h);
 // Keep crumbs in the eater's layer. They must never spray over someone in front.
 if(person.age!=null&&!r.reduced&&person.age<.38){
  const seconds=person.age;
  c.globalAlpha=1-ease(seconds/.38);
  for(let i=0;i<8;i++){
   const dx=(i%2?1:-1)*(68+(i*23)%57)*seconds;
   const dy=seconds*(250*seconds-54-(i*41)%87);
   c.fillStyle=i%3?'#995326':'#c58444';c.fillRect(dx-2,-27+dy,5,5);
  }
  c.globalAlpha=1;
 }
 if(hit>0||(!end&&gulp>0)){
  const strength=hit||gulp/.23;
  c.globalAlpha=strength;
  ellipse(c,0,hit?-7:-26,hit?16:7,hit?13:5,'#854823');
  if(!hit&&!r.reduced){
   const size=24*ease(strength);
   r.sprite('poop',0,-26-6*strength,size,size*.95);
  }
  if(hit){
   ellipse(c,-13,-16,5,6,'#9c6034');ellipse(c,9,6,4,6,'#9c6034');
   c.strokeStyle='#ffac74';c.lineWidth=3;
   c.beginPath();c.arc(0,-7,12+(1-strength)*22,0,Math.PI*2);c.stroke();
  }
 }
 c.restore();
}

// The portrait stays visible even if the scorer is directly behind YOU.
function catchBadge(r,person){
 const c=r.ctx,{index,x,y,jump,age}=person,{name,key,color}=players[index];
 const p=unit(age/CATCH_DURATION);
 const pop=r.reduced?1:.84+.16*ease(p/.12)+.08*Math.sin(Math.PI*unit(p/.28));
 const center=Math.max(76,Math.min(W-76,x)),tip=(x-center)/pop;
 const bottom=Math.min(y-jump-68,r.game.height-150)-(r.reduced?0:10*ease(p/.7));
 c.save();
 c.globalAlpha=1-ease((p-.75)/.25);
 c.translate(center,bottom);c.scale(pop,pop);
 // Small speech balloon with a tail that still points at the scorer near a wall.
 c.beginPath();c.moveTo(-59,-59);c.lineTo(59,-59);c.lineTo(65,-53);
 c.lineTo(65,-17);c.lineTo(59,-11);c.lineTo(tip+10,-11);c.lineTo(tip,0);
 c.lineTo(tip-10,-11);c.lineTo(-59,-11);c.lineTo(-65,-17);c.lineTo(-65,-53);c.closePath();
 c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#09111d';c.stroke();
 c.lineWidth=3;c.strokeStyle=color;c.stroke();c.fillStyle='#10182c';c.fill();
 const img=r.textures.get(key);
 const crop=img.height*.4;
 c.drawImage(img,(img.width-crop)/2,0,crop,crop,-61,-55,40,40);
 c.fillStyle=color;c.font='900 26px "Barlow Condensed",sans-serif';
 c.textAlign='center';c.textBaseline='middle';c.fillText(name,3,-34,46);
 r.sprite('poop',44,-36,32,30);
 c.restore();
}

// Keep YOU anchored. When a coworker approaches, slide their badge onto
// a second row instead of swapping it abruptly across the player's badge.
function drawNames(c,actors,base){
 const labels=actors.map(a=>({...a,center:a.x,y:base}));
 if(labels.length===3){
  const [me,a,b]=labels;
  if(Math.abs(a.x-b.x)<60){
   const mid=Math.max(60,Math.min(W-60,(a.x+b.x)/2)),shift=a.x<=b.x?30:-30;
   a.center=mid-shift;b.center=mid+shift;
  }
  for(const tag of [a,b])tag.y+=30*ease((94-Math.abs(me.x-tag.center))/34);
 }
 for(const {index,x,center,y} of labels){
  c.strokeStyle=players[index].color;c.lineWidth=2;
  c.beginPath();c.moveTo(x,base-19);c.lineTo(center,y-11);c.stroke();
 }
 for(const {index,center,y,gulp,age} of labels){
  const {name,color}=players[index],bright=!index||age!=null;
  c.save();c.strokeStyle=color;c.lineWidth=2;
  c.translate(center,y);
  if(labels.length===3&&index===0)c.scale(1.16,1.16);
  c.fillStyle=gulp>.14?'#fff':bright?color:'#111727';
  c.beginPath();c.moveTo(-26,-11);c.lineTo(26,-11);c.lineTo(26,7);c.lineTo(22,11);c.lineTo(-26,11);c.closePath();c.fill();c.stroke();
  c.textAlign='center';c.textBaseline='middle';c.font='800 18px "Barlow Condensed",sans-serif';
  c.fillStyle=bright?'#14202b':color;c.fillText(name,0,1,46);
  c.restore();
 }
}

function drawShot(r,shot){
 const {x,y,vx,vy,owner,rotation}=shot,c=r.ctx,color=players[owner].color;
 // Use ownership colors and a tapered wake to make crossing throws readable.
 const length=r.reduced?15:48;
 c.save();c.translate(x,y);c.rotate(Math.atan2(vy,vx)-Math.PI/2);
 const fade=c.createLinearGradient(0,0,0,-length);
 fade.addColorStop(0,color+'c9');fade.addColorStop(1,color+'00');
 c.fillStyle=fade;c.beginPath();c.moveTo(-14,0);c.lineTo(0,-length);c.lineTo(14,0);c.fill();
 c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.arc(0,0,18,0,Math.PI*2);c.stroke();
 c.restore();
 r.sprite('poop',x,y,34,32,r.reduced?0:rotation);
}

function celebrate(c,x,y,t){
 for(let i=0;i<28;i++){
  const a=i*2.4,speed=65+(i*13)%105;
  const dx=Math.sin(a)*speed*t,dy=(Math.cos(a)*.5-1)*speed*t+130*t*t;
  c.fillStyle=['#fcd77e','#ffffff','#d2f86a','#6cecf6'][i%4];
  c.fillRect(x+dx,y+dy,5,6);
 }
}

export function drawCompetition(r,dt,t){
 const g=r.game,m=g.competition,c=r.ctx,duel=g.challengeId==='poopminton',h=g.height;
 const caught=!duel&&!m.outcome?m.lastCatch:null;
 const bots=m.bots.map((actor,i)=>{
  const overlap=ease((64-Math.abs(actor.x-g.x))/56);
  return {actor,index:i+1,x:actor.x,gulp:actor.gulp,y:duel?66:h-72-overlap*21,
   dim:duel||m.outcome?0:overlap*.38};
 });
 const me={actor:m,index:0,x:g.x,y:h-65,gulp:g.gulp};
 const scorer=caught&&(caught.actor?bots[caught.actor-1]:me);
 if(scorer){
  scorer.age=g.time-caught.time;
  const hop=unit(scorer.age/.39);
  scorer.jump=r.reduced?0:4*hop*(1-hop)*(caught.actor?28:17);
  scorer.dim=0;
 }
 const best=Math.max(...m.scores);
 r.office(dt,t);
 if(duel){
  r.duelParts??=players.slice(0,2).map((p,i)=>splitArm(r.textures.get(p.key),i));
  if(r.court?.height!==h)r.court=makeCourt(h);
  c.drawImage(r.court,0,0);
 }else{
  r.floorMess();r.boss(t);
 }
 // Draw the scorer over the other bot and keep YOU in front. Leave label order stable.
 const order=scorer===bots[0]?[bots[1],bots[0],me]:[...bots,me];
 for(const person of order){
  const {index,x,y}=person;
  const winner=m.outcome&&m.scores[index]===best;
  drawPlayer(r,person,t,duel,winner);
  if(winner&&!r.reduced&&g.failureTime<1.2)celebrate(c,x,y,g.failureTime);
 }
 const tagY=Math.min(h+14,r.viewHeight-(duel?13:43));
 if(duel){drawNames(c,bots,141);drawNames(c,[me],tagY);}
 else drawNames(c,[me,...bots],tagY);
 if(scorer)catchBadge(r,scorer);
 for(const d of g.drops)r.sprite(d.type,d.x,d.y,35,33,d.rotation);
 for(const shot of g.shots)drawShot(r,shot);
 for(const p of g.particles){c.globalAlpha=Math.min(1,p.life*2);c.fillStyle=p.color;c.fillRect(p.x,p.y,4,4);}
 c.globalAlpha=1;
}
