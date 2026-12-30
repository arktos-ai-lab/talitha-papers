> Machine translation (fr) of "Dynamic Layer Selection for Efficient Tone Recognition in Self-Supervised Speech Models" by Saint Germes B. BENGONO OBIANG, Norbert TSOPZE, Paulin MELATAGIA YONTA, https://aclanthology.org/2026.lrec-1.792/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Sélection dynamique de couches pour une reconnaissance efficace des tons dans les modèles de parole auto-supervisés

Saint Germes B. BENGONO OBIANG, Norbert TSOPZE, Paulin MELATAGIA YONTA

**Affiliations**  
Saint Germes Bienvenu Bengono Obiang, Norbert Tsopze, Paulin Melatagia Yonta  
Department of Computer Science, University of Yaoundé I, Cameroon  
Sorbonne Université - IRD - UMMISCO - F-93143, Bondy, France  


## Résumé

Les langues tonales à faibles ressources présentent des défis importants pour les technologies de traitement de la parole, en raison des données d'entraînement limitées et du rôle essentiel de la variation de hauteur dans l'expression du sens. Cet article applique des méthodes établies de combinaison pondérée de couches à la reconnaissance des tons dans de telles langues, avec un focus spécifique sur le Yoruba et le Yemba. En nous appuyant sur nos travaux antérieurs avec les représentations de Wav2vec 2.0 et la méthodologie de la somme pondérée de Yang et al. (2024), nous étudions la spécialisation des couches dans le modèle de parole auto-supervisé SSA-HuBERT pour les tâches tonales. Notre analyse systématique révèle des différences de performance significatives entre les différentes couches, les couches moyennes surpassant généralement les couches inférieures et supérieures pour les tâches de reconnaissance tonale. Alors que les approches typiques n'utilisent que la sortie de la dernière couche, nos expériences montrent que la combinaison pondérée des couches surpasse la dernière couche avec une amélioration relative de 20,4 % et 15,8 % du taux d'erreur de ton (TER) pour le Yoruba et le Yemba, respectivement. En plus d'améliorer les performances, notre approche offre des gains d'efficacité de calcul considérables, réduisant les ressources requises de plus de 90% par rapport à l'évaluation de chaque couche séparément. L'analyse des poids des couches apprises révèle des motifs spécifiques à la langue, avec le yoruba favorisant les couches moyennes et le yemba donnant plus de poids aux premières couches. Ces résultats fournissent des informations précieuses sur la manière dont l'information tonale est encodée dans les modèles de parole auto-supervisés, et démontrent une application pratique des méthodes établies de combinaison de couches dans des contextes de langues peu dotées.

## Mots-clés

traitement de la parole, reconnaissance des tons, langues peu dotées, apprentissage auto-supervisé, sélection dynamique de couches

## 1. Introduction

Les langues tonales transmettent une signification lexicale ou grammaticale par des variations de hauteur, où des séquences segmentales identiques peuvent différer sémantiquement selon le ton. En yoruba, par exemple, Kí "saluer", Ki "dense", et Kì "appuyer légèrement" diffèrent uniquement par le ton. Ignorer de tels contrastes limite fortement les performances des systèmes de reconnaissance automatique de la parole (van Niekerk et Barnard, 2012; Odejobi, 2008).

De nombreuses langues africaines subsahariennes sont tonales et restent peu dotées en raison de la rareté des données étiquetées. Les récentes avancées en apprentissage auto-supervisé (SSL) pour la parole ont fourni des représentations efficaces apprises à partir de grands corpus non étiquetés (Baevski et al., 2020; Hsu et al., 2021; Chen et al., 2022). Ces modèles, tels que Wav2vec 2.0 et HuBERT, ont atteint des performances compétitives dans plusieurs tâches en aval, y compris la reconnaissance automatique de la parole dans des contextes peu dotés.

Bengono OBIANG et al. (2024) ont montré que les représentations de Wav2vec 2.0 surpassent les caractéristiques spectrales traditionnelles pour la reconnaissance du ton en Yoruba, réduisant le taux d'erreur de ton (TER) de 19,45 % à 17,72 %. Cela a confirmé que les caractéristiques SSL entraînées sur des langues bien dotées peuvent être transférées efficacement vers des tâches tonales. Cependant, cette étude reposait uniquement sur la couche finale du modèle pré-entraîné, négligeant potentiellement les informations complémentaires des couches intermédiaires.

Les analyses antérieures des modèles SSL ont montré une spécialisation spécifique aux couches : les couches inférieures encodent les traits du locuteur et acoustiques, les couches intermédiaires captent les indices phonétiques et prosodiques, et les couches supérieures représentent les informations linguistiques et sémantiques (Chen et al., 2022). Pour la reconnaissance des tons, les indices tonaux sont probablement concentrés dans des couches intermédiaires particulières, mais cette relation reste largement inexplorée, en particulier dans les langues tonales à faibles ressources.

Pour combler cette lacune, nous appliquons des techniques de combinaison de couches pondérées (Yang et al., 2024) afin d'étudier la spécialisation des couches dans le modèle SSA-HuBERT pour la reconnaissance du ton en Yoruba et en Yemba. Nous évaluons systématiquement comment l'information tonale est répartie à travers les couches et comment leur combinaison affecte les performances et l'efficacité. L'approche suit la méthodologie de somme pondérée introduite dans SUPERB, adaptée ici pour des tâches tonales.

Les principales contributions de ce travail sont:

1. Une analyse systématique de la spécialisation des couches dans SSA-HuBERT pour la reconnaissance du ton en Yoruba et en Yemba, montrant que les couches intermédiaires surpassent à la fois les couches inférieures et supérieures.

2. Application de la combinaison pondérée de couches pour la modélisation du ton, permettant d'obtenir des réductions relatives de TER de 20,4 % pour le Yoruba et de 15,8 % pour le Yemba par rapport à la couche finale.

3. Démonstration de réductions de plus de 90 % du temps d'entraînement et de l'utilisation de la mémoire par rapport à l'entraînement d'un modèle distinct pour chaque couche.

4. Preuves de schémas de pondération spécifiques à la langue : le yoruba met l'accent sur les couches intermédiaires, tandis que le yemba répartit les poids sur les couches précoces et intermédiaires.

Ces résultats révèlent comment l'information tonale est encodée dans les modèles de parole auto-supervisés et fournissent un moyen pratique de l'exploiter pour la reconnaissance du ton dans un contexte peu doté. L'approche pondérée par couche proposée améliore l'exactitude tout en réduisant considérablement le coût computationnel, permettant une expérimentation efficace pour les chercheurs disposant de ressources limitées.

## 2. Travaux connexes

La reconnaissance des tons a été étudiée de manière approfondie, principalement pour le mandarin chinois. Les systèmes précoces s'appuyaient sur des caractéristiques de hauteur explicites, telles que les contours de F0. Li et al. (2006) ont utilisé des réseaux de neurones artificiels avec des caractéristiques de F0 et ont obtenu une exactitude de 90 % sur des séquences monosyllabiques. Les travaux ultérieurs ont exploré les représentations spectrales pour surmonter les limitations de F0. Ryant et al. (2014) ; Chen et al. (2016) ont montré que les caractéristiques basées sur les MFCC ont atteint un taux d'erreur de trame inférieur (16,36 %) à celui des approches basées sur la F0 (24,22 %) sur le corpus Mandarin Broadcast News. L'intégration de multiples indices, y compris la durée et l'énergie, a encore amélioré l'exactitude à environ 78 % (Chen et al., 2014). Lugosch et Tomar (2018) ont ensuite introduit les cepstrogrammes pour la modélisation des tons de la parole continue, rapportant un taux d'erreur de ton (TER) de 11,7 % sur AISHELL-1, dépassant les méthodes traditionnelles basées sur les caractéristiques.

La plupart de ces méthodes dépendent d'un alignement audio précis des syllabes, difficile à obtenir pour les langues tonales à faibles ressources. Adams et coll. (2017) ont proposé une approche sans alignement utilisant des banques de filtres et des caractéristiques F0 dans un cadre LSTM-CTC. Bengono OBIANG et al (2024) ont étendu cette ligne de travail au yoruba, montrant que les représentations Wav2vec 2.0 surpassent les caractéristiques fabriquées à la main, réduisant le TER de 19,45% à 17,72%. Cependant, seule la couche finale du modèle a été utilisée, passant potentiellement à côté des informations encodées dans les couches intermédiaires.

Les progrès récents dans l'apprentissage auto-supervisé (SSL) ont transformé le traitement de la parole. Ces modèles apprennent des représentations acoustiques universelles à partir de données non étiquetées en utilisant des objectifs tels que l'autoencodage (Vincent et al., 2010; Le et al., 2018), l'apprentissage contrastif (Baevski et al., 2020; Schneider et al., 2019), et la prédiction masquée (Hsu et al., 2021). HuBERT a introduit une stratégie de prédiction masquée guidée par le clustering hors ligne, tandis que WavLM (Chen et al., 2022) a ajouté des objectifs de débruitage et obtenu des résultats de pointe sur le benchmark SUPERB.

Les analyses des modèles SSL ont révélé que leurs couches internes se spécialisent dans des aspects distincts de la parole (Chmiel et al., 2023). Les couches inférieures capturent les informations sur le locuteur et l'acoustique, les couches intermédiaires encodent les caractéristiques phonétiques et prosodiques, et les couches supérieures représentent le contenu linguistique ou sémantique de haut niveau (Chen et al., 2022). L'ajustement fin traditionnel repose souvent sur la couche finale, mais les approches récentes utilisent des combinaisons pondérées de toutes les couches pour exploiter les informations complémentaires. Dans le benchmark SUPERB (Hsu et al., 2021), cette approche de somme pondérée a permis d’obtenir des gains cohérents entre les tâches et les modèles.

Yang et al. (2024) ont fourni une analyse à grande échelle de 36 modèles SSL et 15 tâches, montrant que la pondération entraînable des couches surpasse systématiquement l'extraction de couche unique. Leurs résultats ont confirmé que différentes tâches s'appuient sur des couches distinctes, bien que les poids appris ne soient pas toujours corrélés avec la qualité intrinsèque des couches en raison de biais d'optimisation.

En nous appuyant sur ces idées, nous appliquons le cadre de combinaison de couches pondérées à la reconnaissance des tons dans les langues africaines à faibles ressources. Bien que la formulation mathématique suive le protocole SUPERB, notre étude se concentre sur la manière dont les informations tonales sont réparties entre les couches dans SSL-HuBERT. Ce travail constitue la première analyse systématique de la spécialisation des couches pour les phénomènes de tonalité dans des contextes à faibles ressources.

## 3. Méthode proposée

Nous proposons un cadre efficace de reconnaissance des tons pour les langues tonales à faibles ressources basé sur la pondération dynamique des couches dans les modèles de parole auto-supervisés.

## 3.1. Formulation du problème

Étant donnée une séquence de parole d'entrée x = (x<sub>1</sub>, . . . , x<sub>T</sub> ), la reconnaissance de ton vise à prédire la séquence de tons y = (y<sub>1</sub>, . . . , y<sub>L</sub>), où T et L désignent les longueurs des séquences de parole et de ton. Chaque ton est tiré d'un inventaire fini (par exemple, haut, moyen, bas pour Yoruba).

Soit f<sub>θ</sub>(x) un modèle auto-supervisé pré-entraîné produisant une hiérarchie de représentations cachées H = {h<sup>0</sup>, h<sup>1</sup>,..., h<sup>N</sup> }, avec h<sup>i</sup> ∈ R<sup>T′×d</sup>. Les approches conventionnelles utilisent généralement la couche finale h<sup>N</sup> pour les tâches en aval. Nous apprenons plutôt une fonction g<sub>ϕ</sub>(H) qui calcule une combinaison pondérée de toutes les couches pour obtenir h<sub>combined</sub> ∈ R<sup>T′×d</sup> (Yang et al., 2024), optimisée pour la reconnaissance des tons. L'objectif d'entraînement minimise le taux d'erreur de ton (TER) :

p02-01.png

où ŷ est la séquence tonale prédite dérivée de h<sub>combined</sub>.

## 3.2. SSA-HuBERT

Les expériences sont menées en utilisant SSA-HuBERT (Caubrière et Gauthier, 2024), une variante de HuBERT (Hsu et al., 2021) pré-entraînée sur près de 60 000 heures de parole non étiquetée provenant de 21 langues africaines et dialectes. Le modèle suit la configuration de base HuBERT avec 12 couches transformeur et 90 M de paramètres. L'entraînement implique deux itérations de prédiction masquée utilisant des pseudo-étiquettes basées sur des clusters, permettant au réseau d'apprendre à la fois les régularités acoustiques et phonétiques. Son pré-entraînement centré sur l'Afrique offre une forte couverture des motifs prosodiques et phonologiques pertinents pour les langues tonales, ce qui le rend bien adapté à notre tâche.

## 3.3. Architecture du modèle

L'architecture proposée (Figure 1) comprend trois composants : l'encodeur SSA-HuBERT pré-entraîné, un module de pondération dynamique des couches et un décodeur RNN bidirectionnel entraîné avec une perte CTC.

## 3.3.1. Combinaison pondérée des couches

Suivant la méthodologie SUPERB (Yang et al., 2024), chaque représentation de couche h<sup>i</sup> reçoit un poids entraînable w<sub>i</sub>, produisant une somme pondérée :

p03-01.png

Les poids sont normalisés à l'aide d'une fonction softmax :

p03-02.png

où λ<sub>i</sub> sont des paramètres entraînables et T est une température contrôlant la netteté. Les valeurs T inférieures mettent l'accent sur quelques couches dominantes, tandis que les valeurs T supérieures encouragent des combinaisons plus larges. Ce mécanisme permet au modèle d'identifier automatiquement les couches les plus informatives pour les indices de tonalité, offrant à la fois interprétabilité et efficacité.

## 3.3.2. Décodeur RNN bidirectionnel

La représentation combinée h<sub>combined</sub> est transmise à travers un RNN bidirectionnel avec des unités GRU pour capturer les dépendances contextuelles dans les deux directions temporelles. Les états cachés en avant et en arrière sont concaténés et transmis à une couche de projection linéaire qui produit des logits de classe tonale. Cette structure modélise efficacement la nature suprasegmentale du ton en intégrant des informations contextuelles voisines.

## 3.3.3. Classification temporelle connexionniste

Le décodeur est entraîné avec la Classification Temporelle Connectionniste (CTC) (Graves et al., 2006), qui aligne les séquences de tons sans segmentation explicite. CTC gère naturellement les entrées de longueur variable, autorise les symboles vides pour les trames non tonales et élimine le besoin de ressources d'alignement manuel. La perte d'entraînement est définie comme :

p03-03.png

où p(y|h<sub>combined</sub>) dénote la vraisemblance marginale de la séquence cible. Lors de l'inférence, les séquences de tons sont obtenues à l'aide du décodage par recherche en faisceau pour identifier l'alignement le plus probable.

Cette architecture optimise conjointement l'exactitude de la prédiction de ton et l'efficacité computationnelle. La pondération dynamique des couches exploite les couches les plus informatives tout en évitant le coût d'entraînement d'un modèle distinct pour chaque couche.

## 4. Expériences

Cette section détaille les ensembles de données, les configurations d'entraînement et les résultats utilisés pour évaluer notre approche de pondération dynamique des couches pour la reconnaissance des tons dans les langues tonales à faibles ressources.

## 4.1. Jeux de données

Des expériences ont été menées sur le yoruba et le yemba, deux langues africaines tonales différant par la disponibilité des ressources. Le yoruba fournit environ 4 h de données étiquetées, tandis que le yemba n'offre que 47 min, ce qui permet une évaluation dans des conditions progressivement contraintes.

## 4.1.1 Ensemble de données Yoruba

Nous avons utilisé le corpus Yoruba de Gutkin et al. (2020), contenant 4 h de parole enregistrée à 48 kHz par 36 locuteurs masculins et féminins. Conçu à l'origine pour la synthèse vocale de texte et l'ASR, il a été adapté pour la reconnaissance des tons grâce à une syllabification automatique (van Niekerk et Barnard, 2012) et à l'extraction des tons de chaque syllabe. Le Yoruba possède trois tons : haut ( ́ ), moyen (non marqué), et bas ( ̀ ). Des vérifications manuelles ont confirmé l'exactitude des tons. Après filtrage des énoncés de plus de 6 s et rééchantillonnage à 16 kHz, l’ensemble de données comprenait 3 223 énoncés (≈3,3 h).

## 4.1.2 Ensemble de données Yemba

Le corpus YembaTones (Kenfack Jeuguim et al., 2024) est un jeu de données annoté syllabe-ton qui a été conçu pour l'analyse du ton. Il comprend 3 420 enregistrements (47 min) de 11 locuteurs natifs (4 hommes, 7 femmes) couvrant 344 mots disposés en 149 ensembles tonaux minimaux. Les enregistrements ont été réalisés à 44,1 kHz et annotés manuellement avec des fichiers Praat TextGrid, vérifiés par des linguistes. Après rééchantillonnage à 16 kHz et nettoyage, nous avons conservé 2 012 énoncés. Le prétraitement a utilisé le YembaTones Toolkit open source. Ce jeu de données représente un contexte extrêmement peu doté, servant de banc d'essai pour évaluer la robustesse des méthodes sous une supervision minimale.

p04-01.png

Figure 1 : Modèle de reconnaissance de ton proposé. Les représentations de couches de SSA-HuBERT sont pondérées dynamiquement, combinées et traitées par un RNN bidirectionnel avec décodage CTC.

## 4.2. Métrique d'évaluation

La performance du modèle a été mesurée à l'aide du taux d'erreur de ton (TER), calculé comme la distance de Levenshtein normalisée entre les séquences de tons prédites et de référence :

p04-02.png

où I, D et S représentent les insertions, les suppressions et les substitutions, et N désigne la longueur de référence.

## 4.3. Détails de la mise en œuvre

Tous les modèles ont été mis en œuvre avec SpeechBrain (Ravanelli et al., 2021). Les représentations ont été extraites des 13 couches SSA-HuBERT (y compris le plongement d'entrée). Sauf indication contraire, la température a été fixée à T = 1,0. Le décodeur a utilisé des unités GRU bidirectionnelles. L'entraînement a utilisé l'optimiseur d'Adam avec un planificateur adaptatif (taux d'apprentissage initial 1,0, diminué de 0,8 lorsqu'aucune amélioration n'a été observée). Les modèles ont été entraînés pendant 50 époques avec une taille de lot de 2 sur un seul GPU NVIDIA V100.

## 4.4. Procédure d'entraînement

Dans toutes les expériences, l'encodeur SSA-HuBERT a été finement ajusté de bout en bout conjointement avec les poids de couche dynamique et le décodeur BiRNN ; aucune couche n'a été figée. L'audio a été normalisé et rééchantillonné à 16 kHz. Pour améliorer la robustesse, nous avons appliqué une augmentation de données : (i) le bruit additif de MUSAN (RSB 5–15 dB) (Ko et al., 2017), (ii) le masquage temporel et la déformation (Park et al., 2019), et (iii) la perturbation de la hauteur tonale (±5 %) pour préserver les motifs tonals. Le TER de validation a été suivi à chaque époque, et l'arrêt anticipé (patience = 1) a conservé le meilleur point de contrôle. Nous avons également surveillé l'évolution des poids de couche pour analyser comment l'importance de la couche s'est développée pendant l'entraînement pour chaque langue.

## 4.5 Performance sur une seule couche

Pour identifier les couches qui encodent l'information tonale le plus efficacement, nous avons d'abord entraîné un modèle distinct pour chaque couche SSA-HuBERT.

## 4.5.1. Yoruba

La figure 2 montre le TER par couche. Les couches intermédiaires (6–9) ont obtenu des résultats significativement meilleurs que les couches précoces et tardives. La couche 8 a obtenu le TER le plus bas (12,84 %), tandis que la couche finale a atteint 15,66 %, correspondant à une différence relative de 21,8 %. Cette tendance en forme de U indique que les indices tonaux sont mieux capturés dans les représentations intermédiaires, tandis que les couches supérieures privilégient les informations linguistiques de plus haut niveau.

p05-01.png

Figure 2 : Performance TER à travers les couches de SSA-HuBERT pour le Yoruba. Les couches intermédiaires (6–9) surpassent les couches précoces et tardives.

## 4.5.2. Yemba

Comme le montre la figure 3, l’ensemble de données Yemba affiche un schéma similaire mais plus irrégulier. La couche 7 a obtenu le meilleur TER (25,37 %), tandis que la dernière couche a atteint 30,04 %, soit une différence relative de 18,5 %. Cette plus grande variabilité reflète probablement le plus petit ensemble de données, mais la tendance de la performance supérieure de la couche intermédiaire reste cohérente.

## 4.6. Résultats de la pondération dynamique des couches

Le tableau 1 compare la pondération dynamique par rapport à la couche de référence et aux meilleures couches individuelles. Pour le yoruba, la sélection dynamique a atteint un TER de 12,46 %, surpassant la référence (15,66 %) de 20,4 % en valeur relative et la meilleure couche unique (12,84 %) de 3,0 %. Pour le yemba, le TER est passé de 30,04 % à 25,29 %, soit une amélioration relative de 15,8 %. Ces résultats confirment que la combinaison dynamique des couches surpasse systématiquement la sélection statique.

p05-02.png

Figure 3 : TER à travers les couches de SSA-HuBERT pour le Yemba. Les couches intermédiaires surpassent la dernière couche malgré la petite taille des données.

Tableau 1 : TER (%) pour des configurations sélectionnées à couche unique et une pondération dynamique des couches. Les résultats complets par couche sont présentés dans les Figures 2 et 3.

p05-03.png

∗ Ajustement fin standard de bout en bout utilisant la sortie de la dernière couche du transformeur (Couche 12), comme c'est conventionnel dans les systèmes basés sur HuBERT.

## 4.7 Répartition du poids par couche

La figure 4 illustre les poids de couche appris. Le yoruba montre une forte concentration sur les couches moyennes (6–9), avec des pics aux couches 6 (0,1474) et 8 (0,1265). La couche 12 contribue également modérément (0,1058). Le yemba affiche une distribution plus équilibrée, attribuant un poids à la fois aux couches précoces (0, 5) et intermédiaires (6, 7). Ces motifs distincts reflètent l'adaptation aux structures de signaux spécifiques à la langue et à la taille des jeux de données.

## 4.8. Efficacité de calcul

Un avantage clé de l'approche proposée est l'efficacité computationnelle. Nous avons comparé la pondération dynamique avec la référence statique à couche unique, où un modèle distinct est entraîné pour chacune des 13 couches.

## 4.8.1. Temps d'entraînement

Le tableau 2 présente la comparaison du temps d'entraînement. Pour le yoruba, l'entraînement de 13 modèles monocouche indépendants a pris 37,05 h au total, tandis que le modèle de pondération dynamique a terminé l'entraînement en 3,33 h, réduisant le temps de 91,0%. Pour le yemba, le temps d'entraînement est passé de 28,6 h à 2,22 h, ce qui représente une réduction de 92,2%. Ces résultats confirment que la pondération dynamique des couches améliore sensiblement l'efficacité de l'entraînement sans compromettre l'exactitude.

p06-01.png

p06-02.png

Figure 4 : Distributions des poids de couche normalisées pour le Yoruba et le Yemba.

Tableau 2 : Comparaison du temps d'entraînement (heures) entre les approches statiques et dynamiques.

p06-03.png

## 4.8.2. Mémoire et stockage

Les deux approches ont utilisé environ 60 % de la mémoire GPU. Cependant, la configuration statique nécessitait 13 modèles séparés (≈6,1 Go au total), tandis que le modèle dynamique n'en nécessitait qu'un seul (468 Mo), ce qui a permis une réduction de 92,3 % de l'espace de stockage. Ces économies permettent des expérimentations à grande échelle, même sur du matériel modeste, soutenant ainsi la recherche à faibles ressources.

## 4.9. Analyse des erreurs

La figure 5 compare les métriques d'erreur entre les modèles statiques et dynamiques. Pour le yoruba, la pondération dynamique réduit les erreurs de suppression de 20,3 % et les erreurs de substitution de 22,5 %, améliorant globalement le TER de 20,4 % en valeur relative. Pour le Yemba, les erreurs de suppression diminuent de 54,5 %, et le taux d'erreur de phrase chute de 20,5 %. Dans les deux langues, l'exactitude spécifique au ton s'est améliorée, en particulier pour les tons moyens (Yoruba : 88,80 %→91,92 % ; Yemba : 69,40 %→77,60 %). Ces résultats confirment que la pondération dynamique des couches améliore la modélisation de la transition tonale et réduit les erreurs de reconnaissance courantes.

## 5. Discussion

## 5.1 Validation et points forts méthodologiques dans un contexte de ressources limitées

Notre conception expérimentale cible intentionnellement les conditions les plus difficiles pour la reconnaissance des tons dans les langues africaines. Le choix de deux langues à faibles ressources (Yoruba: 4 heures; Yemba: 47 minutes) fournit un scénario de validation rigoureux et réaliste pour les contextes linguistiques africains typiques. Plutôt que de s'appuyer sur des langues bien dotées, la réduction progressive des données disponibles sert de test de résistance qui met en évidence la robustesse de notre méthode dans des conditions de plus en plus rares de données.

La forte performance de l'approche de combinaison de couches pondérées utilisant seulement 47 minutes de parole Yemba confirme son adéquation pour la majorité des langues africaines, qui manquent généralement de corpus étendus. Cette validation est essentielle car elle s’aligne sur la situation réelle de la recherche sur les langues tonales sur le continent, où les données annotées sont minimes. L'inclusion de langues bien dotées en ressources aurait réduit la validité écologique de notre évaluation, la détournant du véritable défi des ressources limitées que nous visons à aborder.

De plus, le contraste entre le jeu de données Yemba de mots isolés et le jeu de données Yoruba de parole continue renforce la robustesse de notre validation. La capacité de notre approche à bien fonctionner dans ces conditions variées démontre que la technique de combinaison de couches pondérées généralise efficacement à la fois à la reconnaissance de ton au niveau du mot et à la reconnaissance de ton en parole continue, ce qui est essentiel pour un déploiement large à travers les langues africaines.

p07-01.png

Figure 5 : Analyse des métriques d'erreur : sélection dynamique vs. statique de couches dans la reconnaissance du ton en yoruba et en yemba. Métriques : TER (taux d'erreur de ton), SER (taux d'erreur de phrase), INS (Insertions), DEL (Suppressions), SUB (Substitutions), et précisions par ton (HT, MT, LT).

## 5.2. Accessibilité computationnelle pour la recherche sous contraintes de ressources

Les gains significatifs en efficacité computationnelle, avec une réduction de plus de 90 % du temps d'entraînement et de 92,3 % des besoins en stockage, rendent notre méthode particulièrement accessible pour les chercheurs disposant de ressources limitées. Une telle efficacité permet une plus large participation au développement de la technologie de la parole pour les langues sous-représentées et abaisse les barrières d'entrée pour les institutions ayant une capacité de calcul modeste. Cette accessibilité est une étape cruciale vers une participation équitable à la recherche et un développement durable des technologies de la parole en Afrique.

## 5.3 Limites et orientations futures

Bien que notre étude sur le yoruba et le yemba fournisse des preuves convaincantes de l'efficacité de la combinaison de couches pondérées dans des contextes tonaux à faibles ressources, elle reste limitée en termes de couverture linguistique. Les travaux futurs devraient viser à étendre cette analyse à un éventail plus large de langues africaines à mesure que des ensembles de données communautaires deviennent disponibles.

De plus, notre utilisation d'un paramètre de température fixe (T = 1,0) simplifie le modèle et pourrait être optimisée pour des gains supplémentaires. L'étude d'un encodeur figé, où seuls les poids des couches et le décodeur BiRNN sont appris tandis que les paramètres SSA-HuBERT restent fixes, aiderait à démêler la contribution de la pondération des couches de l'adaptation de l'encodeur. Des stratégies alternatives telles que la moyenne uniforme, l'attention par couche, la sélection clairsemée top-K et la concaténation avec réduction de dimensionnalité méritent une étude.

Nous avons privilégié les poids scalaires appris pour leur surcharge minimale de paramètres et leur interprétabilité dans des contextes peu dotés. Comparer ces approches est une direction importante pour les travaux futurs.

## 6. Conclusion

Cette étude a examiné la spécialisation des couches dans les modèles de parole auto-supervisés pour la reconnaissance des tons dans les langues tonales à faibles ressources. En utilisant l'approche de combinaison de couches pondérées de Yang et al (2024), nous avons mené la première analyse systématique de la façon dont les différentes couches de SSA-HuBERT encodent l'information tonale pour les langues africaines, en nous concentrant sur le yoruba et le yemba.

Nos résultats montrent que les couches intermédiaires de SSA-HuBERT capturent l'information tonale plus efficacement que les couches inférieures ou supérieures. L'approche de combinaison pondérée a permis une amélioration relative du taux d'erreur de ton (TER) de 20,4 % et de 15,8 % par rapport aux références de la dernière couche pour le yoruba et le yemba, respectivement, tout en réduisant les exigences de calcul de plus de 90 % par rapport à l'entraînement d'un modèle distinct pour chaque couche.

L'analyse des poids appris a révélé des tendances spécifiques à la langue : le yoruba favorisait les couches intermédiaires, tandis que le yemba présentait une distribution plus uniforme entre les couches précoces et intermédiaires. Ces résultats soulignent à la fois l'adaptabilité des méthodes de combinaison de couches pondérées et la nature dépendante de la langue de la représentation du ton dans les modèles auto-supervisés.

Le plus notable est que les résultats en Yemba, obtenus avec seulement 47 minutes de données d'entraînement, démontrent que notre approche est viable pour les environnements extrêmement limités en ressources, caractéristiques de la recherche sur les langues africaines. L'efficacité computationnelle spectaculaire de la méthode la rend accessible aux groupes de recherche disposant d'une infrastructure limitée, ouvrant la voie à une reconnaissance tonale évolutive dans des centaines de langues tonales africaines sous-représentées.

Dans l'ensemble, ce travail établit une base pratique pour la reconnaissance du ton explicable et efficace dans des contextes à ressources limitées. Son adaptabilité à travers les types de parole (isolés versus continus) et les systèmes tonals la positionne comme une solution prometteuse pour les futures initiatives de technologies du langage en Afrique.

Les recherches futures devraient porter sur l'extension communautaire des ensembles de données, l'optimisation de la température et l'exploration de stratégies avancées de combinaison de couches pour améliorer encore les performances dans des environnements limités en ressources.

## Notes

1 https://github.com/germes96/YembaTones-Toolkit

## 7. Références bibliographiques

Oliver Adams, Trevor Cohn, Graham Neubig, and Alexis Michaud. 2017. Phonemic transcription of low-resource tonal languages. In Proceedings of the Australasian Language Technology Association Workshop 2017, pages 53–60, Brisbane, Australia.

Alexei Baevski, Yuhao Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In Advances in Neural Information Processing Systems, volume 33, pages 12449–12460. Curran Associates, Inc.

S.G.B. Bengono OBIANG, Paulin Melatagia Yonta, Norbert Tsopze, Jean-Francois Bonastre, and Tania Jimenez. 2024. Improving tone recognition performance using wav2vec 2.0-based learned representation in yoruba, a low-resourced language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 1(1).

Antoine Caubrière and Elodie Gauthier. 2024. Africa-centric self-supervised pre-training for multilingual speech representation in a sub-saharan context.

Charles Chen, Razvan C. Bunescu, Li Xu, and Chang Liu. 2016. Tone classification in mandarin chinese using convolutional neural networks. In Interspeech.

Mingming Chen, Zhanlei Yang, and Wen-Ju Liu. 2014. Deep neural networks for mandarin tone recognition. pages 1154–1158.

Sanyuan Chen, Chengyi Wang, Zhengyang Chen, Yu Wu, Shujie Liu, Zhuo Chen, Jinyu Li, Naoyuki Kanda, Takuya Yoshioka, Xiong Xiao, Jian Wu, Long Zhou, Shuo Ren, Yanmin Qian, Yao Qian, Jian Wu, Michael Zeng, Xiangzhan Yu, and Furu Wei. 2022. Wavlm: Large-scale self-supervised pre-training for full stack speech processing. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 30:3451–3460.

Wojciech Chmiel, Joanna Kwiecień, and Kacper Motyka. 2023. Saliency map and deep learning in binary classification of brain tumours. Sensors, 23(9).

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alexander Gutkin, Işın Demirşahin, Oddur Kjartansson, Clara Rivera, and Kọ́lá Túbọ̀sún. 2020. Developing an Open-Source Corpus of Yoruba Speech. In Proceedings of Interspeech 2020, pages 404–408, Shanghai, China. International Speech and Communication Association (ISCA).

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdel rahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 29:3451–3460.

Marc Sturm Kenfack Jeuguim, Paulin Melatagia Yonta, and Etienne Sandembouo. 2024. Yembatones: A syllable-tone annotated dataset for speech recognition and prosodic analysis of the yemba language. Data in Brief, 52:109860.

Tom Ko, Vijayaditya Peddinti, Daniel Povey, Michael L. Seltzer, and Sanjeev Khudanpur. 2017. A study on data augmentation of reverberant speech for robust speech recognition. In 2017 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5220–5224.

Tuan Anh Le, Maximilian Igl, Tom Rainforth, Tom Jin, and Frank Wood. 2018. Auto-encoding sequential monte carlo. In 6th International Conference on Learning Representations, ICLR 2018, Vancouver, BC, Canada, April 30 - May 3, 2018, Conference Track Proceedings. OpenReview.net.

Xu Li, Zhang Wenle, Zhou Ning, Lee Chaoyang, Li Yongxin, Chen Xiuwu, and Zhao Xiaoyan. 2006. Mandarin chinese tone recognition with an artificial neural network. Journal of Otology, 1(1):30–34.

Loren Lugosch and Vikrant Singh Tomar. 2018. Tone recognition using lifters and ctc. In Interspeech.

Odetunji Ajadi Odejobi. 2008. Recognition of tones in yorùbá speech: Experiments with artificial neural networks. In Speech, Audio, Image and Biomedical Signal Processing using Neural Networks.

Daniel S. Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D. Cubuk, and Quoc V. Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. In Interspeech 2019. ISCA.

Mirco Ravanelli, Titouan Parcollet, Peter Plantinga, Aku Rouhe, Samuele Cornell, Loren Lugosch, Cem Subakan, Nauman Dawalatabad, Abdelwahab Heba, Jianyuan Zhong, Ju-Chieh Chou, Sung-Lin Yeh, Szu-Wei Fu, Chien-Feng Liao, Elena Rastorgueva, François Grondin, William Aris, Hwidong Na, Yan Gao, Renato De Mori, and Yoshua Bengio. 2021. SpeechBrain: A general-purpose speech toolkit. arXiv preprint arXiv:2106.04624.

Neville Ryant, Jiahong Yuan, and Mark Liberman. 2014. Mandarin tone classification without pitch tracking. In 2014 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 4868–4872.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised pre-training for speech recognition. In Interspeech 2019, pages 3465–3469.

Daniel R. van Niekerk and Etienne Barnard. 2012. Tone realisation in a yorùbá speech recognition corpus. In Proc. 3rd Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU 2012), pages 54–59.

Pascal Vincent, Hugo Larochelle, Isabelle Lajoie, Yoshua Bengio, and Pierre-Antoine Manzagol. 2010. Stacked denoising autoencoders: Learning useful representations in a deep network with a local denoising criterion. J. Mach. Learn. Res., 11:3371–3408.

Shu-wen Yang, Heng-Jui Chang, Zili Huang, Andy T. Liu, Cheng-I Lai, Haibin Wu, Jiatong Shi, Xuankai Chang, Hsiang-Sheng Tsai, Wen-Chin Huang, Tzu-hsun Feng, Po-Han Chi, Yist Y. Lin, Yung-Sung Chuang, Tzu-Hsien Huang, WeiCheng Tseng, Kushal Lakhotia, Abdelrahman Mohamed, Shang-Wen Li, Shinji Watanabe, and Hung-yi Lee. 2024. A large-scale evaluation of speech foundation models. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 32:2884–2899.
