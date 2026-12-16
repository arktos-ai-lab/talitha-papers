> Machine translation (fr) of "AfriCaption: Establishing a New Paradigm for Image Captioning in African Languages" by Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova, https://aclanthology.org/2026.africanlp-main.5/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRICAPTION : Établir un nouveau paradigme pour le sous-titrage des images dans les langues africaines

Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova

**Affiliations**  
Mardiyyah Oduwole1*  
Prince Mireku1,2*  
Fatimo Adebanjo1†  
Oluwatosin Olajide1† Mahi Aminu Aliyu1,3  
Jekaterina Novikova1‡  
1ML Collective  
2Ashesi University  
3Abubakar Tafawa Balewa University  


## Résumé

La recherche en IA multimodale s’est massivement concentrée sur les langues à ressources élevées, entravant la démocratisation des progrès dans le domaine. Pour y remédier, nous présentons AfriCaption, un cadre complet pour le sous-titrage multilingue des images dans 20 langues africaines et nos contributions sont triples: (i) un ensemble de données organisé construit sur Flickr8k, comprenant des légendes sémantiquement alignées générées via un processus de sélection et de traduction contextuelle; (ii) un pipeline dynamique et préservant le contexte qui assure une qualité continue grâce à l’assemblage et à la substitution adaptative du modèle; et (iii) le modèle AfriCaption, une architecture de vision au texte de 0,5 milliard de paramètres qui intègre SigLIP et NLLB200 pour la génération de légendes dans les langues sous-représentées. Ce cadre unifié garantit une qualité continue des données et établit la première ressource scalable de génération de légendes d'images pour les langues africaines sous-représentées, posant les bases d'une IA multimodale véritablement inclusive.

## 1 Introduction

Le fossé numérique dans l'IA multimodale est clairement évident, avec la plupart des avancées centrées autour de quelques langues occidentales sélectionnées, laissant les langues non occidentales, en particulier les langues africaines, sous-représentées (Longpre et al., 2024). Cette sous-représentation perpétue un cycle d’exclusion, où les systèmes d’apprentissage automatique ne parviennent pas à se généraliser aux contextes mondiaux et fonctionnent mal pour les locuteurs de langues à faibles ressources, créant un obstacle au développement inclusif de l’IA.

Les jeux de données et les modèles ont tous deux été deux piliers solides de l'apprentissage automatique depuis sa création, la performance d'un bon modèle découlant non seulement de son architecture ou de ses hyperparamètres d'entraînement, mais également du jeu de données fondamental sur lequel il est entraîné.

Les premiers jeux de données de référence tels qu'ImageNet (Deng et al., 2009) ont révolutionné la vision par ordinateur en fournissant des images annotées à grande échelle, permettant le développement de modèles d'apprentissage profond. De même, MS COCO (Lin et al., 2014), Flickr8k (Hodosh et al., 2013) et Visual Genome (Krishna et al., 2016) ont fourni des paires image-texte diverses, facilitant les avancées dans les tâches vision-langage comme la génération de légendes d'images et la réponse à des questions visuelles. Cependant, ces ensembles de données sont majoritairement monolingues, principalement en anglais, ce qui reflète un biais inhérent à la recherche sur l’IA (Gebru et al., 2018). La conséquence de cette homogénéité linguistique est un échec de généralisation des modèles d'IA dans des contextes non occidentaux, limitant leur utilisabilité et leur équité (Bender et al., 2021).

À cette fin, nous présentons AFRICAPTION: un modèle de sous-titrage d'images et un ensemble de données pour les langues africaines. AFRICAPTION fournit un ensemble de données de paires image-texte et un modèle de sous-titrage d’images qui, en plus de l’anglais, couvre 20 langues africaines, couvrant plusieurs familles de langues et régions. Au mieux de nos connaissances, il s’agit du premier modèle de sous-titrage d’images et du premier corpus de sous-titrage organisé de cette envergure conçu pour les langues africaines. Les contributions clés de notre travail incluent :

Le jeu de données AFRICAPTION contenant des légendes multilingues diversifiées : Nous créons un corpus de légendes lisibles par l'homme dans des langues africaines linguistiquement diverses, y compris l'Igbo, le Hausa, l'Ewe, le Yoruba, le Luganda, le Kinyarwanda et d'autres couvrant les familles Afro-Asiatique, Niger-Congo et Nilo-Saharien. AFRICAPTION répond au manque de couverture pour les langues africaines sous-dotées, créant des opportunités pour entraîner et évaluer des modèles tout en assurant la représentation de l'IA linguistique (Section 5).

p02-01.png

Figure 1 : Le pipeline adaptatif préservant le contexte, assurant une amélioration continue et une haute qualité des données.

Pipeline de préservation du contexte: Nous présentons un nouveau processus de traduction des sous-titres pour s'assurer que les sous-titres en langue africaine restent fidèles à la sémantique de l'image (Figure 1 et Section 4).

Le modèle de sous-titrage d’images AFRICAPTION : Nous présentons le premier modèle de sous-titrage d’images conçu pour générer des sous-titres dans un large éventail de langues africaines. Il est le premier à prendre en charge le sous-titrage des images pour la majorité des 20 langues africaines couvertes par notre ensemble de données. Le modèle aligne un encodeur de vision (SIGLIP) avec un décodeur de texte multilingue (NLLB) pour produire des légendes dans ces langues (Section 6).

Avec ce travail, nous espérons élargir le champ de la recherche et démocratiser l'IA, en veillant à ce que les technologies de pointe profitent à une communauté mondiale plutôt qu'aux seuls locuteurs de langues bien dotées en ressources.

## 2 Travaux connexes

Les efforts récents ont cherché à remédier à la sous-représentation des langues diverses dans l'IA multimodale. Un excellent exemple est le modèle CLIP d'OpenAI (Radford et al., 2021), qui aligne le texte et les images à l'aide d'ensembles de données à grande échelle principalement dans des langues à ressources élevées telles que l'anglais. Bien que CLIP ait démontré des capacités d'apprentissage zéro-shot impressionnantes, il a du mal à généraliser dans divers contextes linguistiques, en particulier pour les langues sous-représentées, telles que celles parlées à travers l'Afrique. De même, les modèles multilingues tels que mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020) et M2M-100 (Fan et al., 2020; Schwenk et al., 2019; El-Kishky et al., 2019) ont démontré la faisabilité de l'entraînement de systèmes d'IA à travers plusieurs langues, mais leur dépendance à des corpus textuels qui excluent souvent les langues peu dotées en ressources entraîne des performances sous-optimales pour les langues africaines (Kakwani et al., 2020).

L'un des efforts plus récents pour combler ce fossé est AViLaMa (Team, 2024), un grand modèle de pré-entraînement d'alignement texte-vision open-source spécifiquement ciblant les langues africaines. AViLaMa intègre la supervision de plusieurs langues africaines, y compris le swahili, le haoussa, le yoruba, l'igbo, le zoulou, le shona, l'arabe et l'amharique, aux côtés des langues occidentales, telles que l'anglais, le français et le portugais.

Malgré ces progrès, une limitation clé demeure: bon nombre de ces ensembles de données et modèles se concentrent fortement sur un petit sous-ensemble de langues africaines largement parlées, négligeant souvent les langues à faibles ressources qui sont tout aussi importantes pour la démocratisation de l’IA. En outre, de nombreux modèles multimodaux se concentrent principalement sur l'alignement texte-vision sans aborder le spectre complet de la diversité linguistique africaine dans le sous-titrage d'images et d'autres paramètres multimodaux. Bien que des jeux de données comme Multi30k (Elliott et al., 2016) et le CrissCrossed Captions Dataset (CxC) (Parekh et al., 2020) aient élargi la représentation multilingue, ils manquent encore de suffisamment d'inclusion des langues africaines.

Dans notre travail, nous visons à contribuer à l'inclusion des langues africaines dans les progrès dans le domaine multimodal en introduisant AFRICAPTION, le premier modèle de sous-titrage d'images et d'ensemble de données qui élargit le spectre linguistique et comprend 20 langues africaines. Cela garantit une représentation plus large, en particulier pour les langues sous-représentées. Contrairement aux efforts précédents qui se concentrent uniquement sur l'alignement texte-vision, notre jeu de données intègre à la fois des paires de texte et d'image du jeu de données Flickr8k bien connu (Hodosh et al., 2013), et notre modèle intègre l'encodeur de vision de SigLIP (Zhai et al., 2023) avec le décodeur de NLLB (Costa-Jussà et al., 2022), fournissant une ressource multimodale plus riche. Nous accordons également la priorité à l’inclusivité linguistique en veillant à ce que les légendes soient adaptées au contexte de chaque langue, favorisant ainsi des interactions nuancées avec divers groupes linguistiques. Nous visons à faciliter la recherche en intelligence artificielle multimodale multilingue pour les langues peu dotées en ressources et à permettre aux modèles de mieux généraliser à travers différentes langues, contribuant ainsi à un paysage mondial de l'IA plus inclusif.

## 3 Contexte

L'Afrique est l'une des régions les plus diversifiées sur le plan linguistique au monde. Les estimations suggèrent que le continent abrite entre 1 500 et 2 000 langues distinctes (Simons et Fennig, 2022)<sup>1</sup>. Ces langues couvrent plusieurs grandes familles, dont le Niger-Congo, l’Afro-asiatique, le Nilo-Saharien et le Khoisan, et présentent un large éventail de structures morphologiques. Dans de nombreuses langues africaines, en particulier au sein des familles Afro-Asiatique et Niger-Congo, la morphologie peut être extrêmement complexe.

De nombreuses langues africaines restent absentes des corpus malgré le fait qu'elles soient parlées par des dizaines de millions de personnes, ce qui a conduit au défi de l'écart significatif dans les ressources d'apprentissage automatique (ML). Par exemple, tandis que des langues comme le yoruba, le haoussa et l'igbo, qui ont collectivement des populations de locuteurs allant d'environ 20 à 50 millions, sont incluses dans certains jeux de données de ML, la grande majorité des langues d'Afrique reçoivent peu ou pas d'attention (Toure, 2025; EqualyzAI, 2025).

## 3.1 Risques de fausses déclarations

La sous-représentation des langues africaines dans les ensembles de données et les modèles de ML a des conséquences techniques et sociétales importantes. D'un point de vue technique, les modèles entraînés principalement sur des langues bien dotées en ressources échouent à se généraliser aux structures grammaticales et aux contextes uniques inhérents à de nombreuses langues africaines. Cela peut conduire à des performances dégradées, à une mauvaise interprétation des expressions idiomatiques et, en fin de compte, à des sorties erronées lorsque ces modèles sont appliqués dans des paramètres du monde réel. La question est aggravée par la complexité morphologique de nombreuses langues africaines, qui exige des modèles linguistiques adaptés qui peuvent capturer des nuances flexionnelles et des variations tonales (Kandybowicz et al., 2018). Les préjudices, cependant, vont bien au-delà des insuffisances techniques. Lorsque des langues parlées par des millions de personnes sont marginalisées dans la recherche sur l’IA, les locuteurs de ces langues sont effectivement exclus des avantages de la technologie moderne.

## 4 Pipeline préservant le contexte

Un système dédié et fiable pour l’obtention de données de qualité dans le contexte du TNL africain est un sujet rarement exploré. Cela est dû au fait que certains MT ont de meilleurs résultats dans certaines langues et de moins bons résultats dans d'autres. À cette fin, nous développons un pipeline simple et efficace (Figure 1) qui assure la qualité des données et des mises à jour continues grâce à une méthode d'assemblage et de substitution de modèles.

Nous commençons par utiliser l’ensemble de données Flickr8k (Hodosh et al., 2013) comme entrée dans plusieurs modèles de traduction automatique (MT) accessibles au public et construisons une cascade d’ensembles où chaque modèle est capable de traduire au moins une langue africaine. Nous générons et évaluons les similarités entre les embeddings en utilisant le BERT agnostique de langue (LaBSE) (Feng et al., 2020), comparé à d'autres méthodes comme la rétro-traduction de la langue cible vers l'anglais, ce qui élimine le besoin de ressources coûteuses en calcul.

Pour les langues prises en charge par plusieurs modèles, nous mesurons la similarité cosinus entre leurs traductions et conservons la version avec le score le plus élevé dans le jeu de données final. Pour assurer une qualité continue, nous introduisons un mécanisme de remplacement dynamique : lorsque de nouveaux modèles surpassent les précédents, c'est-à-dire qu'ils donnent des scores de similarité plus élevés, les traductions correspondantes sont mises à jour en conséquence. La nouveauté de notre approche réside dans la flexibilité de notre cadre, qui permet d'échanger des traductions de langue cible lorsque des modèles plus performants deviennent disponibles, assurant une amélioration continue sans compromettre l'intégrité des données.

Comme dernière étape pour assurer la qualité de l'ensemble de données, nous avons utilisé des filtres heuristiques pour filtrer les traductions suspectes. Inspirés par les travaux antérieurs sur le transformeur unifié texte-à-texte (Raffel et al., 2020) et les travaux sur le développement de filtres heuristiques par inspection des données (Penedo et al., 2025), nous avons conçu un mécanisme pour sélectionner des traductions proches de la précision. Nous mettons en œuvre une méthode d'inspection manuelle et d'élimination des traductions qui tombent en dessous d'un seuil défini. À partir de l'observation des langues traduites, une évaluation humaine manuelle sur un échantillon a révélé des traductions qui décrivent adéquatement une image sans perte de contexte, avaient des scores de similarité cosinus supérieurs à 0,53. Nous avons ensuite utilisé cela comme seuil pour sélectionner des traductions de qualité.

p04-01.png

Tableau 1 : Comparaison des jeux de données multilingues image-texte en fonction de la couverture des langues africaines. AFRICAPTION (Ours) est le seul jeu de données à soutenir explicitement 20 langues africaines, offrant une couverture plus large que les benchmarks existants.

Pour notre ensemble de données, la collection finale D est constituée de traductions t telles que le score de similarité d(t) se situe dans l’intervalle [0,53, 0,98]:

p04-02.png

Cette méthode permet d’assurer la qualité des données même pour les langues ayant un accès limité aux évaluateurs humains, ce qui est crucial pour créer des ensembles de données de langues sous-représentées avec de faibles ressources.

## 5 AFRICAPTION Ensemble de données

## 5.1 Sélection et traduction des données

Le jeu de données Flickr8k, qui se compose de 8 000 images, chacune accompagnée de cinq légendes générées par des humains, a été choisi particulièrement pour ses légendes denses après une revue humaine de quelques échantillons.

Sélection de la légende Pour compresser l'ensemble de données le plus petit possible, une seule légende devait être sélectionnée parmi les cinq pour représenter une seule image. Nous supposons que les meilleures légendes auront des similarités sémantiques lorsqu'elles sont comparées entre elles. Nous calculons un score de similarité cosinus entre toutes les paires de légendes, et la légende avec le score le plus élevé est sélectionnée afin d'éviter les biais potentiels inhérents à toute méthode de sélection singulière. Afin de garantir la préservation du contexte, essentielle pour les tâches multilingues, nous utilisons le modèle Sentence-BERT pré-entraîné du sentence transformer (Reimers et Gurevych, 2019) pour générer des représentations vectorielles des légendes.

Tirant parti de la capacité de traduction individuelle de plusieurs traducteurs automatiques, nous avons expérimenté avec des modèles SoTA qui prennent en charge les langues africaines, prouvées par la littérature pour avoir une performance égale. Notre expérience a utilisé NLLB200 (Team et al., 2022), M2M100 (Fan et al., 2020) et Azure Translate (Microsoft, 2023), dont les deux premiers sont des modèles disponibles au public.

## 5.2 Assurance qualité

Pour évaluer la qualité des traductions dans AFRICAPTION, nous avons adopté une approche à deux volets: (1) une évaluation automatisée de la similitude à l'aide d'une méthode de rétrotraduction et (2) une évaluation humaine pour assurer la fidélité contextuelle.

Évaluation automatique Le processus automatique a tiré parti d’une stratégie de rétrotraduction utilisant le modèle NLLB200 (Team et al., 2022) MT. Nous avons traduit les sous-titres de l'anglais vers les langues cibles, puis de nouveau vers l'anglais. La similarité cosinus entre la légende originale et la légende rétro-traduite a été calculée entre les embeddings des deux légendes, originale et traduite. Pour préserver le contexte, les embeddings ont été générés en utilisant le modèle Sentence-BERT tel que décrit dans notre processus de sélection de légendes 5.1.

Évaluation humaine Pour compléter l'évaluation automatique, nous avons mené une étude d'évaluation humaine sur quatre langues : le yoruba, l'igbo, le haoussa et l'éwé. Nous avons choisi ces langues en fonction de leur proximité avec les communautés où ces langues sont parlées et pour couvrir un mélange de scénarios à ressources élevées et faibles. Yoruba et Hausa sont largement parlés et ont un support de MT relativement meilleur (nous avons utilisé Azure et NLLB pour Yoruba, NLLB pour Hausa), tandis que Igbo et Ewe sont moins pris en charge (tous deux utilisés NLLB; Ewe est particulièrement faible en ressources).

Nous avons recueilli des réponses de locuteurs natifs de ces langues. Au total, 102 évaluations Yoruba, 38 Igbo, 37 Hausa et 2 Ewe ont été collectées. Nous avons retiré un petit nombre de réponses qui étaient manifestement invalides (p. ex., les répondants qui ont donné tous les 1 ou tous les 10 sans variation, ce que nous soupçonnions ne pas être authentique).

## 5.3 Résultats

Le tableau 2 montre nos efforts pour évaluer les traductions automatiques à l'aide de BLEU, qui sont des métriques couramment appliquées dans les MT (Papineni et al., 2002 ; Popović, 2015). Bien que ces métriques captent les tendances générales de la qualité, nous observons une variance considérable de la qualité de la traduction entre les langues lorsqu'elles sont évaluées à l'aide de BLEU (certaines langues obtiennent des scores relativement élevés tandis que d'autres restent plus basses). Un facteur clé est que de nombreux systèmes de TA effectuent de meilleures performances dans le sens direct (Eng → cible) que dans le sens inverse (cible → Eng). Par conséquent, notre approche de rétrotraduction peut produire des scores artificiellement bas, en particulier pour les langues morphologiquement complexes ou extrêmement pauvres en ressources (Graham et al., 2019). Nous complétons donc BLEU avec des contrôles de similarité sémantique et des évaluations humaines pour une évaluation de qualité plus robuste.

p05-01.png

Tableau 2: scores BLEU pour l'ensemble de données AfriCaption dans 20 langues africaines. Les codes linguistiques suivent les normes ISO 639-3.

Analyse de l'évaluation humaine Nous avons constaté que le yoruba avait la meilleure qualité de traduction selon l'évaluation humaine, le haoussa étant le pire, et l'igbo et l'éwé intermédiaires (Figure 3, gauche). L'écart type des scores était d'environ 2,5-3,0 pour tous, montrant une assez large diffusion d'opinions ou une qualité variable entre les différentes légendes.

Le yoruba a démontré la plus grande cohérence, avec un ICC moyen de 0,68 (accord modéré). Igbo et Hausa ont montré un accord plus faible, avec des ICC de 0,52 et 0,41, respectivement. L'accord catégoriel a reflété les tendances des ICC. Le yoruba a atteint le kappa de Fleiss κ = 0,32 (modéré), tandis que l'igbo et le haoussa ont obtenu κ = 0,32 et κ = 0,32, respectivement.

L’accord modéré pour Yoruba s’aligne avec ses pipelines de traduction automatique (MT) relativement robustes (NLLB et Azure Translate) et sa simplicité syntaxique. Par exemple, l'expression "balançoire à siège rouge" a été traduite en douceur comme "ìyípadà ìjókòó pupa" (Yoruba), recevant 78% d'excellentes notes. En revanche, le faible accord d'Hausa est en corrélation avec des erreurs grammaticales (par exemple, "kayaks" mal traduit par "teku", un terme général pour "mer") et des données d'entraînement MT limitées (Costa-Jussa et al., 2022). Les scores bimodaux de l'igbo proviennent probablement d'un traitement incohérent des phrases idiomatiques, telles que "taking a swing" traduit littéralement par "ewere swing" (igbo), que 41% des évaluateurs ont jugé médiocre.

La traduction yoruba a mal interprété "prendre un swing"; un idiome délicat, menant à la confusion. De même en haoussa, "Three people participate in rock climbing." a reçu une moyenne basse de 4,4 ; la traduction en haoussa a apparemment perdu l'idée de "rock climbing" (peut-être en traduisant littéralement de manière étrange). D'autre part, les évaluateurs Hausa ont donné 8,6 en moyenne à "Femmes marchant dans la rue.", indiquant que les légendes simples ont été bien traitées. Igbo a montré une tendance polarisée: plusieurs légendes ont été classées très élevées ( 8,0-8,3), mais quelques-unes étaient faibles ( 4,6-5,4). Cela suggère que le MT Igbo a parfois produit d'excellents résultats et parfois échoué, peut-être en raison d'une couverture de données d'entraînement incohérente pour un certain vocabulaire. Les données Ewe sont trop rares pour tirer des conclusions solides, mais il est intéressant de noter que les deux évaluateurs Ewe étaient en désaccord sur de nombreux points (l'un a donné des scores beaucoup plus faibles que l'autre), reflétant la subjectivité ou peut-être des différences dans le dialec. L'évaluation humaine effectuée valide que les légendes traduites par machine AFRICAPTION sont généralement compréhensibles et contextuellement pertinentes, bien que non parfaites. Ils fournissent un banc d'essai réaliste : les modèles entraînés sur ou évalués contre ces légendes rencontreront certains "bruit" ou erreurs comme le montre la sortie de notre modèle.

## 6 Modèle AFRICAPTION

Le modèle AFRICAPTION est un modèle vision-encodeur-texte-décodeur qui intègre un encodeur de vision pré-entraîné avec un décodeur de modèle de langage séquence-à-séquence pré-entraîné (Figure 2), conçu spécifiquement pour le sous-titrage d'images multilingues dans les langues africaines à faibles ressources. Étant donné une image d'entrée et un code de langue désigné, AFRICAPTION génère des sous-titres de manière autorégressive, produisant du texte dans la langue cible spécifiée. Notre modèle est capable de générer des sous-titres dans jusqu'à 20 langues africaines énumérées dans la section 5, comblant ainsi une lacune critique dans le sous-titrage des images pour les langues à faibles ressources. AFRICAPTION se compose de trois composants: l'encodeur Vision de SigLIP, le décodeur NLLB et un projecteur linéaire.

## 6.1 Encodeur

Pour notre encodeur de vision, nous utilisons la variante multilingue publiquement disponible de l'encodeur d'image de SigLIP (Zhai et al., 2023), qui est adapté pour prendre en charge plusieurs langues. Ce modèle utilise la perte sigmoïde au lieu de la perte softmax pour le pré-entraînement contrastif des paires image-texte, démontrant des performances de pointe, en particulier compte tenu de sa petite taille

p06-01.png

Tableau 3 : Qualité de la traduction entre les langues mesurée par les scores BLEU et ChrF++. Les codes de langue (par exemple, amh pour l'amharique, afr pour l'afrikaans, etc.) suivent les normes ISO 639-3. Les définitions complètes des langues sont fournies en Annexe 6.

p06-02.png

Figure 2: Architecture du modèle AFRICAPTION.

## 6.2 Décodeur

Pour notre décodeur de texte, nous utilisons le point de contrôle (checkpoint) publiquement disponible de NLLB (Costa-Jussà et al., 2022), qui couvre 200 des langues parlées dans le monde (dont 20 sur lesquelles AFRICAPTION se concentre). Dans notre configuration, le décodeur NLLB génère une séquence de tokens de mots conditionnée par les caractéristiques visuelles extraites par l'encodeur SigLIP. Le décodeur NLLB produit la sortie séquentiellement et emploie un mécanisme de masquage d'attention qui limite chaque jeton généré pour assister seulement aux jetons précédemment générés, assurant ainsi un processus de génération autorégressif. Le tokeniseur de NLLB gère la tokenisation spécifique à la langue.

## 6.3 Intégration de Vision-Encoder-Text-Decoder

L'encodeur d'image et le décodeur de texte sont intégrés en utilisant une version modifiée de la classe VisionEncoderDecoderModel de Hugging Face. Les caractéristiques visuelles produites par l'encodeur sont projetées pour correspondre à la taille cachée du décodeur, assurant ainsi la compatibilité lors de la réalisation de l'attention croisée encodeur-décodeur. Pendant l'entraînement, le modèle prépare l'entrée du décodeur en décalant la séquence cible vers la droite, garantissant que chaque token de sortie ne porte attention qu'aux tokens précédents, comme requis dans l'apprentissage séquence à séquence. Enfin, une couche linéaire lm_head est appliquée pour projeter les états cachés du décodeur à la taille du vocabulaire, et une fonction softmax produit la distribution de probabilité sur les jetons cibles. Cette conception permet une attention croisée encodeur-décodeur sans heurts et un entraînement de bout en bout, et elle est pertinente pour notre tâche de choix, la légende d'image.

## 6.4 Formation

L'entraînement d'AFRICAPTION suit une technique d'entraînement de réglage fin en deux étapes, que nous détaillons dans cette section.

Étape 0 : Pré-entraînement sélectif des couches
Tout d'abord, nous prenons les points de contrôle publics des modèles pré-entraînés disponibles et les intégrons à l'aide d'une classe Vision-Encoder-TextDecoder personnalisée de Hugging Face pour inclure une tête LM à la couche finale du décodeur NLLB (Costa-Jussà et al., 2022). Nous entraînons la dernière couche du modèle d'encodeur de vision ainsi que la couche de projection linéaire dans le but d'aligner les modalités image et texte. SigLIP (Zhai et al., 2023) utilise traditionnellement un modèle de langage encodeur ; cependant, la plupart des modèles de langage avec des capacités de traduction de langues africaines sont soit des transformateurs uniquement décodeur, soit des modèles de langage encodeur-décodeur. Nous optons pour le décodeur NLLB, car il possède de bonnes capacités de traduction de langues africaines par rapport à d'autres modèles de langage multilingues. Nous nous entraînons pour 40 époques, en utilisant un lr de 2.0e-5 et une taille de lot de 16 sur un GPU L4.

Étape 1 : Pré-entraînement multimodal. À cette étape, nous pré-entraînons le modèle résultant de l'étape 1 pour la tâche de description d'image. L'objectif est d'avoir un modèle qui a acquis des compétences en description d'image et qui soit capable de générer des descriptions d'image correctes dans 20 langues africaines. Nous ne gelons aucune couche dans nos modèles comme nous l'avons fait lors de la première étape. Il est courant de garder l'encodeur d'image figé pendant cette étape en raison des résultats de LiT [132], rapportant un réglage multimodal des encodeurs d'image pré-entraînés dégradant leurs représentations. Des études comme CapPa (Tschannen et al., 2023) et (Wan et al., 2024) ont montré que les tâches de sous-titrage peuvent fournir des signaux précieux aux encodeurs d'image, leur permettant d'apprendre des capacités de compréhension spatiale et relationnelle que les modèles contrastifs comme CLIP ou SigLIP manquent généralement. Par conséquent, nous ne gelons pas l'encodeur d'image. Nous utilisons un échauffement linéaire lent pour notre taux d'apprentissage et une décroissance inverse de la racine après la phase d'échauffement, ce qui aide d'abord à stabiliser l'entraînement (via l'échauffement) puis à maintenir un taux d'apprentissage lentement décroissant pour permettre au modèle d'entraîner ses paramètres au fil du temps. Nous nous entraînons pendant 30 époques en utilisant un lr de 2.0e-5 et une taille de lot de 16 sur un GPU L4.

## 6.5 Résultats et analyse

Le modèle a démontré une amélioration constante à travers les époques d'entraînement, comme en témoigne la réduction progressive à la fois de la perte d'entraînement et de la perte de validation, indiquant une amélioration globale de la confiance du modèle et de la généralisation.

p07-01.png

Tableau 4 : Comparaison des performances entre Pangea et AFRICAPTION par langue.

Le tableau 4 présente une comparaison des performances entre le modèle AFRICAPTION et le modèle Pangea, un modèle multimodal multilingue de pointe et à poids ouvert pour les mesures BLEU, CIDEr et SPICE. Le tableau 5 montre la sortie de nos modèles et il capture efficacement le contexte des images et génère des phrases complètes. Dans certains cas, il produit des mots sémantiquement similaires à ceux des légendes de vérité terrain, tandis que dans d'autres, il omet un ou deux mots dans la légende. Pour les traductions en anglais, nous surlignons en rouge les mots manquants ou non liés, indiquant qu’ils ne s’alignent pas avec l’image ou la légende de la vérité sur le terrain. Les mots qui sont contextuellement similaires, tels que les variations de temps verbaux (par exemple, un verbe au présent dans la vérité terrain apparaissant au passé dans la sortie du modèle) sont marqués en jaune pour refléter leur quasi-équivalence de sens.

## 7 Discussion

Nos résultats montrent que le modèle est capable de générer des légendes d'images dans une variété de langues africaines, atteignant des résultats de haute qualité dans certains cas tout en faisant face à des défis dans d'autres. Il surpasse systématiquement le modèle Pangea dans les deux langues qui se chevauchent ; voir le tableau détaillé dans le Tableau 4. Cependant, les performances varient encore, révélant des limitations plus larges dans les outils existants pour le traitement des langues africaines. Ces résultats soulignent le besoin continu de systèmes d’IA multilingues plus robustes, en particulier pour les contextes à faibles ressources.

Un facteur clé contribuant à cette disparité est la représentation inégale des langues africaines dans les modèles actuels de MT « massivement multilingues ». Des langues comme le haoussa et le yoruba, qui ont une présence numérique relativement plus forte et qui étaient probablement mieux représentées dans les données d'entraînement, ont donné de meilleurs résultats par rapport à des langues comme l'éwé ou le dinka. Cela suggère que toutes les langues africaines ne bénéficient pas de la même manière de tels modèles, renforçant la nécessité de jeux de données d'entraînement plus inclusifs et équilibrés. Cela soulève une question importante : pouvons-nous obtenir de meilleures traductions en tirant parti de langues étroitement apparentées? Par exemple, la forte performance en luganda, une langue bantoue, suggère le potentiel d'améliorer les sous-titres pour d'autres langues bantoues comme le zoulou ou le xhosa si elle est étendue à ces langues. Notre ensemble de données fournit une référence pour de telles explorations, offrant une base pour tester des modèles de MT affinés sur des tâches de sous-titrage dans diverses langues africaines.

## 8 Conclusion

Nous avons présenté AFRICAPTION, une famille du modèle multimodal multilingue qui génère des légendes d'images dans 20 langues africaines et l'ensemble de données composé de 8k échantillons image-texte dans 20 langues africaines et en anglais. Ensemble, le modèle et le jeu de données abordent le problème d'exclusion des langues africaines dans le domaine vision-langage, posant les bases d'une inclusivité plus large dans l'IA multimodale. AfriCaption sert de base à de futures recherches sur le sous-titrage multilingue des images et l’apprentissage multimodal. Nous mettons notre ensemble de données et notre modèle à disposition du public sur hugging face et nous espérons que cela stimule le développement de modèles d’IA plus inclusifs qui peuvent comprendre et légender les images dans les langues parlées par les différentes communautés en Afrique.

À l’avenir, nous prévoyons d’adopter une approche participative, semblable à celle de Masakhane, pour affiner et valider les sous-titres. Nous plaidons également pour l'intégration d'images et de descriptions spécifiques à la culture afin de garantir que les modèles résonnent avec divers contextes africains. En fin de compte, AFRICaption est une étape pivot pour combler le fossé des ressources multimodales et favoriser des systèmes d'IA équitables et multilingues.

## 9 Limites

Alors qu’AFRICAPTION fait progresser de manière significative l’inclusivité multilingue de l’IA, elle met également en évidence des lacunes systémiques dans la recherche sur les langues à faibles ressources. La qualité de la traduction reste inégale, par exemple, le yoruba surpasse des langues comme le haoussa, l'éwé ou le dinka grâce à une représentation numérique plus riche, et les métriques d'évaluation standard par rétro-traduction (par exemple, BLEU) manquent souvent de nuances sémantiques dans les langues morphologiquement complexes. De plus, une implication limitée de la communauté dans l'évaluation humaine peut négliger des erreurs subtiles, nuancées culturellement.

Au-delà de ces lacunes méthodologiques, ce travail manque également de conscience culturelle. Bien que notre ensemble de données et nos modèles représentent un pas en avant vers le sous-titrage d’images en langues africaines pour les conversations quotidiennes de base, ils ne capturent pas encore le contexte culturel plus profond inhérent à l’utilisation de la langue, comme les expressions idiomatiques, les normes sociales ou les références culturelles spécifiques. Les futures itérations de ce travail bénéficieraient d’une meilleure intégration des perspectives culturelles, garantissant que les sous-titres reflètent non seulement l’exactitude linguistique, mais aussi les réalités vécues des communautés africaines.

## Notes

* Contribution égale.

† Contribution égale.

‡ Superviseur.

1 L'Ethnologue rapporte une gamme similaire, bien que les chiffres varient avec les nouvelles enquêtes.

## Références

Emily M. Bender, Timnit Gebru, Angelina McMillanMajor, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? . In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610-623, New York, NY, USA. Association for Computing Machinery.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. 2009. Imagenet: A large-scale hierarchical image database. In 2009 IEEE Conference on Computer Vision and Pattern Recognition, pages 248-255.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzman, and Philipp Koehn. 2019. A massive collection of cross-lingual web-document pairs. arXiv preprint arXiv:1911.06154.

Desmond Elliott, Stella Frank, Khalil Sima'an, and Lucia Specia. 2016. Multi30k: Multilingual english-german image descriptions. CoRR, abs/1605.00459.

EqualyzAI. 2025. Training language models (llms) for low-resource african languages.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. Preprint, arXiv:2010.11125.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Language-agnostic bert sentence embedding. arXiv preprint arXiv:2007.01852.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna M. Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. CoRR, abs/1803.09010.

Yvette Graham, Barry Haddow, and Philipp Koehn. 2019. Translationese in machine translation evaluation. Preprint, arXiv:1906.09833.

Micah Hodosh, Peter Young, and Julia Hockenmaier. 2013. Framing image description as a ranking task: Data, models and evaluation metrics. Journal of Artificial Intelligence Research, 47:853-899.

Divyanshu Kakwani, Anoop Kunchukuttan, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020. Indicnlpsuite: Monolingual corpora, evaluation benchmarks and pre-trained multilingual language models for indian languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4948-4961, Online. Association for Computational Linguistics.

Jason Kandybowicz, Travis Major, Harold Torrence, and Philip T Duncan. 2018. African linguistics on the prairie: Selected papers from the 45th Annual Conference on African Linguistics. Language Science Press.

Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. 2016. Visual genome: Connecting language and vision using crowdsourced dense image annotations. CoRR, abs/1602.07332.

Xirong Li, Chaoxi Xu, Xiaoxu Wang, Weiyu Lan, Zhengxiong Jia, Gang Yang, and Jieping Xu. 2019. Coco-cn for cross-lingual image tagging, captioning and retrieval. Preprint, arXiv:1805.08661.

Tsung-Yi Lin, Michael Maire, Serge J. Belongie, Lubomir D. Bourdev, Ross B. Girshick, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C. Lawrence Zitnick. 2014. Microsoft COCO: common objects in context. CoRR, abs/1405.0312.

Shayne Longpre, Nikhil Singh, Manuel Cherep, Kushagra Tiwary, Joanna Materzynska, William Brannon, Robert Mahari, Naana Obeng-Marnu, Manan Dey, Mohammed Hamdy, and 1 others. 2024. Bridging the data provenance gap across text, speech and video. arXiv preprint arXiv:2412.17847.

Microsoft. 2023. Azure translator. Accessed: 2024-03-22.

Youssef Mohamed, Runjia Li, Ibrahim Said Ahmad, Kilichbek Haydarov, Philip Torr, Kenneth Ward Church, and Mohamed Elhoseiny. 2024. No culture left behind: Artelingo-28, a benchmark of wikiart with captions in 28 languages. Preprint, arXiv:2411.03769.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Annual Meeting of the Association for Computational Linguistics.

Zarana Parekh, Jason Baldridge, Daniel Cer, Austin Waters, and Yinfei Yang. 2020. Crisscrossed captions: Extended intramodal and intermodal semantic similarity judgments for MS-COCO. CoRR, abs/2004.15020.

Guilherme Penedo, Hynek Kydlíček, Anton Lozhkov, Margaret Mitchell, Colin A Raffel, Leandro Von Werra, Thomas Wolf, and 1 others. 2025. The fineweb datasets: Decanting the web for the finest text data at scale. Advances in Neural Information Processing Systems, 37:30811-30849.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392-395, Lisbon, Portugal. Association for Computational Linguistics.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. CoRR, abs/2103.00020.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(140):1-67.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2019. Ccmatrix: Mining billions of high-quality parallel sentences on the web. arXiv preprint arXiv:1911.04944.

Gary F. Simons and Charles D. Fennig, editors. 2022. Ethnologue: Languages of the World (25th ed.). SIL International, Dallas, TX.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, and 1 others. 2024. Aya dataset: An open-access collection for multilingual instruction tuning. arXiv preprint arXiv:2402.06619.

Krishna Srinivasan, Karthik Raman, Jiecao Chen, Michael Bendersky, and Marc Najork. 2021. Wit: Wikipedia-based image text dataset for multimodal multilingual machine learning. Preprint, arXiv:2103.01913.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Sartify LLC Research Team. 2024. Avilama: Learning visual concepts directly from african languages supervision. To be inserted.

Ashish V. Thapliyal, Jordi Pont-Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. Preprint, arXiv:2205.12522.

Matene Toure. 2025. AI for the world, or just the West? How researchers are tackling Big Tech's global gaps - zdnet.com. [Accessed 27-03-2025].

Michael Tschannen, Manoj Kumar, Andreas Steiner, Xiaohua Zhai, Neil Houlsby, and Lucas Beyer. 2023. Image captioners are scalable vision learners too. Advances in Neural Information Processing Systems, 36:46830-46855.

Bo Wan, Michael Tschannen, Yongqin Xian, Filip Pavetic, Ibrahim M Alabdulmohsin, Xiao Wang, André Susano Pinto, Andreas Steiner, Lucas Beyer, and Xiaohua Zhai. 2024. Locca: Visual pre-training with location-aware captioners. Advances in Neural Information Processing Systems, 37:116355-116387.

Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. 2023. Sigmoid loss for language image pre-training. In Proceedings of the IEEE/CVF international conference on computer vision, pages 11975-11986.

## A Annexe

## Enquête sur les ensembles de données - Évaluation humaine

p10-01.png

Figure 3 : Un graphique de la moyenne des scores humains par langue avec des barres d'erreur indiquant l'écart-type.

Nous avons créé des enquêtes d'évaluation où les locuteurs natifs ont été présentés avec le sous-titre original en anglais et le sous-titre traduit dans leur langue. Pour chaque paire de sous-titres, nous avons demandé aux évaluateurs d'évaluer la pertinence de la traduction sur une échelle de 1 à 10, avec des instructions indiquant que 1 signifie «traduction complètement fausse», 5 signifie «essentiel compréhensible mais avec des erreurs» et 10 signifie «traduction parfaite qui préserve le plein sens». Nous leur avons également demandé de signaler toute erreur catastrophique, comme lorsque la traduction dit quelque chose de complètement différent de la légende originale.

Qualité perçue des données par rapport à la longueur moyenne : La figure 5 compare le nombre moyen de mots par légende linguistique dans notre ensemble de données. Il montre que notre ensemble de données atteint un équilibre raisonnable dans la longueur des sous-titres dans 20 langues africaines, les sous-titres anglais fournissant une base de référence. Le nombre moyen de mots cohérents suggère que les traductions ne sont ni trop brèves ni trop verbeuses, préservant ainsi les informations essentielles tout en assurant la lisibilité. Selon des études antérieures (Singh et al., 2024), la longueur de légende équilibrée est une caractéristique clé pour prévenir le biais du modèle et améliorer l'interprétabilité. Cette caractéristique rend notre ensemble de données bien adapté aux modèles d'apprentissage qui ont besoin de généraliser à travers divers contextes linguistiques.

p10-02.png

Figure 5 : Nombre moyen de mots par langue dans le jeu de données AFRICaption. Le graphique met en évidence les variations des longueurs de légendes entre les différentes langues.

p11-01.png

Tableau 5 : Comparaison des traductions de référence et des sorties de notre modèle pour 3 langues africaines

p11-02.png

Figure 4 : Distributions des scores pour le Yoruba, l'Igbo et le Hausa. On observe que plus de 50 % des évaluations du Yoruba étaient de 8 ou plus, et environ 20 % étaient des 10 parfaits. La distribution du Hausa est plus plate, avec un mode autour de 10 (16 % des scores étaient de 10) mais aussi une partie substantielle de scores faibles (les évaluations de 1 à 4 représentaient environ 35 % des réponses du Hausa, contre seulement environ 18 % pour le Yoruba). La distribution de l'Igbo est bimodale - elle présente une forte incidence de scores de 9 à 10 (environ un tiers des évaluations de l'Igbo étaient de 9 ou 10, similaire au Yoruba) et une part notable de scores très faibles (les 1, 2, 3 représentaient environ 21 % pour l'Igbo, contre environ 9 % pour le Yoruba). Cette bimodalité s'aligne avec l'observation antérieure selon laquelle les traductions de l'Igbo étaient soit excellentes, soit médiocres.

p12-01.png

Tableau 6: Langues et leurs définitions.

p12-02.png

Tableau 7 : Aperçu statistique des caractéristiques linguistiques. Codes de langue : afr (afrikaans), amh (amharique), bem (bemba), cjk (tchokwé), dik (dinka), dyu (dyula), ewe (éwé), fuv (peul), hau (haoussa), ibo (igbo), kik (kikuyu), kab (kabyle), kam (kamba), kon (kongo), kmb (kimbundu), lua (luba-katanga), lug (ganda), lin (lingala), kin (kinyarwanda), yor (yoruba).
