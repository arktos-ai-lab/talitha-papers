> Machine translation (fr) of "Agentic Reward Modeling for Medical Reasoning" by Hang Zhang, Ruheng Wang, Yuelyu Ji, Min Gu Kwak, Xizhi Wu, Chenyu Li, Li Zhang, Wenqi Shi, Yifan Peng, Yanshan Wang, https://aclanthology.org/2026.findings-emnlp.766/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Modélisation de récompense agentique pour le raisonnement médical

Hang Zhang, Ruheng Wang, Yuelyu Ji, Min Gu Kwak, Xizhi Wu, Chenyu Li, Li Zhang, Wenqi Shi, Yifan Peng, Yanshan Wang

**Affiliations**  
Hang Zhang1, Ruheng Wang2, Yuelyu Ji1, Mingu Kwak1, Xizhi Wu1,  
Chenyu Li1, Li Zhang1, Wenqi Shi3, Yifan Peng4, Yanshan Wang1  
1University of Pittsburgh 2UT Southwestern Medical Center  
3Washington University in Saint Louis 4Weill Cornell Medicine  
Corresponding authors: , 

## Résumé

Les grands modèles de langage ont obtenu de bonnes performances sur les benchmarks de raisonnement médical, mais leur déploiement en milieu clinique nécessite une vérification rigoureuse pour assurer l'exactitude factuelle. Bien que les modèles de récompense offrent une approche évolutive pour la vérification des traces de raisonnement, les méthodes existantes présentent deux limitations : elles ne produisent que des valeurs de récompense scalaires sans justification explicite, et elles s'appuient sur une récupération en une seule passe qui exclut l'accès adaptatif aux connaissances au fur et à mesure que la vérification se déroule. Nous introduisons Med-TIV, un cadre agentique qui répond à ces limitations en entraînant des modèles de récompense médicaux à interroger de manière itérative des preuves médicales externes pendant l'évaluation. Notre approche combine la vérification augmentée par des outils avec un paradigme d'apprentissage par renforcement itératif qui ne nécessite qu'une supervision au niveau des traces, ainsi qu'un mécanisme de curriculum adaptatif qui ajuste dynamiquement la distribution des données d'entraînement. Sur quatre bancs d'essai de raisonnement médical, Med-TIV réalise des gains substantiels par rapport aux méthodes existantes, améliorant l'exactitude de MedQA de 23,5 % et celle de MedXpertQA de 32,0 % par rapport au générateur de base. De manière cruciale, Med-TIV démontre une réduction de 8 fois du budget d'échantillonnage par rapport aux références des modèles de récompense antérieurs. Ces résultats établissent que la modélisation médicale de récompense agentique offre une voie rigoureuse vers des systèmes de raisonnement médical plus fiables.

## 1 Introduction

Les grands modèles de langage (LLM) ont démontré des capacités remarquables en raisonnement médical, atteignant des performances compétitives sur les benchmarks de connaissances médicales (Ji et al., 2025; Xiao et al., 2026; Song et al., 2026). Au-delà des systèmes de questions-réponses statiques, les travaux récents ont de plus en plus exploré les agents médicaux basés sur les LLM qui interagissent avec les environnements cliniques par l'utilisation d'outils, le dialogue multi-tours et la prise de décision séquentielle (Schmidgall et al., 2024). À mesure que ces systèmes progressent vers un déploiement clinique autonome, le fait de garantir que chaque étape intermédiaire de raisonnement soit factuellement exacte et logiquement solide devient un goulot d'étranglement critique (Zhang et al., 2026; Wang et al., 2025, 2026b). Les juges basés sur la récompense offrent une approche passant à l'échelle pour ce défi, soutenant à la fois l'apprentissage par renforcement agentique et le passage à l'échelle à l'inférence par recherche (Snell et al., 2024). Ces juges vont des modèles de récompense de résultat (ORMs) fournissant une supervision au niveau des traces aux modèles de récompense de processus (PRMs) offrant un retour au niveau des étapes, et plus récemment aux juges génératifs qui produisent des critiques en langage naturel (Liu et al., 2025c; Xiong et al., 2025).

p01-01.png

Figure 1 : Comparaison des paradigmes de vérification du raisonnement médical. Les juges basés sur le texte s'appuient sur des connaissances paramétriques et peuvent valider un raisonnement erroné, tandis que les juges intégrant des outils récupèrent dynamiquement des preuves pour étayer leurs jugements.

Malgré leur efficacité, les juges basés sur des récompenses présentent des limitations fondamentales lorsqu'ils sont appliqués à des tâches de raisonnement clinique (Yun et al., 2025). Une préoccupation majeure est la prévalence des hallucinations dans les traces de critique, où les modèles de juge génèrent des évaluations plausibles mais factuellement incorrectes (Figure 1). Ce problème est particulièrement perceptible dans le domaine médical, où une vérification fiable exige de s’appuyer sur des preuves cliniques faisant autorité et des connaissances médicales établies. Des jugements non vérifiés pourraient entraîner la propagation de recommandations de diagnostic ou de traitement incorrectes. Les vérificateurs de raisonnement médical existants ne fournissent généralement que des signaux de récompense scalaire, offrant peu ou pas de justification pour leurs jugements et limitant ainsi l'interprétabilité (Jiang et al., 2025b). De plus, ces méthodes reposent souvent sur un pipeline de génération à enrichissement contextuel (RAG) statique, dans lequel un ensemble fixe de documents récupérés est préfixé au contexte et reste inchangé tout au long de l'évaluation (Yun et al., 2025). Une telle conception statique empêche la collecte adaptative et multi-tours de preuves et force le vérificateur à un budget de récupération fixe, limitant ainsi la scalabilité (Wang et al., 2026a).

Pour résoudre ces problèmes, nous proposons Med-TIV (Medical Tool-Integrated reasoning Verifier), un cadre d'apprentissage par renforcement agentique qui entraîne des vérificateurs basés sur LLM à récupérer activement des preuves médicales externes lors du jugement des traces de raisonnement. Med-TIV combine trois composantes clés : un paradigme de vérification augmenté d'outils pour la récupération dynamique de preuves à plusieurs tours ; une procédure itérative d'entraînement par RL qui améliore la capacité de vérification en utilisant uniquement une supervision au niveau des traces ; et une stratégie de curriculum adaptatif qui fait correspondre la difficulté de l'entraînement à la compétence évolutive du vérificateur. Contrairement aux pipelines RAG statiques qui conditionnent le modèle sur un ensemble fixe de documents récupérés, Med-TIV permet à la collecte de preuves de se dérouler de manière adaptative pendant la vérification, en fondant les jugements sur des connaissances médicales externes et en améliorant à la fois la fiabilité factuelle et l’interprétabilité (Ji et al., 2026; Xia et al., 2025). Plus largement, Med-TIV fournit un modèle de récompense basé sur les outils pour les agents de raisonnement médical. À mesure que les systèmes d'IA médicale passent des systèmes de questions-réponses statiques à des flux de travail autonomes et agentiques, de tels signaux de récompense fiables et interprétables deviennent un composant clé de l'environnement d'entraînement (Jiang et al., 2026b). En ce sens, Med-TIV offre une première instantiation d'un paradigme agent-pour-agent, où un vérificateur agentique sert de colonne vertébrale de récompense pour l'entraînement et le guidage des agents médicaux en aval.

Pour vérifier l'efficacité de Med-TIV, nous menons des expériences approfondies sur des bancs d'essai courants de raisonnement médical. Nos résultats démontrent que Med-TIV entraîne des vérificateurs médicaux forts : lorsqu'il guide la recherche en temps d'inférence pour un modèle générateur 7B, notre vérificateur entraîné obtient des améliorations relatives de 23,5% sur MedQA et de 32,0% sur MedXpertQA par rapport au modèle générateur seul. De plus, Med-TIV surpasse systématiquement les références existantes des modèles de récompense médicaux et dépasse les performances des modèles dont l'échelle est jusqu'à 4 fois plus grande. Notamment, Med-TIV démontre également un gain de 8 fois en efficacité d'échantillonnage par rapport aux approches antérieures basées sur la récompense, atteignant une exactitude équivalente avec substantiellement moins de traces de raisonnement échantillonnées lors de la recherche en temps de test.

Nos principales contributions sont les suivantes :

Nous proposons Med-TIV, un cadre qui reformule les modèles de récompense médicaux de simples évaluateurs passifs en vérificateurs actifs recherchant des preuves, qui récupèrent activement des connaissances médicales, critiquent les traces de raisonnement candidates et produisent des jugements de justesse fondés sur des preuves.

Nous introduisons un paradigme RL itératif avec adaptation de difficulté basée sur le curriculum qui améliore progressivement les capacités de vérification grâce à l'auto-bootstrapping, ne nécessitant qu'une supervision de niveau trace plutôt que des annotations expertes denses au niveau étape.

Nous caractérisons empiriquement comment les vérificateurs médicaux agentiques améliorent le raisonnement en temps d'inférence, montrant que Med-TIV se transfère à travers les modèles générateurs, bénéficie constamment de l'auto-cohérence guidée par le vérificateur et modifie le compromis entre efficacité d'échantillonnage et performance en égalant la performance du modèle de récompense précédent avec beaucoup moins de traces échantillonnées.

## 2 Préliminaires

## 2.1 Formulation du problème

Nous définissons la vérification du raisonnement médical comme la tâche d'évaluer la justesse d'une trace de raisonnement en plusieurs étapes générée en réponse à une question médicale. Formellement, étant donné une question médicale q ∈ Q et une trace de raisonnement en plusieurs étapes τ = (s<sub>1</sub>, s<sub>2</sub>,..., s<sub>m</sub>) à partir d'un modèle générateur, où s<sub>i</sub> désigne la i-ème étape de raisonnement, un modèle vérificateur détermine si τ contient des erreurs. Nous formulons ce problème comme une classification binaire, où le vérificateur Vθ(q, τ) produit un jugement ℓ ∈ {0, 1}, où ℓ = 1 indique une trace de raisonnement sans erreur, et ℓ = 0 indique la présence d'une ou plusieurs erreurs. Contrairement aux modèles de récompense scalaire qui produisent des scores continus, nous adoptons un paradigme de juge génératif dans lequel le vérificateur produit un jugement discret accompagné d'une trace de critique détaillée qui fournit une justification structurée de la décision.

## 2.2 Vérificateur de raisonnement augmenté par outils

En suivant les travaux antérieurs (Jin et al., 2025), nous étendons le vérificateur avec un accès à un moteur de recherche externe E qui récupère les k documents les mieux classés à partir d'un corpus médical sélectionné (voir §A.2 pour plus de détails). Les documents récupérés sont ajoutés mot à mot au contexte du vérificateur. Étant donné une instance de vérification (q, τ), le vérificateur construit une trajectoire de vérification itérative. À l'étape k, la trajectoire est représentée par :

p03-01.png

où r<sub>i</sub> désigne une étape de raisonnement en langage naturel analysant le contenu médical, a<sub>i</sub> est une requête de recherche formulée pour récupérer des connaissances médicales pertinentes, et o<sub>i</sub> = E(a<sub>i</sub>) représente les documents récupérés. Le processus de vérification itératif est défini comme :

p03-02.png

où ⊕ désigne la concaténation de séquences. Ce processus se poursuit jusqu'à ce que le vérificateur produise un jugement final ℓ ∼ Vθ(q, τ, t<sub>T</sub> ) à l'étape terminale T. En permettant plusieurs exécutions d'outils, le vérificateur récupère dynamiquement les connaissances médicales nécessaires pour vérifier des affirmations spécifiques dans la trace de raisonnement. Le tableau 4 dans la section §A.4 montre l'instruction explicite utilisée dans nos expériences.

## 2.3 Recherche en temps de test

Les stratégies de recherche en temps de test améliorent les performances de raisonnement en s'appuyant sur des modèles de récompense pour évaluer et sélectionner parmi plusieurs solutions candidates (Shi et al., 2024). Étant donné un modèle générateur figé π<sub>gen</sub> et une question q, nous échantillonnons d'abord N traces de raisonnement indépendantes :

p03-03.png

Un vérificateur entraîné Vθ note ensuite chaque trace candidate, et la sortie finale est sélectionnée en fonction de ces scores. Les stratégies de sélection courantes incluent l'échantillonnage Best-of-N, qui sélectionne la trace ayant le score le plus élevé:

p03-04.png

et la vérification par vote majoritaire, où les traces candidates sont d'abord filtrées par le vérificateur et la réponse finale est déterminée par consensus parmi les traces vérifiées. Med-TIV entraîne un tel vérificateur plug-in qui fournit des évaluations fondées sur l'outil et qui peuvent être utilisées pour augmenter la prise de décision pour tout modèle générateur figé au moment de l'inférence.

## 3 Vérificateur de raisonnement médical intégré aux outils

Med-TIV est un cadre de vérification agentique qui entraîne des modèles à exploiter des bases de connaissances externes pour vérifier si une trace de raisonnement médical donnée contient des erreurs. Nous adoptons une approche d'entraînement itérative basée sur l'apprentissage par curriculum dynamique, qui ne nécessite aucune supervision experte fine au niveau des étapes et qui s'entraîne uniquement par le biais de plusieurs rounds d'apprentissage par renforcement (Figure 2). Nous décrivons ensuite en détail la procédure d'entraînement de Med-TIV.

## 3.1 Apprentissage par renforcement intégré à des outils avec récompenses vérifiables

Construction de données. Toutes les données d'entraînement à travers les itérations sont dérivées de l'ensemble de données Med-PRM open-source. Chaque instance originale consiste en un tuple (q, τ, ℓ<sub>step</sub>, ℓtrace), où q est une question médicale, τ est une trace de raisonnement en plusieurs étapes, ℓ<sub>step</sub> désigne les étiquettes au niveau des étapes, et ℓ<sub>trace</sub> est une étiquette de justesse au niveau de la trace.

À chaque itération d'entraînement, nous n'utilisons que le triplet (q, τ, ℓ<sub>trace</sub>) avec des étiquettes de niveau de trace annotées par des humains. Les étiquettes de niveau d'étape ℓ<sub>step</sub> sont intentionnellement exclues, car Med-TIV est conçu pour améliorer les performances de vérification sans s'appuyer sur une supervision fine. Pour chaque itération d'entraînement, nous fixons le budget de données d'entraînement à 20K instances et imposons une distribution équilibrée des étiquettes entre les traces de raisonnement correctes (ℓ<sub>trace</sub> = 1) et incorrectes (ℓ<sub>trace</sub> = 0).

Algorithme. Nous utilisons le Dr. GRPO (Liu et al., 2025b) comme algorithme d'apprentissage par renforcement pour l'entraînement du vérificateur. Étant donné une instance de vérification (q<sub>i</sub>, τ<sub>i</sub>), nous échantillonnons un groupe de G trajectoires de vérification {o<sub>i</sub>}<sup>G</sup><sub>i=1</sub> à partir de la politique actuelle πθ. Chaque trajectoire o<sub>i</sub> = (o<sub>i</sub><sup>1</sup>,..., o<sub>i</sub><sup>|o<sub>i</sub>|</sup>) se compose de jetons de raisonnement, de requêtes de recherche, de documents récupérés et d'un jugement final. L'objectif est :

p03-05.png

p04-01.png

Figure 2 : Aperçu de Med-TIV. À gauche : la vérification intégrée aux outils analyse de manière itérative les traces de raisonnement, formule des requêtes de recherche et récupère des preuves médicales avant de produire des jugements de justesse. Au milieu : la formulation de curriculum filtre les instances triviales et impossibles, ne conservant que les cas limites pour l'entraînement par renforcement. À droite : au moment de l'inférence, le vérificateur évalue les traces de raisonnement médical candidates générées par un modèle figé et les réponses finales sont sélectionnées via une auto-cohérence pondérée.

où r<sup>t</sup><sub>i</sub> = π<sub>θ</sub>(o<sup>t</sup><sub>i</sub>|q,o<sup><t</sup><sub>i</sub>) / π<sub>θold</sub>(o<sup>t</sup><sub>i</sub>|q,o<sup><t</sup><sub>i</sub>), q = (q, τ) désigne l'invite d'entrée contenant la question et la trace de raisonnement, o<sup><t</sup><sub>i</sub> représente les tokens précédemment générés, et ϵ<sub>l</sub> et ϵ<sub>h</sub> sont les paramètres de clipping. Le terme d'avantage Â<sup>t</sup><sub>i</sub> est défini comme :

p04-02.png

Conceptions de récompenses. Pour faciliter l'apprentissage par renforcement multi-tours avec exécution d'outils, nous concevons une récompense structurée R = R<sub>c</sub> × Rf qui combine une récompense de justesse R<sub>c</sub>, qui mesure l'alignement entre le jugement du vérificateur et l'étiquette de vérité terrain, et une récompense de format R<sub>f</sub>, qui impose le respect du format de sortie structuré. La formulation détaillée de la récompense est fournie dans §A.5.

## 3.2 Stratégies d'entraînement

Formulation d'un curriculum adaptatif. Un défi central dans l'apprentissage par renforcement pour la vérification est de s'assurer que les données d'entraînement restent appropriément calibrées par rapport à la capacité évolutive du modèle. Les cas qui sont trivialement faciles ou impossiblement difficiles produisent un signal d'apprentissage minimal, car les gradients de politique résultants approchent de zéro. Pour résoudre ce problème, nous adoptons un mécanisme de formulation de curriculum conscient du modèle qui adapte dynamiquement la distribution des tâches à chaque itération d'entraînement.

Concrètement, avant chaque itération t, nous effectuons un filtrage en ligne sur le lot échantillonné B<sub>t</sub> pour construire un ensemble d'entraînement efficace D<sub>t</sub> :

Ici, pour chaque instance candidate (q, τ, ℓ) ∈ B<sub>t</sub>, nous échantillonnons G trajectoires de vérification {o<sup>(g)</sup>}<sup>G</sup><sub>g=1</sub> à partir de la politique actuelle π<sub>θt</sub>. Nous calculons ensuite les récompenses correspondantes {r<sup>(g)</sup>}<sup>G</sup><sub>g=1</sub>. Enfin, nous ne conservons que les cas où deux récompenses sont différentes, c'est-à-dire que la variance des récompenses est non nulle (Khatri et al., 2026).

p04-03.png

Ce critère élimine les invites où le modèle réussit ou échoue systématiquement sur toutes les trajectoires échantillonnées. En filtrant ces instances à gradient nul, l'optimisation se concentre sur les cas limites de décision où le vérificateur présente une incertitude.

Pour maintenir un budget d'apprentissage fixe par itération, nous rééchantillonnons de manière itérative des instances supplémentaires du pool étiqueté B et appliquons le même critère de filtrage jusqu'à ce que |D<sub>t</sub>| = 20K. Ce curriculum dynamique évolue naturellement au fil des itérations à mesure que le vérificateur s'améliore, éliminant ainsi la nécessité de programmes de difficulté conçus manuellement.

Entraînement itératif via auto-amorçage. Nous adoptons une approche d'apprentissage itératif qui améliore progressivement les capacités de vérification à travers de multiples cycles de RL. Contrairement aux travaux antérieurs qui alternent entre échantillonnage par rejet, ajustement fin supervisé (SFT) et RL (Xu et al., 2026), notre approche fonctionne entièrement par RL itératif, suivant le paradigme RL-Zero où le modèle renforce ses capacités de vérification sans nécessiter de démonstrations expertes denses au niveau du tour de dialogue pour un démarrage à froid.

Algorithme 1 Entraînement itératif d'un vérificateur de raisonnement médical intégré à des outils

p05-01.png

En partant du modèle de base π<sub>θ0</sub>, nous effectuons T<sub>max</sub> itérations. Chaque itération se compose de trois étapes:

p05-02.png

Chaque itération tire un nouveau lot B<sub>t</sub> du pool annoté D avec des étiquettes de niveau trace, assurant une distribution équilibrée des traces de raisonnement correctes et incorrectes. Le filtrage par curriculum construit ensuite l'ensemble d'entraînement D<sub>t</sub> comme décrit ci-dessus, et l'optimisation RL met à jour la politique en fonction de la récompense structurée. Nous résumons la procédure globale d'entraînement dans l'Algorithme 1.

## 4 Expériences

## 4.1 Configuration expérimentale

Bancs d'essai d'évaluation. Nous avons évalué Med-TIV sur quatre bancs d'essai open source de systèmes de questions-réponses médicaux : MedQA (Jin et al., 2021), MedMCQA (Pal et al., 2022), MMLU-Med (Hendrycks et al., 2020), et MedXpertQA (Zuo et al., 2025), en utilisant l'exactitude comme métrique d'évaluation. Ces bancs d'essai évaluent collectivement la capacité du vérificateur à distinguer le raisonnement correct du raisonnement erroné à travers différents niveaux de difficulté et sous-domaines médicaux. Des descriptions détaillées des bancs d'essai se trouvent au §C.1.

Détails de mise en œuvre. Nous avons entraîné des vérificateurs en utilisant deux modèles de base légers : Llama3.1-8B et Qwen2.5-7B, avec Llama3.1-8B comme modèle par défaut pour le rapport des résultats. Tout l'entraînement a été réalisé en utilisant le cadre VeRL-Tool (Jiang et al., 2025a). Les hyperparamètres détaillés sont présentés à l'annexe A.1. Toutes les expériences ont été menées sur 4 GPU NVIDIA H100 avec 80 Go de mémoire. En raison des contraintes de calcul, nous limitons le nombre maximal d'itérations RL à T<sub>max</sub> = 2 et nous fixons la taille du groupe pour la formulation du curriculum (Section 3.2) à G = 8.

Pour l'inférence, nous avons utilisé les hyperparamètres d'échantillonnage par défaut pour tous les modèles. Dans les expériences de recherche guidée par récompense, sauf indication contraire, nous avons utilisé Qwen2.5-7B comme générateur figé et échantillonné jusqu'à 32 traces de raisonnement candidates par question. Nous avons appliqué Hard-Weighted Self-Consistency comme stratégie de recherche par défaut au moment du test. Sauf indication contraire, tous les résultats rapportés sont calculés en moyenne sur trois essais d'inférence indépendants.

Références. Nous avons comparé Med-TIV par rapport à deux groupes de référence. 1) : LLMs prêts à l'emploi : GPT-4o-mini (Hurst et al., 2024), Gemini-2.0-Flash, série DeepSeek-R1 (Guo et al., 2025), série Qwen2.5 (Qwen, 2025), Llama3.1 (Grattafiori et al., 2024), AlphaMed (Liu et al., 2025a), UltraMedical (Zhang et al., 2024), et HuatuoGPT-o1 (Chen et al., 2024). 2) : Modèles de Récompense spécialisés dans le domaine médical : MedS3 (Jiang et al., 2025b) et Med-PRM (Yun et al., 2025). Des descriptions détaillées de chaque modèle de récompense de référence sont présentées dans la section §A.3.

Stratégies de recherche en temps de test. Nous avons évalué trois stratégies de recherche en temps de test qui exploitent Med-TIV pour améliorer les performances de raisonnement des générateurs gelés. Étant donné une trace de raisonnement τ = (s<sub>1</sub>, s<sub>2</sub>,..., s<sub>K</sub>) avec K étapes, notre vérificateur assigne un score de confiance r<sub>τ</sub> ∈ [0, 1] pour la trace entière, défini comme la probabilité softmax du jeton 1 sur les logits des jetons 1 et 0.

Best-of-N. Étant donné une question q, nous avons échantillonné N traces candidates {τ<sup>(j)</sup>}<sup>N</sup><sub>j=1</sub> à partir du générateur et sélectionné la trace avec le score de confiance le plus élevé du vérificateur :

p06-02.png

Auto-cohérence à pondération dure. Nous avons d'abord filtré les traces par le jugement binaire du vérificateur, en gardant uniquement celles étiquetées correctes (Vθ(q, τ) = 1). Parmi les traces filtrées, nous avons appliqué le vote majoritaire pour déterminer la réponse finale:

p06-03.png

Auto-cohérence à pondération douce. Au lieu d'un filtrage binaire, nous avons pondéré le vote de chaque trace par le score de confiance du vérificateur :

p06-04.png

Tableau 1 : Principaux résultats d'évaluation sur les bancs d'essai de raisonnement médical. Nous rapportons l'exactitude (%) sur MedQA, MedMCQA, MMLU-Med et MedXpertQA. Les chiffres en gras indiquent les meilleurs résultats parmi le groupe des modèles de récompense. ✓ : Le vérificateur prend en charge les outils externes pour le jugement ; ✗ : Le vérificateur ne prend pas en charge les outils externes pour le jugement.

p06-01.png

## 4.2 Principaux résultats

Le tableau 1 présente les principaux résultats sur quatre bancs d'essai de raisonnement médical. Les modèles entraînés avec Med-TIV surpassent constamment les références existantes sur tous les bancs d'essai. Plus précisément, sous recherche guidée utilisant un vérificateur entraîné avec Med-TIV, Qwen2.5-7B atteint des exactitudes de 75,26 % sur MedQA, 64,70 % sur MedMCQA, 85,58 % sur MMLU-Med et 16,04 % sur MedXpertQA, donnant une exactitude moyenne de 60,40 %. Notamment, Med-TIV permet à ce générateur de 7B de rivaliser avec des modèles considérablement plus grands, dépassant même les performances de base de Qwen2.5-32B malgré l'utilisation d'un générateur environ 4 fois plus petit. Comparé aux modèles de raisonnement médical spécialisés dans le domaine de taille similaire, Med-TIV surpasse HuatuoGPT-o1-8B et UltraMedical-8B de 3,07 % et 2,60 % sur MedQA, respectivement, démontrant l'efficacité de notre vérification avec outils intégrés. L'analyse de cas dans §D illustre davantage comment Med-TIV identifie les erreurs de raisonnement subtiles.

## 4.3 Analyse

Nous avons effectué une série d'analyses pour étudier les principales questions de recherche concernant notre cadre proposé. En outre, nous fournissons des évaluations complémentaires dans §B, couvrant la classification de vérification directe (§B.1), le diagnostic clinique ouvert (§B.2) et une ablation sur RL et l'intégration d'outils (§B.3).

p07-01.png

Figure 3 : Analyse du « passage à l'échelle » au moment du test sur trois bancs d'essai de raisonnement médical. Chaque graphique montre l'exactitude en fonction du budget d'échantillonnage N ∈ {1, 2, 4, 8, 16, 32} pour quatre références. Med-TIV surpasse systématiquement les références pour tous les budgets d'échantillonnage et bancs d'essai.

Q1 : Med-TIV se généralise-t-il à différents modèles de générateur ? Pour évaluer la généralisabilité du vérificateur entraîné, nous avons appliqué Med-TIV pour guider la recherche en temps de test à travers des modèles de générateur de tailles et de capacités variables. Comme l'indique le tableau 2, lorsque Qwen2.5-7B est utilisé comme générateur, l'auto-cohérence pondérée dure produit une amélioration relative de 23,5 % par rapport à l'exactitude à échantillon unique du modèle de base, dépassant considérablement le gain de 12,2 % obtenu par l'auto-cohérence standard. Notamment, le modèle AlphaMed-7B, spécialisé dans le domaine, bénéficie également du guidage du vérificateur avec une amélioration relative de 6,5 %, indiquant que notre vérificateur fournit des capacités de vérification complémentaires au-delà de l'ajustement fin spécifique au domaine. Les améliorations s'étendent également aux modèles plus grands: Qwen2.5-32B réalise un gain relatif de 3,8% pendant la recherche en temps de test, démontrant qu'un vérificateur 8B léger peut guider efficacement les modèles qui sont significativement plus grands que lui-même. Cette généralisation inter-échelles suggère que Med-TIV apprend des schémas de vérification transférables plutôt que de faire du surapprentissage sur des caractéristiques spécifiques du générateur.

Q2 : Comment les différentes stratégies de recherche en temps de test se comparent-elles sous Med-TIV ? Nous comparons ensuite systématiquement différentes stratégies de recherche en temps de test sous la direction du vérificateur afin d'identifier l'approche la plus efficace pour exploiter les signaux de vérification. Comme le montre le tableau 2, l'auto-cohérence pondérée dure atteint systématiquement la plus haute exactitude pour tous les générateurs, suivie de l'auto-cohérence pondérée douce et de la sélection du meilleur parmi N. Sur Qwen2.5-7B, l'auto-cohérence avec pondération dure surpasse Best-of-N de 3 % en exactitude absolue, ce qui suggère que le vote majoritaire parmi les traces vérifiées fournit une sélection de réponses plus robuste que le simple choix de la trace individuelle la plus fiable.

Tableau 2 : Améliorations de performance obtenues en utilisant Med-TIV comme vérificateur sur MedQA. Pour chaque modèle générateur, la première ligne indique l'exactitude sur un seul échantillon de trace par question.

p07-02.png

Q3: Med-TIV peut-il réduire le budget d'échantillonnage nécessaire pour atteindre des performances de pointe par rapport aux niveaux de référence existants? Ensuite, nous avons étudié comment la performance de vérification évolue avec le budget d'échantillonnage, une considération cruciale pour le déploiement sous des contraintes computationnelles variables. Comme le montre la Figure 3, Med-TIV offre un avantage d'efficacité substantiel par rapport aux modèles de récompense médicaux existants sur les trois bancs d'essai. En particulier, Med-TIV égale les performances des lignes de base en utilisant seulement 4 échantillons, alors que les lignes de base nécessitent 32 échantillons, ce qui représente une réduction de 8 fois du budget d'échantillonnage. Sur MedQA, Med-TIV atteint une exactitude de 72,1 % pour N = 4, tandis que Med-PRM nécessite le budget complet N = 32 pour atteindre une exactitude de 70,0 %. Puisque le nombre de traces de générateur échantillonnées évolue approximativement de manière linéaire avec le coût d'inférence côté générateur, cela correspond à une réduction de 8 fois du budget d'échantillonnage du générateur. Nous soulignons qu'il s'agit d'un gain d'efficacité d'échantillonnage côté générateur plutôt que d'une réduction complète du calcul de bout en bout, car la génération par le vérificateur, les appels de récupération et le traitement du contexte récupéré contribuent également à la latence totale du système. Nous analysons davantage la longueur de génération côté vérificateur dans l'Appendice B.5.

p08-01.png

Figure 4 : Ablation sur la sélection du modèle de base et les itérations d'entraînement.

Q4: Med-TIV se généralise-t-il sur différents modèles de base? Pour évaluer la généralité de notre cadre proposé, nous avons comparé les performances de vérification en utilisant deux squelettes de vérificateur distincts : Llama3.1-8B et Qwen2.5-7B. Comme le montre la Figure 4, les deux squelettes atteignent de fortes performances après deux itérations d'entraînement. Llama3.1-8B surpasse constamment Qwen2.5-7B d'environ 3,5 % d'exactitude absolue sur MedQA, atteignant 75,86 % contre 72,35 % après 2 itérations d'entraînement. Les gains de performance parallèles observés sur les deux modèles indiquent que Med-TIV est agnostique aux architectures de squelette.

Q5 : Quel est l’impact de l’apprentissage itératif? La figure 4 présente des résultats d'ablation examinant l'impact de l'entraînement itératif avec une formulation de curriculum adaptatif. La précision de Llama3.1-8B passe de 60,96 % à 75,26 % après l'itération 1, avec des gains marginaux jusqu'à 75,86 % à l'itération 2. Qwen2.5-7B suit un schéma similaire, atteignant 72,35 % après deux itérations. La convergence rapide suggère que la majorité de la capacité de vérification est acquise dans le premier tour, avec des itérations ultérieures affinant les cas limites.

## 5 Travaux connexes

Modèles de raisonnement médical. L'application des grands modèles de langage au raisonnement médical a attiré une attention considérable. Les premiers efforts se sont concentrés sur le prétraînement adaptatif au domaine et l'ajustement par instructions sur des corpus médicaux (Wu et al., 2024; Singhal et al., 2025; Chen et al., 2023). Des travaux plus récents ont exploré les modèles médicaux améliorés par le raisonnement. HuatuoGPT-o1 (Chen et al., 2024) intègre le raisonnement en chaîne de pensée avec des mécanismes de vérification, et UltraMedical (Zhang et al., 2024) combine des données d'instructions de haute qualité avec une optimisation des préférences. AlphaMed (Liu et al., 2025a) utilise le RL pour améliorer les capacités de raisonnement médical. Malgré ces avancées, la plupart des approches existantes se concentrent sur l'amélioration du modèle de générateur lui-même, alors que notre travail aborde le problème complémentaire de l'entraînement d'un vérificateur plug-and-play qui peut améliorer n'importe quel générateur gelé grâce à la recherche en temps de test.

Modèles de récompense et de jugement assistés par outils. Les juges standard basés sur LLM fonctionnent généralement comme des noteurs passifs limités par des connaissances paramétriques. Des travaux récents abordent ce problème par le biais de la modélisation de la récompense agentique, en équipant les vérificateurs d'outils exécutables. Themis (Li et al., 2024) a établi le cadre fondamental en permettant l'accès aux calculatrices, aux moteurs de recherche et aux bases de connaissances grâce à des traces d'appels d'outils structurées. TIR-Judge (Xu et al., 2026) a fait progresser ce paradigme dans le domaine général en intégrant l'exécution de code pour juger des paires de réponses. TIM-PRM (Kuang et al., 2025) a introduit des requêtes d'outils indépendantes pour la vérification multimodale afin d'éliminer le biais de confirmation. Le concept s'est davantage étendu au paradigme Agent-as-a-Judge (You et al., 2026), qui emploie la planification dynamique, l'augmentation d'outils et la coordination multi-agents pour décomposer des tâches d'évaluation complexes. Notre travail instancie ce paradigme agentique dans le domaine médical, allant au-delà de la récupération statique à la vérification clinique itérative et fondée sur des preuves.

## 6 Conclusion

Nous avons présenté Med-TIV, un cadre de RL agentique pour la modélisation de la récompense médicale. Notre approche répond aux limitations clés des modèles de récompenses médicales existants en offrant des traces de critique explicites et en permettant la récupération dynamique de connaissances pendant la vérification. Des évaluations empiriques sur quatre repères de raisonnement médical démontrent que Med-TIV surpasse considérablement les approches précédentes. Plus largement, Med-TIV introduit un paradigme général pour la construction de systèmes de récompenses agentiques qui peut être étendu à d'autres domaines à enjeux élevés nécessitant une évaluation fondée sur des preuves.

## Limites

Bien que Med-TIV démontre des améliorations substantielles par rapport aux approches existantes de vérification du raisonnement médical, plusieurs limitations méritent d'être discutées et suggèrent des pistes pour les recherches futures.

Supervision du processus. Notre paradigme d'entraînement actuel repose uniquement sur des récompenses de résultat au niveau des traces, ne fournissant aucune supervision sur les comportements de vérification intermédiaires tels que quand rechercher, quelles requêtes formuler, ou comment intégrer les preuves récupérées. Bien que cette conception élimine le besoin d'annotations coûteuses au niveau des étapes, elle peut conduire à des schémas de recherche sous-optimaux ou à des opérations de récupération redondantes. Les travaux futurs pourraient explorer la supervision de la tâche de vérification elle-même, ou tirer parti de techniques telles que le clonage du comportement de recherche à partir de modèles plus puissants pour fournir des signaux d'optimisation plus denses.

Corpus de récupération et couverture des outils. L'exactitude de vérification de Med-TIV est intrinsèquement limitée par la couverture et la qualité du corpus médical sous-jacent. Notre système de récupération indexe des documents provenant des résumés PubMed et des manuels de médecine, ce qui offre une large couverture des connaissances médicales établies mais peut manquer de découvertes récentes, d'informations sur les maladies rares ou de directives cliniques spécifiques à une région. La vérification des traces de raisonnement impliquant des traitements de pointe ou des sous-spécialités très spécialisées peut être limitée par les lacunes du corpus. En outre, la mise en œuvre actuelle utilise la récupération de texte comme seul outil externe et n'intègre pas encore d'outils structurés d'aide à la décision clinique tels que des vérificateurs d'interactions médicamenteuses, des calculateurs de dosage, des modules de référence de laboratoire ou des moteurs de lignes directrices. Ces outils peuvent être intégrés sous la même interface action–observation utilisée par Med-TIV, mais l'évaluation de telles extensions nécessite une validation clinique dédiée et est laissée pour les travaux futurs.

Portée linguistique et thématique. Tout l'entraînement et l'évaluation sont réalisés sur des bancs d'essai de raisonnement médical en anglais. La généralisation de Med-TIV au contenu médical multilingue ou aux traditions médicales non occidentales reste inexplorée. De plus, bien que nos benchmarks couvrent plusieurs sous-domaines médicaux, certains domaines spécialisés tels que la génomique, l’interprétation radiologique et la planification chirurgicale peuvent nécessiter des corpus de récupération adaptés au domaine pour une performance de vérification optimale.

## Déclaration éthique

Med-TIV est un outil de recherche pour vérifier les traces de raisonnement médical et n'est pas destiné à la prise de décision clinique directe. Toutes les données d'entraînement et d'évaluation sont dérivées de bancs d'essai publics, anonymisés et ne contenant aucune information médicale protégée. L'utilisation d'artefacts existants est conforme aux fins prévues. Bien que Med-TIV améliore l'ancrage factuel grâce à la récupération de preuves, il reste sensible aux erreurs dues aux lacunes du corpus ou aux échecs de récupération. Toute application en aval dans les milieux de soins de santé nécessiterait une validation rigoureuse, une approbation réglementaire et une supervision humaine appropriée.

## Utilisation d’assistants d’IA.

Nous avons utilisé des assistants d'écriture IA uniquement pour le polissage du langage et la vérification de la grammaire. Toutes les affirmations scientifiques, les expériences, les analyses et les décisions de rédaction finale ont été prises et vérifiées par les auteurs.

## Remerciements

Cette étude a été soutenue par les National Institutes of Health sous le numéro de subvention UG3TR005954, R01LM014573 et R01LM014306.

## Notes

1 Le code est disponible à https://github.com/PittNAIL/med-tiv

2 Le jeu de données est disponible à l'adresse https://huggingface.co/datasets/dmis-lab/llama-3.1-medprm-reward-training-set

## Références

Junying Chen, Zhenyang Cai, Ke Ji, Xidong Wang, Wanlong Liu, Rongsheng Wang, Jianye Hou, and Benyou Wang. 2024. Huatuogpt-o1, towards medical complex reasoning with llms. arXiv preprint arXiv:2412.18925.

Zeming Chen, Alejandro Hernández Cano, Angelika Romanou, Antoine Bonnet, Kyle Matoba, Francesco Salvi, Matteo Pagliardini, Simin Fan, Andreas Köpf, Amirkeivan Mohtashami, and 1 others. 2023. Meditron-70b: Scaling medical pretraining for large language models. arXiv preprint arXiv:2311.16079.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, and 1 others. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Peiyi Wang, Qihao Zhu, Runxin Xu, Ruoyu Zhang, Shirong Ma, Xiao Bi, and 1 others. 2025. Deepseek-r1 incentivizes reasoning in llms through reinforcement learning. Nature, 645(8081):633–638.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. arXiv preprint arXiv:2009.03300.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Y. Ji, W. Ma, S. Sivarajkumar, and 1 others. 2025. Mitigating the risk of health inequity exacerbated by large language models. npj Digital Medicine, 8:246.

Yuelyu Ji, Hang Zhang, and Yanshan Wang. 2026. Bias evaluation and mitigation in retrieval-augmented medical question-answering systems. In AMIA Annual Symposium Proceedings, volume 2025, page 526.

Dongfu Jiang, Yi Lu, Zhuofeng Li, Zhiheng Lyu, Ping Nie, Haozhe Wang, Alex Su, Hui Chen, Kai Zou, Chao Du, and 1 others. 2025a. Verltool: Towards holistic agentic reinforcement learning with tool use. arXiv preprint arXiv:2509.01055.

Pengcheng Jiang, Xueqiang Xu, Jiacheng Lin, Jinfeng Xiao, Zifeng Wang, Jimeng Sun, and Jiawei Han. 2025b. s3: You don't need that much data to train a search agent via rl. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 21610–21628.

Shuyang Jiang, Yusheng Liao, Zhe Chen, Ya Zhang, Yanfeng Wang, and Yu Wang. 2026a. Meds3 : Towards medical slow thinking with self-evolved soft dual-sided process supervision. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 40, pages 31319–31327.

Tanqiu Jiang, Yuhui Wang, Jiacheng Liang, and Ting Wang. 2026b. Agentlab: Benchmarking llm agents against long-horizon attacks. arXiv preprint arXiv:2602.16901.

Bowen Jin, Hansi Zeng, Zhenrui Yue, Jinsung Yoon, Sercan Arik, Dong Wang, Hamed Zamani, and Jiawei Han. 2025. Search-r1: Training llms to reason and leverage search engines with reinforcement learning. arXiv preprint arXiv:2503.09516.

Di Jin, Eileen Pan, Nassim Oufattole, Wei-Hung Weng, Hanyi Fang, and Peter Szolovits. 2021. What disease does this patient have? a large-scale open domain question answering dataset from medical exams. Applied Sciences, 11(14):6421.

Qiao Jin, Won Kim, Qingyu Chen, Donald C Comeau, Lana Yeganova, W John Wilbur, and Zhiyong Lu. 2023. Medcpt: Contrastive pre-trained transformers with large-scale pubmed search logs for zero-shot biomedical information retrieval. Bioinformatics, 39(11):btad651.

Devvrit Khatri, Lovish Madaan, Rishabh Tiwari, Rachit Bansal, Venkata Sai Surya Subramanyam Duvvuri, Manzil Zaheer, Inderjit Dhillon, David Brandfonbrener, and Rishabh Agarwal. 2026. The art of scaling reinforcement learning compute for llms. In International Conference on Learning Representations, volume 2026, pages 72438–72467.

Peng Kuang, Xiangxiang Wang, Wentao Liu, Jian Dong, and Kaidi Xu. 2025. Tim-prm: Verifying multimodal reasoning with tool-integrated prm. arXiv preprint arXiv:2511.22998.

Lei Li, Yekun Chai, Shuohuan Wang, Yu Sun, Hao Tian, Ningyu Zhang, and 1 others. 2024. Tool-augmented reward modeling. In International Conference on Learning Representations, volume 2024, pages 18129–18156.

Che Liu, Haozhe Wang, Jiazhen Pan, Zhongwei Wan, Yong Dai, Fangzhen Lin, Wenjia Bai, Daniel Rueckert, and Rossella Arcucci. 2025a. Beyond distillation: Pushing the limits of medical llm reasoning with minimalist rule-based rl. arXiv preprint arXiv:2505.17952.

Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. 2025b. Understanding r1-zero-like training: A critical perspective. arXiv preprint arXiv:2503.20783.

Zijun Liu, Peiyi Wang, Runxin Xu, Shirong Ma, Chong Ruan, Peng Li, Yang Liu, and Yu Wu. 2025c. Inference-time scaling for generalist reward modeling. arXiv preprint arXiv:2504.02495.

Ankit Pal, Logesh Kumar Umapathi, and Malaikannan Sankarasubbu. 2022. Medmcqa: A large-scale multi-subject multi-choice dataset for medical domain question answering. In Conference on health, inference, and learning, pages 248–260. PMLR.

Qwen. 2025. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Samuel Schmidgall, Rojin Ziaei, Carl Harris, Eduardo Reis, Jeffrey Jopling, and Michael Moor. 2024. Agentclinic: a multimodal agent benchmark to evaluate ai in simulated clinical environments. arXiv preprint arXiv:2405.07960.

Wenqi Shi, Ran Xu, Yuchen Zhuang, Yue Yu, Haotian Sun, Hang Wu, Carl Yang, and May Dongmei Wang. 2024. Medadapter: Efficient test-time adaptation of large language models towards medical reasoning. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 22294–22314.

K. Singhal, T. Tu, J. Gottweis, and 1 others. 2025. Toward expert-level medical question answering with large language models. Nature Medicine, 31:943–950.

Charlie Snell, Jaehoon Lee, Kelvin Xu, and Aviral Kumar. 2024. Scaling llm test-time compute optimally can be more effective than scaling model parameters. arXiv preprint arXiv:2408.03314.

Yun Song, Wenjia Zheng, Tiedan Chen, Ziyu Wang, Jiazhao Shi, and Yisong Chen. 2026. Deep neural network architectures for electrocardiogram classification: A comprehensive evaluation. arXiv preprint arXiv:2602.17701.

Kanlun Wang, Zhe Fu, Wangjiaxuan Xin, Lina Zhou, and Shashi Kiran Chandrappa. 2025. Digital voices of survival: From social media disclosures to support provisions for domestic violence victims. arXiv preprint arXiv:2509.12288.

Yuhui Wang, Changjiang Li, Guangke Chen, Jiacheng Liang, and Ting Wang. 2026a. Reasoning or retrieval? a study of answer attribution on large reasoning models. In International Conference on Learning Representations, volume 2026, pages 102235–102258.

Yuhui Wang, Rongyi Zhu, and Ting Wang. 2026b. Selfdestructive language models. In International Conference on Learning Representations, volume 2026, pages 15873–15899.

Chaoyi Wu, Weixiong Lin, Xiaoman Zhang, Ya Zhang, Weidi Xie, and Yanfeng Wang. 2024. Pmc-llama: toward building open-source language models for medicine. Journal of the American Medical Informatics Association, 31(9):1833–1843.

Chengxuan Xia, Qianye Wu, Sixuan Tian, and Yilun Hao. 2025. Parallelism meets adaptiveness: Scalable documents understanding in multi-agent llm systems. arXiv preprint arXiv:2507.17061.

Wanting Xiao, Junbo Jacob Lian, Kaichen Ouyang, Shaowei Gu, Zong Ke, Dedai Wei, Xinye Sha, Jiawei Wang, Shengwei Fu, Minyu Qiu, and Chaoyang Xu. 2026. Newton downhill optimizer with application to engineering optimization and breast cancer feature selection. Biomedical Signal Processing and Control, 117:109184.

Wei Xiong, Wenting Zhao, Weizhe Yuan, Olga Golovneva, Tong Zhang, Jason Weston, and Sainbayar Sukhbaatar. 2025. Stepwiser: Stepwise generative judges for wiser reasoning. arXiv preprint arXiv:2508.19229.

Ran Xu, Jingjing Chen, Jiayu Ye, Yu Wu, Jun Yan, Carl Yang, and Hongkun Yu. 2026. Incentivizing agentic reasoning in llm judges via tool-integrated reinforcement learning. In International Conference on Learning Representations, volume 2026, pages 156446–156468.

Runyang You, Hongru Cai, Caiqi Zhang, Qiancheng Xu, Meng Liu, Tiezheng Yu, Yongqi Li, and Wenjie Li. 2026. Agent-as-a-judge. arXiv preprint arXiv:2601.05111.

Jaehoon Yun, Jiwoong Sohn, Jungwoo Park, Hyunjae Kim, Xiangru Tang, Daniel Shao, Yong Hoe Koo, Ko Minhyeok, Qingyu Chen, Mark Gerstein, and 1 others. 2025. Med-prm: Medical reasoning models with stepwise, guideline-verified process rewards. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 16565–16582.

Hang Zhang, Qian Lou, and Yanshan Wang. 2026. Towards safe ai clinicians: A comprehensive study on large language model jailbreaking in healthcare. In AMIA Annual Symposium Proceedings, volume 2025, page 1519.

Kaiyan Zhang, Sihang Zeng, Ermo Hua, Ning Ding, Zhang-Ren Chen, Zhiyuan Ma, Haoxin Li, Ganqu Cui, Biqing Qi, Xuekai Zhu, and 1 others. 2024. Ultramedical: Building specialized generalists in biomedicine. Advances in Neural Information Processing Systems, 37:26045–26081.

Xuejiao Zhao, Siyan Liu, Su-Yin Yang, and Chunyan Miao. 2025. Medrag: Enhancing retrieval-augmented generation with knowledge graph-elicited reasoning for healthcare copilot. In Proceedings of the ACM on Web Conference 2025, pages 4442–4457.

Yuxin Zuo, Shang Qu, Yifei Li, Zhangren Chen, Xuekai Zhu, Ermo Hua, Kaiyan Zhang, Ning Ding, and Bowen Zhou. 2025. Medxpertqa: Benchmarking expert-level medical reasoning and understanding. arXiv preprint arXiv:2501.18362.

## Détails supplémentaires de la mise en œuvre

## A.1 Paramétrage des hyperparamètres

Le tableau 3 fournit des configurations d'hyperparamètres complètes pour l'entraînement Med-TIV dans les deux itérations. Nous maintenons des paramètres principalement cohérents entre les itérations afin d'isoler l'effet de l'entraînement itératif de l'ajustement des hyperparamètres.

## A.2 Configuration de récupération

Nous construisons notre infrastructure de récupération en utilisant une architecture de récupération dense optimisée pour les requêtes du domaine médical. Le corpus est dérivé de la collection MedRAG (Zhao et al., 2025), en combinant spécifiquement les sous-corpus PubMed et Textbooks en un index unifié. Le sous-ensemble PubMed contient environ 23,9 millions de résumés biomédicaux couvrant les publications de recherche, tandis que le sous-ensemble Textbooks inclut du contenu provenant de manuels médicaux standard couvrant la médecine clinique, la pharmacologie, la pathologie et les disciplines connexes. Après déduplication et filtrage de la qualité, le corpus combiné contient environ 24 millions d'extraits.

Tableau 3: Configurations d'hyperparamètres pour l'entraînement Med-TIV à travers les itérations.

p12-01.png

Nous utilisons MedCPT (Jin et al., 2023) comme notre encodeur de récupération dense, spécifiquement la variante encodeur de requête pour encoder les requêtes de recherche et l'encodeur d'article pour encoder les extraits de corpus. Les plongements de documents sont pré-calculés et stockés dans un index FAISS en utilisant la configuration Flat pour une exactitude de récupération maximale, répartis sur plusieurs GPU en utilisant la capacité de partitionnement GPU de FAISS pour permettre une recherche de similarité parallèle. Pour chaque requête de recherche, nous récupérons les 3 documents les plus pertinents pour l'entraînement et l'inférence.

## A.3 Configuration des références

Nous décrivons la configuration des lignes de base des modèles de récompense utilisés dans nos expériences. Pour Med-PRM, qui emploie la génération à enrichissement contextuel statique, nous l'équipons du même corpus de récupération, encodeur et paramètre top-k que notre cadre afin d'assurer une comparaison contrôlée. MedS3 ne prend pas en charge l'invocation d'outils externes et est donc évalué sans enrichissement contextuel. Pour l'extraction des scores de confiance et les hyperparamètres d'inférence, nous suivons les configurations spécifiées dans la publication originale de chaque référence.

## A.4 Modèle d'invite

Nous concevons un modèle d'invite structuré qui guide le vérificateur à travers un raisonnement systématique avec une syntaxe d'invocation d'outil explicite. L'invite complète est présentée dans le tableau 4.

## A.5 Détails de la conception de la récompense

Nous décrivons les deux composantes de récompense utilisées pour l'entraînement multi-tours du vérificateur.

Tableau 4 : Modèle de prompt.

p12-02.png

Récompense d'exactitude (R<sub>c</sub>). Ce composant mesure si le jugement du vérificateur s'aligne sur l'étiquette de la vérité terrain. Soit q = (q, τ) l'invite de vérification et ℓ ∈ {0, 1} l'étiquette de vérité terrain. Nous définissons:

où 1(·) est la fonction indicatrice et extract(o) analyse le jugement final à partir des balises <answer> dans la trajectoire générée o. Intuitivement, R<sub>c</sub> = 1 si la décision du vérificateur est correcte, et R<sub>c</sub> = 0 sinon.

p12-03.png

Récompense de format (R<sub>f</sub>). Pour assurer une utilisation fiable de l'outil et des résultats structurés, le vérificateur doit respecter un format prédéfini. Plus précisément, les étapes de raisonnement doivent être incluses dans les balises <think>, les requêtes de recherche dans les balises <search> et le jugement final dans les balises <answer>. Pour décourager les sorties dégénérées, nous pénalisons également l'utilisation excessive de balises. Plus précisément, R<sub>f</sub> = 1 si la sortie satisfait toutes les contraintes de formatage et ne contient pas plus de 10 paires de balises <answer>; R<sub>f</sub> = 0,25 si la sortie est correcte mais présente un débordement de balises; et R<sub>f</sub> = 0 sinon.

La récompense finale R est définie comme le produit des deux composantes:

p13-01.png

## B Expériences supplémentaires

Nous présentons des expériences supplémentaires évaluant Med-TIV au-delà du cadre fermé à choix multiples examiné dans le document principal. Ces expériences évaluent la généralisabilité de notre approche à travers quatre dimensions d'évaluation complémentaires: la classification de vérification directe dans B.1, le diagnostic clinique ouvert dans B.2 et une étude d'ablation démêlant les contributions de RL et l'intégration d'outils dans B.3.

## B.1 La vérification comme classification

Alors que les principales expériences évaluent les vérificateurs indirectement par leur impact sur l'exactitude de la recherche au moment du test, nous évaluons directement la capacité de chaque vérificateur à classer les traces de raisonnement comme correctes ou incorrectes. Pour chaque benchmark, nous utilisons les mêmes traces de générateur Qwen2.5-7B avec 32 échantillons par question et traitons la vérification comme une tâche de classification binaire. Nous rapportons quatre métriques de classification, y compris l'exactitude, le F1 de la classe d'erreur (Err-F1), le F1 de la classe correcte (Cor-F1) et le F1 macro (Mac-F1). Nous incluons l'auto-vérification Qwen2.5-7B (où le générateur juge ses propres traces sans outils externes) comme ligne de base supplémentaire.

Tableau 5 : Performance de la vérification en tant que classification, moyennée sur quatre bancs d'essai : MedQA, MedMCQA, MMLU-Med et MedXpertQA. Les meilleurs résultats par colonne sont indiqués en gras.

p13-02.png

Comme le montre le tableau 5, Med-TIV obtient les meilleures performances sur toutes les métriques, avec une exactitude moyenne de 71,94 % et un macro F1 de 66,49 %. Une distinction critique émerge dans l'équilibre entre la détection des erreurs et la reconnaissance des traces correctes. Med-PRM atteint un Err-F1 compétitif de 66,40 mais un Cor-F1 extrêmement faible de 35,59, ce qui indique un fort biais vers la classification de toutes les traces comme erronées; sur MedQA en particulier, sa précision de classe correcte, son rappel et son F1 s'effondrent tous à 0%. De même, MedS3 présente un Cor-F1 de seulement 26,33, reflétant le même mode d'échec de rejet par défaut. En revanche, Med-TIV maintient une performance équilibrée dans les deux classes, avec Err-F1 de 66,31 et Cor-F1 de 66,68, démontrant que la vérification intégrée à l'outil permet une évaluation véritablement discriminante plutôt qu'une stratégie de rejet par défaut. La référence Qwen-Self, malgré l'absence d'accès à des outils externes, surpasse à la fois MedS3 et Med-PRM en macro F1, suggérant que ces modèles de récompense spécialisés peuvent surajuster la détection d'erreurs au détriment de la reconnaissance du raisonnement valide.

## B.2 Diagnostic clinique ouvert

Pour évaluer Med-TIV au-delà des paramètres à choix multiples, nous menons des expériences sur AgentClinic-MedQA (Schmidgall et al., 2024), un benchmark de 214 cas de diagnostic clinique ouverts dérivés de scénarios OSCE (Objective Structured Clinical Examination). Chaque cas présente des informations détaillées sur le patient, y compris les données démographiques, les antécédents, les résultats de l'examen physique et les résultats des tests, ce qui oblige le modèle à produire un diagnostic libre plutôt que de choisir parmi des options prédéfinies.

Configuration. Nous échantillonnons 32 traces de raisonnement par cas à partir de Qwen2.5-7B en utilisant un prompt structuré qui suscite des prédictions de diagnostic. Nous utilisons le meilleur-de-N comme stratégie de recherche en temps de test pour toutes les lignes de base du modèle de récompense. L'auto-cohérence sert de ligne de base sans RM. Les diagnostics sélectionnés sont évalués par GPT-4o, qui effectue une correspondance sémantique en un seul passage par rapport au diagnostic de référence pour déterminer l'exactitude. Pour valider cette évaluation automatique, un expert du domaine a étiqueté 100 paires diagnostic prédit/diagnostic de référence échantillonnées aléatoirement de AgentClinic-MedQA. Les jugements de GPT-4o correspondaient aux étiquettes d'experts dans les 100 cas. Cet accord est cohérent avec la nature contrainte de la tâche de jugement, qui nécessite une correspondance d'équivalence sémantique entre les diagnostics prédits et les diagnostics de référence plutôt qu'une évaluation ouverte de la qualité clinique.

Comme le montre la Figure 5, Med-TIV atteint la plus haute exactitude de 64,95 % avec 139 cas correctement diagnostiqués, surpassant Self-Consistency à 63,55 %, MedS3 à 63,55 %, et Med-PRM à 61,21 %. Notamment, Med-PRM sous-performe même la référence Self-Consistency sans vérificateur, suggérant que le biais de détection d'erreur observé dans la §B.1 nuit aux performances dans des contextes ouverts où les diagnostics corrects doivent être activement reconnus plutôt que rejetés. En revanche, la capacité de vérification équilibrée de Med-TIV se transfère efficacement aux tâches de diagnostic en libre-forme, démontrant que les avantages de la vérification intégrée d'outils s'étendent au-delà du contexte à choix multiples fermé examiné dans l'article principal.

p14-01.png

Figure 5 : Exactitude du diagnostic ouvert (%) sur AgentClinic-MedQA.

## B.3 Impact du RL et de l'intégration des outils

Pour démêler les contributions individuelles de l'apprentissage par renforcement et de l'intégration d'outils à la performance globale de Med-TIV, nous avons mené une étude d'ablation comparant trois variantes sur deux générateurs distincts : (i) le modèle de base sans guidage du vérificateur, (ii) Med-TIV entraîné avec RL mais sans accès aux outils (RL-only), et (iii) le cadre complet Med-TIV combinant l'entraînement RL avec l'intégration des outils (RL + Tool). Pour la variante RL-only, le vérificateur est entraîné avec la même procédure itérative Dr.GRPO, mais le moteur de recherche est désactivé aussi bien pendant l'entraînement que l'inférence, forçant le vérificateur à s'appuyer uniquement sur des connaissances paramétriques.

Tableau 6 : Ablation sur le RL et l'intégration des outils.

p14-02.png

p14-03.png

Tableau 7 : Évaluation au niveau des preuves sur les trajectoires de vérification de MedQA.

Le tableau 6 met en évidence les doubles avantages de notre cadre pour deux générateurs. L'entraînement par renforcement (RL) est à l'origine du gain principal, augmentant l'exactitude de MedQA de Qwen2.5-7B de 8,64 %, confirmant que le vérificateur internalise efficacement les schémas de raisonnement. L'intégration des outils fournit un gain secondaire critique, élevant encore l'exactitude à 70,54 %. Une tendance cumulative similaire est observée avec AlphaMed-7B. Ceci démontre que tandis que RL ancre la vérification logique, la récupération dynamique est essentielle pour résoudre les cas limites à forte intensité de connaissances au-delà de la mémoire paramétrique du modèle.

## B.4 Évaluation par niveau de preuve

L'exactitude QA en aval ne permet pas à elle seule de déterminer si les preuves récupérées sont pertinentes ou utilisées de manière fidèle. Nous effectuons donc une évaluation au niveau des preuves sur 100 trajectoires de vérification probantes sélectionnées aléatoirement à partir de MedQA. Chaque trajectoire sélectionnée contient au moins une invocation de recherche avec des preuves non vides récupérées. Pour chaque trajectoire, un expert du domaine annote manuellement quatre critères binaires : alignement requête–affirmation, pertinence des preuves, suffisance des preuves et support de la critique. Ces critères évaluent si la requête de recherche cible l'affirmation médicale contestée, si la preuve récupérée contient des informations pertinentes pour cette affirmation, si la preuve est suffisante pour étayer ou réfuter l'affirmation, et si la critique du vérificateur est étayée par la preuve récupérée.

Comme le montre le tableau 7, les requêtes de recherche de Med-TIV sont systématiquement orientées vers les affirmations médicales contestées, et les preuves récupérées sont généralement pertinentes. La suffisance des données probantes et l'appui critique sont plus faibles, ce qui indique que l'utilisation des données probantes demeure imparfaite et identifie des orientations concrètes pour améliorer la récupération et la vérification fondée sur des données probantes.

Pour isoler davantage la contribution du contenu récupéré, nous effectuons une ablation appariée de masquage des preuves. Pour chaque trajectoire, nous exécutons la vérification sous deux conditions: avec l'observation récupérée conservée et avec l'observation récupérée masquée. La trace candidate, la requête de recherche et toutes les autres entrées restent inchangées. Comme l'indique le tableau 8, le masquage des éléments de preuve extraits réduit l'exactitude de la vérification de 72,2 % à 47,1 %, ce qui indique que le contenu extrait contribue directement aux décisions du vérificateur plutôt que de simplement coïncider avec une vérification réussie.

p15-01.png

Tableau 8 : Ablation par masquage de preuves appariée. La trace candidate, la requête de recherche et toutes les autres entrées restent inchangées.

p15-02.png

Tableau 9 : Efficacité du raisonnement côté vérificateur mesurée avec un tokeniseur identique. Des valeurs plus faibles indiquent un raisonnement plus court généré par le vérificateur.

## B.5 Efficacité des jetons côté vérificateur

Pour compléter l'analyse d'échantillonnage côté générateur dans la Figure 3, nous mesurons la longueur du raisonnement généré côté vérificateur sur le même ensemble de 3 200 traces de vérification. Nous utilisons le tokeniseur tiktoken d'OpenAI avec cl100k_base pour Med-PRM et Med-TIV. Pour Med-PRM, nous comptons l'ensemble des résultats d'évaluation générés. Pour Med-TIV, nous comptons uniquement les tokens de raisonnement du vérificateur et excluons les tokens à l'intérieur des spans <search> et <information>.

Comme le montre le tableau 9, Med-TIV utilise en moyenne 60,2 % moins de jetons de raisonnement générés par le vérificateur que Med-PRM. Cette analyse mesure la longueur du raisonnement généré plutôt que le calcul total de bout en bout et n'inclut pas la latence de récupération ou la surcharge du système de récupération. Néanmoins, il montre que Med-TIV produit des générations de raisonnement côté vérificateur substantiellement plus courtes que le modèle de récompense de base sous un tokenizer et un ensemble d'évaluation partagés.

## C Bancs d'essai et références

## C.1 Bancs d'essai

Nous évaluons Med-TIV sur quatre bancs d'essai établis de raisonnement médical fermé qui évaluent collectivement la capacité de vérification à travers différents niveaux de difficulté et sous-domaines médicaux.

MedQA (Jin et al., 2021): Un ensemble de données de questions à choix multiples dérivé de l'examen de licence médicale des États-Unis (USMLE), conçu pour évaluer le raisonnement clinique et l'intégration des connaissances médicales dans diverses spécialités.

MedMCQA (Pal et al., 2022): Un benchmark multi-sujets à grande échelle provenant des examens d’entrée en médecine indienne (AIIMS et NEET-PG), couvrant 21 sujets médicaux en mettant l’accent sur les connaissances factuelles et l’application clinique.

MMLU-Med (Hendrycks et al., 2020) : Une agrégation de sous-ensembles liés à la médecine issus du banc d'essai Massive Multitask Language Understanding, englobant l'anatomie, les connaissances cliniques, la biologie universitaire, la médecine universitaire, la génétique médicale et la médecine professionnelle.

MedXpertQA (Zuo et al., 2025) : un banc d'essai de niveau expert présentant des questions difficiles nécessitant un raisonnement clinique en plusieurs étapes, un diagnostic différentiel et une planification de traitement au niveau attendu des médecins en exercice.

## C.2 Systèmes de référence

Nous comparons Med-TIV à des bases de référence complètes couvrant des systèmes propriétaires, des modèles à usage général et des approches spécialisées.

## Modèles propriétaires.

GPT-4o-mini (Hurst et al., 2024) : une variante compacte de GPT-4o d'OpenAI optimisée pour l'efficacité tout en conservant de solides capacités de raisonnement dans diverses tâches.

Gemini-2.0-Flash : Le modèle multimodal efficace de Google conçu pour une inférence rapide avec des performances compétitives sur les benchmarks à forte intensité de connaissances.

## Modèles de raisonnement général.

DeepSeek-R1 (Guo et al., 2025) : Un modèle de raisonnement à 671B paramètres entraîné par RL, représentant la frontière actuelle des capacités de raisonnement à poids ouverts.

R1-Distill-Qwen / R1-Distill-Llama : Variantes distillées de DeepSeek-R1 à l'échelle de 7B et 8B respectivement, conçues pour transférer les capacités de raisonnement à des architectures plus petites.

## Modèles de fondation généraux.

Qwen2.5 (Qwen, 2025): Une famille de modèles de langage à poids ouvert avec de fortes capacités multilingues et de raisonnement, évalués à des échelles de paramètres 7B et 32B.

Llama3.1 (Grattafiori et al., 2024) : Modèle de fondation open-source de Meta démontrant une performance compétitive à travers divers benchmarks, évalué à l'échelle 8B.

## Modèles du domaine médical.

AlphaMed (Liu et al., 2025a) : Un modèle de raisonnement médical qui utilise l'apprentissage par renforcement avec des récompenses à base de règles pour améliorer le raisonnement clinique sans dépendre de la distillation de modèles plus grands.

UltraMedical (Zhang et al., 2024) : Un modèle médical spécialisé combinant un ajustement par instructions de haute qualité sur des corpus biomédicaux soigneusement sélectionnés avec une optimisation des préférences pour une meilleure exactitude clinique.

HuatuoGPT-o1 (Chen et al., 2024) : un modèle de raisonnement médical intégrant une chaîne de pensée avec des mécanismes de vérification interne pour améliorer l'exactitude du diagnostic.

## Modèles de récompense médicale.

MedS3 (Jiang et al., 2026a) : Un cadre de supervision de processus à double face auto-évolué et souple pour le raisonnement médical qui génère des signaux d'entraînement par auto-amélioration itérative sans annotations externes.

Med-PRM (Yun et al., 2025) : Un modèle de récompense de processus pour la vérification du raisonnement médical qui fournit une supervision au niveau des étapes en utilisant la génération à enrichissement contextuel statique avec une vérification basée sur les directives.

## D Analyse de cas

Le tableau 10 présente un exemple complet de vérification illustrant comment un vérificateur entraîné Med-TIV identifie les erreurs de raisonnement par le biais de la récupération dynamique de preuves. Le cas implique un patient atteint d'un cancer de la vessie qui développe une ototoxicité suite à une chimiothérapie. La trace de raisonnement du générateur attribue incorrectement les symptômes aux taxanes en fonction de leur association connue avec l'ototoxicité, concluant avec la réponse (B). Cependant, le modèle récupère des preuves établissant que le cisplatine — la thérapie néoadjuvante standard pour le carcinome des cellules transitionnelles — est l'agent causal, et son mécanisme implique la réticulation de l'ADN plutôt que l'hyperstabilisation des microtubules. Par une recherche et un raisonnement itératifs, le vérificateur identifie correctement l'erreur, démontrant la valeur de l'augmentation des outils pour attraper les erreurs subtiles de raisonnement médical.

Tableau 10 : Démonstration complète de vérification. Étant donné un problème médical et une trace de raisonnement, le vérificateur récupère des preuves pertinentes et identifie correctement l'erreur de raisonnement dans la trace.

p17-patch01.png
