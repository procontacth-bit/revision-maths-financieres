'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),main=$('main'),profil=$('#profil');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function write(k,s){try{localStorage.setItem(k,s)}catch{$('#saved').textContent='Stockage indisponible : garde cette page ouverte.'}}
profil.value=['Hani','Yanis','Invité'].includes(read('mf-person'))?read('mf-person'):'Hani';
const key=()=> 'mf-atlas-v1-'+profil.value;
function load(){try{return JSON.parse(read(key()))||{}}catch{return {}}}
let db=load(),page='',id='',n=0,qs=[];
function save(){write(key(),JSON.stringify(db))}
const go=u=>location.hash==='#'+u?render():location.hash=u;
const link=(u,t,c='btn')=>`<a href="#${u}" class="${c}">${t}</a>`;
const btn=(a,t,c='btn')=>`<button type="button" class="${c}" data-act="${a}">${t}</button>`;
const prime=(u,t)=>link(u,t,'btn main'),box=s=>'<section class="card">'+s+'</section>',actions=(...a)=>'<div class="actions">'+a.join('')+'</div>';
const title=(k,h,d='')=>`<div><div class="eyebrow">${k}</div><h1>${h}</h1>${d?'<p>'+d+'</p>':''}</div>`;
const col=s=>'<div class="reading stack">'+s+'</div>',digits=i=>String(i).padStart(2,'0');
const get=k=>db[k]||{},listFor=k=>k[0]==='l'?[lessons[+k.slice(1)].q]:exams[+k.slice(1)].qs;
const value=x=>{const s=String(x??'').trim().replace(/[\s€%]/g,'').replace(',','.');return /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)?Number(s):null};
const pass=(x,a)=>value(x)!==null&&Math.abs(value(x)-a.value)<=a.tol+1e-8;
const answerAt=(k,i,j)=>get(k).values?.[i+'-'+j];
function stats(k){let correct=0,total=0;listFor(k).forEach((q,i)=>q.answers.forEach((a,j)=>{total++;if(pass(answerAt(k,i,j),a))correct++}));return {correct,total,perfect:correct===total}}
function status(k){return !get(k).done?'':stats(k).perfect?'ok':'bad'}
const attempted=()=>lessons.filter((l,i)=>get('l'+i).done).length;
function route(i){return get('l'+i).done?'corrige/l'+i:'cours/'+i}
function resume(){return db.last||'cours/0'}
function trail(i){return '<div class="track">'+lessons.map((l,j)=>'<span class="'+(j===i?'here':get('l'+j).done?'done':'')+'"></span>').join('')+'</div>'}
function rows(){return lessons.map((l,i)=>{const s=status('l'+i);return link(route(i),`<i class="${s}">${s==='ok'?'✓':s==='bad'?'!':digits(i+1)}</i><b>${l.title}</b><span class="sub">${l.time} min</span>`,'line')}).join('')}
function home(){return `<section class="hero"><div><div class="eyebrow">Révision sur feuille · 60 min</div><h1>Maths<br><i>financières.</i></h1><p>Apprends à reconnaître les sept types de calculs des annales. Puis teste-toi sans modèle, avec de nouveaux chiffres.</p>${actions(prime(resume(),db.last?'Reprendre ma séance':'Commencer · 5 min'),link('examens','Voir les sujets'))}</div><img src="atelier.svg" alt="Carnet quadrillé, courbe du capital et calculatrice"></section>
<div class="blocks"><section class="card"><div class="between"><h2>Ton parcours</h2><span class="sub">${attempted()} / 7 tentés</span></div>${trail(-1)}${rows()}</section><div class="stack">
<section class="card highlight"><div class="eyebrow">Avant de commencer</div><h2>Une feuille et ta calculatrice</h2><p>Pour chaque exercice, écris trois lignes : les données, le calcul, puis le résultat avec son unité. Ne recopie pas seulement un chiffre.</p>${link('analyse','Voir les répétitions','back')}</section>
<section class="card dark"><div class="eyebrow">Après 45 min de pratique</div><h2>Le test de 15 minutes</h2><p>Sept exercices mélangés. Le corrigé reste caché jusqu’à la fin.</p>${prime('sujet/0','Passer le test')}</section></div></div>`}
function plan(){return col(title('45 min de méthode + 15 min de test','Le parcours sur feuille','Lis le calcul expliqué, refais-le avec les nouvelles données, puis compare ta feuille. Un point d’exclamation signale une erreur à revoir.')+box(rows()+actions(prime('sujet/0','Test final · 15 min'),link('bilan','Voir mes erreurs'))))}
function lesson(i){const l=lessons[i];return col('<div>'+link('parcours','Tous les exercices','back')+trail(i)+'</div>'+title('Méthode '+(i+1)+' / 7 · '+l.time+' min avec exercice',l.title,l.lead)+box('<h2>Ce que tu écris</h2><ol>'+l.steps.map(t=>'<li>'+t+'</li>').join('')+'</ol><div class="formula">'+l.formula+'</div><h3>Exemple résolu</h3><p>'+l.example+'</p><div class="note"><b>Sur ta feuille</b>'+l.pen+'</div><div class="source">'+l.src+'</div>'+actions(prime('feuille/'+i,'Je passe à l’exercice'),link('parcours','Parcours'))))}
function selection(){return col(title('Entraînement sans aide','Les sujets','Chaque sujet contient sept exercices. Le chrono est facultatif. Les durées sont des repères de travail, pas des durées officielles pour toutes les séries.')+exams.map((e,i)=>box(`<div class="eyebrow">${i===0?'Test express':i===5?'Simulation':'Sujet '+i} · ${e.min} min</div><h2>${e.name}</h2><p>${e.desc}</p>`+actions(prime('sujet/'+i,get('e'+i).done?'Relire ma correction':get('e'+i).values?'Reprendre':'Faire sur papier'),...(get('e'+i).done?[btn('again:e'+i,'Refaire')]:[])))).join('')+box('<h2>Changement de sujet</h2><p>Pour éviter de choisir le sujet que tu connais le mieux, tire une série parmi les cinq séries longues.</p>'+btn('random','Tirer un sujet au hasard','btn main')))}
function fields(q,i){return '<div class="fields">'+q.answers.map((a,j)=>`<label>${a.label}<span class="field"><input type="text" autocomplete="off" inputmode="decimal" data-field="${i}-${j}" value="${esc(answerAt(id,i,j))}" placeholder="Ta réponse"><span>${a.unit}</span></span></label>`).join('')+'</div>'}
function paper(){const exam=id[0]==='e',e=exams[n],l=lessons[n];
 return col(title(exam?'Sujet sans modèle · 7 exercices':'Sur ta feuille · '+(n+1)+' / 7',exam?e.name:qs[0].name,'Écris tes calculs sur papier, puis reporte tes résultats. Garde les décimales jusqu’à la fin. Arrondis les euros et les pourcentages à deux décimales. Pour 4 %, saisis 4.')+
 `<div class="bar"><time id="clock"></time><label>Temps conseillé</label>${btn('timer','Démarrer','push')}${btn('zero','Remise à zéro','')}</div>`+
 '<form id="paper" class="stack">'+qs.map((q,i)=>box((exam?'<div class="eyebrow">Exercice '+(i+1)+'</div><h2>'+q.name+'</h2>':'<div class="eyebrow">'+q.src+'</div>')+'<p>'+q.ask+'</p>'+fields(q,i))).join('')+
 box('<h3>Ta feuille est prête ?</h3><p class="sub">Tu peux laisser un blanc si tu bloques. La correction expliquera aussi les réponses manquantes.</p><div class="actions"><button class="btn main" type="submit">'+(exam?'Corriger tout le sujet':'Comparer avec ma feuille')+'</button>'+link(exam?'examens':'cours/'+n,exam?'Revenir aux sujets':'Revoir la méthode')+'</div>')+'</form>')}
function table(rows){return '<div class="scroll"><table>'+rows.map((r,i)=>'<tr>'+r.map(x=>i?'<td>'+x+'</td>':'<th>'+x+'</th>').join('')+'</tr>').join('')+'</table></div>'}
function correction(){const exam=id[0]==='e',s=stats(id),l=lessons[n],rate=20*s.correct/s.total;
 const head=`<section class="card dark"><div class="eyebrow">Correction · ${exam?exams[n].name:l.title}</div><h1>${s.correct} / ${s.total} résultats justes</h1><p>${exam?'Indice d’entraînement : '+f(rate,1)+'/20, à poids égal par réponse. Ce n’est pas un barème du professeur.':'Compare aussi les calculs, pas seulement les réponses.'}</p></section>`;
 return col(head+qs.map((q,i)=>box('<div class="source">'+q.src+'</div><h2>'+q.name+'</h2><p>'+q.ask+'</p>'+q.answers.map((a,j)=>{
 const x=answerAt(id,i,j),ok=pass(x,a);
 return `<div class="answer ${ok?'':'bad'}"><small>${ok?'✓ Juste':x?'À corriger · ta réponse : '+esc(x):'Non répondu'}</small><strong>${a.label} : ${f(a.value,a.tol?2:0)} ${a.unit}</strong><p>${a.why}</p></div>`}).join('')+(q.table?table(q.table):'')+'<p><b>À vérifier sur ta copie.</b> '+q.tip+'</p>'+(exam?link('cours/'+q.topic,'Revoir cette méthode','back'):''))).join('')+
 box('<h2>'+(exam?'Et maintenant ?':'Avant de continuer')+'</h2><p>'+(exam?'Refais en priorité ce que tu as raté, sans relire la solution.':'Cache le calcul. Dis à voix haute comment tu reconnaîtras cette question demain. '+l.key)+'</p>'+actions(exam?prime('bilan','Mes points à revoir'):n===6?prime('sujet/0','Passer le test de 15 min'):prime('cours/'+(n+1),'Continuer · '+lessons[n+1].title),btn('again:'+id,'Refaire sans aide'),link(exam?'examens':'parcours',exam?'Tous les sujets':'Parcours'))))}
function summary(){
 const weak=new Set(),completed=Object.keys(db).filter(k=>/^[el]\d$/.test(k)&&db[k].done);
 const last={};completed.sort((a,b)=>get(a).date-get(b).date).forEach(k=>{const byTopic={};listFor(k).forEach((q,i)=>{byTopic[q.topic]=(byTopic[q.topic]??true)&&q.answers.every((a,j)=>pass(answerAt(k,i,j),a))});Object.assign(last,byTopic)});
 Object.keys(last).forEach(k=>{if(!last[k])weak.add(+k)});
 return col(title('Profil · '+profil.value,'Ton bilan',attempted()+' méthodes tentées sur 7. Pour chaque méthode, ton dernier essai corrigé remplace le précédent.')+
 box('<h2>'+(weak.size?'À refaire sans aide':'Pas d’erreur en attente')+'</h2>'+(weak.size?[...weak].map(i=>link('cours/'+i,'<b>'+lessons[i].title+'</b><span class="sub">Revoir</span>','line')).join(''):'<p>Pour vérifier ce que tu sais vraiment, prends une nouvelle feuille et essaie un sujet sans ouvrir les formules.</p>')+actions(prime(weak.size?'cours/'+[...weak][0]:resume(),weak.size?'Revoir la première difficulté':'Reprendre'),link('examens','Choisir un sujet')))+
 box('<h2>Résultats des sujets</h2>'+exams.map((e,i)=>{const k='e'+i,s=stats(k);return link('sujet/'+i,'<b>'+e.name+'</b><span class="sub">'+(get(k).done?s.correct+' / '+s.total:'À faire')+'</span>','line')}).join(''))+
 box('<h2>Demain, avant de partir</h2><p>Sur une feuille blanche, retrouve les sept règles. Vérifie seulement ensuite les lignes qui te manquent.</p>'+lessons.map(l=>'<p><b>'+l.title+'.</b> '+l.key+'</p>').join('')))}
function analysis(){return col(title('11 photos · 11 PDF scannés','Ce qui revient','Les photos ne représentent pas onze examens. Plusieurs montrent la même page, parfois annotée ou partielle. Une seule série est explicitement intitulée « Examen 2019 corrigé ».')+
 box('<h2>Les répétitions vérifiables</h2><p><b>2019, exercice 2.</b> Le chapitre 3, exercice 10, donne deux effets de 48 800 € au total, une échéance moyenne de 45 jours et un effet de 36 600 € à 30 jours. Le coût de 488 € devient 305 € en 2019. Le taux passe de 8 à 5 %.</p><p><b>Feuilles 2 h et 3 h.</b> On retrouve les 10 000 € placés du 18 mai au 27 septembre, les trois effets de 6 600 €, les conversions, les trois dettes et les annuités. Le chapitre 3, exercice 2, utilise 8,5 % et 280,50 € au lieu de 4 % et 132 €.</p><p><b>Annuités.</b> Le bloc à 3 000 € commence la série photographiée en janvier 2022 et apparaît en cinquième position sur les feuilles 2 h et 3 h. La position change : repère la date demandée.</p><p><b>Rentes.</b> Le chapitre 6, exercice 5, compare une rente immédiate, différée de neuf ans et anticipée de six mois. La même consigne passe de 15 000 € à 6 % à 1 000 € à 4,5 % dans les photos 3, 5 et 6.</p>')+
 box('<h2>La trame à travailler</h2><p>Prépare en priorité les conversions, les annuités, l’escompte et la lecture d’un prêt. Les variantes les plus utiles sont le tableau incomplet de 2019, le prêt de deux millions et les dépôts suivis de retraits. L’ordre exact, l’année des feuilles et les points par question ne sont pas tous connus.</p>'+table([['Pages','Ce qu’on peut établir'],['10, 9, 7','Corrigé 2019'],['1, 11','Même début, photo 11 partielle'],['3, 5','Même fin, exercices 5 à 7'],['2, 4','Débuts 2 h et 3 h très proches'],['6, 8','Deux fins possibles différentes']])+'<p>Les sujets regroupent les questions lisibles. Les rapprochements entre pages sont des hypothèses. Le test de 15 minutes utilise des données inédites et ne prédit pas la note.</p>'+actions(prime('parcours','Commencer le parcours'),link('examens','Tous les sujets'))))}
function timerState(){return get(id).clock||{end:0,left:(id[0]==='e'?exams[n].min:Math.ceil(lessons[n].time*.55))*60000}}
function tick(){if(!$('#clock'))return;const c=timerState(),s=Math.max(0,Math.ceil((c.end?c.end-Date.now():c.left)/1000));$('#clock').textContent=s?digits(Math.floor(s/60))+':'+digits(s%60):'Temps écoulé';$('[data-act=timer]').textContent=!s?'Relancer':c.end?'Pause':get(id).clock?'Reprendre':'Démarrer'}
function render(){
 const [u,k='0']=location.hash.slice(1).split('/');page=u;n=Number(k);id='';qs=[];let out;
 if(u==='parcours')out=plan();else if(u==='examens')out=selection();else if(u==='analyse')out=analysis();else if(u==='bilan')out=summary();
 else if(u==='cours'&&Number.isInteger(n)&&lessons[n]){out=lesson(n);db.last='cours/'+n;save()}
 else if((u==='feuille'&&Number.isInteger(n)&&lessons[n])||(u==='sujet'&&Number.isInteger(n)&&exams[n])||(u==='corrige'&&/^(l[0-6]|e[0-5])$/.test(k))){
 id=u==='corrige'?k:(u==='feuille'?'l':'e')+n;n=+id.slice(1);qs=listFor(id);const done=get(id).done;
 out=done?correction():paper();db.last=done?'corrige/'+id:(id[0]==='e'?'sujet/':'feuille/')+n;save()
 }else out=home();
 main.innerHTML=out;document.title=(main.querySelector('h1')?.innerText||'Maths financières').replace(/\n/g,' ')+' · Atlas';
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(id[0]==='e'?'examens':id||u==='cours'?'parcours':u)));
 main.focus({preventScroll:true});window.scrollTo(0,0);tick()
}
main.addEventListener('input',e=>{const k=e.target.dataset.field;if(!k)return;const d=db[id]??={};(d.values??={})[k]=e.target.value;save()});
main.addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='paper')return;const fields=all('[data-field]');db[id]={done:true,date:Date.now(),values:Object.fromEntries(fields.map(x=>[x.dataset.field,x.value.trim()]))};save();go('corrige/'+id)});
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t)return;const [a,b]=t.dataset.act.split(':');
 if(a==='reset'&&confirm('Réinitialiser uniquement le profil '+profil.value+' sur cet appareil ?')){db={};save();go('accueil')}
 if(a==='random'){const pool=[1,2,3,4,5].filter(j=>!get('e'+j).done);const i=pool.length?pool[Math.floor(Math.random()*pool.length)]:1+Math.floor(Math.random()*5);if(get('e'+i).done){if(!confirm('Recommencer « '+exams[i].name+' » et remplacer cet essai ?'))return;delete db['e'+i];save()}go('sujet/'+i)}
 if(a==='again'){if(b[0]==='e'&&!confirm('Recommencer ce sujet et remplacer ses réponses ?'))return;delete db[b];save();go((b[0]==='l'?'feuille/':'sujet/')+b.slice(1))}
 if(a==='zero'||a==='timer'){const d=db[id]??={};let c=timerState();if(a==='zero')delete d.clock;else{const now=Date.now();if(c.end>now){c.left=c.end-now;c.end=0}else{if(c.end){delete d.clock;c=timerState()}c.end=now+c.left}d.clock=c}save();tick()}
});
profil.onchange=()=>{write('mf-person',profil.value);db=load();go('accueil')};
window.addEventListener('hashchange',render);setInterval(tick,400);render();

