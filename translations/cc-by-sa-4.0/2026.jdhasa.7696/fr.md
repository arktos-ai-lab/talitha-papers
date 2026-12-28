> Machine translation (fr) of "Beyond the Feature: Comparing Spectral, Cepstral, and Self-Supervised Representations for Sesotho Tone Classification, and What It Means for a Southern African Methodological Commons" by Tshepo Mashishi, Makhamisa Senekane, Mpho Primus, https://upjournals.up.ac.za/index.php/dhasa/article/view/7696, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

Tshepo Mashishi, Makhamisa Senekane, Mpho Primus

**Affiliations**  
Beyond the Feature: Comparing Spectral, Cepstral, and Self-Supervised  
Representations for Sesotho Tone Classification, and What It Means  
for a Southern African Methodological Commons  
Tshepo Mashishi  
Makhamisa Senekane  
Mpho Primus  
Institute for Artificial  
Institute for Artificial  
SARChI Chair in Big Data and the  
Intelligence Systems,  
Intelligence Systems,  
Social Sciences  
University of Johannesburg,  
University of Johannesburg,  
University of Johannesburg  
South Africa  
South Africa,  
South Africa  
  
  


## Résumé

Le sesotho, une langue bantoue du sud parlée par environ 5,6 millions de personnes en Afrique du Sud et au Lesotho, utilise un système binaire de tonalité haute/basse pour distinguer les significations des mots et les formes grammaticales (par exemple, la personne du sujet d'un verbe), un système que la plupart des technologies de la parole et du langage ne sont pas conçues pour reconnaître. Cet article rapporte une comparaison contrôlée de quatre paradigmes d'extraction de caractéristiques pour la classification automatique des tons du sesotho – les caractéristiques spectrales par transformée de Fourier rapide (FFT), un pipeline acoustique Librosa, les coefficients cepstraux de fréquence de Mel (MFCC), et les plongements auto-supervisés Wav2Vec2 – chacun évalué avec cinq classifieurs sur 4 056 segments de syllabes de 15 locuteurs, dont 1 278 portent des étiquettes de tons d'experts. L'évaluation utilise une division disjointe des locuteurs : 11 locuteurs pour l'entraînement et quatre locuteurs mis de côté (297 syllabes) pour les tests. Un ensemble de caractéristiques MFCC de 156 dimensions associé à un réseau neuronal obtient le meilleur résultat (F1 = 0,9190, ROC-AUC = 0,9583), devant un ensemble de caractéristiques FFT de 24 dimensions (F1 = 0,8718, ROC-AUC = 0,9358), Wav2Vec2 (F1 = 0,7966, ROC-AUC = 0,8938) et la ligne de base Librosa (F1 = 0,6916, ROC-AUC = 0,7740). Le classement tient lorsque les classificateurs sont choisis par validation croisée plutôt que sur l'ensemble de tests. La dimensionnalité des caractéristiques à elle seule ne prédit pas les performances: l'ensemble FFT à 24 dimensions surpasse l'ensemble Wav2Vec2 à 776 dimensions et suit MFCC de 0,047 F1. La représentation des caractéristiques compte plus que le classifieur : l'écart entre les meilleurs et les pires ensembles de caractéristiques (0,227 F1) dépasse la dispersion des classifieurs au sein de tout ensemble de caractéristiques (0,041 - -0,072). Une extraction MFCC antérieure manquait de caractéristiques pour la plupart des syllabes ; les résultats rapportés ici utilisent une extraction corrigée. Au-delà de ces résultats, nous situons le travail dans le cadre de l'appel de la Digital Humanities Association of Southern Africa pour des communs méthodologiques, en faisant valoir que l'évaluation comparative reproductible et à faibles ressources de ce type est une forme de construction d'infrastructure pour la justice linguistique dans la région.

## 1 Introduction

## 1.1 Contexte et motivation

Le sesotho distingue les tons Haut (H) et Bas (L) au niveau de la syllabe, de sorte que des séquences segmentales identiques peuvent porter des significations différentes en fonction uniquement du motif de hauteur (Mohasi et al., 2011; Wissing et Roux, 2017). Il ne s’agit pas d’un détail phonétique périphérique : le sesotho utilise le ton pour transmettre un sens lexical et grammatical (Wissing et Roux, 2017). La signification grammaticale fait ici référence aux informations morphosyntaxiques portées par le ton plutôt que par les segments : comme dans de nombreuses langues bantoues, le ton marque des catégories telles que le temps et la polarité (Nurse, 2008), et dans le sesotho, le ton sur un accord de sujet, par exemple, sépare les sujets de la deuxième personne des sujets de la troisième personne dans des questions par ailleurs identiques (o batlang? versus ó batlang?; Wissing et Roux, 2017). Pour la reconnaissance automatique de la parole, la synthèse vocale de texte et les technologies d'apprentissage des langues, ne pas modéliser le ton signifie ne pas modéliser le sens. Pourtant, les langues tonales africaines restent nettement sous-desservies par la recherche sur les technologies de la parole et du langage par rapport à leur nombre de locuteurs (Besacier et al., 2014; Davel et Barnard, 2008; Joshi et al., 2020), une disparité que de récents audits à grande échelle du domaine du TALN ont directement quantifié (Joshi et al., 2020).

Cette asymétrie est également un problème des humanités numériques (DH), et non seulement un problème d'ingénierie. Les systèmes d'apprentissage automatique ne sont pas des instruments neutres : les représentations qu'ils apprennent, les corpus sur lesquels ils sont entraînés et les langues pour lesquelles ils sont conçus encodent des hypothèses sur les formes de parole et de communication qui méritent d'être modélisées (Birhane et al., 2022 ; Benjamin, 2019). Lorsqu'une langue est numériquement sous-dotée, l'absence d'outils sensibles à la tonalité est elle-même une forme d'exclusion que la pratique computationnelle et archivistique peut soit renforcer, soit commencer à corriger (Risam, 2019). Cet article traite une comparaison technique des méthodes d'extraction de caractéristiques comme une contribution à ce projet plus large : établir, avec une rigueur reproductible, quelles représentations de la parole Sesotho portent effectivement des informations discriminantes de ton, afin que les futurs outils n'aient pas à deviner.

## 1.2 Objectif et questions de recherche

Cette étude compare systématiquement les méthodes d'extraction de caractéristiques et les modèles d'apprentissage automatique pour la classification binaire automatique des tons du sesotho, en se demandant : quelle méthodologie d'extraction de caractéristiques offre la meilleure performance pour la prédiction des tons du sesotho, et cet optimum dépend-il de la dimensionnalité des caractéristiques ou de la sophistication du modèle ? Quatre paradigmes sont comparés : (1) FFT, une technique traditionnelle du domaine fréquentiel capturant la structure harmonique ; (2) un pipeline acoustique Librosa extrayant les statistiques de la hauteur, de l'énergie et du centroïde spectral ; (3) MFCC, des coefficients cepstraux motivés perceptuellement ; et (4) Wav2Vec2, des plongements de parole profonds auto-supervisés (Baevski et al., 2020). Chaque représentation est évaluée avec les mêmes cinq classifieurs, choisis pour couvrir des paradigmes de modélisation distincts : la régression logistique (linéaire), la forêt d'arbres décisionnels (ensemble baggé), une machine à vecteurs de support avec noyau RBF (basée sur les noyaux), XGBoost (arbres boostés par gradient), et un perceptron multicouche (réseau de neurones artificiels). Cette conception sépare l'effet de la représentation des caractéristiques de l'effet du classifieur.

## 1.3 Contributions

Nous distinguons trois affirmations. Elles sont liées, mais elles ne sont pas interchangeables, et elles portent des niveaux de soutien différents.

Principale contribution (technique). Une comparaison contrôlée, sans chevauchement de locuteurs, de quatre représentations et cinq classifieurs pour la classification H/L du sesotho. Sa principale conclusion est qu'une représentation MFCC de 156 dimensions, après correction de son extraction, donne la meilleure performance sur les données réservées à cette échelle, avec une représentation spectrale de 24 dimensions juste derrière. La comparaison est nouvelle pour le sesotho : nous ne connaissons aucune étude antérieure qui évalue les caractéristiques spectrales classiques par rapport aux plongements pré-entraînés pour une langue bantoue du Sud (Section 2). La preuve la plus proche de reconnaissance de ton provient du yoruba, où les caractéristiques Wav2Vec2 ont amélioré la reconnaissance de ton sous une tâche et une métrique différentes (Bengono Obiang et al., 2024). Notre résultat est donc un nouveau benchmark, pas une réplication.

Contribution secondaire (reproductibilité). Le protocole est spécifié en détail suffisant pour le relancer : la division, les grilles d'hyperparamètres, les graines et les définitions de caractéristiques sont données, et le code et les journaux d'exécution sont disponibles sur demande. Cela soutient la comparabilité.

Cadre (Humanités numériques). Nous soutenons que des bancs d'essai de ce type contribuent à des communs méthodologiques pour les langues d'Afrique australe. Les expériences motivent cette position mais ne l'établissent pas.

## 1.4 Propositions de recherche

Trois propositions, fondées sur la théorie phonétique et l'apprentissage automatique, guident l'analyse :

P1 (Supériorité dans le domaine des fréquences). Les méthodes du domaine fréquentiel (FFT, MFCC) surpasseront le pipeline Librosa orienté vers le domaine temporel, car les distinctions tonales sont fondamentalement des phénomènes de fréquence.

P2 (Compétitivité en apprentissage profond). Wav2Vec2, via l'apprentissage par transfert à partir d'un pré-entraînement à grande échelle, produira des résultats compétitifs avec les caractéristiques artisanales traditionnelles, même sur un ensemble étiqueté modeste.

P3 (Parcimonie des caractéristiques). La dimensionnalité des caractéristiques ne corrélera pas directement avec la performance de la classification ; une représentation concise capturant les indices tonaux essentiels peut surpasser les espaces de caractéristiques plus vastes.

## 2 Travaux connexes

## 2.1 Le ton dans les langues bantoues

Les langues bantoues présentent des systèmes tonaux allant du binaire aux inventaires complexes à plusieurs niveaux (Doke, 1992; Doke et Cole, 1961). Le ton n'est pas purement lexical : le ton grammatical (morphologique) marque le temps, l'aspect, le mode et la polarité dans la conjugaison du verbe (Nurse, 2008). Le système binaire H/L du sesotho est relativement simple au sein de la famille des Langues bantoues, mais la modélisation informatique reste compliquée par la propagation des tons et la variation dépendante du contexte (Mohasi et al., 2011; Mixdorff et al., 2011; Mohasi, 2015). Les travaux linguistiques antérieurs ont modélisé la prosodie du sesotho en utilisant le modèle de Fujisaki et l'ont comparé à la modélisation à base de HMM (Mohasi, 2015; Mohasi et al., 2014); des langues bantoues apparentées ont été étudiées pour la relation entre le ton et la hauteur tonale en sepedi (Barnard et Zerbian, 2010) et l'effet du marquage du ton sur la compréhension de la lecture en setswana (Pule et Theledi, 2023). L'effort computationnel le plus directement pertinent, un algorithme de labellisation des tons du sesotho à base de règles (Raborife et al., 2015), visait l'annotation plutôt que la classification par apprentissage automatique. Aucune étude publiée, à notre connaissance, n'a comparé systématiquement plusieurs paradigmes d'extraction de caractéristiques – allant du traitement classique du signal à l'apprentissage profond auto-supervisé – pour la classification des tons du sesotho dans le cadre d'un protocole d'évaluation contrôlé, ni évalué les caractéristiques spectrales classiques par rapport aux plongements pré-entraînés pour une langue bantoue du Sud. Cet écart motive la comparaison actuelle.

## 2.2 Extraction de caractéristiques pour la reconnaissance du ton

Analyse spectrale. La Transformée de Fourier Rapide décompose un signal dans le domaine temporel x(n) en composantes fréquentielles via la Transformée de Fourier Discrète :

p03-01.png

où X(k) est la représentation dans le domaine de la fréquence, N le nombre d'échantillons, k l'indice de fréquence et j l'unité imaginaire. Le spectre de magnitude |X(k)| révèle la fréquence fondamentale (F0) et ses harmoniques, qui sont en corrélation directe avec la hauteur perçue et donc la catégorie tonale (Rabiner et Juang, 1993). Le centroïde spectral, le roll-off spectral, la planéité et le rapport harmonique-bruit dérivés de l'analyse FFT ont été appliqués à des tâches de reconnaissance de locuteurs, d'émotions et de phonèmes et, pour la classification des tons en particulier, les rapports d'énergie harmonique fournissent une représentation compacte de la forme spectrale (Davis et Mermelstein, 1980). Les algorithmes d'extraction de la hauteur tonale vont de l'autocorrélation et de YIN, en passant par le YIN probabiliste (PYIN), qui utilise des modèles de Markov cachés pour suivre la hauteur tonale à travers les transitions de voisement, à des approches d'apprentissage profond telles que CREPE (Rabiner et Juang, 1993).

Analyse cepstrale. Les MFCC demeurent une norme de facto dans la reconnaissance de la parole et du locuteur en raison de leur encodage compact et perceptuellement motivé de l'enveloppe spectrale (Davis et Mermelstein, 1980). La transformation de l'échelle mel de la fréquence f (Hz) à la valeur mel m est

p03-02.png

L'extraction passe par la pré-emphase, le cadrage et le fenêtrage, le calcul du spectre de puissance FFT, l'application de la banque de filtres mel, la compression logarithmique et une transformation cosinus discrète pour décorréler les coefficients (Davis et Mermelstein, 1980). Les coefficients delta et delta-delta ajoutent une dynamique temporelle pertinente pour les contours de hauteur. Les MFCC sont parmi les extracteurs de caractéristiques qui ont été comparés pour la reconnaissance des tons dans les langues tonales africaines à faibles ressources telles que le yoruba (Bengono Obiang et al., 2024).

Représentations auto-supervisées. Wav2Vec2 apprend des représentations hiérarchiques de la parole à partir de formes d'onde brutes sans annotation linguistique, en utilisant un encodeur de caractéristiques convolutionnel, un réseau de contexte transformeur et un objectif de quantification contrastive pendant le pré-entraînement (Baevski et al., 2020). Parce qu'il ne nécessite que des données étiquetées limitées en aval, le pré-entraînement auto-supervisé est attrayant pour les langues sous-dotées (Baevski et al., 2020), et les variantes interlingues (XLSR, XLS-R) étendent cela aux langues non vues (Conneau et al., 2021). Pour les langues tonales africaines en particulier, les représentations basées sur Wav2Vec2 ont amélioré la reconnaissance tonale du yoruba malgré le pré-entraînement du modèle de base sur une parole principalement non tonale (Bengono Obiang et al., 2024).

## 2.3 Apprentissage automatique pour la classification des tons, et une note sur les communs méthodologiques

Les classifieurs supervisés – SVMs, arbres ensemblistes et réseaux de neurones artificiels – ont été appliqués à la reconnaissance des tons à travers les langues, l'optimisation des hyperparamètres par validation croisée étant particulièrement importante lorsque les données étiquetées sont rares (Cortes et Vapnik, 1995; Breiman, 2001). Ce qui est relativement rare, en TAL des langues africaines comme dans les humanités numériques plus largement, c'est le benchmarking croisé des méthodes sous un protocole fixe : la plupart des travaux publiés sur la reconnaissance des tons rapportent un seul pipeline plutôt qu'une comparaison contrôlée. Cela est important pour la conception de la DH d’un bien commun méthodologique: des méthodes et des cadres d’évaluation ouvertement articulés et partagés sur lesquels une communauté de chercheurs peut s’appuyer, plutôt que des pipelines isolés et non comparables (Risam, 2019). Une comparaison systématique et reproductible à travers les paradigmes de caractéristiques – du type rapporté ici – est un moyen concret pour que la recherche computationnelle et linguistique sur les langues d'Afrique australe converge vers une infrastructure partagée plutôt que de dupliquer des systèmes incompatibles ponctuels, dans l'esprit des appels à une pratique de recherche en IA participative et responsable (Birhane et al., 2022).

## 3 Méthodologie

## 3.1 Flux de travail expérimental

Le pipeline comporte sept étapes : (1) la segmentation en syllabes à partir des annotations Praat TextGrid (Boersma et Weenink, 2025) ; (2) le chargement de l'audio à 16 kHz mono (McFee et al., 2015) ; (3) l'assignation du genre du locuteur à partir de la hauteur tonale ; (4) l'extraction de caractéristiques par méthode ; (5) une division train/test disjointe des syllabes étiquetées par locuteur (Section 3.2), avec une standardisation des caractéristiques ajustée uniquement sur les données d'entraînement ; (6) l'ajustement des hyperparamètres par validation croisée en 5 plis groupés par locuteur ; et (7) le réajustement de la configuration sélectionnée sur les locuteurs d'entraînement, son évaluation sur les locuteurs mis de côté, et la prédiction des tons pour les syllabes non étiquetées. Les cinq classificateurs ont reçu des matrices de caractéristiques, des fractionnements et des plis de validation croisée identiques dans chaque méthode d'extraction de caractéristiques, de sorte que les différences observées sont attribuables à la représentation ou au classificateur plutôt qu'à l'échantillonnage.

## 3.2 Jeu de données

Les locuteurs et les enregistrements. Le corpus comprend des enregistrements de 15 locuteurs de sesotho d’héritage, âgés de 18 à 28 ans et parlant couramment plus d’une langue, dans trois régions d’Afrique du Sud (État libre, Soweto et Vaal), totalisant 540 fichiers audio: 29-31 fichiers pour chacun des 13 locuteurs, 60 pour le locuteur TL et 90 pour le locuteur NM (Annexe A, Tableau 3). Le genre des locuteurs a été attribué automatiquement à partir de la hauteur moyenne (masculin : 85–180 Hz ; féminin : 165–255 Hz), avec un vote majoritaire au niveau des fichiers. Douze locuteurs sont principalement classifiés comme féminins et trois (OR, PL, TL) comme masculins, et 83,2 % des syllabes sont classifiées comme féminines. Il s'agit de classifications basées sur la hauteur plutôt que sur des auto-déclarations, et nous les utilisons uniquement à des fins descriptives.

Conception de phrase. Le matériel phrastique a été conçu pour couvrir trois phénomènes tonaux (Raborife, 2022) : la propagation du ton haut au sein du syntagme clitique, en utilisant des radicaux de verbes polysyllabiques aux temps présent et futur ; des paires minimales lexicales et grammaticales, telles que les marqueurs de sujet de la troisième personne par rapport à la deuxième personne et le possessif par rapport au nom ; et l'insertion grammaticale du ton dans les formes impérative, négative, du parfait et subjonctive. Les radicaux de verbes monosyllabiques ont été exclus car leur comportement tonal est complexe (Khoali, 1991). Le corpus de 15 locuteurs utilise cet ensemble de phrases. La parole est lue plutôt que spontanée :

Les participants lisent des phrases affichées sur un écran, chacune avec son sens en anglais.

Syllabes et étiquettes. Les limites des syllabes ont été identifiées à partir des annotations Praat TextGrid, donnant lieu à 5 391 limites. Après avoir exclu les segments avec audio manquant ou inaccessible, 4 056 syllabes ont été conservées. Parmi celles-ci, 1 278 portent des étiquettes de ton d'expert (589 Haut, 689 Bas) et 2 778 ne sont pas étiquetées. Trois étiqueteurs ont indépendamment transcrit les phrases en orthographe avec des étiquettes tonales et chacun a soumis un bref compte rendu de sa méthode. Les désaccords ont été résolus par accord majoritaire. L'accord parmi les trois annotateurs était modéré (κ libre-marginal = 0,41). Les syllabes non étiquetées n'ont pas été vérifiées. Elles reçoivent des tons prédits par le meilleur classifieur (Section 3.5) et ne sont utilisées que dans l'analyse de distribution (Section 5.3).

Séparation disjointe des locuteurs. Les syllabes étiquetées ont été partitionnées avec StratifiedGroupKFold (cinq plis, mélangé, random_state=42), où chaque groupe est une unité d'enregistrement (16 unités dans l'ensemble étiqueté, chacune appartenant à un seul locuteur), et le premier pli a été pris comme ensemble de test. Ses quatre locuteurs (KN, MM, NN, VS) contribuent à 297 syllabes (137 hautes, 160 basses; 23% de l’ensemble étiqueté). Les 11 locuteurs restants fournissent 981 syllabes d'entraînement (452 hautes, 529 basses). Aucun locuteur n'apparaît dans les deux partitions. Une séparation aléatoire au niveau des syllabes permettrait aux syllabes du même locuteur d'apparaître dans les deux partitions, laissant les acoustiques spécifiques au locuteur gonfler les scores, et la séparation disjointe des locuteurs est conçue pour empêcher cela. Les comptes par locuteur se trouvent en Annexe A. La part des tons Hauts varie de 42 % à 49 % selon les locuteurs, donc aucun locuteur ne domine l'équilibre des tons.

## 3.3 Protocoles d'extraction des caractéristiques

Le tableau 5 de l'annexe C résume les quatre protocoles. Chacun teste une hypothèse différente sur l'emplacement de l'information H/L : la structure harmonique et de F0 (FFT), les statistiques de pitch et d'énergie seules (Librosa), une enveloppe spectrale motivée perceptivement avec des dynamiques temporelles (MFCC), et une représentation apprise, non spécifique phonétiquement (Wav2Vec2). La dimensionnalité est indiquée ici plutôt que dans le tableau. Le vecteur FFT a 24 dimensions : 16 caractéristiques spectrales spécifiques au FFT plus huit caractéristiques partagées par tous les protocoles. Le vecteur Librosa est constitué de ces huit caractéristiques partagées. Le vecteur MFCC a 156 dimensions, et le vecteur Wav2Vec2 en a 776 (768 dimensions de plongement plus les huit caractéristiques partagées).

Correction de fenêtre MFCC. Les statistiques delta et delta-delta des MFCC sont calculées avec une fenêtre de neuf trames par défaut, ce qui nécessite un segment d'au moins 0,256 s avec le pas de 512 échantillons utilisé ici. Les syllabes plus courtes ne peuvent pas utiliser cette fenêtre. Une extraction antérieure a échoué sur ces syllabes et a laissé leurs 144 statistiques dérivées de MFCC manquantes pour 3 226 des 4 056 syllabes (79,5%), les valeurs manquantes étant remplacées par zéro. Les résultats rapportés utilisent une extraction corrigée dans laquelle la fenêtre est la plus grande longueur impaire qui s'adapte au segment (au maximum neuf trames, au minimum trois). Deux syllabes sont plus courtes que trois trames et ont des caractéristiques delta nulles ; toutes les autres syllabes ont des caractéristiques complètes. Les résultats antérieurs ne sont pas rapportés.

## 3.4 Prétraitement des données

L'audio a été chargé à 16 kHz mono en utilisant Librosa (McFee et al., 2015). La standardisation des caractéristiques (StandardScaler) fait partie du pipeline de chaque classifieur. Elle est ajustée uniquement sur les plis d'entraînement, puis appliquée aux locuteurs mis de côté, ce qui évite les fuites de données (Pedregosa et al., 2011). Les valeurs manquantes du MFCC sont remplies à zéro (section 3.3).

## 3.5 Modèles d'apprentissage automatique

Cinq classifieurs, chacun représentant un paradigme de modélisation distinct, ont été évalués par méthode d'extraction de caractéristiques : la régression logistique (référence linéaire) (Hosmer et al., 2013), la forêt d'arbres décisionnels (ensemble baggé) (Breiman, 2001), la machine à vecteurs de support avec un noyau RBF (marge maximale, kernelisé) (Cortes et Vapnik, 1995; Schölkopf et Smola, 2002), XGBoost (arbres boostés par gradient) (Chen et Guestrin, 2016), et un perceptron multicouche (réseau de neurones artificiels feed-forward) (Hornik et al., 1989). Tous les classificateurs ont utilisé scikit-learn (Pedregosa et coll., 2011), sauf XGBoost, qui a utilisé le package xgboost (Chen et Guestrin, 2016). La graine 42 est passée comme random_state à chaque composante stochastique (Section 3.6).

La régression logistique modélise les log-odds de la classe Haut-ton de manière linéaire, avec régularisation L2:

p05-01.png

Le noyau RBF de la SVM est

p05-02.png

et la mise à jour séquentielle de boost de XGBoost est

p05-03.png

où f<sub>t</sub> est choisi à l'itération t pour minimiser L(y, ˆ y(t-1) ) + Ω(ft), avec Ω un terme de régularisation pénalisant la complexité (Chen et Guestrin, 2016).

Le MLP a été entraîné avec l'optimiseur Adam pendant jusqu'à 500 itérations (max_iter=500) sans arrêt précoce ; le surapprentissage, étant donné la modeste taille de l'entraînement (981 syllabes d'entraînement), a été contrôlé par la pénalité L2 α et la grille d'architecture dans l'Appendice B. Les estimations de probabilité SVM ont été calibrées via l'échelle de Platt pour supporter le calcul de l'ROC-AUC.

## 3.6 Optimisation et reproductibilité des hyperparamètres

Les hyperparamètres ont été ajustés par une recherche exhaustive GridSearchCV sur les 981 syllabes d'entraînement. La validation croisée interne a utilisé StratifiedGroupKFold (cinq plis, mélangés, random_state=42), qui conserve chaque unité d'enregistrement, et donc chaque locuteur, au sein d'un seul pli, et le F1 pondéré était la fonction de notation. La grille de chaque méthode contient 242 configurations, ce qui donne 1 210 ajustements de validation croisée par méthode et 4 840 sur les quatre méthodes (hors réajustements finaux). Les grilles et les configurations sélectionnées sont listées en Annexe B. La configuration sélectionnée a été réajustée sur toutes les syllabes d'entraînement et évaluée une fois sur les locuteurs mis de côté.

La graine 42 est transmise en tant que random_state au diviseur et à chaque estimateur stochastique (forêt d'arbres décisionnels ; initialisation et mélange de mini-lots de MLP ; estimation de probabilité de SVM ; XGBoost). Pour les composants scikit-learn, un entier random_state ensemence un NumPy RandomState, c'est-à-dire le générateur Mersenne Twister (MT19937) ; XGBoost utilise son propre générateur interne ensemencé avec la même valeur. Le générateur global de NumPy, le module random de Python et PyTorch n'ont pas été ensemencés. Les plongements Wav2Vec2 ont été extraits avec le modèle pré-entraîné en mode évaluation (model.eval(), dropout désactivé) sous torch.no_grad(), donc l'extraction n'implique aucune couche stochastique. Les pipelines FFT, Librosa (PYIN) et MFCC sont déterministes. Les résultats devraient se reproduire sous les mêmes versions de données et de bibliothèques. Python 3.13.18 a été utilisé. Versions des bibliothèques: scikit-learn 1.6.1, XGBoost 3.4.1,

Librosa 0.11.0, et PyTorch 2.11.0 (CPU build). Les blocs-notes installent leurs dépendances sans épinglage, nous publions donc un fichier requirements.txt enregistrant l'environnement (voir Disponibilité des données et du code).

## 3.7 Métriques d'évaluation

L'exactitude, la précision pondérée, le rappel pondéré, le score F1 pondéré et la courbe ROC-AUC (calculés sur la probabilité de la classe H) sont rapportés sur les locuteurs réservés. Le "meilleur" classificateur de chaque méthode est celui avec le F1 le plus élevé, qui est le critère utilisé tout au long. Puisque ce critère sélectionne sur l'ensemble de tests, nous rapportons également le classificateur sélectionné par validation croisée; il donne le même classement de méthode (section 5.2). Avec n = 297, l'intervalle de Wald approximatif à 95% pour l'exactitude est de ±3,1 points de pourcentage pour les MFCC, ±3,8 pour FFT et ±5,2 pour Librosa. Ces intervalles traitent les syllabes comme indépendantes et sous-estiment l'incertitude lorsque seuls quatre locuteurs sont testés.

## 4 Résultats

## 4.1 Comparaison des performances inter-méthodes

Le tableau 1 rapporte le meilleur classifieur par méthode sur les locuteurs réservés, avec la F1 de validation croisée de ce même classifieur. Les MFCC avec un réseau de neurones artificiels sont les plus performants sur chaque métrique réservée, en utilisant 156 caractéristiques contre 24 (FFT), 776 (Wav2Vec2) et 8 (Librosa). L'ordre ROC-AUC correspond à l'ordre F1 (MFCC > FFT > Wav2Vec2 > Librosa), donc le classement ne dépend pas de la métrique. Étant donné que le réseau neuronal a été choisi sur l'ensemble de test, le classificateur sélectionné par validation croisée est également signalé dans la section 5.2. Nous avons également exécuté des tests exacts de McNemar appariés sur les 297 syllabes retenues. MFCC diffère significativement de FFT (p = 0,034; 26 vs. 12 syllabes discordantes), Wav2Vec2 (p < 0,001; 49 vs. 14), et Librosa (p < 0,001; 72 vs. 8). FFT diffère significativement de Wav2Vec2 (p = 0,017 ; 46 vs. 25) et de Librosa (p < 0,001 ; 63 vs. 13). Ces tests traitent les syllabes comme indépendantes, ce qui est optimiste quand seulement quatre locuteurs sont testés. La différence MFCC–FFT est la plus petite de ces différences et repose sur une seule division réservée.

## 4.2 Cohérence du modèle et effets des classificateurs

L'annexe D (tableau 6) rapporte les scores F1 et ROC-AUC pour toutes les 20 paires méthode–classifieur. Les réseaux de neurones artificiels sont en tête pour FFT et MFCC, et les SVM à noyau RBF pour Wav2Vec2 et Librosa. Pour Wav2Vec2, le modèle linéaire (LR, F1 0.7833) surpasse le réseau de neurones artificiels (0.7732), suggérant que les plongements pré-entraînés sont assez linéairement séparables. Au sein de chaque ensemble de caractéristiques, le changement de classifieur fait varier le score F1 de seulement 0.041 à 0.072. En revanche, le score F1 du meilleur classifieur diffère de 0.227 entre MFCC et Librosa, et le classifieur FFT le plus faible (RF, 0.8112) dépasse encore le meilleur classifieur Wav2Vec2 (0.7966). La représentation des caractéristiques explique donc davantage la variation de performance que le classificateur.

p06-01.png

Tableau 1 : Meilleur classifieur par méthode, sélectionné par le F1 sur l'ensemble retenu (en gras), sur l'ensemble de test de 297 syllabes. Le CV F1 est le F1 de validation croisée à 5 plis, pondéré et regroupé par locuteur, du même classifieur. NN = réseau de neurones artificiels (MLP) ; XGB = XGBoost ; SVM = machine à vecteurs de support à noyau RBF.

Robustesse au choix du classifieur. Si le classificateur de chaque méthode est plutôt choisi par validation croisée, XGBoost est sélectionné pour les quatre ensembles de caractéristiques (CV F1 0,8564, 0,9027, 0,8071 et 0,7554 pour FFT, MFCC, Wav2Vec2 et Librosa). Son F1 de test est de 0.8511 (FFT), 0.8890 (MFCC), 0.7865 (Wav2Vec2) et 0.6863 (Librosa), avec une ROC-AUC de 0.9219, 0.9582, 0.8901 et 0.7776. Le classement des méthodes est le même sous les deux règles (MFCC, FFT, Wav2Vec2, Librosa), donc la première place de MFCC ne dépend pas du choix du réseau de neurones artificiels sur l'ensemble de test.

## 4.3 Analyse de la distribution tonale

Le tableau 2 indique la part des syllabes de ton haut parmi les syllabes étiquetées par des experts et parmi les 2 778 syllabes non étiquetées, où le ton est la prédiction du meilleur classifieur. Sur les syllabes non étiquetées, les quatre classifieurs prédisent 32–36 % de tons hauts, contre 46 % de tons hauts parmi les syllabes étiquetées par des experts. Comme les syllabes non étiquetées n'ont pas de référence, ces chiffres ne peuvent pas montrer quelle méthode est plus proche de la vérité, et la comparaison n'est pas une mesure d'exactitude. Une différence dans la composition des syllabes étiquetées et non étiquetées produirait le même schéma, et nos données ne séparent pas cette explication d'une sous-prédiction systématique des tons hauts. Les effets de contexte de la parole connectée (Mixdorff et al., 2011) pourraient également contribuer, mais nous ne les testons pas.

p07-01.png

Tableau 2 : Part de tons hauts (%) de toutes les 4 056 syllabes (étiquettes d'experts lorsqu'elles sont disponibles, sinon la meilleure prédiction du classifieur) et des 2 778 syllabes non étiquetées, qui sont des prédictions uniquement.

## 4.4 Considérations computationnelles

Qualitativement, Librosa est la méthode la plus rapide et la plus légère, et FFT est également rapide avec un faible surcoût. MFCC entraîne un coût modéré en raison de ses multiples types de caractéristiques, et Wav2Vec2 est de loin le plus coûteux, en raison des passes avant à travers un transformeur avec environ 95M paramètres (la configuration BASE ; Baevski et al., 2020) sur un GPU. Pesant performance contre coût, la FFT occupe une position Pareto-optimale : faible coût de calcul, comparable à Librosa, combiné aux meilleures performances observées. Le temps d'exécution n'a pas été profilé systématiquement.

## 5 Discussion

## 5.1 Interprétation des résultats

L'avance de MFCC (F1 0,9190, ROC-AUC 0,9583) est compatible avec l'information tonale se trouvant en partie dans l'enveloppe spectrale et sa dynamique temporelle, que les caractéristiques delta capturent, ainsi que dans F0 et la structure harmonique (Rabiner et Juang, 1993). L'ensemble FFT, avec 24 caractéristiques, se rapproche à 0.047 F1 de celui-ci avec beaucoup moins de dimensions, ce qui suggère que les mesures explicites de F0 et d'énergie harmonique capturent la majeure partie du contraste H/L. Puisque le vecteur MFCC inclut également les statistiques de hauteur, la supériorité ne peut être attribuée à l'information cepstrale seule ; une ablation qui supprimerait ces statistiques serait nécessaire pour le montrer, et nous n'en avons pas effectué une.

Le résultat de Wav2Vec2 est compétitif avec les ensembles conçus manuellement mais pas supérieur : il bat seulement Librosa et est informatif en soi. Quatre facteurs expliquent plausiblement cela : (1) la spécificité de la tâche, puisque Wav2Vec2 a été optimisé pour la discrimination des phonèmes plutôt que pour le ton suprasegmental (Baevski et al., 2020) ; (2) l'inadéquation linguistique, puisque le pré-entraînement sur une parole principalement non tonale peut ne pas induire de représentations pertinentes pour les tons dans les couches utilisées ici ; (3) la malédiction de la dimensionalité, puisque 768 dimensions de plongement contre 981 syllabes d'entraînement invitent au surapprentissage, ce qui est cohérent avec le fait que le modèle linéaire surpasse le réseau de neurones artificiels sur cet ensemble de caractéristiques ; et (4) la simplicité de la tâche binaire, puisque le système H/L peut être suffisamment simple pour que l'extraction explicite de F0 suffise. Les performances plus faibles de la ligne de base Librosa montrent que les statistiques de hauteur seules, sans informations harmoniques ou d'enveloppe spectrale, perdent des informations de discrimination tonale.

## 5.2 Validation des propositions de recherche

P1 est soutenu : FFT et MFCC dépassent le pipeline Librosa de 18,0 et 22,7 points F1, et les deux différences sont significatives selon le test de McNemar (Section 5.1). P2 est partiellement soutenu : Wav2Vec2 (F1 0,7966) est devant Librosa, mais il est à la traîne par rapport à FFT de 7,5 points (significatif) et par rapport à MFCC de 12,2 points (significatif, p < 0,001). L'apprentissage par transfert ne se substitue pas à l'ingénierie des caractéristiques spécifique à la tâche à cette échelle de données. P3 est partiellement soutenu : l'ensemble FFT de 24 dimensions surpasse le plongement de 776 dimensions et se rapproche à 0,047 F1 de l'ensemble MFCC de 156 dimensions, mais l'ensemble MFCC plus grand est en tête. La parcimonie des caractéristiques aide par rapport à la plus grande représentation, pas par rapport à la meilleure.

## 5.3 Implications pour les systèmes de reconnaissance des tons et les communs méthodologiques

Pour les déploiements avec ressources limitées, qui sont susceptibles de représenter la majorité des contextes pratiques des technologies du langage Sesotho, les caractéristiques basées sur la FFT avec un classifieur de réseau de neurones artificiels offrent la meilleure exactitude par caractéristique et ne nécessitent aucun modèle pré-entraîné externe, tandis que les caractéristiques MFCC avec un réseau de neurones donnent la plus haute exactitude à un coût d'extraction modéré. Wav2Vec2 nécessitait un GPU pour l'extraction des caractéristiques et n'était pas plus précis ici. Nous n'avons pas testé les régimes de faible quantité de données, donc les preuves actuelles ne permettent pas de recommander Wav2Vec2 pour les configurations avec très peu de données étiquetées. Le comportement des MFCC dans des conditions d'enregistrement variées n'a pas été testé. Le pipeline Librosa reste utilisable pour les applications à faible latence avec une exactitude plus faible.

Plus largement, cette comparaison est proposée comme un bloc de construction candidat pour les communs méthodologiques. Il s’agit d’un pipeline documenté, à graines fixes et à locuteurs disjoints que d’autres chercheurs travaillant sur le sesotho, ou sur des systèmes tonals bantous du sud tels que le sepedi, le setswana, le zoulou ou le xhosa, peuvent réutiliser, étendre ou remettre en question avec de nouvelles données, plutôt que de commencer chaque effort à partir d’un pipeline non publié et non comparable. Tout partage du corpus, du code et des journaux d'hyperparamètres est soumis aux exigences de consentement des locuteurs et de contrôle d'accès que tout corpus oral de Sesotho doit respecter.

## 5.4 Comparaison avec des travaux connexes

La comparaison directe est limitée par la rareté des recherches en reconnaissance computationnelle des tons spécifiques au sesotho, mais les résultats sont globalement cohérents avec les travaux connexes. Les travaux sur le yoruba, une langue à trois tons, ont montré que les représentations basées sur Wav2Vec2 peuvent améliorer la reconnaissance des tons dans une langue à faibles ressources, rapportant un taux d'erreur de ton (TER) de 17,72% avec Wav2Vec2 contre 19,54% pour la meilleure combinaison de caractéristiques conventionnelles (Bengono Obiang et al., 2024). Cette étude utilise une langue, un inventaire tonal, une formulation de tâche (parole continue plutôt que syllabes isolées) et une métrique (TER plutôt que F1) différents, de sorte que ses chiffres ne peuvent pas être comparés directement aux nôtres. La conclusion commune est que les représentations auto-supervisées pré-entraînées sont compétitives pour la reconnaissance des tons dans une langue à faibles ressources. Nos résultats ajoutent que, à notre échelle de données et pour un système de tons binaire, des caractéristiques spectrales explicites peuvent les égaler ou les dépasser. Les travaux sur le traitement automatisé d'autres langues africaines peu dotées, telles que l'igbo (Onyenwe, 2017), et les systèmes de génération multilingues récents couvrant des centaines de langues africaines (Adebara et al., 2024) indiquent une dynamique croissante dans la technologie des langues africaines, même si la reconnaissance des tons reste un sous-problème relativement spécialisé au sein de celle-ci.

## 6 Conclusion et travaux futurs

Les caractéristiques MFCC avec un classifieur de réseau de neurones artificiels obtiennent les meilleures performances pour la classification binaire des tons en Sesotho sous une évaluation avec des locuteurs disjoints entre entraînement et test (F1 0,9190, ROC-AUC 0,9583), devant une représentation FFT à 24 dimensions (F1 0,8718), Wav2Vec2 (F1 0,7966) et un pipeline Librosa de hauteur et d'énergie (F1 0,6916). Le classement tient lorsque les classificateurs sont choisis par validation croisée. La conclusion empirique centrale est que la dimensionnalité des caractéristiques seule ne prédit pas la performance: un ensemble spectral compact, motivé phonétiquement, se situe à 0,047 F1 de la meilleure représentation et surpasse un embedding auto-supervisé de 776 dimensions. Nous recommandons les MFCC avec un réseau de neurones artificiels lorsque l'exactitude est la plus importante, et les caractéristiques FFT lorsque l'ensemble de caractéristiques doit rester petit. Tester si la supériorité des MFCC persiste en supprimant ses statistiques de pitch, et évaluer sur des locuteurs supplémentaires, sont les prochaines étapes immédiates.

Les travaux futurs devraient explorer les combinaisons hybrides de caractéristiques (par exemple, les harmoniques FFT plus les plongements Wav2Vec2), les modèles contextualisés qui intègrent le contexte au niveau des syllabes et des mots, l'ajustement fin de bout en bout des modèles auto-supervisés sur les données de ton Sesotho, et les architectures temporelles qui modélisent la dynamique des contours de hauteur au-delà des caractéristiques statiques. Les travaux futurs devraient également étendre le corpus étiqueté avec plus de locuteurs et utiliser l'évaluation en laissant un locuteur de côté, tester la robustesse sous bruit, et étendre la méthodologie au zoulou, au xhosa, au sepedi et au setswana. Dans le cadre des communs méthodologiques de l'Afrique australe, nous considérons que la contribution la plus durable de cette étude est le protocole d'évaluation reproductible à locuteurs disjoints lui-même : un point de comparaison partagé par rapport auquel les futures recherches sur la reconnaissance des tons en sesotho et en bantou méridional peuvent être mesurées.

## Disponibilité des données et du code

Un bien commun méthodologique repose sur des artefacts partagés, aussi les éléments suivants sont disponibles sur demande auprès des auteurs : (i) les scripts d’extraction de caractéristiques pour les quatre pipelines et le code d’entraînement et d’évaluation pour les cinq classificateurs, y compris la séparation locuteur-disjoint; (ii) un fichier requirements.txt enregistrant les versions de bibliothèque utilisées; (iii) les grilles d’hyperparamètres, les enregistrements des meilleurs paramètres et les journaux de validation croisée pour les 20 combinaisons méthode-classificateur; et (iv) les matrices de caractéristiques dérivées et les étiquettes de tonalité, qui contiennent les identificateurs de locuteur et de fichier et sont disponibles sur demande, sous réserve des conditions de la section Considérations éthiques.

## Limites

L'ensemble réservé est petit : quatre locuteurs et 297 syllabes. Les intervalles et les tests de McNemar traitent les syllabes comme indépendantes et sous-estiment ainsi l'incertitude au niveau du locuteur, ce qui rend la différence FFT–MFCC (p de McNemar = 0,034) suggestive plutôt qu'établie. Le classifieur "meilleur" est choisi sur le F1 réservé, ce qui est optimiste, bien que le XGBoost sélectionné par validation croisée donne le même classement.

L'ensemble étiqueté est modeste (1 278 syllabes) et inégal entre les locuteurs : NM et TL contribuent 152 et 146 syllabes étiquetées, et les autres 71–76. La couverture régionale n'est pas rapportée par locuteur. Nous nous intéressons uniquement à la classification binaire H/L des syllabes isolées, donc le sandhi tonal, le downstep et la coarticulation dans la parole connectée n'ont pas été évalués. Les 2 778 syllabes non étiquetées n'ont pas été validées, et les étiquettes de genre sont fondées sur la hauteur plutôt que sur l'auto-déclaration. Les notebooks installent des dépendances non figées, de sorte que la reproduction exacte dépend également du fichier requirements publié.

## Considérations éthiques

L'étude rapporte des données de parole de 15 locuteurs. L’étude comprend 15 locuteurs d’héritage sesotho âgés de 18 à 28 ans qui parlent couramment plus d’une langue. Les participants lisent des phrases affichées sur un écran, après avoir lu cinq exemples de phrases pour définir le positionnement du microphone. Avant l'enregistrement, on leur a expliqué le but de l'étude, on leur a assuré la confidentialité grâce à des pseudonymes, ils ont participé volontairement et ont signé un formulaire de consentement formel et rempli un questionnaire de profil linguistique. Aucun numéro de référence d'approbation éthique formelle n'a été émis pour cette étude. La redistribution des enregistrements et des données dérivées est limitée à ce que les conditions de consentement permettent, et les matrices de caractéristiques et les étiquettes de ton sont publiées sur la même base.

## Références

I. Adebara, A. Elmadany, and M. Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL), pages 12798–12823.

A. Baevski, Y. Zhou, A. Mohamed, and M. Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. In Advances in Neural Information Processing Systems (NeurIPS), volume 33, pages 12449–12460.

Etienne Barnard and Sabine Zerbian. 2010. From tone to pitch in Sepedi. In Proceedings of the 2nd International Workshop on Spoken Languages Technologies for Under-Resourced Languages (SLTU'10), pages 29–34, Penang, Malaysia.

S. G. B. Bengono Obiang, N. Tsopzé, P. M. Yonta, J.-F. Bonastre, and T. Jiménez. 2024. Improving tone recognition performance using Wav2vec 2.0-based learned representation in Yoruba, a low-resourced language. ACM Transactions on Asian and Low-Resource Language Information Processing, 23(12):172:1–172:11.

Ruha Benjamin. 2019. Race after Technology: Abolitionist Tools for the New Jim Code. Polity Press, Cambridge, UK.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Abeba Birhane, Pratyusha Kalluri, Dallas Card, William Agnew, Ravit Dotan, and Michelle Bao. 2022. The values encoded in machine learning research. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency (FAccT), pages 173–184.

P. Boersma and D. Weenink. 2025. Praat: Doing phonetics by computer. http://www.praat.org/.Accessed: 16 October 2025.

L. Breiman. 2001. Random forests. Machine Learning, 45(1):5–32.

T. Chen and C. Guestrin. 2016. XGBoost: A scalable tree boosting system. In Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining (KDD), pages 785–794.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised cross-lingual representation learning for speech recognition. In Proceedings of INTERSPEECH, pages 2426–2430.

C. Cortes and V. Vapnik. 1995. Support-vector networks. Machine Learning, 20(3):273–297.

Marelie Davel and Etienne Barnard. 2008. Pronunciation prediction with Default&Refine. Computer Speech & Language, 22(4):374–393.

S. Davis and P. Mermelstein. 1980. Comparison of parametric representations for monosyllabic word recognition. IEEE Transactions on Acoustics, Speech, and Signal Processing, 28(4):357–366.

C. M. Doke and D. T. Cole. 1961. Contributions to the History of Bantu Linguistics. Witwatersrand University Press, Johannesburg.

M. Doke. 1992. Textbook of Zulu Grammar, 6th edition. Maskew Miller Longman, Cape Town.

K. Hornik, M. Stinchcombe, and H. White. 1989. Multilayer feedforward networks are universal approximators. Neural Networks, 2(5):359–366.

D. W. Hosmer, Jr., S. Lemeshow, and R. X. Sturdivant. 2013. Applied Logistic Regression, 3rd edition. Wiley, Hoboken, NJ, USA.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online.

B. Khoali. 1991. A Sesotho Tonal Grammar. Phd thesis, University of Illinois.

B. McFee, C. Raffel, D. Liang, D. P. W. Ellis, M. McVicar, E. Battenberg, and O. Nieto. 2015. librosa: Audio and music signal analysis in Python. In Proceedings of the 14th Python in Science Conference (SciPy), pages 18–24.

Hansjörg Mixdorff, Lehlohonolo Mohasi, M. Machobane, and Thomas Niesler. 2011. A study on the perception of tone and intonation in Sesotho. In Proceedings of Interspeech 2011, pages 3181–3184.

Lehlohonolo Mohasi. 2015. Prosody Modelling for a Sesotho Text-to-Speech System Using the Fujisaki Model. Ph.D. thesis, Stellenbosch University. PhD thesis, Stellenbosch University. Handle: 10019.1/97050.

Lehlohonolo Mohasi, Hansjörg Mixdorff, M. Machobane, and Thomas Niesler. 2011. An acoustic analysis of tone in Sesotho. In Proceedings of the 17th International Congress of Phonetic Sciences (ICPhS XVII), pages 1402–1405.

Lehlohonolo Mohasi, Milan Sečujski, Robert Mak, and Thomas Niesler. 2014. A comparison of two prosody modelling approaches for Sesotho and Serbian. In Speech and Computer: 16th International Conference, SPECOM 2014, Novi Sad, Serbia, October 5–9, 2014, Proceedings, volume 8773 of Lecture Notes in Computer Science, pages 34–41, Cham. Springer.

D. Nurse. 2008. Tense and Aspect in Bantu. Oxford University Press, Oxford, UK.

I. E. Onyenwe. 2017. Developing Methods and Resources for Automated Processing of Igbo. Ph.D. thesis, University of Sheffield.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel, P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Violet M. S. Pule and Kgomotso Theledi. 2023. The impact of the presence of prosodic features (tone markings) on comprehending Setswana words in reading. African Journal of Inter/Multidisciplinary Studies, 5(1):1–12.

L. Rabiner and B.-H. Juang. 1993. Fundamentals of Speech Recognition. Prentice Hall, Englewood Cliffs, NJ.

Mpho Raborife. 2022. Motivation for corpus selection. Unpublished manuscript, Department of Applied Information Systems, University of Johannesburg.

Mpho Raborife, Sigrid Ewert, and Sabine Zerbian. 2015. Improving a tone labelling algorithm for Sesotho. Language Resources and Evaluation, 49(1):19–50.

Roopika Risam. 2019. New Digital Worlds: Postcolonial Digital Humanities in Theory, Praxis, and Pedagogy. Northwestern University Press, Evanston, IL, USA.

B. Schölkopf and A. J. Smola. 2002. Learning with Kernels: Support Vector Machines, Regularization, Optimization, and Beyond. MIT Press, Cambridge, MA, USA.

D. Wissing and J. C. Roux. 2017. The status of tone in Sesotho: A production and perception study. Nordic Journal of African Studies, 26(4):384–402.

## A. Effectifs par locuteur

Le tableau 3 donne la composition par locuteur du corpus et la partition à laquelle chaque locuteur a été assigné. Le « genre prédominant » est l'étiquette basée sur la hauteur de la majorité des syllabes de ce locuteur (F = féminin, M = masculin).

## B Grilles d'hyperparamètres et Configurations Sélectionnées

Des grilles ont été explorées de manière exhaustive avec une validation croisée de 5 plis regroupés par locuteur sur la partition d'entraînement.

Logistic regression: C ∈ {0.01, 0.1, 1.0, 10.0}, solver ∈ {lbfgs, liblinear} (8 configurations). Random forest: nestimators ∈ {50,100,200}, max_depth ∈ {None, 10, 20, 30}, min_samples_split ∈ {2, 5, 10}, min_samples_leaf ∈ {1, 2, 4} (108). SVM: C ∈ {0.1, 1.0, 10.0}, γ ∈ {scale, auto, 0.001, 0.01}, kernel ∈ {rbf, linear} (24). XGBoost: nestimators ∈ {50,100,200}, max_depth ∈ {3, 5, 7}, learning rate ∈ {0.01, 0.1, 0.3}, subsample ∈ {0.8, 1.0} (54).

MLP : hidden_layer_sizes ∈ {(50), (100), (100, 50), (100, 100)}, activation ∈ {relu, tanh}, α ∈ {0.0001, 0.001, 0.01}, taux d'apprentissage ∈ {constant, adaptive} (48). Le tableau 4 énumère la configuration choisie pour chaque méthode et classificateur.

## C Composition de caractéristiques et résumés d'algorithmes

Approche basée sur FFT. Une fenêtre de Hamming est appliquée par segment avant le calcul du spectre de magnitude de la FFT, à partir duquel sont extraits le centroïde spectral, l'étalement, le rolloff, la platitude, la fréquence de pic, le F0 dans la plage de parole de 80–400 Hz, les rapports d'énergie harmonique pour les cinq premières harmoniques, la distribution d'énergie en quatre bandes et le flux spectral. Points forts : capture directe des harmoniques, calcul rapide, pas de dépendance aux modèles pré-entraînés, caractéristiques interprétables phonétiquement. Limitations: sensibilité au choix de fenêtre/paramètre et au bruit d'enregistrement.

p11-01.png

Tableau 3: Composition par locuteur. Partition de test: 137 syllabes étiquetées hautes et 160 syllabes étiquetées basses (297). Partition d'entraînement: 452 syllabes étiquetées hautes et 529 syllabes étiquetées basses (981).

Pipeline Librosa. Les statistiques de hauteur dérivées de PYIN, l'énergie RMS, le taux de franchissement du zéro, le centroïde spectral et la durée de la syllabe sont combinés dans un vecteur de caractéristiques à 8 dimensions. Points forts: parcimonie, faible coût de calcul. Limites : pas de modélisation explicite de l'enveloppe spectrale ou harmonique, limitant la sensibilité aux indices tonaux subtils.

MFCC-based approach. Thirteen MFCCs (with mean/SD/min/max statistics), delta and delta-delta coefficients, spectral contrast, chroma, Tonnetz, and complementary pitch/ZCR/bandwidth/rolloff features are concatenated into a 156-dimensional vector. Strengths: perceptually grounded, captures temporal dynamics via delta features. Limitations: high dimensionality relative to the labelled sample size; possible loss of fine frequency resolution from mel binning.

Approche basée sur Wav2Vec2. L'audio est rééchantillonné à 16 kHz et passé à travers le modèle pré-entraîné facebook/wav2vec2-base (Baevski et al., 2020) ; l'état caché final (768-d) est moyenné dans le temps et concaténé avec la hauteur, le RMS, le ZCR, le centroïde spectral et les statistiques de durée pour un vecteur de 776 dimensions. Points forts : apprentissage par transfert à partir d'un pré-entraînement à grande échelle, pas d'ingénierie manuelle des caractéristiques, robustesse à la variabilité des locuteurs. Limites : coût computationnel élevé, risque accru de surapprentissage avec 1 278 échantillons étiquetés contre 768 dimensions de plongement, et interprétabilité réduite.

## D Tous les résultats Méthode–Classifieur

F1 et ROC-AUC pour chaque paire méthode–classifieur sur l'ensemble de test de 297 syllabes.

p12-01.png

Tableau 4 : Hyperparamètres sélectionnés pour chaque paire méthode–classifieur, avec la F1 de validation croisée par groupe de locuteurs correspondante. LR = régression logistique ; RF = forêt d'arbres décisionnels ; SVM = machine à vecteurs de support à noyau RBF ou linéaire ; XGB = XGBoost ; NN = MLP.

p12-02.png

Tableau 5 : Méthodes d'extraction de caractéristiques et leur composition. Les huit caractéristiques partagées sont la moyenne de la hauteur tonale, l'écart-type, le minimum et le maximum (PYIN), l'énergie RMS, le taux de passage par zéro (ZCR), le centroïde spectral et la durée de syllabe.

p12-03.png

Tableau 6 : F1 sur les données réservées et ROC-AUC pour les 20 combinaisons méthode-classifieur (ensemble de test de 297 syllabes). L'entrée du meilleur classifieur pour chaque méthode est celle du tableau 1.
