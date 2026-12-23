'use strict';
const S=(n,i)=>((1+i)**n-1)/i,V=(n,i)=>(1-(1+i)**(-n))/i;
const Q=(topic,name,src,ask,answers,tip)=>({topic,name,src,ask,answers,tip});
const A=(label,value,why,unit='€',tol=unit==='%'?.0051:unit==='€'?.011:0)=>({label,value,why,unit,tol});
const T=(l,v,w)=>A(l,100*v,w,'%'),N=(l,v,w,u='jours')=>A(l,v,w,u);
const f=(v,d=2)=>v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const taux=Q(0,'Quatre changements de période','Photos 2 et 4 · exercice 3, version 2 h',
'Donne les quatre taux demandés. Écris le calcul de chaque taux avant le résultat.',[
 T('Semestriel équivalent à 8 % par an',1.08**.5-1,'Un semestre vaut une demi-année : 100 × (1,08^(1/2) − 1).'),
 T('Semestriel équivalent à 1,5 % par mois',1.015**6-1,'Un semestre contient 6 mois : 100 × (1,015^6 − 1).'),
 T('Trimestriel proportionnel à 6 % par an',.06/4,'Quatre trimestres : 6 ÷ 4.'),
 T('Mensuel proportionnel à 8 % par an',.08/12,'Douze mois : 8 ÷ 12.')],
'La feuille 3 h ajoute « non proportionnel » après le taux annuel. Ici, on suit le libellé clair de la feuille 2 h. Si le taux de départ est explicitement effectif et que l’on cherche un taux équivalent, utilise une puissance.');
const ann=Q(1,'Les dix annuités','Photos 1, 2, 4, 8 et 11 · blocs 1 ou 5',
'Verse 3 000 € en fin de chaque année pendant 10 ans à 4 %. Calcule le capital au dernier versement puis trois ans plus tard. Cas indépendant : à 7 %, dix versements égaux donnent 20 000 € au dernier versement. Combien vaut un versement ? Dernier cas : 12 paiements de 3 000 € à 11 %. Évalue-les cinq périodes avant l’origine.',[
 A('Capital au 10ᵉ versement',3000*S(10,.04),'3 000 × (1,04^10 − 1) ÷ 0,04.'),
 A('Trois ans après',3000*S(10,.04)*1.04**3,'Le capital reste placé sans nouvel apport : multiplie le premier résultat non arrondi par 1,04^3.'),
 A('Versement pour atteindre 20 000 €',20000/S(10,.07),'On cherche le versement, pas le total : 20 000 × 0,07 ÷ (1,07^10 − 1).'),
 A('Cinq périodes avant l’origine',3000*V(12,.11)/1.11**5,'À l’origine : 3 000 × (1 − 1,11^(−12)) ÷ 0,11. Recule encore de cinq périodes : divise par 1,11^5.')],
'La date du dernier paiement n’est pas celle de l’origine. L’origine est une période avant le premier paiement.');
const simple=Q(2,'Du 18 mai au 27 septembre','Photos 2 et 4 · exercice 1','Un placement de 10 000 € à intérêt simple a produit 231 € du 18 mai au 27 septembre 2018. Détermine le taux annuel sur la base de 360 jours.',[
 N('Durée',132,'Ne compte pas le 18 mai. Mai : 13 ; juin : 30 ; juillet : 31 ; août : 31 ; septembre : 27.'),
 T('Taux annuel',231*360/(10000*132),'231 = 10 000 × i × 132/360. Isole i : 231 × 360 ÷ (10 000 × 132).')],'Le nombre de jours est réel. Le dénominateur de l’année commerciale est 360, pas 365.');
const effets=Q(3,'Le troisième effet','Photos 2 et 4 · exercice 2','Le 31 mars, la banque avance l’argent de trois effets de 6 600 € chacun à 4 %. Escompte total : 132 €. Le premier est payable le 30 avril. Le deuxième coûte 44 € d’escompte. Retrouve la date du troisième.',[
 A('Escompte du premier',22,'30 jours : 6 600 × 0,04 × 30 ÷ 360.'),
 A('Escompte du troisième',66,'Il reste 132 − 22 − 44.'),
 N('Durée du troisième',90,'66 × 360 ÷ (6 600 × 0,04).'),
 N('Date : numéro du jour en juin',29,'Après le 31 mars : 30 jours en avril, 31 en mai ; 90 − 61 = 29. Donc le 29 juin.','juin')],'Dans le corrigé du chapitre 3, exercice 2, les montants diffèrent mais la méthode est la même. Recalcule au lieu de réciter la date.');
const dettes=Q(4,'Remplacer trois dettes','Photos 2 et 4 · exercice 4','Tu dois 6 000 € dans deux ans, 10 000 € dans quatre ans et 7 000 € dans cinq ans. Remplace ces dettes par deux paiements identiques, dans un an et deux ans. Taux : 6 %. On retient ici l’actualisation composée du chapitre 4.',[
 A('Somme des valeurs actuelles',6000/1.06**2+10000/1.06**4+7000/1.06**5,'Ramène tout en année zéro : 6 000 ÷ 1,06² + 10 000 ÷ 1,06^4 + 7 000 ÷ 1,06^5.'),
 A('Chacun des deux paiements',(6000/1.06**2+10000/1.06**4+7000/1.06**5)/(1/1.06+1/1.06**2),'Appelle X le montant de chaque paiement. Aujourd’hui, les deux paiements valent X ÷ 1,06 + X ÷ 1,06². Divise le total précédent par (1 ÷ 1,06 + 1 ÷ 1,06²).')],
'La photo indique seulement « taux d’escompte ». Précise ta convention. Si le sujet impose l’escompte commercial simple : [6 000 × 0,88 + 10 000 × 0,76 + 7 000 × 0,70] ÷ (0,94 + 0,88) = '+f(17780/1.82)+' €.');
const rente=Q(5,'La rente à vie sans date de fin','Photos 3, 5 et 6 · rente perpétuelle','Évalue une rente perpétuelle de 1 000 € par an à 4,5 % : immédiate, puis différée de neuf ans, puis anticipée de six mois. Ce sont trois cas séparés.',[
 A('Immédiate',1000/.045,'Le premier paiement tombe dans un an : 1 000 ÷ 0,045.'),
 A('Différée de neuf ans',1000/.045/1.045**9,'On retarde toute la série de neuf ans : (1 000 ÷ 0,045) ÷ 1,045^9.'),
 A('Anticipée de six mois',1000/.045*1.045**.5,'La série commence six mois plus tôt : (1 000 ÷ 0,045) × 1,045^0,5.')],
'Différée : moins de valeur aujourd’hui. Anticipée : plus de valeur. Les trois formulations reprennent le chapitre 6, exercice 5.');
const emprunt=Q(6,'Retrouver le prêt','Photos 3, 5 et 6 · remboursement constant par annuités','Un emprunt est remboursé par annuités constantes. Les amortissements des années 1, 6 et 12 valent 4 373,52 €, 5 321,06 € et 6 732,83 €. Détermine le taux, puis le capital initial si l’annuité est de 7 373,52 €. Utilise le taux arrondi au centième de point.',[
 T('Taux du prêt',(5321.06/4373.52)**(1/5)-1,'Entre les rangs 1 et 6 : cinq écarts. (5 321,06 ÷ 4 373,52)^(1/5) − 1. Vérification : 4 373,52 × 1,04^11 ≈ 6 732,83.'),
 A('Intérêts de la première année',3000,'L’annuité paie le capital et les intérêts. 7 373,52 − 4 373,52.'),
 A('Capital emprunté',75000,'Les 3 000 € représentent 4 % de la dette initiale : 3 000 ÷ 0,04.')],
'On divise les amortissements, jamais les annuités : ces dernières sont toutes identiques.');
const agio=Q(3,'Avance de la banque','Photos 1 et 11 · exercice 2','Le 10 mai, une banque escompte un effet de 40 000 € payable le 31 juillet. Taux : 3,5 %. Commission proportionnelle au temps : 0,4 %. Commission indépendante du temps : 0,15 %. Calcule l’agio et le taux réel d’escompte.',[
 N('Durée',82,'21 jours de mai, 30 de juin, 31 de juillet.'),
 A('Agio total',40000*(.039*82/360+.0015),'Escompte : 318,89 €. Commission variable : 36,44 €. Commission fixe : 40 000 × 0,0015 = 60 €. Additionne sans arrondir avant la fin.'),
 T('Taux réel d’escompte',.039+.0015*360/82,'Agio × 360 ÷ (40 000 × 82). Le dénominateur utilise le nominal, pas la somme perçue.')],
'Le taux de revient est différent : divise alors par le net reçu au lieu du nominal. Voir le corrigé du chapitre 3, exercice 13.');
const equivalent=Q(0,'Ce que rapporte le capital','Photo 1 · exercice 3','Un capital de 300 000 € rapporte 12 000 € par semestre. Trouve le taux annuel équivalent. Autre hypothèse : à 7 % annuels effectifs, quel intérêt reçoit-on par trimestre ? Enfin, pour un taux annoncé de 9 % par an versé au taux mensuel proportionnel, trouve le taux annuel effectif.',[
 T('Taux annuel équivalent',(1+12000/300000)**2-1,'12 000 ÷ 300 000 = 4 % par semestre. Deux semestres : 1,04² − 1.'),
 A('Intérêt par trimestre',300000*(1.07**.25-1),'300 000 × (1,07^(1/4) − 1). La question demande des euros.'),
 T('Taux effectif annuel',(1+.09/12)**12-1,'Taux mensuel : 0,09 ÷ 12. Puis (1 + 0,09 ÷ 12)^12 − 1.')],'Lis l’unité de la réponse avant de passer à la suite.');
const maison=Q(4,'Maison et versements décalés','Photo 1 · exercice 4','Tu vends une maison. Dupont propose 115 000 € maintenant, Durand 150 000 € dans trois ans. Taux : 10 %. Qui choisir ? Autre cas : 2 000 € par an, premier paiement dans trois ans et dernier dans 22 ans, à 8 %. Trouve la valeur aujourd’hui.',[
 A('Offre Durand aujourd’hui',150000/1.1**3,'150 000 ÷ 1,10³. C’est moins que 115 000 € : choisis Dupont, car tu encaisses.'),
 N('Nombre de paiements',20,'22 − 3 + 1. On compte le premier et le dernier.','termes'),
 A('Valeur actuelle de la série',2000*V(20,.08)/1.08**2,'2 000 × (1 − 1,08^(−20)) ÷ 0,08 donne la valeur en année 2. Divise encore par 1,08².')],
'Le montant annuel est peu net sur la photo : 2 000 € est la lecture retenue pour cet entraînement. Si le montant change, remplace seulement le 2 000.');
const relais=Q(1,'Six dépôts, cinq retraits','Photos 3 et 5 · exercice 7','Tu places 15 000 € en début de chaque année pendant six ans à 5 %. Puis tu retires cinq sommes annuelles égales. Le premier retrait arrive trois ans après le dernier dépôt. Trace les dates de 0 à 12 et calcule le retrait.',[
 A('Capital juste au dernier dépôt',15000*S(6,.05),'Dépôts aux dates 0 à 5 incluses. À la date 5 : 15 000 × (1,05^6 − 1) ÷ 0,05.'),
 A('Capital une période avant le premier retrait',15000*S(6,.05)*1.05**2,'Premier retrait à la date 8. Pour la formule des retraits, il faut la date 7. Avance de 7 − 5 = 2 ans : multiplie par 1,05².'),
 A('Chaque retrait',15000*S(6,.05)*1.05**2/V(5,.05),'Appelle X le montant d’un retrait. Les cinq retraits valent en date 7 : X × (1 − 1,05^(−5)) ÷ 0,05. Divise le capital en date 7 par ce facteur.')],
'Le délai est de trois ans, mais le capital ne doit avancer que de deux ans pour atteindre l’origine des retraits.');
const rachat=Q(5,'Prix d’une rente','Photo 8 · exercice 6','Une rente perpétuelle immédiate coûte 93 000 € et verse 5 000 € par an. Retrouve le taux de placement.',[T('Taux annuel',5000/93000,'93 000 = 5 000 ÷ i. Donc i = 5 000 ÷ 93 000.')],'Le taux est une proportion du prix payé.');
const paie=2000000/V(15,.06);
const grand=Q(6,'Le prêt de deux millions','Photo 8 · exercice 7','Prêt de 2 000 000 € sur 15 ans à 6 % par annuités constantes. Décompose les première et dernière annuités entre intérêts et amortissement. Donne le solde au début de l’année 8 et la part de capital remboursée cette année-là.',[
 A('Annuité',paie,'L’annuité, notée A, vaut 2 000 000 × 0,06 ÷ (1 − 1,06^(−15)). Garde la valeur en mémoire.'),
 A('Intérêt 1',120000,'2 000 000 × 0,06.'),A('Amortissement 1',paie-120000,'A − 120 000.'),
 A('Amortissement 15',paie/1.06,'Le dernier paiement efface le dernier solde et ses intérêts : A ÷ 1,06.'),
 A('Intérêt 15',paie-paie/1.06,'A − amortissement 15.'),
 A('Dette au début de l’année 8',paie*V(8,.06),'Sept paiements déjà faits, huit à venir. A × (1 − 1,06^(−8)) ÷ 0,06.'),
 A('Amortissement 8',(paie-120000)*1.06**7,'A − 0,06 × dette au début de l’année 8. Autre contrôle : amortissement 1 × 1,06^7.')],
'Début de l’année 8 = fin de l’année 7. Ne retire pas huit échéances.');
const ancien=[
 Q(2,'Bons du Trésor','2019 · photo 10 · exercice 1','Tu achètes 10 000 € de bons à 4 % simple sur trois ans. Tout l’intérêt est versé dès l’achat : il est précompté. Trouve le taux effectif annuel simple.',[A('Intérêt reçu',1200,'10 000 × 0,04 × 3.'),A('Somme vraiment engagée',8800,'10 000 − 1 200.'),T('Taux effectif',1200/(8800*3),'1 200 ÷ (8 800 × 3).')],'Le taux annoncé porte sur 10 000 €. Le taux effectif porte sur les 8 800 € réellement investis.'),
 Q(3,'Échéance moyenne','2019 · photo 10 · exercice 2','Deux effets totalisent 48 800 €. L’échéance moyenne est à 45 jours et l’escompte total est 305 €. Trouve le taux. Le premier effet de 36 600 € est à 30 jours. Trouve la durée du second.',[T('Taux annuel',305*360/(48800*45),'305 × 360 ÷ (48 800 × 45).'),N('Durée du second',90,'Le second vaut 12 200 €. Sa durée vaut (48 800 × 45 − 36 600 × 30) ÷ 12 200.')],'Une échéance moyenne tient compte des montants : ce n’est pas la moyenne des deux dates.'),
 Q(0,'Taux à convertir','2019 · photo 10 · exercice 3','Utilise le mot de chaque consigne, et non une formule unique pour les quatre taux.',[T('Trimestriel équivalent à 6 % annuels',1.06**.25-1,'1,06^(1/4) − 1.'),T('Semestriel équivalent à 1 % mensuel',1.01**6-1,'1,01^6 − 1.'),T('Trimestriel proportionnel à 4 % annuels',.04/4,'4 ÷ 4.'),T('Mensuel proportionnel à 5 % annuels',.05/12,'5 ÷ 12.')],'Les deux dernières réponses visibles sur le corrigé photographié emploient des puissances malgré le mot « proportionnel ». Les résultats ici suivent la consigne et le cours.'),
 Q(4,'Placement décalé','2019 · photo 9 · exercice 4','On place 10 000 € à 5,5 % composés. Trois ans après, on place une seconde somme au même taux pour qu’à la fin de l’année 20 elle ait produit un capital triple du premier. Trouve cette seconde somme.',[A('Seconde somme',30000*1.055**3,'Appelle X la deuxième somme placée. X × 1,055^17 = 3 × 10 000 × 1,055^20. Simplifie les 17 facteurs communs : X = 30 000 × 1,055³.','€',.03)],'La seconde somme n’est placée que 17 ans.'),
 Q(4,'Choisir le règlement','2019 · photo 9 · exercice 5','Tu dois payer : 100 000 € immédiatement, deux fois 70 000 € dans cinq et dix ans, ou dix fois 12 500 € en fin d’année. Taux de 4 %. Écris le choix du débiteur.',[A('Valeur actuelle des deux traites',70000*(1.04**-5+1.04**-10),'70 000 ÷ 1,04^5 + 70 000 ÷ 1,04^10.'),A('Valeur actuelle des dix traites',12500*V(10,.04),'12 500 × (1 − 1,04^(−10)) ÷ 0,04.')],'Tu paies : choisis le coût actuel le plus faible, donc les 100 000 € au comptant.'),
 Q(1,'Quatre décisions','2019 · photos 7 et 9 · exercice 6','a) Loterie : 194 millions en 25 versements égaux, le premier aujourd’hui, à 9 %. b) Voiture : 10 000 € dans cinq ans à 5 %. c) Scolarité : 12 000 € à la fin de chacune des six prochaines années à 8 %. Pour a à c, trouve la valeur actuelle. d) Gilles investit 20 000 € à 8 % pour 12 revenus de fin d’année. Trouve le revenu.',[
 A('Loterie en millions',7.76*(1+V(24,.09)),'194 ÷ 25 = 7,76. Ajoute le premier versement à 7,76 × (1 − 1,09^(−24)) ÷ 0,09.','M€',.011),
 A('Voiture',10000/1.05**5,'10 000 ÷ 1,05^5.'),A('Scolarité',12000*V(6,.08),'12 000 × (1 − 1,08^(−6)) ÷ 0,08.'),A('Revenu annuel',20000/V(12,.08),'20 000 × 0,08 ÷ (1 − 1,08^(−12)).')],'Quand le premier versement est immédiat, sépare-le des 24 autres. Les résultats sont recalculés sans les tables arrondies du corrigé.'),
 Q(6,'Compléter le tableau','2019 · photo 7 · exercice 7','Le paiement annuel est constant. En année 2 : intérêt 722,57 €, amortissement 1 794,98 €. En année 4 : amortissement 2 055,07 €. Termine les six lignes sur ta feuille. Arrondis le taux au point entier puis le capital à l’euro.',[
 A('Annuité',2517.55,'722,57 + 1 794,98.'),T('Taux annuel',.07,'(2 055,07 ÷ 1 794,98)^(1/2) − 1 ≈ 7 %.'),A('Capital de départ',12000,'Le premier amortissement = 1 794,98 ÷ 1,07 ≈ 1 677,55 ; (2 517,55 − 1 677,55) ÷ 0,07.'),
 A('Dette au début de la période 3',8527.47,'12 000 − 1 677,55 − 1 794,98.')],
 'À chaque ligne : intérêt = dette × 7 %, amortissement = annuité − intérêt. Ôte cet amortissement pour obtenir la dette suivante. Le dernier centime peut varier selon les arrondis.')
];
ancien[6].table=[['An','Début','Intérêt','Amorti','Payé'],[1,'12 000','840','1 677,55','2 517,55'],[2,'10 322,45','722,57','1 794,98','2 517,55'],[3,'8 527,47','596,92','1 920,63','2 517,55'],[4,'6 606,84','462,48','2 055,07','2 517,55'],[5,'4 551,77','318,62','2 198,93','2 517,55'],[6,'2 352,84','164,70','2 352,84','2 517,54']];

