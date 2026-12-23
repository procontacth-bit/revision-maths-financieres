'use strict';
const lessons=[
{
 title:'Passer d’un taux annuel à un taux mensuel',time:5,src:'Intérêt composé · section F',q:taux,
 lead:'Tu places 100 € pendant un an. À 12 % par an, tu gagnes 12 €. Tu récupères donc 112 €. Si on te demande le taux par mois, tu dois changer la durée, pas la somme placée.',
 ask:'« Quel est le taux mensuel proportionnel à 12 % par an ? »',
 notions:[
 ['%','Pour cent','12 % veut dire 12 pour 100. Pour calculer, tape 12 ÷ 100 = 0,12.'],
 ['i','Le taux de départ','C’est le petit i. Ici, i vaut 0,12. Il ne désigne ni les 12 € gagnés ni les 112 € récupérés.'],
 ['k','La durée voulue divisée par la durée de départ','C’est le petit k. On veut un mois à partir d’un an. Un an dure douze mois, donc k = 1 ÷ 12. Ce n’est pas un taux.']
 ],
 visual:[['Durée','En mois'],['Mois','1'],['Trimestre','3'],['Semestre','6'],['Année','12']],
 steps:[
 ['Écris la durée que tu veux en premier.','Pour passer d’un an à un mois, écris 1 ÷ 12. Dans l’autre sens, d’un mois à un semestre, écris 6 ÷ 1. Utilise toujours la même unité en haut et en bas.'],
 ['Lis le mot qui décide du calcul.','« Proportionnel » : partage le taux en parts égales. « Équivalent » : les intérêts gagnés chaque mois rapportent aussi des intérêts. On cherche alors le taux mensuel qui fait arriver exactement à 112 € après douze mois.'],
 ['Apprends la touche puissance.','Le signe ^ se lit « puissance ». Sur certaines calculatrices, la touche s’appelle xʸ. Par exemple, 1,12^2 signifie 1,12 × 1,12. La puissance 1/12 fait le chemin inverse sur douze mois : elle retrouve le facteur d’un seul mois.']
 ],
 formula:'Proportionnel : i × k\nÉquivalent : (1 + i)^k − 1',
 demo:[
 ['Proportionnel','0,12 × (1 ÷ 12) = 0,01','Repasse en pourcentage : 0,01 × 100 = 1 % par mois.'],
 ['Si le sujet dit « équivalent »','(1 + 0,12) ^ (1 ÷ 12) − 1','Le 1 représente le capital de départ. On le retire à la fin pour garder le gain. Tu lis 0,009488… Multiplie par 100 : 0,95 % par mois, au centième.'],
 ['Si tu dois donner des euros','500 × 0,01 = 5 €','Avec 500 € placés à 1 % par mois, le gain d’un mois vaut 5 €. Si tu connais le gain et le capital, 5 ÷ 500 te redonne le taux : 0,01. Regarde si la question demande un taux ou un gain.']
 ],
 key:'Pour un taux proportionnel, multiplie par le rapport des durées. Pour un taux équivalent, utilise la puissance.',
 check:['Un trimestre dure 3 mois. À partir de 8 % par an, quel est le taux trimestriel proportionnel ?','%',2,'Un trimestre est un quart d’année. Écris 0,08 × (3 ÷ 12) = 0,02, donc 2 %.','Écris d’abord « 3 mois sur 12 ». Le mot proportionnel indique une simple multiplication.']
},
{
 title:'Additionner plusieurs versements',time:9,src:'Annuités · pp. 94–99 et corrigés du chapitre 5',q:ann,
 lead:'Tu déposes 100 € à la fin de chaque année pendant deux ans. Le compte rapporte 5 % par an. Le premier dépôt travaille pendant un an. Le deuxième vient juste d’arriver. Combien as-tu à cet instant ?',
 ask:'« Calculez la valeur acquise de deux annuités constantes de 100 € à 5 %. »',
 notions:[
 ['a','Un seul versement','Une annuité est un paiement annuel. « Constantes » signifie que tu verses le même montant à chaque fois. Ici, le petit a vaut 100 €.'],
 ['n','Le nombre de versements','Tu verses deux fois, donc n vaut 2. Si tu laisses ensuite l’argent deux ans sans payer, n reste égal à 2.'],
 ['i','Le taux par période','Les paiements sont annuels : prends le taux annuel. Pour 5 %, écris 0,05. Le nombre 1,05 représente le capital avec son gain après un an.']
 ],
 visual:[['Date','Opération','Au dernier dépôt'],['0 · origine','Pas de dépôt','—'],['1 · fin de l’an 1','100 €','100 × 1,05 = 105 €'],['2 · fin de l’an 2','100 €','100 € sans intérêt']],
 steps:[
 ['Place les deux dates importantes.','L’origine est une période avant le premier paiement. Ici, c’est la date 0. À la date 2, tu as 105 € + 100 € = 205 €. C’est la valeur acquise, le total au dernier paiement.'],
 ['Comprends la valeur actuelle.','C’est la somme qu’il faudrait aujourd’hui pour remplacer les deux paiements futurs. Pour revenir d’un an, divise par 1,05. Pour deux ans, divise par 1,05². Le signe ² veut dire « puissance 2 ».'],
 ['Utilise les raccourcis si les versements sont nombreux.','Les crochets regroupent le calcul comme des parenthèses. Une puissance négative signifie qu’on divise : 1,05^(−2) = 1 ÷ (1,05^2). Si la calculatrice refuse le signe négatif, utilise cette deuxième écriture.']
 ],
 formula:'Au dernier versement : a × [(1 + i)^n − 1] ÷ i\nÀ l’origine : a × [1 − (1 + i)^(−n)] ÷ i',
 demo:[
 ['Au dernier versement','100 × (1,05^2 − 1) ÷ 0,05 = 205 €','Tu retrouves les 105 € et 100 € du tableau.'],
 ['À l’origine','100 × (1 − 1 ÷ 1,05^2) ÷ 0,05 ≈ 185,94 €','Cette somme est inférieure à 200 € : l’argent placé aujourd’hui aura le temps de rapporter.'],
 ['Si on cherche un versement','205 × 0,05 ÷ (1,05^2 − 1) = 100 €','On connaît le total final, donc on fait l’opération inverse. Si le total est donné à l’origine, remplace le dénominateur par 1 − 1,05^(−2).'],
 ['Si la date change','205 × 1,05^3 ≈ 237,31 €','Trois ans après le dernier versement : avance en multipliant. Cinq ans avant l’origine : pars de la valeur à l’origine et divise par 1,05^5. Ne change pas le nombre de paiements.']
 ],
 key:'Entoure la date demandée : dernier versement ou origine. Déplace ensuite la somme si la date change.',
 check:['Tu verses 200 € à la fin de chacune des deux années à 10 %. Quel total obtiens-tu juste après le deuxième dépôt ?','€',420,'Le premier dépôt devient 200 × 1,10 = 220 €. Ajoute les 200 € qui viennent d’arriver : 420 €.','Seul le premier dépôt a eu le temps de rapporter des intérêts.']
},
{
 title:'Trouver un taux à partir d’un gain',time:5,src:'Intérêt simple · chapitre 1, exercices 1 à 3',q:simple,
 lead:'Tu places 5 000 € et tu récupères 5 050 €. Tu n’as pas gagné 5 050 € : tu as récupéré ton argent, plus 50 €. Le taux demandé doit expliquer ces 50 €.',
 ask:'« Un placement de 5 000 € a produit 50 € en 60 jours à intérêt simple. Quel est le taux annuel ? »',
 notions:[
 ['C','Le capital','La somme de départ : 5 000 €. Certains corrigés la notent K, avec une majuscule. Le petit k de la première étape comparait deux durées. Si on te donne le montant final et le gain, soustrais le gain.'],
 ['I','Les intérêts, en euros','Le grand I est le gain : 5 050 − 5 000 = 50 €.'],
 ['i','Le taux annuel','Le petit i est une proportion. À 6 % par an, il vaut 0,06. Ce n’est pas le grand I en euros.']
 ],
 visual:[['Ce que tu lis','Ce que tu notes'],['Somme placée','C = 5 000 €'],['Gain','I = 50 €'],['Temps écoulé','60 jours sur 360']],
 steps:[
 ['Compte les jours sans compter le départ.','Du 10 au 12 mai, il y a deux jours : le 11 et le 12. Si tu changes de mois, compte les jours restants du premier mois, les mois entiers, puis les jours du dernier mois.'],
 ['Convertis la durée en fraction d’année.','Ici, le cours utilise une année commerciale de 360 jours. Garde les vrais jours du calendrier : 60 jours représentent 60 ÷ 360, soit un sixième d’année. Pour des mois entiers, divise par 12.'],
 ['Repère ce qui manque.','À intérêt simple, seul le capital de départ rapporte. Pour trouver le gain, multiplie. Pour trouver le taux, annule les multiplications en divisant.']
 ],
 formula:'Gain : I = C × i × jours ÷ 360\nTaux : i = I × 360 ÷ (C × jours)',
 demo:[
 ['Retrouve le taux','50 × 360 ÷ (5 000 × 60) = 0,06','Écris 0,06 × 100 = 6 % par an. Les parenthèses évitent de multiplier par 60 après la division.'],
 ['Vérifie dans l’autre sens','5 000 × 0,06 × 60 ÷ 360 = 50 €','Tu retrouves le gain de départ.'],
 ['Variante 2019 : intérêts précomptés','1 000 − 100 = 900 € réellement placés','« Précomptés » signifie reçus dès le départ. Si tu reçois 100 € immédiatement pour un placement de 1 000 € sur deux ans, le taux annuel simple réel est 100 ÷ (900 × 2) = 5,56 %.']
 ],
 key:'Distingue toujours les euros du gain et le pourcentage du taux. Pour les jours, exclus le départ et inclus l’arrivée.',
 check:['Tu places 3 000 € à 4 % par an pendant 90 jours sur une base de 360. Combien gagnes-tu ?','€',30,'3 000 × 0,04 = 120 € sur un an. En 90 jours, soit un quart de l’année commerciale, le gain est de 30 €.','Calcule le gain d’un an, puis ne garde que 90 jours sur 360.']
},
{
 title:'Calculer ce que la banque retient',time:7,src:'Escompte · chapitre 3, exercices 2, 10 et 13',q:effets,
 lead:'Un client doit te payer 3 600 € dans 30 jours. Tu veux l’argent aujourd’hui. Une banque accepte de te l’avancer, mais elle garde une partie de la somme. Ton travail : trouver ce qu’elle garde, ou retrouver une date à partir de ce qu’elle a gardé.',
 ask:'« Deux effets de 3 600 € chacun sont remis à l’escompte à 5 %. Le premier est à 30 jours. Le total des escomptes est de 45 €. Trouvez la durée du second. »',
 notions:[
 ['Effet','Le document qui promet le paiement','Le montant inscrit dessus est le nominal. L’échéance est la date du paiement prévu. La remise est le jour où la banque avance l’argent.'],
 ['E','L’escompte en euros','C’est la somme retenue parce que la banque paie en avance. Plus elle attend, plus cette retenue augmente.'],
 ['i','Le taux annuel d’escompte','Ici 5 %, donc 0,05. La durée est le nombre de jours entre remise et échéance.'],
 ['Agio','Toutes les retenues','Ajoute à l’escompte les frais de la banque, appelés commissions. Le net reçu est le nominal moins l’agio.']
 ],
 visual:[['Effet','Durée','Retenue'],['Premier','30 jours','À calculer'],['Deuxième','À trouver','Ce qui reste'],['Ensemble','—','45 €']],
 steps:[
 ['Calcule ce que tu peux déjà trouver.','Le premier effet a un montant, un taux et une durée. Calcule sa retenue comme un intérêt simple.'],
 ['Retire du total ce que tu connais.','Pour trois effets, retire les deux premières retenues. Le reste est la retenue du troisième.'],
 ['Reviens au calendrier.','Trouve la durée à partir de la retenue restante. Si on te demande une date, ajoute cette durée à la date de remise, sans compter le jour de remise.']
 ],
 formula:'E = nominal × i × jours ÷ 360\nJours = E × 360 ÷ (nominal × i)',
 demo:[
 ['Premier effet','3 600 × 0,05 × 30 ÷ 360 = 15 €','Il reste 45 − 15 = 30 € pour le second.'],
 ['Deuxième effet','30 × 360 ÷ (3 600 × 0,05) = 60 jours','Avec le même montant et le même taux, une retenue deux fois plus élevée correspond au double de jours.'],
 ['Si des commissions apparaissent','Frais fixes de 0,1 % : 3 600 × 0,001 = 3,60 €','« Indépendante du temps » : ne multiplie pas par les jours. Une commission proportionnelle au temps se calcule comme un escompte. Pour le taux réel, calcule agio × 360 ÷ (nominal × jours), puis multiplie par 100 pour obtenir un pourcentage.']
 ],
 key:'Fais une ligne par effet : montant, jours, retenue. La somme des retenues doit redonner le total.',
 check:['Deux effets ont coûté 65 € au total. Le premier a coûté 25 €. Le second vaut 6 000 € au taux de 4 %. Combien de jours la banque a-t-elle attendu pour le second ?','jours',60,'La retenue manquante est 65 − 25 = 40 €. Puis 40 × 360 ÷ (6 000 × 0,04) = 60 jours.','Le prix du second n’est pas 65 €. Cherche d’abord ce qui reste après les 25 €.']
},
{
 title:'Mettre toutes les sommes à la même date',time:6,src:'Actualisation · chapitre 4, exercices 3 et 4',q:dettes,
 lead:'À 10 % par an, 100 € placés aujourd’hui deviennent 110 € dans un an. Donc recevoir 110 € dans un an revient, à ce taux, à recevoir 100 € aujourd’hui. Revenir à aujourd’hui s’appelle actualiser.',
 ask:'« Remplacez 210 € dus aujourd’hui par deux paiements égaux, dans un an et deux ans, au taux composé de 10 %. »',
 notions:[
 ['0','Aujourd’hui','C’est le point commun où tu vas comparer les deux solutions. Ce qui est déjà dû aujourd’hui ne change pas.'],
 ['X','Le montant inconnu','Les deux paiements sont égaux. Écris le même X pour chacun. On cherche un paiement, pas le total des deux.'],
 ['i et n','Taux et distance dans le temps','i vaut 0,10 par an. Pour chaque paiement, n est le nombre d’années qui le séparent d’aujourd’hui.']
 ],
 visual:[['Date','Ancien accord','Nouvel accord'],['Aujourd’hui','210 €','—'],['Dans un an','—','X'],['Dans deux ans','—','X']],
 steps:[
 ['Ramène chaque paiement à aujourd’hui.','À intérêt composé, l’argent gagne des intérêts sur les intérêts. Pour avancer de deux ans, multiplie deux fois par 1,10. Pour reculer, divise deux fois par 1,10.'],
 ['Écris la même valeur des deux côtés.','Les paiements sont équivalents si leur valeur totale aujourd’hui est identique. Ici : 210 = X ÷ 1,10 + X ÷ 1,10².'],
 ['Trouve ce que vaut un euro de chaque paiement.','Remplace X par 1 dans les deux fractions et additionne. Tu obtiens le nombre par lequel X est multiplié. Divise 210 par ce nombre.']
 ],
 formula:'Aujourd’hui = somme future ÷ (1 + i)^n\nDans n ans = somme actuelle × (1 + i)^n',
 demo:[
 ['Écris les deux paiements ensemble','210 ÷ (1 ÷ 1,10 + 1 ÷ 1,10^2) = 121 €','Il faut payer 121 € dans un an et encore 121 € dans deux ans.'],
 ['Vérifie les deux valeurs actuelles','121 ÷ 1,10 + 121 ÷ 1,10^2 = 110 + 100 = 210 €','Tu as retrouvé la dette initiale. Si on te propose plusieurs offres, la personne qui paie choisit la plus petite valeur actuelle. La personne qui reçoit choisit la plus grande.']
 ],
 key:'Si les dates diffèrent, ramène chaque somme à la même date avant de les additionner.',
 check:['Dans deux ans, tu dois recevoir 1 210 €. Le taux est de 10 % par an. Combien cela vaut-il aujourd’hui ?','€',1000,'1 210 ÷ 1,10² = 1 000 €. Dans le sens inverse, 1 000 × 1,10 × 1,10 donne bien 1 210 €.','Tu reviens vers aujourd’hui : divise deux fois par 1,10.']
},
{
 title:'Évaluer des paiements sans fin',time:5,src:'Rentes · chapitre 6, exercice 5',q:rente,
 lead:'Si tu places 12 000 € à 5 %, tu gagnes 600 € chaque année. En retirant uniquement ces 600 €, tu gardes les 12 000 € placés. C’est pour cela qu’un paiement annuel sans date de fin peut avoir un prix aujourd’hui.',
 ask:'« Évaluez une rente perpétuelle de 600 € par an au taux de 5 %. »',
 notions:[
 ['Rente','Une suite de paiements','« Perpétuelle » signifie qu’il n’y a pas de dernier paiement. Ne cherche pas un nombre d’années. Le terme est le montant d’un paiement.'],
 ['a','Le paiement annuel','Ici, le petit a vaut 600 €. Il ne s’agit pas du montant que tu places au départ.'],
 ['i','Le taux d’une année','5 % signifie 0,05. Pour trouver le prix, cherche la somme qui rapporte 600 € à ce taux.']
 ],
 visual:[['Mot du cours','Premier paiement'],['Immédiate','Dans un an'],['Différée de deux ans','Dans trois ans'],['Anticipée de six mois','Dans six mois']],
 steps:[
 ['Commence par le prix de la rente immédiate.','Dans ces exercices, le premier versement d’une rente immédiate arrive à la fin de la première année, pas aujourd’hui.'],
 ['Repère le décalage.','« Différée de deux ans » décale tous les versements de deux ans : divise deux fois par 1,05. En revanche, « premier versement dans deux ans » ne décale que d’un an.'],
 ['Pour des mois, passe en années.','Six mois = 6 ÷ 12 = 0,5 année. Quand on avance les paiements de six mois, la rente vaut plus cher : multiplie par 1,05^0,5.']
 ],
 formula:'Prix immédiat = a ÷ i\nTaux si le prix est connu = a ÷ prix',
 demo:[
 ['Immédiate','600 ÷ 0,05 = 12 000 €','Vérifie : 12 000 × 0,05 = 600 € par an.'],
 ['Différée de deux ans','12 000 ÷ 1,05^2 ≈ 10 884,35 €','Tu attends davantage : c’est moins cher.'],
 ['Anticipée de six mois','12 000 × 1,05^(6 ÷ 12) ≈ 12 296,34 €','Tu reçois l’argent plus tôt : c’est plus cher. Chaque variante repart des 12 000 €.']
 ],
 key:'Sans dernier versement, divise le versement par le taux. Déplace seulement ensuite la date.',
 check:['Une rente perpétuelle immédiate coûte 18 000 € et paie 900 € par an. Quel taux rapporte-t-elle ?','%',5,'900 ÷ 18 000 = 0,05. Multiplie par 100 pour écrire 5 %.','Tu cherches le taux et non le prix : combien rapportent 100 € placés ?']
},
{
 title:'Comprendre le remboursement d’un prêt',time:8,src:'Amortissements · chapitre 7, tableau et exercices',q:emprunt,
 lead:'Tu empruntes 10 000 € à 5 % par an. Un an après, tu verses 1 500 €. Les 500 premiers euros paient les intérêts de la banque. Les 1 000 € restants réduisent ta dette : tu dois encore 9 000 €.',
 ask:'« Les annuités sont constantes. Le premier amortissement est de 1 000 €, le troisième de 1 102,50 €. Retrouvez le taux et le montant emprunté. »',
 notions:[
 ['A','L’annuité complète','C’est tout ce que tu verses cette année. Elle comprend les intérêts et une partie du capital. Ici, A = 1 500 € chaque année.'],
 ['I','Les intérêts de l’année','Le grand I est un montant en euros : dette au début de l’année × taux. Le petit i est le taux, ici 0,05.'],
 ['M','L’amortissement','C’est uniquement la part qui réduit la dette. M1 désigne cette part la première année, M3 la troisième. Le chiffre indique le rang, pas une multiplication.']
 ],
 visual:[['Année','Dette au début','Intérêts','Amorti','Annuité'],['1','10 000','500','1 000','1 500'],['2','9 000','450','1 050','1 500'],['3','7 950','397,50','1 102,50','1 500']],
 steps:[
 ['Refais la deuxième ligne.','Tu pars des 9 000 € restants. Les intérêts font 9 000 × 0,05 = 450 €. La dette baisse de 1 500 − 450 = 1 050 €. Il reste donc 7 950 €.'],
 ['Vois ce qui augmente.','L’annuité ne bouge pas. La dette baisse, donc les intérêts baissent et la part qui rembourse le capital augmente. Chaque amortissement est le précédent multiplié par 1,05.'],
 ['Compte les écarts, pas les lignes.','Du rang 1 au rang 3, tu multiplies deux fois : de 1 à 2 puis de 2 à 3. Il y a 3 − 1 = 2 écarts. Pour remonter au taux d’une seule année, prends la puissance 1 ÷ 2, puis retire 1.']
 ],
 formula:'i = (amortissement tardif ÷ amortissement initial) ^ (1 ÷ nombre d’écarts) − 1\nPrêt initial = (A − M1) ÷ i',
 demo:[
 ['Retrouve le taux','(1 102,50 ÷ 1 000) ^ (1 ÷ 2) − 1 = 0,05','On trouve 5 %. Si les rangs sont 2 et 4, il y a aussi deux écarts. Pour retrouver M1, divise M2 par 1 + i.'],
 ['Retrouve la dette de départ','(1 500 − 1 000) ÷ 0,05 = 10 000 €','La différence donne les intérêts de la première année. Ils valent 5 % du montant emprunté.'],
 ['Si on donne plutôt le prêt et la durée','Annuité = prêt × i ÷ [1 − (1 + i)^(−n)]','Ici n désigne le nombre total de versements. C’est la formule de valeur actuelle de l’étape 2, utilisée à l’envers.']
 ],
 key:'Pour passer à la ligne suivante, retire seulement l’amortissement de la dette, pas toute l’annuité.',
 check:['Il reste 8 000 € à payer en début d’année. Taux : 5 %. Tu verses 1 500 € cette année. De combien la dette diminue-t-elle ?','€',1100,'Les intérêts valent 8 000 × 0,05 = 400 €. Les 1 100 € restants diminuent la dette. Il reste 6 900 € à payer.','Sur les 1 500 €, retire d’abord ce qui revient à la banque en intérêts.']
}
];


const sprint=[
 Q(2,'Placement','Variante inédite','Un capital de 12 000 € a rapporté 144 € en 72 jours à intérêt simple. Base 360.',[T('Taux annuel',.06,'144 × 360 ÷ (12 000 × 72).')],'Le résultat doit être annuel.'),
 Q(3,'Deux effets','Variante inédite','Deux effets de 9 000 € chacun à 4 % coûtent 100 € au total. Le premier est à 40 jours. Retrouve le délai du deuxième.',[N('Durée du deuxième',60,'Premier : 9 000 × 0,04 × 40/360 = 40 €. Reste 60 €. Durée = 60 × 360 ÷ (9 000 × 0,04).')],'Une retenue par effet.'),
 Q(0,'Conversions','Variante inédite','Le taux de départ est de 10 % par an. On demande deux taux semestriels.',[T('Équivalent',1.1**.5-1,'1,10^(1/2) − 1.'),T('Proportionnel',.05,'10 ÷ 2.')],'Le semestre équivalent est ici légèrement inférieur au proportionnel.'),
 Q(4,'Choix du vendeur','Variante inédite','Tu encaisses 18 100 € maintenant ou 21 000 € dans deux ans à 8 %. Écris ton choix.',[A('Valeur actuelle de la seconde offre',21000/1.08**2,'21 000 ÷ 1,08². Elle est inférieure à 18 100 € : préfère l’argent immédiat.')],'Un vendeur veut recevoir la plus forte valeur actuelle.'),
 Q(1,'Trois années','Variante inédite','Tu verses 2 000 € en fin de chaque année pendant trois ans à 5 %. Calcule le capital au troisième versement puis deux ans après, sans nouveau dépôt.',[A('Au troisième versement',2000*S(3,.05),'2 000 × (1,05³ − 1) ÷ 0,05.'),A('Deux ans plus tard',2000*S(3,.05)*1.05**2,'Multiplie le résultat par 1,05².')],'Ne transforme pas trois versements en cinq.'),
 Q(5,'Sans date de fin','Variante inédite','Une rente perpétuelle de 900 € par an à 6 % est différée de deux ans. Calcule son prix aujourd’hui.',[A('Prix',900/.06/1.06**2,'(900 ÷ 0,06) ÷ 1,06².')],'On diffère toute la série.'),
 Q(6,'Emprunt','Variante inédite','Annuité constante : 3 500 €. Amortissement 1 : 2 000 €. Amortissement 3 : 2 205 €. Retrouve le taux et le prêt initial.',[T('Taux',.05,'(2 205 ÷ 2 000)^(1/2) − 1.'),A('Prêt',30000,'(3 500 − 2 000) ÷ 0,05.')],'Passe par les intérêts de la première année.')];
const exams=[
 {name:'Le test de 15 minutes',desc:'Sept exercices courts, dix résultats. Les chiffres changent : à toi de choisir les méthodes.',min:15,qs:sprint},
 {name:'La trame récurrente',desc:'Reconstitution à partir des photos 2 et 6. Les pages ne sont pas reliées avec certitude.',min:120,qs:[simple,effets,taux,dettes,ann,rente,emprunt]},
 {name:'La série photographiée en 2022',desc:'Photos 1 et 5, recoupées avec 3 et 11. Date des fichiers, pas une session certifiée.',min:105,qs:[ann,agio,equivalent,maison,rente,emprunt,relais]},
 {name:'Le corrigé 2019',desc:'Les sept exercices des photos 10, 9 et 7. Vérifie ton tableau et tes choix, pas seulement les montants.',min:105,qs:ancien},
 {name:'La variante du prêt à 2 millions',desc:'Montage des photos 4 et 8. Exercice 3 reformulé selon la feuille 2 h. Les pages ne portent pas de date commune.',min:180,qs:[simple,effets,taux,dettes,ann,rachat,grand]}
];
