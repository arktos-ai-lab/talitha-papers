> Machine translation (fr) of "ArSen-20: A New Benchmark for Arabic Sentiment Detection" by Yang Fang, Cheng Xu, https://openreview.net/forum?id=GgsRUF5kJt, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ARSEN-20 : UN NOUVEAU BANC D'ESSAI POUR LA DÉTECTION DE SENTIMENT EN ARABE

Yang Fang, Cheng Xu

**Affiliations**  
Yang Fang  
School of Computer Science and Technology  
Huaibei Normal University  
Huaibei, China  
Cheng Xu  
School of Computer Science  
University College Dublin  
Dublin, Ireland  
  


## 1 INTRODUCTION

L'analyse des sentiments (SA), également appelée extraction d'opinions, est l'une des tâches les plus réussies dans le domaine du traitement du langage naturel (NLP) (Marreddy & Mamidi, 2023; Hussein, 2018). Elle implique la détection, l'extraction et la classification des opinions et des émotions exprimées dans les entrées textuelles des utilisateurs (Ravi & Ravi, 2015). Malgré la croissance exponentielle des utilisateurs en ligne de langue arabe (Al-Ayyoub et al., 2019), la complexité de la langue, sa divergence des caractéristiques de la langue anglaise, ainsi que divers facteurs culturels et historiques ont conduit à une rareté des études sur l'analyse des sentiments en arabe (ASA) (El-Masri et al., 2017).

L'arabe peut être catégorisé en trois types principaux : l'arabe classique (CA), l'arabe standard moderne (MSA) et l'arabe dialectal (DA) (Ghallab et al., 2020). Parmi ceux-ci, la majorité des utilisateurs en ligne ont tendance à utiliser une combinaison d'arabe standard moderne (MSA) et d'arabe dialectal (DA), ce qui présente des défis considérables pour le traitement du texte arabe (Abdulla et al., 2013).

Cette étude révèle une pénurie de jeux de données arabes dédiés à l'analyse des sentiments, dont beaucoup sont obsolètes (Alayba et al., 2018), et la plupart souffrent de tailles relativement petites (moins de 20 000) (Alharbi et al., 2020). Par exemple, des ensembles de données tels que ArTwitter (Abdulla et al., 2013), introduits en 2013, ASTD (Nabil et al., 2015), proposés en 2015, et l’ensemble de données Arabic Health Services (AHS) (Alayba, 2019), publié en 2019, en sont des exemples notables. Remarquablement, les jeux de données de référence pour l'analyse des sentiments arabes liés au COVID-19 sont notablement rares. Cette pénurie ne freine pas seulement la recherche sur l'ASA, mais ne reflète pas non plus les derniers progrès dans le domaine. Pour combler ces lacunes, cet article propose ArSen-20, un jeu de données de référence arabe thématique du COVID-19, élaboré par annotation manuelle par notre équipe d'annotation formée et professionnelle. Ce faisant, nous visons à atténuer les problèmes susmentionnés et à fournir à la recherche ASA un ensemble de données de référence mis à jour avec des annotations de données plus précises et un volume de données plus important, contribuant ainsi à la mission ASA dans le domaine du TALN.

Le reste de cet article est structuré comme suit: la section 2 décrit les détails pertinents de l'ensemble de données ArSen-20 proposé, tandis que la section 3 présente un résumé de l'article et décrit les pistes de recherches futures.

## 2 DESCRIPTION DU JEU DE DONNÉES

L'ensemble de données ArSen-20 provient de l'ensemble de données AROT-COV23, tel qu'introduit par (Xu & Yan, 2023). Le jeu de données AROT-COV23 comprend environ 500 000 tweets originaux en arabe liés à la COVID-19 couvrant la période de janvier 2020 à janvier 2023. À partir de ce vaste corpus, nous avons sélectionné au hasard 20 000 tweets et les avons méticuleusement classés en trois catégories distinctes : les sentiments positifs, neutres et négatifs.

Après avoir classé les informations de sentiment de chaque tweet, nous avons compté le nombre de chaque catégorie et divisé le jeu de données en ensemble d'entraînement, ensemble de validation et ensemble de test dans un ratio de 8:1:1. Les informations statistiques spécifiques sont présentées dans le Tableau 1. En outre, pour obtenir un aperçu complet de la distribution des étiquettes et des caractéristiques des ensembles de données, nous fournissons les significations des étiquettes et les détails du processus d'annotation à l'annexe A, avec des élaborations supplémentaires fournies à l'annexe B.

Il est de notre aspiration que le jeu de données ArSen-20 servira de ressource précieuse pour la communauté de recherche, facilitant des investigations plus approfondies dans le paysage émotionnel des individus de la région arabe pendant la pandémie de COVID-19. Grâce à cette entreprise, nous nous efforçons d'élever la proéminence de l'arabe dans le domaine de la recherche NLP.

Tableau 1 : Statistiques des ensembles de données ArSen-20.

p02-01.png

## 3 CONCLUSION

Cet article présente l’ensemble de données ArSen-20, une collection organisée comprenant 20 000 entrées de données Twitter originales couvrant la période allant de janvier 2020 à janvier 2023. Grâce à un étiquetage manuel méticuleux, nous avons efficacement résolu les problèmes courants au sein des ensembles de données arabes existants, y compris la vétusté, le volume limité et la qualité sous-optimale. En procédant ainsi, nous avons non seulement fourni un jeu de données de référence mis à jour, plus volumineux et plus précis pour le domaine de l'ASA, mais aussi posé les bases pour faire progresser la recherche dans ce domaine.

L'importance de l'ensemble de données ArSen-20 transcende les limites de l'ASA, offrant une applicabilité potentielle dans diverses autres tâches de TALN. Par exemple, sa robustesse et sa diversité le rendent adapté à des tâches telles que l'orientation des stratégies marketing, la gestion de l'opinion publique, et bien plus encore. En fournissant cette ressource complète, nous nous efforçons de catalyser les avancées non seulement dans l'ASA mais aussi dans le spectre plus large de la recherche en TALN.

En conclusion, l’ensemble de données ArSen-20 représente une contribution significative dans le domaine de l’analyse du sentiment arabe et de la recherche en NLP en général. En tirant parti de cette ressource, les chercheurs peuvent débloquer de nouvelles connaissances, relever des défis urgents et propulser le domaine vers de nouvelles frontières de découverte et d’impact.

## Notes

1 Cet ensemble de données est disponible à l'adresse https://github.com/123fangyang/ArSen-20.

## RÉFÉRENCES

Nawaf A Abdulla, Nizar A Ahmed, Mohammed A Shehab, and Mahmoud Al-Ayyoub. Arabic sentiment analysis: Lexicon-based and corpus-based. In 2013 IEEE Jordan conference on applied electrical engineering and computing technologies (AEECT), pp. 1–6. IEEE, 2013.

Mahmoud Al-Ayyoub, Abed Allah Khamaiseh, Yaser Jararweh, and Mohammed N. Al-Kabi. A comprehensive survey of arabic sentiment analysis. Information Processing Management, 56(2): 320–342, 2019. ISSN 0306-4573. doi: https://doi.org/10.1016/j.ipm.2018.07.006. URL https://www.sciencedirect.com/science/article/pii/S0306457316306689. Advance Arabic Natural Language Processing (ANLP) and its Applications.

Abdulaziz Alayba. Twitter Sentiment Analysis on Health Services in Arabic. PhD thesis, Coventry University, 2019.

Abdulaziz M Alayba, Vasile Palade, Matthew England, and Rahat Iqbal. Improving sentiment analysis in arabic using word representation. In 2018 IEEE 2nd International Workshop on Arabic and Derived Script Analysis and Recognition (ASAR), pp. 13–18. IEEE, 2018.

Basma Alharbi, Hind Alamro, Manal Alshehri, Zuhair Khayyat, Manal Kalkatawi, Inji Ibrahim Jaber, and Xiangliang Zhang. Asad: A twitter-based benchmark arabic sentiment analysis dataset. arXiv preprint arXiv:2011.00578, 2020.

Mazen El-Masri, Nabeela Altrabsheh, and Hanady Mansour. Successes and challenges of arabic sentiment analysis research: a literature review. Social Network Analysis and Mining, 7:1–22, 2017.

Abdullatif Ghallab, Abdulqader Mohsen, and Yousef Ali. Arabic sentiment analysis: A systematic literature review. Applied Computational Intelligence and Soft Computing, 2020:1–21, 2020.

Doaa Mohey El-Din Mohamed Hussein. A survey on sentiment analysis challenges. Journal of King Saud University-Engineering Sciences, 30(4):330–338, 2018.

Mounika Marreddy and Radhika Mamidi. Chapter 6 - learning sentiment analysis with word embeddings. In Dipankar Das, Anup Kumar Kolya, Abhishek Basu, and Soham Sarkar (eds.), Computational Intelligence Applications for Text and Sentiment Data Analysis, Hybrid Computational Intelligence for Pattern Analysis and Understanding, pp. 141–161. Academic Press, 2023. ISBN 978-0-323-90535-0. doi: https://doi.org/10.1016/B978-0-32-390535-0.00011-2. URL https://www.sciencedirect.com/science/article/pii/B9780323905350000112.

Mahmoud Nabil, Mohamed Aly, and Amir Atiya. Astd: Arabic sentiment tweets dataset. In Proceedings of the 2015 conference on empirical methods in natural language processing, pp. 2515–2519, 2015.

Kumar Ravi and Vadlamani Ravi. A survey on opinion mining and sentiment analysis: Tasks, approaches and applications. Knowledge-Based Systems, 89:14–46, 2015. ISSN 0950-7051. doi: https://doi.org/10.1016/j.knosys.2015.06.015. URL https://www.sciencedirect.com/science/article/pii/S0950705115002336.

Maite Taboada. Sentiment analysis: An overview from linguistics. Annual Review of Linguistics, 2: 325–347, 2016.

Cheng Xu and Nan Yan. AROT-COV23: A dataset of 500k original arabic tweets on COVID-19. In 4th Workshop on African Natural Language Processing, 2023. URL https://openreview.net/forum?id=aUZhVQBl2W.

Hong Yu and Vasileios Hatzivassiloglou. Towards answering opinion questions: Separating facts from opinions and identifying the polarity of opinion sentences. In Proceedings of the 2003 conference on Empirical methods in natural language processing, pp. 129–136, 2003.

## PROCESSUS D'ANNOTATION A

Au cours de la tâche d'analyse des sentiments (SA) du texte du tweet, notre processus d'annotation catégorise les tweets en trois catégories distinctes: positif, neutre et négatif. Les tweets positifs présentent généralement des tendances émotionnelles telles que l'altruisme, l'abondance, les éloges, tandis que les tweets neutres peuvent transmettre des tons tels que l'accentuation ou la vigilance. En revanche, les tweets négatifs expriment souvent des sentiments tels que l'abolition, l'addiction ou l'aliénation (Taboada, 2016).

Nos chercheurs ont adhéré à des lignes directrices spécifiques tout au long du processus d'étiquetage:

1. Classification des types de tweets : Les tweets catégorisés comme "Actualités" et "Affaires" sont traités comme des énoncés factuels, tandis que ceux étiquetés comme "Éditorial" ou "Lettre à l'éditeur" sont considérés comme des opinions (Yu & Hatzivassiloglou, 2003).

2. Faits objectifs : Peu importe si elles véhiculent des nouvelles positives ou négatives, les déclarations factuelles sont étiquetées comme neutres.

3. Perspective de l'auteur : Les annotations de sentiment devraient refléter le point de vue de l'auteur du tweet plutôt que celui de l'annotateur.

4. Considération contextuelle : La sélection des étiquettes dépend du contexte du contenu du tweet.

5. Gestion du contenu mixte : Les tweets contenant un mélange de mots positifs et négatifs nécessitent une considération attentive lors de l'étiquetage.

6. Influence des émoticônes : Les émoticônes sont considérées comme des indices pour déterminer le sentiment d'un tweet.

Tableau 2 : Informations sur les caractéristiques du champ des tweets.

p04-01.png

Un exemple d’annotation de gazouillis est présenté dans le tableau 4. Pour les tweets à contenu mixte, nous utilisons une approche quantitative, en comptant le nombre de mots positifs et négatifs présents. Le sentiment prédominant est ensuite déterminé en fonction de ce décompte, les tweets contenant plus de mots positifs étant étiquetés comme positifs, et vice versa.

## DÉTAILS DU JEU DE DONNÉES B

En utilisant le module Python 'random' avec une valeur de graine de 42, nous avons effectué un échantillonnage aléatoire sur le jeu de données AROT-COV23, aboutissant à la sélection de 20 000 points de données pour constituer notre jeu de données, nommé ArSen-20. La logique derrière cette approche d'échantillonnage aléatoire est d'extraire un sous-ensemble de l'ensemble du jeu de données qui capture efficacement ses caractéristiques globales. Cette méthode permet non seulement de réduire la taille de l'ensemble de données dans une mesure gérable, mais aussi de maintenir sa représentativité, ce qui facilite l'analyse accélérée et les vitesses de traitement.

Notre ensemble de données ArSen-20 comprend non seulement le contenu textuel des tweets originaux des utilisateurs de Twitter, mais intègre également des métadonnées essentielles liées aux utilisateurs et aux tweets. Cette approche complète enrichit la compréhension contextuelle de l’analyse du sentiment arabe (ASA). Le tableau 2 fournit des informations détaillées sur les caractéristiques des champs de tweets. Grâce à ce tableau, les utilisateurs peuvent facilement discerner la signification véhiculée par chaque champ de données dans notre ensemble de données, ce qui facilite son utilisation.

Dans le contexte de la recherche sur l'ASA utilisant l'ensemble de données ArSen-20, tous les champs de données ne peuvent pas être utilisés. Par conséquent, afin de simplifier les recherches ultérieures, nous avons sélectionné un ensemble des champs de données les plus pertinents qui sont susceptibles d'être employés. Ces champs sélectionnés sont représentés à l'aide de symboles fonctionnels, comme illustré dans le Tableau 3. Par exemple, l'information de champ peut être catégorisée en trois composantes: l'information de texte de tweet f<sub>1</sub>, l'information de contexte {f<sub>2</sub>, f<sub>3</sub>}, et l'information de contexte numérique {f<sub>4</sub>,..., f<sub>12</sub>}. Les chercheurs peuvent ensuite intégrer ces trois composantes en tant qu'entrées dans leurs modèles, facilitant ainsi l'expérimentation et l'analyse sans heurts.

La répartition du sentiment dans l’ensemble des données est illustrée à la figure 1. Comme le montre le graphique, la majorité des tweets présentent un sentiment neutre (86,3 %), suivie d'un sentiment négatif (9,3 %), le sentiment positif étant le moins fréquent (4,4 %).

Tableau 3 : Exemple de champs de l’ensemble de données ArSen-20 pouvant être utilisés dans l’ASA.

p05-01.png

Tableau 4: Étiquettes utilisées dans l'annotation et exemples de chacune.

p05-02.png

p06-01.png

Figure 1: La proportion de sentiments différents dans l'ensemble de données ArSen-20.
