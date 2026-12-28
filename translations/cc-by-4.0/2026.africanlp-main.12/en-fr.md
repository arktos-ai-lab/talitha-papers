> Machine translation (fr) of "Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation" by Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov, https://aclanthology.org/2026.africanlp-main.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

| English | Français |
|---|---|
| **Synthetic Data Generation Pipeline for Low-Resource Swahili Sentiment Analysis: Multi-LLM Judging with Human Validation** | **Pipeline de Génération de Données Synthétiques pour l'Analyse de Sentiment en Swahili à Faibles Ressources : Jugement Multi-LLM avec Validation Humaine** |
| Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov | Samuel Gyamfi, Alfred Malengo Kondoro, Yankı Öztürk, Richard Hans Schreiber, Vadim Borisov |
| **Affiliations**<br>Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1<br>Richard H. Schreiber1, Vadim Borisov1<br>1tabularis.ai<br>2Hanyang University<br> | **Affiliations**<br>Samuel Gyamfi1, Alfred Malengo Kondoro1,2, Yankı Öztürk1<br>Richard H. Schreiber1, Vadim Borisov1<br>1tabularis.ai<br>2Hanyang University<br> |
| **Abstract** | **Résumé** |
| Despite serving over 100 million speakers as a vital African lingua franca, Swahili remains critically under-resourced for Natural Language Processing, hindering technological progress across East Africa. We present a scalable solution: a controllable synthetic data generation pipeline that produces culturally grounded Swahili text for sentiment analysis, validated through automated LLM judges. To ensure reliability, we conduct targeted human evaluation with a native Swahili speaker on a stratified sample, achieving 80.95% agreement between generated sentiment labels and human ground truth, with strong agreement on judge quality assessments. This demonstrates that LLM-based generation and quality assessment can transfer effectively to low-resource languages. We release a dataset and provide a reproducible pipeline in tandem, providing ample knowledge and working material for NLP researchers in low-resource contexts. Our dataset and the full reproducible generation pipeline are publicly available in the Swahili Sentiment Dataset repository and the GitHub repository. | Malgré qu'il serve plus de 100 millions de locuteurs en tant que lingua franca africaine vitale, le swahili reste gravement sous-doté pour le traitement automatique des langues, ce qui entrave le progrès technologique en Afrique de l'Est. Nous présentons une solution évolutive : un pipeline de génération de données synthétiques contrôlable qui produit du texte swahili ancré culturellement pour l'analyse des sentiments, validé par des juges automatisés LLM. Pour garantir la fiabilité, nous réalisons une évaluation humaine ciblée avec un locuteur natif du swahili sur un échantillon stratifié, obtenant un accord de 80,95 % entre les étiquettes de sentiment générées et la vérité terrain humaine, avec un accord fort sur les évaluations de qualité du juge. Cela démontre que la génération et l'évaluation de la qualité basées sur la LLM peuvent être efficacement transférées vers des langues à faibles ressources. Nous publions un jeu de données et fournissons un pipeline reproductible en parallèle, offrant une connaissance et une matière de travail abondantes pour les chercheurs en TAL dans des contextes sous-équipés. Notre ensemble de données et le pipeline de génération reproductible complet sont accessibles au public dans le référentiel Swahili Sentiment Dataset et le référentiel GitHub. |
| **1 Introduction** | **1 Introduction** |
| Advances in Natural Language Processing (NLP) have not been distributed evenly across the world's languages, leaving many "low-resource" languages without sufficient data for modern model development (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Swahili (Kiswahili), a major lingua franca of East and Central Africa and an official African Union language, remains one of these under-served languages despite its more than 100 million speakers (Orife et al., 2020; Ndimbo et al., 2025). Data scarcity limits the development of high-quality NLP tools for Swahili and risks widening the digital divide. The language's agglutinative morphology and complex noun-class system further amplify the challenge, since such linguistic structures are often underrepresented in corpora dominated by English and other high-resource languages (Gutman and Avanzati, 2013; Arnett and Bergen, 2024). | Les progrès du traitement du langage naturel n’ont pas été répartis uniformément dans les langues du monde, laissant de nombreuses langues «à faibles ressources» sans données suffisantes pour le développement de modèles modernes (Joshi et al., 2020; Nekoto et al., 2020; Hedderich et al., 2021). Le swahili (kiswahili), une langue majeure de communication en Afrique de l'Est et centrale et une langue officielle de l'Union africaine, reste l'une de ces langues sous-desservies malgré ses plus de 100 millions de locuteurs (Orife et al., 2020; Ndimbo et al., 2025). La rareté des données limite le développement d'outils de TALN de haute qualité pour le swahili et risque d'élargir le fossé numérique. La morphologie agglutinante de la langue et le système complexe de classes nominales amplifient encore le défi, car de telles structures linguistiques sont souvent sous-représentées dans les corpus dominés par l'anglais et d'autres langues à ressources élevées (Gutman et Avanzati, 2013; Arnett et Bergen, 2024). |
| Synthetic data (sometimes artificial data (Borisov and Schreiber, 2024)) generation using foundation models, particularly Large Language Models (LLMs) (Bommasani et al., 2022), offers a scalable alternative to manual annotation (Liu et al., 2024; Nadas et al., 2025). However, producing high-quality, diverse, and culturally grounded synthetic text for low-resource languages requires careful control to ensure linguistic fidelity (Kirk et al., 2024; Li et al., 2023). | La génération de données synthétiques (parfois données artificielles (Borisov and Schreiber, 2024)) à l'aide de modèles de fondation, en particulier les grands modèles de langage (LLMs) (Bommasani et al., 2022), offre une alternative évolutive à l'annotation manuelle (Liu et al., 2024; Nadas et al., 2025). Cependant, produire un texte synthétique de haute qualité, diversifié et culturellement ancré pour les langues peu dotées exige un contrôle minutieux afin de garantir la fidélité linguistique (Kirk et al., 2024 ; Li et al., 2023). |
| This work introduces a controllable synthetic data pipeline for Swahili that prompts LLMs to generate culturally grounded text, employs LLM-as-a-judge (Zheng et al., 2023) for multi-dimensional quality scoring, and filters aggressively to retain only high-quality samples. We validate this approach through rigorous human evaluation, achieving 80.95% agreement between generated sentiment labels and native speaker ground truth. On the AfriSenti benchmark (Muhammad et al., 2023), models fine-tuned with our synthetic data show consistent macro-F1 gains over zero-shot baselines, demonstrating that judged synthetic supervision can reliably transfer sentiment capability to a low-resource setting. | Ce travail introduit un pipeline de données synthétiques contrôlable pour le swahili qui invite les LLMs à générer du texte ancré culturellement, utilise LLM-as-a-judge (Zheng et al., 2023) pour une évaluation de la qualité multidimensionnelle, et filtre de manière agressive pour ne conserver que les échantillons de haute qualité. Nous validons cette approche grâce à une évaluation humaine rigoureuse, atteignant un accord de 80,95% entre les étiquettes de sentiment générées et la vérité fondamentale du locuteur natif. Sur le benchmark AfriSenti (Muhammad et al., 2023), les modèles affinés avec nos données synthétiques montrent des gains macro-F1 cohérents par rapport aux lignes de base zéro-shot, démontrant que la supervision synthétique jugée peut transférer de manière fiable la capacité de sentiment dans un contexte à faibles ressources. |
| Our main contributions are as follows: | Nos principales contributions sont les suivantes : |
| 1. A controllable generation pipeline for Swahili that incorporates sentiment, domain, aspect, tone, and cultural relevance constraints. | 1. Un pipeline de génération contrôlable pour le swahili qui intègre les contraintes de sentiment, de domaine, d'aspect, de ton et de pertinence culturelle. |
| 2. An automated LLM-based judging mechanism validated against human ground truth. | 2. Un mécanisme de jugement automatisé basé sur un LLM, validé par rapport à une vérité terrain humaine. |
| 3. Empirical evidence that judged synthetic data improves Swahili sentiment classification performance on AfriSenti. | 3. Preuves empiriques selon lesquelles les données synthétiques jugées améliorent les performances de classification de sentiment en swahili sur AfriSenti. |
| **2 Related Work** | **2 Travaux connexes** |
| Prior work on low-resource languages addresses data scarcity through transfer learning, cross-lingual and semi-supervised methods, and distantly supervised labeling, often trading scalability for noise (Hedderich et al., 2021). Recent work increasingly favors data augmentation, including back-translation and LLM-based synthetic data generation, as scalable alternatives to manual annotation. | Les travaux antérieurs sur les langues peu dotées traitent la rareté des données par l'apprentissage par transfert, les méthodes interlingues et semi-supervisées, ainsi que l'étiquetage supervisé à distance, sacrifiant souvent la scalabilité au profit du bruit (Hedderich et al., 2021). Les travaux récents favorisent de plus en plus l'augmentation des données, y compris la rétro-traduction et la génération de données synthétiques basées sur LLM, en tant qu'alternatives évolutives à l'annotation manuelle. |
| Traditional Data Augmentation. Early approaches relied on rule-based transformations such as synonym replacement and token-level perturbations (Feng et al., 2021), which are easy to implement but offer limited diversity and can introduce grammatical errors (Wei and Zou, 2019). Related work has also explored simpler augmentation techniques, such as contextual augmentation for low-resource English-Swahili MT, yielding moderate gains (Gitau and Marivate, 2023). | Augmentation de données traditionnelle. Les premières approches s'appuyaient sur des transformations basées sur des règles telles que le remplacement par des synonymes et les perturbations au niveau des tokens (Feng et al., 2021), qui sont faciles à mettre en œuvre mais offrent une diversité limitée et peuvent introduire des erreurs grammaticales (Wei et Zou, 2019). Des travaux connexes ont également exploré des techniques d'augmentation plus simples, telles que l'augmentation contextuelle pour la traduction automatique (MT) de l'anglais-Swahili à ressources limitées, donnant des gains modérés (Gitau et Marivate, 2023). |
| Sentiment Analysis in Low-Resource Settings. Sentiment analysis is a widely studied NLP task for modeling opinions expressed in text (Medhat et al., 2014; Wankhade et al., 2022), but approaches developed for resource rich languages often transfer poorly to LRLs (Joshi et al., 2020). | Analyse du sentiment dans les environnements à faibles ressources. L'analyse des sentiments est une tâche de TAL largement étudiée pour modéliser les opinions exprimées dans un texte (Medhat et al., 2014; Wankhade et al., 2022), mais les approches développées pour les langues riches en ressources se transfèrent souvent mal aux LRL (Joshi et al., 2020). |
| For Swahili, the scarcity of large, high-quality labeled corpora comparable to English benchmarks, such as IMDb or Yelp, remains a primary bottleneck (Tunga and David, 2025). This challenge is compounded by the language's agglutinative morphology, which embeds sentiment-bearing morphemes within complex verb forms and complicates standard tokenization and feature extraction (Arnett and Bergen, 2024; Mathayo and Kondoro, 2025), as well as by cultural nuances expressed through idioms, proverbs, and context-dependent phrasing that multilingual models trained on Western-centric data often fail to capture (Muhammad et al., 2023). In response, recent efforts have introduced dedicated benchmarks such as AfriSenti (Muhammad et al., 2023) and explored synthetic data generation to alleviate labeled data scarcity (Sundarreson and Kumarapathirage, 2024), a direction this work further advances. | Pour le Swahili, la rareté de grands corpus labellisés de haute qualité comparables à des référentiels anglais, tels que IMDb ou Yelp, reste un goulot d’étranglement primaire (Tunga et David, 2025). Ce défi est aggravé par la morphologie agglutinante de la langue, qui intègre des morphèmes porteurs de sentiments dans des formes verbales complexes et complique la tokenisation standard et l'extraction de caractéristiques (Arnett et Bergen, 2024; Mathayo et Kondoro, 2025), ainsi que par des nuances culturelles exprimées par des expressions idiomatiques, des proverbes et des phrases dépendantes du contexte que les modèles multilingues entraînés sur des données centrées sur l'Occident échouent souvent à capturer (Muhammad et al., 2023). En réponse, des efforts récents ont introduit des benchmarks dédiés tels qu'AfriSenti (Muhammad et al., 2023) et exploré la génération de données synthétiques pour atténuer la pénurie de données étiquetées (Sundarreson et Kumarapathirage, 2024), une direction que ce travail approfondit. |
| Generative AI Models for Synthetic Data. Earlier generative approaches such as GANs and VAEs were explored for text generation (Goodfellow et al., 2014; Kingma and Welling, 2022), but they offered limited controllability for task-specific data synthesis (Liu et al., 2024). | Modèles d'IA générative pour données synthétiques. Des approches génératives antérieures telles que les GAN et les VAE ont été explorées pour la génération de texte (Goodfellow et al., 2014; Kingma et Welling, 2022), mais elles offraient une contrôlabilité limitée pour la synthèse de données spécifiques à la tâche (Liu et al., 2024). |
| The emergence of large language models has substantially advanced synthetic data generation (Nadas et al., 2025; Davidson et al., 2025; Sundarreson and Kumarapathirage, 2024), enabling fluent and contextually grounded text generation through prompting (Brown et al., 2020). Prior work leverages LLMs for synthetic data creation across tasks such as text classification, instruction following, question answering, and information extraction (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), using techniques including zero- and few-shot prompting, self-instruction pipelines (Wang et al., 2023), and retrieval-augmented generation (Lewis et al., 2020). Recent studies further show that fine-tuned teacher LLMs can generate large synthetic corpora for training smaller student models, a paradigm that is particularly effective in low-resource settings (Kaddour and Liu, 2024). | L'émergence des grands modèles de langage a considérablement fait progresser la génération de données synthétiques (Nadas et al., 2025; Davidson et al., 2025; Sundarreson et Kumarapathirage, 2024), permettant une génération automatique de texte fluide et ancrée dans le contexte par amorçage (Brown et al., 2020). Des travaux antérieurs exploitent les LLM pour la création de données synthétiques dans des tâches telles que la classification de textes, le suivi d'instructions, les systèmes de questions-réponses et l'extraction d'information (Li et al., 2023; Tan et al., 2024; IR-LLM Community, 2023), en utilisant des techniques incluant l'invite zéro et few-shot, les pipelines d'auto-instruction (Wang et al., 2023) et la génération à enrichissement contextuel (Lewis et al., 2020). Des études récentes montrent en outre que les LLMs enseignants affinés peuvent générer de grands corpus synthétiques pour l'entraînement de modèles étudiants plus petits, un paradigme qui est particulièrement efficace dans les contextes à ressources limitées (Kaddour et Liu, 2024). |
| Synthetic Data for Low-Resource Languages. Although high-quality human-annotated datasets exist for some low-resource languages, including Swahili (Tunga and David, 2025; Zawuya et al., 2025), they are often limited in scale, making synthetic data generation a central strategy for resource expansion (Doshi and Bhattacharyya, 2024). Back-translation remains a foundational approach in low-resource neural machine translation (Li et al., 2020; Bojar et al., 2016), while more recent work explores LLMs for synthetic data generation. However, LLM performance frequently declines in LRL settings due to pre-training data imbalance (Wang et al., 2024; Qin et al., 2025), motivating adaptation strategies such as multilingual fine-tuning (Moskvoretskii et al., 2024), cross-lingual transfer (Latouche et al., 2024), and specialized prompting (Deshpande et al., 2024). Related studies also investigate machine translation-based synthetic data (translationese) for language-model pre-training in Indic languages (Doshi et al., 2024). For Swahili specifically, retrieval-augmented generation has been applied to conversational AI, demonstrating the potential of combining LLMs with external knowledge sources in this low-resource context (Ndimbo et al., 2025). | Données synthétiques pour les langues sous-dotées. Bien que des jeux de données annotés par des humains de haute qualité existent pour certaines langues sous-dotées, y compris le swahili (Tunga et David, 2025 ; Zawuya et al., 2025), ils sont souvent limités en échelle, ce qui fait de la génération de données synthétiques une stratégie centrale pour l'expansion des ressources (Doshi et Bhattacharyya, 2024). La rétrotraduction demeure une approche fondamentale dans la traduction automatique neuronale à faibles ressources (Li et al., 2020; Bojar et al., 2016), tandis que des travaux plus récents explorent les LLM pour la génération de données synthétiques. Cependant, les performances des LLM diminuent fréquemment dans les contextes de langues à faibles ressources en raison du déséquilibre des données de pré-entraînement (Wang et al., 2024; Qin et al., 2025), motivant des stratégies d'adaptation telles que l'ajustement fin multilingue (Moskvoretskii et al., 2024), le transfert interlingue (Latouche et al., 2024) et l'incitation spécialisée (Deshpande et al., 2024). Des études connexes examinent également les données synthétiques basées sur la traduction automatique (traductionnisme) pour le pré-entraînement des modèles de langage dans les langues indic (Doshi et al., 2024). Pour le swahili spécifiquement, la génération augmentée par récupération a été appliquée à l'IA conversationnelle, démontrant le potentiel de la combinaison des LLMs avec des sources de connaissances externes dans ce contexte sous-doté (Ndimbo et al., 2025). |
| Handling Morphological Complexity. Morphologically rich, agglutinative languages such as Swahili pose well-known challenges for NLP due to dense sequences of inflectional and derivational morphemes. Standard subword tokenization methods, like byte-pair encoding (BPE), frequently misalign with morpheme boundaries of such languages, introducing sparsity and obscuring grammatical structure (Arnett and Bergen, 2024). Prior work demonstrates that morphology-aware approaches to subword segmentation, such as deploying the Prefix-Root-Postfix-Encoding (PRPE) algorithm for machine translation (Chen and Fazio, 2021), can substantially benefit low-resource settings. | Manipulation de la complexité morphologique. Les langues morphologiquement riches et agglutinantes, comme le swahili, posent des défis bien connus pour le TALN en raison de séquences denses de morphèmes d'inflexion et de dérivation. Les méthodes standard de tokenisation sous-mot, comme l'encodage par paires d'octets (BPE), s'alignent fréquemment de manière incorrecte avec les limites des morphèmes de ces langues, introduisant de la rareté et obscurcissant la structure grammaticale (Arnett et Bergen, 2024). Des travaux antérieurs démontrent que les approches de segmentation des sous-mots tenant compte de la morphologie, telles que le déploiement de l'algorithme Prefix-Root-Postfix-Encoding (PRPE) pour la traduction automatique (Chen et Fazio, 2021), peuvent bénéficier considérablement aux contextes peu dotés. |
| Linguistic and computational studies of Swahili highlight a highly structured, multi-slot verbal morphology that contributes to segmentation errors in neural models (Wahome et al., 2023; Mathayo and Kondoro, 2025), motivating rule-based approaches such as SwaRegex, a finite-state lexical transducer that achieves high-accuracy in verb segmentation (Muthee et al., 2022). Recent work further shows that Swahili morphology is highly productive in digital contexts, with novel derivations and reduplication patterns emerging under code-mixing and social media use (Makulilo, 2025; Gabriel et al., 2018). Although our approach does not perform explicit morphological segmentation, these findings motivate the evaluation of the morphological plausibility of generated Swahili text. | Les études linguistiques et computationnelles du swahili mettent en évidence une morphologie verbale très structurée, à positions multiples, qui contribue aux erreurs de segmentation dans les modèles neuronaux (Wahome et al., 2023; Mathayo et Kondoro, 2025), motivant des approches à base de règles telles que SwaRegex, un transducteur lexical à états finis qui atteint une exactitude élevée dans la segmentation des verbes (Muthee et al., 2022). Des travaux récents montrent en outre que la morphologie swahili est très productive dans des contextes numériques, avec de nouvelles dérivations et des schémas de réduplication émergeant sous l'effet du mélange de codes et de l'utilisation des médias sociaux (Makulilo, 2025; Gabriel et al., 2018). Bien que notre approche n'effectue pas de segmentation morphologique explicite, ces résultats motivent l'évaluation de la plausibilité morphologique du texte swahili généré. |
| Quality Control and Evaluation. A critical aspect of synthetic data generation is assessing its quality and utility. Automated metrics like BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), and METEOR (Banerjee and Lavie, 2005) are widely used but often show limited correlation with human judgment (Schmidtová et al., 2024; Pillutla et al., 2021). Evaluating downstream task performance remains the gold standard (Guo et al., 2024). Recent work explores using LLMs themselves as evaluators or "judges" (Zheng et al., 2023), similar to the approach adopted in our pipeline. Ensuring diversity and avoiding distribution shift are also key concerns (Nadas et al., 2025). The subjectivity of tasks can also impact the effectiveness of synthetic data (Li et al., 2023). | Contrôle de la qualité et évaluation. Un aspect critique de la génération de données synthétiques est l'évaluation de leur qualité et de leur utilité. Les métriques automatisées comme BLEU (Papineni et al., 2002), ROUGE (Lin, 2004), et METEOR (Banerjee et Lavie, 2005) sont largement utilisées mais montrent souvent une corrélation limitée avec le jugement humain (Schmidtová et al., 2024; Pillutla et al., 2021). L’évaluation du rendement des tâches en aval demeure la norme d’excellence (Guo et coll., 2024). Des travaux récents explorent l'utilisation des LLM eux-mêmes en tant qu'évaluateurs ou «juges» (Zheng et al., 2023), similaire à l'approche adoptée dans notre pipeline. Assurer la diversité et éviter le décalage de distribution sont également des préoccupations clés (Nadas et al., 2025). La subjectivité des tâches peut également impacter l'efficacité des données synthétiques (Li et al., 2023). |
| Our work builds upon these insights by employing a conditional LLM prompting strategy specifically designed for Swahili, incorporating culturally relevant prompts, and utilizing a multi-faceted LLM-based judging mechanism for quality control, and then evaluating the efficacy of this pipeline on sentiment classification tasks. We contribute a large-scale dataset generated using this pipeline and evaluate its quality based on automated judgments, providing insights into the effectiveness of and challenges facing this approach for Swahili. | Notre travail s'appuie sur ces observations en employant une stratégie de prompt conditionnel pour un LLM spécifiquement conçue pour le swahili, intégrant des prompts culturellement pertinents, et utilisant un mécanisme de jugement multi-facettes basé sur un LLM pour le contrôle de la qualité, puis évaluant l'efficacité de ce pipeline sur des tâches de classification de sentiment. Nous contribuons à un ensemble de données à grande échelle généré à l'aide de ce pipeline et évaluons sa qualité sur la base de jugements automatisés, fournissant des informations sur l'efficacité et les défis de cette approche pour le swahili. |
| **3 Synthetic Data Generation Pipeline** | **3 Pipeline de génération de données synthétiques** |
| In this section, we present our synthetic data generation pipeline, which consists of five steps. | Dans cette section, nous présentons notre pipeline de génération de données synthétiques, qui se compose de cinq étapes. |
| **3.1 Step 1: Criteria Definition** | **3.1 Étape 1 : Définition des critères** |
| To ensure diversity without relying on seed samples, we define a comprehensive set of controllable generation parameters spanning sentiment, structure, quality, and semantic context. Sentiment is modeled on a 5-point scale with intermediate values (e.g., 1.5, 4.5) to capture nuance, with a higher sampling weight assigned to neutral to reflect natural distributions. Target Length ranges from micro (10-25 words) to extensive (250-300 words), acknowledging that LLMs do not always adhere strictly to word-count constraints. To mimic real-world noise, we introduce a Desired Quality parameter ranging from abysmal to exceptional, explicitly prompting for imperfections such as typos. Semantic variation is controlled through curated sets of Domains, Aspects, and Tones: domains cover over 160 categories relevant to East African digital experiences (e.g., mobile money, politics, hospitality, technology), aspects span over 180 evaluation dimensions (e.g., quality, customer service, cultural relevance), and tones include more than 50 nuanced emotional states such as sarcastic or disappointed but hopeful. This fine-grained control enables the generation of highly structured and diverse synthetic data for robust downstream fine-tuning; the full list of criteria is provided in Appendix E. | Pour garantir la diversité sans dépendre d'exemples d'amorçage, nous définissons un ensemble complet de paramètres de génération contrôlables couvrant le sentiment, la structure, la qualité et le contexte sémantique. Le sentiment est modélisé sur une échelle de 5 points avec des valeurs intermédiaires (par exemple, 1,5, 4,5) pour capturer les nuances, avec un poids d'échantillonnage plus élevé attribué au neutre pour refléter les distributions naturelles. La longueur cible varie de micro (10-25 mots) à extensive (250-300 mots), en reconnaissant que les LLMs n'adhèrent pas toujours strictement aux contraintes de nombre de mots. Pour imiter le bruit du monde réel, nous introduisons un paramètre de Qualité Souhaitée allant de déplorable à exceptionnel, en demandant explicitement des imperfections telles que des fautes de frappe. La variation sémantique est contrôlée par des ensembles curatés de Domaines, Aspects et Tons : les domaines couvrent plus de 160 catégories pertinentes pour les expériences numériques d'Afrique de l'Est (par exemple, mobile money, politique, hospitalité, technologie), les aspects s'étendent sur plus de 180 dimensions d'évaluation (par exemple, qualité, service client, pertinence culturelle), et les tons incluent plus de 50 états émotionnels nuancés tels que sarcastique ou déçu mais plein d'espoir. Ce contrôle à grain fin permet la production de données synthétiques très structurées et diversifiées pour un réglage fin robuste en aval; la liste complète des critères est fournie à l'annexe E. |
| **3.2 Step 2: Prompt Construction** | **3.2 Étape 2 : Construction du prompt** |
| Our pipeline utilized two distinct prompt templates: one for generating samples and another for evaluating these samples. These were provided to the generator models and the judge models, respectively, and were dynamically filled with randomized criteria during the generation process. We explicitly evaluated the use of a generator prompt written in the target language to promote closer stylistic adherence. Additional details regarding the prompt design and structure are provided in Appendix B. | Notre pipeline a utilisé deux modèles de requête distincts : l'un pour générer des échantillons et l'autre pour évaluer ces échantillons. Ceux-ci ont été fournis aux modèles générateurs et aux modèles juges, respectivement, et ont été remplis dynamiquement avec des critères randomisés pendant le processus de génération. Nous avons évalué explicitement l'utilisation d'une requête de générateur écrite dans la langue cible pour promouvoir une adhérence stylistique plus proche. Des détails supplémentaires concernant la conception et la structure des promptes sont fournis à l'annexe B. |
| **3.3 Step 3: Synthetic Text Generation** | **3.3 Étape 3: Génération de texte synthétique** |
| To increase linguistic and stylistic diversity in the generated data, we employ two distinct generator models: Llama 3 70B (AI@Meta, 2024) and Gemini Flash 2.0 (Google DeepMind). The models are used in an interleaved manner, allowing complementary generation behaviors to surface across domains, tones, and sentiment configurations. Both models were selected based on evidence of strong multilingual capabilities and the likelihood of exposure to substantial Swahili data during pre-training, as suggested by model scale, provider documentation, and reported multilingual performance. The pipeline itself is agnostic to the total number of generated samples and can be scaled to arbitrarily large datasets as computational resources permit. | Pour augmenter la diversité linguistique et stylistique des données générées, nous utilisons deux modèles générateurs distincts : Llama 3 70B (AI@Meta, 2024) et Gemini Flash 2.0 (Google DeepMind). Les modèles sont utilisés de manière entrelacée, permettant aux comportements de génération complémentaires de faire surface à travers les domaines, les tons et les configurations de sentiment. Les deux modèles ont été sélectionnés sur la base de preuves de fortes capacités multilingues et de la probabilité d'exposition à des données swahilies substantielles lors du pré-entraînement, comme le suggèrent l'échelle du modèle, la documentation du fournisseur et les performances multilingues rapportées. Le pipeline lui-même est agnostique par rapport au nombre total d'échantillons générés et peut être mis à l'échelle à des ensembles de données arbitrairement volumineux, dans la mesure où les ressources informatiques le permettent. |
| p04-01.png | p04-01.png |
| Figure 1: The proposed pipeline for robust synthetic data generation. | Figure 1 : Le pipeline proposé pour la génération robuste de données synthétiques. |
| **3.4 Step 4: Automated Judging with Multi-Model Ensemble** | **3.4 Étape 4 : Jugement automatisé avec un ensemble de modèles multiples** |
| After generating all 50,000 synthetic Swahili samples using our two generator models, we implemented a comprehensive automated evaluation strategy to assess sample quality and determine the most reliable judge for large-scale filtering. | Après avoir généré les 50 000 échantillons synthétiques de swahili à l'aide de nos deux modèles générateurs, nous avons mis en œuvre une stratégie d'évaluation automatisée complète pour évaluer la qualité des échantillons et déterminer le juge le plus fiable pour le filtrage à grande échelle. |
| Judge Model Selection. We evaluated three distinct LLM judges to score the generated samples: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025), and Grok 4.1 Fast (xAI, 2025). These models were selected based on their performance on public leaderboards, cost-effectiveness for large-scale evaluation, and recent state-of-the-art releases. Each judge evaluated samples across five dimensions: Language Correctness (0-5), Cultural Relevance (0-5), Sentiment Alignment (0-5), Instruction Following (0-5), and Overall Quality (0-10). | Sélection de modèle de juge. Nous avons évalué trois juges LLM distincts pour évaluer les échantillons générés: GPT-4o mini (OpenAI, 2024), Claude 4.5 Haiku (Anthropic, 2025) et Grok 4.1 Fast (xAI, 2025). Ces modèles ont été sélectionnés en fonction de leur performance dans les classements publics, de leur rapport coût-efficacité pour une évaluation à grande échelle et de leurs versions les plus récentes. Chaque juge a évalué les échantillons selon cinq dimensions : Correction linguistique (0-5), Pertinence culturelle (0-5), Alignement du sentiment (0-5), Respect des instructions (0-5) et Qualité globale (0-10). |
| Ensemble Evaluation. All three judges independently scored the complete set of 50,000 generated samples. We then conducted ensemble experiments, averaging scores across the three judges and comparing ensemble performance against individual judge performance. We observed strong Pearson correlations between judges, particularly between GPT-4o mini and the ensemble average. | Évaluation de l'ensemble. Les trois juges ont indépendamment noté l'ensemble complet de 50 000 échantillons générés. Nous avons ensuite mené des expériences d'ensemble, en faisant la moyenne des notes des trois juges et en comparant la performance de l'ensemble à celle des juges individuels. Nous avons observé de fortes corrélations de Pearson entre les juges, en particulier entre GPT-4o mini et la moyenne de l'ensemble. |
| Human Validation Study. To validate the reliability of our automated judges, we conducted targeted human evaluation on a stratified random subset of 126 samples. A native Swahili speaker with expertise in East African linguistics reviewed each sample, providing ground-truth sentiment labels and independent quality judgments across the same five evaluation dimensions used by the automated judges. Comparing human annotations against automated judge scores revealed strong agreement across all judges, with performance metrics detailed in Appendix C. | Étude de validation humaine. Pour valider la fiabilité de nos juges automatisés, nous avons effectué une évaluation humaine ciblée sur un sous-ensemble aléatoire stratifié de 126 échantillons. Un locuteur natif de swahili avec une expertise en linguistique de l'Afrique de l'Est a examiné chaque échantillon, fournissant des étiquettes de sentiment de référence et des jugements de qualité indépendants sur les cinq mêmes dimensions d'évaluation utilisées par les juges automatisés. La comparaison des annotations humaines avec les scores des juges automatisés a révélé un fort accord entre tous les juges, avec des métriques de performance détaillées dans l'annexe C. |
| Final Judge Selection. Based on these validation results, we selected GPT-4o mini (OpenAI, 2024) as the sole judge for our final filtering pipeline. This decision prioritizes cost-effectiveness and reproducibility: by demonstrating that a single, affordable model can serve as a reliable evaluator when properly validated, we provide a practical blueprint for researchers in low-resource settings who may lack budgets for expensive multi-model ensembles. GPT-4o mini's performance was nearly identical to the full ensemble while offering significantly lower inference costs, making it the optimal choice for scaling to our complete dataset. | Sélection finale des juges. Sur la base de ces résultats de validation, nous avons sélectionné GPT-4o mini (OpenAI, 2024) comme seul juge pour notre pipeline de filtrage final. Cette décision donne la priorité à la rentabilité et à la reproductibilité : en démontrant qu'un modèle unique et abordable peut servir d'évaluateur fiable lorsqu'il est correctement validé, nous fournissons un plan pratique aux chercheurs dans des contextes à faibles ressources qui peuvent ne pas avoir les budgets nécessaires pour des ensembles multimodèles coûteux. La performance de GPT-4o mini était presque identique à celle de l'ensemble complet tout en offrant des coûts d'inférence significativement plus bas, ce qui en fait le choix optimal pour une mise à l'échelle de notre ensemble de données complet. |
| **3.5 Step 5: Automated Filtering and Dataset Finalization** | **3.5 Étape 5 : Filtrage automatisé et finalisation des ensembles de données** |
| Using GPT-4o mini as the selected judge, we filtered the complete dataset of 50,000 generated samples based on their Overall Quality scores. We applied a threshold of Overall Quality ≥ 5 (out of 10), automatically removing any sample that fell below this standard. This threshold was chosen to balance dataset scale with quality assurance, retaining samples that met minimum acceptable standards while removing only egregiously poor outputs. | En utilisant GPT-4o mini comme juge sélectionné, nous avons filtré l'ensemble des données de 50 000 échantillons générés en fonction de leurs scores de qualité globale. Nous avons appliqué un seuil de Qualité Globale ≥ 5 (sur 10), supprimant automatiquement tout échantillon qui se situait en dessous de cette norme. Ce seuil a été choisi pour équilibrer l'échelle des ensembles de données avec l'assurance de la qualité, en conservant des échantillons qui répondaient aux normes minimales acceptables tout en supprimant seulement les extrants manifestement médiocres. |
| This filtering process retained 47,980 samples. As a final preprocessing step, we cleaned the retained samples by removing any formatting artifacts (such as brackets or placeholders used to guide generation), ensuring the text was production-ready for downstream training. | Ce processus de filtrage a conservé 47 980 échantillons. En tant qu'étape finale de prétraitement, nous avons nettoyé les échantillons retenus en supprimant tout artefact de formatage (tels que des crochets ou des espaces réservés utilisés pour guider la génération), en veillant à ce que le texte soit prêt pour l'entraînement en aval. |
| **4 Analysis of Synthetic Data** | **4 Analyse des données synthétiques** |
| **4.1 Intrinsic Quality and Generation Analysis** | **4.1 Qualité intrinsèque et analyse de génération** |
| From an initial set of 50,000 generated samples, 47,980 were retained after filtering for an Overall Quality score ≥ 5 (out of 10), as assigned by the GPT-4o mini judge. | Sur un ensemble initial de 50 000 échantillons générés, 47 980 ont été retenus après filtrage pour un score de Qualité Globale ≥ 5 (sur 10), tel qu'attribué par le juge GPT-4o mini. |
| p05-01.png | p05-01.png |
| Figure 2: Pearson correlation heatmap between the five judgment metrics: Language Correctness (LC), Cultural Relevance (CR), Sentiment Alignment (SA), Instruction Following (IF), Overall Quality (OQ). | Figure 2 : Carte thermique de la corrélation de Pearson entre les cinq paramètres de jugement : Exactitude linguistique (EL), Pertinence culturelle (PC), Alignement des sentiments (AS), Respect des instructions (RI), Qualité globale (QG). |
| Judge Score Distributions: The selected judge, GPT-4o mini, assigned scores across five dimensions. The distribution of these scores for the initial 50,000 samples is shown in Table 1. The heatmap in Figure 2 indicates positive correlations between all judgment metrics, with Overall Quality strongly correlating with Instruction Following (r=0.85) and moderately with Language Correctness (r=0.69) and Sentiment Alignment (r=0.68). | Distributions des scores des juges : le juge sélectionné, GPT-4o mini, a attribué des scores selon cinq dimensions. La répartition de ces scores pour les 50 000 échantillons initiaux est présentée dans le tableau 1. La carte thermique de la figure 2 indique des corrélations positives entre toutes les mesures de jugement, la qualité globale étant fortement corrélée avec le suivi des instructions (r = 0,85) et modérément avec l’exactitude linguistique (r = 0,69) et l’alignement des sentiments (r = 0,68). |
| Generator Comparison: Gemini Flash 2.0 generally outperformed Llama3-70B in judged quality, receiving higher average scores across all dimensions (Table 1). Notably, Gemini Flash 2.0 achieved an average Overall Quality of 7.81 compared to 6.55 for Llama3-70B. These differences are consistent across all evaluation dimensions. | Comparaison des générateurs : Gemini Flash 2.0 a généralement surpassé Llama3-70B en qualité jugée, obtenant des scores moyens plus élevés dans toutes les dimensions (tableau 1). Notamment, Gemini Flash 2.0 a atteint une qualité globale moyenne de 7,81 contre 6,55 pour Llama3-70B. Ces différences sont cohérentes dans toutes les dimensions d'évaluation. |
| **4.2 Human Verification and Morphological Analysis** | **4.2 Vérification humaine et analyse morphologique** |
| To validate the reliability of our automated generation and judging pipeline, we conducted targeted human evaluation on a stratified random subset of 126 generated samples (described in Section 3.4). A native Swahili speaker with expertise in East African linguistics reviewed each sample, providing ground-truth sentiment labels and independent quality judgments. | Pour valider la fiabilité de notre pipeline de génération et d'évaluation automatisée, nous avons mené une évaluation humaine ciblée sur un sous-ensemble aléatoire stratifié de 126 échantillons générés (décrit dans la section 3.4). Un locuteur natif swahili ayant une expertise en linguistique est-africaine a examiné chaque échantillon, fournissant des labels de sentiment de vérité fondamentale et des jugements de qualité indépendants. |
| Generator Sentiment Accuracy: As illustrated in Figure 3a, we observed 80.95% accuracy (Cohen's Kappa of 0.706) between the sentiment labels assigned by our generator LLMs (Llama 3 70B and Gemini Flash 2.0) and human ground-truth sentiment. The confusion matrix shows that the vast majority of samples were correctly tagged, with only 2 false negative instances and 3 false positive instances, confirming that our generators reliably produce sentiment-aligned text. | Exactitude du sentiment du générateur : Comme illustré dans la Figure 3a, nous avons observé une exactitude de 80,95 % (Cohen's Kappa de 0,706) entre les étiquettes de sentiment attribuées par nos générateurs LLMs (Llama 3 70B et Gemini Flash 2.0) et le sentiment de vérité terrain humaine. La matrice de confusion montre que la grande majorité des échantillons ont été correctement étiquetés, avec seulement 2 instances faussement négatives et 3 instances faussement positives, confirmant que nos générateurs produisent de manière fiable un texte aligné sur le sentiment. |
| p05-02.png | p05-02.png |
| p05-03.png | p05-03.png |
| Figure 3: Human validation results showing strong sentiment agreement and the impact of morphological complexity on error rates. (a) Confusion Matrix: Human vs. LLM sentiment tagging (b) Error Rate by Morphological Complexity | Figure 3 : Résultats de validation humaine montrant un fort accord sur le sentiment et l'impact de la complexité morphologique sur les taux d'erreur. (a) Matrice de confusion : étiquetage du sentiment humain vs. LLM (b) Taux d'erreur par complexité morphologique |
| Morphological Complexity Analysis: Swahili is an agglutinative language in which sentiment cues are often encoded within complex verbal morphology (e.g., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, "I will not love you"). To examine whether morphological complexity influences error patterns, each sample was assigned a Morphological Complexity Score (1-5) based on the number of realized suffix slots within verbs (subject agreement, tense/aspect, negation, object marking, verbal extensions). Scores were assigned through manual inspection by the native speaker following consistent slot-based criteria. | Analyse de la complexité morphologique : Le swahili est une langue agglutinante dans laquelle les indices de sentiment sont souvent encodés dans une morphologie verbale complexe (p. ex., si-ta-ku-pend-a; NEG-FUT-2SG-love-FV, « Je ne t'aimerai pas »). Afin d'examiner si la complexité morphologique influence les schémas d'erreur, un Score de Complexité Morphologique (1-5) a été attribué à chaque échantillon en fonction du nombre de positions de suffixes réalisées au sein des verbes (accord du sujet, temps/aspect, négation, marquage de l'objet, extensions verbales). Les scores ont été attribués par inspection manuelle par le locuteur natif suivant des critères cohérents basés sur les positions morphologiques. |
| p06-01.png | p06-01.png |
| Table 1: Average judged scores and their standard deviation by generator model (Pre-filtering, N=50,000). The Gemini model show superior performance on all criteria. | Tableau 1 : Scores moyens jugés et leur écart-type par modèle générateur (Pré-filtrage, N=50 000). Le modèle Gemini montre une performance supérieure sur tous les critères. |
| As shown in Figure 3b, the highest error rate (approximately 39%) occurred at moderate complexity levels (score 2), while samples with highly complex morphology (score 5) showed no sentiment errors in this subset. Qualitative analysis indicates that misclassifications arise less from morphological form itself and more from pragmatic factors such as hedging, politeness markers, and evaluative ambiguity. Highly inflected but structurally canonical verb forms align more closely with training data patterns, yielding more stable sentiment judgments. These results suggest that conversational-level morphology combined with pragmatic nuance poses greater challenges than morphologically dense but structurally regular constructions, while confirming the pipeline's robustness to Swahili's morphological richness. | Comme l'indique la figure 3b, le taux d'erreur le plus élevé (environ 39 %) s'est produit à des niveaux de complexité modérés (score 2), tandis que les échantillons ayant une morphologie très complexe (score 5) n'ont montré aucune erreur de sentiment dans ce sous-ensemble. L'analyse qualitative indique que les erreurs de classification proviennent moins de la forme morphologique elle-même et plus de facteurs pragmatiques tels que l'atténuation, les marqueurs de politesse et l'ambiguïté évaluative. Les formes verbales hautement fléchies mais structurellement canoniques s'alignent plus étroitement avec les schémas des données d'entraînement, produisant des jugements de sentiment plus stables. Ces résultats suggèrent que la morphologie de niveau conversationnel combinée à la nuance pragmatique pose de plus grands défis que les constructions morphologiquement denses mais structurellement régulières, tout en confirmant la robustesse du pipeline à la richesse morphologique du swahili. |
| **5 Experimental Validation of Synthetic Data Pipeline** | **5 Validation expérimentale du pipeline de données synthétiques** |
| In addition to evaluating three pre-trained multilingual sentiment models, we trained and evaluated a simple DistilBERT base model (Sanh et al., 2019) on our generated data. Their performance was assessed on the Swahili test set ('swa') of the AfriSenti benchmark (Muhammad et al., 2023), comparing their zero-shot performance against performance after fine-tuning solely on our generated data. The metric of choice was macro F1 as a way to better handle class imbalances, as well as providing a fair assessment of performance. fine-tuning used the following hyperparameters: learning rate of 5 × 10<sup>−5</sup>, 5 epochs, AdamW optimizer (Loshchilov and Hutter, 2019)) with the HuggingFace Transformers library (Wolf et al., 2020), the rest of the hyperparameters are default to the model or selected package. | En plus d'évaluer trois modèles de sentiment multilingues pré-entraînés, nous avons entraîné et évalué un modèle simple DistilBERT base (Sanh et al., 2019) sur nos données générées. Leur performance a été évaluée sur l'ensemble de test en swahili ('swa') du benchmark AfriSenti (Muhammad et al., 2023), comparant leur performance en zero-shot avec celle après un ajustement fin uniquement sur nos données générées. La métrique de choix était la macro F1 comme moyen de mieux gérer les déséquilibres de classe, ainsi que de fournir une évaluation équitable de la performance. L'ajustement fin a utilisé les hyperparamètres suivants : taux d'apprentissage de 5 × 10<sup>−5</sup>, 5 époques, optimiseur AdamW (Loshchilov et Hutter, 2019) avec la bibliothèque HuggingFace Transformers (Wolf et al., 2020), le reste des hyperparamètres étant ceux par défaut du modèle ou du paquet sélectionné. |
| p06-02.png | p06-02.png |
| Figure 4: Macro F1 scores on AfriSenti-Swahili: Zero-Shot vs. Fine-tuned on Synthetic Data. | Figure 4: Scores macro F1 sur AfriSenti-Swahili: Zero-Shot vs. affiné sur des données synthétiques. |
| **5.1 Results** | **5.1 Résultats** |
| Fine-tuning on our synthetic dataset substantially improved the performance of all three multilingual sentiment classification models, as well as the trained distilbert-base-uncased model on the AfriSenti-Swahili test set compared to their zero-shot capabilities (Figure 4, Table 2). All models benefited from fine-tuning with our synthetic data. Even smaller models like our Tabularis multilingual-sentiment-analysis model and the distilbert base model singularly trained for swahili sentiment analysis show competitive performance with much larger models. Models like the nlptown/bert-base-multilingual-uncased-sentiment trained on a massive corpus of data still benefited from training. | L'ajustement fin sur notre ensemble de données synthétiques a considérablement amélioré les performances des trois modèles de classification de sentiment multilingues, ainsi que le modèle distilbert-base-uncased entraîné sur l'ensemble de test AfriSenti-Swahili par rapport à leurs capacités zero-shot (Figure 4, Tableau 2). Tous les modèles ont bénéficié de l'ajustement fin avec nos données synthétiques. Même les modèles plus petits comme notre modèle Tabularis multilingual-sentiment-analysis et le modèle de base distilbert entraîné spécifiquement pour l'analyse de sentiment en swahili montrent des performances compétitives avec des modèles beaucoup plus grands. Des modèles comme nlptown/bert-base-multilingual-uncased-sentiment entraînés sur un corpus massif de données ont encore bénéficié de l'entraînement. |
| **6 Discussion and Future Work** | **6 Discussion et travaux futurs** |
| Our synthetic data generation pipeline demonstrates a viable strategy for augmenting data for Swahili. The notable improvement in sentiment analysis performance post-fine-tuning on this LLM-generated data underscores its value for adapting existing multilingual models. According to automated judgments, Gemini Flash 2.0 was a more effective generator than Llama3-70B for this task. | Notre pipeline de production de données synthétiques démontre une stratégie viable pour augmenter les données pour le Swahili. L'amélioration notable de la performance de l'analyse des sentiments après ajustement fin de ces données générées par LLM souligne sa valeur pour l'adaptation des modèles multilingues existants. Selon les jugements automatisés, Gemini Flash 2.0 était un générateur plus efficace que Llama3-70B pour cette tâche. |
| p07-01.png | p07-01.png |
| Table 2: Sentiment Model Performance (Macro F1) on AfriSenti-Swahili Test Set | Tableau 2 : Performance du modèle de sentiment (Macro F1) sur l'ensemble de test AfriSenti-Swahili |
| p07-02.png | p07-02.png |
| Figure 5: Confusion matrices for models fine-tuned with synthetic data, evaluated on the AfriSenti-Swahili test set. | Figure 5 : Matrices de confusion pour les modèles affinés avec des données synthétiques, évaluées sur l’ensemble de tests AfriSenti-Swahili. |
| A recurring failure mode in low-resource language data augmentation is the proliferation of "translationese," text that is grammatically correct but culturally hollow. By explicitly prompting for and judging Cultural Relevance, such as the use of methali (proverbs) and local entities, our pipeline moves beyond mere translation. The high agreement between the human evaluator and the LLM judge confirms that modern models, when prompted correctly, can distinguish between generic translation and culturally resonant text. The performance gains on AfriSenti, a benchmark known for difficult and colloquial samples, suggest that cultural grounding is a critical factor in transfer learning success for African languages. | Un mode de défaillance récurrent dans l'augmentation de données pour les langues peu dotées est la prolifération du « translationese », un texte grammaticalement correct mais culturellement vide. En incitant explicitement le modèle à produire et en évaluant la Pertinence Culturelle, comme l'utilisation de methali (proverbes) et d'entités locales, notre pipeline va au-delà de la simple traduction. Le haut niveau d'accord entre l'évaluateur humain et le juge LLM confirme que les modèles modernes, lorsqu'ils sont correctement sollicités, peuvent distinguer entre une traduction générique et un texte culturellement résonnant. Les gains de performance sur AfriSenti, un benchmark connu pour ses échantillons difficiles et familiers, suggèrent que l'ancrage culturel est un facteur critique dans la réussite de l'apprentissage par transfert pour les langues africaines. |
| Limitations include the inherent differences between synthetic and real-world data, contradictions in generated samples (sometimes asking for contradictory tones and sentiments as a result of randomized criteria insertion), and the intrinsic challenges of the AfriSenti benchmark. Additionally, while we validated our automated judge against a human baseline, we utilized the raw judgment scores for filtering. As noted by recent statistical frameworks for LLM evaluations (Lee et al., 2025), naive estimates from imperfect judges can introduce bias, potentially overestimating performance at low accuracy levels or underestimating it at high levels. Future iterations of this pipeline would benefit from applying bias-adjusted estimators and constructing confidence intervals that explicitly account for the judge's sensitivity and specificity. | Les limitations incluent les différences inhérentes entre les données synthétiques et les données du monde réel, les contradictions dans les échantillons générés (parfois en demandant des tons et des sentiments contradictoires en raison de l'insertion aléatoire de critères), et les défis intrinsèques du benchmark AfriSenti. De plus, bien que nous ayons validé notre juge automatisé par rapport à une référence humaine, nous avons utilisé les scores de jugement bruts pour le filtrage. Comme le soulignent les récents cadres statistiques pour les évaluations des LLM (Lee et al., 2025), les estimations naïves provenant de juges imparfaits peuvent introduire un biais, potentiellement surestimant les performances à des niveaux d'exactitude faibles ou les sous-estimant à des niveaux élevés. Les itérations futures de ce pipeline bénéficieraient de l'application d'estimateurs ajustés au biais et de la construction d'intervalles de confiance qui tiennent explicitement compte de la sensibilité et de la spécificité du juge. |
| The meaning of the term "low resource language" is not unanimously agreed upon among researchers of language technologies (Cieri et al., 2016). Differences in available information and the goals of such research inevitably lead to some obscurity in what can be understood from the term: low density, less commonly taught, under-resourced, less computerized, and less privileged are all among possible connotations (Singh, 2008). We interpret a low-resource language as one that is unable to directly benefit from state-of-the-art statistical methods directly due to its scarcity of structured data. | La signification du terme « langue peu dotée » ne fait pas l'unanimité parmi les chercheurs en technologies linguistiques (Cieri et al., 2016). Les différences dans les informations disponibles et les objectifs de telles recherches mènent inévitablement à une certaine obscurité dans ce qui peut être compris du terme : faible densité, moins couramment enseignée, sous-équipée, moins informatisée, et moins privilégiée sont toutes parmi les connotations possibles (Singh, 2008). Nous interprétons une langue peu dotée en ressources comme une langue qui est incapable de bénéficier directement des méthodes statistiques de pointe en raison de la rareté de ses données structurées. |
| Although an understudied language in NLP tasks, Swahili enjoys the privileges of official language status in several countries, a written literary tradition, and well documented dialects (Miachina, 1981). We recognize that the methods described in this paper presume state-of-the-art LLMs'ability to readily generate text in the target language and might not be reproducible for the vast majority of the world's languages. | Bien que peu étudiée dans les tâches de TALN, le swahili bénéficie des privilèges du statut de langue officielle dans plusieurs pays, d'une tradition littéraire écrite et de dialectes bien documentés (Miachina, 1981). Nous reconnaissons que les méthodes décrites dans cet article supposent la capacité des LLMs de pointe à générer facilement du texte dans la langue cible et pourraient ne pas être reproductibles pour la grande majorité des langues du monde. |
| Future work should prioritize expanded human evaluation of synthetic data, specifically addressing semantic cohesion. Our native speaker expert noted that instances with generated proverbs, while linguistically accurate, were incongruent with the context in which they appeared. This misalignment likely arises from the stochastic combination of disparate generation criteria (e.g., requesting a proverb within a technical error report). Further investigation is warranted to refine prompt constraints, ensuring that cultural markers are applied only where they are contextually appropriate. | Les travaux futurs devraient prioriser une évaluation humaine élargie des données synthétiques, en abordant spécifiquement la cohésion sémantique. Notre expert locuteur natif a noté que les instances avec des proverbes générés, bien que linguistiquement précis, étaient incongrues avec le contexte dans lequel ils apparaissaient. Ce désalignement découle probablement de la combinaison stochastique de critères de génération disparates (p. ex., demander un proverbe dans un rapport d'erreur technique). Une investigation plus approfondie est justifiée pour affiner les contraintes de l'invite, garantissant que les marqueurs culturels ne sont appliqués que là où ils sont contextuellement appropriés. |
| **7 Conclusion** | **7 Conclusion** |
| This work demonstrates that carefully controlled synthetic data generation, when paired with automated LLM-based quality assessment and targeted human verification, provides a viable and scalable pathway for advancing sentiment analysis in morphologically complex, low-resource languages such as Swahili. By integrating fine-grained generation constraints with multi-dimensional judging and aggressive filtering, our pipeline produces linguistically coherent and culturally grounded synthetic text that transfers effectively to downstream sentiment classification tasks. Empirical validation shows strong agreement between automated judges and native-speaker annotations, supporting the reliability of LLM-as-a-judge approaches beyond high-resource settings. Fine-tuning multilingual models on the resulting dataset yields consistent macro F1 improvements over zero-shot baselines on the AfriSenti-Swahili benchmark, confirming that high-quality synthetic supervision can meaningfully bridge labeled data gaps. Beyond Swahili, our findings suggest that combining controllable generation, automated evaluation, and selective human oversight offers a reproducible blueprint for building NLP resources in under-resourced languages where manual annotation is costly or in-feasible. | Ce travail démontre que la génération de données synthétiques soigneusement contrôlées, lorsqu'elle est associée à une évaluation automatique de la qualité basée sur les LLM et à une vérification humaine ciblée, offre une voie viable et évolutive pour faire progresser l'analyse des sentiments dans les langues morphologiquement complexes et peu dotées en ressources, telles que le swahili. En intégrant des contraintes de génération fines avec un jugement multidimensionnel et un filtrage agressif, notre pipeline produit un texte synthétique linguistiquement cohérent et culturellement ancré qui se transfère efficacement aux tâches de classification des sentiments en aval. La validation empirique montre un fort accord entre les juges automatisés et les annotations des locuteurs natifs, soutenant la fiabilité des approches LLM-as-a-judge au-delà des contextes très dotés en ressources. Le réglage fin des modèles multilingues sur l'ensemble de données résultant produit des améliorations macro F1 cohérentes par rapport aux lignes de base zéro-shot sur le benchmark AfriSenti-Swahili, confirmant qu'une supervision synthétique de haute qualité peut combler de manière significative les lacunes de données étiquetées. Au-delà du swahili, nos résultats suggèrent que la combinaison de la génération contrôlable, de l'évaluation automatisée et de la supervision humaine sélective offre un modèle reproductible pour la construction de ressources de TAL dans les langues sous-dotées où l'annotation manuelle est coûteuse ou irréalisable. |
| **Notes** | **Notes** |
| 1 tabularisai/multilingual-sentiment-analysis (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, and nlptown/bert-base-multilingual-uncased-sentiment | 1 tabularisai/analyse-de-sentiment-multilingue (tabularisai et al., 2025), lxyuan/distilbert-base-multilingual-cased-sentiments-student, et nlptown/bert-base-multilingual-uncased-sentiment |
| 2 distilbert/distilbert-base-cased | 2 distilbert/distilbert-base-cased |
| **References** | **Références** |
| AI@Meta. 2024. Llama 3 model card. | AI@Meta. 2024. Llama 3 model card. |
| Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15. | Anthropic. 2025. Claude haiku 4.5. https://www.anthropic.com/news/claude-haiku-4-5. Released: 2025-10-15. |
| Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages? | Catherine Arnett and Benjamin K. Bergen. 2024. Why do language models perform worse for morphologically complex languages? |
| Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics. | Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics. |
| Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics. | Ondřej Bojar, Rajen Chatterjee, Christian Federmann, Yvette Graham, Barry Haddow, Matthias Huck, Antonio Jimeno Yepes, Philipp Koehn, Varvara Logacheva, Christof Monz, Matteo Negri, Aurélie N. Névéol, Mariana Neves, Martin Popel, Matt Post, Raphael Rubino, Carolina Scarton, Lucia Specia, Marco Turchi, and 2 others. 2016. Findings of the 2016 conference on machine translation (WMT16). In Proceedings of the First Conference on Machine Translation, Volume 2: Shared Task Papers, pages 131-198, Berlin, Germany. Association for Computational Linguistics. |
| Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258. | Rishi Bommasani, Drew A. Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S. Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, Erik Brynjolfsson, Shyamal Buch, Dallas Card, Rodrigo Castellon, Niladri Chatterji, Annie Chen, Kathleen Creel, Jared Quincy Davis, Dora Demszky, and 95 others. 2022. On the opportunities and risks of foundation models. Preprint, arXiv:2108.07258. |
| Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371. | Vadim Borisov and Richard H Schreiber. 2024. Open artificial knowledge. arXiv preprint arXiv:2407.14371. |
| Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc. | Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D. Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877-1901. Curran Associates, Inc. |
| William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas. | William Chen and Brett Fazio. 2021. Morphologicallyguided segmentation for translation of agglutinative low-resource languages. In Proceedings of the 4th Workshop on Technologies for MT of Low Resource Languages (LoResMT2021), pages 20-31, Virtual. Association for Machine Translation in the Americas. |
| Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA). | Christopher Cieri, Mike Maxwell, Stephanie Strassel, and Jennifer Tracey. 2016. Selection criteria for low resource language programs. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4543-4549, Portorož, Slovenia. European Language Resources Association (ELRA). |
| Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025. | Tim Davidson, Benoit Seguin, Enrico Bacis, Cesar Magalhaes, and Hamza Harkous. 2025. Orchestrating synthetic data with reasoning. In SynthData @ ICLR2025. |
| Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512. | Tejas Deshpande, Nidhi Kowtal, and Raviraj Joshi. 2024. Chain-of-translation prompting (cotr): A novel prompting technique for low resource languages. Preprint, arXiv:2409.04512. |
| Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay. | Meet Doshi and Pushpak Bhattacharyya. 2024. Synthetic data for multilingual nlp: A survey. CFILT, IIT Bombay. |
| Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics. | Meet Doshi, Raj Dabre, and Pushpak Bhattacharyya. 2024. Pre-training language models using translationese. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 5843-5862, Miami, Florida, USA. Association for Computational Linguistics. |
| Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075. | Steven Y Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, and Eduard Hovy. 2021. A survey of data augmentation approaches for nlp. arXiv preprint arXiv:2105.03075. |
| B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40. | B. Gabriel, Bisamaza Emilien, and Ndayishimiye Jean Léonard. 2018. Morphological doubling theory to two bantu languages reduplication: A comparative perspective of kinyarwanda and swahili. International Journal of English and Literature, 3:31-40. |
| Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili. | Catherine Gitau and Vukosi Marivate. 2023. Textual augmentation techniques applied to low resource machine translation: Case of swahili. |
| Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661. | Ian J. Goodfellow, Jean Pouget-Abadie, Mehdi Mirza, Bing Xu, David Warde-Farley, Sherjil Ozair, Aaron Courville, and Yoshua Bengio. 2014. Generative adversarial networks. Preprint, arXiv:1406.2661. |
| Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/. | Google DeepMind. Gemini flash. https://deepmind.google/models/gemini/flash/. |
| Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics. | Yue Guo, Tal August, Gondy Leroy, Trevor Cohen, and Lucy Lu Wang. 2024. APPLS: Evaluating evaluation metrics for plain language summarization. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 9194-9211, Miami, Florida, USA. Association for Computational Linguistics. |
| Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper. | Alejandro Gutman and Beatriz Avanzati. 2013. Swahili. The Language Gulper. |
| Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics. | Michael A. Hedderich, Lukas Lange, Heike Adel, Jannik Strötgen, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2545-2568, Online. Association for Computational Linguistics. |
| IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository. | IR-LLM Community. 2023. Awesome information retrieval in the age of large language model. GitHub repository. |
| Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics. | Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293, Online. Association for Computational Linguistics. |
| Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119. | Jean Kaddour and Qi Liu. 2024. Synthetic data generation in low-resource settings via fine-tuning of large language models. Preprint, arXiv:2310.01119. |
| Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114. | Diederik P Kingma and Max Welling. 2022. Auto-encoding variational bayes. Preprint, arXiv:1312.6114. |
| Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM. | Hannah Rose Kirk, Jatinder Singh, and Bertie Vidgen. 2024. Transparency in the wild: Navigating transparency in a deployed ai system to broaden need-finding approaches. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency (FAccT '24), Rio de Janeiro, Brazil. ACM. |
| Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics. | Gaetan Lopez Latouche, Marc-André Carbonneau, and Benjamin Swanson. 2024. Zero-shot cross-lingual transfer for synthetic data generation in grammatical error detection. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3002-3016, Miami, Florida, USA. Association for Computational Linguistics. |
| Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140. | Chungpa Lee, Thomas Zeng, Jongwon Jeong, Jy yong Sohn, and Kangwook Lee. 2025. How to correctly report llm-as-a-judge evaluations. Preprint, arXiv:2511.21140. |
| Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474. | Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, and 1 others. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems, volume 33, pages 9459-9474. |
| Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041. | Hongliang Li, Yang Gao, Jingbo Zhao, and Philip S. Yu Zhou. 2020. Revisiting back-translation for low-resource machine translation between chinese and vietnamese. IEEE Access, 8:115032-115041. |
| Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics. | Zhuoyan Li, Hangxiao Zhu, Zhuoran Lu, and Ming Yin. 2023. Synthetic data generation with large language models for text classification: Potential and limitations. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 10443-10461, Singapore. Association for Computational Linguistics. |
| Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics. | Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics. |
| Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503. | Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. Preprint, arXiv:2404.07503. |
| Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations. | Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. In International Conference on Learning Representations. |
| Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media. | Prisca Boniphace Makulilo. 2025. Morphological productivity and lexical innovation in swahili: Digital communication and language transformation in social media spaces. Language, Technology, and Social Media. |
| Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery. | Irene Masiringi Mathayo and Alfred Malengo Kondoro. 2025. Unveiling swahili verb conjugations: A comprehensive dataset for low-resource nlp. In Proceedings of the 2024 8th International Conference on Natural Language Processing and Information Retrieval, NLPIR '24, page 149-156, New York, NY, USA. Association for Computing Machinery. |
| Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113. | Walaa Medhat, Ahmed Hassan, and Hoda Korashy. 2014. Sentiment analysis algorithms and applications: A survey. Ain Shams Engineering Journal, 5(4):1093-1113. |
| E.N. Miachina. 1981. The swahili language: a descriptive grammar. | E.N. Miachina. 1981. The swahili language: a descriptive grammar. |
| Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics. | Viktor Moskvoretskii, Nazarii Tupitsa, Chris Biemann, Samuel Horváth, Eduard Gorbunov, and Irina Nikishina. 2024. Low-resource machine translation through the lens of personalized federated learning. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 8806-8825, Miami, Florida, USA. Association for Computational Linguistics. |
| Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics. | Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. AfriSenti: A Twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968-13981, Singapore. Association for Computational Linguistics. |
| Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences. | Mutwiri George Muthee, Mutua Makau, and Omamo Amos. 2022. Swaregex: a lexical transducer for the morphological segmentation of swahili verbs. African Journal of Science, Technology and Social Sciences. |
| Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code. | Mihai Nadas, Laura Diosan, and Andreea Tomescu. 2025. Synthetic data generation using large language models: Advances in text and code. |
| Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524. | Edmund V. Ndimbo, Qin Luo, Gimo C. Fernando, Xu Yang, and Bang Wang. 2025. Leveraging retrieval-augmented generation for swahili language conversation systems. Applied Sciences, 15(2):524. |
| Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics. | Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and Laura Martinus. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160, Online. Association for Computational Linguistics. |
| OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276. | OpenAI. 2024. Gpt-4o system card. Preprint, arXiv:2410.21276. |
| Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020. | Iroro Fred O. Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, and 7 others. 2020. MASAKHANE - machine translation for africa. In Proceedings of the AfricaNLP Workshop 2020 colocated with ICLR 2020. |
| Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics. | Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics. |
| Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc. | Krishna Pillutla, Swabha Swayamdipta, Rowan Zellers, John Thickstun, Sean Welleck, Yejin Choi, and Zaid Harchaoui. 2021. MAUVE: Measuring the gap between neural text and human text using divergence frontiers. In Advances in Neural Information Processing Systems, volume 34, pages 25154-25167. Curran Associates, Inc. |
| Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118. | Libo Qin, Qiguang Chen, Yuhang Zhou, Zhi Chen, Yinghui Li, Lizi Liao, Min Li, Wanxiang Che, and Philip S. Yu. 2025. A survey of multilingual large language models. Patterns (N Y), 6(1):101118. |
| Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop. | Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. In NeurIPS EMC2W orkshop. |
| Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169. | Patrícia Schmidtová, Saad Mahamood, Simone Balloccu, Ondřej Dušek, Albert Gatt, Dimitra Gkatzia, David M Howcroft, Ondřej Plátek, and Adarsa Sivaprasad. 2024. Automatic metrics in natural language generation: A survey of current evaluation practices. arXiv preprint arXiv:2408.09169. |
| Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages. | Anil Kumar Singh. 2008. Natural language processing for less privileged languages: Where do we come from? where are we going? In Proceedings of the IJCNLP-08 Workshop on NLP for Less Privileged Languages. |
| Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis. | Pushpika Sundarreson and Sapna Kumarapathirage. 2024. Sentigen: Synthetic data generator for sentiment analysis. Journal of Computing Theories and Applications, 1(4):461-477. tabularisai, Samuel Gyamfi, Vadim Borisov, and Richard H. Schreiber. 2025. multilingual-sentiment-analysis (revision 69afb83). https://huggingface.co/tabularisai/multilingual-sentiment-analysis. |
| Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics. | Zhen Tan, Dawei Li, Song Wang, Alimohammad Beigi, Bohan Jiang, Amrita Bhattacharjee, Mansooreh Karami, Jundong Li, Lu Cheng, and Huan Liu. 2024. Large language models for data annotation and synthesis: A survey. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 930-957, Miami, Florida, USA. Association for Computational Linguistics. |
| Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation. | Mahadia Tunga and Davis David. 2025. Introducing a swahili social media sentiment analysis dataset for the telecom industry. Language Resources and Evaluation. |
| Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies. | Maina Wahome, Agus Subiyanto, and Oktiva Herry Chandra. 2023. An analysis of swahili verbal inflection and derivational morphemes: An item and arrangement approach. Journal of Languages, Linguistics and Literary Studies. |
| Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission. | Daniel Wang, Tim Bakkenes, and Anton Johansson. 2024. Fine tuning methods for low-resource language. OpenReview Submission. |
| Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics. | Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics. |
| Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780. | Mayur Wankhade, Annavarapu Chandra Sekhara Rao, and Chaitanya Kulkarni. 2022. A survey on sentiment analysis methods, applications, and challenges. Artificial Intelligence Review, 55(7):5731-5780. |
| Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics. | Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLPIJCNLP), pages 6382-6388, Hong Kong, China. Association for Computational Linguistics. |
| Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19. | Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Online. Association for Computational Linguistics. xAI. 2025. Grok 4.1 fast. https://x.ai/blog/grok-4-1-fast. Released: 2025-11-19. |
| Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery. | Chaddy Anthony Zawuya, Alfred Malengo Kondoro, Diana Rwegasira, and Juma H. Lungo. 2025. Maneno yetu: Dynamic corpus construction and pre-training for swahili nlp. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 6564-6569, New York, NY, USA. Association for Computing Machinery. |
| Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685. | Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. Preprint, arXiv:2306.05685. |
| **A Judge Model Selection Rationale** | **Un Raisonnement de Sélection de Modèle de Jugement** |
| The selection of the "Judge" models for the initial ensemble experiments (described in Section 3.4) was based on a combination of performance capability, cost, and availability at the time of the study. | La sélection des modèles "Judge" pour les expériences initiales d'ensemble (décrites dans la Section 3.4) était basée sur une combinaison de capacité de performance, de coût et de disponibilité au moment de l'étude. |
| 1. GPT-4o mini: This model was selected primarily due to its availability, speed, and cost-effectiveness. As a model from OpenAI (OpenAI, 2024), we hypothesized it had been trained on a massive and diverse corpus of internet data, likely including a non-trivial amount of Swahili text, making it a strong candidate for linguistic validation. Its performance in our initial pilot showed high correlation with larger, more expensive models, making it the ideal choice for scaling the judging process to the full dataset. | 1. GPT-4o mini : Ce modèle a été choisi principalement en raison de sa disponibilité, de sa rapidité et de son rapport coût-efficacité. En tant que modèle d'OpenAI (OpenAI, 2024), nous avons émis l'hypothèse qu'il avait été formé sur un corpus massif et diversifié de données internet, incluant probablement une quantité non négligeable de texte en swahili, ce qui en faisait un candidat solide pour la validation linguistique. Sa performance dans notre projet pilote initial a montré une forte corrélation avec des modèles plus grands et plus coûteux, ce qui en fait le choix idéal pour mettre à l'échelle le processus de jugement à l'ensemble de données complet. |
| 2. Grok 4.1 Fast: This model (xAI, 2025) was included in our initial ensemble based on its high ranking on OpenRouter and competitive pricing. We aimed to diversify the "judge panel" by including a model from xAI to mitigate potential biases inherent in using only one provider's model architecture. | 2. Grok 4.1 Fast: Ce modèle (xAI, 2025) a été inclus dans notre ensemble initial en fonction de son classement élevé sur OpenRouter et de ses prix compétitifs. Nous avons cherché à diversifier le « jury » en incluant un modèle de xAI afin d'atténuer les biais potentiels inhérents à l'utilisation de l'architecture de modèle d'un seul fournisseur. |
| 3. Claude 4.5 Haiku: Chosen as a representative of the Anthropic model family (Anthropic, 2025), Claude 4.5 Haiku was selected due to its recent release as a state-of-the-art (SOTA) lightweight model. It offered a compelling balance of high-quality instruction following and lower inference costs compared to the larger Opus or Sonnet models. | 3. Claude 4.5 Haiku : Choisie comme représentante de la famille de modèles Anthropic (Anthropic, 2025), Claude 4.5 Haiku a été sélectionnée en raison de sa récente sortie en tant que modèle léger de pointe (SOTA). Il offrait un équilibre convaincant entre un suivi d'instructions de haute qualité et des coûts d'inférence inférieurs par rapport aux modèles Opus ou Sonnet de plus grande taille. |
| **B Prompting** | **B Prompting** |
| This section details the prompt templates used for generating Swahili text with specific characteristics and for subsequently evaluating the generated text. These templates were designed to guide the language models effectively. | Cette section détaille les modèles de requête utilisés pour générer du texte en swahili avec des caractéristiques spécifiques et pour évaluer ensuite le texte généré. Ces modèles ont été conçus pour guider efficacement les modèles linguistiques. |
| **B.1 Generation Prompt Template** | **B.1 Modèle d'invite de génération** |
| The following template was used to instruct the generator language model (e.g., Llama3-70B, Gemini-Flash) to produce Swahili text. The placeholders (e.g., criteria['sentiment']) are dynamically filled based on the specific criteria for each desired sample. | Le modèle suivant a été utilisé pour demander au modèle de langage générateur (par exemple, Llama3-70B, Gemini-Flash) de produire du texte swahili. Les espaces réservés (p. ex., les critères ['sentiment']) sont remplis dynamiquement en fonction des critères spécifiques pour chaque échantillon désiré. |
| **Swahili Text Generation Prompt Template** | **Modèle de Motif de Génération de Texte Swahili** |
| Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa: | Tafadhali tengeneza maandishi ya Kiswahili yanayokidhi vigezo vifuatavyo kwa umakini mkubwa: |
| 1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']} | 1. Mwelekeo wa Hisia (Sentiment): {criteria['sentiment']} |
| 2. Kikoa/Mada (Domain): {criteria['domain']} | 2. Kikoa/Mada (Domain): {criteria['domain']} |
| 3. Kipengele Maalum (Aspect): {criteria['aspect']} | 3. Kipengele Maalum (Aspect): {criteria['aspect']} |
| 4. Mtindo wa Lugha (Tone): {criteria['tone']} | 4. Mtindo wa Lugha (Tone): {criteria['tone']} |
| 5. Urefu Unaolengwa (Target Length): {criteria['target_length']} | 5. Urefu Unaolengwa (Target Length): {criteria['target_length']} |
| 6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']} | 6. Ubora Unaotarajiwa (Desired Quality): {criteria['desired_quality']} |
| **Maagizo Muhimu Zaidi:** | **Maagizo Muhimu Zaidi:** |
| Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka. | Utamaduni wa Afrika Mashariki: Jumuisha methali, misemo, au marejeleo yanayofahamika katika utamaduni wa Kiswahili/Afrika Mashariki inapowezekana na kwa njia ya asili. Lenga muktadha wa kitamaduni unaoeleweka. |
| Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa. | Lugha Bora: Tumia Kiswahili sanifu na sahihi kisarufi. Zingatia matumizi ya visawe na msamiati unaofaa. |
| Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii). | Upekee wa Kienyeji: Ongeza maelezo au vidokezo vinavyoonyesha uelewa wa mazingira ya Afrika Mashariki (k.m., majina ya maeneo, bidhaa za kawaida, hali za kijamii). |
| Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora). | Fuata Maagizo: Hakikisha maandishi yanayotokana yanaakisi kwa uaminifu vigezo vyote vilivyotolewa (hisia, kikoa, kipengele, mtindo, urefu, ubora). |
| Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe. | Muundo wa Majibu: Tafadhali toa maandishi yaliyotengenezwa PEKEE, bila maelezo ya ziada, utangulizi, au hitimisho lako mwenyewe. |
| Weka maandishi yote ndani ya mabano ya mraba '[ ]'. | Weka maandishi yote ndani ya mabano ya mraba '[ ]'. |
| **Mfano wa muundo unaotarajiwa:** | **Exemple de format attendu :** |
| [<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>] | [<Weka maandishi yako ya Kiswahili yaliyotengenezwa hapa>] |
| **B.2 Judging Prompt Template** | **B.2 Modèle d'invite de jugement** |
| To evaluate the generated Swahili text, the following prompt template was provided to the judging model. The {criteria_str} placeholder is replaced with a JSON string detailing the original generation criteria, {text} is replaced with the Swahili text to be evaluated, and {criteria['sentiment']} is replaced with the target sentiment for specific alignment checking. | Pour évaluer le texte swahili généré, le modèle d'invite suivant a été fourni au modèle de jugement. Le marqueur {criteria_str} est remplacé par une chaîne JSON détaillant les critères de génération d'origine, {text} est remplacé par le texte swahili à évaluer, et {criteria['sentiment']} est remplacé par le sentiment cible pour une vérification d'alignement spécifique. |
| p13-01.png | p13-01.png |
| **C Ensemble Experiments** | **C Ensemble Experiments** |
| In this section, we present the quantitative results of our inter-judge ensemble experiments. These visualizations illustrate the level of agreement between the selected LLM judges and their individual vs. collective performance when compared to human-annotated ground truth. | Dans cette section, nous présentons les résultats quantitatifs de nos expériences inter-juges. Ces visualisations illustrent le niveau d'accord entre les juges LLM sélectionnés et leur performance individuelle vs. collective lorsqu'ils sont comparés à la vérité terrain annotée par des humains. |
| p15-01.png | p15-01.png |
| Figure 6: Correlation Heatmap of Judgment Scores: This matrix shows the Pearson correlation between the different evaluation dimensions across the judge ensemble. | Figure 6 : Carte thermique de corrélation des scores de jugement : Cette matrice montre la corrélation de Pearson entre les différentes dimensions d’évaluation à l’échelle de l’ensemble des juges. |
| p15-02.png | p15-02.png |
| Figure 7: Judge Performance Metrics: Comparison of individual judge models and the final ensemble against human ground truth for Pearson Correlation (left) and Mean Absolute Error (right). | Figure 7 : Métriques de performance des juges : Comparaison des modèles de juges individuels et de l'ensemble final par rapport à la vérité terrain humaine pour la corrélation de Pearson (à gauche) et l'erreur absolue moyenne (à droite). |
| **D Generated Samples** | **D Échantillons générés** |
| This section presents illustrative examples of synthetic data generated during our experiments. We showcase samples that received low overall quality scores, highlighting common failure modes, followed by samples that were judged to be of high quality, demonstrating successful generation according to the specified criteria. | Cette section présente des exemples illustratifs de données synthétiques générées au cours de nos expériences. Nous présentons des échantillons ayant reçu de faibles scores de qualité globale, mettant en évidence les modes d'échec courants, suivis d'échantillons jugés de haute qualité, démontrant une génération réussie selon les critères spécifiés. |
| **D.1 Examples of Low-Quality Samples (Overall_Quality < 5)** | **D.1 Exemples d'échantillons de faible qualité (qualité_générale < 5)** |
| The following samples were rated with an Overall_Quality score below 5, indicating significant deviations from the desired output or failures in adhering to instructions. | Les échantillons suivants ont été évalués avec un score Overall_Quality inférieur à 5, indiquant des écarts significatifs par rapport à la sortie souhaitée ou des échecs dans le respect des instructions. |
| p16-patch01.png | p16-patch01.png |
| p17-patch01.png | p17-patch01.png |
| p18-01.png | p18-01.png |
| p18-patch02.png | p18-patch02.png |
| **D.2 Examples of High-Quality Samples (Overall_Quality ≥ 5)** | **D.2 Exemples d'échantillons de haute qualité (Overall_Quality ≥ 5)** |
| In contrast, the following samples were rated with an Overall_Quality score of 5 or higher, indicating successful adherence to the specified criteria and good generation quality. Out of the total generated samples, 47980 were classified as good (Overall_Quality ≥ 5). We display five representative examples below. | En revanche, les échantillons suivants ont obtenu un score Overall_Quality de 5 ou plus, indiquant une adhérence réussie aux critères spécifiés et une bonne qualité de génération. Sur le total des échantillons générés, 47980 ont été classés comme bons (Overall_Quality ≥ 5). Nous présentons ci-dessous cinq exemples représentatifs. |
| p18-patch01.png | p18-patch01.png |
| p19-patch02.png | p19-patch02.png |
| p19-patch01.png | p19-patch01.png |
| p20-patch03.png | p20-patch03.png |
| p20-patch02.png | p20-patch02.png |
| p20-patch01.png | p20-patch01.png |
| p21-patch01.png | p21-patch01.png |
| **E Complete Generation Criteria** | **E Critères de génération complets** |
| This section provides the complete set of values used for each generation criterion in our synthetic data pipeline. During generation, one value from each category was randomly sampled to create diverse, controlled outputs. | Cette section fournit l'ensemble complet des valeurs utilisées pour chaque critère de génération dans notre pipeline de données synthétiques. Au cours de la génération, une valeur de chaque catégorie a été échantillonnée au hasard pour créer des sorties diverses et contrôlées. |
| **E.1 Sentiment Values** | **E.1 Valeurs de sentiment** |
| The sentiment scale includes 8 values with weighted sampling (neutral sampled more frequently): | L'échelle de sentiment comprend 8 valeurs avec un échantillonnage pondéré (l'échantillon neutre est prélevé plus fréquemment) : |
| 1 - Extremely Negative | 1 - Extrêmement négatif |
| 1.5 - Very Negative | 1.5 - Très négatif |
| 2 - Negative | 2 - Négatif |
| 3 - Neutral (2x weight) | 3 - Neutre (2x poids) |
| 4 - Positive | 4 - Positif |
| 4.5 - Very Positive | 4.5 - Très positive |
| 5 - Extremely Positive | 5 - Extrêmement positif |
| **E.2 Target Length Values** | **E.2 Valeurs de longueur cible** |
| Length specifications include approximate word counts: | Les spécifications de longueur incluent les comptes de mots approximatifs : |
| Micro (10-25 words) | Micro (10-25 mots) |
| Very short (25-50 words) | Très court (25-50 mots) |
| Short (50-100 words) | Court (50-100 mots) |
| Medium-short (75-125 words) | Moyen-court (75-125 mots) |
| Medium (100-150 words) | Moyen (100-150 mots) |
| Medium-long (125-175 words) | Moyen-long (125-175 mots) |
| Long (150-200 words) | Long (150-200 mots) |
| Very long (200-250 words) | Très long (200-250 mots) |
| Extensive (250-300 words) | Extensif (250-300 mots) |
| **E.3 Desired Quality Values** | **E.3 Valeurs de qualité souhaitées** |
| Quality levels range from poor to exceptional, including intentional noise: | Les niveaux de qualité vont de médiocre à exceptionnel, y compris le bruit intentionnel : |
| Abysmal | Abysmal |
| Very Poor | Très pauvre |
| Poor | Pauvres |
| Below Average | Inférieur à la moyenne |
| Fair | Fair |
| Average | Moyenne |
| Above Average | Au-dessus de la moyenne |
| Good | Bien |
| Very Good | Très bien |
| Excellent | Excellent |
| Outstanding | Exceptionnel |
| Exceptional | Exceptionnel |
| With typos | Avec typos |
| Subpar | Subpar |
| Mediocre | Médiocre |
| Decent | Décent † |
| Satisfactory | Satisfaisant |
| Emotional | Émotionnel |
| **E.4 Tone Values (50+ categories)** | **E.4 Valeurs tonales (50+ catégories)** |
| Tones span simple emotions to complex affective states: | Les tons couvrent des émotions simples à des états affectifs complexes: |
| Emotional | Émotionnel |
| Rational | Rationnel |
| Sarcastic (2x) | Sarcastique (2x) |
| Enthusiastic | Enthusiastic |
| Formal | Formelle |
| Casual | Casual |
| Humorous | Humorous |
| Serious | Sérieux |
| Optimistic | Optimiste |
| Pessimistic | Pessimiste |
| Analytical | Analytique |
| Sympathetic | Sympathique |
| Critical | Critique |
| Appreciative | Appreciative |
| Indifferent | Indifférent |
| Passionate | Passionate |
| Contemplative | Contemplative |
| Angry | Angry |
| Joyful | Joyful |
| Melancholic | Melancholique |
| Anxious | Anxious |
| Confident | Confident |
| Confused | Confused |
| Curious | Curious |
| Disappointed | Déçu † |
| Ecstatic | Ecstatic |
| Frustrated | Frustré |
| Grateful | Grateful |
| Nostalgic | Nostalgic |
| Objective | Objectif |
| Playful | Playful |
| Reflective | Reflective |
| Skeptical | Sceptique |
| Surprised | Surprised |
| Tentative | Tentative |
| Whimsical | Whimsical |
| Persuasive | Persuasive |
| Disappointed but hopeful | Déçu mais plein d'espoir |
| Diplomatic | Diplomatique |
| Tense | Tense |
| Relieved | Relieved |
| Motivational | Motivational |
| Defensive | Défensif |
| Apologetic | Apologetic |
| Detached | Détaché |
| Authoritative | Autoritaire |
| Encouraging | Encourageant |
| Inquisitive | Inquisitive |
| Uncertain | Incertain † |
| Directive | Directive |
| Candid | Candid |
| **E.5 Domain Values (160+ categories)** | **E.5 Valeurs de domaine (160+ catégories)** |
| Domains cover diverse review and feedback contexts relevant to East African users: | Les domaines couvrent divers contextes d'examen et de rétroaction pertinents pour les utilisateurs d'Afrique de l'Est: |
| Product Review | Revue de produit |
| Restaurant Review | Avis sur le restaurant |
| Movie Review | Critique du film |
| Book Review | Critique de livre |
| Travel Experience | Expérience de voyage |
| Tech Gadget Evaluation | Évaluation de Tech Gadget |
| Hotel Stay | Séjour à l'hôtel |
| Concert Experience | Concert Experience |
| Video Game Critique | Critique du jeu vidéo |
| Fitness Equipment Assessment | Évaluation de l'équipement de fitness |
| Online Course Feedback | Cours en ligne Feedback |
| Streaming Service Review | Avis sur le service de streaming |
| Software Review | Revue de logiciel |
| Podcast Evaluation | Évaluation de podcast |
| Social Media Platform Review | Revue de la plateforme de médias sociaux |
| E-commerce Feedback | E-commerce Feedback |
| Mobile App Evaluation | Évaluation d'application mobile |
| Subscription Box Review | Abonnement Box Review |
| Smart Home Device Review | Avis sur les appareils Smart Home |
| Fashion Product Review | Revue de produit de mode |
| Health and Wellness Service | Service de santé et de bien-être |
| Car Rental Experience | Expérience de location de voiture |
| Home Appliance Evaluation | Évaluation des appareils ménagers |
| Beauty Product Review | Revue de produit de beauté |
| Food Delivery Service | Service de livraison de nourriture |
| Banking Service Evaluation | Évaluation des services bancaires |
| Insurance Service Feedback | Rétroaction sur le service d'assurance |
| Educational Platform Review | Examen de la plateforme éducative |
| Gym or Fitness Center Review | Avis sur les salles de sport ou les centres de fitness |
| Event Venue Review | Revue du lieu de l'événement |
| Public Transport Feedback | Commentaires sur les transports publics |
| Airline Experience Review | Avis sur Airline Experience |
| Hospital/Medical Service | Service hospitalier/médical |
| Personal Care Product | Produits de soins personnels |
| Streaming Content Review | Examen du contenu en streaming |
| Career Coaching Feedback | Coaching de carrière Feedback |
| Language Learning Tool | Outil d'apprentissage des langues |
| Online Therapy Service | Service de thérapie en ligne |
| Financial Product Review | Examen des produits financiers |
| Crypto Exchange Feedback | Crypto Exchange Feedback |
| Telecommunications Service | Service de télécommunications |
| Real Estate Platform | Plateforme immobilière |
| Charity/Non-Profit Service | Services caritatifs/à but non lucratif |
| Pet Care Product Review | Produit de soin pour animaux de compagnie - Avis |
| Furniture Review | Revue de meubles |
| Sports Equipment | Équipement sportif |
| Legal Service Review | Revue du service juridique |
| Meal Kit Delivery Service | Service de livraison de kits repas |
| Dating App Review | Avis sur Dating App |
| Gaming Hardware Review | Revue de matériel de jeu |
| Investment Platform Review | Examen de la plateforme d'investissement |
| Digital Art Tool Evaluation | Évaluation des outils d'art numérique |
| Music Streaming Service | Service de streaming de musique |
| Home Renovation Service | Service de rénovation domiciliaire |
| Medical Device Review | Examen des dispositifs médicaux |
| Fitness Wearable Review | Revue de Fitness Wearable |
| Ride-Hailing Service | Ride-Hailing Service |
| Electric Scooter Rental | Location de scooter électrique |
| Grocery Delivery Service | Service de livraison d'épicerie |
| Event Ticket Booking | Réservation de billets d'événements |
| Healthcare App Review | Avis sur Healthcare App |
| Car Maintenance Service | Service d'entretien de voiture |
| Private Tutor Evaluation | Évaluation de tuteur privé |
| Childcare Service Review | Évaluation du service de garde d'enfants |
| Subscription News Service | Service de nouvelles par abonnement |
| Second-Hand Marketplace | Marché de seconde main |
| DIY Tool Review | Évaluation d'outils faits maison |
| Local Business Feedback | Commentaires d'entreprises locales |
| Pet Grooming Service | Service de toilettage pour animaux |
| Wedding Venue Review | Avis sur le lieu de mariage |
| Energy Provider Feedback | Commentaires des fournisseurs d'énergie |
| Renewable Energy Service | Service d'énergie renouvelable |
| Recycling Service Feedback | Service de recyclage Feedback |
| Cloud Storage Service | Service de stockage en nuage |
| Job Recruitment Platform | Plateforme de recrutement d'emplois |
| Freelancer Hiring Feedback | Freelancer Hiring Feedback |
| Time Management App | App de gestion du temps |
| Password Management Tool | Outil de gestion des mots de passe |
| Educational Workshop | Atelier éducatif |
| Freemium Tool Evaluation | Freemium Tool Evaluation |
| Luxury Travel Experience | Expérience de voyage de luxe |
| Adventure Gear Feedback | Équipement d'aventure Feedback |
| Fitness Class Review | Évaluation de cours de fitness |
| Streaming Original Content | Contenu original en streaming |
| Meal Prep Service | Service de préparation des repas |
| Hybrid Car Review | Revue de voiture hybride |
| Urban Planning Feedback | Planification urbaine rétroaction |
| Noise-Canceling Headphones | Noise-Cancelling Headphones |
| Budget Hotel Review | Avis sur Budget Hotel |
| Luxury Spa Experience | Expérience Spa de Luxe |
| Park and Recreation Area | Parc et aire de loisirs |
| Real Estate Agent | Agent immobilier |
| Custom Jewelry | Bijoux sur mesure |
| Tailored Suit Service | Service de costume sur mesure |
| Local Festival Feedback | Feedback du festival local |
| Community Event Review | Revue de l'événement communautaire |
| Shared Office Space | Espace de bureau partagé |
| Medical Insurance Plan | Plan d'assurance médicale |
| Home Warranty Service | Service de garantie à domicile |
| Satellite TV Review | Revue de télévision par satellite |
| Gardening Subscription Box | Boîte d'abonnement jardinage |
| Seasonal Product | Produit saisonnier |
| Language Certification | Certification linguistique |
| Test Prep Course | Cours de préparation aux tests |
| Online Shopping Experience | Expérience d'achat en ligne |
| Local Government Service | Local Government Service |
| Public Utility Review | Révision de l'Utilité Publique |
| Mental Health Support App | App de soutien en santé mentale |
| Personal Trainer | Formateur personnel |
| Self-Help Book Review | Self-Help Book Review |
| Cooking Class Feedback | Cours de cuisine Feedback |
| Art Class Review | Revue Art Class |
| Wine Tasting Event | Événement de dégustation de vin |
| Local Coffee Shop Review | Avis sur Local Coffee Shop |
| Specialty Food Store | Magasin d'aliments de spécialité |
| Luxury Brand Review | Revue de marque de luxe |
| Budget Product Comparison | Comparaison des produits budgétaires |
| Mobile Data Plan | Plan de données mobiles |
| Artisan Craft Product | Produit d'artisanat artisanal |
| Delivery Driver Service | Service de chauffeur de livraison |
| Customer Loyalty Program | Programme de fidélité client |
| Smartwatch App | Smartwatch App |
| Streaming Platform UX | UX de la plateforme de streaming |
| Small Business E-commerce | Petites entreprises E-commerce |
| Public Library Feedback | Bibliothèque publique Feedback |
| Museum Experience | Expérience de musée |
| Online Art Gallery | Galerie d'art en ligne |
| Fitness Challenge App | App Fitness Challenge |
| Meal Recipe Kit | Kit de recette de repas |
| Home Cleaning Service | Service de nettoyage à domicile |
| Child Safety Product | Produit de sécurité pour enfants |
| Camping Accessory | Accessoire de camping |
| Shared Workspace Equipment | Équipement d'espace de travail partagé |
| Startup Tool Evaluation | Évaluation des outils de démarrage |
| Food Subscription Service | Service d'abonnement alimentaire |
| Home Decor Platform | Plateforme de Décoration Intérieure |
| Tech Repair Service | Service de Réparation Technique |
| Budget Airline Review | Avis sur Budget Airline |
| Local Restaurant Chain | Chaîne de restaurants locale |
| Customized Gift Platform | Plateforme de cadeaux personnalisés |
| Eco-Friendly Packaging | Emballage respectueux de l'environnement |
| Mobile Game Review | Revue des jeux mobiles |
| Travel Insurance | Assurance de voyage |
| Startup Accelerator | Startup Accelerator |
| Team Collaboration Platform | Plateforme de collaboration d'équipe |
| Workflow Automation Tool | Outil d'automatisation du flux de travail |
| Twitter | Twitter |
| Facebook | Facebook |
| Netflix | Netflix |
| Amazon | Amazon |
| Instagram | Instagram |
| Google | Google |
| OpenAI | OpenAI |
| Politics | Politique |
| Personalized Gift Service | Service de cadeaux personnalisés |
| Custom Pet Food Subscription | Abonnement alimentaire personnalisé pour animaux de compagnie |
| Money | Monnaie |
| Stocks | Stocks |
| Memes | Memes |
| General (8x) | Général (8x) |
| **E.6 Aspect Values (190+ categories)** | **E.6 Valeurs d'aspect (190+ catégories)** |
| Aspects define specific evaluation dimensions: | Aspects définissent des dimensions d'évaluation spécifiques : |
| Overall Experience (4x) | Expérience globale (4x) |
| Quality (5x) | Qualité (5x) |
| Value for Money | Valeur pour l'argent |
| Customer Service | Service à la clientèle |
| Atmosphere | Atmosphère |
| User Interface | Interface utilisateur |
| Taste and Flavor | Goût et saveur |
| Plot and Storytelling | Plot et Storytelling |
| Writing Style | Style d'écriture |
| Performance | Performance |
| Functionality | Fonctionnalité |
| Design and Aesthetics | Design et esthétique |
| Comfort | Confort |
| Durability (2x) | Durabilité (2x) |
| Sound Quality | Qualité sonore |
| Battery Life | Durée de vie de la batterie † |
| Ease of Use | Facilité d'utilisation |
| Features | Caractéristiques |
| Speed | Vitesse |
| Reliability | Fiabilité |
| Packaging | Emballage |
| Brand Reputation | Réputation de la marque |
| Convenience | Commodité † |
| Sustainability (2x) | Développement durable (2x) |
| Privacy and Security | Confidentialité et sécurité |
| Personalization | Personnalisation |
| Customer Support | Soutien à la clientèle |
| Accessibility | Accessibilité |
| Responsiveness | Réactivité |
| Scalability (3x) | Évolutivité (3x) |
| Learning Curve | Courbe d'apprentissage |
| Ease of Setup | Facilité d'installation |
| Maintenance Requirements | Exigences en matière d'entretien |
| Safety | Sécurité |
| Return on Investment | Retour sur investissement |
| Pricing Transparency (2x) | Transparence des prix (2x) |
| Cleanliness | Propreté † |
| Location | Localisation |
| Timeliness | Respect des délais |
| User Engagement | Engagement des utilisateurs |
| Compatibility | Compatibilité |
| Innovativeness | Innovativité |
| Environmental Impact | Impact environnemental |
| Community Support (2x) | Soutien de la communauté (2x) |
| Subscription Model | Modèle d'abonnement |
| Availability (2x) | Disponibilité (2x) |
| Credibility | Crédibilité |
| User Satisfaction (2x) | Satisfaction des utilisateurs (2x) |
| Problem-Solving Efficiency | Efficacité de résolution de problèmes |
| Data Privacy | Confidentialité des données † |
| Efficiency | Efficacité |
| Trustworthiness | Trustworthiness |
| Content Relevance | Pertinence du contenu |
| Professionalism | Professionnalisme |
| Customization Options | Options de personnalisation |
| Warranty and Support | Garantie et support |
| Delivery Speed | Vitesse de livraison |
| Ethical Standards (2x) | Normes éthiques (2x) |
| Aesthetic Appeal | Appeal esthétique |
| Upgrade Options | Options de mise à niveau |
| Interactivity | Interactivité |
| Accuracy | Exactitude |
| Technical Support | Soutien technique |
| Ease of Integration | Facilité d'intégration |
| Customer Retention | Rétention du client |
| Loyalty Programs | Programmes de fidélité |
| Transparency (2x) | Transparence (2x) |
| User Documentation | Documentation utilisateur |
| Visual Appeal | Appeal visuel |
| Error Handling | Gestion des erreurs |
| Upgradability | Possibilité de mise à niveau |
| Consistency | Cohérence |
| Novelty | Nouveauté |
| Cultural Relevance (2x) | Pertinence culturelle (2x) |
| Social Responsibility | Responsabilité sociale |
| Team Collaboration | Collaboration d'équipe |
| Knowledge Transfer | Transfert de connaissances |
| Versatility | Polyvalence |
| Return Policy | Politique de retour |
| Innovation Pipeline | Innovation Pipeline |
| Market Adaptability | Adaptabilité du marché |
| Future-Proofing | Future-Proofing |
| Risk Management | Gestion des risques |
| Energy Efficiency | Efficacité énergétique |
| Resource Optimization | Optimisation des ressources |
| Supply Chain Transparency | Transparence de la chaîne d'approvisionnement |
| Community Engagement (2x) | Engagement communautaire (2x) |
| Data Analytics | Analyse de données |
| Remote Accessibility | Accessibilité à distance |
| Cross-Platform Support | Soutien multiplateforme |
| Time Management | Gestion du temps |
| Conflict Resolution | Résolution des conflits |
| Emotional Impact | Impact émotionnel |
| Social Connectivity | Connectivité sociale |
| Network Stability | Stabilité réseau |
| Cost Effectiveness | Efficacité en termes de coût |
| Integration with Third-Party Tools | Intégration avec des outils tiers |
| Onboarding Process | Processus d'intégration |
| Real-Time Performance | Performance en temps réel |
| Precision | Précision |
| Task Automation | Automatisation des tâches |
| Multilingual Support | Soutien multilingue |
| Gamification Elements | Éléments de gamification |
| Team Productivity | Productivité d'équipe |
| AI Integration | Intégration AI |
| Intuitiveness | Intuitiveness |
| Knowledge Base Availability | Disponibilité de la base de connaissances |
| In-App Guidance | In-App Guidance |
| Search Functionality | Fonctionnalité de recherche |
| Cloud Syncing | Cloud Synchronisation |
| Mobile Responsiveness | Réactivité sur mobile |
| Refund Policy | Politique de remboursement |
| Crisis Management (2x) | Gestion de crise (2x) |
| Error-Free Operation | Opération sans erreur |
| Technical Depth | Profondeur technique |
| Customer Insights | Customer Insights |
| Remote Support Availability | Disponibilité du support à distance |
| Cultural Appropriateness | Pertinence culturelle |
| User-Generated Content | Contenu généré par les utilisateurs |
| Adaptability to User Needs | Adaptabilité aux besoins des utilisateurs |
| Real-World Applications | Applications du monde réel |
| Cohesion | Cohésion |
| Operational Complexity | Complexité opérationnelle |
| Heat Management | Gestion de la chaleur |
| Physical Ergonomics | Ergonomie physique |
| Carbon Footprint | Empreinte carbone |
| Eco-Friendliness | Respect de l'environnement |
| Repairability | Réparabilité |
| Noise Levels | Niveaux de bruit |
| Intellectual Stimulation | Stimulation intellectuelle |
| Attention to Detail | Attention aux détails |
| Story Immersion | Immersion narrative |
| Inclusiveness | Inclusivité |
| Cultural Sensitivity | Sensibilité culturelle |
| Fairness | Équité † |
| Predictive Analytics | Analyse prédictive |
| Real-Time Updates | Real-Time Updates |
| Latency | Latence |
| Resource Intensity | Intensité des ressources |
| Product Roadmap | Feuille de route des produits |
| Third-Party Reviews | Avis de tiers |
| Localization Options | Options de localisation |
| Hardware Compatibility | Compatibilité du matériel |
| Modular Design | Conception modulaire |
| Subscription Management | Gestion des abonnements |
| Customer Feedback Loop | Boucle de rétroaction client |
| Attention-Grabbing Features | Caractéristiques qui attirent l'attention |
| Visual Hierarchy | Hiérarchie visuelle |
| Adoption Rate | Taux d'adoption |
| Social Proof | La preuve sociale |
| Adaptability to Emerging Trends | Adaptabilité aux tendances émergentes |
| Benchmark Scores | Scores de référence |
| Industry Standards Compliance | Conformité aux normes industrielles |
| Security Protocols | Protocoles de sécurité |
| Multi-Device Synchronization | Synchronisation multi-appareils |
| Visual Continuity | Continuité visuelle |
| Comprehensiveness | Exhaustivité † |
| Engagement Metrics | Engagement Metrics |
| Ease of Replication | Facilité de réplication |
| Crisis Adaptability | Adaptabilité de crise |
| Legal Compliance | Conformité juridique |
| Long-Term Usability | Utilisabilité à long terme |
| Training Resources | Ressources de formation |
| Ease of Troubleshooting | Facilité de dépannage |
| Depth of Customization | Profondeur de personnalisation |
| Early Access Benefits | Avantages de l'accès anticipé |
| Depth of Analytics | Profondeur de l'analyse |
| Interactive Feedback | Feedback interactif |
| Live Support Options | Options de support en direct |
| Proactive Solutions | Des solutions proactives |
| Shared Resource Support | Soutien des ressources partagées |
| **E.7 Specificity Values** | **E.7 Valeurs de spécificité** |
| Specificity controls the level of detail and focus: | La spécificité contrôle le niveau de détail et de focalisation: |
| Extremely vague | Extrêmement vague |
| Very general | Très général |
| General | Général |
| Somewhat general | Un peu général |
| Balanced | Équilibré |
| Somewhat specific | Un peu spécifique |
| Specific | Spécifique |
| Very specific | Très spécifique |
| Highly detailed | Hautement détaillé |
| Comprehensive | Complet |
| Broad | Broad |
| Focused | Focused |
| Narrow | Narrow |
| Precise | Precise |
| Abstract | Résumé |
| Concrete | Concrete |
| Nuanced | Nuanced |
| Superficial | Superficial |
| In-depth | In-depth |
| Thorough | Thorough |
| Cursory | Cursory |
| Elaborate | Elaborate |
| Succinct | Succinct |
| Meticulous | méticuleux |
| Overview | Aperçu |
| Bird's-eye view | Vue à vol d'oiseau |
| Microscopic | Microscopique |
| Holistic | Holistic |
| Broad but focused | Large mais concentré |
| Granular | Granular |
| Slightly ambiguous | Légèrement ambiguë |
| Highly technical | Très technique |
| Contextualized | Contextualized |
| Situational | Situationnel |

† The selection step marked this sentence as low confidence; read it against the original.
