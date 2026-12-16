> Machine translation (fr) of "Linguistically Informed Evaluation of Multilingual ASR for African Languages" by Fei-Yueh Chen, Lateef Adeleke, C. M. Downey, https://aclanthology.org/2026.africanlp-main.14/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluation linguistiquement informée de l’ASR multilingue pour les langues africaines

Fei-Yueh Chen, Lateef Adeleke, C. M. Downey

**Affiliations**  
Fei-Yueh Chen*  
Lateef Adeleke*  
C.M. Downey  
Department of Linguistics  
University of Rochester  


## Résumé

Le taux d'erreur de mot (WER) caractérise mal les performances des modèles ASR pour les langues africaines en combinant des erreurs phonologiques, tonales et autres erreurs linguistiques en une seule erreur lexicale. En revanche, le taux d'erreur de caractéristique (FER) a récemment attiré l'attention en tant que mesure viable qui révèle des erreurs linguistiquement significatives dans la performance des modèles. Dans cet article, nous évaluons trois encodeurs de parole sur deux langues africaines en complétant WER avec CER et FER, et en ajoutant une extension sensible au ton (TER). Nous montrons qu'en calculant les erreurs sur les caractéristiques phonologiques, FER et TER révèlent des modèles d'erreur linguistiquement saillants même lorsque la précision au niveau des mots reste faible. Nos résultats révèlent que les modèles fonctionnent mieux sur les traits segmentaux, tandis que les tons (en particulier le ton moyen et l'abaissement progressif / downstep) restent les traits les plus difficiles. Les résultats sur Yoruba montrent un différentiel frappant dans les mesures, avec WER = 0,788, CER = 0,305 et FER = 0,151. De même, pour Uneme (une langue en voie de disparition absente des données de pré-entraînement), un modèle avec un WER presque total et un CER de 0,461 atteint le FER relativement faible de 0,267. Cela indique que l'erreur de modèle est souvent attribuable à des erreurs de caractéristiques phonétiques individuelles, ce qui est obscurci par des métriques tout-ou-rien comme WER.

## 1 Introduction

Des modèles récents pour l’ASR multilingue, tels que wav2vec2.0 (Baevski et al., 2020) ou les variantes multilingues de HuBERT (Boito et al., 2024), ont rendu l’ASR pour les langues à faibles ressources plus tractable. Le taux d'erreur de mot (WER) est toujours la norme pour l'évaluation du modèle ASR, mais bien qu'utile, il a des limites connues telles que son traitement de toutes les erreurs comme étant les mêmes et son incapacité à fournir des informations linguistiquement significatives pour l'analyse des erreurs. K et al. (2025) soutiennent que le WER est fondamentalement inadéquat en tant que métrique d'évaluation générale pour la reconnaissance automatique de la parole multilingue, puisque son évaluation basée sur les mots conduit à des scores d'erreur élevés qui ne reflètent pas la qualité réelle de la transcription ou le jugement humain. De même, de récentes enquêtes afro-centriques ont montré que les problèmes liés à l’ASR africaine peuvent non seulement être attribuables à la rareté des données, mais aussi aux mesures de la performance des modèles. Imam et al. (2025a) confirment que le Word Error Rate (WER) est la métrique d'évaluation dominante dans la reconnaissance automatique de la parole pour les langues africaines, malgré ses limites dans la capture des erreurs de tonalité, de la variation des diacritiques et de la richesse morphologique. Ainsi, l'évaluation via WER obscurcit l'idée de savoir si le modèle échoue principalement sur un contraste de ton ou de segment particulier. Des travaux récents plaident en faveur de métriques qui prennent en compte des unités plus petites comme les caractères (CER) (K et al., 2025), les phonèmes (Mortensen et al., 2016; Imam et al., 2025b), et les caractéristiques (FER) (Zhu et al., 2021).

Dans ce travail, nous évaluons l'ASR multilingue pour deux langues africaines à faibles ressources en complétant WER avec CER, ainsi que FER, qui calcule les erreurs sur les caractéristiques phonologiques de chaque segment. Nous ajoutons également des tons au vecteur de caractéristiques pour capturer le taux d'erreur tonale (TER), ce qui est particulièrement important pour les langues africaines, où les tons sont des unités linguistiques contrastives. Nous menons des expériences sur deux langues typologiquement liées - Yoruba et Uneme - en utilisant mHuBERT-25-Hz de TWIST (Hassid et al., 2023) et mHuBERT-147 (Boito et al., 2024) avant et après le réglage de la langue. Pour le yoruba, nous utilisons le jeu de données FLORES (Conneau et al., 2022), et pour l'uneme, nous utilisons un nouveau jeu de données élaboré à partir de notre travail de terrain avec la communauté linguistique de l'État d'Edo, au Nigeria. De cette façon, nous sommes en mesure de comparer les performances du modèle entre une langue qui a été vue par le modèle pré-entraîné (Yoruba), et une qui ne l'a pas été (Uneme), à la fois avant et après le réglage fin. Pour une référence, nous évaluons également notre cadre sur des données en anglais provenant de FLORES.

Nos contributions comprennent: (1) Fournir la première base de référence et l'évaluation de l'ASR pour Uneme, une langue Edoïde en voie de disparition; (2) Étendre l'évaluation du taux d'erreur de caractéristique (FER) pour inclure le taux d'erreur de ton (TER) en ajoutant des caractéristiques de ton suprasegmentales au vecteur de caractéristiques phonologiques; (3) Démontrer empiriquement que le WER caractérise systématiquement la performance linguistique des modèles dans les langues africaines tonales en réduisant l'apprentissage phonologique à un échec lexical; (4) Montrer que les caractéristiques phonologiques sont apprises même lorsque les modèles ont du mal avec l'exactitude lexicale sur les langues en voie de disparition invisibles; (5) Montrer que la parole prudente, mot par mot, dégrade la performance de l'ASR par rapport à la parole naturelle lorsque les modèles sont entraînés sur des données conversationnelles - preuve de la sensibil Dans l'ensemble, nous démontrons que la collaboration active entre les linguistes de terrain, les communautés linguistiques et les praticiens du TAL permet des cadres d'évaluation plus riches qui respectent la typologie linguistique des langues africaines.

## 2 Travaux connexes

## 2.1 Métriques objectives pour la reconnaissance vocale

Plusieurs travaux ont montré que la représentation des phonèmes avec des vecteurs phonologiques sous-segmentaires améliore l'ASR multilingue et fournit des métriques d'évaluation qui offrent des informations linguistiques plus approfondies sur la performance des modèles.

Mortensen et al. (2016) présentent PanPhon, un outil qui mappe les symboles IPA à des vecteurs de caractéristiques articulatoires. Parce que PanPhon traite les segments comme divisibles en fonctionnalités articulatoires, il permet une modélisation et une évaluation des fonctionnalités sur des milliers de segments dans un espace phonologique partagé. PanPhon permet le calcul de la distance d'édition basée sur les fonctionnalités, permettant le diagnostic des erreurs phonologiques dans les performances des modèles. Cependant, PanPhon ne capture que les caractéristiques segmentales et ne prend pas en compte les caractéristiques suprasegmentales telles que le ton dans ses vecteurs de caractéristiques.

Zhu et al. (2021) étendent l'utilisation des caractéristiques phonologiques grâce à leur architecture JoinAP, qui combine les plongements de caractéristiques phonologiques avec les modèles acoustiques neuronaux. Ils représentent chaque segment comme un vecteur de caractéristiques phonologiques modélisées d'après PanPhon, puis transforment cela en un plongement de phones utilisé dans la couche de sortie acoustique du modèle. Ils montrent qu'une méthode ASR multilingue basée sur les fonctionnalités permet aux sons similaires d'une langue à l'autre d'être liés par des fonctionnalités partagées plutôt que traitées comme non liées, améliorant ainsi les performances de reconnaissance dans ASR multilingue.

Ces travaux démontrent que les représentations phonologiques des caractéristiques sont efficaces pour évaluer l'ASR multilingue et peuvent fournir un aperçu linguistique lors de l'analyse des erreurs. Nous nous appuyons sur ces idées en étendant les métriques d'évaluation pour inclure le FER en plus du WER et du CER aux langues africaines, et comme l'évaluation des tons est essentielle pour la plupart des langues africaines, telles que l'Uneme et le Yoruba, où les tons sont distinctifs et marqués de manière explicite sur les voyelles, nous avons ajouté les tons aux vecteurs de traits.

## 2.2 Encodeurs de la parole

Les encodeurs de parole utilisent des réseaux de neurones pour transformer des formes d'onde brutes en représentations latentes à haute dimension. Le framework wav2vec 2.0 (Baevski et al., 2020) combine un extracteur de caractéristiques CNN avec un encodeur Transformer (Vaswani et al., 2023). Cela est devenu une approche dominante ces dernières années. Alors que wav2vec 2.0 utilise l'apprentissage contrastif, HuBERT (Hsu et al., 2021) utilise un objectif de prédiction masquée. Le modèle est entraîné à prédire des unités acoustiques discrètes, qui sont générées par le regroupement de caractéristiques audio (par exemple, via K-means).

Des travaux récents ont étendu l'architecture HuBERT à différents domaines. TWIST (Hassid et al., 2023) propose un pipeline pour les modèles audio-langage, incluant des encodeurs de parole, des quantificateurs, des modèles de langage et des vocodeurs. Ils publient plusieurs modèles basés sur HuBERT entraînés avec des données anglaises supplémentaires. mHuBERT-147 (Boito et al., 2024) adapte le modèle à un cadre multilingue, en s’entraînant sur 147 langues pour apprendre des modèles de parole universels.

## 3 Données

Les données pour ce travail proviennent de deux sources différentes. L'ensemble de données Yoruba est issu de l'ensemble de données multilingues FLORES (Conneau et al., 2022), qui comprend des paires audio et de transcription au niveau de la phrase pour plus de 100 langues, y compris Yoruba. La partie Yoruba se compose de plus de 10 heures de paires audio-transcription, avec audio échantillonné à 16kHz. Bien que le yoruba ne soit pas une langue à ressources élevées dans un sens absolu, il a une meilleure description et des ensembles de données publics que l'uneme, qui est une langue sous-étudiée et en voie de disparition sans ensemble de données ASR public existant.

Le jeu de données Uneme est nouvellement créé et entièrement issu de notre travail de terrain de 2025 dans la communauté linguistique de la partie nord de l'État d'Edo, au Nigeria. Les enregistrements et les transcriptions ont été collectés dans le cadre d'un projet de documentation plus large sur la langue, la culture et les traditions Uneme, archivés à l'Endangered Languages Archive (Adeleke, 2025). Le jeu de données comprend environ 8 heures d'enregistrements et capture divers genres, y compris des récits, des entretiens et de l'élicitation. Il y a sept locuteurs (4 hommes et 3 femmes) dans la portion utilisée pour ce travail.

p03-01.png

Tableau 1 : Nombre d'énoncés dans les sous-ensembles anglais et Yorùbá du corpus oral FLEURS.

Le traitement des données Uneme Les enregistrements ont été segmentés par pauses à l'aide d'Audacity (Audacity Team, 2025) et de SayMore (SIL International, 2025), et transcrits manuellement par des linguistes formés qui connaissent la langue à l'aide de SayMore. Notre transcription préserve l'orthographe de la langue en marquant explicitement les tons sur les voyelles et les consonnes syllabiques.

Dans une tentative de tester si le style de parole peut affecter les performances du modèle, nous avons collecté un jeu de données de parole soignée séparé pour Uneme. Dans ce sous-ensemble, un locuteur différent reproduit des versions lentes, claires et délibérées d'énoncés sélectionnés à partir des enregistrements originaux en les lisant mot pour mot. Les données de parole soignée sont utilisées uniquement pour les tests, et elles ne sont pas incluses dans l'entraînement ou la validation du modèle car il s'agit d'un très petit jeu de données. De cette manière, nous évaluons si les performances des modèles s'amélioreraient avec des énoncés produits mot à mot par rapport à la ligne de base de la parole naturelle.

Ainsi, nous avons deux ensembles de données de test distincts: Testnatural pour évaluer le rythme et le style habituels de la parole, et test-careful pour tester la parole prudente. Globalement, le jeu de données Uneme a le moins d'heures d'audio parmi les trois langues. Les représentations des tableaux 1 et 2 sont au niveau de l'énoncé et non du nombre d'heures. Les données Uneme ont plus d'énoncés uniquement parce que nous utilisons Saymore et Audacity pour la segmentation automatique par pauses, contrairement au jeu de données de FLORES, qui est segmenté par phrases.

p03-02.png

Tableau 2 : Nombre d'énoncés dans notre jeu de données Uneme nouvellement créé.

## 4 Méthodologie

Nous réalisons un apprentissage et une évaluation de la reconnaissance automatique de la parole monolingue sur Uneme, Yoruba et Anglais avec trois types d'encodeurs et deux types de décodeurs.

## 4.1 Représentation

Un encodeur pré-entraîné, étant donné un lot d'ondes audio w ∈ ℝ<sup>batch×samples</sup> avec un taux d'échantillonnage fixe tel que 16 kHz, transforme les ondes en une représentation de haute dimension v ∈ ℝ<sup>batch×frames×dim</sup>.

Un décodeur entraînable, étant donné la taille du vocabulaire V de la langue d'entraînement, mappe la représentation v vers la distribution du vocabulaire, où la sortie est q ∈ ℝ<sup>batch×frames×V</sup>. La perte CTC et le décodage sont ensuite calculés pour le calcul de la perte et la prédiction (Graves et al., 2006), et la séquence de sortie finale consiste en des caractères avec une longueur de séquence inférieure ou égale à frames.

## 4.2 Architecture du modèle

Encodeurs Nous sélectionnons mHuBERT-25-Hz (Hassid et al., 2023) comme référence. Il est à son tour basé sur un point de contrôle HuBERT-base-95M (Hsu et al., 2021), mais est entraîné avec des données anglaises supplémentaires. De plus, puisqu'il a une taille de saut plus grande que les autres points de contrôle, nous nous attendons à ce qu'il soit moins sensible que les deux autres points de contrôle. Des modèles multilingues comparables tels que wav2vec2.0 XLS-R (Baevski et al., 2020) et mHuBERT-147 (Boito et al., 2024) ont une taille de saut de 320 (50 Hz) et ont été entraînés sur plus d'une centaine de langues.

Décodeurs Pendant l'entraînement, l'encodeur est gelé et seul le décodeur peut être entraîné. Nous concevons deux types de décodeurs : un modèle à couche linéaire et un modèle à bloc Transformer à 2 couches. Le premier contient uniquement une couche entièrement connectée, qui est conçue pour mieux tester la capacité des encodeurs, tandis que le second est constitué de deux blocs Transformer et est censé donner de meilleurs résultats.

Pour chaque bloc Transformer, nous appliquons un cache K-V, une attention avec Rotary Embedding (Su et al., 2024), SWiGLU (Shazeer, 2020) comme fonction d'activation, et RMSNorm (Zhang et Sennrich, 2019) pour la pré-normalisation. Le design est inspiré de GPT-OSS (OpenAI, 2025).

## 4.3 Caractéristiques phonologiques

Pour capturer efficacement les différences phonologiques entre l'Uneme, le Yoruba et l'anglais, nous utilisons une représentation de caractéristiques parcimonieuses inspirée de PanPhon (Mortensen et al., 2016). Avant l'extraction de caractéristiques, nous effectuons une conversion graphème-phonème (G2P). Pour l'uneme et le yoruba, l'orthographe correspond étroitement à l'alphabet phonétique international (API), et les segments qui sont autrement représentés avec des symboles autres que l'API ont une correspondance biunivoque avec les segments, ce qui nous permet d'utiliser un mappage direct à base de règles. Pour l'anglais, nous utilisons le kit d'outils g2p-en pour obtenir des transcriptions phonétiques. Après la transformation G2P, nous mappons chaque segment phonétique à un vecteur de 24 dimensions. Les valeurs dans le vecteur sont strictement issues de l'ensemble {-1, 0, +1}. Une valeur de +1 indique la présence d'une caractéristique, -1 indique son absence, et 0 signifie que la caractéristique n'est pas applicable ou non spécifiée.

Cette conception de parcimonie nous permet de faire la distinction entre une mauvaise prédiction et une caractéristique non pertinente. Par exemple, les phonèmes anglais n'ont pas de tons lexicaux, donc toutes les dimensions liées aux tons pour l'anglais sont fixées à 0. Cela empêche le modèle d'être pénalisé pour des attributs non définis lorsque nous comparons des langues avec des systèmes phonologiques différents.

Notre inventaire de fonctionnalités est conçu pour prendre en charge la phonologie Edoïde et Yoruboïde. Nous traitons les consonnes complexes comme des segments uniques plutôt que comme des séquences ou des groupes de consonnes. Cela inclut les consonnes labio-vélaires doublement articulées (e.g., kp, gb), les fricatives spécifiques à Uneme (vb, gh, kh) et les affriquées (ch). La liste complète des définitions de caractéristiques et des mappages de segments se trouve aux tableaux 8, 9, 10 et 11 de l'annexe.

## 4.4 Caractéristiques tonales

Puisque l'Uneme et le Yoruba sont des langues tonales, où les tons sont systématiquement marqués sur les voyelles ou les nasales syllabiques, nous modélisons le ton comme une propriété suprasegmentale qui est ancrée aux voyelles et aux nasales syllabiques. Nous attribuons des dimensions spécifiques dans le vecteur de caractéristiques pour représenter les niveaux de ton (TONE_HIGH, TONE_LOW, TONE_MID).

Nous appliquons des règles spécifiques à la langue pour mapper l'orthographe à ces caractéristiques tonales:

Uneme : Sur la base de l'orthographe, nous associons les accents aigus (´) à HIGH et les accents graves (') à LOW. Il est important de noter que les voyelles sans signes diacritiques sont mappées à DOWNSTEP.

Yoruba: Nous distinguons les trois niveaux de ton distinctifs dans la langue: HIGH, LOW et MID (typiquement non marqués comme dans l'orthographe de la langue).

Anglais : Comme l'anglais est une langue non tonale, toutes les caractéristiques de ton sont masquées à 0.

En séparant les caractéristiques de ton des autres caractéristiques articulatoires, nous pouvons évaluer indépendamment la performance du modèle sur l'intonation.

## 4.5 Taux d'erreur des caractéristiques phonétiques

Pour évaluer la qualité des séquences générées, nous utilisons l'algorithme de Needleman-Wunsch (Needleman et Wunsch, 1970) pour aligner la séquence d'hypothèses avec la séquence de référence. Nous modifions le coût de substitution standard pour l'adapter à notre représentation éparse des caractéristiques. Nous calculons une "distance normalisée masquée par NA" entre un vecteur de référence v<sub>ref</sub> et un vecteur d'hypothèse v<sub>hyp</sub>.

La distance est calculée uniquement sur les dimensions où la fonctionnalité est active (non nulle). La formule est :

p04-01.png

où M (i) est un masque qui vaut 1 si v(i) ref ou v(i) hyp est non nul, et 0 sinon. Il en résulte un coût compris entre 0 et 1, représentant le rapport des caractéristiques non appariées entre les caractéristiques pertinentes.

Le taux d'erreur de caractéristique (FER) final est la somme des coûts d'alignement divisée par le nombre total de segments dans la référence. En outre, nous calculons un taux d'erreur de tonalité (TER) en considérant strictement les dimensions liées au ton.

## 5 Résultats

Nous évaluons la performance des modèles dans trois langues : l'anglais (référence riche en ressources, beaucoup de données en pré-entraînement), le yoruba (peu de ressources, vu en pré-entraînement), et l'uneme (langue en danger, non vu en pré-entraînement). Nous comparons deux architectures de décodeur (Linear vs. Transformer) et différents points de contrôle de l'encodeur. La configuration expérimentale est présentée en Annexe A.

## 5.1 Anglais (niveau de base)

En tant que benchmark riche en ressources, l'anglais nous permet de valider le pipeline d'extraction de caractéristiques. Parmi toutes les configurations, le réglage mHuBERT-147 + Transformer a atteint les meilleures performances, donnant un WER de 0,511 et une CER de 0,167. Cela représente une amélioration substantielle (environ une réduction relative de 20 % du WER) par rapport au baseline standard mHuBERT.

L'évaluation de la FER permet d'obtenir des informations plus approfondies sur les défis phonétiques spécifiques. Nous constatons que, tandis que les classes de consonnes (stops, fricatives, nasales) ont montré une stabilité modérée (FER ≈0,11-0,18), les caractéristiques liées aux voyelles se sont avérées plus sujettes aux erreurs. Plus précisément, les voyelles postérieures (fer_V_BACK ≈ 0.27) et les voyelles rhotiques (fer_V_RHOTIC ≈ 0.35) étaient des sources d'erreur significative. Plus précisément, les diphtongues ont présenté le taux d'erreur le plus élevé (≈0.45), reflétant la difficulté de modéliser les changements spectraux dynamiques et les voyelles multi-cibles en anglais.

Comme prévu, les décodeurs linéaires échouent à produire des résultats compétitifs. La configuration wav2vec + Linear s'effondre en sorties dégénérées (par exemple, des séquences répétitives), résultant en une WER de 1.0. Même avec les représentations plus fortes de mHuBERT-147, le décodeur linéaire produit des séquences à haute entropie, riches en voyelles, confirmant qu'un simple mappage linéaire est insuffisant pour décoder l'orthographe anglaise à partir d'embeddings acoustiques.

## 5.2 Yoruba (langue africaine)

Semblable à l'anglais, le modèle mHuBERT-147 + Transformer surpasse les autres configurations, réalisant le WER le plus bas (0.788) et TER (0.372). Bien que l'exactitude segmentale soit relativement robuste — avec des taux d'erreur sur les traits (FER) pour les consonnes et les voyelles de base compris entre 0,06 et 0,12 —, les traits suprasegmentaux restent un défi.

Le taux d'erreur tonale (TER) de 0,372 indique que plus d'un tiers des unités tonales sont mal classées. Une analyse des erreurs de caractéristiques révèle que le ton moyen (fer_TONE_M ≈ 0,34) était plus difficile à maîtriser que les tons Haut ou Bas. En outre, des qualités voyelles spécifiques telles que la racine de langue avancée (ATR) et la nasalisation ont montré des taux d'erreur élevés (0,14 et 0,11, respectivement). L'analyse qualitative suggère que, bien que le modèle capture le squelette segmentaire de Yoruba, il a du mal à désambiguiser les éléments lexicaux qui reposent uniquement sur le ton et les contrastes de voyelles à grain fin.

## 5.3 Uneme (notre nouvel ensemble de données)

Nous évaluons Uneme sur deux ensembles de tests distincts : la parole naturelle (uneme-ASR) et la parole soignée (careful_speech). Les résultats sont présentés dans le tableau 4. Sur l'ensemble de test de parole naturelle, le modèle mHuBERT-147 + Transformer atteint un WER de 0,997. Bien que le WER soit quasi-total, le CER (0,461) et le FER (0,267) indiquent que le modèle apprend des structures phonologiques malgré son incapacité à produire des items lexicaux corrects. Le taux d'erreur tonale est de 0,402.

De manière surprenante, les performances sur le jeu de données careful_speech étaient significativement plus mauvaises pour toutes les métriques. Le même modèle a donné un WER de 1,622, un CER de 0,837 et un FER de 0,515. Nous discutons des implications de ce résultat contre-intuitif dans la Section 6.

En comparant les résultats de mHuBERT-147 + Transformer à travers les deux jeux de données, nous observons une tendance constante dans les erreurs de caractéristiques. La caractéristique la moins performante est systématiquement V_BACK (FER=0.280 pour uneme-ASR, FER=0.373 pour careful_speech), suivie de près par d'autres caractéristiques de voyelles telles que V_HEIGHT_MID et V_ROUND. Cela indique que le modèle a systématiquement des difficultés à distinguer les contrastes de postériorité des voyelles (par exemple, /u/ vs. /i/), indépendamment du style de parole. De même, pour la prédiction de ton, DOWNSTEP (le ton non marqué) est systématiquement la catégorie la plus difficile ou est presque à égalité avec les erreurs de ton élevé. Par exemple, sur uneme-ASR, DOWNSTEP FER est de 0,565 tandis que High Tone FER est de 0,559. Cela suggère que le modèle a des difficultés particulières à apprendre l'absence de ton marqué comme une caractéristique prosodique distincte.

Nous notons également la dégradation extrême des performances de la baseline wav2vec + Linear. Avec un WER de 1,0 et un CER > 0,9, ce modèle ne parvient essentiellement pas à apprendre une cartographie significative, ce qui se reflète dans ses scores FER quasi aléatoires (par exemple, V_BACK > 0,99). Cela met en évidence que la simple application de grands encodeurs multilingues sans une profondeur de décodeur adéquate ou des données d'ajustement fin est insuffisante pour les langues peu dotées et tonales comme l'uneme.

## 6 Discussion

## 6.1 La validité de FER par rapport à WER

Nos résultats mettent en évidence l'inadéquation du taux d'erreur de mots (WER) pour les langues africaines peu dotées.

p06-01.png

Tableau 3 : Performance de l’ASR sur les ensembles de tests FLEURS en anglais et en yoruba. Le TER est rapporté uniquement pour le yoruba. Nous rapportons également le ton et la caractéristique (à l’exception du ton) avec le pire score (Worst F, Worst T).

p06-02.png

Tableau 4: Performances ASR sur les jeux de données Uneme (careful_speech et uneme-ASR) sur différents encodeurs. Nous rapportons le ton et la fonctionnalité (à l'exclusion du ton) avec le pire score (pire F, pire T). Le gras indique le meilleur résultat par jeu de données.

Pour Uneme, le WER se situe autour de 1,0 (100%) pour la plupart des modèles, ce qui implique une défaillance complète du système. Toutefois, le taux d'erreur de caractéristique (FER) donne une image différente. Le meilleur modèle Uneme atteint un FER de 0,267, ce qui signifie que près de 74 % des caractéristiques phonologiques ont été correctement prédites. Cette disparité indique que le modèle apprend avec succès le mappage acoustique-phonétique, mais manque certaines des caractéristiques linguistiques - par exemple les hauteurs de ton et de voyelle - nécessaires pour résoudre les sons en mots valides. Pour cette raison, le FER fournit une mesure plus nuancée (et moins pessimiste) du progrès, en particulier avec les langues en voie de disparition où le WER est souvent de 100%. FER fournit des informations qui seraient utiles pour améliorer la collecte de données et les caractéristiques linguistiques qui nécessitent plus d'attention.

## 6.2 Repenser la CER

En comparant les scores CER et WER, nos résultats soutiennent la même conclusion que K et al. (2024); Mortensen et al. (2016): que WER n'évalue pas adéquatement la performance d'un modèle, et peut être mieux remplacé par CER pour ASR multilingue. Nos résultats montrent que les scores WER se comportent mal sous l'entraînement à faibles ressources, tandis que le CER et le FER démontrent une plus grande stabilité.

Cependant, s'appuyer uniquement sur le CER présente des limitations significatives en termes de granularité d'évaluation. Bien que le CER serve de proxy pour l'exactitude phonétique dans une certaine mesure, il traite toutes les substitutions de caractères de manière égale, indépendamment de la distance phonétique. Une erreur de substitution impliquant un seul désaccord de caractéristique (par exemple, la sonorisation) est pénalisée de manière identique à une substitution impliquant plusieurs désaccords de caractéristiques. Ce manque de nuance rend l'évaluation à grains fins infaisable et obscurcit la réussite partielle du modèle dans l'apprentissage des structures phonologiques.

p07-01.png

Tableau 5 : Taux d'erreur de ton (TER) et taux d'erreur de caractéristiques de ton (FER) pour les jeux de données Uneme en utilisant différents encodeurs et décodeurs. Les colonnes FER détaillent les erreurs par catégorie de ton : Haut (H), Bas (L), et Descente (DS).

p07-02.png

Tableau 6 : Exemples de sorties ASR avec analyse des types d'erreurs. Les erreurs sont codées par couleur (la segmentation n'est pas mise en évidence) : erreur de ton uniquement, erreur de trait distinctif, suppression/insertion, erreurs mixtes, correct. Le modèle capture la plupart des traits segmentaux correctement tout en ayant des difficultés principalement avec les tons et la qualité des voyelles.

De plus, nous observons des écarts lorsque les modèles atteignent des scores élevés de FER malgré un faible CER. Ce phénomène se produit lorsqu'un modèle prédit de manière erronée une caractéristique spécifique à haute fréquence tout en prédisant correctement la majorité des autres caractéristiques. Dans de tels cas, la CER pénalise l'ensemble du caractère pour l'échec d'une seule caractéristique, tandis que la FER reflète avec précision que la majeure partie de l'information phonologique a été préservée.

Surtout, en comparant le CER avec le TER, il devient évident que le CER ne peut pas isoler l'impact des erreurs tonales dans le taux d'erreur global. Nos expériences sur les langues tonales, telles que Un-eme et Yoruba, révèlent que le TER est constamment plus élevé que les taux d'erreur pour les caractéristiques consonantiques et vocales. Par exemple, dans l'ensemble de test uneme-ASR utilisant l'encodeur mHuBERT-147, le modèle avait un TER de 0,402, tandis que les FER consonantiques et vocaliques étaient significativement plus bas (par exemple, FER syllabique et consonantique à 0,145). Cela confirme qu'une partie substantielle des erreurs au niveau des caractères ne provient pas de fautes de phonétique fondamentales, mais plutôt de prédictions erronées des contours intonatifs. Ce sont des connaissances linguistiques essentielles que FER et TER peuvent fournir, mais qui restent invisibles lorsqu’on s’appuie uniquement sur CER.

## 6.3 Tonalité et défis suprasegmentaux

Les tons restent un défi significatif. En Yoruba, le taux d'erreur de tonalité était de 0,372, ce qui est supérieur au FER global (0,151), le ton moyen contribuant au taux d'erreur le plus élevé.

De même, dans Uneme, le taux d'erreur de tonalité (TER) était de 0,402, le ton descendant contribuant au taux d'erreur le plus élevé. Le TER est significativement plus élevé que le FER global (0,267). Ces faits, pris ensemble, confirment que les caractéristiques spectrales standard dans des architectures comme HuBERT peuvent ne pas capturer suffisamment la signification de la hauteur sans un pré-entraînement ou une augmentation explicite.

## 6.4 Le paradoxe de la "parole prudente"

Une observation frappante est la dégradation des performances sur le jeu de données careful_speech. Intuitivement, la parole lente et articulée devrait être plus facile à reconnaître. Cependant, notre meilleur modèle s’est dégradé, passant d’un FER de 0,267 (naturel) à 0,515 (prudent).

Nous émettons l'hypothèse de deux raisons à cela. Tout d'abord, le décalage de domaine : Le modèle a été ajusté sur des données naturelles et conversationnelles, et la parole soignée ne fait pas partie de notre ensemble d'entraînement. La prosodie de la "parole soignée", caractérisée par des pauses exagérées, une syllabification distincte et des contours de hauteur modifiés, constitue probablement un décalage hors distribution pour le modèle. Deuxièmement, le surapprentissage du style de parole : Le modèle peut avoir surappris les taux de parole spécifiques et les schémas de co-articulation des locuteurs de l'ensemble d'entraînement. Cette constatation suggère que pour les langues à faibles ressources, la parole "propre" et lue mot à mot n'est pas toujours le meilleur ensemble de test si les données d'entraînement sont spontanées; le modèle s'attend au désordre de la parole naturelle.

## 6.5 Transformateur vs. décodeurs linéaires

Dans toutes les langues, le décodeur Transformer a significativement surpassé le décodeur Linéaire. En anglais, le décodeur Linéaire sur mHuBERT-147 a donné un WER de 1.074, tandis que le Transformer a réduit ce score à 0.511. Cela confirme que même avec des encodeurs pré-entraînés puissants, une simple projection linéaire est insuffisante pour mapper les représentations acoustiques à des tokens discrets, surtout lorsque le script cible (orthographe) nécessite une intégration tonale complexe (comme en Yoruba/Uneme).

## 7 Limites

Une limitation principale de notre cadre d'évaluation est sa forte dépendance à la qualité de la conversion graphème-phonème (G2P). Notre méthodologie repose sur une cartographie transparente entre l'orthographe de la langue cible et sa réalisation phonétique. Cette hypothèse vaut pour Uneme et Yoruba, où les systèmes d'écriture s'alignent étroitement avec l'alphabet phonétique international (IPA) et où les symboles sont fidèles aux sons. Cependant, l'application de ce cadre à des langues à orthographe profonde ou à correspondance son-symbole opaque nécessiterait des modèles G2P hautement précis et spécifiques à la langue, qui peuvent ne pas être disponibles pour de nombreuses langues sous-dotées en ressources.

De plus, notre conception expérimentale se concentre sur la précision des caractéristiques linguistiques mais ne tient pas compte de la variabilité extralinguistique. Nous n'avons pas explicitement modélisé les caractéristiques acoustiques spécifiques aux locuteurs, telles que l'âge, le genre, les accents et les idiolectes, qui peuvent influencer de manière significative la performance du modèle. De même, puisque nos enregistrements proviennent de longues heures d'enregistrement, il est difficile de segmenter par phrases significatives. À la place, nous utilisons Saymore et Audacity pour segmenter par pauses. Ces facteurs introduisent une variabilité acoustique et lexicale qui peut affecter la précision de la prédiction des caractéristiques, mais se situent en dehors du cadre de notre évaluation phonologique actuelle.

## 8 Conclusion

Ce travail présente une évaluation linguistiquement informée de l’ASR multilingue pour les langues africaines, en se concentrant sur le yoruba et l’uneme. En utilisant le taux d'erreur sur les traits (FER) et le taux d'erreur de ton (TER), nous démontrons que les métriques standard comme le WER masquent les progrès significatifs dans les contextes peu dotés. Nos expériences avec mHuBERT-147 montrent que bien que le modèle capte relativement bien les caractéristiques segmentaires (FER ≈ 0,15-0,27), il a du mal avec les caractéristiques suprasegmentales comme le ton et les changements de styles de parole.

Pour la langue Uneme, nous fournissons les premiers résultats de base, établissant que si la reconnaissance au niveau des mots reste un défi, la reconstruction phonologique est faisable. Les travaux futurs doivent se concentrer sur l'intégration d'encodeurs sensibles à la hauteur tonale et l'expansion des données textuelles pour combler l'écart entre l'exactitude phonétique et la correction lexicale. Nous concluons que la collaboration active entre linguistes et praticiens du TALN est essentielle pour créer des jeux de données et des cadres d'évaluation qui respectent la typologie linguistique des langues africaines.

## Notes

* Ces auteurs ont contribué de manière égale à ce travail.

1 https://pypi.org/project/g2p-en/

## Références

Lateef Adeleke. 2025. Uneme iron technology. Endangered Languages Archive. Accessed: 2025-10-05.

Audacity Team. 2025. Audacity: Free, open source, cross-platform audio software. https://www.audacityteam.org/. Version 3.7.4.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Marcely Zanon Boito, Vivek Iyer, Nikolaos Lagos, Laurent Besacier, and Ioan Calapodescu. 2024. mhubert-147: A compact multilingual hubert model. arXiv preprint arXiv:2406.06371.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. Fleurs: Few-shot learning evaluation of universal representations of speech. Preprint, arXiv:2205.12446.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369-376, New York, NY, USA. Association for Computing Machinery.

Michael Hassid, Tal Remez, Tu Anh Nguyen, Itai Gat, Alexis Conneau, Felix Kreuk, Jade Copet, Alexandre Defossez, Gabriel Synnaeve, Emmanuel Dupoux, Roy Schwartz, and Yossi Adi. 2023. Textually pre-trained speech language models. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. Preprint, arXiv:2106.07447.

Sukairaj Hafiz Imam, Tadesse Destaw Belay, Kedir Yassin Husse, Ibrahim Said Ahmad, Idris Abdulmumin, Hadiza Ali Umar, Muhammad Yahuza Bello, Joyce Nakatumba-Nabende, Seid Muhie Yimam, and Shamsuddeen Hassan Muhammad. 2025a. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. Preprint, arXiv:2510.01145.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025b. Automatic speech recognition for african low-resource languages: Challenges and future directions. In Proceedings of the Sixth Workshop on African Natural Language Processing (AfricaNLP 2025), pages 89-94.

Thennal D K, Jesin James, Deepa P Gopinath, and Muhammed Ashraf K. 2024. Advocating character error rate for multilingual asr evaluation. Preprint, arXiv:2410.07400.

Thennal D K, Jesin James, Deepa Padmini Gopinath, and Muhammed Ashraf K. 2025. Advocating character error rate for multilingual ASR evaluation. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 4926-4935, Albuquerque, New Mexico. Association for Computational Linguistics.

David R Mortensen, Patrick Littell, Akash Bharadwaj, Kartik Goyal, Chris Dyer, and Lori Levin. 2016. Panphon: A resource for mapping ipa segments to articulatory feature vectors. In Proceedings of COLING 2016, the 26th International Conference on Computational Linguistics: Technical Papers, pages 3475-3484.

Saul B Needleman and Christian D Wunsch. 1970. A general method applicable to the search for similarities in the amino acid sequence of two proteins. Journal of Molecular Biology, 48(3):443-453.

OpenAI. 2025. gpt-oss-120b & gpt-oss-20b Model Card. Preprint, arXiv:2508.10925.

Noam Shazeer. 2020. Glu variants improve transformer. Preprint, arXiv:2002.05202.

SIL International. 2025. Saymore: A tool for managing and analyzing language documentation data. https://software.sil.org/saymore/. Version 3.7.2.

Jianlin Su, Murtadha Ahmed, Yu Lu, Shengfeng Pan, Wen Bo, and Yunfeng Liu. 2024. Roformer: Enhanced transformer with rotary position embedding. Neurocomput., 568(C).

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2023. Attention is all you need. Preprint, arXiv:1706.03762.

Biao Zhang and Rico Sennrich. 2019. Root mean square layer normalization. Curran Associates Inc., Red Hook, NY, USA.

Chengrui Zhu, Keyu An, Huahuan Zheng, and Zhijian Ou. 2021. Multilingual and crosslingual speech recognition using phonological-vector based phone embeddings. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 1034-1041. IEEE.

## A Configuration expérimentale

Nous fournissons les hyperparamètres détaillés et les configurations utilisées dans nos expériences dans le tableau 7.

## B Inventaire des caractéristiques

Le tableau 8 présente l'inventaire complet des 24 caractéristiques phonétiques articulatoires utilisées pour l'évaluation de la FER. Ces caractéristiques sont classées en classes principales, réglages laryngés, manière et lieu d'articulation, propriétés des voyelles et caractéristiques suprasegmentales.

Chaque caractéristique peut prendre une valeur ternaire de {-1, 0, +1}, représentant l'absence, le statut indéfini ou la présence d'une propriété articulatoire spécifique. Notez que certains traits (par exemple, TONE_M, DOWNSTEP, V_ATR) sont spécifiques à la langue et sont actifs uniquement pour le yoruba ou l'uneme, tout en restant complétés par des zéros pour l'anglais.

Tableau 7 : Hyperparamètres et configurations du modèle. Tous les encodeurs ont été gelés pendant l'entraînement.

p10-01.png

## C Cartes de Caractéristiques

## C.1 Uneme

Le tableau 9 fournit des cartes de caractéristiques pour Uneme. Les segments sont basés sur l'orthographe de la langue, mais la plupart des symboles sont similaires à l'IPA, et ceux qui ne le sont pas représentent toujours des sons uniques.

## C.2 Yoruba

Le tableau 10 fournit des cartes de caractéristiques pour Yoruba. Les segments sont basés sur l'orthographe de la langue, mais la plupart des symboles sont similaires à l'IPA, et ceux qui ne le sont pas représentent toujours des sons uniques.

## C.3 Anglais

Le tableau 11 fournit des cartes de caractéristiques pour l'anglais. Les segments sont basés sur le format ARPABET.

Tableau 8 : Inventaire complet des caractéristiques articulatoires. Le modèle utilise un total de 24 caractéristiques. La colonne Portée indique si une caractéristique est universellement appliquée ou spécifique à certaines langues de notre jeu de données (anglais, yoruba, uneme).

p11-01.png

Tableau 9 : Matrice de caractéristiques phonétiques de l'uneme (24 vecteurs) utilisant des abréviations

p12-01.png

Tableau 10 : Matrice de caractéristiques phonétiques Yoruba (24 vecteurs) utilisant des abréviations

p13-01.png

Tableau 11 : Matrice de caractéristiques phonétiques en anglais (ARPABET) (24 vecteurs) utilisant des abréviations

p14-01.png
