> Machine translation (fr) of "Enhancing Transformer Models for Igbo Language Processing: A Critical Comparative Study" by Anthony Soronnadi, Olubayo Adekanmbi, Chinazo Anebelundu, David Ifeoluwa Adelani, https://openreview.net/forum?id=OmCAN790Qj, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AMÉLIORATION DE MODÈLES DE TRANSFORMEUR POUR LE TRAITEMENT DE LANGUE IGBO:UNE ÉTUDE COMPARATIVE CRITIQUE

Anthony Soronnadi, Olubayo Adekanmbi, Chinazo Anebelundu, David Ifeoluwa Adelani

**Affiliations**  
Anthony Soronnadi, Olubayo Adekanmbi & Chinazo Anebelundu  
Data Scientists Network  
  
David Ifeoluwa Adelani  
University College London  


## RÉSUMÉ

Ce document rend compte d'une enquête en cours visant à examiner et à optimiser les modèles Transformer pour le traitement de la langue africaine Igbo, qui a des ressources limitées. Créer un modèle de langage efficace est essentiel pour améliorer les applications de TALN dans ce contexte, compte tenu des défis spécifiques posés par la structure morphologique riche de l'Igbo, son système tonal et la disponibilité limitée de ressources numériques. Afin d'étudier l'adaptation et l'optimisation des modèles Transformer et d'améliorer les modèles pour le traitement de la langue Igbo, ce travail adopte une approche de comparaison critique. Les premiers efforts se sont concentrés sur le développement d'un modèle RoBERTa pré-entraîné sur un corpus de texte Igbo propre et sur l'évaluation de ses performances sur des tâches en aval telles que la reconnaissance d'entités nommées, la classification de textes et l'analyse de sentiments. Dans nos évaluations sur les tâches de TALN mentionnées ci-dessus, IgboBERTa démontre des performances compétitives ou supérieures par rapport à des modèles plus grands tels que XLM-R-large, XLM-R-base, AfriBERTa et AfroXLMR-base, en particulier lorsqu'on considère son efficacité en raison de sa taille plus petite de seulement 83,4 millions de paramètres. Cette efficacité rend IgboBERTa particulièrement attrayant pour les environnements à ressources limitées communs aux applications de TALN africaines.

Introduction Des progrès importants ont été réalisés dans le traitement du langage naturel (NLP) au cours des dernières années, principalement grâce au développement et à la mise en œuvre de modèles Transformer, qui ont transformé la façon dont les machines comprennent et produisent les langues humaines (Vaswani et al., 2017). Mais tous n'ont pas bénéficié de manière égale de ces avancées technologiques, les langues disposant de nombreuses ressources numériques ayant connu les progrès les plus importants. S’adressant à des millions de personnes au Nigeria et au-delà, la langue igbo se distingue nettement en tant que langue disposant de moins de ressources et n’ayant pas entièrement bénéficié des avancées les plus récentes en matière de TALN (Warstadt et al., 2020). La création de modèles linguistiques efficaces présente des défis particuliers car l'igbo est une langue complexe et qu'il existe peu de ressources numériques. Cette différence souligne la nécessité de personnaliser la technologie NLP pour répondre aux exigences et aux caractéristiques uniques des langues disposant de moins de ressources.

Des initiatives similaires ont été entreprises pour améliorer les ressources de TAL pour l'igbo, une langue aux actifs numériques limités. Par exemple, une étude de Chukwuneke et al (2022) présente le développement d’un ensemble de données de reconnaissance d’entités nommées en igbo (NER) et l’expérimentation de modèles IgboNER. Elle ne fournit notamment pas de modèles accessibles au public pour une évaluation communautaire Chukwuneke et al. (2022). Notre travail complète ces efforts en détaillant non seulement le développement d'un modèle de langage Igbo, mais aussi en assurant la disponibilité de nos modèles et ensembles de données au public sur Hugging Face et GitHub. Cette approche souligne l'importance de la transparence et de la reproductibilité dans la recherche, permettant des contributions plus larges au TAL igbo et à l'avancement de la technologie pour les langues sous-dotées.

p02-01.png

Tableau 1 : Aperçu des ensembles de données et de leurs tâches

Notre recherche vise à évaluer et améliorer les modèles Transformer pour le traitement de la langue Igbo afin de combler ce fossé. L'utilisation de modèles Transformer, comme RoBERTa (Liu et al., 2019), est encouragée par leurs capacités de pointe dans diverses tâches de traitement automatique du langage naturel pour les langues bien dotées en ressources. Cette étude utilise une méthodologie de comparaison critique pour examiner les stratégies d'optimisation de ces modèles ainsi que pour évaluer leur capacité d'adaptation à la culture Igbo. Afin de donner aux locuteurs de l'Igbo un pouvoir numérique, nous voulons combler le fossé technologique en créant un modèle de langue Igbo robuste qui peut permettre une large gamme d'applications de traitement automatique du langage naturel.

Nous avons concentré nos premiers efforts sur l'évaluation de l'adaptabilité et de la performance du modèle RoBERTa sur des tâches importantes de TAL, telles que la reconnaissance d'entités nommées, la catégorisation de textes et la traduction spécifique à l'Igbo. Les résultats préliminaires montrent des améliorations notables des performances du modèle. Cette étude décrit l'approche utilisée pour effectuer ces changements, les difficultés rencontrées dans l'obtention et la préparation des ensembles de données en langue igbo, et les implications de nos résultats pour l'utilisation du TALN dans des situations linguistiques moins riches en ressources à l'avenir.

Ensemble de données pré-entraîné Notre processus de collecte de données a combiné le scraping web automatisé avec une revue et une curation manuelles aléatoires. Pour assurer la qualité et la diversité de l'ensemble de données, un filtrage de qualité heuristique et une déduplication rigoureuse de Zhao et al. (2023) ont été appliqués, ce qui nous a permis de n'inclure que des textes de haute qualité. Ce processus rigoureux sous-tend le matériel d'apprentissage amélioré pour le modèle, assurant une base qui reflète la richesse de la langue Igbo.

L'adaptation d'un tokeniseur BPE (Byte-Pair Encoding) personnalisé, spécialement développé pour notre corpus Igbo avec une taille de vocabulaire de 52000, a été cruciale pour aborder la structure agglutinative unique et la profondeur morphologique de la langue. Ce tokeniseur joue un rôle crucial dans la minimisation des tokens hors vocabulaire (OOV), assurant une meilleure représentation nuancée des caractéristiques de la langue Igbo pour les tâches de TALN.

Notre corpus de pré-entraînement, totalisant 252 millions de jetons, a été méticuleusement compilé à partir de diverses sources, notamment des articles Igbo du BBC récupérés sur le web, des publications des Témoins de Jéhovah, des manuels scolaires, et le corpus de traduction automatique NLLB (NLLB-Team et al., 2022). Cette stratégie de compilation variée assure une représentation linguistique complète, couvrant un large éventail de sujets et de styles allant de l'Igbo formel à l'Igbo conversationnel.

Architecture de pré-entraînement Le modèle RoBERTa, pré-entraîné avec un objectif de modélisation de langage masqué et masquant 15% de l'ensemble de données, a été optimisé pour la langue igbo. Il présente une architecture avec 6 couches Transformer, 12 têtes d'attention par couche, une taille de vocabulaire de 52 000 avec des embeddings de position maximale de 514, et 83 millions de paramètres. Cette configuration permet un traitement efficace et un apprentissage profond des nuances linguistiques de l'igbo, assurant une compréhension précise de la langue.

Tâches et jeux de données en aval Pour les tâches NLP en aval, nous avons utilisé MasakhanaNER 2.0 (Adelani et al., 2022) pour la reconnaissance d'entités nommées, MasakhaNEWS (Adelani et al., 2023) pour la classification de texte, et AfriSenti (Muhammad et al., 2023) pour l'analyse de sentiment, comme le montre le Tableau 1, assurant une évaluation complète à travers diverses applications NLP.

Configuration expérimentale et technique Pour notre configuration expérimentale, nous avons utilisé 2 GPUs NVIDIA A10, et nous avons pré-entraîné le modèle RoBERTa avec 84 millions de paramètres sur la langue igbo, en employant PyTorch et la bibliothèque Transformers. L'entraînement a impliqué un corpus igbo personnalisé avec un prétraitement adapté et un taux d'apprentissage dynamique (1e-4). Le modèle IgboBERTa pré-entraîné est accessible sur Hugging Face à https://huggingface.co/DSNResearch/IgboBERTa. Pour plus de détails sur l'ajustement fin d'IgboBERTa, veuillez visiter le dépôt GitHub du projet à https://github.com/DataScienceNigeria/IgboBERTa.

p03-01.png

Tableau 2: Comparaison des résultats d’IgboBERTa avec les modèles de langage masqué précédents. Nous avons obtenu des résultats de référence à partir des articles de MasakhaNER 2.0, MasakhaNEWS et AfriSenti. Tous les modèles sauf XLM-R ont vu Igbo pendant le pré-entraînement. Les résultats d’IgboBERTa ont été générés avec une moyenne de 5 exécutions pour chaque tâche avec des graines différentes pour chaque exécution.

Le modèle IgboBERTa a démontré des performances exceptionnelles sur ses tâches respectives, avec un point fort particulier concernant son efficacité lorsqu'il est évalué en utilisant le score F1 comme métrique. Pour la classification de texte, l'IgboBERTa, avec une taille de modèle de 83M paramètres, a obtenu un score F1 de 89,3 sur le jeu de données de classification de sujets MasakhaNEWS. Cette performance dépasse plusieurs modèles plus grands et remarquables sur le même ensemble de données de classification MasakhaNEWS, y compris XLM-R-large (550M) avec un score F1 de 84,2, XLM-R-base (270M) avec 82,5, AfriBERTa (127M) avec 87,3. Cependant, il est légèrement dépassé par AfroXLMR-base (270M), qui a obtenu un score de 90,7. IgboBERTa a également surperformé AfriBERTa-large, XLM-R-base, AfroXLMR-base et XLMR Large sur les données MasakhaNEWS (voir tableau 2).

De même, le modèle IgboBERTa s'est distingué dans la tâche de reconnaissance d'entités nommées, obtenant un score F1 global de 86,5 sur le jeu de données MasakhaNER 2.0, ce qui est très proche des performances de modèles comme AfroXLM-R-large (score F1 de 89,6) compte tenu de la taille des deux modèles. Grâce à notre travail, nous renforçons l'idée que des données de qualité sont d'une grande importance dans l'entraînement des modèles d'IA. La comparaison souligne l'efficacité et l'efficience d'IgboBERTa dans la compréhension de la langue igbo, démontrant sa supériorité sur des modèles deux fois plus grands.

## REMERCIEMENTS

Ce travail a été soutenu en partie par des crédits Oracle Cloud et des ressources connexes fournies par Oracle.

## Notes

1 https://huggingface.co/DSNResearch/IgboBERTa

2 https://github.com/DataScienceNigeria/IgboBERTa

## RÉFÉRENCES

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391, 2022.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure FP Dossou, Akintunde Oladipo, Doreen Nixdorf, et al. Masakhanews: News topic classification for african languages. arXiv preprint arXiv:2304.09972, 2023.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Chiamaka Chukwuneke, Ignatius Ezeani, Paul Rayson, and Mahmoud El-Haj. Igbobert models: Building and training transformer models for the igbo language. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 5114–5122, 2022.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Dan Jurafsky, Joyce Chai, Natalie Schluter, and Joel Tetreault (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692, 2019.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. Afrisenti: A twitter sentiment analysis benchmark for african languages. arXiv preprint arXiv:2302.08956, 2023.

NLLB-Team, Marta Ruiz Costa-jussà, James Cross, Onur cCelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Alison Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon L. Spruit, C. Tran, Pierre Yves Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzm'an, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672, 2022. URL https://api.semanticscholar.org/CorpusID:250425961.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Duygu Ataman, Alexandra Birch, Alexis Conneau, Orhan Firat, Sebastian Ruder, and Gozde Gul Sahin (eds.), Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. Advances in neural information processing systems, 30, 2017.

Alex Warstadt, Yian Zhang, Haau-Sing Li, Haokun Liu, and Samuel R Bowman. Learning which features matter: Roberta acquires a preference for linguistic generalizations (eventually). arXiv preprint arXiv:2010.05358, 2020.

Wayne Xin Zhao, Kun Zhou, Junyi Li, Tianyi Tang, Xiaolei Wang, Yupeng Hou, Yingqian Min, Beichen Zhang, Junjie Zhang, Zican Dong, et al. A survey of large language models. arXiv preprint arXiv:2303.18223, 2023.
