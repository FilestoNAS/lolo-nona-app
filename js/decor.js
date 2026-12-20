/* LOLO & NONA — decor per leerwereld (v0.7.5)
   Elke wereld krijgt een eigen, rustige achtergrond: lucht, glooiende heuvels en zwevende
   thema-tekentjes (cijfers, noten, hartjes, blaadjes …). Licht genoeg om de opdracht niet te storen. */
(function(){
const TH={
 colors:  {sky:['#fff1f7','#eef6ff'],hill:['#ffd9e8','#d9ecff'],glyphs:['●','▲','■','★','◆'],tint:['#ff7aa8','#ffc24a','#5bb8ff','#6fd48c','#b08cff']},
 numbers: {sky:['#fff8e6','#f0f7ff'],hill:['#ffe7a8','#cfe6ff'],glyphs:['1','2','3','4','5','6','7','8','9'],tint:['#f5a623','#5b8def','#2fbf9b']},
 animals: {sky:['#eefbf0','#f6fff2'],hill:['#c9efc2','#a8dfa0'],glyphs:['🐾','🐾','🍃','🐾'],tint:['#7cc576','#b98a5a']},
 compare: {sky:['#f2f0ff','#eef9ff'],hill:['#e0dbff','#cdeaff'],glyphs:['●','●','●','▲','■'],tint:['#8f7cff','#56b6f2','#ff9f6e'],sizes:true},
 food:    {sky:['#fff6ea','#f3fff0'],hill:['#ffe0b8','#cdeeb9'],glyphs:['🍎','🍐','🥕','🍌','🍓'],tint:[]},
 feelings:{sky:['#fff0f4','#fff8ee'],hill:['#ffd6e2','#ffe6c7'],glyphs:['♥','♥','☺','♥','✿'],tint:['#ff7b9c','#ffb35c','#ff96c7']},
 letters: {sky:['#eef5ff','#f6f0ff'],hill:['#d4e5ff','#e5d8ff'],glyphs:['A','b','C','d','E','m','o','S'],tint:['#5b7cf0','#a066e8','#e8669a','#2fb5a2']},
 music:   {sky:['#f3eeff','#eef9ff'],hill:['#ddd0ff','#cbe9ff'],glyphs:['♪','♫','♩','♬'],tint:['#8a63e8','#4fa6f0','#ff7aa8']},
 memory:  {sky:['#eef1ff','#fdf3ff'],hill:['#d7ddff','#f0d9ff'],glyphs:['★','✦','★','✧','☾'],tint:['#ffc93d','#9b8cff','#7fd1ff']},
 logic:   {sky:['#ecfbf8','#f2f5ff'],hill:['#c4efe6','#d6e0ff'],glyphs:['▲','■','●','◆','⬟'],tint:['#2fbf9b','#5b8def','#f5a623','#ff7a7a']},
 everyday:{sky:['#e9f6ff','#fff8ec'],hill:['#cfe9ff','#ffe5bf'],glyphs:['☁','☀','☂','⌂','☁'],tint:['#7fb8e8','#ffbf3d','#ff8a8a']},
 seasons: {sky:['#f0faff','#fff6ea'],hill:['#cdeccb','#ffd9a8'],glyphs:['❄','✿','☀','🍂','🍁'],tint:['#7fc4ff','#ff9bc0','#ffc23d','#e88a3a']}
};
let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
function svgFor(id){
 const t=TH[id]||TH.colors;seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),7)*97;
 const glyph=[];const n=26;
 for(let i=0;i<n;i++){
  // tekentjes vooral aan de randen, minder in het midden waar de opdracht staat
  let x=rnd()*1000,y=rnd()*640;if(x>180&&x<820&&y>120&&y<520){if(rnd()<.75){x=rnd()<.5?rnd()*170:830+rnd()*170}}
  const g=t.glyphs[i%t.glyphs.length],c=t.tint.length?t.tint[i%t.tint.length]:'#000',s=(t.sizes?24+rnd()*64:28+rnd()*30).toFixed(0),r=(rnd()*50-25).toFixed(0),o=(t.tint.length?.26+rnd()*.16:.3+rnd()*.14).toFixed(2);
  const dur=(6+rnd()*6).toFixed(1),del=(-rnd()*8).toFixed(1);
  glyph.push(`<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="${s}" fill="${c}" opacity="${o}" transform="rotate(${r} ${x.toFixed(0)} ${y.toFixed(0)})" text-anchor="middle" font-family="Nunito,Segoe UI Emoji,Apple Color Emoji,sans-serif" font-weight="800" style="animation:deco-float ${dur}s ease-in-out ${del}s infinite">${g}</text>`);
 }
 return `<svg class="play-deco-svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><linearGradient id="dsky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs>
  <rect width="1000" height="640" fill="url(#dsky-${id})"/>
  <circle cx="880" cy="90" r="120" fill="#fff" opacity=".55"/><circle cx="120" cy="40" r="70" fill="#fff" opacity=".5"/>
  <path d="M0 520 C150 470 300 500 460 520 S780 470 1000 500 V640 H0Z" fill="${t.hill[0]}" opacity=".85"/>
  <path d="M0 575 C200 540 380 560 560 580 S860 545 1000 565 V640 H0Z" fill="${t.hill[1]}" opacity=".95"/>
  <path d="M0 610 C220 590 420 605 620 615 S880 595 1000 605 V640 H0Z" fill="${t.hill[0]}" opacity=".9" style="filter:saturate(1.6) brightness(.95)"/>
  <g fill="#fff" opacity=".9"><ellipse cx="190" cy="120" rx="58" ry="16"/><ellipse cx="225" cy="108" rx="34" ry="18"/><ellipse cx="760" cy="200" rx="48" ry="13"/><ellipse cx="790" cy="190" rx="26" ry="14"/></g>
  ${glyph.join('')}
 </svg>`;
}
function apply(id){
 const modal=document.querySelector('#activity-modal .play-modal');if(!modal)return;
 let deco=modal.querySelector('.play-deco');
 if(!deco){deco=document.createElement('div');deco.className='play-deco';modal.prepend(deco)}
 if(deco.dataset.world!==id){deco.dataset.world=id;deco.innerHTML=svgFor(id)}
 modal.dataset.world=id;
}
LN.applyDecor=apply;
const wrap=(name,fn)=>{const orig=window[name];if(typeof orig!=='function')return;window[name]=function(...a){const r=orig.apply(this,a);try{fn(...a)}catch(e){}return r}};
function init(){wrap('openWorld',id=>apply(id));wrap('startActivity',()=>apply(typeof currentWorld!=='undefined'?currentWorld:'colors'))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
