import {Game,LEVELS,W,H,normalizeSave,clamp} from './engine.js';
import {Renderer} from './renderer.js';
import {bindRooms,challengeInstructions,renderMatchHUD,renderChallengeControls,showMatchResult} from './challenge-ui.js';
import {GameAudio} from './audio.js';
import {normalizeChallengeRecords,formatDuration} from './challenges.js';
const $=id=>document.getElementById(id),canvas=$('game'),game=new Game(),renderer=new Renderer(canvas,game);
let saved,muted=false;try{saved=normalizeSave(JSON.parse(localStorage.getItem('bad-company-v1')));muted=localStorage.getItem('bad-company-muted')==='true';}catch{saved=normalizeSave(null);}
const audio=new GameAudio({muted});
let challengeRecords,previousRecord=0;try{challengeRecords=normalizeChallengeRecords(JSON.parse(localStorage.getItem('eat-the-boss-challenges-v1')));}catch{challengeRecords=normalizeChallengeRecords(null);}
let targetX=null,pointerId=null,dragX=0,dragPlayer=0,held=new Set(),bannerTimer=0,last=0,wonShown=false,lastHud='',resumeAfterDialog=false,fullscreenOwned=false;
function save(){try{localStorage.setItem('bad-company-v1',JSON.stringify(saved));}catch{}}
function updateBest(){if(game.competition||game.state==='challenges'||game.state==='ready')return;if(game.mode==='challenge'){const id=game.challengeId;challengeRecords[id]=Math.max(challengeRecords[id]||0,Math.floor(game.elapsed*1000)/1000);try{localStorage.setItem('eat-the-boss-challenges-v1',JSON.stringify(challengeRecords));}catch{}return;}saved.best=Math.max(saved.best,game.score);save();}
function updateSound(){for(const id of ['soundBtn','gameSoundBtn']){const b=$(id);b.setAttribute('aria-label',audio.muted?'Enable sound':'Mute sound');b.setAttribute('aria-pressed',String(!audio.muted));b.title=audio.muted?'Enable sound':'Mute sound';b.querySelector('.slash').hidden=!audio.muted;}}
for(const id of ['soundBtn','gameSoundBtn'])$(id).onclick=()=>{audio.setMuted(!audio.muted);try{localStorage.setItem('bad-company-muted',String(audio.muted));}catch{}updateSound();if(!audio.muted)audio.unlock().then(()=>audio.effect('money'));};
function syncArena(){
 const r=$('playfield').getBoundingClientRect();
 if(!r.width||!r.height)return;
 const duel=game.challengeId==='poopminton',scale=W/r.width;
 // Leave extra floor under the name tag for the second thumb in the duel.
 const pad=duel?Math.min(r.height*.29,clamp(r.height*.2,134,160)):Math.min(r.height*.24,clamp(r.height*.18,100,140));
 const reserve=document.body.dataset.immersive==='true'?pad:0;
 renderer.resize((r.height-reserve)*scale,window.devicePixelRatio||1,reserve*scale);
}
function immersive(){document.body.dataset.immersive='true';syncArena();try{if(document.fullscreenElement)return;const request=document.documentElement.requestFullscreen?.({navigationUI:'hide'});if(request?.then)request.then(()=>{fullscreenOwned=true;syncArena();}).catch(()=>{});}catch{}}
function clearInput(){held.clear();targetX=null;pointerId=null;}
function banner(text,duration=2.8){$('stageBadge').textContent=text;$('stageBadge').classList.add('show');bannerTimer=duration;$('liveStatus').textContent=text;}
function setOverlay({stamp='',title,text='',button,foot='',secondary=false,legend=false}){$('overlay').hidden=false;$('overlayStamp').textContent=stamp;$('overlayStamp').hidden=!stamp;$('overlayTitle').innerHTML=title;$('overlayText').innerHTML=text;$('overlayText').hidden=!text;$('primaryBtn').textContent=button;$('primaryBtn').hidden=false;$('secondaryBtn').hidden=!secondary;$('secondaryBtn').textContent=game.mode==='challenge'?'Challenges':'New career';$('challengeBtn').hidden=true;$('challengeList').hidden=true;$('challengeResults').hidden=true;$('matchResults').hidden=true;$('startLegend').hidden=!legend;$('overlayFoot').textContent=foot;$('overlayFoot').hidden=!foot;$('menuBtn').hidden=game.state==='ready';$('liveStatus').textContent=`${stamp}. ${title.replace(/<[^>]+>/g,' ')}. ${text.replace(/<[^>]+>/g,' ')}`;}
function readyScreen(){audio.silence();game.mode='career';game.competition=null;game.challengeId=null;game.level=saved.level;game.score=saved.score;game.state='ready';game.review=null;game.zones=[];game.pendingDrop=null;game.release=0;game.drops=[];game.shots=[];game.messes=[];game.particles=[];game.timeLeft=LEVELS[game.level].deadline;document.body.dataset.immersive='false';const hasCareer=saved.level>0||saved.score>0;setOverlay({title:"<span>Eat the</span> <em>Boss's shit</em> <span>to promote</span>",button:saved.won?'PLAY AGAIN':hasCareer?`CONTINUE · ${saved.level+1}`:'PLAY',secondary:hasCareer&&!saved.won,legend:true});$('challengeBtn').hidden=false;$('challengeBtn').disabled=!renderer.ready;renderHUD();syncArena();}
function enterRun(){last=0;clearInput();wonShown=false;bannerTimer=0;$('stageBadge').classList.remove('show');$('overlay').hidden=true;$('pauseBtn').disabled=false;$('pauseBtn').setAttribute('aria-label','Pause game');document.body.dataset.immersive='true';audio.setPlaying(true,!!game.review||game.mode==='challenge');audio.unlock().then(()=>{if(game.review?.phase==='intro')audio.effect('intro');else if(game.mode==='challenge'&&game.challengeReady>0)audio.effect('challengeTick');});handleEvents();renderHUD();renderChallengeControls(game);immersive();canvas.focus({preventScroll:true});}
function begin(level,score,lives=3){renderer.previousLevel=game.level;renderer.transition=0;game.start(level,score,lives);enterRun();}
function beginChallenge(id){if(!renderer.ready)return;previousRecord=challengeRecords[id]||0;$('challengeList').hidden=true;renderer.transition=0;game.startChallenge(id);enterRun();}
function leaveFullscreen(){try{if(fullscreenOwned&&document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});}catch{}fullscreenOwned=false;}
function showChallenges(){clearInput();updateBest();readyScreen();game.state='challenges';setOverlay({title:'CHALLENGES',button:''});$('primaryBtn').hidden=true;$('challengeList').hidden=false;$('selectionBest').textContent=formatDuration(challengeRecords['email-overload'],true);$('startChallengeBtn').disabled=!renderer.ready;renderHUD();leaveFullscreen();}
$('challengeBtn').onclick=showChallenges;bindRooms(beginChallenge);
$('primaryBtn').onclick=()=>{if(!renderer.ready)return;if(game.state==='ready'){if(saved.won){saved.level=0;saved.score=0;saved.won=false;save();}begin(saved.level,saved.score);}else if(game.state==='gameover'&&game.fired){if(game.mode==='challenge')beginChallenge(game.challengeId);else begin(game.level,game.startScore);}else if(game.state==='paused')togglePause();else if(game.state==='victory'){saved.level=0;saved.score=0;saved.won=false;save();begin(0,0);}};
$('secondaryBtn').onclick=()=>{if(game.mode==='challenge'){showChallenges();return;}saved.level=0;saved.score=0;saved.won=false;save();begin(0,0);};
$('menuBtn').onclick=()=>{clearInput();updateBest();readyScreen();leaveFullscreen();};
$('hallBack').onclick=$('menuBtn').onclick;
function togglePause(){if(game.state==='playing'){game.state='paused';if(game.mode==='challenge')updateBest();audio.silence();clearInput();setOverlay({title:'TAKE A<br>BREATHER.',button:'RESUME',secondary:game.mode==='challenge'});$('pauseBtn').setAttribute('aria-label','Resume game');}else if(game.state==='paused'){game.state='playing';last=0;audio.setPlaying(true,!!game.review||game.mode==='challenge');audio.unlock();$('overlay').hidden=true;$('pauseBtn').setAttribute('aria-label','Pause game');canvas.focus({preventScroll:true});}renderHUD();renderChallengeControls(game);}
$('pauseBtn').onclick=togglePause;
function openDialog(id){resumeAfterDialog=game.state==='playing';if(resumeAfterDialog)togglePause();clearInput();$(id).showModal();}
$('helpBtn').onclick=()=>openDialog('helpDialog');
$('ladderBtn').onclick=()=>{$('ladderList').innerHTML=LEVELS.map((item,i)=>`<li class="${i===game.level&&!saved.won?'current':i<saved.level||saved.won?'done':''}"><span>${String(i+1).padStart(2,'0')}</span><strong>${item.title}${item.review?' · BOSS':''}</strong><small>${i===game.level&&!saved.won?'YOU':i<saved.level||saved.won?'✓':''}</small></li>`).join('');openDialog('ladderDialog');};
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelectorAll('.close-dialog,.close-action').forEach(b=>b.onclick=()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{if(resumeAfterDialog&&game.state==='paused')togglePause();resumeAfterDialog=false;});});
window.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;const key=e.key.toLowerCase();if(game.state==='challenges'){if(key==='escape')readyScreen();return;}if(key===' '&&e.target?.tagName==='BUTTON')return;if(key===' '&&game.state==='playing'&&game.challengeId==='poopminton'){e.preventDefault();if(!e.repeat)game.shoot();return;}if(['arrowleft','arrowright','a','d',' ','p','escape'].includes(key)){if(game.state!=='ready'||key!==' ')e.preventDefault();if(['arrowleft','arrowright','a','d'].includes(key)){held.add(key);targetX=null;}if(!e.repeat&&(key==='p'||key==='escape'))togglePause();}});
window.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
window.addEventListener('pagehide',updateBest);
window.addEventListener('blur',()=>{clearInput();audio.silence();if(game.state==='playing')togglePause();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();audio.silence();if(game.state==='playing')togglePause();}});
window.addEventListener('resize',syncArena);window.visualViewport?.addEventListener('resize',syncArena);
document.addEventListener('fullscreenchange',()=>{syncArena();if(!document.fullscreenElement&&fullscreenOwned&&game.state==='playing')togglePause();});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(syncArena).observe($('playfield'));
function movePointer(e){const r=canvas.getBoundingClientRect(),margin=game.playerMargin;targetX=clamp(dragPlayer+(e.clientX-dragX)/r.width*W*1.35,margin,W-margin);if(targetX===margin||targetX===W-margin){dragPlayer=targetX;dragX=e.clientX;}}
canvas.addEventListener('pointerdown',e=>{if(game.state!=='playing'||pointerId!==null)return;pointerId=e.pointerId;dragX=e.clientX;dragPlayer=game.x;held.clear();canvas.setPointerCapture(pointerId);movePointer(e);e.preventDefault();});canvas.addEventListener('pointermove',e=>{if(e.pointerId===pointerId)movePointer(e);});for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{if(e.pointerId===pointerId){pointerId=null;targetX=null;}});
// Keep fire independent of canvas capture so either thumb can aim while the other shoots.
$('shootBtn').addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 e.preventDefault();
 game.shoot();
});
$('shootBtn').onclick=e=>{if(e.detail===0)game.shoot();};
function handleEvents(){for(const event of game.events.splice(0)){
 if(event.type==='challengeStart')$('liveStatus').textContent=challengeInstructions(game.challengeId);
 if(event.type==='roundTie'){clearInput();$('liveStatus').textContent='Tie. Round '+game.competition.round;}
 if(event.type==='challengeGo')$('liveStatus').textContent='Go!';
 if(event.type==='start'&&game.level===0)banner('CATCH POOP · DODGE EMAILS',3);
 if(event.type==='start'&&game.review)$('liveStatus').textContent='Boss fight. Dodge red zones. Catch poop to hit back.';
 if(event.type==='gameover'&&game.competition?.outcome==='win')audio.effect('victory');
 else if(event.type==='fired'&&game.competition?.outcome==='win')audio.effect('elevatorDing');
 else if(event.type==='release')audio.effect({poop:'poop',gold:'goldRelease',money:'moneyRelease',email:'email'}[event.itemType]);else audio.effect(event.type==='catch'&&event.itemType==='gold'?'gold':event.type);
 if(event.type==='promoted'){saved.level=game.level+1;saved.score=game.score;saved.won=false;updateBest();clearInput();game.promotionDuration=renderer.reduced?1.6:4.6;$('overlay').hidden=true;$('liveStatus').textContent=`Promoted to ${LEVELS[game.level+1].title}. Going up.`;}
 if(event.type==='arrived')begin(game.level+1,game.score,Math.min(3,game.lives+1));
 if(event.type==='gameover'){updateBest();clearInput();$('overlay').hidden=true;}
 if(event.type==='fired'){if(game.competition)showMatchResult(game,setOverlay);else if(game.mode==='challenge'){setOverlay({stamp:game.elapsed>previousRecord+.001?'NEW RECORD':'EMAIL OVERLOAD',title:'OVERLOADED.',button:'RETRY',secondary:true});$('challengeResults').hidden=false;$('resultTime').textContent=formatDuration(game.elapsed,true);$('resultBest').textContent=formatDuration(challengeRecords[game.challengeId],true);}else setOverlay({title:'YOU’RE<br>FIRED.',button:'RETRY'});}
 if(event.type==='victory'){saved.level=19;saved.score=game.score;saved.won=true;updateBest();clearInput();}
}}
function renderHUD(){const b=game.review,c=LEVELS[game.level],isChallenge=game.mode==='challenge',signature=[game.state,game.mode,game.challengeId,game.competition?.round,game.competition?.scores.join(','),Math.ceil(game.competition?.remaining||0),game.level,game.score,game.quota,game.lives,game.hitCount,game.combo,Math.ceil(game.timeLeft),b?.phase,saved.best,Math.floor(game.elapsed||0),challengeRecords[game.challengeId]].join('|');if(signature===lastHud)return;lastHud=signature;document.body.dataset.mode=game.state;document.body.dataset.playMode=game.mode;
 renderMatchHUD(game);$('challengeStats').hidden=!isChallenge||!!game.competition;if(isChallenge&&!game.competition){$('challengeTime').textContent=formatDuration(game.elapsed);$('challengeBest').textContent=formatDuration(challengeRecords[game.challengeId]);}
 document.body.dataset.office=String(c.office);
 canvas.setAttribute('aria-label',isChallenge?challengeInstructions(game.challengeId):'Catch poop and money; dodge emails. Drag anywhere on the scene or use arrow keys. On boss floors, dodge marked lanes and catch to counterattack.');
 $('floor').innerHTML=`${String(game.level+1).padStart(2,'0')}<span>/20</span>`;const streak=!b&&game.quota>=c.quota,amount=streak?game.combo:game.quota,goal=streak?c.streak:c.quota;$('quotaLabel').textContent=b?'POWER':streak?'STREAK':'QUOTA';$('quotaValue').textContent=`${Math.min(amount,goal)}/${goal}`;$('quotaFill').style.width=`${Math.min(100,amount/goal*100)}%`;
 $('timeLeft').textContent=String(Math.ceil(game.timeLeft)).padStart(2,'0');$('timeLeft').parentElement.classList.toggle('urgent',game.timeLeft<10);$('hearts').innerHTML='♥'.repeat(game.lives)+`<span>${'♥'.repeat(3-game.lives)}</span>`;$('hearts').setAttribute('aria-label',`${game.lives} lives remaining`);$('pauseBtn').disabled=!['playing','paused'].includes(game.state);
 $('reviewHud').hidden=!b;$('reviewHud').dataset.phase=b?.phase||'';if(b){$('reviewName').textContent=['HR','FINANCE','OPERATIONS','THE BOSS'][[4,9,14,19].indexOf(game.level)];$('reviewHealth').textContent='◆'.repeat(Math.max(0,b.hp-game.hitCount))+'◇'.repeat(game.hitCount);$('reviewPhase').textContent={intro:'READY',open:'CATCH',warning:'DODGE',attack:'DODGE',defeated:'OUT'}[b.phase];}
 audio.setPlaying(game.state==='playing'&&!document.hidden,!!b||isChallenge);
}
function frame(time){const delta=last?Math.max(0,(time-last)/1000):0,dt=Math.min(.04,delta);last=time;const direction=(held.has('arrowright')||held.has('d')?1:0)-(held.has('arrowleft')||held.has('a')?1:0);// Keep timed rounds in sync on slower phones without skipping collision checks.
 const elapsed=game.competition&&game.state==='playing'?Math.min(.5,delta):dt;
 const steps=Math.max(1,Math.ceil(elapsed/.04));
 for(let i=0;i<steps;i++)game.update(elapsed/steps,{direction,targetX});
 handleEvents();
 renderChallengeControls(game);
 if(game.state==='playing'&&bannerTimer>0){bannerTimer-=dt;if(bannerTimer<=0)$('stageBadge').classList.remove('show');}
 if(game.state==='victory'&&!wonShown&&game.victoryTime>7.8){wonShown=true;setOverlay({title:'YOU’RE<br>THE BOSS.',text:`${game.score.toLocaleString()} POINTS`,button:'PLAY AGAIN'});}
 const b=game.review,entry=game.state==='playing'&&b?.phase==='intro';$('bossEntry').hidden=!entry;if(entry){const p=1-b.timer/b.introTotal,fade=Math.min(1,p/.13,(1-p)/.15);$('bossEntry').dataset.final=String(game.level===19);$('bossEntry').dataset.rage='false';$('entryKicker').textContent='BOSS FIGHT';$('entryTitle').textContent=['HR','FINANCE','OPERATIONS','THE BIG BOSS'][[4,9,14,19].indexOf(game.level)];$('entryInstruction').textContent='Dodge red zones.\nCatch poop to hit back.';$('entryFloor').textContent=`STARTS IN ${Math.max(1,Math.ceil(b.timer))}`;$('bossEntry').style.opacity=String(fade);$('bossEntry').style.transform=`translateY(${(1-fade)*24}px) skewY(-3deg)`;} $('stageBadge').hidden=game.state!=='playing'||!!game.review;renderHUD();if(game.state!=='challenges')renderer.paint(dt,game.state==='playing'||game.state==='paused'?game.time:time/1000);requestAnimationFrame(frame);
}
updateSound();readyScreen();$('primaryBtn').disabled=true;$('overlayFoot').hidden=false;$('overlayFoot').textContent='LOADING…';renderer.load().then(()=>{$('primaryBtn').disabled=false;readyScreen();}).catch(()=>{$('overlayText').hidden=false;$('overlayText').textContent='Artwork could not load. Please reload.';$('overlayFoot').hidden=true;});requestAnimationFrame(frame);
