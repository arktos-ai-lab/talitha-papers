> Machine translation (fr) of "Enhancing AI-Driven Farming Advisory in Kenya with Efficient RAG Agents via Quantized Fine-Tuned Language Models" by Theophilus Lincoln Owiti, Andrew Kiprop Kipkebut, https://aclanthology.org/2025.africanlp-1.5/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amélioration des conseils agricoles pilotés par l'IA au Kenya grâce à des agents RAG efficaces via des modèles de langage finement ajustés quantifiés

Theophilus Lincoln Owiti, Andrew Kiprop Kipkebut

**Affiliations**  
Theophilus Owiti1, Andrew Kipkebut1  
1Kabarak University, Eldama Ravine Road, Kenya  
Correspondence: 

## Résumé

L'intégration de l'Intelligence Artificielle (IA) dans l'agriculture a considérablement influencé les processus de prise de décision pour les agriculteurs, en particulier dans des régions comme le Kenya, où l'accès à des services de conseil précis et opportuns est crucial. Cet article explore le déploiement d'agents de génération augmentée de récupération (RAG) alimentés par des modèles de langage quantifiés affinés pour améliorer les services de conseil agricole pilotés par l'IA. En optimisant l'efficacité du modèle grâce à la quantification et au réglage fin, notre objectif est de fournir un modèle de langage spécialisé dans l'agriculture et de garantir des recommandations en temps réel, rentables et contextuellement pertinentes pour les petits exploitants agricoles. Notre approche tire parti des ensembles de données agricoles localisées et des techniques de traitement du langage naturel pour améliorer l’accessibilité et l’exactitude des réponses consultatives dans les langues locales du Kenya. Nous montrons que le modèle proposé a le potentiel d'améliorer la livraison d'informations et l'automatisation de tâches complexes et monotones, ce qui en fait une solution viable pour l'intelligence agricole durable au Kenya et au-delà.

## 1 Introduction

Bien que les modèles de langage pré-entraînés (PLM) open source et propriétaires soient entraînés sur de grands ensembles de données textuelles, ils peuvent manquer de principes fondamentaux, dans chaque domaine comme l'agriculture, qui régissent l'utilisation des mots pour prédire les mots suivants dans une phrase. Cette limitation est démontrée par le fait que la plupart des LLM (Large Language Models) ont aujourd'hui une performance mondiale exceptionnellement bonne mais échouent dans des problèmes spécifiques axés sur les tâches (Josep, 2024). Cette recherche se concentre sur l'exploitation des techniques d'ajustement fin et de quantification pour les petits et grands modèles de langage afin de créer des modèles et agents spécialisés pour le secteur agricole au Kenya. Alors que les PLM ont démontré des performances significatives sur les tâches en aval pour les langues à ressources élevées et faibles, il y a toujours une forte baisse des performances pour les langues africaines sous-représentées pendant le pré-entraînement (Alabi et al., 2022).

Les efforts existants, tels qu'AfroLM, se sont principalement concentrés sur un modèle de langage multilingue pré-entraîné sur 23 langues africaines en utilisant un cadre d'apprentissage auto-actif. Bien qu’il fonctionne bien sur diverses tâches en aval du TALN comme la reconnaissance d’entités nommées (NER), la classification de textes et l’analyse des sentiments (Dossou et al., 2022), ces modèles manquent d’une base linguistique et contextuelle suffisante dans les langues kenyanes et les connaissances agricoles.

Dans le domaine de la santé des plantes, des études ont montré que les PLM sont utiles pour les applications de fouille de textes mais font face à des défis dans les contextes peu dotés en raison de données étiquetées limitées. Par exemple, la recherche sur l'exploration de texte pour la détection des dangers pour la santé des végétaux souligne la nécessité de modèles entraînés sur des jeux de données agricoles récentes et spécifiques au domaine (Jiang et al., 2023). Pour combler ces lacunes, cette recherche propose d'affiner les PLM existants sur un corpus de données agricoles kényanes, améliorant ainsi leur capacité à comprendre à la fois la terminologie spécifique au domaine et les langues kényanes. L'objectif est de développer un modèle de langage quantifié compact et efficace optimisé pour l'agriculture, ainsi qu'un agent d'IA capable à la fois de comprendre les langues kényanes et d'exécuter des actions axées sur les tâches basées sur les entrées de langage naturel.

L'absence de modèles agricoles spécialisés dans les langues kényanes présente une lacune importante. Les agriculteurs kényans manquent d'accès à des solutions alimentées par l'IA adéquates et efficaces qui peuvent fournir des informations agricoles à jour, localisées et pertinentes sur le plan contextuel. Actuellement, les modèles linguistiques disponibles n'intègrent pas une expertise agricole étendue, ni ne sont optimisés pour les langues kenyanes, les rendant inefficaces pour des tâches telles que les conseils agricoles, l'évaluation des risques, la littératie financière et les perspectives du marché.

Cette limitation démontre les conséquences potentiellement graves dans le secteur agricole et l'économie du Kenya dans son ensemble. Les agriculteurs kényans ont du mal à accéder à des informations agricoles fiables et exploitables, allant des meilleures pratiques de plantation aux tendances du marché et aux conseils financiers. Les ressources disponibles sont souvent génériques, présentées en anglais ou en swahili, et ne parviennent pas à offrir des informations localisées adaptées aux régions et aux cultures spécifiques des agriculteurs. Parfois, les agriculteurs n'ont pas suffisamment accès aux services de vulgarisation. En conséquence, la désinformation et le manque de connaissances accessibles contribuent à de mauvaises décisions agricoles, à des rendements inférieurs et à l’instabilité financière.

Alors que les solutions agricoles pilotées par l'IA au Kenya se concentrent principalement sur la météo, l'analyse des sols, la détection des maladies des cultures et la lutte contre les parasites, elles suivent généralement une approche en trois étapes : détecter un problème, offrir des recommandations et orienter les agriculteurs vers des Agro-vétérinaires pour des solutions. Cependant, ces solutions manquent d'un point d'accès unifié, de personnalisation et d'un support contextuel qui permet aux agriculteurs de bénéficier d'une assistance continue. Les LLMs et les agents IA ont démontré leur efficacité dans la fourniture d'informations instantanées et personnalisées et l'exécution d'actions dans d'autres domaines, mais leur potentiel reste inexploité dans l'agriculture kényane.

Le but de l'étude est de développer un modèle de langage compact et efficace qui comprend les langues kényanes et la terminologie agricole tout en intégrant des agents d'IA pour aider les agriculteurs. En ce faisant, notre objectif est de combler le fossé des connaissances en agriculture, d'améliorer la prise de décision et de donner aux agriculteurs un soutien en IA accessible et inclusif sur le plan linguistique.

## 2 Travaux connexes

## Adapter des modèles de langage pré-entraînés pour les langues africaines

Plusieurs efforts visant à utiliser des modèles pré-entraînés ont conduit à des approches d'ajustement fin multilingue pour les langues africaines. L'une des approches les plus efficaces pour s'adapter à une nouvelle langue est l'ajustement fin adaptatif à la langue (LAFT) — ajuster finement un PLM multilingue sur des textes monolingues d'une langue en utilisant l'objectif de pré-entraînement. Cependant, l'adaptation à une langue cible individuellement prend beaucoup de place sur le disque et limite les capacités de transfert interlingue des modèles résultants car ils ont été spécialisés pour une seule langue. Ils ont effectué des ajustements adaptatifs multilingues dans 17 langues africaines les plus dotées et trois autres langues à ressources élevées largement parlées sur le continent africain pour encourager l’apprentissage par transfert multilingue (Alabi et al., 2022). AfroLM, un modèle de langage multilingue pré-entraîné à partir de zéro sur 23 langues africaines (le plus grand effort à ce jour) en utilisant notre nouveau cadre d'apprentissage actif automatique. Pré-entraîné sur un jeu de données nettement plus petit (14x) que les références existantes, il surpasse de nombreux modèles de langage pré-entraînés multilingues (AfriBERTa, XLMR-base, mBERT) sur diverses tâches en aval du TAL comme la NER et la classification de textes (Dossou et al., 2022).

## Appel d'outils

D'autres modèles surpassent Text-Davinci-003 et Claude-2, atteignent des performances comparables à ChatGPT et ne sont que légèrement inférieurs à GPT4. De plus, les modèles (ToolLLaMA) montrent une généralisation robuste à des APIs non vues auparavant, nécessitant uniquement la documentation de l'API pour s'adapter efficacement à de nouvelles APIs. Ils se concentrent principalement sur le réglage fin supervisé pour améliorer les capacités d'appel d'outils avec des données d'entraînement synthétisées (Qin et al., 2023).

## 3 Annotation de la chaîne de pensée standard et basée sur l'instruction

Les LLM actuels excellent également dans des domaines tels que l'appel d'outils et le raisonnement avec chaîne de pensée (CoT). CoT instruction tuning a attiré l'attention pour son potentiel à encourager complexe, raisonnement étape par étape. Les LLM peuvent démontrer des capacités de CoT avec une incitation et une ingénierie des instructions appropriées (Liu et al., 2023), mais c'est quelque chose qui manque dans la plupart des régions d'Afrique compte tenu de l'état des langues africaines sous-représentées.

L'appel d'outils est un domaine d'intérêt dans cette recherche où nous visons à réaliser un modèle qui peut soutenir l'appel d'outils dans les langues locales kenyanes. Pour y parvenir, nous nous concentrons sur l'adoption de l'ajustement fin supervisé (SFT). C'est une méthode pour améliorer les capacités d'appel d'outils des LLM, les données d'entraînement étant souvent synthétisées. Le processus actuel de synthèse des données implique généralement l'échantillonnage d'un ensemble d'outils, la formulation d'une exigence basée sur ces outils et la génération des déclarations d'appel (Wang et al., 2024).

Des données basées sur des documents locaux de l'Agriculture ont été créées avec des traductions appariées des langues vernaculaires vers l'anglais. Nous utilisons un format basé sur des instructions dans l'ensemble de données, en nous concentrant fortement sur l'ajustement des données d'entraînement pour utiliser un format de chaîne de pensée et en nous concentrant sur l'annotation d'appel d'outil pour l'appel d'outil unique dans les langues kenyanes, avec des invites standard, nous nous concentrons sur l'amélioration des capacités de complétion de chat basées sur le corpus qui a été traduit dans des langues natives kenyanes spécifiques.

p03-01.png

Figure 1 : Exemple du jeu de données d'appel d'outil utilisé avec des requêtes dans des langues kenyanes. Ces données d'entraînement particulières utilisent le Dholuo.

La construction du jeu de données d'appel d'outils pour l'entraînement est divisée en trois étapes : la collecte des API existantes et la création des API manquantes couvrant différentes catégories (comme l'Agroalimentaire, la Météorologie, les Nouvelles pour les Agriculteurs), la rédaction des instructions dans les langues données couvrant les API pour les scénarios à outil unique, et l'annotation du chemin de solution pour chaque instruction (Qin et al., 2023). Un exemple de ceci se trouve dans la figure 1.

## 4 Méthode

Pour développer un modèle multilingue spécialisé dans le domaine agricole, nous avons adopté les étapes suivantes afin d’atteindre l’objectif de créer un modèle spécialisé pour un sous-ensemble de langues africaines et de mesurer la performance d’un PLM affiné et quantifié dans diverses tâches agricoles au Kenya.

## 4.1 Collecte des données

Les données ont été collectées à partir de sources disparates. Par exemple, les phrases de paires de langues fournies par le Tech Innovators Network Kenya (THiNK), des sites web et documents publics sur l'agriculture et des textes bibliques extraits à l'aide de la reconnaissance optique de caractères (OCR). Le jeu de données THiNK était composé de paires langue locale-swahili ; par conséquent, pour disposer d'une paire langue locale-anglais pour chaque langue (Luyha, Luo, Kalenjin, Kidaw'ida-Kiswahili), le jeu de données comprenant 91 097 paires de phrases a été modifié afin d'intégrer la traduction manuelle des mots swahilis vers l'anglais. Voir le tableau 1 pour un exemple de la paire de langues pour les paires de phrases en langue locale et en swahili.

p04-01.png

Tableau 1: Nombre total de phrases de paires de langues fournies par THiNK.

## 4.2 QLoRA pour l'affinage

Pour un ajustement fin efficace, nous proposons d'utiliser QLoRA (Quantized model weights + Low-Rank Adapters) avec les modèles Llama-2-7B, Llama-3-8B Instruct et Llama-3.1-8B, ce qui réduit l'utilisation de la mémoire sans compromettre les performances initiales d'un modèle comme le montre la figure 2. Cette technique de réglage fin offre plusieurs avantages: 4-bit NormalFloat, qui surpasse 4-bit Integers et 4-bit Floats dans les résultats empiriques; Double Quantization, qui compresse les constantes de quantification, économisant une moyenne de 0,37 bits par paramètre; et Paged Optimizers, qui atténuent les pics de mémoire causés par le pointage de gradient lors du traitement de mini-lots de séquences longues (Dettmers et al., 2023).

Cette approche est fondée sur l’adoption de la quantification quantile, un type de données optimal qui estime le quantile du tenseur d’entrée à l’aide de la fonction de distribution cumulative empirique (Dettmers et coll., 2023). Alors que la quantification des LLM s'est traditionnellement concentrée sur l'inférence, QLoRA a démontré une percée en permettant la rétropropagation à travers des poids quantifiés et figés à de grandes échelles de modèle (Belkada et al., 2023).

p04-02.png

Figure 2 : QLORA s'avère plus efficace que LoRA en quantifiant le modèle transformeur en précision 4 bits et en utilisant des optimiseurs paginés pour gérer les pics de mémoire. L'image est tirée de (Dettmers et al., 2023).

## 4.3 Ajustement fin supervisé

SFT (Supervised Fine-tuning, ajustement fin supervisé), adapte un modèle pré-entraîné à une tâche spécifique en prenant comme entrée des jeux de données étiquetés construits pour les tâches visées. Pour être efficace, une quantité importante de données brutes et de ressources sont nécessaires pour construire et étiqueter les ensembles de données SFT (Ross et al., 2025).

La recherche vise à utiliser des corpus africains raffinés de diverses langues au Kenya. Ces données seront ensuite ajoutées à des ensembles d’instructions standard et de chaînes de pensée avec des paires de traduction de l’anglais vers les langues locales du Kenya. Au cours de ce processus d'ajustement fin supervisé, les données seront ensuite transmises à la phase d'entraînement où nous utiliserons l'apprentissage par renforcement par transformeur (TLR) qui fournit SFTTrainer, facilitant la supervision du réglage fin des LLM ouverts. Il s'agit d'une sous-classe du Trainer de la bibliothèque transformers et il prend en charge toutes les mêmes fonctionnalités, y compris la journalisation, l'évaluation et la sauvegarde de points de contrôle, mais ajoute des fonctionnalités de confort supplémentaires, notamment la prise en charge de l'ajustement fin efficace en paramètres (PEFT) incluant Q-LoRA, ou Spectrum (Schmid, 2025). Cette phase est indiquée sur la Figure 3.

p05-01.png

Figure 3 : Un bref flux de travail du processus d’entraînement, qui résume comment les données linguistiques annotées sont transmises à QLoRA pour l’entraînement et ensuite soumises à des tests.

## 4.4 Quantification post-formation

Cela implique de prendre notre modèle affiné et de quantifier les paramètres du modèle pendant la phase d'inférence. Cette méthode n'implique aucun changement dans le processus d'apprentissage lui-même. La plage dynamique des paramètres est recalculée au moment de l’exécution, comme nous l’avons fait avec les matrices d’exemple (Valenzuela, 2024). Cette technique permet de réduire la taille de ces modèles de plus en plus affinés dans le but de les rendre plus performants en agriculture, mais peut également être facilement autorisée à fonctionner sur des appareils grand public avec une dépréciation minimale des performances. Le modèle quantifié sera ensuite soumis à des tests supplémentaires basés sur diverses zones agricoles et les performances seront évaluées et ajustées pour obtenir des résultats optimaux.

## 4.5 Agents RAG et appels d'outils

Dans cette recherche, nous utilisons LangGraph pour développer un agent externe et créer des applications Agentic RAG qui améliorent le processus de prise de décision du modèle déployé. Ces applications permettent au modèle de déterminer s'il doit récupérer des informations dans la base de données vectorielle ou générer des réponses directement, comme illustré dans la Figure 4. De plus, nous étendons les capacités de l'agent en tirant parti de LangChain et de LangGraph pour orchestrer un modèle open source affiné déployé sur Hugging Face. Cela permet aux agriculteurs d'interagir avec le système en utilisant le langage naturel pour récupérer des informations pertinentes et accéder de manière transparente à divers outils automatisés pour diverses fonctions.

p05-02.png

Figure 4 : Mise en œuvre du modèle affiné pour les agents IA utilisant LangChain

Au-delà de cela, nous évaluerons l'appel d'outil intégré pour déterminer ses performances et son efficacité. La capacité d'appel d'outils est réalisée par l'ensemble de données annoté qui avait des instructions au format CoT, ce qui améliore le raisonnement, et le modèle entraîné bénéficie également des données au format d'instruction fournies pendant l'entraînement.

## 5 Conclusion

Cette étude démontre le potentiel des modèles de langage quantifiés afin d’améliorer les services de conseil agricole basés sur l’IA grâce à des agents RAG efficaces. En optimisant la taille du modèle et l'efficacité computationnelle, nous permettons des recommandations en temps réel, localisées et rentables, adaptées aux besoins des petits exploitants agricoles au Kenya. Nos constatations indiquent que l'approche proposée améliore l'exactitude des réponses et le rendement du système par rapport aux modèles conventionnels, ce qui réduit les contraintes de ressources tout en maintenant des produits consultatifs de grande qualité. Les travaux futurs seront axés sur l’élargissement de la couverture des ensembles de données, l’intégration d’intrants multimodaux tels que l’imagerie satellitaire et l’amélioration de l’interprétabilité des modèles afin d’améliorer davantage la prise de décision agricole axée sur l’IA dans des environnements limités en ressources.

## Limites

Les méthodes d'ajustement fin utilisées dans cette étude se sont avérées efficaces, bien qu'une limitation importante soit la rareté des jeux de données annotés de haute qualité disponibles pour l'ajustement fin de modèles dans les langues africaines. Le processus de création de tels jeux de données est intensif en ressources et chronophage, nécessitant de nombreuses heures de préparation des données. Cette pénurie de données facilement disponibles a créé des défis dans le développement de modèles robustes et précis adaptés au secteur agricole au Kenya et dans d’autres contextes africains. L’Afrique fait face à une pénurie importante d’ensembles de données de corpus linguistiques divers qui capturent authentiquement les nuances de la communication dans ses langues autochtones. Pour remédier à cela, nous proposons le développement de jeux de données complets et de haute qualité qui reflètent la diversité linguistique et les contextes culturels des langues indigènes africaines, permettant des applications de traitement automatique du langage naturel plus précises et inclusives.

## Remerciements

Cette recherche n'aurait pas été possible sans le soutien exceptionnel de nos parties prenantes. Remerciements particuliers à nos mentors et collègues pour leurs précieux conseils, retours et discussions, qui ont grandement contribué à affiner notre travail. Nous reconnaissons également l'immense soutien de diverses communautés et développeurs open source dont les outils, les ensembles de données et les cadres ont joué un rôle crucial dans cette étude. De plus, nous apprécions les agriculteurs et experts agricoles au Kenya qui ont partagé leurs expériences, nous aidant à mieux comprendre les besoins pratiques des conseils agricoles pilotés par l'IA.

## Notes

1 https://huggingface.co/datasets/thinkKenya/kenyan-low-resource-language-data

2 https://huggingface.co/docs/trl/index

## Références

O. J. Alabi, I. D. Adelani, M. Mosbach, and D. Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 2022 Conference on Computational Linguistics (COLING).

Y. Belkada, M. Sun, T. von Köller, S. Mangrulkar, B. Bossan, L. Debut, and S. Liu. 2023. Finetune llms on your own consumer hardware using tools from pytorch and hugging face ecosystem.

T. Dettmers, A. Pagnoni, A. Holtzman, and L. Zettlemoyer. 2023. Qlora: Efficient fine-tuning of quantized llms. arXiv preprint arXiv:2305.14314.

F. P. Dossou, L. A. Tonja, Y. Oreen, S. Osei, A. Oppong, S. Iyanuoluwa, and C. Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. In Proceedings of the Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi. Association for Computational Linguistics.

S. Jiang, S. Cormier, A. Rafael, and F. Rousseaux. 2023. Improving text mining in plant health domain with gan and/or pre-trained language model. Frontiers in Artificial Intelligence.

F. Josep. 2024. Fine-tuning llms: A guide with examples.

Hanmeng Liu, Zhiyang Teng, Leyang Cui, Chaoli Zhang, Qiji Zhou, and Yue Zhang. 2023. Logicot: Logical chain-of-thought instruction tuning. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 2908–2921.

Yujia Qin, Shihao Liang, Yining Ye, Kunlun Zhu, Lan Yan, Yaxi Lu, Yankai Lin, Xin Cong, Xiangru Tang, Bill Qian, Sihan Zhao, Lauren Hong, Runchu Tian, Ruobing Xie, Jie Zhou, Mark Gerstein, Dahai Li, Zhiyuan Liu, and Maosong Sun. 2023. Toolllm: Facilitating large language models to master 16000+ real-world apis. arXiv preprint arXiv:2307.16789.

E. Ross, Y. Kansal, J. Renzella, A. Vassar, and A. Taylor. 2025. Supervised fine-tuning llms to behave as pedagogical agents in programming education. arXiv preprint arXiv:2502.20527.

Philipp Schmid. 2025. Fine-tune llms in 2025. Accessed: 2025-03-06.

Andrea Valenzuela. 2024. Quantization for large language models (llms): Reduce ai model sizes efficiently. Accessed: 2025-03-06.

Zezhong Wang, Xingshan Zeng, Weiwen Liu, Liangyou Li, Yasheng Wang, Lifeng Shang, Xin Jiang, and Qun Liu. 2024. Toolflow: Boosting llm tool-calling through natural and coherent dialogue synthesis. arXiv preprint arXiv:2410.18447.
