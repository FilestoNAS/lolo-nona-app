/* LOLO & NONA — slot op de ouder- en leerkrachtzone.
   Eigen wachtwoord per toestel, een pauze na te veel foute pogingen en een herstelcode voor wie het vergeet.
   Het wachtwoord zelf wordt nooit bewaard, enkel een gezouten, herhaalde SHA-256-hash (localStorage).
   Eigen SHA-256, want crypto.subtle bestaat niet via http op de wifi (Start-voor-tablets) of als bestand.
   De app heeft geen server: dit houdt kinderen en nieuwsgierigen buiten, geen technicus met toegang tot het toestel. */
(function(){
'use strict';
const KEY='lolo-nona-lock-v1',ROUNDS=20000,MIN=8,FREE_TRIES=5,FIRST_WAIT=30e3,MAX_WAIT=15*60e3;
const $=id=>document.getElementById(id);
const X={
 'nl-BE':{title:'Ouder- en leerkrachtzone',only:'ALLEEN VOOR GROTE MENSEN',
  setTitle:'Kies een wachtwoord',setText:'Vanaf nu gaat deze zone alleen open met jouw eigen wachtwoord. Je kiest het één keer op elk toestel.',
  rule:'Minstens 8 tekens. Tip: neem drie losse woorden, zoals je ze nooit samen zou zeggen.',
  sum:'Eerst even bewijzen dat je groot bent: hoeveel is {a} × {b}?',pw:'Wachtwoord',newPw:'Nieuw wachtwoord',again:'Nog eens hetzelfde wachtwoord',show:'Toon wachtwoord',save:'Bewaren',enter:'Openen',
  forgot:'Wachtwoord vergeten?',back:'Terug',codeTitle:'Wachtwoord vergeten',codeText:'Vul de herstelcode in die je kreeg toen je het wachtwoord koos. Daarna kies je een nieuw wachtwoord.',code:'Herstelcode',
  lost:'Ook de herstelcode kwijt? Dan kan je enkel de websitegegevens van deze app wissen in de browser. Let op: ook de klas en alle voortgang op dit toestel zijn dan weg.',
  showTitle:'Schrijf deze herstelcode op',showText:'Met deze code kan je een nieuw wachtwoord kiezen als je het oude vergeet. Je ziet de code maar één keer. Bewaar hem niet bij het toestel.',noted:'Ik heb de code opgeschreven',
  wrong:'Dat klopt niet. Probeer nog eens.',wait:'Te veel foute pogingen. Wacht nog {t}.',sumWrong:'Het sommetje klopt niet.',short:'Neem minstens 8 tekens.',weak:'Dit wachtwoord is te makkelijk te raden. Kies iets anders.',differ:'De twee wachtwoorden zijn niet gelijk.',noStore:'Dit toestel kan het wachtwoord niet bewaren. Staat de browser in privémodus?',
  change:'Wachtwoord wijzigen',changeHelp:'Kies een nieuw wachtwoord voor deze zone op dit toestel. Je krijgt dan ook een nieuwe herstelcode.'},
 'fr-FR':{title:'Espace parents et enseignants',only:'RÉSERVÉ AUX GRANDS',
  setTitle:'Choisissez un mot de passe',setText:'Désormais, cet espace s’ouvre uniquement avec votre mot de passe. Vous le choisissez une fois sur chaque appareil.',
  rule:'Au moins 8 caractères. Astuce : prenez trois mots sans rapport entre eux.',
  sum:'Prouvez d’abord que vous êtes grand : combien font {a} × {b} ?',pw:'Mot de passe',newPw:'Nouveau mot de passe',again:'Répétez le mot de passe',show:'Afficher le mot de passe',save:'Enregistrer',enter:'Ouvrir',
  forgot:'Mot de passe oublié ?',back:'Retour',codeTitle:'Mot de passe oublié',codeText:'Saisissez le code de secours reçu lors du choix du mot de passe. Vous choisirez ensuite un nouveau mot de passe.',code:'Code de secours',
  lost:'Code de secours perdu aussi ? Il faut alors effacer les données de cette app dans le navigateur. Attention : la classe et tous les progrès sur cet appareil seront perdus.',
  showTitle:'Notez ce code de secours',showText:'Ce code permet de choisir un nouveau mot de passe si vous oubliez l’ancien. Il ne s’affiche qu’une seule fois. Ne le gardez pas près de l’appareil.',noted:'J’ai noté le code',
  wrong:'Ce n’est pas correct. Réessayez.',wait:'Trop d’essais incorrects. Attendez encore {t}.',sumWrong:'Le calcul n’est pas correct.',short:'Au moins 8 caractères, s’il vous plaît.',weak:'Ce mot de passe est trop facile à deviner. Choisissez-en un autre.',differ:'Les deux mots de passe sont différents.',noStore:'Cet appareil ne peut pas enregistrer le mot de passe. Le navigateur est-il en mode privé ?',
  change:'Changer le mot de passe',changeHelp:'Choisissez un nouveau mot de passe pour cet espace sur cet appareil. Vous recevrez aussi un nouveau code de secours.'},
 'en-US':{title:'Parent and teacher area',only:'GROWN-UPS ONLY',
  setTitle:'Choose a password',setText:'From now on this area only opens with your own password. You choose it once on each device.',
  rule:'At least 8 characters. Tip: use three words that have nothing to do with each other.',
  sum:'First show us you are a grown-up: what is {a} × {b}?',pw:'Password',newPw:'New password',again:'Same password again',show:'Show password',save:'Save',enter:'Open',
  forgot:'Forgot your password?',back:'Back',codeTitle:'Forgot your password',codeText:'Enter the recovery code you got when you chose the password. Then you can choose a new one.',code:'Recovery code',
  lost:'Lost the recovery code too? Then you can only clear this app’s website data in the browser. Careful: the class and all progress on this device will be gone as well.',
  showTitle:'Write down this recovery code',showText:'This code lets you choose a new password if you forget the old one. You will only see it once. Do not keep it with the device.',noted:'I have written it down',
  wrong:'That is not right. Try again.',wait:'Too many wrong tries. Wait another {t}.',sumWrong:'The sum is not right.',short:'Use at least 8 characters.',weak:'This password is too easy to guess. Choose something else.',differ:'The two passwords are not the same.',noStore:'This device cannot save the password. Is the browser in private mode?',
  change:'Change password',changeHelp:'Choose a new password for this area on this device. You will also get a new recovery code.'}
};
const x=(k,v)=>(X[LN.lang]||X['nl-BE'])[k].replace(/\{(\w)\}/g,(_,n)=>v[n]);

/* ── SHA-256 ── */
const K=new Uint32Array(64),H0=new Uint32Array(8);
(function(){let n=0;for(let p=2;n<64;p++){let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0){prime=false;break}if(!prime)continue;const frac=r=>((r-Math.floor(r))*4294967296)>>>0;if(n<8)H0[n]=frac(Math.sqrt(p));K[n++]=frac(Math.cbrt(p))}})();
const w=new Uint32Array(64);
function sha256(bytes){
 const len=bytes.length,buf=new Uint8Array(((len+72)>>6)<<6),dv=new DataView(buf.buffer);
 buf.set(bytes);buf[len]=128;dv.setUint32(buf.length-8,Math.floor(len/536870912));dv.setUint32(buf.length-4,(len<<3)>>>0);
 const h=Uint32Array.from(H0),rot=(v,n)=>(v>>>n)|(v<<(32-n));
 for(let o=0;o<buf.length;o+=64){
  for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
  for(let i=16;i<64;i++){const a=w[i-15],b=w[i-2];w[i]=w[i-16]+(rot(a,7)^rot(a,18)^(a>>>3))+w[i-7]+(rot(b,17)^rot(b,19)^(b>>>10))}
  let [a,b,c,d,e,f,g,k]=h;
  for(let i=0;i<64;i++){
   const t1=(k+(rot(e,6)^rot(e,11)^rot(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((rot(a,2)^rot(a,13)^rot(a,22))+((a&b)^(a&c)^(b&c)))|0;
   k=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0;
  }
  [a,b,c,d,e,f,g,k].forEach((v,i)=>h[i]+=v);
 }
 const out=new Uint8Array(32),ov=new DataView(out.buffer);h.forEach((v,i)=>ov.setUint32(i*4,v));return out;
}
const hex=b=>Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
const utf8=s=>new TextEncoder().encode(s);
function stretch(secret,salt){
 const s=utf8(salt),p=utf8(secret.normalize('NFKC'));let h=sha256(new Uint8Array([...s,...p]));
 const block=new Uint8Array(32+s.length);block.set(s,32);
 for(let i=0;i<ROUNDS;i++){block.set(h);h=sha256(block)}
 return hex(h);
}
const random=n=>crypto.getRandomValues(new Uint8Array(n));

/* ── Bewaren (los van de klas, dus een back-up terugzetten verandert het wachtwoord niet) ── */
function read(){try{const l=JSON.parse(localStorage.getItem(KEY));return l&&l.hash&&l.salt?l:null}catch(e){return null}}
function write(l){try{localStorage.setItem(KEY,JSON.stringify(l));return true}catch(e){return false}}

/* ── Regels ── */
const COMMON=/^(wachtwoord|motdepasse|password|passwoord|welkom|welcome|bienvenue|kleuter|kleuterklas|kleuterjuf|juf|juffrouw|maitresse|teacher|lolo|nona|lolonona|lolo&nona|lolo-nona|qwerty|qwertyuiop|azerty|azertyuiop|iloveyou|admin|school)+[\d!?.*]*$/i;
function weakness(p){
 if([...p].length<MIN)return'short';
 const s=p.toLowerCase().replace(/\s+/g,'');
 if(new Set(s).size<4||COMMON.test(s))return'weak';
 const c=[...s].map(ch=>ch.charCodeAt(0));
 if([1,-1].some(step=>c.every((v,i)=>!i||v-c[i-1]===step||(v===48&&c[i-1]===57))))return'weak'; // 12345678, abcdefgh, 87654321
 if(/^\d{8}$/.test(s)&&/^(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])(19|20)\d\d$/.test(s))return'weak'; // geboortedatum
 return'';
}
const ALPHABET='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // zonder 0/O, 1/I/L
function newCode(){let s='';while(s.length<10)for(const b of random(16))if(b<248&&s.length<10)s+=ALPHABET[b%31];return s.slice(0,5)+'-'+s.slice(5)}
const cleanCode=s=>s.toUpperCase().replace(/[^A-Z0-9]/g,'');

/* ── Pauze na foute pogingen; blijft gelden na herladen ── */
function waitLeft(l){return l&&l.until?Math.max(0,Math.min(MAX_WAIT,l.until-Date.now())):0}
function fail(l){l.fails=(l.fails||0)+1;if(l.fails>=FREE_TRIES)l.until=Date.now()+Math.min(MAX_WAIT,FIRST_WAIT*Math.pow(2,l.fails-FREE_TRIES));write(l)}
function attempt(secret,field){
 const l=read();if(!l||waitLeft(l))return false;
 if(stretch(secret,l.salt)===l[field]){l.fails=0;l.until=0;write(l);return true}
 fail(l);return false;
}

/* ── Schermen ── */
let timer=null;
const label=(id,text,type,extra)=>`<label class="lock-label" for="${id}">${text}</label><input id="${id}" type="${type}" ${extra||''}>`;
const showBox=`<label class="lock-show"><input type="checkbox" id="lock-show"><span></span></label>`;
function screen(title,text,body,button){
 clearInterval(timer);
 $('adult-dashboard').hidden=true;$('adult-gate').hidden=false;
 $('adult-modal').querySelector('.adult-modal').classList.remove('wide');
 $('adult-gate').innerHTML=`<div class="adult-symbol">⌂</div><div class="eyebrow">${x('only')}</div><h2 id="adult-title">${title}</h2><p>${text}</p>
 <form id="lock-form" novalidate>${body}<p class="gate-error" id="gate-error" role="alert"></p><button class="primary-button" id="gate-submit" type="submit"><span>${button}</span><b>→</b></button></form>`;
 const box=$('lock-show');if(box){box.nextElementSibling.textContent=x('show');box.onchange=()=>$('lock-form').querySelectorAll('[data-pw]').forEach(i=>i.type=box.checked?'text':'password')}
 const first=$('lock-form').querySelector('input');if(first)first.focus();
}
const error=m=>{$('gate-error').textContent=m};
function onSubmit(fn){$('lock-form').onsubmit=e=>{e.preventDefault();fn()}}
function link(id,fn){const b=$(id);if(b)b.onclick=fn}
function openDashboard(){clearInterval(timer);$('adult-gate').innerHTML='';$('adult-gate').hidden=true;$('adult-dashboard').hidden=false;renderAdult()}
/* Toon de resterende wachttijd en zet de knop zolang uit. */
function countdown(){
 clearInterval(timer);
 const tick=()=>{const b=$('gate-submit'),ms=waitLeft(read());if(!b){clearInterval(timer);return}
  b.disabled=ms>0;if(ms>0){const s=Math.ceil(ms/1000);error(x('wait',{t:Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}))}else{clearInterval(timer);if(b.dataset.waited)error('')}
  if(ms>0)b.dataset.waited='1'};
 timer=setInterval(tick,500);tick();
}
function loginScreen(){
 screen(x('title'),'',label('lock-pw',x('pw'),'password','data-pw autocomplete="current-password"')+showBox,x('enter'));
 $('lock-form').insertAdjacentHTML('beforeend',`<button class="quiet-button" id="lock-forgot" type="button">${x('forgot')}</button>`);
 link('lock-forgot',codeScreen);
 onSubmit(()=>{if(attempt($('lock-pw').value,'hash')){openDashboard();return}$('lock-pw').value='';$('lock-pw').focus();error(x('wrong'));countdown()});
 countdown();
}
function codeScreen(){
 screen(x('codeTitle'),x('codeText'),label('lock-code',x('code'),'text','autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20"'),x('enter'));
 $('lock-form').insertAdjacentHTML('beforeend',`<button class="quiet-button" id="lock-back" type="button">← ${x('back')}</button><p>${x('lost')}</p>`);
 link('lock-back',loginScreen);
 onSubmit(()=>{if(attempt(cleanCode($('lock-code').value),'recovery')){setupScreen();return}error(x('wrong'));countdown()});
 countdown();
}
/* first: nog geen wachtwoord op dit toestel, dus eerst een som die kleuters niet kunnen. */
function setupScreen(first){
 const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);
 screen(x('setTitle'),x('setText'),(first?label('lock-sum',x('sum',{a,b}),'text','inputmode="numeric" autocomplete="off"'):'')
  +label('lock-new',x('newPw'),'password','data-pw autocomplete="new-password"')+`<p class="lock-rule">${x('rule')}</p>`
  +label('lock-again',x('again'),'password','data-pw autocomplete="new-password"')+showBox,x('save'));
 onSubmit(()=>{
  if(first&&$('lock-sum').value.trim()!==String(a*b)){setupScreen(true);error(x('sumWrong'));return}
  const p=$('lock-new').value,bad=weakness(p);
  if(bad){error(x(bad));$('lock-new').focus();return}
  if(p!==$('lock-again').value){error(x('differ'));$('lock-again').focus();return}
  const salt=hex(random(16)),code=newCode();
  if(!write({v:1,salt,hash:stretch(p,salt),recovery:stretch(cleanCode(code),salt),fails:0,until:0})){error(x('noStore'));return}
  screen(x('showTitle'),x('showText'),`<div class="lock-code" id="lock-code-show">${code}</div>`,x('noted'));
  onSubmit(openDashboard);
 });
}
window.openAdult=function(){$('adult-modal').hidden=false;if(read())loginScreen();else setupScreen(true)};
$('adult-open').onclick=window.openAdult;
LN.lock={
 /* Blok 'Wachtwoord wijzigen' in Leerkrachtzone > Instellingen; de zone is dan al open. */
 settingsBlock:()=>`<div class="setting-block"><b>${x('change')}</b><p>${x('changeHelp')}</p><button class="small-primary" id="set-password" type="button">${x('change')}</button></div>`,
 bindSettings:()=>link('set-password',()=>setupScreen(false)),
 _test:{sha:s=>hex(sha256(utf8(s))),weakness}
};
})();
