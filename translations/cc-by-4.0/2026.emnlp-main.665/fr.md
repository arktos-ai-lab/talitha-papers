> Machine translation (fr) of "NaijaS2ST: A Multi-Accent Benchmark for Speech-to-Speech Translation in Low-Resource Nigerian Languages" by Marie Maltais, Yejin Jeon, Min Ma, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Maryam Ibrahim Mukhtar, Daud Abolade, Okepefi Joel Monday, Johnson Sewedo Okepefi, David Ifeoluwa Adelani, https://aclanthology.org/2026.emnlp-main.665/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## NaijaS2ST: Une référence multi-accents pour la traduction parole-parole dans les langues nigérianes à faibles ressources

Marie Maltais, Yejin Jeon, Min Ma, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Maryam Ibrahim Mukhtar, Daud Abolade, Okepefi Joel Monday, Johnson Sewedo Okepefi, David Ifeoluwa Adelani

**Affiliations**  
Marie Maltais1,2, Yejin Jeon1,2, Min Ma3, Shamsuddeen Hassan Muhammad4,5,  
Idris Abdulmumin4,6, Maryam Ibrahim Mukhtar4, Daud Abolade7, Joel Okepefi8,  
Johnson Sewedo8, David Ifeoluwa Adelani1,2,9  
1Mila - Quebec AI Institute, 2McGill University, Canada 3Google DeepMind, 4Hausa NLP,  
5Imperial College, United Kingdom, 6University of Pretoria, South Africa, 7Masakhane NLP,  
8Naijá Wikipedia Community, and 9Canada CIFAR AI Chair  


## Résumé

La traduction de la parole pour les langues à faibles ressources est limitée par la rareté des données de parole parallèle de haute qualité, ce qui est particulièrement prononcé dans les contextes linguistiques africains. Pour remédier à cela, nous introduisons NaijaS2ST, un jeu de données de traduction de la parole parallèle couvrant l'igbo, le haoussa, le yorùbá et le pidgin nigérian appariés avec l'anglais. Le jeu de données contient plus de 40 heures de parole par langue et inclut plusieurs variations de locuteurs et d'accents pour refléter des conditions réalistes. En utilisant NaijaS2ST, nous évaluons des approches en cascade, de bout en bout (E2E), et basées sur AudioLLM dans les directions de traduction bidirectionnelles (XX↔Anglais). Nos résultats montrent que les LLMs audio few-shot sont plus efficaces que les méthodes en cascade et E2E ajustées finement pour la traduction de la parole vers le texte. Pour la traduction de la parole à la parole, cependant, les paradigmes en cascade et LLM audio fonctionnent de façon comparable, soulignant la nécessité de modèles plus forts spécifiques à la tâche. NaijaS2ST offre une base solide pour faire avancer la recherche sur la traduction de la parole multilingue à faibles ressources. Nous mettons le jeu de données à disposition en open source ici : NaijaS2ST Huggingface Dataset ; et le code ici : NaijaS2ST Code.

## 1 Introduction

Les technologies de traduction jouent un rôle central en permettant un accès équitable à l’information et en facilitant la communication indépendamment des frontières linguistiques (Naveen et Trojovský, 2024). Ces dernières années, les progrès réalisés dans les architectures neuronales ont conduit à des améliorations substantielles tant dans la traduction de la parole vers le texte (S2TT) que dans la traduction de la parole vers la parole (S2ST). Plus important encore, ces améliorations n'ont pas été portées par les seules avancées architecturales, mais ont historiquement dépendu de la disponibilité de grands corpus parallèles.

Ces progrès, cependant, se sont concentrés de manière disproportionnée sur un petit ensemble de langues à ressources élevées. En conséquence, ce qui a commencé comme un moyen de réduire les barrières linguistiques et de permettre un accès plus large à l'information et à la communication n'a pas pleinement atteint ses objectifs, car les avantages des systèmes de traduction modernes restent inaccessibles à une grande partie de la population mondiale. Cette disparité est particulièrement évidente pour les langues africaines, qui représentent une part importante de la diversité linguistique mondiale. En fait, parmi les quelque 2 000 langues de l’ensemble de données Flores-101 (Goyal et al., 2022) largement utilisé, seulement 0,85 % sont africaines. Le plus récent FLORES-200 a ajouté le haoussa, l'igbo et le yorùbá, parmi d'autres langues africaines, mais pas le pidgin nigérian (Costa-jussà et al., 2024).

p01-01.png

Figure 1 : Construction du corpus NaijaS2ST. 6K phrases alignées en anglais sont tirées de quatre corpus de textes parallèles et lues par 284 participants, ce qui donne environ 269 heures de parole après le contrôle de la qualité (QC).

Les efforts récents ont conduit au développement de jeux de données de parole à grande échelle pour les langues nigérianes (Meyer et al., 2022; Ògúnrẹ́mí et al., 2024; Emezue et al., 2025; Adebara et al., 2026). Cependant, ces ressources ciblent principalement les tâches de reconnaissance automatique de la parole (ASR) et de synthèse vocale de texte (TTS). Bien qu'il existe des travaux antérieurs sur la traduction basée sur le texte (Adelani et al., 2022b; Costa-jussà et al., 2024), ils ne traitent pas de la modalité de la parole, et les jeux de données de domaine général captant les accents anglais africains restent particulièrement rares (Olatunji et al., 2023). De plus, la traduction basée sur la parole, en particulier dans des configurations bidirectionnelles, reste significativement peu explorée, car de nombreuses évaluations existantes sont limitées à la direction "XX–anglais" dans un seul accent (Wang et al., 2021b; Conneau et al., 2022a).

Ce manque de couverture des données reflète un problème plus profond : la sous-représentation des langues africaines constitue un goulot d'étranglement fondamental pour les progrès de la recherche en traduction de la parole. Les systèmes S2TT et S2ST modernes, qu'ils soient basés sur des pipelines en cascade ou des architectures de bout en bout (E2E), dépendent de données vocales parallèles à grande échelle. En l'absence de tels jeux de données, il devient difficile de (i) effectuer des évaluations standardisées et reproductibles, (ii) développer des modèles robustes et généralisables, et (iii) mener des comparaisons significatives entre différentes approches de modélisation.

Nous relevons ces défis en introduisant le jeu de données NaijaS2ST de paroles, composé d'enregistrements parlés réels couvrant les langues nigérianes les plus peuplées, à savoir le haoussa, l'igbo, le pidgin nigérian (Naijá) et le yorùbá. Cet ensemble de données est conçu pour prendre en charge à la fois S2TT et S2ST, et comprend la parole parallèle alignée avec l'anglais. Les données de parole ont été recueillies auprès de 284 participants, à qui il a été demandé de lire 6 000 phrases provenant de divers médias. La figure 1 illustre le processus global de collecte des données.

En plus de la construction des ensembles de données, une étude comparative systématique de divers modèles de traduction de la parole est menée. Plus précisément, nous évaluons à la fois les approches en cascade et les modèles E2E dans différentes directions de traduction (anglais ↔ langues africaines). Ce cadre d'évaluation complet permet une comparaison directe des paradigmes de modélisation dans des conditions de faibles ressources et donne un aperçu de leurs forces et limites relatives. Nous espérons que ce travail servira de base à de futures recherches en traduction de la parole pour les langues africaines et contribuera à des technologies multilingues plus inclusives.

## 2 Travaux connexes

L’évolution de la recherche en traduction vocale est passée d’architectures en cascade à des paradigmes multimodaux unifiés E2E. Pourtant, de tels progrès architecturaux ont simultanément révélé des goulots d'étranglement structurels concernant l'équité des données, la robustesse face aux accents et la généralisabilité interlingue dans les contextes peu dotés (Sarim et al., 2025).

En particulier, l'avancement rapide des architectures de traduction de la parole est fondamentalement enraciné dans la disponibilité d'ensembles de données à grande échelle. Ainsi, la base des systèmes modernes repose fortement sur les cadres d'apprentissage auto-supervisé (SSL), tels que wav2vec 2.0 (Baevski et al., 2020) et HuBERT (Hsu et al., 2021), qui utilisent des corpus massifs non annotés comme VoxPopuli (Wang et al., 2021a) et Common Voice (Ardila et al., 2020) pour des représentations acoustiques interlingues. Pour les tâches de traduction parallèle, des bancs d'essai monumentaux tels que CoVoST 2 (Wang et al., 2021b) et FLEURS (Conneau et al., 2022b) ont établi des protocoles d'évaluation standard, tandis que le corpus CVSS (Jia et al., 2022) et la SpeechMatrix extraite (Duquenne et al., 2023) ont étendu les capacités bidirectionnelles de S2ST. Cependant, les corpus actuels sont principalement axés sur les langues indo-européennes à ressources élevées. Les ensembles de données de parole récents pour les langues nigérianes (Meyer et al., 2022; Ògúnrẹ́mí et al., 2024; Emezue et al., 2025), sont également principalement limités à l’ASR ou à la TTS.

De plus, à mesure que le paradigme de recherche S2TT a de plus en plus intégré les grands modèles de langage (LLMs), cela a encore amplifié les exigences en ressources (Rubenstein et al., 2023 ; qian Dong et al., 2024 ; Zhang et al., 2024 ; Barrault et al., 2025 ; Alastruey et al., 2026). Parallèlement, la traduction directe de la parole à la parole s'est déplacée vers la modélisation sans texte. Alors que les premiers systèmes ont mis en correspondance des spectrogrammes continus (Jia et al., 2019), des travaux ultérieurs ont introduit des unités acoustiques discrètes (Lee et al., 2022a,b) qui ont permis aux modèles de contourner la génération automatique de texte intermédiaire et de prendre en charge des applications dans des langues non écrites (Zhang et al., 2021; Chen et al., 2023). Malgré cela, comme ces approches nécessitent encore des données de parole parallèles substantielles, des stratégies telles que le pseudo-étiquetage interlingue (Dong et al., 2022; Popuri et al., 2022) et l'utilisation de données monolingues (Nachmani et al., 2024) ont été utilisées pour réduire cette dépendance. Quoi qu'il en soit, leur dépendance au LLM entraîne des hallucinations lors du traitement des entrées bruitées et avec accent (Sarim et al., 2025).

Malgré des avancées architecturales significatives, les progrès dans la traduction de la parole restent limités par l'absence de corpus de parole parallèles diversifiés, multi-accents et bidirectionnels pour les langues à faibles ressources. En outre, évaluer si les modèles E2E basés sur des unités discrètes ou des LLM surpassent véritablement les pipelines en cascade nécessite un benchmarking rigoureux sur des données authentiques à faibles ressources, plutôt que des proxies standardisés à ressources élevées. De tels travaux ont été présentés dans des scénarios de langues à ressources élevées, comme dans Bentivogli et al (2021), mais manquent encore d’évaluation dans les langues africaines à faibles ressources. Pour y remédier, nous présentons NaijaS2ST, un benchmark de traduction de la parole parallèle multi-accents pour les langues nigérianes, fournissant la base de données nécessaire à l'évaluation des paradigmes de traduction de la parole dans des conditions réalistes de faibles ressources.

p03-01.png

Tableau 1: Langues et sources de données NaijaS2ST, y compris les familles de langues et le nombre de locuteurs. Les ensembles de données existants et leur nombre d’instances comprennent: NTREX (1 997) (Federmann et al., 2022), SSA-MT (1 500) (Li et al., 2025) et MAFAND (1503 phrases ha-yo parallèles sur 1925) (Adelani et al., 2022b).

## 3 Ensemble de données NaijaS2ST

NaijaS2ST est un banc d'essai parallèle parole–texte pour l'entraînement et l'évaluation des modèles de traduction parole–texte et de traduction parole–parole à travers les cinq langues nigérianes les plus peuplées et leurs accents. Les langues incluent l'anglais (accent britannique et nigérian), le haoussa, l'igbo, le pidgin nigérian (Naijá) et le yorùbá, chacune avec au moins 30 millions de locuteurs natifs. Contrairement aux autres langues nigérianes, le Naijá est une langue créole basée sur l'anglais qui combine une simplification pour une accessibilité plus large (par exemple, les personnes moins éduquées) avec une influence lexicale de l'anglais et de certaines langues locales. Cette structure linguistique simplifiée et mixte pose des défis uniques pour les systèmes de traduction automatique de texte et de parole. D'autres informations sur les caractéristiques de la langue sont décrites dans (§3.1)

Globalement, NaijaS2ST permet la S2ST et la S2TT multidirectionnelles pour une population de plus de 300 millions de locuteurs natifs. Les détails sur les langues, leur population de locuteurs et la source de données originale pour la curation des données sont présentés dans le Tableau 1.

## 3.1 Caractéristiques des langues

Toutes les langues de NaijaS2ST utilisent le système d'écriture latin et suivent strictement le même ordre des mots Sujet-Verbe-Objet que l'anglais. Les caractéristiques spécifiques à la langue sont fournies ci-dessous.

Le haoussa (ha) est parlé par plus de 94 millions de personnes à travers l'Afrique de l'Ouest et du Centre et est originaire du Nigeria et de la République du Niger. Il utilise une orthographe à base latine composée de 44 lettres, y compris des caractères spéciaux tels que ɓ, ɗ, et ƙ. Le haoussa est une langue tonale avec des tons hauts et bas, et présente une structure morphologique agglutinante. Il appartient à la famille des langues afro-asiatiques, qui comprend l'arabe et l'hébreu. Bien que plusieurs dialectes existent, ce travail se concentre sur le dialecte Kano dominant parlé au Nigeria, avec tous les enregistrements recueillis dans la ville de Kano.

Igbo (ig) est parlé par plus de 34 millions de personnes dans la partie sud-est du Nigeria. L'igbo utilise 34 lettres basées sur l'alphabet latin, y compris les diacritiques (accents graves ("\", aigus ("/") et sous-points sur "ị", "ọ", et "ụ"). Cependant, dans les temps modernes, les signes diacritiques supérieurs sont souvent ignorés. L'igbo est à la fois tonal et agglutinant, et appartient à la famille de langues Naijá-Congo/Volta-Niger.

Le Nigerian-Pidgin (Naijá) (pcm) est une langue créole basée sur l'anglais originaire du Nigeria et faisant partie du continuum plus large de l'anglais pidgin d'Afrique de l'Ouest (WAPE). Le Naijá est parlé par plus de 121 millions de personnes et figure parmi les 20 langues les plus parlées au monde. Malgré cela, il reste mal représenté dans les corpus existants. En raison de sa similitude avec WAPE, il est souvent largement étiqueté comme WAPE dans les ensembles de données antérieurs, ce qui entraîne des incohérences dans la représentation. Dans cet article, les conventions orthographiques utilisées dans Wikipedia sont adoptées, conformément aux recommandations d'Adelani et al. (2025).

Yorùbá (yo) est originaire du sud-ouest du Nigeria, du Bénin et du Togo, et est parlé par plus de 54 millions de personnes. Le Yorùbá compte 25 lettres latines, à l'exclusion des caractères latins (c, q, v, x et z), et inclut à la place des caractères supplémentaires (ẹ, gb, ṣ, ọ). Le Yorùbá est une langue hautement isolante et appartient au Naijá-Congo/Volta-Niger comme l'Igbo. Le Yorùbá est une langue tonale avec trois tons : bas ("\"), moyen ("-", optionnel) et haut ("/"). Les marques tonales et les sous-points sont très importants dans la prononciation des mots et la génération de sons corrects ; leur absence conduit souvent à de moins bons résultats dans les tâches de parole en aval telles que la synthèse vocale de texte (Ògúnrẹ́mí et al., 2024).

## 3.2 Collecte de données textuelles

Les statistiques des données textuelles sont présentées au tableau 1. Pour obtenir des phrases parallèles à travers les paires de langues, nous utilisons trois ressources existantes : NTREX (Federmann et al., 2022) pour haoussa–igbo, SSA-MT (Li et al., 2025) pour igbo–yorùbá, et MAFAND (Adelani et al., 2022b) pour haoussa–yorùbá.

p04-01.png

Tableau 2 : Informations sur la parole NaijaS2ST avant et après le contrôle de qualité (QC).

Pour atténuer la contamination des données, un ensemble supplémentaire de 1 000 phrases est collecté pour l'anglais à partir du site web de VOA. Ces phrases ne sont parallèles à aucune des données d'entraînement et sont également équilibrées entre les contextes nigérian et britannique. Il s'agit de permettre l'évaluation des modèles S2ST dans la gestion de la prononciation des entités nommées dans divers contextes géographiques. De plus, 1 000 phrases d’évaluation sont collectées chacune pour le haoussa et le yorùbá. Pour Igbo et Naijá, nous avons complété les données d'évaluation en traduisant les parties manquantes (c.-à-d., MAFAND pour Igbo et l'ensemble complet pour Naijá). Au total, 5 000 phrases sont collectées pour l'entraînement et 1 000 sont réservées pour l'évaluation.

## 3.3 Collecte de données vocales

Recrutement des locuteurs Nous avons recruté des coordinateurs de langues (CL) qui travaillent dans des environnements académiques pour chacune des langues nigérianes. Chaque CL recrute ensuite des locuteurs au sein de la même ville, principalement issus de leur université d'origine, de leur communauté ou de leur cercle restreint d'amis et de famille. Pour le haoussa, l'igbo et le yorùbá, nous avons recruté 72 locuteurs provenant principalement des États de Kano, d'Anambra/Imo et de Lagos/Ogun respectivement pour enregistrer les données textuelles collectées via la procédure détaillée au §3.2. Chaque volontaire a enregistré 250 énoncés, couvrant 6 000 phrases au total, chaque phrase étant enregistrée trois fois. Enfin, pour l'anglais (accent Naijá), des locuteurs issus de deux régions différentes du Nigeria ont été recrutés pour toutes les sources de données, sauf NTREX, avec la moitié provenant du Nord (Kano) et l'autre moitié du Sud (principalement Lagos et ses environs), impliquant un total de 32 locuteurs. Pour NTREX, des données d'anglais parlé ont également été collectées dans les mêmes deux accents avec huit locuteurs supplémentaires. Les locuteurs des ensembles d'entraînement, de développement et de test sont complètement distincts.

Outil d'enregistrement Comme les annotateurs étaient dispersés géographiquement, l'application mobile Telegram a été utilisée pour enregistrer des énoncés pour des raisons pratiques. Toute coordination et gestion de projet a été effectuée via WhatsApp car c'est une plateforme de communication largement utilisée au Nigeria. Les fichiers audio sont enregistrés à une fréquence d'échantillonnage de 48 kHz et un rapport signal/bruit d'au moins 30 dB. Le tableau 2 donne des détails sur le nombre d'enregistrements, le nombre d'heures et la répartition par sexe. Voir l'annexe B pour plus de détails.

Contrôle de la qualité Le contrôle de la qualité (QC) a été effectué systématiquement pour chaque lecteur et chaque langue pour les ensembles de développement et de test. Plus précisément, 3 à 5 énoncés par lecteur ont été échantillonnés pour évaluer à la fois la qualité de la parole (par exemple, la naturalité, les répétitions, le volume) et les conditions d'enregistrement (par exemple, le bruit de fond, la qualité du microphone). Les problèmes les plus fréquemment identifiés comprenaient un bruit de fond excessif, une mauvaise qualité du microphone et un volume faible. Compte tenu de cela, les énoncés des lecteurs qui présentaient de manière constante de tels problèmes ont été écartés et réenregistrés par de nouveaux participants. Tous les enregistrements problématiques dans les ensembles de développement et de test ont été entièrement réenregistrés. Pour des raisons budgétaires, le réenregistrement n'a pas été effectué pour l'ensemble d'entraînement. La priorité a plutôt été donnée à une curation complètement propre des ensembles de dev et de test. Le tableau 2 résume les statistiques des ensembles de données sur la parole avant et après le CQ.

## 4 Configuration des expériences

## 4.1 Modèles

Méthodes en cascade Les systèmes S2TT et S2ST en cascade impliquent deux étapes : (1) la transcription ASR et (2) la traduction dans la langue cible. Dans S2ST, il y a une troisième étape de "synthèse audio", où le texte traduit est ensuite converti en parole via un modèle TTS. Pour l'ASR, nous utilisons le modèle LLM Omnilingual-ASR 1B (Team et al., 2025). Pour la traduction, nous évaluons deux systèmes: NLLB-200 3.3B (Costa-jussà et al., 2024) entraîné exclusivement pour la TA, et Tiny-Aya-Global 3B (Salamanca et al., 2026), qui prend en charge trois de nos langues nigérianes, mais ne prend pas en charge nativement Naijá. Nous utilisons 5 exemples de l'ensemble DEV pour le few-shot prompting de TinyAya, Gemma 3n-E2B-it (Gemma 3) et Gemma 4-E4B-it (Gemma 4) (voir l'Appendice D pour le prompt). Toutes les expériences S2ST utilisent Gemini 2.5 Flash TTS.

Méthodes de bout en bout Contrairement aux pipelines en cascade, E2E S2TT et S2ST apprennent conjointement des mappages directs à partir d'entrées vocales vers des sorties textuelles ou vocales, éliminant ainsi le besoin d'un ASR intermédiaire. Pour la tâche S2TT, nous évaluons SeamlessM4T-Large V2 (2.3B) dans trois configurations: (1) Inférence Zero-shot sur l'ensemble de test (2) Ajustement fin monolingue (Mono-FT) par langue pour améliorer la généralisation (3) Ajustement fin multilingue (Multi-FT) qui combine toutes les langues par direction de traduction (Angl↔langues à faibles ressources (LRL)). Pour Mono-FT, chaque modèle spécifique à la langue est entraîné avec un taux d'apprentissage (LR) de 1e-5, 16 étapes d'accumulation de gradient (GA) et 3 époques. LR de 5e-6, 32 étapes GA et 3 époques est utilisé pour Multi-FT.

p05-01.png

Tableau 3 : Résultats de traduction de la parole vers le texte (SSA-COMET ↑). Les italiques indiquent les meilleurs résultats au sein de chaque méthode ; les caractères en gras indiquent le meilleur résultat global tandis que les caractères soulignés indiquent le deuxième meilleur résultat. L'ajustement fin multilingue (FT) est un modèle ajusté finement sur l'ensemble des données des langues nigérianes. Le naijá n'est pas pris en charge par NLLB, nous l'étiquetons N/A

p05-02.png

Tableau 4 : Résultats de la traduction automatique de la parole en texte (ChrF++ ↑). Le texte en gras indique le meilleur résultat global tandis que le texte souligné indique le deuxième meilleur résultat. L'ajustement fin multilingue (Multi FT) utilise toutes les données nigérianes. NLLB ne prend pas en charge le Naijá.

Pour l'évaluation LRL↔English S2ST, nous utilisons SeamlessM4T-large 2.3B pour les réglages zero-shot et Mono-FT, car SeamlessM4T-Large V2 ne prend pas en charge le réglage fin S2ST. Comme le haoussa n'est pas pris en charge dans SeamlessM4T, il est mappé à un token de langue proxy de la même famille de langues (arabe), comme dans Adelani et al. (2022a). De même, nous associons Naijá au français, car il est très similaire à l'anglais et devrait donc être lié à une langue européenne. Les résultats pour ces deux langues doivent donc être interprétés comme une extension affinée plutôt que comme un reflet de la couverture multilingue native du modèle. L'entraînement est effectué avec un LR de 1e-5, une taille de lot de 2 et un maximum de 10 époques avec arrêt précoce. Notez que l'autre direction dans S2ST (c'est-à-dire Anglais→LRL) est omise car SeamlessM4T ne prend en charge la traduction que vers les langues bien dotées.

AudioLLMs Nous évaluons les LLMs propriétaires qui prennent en charge les langues peu dotées pour les tâches S2TT et S2ST (c'est-à-dire Gemini 2.5, Gemini 3.1, GPT-Audio). À titre de comparaison, nous évaluons également Gemma 4 pour S2TT comme une option open-source. Comme Gemini ne prend pas actuellement en charge le S2ST natif, nous construisons un pipeline S2ST en cascade en appliquant Gemini 2.5 TTS aux sorties de son système S2TT. Notez que la plupart des autres AudioLLMs/multimodal LLMs performants, tels que Qwen3-Omni (Xu et al., 2025) ou DeSTA2 (Lu et al., 2025), ne prennent pas en charge nos langues étudiées.

## 4.2 Métriques d'évaluation

Des métriques lexicales et basées sur le plongement sont utilisées pour obtenir une évaluation complète des performances du modèle. Plus précisément, nous rapportons SSA-COMET (-MTL) (Li et al., 2025), qui est une extension de la métrique COMET (Rei et al., 2020) pour les langues africaines. COMET intègre la similarité sémantique entre les hypothèses et les traductions de référence en s'appuyant sur des encodeurs multilingues pré-entraînés pour calculer des représentations contextuelles de phrases. Nous utilisons en outre ChrF++ (Popović, 2015), une métrique basée sur les n-grammes de caractères qui calcule un score F sur les séquences de caractères qui se chevauchent entre l'hypothèse et la référence. En opérant au niveau des caractères, ChrF++ est plus sensible aux variations morphologiques et à la similarité orthographique que les mesures au niveau des mots, mais est parfois peu fiable pour de nombreuses LRL (Freitag et al., 2022; Wang et al., 2024).

p06-01.png

Tableau 5 : Résultats de traduction automatique de la parole vers le texte (SSA-COMET ↑) pour AudioLLM, comparés à l'ajustement fin entièrement supervisé (Seamless M4T). Les italiques indiquent les meilleurs résultats au sein de chaque méthode ; le gras est le meilleur résultat global. Le deuxième meilleur résultat est souligné.

Pour les métriques S2ST, nous calculons ASR-COMET en effectuant une ASR sur les traductions audio prédites à l'aide d'Omnilingual-ASR, suivie de SSA-COMET sur les transcriptions, comme dans la tâche S2TT.

## 5 Résultats

## 5.1 Résultats de la traduction parole-texte

Comparaisons architecturales Globalement, nous observons un avantage constant des approches basées sur E2E et Audio LLM par rapport aux pipelines S2TT traditionnels en cascade (Tableaux 3–5). En particulier, la meilleure configuration E2E (c'est-à-dire SeamlessM4T avec Mono-FT ou Multi-FT) et le LLM audio le plus puissant (Gemini 3.1) surpassent tous deux le pipeline en cascade Omnilingual ASR + TA. Cette tendance s'aligne sur les résultats antérieurs selon lesquels les systèmes S2TT en cascade sont sensibles à la propagation des erreurs, où les erreurs de transcription de l'ASR s'accumulent en aval lors de la TA (Etchegoyhen et al., 2022). Pour évaluer si la dégradation des performances en cascade provient principalement des erreurs de l'ASR ou des limitations de la TA, nous associons une base ASR omnilingue fixe à plusieurs modèles de TA (Tableaux 3, 4). Les résultats montrent que pour le haoussa et l'igbo, la performance reste relativement similaire entre les backends NLLB et TinyAya, quelle que soit la direction de traduction. En revanche, Yorùbá présente une sensibilité substantielle au choix du modèle de MT: le remplacement de NLLB par Tiny Aya entraîne de grandes baisses dans SSA-COMET (par exemple, 50,6 → 35,5 pour XX→Eng; 58,0 → 48,4 pour Eng→XX).

Tableau 3 révèle un comportement zero-shot hautement asymétrique de SeamlessM4T à travers les directions et les langues. Dans le cadre LRL→Anglais, les performances varient : tandis que les résultats pour le yorùbá et le naijá sont relativement élevés avec des scores SSA-COMET de 52,4 et 57,0, l'igbo et le haoussa sont largement à la traîne (20,6 et 14,6, respectivement). La performance particulièrement faible pour le haoussa et le naijá en anglais→LRL est attendue étant donné leur statut non pris en charge dans le modèle de base.

Incohérences des métriques avec les sorties en mauvaise langue Dans le sens inverse anglais→LRL, les scores zero-shot pour l'igbo et le yorùbá semblent présenter des scores SSA-COMET relativement élevés (53,1 et 55,4, respectivement). Toutefois, cela ne se reflète pas dans ChrF++ (tableau 4), où les scores demeurent considérablement plus bas. Cet écart met en évidence une limitation clé des métriques basées sur le plongement : SSA-COMET est plus tolérant aux inadéquations lexicales et de forme de surface, tandis que ChrF++ pénalise ces écarts plus directement. L'inspection manuelle des sorties montre qu'une partie considérable des prédictions de SeamlessM4T reste dans la langue source. Cela indique que le modèle échoue souvent à effectuer pleinement la traduction malgré l'obtention de scores de similarité sémantique modérés, et souligne la nécessité d'avoir plusieurs métriques d'évaluation. Bien que ChrF++ soit généralement peu fiable puisqu'il obtient souvent des scores bas pour des langues comme le Yorùbá avec un usage étendu de diacritiques et pénalise les progrès (c'est-à-dire que la langue avec le score SSA-COMET le plus élevé parmi les trois langues a obtenu un score plus bas avec ChrF++ dans le Tableau 4), il est capable de détecter des erreurs plus simples que les métriques plus sophistiquées ne peuvent pas.

p07-01.png

Tableau 6 : Résultats de la traduction parole-à-parole (ASR-COMET ↑). Les italiques indiquent les meilleurs résultats au sein de chaque méthode ; les caractères gras indiquent les meilleurs résultats globaux tandis que le deuxième meilleur est souligné. Les meilleurs modèles par méthode sont utilisés comme base pour la synthèse vocale de texte. Ainsi, nous utilisons Omni+NLLB pour le haoussa, l'igbo et le yorùbá, et Tiny Aya pour le naijá, car il n'est pas pris en charge par NLLB.

SeamlessM4T présente un comportement notablement différent sur Naijá par rapport aux autres paires de langues. Alors que Mono-FT améliore les scores SSA-COMET par rapport au réglage Zero-Shot, la tendance inverse est observée pour ChrF++. Un facteur probable est la quantité relativement faible de données d'entraînement Naijá disponibles, ce qui rend l'ajustement fin, en particulier par l'utilisation d'une langue proxy, plus difficile.

## L'ajustement fin aide à réduire la génération dans la mauvaise langue.

L'ajustement fin atténue considérablement ces problèmes, mais les gains dépendent de manière critique à la fois de la directionnalité et de la stratégie d'entraînement. Dans la direction LRL→Eng, Multi-FT produit de grandes améliorations pour le haoussa, l'igbo et le naijá, ce qui suggère que les représentations linguistiques partagées aident à compenser les données limitées par langue. Cependant, cela entraîne un léger coût pour le yorùbá, où la performance zero-shot est déjà forte, et indique une potentielle interférence interlingue. D'autre part, Mono-FT améliore constamment les performances dans toutes les langues et obtient les meilleurs résultats globaux dans cette direction (par exemple, 60,3 pour Yorùbá), Naijá étant l'exception, probablement en raison de la quantité relativement limitée de données d'entraînement disponibles. Cela suggère que l'entraînement conjoint pourrait introduire des compromis interlingues qui sont absents dans l'adaptation spécifique à la langue.

La tendance s'inverse pour l'anglais→LRL, où Multi-FT surpasse systématiquement Mono-FT à la fois pour SSA-COMET et ChrF pour le haoussa, l'igbo et le yorùbá, et obtient encore des résultats relativement élevés pour le naijá. Étant donné la nature peu dotée en ressources de ce contexte, cela suggère que la performance est plus fortement influencée par la disponibilité globale des données, l'entraînement multilingue partagé offrant un avantage plus important que l'ajustement fin spécifique à la langue.

p07-02.png

Tableau 7 : Résultats de l'évaluation humaine S2ST (échelle Likert moyenne de 0-100 ↑). Les italiques indiquent le meilleur résultat au sein de chaque méthode ; le gras est le meilleur résultat global. Le souligné est le deuxième meilleur.

Évaluation d'AudioLLM Comme le montre le tableau 5, les Audio LLMs établissent la référence la plus élevée pour S2TT, avec Gemini 3.1 se révélant le modèle le plus performant pour toutes les paires de langues et directions. Plus précisément, avec une invite few-shot, Gemini 3.1 obtient les meilleurs scores globaux SSA-COMET et surpasse à la fois les meilleurs modèles SeamlessM4T ajustés (marge moyenne de -8 points) et tous les systèmes en cascade. De plus, il est constamment observé dans les modèles Gemini que l'invite few-shot aide à fournir des gains modestes mais fiables par rapport à ses performances zero-shot. Cela indique que l’apprentissage en contexte aide à stabiliser l’alignement interlinguistique dans les milieux à faibles ressources. En revanche, GPT-Audio présente des performances plus faibles et moins stables, en particulier pour LRL→Anglais, où l'invite few-shot n'améliore pas de manière cohérente les résultats et peut même entraîner une dégradation. De même, Gemma 4 ne s'améliore pas avec l'invite few-shot, et rapporte les notes moyennes les plus faibles dans la catégorie AudioLLM, et est inférieure à celle de SeamlessM4T. Voir l'annexe A.2 pour plus d'informations.

## 5.2 Résultats de la traduction parole-à-parole

Les systèmes parole-à-parole Le tableau 6 présente les résultats de la S2ST à travers les approches en cascade, E2E et basées sur AudioLLM. Les résultats renforcent une tendance cohérente observée en S2TT ; la performance est largement déterminée par la qualité de la composante de traduction plutôt que par la génération de la parole. Pour LRL→Anglais, les pipelines AudioLLM obtiennent les meilleurs résultats globaux, avec Gemini 3.1 (few-shot) + synthèse vocale de texte atteignant le score le plus élevé pour le haoussa (63.3), dépassant les systèmes en cascade d'une marge de 12.9. Cet avantage se reflète dans les autres langues, toutes surpassant les méthodes en cascade d'une marge supérieure à 10. Notez que la variation d'accent dans la composante de synthèse vocale de texte (prononciation britannique standard (RP) vs. anglais nigérian) a un impact minimal dans la direction LRL→anglais, avec seulement des différences marginales dans toutes les langues. L'exception principale est l'approche en cascade sur le naijá, où la performance diminue sensiblement avec une parole à l'accent britannique. Cela peut s'expliquer par la similarité linguistique entre le naijá et l'anglais à accent nigérian, qui fournit probablement un avantage lorsque la parole cible s'aligne plus étroitement avec le contexte de la langue source. Dans l’ensemble, ces résultats suggèrent que le choix de l’accent dans la composante TTS a une influence limitée sur la qualité de la parole lorsque l’anglais est la langue cible.

En revanche, la direction anglais→LRL révèle un avantage plus clair pour les approches basées sur AudioLLM par rapport aux systèmes en cascade. Gemini 3.1 avec la synthèse vocale de texte en anglais nigérian (Naija) atteint les meilleures performances dans la plupart des langues cibles (par exemple, 45,8 pour le haoussa, 40,0 pour l'igbo et 47,6 pour le naijá), tandis que l'approche en cascade reste plus efficace pour le yorouba (39,8). En outre, S2ST avec SeamlessM4T (multilingue) fonctionne significativement moins bien que les approches en cascade et AudioLLM, ce qui est probablement dû à une qualité de traduction plus faible du modèle V1 et à une sortie en anglais pour Naijá. Cela met en évidence que la qualité de traduction reste le principal goulot d'étranglement dans la performance de la S2ST.

## 5.3 Évaluation humaine

Pour évaluer la qualité de traduction, nous menons six études d'évaluation humaine, correspondant à chaque paire de langues anglais↔XX. Chaque enquête est complétée par trois annotateurs bilingues, qui évaluent à la fois l'adéquation sémantique de la traduction et la qualité de prononciation de la sortie S2ST générée sur une échelle de 0 à 100. Pour 100 énoncés échantillonnés aléatoirement à partir de l'ensemble de test du contexte nigérian, nous construisons un élément d'évaluation par paradigme de modélisation, en utilisant le système le plus performant dans chaque cas : Omnilingual-ASR + NLLB (en cascade), SeamlessM4T Multi-FT (E2E), et Gemini 3.1 + Gemini 2.5-TTS (AudioLLM). Comme Eng→XX ne dispose pas d'un paradigme E2E, nous évaluons uniquement les configurations en cascade et AudioLLM, ce qui donne 200 éléments pour Eng→XX et 300 pour XX→Eng. Des détails supplémentaires peuvent être trouvés dans l'Appendice H.

Dans l'ensemble, les résultats de l'évaluation humaine révèlent une hiérarchie cohérente entre les paires de langues et les directions de traduction. Les systèmes AudioLLM obtiennent les notes de qualité de traduction les plus élevées, avec des scores moyens dépassant 88 %, tandis que les systèmes en cascade obtiennent des performances modérées (65 à 77 %) et que les modèles E2E reçoivent les notes les plus faibles (tableau 7). Parmi les langues évaluées, l'Igbo reçoit les notes humaines les plus faibles, reflétant le schéma observé dans les résultats de l'évaluation automatique du Tableau 6. Ce résultat peut refléter le statut de langue à ressources comparativement plus faibles de l'Igbo par rapport aux autres langues.

## 6 Analyse complémentaire

## 6.1 Distribution de la longueur des phrases

Pour approfondir l'étude de la qualité de traduction, nous analysons les rapports de longueur de phrase entre les prédictions et les phrases de référence à travers différentes architectures. Les figures 2 et 3 montrent ces distributions pour les directions LRL→Eng et Eng→LRL, respectivement. L'approche en cascade donne la distribution la plus stable et la plus compacte, se centrant étroitement autour de 1,0 avec une variance minimale. Bien que les systèmes en cascade puissent propager les erreurs d'ASR en aval, leur goulot d'étranglement intermédiaire aide à imposer un alignement structurel et empêche une génération incontrôlée ou une troncation sévère.

Inversement, SeamlessM4T présente une instabilité sévère, avec des distributions concentrées en bas qui indiquent une sous-génération systématique, surtout pour le haoussa. Cela provient probablement du fait que le haoussa n'est pas pris en charge dans le modèle SeamlessM4T de base et est géré par des tokens arabes proxy, ce qui entraîne des échecs fréquents de génération, des sorties en langue source non traduites et des mots répétitifs.

Les LLMs audio présentent la variance la plus élevée, avec des queues supérieures dépassant fréquemment un ratio de 2,0, indiquant une sur-génération. L'inspection manuelle des 50 plus longues sorties sur-générées a révélé que toutes étaient des paraphrases valides et verbeuses qui décomposaient des clauses compactes en phrases composées explicites tout en préservant le sens. Cela explique la divergence entre la préférence humaine pour les sorties des LLMs audio et leur apparente sur-génération, car les métriques de ratio de longueur de phrase pénalisent une telle verbosité, tandis que les évaluateurs humains et les métriques sémantiques (par exemple, SSA-COMET) la notent positivement, l'exactitude de la traduction restant inchangée. Des analyses supplémentaires sont incluses dans l'Appendice G.

p09-01.png

Figure 2 : Rapport entre la longueur de phrase prédite et la vérité terrain pour la traduction XX → anglais.

p09-02.png

Figure 3: Rapport de longueur de phrase pour Anglais→XX.

## 6.2 Analyse des parties du discours (POS)

Pour mieux comprendre les modes de défaillance de différents paradigmes, nous effectuons une analyse des erreurs POS sur les sorties des systèmes AudioLLM et cascade les plus performants (Figure 4 et Annexe F). L'étiquetage POS est effectué automatiquement à l'aide d'étiqueteurs open source, qui sont des modèles encodeurs AfroXLMR-76L (Adelani et al., 2024) finement ajustés de manière monolingue et entraînés sur MasakhaPOS (Dione et al., 2023). L'analyse est restreinte à Eng→XX, en étiquetant à la fois le texte de référence et le texte prédit en langue cible (avec le même étiqueteur) afin d'isoler la qualité de la génération cible.

On peut observer que les scores agrégés masquent des différences de paradigmes systématiques. La décomposition au niveau des POS montre que les erreurs d'AudioLLM se concentrent sur les étiquettes de classe ouverte, porteuses de contenu (par exemple, X, ADV, VERB, SYM) et sont les plus faibles sur les étiquettes de classe fermée (par exemple, CCONJ, PROPN, NUM). Les systèmes en cascade montrent le schéma inverse, avec SYM, NUM et PUNCT dominants, et VERB restant relativement stable. Nous attribuons cela à des biais inductifs différents; Les audioLLM sont sujets à la dérive sémantique sur les mots de contenu, tandis que les systèmes en cascade sont plus vulnérables sur les catégories sensibles à la transcription en raison du goulot d'étranglement textuel intermédiaire.

De plus, le Yorùbá diverge des autres langues, montrant des erreurs SYM et INTJ élevées et une distribution d'erreur plus plate, tandis que le Hausa, l'Igbo et le Naijá montrent des classements globalement similaires entre les paradigmes. Cela s'aligne avec la plus grande sensibilité du yorùbá au choix du modèle de TA (Sec 5.1), reflétant probablement son profil de langue hautement isolante dépendante des marques tonales et des points souscrits (Ògúnrẹ́mí et al., 2024). Puisque le Yorùbá encode les POS de manière prosodique et orthographique plutôt que morphologique, ces distinctions sont fragiles sous la transcription S2T et plus difficiles à capturer pour les métriques agrégées (voir Annexe F).

p09-03.png

Figure 4 : Taux d'erreur POS pour anglais→Yorùbá S2TT en utilisant le meilleur AudioLLM.

## 7 Conclusion

Dans cet article, nous avons introduit NaijaS2ST, un jeu de données parallèle parole-texte pour l'Igbo, le Hausa, le Yorùbá et le Pidgin nigérian associés à l'anglais, conçu pour remédier à la rareté des ressources de parole de haute qualité et diversifiées pour les langues peu dotées dans les contextes africains. Le jeu de données permet une évaluation standardisée des systèmes S2TT et S2ST dans des conditions réalistes multi-accent et multilingue, avec des enregistrements soigneusement sélectionnés couvrant divers locuteurs, dialectes et divisions contrôlées en qualité.

En utilisant NaijaS2ST, des études de benchmarking exhaustives ont été menées sur les approches en cascade, E2E et basées sur AudioLLM dans des configurations de traduction bidirectionnelle. Les résultats démontrent un net avantage des systèmes E2E et AudioLLM par rapport aux méthodes traditionnelles en cascade, les AudioLLM atteignant la performance globale la plus forte. L'ajustement fin est essentiel pour les modèles E2E, mais présente de forts effets de directionnalité ; l'adaptation monolingue est la plus efficace pour LRL→Anglais, tandis que l'entraînement multilingue offre des gains plus importants dans le sens inverse. De plus, la qualité de la traduction reste le principal goulot d'étranglement pour S2ST, tandis que les choix de synthèse vocale, y compris la variation de l'accent, ont un impact relativement limité dans les scénarios LRL→anglais. Nous espérons que ce travail soutiendra les recherches futures vers une traduction de la parole multilingue plus robuste, évolutive et inclusive.

## 8 Limites

Malgré l'ampleur de notre étude, plusieurs limitations subsistent. Pour commencer, nos évaluations sont menées dans un environnement hors ligne contrôlé et ne prennent donc pas en compte les considérations pratiques de déploiement telles que la latence d'inférence, les contraintes de streaming ou l'efficacité de calcul. En particulier, bien que les systèmes basés sur AudioLLM atteignent de fortes performances de traduction, ils peuvent entraîner un coût d'inférence et une latence considérablement plus élevés que les approches en cascade ou E2E, limitant potentiellement leur applicabilité dans des environnements en temps réel ou à ressources limitées. De plus, bien que nous ayons comparé différents paradigmes en cascade, E2E et AudioLLM, notre exploration des configurations de modèles n'est pas exhaustive. Pour les AudioLLMs en particulier, nous évaluons uniquement un ensemble limité de stratégies de prompt et de décodage, et n'explorons pas systématiquement l'espace de conception plus large de l'ingénierie de prompts, des configurations d'apprentissage en contexte ou des techniques d'alignement. Compte tenu de la sensibilité des AudioLLMs à la formulation des prompts, des gains de performance supplémentaires pourraient être obtenus grâce à une optimisation plus poussée.

## 9 Considérations éthiques

Ce projet a impliqué la collecte de données de parole auprès de plus de 250 participants à travers le Nigeria. Tous les participants ont donné leur consentement libre et éclairé pour l'utilisation de leurs enregistrements dans la recherche sur la traduction de la parole et ont été équitablement rémunérés pour leurs contributions. Compte tenu de l'ampleur de l'effort de collecte de données, nous ne nous sommes pas appuyés sur des enregistrements de bénévoles. Au lieu de cela, chaque participant a enregistré environ 250 phrases et a reçu 15 $ en compensation (ce qui est un taux équitable au Nigeria). De même, les coordinateurs linguistiques et les traducteurs ont également été adéquatement rémunérés pour leur travail. Les traducteurs ont été payés 0,50 $ par phrase, entraînant un coût total de traduction dépassant 11 000 $ dans toutes les langues. Tout au long du projet, nous avons veillé à ce que les contributeurs soient équitablement rémunérés tout en laissant également place à la négociation lorsque cela était nécessaire.

En ce qui concerne la vie privée et l'éthique, nous n'avons pas collecté de contenu privé, personnel ou sensible, ni demandé aux participants de lire de tels matériaux. Toutes les phrases enregistrées proviennent de corpus accessibles au public développés pour des projets de recherche antérieurs sur le TALN, y compris les ensembles de données NTREX, SSA-MT et VOA. Pour protéger davantage la vie privée des participants, nous interdirons l'utilisation du jeu de données pour des tâches destinées à réidentifier les locuteurs. En outre, nous n'avons pas l'intention de divulguer des informations personnellement identifiables (PII) associées aux participants, telles que les noms, adresses e-mail, numéros de téléphone ou autres métadonnées d'identification.

## 10 Remerciements

Cette recherche a été soutenue par la subvention Google via Mila, le Conseil de recherches en sciences naturelles et en génie (CRSNG) du Canada, et en partie par le programme AI2050 de Schmidt Sciences. Ce travail a été partiellement soutenu par des crédits de parrainage Azure accordés par le laboratoire de recherche AI for Good de Microsoft et le prix du programme académique Gemini de Google. Nous remercions Elizabeth Salesky pour ses conseils attentifs et ses retours constructifs tout au long de cette recherche. Enfin, nous remercions Luel Hagos Beyene pour son assistance technique dans la mise au point du modèle speech-to-text.

## Notes

1 Naijá est un surnom populaire pour le Nigeria, et aussi un nom alternatif pour Nigerian-Pidgin (Naijá).

2 Chaque locuteur a été payé 15 $ pour 250 énoncés enregistrés.

3 En raison de contraintes budgétaires, nous n'avons pas donné la priorité à l'obtention des deux accents pour toutes les phrases NTREX, car une grande partie du contenu est plus orientée vers l'Occident.

4 Hyperparamètres sélectionnés par réglage hyperparamétrique.

5 Une inspection qualitative révèle que Tiny Aya produit fréquemment des tokens de type "chaîne de pensée" et des métacommentaires superflus dans les sorties en Yorùbá, suggérant un désaccord entre le comportement génératif ajusté par instructions et les exigences contraintes de la traduction.

6 Voir l'annexe E pour les résultats avec d'autres métriques.

## Références

Ife Adebara, Oluwaseun Nifemi, Rashidat Damilola Sikiru, Olanrewaju Israel Lawal, Ololade Anjuwon, Olubayo Adekanmbi, Anthony Soronnadi, John Emeka Eze, and Ewezu Ngim Ngim. 2026. African voices nigeria: 2500 hours of ethically sourced speech data for four nigerian languages. In 7th Workshop on African Natural Language Processing.

David Ifeoluwa Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, and 1 others. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022b. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, A. Seza Doğruöz, Iyanuoluwa Shode, and Anuoluwapo Aremu. 2025. Does generative AI speak Nigerian-Pidgin?: Issues about representativeness and bias for multilingualism in LLMs. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 1571–1583, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

Belen Alastruey, Niyati Bafna, Andrea Caciolai, Kevin Heffernan, Artyom Kozhevnikov, Christophe Ropers, Eduardo Sánchez, Charles-'Eric Saint-James, Yiannis (Ioannis) Tsiamas, Chierh Cheng, Joe Chuang, Paul-Ambroise Duquenne, Mark Duppenthaler, Nate Ekberg, Cynthia Gao, Pere-Lluís Huguet Cabot, João Janeiro, Jean Maillard, Gabriel Mejia Gonzalez, and 11 others. 2026. Omnilingual mt: Machine translation for 1,600 languages. ArXiv, abs/2603.16309.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: a framework for self-supervised learning of speech representations. In Proceedings of the 34th International Conference on Neural Information Processing Systems, NIPS '20, Red Hook, NY, USA. Curran Associates Inc.

Loïc Barrault, Yu-An Chung, Mariano Coria Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, Christopher Klaiber, Pengwei Li, Daniel Licht, Jean Maillard, Alice Rakotoarison, Kaushik Ram Sadagopan, Guillaume Wenzek, Ethan Ye, Bapi Akula, and 49 others. 2025. Joint speech and text machine translation for up to 100 languages. Nature, 637(8046):587–593.

Luisa Bentivogli, Mauro Cettolo, Marco Gaido, Alina Karakanta, Alberto Martinelli, Matteo Negri, and Marco Turchi. 2021. Cascade versus direct speech translation: Do the differences still make a difference? In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 2873–2887, Online. Association for Computational Linguistics.

Peng-Jen Chen, Kevin Tran, Yilin Yang, Jingfei Du, Justine Kao, Yu-An Chung, Paden Tomasello, Paul-Ambroise Duquenne, Holger Schwenk, Hongyu Gong, Hirofumi Inaguma, Sravya Popuri, Changhan Wang, Juan Pino, Wei-Ning Hsu, and Ann Lee. 2023. Speech-to-speech translation for a real-world unwritten language. In Findings of the Association for Computational Linguistics: ACL 2023, pages 4969–4983, Toronto, Canada. Association for Computational Linguistics.

Alexis Conneau, Ankur Bapna, Yu Zhang, Min Ma, Patrick von Platen, Anton Lozhkov, Colin Cherry, Ye Jia, Clara Rivera, Mihir Kale, Daan van Esch, Vera Axelrod, Simran Khanuja, Jonathan Clark, Orhan Firat, Michael Auli, Sebastian Ruder, Jason Riesa, and Melvin Johnson. 2022a. XTREME-S: Evaluating Cross-lingual Speech Representations. In Interspeech 2022, pages 3248–3252.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022b. Fleurs: Few-shot learning evaluation of universal representations of speech. 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805.

Marta Ruiz Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Bar-rault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, and 19 others. 2024. Scaling neural machine translation to 200 languages. Nature, 630:841 – 846.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Qianqian Dong, Fengpeng Yue, Tom Ko, Mingxuan Wang, Qibing Bai, and Yu Zhang. 2022. Leveraging Pseudo-labeled Data to Improve Direct Speech-to-Speech Translation. In Interspeech 2022, pages 1781–1785.

Paul-Ambroise Duquenne, Hongyu Gong, Ning Dong, Jingfei Du, Ann Lee, Vedanuj Goswami, Changhan Wang, Juan Pino, Benoît Sagot, and Holger Schwenk. 2023. SpeechMatrix: A large-scale mined corpus of multilingual speech-to-speech translations. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16251–16269, Toronto, Canada. Association for Computational Linguistics.

Chris Emezue, The NaijaVoices Community, Busayo Awobade, Abraham Toluwase Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The NaijaVoices Dataset: Cultivating Large-Scale, High-Quality, Culturally-Rich Speech Data for African Languages. In Interspeech 2025, pages 1338–1342.

Thierry Etchegoyhen, Haritz Arzelus, Harritxu Gete, Aitor Alvarez, Iván G. Torre, Juan Manuel MartínDoñas, Ander González-Docasal, and Edson Benites Fernandez. 2022. Cascade or direct speech translation? a case study. Applied Sciences, 12(3).

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, Eleftherios Avramidis, Tom Kocmi, George Foster, Alon Lavie, and André F. T. Martins. 2022. Results of WMT22 metrics shared task: Stop using BLEU – neural metrics are better and more robust. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 46–68, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. 2021. Hubert: Self-supervised speech representation learning by masked prediction of hidden units. IEEE/ACM transactions on audio, speech, and language processing, 29:3451–3460.

Ye Jia, Michelle Tadmor Ramanovich, Quan Wang, and Heiga Zen. 2022. CVSS corpus and massively multilingual speech-to-speech translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6691–6703, Marseille, France. European Language Resources Association.

Ye Jia, Ron J Weiss, Fadi Biadsy, Wolfgang Macherey, Melvin Johnson, Zhifeng Chen, and Yonghui Wu. 2019. Direct speech-to-speech translation with a sequence-to-sequence model. In Proc. Interspeech 2019, pages 1123–1127.

Ann Lee, Peng-Jen Chen, Changhan Wang, Jiatao Gu, Sravya Popuri, Xutai Ma, Adam Polyak, Yossi Adi,

Qing He, Yun Tang, Juan Pino, and Wei-Ning Hsu. 2022a. Direct speech-to-speech translation with discrete units. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3327–3339, Dublin, Ireland. Association for Computational Linguistics.

Ann Lee, Hongyu Gong, Paul-Ambroise Duquenne, Holger Schwenk, Peng-Jen Chen, Changhan Wang, Sravya Popuri, Yossi Adi, Juan Pino, Jiatao Gu, and Wei-Ning Hsu. 2022b. Textless speech-to-speech translation on real data. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 860–872, Seattle, United States. Association for Computational Linguistics.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Ke-Han Lu, Zhehuai Chen, Szu-Wei Fu, ChaoHan Huck Yang, Jagadeesh Balam, Boris Ginsburg, Yu-Chiang Frank Wang, and Hung-Yi Lee. 2025. Developing instruction-following speech language model without speech instruction-tuning data. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5.

Josh Meyer, David Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack, Julian Weber, Salomon KABONGO KABENAMUALU, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris Chinenye Emezue, Jonathan Mukiibi, Salomey Osei, Apelete AGBOLO, Victor Akinode, Bernard Opoku, Olanrewaju Samuel, Jesujoba Alabi, and Shamsuddeen Hassan Muhammad. 2022. BibleTTS: a large, high-fidelity, multilingual, and uniquely African speech corpus. In Interspeech 2022, pages 2383–2387.

Eliya Nachmani, Alon Levkovitch, Yifan Ding, Chulayuth Asawaroengchai, Heiga Zen, and Michelle Tadmor Ramanovich. 2024. Translatotron 3: Speech to speech translation with monolingual data. In ICASSP 2024 - 2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 10686–10690.

Palanichamy Naveen and Pavel Trojovský. 2024. Overview and challenges of machine translation for contextually appropriate translations. iScience, 27(10):110878.

Tolúlọpẹ Ògúnrẹ́mí, Kọ́lá Túbọsún, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. ÌròyìnSpeech: A multi-purpose Yorùbá speech corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 9296–9303, Torino, Italia. ELRA and ICCL.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. AfriSpeech-200: Pan-African accented speech dataset for clinical and general domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Sravya Popuri, Peng-Jen Chen, Changhan Wang, Juan Pino, Yossi Adi, Jiatao Gu, Wei-Ning Hsu, and Ann Lee. 2022. Enhanced Direct Speech-to-Speech Translation Using Self-supervised Pre-training and Data Augmentation. In Interspeech 2022, pages 5195–5199.

Qian qian Dong, Zhiying Huang, Qiao Tian, Chen Xu, Tom Ko, yunlong zhao, Siyuan Feng, Tang Li, Kexin Wang, Xuxin Cheng, Fengpeng Yue, Ye Bai, Xi Chen, Lu Lu, Zejun MA, Yuping Wang, Mingxuan Wang, and Yuxuan Wang. 2024. Polyvoice: Language models for speech to speech translation. In The Twelfth International Conference on Learning Representations.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Paul K. Rubenstein, Chulayuth Asawaroengchai, Duc Dung Nguyen, Ankur Bapna, Zalán Borsos, Félix de Chaumont Quitry, Peter Chen, Dalia El Badawy, Wei Han, Eugene Kharitonov, Hannah Muckenhirn, Dirk Ryan Padfield, James Qin, Daniel Rozenberg, Tara N. Sainath, Johan Schalkwyk, Matthew Sharifi, Michelle D. Tadmor, Ramanovich, and 12 others. 2023. Audiopalm: A large language model that can speak and listen. ArXiv, abs/2306.12925.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, and 7 others. 2026. Tiny aya: Bridging scale and multilingual depth. Preprint, arXiv:2603.11510.

Mohammad Sarim, Saim Shakeel, Laeeba Javed, Mohammad Nadeem, and 1 others. 2025. Direct speech to speech translation: A review. arXiv preprint arXiv:2503.04799.

Omnilingual ASR Team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ifeoluwanimi Adebara, Michael Auli, Can Balioglu, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, and 14 others. 2025. Omnilingual ASR: Open-Source Multilingual Speech Recognition for 1600+ Languages. ArXiv, abs/2511.09690.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021a. VoxPopuli: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 993–1003, Online. Association for Computational Linguistics.

Changhan Wang, Anne Wu, Jiatao Gu, and Juan Pino. 2021b. Covost 2 and massively multilingual speech translation. In Interspeech, volume 2021, pages 2247–2251.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, and 39 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Jin Xu, Zhifang Guo, Hangrui Hu, Yunfei Chu, Xiong Wang, Jinzheng He, Yuxuan Wang, Xian Shi, Ting He, Xinfa Zhu, Yuanjun Lv, Yongqi Wang, Dake Guo, He Wang, Linhan Ma, Pei Zhang, Xinyu Zhang, Hongkun Hao, Zishan Guo, and 19 others. 2025. Qwen3-omni technical report. Preprint, arXiv:2509.17765.

Chen Zhang, Xu Tan, Yi Ren, Tao Qin, Kejun Zhang, and Tie-Yan Liu. 2021. Uwspeech: Speech to speech translation for unwritten languages. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 14319–14327.

Shaolei Zhang, Qingkai Fang, Shoutao Guo, Zhengrui Ma, Min Zhang, and Yang Feng. 2024. StreamSpeech: Simultaneous speech-to-speech translation with multi-task learning. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8964–8986, Bangkok, Thailand. Association for Computational Linguistics.

## A Ajout au jeu de données en anglais britannique

## A.1 Jeu de données

En utilisant les mêmes données anglaises de notre jeu de données en anglais accentué, nous enregistrons un nouvel ensemble de test en anglais britannique et synthétisons l'ensemble d'entraînement en utilisant un mélange de 10 voix de synthèse vocale de texte Gemini 2.5. Nous fournissons notre propre outil d'enregistrement aux annotateurs britanniques, à qui il a été demandé de faire enregistrer les locuteurs sur leurs ordinateurs portables avec un bon microphone dans un environnement calme. Nous avons recruté une locutrice et trois locuteurs par le biais de notre communauté, qui sont des locuteurs natifs de l'anglais du sud de la Grande-Bretagne. Chaque bénévole a enregistré 250 énoncés, couvrant les 1000 nécessaires pour les ensembles de développement et de test. Les intervenants savaient que leurs enregistrements seraient rendus publics, mais utilisés uniquement à des fins de recherche, tout comme les participants en langues nigérianes.

## A.2 Expériences avec les accents

Nous examinons davantage la différence de performance entre l'anglais à accent nigérian et britannique, les meilleures méthodes cascadées et AudioLLM sont évaluées (Tableau 5) sur le nouveau jeu de données mentionné dans la Section A.1.

Les résultats du tableau 8 mettent en évidence des différences claires en matière de robustesse aux entrées en anglais britannique et en anglais accentué Naijá entre les architectures de modèles. Les meilleures approches en cascade sont fortement affectées par la variation d'accent, les performances étant généralement meilleures pour l'entrée avec accent britannique que pour la parole avec accent naijá. En revanche, l'AudioLLM le plus performant reste relativement stable selon les conditions d'accent, atteignant des performances similaires pour la traduction en haoussa, igbo et naijá dans les deux variétés d'entrée. La principale exception est le Yorùbá, où les performances diminuent notablement pour les entrées avec accent britannique, bien que les meilleurs résultats globaux soient obtenus pour les entrées avec accent Naijá. Cette découverte suggère que l'alignement d'accent entre la parole source et le contexte de langue cible peut particulièrement bénéficier à la traduction en yorùbá. De plus, l'écart de performance entre le zero-shot et le few-shot est plus petit pour les entrées avec accent britannique, indiquant que les exemples en contexte fournissent des gains comparativement limités dans ce contexte. Dans l'ensemble, ces résultats suggèrent que les approches AudioLLM de bout en bout présentent une robustesse à la variation d'accent nettement supérieure à celle des pipelines ASR + MT en cascade.

p14-01.png

Tableau 8 : Résultats de la traduction de la parole en texte (SSA-COMET ↑) pour AudioLLM et l’évaluation en cascade pour l’anglais britannique → XX. Les italiques indiquent le meilleur résultat au sein de chaque méthode. Les caractères gras indiquent le meilleur résultat global, tandis que le deuxième meilleur résultat est souligné.

Évaluation parole-à-parole Le modèle de reconnaissance vocale Omnilingual-ASR 1B est utilisé pour transcrire les sorties de parole, sur lesquelles les scores SSA-COMET et ChrF++ sont calculés. Nous affinons également Omnilingual sur nos ensembles d'entraînement et de développement, pour créer Naijá-Omni. Pour analyser l'impact du système ASR sur l'évaluation, nous synthétisons également la traduction textuelle en anglais britannique RP, et comparons les résultats entre la parole à accent britannique et naijá et les modèles de base Omnilingual et Naijá-Omni. Comme on peut le voir dans le tableau 9, Naijá-Omni améliore généralement les résultats à la fois pour les traductions de la parole à accent nigérian et britannique. Fait intéressant, la synthèse vocale de texte britannique obtient toujours de meilleurs résultats que la synthèse vocale de texte Naijá en utilisant Naijá-Omni. Ces résultats indiquent que les biais introduits au stade TTS se propagent dans les métriques d'évaluation, motivant une étude plus approfondie des stratégies d'évaluation invariantes de l'accent pour S2ST.

## B Instructions d'enregistrement

Les participants ont été invités à enregistrer dans des environnements calmes, à parler clairement et à éviter les répétitions de mots. Suite aux enregistrements initiaux, des retours ont été fournis sur la qualité audio, ainsi que des conseils sur les segments nécessitant un réenregistrement.

## C Licence

Toutes les ressources publiées dans le cadre de ce travail sont distribuées sous la licence CC-BY.

p15-01.png

Tableau 9 : Résultats S2ST ASR-COMET (↑) calculés avec l'ASR Naijá-Omni ajusté finement et le LLM Omnilingual-LLM-1B (Omni) original.

## D Modèles de prompt

p15-patch01.png

Figure 5 : Modèle d'invite utilisé pour la traduction automatique de la parole de LRL vers l'anglais dans Gemini 2.5 et Gemini 3.1.

p15-02.png

Figure 6 : Modèle de requête utilisé pour la TA de LRL → Eng pour Tiny Aya.

p15-03.png

Figure 7 : Modèle d'invite utilisé pour la traduction automatique de la parole de LRL vers l'anglais pour GPT-Audio

## E Résultats de ChrF++ et SpBLEU

En plus des résultats SSA-COMET rapportés précédemment, nous fournissons également des scores ChrF++ pour d'autres expériences S2TT. De plus, nous incluons SpBLEU, qui est une métrique conçue pour la traduction automatique qui évalue la qualité de traduction. Nous rapportons également une variante, ASR-SpBLEU, qui applique la même procédure d'évaluation sur les hypothèses transcrites par ASR, capturant ainsi les effets combinés des erreurs de reconnaissance et de traduction dans les pipelines en cascade ou basés sur la parole. Le tableau 10 au tableau 14 détaillent explicitement les métriques SpBLEU, ChrF++ et ASR-SpBLEU complètes. Ils servent à fournir une ventilation très granulaire des paramètres d'évaluation discutés dans la section 5, montrant les variations de performance à la fois pour les évaluations avec accent Naijá et avec accent britannique.

p16-01.png

Tableau 10 : Résultats de traduction de la parole vers le texte (SpBLEU ↑). Les italiques indiquent les meilleurs résultats au sein de chaque méthode ; les caractères gras indiquent le meilleur résultat global tandis que les soulignés indiquent le deuxième meilleur résultat. L'ajustement fin multilingue (FT) est un modèle ajusté finement sur l'ensemble des données des langues nigérianes.

p16-02.png

Tableau 11 : Résultats de traduction automatique de la parole vers le texte (SpBLEU ↑) pour l'évaluation d'AudioLLM, avec une comparaison à l'ajustement fin entièrement supervisé (SFT) (Seamless M4T). Le meilleur résultat global est en gras tandis que le deuxième meilleur est souligné.

p16-03.png

Tableau 12 : Résultats de la traduction de la parole vers le texte (ChrF++ ↑) pour l'évaluation d'AudioLLM, avec une comparaison à l'ajustement fin entièrement supervisé (SFT) (Seamless M4T). Le texte en gras indique le meilleur résultat global tandis que le deuxième meilleur est souligné.

p16-04.png

Tableau 13 : Résultats de la traduction parole-à-parole (ASR-SpBLEU ↑). Le texte en gras indique le meilleur résultat global tandis que le deuxième meilleur est souligné.

p17-01.png

Tableau 14 : Résultats de la traduction parole-à-parole (ASR-ChrF ↑). Le meilleur résultat global est en gras tandis que le deuxième meilleur est souligné.

## F Étiquettes POS

## F.1 Taux d'erreur d'étiquetage POS

Puisque les références et les prédictions peuvent différer dans le choix des mots, l'ordre ou le nombre, nous alignons leurs séquences d'étiquettes en utilisant l'alignement de jetons basé sur Sequence Matcher plutôt que d'assumer une correspondance 1:1, et calculons un taux d'erreur par étiquette:

p18-01.png

, où M<sub>p</sub>, S<sub>p</sub> et D<sub>p</sub> sont des nombres de correspondance, de substitution et de suppression pour l'étiquette p. Cette méthode met en évidence des tendances au niveau des étiquettes (par exemple, des taux d'erreur PROPN élevés indiquant des noms omis ou mal traduits) attribuables au comportement de traduction plutôt qu'au bruit d'étiquetage.

## F.2 Analyse de l'étiquetage POS en Yorùbá

Parce que le Yorùbá est dépourvu de la flexion morphologique étendue que l'on trouve dans les langues agglutinantes, les rôles syntaxiques (POS) dépendent fortement d'une identification lexicale exacte, qui à son tour est strictement dictée par les tons. Par exemple, une petite erreur de transcription ASR au niveau du ton peut transformer le mot ti (une préposition/ADP signifiant 'de' ou 'à partir de') en tì (un verbe signifiant 'pousser' ou 'verrouiller'), ou bí (une conjonction/SCONJ signifiant 'si') en bi (un verbe signifiant 'demander').

Par conséquent, lorsque les modèles de parole ne parviennent pas à capturer ces nuances phonologiques (une vulnérabilité commune dans les systèmes S2T), cela ne se traduit pas simplement par des fautes de frappe orthographiques; cela conduit à des substitutions lexicales sévères qui altèrent fondamentalement la structure grammaticale (POS) de la phrase générée.

## G Ablations de l'analyse de phrases

Pour remédier à la surgénération dans les AudioLLMs, nous avons effectué une analyse quantitative dans les huit directions de traduction, mesurant les différences de nombre de mots entre les prédictions et les références. Bien que la surgénération soit constante, son impact est généralement faible en ce sens que la longueur excédentaire moyenne varie de 2,46 à 4,19 mots par phrase (tableau??), avec des différences minimales aussi petites qu'un mot. Les écarts plus importants (15-52 mots), causés par des métacommentaires, des suites de type "raisonnement" ou des sorties plus verbeuses, comme l'exemple Igbo→Anglais ci-dessous, sont des cas exceptionnels, survenant dans une petite fraction des cas par rapport aux sorties de longueur proche de la référence.

p18-02.png

Tableau 15 : Statistiques de sur-génération d'AudioLLM (Gemini 3.1). La différence est définie comme le nombre de mots de la prédiction moins le nombre de mots de la référence. Échantillons fait référence au nombre total d'échantillons "sur-générés", Min. à la différence minimale, Max. à la différence maximale et Avg. à la différence moyenne du nombre de mots.

## Un Exemple de l'Ensemble de Test

Prédiction (31 mots) : It is the home of golf. Le Old Course du Royal and Ancient Golf Club est situé près de l'océan. Some of the most famous images in the sporting world.

Référence (vérité terrain) (7 mots) : St. Andrews is famous for many things.

Cela suggère que la variance de longueur est due à une longue traîne de sur-générations rares et graves plutôt qu'à une verbosité systématique, et que les scores automatiques/humains élevés sont globalement cohérents avec le comportement de génération.

p19-01.png

Figure 8 : taux d'erreur de traduction POS selon les paires de langues pour les modèles AudioLLM (quatre premiers) et en cascade (quatre derniers).

## H Ablations d'évaluation humaine

## H.1 Qualité de la prononciation

Comme pour la qualité de traduction dans la section 5.3, une tendance similaire est observée pour la qualité de prononciation (Tableau 16). Les AudioLLM obtiennent à nouveau les meilleurs scores dans l'ensemble, suivis des systèmes en cascade, tandis que les modèles de bout en bout obtiennent toujours les pires résultats. Ces résultats suggèrent que les approches AudioLLM produisent à la fois des traductions plus précises et des sorties de parole plus naturelles dans des contextes de langues peu dotées.

p20-01.png

Tableau 16 : Résultats de l'évaluation humaine de la prononciation S2ST (échelle de Likert moyenne de 0 à 100 ↑).

## H.2 Ajout de texte source

Pour examiner l'impact de la disponibilité du texte source, nous avons dupliqué les 300 éléments d'évaluation et augmenté les versions dupliquées avec la transcription source correspondante, ce qui donne un total de 600 éléments. En d'autres termes, les annotateurs ont d'abord évalué 300 paires audio cible–source et ont ensuite évalué les mêmes 300 paires avec un texte source supplémentaire fourni. Nous constatons que pour toutes les langues et directions, l'ajout du texte source a eu peu d'effet sur les scores des annotateurs, comme le montrent les tableaux 17 à 22.

p20-02.png

Tableau 17 : Qualité audio par méthode et condition du texte (de l'anglais au haoussa).

p20-03.png

Tableau 18 : Qualité audio par méthode et condition du texte (de l'anglais vers l'igbo).

p20-04.png

Tableau 19 : Qualité audio selon la méthode et la condition du texte (anglais vers yorùbá).

p20-05.png

Tableau 20 : Qualité audio selon la méthode et la condition du texte (haoussa vers anglais).

p20-06.png

Tableau 21 : Qualité audio par méthode et condition du texte (igbo vers l'anglais).

p20-07.png

Tableau 22: Qualité audio selon la méthode et la condition du texte (Yorúbà vers l'anglais).

## I Fiabilité et accord des annotateurs

Rappelons que l'annexe H.2 contenait 300 paires audio cible–source, et 300 paires supplémentaires avec du texte source additionnel fourni, ce qui donne 600 éléments d'évaluation. En outre, afin d'évaluer si les annoteurs ont attribué des cotes cohérentes à la même paire S2ST à différents intervalles et d'estimer ainsi la fiabilité de l'annotation, cinq éléments répétés sélectionnés au hasard sont également insérés dans chaque enquête. Par conséquent, chaque enquête contient 630 éléments d'évaluation.

Plus précisément, la variance inter-annotateurs mesure le degré auquel les évaluateurs humains diffèrent dans leurs évaluations du même élément. Dans cette évaluation, chaque échantillon audio a été évalué indépendamment par plusieurs annoteurs, et le désaccord est quantifié comme l'écart-type des scores entre les annoteurs pour chaque élément. Un écart-type de 0 indique un accord parfait, tandis que des valeurs plus élevées reflètent une divergence plus grande dans le jugement.

Un écart-type élevé a été observé dans les scores absolus de l'évaluation humaine, ce qui peut être attribué à la nature très granulaire de l'échelle de Likert de 0 à 100, car elle introduit naturellement des différences de calibration subjective entre les annotateurs. Bien que les annotateurs aient constamment convenu du classement relatif des systèmes (c'est-à-dire que les AudioLLMs surpassent les systèmes en cascade), leurs critères individuels pour ce qui constitue un score absolu "acceptable" variaient considérablement. Malgré la variance de la notation absolue, les tendances agrégées appuient solidement nos conclusions comparatives.

p22-01.png

Figure 9 : Cohérence intra-annotateur pour la qualité de traduction S2ST de l'évaluation humaine haoussa→anglais. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre différents intervalles de notation.

p22-02.png

Figure 10 : Cohérence intra-annotateur pour la qualité de traduction S2ST de l'évaluation humaine Igbo→Anglais. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre différents intervalles de notation.

p22-03.png

Figure 11 : Cohérence intra-annotateur pour l'évaluation humaine de la qualité de traduction S2ST du yorùbá vers l'anglais. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre différents intervalles de notation.

p23-01.png

Figure 12 : Cohérence intra-annotateur pour la qualité de traduction S2ST lors de l'évaluation humaine de l'anglais→anglais. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre différents intervalles de notation.

p23-02.png

Figure 13 : Cohérence intra-annotateur pour la qualité de traduction S2ST, évaluation humaine de l'anglais vers l'igbo. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre différents intervalles de notation.

p23-03.png

Figure 14 : Cohérence intra-annotateur pour la qualité de traduction S2ST lors de l'évaluation humaine de l'anglais vers le yorùbá. Les points plus proches de la diagonale indiquent une plus grande cohérence personnelle entre les différents intervalles de notation.

p24-01.png

Figure 15 : Variance inter-annotateurs pour l'évaluation humaine de la qualité de traduction S2ST à travers toutes les paires de langues.
