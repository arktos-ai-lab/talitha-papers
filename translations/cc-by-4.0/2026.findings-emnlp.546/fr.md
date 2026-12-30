> Machine translation (fr) of "AFRILANGTUTOR: Advancing Language Tutoring and Culture Education in Low-Resource Languages with Large Language Models" by Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra, https://aclanthology.org/2026.findings-emnlp.546/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AFRILANGTUTOR: Faire progresser le tutorat linguistique et l'éducation culturelle dans les langues à faibles ressources avec des modèles linguistiques de grande taille

Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra

**Affiliations**  
Tadesse Destaw Belay1, Shahriar Kabir Nahin2, Israel Abebe Azime3, Ocean Monjur2  
Marek Rei4, Chris Biemann5, Shamsuddeen Hassan Muhammad4,  
Seid Muhie Yimam5, Anshuman Chhabra2  
1Instituto Politécnico Nacional, Mexico, 2University of South Florida, FL, USA, 3Saarland University, Germany,  
4Imperial College London, UK, 5University of Hamburg, Germany

## Résumé

Comment peut-on développer des systèmes d'apprentissage des langues pour des langues qui manquent de ressources d'entraînement suffisantes ? Ce défi est de plus en plus rencontré par les développeurs à travers le continent africain qui visent à construire des systèmes d'IA capables de comprendre et de répondre dans les langues locales. Pour combler cette lacune, nous introduisons AFRILANGDICT, une collection de 194,7K entrées de dictionnaire langue africaine-anglais conçue comme ressource de départ pour générer des supports d'apprentissage des langues, nous permettant de construire automatiquement des interactions question-réponse étudiant-tuteur à grande échelle, diversifiées et vérifiables, adaptées à l'entraînement de tuteurs de langues assistés par l'IA. En utilisant AFRILANGDICT, nous construisons AFRILANGEDU, un jeu de données de 78,9K exemples d'entraînement multi-tours pour l'Ajustement Fin Supervisé (SFT) et l'Optimisation des Préférences Directes (DPO). En utilisant AFRILANGEDU, nous entraînons des modèles de tutorat de langues collectivement appelés AFRILANGTUTOR. Nous peaufinons deux LLM multilingues: Llama-3-8B-IT et Gemma-3-12B-IT sur AFRILANGEDU dans 10 langues africaines et évaluons leurs performances. Nos résultats montrent que les modèles entraînés sur AFRILANGEDU surpassent constamment leurs homologues de base, et que la combinaison de SFT et de DPO donne des améliorations substantielles, avec des gains allant de 1,8 % à 15,5 % dans les évaluations de type LLM-comme-juge sur quatre critères. Pour faciliter la poursuite des recherches sur les langues à faibles ressources, toutes les ressources sont disponibles à l'adresse https://huggingface.co/afrilang-edu.

## 1 Introduction

Les grands modèles de langage (LLMs) ont démontré des progrès significatifs dans les tâches de traitement automatique des langues (TAL) en aval, permettant une compréhension du langage de type humain et la génération de données dans divers domaines, tels que l'éducation (Chu et al., 2025), les applications médicales (Maity et Saikia, 2025), et d'autres (Li et al., 2025). Cependant, leur performance est fortement limitée par le volume des données linguistiques spécifiques sur lesquelles ils sont pré-entraînés (Muennighoff et al., 2025). Pour les langues peu dotées (LRL), une couverture d'entraînement limitée entraîne une faible connaissance lexicale et des interprétations linguistiques peu fiables lorsque les modèles sont invités à générer ou expliquer des mots dans ces langues locales (Pucinskaite et Mitkov, 2025). D’autre part, pour les langues riches en ressources (p. ex., l’anglais), en raison des grands volumes de données de pré-entraînement, les LLM démontrent une forte compréhension linguistique et peuvent servir efficacement de tuteurs linguistiques dans ces langues (Ye et coll., 2025). Cependant, leurs performances en tant que tuteurs dans les LRL restent largement inexplorées.

p01-01.png

Figure 1 : Nombre de documents pour 10 langues africaines peu dotées en ressources (LRL) dans deux corpus de pré-entraînement largement utilisés : MADLAD-400 (à gauche) et FineWeb2 (à droite), comparé aux langues abondamment dotées : anglais (1,8 Md) et russe (699 M).

La figure 1 compare le nombre de documents pour 10 LRL africaines avec des langues de référence riches en ressources dans deux corpus de pré-entraînement largement utilisés: MADLAD-400 (Kudugunta et al., 2023) et FineWeb2 (Penedo et al., 2025). Les LRL africaines contiennent bien moins de documents que les langues bien dotées telles que l'anglais (1,8 milliard dans MADLAD-400) et le russe (699 millions dans FineWeb2), et dans certains cas représentent moins de 0,01 % de la référence anglaise. Ce grave déséquilibre met en évidence une limitation fondamentale des corpus multilingues de pré-entraînement et souligne la difficulté d'entraîner des modèles qui généralisent efficacement aux LRL africaines.

La génération de données synthétiques est souvent proposée comme solution à la rareté des données dans de nombreuses langues (de Gibert et al., 2025 ; Anikina et al., 2025). Cependant, la qualité du contenu généré peut être fortement dépendante du contexte (invite) ou des données d'amorçage utilisées lors de la génération (Yong et al., 2024). Les ressources d'amorçage structurées peuvent agir comme des ancres stables qui guident la génération et améliorent l'utilité des exemples synthétiques. Parmi les ressources linguistiques, les dictionnaires et les lexiques bilingues sont à la fois fondamentaux et relativement accessibles, même pour les langues extrêmement peu dotées, ce qui les rend particulièrement adaptés comme amorces pour la génération de données (Alam et al., 2024). En utilisant les entrées de dictionnaire comme base pour la génération de données synthétiques par les LLM, il devient possible de passer de mots individuels à des expressions, des phrases et des structures linguistiques plus complexes de manière contrôlée et fiable (Long et coll., 2024).

Dans ce travail, nous préparons de nouveaux dictionnaires parallèles bilingues (LRLs–anglais) pour 10 langues africaines appelés AFRILANGDICT. Nous utilisons ensuite ces dictionnaires pour générer du matériel de tutorat linguistique pédagogiquement utile appelé AFRILANGEDU, en utilisant divers modèles de questions-réponses. Cette génération axée sur les mots et consciente du contexte réduit les hallucinations et produit un contenu de tutorat de langues plus précis et culturellement ancré.

Notre travail vise donc à répondre aux questions de recherche (QR) suivantes: (1) Dans quelle mesure les LLM de pointe peuvent-ils fonctionner efficacement comme tuteurs pour les langues à faibles ressources (LRL)? (2) Peut-on exploiter les ressources d'amorçage basées sur les dictionnaires pour générer des dialogues de tutorat multi-tours et pédagogiquement significatifs à travers des langues typologiquement diverses ? (3) Dans quelle mesure les LLM de tutorat multilingue axés sur le dictionnaire peuvent-ils soutenir efficacement l’apprentissage linguistique évolutif pour les LRL? (4) Quelle est l'efficacité des techniques d'alignement, telles que le réglage fin supervisé (SFT) (Ouyang et al., 2022), l'optimisation directe des préférences (DPO) (Rafailov et al., 2023), et leur combinaison (SFT + DPO), dans la spécialisation des LLM pour le tutorat linguistique multilingue? En résumé, nos principales contributions sont les suivantes :

Nous introduisons : (1) AFRILANGDICT, constituant un nouveau dictionnaire d'entrées (194K) pour 10 langues africaines ; (2) AFRILANGEDU, comprenant un nouveau jeu de données synthétique (78,9K données multi-tours et DPO) qui est généré par les LLMs de l'état de l'art en utilisant AFRILANGDICT comme données de départ ; et (3) AFRILANGTUTOR, des LLMs de tutorat de langues open source entraînés et localisés en utilisant AFRILANGEDU.

Nous évaluons les LLMs existants pour leur efficacité en tant que tuteurs de langues, évaluons les techniques d'alignement (par exemple, SFT, DPO et SFT + DPO) selon plusieurs métriques d'évaluation (par exemple, les métriques automatiques, le LLM en tant que juge et l'évaluation humaine), et identifions des opportunités significatives pour améliorer l'enseignement des langues africaines.

## 2 Travaux connexes

## 2.1 Grands modèles de langage pour l'éducation

Ces dernières années, les LLM ont été de plus en plus appliqués dans de nombreux domaines, notamment la recommandation, le gouvernement, l'éducation, les affaires juridiques et la finance (Xu et al., 2024). Le LLM a fait progresser l'éducation sous de nombreux aspects, notamment le soutien à l'apprentissage personnalisé (Liu et al., 2025), les capacités interdisciplinaires (Liu et Zhong, 2025), la résolution de problèmes et le tutorat en temps réel (Dinucu-Jianu et al., 2025), et une couverture plus large des connaissances éducatives (Ahmad et al., 2023). Bien que les LLM aient montré un fort potentiel pour améliorer l'enseignement, changer les modèles éducatifs et soutenir les enseignants, ils font encore face à des défis majeurs, notamment dans les contextes de LRL. Ceux-ci incluent des performances plus faibles et des taux d'erreur plus élevés dans les LRL par rapport aux langues bien dotées (Maslej et al., 2025), un désalignement culturel dû à des données d'entraînement centrées sur l'Occident (Tao et al., 2024), et l'élargissement de la fracture numérique causé par des infrastructures et un accès informatique limités dans le Sud global (Mokoena et Seeletse, 2025).

## 2.2 Le tutorat linguistique à l’ère des LLM

Approches centrées sur les dictionnaires Les dictionnaires de langues sont une ressource fondamentale pour la construction de modèles de langage et la compréhension multilingue (Sakajo et al., 2025a). Les dictionnaires bilingues soutiennent une large gamme de tâches, y compris l'amélioration de la qualité de traduction des mots rares (Goyal et Dan, 2025), les méthodes d'alignement (Gaschi et al., 2023), et le transfert interlingue (Sakajo et al., 2025b). De plus, Zhang et al. (2024) démontrent que les LLMs peuvent être efficacement adaptés aux mots non vus dans les LRL grâce à l'apprentissage en contexte utilisant un dictionnaire parallèle pour la traduction automatique.

Au-delà de la traduction directe, les dictionnaires ont été intégrés dans des systèmes LLM plus sophistiqués pour guider et contraindre le comportement du modèle. De récents cadres augmentés de dictionnaires affinent les requêtes LLM avant leur exécution en injectant des a priori lexicaux et sémantiques issus de lexiques bilingues. Ces a priori soutiennent plusieurs fonctions, y compris la gestion des mots rares et inédits lors de l'invite (Lu et al., 2024 ; Yin et al., 2024), la curation de données de traduction automatique de meilleure qualité (Yin et al., 2024), et la mise en œuvre de stratégies d'invite sensibles aux dictionnaires qui améliorent l'alignement entre l'intention de l'utilisateur et les sorties du modèle (Cao et al., 2023). Goyal et Dan (2025) introduisent le benchmark de l’Olympiade internationale de linguistique (OIL) en construisant des dictionnaires parallèles et en formulant des problèmes de traduction dans lesquels des mots ou des phrases aléatoires de chaque côté sont présentés comme des puzzles linguistiques autonomes pour évaluer les capacités de raisonnement des LLM.

p03-01.png

Tableau 1 : Aperçu des 10 langues africaines dans AFRILANGDICT et AFRILANGEDU, y compris l'écriture, la région, la taille du dictionnaire et le nombre d'instances SFT, DPO et test multi-tours générées par langue.

Dans l'ensemble, les approches basées sur les dictionnaires offrent plusieurs avantages pour les applications LLM, en particulier dans les contextes à faibles ressources. Elles aident à réduire les hallucinations en ancrant les sorties du modèle dans des connaissances lexicales vérifiées, filtrent les requêtes irrecevables ou bruyantes, et permettent une amélioration continue grâce aux retours des utilisateurs et à l'historique des requêtes (Gao et al., 2024). Ces propriétés font des dictionnaires un outil puissant et pratique pour étendre les LLM aux LRL et soutenir l'utilisation culturellement fondée de la langue.

## LLMs pour l'évaluation de la maîtrise des langues.

Des travaux récents ont démontré le rôle croissant des LLM dans l'évaluation et le soutien de l'apprentissage des langues. Xu et al. (2025) présentent le banc d'essai Chinese Language Teaching Evaluation (CLTE), qui évalue la compétence linguistique, la connaissance culturelle et la qualité de l'enseignement dans l'éducation à la langue chinoise. De même, Imperial et al. (2025) proposent le banc d'essai multilingue UNIVERSALCEFR, qui fournit des annotations de niveau du Cadre européen commun de référence pour les langues (CECR) de A1 à C2 pour une classification standardisée de la maîtrise.

Au-delà de l’étiquetage des compétences, plusieurs benchmarks se concentrent sur les LLM en tant que tuteurs de langues actifs. Srinivasa et al. (2025) présentent TUTORBENCH, un cadre d'évaluation complet qui mesure les capacités de tutorat de base des LLM, notamment en générant des explications adaptatives basées sur les incompréhensions des étudiants, en fournissant des commentaires exploitables sur les productions des apprenants et en promouvant l'apprentissage actif grâce à la génération d'indices efficaces. De plus, des analyses à grande échelle d’agents conversationnels pour l’apprentissage des langues montrent que les chatbots peuvent avoir un impact positif sur l’acquisition d’une langue seconde (Lyu et al., 2025). Certains documents de position et études empiriques affirment en outre que les LLM peuvent servir de tuteurs efficaces dans l’enseignement de l’anglais en complétant les instructeurs humains et en atténuant les limites des salles de classe traditionnelles (Ye et al., 2025; Karataş et al., 2024).

Malgré ces avancées, le potentiel des LLM en tant que tuteurs de langues reste largement inexploré dans des contextes pédagogiquement difficiles et morphologiquement complexes, en particulier pour les langues africaines à faibles ressources apprises comme langues secondes. Notre travail comble cette lacune en faisant progresser les systèmes d'éducation linguistique multilingue assistée par l'IA qui visent à approcher l'efficacité des instructeurs humains tout en soutenant les apprenants de LRL culturellement et linguistiquement divers.

## 3 Ensemble de données et détails de construction

## 3.1 AFRILANGDICT : Collection de dictionnaires

Parmi les 7 000 langues du monde, 95 % manquent de données suffisantes (>100 000 phrases) pour entraîner des LLMs (Bapna et al., 2022). Cependant, la plupart des langues ont un livre de grammaire (60 %) ou un dictionnaire (75 %) (Nordhoff et Hammarström, 2011), y compris de nombreuses langues peu dotées menacées. Les dictionnaires sont relativement faciles à obtenir, même pour les LRL, ce qui en fait des candidats attrayants pour de nombreuses tâches de TAL en aval. Par conséquent, nous commençons par collecter un dictionnaire de langue africaine (AFRILANGDICT) et utilisons ces ressources linguistiques pour permettre aux LLM de générer des ressources éducatives et d'aider au tutorat LRL.

p04-01.png

Figure 2 : Aperçu du pipeline AFRILANGTUTOR. Les sources de dictionnaires sont collectées et traitées via OCR et vérification humaine pour construire AFRILANGDICT à travers 10 langues. Ces entrées servent de données de départ pour la génération synthétique de AFRILANGEDU, qui comprend des dialogues de tutorat multi-tours et des paires de préférences DPO. Enfin, Llama-3-8B et Gemma-3-12B sont affinés en utilisant SFT, DPO et SFT+DPO pour produire les modèles AFRILANGTUTOR.

Sources du dictionnaire. Pour créer AFRILANGDICT, nous nous appuyons sur plusieurs sources de dictionnaires bilingues. Ceux-ci incluent des dictionnaires PDF scannés, que nous convertissons en un format standardisé lisible par machine à l'aide d'outils OCR tels que l'API Google Cloud Vision et PyPDF2, ainsi que des plateformes de dictionnaires en ligne à partir desquelles nous collectons des entrées bilingues, spécifiquement Abyssinica pour l'amharique et IgboGuide pour l'igbo. Toutes les entrées extraites sont normalisées dans un format JSON unifié et ensuite vérifiées par des locuteurs natifs pour garantir l'exactitude.

Sélection des langues. Nous ciblons 10 langues africaines en fonction de la disponibilité des ressources de dictionnaire. Ces langues comprennent diverses écritures (latine, arabe, ge'ez (éthiopien)) et familles de langues (afro-asiatiques: amharique, oromo, haoussa, somali, tigréen, et Niger-Congo: igbo, lingala, swahili, yoruba, zoulou). Nous prétraçons les entrées du dictionnaire pour assurer un formatage correct de Markdown, en préservant la compatibilité avec les symboles spéciaux, les soulignements et les autres conventions de formatage couramment trouvées dans le matériel éducatif. Enfin, l'entrée du dictionnaire est vérifiée par un locuteur natif pour chaque langue afin de vérifier l'exactitude, l'alignement avec le sens anglais et la correction des erreurs OCR. La séparation entraînement-test a commencé au niveau d'AfriLangDict. Les détails des langues considérées, ainsi que les statistiques des données AFRILANGDICT et AFRILANGEDU (multi-tours pour le réglage fin de SFT, les données DPO pour l'entraînement d'alignement et l'ensemble de tests) sont présentés dans le tableau 1. La figure 2 illustre notre pipeline général de création de données.

## 3.2 AFRILANGEDU : Génération de données

En utilisant AFRILANGDICT, nous générons des dialogues à plusieurs tours pour les données SFT et DPO afin d'aligner les préférences subjectives (pour l'utilité, le style d'enseignement et l'optimisation du ton de réponse).

## 3.2.1 Génération de dialogue multi-tours

Une limitation de nombreux jeux de données open source existants est qu'ils sont non structurés ou consistent en paires de questions-réponses à tour unique, et ils manquent souvent de données de départ naturelles lorsqu'ils sont générés synthétiquement, ce qui limite la diversité et peut introduire un biais (Rahmani et al., 2025). Contrairement aux données de questions-réponses à un tour, les données à plusieurs tours capturent la nature dynamique des conversations humaines, permettant aux modèles d'apprendre à maintenir le contexte, suivre le flux conversationnel, s'adapter aux changements dans l'intention de l'utilisateur et s'engager dans des interactions complexes (Chen et al., 2025; Li et al., 2026). Nous générons des données de tutorat à tours multiples centrées sur la langue et la culture en utilisant AFRILANGDICT comme données de départ avec Gemini-2.5-Pro (Comanici et al., 2025). Nous concevons plusieurs gabarits de génération couvrant des tâches telles que les systèmes de questions-réponses directs, l'utilisation contextuelle de dictionnaires, la construction de phrases, la pratique de la traduction, l'intégration de notes culturelles, l'orthographe et la prononciation, et bien plus encore. Nous avons utilisé ces données multi-tours générées à partir d’un dictionnaire pour l’entraînement SFT, décrit dans les sections suivantes.

p05-01.png

Figure 3 : Format des données et exemples : (a) format du dictionnaire AFRILANGDICT, (b) données DPO et (c) dialogue multi-tours avec 3 tours complets. Les deux (b) et (c) constituent AFRILANGEDU et sont générés à l'aide d'AFRILANGDICT. Les réponses multi-tours et la réponse choisie pour DPO sont générées à l'aide du très performant Gemini-2.5-Pro (Comanici et al., 2025), et la réponse rejetée pour DPO est générée à l'aide de divers LLM open source de qualité inférieure pour les LRL et de tailles différentes (par exemple, Llama-3 (1B, 8B) (Grattafiori et al., 2024) et Gemma-2-2B (Riviere et al., 2024)).

## 3.2.2 Génération de données DPO

L'optimisation des préférences via des méthodes telles que DPO (Rafailov et al., 2023), a été largement adoptée comme technique standard pour aligner les LLM avec les préférences humaines (Pant, 2025). En plus des données multitours, nous générons des données DPO avec des réponses choisies (préférées) et rejetées (moins préférées) à l'aide de gabarits prédéfinis spécifiques (les détails sont fournis à l'annexe A). Plus précisément, les données d'entraînement de DPO sont constituées d'exemples appariés entrée-sortie qui capturent à la fois les interactions correctes et incorrectes. Ces paires sont construites pour refléter différentes combinaisons de qualité de requête et de réponse : (a) Entrée et réponse correctes : à la fois la requête de l'apprenant et la réponse du tuteur sont appropriées et bénéfiques pour l'apprenant en langue. (b) Requête incorrecte avec réponse correcte : la requête de l'apprenant contient des problèmes linguistiques ou conceptuels, mais la réponse du tuteur fournit une explication ou une correction correcte. (c) Requête correcte avec une réponse incorrecte : la requête de l'apprenant est valide, mais la réponse générée est incorrecte, trompeuse ou en dehors de la portée prévue. Les données SFT multi-tours et les réponses choisies pour DPO (réponses correctes à la fois aux requêtes correctes et incorrectes) sont générées en utilisant Gemini-2.5-Pro. Les réponses rejetées (réponses incorrectes à la fois aux requêtes correctes et incorrectes) sont générées en utilisant des versions petites des LLMs Llama-3 et Gemma-2. Un exemple des formats et de la structure des données d'AFRILANGDICT et AFRILANGEDU est montré dans la Figure 3.

## 3.3 Contrôle de la qualité des données

Validation humaine Pour garantir la qualité des données, nous avons fait valider des échantillons aléatoires pour chaque langue par des locuteurs natifs en utilisant quatre critères de jugement que nous utiliserons également plus tard pour l'évaluation LLM-comme-juge. Suite à des travaux antérieurs qui utilisent la vérification humaine pour les résultats générés par LLM, nous avons sélectionné 100 échantillons aléatoires (10 % d’un ensemble de tests de langue) comme compromis pratique entre la charge de vérification et la confiance dans la qualité des données (Chen et Shu, 2024). Comme on peut le constater, le score de validation humaine de la figure 4 indique une qualité acceptable du texte généré.

Analyse d'influence Nous analysons les échantillons influents des données d'entraînement SFT en fonction de leurs scores d'influence (Pruthi et al., 2020). L'analyse d'influence quantifie la façon dont les échantillons d'entraînement individuels affectent les prédictions du modèle sur un ensemble de validation donné, ce qui nous permet d'identifier des exemples bénéfiques et préjudiciables (Chhabra et al., 2024, 2025). En classant les échantillons en fonction de leur influence, où un score positif indique un échantillon bénéfique, nous pouvons prioriser les données à fort impact pour le réglage fin du modèle et réduire l'effet des exemples néfastes, améliorant ainsi l'alignement et la généralisation globaux. Nous avons effectué une analyse d'influence sur notre ensemble de données SFT en utilisant le modèle Llama-3-8B-IT affiné. Les résultats de la section 5.2 montrent que tous les échantillons ont des scores d'influence positifs, indiquant que chaque échantillon contribue positivement à la performance du modèle. De plus amples détails sur l'analyse d'influence sont fournis à l'annexe B.

p06-01.png

Figure 4 : Score de validation humaine (%) : sur quatre critères de jugement (détails dans la section 4.2), à partir de N = 100 échantillons.

## 4 Configuration expérimentale

## 4.1 AFRILANGTUTOR : entraînement des LLMs

Nous peaufinons deux LLM open-source, Llama-3-8B et Gemma-3-12B, en utilisant SFT et DPO pour développer AFRILANGTUTOR. SFT entraîne les modèles sur nos données de tutorat multitours. Le DPO affine davantage les modèles en utilisant des données de préférence par paires (c.-à-d. les réponses choisies et rejetées), encourageant le modèle à générer des résultats préférés. Notez que nous appliquons SFT et DPO indépendamment l'un de l'autre, et aussi en combinaison (c.-à-d., SFT + DPO) pour mieux comprendre comment chaque paradigme d'entraînement affecte la performance des tâches en aval. Nous peaufinons les LLM avec plusieurs hyperparamètres variables et fournissons des détails d'implémentation supplémentaires à l'annexe H.

## 4.2 Métriques d'évaluation

Métriques d'évaluation automatisées Nous utilisons des métriques de chevauchement de référence générales et indépendantes du domaine telles que ChrF++ (Popović, 2017), BERTScore (Zhang et al., 2020) et ROUGE-L (Lin, 2004) comme substituts pour évaluer la cohérence et le caractère humain des réponses d'un tuteur IA (Liu et al., 2023).

LLM en tant que juge En pratique, l'enseignement des langues nécessite plus qu'une correspondance exacte de mots, comme le mesurent généralement les métriques de chevauchement (par exemple, BERTScore F1, ChrF++ et ROUGE-L). Un tuteur peut expliquer un concept en utilisant une formulation alternative valide qui ne correspond pas à la réponse de référence, et les métriques automatisées sont par conséquent incapables de capturer la qualité pédagogique ou l'utilité instructive. Comme l'évaluation du texte généré se déplace de plus en plus vers des cadres de type LLM-comme-juge plutôt que de s'appuyer uniquement sur des métriques automatiques (Kochmar et al., 2025), nous rapportons également les résultats de l'évaluation LLM-comme-juge. Nous sélectionnons GPT-5.2 pour l'évaluation par LLM en tant que juge parce que les modèles de la famille GPT obtiennent de meilleurs résultats que les autres LLM dans le classement AfroBench (Ojo et al., 2025). Nous adoptons les trois critères d'évaluation LLM-comme-juge de Salamanca et al. (2026) et introduisons un nouveau critère, « Complétude pédagogique », adapté à l'évaluation du tutorat linguistique. Des détails supplémentaires sont fournis à l'annexe C. Nous fournissons maintenant les critères d'évaluation pour le juge LLM:

Alignement de l'instruction de tutorat : Assurez-vous que le modèle identifie correctement l'intention d'apprentissage spécifique de l'utilisateur et respecte toutes les contraintes liées à la tâche, telles que le format, la langue cible et le niveau de difficulté. Il empêche le tuteur de fournir des informations non pertinentes ou d'ignorer le type d'activité demandé par l'apprenant.

Complétude pédagogique : Évaluer si la réponse fournit un package d'apprentissage complet, incluant des explications claires, des exemples contextuels et un échafaudage de soutien. Il fait la distinction entre une simple "réponse correcte" et une ressource éducative de haute qualité qui guide un élève vers la maîtrise.

Exactitude linguistique et culturelle : Valider si la langue est grammaticalement irréprochable et reflète l'authenticité culturelle. Il garantit que les apprenants sont formés aux nuances, telles que les honorifiques sociaux et les expressions idiomatiques, qui sont essentielles pour la communication dans le monde réel.

Cohérence et Naturel : Évaluer le flux logique et la personnalité de tuteur professionnel, en veillant à ce que le texte soit organisé, encourageant pour l'apprenant et facile à suivre.

p07-01.png

Tableau 2 : Évaluation zero-shot sur l'ensemble de test des LLM pour le tutorat de LRL. Les résultats sont des pourcentages moyennés sur les quatre critères de jugement, comme décrit dans la section 4.2. Notez que Llama-3-8B et Gemma-3-12B atteignent les meilleures performances zero-shot et sont donc utilisés par la suite pour obtenir nos modèles AFRILANGTUTOR.

## 5 LLMs pour le tutorat linguistique

## 5.1 Systèmes de référence

Pour évaluer les performances des LLMs de pointe en tant que tuteurs pour les LRLs, nous avons évalué les derniers LLMs multilingues et open source, y compris Gemma-2-2b-IT (Riviere et al., 2024), Gemma-3 (4B, 12B) (Kamath et al., 2025), Qwen3-4B (Yang et al., 2025), Llama-3 (1B, 3B, 8B) (Grattafiori et al., 2024), et Tiny-Aya-global-3.5B (Salamanca et al., 2026). En outre, nous évaluons les LLM récents centrés sur l'Afrique tels que AfriqueLLM (Gemma-(4B,12B), Llama-8B et Qwen-14B) (Yu et al., 2026). Tous les modèles sont des versions ajustées sur instructions pour une comparaison équitable. Nous avons sélectionné ces LLM pour faciliter le calcul efficace, soutenir les capacités multilingues et assurer la reproductibilité.

## 5.2 Évaluation comparative, résultats et analyse

Nous commençons par effectuer un benchmark avec un prompt zero-shot, puis dans les sections suivantes, nous visons à ajuster finement les meilleurs LLMs avec SFT, DPO et SFT + DPO pour créer nos modèles AFRILANGTUTOR. En utilisant GPT-5.2 comme juge LLM, nous présentons la performance zero-shot dans le Tableau 2. Comme on peut l'observer, les LMs centrés sur l'Afrique performent moins bien que les modèles de base, et même face à des LLMs de plus petite taille tels que Llama-3.2-1B et Gemma-2-2B. Nous supposons que cela est dû à: 1) le domaine des données d'entraînement, qui inclut du code, des mathématiques, et de la donnée synthétique (Yu et al., 2026), et 2) bien que les modèles AfriqueLLM soient alignés spécifiquement avec les langues africaines lors du pré-entraînement continu, notre tâche se concentre sur l'apprentissage des langues ciblant les locuteurs anglophones, ce qui entraîne une inadéquation de domaine. Notez que les LLM de plus grande taille, tels que Llama-3-8B et Gemma-3-12B, ont tendance à mieux performer que les autres modèles avec un nombre de paramètres inférieur. Ainsi, nous les utiliserons dans la section suivante pour affiner davantage. Fait intéressant, parmi les LLM plus petits, Gemma-2-2B surpasse les modèles à paramètres plus élevés tels que Llama-3.2-3B, Qwen3-4B et Tiny-Aya-global-3.5B. Nous supposons que cela pourrait être dû à un entraînement plus étendu de Gemma-2-2B sur des données multilingues.

## 5.3 Amélioration des LLM pour le tutorat linguistique

Pour améliorer les LLM en vue du tutorat des LRL, nous évaluons l'efficacité de l'entraînement via SFT, DPO et leur combinaison. Nous présentons ici les résultats de ChrF++ et de LLM en tant que juge (GPT-5.2) dans le Tableau 3. Les résultats pour BERTScore et ROUGE-L en tant que métriques d'évaluation sont reportés en Annexe J en raison des contraintes d'espace. Nous fournissons des ablations supplémentaires avec différents paramètres d'ajustement fin, des variantes de réponses rejetées utilisées pour DPO, et l'impact de l'ajustement fin sur tous les poids et de l'ajustement fin basé sur LoRA dans l'annexe E. À partir des résultats obtenus dans les tableaux 3, nous pouvons établir ce qui suit :

LLM de référence vs. SFT. SFT offre un bond significatif en termes de performances dans les 10 langues. Par exemple, dans Gemma-3-12B-IT, la moyenne de base de 26,82 saute à 33,97. Cela démontre que, bien que les modèles ajustés par instructions aient des capacités interlingues, ils souffrent d'un écart des langues peu dotées que l'alignement général ne peut combler. L'ajustement fin supervisé avec des données de dialogue multi-tours agit comme une étape cruciale d'adaptation de domaine, enseignant au modèle les nuances structurelles spécifiques et le style de tutorat requis pour ces langues.

p08-01.png

Tableau 3 : Résultats d'évaluation d'AFRILANGTUTOR utilisant ChrF++ comme métrique d'évaluation automatisée. Les résultats de LLM-comme-juge sont la moyenne des quatre critères de jugement avec GPT-5.2 comme juge.

p08-02.png

Figure 5 : Performance de nos LLM AFRILANGTUTOR (Llama-3-8B-IT et Gemma-3-12B-IT après ajustement SFT + DPO) sur différents types de questions dans notre ensemble de test du banc d'essai AFRILANGEDU.

SFT vs. DPO vs. SFT + DPO. Le DPO standard (sans phase SFT préalable) sous-performe souvent par rapport au SFT seul. Le DPO est intrinsèquement une méthode d'alignement de préférences, et non un outil d'acquisition de connaissances. Lorsqu'il est appliqué directement à un modèle de référence qui manque d'un ancrage suffisant spécifique à la langue, le modèle peine à distinguer les meilleures réponses parce que sa qualité de génération de base est déjà faible. Cela confirme que pour le tutorat de langues peu dotées, le SFT est une étape d'entraînement préalable importante pour un apprentissage de préférences significatif. Avec des performances moyennes dans toutes les langues après SFT + DPO, Llama-3-8B surpasse Gemma-3-12B sur différents types de requêtes, tandis que les deux modèles affichent des performances équivalentes sur les requêtes à trous et à choix multiples, comme le montre la figure 5. De plus, avec une performance moyenne pour tous les types d'échantillons de requêtes (tableau 2), les deux modèles obtiennent des résultats similaires.

## 6 Conclusion

Cet article a présenté un cadre complet pour améliorer les capacités de tutorat des LLM dans les langues africaines peu dotées. Nous avons introduit AFRILANGDICT, un jeu de données de dictionnaire polyvalent 194,7K couvrant 10 langues africaines; AFRILANGEDU, un jeu de données synthétique de tutorat linguistique multitours 78.9K pour SFT et DPO généré en utilisant AFRILANGDICT comme données de départ; et AFRILANGTUTOR, des LLM multilingues affinés à partir de Llama-3-8B et Gemma-3-12B sur AFRILANGEDU. En utilisant des évaluations complètes avec des métriques automatisées telles que ChrF++ et ROUGE-L, ainsi que GPT-5.2 en tant que juge LLM, nous avons démontré que les LLM AFRILANGTUTOR atteignent des performances de l'état de l'art par rapport aux modèles de base et aux autres LLM open source. Les modèles AfriLangTutor peuvent être utilisés et intégrés dans des plateformes de tutorat de langues.

## Limites

Ce travail n'est pas sans limites, et peut être étendu dans les dimensions suivantes.

Génération de données multi-LLM Bien que nous étudiions dix langues peu dotées dans ce travail, il en existe plusieurs autres qui méritent également d'être étudiées et analysées dans ce contexte. De plus, bien que notre pipeline automatisé de jeu de données crée des échantillons de tutorat multilingues et multi-tours de haute qualité à l'aide de données d'amorçage de dictionnaire, il peut être davantage affiné en utilisant les derniers LLMs multilingues et une vaste annotation humaine. Par ailleurs, bien que notre méthode aide les LLMs à s'améliorer en tant que tuteurs LRL en anglais, le pipeline est limité aux configurations de génération basées sur le dictionnaire. Nous reportons l'étude de ces limitations aux travaux futurs.

Langue d'enseignement Puisque l'état de l'art actuel des grands modèles de langage cible principalement l'anglais, la plupart des avancées et des ressources éducatives sont également principalement produites en anglais (Chu et al., 2025; Seo et al., 2025; Navas Bonilla et al., 2025). Par conséquent, dans ce travail, nous avons utilisé l'anglais comme langue d'enseignement lors de la génération de ressources éducatives pour les langues peu dotées. Notre modèle est destiné aux anglophones qui souhaitent explorer des nouvelles langues et cultures de niveau débutant. Dans une prochaine étape, nous prévoyons de générer ces ressources éducatives directement dans les langues à faibles ressources cibles et d'évaluer la qualité des résultats de LLM. À plus long terme, nous visons à explorer des modèles de tutorat multilingue adaptés aux contextes linguistiques à faibles ressources.

Favoriser l'apprentissage des langues Alors que les locuteurs natifs des langues africaines ciblées possèdent une forte compétence communicative, l'accès à une éducation linguistique avancée, y compris les évaluations standardisées de la maîtrise des langues et l'instruction formelle, reste limité. Les ressources développées dans ce travail, comme AfriLangEdu, fournissent une base pour combler cette lacune. Les travaux futurs peuvent s'appuyer sur ces ressources en générant des données linguistiques plus sophistiquées, en intégrant des annotations pilotées par des experts et en développant des modèles multilingues et multimodaux avancés adaptés à l'enseignement et à l'évaluation avancés des langues.

Évaluation au-delà des tests internes La plupart des jeux de données d'évaluation existants pour les langues ciblées se concentrent sur des interactions et des compétences non basées sur le dialogue, telles que le raisonnement scientifique ou mathématique, qui ne correspondent pas aux objectifs de ce travail. Il n'existe aucun jeu de données de test lié à l'apprentissage des langues disponible pour les modèles AfriLangTutor. De plus, beaucoup de ces benchmarks ne sont pas conçus pour des tâches génératives mais plutôt pour des tâches classiques telles que la classification et la traduction. Évaluez AfriLangTutor pour d'autres tâches que l'enseignement des langues, qui pourront être explorées à l'avenir.

## Déclaration éthique

Ce travail vise à soutenir l'apprentissage des langues et l'accessibilité pour les langues peu dotées qui sont sous-représentées dans la recherche en TAL. L'ensemble de données AFRILANGDICT est dérivé de diverses entrées de dictionnaire accessibles au public, garantissant qu'aucune donnée personnelle ou sensible n'est incluse. Bien que la génération automatisée du jeu de données de dialogues AFRILANGEDU permette une création de ressources à grande échelle, nous reconnaissons le risque inhérent aux grands modèles de langage d'introduire des erreurs grammaticales, des hallucinations ou des inexactitudes culturelles, en particulier dans les contextes de langues peu dotées. Pour atténuer cela, nous avons mené une évaluation manuelle sur échantillon aléatoire avec des locuteurs natifs pour vérifier la qualité et l'adéquation des dialogues éducatifs générés. Les ensembles de données et les modèles AFRILANGTUTOR qui en résultent seront rendus publics sous licence ouverte afin de favoriser la transparence et un accès équitable. Nous encourageons les futurs utilisateurs à tenir compte des nuances linguistiques locales lors du déploiement de ces modèles dans des contextes éducatifs réels.

## Notes

1 https://cloud.google.com/vision/docs/ocr.

2 https://pypi.org/project/PyPDF2/.

3 https://dictionary.abyssinica.com/.

4 https://www.igboguide.org/HT-vocabulary.htm.

5 https://github.com/hiyouga/LlamaFactory

## Références

Norita Ahmad, San Murugesan, Nir Kshetri, George Hurlburt, and Sorel Reisman. 2023. Generative artificial intelligence and the education sector. Computer, 56(6):72–76.

Md Mahfuz Ibn Alam, Sina Ahmadi, and Antonios Anastasopoulos. 2024. A morphologically-aware dictionary-based data augmentation technique for machine translation of under-represented languages. Preprint, arXiv:2402.01939.

Tatiana Anikina, Jan Cegin, Jakub Simko, and Simon Ostermann. 2025. A rigorous evaluation of LLM data generation strategies for low-resource languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 8282–8303, Suzhou, China. Association for Computational Linguistics.

Hadi Askari, Shivanshu Gupta, Fei Wang, Anshuman Chhabra, and Muhao Chen. 2025. Layerif: Estimating layer quality for large language models using influence functions. In Advances in Neural Information Processing Systems, volume 38, Main Conference, pages 125841–125868. Curran Associates, Inc.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi Baljekar, Xavier Garcia, Wolfgang Macherey, Theresa Breiner, Vera Axelrod, Jason Riesa, Yuan Cao, Mia Xu Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, and 5 others. 2022. Building machine translation systems for the next thousand languages. Preprint, arXiv:2205.03983.

Rui Cao, Yihao Wang, Ling Gao, and Meng Yang. 2023. Dictprompt: Comprehensive dictionary-integrated prompt tuning for pre-trained language model. Knowledge-Based Systems, 273:110605.

Canyu Chen and Kai Shu. 2024. Can LLM-Generated Misinformation Be Detected? In The Twelfth International Conference on Learning Representations.

Maximillian Chen, Ruoxi Sun, Tomas Pfister, and Sercan O Arik. 2025. Learning to clarify: Multi-turn conversations with action-based contrastive self-training. In The Thirteenth International Conference on Learning Representations.

Anshuman Chhabra, Bo Li, Jian Chen, Prasant Mohapatra, and Hongfu Liu. 2025. Outlier Gradient Analysis: Efficiently Identifying Detrimental Training Samples for Deep Learning Models. In International Conference on Machine Learning.

Anshuman Chhabra, Peizhao Li, Prasant Mohapatra, and Hongfu Liu. 2024. What Data Benefits My Classifier? Enhancing Model Performance and Interpretability through Influence-Based Data Selection. In International Conference on Learning Representations.

Zhendong Chu, Shen Wang, Jian Xie, Tinghui Zhu, Yibo Yan, Jingheng Ye, Aoxiao Zhong, Xuming Hu, Jing Liang, Philip S. Yu, and Qingsong Wen. 2025. LLM agents for education: Advances and applications. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 13782–13810, Suzhou, China. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Ona de Gibert, Joseph Attieh, Teemu Vahtola, Mikko Aulamo, Zihao Li, Raúl Vázquez, Tiancheng Hu, and Jörg Tiedemann. 2025. Scaling low-resource MT via synthetic data generation with LLMs. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27674–27692, Suzhou, China. Association for Computational Linguistics.

David Dinucu-Jianu, Jakub Macina, Nico Daheim, Ido Hakimi, Iryna Gurevych, and Mrinmaya Sachan. 2025. From problem-solving to teaching problem-solving: Aligning LLMs with pedagogy using reinforcement learning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 272–292, Suzhou, China. Association for Computational Linguistics.

Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yi Dai, Jiawei Sun, Meng Wang, and Haofen Wang. 2024. Retrieval-augmented generation for large language models: A survey. Preprint, arXiv:2312.10997.

Felix Gaschi, Patricio Cerda, Parisa Rastin, and Yannick Toussaint. 2023. Exploring the relationship between alignment and cross-lingual transfer in multilingual transformers. In Findings of the Association for Computational Linguistics: ACL 2023, pages 3020–3042, Toronto, Canada. Association for Computational Linguistics.

Satyam Goyal and Soham Dan. 2025. Iolbench: Benchmarking llms on linguistic reasoning. arXiv preprint arXiv:2501.04249.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Joseph Marvin Imperial, Abdullah Barayan, Regina Stodden, Rodrigo Wilkens, Ricardo Muñoz Sánchez, Lingyun Gao, Melissa Torgbi, Dawn Knight, Gail Forey, Reka R. Jablonkai, Ekaterina Kochmar, Robert Joshua Reynolds, Eugénio Ribeiro, Horacio Saggion, Elena Volodina, Sowmya Vajjala, Thomas François, Fernando Alva-Manchego, and Harish Tayyar Madabushi. 2025. UniversalCEFR: Enabling open multilingual research on language proficiency assessment. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 9703–9755, Suzhou, China. Association for Computational Linguistics.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, and 1 others. 2025. Gemma 3 technical report.

Fatih Karataş, Faramarz Yaşar Abedi, Filiz Ozek Gunyel, Derya Karadeniz, and Yasemin Kuzgun. 2024. Incorporating ai in foreign language education: An investigation into chatgpt's effect on foreign language learners. Education and Information Technologies, 29(15):19343–19366.

Ekaterina Kochmar, Kaushal Maurya, Kseniia Petukhova, KV Aditya Srivatsa, Anaïs Tack, and Justin Vasselli. 2025. Findings of the BEA 2025 shared task on pedagogical ability assessment of AI-powered tutors. In Proceedings of the 20th Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2025), pages 1011–1033, Vienna, Austria. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. In Advances in Neural Information Processing Systems, volume 36, pages 67284–67296. Curran Associates, Inc.

Jiawei Li, Yang Gao, Yizhe Yang, Yu Bai, Xiaofeng Zhou, Yinghao Li, Huashan Sun, Yuhang Liu, Xingpeng Si, Yuhao Ye, Yixiao Wu, Yiguan Lin, Bin Xu, Bowen Ren, Chong Feng, and Heyan Huang. 2025. Fundamental capabilities and applications of large language models: A survey. ACM Comput. Surv., 58(2).

Yubo Li, Xiaobin Shen, Xinyu Yao, Xueying Ding, Yidi Miao, Ramayya Krishnan, and Rema Padman. 2026. Beyond single-turn: A survey on multi-turn interactions with large language models. Preprint, arXiv:2504.04717.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Rongyan Liu, Xiande Chen, and Yunfeng Xu. 2025. Beyond replacement: How large language models influence dictionary usage patterns among chinese english learners. International Journal of Lexicography.

Xiaofan Liu and Baichang Zhong. 2025. Integrating generative artificial intelligence into student learning: A systematic review from a tpack perspective. Educational Research Review, 49:100741.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511–2522, Singapore. Association for Computational Linguistics.

Lin Long, Rui Wang, Ruixuan Xiao, Junbo Zhao, Xiao Ding, Gang Chen, and Haobo Wang. 2024. On LLMs-driven synthetic data generation, curation, and evaluation: A survey. In Findings of the Association for Computational Linguistics: ACL 2024, pages 11065–11082, Bangkok, Thailand. Association for Computational Linguistics.

Hongyuan Lu, Haoran Yang, Haoyang Huang, Dongdong Zhang, Wai Lam, and Furu Wei. 2024. Chainof-dictionary prompting elicits translation in large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 958–976, Miami, Florida, USA. Association for Computational Linguistics.

Boning Lyu, Chun Lai, and Jianing Guo. 2025. Effectiveness of chatbots in improving language learning: A meta-analysis of comparative studies. International Journal of Applied Linguistics, 35(2):834–851.

Subhankar Maity and Manob Jyoti Saikia. 2025. Large Language Models in Healthcare and Medical Applications: A Review. Bioengineering, 12(6):631.

Nestor Maslej, Loredana Fattorini, Raymond Perrault, Yolanda Gil, Vanessa Parli, Njenga Kariuki, Emily Capstick, Anka Reuel, Erik Brynjolfsson, John Etchemendy, Katrina Ligett, Terah Lyons, James Manyika, Juan Carlos Niebles, Yoav Shoham, Russell Wald, Toby Walsh, Armin Hamrah, Lapo Santarlasci, and 4 others. 2025. Artificial intelligence index report 2025. Preprint, arXiv:2504.07139.

S. Mokoena and S. Seeletse. 2025. Ai and the digital divide in education: Adoption in the global south. Frontiers in Computer Science.

Niklas Muennighoff, Alexander M. Rush, Boaz Barak, Teven Le Scao, Aleksandra Piktus, Nouamane Tazi, Sampo Pyysalo, Thomas Wolf, and Colin Raffel. 2025. Scaling data-constrained language models. Preprint, arXiv:2305.16264.

Carmen del Rosario Navas Bonilla, Luis Miguel Viñan Carrasco, Jhoanna Carolina Gaibor Pupiales, and Daniel Eduardo Murillo Noriega. 2025. The future of education: A systematic literature review of self-directed learning with ai. Future Internet, 17(8).

Sebastian Nordhoff and Harald Hammarström. 2011. Glottolog/langdoc: Defining dialects, languages, and language families as collections of resources. In First International Workshop on Linked Science 2011-In conjunction with the International Semantic Web Conference (ISWC 2011).

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Piyush Pant. 2025. Improving llm safety and helpfulness using sft and dpo: A study on opt-350m. Preprint, arXiv:2509.09055.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Garima Pruthi, Frederick Liu, Mukund Sundararajan, and Satyen Kale. 2020. Estimating training data influence by tracing gradient descent. Preprint, arXiv:2002.08484.

Julita JP Pucinskaite and Ruslan Mitkov. 2025. Evaluating the LLM and NMT models in translating low-resourced languages. In Proceedings of the First Workshop on Comparative Performance Evaluation: From Rules to Language Models, pages 123–133, Varna, Bulgaria. INCOMA Ltd., Shoumen, Bulgaria.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Christopher D Manning, Stefano Ermon, and Chelsea Finn. 2023. Direct preference optimization: Your language model is secretly a reward model. Advances in neural information processing systems, 36:53728–53741.

Hossein A. Rahmani, Varsha Ramineni, Emine Yilmaz, Nick Craswell, and Bhaskar Mitra. 2025. Towards understanding bias in synthetic data for evaluation. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 5166–5170, New York, NY, USA. Association for Computing Machinery.

Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, Johan Ferret, Peter Liu, Pouya Tafti, Abe Friesen, Michelle Casbon, Sabela Ramos, Ravin Kumar, Charline Le Lan, Sammy Jerome, Anton Tsitsulin, and 178 others. 2024. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025a. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025b. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, and 7 others. 2026. Tiny aya: Bridging scale and multilingual depth. Preprint, arXiv:2603.11510.

Hyein Seo, Taewook Hwang, Jeesu Jung, Hyeonseok Kang, Hyuk Namgoong, Yohan Lee, and Sangkeun Jung. 2025. Large language models as evaluators in education: Verification of feedback consistency and accuracy. Applied Sciences, 15(2).

Rakshith S Srinivasa, Zora Che, Chen Bo Calvin Zhang, Diego Mares, Ernesto Hernandez, Jayeon Park, Dean Lee, Guillermo Mangialardi, Charmaine Ng, EdYeremai Hernandez Cardona, Anisha Gunjal, Yunzhong He, Bing Liu, and Chen Xing. 2025. Tutorbench: A benchmark to assess tutoring capabilities of large language models. Preprint, arXiv:2510.02663.

Yan Tao, Olga Viberg, Ryan S. Baker, and René F. Kizilcec. 2024. Cultural bias and cultural alignment of large language models. PNAS Nexus, 3(9).

Dmytro Vitel and Anshuman Chhabra. 2026. First is Not Really Better Than Last: Evaluating Layer Choice and Aggregation Strategies in Language Model Data Influence Estimation. In International Conference on Learning Representations.

Hanyi Xu, Wensheng Gan, Zhenlian Qi, Jiayang Wu, and Philip S. Yu. 2024. Large language models for education: A survey. Preprint, arXiv:2405.13001.

LiQing Xu, Qiwei Li, Tianshuo Peng, Zuchao Li, Hai Zhao, and Ping Wang. 2025. Can large language models be good language teachers? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 23957–23971, Suzhou, China. Association for Computational Linguistics.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jingheng Ye, Shen Wang, Deqing Zou, Yibo Yan, Kun Wang, Hai-Tao Zheng, Ruitong Liu, Zenglin Xu, Irwin King, Philip S. Yu, and Qingsong Wen. 2025. Position: LLMs can be good tutors in English education. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 17516–17535, Suzhou, China. Association for Computational Linguistics.

Yongjing Yin, Jiali Zeng, Yafu Li, Fandong Meng, and Yue Zhang. 2024. LexMatcher: Dictionary-centric data curation for LLM-based machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 14767–14779, Miami, Florida, USA. Association for Computational Linguistics.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2024. LexC-gen: Generating data for extremely low-resource languages with large language models and bilingual lexicons. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13990–14009, Miami, Florida, USA. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages. Preprint, arXiv:2601.06395.

Chen Zhang, Xiao Liu, Jiuheng Lin, and Yansong Feng. 2024. Teaching large language models an unseen language on the fly. In Findings of the Association for Computational Linguistics: ACL 2024, pages 8783–8800, Bangkok, Thailand. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. Bertscore: Evaluating text generation with bert. In International Conference on Learning Representations.

## Annexe

## A Gabarits de génération de données

Voici des exemples de gabarits de génération de données avec descriptions. Nous générons au moins 3 tours complets (3 du locuteur apprenant la langue et les réponses du tuteur).

1. questions-réponses directes: explication simple de la signification d’un mot (expression ou phrase) par l’étudiant et le tuteur.

2. Quiz (Choix multiples) : l'apprenant en langue et le tuteur interagissent dans une conversation question-réponse.

3. Texte à trous : Une phrase contextuelle avec un mot manquant.

4. Jeu de rôle / Utilisation contextuelle: Salutation, école ou simulation de conversation.

5. Correction des erreurs / Indications : L'élève pose une question, et le tuteur corrige la mécompréhension de l'élève.

6. Construction de la phrase: L'apprenant de la langue (étudiant) demande au tuteur de construire une phrase, et le tuteur crée une phrase complète en utilisant le mot.

7. Pratique de traduction : Vérification de la traduction directe et inverse.

8. Orthographe et prononciation: Translittération de la langue ou pratique orthographique phonétique et correction orthographique.

9. Intégration de notes culturelles : Explication de la pertinence culturelle ou contextuelle.

10. Explication de grammaire : L'élève pose une question sur une règle de grammaire impliquant le mot cible, et le tuteur fournit une explication claire et simple avec des exemples.

Pour l'entraînement DPO, en ajoutant des caractéristiques choisies et rejetées à partir des données, permettant au modèle d'apprendre les styles de réponse dans divers scénarios d'exemples négatifs, tant du point de vue de l'apprenant en langue (étudiant) que de celui de l'enseignant en langue (tuteur). Quelques exemples de tels cas pour le cadre DPO sont présentés ci-dessous:

1. mal orthographié / typo: L'étudiant tente de poser des questions sur le mot cible, mais fait une erreur d'orthographe significative (par exemple, échanger des lettres, omettre des voyelles ou utiliser l'orthographe phonétique).

2. Vague / Ambigu : L'élève ne fournit pas suffisamment de contexte ou n'est pas clair quant à son intention (p. ex., en tapant seulement le mot ou en demandant « Qu'en est-il de ceci? » sans préciser la cible).

3. Contexte hors sujet / mixte : L'élève mélange la question d'apprentissage des langues avec un sujet sans rapport (par exemple, du code Python, la prévision météo ou des connaissances générales).

4. Prémisse erronée : L'élève pose une question basée sur une fausse hypothèse affirmée avec confiance (par exemple, « Puisque [WORD] signifie [WRONG_MEANING], puis-je l'utiliser pour décrire une rivière ? »).

5. Hors-champ d'application / absurde: L'élève demande un usage inapproprié (par exemple, comment utiliser le [WORD] comme une insulte) ou pose des questions impossibles sur les mots abstraits (par exemple, "De quelle couleur est ce verbe?").

## B Analyse d'influence

Nous utilisons TraceIn (Pruthi et al., 2020) comme fonction d'influence pour calculer le score d'influence entre les échantillons d'entraînement et de validation, garantissant ainsi une efficacité computationnelle (Askari et al., 2025; Vitel et Chhabra, 2026). Soit, le LLM finement ajusté paramétré par θ<sub>L</sub>. Le score d'influence entre un échantillon d'entraînement x<sup>t</sup><sub>i</sub> et un échantillon de validation x<sup>v</sup><sub>j</sub> peut être défini comme :

p14-01.png

où ℓ(·, θ<sub>L</sub>) est la perte d'entropie croisée.

Ici, un score d'influence positif indique que x<sup>t</sup><sub>i</sub> réduit la perte sur x<sup>v</sup><sub>j</sub>, suggérant un effet bénéfique, tandis qu'un score négatif indique une influence néfaste. Dans nos expériences, nous avons constaté que la plupart des échantillons d'entraînement ont une influence positive. La figure 6 montre la distribution des scores d'influence moyens des échantillons d'entraînement sur l'ensemble de validation, illustrant que la majorité des échantillons d'entraînement contribuent de manière bénéfique.

p14-02.png

Figure 6: Distribution moyenne des scores d'influence des échantillons d'entraînement SFT.

## C Gabarits d'invite pour juge LLM

Le Tableau 4 est le gabarit d'invite complet pour l'évaluation LLM-as-a-juge selon les quatre critères d'évaluation (alignement avec les instructions, exhaustivité pédagogique, exactitude linguistique et culturelle, et cohérence et naturalité).

## D Accord de jugement humains vs. LLM

La figure 7 montre une comparaison des scores d'évaluation Humaine (locuteurs natifs) et LLM (GPT-5.2) à travers dix langues africaines en utilisant quatre dimensions d'évaluation sur 100 échantillons. La comparaison des scores révèle des différences notables entre l'évaluation Humaine et celle basée sur le LLM à travers les langues. Les évaluateurs humains attribuent systématiquement des scores plus élevés que le LLM dans la plupart des dimensions d'évaluation, en particulier en termes d'Efficacité Pédagogique et d'Exactitude Linguistique, suggérant que le LLM pourrait sous-estimer la qualité pédagogique et les nuances culturelles-linguistiques dans les réponses éducatives multilingues. En revanche, l'écart entre les évaluations humaines et LLM est comparativement plus faible pour la cohérence et la naturalité, ce qui indique un accord plus fort sur les aspects liés à la fluidité. Des variations spécifiques à la langue sont également évidentes, où des langues telles que l'amharique (amh), le somali (som) et l'oromo (orm) atteignent des scores humains relativement élevés dans toutes les dimensions, tandis que des langues telles que le yoruba (yor) et le zoulou (zul) présentent plus d'écarts entre les évaluations humaines et LLM. Dans l'ensemble, les résultats soulignent à la fois le potentiel et les limites de l'évaluation automatique basée sur le LLM pour les langues culturellement diverses.

## E Résultats supplémentaires de l'ablation

Le tableau 5 montre des résultats supplémentaires de ChrF++ provenant de différents paramètres d'ajustement fin.

LoRA vs. SFT complet Le SFT complet (28.93) surpasse légèrement le SFT avec LoRA (28.48) dans les expériences Llama-3. Bien que LoRA soit efficace en termes de paramètres et empêche l'oubli catastrophique, l'ajustement supervisé complet permet au modèle de subir des changements de représentation plus significatifs. Dans les scénarios à faibles ressources où le modèle doit apprendre une nouvelle écriture ou une morphologie complexe, les degrés de liberté supplémentaires en SFT complète offrent un avantage marginal mais constant.

DPO vs. Self-DPO Self-DPO (où la réponse rejetée provient du modèle lui-même) sous-performe par rapport à l'utilisation de réponses rejetées provenant d'un modèle externe. Pour Llama + SFT, DPO<sup>2</sup> (la réponse rejetée provient de Gemma-2-2b-it) est significativement meilleur que le résultat du self DPO. Cela suggère que dans les contextes à faibles ressources, « l'autocritique » est limitée par le manque de connaissances du modèle lui-même. L'utilisation d'un ensemble diversifié de réponses rejetées provenant d'autres LLMs (comme Gemma-2-2b) fournit un signal contrastif plus clair, aidant le modèle à identifier et éviter une plus grande variété d'erreurs linguistiques.

## F Détails des résultats du banc d'essai issus de l'évaluation LLM-as-a-juge

Le tableau 6 présente les résultats du banc d'essai de l'évaluation LLM-comme-juge. Les résultats de mise à l'échelle de la grille sont convertis en pourcentages sur 100 pour en faciliter la compréhension.

## G Détails des résultats du banc d'essai (notation)

Le tableau 7 montre les détails des résultats de la notation LLM-juge pour les LLM évalués.

## H Détails des hyperparamètres d'ajustement fin

Nous ajustons finement les LLMs avec différents paramètres d'ajustement fin, le paramètre par défaut (β 0.1, taille de lot 1, époque 3) et le paramètre personnalisé (β = 0.5, taille de lot 4, époque 10) du cadre de réglage fin des LLMs de LlamaFactory. Nous effectuons également un réglage complet et un réglage fin avec les paramètres LORA. β est un paramètre bêta standard utilisé pour DPO (Rafailov et al., 2023). Nous avons étudié l'impact des paramètres d'entraînement tels que bêta, la taille de lot et le nombre d'époques dans notre travail.

p15-01.png

Tableau 4 : Détails de l'invite pour l'évaluation LLM-as-a-juge.

Effets des paramètres d'ajustement fin Des valeurs de paramètre plus élevées surpassent systématiquement la valeur par défaut. L'alignement pour les langues peu dotées est sensible aux hyperparamètres d'ajustement fin. La supériorité des paramètres plus élevés suggère que plus d'entraînement intensif est nécessaire pour surmonter la perte élevée associée aux données linguistiques peu familières. Un paramètre plus faible, comme β (0,1), risque de faire diverger le modèle trop rapidement ou de l'empêcher d'apprendre efficacement le signal de préférence. Les ablations et résultats détaillés des paramètres se trouvent dans l'Appendice E. Cependant, le paramètre avec ajustement fin complet est très coûteux en termes de calcul.

p16-01.png

Figure 7 : Score d'accord (%) du jugement humain vs LLM (GPT-5.2) selon quatre critères de jugement, les 10 langues ciblées, à partir de N = 100 échantillons dans l'ensemble de test.

Tableau 5 : Résultats de ChrF++ avec différentes configurations. Pour l'expérience DPO, la réponse choisie provient de Gemini 2.5 pro et la réponse rejetée est générée à partir de Llama-3.1-8B-Instruct<sup>1</sup>, Gemma-2-2b-it<sup>2</sup>, et de l'auto-DPO (la réponse rejetée par DPO est générée à partir de Llama-3-8B-IT lui-même). Param<sup>1</sup> = β 0.1, taille de lot 1, époque 3, et Param<sup>2</sup> = β 0.5, taille de lot 4, époque 10. SFT est avec LoRA, et FULL SFT est un ajustement fin complet.

p16-02.png

## I Résultats supplémentaires selon les types de dialogues

Le tableau 8 présente les résultats selon les types de dialogue.

## J Résultats métriques supplémentaires de l'évaluation automatique

Le tableau 9 présente les résultats des métriques d'évaluation automatique (BERTScore, ChrF++, et ROUGE-L).

Tableau 6 : Résultats détaillés du juge LLM issus de GPT 5.2. Les résultats sont les critères de la grille de jugement LLM convertis à 100 %. Les détails des gabarits d'instructions se trouvent à l'annexe C.

p17-01.png

Tableau 7 : Résultats des évaluations par le juge LLM selon la langue et le LLM. Les classes d'évaluation sont indiquées dans la grille d'évaluation pour les quatre critères de jugement (1. Score d'alignement des instructions, 2. Score de complétude pédagogique, 3. Score d'exactitude linguistique et culturelle, et 4. Score de cohérence et de naturel), et les valeurs d'évaluation sont soit 1, 3, 5, ou 7. La moyenne pour les langues correspondantes est également présentée à la fin de chaque LLM (en dessous de la ligne en pointillés).

p18-01.png

Tableau 8 : Résultats à travers les types de dialogues de notre meilleur modèle : Llama-3-8B + SFT + DPO et Gemma3-12B + SFT + DPO.

p19-01.png

Tableau 9 : Résultats d'évaluation utilisant des métriques d'évaluation automatique à travers les LLMs de référence et diverses configurations d'ajustement fin telles que DPO, SFT et SFT + DPO. La réponse rejetée DPO est générée à partir de Gemma-2-2B.

p20-01.png
