import {CHALLENGES,formatDuration} from './challenges.js';

const rooms={
 'email-overload':{
  button:'emailRoom',kind:'Endless survival',goal:'Dodge emails',
  rules:'Dodge emails with three hearts. The longer you last, the faster they fly.'
 },
 'office-rivals':{
  button:'rivalsRoom',kind:'3 players · 90 seconds',goal:'Catch more than both rivals',
  rules:'Drag to catch the boss’s poop. Beat both May and Max or you’re fired. Tie either one to play another round.'
 },
 'poopminton':{
  button:'duelRoom',kind:'1 vs 1 · 90 seconds',goal:'Dodge and shoot',
  rules:'Drag to dodge. Line up and tap Shoot or press Space. Land more hits to win. A tie starts a harder round.'
 }
};
const $=id=>document.getElementById(id);
const title=id=>CHALLENGES.find(c=>c.id===id).name;

export function bindRooms(start){
 const dialog=$('roomDialog');
 let selected='email-overload';
 for(const [id,room] of Object.entries(rooms)){
  $(room.button).onclick=()=>{
   selected=id;
   dialog.dataset.room=id;
   $('roomTitle').textContent=title(id);
   $('roomKind').textContent=room.kind;
   $('roomRules').textContent=room.rules;
   $('emailRecord').hidden=id!=='email-overload';
   dialog.showModal();
   $('startChallengeBtn').focus({preventScroll:true});
  };
 }
 $('startChallengeBtn').onclick=()=>{dialog.close();start(selected);};
}

function scoreLine(el,scores){
 el.hidden=!scores;
 if(!scores)return;
 const names=['you','may','max'];
 el.innerHTML=scores.map((s,i)=>`<div class="score-${names[i]}"><small>${names[i].toUpperCase()}</small><strong>${s}</strong></div>`).join('');
}

export function showMatchResult(g,overlay){
 const match=g.competition,win=match.outcome==='win';
 const heading=win?'YOU WIN!':g.challengeId==='office-rivals'?'YOU’RE FIRED.':'YOU LOST.';
 overlay({stamp:`${title(g.challengeId).toUpperCase()} · ROUND ${match.round}`,title:heading,button:win?'PLAY AGAIN':'RETRY',secondary:true});
 scoreLine($('matchResults'),match.scores);
 $('liveStatus').textContent=heading+' Scores '+match.scores.join(' to ');
}

export function challengeInstructions(id){
 return title(id)+'. '+rooms[id].rules;
}

export function renderMatchHUD(g){
 const match=g.competition;
 document.body.dataset.match=String(!!match);
 document.body.dataset.outcome=match?.outcome||'';
 $('matchHud').hidden=!match;
 $('hearts').hidden=!!match;
 if(!match)return;
 $('matchRound').textContent='ROUND '+match.round;
 $('matchTime').textContent=formatDuration(Math.ceil(match.remaining));
 $('matchTime').parentElement.classList.toggle('urgent',match.remaining<=10);
 $('pointsYou').textContent=match.scores[0];
 $('pointsMay').textContent=match.scores[1];
 $('maxStat').hidden=match.scores.length<3;
 $('pointsMax').textContent=match.scores[2]??'';
}

export function renderChallengeControls(g){
 const running=g.mode==='challenge'&&g.state==='playing',match=g.competition;
 const hud=$('matchHud');
 const scorer=running&&match?.lastCatch?['you','may','max'][match.lastCatch.actor]:'';
 if(hud.dataset.catcher!==scorer)hud.dataset.catcher=scorer;
 const countdown=$('challengeCountdown'),shot=$('shootBtn');
 countdown.hidden=!running||g.challengeReady<=0;
 if(!countdown.hidden){
  const count=String(Math.ceil(g.challengeReady));
  if($('countdownNumber').textContent!==count||countdown.dataset.id!==g.challengeId||countdown.dataset.round!==String(match?.round)){
   countdown.dataset.id=g.challengeId;
   countdown.dataset.round=String(match?.round);
   $('countdownNumber').textContent=count;
   $('countdownTitle').textContent=match?.previousScores?`TIE · ROUND ${match.round}`:rooms[g.challengeId].goal.toUpperCase();
   scoreLine($('tieScores'),match?.previousScores);
  }
 }
 shot.hidden=!running||g.challengeId!=='poopminton';
 if(!shot.hidden){
  shot.disabled=g.challengeReady>0||match.cooldown>0;
  shot.style.setProperty('--loaded',Math.round(100*Math.max(0,1-match.cooldown/.65))+'%');
 }
}
