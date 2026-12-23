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
function route(i){return 'cours/'+i}
function resume(){return db.last||'cours/0'}
function trail(i){return '<div class="track">'+lessons.map((l,j)=>'<span class="'+(j===i?'here':get('l'+j).done?'done':'')+'"></span>').join('')+'</div>'}
function rows(){return lessons.map((l,i)=>{const s=status('l'+i);return link(route(i),`<i class="${s}">${s==='ok'?'✓':s==='bad'?'!':digits(i+1)}</i><b>${l.title}</b><span class="sub">${l.time} min</span>`,'line')}).join('')}
function home(){return `<section class="hero"><div><div class="eyebrow">Départ de zéro · sur feuille</div><h1>Maths<br><i>financières.</i></h1><p>Pars d’une question du sujet. Découvre ce que chaque mot et chaque lettre signifient, puis refais le calcul sans le modèle.</p>${actions(prime(resume(),db.last?'Reprendre ma séance':'Commencer par les bases'),db.last?link('cours/0','Revoir les bases'):link('examens','Voir les sujets'))}</div><img src="atelier.svg" alt="Carnet quadrillé, courbe du capital et calculatrice"></section>
<div class="blocks"><section class="card"><div class="between"><h2>Ton parcours</h2><span class="sub">${attempted()} / 7 tentés</span></div>${trail(-1)}${rows()}</section><div class="stack">
<section class="card highlight"><div class="eyebrow">Avant de commencer</div><h2>Une feuille et ta calculatrice</h2><p>Pour chaque exercice, écris trois lignes : les données, le calcul, puis le résultat avec son unité. Ne recopie pas seulement un chiffre.</p>${link('analyse','Voir les répétitions','back')}</section>
<section class="card dark"><div class="eyebrow">Après les sept méthodes</div><h2>Le test de 15 minutes</h2><p>Sept exercices mélangés. Le corrigé reste caché jusqu’à la fin.</p>${prime('sujet/0','Passer le test')}</section></div></div>`}
function plan(){return col(title('Objectif : 45 min de méthode + 15 min de test','Le parcours sur feuille','Lis le calcul expliqué, refais-le avec les nouvelles données, puis compare ta feuille. Un point d’exclamation signale une erreur à revoir.')+box(rows()+actions(prime('sujet/0','Test final · 15 min'),link('bilan','Voir mes erreurs')))+bridge())}
const workshops=[
 {name:'Retrouver la date moyenne',ref:'2019 · exercice 2',topic:3,
 question:'On te donne une échéance moyenne et tu dois retrouver une date manquante. Que veut dire « moyenne » ici ?',
 text:'C’est la date à laquelle on pourrait remplacer plusieurs paiements par un seul du même montant total, au même taux simple. Un gros paiement compte davantage dans la moyenne.',
 steps:[
 ['Donne à chaque euro son délai.','Une somme de 100 € est due dans 10 jours et une autre de 300 € dans 30 jours. Multiplie chaque somme par sa durée : 100 × 10 + 300 × 30 = 10 000.'],
 ['Divise par le montant total.','10 000 ÷ 400 = 25 jours. Le résultat est plus proche de 30 que de 10, car le second paiement est plus gros.'],
 ['Si on te donne la moyenne, remonte le calcul.','Total × durée moyenne, moins montant connu × durée connue. Divise ce qui reste par le montant inconnu. Ici : (400 × 25 − 100 × 10) ÷ 300 = 30 jours.']
 ],check:['Deux effets de 200 € et 600 € ont une échéance moyenne de 35 jours. Le premier est à 20 jours. Quel est le délai du second ?','jours',40,'(800 × 35 − 200 × 20) ÷ 600 = 40 jours.','Reconstitue le total pondéré : 800 € multipliés par 35 jours.']},
 {name:'Déplacer une série de paiements',ref:'Série photographiée en 2022 · exercices 4 et 7',topic:1,
 question:'Le premier paiement est à la date 3 et le dernier à la date 7. Combien de paiements y a-t-il, et à quelle date la formule donne-t-elle le total ?',
 text:'Note les dates : 3, 4, 5, 6, 7. Il y a cinq paiements, car les deux extrémités comptent. La valeur actuelle de cette série se place à la date 2, une période avant le premier.',
 steps:[
 ['Compte les paiements.','Dernière date − première date + 1. Ici, 7 − 3 + 1 = 5. Pour 100 € par an à 5 %, la valeur à la date 2 est 100 × (1 − 1,05^(−5)) ÷ 0,05. Pour revenir à 0, divise encore par 1,05².'],
 ['Si les dépôts commencent maintenant, commence à zéro.','Six dépôts en début d’année sont aux dates 0, 1, 2, 3, 4 et 5. Le capital au dernier dépôt est à la date 5, pas 6.'],
 ['Si des retraits suivent, relie les deux séries.','Trois ans après le dernier dépôt, le premier retrait est à la date 8. La valeur des retraits se calcule en 7. Fais avancer le capital de 5 à 7, soit deux ans. Pour cinq retraits à 5 %, multiplie ce capital par 0,05 puis divise par (1 − 1,05^(−5)).']
 ],check:['Dernier dépôt en année 4. Premier retrait en année 9. De combien d’années faut-il avancer le capital pour se placer une période avant ce retrait ?','ans',4,'Une période avant 9, c’est 8. On avance de 8 − 4 = 4 ans.','Ne va pas jusqu’au premier retrait. Arrête-toi une période avant.']},
 {name:'Distinguer les dates qui changent tout',ref:'2019 · exercices 4 à 6',topic:4,
 question:'Comment comparer deux placements commencés à des dates différentes ou une série qui commence aujourd’hui ?',
 text:'Dessine les dates. Une somme versée maintenant n’a pas besoin d’être ramenée à aujourd’hui. Une somme versée trois ans plus tard aura trois ans de moins pour grandir.',
 steps:[
 ['Deux placements, même date finale.','1 000 € placés aujourd’hui à 5 % deviennent 1 000 × 1,05³ après trois ans. Pour obtenir à la fin deux fois le capital du premier, la deuxième personne doit donc placer à cette date 2 × 1 000 × 1,05³. Après cette date, les deux sommes grandissent de la même façon.'],
 ['Premier versement aujourd’hui.','Pour trois versements de 100 €, aux dates 0, 1 et 2, garde les premiers 100 € tels quels. Puis ajoute 100 ÷ 1,05 et 100 ÷ 1,05². Pour 25 paiements, sépare le premier des 24 suivants.'],
 ['Tu dois payer ou recevoir ?','Le débiteur est celui qui paie. Il choisit la plus petite valeur aujourd’hui. Celui qui reçoit choisit la plus grande. Écris le choix, pas seulement les montants.']
 ],check:['Tu reçois 110 € aujourd’hui et 110 € dans un an. À 10 %, combien vaut l’ensemble aujourd’hui ?','€',210,'110 + 110 ÷ 1,10 = 210 €.','Ne divise pas le premier paiement : il arrive aujourd’hui.']},
 {name:'Finir le tableau d’un emprunt',ref:'2019 · exercice 7 et prêt de deux millions',topic:6,
 question:'Que faire si on ne connaît qu’une ligne du tableau, ou si on te demande la dette au début de la huitième année ?',
 text:'L’annuité est le total payé. La part de capital remboursé s’appelle l’amortissement. La somme qu’il reste à rembourser est le capital restant dû.',
 steps:[
 ['Repars d’une ligne connue.','Si une ligne indique 150 € d’intérêts et 850 € amortis, le paiement constant vaut 1 000 €. Pour retrouver le taux avec deux amortissements, divise le plus tardif par le plus ancien puis élève à la puissance 1 divisée par l’écart de rangs. Retire 1.'],
 ['Calcule ce qui reste au début d’une année.','Au début de la huitième année sur quinze, tu as payé sept fois. Il te reste huit versements. Leur valeur à cette date est la dette : annuité × (1 − (1 + taux)^(−8)) ÷ taux. Calcule les intérêts sur cette dette, puis retire-les de l’annuité pour avoir l’amortissement de l’année 8.'],
 ['Contrôle la dernière ligne.','Au dernier paiement, tu rembourses tout le capital restant plus ses intérêts. Si tu paies 1 050 € à 5 %, le dernier capital vaut 1 050 ÷ 1,05 = 1 000 €. Les intérêts valent 50 €. La dette finit à zéro.']
 ],check:['Un prêt dure 12 ans. Au début de la cinquième année, combien de versements annuels de fin d’année reste-t-il ?','versements',8,'Quatre paiements ont déjà eu lieu. Il en reste 12 − 4 = 8.','La cinquième année vient de commencer. As-tu déjà payé la cinquième annuité ?']}
];
function drill(q,code){
 return '<form class="practice" id="mini" data-code="'+code+'"><div class="eyebrow">Sur ta feuille · calcul rapide</div><h2>À toi de jouer</h2><p>'+q[0]+'</p><label>Ton résultat<span class="field"><input id="miniValue" autocomplete="off" inputmode="decimal" placeholder="Réponse" required><span>'+q[1]+'</span></span></label><div class="actions"><button class="btn" type="submit">Vérifier mon calcul</button>'+btn('miniSolution','Je bloque')+'</div><div id="feedback" role="status"></div></form>'
}
function markMini(show){
 const form=$('#mini'),item=page==='atelier'?workshops[n]:lessons[n],q=item.check;
 const x=value($('#miniValue').value),ok=x!==null&&Math.abs(x-q[2])<.0001;
 const reason=ok||show?q[3]:q[4];
 $('#feedback').innerHTML='<div class="answer '+(ok?'':'bad')+'"><strong>'+(ok?'Exact !':show?'Le calcul, ligne par ligne':x===null?'Écris seulement un nombre.':'Pas encore. Essaie à nouveau.')+'</strong>'+reason+'</div>';
 if(!ok&&!show){$('#miniValue').select()}
}
function stepsHTML(pairs){return '<ol class="walk">'+pairs.map(([k,v])=>'<li><b>'+k+'</b><p>'+v+'</p></li>').join('')+'</ol>'}
function lesson(i){
 const l=lessons[i],done=get('l'+i).done;
 return col('<div>'+link('parcours','Tout le parcours','back')+trail(i)+'</div>'+
 title('Étape '+(i+1)+' sur 7 · '+l.time+' min indicatives',l.title,l.lead)+
 box('<div class="eyebrow">Une question comme à l’examen</div><p class="prompt">'+l.ask+'</p><h2>Ce que ça veut dire</h2><dl class="terms">'+l.notions.map(([sym,word,text])=>'<div><dt>'+sym+'</dt><dd><b>'+word+'</b><p>'+text+'</p></dd></div>').join('')+'</dl>'+table(l.visual))+
 box('<h2>Comment raisonner</h2>'+stepsHTML(l.steps)+'<h3>La formule à écrire</h3><div class="formula">'+l.formula+'</div>')+
 box('<h2>Sur la calculatrice</h2>'+l.demo.map(([a,b,c])=>'<div class="calc"><b>'+a+'</b><div class="keys">'+b+'</div><p>'+c+'</p></div>').join('')+'<div class="source">'+l.src+'</div>')+
 box(drill(l.check,'l'+i))+
 box('<h3>Maintenant, sans le modèle</h3><p>'+l.key+'</p><p>Tourne ta feuille. Écris ce qu’on te donne, ce que tu cherches et ton calcul avec l’unité. L’exercice suivant change les chiffres.</p>'+actions(done?btn('again:l'+i,'Refaire l’exercice','btn main'):prime('feuille/'+i,'Faire l’exercice sur feuille'),done?link('corrige/l'+i,'Revoir ma correction'):link('parcours','Parcours'))))
}
function workshop(i){const w=workshops[i];return col(title('Variantes des sujets · '+(i+1)+' sur 4',w.name,w.question)+box('<p>'+w.text+'</p>'+stepsHTML(w.steps)+'<div class="source">'+w.ref+'</div>')+box(drill(w.check,'w'+i))+box(actions(i===3?prime('sujet/5','Essayer le sujet blanc inédit'):prime('atelier/'+(i+1),'Continuer · '+workshops[i+1].name),link('cours/'+w.topic,'Revoir les bases'),link('examens','Tous les sujets'))))}
function bridge(){return box('<div class="eyebrow">Après le test · pour les sujets longs</div><h2>Quatre variantes à savoir traiter</h2><p>Les exercices plus longs combinent les mêmes calculs. Entraîne-toi sur ces quatre différences avant le sujet inédit.</p>'+workshops.map((w,i)=>link('atelier/'+i,'<b>'+w.name+'</b><span class="sub">Pratiquer</span>','line')).join('')+actions(prime('atelier/0','Commencer les variantes'),link('sujet/5','Sujet blanc inédit')))}


function selection(){return col(title('Entraînement sans aide','Les sujets','Chaque sujet contient sept exercices. Le chrono est facultatif. Les durées sont des repères de travail, pas des durées officielles pour toutes les séries.')+exams.map((e,i)=>box(`<div class="eyebrow">${i===0?'Test express':i===5?'Simulation':'Sujet '+i} · ${e.min} min</div><h2>${e.name}</h2><p>${e.desc}</p>`+actions(prime('sujet/'+i,get('e'+i).done?'Relire ma correction':get('e'+i).values?'Reprendre':'Faire sur papier'),...(get('e'+i).done?[btn('again:e'+i,'Refaire')]:[])))).join('')+box('<h2>Changement de sujet</h2><p>Pour éviter de choisir le sujet que tu connais le mieux, tire une série parmi les cinq séries longues.</p>'+btn('random','Tirer un sujet au hasard','btn main'))+bridge())}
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
 return `<div class="answer ${ok?'':'bad'}"><small>${ok?'✓ Juste':x?'À corriger · ta réponse : '+esc(x):'Non répondu'}</small><strong>${a.label} : ${f(a.value,a.tol?2:0)} ${a.unit}</strong><p>${a.why}</p></div>`}).join('')+(q.table?table(q.table):'')+'<p><b>À vérifier sur ta copie.</b> '+q.tip+'</p>'+(exam?link(q===ancien[1]?'atelier/0':q===relais||q===maison?'atelier/1':q===ancien[3]||q===ancien[4]||q===ancien[5]?'atelier/2':q===grand||q===ancien[6]?'atelier/3':'cours/'+q.topic,'Revoir cette méthode','back'):''))).join('')+
 box('<h2>'+(exam?'Et maintenant ?':'Avant de continuer')+'</h2><p>'+(exam?'Refais en priorité ce que tu as raté, sans relire la solution.':'Cache le calcul. Dis à voix haute comment tu reconnaîtras cette question demain. '+l.key)+'</p>'+actions(exam?prime('bilan','Mes points à revoir'):n===6?prime('sujet/0','Passer le test de 15 min'):prime('cours/'+(n+1),'Continuer · '+lessons[n+1].title),btn('again:'+id,'Refaire sans aide'),link(exam?'examens':'cours/'+n,exam?'Tous les sujets':'Relire la méthode')))+(exam&&n===0?bridge():''))}
function summary(){
 const weak=new Set(),completed=Object.keys(db).filter(k=>/^[el]\d$/.test(k)&&db[k].done);
 const last={};completed.sort((a,b)=>get(a).date-get(b).date).forEach(k=>{const byTopic={};listFor(k).forEach((q,i)=>{byTopic[q.topic]=(byTopic[q.topic]??true)&&q.answers.every((a,j)=>pass(answerAt(k,i,j),a))});Object.assign(last,byTopic)});
 Object.keys(last).forEach(k=>{if(!last[k])weak.add(+k)});
 return col(title('Profil · '+profil.value,'Ton bilan',attempted()+' méthodes tentées sur 7. Pour chaque méthode, ton dernier essai corrigé remplace le précédent.')+
 box('<h2>'+(weak.size?'À refaire sans aide':'Pas d’erreur en attente')+'</h2>'+(weak.size?[...weak].map(i=>link('cours/'+i,'<b>'+lessons[i].title+'</b><span class="sub">Revoir</span>','line')).join(''):'<p>Pour vérifier ce que tu sais vraiment, prends une nouvelle feuille et essaie un sujet sans ouvrir les formules.</p>')+actions(prime(weak.size?'cours/'+[...weak][0]:resume(),weak.size?'Revoir la première difficulté':'Reprendre'),link('examens','Choisir un sujet')))+
 box('<h2>Résultats des sujets</h2>'+exams.map((e,i)=>{const k='e'+i,s=stats(k);return link('sujet/'+i,'<b>'+e.name+'</b><span class="sub">'+(get(k).done?s.correct+' / '+s.total:'À faire')+'</span>','line')}).join(''))+
 bridge()+box('<h2>Demain, avant de partir</h2><p>Sur une feuille blanche, retrouve les sept règles. Vérifie seulement ensuite les lignes qui te manquent.</p>'+lessons.map(l=>'<p><b>'+l.title+'.</b> '+l.key+'</p>').join('')))}
function analysis(){return col(title('11 photos · 11 PDF scannés','Ce qui revient','Les photos ne représentent pas onze examens. Plusieurs montrent la même page, parfois annotée ou partielle. Une seule série est explicitement intitulée « Examen 2019 corrigé ».')+
 box('<h2>Les répétitions vérifiables</h2><p><b>2019, exercice 2.</b> Le chapitre 3, exercice 10, donne deux effets de 48 800 € au total, une échéance moyenne de 45 jours et un effet de 36 600 € à 30 jours. Le coût de 488 € devient 305 € en 2019. Le taux passe de 8 à 5 %.</p><p><b>Feuilles 2 h et 3 h.</b> On retrouve les 10 000 € placés du 18 mai au 27 septembre, les trois effets de 6 600 €, les conversions, les trois dettes et les annuités. Le chapitre 3, exercice 2, utilise 8,5 % et 280,50 € au lieu de 4 % et 132 €.</p><p><b>Annuités.</b> Le bloc à 3 000 € commence la série photographiée en janvier 2022 et apparaît en cinquième position sur les feuilles 2 h et 3 h. La position change : repère la date demandée.</p><p><b>Rentes.</b> Le chapitre 6, exercice 5, compare une rente immédiate, différée de neuf ans et anticipée de six mois. La même consigne passe de 15 000 € à 6 % à 1 000 € à 4,5 % dans les photos 3, 5 et 6.</p>')+
 box('<h2>La trame à travailler</h2><p>Prépare en priorité les conversions, les annuités, l’escompte et la lecture d’un prêt. Les variantes les plus utiles sont le tableau incomplet de 2019, le prêt de deux millions et les dépôts suivis de retraits. L’ordre exact, l’année des feuilles et les points par question ne sont pas tous connus.</p>'+table([['Pages','Ce qu’on peut établir'],['10, 9, 7','Corrigé 2019'],['1, 11','Même début, photo 11 partielle'],['3, 5','Même fin, exercices 5 à 7'],['2, 4','Débuts 2 h et 3 h très proches'],['6, 8','Deux fins possibles différentes']])+'<p>Les sujets regroupent les questions lisibles. Les rapprochements entre pages sont des hypothèses. Le test de 15 minutes utilise des données inédites et ne prédit pas la note.</p>'+actions(prime('parcours','Commencer le parcours'),link('examens','Tous les sujets'))))}
function timerState(){return get(id).clock||{end:0,left:(id[0]==='e'?exams[n].min:Math.ceil(lessons[n].time*.55))*60000}}
function tick(){if(!$('#clock'))return;const c=timerState(),s=Math.max(0,Math.ceil((c.end?c.end-Date.now():c.left)/1000));$('#clock').textContent=s?digits(Math.floor(s/60))+':'+digits(s%60):'Temps écoulé';$('[data-act=timer]').textContent=!s?'Relancer':c.end?'Pause':get(id).clock?'Reprendre':'Démarrer'}
function render(){
 const [u,k='0']=location.hash.slice(1).split('/');page=u;n=Number(k);id='';qs=[];let out;
 if(u==='parcours')out=plan();else if(u==='examens')out=selection();else if(u==='analyse')out=analysis();else if(u==='bilan')out=summary();
 else if(u==='atelier'&&Number.isInteger(n)&&workshops[n]){out=workshop(n);db.last='atelier/'+n;save()}
 else if(u==='cours'&&Number.isInteger(n)&&lessons[n]){out=lesson(n);db.last='cours/'+n;save()}
 else if((u==='feuille'&&Number.isInteger(n)&&lessons[n])||(u==='sujet'&&Number.isInteger(n)&&exams[n])||(u==='corrige'&&/^(l[0-6]|e[0-5])$/.test(k))){
 id=u==='corrige'?k:(u==='feuille'?'l':'e')+n;n=+id.slice(1);qs=listFor(id);const done=get(id).done;
 out=done?correction():paper();db.last=done?'corrige/'+id:(id[0]==='e'?'sujet/':'feuille/')+n;save()
 }else out=home();
 main.innerHTML=out;document.title=(main.querySelector('h1')?.innerText||'Maths financières').replace(/\n/g,' ')+' · Atlas';
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(id[0]==='e'?'examens':id||u==='cours'||u==='atelier'?'parcours':u)));
 main.focus({preventScroll:true});window.scrollTo(0,0);tick()
}
main.addEventListener('input',e=>{const k=e.target.dataset.field;if(!k)return;const d=db[id]??={};(d.values??={})[k]=e.target.value;save()});
main.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='mini'){markMini(false);return}if(e.target.id!=='paper')return;const fields=all('[data-field]');db[id]={done:true,date:Date.now(),values:Object.fromEntries(fields.map(x=>[x.dataset.field,x.value.trim()]))};save();go('corrige/'+id)});
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t)return;const [a,b]=t.dataset.act.split(':');
 if(a==='miniSolution'){markMini(true);return}
 if(a==='reset'&&confirm('Réinitialiser uniquement le profil '+profil.value+' sur cet appareil ?')){db={};save();go('accueil')}
 if(a==='random'){const pool=[1,2,3,4,5].filter(j=>!get('e'+j).done);const i=pool.length?pool[Math.floor(Math.random()*pool.length)]:1+Math.floor(Math.random()*5);if(get('e'+i).done){if(!confirm('Recommencer « '+exams[i].name+' » et remplacer cet essai ?'))return;delete db['e'+i];save()}go('sujet/'+i)}
 if(a==='again'){if(b[0]==='e'&&!confirm('Recommencer ce sujet et remplacer ses réponses ?'))return;delete db[b];save();go((b[0]==='l'?'feuille/':'sujet/')+b.slice(1))}
 if(a==='zero'||a==='timer'){const d=db[id]??={};let c=timerState();if(a==='zero')delete d.clock;else{const now=Date.now();if(c.end>now){c.left=c.end-now;c.end=0}else{if(c.end){delete d.clock;c=timerState()}c.end=now+c.left}d.clock=c}save();tick()}
});
profil.onchange=()=>{write('mf-person',profil.value);db=load();go('accueil')};
window.addEventListener('hashchange',render);setInterval(tick,400);render();

