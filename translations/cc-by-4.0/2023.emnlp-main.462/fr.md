> Machine translation (fr) of "Somali Information Retrieval Corpus: Bridging the Gap between Query Translation and Dedicated Language Resources" by Abdisalam Badel, Ting Zhong, Wenxin Tai, Fan Zhou, https://aclanthology.org/2023.emnlp-main.462/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Corpus de recherche d'information en somali : Combler le fossé entre la traduction des requêtes et les ressources linguistiques dédiées

Abdisalam Badel, Ting Zhong, Wenxin Tai, Fan Zhou

**Affiliations**  
Abdisalam Mahamed Badel<sup>1</sup>, Ting Zhong<sup>1</sup>, Wenxin Tai<sup>1,2</sup> ∗, Fan Zhou<sup>1,2</sup>  
<sup>1</sup>University of Electronic Science and Technology of China, Chengdu, Sichuan, China  
<sup>2</sup>Kashi Institute of Electronics and Information Industry, Kashi, Xinjiang, China  
, , ,  


## Résumé

Malgré l'utilisation croissante de la langue somalie dans divers domaines en ligne, la recherche sur la recherche d'information en somali reste limitée et repose principalement sur la traduction de requêtes en raison de l'absence d'un corpus dédié. Pour résoudre ce problème, nous avons collaboré avec des experts en langues et des chercheurs en traitement automatique des langues (TAL) pour créer un corpus annoté pour la recherche d'information en somali. Ce corpus comprend 2335 documents collectés à partir de divers sites en ligne bien connus, tels que hiiraan online, dhacdo net, et des livres de poésie somalie. Nous expliquons comment le corpus a été construit, et développons un système de recherche d'information en somali en utilisant une technique d'expansion de requête par rétroaction pseudo pertinente (PRF) sur le corpus. Il convient de noter que la collecte d'un tel jeu de données pour la langue somali peu dotée peut aider à surmonter les obstacles au TAL, tels que le manque de jeux de données disponibles électroniquement. Ce qui, s'il est disponible, peut permettre le développement de divers outils et applications de TAL tels que les systèmes de questions-réponses et la classification de textes. Il offre également aux chercheurs une ressource précieuse pour étudier et développer de nouvelles techniques et approches pour le somali.

## 1 INTRODUCTION

Les études sur la recherche d'information (RI) aident à concevoir des techniques importantes pour extraire des informations d'une grande collection de données (Bhavadharani et al., 2019). Il existe plusieurs applications de l'IR dans lesquelles le moteur de recherche est l'application la plus connue. Cependant, les tentatives de développement d'applications de recherche d'information pour la langue somalie sont limitées et reposent principalement sur la traduction de requêtes (Karakos et al., 2020; Boschee et al., 2019; Ogundepo et al., 2022).

La recherche d'information interlingue présente certaines limitations, telles que la recherche de la traduction appropriée de la requête en langue source (Bhattacharya et al., 2016). Par conséquent, la constitution du corpus de recherche d'information en somali contribuera de manière significative à la littérature existante. Ce corpus aidera les chercheurs à mener des recherches supplémentaires à son sujet ou à l'utiliser dans d'autres domaines du TAL. Principalement, il peut être utilisé pour des tâches liées à la classification de texte et à des fins de recherche sur les systèmes de questions-réponses. Jusqu'à présent, les recherches existantes sur la langue somalie n'ont pas fourni de corpus monolingue pour cette langue. L’absence de ressources numériques essentielles est le principal obstacle à l’avancement des technologies linguistiques dans diverses langues à faibles ressources (Babirye et al., 2022). Ainsi, la création d'ensembles de données électroniques tels que le corpus d'évaluation des systèmes d'IR fournit un soutien précieux à la communauté scientifique. Le corpus en tant que jeu de données électroniques contribue largement à l'étude de la langue de nombreuses façons, telles que la syntaxe, la sémantique et le discours (Rayson et al., 2006). Un corpus annoté est un outil puissant pour l’évaluation et l’optimisation des systèmes IR (Kazai et al., 2012).

Dans cet article, nous avons créé un corpus RI pour la langue somali. Le corpus est annoté manuellement en préparant un groupe de requêtes et de jugements de pertinence utilisés pour évaluer le corpus en fonction des exigences de la Text Retrieval Conference (TREC). Après la construction du corpus, nous l'avons évalué en utilisant la technique d'expansion de requête par rétroaction pseudo-pertinente (PRF). Ce type de technique d'expansion de requête fonctionne sur l'hypothèse qu'il récupère d'abord un ensemble initial de documents de premier rang. Ensuite, les mots les plus fréquents des documents classés en tête sont ajoutés aux termes de requête précédents pour modifier la requête, dans notre cas, les 5 premiers termes. Les termes de requête nouvellement formulés sont ensuite soumis au système pour récupérer les documents pertinents. L'approche proposée pour la recherche d'information en somali a montré de bonnes performances.

Contributions: Les principales contributions de ce document sont triples:

Nous avons créé un corpus pour l'évaluation du système de RI en somali.

Nous avons proposé une technique basée sur le PRF pour évaluer le corpus.

Nous avons identifié une liste de mots vides somaliens et nous les avons utilisés dans le cadre de la recherche.

## 2 TRAVAUX CONNEXES

Un outil essentiel pour l’IR est le corpus ou la collection de tests, tel qu’introduit dans (Scholer et al., 2016). En construisant un corpus, divers algorithmes peuvent mesurer l'efficacité du système. Une idée proposée par (Kato et al., 2021) révèle également fortement la tendance vers les données ouvertes pour l'ouverture scientifique, (Kato et al., 2021) ont proposé une nouvelle collection de tests pour la recherche ad hoc, abordant des questions telles que les techniques utilisées et les sujets difficiles. De plus, pour créer un corpus qui reflète avec précision le comportement réel des utilisateurs, (Kazai et al., 2012) a trouvé des erreurs de jugement systématiques en comparant les étiquettes attribuées par différents individus. (Kazai et coll., 2012) ont examiné si les annoteurs suivaient les lignes directrices, révélant des cas potentiels de partialité. En outre, (Mahamed Badel, 2020) a démontré l’utilisation d’un thésaurus pour l’expansion des requêtes, où des mots synonymes sont utilisés pour élargir les termes de requête. Cette approche est similaire à un dictionnaire mais manque d'exemples. La traduction de requêtes multilingues, telle qu'expérimentée (Karakos et al., 2020; Boschee et al., 2019; Ogundepo et al., 2022) pour la recherche d'information dans des langues peu dotées comme le somali, offre une voie prometteuse. De plus, (Vijayalakshmi et Dixit, 2019) ont expliqué comment l'ontologie peut améliorer l'expansion de requête, mieux que les systèmes basés sur les mots-clés. Les modules séquentiels dans un système de recherche basé sur l'ontologie s'appuient les uns sur les autres, car la sortie de chaque module informe le suivant.

Une technique proposée par (Yan et Gao, 2018) consiste également à diversifier le processus de recherche PRF, afin d'obtenir des documents plus pertinents et de moins négliger l'attention des utilisateurs. Cependant, PRF peut être sensible et ignore l'attention de l'utilisateur, ce qui peut causer certains problèmes (Alhamed, 2019) a introduit la modification de requête utilisant PRF, combinant des techniques d'expansion de termes pour sélectionner des mots importants pour les requêtes des utilisateurs. Cette étude a affirmé que le nombre de termes de requête n'a pas d'importance, mais parfois peut détourner les attentes des utilisateurs. En résumé, cependant, il existe diverses études sur la construction de corpus et les techniques IR. Cette étude marque la première de son type pour l'évaluation de la RI en langue somalie.

Tableau 1 : Statistiques du corpus d'évaluation de la recherche d'information en somali.

p02-01.png

## 3 CORPUS

Dans cette section de l'article, nous avons brièvement défini le processus de construction du corpus et la manière dont nous l'avons annoté. Nous avons également discuté des sources des données recueillies. Cette section introduit également le processus de génération de requêtes et la technique appliquée pour tester la qualité du corpus.

## 3.1 Langue somali

La langue somalie fait partie des langues cushitiques qui forment une branche de la famille afro-asiatique. La langue est parlée en Afrique, notamment dans la Corne de l'Afrique (Mohamed, 2013). La langue somalie, en tant que membre de la famille cushitique, est la deuxième langue la plus parlée parmi les langues cushitiques. Son système d'écriture est composé de 22 consonnes, y compris une consonne occlusive glottale. L'alphabet somali utilise toutes les lettres de l'alphabet anglais sauf trois (Z, V et P). Les symboles en somali sont (b, t, j, x, kh, d, r, s, sh, dh, c, g, f, q, k, l, m, n, w, h, y). En plus de cela (Mohamed, 2013), la langue somalie est une langue agglutinante en termes de formations morphologiques.

## 3.2 Génération de requêtes

Au cours de la préparation du corpus, la première tâche que nous avons menée a été de générer les requêtes. Comme pour la tâche de (Esmaili et al., 2014), nous avons suivi les lignes directrices standard de collection de test du TREC. Par conséquent, nous nous concentrons ici sur trois parties: les documents, un ensemble de requêtes, et un jugement de pertinence (bonnes réponses).

Ainsi, pour générer les requêtes ou les sujets, nous avons directement interrogé un groupe de locuteurs natifs afin de recueillir leurs besoins en information basés sur des thèmes.

Nous leur avons également demandé de fournir une description de ce dont traitent les sujets qu'ils recherchent. Basé sur un ensemble de lignes directrices que nous leur avons données à suivre. Ensuite, des chercheurs en TALN et des linguistes ont formulé les requêtes en fonction de l’information recherchée et de la description fournie par les demandeurs d’information. Les directives fixaient la longueur des requêtes à plus d'un mot. En outre, les requêtes ont également été attribuées à différentes catégories de sources afin que nous puissions avoir un corpus riche. De plus, la pertinence des requêtes a été vérifiée en fonction des documents du corpus comme discuté dans la section 3.4. Une fois que les besoins des utilisateurs en matière d'information ont été déterminés et que les experts ont formulé les requêtes, nous avons présenté des exemples de requêtes pertinentes dans le tableau 2.

Tableau 2 : Exemples de requêtes.

p03-01.png

## 3.3 Collecte des documents

Nous avons collecté le corpus en suivant l'approche utilisée par la plupart des études de collections de tests telles que (Haddow et Kirefu, 2020). Sur la base des requêtes générées dans la section 3.2, nous avons collecté manuellement des articles de presse provenant de plusieurs sites de publication en ligne en somali, tels que hiiraan online et dhacdo net. Malgré la collecte manuelle de documents à partir de hiiraan online et dhacdo net, nous avons également collecté manuellement le texte de livres culturels et historiques accessibles au public. Un de ces livres est disponible à<sup>3</sup>. Parce qu'il peut y avoir certains droits, nous avons demandé l'autorisation d'accéder à ces sites, comme le montrent les annexes B et C. La raison pour laquelle nous avons choisi ces sources comme sources cibles est que dans ces sites et livres, des mots somaliens standard et sans erreur sont trouvés. L'annotation et le nettoyage du corpus sont effectués par quatre chercheurs et deux linguistes. Le document est normalisé en supprimant les balises HTML, les mentions et les langues autres que le somali. Il reste un total de 2335 documents après que nous les ayons nettoyés. La figure 1 montre la taille des données collectées parmi les différentes sources.

De plus, le tableau 1 montre les statistiques du corpus telles que le nombre de phrases, le nombre de mots, etc.

Documents collectés : Les documents annotés sont collectés à partir de diverses catégories et comprennent des domaines tels que le sport, la politique, la culture, l'éducation, etc.

## 3.4 Jugement de pertinence

La décision qu’une requête est pertinente pour un document dans cette étude est prise par les annoteurs, qui sont des experts linguistiques et des chercheurs en TALN. Conformément aux directives de la collection de tests TREC, une requête peut être considérée comme pertinente pour un document si la requête est trouvée dans n'importe quelle partie du document. En outre, un document est considéré comme pertinent s'il contient les termes de la requête ou s'il possède une pertinence partielle pour la requête. Conformément aux lignes directrices, un document peut également être considéré comme pertinent même s'il ne contient pas les mots exacts de la requête, à condition qu'il inclue des synonymes des termes de la requête.

Nature des requêtes utilisées : Nous avons utilisé plusieurs ensembles de requêtes pour évaluer l'efficacité du corpus. Nos requêtes vont des requêtes basées sur des mots clés aux requêtes plus longues ou plus descriptives. Nous avons également pris en compte la complexité des requêtes en utilisant à la fois des requêtes simples et plus complexes. Les requêtes couvrent divers sujets dans la portée du corpus consistant en différents besoins des utilisateurs.

## 3.5 Étiquetage des documents et des requêtes

Tout au long du processus d'annotation du corpus, nous avons attribué des étiquettes à la fois aux requêtes et aux documents. Au total, nous avons sélectionné 16 requêtes ou sujets à juger par rapport à ce corpus. Ces requêtes sont désignées par Q-1, Q-2, Q-3, et ainsi de suite jusqu'à Q-16, le Q désignant les termes de requête. Nous avons également attribué des étiquettes aux documents allant de Som-0000 à Som-2335.

De plus, en plus de donner des étiquettes aux requêtes et aux documents, nous avons créé un ensemble de documents de jugement, qui correspondent à chaque requête. Le nombre exact de documents que nous avons évalués pour chaque requête est le suivant : les requêtes Q-1 à Q-10 ont chacune reçu 10 documents, tandis que Q-11 en a 7, Q-12 en a 5, Q-13 en a 8, Q-14 en a 5, Q-15 en a 8, et Q-16 a été évalué contre 11 documents. Cela fait 144 documents pour le total des documents pertinents par rapport au total des requêtes.

## 3.6 Évaluation du corpus

Pour évaluer la qualité du corpus, nous avons appliqué la technique de rétroaction de pseudo-pertinence.

Dans cette approche, les k premiers documents sont récupérés en premier, et à partir des k premiers documents (Docs), les m premiers termes (les 5 premiers termes dans notre cas) sont sélectionnés comme termes d'extension. Une nouvelle requête est affinée (reformulée), et la requête affinée est renvoyée au système pour trouver plus de documents correspondants. Les documents finaux sont affichés à l'utilisateur avec l'utilisation des termes de requête affinés. La PRF améliore les performances de recherche en supposant que les k documents les mieux classés lors de la première recherche sont pertinents, et elle sélectionne des termes d'expansion de requête à partir de ceux-ci et affine la requête (Elvina and Mandala, 2020). La technique PRF ne nécessite aucune intervention de l'utilisateur, car les termes d'extension sont automatiquement ajoutés à la requête. Les requêtes, ainsi que les documents, sont prétraités initialement. Comme nous l'avons discuté dans la section 3.7 de l'article, la Figure 2 montre comment fonctionne la recherche d'information en langue somalie utilisant PRF. En collaboration avec des linguistes, nous avons identifié une liste de mots vides de la langue somalie. Cette identification des mots vides était la première tentative, à notre connaissance. Nous avons ensuite utilisé cette liste de mots vides et supprimé tout mot correspondant aux mots vides du corpus lors de la récupération. Ces mots vides sont éliminés du texte en lisant une liste de mots vides dans un fichier texte et en trouvant des correspondances pour ceux-ci dans le corpus.

p04-01.png

Figure 1: Sources du corpus.

Après avoir nettoyé le document, l'avoir tokenisé et en avoir retiré les mots vides, nous avons créé un index inversé. Enfin, les documents sont récupérés en fonction de la nouvelle requête, qui est reformulée après que les 5 premiers mots ont été ajoutés aux termes de la requête initiale. Dans la section 3.7, nous avons implémenté les formules suivantes pour mesurer la performance.

p04-02.png

p04-03.png

p04-04.png

Où P est la précision, R est le rappel, et F est la mesure F. Les documents pertinents récupérés sont les documents récupérés et pertinents pour les requêtes.

Le total Récupérés est le nombre total de documents récupérés en réponse aux requêtes. Le total pertinent est le nombre de documents pertinents pour un ensemble de requêtes.

## 3.7 Configuration de l'expérience

Afin de mener l'expérience, nous n'avons utilisé aucun framework qui implémente le système de recherche. Nous avons plutôt appliqué un système d'indexation personnalisé qui est un outil basé sur Python. Notre programme implémenté lit les documents texte à partir d'un répertoire spécifié, tokenise le contenu en mots, puis crée un index inversé pour les uni-grammes à partir du contenu de ces documents. L'index inversé est essentiellement une structure de données qui associe chaque terme aux documents dans lesquels il apparaît et à la fréquence de son occurrence au sein de ces documents. Le processus d'indexation dans cette étude consiste à créer un index inversé, calculer la fréquence de terme (TF) et la fréquence de document (DF), trier et écrire les informations de token, etc.

Dans la figure 2, nous montrons clairement comment nous avons mené ce processus de recherche d'extension de requête PRF. De plus, l'environnement de développement que nous avons utilisé est l'éditeur Pycharm.

## 4 RÉSULTATS

Pour classer les documents récupérés en fonction de leur pertinence par rapport à la requête, nous avons utilisé le modèle de classement best match 25 (BM25) (Zhao et al., 2018). Le modèle de correspondance et de classement BM25 définit des valeurs pour des paramètres tels que la fréquence des termes, la fréquence des documents, la longueur des champs, etc.

Une raison d'utiliser le modèle BM25 est qu'il est bon en exactitude et en équité comparé à d'autres modèles de classement. Ainsi, en utilisant ce modèle, nous avons résumé les résultats dans le tableau 3. Les résultats sont étudiés avec P@10, R@10, F@10, et P@20, R@20, F@20. Ce qui signifie littéralement la performance du système lorsque les 10 documents les plus pertinents par rapport à la requête sont récupérés et lorsque les 20 documents les plus pertinents par rapport à la requête sont récupérés. L'approche PRF proposée est comparée à TF-IDF pour voir l'effet du PRF sur la recherche de documents par rapport à TF-IDF. En conséquence, la technique PRF a surpassé la technique TF-IDF. En atteignant une f-mesure de 72% pour F@10 et 57% pour F@20 alors que la TF-IDF a obtenu une f-mesure de 54% pour F@10 et 44% pour F@20. Enfin, il montre que, dans tous les cas, la technique PRF a produit de bonnes performances. La figure 3 montre la comparaison entre le PRF et les modèles de classement TF-IDF.

p05-01.png

Figure 2 : Processus de recherche.

p05-02.png

Figure 3: Comparaison entre PRF et TF-IDF.

Tableau 3 : Résultats.

p05-03.png

## 5 CONCLUSION ET TRAVAUX FUTURS

Dans cet article, nous avons présenté la création du premier corpus d'évaluation en RI disponible publiquement pour le somali. Le corpus contient 2335 documents collectés dans divers domaines tels que l'éducation, la culture, etc. Nous avons également fourni une nouvelle liste de mots vides somalis et supprimé tout mot vide du corpus en utilisant la liste créée. Nous avons ensuite évalué le corpus en utilisant la technique d'expansion de requête PRF, en utilisant des métriques bien établies comme P, R et F. La technique PRF a démontré son efficacité sur le corpus créé, atteignant un rappel de 92% pour R@20. En comparaison, le modèle de classement TF-IDF traditionnel a obtenu un score inférieur à celui du PRF et un taux de rappel de 69 % pour R@20. Cela montre que la technique PRF surpasse TF-IDF dans ce corpus.

Travaux futurs À l'avenir, nous recommandons le développement d'un racinisateur entièrement fonctionnel pour la langue somalie, reconnaissant son utilisation significative dans diverses applications de TAL, y compris la RI et l'apprentissage automatique. Nous aimerions également étendre ce corpus pour créer un corpus d'évaluation de la RI standard pour la langue somalie.

## Limites

Nous avons rencontré quelques limitations, notamment le fait qu'un mot de la langue somalie peut s'écrire sous différentes formes, par exemple, le mot somali ra′iisulwasaare (Prime minister en anglais) peut aussi s'écrire raysulwasaare (Prime minister en anglais). Une autre limitation est qu'il n'existe pas de racinisateur pleinement fonctionnel pour la langue somalie, et cela est devenu une limitation de notre étude.

## Déclaration éthique

Cet article est un travail original des auteurs, il n'est pas publié ailleurs. Il n'est pas non plus actuellement envisagé pour publication dans un autre endroit. Les résultats rapportés sont vrais et non falsifiés. Toutes les sources sont correctement citées et tous les chercheurs et co-auteurs ont activement contribué à cette recherche.

## Remerciements

Ce travail a été soutenu en partie par la National Natural Science Foundation of China sous les subventions 62072077 et 62176043 ; en partie par la Natural Science Foundation of Sichuan Province, Chine, sous la subvention 2022NSFSC0505 ; et en partie par le Kashgar Science and Technology Bureau sous la subvention KS2023025. Hiiraan online, dhacdo net, et le Somali education bureau sont les principaux fournisseurs de sources. Nous exprimons notre profonde gratitude à nos estimés collègues experts en langues et à nos collègues chercheurs en TAL pour leurs précieuses contributions à ce travail. De plus, nous remercions les trois réviseurs anonymes pour leurs commentaires constructifs.

## Notes

1 https://trec.nist.gov/data/test_coll.html

∗ Corresponding author: 

2 https://nalrc.indiana.edu/doc/brochures/somali.pdf

3 https://maktabadda.com/diiwaanka-gabayadii-sayidmaxamed-cabdulle-xasan/diiwaanka-gabayadii-sayidmaxamed-cabdulle-xasan/

## Références

Wafaa Alhamed. 2019. Query Modification Based on Relevance Feedback. 2019 2nd International Conference on Engineering Technology and its Applications, IICETA 2019, pages 185–190.

C Babirye, J Nakatumba-Nabende, and ... 2022. Building Text and Speech Datasets for Low Resourced Languages: A Case of Languages in East Africa. pages 1–11.

Paheli Bhattacharya, Pawan Goyal, and Sudeshna Sarkar. 2016. Query Translation for Cross-Language Information Retrieval using Multilingual Word Clusters. Proceedings of the 6th Workshop on South and Southeast Asian Natural Language Processing (WSSANLP2016), pages 152–162.

M. Bhavadharani, M. P. Ramkumar, and G. S.R. Emil Selvan. 2019. Information Retrieval in Search Engines Using Pseudo Relevance Feedback Mechanism. Proceedings - International Conference on Vision Towards Emerging Trends in Communication and Networking, ViTECoN 2019, pages 1–5.

Elizabeth Boschee, Joel Barry, Jayadev Billa, Marjorie Freedman, Thamme Gowda, Constantine Lignos, Chester Palen-Michel, Michael Pust, Banriskhem K. Khonglah, Srikanth Madikeri, Jonathan May, and Scott Miller. 2019. Saral: A Low-resource cross-lingual domain-focused information retrieval system for effective rapid document triage. ACL 2019 - 57th Annual Meeting of the Association for Computational Linguistics, Proceedings of System Demonstrations, pages 19–24.

Elvina and Rila Mandala. 2020. Improving effectiveness information retrieval system using pseudo irrelevance feedback. In 2020 IEEE International Conference on Sustainable Engineering and Creative Computing (ICSECC), pages 463–468.

Kyumars Sheykh Esmaili, Shahin Salavati, and Anwitaman Datta. 2014. Towards Kurdish information retrieval. ACM Transactions on Asian Language Information Processing, 13(2).

Barry Haddow and Faheem Kirefu. 2020. PMIndia – A Collection of Parallel Corpora of Languages of India.

Damianos Karakos, Rabih Zbib, William Hartmann, Richard Schwartz, and John Makhoul. 2020. Reformulating Information Retrieval from Speech and Text as a Detection Problem. Proceedings of the workshop on Cross-Language Search and Summarization of Text and Speech (CLSSTS2020), (May):38–43.

Makoto P. Kato, Hiroaki Ohshima, Ying Hsang Liu, and Hsin Liang Chen. 2021. A Test Collection for Ad-hoc Dataset Retrieval. SIGIR 2021 - Proceedings of the 44th International ACM SIGIR Conference on Research and Development in Information Retrieval, pages 2450–2456.

Gabriella Kazai, Nick Craswell, Emine Yilmaz, and S. M.M. Tahaghoghi. 2012. An analysis of systematic judging errors in information retrieval. ACM International Conference Proceeding Series, pages 105–114.

Abdisalam Mahamed Badel. 2020. Somali Language Information Retrieval Using Query Expansion.

Ahmed Mohamed. 2013. An overview of the interface between aspects of Somali phonology and morphology: a resource guide for esl teachers.

Odunayo Ogundepo, Xinyu Zhang, Shuo Sun, Kevin Duh, and Jimmy Lin. 2022. AfriCLIRMatrix: Enabling Cross-Lingual Information Retrieval for African Languages. Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, EMNLP 2022, pages 8721–8728.

Paul Rayson, James Walkerdine, William H. Fletcher, and Adam Kilgarriff. 2006. Annotated web as corpus. pages 27–33.

Falk Scholer, Diane Kelly, and Ben Carterette. 2016. Information retrieval evaluation using test collections. Information Retrieval Journal, 19(3):225–229.

H. C. Vijayalakshmi and Bhavana S. Dixit. 2019. Information Retrieval in Kannada using Ontology. CSITSS 2019 - 2019 4th International Conference on Computational Systems and Information Technology for Sustainable Solution, Proceedings.

Rong Yan and Guanglai Gao. 2018. Pseudo-based relevance analysis for information retrieval. Proceedings - International Conference on Tools with Artificial Intelligence, ICTAI, 2017-Novem:1259–1266.

Futao Zhao, Zhong Yao, Biao Xu, and Pengfei Tang. 2018. Exploring fairness and accuracy of retrieval models. In 2018 14th International Conference on Natural Computation, Fuzzy Systems and Knowledge Discovery (ICNC-FSKD), pages 986–992.

## A Exemple de mots vides somaliens

Tableau 4 : Mots vides.

p07-01.png

## B Autorisation de Dhacdo net d'utiliser les textes

p07-02.png

Figure 4 : E-mail traduit de Dhacdo net.

## C Autorisation d'utiliser les textes

p07-03.png

Figure 5 : Courriel traduit de Hiiraan online.
