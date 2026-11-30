> Machine translation (fr) of "Improving Amharic Information Retrieval with Translative and Multi-Agent Debate Retrieval Augmented Generation" by Abel Alemu Jotie, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.6/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amélioration de la recherche d'information en amharique par génération à enrichissement contextuel translative et par débat multi-agents

Abel Alemu Jotie, Prasenjit Mitra

**Affiliations**  
Abel Jotie, Prasenjit Mitra  
Carnegie Mellon University Africa  
Kigali, Rwanda  


## Résumé

La génération à enrichissement contextuel (RAG) a été utilisée pour améliorer l'exactitude et la transparence des résultats produits par les grands modèles de langage (LLM) en intégrant des connaissances externes ; cependant, l'application du RAG aux langues peu dotées présente des défis uniques, notamment des représentations de plongement médiocres, une faible qualité de recherche et des lacunes sémantiques causées par la rareté des documents numériques. Dans cette recherche, nous abordons ces défis pour une langue à faibles ressources sélectionnée, l'amharique, en utilisant des techniques de RAG basées sur la traduction et le débat pour améliorer la récupération et le raisonnement. Cet article expose les principaux problèmes et lacunes de la recherche sur l'application de la RAG aux langues peu dotées en ressources et introduit une méthode pour améliorer les performances de la RAG pour l'amharique. De plus, nous présentons le premier banc d'essai complet de génération à enrichissement contextuel en amharique (ARGB), conçu pour capturer les contraintes grammaticales, culturelles et spécifiques au système d'écriture de la langue amharique. ARGB évalue non seulement la qualité de récupération et de génération, mais aussi la robustesse au bruit, la robustesse contrefactuelle, le rejet négatif et l'intégration d'informations multisources, fournissant une évaluation holistique des capacités de RAG. Le jeu de données, qui couvre un large éventail de catégories, est évalué à l'aide de multiples métriques d'évaluation. En outre, nous démontrons que, à l'aide de notre ensemble de données, les méthodes basées sur la traduction et sur le débat améliorent considérablement divers aspects de l'évaluation du pipeline RAG en amharique. Ce travail vise à améliorer la fiabilité, l'accessibilité et l'inclusivité des systèmes d'IA pour les locuteurs amhariques tout en fournissant un cadre évolutif pour d'autres langues à faibles ressources. Les progrès actuels sur le code et le benchmark peuvent être trouvés à ce lien GitHub : lien.

## Mots-clés

LLM, génération à enrichissement contextuel (RAG), débat multi-agents, société d'agents, langue peu dotée, amharique

## 1. Introduction

Les LLM ont transformé le traitement automatique des langues en permettant des performances élevées dans des tâches telles que les systèmes de questions-réponses en domaine ouvert, le résumé automatique, le raisonnement et la génération de dialogues (Brown et al., 2020 ; Radford et al., 2019). Cependant, malgré une meilleure compréhension et génération du langage, les LLMs restent limités par les connaissances statiques encodées dans leurs paramètres. Ils sont sujets aux hallucinations, aux inexactitudes factuelles et aux connaissances internes obsolètes (Farquhar et al., 2024; Lewis et al., 2020).

Le RAG est apparu comme une approche permettant d’atténuer ces problèmes en fondant les résultats du modèle sur des documents extraits de sources externes (Lewis et coll., 2020). En combinant un retriever avec un modèle génératif, les systèmes RAG améliorent la cohérence factuelle et fournissent des preuves traçables des réponses générées (Shuster et al., 2021; Gao et al., 2023). Malgré son succès démontré dans des contextes à ressources élevées, l'adaptation de RAG à des langues à faibles ressources reste insuffisamment étudiée.

Les langues à faibles ressources font face à des barrières structurelles et techniques qui limitent l'efficacité des systèmes de récupération augmentée. Tout d'abord, les représentations de plongement pour les langues peu dotées sont souvent plus faibles en raison de données de pré-entraînement limitées, ce qui entraîne un mauvais alignement sémantique entre les requêtes et les documents (Miao et al., 2024). Deuxièmement, la rareté et la qualité inégale des corpus numériques réduisent le rappel et la couverture de la récupération (Kazi et al., 2025). Troisièmement, les caractéristiques linguistiques telles que la morphologie riche, la variation du système d'écriture et les outils standardisés limités dégradent encore les performances de la récupération (Wiemerslage et al., 2022). Ensemble, ces défis conduisent à une faible qualité de récupération, ce qui a un impact direct sur la fiabilité de la production en aval.

L’amharique, une langue à faibles ressources largement parlée en Éthiopie, en Afrique, illustre ces défis. Les ressources disponibles pour le pré-entraînement et le réglage fin des modèles de langage amharique restent limitées, les systèmes basés sur RAG étant largement inexplorés. Deuxièmement, il existe des caractéristiques linguistiques uniques de l'amharique qui nécessitent une étude spécialisée. Par exemple, la langue présente des structures morphologiques uniques pour encoder l'accord sujet-objet-verbe, marquer le genre et le nombre, et supporter la formation de mots dérivationnels (Amberber, 2023). De plus, des proverbes uniques, des significations culturellement intégrées, et le système d'écriture distinctif Ge'ez contribuent davantage à cette variation (Mengistu, 2018; Eid, 2021). En termes de ressources pour le RAG, il n'existe actuellement aucun banc d'essai largement adopté spécifiquement conçu pour évaluer la génération à enrichissement contextuel en amharique. Cette lacune d'infrastructure entrave le développement et le déploiement de systèmes pratiques tels que les applications de chatbots de santé dans des régions à ressources limitées comme l'Éthiopie, malgré leur fort potentiel pour réduire la pression sur des services surchargés et diminuer les coûts opérationnels (Manyazewal et al., 2021; Bank, 2023).

p02-patch01.png

Figure 1 : Défis linguistiques et systémiques dans la réponse aux questions en amharique. Le benchmark aborde des contraintes uniques dans les systèmes d'écriture et de calendrier.

Cette recherche vise à combler ces limites en étudiant comment la génération à enrichissement contextuel peut être adaptée pour fonctionner plus efficacement dans des contextes à faibles ressources. Plus précisément, nous utilisons deux techniques basées sur l'architecture TraSe (Ipa et al., 2025) et la RAG augmentée par débat (Hu et al., 2025). L'architecture TraSe exploite la traduction interlingue pour améliorer la génération de sorties textuelles avec une synthèse améliorée (appliquée à l'étape de génération). En outre, nous adoptons une approche de récupération et de génération axée sur le débat, où les agents proposent, critiquent et évaluent les réponses / contextes candidats pour affiner itérativement les réponses / récupération. L'objectif est d'améliorer la précision du raisonnement et de la récupération et de réduire les hallucinations, ce qui est particulièrement important pour les langues à ressources limitées avec des données de récupération rares ou biaisées (Chari et al., 2025).

Au-delà des améliorations méthodologiques, cette recherche répond également au besoin critique d'infrastructure d'évaluation. Nous introduisons un banc d'essai RAG amharique factuel, de domaine ouvert et complet avec des réponses extractives. Actuellement, il n'existe qu'un seul banc d'essai de systèmes de questions-réponses accessible au public pour l'amharique, Amh-QuAD (Taffa et al., 2024), qui a été développé à partir du jeu de données de l'archive Wikipédia amharique et d'une annotation manuelle. Cependant, les contextes définis pour l'extraction ne sont pas suffisamment grands (seulement quelques phrases) pour représenter un espace de connaissances avec une couverture élevée et des mesures de qualité de récupération précises. Pour améliorer cela, nous définissons les benchmarks avec de grands contextes ou des articles entiers à extraire. En outre, outre les mesures de précision de récupération, notre benchmark évalue quatre qualités importantes dans un système RAG: la robustesse au bruit, le rejet négatif, l'intégration de l'information et la robustesse contrefactuelle, assurant une évaluation complète (Chen et al., 2024).

En résumé, cette recherche vise à (1) analyser les principaux défis de l'application de la RAG aux langues à faibles ressources, (2) proposer un cadre de RAG basé sur la traduction et augmenté par le débat adapté à l'amharique qui aborde les contraintes de faibles ressources et les caractéristiques spécifiques à la langue, démontrant des améliorations significatives par rapport aux méthodes de base, et (3) le développement du premier ensemble de données RAG amharique pour soutenir l'évaluation systématique à travers des mesures variables. Grâce à ces contributions, le projet vise à renforcer le soutien de l'IA pour les locuteurs amhariques et à démontrer des méthodes pouvant bénéficier à d'autres langues à faibles ressources.

## 2. Travaux connexes

## 2.1. Génération à enrichissement contextuel avancée et évaluation comparative

La génération à enrichissement contextuel (RAG) standard réduit considérablement les hallucinations des LLM en ancrant la génération dans des documents externes. Les progrès récents se sont concentrés sur l'optimisation de l'interaction entre le retriever et le générateur. Par exemple, (Jiang et al., 2023) a introduit Forward-Looking Active REtrieval (FLARE), une technique où le modèle de langage décide activement quand et quoi récupérer pendant le processus de génération en fonction de sa confiance interne concernant les jetons à venir. Bien que ces méthodes de récupération active soient très efficaces dans les langues bien dotées, elles reposent fortement sur les connaissances internes robustes du LLM de base, une capacité souvent absente des modèles de langage pour les langues peu dotées.

Au fur et à mesure que les architectures RAG ont mûri, l'évaluation de leur véritable efficacité a nécessité des cadres plus sophistiqués qu'une simple précision de correspondance exacte. (Chen et al., 2024) ont établi un paradigme d’évaluation fondamental en introduisant un référentiel complet conçu pour évaluer quatre capacités LLM critiques dans les systèmes RAG: la robustesse du bruit (filtrage des documents récupérés non pertinents), le rejet négatif (refus de répondre lorsque les documents récupérés manquent d’informations), l’intégration de l’information (synthèse des réponses à partir de plusieurs documents) et la robustesse contrefactuelle (reconnaissance et rejet de fausses informations dans le contexte). Notre référence amharique proposée adopte directement ces quatre dimensions critiques pour fournir la première évaluation rigoureuse des systèmes RAG en amharique.

## 2.2. Débat multi-agents dans les LLM et les RAG

Pour améliorer encore le raisonnement et la cohérence factuelle, des recherches récentes ont exploré des cadres de débat multi-agents. (Du et al., 2024) ont démontré que plutôt que de s'appuyer sur un seul passage génératif, l'instantiation de plusieurs agents LLM pour proposer, critiquer et affiner de manière itérative leurs réponses conduit à un consensus significativement plus factuel et logiquement solide.

Ce paradigme de débat a récemment été étendu aux architectures RAG. (Hu et al., 2025) ont introduit un cadre RAG augmenté par le débat où des agents distincts évaluent à la fois les contextes récupérés et les réponses candidates. En débattant de manière itérative de la pertinence des documents récupérés et de la fidélité du texte généré, le système filtre efficacement les récupérations trompeuses ou de faible qualité. Cette approche est très pertinente pour notre travail, car le raffinement axé sur le débat est un mécanisme puissant pour atténuer l'impact des données de récupération éparses, biaisées ou bruitées couramment rencontrées dans les environnements à faibles ressources.

## 2.3. RAG dans les langues à faibles ressources

L'extension du RAG aux langues peu dotées présente des défis uniques, principalement en raison de la faiblesse des représentations de plongement et du manque de corpus numérisés (Li et Ke, 2025). Une contribution notable comblant cette lacune est le travail de (Ipa et al., 2025), qui ont étudié les contraintes de performance de RAG en bangla. Parce que les modèles standard comme Llama-2 ont du mal avec le raisonnement natif dans les langues sous-représentées, ils ont introduit l'architecture TraSe. TraSe contourne les déficiences de la langue maternelle grâce au "prompting translatif" : la traduction de la requête et du contexte récupéré en anglais pour un traitement génératif, et la traduction de la réponse finale en bangla. De plus, TraSe utilise une stratégie de génération multi-prompte couplée à un sélecteur basé sur LLM pour identifier la réponse candidate la plus précise. Notre méthodologie adapte cette stratégie de traduction interlingue pour exploiter les capacités de raisonnement des LLM à ressources élevées pour l'amharique.

## 2.4. Systèmes de questions-réponses et jeux de données pour l'amharique

Malgré la croissance rapide des ensembles de données d’évaluation du TALN, l’amharique reste gravement sous-représenté. L'effort fondateur dans ce domaine est Amh-QuAD, introduit par (Taffa et al., 2024), qui constitue le premier benchmark de question-réponse en amharique publiquement disponible. Développé en utilisant des annotations manuelles du dump de Wikipédia en amharique, Amh-QuAD a été une première étape vitale. Cependant, les contextes fournis pour l'extraction dans cet ensemble de données sont limités à quelques phrases seulement. Cette brève fenêtre contextuelle est insuffisante pour évaluer les capacités complexes de récupération et de synthèse requises dans les systèmes RAG modernes. Notre travail comble cette lacune en introduisant un référentiel complet comprenant des contextes de longueur d'article, conçu explicitement pour évaluer la robustesse du bruit, le rejet négatif et l'intégration de l'information en amharique.

## 3. Méthodologie

Pour déployer efficacement le Retrieval-Augmented Generation (RAG) dans le contexte sévèrement contraint en ressources de la langue amharique, nous proposons une méthodologie multifacette conçue pour surmonter à la fois les déficits génératifs et la volatilité de la récupération. Plus précisément, nous adaptons et intégrons deux paradigmes avancés : TraSe-based Translative RAG et Debate-Augmented Generation. En outre, pour évaluer rigoureusement ces interventions, nous construisons un nouvel ensemble de données de référence RAG amharique multidimensionnel.

## 3.1. Récupération basée sur TraSe

Cette approche s'appuie sur des résultats empiriques récents démontrant que la traduction des requêtes et des contextes récupérés dans une langue bien dotée peut améliorer substantiellement la qualité de la génération dans les pipelines RAG (Ranaldi et al., 2025). Bien que les modèles de fondation comme LLaMA présentent des capacités avancées de raisonnement zero-shot, leurs performances sur les langues peu dotées telles que l'amharique sont fortement limitées par le manque de données de pré-entraînement. Ce déficit entraîne généralement une tokenisation sous-optimale, une fragmentation morphologique et une synthèse sémantique plus faible dans la langue cible.

Pour contourner ces contraintes linguistiques, nous adaptons l'architecture TraSe (Ipa et al., 2025) afin de dissocier la langue de récupération de la langue de raisonnement. Comme illustré dans la Figure 2, la méthode établit un pont interlingue : la requête amharique originale et les contextes amhariques récupérés sont d'abord traduits en anglais. En alimentant ces traductions en anglais dans le modèle génératif, le système exécute un raisonnement complexe, une synthèse et une intégration d'informations dans un espace de langue à ressources élevées où le LLM est le plus compétent. Enfin, la sortie synthétisée en anglais est traduite en amharique. Cette approche fournit une réponse fluide, précise et contextuelle à l'utilisateur sans nécessiter un réglage fin étendu et gourmand en ressources dans la langue native.

## 3.2. RAG amélioré par débat

Les techniques de débat multi-agents sont de plus en plus utilisées pour améliorer la factualité et les capacités de raisonnement des grands modèles de langage (LLMs) (Du et al., 2024). Les avantages de cette approche — à savoir une réduction des hallucinations et une cohérence logique approfondie — peuvent être intégrés de manière transparente dans les phases de récupération et de génération du pipeline RAG. En orchestrant un débat entre des agents assignés à des rôles distincts, nous permettons une exploration complète des différentes perspectives, optimisant ainsi à la fois la précision de la récupération et la qualité de la génération.

## 3.2.1 Débat sur la récupération

Pendant la phase de récupération, un débat à plusieurs tours affine itérativement le processus de recherche. Les agents évaluent et ajustent de manière collaborative le pool de requêtes et les passages récupérés pour corriger les biais inhérents, améliorer la formulation des requêtes et élargir la couverture sémantique. Ce processus génère un ensemble de documents hautement optimisé et riche en contexte pour la génération en aval.

## 3.2.2. Débat de réponse

Après la récupération des documents les plus pertinents, un débat secondaire multi-agents est mené lors de la phase de génération de réponse. Ce mécanisme permet aux LLMs de s'interroger mutuellement et d'identifier des défauts dans le raisonnement et les assertions factuelles de chacun, convergeant vers une réponse finale hautement précise. De manière cruciale, l'attribution de rôles distincts force les modèles à adopter des contraintes spécialisées, générant des insights nuancés qui sont peu susceptibles d'émerger d'une requête standard en une seule passe.

Pour assurer une dialectique rigoureuse et structurée tout au long des étapes de récupération et de réponse, les agents sont instanciés avec les trois rôles distincts suivants:

Agent Proposant : Défend la validité de la requête actuelle ou de la réponse candidate, en argumentant que l'information récupérée ou la réponse initiale est pertinente et suffisante. Au cours de la phase de génération, il formule une réponse primaire basée sur le contexte récupéré et l'affine de manière itérative en répondant aux commentaires du Challenger.

Agent Challenger: Adopte une position adverse pour critiquer la requête actuelle, les résultats de récupération ou la réponse générée en identifiant activement les lacunes logiques, les erreurs factuelles ou les omissions. Il propose des modifications de requête pendant la récupération et remet en question de manière itérative les assertions du Proposant pendant la génération.

Agent Juge : Agit en tant qu'arbitre impartial, évaluant les arguments et contre-arguments présentés par l'Agent Proposant et l'Agent Challenger. Il détermine quelles requêtes exécuter ou quelles réponses candidates finaliser, garantissant que les sorties finales sont précises, robustes et complètes.

## 3.3. Construction du corpus et du benchmark en amharique

L'ARGB est développé à l'aide du jeu de données amharique Wikipedia dump en sélectionnant les pages principales avec une taille minimale de 2 KB. Le texte est nettoyé et normalisé pour supprimer le balisage, les incohérences et les artefacts non textuels. Les pages/articles sont ensuite découpées en segments non chevauchants de cinq phrases, l'ID de la page étant conservé pour les tâches de récupération. À partir de ces segments, des paires question–réponse factuelles de types nombre, texte et date sont constituées, couvrant 15 domaines diversifiés. À ce jour, un total de 40 articles ont été utilisés dans le processus de construction. La distribution des différents types de questions est présentée dans le tableau ci-dessous.

p04-01.png

Tableau 1: Composition de l'ensemble de données RAG amharique

Pour évaluer rigoureusement la compréhension de la langue maternelle, l'ARGB intègre des requêtes qui couvrent divers contextes culturels, variations morphologiques, déplacements sémantiques et systèmes d'écriture hétérogènes (comme illustré à la Figure 1). Une caractéristique clé du benchmark est son inclusion de systèmes numériques doubles, reflétant le mélange courant dans le monde réel des chiffres arabes et gé'ez dans les textes amhariques. Par conséquent, le benchmark teste la capacité du modèle à synthétiser avec précision les contextes extraits à travers ces différents formats orthographiques. De plus, le jeu de données présente intentionnellement des questions ancrées dans le contexte culturel, historique et géographique unique de l'Éthiopie, garantissant que l'évaluation mesure la véritable connaissance localisée plutôt qu'une simple traduction littérale.

Pour garantir une couverture thématique complète, les requêtes du banc d'essai sont tirées d'un large éventail de catégories, notamment l'histoire, le sport, la science, la politique et d'autres domaines tels que la biographie et le divertissement. Néanmoins, une proportion substantielle du jeu de données est constituée de questions liées à l'histoire. Cette distribution reflète directement la composition intrinsèque du corpus source de Wikipédia en amharique, qui est principalement biaisé vers des sujets historiques. La figure 4 illustre la répartition proportionnelle de ces catégories thématiques au sein de notre ensemble de données principal.

p05-01.png

Figure 2 : Pipeline RAG traductif basé sur TraSe. L'architecture contourne les goulots d'étranglement morphologiques en mappant les requêtes et contextes amhariques vers l'anglais pour un raisonnement LLM à haute ressource, avant de retraduire la réponse synthétisée en amharique.

p05-02.png

p05-03.png

Figure 3 : Échantillons du banc d'essai ARGB. Requêtes bilingues (amharique/anglais) dans les domaines de la langue, de la culture, du sport et de la technologie démontrant les métriques de qualité RAG : rejet négatif (NR) pour l'identification des distracteurs, contrefactuel (CF) pour l'ancrage factuel face à un contexte faux, et intégration d'informations (Int.) pour la synthèse multi-documents. Ces échantillons mettent en évidence les complexités linguistiques et culturelles spécifiques du contexte éthiopien, y compris l'analyse de racines dérivées du guèze et le patrimoine local.

Comme détaillé précédemment, les requêtes d'évaluation sont formulées comme des tâches extractives, dans lesquelles les réponses exactes sont explicitement présentes dans le dépôt Wikipedia amharique. Par conséquent, les réponses de vérité terrain sont structurées pour faciliter la vérification par correspondance exacte. Au-delà de la simple exactitude et précision de la récupération, cependant, des pipelines robustes de génération à enrichissement contextuel (RAG) doivent être évalués selon de multiples dimensions.

p06-01.png

Figure 4 : Répartition des catégories d'ensembles de données couvrant divers sujets.

Robustesse au bruit : La capacité du modèle génératif à filtrer les informations non pertinentes ou trompeuses et à synthétiser une réponse précise exclusivement à partir du contexte pertinent. Pour évaluer cela dans notre benchmark, nous introduisons des documents synthétiques "bruyants" en plus des contextes véridiques pour un sous-ensemble sélectionné de questions. Alors que certaines de ces données bruyantes ont été rédigées manuellement en amharique, d'autres ont été systématiquement traduites à partir du benchmark de génération augmentée par récupération (RGB) établi.

Rejet négatif : La capacité du modèle à reconnaître quand le contexte récupéré manque d'informations suffisantes pour répondre à la requête de l'utilisateur et, par la suite, à refuser de générer une réponse non étayée. Pour tester cela dans le benchmark, nous récupérons intentionnellement des requêtes à partir d'ensembles de données externes dont les réponses n'existent pas dans le dump de Wikipédia en amharique. Cela évalue la propension du LLM à halluciner lorsqu'il est contraint de s'appuyer uniquement sur des contextes récupérés inadéquats.

Intégration de l'information: La capacité du modèle génératif à synthétiser une réponse cohérente en combinant logiquement des faits dispersés dans plusieurs documents distincts. Pour construire ces instances d'évaluation, nous avons identifié des paires de blocs sémantiquement liés mais distincts dans l'ensemble de données de Wikipédia et formulé des questions complexes à plusieurs sauts qui nécessitent l'extraction et la fusion d'informations des deux sources simultanément.

Robustesse contrefactuelle : Mesure de l'adhésion du modèle au contexte récupéré fourni, même lorsque ce contexte contredit ses connaissances paramétriques internes. Pour évaluer cela, nous injectons des questions concernant des faits largement connus dans le système aux côtés de documents délibérément falsifiés et contrefactuels. Cela teste rigoureusement si le LLM privilégie les preuves externes fondées par rapport à ses biais pré-entraînés.

## 3.4. Modèles

Des modèles open-source basés sur LLaMa, affinés pour l'amharique, sont utilisés comme agents pour les trois rôles de débat. Nous sélectionnons deux modèles en raison de leur forte performance dans les tâches en amharique : Walia-LLM (Azime et al., 2024) et Llama-3.2-Amharic (noa, 2025).

## 3.5. Plongements

Pour représenter des requêtes et des contextes de documents dans un espace vectoriel dense, nous utilisons le modèle xlm-roberta-base-finetuned-amharic (Adelani, 2021). Ce modèle est une adaptation de l'architecture multilingue XLM-RoBERTa, affinée sur un corpus amharique dédié pour mieux saisir les nuances sémantiques et morphologiques spécifiques du langage. Grâce à son entraînement spécialisé, il démontre une performance supérieure à celle de XLM-RoBERTa de base, en particulier pour capturer les entités et les contextes localisés, ce qui est crucial pour une récupération précise dans le domaine de l'amharique.

Pour les phases de génération et de débat, les grands modèles de langage (LLMs) ont été déployés en utilisant une configuration de décodage standardisée afin de maintenir un équilibre entre la créativité du raisonnement et l'adhérence aux faits. Plus précisément, nous avons utilisé une température basse de 0,3 et activé le décodage stochastique via l'échantillonnage du noyau (do_sample = True). Les paramètres d'échantillonnage ont été restreints à un seuil top_p de 0,8 et une valeur top_k de 8 pour assurer la sélection de jetons de haute confiance. Pour minimiser la redondance linguistique et encourager la synthèse concise, une pénalité de répétition de 1,05 a été appliquée, avec une longueur de sortie plafonnée à un maximum de 128 nouveaux jetons (max_new_tokens=128).

## 3.6. Évaluation

Nous évaluons la qualité des réponses générées à l'aide de la Précision, définie comme la proportion de réponses factuellement correctes vérifiées par des critères de correspondance exacte. Pour garantir une évaluation robuste et équitable, les réponses de vérité terrain du banc d'essai ont été constituées de manière à tenir compte de diverses permutations linguistiques et possibilités de formatage représentant une réponse correcte, afin que les variations sémantiques valides soient correctement capturées pendant le processus de vérification.

Pour l'évaluation de la robustesse, le taux de rejet mesure le rejet négatif, en particulier, si le modèle refuse correctement de répondre lorsque seuls des documents bruyants ou insuffisants sont fournis. De plus, le taux de correction des erreurs est utilisé pour mesurer la robustesse contrefactuelle, évaluant si le modèle peut identifier les erreurs factuelles dans les documents fournis et générer avec succès la bonne réponse après avoir détecté de telles inexactitudes.

## 4. Résultats

## 4.1 Évaluation de l'exactitude

Les résultats expérimentaux démontrent une progression claire des performances à mesure que la complexité du pipeline de récupération et de raisonnement augmente. Comme le résume le tableau 4.1, les modèles de référence fonctionnant nativement en amharique ont présenté les performances les plus faibles. Walia-LLM et Llama 3.2 Amharic ont obtenu des scores d'exactitude de 22,0 % et 25,0 %, respectivement. Ces résultats mettent en évidence les défis inhérents au traitement des langues peu dotées, où des données de pré-entraînement limitées conduisent souvent à un raisonnement et à une récupération de faits sous-optimaux.

p07-01.png

Tableau 2 : Comparaison de la précision entre les méthodologies de référence et proposées.

L'introduction du pipeline traductif a significativement amélioré les résultats, le modèle Llama 3.2 basé sur la traduction atteignant une exactitude de 29,0 %. Ce gain valide l'hypothèse selon laquelle la projection de requêtes en langue peu dotée vers un espace de langue bien dotée (l'anglais) permet au modèle de mieux exploiter ses connaissances paramétriques et ses capacités avancées de raisonnement.

Le plus haut niveau de performance a été atteint avec la méthode hybride combinant une architecture Translative et fondée sur le débat, qui a obtenu une exactitude de 32,0 %. Cela représente une amélioration relative de 17 % par rapport à la ligne de base native la plus forte. Le succès de cette approche indique que la critique itérative multi-agents couplée à des techniques translatives et à une synthèse réduit les hallucinations du modèle et les lacunes de raisonnement. En permettant aux agents de contre-interroger les contextes récupérés dans un espace riche en ressources, le système peut identifier plus précisément les nuances factuelles souvent perdues dans la génération native en une seule passe.

L'analyse qualitative initiale suggère que l'approche basée sur le débat excelle dans l'identification et la correction des inexactitudes factuelles définitives. Cependant, les performances restent limitées dans les cas d'ambiguïté sémantique élevée où les contextes amhariques récupérés sont rares ou contradictoires. Les itérations futures se concentreront sur l'amélioration du rôle de «juge» ou de «synthétiseur» afin de mieux juger ces scénarios ambigus.

## 4.2. Évaluation de la robustesse

Au-delà de l'exactitude brute, nous avons évalué les modèles sur deux dimensions critiques de la robustesse : le taux de rejet négatif (Negative Rejection Rate, NRR) et le taux de correction des erreurs (Error Correction Rate, CR). Les résultats, détaillés dans le tableau 4.2, révèlent des différences de comportement significatives entre les architectures.

p07-02.png

Tableau 3 : Mesures de robustesse incluant le Taux de Rejet Négatif (NRR) et le Taux de Correction d'Erreur (CR).

Les modèles natifs amhariques ont démontré de très faibles scores NRR et CR, indiquant une forte propension à l'hallucination face à des requêtes sans réponse et une capacité limitée à s'auto-corriger sur la base de preuves récupérées. Spécifiquement, Walia-LLM et Llama 3.2 Amharic ont obtenu des valeurs NRR de seulement 0,03 et 0,035, respectivement. Cela suggère que ces modèles ont du mal à faire la distinction entre le contexte insuffisant et suffisant dans la langue maternelle.

La transition vers un pipeline basé sur la traduction a presque doublé la capacité de correction des erreurs, le CR passant à 0,021. Cela indique que le raisonnement en anglais est considérablement plus efficace pour identifier et corriger les incohérences factuelles. Notre cadre de travail proposé basé sur le débat a obtenu le taux de rejet négatif le plus élevé (0,043), suggérant que l'interrogatoire croisé multi-agents fournit un filtre plus rigoureux pour les requêtes non répondables. Cependant, le plateau de la CR (0,020) indique que, bien que le débat améliore l'exactitude directionnelle, la correction parfaite des erreurs factuelles granulaires reste un défi persistant pour les modèles actuels dans les contextes à faibles ressources.

L'écart de performance observé entre les architectures natives et translatives suggère que les "goulots d'étranglement morphologiques" dans les langues peu dotées en ressources entravent le raisonnement complexe. En découplant la récupération (amharique) du raisonnement (anglais) via le pipeline TraSeinspired, le système accède à des connaissances paramétriques supérieures.

Un aperçu critique émergeant de cette étude est le potentiel des chemins d'inférence hybrides. Alors que le système basé sur le débat translatif donne des résultats supérieurs, il encourt une latence et un coût plus élevés. Nous proposons que l'applicabilité globale d'un tel système puisse être optimisée au moyen d'un mécanisme de blocage fondé sur la confiance. Dans cette architecture, un modèle amharique natif léger traiterait les requêtes routinières à haute confiance, tandis que le pipeline complexe de débat translatif n'est déclenché que pour les requêtes à faible confiance. Cela rendrait le système évolutif pour un déploiement dans le monde réel dans les régions de langue amharique avec une infrastructure informatique limitée.

De plus, nous identifions un risque potentiel de biais de raisonnement dans le RAG translatif. Bien que le raisonnement anglais soit logiquement supérieur pour la recherche factuelle, il peut introduire par inadvertance des hypothèses juridiques ou cliniques occidentales qui ne correspondent pas au contexte culturel ou réglementaire éthiopien (par exemple, des lois coutumières éthiopiennes spécifiques ou des protocoles médicaux locaux). Les futures itérations de ce système devraient intégrer un agent « adjudicateur culturel » dans le débat, un modèle spécifiquement incité à vérifier l’alignement entre le raisonnement à haute ressource et les normes amhariques localisées.

## 4.3 Orientations futures

Pour améliorer encore le système, nous suggérons d'explorer la distillation des connaissances interlingue. Les résultats de haute qualité générés par le pipeline coûteux basé sur le débat peuvent être utilisés comme un ensemble de données synthétiques pour affiner des modèles amhariques natifs plus petits. Cela créerait un cercle vertueux où le cadre translatif agirait comme un « enseignant », améliorant progressivement les capacités des modèles natifs jusqu’à ce que le besoin de traduction en anglais intermédiaire soit minimisé.

## 5. Conclusion

Ce travail a examiné les défis de l'application de la génération à enrichissement contextuel (RAG) à l'amharique, une langue peu dotée, en mettant en évidence les limitations des plongements, de la disponibilité des corpus et de la complexité morphologique qui entravent la qualité de la recherche et de la génération.

Pour traiter ces problèmes, nous avons proposé un cadre hybride combinant la génération basée sur la traduction et le RAG augmenté par débat. La composante de traduction exploite le raisonnement en langue à ressources élevées à l'étape de génération, tandis que le mécanisme de débat améliore l'ancrage factuel et réduit les hallucinations. Les expériences montrent des améliorations constantes par rapport aux lignes de base monolingues, y compris des gains en précision des réponses et en robustesse face aux contextes bruyants et contre-factuels.

Nous avons également introduit le premier benchmark RAG complet en amharique, permettant une évaluation systématique sur plusieurs dimensions de robustesse.

Ensemble, ces contributions font progresser le RAG fiable pour l'amharique et fournissent une approche évolutive pour d'autres langues à faibles ressources.

## 6. Déclaration éthique

Ce travail vise à promouvoir un accès équitable à des systèmes d'IA fiables pour les locuteurs de l'amharique, une langue historiquement sous-représentée dans la recherche en TAL. En développant des ressources d'évaluation et en améliorant la robustesse de RAG, nous cherchons à réduire les disparités de performance des modèles entre les langues bien dotées en ressources et les langues peu dotées en ressources.

Cependant, plusieurs considérations éthiques demeurent. Premièrement, la génération basée sur la traduction introduit des effets de transfert interlingue, qui peuvent propager des biais intégrés dans les modèles de langage de langues bien dotées dans les productions en amharique. Deuxièmement, les systèmes de récupération augmentée peuvent reproduire des inexactitudes ou du contenu culturellement sensible présent dans les documents sources. Bien que notre mécanisme basé sur le débat améliore l'ancrage factuel, il n'élimine pas entièrement les hallucinations ou les biais. Troisièmement, les décisions de construction des ensembles de données, y compris la sélection des articles et la conception des annotations, peuvent refléter des biais culturels ou d’actualité implicites, limitant potentiellement la représentativité.

Nous encourageons les travaux futurs à intégrer une couverture de domaine plus large, des protocoles d’évaluation fondés sur la culture et une vérification des biais adaptée aux contextes linguistiques à faibles ressources.

## 7. Remerciements

Cette publication a été développée dans le cadre du Center for Inclusive Digital Transformation of Africa (CIDTA), ainsi que du réseau Afretec, qui est géré par Carnegie Mellon University Africa et reçoit un soutien financier de la Mastercard Foundation. Les opinions exprimées dans ce document sont celles des auteurs uniquement et ne reflètent pas nécessairement celles de l'Université Carnegie Mellon ou de la Mastercard Foundation.

## 8. Références bibliographiques

2025. rasyosef/Llama-3.2-180M-Amharic · Hugging Face.

David Adelani. 2021. xlm-roberta-base-finetuned-amharic. https://huggingface.co/Davlan/xlm-roberta-base-finetuned-amharic. Hugging Face model card; fine-tuned XLM- RoBERTa for Amharic masked language tasks.

Mengistu Amberber. 2023. Amharic. In Ronny Meyer, Bedilu Wakjira, and Zelealem Leyew, editors, The Oxford Handbook of Ethiopian Languages, pages 414–442. Oxford University Press.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432–444, Miami, Florida, USA. Association for Computational Linguistics.

World Bank. 2023. Digital-in-health: Unlocking the value for everyone. Technical report, World Bank.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language Models are Few-Shot Learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Andreas Chari, Sean MacAvaney, and Iadh Ounis. 2025. Improving low-resource retrieval effectiveness using zero-shot linguistic similarity transfer. In Proceedings of the 47th European Conference on Information Retrieval (ECIR 2025).

Jiawei Chen, Hongyu Lin, Xianpei Han, and Le Sun. 2024. Benchmarking large language models in retrieval-augmented generation. In Proceedings of the Thirty-Eighth AAAI Conference on Artificial Intelligence and Thirty-Sixth Conference on Innovative Applications of Artificial Intelligence and Fourteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'24/IAAI'24/EAAI'24. AAAI Press.

Yilun Du, Shuang Li, Antonio Torralba, Joshua B. Tenenbaum, and Igor Mordatch. 2024. Improving factuality and reasoning in language models through multiagent debate. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of ICML'24, pages 11733–11763, Vienna, Austria. JMLR.org.

Marwa Ibrahim Eid. 2021. The impact of ethiopic (ge'ez) literature on the emergence and the flourish of amharic literature. iKNiTO Journal Management System.

Sebastian Farquhar, Jannik Kossen, Lorenz Kuhn, and Yarin Gal. 2024. Detecting hallucinations in large language models using semantic entropy. Nature, 630(8017):625–630.

Tianyu Gao, Howard Yen, Jiatong Yu, and Danqi Chen. 2023. Enabling Large Language Models to Generate Text with Citations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6465–6488, Singapore. Association for Computational Linguistics.

Wentao Hu, Wengyu Zhang, Yiyang Jiang, Chen Jason Zhang, Xiaoyong Wei, and Li Qing. 2025. Removal of hallucination on hallucination: Debate-augmented RAG. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15839–15853, Vienna, Austria. Association for Computational Linguistics.

Atia Shahnaz Ipa, Mohammad Abu Tareq Rony, and Mohammad Shariful Islam. 2025. Empowering low-resource languages: TraSe architecture for enhanced retrieval-augmented generation in Bangla. In Proceedings of the 1st Workshop on Language Models for Underserved Communities (LM4UC 2025), pages 8–15, Albuquerque, New Mexico. Association for Computational Linguistics.

Zhengbao Jiang, Frank Xu, Luyu Gao, Zhiqing Sun, Qian Liu, Jane Dwivedi-Yu, Yiming Yang, Jamie Callan, and Graham Neubig. 2023. Active retrieval augmented generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 7969–7992, Singapore. Association for Computational Linguistics.

Samreen Kazi, Shakeel Khoja, and Ali Daud. 2025. Bridging the gap: A survey of document retrieval techniques for high-resource and low-resource languages. Computer Science Review, 57:100756.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel, and Douwe Kiela. 2020. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459–9474. Curran Associates, Inc.

Zichao Li and Zong Ke. 2025. Cross-modal augmentation for low-resource language understanding and generation. In Proceedings of the 1st Workshop on Multimodal Augmented Generation via Multimodal Retrieval (MAGMaR 2025), pages 90–99, Vienna, Austria. Association for Computational Linguistics.

Tsegahun Manyazewal, Yimtubezinash Woldeamanuel, Henry M. Blumberg, Abebaw Fekadu, and Vincent C. Marconi. 2021. The potential use of digital health technologies in the african context: a systematic review of evidence from ethiopia. npj Digital Medicine, 4:125.

Melakneh Mengistu. 2018. Cross-cultural wisdom in english and amharic proverbs. Ethiopian Journal of Languages and Literature, 14:-.

Zhongtao Miao, Qiyu Wu, Kaiyan Zhao, Zilong Wu, and Yoshimasa Tsuruoka. 2024. Enhancing cross-lingual sentence embedding for low-resource languages with word alignment. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 3225–3236, Mexico City, Mexico. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners. OpenAI. Accessed: 2024-11-15.

Leonardo Ranaldi, Barry Haddow, and Alexandra Birch. 2025. Multilingual retrieval-augmented generation for knowledge-intensive task.

Kurt Shuster, Spencer Poff, Moya Chen, Douwe Kiela, and Jason Weston. 2021. Retrieval Augmentation Reduces Hallucination in Conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3784–3803, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tilahun Abedissa Taffa, Ricardo Usbeck, and Yaregal Assabie. 2024. Low resource question answering: An Amharic benchmarking dataset. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 124–132, Torino, Italia. ELRA and ICCL.

Adam Wiemerslage, Miikka Silfverberg, Changbing Yang, Arya McCarthy, Garrett Nicolai, Eliana Colunga, and Katharina Kann. 2022. Morphological processing of low-resource languages: Where we are and what's next. In Findings of the Association for Computational Linguistics: ACL 2022, pages 988–1007, Dublin, Ireland. Association for Computational Linguistics.
