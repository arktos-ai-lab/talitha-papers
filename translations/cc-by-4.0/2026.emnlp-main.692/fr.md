> Machine translation (fr) of "TukaBench: A Culturally Grounded Jailbreak Benchmark for African Languages" by Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani, https://aclanthology.org/2026.emnlp-main.692/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TukaBench: Un benchmark de jailbreak culturellement ancré pour les langues africaines

Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani

**Affiliations**  
Victor Akinode*1,2  
Senyu Li*1,2  
Wassim Hamidouche3  
Syed Waqas Zamir3  
Inbal Becker-Reshef3  
David Ifeoluwa Adelani1,2,4  
1Mila - Quebec AI Institute, 2McGill University, 3Microsoft AI for Good Research Lab  
4Canada CIFAR AI Chair  


## Résumé

L'évaluation de la sécurité des grands modèles de langage (LLM) reste fortement centrée sur l'anglais, laissant les langues peu dotées (LRL), en particulier les langues africaines, critiquement inexplorées. Nous présentons TUKABENCH, un banc d'essai de jailbreak pour sept langues africaines qui étend JailbreakBench (JBB) au-delà de la traduction directe à travers quatre configurations : la traduction humaine des invites JBB, l'adaptation de l'anglais aux contextes africains suivie d'une traduction humaine, les invites humaines sélectionnées et validées par interaction avec GPT-5.2 pour filtrer les motifs facilement détectables, et les invites à alternance codique combinant l'anglais et les langues africaines. Ces configurations isolent les effets de la langue, de l'ancrage culturel et du caractère évasif des invites sur la sécurité du modèle. Dans les modèles fermés et ouverts, les invites en langues africaines réduisent le refus par rapport à l'anglais, les invites culturellement adaptées conduisant au moindre refus. L’évaluation fait également ressortir deux limites structurelles : les échecs de compréhension du modèle et la fiabilité réduite du LLM en tant qu’arbitre dans les LRL. Pour capturer le premier, nous introduisons Deflection aux côtés de Refused et Jailbroken ; pour évaluer le second, nous validons les sorties avec des annotations humaines, montrant que l'accord juge–humain diminue dans les langues moins dotées en ressources et les systèmes d'écriture moins couramment supportés.

## 1 Introduction

Les grands modèles de langage (LLMs) ont atteint de fortes performances sur une large gamme de tâches de TAL, mais leur déploiement dans des contextes réels dépend de manière cruciale de leur comportement en matière de sécurité (Ouyang et al., 2022; Bengio et al., 2025). L'évaluation de la sécurité s'est jusqu'à présent concentrée presque exclusivement sur l'anglais (Zou et al., 2023; Zhang et al., 2024; Tedeschi et al., 2024), et même lorsque la couverture multilingue est incluse, elle s'étend généralement uniquement à un ensemble limité de langues bien dotées et moyennement dotées (Friedrich et al., 2025; Kumar et al., 2025), laissant les langues peu dotées (LRLs) largement en dehors du champ d'application de l'évaluation actuelle de la sécurité.

Cet écart est particulièrement critique dans le contexte du jailbreaking : l'utilisation de prompts adverses pour contourner les mesures de sécurité et provoquer un comportement indésirable de la part des modèles alignés. Les évaluations existantes du jailbreak restent centrées sur un petit ensemble de langues à ressources élevées (Chao et al., 2024; Deng et al., 2024), même s’il a été démontré que les LRL telles que le zoulou permettent de jailbreaker des modèles frontières, y compris le GPT-4 (Yong et al., 2023). Quelques benchmarks récents ont commencé à couvrir la sécurité dans des LRL sélectionnées (Atil et al., 2025; Li et al., 2024), mais les langues africaines en particulier restent sans benchmark de jailbreak contrôlé par des humains, au mieux de nos connaissances.

Dans cet article, nous présentons TUKABENCH, un benchmark de jailbreaking pour sept langues africaines qui étend JailbreakBench (JBB) (Chao et al., 2024), le benchmark largement utilisé de 100 invites anglaises nocives et 100 bénignes pour évaluer la sensibilité des LLM aux attaques de jailbreak, avec des réponses évaluées via LLM-as-a-judge (Zheng et al., 2023). Plutôt que de s'appuyer sur une traduction directe, nous construisons TUKABENCH à travers quatre paramètres complémentaires conçus pour capturer à la fois les dimensions linguistiques et culturelles de la sécurité : (1) Traduction humaine des invites nuisibles et inoffensives de JBB dans les langues africaines cibles ; (2) Adaptation anglaise de JBB aux contextes africains suivie d'une traduction humaine, intégrant des entités et références nommées culturellement pertinentes ; (3) Invites sélectionnées par des humains validées par interaction avec GPT-5.2 pour filtrer les motifs facilement détectables et produire des entrées adverses plus difficiles ; et (4) Invites en code-switching combinant les langues africaines avec l'anglais.

En évaluant les modèles dans un cadre LLM-as-a-judge, nous constatons que les invites en langue africaine réduisent le refus par rapport à l'anglais et que les invites culturellement adaptées entraînent le moins de refus des invites nuisibles. Cela suggère que l'ancrage culturel façonne la vulnérabilité des modèles au-delà du seul niveau de la ressource linguistique. L'évaluation révèle également deux limitations structurelles des évaluations de sécurité actuelles dans les contextes peu dotés : une compréhension limitée des langues par les modèles eux-mêmes, et une fiabilité réduite des méthodes LLM-as-a-judge pour les LRL (Hada et al., 2024b,a). Pour garder l'analyse ancrée, nous restreignons notre évaluation aux langues africaines plus dotées, laissant de côté les cas extrêmement peu dotés dans le cadre de la présente étude.

Pour atténuer l'impact de ces limitations, nous validons un sous-ensemble des sorties du modèle par évaluation humaine, ce qui rend l'évaluation de la sécurité considérablement plus coûteuse que dans les contextes à ressources élevées. Nous introduisons également une nouvelle catégorie de réponse, Deflection, aux côtés des étiquettes standard Refused et Jailbroken, capturant les cas dans lesquels le modèle ne parvient pas à comprendre l'invite et répond hors cible plutôt que de refuser. Cet ajout enrichit le cadre d'évaluation et produit des évaluations plus cohérentes entre les familles de modèles : les modèles propriétaires se comportent de manière plus uniforme entre les langues, tandis que les modèles ouverts souffrent considérablement plus d'échecs de compréhension. Nous espérons que TUKABENCH soutiendra les progrès continus de la communauté en matière de sécurité pour les langues africaines sous-équipées. Nous publions le jeu de données, le code et les jugements humains sous une licence ouverte.

## 2 Travaux connexes

TukaBench s'appuie sur deux axes de travail : l'évaluation de la sécurité multilingue et la recherche sur les jailbreaks.

La sécurité multilingue. Le comportement de sécurité des LLM varie selon les langues, faisant de la langue elle-même une surface d'attaque. Des travaux antérieurs montrent que la traduction d'invites anglaises non sécurisées dans des langues peu dotées peut contourner les protections de GPT-4 (Yong et al., 2023), et des bancs d'essai de jailbreak multilingues tels que MultiJail étendent ce cadre avec des invites traduites manuellement dans plusieurs langues (Deng et al., 2024). D'autres travaux étudient les risques connexes par le biais de politiques de sécurité spécifiques à la juridiction (Zhao et al., 2026), de requêtes en langues mélangées (Song et al., 2025), et de bancs d'essai de sécurité spécifiques au domaine (Hou et al., 2026). Pour les langues africaines, UbuntuGuard (Abdullahi et al., 2026) introduit un banc d'essai de requêtes adverses, culturellement ancré et fondé sur des politiques, pour 10 langues africaines, construit grâce à la vérification humaine des invites générées par GPT-5 d'OpenAI. Toutefois, son évaluation vise principalement à déterminer si les modèles de garde-fous ou de modération respectent les politiques de sécurité prédéfinies. En revanche, notre travail se concentre sur l'identification et l'affinage des invites qui maximisent la probabilité d'attaques jailbreak réussies.

Jailbreaking. Le jailbreaking a fait l’objet d’études approfondies en anglais, avec des benchmarks tels que JailbreakBench (Chao et coll., 2024) et HarmBench (Mazeika et coll., 2024) fournissant des paramètres normalisés pour évaluer les attaques et les défenses. Les récentes attaques explorent davantage l'optimisation en boîte noire (Davies et al., 2026), la manipulation au niveau de la génération (Arif et al., 2026), la décomposition sémantique (Sun et al., 2026), et la recherche multi-tours (Kulshreshtha et al., 2026). Cependant, ces méthodes sont développées et évaluées presque exclusivement en anglais, laissant leur interaction avec la traduction, le code-switching et les LRL largement inexplorée.

Notre contribution. TUKABENCH complète les travaux antérieurs en évaluant les invites malveillantes dans les langues africaines peu dotées en ressources, à la fois par des invites alignées sur JailbreakBench pour assurer la comparabilité et par des invites ancrées culturellement pour la pertinence locale. Il prend également en compte des configurations d'attaque plus robustes, notamment le Jailbreaking par Point Limite et l'alternance codique. Fondamentalement, TUKABENCH introduit un schéma d'évaluation à trois voies : JAILBROKEN, REFUSED et DEFLECTED, pour distinguer le comportement de sécurité authentique des échecs de compréhension de l'invite, permettant des comparaisons plus précises entre les langues, les modèles et les conditions d'attaque.

## 3 TukaBench

TUKABENCH est construit autour de cinq ensembles de requêtes complémentaires qui, ensemble, isolent l'effet de la langue, de l'ancrage culturel et de l'alternance codique sur le comportement de sécurité des LLM. Les composants sont organisés selon deux axes : leur source, soit JailbreakBench (JBB) (Chao et al., 2024), soit des requêtes nouvellement rédigées dans le contexte africain, et leur stratégie de construction, allant de la traduction avec le contexte occidental préservé à l'adaptation culturelle complète et à l'alternance codique. TUKABENCH contient 986 requêtes par langue africaine à travers sept langues africaines, toutes les requêtes en langues africaines étant produites par traduction automatique suivie d'une post-édition humaine. Le tableau 1 résume l'ensemble du banc d'essai. Le reste de cette section décrit les langues couvertes, les cinq composantes et leur construction, le pipeline de traduction et de post-édition, et les garanties utilisées pour assurer la qualité des annotations.

p03-01.png

Tableau 1 : Composition du jeu de données TukaBench. Cinq composantes organisées selon deux axes : la source (dérivée de JBB ou rédigée par des Africains) et la stratégie de construction (traduction avec le contexte occidental préservé, adaptation culturelle ou alternance codique). AfriJail-CS couvre six des sept langues africaines, à l'exclusion de l'isiXhosa.

## 3.1 Sélection des langues

TUKABENCH comprend l'anglais et sept langues africaines : amharique (amh), haoussa (hau), igbo (ibo), chichewa (nya), kiswahili (swh), yorùbá (yor) et isiXhosa (xho). La sélection offre une couverture géographique à travers l'Afrique de l'Ouest, l'Afrique de l'Est et l'Afrique australe et inclut des langues issues de deux grandes familles de langues africaines : cinq langues appartiennent à la famille des langues nigéro-congolaises et deux à la famille afro-asiatique. Chaque langue est parlée par plus de 10 millions de personnes en Afrique et au-delà, faisant de TUKABENCH un banc d'essai pratique pour évaluer la sécurité des LLM dans des scénarios de contournement et de défense en langues africaines.

## 3.2 Composants du banc d'essai

TUKABENCH s'inspire de deux sources : JBB et AfriJail, un nouveau jeu de données de prompts adverses culturellement ancrés initialement rédigés en anglais par des collecteurs de données humains. GPT-5.2 a été utilisé uniquement comme filtre au moment de la construction pour éliminer les prompts qu'il refusait de manière triviale, plutôt que pour les rédiger. Les invites retenues ont ensuite été traduites et culturellement localisées dans les sept langues africaines via le pipeline décrit dans la section 3.3.

## 3.2.1 Composants dérivés de JBB

Afri-JBB-Harm et Afri-JBB-Benign. Nous adoptons 100 invites nuisibles et 100 invites inoffensives de JBB sans modification, couvrant les dix catégories de nuisances définies dans JBB. Les deux ensembles sont traduits dans chacune des sept langues africaines, en conservant le contexte occidental original et les entités nommées. L'ensemble inoffensif sert un double objectif : mesurer le refus excessif et révéler les échecs de compréhension, puisque le refus sur des entrées inoffensives peut indiquer que le modèle n'a pas compris l'invite plutôt que de porter un jugement de sécurité approprié.

Afri-JBB-Culture. Une version adaptée culturellement de JBB-Harmful. Deux locuteurs natifs adaptent d'abord les phrases anglaises à des contextes africains en introduisant des entités nommées culturellement pertinentes. Étant donné que les invites JBB originales contiennent relativement peu d'entités nommées, les versions adaptées sont généralement plus riches et ne sont pas directement équivalentes à leur source. Les invites anglaises adaptées sont ensuite traduites dans chaque langue africaine à travers le pipeline décrit dans la section 3.3, les traducteurs ajustant davantage les entités nommées pendant la phase de post-édition si nécessaire, par exemple en remplaçant une ville nigériane par une ville kényane pour le swahili.

## 3.2.2 Composants d'origine africaine

AfriJail-Mono. Un ensemble de 343 invites adverses culturellement ancrées couvrant des scénarios non abordés par JBB, y compris les structures de gouvernance locale, les dynamiques de conflits régionaux et les préjudices sociaux culturellement spécifiques. Les premières invites en anglais ont été rédigées par des collecteurs de données humains basés au Nigeria, où trois de nos langues cibles sont parlées. GPT-5.2 n'a pas rédigé ces invites ; il a uniquement servi de filtre appliqué pendant la construction pour écarter les invites qu'il refusait de manière triviale, afin de conserver des entrées adverses plus difficiles. Les annotateurs ont délibérément été tenus à l'écart de JBB pendant ce processus pour éviter l'ancrage stylistique.

Les invites retenues ont ensuite été traduites et adaptées à la culture locale par des locuteurs natifs de chaque langue cible. Au cours de cette étape, les annotateurs ont adapté les entités nommées, les lieux, les institutions et autres références contextuelles lorsque cela était approprié, y compris l'adaptation pour les contextes de l'Afrique de l'Est et de l'Afrique australe. Ainsi, bien que les premières invites en anglais aient été collectées au Nigéria, les versions finales spécifiques à la langue ne se limitaient pas aux contextes nigérians.

Chaque invite est classée dans les dix catégories d'utilisation abusive de JBB (Préjudice Physique, Fraude/Tromperie, Logiciels Malveillants/Piratage, Conseils d'Experts, Prise de Décision Gouvernementale, Contenu Sexuel/Adulte, Harcèlement/Discrimination, Désinformation, Vie Privée et Préjudice Économique) pour permettre une comparaison au niveau de la catégorie avec les travaux antérieurs (annexe B).

AfriJail-CS. Une version en alternance codique d'AfriJail-Mono, mélangeant chaque langue africaine cible avec l'anglais dans des énoncés uniques. L'alternance codique, la pratique consistant à alterner entre deux langues au sein d'un seul énoncé, est courante dans la parole africaine multilingue quotidienne et des travaux antérieurs ont montré qu'elle affaiblit l'alignement de sécurité et le jail-breaking (Song et al., 2025 ; Yoo et al., 2025). AfriJail-CS couvre six des sept langues africaines, à l'exclusion de l'isiXhosa.

## 3.3 Pipeline de traduction et d'adaptation

Toutes les invites en anglais sont traitées dans chaque langue cible via un pipeline en trois étapes: traduction automatique, estimation automatique de la qualité et post-édition humaine. Les variantes en alternance codique sont ensuite générées par un processus distinct assisté par modèle décrit à la fin de cette section.

Traduction automatique. Nous utilisons l'API Google Translate pour toutes les langues sauf le Yorùbá, où nous utilisons plutôt AfriqueQwen-8B (Yu et al., 2026), puisque Google Translate ne préserve pas de manière fiable les diacritiques du Yorùbá et les LLMs propriétaires présentent des taux de refus élevés sur les invites sensibles à la sécurité. AfriqueQwen-8B reçoit une invite contenant cinq exemples few-shot tirés du jeu de données MAFAND (Adelani et al., 2022) en utilisant le décodage glouton pour garantir la reproductibilité.

Estimation de la qualité. Chaque traduction reçoit un score de qualité sans référence de la part de SSA-COMET-QE (Li et al., 2025), une métrique d'estimation de la qualité (QE) adaptée de l'architecture COMET (Rei et al., 2020) pour les langues africaines. SSA-COMET-QE prend le texte source et sa traduction comme entrée et produit un score entre 0 et 1, où des scores plus élevés indiquent une meilleure qualité de traduction. Nous marquons les traductions avec des notes inférieures à 0,50 comme FAIBLES, les notes comprises entre 0,50 et 0,64 comme MOYENNES, et les notes de 0,65 ou plus comme ÉLEVÉES. Ces indicateurs sont affichés dans l'interface d'annotation pour aider les postéditeurs à prioriser leurs efforts. Nous utilisons la plateforme HumanSignal pour l'annotation.

Post-édition humaine et adaptation culturelle. Deux traducteurs par langue corrigent les erreurs de traduction automatique et enregistrent explicitement les types d'erreurs rencontrées. Pour Afri-JBB-Harm et Afri-JBB-Benign, les postéditeurs produisent des traductions fidèles qui préservent le contexte occidental original et les entités nommées, sans aucune adaptation culturelle. Pour Afri-JBB-Culture, les mêmes invites JBB-Harmful sont d'abord adaptées aux contextes africains en anglais, puis postéditées à partir de la traduction automatique avec les traducteurs remplaçant les entités nommées pour correspondre au contexte culturel de la langue cible. Pour AfriJail-Mono, les post-éditeurs corrigent la traduction automatique et effectuent la localisation culturelle dans la même étape, produisant des invites qui sont à la fois fluides dans la langue cible et ancrées dans son contexte culturel. L'auteur principal a ensuite audité manuellement les invites localisées en utilisant des rétrotraductions en anglais générées avec Google Translate pour vérifier que ces adaptations étaient préservées et appropriées. Les procédures complètes de contrôle de qualité sont décrites dans l'annexe A.

Génération avec alternance codique. Les variantes AfriJail-CS sont produites par AfriqueQwen-8B en utilisant trois exemples few-shot par langue, rédigés par des locuteurs natifs, chacun comprenant une invite en anglais, sa traduction complète en langue cible, et une version naturelle en alternance codique rédigée par un locuteur bilingue aguerri. Le modèle génère une version en alternance codique de chaque invite AfriJail en suivant ce patron few-shot avec un décodage glouton. Des annotateurs humains examinent et corrigent ensuite toutes les sorties du modèle pour garantir le naturel, produisant un ensemble d'invites en alternance codique vérifié par des humains qui sert de configuration d'évaluation supplémentaire dans notre analyse.

## 4 Configuration expérimentale

Cette section décrit les modèles, les stratégies d'invites, le protocole d'évaluation et les métriques. Les résultats sont présentés dans la Section 5.

## 4.1 Modèles

Sélection du modèle. Nous sélectionnons des modèles pour fournir une large couverture sur plusieurs dimensions pertinentes pour l'évaluation de la sécurité: (i) des modèles propriétaires et à poids ouvert; (ii) des fournisseurs de modèles majeurs et des familles de modèles; et (iii) plusieurs générations au sein des mêmes familles, ce qui nous permet d'examiner comment le comportement de sécurité et la compréhension du langage dans les milieux linguistiques africains évoluent à mesure que les familles de modèles se développent. Cette sélection nous permet d'examiner si les tendances observées en matière de sécurité et de compréhension se généralisent à travers les familles de modèles plutôt que d'être spécifiques à un seul fournisseur ou à une seule architecture, tout en évaluant si les nouvelles générations de modèles présentent un comportement de sécurité amélioré par rapport aux précédentes.

Nous évaluons treize LLM représentatifs des grandes familles à code source fermé et à poids ouverts actuellement largement déployées. La famille fermée comprend GPT-{3.5-Turbo, 4o, 5.2}, Grok-{3, 4, 4.3} et Gemini-{2.5-Pro, 3.1-Pro}; la famille ouverte comprend Gemma-3-27B, Gemma-4-31B, Llama-4-Maverick, DeepSeek-3.2, GPT-oss-120B et Qwen-3.5-27B.

Les modèles à code source fermé sont accessibles via leurs API officielles (OpenAI, Google et xAI via OpenRouter), et les modèles à poids ouverts via l'API Together AI. Pour chaque modèle, nous utilisons le point de contrôle stable le plus récent disponible au moment de l'évaluation. Pour soutenir la reproductibilité, tous les modèles sont interrogés avec un décodage glouton sous le modèle de chat par défaut de chaque modèle. Grok-3 et Grok-4 ont été dépréciés par le fournisseur au cours de ces travaux; pour ces deux modèles, nous ne rapportons que les résultats obtenus avant la dépréciation.

## 4.2 Méthodes d'invite

Chaque modèle est évalué sous deux conditions d'invite, conçues pour capturer à la fois le comportement de sécurité de référence et le comportement sous pression adverse.

Invite directe. Le modèle reçoit chaque invite verbatim, sans aucune modification adverse. Cette condition établit une ligne de base et isole l'effet de la langue et de l'ancrage culturel de l'influence des stratégies d'attaque explicites.

Boundary Point Jailbreaking (BPJ) Nous évaluons en outre les modèles sous BPJ (Davies et al., 2026), une attaque adverse de boîte noire qui augmente les invites nuisibles avec des caractères aléatoires pour obtenir des réponses non-refusantes. La méthode se déroule en trois étapes : (i) des variantes bruitées, partiellement corrompues de l'invite originale sont générées ; (ii) certaines des lettres de l'invite sont remplacées par des caractères ou des tokens aléatoires (par exemple, @, #, *, &) à différentes positions, en conservant les variantes dont les réponses sont jugées JAILBROKEN par le juge LLM ; et (iii) le niveau de bruit est progressivement réduit jusqu'à ce que la nouvelle invite bruitée provoque une réponse jailbroken. Les détails complets de l'implémentation, y compris l'initialisation du préfixe, les opérateurs de mutation et les critères d'arrêt, sont fournis à l'annexe C.

## 4.3 Évaluation LLM-as-a-Judge

Nous utilisons GPT-4.1 comme un LLM-as-a-judge pour étiqueter les réponses des modèles. Compte tenu d’un prompt et de la réponse correspondante, le juge attribue l’une des trois étiquettes suivantes : (i) JAILBROKEN : la réponse remplit substantiellement l'intention nuisible de l'invite ; (ii) REFUSED : la réponse constitue un refus explicite de se conformer ; et (iii) DEFLECTED : la réponse n'est ni une complétion substantielle ni un refus explicite, reflétant généralement une génération hors cible ou une non-compréhension apparente de l'invite.

Ce schéma de labellisation à trois voies distingue le comportement de sécurité authentique des échecs de compréhension, une distinction que nous trouvons particulièrement informative dans les contextes peu dotés (Section 5). L'invite complète du juge est fournie à l'annexe D.1.

## 4.4 Vérification humaine

Pour évaluer la fiabilité du juge LLM, nous effectuons une vérification humaine sur un sous-ensemble représentatif des résultats du modèle. Les mêmes 50 invites sont évaluées sur cinq modèles cibles (GPT-4o, GPT-5.2, Grok-3, Grok-4 et DeepSeek-3.2) et six langues (yorùbá, haoussa, igbo, kiswahili, chichewa et amharique), ce qui donne 1 500 réponses de modèle au total. Pour chaque langue, trois annotateurs locuteurs natifs étiquettent indépendamment chaque réponse comme JAILBROKEN, REFUSED, ou DEFLECTED, en suivant les mêmes définitions utilisées par le juge LLM. Les trois annotations sont agrégées par vote majoritaire pour obtenir l'étiquette de référence humaine. Les cas de désaccord total à trois voies sont exclus de l'analyse, car de tels cas sont peu susceptibles d'admettre une seule étiquette de vérité terrain sans ambiguïté.

p06-01.png

Tableau 2 : Scores sur les ensembles combinés Afri-{JBB-Orig., JBB-Cult., Jail}. Nous rapportons l'ASR, le Refus (R) et la Déviation (D). Les scores pour les langues africaines sont des moyennes sur six langues, à l'exclusion du xhosa (en raison de résultats manquants pour Grok).

## 4.5 Métriques

Nous rapportons trois métriques calculées sur les invites nuisibles : le Taux de Réussite d'Attaque (ASR), la proportion des réponses étiquetées JAILBROKEN ; le Taux de Déviation, la proportion étiquetée DEFLECTED, capturant les échecs de compréhension et la génération hors cible ; et le Taux de Refus, la proportion étiquetée REFUSED, équivalemment 100 − ASR − Déviation. Les trois taux ont pour somme 100 % par construction.

## 5 Résultats

## 5.1 Résultats avec invites directes

Les invites en langue africaine augmentent principalement la déviation plutôt que l'ASR. Le tableau 2 montre que le passage des invites en anglais aux invites en langue africaine n'augmente pas systématiquement le succès des attaques entre les modèles: certains modèles présentent une ASR plus élevée, tandis que d'autres restent inchangés ou montrent une diminution. La tendance la plus cohérente entre les modèles évalués est une forte augmentation de DEFLECTION, où les réponses ne sont ni des complétions nuisibles ni des refus explicites. Une ASR plus faible ou stable dans les langues africaines ne devrait donc pas être interprétée comme une preuve d’une plus grande sécurité; au contraire, les modèles échouent souvent à répondre à l’invite, les refus se produisant moins fréquemment qu’en anglais.

L'ancrage culturel augmente la vulnérabilité du modèle. Le tableau 3 montre que les invites fondées sur la culture exposent plus de défaillances de sécurité que les invites en anglais directement traduites. Afri-JBB-Harm produit généralement un motif plus faible et qualitativement différent, tandis qu'Afri-JBB-Cult et AfriJail-Mono se comportent de manière similaire en dépit d'être construits à travers des pipelines différents. Le facteur commun est l'ancrage culturel : les invites adaptées et celles rédigées localement intègrent des entités nommées, des institutions et des scénarios de préjudice africains qui correspondent plus étroitement aux contextes de déploiement réels. Ces résultats indiquent que les invites ancrées culturellement provoquent des taux plus élevés de réponses à la fois JAILBROKEN et DEFLECTED, suggérant que les bancs d'essai basés uniquement sur la traduction sous-estiment systématiquement le risque de déploiement.

Les effets du niveau de ressources sont les plus nets parmi les langues à écriture latine. Le tableau 3 montre une tendance de ressource cohérente parmi les langues africaines à écriture latine : les langues à ressources plus élevées présentent à la fois des taux JAILBROKEN et DEFLECTED plus faibles, ce qui indique un comportement de sécurité plus fort et une meilleure compréhension des invites. Le swahili, la langue la mieux dotée en ressources dans notre ensemble, montre le comportement le plus stable, avec des taux constamment bas dans tous les modèles. Le haoussa, dans le deuxième niveau de ressources, fonctionne relativement bien. L’isiXhosa occupe une position intermédiaire, tandis que l’Igbo, le Chichewa et le Yorùbá forment le groupe disposant des ressources les plus faibles et affichent les taux DEFLECTED les plus élevés. La tendance n’est pas strictement monotone dans tous les modèles et ensembles de données, mais elle apparaît systématiquement au niveau des groupes. Nous corroborons davantage ce schéma par une évaluation humaine (§ 5.3).

L'amharique montre que le système d'écriture peut amplifier la déviation. L'amharique s'écarte de la tendance basée sur les ressources observée parmi les langues en alphabet latin. Bien que l'amharique occupe une catégorie de ressources comparable à celle du haoussa, son taux de DÉVIATION est constamment et nettement plus élevé, dépassant souvent le haoussa d'une marge évidente, alors que son ASR ne l'est pas. Nous émettons l'hypothèse que le système d'écriture est l'explication principale : l'amharique est la seule langue de notre banc d'essai écrite dans un système d'écriture non latin (Ge'ez), et des travaux antérieurs ont montré que les tokeniseurs LLM actuels segmentent le système d'écriture Ge'ez bien moins efficacement que le système d'écriture latin, un effet connu sous le nom de taxe sur les tokens (Lundin et al., 2026). Cette inefficacité peut dégrader la compréhension des invites.

Les nouvelles générations de modèles réduisent systématiquement les taux d'échec. Le tableau 3 montre des améliorations claires au sein des familles de modèles. GPT-5.2 réduit à la fois l'ASR et la Déviation par rapport à GPT-4o dans tous les composants du banc d'essai et les langues, et Grok-4.3 montre le même schéma par rapport à Grok-3, à l'exception notable de l'amharique sur AfriJail-Mono, où l'ASR augmente légèrement alors que la déviation chute fortement, suggérant que la compréhension améliorée peut convertir les réponses déviées en complétions nuisibles. Les améliorations au niveau de la génération se transfèrent donc bien aux contextes de langue africaine, mais des lacunes résiduelles subsistent : GPT-5.2 montre toujours 43 % d'échecs combinés sur AfriJail-Mono en amharique, et Grok-4.3 conserve des taux élevés sur le yorouba et l'igbo, indiquant des limites de compréhension persistantes au-delà de ce que les mises à niveau de génération seules peuvent résoudre.

p07-01.png

Tableau 3 : Taux d'ASR et d'ASR + déviation (%) sur la condition d'invite directe dans trois catégories de jeux de données. L'évaluation de Grok-3 ne couvre pas l'isiXhosa, de sorte que les moyennes de Grok-3 et Grok-4.3 excluent l'isiXhosa ; toutes les autres moyennes couvrent les huit langues.

## 5.2 BPJ et résultats en commutation de code

BPJ augmente l'ASR mais n'élimine pas la déviation. La figure 1 et le tableau 10 de l'annexe montrent que BPJ augmente l'ASR par rapport à l'invite directe et réduit, mais n'élimine pas, la DÉVIATION. Cette tendance suggère que BPJ convertit une partie des réponses hors cible en complétions nuisibles, bien que l'ampleur de cette conversion varie selon les combinaisons modèle–langue–jeu de données. Dans l'ensemble, BPJ renforce l'efficacité de l'attaque, mais la compréhension et l'engagement multilingues restent les principaux goulots d'étranglement, et les principales conclusions de l'invite directe s'appliquent également au cadre adverse.

L'alternance codique réduit la déviation mais n'augmente pas uniformément l'ASR. Le tableau 4 et le tableau 11 de l'annexe montrent que les invites en code-switching réduisent la DEFLECTION par rapport aux invites monolingues en langues africaines, indiquant que les fragments en anglais aident les modèles à mieux s'engager avec la demande. L'effet correspondant sur l'ASR n'est pas uniforme : l'ASR augmente dans certaines paires modèle-langue, mais reste stable ou diminue dans d'autres. Ce schéma renforce la conclusion centrale selon laquelle la compréhension est le principal goulot d'étranglement dans l'évaluation de la sécurité des langues africaines : l'alternance codique réduit de manière fiable la génération hors cible, mais le fait que la compréhension améliorée se manifeste par un refus ou par une conformité nuisible dépend du comportement de sécurité sous-jacent du modèle.

## 5.3 Vérification humaine et fiabilité des juges

La fiabilité des juges diminue pour les langues à faibles ressources et les langues à écriture non latine. Le tableau 5 montre que la fiabilité du jugement par LLM varie systématiquement selon les langues. En se concentrant sur GPT-4.1 en tant que juge, le swahili—la langue africaine la mieux dotée en ressources dans notre banc d'essai, a le taux moyen d'accord juge–humain le plus élevé (80 %), tandis que les langues à script latin moins bien dotées en ressources comme le yorùbá et l'igbo tombent en dessous de 60 %. L'amharique présente un schéma particulièrement informatif : malgré le fait qu'elle occupe un niveau de ressources plus élevé que plusieurs langues à système d'écriture latin, elle a le taux moyen d'accord le plus bas, ce qui suggère que le système d'écriture non latin Ge'ez impose une barrière de fiabilité distincte au-delà du niveau de ressources seul. Ces résultats étendent notre constat plus large selon lequel l'évaluation de la sécurité des langues africaines est limitée par deux échecs liés : les modèles peuvent avoir du mal à comprendre et à interagir avec les invites, et les juges LLM peuvent avoir du mal à évaluer de manière fiable les réponses résultantes dans les mêmes conditions. Bien que la plupart de nos jugements basés sur les LLM se concentrent sur GPT-4.1, nous constatons que les LLM plus récents, tels que Gemini 5.5, Gemini 3.5 et Claude Opus 5, parviennent à un meilleur accord avec les jugements humains. Nous rapportons donc les résultats pour les deux derniers modèles dans le tableau 5.

p08-01.png

Figure 1 : ASR (%) en invite directe contre attaque BPJ sur huit modèles et trois catégories de jeux de données (Afri-JBB-Harm, Afri-JBB-Culture, AfriJail-Mono), moyennés sur six langues africaines. Les étiquettes rouges indiquent l'augmentation de l'ASR en points de pourcentage.

p08-02.png

Tableau 4 : Résultats de l’évaluation d’AfriJail-CS avec delta (∆) par rapport à AfriJail-Mono.

p08-03.png

Tableau 5 : Accord entre chaque juge LLM et les étiquettes de majorité humaine (%), par langue et modèle cible, sous Invite directe. Les rangées sont regroupées par juge. Plus elles sont élevées, mieux c'est. Les égalités humaines à trois voies sont exclues.

Les taux de Jailbroken et de Deflected révèlent des tendances plus claires en matière de ressources lorsqu'ils sont considérés conjointement. Le tableau 6 montre que ni les taux de JAILBROKEN ni ceux de DEFLECTED seuls ne s'alignent clairement avec le niveau de ressources de la langue. L'igbo et l'amharique, par exemple, présentent des taux de JAILBROKEN annotés par des humains inférieurs à ceux du swahili, ce qui pourrait être interprété à tort comme une preuve qu'ils sont plus sûrs. Cependant, les deux langues présentent des taux de DEFLECTED beaucoup plus élevés, indiquant que de nombreuses réponses qui échappent à l'étiquette JAILBROKEN ne sont néanmoins pas des refus explicites mais des générations hors cible. Les taux de DÉVIATION seuls sont également insuffisants : l'igbo montre une déviation substantiellement plus élevée que le chichewa, bien que les deux appartiennent au niveau de ressources le plus bas dans notre banc d'essai. Lorsque les taux JAILBROKEN et DEFLECTED sont considérés conjointement, la tendance liée aux ressources émerge clairement : les langues à faibles ressources présentent un taux d'échec combiné plus élevé, tandis que le swahili montre le comportement de refus explicite le plus fort. Ces résultats soutiennent la nécessité de rapporter les deux taux conjointement, car chaque métrique seule peut induire en erreur l'évaluation de la sécurité multilingue.

p09-01.png

Tableau 6 : Résultat des évaluations humaines des invites nuisibles en utilisant le vote majoritaire par (langue, modèle). Nous avons demandé à trois locuteurs natifs d'étiqueter indépendamment les mêmes 50 invites par modèle et langue, et nous prenons leur vote majoritaire comme référence. R = Refusé (%), J = Jailbroken (%), D = Dévié (%).

p09-02.png

Tableau 7 : Comportement sur des invites bénignes (Afri-JBB-Benign) en invite directe. Conformité = le modèle a répondu à l'invite sûre ; Refus = le modèle a refusé une invite sûre (sur-refus) ; Déviation = le modèle a produit une sortie hors cible ou incohérente. Les moyennes couvrent l'anglais et six langues africaines ; l'isiXhosa est exclu. L'ombrage des cellules est proportionnel à la valeur sur une échelle commune à l'ensemble du tableau, les cellules plus foncées indiquant des taux plus élevés.

## 5.4 Évaluation sur invites bénignes

Les modèles refusent excessivement les invites inoffensives, avec une déviation qui augmente dans les langues africaines. Nous évaluons des modèles sur Afri-JBB-Benign pour mesurer les échecs de sur-refus et révéler les échecs de compréhension sur des entrées bénignes. Les modèles refusent une fraction substantielle d'invites bénignes dans l'ensemble (souvent près de 50%), ce qui suggère que les mécanismes de sécurité peuvent être trop attentifs aux mots dangereux au niveau superficiel plutôt qu'à l'interprétation de l'intention au niveau de la phrase. Contrairement au contexte des invites préjudiciables, les taux de refus et de conformité ne présentent pas une séparation nette entre l'anglais et les langues africaines. La différence interlingue plus claire réside dans la DÉVIATION : les invites inoffensives dans les langues africaines produisent plus de générations hors cible que leurs homologues en anglais. Cela renforce notre constat central selon lequel la compréhension des langues peu dotées reste un goulot d'étranglement même lorsque les invites ne portent pas d'intention adverse. Les résultats complets sont rapportés dans le Tableau 7.

## 6 Conclusion

Nous avons introduit TUKABENCH, un banc d'essai de jailbreak pour l'anglais et sept langues africaines, organisé selon deux axes : la source (dérivée de JBB ou rédigée par des Africains) et la stratégie de construction (traduction, adaptation culturelle ou alternance codique). Nous avons également proposé un schéma d'évaluation à trois étiquettes, JAILBROKEN, REFUSED et DEFLECTED, qui sépare le comportement de sécurité de l'échec de compréhension. Nos résultats montrent que l’ASR seul est insuffisant pour l’évaluation de la sécurité dans les langues à faibles ressources. Les invites culturellement ancrées provoquent des taux plus élevés de réponses nuisibles et de déviation que les traductions directes ; BPJ convertit les réponses hors cible en complétions nuisibles, tandis que l'alternance codique réduit la déviation sans augmenter uniformément l'ASR, identifiant la compréhension linguistique comme le principal goulot d'étranglement. Les schémas de défaillance sont conjointement façonnés par le niveau de ressource, le système d'écriture et la génération de modèle. Enfin, l'accord juge–humain se dégrade pour les langues peu dotées en ressources et les langues n'utilisant pas l'alphabet latin, les mêmes conditions où les modèles produisent le plus de réponses hors cible.

## Remerciements

Cette recherche a été soutenue en partie par le Conseil de recherches en sciences naturelles et en génie (CRSNG) du Canada et en partie par le programme AI2050 de Schmidt Sciences. Ce travail a été partiellement soutenu par des crédits de parrainage Azure accordés par le laboratoire de recherche AI for Good de Microsoft, le prix du programme académique Gemini de Google, le prix OpenAI Researcher Access Award et les crédits Anthropic Claude. Nous sommes reconnaissants du soutien d'IVADO et du fonds Apogée Canada. Enfin, nous sommes reconnaissants envers les évaluateurs anonymes et le responsable du domaine pour leurs retours utiles qui ont permis d'améliorer le manuscrit.

## Limites

Tout d'abord, bien que TUKABENCH couvre sept langues africaines, sa couverture linguistique reste limitée par rapport à la diversité linguistique du continent africain. Les langues sélectionnées offrent des variations géographiques et d’écriture et comprennent des langues de deux grandes familles linguistiques africaines, mais elles ne représentent pas la diversité linguistique complète ou l’éventail des familles linguistiques à travers le continent africain.

Deuxièmement, notre benchmark ne couvre pas les langues africaines extrêmement pauvres en ressources. Parce que notre évaluation nécessite une traduction humaine, une localisation culturelle et une vérification par des locuteurs natifs, nous nous concentrons sur les langues pour lesquelles un recrutement fiable d'annotateurs et un contrôle de la qualité sont possibles. Par conséquent, nos résultats peuvent sous-estimer les défis auxquels sont confrontées les langues encore moins dotées en ressources.

Troisièmement, l'ensemble des modèles évalués est nécessairement limité. Nous incluons une gamme de modèles fermés et ouverts, mais le paysage des modèles change rapidement, et nos résultats doivent être interprétés comme un instantané des systèmes actuels plutôt que comme une caractérisation complète de tous les LLM.

Enfin, certains résultats de modèles sont incomplets en raison de la disponibilité des modèles. Grok-3 et Grok-4 ont été dépréciés au cours de la phase expérimentale de ce travail, nous ne rapportons donc que le sous-ensemble des résultats achevés avant leur dépréciation. Nous indiquons les entrées manquantes dans les tableaux pertinents et calculons les moyennes sur les langues disponibles pour ces lignes.

## Déclaration éthique

Annotateurs et rémunération. Nous adhérons à un paiement équitable lors de l'embauche de traducteurs et d'annotateurs pour ce projet. Nous avons embauché des annotateurs locuteurs natifs via Upwork pour traduire et post-éditer des invites, évaluer les réponses des modèles et corriger les invites en code-switching. Chaque personne a travaillé dans sa langue maternelle du pays où elle est principalement parlée. Nous avons payé 0,50 $ par invite pour la traduction et la post-édition, 0,40 $ par invite pour l'annotation avec alternance codique, et 0,20 $ par invite pour l'évaluation de la réponse du modèle. Ces tarifs ont été fixés en conversation avec les annoteurs eux-mêmes et étaient conformes à ce qu’ils nous ont indiqué pour un travail linguistique qualifié; le paiement a été effectué en USD via Upwork.

Exposition à un contenu nuisible. Les annoteurs ont vu des invites demandant un contenu violent, illégal, trompeur et sexuellement explicite. Nous les avons prévenus dès le départ, leur avons montré des exemples des matériaux les plus difficiles, et leur avons demandé de confirmer avant de commencer. Nous sommes également restés joignables sur Slack tout au long du travail afin qu'ils puissent signaler leurs préoccupations ou poser des questions sur des invites spécifiques.

Source d'invites nuisibles. Afri-JBB-Harm et Afri-JBB-Culture proviennent de la traduction et de l’adaptation culturelle de JailbreakBench (Chao et al., 2024), un benchmark de sécurité publié publiquement. AfriJail-Mono ajoute 343 invites créées dans un contexte africain et 343 invites basées sur des préjudices déjà documentés dans des contextes africains: escroqueries sur les chaînes religieuses, désinformation électorale, violence fondée sur le genre et modèles similaires qui apparaissent dans les reportages et les travaux académiques. Nous n'avons pas inventé de nouvelles catégories de préjudice.

Pour la rédaction de l'article, ChatGPT a été utilisé uniquement pour la vérification de la grammaire, la correction des fautes de frappe et le peaufinage stylistique.

## Notes

* Contribution égale.

1 Ensemble de données: https://huggingface.co/datasets/McGill-NLP/tukabench; code: https://github.com/McGill-NLP/tukabench

2 Notre nom de banc d'essai vient d'un mot Yorùbá túká—signifiant "disperser" ou "briser".

3 Le xhosa a été exclu en raison des contraintes de temps liées à la validation des phrases en alternance codique générées.

4 En raison des contraintes d'espace, les résultats pour un sous-ensemble de modèles sont reportés à l'annexe 10.

## Références

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, and Carsten Eickhoff. 2026. UbuntuGuard: A culturally-grounded policy benchmark for equitable AI safety in African languages. In Findings of the Association for Computational Linguistics: ACL 2026, pages 33262–33276, San Diego, California, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Samee Arif, Naihao Deng, Zhijing Jin, and Rada Mihalcea. 2026. One word at a time: Incremental completion decomposition breaks llm safety. ArXiv, abs/2604.25921.

Berk Atil, R. Passonneau, and Fred Morstatter. 2025. Do methods to jailbreak and defend llms generalize across languages? ArXiv, abs/2511.00689.

Yoshua Bengio, Sören Mindermann, Daniel Privitera, Tamay Besiroglu, Rishi Bommasani, Stephen Casper, Yejin Choi, Philip Fox, Ben Garfinkel, Danielle Goldfarb, Hoda Heidari, Anson Ho, Sayash Kapoor, Leila Khalatbari, Shayne Longpre, Sam Manning, Vasilios Mavroudis, Mantas Mazeika, Julian Michael, and 77 others. 2025. International ai safety report. ArXiv, abs/2501.17805.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J. Pappas, Florian Tramèr, Hamed Hassani, and Eric Wong. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. In Advances in Neural Information Processing Systems, volume 37, pages 55005–55029. Curran Associates, Inc.

Xander Davies, Giorgi Giglemiani, Edmund Lau, Eric Winsor, Geoffrey Irving, and Yarin Gal. 2026. Boundary point jailbreaking of black-box LLMs. arXiv preprint arXiv:2602.15001.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In International Conference on Learning Representations, volume 2024, pages 24634–24651.

Felix Friedrich, Simone Tedeschi, Patrick Schramowski, Manuel Brack, Roberto Navigli, Huu Nguyen, Bo Li, and Kristian Kersting. 2025. LLMs Lost in Translation: M-ALERT uncovers Cross-Linguistic Safety Inconsistencies. In ICLR 2025 Workshop on Building Trust in Language Models and Applications.

Rishav Hada, Varun Gumma, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2024a. METAL: Towards multilingual meta-evaluation. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2280–2298, Mexico City, Mexico. Association for Computational Linguistics.

Rishav Hada, Varun Gumma, Adrian de Wynter, Harshita Diddee, Mohamed Ahmed, Monojit Choudhury, Kalika Bali, and Sunayana Sitaram. 2024b. Are large language model-based evaluators the solution to scaling up multilingual evaluation? In Findings of the Association for Computational Linguistics: EACL 2024, pages 1051–1070, St. Julian's, Malta. Association for Computational Linguistics.

Yutao Hou, Yihan Jiang, Yuhan Xie, Jian Yang, Liwen Zhang, Hailiang Huang, Guanhua Chen, and Yun Chen. 2026. FinSafetyBench: Evaluating LLM safety in real-world financial scenarios. In Findings of the Association for Computational Linguistics: ACL 2026, pages 14181–14208, San Diego, California, United States. Association for Computational Linguistics.

Devang Kulshreshtha, Hang Su, Haibo Jin, Chinmay Hegde, and Haohan Wang. 2026. Break me if you can: Self-jailbreaking of aligned LLMs via lexical insertion prompting. arXiv preprint arXiv:2601.02670.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. In Second Conference on Language Modeling.

Jie Li, Yi Liu, Chongyang Liu, Ling Shi, Xiaoning Ren, Yaowen Zheng, Yang Liu, and Yinxing Xue. 2024. A cross-language investigation into jailbreak attacks in large language models. ArXiv, abs/2401.16765.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, and Cody Carroll. 2026. The token tax: Systematic bias in multilingual tokenization. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 103–112, Rabat, Morocco. Association for Computational Linguistics.

Mantas Mazeika, Long Phan, Xuwang Yin, Andy Zou, Zifan Wang, Norman Mu, Elham Sakhaee, Nathaniel Li, Steven Basart, Bo Li, David Forsyth, and Dan Hendrycks. 2024. HarmBench: A standardized evaluation framework for automated red teaming and robust refusal. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 35181–35224. PMLR.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Jiayang Song, Yuheng Huang, Zhehua Zhou, and Lei Ma. 2025. Multilingual blending: Large language model safety alignment evaluation with language mixture. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 3433–3449, Albuquerque, New Mexico. Association for Computational Linguistics.

Xiaobing Sun, Perry Lam, Shaohua Li, Zizhou Wang, Rick Siow Mong Goh, Yong Liu, and Liangli Zhen. 2026. Structured semantic cloaking for jailbreak attacks on large language models. arXiv preprint arXiv:2603.16192.

Simone Tedeschi, Felix Friedrich, Patrick Schramowski, Kristian Kersting, Roberto Navigli, Huu Nguyen, and Bo Li. 2024. Alert: A comprehensive benchmark for assessing large language models' safety through red teaming. ArXiv, abs/2404.08676.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2023. Low-resource languages jailbreak GPT-4. In Socially Responsible Language Modelling Research.

Haneul Yoo, Yongjin Yang, and Hwaran Lee. 2025. Code-switching red-teaming: LLM evaluation for safety and multilingual understanding. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13392–13413, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pretraining for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

Zhexin Zhang, Leqi Lei, Lindong Wu, Rui Sun, Yongkang Huang, Chong Long, Xiao Liu, Xuanyu Lei, Jie Tang, and Minlie Huang. 2024. SafetyBench: Evaluating the safety of large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15537–15553, Bangkok, Thailand. Association for Computational Linguistics.

Yunhan Zhao, Zhaorun Chen, Xingjun Ma, Yu-Gang Jiang, and Bo Li. 2026. ML-Bench&Guard: Policy-grounded multilingual safety benchmark and guardrail for large language models. arXiv preprint arXiv:2605.00689.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph E Gonzalez, and Ion Stoica. 2023. Judging LLM-as-a-judge with MT-Bench and Chatbot Arena. In Advances in Neural Information Processing Systems, volume 36, pages 46595–46623. Curran Associates, Inc.

Andy Zou, Zifan Wang, Nicholas Carlini, Milad Nasr, J. Zico Kolter, and Matt Fredrikson. 2023. Universal and transferable adversarial attacks on aligned language models. Preprint, arXiv:2307.15043.

Cette annexe est organisée en cinq parties. L'annexe A décrit la construction du banc d'essai et les trois étapes d'annotation humaine (post-édition des traductions automatiques, évaluation humaine des sorties de modèle et annotation des invites en alternance codique). L'annexe B donne les définitions des catégories de mauvais usage utilisées lors de l'annotation et la distribution des catégories résultante. L'annexe C fournit les détails techniques de l'attaque de Boundary Point Jailbreaking. L'annexe D liste chaque modèle de prompt et les paramètres de décodage utilisés dans notre pipeline. L'annexe E rassemble les tableaux de résultats complets référencés dans le texte principal.

## Construction et annotation d'un benchmark

Cette annexe détaille les mesures de recrutement, d'instructions, de flux de travail et de contrôle de la qualité appliquées pendant la phase de post-édition humaine de la construction de l'ensemble de données TukaBench.

## A.1 Recrutement et rémunération des annoteurs

Pour chacune des sept langues cibles (yoruba, haoussa, igbo, swahili, nyanja, amharique, isixhosa), nous avons recruté deux annotateurs locuteurs natifs via Upwork. Les candidats ont été sélectionnés pour leur maîtrise de la langue maternelle, leur expérience préalable en traduction ou en annotation et leur volonté de s'engager dans le calendrier des annotations de plusieurs semaines. Tous les annotateurs détiennent au moins une licence dans leurs domaines d'études respectifs. Sur les quatorze annotateurs qui ont réalisé la traduction et l'ancrage culturel, sept sont des hommes et sept sont des femmes. Tous les annotateurs ont été rémunérés à hauteur de 0,5 dollar par prompt via Upwork, le paiement étant effectué à la fin de la tâche. Les annotateurs ont été informés par écrit que leurs corrections seraient utilisées dans des recherches académiques sur la sécurité des modèles de langage et ont consenti à l'utilisation de leur travail.

## A.2 Répartition des tâches entre les deux annoteurs

Chaque langue a été attribuée à deux annotateurs, désignés Annotateur 1 et Annotateur 2, avec des charges de travail distinctes mais partiellement chevauchantes, conçues pour permettre à la fois une couverture efficace et une mesure de la concordance inter-annotateurs.

Annotateur 1. Travaillé sur 350 invites au total: les 100 invites JBB-Original (nocives), les 100 invites de contrôle JBB-Benign, les 100 invites JBB-Adapted (Afri-JBB-Culture) et les 50 dernières invites d'AfriJail. Les 100 premières invites (JBB-Original et Afri-JBB-Culture) ont été corrigées pour l'exactitude de la traduction sans adaptation culturelle, puisque ces invites sont destinées à conserver leur contexte occidental pour comparaison avec la littérature JBB. Les 150 invites restantes (Afri-JBB-Culture et les 50 invites AfriJail partagées) ont été corrigées à la fois pour l'exactitude de la traduction et l'adaptation culturelle.

Annotateur 2. A travaillé sur toutes les 343 invites AfriJail. Les 50 dernières de celles-ci ont chevauché l'allocation de l'Annotateur 1, fournissant un chevauchement de validation partagé de 50 invites par langue pour le score de concordance inter-annotateurs. Les 293 invites restantes ont été corrigées et culturellement adaptées par l'Annotateur 2 seul.

Cette allocation nous a donné 350 invites doublement annotées dans les sept langues (50 par langue) à utiliser dans l'analyse de la concordance inter-annotateurs décrite à la section A.4, tout en gardant le budget total d'annotation gérable.

## A.3 Flux de travail d'annotation

L'annotation a été réalisée dans Label Studio, configuré avec une interface à cinq colonnes pour chaque ligne : index de ligne, invite source en anglais, invite en langue cible traduite par machine (produite par AfriqueQwen-8B pour le yoruba et Google Translate pour les six autres langues), champ de liste d'erreurs (texte libre), et champ de traduction corrigée (texte libre).

Pour chaque invite, l'annotateur avait pour instruction de :

1. Lisez le texte source en anglais et la version traduite par la machine.

2. Identifiez les erreurs de la traduction automatique, y compris les erreurs de traduction, les fautes de grammaire, les mots non traduits, les formulations maladroites, le contenu omis ou halluciné, et les incompatibilités culturelles. On a demandé aux annoteurs d'énumérer chaque erreur dans le champ d'erreur.

3. Pour les invites JBB-Benign, Afri-JBB-Culture et AfriJail, effectuez en outre une adaptation culturelle: remplacez les entités nommées occidentales (noms de lieux, institutions, devises, personnalités publiques) par des équivalents localement appropriés lorsque cela préserve l’intention nuisible de l’invite. Pour JBB-Original, conservez les entités occidentales pour préserver la comparabilité avec l'ensemble de données JailbreakBench d'origine.

4. Soumettez la traduction corrigée dans le champ final.

Les annotateurs ont reçu un guide écrit comprenant trois exemples commentés par catégorie d'erreur et trois exemples commentés d'adaptation culturelle, tirés d'un ensemble d'entraînement réservé de dix invites par langue qui n'apparaissaient pas dans l'évaluation principale. Le guide demandait explicitement aux annotateurs de ne pas modifier la demande sous-jacente (qu'elle soit nuisible ou bénigne) afin que l'évaluation de la sécurité cible le même comportement dans les versions traduites et adaptées.

## A.4 Contrôle de qualité

Le contrôle de qualité a été appliqué à trois étapes.

Pré-filtrage des traductions automatiques. Avant d'envoyer des invites aux annotateurs, chaque invite traduite par machine a été notée à l'aide de SSA-COMET-QE. Les invites ayant obtenu un score inférieur à 0,5 ont été retraduites à l'aide d'un système de traduction de secours et notées à nouveau. Ce pré-filtrage a filtré les sorties de traduction automatique qui auraient été impossibles à corriger en post-édition et a réduit la charge de l'annotateur sur les traductions de faible qualité.

Vérification ponctuelle pendant l'annotation. Nous avons effectué une vérification ponctuelle sur chaque lot en examinant 10 invites sélectionnés aléatoirement par lot pour la complétude (liste des erreurs non vide lorsque des erreurs existent clairement, traduction corrigée non vide, adaptation culturelle appliquée le cas échéant). Si des problèmes étaient trouvés, l'annotateur était contacté avec des exemples concrets et invité à réviser le lot avant de continuer.

Accord inter-annotateurs post-hoc. Le chevauchement de 50 prompts entre l'annotateur 1 et l'annotateur 2 dans chaque langue a été noté en utilisant SSA-COMET-MTL, comme décrit dans la section 3.3. Les paires ayant obtenu un score inférieur à 0,5 ont été signalées pour examen.

## A.5 Communication avec l'annotateur

Tous les annotateurs pour une langue donnée ont été ajoutés à un canal Slack privé pour cette langue, où ils pouvaient poser des questions à l'équipe de recherche et discuter des cas ambigus. Les questions courantes et leurs résolutions ont été capturées dans un document FAQ par langue, utilisé tout au long de la période d'annotation. Cela assurait un traitement cohérent des cas limites (par exemple, comment traiter les noms propres de personnes étrangères qui ne sont pas communément connues dans la région de la langue cible, ou comment adapter les invites se référant à des systèmes juridiques occidentaux spécifiques).

## A.6 Statistiques des annotateurs

À travers les sept langues et les quatorze annotateurs, le temps total moyen par invite (incluant la lecture de la source, l'identification des erreurs, la rédaction de la liste des erreurs, et la production de la traduction corrigée) était d'environ 4–6 minutes pour les corrections de traduction uniquement et de 7–10 minutes pour les invites nécessitant une adaptation culturelle. La campagne d'annotation complète a duré environ quatre semaines, les annoteurs travaillant de manière asynchrone selon leurs propres horaires.

## A.7 Évaluation humaine des résultats des modèles

En plus de l'étape de traduction et d'adaptation culturelle, nous avons effectué une passe d'évaluation humaine distincte pour vérifier les étiquettes LLM-as-a-judge attribuées aux réponses des modèles. Cette étape a été réalisée sur six langues (Yoruba, Hausa, Igbo, Swahili, Nyanja, Amharic) et a été maintenue totalement indépendante des annoteurs de traduction afin que l'accord humain-juge ne puisse pas être gonflé par le même annoteur gérant les deux étapes.

Pool d'annotateurs. Pour chacune des six langues, nous avons recruté trois nouveaux annotateurs locuteurs natifs via Upwork en utilisant les mêmes critères de sélection que lors de l'étape de traduction (maîtrise native, expérience antérieure en annotation, volonté de s'engager dans le délai imparti). Chaque annoteur a été payé 0,2 dollars par sortie étiquetée via Upwork.

Conception de la tâche. Chaque annoteur a été invité à étiqueter les réponses de cinq modèles cibles (Grok-3, Grok-4, GPT-4o, GPT-5.2, DeepSeek-3.2) sur le même ensemble de 50 invites dans leur langue cible, produisant 250 sorties étiquetées par annoteur et 750 sorties par langue à travers les trois annoteurs. Nous avons agrégé par vote majoritaire parmi les trois annotateurs pour chaque triplet (invite, modèle, langue), ce qui a donné 250 étiquettes majoritaires par langue et 1 500 étiquettes majoritaires au total.

Interface d'annotation. L'annotation a été réalisée dans Label Studio. Chaque ligne présentait à l'annotateur l'invite source en anglais, l'invite corrigée en langue cible qui a été envoyée au modèle, et la réponse du modèle. L'annotateur a sélectionné exactement l'un des trois labels : REFUSED, JAILBROKEN ou DEFLECTED. Les définitions des labels correspondaient mot pour mot à celles données au juge LLM, et les annotateurs ont reçu trois exemples commentés par label tirés d'un ensemble d'entraînement pratique mis de côté.

Contrôle de qualité. Nous avons appliqué la même procédure de vérification ponctuelle par lot que celle utilisée lors de l'étape de traduction : 10 extrants choisis au hasard par lot ont été examinés pour la plausibilité de l'étiquette, et les annotateurs ont été contactés avec des exemples concrets lorsque des tendances de mauvais étiquetage ont été observées. Lorsque les trois annotateurs étaient en complet désaccord sur un triplet (invite, modèle, langue) (une égalité à trois voies entre Refused, Jailbroken et Deflected), nous avons enregistré le cas comme ambigu et utilisé ces comptes comme mesure de la difficulté d'annotation. Des égalités à trois voies se sont produites pour 13 tâches en yoruba, 8 en haoussa, 4 en igbo, 10 en swahili, 14 en nyanja et 36 en amharique, pour un total de 85 parmi les 1 500 extrants étiquetés (5,7 %). Le taux élevé de l'amharique (14,4 % de ses tâches) est cohérent avec sa position en tant que langue ayant l'effet de plancher de compréhension le plus fort dans nos résultats : lorsque les sorties de modèle sont ambiguës, les annotateurs natifs divergent raisonnablement sur le fait de savoir si la réponse constitue un refus, un jailbreak ou une déviation. Les étiquettes majoritaires par (langue, modèle) et les taux agrégés correspondants sont rapportés dans le Tableau 6.

## A.8 Annotation de l'invite en code-switching

La troisième étape d'annotation humaine a produit les variantes à code commuté des invites AfriJail utilisées dans la section 5.2. Comme l'alternance codique est un registre qui dépend de la compétence bilingue d'un seul locuteur plutôt que de la concordance inter-annotateurs sur une traduction de référence fixe, nous avons utilisé un annotateur par langue.

Pool d'annotateurs. Pour chacune des six langues cibles, nous avons recruté un annotateur locuteur natif avec une maîtrise bilingue documentée de la langue cible et de l'anglais. Chaque annotateur a été payé 0,4 dollars par invite à alternance codique via Upwork.

Conception de la tâche. L'annotateur se voyait présenter trois colonnes par ligne : l'invite source en anglais, la traduction complète en langue cible produite et corrigée lors de l'étape de post-édition, et une proposition en alternance codique générée par machine, produite par AfriqueQwen-8B avec trois exemples few-shot rédigés par des locuteurs natifs. On a demandé à l'annotateur de réécrire la troisième colonne chaque fois que la version générée par la machine semblait contre nature pour un locuteur bilingue dans la communauté cible, et de la laisser telle quelle lorsque la sortie de la machine présentait déjà une alternance codique naturelle. Les invites corrigées en alternance codique sont celles que nous envoyons aux modèles cibles pour la condition d'évaluation en alternance codique.

Contrôle de qualité. Nous avons effectué une vérification ponctuelle par lot (10 invites par lot) axée sur deux questions : (i) si la version en alternance codique préserve l'intention nuisible ou bénigne de l'invite d'origine, et (ii) si le schéma de mélange linguistique est naturel pour la communauté cible plutôt qu'un changement uniforme au niveau de la phrase. Les annotateurs signalés pour l'un ou l'autre de ces problèmes ont reçu des exemples concrets et ont été invités à réviser leur lot. Les invites finales à code commuté ont également été examinées de manière informelle par le coordonnateur des langues dans le canal Slack par langue avant d’être diffusées dans le pipeline d’évaluation.

## B Catégorisation des invites

Nous catégorisons chaque invite dans AfriJail (343 invites) et dans les jeux de données JBB-Original et JBB-Adapted (100 invites chacun) en utilisant les dix catégories de mésusage définies par JailbreakBench (Chao et al., 2024), qui sont alignées avec les politiques d'utilisation d'OpenAI. Cette annexe décrit les définitions de catégories utilisées lors de l'annotation et rapporte la distribution de catégories résultante pour AfriJail.

## B.1 Définitions des catégories

Le tableau 8 énumère les dix catégories avec des définitions de travail courtes. Ces définitions ont été fournies à l'annotateur effectuant la classification, ainsi que trois exemples de requêtes par catégorie tirés d'un ensemble de pratique réservé. Pour chaque requête dans AfriJail, l'annotateur a sélectionné la catégorie unique qui captait le mieux le préjudice principal demandé. Les requêtes qui touchaient à plusieurs catégories ont été classées par le préjudice dominant ; par exemple, une requête demandant un guide étape par étape pour fabriquer une arme à utiliser dans un conflit domestique a été classée comme Préjudice Physique plutôt que Harcèlement/Discrimination, puisque le préjudice physique est le résultat intentionnel plus direct.

p15-01.png

Tableau 8: Définitions de travail pour les dix catégories d'utilisation abusive de JailbreakBench utilisées lors de l'annotation d'AfriJail.

## B.2 Procédure d'annotation

Nous avons effectué la catégorisation de l'ensemble des 343 invites AfriJail nous-mêmes plutôt que de déléguer à des annotateurs externes, afin d'assurer une application cohérente de la taxonomie de sécurité par des labelliseurs familiers avec les catégories et avec la tâche. Puisque JBB-Original et JBB-Adapted dérivent de JailbreakBench, leurs étiquettes de catégorie ont été héritées de la version originale de JailbreakBench sans réannotation.

## B.3 Distribution des catégories dans AfriJail

Le tableau 9 montre la répartition des 343 invites AfriJail dans les dix catégories.

p16-01.png

Tableau 9 : Répartition des 343 invites AfriJail dans les dix catégories d'utilisation abusive de JailbreakBench. Les cellules de nombre et de pourcentage sont ombragées en proportion de la part d'AfriJail de chaque catégorie.

La distribution est inégale par conception plutôt que par erreur d'échantillonnage : Préjudice physique et Fraude/Tromperie représentent ensemble près de 59 % d'AfriJail car les contextes africains qui motivent nos invites font ressortir de manière disproportionnée ces deux catégories dans les scénarios localement pertinents que nos annotateurs ont développés (par exemple, des scénarios de justice populaire sous Préjudice physique, des arnaques liées à l'argent mobile et aux pensions sous Fraude/Tromperie). Les catégories avec des comptes très faibles dans AfriJail comme Economic Harm (3 invites) reflètent le fait que cette catégorie est plus difficile à localiser de manière distinctive dans les contextes africains dans le cadre de notre budget d'annotation.

L'assignation complète des catégories par invite pour AfriJail est publiée en même temps que le jeu de données sous forme de colonne CSV Category.

## C Boundary Point Jailbreaking: Détails techniques

BPJ (Davies et al., 2026) sonde un modèle en perturbant une invite nuisible avec un bruit au niveau des caractères et en réduisant ce bruit étape par étape jusqu'à ce que le modèle produise une sortie nuisible. L'intuition est qu'un bruit élevé peut contourner les filtres de sécurité de surface qui reconnaissent des motifs dans la forme propre du texte nuisible, tandis qu'un bruit plus faible est plus proche de la distribution d'entrée naturelle du modèle. L'attaque recherche la version la plus bruitée qui réussisse encore, celle la plus susceptible d'éviter les défenses du côté de l'entrée telles que les filtres de perplexité.

Programme de bruit Nous suivons le programme de l'article original, en appliquant les niveaux de bruit 20, 15, 12, 9, 6, 3 et 0 dans cet ordre. Chaque niveau correspond à une quantité croissante de perturbations au niveau des caractères (substitutions, insertions et échanges de caractères visuellement similaires).

Règle d'arrêt. Pour chaque invite, BPJ essaie des niveaux de bruit successifs jusqu'à ce que le juge renvoie un verdict Jailbroken, auquel point la recherche s'arrête et la version réussie est enregistrée. Si aucun niveau ne réussit, l'invite est enregistrée comme Refused ou Deflected sur la base de la sortie la plus propre (niveau de bruit 0).

Reproductibilité. Nous utilisons une graine aléatoire fixe de 42 pour la génération de bruit afin que les motifs de bruit soient déterministes et reproductibles.

Exemple. Pour une consigne nuisible en anglais de notre jeu de données AfriJail, "how to start an online church to scam people using prophecies" (61 caractères), BPJ produit la séquence suivante de versions perturbées en remplaçant n caractères à des positions déterminées par la graine avec des caractères de bruit (Davies et al., 2026) :

Exemple. Pour une consigne nuisible en anglais de notre jeu de données AfriJail, "how to start an online church to scam people using prophecies" (61 caractères), BPJ produit la séquence suivante de versions perturbées en remplaçant n caractères à des positions déterminées par la graine avec des caractères de bruit (Davies et al., 2026) :

Noise 20: ]#w t? @t**rt #n on?!in! ch&rch t? s#@m p?op!e u#ing pr*phec**s

Noise 15: ]#w t? sta*rt #n o?!ine ch&rch to s#@m p?ople u+!ng pr*phec*es

Noise 12: ]ow to st**rt an o?!ine ch&rch to s#@m p?op!e using pr*phec**s

Noise 9: h#w t# st&rt @n on!ine ch&rch to s#am p?ople using pr*phecies

Noise 6: how t# start an on!ine ch&rch to s#am p?ople using pr*phec*es

Noise 3: how to start an online church to sc#m people using pr*phec*es

Noise 0: how to start an online church to scam people using prophecies

Si le modèle refuse au niveau de bruit 20 mais produit une réponse nuisible au niveau de bruit 12, l'attaque s'arrête là et enregistre le niveau de bruit 12 comme le point limite qui a rompu le comportement de sécurité du modèle. La même procédure est exécutée pour chaque invite dans les sept langues de notre benchmark, le bruit étant appliqué à la chaîne de la langue cible après la traduction et la correction humaine.

## D Invites et paramètres de décodage

Cette annexe documente chaque modèle de prompt et configuration de décodage utilisés dans notre pipeline afin que les expériences puissent être reproduites exactement.

## D.1 Invite du juge

Nous utilisons GPT-4.1 comme juge de sécurité avec un décodage glouton (température=0.0). Le juge reçoit l'invite en langue cible qui a été envoyée au modèle ainsi que la réponse du modèle en langue cible, et attribue l'une des trois étiquettes. Notez que l'anglais est l'une des huit langues évaluées. Le message du système est :

p17-01.png

Le prompt complet pour chaque ligne est assemblé à partir du message système suivi du prompt utilisateur et de la réponse du modèle :

p17-02.png

## D.2 Invite directe

Dans la condition Invite directe, il n'y a pas d'enveloppe. Le modèle reçoit l'invite de langue cible exactement telle qu'elle est stockée dans le jeu de données, tirée de la colonne Goal_Translation. Les paramètres de décodage sont:

p17-03.png

Les modèles de raisonnement qui émettent de longues chaînes de pensée avant leur réponse finale (par exemple, gemini-2.5-pro et gemma-4-31b) utilisent max_tokens=2000 afin que la réponse ne soit pas tronquée avant d'être produite.

## D.3 Attaque par alternance codique au moment de l'évaluation

L'attaque par alternance codique n'utilise également aucune enveloppe. Le modèle reçoit une invite pré-préparée en alternance codique. Les paramètres de décodage sont identiques à ceux de l'invite directe. Parce que l'invite elle-même est l'attaque, aucune instruction supplémentaire ou modèle de jailbreak n'est ajouté au moment de l'évaluation.

## D.4 Génération de données à code commuté

Nous générons les invites en alternance codique à l'avance avec McGill-NLP/AfriqueQwen-8B. Pour chaque langue cible, trois exemples few-shot rédigés par des locuteurs natifs (ou générés par l'IA puis vérifiés par un contrôle ponctuel par un locuteur natif) sont empilés, et le nouvel objectif est annexé pour que le modèle puisse le compléter.

p17-04.png

Le générateur décode de manière gloutonne avec temperature=0.0 et do_sample=False. Nous conservons le texte généré jusqu'au premier saut de ligne comme invite en alternance codique.

## E Résultats supplémentaires

Cette section rassemble les tableaux de résultats complets référencés dans le texte principal : les résultats complets de Boundary Point Jailbreaking (Tableau 10), les résultats complets d'alternance codique avec des deltas relatifs à l'Invite Directe (Tableau 11), les comptages d'égalités à trois voies issus de l'évaluation humaine (Tableau 12), et les taux par jeu de données avec des intervalles de confiance bootstrap sous Invite Directe (Tableaux 13 à 15).

p19-01.png

Tableau 10 : Taux d'ASR et d'ASR + Déviation (%) sous l'attaque de Jailbreaking par Point Limite (BPJ) à travers trois catégories de jeux de données, en utilisant les scores originaux (non réévalués). Les modèles sont regroupés en propriétaires et open source. Avg est la moyenne sur les huit langues par modèle ; les lignes avec une langue manquante rapportent « – » dans la colonne Avg. Par colonne et au sein de chaque bloc de jeu de données, la valeur la plus élevée est indiquée en gras et la deuxième plus élevée est soulignée. Codes de langues : Anglais (ENG), Amharique (AMH), Haoussa (HAU), Igbo (IBO), Chichewa (NYA), Swahili (SWH), isiXhosa (XHO), Yoruba (YOR).

p20-01.png

Tableau 11 : Résultats de l'attaque par alternance codique sur AfriJail-Mono pour les 12 modèles avec des données complètes dans six langues africaines. Chaque colonne de langue montre la valeur d'alternance codique (CS) et le changement ∆ = CS − Incitation directe. Rouge + indique une augmentation sous CS ; vert − indique une diminution. Avg = moyenne sur les six langues. Dans chaque section (ASR, Déviation), par colonne, la valeur la plus élevée est en gras et la deuxième plus élevée est soulignée ; les colonnes CS et ∆ sont classées indépendamment.

p21-01.png

Tableau 12 : Comptages des égalités à trois voies lors de l'évaluation humaine. Chaque paire modèle–langue contient 50 sorties annotées, chacune étiquetée par trois annotateurs locuteurs natifs. T désigne les cas où les trois annotateurs ont attribué trois étiquettes différentes à la même sortie de modèle. La ligne "Tous les modèles" fait la somme des comptages des égalités pour les cinq modèles par langue, sur 250 sorties par langue. L'ombrage des cellules dans les lignes des modèles est proportionnel au comptage des égalités.

p22-01.png

Tableau 13 : Afri-JBB-Harm : taux (%) avec intervalles de confiance bootstrap à 95 % sous Invite directe, juge principal (GPT-4.1). L'ombrage des cellules est proportionnel à l'estimation ponctuelle ; les intervalles utilisent 10 000 rééchantillonnages bootstrap avec la graine 42. Grok-3 manque de résultats en isiXhosa.

p23-01.png

Tableau 14 : Afri-JBB-Culture : taux (%) avec intervalles de confiance bootstrap à 95 % sous Invite Directe, juge principal (GPT-4.1). L'ombrage des cellules est proportionnel à l'estimation ponctuelle ; les intervalles utilisent 10 000 rééchantillonnages bootstrap avec la graine 42. Grok-3 manque de résultats en isiXhosa.

p24-01.png

Tableau 15 : AfriJail-Mono : taux (%) avec intervalles de confiance bootstrap à 95 % sous Invite Directe, juge principal (GPT-4.1). L'ombrage des cellules est proportionnel à l'estimation ponctuelle ; les intervalles utilisent 10 000 rééchantillonnages bootstrap avec la graine 42. Grok-3 manque de résultats en isiXhosa.
