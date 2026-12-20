/* LOLO & NONA — liedjes (v0.7)
   Eigen educatieve teksten op traditionele, rechtenvrije melodieën.
   De muziek wordt live gespeeld met WebAudio (werkt offline); de tekst loopt mee als karaoke
   zodat de juf of ouder kan meezingen. Muziek gaat zachter als Lolo of Nona praat. */
(function(){
/* Noten: "C4:1" = noot C4, 1 tel. Rust: "R:1". */
const SONGS=[
 {id:'kleuren',icon:'🎨',bpm:100,step:2,
  title:['Het kleurenlied','La chanson des couleurs','The colour song'],
  tune:['melodie: Altijd is Kortjakje ziek','air : Ah ! vous dirai-je, maman','tune: Twinkle, Twinkle, Little Star'],
  lines:[
   {n:'C4 C4 G4 G4 A4 A4 G4:2',c:'C C F C'},
   {n:'F4 F4 E4 E4 D4 D4 C4:2',c:'F C G C'},
   {n:'G4 G4 F4 F4 E4 E4 D4:2',c:'C F C G'},
   {n:'G4 G4 F4 F4 E4 E4 D4:2',c:'C F C G'},
   {n:'C4 C4 G4 G4 A4 A4 G4:2',c:'C C F C'},
   {n:'F4 F4 E4 E4 D4 D4 C4:2',c:'F C G C'}],
  verses:[[
   ['Rood de appel, geel de zon,','Rouge la pomme, jaune le soleil,','Red the apple, yellow sun,'],
   ['blauw het water van de bron.','bleue la mer qui se réveille.','blue the sea where fishes run.'],
   ['Wit de sneeuw en zwart de nacht,','Blanche la neige, noire la nuit,','White the snow and black the night,'],
   ['paars de druif die op je wacht.','violet le raisin, joli fruit.','purple grapes, a lovely sight.'],
   ['Groen, oranje, bruin en grijs,','Vert, orange, brun et gris,','Green and orange, brown and grey,'],
   ['alle kleuren, wat een reis!','toutes les couleurs, c’est joli !','all the colours, hip hooray!']]]},
 {id:'tellen',icon:'🔢',bpm:108,step:2,
  title:['Tellen tot tien','Compter jusqu’à dix','Counting to ten'],
  tune:['melodie: Vader Jacob','air : Frère Jacques','tune: Are You Sleeping (Frère Jacques)'],
  lines:[
   {n:'C4 D4 E4 C4',c:'C C'},{n:'C4 D4 E4 C4',c:'C C'},
   {n:'E4 F4 G4:2',c:'C C'},{n:'E4 F4 G4:2',c:'C C'},
   {n:'G4:.5 A4:.5 G4:.5 F4:.5 E4 C4',c:'C G'},{n:'G4:.5 A4:.5 G4:.5 F4:.5 E4 C4',c:'C G'},
   {n:'C4 G3 C4:2',c:'C C'},{n:'C4 G3 C4:2',c:'C C'}],
  verses:[[
   ['Een, twee, drie, vier,','Un, deux, trois, quatre,','One, two, three, four,'],
   ['een, twee, drie, vier,','un, deux, trois, quatre,','one, two, three, four,'],
   ['vijf en zes,','cinq et six,','five and six,'],
   ['vijf en zes,','cinq et six,','five and six,'],
   ['zeven, acht en negen,','sept et huit et neuf,','seven, eight and nine,'],
   ['zeven, acht en negen,','sept et huit et neuf,','seven, eight and nine,'],
   ['tien, hoera!','dix, hourra !','ten, hooray!'],
   ['tien, hoera!','dix, hourra !','ten, hooray!']]]},
 {id:'boerjan',icon:'🐮',bpm:120,step:2,
  title:['Boer Jan en zijn dieren','La ferme du fermier Jean','Farmer John’s farm'],
  tune:['melodie: traditioneel boerderijliedje','air : chanson de ferme traditionnelle','tune: traditional farm song'],
  lines:[
   {n:'G4 G4 G4 D4 E4 E4 D4:2',c:'G G C G'},
   {n:'B4 B4 A4 A4 G4:3 D4',c:'D D G G'},
   {n:'G4 G4 G4 D4 E4 E4 D4:2',c:'G G C G'},
   {n:'B4 B4 A4 A4 G4:4',c:'D D G G'},
   {n:'D4:.5 D4:.5 G4 G4 G4 D4:.5 D4:.5 G4 G4 G4',c:'G G G G'},
   {n:'G4:.5 G4:.5 G4 G4:.5 G4:.5 G4 G4:.5 G4:.5 G4:.5 G4:.5 G4 G4',c:'G G D D'},
   {n:'G4 G4 G4 D4 E4 E4 D4:2',c:'G G C G'},
   {n:'B4 B4 A4 A4 G4:4',c:'D D G G'}],
  verses:[['koe','boe','vache','meuh','cow','moo'],['eend','kwak','canard','coin','duck','quack'],['varken','knor','cochon','groin','pig','oink']].map(([a,s,fa,fs,ea,es])=>[
   ['Boer Jan heeft een boerderij,','Le fermier Jean a une ferme,','Farmer John has got a farm,'],
   ['ia ia o!','i-a i-a o !','ee-i ee-i o!'],
   [`en op die boerderij woont een ${a},`,`et dans sa ferme il y a un ${fa},`,`and on his farm he has a ${ea},`],
   ['ia ia o!','i-a i-a o !','ee-i ee-i o!'],
   [`met een ${s} ${s} hier, en een ${s} ${s} daar,`,`avec un ${fs} ${fs} ici, un ${fs} ${fs} là,`,`with a ${es} ${es} here, and a ${es} ${es} there,`],
   [`hier een ${s}, daar een ${s}, overal een ${s} ${s}!`,`ici ${fs}, là ${fs}, partout des ${fs} ${fs} !`,`here a ${es}, there a ${es}, everywhere a ${es} ${es}!`],
   ['Boer Jan heeft een boerderij,','Le fermier Jean a une ferme,','Farmer John has got a farm,'],
   ['ia ia o!','i-a i-a o !','ee-i ee-i o!']])},
 {id:'handjes',icon:'🧼',bpm:96,step:3,
  title:['Handjes wassen','On se lave les mains','Wash your hands'],
  tune:['melodie: Row, row, row your boat','air : Row, row, row your boat','tune: Row, Row, Row Your Boat'],
  lines:[
   {n:'C4:1.5 C4:1.5 C4 D4:.5 E4:1.5',c:'C C'},
   {n:'E4 D4:.5 E4 F4:.5 G4:3',c:'C C'},
   {n:'C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5',c:'C C'},
   {n:'G4 F4:.5 E4 D4:.5 C4:3',c:'G C'}],
  verses:[[
   ['Was, was, was je handjes','Lave, lave, lave tes mains','Wash, wash, wash your hands'],
   ['met wat zeep en water,','avec l’eau et le savon,','with some soap and water,'],
   ['schrob en schrob en schrob en spoel en spoel en spoel,','frotte, frotte, frotte, rince, rince, rince,','scrub and scrub and scrub and rinse and rinse and rinse,'],
   ['nu zijn ze weer schoon!','et voilà, c’est bon !','now they’re nice and clean!']],[
   ['Droog, droog, droog je handjes','Sèche, sèche, sèche tes mains','Dry, dry, dry your hands'],
   ['met een zachte handdoek,','avec une serviette douce,','with a soft towel,'],
   ['wrijf en wrijf en wrijf en wrijf en klap en klap en klap,','frotte, frotte, frotte, tape, tape, tape,','rub and rub and rub and clap and clap and clap,'],
   ['klaar om te gaan spelen!','prêt pour aller jouer !','ready now to play!']]]}
];
window.SONGS=SONGS;
// gesproken titels (voor de opnames)
window.SONG_LINES=SONGS.map(s=>s.title);

const NAMES={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=s=>{const m=/^([A-G])(#|b)?(\d)$/.exec(s);if(!m)return null;return 12*(+m[3]+1)+NAMES[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const CH={C:[48,52,55],F:[41,45,48],G:[43,47,50],D:[50,54,57],A:[45,48,52]};
const hz=n=>440*Math.pow(2,(n-69)/12);
const li=()=>LN.li?LN.li():0;

/* Partituur opbouwen: noten, akkoorden en de begintel van elke tekstregel */
function score(song){
 const notes=[],chords=[],lineAt=[];let beat=0;
 song.verses.forEach((verse,vi)=>{
  song.lines.forEach((ln,i)=>{
   lineAt.push({beat,verse:vi,line:i});const lineStart=beat;
   ln.n.split(/\s+/).forEach(tok=>{const [p,d]=tok.split(':');const dur=d?parseFloat(d):1;const m=midi(p);if(m!=null)notes.push({beat,dur,m});beat+=dur});
   const lineLen=beat-lineStart;ln.c.split(/\s+/).forEach((c,k)=>{const at=lineStart+k*song.step;if(at<lineStart+lineLen)chords.push({beat:at,dur:Math.min(song.step,lineStart+lineLen-at),c})});
  });
  beat+=1; // kort ademmoment tussen de strofen
 });
 return{notes,chords,lineAt,len:beat+1};
}

/* ── Audio ── */
let bus=null,cur=null,timer=null,duckTimer=null;
function out(){const c=LN.audio.ac();if(!c)return null;if(!bus){bus=c.createGain();bus.gain.value=.0001;bus.connect(LN.audio.out())}return c}
function voice(t,f,dur,peak,type){const c=LN.audio.ac(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(g);g.connect(bus);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+.02);g.gain.exponentialRampToValueAtTime(peak*.55,t+Math.min(.25,dur*.5));g.gain.exponentialRampToValueAtTime(.0001,t+dur+.08);o.start(t);o.stop(t+dur+.12)}
function shaker(t){const c=LN.audio.ac(),len=Math.floor(c.sampleRate*.05),b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='highpass';f.frequency.value=6000;g.gain.value=.05;s.connect(f);f.connect(g);g.connect(bus);s.start(t)}

function play(song){
 stop(true);const c=out();if(!c)return;
 const sc=score(song),spb=60/song.bpm,t0=c.currentTime+.25;
 cur={song,sc,t0,spb,ni:0,ci:0,bi:0,li:-1};
 bus.gain.cancelScheduledValues(c.currentTime);bus.gain.setValueAtTime(.0001,c.currentTime);bus.gain.exponentialRampToValueAtTime(target(),c.currentTime+.6);
 timer=setInterval(tick,40);tick();
 render();
}
function target(){return LN.isSpeaking&&LN.isSpeaking()?.07:.32}
function tick(){
 if(!cur)return;const c=LN.audio.ac(),{sc,t0,spb}=cur,ahead=c.currentTime+.25;
 while(cur.ni<sc.notes.length&&t0+sc.notes[cur.ni].beat*spb<ahead){const n=sc.notes[cur.ni++],t=t0+n.beat*spb,d=n.dur*spb*.92;
  voice(t,hz(n.m+12),d,.2,'triangle');voice(t,hz(n.m+24),d*.6,.035,'sine')}
 while(cur.ci<sc.chords.length&&t0+sc.chords[cur.ci].beat*spb<ahead){const ch=sc.chords[cur.ci++],t=t0+ch.beat*spb,d=ch.dur*spb;const tri=CH[ch.c]||CH.C;
  voice(t,hz(tri[0]-12),d*.9,.16,'sine');tri.forEach(m=>voice(t,hz(m+12),d*.95,.022,'sine'))}
 while(t0+cur.bi*spb<ahead&&cur.bi<sc.len){const t=t0+(cur.bi+.5)*spb;if(cur.bi+.5<sc.len-1)shaker(t);cur.bi++}
 // karaokeregel bijwerken
 const nowBeat=(c.currentTime-t0)/spb;let idx=-1;sc.lineAt.forEach((l,i)=>{if(nowBeat>=l.beat-.15)idx=i});
 if(idx!==cur.li){cur.li=idx;render()}
 if(nowBeat>sc.len){const i=SONGS.indexOf(cur.song);play(SONGS[(i+1)%SONGS.length])}
}
function duck(){if(!bus||!cur)return;const c=LN.audio.ac();bus.gain.setTargetAtTime(paused?.0001:target(),c.currentTime,.12)}
function stop(quick){
 clearInterval(timer);timer=null;
 if(bus){const c=LN.audio.ac();bus.gain.cancelScheduledValues(c.currentTime);bus.gain.setTargetAtTime(.0001,c.currentTime,quick?.02:.15);
  // nieuwe bus zodat reeds ingeplande noten van het vorige liedje wegvallen
  const old=bus;setTimeout(()=>{try{old.disconnect()}catch(e){}},quick?120:700);bus=null}
 cur=null;render();
}

/* ── Status ── */
let enabled=localStorage.getItem('ln-music')==='1',paused=false,chosen=localStorage.getItem('ln-song')||'kleuren';
function setEnabled(v){enabled=v;localStorage.setItem('ln-music',v?'1':'0');if(v&&LN.soundOn!==false){if(!paused)play(byId(chosen))}else stop();render()}
const byId=id=>SONGS.find(s=>s.id===id)||SONGS[0];
function choose(id){chosen=id;localStorage.setItem('ln-song',id);if(!enabled)setEnabled(true);else if(!paused)play(byId(id));render()}
LN.music={pause(){if(paused)return;paused=true;if(cur){stop()}},resume(){if(!paused)return;paused=false;if(enabled&&LN.soundOn!==false)play(byId(chosen))},get on(){return enabled}};

/* ── Interface ── */
const UI={songs:['Liedjes','Chansons','Songs'],on:['Muziek aan','Musique','Music on'],off:['Muziek uit','Pas de musique','Music off'],sing:['Zing mee!','Chante avec nous !','Sing along!'],close:['Sluiten','Fermer','Close']};
let btn,panel,ribbon;
function build(){
 const bar=document.querySelector('.top-actions');if(!bar||document.getElementById('music-toggle'))return;
 btn=document.createElement('button');btn.className='icon-button music-toggle';btn.id='music-toggle';btn.type='button';btn.innerHTML='<span aria-hidden="true">🎶</span>';
 const snd=document.getElementById('sound-toggle');bar.insertBefore(btn,snd?snd.nextSibling:null);
 btn.addEventListener('click',e=>{e.stopPropagation();panel.hidden=!panel.hidden;render()});
 panel=document.createElement('div');panel.className='music-panel';panel.id='music-panel';panel.hidden=true;panel.setAttribute('role','dialog');
 panel.addEventListener('click',e=>e.stopPropagation());
 document.body.appendChild(panel);
 ribbon=document.createElement('button');ribbon.type='button';ribbon.className='karaoke';ribbon.id='karaoke';ribbon.hidden=true;
 ribbon.addEventListener('click',()=>{panel.hidden=false;render()});
 document.body.appendChild(ribbon);
 document.addEventListener('click',()=>{if(!panel.hidden){panel.hidden=true;render()}});
 duckTimer=setInterval(duck,150);
 // start pas na de eerste aanraking (browsers blokkeren automatisch geluid)
 if(enabled)document.addEventListener('pointerdown',()=>{if(enabled&&!cur&&!paused&&LN.soundOn!==false)play(byId(chosen))},{once:true});
 render();
}
function lyric(i){if(!cur||i<0||i>=cur.sc.lineAt.length)return'';const l=cur.sc.lineAt[i];return cur.song.verses[l.verse][l.line][li()]}
function render(){
 if(!btn)return;const L=li();
 btn.classList.toggle('on',enabled);btn.setAttribute('aria-label',UI.songs[L]+': '+(enabled?UI.on[L]:UI.off[L]));btn.title=UI.songs[L];btn.setAttribute('aria-pressed',enabled);
 if(!panel.hidden){
  panel.innerHTML=`<div class="mp-head"><strong>🎶 ${UI.songs[L]}</strong><button type="button" class="mp-switch${enabled?' on':''}" role="switch" aria-checked="${enabled}"><span></span>${enabled?UI.on[L]:UI.off[L]}</button></div>
  <ul class="mp-list">${SONGS.map(s=>`<li><button type="button" data-song="${s.id}" class="${enabled&&chosen===s.id?'playing':''}"><span class="mp-ic">${s.icon}</span><span><b>${s.title[L]}</b><small>${s.tune[L]}</small></span><span class="mp-eq" aria-hidden="true"><i></i><i></i><i></i></span></button></li>`).join('')}</ul>
  <div class="mp-lyrics">${cur?`<small>${UI.sing[L]}</small><p class="now">${lyric(cur.li)||'♪'}</p><p class="next">${lyric(cur.li+1)}</p>`:''}</div>`;
  panel.querySelector('.mp-switch').onclick=()=>setEnabled(!enabled);
  panel.querySelectorAll('[data-song]').forEach(b=>b.onclick=()=>{const id=b.dataset.song;if(LN.say)LN.say(byId(id).title[li()]);choose(id)});
 }
 const inPlay=!!document.querySelector('#activity-modal:not([hidden])');
 ribbon.hidden=!(cur&&panel.hidden&&!inPlay);
 if(cur)ribbon.innerHTML=`<span class="k-ic">${cur.song.icon}</span><span class="k-txt"><small>${cur.song.title[L]}</small><b>${lyric(cur.li)||'♪ ♪ ♪'}</b></span>`;
}

/* Pauzeer bij activiteiten waar kinderen goed moeten luisteren */
const QUIET=/^(music-|letters-hear|letters-rhyme|letters-clap|animals-says)/;
const wrap=(name,fn)=>{const orig=window[name];if(typeof orig!=='function')return;window[name]=function(...a){const r=orig.apply(this,a);try{fn(...a)}catch(e){}return r}};
function hook(){
 wrap('startActivity',id=>{if(QUIET.test(id))LN.music.pause();else LN.music.resume();render()});
 wrap('closeActivity',()=>{LN.music.resume();render()});
 wrap('showWorldHome',()=>{LN.music.resume();render()});
 wrap('setLanguage',()=>setTimeout(render,0));
 const st=document.getElementById('sound-toggle');if(st)st.addEventListener('click',()=>setTimeout(()=>{if(LN.soundOn===false)stop();else if(enabled&&!paused&&!cur)play(byId(chosen));render()},0));
}
function init(){build();hook()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
