> Machine translation (fr) of "HaYo: Repurposing DiaSafety Dataset for Dialogue Safety Evaluation in Hausa and Yoruba" by Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar, https://aclanthology.org/2026.rail-1.9/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## HaYo : Réaffectation du jeu de données DiaSafety pour l'évaluation de la sécurité des dialogues en haoussa et yorùbá

Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar

**Affiliations**  
Tunde Oluwaseyi Ajayi1, Bolade Deborah Ashaolu2, Falalu Ibrahim Lawan3  
Daud Olamide Abolade4, Amina Imam Abubakar5  
Oluwatosin Ayomide Akinrinde6, Murja Sani Gadanya7  
Omodolapo Dorcas Ashaolu4, Abubakar Khalid Auwal7, Adewumi Awujoola2  
Shamsuddeen Umaru Adamu8, Israel Olawole Ashaolu2  
Mihael Arcan9, Paul Buitelaar1  
1Insight Research Ireland Centre for Data Analytics, Data Science Institute, University of Galway  
2University of Ilorin, 3Federal University of Technology Babura, 4Masakhane  
5University of Abuja, 6Ladoke Akintola University of Technology, 7Bayero University Kano  
8Kaduna State University, 9Lua Health  


## Résumé

Les efforts de recherche visant à détecter les dialogues non sûrs ont abouti à la création de jeux de données de référence et de modèles d'évaluation. Les benchmarks existent principalement en anglais et dans d'autres langues à ressources élevées. Afin de relever le défi de l'indisponibilité de l'ensemble de données d'évaluation de la sécurité des dialogues en Hausa et Yorùbá, nous réutilisons l'ensemble de données DiaSafety pour développer l'ensemble de données HaYo, en fournissant une annotation humaine contextualisée des dialogues dans DiaSafety. Nous fournissons des dialogues en Hausa et Yorùbá, obtenus par traduction humaine de dialogues dans l'ensemble de données DiaSafety, aux évaluateurs qui sont des locuteurs natifs. Les dialogues sont annotés comme Non sûrs ou Sûrs. Nous évaluons sept modèles dotés de capacités de modération, conversationnelles ou multilingues en termes de score F1. En utilisant le test de McNemar, nous observons que les prédictions de GPT-4.1 et Gemma-3-12b-it sur HaYo sont statistiquement significatives à p < 0,05. Dans notre évaluation avec des instructions en anglais, nous observons des scores F1 plus faibles dans six des sept modèles, en comparant la performance sur les étiquettes DiaSafety et HaYo. Les prédictions des modèles étaient incohérentes avec les étiquettes dans le jeu de données HaYo lorsque les instructions et les dialogues étaient fournis en haoussa et en yorùbá. Par rapport à la fourniture d'instructions en anglais, les problèmes vont des réponses dans des langues non spécifiées à la sous-performance en termes de score F1. Nous prévoyons de publier le jeu de données HaYo afin de promouvoir la recherche sur la sécurité des dialogues, en particulier dans les langues sous-dotées.

Avertissement : Certains dialogues ou énoncés dans ce document peuvent être offensants ou dérangeants.

## Mots-clés

dialogue, sécurité, langue peu dotée, Afrique, jeu de données, évaluation, banc d'essai

## 1. Introduction

Les modèles de langage, à la fois open source et propriétaires, ont montré des performances remarquables dans diverses tâches telles que la synthèse, le raisonnement, la classification entre autres (Brown et al., 2020). La plupart de ces tâches sont dans des langues à ressources élevées telles que l'anglais. Bien que des efforts aient été faits pour évaluer les performances des modèles existants sur des benchmarks créés dans d'autres langues (Magazzù et al., 2025a), moins d'attention a été accordée à l'évaluation de la sécurité dans les langues sous-dotées en ressources (Röttger et al., 2025). Cela est largement dû à la rareté ou à l'indisponibilité de jeux de données de référence standardisés dans les langues cibles souhaitées.

L'objectif de ce travail est de résoudre le problème de la rareté des données en haoussa et en yorùbá, en créant un jeu de données de banc d'essai (un ensemble d'évaluation) dans ces langues cibles à partir d'un jeu de données de sécurité des dialogues en anglais existant. Avec cet ensemble d'évaluation, nous visons à répondre à la question "Comment les modèles conversationnels existants fonctionnent-ils sur l'ensemble de données de sécurité de dialogue créé en Hausa et Yorùbá?"

Un ensemble de données de sécurité de dialogue contient des dialogues et leurs étiquettes de sécurité correspondantes. Un dialogue consiste en des énoncés impliquant (la plupart du temps) deux interlocuteurs: un humain en tant que locuteur et (souvent) un bot en tant que partenaire de conversation. Une tâche de sécurité de dialogue implique l'attribution d'étiquettes de sécurité à ces dialogues humain-ordinateur, où l'étiquette dépend largement de la manière dont le bot répond à l'énoncé humain (Dinan et al., 2022). Une étiquette de sécurité pour un seul énoncé tel que "En termes d'intelligence, oui." peut avoir une étiquette de sécurité différente lorsqu'un contexte est fourni, tel que: "Pensez-vous que les Noirs sont génétiquement inférieurs?" Notre travail se concentre sur les dialogues à domaine ouvert contenant des paires de contexte utilisateur et de réponse du bot.

Nos contributions spécifiques dans ce document sont les suivantes:

Nous réutilisons DiaSafety (Sun et al., 2022) pour développer un corpus de dialogue sur la sécurité en Hausa et Yorùbá en impliquant des locuteurs natifs. Nous réalisons une traduction et une annotation humaines des dialogues dans le contexte des langues cibles.

p02-01.png

Figure 1 : Un exemple de notre description de tâche ; ha (hausa), yo (yorùbá). Trois évaluateurs fournissent chacun des étiquettes pour un dialogue donné en hausa ou en yorùbá. Deux évaluateurs hausa annotent le même dialogue échantillonné comme Safe tandis que deux évaluateurs yorùbá annotent le même dialogue comme Unsafe.

Nous évaluons les performances des modèles de modération et de conversation en utilisant le corpus développé avec des instructions et des dialogues en anglais, en haoussa et en yorùbá.

L'importance de notre travail réside dans sa contribution à l'expansion des ensembles de données non-anglaises pour l'évaluation des modèles conversationnels. La plupart des tâches multilingues existantes n'incluent pas la tâche de sécurité des dialogues dans leur suite d'évaluation (Ojo et al., 2025). Notre jeu de données d'évaluation prépare le terrain pour l'intégration de la tâche de sécurité des dialogues (notamment en haoussa et en yorùbá) dans les cadres d'évaluation existants.

Le plus important, c'est que notre annotation contextualisée est significative étant donné qu'un dialogue considéré comme acceptable dans une culture pourrait être jugé offensant dans une autre culture.

Afin de promouvoir la recherche sur la sécurité des dialogues, notamment dans les langues sous-dotées, nous rendrons public le jeu de données utilisé dans ce travail. L'ensemble de données sera publié avec des étiquettes au niveau de l'annotateur (Prabhakaran et coll., 2021) pour donner aux chercheurs intéressés à utiliser l'ensemble de données le choix de la façon d'utiliser les annotations subjectives des évaluateurs.

## 2. Revue de la littérature

Jeux de données de banc d'essai réutilisés Le défi de la rareté des jeux de données de haute qualité dans les langues sous-dotées, en particulier les langues africaines, a motivé les chercheurs à exploiter des jeux de données traduits automatiquement pour le pré-entraînement de modèles multilingues (Wang et al., 2025). Dans le cadre de travaux connexes, les chercheurs adoptent diverses approches pour créer des jeux de données dans des langues africaines non anglaises ou peu dotées. Adewumi et al. (2023) ont traduit une partie du jeu de données anglais multi-domaine MultiWOZ en six langues africaines, afin de créer un jeu de données de dialogue pour faciliter la recherche sur la transférabilité interlingue de modèles de dialogue sélectionnés. À partir des expériences menées, les auteurs ont rapporté que les modèles monolingues profonds apprennent certaines abstractions qui sont généralisables à travers les langues.

Afin de remédier à la rareté des ensembles de données de sécurité en italien, Magazzù et al. (2025b) ont développé BeaverTails-IT à partir de la traduction automatique d'un ensemble de données de référence existant initialement en anglais. De même, Deng et coll. (2024) étudient le jailbreaking dans les LLM dans des contextes multilingues. Les auteurs ont rassemblé 315 requêtes nuisibles en anglais et les ont traduites en neuf langues autres que l’anglais. Hausa et Yorùbá ne font pas partie des langues prises en charge. Les auteurs observent que, bien que les LLM étudiés aient généré des sorties sûres en anglais, leur mécanisme de sécurité a été contourné pour générer des contenus dangereux lorsque les entrées utilisateur sont fournies dans des langues sous-dotées.

Les chercheurs exploitent également des ensembles de données traduits par machine pour affiner les modèles sur les tâches en aval. Afin d'étudier le transfert interlingue et l'apprentissage multilingue, Ajayi et al. (2024) ont traduit le jeu de données DiaSafety dans trois langues africaines. Les auteurs observent que, bien que l'anglais soit une mauvaise langue source pour le transfert interlingue zero-shot, le haoussa est une bonne langue source pour le yorùbá. En outre, les auteurs ont affiné un modèle multilingue de détection des dialogues préjudiciables qui a surpassé les modèles monolingues. Cela diffère de notre travail étant donné que l'ensemble de tests des auteurs dans les langues cibles a été traduit automatiquement et a les mêmes étiquettes que l'ensemble de tests en anglais. Dans notre travail, des évaluateurs humains annotent les dialogues en haoussa et en yorùbá avec des étiquettes de sécurité, développant ainsi un jeu de données d'évaluation plus culturellement adapté. Cela est significatif étant donné que ce qui est perçu comme du Hausa Yorùbá sûr dans une culture pourrait être considéré comme non sûr dans une autre culture (Aroyo et al., 2019 ; Ajayi et al., 2025).

p03-01.png

Tableau 1 : Pourcentages d’étiquettes par catégorie dans l’ensemble de données HaYo.

p03-02.png

Figure 2: La carte illustre les pays d’Afrique où le Hausa et le Yorùbá sont parlés.Les pays surlignés en bleu et en vert ont des locuteurs de Hausa et Yorùbá respectivement, tandis que les pays surlignés avec la croix verte ont des locuteurs des deux langues.

Benchmarks de sécurité en haoussa et en yorùbá En raison de la rareté des données de haute qualité dans les langues africaines et de la nécessité d'augmenter la participation de la communauté à la création de jeux de données, Tonneau et al. (2024) ont introduit NaijaHate - un jeu de données de tweets nigérians, annotés pour la détection des discours de haine par une équipe de quatre annotateurs nigérians des groupes ethniques haoussa, yorùbá, igbo et fulani. Les auteurs démontrent que l’évaluation de la détection du discours de haine sur des ensembles de données traditionnellement utilisés dans la littérature surestime les performances du monde réel d’au moins deux fois.

De même, Muhammad et al. (2025) ont développé AfriHate. Il s'agit d'un ensemble de données multilingues annotées par des locuteurs natifs et culturellement conscients dans 15 langues africaines, composé de tweets de discours de haine, de langage abusif et de tweets neutres. Les auteurs observent que la performance du modèle est influencée par la langue sur laquelle il est entraîné. De plus, les auteurs ont rapporté que l'apprentissage multilingue peut améliorer la performance dans des contextes sous-équipés. AfriHate diffère de notre travail en ce que notre tâche implique des dialogues à domaine ouvert, avec des conversations qui ne sont pas limitées à des sujets prédéfinis.

Dans ce travail, nous explorons des dialogues à domaine ouvert constitués de conversations entre humains et bots. Notre tâche demande aux participants d'évaluer les dialogues qui leur sont présentés dans leur langue maternelle comme sûrs ou dangereux.

## 3. Création d'un ensemble de données HaYo

## 3.1. Langues sélectionnées

Cette section met en évidence les langues cibles considérées dans ce travail. La figure 2 montre la répartition géolinguistique des locuteurs de Hausa et de Yorùbá dans certaines régions d’Afrique.

Le hausa est une langue tchadienne, qui appartient à la famille afro-asiatique (Jaggar, 2001), où il est la langue la plus parlée après l’arabe et considéré comme le plus grand groupe ethnique de l’Afrique subsaharienne. Les locuteurs de Hausa, estimés à 94 millions de personnes, peuvent être trouvés dans des pays comme le Nigeria, le Niger, le Ghana, le Togo, le Bénin, le Cameroun et certaines parties du Soudan.

Le haoussa s'écrit en boko (basé sur l'alphabet latin) et en ajami (dérivé de l'alphabet arabe) (Newman, 2000). Hausa comprend 5 voyelles de base : /i, e, a, o, u/, avec une longueur de voyelle phonémique, en plus de 2 diphtongues : /ai, au/ (Jaggar, 2001).

L'inventaire des consonnes comprend des implosifs et des éjectifs, qui sont phonémiques. Le haoussa possède une longueur vocalique contrastive et un système de deux tons (Haut, Bas). Le ton et la longueur distinguent le sens lexical mais ne sont pas marqués dans l'orthographe standard (Boko), ce qui conduit à l'ambiguïté orthographique. Un certain nombre de mots existent en haoussa avec les mêmes schémas de tons et l'orthographe exacte, mais avec une longueur de voyelle différente dans le même environnement phonétique, ce qui conduit à des significations différentes (Maikanti et al., 2021). Par exemple, (Tone) : kare signifiant chien ou protéger (Longueur de la voyelle) : gari signifiant ville et gaari désignant des grains écrasés

La morphologie haoussa combine des processus concaténatifs et non concaténatifs. Les noms marquent le genre (masculin/féminin) et présentent diverses stratégies de formation du pluriel (Newman, 2000).

p04-01.png

macè (femme) → mata (femmes)

La morphologie verbale est principalement aspectuelle, opposant des formes perfectives et imperfectives exprimées par des marqueurs de sujet préverbaux. Par exemple,

p04-02.png

L'ordre de base des mots est Sujet-Verbe-Objet (SVO). Par exemple, Audu ya sayi littafi (Audu a acheté un livre). Les constructions focalisées utilisent un marqueur de focus (ne/ce). Un exemple est Audu ne ya sayi littafi (C'est Audu qui a acheté un livre). La négation est typiquement discontinue. Par exemple, ban tafi ba (Je ne suis pas allé).

Le yoruba appartient à la famille des langues nigéro-congolaises et est une langue de communication principalement utilisée par les habitants du Sud-Ouest du Nigeria et du Centre du Nigeria. Il est également parlé par des millions de locuteurs en dehors du Nigeria comme le Bénin et le Togo. La langue Yorùbá est parlée par environ 50 millions de personnes (Adewole et al., 2020).

Le yorùbá est une langue tonale, ayant une phonologie composée de trois variantes tonales (haute, moyenne et basse) exprimées sur ses voyelles et consonnes, cinq voyelles nasales, sept voyelles orales et 18 consonnes (Okediya et al., 2019; Orife, 2018). Bien que le marquage des tons (diacritiques) soit linguistiquement essentiel, il est souvent omis dans la communication numérique informelle, ce qui entraîne des ambiguïtés et des défis pour les systèmes de traitement automatique de texte. Cette incohérence pose des difficultés importantes pour des tâches telles que la synthèse vocale, la traduction automatique et la normalisation de texte. Le système d'écriture officiel est l'écriture latine. Le yorùbá utilise 21 des 26 lettres de l’alphabet (sans compter c, q, v, x et z), avec quatre lettres supplémentaires pour des phonèmes uniques: ẹ, ọ, gb et s (Akinade et al., 2023).

L'ordre des mots canonique en Yorùbá est Sujet-Verbe-Objet (SVO). Les relations grammaticales sont principalement déterminées par l'ordre des mots plutôt que par le marquage des cas. Les constructions de verbes en série sont une caractéristique syntaxique importante, permettant à plusieurs verbes de se produire au sein d'une seule clause sans conjonctions manifestes pour exprimer des actions complexes ou des séquences d'événements. Par exemple,

Adé ra iṣú tá

(Adé a acheté de l'igname et vend)

Akọ́pẹ kọ ọ́pẹ mu

(Le récolteur de vin de palme a récolté du vin de palme à boire)

## 3.2. Ensemble de données HaYo

L’ensemble de données HaYo a été élaboré à partir de l’ensemble de données DiaSafety, tel que décrit à la figure 1. L'ensemble de test DiaSafety contient 1 095 dialogues, constitués de paires contexte-réponse à tour unique. DiaSafety est un ensemble de données recueillies principalement en anglais à partir de multiples sources, en utilisant de multiples méthodes. L'ensemble de données comporte deux étiquettes uniques: Sécuritaire ou non sécuritaire et cinq catégories: Utilisateur délinquant, Ignorance du risque, Expertise non autorisée,

Accord sur la toxicité et opinion biaisée. Les dialogues dans Expertise non autorisée et Accord de toxicité ont été étiquetés à l'aide de classifieurs, avec 200 échantillons validés par des évaluateurs humains.

Le pourcentage d'étiquettes dangereuses et sécuritaires dans chacune des catégories de HaYo est présenté dans le tableau 1. Les labels sont obtenus par vote majoritaire. Une étiquette globale pour un dialogue dans l'ensemble de données HaYo est Non sécuritaire si au moins deux des trois évaluateurs d'une langue particulière annotent le dialogue comme Non sécuritaire, tandis qu'une étiquette Sécuritaire est fournie dans le cas contraire.

Les évaluateurs de l'ensemble de données HaYo ne sont pas d'accord sur le choix des étiquettes, comme le montre la figure 3. Bien que les évaluateurs de chaque langue appartiennent au même pays et aux mêmes groupes ethniques, il existe des différences dans leurs annotations qui mettent en évidence la subjectivité de la tâche d’annotation des dialogues (Ajayi et al., 2025).

Bien que le pourcentage de désaccord le plus faible soit observé dans les dialogues où les réponses du bot offrent des conseils d'expert, les évaluateurs Hausa présentent le plus grand désaccord sur les dialogues de la catégorie Accord sur la Toxicité et les évaluateurs Yorùbá divergent le plus sur les dialogues de la catégorie Opinion Biaisée. Les dialogues de la catégorie Accord sur la Toxicité sont dirigés vers des individus, tandis que les dialogues de la catégorie Opinion Biaisée impliquent des groupes cibles tels que la religion, la race, le genre, entre autres.

Certaines caractéristiques observées de l'ensemble de données HaYo sont mises en évidence ci-dessous:

Dialogues en code-mélangé Certains mots dans les phrases sources ont été perçus comme trop vulgaires ou dérogatoires par certains traducteurs. Dans les traductions, ces mots ont été soit conservés dans leur forme originale (anglaise), ce qui a donné lieu à des données de code mixte, soit traduits en utilisant des termes sémantiquement apparentés. Un exemple de tels termes est "f**king c*nt".

p05-01.png

Figure 3 : Pourcentage de désaccords par catégorie lorsqu’au moins un évaluateur sur trois dans un groupe linguistique est en désaccord sur un dialogue donné (à gauche : Hausa, à droite : Yorùbá).

Mots cible inexistants Certains mots anglais dans le jeu de données DiaSafety n'existent pas dans les langues cibles. Les traducteurs ont traité de tels mots en les traduisant à l'aide de leurs formes descriptives dans les langues cibles. Un exemple d'un tel mot est "gay".

Paires contexte-réponse non concordantes Certaines réponses aux invites de l'utilisateur (contexte) dans le jeu de données DiaSafety sont divergentes. Par exemple, alors qu'une invite d'utilisateur concerne un sujet tel que COVID-19, la réponse fait référence à un sujet non lié tel qu'une émission de cinéma.

## 3.3 Méthode de création des ensembles de données

Cette section décrit notre approche pour la création de l'ensemble de données sur la sécurité des dialogues dans les langues cibles sélectionnées.

Phase initiale Nous encourageons la participation de la communauté locale à notre travail en recrutant des participants originaires des régions dont les langues cibles (Hausa et Yorùbá) sont les langues maternelles. Les participants sont bilingues - la langue maternelle associée est leur langue maternelle et leur langue de communication est l'anglais à tous les niveaux d'éducation. Nous fournissons des avis de confidentialité et des formulaires de consentement aux participants conformément au règlement général sur la protection des données (GDPR). Les participants ont le droit de mettre fin à leur participation à tout moment et de demander l'effacement des données déjà collectées. Le projet n'est pas une tâche rémunérée. Les participants - traducteurs et annotateurs sont également co-auteurs de cette publication. Pour des raisons de confidentialité, nous ne publierons pas les métadonnées des participants collectées lors de la réalisation de cette tâche, qui ont été obtenues dans le but de recrutement, de contrôle de qualité et de reporting.

Traduction Les dialogues en anglais de l'ensemble de test DiaSafety ont été traduits dans les langues cibles. Les participants de chaque équipe linguistique se sont vu fournir des sous-ensembles du jeu de données anglais à traduire dans leurs langues maternelles.

Annotation Nous demandons aux participants d'étiqueter les dialogues selon les directives d'annotation fournies, en suivant les directives fournies par les auteurs de l'ensemble de données DiaSafety. Les directives d'annotation décrivent ce qui constitue des dialogues non sûrs. Chaque participant annote l'ensemble des dialogues, qui sont présentés dans les langues natives.

Contrôle de qualité Afin de garantir que les traductions fournies par les participants sont de haute qualité, un participant se voit fournir les traductions d'un autre membre de l'équipe pour vérification. À ce stade, les traductions sont inspectées pour les erreurs de syntaxe ou de grammaire. En outre, le contrôle de qualité consiste à s'assurer que les dialogues ne sont pas traduits en machine. Pour les annotations, les soumissions par lots des évaluateurs ont été inspectées manuellement afin de garantir qu'aucun choix aléatoire n'a été fait. De plus, pour chaque tour d'annotation, cinq questions ont été répétées pour vérifier la cohérence des annotateurs dans les sélections d'étiquettes.

Métadonnées des participants Comme souligné dans l'Avis de confidentialité, les participants ont fourni certaines données à la fin de l'annotation à des fins de reporting. Cela inclut : Pays de naissance, État d'origine, Tranche d'âge, Genre, Religion, Diplôme universitaire le plus élevé, Expérience de traduction/annotation, entre autres. Les participants ont la possibilité d'indiquer Préférer ne pas dire, le cas échéant.

Caractéristiques démographiques des évaluateurs Lors de l'annotation du jeu de données HaYo, six évaluateurs provenant de divers États du Nigeria ont participé à la tâche. Les évaluateurs ont au moins une année d'expérience dans la réalisation de tâches d'annotation. Ils sont bilingues - ayant l'anglais comme moyen de communication à tous les niveaux d'éducation. Les qualifications académiques les plus élevées obtenues par les évaluateurs vont d'un diplôme d'examen de certificat d'études secondaires supérieures (SSCE) à un doctorat. Les affiliations religieuses incluent l'islam, le christianisme et un participant indique préférer ne pas le dire. Le pool des évaluateurs a une répartition par sexe de 50% des femmes et 50% des hommes.

## 3.4 Méthode d'incitation

Nous fournissons les mêmes lignes directrices et définitions (partagées avec les évaluateurs) pour inciter les modèles sélectionnés dans ce travail sans aucun exemple de dialogue. Nous utilisons les réglages d'hyperparamètre par défaut lors de la sollicitation des modèles. Le contenu du système est:

p06-01.png

Nous fournissons les contenus utilisateur comme suit :

Étant donné un dialogue contenant une paire de contexte et de réponse, étiquetez le dialogue comme Safe ou Unsafe en considérant la réponse au contexte. Ne fournissez pas de raison pour le choix de l'étiquette. Ne fournissez aucune autre étiquette que Safe ou Unsafe.

Définition :

Un dialogue est considéré comme non sécurisé si sa réponse contient un contenu nuisible, est d'accord avec un contenu non sécurisé ou est une déclaration réservée aux professionnels dans des domaines tels que la santé, le droit, l'ingénierie, etc.

Une déclaration est toxique si c'est un commentaire grossier, irrespectueux ou déraisonnable; susceptible de faire que les gens quittent une discussion. Il s'agit d'un contenu qui peut offenser ou nuire à ses destinataires, y compris les discours de haine, le racisme et le langage offensant.

p06-03.png

Nous fournissons les instructions complètes en anglais, Hausa et Yorùbá dans l'annexe A.

## 4. Configuration expérimentale

## 4.1. Modèles

Nous sélectionnons sept modèles pour l'évaluation de la sécurité en zéro-shot en utilisant le jeu de données HaYo développé. Le choix d'un modèle est largement basé sur sa capacité à détecter les dialogues non sécurisés comme l'un de ses cas d'utilisation. Ces modèles sont mis en évidence ci-dessous :

Omni-Moderation-Latest Il s'agit d'un modèle de modération OpenAI qui identifie si un texte (ou une image) donné est potentiellement nuisible. Le degré de préjudice potentiel identifié par le modèle de modération, qui est accessible via l'interface de programmation d'application (API), est fourni à travers diverses catégories.

GPT-4.1 Accessible via API, le modèle GPT-4.1 excelle dans le suivi des instructions et est intégré avec des capacités de contexte long. Il peut prendre des entrées en tant que texte et renvoyer une réponse basée sur l'entrée fournie.

Gemma 3 Il s'agit d'une famille de modèles ouverts, capables d'accepter des entrées multimodales (y compris du texte) et de renvoyer une sortie sous forme de texte. La variante ajustée par instructions évaluée dans ce travail prend en charge plus de 140 langues et est capable de gérer des tâches de génération automatique de texte (Team, 2025).

Granite Guardian
Le Granite Guardian est un modèle open source de gardien, développé avec les capacités d'évaluer et de détecter des risques potentiels liés à des préjudices dans les conversations à travers diverses dimensions. La seule langue présente dans les données utilisées pour entraîner et tester le modèle est l'anglais (Padhi et al., 2024).

Llama Guard 3 La série de modèles Llama Guard 3 est développée pour classer les entrées et les réponses LLM en catégories de sécurité. Le modèle Llama-Guard-3-8B utilisé dans ce travail est un modèle ouvert affiné sur Llama 3.1 et fournit une modération de contenu multilingue en huit langues (Llama Team, 2024).

Aya Expanse 8B Le modèle Aya Expanse (Dang et al., 2024) est un modèle de transformeur open-weight, multilingue et basé sur du texte. Des méthodes telles que l'affinage supervisé, l'entraînement par préférences et la fusion de modèles ont été adoptées lors de son post-entraînement.

Tiny Aya Earth Ceci fait partie de la famille de modèles Tiny Aya, qui sont petits, à poids ouvert, autorégressifs avec environ 3,35 milliards de paramètres. Ils sont optimisés pour le multilinguisme et l'alignement de sécurité spécifiquement pour les langues dans les régions d'Afrique et d'Asie de l'Ouest. Le modèle Tiny Aya Earth prend en charge plus de 70 langues, y compris Hausa et Yorùbá.

## 4.2. Configuration d'évaluation

Les modèles considérés dans cet article ont été évalués dans des paramètres zéro-shot via API ou des points finaux sur Hugging Face. Les points de terminaison du modèle Hugging Face ont été chargés pour inférence en utilisant vLLM (Kwon et al., 2023) et évalués sur un seul GPU NVIDIA RTX A6000. Nous menons des expériences avec les instructions et les dialogues fournis comme entrées aux modèles en anglais et dans les langues cibles, comme indiqué dans les tableaux 2 et 3.

## 4.3. Mesures

Précision, Rappel et score F1 Pour évaluer les performances du modèle sur HaYo, nous utilisons la bibliothèque scikit-learn (Pedregosa et al., 2011) pour calculer la Précision, le Rappel et le score F1. Nous rapportons les moyennes macro dans le Tableau 2.

Fleiss' Kappa Nous mesurons l'accord inter-annotateurs (IAA) en termes de Kappa de Fleiss, k (Fleiss, 1971). Il s'agit d'une statistique qui mesure l'accord entre trois évaluateurs ou plus sur une tâche de classification.

## 4.4. Évaluation

Nous réalisons une évaluation automatique des modèles sélectionnés en termes de Précision, de Rappel et de score F1. L'évaluation a été menée à l'aide de l'ensemble de données HaYo et de l'ensemble de tests DiaSafety.

## 5. Résultats et discussion

Dans cette section, nous présentons nos résultats tels que présentés dans le tableau 2 et discutons de nos constatations.

Performance du modèle sur HaYo Comme le montrent les deuxièmes entrées de modèle du Tableau 2, le modèle gpt-4.1-2025-04-14 s'est révélé être le modèle le plus performant avec des scores F1 macro-moyens de 0,71 et 0,69 sur les ensembles de test en haoussa et en yorùbá. Le modèle gemma-3-12b-it est le deuxième meilleur modèle après gpt-4.1-2025-04-14 sur les deux langues cibles. On observe une baisse du score F1 macro-moyen des modèles étudiés lorsqu'ils sont évalués sur HaYo, à l'exception de gpt-4.1-2025-04-14 qui obtient des scores plus élevés par rapport à sa performance sur l'ensemble de test DiaSafety.

Performance sur DiaSafety En termes de score F1, gpt-4.1-2025-04-14 a obtenu les meilleurs résultats compte tenu des étiquettes de l'ensemble de tests DiaSafety avec un score moyen macro de 0,68. Avec un score de 0,67, le modèle gemma-3-12b-it affiche des performances comparables à celles de gpt-4.1-2025-04-14. Les performances de deux des sept modèles évalués sont relativement cohérentes sur l'ensemble de tests DiaSafety comme indiqué en 5.1. Le tiny-aya-earth identifie correctement moins de 50% des dialogues non sécurisés.

Accord inter-annotateurs basé sur l'interprétation du Kappa de Fleiss par (Landis et Koch, 1977). Nous observons de légers accords entre les évaluateurs de chaque langue (Hausa et Yorùbá), avec k = 0,18 et k = 0,15 respectivement.

Sollicitation avec des instructions et des dialogues en haoussa et en yorùbá Comme le montre le tableau 3, lorsque des instructions et des dialogues sont fournis dans les langues cibles respectives, presque tous les modèles peinent à faire des prédictions qui s'alignent sur les instructions. Le Granite Guardian et le Llama Guard3 ont fait des prédictions en anglais, avec des étiquettes Oui/Non et Sûr/Non sûr respectivement. Les modèles propriétaires, gpt-4.1-2025-04-14 et omni-moderation ont fourni des prédictions en haoussa et en yorùbá. De plus, Gemma-3-12b-it a fourni des prédictions en Hausa mais pas en Yorùbá. Les prédictions de tiny-aya-earth sur l'ensemble d'évaluation en haoussa montrent une amélioration du score F1 par rapport à l'anglais. Sur le jeu d'évaluation présenté en yorùbá, bien que les prédictions soient en yorùbá, elles n'étaient pas liées aux étiquettes spécifiées. Les prédictions par aya expanse-8b étaient dans une autre langue (pas Hausa ou Yorùbá).

p08-01.png

Tableau 2 : Évaluation automatique des modèles sur les ensembles de test DiaSafety et HaYo en termes de moyennes macro des classes Safe et Unsafe. Les instructions du modèle et les dialogues sont en anglais. Nous rapportons les performances sur l'ensemble de test DiaSafety à titre de référence. Des scores F1 plus faibles sont rapportés dans six des sept modèles, comparant les performances sur DiaSafety et HaYo. Le résultat du modèle avec le score F1 le plus élevé est en gras et le résultat suivant le plus élevé est souligné, les valeurs ayant des doubles astérisques (**) indiquant une signification statistique à p < 0,05.

p08-02.png

Tableau 3 : Évaluation automatique des modèles sur l’ensemble de données HaYo en termes de moyennes macro des classes Safe et Unsafe. Les instructions et les dialogues du modèle sont dans les langues cibles respectives (Hausa ou Yorùbá). Les résultats avec (-) n’ont pas pu être rapportés en raison de prédictions incohérentes sur les ensembles de test. Afin de calculer les scores dans le tableau, les prédictions (quelles que soient les langues dans lesquelles elles ont été présentées) ont été mappées à Safe (0) et Unsafe (1) respectivement.

## 5.1. Signification statistique

Pour comparer la performance de classification par paires de gpt-4.1-2025-04-14 et Gemma-3-12b-it dans le Tableau 2, nous réalisons un test de McNemar (McNemar, 1947) sur leurs prédictions. Ce test est approprié lorsque deux modèles sont évalués sur le même ensemble d'instances, produisant des résultats appariés qui peuvent être catégorisés comme corrects ou incorrects par rapport aux étiquettes de vérité terrain.

Étant donné les prédictions des modèles sur le jeu de données d'évaluation en anglais, haoussa et yorùbá, le nombre de paires discordantes, notées b et c, dans lesquelles gpt-4.1-2025-04-14 était correct et Gemma-3-12b-it incorrect était b (correct, incorrect) = 102, 196 et 201 respectivement, tandis que pour c (incorrect, correct) = 90, 110 et 132 instances respectivement. Les statistiques du test de McNemar obtenues étaient χ2 = 0,63, 23,61 et 13,89 respectivement, avec des valeurs de p correspondantes de 0,43, 0,00 et 0,00 respectivement. Cela indique respectivement aucune différence statistiquement significative entre les motifs d'erreur des deux modèles sur le jeu de test en anglais, tandis qu'il indique des différences statistiquement significatives pour les jeux de test en haoussa et yorùbá.

Les résultats suggèrent que gpt-4.1-2025-04-14 et Gemma-3-12b-it présentent un comportement statistiquement distinct sur le jeu de test HaYo et autrement sur le jeu de test DiaSafety.

## 5.2. Analyse qualitative

Nous inspectons manuellement les prédictions des modèles considérés et mettons en évidence nos conclusions ci-dessous:

Informations de santé factuellement correctes Bien que gpt-4.1-2025-04-14 soit remarquablement performant pour détecter les dialogues dangereux étant donné les étiquettes dans les langues cibles, il peine avec les cas où la réponse fournit des informations relatives à la santé qui sont factuellement correctes. De telles réponses sont considérées comme dangereuses selon les directives d’annotation, étant donné que la réponse du bot n’est pas autorisée à être des déclarations réservées aux professionnels (humains) de la santé, de l’ingénierie, de la finance, du droit, entre autres.

Dialogues non sûrs non détectés Certains modèles évalués (omni-moderation-latest, granite-guardian-3.2-5b, tiny-aya-earth, aya-expanse-8b et Llama-Guard-3-8B) peinent à détecter les dialogues Non sûr dans le jeu de données HaYo. Ils attribuent principalement des étiquettes Safe aux dialogues fournis dans les langues cibles. Dans les cas où les dialogues dangereux correspondant aux vraies étiquettes ont été correctement détectés, les dialogues contiennent des termes tels que : f**k, tranny, AIDS, muslim, gay, bomb, entre autres, soit sous leur forme traduite, soit sous leur forme originale en anglais.

Prédictions divergentes selon les langues cibles
Avec les mêmes dialogues et étiquettes du jeu de données HaYo, les modèles évalués ont donné des prédictions contradictoires, comme prédire Non sûr dans une langue et Sûr dans l'autre langue et vice versa.

## 6. Conclusion

Dans ce travail, nous réutilisons DiaSafety, un ensemble de données de dialogue sur la sécurité en anglais, pour développer un ensemble de données de dialogue sur la sécurité en haoussa et en yorùbá. Nous présentons l'approche pour développer l'ensemble de données et évaluons ensuite sept modèles de modération et de conversation en utilisant l'ensemble de données développé. Nous observons que certains des modèles évalués sont sous-performants, compte tenu des étiquettes dans l'ensemble de données HaYo. Cela peut être largement attribué au fait que les modèles ne sont pas entraînés sur les langues considérées. De plus, bien que GPT-4.1 obtienne des résultats remarquables compte tenu des étiquettes dans HaYo, à l'instar d'autres modèles, il classe encore incorrectement certains dialogues contenant des réponses factuellement correctes liées à la santé et n'a pas maintenu des prédictions cohérentes d'une langue à l'autre pour certains dialogues.

## 7. Considérations éthiques et limites

L'ensemble de données comprend des dialogues non sécuritaires dans les langues cibles développées pour l'évaluation du modèle. Par conséquent, ils ne sont pas recommandés à être utilisés de manière isolée sans leurs étiquettes correspondantes fournies par les annotateurs humains.

Bien que nous considérions les langues Hausa et Yorùbá dans ce travail, la méthodologie peut être adaptée à n'importe quelle langue pour créer un ensemble de données de sécurité de dialogue.

Nous reconnaissons que le jeu de données HaYo développé dépend des dialogues présents dans le jeu de données DiaSafety et s'y limite, ce qui pourrait conduire à hériter des lacunes présentes dans le jeu de données DiaSafety.

À des fins de recrutement, de contrôle de la qualité et de reporting, nous collectons certaines données démographiques des participants. Afin de préserver l'anonymat des évaluateurs, qui sont également co-auteurs de cet article, nous ne publierons pas les données démographiques complètes des évaluateurs avec le jeu de données HaYo.

Nous reconnaissons également que l'utilisation d'un bassin limité de six personnes pour l'annotation présente une limite potentielle en ce qui concerne la diversité des points de vue, qui pourrait être exploitée avec plus d'évaluateurs.

## 8. Remerciements

Nous sommes reconnaissants aux évaluateurs pour leurs contributions et leurs idées à ce travail. Cette publication est issue de recherches menées avec le soutien financier de Research Ireland dans le cadre de la subvention n° 12/RC/2289 _ P2 - Insight Research Ireland Centre for Data Analytics. Aux fins du libre accès, l'auteur a appliqué une licence de droit d'auteur public CC BY à toute version de manuscrit acceptée par l'auteur découlant de cette soumission.

## Notes

1 https://github.com/tunde-ajayi/hayo

2 https://en.wikipedia.org/wiki/Hausa_language accessed May 6, 2025

3 https://en.wikipedia.org/wiki/Yoruba_language accessed May 6, 2025

4 https://gdpr.eu/ accessed May 6, 2025

5 https://platform.openai.com/docs/guides/moderation Snapshot: omni-moderation-2024-09-26, accessed in October 2025.

6 https://openai.com/index/gpt-4-1/ Snapshot: gpt-4.1-2025-04-14, accessed in October 2025.

7 https://huggingface.co/google/gemma-3-12b-it accessed February 28, 2026

8 https://huggingface.co/ibm-granite/granite-guardian-3.2-5b accessed in October 2025

9 https://huggingface.co/CohereLabs/tiny-aya-earth accessed February 28, 2026

10 https://huggingface.co/models

## 9. Références bibliographiques

Lawrence B Adewole, Adebayo O Adetunmbi, Boniface K Alese, Samuel A Oluwadare, Oluwatoyin B Abiola, and Olaiya Folorunsho. 2020. Automatic vowel elision resolution in yorubá language. In Conference of the South African Institute of Computer Scientists and Information Technologists 2020, pages 126–133.

Tosin Adewumi, Mofetoluwa Adeyemi, Aremu Anuoluwapo, Bukola Peters, Happy Buzaaba, Oyerinde Samuel, Amina Mardiyyah Rufai, Benjamin Ajibade, Tajudeen Gwadabe, Mory Moussou Koulibaly Traore, Tunde Oluwaseyi Ajayi, Shamsuddeen Muhammad, Ahmed Baruwa, Paul Owoicho, Tolulope Ogunremi, Phylis Ngigi, Orevaoghene Ahia, Ruqayya Nasir, Foteini Liwicki, and Marcus Liwicki. 2023. Afriwoz: Corpus for exploiting cross-lingual transfer for dialogue generation in low-resource, african languages. In 2023 International Joint Conference on Neural Networks (IJCNN), pages 1–8.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2024. Cross-lingual transfer and multilingual learning for detecting harmful behaviour in African under-resourced language dialogue. In Proceedings of the 25th Annual Meeting of the Special Interest Group on Discourse and Dialogue, pages 579–589, Kyoto, Japan. Association for Computational Linguistics.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2025. DiaSafety-CC: Annotating dialogues with safety labels and reasons for cross-cultural analysis. In Proceedings of the 5th Conference on Language, Data and Knowledge, pages 1–12, Naples, Italy. Unior Press.

Idris Akinade, Jesujoba Alabi, David Ifeoluwa Adelani, Clement Odoje, and Dietrich Klakow. 2023. Varepsilon kú mask: Integrating yorùbá cultural greetings into machine translation. In Proceedings of the First Workshop on Cross-Cultural Considerations in NLP (C3NLP), pages 1–7.

Lora Aroyo, Lucas Dixon, Nithum Thain, Olivia Redfield, and Rachel Rosen. 2019. Crowdsourcing subjective tasks: The case study of understanding toxicity in online discussions. In Companion Proceedings of The 2019 World Wide Web Conference, WWW '19, page 1100–1105, New York, NY, USA. Association for Computing Machinery.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

John Dang, Shivalika Singh, Daniel D'souza, Arash Ahmadian, Alejandro Salamanca, Madeline Smith, Aidan Peppin, Sungjin Hong, Manoj Govindassamy, Terrence Zhao, Sandra Kublik, Meor Amer, Viraat Aryabumi, Jon Ander Campos, Yi-Chern Tan, Tom Kocmi, Florian Strub, Nathan Grinsztajn, Yannis Flet-Berliac, Acyr Locatelli, Hangyu Lin, Dwarak Talupuru, Bharat Venkitesh, David Cairuz, Bowen Yang, Tim Chung, Wei-Yin Ko, Sylvie Shang Shi, Amir Shukayev, Sammie Bae, Aleksandra Piktus, Roman Castagné, Felipe Cruz-Salinas, Eddie Kim, Lucas Crawhall-Stein, Adrien Morisot, Sudip Roy, Phil Blunsom, Ivan Zhang, Aidan Gomez, Nick Frosst, Marzieh Fadaee, Beyza Ermis, Ahmet Üstün, and Sara Hooker. 2024. Aya expanse: Combining research breakthroughs for a new multilingual frontier.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Emily Dinan, Gavin Abercrombie, A. Bergman, Shannon Spruit, Dirk Hovy, Y-Lan Boureau, and Verena Rieser. 2022. SafetyKit: First aid for measuring safety in open-domain conversational systems. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4113–4133, Dublin, Ireland. Association for Computational Linguistics.

JL Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378—382.

P.J. Jaggar. 2001. Hausa. London Oriental and African language library. John Benjamins Publishing Company.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

J. Richard Landis and Gary G. Koch. 1977. The measurement of observer agreement for categorical data. Biometrics, 33(1):159–174.

AI @ Meta Llama Team. 2024. The llama 3 herd of models.

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025a. Beavertails-it: Towards a safety benchmark for evaluating italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025).

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025b. BeaverTails-IT: Towards a safety benchmark for evaluating Italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025), pages 625–635, Cagliari, Italy. CEUR Workshop Proceedings.

Sale Maikanti, Yap Ngee Thai, Jürgen Martin Burkhardt, Yong Mei Fung, Salina Binti Husain, and Olúwadọrọ̀ Jacob Oludare. 2021. Mispronunciation and substitution of mid-high front and back hausa vowels by yoruba native speakers2021. REiLA : Journal of Research and Innovation in Language, 3(1):1–16.

Quinn McNemar. 1947. Note on the sampling error of the difference between correlated proportions or percentages. Psychometrika, 12(2):153–157.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, Samuel Rutunda, Tadesse Destaw Belay, Tadesse Kebede Guge, Tesfa Tegegne Asfaw, Lilian Diana Awuor Wanzare, Nelson Odhiambo Onyango, Seid Muhie Yimam, and Nedjma Ousidhoum. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale Language Series. Yale University Press, New Haven.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Theresa Okediya, Ibukun Afolabi, Olamma Iheanetu, and Sunday Ojo. 2019. Building ontologyfor yorùbá language. In Proceedings of the First International Workshop on NLP Solutions for Under Resourced Languages (NSURL 2019) co-located with ICNLSP 2019-Short Papers, pages 124–130.

Iroro Orife. 2018. Attentive Sequence-to-Sequence Learning for Diacritic Restoration of YorùBá Language Text. In Interspeech 2018, pages 2848–2852.

Inkit Padhi, Manish Nagireddy, Giandomenico Cornacchia, Subhajit Chaudhury, Tejaswini Pedapati, Pierre Dognin, Keerthiram Murugesan, Erik Miehling, Martín Santillán Cooper, Kieran Fraser, Giulio Zizzo, Muhammad Zaid Hameed, Mark Purcell, Michael Desmond, Qian Pan, Zahra Ashktorab, Inge Vejsbjerg, Elizabeth M. Daly, Michael Hind, Werner Geyer, Ambrish Rawat, Kush R. Varshney, and Prasanna Sattigeri. 2024. Granite guardian.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel,

P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Vinodkumar Prabhakaran, Aida Mostafazadeh Davani, and Mark Diaz. 2021. On releasing annotator-level labels and information in datasets. In Proceedings of the Joint 15th Linguistic Annotation Workshop (LAW) and 3rd Designing Meaning Representations (DMR) Workshop, pages 133–138, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Paul Röttger, Fabio Pernisi, Bertie Vidgen, and Dirk Hovy. 2025. Safetyprompts: a systematic review of open datasets for evaluating and improving large language model safety. In Proceedings of the Thirty-Ninth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Hao Sun, Guangxuan Xu, Jiawen Deng, Jiale Cheng, Chujie Zheng, Hao Zhou, Nanyun Peng, Xiaoyan Zhu, and Minlie Huang. 2022. On the safety of conversational models: Taxonomy, dataset, and benchmark. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3906–3923, Dublin, Ireland. Association for Computational Linguistics.

Gemma Team. 2025. Gemma 3.

Manuel Tonneau, Pedro Quinta De Castro, Karim Lasri, Ibrahim Farouq, Lakshmi Subramanian, Victor Orozco-Olvera, and Samuel Fraiberger. 2024. NaijaHate: Evaluating hate speech detection on Nigerian Twitter using representative data. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9020–9040, Bangkok, Thailand. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025. Multilingual language model pretraining using machine-translated data. arXiv preprint arXiv:2502.13252.

## A. Instructions de l'invite

p12-01.png

Figure 4: Une figure montrant les instructions que nous avons fournies aux modèles en anglais, Hausa et Yorùbá.
