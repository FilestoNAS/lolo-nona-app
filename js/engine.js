/* LOLO & NONA — speelmotor. Eén motor, tien speltypes:
   choose/listen (kies), sort (sorteer), count (tel), match (koppel), memory, pattern (reeks),
   order (volgorde), rhythm (ritme), seek (zoekplaat), maze (doolhof), puzzle (puzzel). */
(function(LN){
'use strict';
const $=(sel,root=document)=>root.querySelector(sel);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const P=(nl,fr,en)=>[nl,fr,en];
LN.PHRASES={
 praise:[P('Goed zo!','Bravo !','Well done!'),P('Super!','Super !','Super!'),P('Knap gedaan!','Bien joué !','Great job!'),P('Hoera, dat klopt!','Hourra, c’est juste !','Hooray, that’s right!'),P('Fantastisch!','Fantastique !','Fantastic!'),P('Jij kan dat!','Tu es fort !','You can do it!')],
 retry:[P('Probeer nog eens.','Essaie encore.','Try again.'),P('Bijna! Kijk nog eens goed.','Presque ! Regarde bien.','Almost! Look again.'),P('Oei, nog een keertje proberen.','Oups, essaie encore une fois.','Oops, have another go.')],
 hint:[P('Kijk, deze is het!','Regarde, c’est celui-ci !','Look, it’s this one!')],
 finish:[P('Hoera! Je hebt alles gedaan!','Hourra ! Tu as tout fini !','Hooray! You did it all!'),P('Wat ben jij knap! Klaar!','Comme tu es fort ! Terminé !','How clever you are! All done!')],
 found:[P('Gevonden!','Trouvé !','Found it!')],
 listen:[P('Luister goed.','Écoute bien.','Listen carefully.')],
 yourTurn:[P('Nu jij!','À toi !','Your turn!')],
 lookNow:[P('Kijk goed!','Regarde bien !','Look carefully!')],
};
LN.UI={
 again:P('Nog eens spelen','Rejouer','Play again'),back:P('Terug','Retour','Back'),done:P('Klaar','Fini','Done'),
 play:P('Speel','Joue','Play'),listen:P('Luister','Écoute','Listen'),tapDrum:P('Tik op de trommel','Touche le tambour','Tap the drum'),
 found:P('gevonden','trouvés','found'),level:P('Niveau','Niveau','Level'),
};
const T=a=>a[LN.li()];
const say=(...a)=>LN.say(...a.map(x=>Array.isArray(x)?T(x):x));
const randomPhrase=k=>{const list=LN.PHRASES[k];return T(list[Math.floor(Math.random()*list.length)])};
const reduced=()=>document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const optId=o=>typeof o==='string'?o:o.id;
const optRef=o=>typeof o==='string'?o:o.ref;
const optLabel=o=>typeof o==='string'?LN.label(o):T(o.label);
function confetti(x,y,n){if(window.burst)window.burst(document.body,x,y,n||12)}
function centerOf(e){const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function shake(e){e.classList.remove('ln-shake');void e.offsetWidth;e.classList.add('ln-shake')}

/* ── Slepen met vinger of muis; met tikken-en-tikken als alternatief ── */
function draggable(node,{onDrop,onPick,data}){
 let ghost=null,sx=0,sy=0,moved=false,pid=null;
 node.addEventListener('pointerdown',e=>{
  if(node.classList.contains('placed'))return;
  pid=e.pointerId;sx=e.clientX;sy=e.clientY;moved=false;
  node.setPointerCapture(pid);
 });
 node.addEventListener('pointermove',e=>{
  if(e.pointerId!==pid)return;
  if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){
   moved=true;onPick&&onPick(node);
   const r=node.getBoundingClientRect();ghost=node.cloneNode(true);ghost.classList.add('ln-ghost');
   Object.assign(ghost.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px'});
   ghost.dataset.ox=e.clientX-r.left;ghost.dataset.oy=e.clientY-r.top;document.body.appendChild(ghost);node.classList.add('lifting');
  }
  if(ghost){ghost.style.left=(e.clientX-ghost.dataset.ox)+'px';ghost.style.top=(e.clientY-ghost.dataset.oy)+'px';
   document.querySelectorAll('.drop-hover').forEach(x=>x.classList.remove('drop-hover'));
   ghost.style.visibility='hidden';const under=document.elementFromPoint(e.clientX,e.clientY);ghost.style.visibility='';
   const zone=under&&under.closest('[data-drop]');if(zone)zone.classList.add('drop-hover');}
 });
 const end=e=>{
  if(e.pointerId!==pid)return;pid=null;
  document.querySelectorAll('.drop-hover').forEach(x=>x.classList.remove('drop-hover'));
  if(!moved){node.classList.remove('lifting');return}
  ghost.style.visibility='hidden';const under=document.elementFromPoint(e.clientX,e.clientY);
  const zone=under&&under.closest('[data-drop]');ghost.remove();ghost=null;node.classList.remove('lifting');
  if(zone)onDrop(zone,node);
  node._justDragged=true;setTimeout(()=>node._justDragged=false,50);
 };
 node.addEventListener('pointerup',end);node.addEventListener('pointercancel',end);
}

/* ═════════════ De motor ═════════════ */
class Engine{
 constructor(host,{onPrompt,onRound,onFinish,onStars}){this.host=host;this.onPrompt=onPrompt;this.onRound=onRound;this.onFinish=onFinish;this.onStars=onStars;this.timers=[]}
 start(activity,level,seed){
  this.stop();
  this.activity=activity;this.level=level;
  this.rounds=activity.gen({level,R:LN.rng(seed||Date.now()),li:LN.li()});
  this.i=0;this.firstTry=0;this.hints=0;this.mistakes=0;this.t0=Date.now();this.token=(this.token||0)+1;
  this.next();
 }
 stop(){this.timers.forEach(clearTimeout);this.timers=[];this.token=(this.token||0)+1;LN.stopVoice();document.querySelectorAll('.ln-ghost').forEach(g=>g.remove())}
 later(fn,ms){const tk=this.token;const id=setTimeout(()=>{if(tk===this.token)fn()},ms);this.timers.push(id);return id}
 next(){
  if(this.i>=this.rounds.length){this.finish();return}
  const r=this.rounds[this.i];this.round=r;this.clean=true;this.wrongInRound=0;this.locked=false;
  this.host.innerHTML='';this.host.className='stage stage-'+r.type;
  this.onRound&&this.onRound(this.i,this.rounds.length);
  this.onPrompt&&this.onPrompt(T(r.prompt));
  (this['r_'+r.type]||this.r_choose).call(this,r);
  if(!r.flash&&r.type!=='rhythm'&&r.type!=='order'||(r.type==='order'&&!r.preview))this.sayPrompt();
 }
 sayPrompt(){const r=this.round;if(!r)return;if(r.speak)say(...r.speak);else say(r.prompt)}
 repeat(){const r=this.round;if(!r)return;this.sayPrompt();if(r.sound)this.later(()=>this.playSound(),1600)}
 /* Ronde gelukt. */
 success(anchor){
  if(this.locked)return;this.locked=true;
  if(this.clean)this.firstTry++;
  LN.sfx('correct');if(anchor){const [x,y]=centerOf(anchor);confetti(x,y,12)}
  say(randomPhrase('praise'));
  this.onStars&&this.onStars(this.firstTry,this.rounds.length);
  /* v0.7: wacht tot Lolo & Nona uitgesproken zijn, zodat de lof nooit wordt afgebroken. */
  const t0=Date.now(),go=()=>{const el=Date.now()-t0;if(el<1300||(LN.isSpeaking()&&el<5000)){this.later(go,150);return}this.later(()=>{this.i++;this.next()},250)};
  this.later(go,150);
 }
 /* Fout: geen rood kruis, wel een zachte hint. Na 2 fouten wijst Lolo het juiste antwoord aan. */
 miss(node,hintNode){
  this.clean=false;this.mistakes++;this.wrongInRound++;
  LN.sfx('wrong');if(node)shake(node);
  if(this.wrongInRound>=2&&hintNode){this.hints++;hintNode.classList.add('ln-hint');say(randomPhrase('hint'))}
  else say(randomPhrase('retry'));
 }
 finish(){
  const total=this.rounds.length,rate=this.firstTry/total,stars=rate>=.8?3:rate>=.5?2:1;
  this.round=null;LN.sfx('win');
  this.onFinish&&this.onFinish({stars,firstTry:this.firstTry,total,hints:this.hints,mistakes:this.mistakes,seconds:Math.round((Date.now()-this.t0)/1000)});
 }
 playSound(){const s=this.round&&this.round.sound;if(!s)return;const btn=$('.ln-speaker',this.host);if(btn){btn.classList.add('playing');this.later(()=>btn.classList.remove('playing'),900)}LN.instrument(s.instrument,s)}

 /* ── Kaartje met beeld en (optioneel) label ── */
 card(o,opts={}){
  const b=el('button','ln-card'+(opts.cls?' '+opts.cls:''));b.type='button';
  b.dataset.id=optId(o);
  b.innerHTML=`<span class="ln-art">${LN.art(optRef(o))}</span>`+(opts.labels!==false?`<span class="ln-label">${optLabel(o)}</span>`:'');
  b.setAttribute('aria-label',optLabel(o));
  return b;
 }
 showStrip(refs,op){
  const s=el('div','ln-show'+(op?' op':''));
  refs.forEach((r,i)=>{if(i&&op)s.appendChild(el('span','ln-op',op));s.appendChild(el('span','ln-show-item',LN.art(r)))});
  return s;
 }

 /* ═════ KIES / LUISTER ═════ */
 r_listen(r){this.r_choose(r)}
 r_choose(r){
  const wrap=el('div','ln-choose');this.host.appendChild(wrap);
  if(r.sound){const sp=el('button','ln-speaker','<span>🔊</span>');sp.type='button';sp.setAttribute('aria-label',T(LN.UI.listen));sp.onclick=()=>this.playSound();wrap.appendChild(sp);this.later(()=>this.playSound(),1700)}
  let showEl=null;
  if(r.show&&r.show.length){showEl=this.showStrip(r.show,r.showOp);wrap.appendChild(showEl)}
  const grid=el('div','ln-options n'+r.options.length+(r.wide?' wide':''));
  const answers=[].concat(r.answer),found=new Set();
  const build=()=>{
   r.options.forEach((o,i)=>{
    const c=this.card(o,{labels:r.labels});c.style.setProperty('--d',(i*70)+'ms');
    c.onclick=()=>{
     if(this.locked||c.classList.contains('ok'))return;
     const id=optId(o);
     if(answers.includes(id)){
      c.classList.add('ok');found.add(id);LN.sfx('pop');
      if(found.size===answers.length)this.success(c);else{LN.say(LN.wordA(optRef(o)))}
     }else this.miss(c,grid.querySelector(`[data-id="${answers.find(a=>!found.has(a))}"]`));
    };
    grid.appendChild(c);
   });
   wrap.appendChild(grid);
  };
  if(r.flash){
   showEl.classList.add('flash');
   const bar=el('div','ln-timer');bar.style.setProperty('--t',r.flash+'ms');showEl.appendChild(bar);
   say(r.prompt);
   this.later(()=>{
    LN.sfx('whoosh');showEl.classList.add('covered');
    this.later(()=>{
     showEl.remove();
     if(r.after&&r.after.length){wrap.prepend(this.showStrip(r.after))}
     build();
    },650);
   },r.flash);
  }else build();
 }

 /* ═════ SORTEER ═════ */
 r_sort(r){
  const tray=el('div','ln-tray'),bins=el('div','ln-bins n'+r.bins.length);
  this.host.append(tray,bins);
  let left=r.items.length;const binEls={};
  r.bins.forEach(b=>{
   const z=el('div','ln-bin',`<span class="ln-bin-art">${LN.art(b.ref)}</span><b>${T(b.label)}</b><span class="ln-bin-content"></span>`);
   z.dataset.drop=b.id;binEls[b.id]=z;bins.appendChild(z);
  });
  let selected=null;
  const place=(node,zone)=>{
   const it=node._item;
   if(it.bin===zone.dataset.drop){
    node.classList.add('placed');LN.sfx('pop');
    const mini=el('span','ln-mini',LN.art(it.ref));zone.querySelector('.ln-bin-content').appendChild(mini);
    node.classList.add('gone');setTimeout(()=>node.remove(),250);
    zone.classList.remove('bump');void zone.offsetWidth;zone.classList.add('bump');
    if(--left===0)this.success(zone);
   }else{this.miss(node,binEls[it.bin])}
   if(selected){selected.classList.remove('selected');selected=null}
  };
  r.items.forEach((it,i)=>{
   const c=this.card(it.ref,{labels:false,cls:'ln-piece'});c._item=it;c.style.setProperty('--d',(i*60)+'ms');
   draggable(c,{onDrop:(zone,node)=>place(node,zone),onPick:()=>{if(r.sayOnTap)LN.say(LN.wordA(it.ref))}});
   c.onclick=()=>{if(c._justDragged)return;if(selected)selected.classList.remove('selected');selected=c;c.classList.add('selected');LN.say(LN.wordA(it.ref));if(r.sayOnTap)LN.sfx('tick')};
   tray.appendChild(c);
  });
  Object.values(binEls).forEach(z=>z.onclick=()=>{if(selected)place(selected,z)});
 }

 /* ═════ TEL ═════ */
 r_count(r){
  if(r.mode==='give')return this.r_give(r);
  const field=el('div','ln-field');this.host.appendChild(field);
  const wet=/fish|duck|whale|octopus|crab|dolphin|turtle|tropicalfish|frog/.test(String(r.item));field.innerHTML=LN.sceneArt(wet?'beach':'meadow');
  const spots=LN.scatter(r.n,LN.rng(Date.now()),{aspect:2.2,top:14});let counted=0;
  spots.forEach(([x,y],i)=>{
   const b=el('button','ln-counter',LN.art(r.item));b.type='button';b.style.left=x+'%';b.style.top=y+'%';b.style.setProperty('--d',(i*60)+'ms');
   b.onclick=()=>{if(b.dataset.n)return;counted++;b.dataset.n=counted;b.appendChild(el('span','ln-badge',counted));LN.sfx('tick');LN.say(T(LN.NUMBERS[counted]))};
   field.appendChild(b);
  });
  LN.fitScatter(field,[...field.querySelectorAll('.ln-counter')]);
  const grid=el('div','ln-options n'+r.options.length+' compact');this.host.appendChild(grid);
  r.options.forEach((o,i)=>{const c=this.card(o,{labels:false});c.style.setProperty('--d',(i*70)+'ms');c.onclick=()=>{if(this.locked)return;if(o===r.answer){c.classList.add('ok');this.success(c)}else this.miss(c,grid.querySelector(`[data-id="${r.answer}"]`))};grid.appendChild(c)});
 }
 r_give(r){
  const wrap=el('div','ln-give');this.host.appendChild(wrap);
  const pool=el('div','ln-pool'),basket=el('div','ln-basket','<div class="ln-basket-items"></div><div class="ln-basket-art"></div><div class="ln-basket-count">0</div>');
  basket.dataset.drop='basket';
  wrap.append(pool,basket);
  const target=el('div','ln-target',`<span class="ln-target-num">${LN.svgNumber(r.n)}</span>`);wrap.prepend(target);
  const items=basket.querySelector('.ln-basket-items'),countEl=basket.querySelector('.ln-basket-count');
  const update=()=>{const n=items.children.length;countEl.textContent=n;done.disabled=n===0};
  const toBasket=node=>{if(node.parentNode===items)return;items.appendChild(node);LN.sfx('pop');const n=items.children.length;LN.say(T(LN.NUMBERS[Math.min(n,10)]||['','','']));update()};
  const toPool=node=>{pool.appendChild(node);LN.sfx('flip');update()};
  for(let i=0;i<r.pool;i++){
   const b=el('button','ln-token',LN.art(r.item));b.type='button';b.style.setProperty('--d',(i*40)+'ms');
   b.onclick=()=>{if(b._justDragged||this.locked)return;b.parentNode===items?toPool(b):toBasket(b)};
   draggable(b,{onDrop:(zone,node)=>toBasket(node)});
   pool.appendChild(b);
  }
  const done=el('button','ln-done primary-button',`<span>${T(LN.UI.done)}</span><b>✓</b>`);done.type='button';done.disabled=true;
  done.onclick=()=>{if(this.locked)return;const n=items.children.length;if(n===r.n)this.success(basket);else{this.miss(basket);LN.sayMore(T(LN.NUMBERS[r.n]))}};
  this.host.appendChild(done);
 }

 /* ═════ KOPPEL ═════ */
 r_match(r){
  const board=el('div','ln-match'),left=el('div','ln-col'),right=el('div','ln-col'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','ln-lines');board.append(left,svg,right);this.host.appendChild(board);
  let sel=null,done=0;const colors=['#58c6b0','#f3a64b','#7d8cf3','#ef7aa5','#5bb4ef','#a37be6'];
  const mk=(ref,side,idx)=>{
   const c=this.card(ref,{labels:r.labels===true,cls:'ln-mcard'+(side==='R'&&r.shadow?' shadow':'')});c.dataset.pair=idx;c.dataset.side=side;
   c.onclick=()=>{
    if(this.locked||c.classList.contains('matched'))return;
    if(r.sayBoth||r.labels)LN.say(LN.wordA(ref));else LN.sfx('tick');
    if(!sel||sel.dataset.side===side){if(sel)sel.classList.remove('selected');sel=c;c.classList.add('selected');return}
    const a=sel,b=c;sel=null;a.classList.remove('selected');
    if(a.dataset.pair===b.dataset.pair){
     const col=colors[done%colors.length];[a,b].forEach(x=>{x.classList.add('matched');x.style.setProperty('--mc',col)});
     this.line(svg,board,a,b,col);done++;LN.sfx('pop');
     if(done===r.pairs.length)this.success(b);
    }else{this.miss(b);shake(a)}
   };
   return c;
  };
  r.pairs.forEach((p,i)=>left.appendChild(mk(p[0],'L',i)));
  LN.rng(Date.now()).shuffle(r.pairs.map((p,i)=>[p,i])).forEach(([p,i])=>right.appendChild(mk(p[1],'R',i)));
  this._resize=()=>{svg.innerHTML='';board.querySelectorAll('.matched[data-side=L]').forEach(a=>{const b=board.querySelector(`.matched[data-side=R][data-pair="${a.dataset.pair}"]`);if(b)this.line(svg,board,a,b,a.style.getPropertyValue('--mc'),true)})};
 }
 line(svg,board,a,b,col,instant){
  const br=board.getBoundingClientRect(),ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  svg.setAttribute('viewBox',`0 0 ${br.width} ${br.height}`);
  const x1=ra.right-br.left,y1=ra.top+ra.height/2-br.top,x2=rb.left-br.left,y2=rb.top+rb.height/2-br.top;
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d',`M${x1} ${y1} C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`);p.setAttribute('stroke',col);
  if(!instant)p.classList.add('draw');svg.appendChild(p);
 }

 /* ═════ MEMORY ═════ */
 r_memory(r){
  const cards=LN.rng(Date.now()).shuffle([...r.faces,...r.faces]);
  const grid=el('div','ln-memory c'+cards.length);this.host.appendChild(grid);
  let open=[],pairs=0,misses=0,busy=false;
  cards.forEach((ref,i)=>{
   const c=el('button','ln-mem');c.type='button';c.dataset.ref=ref;c.style.setProperty('--d',(i*40)+'ms');
   c.innerHTML=`<span class="ln-mem-inner"><span class="ln-mem-back"><img src="assets/lolo-nona-full.png" alt=""></span><span class="ln-mem-front">${LN.art(ref)}</span></span>`;
   c.setAttribute('aria-label','?');
   c.onclick=()=>{
    if(busy||this.locked||c.classList.contains('open'))return;
    c.classList.add('open');LN.sfx('flip');open.push(c);
    if(r.sound)LN.instrument(ref);
    if(open.length<2)return;
    const [a,b]=open;open=[];
    if(a.dataset.ref===b.dataset.ref){
     a.classList.add('done');b.classList.add('done');pairs++;
     this.later(()=>{LN.sfx('pop');if(r.say)LN.say(LN.wordA(ref))},r.sound?700:200);
     if(pairs===r.faces.length){if(misses>r.faces.length)this.clean=false;this.later(()=>this.success(b),r.sound?900:500)}
    }else{misses++;busy=true;this.later(()=>{a.classList.remove('open');b.classList.remove('open');busy=false},r.sound?1300:950)}
   };
   grid.appendChild(c);
  });
 }

 /* ═════ REEKS AANVULLEN ═════ */
 r_pattern(r){
  const row=el('div','ln-row');this.host.appendChild(row);let gap=null;
  r.row.forEach((ref,i)=>{const s=el('div','ln-slot'+(ref?'':' gap'),ref?LN.art(ref):'<span class="ln-q">?</span>');s.style.setProperty('--d',(i*90)+'ms');row.appendChild(s);if(!ref)gap=s});
  const grid=el('div','ln-options n'+r.options.length+' compact');this.host.appendChild(grid);
  r.options.forEach((o,i)=>{const c=this.card(o,{labels:false});c.style.setProperty('--d',(300+i*70)+'ms');c.onclick=()=>{if(this.locked)return;if(optId(o)===r.answer){gap.innerHTML=LN.art(r.answer);gap.classList.add('filled');c.classList.add('ok');this.success(gap)}else this.miss(c,grid.querySelector(`[data-id="${r.answer}"]`))};grid.appendChild(c)});
 }

 /* ═════ VOLGORDE ═════ */
 r_order(r){
  const slots=el('div','ln-slots n'+r.items.length),tray=el('div','ln-tray');this.host.append(slots,tray);
  const slotEls=r.items.map((_,i)=>{const s=el('div','ln-oslot',`<span class="ln-onum">${i+1}</span>`);slots.appendChild(s);return s});
  let pos=0;
  const build=()=>{
   tray.innerHTML='';
   LN.rng(Date.now()).shuffle(r.items.map((ref,i)=>[ref,i])).forEach(([ref,i],k)=>{
    const c=this.card(ref,{labels:r.labels!==false&&!ref.startsWith('scale:'),cls:'ln-piece'+(ref.startsWith('scale:')?' scaled':'')});c.style.setProperty('--d',(k*70)+'ms');
    c.onclick=()=>{
     if(this.locked||c.classList.contains('placed'))return;
     if(i===pos){c.classList.add('placed');const s=slotEls[pos];s.innerHTML=`<span class="ln-onum">${pos+1}</span>`+LN.art(ref);s.classList.add('filled');LN.sfx('pop');if(!ref.startsWith('scale:'))LN.say(LN.wordA(ref));pos++;setTimeout(()=>c.classList.add('gone'),10);if(pos===r.items.length)this.success(s)}
     else this.miss(c,[...tray.children].find(x=>!x.classList.contains('placed')&&x._i===pos));
    };c._i=i;
    tray.appendChild(c);
   });
  };
  if(r.preview){
   slotEls.forEach((s,i)=>{s.innerHTML=`<span class="ln-onum">${i+1}</span>`+LN.art(r.items[i]);s.classList.add('filled','peek')});
   const bar=el('div','ln-timer');bar.style.setProperty('--t',r.preview+'ms');slots.appendChild(bar);
   this.sayPrompt();
   this.later(()=>{LN.sfx('whoosh');bar.remove();slotEls.forEach((s,i)=>{s.classList.remove('filled','peek');s.innerHTML=`<span class="ln-onum">${i+1}</span>`});build();LN.say(randomPhrase('yourTurn'))},r.preview);
  }else build();
 }

 /* ═════ RITME ═════ */
 r_rhythm(r){
  const wrap=el('div','ln-rhythm');this.host.appendChild(wrap);
  const dots=el('div','ln-beats');r.beats.forEach(()=>dots.appendChild(el('i')));
  const drum=el('button','ln-drum',LN.art('drum'));drum.type='button';drum.setAttribute('aria-label',T(LN.UI.tapDrum));
  const replay=el('button','ln-replay',`🔊 <span>${T(LN.UI.listen)}</span>`);replay.type='button';
  wrap.append(dots,drum,replay);
  let taps=[],listening=false,evalTimer=null;
  const play=()=>{
   listening=false;taps=[];dots.querySelectorAll('i').forEach(d=>d.className='');drum.classList.add('demo');
   this.sayPrompt();
   const start=2600;
   r.beats.forEach((t,k)=>this.later(()=>{LN.instrument(r.instrument);drum.classList.remove('hit');void drum.offsetWidth;drum.classList.add('hit');dots.children[k].className='demo'},start+t));
   this.later(()=>{drum.classList.remove('demo');dots.querySelectorAll('i').forEach(d=>d.className='');listening=true;LN.say(randomPhrase('yourTurn'))},start+r.beats[r.beats.length-1]+900);
  };
  const evaluate=()=>{
   listening=false;
   if(taps.length===r.beats.length){
    let ok=true;
    if(r.beats.length>2){const want=r.beats.slice(1).map((t,i)=>t-r.beats[i]),got=taps.slice(1).map((t,i)=>t-taps[i]);const wr=want.map(x=>x/want[0]),gr=got.map(x=>x/got[0]);ok=wr.every((x,i)=>Math.abs(x-gr[i])<.6)}
    if(ok){this.success(drum);return}
   }
   this.miss(drum);this.later(play,1800);
  };
  drum.onclick=()=>{
   LN.instrument(r.instrument);drum.classList.remove('hit');void drum.offsetWidth;drum.classList.add('hit');
   if(!listening)return;
   taps.push(performance.now());const d=dots.children[taps.length-1];if(d)d.className='on';
   clearTimeout(evalTimer);
   if(taps.length>=r.beats.length)evalTimer=this.later(evaluate,500);else evalTimer=this.later(evaluate,2200);
  };
  replay.onclick=play;
  play();
 }

 /* ═════ ZOEKPLAAT ═════ */
 r_seek(r){
  const scene=el('div','ln-scene scene-'+(r.scene||'meadow'));scene.innerHTML=LN.sceneArt(r.scene);this.host.appendChild(scene);
  const total=r.items.filter(x=>x.target).length;let found=0;
  const hud=el('div','ln-hud',`${r.show?`<span class="ln-hud-art">${LN.art(r.show)}</span>`:''}<b>0 / ${total}</b>`);scene.appendChild(hud);
  const spots=LN.scatter(r.items.length,LN.rng(Date.now()),{aspect:1.6,top:22});
  r.items.forEach((it,i)=>{
   const b=el('button','ln-seek-item',LN.art(it.ref));b.type='button';const [x,y]=spots[i];b.style.left=x+'%';b.style.top=y+'%';b.style.setProperty('--r',(Math.random()*24-12)+'deg');b.style.setProperty('--d',(i*50)+'ms');
   b.onclick=()=>{
    if(this.locked||b.classList.contains('found'))return;
    if(it.target){b.classList.add('found');found++;hud.querySelector('b').textContent=`${found} / ${total}`;LN.sfx('star');const [cx,cy]=centerOf(b);confetti(cx,cy,6);if(found===total)this.success(b);else LN.say(randomPhrase('found'))}
    else this.miss(b,scene.querySelector('.ln-seek-item.t:not(.found)'));
   };
   if(it.target)b.classList.add('t');
   scene.appendChild(b);
  });
  LN.fitScatter(scene,[...scene.querySelectorAll('.ln-seek-item')],{hud,rot:true});
 }

 /* ═════ DOOLHOF ═════ */
 r_maze(r){
  const n=r.size,R=LN.rng(r.seed),walls=LN.maze(n,R);
  const grid=el('div','ln-maze');grid.style.setProperty('--n',n);this.host.appendChild(grid);
  const cells=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const w=walls[y][x],c=el('button','ln-cell');c.type='button';
   c.style.borderTopWidth=w.t?'':'0';c.style.borderRightWidth=w.r?'':'0';c.style.borderBottomWidth=w.b?'':'0';c.style.borderLeftWidth=w.l?'':'0';
   ['t','r','b','l'].forEach(k=>{if(w[k])c.classList.add('w'+k)});
   c.dataset.x=x;c.dataset.y=y;cells.push(c);grid.appendChild(c);
  }
  const at=(x,y)=>cells[y*n+x];
  at(n-1,n-1).innerHTML=`<span class="ln-goal">${LN.art(r.goal)}</span>`;
  const tok=el('div','ln-token-duo','<img src="assets/lolo-nona-full.png" alt="Lolo & Nona">');grid.appendChild(tok);
  let px=0,py=0;
  const placeTok=()=>{tok.style.left=(px+.5)/n*100+'%';tok.style.top=(py+.5)/n*100+'%';at(px,py).classList.add('trail')};
  placeTok();
  const canMove=(x,y)=>{if(Math.abs(x-px)+Math.abs(y-py)!==1)return false;const w=walls[py][px];if(x>px)return!w.r;if(x<px)return!w.l;if(y>py)return!w.b;return!w.t};
  cells.forEach(c=>c.onclick=()=>{
   if(this.locked)return;const x=+c.dataset.x,y=+c.dataset.y;
   if(x===px&&y===py)return;
   if(canMove(x,y)){px=x;py=y;placeTok();LN.sfx('tick');if(px===n-1&&py===n-1)this.success(c)}
   else{shake(c);LN.sfx('wrong')}
  });
 }

 /* ═════ PUZZEL ═════ */
 r_puzzle(r){
  const g=r.grid,wrap=el('div','ln-puzzle'),board=el('div','ln-board'),tray=el('div','ln-ptray');
  board.style.setProperty('--g',g);board.style.backgroundImage=`url("${r.image}")`;
  wrap.append(board,tray);this.host.appendChild(wrap);
  let left=g*g;
  for(let k=0;k<g*g;k++){const s=el('div','ln-pslot');s.dataset.drop='p'+k;board.appendChild(s)}
  const order=LN.rng(Date.now()).shuffle([...Array(g*g).keys()]);let selected=null;
  const tryPlace=(piece,slot)=>{
   if(slot.dataset.drop==='p'+piece._k&&!slot.classList.contains('filled')){
    slot.classList.add('filled');slot.style.backgroundImage=piece.style.backgroundImage;slot.style.backgroundSize=piece.style.backgroundSize;slot.style.backgroundPosition=piece.style.backgroundPosition;
    piece.remove();LN.sfx('pop');if(--left===0){board.classList.add('complete');this.success(board)}
   }else this.miss(piece,board.querySelector(`[data-drop="p${piece._k}"]`));
   if(selected){selected.classList.remove('selected');selected=null}
  };
  order.forEach((k,i)=>{
   const p=el('button','ln-ppiece');p.type='button';p._k=k;p.style.setProperty('--g',g);
   p.style.backgroundImage=`url("${r.image}")`;p.style.backgroundSize=`${g*100}% ${g*100}%`;p.style.backgroundPosition=`${(k%g)/(g-1)*100}% ${Math.floor(k/g)/(g-1)*100}%`;
   p.style.setProperty('--d',(i*60)+'ms');
   draggable(p,{onDrop:(zone,node)=>tryPlace(node,zone)});
   p.onclick=()=>{if(p._justDragged)return;if(selected)selected.classList.remove('selected');selected=p;p.classList.add('selected');LN.sfx('tick')};
   tray.appendChild(p);
  });
  board.querySelectorAll('.ln-pslot').forEach(s=>s.onclick=()=>{if(selected)tryPlace(selected,s)});
 }
}

/* ── Hulpjes: verspreid posities zonder overlap, doolhof, decor van zoekplaten ── */
LN.scatter=function(n,R,opt={}){
 /* Willekeurige plekken met minimale afstand (in % van de breedte), rekening houdend met de verhouding van het veld. */
 const aspect=opt.aspect||2,top=opt.top||10,pad=9;
 let d=Math.min(26,Math.sqrt(84*84/aspect/n)*0.95),pts=[];
 for(let tries=0;pts.length<n;tries++){
  if(tries>4000){d*=.9;tries=0;pts=[]}
  const x=pad+R()*(100-2*pad),y=top+R()*(100-top-pad);
  if(pts.every(([px,py])=>Math.hypot(px-x,(py-y)/aspect)>=d))pts.push([x,y]);
 }
 return pts;
};

/* v0.7.5: plaats voorwerpen in pixels zodat ze altijd volledig binnen hun vak blijven,
   op elke schermgrootte. Past zich opnieuw aan als het vak van grootte verandert. */
LN.fitScatter=function(field,nodes,opt={}){
 if(!nodes.length)return;
 const R=LN.rng(opt.seed||Date.now());
 const place=()=>{
  const W=field.clientWidth,H=field.clientHeight;if(!W||!H)return;
  const hud=opt.hud&&opt.hud.offsetHeight?opt.hud.offsetTop+opt.hud.offsetHeight+6:0;
  const m=8;let size=0;
  nodes.forEach(n=>{n.style.width='';size=Math.max(size,n.offsetWidth)});
  let s=size*(opt.rot?1.15:1.02); // marge voor een gedraaid figuurtje
  for(let shrink=0;shrink<8;shrink++){
   const x0=m+s/2,x1=W-m-s/2,y0=Math.max(m,hud)+s/2,y1=H-m-s/2;
   if(x1>x0&&y1>=y0){
    let d=s*1.08,pts=[];
    for(let tries=0;d>=s*.72&&pts.length<nodes.length;tries++){
     if(tries>1500){d*=.94;tries=0;pts=[]}
     const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0||0);
     if(pts.every(([px,py])=>Math.hypot(px-x,py-y)>=d))pts.push([x,y]);
    }
    if(pts.length===nodes.length){
     nodes.forEach((n,i)=>{n.style.left=(pts[i][0]/W*100)+'%';n.style.top=(pts[i][1]/H*100)+'%';if(shrink)n.style.width=(s/(opt.rot?1.15:1.02))+'px'});
     return;
    }
   }
   s*=.88; // past niet: figuurtjes iets kleiner maken
  }
 };
 requestAnimationFrame(place);
 if(window.ResizeObserver){let last='';const ro=new ResizeObserver(()=>{const k=field.clientWidth+'x'+field.clientHeight;if(k!==last){last=k;place()}});ro.observe(field)}
};
LN.maze=function(n,R){
 const w=[...Array(n)].map(()=>[...Array(n)].map(()=>({t:1,r:1,b:1,l:1,v:0})));
 const stack=[[0,0]];w[0][0].v=1;
 while(stack.length){
  const [x,y]=stack[stack.length-1];
  const nb=[[x,y-1,'t','b'],[x+1,y,'r','l'],[x,y+1,'b','t'],[x-1,y,'l','r']].filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&!w[b][a].v);
  if(!nb.length){stack.pop();continue}
  const [a,b,s1,s2]=R.pick(nb);w[y][x][s1]=0;w[b][a][s2]=0;w[b][a].v=1;stack.push([a,b]);
 }
 return w;
};
LN.sceneArt=function(kind){
 if(kind==='beach')return'<svg class="ln-scene-bg" viewBox="0 0 160 100" preserveAspectRatio="none"><defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9ff"/><stop offset="1" stop-color="#e9f8ff"/></linearGradient></defs><rect width="160" height="100" fill="url(#sb)"/><circle cx="132" cy="18" r="9" fill="#ffd66b"/><path d="M0 52 Q40 46 80 52 T160 50 V70 H0Z" fill="#5cc3e8"/><path d="M0 60 Q40 55 80 61 T160 58 V100 H0Z" fill="#ffe2a8"/><path d="M0 66 Q50 62 100 68 T160 65" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/></svg>';
 if(kind==='room')return'<svg class="ln-scene-bg" viewBox="0 0 160 100" preserveAspectRatio="none"><rect width="160" height="100" fill="#fdf3e7"/><rect y="70" width="160" height="30" fill="#e9c9a0"/><rect x="18" y="14" width="34" height="26" rx="3" fill="#cfeaff" stroke="#fff" stroke-width="2"/><rect x="112" y="18" width="28" height="22" rx="3" fill="#ffe1ea"/><path d="M0 70 H160" stroke="#d7b386" stroke-width="1"/></svg>';
 return'<svg class="ln-scene-bg" viewBox="0 0 160 100" preserveAspectRatio="none"><defs><linearGradient id="sm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeff"/><stop offset="1" stop-color="#f1fbff"/></linearGradient></defs><rect width="160" height="100" fill="url(#sm)"/><circle cx="26" cy="18" r="8" fill="#ffd66b"/><ellipse cx="120" cy="16" rx="14" ry="5" fill="#fff"/><path d="M0 50 Q40 38 80 48 T160 44 V100 H0Z" fill="#a8e0a0"/><path d="M0 62 Q50 52 100 62 T160 58 V100 H0Z" fill="#8fd18a"/></svg>';
};
LN.Engine=Engine;
})(window.LN);
