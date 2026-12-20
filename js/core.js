/* LOLO & NONA — kern: taal, woorden, beelden (3D-illustraties en vectorvormen), geluid en stemmen. */
window.LN=window.LN||{};
(function(LN){
'use strict';
LN.lang='nl-BE';
LN.li=()=>LN.lang==='nl-BE'?0:LN.lang==='fr-FR'?1:2;
LN.pick3=a=>Array.isArray(a)?a[LN.li()]:a;

/* ── Kleuren, vormen en getallen (geen emoji: zelf getekend voor een scherp, rustig beeld) ── */
LN.COLORS={
 red:{hex:'#ef4b4b',dark:'#b9282c',w:['rood','rouge','red']},
 blue:{hex:'#3f8cff',dark:'#1d5fc4',w:['blauw','bleu','blue']},
 yellow:{hex:'#ffd23f',dark:'#d9a40d',w:['geel','jaune','yellow']},
 green:{hex:'#47c76a',dark:'#23913f',w:['groen','vert','green']},
 orange:{hex:'#ff9a3c',dark:'#d0670f',w:['oranje','orange','orange']},
 purple:{hex:'#9a63e8',dark:'#6b37b8',w:['paars','violet','purple']},
 pink:{hex:'#ff7fb6',dark:'#d9478a',w:['roze','rose','pink']},
 brown:{hex:'#a8703f',dark:'#73461f',w:['bruin','marron','brown']},
 black:{hex:'#3b3f4a',dark:'#15171c',w:['zwart','noir','black']},
 white:{hex:'#f7f7f2',dark:'#c9c9c0',w:['wit','blanc','white']}
};
LN.SHAPES={
 circle:{w:['de cirkel','le cercle','the circle']},
 square:{w:['het vierkant','le carré','the square']},
 triangle:{w:['de driehoek','le triangle','the triangle']},
 rectangle:{w:['de rechthoek','le rectangle','the rectangle']},
 star:{w:['de ster','l’étoile','the star']},
 heart:{w:['het hart','le cœur','the heart']}
};
LN.NUMBERS=[null,['één','un','one'],['twee','deux','two'],['drie','trois','three'],['vier','quatre','four'],['vijf','cinq','five'],['zes','six','six'],['zeven','sept','seven'],['acht','huit','eight'],['negen','neuf','nine'],['tien','dix','ten']];

/* Woord met lidwoord ('de kat') en zonder ('Kat') voor de actieve taal. */
const ART=/^(de |het |een |le |la |les |un |une |the |a |an |l’|l')/i;
LN.wordA=function(ref){
 const i=LN.li();
 if(!ref)return'';
 if(VOCAB[ref])return VOCAB[ref].w[i];
 const [kind,a,b]=String(ref).split(':');
 if(kind==='shape')return LN.SHAPES[a].w[i];
 if(kind==='color')return LN.COLORS[a].w[i];
 if(kind==='num'||kind==='dots')return LN.NUMBERS[+a][i];
 if(kind==='letter')return a;
 return ref;
};
LN.label=function(ref){const s=LN.wordA(ref).replace(ART,'');return s.charAt(0).toUpperCase()+s.slice(1)};
/* Vul een sjabloon [nl,fr,en] in. {w} = woord met lidwoord, {l} = zonder, {n} = getal in woorden, {c} = kleur. */
LN.fmt=function(tpl,vals){
 return [0,1,2].map(i=>{let s=tpl[i];for(const k in (vals||{})){const v=vals[k];s=s.split('{'+k+'}').join(Array.isArray(v)?v[i]:v)}return s});
};
LN.w3=ref=>{const keep=LN.lang;const out=['nl-BE','fr-FR','en-US'].map(l=>{LN.lang=l;return LN.wordA(ref)});LN.lang=keep;return out};
LN.l3=ref=>{const keep=LN.lang;const out=['nl-BE','fr-FR','en-US'].map(l=>{LN.lang=l;return LN.label(ref).toLowerCase()});LN.lang=keep;return out};

/* ── Beelden ── */
function shapePath(s){
 switch(s){
  case'circle':return'<circle cx="50" cy="50" r="40"/>';
  case'square':return'<rect x="13" y="13" width="74" height="74" rx="9"/>';
  case'triangle':return'<path d="M50 10 L91 84 Q93 89 87 89 L13 89 Q7 89 9 84 Z"/>';
  case'rectangle':return'<rect x="5" y="26" width="90" height="50" rx="8"/>';
  case'star':return'<path d="M50 7 L62 36 L93 38 L69 58 L77 89 L50 72 L23 89 L31 58 L7 38 L38 36 Z" stroke-linejoin="round"/>';
  case'heart':return'<path d="M50 88 C20 66 6 50 6 32 C6 17 18 8 30 8 C40 8 47 14 50 22 C53 14 60 8 70 8 C82 8 94 17 94 32 C94 50 80 66 50 88 Z"/>';
 }
 return'';
}
let gid=0;
LN.svgShape=function(shape,color){
 const c=LN.COLORS[color]||LN.COLORS.blue,id='g'+(++gid);
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".18" stop-color="${c.hex}"/><stop offset="1" stop-color="${c.dark}"/></radialGradient><filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#1b2b4a" flood-opacity=".22"/></filter></defs><g fill="url(#${id})" filter="url(#${id}s)" stroke="${c.dark}" stroke-width="1.5">${shapePath(shape)}</g></svg>`;
};
LN.svgPaint=function(color){
 const c=LN.COLORS[color]||LN.COLORS.blue,id='p'+(++gid);
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".22" stop-color="${c.hex}"/><stop offset="1" stop-color="${c.dark}"/></radialGradient></defs><path fill="url(#${id})" stroke="${c.dark}" stroke-width="1.5" d="M52 9c17 0 34 9 37 26 3 15-5 22-3 33 2 12-8 22-24 23-12 1-17-6-29-5-12 1-23-5-22-19 1-11 8-14 7-25C17 22 33 9 52 9z"/></svg>`;
};
LN.svgNumber=function(n){
 return `<svg viewBox="0 0 100 100" class="ln-svg ln-num" aria-hidden="true"><defs><linearGradient id="nb${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#ffe9b8"/></linearGradient></defs><rect x="8" y="8" width="84" height="84" rx="24" fill="url(#nb${n})" stroke="#f0c869" stroke-width="3"/><text x="50" y="71" text-anchor="middle" font-family="Nunito,DM Sans,sans-serif" font-weight="900" font-size="58" fill="#20365c">${n}</text></svg>`;
};
const DOTS={1:[[50,50]],2:[[30,30],[70,70]],3:[[28,28],[50,50],[72,72]],4:[[30,30],[70,30],[30,70],[70,70]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[30,24],[70,24],[30,50],[70,50],[30,76],[70,76]],7:[[30,24],[70,24],[30,50],[50,50],[70,50],[30,76],[70,76]],8:[[30,20],[70,20],[30,40],[70,40],[30,60],[70,60],[30,80],[70,80]],9:[[24,24],[50,24],[76,24],[24,50],[50,50],[76,50],[24,76],[50,76],[76,76]],10:[[22,22],[42,22],[62,22],[82,22],[32,50],[52,50],[72,50],[22,78],[42,78],[62,78]]};
LN.svgDots=function(n){
 const r=n>8?7.5:9;
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><rect x="6" y="6" width="88" height="88" rx="22" fill="#fff" stroke="#dfe6f3" stroke-width="3"/>${(DOTS[n]||[]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ef6b5b"/><circle cx="${x-2.5}" cy="${y-2.5}" r="${r/3}" fill="#fff" opacity=".6"/>`).join('')}</svg>`;
};
LN.svgLetter=function(ch){
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><rect x="8" y="8" width="84" height="84" rx="24" fill="#eef4ff" stroke="#b9cdf5" stroke-width="3"/><text x="50" y="72" text-anchor="middle" font-family="Nunito,DM Sans,sans-serif" font-weight="900" font-size="60" fill="#3f6fd8">${ch}</text></svg>`;
};
/* Geeft HTML voor een beeld-referentie: 'cat', 'shape:circle:red', 'color:red', 'num:3', 'dots:3', 'letter:M'. */
LN.art=function(ref,cls){
 if(!ref)return'';
 if(VOCAB[ref])return `<img class="ln-img ${cls||''}" src="assets/img/${ref}.webp" alt="" draggable="false" decoding="async">`;
 const [kind,a,b]=String(ref).split(':');
 if(kind==='shape')return LN.svgShape(a,b);
 if(kind==='color')return LN.svgPaint(a);
 if(kind==='num')return LN.svgNumber(+a);
 if(kind==='dots')return LN.svgDots(+a);
 if(kind==='letter')return LN.svgLetter(a);
 if(kind==='group'){const n=+b;return `<span class="ln-group n${n}">${Array.from({length:n},()=>`<img src="assets/img/${a}.webp" alt="" draggable="false">`).join('')}</span>`}
 if(kind==='scale')return `<span class="ln-scale"><img src="assets/img/${a}.webp" alt="" draggable="false" style="width:${b}%"></span>`;
 if(kind==='glass')return LN.svgGlass(a);
 if(kind==='pos')return LN.svgPos(a);
 if(kind==='light')return LN.svgLight(a);
 return `<span class="ln-emoji">${ref}</span>`;
};
LN.svgGlass=function(level){
 const h={full:62,half:32,empty:0}[level]||0,id='gl'+(++gid);
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#3b9be8"/></linearGradient><clipPath id="${id}c"><path d="M26 14 L74 14 L68 88 Q67 92 63 92 L37 92 Q33 92 32 88 Z"/></clipPath></defs><g clip-path="url(#${id}c)"><rect x="0" y="0" width="100" height="100" fill="#f4faff"/>${h?`<rect x="0" y="${92-h}" width="100" height="${h}" fill="url(#${id})"/><ellipse cx="50" cy="${92-h}" rx="30" ry="3" fill="#bfe6ff"/>`:''}</g><path d="M26 14 L74 14 L68 88 Q67 92 63 92 L37 92 Q33 92 32 88 Z" fill="none" stroke="#9fb6d3" stroke-width="3" stroke-linejoin="round"/><path d="M33 22 L37 80" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>`;
};
/* Een doos en een bal, voor de ruimtelijke begrippen op, onder, naast, in, voor, achter. */
LN.svgPos=function(p){
 const ball=(x,y,r)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#ef4b4b"/><path d="M${x-r} ${y} Q${x} ${y-r*.5} ${x+r} ${y}" stroke="#fff" stroke-width="2.4" fill="none"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.25}" fill="#fff" opacity=".55"/></g>`;
 const box=`<g><path d="M28 52 L72 52 L72 86 L28 86 Z" fill="#e8a85c" stroke="#b9772f" stroke-width="2.5"/><path d="M28 52 L36 44 L80 44 L72 52 Z" fill="#f4c27f" stroke="#b9772f" stroke-width="2.5"/><path d="M72 52 L80 44 L80 78 L72 86 Z" fill="#d18e45" stroke="#b9772f" stroke-width="2.5"/></g>`;
 const openBox=`<g><path d="M28 52 L72 52 L72 86 L28 86 Z" fill="#e8a85c" stroke="#b9772f" stroke-width="2.5"/><path d="M72 52 L80 44 L80 78 L72 86 Z" fill="#d18e45" stroke="#b9772f" stroke-width="2.5"/><path d="M28 52 L18 40 M72 52 L84 38" stroke="#b9772f" stroke-width="2.5"/><path d="M28 52 L18 40 L30 38 L36 44 Z" fill="#f4c27f" stroke="#b9772f" stroke-width="2"/></g>`;
 const floor='<rect x="4" y="86" width="92" height="4" rx="2" fill="#d9e3f0"/>';
 let body='';
 switch(p){
  case'on':body=floor+box+ball(54,34,10);break;
  case'under':body=`<rect x="4" y="86" width="92" height="4" rx="2" fill="#d9e3f0"/><rect x="18" y="38" width="64" height="7" rx="3" fill="#b07a46"/><rect x="22" y="45" width="6" height="41" fill="#93602f"/><rect x="72" y="45" width="6" height="41" fill="#93602f"/>`+ball(50,76,10);break;
  case'next':body=floor+`<g transform="translate(-14 0)">${box}</g>`+ball(82,76,10);break;
  case'in':body=floor+openBox+ball(50,50,10).replace('<g>','<g opacity=".95">');break;
  case'behind':body=floor+ball(64,40,10)+box;break;
  case'front':body=floor+box+ball(46,80,10);break;
 }
 if(p==='in')body=floor+ball(50,52,10)+openBox.replace('<path d="M28 52 L72 52 L72 86 L28 86 Z"','<path d="M28 56 L72 56 L72 86 L28 86 Z"');
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true">${body}</svg>`;
};
LN.svgLight=function(c){
 const on=c==='green';
 return `<svg viewBox="0 0 100 100" class="ln-svg" aria-hidden="true"><rect x="47" y="70" width="6" height="26" fill="#5b6577"/><rect x="30" y="4" width="40" height="70" rx="10" fill="#2f3542"/><circle cx="50" cy="24" r="12" fill="${on?'#4a2626':'#ff4d4d'}"/><circle cx="50" cy="54" r="12" fill="${on?'#3cff7a':'#1f3d29'}"/>${on?'<path d="M47 47 l3 0 l2 6 l3 3 m-6 -4 l-2 7 m3 -6 l2 7" stroke="#0b3d1c" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="46" r="2.4" fill="#0b3d1c"/>':'<circle cx="50" cy="17" r="2.6" fill="#5c1010"/><path d="M50 20 l0 9 m-4 -6 l8 0 m-6 6 l-2 6 m4 -6 l2 6" stroke="#5c1010" stroke-width="2.5" stroke-linecap="round"/>'}</svg>`;
};

/* ── Stemmen: vooraf opgenomen zinnen (assets/voice), met de toestelstem als reserve ── */
LN.voiceOn=true;LN.soundOn=true;
let audioEl=null,queue=[],speaking=false,queueToken=0;
function clipFor(text){
 const idx=window.VOICE_INDEX&&VOICE_INDEX[LN.lang];
 if(!idx)return null;
 const id=idx[text.trim()];
 return id?`assets/voice/${LN.lang}/${id}.mp3`:null;
}
function ttsFallback(text,done){
 if(!('speechSynthesis'in window)){done();return}
 const u=new SpeechSynthesisUtterance(text);u.lang=LN.lang;u.rate=.88;u.pitch=1.08;
 u.onend=u.onerror=()=>done();
 speechSynthesis.speak(u);
}
function playNext(token){
 if(token!==queueToken)return;
 const text=queue.shift();
 if(text===undefined){speaking=false;return}
 speaking=true;
 const src=clipFor(text),next=()=>setTimeout(()=>playNext(token),120);
 if(!src){if(window.LN_DEBUG)console.info('[voice] geen opname voor',LN.lang,JSON.stringify(text));ttsFallback(text,next);return}
 if(!audioEl){audioEl=new Audio();audioEl.preload='auto'}
 audioEl.onended=next;audioEl.onerror=()=>ttsFallback(text,next);
 audioEl.src=src;
 const p=audioEl.play();if(p&&p.catch)p.catch(()=>ttsFallback(text,next));
}
/* iPhone/iPad: het audio-element moet één keer door een tik 'ontgrendeld' worden. */
document.addEventListener('pointerdown',function unlock(){
 document.removeEventListener('pointerdown',unlock,true);
 if(!audioEl){audioEl=new Audio();audioEl.preload='auto'}
 audioEl.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
 const p=audioEl.play();if(p&&p.catch)p.catch(()=>{});
},true);
LN.stopVoice=function(){queueToken++;queue=[];speaking=false;if(audioEl){audioEl.pause();audioEl.onended=null}if('speechSynthesis'in window)speechSynthesis.cancel()};
/* Spreek één of meer zinnen na elkaar uit. Onderbreekt wat er al gezegd werd. */
LN.say=function(...texts){
 LN.stopVoice();
 if(!LN.voiceOn||!LN.soundOn)return;
 queue=texts.flat().filter(Boolean).map(String);
 playNext(queueToken);
};
LN.sayMore=function(...texts){if(!LN.voiceOn||!LN.soundOn)return;queue.push(...texts.flat().filter(Boolean));if(!speaking)playNext(queueToken)};
LN.isSpeaking=()=>speaking;

/* ── Geluidseffecten en instrumenten, live gesynthetiseerd (geen bestanden nodig, werkt offline) ── */
let ctx=null,master=null;
function ac(){
 if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C();master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination)}
 if(ctx.state==='suspended')ctx.resume();
 return ctx;
}
document.addEventListener('pointerdown',()=>ac(),{once:true});
function env(g,t,a,d,peak){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)}
function tone(freq,t,dur,type,peak,dest){
 const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();
 o.type=type||'sine';o.frequency.setValueAtTime(freq,t);o.connect(g);g.connect(dest||master);env(g,t,.012,dur,peak||.3);o.start(t);o.stop(t+dur+.05);return o;
}
function noise(t,dur,peak,filterFreq,type){
 const c=ac();if(!c)return;const len=Math.floor(c.sampleRate*dur),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 const s=c.createBufferSource();s.buffer=buf;const f=c.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=filterFreq||3000;const g=c.createGain();
 s.connect(f);f.connect(g);g.connect(master);env(g,t,.005,dur,peak||.3);s.start(t);s.stop(t+dur+.02);
}
const NOTE=n=>440*Math.pow(2,(n-69)/12);
LN.audio={ac,tone,noise,env,NOTE,out:()=>{ac();return master}};
LN.instrument=function(name,opts){
 const c=ac();if(!c||!LN.soundOn)return 0;const t=c.currentTime+.02,o=opts||{},vol=o.vol||1,note=o.note||60;
 switch(name){
  case'drum':{const os=c.createOscillator(),g=c.createGain();os.type='sine';os.frequency.setValueAtTime(150,t);os.frequency.exponentialRampToValueAtTime(48,t+.35);os.connect(g);g.connect(master);env(g,t,.004,.4,.9*vol);os.start(t);os.stop(t+.45);noise(t,.08,.25*vol,1800);return .45}
  case'bell':[1,2.76,5.4].forEach((m,i)=>tone(NOTE(note+12)*m,t,1.6/(i+1),'sine',.22*vol/(i+1)));return 1.6;
  case'piano':[1,2,3].forEach((m,i)=>tone(NOTE(note)*m,t,1.1/(i+1),i?'sine':'triangle',.28*vol/(i+1)));return 1.1;
  case'guitar':{[1,2,3,4].forEach((m,i)=>tone(NOTE(note-12)*m,t,.9/(i+1),'triangle',.2*vol/(i+1)));noise(t,.03,.12*vol,2500);return .9}
  case'flute':{const os=tone(NOTE(note+12),t,1,'sine',.28*vol);noise(t,1,.03*vol,NOTE(note+12),'bandpass');if(os){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5;lg.gain.value=4;l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+1.05)}return 1}
  case'trumpet':{const os=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();os.type='sawtooth';os.frequency.value=NOTE(note);f.type='lowpass';f.frequency.setValueAtTime(600,t);f.frequency.linearRampToValueAtTime(2400,t+.12);os.connect(f);f.connect(g);g.connect(master);env(g,t,.05,.8,.22*vol);os.start(t);os.stop(t+.9);return .9}
  case'violin':{const os=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();os.type='sawtooth';os.frequency.value=NOTE(note+7);l.frequency.value=5.5;lg.gain.value=5;l.connect(lg);lg.connect(os.frequency);f.type='lowpass';f.frequency.value=2200;os.connect(f);f.connect(g);g.connect(master);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18*vol,t+.25);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);os.start(t);l.start(t);os.stop(t+1.35);l.stop(t+1.35);return 1.3}
  case'maracas':[0,.18,.36].forEach(d=>noise(t+d,.12,.35*vol,6000,'highpass'));return .5;
  case'tone':tone(NOTE(note),t,o.dur||.7,'triangle',.32*vol);return o.dur||.7;
 }
 return 0;
};
LN.sfx=function(name){
 const c=ac();if(!c||!LN.soundOn)return;const t=c.currentTime+.01;
 switch(name){
  case'correct':[72,76,79,84].forEach((n,i)=>tone(NOTE(n),t+i*.07,.35,'sine',.2));break;
  case'wrong':tone(NOTE(55),t,.18,'triangle',.18);tone(NOTE(52),t+.12,.25,'triangle',.15);break;
  case'pop':{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(500,t);o.frequency.exponentialRampToValueAtTime(1100,t+.08);o.connect(g);g.connect(master);env(g,t,.005,.1,.25);o.start(t);o.stop(t+.15);break}
  case'tick':tone(NOTE(84),t,.08,'sine',.15);break;
  case'click':tone(1800,t,.025,'square',.06);tone(900,t+.005,.04,'sine',.18);noise(t,.02,.12,4500);break;
  case'flip':noise(t,.09,.18,2400);break;
  case'whoosh':noise(t,.35,.12,900,'lowpass');break;
  case'win':[60,64,67,72,76,79,84].forEach((n,i)=>tone(NOTE(n),t+i*.09,.5,'triangle',.18));break;
  case'star':tone(NOTE(88),t,.25,'sine',.15);tone(NOTE(93),t+.08,.3,'sine',.12);break;
 }
};

/* ── Willekeur (met zaad, zodat elke speelbeurt anders is maar testbaar blijft) ── */
LN.rng=function(seed){let s=(seed>>>0)||1;const r=()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296};
 r.int=(a,b)=>a+Math.floor(r()*(b-a+1));
 r.pick=arr=>arr[Math.floor(r()*arr.length)];
 r.shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 r.sample=(arr,n)=>r.shuffle(arr).slice(0,n);
 return r};
LN.tagged=(...tags)=>Object.keys(VOCAB).filter(k=>tags.every(t=>t.startsWith('!')?!VOCAB[k].t.includes(t.slice(1)):VOCAB[k].t.includes(t)));
})(window.LN);
