/* LOLO & NONA — kleuterjufzone: klaslijst, niveau per kind, voortgang, export en back-up.
   Alles blijft op dit toestel (localStorage). De juf kiest wie er speelt via de kindknop bovenaan (lang indrukken). */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const J={
 'nl-BE':{klas:'Klas',voortgang:'Voortgang',instellingen:'Instellingen',export:'Export & back-up',addTitle:'Kind toevoegen',name:'Voornaam',level:'Niveau',l1:'Niveau 1 · 2,5–4 jaar',l2:'Niveau 2 · 4–6 jaar',add:'Toevoegen',playing:'speelt nu',choose:'Kies wie er speelt',hold:'Houd ingedrukt om te wisselen',del:'Verwijderen',delAsk:'{n} en alle voortgang verwijderen?',none:'Nog geen kinderen in de klas.',child:'Kind',world:'Wereld',total:'Totaal',details:'Details van {n}',activity:'Activiteit',goal:'Doel',best:'Beste',plays:'Gespeeld',hints:'Hulp',mistakes:'Fouten',last:'Laatst',never:'—',csv:'Voortgang als spreadsheet (CSV)',csvHelp:'Opent in Excel, Numbers of Google Sheets. Eén rij per kind en activiteit.',backup:'Back-up maken',backupHelp:'Bewaar de klas en alle voortgang in één bestand, bv. om naar een ander toestel over te zetten.',restore:'Back-up terugzetten',restoreAsk:'De huidige klas op dit toestel vervangen door de back-up?',restored:'Back-up teruggezet.',voices:'Stemmen offline beschikbaar maken',voicesHelp:'Downloadt alle gesproken zinnen van de gekozen taal, zodat de app ook zonder internet praat.',voicesDone:'Klaar: {n} zinnen offline beschikbaar.',voicesBusy:'Bezig: {n} / {t}',voice:'Gesproken begeleiding',motion:'Minder beweging',lang:'Taal van de app',resetChild:'Voortgang van {n} wissen',resetAsk:'Alle voortgang van {n} wissen?',privacy:'Gebruik een voornaam of bijnaam. Gegevens blijven op dit toestel en worden nergens naartoe gestuurd.',disclaimer:'Dit overzicht ondersteunt het spelen en observeren; het is geen formele evaluatie.',stars:'sterren',activities:'activiteiten',lastPlayed:'laatst gespeeld',rename:'Naam wijzigen',save:'Bewaren',levelAll:'Niveau voor de hele klas',apply:'Toepassen',credits:'Bronnen: 3D-illustraties Microsoft Fluent Emoji (MIT). Stemmen Piper: Nathalie (nl-BE, CC0), SIWIS (fr, CC-BY 4.0), Alba (en, CC-BY 4.0). Geluiden: pinguïn Wikimedia Commons (CC-BY 3.0), effecten SFX Kit by Wyzowl (CC0).'},
 'fr-FR':{klas:'Classe',voortgang:'Progrès',instellingen:'Paramètres',export:'Export & sauvegarde',addTitle:'Ajouter un enfant',name:'Prénom',level:'Niveau',l1:'Niveau 1 · 2,5–4 ans',l2:'Niveau 2 · 4–6 ans',add:'Ajouter',playing:'joue maintenant',choose:'Choisis qui joue',hold:'Maintiens appuyé pour changer',del:'Supprimer',delAsk:'Supprimer {n} et tous ses progrès ?',none:'Pas encore d’enfants dans la classe.',child:'Enfant',world:'Monde',total:'Total',details:'Détails de {n}',activity:'Activité',goal:'Objectif',best:'Meilleur',plays:'Joué',hints:'Aide',mistakes:'Erreurs',last:'Dernière fois',never:'—',csv:'Progrès en tableur (CSV)',csvHelp:'S’ouvre dans Excel, Numbers ou Google Sheets. Une ligne par enfant et activité.',backup:'Faire une sauvegarde',backupHelp:'Enregistre la classe et tous les progrès dans un fichier, p. ex. pour un autre appareil.',restore:'Restaurer une sauvegarde',restoreAsk:'Remplacer la classe de cet appareil par la sauvegarde ?',restored:'Sauvegarde restaurée.',voices:'Rendre les voix disponibles hors ligne',voicesHelp:'Télécharge toutes les phrases de la langue choisie pour que l’app parle sans internet.',voicesDone:'Terminé : {n} phrases disponibles hors ligne.',voicesBusy:'En cours : {n} / {t}',voice:'Guidage vocal',motion:'Réduire les animations',lang:'Langue de l’app',resetChild:'Effacer les progrès de {n}',resetAsk:'Effacer tous les progrès de {n} ?',privacy:'Utilise un prénom ou un surnom. Les données restent sur cet appareil.',disclaimer:'Cet aperçu aide à observer le jeu ; ce n’est pas une évaluation officielle.',stars:'étoiles',activities:'activités',lastPlayed:'dernier jeu',rename:'Renommer',save:'Enregistrer',levelAll:'Niveau pour toute la classe',apply:'Appliquer',credits:'Sources : illustrations 3D Microsoft Fluent Emoji (MIT). Voix Piper : Nathalie (nl-BE, CC0), SIWIS (fr, CC-BY 4.0), Alba (en, CC-BY 4.0). Sons : manchot Wikimedia Commons (CC-BY 3.0), effets SFX Kit by Wyzowl (CC0).'},
 'en-US':{klas:'Class',voortgang:'Progress',instellingen:'Settings',export:'Export & backup',addTitle:'Add a child',name:'First name',level:'Level',l1:'Level 1 · age 2.5–4',l2:'Level 2 · age 4–6',add:'Add',playing:'playing now',choose:'Choose who is playing',hold:'Press and hold to switch',del:'Delete',delAsk:'Delete {n} and all progress?',none:'No children in the class yet.',child:'Child',world:'World',total:'Total',details:'Details for {n}',activity:'Activity',goal:'Goal',best:'Best',plays:'Played',hints:'Hints',mistakes:'Mistakes',last:'Last played',never:'—',csv:'Progress as spreadsheet (CSV)',csvHelp:'Opens in Excel, Numbers or Google Sheets. One row per child and activity.',backup:'Make a backup',backupHelp:'Save the class and all progress in one file, e.g. to move to another device.',restore:'Restore a backup',restoreAsk:'Replace the class on this device with the backup?',restored:'Backup restored.',voices:'Make voices available offline',voicesHelp:'Downloads every spoken line in the chosen language so the app talks without internet.',voicesDone:'Done: {n} lines available offline.',voicesBusy:'Working: {n} / {t}',voice:'Spoken guidance',motion:'Reduce motion',lang:'App language',resetChild:'Clear progress of {n}',resetAsk:'Clear all progress of {n}?',privacy:'Use a first name or nickname. Data stays on this device.',disclaimer:'This overview supports play and observation; it is not a formal assessment.',stars:'stars',activities:'activities',lastPlayed:'last played',rename:'Rename',save:'Save',levelAll:'Level for the whole class',apply:'Apply',credits:'Credits: 3D illustrations Microsoft Fluent Emoji (MIT). Piper voices: Nathalie (nl-BE, CC0), SIWIS (fr, CC-BY 4.0), Alba (en, CC-BY 4.0). Sounds: penguin Wikimedia Commons (CC-BY 3.0), effects SFX Kit by Wyzowl (CC0).'}
};
const j=k=>(J[LN.lang]||J['nl-BE'])[k]||k;
const jf=(k,v)=>j(k).replace(/\{(\w)\}/g,(_,x)=>v[x]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AVATARS=Object.keys(VOCAB).filter(k=>k.startsWith('avatar_'));
const li=()=>LN.li();
let tab='klas',detail=null,newAvatar=null;

/* ── Profielen uitbreiden (oude profielen blijven werken) ── */
function migrate(){
 state.profiles.forEach((p,i)=>{if(!p.avatar)p.avatar=AVATARS[i%AVATARS.length];if(p.level!==1&&p.level!==2)p.level=1;p.acts=p.acts||{};p.log=p.log||[]});
}
migrate();
function avatarImg(p,cls){return `<img class="${cls||'kid-av'}" src="assets/img/${p.avatar}.webp" alt="">`}
function freeAvatar(){const used=new Set(state.profiles.map(p=>p.avatar));return AVATARS.find(a=>!used.has(a))||AVATARS[Math.floor(Math.random()*AVATARS.length)]}
function kidStats(p){const acts=Object.values(p.acts||{});const stars=acts.reduce((s,a)=>s+(a.best||0),0);const last=acts.reduce((m,a)=>Math.max(m,a.last||0),0);return{stars,done:acts.filter(a=>a.best>0).length,last}}
function fmtDate(ts){if(!ts)return j('never');const d=new Date(ts);return d.toLocaleDateString(LN.lang,{day:'numeric',month:'short'})+' '+d.toLocaleTimeString(LN.lang,{hour:'2-digit',minute:'2-digit'})}

/* ── Kindknop in de bovenbalk: lang indrukken (1,2 s) om te wisselen ── */
function buildChip(){
 const bar=document.querySelector('.top-actions');if(!bar||$('kid-chip'))return;
 const b=document.createElement('button');b.id='kid-chip';b.className='kid-chip';b.type='button';
 b.innerHTML='<span class="kid-ring"></span><span class="kid-chip-av"></span><span class="kid-chip-name"></span>';
 bar.insertBefore(b,bar.firstChild);
 let timer=null;
 const start=e=>{e.preventDefault();b.classList.add('holding');timer=setTimeout(()=>{b.classList.remove('holding');openPicker()},1200)};
 const cancel=()=>{clearTimeout(timer);if(b.classList.contains('holding')){b.classList.remove('holding');toast(j('hold'))}};
 b.addEventListener('pointerdown',start);b.addEventListener('pointerup',cancel);b.addEventListener('pointerleave',cancel);b.addEventListener('pointercancel',cancel);
 b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPicker()}});
 b.addEventListener('contextmenu',e=>e.preventDefault());
 updateChip();
}
function updateChip(){const b=$('kid-chip');if(!b)return;const p=profile();b.querySelector('.kid-chip-av').innerHTML=avatarImg(p);b.querySelector('.kid-chip-name').textContent=p.name;b.title=j('hold');b.setAttribute('aria-label',p.name+' · '+j('hold'))}
function toast(msg){let t=$('ln-toast');if(!t){t=document.createElement('div');t.id='ln-toast';t.className='ln-toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2200)}
function openPicker(){
 let m=$('kid-picker');
 if(!m){m=document.createElement('div');m.id='kid-picker';m.className='modal-backdrop';m.innerHTML='<section class="adult-modal kid-picker"><button class="modal-close" aria-label="×">×</button><h2></h2><div class="kid-grid"></div></section>';document.body.appendChild(m);
  m.querySelector('.modal-close').onclick=()=>m.hidden=true;m.addEventListener('click',e=>{if(e.target===m)m.hidden=true})}
 m.querySelector('h2').textContent=j('choose');
 const g=m.querySelector('.kid-grid');g.innerHTML='';
 state.profiles.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='kid-tile'+(p.id===state.active?' active':'');b.innerHTML=`${avatarImg(p,'kid-tile-av')}<b>${esc(p.name)}</b><small>${j('level')} ${p.level}</small>`;b.onclick=()=>{setActive(p.id);m.hidden=true};g.appendChild(b)});
 m.hidden=false;
}
function setActive(id){
 state.active=id;syncWorldProgress();save();updateChip();
 if(!$('activity-modal').hidden)closeActivity();
 LN.say(profile().name);
}

/* ── Dashboard ── */
function shell(){
 const d=$('adult-dashboard');
 d.innerHTML=`<div class="eyebrow">${esc(t('adultSpace'))}</div><h2>${esc(t('adultTitle'))}</h2>
 <div class="adult-tabs">${['klas','voortgang','instellingen','export'].map(k=>`<button class="tab${tab===k?' active':''}" data-t="${k}">${j(k)}</button>`).join('')}</div>
 <div id="juf-panel"></div>`;
 d.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;detail=null;render()});
}
function render(){shell();({klas:panelKlas,voortgang:panelVoortgang,instellingen:panelSettings,export:panelExport})[tab]($('juf-panel'));$('adult-modal').querySelector('.adult-modal').classList.toggle('wide',tab==='voortgang')}
window.renderAdult=render;

function panelKlas(el){
 newAvatar=newAvatar||freeAvatar();
 el.innerHTML=`<div class="kid-list">${state.profiles.map(p=>{const s=kidStats(p);return `<div class="kid-row${p.id===state.active?' active':''}" data-id="${p.id}">
   ${avatarImg(p)}<div class="kid-main"><input class="kid-name" value="${esc(p.name)}" maxlength="24" aria-label="${j('rename')}"><small>★ ${s.stars} · ${s.done}/60 ${j('activities')} · ${j('lastPlayed')} ${fmtDate(s.last)}</small></div>
   <select class="kid-level" aria-label="${j('level')}"><option value="1"${p.level===1?' selected':''}>${j('l1')}</option><option value="2"${p.level===2?' selected':''}>${j('l2')}</option></select>
   <button class="kid-play small-primary" type="button">${p.id===state.active?'✓ '+j('playing'):'▶'}</button>
   ${state.profiles.length>1?`<button class="kid-del" type="button" aria-label="${j('del')}">×</button>`:''}</div>`}).join('')||j('none')}</div>
  <div class="kid-add"><h3>${j('addTitle')}</h3>
   <div class="av-pick">${AVATARS.map(a=>`<button type="button" class="av${a===newAvatar?' on':''}" data-av="${a}"><img src="assets/img/${a}.webp" alt=""></button>`).join('')}</div>
   <div class="kid-add-row"><input id="kid-new-name" maxlength="24" placeholder="${j('name')}"><select id="kid-new-level"><option value="1" selected>${j('l1')}</option><option value="2">${j('l2')}</option></select><button id="kid-add" class="small-primary" type="button">+ ${j('add')}</button></div>
   <div class="kid-add-row"><span class="muted">${j('levelAll')}</span><select id="kid-all-level"><option value="1">${j('l1')}</option><option value="2">${j('l2')}</option></select><button id="kid-all-apply" class="quiet-button" type="button">${j('apply')}</button></div>
   <p class="privacy-note">${j('privacy')}</p></div>`;
 el.querySelectorAll('.kid-row').forEach(r=>{
  const p=state.profiles.find(x=>x.id===r.dataset.id);
  r.querySelector('.kid-name').onchange=e=>{const v=e.target.value.trim();if(v){p.name=v;save();updateChip()}else e.target.value=p.name};
  r.querySelector('.kid-level').onchange=e=>{p.level=+e.target.value;save()};
  r.querySelector('.kid-play').onclick=()=>{setActive(p.id);render()};
  const del=r.querySelector('.kid-del');if(del)del.onclick=()=>{if(!confirm(jf('delAsk',{n:p.name})))return;state.profiles=state.profiles.filter(x=>x.id!==p.id);if(state.active===p.id)state.active=state.profiles[0].id;save();updateChip();render()};
 });
 el.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{newAvatar=b.dataset.av;el.querySelectorAll('.av').forEach(x=>x.classList.toggle('on',x===b))});
 const add=()=>{const name=$('kid-new-name').value.trim();if(!name)return;if(state.profiles.some(p=>p.name.toLowerCase()===name.toLowerCase())){toast(t('profileExists'));return}
  const p={id:'p-'+Date.now(),name,avatar:newAvatar,level:+$('kid-new-level').value,progress:{},acts:{},log:[],stars:0,created:Date.now()};
  if(state.profiles.length===1&&state.profiles[0].id==='default'&&!Object.keys(state.profiles[0].acts||{}).length)state.profiles=[];
  state.profiles.push(p);if(!state.profiles.find(x=>x.id===state.active))state.active=p.id;newAvatar=null;save();updateChip();render();setTimeout(()=>$('kid-new-name')&&$('kid-new-name').focus(),50)};
 $('kid-add').onclick=add;$('kid-new-name').onkeydown=e=>{if(e.key==='Enter')add()};
 $('kid-all-apply').onclick=()=>{const l=+$('kid-all-level').value;state.profiles.forEach(p=>p.level=l);save();render()};
}

function panelVoortgang(el){
 const lang=li();
 if(detail){const p=state.profiles.find(x=>x.id===detail);if(!p){detail=null;return panelVoortgang(el)}
  el.innerHTML=`<button class="quiet-button" id="back-overview">← ${j('voortgang')}</button><h3 class="kid-detail-title">${avatarImg(p)} ${jf('details',{n:esc(p.name)})}</h3>
  <div class="table-wrap"><table class="juf-table"><thead><tr><th>${j('activity')}</th><th>${j('best')}</th><th>${j('plays')}</th><th>${j('hints')}</th><th>${j('mistakes')}</th><th>${j('last')}</th></tr></thead><tbody>
  ${WORLDS.map(w=>`<tr class="world-sep"><td colspan="6">${w.icon} ${esc(tr(w.name))}</td></tr>`+ACTIVITIES[w.id].map(a=>{const r=(p.acts||{})[a.id];return `<tr><td><b>${esc(a.title[lang])}</b><small>${esc(a.goal[lang])}</small></td><td class="st">${r?'★'.repeat(r.best)+'<span class="s">'+'★'.repeat(3-r.best)+'</span>':'<span class="s">★★★</span>'}</td><td>${r?r.plays:0}</td><td>${r?r.hints||0:0}</td><td>${r?r.mistakes||0:0}</td><td>${r?fmtDate(r.last):j('never')}</td></tr>`}).join('')).join('')}
  </tbody></table></div><button class="danger-button" id="reset-kid">${jf('resetChild',{n:esc(p.name)})}</button><p class="privacy-note">${j('disclaimer')}</p>`;
  $('back-overview').onclick=()=>{detail=null;render()};
  $('reset-kid').onclick=()=>{if(confirm(jf('resetAsk',{n:p.name}))){p.acts={};p.log=[];p.progress={};p.stars=0;syncWorldProgress();save();render()}};
  return;
 }
 el.innerHTML=`<div class="table-wrap"><table class="juf-table grid"><thead><tr><th>${j('child')}</th>${WORLDS.map(w=>`<th title="${esc(tr(w.name))}">${w.icon}</th>`).join('')}<th>${j('total')}</th></tr></thead><tbody>
 ${state.profiles.map(p=>{const s=kidStats(p);return `<tr data-id="${p.id}" class="kid-link"><td class="kid-cell">${avatarImg(p)}<b>${esc(p.name)}</b><small>${j('level')} ${p.level}</small></td>${WORLDS.map(w=>{const stars=ACTIVITIES[w.id].reduce((t,a)=>t+(((p.acts||{})[a.id]||{}).best||0),0);const pct=stars/15;return `<td><span class="heat" style="--p:${pct}">${stars||''}</span></td>`}).join('')}<td><b>★ ${s.stars}</b><small>${s.done}/60</small></td></tr>`}).join('')}
 </tbody></table></div><p class="privacy-note">${j('disclaimer')}</p>`;
 el.querySelectorAll('.kid-link').forEach(r=>r.onclick=()=>{detail=r.dataset.id;render()});
}

function panelSettings(el){
 el.innerHTML=`<label class="setting-row"><span>${j('lang')}</span><select id="set-lang"><option value="nl-BE">Nederlands (België)</option><option value="fr-FR">Français</option><option value="en-US">English</option></select></label>
 <label class="setting-row"><span>${j('voice')}</span><input type="checkbox" id="set-voice" ${state.voice!==false?'checked':''}></label>
 <label class="setting-row"><span>${j('motion')}</span><input type="checkbox" id="set-motion" ${state.motion?'checked':''}></label>
 <div class="setting-block"><b>${j('voices')}</b><p>${j('voicesHelp')}</p><button class="small-primary" id="set-voices" type="button">⬇ ${j('voices')}</button><span id="voices-status" class="muted"></span></div>
 ${LN.lock.settingsBlock()}
 <p class="privacy-note">${j('credits')}</p>`;
 $('set-lang').value=LN.lang;$('set-lang').onchange=e=>{setLanguage(e.target.value);render()};
 $('set-voice').onchange=e=>{state.voice=e.target.checked;LN.voiceOn=state.voice;save()};
 $('set-motion').onchange=e=>{state.motion=e.target.checked;document.body.classList.toggle('reduce-motion',state.motion);save()};
 LN.lock.bindSettings();
 $('set-voices').onclick=async()=>{
  const idx=(window.VOICE_INDEX||{})[LN.lang]||{},files=[...new Set(Object.values(idx))].map(id=>`assets/voice/${LN.lang}/${id}.mp3`),st=$('voices-status');
  let n=0;const total=files.length;$('set-voices').disabled=true;
  const cache='caches'in window?await caches.open('lolo-nona-voice-v1'):null;
  const worker=async()=>{while(files.length){const f=files.pop();try{const r=await fetch(f);if(cache&&r.ok)await cache.put(f,r.clone())}catch(e){}n++;if(n%10===0||n===total)st.textContent=jf('voicesBusy',{n,t:total})}};
  await Promise.all([worker(),worker(),worker(),worker()]);
  st.textContent=jf('voicesDone',{n:total});$('set-voices').disabled=false;
 };
}

function download(name,text,type){const blob=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function csv(){
 const lang=li(),q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
 const head=[j('child'),j('level'),j('world'),j('activity'),j('goal'),j('best'),j('plays'),j('hints'),j('mistakes'),j('last')];
 const rows=[head.map(q).join(';')];
 state.profiles.forEach(p=>WORLDS.forEach(w=>ACTIVITIES[w.id].forEach(a=>{const r=(p.acts||{})[a.id]||{};rows.push([p.name,p.level,tr(w.name),a.title[lang],a.goal[lang],r.best||0,r.plays||0,r.hints||0,r.mistakes||0,r.last?new Date(r.last).toLocaleString(LN.lang):''].map(q).join(';'))})));
 return '\ufeff'+rows.join('\r\n');
}
function panelExport(el){
 el.innerHTML=`<div class="setting-block"><b>${j('csv')}</b><p>${j('csvHelp')}</p><button class="small-primary" id="ex-csv" type="button">⬇ CSV</button></div>
 <div class="setting-block"><b>${j('backup')}</b><p>${j('backupHelp')}</p><button class="small-primary" id="ex-json" type="button">⬇ ${j('backup')}</button>
 <label class="quiet-button file-btn">⬆ ${j('restore')}<input type="file" id="ex-restore" accept=".json,application/json" hidden></label></div>`;
 const day=new Date().toISOString().slice(0,10);
 $('ex-csv').onclick=()=>download(`lolo-nona-voortgang-${day}.csv`,csv(),'text/csv;charset=utf-8');
 $('ex-json').onclick=()=>download(`lolo-nona-backup-${day}.json`,JSON.stringify({app:'lolo-nona',version:'0.6',saved:Date.now(),state},null,1),'application/json');
 $('ex-restore').onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(d.app!=='lolo-nona'||!d.state||!Array.isArray(d.state.profiles))throw 0;if(!confirm(j('restoreAsk')))return;Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,d.state);migrate();syncWorldProgress();save();updateChip();toast(j('restored'));render()}catch(err){toast('⚠')}};rd.readAsText(f)};
}

/* Taalwissel: chip en open dashboard bijwerken. */
const _setLanguage=window.setLanguage;
window.setLanguage=function(l){_setLanguage(l);updateChip();if(!$('adult-modal').hidden&&!$('adult-dashboard').hidden)render()};
const langSel=$('language');if(langSel){langSel.onchange=null;langSel.replaceWith(langSel.cloneNode(true));$('language').value=LN.lang;$('language').addEventListener('change',e=>window.setLanguage(e.target.value))}
buildChip();
})();
