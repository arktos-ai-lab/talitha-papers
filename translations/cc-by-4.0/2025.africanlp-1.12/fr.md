> Machine translation (fr) of "Who Wrote This? Identifying Machine vs Human-Generated Text in Hausa" by Babangida Sani, Aakansha Soy, Sukairaj Hafiz Imam, Ahmad Mustapha, Lukman Jibril Aliyu, Idris Abdulmumin, Ibrahim Said Ahmad, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2025.africanlp-1.12/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Qui a écrit ceci ? Identifier un texte généré par une machine ou par un humain en haoussa

Babangida Sani, Aakansha Soy, Sukairaj Hafiz Imam, Ahmad Mustapha, Lukman Jibril Aliyu, Idris Abdulmumin, Ibrahim Said Ahmad, Shamsuddeen Hassan Muhammad

**Affiliations**  
Babangida Sani1,3, Aakansha Soy1, Sukairaj Hafiz Imam2,3, Ahmad Mustapha1,3,  
Lukman Jibril Aliyu3, Idris Abdulmumin3,4, Ibrahim Said Ahmad2,3,5,  
Shamsuddeen Hassan Muhammad2,3,6  
1Kalinga University, 2Bayero University, Kano, 3HausaNLP  
4DSFSI, University of Pretoria, 5Northeastern University, 6Imperial College London  
correspondence: 

## Résumé

L'avancement des grands modèles de langage (LLM) leur a permis d'être compétents dans diverses tâches, y compris la génération de contenu. Cependant, leur utilisation non réglementée peut conduire à des activités malveillantes telles que le plagiat et la génération et la diffusion de fausses nouvelles, en particulier pour les langues à faibles ressources. La plupart des détecteurs de texte généré par machine existants sont entraînés sur des langues bien dotées en ressources comme l'anglais, le français, etc. Dans cette étude, nous avons développé le premier détecteur à grande échelle capable de distinguer le contenu généré par l’homme et la machine dans Hausa. Nous avons extrait sept sites de médias en langue haoussa pour le texte généré par l'homme et le modèle Gemini-2.0 flash pour générer automatiquement les articles correspondants en haoussa en nous basant sur les titres des articles générés par l'homme. Nous avons affiné quatre modèles pré-entraînés centrés sur l'Afrique (AfriTeVa, AfriBERTa, AfroXLMR et AfroXLMR-76L) sur le jeu de données résultant et évalué leurs performances à l'aide des métriques d'exactitude et de score F1. AfroXLMR a atteint la meilleure performance avec une exactitude de 99,23 % et un score F1 de 99,21 %, démontrant son efficacité pour la détection de texte en haoussa. Notre ensemble de données est mis à la disposition du public pour permettre d'autres recherches.

## Mots-clés

Grand modèle de langage (LLM), Traitement automatique des langues (TAL), Hausa, Transformeur, Gemini, Réglage fin

## 1 Introduction

Le haoussa est parmi les langues tchadiques les plus parlées, appartenant au phylum afro-asiatique. On estime que plus de 100 millions de personnes parlent cette langue, la majorité des locuteurs vivant respectivement dans le nord du Nigeria et dans la République du Niger (Inuwa-Dutse, 2021). Cependant, en linguistique informatique, il est considéré comme une langue peu dotée, disposant de ressources insuffisantes pour soutenir des tâches impliquant le traitement automatique des langues (TAL ; Adam et al. 2023 ; Muhammad et al. 2023).

La langue Hausa est écrite soit en écriture latine (ou Boko) soit en écriture arabe (ou Ajami) (Jaggar, 2006). L'alphabet Boko, existant depuis les années 1930, a été introduit par l'administration coloniale britannique, et est utilisé dans l'éducation, le gouvernement, et la communication numérique. L'alphabet Ajami, un système d'écriture ordonné de la langue haoussa qui existait avant l'époque coloniale, est utilisé principalement dans les écrits religieux, culturels, et informels. Dans le cadre de notre travail, et comme le haoussa est largement écrit de nos jours, nous avons extrait et généré des données basées sur l'alphabet latin.

Les grands modèles linguistiques (LLM) deviennent de plus en plus courants et facilement accessibles, ce qui entraîne une explosion du contenu généré par machine sur divers canaux, tels que les nouvelles, les médias sociaux, les forums de réponses aux questions (QA), les contextes éducatifs et même académiques (Wang et al., 2023). La qualité humaine des textes générés par les modèles LLM pour différentes langues, y compris la langue haoussa, ne cesse de progresser, ce qui leur permet de générer des contenus diversifiés. Les LLM, intentionnellement ou non, ont le potentiel d'être utilisés pour créer et propager du contenu nuisible ou trompeur, tel que des fausses nouvelles ou des discours de haine (Xie et al., 2024), ou même des travaux universitaires faux ou artificiels. Pour garantir l'authenticité, l'exactitude et la fiabilité du contenu, il est nécessaire de disposer de détecteurs de textes générés par machine. Des recherches approfondies ont été menées pour différencier les textes générés par machine (MGTs) des textes générés par l'homme (HGTs), employant principalement des approches basées sur les modèles (Wang et al., 2023; Alshammari, 2024; Ji et al., 2024).

Dans les études existantes, (i) l'attention s'est principalement portée sur les langues bien dotées comme l'anglais ; (ii) il n'existe pas de détecteurs fiables pour détecter les textes générés par des humains par rapport à ceux générés par l'IA dans la langue hausa ; (iii) garantir l'authenticité du contenu est difficile, surtout pour les langues peu dotées comme le hausa (Ji et al., 2024). Nous visons donc à développer un détecteur automatique pour classer les textes générés par l'homme et ceux générés par la machine en haoussa, en nous concentrant sur le domaine de l'actualité, comblant ainsi cette lacune. Voici nos contributions :

Nous sommes les premiers à développer un détecteur Hausa capable de différencier HGT et MGT en Hausa. Nous pensons que cela aiderait à garantir l’authenticité du contenu dans la communication numérique, le milieu universitaire et à atténuer les fausses nouvelles.

Nous avons organisé un ensemble de données composé de données générées par des humains en récupérant sept médias Hausa et des données générées par des machines à l'aide de Gemini, pour remédier au manque de données de haute qualité dans la région.

En nous concentrant sur la langue Hausa, nous contribuons à l'expansion des capacités de TALN pour les langues à faibles ressources.

Toutes nos ressources seront open-source pour encourager la recherche académique future dans la langue Hausa.

## 2 Travaux connexes

## 2.1 Détection des MGTs avant ChatGPT

Radford et al. (2019) ont soulevé des préoccupations concernant l'utilisation de textes générés par des machines à des fins malveillantes telles que le spam, les fausses informations, le plagiat et la désinformation. L'outil GLTR (Giant Language Model Test Room) (Gehrmann et al., 2019), publié en juin 2019, est un système open-source pour détecter les textes générés par GPT-2 en utilisant des méthodes statistiques de base. Plus tard cette année-là, OpenAI a amélioré le modèle Roberta (Liu et al., 2019) en introduisant un détecteur GPT-2 dédié (Radford et al., 2019). Une autre avancée majeure a été le modèle GROVER (Zellers et al., 2019), qui peut à la fois générer et détecter de fausses nouvelles. Avec 5 000 articles auto-générés et un contenu d'actualités réel étendu, GROVER a atteint une exactitude de détection de 92 %, dépassant des modèles comme le Plug and Play Language Model (PPLM) (Dathathri et al., 2019) et BERT (Devlin et al., 2019). Une autre étude d'Ippolito et al. (2019) examine la détection des textes générés par machine (MGTs) de GPT-2 avec des stratégies de décodage telles que top-k, échantillonnage aléatoire non tronqué et échantillonnage de noyau en anglais. Ils ont découvert que le BERT optimisé était le meilleur, mais avait une mauvaise généralisation de la stratégie croisée, alors que les classificateurs automatiques fonctionnaient mieux que les humains, qui classifiaient mal le texte AI plus de 30% du temps. AraGPT-2 (Antoun et al., 2020) a introduit le premier modèle de langage arabe avancé qui aide à distinguer le texte arabe écrit par des humains et celui généré par des machines.

## 2.2 Détection des MGTs après ChatGPT

Le lancement de ChatGPT fin 2022 et des modèles ultérieurs comme GPT-4, Gemini, Claude, Llama, DeepSeek, etc., a posé de nouveaux défis, les textes générés par machine (MGTs) imitant les styles d'écriture humains plus efficacement que jamais auparavant. Cela soulève des préoccupations et la nécessité de modèles de détection pour distinguer les HGTs et les MGTs dans différents domaines, comme l'académie, afin de limiter le plagiat. En 2024, une étude de Jawaid et al. (2024) présente une approche systémique pour discerner entre les HWT et les MGT en utilisant une combinaison de modèles d’apprentissage profond, de modèles textuels basés sur les fonctionnalités et de modèles d’apprentissage automatique. De même, Xie et coll. (2024) ont utilisé huit modèles traditionnels d’apprentissage automatique et ont intégré l’analyse statistique, les modèles linguistiques, l’analyse des sentiments et la vérification des faits comme facteurs permettant de différencier le contenu généré par des humains de celui généré par des machines dans les trois ensembles de données. Dans une autre étude, Mitrović et al. (2023) examinent la détection de textes courts générés par ChatGPT en utilisant DistilBERT et un classifieur basé sur la perplexité sur des avis en ligne, créant trois jeux de données : écrits par des humains, générés par ChatGPT, et reformulés par ChatGPT. DistilBERT a atteint une exactitude de 98% sur le texte original généré par l'IA, mais seulement 79% sur le texte reformulé, indiquant le défi de détecter le texte réécrit par l'IA.

## 3 Méthodologie

## 3.1 Jeux de données

Nous avons utilisé à la fois des textes générés par des humains (HGT) et des textes générés par des machines (MTGT) pour la langue Hausa dans le domaine des nouvelles. Nous avons collecté 2 586 HGT auprès de sept médias locaux et internationaux différents et généré des quantités égales de textes pour les MGT en tirant parti du modèle Gemini-2.0-flash à source fermée. Nous avons fusionné les ensembles de données dans un seul fichier et créé une colonne source pour indiquer si un texte est un HGT ou un MGT, puis avons mélangé les données pour un entraînement et une évaluation efficaces. Le tableau 1 affiche des échantillons sélectionnés de notre ensemble de données HGT et MGT utilisés dans les expériences et le tableau 2 fournit des informations sur la composition de notre ensemble de données en termes de nombre de phrases, de mots et de mots uniques.

p03-01.png

Figure 1 : Aperçu de la collecte de données du pipeline pour les textes générés par des humains.

Les données générées par l'homme ont été extraites de sept sites Web d'informations en ligne locaux et internationaux écrits en langue haoussa par le biais du moissonnage de données, structurées en titres et en contenu. Au départ, nous avons extrait 3 700 articles de presse; et après avoir automatiquement filtré les textes indésirables, nous avons prétraité l'ensemble de données pour supprimer les lignes avec du contenu vide, réduisant ainsi les articles de presse à exactement 2 586. La figure 1 donne un aperçu du processus de collecte des données générées par l'homme.

Pour le texte généré par la machine, nous avons utilisé le modèle flash Gemini-2.0, via Google AI Studio, pour générer automatiquement les articles de presse haoussa correspondants en fonction de chacun des titres d'article dans le texte généré par l'homme. L'ensemble de données se compose de titres, de contenu et d'un nombre de mots pour chaque article afin que la longueur du texte de l'article généré soit proche ou égale à l'article réel. Pour produire les articles générés par machine, nous avons traité le jeu de données par lots de 10 et vérifié si le texte généré par machine existait et initié des valeurs manquantes si nécessaire. Pour chaque lot, le modèle a généré des articles complets à partir des titres, et après chaque lot, la progression a été enregistrée afin de ne pas perdre de données, et un délai de 10 secondes a été ajouté entre les lots pour éviter de dépasser les limites API. Ce processus itératif a continué jusqu'à ce que des articles générés par la machine soient créés pour tous les titres.

## Traitement des données

Les données recueillies, en particulier les données générées par l'homme, étaient bruyantes, contenant de nombreux doublons, du contenu en anglais et d'autres symboles de langage de balisage. De plus, certaines lignes dans les données générées ont produit un message d'erreur, tandis que d'autres incluaient des titres nécessitant un nettoyage. Nous avons identifié et supprimé tout contenu non désiré, y compris les URLs, dans les deux jeux de données avant de les fusionner en un seul fichier pour assurer un entraînement efficace de notre modèle de détection.

Analyse des sous-domaines Afin d'obtenir une vue plus claire de notre ensemble de données, nous avons effectué une analyse de la manière dont les articles sont répartis dans différents sous-domaines d'actualités. L'objectif était de voir comment le contenu est distribué en termes de catégories telles que la politique, la santé, les sports, les affaires, le divertissement, la religion et la technologie. Le tableau 3 montre la distribution des articles de presse dans différents sous-domaines de l'ensemble de données.

L'ensemble de données est dominé par le contenu politique, qui représente plus de la moitié, soit 53,5 % du total des articles. Les catégories telles que la santé, 10,4% et le sport, 9,7% ont une représentation modérée, tandis que l'économie, 8,8%, le divertissement, 7,9%, la religion, 5,2% et la technologie, 4,5% sont moins représentées dans le jeu de données.

Partitions des données et évitement de la contamination Pour garantir une évaluation robuste, nous avons divisé le jeu de données en ensembles d'entraînement (80 %), de validation (10 %) et de test (10 %), sans chevauchement des titres d'actualité entre les partitions. Chaque titre d'actualité (et ses articles associés générés par l'homme et par la machine) a été regroupé et attribué à une seule partition pour éviter la contamination. Cela garantit que le modèle ne rencontre pas de contenu sémantiquement similaire dans les phases d'entraînement et d'évaluation. L’ensemble de données se compose de 5172 échantillons (2586 générés par des humains et 2586 générés par des machines), correspondant à 2586 titres uniques. Ceux-ci ont été divisés en 2068 titres d'actualité (4136 échantillons) pour l'entraînement, 258 titres d'actualité (516 échantillons) pour la validation et 260 titres d'actualité (520 échantillons) pour les tests.

## 4 Configuration des expériences

Pour nos expériences, nous avons utilisé quatre modèles de langage pré-entraînés de type transformeur centrés sur l'Afrique : trois multilingues et un monolingue. Ces modèles ont été sélectionnés en raison de leur optimisation préalable pour les langues africaines, y compris le haoussa. Les modèles sont AfriTeVa (Jude Ogundepo et al., 2022), AfroXLMR-76L (Adelani et al., 2023), AfroXLMR (Alabi et al., 2022), et AfriBERTa (Ogueji et al., 2021), respectivement. Chaque modèle de langage pré-entraîné a été ajusté sur notre ensemble de données construit en l'entraînant pendant 3 époques. Les modèles ont été optimisés avec AdamW, avec un taux d'apprentissage de 1e-5, une taille de lot de 8, et une longueur de séquence maximale de 512, avec une évaluation effectuée après chaque époque. Le tableau 4 montre les combinaisons d'hyperparamètres utilisées pour entraîner les quatre modèles. Les expériences ont été réalisées à l'aide de PyTorch et de Hugging Face Transformers. Une fois terminé, chaque modèle et tokenizer affiné a été enregistré et envoyé au Hugging Face Hub.

p04-01.png

Tableau 1: Exemples d'entrées de notre ensemble de données Hausa générées par l'homme et la machine

p04-02.png

Tableau 2: Statistiques de l'ensemble de données utilisé dans la détection de texte généré par machine Hausa.

p04-03.png

Tableau 3 : Répartition des articles de presse à travers différents sous-domaines.

## 5 Résultats et discussion

## 5.1 Résultats

Le tableau 5 montre les performances des modèles affinés. Les bonnes performances des modèles indiquent leurs capacités à distinguer entre les textes d'actualités générés par des machines et ceux générés par des humains, écrits en langue haoussa. Cohérent dans de nombreuses tâches en aval, AfroXLMR a obtenu les meilleures performances, avec une exactitude de 0,9923 et un score F1 de 0,9921. Cela est suivi par AfriTeVa et AfriBERTa avec une exactitude de 0,9884 et 0,9807 et un score F1 de 0,9881 et 0,9805, respectivement, tandis qu'AfroXLMR-76L a eu la performance la plus faible avec une exactitude de 0,9672 et un score F1 de 0,9674. Cependant, la performance globale indique que tous les modèles développés sont très capables de détecter les textes qui sont automatiquement générés à partir d'articles de presse écrits par des humains.

p05-01.png

Tableau 4: Hyperparamètres utilisés pour l'entraînement des modèles de langage pré-entraînés.

## 5.2 Discussion

Les résultats de nos expériences révèlent l'efficacité des modèles de langage pré-entraînés pour détecter les textes générés par des humains (HGTs) et les textes générés par des machines (MGTs) dans la langue haoussa. AfroXLMR, le modèle le plus performant, a atteint une exactitude de 99,23 % sur l'ensemble de test et un score F1 de 99,21 %, indiquant son efficacité pour identifier les origines des textes avec une classification erronée minimale. Cela suggère que les modèles de langage pré-entraînés multilingues optimisés pour les langues africaines peuvent être finement ajustés efficacement pour des tâches de langues à faibles ressources telles que la détection de la MGT. Par rapport aux trois autres modèles, AfriTeVa, AfriBERTa et AfroXLMR-76L ont montré différents niveaux de performance. AfriTeVa a obtenu une exactitude de 98,84 % sur l'ensemble de test, suivie de AfriBERTa avec une exactitude de 98,07 % sur l'ensemble de test et enfin AfroXLMR-76L a obtenu l'exactitude la plus faible de 96,72 % sur l'ensemble de test. Cette différence peut être due à l'architecture du modèle, aux données de pré-entraînement et aux méthodes d'optimisation.

## 6 Conclusion et travaux futurs

Dans cet article, nous présentons le premier effort à grande échelle pour développer un détecteur capable de distinguer entre le texte généré par l'homme (HGT) et le texte généré par la machine (MGT) dans la langue Hausa. L'étude se compose de deux parties principales. Tout d’abord, nous avons créé un ensemble de données composé à la fois de données générées par l’homme et par la machine. Ensuite, nous avons développé et évalué les détecteurs en affinant quatre modèles linguistiques pré-entraînés centrés sur l'Afrique sur l'ensemble de données. Les modèles sont AfriTeVa, AfriBERTa, AfroXLMR et AfroXLMR-76L. Nous avons entraîné les modèles plusieurs fois pour optimiser les hyperparamètres et améliorer les performances. Les résultats expérimentaux ont révélé l'efficacité des modèles proposés, AfroXLMR surpassant les autres modèles, atteignant une exactitude de 99,23 % et un score F1 de 99,21 %.

p05-02.png

Tableau 5 : Résultats et performance des modèles ajustés. Le modèle le plus performant est mis en évidence en caractères gras.

Cette étude ne fait pas seulement progresser la détection des textes générés par des humains et des textes générés par des machines dans une langue à ressources limitées comme le haoussa, mais montre également que les modèles multilingues optimisés pour les langues africaines peuvent être efficacement adaptés pour détecter les textes générés par des machines dans les langues à ressources limitées. Le soutien aux langues à ressources limitées s'améliore continuellement à travers divers grands modèles de langage (LLMs). Par conséquent, une détection efficace est importante pour prévenir la propagation de la désinformation et de la mésinformation, qui sont souvent facilitées par ces modèles. Nous anticipons que cette étude offrira une évaluation complète des capacités de détection et enrichira le débat académique en cours sur l'identification du contenu généré par les modèles de langage, en particulier dans les langues sous-représentées.

Pour les recherches futures, nous visons à étendre l'ensemble de données à divers domaines au-delà des articles de presse tels que les publications sur les médias sociaux, la rédaction académique et les livres, ainsi qu'à augmenter la taille de l'ensemble de données pour une meilleure généralisation du modèle. Deuxièmement, nous visons à créer des cadres de détection en temps réel à utiliser sur les plateformes numériques pour aider à atténuer la propagation de la désinformation induite par l’IA. Troisièmement, explorer l'utilisation des GPT et d'autres grands modèles de langage pour identifier les textes en haoussa générés par machine. En utilisant ces modèles, avec leur connaissance de haut niveau de la langue et du contexte, la précision de la détection pourrait être améliorée. Enfin, pour étendre les capacités de détection à d’autres langues africaines à faibles ressources, de futures recherches pourraient explorer l’apprentissage par transfert linguistique.

## 7 Limites

Notre étude comporte aussi quelques limites. Tout d’abord, nous nous sommes concentrés sur un seul domaine lors de la création de notre ensemble de données, à savoir les articles de presse. L'entraînement a été limité à trois époques, et une petite taille de lot de 8 à travers tous les modèles, ce qui peut avoir un impact sur la performance des modèles. Une autre limitation est que les textes générés par machine ont été créés en utilisant uniquement le modèle Gemini-2.0-flash. Bien que ce modèle soit performant, le fait de s'appuyer uniquement sur une seule source peut limiter la diversité stylistique des textes générés.

## Remerciements

Nous remercions la communauté HausaNLP pour avoir généreusement fourni l'accès à la version Premium GPU de Google Colab, améliorant ainsi considérablement l'efficacité d'apprentissage de notre modèle et soutenant cette recherche.

## Notes

1 https://github.com/TheBangis/hausa_corpus

## Références

Fatima Muhammad Adam, Abubakar Yakubu Zandam, and Isa Inuwa-Dutse. 2023. Detection of offensive and threatening online content in a low resource language. arXiv preprint arXiv:2311.10541.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O Alabi, Yanke Mao, Haonan Gao, and Annie En-Shiun Lee. 2023. Sib-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. arXiv preprint arXiv:2309.07445.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hamed Alshammari. 2024. AI-Generated Text Detector for Arabic Language. Ph.D. thesis, University of Bridgeport.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2020. Aragpt2: Pre-trained transformer for arabic language generation. arXiv preprint arXiv:2012.15520.

Sumanth Dathathri, Andrea Madotto, Janice Lan, Jane Hung, Eric Frank, Piero Molino, Jason Yosinski, and

Rosanne Liu. 2019. Plug and play language models: A simple approach to controlled text generation. arXiv preprint arXiv:1912.02164.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 conference of the North American chapter of the association for computational linguistics: human language technologies, volume 1 (long and short papers), pages 4171–4186.

Sebastian Gehrmann, Hendrik Strobelt, and Alexander M Rush. 2019. Gltr: Statistical detection and visualization of generated text. arXiv preprint arXiv:1906.04043.

Isa Inuwa-Dutse. 2021. The first large scale collection of diverse hausa language datasets. arXiv preprint arXiv:2102.06991.

Daphne Ippolito, Daniel Duckworth, Chris Callison-Burch, and Douglas Eck. 2019. Automatic detection of generated text is easiest when humans are fooled. arXiv preprint arXiv:1911.00650.

P J Jaggar. 2006. Hausa. Elsevier Ltd, pages 222–225.

Urwah Jawaid, Rudra Roy, Pritam Pal, Srijani Debnath, Dipankar Das, and Sivaji Bandyopadhyay. 2024. Human vs machine: An automated machine-generated text detection approach. In Proceedings of the 21st International Conference on Natural Language Processing (ICON), pages 215–223.

Jiazhou Ji, Ruizhe Li, Shujun Li, Jie Guo, Weidong Qiu, Zheng Huang, Chiyu Chen, Xiaoyu Jiang, and Xinru Lu. 2024. Detecting machine-generated texts: Not just" ai vs humans" and explainability is complicated. arXiv preprint arXiv:2406.18259.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692.

Sandra Mitrović, Davide Andreoletti, and Omran Ayoub. 2023. Chatgpt or human? detect and explain. explaining decisions of machine learning model for detecting short chatgpt-generated text. arXiv preprint arXiv:2301.13852.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Yuxia Wang, Jonibek Mansurov, Petar Ivanov, Jinyan Su, Artem Shelmanov, Akim Tsvigun, Chenxi Whitehouse, Osama Mohammed Afzal, Tarek Mahmoud, Toru Sasaki, et al. 2023. M4: Multi-generator, multi-domain, and multi-lingual black-box machine-generated text detection. arXiv preprint arXiv:2305.14902.

Yaqi Xie, Anjali Rawal, Yujing Cen, Dixuan Zhao, Sunil K Narang, and Shanu Sushmita. 2024. Mugc: Machine generated versus user generated content detection. arXiv preprint arXiv:2403.19725.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending against neural fake news. Advances in neural information processing systems, 32.
