> Machine translation (fr) of "Command R7B Arabic: a small, enterprise-focused, multilingual, and culturally aware Arabic LLM" by Yazeed Alnumay, Alexandre Barbet, Anna Bialas, William Darling, Shaan Desai, Joan Devassy, Kyle Duffy, Stephanie Howe, Olivia Lasche, Justin Lee, Anirudh Shrinivason, Jennifer Tracey, https://aclanthology.org/2025.africanlp-1.17/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Command R7B Arabic : un petit modèle de langage arabe axé sur l'entreprise, multilingue et culturellement conscient

Yazeed Alnumay, Alexandre Barbet, Anna Bialas, William Darling, Shaan Desai, Joan Devassy, Kyle Duffy, Stephanie Howe, Olivia Lasche, Justin Lee, Anirudh Shrinivason, Jennifer Tracey

**Affiliations**  
Yazeed Alnumay*, Alexandre Barbet*, Anna Bialas*, William Darling*,  
Shaan Desai*, Joan Devassy*, Kyle Duffy*, Stephanie Howe*,  
Olivia Lasche*, Justin Lee*, Anirudh Shrinivason*, Jennifer Tracey*  
Cohere

## Résumé

La construction de grands modèles de langage (LLMs) de haute qualité pour les applications arabes d'entreprise reste un défi en raison de la disponibilité limitée des données arabes numérisées. Dans ce travail, nous présentons une stratégie de synthèse et de raffinement de données pour aider à résoudre ce problème, à savoir, en exploitant la génération de données synthétiques et l'annotation en boucle avec l'humain pour étendre notre corpus d'apprentissage en arabe. Nous présentons en outre notre recette itérative de post-entraînement qui est essentielle pour obtenir des performances de pointe dans l'alignement du modèle avec les préférences humaines, un aspect critique pour les cas d'utilisation d'entreprise. L'aboutissement de cet effort est la publication d'un petit modèle de poids ouvert de 7B qui surpasse ses pairs de taille similaire dans des comparaisons directes et sur des bancs d'essai axés sur l'arabe couvrant la connaissance culturelle, le suivi des instructions, le RAG et la fidélité contextuelle.

## 1 Introduction

Les modèles linguistiques multilingues évoluent rapidement (Huang et al., 2024b), mais certaines langues et capacités restent sous-développées, en particulier dans les applications d'entreprise. Bien que les modèles de pointe continuent de s'améliorer, ils ont souvent du mal à s'adapter aux besoins linguistiques et professionnels dans des langues comme l'arabe (Gabriel Nicholas, 2023), la langue la plus parlée en Afrique (Zucchet, 2024). Ce défi devient encore plus prononcé lorsque des contraintes supplémentaires sont introduites: la nécessité de garder le modèle petit pour assurer l'accessibilité même avec des ressources limitées, de surmonter la rareté des données et de tenir compte des nuances linguistiques qui ne se traduisent pas bien de l'anglais, tout en privilégiant une itération rapide pour rester aligné sur le marché en évolution rapide. Pour résoudre ces problèmes, nous avons développé une approche de post-entraînement qui adapte efficacement les modèles de pointe aux capacités spécialisées. Ce rapport décrit notre méthodologie et nos conclusions, offrant un aperçu de l’adaptation des LLM pour des domaines linguistiques et professionnels spécifiques.

## 2 Travaux connexes

Avec le développement rapide récent des LLM (Zhao et al., 2024), l'accent a été mis sur l'amélioration du multilinguisme du modèle grâce à des techniques d'acquisition de la langue seconde (Huang et al., 2024b). Ces techniques visent à contourner la rareté des données dans les langues autres que l'anglais en ajoutant d'autres capacités linguistiques aux modèles anglais, ce qui est plus efficace en termes de données. Par exemple, la famille de modèles Llama 3 ajoute une étape finale de pré-entraînement en ajoutant des données de pré-entraînement multilingues mélangées à l'anglais (Grattafiori et al., 2024). Ces techniques ont été appliquées à des modèles centrés sur l'arabe, tels que ALLaM (Bari et al., 2025), Jais (Sengupta et al., 2023 ; Inception, 2024), AceGPT (Huang et al., 2024a ; Zhu et al., 2024 ; Liang et al., 2024), et Fanar (Fanar Team et al., 2025). Ces projets se sont principalement concentrés sur le mélange des données de pré-entraînement, leur étagement, et les innovations de tokeniseur, y compris l'expansion du vocabulaire (ALLaM), l'expansion itérative du vocabulaire (AceGPT), et la tokenisation basée sur la morphologie (Fanar). Bien qu'ils contribuent à des modèles de base solides pour la communauté, ils ne proposent pas de méthodes de post-entraînement efficaces sur le plan computationnel.

Le post-entraînement est devenu essentiel pour construire des modèles robustes (Wei et al., 2022; Kumar et al., 2025; Ouyang et al., 2022). De nombreux laboratoires de recherche ont contribué à la communauté open source en documentant des techniques modernes de post-entraînement. Parmi les exemples notables figurent Tülu 3 (Lambert et coll., 2025), qui offre un aperçu complet des méthodes générales de post-entraînement, et Aya Expanse (Dang et coll., 2024), qui se concentre sur l’adaptation multilingue.

Notre travail s'appuie sur ces efforts en développant une approche systématique, itérative et complète pour adapter efficacement les LLMs à des langues. Plus précisément, nous exploitons les méthodes de réglage itératif (Grattafiori et al., 2024) qui reposent sur l'échantillonnage best-of-N pour générer des données d'instruction et de préférence via des modèles de récompense automatisés ou des préférences humaines (Yuan et al., 2024). Nous réduisons également les exigences de calcul en incorporant des techniques de fusion de modèles (Goddard et al., 2024; Yang et al., 2024).

p02-01.png

Figure 1 : Évaluations des facteurs d'utilisabilité en entreprise (mArenaHard, décrit dans la Section 4). Taux de victoires automatiques sur la version arabe de LMSYS Arena "Hard" des tâches de préférence humaine (Dang et al., 2024). Command R7B Arabic surpasse tous les modèles de taille similaire listés.

## 3 Méthodes

Notre procédure d'entraînement est illustrée à la figure 2. Nous commençons par sélectionner un modèle de départ fort (section 3.1), sur lequel nous effectuons trois phases d'entraînement distinctes: (i) ajustement fin supervisé (SFT) (Wei et al., 2022), pour lequel nous employons des techniques d'affinement itératif de jeu de données (Sections 3.2 et 3.3), (ii) ajustement de préférence hors politique (hors ligne), et (iii) ajustement de préférence itératif. Les deux derniers sont décrits à la section 3.4. Après chaque phase d'entraînement, nous fusionnons les modèles experts en un seul modèle général (section 3.5).

## 3.1 Sélection du modèle de base

Comme point de départ, nous avons choisi Command R7B (Cohere, 2024; Cohere et al., 2025) - un modèle robuste, à usage général et à poids ouvert déjà entraîné sur un large corpus de données multilingues, y compris l'arabe, et spécialisé dans les cas d'utilisation d'entreprise. En outre, Robinson et al. (2025) ont montré que les modèles de Cohere excellent dans l'arabe dialectal par rapport à d'autres modèles à pondération ouverte. Notre objectif principal était d'atteindre des performances de pointe dans les cas d'utilisation en entreprise en arabe tout en préservant les performances du modèle sur d'autres capacités essentielles.

En partant d'un point de contrôle déjà peaufiné, nous avons pu consacrer plus d'efforts à nos données et à nos travaux d'entraînement qui ont affiné les tâches spécifiques à l'arabe.

## 3.2 Arbitrage multilingue pour l'amélioration des capacités

Les travaux précédents d’Aya (Odumakinde et al., 2024) ont démontré que la génération de données synthétiques est cruciale pour atteindre des performances de pointe, et cela est particulièrement vrai pour les domaines avec une disponibilité de données limitée comme l’arabe. Cependant, un défi clé lors de l'entraînement des grands modèles de langage arabes est la différence distinctive entre l'arabe et l'anglais. Non seulement ces langues diffèrent dans la syntaxe et la morphologie, mais il y a aussi des variations dans les nuances culturelles et contextuelles qui rendent la traduction littérale difficile. Par exemple, les tâches de contrôle lexical telles que l'adhérence à la longueur et la génération structurée sont maladroites ou sans sens lorsqu'elles sont traduites en arabe.

Pour remédier à cela, nous avons mis en œuvre une approche de type humain-dans-la-boucle :

Nous avons collaboré avec des annotateurs experts pour traduire les instructions d'IFEval (Zhou et al., 2023) en arabe. De plus, nous avons augmenté l'ensemble avec deux instructions spécifiques à la langue arabe : « ajouter N diacritiques à la réponse » et « utiliser un verbe grammatical spécifique pour commencer les phrases ». Cela a assuré un meilleur alignement avec les nuances linguistiques et culturelles arabes.

Ces instructions ont été utilisées comme amorces pour générer de manière synthétique des invites de suivi d'instructions en arabe, puis les complétions correspondantes.

p03-01.png

Figure 2 : Aperçu des processus de formation du Commandement R7B Arabe avec trois étapes de formation, chacune formant plusieurs experts qui sont fusionnés en un seul modèle général. Par exemple, au stade SFT, plusieurs modèles d'experts SFT sont formés pour exceller dans des domaines spécifiques, tels que les mathématiques ou le suivi des instructions. Ces experts sont ensuite fusionnés pour créer un modèle SFT généraliste par interpolation linéaire par paramètres des poids des experts.

Conformément au travail effectué dans l'arbitrage multilingue d'Aya (Odumakinde et al., 2024), nous avons noté et filtré les complétions en utilisant un modèle de récompense, un panel de juges LLM pour la qualité du langage naturel arabe et une différence de récompense maximale pour la création d'un ensemble de données de paires de préférences.

Cette approche ciblée a permis au modèle d'apprendre à suivre naturellement les instructions en arabe, ce qui est apparent dans les taux de victoire de style arène où notre modèle est systématiquement préféré aux autres modèles concurrents, comme le montre la Figure 1.

## 3.3 Curation des jeux de données et raffinement itératif supervisé

p03-02.png

Figure 3 : Organigramme de notre approche de raffinement supervisé itératif. Elle garantit que tous les jeux de données utilisés améliorent les performances du modèle cible en mélangeant un mélange de données de base avec un jeu de données cible qui est amélioré de manière itérative via un arbitrage multilingue.

La disponibilité d’ensembles de données arabes de haute qualité est un défi bien documenté (Gabriel Nicholas, 2023). Nous avons visé à incorporer à la fois des ensembles de données accessibles au public, y compris ArMATH (Alghamdi et al., 2022), ArabicaQA (Abdallah et al., 2024), et des ensembles de données générés synthétiquement, tout en appliquant une norme de données de haute qualité. Dans cet esprit, nous avons défini le raffinement supervisé itératif pendant la phase d'entraînement de réglage fin supervisé (SFT) comme un processus d'optimisation de la composition de notre ensemble de données. Les étapes sont illustrées à la Figure 3 et sont les suivantes :

1. Définir un mélange de données de base constitué de données d'instruction-tuning de haute qualité.

2. Pour chaque nouvel ensemble de données considéré, ajoutez-le au mélange de données de base et affinez le modèle.

3. Évaluer le modèle résultant à l'aide d'un système d'évaluation de référence pour mesurer l'impact du nouvel ensemble de données.

4. Si l'ensemble de données améliore les performances dans une capacité critique, conservez-le pour l'itération suivante.

5. Si aucune amélioration n'a été constatée, appliquer l'Arbitrage multilingue en affinant les invites avant de relancer le processus.

Cette approche nous a permis de concevoir un mélange optimal d'ensembles de données qui a maximisé les capacités de suivi des instructions du modèle tout en maintenant un niveau élevé de qualité des données.

## 3.4 Ajustement des préférences pour l'optimisation du modèle final

Puisque nous avons initialisé à partir d'un modèle Command R7B solide, il était essentiel de s'assurer que les améliorations en arabe n'ont pas dégradé les performances sur d'autres benchmarks. Similaire à la méthodologie décrite par Aya (Üstün et al., 2024), nous avons utilisé deux étapes de réglage de préférence comme étapes finales de polissage pour améliorer les performances du modèle et l'aligner avec les préférences humaines. Dans la première phase, nous avons effectué un apprentissage hors ligne des préférences sur des jeux de données de préférences générales afin d'affiner la fluidité conversationnelle du modèle. Dans la deuxième phase, nous avons exécuté un entraînement itératif des préférences, intégrant un jeu de données axé sur le raisonnement et les mathématiques, traduit en arabe (Alghamdi et al., 2022), ce qui s'est avéré particulièrement bénéfique pour maintenir des performances élevées dans divers cas d'utilisation d'entreprise. Les deux étapes de réglage de préférence utilisent l'algorithme d'optimisation de préférence directe (DPO) (Rafailov et al., 2024).

p04-01.png

Tableau 1 : Comparaison complète des performances par rapport aux modèles concurrents sur les benchmarks arabes spécifiques. Le score le plus élevé dans chaque rangée est en gras. Command R7B Arabic est le meilleur de sa catégorie par rapport aux modèles de taille similaire sur tous les benchmarks arabes, à l'exception de ArabicMMLU.

## 3.5 Fusion du modèle expert

Après avoir complété la procédure de raffinement supervisé itératif décrite à la section 3.3 pour créer plusieurs modèles experts à partir de divers ensembles de données, une voie à suivre consiste à réentraîner un nouveau modèle généraliste en combinant des ensembles de données appropriés en fonction des informations obtenues à partir de ces expériences. Cependant, nous pouvons éliminer la redondance computationnelle en fusionnant divers modèles experts. Il s'agit d'une pratique courante avec les frameworks matures (Goddard et al., 2024). La littérature manque de fondements théoriques concluants pour l'efficacité de la fusion de modèles, mais une expérimentation approfondie a montré qu'il s'agit d'une stratégie réussie dans la pratique (Yang et al., 2024).

Pour réduire l'espace de recherche des fusions expertes, nous n'avons considéré que les fusions linéaires (Utans, 1996) des modèles experts. Nous avons testé plusieurs schémas de pondération basés sur l'importance de chaque capacité et la taille des données d'entraînement de chaque expert. Au final, notre meilleur modèle a été obtenu en attribuant un poids égal à chaque expert.

En pratique, la fusion de modèles réduit le coût de calcul. Cependant, elle complique la réplication et ajoute une source supplémentaire d'erreurs potentielles.

## 4 Expériences et résultats

## 4.1 Langue arabe

Pour mesurer les performances de divers modèles dans la génération et la compréhension générales de la langue arabe, ainsi que dans des cas d'utilisation en entreprise, tels que l'ancrage de la génération du modèle dans des données spécifiques à l'entreprise via RAG et le suivi précis des instructions, nous avons utilisé la suite d'évaluation suivante :

IFEval AR: Une traduction interne en arabe de l'ensemble de données original en anglais (Zhou et al., 2023) avec 541 échantillons de test. Elle mesure la capacité précise d'un modèle à suivre des instructions, telles que "utilisez au moins 300 mots" ou "n'utilisez pas de virgules."

AlGhafa-Native: Le sous-ensemble des tâches AlGhafa (Almazrouei et al., 2023) qui ont été organisées par des arabophones natifs, qui encapsule ce qui suit:

Examens QCM AR (562 échantillons) (Hardalov et al., 2020).

Belebele AR Dialects (5 400 échantillons) et Belebele AR MSA (900 échantillons) (Bandarkar et al., 2024).

AraFacts équilibré (80 échantillons) (Sheikh Ali et al., 2021).

SOQAL (155 échantillons) (Mozannar et al., 2019).

XGLUE (155 échantillons) (Liang et al., 2020).

Sentiment d'évaluation non neutre (8 000 échantillons) et sentiment d'évaluation (6 000 échantillons) de l'ensemble de données HARD-Arabic (Elnagar et al., 2018).

Sentiment (1 725 échantillons) (Abu Farha et al., 2021).

Nous rapportons la performance moyenne en pourcentage non pondérée sur toutes les tâches.

TyDiQA-GoldP Arabe : les 921 échantillons en arabe de la tâche secondaire de passage de référence (GoldP) de l'original TyDiQA (Clark et al., 2020), dans laquelle les modèles se voient fournir une question et un seul passage contenant la réponse à la question. Les modèles sont invités à déterminer la sous-chaîne dans le passage qui répond à la question.

p05-01.png

Tableau 2 : Comparaison des performances de R7B Arabic par rapport à des modèles de taille similaire sur plusieurs benchmarks.Le score le plus élevé dans chaque rangée est en gras. Command R7B Arabic conserve la plupart des capacités générales et anglaises de son modèle de base, Command R7B, comme l'indiquent les scores moyens similaires.

* Le banc d'essai MATH utilisé dans ce classement a changé début janvier en raison d'un avis de retrait DMCA pour le banc d'essai original.

ArabicMMLU (Koto et al., 2024): Inspiré du MMLU original (Hendrycks et al., 2021a) en anglais, ArabicMMLU est une collection de 14 575 questions à choix multiples en arabe natif axées sur les connaissances et le raisonnement. Il couvre 40 tâches à divers niveaux d'éducation (primaire à universitaire) et régions (Afrique du Nord, Levant et Golfe).

FaithEval Arabic: Une traduction interne en arabe d'un sous-ensemble de 500 échantillons de l'ensemble de données anglais original (Ming et al., 2024). Elle mesure la performance RAG du modèle lorsqu'il est fourni avec des contextes non répondables, incohérents ou contre-factuels.

Multilingual Arena-Hard (Dang et al., 2024) : Une traduction automatique de 500 questions des invites originales en anglais de LMArena (anciennement LMSYS) Arena-Hard-Auto (Li et al., 2024) vers diverses autres langues. Nous limitons notre évaluation au sous-ensemble arabe. L'évaluation utilise GPT-4o comme juge pour comparer les complétions de deux modèles différents.

Le tableau 1 montre les résultats comparés à d'autres modèles de la même catégorie de taille. Le modèle Command R7B Arabic surpasse toutes les lignes de base dans les principaux benchmarks arabes, atteignant un score moyen de 69,3, dépassant Command R7B (65,8) et Gemma 9B (67,0). Il se classe en tête de sa catégorie de taille dans les benchmarks suivants : Connaissances culturelles (AlGhafa-Native), Suivi des instructions (IFEval AR) validant notre stratégie de données avec intervention humaine, Question-réponse RAG (TyDiQA-GoldP arabe), et Fidélité RAG (FaithEval arabe). En connaissances générales (ArabicMMLU), Command R7B Arabic se classe troisième, tout en restant compétitif avec Gemma 9B et Qwen 2.7.

## 4.2 Capacités générales

La conservation des capacités générales est essentielle pour que le modèle soit utile en contexte professionnel. Nous avons mesuré en profondeur les performances de notre modèle et présentons les résultats des benchmarks standardisés du Hugging Face Open LLM Leaderboard (Fourrier et al., 2024; Gao et al., 2021). Le tableau 2 montre que notre modèle excelle dans IfEval et MuSR, atteignant les scores les plus élevés parmi les modèles de taille similaire. Notamment, il surpasse le point de contrôle initial sur tous les benchmarks sauf pour MATH, possiblement en raison du changement de méthodologie.

Ces résultats de benchmark (Tableau 1 et Tableau 2), couplés aux données de taux de réussite automatique (Figure 1), valident que notre approche améliore efficacement les capacités de la langue arabe tout en maintenant des performances robustes dans les applications d'entreprise.

## 5 Conclusion

Dans ce travail, nous avons rapidement itéré pour développer Command R7B Arabic, un LLM arabe petit mais compétent optimisé pour les applications d'entreprise. En tirant parti de la génération de données synthétiques, de l'arbitrage multilingue et des interventions humaines, nous avons considérablement amélioré les capacités de suivi des instructions, de génération augmentée par récupération (RAG) et de réponse aux questions en arabe. Cependant, le transfert de connaissances à partir de jeux de données centrés sur l'anglais vers l'arabe reste un défi ouvert. Les travaux futurs devraient explorer des stratégies d'adaptation plus efficaces, assurant un meilleur alignement linguistique et factuel entre les langues.

## Limites

Notre travail se concentre sur l'arabe standard moderne (MSA), qui est largement utilisé dans les milieux formels et professionnels, mais diffère considérablement des dialectes parlés dans le monde arabophone. Bien que le MSA offre une base solide pour les applications d'entreprise, les cas d'utilisation du monde réel impliquent souvent l'arabe dialectal, qui varie selon la région et le contexte. Les travaux futurs devraient explorer des stratégies d'adaptation des dialectes pour améliorer la robustesse de diverses variétés arabes.

Nous avons adapté Faithfulness (FaithEval Arabic), Question Answering (TyDi QA Arabic), et Instruction Following (IFEval AR) pour mesurer les capacités pertinentes pour les entreprises. Pourtant, ces benchmarks restent des indicateurs plutôt que des tests directs des défis de déploiement réels. L'efficacité de notre modèle dans les flux de travail d'entreprise ne peut être pleinement validée que par le biais d'un déploiement dans la vie réelle et des retours des utilisateurs.

## Remerciements

Ce travail était une collaboration entre de nombreuses équipes chez Cohere. Nous tenons particulièrement à remercier les personnes suivantes qui ont soutenu le projet en conseillant et en entretenant notre infrastructure de base :

Équipe de modélisation : Théo Dehaze, Jesse Willman, Lewis Stott, Florian Strub, Jay Alammar, Matthias Gallé, Samuel Cahyawijaya, Alexandre Bérard, Wei-Yin Ko, Kocmi Tom, Dennis Aumiller, Nathan Grinsztajn, Phil Blunsom, Jon Ander Campos, Yi Chern Tan, Sander Land, Nithya Govindarajan, Nick Jakobi, Adrien Morisot, Olivia Markham ;

C4AI : Sungjin Hong, Alejandro Salamanca, Marzieh Fadaee, Ahmet Üstün, Sara Hooker;

Infrastructure : Cécile Robert-Michon, Jessica Xie, Adi Bongale, Ace Eldeib, Sudip Roy, Manoj Govindassamy, Maxime Brunet, Jeremy Pekmez, Terrence Zhao, Renjie Huang;

Équipe de ML appliquée: Neeral Beladia, Gokce Keskin, Utsav Garg, Jason Jung, Hemangani Nagarajan, Sanal Shivaprasad, Sam Passaglia, Edmond Wen, Trushant Kalyanpur, Vivek Muppalla, Evren Tumer, Harri Bell-Thomas;

Annotateurs : Arwa Alaya, Noha Shehata, Eyas Shanaah, Abdullah Omran, Nermeen Isaac, Izzat Homsi, Mahmoud Mansour, Mayar Soliman, Israr Wahid, Vanessa Choueiry, Mona Knobloch, Fatima Zahra Zyad;

Opérations des annotateurs : Claire Cheng, Trisha Starostina, Brenda Malacara Lopez;

Leadership : Aidan Gomez, Martin Kon, Saurabh Baji, Phil Blunsom ;

Partenaires externes : Neha Sengupta, Ali El Filali.

## Notes

* Contribution égale. Les auteurs apparaissent dans l'ordre alphabétique par deuxième nom.

1 https://huggingface.co/datasets/OALL/AlGhafa-Arabic-LLM-Benchmark-Native

## Références

Abdelrahman Abdallah, Mahmoud Kasem, Mahmoud Abdalla, Mohamed Mahmoud, Mohamed Elkasaby, Yasser Elbendary, and Adam Jatowt. 2024. Arabicaqa: A comprehensive dataset for arabic question answering. Preprint, arXiv:2403.17848.

Ibrahim Abu Farha, Wajdi Zaghouani, and Walid Magdy. 2021. Overview of the WANLP 2021 shared task on sarcasm and sentiment detection in Arabic. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 296–305, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Reem Alghamdi, Zhenwen Liang, and Xiangliang Zhang. 2022. ArMATH: a dataset for solving Arabic math word problems. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 351–362, Marseille, France. European Language Resources Association.

Ebtesam Almazrouei, Ruxandra Cojocaru, Michele Baldo, Quentin Malartic, Hamza Alobeidli, Daniele Mazzotta, Guilherme Penedo, Giulia Campesan, Mugariya Farooq, Maitha Alhammadi, Julien Launay, and Badreddine Noune. 2023. AlGhafa evaluation benchmark for Arabic language models. In Proceedings of ArabicNLP 2023, pages 244–275, Singapore (Hybrid). Association for Computational Linguistics.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), page 749–775. Association for Computational Linguistics.

M Saiful Bari, Yazeed Alnumay, Norah A. Alzahrani, Nouf M. Alotaibi, Hisham Abdullah Alyahya, Sultan AlRashed, Faisal Abdulrahman Mirza, Shaykhah Z. Alsubaie, Hassan A. Alahmed, Ghadah Alabduljabbar, Raghad Alkhathran, Yousef Almushayqih, Raneem Alnajim, Salman Alsubaihi, Maryam Al Mansour, Saad Amin Hassan, Dr. Majed Alrubaian, Ali Alammari, Zaki Alawami, Abdulmohsen Al-Thubaity, Ahmed Abdelali, Jeril Kuriakose, Abdalghani Abujabal, Nora Al-Twairesh, Areeb Alowisheq, and Haidar Khan. 2025. ALLam: Large language models for arabic and english. In The Thirteenth International Conference on Learning Representations.

Jonathan H. Clark, Eunsol Choi, Michael Collins, Dan Garrette, Tom Kwiatkowski, Vitaly Nikolaev, and Jennimaria Palomaki. 2020. Tydi qa: A benchmark for information-seeking question answering in typologically diverse languages. Preprint, arXiv:2003.05002.

Cohere. 2024. Introducing command r7b: Fast and efficient generative ai.

Team Cohere, :, Aakanksha, Arash Ahmadian, Marwan Ahmed, Jay Alammar, Milad Alizadeh, Yazeed Alnumay, Sophia Althammer, Arkady Arkhangorodsky, Viraat Aryabumi, Dennis Aumiller, Raphaël Avalos, Zahara Aviv, Sammie Bae, Saurabh Baji, Alexandre Barbet, Max Bartolo, Björn Bebensee, Neeral Beladia, Walter Beller-Morales, Alexandre Bérard, Andrew Berneshawi, Anna Bialas, Phil Blunsom, Matt Bobkin, Adi Bongale, Sam Braun, Maxime Brunet, Samuel Cahyawijaya, David Cairuz, Jon Ander Campos, Cassie Cao, Kris Cao, Roman Castagné, Julián Cendrero, Leila Chan Currie, Yash Chandak, Diane Chang, Giannis Chatziveroglou, Hongyu Chen, Claire Cheng, Alexis Chevalier, Justin T. Chiu, Eugene Cho, Eugene Choi, Eujeong Choi, Tim Chung, Volkan Cirik, Ana Cismaru, Pierre Clavier, Henry Conklin, Lucas Crawhall-Stein, Devon Crouse, Andres Felipe Cruz-Salinas, Ben Cyrus, Daniel D'souza, Hugo Dalla-Torre, John Dang, William Darling, Omar Darwiche Domingues, Saurabh Dash, Antoine Debugne, Théo Dehaze, Shaan Desai, Joan Devassy, Rishit Dholakia, Kyle Duffy, Ali Edalati, Ace Eldeib, Abdullah Elkady, Sarah Elsharkawy, Irem Ergün, Beyza Ermis, Marzieh Fadaee, Boyu Fan, Lucas Fayoux, Yannis Flet-Berliac, Nick Frosst, Matthias Gallé, Wojciech Galuba, Utsav Garg, Matthieu Geist, Mohammad Gheshlaghi Azar, Ellen Gilsenan-McMahon, Seraphina Goldfarb-Tarrant, Tomas Goldsack, Aidan Gomez, Victor Machado Gonzaga, Nithya Govindarajan, Manoj Govindassamy, Nathan Grinsztajn, Nikolas Gritsch, Patrick Gu, Shangmin Guo, Kilian Haefeli, Rod Hajjar, Tim Hawes, Jingyi He, Sebastian Hofstätter, Sungjin Hong, Sara Hooker, Tom Hosking, Stephanie Howe, Eric Hu, Renjie Huang, Hemant Jain, Ritika Jain, Nick Jakobi, Madeline Jenkins, JJ Jordan, Dhruti Joshi, Jason Jung, Trushant Kalyanpur, Siddhartha Rao Kamalakara, Julia Kedrzycki, Gokce Keskin, Edward Kim, Joon Kim, Wei-Yin Ko, Tom Kocmi, Michael Kozakov, Wojciech Kryściński, Arnav Kumar Jain, Komal Kumar Teru, Sander Land, Michael Lasby, Olivia Lasche, Justin Lee, Patrick Lewis, Jeffrey Li, Jonathan Li, Hangyu Lin, Acyr Locatelli, Kevin Luong, Raymond Ma, Lukáš Mach, Marina Machado, Joanne Magbitang, Brenda Malacara Lopez, Aryan Mann, Kelly Marchisio, Olivia Markham, Alexandre Matton, Alex McKinney, Dominic McLoughlin, Jozef Mokry, Adrien Morisot, Autumn Moulder, Harry Moynehan, Maximilian Mozes, Vivek Muppalla, Lidiya Murakhovska, Hemangani Nagarajan, Alekhya Nandula, Hisham Nasir, Shauna Nehra, Josh Netto-Rosen, Daniel Ohashi, James Owers-Bardsley, Jason Ozuzu, Dennis Padilla, Gloria Park, Sam Passaglia, Jeremy Pekmez, Laura Penstone, Aleksandra Piktus, Case Ploeg, Andrew Poulton, Youran Qi, Shubha Raghvendra, Miguel Ramos, Ekagra Ranjan, Pierre Richemond, Cécile Robert-Michon, Aurélien Rodriguez, Sudip Roy, Sebastian Ruder, Laura Ruis, Louise Rust, Anubhav Sachan, Alejandro Salamanca, Kailash Karthik Saravanakumar, Isha Satyakam, Alice Schoenauer Sebag, Priyanka Sen, Sholeh Sepehri, Preethi Seshadri, Ye Shen, Tom Sherborne, Sylvie Shang Shi, Sanal Shivaprasad, Vladyslav Shmyhlo, Anirudh Shrinivason, Inna Shteinbuk, Amir Shukayev, Mathieu Simard, Ella Snyder, Ava Spataru, Victoria Spooner, Trisha Starostina, Florian Strub, Yixuan Su, Jimin Sun, Dwarak Talupuru, Eugene Tarassov, Elena Tommasone, Jennifer Tracey, Billy Trend, Evren Tumer, Ahmet Üstün, Bharat Venkitesh, David Venuto, Pat Verga, Maxime Voisin, Alex Wang, Donglu Wang, Shijian Wang, Edmond Wen, Naomi White, Jesse Willman, Marysia Winkels, Chen Xia, Jessica Xie, Minjie Xu, Bowen Yang, Tan Yi-Chern, Ivan Zhang, Zhenyu Zhao, and Zhoujie Zhao. 2025. Command a: An enterprise-ready large language model. Preprint, arXiv:2504.00698.

John Dang, Shivalika Singh, Daniel D'souza, Arash Ahmadian, Alejandro Salamanca, Madeline Smith, Aidan Peppin, Sungjin Hong, Manoj Govindassamy, Terrence Zhao, Sandra Kublik, Meor Amer, Viraat Aryabumi, Jon Ander Campos, Yi-Chern Tan, Tom Kocmi, Florian Strub, Nathan Grinsztajn, Yannis Flet-Berliac, Acyr Locatelli, Hangyu Lin, Dwarak Talupuru, Bharat Venkitesh, David Cairuz, Bowen Yang, Tim Chung, Wei-Yin Ko, Sylvie Shang Shi, Amir Shukayev, Sammie Bae, Aleksandra Piktus, Roman Castagné, Felipe Cruz-Salinas, Eddie Kim, Lucas Crawhall-Stein, Adrien Morisot, Sudip Roy, Phil Blunsom, Ivan Zhang, Aidan Gomez, Nick Frosst, Marzieh Fadaee, Beyza Ermis, Ahmet Üstün, and Sara Hooker. 2024. Aya expanse: Combining research breakthroughs for a new multilingual frontier. Preprint, arXiv:2412.04261.

Ashraf Elnagar, Yasmin S Khalifa, and Anas Einea. 2018. Hotel arabic-reviews dataset construction for sentiment analysis applications. Intelligent natural language processing: Trends and applications, pages 35–52.

Fanar Team, Ummar Abbas, Mohammad Shahmeer Ahmad, Firoj Alam, Enes Altinisik, Ehsannedin Asgari, Yazan Boshmaf, Sabri Boughorbel, Sanjay Chawla, Shammur Chowdhury, Fahim Dalvi, Kareem Darwish, Nadir Durrani, Mohamed Elfeky, Ahmed Elmagarmid, Mohamed Eltabakh, Masoomali Fatehkia, Anastasios Fragkopoulos, Maram Hasanain, Majd Hawasly, Mus'ab Husaini, Soon-Gyo Jung, Ji Kim Lucas, Walid Magdy, Safa Messaoud, Abubakr Mohamed, Tasnim Mohiuddin, Basel Mousi, Hamdy Mubarak, Ahmad Musleh, Zan Naeem, Mourad Ouzzani, Dorde Popovic, Amin Sadeghi, Husrev Taha Sencar, Mohammed Shinoy, Omar Sinan, Yifan Zhang, Ahmed Ali, Yassine El Kheir, Xiaosong Ma, and Chaoyi Ruan. 2025. Fanar: An arabic-centric multimodal generative ai platform. Preprint, arXiv:2501.13944.

Clémentine Fourrier, Nathan Habib, Alina Lozovskaya, Konrad Szafer, and Thomas Wolf. 2024. Open llm leaderboard v2. https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard.

Aliya Bhatia Gabriel Nicholas. 2023. Lost in translation: Large language models in non-english content analysis. Center for Democracy & Technology.

Leo Gao, Jonathan Tow, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Kyle McDonell, Niklas Muennighoff, Jason Phang, Laria Reynolds, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2021. A framework for few-shot language model evaluation.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, Johan Ferret, Peter Liu, Pouya Tafti, Abe Friesen, Michelle Casbon, Sabela Ramos, Ravin Kumar, Charline Le Lan, Sammy Jerome, Anton Tsitsulin, Nino Vieillard, Piotr Stanczyk, Sertan Girgin, Nikola Momchev, Matt Hoffman, Shantanu Thakoor, Jean-Bastien Grill, Behnam Neyshabur, Olivier Bachem, Alanna Walton, Aliaksei Severyn, Alicia Parrish, Aliya Ahmad, Allen Hutchison, Alvin Abdagic, Amanda Carl, Amy Shen, Andy Brock, Andy Coenen, Anthony Laforge, Antonia Paterson, Ben Bastian, Bilal Piot, Bo Wu, Brandon Royal, Charlie Chen, Chintu Kumar, Chris Perry, Chris Welty, Christopher A. Choquette-Choo, Danila Sinopalnikov, David Weinberger, Dimple Vijaykumar, Dominika Rogozińska, Dustin Herbison, Elisa Bandy, Emma Wang, Eric Noland, Erica Moreira, Evan Senter, Evgenii Eltyshev, Francesco Visin, Gabriel Rasskin, Gary Wei, Glenn Cameron, Gus Martins, Hadi Hashemi, Hanna Klimczak-Plucińska, Harleen Batra, Harsh Dhand, Ivan Nardini, Jacinda Mein, Jack Zhou, James Svensson, Jeff Stanway, Jetha Chan, Jin Peng Zhou, Joana Carrasqueira, Joana Iljazi, Jocelyn Becker, Joe Fernandez, Joost van Amersfoort, Josh Gordon, Josh Lipschultz, Josh Newlan, Ju yeong Ji, Kareem Mohamed, Kartikeya Badola, Kat Black, Katie Millican, Keelin McDonell, Kelvin Nguyen, Kiranbir Sodhia, Kish Greene, Lars Lowe Sjoesund, Lauren Usui, Laurent Sifre, Lena Heuermann, Leticia Lago, Lilly McNealus, Livio Baldini Soares, Logan Kilpatrick, Lucas Dixon, Luciano Martins, Machel Reid, Manvinder Singh, Mark Iverson, Martin Görner, Mat Velloso, Mateo Wirth, Matt Davidow, Matt Miller, Matthew Rahtz, Matthew Watson, Meg Risdal, Mehran Kazemi, Michael Moynihan, Ming Zhang, Minsuk Kahng, Minwoo Park, Mofi Rahman, Mohit Khatwani, Natalie Dao, Nenshad Bardoliwalla, Nesh Devanathan, Neta Dumai, Nilay Chauhan, Oscar Wahltinez, Pankil Botarda, Parker Barnes, Paul Barham, Paul Michel, Pengchong Jin, Petko Georgiev, Phil Culliton, Pradeep Kuppala, Ramona Comanescu, Ramona Merhej, Reena Jana, Reza Ardeshir Rokni, Rishabh Agarwal, Ryan Mullins, Samaneh Saadat, Sara Mc Carthy, Sarah Cogan, Sarah Perrin, Sébastien M. R. Arnold, Sebastian Krause, Shengyang Dai, Shruti Garg, Shruti Sheth, Sue Ronstrom, Susan Chan, Timothy Jordan, Ting Yu, Tom Eccles, Tom Hennigan, Tomas Kocisky, Tulsee Doshi, Vihan Jain, Vikas Yadav, Vilobh Meshram, Vishal Dharmadhikari, Warren Barkley, Wei Wei, Wenming Ye, Woohyun Han, Woosuk Kwon, Xiang Xu, Zhe Shen, Zhitao Gong, Zichuan Wei, Victor Cotruta, Phoebe Kirk, Anand Rao, Minh Giang, Ludovic Peran, Tris Warkentin, Eli Collins, Joelle Barral, Zoubin Ghahramani, Raia Hadsell, D. Sculley, Jeanine Banks, Anca Dragan, Slav Petrov, Oriol Vinyals, Jeff Dean, Demis Hassabis, Koray Kavukcuoglu, Clement Farabet, Elena Buchatskaya, Sebastian Borgeaud, Noah Fiedel, Armand Joulin, Kathleen Kenealy, Robert Dadashi, and Alek Andreev. 2024. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Charles Goddard, Shamane Siriwardhana, Malikeh Ehghaghi, Luke Meyers, Vladimir Karpukhin, Brian Benedict, Mark McQuade, and Jacob Solawetz. 2024. Arcee's mergekit: A toolkit for merging large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing: Industry Track, pages 477–485.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Momchil Hardalov, Todor Mihaylov, Dimitrina Zlatkova, Yoan Dinkov, Ivan Koychev, and Preslav Nakov. 2020. Exams: A multi-subject high school examinations dataset for cross-lingual and multilingual question answering. arXiv preprint arXiv:2011.03080.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021a. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Dan Hendrycks, Collin Burns, Saurav Kadavath, Akul Arora, Steven Basart, Eric Tang, Dawn Song, and Jacob Steinhardt. 2021b. Measuring mathematical problem solving with the math dataset. Preprint, arXiv:2103.03874.

Huang Huang, Fei Yu, Jianqing Zhu, Xuening Sun, Hao Cheng, Dingjie Song, Zhihong Chen, Abdulmohsen Alharthi, Bang An, Juncai He, Ziche Liu, Zhiyi Zhang, Junying Chen, Jianquan Li, Benyou Wang, Lian Zhang, Ruoyu Sun, Xiang Wan, Haizhou Li, and Jinchao Xu. 2024a. Acegpt, localizing large language models in arabic. Preprint, arXiv:2309.12053.

Kaiyu Huang, Fengran Mo, Xinyu Zhang, Hongliang Li, You Li, Yuanchi Zhang, Weijian Yi, Yulong Mao, Jinchen Liu, Yuzhuang Xu, et al. 2024b. A survey on large language models with multilingualism: Recent advances and new frontiers. arXiv preprint arXiv:2405.10936.

Inception. 2024. Jais family model card. Hugging Face.

Fajri Koto, Haonan Li, Sara Shatanawi, Jad Doughman, Abdelrahman Boda Sadallah, Aisha Alraeesi, Khalid Almubarak, Zaid Alyafeai, Neha Sengupta, Shady Shehata, Nizar Habash, Preslav Nakov, and Timothy Baldwin. 2024. ArabicMMLU: Assessing massive multitask language understanding in arabic. In Findings of the Association for Computational Linguistics: ACL 2024.

Komal Kumar, Tajamul Ashraf, Omkar Thawakar, Rao Muhammad Anwer, Hisham Cholakkal, Mubarak Shah, Ming-Hsuan Yang, Phillip H. S. Torr, Salman Khan, and Fahad Shahbaz Khan. 2025. Llm post-training: A deep dive into reasoning large language models. Preprint, arXiv:2502.21321.

Nathan Lambert, Jacob Morrison, Valentina Pyatkin, Shengyi Huang, Hamish Ivison, Faeze Brahman, Lester James V. Miranda, Alisa Liu, Nouha Dziri, Shane Lyu, Yuling Gu, Saumya Malik, Victoria Graf, Jena D. Hwang, Jiangjiang Yang, Ronan Le Bras, Oyvind Tafjord, Chris Wilhelm, Luca Soldaini, Noah A. Smith, Yizhong Wang, Pradeep Dasigi, and Hannaneh Hajishirzi. 2025. Tulu 3: Pushing frontiers in open language model post-training. Preprint, arXiv:2411.15124.

Tianle Li, Wei-Lin Chiang, Evan Frick, Lisa Dunlap, Tianhao Wu, Banghua Zhu, Joseph E. Gonzalez, and Ion Stoica. 2024. From crowdsourced data to high-quality benchmarks: Arena-hard and benchbuilder pipeline. Preprint, arXiv:2406.11939.

Juhao Liang, Zhenyang Cai, Jianqing Zhu, Huang Huang, Kewei Zong, Bang An, Mosen Alharthi, Juncai He, Lian Zhang, Haizhou Li, Benyou Wang, and Jinchao Xu. 2024. Alignment at pre-training! towards native alignment for arabic LLMs. In The Thirty-eighth Annual Conference on Neural Information Processing Systems.

Yaobo Liang, Nan Duan, Yeyun Gong, Ning Wu, Fenfei Guo, Weizhen Qi, Ming Gong, Linjun Shou, Daxin Jiang, Guihong Cao, Xiaodong Fan, Ruofei Zhang, Rahul Agrawal, Edward Cui, Sining Wei, Taroon Bharti, Ying Qiao, Jiun-Hung Chen, Winnie Wu, Shuguang Liu, Fan Yang, Daniel Campos, Rangan Majumder, and Ming Zhou. 2020. XGLUE: A new benchmark dataset for cross-lingual pre-training, understanding and generation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6008–6018, Online. Association for Computational Linguistics.

Yifei Ming, Senthil Purushwalkam, Shrey Pandit, Zixuan Ke, Xuan-Phi Nguyen, Caiming Xiong, and Shafiq Joty. 2024. Faitheval: Can your language model stay faithful to context, even if "the moon is made of marshmallows". Preprint, arXiv:2410.03727.

Mistral. 2024. Ministral 8b instruct model card. Hugging Face.

Hussein Mozannar, Karl El Hajal, Elie Maamary, and Hazem Hajj. 2019. Neural arabic question answering. Preprint, arXiv:1906.05394.

Ayomide Odumakinde, Daniel D'souza, Pat Verga, Beyza Ermis, and Sara Hooker. 2024. Multilingual arbitrage: Optimizing data pools to accelerate multilingual progress. Preprint, arXiv:2408.14960.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. Preprint, arXiv:2203.02155.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2024. Direct preference optimization: Your language model is secretly a reward model. Preprint, arXiv:2305.18290.

David Rein, Betty Li Hou, Asa Cooper Stickland, Jackson Petty, Richard Yuanzhe Pang, Julien Dirani, Julian Michael, and Samuel R. Bowman. 2023. Gpqa: A graduate-level google-proof q&a benchmark. Preprint, arXiv:2311.12022.

Nathaniel R. Robinson, Shahd Abdelmoneim, Kelly Marchisio, and Sebastian Ruder. 2025. Al-qasida: Analyzing llm quality and accuracy systematically in dialectal arabic. Preprint, arXiv:2412.04193.

Neha Sengupta, Sunil Kumar Sahu, Bokang Jia, Satheesh Katipomu, Haonan Li, Fajri Koto, William Marshall, Gurpreet Gosal, Cynthia Liu, Zhiming Chen, Osama Mohammed Afzal, Samta Kamboj, Onkar Pandit, Rahul Pal, Lalit Pradhan, Zain Muhammad Mujahid, Massa Baali, Xudong Han, Sondos Mahmoud Bsharat, Alham Fikri Aji, Zhiqiang Shen, Zhengzhong Liu, Natalia Vassilieva, Joel Hestness, Andy Hock, Andrew Feldman, Jonathan Lee, Andrew Jackson, Hector Xuguang Ren, Preslav Nakov, Timothy Baldwin, and Eric Xing. 2023. Jais and jais-chat: Arabic-centric foundation and instruction-tuned open generative large language models. Preprint, arXiv:2308.16149.

Zien Sheikh Ali, Watheq Mansour, Tamer Elsayed, and Abdulaziz Al-Ali. 2021. AraFacts: The first large Arabic dataset of naturally occurring claims. In Proceedings of the Sixth Arabic Natural Language Processing Workshop, pages 231–236, Kyiv, Ukraine (Virtual). Association for Computational Linguistics.

Zayne Sprague, Xi Ye, Kaj Bostrom, Swarat Chaudhuri, and Greg Durrett. 2024. Musr: Testing the limits of chain-of-thought with multistep soft reasoning. Preprint, arXiv:2310.16049.

Mirac Suzgun, Nathan Scales, Nathanael Schärli, Sebastian Gehrmann, Yi Tay, Hyung Won Chung, Aakanksha Chowdhery, Quoc V. Le, Ed H. Chi, Denny Zhou, and Jason Wei. 2022. Challenging big-bench tasks and whether chain-of-thought can solve them. Preprint, arXiv:2210.09261.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction fine-tuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Joachim Utans. 1996. Weight averaging for neural networks and local resampling schemes. In Proc. AAAI-96 Workshop on Integrating Multiple Learned Models. AAAI Press, pages 133–138. Citeseer.

Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, Tianle Li, Max Ku, Kai Wang, Alex Zhuang, Rongqi Fan, Xiang Yue, and Wenhu Chen. 2024. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. Preprint, arXiv:2406.01574.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners. Preprint, arXiv:2109.01652.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, Huan Lin, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Yang, Jiaxi Yang, Jingren Zhou, Junyang Lin, Kai Dang, Keming Lu, Keqin Bao, Kexin Yang, Le Yu, Mei Li, Mingfeng Xue, Pei Zhang, Qin Zhu, Rui Men, Runji Lin, Tianhao Li, Tianyi Tang, Tingyu Xia, Xingzhang Ren, Xuancheng Ren, Yang Fan, Yang Su, Yichang Zhang, Yu Wan, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, and Zihan Qiu. 2025. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Enneng Yang, Li Shen, Guibing Guo, Xingwei Wang, Xiaochun Cao, Jie Zhang, and Dacheng Tao. 2024. Model merging in llms, mllms, and beyond: Methods, theories, applications and opportunities. Preprint, arXiv:2408.07666.

Weizhe Yuan, Richard Yuanzhe Pang, Kyunghyun Cho, Xian Li, Sainbayar Sukhbaatar, Jing Xu, and Jason Weston. 2024. Self-rewarding language models. Preprint, arXiv:2401.10020.

Wayne Xin Zhao, Kun Zhou, Junyi Li, Tianyi Tang, Xiaolei Wang, Yupeng Hou, Yingqian Min, Beichen Zhang, Junjie Zhang, Zican Dong, Yifan Du, Chen Yang, Yushuo Chen, Zhipeng Chen, Jinhao Jiang, Ruiyang Ren, Yifan Li, Xinyu Tang, Zikang Liu, Peiyu Liu, Jian-Yun Nie, and Ji-Rong Wen. 2024. A survey of large language models. Preprint, arXiv:2303.18223.

Jeffrey Zhou, Tianjian Lu, Swaroop Mishra, Siddhartha Brahma, Sujoy Basu, Yi Luan, Denny Zhou, and Le Hou. 2023. Instruction-following evaluation for large language models. Preprint, arXiv:2311.07911.

Jianqing Zhu, Huang Huang, Zhihang Lin, Juhao Liang, Zhengyang Tang, Khalid Almubarak, Abdulmohsen Alharthik, Bang An, Juncai He, Xiangbo Wu, Fei Yu, Junying Chen, Zhuoheng Ma, Yuhao Du, He Zhang, Emad A. Alghamdi, Lian Zhang, Ruoyu Sun, Haizhou Li, Benyou Wang, and Jinchao Xu. 2024. Second language (arabic) acquisition of llms via progressive vocabulary expansion. Preprint, arXiv:2412.12310.

Elinor Zucchet. 2024. African languages: The top 70 most spoken languages in Africa — berlitz.com. https://www.berlitz.com/blog/what-are-most-spoken-languages-africa. [Accessed 27-04-2025].
