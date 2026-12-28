> Machine translation (fr) of "Developing a Code-Mixed Sentiment Analysis Dataset of Xitsonga-English Music Reviews" by Blessing Nkuna, Thipe I Modipa, Simon P. Ramalepe, https://upjournals.up.ac.za/index.php/dhasa/article/view/5022, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Développement d'un jeu de données d'analyse de sentiments en code-mixing Xitsonga-anglais de critiques musicales

Blessing Nkuna, Thipe I Modipa, Simon P. Ramalepe

**Affiliations**  
Blessing Nkuna  
Computer Science Department, University of Limpopo,  
Sovenga 0727, South Africa  
  
Thipe I Modipa  
Computer Science Department,  
University of Limpopo, Sovenga 0727, South Africa  
Center for Artificial Intelligence Research (CAIR),  
South Africa  
  
Simon P. Ramalepe  
Computer Science Department,  
University of Limpopo, Sovenga 0727, South Africa  
University of Limpopo  


## Résumé

L'analyse de sentiments est le processus de classification des émotions du texte comme positives, négatives ou neutres. L'analyse de sentiments en code-mixing fait référence à la classification des sentiments du texte qui contient deux langues ou plus. Il existe peu d'études développées pour l'analyse de sentiments sur les langues sud-africaines en code-mixing et cela est dû à l'absence de jeu de données annoté. Le but de l'étude était de collecter des données textuelles en code-mixing pour la paire de langues xitsonga-anglais. L'étude a collecté des commentaires en code-mixing xitsonga-anglais pour des critiques musicales à partir d'une chaîne YouTube. Après la collecte des données, une tokenisation utilisant une bibliothèque python appelée natural language toolkit a été effectuée. Par la suite, nous avons analysé les commentaires pour la présence de code-mixing. Les données en code-mixing xitsonga-anglais collectées seraient adaptées pour construire un modèle d'analyse de sentiments.

## Mots-clés

en mélange de codes, analyse de sentiments, langue xitsonga-anglais

## 1 Introduction

Le xitsonga est l'une des 12 langues officielles d'Afrique du Sud, avec une population de 2,2 millions de locuteurs du xitsonga (Alexander, 2023). Dans le sud-est de l'Afrique australe, le Xitsonga est dispersé sur une vaste zone. Il est également largement parlé au Zimbabwe et dans le sud du Mozambique et est connu sous le nom de Xichangana. Les locuteurs de cette langue ont tendance à la mélanger avec la langue anglaise dans leur conversation quotidienne ou lorsqu'ils expriment leurs opinions (Zerbian, 2007).

L'analyse des sentiments est une technique de traitement du langage naturel qui surveille les discussions en ligne d'une organisation sur sa marque, ses produits et ses services en extrayant des informations du contenu du matériel source (Chakravarthi et coll., 2021). Historiquement, les organisations ont utilisé l'analyse de sentiments pour déterminer les sentiments des clients sur les produits à l'aide des avis sur les produits. Cependant, ces dernières années, l'analyse de sentiments s'est étendue pour inclure les textes des médias sociaux (Mäntylä et al., 2018). L'analyse du sentiment peut être effectuée sur des avis monolingues ou sur des avis à code mixte.

Une phrase unique qui combine deux langues différentes est appelée une phrase à code mixte (Chandu et coll., 2018). Le mélange de codes a gagné en popularité parmi les utilisateurs des médias sociaux pour utiliser plus d’une langue. Il a été plus courant pour les études existantes d'analyser les sentiments à partir de données monolingues plutôt que de données textuelles de langues mélangées (Srinivasan et Subalalitha, 2021). Les données monolingues font référence aux données qui contiennent une seule langue.

Une étude de Prabhu et al. (2013) montre que, en raison de l'absence de jeux de données annotés appropriés, les recherches menées sur l'analyse de sentiments en code-mixing ont été minimales. Dans une autre étude, Dutta et al. (2021) ont mentionné que les modèles d'analyse de sentiments pour les messages, les tweets ou les avis dans plus d'une langue, tels que l'anglais-hindi, l'anglais-chinois, l'anglais-tamoul ou le xitsonga-anglais, sont moins développés. Les modèles d’analyse de sentiment existants se concentrent davantage sur l’anglais monolingue que sur les langues à code mixte.

À notre connaissance, seule une étude de Muhammad et al. (2023) a proposé un modèle d'analyse de sentiments pour un jeu de données en mélange de codes Xitsonga-Anglais. Ils ont développé un modèle d'analyse de sentiments pour la langue Xitsonga, parlée au Mozambique. Dans leur étude, les auteurs ont proposé une expérience de référence, qui a pris en compte trois scénarios : (1) des modèles de référence monolingues basés sur des modèles de langage pré-entraînés multilingues pour 12 langues AfriSenti avec des données d'entraînement ; (2) un entraînement multilingue de toutes les 12 langues ; et (3) un transfert zero-shot à partir de l'une des 12 langues. Ils ont également développé un corpus d’analyse de sentiment à code mixte pour 13 autres langues africaines différentes, notamment l’amharique, l’arabe algérien, le haoussa, l’igbo, le kinyarwanda, l’arabe marocain, le portugais mozambicain, le pidgin nigérian, l’oromo, le swahili, le tigréen, le twi et le yorùbá. Ils ont utilisé Twitter Academic API pour collecter l'ensemble de données Twitter. L'objectif de l'étude de recherche est de recueillir des données textuelles à code mixte pour la paire de langues Xitsonga-anglais pour le développement d'un modèle d'analyse du sentiment.

Cet article est organisé comme suit, la section 2 discute des travaux connexes de l'étude. Dans la section 3, nous examinons la méthodologie. La section 4, discute des résultats et de l'analyse. Enfin, la conclusion suit dans la section 5.

## 2 Travaux connexes

À mesure que l'analyse de sentiments progresse, elle fait face au défi des données annotées en mélange de codes limitées (Choudhary et al., 2018). L'utilisation de langues en mélange de codes dans les médias sociaux s'est considérablement étendue en raison de sa popularité croissante. Les classificateurs d’analyse du sentiment pour les données à code mixte deviennent une nécessité puisque des modèles d’analyse du sentiment pour les données monolingues existent et que ces classificateurs ne peuvent pas être utilisés efficacement pour les données à code mixte (Chakravarthi et al., 2020).

Mabokela et Schlippe (2022) ont présenté le premier corpus SAfriSenti comprenant l'anglais, le sepedi et le setswana. Plus de quarante mille tweets des trois langues ont été recueillis, dont 36,6% étaient mixtes. À la suite de ce travail, ils ont créé des lexiques de sentiments pour le sepédi et le setswana, qui sont intégrés dans des étiqueteurs de sentiments par le biais de morphèmes indiquant la classe de sentiment. Cette étude n'a pas construit de modèles pour l'entraînement et la mise à l'essai de son ensemble de données, ni évalué son rendement puisqu'aucun modèle n'a été développé.

Mandal et coll. (2018) ont mené une étude axée sur la collecte d’un corpus à code mixte pour l’analyse du sentiment dans les langues bengali et anglais. Ils ont collecté 600 phrases en mélange de codes. Les données ont été collectées sur Twitter en utilisant l'API de streaming public. Des mots bengalis positifs et négatifs couramment utilisés ont été utilisés comme mots-clés. Ils ont ensuite filtré et nettoyé les données et effectué une classification de polarité. Les polarités ont été validées en utilisant Bengali SentiWordNet. Afin d'annoter les langues et les balises de sentiment, ils ont développé un système qui aide à l'annotation de base. Ils ont développé deux systèmes, l'un pour le marquage de la langue et l'autre pour le marquage des sentiments; pour le marquage de la langue, ils ont utilisé un module en deux étapes en combinant des modules basés sur le lexique avec un module d'apprentissage supervisé et pour le marquage des sentiments, ils ont utilisé un système hybride pour la classification des sentiments. Ils ont découvert que la majorité des tweets dans les ensembles d'entraînement et de test incluent relativement peu de données neutres. Ils ont également constaté que l'étiqueteur de langues a mieux performé que l'étiqueteur de sentiments.

Sabri et al. (2021) ont collecté, étiqueté et créé un corpus pour les tweets en persan-anglais à code mélangé. Ils ont ensuite introduit un modèle qui utilise les plongements pré-entraînés de BERT et les modèles de traduction pour apprendre automatiquement la polarité des tweets. Ils ont collecté 3640 tweets avec une polarité étiquetée, leurs tweets ont été collectés en utilisant une API Twitter. Ils ont créé une représentation vectorielle de l’entrée textuelle afin de pouvoir adapter les données à un modèle d’apprentissage automatique. Pour ce faire, ils ont utilisé ces trois étapes : (1) Trouver les mots non-Persans dans la phrase, (2) traduire les mots non-Persans en utilisant un outil automatique appelé Yandex, (3) créer un plongement pour les données textuelles en utilisant le modèle BERT multilingue pré-entraîné. Ils ont introduit les données dans un modèle d'ensemble composé de trois réseaux de mémoire bidirectionnelle à long terme et à court terme (BiLSTM) et l'ont comparé à Bayes naïf et à la forêt aléatoire. Le modèle d'ensemble a surpassé les deux autres modèles.

Patra et coll. (2018) ont présenté une étude sur l’analyse du sentiment de paires de données à code mixte hindi-anglais et bengali-anglais collectées sur des plateformes de médias sociaux. L'API Twitter a été utilisée pour collecter des données en mélange de codes en bengali et en hindi à partir de Twitter. Les systèmes de référence ont été développés en assignant aléatoirement des valeurs de sentiment ; ils ont utilisé les plongements lexicaux Glove, les scores TF-IDF de n-grammes de mots, un modèle basé sur un lexique de sentiments, une machine à vecteurs de support, une classification naïve bayésienne, une matrice de termes de document, des réseaux de neurones convolutifs, un BiLSTM. Les métriques d'évaluation précision, rappel et f-score ont été utilisées. La découverte a été que certains modèles d'apprentissage profond sont efficaces pour de nombreuses tâches de TALN et que le modèle basé sur les n-grammes a obtenu de meilleurs résultats pour le score F1.

Singh et al. (2018) ont présenté un jeu de données unique de tweets en anglais-hindi mixtes, étiquetés par langue et par POS. L'étude a discuté d'un modèle d'étiquetage POS qui a été entraîné sur le jeu de données collecté. L'API de streaming de Twitter pour collecter les tweets a été utilisée. Pour l'annotation des données, deux locuteurs bilingues parlant couramment l'anglais et l'hindi ont annoté les tweets. Le modèle de marquage POS utilisant le champ aléatoire conditionnel (CRF) et les réseaux neuronaux récurrents LSTM a été développé. Les résultats ont montré que le CRF avait la meilleure performance.

Sabty et al. (2019) ont collecté et développé le premier corpus annoté à code mixte pour l’arabe et l’anglais. Ils ont ensuite développé des réseaux de neurones artificiels profonds et des plongements lexicaux pour le texte en mélange de code arabe-anglais. Les données utilisées dans l'étude ont été collectées à partir de trois sources différentes : (1) le corpus oral transcrit à travers des entretiens informels, (2) Twitter en utilisant l'API de flux, (3) le jeu de données ANERCorp arabe pour la reconnaissance d'entités nommées (NER) en traduisant certaines des données annotées existantes de NER en arabe. Ils ont chargé deux modèles de plongement lexical pour couvrir les deux langues puisque le corpus est multilingue. Dans leur étude, le modèle de plongement lexical arabe a été généré et chargé dans le système de NER, puis créé et sauvegardé en utilisant la technique word2Vec (W2V). L'algorithme W2V a utilisé le sac de mots continu, le skip-gram, et l'apprentissage profond en plus de ces techniques. Le modèle W2V a été entraîné à l'aide d'un ensemble de données indépendant de la presse arabe. Les systèmes développés ont obtenu un score F1 faible parce que les données d'entraînement ne contenaient qu'une des deux langues et que les données de test contenaient des phrases mixtes.

D’autres corpus à commutation de code ont été recueillis pour les langues sud-africaines (Ramalepe et coll., 2022; Modipa et coll., 2022). Cependant, ces corpus ne sont pas spécifiquement adaptés à l'analyse des sentiments. Les données ont été collectées pour des études de reconnaissance automatique de la parole et de génération automatique de texte. Les langues cibles étaient le Sepedi et l'anglais. Dans cette étude, nous visons à développer un corpus de code mixte Xitsonga-anglais. Le jeu de données développé sera utilisé pour entraîner un modèle d'analyse de sentiments pour la langue sud-africaine Xitsonga en utilisant la technique Long short-term memory.

## 3 Méthodologie

Dans cette section, nous discutons du processus utilisé pour collecter des commentaires musicaux en mélange de codes Xitsonga-Anglais depuis YouTube et de la manière dont les données ont été nettoyées et prétraitées. L’étude s’est concentrée sur les commentaires à code mixte, c’est-à-dire les commentaires qui sont un mélange de Xitsonga et d’anglais.

## 3.1 Collecte de données et nettoyage

Les commentaires ont été recueillis à partir d'une chaîne YouTube Xitsonga, la chaîne publie des chansons Xitsonga, des festivals de musique et des entrevues avec des artistes qui font la promotion de leur musique. Les commentaires ont été recueillis à l'aide d'un logiciel de grattage Web. Pour chaque publication musicale sur la chaîne, nous avons copié l'URL de cette publication, l'avons insérée dans le logiciel et avons extrait les commentaires. Pour s'assurer que les commentaires étaient en mélange de codes, nous avons manuellement passé en revue les commentaires collectés pour confirmer la présence de mélange de codes. L'étude a réussi à collecter 989 commentaires musicaux en mélange de codes xitsonga-anglais. L'étape suivante après la collecte des commentaires a été de nettoyer les commentaires ; cela incluait la suppression des nombres, des émoticônes, de la ponctuation, des mots vides et la transformation des lettres majuscules en minuscules.

Le tableau 1 démontre la structure globale des données. Nous présentons les commentaires après le processus de nettoyage. Il y a 12 144 mots qui composent 989 commentaires. La plupart des commentaires contiennent 6 mots; les données ont une moyenne de commentaires de 12,28, soit environ 12, les données ont également un écart-type élevé de 9,30, ce qui signifie que le nombre de mots dans les commentaires est dispersé par rapport à la moyenne. Le commentaire avec le plus grand nombre de mots a 85 mots et celui avec le moins en a 2.

Tableau 1 : Statistiques sommaires pour tous les commentaires

p04-01.png

## 3.2 Tokenisation

Le tableau 2 présente un résumé des commentaires tokenisés. Il montre les 5 premières entrées des commentaires tokenisés et le nombre de mots que contient chaque commentaire. Le processus de tokenisation a été réalisé avec la bibliothèque python appelée Natural Language Toolkit (NLTK).

Nous observons que le nombre de mots anglais dans les 5 premiers commentaires est en moyenne plus élevé que celui des mots xitsonga. Par exemple, dans les premiers commentaires, il y a 8 mots en anglais contre 2 mots en Xitsonga, et 5 mots en anglais contre 1 mot en Xitsonga dans l’avant-dernier commentaire.

Tableau 2: Commentaires tokenisés

p04-02.png

p04-03.png

## 4 Résultat et Analyse

Le tableau 3 montre les statistiques sommaires des mots Xitsonga dans l'ensemble de données collectées après l'étape de prétraitement. Il y a 8 506 mots Xitsonga dans le jeu de données. Nous avons compté le nombre de mots de chaque commentaire et avons constaté que le nombre minimum de mots en Xitsonga est de 1 et le nombre maximum de mots en Xitsonga est de 80. La plupart des commentaires contiennent 4 mots en Xitsonga. Le nombre moyen de mots en Xitsonga dans le jeu de données est de 8,6. Ces mots ont un écart-type élevé de 8,19, ce qui signifie que le nombre de mots en Xitsonga dans les commentaires est plus éloigné de la moyenne.

Le tableau 4 présente les statistiques sommaires des mots anglais. Il y a 3 638 mots anglais dans le jeu de données. Notre observation montre qu'il y a des commentaires avec un seul mot anglais et plusieurs mots Xitsonga. Le nombre maximum de mots dans les commentaires est de 34, et la plupart des commentaires contiennent 2 mots anglais. Le nombre moyen de mots anglais est de 3,68 avec un écart-type de 3,10, ce qui signifie que le nombre de mots anglais dans les commentaires est plus dispersé par rapport à la moyenne.

Tableau 3 : Statistiques récapitulatives pour les mots en xitsonga

p04-04.png

Le tableau 5 montre la fréquence des mots en Xitsonga et en anglais, la première entrée a une colonne appelée nombre de mots, avec la première entrée étant 1 et une fréquence de 166 pour l'anglais et 18 pour Xitsonga. Cette observation suggère qu’il y a 166 phrases qui ne contiennent qu’un seul mot en anglais et 18 commentaires qui ne contiennent qu’un seul mot en Xitsonga. Dans le cas de lignes avec zéro, cela signifiera qu'il n'y a aucune phrase qui contienne un certain nombre de mots pour l'une des langues, par exemple il n'y a aucun commentaire qui contienne 17 mots de xitsonga et il n'y a aucun commentaire qui contienne 39 mots d'anglais.

Le tableau 6 montre la fréquence de chaque mot dans l'ensemble de données. Il montre une partie des fréquences mais pas toutes. Par exemple, dans chaque commentaire, l'étude a compté le nombre de mots en Xitsonga et en anglais. Nous avons ensuite accumulé les commentaires avec le même nombre de mots ensemble, par exemple, avec la première entrée. Il y a 5 commentaires qui ne contiennent que 2 mots.

Tableau 4 : Statistiques récapitulatives pour les mots anglais

p05-01.png

Tableau 5 : Fréquence des mots en Xitsonga et en anglais dans un commentaire.

p05-02.png

Tableau 6 : Fréquence pour tous les commentaires

p05-03.png

La figure 1 montre le nombre de commentaires par rapport au nombre de mots. Le jeu de données est dominé par les commentaires de 7 et 10 mots de long. Les commentaires plus longs ne sont pas si nombreux. Encore une fois, la figure 2 montre le graphique de fréquence des mots en Xitsonga et en anglais. Les mots plus courts dominent dans l'ensemble de données pour les deux langues.

p05-04.png

Figure 1 : Graphique de fréquence de tous les commentaires

p06-01.png

Figure 2 : Graphique de fréquence des mots Xitsonga et des mots anglais

Tableau 7 : Mots les plus fréquents en Xitsonga et en anglais.

p06-02.png

Clé: P- Pronom, N- Nom, V- Verbe, C- Conjonction, PP- Préposition, A- Adjectif.

Le tableau 7 montre les 10 mots les plus utilisés dans l'ensemble de données pour les langues anglaise et xitsonga. Pour la langue Xitsonga, les mots les plus fréquents sont les prépositions tandis que pour la langue anglaise, les mots les plus fréquents sont les noms. De plus, l'occurrence des mots anglais est inférieure à 100, tandis que pour les mots xitsonga, l'occurrence la plus élevée est d'environ 200.

## 5 Conclusion

Les données qui ont été collectées conviennent à la construction d'un modèle d'analyse de sentiments en mélange de langues pour la paire de langues xitsonga-anglais. Le ratio moyen de code mixte suggère qu'il y a 9 mots de Xitsonga dans un commentaire de 12 mots et 3 mots anglais dans un commentaire de 12 mots; cela montre que plus d'utilisateurs préfèrent utiliser la langue Xitsonga plus que la langue anglaise dans un commentaire de code mixte. Pour les travaux futurs, l’étude recueillera même des commentaires monolingues pour l’anglais et le Xitsonga. L’étude encouragera d’autres recherches sur l’analyse des sentiments dans les langues sud-africaines à code mixte. L'ensemble de données recueillies convient à l'analyse du sentiment parce que les recherches existantes dans ce domaine manquent d'ensembles de données à code mixte suffisants.

## Références

Alexander, M 2023, 'The 11 languages of South Africa' https://southafrica-info.com/arts-culture/11-languages-south-africa/

Chakravarthi, BR, Priyadharshini, R, Muralidaran, V, Suryawanshi, S, Jose, N, Sherly, E & McCrae, JP 2020, 'Overview of the track on Sentiment Analysis for Dravidian Languages in Code-Mixed Text', ACM International Conference Proceeding Series, pp. 21–24.

Chakravarthi, BR, Priyadharshini, R, Thavareesan, S, Chinnappa, D, Thenmozhi, D, Sherly, E, McCrae, JP, Hande, A, Ponnusamy, R, Banerjee, S & Vasantharajan, C 2021, 'Findings of the Sentiment Analysis of Dravidian Languages in Code-Mixed Text', CEUR Workshop Proceedings, 3159, pp. 872–886.

Chandu, KR, Loginova, E, Gupta, V, Van Genabith, J, Neumann, G, Chinnakotla, MK, Nyberg, E & Black, AW 2018 'Code-Mixed Question Answering Challenge: Crowd-sourcing Data and Techniques', Proceedings of the Annual Meeting of the Association for Computational Linguistics, (Cm), pp. 29–38.

Choudhary, N, Singh, R, Bindlish, I. & Shrivastava, M 2018, 'Sentiment Analysis of Code-Mixed Languages leveraging Resource Rich Languages', Computational Linguistics and Intelligent Text Processing, pp 104-114.

Dutta, S, Agrawal, H & Roy, PK 2021, 'Sentiment Analysis on Multilingual Code-Mixed Kannada Language', CEUR Workshop Proceedings, 3159, pp. 908–918.

Mabokela, KR & Schlippe, T 2022, 'A Sentiment Corpus for South African Under-Resourced Languages in a Multilingual Context', 1st Annual Meeting of the ELRA/ISCA Special Interest Group on Under-Resourced Languages, SIGUL 2022 - held in conjunction with the International Conference on Language Resources and Evaluation, LREC 2022 - Proceedings, pp. 70–77.

Mandal, S, Mahata, SK & Das, D 2018, 'Preparing Bengali-English Code-Mixed Corpus for Sentiment Analysis of Indian Languages', Computation and Language [Preprint].

Mäntylä, MV, Graziotin, D & Kuutila, M 2018, 'The evolution of sentiment analysis—A review of research topics, venues, and top cited papers', Computer Science Review, 27, pp. 16–32.

Modipa, T. I., & Davel, M. H. 2022. 'Two sepedi-english code-switched speech corpora'. Language Resources and Evaluation, 56(3), 703-727.

Muhammad, SH, Abdulmumin, I, Ayele, AA, Ousidhoum, N, Adelani, DI, Yimam, SM, Ahmad, SI, Beloucif, M, Mohammad, S, Ruder, S, Hourrane, S, Brazdil, P, Ali, FDMA, Davis, D, Osei, S, Bello, BS, Ibrahim, F, Gwadabe, F, Rutunda, S, Belay, T, Messelle, WB, Balcha, HB, Chala, SA, Gebremichael, HT, Opoku, B, & Arthur, S 2023, 'AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages', Computation and Language [Preprint].

Patra, BG, Das, D & Das, A 2018, 'Sentiment Analysis of Code-Mixed Indian Languages: An Overview of SAIL_Code-Mixed Shared Task @ICON-2017', Computation and Language [Preprint].

Prabhu, A, Joshi, A, Shrivastava, M & Varma, V 2013, 'Towards Sub-Word Level Compositions for Sentiment Analysis of Hindi-English Code Mixed Text', International Conference on Computational Linguistics, pp. 2482-2491

Ramalepe, S., Modipa, T. I., & Davel, M. H. 2022. 'The Analysis of the Sepedi-English Code-switched Radio News Corpus'. Journal of the Digital Humanities Association of Southern Africa, 4(01).

Sabri, N, Edalat, A & Bahrak, B 2021, 'Sentiment Analysis of Persian-English Code-mixed Texts', 26th International Computer Conference, Computer Society of Iran, CSICC 2021 [Preprint].

Sabty, C, Elmahdy, M & Abdennadher, S 2019, 'Named Entity Recognition on Arabic-English Code-Mixed Data', Proceedings - 13th IEEE International Conference on Semantic Computing, ICSC 2019, pp. 93–97.

Singh, K, Sen, I & Kumaraguru, P 2018, 'A Twitter Corpus for Hindi-English Code Mixed POS Tagging', Proceedings of the Annual Meeting of the Association for Computational Linguistics, pp. 12–17.

Srinivasan, R & Subalalitha, CN 2021, 'Sentimental analysis from imbalanced code-mixed data using machine learning approaches', Distributed and Parallel Databases [Preprint].

Zerbian, S 2007, 'A First Approach to Information Structuring in Xitsonga/ Xichangana', SOAS Working Papers in Linguistics, 15, pp. 65–78.
