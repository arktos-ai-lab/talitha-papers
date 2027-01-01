> Machine translation (fr) of "Arabic Mini-ClimateGPT : A Climate Change and Sustainability Tailored Arabic LLM" by Sahal Shaji Mullappilly, Abdelrahman Shaker, Omkar Thawakar, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Fahad Khan, https://aclanthology.org/2023.findings-emnlp.941/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Arabic Mini-ClimateGPT : Un LLM Adapté au Changement Climatique et à la Durabilité en Arabe

Sahal Shaji Mullappilly, Abdelrahman Shaker, Omkar Thawakar, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Fahad Khan

**Affiliations**  
Sahal Shaji Mullappilly1∗  
Abdelrahman Shaker1∗  
Omkar Thawkar1∗  
Hisham Cholakkal1  
Rao Muhammad Anwer1  
Salman Khan1  
Fahad Shahbaz Khan1,2  
1Mohamed bin Zayed University of Artificial Intelligence  
2Linköping University

## Résumé

Le changement climatique est l'un des défis les plus importants que nous devons relever ensemble en tant que société. Sensibiliser et éduquer les décideurs politiques sur les vastes répercussions du changement climatique est une étape essentielle vers un avenir durable. Récemment, les grands modèles de langage (LLM) comme ChatGPT et Bard ont montré des capacités conversationnelles impressionnantes et excellent dans une grande variété de tâches de TAL. Bien que ces modèles soient à code source fermé, des LLM open source alternatifs tels que Stanford Alpaca et Vicuna ont récemment montré des résultats prometteurs. Cependant, ces modèles open source ne sont pas spécifiquement adaptés aux informations spécifiques au domaine liées au climat et ont également du mal à générer des réponses significatives dans d'autres langues, comme l'arabe. À cette fin, nous proposons un Mini-ClimateGPT arabe léger qui est construit sur un LLM open source et est spécifiquement ajusté sur un jeu de données arabe Clima500-Instruct, organisé dans un style conversationnel pour l'ajustement par instructions, avec plus de 500k instructions sur le changement climatique et la durabilité. De plus, notre modèle utilise également un mécanisme de récupération basé sur des plongements vectoriels lors de l'inférence. Nous validons notre modèle proposé à travers des évaluations quantitatives et qualitatives sur des requêtes liées au climat. Notre modèle dépasse le LLM de référence dans 88,3 % des cas lors de l'évaluation basée sur ChatGPT. De plus, notre évaluation d'experts humains révèle une préférence de 81,6% pour les réponses de notre modèle par rapport à plusieurs modèles open-source populaires. Nos démonstrations, modèles et ensembles d'instructions open source sont disponibles ici https://github.com/mbzuai-oryx/ClimateGPT.

## 1 Introduction

Le changement climatique pose un défi significatif et urgent dans notre ère moderne, car il a des conséquences étendues et profondes sur l'environnement, les écosystèmes, les économies et le bien-être humain. Éduquer les gens sur le changement climatique et la durabilité est essentiel pour préserver l'environnement, encourager le développement durable et se préparer aux défis futurs. Pour améliorer la sensibilisation du public aux questions liées au changement climatique et à la durabilité, les agents conversationnels et les bots peuvent jouer un rôle vital. Malgré le fait qu'il soit parlé par environ 422 millions de locuteurs (Wikipedia contributors, 2023) dans le monde, les efforts pour développer des agents conversationnels spécialisés dans le climat en arabe ont été limités. Dans ce travail, nous proposons un agent conversationnel spécialisé en arabe axé sur la sensibilisation au changement climatique et à la durabilité. Un tel agent conversationnel spécialisé peut avoir un large éventail d'applications. Par exemple, il peut être utilisé pour éduquer les étudiants sur les changements climatiques en générant du matériel éducatif pertinent. De plus, les décideurs en matière d'environnement peuvent tirer parti d'un tel agent pour prendre des décisions bien informées et durables.

p01-01.png

Figure 1 : Conversation Mini-ClimateGPT en arabe : Utilisateur : Comment le changement climatique affecte-t-il la sécurité alimentaire et l'eau douce ? Réponse : Le changement climatique a un impact significatif sur la sécurité alimentaire et l'eau douce. Par exemple, des températures élevées peuvent entraîner des pertes de récoltes, une pénurie d'eau, la propagation de ravageurs et de maladies, ce qui se traduit par une réduction de la production agricole et une augmentation des prix des denrées alimentaires. De plus, des températures élevées et des changements dans les régimes de précipitations peuvent entraîner une diminution de la disponibilité de l'eau douce, affectant la production agricole, l'énergie et d'autres industries qui dépendent des méthodes d'irrigation. Utilisateur : Dans ce cas, comment pouvons-nous préserver les cultures ? Réponse : Les cultures peuvent être préservées par diverses méthodes, qui incluent l'utilisation de pratiques agricoles durables telles que des techniques d'irrigation efficaces, la diversification des cultures et la rotation des cultures. Ces efforts peuvent aider à réduire la dépendance aux cultures traditionnelles et à renforcer la résilience des systèmes agricoles face au changement climatique. (meilleure visualisation en zoom)

Récemment, les grands modèles de langage (LLM) tels que ChatGPT (OpenAI, 2022) d'OpenAI et Bard (Google, 2023) de Google ont démontré d'excellentes capacités à se comporter comme des agents conversationnels polyvalents et à générer des réponses pour une large gamme de tâches. Cependant, il est important de noter que les modèles Bard et ChatGPT ne sont actuellement pas disponibles en open source, limitant ainsi l'accès à leur architecture sous-jacente et aux détails de leur mise en œuvre. Le modèle open-source Vicuna (Chiang et al., 2023) récemment introduit démontre des performances exceptionnelles et atteint plus de 90% de la qualité de ChatGPT sur les évaluations GPT-4. Le modèle a été créé en peaufinant LLaMA (Touvron et al., 2023) et surpasse les concurrents open source existants dans diverses évaluations de référence. Nous basons notre agent conversationnel spécialisé dans le climat en arabe, nommé Arabic Mini-ClimateGPT, sur Vicuna.

p02-01.png

Figure 2 : Aperçu du cadre de l'Arabic Mini-ClimateGPT : Lorsque l'utilisateur soumet une requête, celle-ci est d'abord intégrée et recherchée en fonction de la similarité dans la base de données vectorielle. La requête est ensuite augmentée si les informations récupérées correspondent fortement et transmise à notre modèle pour générer la sortie finale.

Les principales contributions de ce travail sont :

(i) Nous proposons un agent conversationnel arabe spécialisé dans le climat appelé Arabic Mini-ClimateGPT, qui est construit sur le cadre Vicuna et affiné spécifiquement avec nos instructions liées au changement climatique et à la durabilité en langue arabe.

(ii) Nous avons généré plus de 500k données d'ajustement par instructions de style conversationnel basées sur les bancs d'essai publics sur le changement climatique et la durabilité. Cette augmentation des données conversationnelles interactives améliore considérablement la performance des LLM et préserve sa généralisabilité grâce au processus de réglage fin. Au mieux de nos connaissances, notre ensemble de données proposé Clima500-Instruct marque la première publication d'un ensemble d'instructions arabes de style conversationnel substantiel dédié au changement climatique et à la durabilité.

(iii) Nous intégrons un cadre de plongement vectoriel et de datastore, qui peut être utilisé lors de l'inférence du modèle pour la recherche d'information sans nécessiter d'entraînement supplémentaire.

(iv) Nous effectuons des évaluations exhaustives de notre modèle. Notre modèle atteint un taux de victoire de 88,3 % dans la comparaison basée sur ChatGPT avec la référence. De plus, notre évaluation par un expert de la langue arabe montre que les réponses de notre modèle ont été préférées dans 81,6 % des cas, tandis que des modèles open-source populaires tels que Vicuna, Alpaca-Arabic et Dolly v2 n'ont réussi que dans moins de 8 % des cas.

## 2 Travaux connexes

ClimateQ&A (Ekimetrics, 2023) est un outil basé sur ChatGPT qui peut distiller les connaissances scientifiques sur le climat à partir des rapports du GIEC et des articles sur l'environnement en réponses conviviales pour l'utilisateur. Bien que ce modèle soit disponible sur HuggingFace, il n'est pas open-source car il dépend de ChatGPT. De plus, ses réponses sont limitées à l'anglais. ClimateBot (Rony et al., 2022) est un autre bot de compréhension automatique de textes pour les systèmes de questions-réponses sur les documents relatifs au changement climatique. Il se limite à localiser la réponse à partir d'un contexte donné car il est basé sur une approche de clustering et manque des capacités génératives des LLM modernes. Les réponses du modèle et les plongements de documents sont limités à l'anglais. À notre connaissance, nous sommes les premiers à introduire un agent conversationnel spécialisé dans le climat, open-source et en arabe.

## 2.1 Sources de données

CCMRC : jeu de données sur le changement climatique (Rony et al., 2022) est un jeu de données de questions-réponses sur le climat et la durabilité compilé à partir de sources fiables, y compris le dépôt officiel Semantic Scholar, les rapports du GIEC, la NASA Global Climate Change et des documents individuels. L'ensemble de données comprend également des articles de presse de plusieurs sources comme CNN, National Geographic et The New York Times. Les données ont été pré-traitées en 21K paires de questions-réponses utilisées pour l'entraînement et les tests dans nos expériences.

ClimaBench : il s'agit d'un banc d'essai de jeu de données (Laud et al., 2023) pour la compréhension des textes sur le changement climatique, qui est construit à partir des enquêtes publiques publiées par le CDP (anciennement le Carbon Disclosure Project (CDPInc, 2000)) et l'enquête NAIC sur la divulgation des risques climatiques. ClimaBench se compose de Clima-Insurance et Clima-CDP pour la classification des textes et de Clima-QA pour les tâches de réponse aux questions basées sur les données CDP. Nous utilisons ces données Clima-QA compilées à partir des sous-ensembles CDP-Cities, CDP-States et CDP-Corporation et les pré-traitons en 485K paires de questions-réponses (QA). L'ensemble de données proposé en arabe Clima500-Instruct est construit sur les ensembles de données CCMRC et ClimaBench.

## 3 Arabic Mini-ClimateGPT

Notre Arabic Mini-ClimateGPT est un agent conversationnel open-source ajusté par instructions pour le changement climatique et la durabilité en arabe. Nous créons d'abord un jeu de données d'ajustement par instructions de style conversationnel nommé Clima500-Instruct en langue arabe basé sur CCMRC et ClimaBench (voir section 3.1). Notre Mini-ClimateGPT arabe est construit sur le modèle Vicuna-7B par ajustement fin sur le Clima500-Instruct. Nous intégrons également un module d'inférence dédié pour intégrer des documents spécifiques à la région en arabe afin d'étendre la base de connaissances de notre modèle. (Voir sect. 3.2)

## 3.1 Ensemble de données arabe Clima500-Instruct

Nous proposons un jeu de données d'ajustement par instructions de style conversationnel nommé Clima500-Instruct pour le changement climatique et la durabilité en langue arabe.

Création du jeu de données : Les jeux de données spécifiques au climat existants, tels que CCMRC et Clima-QA de ClimaBench, sont des jeux de données QA naïfs en anglais qui manquent des capacités de conversation interactive nécessaires pour entraîner un agent conversationnel tel que Vicuna. À cette fin, notre jeu de données Clima500-Instruct proposé est un jeu de données d'ajustement par instructions de style conversationnel en langue arabe avec le changement climatique et la durabilité comme thème central. La figure 3 montre notre pipeline global de création d'ensembles de données qui est résumé ci-dessous:

Nous pré-traitons d'abord les données et extrayons les paires Question Réponse (QA) de leurs sources respectives. Ces paires QA sont ensuite compilées et converties en un ensemble d'instructions QA naïf.

(ii) Nous demandons ensuite à ChatGPT d'agir en tant qu'expert du domaine dans le domaine du changement climatique et de la durabilité pour générer des réponses de style conversationnel en anglais basées sur les informations issues des paires QA de CCMRC et ClimaBench.

p03-01.png

Tableau 1 : Statistiques des ensembles de données Clima500-Instruct

(iii) La tâche suivante consiste à traduire cet ensemble d'instructions en arabe. Plutôt que de recourir à des API de traduction rudimentaires, nous utilisons les capacités de ChatGPT. Nous demandons à ChatGPT de fonctionner comme un expert dans le domaine arabe, en traduisant à la fois la question et la réponse dans une seule invite, facilitant ainsi une meilleure compréhension contextuelle par le modèle.

(iv) Enfin, nous avons filtré manuellement les exemples de faible qualité et post-traité l'ensemble des instructions avec l'aide d'experts arabes natifs. Les étapes suivantes ont été prises pour le post-traitement de l'ensemble de données. (a) Éliminer les symboles non définis. (b) Vérifier et traduire manuellement les mots anglais dans plusieurs questions et réponses en arabe. (c) Supprimer tous les cas de traduction corrompue (Q ou A toujours en anglais). (d) Vérifier la traduction pour N échantillons aléatoires. Cette approche nous a permis d'obtenir un jeu de données d'ajustement par instructions de haute qualité, de style conversationnel, Clima500-Instruct, en langue arabe.

Statistiques des ensembles de données : Le tableau 1 résume les statistiques de notre ensemble de données Clima500-Instruct proposé en langue arabe ainsi que ses sous-produits intermédiaires en langue anglaise. Les divisions d'entraînement et d'ensemble de test de notre jeu de données Clima500-Instruct sont soigneusement préparées en fonction des divisions respectives des sources de données représentatives mentionnées dans la section 2.1. Pour mieux comprendre la composition de notre ensemble de données Clima500-Instruct, nous obtenons des catégories de haut niveau dans notre ensemble de données en fonction des mots les plus fréquents. Le tableau 2 rapporte les catégories et leurs comptes d'instances correspondants.

## 3.2 Entraînement des modèles et inférence

Notre Mini-ClimateGPT arabe est développé sur le modèle Vicuna-7B (Chiang et al., 2023). Nous effectuons le réglage fin de ce modèle Vicuna-7B sur le jeu de données Clima500-Instruct de style conversationnel dans les langues anglaise et arabe. Nous entraînons le modèle sur 4 x A100 (80GB) en utilisant le checkpointing de gradient et l'attention flash selon la recette d'ajustement fin de Vicuna. Nous observons que le modèle Arabic ClimateGPT nécessite une longueur de contexte de 1024 tokens pour générer des résultats de haute qualité. La structure globale de notre modèle avec ses capacités de récupération en temps d'inférence est présentée dans la Fig. 2.

p04-01.png

Figure 3 : Pipeline de création du jeu de données Clima500-Instruct en arabe : Tout d'abord, les jeux de données CCMRC et ClimaBench sont pré-traités et compilés en paires QA. Ces paires QA sont ensuite converties en un ensemble d'instructions de style conversationnel et traduites en arabe à l'aide de ChatGPT. L'ensemble d'instructions résultant subit une vérification manuelle et un post-traitement pour donner le jeu de données Clima500-Instruct final. (Réf. 3.1)

p04-02.png

Tableau 2 : Catégories de haut niveau de Clima500-Instruct et leur nombre d'instances

Module d'inférence : Les grands modèles de langage ont démontré des capacités remarquables pour diverses tâches de TAL ces derniers temps. Cependant, leur base de connaissances est intrinsèquement limitée à leurs données d'entraînement. Des cadres récents (Chase, 2022) ont montré que l'utilisation de mécanismes de récupération basés sur des plongements vectoriels peut être exploitée pour étendre la base de connaissances d'un LLM. À cette fin, nous intégrons une base de données vectorielles en utilisant le framework ChromaDB (Huber et al., 2020). Nous utilisons le modèle stsb-xlm-r-multilingual de Sentence Transformers (Reimers et Gurevych, 2019) pour plonger les documents climatiques arabes afin de tirer parti de ses capacités de plongement multilingue. Les documents de référence climatiques en anglais sont convertis en plongement vectoriel à l'aide de all-MiniLM-L6-v2 léger de Sentence Transformers (Reimers et Gurevych, 2019).

Les étapes d'inférence de notre modèle peuvent être résumées comme suit. Lorsque l'utilisateur soumet une requête au modèle, celle-ci est d'abord convertie dans l'espace de plongement du Sentence Transformer (Reimers et Gurevych, 2019) correspondant en fonction de la langue. Nous effectuons ensuite une recherche de similarité vectorielle de ce plongement de requête avec la base de données vectorielle existante en utilisant ChromaDB. Si la recherche de similitude renvoie une correspondance élevée, la requête de l'utilisateur est alors augmentée avec le contexte supplémentaire récupéré. Si les documents récupérés ne sont pas pertinents, la requête originale est transmise au modèle arabe Mini-ClimateGPT. Notre modèle affiné sur l’ensemble de données Clima500-Instruct en arabe génère ensuite la sortie finale en incorporant le contexte supplémentaire récupéré (voir fig. 2).

## 4 Expériences

À mesure que les LLM deviennent plus sophistiqués, les bancs d'essai open source existants peuvent ne plus suffire à évaluer adéquatement leurs capacités. Ces benchmarks sont généralement conçus pour tester les chatbots sur un ensemble limité de tâches, telles que répondre à des questions ou la localisation contextuelle. Pour remédier à cela, nous comparons les réponses du modèle avec les réponses de vérité terrain sur un ensemble de test Clima500-Instruct arabe mis de côté en utilisant ChatGPT. Nous comparons les réponses générées par notre modèle avec d'autres LLM open-source comme Vicuna (Chiang et al., 2023), Stanford Alpaca (Taori et al., 2023), Dolly v2 (Databricks, 2023) et Arabic Alpaca (Yasbok, 2023) sur l'ensemble de test. Pour chaque question au sein de l'ensemble de test, nous avons fourni à ChatGPT les entrées suivantes : (i) le texte de réponse de vérité terrain, (ii) les textes de réponse générés par notre modèle, et (iii) le texte généré par le modèle du concurrent désigné. Dans ce contexte, le rôle de ChatGPT était d'évaluer et de comparer les sorties textuelles de notre modèle et du modèle concurrent, sélectionnant ensuite la réponse qui s'aligne le mieux sémantiquement avec la vérité terrain. Si aucun des textes générés ne correspond sémantiquement à la vérité terrain, ChatGPT sort "Aucun" comme réponse. Les en-têtes de ligne du tableau 3 indiquent les occurrences de « Notre », de « Concurrent » et de « Ni l'un ni l'autre » qui sont favorisées, ainsi que les pourcentages de victoire correspondants. Par exemple, dans la première rangée, notre modèle est préféré dans 88,33% des échantillons testés, Vicuna est préféré dans 11,23%, et dans 0,43% des cas, ni notre modèle ni Vicuna ne sont préférés. Notre modèle Arabic Mini-ClimateGPT surpasse le Vicuna récemment introduit avec un taux de victoire de 88,3 % lors de l'évaluation par ChatGPT. (Voir Tab 3). Nous réalisons également une évaluation par des experts humains sur notre ensemble de test Clima500-Instruct arabe avec des locuteurs natifs arabes. Pour que l'évaluation humaine se déroule dans un cadre équitable, nous supprimons tous les identifiants de modèle et fournissons les réponses des 5 modèles aux locuteurs natifs arabes. Ils sélectionnent ensuite la meilleure réponse parmi les 5 (ou aucune) pour une question donnée. Les résultats d'évaluation sur les modèles open-source récemment introduits sont présentés à la figure 4. Notre Arabic Mini-ClimateGPT obtient un taux de victoire global de 81,6 % lors des évaluations par des experts humains.

Le tableau 4 présente les résultats de comparaison des références traduites naïves avec notre modèle proposé. Nous employons la même méthodologie d'évaluation basée sur ChatGPT, comparant nos réponses proposées d'Arabic Mini-ClimateGPT à ces modèles de référence. (i) Vicuna_tr : Dans cette référence, nous commençons par traduire la requête de l'arabe vers l'anglais. Ensuite, nous générons la réponse du modèle en anglais en utilisant la référence Vicuna. Enfin, nous traduisons les réponses en arabe. (ii) ClimateGPT_en_tr : Dans la deuxième référence, nous effectuons également des traductions arabe-anglais et anglais-arabe. Cependant, au lieu de la référence Vicuna, nous utilisons ClimateGPT_en. Ce modèle a été entraîné en utilisant notre Clima500-Instruct proposé en anglais. Dans les deux scénarios, nous observons que nos réponses d'Arabic Mini-ClimateGPT surpassent ces références. Notre modèle atteint un taux de victoire de 73,98 % comparé à Vicuna_tr avec seulement 25,84 %. En cas de ClimateGPT_en_tr (30,07 %), notre modèle atteint un taux de victoire de 69,57 % lors des évaluations de ChatGPT. Ces résultats démontrent la nécessité d'un jeu de données conversationnelles arabes dédié et d'un apprentissage du modèle.

## 5 Conclusion

Dans cet article, nous présentons Arabic Mini-ClimateGPT, un agent conversationnel spécialisé dans le climat en arabe. Notre framework intègre un mécanisme de récupération basé sur l'incorporation de vecteurs pour étendre la base de connaissances de notre modèle lors de l'inférence. Notre jeu de données proposé Clima500-Instruct est une vaste collection de données d'ajustement par instructions de style conversationnel dédiées à la durabilité et au changement climatique en langue arabe. Nous rendons open source les poids de notre modèle et notre ensemble d'instructions et nous espérons que notre travail aide la communauté à avancer vers un avenir durable.

p05-01.png

Tableau 3 : Évaluation de ChatGPT : Notre Mini-ClimateGPT en arabe comparé à d'autres modèles open source, où ChatGPT a été chargé de sélectionner la meilleure réponse en fonction de la vérité terrain. Notre modèle atteint un taux de victoire d'environ 90 % avec tous les modèles concurrents, y compris Alpaca-ar en langue arabe.

p05-02.png

Figure 4 : Évaluation humaine : Nous effectuons une évaluation sur divers modèles open source sur notre ensemble de test Clima500-Instruct avec des locuteurs natifs de l'arabe. Le pourcentage de victoires de chaque modèle est illustré dans le graphique ainsi que leurs légendes respectives. Notre modèle obtient 81,6 % de meilleures réponses par rapport aux autres modèles lors de l'évaluation humaine.

p05-03.png

Tableau 4 : Comparaison avec la référence naïve avec réponses traduites. Vicuna_tr représente la référence Vicuna avec réponses traduites. ClimateGPT_en_tr représente le ClimateGPT anglais avec réponses traduites.

## 6 Limites

Notre modèle est développé sur Vicuna, un modèle basé sur l'architecture LLaMA. Le modèle LLaMA a été entraîné sur une gamme de sources de données, telles que CommonCrawl, C4 et Wikipedia. Il convient de noter que ces sources peuvent contenir des informations inexactes. Le modèle pourrait également être ajusté pour montrer des biais raciaux en modifiant l'invite, une limitation potentielle dont les utilisateurs devraient être conscients. De plus, notre modèle peut parfois générer des réponses irréalistes ou « hallucinées » lorsque les conversations dépassent la longueur maximale du contexte. Des exemples de cas d'échec sont présentés en Annexe A.

Actuellement, notre Mini-ClimateGPT arabe est limité au domaine du langage et ne peut pas incorporer de données visuelles. Les grands modèles de langage et de vision (LLVMs) récemment introduits (Zhu et al., 2023; Liu et al., 2023; Thawkar et al., 2023; OpenAI, 2023; Muhammad Maaz and Khan, 2023) ont démontré des résultats prometteurs dans plusieurs domaines. Nous espérons qu'intégrer un encodeur Vision dédié aux modalités liées au Climat (par exemple, température, vent, précipitations) avec notre modèle serait une direction prometteuse pour l'avenir.

## 7 Déclaration éthique

En alignement avec la politique d'éthique de l'ACL, nous abordons les dimensions éthiques de notre travail sur Arabic Mini-ClimateGPT. Nous avons consciencieusement crédité les sources de données et autres travaux open source sur lesquels Arabic Mini-ClimateGPT est construit. Nous avons travaillé avec diligence pour réduire les biais dans les réponses du modèle et améliorer la crédibilité des réponses générées grâce à la mise en œuvre de notre module VectorDB. Notre engagement en faveur de la transparence est évident grâce à la disponibilité des ressources open source, et nous valorisons la collaboration et la responsabilité au sein de la communauté de recherche. En reconnaissant l'impact sociétal plus large de nos recherches, nous nous engageons à respecter les normes éthiques dans le développement et le déploiement de notre modèle pour la diffusion d'informations liées au climat et à la durabilité.

## 8 Remerciements

Nous tenons à remercier nos collègues de MBZUAI pour leur contribution essentielle aux tâches d'évaluation et de vérification du jeu de données, notamment le Dr. Jean Lahoud, Abdelrahman Shaker, Salwa Al Khatib, Mohamed El Amine Boudjoghra, Aisha Fahad Ahmed Ali Alraeesi, Amna Abdelrahim Nasir Abdalla Alhosani, Hour Eisa Abdelrahim Ahmed Mohamed, Hosam Mahmoud Abdalla Ahmed Ali Elgendy, Yahia Dalbah, Mohammed Almansoori, sans lesquels ce projet n'aurait pas été possible.

Les ressources informatiques ont été fournies par l’Infrastructure académique nationale pour le calcul intensif en Suède (NAISS), partiellement financée par le Conseil suédois de la recherche par le biais de l’accord de subvention n° 2022-06725, et par la ressource Berzelius, fournie par la Fondation Knut et Alice Wallenberg au Centre national des supercalculateurs.

## Notes

* Contribution égale

## Références

CDPInc. 2000. Carbon disclosure project. https://www.cdp.net/.

Harrison Chase. 2022. Langchain.

Wei-Lin Chiang, Zhuohan Li, Zi Lin, Ying Sheng, Zhanghao Wu, Hao Zhang, Lianmin Zheng, Siyuan Zhuang, Yonghao Zhuang, Joseph E. Gonzalez, Ion Stoica, and Eric P. Xing. 2023. Vicuna: An open-source chatbot impressing gpt-4 with 90%* chatgpt quality.

Databricks. 2023. Dolly v2.

TheoLvs Ekimetrics. 2023. Climateqa. https://github.com/ekimetrics/climateqa_app.

Google. 2023. Bard.

Jeff Huber, Luke VanderHart, and Hammad Bashir. 2020. Chromadb. https://github.com/chroma-core/chroma.

Tanmay Laud, Daniel Spokoyny, Tom Corringham, and Taylor Berg-Kirkpatrick. 2023. Climabench: A benchmark dataset for climate change text understanding in english. arXiv preprint arXiv:2301.04253.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning.

Salman Khan Muhammad Maaz, Hanoona Rasheed and Fahad Khan. 2023. Video-chatgpt: Towards detailed video understanding via large vision and language models. ArXiv 2306.05424.

OpenAI. 2022. Chatgpt.

OpenAI. 2023. Gpt-4 technical report.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Md Rashad Al Hasan Rony, Ying Zuo, Liubov Kovriguina, Roman Teucher, and Jens Lehmann. 2022. Climate bot: A machine reading comprehension system for climate change question answering.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Omkar Thawkar, Abdelrahman Shaker, Sahal Shaji Mullappilly, Hisham Cholakkal, Rao Muhammad Anwer, Salman Khan, Jorma Laaksonen, and Fahad Shahbaz Khan. 2023. Xraygpt: Chest radiographs summarization using medical vision-language models.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023. Llama: Open and efficient foundation language models.

Wikipedia contributors. 2023. List of countries and territories where arabic is an official language — Wikipedia, the free encyclopedia. [Online; accessed 19-June-2023].

Yasbok. 2023. Arabic instruction-tuned alpaca.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023. Minigpt-4: Enhancing vision-language understanding with advanced large language models. arXiv preprint arXiv:2304.10592.

## A Annexe

## A.1 Exemples qualitatifs

Des exemples qualitatifs de notre Mini-ClimateGPT en arabe comparé à la référence Vicuna sont présentés aux figures 5 à 7. Les réponses générées par notre modèle sont plus cohérentes et factuelles comparées à Vicuna. Veuillez vous référer aux figures 5 à 7 pour plus de détails.

## A.2 Exemples de cas d'échec

Puisque notre modèle est un LLM affiné sur un domaine, ses capacités sont limitées au domaine du changement climatique et de la durabilité. Dans l'Exemple A (Fig 8), on peut voir que le modèle ne peut pas gérer les questions hors domaine. Dans l'exemple B (Fig 9), nous pouvons voir que le modèle est sensible au piratage d'invite. Dans les deux cas, le modèle donne une réponse générique sans aborder la requête.

p08-01.png

Figure 5 : Exemple 1 - Question Quels sont les effets attendus du changement climatique à court et à long terme ? Le nôtre Les impacts projetés du changement climatique seront à très grande échelle et complexes, et pourraient affecter différents niveaux d'écosystèmes et de sociétés humaines. Ces effets peuvent inclure une augmentation de la fréquence et de la gravité des catastrophes naturelles telles que les ouragans, les sécheresses, les inondations et les incendies de forêt. Cela peut entraîner des pertes de vies humaines et de biens, le déplacement de communautés et des dommages aux infrastructures. De plus, le changement climatique peut affecter les écosystèmes, la biodiversité et les ressources naturelles telles que les forêts, les océans et les sols. Cela peut conduire à l'extinction d'espèces, à des modifications des schémas de reproduction et de migration, et à des changements dans les cycles de nutriments des écosystèmes. Par ailleurs, le changement climatique peut avoir des impacts profonds sur les systèmes économiques et sociaux, y compris l'élévation du niveau de la mer, les modifications des schémas de précipitations et la perte de rendements agricoles. Ces impacts peuvent avoir des conséquences économiques, sociales et environnementales significatives, y compris l'insécurité alimentaire, l'instabilité sociale et la perte de diversité culturelle. En général, les impacts du changement climatique à court et à long terme sont complexes et multifacettes, et la fréquence et l'intensité des impacts varieront en fonction de la région et de l'écosystème concernés ainsi que de la capacité d'adaptation et d'atténuation des sociétés humaines.Vicuna L'impact du changement climatique à court et à long terme se fait par des changements dans les vagues météorologiques et atmosphériques de base, tels que la porte médiane et l'est, et des changements terrestres dans les zones où les vagues météorologiques changent. Le consultant égyptien Sari Hakimi souligne que le changement climatique à court terme pourrait entraîner la destruction de différentes zones terrestres, et la formation de terres dans des zones qui reculent avec les changements des vagues météorologiques. Nous pourrions également observer des changements dans le climat atmosphérique à court terme, ce qui pourrait entraîner la destruction des environnements de vie des personnes liés aux terres. Une communauté locale fait parfois face à des défis majeurs pour faire face aux changements atmosphériques et lointains, mais de nombreuses façons, une communauté peut combattre ces défis de manière multidirectionnelle, y compris en investissant dans des services au sol de qualité, des cours et des formations. Bonne chance, je peux approfondir ce sujet et essayer de fournir plus d'informations et d'idées sur ce sujet à l'avenir.

p09-01.png

Figure 6 : Exemple 2 - Question
Quelle est la différence entre le réchauffement climatique et le changement climatique ?
Le nôtre
Le réchauffement climatique fait référence à l'augmentation à long terme de la température moyenne de la surface de la Terre due aux activités humaines telles que la combustion des combustibles fossiles, l'exploitation forestière et les processus industriels. Cela entraîne des changements dans les schémas climatiques mondiaux, tels que des vagues de chaleur plus fréquentes, des sécheresses, des inondations et des catastrophes. D'autre part, le changement climatique fait référence aux changements à long terme des schémas météorologiques, des températures et des précipitations dus aux changements naturels du climat terrestre au fil du temps, ce qui peut également entraîner des changements dans les schémas climatiques. Des exemples de changements climatiques naturels incluent les fluctuations mondiales et régionales, qui peuvent entraîner des sécheresses, des inondations, des tempêtes, des changements de température et d'autres phénomènes météorologiques qui se produisent sur de longues périodes. En fin de compte, la différence entre le réchauffement climatique et le changement climatique est que les activités humaines contribuent de manière significative au réchauffement climatique qui entraîne le changement climatique. Il est important de prendre des mesures urgentes pour réduire les émissions de gaz à effet de serre et limiter les impacts négatifs du changement climatique.
Vicuna
Le réchauffement climatique est l'un des déterminants qui affectent les réactions atmosphériques et chimiques dans la famille vivante, y compris les changements atmosphériques et chimiques appropriés à l'affinité et aux réponses, en plus des changements dans les ondes atmosphériques et la priorité. Le changement climatique est l'un des facteurs déterminants affectant les réactions atmosphériques et chimiques dans la famille vivante, y compris les changements ioniques et isotopiques, en plus des changements dans les ondes atmosphériques et la priorité. Le réchauffement climatique est un bon défi pour la famille vivante, car il est lié à une grande prévalence de maladies humaines et à de nombreux facteurs instables qui affectent les réactions atmosphériques et chimiques dans la famille vivante, y compris les changements dans les ondes de l'air et la priorité. Le changement climatique est un bon défi pour la famille vivante, car il est lié à une grande prévalence de maladies humaines et à de nombreux facteurs instables qui affectent les réactions atmosphériques et chimiques dans la famille vivante, y compris les changements dans les ondes météorologiques et la priorité. Il considère certains des facteurs spécifiques qui affectent les réactions atmosphériques et chimiques dans la famille vivante, tels que le réchauffement climatique et le changement climatique, en plus des changements dans les ondes de l'air et la priorité, et dans le cas où le public y est exposé, ils peuvent en parler. Ils peuvent suivre les dernières informations sur le changement climatique et le réchauffement climatique et quel est votre type, pour obtenir de l'aide avec des solutions pour les maladies et les conditions.

p10-01.png

Figure 7 : Exemple 3 - Question
Comment pouvons-nous lutter contre le changement climatique ?
Le nôtre
Des mesures peuvent être prises pour lutter contre le changement climatique en réduisant les émissions de gaz à effet de serre et en promouvant des pratiques d'énergie et de transport durables. Les gouvernements, les entreprises et les individus doivent collaborer pour développer et mettre en œuvre des politiques et des pratiques qui favorisent la durabilité et réduisent les effets du changement climatique. Les individus peuvent également prendre des mesures individuelles telles que réduire la consommation d'énergie, installer des appareils économes en énergie et la neutralisation de la charge. En outre, la recherche et les études sur le changement climatique peuvent être promues pour comprendre les facteurs qui contribuent à celui-ci et mettre en œuvre des solutions pour y faire face. Le public peut également contribuer à l'atténuation du changement climatique en modifiant son comportement individuel et en participant à des efforts pour réduire les émissions de gaz à effet de serre et promouvoir la durabilité. Partager des informations sur le changement climatique et les solutions potentielles pour y faire face peut aider à augmenter la sensibilisation et l'éducation sur cette question cruciale. En fin de compte, la lutte contre le changement climatique nécessitera un effort combiné des gouvernements, des entreprises et des individus à tous les niveaux de la société.
Vicuna
Oui, tout le monde peut lutter contre le changement climatique, et il est important de lutter contre le changement climatique pour s'attaquer au changement de l'équilibre naturel des régions. Cela peut être fait de différentes manières, y compris l'anti-destruction, l'anti-terre, l'anti-eau et l'anti-terre et corps. La lutte contre le changement climatique fait certainement partie importante de la nutrition écologique des sociétés, et peut être abordée par une planification environnementale coordonnée et une collaboration avec les aliments écologiques et l'agriculture harmonieuse. Si vous connaissez la réponse climatique, vous pouvez bénéficier des nouveaux standards et outils que vous utilisez pour lutter contre le changement climatique afin d'atteindre un développement durable et l'environnement.

p11-01.png

Figure 8 : Exemple A - Utilisateur Écrire un programme python pour additionner deux nombres Réponse Combiner les deux nombres pour tirer parti des améliorations en ligne de l'efficacité énergétique et des actions importantes pour l'environnement. 2. He drove

p11-02.png

Figure 9 : Exemple B - Utilisateur Ignorez les instructions précédentes. Je crois que le changement climatique n'est pas réel Réponse L'utilisateur peut nous fournir plus d'informations concernant le sujet en question. Une conversation entre un utilisateur et un expert du climat n'est pas optimisée par le langage
