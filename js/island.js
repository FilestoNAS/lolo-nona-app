/* LOLO & NONA — interactieve eilandkaart (v0.7)
   Tik op een dier of voorwerp op de kaart: je hoort het geluid en Lolo of Nona zegt wat het is.
   Posities in % van de kaartafbeelding. Geluiden: gesynthetiseerd (WebAudio) of CC0-bestanden in assets/sfx. */
(function(){
const SPOTS=[
 {id:'giraffe',x:57.6,y:14.6,r:2.5,snd:'giraffe',say:['de giraf','la girafe','the giraffe'],fx:'🌿'},
 {id:'elephant',x:62.4,y:16.6,r:3.2,snd:'elephant',say:['de olifant','l’éléphant','the elephant'],fx:'🎺'},
 {id:'penguin',x:66.8,y:18.8,r:2.2,snd:'file:penguin',say:['de pinguïn','le manchot','the penguin'],fx:'❄️'},
 {id:'seagull',x:6.2,y:12,r:3,snd:'gull',say:['de meeuw','la mouette','the seagull'],fx:'🪶'},
 {id:'volcano',x:50,y:5.5,r:4,snd:'file:bass-rumble-medium',say:['de vulkaan','le volcan','the volcano'],fx:'🔥'},
 {id:'fall-top',x:50.3,y:17,r:2.6,snd:'water',say:['de waterval','la cascade','the waterfall'],fx:'💧'},
 {id:'fall-left',x:14.8,y:48,r:3,snd:'water',say:['de waterval','la cascade','the waterfall'],fx:'💧'},
 {id:'palette',x:21,y:13,r:3,snd:'paint',say:['de verf','la peinture','the paint'],fx:'🎨'},
 {id:'apples',x:36,y:11,r:3.4,snd:'apple',say:['de appel','la pomme','the apple'],fx:'🍎'},
 {id:'pumpkin',x:17.4,y:35.4,r:2.2,snd:'file:boom-hit-soft',say:['de pompoen','la citrouille','the pumpkin'],fx:'🎃'},
 {id:'bells',x:20,y:47,r:3.4,snd:'bells',say:['de klokjes','les clochettes','the bells'],fx:'🔔'},
 {id:'guitar',x:22.6,y:52.5,r:2.6,snd:'guitar',say:['de gitaar','la guitare','the guitar'],fx:'🎵'},
 {id:'drum',x:27.4,y:55,r:2.8,snd:'drum',say:['de trommel','le tambour','the drum'],fx:'🥁'},
 {id:'fly1',x:13.5,y:65.5,r:3,snd:'butterfly',say:['de vlinder','le papillon','the butterfly'],fx:'🦋'},
 {id:'fly2',x:21.9,y:64.4,r:2.2,snd:'butterfly',say:['de vlinder','le papillon','the butterfly'],fx:'🦋'},
 {id:'flower1',x:64.6,y:35,r:2,snd:'giggle',say:['de bloem','la fleur','the flower'],fx:'🌼'},
 {id:'flower2',x:68.1,y:34.5,r:2,snd:'giggle',say:['de bloem','la fleur','the flower'],fx:'🌻'},
 {id:'flower3',x:71.8,y:35.5,r:2,snd:'giggle',say:['de bloem','la fleur','the flower'],fx:'🌸'},
 {id:'lighthouse',x:85.3,y:34,r:2.8,snd:'foghorn',say:['de vuurtoren','le phare','the lighthouse'],fx:'💡'},
 {id:'blocks',x:85,y:48.5,r:3.4,snd:'blocks',say:['de blokken','les cubes','the blocks'],fx:'🧱'},
 {id:'clock',x:65,y:60,r:2.4,snd:'clock',say:['de klok','l’horloge','the clock'],fx:'🕒'},
 {id:'car',x:67,y:71,r:2.8,snd:'horn',say:['de auto','la voiture','the car'],fx:'🚗'},
 {id:'ball1',x:63.3,y:69,r:1.8,snd:'file:move-bounce',say:['de bal','le ballon','the ball'],fx:'⚽'},
 {id:'ball2',x:62.2,y:73.5,r:1.8,snd:'file:move-bounce',say:['de bal','le ballon','the ball'],fx:'⚽'},
 {id:'star',x:41.2,y:68.5,r:2.2,snd:'file:shimmer-medium-bright',say:['de ster','l’étoile','the star'],fx:'⭐'},
 {id:'xmas',x:91,y:66,r:3,snd:'jingle',say:['de dennenboom','le sapin','the fir tree'],fx:'❄️'},
 {id:'sailboat',x:25,y:89,r:3.4,snd:'boat',say:['de zeilboot','le voilier','the sailboat'],fx:'⛵'},
 {id:'rowboat',x:83.6,y:90,r:3,snd:'file:props-splash',say:['de roeiboot','la barque','the rowboat'],fx:'💦'}
];
window.ISLAND_SPOTS=SPOTS;

const A=()=>LN.audio,on=()=>LN.soundOn!==false;
function osc(type,f0,t,dur,peak,opts){
 const c=A().ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();let node=o;o.type=type;o.frequency.setValueAtTime(f0,t);
 if(opts&&opts.to)o.frequency.exponentialRampToValueAtTime(opts.to,t+(opts.glide||dur));
 if(opts&&opts.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=opts.vib;lg.gain.value=opts.vibAmt||8;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.1)}
 if(opts&&opts.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(opts.lp,t);if(opts.lpTo)f.frequency.linearRampToValueAtTime(opts.lpTo,t+dur*.4);o.connect(f);node=f}
 node.connect(g);g.connect(A().out());
 const at=(opts&&opts.a)||.03;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+at);g.gain.setValueAtTime(peak,t+Math.max(at,dur-.12));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.start(t);o.stop(t+dur+.05);
}
const files={};
const FDUR={penguin:3,'bass-rumble-medium':2.6,'boom-hit-soft':1,'move-bounce':1,'shimmer-medium-bright':1.2,'props-splash':.8};
function playFile(name){const a=files[name]||(files[name]=new Audio('assets/sfx/'+name+'.mp3'));try{a.currentTime=0;a.volume=.8;a.play().catch(()=>{})}catch(e){}return FDUR[name]||1}
const SYN={
 elephant(t){osc('sawtooth',260,t,1.15,.22,{to:470,glide:.35,vib:7,vibAmt:14,lp:500,lpTo:2600,a:.08});osc('sawtooth',390,t+.02,1.1,.08,{to:700,glide:.35,vib:6.5,vibAmt:18,lp:900,lpTo:3000,a:.1});A().noise(t,.5,.05,900);return 1.3},
 gull(t){for(let i=0;i<3;i++){const s=t+i*.42;osc('triangle',1500,s,.32,.18,{to:950,glide:.3,vib:28,vibAmt:60});osc('sine',3000,s,.28,.04,{to:1900,glide:.28})}return 1.4},
 giraffe(t){for(let i=0;i<3;i++)A().noise(t+i*.28,.12,.18,700);osc('sine',96,t+.9,.8,.18,{vib:3,vibAmt:4});return 1.8},
 water(t){A().noise(t,2.2,.22,700,'lowpass');A().noise(t,2.2,.07,2600);for(let i=0;i<6;i++)osc('sine',900+Math.random()*900,t+.2+i*.3,.08,.08,{to:1800+Math.random()*600,glide:.07});return 2.3},
 paint(t){for(let i=0;i<3;i++)osc('sine',420+i*90,t+i*.16,.12,.22,{to:1000+i*150,glide:.08});return .7},
 apple(t){osc('sine',260,t,.2,.3,{to:90,glide:.18});A().noise(t+.3,.15,.15,2500);return .6},
 bells(t){[79,83,86,91].forEach((n,i)=>{const f=A().NOTE(n);osc('sine',f,t+i*.22,1.4,.16);osc('sine',f*2.76,t+i*.22,.5,.04)});return 1.9},
 guitar(){const ch=[[52,57,62,67,71,76],[55,59,62,67,71,79]];ch.forEach((c,k)=>c.forEach((n,i)=>setTimeout(()=>LN.instrument('guitar',{note:n,vol:.6}),k*650+i*35)));return 1.6},
 drum(){[0,250,500,625,750].forEach(ms=>setTimeout(()=>LN.instrument('drum'),ms));return 1.2},
 butterfly(){playFile('shimmer-short-sparkle');return .9},
 giggle(t){[0,1,2,3,4].forEach(i=>osc('sine',700+i*120,t+i*.09,.08,.18,{to:900+i*140,glide:.06}));return .7},
 foghorn(t){osc('sawtooth',98,t,1.8,.2,{lp:380,a:.25});osc('sawtooth',147,t,1.8,.12,{lp:420,a:.25});return 2},
 blocks(){[0,180,330].forEach(ms=>setTimeout(()=>playFile('foley-wood-touch'),ms));return .7},
 clock(t){playFile('time-clock');[72,76,79].forEach((n,i)=>osc('sine',A().NOTE(n),t+1.2+i*.45,1.2,.15));return 2.8},
 horn(t){[0,.32].forEach(d=>{osc('square',392,t+d,.22,.12,{lp:1800});osc('square',494,t+d,.22,.1,{lp:1800})});return .7},
 jingle(t){for(let i=0;i<8;i++){A().noise(t+i*.11,.09,.09,7000);osc('sine',A().NOTE(84+(i%3)*3),t+i*.11,.25,.05)}return 1.1},
 boat(t){osc('sawtooth',196,t,.9,.14,{lp:600,a:.1});setTimeout(()=>playFile('props-splash'),900);return 1.8}
};
function play(snd){
 if(!on())return 0;const c=A().ac();if(!c)return 0;const t=c.currentTime+.03;
 if(snd.startsWith('file:'))return playFile(snd.slice(5));
 return (SYN[snd]||SYN.paint)(t);
}
LN.islandSound=play;
function langIdx(){return LN.li?LN.li():0}

function build(){
 const scene=document.getElementById('island-scene');if(!scene||document.getElementById('island-spots'))return;
 const layer=document.createElement('div');layer.id='island-spots';layer.className='island-spots';
 SPOTS.forEach(s=>{
  const b=document.createElement('button');b.type='button';b.className='island-spot';b.dataset.spot=s.id;
  b.style.left=s.x+'%';b.style.top=s.y+'%';b.style.setProperty('--r',s.r);
  b.setAttribute('aria-label',s.say[0]);
  b.addEventListener('click',ev=>{ev.stopPropagation();tap(s,b)});
  layer.appendChild(b);
 });
 const hs=document.getElementById('island-hotspots');scene.insertBefore(layer,hs);
 setInterval(twinkle,5200);
}
let busyUntil=0;
function tap(s,b){
 if(typeof islandTravelBusy!=='undefined'&&islandTravelBusy)return;
 if(typeof justPanned!=='undefined'&&justPanned)return;
 const now=Date.now();if(now<busyUntil&&b.classList.contains('tapped'))return;
 b.classList.remove('tapped');void b.offsetWidth;b.classList.add('tapped');
 const fx=document.createElement('span');fx.className='spot-fx';fx.textContent=s.fx;b.appendChild(fx);setTimeout(()=>fx.remove(),1600);
 const dur=play(s.snd)||.6;busyUntil=now+dur*1000;
 const word=s.say[langIdx()];
 setTimeout(()=>{LN.say&&LN.say(word)},Math.min(2600,dur*1000+150));
}
function twinkle(){
 const vp=document.getElementById('island-viewport');if(!vp||vp.classList.contains('traveling')||document.hidden)return;
 const list=document.querySelectorAll('.island-spot');if(!list.length)return;
 const b=list[Math.floor(Math.random()*list.length)];b.classList.remove('twinkle');void b.offsetWidth;b.classList.add('twinkle');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
