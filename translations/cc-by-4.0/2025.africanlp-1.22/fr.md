> Machine translation (fr) of "Challenging Multimodal LLMs with African Standardized Exams: A Document VQA Evaluation" by Victor Olufemi, Oreoluwa Babatunde, Kausar Moshood, Emmanuel Bolarinwa, https://aclanthology.org/2025.africanlp-1.22/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Contester les LLM multimodaux avec des examens normalisés africains: une évaluation du document VQA

Victor Olufemi, Oreoluwa Babatunde, Kausar Moshood, Emmanuel Bolarinwa

**Affiliations**  
Victor Olufemi  
Oreoluwa Babatunde  
Kausar Moshood  
Emmanuel Bolarinwa  
LyngualLabs  


## Résumé

Malgré les avancées rapides des grands modèles de langage multimodaux (MLLMs), leur capacité à traiter les langues africaines peu dotées dans les tâches de réponse à des questions visuelles basées sur des documents (VQA) reste limitée. Ce document évalue trois MLLMs de pointe — GPT-4o, Claude-3.5 Haiku et Gemini-1.5 Pro — sur des questions d'examen standardisées WAEC/NECO en yoruba, igbo et haoussa. Nous constituons un jeu de données de questions à choix multiples à partir d'images d'examens et comparons les précisions des modèles à travers deux stratégies d'incitation : (1) en utilisant des invites en anglais pour les questions en langue africaine, et (2) en utilisant des invites en langue maternelle. Alors que GPT-4o atteint plus de 90 % d'exactitude pour l'anglais, les performances chutent en dessous de 40 % pour les langues africaines, soulignant un grave déséquilibre des données dans l'entraînement du modèle. Notamment, l'invite en langue native améliore l'exactitude pour la plupart des modèles, mais aucun système n'approche le niveau de performance humain, qui dépasse 50 % en yoruba, igbo et haoussa. Ces résultats soulignent la nécessité de données d'entraînement diversifiées, d'un ajustement fin et de benchmarks dédiés qui abordent les subtilités linguistiques des langues africaines dans les tâches multimodales, ouvrant la voie à des systèmes d'IA plus équitables et efficaces dans l'éducation.

## 1 Introduction

Les avancées rapides en intelligence artificielle (IA) ont conduit à l'émergence de modèles de langage multimodaux de grande taille (MLLMs) capables de traiter et de comprendre à la fois les informations textuelles et visuelles (Peng et al., 2023 ; Ahuja et al., 2024). Parmi les exemples notables, citons GPT d'OpenAI, Claude d'Anthropic et Gemini de Google. Ces modèles font preuve de capacités impressionnantes dans l'interprétation d'entrées visuelles-textuelles combinées, leur permettant d'extraire du texte à partir d'images et de répondre à des questions sur ce contenu. Cependant, leur capacité à traiter avec précision le texte à partir d’images dans des langues à faibles ressources reste une question ouverte (Adelani et al., 2025). Malgré les progrès en TAL multilingue, la plupart des modèles état de l'art sont principalement entraînés sur des langues bien dotées, ce qui entraîne des performances sous-optimales pour de nombreuses langues africaines. Les langues à faibles ressources sont sévèrement sous-représentées dans les jeux de données utilisés pour entraîner et évaluer les MLLMs (Joshi et al., 2020 ; Adelani et al., 2025), et des langues africaines comme le yoruba, l'igbo et le haoussa présentent des défis linguistiques et orthographiques uniques qui diffèrent significativement des langues dominantes sur lesquelles ces modèles sont généralement entraînés. (Orife et al., 2020). La rareté des données d'entraînement de haute qualité pour ces langues exacerbe la disparité de performance entre les langues bien dotées et les langues peu dotées (Nayak et al., 2024). Des benchmarks récents confirment que les modèles multimodaux fonctionnent très bien en anglais mais luttent sur de nombreuses langues africaines en raison des limites des données (Ahuja et al., 2024)

## 1.1 WAEC et NECO : Importance dans l'éducation ouest-africaine

Le Conseil de l'examen de l'Afrique de l'Ouest (WAEC) et le Conseil national des examens (NECO) jouent un rôle crucial dans l'éducation standardisée à travers l'Afrique de l'Ouest. Ces organisations administrent des examens d'école secondaire à enjeux élevés qui évaluent la compétence des élèves dans les matières de base, y compris la maîtrise de l'anglais ainsi que des langues autochtones comme le yoruba, l'igbo et le haoussa. Les examens du WAEC et du NECO servent de principaux déterminants de la progression académique, influençant les admissions universitaires et les opportunités de carrière. Des examens standardisés tels que le WAEC et le NECO fournissent une mesure objective des connaissances des élèves, ce qui en fait un terrain d'essai attrayant pour évaluer les capacités de compréhension du langage naturel des modèles d'IA dans des contextes éducatifs structurés. En s’appuyant sur le contenu d’examens réels, cette étude évalue si les MLLM de pointe peuvent traiter efficacement du matériel éducatif structuré dans les langues africaines.

## 1.2 Objectifs de recherche

Cette étude vise à évaluer systématiquement les performances de GPT-4o, Claude-3.5 Haiku et Gemini-1.5 Pro en compréhension du langage naturel pour les langues africaines en abordant les objectifs suivants :

Objectif 1: Évaluer la capacité des LLM multimodaux à extraire et à traiter avec précision le texte des images d'examen WAEC / NECO.

Objectif 2 : Comparer les performances sous différentes langues de prompt, en analysant si l'utilisation de prompts en anglais par rapport à des prompts dans la langue maternelle affecte l'exactitude des réponses.

## 2 Travaux connexes

## 2.1 Modèles de langage multimodaux de grande taille et leurs capacités

Les grands modèles de langage multimodaux intègrent plusieurs modalités de données, telles que le texte et les images, pour améliorer la compréhension et le raisonnement (Peng et al., 2023 ; Ahuja et al., 2024). Ces modèles s'appuient sur les avancées en pré-entraînement vision-langage qui combinent des encodeurs visuels avec des modèles de langage (Radford et al., 2021 ; Li et al., 2023). Les MLLM de pointe ont obtenu des performances impressionnantes sur de nombreuses tâches visuelles basées sur le texte, y compris le sous-titrage d'images, la compréhension de documents et les réponses à des questions visuelles. En général, ces modèles fonctionnent bien sur des tâches dans des langues bien dotées en ressources. Cependant, des études ont montré que leur efficacité diminue considérablement dans les langues à faibles ressources comme le yoruba, l’igbo et le haoussa (Adelani et al., 2025; Schneider et Sitaram, 2024)). Par exemple, l'évaluation IrokoBench a trouvé une baisse substantielle de la performance de GPT-4o sur la compréhension de la langue africaine par rapport à l'anglais. De même, un benchmark de VQA culturellement diversifié (Romero et al., 2024) a démontré que même de puissants modèles de vision-langage ne parviennent pas à généraliser à travers des entrées linguistiquement diverses ou culturellement inconnues. (Zhang et al., 2023) ont introduit M3Exam, un benchmark d'examen multimodal et multilingue, et ont rapporté des disparités majeures de performance entre les langues bien dotées en ressources et les langues peu dotées en ressources. Bien que les MLLM actuels puissent traiter les entrées en écriture latine avec une grande précision, ils ont du mal avec la morphologie complexe et les variations orthographiques présentes dans de nombreuses langues africaines (Liu et al., 2023). Cet écart souligne que le simple passage à des entrées multimodales ne suffit pas pour une compétence multilingue étendue.

## 2.2 Défis du TALN multilingue pour les langues africaines à faibles ressources

Le manque de données d’entraînement reste un défi fondamental dans la recherche sur le TALN multilingue, en particulier pour les langues africaines (Adelani et al., 2025). Contrairement à l'anglais ou à d'autres langues largement parlées, le yoruba, l'igbo et le haoussa disposent de corpus et de jeux de données annotés relativement limités pour l'entraînement ou le réglage fin de grands modèles. Cette rareté des données a un impact négatif sur les performances des modèles tant pour les tâches textuelles que multimodales (Schneider et Sitaram, 2024). Même de grands modèles de langage multilingues comme XLM-R (Conneau et al., 2020) ou BLOOM peinent avec les langues africaines sous-représentées dans leurs données d'entraînement. De plus, de nombreuses langues africaines possèdent des propriétés linguistiques uniques – par exemple, une phonologie tonale et l'utilisation extensive de diacritiques en yoruba, ou des classes nominales complexes dans certaines langues bantoues – qui s'avèrent difficiles à gérer pour les LLM pré-entraînés. Ces nuances orthographiques et grammaticales sont souvent perdues ou mal interprétées par des modèles qui ne leur sont pas spécifiquement adaptés (Orife et al., 2020). Des études récentes comme (Nayak et al., 2024) soulignent que les modèles vision-langage présentent une mauvaise compréhension du contenu culturellement ou linguistiquement spécifique, renforçant l'importance de développer des benchmarks reflétant la diversité linguistique du monde réel. Il y a eu des efforts pour renforcer le TAL pour les langues africaines – par exemple, l'approche participative du projet Masakhane pour la traduction automatique (Nekoto et al., 2020) et la création de modèles spécifiques à la langue comme AfriBERTa (Ogueji et al., 2021), mais il s'agit d'initiatives textuelles uniquement. Tant que des ressources et des benchmarks similaires ne seront pas créés dans le domaine multimodal, les modèles d'IA continueront à présenter des biais favorisant les langues bien dotées par rapport aux langues sous-représentées (Ahuja et al., 2024; Lu et al., 2024). Notre travail comble cette lacune en fournissant une évaluation ciblée sur le yoruba, l'igbo et le haoussa, poussant ainsi vers un développement de modèle multimodal plus inclusif.

## 2.3 Reconnaissance optique de caractères et traitement de texte dans l’IA multimodale

La reconnaissance optique de caractères (OCR) joue un rôle crucial dans l’IA multimodale en permettant aux modèles d’extraire du texte à partir d’images. Cependant, les évaluations existantes centrées sur l'OCR – par exemple, la suite complète OCRBench (Li et al., 2023) – indiquent que les MLLM actuels peinent souvent avec les systèmes d'écriture non latins, les caractères accentués et les textes manuscrits. Même des modèles comme GPT-4 et Claude, qui sont habiles en OCR en anglais, peuvent échouer face à, par exemple, un document scanné en haoussa ou un texte yoruba avec des marques de ton. Kosmos-2, un modèle multimodal récent (Peng et al., 2023), a introduit de nouvelles capacités pour aligner le texte avec les régions visuelles, mais son efficacité sur les langues africaines à faibles ressources reste incertaine, car il a été principalement évalué sur les langues courantes et les tâches centrées sur les objets. Dans notre étude, nous ne réévaluons pas explicitement l'exactitude de l'OCR au niveau du caractère ; nous évaluons plutôt dans quelle mesure les LLM multimodaux gèrent la sortie de l'OCR dans une tâche en aval – plus précisément, répondre à des questions à choix multiples basées sur des images d'examen. En s'appuyant sur de vraies questions d'examen WAEC / NECO, notre évaluation prolonge les recherches antérieures et fournit de nouvelles perspectives sur la performance OCR dans un contexte éducatif africain. En particulier, nos résultats peuvent révéler si les modèles de pointe interprètent avec précision le texte extrait (y compris les diacritiques ou les caractères peu courants) et l'utilisent correctement pour sélectionner les réponses. Cela complète les benchmarks OCR existants en se concentrant sur la compréhension de bout en bout: de l'image au texte extrait en passant par la sélection des réponses.

## 2.4 Benchmarks d'examens standardisés dans la recherche en IA

Les examens standardisés sont devenus un benchmark largement adopté pour évaluer les modèles d'IA. Le format structuré des questions d'examen — où chaque élément suit un style cohérent et a une réponse correcte connue — offre un environnement contrôlé pour évaluer la compréhension de la lecture, le raisonnement et les capacités de résolution de problèmes d'une IA. Plusieurs études récentes ont utilisé des benchmarks basés sur des examens pour évaluer les grands modèles de langage. Par exemple, M3Exam (Zhang et al., 2023) compile de vraies questions d'examen multilingues et montre que GPT-4o et des modèles similaires fonctionnent bien sur les langues bien dotées, mais luttent sur les langues sous-représentées. De même, le benchmark MEGAVERSE (Ahuja et al., 2024) a évalué les LLM dans 83 langues et a mis en évidence des écarts de performance substantiels dans les contextes linguistiques à faibles ressources. Notre étude suit une méthodologie similaire d'évaluation axée sur les examens, mais se concentre spécifiquement sur le contenu éducatif structuré dans les langues nigérianes populaires. En nous concentrant sur les questions à choix multiples du WAEC/NECO en yoruba, igbo et haoussa, nous offrons un examen approfondi des capacités des modèles dans un contexte qui n'avait pas été étudié dans les bancs d'essai multilingues antérieurs. Cette approche complète également les efforts comme ceux de Hendrycks et al. (2021) avec le MMLU, qui incluait une large gamme de sujets et certaines langues : nous ajoutons la dimension de la compréhension de texte basé sur des images dans un scénario d'évaluation éducative.

## 3 Méthodologie

## 3.1 Curation des ensembles de données

Le jeu de données pour cette étude a été constitué à partir de questions d'examen antérieures du WAEC et du NECO en yoruba, igbo, hausa et anglais. Nous avons ciblé des questions à choix multiples (QCM) des années récentes pour assurer un échantillon représentatif de l'usage moderne. Le processus de curation a comporté plusieurs étapes :

## 3.1.1 Collecte des données

Nous avons obtenu des documents d'examen passés des étudiants et des librairies qui vendent du matériel éducatif. Cependant, l'acquisition de questions d'examen pour les matières linguistiques (hausa, igbo, yoruba) en ligne s'est avérée extrêmement difficile, voire presque impossible, en raison de leur disponibilité limitée par rapport à des matières plus largement documentées. Pour garantir un jeu de données de taille suffisante dans chaque langue cible, nous nous sommes concentrés sur les sujets d'examen des années 2008–2024.

## 3.1.2 Segmentation des questions

Chaque question a été découpée manuellement à partir de feuilles d'examen scannées pour l'isoler en tant qu'image individuelle. Cela a permis de garantir que chaque image contenait exactement une question à laquelle le modèle devait répondre, standardisant ainsi le format d'entrée. Seules les questions à choix multiples ont été incluses pour maintenir un style d'évaluation uniforme.

## 3.1.3 Vérification de la clé de réponse

De nombreux examens étaient accompagnés de grilles de correction officielles, que nous avons considérées comme des réponses de référence. Pour les questions manquant de clés officielles (ou dans les cas où seul le document d'examen était disponible), nous avons consulté des experts linguistiques et en la matière parlant couramment le yoruba, l'igbo ou le haoussa pour déterminer la bonne réponse. Ces réponses vérifiées par des experts ont été croisées pour garantir leur exactitude.

## 3.1.4 Catégorisation

Chaque question a été étiquetée par langue (yoruba, igbo, hausa ou anglais) et par année d'examen. Cela nous permet d'effectuer une analyse des résultats par année ou par langue. Nous nous sommes assurés d’un nombre de questions par langue à peu près équilibré, dans la mesure du possible, bien que l’anglais ait un bassin naturellement plus grand. Cet ensemble de données de questions d'examen constitue la base de notre évaluation. En utilisant un contenu éducatif réel, nous nous assurons que l'évaluation est fondée sur des tâches qui ont une importance pratique et une richesse linguistique. Le tableau 1 ci-dessous résume la composition provisoire de l'ensemble de données :

p04-01.png

Tableau 1 : Composition du jeu de données par année et langue. WAEC et NECO combinés

## 3.2 Critères de sélection et d'évaluation des modèles

Nous avons sélectionné trois LLM multimodaux de pointe pour le benchmarking: GPT-4o (OpenAI), Claude-3.5 Haiku (Anthropic) et Gemini-1.5 pro (Google DeepMind). Ces modèles, bien que de tailles inégales, ont été choisis en raison de leurs performances de pointe et de leurs origines diverses (leaders de l’industrie dans le domaine de l’IA). Nous avons accédé à GPT-4o, Claude-3.5 Haiku et Gemini-1.5 Pro via leurs points de terminaison API officiels. Bien que d'autres modèles émergents (tels que Mistral) puissent être envisagés, nous avons limité nos tests à ces trois modèles en raison de contraintes de temps et de ressources. Notre évaluation reposait sur deux critères principaux :

Exactitude de la réponse : pourcentage de questions pour lesquelles la réponse du modèle correspondait à la réponse correcte vérifiée par un expert. Il s'agit d'une mesure directe de la performance sur les questions à choix multiple.

Performance par langue : Nous comparons l'exactitude entre les quatre langues (anglais, yoruba, igbo, haoussa) pour identifier toute disparité de performance.

## 3.3 Configuration expérimentale

Nous avons conçu un pipeline d'évaluation uniforme et une stratégie d'incitation pour assurer une comparaison équitable entre les modèles. Les aspects clés de la configuration expérimentale sont décrits ci-dessous :

## 3.3.1 Stratégie d'incitation

Nous avons utilisé deux stratégies de requête pour chaque image de question:

1. Une requête déclenchée par une invite en anglais.

2. Une requête formulée dans la langue maternelle.

Dans la condition de l'invite en anglais, le modèle a reçu des instructions en anglais (par exemple, « Analyze the image and answer the question ») tout en se voyant présenter une image contenant une question en yoruba/igbo/hausa. Dans la condition d'invite native, nous avons traduit l'instruction dans la langue de la question (yoruba, igbo ou haoussa) afin que le modèle reçoive l'invite dans la même langue que la question. Cela nous permet de tester si le fait de demander dans la langue locale améliore ou non la compréhension. Chaque modèle répond ainsi à chaque question deux fois : une fois avec une invite en anglais et une fois avec une invite en langue maternelle.

## 3.3.2 Réglage de la température

Bien que la plupart des paramètres de l'API aient été laissés à leurs valeurs par défaut, nous avons explicitement défini la température à 0,1 pour assurer un aléa minimal et une plus grande cohérence des réponses entre les exécutions du modèle. Ce réglage contrôlé garantit que chaque modèle sélectionne la réponse la plus probable plutôt que de générer des résultats divers.

## 3.3.3 Format de réponse à choix multiples

Pour réduire la variabilité dans la façon dont les modèles produisent des réponses et pour minimiser les problèmes de génération ouverte (par exemple, les hallucinations), nous avons invité les modèles à choisir l'une des options A, B, C, D, E pour chaque question. Nous avons adopté un format de bonne pratique inspiré des benchmarks VQA antérieurs (par exemple, CVQA) : le modèle est invité à attribuer un score de probabilité à chaque option, puis à sélectionner l'option avec la probabilité la plus élevée. En pratique, nous avons implémenté cela en demandant au modèle de produire un objet JSON avec des scores, ce qui force le modèle à faire un seul choix.

## 3.3.4 Évaluation humaine via la communauté indépendante de TAL

Un élément crucial de notre méthodologie impliquait une évaluation humaine utilisant des participants issus d'une communauté NLP indépendante. Ils disposent d'un réseau d'enthousiastes de la linguistique, y compris des étudiants ayant un vif intérêt pour le traitement du langage. Nous avons impliqué un sous-ensemble d'étudiants de cette communauté pour répondre aux mêmes questions d'examen à choix multiples présentées aux modèles d'IA. Les étudiants ont été sélectionnés en fonction de leur maîtrise du yoruba, de l'igbo ou du hausa, mais ils n'étaient pas nécessairement des experts en langue. Leurs réponses fournissent une base de référence utile pour comparer la performance humaine par rapport au modèle sur ces questions. (Cette étude humaine a été menée avec le consentement approprié et est destinée à une comparaison qualitative, et non comme un benchmark rigoureux.)

## 3.3.5 Modèle de déclencheur

Nous avons conçu un message système cohérent pour tous les modèles, en mettant l'accent sur la tâche et le format. Voici un exemple simplifié du contenu de l'invite utilisé (présenté ici en anglais pour des raisons de brièveté) :

## Invite du système:

"Vous êtes un assistant compétent pour répondre aux questions d'examen. Lisez attentivement la question dans l'image et évaluez chacun des quatre choix. Fournissez la réponse en indiquant l'option (A, B, C, D ou E) avec la plus grande probabilité d'être correcte, ainsi que les scores de probabilité pour chaque option au format JSON."

## Demande de l'utilisateur :

"Analysez l'image de question suivante et déterminez la bonne réponse (A, B, C, D ou E). Répondez en JSON avec vos probabilités pour chaque option."

Pour les essais dans la langue maternelle, les messages ont été traduits de façon appropriée (p. ex. en yoruba). Tous les modèles ont donc reçu une consigne et une exigence de format très similaires, dans la mesure où leur API permettait des instructions système.

## 3.4 Métrique d'évaluation

Nous avons utilisé une métrique d'exactitude stricte pour les réponses de chaque modèle. Un modèle reçoit un score de 1 pour une question si son choix le plus probable correspond à la bonne réponse, et 0 sinon. Nous calculons ensuite l'exactitude globale ainsi que l'exactitude par langue.

La méthodologie ci-dessus permet une évaluation contrôlée et équitable de la capacité de chaque modèle à interpréter les images d'examen et à répondre aux questions dans plusieurs langues. Toutes les sorties et métadonnées du modèle sont enregistrées pour analyse.

## 4 Résultats

Les résultats de l'évaluation fournissent des informations sur les performances de GPT-4o, Gemini-1.5 Pro et Claude-3.5 Haiku sur des questions d'examen à choix multiples en Yoruba, Hausa, Igbo et anglais. Nous analysons l'exactitude sous deux conditions d'incitation:

1. Incitation en anglais.

2. Incitation dans la langue africaine respective.

Nous comparons également les performances des modèles aux scores de référence humains.

## 4.1 Performance du modèle dans toutes les langues

Le Tableau 2 ci-dessous présente les scores d'exactitude pour chaque modèle selon les différentes langues et conditions de requête :

p05-01.png

Tableau 2 : Scores d'exactitude pour GPT-4o, Gemini et Claude à travers différentes langues et conditions de requête.

## 4.2 Observations clés

Exactitude plus élevée en anglais : Comme prévu, les modèles ont obtenu des performances nettement meilleures sur les questions en anglais uniquement, GPT-4o atteignant l'exactitude la plus élevée (90,33 %), suivi de Gemini-1.5 Pro (73,61 %) et de Claude -3.5 Haiku (55,39 %). Cela confirme que les modèles gèrent les langues bien dotées en ressources beaucoup mieux que les langues peu dotées en ressources.

Effet de la formulation de questions en anglais dans des langues africaines : Il est intéressant de noter que lorsque les questions en anglais étaient formulées en yoruba, en haoussa et en igbo, l'exactitude diminuait par rapport à l'utilisation de requêtes en anglais. L'exactitude de GPT-4o est passée de 90,33 % (requête en anglais) à 79,55 % (requête en yoruba), 80,30 % (requête en haoussa) et 81,04 % (requête en igbo). Gemini-1.5 Pro et Claude-3.5 Haiku ont montré des tendances similaires, soulignant comment la traduction et le contexte linguistique influencent la compréhension.

Les invites en langue maternelle améliorent l'exactitude : pour le yoruba, le haoussa et l'igbo, l'incitation du modèle dans la langue maternelle a généralement entraîné une exactitude plus élevée que lorsque l'invite était en anglais. Cet effet était particulièrement visible en haoussa (par exemple, GPT-4o : 43,42 % avec des invites en haoussa contre 39,47 % avec des invites en anglais).

## 4.3 Comparaison avec la performance humaine

Nous avons également comparé les résultats du modèle avec les performances humaines, où des participants d'une communauté NLP indépendante ont répondu aux mêmes questions d'examen. Les résultats sont présentés dans le Tableau 3 ci-dessous :

p06-01.png

Tableau 3: Comparaison de l'exactitude humaine sur les questions d'examen à choix multiples dans trois langues africaines.

L'exactitude humaine était significativement plus élevée que toutes les performances des modèles pour les trois langues africaines, confirmant que même les humains non experts surpassent les modèles d'IA de pointe dans les tâches éducatives structurées en Yoruba, Igbo et Hausa.

Ces résultats fournissent des preuves solides de l’écart de performance entre les modèles d’IA et les capacités linguistiques humaines, en particulier dans les langues africaines à faibles ressources.

## 5 Discussion

Les résultats indiquent plusieurs tendances clés concernant la performance des LLM multimodales dans les langues africaines. Ci-dessous, nous discutons des implications de ces résultats et analysons les causes potentielles ainsi que les domaines à améliorer.

## 5.1 Disparités de performance entre les langues

Nos résultats confirment que les modèles d'IA ont des difficultés significatives avec les langues peu dotées en ressources, en particulier dans le contexte de la VQA de documents pour les examens standardisés. La chute brutale de l'exactitude, passant de 90,33 % en anglais (GPT-4o) à moins de 40 % pour le yoruba, le haoussa et l'igbo, souligne le grave déséquilibre des données dans l'entraînement des modèles. Malgré les avancées dans l'IA multilingue, les langues africaines restent sous-représentées dans les jeux de données d'entraînement, ce qui entraîne une compréhension et des capacités de raisonnement plus faibles lors du traitement des évaluations éducatives structurées. Cela met en évidence le besoin critique de modèles d'IA plus inclusifs capables de gérer les complexités du contenu des examens standardisés dans les langues peu dotées en ressources.

## 5.2 Effet de l'utilisation de prompts dans la langue maternelle vs. en anglais

Une conclusion clé de l'étude est que les modèles obtiennent de meilleurs résultats lorsqu'ils sont sollicités dans la même langue que la question. Cette tendance était particulièrement constante pour le GPT-4o et partiellement observée chez Gemini et Claude. L'amélioration suggère que la sollicitation dans la langue cible aide les modèles à mieux interpréter les nuances syntaxiques et sémantiques, probablement parce que cela réduit la complexité supplémentaire de l'interprétation inter-langues.

Cependant, cette tendance n’était pas uniforme dans toutes les langues et tous les modèles. Par exemple, Gemini a légèrement mieux performé lorsqu'il a été sollicité en anglais pour des questions en yoruba, suggérant que certains modèles peuvent s'appuyer sur l'anglais comme point d'ancrage pour le raisonnement. Cette divergence justifie une enquête plus approfondie sur les processus de traduction interne et de tokenisation des LLM multimodaux.

## 5.3 Écart de performance entre humains et IA

Les participants humains ont largement surpassé tous les modèles, avec une exactitude moyenne de 56,0 % (yoruba), 52,3 % (igbo) et 68 % (haoussa). Cet écart de performance est attendu, mais son ampleur est frappante, surtout si l'on considère que les évaluateurs humains n'étaient pas des linguistes experts, mais des étudiants enthousiastes issus d'une communauté NLP indépendante. La disparité suggère que les modèles d'IA manquent de compréhension linguistique et contextuelle fondamentale nécessaire pour des tâches éducatives structurées dans les langues africaines.

Cela renforce le besoin d’ensembles de données d’entraînement plus diversifiés et représentatifs pour améliorer la compréhension multimodale des langues africaines par l’IA. Elle suggère également le potentiel de stratégies d'ajustement fin ou d'adaptation pour améliorer les performances des modèles dans ces langues.

## 6 Conclusion

Cette étude a évalué la performance de modèles de langage multimodaux de grande taille à l'état de l'art — GPT-4o, Gemini et Claude — sur des tâches éducatives structurées en yoruba, igbo et haoussa. Nos résultats révèlent plusieurs points clés :

Des disparités de performance existent entre les langues, les modèles obtenant des résultats significativement meilleurs en anglais qu'en langues africaines pour le VQA dans des examens standardisés.

L’invite dans les langues natives améliore la précision du modèle, en particulier pour GPT-4o, ce qui suggère un besoin d’optimisation multilingue supplémentaire.

Les modèles d'IA restent en deçà des performances humaines, les participants humains d'une communauté indépendante de TAL atteignant une exactitude bien supérieure à celle de tous les modèles.

Ces résultats mettent en évidence les défis du TAL multimodal pour les langues africaines et soulignent la nécessité d'une plus grande inclusivité linguistique dans les données d'entraînement et la conception des modèles d'IA.

## 7 Travaux futurs

Les recherches futures peuvent s'appuyer sur cette étude en élargissant et en améliorant les jeux de données multimodaux pour les langues africaines, en garantissant des ressources de haute qualité qui aident à combler les écarts de performance. L'ajustement fin de grands modèles de langage (LLM) avec des données spécifiques au domaine pourrait améliorer davantage leurs capacités de compréhension et de raisonnement dans ces langues. De plus, le développement de benchmarks d'évaluation standardisés pour le traitement automatique du langage naturel (NLP) multimodal africain permettrait des comparaisons systématiques des modèles. L'étude de la précision de la reconnaissance optique de caractères (OCR) pour les scripts africains est une autre zone cruciale, car de nombreuses langues ont des systèmes orthographiques uniques qui présentent des défis distincts. Enfin, l'élargissement de la portée au-delà du yoruba, de l'igbo et du haoussa pour inclure une plus grande variété de langues africaines permettrait une compréhension plus complète des défis du NLP sur le continent.

## Références

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. Preprint, arXiv:2406.03368.

Sanchit Ahuja, Divyanshu Aggarwal, Varun Gumma, Ishaan Watts, Ashutosh Sathe, Millicent Ochieng, Rishav Hada, Prachi Jain, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2024. MEGAVERSE: Benchmarking large language models across languages, modalities, models and tasks. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2598–2637, Mexico City, Mexico. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Junnan Li, Dongxu Li, Silvio Savarese, and Steven Hoi. 2023. Blip-2: Bootstrapping language-image pre-training with frozen image encoders and large language models. Preprint, arXiv:2301.12597.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. Preprint, arXiv:2304.08485.

Yujie Lu, Dongfu Jiang, Wenhu Chen, William Yang Wang, Yejin Choi, and Bill Yuchen Lin. 2024. Wildvision: Evaluating vision-language models in the wild with human preferences. Preprint, arXiv:2406.11069.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Karolina Stanczak, and Aishwarya Agrawal. 2024. Benchmarking vision language models for cultural understanding. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5769–5790, Miami, Florida, USA. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Iroro Orife, David I. Adelani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Olamilekan Wahab, and Kola Tubosun. 2020. Improving yorùbá diacritic restoration. Preprint, arXiv:2003.10564.

Zhiliang Peng, Wenhui Wang, Li Dong, Yaru Hao, Shaohan Huang, Shuming Ma, and Furu Wei. 2023. Kosmos-2: Grounding multimodal large language models to the world. Preprint, arXiv:2306.14824.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. Preprint, arXiv:2103.00020.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, Bontu Fufa Balcha, Chenxi Whitehouse, Christian Salamea, Dan John Velasco, David Ifeoluwa Adelani, David Le Meur, Emilio Villa-Cueva, Fajri Koto, Fauzan Farooqui, Frederico Belcavello, Ganzorig Batnasan, Gisela Vallejo, Grainne Caulfield, Guido Ivetta, Haiyue Song, Henok Biadglign Ademtew, Hernán Maina, Holy Lovenia, Israel Abebe Azime, Jan Christian Blaise Cruz, Jay Gala, Jiahui Geng, Jesus-German Ortiz-Barajas, Jinheon Baek, Jocelyn Dunstan, Laura Alonso Alemany, Kumaranage Ravindu Yasas Nagasinghe, Luciana Benotti, Luis Fernando D'Haro, Marcelo Viridiano, Marcos Estecha-Garitagoitia, Maria Camila Buitrago Cabrera, Mario Rodríguez-Cantelar, Mélanie Jouitteau, Mihail Mihaylov, Mohamed Fazli Mohamed Imam, Muhammad Farid Adilazuarda, Munkhjargal Gochoo, Munkh-Erdene Otgonbold, Naome Etori, Olivier Niyomugisha, Paula Mónica Silva, Pranjal Chitale, Raj Dabre, Rendi Chevi, Ruochen Zhang, Ryandito Diandaru, Samuel Cahyawijaya, Santiago Góngora, Soyeong Jeong, Sukannya Purkayastha, Tatsuki Kuribayashi, Teresa Clifford, Thanmay Jayakumar, Tiago Timponi Torrent, Toqeer Ehsan, Vladimir Araujo, Yova Kementchedjhieva, Zara Burzo, Zheng Wei Lim, Zheng Xin Yong, Oana Ignat, Joan Nwatu, Rada Mihalcea, Thamar Solorio, and Alham Fikri Aji. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Preprint, arXiv:2406.05967.

Florian Schneider and Sunayana Sitaram. 2024. M5 – a diverse benchmark to assess the performance of large multimodal models across multilingual and multicultural vision-language tasks. Preprint, arXiv:2407.03791.

Wenxuan Zhang, Sharifah Mahani Aljunied, Chang Gao, Yew Ken Chia, and Lidong Bing. 2023. M3exam: A multilingual, multimodal, multilevel benchmark for examining large language models. Preprint, arXiv:2306.05179.
