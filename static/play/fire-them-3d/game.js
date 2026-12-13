'use strict';
// Original ink-and-paper puppets. The closeups and the actors use the same drawing.
const [adPerson,adBust] = (()=>{
  const ink='#162e30', black='#0d2327', teal='#2f5553', shade='#48716a', aqua='#80a992';
  const red='#cd402a', burg='#8c3026', gold='#eda935', ochre='#be641f', milk='#ffedc4', white='#fff8dd';
  const peach='#f7b27a', skin='#ffcb91', burnt='#d46b43', rust='#a64b2d', rose='#e88659';
  const amber='#e59a5b',cyan='#81c0b2',violet='#704058',plum='#402638',blue='#33627b',navy='#1a384e',silver='#c9c0a8',dust='#877565',blond='#ffdd85';
  const tones={
    apricot:[skin,peach,rose,burnt,rust], copper:['#e5965a','#cf7b4d','#bb603f','#9e492e','#673324'],
    mahogany:['#b96a48','#a4573e','#984736','#703223','#492629'], umber:['#96513d','#854232','#743126','#5e2522','#42222a'],
    blush:['#ffdcaa','#ffc894','#fa9866','#df774b','#89352d']
  };
  const wardrobe={
    // complexion, jacket and shadow, accent, hair and highlight, role silhouette
    gus:  ['copper',shade,teal,gold,  dust,silver,'coveralls'],
    maya: ['mahogany',gold,ochre,teal, black,teal,'skirt'],
    frank:['apricot',red,burg,ink, ochre,blond,'suit'],
    ivy:  ['blush',teal,ink,red, black,shade,'skirt'],
    omar: ['copper',blue,navy,gold, ink,teal,'uniform'],
    june: ['blush',aqua,shade,red, gold,blond,'skirt'],
    hank: ['mahogany',ochre,'#913f28',red,black,teal,'coveralls'],
    rose: ['umber','#df5747',burg,cyan, plum,'#733039','skirt'],
    ed:   ['apricot','#a0c5af',shade,burg,dust,silver,'uniform'],
    vera: ['copper',violet,plum,gold, silver,white,'skirt'],
    hr: ['mahogany','#abd6be',teal,burg,'#5d2426','#b54831','skirt'],
    director: ['copper','#714666',plum,'#f57336',white,silver,'suit']
  };
  const faces={
    gus:  'M-43 33 L34 29 L40 48 Q61 82 41 105 L13 114 Q-27 113 -39 86 Z',
    maya: 'M-36 39 L16 18 L33 28 L38 46 L39 78 Q34 100 11 110 L-16 96 L-31 74 Z',
    frank:'M-37 24 L36 18 L44 37 L38 58 L53 75 L44 101 L22 114 L-12 103 L-26 79 Z',
    ivy:  'M-38 37 L15 21 L36 30 L35 54 L28 86 L15 109 L-9 100 L-28 65 Z',
    omar: 'M-33 43 L28 28 L37 43 L34 65 L40 83 Q38 108 15 114 L-12 104 L-32 77 Z',
    june: 'M-32 33 L24 21 L39 42 L36 60 Q45 77 25 103 L9 111 L-15 100 L-33 67 Z',
    hank: 'M-38 41 L22 19 L42 41 L38 66 L44 90 L34 108 L5 114 L-25 103 L-35 74 Z',
    rose: 'M-40 42 L16 24 L37 36 L38 57 Q53 95 13 112 Q-18 108 -31 82 Z',
    ed:   'M-41 35 Q-7 -17 36 23 L40 44 L36 63 Q58 83 30 105 Q19 121 -17 105 Q-38 93 -40 71 Z',
    vera: 'M-35 36 L8 18 L34 33 L37 54 L33 68 L39 77 L21 111 L-2 104 L-28 73 Z',
    hr: 'M-38 42 L-1 19 L30 30 L37 56 Q56 76 36 94 L21 108 L0 104 L-28 85 Z',
    director:'M-37 30 L19 13 L36 28 L38 54 L29 76 L38 86 L24 113 L-5 103 L-30 73 Z'
  };
  const paths=new Map();
  function render(c,id,t,pose,bust,grin=false){
    const me=id==='you',boss=id==='boss',ben=id==='ben',ruth=id==='ruth';
    const outfit=wardrobe[id];
    const [tone,coat,lining,accent,hair,glint,cut]=outfit||[];
    const [glow,base,cheek,low,deep]=tones[tone]||tones.apricot;
    const skirt=ruth||cut==='skirt',heavy=id==='gus'||id==='hank',short=ben||heavy||cut==='uniform';
    const walk=pose==='walk'||pose==='boxWalk',box=pose==='box'||pose==='boxWalk',wave=pose==='wave';
    const panic=pose==='panic';
    const phase=me?0:ben?1:boss?2.3:ruth?3.6:id.charCodeAt(0)*.8;
    const tick=Math.floor(t*14)/14;
    const flail=Math.sin(tick*13+phase);
    const breath=Math.sin(2.35*tick+phase);
    const stride=walk?Math.sin(tick*10):0;
    const blink=(tick+phase)%4.6<.11&&tick>.2;
    c.lineJoin='round';c.lineCap='round';
    function p(d,fill,line=0,col=ink){
      let path=paths.get(d);
      if(!path){path=new Path2D(d);paths.set(d,path)}
      if(fill){c.fillStyle=fill;c.fill(path)}
      if(line){c.strokeStyle=col;c.lineWidth=line;c.stroke(path)}
    }
    const s=(d,w=2,col=ink)=>p(d,null,w,col);
    function e(x,y,rx,ry,fill,w=0,col=ink){
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      if(fill){c.fillStyle=fill;c.fill()}
      if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
    }
    function hairstyle(){
      if(id==='hr'){
        // A high lacquered roll with a pearl comb.
        p('M-42 64 Q-63 48 -54 29 Q-53 10 -35 12 Q-25 -1 5 5 Q31 -1 43 17 Q57 37 38 42 Q19 46 7 30 Q-2 48 -21 52 L-22 65 L-29 61 Z',hair,3.8);
        p('M-50 38 Q-49 8 -16 14 Q6 0 35 14 Q22 13 8 18 Q22 18 32 29 Q7 25 2 21 Q-10 36 -38 36 Q-15 28 -9 18 Q-32 17 -50 38 Z',glint);
        p('M-48 43 Q-19 45 5 27 Q0 42 -25 49 L-22 64 L-34 61 Z M16 32 Q42 42 43 23 Q53 44 25 40Z',plum);
        s('M-23 15 L-9 13 M17 11 Q31 8 39 22 M-32 31 L-17 23',2,rose);
        for(let j=0;j<4;j++)e(-45+j*3,38+j*5,3.4,3.4,milk,1.2);
      }else if(id==='director'){
        // Swept white quiff and a pencil tucked behind one ear.
        p('M-42 69 L-52 53 L-48 55 Q-67 28 -32 21 L-44 13 Q-18 18 14 6 Q41 -4 53 7 Q60 2 64 2 Q61 31 31 35 L11 29 L18 26 L-24 37 L-19 70 L-30 63 Z',hair,3.5);
        p('M-45 49 Q-54 29 -24 29 L-12 24 Q-4 26 24 14 L14 21 Q42 22 59 9 Q49 31 27 30 L14 26 L24 23 L-28 36 L-25 53Z',glint);
        s('M-37 36 L-40 52 M-29 30 Q-18 22 -2 23 M20 12 Q37 3 47 10',1.7,dust);
        p('M-36 66 L-64 39 L-66 30 L-58 34 L-31 60Z',gold,2.4);
        p('M-66 30 L-61 32 L-65 36Z',ink);
        s('M-57 40 L-42 56',1.7,burnt);
      }else if(id==='gus'){
        p('M-42 73 Q-57 64 -54 35 L-23 29 L-27 66 L-35 59 Z',hair,3);
        p('M-32 53 L-31 37 L-45 41 L-41 49 L-34 42 Z',glint);
        p('M-55 40 L-59 25 Q-34 -3 -7 4 Q28 5 37 23 L43 33 L-15 39 L-42 47Z',teal,3.3);
        p('M-53 33 L-49 24 Q-35 11 -18 10 Q-32 17 -32 33 Z M-24 29 Q-19 11 0 9 Q24 12 28 26Z',aqua);
        p('M-32 38 Q-4 22 39 27 L63 34 L40 40 L-20 39 Z',ink,2.8);
        p('M-10 33 Q26 23 58 34 L16 30 Z',shade);
        p('M-57 31 L-31 27 L-49 36Z',gold);
        s('M-51 26 L-39 17 M-43 32 L-38 33 M-21 21 L-12 12',1.4,milk);
      }else if(id==='maya'){
        p('M-30 64 Q-50 62 -44 39 C-48 9 -10 -6 12 11 Q48 5 45 35 Q32 48 15 27 Q7 43 -17 41 L-24 71Z',hair,3.6);
        p('M-40 42 Q-36 7 5 12 Q-24 15 -29 32 Q-3 26 11 17 Q3 36 -17 36 Z M19 17 Q34 14 42 31 L29 24 Z',glint);
        s('M-35 33 L-24 20 M-33 38 Q-13 34 -6 29 M24 18 L33 23',1.3,shade);
        p('M-43 47 L-54 19 L-53 12 L-47 16 L-34 48Z',gold,2.3);
        p('M-53 9 L-50 18 L-54 19 Z',ink);
        s('M-41 35 L-32 42 M-38 29 L-28 36',2.6,gold);
      }else if(id==='frank'){
        p('M-41 58 L-47 30 Q-39 10 -15 10 Q4 -2 22 7 Q51 -2 56 12 Q61 36 29 31 L0 29 L-19 34 L-21 65 L-30 64 Z',hair,3.7);
        p('M-41 32 Q-31 9 15 13 Q55 -3 47 20 Q42 27 31 21 Q46 21 40 14 Q36 9 25 19 Q12 29 -10 23 Q-31 19 -41 32Z',glint);
        p('M-44 45 L-41 36 Q-25 21 -3 27 L-25 34 L-27 56Z',rust);
        s('M-34 39 L-29 51 M-31 31 Q-16 22 5 26 M7 19 L14 16 M25 12 Q45 1 49 13',1.5,milk);
      }else if(id==='ivy'){
        p('M-39 64 Q-45 27 -33 19 L25 20 L41 53 L28 49 L16 34 L17 47 L-12 39 L-21 50 L-25 73 L-38 71 Z',hair,2.9);
        p('M-38 54 L-34 32 L-18 30 L-32 46 L-33 56 Z M-9 33 L9 33 L13 42 Z',glint);
        p('M-57 41 C-85 26 -36 10 -30 11 Q-30 -2 -28 4 L-24 10 Q7 -1 43 19 L19 33 L-47 47Z',red,3.5);
        p('M-60 36 Q-42 31 -12 33 L36 20 Q18 37 -22 39 L-49 46Z',burg);
        s('M-53 27 Q-31 11 6 13',3,rose);
      }else if(id==='omar'){
        p('M-47 53 Q-56 34 -34 29 L16 27 Q34 22 45 40 L40 47 L32 39 Q25 48 11 38 Q2 47 -9 42 L-12 62 L-21 66 L-29 55 Z',hair,3);
        p('M-50 39 L-58 24 L-8 6 L29 5 L48 23 L39 36 L-24 39Z',blue,3.6);
        p('M-47 32 L-32 33 L-15 24 L24 10 L-10 11 L-52 26 Z M39 22 L32 15 L36 23Z',cyan);
        p('M-45 35 L37 25 L59 36 L-31 42Z',navy,3);
        p('M-9 21 L4 18 L7 27 L21 25 L23 15 L40 13 L30 23 L25 24 L22 31 L4 33Z',gold,1.5);
        p('M6 17 L22 15 L22 26 L6 27Z',milk,1.8);s('M7 17 L14 23 L21 16',1.4);
      }else if(id==='june'){
        p('M-31 63 Q-46 54 -43 38 Q-34 0 4 8 Q24 4 41 19 Q55 46 31 46 L14 31 Q8 42 -13 42 L-26 70 Z',gold,3.6);
        p('M-37 43 Q-33 7 9 12 Q43 12 39 35 Q18 29 13 19 Q0 36 -21 33 Z',blond);
        p('M-41 42 L-28 45 L-10 32 L-24 59 L-30 66 Z M15 29 Q36 39 40 33 Q41 45 33 44 Q21 42 15 29',ochre);
        s('M-34 33 Q-19 12 3 16 M21 17 Q28 19 31 24',2.1,milk);
        p('M-46 35 Q-36 20 -30 27 L-33 31 L-25 33 Q-34 43 -41 35Z',red,1.7);
      }else if(id==='hank'){
        p('M-41 68 L-48 48 Q-57 43 -46 25 Q-37 10 -18 10 L13 4 L6 10 Q23 1 36 10 L44 7 L42 20 Q57 31 40 44 L25 39 L-20 42 L-16 79 L-28 77 Z',hair,3);
        p('M-46 31 L-24 15 L-3 16 L-35 24 L-42 38 Z M9 15 L26 11 L34 15 L25 15Z',glint);
        p('M-47 34 L-22 23 L39 21 L49 39 L-25 45 L-47 45Z',dust,3);
        for(const x of [-7,32]){
          c.save();c.translate(x,30);c.scale(x<0?1:.76,1);
          e(0,0,18,16,gold,3.6);e(0,0,12,11,teal,2.1);
          p('M-10 -4 L-4 -10 L5 -8 L-6 6Z M-2 9 L6 -5 L10 -4 L3 7Z',cyan);
          s('M-9 -3 L-4 -8 M6 1 L3 5',1.5,milk);c.restore();
        }
        e(-37,37,3.7,3.7,ink);
      }else if(id==='rose'){
        p('M-46 66 Q-61 38 -32 22 Q-25 9 -4 14 Q15 -4 27 18 Q45 9 51 30 Q54 50 32 41 Q14 48 10 36 Q5 46 -9 41 Q-16 48 -22 44 L-25 61Z',hair,3);
        p('M-31 29 Q-33 16 -15 19 Q0 5 12 15 Q-4 13 -6 22 Q-24 18 -31 29 M19 23 Q41 11 45 31 Q37 23 28 27Z M-36 35 Q-41 50 -28 46 L-37 55Z',glint);
        p('M-37 70 L-47 68 C-60 28 -38 -2 -10 4 Q-52 12 -37 70Z',cyan,2.6);
      }else if(id==='ed'){
        p('M-29 68 L-46 68 Q-62 51 -46 22 L-40 25 Q-42 11 -22 8 L-29 18 L-18 14 L-30 36 L-21 64 Z',hair,3.4);
        p('M-48 48 L-46 30 L-42 36 L-31 21 L-37 47Z',glint);
        s('M-16 15 Q7 -5 22 18 M-12 17 Q6 4 26 22 M-6 18 Q9 12 22 24',2.2,dust);
        s('M-13 28 L2 25 M1 31 L15 29',1.5,low);
        p('M-27 61 L-53 31 L-55 24 L-49 27 L-22 55Z',gold,2);
        p('M-56 22 L-53 27 L-55 28Z',ink);
      }else if(id==='vera'){
        p('M-37 65 Q-57 33 -38 20 Q-20 -6 21 8 C53 8 53 44 20 38 L13 31 L-20 50 L-23 69Z',hair,3.4);
        p('M-36 45 Q-23 30 7 24 Q10 37 26 35 Q8 37 13 29 L-19 51 L-28 61 Z',dust);
        p('M-29 23 Q-7 6 25 12 Q50 17 35 29 Q25 35 20 25 Q17 19 32 19 Q22 24 30 26 Q40 17 19 17 L-8 20 L-28 34 Z',glint);
        s('M-36 29 Q-17 7 5 11 M-38 35 L-26 24',1.8,white);
      }
    }
    function hairBehind(){
      if(id==='hr'){
        p('M-43 32 Q-60 50 -54 73 L-62 78 Q-44 95 -22 89 L21 82 L48 75 L42 37 Z',hair,3.3);
        s('M-47 47 Q-50 71 -56 76 M-44 57 Q-44 74 -48 79',2.4,glint);
      }
      if(id==='maya'){
        p('M-32 95 Q-67 95 -50 78 Q-68 54 -47 43 Q-50 13 -15 12 L24 17 Q58 14 44 61 Q63 85 38 89 Q43 107 18 107Z',hair,3);
        p('M-42 80 Q-51 89 -57 83 Q-51 95 -38 89Z M35 86 Q44 93 47 82 Q42 86 39 76',glint);
      }
      if(id==='ivy'){
        p('M-41 30 L23 27 L47 41 L56 84 L40 99 L25 85 L-11 104 L-57 90 L-51 42 Z',hair,3.2);
        p('M-45 46 L-45 88 L-38 88 L-40 55 L-36 89 L-32 93 L-35 44 Z M46 66 L51 85 L45 89Z',glint);
      }
      if(id==='june'){
        p('M-28 14 Q-66 -2 -58 38 Q-56 53 -39 45 Q-56 86 -48 98 L24 99 Q48 94 39 49Z',gold,3.2);
        p('M-49 37 Q-60 18 -44 14 Q-57 23 -49 37 M-43 87 L-34 60 L-37 92Z',blond);
      }
      if(id==='rose'){
        p('M-28 112 Q-52 118 -53 95 Q-74 91 -61 72 Q-73 56 -55 39 Q-56 23 -41 21 Q-37 8 -22 10 L30 19 Q58 19 55 47 Q72 57 54 70 Q68 92 45 95 Q46 111 19 109Z',hair,3.6);
        p('M-54 59 Q-55 44 -43 44 Q-56 27 -32 26 Q-49 34 -38 48 Q-51 44 -54 59 M-49 99 Q-27 119 -23 91 Q-35 107 -49 99 M39 95 Q54 89 44 83Z',glint);
      }
      if(id==='vera'){
        e(-42,39,20,21,hair,3.6);s('M-48 23 Q-65 47 -36 56 M-46 32 L-36 51',2,dust);
        p('M-39 42 L-27 48 L-20 92 L-36 86Z',dust,2.5);
      }
    }
    function faceDetails(){
      hairBehind();
      p(faces[id],glow,3.5);
      c.save();c.clip(paths.get(faces[id]));
      p('M-43 7 L37 16 L32 34 L-8 38 L-17 51 L-11 68 L-17 77 L2 100 L33 105 L18 118 L-50 106Z',base);
      p('M-43 40 L-24 58 L-14 87 L13 113 L-41 101Z',low);
      if(heavy)p('M-20 73 Q-17 80 -5 80 L12 85 L46 74 L49 116 L-20 114Z',low);
      if(skirt)p('M-16 73 L-2 69 L5 75 L-9 80 Z',cheek);
      c.restore();
      hairstyle();
      ear(-32,68,.91);
      if(id==='hr'){
        e(-32,79,4,4,gold,1.6);
        p('M-32 82 Q-19 98 -31 98 Q-43 98 -32 82Z',milk,2);
      }
      if(id==='ivy')p('M-31 77 L-24 90 L-30 101 L-39 90 Z',gold,2.3);
      if(id==='vera'){e(-31,80,6,6,gold,1.8);e(-32,79,2.8,2.8,milk)}
      if(id==='maya')e(-32,80,4.7,4.7,milk,1.8);
      if(id==='june')p('M-34 73 L-28 79 L-19 76 L-25 83 L-23 91 L-31 86 L-40 90 L-37 82 L-42 76 L-35 79 Z',gold,2.1);
      if(id==='ed'||id==='frank')s('M-5 36 Q6 32 18 34 M2 39 L12 38',1.3,low);
      const ey=id==='hank'?60:id==='frank'||id==='ed'?51:56;
      for(const x of [-2,29]){
        c.save();c.translate(x,ey-(x>0?2:0));if(x>0)c.scale(-.78,1);
        const worried=box||id==='june'||id==='omar'||id==='gus';
        p('M-14 -3 L-6 -9 L8 -7 L11 4 L3 11 L-11 8 Z',cheek);
        if(panic)shock(-1,.5,10.4,10.3,x>0?-1:1);
        else if(blink&&!grin)s('M-12 0 Q-3 4 9 1',2.6);
        else if(id==='vera'||id==='ivy'||id==='hr'){
          p('M-15 -4 Q1 -1 10 0 Q-3 13 -15 -4 Z',white,1.9);
          e(x<0?4:-3,2,3.4,3.4,ink);
          p('M-19 -10 L-9 -5 L-12 -10 L11 1 L-11 -2Z',ink);
        }else if(id==='frank'||id==='hank'||id==='gus'||id==='director'){
          p('M-11 -1 Q-1 -5 10 -1 Q9 6 0 6 Q-7 6 -11 -1Z',white,1.9);
          e(x<0?3:-2,1,3.8,4.2,ink);
          s('M-13 -2 Q-2 -6 10 -1',2.4);
          s('M-6 9 L3 10',1.6,deep);
        }else{
          p('M-12 0 Q-3 -12 10 -2 Q7 9 -2 8 Q-10 7 -12 0Z',white,1.9);
          e(x<0?3:-2,1,4.9,5.8,ink);
          e(x<0?4:-1,-1,1.4,1.4,white);
          if(skirt)p('M-18 -6 L-11 -4 L-12 -9 L-8 -6 Q2 -10 10 -2 Q-4 -7 -11 2Z',ink);
        }
        if(worried||panic)p('M-16 -8 Q-4 -11 4 -17 L9 -13 Q-3 -7 -16 -8Z',ink,1.2);
        else if(skirt)p('M-16 -9 L-8 -14 L10 -10 L10 -7 L-8 -11Z',ink,1);
        else p('M-16 -12 L-3 -16 L11 -11 L10 -6 L-7 -11Z',ink,1.2);
        c.restore();
      }
      if(id==='hr'){
        p('M-28 44 L12 49 Q18 68 1 69 Q-20 69 -28 44 Z M17 49 L50 39 Q48 65 32 66 Q17 68 17 49Z','#fff6d62c',4.6,burg);
        s('M-28 44 L12 49 L18 49 L50 39',3.2,red);
        s('M-23 52 L-32 56 M12 54 L17 54',4,burg);
        s('M-18 50 L-13 51 M-14 54 L-9 54 M39 47 L44 45',2,white);
        e(-24,47,1.9,1.9,gold);e(46,44,1.9,1.9,gold);
      }else if(id==='director'){
        s('M-31 58 L-21 53 M14 53 L17 53',5.2,ink);
        e(-4,55,17,17,'#15556787',4.7);
        e(31,53,14.5,16,'#15556787',4.7);
        s('M-16 51 L-9 44 M-15 57 L-6 47 M28 48 L33 42 M31 50 L37 43',2.2,white);
      }else if(id==='maya'){
        s('M-26 59 L-17 53 M12 56 L17 56',4,teal);
        e(-3,56,15,15,'#fffddc16',4.4,teal);
        e(30,54,12,14,'#fffddc18',4.4,teal);
        s('M-13 53 L-8 47 M-14 58 L-9 52 M34 48 L37 45',1.7,white);
      }else if(id==='ed'){
        p('M-24 39 L13 38 L12 65 L-16 64 Z M18 38 L44 37 L40 63 L21 65Z','#fff4dd22',5);
        s('M-30 47 L-22 44 M13 45 L20 45',4.5);
        s('M-18 48 L-13 42 M-17 53 L-11 46 M32 49 L37 42',1.7,white);
      }
      if(id==='gus'){
        p('M8 55 Q10 49 20 50 L25 61 Q43 67 36 75 Q25 84 6 76 Q-3 68 8 62Z',cheek,2.5);
        e(19,66,7,3,amber);s('M7 72 Q9 69 14 73',2);
        p('M20 78 Q-3 67 -17 89 L-7 85 L-9 91 L16 80 L35 87 L32 83 L46 88 Q39 72 20 78Z',silver,2.5);
      }else if(id==='frank'){
        p('M19 49 L27 59 L46 64 L17 72 L11 69',peach,2.3);
        p('M16 71 L43 65 L25 70Z',burnt);
        p('M-5 78 Q10 69 19 74 Q28 68 41 74 L20 77 L17 76Z',ink,1);
      }else if(id==='ed'){
        p('M12 53 Q18 51 27 63 Q41 67 35 76 Q20 82 10 73 L9 69',cheek,2.4);
        e(26,69,5,2,skin);
        s('M9 74 L17 76 M-22 68 L-16 71',1.3,deep);
      }else if(id==='director'){
        p('M15 56 L33 72 L12 76 L8 72',base,2.4);
        p('M-7 81 Q4 69 18 77 Q31 70 44 79 L22 82 L18 80 L10 82Z',white,2);
        p('M-25 65 L-9 91 L13 99 L37 91 L26 112 L29 124 L11 118 L-12 105 Z',hair,3);
        p('M-19 81 L3 103 L15 106 L28 100 L20 108 L24 118 L3 111Z',glint);
      }else if(skirt){
        p('M14 57 L23 72 L13 76 L9 73',base,1.9);
        p('M11 71 L20 71 L14 75 Z',low);
      }else{
        p('M15 56 L32 72 L11 76 L7 71',base,2.4);
        s('M11 72 L14 74',1.7,deep);
        if(id==='hank')p('M-11 91 L-5 77 L11 74 L19 77 L39 74 L43 85 L22 80 L12 81Z',ink);
      }
      if(id==='june')for(const [x,y] of [[-13,69],[-6,69],[-9,75],[2,71],[29,71],[35,68],[34,74]])e(x,y,1.2,1.2,rust);
      if(box){
        c.save();c.translate(13,id==='gus'?93:89);
        p('M-15 5 Q2 -8 16 4 Q2 1 -15 5Z',skirt?burg:ink,1.5,skirt?burg:ink);
        s('M-16 2 L-17 7 M-5 9 L6 8',1.7,deep);c.restore();
      }else if(panic)shriek(id==='ivy'?11:14,id==='gus'?96:91,id==='ivy'?12:skirt?13:17,id==='gus'?12:14);
      else if(grin&&id!=='frank'){
        c.save();c.translate(14,id==='gus'?94:89);c.scale(skirt ? .78:.95,id==='gus' ? .75:1);
        p('M-19 -8 Q0 -5 20 -9 Q13 15 -3 12 Q-12 10 -19 -8Z',ink,skirt?2.8:2,skirt?burg:ink);
        p('M-15 -6 Q0 -3 17 -7 L14 0 Q1 4 -12 1Z',white);
        p('M-8 5 Q2 7 10 4 Q3 15 -8 5Z',white);
        s('M-6 -4 L-5 1 M3 -4 L4 1 M11 -5 L11 0',.9,peach);
        c.restore();
      }
      else if(id==='hr'){
        p('M-5 82 L8 84 L13 82 L18 84 L31 80 Q24 97 10 93Z',burg,1.8,deep);
        s('M-1 84 Q15 89 28 82',2.4,milk);
        e(35,77,1.9,2,deep);
      }else if(id==='director'){
        s('M-2 84 Q16 94 32 83 M-4 88 L1 83',2.7,ink);
        s('M4 92 L15 93',1.4,deep);
      }else if(id==='frank'){
        p('M-9 77 Q12 83 41 76 L29 92 Q14 102 3 91Z',ink,2.5);
        p('M-4 80 Q17 84 38 78 L32 86 Q15 91 2 86Z',white);
        p('M12 92 Q19 88 25 92 Q19 97 12 92Z',red);
        s('M-12 74 L-6 84 M5 95 L16 101 M29 98 L35 94',1.8,low);
        s('M9 82 L11 88 M20 82 L21 87 M31 80 L29 88',1,peach);
      }else if(skirt){
        const sad=id==='vera'||id==='maya';
        if(sad)p('M-2 90 L8 82 L15 84 L19 82 L29 90 Q14 98 -2 90Z',burg,1.7,deep);
        else p('M-3 84 L9 82 L14 84 L20 81 L28 85 Q17 104 -3 84Z',red,1.8,deep);
        if(!sad)p('M1 86 Q13 88 25 85 Q16 92 7 89Z',white);
        else s('M1 89 L14 87 L26 89',1.5,plum);
        s('M11 91 L16 91',1.2,peach);
      }else if(id==='omar'){
        p('M-6 80 Q8 89 32 81 Q18 103 5 93Z',ink,1.8);
        p('M-1 84 Q15 89 29 83 L24 89 L5 89 Z',white);
        s('M-10 78 L-7 83 M8 99 L16 100',1.6,deep);
        p('M2 101 Q14 108 27 100 L21 110 L11 114 Z',teal,2);
      }else{
        p('M-4 92 Q15 80 32 92 L18 90Z',ink,1.9);
        s('M-10 82 L-13 88 M9 96 L22 96 M-9 97 L-11 100 M-4 99 L-5 103 M5 103 L4 106 M16 103 L15 106 M23 102 L22 105',1.5,deep);
      }
      if(id==='rose'){
        e(-34,68,14,17,teal,3);e(-36,67,8,11,cyan,2);
        s('M-34 70 Q-41 89 -8 93',3);
        e(-7,93,6,4,gold,2.2);
      }
      if(id==='vera'){
        p('M-15 61 L12 61 L11 70 Q-12 79 -15 61Z M17 61 L43 58 Q40 74 22 71 Z','#ffecce48',2.6,burg);
        s('M11 63 L18 63 M-29 58 L-16 63',2.6,burg);
        s('M-15 62 Q-16 100 -37 103 Q-41 103 -35 85',1.6,gold);
        s('M-10 80 L-14 87 M3 96 L10 98 M26 74 L33 81',1.5,deep);
      }
    }
    function ear(x,y,k=1){
      c.save();c.translate(x,y);c.scale(k,k);
      p('M5 -4 C1 -17 -12 -15 -12 -4 Q-12 10 -3 11 Q5 13 5 5',base,3);
      p('M-8 -3 Q-5 -10 1 -2 L-3 2 L0 6 L-5 4',low);
      s('M-7 -5 Q-1 -8 1 -2 L-3 0',1.6);
      c.restore();
    }
    function shriek(x,y,w,h){
      c.save();c.translate(x,y);c.scale(w/16,h/15*(1+flail*.12));
      p('M-15 4 Q-13 -16 0 -15 Q15 -16 15 6 Q14 16 3 15 L-6 15 Q-17 14 -15 4Z',black,2.7);
      p('M-10 -6 Q0 -19 10 -6 L7 -4 L-7 -4 Z',white);
      p('M-10 11 Q-5 5 1 8 Q7 5 10 10 Q6 15 -7 13Z',red);
      s('M-18 6 L-17 12 M18 6 L17 10',1.5,ink);
      c.restore();
    }
    function shock(x,y,rx,ry,dir=1){
      e(x,y,rx,ry,white,2.1);
      e(x+1.7*dir+flail,y-ry*.25,rx*.27,ry*.34,ink);
    }
    function schemer(){
      p('M-36 30 L24 16 L38 24 L39 44 L36 58 L41 74 Q38 89 33 100 L40 106 Q36 117 12 113 L-24 88 L-34 66 Z',skin,3.6);
      p('M-37 28 L28 20 L32 29 L-13 37 L-17 55 L-9 61 L-15 76 L1 94 L26 106 L35 104 Q30 116 13 111 L-24 85 Z',rose);
      p('M-29 64 L-15 83 L19 110 L-25 94 Z',rust);
      p('M-11 82 L10 94 L30 94 L27 99 L7 99 Z',burnt);
      p('M-26 73 Q-45 67 -44 39 L-52 44 L-46 30 L-55 31 Q-39 22 -39 11 L-30 18 Q-13 3 18 6 Q37 7 53 1 L44 12 L54 10 Q49 28 23 28 L-17 31 L-12 37 L-20 45 L-20 64 Z',ink,3);
      p('M-42 28 Q-20 7 11 11 Q31 14 42 9 Q36 16 6 15 Q-24 15 -42 28 M-40 34 Q-34 23 -11 19 L11 19 L-14 23 Q-31 25 -40 34',shade);
      p('M-40 35 Q-6 21 16 24 Q39 25 49 15 Q39 31 -18 31 L-12 37 L-21 47 L-21 64 L-29 64 Z',black);
      s('M-32 29 Q-26 24 -18 23 M25 12 L35 10',1.4,aqua);
      ear(-34,62);
      p('M-14 44 L7 44 L16 51 L9 60 L-1 61 L-14 53 Z M26 46 L38 39 L39 50 L32 56 L25 56 Z',rose);
      if(panic){shock(2,49,10,9);shock(32,47,6,7)}else if(!blink){
        p('M-8 46 Q-4 59 12 54 L14 51 Z M25 50 Q33 58 38 45 L37 43 Z',white,1.8);
        e(9,51.5,3.3,3.9,black);e(34.5,48.8,2.9,3.7,black);
      }else s('M-8 49 Q-1 53 13 51 M26 50 L38 46',3);
      p('M-17 42 Q-10 29 4 39 L17 47 L16 50 Q-5 39 -17 42 M24 45 Q36 28 46 33 L40 39 L26 49',black);
      p('M21 43 L33 57 L58 64 L24 72 L17 68 L23 64 Z',peach);
      p('M24 67 L54 64 L34 70 L23 72 L17 68 Z',burnt);
      s('M26 45 L35 56 L58 64 L26 71 M17 67 Q19 64 24 68',2.7);
      if(panic){shriek(16,87,17,14);return}
      p('M-8 65 Q12 78 39 72 L36 82 Q21 102 1 82 Z',ink,2.6);
      p('M-4 69 Q14 80 38 74 L35 81 Q14 86 3 77 Z',white);
      p('M12 86 Q23 83 28 88 Q21 92 12 86',red);
      s('M8 75 L10 80 M19 77 L20 81 M29 76 L29 81',.9,'#bd925c');
      p('M-14 68 Q-10 58 0 64 Q-10 64 -14 68 M-11 70 Q-5 85 6 89 Q-6 79 -11 70',rust);
      s('M-9 58 L-2 60 M4 60 L11 58 M18 98 L27 97',1.5,rust);
      s('M-13 33 L6 32',1.5,milk);
    }
    function clerk(){
      p('M-40 34 L-16 18 L29 15 L39 34 L34 59 L39 83 L29 105 L10 113 L-21 101 L-32 74 Z',peach,3.5);
      p('M-22 38 L29 28 L36 38 L31 61 L36 80 L24 101 L9 99 L-11 85 Z',skin);
      p('M-29 53 L-17 60 L-8 88 L8 102 L30 96 L26 103 L10 111 L-17 99 Z',burnt);
      p('M-28 66 L-41 58 L-46 45 L-41 24 L-51 25 L-38 17 L-42 8 L-24 12 Q0 3 26 11 L24 2 L35 11 Q45 6 48 22 L42 19 L46 32 L34 29 L34 38 L27 25 Q10 29 -11 25 L-7 36 L-22 33 L-21 61 Z',rust,3.3);
      p('M-40 24 L-30 24 L-19 17 Q-2 11 21 16 L8 14 L30 16 L27 9 Q36 13 37 20 L33 19 Q19 26 -11 19 L-24 28 Z',ochre);
      p('M-42 40 L-38 27 L-29 35 L-22 30 L-23 57 L-30 62 Z M-18 27 L-12 21 L8 27 L-6 28 L-10 34 Z','#713628');
      s('M-28 21 Q-13 12 4 15 M7 18 L16 19 M40 16 L43 23',1.8,gold);
      ear(-33,66,1.03);
      p('M-21 46 L8 45 L14 61 L8 72 L-10 70 Z M20 41 L36 38 L37 66 L32 70 L24 63 Z',burnt);
      for(const x of [-3,32]){
        c.save();c.translate(x,x<0?55:53);c.scale(x<0?1:.72,1);
        p('M-13 1 Q-8 -10 8 -6 L11 5 L3 11 L-9 9Z','#b67353');
        if(panic)shock(-1,0,9,10);
        else if(grin){
          e(-1,0,8,8.8,white,2);e(2,0,3.7,5,ink);e(3,-2,1.1,1.3,white);
          s('M-9 -9 Q-3 -14 4 -11',1.5,burnt);
        }else if(blink)s('M-11 0 Q-2 5 10 1',2.4);
        else{
          p('M-11 0 Q-2 -2 9 0 Q6 8 -2 6 Q-9 6 -11 0Z',white,1.6);
          e(4,2.4,2.8,3.2,ink);s('M-12 0 L10 -1',2);
        }
        s('M-8 9 Q-5 12 3 11 M-7 -4 L4 -6',1.3,rust);
        c.restore();
      }
      if(grin||panic){
        p('M-19 40 Q-12 21 6 31 L7 35 Q-8 28 -19 40 M19 31 Q31 22 43 38 Q29 29 20 36Z','#713628',1);
        s('M-5 29 L12 28 M4 31 L13 30',1,burnt);
      }else p('M-18 40 Q-6 38 7 32 L8 37 Q-7 44 -18 40 M19 31 L41 37 L40 40 Q31 41 19 35Z','#713628');
      p('M-21 46 Q-9 42 12 46 Q15 70 0 69 L-8 69 Q-21 68 -21 46 Z M21 45 Q32 41 45 43 Q48 66 37 66 L32 66 Q20 66 21 45Z','#e6f3b316',4.7);
      s('M-31 56 L-20 50 M12 50 Q17 47 21 49',4);
      s('M-16 53 L-10 48 M-16 58 L-7 49 M34 49 L37 46',1.6,white);
      p('M16 51 L30 72 L16 78 L10 73',rose,2.6);
      p('M17 60 L27 71 L20 71Z',skin);
      if(panic){shriek(10,92,17,14);return}
      if(grin){
        p('M-13 74 Q11 85 35 74 Q30 100 13 100 Q-3 98 -13 74Z',ink,2.1);
        p('M-10 76 Q12 86 33 76 L30 85 Q10 92 -5 84 Z',white);
        p('M0 91 Q13 94 25 90 Q15 104 0 91',white);
        s('M1 80 L2 86 M13 82 L13 88 M23 80 L22 87 M15 94 L15 98 M7 93 L7 96',.9,'#ad7d57');
        s('M-14 77 Q-12 72 -6 73 M-13 82 L-7 89 M31 91 L35 84 M29 73 Q35 69 37 76',1.6,rust);
      }else{
        p('M-8 92 Q11 74 31 92 Q10 85 -8 92',ink,1.3);
        s('M-9 90 L-11 95 M6 94 Q14 89 22 95 M0 78 L-7 83 M-13 72 L-8 75',1.5,rust);
      }
      s('M-7 99 L-6 96 M-1 102 L0 99 M6 104 L7 101 M14 105 L14 102 M21 102 L21 99 M-14 96 L-12 94',1.25,ink);
    }
    function director(){
      p('M-25 27 Q-12 -5 30 7 Q53 15 51 50 Q71 57 64 78 Q60 108 21 117 Q-25 120 -44 97 Q-64 85 -53 53 Q-42 33 -25 27Z',peach,4);
      p('M-21 30 Q-11 0 26 8 Q50 14 48 44 L36 37 L33 51 L12 54 L4 39 L-24 48 Z',skin);
      p('M-39 57 Q-33 72 -13 67 L-6 92 Q23 112 59 88 Q47 113 13 114 Q-39 113 -45 80 Z',burnt);
      p('M-31 85 Q-21 104 16 104 Q36 105 55 92 Q33 112 13 109 Q-21 109 -31 85',rust);
      p('M-41 65 Q-57 58 -57 36 L-49 38 L-55 24 L-45 29 L-45 20 L-31 26 L-26 18 L-17 26 L-25 38 L-21 54 L-32 57 Z',teal,3);
      p('M-53 41 L-40 44 L-33 58 L-44 62 Z',ink);
      s('M-46 32 L-37 35 M-47 37 L-38 39 M-40 29 L-29 33',1.3,aqua);
      ear(-45,59,1.24);
      p('M-14 18 Q1 4 24 11 Q6 8 -9 18 Z',white);
      e(-10,24,3,2,white);
      s('M9 24 Q19 19 28 22 M16 26 Q24 24 30 27',1.6,burnt);
      p('M-28 41 L-4 34 L12 46 L4 53 L-12 57 Z M28 42 L49 33 L50 44 L36 51 Z',burnt);
      if(panic){shock(0,42,12,10);shock(40,40,7,8)}else if(!blink){
        p('M-12 43 L10 41 Q12 53 0 52 Q-8 52 -12 43 M30 41 L46 39 Q47 49 39 49 Q33 49 30 41',white,2);
        e(5,44,3.5,4,ink);e(41,42,3.4,4,ink);
      }else s('M-10 45 L8 46 M32 42 L45 42',3.5);
      p('M-25 39 Q-12 22 1 31 L14 39 L10 44 Q-6 36 -25 39 M29 38 Q49 22 54 33 Q43 34 31 44 Z',black);
      if(panic)shriek(18,85,22,18);
      else{
      p('M-19 65 L51 64 Q46 104 16 99 Q-2 98 -19 65',black,2);
      p('M-11 72 Q14 78 48 69 L45 80 Q17 88 -5 81 Z M4 89 Q22 94 40 85 Q26 102 4 89',white);
      s('M2 75 L5 82 M14 77 L15 83 M27 76 L27 82 M38 74 L37 81',1.2,'#ad7d57');
      p('M-9 79 L-59 91 L-54 101 L-4 84 Z','#7a3520',2.4);
      p('M-40 86 L-34 84 L-30 94 L-37 96 Z',gold,1.5);
      e(-56,96,4,6,red,1.8);s('M-57 93 L-58 97',2,gold);
      }
      p('M20 57 Q-11 44 -25 72 Q-31 80 -35 69 Q-30 87 -7 75 L-12 79 Q7 80 20 66 Q33 77 55 71 L51 66 Q65 73 67 58 Q63 66 56 61 L41 56 Q29 51 20 57Z',ink,2.6);
      p('M-23 73 Q-5 56 10 59 Q-4 60 -23 73 M-10 72 Q-3 65 10 63 Q0 68 -10 72 M35 58 L51 62 L54 65 Z',shade);
      p('M15 41 Q21 36 27 44 Q43 40 45 51 Q47 64 29 64 Q17 67 11 59 Q8 52 15 41',rose,2.4);
      p('M12 54 Q18 63 30 60 Q42 59 45 50 Q45 65 24 64 Q13 63 12 54',burnt);
      e(33,49,6,2.5,skin);
      s('M13 57 Q16 53 22 57 M-26 49 L-14 53 M-26 55 L-16 56 M7 102 Q20 107 30 101',1.5,rust);
    }
    function secretary(){
      p('M-40 110 Q-68 114 -66 87 Q-59 93 -56 80 Q-75 43 -42 28 C-54 2 -13 -9 18 12 Q46 13 43 47 L36 70 Q42 92 52 85 Q51 104 26 104 L-22 100 Z',ink,3);
      p('M-43 26 Q-49 -4 11 12 Q-24 8 -43 26 M-35 20 Q-4 -3 30 22 Q12 14 -35 20 M-54 45 Q-48 28 -14 29 Q-38 37 -54 45 M-49 94 L-56 101 Q-36 102 -30 84 Z',shade);
      p('M-52 54 Q-37 27 31 29 L25 23 Q-33 19 -52 54',red,1.8);
      s('M-29 12 Q-13 6 -1 9 M-50 37 L-39 32',1.6,aqua);
      p('M-30 48 L19 28 Q30 38 32 60 L29 83 Q25 103 14 111 L-5 104 L-23 80 Z',skin,3.6);
      p('M-26 52 L0 39 L9 45 L-8 53 L-13 80 L-5 101 L-24 81Z',rose);
      p('M-31 89 Q-43 77 -36 52 Q-27 36 -8 33 L23 29 L21 38 Q1 36 -9 53 L-12 44 L-21 70 Z',black);
      ear(-26,75,.9);
      e(-27,86,5.5,5.5,milk,1.7);
      s('M-10 53 L-2 48 L11 53 M20 51 Q30 46 35 52',2.4);
      p('M-28 54 L10 58 L14 65 L10 74 L1 76 L-11 73 Z M19 62 L46 49 L38 66 L34 72 L25 72 Z','#b5d2b5',3.7);
      if(panic){shock(-2,65,8,8);shock(30,63,6,7)}
      else if(blink)s('M-10 66 L8 66 M24 66 L36 62',2.8);
      else{
        p('M-9 64 L9 63 Q4 74 -7 68 Z M24 63 L36 59 Q36 67 27 68 Z',white,1.7);
        e(4,65,2.6,3.4,ink);e(32,63,2.3,3,ink);
      }
      s('M12 62 Q17 59 22 62 M-15 61 L-9 64 M-11 60 L-6 63 M35 60 L39 56',2.4);
      e(-21,58,1.6,1.6,white);
      p('M17 65 L25 77 L15 81 L11 79',peach,1.7);
      p('M-11 80 L2 78 L7 86 L-8 85 Z',rose);
      if(panic){shriek(12,92,12,12);return}
      if(box){p('M0 94 Q14 80 27 94 Q14 89 0 94Z',burg,2);return}
      if(grin){p('M-1 83 Q13 88 28 82 Q18 108 -1 83Z',white,2.4,burg);return}
      p('M4 91 L13 86 L18 87 L21 85 L28 88 Q19 104 4 91',red,1.4,burg);
      s('M6 91 L23 89',1.5,burg);
      s('M14 94 L19 94',1.3,white);
    }
    const cloth=coat|| (boss?teal:ruth?red:me?gold:milk);
    const fold=lining|| (boss?ink:ruth?burg:me?ochre:'#bab592');
    function uniform(){
      if(skirt){
        p('M-19 115 L-51 133 L-53 160 L-28 204 L-38 220 Q10 236 44 222 L35 204 Q73 166 42 130 L21 113 Z',coat,5.5);
        p('M-49 137 L-29 148 L-17 198 L-26 210 L37 217 L18 227 L-34 219 L-25 202 Z',lining);
        if(id==='hr'){
          p('M-23 113 L16 171 L40 126 L19 112 L8 124 L-10 111Z',accent,3);
          p('M-19 113 L-42 133 L-25 139 L-36 146 L18 182 Z M32 119 L18 174 L48 140 L37 139 L45 131Z',milk,3);
          for(let j=0;j<7;j++)e(-14+j*6,121+Math.sin(j*.5)*9,3.8,3.8,white,1.3);
          p('M-27 161 L-4 158 L-2 186 L-26 189Z',milk,2.5);
          p('M-28 162 L-5 158 L-4 167 L-27 170Z',burg,1.4);
          s('M-21 174 L-11 173 M-21 180 L-7 178',2,ink);
          s('M-27 201 L34 201',3.4,teal);
        }else if(id==='ivy'){
          p('M-22 105 L24 110 L27 130 L-18 143 L-28 136Z',ink,3);
          s('M-14 154 L31 143 M-9 168 L44 157 M-4 184 L44 174 M0 200 L38 190',6,cyan);
          p('M-24 119 L28 119 L16 144 L-9 144 L-50 161 L-46 146 L-60 142 L-26 134Z',accent,3);
          p('M-8 130 L17 139 L4 139 L-31 150 Z',burg);
        }else if(id==='vera'){
          p('M-26 116 L14 178 L42 126 L20 114 L10 130 L-13 112Z',milk,3);
          p('M-20 115 L-44 135 L-29 141 L-37 151 L19 190 L-2 143 Z M31 122 L20 179 L48 143 L35 138 L41 132 Z','#945871',3);
          e(-23,148,8,8,accent,2);e(-23,148,3.6,3.6,red);
          for(const y of [184,197,210])e(19,y,3.4,3.4,gold,1.8);
          return;
        }else if(id==='rose'){
          p('M-22 112 L18 113 L35 127 L23 159 Q2 138 -24 155 L-36 125Z',milk,3.1);
          p('M-18 126 Q-7 114 8 127 Q22 119 28 130 L18 145 L7 137 L-11 144Z',accent,2.7);
          e(8,134,6,6,teal,2);
          p('M-28 168 L0 164 L2 180 L-26 183Z',white,2.2);
          s('M-23 172 L-10 170 M-22 177 L-5 175',2,red);
        }else if(id==='june'){
          p('M-20 115 L6 127 L22 118 L34 129 L13 166 L-42 130Z',white,2.8);
          p('M-19 118 L4 133 L25 120 L35 130 L22 140 L32 180 L14 169 L8 142 L-17 150 L-33 121Z',accent,2.6);
          for(const [x,y] of [[-12,132],[1,140],[15,134],[22,157],[29,129]])e(x,y,2.3,2.3,milk);
        }else{
          p('M-25 115 L13 166 L34 121 L19 113 L9 126 L-13 112Z',white,3);
          p('M-24 124 L-5 132 L9 124 L23 130 L34 122 L27 144 L15 140 L2 145 L-23 141 Z',accent,3);
          e(8,134,6.9,6.9,aqua,2);
          p('M-26 163 L-7 159 L-10 167 L-30 173 Z',ink);
          e(-15,164,2.6,2.6,milk);
        }
        if(id!=='ivy')for(const y of [174,188])e(15,y,3.3,3.3,milk,1.7);
        p('M-30 201 L39 201 L42 215 L-34 215Z',ink,2);
        p('M1 201 L26 201 L26 215 L1 215 Z',gold,2);
        p('M7 205 L23 205 L23 211 L7 211 Z',ink);
        return;
      }
      if(id==='director'){
        p('M-30 116 L-63 131 L-45 205 L-62 285 L-2 290 L11 273 L23 284 L54 275 L44 204 L58 131 L31 117Z',coat,5);
        p('M-59 136 L-34 177 L-36 238 L-23 268 L7 270 L-5 287 L-58 281 L-42 199Z',lining);
        p('M-20 113 L13 98 L28 119 L37 145 L10 246 L-30 154 Z',ink,3);
        p('M-29 114 L-54 137 L-30 141 L-43 154 L10 245Z M31 114 L10 244 L55 151 L42 143 L56 135Z','#a16a82',3);
        p('M-24 106 Q6 126 31 110 L40 134 L19 146 L39 218 L22 205 L9 227 L4 149 L-25 129 Z',accent,3.3);
        p('M-18 118 Q4 137 34 119 L18 136 L-6 132Z M9 148 L17 149 L24 196Z',burg);
        s('M-21 113 Q-2 123 10 119 M12 143 L15 147 M14 162 L16 188',2.2,gold);
        s('M-42 222 L-9 226 M10 243 L10 265',3);
        for(const y of [242,258])e(5,y,3.9,3.9,gold,1.6);
        return;
      }
      if(id==='frank'){
        p('M-30 116 L-71 133 L-57 209 L-63 277 L-2 280 L19 262 L31 277 L56 271 L46 213 L65 136 L32 114Z',coat,5.3);
        p('M-61 146 L-39 199 L-43 260 L3 267 L-4 276 L-61 274 L-54 205Z',lining);
        s('M-44 151 L-33 185 L-38 248 M-26 155 L-21 195 L-23 250 M-9 172 L-9 262 M43 143 L31 179 L40 264 M-44 210 L45 214 M-50 236 L44 242',3.2,lining);
        p('M-17 117 L21 110 L32 132 L22 222 L-31 135Z',milk,3);
        p('M6 142 L23 136 L21 160 L31 193 L18 219 L6 190 L13 157Z',gold,3);
        s('M11 174 L24 184 M10 187 L23 198',5,ink);
        p('M-26 116 L-49 134 L-27 143 L-43 155 L20 229Z M31 115 L19 227 L59 148 L43 139 L55 131Z','#ea6842',3.2);
        p('M-47 177 L-38 162 L-32 171 L-24 164 L-19 176 Z',milk,2.4);
        s('M-48 178 L-17 176 M-42 234 L-11 237 M20 228 L19 261',3.2);
        for(const y of [232,249])e(14,y,4,4,gold,2.1);
        return;
      }
      if(heavy){
        p('M-23 115 L-66 132 L-73 208 L-63 257 L65 266 L76 198 L63 129 L23 111Z',coat,5.8);
        p('M-59 139 L-33 157 L-20 223 L-32 216 L-18 236 L66 241 L63 260 L-60 254 L-65 212Z',lining);
        p('M-24 111 L-7 147 L10 127 L27 148 L36 122 L23 111 L12 124 L-12 106Z',milk,3);
        p('M-42 128 L-14 181 L8 151 L46 174 L53 130 L44 119 L36 157 L-6 160 L-32 119Z',lining,2.8);
        p('M-42 158 L44 156 L51 242 L-39 242 Z',lining,3);
        for(const x of [-27,31])e(x,168,5.4,5.4,accent,2.4);
        p('M-27 185 L26 185 L24 211 L4 221 L-24 214 Z',coat,3);
        s('M-21 193 L19 193',2.5);
        if(id==='gus'){
          p('M-21 155 L15 155 L17 169 L-20 170Z',milk,2.3);
          s('M-15 162 L7 162',3,teal);
        }else{
          p('M10 184 L21 145 L27 144 L28 151 L16 184Z',red,2.2);
          p('M-22 174 L15 174 L6 199 L-16 199Z',gold,2.7);
          p('M-2 174 L-12 186 L-4 185 L-7 197 L4 181 L-3 182Z',ink);
        }
        p('M-61 236 L67 238 L64 258 L-62 256Z',ink);
        p('M-5 241 L24 241 L24 254 L-5 254Z',dust,2);
        s('M1 247 L18 247',3);
        if(id==='gus'){
          e(-42,259,10,11,teal,3,gold);
          s('M-47 262 L-57 287 L-50 289 M-44 263 L-37 292 L-47 292 M-38 261 L-24 284 L-32 287',5,ink);
          s('M-47 262 L-57 287 L-50 289 M-44 263 L-37 292 L-47 292 M-38 261 L-24 284 L-32 287',3,gold);
        }
        return;
      }
      p('M-18 112 L-54 133 L-61 170 L-44 202 L-49 242 L-40 257 L47 259 L54 248 L46 230 L62 151 L38 123 L21 115 Z',coat,5.2);
      p('M-52 142 L-29 192 L-27 210 L-12 223 L-34 218 L-12 244 L-46 248 L-42 187Z',lining);
      p('M-21 114 L-3 154 L15 139 L36 158 L22 114 L8 127 Z',milk,3);
      p('M-48 249 L49 249 L45 267 L-46 265 Z',ink);
      p('M6 252 L27 252 L27 263 L6 263 Z',gold,2);
      s('M11 258 L23 258',3);
      if(id==='ed'){
        p('M-43 128 L-29 121 L-20 249 L-36 251Z M42 130 L53 135 L40 249 L28 249Z',burg,3);
        p('M-10 134 Q0 127 11 137 Q23 126 33 132 L27 151 L12 146 L-7 155Z',accent,3);
        e(11,141,6,6,burg,2);
        p('M-19 174 L18 171 L17 199 L-1 205 L-18 199Z',milk,2.5);
        s('M-12 164 L-11 181 M-4 161 L-3 179',4,ink);
        s('M5 160 L5 178',4,red);
        for(const x of [-26,34])e(x,243,4,4,gold,2);
      }else{
        p('M-50 126 L-30 119 L74 242 L54 254Z','#a96034',3.6);
        p('M6 137 L20 138 L21 158 L28 172 L18 205 L3 177 L11 156Z',navy,2.3);
        p('M-29 176 L5 176 L5 216 L-28 212 Z',lining,2.6);
        p('M-36 166 L2 162 L3 183 L-32 187Z',white,3);
        s('M-36 166 L-16 175 L2 162',2.6);
        p('M41 227 L87 221 L87 295 L24 298 L24 257Z',rust,4);
        p('M42 228 L87 222 L90 250 L49 260 L25 255Z','#b77840',3);
        e(55,254,5,5,gold,2);
      }
    }
    function jacket(){
      if(outfit){uniform();return}
      if(boss){
        p('M-24 116 L-87 135 Q-131 167 -107 264 L-110 307 L109 306 Q148 223 80 135 L29 116 Z',teal,6);
        p('M-94 140 L-47 216 L33 289 L100 269 L117 237 L110 303 L-107 302 L-90 266 Z',ink);
        p('M68 139 Q116 199 111 249 Q102 208 68 139',shade);
        p('M-27 113 L-5 109 L46 115 L54 211 Z',white,4);
        p('M11 134 L23 149 L17 176 L52 210 L47 167 L32 147 L35 131Z',red,3);
        p('M32 148 L44 162 L43 154 L38 148 Z M24 152 L21 160 L40 180 L47 183 L46 172 Z',gold);
        p('M-44 122 L-19 139 L-33 157 L58 229 L49 198 L-28 111 Z M40 115 L53 202 L77 146 L62 141 L70 134 Z',shade,4);
        p('M-56 183 L-47 163 L-37 173 L-23 168 L-11 179 Z',milk,3);
        s('M-57 184 L-11 179 M50 220 L63 289',4);
        for(const x of [10,77])for(const y of [230,260])e(x,y,6,5,gold,2.6);
        p('M-86 232 L-25 245 L-31 258 L-91 246 Z',teal,3);
        return;
      }
      if(me){
        p('M-24 116 L-61 131 L-62 156 L-45 212 L-44 263 L10 272 L32 251 L43 262 L61 253 L48 211 L57 132 L26 117 Z',gold,5.6);
        p('M-61 137 L-45 146 L-30 205 L-32 249 L22 260 L7 269 L-42 259 L-42 208Z',ochre);
        p('M-42 129 L-1 119 L19 119 L39 128 L37 217Z',white,3);
        p('M9 143 L21 154 L17 189 L36 214 L33 174 L27 154 L30 138 Z',red,3.5);
        p('M-41 126 L-15 141 L-31 152 L35 221 L-15 114 Z M31 117 L35 212 L53 148 L45 143 L51 134 Z','#ffca55',3.3);
        p('M-17 113 L16 138 L5 157 L-19 134 Z M26 116 L32 150 L22 137Z',white,3);
        p('M-48 169 L-39 151 L-31 162 L-25 157 L-13 169 Z',milk,2.7);
        s('M-48 170 L-11 170 M35 215 L32 250 M-40 228 L-5 233 L-9 243 L-40 238',3);
        e(26,225,4,4,ink);e(25,243,4,4,ink);
        e(-8,157,7,7,milk,2);
        p('M-15 157 L-8 154 L-7 150 L-5 155 L-1 157 L-7 159 L-8 164 L-10 159 Z',red);
        return;
      }
      if(ruth){
        p('M-15 116 L-52 133 L-51 163 L-30 204 L-38 221 Q17 239 42 219 L39 202 Q75 162 38 128 L19 117 Z',red,5.6);
        p('M-51 135 L-22 158 L-13 203 L37 218 L15 224 L-35 219 L-26 201 Z',burg);
        p('M-21 115 L20 119 L12 169 L-31 148 Z',milk,3);
        p('M-29 120 L17 165 L-21 151 L-28 141 L-39 136 Z M22 120 L16 163 L40 139Z',white,3);
        for(const y of [174,188])e(17,y,3.7,3.7,milk,2);
        p('M-29 201 L39 201 L41 215 L-32 215Z',ink);
        p('M3 201 L26 201 L26 215 L3 215 Z',gold,2);
        p('M9 205 L22 205 L22 211 L9 211 Z',ink);
        return;
      }
      p('M-14 112 L-55 133 L-63 167 L-50 201 L-54 243 L-47 256 L47 259 L56 248 L49 230 L60 148 L39 123 L22 115 Z',milk,5.3);
      p('M-52 142 L-23 168 L-27 198 L-9 220 L-25 215 L-7 241 L-31 234 L-22 249 L-46 253 L-52 243 L-49 199 Z M26 247 L51 222 L48 233 L42 245 L52 245 L44 257Z','#bbb89b');
      p('M-18 113 L-1 154 L15 140 L37 154 L24 114 Z',white,3.3);
      p('M3 146 L11 139 L26 148 L19 161 L30 231 L19 248 L6 232 L13 160 Z',shade,3);
      p('M14 166 L21 171 L23 181 L13 175Z M12 191 L24 200 L26 211 L11 203Z M9 220 L28 232 L22 239 L9 232Z',teal);
      s('M-30 161 L-26 187 M-20 164 L-17 181',5,red);
      p('M-40 174 L-9 171 L-10 199 L-19 205 L-37 201 Z','#e1d3aa',3);
      s('M-35 180 L-25 179 M-41 226 L-30 233 M32 240 L44 237',2.6,teal);
      p('M-49 250 L49 252 L45 269 L-46 265 Z',ink);
      p('M5 253 L28 253 L28 265 L5 265 Z',gold,2);
      s('M12 259 L21 259',4);
    }
    function trousers(){
      if(skirt){
        p('M-32 208 L40 208 Q55 239 45 329 L51 351 L-47 354 L-40 324 Q-60 253 -32 208 Z',id==='maya'?teal:id==='june'?shade:id==='ivy'?red:fold,5.6);
        p('M-40 238 L-25 261 L-25 325 L35 345 L-43 349 L-34 324Z',ink);
        p('M22 216 L34 219 Q49 227 38 310 Z',id==='ivy'?burg:cloth);
        s('M14 238 L20 328 M-20 341 L-35 342',2.4);
      }else{
        p('M-48 252 L43 251 L44 282 L18 286 L5 286 L-14 288 L-47 281Z',ink);
      }
    }
    function legs(far){
      const side=far?1:-1;
      const dx=side*(boss?45:heavy?30:26);
      const swing=side*stride;
      const lift=walk?Math.max(0,-side*Math.cos(tick*10)):0;
      const ankleX=walk?side*(boss?20:10)+(skirt?46:57)*swing:dx+side*7;
      const ankleY=462-23*lift;
      const kneeX=walk?(skirt?side*15+12*swing+10*lift:side*(boss?32:19)+24*swing+21*lift):dx+side*4;
      const pants=far?black:boss?ink:heavy?fold:id==='frank'?navy:teal;
      const sh=boss?33:heavy?29:23;
      c.save();c.translate(ankleX,ankleY);c.rotate(walk ? .27*lift-.1*swing:0);
      if(skirt){
        p('M-14 -4 L-8 16 L-5 16 L-3 6 L12 16 L36 16 Q33 10 12 5 L6 -7 L-6 -11 Z',id==='ivy'||id==='maya'?ink:fold,3.6);
      }else{
        p('M-16 -8 L-19 11 L-18 15 L-1 15 L1 11 L4 15 L41 15 Q45 0 23 0 L8 -8 Z',black,4);
        p('M6 2 L23 2 L34 6 L15 6 Z',shade);
        s('M9 1 L15 -3 M17 1 L20 -1',2,milk);
      }
      c.restore();
      // The whole silhouette flexes at the knee, with a single drawn crease.
      const k=skirt?13:sh, foot=skirt?7:sh-5;
      c.beginPath();c.moveTo(kneeX-k,345);
      if(!skirt){
        c.lineTo(dx-sh,257);c.lineTo(dx+sh+1,257);c.lineTo(kneeX+k,346);
        c.lineTo(kneeX+k+2,357);
      }else c.lineTo(kneeX+k,346);
      c.lineTo(ankleX+foot,ankleY-2);c.lineTo(ankleX-foot,ankleY-2);
      c.lineTo(kneeX-k,367);
      if(!skirt)c.lineTo(kneeX-k-3,357);
      c.closePath();
      c.fillStyle=skirt?(far?low:base):pants;c.fill();
      c.lineWidth=4.9;c.strokeStyle=ink;c.stroke();
      if(!skirt&&!far){
        c.beginPath();c.moveTo(dx+sh*.53,288);c.lineTo(kneeX+k*.39,344);
        c.lineTo(kneeX+k*.04,349);c.lineTo(kneeX+k*.55,355);c.lineTo(ankleX+foot*.55,ankleY-10);
        c.lineWidth=2.2;c.strokeStyle=shade;c.stroke();
        c.beginPath();c.moveTo(kneeX-k,354);c.lineTo(kneeX+k*.5,358);
        c.lineTo(kneeX-k+2,361);c.closePath();
        c.fillStyle=ink;c.fill();
      }
    }
    function palm(open=false){
      if(open){
        p('M-12 0 L-17 17 L-23 27 Q-22 35 -12 27 L-11 48 Q-7 54 -4 49 L-1 35 L2 56 Q8 62 10 54 L11 34 L16 49 Q23 53 22 42 L17 21 L9 1Z',glow,4);
        s('M-12 24 L-6 18 M-2 10 L7 23',2,burnt);
      }else{
        p('M-10 -1 L-18 19 L-10 32 L10 35 L15 24 L20 22 L15 11 L8 -1Z',base,3.8);
        s('M-7 26 L-4 32 M1 25 L4 32 M7 14 L13 22',2.4,rust);
      }
    }
    function sleeve(far){
      const side=far?1:-1;
      const handUp=panic||wave&&!far;
      const ax=side*(boss?88:heavy?64:skirt?45:id==='frank'?60:51);
      c.save();c.translate(ax,149);
      const angle=panic?-side*(2.13+.52*Math.sin(tick*11+phase+side*1.8)):handUp?1.2:box?-.34:side*-.18+(walk?side*stride*.59:0);
      c.rotate(angle);
      c.scale(boss?1.19:heavy?1.12:skirt ? .76:1,1);
      p('M-19 12 Q-21 -20 0 -19 Q21 -19 20 18 L16 82 L-17 83Z',far?fold:cloth,4.8);
      p('M-16 -2 L-10 -8 L-4 66 L14 69 L14 77 L-15 79 Z',far?ink:fold);
      c.translate(0,71);
      c.rotate(panic?-side*(.85+.31*Math.sin(tick*10+side)):handUp?1.83+Math.sin(tick*8)*.13:box?-1.01:walk?-.47:far?-.36:-.47);
      p('M-17 -5 Q-14 -19 10 -11 L17 -4 L13 53 L-13 53Z',short?base:far?fold:cloth,4.6);
      p('M-15 -1 L-5 36 L10 43 L10 48 L-11 48 Z',short?low:far?ink:fold);
      if(short)p('M-22 -12 L20 -12 L20 8 L-22 8Z',heavy?cloth:white,4);
      else{
        e(-7,35,3,3,ink); e(-7,44,3,3,ink);
        p('M-12 51 L13 51 L13 61 L-12 61Z',white,3.3);
        c.translate(0,7);
      }
      c.translate(0,54);
      if(handUp)c.rotate(Math.sin(tick*8)*.28);
      if(!box)palm(handUp);
      c.restore();
    }
    function movingBox(){
      c.save();c.translate(boss?59:22,199);
      p('M-40 -9 L0 -48 L80 -46 L112 -15Z',ochre,4);
      p('M-5 -10 L-15 -57 L31 -61 L43 -10Z',milk,4);
      p('M31 -19 L37 -50 L85 -45 L82 -9Z',aqua,4);
      p('M34 -4 Q32 -56 19 -69 Q45 -65 45 -37 Q54 -75 81 -71 Q58 -55 53 -12Z',shade,3);
      p('M-42 -15 L76 -15 L76 74 L-42 74Z','#d39551',5);
      p('M76 -15 L110 -28 L110 58 L76 74Z','#a9582d',4);
      p('M-42 -15 L76 -15 L67 7 L-53 7Z','#eab970',4);
      p('M5 -15 L24 -15 L24 5 L21 2 L17 7 L15 3 L11 7 L5 4Z',milk);
      s('M49 51 L49 27 L41 36 M49 27 L57 36 M33 59 L64 59 M85 11 L101 6',4);
      p('M102 7 Q114 6 118 13 L117 32 Q108 42 105 37 L101 20Z',base,3.5);
      s('M109 13 L110 27',2,rust);
      p('M-42 14 L-26 12 Q-16 7 -15 18 L-5 20 Q5 21 0 32 L-8 43 L-35 45 L-49 37 Z',base,4);
      s('M-4 27 L-19 27 M-6 35 L-20 35',2.2,rust);
      c.restore();
    }
    const face=outfit?faceDetails:me?schemer:ben?clerk:boss?director:secretary;
    const headX=boss?2:outfit?7:ben?10:skirt?9:12;
    if(!bust){
      if(!skirt)trousers();
      legs(true);legs(false);
      if(skirt)trousers();
      c.translate(0,walk?-7*Math.abs(stride):0);
      if(panic){c.translate(0,244);c.rotate(.087*flail);c.translate(0,-244)}
      sleeve(true);
    }
    c.translate(0,1.1*breath);
    p('M-19 77 L19 87 L20 113 L27 122 L15 139 L-17 121Z',base,4.7);
    p('M-17 82 L17 108 L19 119 L-16 104Z',low);
    jacket();
    if(ruth)for(let j=0;j<8;j++)e(-17+5*j,119+Math.sin(j*.43)*8,3.5,3.5,milk,1);
    c.save();c.translate(headX,63);
    c.rotate(panic?-.077+.105*Math.cos(tick*10+phase):(walk ? .043*stride:.016*breath)+(box ? .13:ben&&!grin ? .067:0));
    c.translate(0,-60);face();c.restore();
    if(!bust){sleeve(false);if(box)movingBox()}
  }
  function adPerson(c,who,x,y,h,t=0,facing=1,pose='idle'){
    c.save();c.translate(x,y);c.scale((facing<0?-1:1)*h/480,h/480);c.translate(0,-480);
    render(c,who,t,pose,false);
    c.restore();
  }
  function adBust(c,who,x,y,size,t=0,facing=1,grin=false,panic=false){
    const extent=who==='boss'?159:who==='ruth'||wardrobe[who]?145:138;
    c.save();c.beginPath();c.rect(x,y,size,size);c.clip();
    c.translate(x+size/2,y);c.scale((facing<0?-1:1)*size/extent,size/extent);
    c.translate(who==='boss'?-1:who==='ruth'?0:wardrobe[who]?-6:-12,who==='boss'?4:0);
    render(c,who,t,panic?'panic':'idle',true,grin);
    c.restore();
  }
  return [adPerson,adBust];
})();

// 1950s office furniture. Dimensions are ground-plane units, height is in screen units.
// Paint from the far edge toward the viewer, using only solid inks and highlights.
function adProp(c,id,x,y,t=0,flip=1) {
  c.save();c.translate(x,y);c.scale(flip,1);
  c.lineJoin='round';c.lineCap='round';
  const K='#162e30',P='#ffedc4',H='#fff8dc',G='#eda935',Y='#fed775',R='#cd402a',
    D='#6b3530',W='#a45432',A='#ce7440',B='#e89b55',E='#893e29',V='#334a44',
    M='#659988',L='#a4c1a2',S='#41695f',T='#dfb77c',pink='#fb944f';
  const tau=Math.PI*2;
  const pt=(u,v,z=0)=>[u-v,(u+v)*.42-z];
  function finish(fill,line,w) {
    if(fill){c.fillStyle=fill;c.fill()}
    if(line&&w){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
  }
  function path(d,fill=null,line=K,w=2){
    c.beginPath();
    for(let i=0;i<d.length;i++){
      const a=d[i];
      if(!i)c.moveTo(...a);
      else if(a.length===2)c.lineTo(...a);
      else if(a.length===4)c.quadraticCurveTo(...a);
      else c.bezierCurveTo(...a);
    }
    if(fill)c.closePath();
    finish(fill,line,w);
  }
  const shape=(d,f,l=K,w=2)=>path(d.map(a=>pt(...a)),f,l,w);
  const line=(d,l=K,w=1.5)=>shape(d,null,l,w);
  const top=(u,v,z,a,b,f,l=K,w=2)=>shape([[u,v,z],[u+a,v,z],[u+a,v+b,z],[u,v+b,z]],f,l,w);
  const face=(u,v,z,a,h,f,l=K,w=1.6)=>shape([[u,v,z],[u+a,v,z],[u+a,v,z+h],[u,v,z+h]],f,l,w);
  const side=(u,v,z,b,h,f,l=K,w=1.6)=>shape([[u,v,z],[u,v+b,z],[u,v+b,z+h],[u,v,z+h]],f,l,w);
  function block(u,v,z,a,b,h,f,s,hue,w=2) {
    face(u,v+b,z,a,h,f,K,w);side(u+a,v,z,b,h,s,K,w);top(u,v,z+h,a,b,hue,K,w);
  }
  function oval(x,y,w,h,f,l=K,weight=1.7,angle=0){
    c.beginPath();c.ellipse(x,y,w,h,angle,0,tau);finish(f,l,weight);
  }
  function dot(u,v,z,r,f,l=K,w=1.2){oval(...pt(u,v,z),r,r,f,l,w)}
  function local(u,v,z,fn){
    c.save();c.translate(...pt(u,v,z));fn();c.restore();
  }
  function shadow(a,b,dx=0,dy=0) {
    top(dx-a/2+3,dy-b/2+9,0,a+5,b+2,'#142e3054',null);
    top(dx-a/2+1,dy-b/2+3,0,a,b,'#142e3080',null);
  }
  function shine(x,y,r=4,col=H){
    path([[x,y-r],[x+.6,y-.6],[x+r*.75,y],[x+.6,y+.6],[x,y+r],[x-.6,y+.6],[x-r*.75,y],[x-.6,y-.6]],col,null);
  }
  function spindle(u,v,z,h,du,dv){
    const [a,b]=pt(u,v,z+h),[i,j]=pt(u+du,v+dv,z);
    path([[a-4,b],[a+4,b],[i+1.8,j],[i-1.8,j]],W,K,2.2);
    path([[a-2,b+2],[i-1,j-3]],null,B,1.6);
    path([[i-2.3,j-4],[i+2.3,j-4],[i+2,j+.4],[i-2,j+.4]],G,K,1);
  }
  function writing(u,v,z,w,h,turned=false){
    c.save();c.translate(...pt(u,v,z));
    c.transform(1,.42,-1,.42,0,0);
    if(turned)c.rotate(-.21);
    function rect(x,y,a,b,f){c.fillStyle=f;c.fillRect(x,y,a,b)}
    rect(1,1,w+2,h+2,K);rect(0,0,w,h,H);
    rect(2,3,w*.5,2.6,K);rect(2,7,w-4,1.3,'#a08f66');
    for(let i=0;i<4;i++)rect(2,11+i*3,w-4-(i*7)%9,1.3,'#867c60');
    if(h>25){
      rect(3,h-5,7,1.3,S);
      path([[w-13,h-5],[w-8,h-12,w-10,h-3],[w-8,h-7,w-5,h-6],[w-4,h-5,w-2,h-7]],null,R,1.7);
    }
    c.restore();
  }
  function handle(u,v,z,w=11){
    face(u,v,z-3,w,4,K,null);face(u,v+.4,z,w,2.7,Y,K,1.1);
    top(u,v-1,z+2.4,w,2,G,K,.8);
  }
  function grain(u,v,z,len,color){
    for(let i=0;i<3;i++)line([[u+i*3,v,z+i*2],[u+len-i*4,v,z+i*2]],color,1);
  }
  function typewriter(u,v,z){
    local(u,v,z,()=>{
      top(-25,-13,0,53,39,'#5c302d99',null);
      block(-22,-17,2,45,36,6,V,K,S);
      shape([[-22,-15,8],[-22,-15,21],[-22,1,20],[-22,18,9],[-22,19,8]],K);
      shape([[23,-15,8],[23,-15,21],[23,1,20],[23,18,9],[23,19,8]],V);
      shape([[-22,1,20],[23,1,20],[23,19,8],[-22,19,8]],K);
      top(-22,-15,21,45,16,S);
      line([[-20,-13,22],[21,-13,22]],L,1.2);
      // Paper curling off the platen.
      const [ax,ay]=pt(-18,-11,23),[bx,by]=pt(18,-11,23);
      path([[ax,ay],[ax-1,ay-20,ax+7,ay-29],[bx+7,by-29],[bx-1,by-17,bx,by]],H,K,1.8);
      path([[ax+7,ay-29],[ax+8,ay-23],[ax+4,ay-25]],T,null);
      for(let j=0;j<5;j++){
        const x0=ax+4+(j<2?2:0),y0=ay-21+j*3,len=[13,24,26,20,9][j];
        path([[x0,y0],[x0+len,y0+len*.42]],null,j===0?K:S,j===0?1.6:1);
      }
      line([[-27,-9,24],[27,-9,24]],K,5);
      line([[-25,-9,25],[25,-9,25]],L,1);
      dot(27,-9,24,4,K);dot(27,-9,24,1.5,T,null);dot(-27,-9,24,3.6,K);
      line([[-23,-9,27],[-26,-12,33],[-32,-12,33]],K,2.4);
      shape([[-22,2,19],[23,2,19],[22,-4,25],[-21,-4,25]],V);
      line([[-19,-4,25],[20,-4,25]],L,1.3);
      face(-6,2,19,13,4,G,K,1.3);
      line([[-3,2,21],[4,2,21]],D,1);
      for(let row=0;row<3;row++)for(let key=0;key<8-row%2;key++){
        const [i,j]=pt(-17+(row%2)*2.4+key*4.9,5+row*4.7,17-row*2.9);
        oval(i,j,1.9,1.35,key===0&&row===2?R:P,null,0,.34);
      }
      line([[-9,18,9],[12,18,9]],P,2.2);
      face(-21,19,3,43,2,S,null);
      line([[-21,19,7],[-21,1,20]],L,1.7);
    });
  }
  function lamp(u,v,z){
    local(u,v,z,()=>{
      oval(-4,0,23,7,'#5e30267a',null);
      oval(0,-2,17,5,G,K,2.2);oval(0,-4,13,3.7,'#a35d30');
      path([[-5,-4],[-2,-9,-2,-14],[-2,-37],[3,-37],[3,-10],[4,-6,6,-5]],G,K,2);
      path([[0,-22],[0,-13]],null,Y,1.5);
      path([[-21,-50],[-19,-33,-2,-31],[11,-27,18,-35]],null,K,5);
      path([[-21,-50],[-19,-33,-2,-31],[11,-27,18,-35]],null,G,2.5);
      path([[-24,-47],[-25,-64,-9,-62],[21,-50],[29,-47,25,-29],[15,-29],[-20,-42]],'#167564',K,2.4);
      path([[-22,-49],[-23,-60,-13,-60],[15,-50],[9,-48,9,-38]],'#5ebc91',null);
      path([[-22,-47],[10,-35],[17,-33,25,-31],[21,-29,16,-29],[-20,-42]],Y,K,1.4);
      path([[10,-35],[9,-50,19,-50]],null,K,1.5);
      path([[-17,-57],[-14,-57,-6,-54]],null,H,2);
      dot(0,0,6,2,G,null);
      path([[16,-29],[16,-14]],null,K,1);
      oval(16,-13,1.9,2.4,G,K,1);
    });
  }
  function phone(u,v,z){
    local(u,v,z,()=>{
      oval(-4,0,32,8,'#56292088',null);
      path([[-29,-7],[-24,-21],[-12,-29],[16,-23],[24,-16],[28,-5],[26,0],[7,8],[-25,-3]],'#8b2723',K,2.3);
      path([[-28,-8],[-17,-24],[-13,-26],[14,-16],[7,4],[-26,-6]],R,K,1.8);
      path([[7,4],[14,-16],[23,-16],[27,-5]],'#ad2a1c',K,1.5);
      path([[-25,-9],[-17,-20],[-12,-20]],null,pink,1.7);
      oval(-5,-10,10.6,7.7,T,K,1.7,.35);
      oval(-5,-10,4.8,3.7,H,K,1.4,.35);
      for(let j=0;j<10;j++)oval(-5+7.8*Math.cos(j*.554),-10+5*Math.sin(j*.554)+2.3*Math.cos(j*.554),1.3,1.1,K,null);
      path([[25,-16],[35,-19,32,-2,34,0],[39,10,27,9,20,5]],null,K,2.4);
      for(let j=0;j<5;j++)oval(32,-12+j*3,2.5,1.8,null,K,1.2,.35);
      // Heavy bakelite receiver and its silver cradle.
      path([[-22,-32],[-21,-40,-12,-40],[-4,-40,14,-32,21,-30],[30,-27,31,-18],[31,-14,26,-13],[15,-16],[12,-18,14,-23],[-7,-31],[-11,-25,-15,-26],[-23,-29]],R,K,2.4);
      path([[-16,-37],[-8,-39,5,-31,16,-29]],null,'#ffaf70',2.2);
      path([[16,-18],[26,-15,30,-18], [28,-13,25,-14]],D,null);
      path([[-22,-32],[-17,-28,-12,-28]],null,D,2);
      if(t%5<.75){
        path([[32,-33],[37,-36]],null,K,1.8);
        path([[29,-36],[31,-41]],null,K,1.8);
      }
    });
  }
  function personnelDesk(h){
    // In-tray of personnel folders, alternating covers and tab positions.
    for(let j=0;j<4;j++){
      const z=h+j*7,u=-84+(j%2)*4;
      block(u,-21,z,44,46,6,H,T,j===3?Y:j===1?R:M,1.6);
      top(u+3+j*8,24,z+6,11,5,j===3?Y:j===1?R:M,K,1.3);
    }
    writing(-77,-15,h+29,26,32);
    block(-19,-15,h+2,37,39,2,H,T,H,1);
    face(-19,23,h+3,37,2,P,K,1);
    line([[-13,-7,h+4],[9,-7,h+4]],K,1.8);
    for(const i of [0,4,8])line([[-13,i,h+4],[8,i,h+4]],S,1.2);
    line([[-9,3,h+5],[7,19,h+5]],R,3.5);
    line([[7,3,h+5],[-9,19,h+5]],R,3.5);
    // Oversized red rubber stamp.
    block(16,7,h+1,25,18,6,D,K,W);
    local(28,16,h+7,()=>{
      path([[-8,0],[-4,-9],[-12,-16,-11,-23,0,-24],[12,-23,12,-14,5,-9],[7,0]],R,K,2.3);
      path([[-5,-17],[-3,-23,5,-20]],null,pink,2);
      oval(0,0,8,3,G,K,1.2);
    });
  }
  function artDesk(h){
    // Paint pot, four brushes, poster sketches and loose colour swatches.
    local(-67,-14,h,()=>{
      oval(0,0,18,6,D,null);
      path([[-13,-26],[13,-26],[10,0],[2,5,-6,4,-10,0]],G);
      oval(0,-26,13,4,K);
      for(let i=0;i<4;i++){
        const x=i*12-18,y=-53-[0,12,4,7][i];
        path([[i*4-7,-24],[x,y]],null,K,4);
        path([[i*4-7,-24],[x,y]],null,[T,pink,M,Y][i],1.9);
        path([[x,y],[x-6,y-5],[x-5,y-12],[x+4,y-12],[x+4,y-4]],i%2?R:M,K,1.6);
        path([[x-3,y-4],[x+3,y-4]],null,P,2);
      }
      path([[-9,-20],[-7,-7]],null,Y,3);
    });
    top(-36,-19,h+1,66,43,H,K,1.4);
    for(let i=0;i<5;i++)top(-35+i*10,11,h+2,9,10,[K,M,R,G,'#6b3f62'][i],K,1.2);
    top(-29,-15,h+2,28,21,'#274457',K,1.3);
    dot(-13,-6,h+3,6,R,K,1);
    line([[6,-12,h+3],[23,-12,h+3]],K,2.8);
    line([[6,-7,h+3],[18,-7,h+3]],S,1.7);
    line([[6,-2,h+3],[22,-2,h+3]],S,1.7);
    line([[23,7,h+4],[38,30,h+4]],K,4);
    line([[23,7,h+4],[36,27,h+4]],Y,2);
  }
  function desk(executive){
    const a=executive?92:78,b=executive?44:39,h=executive?67:63;
    const office=executive&&typeof floorIndex!=='undefined'?floorIndex:0;
    const front=[W,'#76a696','#336174'][office],sideColour=[D,S,'#354154'][office];
    const drawer=[A,'#aac3a7','#518890'][office],trim=[B,H,G][office];
    shadow(2*a-10,2*b-9);
    for(const i of [-1,1])for(const j of [-1,1])spindle(i*(a-12),j*(b-10),0,16,i*3,j*3);
    block(-a+7,-b+6,executive?9:32,a*2-14,b*2-17,executive?50:24,front,sideColour,drawer);
    if(office){
      face(-51,b-11,14,102,36,sideColour,K,1.7);
      face(-47,b-11,18,94,28,office===1?'#87394d':'#1e3943',trim,1.3);
      local(0,b-11,31,()=>{
        c.transform(1,.42,0,1,0,0);c.fillStyle=P;
        c.textAlign='center';c.textBaseline='middle';c.direction='ltr';
        c.font='950 19px Ad,sans-serif';c.fillText(office===1?'HR':'STUDIO',0,0,82);
        if(office===1){shine(-31,0,7,Y);shine(31,0,7,Y)}
      });
    }else if(executive){
      face(-51,b-11,14,102,36,E,K,1.7);face(-48,b-11,17,96,30,W,D,1.5);
      grain(-45,b-11,20,27,E);grain(17,b-11,41,26,E);
      for(let u=-20;u<=20;u+=20)shape([[u,b-11,42],[u+7,b-11,32],[u,b-11,22],[u-7,b-11,32]],u?T:Y,D,1.4);
    }else{
      handle(-7,b-10,44,14);
    }
    for(const u of [-a+6,a-39]){
      block(u,-b+4,11,33,2*b-8,h-19,front,sideColour,trim);
      for(let i=0;i<2;i++){
        const z=13+i*21;
        face(u+1,b-3,z,31,20,drawer,K,1.6);
        line([[u+3,b-3,z+18],[u+29,b-3,z+18]],trim,1.6);
        handle(u+11,b-3,z+10);
      }
      dot(u+17,b-3,h-13,1.55,K);
      side(u+33,-b+9,15,2*b-18,h-28,office?front:'#7b3a2d',sideColour,1);
    }
    block(-a,-b,h-8,a*2,b*2,8,front,sideColour,trim,2.4);
    line([[-a+2,b,h-2],[a-2,b,h-2]],Y,1.8);
    top(-a+4,-b+4,h,2*a-8,2*b-8,executive?[A,'#c7d9b7','#619ca4'][office]:'#e6a362',front,1.3);
    for(const i of [0,1,2])line([[-a+8,23+i*3,h],[-a+32+i*3,23+i*3,h]],drawer,1.3);
    if(executive){
      top(-44,-29,h,85,58,office===1?'#ab5963':S,K,2);
      top(-41,-26,h,79,52,null,T,1.2);
      if(office===1)personnelDesk(h);
      else if(office===2)artDesk(h);
      else{
        lamp(-64,-14,h);
        writing(-16,-15,h+2,27,37,true);
        line([[19,-8,h+3],[25,15,h+3]],K,3.5);
        line([[19,-8,h+3],[20,-5,h+3]],Y,2.5);
      }
      phone(61,-8,h+1);
      face(-30,34,h,48,11,Y,K,1.8);
      line([[-23,34,h+6],[10,34,h+6]],W,2.5);
    }else{
      block(-68,-16,h,30,40,4,P,T,H,1.3);
      writing(-69,-15,h+6,28,36,true);
      typewriter(0,1,h+1);
      top(32,-19,h,30,41,G,D,1.6);
      writing(34,-14,h+2,24,35);
      line([[54,3,h+3],[47,24,h+3]],R,3);
      line([[47,24,h+3],[46,27,h+3]],K,1.8);
      local(59,-19,h,()=>{
        oval(0,0,10,4,D,null);
        path([[-8,-15],[-6,0],[0,4,6,0],[8,-15]],R);
        oval(0,-15,8,3,K);
        for(let i=-1;i<=1;i++)path([[i*2,-14],[i*7,-28-i*4]],null,i?K:Y,2.8);
      });
    }
  }
  function cabinet() {
    shadow(111,47);
    block(-54,-22,0,108,45,8,V,K,L);
    block(-56,-25,7,112,50,103,'#747d5b','#606951','#c6ba86',2.3);
    side(56,-21,12,42,92,'#616847',V,1.3);
    block(-57,-26,109,114,52,3,'#8f9363','#5b654b','#c1b885',1.8);
    line([[-54,26,112],[53,26,112]],P,1.6);
    for(const u of [-53,1]){
      for(let j=0;j<3;j++){
        const gap=(u===1&&j===1)?15:0,z=9+j*33;
        face(u,25,z,51,32,K);
        if(gap){
          block(u+1,25,z,48,gap,25,S,V,D,1.6);
          for(const i of [1,4,8,12]){
            face(u+2,25+i,z+19,46,8,i===4?P:T,K,1.1);
            face(u+3+i*2,25+i,z+26,15,4,i===4?R:Y,K,1);
          }
        }
        face(u,25+gap,z,50,31,'#8d966b',K,1.7);
        line([[u+1,25+gap,z+29],[u+47,25+gap,z+29]],'#c6c291',1.7);
        face(u+15,26+gap,z+17,21,9,T,K,1.2);
        face(u+16,26+gap,z+18,19,7,j===1&&gap?R:P,null);
        if(!gap)line([[u+20,26,z+21],[u+31,26,z+21]],V,1.3);
        handle(u+18,26+gap,z+9,15);
        dot(u+43,26+gap,z+10,1.6,K);
      }
    }
    for(let i=0;i<3;i++)block(-46,-16,112+i*4,39,31,4,i===1?G:P,T,i===2?G:P,1.1);
    writing(-42,-15,125,26,24,true);
  }
  function copier(){
    shadow(105,79);
    block(-45,-33,1,90,66,17,V,K,L);
    block(-52,-38,13,104,76,57,M,S,L,2.3);
    side(52,-29,21,59,41,S,V,1.3);
    for(let i=0;i<5;i++)line([[52,-23,28+4*i],[52,6,28+4*i]],V,2.5);
    face(-45,38,21,90,40,V,K,1.6);
    for(let i=0;i<2;i++){
      face(-44,39,22+i*19,88,17,L,K,1.6);
      handle(-9,39,30+i*19,18);
    }
    block(-53,-40,65,106,80,7,L,V,H);
    block(-47,-36,72,94,50,25,L,S,M);
    block(-49,-38,97,98,54,8,'#90bca4',M,'#cbdbb7');
    top(-41,-33,105,82,43,M,S,1.5);
    top(-38,-31,105,76,38,V,K,1.8);
    block(-24,-27,105,45,32,3,P,T,H,1.3);
    for(let i=0;i<4;i++)line([[-15,-22+i*5,109],[9-i*3,-22+i*5,109]],V,1.3);
    line([[-25,-3,110],[-24,-22,110]],R,2.2);
    // Sloped switch bank and output.
    face(-42,14,78,65,14,K);
    line([[-39,14,89],[20,14,89]],S,2.5);
    for(let j=0;j<3;j++){
      shape([[-35+j,15,80+j*2],[9+j,15,80+j*2],[8+j,39,74+j*2],[7+j,45,71+j*2],[-37+j,45,71+j*2],[-35+j,39,74+j*2]],H,K,1.15);
    }
    for(let i=0;i<3;i++)line([[-28,22+i*5,82-i],[1-i*2,22+i*5,82-i]],V,1.4);
    shape([[24,15,94],[47,15,94],[47,38,73],[24,38,73]],V);
    shape([[27,17,92],[44,17,92],[44,25,86],[27,25,86]],Y,K,1.1);
    line([[34,24,87],[31,19,94]],R,1.8);
    for(const i of [0,1]){dot(30+i*10,30,81,3.6,K);dot(30+i*10,30,85,3,i?R:H)}
    dot(-45,26,76,4,K);
    line([[-45,26,77],[-47,30,95]],K,3.5);
    dot(-47,30,95,4.7,R,K,1.7);
    local(36,-23,105,()=>{
      oval(0,0,10,4.5,K);
      path([[-8,-2],[-8,-10],[-7,-19,7,-19,8,-10],[8,-2],[3,2,-3,2,-8,-2]],t%1<.7?'#fb4d24':R);
      path([[-5,-8],[-5,-13,-2,-13]],null,H,1.8);
      if(t%1<.7)for(const i of [-1,0,1])path([[i*9,-19+4*Math.abs(i)],[i*14,-25+5*Math.abs(i)]],null,R,2);
    });
  }
  function water(){
    shadow(48,48);
    block(-22,-22,0,44,44,12,K,V,M);
    block(-24,-24,8,48,48,61,P,M,L,2.3);
    side(24,-19,14,38,48,M,S,1.3);
    for(let i=0;i<4;i++)line([[24,-13,19+3*i],[24,11,19+3*i]],S,1.8);
    face(-20,24,24,40,35,S,K,2.1);face(-18,24,27,36,19,V,null);
    block(-20,24,23,41,8,3,L,M,H,1.7);
    for(const u of [-10,9]){
      face(u-4,25,52,8,7,H,K,1.5);
      line([[u,25,54],[u,31,54],[u,31,49]],K,4);
      dot(u,33,55,4,u<0?'#60b5bf':R,K,1.5);
    }
    block(-26,-26,67,52,52,5,H,L,P);
    oval(0,-72,22,9,S);oval(0,-74,17,7,V);
    path([[-10,-74],[-10,-83],[-23,-86,-24,-91,-24,-99],[-24,-122],[-24,-140,24,-140,24,-122],[24,-100],[24,-89,18,-85,10,-83],[10,-74],[4,-70,-4,-70,-10,-74]],'#a7d3bb',K,2.5);
    path([[-22,-110],[-10,-104,12,-104,22,-110],[22,-98],[20,-83,6,-90,7,-76],[2,-73,-3,-73,-7,-76],[-5,-88,-20,-82,-22,-98]],'#539ca2',null);
    path([[12,-129],[24,-124,24,-120,22,-96],[21,-90,18,-88,10,-85],[16,-96,17,-114,12,-129]],S,null);
    oval(0,-110,22,5,'#80bdb6',S,1.6);
    for(const i of [-123,-118,-97,-92])path([[-23,i],[-18,i+9,19,i+9,23,i]],null,S,1.9);
    oval(-3,-129,12,2.6,H,null);
    path([[-16,-121],[-16,-105]],null,H,4);
    path([[-16,-101],[-16,-98]],null,H,4);
    oval(4,-100,2.3,2.3,H,null);oval(0,-96,1.3,1.3,H,null);
  }
  function plant(){
    oval(-5,1,28,9,'#162e305e',null);
    path([[-23,-39],[-17,-3],[-14,5,14,5,17,-3],[23,-39]],W,K,2.3);
    path([[-20,-31],[-7,-29,8,-30,11,-31],[8,0],[2,2,-14,1,-16,-4]],A,null);
    path([[-17,-29],[-13,-9]],null,B,3);
    oval(0,-38,24,9,D,K,2.1);
    path([[-24,-38],[-23,-29],[-20,-19,20,-19,23,-29],[24,-38],[19,-29,-19,-29,-24,-38]],B,K,2.1);
    function blade(x0,y0,tipX,tipY,curlX,curlY,wide,f,g){
      const mx=(x0+tipX+curlX*2)/4,my=(y0+tipY+curlY*2)/4;
      const d=Math.hypot(x0-tipX,y0-tipY),nx=(tipY-y0)*wide/d,ny=(x0-tipX)*wide/d;
      path([[x0,y0],[curlX+nx,curlY+ny,tipX,tipY],[curlX-nx,curlY-ny,x0,y0]],f,K,2);
      path([[x0,y0],[curlX+nx,curlY+ny,tipX,tipY],[curlX,curlY,x0,y0]],g,null);
      path([[x0,y0],[curlX,curlY,tipX,tipY]],null,K,1.4);
      path([[mx,my],[mx+nx*.4+(tipX-x0)*.15,my+ny*.4+(tipY-y0)*.15]],null,K,1.2);
    }
    blade(-3,-34,-19,-104,-1,-90,19,S,M);
    blade(4,-37,26,-108,1,-94,20,V,S);
    blade(-3,-34,-42,-80,-18,-88,19,V,M);
    blade(3,-35,44,-67,22,-89,23,S,L);
    blade(0,-34,4,-89,12,-65,21,M,'#a1b361');
    blade(-7,-34,-41,-45,-18,-63,14,V,S);
    blade(7,-34,34,-36,19,-63,17,V,M);
    blade(-4,-35,-12,-16,-5,-38,10,S,L);
  }
  function chair(){
    shadow(41,39);
    for(const i of [-1,1])for(const j of [-1,1])spindle(16*i,16*j,0,36,6*i,6*j);
    for(const i of [-16,16])line([[i,-19,32],[i,-25,74]],K,4.2);
    block(-23,-20,32,46,42,6,E,D,W,1.8);
    block(-24,-22,38,48,46,7,R,'#912923','#ef7141',2.1);
    line([[-21,23,45],[22,23,45]],Y,1.6);
    shape([[-24,-21,52],[24,-21,52],[26,-26,78],[-26,-26,78]],R,K,2.2);
    shape([[-24,-21,52],[-24,-21,57],[24,-21,57],[24,-21,52]],'#9b3227',null);
    line([[-22,-25,75],[22,-25,75]],pink,2.2);
    for(const i of [-12,0,12])dot(i,-23,64,1.7,D,null);
  }
  function cup(u,v,z){
    local(u,v,z,()=>{
      oval(-2,0,13,4,'#77392780',null);
      oval(0,-1,11,4,H,K,1.2);oval(7,-9,5.5,4.2,H,K,1.6);oval(7,-9,3,1.8,W,null);
      path([[-8,-14],[-7,-4,-4,-2],[3,1,8,-3,8,-14]],P,K,1.7);
      oval(0,-14,8,3.6,H,K,1.5);oval(0,-13,6,2,D,null);
      path([[-4,-9],[0,-6,6,-8]],null,R,2);
      const pulse=Math.sin(t*3)*2;
      path([[0,-19],[6+pulse,-23,-6+pulse,-25,pulse,-30]],null,H,2.2);
    });
  }
  function coffee(){
    shadow(126,58);
    block(-58,-24,0,116,48,15,V,K,L);
    block(-62,-28,8,124,56,54,M,S,L);
    for(const u of [-60,-20,20]){
      face(u,28,10,39,50,L,K,1.7);
      line([[u+2,28,58],[u+36,28,58]],H,1.6);handle(u+13,29,49,14);
    }
    block(-64,-30,61,128,60,5,R,W,P,2.2);
    top(-61,-27,66,122,54,H,T,1.2);
    local(-37,-5,66,()=>{
      oval(-4,0,22,6,'#162e3060',null);
      oval(0,-2,18,6,V);oval(0,-4,16,5,M);
      path([[-8,-35],[-16,-41],[-23,-39],[-12,-26]],T);
      path([[10,-34],[29,-36,27,-26,17,-17]],null,K,5);
      path([[-10,-33],[-10,-24,-22,-17,-13,-7],[-7,-2,7,-2,13,-7],[22,-17,10,-24,10,-33]],L,K,2.1);
      path([[-13,-19],[-6,-16,6,-16,13,-19],[20,-5,2,-5,0,-5],[-10,-5,-18,-9,-13,-19]],D,K,1.4);
      oval(0,-19,13,3,W,D,1.4);
      oval(0,-34,13,4,S,K,1.7);oval(0,-36,10,3,P,K,1.7);oval(0,-40,4,3,K);
      path([[-8,-24],[-12,-16,-10,-13]],null,H,2.8);
    });
    cup(-9,11,66);cup(6,-12,66);
    local(38,3,66,()=>{
      oval(-2,0,26,10,T,null);oval(0,-1,25,10,H,K,1.9);oval(0,-2,20,7,null,M,1.2);
      for(const [i,f] of [[0,B],[3,'#77a155'],[6,R],[8,Y],[11,P]]){
        path([[-17,-4-i],[12,-10-i],[14,2-i],[-15,-1-i]],f,K,1.2);
      }
      path([[-17,-15],[3,-23],[14,-9]],P,W,1.4);
      path([[2,-14],[2,-30]],null,K,1.6);oval(2,-25,4.7,3.6,S,K,1.5);
      oval(0,-24,1.6,1.8,R,null);
    });
  }
  switch(id){
    case 'desk':case 'boss':desk(id==='boss');break;
    case 'copier':copier();break;
    case 'water':water();break;
    case 'plant':plant();break;
    case 'files':cabinet();break;
    case 'chair':chair();break;
    case 'coffee':coffee();break;
  }
  c.restore();
}

// Screen-printed office. Local coordinates u,v follow the two edges of the floor.
const $=id=>document.getElementById(id), PI=Math.PI;
const ink='#162e30',scarlet='#c93424',cream='#fff0c9',sun='#edaa35',teal='#417769',pale='#adc9a8',sky='#8bc3bd';
const lim=(a,b,d)=>Math.max(b,Math.min(a,d)), iso=(u,v,z=0)=>[u-v,(u+v)*.42-z];
const range=(a,b)=>Math.hypot(a.u-b.u,a.v-b.v);
function rng(s){return ()=>((s=(1664525*s+1013904223)>>>0)/4294967296)}
function sheet(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
function line(c,p,color=ink,w=2){
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.strokeStyle=color;c.lineWidth=w;c.stroke();
}
function fill(c,color,border=null,w=2){
  if(color){c.fillStyle=color;c.fill()}
  if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke()}
}
function poly(c,p,col,border=null,w=2){
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.closePath();fill(c,col,border,w);
}
function rect(c,x,y,w,h,col,border=null,l=2){
  c.beginPath();c.rect(x,y,w,h);fill(c,col,border,l);
}
function oval(c,x,y,w,h,col,border=null,l=2){
  c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);fill(c,col,border,l);
}
function mark(c,str,x,y,sz,col=ink,max=800,weight=950,face='Ad'){
  c.save();c.textAlign='center';c.textBaseline='middle';c.direction='ltr';
  c.font=weight+' '+sz+'px '+face+', sans-serif';c.fillStyle=col;
  c.fillText(str,x,y,max);c.restore();
}
function shine(c,x,y,s,col){
  poly(c,[x,y-s,x+s*.15,y-s*.16,x+s*.66,y,x+s*.15,y+s*.14,x,y+s,x-s*.13,y+s*.14,x-s*.66,y,x-s*.13,y-s*.16],col);
}
function rays(c,x,y,r,n,col,offset=0){
  for(let i=0;i<n;i++){
    const a=i*PI*2/n+offset,b=a+PI*.8/n;
    poly(c,[x,y,x+r*Math.cos(a),y+r*Math.sin(a),x+r*Math.cos(b),y+r*Math.sin(b)],col);
  }
}
function burst(c,x,y,r,n,col,stroke=null,l=2){
  let a=-1.6,p=[];
  for(let i=0;i<n*2;i++,a+=PI/n){
    const d=r*(i%2?.79:1);p.push(x+d*Math.cos(a),y+d*Math.sin(a));
  }
  poly(c,p,col,stroke,l);
}
function tile(c,u,v,w,h,col,edge=null,l=2,z=0){
  poly(c,[...iso(u,v,z),...iso(u+w,v,z),...iso(u+w,v+h,z),...iso(u,v+h,z)],col,edge,l);
}
function pattern(c,x,y,w,h,col,step=5,dot=1.3){
  c.fillStyle=col;
  for(let a=0;a<h;a+=step)for(let b=(a/step%2)*step*.5;b<w;b+=step){
    c.beginPath();c.arc(x+b,y+a,dot,0,PI*2);c.fill();
  }
}
const size=780,wall=272,officeWidth=size*2;
// Pairs of adjoining bays share a wide, unobstructed tiled aisle.
function zoneOf(p){return (p.u>=size?1:0)+(p.v>=size?2:0)}
function zonePoint(index,u,v){return {u:u+size*(index&1),v:v+size*(index>>1)}}
function bayPoint(zone,u,v){return zone===2?zonePoint(zone,v,u):zonePoint(zone,u,v)}
function officeExit(zone){return bayPoint(zone,352,25)}
function clockPoint(zone){return bayPoint(zone,524,0)}
let people={},victim,tasks=[];
const seats=[
  {u:169,v:608,h:153,face:1,approach:[248,584]},
  {u:201,v:365,h:143,face:1,approach:[186,288]},
  {u:550,v:518,h:147,face:-1,approach:[481,492]},
  {u:396,v:112,h:147,face:-1,approach:[372,178]}
];
const bayFixtures=[
  ['plant',53,59,46,46],['copier',115,140,106,80],['files',235,80,112,50],
  ['water',44,286,52,52],['plant',80,429,48,48],['coffee',58,674,128,60,-1],
  ['desk',279,391,156,78,-1],['chair',213,441,50,50,-1],
  ['chair',518,95,50,50],['boss',610,181,184,88],['plant',724,77,48,48],
  ['files',708,370,112,50],['plant',741,156,48,48],
  ['desk',454,673,156,78],['chair',392,596,50,50],['plant',306,703,48,48],
  ['desk',659,539,156,78,-1],['chair',591,578,50,50,-1]
];
const fixtures=[];
function place(zone,entry){
  const [id,u,v,w,d,side=1]=entry,flip=zone===2?-side:side;
  fixtures.push({id,...bayPoint(zone,u,v),w:flip<0?d:w,d:flip<0?w:d,flip});
}
for(let i=0;i<3;i++)bayFixtures.forEach((entry,k)=>{
  if(i===1&&k===6)entry=['desk',302,382,156,78,-1];
  if(i===1&&k===7)entry=['chair',231,436,50,50,-1];
  place(i,entry);
});
const commonRoom=[
  ['desk',175,306,156,78,-1],['chair',108,337,50,50,-1],
  ['plant',107,154,48,48],['files',324,321,112,50],
  ['plant',369,132,48,48],['coffee',573,142,128,60],
  ['water',670,141,52,52],['canteen',589,283,91,91],
  ['chair',505,283,50,50,-1],['chair',589,211,50,50],
  ['plant',697,356,48,48],['plant',129,642,48,48],
  ['canteen',245,584,91,91],['chair',152,584,50,50,-1],
  ['chair',245,504,50,50],['snacks',346,578,72,110,-1],
  ['plant',718,718,48,48]
];
commonRoom.forEach(entry=>place(3,entry));
function stageOffice(){
  people={};
  departments.slice(0,3).forEach(({manager,ids},i)=>{
    const sign=i===2?-1:1;
    people[manager]={id:manager,...bayPoint(i,609,83),h:161,face:-sign};
    ids.forEach((id,k)=>{
      if(progress[id]===3&&!(id===person.id&&step===3))return;
      const {u,v,h,face,approach}=seats[k];
      people[id]={id,...bayPoint(i,u,v),h,face:face*sign,approach:bayPoint(i,...approach)};
    });
  });
  victim=people[person.id];
  buildMap();
  planStops();
  resetOfficeLife();
}
function officeSpots(){
  const z=floorOf(person.id),sign=z===2?-1:1,d=departments[z];
  const spot=(id,u,v,face,item)=>({id,...bayPoint(z,u,v),face:sign*face,reach:70,item:item==null?undefined:item+z*bayFixtures.length});
  return {
    target:{id:person.id,...(victim?.approach||bayPoint(z,248,584)),face:-(victim?.face||sign),reach:70},
    copy:spot('copy',164,216,1,1),boss:spot(d.manager,548,284,1,9),
    desk:spot('desk',480,585,-1,13),phone:spot('phone',657,273,1,9),
    clock:spot('clock',459,115,1),files:spot('files',265,152,1,2),coffee:spot('coffee',123,708,-1,5)
  };
}
function planStops(){
  const spots=officeSpots();
  tasks=person.tasks.map(([spot,puzzle])=>({...spots[spot],puzzle}));
  for(let i=1;i<tasks.length;i++){
    const a=tasks[i-1],b=tasks[i],half=range(a,b)/2-3;
    a.reach=Math.min(a.reach,half);b.reach=Math.min(b.reach,half);
  }
  if(step<3&&(lastShift()||tracking==='work'&&inbox.length))tasks[step]=workStop;
  setLeads();
}
let graph=[],blockers=[];
const gridPitch=12,cols=officeWidth/gridPitch;
function buildMap(){
  if(graph.length)return;
  // The leaves and desktops overhang their feet. Let shoes reach the rim of the pot.
  blockers=fixtures.map(p=>{
    const trim=p.id==='plant'?28:p.id==='chair'?22:['desk','boss','files'].includes(p.id)?14:10;
    return {u:p.u,v:p.v,w:p.w-trim,d:p.d-trim};
  }).concat(departments.slice(0,3).map(d=>({...people[d.manager],w:28,d:28})));
  const passable=new Uint8Array(cols*cols);
  for(let i=0;i<passable.length;i++){
    const p=nodeAt(i);
    if(clear(p.u,p.v))passable[i]=1;
  }
  for(let i=0;i<passable.length;i++){
    if(!passable[i])continue;
    graph[i]=[];
    for(let a=-1;a<=1;a++)for(let b=-cols;b<=cols;b+=cols)
      if((a||b)&&passable[i+a]&&passable[i+b]&&passable[i+a+b])graph[i].push(i+a+b);
  }
}
function clear(u,v){
  return u>=22&&v>=22&&u<=officeWidth-22&&v<=officeWidth-22&&!blockers.some(q=>Math.abs(q.u-u)<q.w/2+16&&Math.abs(q.v-v)<q.d/2+16);
}
function nodeAt(i){return {u:i%cols*gridPitch,v:Math.floor(i/cols)*gridPitch}}
function direct(p,q){
  // A clear diagonal must miss the entire expanded furniture footprint, including corners.
  const du=q.u-p.u,dv=q.v-p.v;
  for(const b of blockers){
    const x=b.u-p.u,y=b.v-p.v,w=b.w/2+16,h=b.d/2+16;
    if((!du&&Math.abs(x)>=w)||(!dv&&Math.abs(y)>=h))continue;
    const a=du?(x-Math.sign(du)*w)/du:0,z=du?(x+Math.sign(du)*w)/du:1;
    const l=dv?(y-Math.sign(dv)*h)/dv:0,r=dv?(y+Math.sign(dv)*h)/dv:1;
    if(Math.max(0,a,l)<Math.min(1,z,r))return false;
  }
  return true;
}
function nearestWalkNode(point){
  const center=Math.round(point.u/gridPitch)+cols*Math.round(point.v/gridPitch);
  if(graph[center]&&direct(point,nodeAt(center)))return center;
  let best=-1,min=Infinity;
  function consider(i){
    if(!graph[i])return;
    const p=nodeAt(i),d=(p.u-point.u)**2+(p.v-point.v)**2;
    if(d<min&&direct(point,p)){min=d;best=i}
  }
  for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)consider(center+u+cols*v);
  if(best<0)graph.forEach((_,i)=>{
    const d=range(point,nodeAt(i));if(d<min){min=d;best=i}
  });
  return best;
}
function route(start,goal){
  const first=nearestWalkNode(start),last=nearestWalkNode(goal);
  if(first<0||last<0)return [];
  const queue=[first],prev=new Int32Array(graph.length).fill(-1);prev[first]=first;
  for(let k=0;k<queue.length;k++){
    const i=queue[k];
    if(i===last)break;
    for(const n of graph[i])if(prev[n]<0){prev[n]=i;queue.push(n)}
  }
  if(prev[last]<0)return [];
  const chain=[];
  for(let i=last;i!==first;i=prev[i])chain.unshift(nodeAt(i));
  if(chain.length&&!direct(start,chain[0]))chain.unshift(nodeAt(first));
  const path=[];let from=start;
  while(chain.length){
    let end=chain.length-1;
    while(end>0&&!direct(from,chain[end]))end--;
    path.push(from=chain[end]);chain.splice(0,end+1);
  }
  return path;
}

// A breadcrumb trail only. Reuse clear segments while walking, recompute if the
// player deviates from the trail or a different place is pinned.
let markedTrail=null;
function pinRoute(goal){
  if(!goal||!graph.length)return [];
  if(direct(actor,goal))return [goal];
  if(!markedTrail||goal.u!==markedTrail.u||goal.v!==markedTrail.v||
    range(actor,markedTrail.start)>76||!markedTrail.path.length||!direct(actor,markedTrail.path[0])){
    const path=route(actor,goal);
    if(path.length){
      if(direct(path[path.length-2]||actor,goal))path.pop();
      path.push(goal);
    }
    markedTrail={u:goal.u,v:goal.v,start:{u:actor.u,v:actor.v},path};
  }
  const path=markedTrail.path;
  while(path.length>1&&direct(actor,path[1]))path.shift();
  return path.slice();
}

// Friends visit each other at work and speak up if the other is accused.
const officeBonds=new Map();
for(const [a,b] of [['ben','rose'],['frank','maya'],['ruth','june'],['omar','vera'],['hank','ivy'],['gus','ed']]){
  officeBonds.set(a,b);officeBonds.set(b,a);
}
function watchFriend(id,spot){
  if(!officeBonds.has(id)||progress[id]===3)return null;
  const ally=officeBonds.get(id),active=k=>k!==id&&people[k]&&progress[k]!==3;
  const location=typeof spot==='string'&&id===person.id?officeSpots()[spot]:spot;
  const here=Number.isFinite(location?.u)&&Number.isFinite(location?.v)?location:people[id]||actor;
  if(active(ally)&&range(people[ally],here)<235)return ally;
  let nearest=null,dist=185;
  for(const key of officeBonds.keys()){
    if(!active(key))continue;
    const p=people[key],d=range(p,here);
    if(d<dist&&direct(p,here)){nearest=key;dist=d}
  }
  return nearest||(active(ally)?ally:null);
}

// One visit per bay. The current mark remains available at the assigned desk.
let officeRuns=[],nextWhisper=0,whisper=null,newsRound=0,lastDeparture='';
function resetOfficeLife(){
  whisper=null;nextWhisper=t+1.65;
  const recent=firedOrder[firedOrder.length-1]||'';
  if(lastDeparture!==recent){
    lastDeparture=recent;newsRound=0;
  }
  officeRuns=departments.slice(0,3).map((dept,i)=>{
    const staff=dept.ids.map(id=>people[id]).filter(p=>p&&p!==victim);
    return {staff,zone:i,turn:chapter+i,ready:t+.4+i*.7};
  });
}
function startOfficeVisit(run){
  const {zone,staff,turn}=run,kind=turn%4;
  const staffMember=staff[turn%staff.length],friend=p=>people[officeBonds.get(p.id)];
  const available=staff.filter(p=>friend(p)&&friend(p)!==victim);
  const pair=kind===2&&available.length&&available[Math.floor(turn/4)%available.length];
  const caller=kind===0&&staff.find(p=>friend(p)===victim);
  const visitor=pair||caller||staffMember;
  const buddy=friend(visitor);
  const movingTo=(p,dest)=>({p,origin:{u:p.u,v:p.v,face:p.face},way:route(p,dest)});
  run.worker=visitor;run.chat=null;run.back=false;run.buddy=null;
  if(pair){
    // Meet at opposite ends of the counter, even if one arrives first.
    run.buddy=buddy;
    run.walkers=[movingTo(visitor,bayPoint(zone,128,702)),movingTo(buddy,bayPoint(zone,206,653))];
  }else if(kind===0&&buddy){
    run.buddy=buddy;
    run.walkers=[movingTo(visitor,buddy.approach)];
  }else{
    const errands=[[139,689],[121,280],[177,229],[271,147]];
    const dest=bayPoint(zone,...errands[(Math.floor(turn/2)+zone)%errands.length]);
    run.walkers=[movingTo(visitor,dest)];
  }
}
function officeExchange(run){
  const friend=run.buddy.id,caller=run.worker.id;
  if(typeof reports!=='undefined'&&reports.length%2&&reports.at(-1)===caller)return [
    ['HR needs a second report.', 'منابع انسانی یه گزارش دیگه می‌خواد.'],
    ['I’ve got a pen.', 'من خودکار دارم.']
  ];
  if(rejected[friend]||rejected[caller])return [
    ['Did HR call you too?', 'به تو هم از منابع انسانی زنگ زدن؟'],
    ['I kept the original.', 'اصلشو نگه داشتم.']
  ];
  if(warnings===2)return [
    ['He’s on his last warning.', 'آخرین اخطارشو گرفته.'],
    ['Save him a box.', 'یه کارتن واسه‌ش کنار بذار.']
  ];
  const sales=[
    [['You took my calls?', 'تلفنامو تو جواب دادی؟'],['You needed lunch.', 'خب داشتی ناهار می‌خوردی.']],
    [['They cut my bonus.', 'پاداشمو زدن.'],['Mine paid for the cake.', 'مال من خرج کیک شد.']]
  ];
  const hr=[
    [['Is this confidential?', 'بین خودمون می‌مونه؟'],['Only seven copies.', 'فقط هفت تا کپی گرفتم.']],
    [['You got my report?', 'گزارشم رسید؟'],['All three times.', 'آره، هر سه بار.']]
  ];
  const studio=[
    [['You fixed my radio!', 'رادیومو درست کردی!'],['I missed your singing.', 'دلم واسه آوازت تنگ شده بود.']],
    [['Who drew that?', 'کی اینو کشیده؟'],['Depends who’s asking.', 'بستگی داره کی بپرسه.']]
  ];
  if(run.walkers.length===2)return [
    [['How long do we get?', 'چقدر وقت داریم؟'],['You just used it.', 'تا پرسیدی تموم شد.']],
    [['Two sugars?', 'دو تا قند؟'],['Just one. Budget cuts.', 'یکی. بودجه کم شده.']],
    [['On the house?', 'مهمون شرکتیم؟'],['Check your pay stub.', 'فیش حقوقیتو ببین.']]
  ][(Math.floor(run.turn/4)+run.zone)%3];
  return [sales,hr,studio][run.zone][Math.floor(run.turn/4)%2];
}
function walkOffice(dt){
  if(reduce||step===3||lastShift())return;
  for(const run of officeRuns){
    if(!run.staff.length||t<run.ready)continue;
    if(!run.worker)startOfficeVisit(run);
    if(run.chat){
      run.chat=null;
      if(run.buddy)run.buddy.face=run.oldFace;
    }
    let arrived=true;
    for(const {p,way} of run.walkers){
      const next=way[0];
      if(!next){p.walking=false;continue}
      arrived=false;
      if(range(actor,p)<54&&range(actor,next)<range(actor,p)&&moving){
        p.walking=false;continue;
      }
      p.walking=true;travel(p,way,dt,93);
    }
    if(!arrived)continue;
    if(!run.back){
      const p=run.worker,buddy=run.buddy;
      if(buddy){
        p.face=buddy.u-buddy.v>p.u-p.v?1:-1;
        run.oldFace=buddy.face;buddy.face=-p.face;
        run.chat={start:t,lines:officeExchange(run)};
      }else p.face=run.zone===2?1:-1;
      run.ready=t+(buddy?5.8:2.7);run.back=true;
      for(const walker of run.walkers){
        walker.way=route(walker.p,walker.origin);
        walker.way.push(walker.origin);
      }
    }else{
      for(const {p,origin} of run.walkers)p.face=origin.face;
      run.worker=null;run.buddy=null;run.turn++;run.ready=t+1.5;
    }
  }
}
function officeRumor(p,n){
  const gone=firedOrder[firedOrder.length-1];
  if(gone&&n%3===0){
    const name=who(gone);
    if(n===0)return tr({
      ben:['Ben’s phone is still ringing.', 'تلفن بِن هنوز زنگ می‌زنه.'],
      frank:['Frank’s client called. Again.', 'باز مشتری فرانک زنگ زد.'],
      rose:['I miss Rose’s hold music.', 'دلم واسه آهنگِ پشت خطِ رز تنگ شد.'],
      maya:['Maya’s pay stub came.', 'فیش حقوقی مایا اومد.'],
      ruth:['Ruth got me a coffee too.', 'روث واسه منم قهوه گرفت.'],
      omar:['A letter for Omar. Now what?', 'نامه داریم واسه عمر. حالا چی؟'],
      june:['Who’s late without June?', 'حالا کی دیر میاد جای جون؟'],
      vera:['Vera sent those last week.', 'ورا هفتهٔ پیش فرستاده بود.'],
      hank:['Hank fixed that for free.', 'هنک اینو مجانی درست کرد.'],
      ivy:['That’s Ivy’s logo.', 'این که لوگوی آیویه.'],
      gus:['Gus just mopped that.', 'گاس تازه اونجا رو تی کشیده بود.'],
      ed:['They still use Ed’s demo.', 'هنوز نمونهٔ اِد رو نشون می‌دن.']
    }[gone]);
    return tr([
      ['Who got '+name+'’s chair?', 'صندلی '+name+' به کی رسید؟'],
      ['I packed '+name+'’s mug.', 'لیوان '+name+' رو جمع کردم.'],
      [name+' was here yesterday.', 'دیروز '+name+' همین‌جا بود.'],
      ['Who tells '+name+'’s clients?', 'کی به مشتریای '+name+' می‌گه؟']
    ][Math.floor(n/3)%4]);
  }
  if(typeof reports!=='undefined'&&reports.length%2){
    if(p.id===reports.at(-1))return en('I signed my name.', 'اسمم رو هم زیرش نوشتم.');
    if(n%3===1)return en('They’re looking for a witness.', 'دنبال شاهد می‌گردن.');
  }
  if(rejected[person.id]&&n%2===0)return en('Keep your receipts.','رسیداتو نگه دار.');
  if(warnings&&n%2)return warnings===2?en('One more. Then it’s him.','یه دونه دیگه و نوبت خودشه.'):en('HR took his name.','اسمشو دادن به منابع انسانی.');
  if(p.walking)return en('I’m on my lunch minute.','یه دقیقه وقت ناهارمه.');
  const local=[
    [['Even the calls are on hold.', 'تلفنم رفته مرخصی.'],['That order was mine.', 'اون سفارش مال من بود.'],['Don’t put that in writing.', 'اینو دیگه ننویس.']],
    [['Shh. Even the walls file reports.', 'هیس. دیوارا هم گزارش می‌دن.'],['Smile for the file.', 'واسه پرونده‌ت لبخند بزن.'],['He’s right behind you.', 'دقیقاً پشت سرته.']],
    [['Again? In beige?', 'بازم بِژ؟'],['The boss invented red.', 'قرمزم رئیس اختراع کرده.'],['Great. Another revision.', 'به‌به. بازم اصلاحیه.']]
  ];
  return tr(local[zoneOf(p)%3][n%3]);
}
function drawOfficeTalk(c){
  if(reduce||step===3||lastShift()||localLead())return;
  const projected=p=>pos(p,p.h+31);
  const safe=(p,w)=>{
    const s=projected(p);
    if(s.x<w/2+8||s.x>W-w/2-8||s.y<Math.min(165,H*.3)||s.y>$('brief').offsetTop-32)return false;
    const near=(b,r)=>b&&Math.abs(b.x-s.x)<w/2+r&&Math.abs(b.y-s.y)<53;
    if(near(pos(actor,actor.h+14),80)||leads.some(q=>near(pos(q,60),55)))return false;
    for(const q of Object.values(people))if(q!==p&&near(pos(q,q.h-24),24))return false;
    return true;
  };
  // Keep both lines of a conversation together. Only one speech bubble at a time.
  if(!lastDeparture||newsRound>0){
    const active=officeRuns.find(r=>r.chat===whisper?.exchange&&r.chat)||
      officeRuns.find(r=>r.chat&&t-r.chat.start<1.8&&safe(r.worker,184));
    if(active){
      const exchange=active.chat,reply=t-exchange.start>=2.9?1:0;
      const speaker=reply?active.buddy:active.worker;
      if(!whisper||whisper.exchange!==exchange||whisper.speaker!==speaker||whisper.language!==lang){
        whisper={speaker,exchange,start:exchange.start+reply*2.9,
          phrase:tr(exchange.lines[reply]),language:lang};
      }
      nextWhisper=t+2.6;
    }
  }
  if(t>=nextWhisper){
    const staff=officeRuns.flatMap(r=>r.staff).filter(p=>safe(p,188));
    if(!staff.length){nextWhisper=t+.75;whisper=null;return}
    const p=staff.find(p=>!p.walking&&officeRuns.some(r=>r.worker===p))||staff[newsRound%staff.length];
    whisper={speaker:p,start:t,phrase:officeRumor(p,newsRound++),language:lang};
    nextWhisper=t+8;
  }
  if(!whisper||t-whisper.start>2.8||whisper.language!==lang)return;
  const {speaker:p,phrase,start}=whisper;
  const {x,y}=pos(p,p.h+31);
  c.save();c.translate(x,y);
  c.font='800 14px '+en('Ad','Vazir')+', sans-serif';
  const w=Math.min(W*.68,230,c.measureText(phrase).width+24);
  if(!safe(p,w)){c.restore();return}
  c.textBaseline='middle';c.textAlign='center';c.direction=en('ltr','rtl');
  c.globalAlpha=lim((t-start)*5,0,1)*lim((2.8-t+start)*4,0,1);
  const r=w/2;
  const strip=[-r,-17,r,-17,r,12,6,12,-2,19,-4,12,-r,12];
  c.save();c.translate(2,2);poly(c,strip,ink);c.restore();
  poly(c,strip,cream,ink,2);c.fillStyle=ink;c.fillText(phrase,0,-1,w-15);
  c.restore();
}

// Dialogue follows the case, never the order in which people leave.
// Two tasks, player / coworker / player, manager, charge, goodbye, payoff.
const roster=[
['ben','Ben|بِن',48,'target photo','copy quote',
'Ben’s our poster boy for “Happy at Work.” The boss wants a fresh shot.|بِن رو گذاشتن روی پوستر «ما اینجا خوشحالیم». رئیس یه عکس تازه می‌خواد.',
'What I said about the new software stays between us, right?|هر چی راجع به نرم‌افزار جدید گفتم، بین خودمون می‌مونه دیگه؟',
'I cut out the bit about the software. Now he hates the whole company.|نرم‌افزار رو از وسط حرفش برداشتم. حالا از کل شرکت متنفره.',
'I wrote that software. Let me log in and fire him. Oh, it crashed again.|اون نرم‌افزار رو خودم نوشتم. بذار برم تو سیستم اخراجش کنم... اِ، بازم پرید.',
'“I hate this company.”|«از این شرکت متنفرم.»',
'Mom asked if I’d made a friend at work. I told her about you.|مامانم پرسید سر کار رفیق پیدا کردی؟ از تو براش گفتم.',
'You’re on tech support. The boss is still trying to log in.|پشتیبانی افتاد گردن تو. رئیس هنوز نتونسته وارد سیستم بشه.'],
['ruth','Ruth|روث',45,'target crop','files stamp',
'Ruth plays chess on her break. Her one mistake? Trusting me with the camera.|روث وقت استراحتش شطرنج بازی می‌کنه. اشتباهش؟ دوربین دست منه.',
'I got you a coffee too. Why are you moving it out of the shot?|واسه تو هم قهوه گرفتم. چرا می‌ذاریش بیرون کادر؟',
'Here’s a photo of Ruth at work. Proof she wasn’t at work.|اینم عکس روث توی شرکت، واسه اثبات اینکه امروز شرکت نبوده.',
'We nearly bought her a watch for perfect attendance. Good save.|نزدیک بود واسه حضور منظمش یه ساعت بخریم. خوب شد رسیدی.',
'Absent all day|یک روز غیبت',
'Drink yours in the stairwell. No cameras there.|تو قهوه‌تو تو راه‌پله بخور. اونجا دوربین نداره.',
'You’re at the front desk now. Your break is from one to one.|پذیرش با توئه. ساعت استراحتت از یک تا خودِ یکه.'],
['gus','Gus|گاس',32,'desk pile','coffee break',
'Gus always makes time for customers. His patience runs out a little sooner.|گاس همیشه واسه مشتری وقت داره. فقط یکم زود از کوره در می‌ره.',
'One sip, please. I’ve warmed this up three times already.|بذار یه قلپ بخورم، قربونت. از صبح سه بار گرمش کردم.',
'He rolled his eyes at the bell. I’ll put down “rude to customers.”|زنگ زدم، چپ‌چپ نگام کرد. می‌نویسم «برخورد بد با مشتری».',
'He’s the whole cleaning crew? We can cut a whole department with one stamp!|کل خدمات خودشه؟ چه خوب! با یه مهر، یه واحدو جمع می‌کنیم.',
'Rude to customers|بدرفتاری با مشتری',
'Watch your step by the coffee pot. I just mopped there.|کنار قهوه‌جوش مواظب باش سُر نخوری. تازه تی کشیدم.',
'You finally get a key to the executive bathroom. Here’s your mop.|بالاخره کلید دستشویی مدیرها رو بهت دادن. اینم تی.'],
['maya','Maya|مایا',59,'files expense','copy erase',
'The boss bought a gold toilet. Whose budget has room? Oh, hi, Maya.|رئیس توالت طلا خریده. تو بودجهٔ کی جا داریم؟ اِ، سلام مایا!',
'You got his signature, right? Last time it came out of my pay.|امضای رئیس رو گرفتی دیگه؟ دفعهٔ پیش از حقوقم کم کردن.',
'No signature. Just a $190 bill and a woman who reuses tea bags.|امضا پاک شد. موند ۱۹۰ دلار خرج و مایایی که یه چای کیسه‌ای رو سه بار دم می‌کنه.',
'I’ll deal with this personally. Slide the form under the door.|خودم شخصاً رسیدگی می‌کنم. برگه رو از زیر در بده تو.',
'Unauthorized spending|خرج بدون مجوز',
'I logged all your overtime. Make sure they pay you every penny.|اضافه‌کاری‌هاتو کامل رد کردم. حواست باشه یه قرون کم ندن.',
'Your first job in payroll is to cut your own overtime.|اولین کارت تو حسابداری اینه که اضافه‌کاری خودتو حذف کنی.'],
['frank','Frank|فرانک',67,'desk swap','copy meter',
'Frank sold a thousand radios. I sold one. Mom wants a refund.|فرانک هزار تا رادیو فروخت. من یکی. مامانم می‌خواد همونو پس بده.',
'Hey, your mom called. I told her I’d take a look at that radio.|راستی مامانت زنگ زد. گفتم یه نگاه به رادیوش می‌ندازم.',
'I took credit for his sales and raised his quota. Poor guy’s down to one radio.|فروشاشو زدم به اسم خودم. حالا با این هدف فروش سنگین، طفلی فقط یکی فروخته.',
'You sold a thousand? Good thing we stopped paying commission.|هزار تا فروختی؟ چه خوب شد پورسانت رو قطع کردیم!',
'Missed sales target|فروش زیر حد نصاب',
'Tell your mom it was just a loose wire. No charge.|به مامانت بگو یه سیمش شُل بود. قابلی نداشت.',
'Next month, you get to match your own record. A thousand radios.|ماه بعد باید به اندازهٔ بهترین ماهت بفروشی. یعنی همین ماه. هزار تا!'],
['ivy','Ivy|آیوی',53,'copy rotate','desk tick',
'Ivy asked me for a copy of her logo. I think I’ll keep the original.|آیوی گفت یه کپی از لوگوش بگیرم. اصلشو واسه خودم نگه می‌دارم.',
'Dad’s saving a spot in his shop window for the first box with my logo.|بابام تو ویترین مغازه‌ش جا باز کرده واسه اولین جعبه‌ای که لوگوم روشه.',
'My employee ID is on the design. Looks like she’s been copying me for months.|طرح رو با کد پرسنلی خودم ثبت کردم. پس این چند ماه داشته از رو دست من می‌کشیده!',
'She even copied the coffee stain. That’s your mug, all right.|حتی جای لیوان قهوه‌تم کپی کرده! آره، قشنگ معلومه لیوان توئه.',
'Stolen design|سرقت طرح',
'I’ll tell Dad they picked my design. That part’s true.|به بابام می‌گم طرحمو انتخاب کردن. این تیکه‌ش که راسته.',
'Your first design job is to put the logo on the box she takes home.|اولین سفارش طراحی‌ت اینه که لوگو رو بزنی روی کارتن وسایل آیوی.'],
['omar','Omar|عمر',37,'desk cc','files shred',
'Omar never misses a meeting. Number eight is about better communication.|عمر یه جلسه رو هم از دست نداده. جلسهٔ هشت دربارهٔ بهتر شدن ارتباطاته.',
'No email yet. Could you check the time on my paper invite?|واسه من ایمیلی نیومد. می‌شه از رو دعوت‌نامهٔ کاغذیم ساعتشو بگی؟',
'Both copies shredded. A room full of witnesses saw him miss the meeting.|هر دو نسخه رو خرد کردم. یه اتاق پُرِ شاهد دارم که عمر نیومده.',
'You left him off by mistake? It happens. Take him off payroll too.|اشتباهی اسمش جا افتاده؟ پیش میاد. از لیست حقوق هم خطش بزن.',
'Missed the meeting|غیبت در جلسه',
'Could you copy me on the goodbye email? I’d like to see what they say.|ایمیل خداحافظی‌مو واسه خودمم بفرست. دلم می‌خواد ببینم چی می‌نویسن.',
'You get his inbox. You’re invited to a meeting that ended yesterday.|ایمیل‌هاش رسید به تو. به جلسه‌ای دعوت شدی که دیروز تموم شده.'],
['june','June|جون',51,'clock clock','desk late',
'June’s never late. She left her watch at home. Guess who she’ll ask for the time.|جون هیچ‌وقت دیر نمی‌رسه. امروز ساعتش رو جا گذاشته. حدس بزن ساعتو از کی می‌پرسه.',
'I wrote it down while we were on the phone. See? Ten thirty.|همون موقع که زنگ زدی یادداشت کردم. ببین، ده و نیم.',
'She was late once. I made it a daily event.|یه بار دیر رسید. تو گزارش من، هر روز هفته.',
'She stays late every night? Did we ask her to?|هر شب تا دیروقت می‌مونه؟ مگه ما ازش خواستیم؟',
'Always late|تأخیر مکرر',
'Tell me the real time for my exit interview. Bus fare adds up.|فقط ساعت تسویه‌مو درست بگو. پول کرایه ندارم هی بیام و برم.',
'You run the morning meeting now. It starts before the building opens.|جلسهٔ صبح با توئه. یه ساعت قبل از اینکه در شرکت رو باز کنن.'],
['hank','Hank|هنک',55,'target focus','files reject',
'Hank needs five quiet minutes. I’ve got three quick questions.|هنک پنج دقیقه سکوت می‌خواد. منم فقط سه تا سؤال کوچولو دارم.',
'Hear that? It works! Check the back for me, will you?|صداشو می‌شنوی؟ درست شد! یه نگاه به پشتشم می‌ندازی؟',
'I blew up the photo of the crooked screw. Can’t even see the radio now.|عکس اون یه پیچ کج رو این‌قدر بزرگ کردم که دیگه رادیو توش نیست.',
'Sure, some people buy a radio to hear music. I like to look at the screws.|قبول، یه عده رادیو می‌خرن که آهنگ گوش بدن. من دوست دارم پیچاشو نگاه کنم.',
'Shoddy repairs|تعمیر ناقص',
'Keep the screwdriver. Dad said if I learned a trade I’d always have work.|پیچ‌گوشتی مال تو. بابام می‌گفت آدم فنی هیچ‌وقت بیکار نمی‌مونه.',
'Every radio comes with a lifetime warranty. Your lifetime.|همهٔ رادیوها گارانتی مادام‌العمر دارن. تا وقتی تو زنده‌ای.'],
['rose','Rose|رز',41,'phone switch','copy tally',
'Rose never misses a call. Her best client’s about to test that.|رز هر تماسی رو جواب می‌ده. بهترین مشتریش الان دوباره زنگ می‌زنه.',
'Is my line dead? I promised that man I’d call him back today.|خط من قطعه؟ به اون آقاهه قول دادم امروز کارشو راه بندازم.',
'One angry man said “Hello?” three times. I filed a complaint for each one.|یه نفر سه بار گفت «الو؟» واسه هر کدوم یه شکایت ثبت کردم.',
'You know the customer? Good. You can have all three of him.|مشتری رو می‌شناسی؟ چه بهتر. هر سه‌تاش مال تو.',
'Calls unanswered|تماس‌های بی‌جواب',
'If my kid calls, tell him I’ll pick him up today. He’ll be thrilled.|پسرم زنگ زد بگو امروز خودم می‌رم دنبالش. چقدر ذوق می‌کنه.',
'Your first caller has been on hold for 47 minutes.|اولین مشتریت ۴۷ دقیقه‌ست پشت خطه.'],
['ed','Ed|اِد',64,'copy dupe','desk credit',
'Ed says his radio is one of a kind. Let’s check last year’s catalog.|اِد می‌گه رادیوش تکه. بذار یه سر به کاتالوگ پارسال بزنم.',
'If I freeze up in front of the director, will you take over for a minute?|اگه جلوی مدیر هول شدم، یه دقیقه تو به جام حرف می‌زنی؟',
'He asked for a minute. I took the whole pitch.|گفت یه دقیقه جاش حرف بزنم. دیدم حیفه، کل طرح رو به اسم خودم ارائه دادم.',
'It’s an old idea. But when you said it, it sounded like my idea.|طرحش قدیمیه. ولی تو که گفتی، حس کردم ایدهٔ خودمه.',
'Out of ideas|نداشتن خلاقیت',
'Funny. When you said “I’ve got this,” I actually felt better.|چه جالب. گفتی «بسپارش به من»، واقعاً خیالم راحت شد.',
'The client wants a live demo. Ed kept the batteries.|مشتری می‌خواد روشنش کنی. باتری‌ها پیش اِده.'],
['vera','Vera|ورا',72,'desk tags','copy rumor',
'I’ve got all three of Vera’s reports. Odd how quiet she is in the company chat.|هر سه گزارش ورا دست منه. عجیبه که توی گروه شرکت هیچ خبری ازش نیست.',
'I’ll send them again. Between us, they really should fix this system.|دوباره می‌فرستم. بین خودمون باشه، این سیستمو واقعاً باید درست کنن.',
'By the time the story reached HR, Vera was plotting a coup.|تا حرفش رسید به گوش منابع انسانی، ورا شده بود مغز متفکر کودتا.',
'Our door is always open. Show her the way out.|درِ منابع انسانی همیشه بازه. نشونش بده از کجا بره بیرون.',
'Plotting a revolt|توطئه علیه شرکت',
'I thought “between us” meant two people.|فکر می‌کردم «بین خودمون» یعنی من و تو.',
'Your reports are due. Somebody just tagged the whole company.|گزارش‌هات کو؟ یکی همین الان کل شرکت رو تگ کرد.']
].map(([id,name,pay,a,b,...lines])=>({id,name:name.split('|'),pay,tasks:[a.split(' '),b.split(' '),['boss','boss']],lines:lines.map(s=>s.split('|'))}));
const castNames=Object.fromEntries(roster.map(p=>[p.id,p.name]));
Object.assign(castNames,{you:['You','تو'],boss:['Boss','رئیس'],hr:['HR chief','مدیر منابع انسانی'],director:['Creative director','مدیر هنری']});
const tr=pair=>en(...pair);
const who=id=>tr(castNames[id]);
const findCase=id=>roster.find(x=>x.id===id);

const leftovers={
 ben:['Take support calls','تلفن پشتیبانی رو بردار'],ruth:['Log visitors','اسم مهمونا رو ثبت کن'],gus:['Mop the floor','زمین رو تی بکش'],
 maya:['File pay stubs','فیش حقوقی بایگانی کن'],frank:['Take sales calls','تلفن فروش رو بردار'],ivy:['Print the logo','لوگو رو چاپ کن'],
 omar:['Sort the mail','نامه‌ها رو مرتب کن'],june:['File meeting notes','صورت‌جلسه‌ها رو مرتب کن'],hank:['Fix a radio','رادیو رو تعمیر کن'],
 rose:['Answer calls','تلفنا رو جواب بده'],ed:['Build the demo','نمونه رو سر هم کن'],vera:['File reports','گزارش‌ها رو بایگانی کن']
};
const sideLines={
 boss:['We’re a family. That’s why nobody gets paid to help out.','اینجا یه خانواده‌ایم. مگه آدم واسه کمک به خانواده پول می‌گیره؟'],
 hr:['Your complaint is anonymous. Just sign here.','شکایتت بی‌نام ثبت می‌شه. اینجا رو امضا کن.'],
 director:['I want something nobody’s ever seen. Like our competitor’s ad.','یه چیزی می‌خوام که کسی تا حالا ندیده باشه. عین تبلیغ رقیبمون.'],
 ben:['Got a minute? I could use a friend.','یه دقیقه وقت داری؟ یه چیزی رو دلمه.'],
 ruth:['I do the smiling for all of HR.','لبخند زدن کل منابع انسانی با منه.'],
 gus:['They got a robot vacuum. I do the corners.','یه جاروبرقی هوشمند خریدن. گوشه‌هاش با منه.'],
 maya:['The boss’s dog got a raise. He comes when he’s called.','سگ رئیس اضافه‌حقوق گرفت. می‌گن هر وقت صداش می‌کنن، میاد.'],
 frank:['The trick is to let the customer talk. Try it sometime.','فوت کوزه‌گری اینه که بذاری طرف مقابل هم حرف بزنه. یه بار امتحان کن.'],
 ivy:['They want a bigger logo. I asked for a bigger box.','گفتن لوگو بزرگ‌تر شه. گفتم جعبه رو بزرگ کنین.'],
 omar:['My favorite part of the job? Letters that say “Thank you.”','می‌دونی با کدوم نامه‌ها حال می‌کنم؟ اونایی که توش نوشته «ممنون».'],
 june:['I booked us ten minutes to talk about shorter meetings.','ده دقیقه وقت گرفتم دربارهٔ کوتاه‌تر شدن جلسه‌ها حرف بزنیم.'],
 hank:['I fixed the coffee machine. Now it cries when you press a button.','قهوه‌سازو درست کردم. حالا فقط وقتی دکمه‌شو می‌زنی گریه می‌کنه.'],
 rose:['I know the hold music so well I sing it to my kid.','آهنگ پشت خط رو این‌قدر شنیدم که شبا واسه بچه‌م می‌خونم.'],
 ed:['This dial turns down the volume. I’m making one for meetings.','با این پیچ صدا کم می‌شه. دارم یکی هم واسه جلسه‌ها می‌سازم.'],
 vera:['I was going to reply in the group chat. Then I got some work done.','می‌خواستم تو گروه جواب بدم. به جاش یه کم کار کردم.']
};

const paintLogo3=(()=>{
  const K='#162e30',P='#fff0c9',Y='#ffd94f',O='#f47a25',R='#cb3822',sin=Math.sin;
  function flame(c,x,y,b,h,t,seed=0,light=false){
    const f=t*8+seed*3.67,a=sin(f),v=sin(f*1.54+1);
    c.save();c.translate(x,y);c.scale(b*.01,h*.01*(1+.09*v));
    if(seed%2)c.scale(-1,1);
    c.beginPath();c.moveTo(-32,2);
    c.bezierCurveTo(-60,-13,-36+6*v,-40,-44+6*a,-55);
    c.quadraticCurveTo(-30,-48,-24,-32);
    c.bezierCurveTo(-31+7*v,-65,9+10*a,-70,2+17*a,-105);
    c.bezierCurveTo(31+8*a,-83,10,-58,28,-41);
    c.quadraticCurveTo(33,-51,39+8*v,-70);
    c.bezierCurveTo(38,-47,65,-18,32,0);
    c.quadraticCurveTo(3,11,-32,2);
    fill(c,light?O:R);
    c.beginPath();c.moveTo(-19,1);
    c.bezierCurveTo(-41,-15,-23,-33,-25+8*v,-43);
    c.quadraticCurveTo(-18,-30,-10,-26);
    c.bezierCurveTo(-12,-46,13+6*a,-63,6+10*a,-80);
    c.bezierCurveTo(24,-58,7,-45,24,-24);
    c.quadraticCurveTo(30,-31,33+5*v,-42);
    c.quadraticCurveTo(39,-6,20,1);
    c.quadraticCurveTo(0,11,-19,1);fill(c,light?Y:'#ff9525');
    c.beginPath();c.moveTo(-13,2);
    c.bezierCurveTo(-27,-18,-1,-23,-3+a*7,-50);
    c.bezierCurveTo(11+v*3,-39,10,-29,10,-19);
    c.lineTo(17,-29);
    c.quadraticCurveTo(27,-10,12,2);c.quadraticCurveTo(0,8,-13,2);
    fill(c,light?P:Y);
    c.restore();
  }

  function wordmark(c,x,y,w,t,img){
    c.save();c.translate(x-w*.5,y);c.scale(w/493,w/493);
    const groups=[[43,55,44,45],[69,47,35,41],[148,80,40,32],[218,48,44,38],[263,39,48,40],[304,66,44,32],[374,60,53,42],[405,56,46,48],[456,25,28,29]];
    for(let i=0;i<groups.length;i++){
      const [x,y,w,h]=groups[i],q=(t*.95+i*.368)%1;
      flame(c,x,y,w,h,t,i);
      flame(c,x-w*.39,y+2,w*.49,h*.53,t,i+8);
      oval(c,x+sin(3*t+i)*w*.30,y-h*.77-q*19,1.45*(1-q),3.3*(1-q),R);
    }
    if(img&&img.naturalWidth)c.drawImage(img,0,0,493,168);
    for(const [a,b,k] of [[40,54,1],[66,49,.65],[218,45,.87],[258,39,.72],[380,57,.76],[453,25,.64]]){
      flame(c,a,b,16*k,21*k,t,Math.floor(a),true);
    }
    c.restore();
  }

  return wordmark;
})();
function drawTitle(...args){D3.openingFrame(...args)}
// A tiny radio play for the title. Bake it once so the animation only needs
// one looping source, even when all three employees are singing at once.
const {titleAudio,stopTitleSound}=(()=>{
  let score=null,live=null;
  const playing=new Set();
  function bake(){
    const sr=22050,n=sr*13,b=ac.createBuffer(2,n,sr),L=b.getChannelData(0),R=b.getChannelData(1);
    const rand=rng(8706),noise=()=>rand()*2-1;
    for(const ch of [L,R]){
      let rumble=0,roar=0,pop=0,tail=0;
      for(let i=0;i<n;i++){
        const air=noise();
        rumble+=.029*(air-rumble);roar+=.18*(air-roar);
        if(rand()<.00095)pop=.06+rand()**4*.64;
        if(rand()<.00012)tail=.38+rand()*.56;
        ch[i]=(.68*rumble+.097*roar+.014*air)*(.84+.16*Math.sin(i*8/sr))
          +pop*noise()+tail*roar;
        pop*=.961;tail*=.993;
      }
    }
    // Resonances of three different open vowels. The buzzy glottal source
    // and the breath noise pass through the same vocal tract.
    function formant(freq,bw,gain){
      const w=2*Math.PI*freq/sr,r=Math.exp(-Math.PI*bw/sr);
      const a=2*r*Math.cos(w),m=r*r,k=2*(1-r)*Math.sin(w)*gain;
      let x=0,y=0;
      return v=>{const z=k*v+a*x-m*y;y=x;x=z;return z};
    }
    function cry(at,sec,who,pitches,level=1){
      const [f1,f2,f3,pan,shake]=[
        [835,1310,2760,-.38,6.6],[675,1080,2480,.44,5.2],[955,1530,3150,.04,7.8]
      ][who];
      const mouth=formant(f1,139,1),throat=formant(f2,173,.73),edge=formant(f3,290,.38);
      let phase=0;
      const start=Math.floor(at*sr),len=Math.floor(sec*sr);
      for(let j=0;j<len;j++){
        const s=j/sr,u=j/len,v=u*(pitches.length-1),i=Math.floor(v),f=v-i;
        const wavering=Math.sin(2*Math.PI*s*shake+1.6*u*u);
        const hz=pitches[i]+(pitches[i+1]-pitches[i])*f*f*(3-2*f);
        phase=(phase+hz/sr*(1+.057*wavering+.055*noise()))%1;
        const pulse=phase*2-1+.36*noise()+.045*Math.sin(phase*6.283);
        const env=Math.min(1,s*38,(1-u)*5)*(.9+.1*wavering);
        const sample=level*env*(mouth(pulse)+throat(pulse)+edge(pulse)+pulse*.052);
        L[start+j]+=sample*(1-pan);R[start+j]+=sample*(1+pan);
      }
    }
    cry(.025,.67,0,[199,502,463,511,401,164]);
    cry(.235,.94,1,[128,342,328,266,247,346,144],1.17);
    cry(.59,.36,2,[348,614,451,248],.74);
    cry(1.39,.65,2,[231,571,539,416,178],.73);
    cry(3.56,1.29,1,[128,286,242,163,219,249,137],1.1);
    cry(4.44,.45,0,[195,352,268,140],.87);
    cry(5.01,.79,0,[291,424,401,310,190],.81);
    cry(7.58,1.25,2,[341,475,504,435,361,245],.7);
    cry(8.43,.86,1,[173,240,289,246,135],1.12);
    cry(10.84,1.08,0,[198,365,402,312,346,148],.83);
    for(let i=0;i<n;i++){
      const echo=(i+n-3798)%n;
      L[i]=Math.tanh(L[i]+.13*R[echo]);
      R[i]=Math.tanh(R[i]+.13*L[echo]);
    }
    return b;
  }
  function start(){
    const source=ac.createBufferSource(),gain=ac.createGain(),start=ac.currentTime;
    const part={source,gain,start};
    source.buffer=score;source.loop=true;
    gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.87,start+.034);
    source.connect(gain);gain.connect(master);
    source.onended=()=>{
      source.disconnect();gain.disconnect();playing.delete(part);
      if(live===part)live=null;
    };
    source.start();playing.add(part);return part;
  }
  function fade(part,seconds){
    const now=ac.currentTime,g=part.gain.gain;
    if(seconds>0){
      // Preserve the short attack when Play is also the audio unlock gesture.
      const hold=Math.max(part.start+.034,now+seconds*.31);
      g.linearRampToValueAtTime(.87,hold);g.linearRampToValueAtTime(0,hold+seconds*.69);
      part.source.stop(hold+seconds*.69+.01);
    }else{
      part.gain.disconnect();part.source.stop();playing.delete(part);
    }
  }
  function titleAudio(){
    if(!home||!ready||muted||document.hidden)return;
    try{
      audio(); // Also retries resume() on the first permitted user gesture.
      if(!ac||!master||live||ac.state==='closed')return;
      score??=bake();live=start();
    }catch{/* An unavailable audio device must never block the title screen. */}
  }
  function stopTitleSound(seconds=.2){
    if(muted||document.hidden||seconds<=0){
      live=null;for(const part of playing)fade(part,0);return;
    }
    if(!live)return;
    if(seconds>=.75&&ac.currentTime-live.start>.22){
      // Give the Play button a final yelp even during a quiet part of the loop.
      fade(live,.09);live=start();
    }
    fade(live,seconds);live=null;
  }
  function unlock(e){
    if(e.isTrusted&&!e.repeat&&home&&!e.target?.closest?.('#sound'))titleAudio();
  }
  for(const name of ['pointerdown','pointerup','keydown'])document.addEventListener(name,unlock,true);
  document.addEventListener('visibilitychange',()=>document.hidden?stopTitleSound(0):titleAudio());
  window.addEventListener('pagehide',()=>stopTitleSound(0));
  window.addEventListener('pageshow',()=>titleAudio());
  return {titleAudio,stopTitleSound};
})();

// The company orchestra. Original 16-bar cues, written in concert C and transposed
// for each department. Each space separates a swung eighth; '-' holds, '.' rests.
const officeScore=(()=>{
  const charts=[
    {name:'The Customer Is Always Fired',key:5,bpm:136,lead:'cup',reply:'vibes',
      changes:'C6 C#o Dm G7 Em A7 Dm G7 F6 Fm6 Em A7 Dm G7 C6 G7',
      tune:[
        '. G A - . G E D','C# - . . . E G A','F - A c - . . A','B - . G E D . .',
        '. E G B d - B G','C# E . . . . . .','A - . F D F A c','B - - . . . . .',
        'c - A . . G F A','Ab - . F D - . .','G B d - . B G E','A - . . G E C# .',
        'D F A c - A . F','E D B - . A G F','E - . G A - . .','. . . . D F Ab B'
      ]},
    {name:'Strictly Confidential',key:2,bpm:116,lead:'reed',reply:'pluck',
      changes:'Cm6 Cm6 Fm6 Bo Cm6 Eb7 Dh Gb AbM Gb Cm6 Ah Fm6 Dh Gb Cm6',
      tune:[
        'C . . G . . Eb D','C - . A G - . .','F . Ab - . D F .','B - . . . . . .',
        '. G c - Eb . D C','Bb - G . . . . .','D . F Ab - . F .','B - . G Ab G F D',
        'Eb - G - c - . .','B - . Ab G . F .','Eb G . c - . . .','A . . Eb . G F Eb',
        'D - F . Ab - . .','. . D F Ab c - .','B . Ab G . . D .','C - - . . . . .'
      ]},
    {name:'Wet Paint',key:3,bpm:151,lead:'vibes',reply:'reed',
      changes:'CM E7 Am A7 Dm G7 CM C7 FM F#o Em Eb7 Dm G7 C6 G7',
      tune:[
        '. E G B d - . G','Ab B . d e - . .','c - . E A G . E','C# - E . . . . G',
        'F A . c e - d c','B - D . G . A B','G - . E D - . .','. . G A Bb c . .',
        'A - c e - . c A','F# - . . Eb . c .','B G E - . G B .','Bb . G . Db F G Bb',
        'A F D . . . A c','B d . B G F D .','E G . A c - - .','. . . . . D F B'
      ]},
    {name:'A Bright Future in Sales!',key:0,bpm:164,lead:'cup',reply:'vibes',
      changes:'C6 A7 Dm G7 C6 F7 Dm G7 F6 F#o C6 A7 Dm G7 C6 G7',
      tune:[
        'G - . E A G . c','C# - E G . A . G','F A c - . A F D','B - . . . . . .',
        '. E G c - G A c','Eb - . F A c . .','A - F D . F G A','B - - . . G . .',
        'c - . A . F A c','d - c . A F# Eb .','E G A c . . G E','C# . E G A - . .',
        'D F A c . A F D','G A B d - . B G','c - G . E - . .','. . . . D - F Ab'
      ]}
  ];
  const tones={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const types={'6':[4,9,14],M:[4,11,14],m:[3,7,10],m6:[3,9,14],
    '7':[4,10,14],b:[4,10,13],o:[3,6,9],h:[3,6,10]};
  function pitch(s){
    return tones[s[0].toUpperCase()]+(s[0]===s[0].toLowerCase()?12:0)
      +(s[1]==='b'?-1:s[1]==='#'?1:0);
  }
  for(const chart of charts){
    chart.beat=60/chart.bpm;
    chart.chords=chart.changes.split(' ').map(name=>{
      const type=name==='Gb'?'b':name.replace(/^[A-G][b#]?/,'');
      return {root:chart.key+pitch(name==='Gb'?'G':name),voicing:types[type]};
    });
  }
  const sr=22050,tau=2*Math.PI;
  const random=rng(1956),noise=()=>random()*2-1;
  let bank,bed=null,tag=null,quietUntil=0;
  // A short sample per player. The attack, changing harmonics and slight
  // pitch instability are printed into the samples, not new oscillators per note.
  function instruments(){
    const kit={};
    function print(name,root,length,sample){
      const pcm=new Float32Array(Math.ceil(length*sr)),hz=440*2**((root-69)/12);
      for(let i=0;i<pcm.length;i++){
        const s=i/sr;
        pcm[i]=sample(s,hz)*Math.min(1,(length-s)*20);
      }
      kit[name]={root,pcm};
    }
    const sin=Math.sin,exp=Math.exp;
    print('bass',39,1.16,(s,f)=>{
      const p=tau*(s*f+.066*(1-exp(-s*73)));
      return (1-exp(-s*380))*(.78*sin(p)*exp(-3.8*s)
        +.54*sin(2*p+.17)*exp(-6*s)+.38*sin(3*p)*exp(-9*s)
        +(.27*sin(4*p)+.15*sin(7*p)+noise()*.26)*exp(-46*s));
    });
    print('pluck',59,.8,(s,f)=>{
      const p=tau*(s*f+.023*sin(32*s));
      return (1-exp(-s*750))*exp(-8*s)*(sin(p)+.48*sin(2*p)
        +(.37*sin(3.007*p)+.28*sin(5*p)+.1*noise())*exp(-16*s));
    });
    print('vibes',72,1.98,(s,f)=>{
      const p=tau*s*f;
      return (1-exp(-s*570))*(sin(p)*exp(-2.35*s)*(.9+.1*sin(34*s))
        +.34*sin(p*3.99)*exp(-8*s)+.22*sin(p*9.86)*exp(-38*s));
    });
    for(const brass of [true,false]){
      let phase=0;
      print(brass?'cup':'reed',68,1.85,(s,f)=>{
        const attack=1-exp(-s*67),wobble=sin(35*s);
        phase+=tau*f/sr*(1-(brass?.094:.032)*exp(-51*s)
          +.009*wobble*(1-exp(-8*s))+.002*noise());
        const p=phase,edge=.52+.48*exp(-11*s);
        const voice=brass?.58*sin(p)+.46*sin(2*p)+edge*(.52*sin(3*p)+.41*sin(4*p)+.32*sin(5*p)+.14*sin(7*p)):
          .9*sin(p)+.13*sin(2*p)+edge*(.47*sin(3*p)+.24*sin(5*p)+.13*sin(7*p));
        return attack*(voice+.023*noise())*(.94+.06*wobble)*(.74+.26*exp(-5*s));
      });
    }
    let prev=0;
    print('brush',60,.42,s=>{
      const x=noise(),h=x-prev;prev=x;
      return (h*.55+x*.32)*(1-exp(-s*140))*exp(-8*s)*(.8+.2*sin(37*s));
    });
    print('hat',60,.18,s=>{
      const x=noise(),h=x-prev;prev=x;
      return (h*.42+.17*sin(24107*s)*sin(30112*s))*exp(-26*s);
    });
    print('kick',60,.27,s=>sin(tau*(53*s+1.18*(1-exp(-44*s))))*exp(-20*s));
    return kit;
  }
  // Render one bar ahead of the playhead. Long notes can ring over the bar line.
  // This keeps the mobile audio graph down to a few short buffers and two gains.
  function take(length,parts){
    const buffer=ac.createBuffer(1,Math.ceil(sr*length),sr),out=buffer.getChannelData(0);
    function hit(name,key,at,level,hold=2,bend=0){
      const {root,pcm}=bank[name],speed=2**((key-root)/12);
      const offset=Math.max(0,Math.floor(at*sr)),len=Math.min(out.length-offset,Math.floor(hold*sr));
      const tail=Math.min(.085*sr,len*.34);
      let p=0;
      for(let i=0;i<len&&p<pcm.length-1;i++){
        const k=p|0,fall=Math.max(0,1-(len-i)/(len*.47));
        out[offset+i]+=(pcm[k]+(pcm[k+1]-pcm[k])*(p-k))*level*Math.min(1,(len-i)/tail);
        p+=speed*(1+bend*fall*fall);
      }
    }
    parts(hit);
    // Narrow, warm optical soundtrack with a short studio room reflection.
    let prev=0,dc=0;
    for(let i=0;i<out.length;i++){
      const dry=out[i]+(i>1370?out[i-1370]*.12:0)+(i>2311?out[i-2311]*.077:0);
      prev+=.78*(dry-prev);dc+=.011*(prev-dc);
      out[i]=Math.tanh(1.16*(prev-dc));
    }
    return buffer;
  }
  function bar(song,number){
    const chart=charts[song],q=chart.beat,i=number%16,chorus=Math.floor(number/16);
    const {root,voicing}=chart.chords[i],next=chart.chords[(i+1)%16].root;
    const spooky=song===1,title=song===3,bridge=i>=8&&i<12;
    const sparse=!title&&chorus%3===1&&i<8;
    const turn=i%4===3,walking=!spooky||bridge;
    const beat=k=>q*((k>>1)+(k%2?.635:0));
    const low=p=>p>44?p-12:p;
    return take(q*4+1.05,hit=>{
      const r=low(36+root),dest=low(36+next);
      const bass=[r,low(r+voicing[0]),low(r+(voicing[1]===6?6:7)),dest+(dest>r?-1:1)];
      if(chorus%2)bass[1]=low(r+7);
      for(let j=0;j<4;j++){
        const at=j*q;
        if(!(j%2)||walking||turn){
          hit('bass',bass[j],at,.37+(j===0?.07:0)+noise()*.022,q*(walking?.97:1.39));
        }
        if(!(j%2))hit('kick',58,at,.17);
        else hit('brush',60+noise(),at+.012,.146+noise()*.014);
        hit('hat',59+noise(),at+.005,(j%2?.087:.051));
        if(j%2&&!spooky)hit('hat',61,beat(2*j+1),.047);
      }
      // Pizzicato string section playing close voicings on the offbeats.
      const punches=turn?[1,4,7]:spooky?[2,6]:i%2?[2,5]:[1,4];
      for(const k of punches){
        if(sparse&&k===4)continue;
        voicing.forEach((n,j)=>{
          const p=48+root+n;
          hit('pluck',p>70?p-12:p,beat(k)+j*.004,.107+noise()*.019,q*.65);
        });
      }
      const line=chart.tune[i].split(' ');
      const echo=(i%4===1||bridge)!==(chorus%2===1);
      const lead=echo?chart.reply:chart.lead;
      if(!sparse||turn||i===0){
        for(let j=0;j<8;j++){
          const s=line[j];
          if(!s||s==='.'||s==='-')continue;
          let end=j+1;while(line[end]==='-')end++;
          const p=60+chart.key+pitch(s),at=beat(j)+.012+noise()*.006;
          const sustain=beat(end)-beat(j),volume=.243+noise()*.022+(j===0?.03:0);
          const ring=lead==='vibes',fall=!ring&&end-j>1&&turn;
          hit(lead,p,at,volume,ring?sustain+.49:sustain*.88,fall?-.13:0);
          if(title&&i%4===0&&!(j%2))hit('reed',p-12,at+.008,.147,sustain*.8);
        }
      }else if(i%2===0){
        [voicing[0],voicing[1],voicing[2]].forEach((n,j)=>hit('vibes',60+root+n,beat(2+j),.158,.59));
      }
      if(turn&&!sparse){
        hit('brush',57,beat(6),.108);hit('hat',63,beat(7),.083);
      }
    });
  }
  function ending(won){
    return take(2.45,hit=>{
      if(won){
        [60,64,69,67,76].forEach((n,j)=>{
          const at=[.02,.145,.24,.485,.76][j],last=j===4;
          hit('cup',n,at,.37,last?.56:.132,last?-.165:0);
          hit('vibes',n+12,at,.245,.66);
          hit('bass',[36,40,45,43,36][j],at,.41,.4);
        });
        for(const n of [60,64,69,74])hit('pluck',n,.76,.24);
        hit('brush',56,.76,.32);hit('kick',55,.76,.58);
        hit('vibes',84,1.265,.24,1.05);
      }else{
        for(const [j,n] of [64,62,61,54].entries()){
          const at=j*.299,last=j===3;
          hit('cup',n,at,.41,last?1.03:.255,last?-.35:-.088);
          hit('reed',n-5,at,.25,last?.91:.235,last?-.32:-.073);
          hit('bass',n-24,at,.46,last?.85:.28);
        }
        hit('brush',48,.897,.32);hit('kick',54,1.91,.5);hit('pluck',47,1.91,.44);
      }
    });
  }
  function channel(key,level){
    const bus=ac.createGain();bus.gain.value=level;bus.connect(master);
    return {key,bus,level,nodes:new Set(),number:0,at:ac.currentTime+.025};
  }
  function volume(group,value){
    if(!group||value===group.level)return;
    group.bus.gain.setTargetAtTime(value,ac.currentTime,.046);group.level=value;
  }
  function play(group,buffer,at){
    const node=ac.createBufferSource();
    node.buffer=buffer;node.connect(group.bus);group.nodes.add(node);
    node.onended=()=>{
      node.disconnect();group.nodes.delete(node);
      if(!group.nodes.size&&group!==bed){
        group.bus.disconnect();if(group===tag)tag=null;
      }
    };
    node.start(at);
  }
  function retire(group,now=false){
    if(!group)return;
    volume(group,0);
    if(now||!group.nodes.size)group.bus.disconnect();
    for(const node of group.nodes)node.stop(ac.currentTime+(now?0:.16));
  }
  function silence(){
    retire(bed,true);retire(tag,true);bed=tag=null;quietUntil=0;
  }
  function available(){return ac&&master&&!muted&&!document.hidden&&ac.state==='running'}
  function sync(){
    if(!available()){if(bed||tag)silence();return}
    const key=home?3:Math.min(zoneOf(actor),2);
    if(scene==='loss'||scene==='dismissed'){if(bed){retire(bed);bed=null}return}
    bank??=instruments();
    if(!bed||bed.key!==key){
      retire(bed);bed=channel(key,0);
      if(home&&tag){retire(tag);tag=null;quietUntil=0}
    }
    const time=ac.currentTime;
    const level=home?.77:step===3?.32:scene?.235:.515;
    volume(bed,time<quietUntil?.044:level);
    if(bed.at>time+.38)return;
    if(bed.at<time-.11)bed.at=time+.018;
    play(bed,bar(key,bed.number++),bed.at);
    bed.at+=charts[key].beat*4;
  }
  function sting(won){
    if(!available())return;
    bank??=instruments();
    retire(tag);tag=channel(-1,.91);
    quietUntil=ac.currentTime+(won?1.64:2.22);
    volume(bed,.044);
    play(tag,ending(won),tag.at);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
  window.addEventListener('pagehide',silence);
  return {sync,sting};
})();

// Short original Foley cues. The mechanics share a little filtered noise but
// each has its own combination of metal resonances, impacts and release times.
const officeFx=(()=>{
  let dust,lastStep=0,heel=0;
  function noise(at,len,frequency,level,Q=.8){
    if(!dust){
      dust=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
      const samples=dust.getChannelData(0),prng=rng(7321);
      for(let i=0;i<samples.length;i++)samples[i]=prng()*2-1;
    }
    const s=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain(),start=ac.currentTime+at;
    s.buffer=dust;filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=Q;
    g.gain.setValueAtTime(.001,start);g.gain.linearRampToValueAtTime(level,start+.003);
    g.gain.exponentialRampToValueAtTime(.0001,start+len);
    s.connect(filter);filter.connect(g);g.connect(master);
    s.start(start,Math.random()*(.98-len),len);
  }
  function ring(hz,at,amp=.22){
    [1,2.008,2.73,4.04].forEach((r,i)=>note(hz*r,at,.78/(1+i*.48),amp/(1+i*.95),'sine',hz*r*.998));
    noise(at,.036,3600,amp);
  }
  function clack(at,weight=1){
    noise(at,.054,2150,.57*weight);noise(at+.034,.051,780,.33*weight);
    note(281,at,.064,.21*weight,'sine',119);
    note(1450+Math.random()*75,at+.032,.092,.063*weight,'sine');
  }
  function cue(id){
    if(muted||!ac||ac.state!=='running'||document.hidden)return;
    switch(id){
      case 'step':
        if(ac.currentTime-lastStep<.225)return;
        lastStep=ac.currentTime;heel=1-heel;
        noise(0,.095,390+heel*80,.24);note(127+heel*18,0,.09,.087,'sine',70);
        noise(.047,.074,1230,.078);break;
      case 'phone':
        for(let i=0;i<8;i++){const at=i*.061+(i>3?.15:0);ring(i%2?1040:842,at,.082)}
        break;
      case 'knock':
        for(const at of [0,.136]){
          noise(at,.093,620,.51);note(183,at,.135,.45,'sine',76);
          note(261,at,.115,.13,'triangle',180);
        }
        clack(.31,.85);note(413,.36,.25,.09,'triangle',297);break;
      case 'lift':noise(0,.45,380,.32);ring(747,.075);ring(996,.16,.19);break;
      case 'shutter':
        clack(0,1.18);noise(.044,.13,4950,.36);clack(.116,.69);note(340,.108,.16,.123,'triangle',880);break;
      case 'type':
        [0,.08,.154,.248,.304,.419].forEach((at,i)=>clack(at,i%2?.58:.82));
        ring(1318,.48,.15);noise(.542,.2,670,.35);break;
      case 'drawer':noise(0,.29,1400,.29);clack(.115);noise(.15,.22,900,.31);break;
      case 'stamp':
        noise(0,.11,140,.95);noise(.008,.17,997,.61);
        note(143,0,.26,.79,'sine',39);note(247,.017,.12,.35,'triangle',97);
        clack(.157,.57);break;
      case 'tape':clack(0,.9);noise(.038,.64,5100,.155);note(146,.03,.13,.17,'triangle',413);break;
      case 'tear':for(let i=0;i<8;i++)noise(.043*i,.147,440+i*241,.44);break;
      case 'clear':clack(0,.65);ring(985,.05,.16);ring(1242,.135,.12);break;
      case 'alert':noise(0,.24,288,.4);note(284,0,.205,.3,'triangle',212);note(215,.175,.31,.31,'triangle',93);break;
      default:clack(0,.68);
    }
  }
  return cue;
})();

// Each contraption works with a tap alone as well as a continuous drag.
// Keep the mechanism, its hit testing and the winning layout together.
const {openMachine,machineArt,machineDown,machineDrag,machineTap}=(()=>{
  let machine,pointer;
  const paper='#fff8df',walnut='#995133',brass='#db8541',dark='#213e40',red='#982d20';
  const xs=[79,213,347,481],ys=[92,211],tau=PI*2;
  function word(c,s,x,y,w,size,color=ink){artWords(c,s,x,y,size,w,color)}
  function panelEdge(c,col){
    rect(c,2,2,556,278,col,ink,4);
    rect(c,7,7,546,268,null,cream,1.6);
  }
  function screw(c,x,y){
    oval(c,x,y,6,6,'#b99c63',ink,1.7);
    line(c,[x-3,y+3,x+3,y-3],ink,1.6);
  }
  function punched(c,x,y,w,h,col=paper){
    rect(c,x+4,y+5,w,h,'#162e3080');
    rect(c,x,y,w,h,col,ink,2.6);
    for(let i=0;i<7;i++)oval(c,x+9+(w-18)*i/6,y+7,2.1,2.1,'#987a55');
  }
  function err(s){strike(s)}
  function clear(){sayNote('')}
  function tickle(){clear();note(540,0,.08,.22,'triangle',180)}
  function clickCard(x,y){
    return y<0||y>161?-1:xs.findIndex(cx=>Math.abs(x-cx)<=65);
  }
  function tick(c,x,y,r=13){
    oval(c,x,y,r,r,teal,ink,2);
    line(c,[x-r*.55,y,x-r*.11,y+r*.42,x+r*.59,y-r*.48],cream,r*.27);
  }
  function cardTable(c,col){
    panelEdge(c,col);
    for(let i=0;i<8;i++){
      const x=10+i*67;
      line(c,[x,9,x,169],'#162e3040',2);
      line(c,[x+2,9,x+2,169],'#fff0c931',1.5);
    }
  }

  // Manual exchange. Each brass socket accepts just one Bakelite plug.
  function exchange(){
    const cords=[0,1],xs=[322,475];
    let held=-1;
    function which(x,y){
      if(y<38||y>275)return -1;
      const i=y<151?0:1;
      if(x<208)return i;
      if(x>=239&&x<399)return i;
      if(x>=399&&x<558)return i+2;
      return -1;
    }
    function reroute(i,j){
      const other=cords.indexOf(j);
      if(other>=0)cords[other]=cords[i];
      cords[i]=j;held=-1;tickle();
      note(194,.04,.085,.4,'triangle',70);
    }
    function port(c,x,y){
      oval(c,x,y,32,32,ink);
      oval(c,x,y,28,28,'#c98742');
      oval(c,x-1,y-2,25,25,sun,cream,2.6);
      oval(c,x,y,19,19,ink,'#854627',3);
      oval(c,x,y+1,14,14,'#081d20');
    }
    function drawCord(c,x,y,index,glow){
      const start=ys[index],col=index?'#edb62f':'#e64b31';
      const hook=()=>{c.beginPath();c.moveTo(166,start);c.bezierCurveTo(208,start+82,x-42,y+62,x,y)};
      for(const [color,width] of [[ink,19],[col,12],[index?'#fff4b4':'#ffa15e',3]]){
        hook();c.strokeStyle=color;c.lineWidth=width;c.stroke();
      }
      for(const [a,b] of [[166,start],[x,y]]){
        oval(c,a,b,20,20,col,ink,3);oval(c,a-4,b-6,9,5,'#fff6dd97');
        rect(c,a-11,b+6,22,15,col,ink,2.5);
        for(let j=0;j<3;j++)line(c,[a-9,b+8+j*4,a+9,b+8+j*4],ink,1.5);
      }
      if(glow)oval(c,x,y,37,37,null,paper,3.5);
    }
    return {
      title:en('Please hold. Forever.','لطفاً تا ابد منتظر بمونید'),
      sub:en('Rose gets blamed for missed calls on both lines. I’m the one who can move the plugs.',
        'رُز محاله تلفن رو برنداره. رئیس آمار هر دو خط رو می‌بینه. کاش امروز هیچ‌کس صداشو نشنوه.'),
      label:en('Connect calls','وصل کن'),
      down(x,y){
        const j=which(x,y);
        return j<0?-1:x<208?j:cords.indexOf(j);
      },
      tap(x,y,p){
        const j=which(x,y);
        if(j<0)return;
        if(p?.drag&&p.index>=0&&x>=239){reroute(p.index,j);return}
        const occupant=x<208?j:cords.indexOf(j);
        if(occupant>=0){held=held===occupant?-1:occupant;tickle();return}
        const i=held>=0?held:cords.findIndex(n=>n%2===j%2&&Math.floor(n/2)!==Math.floor(j/2));
        reroute(i>=0?i:cords.findIndex(n=>Math.floor(n/2)!==Math.floor(j/2)),j);
      },
      submit(){
        if(cords.some(n=>n<2))return err(en('“Hello, this is Rose!” One call got through. Five stars.','«سلام، رُز هستم!» مشتری پنج ستاره هم بهش داد.'));
        for(let j=0;j<3;j++)note(540,.1*j,.07,.22,'square',430);
        advance();
      },
      draw(c){
        panelEdge(c,walnut);
        rect(c,14,13,532,255,dark,ink,4);
        rect(c,17,16,526,4,'#88a487');
        for(const x of [27,533])for(const y of [26,254])screw(c,x,y);
        line(c,[226,27,226,255],ink,3);
        for(const [i,name] of [en('ROSE','رُز'),en('EMPTY','میز خالی')].entries()){
          const x=xs[i],on=cords.filter(n=>Math.floor(n/2)===i).length;
          rect(c,x-58,22,116,34,i?sun:cream,ink,2);
          word(c,name,x,40,109,24);
          for(let j=0;j<2;j++){
            const y=ys[j];port(c,x,y);
            oval(c,x-47,y,10,10,cords.includes(j+2*i)?i?'#a3dd93':'#f85028':'#1e2b2b',ink,2);
            if(cords.includes(j+2*i))oval(c,x-50,y-3,3,3,cream);
          }
          word(c,en('LINES ','خط ')+num(on),x,149,85,19,cream);
        }
        for(let i=0;i<2;i++){
          const y=ys[i];
          port(c,166,y);
          rect(c,28,y-21,96,42,cream,ink,2);
          word(c,i?en('HELP','پشتیبانی'):en('SALES','فروش'),76,y,88,22);
          for(let j=0;j<4;j++)rect(c,43+j*19,y+31,12,5,i?sun:scarlet);
        }
        for(const i of [0,1]){
          const j=cords[i],drag=pointer?.drag&&pointer.index===i;
          drawCord(c,drag?pointer.x:xs[Math.floor(j/2)],drag?pointer.y:ys[j%2],i,held===i||drag);
        }
      }
    };
  }

  // The minute hand turns the hour hand with it, including across twelve.
  function timeClock(){
    let minutes=540;
    const angle=(x,y)=>(Math.atan2(y-141,x-142)+PI/2+tau)%tau;
    function turn(n){
      if(!n)return;
      minutes=(minutes+n+720)%720;
      tickle();note(116,.035,.065,.28,'square',52);
    }
    function drag(x,y,p){
      if(p.index!==1||Math.hypot(x-142,y-141)<26)return;
      const a=angle(x,y),old=p.angle??angle(p.startX,p.startY);
      p.angle=a;
      p.rot=(p.rot||0)+((a-old+3*PI)%tau-PI);
      const steps=Math.round(p.rot*12/tau);
      turn(5*(steps-(p.done||0)));p.done=steps;
    }
    return {
      title:en('Right on time','درست سر وقت'),
      sub:en('The meeting starts at nine and lasts 90 minutes. I want June walking in just as the boss walks out.',
        'جلسه ساعت نُه شروع می‌شه و نود دقیقه طول می‌کشه. می‌خوام درست همون لحظه‌ای که رئیس میاد بیرون، جون بره تو.'),
      label:en('Stamp her copy','ساعت رو مهر کن'),
      down(x,y){return Math.hypot(x-142,y-141)<134?1:-1},
      drag,
      tap(x,y,p){
        if(p?.drag&&p.index===1){drag(x,y,p);return}
        if(x>280&&x<548&&y>=177&&y<=264){turn(x>411?30:-30);return}
        if(Math.hypot(x-142,y-141)>132)return;
        const set=Math.round(angle(x,y)*12/tau)*5;
        let delta=(set-minutes%60+60)%60;
        turn(delta<=30?delta:delta-60);
      },
      submit(){
        if(minutes!==630)return err(minutes>=540&&minutes<630?
          en('The boss pulled up a chair for June. There was still time.','رئیس واسه جون صندلی آورد. هنوز جلسه تموم نشده بود.'):
          en('She missed the boss entirely. Who’s going to see her walk in?','اصلاً همدیگه رو ندیدن. رئیس نباشه کی شهادت بده؟'));
        note(171,0,.2,.5,'triangle',50);advance();
      },
      draw(c){
        panelEdge(c,sky);
        rect(c,12,12,536,258,teal,ink,2);
        for(let x=18;x<542;x+=13)rect(c,x,15,4,252,'#162e3033');
        oval(c,144,146,128,128,ink);
        oval(c,142,141,127,127,sun,ink,3);oval(c,142,141,117,117,cream,ink,3);
        c.save();c.translate(142,141);
        for(let i=0;i<60;i++){
          const a=i*tau/60,dx=Math.sin(a),dy=-Math.cos(a),k=i%5?106:101;
          line(c,[dx*k,dy*k,dx*111,dy*111],ink,i%5?1.7:4);
          if(i%5===0)mark(c,String(i/5||12),dx*86,dy*86,24,ink,36);
        }
        const hand=(a,l,w,col)=>{
          c.save();c.rotate(a);
          poly(c,[-w*.45,15,-w,0,-w*.65,-l+18,0,-l,w*.65,-l+18,w,0,w*.45,15],col,ink,2);
          c.restore();
        };
        hand(minutes*tau/720,68,8,ink);
        hand(minutes*tau/60,95,5,scarlet);oval(c,0,0,9,9,sun,ink,2);
        c.restore();
        rect(c,288,19,243,27,ink);
        punched(c,300,23,218,140);
        word(c,en('JUNE’S COPY','نسخهٔ جون'),409,58,201,25);
        line(c,[312,77,506,77],ink,2);
        const time=(Math.floor(minutes/60)||12)+':'+String(minutes%60).padStart(2,'0');
        rect(c,311,86,196,66,'#f7ddb2',red,2);
        mark(c,time,409,121,52,red,182);
        for(const i of [0,1]){
          const x=i?477:341;
          rect(c,x-54,186,110,69,ink);
          rect(c,x-54,180,108,68,i?sun:pale,ink,3);
          mark(c,i?'+30':'−30',x,217,38,ink,95);
          line(c,[x-46,186,x+44,186],cream,2.5);
        }
      }
    };
  }
  function luxury(c,i){
    if(i===0){
      // Crown with a company seal and three rubies.
      poly(c,[-40,-19,-18,-3,0,-28,18,-3,40,-19,32,21,-32,21],sun,ink,3);
      poly(c,[-36,-15,-22,17,20,17,31,-8,32,21,-32,21],'#bd592e');
      rect(c,-34,15,68,10,'#ffc451',ink,2);
      for(const [x,y] of [[-40,-20],[0,-28],[40,-20]])oval(c,x,y,5,5,scarlet,ink,2);
      poly(c,[0,-11,8,0,0,11,-8,0],scarlet,ink,2);
      shine(c,23,-17,12,cream);
    }else if(i===1){
      // A gold-plated phone.
      poly(c,[-39,18,-22,-12,22,-12,39,18,39,26,-39,26],sun,ink,3);
      rect(c,-39,18,78,8,'#cc7034',ink,2);
      oval(c,0,4,18,12,cream,ink,2);
      for(let j=0;j<9;j++)oval(c,13*Math.cos(j*.68),4+7.5*Math.sin(j*.68),2,2,ink);
      c.beginPath();c.moveTo(-43,-8);c.bezierCurveTo(-48,-38,48,-38,43,-8);
      c.lineTo(27,-7);c.bezierCurveTo(19,-22,-19,-22,-27,-7);
      c.closePath();fill(c,sun,ink,3);
      for(const x of [-35,35])rect(c,x-11,-9,22,8,brass,ink,2);
      shine(c,-11,-22,10,paper);
    }else if(i===2){
      // A single very expensive executive lunch.
      oval(c,0,15,45,13,paper,ink,3);
      oval(c,0,15,36,8,null,sky,2);
      c.beginPath();c.moveTo(-35,3);c.bezierCurveTo(-30,-27,9,4,19,-10);
      c.bezierCurveTo(40,-19,41,14,15,16);c.bezierCurveTo(8,17,-38,25,-35,3);
      fill(c,scarlet,ink,2.5);
      oval(c,21,4,6,4,paper,ink,1.6);
      for(let x=-26;x<-1;x+=9)line(c,[x,1,x+9,11],red,3);
      for(const x of [-19,-5,9]){
        c.beginPath();c.moveTo(x,-12);c.bezierCurveTo(x+7,-18,x-7,-22,x+2,-30);
        fill(c,null,cream,3);
      }
    }else{
      // The gold toilet from Maya's complaint.
      rect(c,-33,-27,23,31,sun,ink,2.3);
      rect(c,-35,-30,27,6,'#ffd970',ink,2.3);
      line(c,[-24,-18,-15,-18],ink,3);
      poly(c,[-29,1,-28,25,20,25,15,9],sun,ink,2.3);
      rect(c,-30,22,53,5,'#ffc857',ink,2.3);
      c.beginPath();c.moveTo(-23,-4);c.lineTo(36,-4);
      c.quadraticCurveTo(36,17,12,17);c.quadraticCurveTo(-18,17,-23,-4);
      fill(c,sun,ink,2.3);
      oval(c,6,-4,30,6,'#ffdc7b',ink,2.3);
      oval(c,6,-4,20,2.5,brass,ink,1.5);
      shine(c,21,-20,12,sun);shine(c,25,4,7,paper);
    }
  }
  function expense(){
    const prices=[35,60,75,95],costs=new Set();
    const names=[en('CEO crown','تاج رئیس'),en('Gold phone','تلفن طلا'),en('Steak','استیک'),en('Gold toilet','توالت طلا')];
    const total=()=>prices.reduce((sum,n,i)=>sum+(costs.has(i)?n:0),0);
    function pick(x,y){
      if(y>163&&!costs.has(xs.findIndex(a=>Math.abs(x-a)<=65)))return -1;
      return clickCard(x,Math.min(y,160));
    }
    function receipt(c,i,x,y,selected){
      c.save();c.translate(x,y);
      punched(c,-58,-69,116,138,selected?'#b9d8b3':paper);
      word(c,names[i],0,-39,107,22);
      c.save();c.translate(0,9);luxury(c,i);c.restore();
      line(c,[-50,42,50,42],ink,1.4);
      mark(c,'$'+prices[i],0,56,26,red,86);
      if(selected)tick(c,44,-56,12);
      c.restore();
    }
    return {
      title:en('A tiny accounting error','یه اشتباه کوچیک حسابداری'),
      sub:en('Maya’s budget is $175. At $200 they check the signatures. Which receipts go on her bill?',
        'بودجهٔ مایا ۱۷۵ دلاره. خرجش به ۲۰۰ برسه، امضای پای فاکتورها رو چک می‌کنن. حدس بزن کی رفته خرید.'),
      label:en('File expenses','ثبت هزینه‌ها'),
      down:pick,
      tap(x,y,p){
        const i=p?p.index:pick(x,y);
        if(i<0)return;
        const put=p?.drag?y>158:!costs.has(i);
        if(put)costs.add(i);else costs.delete(i);
        clear();note(put?620:346,0,.1,.25,'triangle',put?810:238);
      },
      submit(){
        if(total()>=200)return err(en('They spotted the boss’s signature. He’s asking who filed this.','امضای رئیس رو دیدن. حالا رئیس می‌پرسه کی اینو ثبت کرده.'));
        if(total()<=175)return err(en('Within budget. They put Maya in charge of the Christmas party.','تو بودجه‌ش جا شد. خرج جشن آخر سال رو هم سپردن به مایا.'));
        note(777,0,.16,.2);note(1040,.09,.24,.27);advance();
      },
      draw(c){
        cardTable(c,walnut);
        rect(c,10,158,540,114,teal,ink,3);
        line(c,[15,165,545,165],pale,2);
        const totalValue=total();
        for(let i=0;i<4;i++){
          const x=xs[i],selected=costs.has(i);
          if(selected)rect(c,x-60,13,120,139,'#612f2499',ink,1.6);
          if(!pointer?.drag||pointer.index!==i)receipt(c,i,x,selected?123:82,selected);
        }
        rect(c,18,207,524,55,paper,ink,3);
        word(c,en('MAYA’S BILL','حساب مایا'),140,236,210,30);
        line(c,[261,209,261,260],ink,2);
        mark(c,'$'+totalValue,393,235,39,totalValue>175?red:teal,238);
        if(pointer?.drag&&pointer.index>=0)receipt(c,pointer.index,pointer.x,lim(pointer.y,74,206),false);
      }
    };
  }
  function shred(){
    const names=[who('omar'),who('omar'),who('boss'),who('omar')],meetings=[8,3,8,8];
    const taken=new Map();
    let sent=-1;
    const duration=reduce?.1:.82;
    function invitation(c,i,x,y){
      c.save();c.translate(x,y);
      rect(c,-59,-65,119,136,cream,ink,3);
      rect(c,-52,-57,104,120,null,scarlet,2);
      poly(c,[-51,-56,0,-2,51,-56],pale,ink,2);
      line(c,[-51,4,-20,-24],ink,2);
      line(c,[51,4,20,-24],ink,2);
      oval(c,0,-13,13,13,scarlet,ink,2);
      shine(c,0,-13,9,cream);
      rect(c,-54,5,108,31,ink);
      word(c,names[i],0,21,100,25,cream);
      mark(c,'#'+meetings[i],0,51,27,red,98);
      c.restore();
    }
    return {
      title:en('Sorry we missed you','جات خالی بود'),
      sub:en('One paper invite and Omar makes it to meeting #8. Every other letter has to arrive. Tap to shred.',
        'فقط یه نسخه به دست عمر برسه، خودش رو می‌رسونه جلسهٔ هشت. بقیهٔ نامه‌ها هم باید سالم برسن.'),
      label:en('Send the rest','بقیه رو بفرست'),
      down(x,y){const i=clickCard(x,y);return taken.has(i)?-1:i},
      tap(x,y,p){
        if(sent>=0)return;
        const i=p?p.index:clickCard(x,y);
        if(i<0||taken.has(i)||(p?.drag&&y<153))return;
        taken.set(i,t);clear();
        for(let j=0;j<7;j++)note(104+37*(j%2),j*.073,.09,.18,'sawtooth',53);
      },
      submit(){
        if(sent>=0)return;
        if(taken.size!==2||!taken.has(0)||!taken.has(3))return err(
          [...taken.keys()].some(i=>i===1||i===2)?
            en('A missing letter triggered a mailroom audit.','یه نامه کم اومد. حالا دارن کل دبیرخونه رو می‌گردن.'):
            en('Omar waved his invitation at the door.','عمر دم در دعوت‌نامه‌ش رو تکون داد.'));
        sent=Math.max(...taken.values())+duration;
        if(t>=sent)advance();
      },
      draw(c){
        cardTable(c,sky);
        rect(c,10,161,540,111,'#b44a30',ink,3);
        rect(c,11,168,538,8,'#f78756',ink,2);
        rect(c,24,188,512,78,dark,ink,3);
        for(let i=0;i<4;i++){
          const x=xs[i],gone=taken.has(i),p=gone?lim((t-taken.get(i))/duration,0,1):0;
          if(gone){
            rect(c,x-54,17,108,124,'#162e301c',teal,2);
            word(c,names[i],x,51,91,23,teal);
            mark(c,'#'+meetings[i],x,84,29,teal,82);
            line(c,[x-40,112,x+43,33],scarlet,5);
          }
          if((!pointer?.drag||pointer.index!==i)&&p<1){
            c.save();c.beginPath();c.rect(0,0,560,157);c.clip();
            invitation(c,i,x,78+p*156);c.restore();
          }
          if(gone){
            c.save();c.beginPath();c.rect(26,190,508,73);c.clip();
            for(let j=0;j<10;j++){
              const ix=x-49+j*10,wiggle=reduce?0:Math.sin(j*6.84+t*16)*(1-p)*9;
              const y=182+Math.min(1,p*1.3)*(49+(j*13+i*7)%33);
              poly(c,[ix,188,ix+8,188,ix+8+wiggle,y,ix+wiggle,y+3],j%3?paper:pale,ink,1);
              if(y>218)line(c,[ix+2,211,ix+6,211],j%2?scarlet:ink,3);
            }
            c.restore();
          }
        }
        rect(c,10,146,540,18,ink);
        for(let j=0;j<41;j++){
          const x=16+j*13;
          poly(c,[x,162,x+6.5,151,x+12,162],pale,ink,1.5);
        }
        for(const x of [24,536])screw(c,x,177);
        if(pointer?.drag&&pointer.index>=0)invitation(c,pointer.index,lim(pointer.x,64,496),lim(pointer.y,68,209));
        if(sent>=0&&t>=sent){sent=-1;advance()}
      }
    };
  }

  function openMachine(id){
    pointer=null;machine=({switch:exchange,clock:timeClock,expense,shred})[id]();
    panel('machine',machine.title,machine.sub);
    btn('machineDone',machine.label,()=>machine.submit());
    btn('machineReset',en('Reset','از نو'),()=>openMachine(id),false);
  }
  function machineArt(c){
    c.save();c.beginPath();c.rect(0,0,560,282);c.clip();
    machine.draw(c);c.restore();
  }
  function machineDown(x,y){
    pointer={startX:x,startY:y,x,y,drag:false,index:machine.down(x,y)};
  }
  function machineDrag(x,y){
    if(!pointer)return;
    if(Math.hypot(pointer.startX-x,pointer.startY-y)>6)pointer.drag=true;
    pointer.x=x;pointer.y=y;
    if(pointer.drag)machine.drag?.(x,y,pointer);
  }
  function machineTap(x,y){
    const p=pointer;pointer=null;
    machine.tap(x,y,p);
  }
  return {openMachine,machineArt,machineDown,machineDrag,machineTap};
})();

// A drawing table, the attribution board and a very efficient rubber eraser.
const {openStudio,studioArt,studioDown,studioDrag,studioTap}=(()=>{
  const ivory='#fff8df',navy='#194765',blue='#287287',gold='#ffcf65',shadow='#162e305c';
  let current,gesture;
  function bad(text){strike(text)}
  function changed(){sayNote('');note(420,0,.09,.27,'triangle',129)}
  function at(c,x,y,s,fn){
    c.save();c.translate(x,y);c.scale(s,s);fn(c);c.restore();
  }
  function tick(c,x,y,r){
    oval(c,x,y,r,r,teal,ink,2);
    line(c,[x-r*.56,y,x-r*.1,y+r*.45,x+r*.57,y-r*.48],ivory,r*.27);
  }
  function wood(c){
    rect(c,2,2,556,278,'#a75b36',ink,4);
    for(let i=0;i<7;i++){
      const y=32+i*40;
      line(c,[4,y,556,y],'#793f2d',2);
      line(c,[4,y+3,556,y+3],'#c27947',1.8);
      for(let j=0;j<3;j++){
        const x=5+(i*23+j*8)%34;
        line(c,[x,y-6-j*4,x+40-j*6,y-6-j*4],'#84452d',1.4);
      }
    }
  }
  function screw(c,x,y){
    oval(c,x,y,5.5,5.5,'#d1aa67',ink,1.8);
    line(c,[x-3,y+3,x+3,y-3],ink,1.6);
  }

  // The same artwork is used for the reference print, tiles and final document.
  function logo(c){
    oval(c,0,-3,98,98,scarlet,ink,5);
    oval(c,0,-3,89,89,null,gold,3);
    for(let i=0;i<12;i++){
      c.save();c.rotate(i*PI/6);
      line(c,[0,-86,0,-79],cream,3);c.restore();
    }
    c.save();c.rotate(-.35);
    oval(c,0,0,120,41,null,ink,14);oval(c,0,0,120,41,null,gold,7);
    oval(c,104,-20,10,10,ivory,ink,4);c.restore();
    oval(c,0,-4,67,67,gold,ink,5);
    for(const side of [-1,1]){
      oval(c,side*25,-24,7,16,ink);
      oval(c,side*25-1,-30,2.5,4,ivory);
      line(c,[side*40,-41,side*24,-49,side*12,-48],ink,4);
    }
    c.beginPath();c.moveTo(-48,7);c.quadraticCurveTo(0,22,48,-3);
    c.bezierCurveTo(28,58,-26,62,-48,7);fill(c,ivory,ink,5);
    for(const x of [-21,-6,10,25])line(c,[x,13-x*.11,x+1,37-x*x*.014],ink,2);
    shine(c,39,6,21,ivory);shine(c,83,-81,26,gold);shine(c,-85,81,20,ivory);
    shine(c,61,-98,10,ivory);shine(c,-103,-48,13,gold);
  }
  function radio(c){
    line(c,[46,-33,101,-99],ink,8);line(c,[46,-33,101,-99],ivory,3);
    oval(c,101,-99,6,6,scarlet,ink,2);
    line(c,[-42,-34,-42,-67,39,-67,39,-34],ink,14);
    line(c,[-42,-34,-42,-67,39,-67,39,-34],sun,5);
    for(const i of [-1,1])rect(c,i*76-12,76,24,14,ink);
    rect(c,-106,-43,212,125,scarlet,ink,5);
    rect(c,-97,-34,194,106,cream,ink,3);
    oval(c,-40,20,43,43,teal,ink,3);
    for(let n=-4;n<5;n++){
      const w=Math.sqrt(37*37-n*n*64);
      line(c,[-40-w,20+n*8,-40+w,20+n*8],cream,3.5);
    }
    rect(c,12,-19,76,37,ink);
    rect(c,16,-15,68,29,sky);
    for(let j=0;j<11;j++)line(c,[20+j*6,-13,20+j*6,j%2?-6:-1],ink,2);
    line(c,[58,-11,60,11],scarlet,4);
    for(const x of [29,70]){
      oval(c,x,43,15,15,sun,ink,3);
      line(c,[x-7,50,x+6,36],ink,4);
    }
    for(let i=0;i<3;i++)line(c,[-32-i*12,-79,-43-i*13,-94+i*6],gold,5);
  }
  function blueprint(){
    const ivy=person.id==='ivy',art=ivy?logo:radio;
    const turns=[1,3,2,1],changedAt=[-10,-10,-10,-10];
    const centers=[[218,79],[342,79],[218,203],[342,203]];
    // Paint once and use exact quadrants of the same print for a continuous image.
    const print=sheet(496,496),p=print.getContext('2d');
    p.scale(2,2);p.lineJoin='round';p.lineCap='round';
    rect(p,0,0,248,248,blue);
    for(let j=4;j<248;j+=12){
      line(p,[j,0,j,248],'#a1d6c454',1);line(p,[0,j,248,j],'#a1d6c454',1);
    }
    for(const x of [13,235])for(const y of [13,235]){
      line(p,[x-8,y,x+8,y],ivory,2);line(p,[x,y-8,x,y+8],ivory,2);
    }
    at(p,124,124,1,art);
    return {
      title:ivy?en('A little spin','یه چرخش کوچیک'):en('A patent of your own','اختراع خودت'),
      sub:en(who(person.id)+' left me four pieces. If they match the picture on the left, I’ll take the credit.',
        who(person.id)+' پیش‌نویس پاره‌ش رو گذاشت پیشم. چاپخونه فرقش رو با اصل نفهمه، طرح مال منه.'),
      label:en('Make a copy','کپی بگیر'),
      tap(x,y){
        const i=centers.findIndex(([a,b])=>Math.abs(x-a)<=62&&Math.abs(y-b)<=62);
        if(i<0)return;
        turns[i]=(turns[i]+1)%4;changedAt[i]=t;changed();
      },
      submit(){
        if(turns.some(Boolean))return bad(en('The printer called it a bold choice, then asked for the original.','چاپخونه گفت «چه طرح جسورانه‌ای!» بعد اصلشو خواست.'));
        advance();
      },
      draw(c){
        rect(c,2,2,556,278,navy,ink,4);
        for(let x=8;x<558;x+=18)line(c,[x,4,x,278],'#7ab2c037',1);
        for(let y=8;y<280;y+=18)line(c,[4,y,556,y],'#7ab2c037',1);
        c.save();c.translate(78,143);c.rotate(-.065);
        rect(c,-60,-85,129,178,ink);rect(c,-64,-90,128,178,ivory,ink,3);
        rect(c,-57,-79,114,112,teal,ink,2);at(c,0,-23,.48,art);
        artWords(c,who(person.id),0,59,25,108,ink);
        oval(c,1,-88,9,9,scarlet,ink,2);oval(c,-2,-91,3,3,ivory);
        c.restore();
        rect(c,151,12,258,258,ink);
        for(let i=0;i<4;i++){
          const [x,y]=centers[i],u=i%2,v=i>>1;
          const left=reduce?0:lim(1-(t-changedAt[i])/.14,0,1);
          c.save();c.translate(x,y);c.rotate((turns[i]-left*left)*PI/2);c.scale(1-left*.15,1-left*.15);
          c.drawImage(print,u*248,v*248,248,248,-62,-62,124,124);
          rect(c,-61,-61,122,122,null,ink,2.1);c.restore();
        }
        rect(c,426,54,116,174,ink);
        rect(c,423,50,116,173,pale,ink,3);
        for(const x of [433,529])for(const y of [61,212])screw(c,x,y);
        artWords(c,en('TAP','لمس'),481,80,23,96,ink);
        oval(c,481,135,39,39,ivory,ink,3);
        c.beginPath();c.arc(481,135,24,.5*PI,2.05*PI);fill(c,null,navy,7);
        poly(c,[491,136,518,133,509,153],navy);
        artWords(c,en('TURN','چرخش'),481,194,22,96,ink);
      }
    };
  }
  function attribution(){
    const ed=person.id==='ed',cx=[143,417];
    let flipped=false,picked=-1;
    function hit(x,y){return x>=12&&x<=548&&y>=165&&y<=270?(x<280?0:1):-1}
    function label(c,i,x,y,over=false){
      const id=(flipped?1-i:i)?'you':person.id;
      c.save();c.translate(x,y);
      if(over)c.rotate(-.07);
      rect(c,-96,-28,199,66,shadow);
      rect(c,-100,-33,200,66,id==='you'?gold:pale,ink,3);
      rect(c,-94,-27,54,54,ivory,ink,2);
      adBust(c,id,-94,-26,53,t,1);
      artWords(c,who(id),29,1,34,118,ink);
      for(const j of [-1,1])line(c,[87,j*20,95,j*20],ink,1.6);
      if(picked===i||over)rect(c,-104,-37,208,74,null,scarlet,4);
      c.restore();
    }
    function card(c,i){
      c.save();c.translate(cx[i],0);
      rect(c,-117,18,245,253,shadow);
      rect(c,-122,12,244,252,ivory,ink,3);
      for(let j=0;j<12;j++)oval(c,-103+j*19,21,2.4,2.4,'#995133');
      rect(c,-111,31,222,42,i?teal:scarlet,ink,2);
      const heading=ed?(i?en('THANKS TO','با تشکر از'):en('INVENTOR','مخترع')):en('RADIOS SOLD','فروش رادیو');
      artWords(c,heading,0,53,24,208,ivory);
      if(ed&&!i){
        rect(c,-109,80,218,84,navy,ink,2);
        for(let j=0;j<4;j++)shine(c,(j%2?1:-1)*(j<2?82:69),j<2?113:142,j<2?12:8,cream);
        at(c,0,124,.39,radio);
      }else if(ed){
        for(let j=0;j<4;j++){
          const w=88-j*9;
          line(c,[-w,89+12*j,w,89+12*j],'#938363',2.3);
        }
        c.save();c.translate(3,138);c.rotate(-.07);
        rect(c,-78,-18,156,36,ivory,scarlet,3);
        artWords(c,en('FOOTNOTE','پاورقی'),0,2,24,142,scarlet);c.restore();
      }else{
        rect(c,-109,80,218,84,i?pale:gold,ink,2);
        mark(c,i?'1':'1,000',0,126,66,ink,179);
        for(const sign of [-1,1])shine(c,sign*96,i?122:104,10,ivory);
      }
      rect(c,-105,181,210,73,ink);rect(c,-97,188,194,59,'#6c5944');
      c.restore();
    }
    return {
      title:ed?en('A minor correction','یه اصلاح جزئی'):en('Salesman of the year','فروشندهٔ سال'),
      sub:ed?en('The inventor gets a bonus. The other guy gets a thank-you. These name tags slide right off.',
        'مخترع پاداش می‌گیره. اون یکی یه تشکر خشک و خالی. خوب شد برچسب‌ها رو نچسبوندن.'):
        en('Frank’s name goes on a plaque. Mine goes on a box. Good thing these name tags slide.',
        'اسم فرانک می‌ره روی لوح تقدیر. اسم من روی کارتن. چه راحت هم کنده می‌شن این برچسب‌ها.'),
      label:en('File it','ثبت کن'),
      down:hit,
      tap(x,y,p){
        const end=hit(x,y),start=p?p.index:end;
        if(start<0)return;
        if(p?.drag){
          if(x<0||x>560||y<0||y>282||start===(x<280?0:1)){picked=-1;return}
        }else if(picked<0||picked===start){
          picked=picked===start?-1:start;changed();return;
        }
        flipped=!flipped;picked=-1;changed();note(723,.08,.14,.18);
      },
      submit(){
        if(!flipped)return bad(en(who(person.id)+' got a bonus. I got to sign the card.',who(person.id)+' پاداش گرفت. منم کارت تبریکش رو امضا کردم.'));
        advance();
      },
      draw(c){
        wood(c);card(c,0);card(c,1);
        const drag=gesture?.drag&&gesture.index>=0;
        for(let i=0;i<2;i++)if(!drag||i!==gesture.index)label(c,i,cx[i],218);
        oval(c,280,216,23,23,teal,ink,3);
        for(const v of [-1,1]){
          const x=280+v*13,y=216-v*6;
          line(c,[280-v*13,y,x,y,x-v*6,y-6*v],cream,3);
          line(c,[x,y,x-v*6,y+6*v],cream,3);
        }
        if(drag)label(c,gesture.index,lim(gesture.x,108,452),lim(gesture.y,44,238),true);
      }
    };
  }
  function erasure(){
    const ivy=person.id==='ivy';
    const inkBits=Array(32).fill(true);
    let eraserX=448,eraserY=190,active=-10;
    function rub(x,y){
      if(x<92||x>466||y<139||y>246)return;
      let count=0;
      for(let i=0;i<32;i++)if(inkBits[i]&&Math.abs(x-125-i*10)<=30){
        inkBits[i]=false;count++;
      }
      eraserX=x;eraserY=lim(y,171,207);active=t;
      if(count){
        sayNote('');
        if(inkBits.filter(Boolean).length<=1)inkBits.fill(false);
        note(197+count*17,0,.045,.095,'sawtooth',63);
      }
    }
    function drag(x,y,p){
      const ax=p.px??p.startX,ay=p.py??p.startY;
      const n=lim(Math.ceil(Math.hypot(x-ax,y-ay)/14),1,60);
      for(let i=0;i<=n;i++)rub(ax+(x-ax)*i/n,ay+(y-ay)*i/n);
      p.px=x;p.py=y;
    }
    function signature(c){
      c.save();c.beginPath();
      for(let i=0;i<32;i++)if(inkBits[i])c.rect(120+i*10,148,10,82);
      c.clip();c.translate(122,193);
      const stroke='#22436a';
      c.beginPath();
      if(ivy){
        c.moveTo(9,10);c.bezierCurveTo(-8,-43,111,-40,75,-20);
        c.bezierCurveTo(63,-16,31,39,8,19);c.bezierCurveTo(88,-1,123,11,99,-7);
        c.bezierCurveTo(107,49,137,-12,149,-7);c.bezierCurveTo(142,6,151,13,174,-7);
        c.bezierCurveTo(183,3,134,51,133,21);c.bezierCurveTo(138,9,203,10,226,-15);
        c.bezierCurveTo(248,-31,212,21,249,10);c.quadraticCurveTo(302,-9,312,-25);
      }else{
        c.moveTo(5,-4);c.bezierCurveTo(8,-42,111,-39,50,0);c.bezierCurveTo(108,-10,77,36,20,18);
        c.bezierCurveTo(51,-34,72,-38,60,-14);c.bezierCurveTo(48,12,46,26,104,-4);
        c.bezierCurveTo(122,-25,134,7,108,11);c.bezierCurveTo(86,11,115,-9,139,-7);
        c.bezierCurveTo(205,-49,99,16,172,9);c.bezierCurveTo(212,5,236,-37,209,-19);
        c.bezierCurveTo(185,-1,192,30,236,6);c.bezierCurveTo(304,-52,308,-27,263,2);
        c.quadraticCurveTo(229,30,310,-8);
      }
      fill(c,null,stroke,5.5);
      c.beginPath();c.moveTo(6,28);c.quadraticCurveTo(232,1,310,17);fill(c,null,stroke,3.3);c.restore();
    }
    function eraser(c,x,y){
      c.save();c.translate(x,y);c.rotate(-.55);
      rect(c,-22,-14,59,39,shadow);rect(c,-28,-22,60,39,'#d56248',ink,2.7);
      rect(c,-28,-22,60,30,'#ff9974',ink,2.6);
      rect(c,-7,-22,25,39,teal,ink,2);rect(c,-7,-22,25,29,gold,ink,2);
      for(let i=0;i<3;i++)line(c,[-3+i*8,-18,-3+i*8,4],ivory,2);
      c.restore();
    }
    return {
      title:ivy?en('Unsigned talent','هنرمند گمنام'):en('Nobody approved this','کی اجازه داده؟'),
      sub:ivy?en('Anyone can claim an unsigned sketch. Ivy has lovely handwriting. Pity.',
        'طرح بی‌صاحب رو هر کی بخواد می‌تونه ثبت کنه. حیف این دست‌خط قشنگ آیوی.'):
        en('The boss signed Maya’s bill. That gets her off the hook. Wait, is that pencil?',
          'تا وقتی معلومه رئیس خرج‌ها رو تأیید کرده، کسی کاری به مایا نداره. با مداد نوشته؟'),
      label:ivy?en('Submit design','ثبت طرح'):en('File the bill','فاکتور رو ثبت کن'),
      drag,
      tap(x,y,p){if(p?.drag)drag(x,y,p);else rub(x,y)},
      submit(){
        if(inkBits.some(Boolean))return bad(en('They recognized the handwriting from one little mark.','از روی همون پیچ‌وتاب آخرش هم دست‌خط رو شناختن.'));
        advance();
      },
      draw(c){
        wood(c);
        rect(c,52,21,474,250,shadow);rect(c,43,13,474,250,ivory,ink,3);
        for(let i=0;i<13;i++)for(const x of [57,503])oval(c,x,31+i*18,3,3,'#aa724a');
        if(ivy){
          rect(c,75,25,410,104,teal,ink,3);
          for(let i=0;i<4;i++)shine(c,[101,198,344,443][i],i%2?95:57,12,cream);
          at(c,148,77,.48,logo);
          artWords(c,en('NEW LOGO','لوگوی جدید'),337,79,38,234,cream);
        }else{
          rect(c,75,25,410,104,pale,ink,2.7);
          rect(c,75,25,410,34,ink);
          artWords(c,en('EXPENSES   /   MAYA','هزینه‌های مایا'),280,42,23,359,cream);
          for(let i=0;i<3;i++){
            const y=72+21*i;
            artWords(c,[en('CEO crown','تاج رئیس'),en('Gold phone','تلفن طلا'),en('Gold toilet','توالت طلا')][i],174,y,19,165);
            line(c,[267,y,377,y],teal,1);
            mark(c,['$35','$60','$95'][i],429,y,19,ink,78);
          }
        }
        rect(c,100,148,360,80,'#ffedc0');
        line(c,[100,229,460,229],scarlet,2.5);
        signature(c);
        for(let j=0;j<32;j++)if(!inkBits[j]){
          const x=123+j*10,y=151+(j*61)%73;
          line(c,[x,y,x+3+(j%4),y+(j%3)-1],j%2?'#d39b83':'#ba876e',2);
        }
        const remaining=inkBits.filter(Boolean).length;
        if(remaining){
          for(let i=0;i<32;i++)if(inkBits[i])rect(c,120+i*10,236,9,5,navy);
          if(gesture||t-active<.25)eraser(c,eraserX,eraserY);
          else eraser(c,474,186);
        }else tick(c,280,186,26);
      }
    };
  }
  function openStudio(id){
    current=({rotate:blueprint,swap:attribution,erase:erasure})[id]();gesture=null;
    panel('studio',current.title,current.sub);
    btn('studioDone',current.label,()=>current.submit());
    btn('studioReset',en('Reset','از نو'),()=>openStudio(id),false);
  }
  function studioArt(c){
    c.save();c.beginPath();c.rect(0,0,560,282);c.clip();current.draw(c);c.restore();
  }
  function studioDown(x,y){
    gesture={x,y,startX:x,startY:y,drag:false,index:current.down?.(x,y)??-1};
  }
  function studioDrag(x,y){
    if(!gesture)return;
    gesture.x=x;gesture.y=y;
    if(Math.hypot(x-gesture.startX,y-gesture.startY)>6)gesture.drag=true;
    if(gesture.drag)current.drag?.(x,y,gesture);
  }
  function studioTap(x,y){
    const p=gesture;gesture=null;current.tap(x,y,p);
  }
  return {openStudio,studioArt,studioDown,studioDrag,studioTap};
})();

// Hands-on jobs at the camera, punch clock, in-tray, test bench and complaint desk.
let trick={},dragOffset=0;
const countOf=()=>person.id==='vera'?11:3;
function openTrick(id){
  const name=who(person.id),first=person.id;
  const task={
    crop:[en('Employee of the month','کارمند نمونه'),
      en('Chess on a break is fine. Chess on company time? That’s a different picture.',
        'شطرنج تو وقت استراحت آزاده. وسط کار چی؟ بستگی داره توی عکس چی ببینن.'),en('Take photo','عکس بگیر')],
    stamp:[en('Perfect attendance','حضور و غیاب'),
      en('I saw an empty reception desk for ten minutes. Funny, I remember it lasting all day.',
        'میز پذیرش ده دقیقه خالی بود. عجیبه، من یادمه از صبح تا شب کسی پشتش نبود.'),en('File card','ثبت کن')],
    pile:[en('A light workload','یه کار سبک'),
      en(name+' is our entire '+(first==='gus'?'cleaning':'repair')+' crew. Five open slots. Which orders on the belt belong to him?',
        'کل تیم '+(first==='gus'?'خدمات':'تعمیرات')+' یعنی همین '+name+'. ولی تو دفتر سفارش‌هاش اندازهٔ یه تیم کامل جا هست.'),en('Assign jobs','ثبت سفارش‌ها')],
    meter:[en('A fair target','یه هدف منصفانه'),
      en('Two shifts, two quotas. The factory marked the impossible ones for me. How thoughtful.',
        'دو تا شیفت. خود کارخونه هم علامت زده کدوم هدف‌ها دست‌نیافتنی‌ان. دستشون درد نکنه.'),en('Stop needle','نگه دار')],
    tick:[en('Whose logo?','لوگو مال کیه؟'),
      en('Ivy drew the logo. Payroll sends the bonus to whichever employee number I enter.',
        'طرح رو آیوی کشیده. حسابداری واسه واریز پاداش فقط یه شمارهٔ پرسنلی می‌خواد.'),en('Submit design','ثبت طرح')],
    tally:[en('On the record','مستند و معتبر'),
      first==='rose'?en('“Hello? Hello? HELLO?” One caller. Good thing the form counts each complaint separately.',
        '«الو؟ الو؟ الووو؟» یه نفر زنگ زد. رو فرم نوشته چند بار صدای اعتراض شنیدم.'):
      en('Five complaints on Monday. Six today. Vera has a file with plenty of room.',
        'شنبه پنج تا شکایت، امروز شیش تا. چه‌قدر تو پروندهٔ ورا جا داریم.'),en('Submit','ثبت گزارش')]
  }[id];
  const digits=shuffle([0,1,2,3,4,5]);
  trick={id,n:0,x:0,stamps:[],goal:digits.slice(0,3),ivy:digits.slice(3),badgeSide:Math.random()<.5?0:1,
    hits:new Set(),shift:Math.random()*.25,zone:id==='meter'?Math.floor(Math.random()*165)+232:0,
    active:Math.floor(Math.random()*3),card:-1};
  panel('trick',task[0],task[1]);
  btn('trickDone',task[2],checkTrick);
  if(id==='tick'||id==='stamp')btn('clearTrick',en('Clear','پاک کن'),()=>{trick.stamps=[];trick.card=-1;sayNote('')},false);
  if(id==='crop')sayNote(en('Slide the frame or tap the picture.','قاب رو بکش یا روی عکس بزن.'));
}
function trickError(s){sayNote(s);note(182,0,.2,.26,'triangle',64)}
function frameGood(){return trick.x>=146&&trick.x<=186}
function chessBreak(c,x,y,s=1){
  c.save();c.translate(x,y);c.scale(s,s);
  rect(c,-87,-3,174,53,'#834526',ink,3);
  for(let j=0;j<8;j++)for(let i=0;i<8;i++)rect(c,-80+20*i,j*6,20,6,(i+j)%2?ink:cream);
  for(const [i,j,white] of [[0,1,1],[3,1,1],[5,3,0],[4,6,1],[2,5,0],[7,6,0],[6,0,0]]){
    const px=-70+20*i,py=3+6*j,fill=white?cream:'#383442';
    poly(c,[px-8,py,px-3,py-9,px+3,py-9,px+8,py],fill,ink,2);
    oval(c,px,py-13,6,6,fill,ink,2);
  }
  c.restore();
}
function saveCrop(x){
  snapImage=sheet(440,440);
  const c=snapImage.getContext('2d');
  c.scale(2,2);
  rect(c,0,0,220,220,'#8ab3a3');
  rect(c,0,175,220,45,'#ae6737',ink,3);
  adBust(c,person.id,161-x,12,203,0,1);
  chessBreak(c,110,174,.83);
}
function needleX(){return 278+207*Math.sin((t-entered)*(reduce?.94:1.32+.042*chapter)+trick.shift)}
function checkTrick(){
  const a=trick;
  switch(a.id){
    case 'crop':
      if(!frameGood())return strike(a.x<146?en('HR read the sign. So did the whole office.','منابع انسانی تابلو رو خوند. بقیهٔ شرکت هم همین‌طور.'):en('“Is that the coffee I made her?” Great. A witness.','«این همون قهوه‌ای نیست که براش ریختم؟» عالی شد. شاهد هم داریم.'));
      saveCrop(a.x);flash();break;
    case 'stamp':
      if(a.card===-1)return trickError(en('Choose a box first.','اول یه خونه انتخاب کن.'));
      if(a.card!==a.active)return strike(en('Another spotless month. HR ordered her a trophy.','بازم یه ماه بدون غیبت. منابع انسانی براش تندیس سفارش داد.'));break;
    case 'pile':
      if(a.n<5)return trickError(en('He might still have time for lunch.','با این وضع شاید هنوز وقت کنه ناهار بخوره.'));break;
    case 'meter':{
      const x=needleX();
      if(x<a.zone||x>a.zone+105)return strike(en('He met his target before lunch. The boss brought cake.','تا ظهر به حد نصاب رسید. رئیس کیک آورد.'));
      if(!a.n){a.n++;a.zone=a.zone>255?105:354;note(660);sayNote(en('The night shift needs a target too.','شیفت شب هم حد نصاب می‌خواد.'));return}
      break;
    }
    case 'tick':
      if(a.stamps.length!==3)return trickError(en('Enter three digits.','سه رقم رو وارد کن.'));
      if(!a.goal.every((i,k)=>a.stamps[k]===i))return strike(a.ivy.every((i,k)=>a.stamps[k]===i)?
        en('Ivy got the bonus. Her dad sent flowers.','پاداش رو ریختن به حساب آیوی. باباش گل فرستاد.'):
        en('Nobody has that number. Now they want to see my badge.','هیچ‌کس این شماره رو نداره. حالا می‌خوان کارت منو ببینن.'));break;
    case 'tally':
      if(a.n!==countOf())return strike(a.n<countOf()?en('Too few complaints for a hearing.','با این تعداد شکایت حتی جلسه هم نمی‌ذارن.'):
        en('That’s more complaints than we have on tape.','این‌همه شکایت توی نوار ضبط نشده.'));break;
  }
  advance();
}
function belt(){
  const u=(t-entered)*(reduce?0:79);
  const list=[];
  for(let i=Math.floor(u/120)-1;i<Math.floor(u/120)+6;i++){
    list.push({i,x:565+i*120-u-480,type:((i+12)%3)});
  }
  return list;
}
function trickDown(x){
  if(trick.id==='crop')dragOffset=x>=trick.x&&x<=trick.x+235?x-trick.x:117;
}
function trickDrag(x){
  if(trick.id==='crop'){
    trick.x=lim(x-dragOffset,0,325);
  }
}
function trickTap(x,y){
  const a=trick;
  switch(a.id){
    case 'crop':trickDrag(x);return;
    case 'stamp':if(y<118||y>261)return;a.card=lim(Math.floor((x-36)/164),0,2);break;
    case 'meter':return checkTrick();
    case 'pile':{
      if(y<113||y>257)return;
      const q=belt().find(p=>Math.abs(p.x-x)<56&&!a.hits.has(p.i));
      if(!q||a.n===5)return;
      if(q.type!==(person.id==='gus'?1:0))return strike(en('Wrong department. The order came back with my name on it.','سفارش مال این بخش نبود. برگشت، این بار به اسم خودم.'));
      a.hits.add(q.i);a.n++;
      if(reduce||a.n===5)entered=t;
      if(reduce)a.hits.clear();
      break;
    }
    case 'tick':{
      if(y<112||y>240)return;
      const k=Math.floor((x-28)/84);if(k<0||k>5)return;
      if(a.stamps.length===3)a.stamps=[];
      if(a.stamps.includes(k))a.stamps=a.stamps.filter(n=>n!==k);else a.stamps.push(k);
      break;
    }
    case 'tally':{
      if(y<157||y>270)return;
      const i=Math.floor((x-34)/123);if(i<0||i>3)return;
      a.n=lim(a.n+[-10,-1,1,10][i],0,99);break;
    }
  }
  sayNote('');clickSfx();
}
function toolIcon(c,type,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);c.rotate(.49);
  if(type===0){
    line(c,[0,-7,0,27],ink,13);line(c,[0,-7,0,27],'#9eb5a6',8);
    poly(c,[-5,-7,-15,-16,-15,-27,-7,-32,-7,-19,5,-16,9,-30,17,-20,14,-9,5,-4],'#9eb5a6',ink,3);
    oval(c,0,27,8,8,pale,ink,3);oval(c,0,27,3,3,ink);
  }else if(type===1){
    rect(c,-4,-37,8,55,'#bf6234',ink,3);
    poly(c,[-14,10,14,10,25,36,-25,36],sun,ink,3);rect(c,-16,10,32,8,scarlet,ink);
    for(let j=-2;j<=2;j++)line(c,[j*6,25,j*8,35],ink,1.5);
  }else{
    c.rotate(-.49);rect(c,-31,-19,62,41,cream,ink,3);line(c,[-31,-19,0,8,31,-19],ink,3);
    oval(c,0,6,7,7,scarlet,ink);
  }
  c.restore();
}
function trickArt(c){
  const a=trick,words=(msg,x,y,size,wide,col=ink)=>artWords(c,msg,x,y,size,wide,col);
  rect(c,1,1,558,280,teal,ink,3);
  pattern(c,5,5,550,272,'#ffd47c32',6,1.4);
  if(a.id==='crop'){
    rect(c,4,4,552,274,'#8ab3a3');
    rect(c,4,201,552,77,'#ae6737',ink,3);
    rect(c,10,56,136,94,scarlet,ink,4);
    words(en('ON','وقت'),78,83,29,112,cream);words(en('BREAK','استراحت'),78,123,31,123,cream);
    adBust(c,person.id,167,36,203,t,1);
    chessBreak(c,269,207);
    oval(c,472,233,64,18,cream,ink,3);
    oval(c,505,186,37,28,cream,ink,4);oval(c,507,186,24,17,teal,ink,2);
    rect(c,422,156,85,71,cream,ink,3);oval(c,465,157,43,11,'#6f3525',ink,3);
    for(let j=0;j<3;j++)line(c,[449+j*16,138,444+j*16,123,452+j*16,112+4*Math.cos(j+t*2)],cream,4);
    const x=a.x;
    for(const p of [[0,0,x,282],[x+235,0,325-x,282],[x,0,235,19],[x,261,235,21]])rect(c,...p,'#0716149e');
    rect(c,x+2,19,231,242,null,cream,4);
    for(const dx of [0,1])for(const dy of [0,1]){
      const X=x+2+231*dx,Y=19+242*dy;
      line(c,[X+(dx?-20:20),Y,X,Y,X,Y+(dy?-20:20)],cream,8);
    }
    return;
  }
  if(a.id==='stamp'){
    rect(c,20,14,520,254,cream,ink,4);
    words(who(person.id),280,53,40,415);
    line(c,[47,86,513,86],ink,2);
    for(let i=0;i<3;i++){
      const x=48+i*164;
      rect(c,x,111,137,127,a.card===i?sun:pale,ink,3);
      const options=en(['ABSENT','HERE','ON BREAK'],['غیبت','حاضر','استراحت']);
      words(options[(i+3-a.active)%3],x+68,139,23,120,ink);
      if(a.card===i){
        c.save();c.translate(x+68,194);c.rotate(-.15);
        oval(c,0,0,32,32,cream,ink,4);line(c,[-15,0,-4,11,19,-15],scarlet,8);c.restore();
      }else rect(c,x+46,167,45,45,cream,ink,3);
    }
    return;
  }
  if(a.id==='pile'){
    rect(c,31,15,498,86,cream,ink,3);
    toolIcon(c,person.id==='gus'?1:0,88,55,.84);words(who(person.id),187,57,31,120);
    for(let i=0;i<5;i++)rect(c,267+i*50,35,39,43,i<a.n?scarlet:'#d8c594',ink,3);
    rect(c,0,122,560,142,ink);
    c.save();c.beginPath();c.rect(2,112,556,157);c.clip();
    for(const q of belt()){
      if(a.hits.has(q.i))continue;
      rect(c,q.x-50,132,101,114,cream,ink,3);rect(c,q.x-41,141,83,12,sun);
      toolIcon(c,q.type,q.x,195,1);
    }
    c.restore();return;
  }
  if(a.id==='meter'){
    rect(c,23,21,514,232,cream,ink,4);
    words(person.id==='frank'?en('SALES TARGET','هدف فروش'):en('REPAIRS PER HOUR','تعمیر در ساعت'),280,58,24,380);
    rect(c,55,94,448,72,pale,ink,3);rect(c,a.zone,94,105,72,scarlet,ink,2);
    for(let i=0;i<44;i++)line(c,[61+i*10,164,61+i*10,i%5===0?139:152],cream,2);
    const x=needleX();
    line(c,[x,81,x,182],ink,8);poly(c,[x,177,x+14,200,x-14,200],sun,ink,3);
    for(let i=0;i<2;i++)oval(c,258+i*44,224,13,13,i<a.n?scarlet:pale,ink,3);
    return;
  }
  if(a.id==='tick'){
    rect(c,12,10,536,262,cream,ink,4);
    for(let i=0;i<2;i++){
      const x=29+258*i,mine=i===a.badgeSide,code=mine?a.goal:a.ivy;
      rect(c,x,22,244,79,ink);
      rect(c,x+4,26,69,71,pale);
      adBust(c,mine?'you':'ivy',x+5,27,67,t,i?-1:1);
      words(who(mine?'you':'ivy'),x+157,44,22,145,sun);
      mark(c,code.map(n=>n+1).join(''),x+157,77,36,cream,134);
    }
    for(let i=0;i<6;i++){
      const x=33+i*84,n=a.stamps.indexOf(i);
      rect(c,x,119,73,116,n<0?pale:sun,ink,3);
      words(String(i+1),x+37,153,32,65);
      oval(c,x+37,201,20,20,n<0?cream:ink,ink,2);if(n>=0)words(String(n+1),x+37,201,21,32,cream);
    }
    return;
  }
  rect(c,14,15,532,252,'#c4894a',ink,4);rect(c,24,25,512,231,'#98352a',ink,3);
  words(en('COMPLAINTS','شکایت‌ها'),139,93,25,174,cream);
  for(let i=0;i<2;i++){
    const x=267+i*108;rect(c,x,38,98,105,ink,cream,2);
    words(String(a.n).padStart(2,'0')[i],x+49,95,82,92,cream);
    line(c,[x,94,x+98,94],'#77624f',2);
  }
  for(let i=0;i<4;i++){
    const x=46+i*123;rect(c,x,179,102,62,ink);rect(c,x,170,102,63,i>1?sun:cream,ink,3);
    mark(c,['−10','−1','+1','+10'][i],x+51,202,31,91);
  }
}

// Nine small office machines. All gestures use the 560 × 282 artboard.
let incident;
const {incidentIds,openIncident,incidentArt,incidentDown,incidentMove,incidentUp}=(()=>{
  const paper='#fff7dc',gold='#ffcd60',navy='#194557',rust='#a04327',rose='#ee9472';
  const clock=()=>reduce?0:t-entered;
  const inside=(x,y,cx,cy,w,h)=>Math.abs(x-cx)<=w/2&&Math.abs(y-cy)<=h/2;
  const rnd=n=>Math.floor(Math.random()*n);
  function change(hz=480){
    sayNote('');note(hz,0,.095,.26,'triangle',hz*.49);
  }
  function card(c,x,y,w,h,col=paper,edge=ink){
    rect(c,x+3,y+4,w,h,'#162e3080');rect(c,x,y,w,h,col,edge,3);
  }
  function word(c,msg,x,y,size,max,color=ink){artWords(c,msg,x,y,size,max,color)}
  function tick(c,x,y,r,check=true){
    oval(c,x,y,r,r,check?teal:scarlet,ink,2);
    if(check)line(c,[x-r*.56,y,x-r*.14,y+r*.44,x+r*.6,y-r*.4],paper,r*.3);
    else for(const j of [-1,1])line(c,[x-r*.45,y-j*r*.45,x+r*.45,y+j*r*.45],paper,r*.3);
  }
  function speaker(c,x,y,r){
    oval(c,x,y,r,r,ink,ink,2);
    for(let j=-3;j<4;j++){
      const w=r*Math.sqrt(1-j*j/16)*.89;
      line(c,[x-w,y+r*j/4,x+w,y+r*j/4],gold,r*.12);
    }
  }
  function button(c,x,y,w,h,words,hot=false){
    card(c,x-w*.5,y-h*.5,w,h,hot?scarlet:cream);
    word(c,words,x,y+1,25,w-12,hot?paper:ink);
  }
  function backdrop(c,color){
    rect(c,1,1,558,280,color,ink,3);
    pattern(c,6,6,548,270,'#302a271f',6,1.5);
  }
  function cc(){
    // Use only people still on payroll. Even in the last case there are three witnesses.
    const guests=shuffle(roster.filter(p=>p.id!=='omar'&&progress[p.id]!==3).map(p=>p.id));
    const list=shuffle(['omar',...guests.concat('boss','hr','director').slice(0,3)]),off=new Set();
    const guestName=id=>id==='hr'?en('HR','منابع انسانی'):id==='director'?en('Director','مدیر هنری'):who(id);
    return {
      title:en('Reply almost all','ارسال به تقریباً همه'),
      help:en('Omar never misses a meeting. HR needs three witnesses. Who stays on the invite list?',
        'عمر یه جلسه‌م غیبت نکرده. واسه اینکه منابع انسانی باور کنه این یکی رو پیچونده، سه تا شاهد لازم دارم.'),
      label:en('Send invite','بفرست'),omar:list.indexOf('omar'),
      up(x,y){
        const i=list.findIndex((_,k)=>inside(x,y,82+132*k,160,129,181));
        if(i<0)return;
        if(off.has(i))off.delete(i);else off.add(i);
        change(off.has(i)?295:570);
      },
      submit(){
        if(!off.size)return sayNote(en('Four invites. Four people on time. What a disaster.','چهار تا دعوت‌نامه، چهار نفر سر وقت. فاجعه‌ست.'));
        if(!off.has(this.omar))return strike(en('Omar was the first to RSVP. He even brought donuts.','عمر زودتر از همه جواب داد. شیرینی هم آورد.'));
        if(off.size!==1)return strike(en('With that many empty chairs, HR checked who sent the email.','این‌همه صندلی خالی دیدن، رفتن ببینن کی ایمیل زده.'));
        advance();
      },
      draw(c){
        backdrop(c,navy);
        card(c,11,10,536,257,cream);
        for(let j=0;j<16;j++){
          const x=17+j*32;
          poly(c,[x,260,x+12,250,x+31,250,x+19,260],j%2?navy:scarlet);
        }
        toolIcon(c,2,48,39,.74);
        word(c,en('MEETING  #8','جلسهٔ شمارهٔ ۸'),240,40,29,302);
        word(c,en('CC','رونوشت'),471,41,23,115,scarlet);
        line(c,[22,65,537,65],ink,2);
        list.forEach((id,i)=>{
          const x=82+132*i,dropped=off.has(i);
          card(c,x-56,81,112,151,dropped?rose:paper);
          rect(c,x-49,88,98,95,dropped?'#dbab89':pale,ink,1);
          adBust(c,id,x-46,90,92,t,i<2?1:-1);
          word(c,guestName(id),x,208,27,99);
          if(dropped){
            line(c,[x-51,178,x+51,89],scarlet,8);
            line(c,[x-50,214,x+50,201],scarlet,5);
          }
          tick(c,x+39,102,15,!dropped);
        });
      }
    };
  }
  function late(){
    const copies=new Set(),src=rnd(5);
    function inkDay(x,y){
      const i=Math.round((x-72)/104);
      if(i<0||i>4||y<58||y>250||i===src||copies.has(i))return;
      copies.add(i);change(370+62*copies.size);
    }
    return {
      title:en('A perfect record','سابقهٔ درخشان'),
      help:en('June was late once. The boss asked if it was all week. Good thing I can stamp the days myself.',
        'جون یه بار دیر اومد. رئیس گفت «مگه هر روز دیر میاد؟» یه برگهٔ تأخیر دارم و یه بسته کاغذ کاربن…'),
      label:en('File week','ثبت هفته'),late:src,
      down:inkDay,move:inkDay,up:inkDay,
      submit(){
        if(copies.size<4)return sayNote(en('Payroll found a day she beat the boss to work.','حسابداری یه روز پیدا کرد که جون زودتر از رئیس اومده.'));
        advance();
      },
      draw(c){
        backdrop(c,'#aa643d');
        card(c,11,10,536,258,cream);
        rect(c,13,12,532,48,ink);
        word(c,en('JUNE  /  TIME CARD','کارت ورود جون'),199,37,27,328,paper);
        word(c,en('LATE','تأخیر')+'  '+(1+copies.size)+'/5',450,37,23,175,gold);
        const days=en(['MON','TUE','WED','THU','FRI'],['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه']);
        for(let i=0;i<5;i++){
          const x=72+i*104,isCopy=copies.has(i),red=i===src||isCopy;
          rect(c,x-48,67,96,184,i===src?'#ffe098':paper,ink,2);
          word(c,days[i],x,93,22,89);
          oval(c,x,146,34,34,cream,ink,3);
          for(let j=0;j<12;j++){
            const a=PI*j/6;
            oval(c,x+28*Math.sin(a),146-28*Math.cos(a),1.75,1.75,ink);
          }
          line(c,[x-(red?14:19),146-(red?14:0),x,146,x,146+(red?22:-22)],red?scarlet:ink,4);
          oval(c,x,146,4,4,ink);
          c.save();c.translate(x,211);c.rotate(isCopy?-.075:0);
          rect(c,-43,-20,86,40,red?scarlet:teal,ink,2);
          mark(c,red?'10:30':'9:00',0,2,28,cream,77);
          c.restore();
        }
      }
    };
  }
  function tags(){
    const sent=new Set();
    return {
      title:en('Just following up','فقط خواستم پیگیری کنم'),
      help:en('Vera sent all three reports. HR only sees the team chat. A few reminders might tell a different story.',
        'ورا همه رو فرستاده. منابع انسانی فقط گروه شرکت رو می‌بینه. کاش می‌دیدن واسه هر گزارش چقدر دنبالش می‌دوم.'),
      label:en('Post reminders','پیگیری کن'),team:false,
      up(x,y){
        if(y<75){this.team=x>=280;change();return}
        const i=Math.round((y-103)/66);
        if(x<369||i<0||i>2)return;
        if(sent.has(i))sent.delete(i);else sent.add(i);
        change(450+sent.size*85);
      },
      submit(){
        if(sent.size<3)return sayNote(en('The boss asked about the rest of the reports.','مدیر پرسید «بقیهٔ گزارش‌ها چی؟»'));
        if(!this.team)return strike(en('Only Vera saw that. She sent back all three time stamps.','خصوصی فرستادی. ورا هر سه رسید رو برات فرستاد.'));
        advance();
      },
      draw(c){
        backdrop(c,navy);
        button(c,145,42,246,49,en('Private chat','پیام خصوصی'),!this.team);
        button(c,415,42,246,49,en('Team chat','گروه شرکت'),this.team);
        const files=en(['Payroll','Overtime','Leave'],['حقوق','اضافه‌کاری','مرخصی']);
        files.forEach((name,i)=>{
          const cy=103+i*66,on=sent.has(i);
          rect(c,20,cy-27,354,56,paper,ink,2);
          adBust(c,'vera',27,cy-24,49,t);
          word(c,name,157,cy+2,25,146);
          tick(c,250,cy,14);
          word(c,en('SENT','ارسال شد'),316,cy+2,20,97,teal);
          button(c,461,cy,153,54,on?en('@ Vera','ورا @'):en('+ Tag','تگ کن'),on);
        });
      }
    };
  }
  function rumor(){
    const spins=[
      en('We should fix the system.','بهتره سیستم رو درست کنیم.'),
      en('The system is broken.','این سیستم خرابه.'),
      en('She wants to bring it down!','می‌خواد سیستم رو به هم بریزه!')
    ];
    const knobs=[[248,140],[360,90],[472,140]];
    return {
      title:en('The office grapevine','از خودم شنیدم'),
      help:en('Vera told me in confidence. HR rewards good ideas and fires troublemakers. How did she put it again?',
        'ورا اینو درِ گوشی گفت. اینجا به پیشنهاد خوب جایزه می‌دن، دردسرسازها رو اخراج می‌کنن. چی گفت دقیقاً؟'),
      label:en('Pass it on','پخش کن'),spin:0,
      move(x,y){
        if(x<178||y>209)return;
        const i=x<310?0:x<410?1:2;
        if(i===this.spin)return;
        this.spin=i;change(350+i*160);
      },
      up(x,y){this.move(x,y)},
      submit(){
        if(this.spin===0)return strike(en('They took her suggestion. You made her look good.','پیشنهادش رو قبول کردن. واسه‌ش پله شدی.'));
        if(this.spin===1)return strike(en('They checked. The system really is broken. Now you’re on the repair team.','چک کردن. سیستم واقعاً خرابه. اسمت رفت تو لیست تیم تعمیرات.'));
        advance();
      },
      draw(c){
        backdrop(c,'#b76b43');
        rect(c,16,12,529,250,navy,ink,4);
        oval(c,103,106,76,76,gold,ink,4);
        adBust(c,'vera',39,44,129,t);
        for(let i=0;i<3;i++)line(c,[169+i*9,77-i*5,175+i*12,89-i*4],gold,4);
        word(c,en('GOSSIP','شایعه'),359,39,26,288,paper);
        const p=knobs[this.spin];
        c.beginPath();c.arc(360,193,110,PI*1.14,PI*1.86);c.strokeStyle=cream;c.lineWidth=18;c.stroke();
        knobs.forEach(([x,y],i)=>{
          oval(c,x,y,25,25,[pale,sun,scarlet][i],ink,3);
          mark(c,['−','+','!'][i],x,y+1,34,i<2?ink:paper);
        });
        const d=Math.hypot(p[0]-360,p[1]-192);
        line(c,[360,192,p[0]+(360-p[0])*30/d,p[1]+(192-p[1])*30/d],ink,13);
        line(c,[360,192,p[0]+(360-p[0])*30/d,p[1]+(192-p[1])*30/d],gold,7);
        oval(c,360,191,31,31,rust,ink,4);oval(c,360,191,19,19,gold,ink,2);
        card(c,25,211,509,53,cream);
        word(c,spins[this.spin],279,239,26,487,this.spin===2?scarlet:ink);
      }
    };
  }
  function coffeeBreak(){
    const lift=()=>reduce?1:lim(.45-1.35*Math.cos(clock()*2.15),0,1);
    return {
      title:en('Coffee break','زنگ تفریح'),
      help:en('Gus just wants one sip in peace. I’ve got a service bell and a terrible sense of timing.',
        'گاس سه بار اون قهوه رو گرم کرده. اگه درست موقع اولین قلپ یه مشتری دیگه سر برسه، دیگه می‌ترکه.'),
      upNow:()=>lift()>.91,
      up(x,y){
        if(!inside(x,y,424,188,218,161))return;
        note(1230,0,.51,.33,'sine',1220);note(1880,.01,.39,.11);
        if(!this.upNow())return strike(en('He was still on duty. He smiled and got a tip.','فنجون رو گذاشت، لبخند زد، انعام هم گرفت.'));
        advance();
      },
      draw(c){
        backdrop(c,pale);
        const k=lift(),go=this.upNow();
        rect(c,3,207,554,72,'#ad6137',ink,3);
        oval(c,141,133,111,111,gold,ink,3);
        adBust(c,'gus',33,21,217,t);
        oval(c,217,245,70,12,cream,ink,3);
        c.save();c.translate(216-39*k,201-79*k);c.rotate(-k*.18);
        oval(c,44,12,23,23,cream,ink,4);oval(c,46,11,10,11,rust,ink,2);
        rect(c,-45,-18,90,72,cream,ink,4);
        oval(c,0,-18,45,11,'#633425',ink,3);
        rect(c,-43,7,86,13,scarlet);
        c.restore();
        rect(c,322,22,202,70,ink,ink,3);
        oval(c,359,56,22,22,go?scarlet:'#546863',paper,3);
        word(c,go?en('ON BREAK','استراحت'):en('ON DUTY','سر کار'),452,58,24,127,paper);
        if(go)for(const side of [-1,1]){
          line(c,[425+side*60,112,425+side*75,93],scarlet,5);
          line(c,[425+side*81,137,425+side*104,123],scarlet,5);
        }
        rect(c,416,120,15,31,ink);
        oval(c,424,115,26,10,scarlet,ink,3);
        c.beginPath();c.arc(424,221,82,PI,PI*2);fill(c,gold,ink,4);
        oval(c,424,219,86,13,gold,ink,3);
        rect(c,329,224,190,24,rust,ink,4);
        shine(c,385,174,22,paper);
      }
    };
  }
  function focus(){
    const positions=shuffle([0,1,rnd(2)]);
    const questions=en(['Busy?','What time is it?','Still busy?'],['سرت شلوغه؟','ساعت چنده؟','هنوز سرت شلوغه؟']);
    const useful=en(['Need a hand?','Want the manual?','Need batteries?'],['کمک می‌خوای؟','دفترچه‌ش رو بدم؟','باتری می‌خوای؟']);
    return {
      title:en('One quick question','فقط یه سؤال کوچیک'),
      help:en('Hank needs five quiet minutes to fix this radio. The best questions use up time and solve nothing.',
        'هنک پنج دقیقه سکوت می‌خواد که این رادیو رو درست کنه. یه سؤال خوب وقت می‌گیره و به هیچ دردی نمی‌خوره.'),
      label:en('Report delay','از تأخیرش بگو'),n:0,
      bubble(helpful=false){
        const row=positions[Math.min(2,this.n)]^Number(helpful);
        return [402+4*Math.sin(clock()*4),54+174*row+3*Math.cos(clock()*5)];
      },
      up(x,y){
        if(this.n===3)return;
        const [cx,cy]=this.bubble();
        if(!inside(x,y,cx,cy,275,93)){
          const [a,b]=this.bubble(true);
          if(!inside(x,y,a,b,275,93))return;
          this.n=0;
          note(223);
          return sayNote(en('“Thanks! That saved me five minutes.” Oh, good. Back to square one.',
            '«دمت گرم، پنج دقیقه جلو افتادم!» خب، زحمتام به باد رفت.'));
        }
        this.n++;change(420+150*this.n);note(300,.095,.12);
        if(this.n===3)sayNote(en('Now he’s behind. How unprofessional.','حالا از کارش عقب افتاد. چقدر بی‌مسئولیت!'));
      },
      submit(){
        if(this.n!==3)return sayNote(en('At this rate he’ll finish early.','با این وضع زودتر از موعد تمومش می‌کنه.'));
        advance();
      },
      draw(c){
        backdrop(c,'#db9e4c');
        adBust(c,'hank',32,64,207,t);
        rect(c,1,230,558,51,'#a55c31',ink,4);
        radio(c,203,191,.77,0);
        toolIcon(c,0,100,218,1.21);
        for(let i=0;i<3;i++){
          const x=330+72*i;oval(c,x,141,23,23,i<this.n?scarlet:cream,ink,3);
          mark(c,'?',x,142,32,i<this.n?paper:ink);
        }
        if(this.n===3){
          for(const x of [56,137,207])shine(c,x,45,27,scarlet);
          return;
        }
        for(const helpful of [false,true]){
          const [x,y]=this.bubble(helpful),dir=y<141?1:-1;
          poly(c,[x-66,y+dir*25,x-135,y+dir*51,x-37,y+dir*29],ink);
          oval(c,x+2,y+3,131,43,ink);
          oval(c,x,y,131,43,paper,ink,4);
          word(c,(helpful?useful:questions)[this.n],x,y,29,222);
        }
      }
    };
  }
  function reject(){
    const bad=rnd(8);
    function inspect(x,y){
      if(x<0||x>560||y<0||y>282)return;
      const row=y<109?0:y>173?1:-1;
      if(row===-1)return;
      const i=lim(Math.round((x-88)/128),0,3)+row*4;
      if(incident.selected!==i){incident.selected=i;change()}
    }
    return {
      title:en('Quality control','کنترل کیفیت'),
      help:en('The radio sounds perfect. The director likes every screw lined up. Which one can I circle?',
        'صدای رادیو حرف نداره. مدیر هم عاشق اینه که همه‌چی صاف و مرتب باشه. یه ایراد کوچولو که حتماً داره.'),
      label:en('Reject repair','کارش رو رد کن'),bad,selected:-1,
      down:inspect,move:inspect,up:inspect,
      submit(){
        if(this.selected<0)return sayNote(en('Not a single mark on the inspection report?','یه مورد هم تو برگهٔ بازرسی علامت نزدی؟'));
        if(this.selected!==bad)return strike(en('That one’s straight. The director offered me an eye exam.','این یکی صافه. حتی رئیس هم فهمید.'));
        advance();
      },
      draw(c){
        backdrop(c,'#8a512e');
        card(c,17,13,526,252,'#d8bb83');
        rect(c,34,97,490,87,navy,ink,3);
        for(let i=0;i<8;i++){
          const x=88+128*(i%4),y=i<4?55:226;
          oval(c,x+2,y+2,29,29,rust);oval(c,x,y,28,28,pale,ink,4);
          oval(c,x-9,y-14,8,4,cream);
          const k=bad===i?13:0;
          line(c,[x-18,y+k,x+18,y-k],ink,7);
          if(i===this.selected){
            oval(c,x,y,44,37,null,scarlet,7);oval(c,x+3,y-2,47,35,null,scarlet,3);
          }
        }
        speaker(c,88,141,35);
        for(let i=0;i<16;i++){
          const h=4+21*Math.abs(Math.sin(clock()*6+i*.8));
          line(c,[139+i*9,141-h,139+i*9,141+h],gold,5);
        }
        tick(c,318,140,20);
        word(c,en('PASSED','تأیید شد'),420,142,29,145,cream);
      }
    };
  }
  // The same radio prop shows up at Hank's bench, in the catalog and on stage.
  function radio(c,x,y,size,variant,archived=false){
    c.save();c.translate(x,y);c.scale(size,size);
    const color=archived?'#875732':[scarlet,teal,navy][variant],cx=variant===1?32:-32;
    line(c,[-33,-18,-33,-46,33,-46,33,-18],ink,10);
    line(c,[-33,-18,-33,-46,33,-46,33,-18],gold,4);
    rect(c,-70,-30,140,81,color,ink,4);
    rect(c,-62,-23,124,66,cream,ink,3);
    speaker(c,cx,10,26);
    rect(c,-cx-24,-13,48,17,sky,ink,3);
    line(c,[-cx+5,-12,-cx+5,3],scarlet,3);
    const knobs=variant===2?1:2;
    for(let i=0;i<knobs;i++)oval(c,-cx+(knobs===1?0:i*26-13),23,knobs===1?14:9,knobs===1?14:9,color,ink,3);
    c.restore();
  }
  function dupe(){
    const models=shuffle([0,1,2]),real=rnd(3),match=models.indexOf(real);
    return {
      title:en('Seen it before','این که تکراریه'),
      help:en('Ed swears he invented it. The director remembers an old ad. Different color, same little details.',
        'اِد قسم می‌خوره اختراع خودشه. مدیر می‌گه تو یه آگهی قدیمی دیده. رنگش فرق داشته، جزئیاتش مو نمی‌زده.'),
      label:en('Show the director','نشون مدیر بده'),match,selected:-1,
      up(x,y){
        if(y<115)return;
        this.selected=lim(Math.round((x-97)/183),0,2);change();
      },
      submit(){
        if(this.selected<0)return sayNote(en('The director wants a page from the old catalog.','مدیر یه صفحه از کاتالوگ قدیمی می‌خواد.'));
        if(this.selected!==match)return strike(en('Different model. Ed got a round of applause.','این یه مدل دیگه‌ست. همه برای اِد دست زدن.'));
        advance();
      },
      draw(c){
        backdrop(c,teal);
        card(c,13,10,530,99,cream);
        radio(c,278,59,.91,real);
        word(c,en('ED’S','طرح اِد'),104,61,29,142);
        word(c,en('NEW!','جدید!'),451,61,29,143,scarlet);
        models.forEach((m,i)=>{
          const x=97+183*i,sel=this.selected===i;
          card(c,x-82,125,164,139,sel?gold:paper,sel?scarlet:ink);
          word(c,String(1931+i*6),x,149,23,100);
          radio(c,x,208,.94,m,true);
          if(sel)tick(c,x+57,150,15);
        });
      }
    };
  }
  function credit(){
    return {
      title:en('Thanks for the support','خیلی ممنون از حمایتت'),
      help:en('Ed said to take over if he went quiet. I control his mic and the spotlight.',
        'اِد گفت اگه صدام درنیومد تو ارائه بده. آخرش یه چهره و یه صدا تو ذهن مدیر می‌مونه.'),
      label:en('Go live','پخش کن'),off:false,mine:false,
      up(x,y){
        if(x<185){this.off=!this.off;change(this.off?203:376);return}
        if(y<56||y>266)return;
        this.mine=x>362;change();
      },
      submit(){
        if(!this.off&&!this.mine)return sayNote(en('Standing ovation for Ed. I get to stack the chairs.','همه واسه اِد بلند شدن دست زدن. صندلی‌هاشون رو من باید جمع کنم.'));
        if(!this.off)return strike(en('The room heard Ed call you a thief. Loud and clear.','کل سالن شنید اِد بهت گفت دزد. چه صدای شفافی!'));
        if(!this.mine)return sayNote(en('A silent film starring Ed. Nobody even knows I’m here.','فیلم صامت با بازی اِد. کسی اصلاً نمی‌دونه من اینجام.'));
        advance();
      },
      draw(c){
        backdrop(c,navy);
        card(c,13,15,163,250,cream);
        word(c,en('ED’S MIC','میکروفن اِد'),94,45,23,144);
        oval(c,94,131,55,55,this.off?scarlet:teal,ink,4);
        rect(c,81,94,26,53,cream,ink,4);
        for(let j=0;j<4;j++)line(c,[82,102+j*9,96,102+j*9],ink,3);
        line(c,[69,120,69,143,82,155,106,155,118,143,118,120],paper,5);
        line(c,[94,156,94,169],paper,5);
        if(this.off){line(c,[56,172,131,90],ink,10);line(c,[56,172,131,90],gold,5)}
        word(c,this.off?en('OFF','قطع'):en('ON','وصل'),94,226,28,134,this.off?scarlet:teal);
        rect(c,192,15,351,250,'#953125',ink,3);
        for(let x=202;x<541;x+=24)rect(c,x,17,10,245,'#6e271e');
        const x=this.mine?453:281;
        poly(c,[349,15,380,15,x+96,258,x-96,258],'#ffdf87c9');
        rect(c,197,16,341,42,ink);
        word(c,en('PRESENTER','ارائه‌دهنده'),365,39,24,280,paper);
        ['ed','you'].forEach((id,i)=>{
          const xx=281+168*i,lit=this.mine===!!i;
          card(c,xx-72,72,144,174,lit?gold:cream);
          adBust(c,id,xx-64,79,128,t,i?-1:1);
          word(c,who(id),xx,224,26,132);
          if(!lit)rect(c,xx-72,72,144,174,'#142b3266');
        });
      }
    };
  }
  const puzzles={cc,late,tags,rumor,break:coffeeBreak,focus,reject,dupe,credit};
  function openIncident(id){
    incident={id,...puzzles[id]()};
    panel('incident',incident.title,incident.help);
    if(incident.submit)btn('incidentDone',incident.label,()=>incident.submit());
  }
  function incidentArt(c){
    c.save();c.beginPath();c.rect(0,0,560,282);c.clip();
    c.lineJoin='round';c.lineCap='round';
    incident.draw(c);c.restore();
  }
  function incidentDown(x,y){incident.down?.(x,y)}
  function incidentMove(x,y){incident.move?.(x,y)}
  function incidentUp(x,y){
    if(x>=0&&x<=560&&y>=0&&y<=282)incident.up?.(x,y);
  }
  return {incidentIds:new Set(Object.keys(puzzles)),openIncident,incidentArt,incidentDown,incidentMove,incidentUp};
})();

const art=$('art'),brush=art.getContext('2d');
let locked=false,cuts=new Set(),stamped=0;
function closeScene(){
  endWatch();scene='';locked=false;stamped=0;stop();
  $('veil').hidden=true;$('panel').scrollTop=0;
  for(const n of ['tools','brief','act','statusBar','homeActions','lens3'])$(n).inert=false;
}
function panel(name,title,sub,hasArt=true){
  if(name!==scene)endWatch();
  stop();locked=false;entered=t;scene=name;$('actions').inert=false;
  if(name==='interview')officeFx('tape');
  else if(['staff','tray','boss'].includes(name))officeFx('drawer');
  $('veil').hidden=false;
  for(const n of ['tools','brief','act','statusBar','homeActions','lens3'])$(n).inert=true;
  $('board').hidden=true;$('warningNote').hidden=true;
  $('panel').dataset.kind=name;$('heading').textContent=title;$('sub').textContent=sub;
  $('art').hidden=!hasArt;$('art').setAttribute('aria-label',title);
  $('note').hidden=true;$('wordButtons').hidden=true;$('actions').replaceChildren();
  $('close').hidden=['win','loss','credits'].includes(name);$('panel').scrollTop=0;
}
function sayNote(words){
  $('note').hidden=!words;$('note').textContent=words;
}
function btn(id,label,action,primary=true){
  const b=document.createElement('button');b.id=id;b.className=primary?'primary':'secondary';
  b.textContent=label;b.onclick=()=>{if(!locked){audio();clickSfx();action()}};
  $('actions').append(b);return b;
}
function renderPanel(){if(art.hidden)return;
  brush.setTransform(2,0,0,2,0,0);brush.clearRect(0,0,560,282);
  brush.save();brush.lineJoin='round';brush.lineCap='round';
  ({scheme:schemeArt,tour:tourArt,map:mapArt,tape:interview3,rejected:interview3,dismissed:dismissalArt,interview:interview3,incident:incidentArt,duty:dutyArt,rules:warningArt,loss:c=>warningArt(c,true),machine:machineArt,studio:studioArt,trick:trickArt,credits:endArt,photo:photoArt,quote:quoteArt,boss:bossArt,win:winArt})[scene]?.(brush);
  brush.restore();
}
// Photo booth. The face on screen and the shutter use the same clock.
function isGrinning(){
  const cycle=(t-entered)%4.2;
  return cycle<2.35;
}
function flash(){
  if(!reduce)$('flash').animate([{opacity:.78},{opacity:0}],{duration:215});
}
function openPhoto(){
  panel('photo',en('Smile, Ben!','لبخند بزن، بِن!'),
    en('“A happy face is a condition of employment.” You get one frame for the boss.','«لبخند از شرایط استخدامه.» رئیس فقط یه عکس می‌بینه.'));
  btn('snap',en('Take photo','عکس بگیر'),snap);
}
function snap(){
  if(scene!=='photo'||locked)return;
  const smiling=isGrinning();
  flash();officeFx('shutter');
  if(smiling){
    strike(en('Ben’s smiling. HR wants to know why you’re taking pictures.','بِن که داره می‌خنده. منابع انسانی می‌خواد بدونه تو چرا داری عکس می‌گیری.'));
    return;
  }
  snapImage=sheet(440,440);
  const c=snapImage.getContext('2d');
  rect(c,0,0,440,440,pale);rays(c,230,242,400,20,'#e1dfad');
  adBust(c,'ben',0,0,440,t,1,false);
  advance();
}
function photoArt(c){
  const yes=isGrinning();
  rect(c,1,1,558,280,ink);rect(c,6,6,548,270,'#446e60');
  c.save();c.beginPath();c.rect(17,14,526,254);c.clip();
  rect(c,14,11,532,260,'#f2b340');
  rays(c,286,171,420,24,'#ffe598',-.03);
  pattern(c,18,20,526,251,'#942e2220',5,1.2);
  const k=yes?0:13;
  for(const [x,y,s] of [[96,84,27],[126,58,12],[433,150,25],[455,110,13],[86,190,20],[451,52,23]]){
    shine(c,x,y,s,yes?cream:'#bb6934');
  }
  adBust(c,'ben',141,16+k,278,t,1,yes);
  if(!yes){
    for(let i=0;i<2;i++){
      const x=376+i*10,y=139+i*25+((t-entered)%4.2-2.35)*10;
      poly(c,[x,y,x-4,y+11,x,y+14,x+4,y+10],sky,ink,1.8);
    }
  }
  c.restore();
  rect(c,17,14,526,254,null,cream,2);
  for(const x of [39,521])for(const y of [36,246]){
    const p=[x+(x<280?34:-34),y,x,y,x,y+(y<141?34:-34)];
    line(c,p,ink,8);line(c,p,cream,4);
  }
  oval(c,62,58,9,9,scarlet,ink,2);
  for(let i=0;i<4;i++){
    line(c,[167,91+i*9,167+(i%2===0?10:5),91+i*9],ink,2.5);
    line(c,[389,91+i*9,389-(i%2===0?10:5),91+i*9],ink,2.5);
  }
}
function artWords(c,words,x,y,sz,mx,color=ink,weight=930){
  c.save();c.direction=en('ltr','rtl');c.font=weight+' '+sz+'px '+en('Ad','Vazir');
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(words,x,y,mx);c.restore();
}
const strips=[['I hate','از'],['the new software','نرم‌افزار'],['we use at','جدیدِ'],['this company.','این شرکت متنفرم.']];
function openQuote(){
  cuts.clear();
  panel('quote',en('In his own words','از زبون خودش'),
    en('The boss takes criticism of the company personally. Only two strips fit in the printer.','رئیس به شرکتش خیلی تعصب داره. روی برگه فقط دو تیکه از حرف بِن جا می‌شه.'));
  const box=$('wordButtons');box.hidden=false;box.replaceChildren();
  strips.forEach((s,i)=>{
    const b=document.createElement('button');b.textContent=en(...s);b.id='cut'+i;
    b.setAttribute('aria-pressed','false');
    b.onclick=()=>toggleStrip(i);
    box.append(b);
  });
  btn('print',en('Print','چاپ کن'),printQuote);
  btn('undo',en('Undo all','پاک کن'),()=>{cuts.clear();setStrips()},false);
}
function toggleStrip(i){
  audio();note(510,.005,.12,.32,'triangle',92);
  if(cuts.has(i))cuts.delete(i);
  else if(cuts.size===2){sayNote(en('Tap a crossed-out strip to put it back.','روی تیکهٔ خط‌خورده بزن تا برگرده.'));return}
  else cuts.add(i);
  setStrips();
}
function setStrips(){
  strips.forEach((s,i)=>$('cut'+i).setAttribute('aria-pressed',cuts.has(i)));
  sayNote('');
}
function printQuote(){
  if(cuts.size!==2){sayNote(en('Cross out exactly two strips.','باید دو تیکه رو خط بزنی.'));return}
  if(!(cuts.has(1)&&cuts.has(2))){
    strike(en('He still sounds employable. Try a different cut.','با این حرف که نگهش می‌دارن. یه جای دیگه رو خط بزن.'));
    return;
  }
  officeFx('type');
  advance();
}
function quoteArt(c){
  rect(c,1,1,558,280,teal,ink,3);
  pattern(c,3,6,554,272,'#86ac8155',6,1.5);
  rect(c,29,136,502,124,ink);
  rect(c,16,130,528,115,'#9abd9e',ink,4);rect(c,20,134,520,7,cream);
  rect(c,46,82,470,72,ink);rect(c,50,88,462,45,'#335354');
  rect(c,54,92,452,6,'#758675');
  for(const x of [20,514]){
    rect(c,x,95,27,38,scarlet,ink,3);
    for(let i=0;i<4;i++)line(c,[x+5,99+i*8,x+22,99+i*8],ink,2);
  }
  c.save();c.translate(282,114);c.rotate(-.018);
  rect(c,-200,-92,408,196,'#00000055');rect(c,-204,-98,408,196,'#fff8df',ink,3);
  for(let i=-74;i<86;i+=17){
    oval(c,-193,i,3,3,'#867c5a');oval(c,193,i,3,3,'#867c5a');
  }
  artWords(c,en('PRIVATE NOTE  /  BEN','پیام خصوصی بِن'),0,-68,18,302,scarlet);
  line(c,[-172,-51,172,-51],ink,2);
  const first=strips.slice(0,2).filter((s,i)=>!cuts.has(i)).map(s=>en(...s)).join(' ');
  const last=strips.slice(2).filter((s,i)=>!cuts.has(i+2)).map(s=>en(...s)).join(' ');
  if(cuts.size===2)artWords(c,[first,last].filter(Boolean).join(' '),0,15,37,357,ink);
  else {
    artWords(c,first,0,-10,33,341);artWords(c,last,0,38,33,341);
  }
  line(c,[-165,71,165,71],scarlet,2);
  c.restore();
  rect(c,45,198,470,25,'#3b665e',ink,3);
  rect(c,50,201,459,4,'#9db399');
  for(let i=0;i<35;i++)line(c,[65+i*12.5,219,65+i*12.5,i%5?213:208],cream,1.5);
  for(let i=0;i<10;i++)rect(c,67+i*15,233,9,8,ink);
  oval(c,487,236,11,10,scarlet,ink,2);
}
function openBoss(){
  panel('boss',who(departments[floorIndex].manager),
    evidence[person.id]==='scheme'?en('“'+schemeVerdict()+'”','«'+schemeVerdict()+'»'):evidence[person.id]==='tape'?en('“Perfect. A two-second hearing. That’s a new record.”','«عالیه. دو ثانیه دفاعیه! رکورد زدیم.»'):en('“'+tr(person.lines[3])+'”','«'+tr(person.lines[3])+'»'));
  if(inbox.length>=2){
    $('warningNote').hidden=false;
    $('warningNote').textContent=warnings===2?
      en('You’re on your last warning. Stamp now and YOU get fired.','اخطار آخرت رو گرفتی. الان مهر بزنی خودت اخراج می‌شی!'):
      en('Full tray. Stamping now costs one warning.','میزت پره. الان مهر بزنی یه اخطار می‌خوری.');
    btn('workInstead',en('Mark my desk','میزم رو نشون بده'),()=>switchTrack('work'),false);
  }
  btn('stamp',en('Stamp FIRED','مهر اخراج رو بزن'),doStamp);
  btn('later',en('Walk away','فعلاً بی‌خیال'),closeScene,false);
}
function doStamp(){
  if(scene!=='boss'||locked)return;
  if(inbox.length>=2){
    if(warnings===2){strike(en('You filed another complaint while your own work piled up.','کارای خودت تلنبار شده بود. باز رفتی زیرآب بقیه رو زدی.'));return}
    warnings++;officeFx('alert');
  }
  // Commit both consequences in a single write before the rubber stamp lands.
  progress[person.id]=3;chapter++;inbox.push(person.id);firedOrder.push(person.id);save();
  stamped=t;locked=true;$('close').hidden=true;
  $('actions').inert=true;
  officeFx('stamp');
}
function bossArt(c){
  const dept=departments[floorIndex];
  rect(c,1,1,558,280,['#a55836','#45796d','#5d496e'][floorIndex],ink,3);
  for(let i=1;i<=7;i++){
    const y=i*38;line(c,[2,y,558,y],'#773b28',2);
    line(c,[12+i*16,y-25,55+i*31,y-25],'#c07745',2);
  }
  c.save();c.translate(155,138);c.rotate(-.059);
  rect(c,-122,-117,256,250,'#162e3066');rect(c,-130,-123,263,249,cream,ink,3);
  rect(c,-118,-115,240,26,ink);
  artWords(c,who(person.id),2,-101,16,220,cream);
  if(snapImage)c.drawImage(snapImage,-76,-79,155,155);
  else{rect(c,-76,-79,155,155,pale);adBust(c,person.id,-76,-79,155,t)}
  rect(c,-76,-79,155,155,null,ink,2);
  line(c,[-115,86,117,86],ink,1.5);
  artWords(c,evidence[person.id]==='scheme'?schemeClaim():evidence[person.id]==='tape'?tapeText(3):tr(person.lines[4]),0,104,23,237);
  c.restore();
  c.save();c.translate(421,136);c.rotate(.04);
  rect(c,-106,-110,222,233,'#162e3080');rect(c,-113,-117,222,232,cream,ink,3);
  c.save();c.beginPath();c.rect(-104,-108,204,183);c.clip();
  rect(c,-104,-108,204,183,teal);rays(c,0,0,210,18,'#689577');
  adBust(c,dept.manager,-103,-102,201,t,-1);c.restore();
  rect(c,-104,76,204,31,ink);
  artWords(c,tr(dept.motto),-2,92,19,192,cream);
  c.restore();
  if(stamped){
    const d=(t-stamped);
    const z=reduce?1:1+1.1*Math.max(0,1-d/.16)-.1*Math.exp(-d*3)*Math.sin((d-.16)*37);
    c.save();c.translate(163,132);c.rotate(-.2);c.scale(z,z);
    rect(c,-121,-46,242,92,'#fff1ccdc','#b42418',6);
    rect(c,-113,-38,226,76,null,'#b42418',2);
    artWords(c,en('FIRED','اخراج شد'),0,1,en(72,48),208,'#b42418',1000);
    const rand=rng(17);
    for(let i=0;i<720;i++)rect(c,rand()*242-121,rand()*94-47,rand()*3,rand()*1.9,'#ffe7ac88');
    c.restore();
    if(d>1.22)fire();
  }
}
function fire(){
  $('actions').inert=false;closeScene();step=3;finale=t;
  actor.face=-1;walkout=route(victim,officeExit(floorIndex));
  $('tools').hidden=true;$('brief').hidden=false;updateBrief();
  $('party').hidden=false;
  const R=rng(57);
  for(let i=0;i<(reduce?22:153);i++){
    const x=R()*W;
    stars.push({x,y:-R()*H-25,w:5+7*R(),h:5+10*R(),vy:(.4+R()*.42)*H,vx:R()*100-50,r:R()*6,wave:R()*9,rot:R()*6-3,col:[ink,scarlet,sun,teal,cream][i%5]});
  }
  officeScore.sting(true);
}
function confetti(dt){
  pc.clearRect(0,0,W,H);
  if(t-finale>8){stars=[];$('party').hidden=true;return}
  for(const s of stars){
    s.r+=s.rot*dt;s.y+=s.vy*dt;s.x+=(Math.sin(t*4+s.wave)*80+s.vx)*dt;
    if(s.y>H+32){
      if(t-finale>4.7)continue;
      s.y=-21;s.x=(s.x+W)%W;
    }
    pc.save();pc.translate(s.x,s.y);pc.rotate(s.r);pc.scale(Math.cos(s.wave+t*4),1);
    rect(pc,-s.w/2,-s.h/2,s.w,s.h,s.col,ink,.8);pc.restore();
  }
}
function runFinale(dt){
  if(t-finale>.65&&walkout.length)travel(victim,walkout,dt,202);
  if(!walkout.length&&t-finale>4.65)openWin();
}
function openWin(){
  panel('win',en(who(person.id)+' is fired!',who(person.id)+' اخراج شد!'),tr(person.lines[6]));
  sayNote(chapter===12?lastDutyLine():en('Now yours: ','از حالا با توئه. ')+tr(leftovers[person.id])+'  •  '+deskLabel());
  if(inbox.length===2&&chapter<12){$('warningNote').hidden=false;$('warningNote').textContent=en('Your desk is full. One more firing earns you a warning.','میزت پره. اخراج بعدی یه اخطار داره.')}
  if(chapter===roster.length)btn('finish',en('Finish my shift','شیفتم رو تموم کنم'),startLastShift);
  else btn('next',en('Next coworker','همکار بعدی'),nextCase);
  if(chapter<12&&inbox.length)btn('takeWork',en('Mark my desk','میزم رو نشون بده'),()=>{nextCase();switchTrack('work')},false);
  btn('goHome',en('Home','صفحهٔ شروع'),goHome,false);
}
function startLastShift(){
  if(!inbox.length)return payday();
  closing=true;tracking='work';loadCase(person.id,[actor.u,actor.v,actor.face]);
}
function payday(){
  closing=true;save();
  closeScene();$('tools').hidden=true;$('brief').hidden=true;
  $('statusBar').hidden=true;$('act').hidden=true;
  panel('credits',en('Employee of the month','کارمند نمونهٔ ماه'),en('Twelve jobs. One salary. The boss has a special announcement.','دوازده تا شغل. یه حقوق. رئیس شخصاً می‌خواد ازت تشکر کنه.'));
  btn('bonus',en('Collect my bonus','پاداشم رو بگیرم'),()=>{
    panel('dismissed',en('Congratulations!','تبریک!'),en('“You’ve eliminated every unnecessary position.”','«همهٔ موقعیت‌های شغلی غیرضروری رو حذف کردی.»'));
    $('close').hidden=true;officeScore.sting(false);officeFx('stamp');
    sayNote(en('“Including yours.”','«از جمله شغل خودت.»'));
    resume=null;keep(slot,null);
    btn('again',en('Play again','دوباره بازی کن'),fresh);
    btn('endHome',en('Home','صفحهٔ شروع'),goHome,false);
  });
}
function dismissalArt(c){
  const age=t-entered;
  rect(c,1,1,558,280,'#9e3b2b',ink,3);
  c.save();c.beginPath();c.rect(4,4,552,274);c.clip();
  rays(c,386,145,570,18,'#fac9674a');
  adBust(c,'boss',-5,13,272,t,1);
  c.translate(402,139);c.rotate(-.07);
  rect(c,-118,-113,244,243,ink);rect(c,-123,-121,244,244,cream,ink,4);
  rect(c,-109,-110,216,32,ink);
  artWords(c,en('PERSONNEL  •  13','پروندهٔ شمارهٔ ۱۳'),0,-94,22,202,cream);
  rect(c,-98,-69,196,179,pale,ink,2);adBust(c,'you',-87,-68,177,t,-1,false);
  if(age>.38||reduce){
    const s=reduce?1:1+Math.max(0,.16-(age-.38))*6;
    c.rotate(-.18);c.scale(s,s);
    rect(c,-143,-9,279,78,'#ffefccd9','#b42418',7);
    artWords(c,en('FIRED','اخراج شدی'),-4,32,60,251,'#b42418');
  }
  c.restore();
}
function endArt(c){
  rect(c,1,1,558,280,teal,ink,3);
  for(let i=0;i<12;i++){
    const x=16+i%6*90,y=13+Math.floor(i/6)*88;
    rect(c,x,y,78,79,cream,ink,2);
    adBust(c,order[i],x+3,y+4,72,0);
    c.save();c.translate(x+39,y+45);c.rotate(-.2);
    rect(c,-40,-13,80,26,'#fff4e2ed',scarlet,2);
    artWords(c,en('FIRED','اخراج شد'),0,0,18,74,scarlet);c.restore();
  }
  rect(c,10,196,540,76,cream,ink,2);
  const total=roster.reduce((sum,a)=>sum+a.pay,0);
  artWords(c,en('COMPANY SAVINGS','سود شرکت'),148,211,18,200);
  artWords(c,'$'+total+',000',148,246,40,225,teal);
  line(c,[285,203,285,266],ink,2);
  artWords(c,en('YOUR BONUS','پاداش تو'),417,211,18,200);
  artWords(c,'$0',417,246,40,225,scarlet);
}
function winArt(c){
  rect(c,1,1,558,280,'#eaa232',ink,3);
  c.save();c.beginPath();c.rect(6,6,548,270);c.clip();
  rays(c,146,159,540,30,'#ffdf84',t*.035);
  pattern(c,0,0,560,280,'#9b3d252c',5,1);
  shine(c,53,70,37,cream);shine(c,246,38,18,cream);
  adBust(c,'you',12,9,275,t,1);
  c.save();c.translate(407,140);c.rotate(-.087);
  burst(c,0,5,148,23,ink);burst(c,0,0,146,23,scarlet,ink,2);
  artWords(c,en('FIRED','اخراج شد'),0,-57,23,160,cream);
  artWords(c,who(person.id),0,-7,50,207,cream);
  line(c,[-78,28,78,28],cream,3);
  artWords(c,'\u2066'+num(chapter)+' / '+num(12)+'\u2069',0,55,25,132,cream);
  c.restore();
  rect(c,-1,236,272,42,teal,ink,3);mark(c,'SMILE!',132,258,38,cream,252);
  c.restore();
}
function artPos(e){
  const box=art.getBoundingClientRect();
  return [(e.clientX-box.left)*560/box.width,(e.clientY-box.top)*282/box.height];
}
// A fast swipe on the picture can suppress the next synthetic click on phones.
$('actions').addEventListener('touchend',e=>{
  if(e.changedTouches.length!==1||!e.cancelable||locked)return;
  const finger=e.changedTouches[0],button=e.target.closest('button');
  if(button&&button.contains(document.elementFromPoint(finger.clientX,finger.clientY))){
    e.preventDefault();
    button.click();
  }
},{passive:false});
let grab=null;
art.onpointerdown=e=>{
  if(!e.isPrimary||locked||e.button)return;
  audio();grab=scene;art.setPointerCapture(e.pointerId);
  if(scene==='machine')machineDown(...artPos(e));
  if(scene==='studio')studioDown(...artPos(e));
  if(scene==='incident')incidentDown(...artPos(e));
  if(scene==='trick')trickDown(...artPos(e));
};
art.onpointermove=e=>{
  if(grab!==scene||!e.isPrimary||locked)return;
  if(scene==='machine')machineDrag(...artPos(e));
  if(scene==='studio')studioDrag(...artPos(e));
  if(scene==='incident')incidentMove(...artPos(e));
  if(scene==='trick')trickDrag(...artPos(e));
};
art.onpointercancel=()=>{grab=null};
art.onpointerup=e=>{
  if(!e.isPrimary||locked||e.button||grab!==scene)return;
  grab=null;
  if(scene==='photo')snap();
  else if(scene==='boss'&&inbox.length<2)doStamp();
  else if(scene==='scheme')schemeTap(...artPos(e));
  else if(scene==='duty')dutyTap(...artPos(e));
  else if(scene==='incident')incidentUp(...artPos(e));
  else if(scene==='machine')machineTap(...artPos(e));
  else if(scene==='studio')studioTap(...artPos(e));
  else if(scene==='trick')trickTap(...artPos(e));
  if(lookout?.sudden&&lookout.started)catchInAct();
};

// A save holds an independent checkpoint for each coworker, plus the player's own job.
const slot='fire-them.3d.campaign.1',preference=slot+'.settings';
let home=true,chapter=0,order=roster.map(x=>x.id),person=roster[0],resume=null,storageOK=true,guidePage=0;
let lastFirst='',progress={},floorIndex=0,tracking='case',inbox=[],warnings=0;
const photos=new Map();
let firedOrder=[], rejected={}, evidence={}, visits={}, dutySave=null, closing=false, cleanJobs=0;
function lastShift(){return closing&&chapter===roster.length}
function snapshot(){
  return {version:3,order:[...order],progress:{...progress},focus:person.id,floor:floorIndex,tracking,
    inbox:[...inbox],warnings,position:[actor.u,actor.v,actor.face],firedOrder:[...firedOrder],
    evidence:{...evidence},rejected:{...rejected},visits:{...visits},watchLog:{...watchLog},reports:reports.slice(),dutySave,closing,cleanJobs};
}
function loadData(key){
  try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}
}
function keep(key,value){
  try{if(value)localStorage.setItem(key,JSON.stringify(value));else localStorage.removeItem(key)}
  catch{storageOK=false}
}
function prefs(){keep(preference,{lang,muted,lastFirst})}
function restore(){
  const p=loadData(preference);
  lang=p?.lang==='fa'?'fa':'en';muted=!!p?.muted;lastFirst=p?.lastFirst||'';
  const s=loadData(slot);
  if(!s||!Array.isArray(s.order)||s.order.length!==roster.length||new Set(s.order).size!==roster.length||!s.order.every(findCase))return;
  if(!s.version&&Number.isInteger(s.chapter)&&s.chapter>=0&&s.chapter<12&&[0,1,2,3].includes(s.step)){
    const focus=s.order[s.chapter];
    s.progress=Object.fromEntries(s.order.map((id,i)=>[id,i<s.chapter?3:i===s.chapter?s.step:0]));
    Object.assign(s,{version:2,focus,floor:floorOf(focus),warnings:0,inbox:[],tracking:'case'});
  }
  if(![2,3].includes(s.version)||!findCase(s.focus)||![0,1,2].includes(s.floor)||![0,1,2].includes(s.warnings))return;
  if(!s.order.every(id=>[0,1,2,3].includes(s.progress?.[id]))||!Array.isArray(s.inbox)||!s.inbox.every(id=>findCase(id)&&s.progress[id]===3))return;
  const gone=s.order.filter(i=>s.progress[i]===3);
  if(s.version===2){
    // Keep existing cases, but abandon the old lift and local floor coordinates.
    s.position=null;s.tracking=s.tracking==='work'&&s.inbox.length?'work':'case';
    s.firedOrder=gone;
  }
  if(s.closing&&gone.length!==12)return;
  if(!Array.isArray(s.firedOrder)||s.firedOrder.length!==gone.length||!gone.every(id=>s.firedOrder.includes(id)))return;
  resume=s;
}
function save(){
  if(home||warnings>=3)return;
  resume=snapshot();keep(slot,resume);
}
function shuffle(list){
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
function fresh(){
  stopTitleSound(.25);
  order=shuffle(roster.map(p=>p.id));
  const first=lastFirst?order.find(id=>id!==lastFirst):'ben';
  order=[first,...order.filter(id=>id!==first)];
  lastFirst=first;prefs();resume=null;photos.clear();
  progress=Object.fromEntries(order.map(id=>[id,0]));
  warnings=0;watchLog={};reports=[];inbox=[];firedOrder=[];rejected={};evidence={};visits={};dutySave=null;closing=false;cleanJobs=0;
  floorIndex=floorOf(first);tracking='case';
  loadCase(first);tutorial(false);
}
function play(){
  audio();stopTitleSound(1.05);chime();
  if(!resume){fresh();return}
  const s=resume;
  order=s.order.slice();progress={...s.progress};floorIndex=s.floor;
  inbox=s.inbox.slice();warnings=s.warnings;
  firedOrder=s.firedOrder.slice();rejected={...s.rejected};evidence={...s.evidence};visits={...s.visits};
  watchLog={...s.watchLog};reports=Array.isArray(s.reports)?s.reports.filter(findCase):[];
  dutySave=s.dutySave??null;closing=!!s.closing;cleanJobs=s.cleanJobs||0;
  tracking=(s.tracking==='work'||closing)&&inbox.length?'work':'case';
  loadCase(s.focus,s.position);
}
function loadCase(id,position){
  home=false;$('game').classList.remove('home');
  closeScene();stop();person=findCase(id);step=progress[id];chapter=order.filter(i=>progress[i]===3).length;
  floorIndex=floorOf(id);
  if(lastShift())step=2;
  finale=0;stars=[];walkout=[];
  $('tools').hidden=false;$('brief').hidden=false;$('party').hidden=true;
  stageOffice();
  snapImage=photos.get(id)||null;
  if(!snapImage&&person.tasks.slice(0,step).some(a=>a[1]==='crop'))saveCrop(166);
  let start={...zonePoint(floorIndex,434,449),face:-1};
  if(step<3&&range(start,tasks[step])<120)start={...zonePoint(floorIndex,354,526),face:1};
  if(Array.isArray(position)&&position.every(Number.isFinite)&&clear(position[0],position[1])){
    start={u:position[0],v:position[1],face:position[2]===-1?-1:1};
  }
  Object.assign(actor,start);moveHintUntil=0;
  setLanguage();resize();save();
  if(lastShift()&&!inbox.length){payday();return}
  if(step===3){$('tools').hidden=true;openWin()}
}
function goHome(){
  if(!home&&step<3&&warnings<3&&resume)save();
  closeScene();stop();home=true;stars=[];walkout=[];step=0;
  $('game').classList.add('home');$('party').hidden=true;$('tools').hidden=false;
  $('brief').hidden=true;$('roster').hidden=true;$('statusBar').hidden=true;
  setLanguage();lastTitle=-1;resize();titleAudio();
}
function homeText(){
  $('play').textContent=resume?en('Continue','ادامه'):en('Play','بازی کن');
  $('over').textContent=en('Start over','از اول');$('over').hidden=!resume;
  $('homeActions').classList.toggle('solo',!resume);
}
function confirmNew(){
  panel('reset',en('Start over?','از اول شروع کنی؟'),
    en('You’ll lose this run. Everyone gets their job back. For now.','این دور پاک می‌شه. همه برمی‌گردن سر کار. فعلاً.'),false);
  btn('yes',en('Start over','از اول'),fresh);
  btn('no',en('Cancel','بی‌خیال'),()=>home?closeScene():openMenu(),false);
}
function openMenu(){
  panel('menu',en('Coffee break','زنگ تفریح'),storageOK?
    en('Your progress is saved in this browser.','بازی توی همین مرورگر ذخیره شده.'):en('Storage unavailable. Keep this tab open.','مرورگر اجازهٔ ذخیره نداد. این صفحه رو باز نگه دار.'),false);
  btn('back',en('Resume','ادامه'),closeScene);
  btn('how',en('How to play','آموزش بازی'),()=>tutorial(true),false);
  btn('mapMenu',en('Office map','نقشهٔ شرکت'),openMap,false);
  if(!lastShift())btn('staff',en('Staff board','تابلوی کارمندا'),openStaff,false);
  btn('toHome',en('Title screen','صفحهٔ شروع'),goHome,false);
  btn('reset',en('Start over','شروع دوباره'),confirmNew,false);
}
function tutorial(fromMenu,page=0){
  guidePage=page;
  const slides=[
    [en('Welcome to Sales!','به بخش فروش خوش اومدی!'),
      en('You’re a sales clerk. Get all 12 coworkers fired. It’s the only job you actually enjoy.','توی بخش فروش کار می‌کنی. باید هر ۱۲ تا همکارت رو از شرکت بندازی بیرون. بالاخره یه کاری که دوست داری!'),
      en('Pull two tricks on each coworker. Sell the story to their manager. Then stamp FIRED.','واسه هر نفر دو تا پاپوش بدوز، مدیرش رو قانع کن و مهر اخراج رو بزن.')],
    [en('Where’s the dirt?','از کجا شروع کنیم؟'),
      touch()?en('Drag to walk. Stop at a question mark and tap the button to investigate.','برای راه رفتن انگشتت رو بکش. کنار علامت سؤال وایسا و دکمه رو بزن. خودت ببین چی به دردت می‌خوره.'):
      en('Drag to walk, or use WASD or the arrow keys. Press E at a question mark to investigate.','با ماوس یا کلیدهای جهت راه برو. کنار علامت سؤال E رو بزن. خودت ببین چی به دردت می‌خوره.'),
      en('The eye means someone’s watching. Use the camera buttons to turn or zoom. Switch coworkers anytime.','چشم یعنی یکی حواسش بهته. با دکمه‌های دوربین بچرخ و زوم کن. از فهرست همکارا هم هر وقت خواستی یکی دیگه رو انتخاب کن.')],
    [en('Three warnings. You’re out.','اخطار سوم، اخراجی!'),
      en('Two reports earn you a warning. Every time you get someone fired, you inherit their work.','دو تا گزارش از همکارا یعنی یه اخطار. هر کی رو بندازی بیرون، کارش می‌افته گردنت.'),
      en('Two jobs waiting? Fire someone else and you get a warning. Three perfect shifts erase one.','دو تا کار مونده؟ اخراج بعدی یه اخطار داره. سه تا کار بی‌نقص انجام بدی، یه اخطار پاک می‌شه.')]
  ];
  const [title,sub,tip]=slides[page];
  panel('tour',title,sub);sayNote(tip);
  btn('tourNext',page===2?en('Got it','گرفتم'):en('Next','بعدی'),()=>page===2?closeScene():tutorial(fromMenu,page+1));
  if(!page)btn('skip',en('Skip','رد کن'),closeScene,false);
  else btn('tourBack',en('Back','قبلی'),()=>tutorial(fromMenu,page-1),false);
}
function tourArt(c){
  if(guidePage===2){warningArt(c,false);return}
  rect(c,1,1,558,280,sun,ink,3);c.save();c.beginPath();c.rect(4,4,552,274);c.clip();
  rays(c,134,122,512,24,'#ffe292');
  if(!guidePage){
    adBust(c,'you',-12,5,298,t,1);
    c.save();c.translate(406,135);c.rotate(-.085);
    rect(c,-110,-95,225,207,'#77432a');rect(c,-115,-103,225,207,cream,ink,4);
    for(let i=0;i<12;i++){
      const x=-105+(i%4)*53,y=-93+Math.floor(i/4)*62;
      rect(c,x,y,49,56,teal,ink);adBust(c,order[i],x,y+4,49,t,1);
    }
    c.rotate(-.1);rect(c,-121,-41,242,83,'#fff0c9e5',scarlet,6);
    artWords(c,en('FIRED','اخراج شد'),0,0,en(61,47),207,scarlet);c.restore();
  }else{
    rect(c,0,0,560,282,pale);
    for(let i=0;i<9;i++)for(let j=0;j<9;j++){
      c.save();c.translate(283,-84);tile(c,68*i,68*j,68,68,(i+j)%2?'#f3d99d':'#d3b875',cream,1);c.restore();
    }
    const slide=((t-entered)%3.6)/3.6,progress=lim(slide*1.45-.12,0,1),x=160+162*progress;
    oval(c,x,219,45,13,sun,ink,3);
    adPerson(c,'you',x,220,164,t,1,progress<1?'walk':'idle');
    adProp(c,'copier',425,192,t,1);
    burst(c,428,55,48,12,scarlet,ink,3);mark(c,'?',428,56,58,cream);
    const drag=lim(Math.min(slide,1-slide-.1)*10,0,1);
    oval(c,73,159,45,45,'#162e30aa',cream,4);
    const a=73+29*drag,b=159;
    oval(c,a,b,21,21,cream,ink,3);
    poly(c,[a,b,a+2,b+50,a+12,b+40,a+22,b+58,a+33,b+53,a+23,b+35,a+39,b+35],cream,ink,3);
  }
  c.restore();
}
function advance(path='main'){
  if(step>1||warnings>=3)return;
  if(step===1){evidence[person.id]=path;delete rejected[person.id]}
  if(snapImage)photos.set(person.id,snapImage);
  step++;progress[person.id]=step;closeScene();planStops();updateBrief();save();
  if(step===1&&filedObjection())officeFx('phone');else chime();
}
function doJob(){
  if(home||scene||step>=3)return;
  const pick=localLead();
  if(!pick){moveHintUntil=t+2.4;return}
  audio();clickSfx();actor.face=pick.face;
  if(pick.kind==='tip')return inspectTip(pick);
  if(pick.kind==='tape')return openTape();
  if(pick.kind==='scheme'){openScheme();armWatch(pick);return}
  const id=pick.puzzle;
  if(id==='switch')officeFx('phone');
  if(['cc','tags','late'].includes(id))officeFx('type');
  if(id==='shred')officeFx('tear');
  if(id==='work')openDuty();
  else if(incidentIds.has(id))openIncident(id);
  else if(id==='photo')openPhoto();
  else if(id==='quote')openQuote();
  else if(id==='boss')openInterview();
  else if(['switch','clock','expense','shred'].includes(id))openMachine(id);
  else if(['rotate','swap','erase'].includes(id))openStudio(id);
  else openTrick(id);
  if(pick.kind==='main')armWatch(pick);
}
function nextCase(){
  const available=order.filter(id=>progress[id]!==3);
  const local=available.filter(id=>floorOf(id)===floorIndex);
  const candidates=local.length?local:available;
  candidates.sort((a,b)=>progress[b]-progress[a]);
  tracking='case';loadCase(candidates[0],[actor.u,actor.v,actor.face]);
}
$('play').onclick=play;
$('over').onclick=confirmNew;
$('roster').onclick=openStaff;

const departments=[
  {name:['Sales','فروش'],ids:['ben','frank','rose','maya'],manager:'boss',color:'#ac3829',motto:['WE ARE FAMILY','ما یه خانواده‌ایم']},
  {name:['HR','منابع انسانی'],ids:['ruth','omar','june','vera'],manager:'hr',color:'#246858',motto:['STRICTLY PRIVATE','کاملاً محرمانه']},
  {name:['Studio','استودیو'],ids:['hank','ivy','gus','ed'],manager:'director',color:'#69507c',motto:['BE ORIGINAL','کپی نکنید']}
];
const workStop={id:'work',puzzle:'work',u:996,v:960,face:-1,reach:75};
function floorOf(id){return departments.findIndex(d=>d.ids.includes(id))}
function num(n){return en(String(n),Number(n).toLocaleString('fa-IR'))}
function floorName(i){return i===3?en('Lounge','استراحتگاه'):tr(departments[i].name)}
function selectedJob(){
  if(tracking==='work')return lastShift()?en('Last shift','شیفت آخر'):en('Your desk • Lounge','میز تو • استراحتگاه');
  if(rejected[person.id])return en('New evidence • ','مدرک تازه برای ')+who(person.id);
  if(step===1&&filedObjection())return en(who(person.id)+' filed a complaint',who(person.id)+' ازت شکایت کرده');
  if(step===2)return en(['Tell the boss','Report to HR','Tell the director'][floorIndex],'برو پیش '+who(departments[floorIndex].manager));
  return en('Get '+who(person.id)+' fired','زیرآب '+who(person.id)+' رو بزن');
}
function switchTrack(type){
  if(home||step>=3||warnings>=3)return;
  tracking=lastShift()?'work':type;closeScene();planStops();updateBrief();save();
}
function selectStaff(id){
  if(progress[id]===3||step===3)return;
  tracking='case';
  loadCase(id,[actor.u,actor.v,actor.face]);
}
function openStaff(){
  if(lastShift()){openTray();return}
  panel('staff',en('Pick a coworker','کی رو بندازیم بیرون؟'),
    en('Switch anytime. The dots show how many tricks you’ve pulled.','هر وقت خواستی عوضش کن. نقطه‌ها نشون می‌دن چندتا پاپوش براش دوختی.'),false);
  const box=$('board');box.replaceChildren();box.hidden=false;
  departments.forEach((d,i)=>{
    const h=document.createElement('h3');
    h.textContent=floorName(i)+(i===zoneOf(actor)?en('  •  You are here','  •  اینجایی'):'');
    h.style.background=d.color;box.append(h);
    for(const id of d.ids){
      const b=document.createElement('button'),cv=sheet(168,122);
      b.id='pick-'+id;b.className='badge';b.disabled=progress[id]===3;
      b.setAttribute('aria-pressed',person.id===id);
      b.setAttribute('aria-label',who(id)+' '+(b.disabled?en('fired','اخراج شد'):num(progress[id])+'/2'));
      const c=cv.getContext('2d');
      rect(c,0,0,168,122,person.id===id?'#ffc648':'#bad2b7');
      rays(c,84,70,155,18,'#fff0c950');
      adBust(c,id,18,4,132,1,1);
      if(b.disabled){
        rect(c,0,0,168,122,'#19333085');c.translate(84,60);c.rotate(-.17);
        rect(c,-81,-24,162,48,cream,scarlet,5);artWords(c,en('FIRED','اخراج شد'),0,3,34,147,scarlet);
      }else{
        for(let j=0;j<2;j++)oval(c,16+j*24,104,10,10,j<progress[id]?scarlet:cream,ink,3);
      }
      const name=document.createElement('span');name.textContent=who(id);b.append(cv,name);
      b.onclick=()=>{audio();clickSfx();selectStaff(id)};
      box.append(b);
    }
  });
  btn('done',en('Back to work','برگرد سر کار'),closeScene,false);
}
let lastZone=-1;
function updateZone(){
  const i=zoneOf(actor);
  if(i===lastZone)return;
  lastZone=i;
  $('floorName').textContent=floorName(i);
  $('floorBtn').style.background=departments[i]?.color||'#91571c';
  $('floorBtn').ariaLabel=en('Office map • ','نقشهٔ شرکت • ')+floorName(i);
  $('floorBtn').title=$('floorBtn').ariaLabel;
}
function renderStatus(){
  const bar=$('statusBar');
  bar.hidden=step===3||home;
  if(bar.hidden)return;
  lastZone=-1;updateZone();
  $('roster').hidden=lastShift();
  $('load').textContent=num(inbox.length)+'/'+num(2);
  $('backlog').classList.toggle('full',inbox.length>=2);
  $('backlog').ariaLabel=en('Your work. '+inbox.length+' waiting','کارهای مونده، '+num(inbox.length)+' تا');
  $('cautions').classList.toggle('watched',!!(reports.length%2));
  $('flags').textContent=num(warnings)+'/'+num(3);
  $('cautions').classList.toggle('full',warnings>0);
  $('cautions').ariaLabel=en(warnings+' warnings. Three and you’re fired.',num(warnings)+' اخطار. سومی اخراجی.');
  $('backlog').classList.toggle('tracked',tracking==='work');
  $('roster').ariaLabel=en('Pick a coworker. '+chapter+' fired','انتخاب همکار، '+num(chapter)+' اخراجی');
  if(reports.length%2)$('cautions').ariaLabel+=en(' One witness report on file.',' یه گزارش توی پرونده‌ته.');
  for(const id of ['roster','floorBtn','backlog','cautions'])$(id).title=$(id).ariaLabel;
  $('count').textContent=num(chapter)+'/'+num(12);
}
$('floorBtn').onclick=openMap;
$('backlog').onclick=openTray;
$('cautions').onclick=openRules;

// HR has a short memory for people and a very long one for paperwork.
let duty=null;
// Each shift is a short page. Delaying a job until a busier week adds work,
// without ever asking the player to repeat an entire twelve-item queue.
function deskLoad(n=chapter){return 1+Math.floor(lim(n,0,11)/3)}
function deskLabel(n=chapter){
  const count=deskLoad(n);
  return en('1 call + '+count+(count===1?' task':' tasks'),'یه تماس و '+num(count)+' کار');
}
function strike(why){
  if(warnings>=3)return true;
  warnings++;renderStatus();
  officeFx('alert');
  if(warnings===3){
    officeScore.sting(false);
    resume=null;keep(slot,null);
    panel('loss',en('You’re fired!','خودت اخراج شدی!'),why);
    $('close').hidden=true;
    sayNote(en('Three warnings. '+(chapter?chapter+' coworkers gone.':'You’re the first to go.')+' HR saved you a box.',
      'سه تا اخطار گرفتی. '+(chapter?num(chapter)+' نفر رو انداختی بیرون. حالا نوبت کارتن خودته.':'اولین اخراجی شرکت خودتی. کارتنت آماده‌ست.')));
    btn('retry',en('Start over','از اول'),fresh);
    btn('endHome',en('Home','صفحهٔ شروع'),goHome,false);
    return true;
  }
  save();sayNote(why);
  $('warningNote').hidden=false;
  $('warningNote').textContent=warnings===1?
    en('Warning 1 of 3. HR kept a copy.','اخطار اول از سه تا. یه نسخه‌ش رفت توی پرونده‌ت.'):
    en('Final warning! One more and you’re fired.','اخطار آخر! یه بار دیگه خراب کنی اخراجی.');
  return false;
}
function openRules(){
  panel('rules',en('Your record','پروندهٔ خودت'),
    en('Warnings: '+warnings+' of 3. The third one gets you fired.','تا حالا '+num(warnings)+' تا اخطار گرفتی. سومی رو که بگیری اخراجی.'));
  sayNote(en('A failed pitch costs a warning and you’ll need fresh evidence. Fire someone with two jobs waiting and you get another. Every three spotless shifts clear one warning. You’ve done '+cleanJobs+' of 3.',
    'مدیر حرفتو نخره، یه اخطار می‌گیری و مدرک تازه می‌خواد. با دو تا کار مونده هم کسی رو اخراج کنی اخطار می‌خوری. هر سه شیفت بی‌نقص یه اخطار پاک می‌کنه. تا اینجا '+num(cleanJobs)+' تا از سه تا.'));
  showReports();
  if(inbox.length)btn('checkTray',en('Check my desk','کارای من'),openTray);
  btn('rulesBack',en('Got it','گرفتم'),closeScene,!inbox.length);
}
function warningArt(c,lost=false){
  rect(c,1,1,558,280,lost?'#8c392d':teal,ink,3);
  c.save();c.beginPath();c.rect(3,3,554,276);c.clip();
  rays(c,132,126,490,23,'#fff3c62a');
  adBust(c,'you',-14,19,273,t,1,false);
  c.translate(387,140);c.rotate(-.056);
  rect(c,-134,-100,281,218,ink);rect(c,-141,-107,282,218,cream,ink,4);
  artWords(c,en('EMPLOYEE FILE','پروندهٔ پرسنلی'),0,-74,26,242);
  for(let i=0;i<3;i++){
    const x=-85+i*85,filled=lost||guidePage===2&&scene==='tour'||i<warnings;
    rect(c,x-34,-39,68,70,filled?'#ffdbc0':pale,ink,3);
    if(filled)for(const d of [-1,1])line(c,[x-22,-4-d*22,x+22,-4+d*22],scarlet,10);
  }
  artWords(c,en('THREE STRIKES','سومی یعنی اخراج'),0,70,28,250,scarlet);
  c.restore();
  if(lost){
    c.save();c.translate(139,218);c.rotate(-.12);
    rect(c,-128,-43,256,86,cream,ink,4);rect(c,-121,-36,242,72,null,scarlet,5);
    artWords(c,en('FIRED','اخراج شدی'),0,0,61,225,scarlet);c.restore();
  }
}
function openTray(){
  const jobs=inbox.map(id=>who(id)+'  •  '+tr(leftovers[id]));
  panel('tray',en('Your desk','روی میزت'),
    jobs.length?jobs.join('\n'):en('Nothing pending. Quite an achievement for someone who does nothing.','هیچی نمونده. برای کسی که کلاً کار نمی‌کنه کَم موفقیتی نیست.'),false);
  sayNote(lastShift()?en('One signature closes every file on your desk.','یه امضا کافیه تا همهٔ پرونده‌های روی میزت بسته شن.'):
    inbox.length>=2?en('Your tray is full. Another firing means a warning.','روی میزت جا نیست. یکی دیگه رو اخراج کنی اخطار می‌خوری.'):
    en('Each shift now takes ','هر شیفت فعلاً ')+deskLabel()+en('. Every three firings add a task, up to four.',' داره. هر سه اخراج یه کار اضافه می‌شه، تا چهار تا.'));
  if(inbox.length)btn('doWork',en('Mark my desk','میزم رو نشون بده'),()=>switchTrack('work'));
  if(!lastShift())btn('trayBack',en('Back to the case','برگرد به پرونده'),()=>switchTrack('case'),!inbox.length);
}
function completeDuty(perfect){
  dutySave=null;inbox.shift();
  if(perfect)cleanJobs++;
  const forgiven=cleanJobs===3&&warnings>0;
  if(cleanJobs>=3)cleanJobs=0;
  if(forgiven)warnings--;
  chime();
  const result=forgiven?en('Three perfect shifts. HR “lost” a warning.','سه شیفت بی‌نقص. منابع انسانی یه اخطارت رو گم کرد.'):
    perfect?cleanJobs===0?en('Three spotless shifts. HR sent a thank-you card. Postage due.','سه شیفت بی‌نقص. منابع انسانی واسم صورت‌حساب تشکر فرستاد.'):en('Shift done. '+cleanJobs+'/3 spotless. Still one salary.','شیفت تموم شد. '+num(cleanJobs)+' شیفت بی‌نقص از سه تا. هنوزم یه حقوق می‌گیرم.'):
    en('Work done. They even logged my mistakes.','کارم تموم شد. حتی غلطامم واسه یادگاری ثبت کردن.');
  switchTrack(inbox.length?'work':'case');
  if(inbox.length){openDuty();sayNote(result);return}
  updateBrief('you',result);
}
// The desk remembers the people who are gone. The opening call belongs to
// one specific case. The rest of the shift grows as the room empties.
const deskCalls={
  ben:[
    ['“Is Ben there? He’s the only one who could fix my radio. It’s humming again.”','«بِن هست؟ فقط اون کارمو راه می‌نداخت. رادیوم فقط وزوز می‌کنه.»'],
    ['“I’ll take a look.”','«خودم چکش می‌کنم.»'],['“I’ll put Ben on.”','«وصلتون می‌کنم به بِن.»'],
    ['His phone is on your desk. It’s ringing.','تلفن بِن روی میز خودته. داره زنگ می‌خوره.']],
  frank:[
    ['“It’s Mom. Frank fixed my radio for free. Why did I get a bill?”','«مامانم. فرانک رادیومو مجانی درست کرد. پس این قبض چیه؟»'],
    ['Void the bill','قبض رو باطل کن'],['Bill Frank','بزن به حساب فرانک'],
    ['Frank’s account is closed. Mom is still on the line.','حساب فرانک بسته‌ست. مامان هنوز پشت خطه.']],
  rose:[
    ['“My mom’s Rose. She said you’d know who’s picking me up today.”','«مامانم رُزه. گفت شما می‌دونین امروز کی میاد دنبالم.»'],
    ['“Your mom.”','«مامانت.»'],['“Take the bus.”','«با اتوبوس برو.»'],
    ['“But she said she finally had time.”','«آخه گفت بالاخره وقت داره.»']],
  maya:[
    ['Payroll sent back your overtime slip. Maya signed it. Nobody here can approve it now.','فیش اضافه‌کاریت برگشته. امضای مایا دیگه اعتبار نداره.'],
    ['Cross out my hours','ساعتامو خط بزن'],['Ask Maya to sign','بده مایا امضا کنه'],
    ['Maya’s card won’t even open the front door.','کارت مایا دیگه حتی درِ شرکت رو باز نمی‌کنه.']],
  ruth:[
    ['“I’m here to relieve Ruth for lunch.” There’s one name left on the front desk schedule. Yours.','«اومدم جای روث وایسم بره ناهار.» توی نوبت‌بندی فقط یه اسم مونده. اسم تو.'],
    ['Sign myself in','اسم خودمو ثبت کن'],['Page Ruth','روث رو صدا کن'],
    ['No answer. Your lunch break just ended.','جوابی نیومد. وقت ناهارت هم تموم شد.']],
  omar:[
    ['Omar wanted a copy of his farewell email. The email bounced.','عمر یه کپی از ایمیل خداحافظیش می‌خواست. ایمیل شرکتیش برگشت خورد.'],
    ['Use his home address','بفرست دم خونه‌ش'],['Reply all','پاسخ به همه'],
    ['“All” is getting smaller every day. Omar’s not on it.','«همه» هر روز کمتر می‌شن. عمر هم جزوشون نیست.']],
  june:[
    ['June calls from the bus stop. “Is my exit interview still at nine? I can only afford one trip.” The calendar says 9:00.','جون از ایستگاه زنگ زده. «تسویه‌م هنوز ساعت نُهه؟ کرایهٔ یه بار اومدن دارم.» توی تقویم نوشته نُه.'],
    ['“Nine.”','«نُه.»'],['“Ten thirty.”','«ده و نیم.»'],
    ['She asks you to read the calendar out loud this time.','این دفعه می‌گه از رو تقویم براش بلند بخون.']],
  vera:[
    ['The boss just tagged you. “Where are all three reports?” Vera sent them to you in private.','رئیس تگت کرده. «پس اون سه تا گزارش کو؟» ورا هر سه‌تا رو خصوصی برات فرستاده بود.'],
    ['Check my inbox','پیامامو باز کن'],['Tag Vera','ورا رو تگ کن'],
    ['Vera left the group. You made sure of it.','ورا گروه رو ترک کرده. دست خودت درد نکنه.']],
  hank:[
    ['The radio works. The boss still wants that one crooked screw fixed. Hank left you a present.','رادیو سالمه. رئیس هنوز گیر داده به اون یه پیچ کج. هنک برات یه یادگاری گذاشته.'],
    ['Take the screwdriver','پیچ‌گوشتی رو بردار'],['Call the repair desk','زنگ بزن تعمیرات'],
    ['You hear a phone ring in your own drawer.','یه تلفن توی کشوی خودت زنگ می‌خوره.']],
  ivy:[
    ['“I’m Ivy’s dad. Did you print her design on a box yet?” Her things are by the door.','«بابای آیوی‌ام. بالاخره طرحش رفت رو جعبه؟» وسایلش کنار دره.'],
    ['Print on her box','رو کارتنش چاپ کن'],['Ask the artist','بگو طراحش بیاد'],
    ['The box by the door belongs to the artist.','کارتن دمِ در مال خودِ طراحه.']],
  gus:[
    ['The boss spilled his coffee. His shoe prints lead to the exit. Gus left you the keys to the supply closet.','قهوهٔ رئیس ریخته. رد کفشاش تا دم در رفته. کلید انباری گاس دست توئه.'],
    ['Get the mop','تی رو بردار'],['Ring for service','زنگ خدمات رو بزن'],
    ['The bell rings. Oh, right. That’s you now.','صدای زنگ رو شنیدی؟ خدمات خودتی.']],
  ed:[
    ['The client wants to hear “your” new radio. Ed took the batteries. The red light is off.','مشتری می‌خواد صدای رادیوی «تو» رو بشنوه. اِد باتری‌هاشو برده. چراغ خاموشه.'],
    ['Get fresh batteries','باتری نو بیار'],['Turn it up','صدا رو زیاد کن'],
    ['The silence is louder now.','حالا سکوتش بلندتر شد.']]
};
// Customer requests grouped by department. The switchboard changes from one
// job to the next, but keeps its layout for the duration of that job.
const deskLines=[
  [['Sales','فروش'],['How much for two radios?','دو تا رادیو چند؟'],['I want one in red.','قرمزشو می‌خوام.'],['Do you sell batteries?','باتری می‌فروشین؟'],['Can I order a dozen?','یه دوجین سفارش بدم؟']],
  [['Repairs','تعمیرات'],['The dial fell off.','پیچ صداش افتاد.'],['It just hums.','فقط وزوز می‌کنه.'],['The antenna snapped.','آنتنش شکسته.'],['No sound at all.','صداش درنمیاد.']],
  [['Billing','حسابداری'],['You billed me twice.','دو بار پول گرفتین.'],['Where’s my receipt?','رسیدم کو؟'],['I paid last week.','هفتهٔ پیش پولشو دادم.'],['My bill says $90!','قبضم شده نود دلار!']]
];
const deskKinds={
  ben:'phone',frank:'phone',rose:'phone',ruth:'order',maya:'order',june:'order',
  omar:'sort',vera:'sort',ivy:'align',hank:'align',ed:'align',gus:'mop'
};
// Distinct callers for each worker, even if all three lines ring in a row.
const deskQueues={ben:[5,6,2,9],frank:[0,3,7,8],rose:[1,4,10,11]};
const reportTrays=[
  [['Private','محرمانه'],['Pay stub','فیش حقوق'],['Bonus check','پاداش'],['Pay raise','اضافه‌حقوق'],['Overtime pay','پول اضافه‌کاری']],
  [['Staff','کارمندا'],['Lunch shifts','نوبت ناهار'],['Night shift','شیفت شب'],['Holiday shifts','نوبت تعطیلات'],['Desk duty','نوبت پذیرش']],
  [['Public','عمومی'],['Radio ad','آگهی رادیویی'],['Sale poster','پوستر حراج'],['New catalog','کاتالوگ جدید'],['Store flyer','تراکت مغازه']]
];
function migrateDeskPage(){
  // Old saves can have twelve tasks. Credit completed pages and preserve the
  // current cards, dials and mop route wherever the shorter shift still needs them.
  const d=dutySave,b=d.batch;
  d.version=2;
  if(!b)return;
  const done=d.done+(d.kind==='mop'?b.path.length:b.n);
  if(done>=deskLoad()){d.done=done;d.batch=null;return}
  b.count=Math.min(b.count,deskLoad()-d.done);
  if(d.kind==='align'){
    b.goal=b.goal.slice(0,b.count);b.dials=b.dials.slice(0,b.count);
  }
}
function openDuty(){
  if(range(actor,workStop)>workStop.reach)return;
  if(lastShift()){openLastDuty();return}
  const id=inbox[0];if(!id)return;
  if(dutySave?.id===id&&dutySave.version===1)migrateDeskPage();
  if(dutySave?.id!==id||dutySave.version!==2){
    dutySave={version:2,id,kind:deskKinds[id],perfect:true,done:0,
      replies:shuffle([0,1]),started:false,ports:shuffle([0,1,2]),
      lines:shuffle([...(deskQueues[id]||[])]),batch:null};
  }
  if(dutySave.done>=deskLoad()){completeDuty(dutySave.perfect);return}
  duty=dutySave;
  if(!duty.started)officeFx('phone');
  else officeFx('drawer');
  deskScreen();
}
// The last shift is a single, signed handover. The first person the player
// fired is still on the form. Keep the choice through a reload until filing.
function openLastDuty(){
  if(!inbox.length)return payday();
  if(dutySave?.kind!=='final'){
    dutySave={version:2,kind:'final',id:'final',first:firedOrder[0],choice:''};
    officeFx('drawer');
  }
  duty=dutySave;
  const first=who(duty.first);
  panel('duty',en('One last signature','فقط یه امضا مونده'),
    en('HR wants one name on the unfinished work. The form still lists you and '+first+'.',
       'منابع انسانی می‌خواد همهٔ کارای مونده رو به اسم یه نفر بزنی. اسم تو و '+first+' هنوز توی فرمه.'));
  if(!duty.choice){
    function sign(name){
      duty.choice=name;officeFx('stamp');openLastDuty();
    }
    sayNote(en('Remember '+first+'? The first person you got fired.','یادته؟ '+first+' اولین نفری بود که انداختی بیرون.'));
    btn('claimWork',en('I’ll sign','خودم امضا می‌کنم'),()=>sign('you'),false);
    btn('blameFirst',en('Put it on '+first,'بنداز گردن '+first),()=>sign(duty.first),false);
  }else{
    sayNote(duty.choice==='you'?
      en('HR checked your signature. A perfect match on all twelve complaints.',
         'منابع انسانی امضاتو چک کرد. با امضای زیر هر دوازده تا شکایت مو نمی‌زنه.'):
      en('“'+first+' doesn’t work here. We copied your signature from the dismissal form. You’re welcome.”',
         '«'+first+' دیگه اینجا کار نمی‌کنه. امضای خودتو از روی فرم اخراجش کپی کردیم. قابلی نداشت.»'));
    btn('signOff',en('Close all files','همه رو بایگانی کن'),()=>{
      if(!lastShift()||duty?.kind!=='final'||!duty.choice)return;
      inbox.length=0;dutySave=duty=null;officeFx('type');payday();
    });
  }
  save();
}
function lastDutyArt(c){
  rays(c,280,138,490,24,'#ffeba529');
  const names=[duty.first,'you'];
  names.forEach((name,i)=>{
    const x=i?450:110;
    c.save();c.translate(x,140);c.rotate(i?.057:-.057);
    rect(c,-87,-112,185,238,ink);rect(c,-93,-120,185,238,cream,ink,4);
    rect(c,-82,-109,163,164,i?sun:pale,ink,3);
    adBust(c,name,-80,-108,160,t,i?-1:1,i&&!duty.choice);
    artWords(c,who(name),0,86,32,164);
    if(!i){
      c.save();c.rotate(-.11);
      rect(c,-94,5,187,52,'#fff6d7f2',scarlet,4);
      artWords(c,en('FIRED','اخراج شد'),0,34,32,163,scarlet);c.restore();
    }
    c.restore();
  });
  c.save();c.translate(280,134);
  for(let j=3;j>=0;j--){
    c.save();c.rotate((j-1)*.07);
    rect(c,-73+j*2,-91+4*j,146,187,j?sun:cream,ink,3);c.restore();
  }
  artWords(c,en('OPEN FILES','پروندهٔ باز'),0,-65,23,126,teal);
  artWords(c,num(inbox.length),0,-22,58,126);
  for(let i=0;i<3;i++)line(c,[-46,19+14*i,46,19+14*i],pale,3);
  line(c,[-51,76,51,76],ink,2);
  if(duty.choice){
    if(duty.choice!=='you'){
      artWords(c,who(duty.first),0,33,27,100);
      line(c,[-46,43,47,22],scarlet,5);
    }
    artWords(c,who('you'),0,63,26,104,teal);
    const age=t-entered,scale=reduce?1:1+Math.max(0,.18-age)*3;
    c.translate(136,47);c.rotate(-.16);c.scale(scale,scale);
    rect(c,-106,-32,212,64,cream,scarlet,6);
    artWords(c,en('SIGNED','امضا شد'),0,2,40,188,scarlet);
  }else artWords(c,'?',0,63,34,95,scarlet);
  c.restore();
}
function deskScreen(){
  const {id,started,replies,kind}=duty;
  const call=deskCalls[id];
  if(started&&!duty.batch)duty.batch=deskBatch();
  panel('duty',tr(leftovers[id]),started?deskInstructions():tr(call[0]));
  if(!started){
    replies.forEach((option,i)=>btn('reply'+i,tr(call[option+1]),()=>{
      if(option){
        duty.perfect=false;save();note(160);sayNote(tr(call[3]));
        $('reply'+i).disabled=true;return;
      }
      duty.started=true;officeFx('drawer');deskScreen();
    },false));
  }else{
    if(kind==='align')btn('testWork',en('Test it','امتحان کن'),deskTest);
    if(kind==='mop')btn('undoMop',en('Step back','یه قدم عقب'),()=>{
      duty.batch.path.pop();deskProgress();
    },false);
  }
  btn('postpone',en('Back to the case','برگرد به پرونده'),()=>switchTrack('case'),false);
  if(started)deskProgress();else save();
}
function deskInstructions(){
  const n=duty.batch.count;
  switch(duty.kind){
    case 'phone':return en('Read each caller’s request. Tap the department that handles it.','هر مشتری چی می‌خواد؟ روی بخشی بزن که کارشو راه می‌ندازه.');
    case 'order':return ({
      ruth:en(n===1?'Log the lowest ticket number.':'Log the '+n+' lowest ticket numbers, smallest first.',num(n)+' تا نوبت اول رو ثبت کن. از کوچیک‌ترین شماره شروع کن.'),
      june:en(n===1?'File the earliest meeting.':'File the '+n+' earliest meetings, starting with the first.',num(n)+' تا جلسهٔ اول روز رو به ترتیب ساعت بزن.'),
      maya:en(n===1?'File the biggest paycheck.':'File the '+n+' biggest paychecks, highest first.',num(n)+' تا فیش با بالاترین حقوق رو بزن. از بیشترینش شروع کن.')
    })[duty.id];
    case 'sort':
      if(duty.batch.access)return en('Vera left a note. “Pay is private. Schedules are for staff. Ads are public.” Who can see each file?',
        'ورا نوشته «پول و حقوق محرمانه‌ست. شیفتا مال کارمندا، تبلیغات واسه همه.» هر فایل رو کی می‌تونه ببینه؟');
      return duty.id==='omar'?
        en('Drop each letter into the tray that covers its box number.','هر نامه رو بنداز توی سینی‌ای که شمارهٔ صندوقش توی اون بازه‌ست.'):
        en('File each report in the drawer that covers its number.','برای هر گزارش، کشویی رو بزن که شمارهٔ گزارش توی بازه‌ش باشه.');
    case 'mop':return en('Start at the star. Tap each spill once. Move one tile at a time, no diagonals.','از ستاره شروع کن. هر لکه رو فقط یه بار بزن. هر قدم یه خونه، مورب ممنوع.');
    case 'align':return ({
      hank:en('Tap each screw to line up its slot with the red marks.','روی پیچ‌ها بزن تا شیار هر کدوم با دو خط قرمز کنارش جفت شه.'),
      ed:en('Flip the batteries so each + end points to the red dot.','روی باتری‌ها بزن تا سر مثبت هر کدوم سمت نقطهٔ قرمز باشه.'),
      ivy:en('Tap each printing plate until its arrow points at the little star.','روی هر قالب چاپ بزن تا فلشش به سمت ستارهٔ کنارش باشه.')
    })[duty.id];
  }
}
function deskBatch(){
  const {id,kind,done}=duty;
  const count=deskLoad()-done;
  const rangeOf=n=>Array.from({length:n},(_,i)=>i);
  const b={count,n:0};
  if(kind==='order'){
    // Two spare cards keep even the first, single-item shift a real choice.
    b.cards=shuffle(rangeOf(32)).slice(0,count+2).map(i=>id==='june'?i*15+480:id==='maya'?i*3+15:i+21);
  }else if(kind==='sort'){
    b.access=id==='vera';
    b.cards=b.access?shuffle(rangeOf(12)).slice(0,count):shuffle(rangeOf(90)).slice(0,count).map(i=>i+1);
  }else if(kind==='align'){
    b.turns=id==='ed'?2:4;
    b.goal=rangeOf(count).map(()=>Math.floor(Math.random()*b.turns));
    b.dials=b.goal.map((target,i)=>(target+1+Math.floor(Math.random()*(b.turns-(i===0?1:0))))%b.turns);
  }else if(kind==='mop'){
    // A random walk cut from a closed circuit always leaves a possible route.
    const ring=[0,1,2,3,7,11,10,6,5,9,8,4];
    const start=Math.floor(Math.random()*12),sign=Math.random()<.5?-1:1;
    b.spills=rangeOf(count).map(i=>ring[(start+i*sign+12)%12]);
    b.path=[];
  }
  return b;
}
function deskProgress(message=''){
  const b=duty.batch;
  // Work already filed stays filed. Returning after another dismissal adds
  // the new item at the end of the shift, without changing the current page.
  const completed=duty.done+(duty.kind==='mop'?b.path.length:duty.kind==='align'?b.dials.filter((v,i)=>v===b.goal[i]).length:b.n);
  sayNote(message||en(who(duty.id)+'’s shift  •  '+completed+' of '+deskLoad()+' done',
    'شیفت '+who(duty.id)+'  •  '+num(completed)+' از '+num(deskLoad())+' تا انجام شد'));
  save();
}
function deskRedo(message){
  duty.perfect=false;note(160);
  const b=duty.batch;
  b.n=0;
  if(duty.kind==='order')shuffle(b.cards);
  deskProgress(message);
}
function deskNext(){
  const {batch}=duty;
  duty.done+=batch.count;duty.batch=null;
  if(duty.done>=deskLoad()){
    const perfect=duty.perfect;duty=null;
    completeDuty(perfect);return;
  }
  officeFx('type');deskScreen();
}
function deskTest(){
  const b=duty.batch;
  const n=b.dials.filter((v,i)=>v!==b.goal[i]).length;
  if(!n){deskNext();return}
  deskRedo(en(n+' still out of line. Try again.',num(n)+' تاش هنوز جفت نشده. دوباره امتحان کن.'));
}
function deskCell(i,count,mop=false){
  const cols=mop?4:Math.min(count,3),rows=mop?3:Math.ceil(count/cols);
  const w=528/cols,h=256/rows;
  return {x:16+w*(i%cols+.5),y:13+h*(Math.floor(i/cols)+.5),w:Math.min(198,w-10),h:Math.min(183,h-10)};
}
function dutyTap(x,y){
  if(!duty?.started||duty.kind==='final'||scene!=='duty')return;
  const {id,kind,batch:b}=duty;
  if(kind==='phone'||kind==='sort'){
    const i=Math.floor((x-10)/180);
    if(i<0||i>=3||y<155||y>265||Math.abs(x-100-i*180)>82)return;
    const match=kind==='phone'?Math.floor(duty.lines[duty.done+b.n]/4):
      b.access?Math.floor(b.cards[b.n]/4):Math.floor((b.cards[b.n]-1)/30);
    if(duty.ports[i]!==match){
      deskRedo(kind==='phone'?en('Wrong extension. Everyone’s back on hold.','داخلی اشتباه بود. همه دوباره پشت خطن.'):
        b.access?en('Wrong audience. Vera used to double-check.','گیرنده اشتباه بود. ورا همیشه دوبار چک می‌کرد.'):
        en('Wrong tray. This batch came back.','جاش اشتباه بود. این دسته برگشت خورد.'));
      return;
    }
  }else{
    const mop=kind==='mop';
    const cells=mop?12:kind==='order'?b.cards.length:b.count;
    const i=Array.from({length:cells},(_,j)=>deskCell(j,cells,mop))
      .findIndex(r=>Math.abs(x-r.x)<r.w/2&&Math.abs(y-r.y)<r.h/2);
    if(i<0)return;
    if(kind==='align'){
      b.dials[i]=(b.dials[i]+1)%b.turns;officeFx('key');deskProgress();return;
    }
    if(mop){
      if(!b.spills.includes(i)||b.path.includes(i))return;
      const prev=b.path[b.path.length-1];
      if(!b.path.length?i!==b.spills[0]:Math.abs(i%4-prev%4)+Math.abs(Math.floor(i/4)-Math.floor(prev/4))!==1){
        deskRedo(en('Wet footprints! Start at the star again.','روی زمین خیس راه رفتی! دوباره از ستاره شروع کن.'));
        b.path=[];save();return;
      }
      b.path.push(i);
      if(b.path.length===b.count){deskNext();return}
      note(440+b.path.length*30);
      const stuck=b.spills.every(cell=>b.path.includes(cell)||Math.abs(i%4-cell%4)+Math.abs(Math.floor(i/4)-Math.floor(cell/4))!==1);
      deskProgress(stuck?en('Dead end. Step back to change course.','بن‌بست! یه قدم برگرد و راهتو عوض کن.'):'');return;
    }
    const value=b.cards[i];if(!value)return;
    const remaining=b.cards.filter(Boolean);
    if(value!==(id==='maya'?Math.max(...remaining):Math.min(...remaining))){
      b.cards=b.cards.map((v,j)=>v||b.filed[j]);b.filed=[];
      deskRedo(en('Out of order. The whole stack came back.','ترتیب به هم خورد. کل این دسته رو پس فرستادن.'));return;
    }
    b.filed??=[];b.filed[i]=value;b.cards[i]=0;
  }
  note(430+70*b.n);
  if(++b.n===b.count){deskNext();return}
  deskProgress();
}
function deskPhone(c,x,y,scale){
  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(reduce?0:Math.sin(t*20)*.045);
  oval(c,0,48,68,11,'#13272e66');
  poly(c,[-60,42,-46,-21,44,-21,59,42,55,47,-57,47],scarlet,ink,4);
  line(c,[-41,-13,-49,33],sun,3);
  oval(c,0,11,28,28,cream,ink,3);oval(c,0,11,10,10,teal);
  for(let i=0;i<10;i++)oval(c,19*Math.cos(i*.628),11+19*Math.sin(i*.628),3,3,ink);
  line(c,[-52,-24,-44,-48,44,-48,52,-24],ink,17);
  for(const d of [-1,1]){rect(c,52*d-15,-32,30,13,ink);line(c,[d*55,-53,d*67,-69],sun,6)}
  c.restore();
}
function deskCallArt(c){
  const id=duty.id;
  rays(c,140,142,520,24,'#fff3c626');
  c.save();c.translate(143,141);c.rotate(-.064);
  rect(c,-105,-116,225,248,ink);rect(c,-111,-122,225,248,cream,ink,4);
  c.save();c.beginPath();c.rect(-99,-109,201,179);c.clip();
  rect(c,-99,-109,201,179,pale);
  adBust(c,id,-96,-106,203,t,1,false);c.restore();
  artWords(c,who(id),0,95,32,192);
  c.save();c.rotate(-.13);
  rect(c,-123,9,246,57,'#fff6d7ec',scarlet,5);
  artWords(c,en('FIRED','اخراج شد'),0,39,39,216,scarlet);c.restore();c.restore();
  deskPhone(c,400,117,1.25);
  artWords(c,en('NOW YOUR JOB','حالا نوبت توئه'),402,208,29,264,cream);
  artWords(c,deskLabel(),402,246,26,268,sun);
}
function deskSortArt(c,b,phone){
  rect(c,16,16,528,127,ink);rect(c,13,12,528,127,cream,ink,3);
  const x=en(97,462),tx=en(349,209);
  if(phone){
    const call=duty.lines[duty.done+b.n];
    deskPhone(c,x,81,.81);
    artWords(c,en('ON THE LINE','پشت خط'),tx,47,23,304,scarlet);
    artWords(c,tr(deskLines[Math.floor(call/4)][call%4+1]),tx,95,32,345);
  }else{
    rect(c,x-60,37,120,81,pale,ink,3);
    line(c,[x-60,38,x,87,x+60,38],ink,3);oval(c,x,86,12,12,scarlet,ink,2);
    const file=b.cards[b.n];
    artWords(c,duty.id==='omar'?en('BOX','صندوق'):en('REPORT','گزارش'),tx,46,25,251,teal);
    artWords(c,b.access?tr(reportTrays[Math.floor(file/4)][file%4+1]):num(file),tx,98,b.access?37:59,278,scarlet);
  }
  duty.ports.forEach((k,i)=>{
    const x=100+i*180;
    rect(c,x-80,161,164,108,ink);rect(c,x-82,156,164,108,sun,ink,3);
    if(phone){
      oval(c,x,184,14,14,cream,ink,3);oval(c,x,184,7,7,scarlet,ink,2);
      artWords(c,tr(deskLines[k][0]),x,229,28,145);
    }else{
      rect(c,x-55,171,110,13,ink);
      artWords(c,b.access?tr(reportTrays[k][0]):en((30*k+1)+' – '+(30*k+30),num(30*k+1)+' تا '+num(30*k+30)),x,224,31,148);
    }
  });
}
function deskDialArt(c,b,i){
  const target=b.goal[i],current=b.dials[i];
  if(duty.id==='ed'){
    oval(c,target?-61:61,0,10,10,scarlet,ink,2);
    c.save();c.rotate(Math.PI*current);
    rect(c,39,-11,11,22,ink);rect(c,-46,-25,88,50,teal,ink,3);rect(c,5,-25,37,50,sun,ink,3);
    line(c,[-35,0,-17,0],cream,5);line(c,[14,0,31,0],ink,5);line(c,[23,-10,23,10],ink,5);
    c.restore();
  }else if(duty.id==='hank'){
    c.save();c.rotate(target*Math.PI/4);
    for(const d of [-1,1])line(c,[39*d,0,48*d,0],scarlet,6);
    c.restore();c.save();c.rotate(current*Math.PI/4);
    oval(c,0,0,34,34,'#8bb9b9',ink,3);oval(c,0,0,29,29,'#e1e4cf',cream,2);
    line(c,[-27,0,27,0],ink,10);c.restore();
  }else{
    c.save();c.rotate(target*Math.PI/2);burst(c,0,-41,13,6,scarlet,ink,2);c.restore();
    c.save();c.rotate(current*Math.PI/2);oval(c,0,0,28,28,sun,ink,3);
    poly(c,[0,-24,19,1,7,1,7,18,-7,18,-7,1,-19,1],teal,ink,2);c.restore();
  }
}
function dutyArt(c){
  const {id,started,kind,batch:b}=duty;
  rect(c,1,1,558,280,teal,ink,3);
  c.beginPath();c.rect(3,3,554,276);c.clip();
  if(kind==='final'){lastDutyArt(c);return}
  if(!started){deskCallArt(c);return}
  if(['phone','sort'].includes(kind)){deskSortArt(c,b,kind==='phone');return}
  const mop=kind==='mop';
  const cells=mop?12:kind==='order'?b.cards.length:b.count;
  for(let i=0;i<cells;i++){
    const {x,y,w,h}=deskCell(i,cells,mop);
    c.save();c.translate(x,y);
    rect(c,3-w/2,3-h/2,w,h,ink);rect(c,-w/2,-h/2,w,h,mop?pale:cream,ink,3);
    if(kind==='align')deskDialArt(c,b,i);
    else if(mop){
      if(b.spills.includes(i)&&!b.path.includes(i)){
        for(let j=0;j<6;j++)oval(c,Math.sin(j*2)*20,Math.cos(j*3)*9,23,16,'#794531');
        oval(c,34,-19,7,5,'#794531');
        if(b.spills[0]===i)burst(c,0,0,21,5,sun,ink,2);
      }else if(b.path.includes(i)){
        if(b.path[b.path.length-1]===i)oval(c,0,0,27,27,sun,ink,2);
        shine(c,0,0,20,teal);
      }
    }else{
      const v=b.cards[i];
      if(v){
        rect(c,-w/2+2,-h/2+2,w-4,23,scarlet);
        line(c,[-25,-h/2+14,25,-h/2+14],cream,3);
        const val=id==='june'?num(Math.floor(v/60))+':'+num(v%60).padStart(2,num(0)):id==='maya'?'$'+num(v):num(v);
        artWords(c,val,0,11,42,w-20);
      }else line(c,[-32,0,-8,23,33,-24],teal,10);
    }
    c.restore();
  }
}

// The second witness is always the person who wants the job.
const interviews={
  ben:[
    'Ben disagreed with me in one meeting. Was it really that bad?|بِن یه بار تو جلسه باهام مخالفت کرد. خیلی بد بود؟',
    'In front of everyone. Even the intern stopped taking notes.|جلوی همه! حتی کارآموز هم دیگه حرفاتون رو ننوشت.',
    'He said the software crashes. Want to see it happen?|گفت نرم‌افزار می‌پره. نشونتون بدم؟',
    'It crashed before you finished. Ben got a thank-you note.|هنوز حرفت تموم نشده بود که پرید. به بِن تشویقی دادن.'],
  ruth:[
    'Is Ruth playing chess in that photo? What time was it?|روث توی عکس داره شطرنج بازی می‌کنه؟ ساعت چند بوده؟',
    'Noon. A customer was waiting for her next move too.|دوازده. مشتری هم منتظر حرکت بعدیش بود.',
    'Her lunch break. I won in six moves.|وقت ناهارش بود. شش‌حرکتی ماتش کردم.',
    'Her lunch was approved. Yours wasn’t.|ناهار اون توی برنامه بود. شطرنج تو چی؟'],
  gus:[
    'You said Gus snapped at someone. Who was there?|گفتی گاس از کوره در رفت. کی اونجا بود؟',
    'Two customers. They heard the shouting, not the five jobs I gave him.|دو تا مشتری. فقط دادشو شنیدن، نه پنج تا کاری که ریختم سرش.',
    'Just me. I kept ringing until he cracked.|من بودم. اون‌قدر زنگ زدم تا صداش دراومد.',
    'The director hands you the bell. “Show me how you did it.”|مدیر زنگ رو داد دستت. «یه بار دیگه بزن ببینم چیکار کردی.»'],
  maya:[
    'I recognize that gold toilet. Whose budget did it come out of?|این توالت طلا برام آشناست. هزینه‌ش پای کی نوشته شده؟',
    'Maya’s. I’m sure the gold was essential to payroll.|مایا. حتماً بدون طلا نمی‌شده حقوق حساب کنه.',
    'Yours. I moved it so nobody would notice.|شما. جابه‌جاش کردم که کسی نفهمه.',
    '“So now there’s a witness.” The boss reaches for your file.|«پس یه شاهد هم داریم.» رئیس پروندهٔ خودت رو کشید جلو.'],
  frank:[
    'Frank brought in that big account. Why is your name on it?|این مشتری بزرگ رو فرانک آورده بود. چرا اسم تو پاشه؟',
    'I know someone there. They got tired of waiting for him.|آشنا دارم اونجا. از بس فرانک پیگیری نکرد، زنگ زدن به من.',
    'We split the work. He made the sale. I made the chart.|تقسیم کار کردیم. اون فروخت، من نمودار کشیدم.',
    'The boss gave Frank the account. You get to draw a new chart.|مشتری رو پس دادن به فرانک. تو هم یه نمودار دیگه بکش.'],
  ivy:[
    'Ivy showed me that sketch first. Where did you get it?|آیوی اول این طرحو نشونم داد. تو از کجا آوردیش؟',
    'She offered to “help” right after I shared my draft.|تا پیش‌نویسم رو دید گفت «می‌خوای کمکت کنم؟»',
    'She asked for a copy. I even kept her original.|گفت یه کپی بگیر. اصلشم پیش منه.',
    'Her original has a date. So does your warning.|پای اصل طرح تاریخ بود. پای اخطار تو هم هست.'],
  omar:[
    'Omar wasn’t copied on that email. You sent it, right?|اسم عمر توی رونوشت نیست. ایمیل رو تو فرستادی، آره؟',
    'Oh, I missed a name! He missed the whole meeting.|اِ، من یه اسم جا انداختم. اون که کل جلسه رو از دست داد!',
    'We can check the shredder. Both copies should still be warm.|کاغذخردکن رو بگردیم؟ دوتا نسخه‌ش هنوز گرمه.',
    'HR would like you to put the invitation back together.|منابع انسانی گفت تکه‌های دعوت‌نامه رو خودت بچسبونی.'],
  june:[
    'June says she stayed late every night. What did you see?|جون می‌گه هر شب تا دیر وقت می‌مونه. تو چی دیدی؟',
    'I was here at nine. Her chair was here too. That was it.|من ساعت نُه اینجا بودم. صندلیش هم بود. خودش نه.',
    'She stayed to cover my shifts. I told her to come in late.|جای منم موند. خودم بهش گفتم دیرتر بیاد.',
    'HR checks the schedule. Your chair was empty for a week.|منابع انسانی شیفت‌ها رو چک کرد. صندلی خودت یه هفته خالی بوده.'],
  hank:[
    'He fixed it. Why did you send me six photos of one screw?|درستش کرده که. چرا شیش تا عکس از یه پیچ فرستادی؟',
    'Six angles. Want a customer to post the seventh?|از شیش زاویه. فکر کن مشتری همینو بذاره توی نقدش.',
    'I needed something to show you. The radio sounds great.|بالاخره باید یه چیزی نشونتون می‌دادم. صداش که عالیه.',
    '“Great. We’ll play that back when we promote him.”|«عالیه. همین حرفتو روز ترفیعش پخش می‌کنیم.»'],
  rose:[
    'You know the customer? Did he ask to switch reps?|مشتری رو می‌شناسی؟ خودش خواست کارش رو از رُز بگیریم؟',
    'He asked for someone who picks up. I’m free.|گفت یکی رو می‌خوام که گوشی برداره. منم که بیکارم.',
    'I called him back six times. Then he asked me to stop.|شیش دفعه بهش زنگ زدم. گفت دیگه زنگ نزن.',
    'He called back. His complaint has your name on it.|زنگ زد. شکایتش از خودت بود.'],
  ed:[
    'I asked you to help Ed with his pitch. How did you end up on stage?|قرار بود تو ارائه به اِد کمک کنی. چطور شد خودت رفتی رو صحنه؟',
    'He went quiet. I stepped in to save the meeting.|ساکت شد. مجبور شدم جلسه رو جمع کنم.',
    'He had plenty to say. I just kept his mic off.|حرف که زیاد داشت. میکروفنشو روشن نکردم.',
    '“Next time you can run the cables.” That’s a demotion.|«دفعهٔ بعد تو سیم‌ها رو جمع کن.» تبریک، تنزل مقام گرفتی.'],
  vera:[
    'She’s quiet in the company chat. Did she send those reports?|توی گروه شرکت صدای ورا درنمیاد. گزارش‌ها رو فرستاد؟',
    'You saw how often I had to tag her in front of everyone.|خودتون دیدین چند بار مجبور شدم جلوی همه تگش کنم.',
    'All three. She sent them privately before I asked.|هر سه‌تا رو خصوصی فرستاد. قبل از اینکه بپرسم.',
    'HR checked the timestamps. You were the one holding things up.|ساعت پیام‌ها رو دیدن. کار معطل خودت بوده.']
};
// A missing colleague changes who can corroborate a story.
const followUps={
  frank:['rose',
    'Since Rose left, Frank’s customers keep asking us to stop calling. Why?|از وقتی رُز رفت، مشتری‌های فرانک هی می‌گن دیگه زنگ نزنین. چرا؟',
    'I was checking on his accounts. They sounded furious with him.|من فقط داشتم پیگیری می‌کردم. از دست فرانک کفری بودن.',
    'I called every hour. Rose used to stop me after one.|هر ساعت زنگ زدم. قبلاً رُز بعدِ بار اول جلومو می‌گرفت.',
    'The boss calls the customer. “Yes, that’s the voice.”|رئیس به مشتری زنگ زد. «آره خودشه، صداشو شناختم!»'],
  maya:['frank',
    'Maya wants Frank’s old salary. Who told her she was underpaid?|مایا حقوق فرانک رو می‌خواد. کی بهش گفته داره کم می‌گیره؟',
    'She does the payroll. Imagine what she’s told everyone else.|فیش حقوقی همه دستشه. فکر کن به بقیه چی گفته!',
    'Me. I said she’d make twice as much next door.|من. بهش گفتم شرکت بغلی دو برابر می‌ده.',
    '“Very generous. We’ll take the difference out of your pay.”|«چه دست‌ودل‌بازی! مابه‌التفاوتش رو از حقوق خودت کم می‌کنیم.»'],
  vera:['omar',
    'Omar and Vera joked around at lunch. You called that a conflict of interest?|عمر و ورا سر ناهار بگو‌بخند داشتن. چرا نوشتی «تعارض منافع»؟',
    'I didn’t want to write “office romance” in an official report.|روم نشد توی گزارش رسمی بنویسم «با هم رابطه دارن».',
    'I laughed too. We all did. It was a joke about HR.|منم خندیدم. همه خندیدیم. جوکش راجع به منابع انسانی بود.',
    '“Go on. Tell us the joke.” The door clicks shut.|«خب، جوکش رو واسه ما هم تعریف کن.» صدای قفل در اومد.'],
  june:['ruth',
    'With Ruth gone, two teams want June. Why is she still waiting for a transfer?|بعد از رفتن روث دوتا تیم جون رو می‌خوان. چرا هنوز منتقل نشده؟',
    'Both managers told her to ask the other one. She’s made no progress.|هر مدیر گفت اول از اون یکی اجازه بگیر. می‌بینین؟ باز کارشو پیش نبرده.',
    'I booked both meetings at ten thirty. In different buildings.|هر دو جلسه رو انداختم ده‌ونیم. تو دوتا ساختمون مختلف.',
    'HR volunteers you to run between buildings.|منابع انسانی تو رو داوطلب کرد بین دو ساختمون بدوی.'],
  ivy:['ed',
    'Ed’s gone. Did Ivy use my automatic drawing machine? It’s for managers only.|اِد که رفت. آیوی از دستگاه طراحی خودکار من استفاده کرده؟ واسه کارمندا ممنوعه.',
    'She asked why only managers can use it. In front of the intern.|جلوی کارآموز پرسید چرا فقط مدیرا اجازه دارن.',
    'No. I saw it draw your entire presentation, though.|نه. ولی دیدم کل ارائهٔ شما رو همون دستگاه کشید.',
    'The machine prints your warning. The director signs it.|دستگاه اخطارت رو چاپ کرد. مدیر فقط امضا زد.'],
  gus:['hank',
    'You hugged Gus after Hank left. Now he says you ignore him all day.|وقتی هنک رفت دیدم گاس رو بغل کردی. پس چرا می‌گه تمام روز محلش نمی‌ذاری؟',
    'I always say hello when you’re around. You’ve seen it yourself.|جلوی شما که همیشه سلام و احوالپرسی می‌کنم. خودتون دیدین.',
    'That was for the farewell photo. You were holding the camera.|واسه عکس خداحافظی بود. دوربین دست خودتون بود.',
    'The director checks the next photo. You’re wiping your hand.|مدیر عکس بعدی رو دید. داشتی دستت رو پاک می‌کردی.']
};
let pitch=null;
function openInterview(){
  const d=departments[floorIndex],after=followUps[person.id];
  const story=evidence[person.id]==='scheme'?schemeInterview():evidence[person.id]==='tape'?tapeInterview():
    filedObjection()?objections[person.id]:
    after&&progress[after[0]]===3?after.slice(1):interviews[person.id];
  const script=story.map(line=>tr(line.split('|')));
  pitch={good:Math.random()<.5?0:1};
  panel('interview',who(d.manager),en('“'+script[0]+'”','«'+script[0]+'»'));
  for(let i=0;i<2;i++){
    btn('reply'+i,script[i===pitch.good?1:2],()=>{
      if(i===pitch.good){openBoss();return}
      rejectCase(script[3]);
    },false);
  }
}
function interviewArt(c){
  const dept=departments[floorIndex];
  rect(c,0,0,560,282,dept.color,ink,4);
  c.save();c.beginPath();c.rect(5,5,550,271);c.clip();
  for(let i=0;i<12;i++)rect(c,0,i*22,560,8,'#fff7d223');
  const m=lang==='fa'?-1:1;
  if(m<0){c.translate(560,0);c.scale(-1,1)}
  adBust(c,'you',-15,8,248,t,1,true);
  adBust(c,dept.manager,324,4,255,t,-1);
  rect(c,-3,218,570,68,'#9d5636',ink,4);
  rect(c,167,163,226,114,ink,ink,4);
  rect(c,172,168,216,99,'#b6bb9f',cream,2);
  for(const x of [221,339]){
    oval(c,x,214,38,38,ink,cream,2);
    for(let j=0;j<3;j++){
      const r=j*2*PI/3+(reduce?0:t*2.1);
      oval(c,x+Math.cos(r)*20,214+Math.sin(r)*20,9,9,pale);
    }
    oval(c,x,214,5,5,sun);
  }
  oval(c,280,213,10,10,reduce||Math.sin(t*6)>-.4?scarlet:cream,ink,3);
  c.restore();
  rect(c,204,12,152,127,cream,ink,4);
  adBust(c,person.id,222,14,114,t,1);
  rect(c,204,103,152,36,ink);
  artWords(c,who(person.id),280,121,23,141,cream);
}

// Four different employees per run lodge a complaint before you get to the manager.
// The ordinary evidence is still usable, but their objection changes what will convince the manager.
const objections={
 ben:[
  'Ben says you waited for him to stop smiling. Did you?|بِن می‌گه وایسادی تا لبخندش محو شه. درسته؟',
  'You asked for a candid photo. I let him relax.|گفتین عکس طبیعی باشه. گذاشتم راحت باشه.',
  'Happy people don’t mind a second photo. Want the other twelve?|آدم خوشحال که از عکس بدش نمیاد. اون دوازده‌تای دیگه رو ببینین؟',
  'Twelve smiles. One complaint. The complaint is about you.|دوازده تا لبخند. یه شکایت. اونم از تو.'],
 maya:[
  'Maya sent us a carbon copy. There’s a signature on it.|مایا نسخهٔ کاربن رو آورده. این یکی امضا داره.',
  'She keeps a spare set of books? Interesting.|یعنی یه دفتر حساب دیگه هم داره؟ جالبه.',
  'Let’s compare the signatures. Is that your gold pen?|بیاین امضاها رو مقایسه کنیم. این خودکار طلای شما نیست؟',
  'It is. Now it’s signing your warning.|خودشه. حالا داره اخطار تو رو امضا می‌کنه.'],
 frank:[
  'Frank called his client. They remember him. They don’t remember you.|فرانک به مشتری زنگ زد. اونو یادشونه، تو رو نه.',
  'Of course. Who forgets waiting six weeks for a call?|معلومه. کی شیش هفته انتظار واسه یه تماس رو یادش می‌ره؟',
  'Put us both on the line. They’ll recognize my voice.|دوتامون رو وصل کنین. صدام رو می‌شناسن.',
  'They did. You sold them the wrong radio.|شناختن. تو همونی که رادیو رو اشتباهی فرستادی.'],
 rose:[
  'Rose wants a technician. Both phones went quiet right after you left.|رز تعمیرکار خواسته. جفت تلفنا درست بعد از رفتن تو قطع شدن.',
  'She waited until she lost the client to mention it?|تازه بعد از اینکه مشتری رو پروند یادش افتاد بگه؟',
  'The technician can tell you who answered last.|تعمیرکار می‌تونه بگه آخرین بار کی گوشی رو برداشت.',
  'It was Rose. You were the last one at the switchboard.|رز گوشی رو برداشت. تو آخرین نفری بودی که به سیم‌ها دست زدی.'],
 vera:[
  'Vera kept the delivery receipts. All three have your name on them.|ورا رسید هر سه گزارش رو نگه داشته. اسم تو روی هر سه‌تاشه.',
  'Exactly. Why does the whole team have to go through me?|دقیقاً. چرا کل تیم باید از من پیگیری کنه؟',
  'Look how fast she replied after I tagged her.|ببینین وقتی تگش کردم چقدر سریع جواب داد.',
  'All three receipts are dated before your first reminder.|تاریخ رسیدها مال قبل از اولین پیگیریته.'],
 omar:[
  'Omar filed a complaint. No invitation, no meeting. Fair?|عمر شکایت کرده. دعوتش نکردین، اونم نیومده. حق نداره؟',
  'He knew it was meeting eight. He runs the mailing list.|می‌دونست جلسهٔ هشته. فهرست گیرنده‌ها دست خودشه.',
  'I sent three. I can show you every address.|سه تا فرستادم. تک‌تک آدرسا رو نشونتون می‌دم.',
  'HR found the fourth address in your drafts.|منابع انسانی آدرس چهارم رو توی پیش‌نویسات پیدا کرد.'],
 june:[
  'June saved a message from you. It says ten thirty.|جون پیامت رو نگه داشته. نوشته ده و نیم.',
  'That’s when we wrap up. She missed the whole thing.|اون ساعت تموم می‌شه. کل جلسه رو از دست داده.',
  'She must have asked for a later start. Call her back.|حتماً خودش خواسته دیرتر بیاد. بهش زنگ بزنین.',
  'She plays the rest of your message on speaker.|بقیهٔ پیامت رو برای همه پخش کرد.'],
 ruth:[
  'Ruth says you were her opponent. Why aren’t you in the photo?|روث می‌گه تو حریفش بودی. پس چرا توی عکس نیستی؟',
  'Someone had to take the picture. She didn’t even look up.|بالاخره یکی باید عکس می‌گرفت. حتی سرشم بالا نیاورد.',
  'Check the reflection in the coffee pot. I was standing.|عکس من تو قهوه‌جوش افتاده. سر پا بودم.',
  'You were standing to move your knight.|پا شدی که اسبت رو حرکت بدی.'],
 hank:[
  'Hank’s repair works. He says you kept interrupting.|تعمیر هنک جواب داده. می‌گه تو مدام وسط کارش می‌پریدی.',
  'I asked about the screw. It’s still crooked.|دربارهٔ اون پیچ پرسیدم. هنوزم کجه.',
  'I have a list of everything he couldn’t answer.|فهرست سؤالایی که جواب نداد پیشمه.',
  'A list of interruptions. Hank thanks you for the evidence.|فهرست مزاحمت‌ها. هنک بابت مدرک ازت تشکر کرد.'],
 ivy:[
  'Ivy brought in her notebook. Every sketch is in there.|آیوی دفترش رو آورده. همهٔ اتودها توشه.',
  'So she had my design for weeks and never said a word?|یعنی چند هفته طرح من دستش بوده و به روی خودش نیاورده؟',
  'My number is on the final copy. Compare the dates.|روی نسخهٔ آخر کد منه. تاریخ‌ها رو مقایسه کنین.',
  'She drew it three months before you joined.|سه ماه قبل از استخدام تو کشیده بودش.'],
 ed:[
  'Ed wants to show us the demo himself. Why did you take over?|اِد می‌خواد خودش نمونه رو نشون بده. چرا جاش حرف زدی؟',
  'He asked me to. You saw him hand me the mic.|خودش خواست. دیدین میکروفن رو داد به من.',
  'Ask him to switch it on. I bet he can’t.|بگین روشنش کنه. شرط می‌بندم نمی‌تونه.',
  'He kept the batteries. You hear your name on the radio.|باتریا دستش بود. اسم خودت رو از رادیو شنیدی.'],
 gus:[
  'Gus saved all five orders. You signed every one.|گاس هر پنج سفارش رو نگه داشته. امضای تو پای همه‌شونه.',
  'So he knew five people were waiting and went for coffee?|یعنی می‌دونست پنج نفر منتظرن و رفت قهوه بخوره؟',
  'Check the times. He had the entire morning.|ساعت‌ها رو ببینین. کل صبح وقت داشت.',
  'Five orders in one minute. A company record for making trouble.|پنج سفارش تو یه دقیقه. سریع‌ترین دردسر شرکتی.']
};
function filedObjection(){return order.indexOf(person.id)%3===1}

// Location labels never tell the player which lead will pay off.
const stationNames={
  copy:['Copy room','اتاق کپی'],files:['Archive','بایگانی'],phone:['Switchboard','مرکز تلفن'],
  clock:['Time clock','ساعت'],desk:['Outbox','کارتابل'],coffee:['Coffee break','قهوه‌جوش'],
  work:['Your desk','میز تو']
};
const tips={
  ben:['The boss counts smiles in every staff photo. He has a chart.|رئیس توی هر عکس تعداد لبخندها رو می‌شمره. نمودارم داره.',
    'Ben put his complaint in writing. Pity the printer cuts words off.|بِن حرفشو کتبی زده. حیف که چاپگر بعضی کلمه‌ها رو می‌خوره.'],
  frank:['That sales chart has two name tags. One of them is mine.|پای نمودار فروش دوتا اسمه. یکیش مال منه.',
    'The quotas go to print at noon. Frank thinks his is doable.|ظهر قراره هدف فروشا چاپ شه. فرانک فکر می‌کنه از پس مال خودش برمیاد.'],
  rose:['The customer has the right number. Where does it ring?|شماره‌ای که مشتری گرفته درسته. حالا کجا زنگ می‌خوره؟',
    'One irate customer. A whole stack of blank complaint forms.|یه مشتری عصبانی. یه عالمه فرم سفید شکایت.'],
  maya:['Payroll keeps the receipts. The boss keeps the gold.|رسیدا دست حسابداریه. طلاها پیش رئیس.',
    'Maya has a signed original. The boss only reads copies.|مایا اصل برگه رو با امضا داره. رئیس فقط کپی می‌خونه.'],
  june:['Everyone checks the time before the meeting. June still trusts me.|همه قبل جلسه ساعتو چک می‌کنن. جون هنوز به من اعتماد داره.',
    'HR wants a pattern. Her time sheet has exactly one red mark.|منابع انسانی دنبال تکرار تخلفه. تو کارکردش فقط یه روز قرمزه.'],
  ruth:['Look closely. Something in that shot proves it’s her break.|خوب نگاه کن. یه چیزی توی کادر هست که معلوم می‌کنه وقت استراحتشه.',
    'HR trusts the attendance book more than eyewitnesses.|منابع انسانی حرف دفتر حضور و غیاب رو بیشتر از شاهد عینی قبول داره.'],
  vera:['Three reports in my inbox. Nobody else can see them.|سه تا گزارش توی کارتابل منه. هیچ‌کس دیگه نمی‌بیندشون.',
    'A good rumor gets worse with every copy.|اینجا از هر شایعه یه کپی می‌گیرن. هر بارم بدتر از قبلی.'],
  omar:['Meeting #8 has a mailing list. I need a room full of witnesses.|جلسهٔ هشت یه فهرست گیرنده داره. به شاهد هم احتیاج داریم.',
    'Paper invitations go through the archives. That’s where they keep the shredder.|دعوت‌نامه‌های کاغذی می‌رن بایگانی. کاغذخردکنم همون‌جاست.'],
  hank:['He’s doing a delicate repair. He never ignores a question.|مشغول یه تعمیر ظریفه. هیچ سؤالی رو هم بی‌جواب نمی‌ذاره.',
    'The inspection photos are on file. The director hates crooked lines.|عکسای بازرسی بایگانی شدن. مدیر از خط کج بدش میاد.'],
  ed:['Last year’s catalog is still in the copier.|کاتالوگ پارسال هنوز توی دستگاه کپیه.',
    'His sales pitch is on his desk. He asked me to help him present it.|متن ارائه روی میزشه. یکی رو می‌خواد که تو حرف زدن کمکش کنه.'],
  gus:['Work orders are piling up. The coffee can wait.|سفارشای کار دارن تلنبار می‌شن. قهوه فعلاً صبر می‌کنه.',
    'He gets one sip between bells. Usually.|معمولاً بین دو تا زنگ فرصت داره یه قلپ بخوره.'],
  ivy:['Ivy left her original on the glass. Four loose pieces.|آیوی اصل طرحش رو روی شیشه جا گذاشته. چهار تیکه‌ست.',
    'Designs get filed under a staff number. I’ve got one too.|طرحا با کد پرسنلی ثبت می‌شن. منم کد دارم.']
};
// A second route. On some runs a coworker has already filed a recorded
// objection. After a failed interview they always answer the charge on tape.
// Full statement, damaging excerpt, harmless excerpt, charge, cover story.
const tapes={
 ben:[
  'I’d walk out today if I didn’t have a whole line of customers counting on me.|اگه این همه مشتری منتظرم نبودن، همین امروز می‌رفتم.',
  'I’d walk out today|همین امروز می‌رفتم','a whole line of customers counting on me|این همه مشتری منتظرم','Flight risk|قصد استعفا',
  'He said it at his desk. His coat was on.|پشت میزش گفت. پالتوشم تنش بود.'],
 omar:[
  'I skip meetings when I’m told to cover reception. Ask HR.|وقتی می‌گن پذیرش با منه، جلسه‌ها رو می‌پیچونم. از منابع انسانی بپرس.',
  'I skip meetings|جلسه‌ها رو می‌پیچونم','Ask HR|از منابع انسانی بپرس','Skipping meetings|غیبت عمدی',
  'He even used the plural. Meetings.|خودشم جمع بست. گفت جلسه‌ها.'],
 ruth:[
  'I play chess at work during my ten minutes off. The boss taught me.|سر کار شطرنج بازی می‌کنم، توی ده دقیقه استراحتم. رئیس یادم داده.',
  'I play chess at work|سر کار شطرنج بازی می‌کنم','The boss taught me|رئیس یادم داده','Games on the clock|بازی سر کار',
  'She put a customer on hold. It was her move.|مشتری رو پشت خط گذاشت. نوبت حرکتش بود.'],
 frank:[
  'I gave the account away to help the new guy get his first sale.|مشتریمو دادم رفت، که پسرهٔ تازه‌کار اولین فروششو بزنه.',
  'I gave the account away|مشتریمو دادم رفت','his first sale|اولین فروششو','Losing clients|پروندن مشتری',
  'I had to take the account. For the company, obviously.|مجبور شدم مشتری رو بگیرم. واسه شرکت دیگه.'],
 vera:[
  'I stopped reporting in public when HR asked us to protect salaries.|دیگه گزارش نمی‌دم توی گروه، از وقتی گفتین حقوقا محرمانه‌ست.',
  'I stopped reporting|دیگه گزارش نمی‌دم','protect salaries|حقوقا محرمانه‌ست','Missing reports|گزارش گمشده',
  'She said it after I asked for all three.|بعد از اینکه هر سه‌تاش رو خواستم اینو گفت.'],
 hank:[
  'I broke the radio down into parts to fix it for free.|گفتن رادیو رو خراب کردم ولی من مجانی درستش کردم.',
  'I broke the radio|رادیو رو خراب کردم','to fix it for free|مجانی درستش کردم','Damaged goods|خرابی دستگاه',
  'Those were his exact words. Right in front of the customer.|عین حرف خودشه. جلوی خود مشتری.'],
 ed:[
  'I borrowed the idea of a live demo from the director. He asked me to try it.|ایده رو قرض گرفتم، منظورم اجرای زنده‌ست. پیشنهاد خود مدیر بود.',
  'I borrowed the idea|ایده رو قرض گرفتم','a live demo|اجرای زنده','Borrowed idea|طرح قرضی',
  'I thought you’d want to know before you pay for it twice.|گفتم قبل از اینکه دوبار پولش رو بدین بدونین.'],
 rose:[
  'I let it ring while I was helping a customer who couldn’t hear me.|گذاشتم زنگ بخوره، داشتم به یه مشتری کم‌شنوا کمک می‌کردم.',
  'I let it ring|گذاشتم زنگ بخوره','helping a customer|به یه مشتری کم‌شنوا کمک می‌کردم','Ignored a call|بی‌محلی به مشتری',
  'Our best client was on the other end.|بهترین مشتریمون اون طرف خط بود.'],
 june:[
  'I was late for dinner every night this week because I stayed to help you.|هر شب این هفته دیر رسیدم به شام، چون موندم بهت کمک کنم.',
  'I was late|دیر رسیدم','I stayed to help you|موندم بهت کمک کنم','Poor timekeeping|بی‌نظمی',
  'Every day this week. I wrote it down.|هر روز این هفته. یادداشت کردم.'],
 maya:[
  'I hid the bill in my drawer until the boss could sign it.|صورت‌حساب رو قایم کردم توی کشوم تا رئیس وقت کنه امضاش کنه.',
  'I hid the bill|صورت‌حساب رو قایم کردم','the boss could sign it|رئیس وقت کنه امضاش کنه','Hidden costs|پنهان‌کاری مالی',
  'She kept it in a private drawer. Under lock and key.|توی کشوی خودش بود. درشم قفل کرده بود.'],
 ivy:[
  'I copied the logo for the boss. He wanted two prints of my design.|لوگو رو کپی کردم واسه رئیس. گفته بود دوتا چاپ از طرحم می‌خواد.',
  'I copied the logo|لوگو رو کپی کردم','two prints of my design|دوتا چاپ از طرحم','Plagiarism|کپی‌کاری',
  'I put the two prints side by side. Identical.|دوتا چاپ رو گذاشتم کنار هم. مو نمی‌زد.'],
 gus:[
  'I yelled at a customer to warn him about the wet floor.|سر مشتری داد زدم که حواسش به زمین خیس باشه.',
  'I yelled at a customer|سر مشتری داد زدم','the wet floor|زمین خیس','Bad manners|بدرفتاری',
  'So loud even the people in Sales heard it.|اون‌قدر بلند که توی فروش هم شنیدن.']
};
function tapeText(i){return tr(tapes[person.id][i].split('|'))}
function tapeInterview(){
  const s=tapes[person.id];
  return ['Is that the whole recording? I’m told you left something out.|همهٔ نوار همینه؟ همکارت می‌گه یه تیکه‌ش نیست.',
    s[4],'The rest makes them look good. I figured you were busy.|بقیه‌ش به نفعش بود. گفتم شما سرتون شلوغه.',
    'They found the original. Your coworker filed a complaint against you.|اصل نوار پیدا شد. همکارت از خودت شکایت کرد.'];
}
function openTape(){
  officeFx('tape');
  panel('tape',en('On the record','حق دفاع'),who(person.id)+en(' called to complain about you. Which clip goes on file?',' ازت شکایت کرده. کدوم تیکه از تماسش بره تو پرونده؟'));
  sayNote(en('“'+tapeText(0)+'”','«'+tapeText(0)+'»'));
  shuffle([1,2]).forEach((k,i)=>btn('clip'+i,tapeText(k),()=>{
    if(k===2){rejectCase(en('The whole recording went to HR. Your coworker says you set this up.','کل نوار رسید دست منابع انسانی. همکارت گفته اینا همه زیر سر توئه.'),'tape');return}
    advance('tape');
  },false));
}
function rejectCase(why,source=evidence[person.id]||'main'){
  const id=person.id;rejected[id]=source;step=progress[id]=1;delete evidence[id];
  planStops();updateBrief();
  panel('rejected',en('Complaint dismissed','شکایت رد شد'),why);
  if(strike(why))return;
  sayNote(en('“I’ve heard that one. Come back with different evidence.”','«اینو که شنیدم. اگه مدرک دیگه‌ای داری بیار.»'));
  btn('regroup',en('Back to the office','برگردم دفتر'),closeScene);
  btn('otherCase',en('Another coworker','یه همکار دیگه'),openStaff,false);
}
let leads=[],pinned='',visibleLead=null;
function station(p){
  if(p.key==='target')return who(person.id);
  if(p.puzzle==='boss')return who(departments[floorIndex].manager);
  return tr(stationNames[p.key]);
}
function setLeads(){
  pinned='';leads=[];visibleLead=null;
  if(step===3)return;
  const main=tasks[step],id=person.id,done=rejected[id];
  if(step>=2||tracking==='work'){
    leads=[{...main,key:main.puzzle}];return;
  }
  const spots=officeSpots(),key=person.tasks[step][0];
  const blocked=watchLog[id]?.drop;
  const tape=step===1&&(done==='main'||done==='scheme'||!done&&filedObjection());
  const seenKey=id+step+(done||'');
  const extra=['files','desk','coffee','clock','copy','phone'];
  const start=(order.indexOf(id)+step*3)%extra.length;
  if(step===0||done!=='main'&&blocked!=='main')leads.push({...main,key,kind:'main'});
  if(step===1&&done!=='scheme'&&blocked!=='scheme'){
    const alt=schemeSpot(id);
    leads.push({...spots[alt],key:alt,kind:'scheme',puzzle:'scheme'});
  }
  if(tape)leads.push({...spots.phone,key:'phone',kind:'tape'});
  if(step===1)markWatch();
  if(!step)for(const k of extra.slice(start).concat(extra.slice(0,start))){
    if(leads.length>=2)break;
    if(k===key||leads.some(p=>range(p,spots[k])<208))continue;
    leads.push({...spots[k],key:k,kind:'tip',seenKey,visited:!!visits[seenKey]});
  }
  leads.sort((a,b)=>(a.u-a.v)-(b.u-b.v));
  // Allow a third station for a recorded objection, and keep hit circles separate.
  leads.forEach((p,i)=>{
    p.number=i+1;
    for(const q of leads)if(q!==p)p.reach=Math.min(p.reach,range(p,q)/2-2);
  });
}
function localLead(){
  if(home||step===3)return null;
  return leads.find(p=>range(actor,p)<=p.reach);
}
function inspectTip(p){
  p.visited=true;visits[p.seenKey]=true;save();
  const id=person.id;
  const clue=tr(tips[id][step].split('|'));
  panel('tip',station(p),clue,false);
  btn('keepLooking',en('Keep looking','بگردم ببینم'),closeScene);
  btn('tipMap',en('Office map','نقشهٔ شرکت'),openMap,false);
}
function lastDutyLine(){
  return en('HR needs one signature for all twelve jobs. The pen’s on my desk.','منابع انسانی واسه هر دوازده تا کار فقط یه امضا می‌خواد. خودکار رو میزم آماده‌ست.');
}
function leadLine(){
  const id=person.id,via=evidence[id]==='tape';
  if(step===3)return tr(person.lines[5]);
  if(tracking==='work'&&!inbox.length)return en('Shift complete','شیفت تموم شد');
  if(lastShift())return lastDutyLine();
  if(tracking==='work')return who(inbox[0])+'  •  '+tr(leftovers[inbox[0]])+'  •  '+deskLabel();
  if(step===2&&evidence[id]==='scheme')return schemeLine();
  if(step===1&&watchLog[id]?.drop&&!rejected[id])return en('“They locked the door behind you. Got another plan?”','«تا رفتی در رو قفل کردن. فکر دیگه‌ای داری؟»');
  if(step===2&&filedObjection()&&!via)return en('Too late. '+who(id)+' reported me first. I’d better have a good story.','دیر رسیدم. '+who(id)+' زودتر از من شکایت کرده. الان باید خودمو جمع کنم.');
  if(step===2&&via)return en('Funny how much worse it sounds when I cut it short.','چه جالب. نوار که کوتاه می‌شه، حرفش چقدر بدتر می‌شه.');
  if(['main','scheme'].includes(rejected[id]))return en('“I called HR about you. This time it’s on tape.”','«زنگ زدم ازت شکایت کردم. این دفعه صدام ضبط شده.»');
  if(rejected[id]==='tape')return en('“'+tr(person.lines[1])+'”','«'+tr(person.lines[1])+'»');
  const line=tr(person.lines[step]);
  return step===1?en('“'+line+'”','«'+line+'»'):line;
}
function openMap(){
  if(step===3||home)return;
  panel('map',en('Office map','نقشهٔ شرکت'),en('You’re in ','اینجایی، ')+floorName(zoneOf(actor))+
    '   •   '+(tracking==='work'?en('Your desk','میز تو'):who(person.id))+' / '+floorName(zoneOf(leads[0])));
  const watched=leads.find(p=>p.eyes);
  sayNote(watched?en(who(watched.eyes)+' is watching spot '+watched.number+'. Pin a spot and walk there.','حواس '+who(watched.eyes)+' به جای شمارهٔ '+num(watched.number)+' هست. یه جا رو انتخاب کن و خودت برو.'):en('You’re the yellow dot. Pin a spot and follow the trail.','نقطهٔ زرد تویی. یه جا رو علامت بزن و رد نشونه‌ها رو بگیر.'));
  leads.forEach((p,i)=>{
    const b=btn('spot'+i,(p.number?num(p.number)+'  •  ':'')+station(p)+(p.visited?'  ✓':''),()=>{
      pinned=p.key;closeScene();
    },false);
    if(p.eyes)b.className+=' watched';
    b.setAttribute('aria-pressed',pinned===p.key);
  });
  if(step===1&&tracking==='case'&&leads.some(p=>p.kind==='main'))btn('askHint',en('Eavesdrop','گوش وایسا'),()=>{
    sayNote(tr(tips[person.id][1].split('|')));
  },false);
  if(pinned)btn('clearPin',en('Clear pin','حذف نشون'),()=>{pinned='';closeScene()},false);
}
function mapArt(c){
  rect(c,0,0,560,282,ink);pattern(c,2,2,556,278,'#67828344',9,1.4);
  const xy=(u,v)=>[280+(u-v)*.168,13+(u+v)*.082];
  for(let i=0;i<4;i++){
    const color=departments[i]?.color||'#91571c';
    const {u,v}=zonePoint(i,0,0);
    const path=[...xy(u,v),...xy(u+780,v),...xy(u+780,v+780),...xy(u,v+780)];
    poly(c,path,color,cream,3);
  }
  for(const f of fixtures){
    const [x,y]=xy(f.u,f.v);oval(c,x,y,8,4,'#14293266');
  }
  for(let i=0;i<4;i++){
    const {u,v}=zonePoint(i,390,390),[x,y]=xy(u,v);
    const q=leads.some(p=>zoneOf(p)===i);
    const a=zoneOf(actor)===i;
    const labelY=(q||a)?[19,85,85,257][i]:y;
    rect(c,x-59,labelY-15,118,30,ink,cream,1.4);artWords(c,floorName(i),x,labelY+1,22,108,cream);
  }
  const [x,y]=xy(actor.u,actor.v);
  oval(c,x,y,16,16,sun,ink,3);oval(c,x,y,6,6,ink);
  const pins=[];
  for(const p of leads){
    const [a,b]=xy(p.u,p.v);
    let px=a,py=b;
    if(Math.hypot(px-x,py-y)<33)px+=px<x?-34:34;
    if(pins.some(q=>Math.hypot(q[0]-px,q[1]-py)<36))py+=py>150?-35:35;
    pins.push([px,py]);
    if(a!==px||b!==py)line(c,[a,b,px,py],cream,3);
    oval(c,px,py,17,17,pinned===p.key?sun:cream,ink,3);
    artWords(c,p.number?num(p.number):'!',px,py+1,24,27,scarlet);
    if(p.eyes)watchEye(c,px+14,py<66?14+py:py-13);
  }
}

// A different stunt changes the charge, the conversation and the manager's verdict.
let scheme;
const {schemeSpot,schemeClaim,schemeLine,schemeVerdict,schemeInterview,openScheme,schemeArt,schemeTap}=(()=>{
  const stories={
    ben:['desk','Any objections?|کسی مخالفه؟',
      'One spot left on the agenda. What’ll make Ben say no to the boss in front of everyone?|یه جا تو دستور جلسه مونده. کاش بِن جلوی همه با رئیس مخالفت کنه.',
      'Defying the boss|مخالفت با رئیس','Ben said no. The intern actually gasped.|بِن گفت نه. کارآموز از ترس خودکارشو انداخت.',
      'He can disagree from home. Permanently.|می‌تونه از خونه مخالفت کنه. واسه همیشه.',
      'Did everyone hear Ben say no?|همه شنیدن بِن گفت نه؟',
      'Even the intern stopped clapping.|حتی کارآموز هم دست از تشویق کشید.',
      'I made sure it was the one thing he hates.|عمداً همون یه بحثی رو پیش کشیدم که ازش متنفره.',
      'Your name was at the bottom of the agenda. Now it’s at the top.|اسمت پای دستور جلسه بود. حالا خودت شدی موضوع اول جلسه.',
      'They agree. They even shook hands.|هم‌نظرن. با هم دست هم دادن.'],
    frank:['coffee','An old friend|یه آشنای قدیمی',
      'I know the buyer who ordered over 500 radios. One favor for an old friend sounds innocent enough.|با اونی که بالای ۵۰۰ تا رادیو خریده آشنام. یه دونه سفارش واسه رفیق قدیمی که عیبی نداره.',
      'Lost a major client|پروندن مشتری بزرگ','Frank kept the small orders. I kept my old friend.|سفارشای کوچیک مال فرانک. دوست قدیمیم مال من.',
      'He can lose clients somewhere else.|از این به بعد بره مشتریای یه جای دیگه رو بپرونه.',
      'Why did the buyer ask for you?|چرا خریدار تو رو خواسته؟',
      'We go way back. He got tired of waiting for Frank.|رفیق قدیمیمه. از بس منتظر فرانک موند خسته شد.',
      'I know his name from the order slip.|اسمشو از رو فاکتور خوندم.',
      'That’s the dog’s name. It’s a pet shop.|اون اسم سگه بود. مشتری پت‌شاپه.',
      'Frank brought the original orders. Awfully organized.|فرانک اصل سفارش‌ها رو آورد. چه بد که این‌قدر منظمه.'],
    rose:['clock','A friendly reminder|یه یادآوری دوستانه',
      'The client naps from 1 to 3 PM. Imagine getting a call from Rose right in the middle.|مشتری از یک تا سه می‌خوابه. فکر کن رُز درست وسط خوابش زنگ بزنه.',
      'Upset a customer|شاکی کردن مشتری','He woke up. Rose lost the account. I’m wide awake.|مشتری بیدار شد. رُز مشتریشو از دست داد. خواب از سر منم پرید.',
      'Let her sleep in tomorrow. And the day after.|بذار فردا تا ظهر بخوابه. پس‌فردا هم همین‌طور.',
      'Who scheduled that callback?|کی ساعت تماس رو تعیین کرد؟',
      'Her name’s on it. I was busy calming him down.|اسم خودش روشه. من داشتم آرومش می‌کردم.',
      'Me. I thought he’d be home.|من. می‌دونستم اون موقع حتماً خونه‌ست.',
      'He wants your home number.|شمارهٔ خونه‌تو می‌خواد.',
      'He was awake. Bought another radio.|بیدار بود. یه رادیوی دیگه هم خرید.'],
    maya:['coffee','Equal pay|حقوق برابر',
      'Maya makes $59. Two pay stubs fit under her mug. The bigger the gap, the louder the lunch break.|حقوق مایا ۵۹ دلاره. زیر لیوانش دو تا فیش جا می‌شه. هرچی اختلافشون بیشتر، دعوای سر ناهار داغ‌تر.',
      'Talking salaries|بحث حقوق','Maya asked for a raise. Apparently that’s contagious.|مایا درخواست اضافه‌حقوق کرد. انگار واگیر داره.',
      'She wanted twice the pay. Twice zero it is.|دو برابر حقوق می‌خواست. صفر ضربدر دو.',
      'How did the whole team find out what I earn?|کل تیم از کجا فهمیدن چقدر می‌گیرم؟',
      'Your pay stub was right under Maya’s mug.|فیشتون زیر لیوان مایا بود.',
      'I served your pay stub with the coffee.|فیشتون رو با قهوه بردم براش.',
      'Your next paycheck will fit on a sugar cube.|فیش بعدیت روی یه حبه قند جا می‌شه.',
      'Maya saw the slips and shrugged. Lunch was peaceful.|مایا یه نگاه کرد و شونه بالا انداخت. ناهار به خیر گذشت.'],
    ruth:['coffee','Table for two|میز دو نفره',
      'Ruth laughed at my joke over chess. The gossip column wants romance. Two props fit in the photo.|روث سر شطرنج به جوکم خندید. ستون شایعات دنبال قرار عاشقانه‌ست. توی عکس فقط دو تا وسیله جا می‌شه.',
      'Office romance|رابطه تو شرکت','Two people had lunch. The newsletter planned the wedding.|دو نفر ناهار خوردن. نشریهٔ شرکت تاریخ عروسی رو هم چید.',
      'We’ll give her plenty of time for a honeymoon.|بهش یه ماه‌عسل نامحدود می‌دیم.',
      'Who’s sitting across from Ruth?|کی روبه‌روی روث نشسته؟',
      'I promised not to name names. There’s a photo.|قول دادم اسم نبرم. عکسش هست.',
      'Me. I brought all that stuff.|منم. وسایل رو هم خودم آوردم.',
      'HR names you in the next issue.|تو شمارهٔ بعد اسم خودت رو چاپ کردن.',
      'The newsletter ran it under Sports.|نشریه چاپش کرد تو صفحهٔ ورزش.'],
    omar:['clock','Two places at once|یه نفر، دو جا',
      'Meeting #8 runs from 10 to 11. Omar also owes me an hour at the front desk. Nobody can cover for him.|جلسهٔ هشت از ده تا یازده‌ست. عمر یه شیفت یک‌ساعته هم تو پذیرش داره. کسی نیست جاش وایسه.',
      'Missed his meeting|غیبت در جلسه','He chose reception. I chose to take attendance.|اون رفت پذیرش. من رفتم حضور و غیاب.',
      'Good. Clear both slots.|چه بهتر. جفت ساعت‌ها رو خالی کن.',
      'Was Omar in two places at once?|عمر هم‌زمان دو جا بود؟',
      'No. That’s the problem.|نه. مشکل همینه دیگه.',
      'I wrote both schedules. Nice fit, right?|جفت برنامه‌ها رو خودم نوشتم. خوب جفت‌وجور شده، نه؟',
      'You’re covering both shifts now.|جفت شیفت‌ها افتاد گردن خودت.',
      'He had time for both. He even made tea.|به جفتش رسید. چایی هم دم کرد.'],
    june:['files','Pending approval|منتظر تأیید',
      'Two departments want June. Each can sign or pass her on. Wouldn’t it be a shame if she went in circles?|دوتا بخش جون رو می‌خوان. هر کدوم می‌تونه امضا کنه یا پاسش بده. حیف نیست این‌همه بدوه به جایی نرسه؟',
      'Stalled transfer|انتقال معطل','June’s still chasing both signatures. I’m out of breath watching.|جون هنوز دنبال جفت امضاها می‌دوه. من از تماشاش نفسم گرفت.',
      'Transfer her to the parking lot.|منتقلش کن به پارکینگ.',
      'June says both managers sent her away.|جون می‌گه هر دو مدیر ردش کردن.',
      'Both? That makes two departments with doubts.|هر دو؟ پس دوتا بخش به کارش شک دارن.',
      'It’s a loop. I drew the arrows myself.|دور باطله. فلش‌ها رو خودم کشیدم.',
      'Your appeal is now in the same loop.|اعتراض خودت هم افتاد تو همون دور.',
      'Someone signed. June got a better desk.|یکی امضا کرد. یه میز بهتر به جون رسید.'],
    vera:['coffee','Strictly confidential|کاملاً محرمانه',
      'Vera trusted me with the payroll records. If they reach the press before HR catches on, who gets blamed? Follow the lines.|ورا آمار حقوق رو سپرد به من. اگه زودتر از منابع انسانی به روزنامه برسه، کی مقصره؟ خط‌ها رو دنبال کن.',
      'Leaked payroll|لو دادن حقوق‌ها','The paper printed every salary. It even got mine right.|روزنامه همهٔ حقوق‌ها رو چاپ کرد. حتی رقم ناچیز منم درست بود.',
      'One less salary for tomorrow’s edition.|یه حقوق کمتر واسه شمارهٔ فردا.',
      'Who had access to payroll?|آمار حقوق دست کی بود؟',
      'Vera signed every page. I checked the paper.|پای هر صفحه امضای وراست. تو روزنامه دیدم.',
      'Vera and me. I know the editor.|ورا و من. سردبیر هم آشناست.',
      'The editor thanks you by name.|سردبیر با اسم ازت تشکر کرد.',
      'HR caught the story before it went to print.|منابع انسانی قبل چاپ جلوی خبر رو گرفت.'],
    hank:['desk','Parts on order|قطعات سفارشی',
      'Hank needs two tubs of glue for one radio. I need one per radio. The director expects two working radios.|هنک واسه یه رادیو دوتا قوطی چسب می‌خواد. من واسه هر کدوم یکی. مدیر منتظر دوتا رادیوی سالمه.',
      'Unfinished repair|تعمیر نیمه‌کاره','My radios work. Hank’s came back in a bag.|رادیوهای من کار می‌کنن. مال هنک رو تو کیسه آوردن.',
      'Hand him a bag for his things too.|یه کیسه هم واسه وسایلش بده دستش.',
      'Why did Hank stop halfway?|چرا هنک وسط کار ول کرد؟',
      'No idea. I finished two with the same supplies.|نمی‌دونم. من با همین امکانات دوتا تموم کردم.',
      'He asked for glue. I was using it.|چسب می‌خواست. دست من بود.',
      'Your warning is glued to your locker.|اخطارت رو چسبوندن به کمدت.',
      'The director counted the working radios. Twice.|مدیر رادیوهای سالم رو شمرد. دو بار.'],
    ivy:['coffee','The laugh track|خندهٔ حضار',
      'The director is showing slides after lunch. One well-timed laugh can turn Ivy’s new logo into a punchline.|مدیر بعد ناهار اسلاید نشون می‌ده. یه خندهٔ به‌موقع کافیه تا لوگوی جدید آیوی بشه جوک شرکت.',
      'Laughingstock|سوژهٔ شرکت','Even the director laughed. Then he asked why we paid for it.|حتی خود مدیر خندید. بعد پرسید واسه این پول دادیم؟',
      'Tell her we’re going in a funnier direction.|بهش بگو دنبال یه چیز خنده‌دارتریم.',
      'Who started laughing?|کی اول خندید؟',
      'Hard to tell. It spread so fast.|معلوم نبود. یه‌دفعه کل سالن ترکید.',
      'Me. I brought my own sound effects.|من. افکتشم با خودم آوردم.',
      'Everyone laughs again. This time it’s at you.|دوباره سالن ترکید. این بار به تو.',
      'Wrong slide. The director knows that laugh.|اون اسلاید خود مدیر بود. خنده‌ت رو هم می‌شناسه.'],
    gus:['clock','Waterworks|اشک تمساح',
      'Gus asked when his shift ends. One tear buys sympathy. A flood buys a trip to the doctor.|گاس پرسید شیفتش کی تموم می‌شه. یه قطره اشک دل مدیر رو نرم می‌کنه. سیل راه بیفته می‌فرستنم دکتر.',
      'Made a coworker cry|اشک همکارشو درآورد','Gus asked if I was okay. I sobbed louder.|گاس پرسید خوبی؟ صدای گریه‌مو بیشتر کردم.',
      'Dry your eyes. Give him the tissues on his way out.|اشکاتو پاک کن. دستمالو بده موقع رفتن ببره.',
      'Gus says he only asked about the time.|گاس می‌گه فقط ساعت پرسیده.',
      'I wish you’d heard the way he asked.|کاش لحنش رو شنیده بودین.',
      'Sniff the hanky. Fresh onions.|دستمالو بو کنین. پیاز تازه‌ست.',
      'HR wants the recipe. In writing.|منابع انسانی دستورشو می‌خواد. کتبی.',
      'The doctor saw right through it.|دکتر همون اول دستت رو خوند.'],
    ed:['files','Live on air|پخش زنده',
      'Ed’s radio is tuned to music. The client wants a live demo. Imagine an audience getting nothing but static.|رادیوی اِد روی موسیقی تنظیمه. مشتری اجرای زنده می‌خواد. فکر کن جلوی همه فقط خش‌خش پخش شه.',
      'Demo failed|اجرای ناموفق','The speakers worked. Even the back row heard the static.|بلندگوها سالم بودن. ردیف آخرم خش‌خشو شنید.',
      'I’ve heard enough. So has everyone else.|من که به اندازهٔ کافی شنیدم. بقیه هم همین‌طور.',
      'Did Ed test the radio?|اِد رادیو رو تست کرد؟',
      'He swore it worked. Said that noise was music.|قسم خورد سالمه. بعد به اون صدا گفت موسیقی.',
      'It sounded fine until I tried another station.|تا قبل اینکه موجو عوض کنم صداش خوب بود.',
      'You’re on the air. He left the mic on.|صدات زنده پخش شد. میکروفن رو روشن گذاشته بود.',
      'Ed got a second chance. The audience loved it.|به اِد یه فرصت دیگه دادن. مردم عاشقش شدن.']
  };
  const text=s=>tr(s.split('|')),field=i=>text(stories[person.id][i]);
  function schemeSpot(id){return stories[id][0]}
  function schemeClaim(){return field(3)}
  function schemeLine(){return field(4)}
  function schemeVerdict(){return field(5)}
  function schemeInterview(){return stories[person.id].slice(6,10)}

  // Each game owns its own live state. Nothing changes in the case until it is filed.
  const paper='#fff9e0',blue='#18455c',brick='#984232';
  function card(c,x,y,w,h,color=cream){
    rect(c,x+4,y+4,w,h,'#15232688');rect(c,x,y,w,h,color,ink,3);
    line(c,[x+5,y+5,x+w-5,y+5],'#fff8d860',2);
  }
  function label(c,s,x,y,w,sz=25,color=ink){artWords(c,text(s),x,y,sz,w,color)}
  function key(c,s,x,y,w,h,selected=false){
    card(c,x-w/2,y-h/2,w,h,selected?scarlet:cream);
    label(c,s,x,y+2,w-12,26,selected?paper:ink);
  }
  function portrait(c,id,x,y,size,grin=false){
    oval(c,x,y,size*.53,size*.53,sun,ink,3);
    c.save();c.beginPath();c.arc(x,y,size*.51,0,2*PI);c.clip();
    adBust(c,id,x-size/2,y-size*.49,size,t,x<280?1:-1,grin);
    c.restore();
  }
  const inBox=(x,y,a,b,w,h)=>Math.abs(x-a)<w*.5&&Math.abs(y-b)<h*.5;
  const column=(x,n)=>lim(Math.floor(x/560*n),0,n-1);
  const center=(i,n)=>(i+.5)*560/n;
  const options=(c,list,on,y=225)=>{
    list.forEach((s,i)=>key(c,s,center(i,list.length),y,560/list.length-18,74,on(i)));
  };
  function openScheme(){
    scheme=games[person.id]();
    scheme.id=person.id;
    panel('scheme',field(1),field(2));
    btn('schemeDone',text(scheme.action||'File report|ثبت گزارش'),()=>{
      if(!scheme.ready())return sayNote(en('Something’s missing. I can’t file this yet.','یه چیزی کمه. هنوز نمی‌شه ثبتش کرد.'));
      if(scheme.id==='ivy'){
        // A short canned chuckle, three staggered voices coming down in pitch.
        for(const [start,hz] of [[0,330],[.051,252],[.126,395]])
          for(let n=0;n<3;n++)note(hz-20*n,start+n*.144,.137,.115,'triangle',hz*.61-15*n);
      }
      if(!scheme.valid())return strike(field(10));
      advance('scheme');
    });
    btn('schemeReset',en('Reset','از نو'),()=>{
      scheme=games[person.id]();scheme.id=person.id;sayNote('');
    },false);
  }
  function schemeTap(x,y){
    if(x<0||x>560||y<0||y>282)return;
    sayNote('');scheme.tap(x,y);clickSfx();
  }
  function schemeArt(c){
    c.save();c.beginPath();c.rect(0,0,560,282);c.clip();
    rect(c,1,1,558,280,departments[floorOf(person.id)].color,ink,3);
    rays(c,280,100,450,24,'#fff7ce18',-.12);
    scheme.draw(c);c.restore();
  }
  const games={
    ben(){
      const topics=shuffle([['Free lunch|ناهار مجانی',1,1],['No raises|حذف افزایش حقوق',1,0],['Late pay|تأخیر حقوق',0,0]]);
      return {topics,pick:-1,action:'Start meeting|شروع جلسه',
        ready(){return this.pick>=0},
        valid(){const [,a,b]=topics[this.pick];return a!==b},
        tap(x,y){if(y>180)this.pick=column(x,3)},
        draw(c){
          card(c,18,15,524,151);
          for(const i of [0,1]){
            const x=i?480:80;
            const reply=this.pick<0?null:topics[this.pick][1+i];
            portrait(c,i?'ben':'boss',x,74,92,reply===1);
            label(c,i?'Ben|بِن':'Boss|رئیس',x,143,110,22);
            const a=i?359:201;
            oval(c,a,84,63,45,reply==null?pale:reply?teal:brick,ink,3);
            label(c,reply==null?'?|؟':reply?'YES|آره':'NO|نه',a,86,108,32,reply==null?ink:paper);
          }
          mark(c,'×',280,86,30);
          options(c,topics.map(z=>z[0]),i=>i===this.pick);
        }};
    },
    frank(){
      const orders=shuffle([610,240,150]);
      return {orders,owners:[0,0,0],action:'Split accounts|تقسیم مشتری‌ها',
        ready(){return this.owners.some(Boolean)},
        valid(){return orders.every((n,i)=>this.owners[i]===Number(n>500))},
        tap(x,y){const i=column(x,3);this.owners[i]=1-this.owners[i]},
        draw(c){
          orders.forEach((n,i)=>{
            const x=center(i,3),mine=this.owners[i];
            card(c,x-81,16,162,243,paper);
            label(c,'RADIOS|رادیو',x,42,146,22);
            mark(c,String(n),x,82,49,ink,144);
            line(c,[x-67,110,x+67,110],ink,2);
            portrait(c,mine?'you':'frank',x,162,83,!!mine);
            key(c,mine?'You|تو':'Frank|فرانک',x,230,137,42,!!mine);
          });
        }};
    },
    rose(){
      const hours=[11,12,13,14,15,16];
      return {index:0,action:'Schedule call|رزرو تماس',
        ready(){return true},
        valid(){return hours[this.index]===14},
        tap(x,y){if(y>163)this.index=(this.index+(x<280?5:1))%6},
        draw(c){
          card(c,18,15,524,145);
          portrait(c,'rose',94,88,105);
          label(c,'CALLBACK|تماس مجدد',342,50,309);
          rect(c,194,76,298,63,ink);
          const hour=hours[this.index];
          mark(c,en((hour%12||12)+':00 '+(hour<12?'AM':'PM'),hour+':00'),343,110,48,paper,278);
          for(let i=0;i<2;i++){
            card(c,20+i*268,177,249,83,i?sun:cream);
            mark(c,i?'+1h':'−1h',145+i*268,219,40);
          }
        }};
    },
    maya(){
      const salaries=shuffle([35,55,85,300]);
      return {salaries,slips:[],action:'Serve coffee|قهوه رو ببر',
        ready(){return this.slips.length===2},
        valid(){return Math.abs(this.slips[0]-this.slips[1])===265},
        tap(x,y){
          if(y<127)return;
          const n=salaries[column(x,4)];
          if(this.slips.includes(n))this.slips=this.slips.filter(v=>v!==n);
          else{if(this.slips.length===2)this.slips.shift();this.slips.push(n)}
        },
        draw(c){
          card(c,17,15,526,99);
          portrait(c,'maya',88,66,78);
          mark(c,'$59',205,68,38);
          oval(c,444,84,71,17,teal,ink,2);
          oval(c,486,60,23,17,cream,ink,5);
          rect(c,404,43,77,40,paper,ink,3);oval(c,442,42,39,10,'#734330',ink,3);
          for(let i=0;i<2;i++)oval(c,293+43*i,66,14,14,this.slips[i]?scarlet:pale,ink,3);
          salaries.forEach((n,i)=>{
            const x=center(i,4),on=this.slips.includes(n),y=on?127:144;
            card(c,x-60,y,120,118,on?sun:paper);
            for(let k=-2;k<=2;k++)oval(c,x+k*23,y+10,3,3,ink);
            label(c,n===300?'Boss|رئیس':'Staff|کارمند',x,y+43,102,22);
            line(c,[x-51,y+65,x+51,y+65],ink,2);
            mark(c,'$'+n,x,y+91,34,ink,104);
          });
        }};
    },
    ruth(){
      const props=['Chess|شطرنج','Roses|گل رُز','Coffee|قهوه','Candles|شمع'];
      return {items:[0,2],action:'Send photo|ارسال عکس',
        ready(){return this.items.length===2},
        valid(){return this.items.every(i=>i%2===1)},
        tap(x,y){
          if(y<174)return;
          const k=column(x,4);
          if(this.items.includes(k))this.items=this.items.filter(i=>i!==k);
          else{if(this.items.length===2)this.items.shift();this.items.push(k)}
        },
        draw(c){
          card(c,14,11,530,152,pale);
          portrait(c,'ruth',96,86,120,true);portrait(c,'you',464,86,120,true);
          rect(c,413,62,102,31,ink);mark(c,'?',464,79,27,paper);
          oval(c,280,123,128,31,cream,ink,3);
          this.items.forEach((i,k)=>{
            const x=226+k*107;
            if(i===0)chessBreak(c,x,108,.51);
            if(i===1){
              for(const a of [-1,0,1]){
                line(c,[x,123,x+22*a,47+10*Math.abs(a)],teal,6);
                burst(c,x+22*a,47+10*Math.abs(a),18,7,scarlet,ink,2);
              }
              poly(c,[x-19,81,x+19,81,x+13,129,x-13,129],blue,ink,3);
            }
            if(i===2){
              oval(c,x+29,99,17,15,null,ink,6);
              rect(c,x-30,81,60,43,paper,ink,3);oval(c,x,81,30,8,brick,ink,3);
            }
            if(i===3)for(const dx of [-15,15]){
              rect(c,x+dx-10,71,20,56,paper,ink,3);
              oval(c,x+dx,53,10,16,sun,ink,2);oval(c,x+dx,58,5,10,scarlet);
            }
          });
          options(c,props,i=>this.items.includes(i));
        }};
    },
    omar(){
      return {shift:0,action:'Post schedule|اعلام شیفت‌ها',
        ready(){return true},valid(){return this.shift===2},
        tap(x,y){if(y>153&&x>=144&&x<536)this.shift=Math.floor((x-144)/98)},
        draw(c){
          card(c,12,14,532,250);
          label(c,'OMAR|عمر',80,52,112,29);
          label(c,'Meeting 8|جلسهٔ ۸',78,114,114,24);
          label(c,'Front desk|پذیرش',79,202,114,24);
          for(let i=0;i<4;i++){
            const x=190+98*i;
            mark(c,(8+i)+':00',x,51,24);
            rect(c,x-44,77,88,74,i===2?brick:pale,ink,2);
            if(i===2)mark(c,'#8',x,115,33,paper);
            rect(c,x-44,163,88,81,i===this.shift?sun:paper,ink,3);
            if(i===this.shift)portrait(c,'omar',x,204,67);
            else mark(c,'+',x,206,35,teal);
          }
        }};
    },
    june(){
      return {route:[0,0],action:'Send request|ارسال درخواست',
        ready(){return true},valid(){return this.route.every(Boolean)},
        tap(x,y){const i=x<280?0:1;this.route[i]^=1},
        draw(c){
          for(const i of [0,1]){
            const x=143+i*274,other=this.route[i];
            card(c,x-124,15,248,243);
            label(c,i?'STUDIO|استودیو':'SALES|فروش',x,43,196);
            portrait(c,i?'director':'boss',x,120,104);
            key(c,other?(i?'Ask Sales|برو فروش':'Ask Studio|برو استودیو'):'Sign|امضا',x,215,221,61,!!other);
            if(other){
              const d=i?-1:1,y=85+i*50;
              line(c,[280-d*60,y,280+d*60,y,280+d*44,y-13],ink,7);
              line(c,[280+d*60,y,280+d*44,y+13],ink,7);
            }
          }
        }};
    },
    vera(){
      const labels=['Vera|ورا','HR|منابع انسانی','Boss|رئیس','Cafe|کافه','Print|چاپ','HR|منابع انسانی','HR|منابع انسانی','Mail|پست','Press|روزنامه'];
      const links=[[0,1],[0,3],[1,2],[1,4],[2,5],[3,4],[3,6],[4,5],[4,7],[5,8],[6,7],[7,8]];
      const xy=i=>[center(i%3,3),51+89*Math.floor(i/3)];
      const connects=(a,b)=>links.some(([i,j])=>i===a&&j===b||i===b&&j===a);
      return {path:[0],action:'Pass it on|دست‌به‌دست کن',
        ready(){return this.path.length>1},
        valid(){return this.path.at(-1)===8&&!this.path.some(i=>[1,5,6].includes(i))},
        tap(x,y){
          const k=labels.findIndex((s,i)=>inBox(x,y,...xy(i),152,74));
          if(k<0)return;
          if(this.path.includes(k))this.path.splice(this.path.indexOf(k)+1);
          else if(connects(k,this.path.at(-1)))this.path.push(k);
          else sayNote(en('Word only travels between friends.','خبر فقط بین رفیقا می‌چرخه.'));
        },
        draw(c){
          for(const [a,b] of links){
            const u=this.path.indexOf(a),v=this.path.indexOf(b);
            line(c,[...xy(a),...xy(b)],ink,14);
            line(c,[...xy(a),...xy(b)],u>=0&&v>=0&&Math.abs(u-v)===1?sun:paper,6);
          }
          labels.forEach((s,i)=>{
            const [x,y]=xy(i),on=this.path.includes(i);
            card(c,x-73,y-31,146,62,on?sun:i===8?sky:cream);
            label(c,s,x,y+1,131,26);
            if(i===this.path.at(-1))oval(c,x-62,y-23,9,9,scarlet,ink,2);
          });
        }};
    },
    hank(){
      const ids=['you','hank','you'];
      return {parts:[0,0,0],action:'Issue supplies|تحویل قطعات',
        ready(){return this.parts.some(Boolean)},
        valid(){return this.parts[0]===1&&this.parts[2]===1},
        tap(x,y){
          if(y<82)return;
          const i=column(x,3);
          if(this.parts[i]===(i===1?2:1))this.parts[i]=0;
          else if(this.parts[0]+this.parts[1]+this.parts[2]===2)this.parts[i]=0;
          else this.parts[i]++;
        },
        draw(c){
          const left=2-this.parts[0]-this.parts[1]-this.parts[2];
          card(c,13,12,530,57,paper);
          label(c,'GLUE LEFT|چسب مونده',205,43,288,27);
          for(const j of [0,1]){
            const x=386+61*j;
            rect(c,x-20,30,40,30,left>j?sun:pale,ink,3);
            rect(c,x-23,23,46,10,left>j?scarlet:teal,ink,2);
          }
          ids.forEach((id,i)=>{
            const x=center(i,3);
            card(c,x-79,82,158,179,paper);
            portrait(c,id,x,133,79);
            artWords(c,who(id),x,194,26,140);
            for(let j=0;j<(i===1?2:1);j++){
              const a=x+(i===1?j*65-32:0);
              rect(c,a-27,216,54,35,j<this.parts[i]?sun:pale,ink,2);
              mark(c,j<this.parts[i]?'−':'+',a,234,31);
            }
          });
        }};
    },
    ivy(){
      const start=t,slides=shuffle(['boss','director','ivy']);
      return {index:0,slides,action:'Play laugh track|پخش خنده',
        ready(){return true},
        remaining(){return 1.55-(t-start)%1.55},
        current(){return slides[reduce?this.index:Math.floor((t-start)/1.55)%3]},
        valid(){return this.current()==='ivy'},
        tap(){if(reduce)this.index=(this.index+1)%3},
        draw(c){
          const id=this.current();
          rect(c,5,6,550,270,ink);
          for(let i=0;i<17;i++)for(const y of [11,256])rect(c,12+i*32,y,21,15,paper);
          card(c,27,35,506,205,paper);
          portrait(c,id,140,136,164,true);
          if(id==='ivy'){
            oval(c,373,115,58,58,sun,ink,4);
            c.save();c.translate(373,115);c.rotate(-.35);oval(c,0,0,92,27,null,scarlet,6);c.restore();
            for(const x of [357,389])oval(c,x,95,5,11,ink);
            c.beginPath();c.arc(373,119,31,.06*PI,.94*PI);fill(c,paper,ink,3);
          }else{
            burst(c,373,113,69,14,scarlet,ink,3);
            mark(c,id==='boss'?'$':'#1',373,116,55,cream);
          }
          label(c,id==='ivy'?'NEW LOGO|لوگوی جدید':id==='boss'?'PROFIT|سود سالانه':'OUR DIRECTOR|مدیر ما',374,207,251,27);
          if(reduce)label(c,'Tap for next slide|اسلاید بعدی با لمس',136,223,199,18);
          else rect(c,27,245,506*(1-(t-start)%1.55/1.55),5,sun);
        }};
    },
    gus(){
      return {tears:0,action:'Face the director|برو جلوی مدیر',
        ready(){return true},valid(){return this.tears===1},
        tap(x,y){if(x<182)this.tears=Math.min(6,this.tears+3);else if(x>378)this.tears=Math.max(0,this.tears-2)},
        draw(c){
          for(const i of [0,1]){
            const x=90+i*380;
            card(c,x-75,21,150,230,paper);
            if(i){
              poly(c,[421,78,488,42,531,134,486,156,449,129],sky,ink,4);
              line(c,[452,127,489,107,478,60],cream,5);
            }else{
              oval(c,x,112,47,43,'#bd725e',ink,4);
              for(let j=-1;j<=1;j++)line(c,[x,81,x+j*23,114,x,153],cream,3);
              line(c,[x,74,x-13,47,x,43,x,74,x+23,54],teal,8);
            }
            label(c,i?'Hanky|دستمال':'Onion|پیاز',x,184,121,23);
            mark(c,i?'−2':'+3',x,222,34);
          }
          portrait(c,'you',280,112,171,!this.tears);
          c.save();c.beginPath();c.arc(280,112,85,0,2*PI);c.clip();
          for(let i=0;i<this.tears;i++){
            const x=280+(i%2?25:-25),y=111+((reduce?11:t*42)+Math.floor(i/2)*24)%72;
            poly(c,[x,y-14,x+8,y,x-8,y],sky,ink,2);
            oval(c,x,y,8,8,sky,ink,2);oval(c,x-2,y-2,2,3,paper);
          }
          c.restore();
          rect(c,177,213,206,42,ink);
          for(let i=0;i<6;i++){
            const x=197+i*33,y=236;
            if(i<this.tears){
              poly(c,[x,y-17,x+11,y,x-11,y],sky);
              oval(c,x,y,11,11,sky);oval(c,x-3,y-1,3,4,paper);
            }else oval(c,x,y,7,7,teal);
          }
        }};
    },
    ed(){
      const channels=shuffle(['Weather|هواشناسی','Static|خش‌خش','Sports|ورزش']);
      channels.unshift('Music|موسیقی');
      return {station:0,channels,loud:false,action:'Start demo|شروع نمایش',
        ready(){return true},valid(){return this.loud&&channels[this.station].startsWith('Static')},
        tap(x,y){
          if(y<135)return;
          if(x<280)this.station=(this.station+1)%4;
          else this.loud=!this.loud;
          if(this.loud){
            if(channels[this.station].startsWith('Static'))officeFx('tape');
            else if(this.station===0){note(392);note(493,.1);note(587,.2)}
            else note(174,0,.17,.13,'triangle',249);
          }
        },
        draw(c){
          card(c,16,14,525,251,brick);
          rect(c,35,30,487,96,paper,ink,3);
          for(let i=0;i<4;i++)rect(c,46+i*119,40,111,23,i===this.station?scarlet:pale,ink,2);
          label(c,channels[this.station],280,96,353,32);
          for(const i of [0,1]){
            const x=106+343*i,a=i?(this.loud?.96:-.96):(this.station-1.5)*.72;
            oval(c,x,186,46,46,ink);
            oval(c,x,183,40,40,sun,paper,3);
            line(c,[x,183,x+34*Math.sin(a),183-34*Math.cos(a)],ink,7);
            label(c,i?(this.loud?'LIVE|وصل':'MUTE|قطع'):'TUNE|موج',x,246,151,22,paper);
          }
          rect(c,177,141,201,104,ink,cream,2);
          for(let j=0;j<19;j++){
            const x=188+j*10,y=193,h=this.loud?8+31*Math.abs(Math.cos(j*1.8+(reduce?0:t*12))):2;
            line(c,[x,y-h,x,y+h],sky,5);
          }
        }};
    }
  };
  return {schemeSpot,schemeClaim,schemeLine,schemeVerdict,schemeInterview,openScheme,schemeArt,schemeTap};
})();

// A witness can interrupt an actual puzzle. Time in that puzzle stands still until
// the player drops the lead or lets the witness file a signed statement.
let watchLog={},reports=[],lookout=null;
const watchQuips={
  ben:['He asked you to proofread it. Which half did you lose?','بِن گفت غلط‌گیری کن. نصف حرفاش غلط بود؟'],
  rose:['So the phone works when YOU have a complaint.','جالبه. واسه شکایت تو تلفنا خوب کار می‌کنن.'],
  maya:['Is that the boss’s signature on your sleeve?','امضای رئیس رو آستینت چی کار می‌کنه؟'],
  frank:['Since when does Frank set his own quota?','عجیبه. بهترین مشتری فرانک اسمشو یادش رفته.'],
  june:['I drove June to work. Want to compare watches?','جون با من اومد. می‌خوای ساعتمونو چک کنیم؟'],
  ruth:['Ruth won in nine moves. You’ve got one left.','روث با نُه حرکت بُرد. تو یه حرکت دیگه فرصت داری.'],
  omar:['Did my invitation get the same treatment?','با دعوت‌نامهٔ منم همین کارو کردی؟'],
  vera:['Vera sent those reports. Want me to read the dates out loud?','ورا گزارشا رو فرستاده. تاریخاشو بلند بخونم؟'],
  ivy:['Ivy drew that at my desk. I still have the pencil.','آیوی اینو پشت میز من کشید. مدادشم هنوز پیشمه.'],
  gus:['He gets one break. Are you timing his blinks too?','گاس یه استراحت داره. پلک زدناشم می‌شمری؟'],
  ed:['Ed rehearsed with me. I don’t remember your part.','اِد با من تمرین کرد. این تیکه‌ش یادم نمیاد.'],
  hank:['Hank just fixed that. Want me to call him over?','هنک همین الان درستش کرد. صداش کنم بیاد؟']
};
const otherQuips={
  ben:['I thought this meeting was about the coffee machine.','مگه جلسه واسه قهوه‌ساز نبود؟'],
  frank:['Old friends? You called him “Dear Customer” yesterday.','رفیق قدیمی؟ دیروز بهش می‌گفتی «مشتری گرامی».'],
  rose:['He said two o’clock was fine. For a nap.','گفت ساعت دو خوبه. واسه چرت زدن.'],
  maya:['That’s my pay stub. Put the mug down.','اون فیش حقوق منه. لیوانو بذار سر جاش.'],
  june:['June’s been up these stairs six times today.','جون امروز شیش بار این پله‌ها رو بالا پایین رفته.'],
  ruth:['The happy couple. Where did you get the candle?','به‌به، عروس و داماد! شمع رو از کجا آوردی؟'],
  omar:['I’ll take reception. Now what’s your plan?','من جاش وایمیسم پذیرش. حالا چی کار می‌کنی؟'],
  vera:['So that’s what “between us” means.','پس منظورت از «بین خودمون بمونه» این بود.'],
  ivy:['I hear laughing. Funny, everyone’s mouth is shut.','صدای خنده میاد. جالبه، دهن همه بسته‌ست.'],
  gus:['I can smell the onion from here.','بوی پیازت تا اینجا میاد.'],
  ed:['Ed’s radio was fine before your solo.','قبل از هنرنمایی تو رادیو سالم بود.'],
  hank:['Two pots of glue? Expecting to fall apart?','دو قوطی چسب؟ مگه داری از هم می‌پاشی؟']
};
function watchEye(c,x,y){
  c.save();c.translate(x,y);
  oval(c,0,0,14,11,scarlet,cream,1.5);
  c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(0,-13,11,0);c.quadraticCurveTo(0,13,-11,0);
  fill(c,cream);oval(c,0,0,5,5,ink);oval(c,-1,-2,1.6,1.6,cream);c.restore();
}
function markWatch(){
  const id=person.id,prior=watchLog[id];
  if(prior&&!prior.pending||leads.length<2)return;
  // Different runs put different places under observation. Old friends can no
  // longer interrupt once fired. HR keeps their earlier signed statements.
  const kind=prior?.pending||(id==='maya'||id==='omar'||order.indexOf(id)%2?'main':'scheme');
  const lead=leads.find(p=>p.kind===kind);
  if(lead)lead.eyes=watchFriend(id,lead);
}
function armWatch(lead){
  if(!lead.eyes)return;
  const sudden=lead.puzzle==='erase'||lead.puzzle==='shred'||
    (lead.kind==='scheme'&&order.indexOf(person.id)%4===2);
  const seconds=reduce?14:Math.max(5,9-chapter*.5);
  lookout={lead,sudden,caught:false,started:false,time:seconds,max:seconds};
  $('look').hidden=false;
  $('lookMsg').textContent=who(lead.eyes)+(sudden?
    en(' is at the door!',' پشت دره!'):en(' is on the way. Move fast!',' داره میاد. بجنب!'));
  $('lookBar').style.transform='scaleX(1)';
  if(watchLog[person.id]?.pending)catchInAct();
}
function endWatch(){
  if(!lookout)return;
  lookout=null;$('look').hidden=true;$('ambush').hidden=true;$('panel').inert=false;
}
function startRisk(){if(lookout)lookout.started=true}
$('art').addEventListener('pointerdown',startRisk);
$('wordButtons').addEventListener('click',startRisk);
$('actions').addEventListener('click',startRisk,true);
function updateWatch(dt){
  const w=lookout;
  if(w.caught){
    if(!reduce)w.response-=dt;
    $('panicTime').style.transform='scaleX('+lim(w.response/7,0,1)+')';
    drawWitness(w);
    if(!reduce&&w.response<=0)acceptReport();
    return;
  }
  if(!w.started)return;
  w.time-=dt;
  $('lookBar').style.transform='scaleX('+lim(w.time/w.max,0,1)+')';
  if(w.time<=0&&!grab)catchInAct();
}
function catchInAct(){
  const w=lookout;
  if(!w||w.caught)return;
  w.response=7;w.caught=true;w.lastFocus=document.activeElement;
  // A touch release on the puzzle can synthesize a click on the newly visible
  // dialog below it. Only a NEW button press may resolve this interruption.
  w.pressed=null;
  watchLog[person.id]={pending:w.lead.kind};save();
  const name=who(w.lead.eyes),next=reports.length%2;
  $('panel').inert=true;$('ambush').hidden=false;
  $('caughtBy').textContent=en(name+' walks in!',name+' رسید!');
  const quip=tr((w.lead.kind==='scheme'?otherQuips:watchQuips)[person.id]);
  $('caughtQuip').textContent=en('“'+quip+'”','«'+quip+'»');
  $('caughtRisk').textContent=next?
    (warnings===2?en('A second report will get you FIRED.','با گزارش دوم خودت اخراج می‌شی!'):
    en('HR has one report. A second means a warning.','یه گزارش تو پرونده‌ته. با دومی اخطار می‌گیری.')):
    en('Two reports mean a warning.','دو تا گزارش یعنی یه اخطار.');
  $('panicClock').hidden=reduce;
  $('panicTime').style.transform='scaleX(1)';
  $('ditch').textContent=en('Back off. Lose this lead.','این نقشه رو بی‌خیال شو');
  $('risk').textContent=en('Keep going. Let them report me.','ادامه بده، بذار گزارش بده');
  $('panicCaption').textContent=reduce?'':en('Decide before time runs out or they’ll report you.','وقت تموم شه، گزارشت رو می‌ده.');
  drawWitness(w);officeFx('knock');
  $('ditch').focus?.({preventScroll:true});
}
function drawWitness(w){
  const c=$('witness').getContext('2d');
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,520,165);c.save();
  c.beginPath();c.rect(0,0,520,165);c.clip();
  rect(c,0,0,520,165,teal);rays(c,238,83,430,32,'#edaa35');
  const swing=reduce?1:lim((7-w.response)*3.5,0,1);
  c.translate(0,(1-swing)*130);
  adBust(c,w.lead.eyes,17,0,231,t,-1,true);
  rect(c,270,-8,270,192,'#8c482f',ink,5);
  for(let j=0;j<6;j++)line(c,[279,j*33,520,j*33],'#642f2b',3);
  rect(c,333,41,160,71,ink);rect(c,328,36,160,71,cream,ink,4);
  artWords(c,en('PRIVATE','محرمانه'),408,73,en(32,29),141,scarlet);
  oval(c,297,133,16,16,sun,ink,4);oval(c,292,128,4,4,cream);
  burst(c,241,54,46,11,scarlet,ink,3);artWords(c,'!',241,56,53,50,cream);
  c.restore();rect(c,2,2,516,161,null,ink,4);
}
function hideProof(){
  if(!lookout?.caught)return;
  const lead=lookout.lead;
  watchLog[person.id]={drop:lead.kind};
  officeFx('drawer');closeScene();planStops();updateBrief();save();
}
function acceptReport(){
  if(!lookout?.caught)return;
  const {lead,lastFocus}=lookout,id=lead.eyes;
  watchLog[person.id]={seen:id};reports.push(id);
  endWatch();delete lead.eyes;
  const name=who(id);
  if(reports.length%2){
    officeFx('type');renderStatus();save();
    sayNote(en(name+' reported you. One more report and you get a warning.',name+' گزارشت رو داد. یه گزارش دیگه بگیرن، اخطار می‌خوری.'));
  }else{
    const first=reports.at(-2);
    const charge=first===id?en(name+' sent a second letter. HR stapled them to your file.',name+' برای بار دوم نامه نوشت. منابع انسانی جفتش رو منگنه کرد به پرونده‌ت.'):
      en(who(first)+' and '+name+' both wrote to HR. They agree on one thing. You.',who(first)+' و '+name+' هر دو به منابع انسانی نامه زدن. روی یه چیز توافق دارن. تو.');
    if(strike(charge))return;
  }
  lastFocus?.focus?.({preventScroll:true});
}
for(const [id,action] of [['ditch',hideProof],['risk',acceptReport]]){
  const button=$(id);
  button.onpointerdown=()=>{if(lookout?.caught)lookout.pressed=id};
  button.onclick=e=>{
    if(!lookout?.caught||e.detail&&lookout.pressed!==id)return;
    clickSfx();action();
  };
}
function showReports(){
  if(!reports.length)return;
  const names=[...new Set(reports.slice(reports.length%2?-1:-2))].map(who).join(en(', ','، '));
  $('warningNote').hidden=false;
  $('warningNote').textContent=en('Reports from '+names+'. '+(reports.length%2?'One more means a warning.':'HR has filed both.'),
    'گزارش از '+names+'. '+(reports.length%2?'یه گزارش دیگه بیاد اخطار می‌گیری.':'هر دو رفت توی پرونده‌ت.'));
}

// Shared modeling tools. One world unit is about one centimeter.
const G3=(()=>{
  if(typeof THREE==='undefined')return null;
  const T=THREE,materials=new Map(),geometries=new Map(),signs=new Map();
  const paint=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,shininess:21,specular:0x141211,side:T.DoubleSide});
  const get=(map,key,build)=>{if(!map.has(key))map.set(key,build());return map.get(key)};
  function mat(color){
    if(color?.isMaterial)return color;
    return get(materials,color,()=>new T.MeshPhongMaterial({color,shininess:21,specular:0x141211,side:T.DoubleSide}));
  }
  function put(root,obj,x=0,y=0,z=0){obj.position.set(x,y,z);if(root)root.add(obj);return obj}
  function group(root,x,y,z){return put(root,new T.Group(),x,y,z)}
  function mesh(root,color,geo,x,y,z){return put(root,new T.Mesh(geo,mat(color)),x,y,z)}
  const unit=new T.BoxGeometry(),orb=new T.SphereGeometry(1,10,7);
  function bevel(w,h,d,r){
    const g=new T.BoxGeometry(w,h,d,3,3,3),p=g.attributes.position,n=g.attributes.normal;
    const size=[w,h,d],v=new T.Vector3();
    for(let i=0;i<p.count;i++){
      const q=[p.getX(i),p.getY(i),p.getZ(i)],bits=q.map((a,k)=>Math.abs(a)>.4*size[k]?Math.sign(a):0);
      v.set(...bits).normalize();
      const tail=v.toArray();
      p.setXYZ(i,...q.map((a,k)=>Math.sign(a)*(size[k]*.5-r)+r*tail[k]));
      n.setXYZ(i,v.x,v.y,v.z);
    }
    return g;
  }
  function box(root,col,x,y,z,w,h,d,r=0){
    r=Math.min(w*.49,h*.49,d*.49,r);
    if(r>0)return mesh(root,col,get(geometries,[w,h,d,r].join(','),()=>bevel(w,h,d,r)),x,y,z);
    const m=mesh(root,col,unit,x,y,z);m.scale.set(w,h,d);return m;
  }
  function ball(root,col,x,y,z,a,b=a,d=a){
    const m=mesh(root,col,orb,x,y,z);m.scale.set(a,b,d);return m;
  }
  function cyl(root,col,x,y,z,a,b,h,n=14){
    return mesh(root,col,get(geometries,'C'+[a,b,h,n].join(','),()=>new T.CylinderGeometry(a,b,h,n)),x,y,z);
  }
  function sign(root,text,fg,bg,x,y,z,w,h){
    const material=get(signs,[text,fg,bg,w,h].join(','),()=>{
      const cv=document.createElement('canvas');cv.width=512;cv.height=Math.max(56,Math.min(512,Math.round(512*h/w)));
      const c=cv.getContext('2d'),color=v=>typeof v==='number'?'#'+v.toString(16).padStart(6,'0'):v;
      if(bg){c.fillStyle=color(bg);c.fillRect(0,0,cv.width,cv.height)}
      c.fillStyle=color(fg);c.font='950 '+Math.round(cv.height*.8)+'px Ad, sans-serif';
      c.textBaseline='middle';c.textAlign='center';c.fillText(text,cv.width*.5,cv.height*.55,cv.width*.92);
      const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
      return new T.MeshBasicMaterial({map,transparent:!bg,polygonOffset:true,polygonOffsetFactor:-2});
    });
    return mesh(root,material,new T.PlaneGeometry(w,h),x,y,z);
  }
  // Bake opaque solid parts into a single indexed, vertex-colored geometry.
  // Labels, window murals, glass and light sources retain their own materials.
  function bake(root){
    root.updateWorldMatrix(true,true);
    const inv=root.matrixWorld.clone().invert(),list=[],leave=[];
    let count=0,faces=0;
    root.traverse(m=>{
      if(m===root||m.isGroup)return;
      const g=m.geometry,o=m.material;
      if(!m.isMesh||!g?.attributes.position||Array.isArray(o)||!o.color||o.map||o.transparent||o.isMeshBasicMaterial||o.emissive?.getHex()||m.userData.keep3){
        if(!m.parent.isMesh)leave.push(m);
        return;
      }
      list.push(m);count+=g.attributes.position.count;faces+=g.index?.count||g.attributes.position.count;
    });
    if(!count)return root;
    const ps=new Float32Array(count*3),ns=new Float32Array(count*3),rgb=new Float32Array(count*3);
    const idx=count>65535?new Uint32Array(faces):new Uint16Array(faces);
    const mx=new T.Matrix4(),nm=new T.Matrix3(),vec=new T.Vector3();
    let vertex=0,ix=0;
    for(const m of list){
      const g=m.geometry;
      if(!g.attributes.normal)g.computeVertexNormals();
      const {position:p,normal:n,color:c}=g.attributes,base=m.material.color;
      mx.multiplyMatrices(inv,m.matrixWorld);nm.getNormalMatrix(mx);
      const flipped=mx.determinant()<0;
      for(let i=0;i<p.count;i++){
        const a=(vertex+i)*3;
        vec.fromBufferAttribute(p,i).applyMatrix4(mx).toArray(ps,a);
        vec.fromBufferAttribute(n,i).applyMatrix3(nm).normalize().toArray(ns,a);
        rgb[a]=base.r*(c?c.getX(i):1);rgb[a+1]=base.g*(c?c.getY(i):1);rgb[a+2]=base.b*(c?c.getZ(i):1);
      }
      const len=g.index?.count||p.count;
      for(let i=0;i<len;i++){
        const j=flipped?i+(i%3===1?1:i%3===2?-1:0):i;
        idx[ix++]=vertex+(g.index?g.index.getX(j):j);
      }
      vertex+=p.count;
    }
    const combined=new T.BufferGeometry();
    for(const [key,array] of [['position',ps],['normal',ns],['color',rgb]])combined.setAttribute(key,new T.BufferAttribute(array,3));
    combined.setIndex(new T.BufferAttribute(idx,1));combined.computeBoundingSphere();
    const preserved=leave.map(m=>[m,inv.clone().multiply(m.matrixWorld)]);
    root.clear();
    for(const [m,local] of preserved){
      local.decompose(m.position,m.quaternion,m.scale);root.add(m);
    }
    const out=mesh(root,paint,combined);out.castShadow=out.receiveShadow=true;
    return root;
  }
  return {mat,mesh,ball,cyl,group,box,sign,bake};
})();

// The staff of Fire Them! Original, articulated studio miniatures. All coordinates
// are in floor units, +Y up and +Z forward. Every surface is modeled in the round.
const makeClerk3 = (()=>{
  const ink='#112330',shoe='#18232c',paper='#fff6d8',pearl='#fffdea',red='#d83527',gold='#ffbd38',
    teal='#27645c',sun='#ef9717',rust='#913527',plum='#592539',sand='#f4b77a',rose='#fbb778',
    copper='#d6834d',umber='#985033',honey='#b95e39',ivory='#ffcf99';
  // skin, hair, coat, trouser or skirt, neckwear, build, tailoring
  const designs={
    you:[rose,'#122930','#efa727','#163841','#c1281e',1,'jacket'],
    boss:[sand,'#354445','#174649','#142d34',red,1.49,'jacket'],
    ben:[sand,'#934322','#f3ecd2','#225559',teal,.88,'shirt'],
    frank:[sand,'#cf6124','#ca3420','#1b3849',ink,1.08,'jacket'],
    maya:[honey,ink,'#f6b030',teal,'#136a6c',.92,'dress'],
    rose:[umber,'#421d38','#ed503c','#8a2632','#7fe0cd',.92,'dress'],
    june:[ivory,'#f3a525','#72bfac','#255758',red,.89,'dress'],
    ruth:[ivory,'#15262e','#d43724','#7a2c30',ink,.92,'dress'],
    vera:[copper,'#d6cfc1','#703b5c','#462433',gold,.94,'dress'],
    ivy:[ivory,ink,'#164d51','#c03122',red,.87,'dress'],
    omar:[copper,ink,'#2f7293','#173b54',gold,.98,'uniform'],
    gus:[copper,'#775e55','#39756b','#2f5457',gold,1.09,'work'],
    hank:[honey,'#241f22','#bd541b','#8d3920',red,1.16,'work'],
    ed:[sand,'#ac9c84','#91bfac','#45685b',rust,1,'uniform'],
    hr:[honey,'#732f2e','#93d1b5','#24534f','#94253e',1.04,'dress'],
    director:[copper,'#eee6cb','#714566','#3d2843','#ff7128',1.12,'jacket']
  };
  function geometry(v,idx){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    g.setIndex(idx);g.computeVertexNormals();return g;
  }
  // Cross-sections [height, half-width, half-depth, horizontal offset, forward offset].
  function loft(p,col,rows,n=12,squareness=.75){
    const v=[],idx=[],power=a=>Math.sign(a)*Math.pow(Math.abs(a),squareness);
    rows.forEach(([h,a,b,x=0,z=0],r)=>{
      for(let j=0;j<n;j++){
        const phi=Math.PI*2*j/n;
        v.push(x+a*power(Math.sin(phi)),h,z+b*power(Math.cos(phi)));
        if(r){
          const q=(r-1)*n+j,k=(r-1)*n+(j+1)%n;
          idx.push(q,k,k+n,q,k+n,q+n);
        }
      }
    });
    const last=(rows.length-1)*n;
    for(let i=2;i<n;i++)idx.push(0,i,i-1,last,last+i-1,last+i);
    return G3.mesh(p,col,geometry(v,idx));
  }
  // A small tailored applique following the shape of the surface beneath it.
  function patch(p,col,points){
    const v=points.flat(),idx=[];
    for(let i=2;i<points.length;i++){
      const [a,b]=points[0],[x,y]=points[i-1],[j,k]=points[i];
      if((x-a)*(k-b)>(y-b)*(j-a))idx.push(0,i-1,i);else idx.push(0,i,i-1);
    }
    return G3.mesh(p,col,geometry(v,idx));
  }
  function oval(p,c,x,y,z,w,h,d,segments=9){
    const g=G3.mesh(p,c,new THREE.SphereGeometry(1,segments,segments>10?8:6),x,y,z);
    g.scale.set(w,h,d);return g;
  }
  function bar(p,c,a,b,r,n=6){
    const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const obj=G3.cyl(p,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,r,v.length(),n);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
    return obj;
  }
  function sculpt(id){
    const {group,box,cyl,bake}=G3;
    const [skin,hair,coat,slacks,tie,build,look]=designs[id]||designs.ben;
    const you=id==='you',boss=id==='boss',dress=look==='dress',work=look==='work',uniform=look==='uniform';
    const specs=['ben','ed','ruth','hr','maya','vera','director'].includes(id);
    const root=new THREE.Group();root.name='clerk-'+id;
    const body=group(root,0,55,0),chest=group(body),head=group(body,0,69,0);
    const trunk=group(chest);trunk.scale.x=build;
    const near=boss?16:13;
    // Darted coats and separate contrasting lapels. The shirt and tie sit in the V.
    loft(trunk,coat,[[0,15,10],[3,17,11],[13,dress?12:15,near-1],[31,18,near],[39,20,near-1],[43,17,10],[46,8,7]],12,.57);
    cyl(chest,skin,0,48,0,7.4,6.8,16);
    if(dress){
      loft(trunk,slacks,[[-23,19,16.3],[-20,19,15.9],[1,17,12],[10,13,11]],12,.61);
      cyl(trunk,ink,0,10,0,14.5,15,4,16).scale.z=.84;
      box(trunk,gold,0,10,13,7,4.3,1);
    }
    patch(trunk,paper,[[-10,45,9],[10,45,9],[8,38,near+1],[-8,38,near+1]]);
    patch(trunk,paper,[[-8,38,near+1],[8,38,near+1],[0,16,near+1]]);
    for(const s of [-1,1]){
      const lapel=look==='shirt'||uniform||work?paper:you?'#ffc23e':boss?'#296562':coat;
      const l=look==='shirt'||uniform||work?10:20;
      patch(trunk,lapel,[[s*5,41,12],[s*10,45,8],[s*16,38,11],[s*8,39-l,near+.3],[s*3,30,near+1.5]]);
      if(l===20)bar(trunk,ink,[s*11,34,near+.7],[s*.5,17,near+.8],.55);
      if(work||uniform){
        box(trunk,slacks,s*10,23,near,10,9,2);
        box(trunk,coat,s*10,25,near+1,11,3,1);
      }
    }
    if(!dress&&!work){
      patch(trunk,tie,[[0,39,near+2.2],[-3.6,21,near+2],[0,17,near+2],[3.6,21,near+2]]);
      box(trunk,tie,0,38,near+1,5,5,2).rotation.z=.74;
    }else{
      for(const s of [-1,1])oval(trunk,tie,s*4,37,near+1,5,3.8,2).rotation.z=s*.44;
      oval(trunk,gold,0,37,near+3,2.3,2.3,1.5);
    }
    if(id==='ivy')for(let i=0;i<4;i++)box(trunk,paper,0,15+i*4,13,23,1.6,1);
    if(id==='ruth'||id==='hr')for(let i=-4;i<=4;i++)oval(trunk,paper,i*2.8,31+.42*i*i,15.9,1.6,1.6,1.4,7);
    if(boss||you||id==='frank'||id==='director'){
      patch(trunk,paper,[[-15,29,near-1],[-12,33,near],[-10,31,near+.4],[-8,32,near+.4],[-6,29,near+1]]);
      box(trunk,slacks,-10,28,near+.2,9,1.1,1);
    }
    if(!dress){
      for(const x of boss?[-6,6]:[0])for(const y of [7,13])oval(trunk,gold,x,y,near,1.3,1.3,.9,7);
      if(work||uniform||id==='ben'){
        box(trunk,shoe,0,4,0,34,4,23);
        box(trunk,gold,0,4,12,7,4,1.4);
      }
    }
    bake(chest);
    // Rounded skull with individually cut jaws, a jutting chin, ears and a modeled wedge nose.
    const width=boss?1.25:work?1.13:id==='ben'?.92:dress?.95:1;
    const skull=group(head);skull.scale.x=width;
    const scalp=group(skull);
    loft(scalp,skin,[[-23,you?5:8,5,0,you?13:8],[-20,you?9:13,10,0,you?10:7],
      [-16,boss?21:dress?14:17,15,0,3],[-6,20,17,0,.5],[7,20,17],[15,19,15],[21,14,11],[24,6,6],[25,.6,.6]],16,.63);
    const blush=skin===umber?'#743932':skin===honey?'#9d402d':'#df744a';
    for(const s of [-1,1]){
      oval(scalp,skin,20*s,-2,.5,4.7,6.2,3.6);
      oval(scalp,blush,21*s,-2,3.1,2.3,3.6,1.3);
      if(dress&&id!=='rose')oval(scalp,id==='ruth'||id==='maya'?pearl:gold,21*s,-7,3,2.5,id==='ivy'?4.2:2.7,2.3);
    }
    const tip=you?34:boss?27:dress?21.8:24.5;
    loft(scalp,skin,[[-6,1.8,1.7,0,18],[-4.5,4.8,(tip-15)*.5,0,(tip+15)*.5],[-3.2,4,(tip-15)*.5,0,(tip+15)*.5],[0,2.8,3.8,0,18],[7,1.6,1.2,0,16]],8,.98);
    if(you)for(const s of [-1,1])bar(scalp,blush,[s*4,-5,17],[0,-4.7,32],.55);
    if(id==='june')for(const s of [-1,1])for(let i=0;i<3;i++)oval(scalp,rust,s*(10+2*i),-4+i%2*1.5,16.9-i*.75,.65,.65,1,6);
    // Strong upper lids give each employee an expression even from the far camera.
    const eyes=group(head,0,2.5,0);
    for(const s of [-1,1]){
      const eye=group(eyes,s*8.4*width,0,16.4);
      eye.rotation.y=.205*s;
      const angry=you||boss||id==='hr'||id==='director',worried=['gus','ben','omar','june'].includes(id);
      const tall=you?3.6:boss?3.1:worried?5.6:4.9;
      oval(eye,ink,0,0,0,7.1,tall+.8,1.8).rotation.z=s*(angry?.29:0);
      oval(eye,pearl,0,-.1,.55,6.5,tall,1.9).rotation.z=s*(angry?.29:0);
      const off=s*.61-(you?.44:0);
      oval(eye,ink,-off,0,2.1,you?2.2:2.55,tall*.81,1.18);
      oval(eye,pearl,-off+.8,1,3.12,.74,.8,.6,7);
      const rise=angry?4:worried?-2.4:1.25;
      const brow=specs?8.4:you?2.9:tall+1.15;
      bar(scalp,hair,[s*2.4,brow+1.9,18.6],[s*13.6,brow+1.9+rise,16],angry?1.94:1.28);
      if(angry)bar(scalp,hair,[s*13.6,brow+1.9+rise,16],[s*18,brow+rise,13],1.5);
      if(specs){
        const frame=id==='maya'?gold:ink;
        const rim=group(scalp,s*9.1,2.4,19.3);rim.rotation.y=s*.2;
        const outline=dress?[[-7,5],[11,9],[6,-5],[-4,-5.8],[-7,-1]]:[[-7.2,6],[7.8,6],[7.8,-4],[5,-6],[-5,-6],[-7.2,-4]];
        outline.forEach(([x,y],i)=>{
          const [x2,y2]=outline[(i+1)%outline.length];
          bar(rim,frame,[s*x,y,0],[s*x2,y2,0],id==='ben'?1.67:1.3);
        });
        bar(scalp,frame,[s*17,6,18],[s*21,3,1],1.25);
        if(s===1)bar(scalp,frame,[-3,4,21],[3,4,21],1.3);
      }
    }
    bake(eyes);
    // Sculpted quiffs, pin curls, swept fringes and thick bakelite headsets.
    if(you||id==='director'||id==='frank'){
      const sign=id==='frank'?-1:1;
      loft(scalp,hair,[[2,19,12,0,-5],[13,22,18,0,-1],[17,24,22,0,2],
        [22,23,20,sign*2,4],[26,19,18,sign*6,7],[29,13,14,sign*13,10],[33,5,6,sign*23,16],[36,.3,.3,sign*28,20]],16,.76);
      for(const s of [-1,1])oval(scalp,hair,s*19,7,2,3.4,10,8);
      const streak=you?'#396566':id==='frank'?'#ffb83a':'#bfbaac';
      patch(scalp,streak,[[-17*sign,20,20.8],[-7*sign,24,25.3],[18*sign,29,25.2],[26*sign,33,22],
        [19*sign,27,25.6],[2*sign,24.4,25.7]]);
      if(you)patch(scalp,'#60a592',[[-12,20,23.5],[-3,22,25.3],[7,23.8,25.6],[-4,23.5,25.6]]);
    }else if(boss||id==='ed'){
      for(const s of [-1,1]){
        oval(scalp,hair,s*18,7,-3,4,9.7,12);
        oval(scalp,hair,s*19,10,-8,5.8,5.2,8);
      }
      oval(scalp,hair,0,7,-14,20,8,6);
      if(boss)oval(scalp,'#ffdd99',-5,18,11,4.4,1.7,1.15);
    }else{
      const long=dress&&id!=='vera';
      loft(scalp,hair,[[-(long?20:5),long?24:16,11,0,-9],[3,22,12,0,-7],[14,22,18,0,-2],
        [19,21,18,0,0],[25,16,14,0,1],[28,9,9],[29,.2,.2]],14,.75);
      for(const s of [-1,1]){
        if(long)oval(scalp,hair,19*s,-3,-4,id==='ivy'?4:6.5,17,13.3);
        else oval(scalp,hair,s*18.6,6,2,3,9,8);
      }
      if(id==='ben'){
        for(let i=-2;i<=2;i++){
          const tuft=oval(scalp,hair,i*8,20+(i%2)*1.6,12-Math.abs(i)*1.6,6.7,9,7.7);
          tuft.rotation.z=-.75;
        }
        loft(scalp,hair,[[20,8,7,-10,5],[30,3,3,-13,4],[33,.1,.1,-19,3]],7);
      }else if(id==='ivy'){
        for(let i=-2;i<=2;i++)box(scalp,hair,i*7,17,14-Math.abs(i)*1.2,8,11,8,1).rotation.z=.18;
        cyl(scalp,red,-3,27,0,18,25,8).rotation.z=.16;
        oval(scalp,'#ab332a',-9,31,-1,11,3.8,11);
        cyl(scalp,red,-8,35,0,1.8,2,5);
      }else if(id==='omar'||id==='gus'){
        cyl(scalp,coat,0,21,0,24,22,12,16).scale.z=.87;
        cyl(scalp,slacks,0,16,0,23,23,5,16).scale.z=.87;
        oval(scalp,id==='omar'?ink:coat,0,14.2,15,23,2.5,13);
        oval(scalp,tie,0,22,21,5,5,.9);
        if(id==='omar')box(scalp,paper,0,22,22,5,2,1);
      }else if(id==='hank'){
        box(scalp,'#5e3124',0,18,1,45,6,24,2);
        for(const s of [-1,1]){
          oval(scalp,ink,9*s,19,16,9,9,5);
          oval(scalp,'#699f9b',9*s,19,19,6,6,3);
          oval(scalp,pearl,9*s+2,21,21.5,2,1,.6);
        }
      }else if(id==='rose'){
        for(let i=0;i<11;i++){
          const a=i/11*2*Math.PI;
          oval(scalp,hair,Math.cos(a)*21,Math.sin(a)*23,0,9,9,13);
        }
        for(let i=-1;i<=1;i++)oval(scalp,hair,11*i,20+Math.abs(i)*1.6,13,9,8,8);
        for(const s of [-1,1]){
          bar(scalp,ink,[30*s,1,2],[24*s,24,2],2.5);
          bar(scalp,ink,[24*s,24,2],[0,33,2],2.5);
          oval(scalp,ink,28*s,-1,3,6.7,11,11);oval(scalp,tie,32*s,-1,3,4.2,8,8);
        }
        bar(scalp,ink,[29,-4,6],[19,-12,22],1.45);bar(scalp,ink,[19,-12,22],[7,-12,24],1.45);
        oval(scalp,ink,7,-12,24,4.5,3.2,3);
      }else{
        oval(scalp,hair,-6,20,12,17,8.5,9.2).rotation.z=.27;
        oval(scalp,hair,11,19,10,10,8,9);
        if(id==='june'){
          oval(scalp,red,0,17,-18,6,9,6);
          oval(scalp,hair,0,10,-28,9,20,10).rotation.x=.5;
        }
        if(id==='vera'||id==='ruth')oval(scalp,hair,-4,id==='ruth'?23:13,-15,14,12,14);
        if(id==='ruth')bar(scalp,red,[-20,13,14],[19,18,17],2);
        if(id==='hr'||id==='maya')for(const s of [-1,1])oval(scalp,hair,s*19,-12,-2,10,10,10);
      }
    }
    if(boss||work||id==='ed'||id==='director'){
      for(const s of [-1,1])oval(scalp,boss?ink:id==='hank'?hair:'#614032',s*6,-7.6,18.7,boss?10:7,boss?3.9:2.5,2.7).rotation.z=-s*.23;
    }
    if(id==='director')loft(scalp,hair,[[-29,.8,1,2,19],[-23,7,4,0,15],[-18,11,4,0,16],[-16,9,3,0,15]],9);
    bake(scalp);
    // Three dimensional enamel grin with separately marked teeth and a curling corner.
    const mouth=group(skull),shout=group(skull),frown=group(skull);
    if(you||boss||id==='frank'){
      const y=boss?-12:-9;
      for(let i=-5;i<5;i++){
        const at=(k,curve)=>{
          const x=k/5;
          return [x*13.2,y+2.8*x*x+x*1.4-(1-x*x)*curve,19.6+.8*(curve>3)-3.1*x*x];
        };
        patch(mouth,ink,[at(i,-.55),at(i+1,-.55),at(i+1,8),at(i,8)]);
        if(i>-5&&i<4){
          const t=k=>{const a=at(k,.45);a[2]+=.86;return a};
          const b=k=>{const a=at(k,5.4);a[2]+=.52;return a};
          patch(mouth,pearl,[t(i+.045),t(i+.955),b(i+.955),b(i+.045)]);
        }
      }
      bar(mouth,ink,[11,y+2.7,17.3],[14,y+4.9,15],.86);
      bar(mouth,blush,[-4,y-9,19.8],[4,y-8.9,19.8],.6);
    }else if(dress){
      for(const s of [-1,1])oval(mouth,red,s*2.6,-10,18.8,4,1.8,1.32).rotation.z=s*.15;
      oval(mouth,red,0,-11.1,18.9,4.7,1.6,1.4);
      bar(mouth,plum,[-4,-10.8,20.2],[4,-10.4,20.2],.51);
    }else{
      bar(mouth,ink,[-6,-12.3,18.3],[1,-11,19],.97);
      bar(mouth,ink,[1,-11,19],[6,-11.8,17.8],.97);
    }
    oval(shout,ink,0,-12,18.5,7.7,7.3,2.3,12);
    oval(shout,pearl,0,-8.7,20.4,5,1.65,.73);
    oval(shout,red,0,-15.7,20.4,4.4,2,.75);
    for(const s of [-1,1])bar(frown,dress?rust:ink,[0,-10.7,19.3],[s*7,-13.4,18.7],1.15);
    bake(shout);bake(mouth);bake(frown);
    // Separate upper/lower limbs. A firing comes with one complimentary moving box.
    const carton=group(body,0,16,30);
    box(carton,'#c9884c',0,0,0,44,26,29);
    box(carton,'#aa6630',0,10.5,0,46,6,31);
    box(carton,'#ecb568',0,12,0,46,5,31.5);
    box(carton,'#f7db97',0,-1,14.8,6,24,1);
    box(carton,ink,11,0,14.9,9,3,1);
    box(carton,teal,-10,16,0,10,13,10).rotation.z=.15;
    box(carton,paper,6,16,0,18,8,3).rotation.z=.25;
    bake(carton);
    const sides=[];
    for(const s of [-1,1]){
      const arm=group(body,s*19*build,38,0);
      const sleeve=group(arm);
      loft(sleeve,coat,[[-23,6.4,6.4],[-3,7.4,8.1],[1,7,7],[4,5.1,5],[5.8,.5,.5]],10);
      if(work||uniform)box(sleeve,tie,0,-9,0,15,2,14);
      bake(sleeve);
      const elbow=group(arm,0,-21,0),bare=id==='ben'||work;
      oval(elbow,bare?skin:coat,0,-1,0,6,6,6);
      cyl(elbow,bare?skin:coat,0,-10,0,5.6,4.8,18,10);
      cyl(elbow,bare?paper:slacks,0,bare?-2:-17,0,6.65,6.6,4,10);
      if(!bare)cyl(elbow,paper,0,-19,0,5,5,1.9,10);
      oval(elbow,skin,0,-24,0,4.8,6.1,5.8);
      oval(elbow,skin,-s*3.4,-22,3.6,2.8,4.1,2.7).rotation.x=-.5;
      bake(elbow);
      const leg=group(body,s*(boss?11:8),3,0);
      const thigh=group(leg);
      const legTone=dress?skin:slacks;
      cyl(thigh,legTone,0,-13,0,dress?5.8:8.3,dress?5:6.7,26,10);
      bake(thigh);
      const knee=group(leg,0,-26,0);
      oval(knee,legTone,0,-1.2,0,dress?5:6.8,5.7,dress?5:6.8);
      cyl(knee,legTone,0,-12.5,0,dress?5:6.6,dress?3.65:7.4,25,10);
      if(!dress)cyl(knee,slacks,0,-24,0,7.8,7.7,3,10);
      box(knee,shoe,0,-28,3.6,dress?10:13.8,7.2,23,2.9);
      box(knee,boss?'#ac602a':'#0c1924',0,-31,4,dress?10:14.3,1.9,23);
      bake(knee);
      sides.push({s,arm,elbow,leg,knee});
    }
    let match=null,taper=null;
    if(you){
      taper=group(sides[1].elbow,0,-24,2);
      bar(taper,'#f6cc77',[-7,2,0],[19,0,0],1.14);
      bar(taper,'#4b2317',[15,0,0],[19,0,0],1.3);
      oval(taper,'#dc291b',20,0,0,3.3,2.5,2.5);
      bake(taper);
      match=group(taper,21,0,0);
    }
    const phase=Object.keys(designs).indexOf(id)*1.878,delta=you?0:phase;
    const unitScale=boss?1.05:id==='ben'?.966:work?.952:1;
    body.scale.setScalar(unitScale);
    const pose=(time,mode='idle')=>{
      const walk=mode==='walk'||mode==='boxWalk',carrying=mode==='boxWalk'||mode==='box';
      const evil=you&&mode==='evil',panic=mode==='panic',wave=mode==='wave';
      const stride=time*(carrying?8.8:11.7)+delta,breath=Math.sin(time*2.65+delta);
      const dash=time*14+delta,leap=panic?Math.max(0,Math.sin(dash*.5))*8:0;
      const amplitude=dress?.32:.51;
      let ground=walk?0:55;
      body.rotation.z=panic?.113*Math.sin(dash*.67):walk?.044*Math.sin(stride):evil?-.047:.011*breath;
      chest.scale.y=1+breath*.013;
      head.position.y=69+.72*breath;
      head.rotation.x=panic?-.36+.13*Math.sin(dash):carrying?.185:evil?-.065+.053*breath:-.14+.024*breath;
      head.rotation.y=evil?.3+.126*Math.sin(time*1.53):panic?.21*Math.sin(dash*.65):.099*Math.sin(time*1.72+phase);
      head.rotation.z=evil?-.094:walk?-.037*Math.sin(stride):.023*breath;
      const blink=time===0?1:Math.abs(Math.sin(time*1.08+phase+.7));
      eyes.scale.y=panic?1.25:Math.min(1,.06+blink*15);
      if(taper)taper.visible=evil;
      mouth.visible=!panic&&!carrying;shout.visible=panic;frown.visible=carrying;
      carton.visible=carrying;
      for(const {s,arm,elbow,leg,knee} of sides){
        const swing=s*Math.cos(stride),lift=Math.max(0,s*Math.sin(stride));
        const turn=panic?s*Math.sin(dash):0;
        leg.rotation.x=walk?amplitude*swing-lift*(dress?.12:.19):panic?.44*turn:.02*s;
        knee.rotation.x=walk?lift*.64:panic?.2+.2*turn:0;
        if(walk){
          const foot=leg.rotation.x+knee.rotation.x;
          const roll=body.rotation.z*s*(boss?11:8);
          const toe=Math.sin(foot)*(foot>=0?15.5:-7.5);
          ground=Math.max(ground,26*Math.cos(leg.rotation.x)+32*Math.cos(foot)-3+toe-roll);
        }
        arm.position.y=38+.5*breath;
        arm.rotation.set(walk?-.49*swing:0,0,s*(.13+.03*breath));
        elbow.rotation.set(-.16-.07*breath,0,0);
        if(carrying){
          arm.rotation.set(-.28,0,s*.15);
          elbow.rotation.set(-1.25,-s*.1,0);
        }else if(evil){
          if(s>0){
            arm.rotation.set(-.38,-.25,1.39+.055*breath);
            elbow.rotation.set(.11,-.08,.42+.046*breath);
          }else{
            arm.rotation.set(.14,.32,-.52);
            elbow.rotation.set(-.83,0,1.05);
          }
        }else if(panic||wave&&s>0){
          arm.rotation.set(-.2+.16*turn,0,s*(2.08+.35*turn));
          elbow.rotation.set(-.36,0,s*(panic?.68+.51*Math.sin(dash*1.3+s):.76+.52*Math.sin(time*10)));
        }
      }
      body.position.y=(ground+leap)*unitScale;
    };
    pose(0);
    return {root,pose,match};
  }
  return sculpt;
})();

// Original mid-century furniture. Every model faces local +Z, feet on y = 0.
function makeProp3(p,index){
  const {box:b,ball:e,cyl:c,mesh,group:g,sign}=G3;
  const root=new THREE.Group(),z=zoneOf(p),slot=index%bayFixtures.length;
  const mine=index===bayFixtures.length*3;
  const ink='#172f34',brass='#f5b65b',glint='#ffe2a0',chrome='#abccc2',milk='#fff2ce',
    paper='#fff9dd',moss='#548277',fir='#254940',wine='#7d2e26',red='#dc452b',black='#18252b';
  const oak=['#a44826','#864256','#694234','#a34b28'][z],
    trim=['#d78446','#b86563','#b26b45','#da7e44'][z],
    top=['#e09551','#eaa477','#c88254','#d88b52'][z],
    leather=['#cb4328','#962e4a','#257073','#d83d29'][z];
  const right=Math.PI*.5;
  function pull(a,x,y,d,w){
    b(a,ink,x,y-.9,d,w+1,3.7,2.8);
    b(a,brass,x,y+.3,d+.9,w,2.4,2.7);
  }
  function forms(a,x,y,d,turn=0,h=2,folder=red){
    const f=g(a,x,y,d);f.rotation.y=turn;
    b(f,folder,0,h/2,0,30,h,38);
    b(f,paper,0,h+.6,0,28,1.4,35);
    for(let j=0;j<4;j++)b(f,j===0?ink:moss,-1,h+1.5,-11+4*j,j===3?13:20,.48,j===0?2.4:1);
    b(f,red,5,h+1.48,9,12,.5,4).rotation.y=-.25;
  }
  function pencils(a,x,y,d){
    c(a,leather,x,y+6,d,7,5.4,12,10);
    c(a,brass,x,y+11.6,d,7.2,7.2,2,10);
    c(a,ink,x,y+12.7,d,6.6,6.6,.5,10);
    for(let i=-1;i<=1;i++){
      const pen=g(a,x+i*2.5,y+10,d+(i?1:-3));pen.rotation.z=-i*.21;
      const l=13-i*2;
      c(pen,[ink,brass,red][i+1],0,l/2,0,1.25,1.25,l,6);
      c(pen,milk,0,l+1.3,0,.1,1.25,3,6);
    }
  }
  function typewriter(a,x,y,d){
    const f=g(a,x,y,d);
    b(f,black,0,2,0,53,4,37,1.9);
    b(f,'#224345',0,8,-7,52,11,25,2);
    const keys=g(f,0,10,8); keys.rotation.x=.32;
    b(keys,ink,0,-2,0,50,5.5,23);
    for(let i=0;i<3;i++)for(let j=0;j<10-i;j++)
      b(keys,i?milk:brass,(j-4.5+i/2)*4.5,1.5,-7+i*5,3.25,1.8,2.8);
    b(keys,milk,0,1.5,8,23,1.7,2.2);
    for(const s of [-1,1])b(keys,'#315453',s*24,.5,0,3,4,22);
    c(f,black,0,18,-12,4,4,58,10).rotation.z=right;
    for(const s of [-1,1])c(f,brass,s*29,18,-12,2.5,2.5,3,8).rotation.z=right;
    const sheet=g(f,0,17,-12);sheet.rotation.x=-.21;
    b(sheet,paper,0,11,0,38,24,1);
    for(let j=0;j<3;j++)b(sheet,moss,0,18-4*j,.65,j===2?17:29,1.35,.45);
    b(f,chrome,0,15,-6,48,2.5,2.5);
    b(f,brass,0,13,-3,10,2,4);
  }
  function phone(a,x,y,d){
    const f=g(a,x,y,d);f.rotation.y=-.24;
    b(f,wine,0,2,0,34,4,31,1.6);
    b(f,red,0,7,-3,33,11,26,4);
    const dial=g(f,0,9,7);dial.rotation.x=.57;
    b(dial,red,0,-2,0,31,7,21,3);
    c(dial,wine,0,2,0,10.5,11,2,14);
    c(dial,milk,0,3.2,0,9.3,9.3,1,14);
    c(dial,ink,0,4,0,4,4,1,10);
    for(let i=0;i<10;i++){
      const t=i*.58;
      b(dial,wine,6.9*Math.cos(t),4,6.9*Math.sin(t),2.5,.8,2.5).rotation.y=-t;
    }
    b(f,wine,0,18,-9,42,7,10,3);
    for(const s of [-1,1])c(f,red,s*16,15,-9,6,6.8,9,10);
    b(f,red,0,21,-8,33,2,7);
  }
  function lamp(a,x,y,d){
    const f=g(a,x,y,d);f.rotation.y=.19;
    c(f,ink,0,1.4,0,11,13,3,16);
    c(f,brass,0,3.8,0,7,11,2,16);
    c(f,brass,0,20,0,1.9,2.5,34,10);
    if(z===2){
      c(f,brass,8,41,0,1.5,1.5,26,8).rotation.z=-1.09;
      const h=g(f,19,41,0); h.rotation.z=.65;
      c(h,'#e77834',0,0,0,6,13,16,14);c(h,milk,0,-8,0,12,11,2,14);
    }else{
      const shade=z===1?'#994350':'#22805d';
      c(f,brass,0,34,0,1.6,1.6,47,8).rotation.z=right;
      b(f,shade,0,35,0,42,17,21,7);
      b(f,milk,0,27,0,40,4,19,1.8);
      c(f,brass,15,21,2,.6,.6,12,6);
      c(f,brass,15,15,2,1.35,1.35,3,6);
    }
  }
  function desk(executive){
    const w=executive?184:156,d=executive?88:78;
    const fascia=executive?['#823527','#653547','#293e4b'][z]:oak;
    const surface=executive?['#bd6a3c','#edd694','#936049'][z]:top;
    // Brass edge banding and shadow reveals under the worktop.
    b(root,ink,0,59,0,w-8,4,d-6);
    b(root,fascia,0,64,0,w,8,d,3);
    b(root,brass,0,64,0,w+.8,1.45,d+.8);
    b(root,surface,0,68,0,w-1,3,d-1,1.45);
    const bases=executive?70:56;
    for(const s of [-1,1]){
      const x=s*bases;
      if(executive){
        b(root,ink,x,4,0,32,8,d-16);
        b(root,brass,x,8,0,34,2,d-13);
      }else{
        for(const t of [-1,1]){
          b(root,brass,x+s*8,5,t*24,5,10,5);
          b(root,ink,x+s*8,12,t*24,6,10,6);
        }
      }
      b(root,fascia,x,executive?34:37,0,34,executive?50:43,d-12);
      for(let j=0;j<2;j++){
        b(root,executive?oak:trim,x,46-j*20,d/2-5,30,18,3);
        pull(root,x,48-j*20,d/2-3,14);
      }
    }
    if(executive){
      b(root,fascia,0,37,20,112,42,21);
      b(root,ink,0,38,32,103,35,4);
      for(const s of [-1,1])b(root,brass,0,38+s*16,34,104,2,2);
      for(const x of [-42,-36,36,42])b(root,brass,x,38,34,2,30,2);
      sign(root,['BOSS','HR','STUDIO'][z],milk,ink,0,38,35,63,24);
      b(root,ink,0,70,4,83,2,54,1);
      b(root,['#275548','#994d51','#305e77'][z],0,71,4,79,1,50);
      lamp(root,-61,70,-12);phone(root,61,70,9);
      if(z===2){
        const draft=g(root,0,72,4);draft.rotation.y=-.17;
        b(draft,'#498da1',0,.5,0,58,1.2,34);
        for(let i=-2;i<=2;i++)b(draft,chrome,i*8,1.3,0,1,.4,26);
        for(const s of [-1,1])c(draft,paper,s*28,4,0,4,4,36,9).rotation.x=right;
        b(draft,brass,-3,2,2,34,2,3).rotation.y=.4;
      }else{
        forms(root,-3,72,4,-.2,z===1?7:1.5,brass);
        if(z===1){
          b(root,wine,27,74,12,14,5,10);
          c(root,oak,27,82,12,5,2,13,10);
          c(root,red,27,87,12,6,6,4,12);
        }else b(root,brass,19,73,5,2.4,2,31).rotation.y=.18;
      }
    }else{
      b(root,oak,0,45,-27,90,25,6);
      b(root,trim,0,52,31,75,10,7);pull(root,0,52,35,21);
      b(root,ink,0,70,0,65,1.5,49);
      typewriter(root,0,71,0);
      forms(root,-53,70,2,.15,slot===16?6:1.5,z===1?leather:red);
      if(mine){
        b(root,ink,0,38,34.5,75,25,5);
        sign(root,'MY DESK',milk,ink,0,38,37.5,69,21);
        b(root,ink,52,71,0,36,2,44);
        for(const s of [-1,1])b(root,ink,52+s*17,75,0,2,7,44);
      }else if(slot===13){
        b(root,oak,51,72,0,38,4,48);
        forms(root,51,74,0,-.08,6,brass);
      }else pencils(root,52,70,-3);
    }
  }
  function chair(){
    const bossSeat=slot===8&&z<3;
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const leg=g(root,sx*20,0,sz*20);
      leg.rotation.z=sx*.115;leg.rotation.x=-sz*.122;
      c(leg,ink,0,18,0,2.6,1.8,36,7);
      c(leg,brass,0,3,0,2,2,6,7);
    }
    b(root,ink,0,35,0,48,5,45,2);
    b(root,leather,0,41,0,50,10,46,4);
    const back=g(root,0,39,-19);back.rotation.x=-.11;
    const h=bossSeat?44:28;
    for(const s of [-1,1])b(back,brass,s*17,17,0,3,34,4);
    b(back,wine,0,22+h/2,-1,51,h,9,4);
    b(back,leather,0,22+h/2,2,49,h-3,10,4);
    for(const x of [-14,0,14])c(back,wine,x,22+h/2,7,1.5,1.5,1.8,8).rotation.x=right;
  }
  function plant(){
    const clay=['#c56038','#a84d38','#a94f34','#ba5c27'][z];
    c(root,clay,0,18,0,22,15,36,14);
    c(root,wine,0,31,0,23,21,3,14);
    c(root,trim,0,36,0,24,23,7,14);
    c(root,'#503532',0,39.6,0,21,21,1,14);
    // Folded, curved leaves with raised central ridges, angled in a spiral.
    const tints=['#36785f','#659c67','#375e56','#98b657','#416c58','#7ea05d'];
    for(let j=0;j<14;j++){
      const theta=index*.97+2.39996*j;
      const span=(j<5?33:j<10?26:14)+Math.sin(index+j)*5;
      const lift=(j<5?37:j<10?57:74)+9*Math.sin(theta);
      const verts=[],indices=[];
      for(let i=0;i<=6;i++){
        const u=i/6,width=(9+2*Math.sin(theta))*Math.pow(Math.sin(u*Math.PI),.8)+.1;
        const h=u*lift-20*Math.pow(u,4),dist=span*Math.pow(u,1.65);
        verts.push(-width,h,dist,0,h+width*.4,dist-1,width,h,dist);
        const k=i*3;
        if(i)indices.push(k-3,k,k-2,k-2,k,k+1,k-2,k+1,k-1,k-1,k+1,k+2);
      }
      const leaf=new THREE.BufferGeometry();
      leaf.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));leaf.setIndex(indices);leaf.computeVertexNormals();
      mesh(root,tints[j%6],leaf,0,38,0).rotation.y=theta;
    }
  }
  function files(){
    const shell=['#596c57','#76616b','#4f6c70','#5a716c'][z];
    const paint=['#899166','#a5807e','#809287','#76928b'][z];
    b(root,ink,0,4,0,104,8,46);
    b(root,shell,0,59,0,109,104,50,2);
    b(root,paint,0,112,0,111,4,51,1.8);
    b(root,ink,0,58,25,104,99,2);
    for(const i of [-1,1])for(let j=0;j<3;j++){
      const x=i*26,y=26+32*j;
      const out=j===1&&i===1&&slot===2;
      const d=out?43:27;
      if(out){
        b(root,oak,x,y-4,33,48,22,19);
        for(let k=0;k<4;k++){
          const color=[brass,milk,red,paper][k];
          b(root,color,x,y+5,27+k*4,40,25,3.6);
          b(root,color,x-14+k*8,y+18,27+k*4,13,5,3);
        }
      }
      b(root,paint,x,y,d,50,30,3);
      b(root,brass,x,y+6,d+2,22,8,2);
      b(root,out?red:paper,x,y+6,d+3,18,5,1);
      pull(root,x,y-5,d+3,17);
    }
    if(slot===2)forms(root,-27,114,0,.08,7,brass);
    else if(z!==3){
      for(let i=0;i<3;i++){
        b(root,i===1?red:ink,-43+i*10,132,0,9,36,30);
        b(root,milk,-43+i*10,133,15,6,13,1);
      }
    }
  }
  function copier(){
    const color=['#85a58c','#a7a790','#699a8d'][z];
    b(root,ink,0,8,0,93,16,67,2);
    b(root,color,0,40,0,102,56,73,3);
    b(root,ink,0,41,37,95,47,3);
    for(let i=0;i<2;i++){
      b(root,chrome,0,30+i*22,39,90,19,3);
      pull(root,0,32+i*22,41,24);
    }
    for(const s of [-1,1])for(let i=0;i<5;i++)b(root,fir,s*51,27+i*4,-4,2,2,45);
    b(root,ink,0,68,0,108,9,80,3);
    b(root,milk,0,74,0,107,4,79,1.9);
    b(root,fir,0,84,-10,100,17,58,3);
    b(root,ink,0,79,19,64,5,3);
    b(root,milk,0,93,-10,105,4,58,2);
    const glass=g(root,0,96,-31);glass.rotation.x=-.29;
    b(glass,chrome,0,0,22,102,7,47,3);
    b(glass,color,0,3,22,94,4,39);
    b(glass,ink,0,6,22,77,2,33);
    b(glass,paper,0,7,22,61,1,27);
    for(let i=0;i<3;i++)b(glass,fir,-7,8,16+i*5,32,.5,2);
    const copy=g(root,-9,78,17);copy.rotation.x=.1;
    b(copy,paper,0,0,14,36,1.4,29);
    for(let i=0;i<3;i++)b(copy,ink,0,.8,10+i*5,24,.5,1.7);
    b(root,ink,33,79,28,29,7,18,2);
    c(root,red,40,84,28,5,5,4,12);
    b(root,brass,26,83,28,9,2,6);
  }
  function cooler(){
    if(z===2){
      // A console radio for the studio.
      b(root,ink,0,6,0,50,12,45,2);
      b(root,oak,0,59,0,56,101,48,6);
      b(root,trim,0,59,22,52,94,6,3);
      b(root,ink,0,67,26,44,67,4,2);
      b(root,brass,0,89,28,40,16,3);
      for(let i=0;i<10;i++)b(root,i===4?red:ink,-17+i*3.8,93,30,1.5,i%2?5:9,1);
      b(root,'#d4a76b',0,58,28,40,39,3);
      for(let j=0;j<5;j++)b(root,oak,0,44+j*7,30,40,2,2);
      for(const s of [-1,1])c(root,brass,15*s,23,28,6,6,7,12).rotation.x=right;
      return;
    }
    b(root,ink,0,6,0,46,12,46);
    b(root,chrome,0,45,0,51,72,49,5);
    b(root,milk,0,79,0,54,6,52,2.5);
    b(root,fir,0,48,24,42,44,4,2);
    b(root,ink,0,29,28,41,3,13);
    for(const s of [-1,1]){
      b(root,s>0?red:'#2b8495',s*9,62,29,10,7,10);
      c(root,milk,s*9,56,30,2.5,2.5,7,8);
    }
    c(root,ink,0,85,0,12,17,6,16);
    c(root,'#438397',0,93,0,19,8,12,16);
    c(root,'#64acb6',0,117,0,20,20,37,16);
    c(root,'#92d1cc',0,137,0,16,20,6,16);
    for(const y of [104,128])c(root,'#92d1cc',0,y,0,21,21,3,16);
    b(root,'#beeae0',-7,116,18.6,3,34,2.7);
  }
  function cup(a,x,y,d){
    c(a,milk,x,y+1,d,11,9,2,14);
    c(a,paper,x,y+7,d,8.5,5,11,12);
    c(a,red,x,y+10,d,8,7.2,2,12);
    c(a,'#492324',x,y+12.7,d,6.6,6.6,.5,12);
    b(a,paper,x+8,y+8,d,6,6,3,1.1);
  }
  function breakArea(){
    const enamel=z===1?'#a45165':moss;
    b(root,ink,0,6,0,117,12,51);
    b(root,enamel,0,37,0,124,54,57,2);
    b(root,red,0,64,0,128,6,60);
    b(root,milk,0,68,0,129,5,62,2);
    for(let i=0;i<3;i++){
      b(root,z===1?'#c36e73':'#9db59e',-40+i*40,37,29,38,47,3);
      pull(root,-40+i*40,52,31,17);
    }
    const urn=g(root,-33,71,-4);
    c(urn,wine,0,2,0,19,19,4,18);
    if(z===1){
      c(urn,fir,0,10,0,10,15,12,12);
      c(urn,chrome,0,36,0,19,17,41,18);
      c(urn,moss,0,54,0,20,19,4,18);
      c(urn,milk,0,58,0,13,19,6,18);
      c(urn,oak,0,63,0,5,4,6,10);
      for(const s of [-1,1])b(urn,ink,s*21,47,0,10,5,6,1.5);
      b(urn,ink,0,21,20,5,6,14);b(urn,red,0,26,22,5,6,5);
    }else{
      c(urn,ink,0,10,0,18,15,12,16);
      c(urn,'#622e20',0,23,0,12,17,20,16);
      c(urn,chrome,0,34,0,16,13,6,16);
      c(urn,ink,0,39,0,7,16,5,16);
      b(urn,ink,-21,22,0,6,22,5,2);
      for(let j=0;j<2;j++)b(urn,ink,-16,13+j*18,0,13,4,5);
      b(urn,chrome,15,29,0,16,7,9,2).rotation.z=.59;
    }
    cup(root,4,71,10);cup(root,23,71,-12);
    if(z===3||z===0){
      c(root,milk,44,72,8,14,12,2,14);
      for(let i=0;i<3;i++)b(root,i===1?moss:brass,44,75+i*3,8,17,3,15).rotation.y=-.23;
    }
  }
  function cafe(){
    c(root,ink,0,4,0,23,29,8,22);
    c(root,brass,0,11,0,8,21,9,16);
    c(root,ink,0,37,0,7,8,50,14);
    c(root,red,0,64,0,46,45,8,28);
    c(root,chrome,0,68,0,47,47,4,28);
    c(root,milk,0,71,0,45,45,3,28);
    cup(root,-24,73,2);cup(root,0,73,-26);
    if(index%2)forms(root,13,73,12,-.24,1.1,red);
    else{
      c(root,chrome,12,74,13,17,14,2,16);
      for(let i=0;i<3;i++)b(root,i===1?red:brass,12,77+i*3,13,20,3,17).rotation.y=-.23;
    }
  }
  function soda(){
    b(root,black,0,5,0,98,10,60);
    b(root,wine,0,85,0,110,155,72,10);
    b(root,red,0,84,7,106,153,62,10);
    b(root,milk,0,155,3,105,17,68,8);
    b(root,chrome,0,130,37,99,38,5,2);
    sign(root,'FIZZ!',red,milk,0,130,40,94,33);
    b(root,ink,-17,64,38,61,80,5,2);
    for(let i=0;i<2;i++){
      const x=-29+24*i,col=i?brass:'#70a882';
      c(root,col,x,50,41,8,8,42,10);
      c(root,col,x,75,41,4,8,9,10);
      c(root,col,x,86,41,4,4,15,10);
      c(root,glint,x,95,41,5,5,4,10);
      c(root,milk,x,52,41,8.5,8.5,14,10);
    }
    b(root,chrome,32,77,38,24,51,7,2);
    b(root,ink,32,89,42,4,16,2);
    c(root,red,32,65,43,8,8,7,12).rotation.x=right;
    b(root,ink,32,34,39,28,12,5);
    for(const s of [-1,1])for(let i=0;i<5;i++)b(root,ink,s*55,28+i*5,-3,1,2,37);
  }
  switch(p.id){
    case 'desk':desk(false);break;
    case 'boss':desk(true);break;
    case 'chair':chair();break;
    case 'files':files();break;
    case 'copier':copier();break;
    case 'plant':plant();break;
    case 'water':cooler();break;
    case 'coffee':breakArea();break;
    case 'canteen':cafe();break;
    case 'snacks':soda();break;
  }
  return root;
}
function makeInbox3(n){
  const root=new THREE.Group();
  for(let i=0;i<Math.min(12,n);i++){
    const item=G3.group(root,52,73+i*3.45,0);
    item.rotation.y=Math.sin(i*2.75)*.12;
    G3.box(item,i%3?'#ffefc7':'#ef9a38',0,.7,0,30,2.3,40);
    G3.box(item,'#fff8df',0,2,0,28,1.1,38);
    G3.box(item,'#b93229',7,2.3,-17,9,1,7);
  }
  return root;
}

// A cutaway of the company. Every print, floor inlay and window view is drawn
// locally. X and Z match the navigable office, with north at the top of the plan.
function makeOffice3(){
  const {box,ball,group,cyl,mesh}=G3,root=new THREE.Group();
  const pi=Math.PI,night='#162e35',brass='#dd9d43',gold='#ffd377',ivory='#fff0c7',veneer='#753b2b';
  root.name='The office • architecture';
  let seed=7346;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  function mat(w,h,scale,lit,draw){
    const canvas=document.createElement('canvas');
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
    const c=canvas.getContext('2d');
    c.scale(canvas.width/w,canvas.height/h);
    c.textAlign='center';c.textBaseline='middle';c.direction='ltr';
    draw(c,w,h);
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
    return lit?new THREE.MeshLambertMaterial({map}):new THREE.MeshBasicMaterial({map,toneMapped:false});
  }
  function panel(p,m,x,y,z,w,h){return mesh(p,m,new THREE.PlaneGeometry(w,h),x,y,z)}
  function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function frame(c,col,x,y,w,h,l){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}
  function disk(c,col,x,y,r,b=r){c.beginPath();c.ellipse(x,y,r,b,0,0,pi*2);c.fillStyle=col;c.fill()}
  function poly(c,col,...v){
    c.beginPath();c.moveTo(v[0],v[1]);
    for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);
    c.closePath();c.fillStyle=col;c.fill();
  }
  function star(c,col,x,y,r){
    poly(c,col,x,y-r,x+r*.22,y-r*.2,x+r*.83,y,x+r*.22,y+r*.2,
      x,y+r,x-r*.22,y+r*.2,x-r*.83,y,x-r*.22,y-r*.2);
  }
  function label(c,str,col,x,y,s,w){
    c.font='1000 '+s+'px Ad,Arial,sans-serif';c.fillStyle=col;c.fillText(str,x,y,w);
  }
  function haze(c,x,y,a,b,...cols){
    const g=c.createLinearGradient(x,y,a,b);
    cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k));return g;
  }
  function rug(c,x,y,w,h,col,tint){
    rect(c,'#412d2855',x+3,y+5,w,h);rect(c,col,x,y,w,h);
    frame(c,night,x,y,w,h,2);frame(c,tint,x+6,y+6,w-12,h-12,2.5);
    frame(c,tint,x+13,y+13,w-26,h-26,1.4);
    for(let i=x+28;i<x+w-22;i+=28)for(let j=y+27;j<y+h-22;j+=28)
      poly(c,tint+'66',i-4,j,i,j-4,i+4,j,i,j+4);
  }
  const terrazzo=mat(1560,1560,2048/1560,true,c=>{
    // Bakelite checkerboard, flecked terrazzo, parquet and diner linoleum.
    for(const [x,y,d,a,b,seam] of [
      [0,0,65,'#f2d6a5','#d6b376','#9c7352'],
      [780,0,78,'#acd0bb','#c8d8bb','#6a9486'],
      [780,780,65,'#f2d19a','#eac487','#b7885a']
    ]){
      rect(c,seam,x,y,780,780);
      for(let i=0;i<780;i+=d)for(let j=0;j<780;j+=d){
        const u=x+i,v=y+j;
        rect(c,(i+j)%(2*d)?a:b,u+.55,v+.55,d-.95,d-.95);
        rect(c,'#fff5c958',u+.5,v+.5,d-1,1.8);
        for(let k=0;k<22;k++){
          const px=u+4+rand()*(d-10),py=v+4+rand()*(d-10);
          rect(c,k%2?'#fff8c850':'#57392d1b',px,py,1+rand()*3,1+rand()*2);
        }
        if(x&&y){
          rect(c,'#fff3ce',u+23,v+23,19,19);rect(c,'#b76948',u+25,v+25,15,15);
        }
      }
    }
    for(let i=858;i<1560;i+=78)for(let j=78;j<780;j+=78){
      poly(c,ivory,i-12,j,i,j-12,i+12,j,i,j+12);
      poly(c,'#9a5361',i-8,j,i,j-8,i+8,j,i,j+8);
    }
    const boards=['#d18c57','#e5a564','#da9556','#ecb16e','#c98551'];
    for(let i=0;i<6;i++)for(let j=0;j<6;j++){
      c.save();c.translate(i*130+65,780+j*130+65);if((i+j)%2)c.rotate(pi/2);
      for(let k=-65;k<65;k+=26){
        rect(c,boards[Math.floor(rand()*5)],-65,k,130,26);
        frame(c,'#995a3c',-65,k,130,26,1);
        for(let n=0;n<11;n++)rect(c,n%2?'#fff2be42':'#7a3d232b',-61+rand()*62,k+2+rand()*20,10+rand()*48,1);
      }c.restore();
    }
    // Executive carpets. Deep red in Sales, round in HR, abstract in Studio.
    rug(c,454,32,272,264,'#a93c2b','#edb960');
    rug(c,30,477,275,255,'#337365','#e7ca82');
    c.save();c.translate(1371,157);c.scale(1,.9);
    for(const [r,col] of [[151,night],[148,'#7a3444'],[139,'#e7aa74'],[136,'#813444'],[118,'#f6bf77'],[116,'#9f4558']])disk(c,col,0,0,r);
    for(let i=0;i<24;i++){c.rotate(pi/12);star(c,'#f5c288',0,127,7)}
    c.restore();
    c.save();c.translate(24,1238);
    rect(c,'#203e4a',0,0,272,274);frame(c,gold,8,8,256,258,2);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      c.save();c.translate(43+i*62,44+j*62);c.rotate(pi/2*((i+2*j)%4));
      poly(c,['#cd6646','#f4bd5b','#539b8c','#91c5ad'][(i+j)%4],-31,-31,31,-31,-31,31);
      star(c,ivory,0,0,9);c.restore();
    }c.restore();
    rug(c,875,975,252,251,'#356f65','#f6de9d');
    rug(c,1240,865,258,280,'#af4939','#eeca78');
    rug(c,891,1266,256,217,'#b34f33','#ecc577');
    // Brass inlaid walkway. The four-point star marks the only crossroads.
    for(let k=0;k<2;k++){
      c.save();if(k){c.translate(1560,0);c.rotate(pi/2)}
      rect(c,night,744,0,72,1560);rect(c,'#efb564',746,0,68,1560);
      rect(c,'#8e5b3c',748,0,64,1560);rect(c,'#f6d99c',751,0,58,1560);
      for(let j=26;j<1560;j+=52){
        rect(c,'#89553866',751,j+25.5,58,1);
        poly(c,'#a26443',770,j,780,j-10,790,j,780,j+10);
      }c.restore();
    }
    for(const [r,col] of [[51,night],[48,gold],[45,'#25505a']])rect(c,col,780-r,780-r,r*2,r*2);
    star(c,gold,780,780,39);
    // The lounge medallion reads straight across from the starting camera.
    c.save();c.translate(1340,1346);c.rotate(-pi/4);
    for(const [r,col] of [[157,night],[152,'#fed075'],[148,'#19575a'],[123,ivory],[119,'#34756c']])disk(c,col,0,0,r);
    c.save();for(let i=0;i<32;i++){c.rotate(pi/16);star(c,gold,0,136,i%2?9:6)}c.restore();
    label(c,'STAFF',ivory,0,-59,38,152);label(c,'LOUNGE',gold,0,-7,60,223);
    rect(c,ivory,-88,26,176,3);label(c,'BREAKS UNPAID',ivory,0,57,25,175);star(c,gold,0,90,12);
    c.restore();
    // Slanted bands of late-afternoon window light, clipped by the sash bars.
    for(let side=0;side<2;side++){
      c.save();if(side)c.transform(0,1,1,0,0,0);
      c.translate(side?55:32,22);c.transform(1,0,.42,1,0,0);
      for(let i=0;i<3;i++)for(let j=0;j<2;j++){
        const w=side?90:72;
        rect(c,haze(c,0,40,0,479,'#fffbd64a','#fff5ba5c','#fff6aa08'),i*(w+9),j*218+5,w,207);
      }c.restore();
    }
    for(let side=0;side<2;side++){
      c.save();if(side)c.transform(0,1,1,0,0,0);
      rect(c,haze(c,0,0,0,74,'#4e251c85','#331a0b12','#38130800'),0,0,1560,74);c.restore();
    }
  });
  const ground=panel(root,terrazzo,780,0,780,1560,1560);ground.rotation.x=-pi/2;ground.receiveShadow=true;
  for(const [y,h,w,col] of [[-6,11,1563,'#6b3625'],[-13,4,1566,brass],[-25,21,1565,'#492a25'],[-37,5,1560,night]])box(root,col,780,y,780,w,h,w);


  function view(c,w,h,late){
    rect(c,haze(c,0,0,0,h*.85,...(late?['#34597a','#cd7180','#ffc267','#ffde8d']:['#328c9a','#9bcdbe','#f8df8c','#efa75b'])),0,0,w,h);
    const x=w*(late?.73:.27),y=h*.37;
    const halo=c.createRadialGradient(x,y,10,x,y,82);halo.addColorStop(0,'#fff6a8cd');halo.addColorStop(1,'#ffe27200');
    rect(c,halo,0,0,w,h);disk(c,'#ffffbd',x,y,24);
    for(let i=0;i<9;i++)disk(c,i%2?'#ffe8b399':'#fffacd6a',w*rand(),h*(.15+.47*rand()),22+rand()*55,1+rand()*2);
    // Stepped towers, water tanks, antennas and late shifts in neighboring offices.
    for(let l=0;l<3;l++){
      const a=['#a57b70','#49636c','#253d4a'][l],b=['#c49778','#718d8d','#436170'][l];
      for(let u=-7;u<w;){
        const n=15+rand()*(12+17*l),v=h*(.47+l*.13+rand()*.19);
        const needle=rand()<.25;
        if(needle){
          rect(c,a,u+n*.18,v-12,n*.64,14);rect(c,b,u+n*.29,v-26,n*.42,14);
          rect(c,a,u+n*.57,v-26,n*.14,14);
          rect(c,a,u+n*.5,v-47,1.4,24);disk(c,'#ffb657',u+n*.5,v-47,1.4);
        }else if(rand()>.52){
          rect(c,a,u+4,v-6,n*.34,9);rect(c,b,u+n*.5,v-3,n*.32,7);
        }
        rect(c,a,u,v,n,h);rect(c,b,u,v,n*.76,h);
        rect(c,'#fff6b67a',u,v,n*.76,1.3);
        if(l)for(let j=u+3;j<u+n-3;j+=6)for(let k=v+4;k<h;k+=9)
          rect(c,rand()>.65?'#ffdf89':'#183c49aa',j,k,2.9,4.8);
        u+=n-1.5;
      }
    }
    for(let i=0;i<3;i++){
      const x=w*(late?.32:.68)+i*13,y=32+Math.sin(i*4)*6;
      poly(c,'#294652',x-6,y-3,x,y,x+6,y-3,x,y+2);
    }
    for(let i=0;i<2;i++){
      const a=w*(i*.45+.27);
      poly(c,'#fffbd126',a,0,a+31,0,a-50,h,a-81,h);poly(c,'#fffbd138',a+37,0,a+42,0,a-39,h,a-44,h);
    }
  }
  function windowBay(p,x,w,late=false){
    const y=167,h=160;
    box(p,veneer,x,y,3,w+20,h+19,9);
    box(p,ivory,x,y,8,w+16,h+14,7);
    box(p,night,x,y,11,w+7,h+7,7);
    panel(p,mat(w,h,2.5,false,(c,w,h)=>view(c,w,h,late)),x,y,15,w,h);
    for(const d of [-1,1]){
      box(p,night,x+d*w/6,y,17,5,h,5);
      box(p,ivory,x+d*w/6,y,19.7,2,h,1);
    }
    box(p,night,x,y-18,17,w,5,5);box(p,'#e3dcc1',x,y-17,20,w,1.7,1);
    box(p,veneer,x,y-h/2-7,13,w+31,9,32,1.6);box(p,brass,x,y-h/2-2,13,w+31,2,32);
    for(let i=0;i<(late?3:4);i++){
      const b=box(p,late?'#de974c':'#ffcc76',x,y+h/2-9*i,22,w+10,2.6,16);b.rotation.x=.46;
    }
    box(p,night,x-w*.42,y+45,31,1,74,1);ball(p,brass,x-w*.42,y+9,31,3,5,3);
  }
  function poster(p,x,k){
    const w=k===3?129:126,h=150;
    box(p,night,x,166,5,w+16,h+16,9);box(p,brass,x,166,10,w+11,h+11,3);
    const print=mat(w,h,3.2,false,c=>{
      rect(c,ivory,0,0,w,h);c.save();c.beginPath();c.rect(5,5,w-10,h-10);c.clip();
      const cx=w/2;
      if(k===3){
        rect(c,brass,0,0,w,h);
        for(let j=0;j<16;j++){
          const u=j*pi/8;
          poly(c,'#ffe290',cx,80,cx+150*Math.cos(u),80+150*Math.sin(u),cx+150*Math.cos(u+.21),80+150*Math.sin(u+.21));
        }
        if(typeof adBust==='function')adBust(c,'ben',10,29,112,0,1,true);
        else{disk(c,night,cx,72,33);star(c,ivory,cx,72,22)}
        rect(c,'#b83226',0,0,w,35);label(c,'SMILE!',ivory,cx,22,29,w-17);
        rect(c,night,0,113,w,44);label(c,'IT’S COMPANY',ivory,cx,123,12,w-17);label(c,'POLICY',ivory,cx,138,16,w-18);
      }else if(k===0){
        rect(c,'#1d665c',0,0,w,h);
        label(c,'WE ARE',ivory,cx,24,21,103);label(c,'FAMILY',gold,cx,48,27,103);
        for(const dx of [-32,32,0]){
          let x=cx+dx,y=dx?85:74;
          disk(c,night,x,y,15);disk(c,dx?brass:gold,x,y,13);
          poly(c,night,x-21,120,x-11,y+14,x+11,y+14,x+21,120);
          poly(c,dx?brass:gold,x-19,119,x-10,y+15,x+10,y+15,x+19,119);
        }
        label(c,'NO EXCEPTIONS',ivory,cx,134,12,107);
      }else if(k===1){
        rect(c,'#8f3548',0,0,w,h);label(c,'WE CARE',ivory,cx,27,24,103);
        for(let i=0;i<18;i++){
          c.save();c.translate(cx,75);c.rotate(i*pi/9);rect(c,brass,-1,30,2,10);c.restore();
        }
        poly(c,night,8,75,32,53,cx,47,94,53,118,75,94,97,cx,103,32,97);
        disk(c,ivory,cx,75,43,21);disk(c,brass,cx,75,21);disk(c,night,cx,75,14);star(c,ivory,cx-7,67,8);
        label(c,'WE WATCH',gold,cx,126,22,106);
      }else{
        rect(c,'#2a4257',0,0,w,h);
        label(c,'MAKE IT',ivory,cx,24,20,108);label(c,'BIGGER!',gold,cx,49,28,108);
        for(let i=0;i<18;i++){
          const a=i*pi/9;
          poly(c,'#f2683f',cx,99,cx+52*Math.sin(a),99+40*Math.cos(a),cx+56*Math.sin(a+.19),99+39*Math.cos(a+.19));
        }
        disk(c,brass,cx,99,27);star(c,ivory,cx,99,25);
      }
      c.restore();
    });panel(p,print,x,166,12.2,w,h);
  }
  function signboard(p,x,k){
    const colors=['#ad3627','#7b3043','#17475e'],w=214,h=148;
    box(p,night,x,167,5,w+11,h+11,11,3);box(p,brass,x,167,10,w+7,h+7,5,2);
    const print=mat(w,h,3,false,c=>{
      rect(c,colors[k],0,0,w,h);frame(c,ivory,3,3,w-6,h-6,3);
      frame(c,gold,8,8,w-16,h-16,1.1);
      for(const i of [15,w-15])for(const j of [15,h-15])disk(c,brass,i,j,2.2);
      rect(c,gold,25,39,w-50,2);rect(c,ivory,28,44,w-56,1);
      disk(c,colors[k],w/2,40,30);disk(c,gold,w/2,40,25);disk(c,night,w/2,40,22);disk(c,ivory,w/2,40,20);
      label(c,'0'+(k+1),night,w/2,41,23,33);
      const name=['SALES','HR','STUDIO'][k];
      label(c,name,night,w/2+2,94,55,w-35);label(c,name,ivory,w/2,91,55,w-35);
      label(c,['HIT YOUR QUOTA','HUMAN RESOURCES','CREATIVE DEPT.'][k],gold,w/2,125,14,w-40);
    });
    panel(p,print,x,167,13.2,w,h);
  }


  function clock(p,x){
    const s=group(p,x,169,9);
    for(let j=0;j<12;j++){
      const arm=group(s);arm.rotation.z=j*pi/6;
      box(arm,night,0,41,0,2.7,42,3);
      cyl(arm,j%2?brass:'#cd4e30',0,48,0,1,10,26,4);
      if(j%2===0)ball(arm,night,0,64,0,4,4,4);
      box(arm,night,0,28,14,j%3?1.6:3.5,6,1.4);
    }
    for(const [r,z,col] of [[39,1,night],[36,6,brass],[32,10,ivory]]){
      const face=cyl(s,col,0,0,z,r,r,6,32);face.rotation.x=pi*.5;
    }
    for(const [a,h,col] of [[1.04,19,night],[-1.08,26,night],[-2.64,29,'#c72e21']]){
      const hand=group(s,0,0,16);hand.rotation.z=a;box(hand,col,0,h/2,0,h>27?1.4:3,h,1.5);
    }
    ball(s,'#b72617',0,0,18,4,4,3);
  }
  const exitLight=mat(116,29,3,false,(c,w,h)=>{
    rect(c,'#be331f',0,0,w,h);frame(c,gold,2,2,w-4,h-4,1.3);
    label(c,'EXIT',ivory,w/2,16,25,69);
    poly(c,gold,9,18,20,18,14,10);poly(c,ivory,w-9,11,w-20,11,w-14,19);
  });
  function door(p,x,k){
    const s=group(p,x,0,0),col=['#92402a','#673342','#153b50'][k];
    box(s,night,0,110,8,149,220,19);box(s,col,0,110,14,142,219,15);
    for(const d of [-1,1]){
      box(s,brass,68*d,106,22,4,211,5);
      box(s,night,30*d,103,22,58,204,4);
      box(s,col,30*d,103,25,55,201,4);
      box(s,'#c68849',30*d,118,27,48,159,3);
      box(s,'#93b6a5',30*d,118,29,44,154,2);
      box(s,'#d9e7c5',27*d,118,30.3,36,151,.9);
      for(let j=0;j<5;j++)box(s,'#abceb9',30*d-16+j*8,117,31,1.5,151,1);
      box(s,brass,30*d,14,28,54,19,3);
      box(s,night,d*11,100,32,10,48,4);
      box(s,brass,d*11,100,36,5,43,6);
      box(s,brass,d*11,100,42,5,31,7,2);
    }
    box(s,brass,0,213,22,139,4,5);
    box(s,night,0,238,10,128,39,20,2.3);
    box(s,brass,0,238,21,122,34,5);
    panel(s,exitLight,0,238,24,116,29);
    box(s,night,85,112,5,20,40,9);
    box(s,brass,85,112,10,17,36,4);
    ball(s,'#b93122',85,112,13,6,6,4);
  }
  function wall(p,k,left){
    const paper=['#ffce83','#dfaba1','#4b7b82','#9dc5a6'][k],
      lower=['#955232','#854755','#234457','#34665c'][k],
      trim=['#753b29','#5a2c3b','#183443','#1e4844'][k],
      pinstripe=['#eab877','#cb998a','#426b74','#8bb599'][k];
    box(p,paper,390,136,-10,780,272,20);
    for(let u=15;u<773;u+=22)box(p,pinstripe,u,169,.35,2.3,187,1);
    box(p,lower,390,39,2,780,78,7);
    for(let u=0;u<=780;u+=65){
      box(p,trim,u,36,6,5,70,4);
      box(p,brass,u+2,36,8,1.2,64,1.5);
    }
    box(p,trim,390,8,7,780,16,11);
    box(p,brass,390,16,9,780,2,7);
    box(p,trim,390,73,6,780,10,14);
    box(p,brass,390,79,6,780,3,15);
    box(p,trim,390,266,-3,780,12,31);
    box(p,brass,390,274,-3,780,5,33);
    box(p,night,390,278,-3,780,4,34);
    for(let x of [5,775]){
      box(p,trim,x,135,6,12,270,15);
      box(p,brass,x,133,14,2,267,2);
    }
    if(k===3){
      signboard(p,140,0);poster(p,346,3);windowBay(p,591,280);
      return;
    }
    const at=x=>left?780-x:x;
    door(p,at(352),k);clock(p,at(523));poster(p,at(678),k);
    if(k===0)windowBay(p,143,210,true);
    else signboard(p,at(137),k);
  }
  wall(group(root),0,false);
  wall(group(root,780,0,0),1,false);
  for(let i=0;i<2;i++){
    const p=group(root,0,0,780*(i+1));p.rotation.y=pi/2;
    wall(p,i?2:3,true);
  }
  // Brass-capped posts join the two wings and finish the cut ends.
  for(const [x,z] of [[3,3],[2,780],[780,2],[2,1555],[1555,2]]){
    box(root,night,x,139,z,21,280,21);
    box(root,brass,x+10,138,z+10,4,272,4);
    for(const y of [13,76,269])box(root,brass,x,y,z,25,8,25,1);
  }
  return root;
}

// The title is its own miniature sound stage. The same jointed actors walk the office.
function makeTitle3(){
  const T=THREE,{group,box,cyl,bake,mesh}=G3,stage=new T.Scene();
  const camera=new T.OrthographicCamera(-500,500,300,-300,1,6000);
  const warm=new T.DirectionalLight(0xffe1b5,2.06),rim=new T.DirectionalLight(0xff6a25,3.15);
  warm.position.set(2,4,5);rim.position.set(-2,1,-3);
  const bounce=new T.PointLight(0xff7623,1,900,1.8);
  stage.add(warm,rim,bounce,new T.HemisphereLight(0xffedd3,0xff7662,1.54));
  const wall=group(stage),r=rng(935),dark='#192d34';
  const poster=sheet(2048,768),g=poster.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,768);
  for(const [v,c] of [[0,'#0f2836'],[.34,'#315365'],[.6,'#e25a38'],[.77,'#ffb131'],[1,'#ff751c']])sky.addColorStop(v,c);
  g.fillStyle=sky;g.fillRect(0,0,2048,768);
  oval(g,1024,427,241,241,'#fff3a2');
  rays(g,1024,435,1500,27,'#ffd47b24');
  for(let i=0;i<141;i++){
    const x=r()*2048,y=26+r()*350;
    if(i%12===0)shine(g,x,y,13,'#fce6af');
    else oval(g,x,y,1.8,1.8,'#fcf4cc');
  }
  for(let i=0;i<80;i++){
    const x=r()*2080,y=245+r()*176;
    oval(g,x,y,55+r()*130,r()*15,'#ffc7853b');
  }
  for(let k=0;k<2;k++){
    for(let x=0;x<2050;){
      const width=28+Math.floor(63*r()),y=348+k*140+r()*181,c=k?'#282637':'#81453f';
      rect(g,x,y,width,768-y,c);
      if(r()<.58){rect(g,x+width*.23,y-21,width*.54,22,c);line(g,[x+width/2,y,x+width/2,y-42-r()*49],c,4)}
      for(let u=x+7;u<x+width-10;u+=14)for(let v=y+8;v<757;v+=23){
        if(r()<.66)rect(g,u,v,6,11,r()>.6?'#ffbb65':'#e27045');
      }
      x+=width-1;
    }
  }
  const map=new T.CanvasTexture(poster);map.colorSpace=T.SRGBColorSpace;
  const skyMat=new T.MeshBasicMaterial({map});
  mesh(wall,skyMat,new T.PlaneGeometry(1720,730),0,276,-610);
  box(wall,'#603428',0,-20,258,2800,40,1810);
  for(let x=-860;x<=860;x+=172){
    box(wall,dark,x,290,-592,14,710,22);
    box(wall,'#a95832',x-6,290,-577,3,706,7);
  }
  for(const y of [88,308,550])box(wall,dark,0,y,-584,1840,10,29);
  for(let i=0;i<8;i++){
    const bar=box(wall,'#25383d',0,535-i*17,-556,1870,11,37);
    bar.rotation.x=.34;
  }
  box(wall,'#492427',0,39,-550,1900,98,52);
  box(wall,'#ed8e44',0,88,-536,1900,7,48);
  for(let i=-12;i<=12;i++)box(wall,'#26363a',i*71,-.3,36,2,1,1070);
  for(let i=-7;i<=7;i++)box(wall,'#362329',0,-.3,i*71,1790,1,2);
  bake(wall);
  const hero=makeClerk3('you'),staff=['ben','ruth','gus','rose'].map(makeClerk3);
  for(const a of [hero,...staff])stage.add(a.root);
  const decor=['desk','files','plant','desk','copier','chair','plant'].map((id,i)=>{
    const p=makeProp3({id,u:25,v:25,w:153,d:80},i===0?6:i);
    stage.add(bake(p));return p;
  });
  // Curved tapered meshes in three concentric colors, plus a cloud of embers.
  const fire=group(stage);
  const layers=[0xeb3617,0xff971d,0xffec67].map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide}));
  const tongues=[];
  for(let layer=0;layer<3;layer++){
    const geo=new T.CylinderGeometry(.001,.55,1,7,11,true);geo.translate(0,.5,0);
    const pos=geo.attributes.position;
    for(let j=0;j<pos.count;j++){
      const h=pos.getY(j),q=1+Math.sin(h*PI)*.48+.28*Math.sin(h*PI*2);
      pos.setXYZ(j,pos.getX(j)*q+h*h*.47-.28*Math.sin(h*PI*2)*h,h,pos.getZ(j)*q);
    }
    const m=new T.InstancedMesh(geo,layers[layer],120);
    m.frustumCulled=false;fire.add(m);tongues.push(m);
  }
  const tmp=new T.Object3D();
  let n=0;
  function flame(x,y,z,w,h,time,k){
    const swirl=Math.sin(time*6.2+k*9.14),wobble=Math.cos(time*8.7+k);
    for(let i=0;i<3;i++){
      const m=tongues[i];
      tmp.position.set(x-i*.032*w,y-i*1.7,z+i*w*.27);
      tmp.scale.set(w*(1-i*.22),h*(1-i*.21)*(1+.13*wobble),w*(.64-i*.13));
      tmp.rotation.set(.07*wobble,k%2?PI:0,.19*swirl+.15*wobble);
      tmp.updateMatrix();m.setMatrixAt(n,tmp.matrix);
    }
    n++;
  }
  const smudge=sheet(128,128),sc=smudge.getContext('2d'),soft=sc.createRadialGradient(64,64,12,64,64,64);
  soft.addColorStop(0,'rgba(26,12,17,.86)');soft.addColorStop(.65,'rgba(30,12,17,.36)');soft.addColorStop(1,'rgba(35,16,16,0)');sc.fillStyle=soft;sc.fillRect(0,0,128,128);
  const matShadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(smudge),transparent:true,depthWrite:false});
  const castShadows=[hero,...staff].map(()=>{const o=mesh(stage,matShadow,new T.PlaneGeometry(1,1));o.rotation.x=-PI/2;return o});
  const scraps=[];
  for(let i=0;i<11;i++){
    const s=group(stage);
    box(s,'#fff0c5',0,0,0,25,32,1);
    for(let j=0;j<4;j++)box(s,j?'#945b41':'#cd3321',0,8-j*5,.65,j?18:12,j?1.1:3,.5);
    bake(s);scraps.push(s);
  }
  const spark=new T.InstancedMesh(new T.BoxGeometry(1,1,1),layers[2],80);
  spark.frustumCulled=false;stage.add(spark);
  const match=new T.Vector3(),up=new T.Vector3(0,162,0);
  function draw(renderer,c,w,h,time,logo){
    const ar=w/h,narrow=ar<.99,span=580,width=ar*span,tilt=.173;
    camera.left=-width/2;camera.right=width/2;
    camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();
    camera.position.set(17*Math.sin(time*.34),up.y+1950*Math.sin(tilt),1950*Math.cos(tilt));camera.lookAt(up);
    const at=(obj,x,bottom,z,sz,turn=0)=>{
      obj.scale.setScalar(sz);
      obj.position.set((x-.5)*width,162+((.5-bottom)*span+z*Math.sin(tilt))/Math.cos(tilt),z);
      obj.rotation.y=turn;
    };
    const s=Math.min(1,ar/.57);
    const depth=y=>((y-.5)*span-162*Math.cos(tilt))/Math.sin(tilt);
    const stand=(obj,x,base,sz,turn)=>{at(obj,x,base,depth(base),sz,turn);obj.position.y=.4};
    stand(decor[0],narrow?.455:.46,narrow?.644:.715,narrow?.98:1.64,-.19);
    stand(decor[1],.88,.672,narrow?1.48:1.98,-.15);
    stand(decor[2],.112,.69,1.96,.57);
    stand(decor[3],narrow?1.16:1.01,.853,1.43,-.54);
    stand(decor[4],.212,.693,1.71,.39);
    stand(decor[5],narrow?.51:.549,.891,narrow?1.07:1.53,.47);
    stand(decor[6],.962,.68,1.82,.57);
    const heroH=narrow?Math.min(.595,1.12*ar):.722;
    stand(hero.root,narrow?.209:.218,narrow?.323+heroH:.36+heroH,heroH*span/155,.24+.038*Math.sin(time*1.9));
    hero.pose(time,'evil');
    const block=narrow?[[.764,.698,.367,71],[.702,.922,.36,183]]:[[.644,.883,.432,56],[.842,.914,.485,145],[.475,.825,.333,-55],[.97,.742,.29,-180]];
    n=0;
    const fr=Math.min(1500,width);
    for(let i=0;i<28;i++){
      const a=i/27;
      flame((a-.5)*fr,2,-167,fr/16,114+76*Math.abs(Math.sin(i*4.324)),time,100+i);
    }
    for(const [i,a] of staff.entries()){
      a.root.visible=i<block.length;
      if(!a.root.visible)continue;
      const [x,y,size,z]=block[i],sc=size*span/155*(narrow?s:1);
      stand(a.root,x+.009*Math.sin(time*4+i),y,sc,(i%2?-.38:.12)+.14*Math.sin(time*5+i));
      a.pose(time+i*.63,'panic');
      const p=a.root.position;
      for(let j=-2;j<=2;j++)flame(p.x+j*11*sc,p.y+(35-4*Math.abs(j))*sc,p.z+(24-2*Math.abs(j))*sc,sc*(14+4*Math.abs(j)),sc*(30+10*Math.abs(j)),time,18+i*8+j);
    }
    [hero,...staff].forEach((a,i)=>{
      const shade=castShadows[i],pos=a.root.position;shade.visible=a.root.visible;
      shade.position.set(pos.x,1.8,pos.z);shade.scale.set(137*a.root.scale.x,105*a.root.scale.x,1);
    });
    hero.match.getWorldPosition(match);bounce.position.copy(match);bounce.position.z+=24;
    bounce.intensity=10020+970*Math.sin(7*time);
    flame(match.x,match.y,match.z+6,heroH*41,heroH*83,time,74);
    flame(match.x+heroH*7,match.y+heroH*3,match.z+11,heroH*22,heroH*56,time,-4);
    for(let i=0;i<29;i++){
      const x=i/28;
      const rise=120*Math.pow(2*Math.abs(x-.51),2.2);
      flame((x-.5)*width,1,depth(1.032),Math.max(31,width/14),72+rise*.80+26*Math.sin(i*1.34),time,i);
    }
    for(const m of tongues){m.count=n;m.instanceMatrix.needsUpdate=true}
    for(const [i,p] of scraps.entries()){
      const q=(i*.632+time*.091)%1;
      const x=(i*.387+.151)%1;
      p.visible=!(x<.39&&x>.095)&&(!narrow||i<5);
      at(p,x+.025*Math.cos(time*1.77+i),.91-q*.69,5-i*27,Math.min(1.32,ar)*(.58+i%3*.29));
      p.rotation.z=i+.39*Math.cos(2*time+i);p.rotation.y=Math.sin(time+i);
    }
    for(let j=0;j<spark.count;j++){
      const life=(time*.223+j*.38454)%1;
      tmp.position.set(((j*.617)%1-.5)*fr+12*Math.sin(life*6+j),-45+life*413,200+Math.sin(j)*185);
      tmp.rotation.set(.28,j,.3*Math.cos(j+life*8));tmp.scale.setScalar(2.8*(1-life));tmp.scale.y*=2.6;
      tmp.updateMatrix();spark.setMatrixAt(j,tmp.matrix);
    }
    spark.instanceMatrix.needsUpdate=true;
    renderer.render(stage,camera);
    c.clearRect(0,0,w,h);
    const logoWidth=Math.min(w*(narrow?.852:.7),h*.896);
    const logoY=narrow?Math.max(59,h*.106):Math.max(20,h*.051);
    const logoX=w*(narrow?.46:.48);
    c.save();c.shadowColor='#1b1418';c.shadowBlur=14;c.shadowOffsetY=7;
    paintLogo3(c,logoX,logoY,logoWidth,time,logo);c.restore();
    c.save();c.translate(logoX+logoWidth*.493,logoY+logoWidth*.20);
    c.rotate(.13);const r3=logoWidth*.085;
    burst(c,1,3,r3+2,14,'#481a19','#481a19',4);
    burst(c,0,0,r3,14,'#ffbc39','#fff1cc',2.5);
    mark(c,'3D',0,r3*.08,r3*.95,'#4b2018',r3*1.47);c.restore();
  }
  return {draw};
}

// A second camera for the interview closeups. Keep the desk puzzles as printed inserts.
const interview3=(()=>{
  let gl,studio,camera,actorL,managers,wallMat,spools,signal;
  let failed=false,last=-100,lastId='';
  function init(){
    const T=THREE;
    const {mesh,box,cyl,group,bake,ball}=G3;
    gl=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
    gl.setSize(840,423,false);
    studio=new T.Scene();
    camera=new T.OrthographicCamera(-98,98,49.35,-49.35,3,1000);
    const sunLamp=new T.DirectionalLight(0xffecd5,2.0),kicker=new T.DirectionalLight(0xff9d45,2.18);
    sunLamp.position.set(3,4,6);kicker.position.set(-1,3,-5);
    studio.add(sunLamp,kicker,new T.HemisphereLight(0xfffbed,0xe2ac88,1.58));
    const set=group(studio),rich='#622e23',black='#193138',cream='#ffe4ad',brass='#ffc157';
    wallMat=new T.MeshBasicMaterial({color:0x226c67});
    box(set,wallMat,0,106,-75,250,150,5);
    for(let i=-9;i<=9;i++){
      box(set,rich,i*13,108,-71,1,142,3);
      box(set,brass,i*13+.7,108,-70,.38,142,3);
    }
    for(let x of [-68,68]){
      box(set,black,x,127,-60,70,100,9);
      box(set,new T.MeshBasicMaterial({color:0xffc278}),x,127,-54.6,64,94,1);
      for(let j=0;j<11;j++){
        const slat=box(set,'#74412a',x,170-j*8,-52,68,5,5);slat.rotation.x=.28;
      }
      for(let i of [-1,1])box(set,black,x+i*23,120,-48,1,107,1);
    }
    box(set,'#ac5430',0,79,48,238,10,100,2);
    box(set,'#ed9841',0,84.4,48,230,1,101);
    const recorder=group(set,0,84.9,52);
    box(recorder,black,0,13,0,67,29,23,3);
    box(recorder,'#829e93',0,13,11,63,26,3,1);
    box(recorder,'#b99456',0,28,1,61,1.5,19);
    for(const i of [-1,1]){
      cyl(recorder,black,i*15,13,13,11.7,11.7,2,22).rotation.x=PI/2;
      cyl(recorder,'#e8ddbd',i*15,13,14,10.1,10.1,2,22).rotation.x=PI/2;
    }
    bake(set);signal=new T.MeshBasicMaterial({color:'#f33121'});
    ball(studio,signal,0,99,67,2.4,2.4,1.6);
    spools=[-1,1].map(i=>{
      const wheel=group(studio,15*i,97.9,67.2);
      for(let k=0;k<3;k++)cyl(wheel,black,6*Math.sin(2*PI*k/3),6*Math.cos(2*PI*k/3),0,2.8,2.8,.7).rotation.x=PI/2;
      cyl(wheel,brass,0,0,0,1.65,1.65,2).rotation.x=PI/2;
      return bake(wheel);
    });
    actorL=makeClerk3('you');studio.add(actorL.root);
    actorL.root.position.set(-53,0,9);
    managers=departments.map(d=>{
      const a=makeClerk3(d.manager);a.root.position.set(53,d.manager==='boss'?-4:0,3);
      studio.add(a.root);return a;
    });
  }
  return function(c){
    if(failed){interviewArt(c);return}
    if(!gl){
      try{init()}catch(err){failed=true;interviewArt(c);return}
    }
    if(gl.getContext().isContextLost()){interviewArt(c);return}
    const code=scene+floorIndex+person.id;
    if(lastId!==code||!reduce&&t-last>=.046){
      const time=reduce?2:t,age=reduce?3:t-entered;
      wallMat.color.set(departments[floorIndex].color);
      const v=managers[floorIndex];
      managers.forEach((a,i)=>a.root.visible=i===floorIndex);
      actorL.pose(time,'idle');actorL.root.rotation.y=.63+.08*Math.sin(1.82*time);
      v.pose(time+.7,'idle');v.root.rotation.y=-.52+.1*Math.cos(time*2.1);
      v.root.rotation.x=(.018*Math.sin(4.38*time))-.011;
      spools.forEach(o=>o.rotation.z=2.8*time);
      signal.color.set(Math.sin(6*time)>.13?'#ff291c':'#611c1b');
      camera.zoom=1-.085*Math.exp(-3*age);camera.updateProjectionMatrix();
      camera.position.set(6*Math.cos(time*.61),161,360);camera.lookAt(0,119,10);
      gl.render(studio,camera);last=t;lastId=code;
    }
    c.save();c.drawImage(gl.domElement,0,0,560,282);rect(c,2,2,556,278,null,ink,4);
    c.translate(280,82);c.rotate(-.039);
    rect(c,-68,-65,142,136,'#28151770');rect(c,-71,-69,142,136,cream,ink,3);
    rect(c,-64,-62,128,96,pale,ink,1.5);
    c.save();c.beginPath();c.rect(-64,-62,128,96);c.clip();
    rays(c,0,-6,130,17,'#ffe59a');
    adBust(c,person.id,-57,-62,114,t,1);c.restore();
    artWords(c,who(person.id),0,51,22,129);
    rect(c,-21,-74,42,13,'#f2b256',ink,2);c.restore();
  };
})();

// Handcrafted diorama, independent of the original game's save and renderer.
const D3=(()=>{
  let renderer=null,office=null,opening=null;
  let yaw=Math.PI/4,targetYaw=yaw,scale=1,targetScale=1,tilt=.52,angle=1;
  let focus=null,oldW=-1,oldH=-1,cut=0,lost=false;
  let density=1.75,slowTime=0;
  const surface=$('stage3'),touches=new Map();
  function setup(){
    if(!G3){return false}
    try{
      const T=THREE;
      renderer=new T.WebGLRenderer({canvas:surface,alpha:true,antialias:true,powerPreference:'high-performance'});
      renderer.outputColorSpace=T.SRGBColorSpace;
      renderer.setClearColor(0x000000,0);
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFShadowMap;
      renderer.shadowMap.autoUpdate=false;
      surface.addEventListener('webglcontextlost',e=>{
        e.preventDefault();lost=true;$('restore3').hidden=false;
      });
      surface.addEventListener('webglcontextrestored',()=>{
        lost=false;$('restore3').hidden=true;renderer.shadowMap.needsUpdate=true;lastTitle=-1;oldW=0;resize();
      });
      return true;
    }catch(err){console.warn('WebGL unavailable',err);return false}
  }
  function syncSize(){
    if(!W||!H)return;
    if(oldW===W&&oldH===H)return;
    oldW=W;oldH=H;
    renderer.setPixelRatio(Math.min(Math.sqrt(1780000/(W*H)),ratio,density));
    renderer.setSize(W,H,false);
  }
  function openingFrame(c,w,h,time,logo){
    if(!renderer||lost||!w||!h)return;
    syncSize();
    if(!opening)opening=makeTitle3();
    opening.draw(renderer,c,w,h,time,logo);
  }
  function build(){
    const T=THREE,{box,group,mesh,bake}=G3;
    const set=new T.Scene(),camera=new T.PerspectiveCamera(32,1,16,6400);
    const sunKey=new T.DirectionalLight(0xffdfaa,2.08);
    sunKey.position.set(157,1250,1290);sunKey.target.position.set(754,0,789);set.add(sunKey,sunKey.target);
    sunKey.castShadow=true;
    Object.assign(sunKey.shadow.camera,{left:-1120,right:1120,top:1110,bottom:-1110,near:110,far:2800});
    sunKey.shadow.camera.updateProjectionMatrix();
    sunKey.shadow.mapSize.set(2048,2048);sunKey.shadow.bias=-.00028;sunKey.shadow.normalBias=1.55;
    const fillLight=new T.HemisphereLight(0xfff6e4,0xd5a496,1.86);
    const rim=new T.DirectionalLight(0xffbc74,1.35);rim.position.set(100,260,-420);
    const cool=new T.DirectionalLight(0xa3deff,.62);cool.position.set(450,290,128);
    set.add(fillLight,rim,cool);
    const shell=makeOffice3();
    bake(shell);shell.traverse(m=>{if(m.isMesh){m.receiveShadow=true;m.castShadow=false}});
    set.add(shell);
    set.fog=new T.FogExp2(0xf5cf9c,.000116);
    const actors=new Map();
    const stamp=sheet(128,128),p=stamp.getContext('2d'),shade=p.createRadialGradient(64,64,8,64,64,63);
    shade.addColorStop(0,'rgba(35,14,16,0.59)');shade.addColorStop(.6,'rgba(39,16,16,0.25)');shade.addColorStop(1,'rgba(39,16,16,0)');
    p.fillStyle=shade;p.fillRect(0,0,128,128);
    const shadeTex=new T.CanvasTexture(stamp);shadeTex.colorSpace=T.SRGBColorSpace;
    const soft=new T.MeshBasicMaterial({map:shadeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
    const plane=new T.PlaneGeometry(1,1);
    function groundShade(root,w,d){
      const m=mesh(root,soft,plane,0,2.1,0);m.rotation.x=-PI/2;m.scale.set(w,d,1);
      return m;
    }
    const parts=Array.from({length:16},()=>group(set));
    const shadowMatrices=[];
    for(const [i,f] of fixtures.entries()){
      const prop=makeProp3(f,i);
      prop.position.set(f.u,0,f.v);prop.rotation.y=f.flip<0?PI/2:0;
      parts[Math.floor(f.u/390)+4*Math.floor(f.v/390)].add(prop);
      shadowMatrices.push(new T.Matrix4().compose(new T.Vector3(f.u+5,1.87,f.v+4),
        new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2),new T.Vector3(f.w*1.8+17,f.d*1.8+17,1)));
    }
    const shadows=new T.InstancedMesh(plane,soft,shadowMatrices.length);
    shadowMatrices.forEach((x,i)=>shadows.setMatrixAt(i,x));set.add(shadows);
    parts.forEach(bake);
    const personal=fixtures[bayFixtures.length*3];
    const stacks=group(set,personal.u,0,personal.v);stacks.rotation.y=PI/2;
    let workload=-1;
    const outlines=group(set);
    const ringMaterial=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide});
    const black=ringMaterial('#3c2422'),gold=ringMaterial('#ffb323'),red=ringMaterial('#fc4823'),white=ringMaterial('#fff4c5'),jade=ringMaterial('#3dffbf');
    function ring(root,size,mat){
      const g=group(root);
      const rim=mesh(g,black,new T.RingGeometry(size-6,size+2,44),0,2.4,0);
      const mid=mesh(g,white,new T.RingGeometry(size-5,size+1,44),0,2.7,0);
      const core=mesh(g,mat,new T.RingGeometry(size-4,size-.4,44),0,3.1,0);
      for(const r of [rim,mid,core])r.rotation.x=-PI*.5;
      return {root:g,core};
    }
    const feet=ring(outlines,34,gold);
    const targets=[0,1,2,3].map(()=>ring(outlines,60,gold));
    const trail=group(set);
    const dotMaterial=new T.MeshBasicMaterial({color:0xff502c}),dotGeom=new T.CylinderGeometry(4.6,5,2.7,10);
    const dots=new T.InstancedMesh(dotGeom,dotMaterial,112);dots.frustumCulled=false;trail.add(dots);
    const passGroup=group(set);
    let gone='';
    function updateWork(){
      if(workload!==chapter){
        workload=chapter;
        stacks.traverse(m=>{if(m.geometry)m.geometry.dispose()});
        stacks.clear();
        if(chapter){const papers=makeInbox3(chapter);bake(papers);stacks.add(papers)}
      }
      const departed=firedOrder.filter(id=>step!==3||id!==person.id||!walkout.length);
      if(gone===departed.join(','))return;
      gone=departed.join(',');
      passGroup.traverse(m=>{if(m.geometry)m.geometry.dispose()});passGroup.clear();
      for(const id of departed){
        const z=floorOf(id),s=seats[departments[z].ids.indexOf(id)],pt=bayPoint(z,s.u,s.v);
        const b=group(passGroup,pt.u,2,pt.v);b.rotation.y=z*.73-.4;
        box(b,'#732f21',0,.95,0,35,1.7,23);
        box(b,'#ffedbe',0,2.1,0,32,.7,20);
        box(b,'#35505a',-8,2.7,-1,10,.8,12);
        box(b,'#d83121',6,2.7,1,13,.9,5);
      }
      bake(passGroup);
    }
    const faded=G3.mat('#ffffff').clone();
    faded.transparent=true;faded.opacity=.28;faded.vertexColors=true;faded.depthWrite=false;
    function updateWalkers(dt){
      const crowd=Object.values(people).concat([actor]);
      const seen=new Set();
      for(const p of crowd){
        const me=p===actor,leaving=p===victim&&step===3;
        if(leaving&&!walkout.length)continue;
        let a=actors.get(p.id);
        if(!a){
          a=makeClerk3(p.id);a.root.traverse(m=>{if(m.isMesh)m.castShadow=false});
          a.shadow=groundShade(set,88,69);a.root.scale.setScalar(p.h/155);
          set.add(a.root);actors.set(p.id,a);a.phase=actors.size*.89;
          a.dir=yaw+(p.face||1)*.35;
        }
        seen.add(p.id);a.root.visible=a.shadow.visible=true;
        const dx=p.u-a.x,dz=p.v-a.z;
        const stepping=me?moving:leaving?walkout.length:p.walking;
        if(stepping&&dx*dx+dz*dz>.05)a.goal=Math.atan2(dx,dz);
        else if(!me&&!stepping)a.goal=zoneOf(p)===2?1.18+p.face*.34:.53+p.face*.44;
        else if(me&&!stepping){
          if(!a.rest)a.rest=t;
          if(t-a.rest>1.65||step===3)a.goal=yaw+(p.face||1)*.25;
        }
        if(stepping)a.rest=0;
        if(a.goal!=null){
          const dif=a.goal-a.dir;
          a.dir+=Math.atan2(Math.sin(dif),Math.cos(dif))*(reduce?1:1-Math.exp(-dt*13));
        }
        a.x=p.u;a.z=p.v;a.root.position.set(p.u,1.1,p.v);a.shadow.position.set(p.u+2,2.05,p.v+3);
        a.root.rotation.y=a.dir;
        if(!me){
          const aSide=(p.u-actor.u)*Math.cos(yaw)-(p.v-actor.v)*Math.sin(yaw);
          const depth=(p.u-actor.u)*Math.sin(yaw)+(p.v-actor.v)*Math.cos(yaw);
          // Give passing coworkers a small sidestep. Keep logical stations and routes fixed.
          const close=step<3&&Math.abs(depth)<75&&Math.abs(aSide)<62;
          if(!close)a.side=0;
          else if(!a.side)a.side=aSide<0?-1:1;
          const gap=close?Math.min(49,62-a.side*aSide)*lim((75-Math.abs(depth))/42,0,1):0;
          const side=gap*a.side;
          const cs=Math.cos(yaw),sn=Math.sin(yaw);
          let shift=side;
          while(Math.abs(shift)>3&&!clear(p.u+cs*shift,p.v-sn*shift))shift*=.65;
          a.shift=(a.shift||0)+(shift-(a.shift||0))*(reduce||step===3?1:1-Math.exp(-dt*14));
          a.root.position.x+=cs*a.shift;a.root.position.z-=sn*a.shift;
          a.shadow.position.x+=cs*a.shift;a.shadow.position.z-=sn*a.shift;
          const fade=step<3&&depth>-26&&depth<190&&Math.abs(aSide+a.shift)<46;
          if(!!a.faded!==fade){
            a.root.traverse(m=>{
              if(!m.isMesh||!m.material.vertexColors)return;
              if(fade){m.userData.originalPaint=m.material;m.material=faded}
              else if(m.userData.originalPaint)m.material=m.userData.originalPaint;
            });
            a.faded=fade;
          }
        }
        a.pose((reduce&&!stepping?0:t)+a.phase,leaving?'boxWalk':me&&step===3?'wave':stepping?'walk':'idle');
      }
      for(const [id,a] of actors)if(!seen.has(id))a.root.visible=a.shadow.visible=false;
      feet.root.position.set(actor.u,0,actor.v);
    }
    function updateLeads(){
      outlines.visible=step<3;trail.visible=step<3&&!!pinned;
      if(step===3)return;
      const local=localLead();
      for(const [i,g] of targets.entries()){
        const q=leads[i];g.root.visible=!!q;if(!q)continue;
        g.root.position.set(q.u,0,q.v);
        g.root.scale.setScalar(q.reach/64*(1+(reduce?0:.032*Math.sin(t*3.9))));
        g.core.material=q===local?jade:q.number&&pinned!==q.key?gold:red;
      }
      if(!trail.visible)return;
      const pin=leads.find(q=>q.key===pinned);
      let prev=actor,i=0;
      if(pin&&pin!==local)for(const end of pinRoute(pin)){
        const n=Math.ceil(range(prev,end)/26);
        for(let k=1;k<=n&&i<112;k++)dots.setMatrixAt(i++,new T.Matrix4().makeTranslation(prev.u+(end.u-prev.u)*k/n,3.4,prev.v+(end.v-prev.v)*k/n));
        prev=end;
      }
      dots.count=i;dots.instanceMatrix.needsUpdate=true;
    }
    const vec=new T.Vector3();
    function project(p,h){
      vec.set(p.u,h,p.v).project(camera);
      return {x:W*(.5+.5*vec.x),y:H*(.5-.5*vec.y),z:vec.z};
    }
    let stampTime=t;
    function render(){
      const dt=lim(t-stampTime,0,.11);stampTime=t;
      // On a high-density phone, protect walking speed before reducing UI clarity.
      if(renderer.getPixelRatio()>1.02&&dt>0){
        slowTime=lim(slowTime+dt*(dt>.038?1:-2),0,2.5);
        if(slowTime>=2.5){
          density=Math.max(1,renderer.getPixelRatio()*.78);slowTime=0;oldW=-1;
        }
      }
      updateWork();updateWalkers(dt);updateLeads();
      renderer.render(set,camera);
    }
    renderer.shadowMap.needsUpdate=true;
    return {set,camera,actors,project,render};
  }
  function follow3(f){
    if(!renderer||lost)return;
    syncSize();
    if(!office){office=build();focus=null}
    const camera=office.camera;
    const watch=step===3&&victim?victim:actor;
    const portrait=W<H*.89;
    const baseSpan=portrait?Math.min(1090,Math.max(815,445*H/W)):H<480?580:745;
    if(!focus)focus={u:watch.u,v:watch.v};
    const k=reduce?1:f;
    yaw+=(targetYaw-yaw)*k;scale+=(targetScale-scale)*k;
    tilt=(.53+(1-scale)*.44)+(portrait?.035:0);
    const visibleHeight=baseSpan/scale;
    const bottom=$('brief').offsetTop||H-80;
    const usableTop=Math.min(H*.22,W<680?104:106);
    const center=(usableTop+bottom)/2;
    const y=67+(center/H-.5)*visibleHeight/Math.cos(tilt);
    // Keep the action on screen even at the open edges of the cutaway.
    const margin=portrait?75:120;
    const a=lim(watch.u,margin,1560-margin),b=lim(watch.v,margin,1560-margin);
    focus.u+=(a-focus.u)*k;focus.v+=(b-focus.v)*k;
    camera.aspect=W/H;
    camera.fov=portrait?29:32;
    const distance=visibleHeight/(2*Math.tan(camera.fov*PI/360));
    camera.position.set(focus.u+Math.sin(yaw)*Math.cos(tilt)*distance,y+Math.sin(tilt)*distance,focus.v+Math.cos(yaw)*Math.cos(tilt)*distance);
    camera.lookAt(focus.u,y,focus.v);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    zoom=H/visibleHeight;
    $('lens3').hidden=step===3;
    $('lens3').style.bottom=W<=1140||H<=480?(H-bottom+(H<=480?7:14))+'px':'';
  }
  function screen(p,h=0){
    if(!office)return {x:W/2,y:H/2};
    const display=p.id&&people[p.id]===p&&office.actors.get(p.id)?.root.position;
    const s=office.project(display?{u:display.x,v:display.z}:p,h);
    if(s.z>1||s.z<-1){
      const a=p.u-actor.u,b=p.v-actor.v;
      return {x:W/2+(a*Math.cos(yaw)-b*Math.sin(yaw))*4,y:H/2+(a*Math.sin(yaw)+b*Math.cos(yaw))*3};
    }
    return s;
  }
  function axes(x,y){
    const c=Math.cos(yaw),s=Math.sin(yaw),v=y/Math.sin(tilt);
    return [x*c+v*s,-x*s+v*c];
  }
  function draw3(){
    if(!office||lost)return;
    office.render();
    const c=ctx;
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,W,H);
    const pt=screen(actor,actor.h+15);
    if(!moving&&step<3&&!localLead()){
      const hint=t<moveHintUntil,b=hint?87:26;
      c.save();c.translate(pt.x,pt.y+(reduce?0:Math.sin(t*3)*2));
      poly(c,[-b,-24,b,-24,b,-1,6,-1,0,6,-6,-1,-b,-1],ink,cream,2);
      artWords(c,hint?en('DRAG TO WALK','بکش تا راه بری'):en('YOU','تو'),0,-12,15,b*2-8,cream);c.restore();
    }
    drawOfficeTalk(c);
    if(step<3)drawGoal();
    if(pointer?.drag){
      oval(c,pointer.x,pointer.y,32,32,'#162e3080',cream,2.5);
      const k=22/Math.max(22,Math.hypot(pointer.dx,pointer.dy));
      oval(c,pointer.x+pointer.dx*k,pointer.y+pointer.dy*k,14,14,cream,ink,2);
    }
    paintFace();
  }
  function setView(zoomValue,turnValue){
    targetScale=lim(zoomValue,.72,1.48);targetYaw=lim(turnValue,.20,PI/2-.20);
  }
  function rotate3(){
    if(scene||home||step>=3)return;
    angle=(angle+1)%3;setView(targetScale,[.25,PI/4,PI/2-.25][angle]);clickSfx();
  }
  function magnify(){
    if(scene||home||step>=3)return;
    cut=(cut+1)%3;setView([1,1.35,.74][cut],targetYaw);clickSfx();
  }
  function labels(){
    for(const [id,label] of [['turn3',en('Rotate camera (Q)','چرخش دوربین (Q)')],['zoom3',en('Change zoom (Z)','تغییر فاصلهٔ دوربین (Z)')]]){
      $(id).title=label;$(id).ariaLabel=label;
    }
    $('restore3').textContent=en('Restoring the office…','دفتر داره برمی‌گرده…');
  }
  $('turn3').onclick=rotate3;$('zoom3').onclick=magnify;
  const el=$('office');
  let twist=null;
  el.addEventListener('wheel',e=>{
    if(home||scene||step===3)return;
    e.preventDefault();setView(targetScale*Math.exp(-lim(e.deltaY,-200,200)*.0013),targetYaw);
  },{passive:false});
  function dual(){
    const [a,b]=Array.from(touches.values()),dx=b.x-a.x,dy=b.y-a.y;
    return {width:Math.max(Math.hypot(dx,dy),20),theta:Math.atan2(dy,dx)};
  }
  el.addEventListener('pointerdown',e=>{
    if(home||scene||step===3)return;
    if(e.button===2){twist={id:e.pointerId,x:e.clientX,yaw:targetYaw};el.setPointerCapture(e.pointerId);return}
    if(e.pointerType!=='touch')return;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size===2){
      stop();twist={...dual(),scale:targetScale,yaw:targetYaw};
      el.setPointerCapture(e.pointerId);
    }
  },true);
  el.addEventListener('pointermove',e=>{
    if(!twist||scene||home)return;
    if(twist.id===e.pointerId)setView(targetScale,twist.yaw-(e.clientX-twist.x)*.006);
    else if(touches.size>=2&&touches.has(e.pointerId)){
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const next=dual(),a=next.theta-twist.theta;
      setView(twist.scale*next.width/twist.width,twist.yaw+Math.atan2(Math.sin(a),Math.cos(a)));
    }
  },true);
  function up(e){touches.delete(e.pointerId);if(twist?.id===e.pointerId||touches.size<2)twist=null}
  for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,up,true);
  window.addEventListener('blur',()=>{twist=null;touches.clear()});
  return {setup,follow:follow3,screen,draw:draw3,openingFrame,axes,labels,rotate:rotate3,magnify,
    get studio(){return office},get renderer(){return renderer},get yaw(){return yaw},get tilt(){return tilt}};
})();

const world=$('office'),ctx=world.getContext('2d'),party=$('party'),pc=party.getContext('2d');
const actor={id:'you',u:434,v:449,h:153,face:-1};
let ready=false,scene='',step=0,t=0,lang='en',previous=0,entered=0,speaking='you',muted=false;
const pressed=new Set();
let pointer=null,moving=false,moveHintUntil=0,asideOpen=false,zoom=1,ratio=1,W=0,H=0;
let camX=0,camY=0,ac=null,master=null,finale=0,walkout=[],stars=[],snapImage=null;
const en=(a,b)=>lang==='en'?a:b;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const touch=()=>matchMedia('(pointer:coarse)').matches;
function audio(){
  if(!window.AudioContext||muted)return;
  if(!ac){
    ac=new AudioContext();master=ac.createGain();master.gain.value=.3;master.connect(ac.destination);
    ac.onstatechange=showSoundState;
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{});
}
function note(hz,at=0,len=.1,amp=.25,wave='triangle',end=hz){
  if(!ac||muted)return;
  const start=ac.currentTime+at,o=ac.createOscillator(),v=ac.createGain();
  o.type=wave;o.frequency.setValueAtTime(hz,start);o.frequency.exponentialRampToValueAtTime(end,start+len);
  v.gain.setValueAtTime(.0001,start);v.gain.linearRampToValueAtTime(amp,start+.008);
  v.gain.exponentialRampToValueAtTime(.0001,start+len);
  o.connect(v);v.connect(master);o.start(start);o.stop(start+len);
}
function clickSfx(){officeFx('key')}
function chime(){officeFx('clear')}
function makeGrain(){
  const a=sheet(220,220),c=a.getContext('2d'),img=c.createImageData(220,220),r=rng(12);
  for(let i=0;i<img.data.length;i+=4){
    const y=r()*205+50;img.data[i]=y;img.data[i+1]=y;img.data[i+2]=y;img.data[i+3]=r()*219;
  }
  c.putImageData(img,0,0);
  $('grain').style.backgroundImage='url('+a.toDataURL()+')';
}
function showSoundState(){
  const waiting=home&&!muted&&(!ac||ac.state!=='running');
  $('sound').ariaLabel=waiting?en('Play music and sound','پخش موسیقی و صدا'):muted?en('Sound on','پخش صدا'):en('Mute','بی‌صدا');
  $('sound').title=$('sound').ariaLabel;
  $('sound').classList.toggle('listen',waiting);
  $('soundWave').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':waiting?'M19 15V6l4 2m-4 7a2 2 0 1 1-4 0a2 2 0 0 1 4 0':'M16 8q4 4 0 8m3-11q7 7 0 14');
}
function setLanguage(){
  D3.labels();
  document.documentElement.lang=lang;document.documentElement.dir=en('ltr','rtl');
  $('language').textContent=en('فارسی','English');
  showSoundState();
  $('menu').ariaLabel=en('Menu','منو');$('close').ariaLabel=en('Close','بستن');
  $('office').ariaLabel=en('Office. Drag or use the arrow keys to walk. Press E by a lead.','دفتر شرکت. برای حرکت انگشتت رو بکش یا از کلیدهای جهت استفاده کن. کنار سرنخ E رو بزن.');
  $('hint').dir=en('ltr','rtl');$('hint').innerHTML=en('<kbd>WASD</kbd> Move<br><kbd>E</kbd> Interact','حرکت با <kbd>WASD</kbd><br>انجام کار با <kbd>E</kbd>');
  prefs();
  if(home)homeText();else updateBrief();
}
function updateBrief(id='',lineText=''){
  asideOpen=!!lineText;
  const work=tracking==='work';
  speaking=id||((step===1&&!work||step===3)?person.id:'you');
  $('speaker').textContent=who(speaking);
  const job=step===3?en('Last day on the job','آخرین روز کاری'):selectedJob();
  const dialogue=leadLine();
  $('roster').hidden=step===3||lastShift();
  $('job').textContent=job;$('dialogue').textContent=lineText||dialogue;
  renderStatus();
  visibleLead=null;$('act').hidden=true;
  paintFace();
}
function paintFace(){
  const f=$('face').getContext('2d');f.clearRect(0,0,260,260);
  adBust(f,speaking,0,0,260,t,en(1,-1),false);
}
function stop(){
  pressed.clear();pointer=null;moving=false;
}
function resize(){
  W=$('game').clientWidth;H=$('game').clientHeight;
  ratio=Math.min(2,window.devicePixelRatio||1);
  for(const cv of [world,party]){
    cv.width=Math.round(W*ratio);cv.height=Math.round(H*ratio);
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);pc.setTransform(ratio,0,0,ratio,0,0);
  zoom=Math.min(Math.max(W/1620,Math.min(.82,H/900)),Math.max(.52,(H-46)/943));
  if(W<=680&&H>W)zoom=Math.min(W/586,Math.max(.65,H/980));
  if(home){if(ready)drawTitle(ctx,W,H,t,$("logo"));return}
  follow(1);
  if(ready)draw();
}
function follow(factor){D3.follow(factor)}
function pos(p,z=0){return D3.screen(p,z)}
function inReach(){
  return !home&&step<3&&range(actor,tasks[step])<=tasks[step].reach;
}
function travel(person,way,dt,speed){
  const p=way[0];if(!p)return;
  const du=p.u-person.u,dv=p.v-person.v;
  if(Math.abs(du-dv)>1)person.face=du>dv?1:-1;
  const k=Math.min(1,dt*speed/Math.max(.01,Math.hypot(du,dv)));
  person.u+=du*k;person.v+=dv*k;
  if(k===1)way.shift();
}
function walk(dt){
  let x=Number(pressed.has('right'))-Number(pressed.has('left')),y=Number(pressed.has('down'))-Number(pressed.has('up'));
  let speed=286;
  if(pointer?.drag){
    x=pointer.dx;y=pointer.dy;
    speed*=lim((Math.hypot(x,y)-8)/22,0,1);
  }
  if(!speed||(!x&&!y)){moving=false;return}
  if(asideOpen)updateBrief();
  moveHintUntil=0;
  const [du,dv]=D3.axes(x,y);
  const k=dt*speed/Math.hypot(du,dv);
  const beforeU=actor.u,beforeV=actor.v;
  if(x)actor.face=x>0?1:-1;
  if(clear(actor.u+du*k,actor.v))actor.u+=du*k;
  if(clear(actor.u,actor.v+dv*k))actor.v+=dv*k;
  moving=actor.u!==beforeU||actor.v!==beforeV;
  if(moving)officeFx('step');
}
function gossip(id){
  if(findCase(id)&&id!==person.id)selectStaff(id);
  else if(sideLines[id])updateBrief(id,tr(sideLines[id]));
}
function drawGoal(){
  updateZone();
  const p=localLead(),act=$('act'),bottom=$('brief').offsetTop;
  if(p!==visibleLead){
    visibleLead=p;
    act.classList.toggle('watched',!!p?.eyes);
    if(p)act.textContent=p.key==='work'?en('Clock in','شروع شیفت'):p.key==='target'?en('Talk to ','حرف بزن با ')+station(p):station(p);
  }
  act.hidden=!p;
  if(p){
    const pad=act.offsetWidth/2+10,head=pos(actor,actor.h),below=pos(actor).y+49;
    const height=act.offsetHeight/2,top=Math.min(W<=680?124:151,H*.32);
    const under=head.y-49<top&&below+height+9<bottom;
    act.classList.toggle('below',under);
    act.style.left=lim(head.x,pad,W-pad)+'px';
    act.style.top=lim(under?below:head.y-49,height+10,bottom-height-12)+'px';
  }
  const bounds=[];
  for(const q of leads){
    if(q===p)continue;
    const pt=pos(q),onPin=pinned===q.key,explore=q.number&&!onPin;
    if(onPin){
      // Point at the first reachable turn, including where the next dot is hidden by a desk.
      const turn=pinRoute(q)[0];
      if(turn){
        const a=pos(actor),b=pos(turn),angle=Math.atan2(b.y-a.y,b.x-a.x);
        const offset=reduce?34:34+2*Math.sin(t*4);
        ctx.save();ctx.translate(a.x+Math.cos(angle)*offset,a.y+Math.sin(angle)*offset);ctx.rotate(angle);
        poly(ctx,[-8,-10,11,0,-8,10,-4,0],cream,ink,4);
        poly(ctx,[-7,-9,10,0,-7,9,-3,0],scarlet,cream,2);ctx.restore();
      }
    }
    const x=pt.x,y=pt.y-43;
    const minY=Math.min(H*.32,W<=680?133:155);
    let ax=lim(x,30,W-30),ay=lim(y,minY,bottom-39);
    if(bounds.some(b=>Math.hypot(b[0]-ax,b[1]-ay)<49)){
      if(ax===30||ax===W-30)ay+=ay>H/2?-54:54;
      else ax+=ax>W/2?-54:54;
    }
    if((W<=1140||H<=480)&&ax<115&&ay>bottom-64)ay=bottom-78;
    bounds.push([ax,ay]);
    const outside=Math.hypot(x-ax,y-ay)>6;
    if(pinned&&!onPin&&outside)continue;
    const c=ctx;
    c.save();c.translate(ax,ay+(reduce?0:Math.sin(t*3)*3));
    c.rotate(outside?Math.atan2(pt.y-ay,pt.x-ax)-PI/2:0);
    poly(c,[-10,13,0,30,10,13],ink,cream,2);c.restore();
    c.save();c.translate(ax,ay+(reduce?0:Math.sin(t*3)*3));
    const col=q.visited?pale:explore?sun:scarlet;
    if(explore)oval(c,0,0,19,19,col,ink,3);
    else burst(c,0,0,24,12,col,ink,3);
    artWords(c,q.visited?'✓':explore?'?':'!',0,2,27,32,explore||q.visited?ink:cream);
    if(q.eyes)watchEye(c,-17,-15);
    if(q.number){
      oval(c,16,-15,10,10,ink,cream,1.4);artWords(c,num(q.number),16,-14,14,16,cream);
    }
    c.restore();
  }
}
function draw(){D3.draw()}
function hit(x,y){
  const task=localLead();
  const at=(p,dx,h)=>{
    const a=pos(p);
    return Math.abs(x-a.x)<dx*zoom&&y>a.y-h*zoom&&y<a.y+12*zoom;
  };
  if(task&&task.item!==undefined&&at(fixtures[task.item],105,154))return 'job';
  if(task?.id==='clock'){
    const a=pos(clockPoint(floorIndex),167);
    if(Math.hypot(x-a.x,y-a.y)<70*zoom)return 'job';
  }
  for(const p of Object.values(people))if(at(p,p.id==='boss'?59:42,p.h))return p.id===task?.id?'job':p.id;
  return '';
}
world.oncontextmenu=e=>{if(!home&&!scene)e.preventDefault()};
world.onpointerdown=e=>{
  if(home||scene||step===3||e.button||!e.isPrimary)return;
  audio();stop();world.setPointerCapture(e.pointerId);
  pointer={x:e.clientX,y:e.clientY,dx:0,dy:0};
};
world.onpointermove=e=>{
  if(home||scene||step===3)return;
  if(!pointer||!e.isPrimary){
    if(!touch()){
      const what=hit(e.clientX,e.clientY);
      world.style.cursor=what?'pointer':'grab';
    }
    return;
  }
  pointer.dx=e.clientX-pointer.x;pointer.dy=e.clientY-pointer.y;
  if(Math.hypot(pointer.dx,pointer.dy)>10)pointer.drag=true;
};
world.onpointerup=e=>{
  if(!pointer||!e.isPrimary)return;
  const {x,y,drag}=pointer;pointer=null;if(drag)return;
  const what=hit(x,y);
  if(what==='job')doJob();
  else if(what)gossip(what);
  else if(!localLead())moveHintUntil=t+2.4;
};
world.onpointercancel=world.onlostpointercapture=()=>{pointer=null};
$('act').onclick=doJob;
$('menu').onclick=()=>{audio();openMenu()};
$('language').onclick=()=>{lang=en('fa','en');setLanguage();resize()};
$('close').onclick=()=>{if(!locked)closeScene()};
$('sound').onclick=()=>{
  const waiting=home&&!muted&&(!ac||ac.state!=='running');
  muted=waiting?false:!muted;audio();
  if(master)master.gain.setTargetAtTime(muted?0:.3,ac.currentTime,.012);
  if(home)muted?stopTitleSound(0):titleAudio();
  setLanguage();clickSfx();
};
const keyMap={KeyW:'up',KeyA:'left',KeyS:'down',KeyD:'right',ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
window.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||!ready||locked)return;
  const key=e.code;
  if(lookout?.caught){
    if(key==='Escape'){e.preventDefault();hideProof()}
    return;
  }
  if(!scene&&!home&&!e.repeat&&['KeyQ','KeyZ'].includes(key)){e.preventDefault();if(key==='KeyQ')D3.rotate();else D3.magnify();return}
  if(!keyMap[key]&&!['KeyE','Enter','Space','Escape'].includes(key))return;
  if(e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&['Space','Enter'].includes(key))return;
  e.preventDefault();audio();if(e.repeat)return;
  if(scene){
    if(key==='Escape'&&!['win','credits','loss','dismissed'].includes(scene))closeScene();
    else if(['KeyE','Space','Enter'].includes(key)&&scene!=='loss')$('actions').querySelector('.primary')?.click();
    return;
  }
  if(home){if(['Space','Enter','KeyE'].includes(key))play();return}
  if(step===3)return;
  if(key==='Escape'){openMenu();return}
  if(keyMap[key])pressed.add(keyMap[key]);
  else doJob();
};
window.onkeyup=e=>pressed.delete(keyMap[e.code]);
window.onblur=stop;
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
window.onresize=resize;
function tick(now){
  const dt=lim((now-previous)/1000,0,.065);previous=now;
  officeScore.sync();
  if(!document.hidden){
    if(!lookout?.caught)t+=dt;
    if(lookout)updateWatch(dt);
  }
  if(home){
    if(!scene&&(!reduce||lastTitle<0)&&(t-lastTitle>.038||lastTitle<0)){
      drawTitle(ctx,W,H,reduce?1:t,$('logo'));lastTitle=t;
    }
  }else if(!scene){
    walkOffice(dt);
    if(step<3)walk(dt);
    else runFinale(dt);
    follow(1-Math.exp(-10*dt));draw();
  }
  if(scene&&!lookout?.caught)renderPanel();
  if(stars.length)confetti(dt);
  requestAnimationFrame(tick);
}
let lastTitle=-1;
async function boot(){
  await Promise.all([document.fonts.load('950 36px Ad'),document.fonts.load('800 24px Vazir')]);
  await $('logo').decode().catch(()=>{});
  restore();
  if(!D3.setup()){
    $('game').hidden=true;$('loading3').hidden=true;
    $('noGL').hidden=false;
    $('noGL').querySelector('a').textContent=en('Play in 2D','نسخهٔ دوبعدی رو بازی کن');
    $('noGL').dir=en('ltr','rtl');
    $('noGLText').textContent=en('This browser can’t start WebGL. Turn on hardware acceleration or play the 2D edition.', 'مرورگرت نمی‌تونه WebGL رو اجرا کنه. شتاب‌دهی سخت‌افزاری رو فعال کن یا نسخهٔ دوبعدی رو بازی کن.');
    return;
  }
  makeGrain();ready=true;goHome();$('loading3').hidden=true;requestAnimationFrame(tick);
}
boot();
