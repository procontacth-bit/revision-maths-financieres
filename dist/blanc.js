'use strict';
// Sujet original : mêmes structures, montants et échéances changés.
const original=[
 Q(2,'Un placement à court terme','Sujet inédit · 1','Le 12 février 2025, on place 18 000 € à intérêt simple. Le 13 mai 2025, on récupère 18 225 €. Calcule le taux annuel sur base commerciale.',[
 N('Durée',90,'Février 2025 : 16 jours restants, mars : 31, avril : 30, mai : 13.'),
 A('Intérêts',225,'18 225 − 18 000.'),T('Taux annuel',.05,'225 × 360 ÷ (18 000 × 90).')],'Ne prends pas le montant final pour les intérêts.'),
 Q(3,'Portefeuille de trois effets','Sujet inédit · 2','Le 30 avril, on escompte trois effets de 8 000 € chacun au taux de 4,5 %. Retenue totale hors commissions : 155 €. Le premier est à échéance du 30 mai, le deuxième a coûté 45 €. Date le troisième. Si une commission de 0,1 % indépendante du temps est ajoutée sur chaque effet, trouve le net reçu pour les trois.',[
 A('Escompte du troisième',80,'Le premier coûte 8 000 × 0,045 × 30 ÷ 360 = 30 €. Reste 155 − 30 − 45.'),
 N('Durée du troisième',80,'80 × 360 ÷ (8 000 × 0,045).'),
 N('Jour du mois de juillet',19,'31 jours en mai et 30 en juin. Il reste 80 − 61 = 19 jours.','juillet'),
 A('Net reçu',23821,'24 000 − 155 − 3 × 8 000 × 0,001.')],'Le taux fixe ne dépend pas de la date.'),
 Q(0,'Rendements','Sujet inédit · 3','Pour un taux annuel de 9 %, calcule les deux taux trimestriels ci-dessous. Autre placement : un capital de 50 000 € rapporte 1 500 € chaque semestre. Quel est son taux annuel équivalent ?',[
 T('Trimestriel proportionnel',.09/4,'9 ÷ 4.'),T('Trimestriel équivalent',1.09**.25-1,'1,09^(1/4) − 1.'),T('Annuel du second placement',1.03**2-1,'1 500 ÷ 50 000 = 3 %. Deux semestres : 1,03² − 1.')],'Pour une équivalence, vérifie en recomposant une année complète.'),
 Q(4,'Règlements de remplacement','Sujet inédit · 4','Au taux composé de 5 %, trois dettes de 4 000 €, 6 000 € et 8 000 € sont dues dans un, trois et cinq ans. On les remplace par deux règlements égaux dans deux et quatre ans.',[
 A('Total à la date zéro',4000/1.05+6000/1.05**3+8000/1.05**5,'4 000 ÷ 1,05 + 6 000 ÷ 1,05³ + 8 000 ÷ 1,05^5.'),
 A('Un règlement',(4000/1.05+6000/1.05**3+8000/1.05**5)/(1.05**-2+1.05**-4),'Divise le total non arrondi par (1,05^(−2) + 1,05^(−4)).')],'Ne divise pas par deux : les règlements n’ont pas la même date.'),
 Q(1,'Constitution d’un capital','Sujet inédit · 5','On verse 2 400 € à la fin de chaque année pendant huit ans à 5 %. Le capital reste placé deux ans de plus. Autre projet : atteindre 30 000 € au huitième versement à 5 %. Enfin, estime aujourd’hui huit versements de 2 400 € dont le premier arrivera dans trois ans.',[
 A('Au 8ᵉ versement',2400*S(8,.05),'2 400 × (1,05^8 − 1) ÷ 0,05.'),
 A('Deux ans après',2400*S(8,.05)*1.05**2,'Multiplie le capital constitué par 1,05².'),
 A('Versement pour 30 000 €',30000/S(8,.05),'30 000 × 0,05 ÷ (1,05^8 − 1).'),
 A('Valeur actuelle des versements décalés',2400*V(8,.05)/1.05**2,'2 400 × (1 − 1,05^(−8)) ÷ 0,05 ÷ 1,05².')],'Le premier paiement à la date 3 situe l’origine à la date 2.'),
 Q(5,'Une rente annuelle','Sujet inédit · 6','Une rente perpétuelle de 1 200 € par an est évaluée à 6 %. Donne sa valeur immédiate, sa valeur si elle est différée de quatre années, puis sa valeur si elle est anticipée de trois mois.',[
 A('Immédiate',20000,'1 200 ÷ 0,06.'),A('Différée',20000/1.06**4,'20 000 ÷ 1,06^4.'),A('Anticipée',20000*1.06**.25,'20 000 × 1,06^(3/12).')],'Les trois mois représentent un quart d’année.'),
 Q(6,'Reconstituer une dette','Sujet inédit · 7','Un prêt est remboursé en dix annuités constantes de 7 770,27 €. Le premier amortissement est de 4 770,27 € et le quatrième de '+f(4770.27*1.05**3)+' €. Arrondis le taux au centième de point. Complète les deux premières lignes du tableau puis calcule le dernier amortissement.',[
 T('Taux',.05,'Le quatrième amortissement divisé par le premier, puis la puissance 1/3 : (5 522,18 ÷ 4 770,27)^(1/3) − 1. Les rangs 1 et 4 sont séparés de trois intervalles.'),
 A('Intérêt 1',3000,'7 770,27 − 4 770,27.'),
 A('Capital initial',60000,'3 000 ÷ 0,05.'),
 A('Intérêt 2',(60000-4770.27)*.05,'Après la première année il reste 55 229,73 €. Multiplie ce solde par 0,05.'),
 A('Amortissement 2',4770.27*1.05,'7 770,27 − intérêt 2. Vérifie aussi avec le premier amortissement × 1,05.'),
 A('Dernier amortissement',7770.27/1.05,'7 770,27 ÷ 1,05.')],'La dernière annuité rembourse tout le solde restant et l’intérêt de la dernière année.')];
exams.push({name:'Le sujet blanc inédit',desc:'La trame la plus plausible à travailler, avec de nouveaux chiffres. Ce n’est pas une prédiction du prochain énoncé.',min:90,qs:original});
