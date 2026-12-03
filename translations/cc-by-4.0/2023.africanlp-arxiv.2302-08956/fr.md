> Machine translation (fr) of "AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages" by Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa’id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, Steven Arthur, https://arxiv.org/abs/2302.08956, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriSenti : un banc d'essai d'analyse de sentiments sur Twitter pour les langues africaines

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa’id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alípio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, Steven Arthur

**Affiliations**  
Shamsuddeen Hassan Muhammad1,2∗+, Idris Abdulmumin3+, Abinew Ali Ayele4,  
Nedjma Ousidhoum5,6, David Ifeoluwa Adelani7∗, Seid Muhie Yimam8,  
Ibrahim Sa’id Ahmad2+, Meriem Beloucif 9, Saif M. Mohammad10,  
Sebastian Ruder11, Oumaima Hourrane12, Pavel Brazdil1,13, Alípio Jorge 1,13,  
Felermino Dário Mário António Ali1, Davis David14, Salomey Osei15, Bello Shehu Bello2,  
Falalu Ibrahim16, Tajuddeen Gwadabe∗+, Samuel Rutunda17, Tadesse Belay18,  
Wendimu Baye Messelle4, Hailu Beshada Balcha19, Sisay Adugna Chala20,  
Hagos Tesfahun Gebremichael4, Bernard Opoku21, Steven Arthur21  
1University of Porto, Portugal, 2Bayero University Kano, 3Ahmadu Bello University, Zaria, 4Bahir Dar University,  
5University of Cambridge, 6Cardiff University, 7University College London, 8Universität Hamburg, 9Uppsala University,  
10National Research Council Canada, 11Google Research, 12Hassan II University of Casablanca, 13LIAAD - INESC TEC,  
14dLab, 15University of Deusto, 16Kaduna State University, 17Digital Umuganda, 18Wollo University, 19Jimma University,  
20Fraunhofer FIT, 21Accra Institute of Technology, ∗Masakhane NLP, +HausaNLP  


## Résumé

L'Afrique abrite plus de 2 000 langues issues de plus de six familles linguistiques et possède la plus grande diversité linguistique parmi tous les continents. Parmi celles-ci figurent 75 langues avec au moins un million de locuteurs chacune. Pourtant, il y a peu de recherches en TAL menées sur les langues africaines. Un élément crucial pour permettre de telles recherches est la disponibilité de jeux de données annotés de haute qualité. Dans cet article, nous présentons AfriSenti, un banc d'essai d'analyse de sentiments qui contient un total de plus de 110 000 tweets dans 14 langues africaines (amharique, arabe algérien, haoussa, igbo, kinyarwanda, arabe marocain, portugais mozambicain, pidgin nigérian, oromo, swahili, tigrinya, twi, Xitsonga et yorùbá) de quatre familles de langues. Les tweets ont été annotés par des locuteurs natifs et utilisés dans la tâche partagée AfriSenti-SemEval.

Nous décrivons la méthodologie de collecte de données, le processus d'annotation et les défis auxquels nous avons été confrontés lors de la conservation de chaque ensemble de données. Nous rapportons en outre des expériences de référence menées sur les différents jeux de données et discutons de leur utilité.

## 1 Introduction

L'Afrique a une longue et riche histoire linguistique, ayant connu des contacts entre langues, des expansions linguistiques, le développement de langues de commerce, des changements de langue et des disparitions de langues à plusieurs reprises. Le continent est incroyablement diversifié linguistiquement et abrite plus de 2 000 langues. Parmi celles-ci figurent 75 langues avec au moins un million de locuteurs chacune. L’Afrique possède une riche tradition de contes, de poèmes, de chansons et de littérature (Banks-Wallace, 2002; Carter-Black, 2007) et, ces dernières années, elle a connu une prolifération de la communication dans les médias numériques et sociaux. Le code-switching est courant dans ces nouvelles formes de communication où les locuteurs alternent entre deux langues ou plus dans le contexte d’une même conversation (Angel et al., 2020 ; Thara et Poornachandran, 2018 ; Santy et al., 2021). Cependant, malgré cette richesse linguistique, les langues africaines ont été relativement sous-représentées dans la recherche sur le traitement automatique des langues (TAL).

p01-01.png

Figure 1: Pays et langues représentés dans AfriSenti: amharique, arabe algérien, hausa, igbo, kinyarwanda, arabe marocain, portugais mozambicain, pidgin nigérian, oromo, swahili, tigrinya, twi, Xitsonga et yorùbá.

Un sous-domaine influent du TAL traite du sentiment, de la valence, des émotions et de l'affect dans le langage (Liu, 2020). Analyse computationnelle des états émotionnels dans le langage et la création de systèmes qui prédisent ces états à partir d'énoncés ont des applications dans l'analyse littéraire et la culturomique (Hamilton et al., 2016 ; Reagan et al., 2016), le commerce électronique (par exemple, le suivi des sentiments envers les produits), ainsi que dans la recherche en psychologie et en sciences sociales (Dodds et al., 2015 ; Hamilton et al., 2016). Malgré l'énorme quantité de travail dans cet espace important au cours des deux dernières décennies, il y a peu de travaux sur les langues africaines, partiellement en raison d'un manque de données annotées de haute qualité.

p02-01.png

Tableau 1 : Exemples de tweets et de leurs sentiments dans les différentes langues d'AfriSenti. Notez que les tweets collectés en arabe marocain/darija (ary) sont écrits à la fois en écriture arabe et latine. Les traductions peuvent être trouvées en Annexe (Tableau 10).

Pour permettre la recherche en analyse de sentiments dans les langues africaines, nous présentons AfriSenti, le plus grand banc d'essai d'analyse de sentiments pour les langues africaines sous-représentées — couvrant plus de 110 000 tweets annotés comme positifs, négatifs ou neutres, dans 14 langues (amharique, arabe algérien, haoussa, igbo, kinyarwanda, arabe marocain, portugais mozambicain, pidgin nigérian, oromo, swahili, tigrinya, twi, xitsonga et yorùbá) issues de quatre familles linguistiques (afro-asiatique, créole anglais, indo-européen et nigéro-congolais). Nous montrons les pays et les langues représentés dans la figure 1 et fournissons des exemples de tweets annotés dans le tableau 1. Les jeux de données ont été utilisés dans la première tâche partagée afrocentrique de SemEval, SemEval 2023 Task 12 : analyse de sentiments pour les langues africaines (AfriSenti-SemEval) (Muhammad et al., 2023). Nous publions les données, ce qui offre de nouvelles opportunités pour étudier la difficulté de l'analyse des sentiments pour les langues africaines, par exemple, en construisant des systèmes d'analyse des sentiments pour diverses langues africaines, et en étudiant les sentiments et l'usage contemporain de ces langues.

Nos contributions sont : (1) la création du plus grand jeu de données Twitter pour l'analyse de sentiments en langues africaines en annotant dix nouveaux jeux de données et en curant (constituant) quatre jeux de données existants (Muhammad et al., 2022), (2) la discussion du processus de collecte de données et d'annotation dans 14 langues africaines peu dotées, (3) la publication de lexiques de sentiments pour ces langues, (4) la présentation de résultats de référence de classification utilisant nos jeux de données.

## 2 Travaux connexes

La recherche en analyse des sentiments s'est développée depuis les débuts des approches d'analyse des sentiments basées sur des lexiques (Mohammad et al., 2013; Taboada et al., 2011; Turney, 2002) jusqu'aux approches plus avancées basées sur l'apprentissage automatique (Agarwal et Mittal, 2016; Le et Nguyen, 2020), aux méthodes basées sur l'apprentissage profond (Yadav et Vishwakarma, 2020; Zhang et al., 2018), et aux approches hybrides (Gupta et Joshi, 2020; Kaur et al., 2022). De nos jours, les modèles de langage pré-entraînés (PLM), par exemple, XLM-R (Conneau et al., 2020), mDeBERTaV3 (He et al., 2021), AfriBERTa (Ogueji et al., 2021b), AfroXLMR (Alabi et al., 2022) et XLM-T (Barbieri et al., 2022b), nous aident à atteindre des performances de l'état de l'art pour cette tâche.

p03-01.png

Tableau 2: Langues africaines incluses dans notre étude (Lewis, 2009) Pour chaque langue, nous indiquons son code ISO, les sous-régions africaines dans lesquelles elle est principalement parlée et les écritures incluses dans sa collection d’ensembles de données.

Les travaux récents en analyse de sentiments se sont concentrés sur des sous-tâches qui abordent de nouveaux défis, notamment l'analyse de sentiments basée sur les aspects (Chen et al., 2022), multimodale (Liang et al., 2022), explicable (neuro-symbolique) (Cambria et al., 2022) et multilingue (Muhammad et al., 2022). D'autre part, les sous-tâches standard de l'analyse de sentiments telles que la classification de polarité (positive, négative, neutre) sont largement considérées comme saturées et résolues (Poria et al., 2020), avec une exactitude de 97,5 % dans certains domaines (Jiang et al., 2020 ; Raffel et al., 2020). Cependant, bien que cela puisse être vrai pour les langues bien dotées en ressources dans des domaines de texte relativement propres et longs tels que les critiques de films, les données bruyantes générées par les utilisateurs dans les langues sous-représentées posent encore un défi (Yimam et al., 2020). De plus, les langues africaines présentent d'autres difficultés pour l'analyse des sentiments telles que la gestion du ton, du code-switching et de la digraphie (Adebara et Abdul-Mageed, 2022). Les travaux existants en analyse des sentiments pour les langues africaines se sont donc principalement concentrés sur la classification de polarité (El Abdouli et al., 2017 ; Martin et al., 2021 ; Mataoui et al., 2016 ; Moudjari et al., 2020 ; Muhammad et al., 2022 ; Yimam et al., 2020). Notre banc d'essai, AfriSenti, est le plus grand jeu de données multilingue pour l'analyse de sentiments dans les langues africaines.

p03-02.png

Figure 2 : La famille de langue (en vert) de chaque langue (en jaune) incluse dans AfriSenti.

## 3 Aperçu des ensembles de données AfriSenti

AfriSenti couvre 14 langues africaines (voir Tableau 2), chacune ayant des caractéristiques linguistiques et des systèmes d'écriture uniques. Comme le montre la Figure 2, le banc d'essai inclut six langues de la famille afro-asiatique, six langues de la famille nigéro-congolaise, une de la famille des créoles anglais et une de la famille indo-européenne.

Les systèmes d'écriture Les scripts servent non seulement de moyen de transcription de la langue parlée, mais aussi de puissants symboles culturels qui reflètent l'identité des gens (Sterponi et Lai, 2014). Par exemple, l'écriture Bamun est profondément liée à l'identité des locuteurs Bamun au Cameroun, tandis que l'écriture Geez/Éthiopique (pour l'amharique et le tigrigna) évoque la force et la signification de la culture éthiopienne (Sterponi et Lai, 2014). De même, le système d'écriture Ajami, une variante du système d'écriture arabe utilisée dans diverses langues africaines telles que le haoussa, sert à rappeler le riche patrimoine culturel africain de la communauté haoussa (Gee, 2005).

Les langues africaines, à quelques exceptions près, utilisent l'alphabet latin, écrit de gauche à droite, ou l'alphabet arabe, écrit de droite à gauche (Gee, 2005; Meshesha et Jawahar, 2008), l'alphabet latin étant le plus largement utilisé en Afrique (Eberhard et al., 2020). Dix langues sur quatorze dans AfriSenti sont écrites en écriture latine, deux en écriture arabe, et deux en écriture éthiopienne (ou Geez). Sur les médias sociaux, les gens peuvent écrire l’arabe marocain (Darija marocaine) et l’arabe algérien (Darija algérienne) en caractères latins et arabes pour diverses raisons, notamment l’accès à la technologie, c’est-à-dire le fait que les claviers arabes n’étaient pas facilement accessibles sur les appareils couramment utilisés pendant de nombreuses années, le changement de code et d’autres phénomènes. Cela rend l’arabe algérien et marocain digraphique, c’est-à-dire que leurs textes peuvent être écrits en plusieurs scripts sur les médias sociaux. De même, l'amharique est digraphique et s'écrit à la fois en alphabet latin et en guèze (Belay et al., 2021).

Représentation géographique AfriSenti couvre la majorité des sous-régions africaines. De nombreuses langues africaines sont parlées dans les pays voisins au sein des mêmes sous-régions. Par exemple, des variations de la langue haoussa sont parlées au Nigeria, au Ghana et au Cameroun, tandis que des variantes du swahili sont largement parlées dans les pays d'Afrique de l'Est, y compris le Kenya, la Tanzanie et l'Ouganda. AfriSenti inclut également des ensembles de données dans les trois langues ayant le plus grand nombre de locuteurs en Afrique (swahili, amharique et haoussa). La figure 1 montre la distribution géographique des langues représentées dans AfriSenti.

AfriSenti inclut les ensembles de données existants et nouvellement créés, comme indiqué dans le tableau 3. Pour les jeux de données existants dont les ensembles de tests sont publics, nous avons créé de nouveaux ensembles de tests pour évaluer davantage leurs performances dans la tâche partagée AfriSenti-SemEval.

p04-01.png

Tableau 3: Les ensembles de données AfriSenti. Nous montrons les ensembles de données nouveaux et précédemment disponibles (avec leurs sources).

## 4 Collecte et traitement des données

Le soutien limité de Twitter pour les langues africaines. Comme de nombreuses personnes partagent leurs opinions sur Twitter, la plateforme est largement utilisée pour étudier l'analyse des sentiments (Muhammad et al., 2022). Cependant, la prise en charge des langues africaines par l'API de Twitter est limitée, ce qui rend la collecte de données difficile pour les chercheurs. Plus précisément, l'API de langue Twitter ne prend en charge que l'amharique parmi plus de 2 000 langues africaines. Cette disparité dans la couverture linguistique souligne la nécessité de poursuivre la recherche et le développement dans le domaine du TAL pour les langues peu dotées.

## 4.1 Collection de Tweets

Nous avons utilisé l'API Twitter Academic pour collecter des tweets. Cependant, comme l’API ne fournit pas d’identification de langue pour les tweets en langues africaines, nous avons utilisé des heuristiques basées sur la localisation et le vocabulaire pour collecter les ensembles de données.

## 4.1.1 Collecte de données basée sur la localisation

Pour toutes les langues sauf l'arabe algérien et l'afaan oromo, nous avons utilisé une approche de collecte basée sur la localisation pour filtrer les résultats. Par conséquent, les tweets ont été collectés en fonction des noms des pays où se trouve la majorité des locuteurs de la langue cible. Pour Afaan Oromo, les tweets ont été collectés dans le monde entier en raison de la petite taille des données initiales recueillies en Éthiopie.

p05-01.png

Tableau 4 : Lexiques collectés et traduits manuellement en AfriSenti.

## 4.1.2 Collecte de données basée sur le vocabulaire

Comme différentes langues sont parlées au sein de la même région en Afrique (Amfo et Anderson, 2019), l'approche basée sur la localisation n'a pas aidé dans tous les cas. Par exemple, la recherche de tweets provenant de "Lagos" (Nigeria) a retourné des tweets dans plusieurs langues, telles que le Yorùbá, l'Igbo, le Hausa, le Pidgin, l'anglais, etc.

Pour remédier à cela, nous avons combiné l'approche basée sur la localisation avec des stratégies de collecte basées sur le vocabulaire. Cela incluait l'utilisation de mots vides, de lexiques de sentiment et d'un outil de détection de langue. Pour les langues utilisant le script Geez, nous avons utilisé le jeu de données Twitter éthiopien pour l’amharique (ETD-AM), qui comprend les tweets collectés depuis 2014 (Yimam et al., 2019).

Collecte de données utilisant des mots vides La plupart des langues africaines ne disposent pas de listes de mots vides curatées (Emezue et al., 2022). Par conséquent, nous avons créé des listes de mots vides pour certaines langues AfriSenti et les avons utilisées pour collecter des données. Nous avons utilisé des corpus de différents domaines, c'est-à-dire des données d'actualité et des textes religieux, pour classer les mots en fonction de leur fréquence (Adelani et al., 2021). Nous avons filtré les 100 premiers mots en supprimant les mots spécifiques au domaine (par exemple, le mot Dieu dans les textes religieux) et créé des listes basées sur les 50 premiers mots qui apparaissaient dans les domaines.

Nous avons également utilisé une approche basée sur la cooccurrence de mots pour extraire des mots vides (Liang et al., 2009) en utilisant des sources textuelles de différents domaines. Nous avons mis en minuscules et supprimé les signes de ponctuation et les nombres, construit un graphe de co-occurrence, et filtré les mots qui apparaissaient le plus souvent. Des locuteurs natifs ont vérifié les listes générées avant utilisation. Cette approche a fonctionné le mieux pour Xistonga.

p05-02.png

Figure 3 : Distributions des étiquettes pour les différents ensembles de données AfriSenti (c'est-à-dire nombre de tweets positifs, négatifs et neutres).

Collecte de données à l'aide de lexiques de sentiments Comme la collecte de données basée sur des mots vides aboutit parfois à des tweets inadéquats pour l'analyse de sentiments (par exemple, trop de tweets neutres), nous avons utilisé un lexique de sentiments — un dictionnaire de mots positifs et négatifs — pour la collecte de tweets. Cela permet une collecte équilibrée entre les classes de sentiment (positif/négatif/neutre). Pour l'arabe marocain, nous avons utilisé une liste de mots d'émotion établie par Outchakoucht et Es-Samaali (2021).

Le tableau 4 fournit des détails sur les lexiques de sentiment dans AfriSenti et indique s'ils ont été créés ou traduits manuellement.

Collecte de données à l'aide de listes mixtes de mots Outre les mots vides et les lexiques de sentiment, des locuteurs natifs ont fourni des listes de termes spécifiques à la langue, y compris des mots génériques. Par exemple, cette stratégie nous a aidés à collecter des tweets en arabe algérien, et les termes génériques incluaient des équivalents de mots tels que « الغاشي » (la foule) et des noms de villes algériennes.

La figure 3 montre la répartition des trois étiquettes de sentiment (c.-à-d. positive, négative et neutre) pour chaque langue.

## 4.2 Détection de langue

Comme nous utilisions principalement des heuristiques pour la collecte de données, les tweets collectés incluaient certains dans différentes langues. Par exemple, lors de la collecte de tweets en utilisant des listes de mots amhariques, certains tweets retournés étaient en tigrinya, en raison du mélange de code amharique–tigrinya. De même, lors de la recherche de tweets en arabe algérien, des tweets tunisiens, marocains et en arabe moderne standard ont été trouvés en raison de termes chevauchants. Par conséquent, nous avons utilisé différentes techniques de détection de la langue comme étape de post-traitement.

La détection de langue utilisant des outils existants Peu de langues africaines ont des outils de détection de langue préexistants (Keet, 2021). Nous avons utilisé Google CLD3 et la bibliothèque Pycld2 pour les langues AfriSenti prises en charge (amharique, oromo et tigrinya).

Détection manuelle de la langue Pour les langues qui ne disposent pas d'un outil préexistant, la détection a été réalisée par des locuteurs natifs. Par exemple, les annotateurs qui sont des locuteurs natifs de Twi et de Xitsonga ont manuellement étiqueté 2 000 tweets dans ces langues. De plus, comme les locuteurs natifs recueillaient les tweets en arabe algérien, ils ont supprimé tous les tweets possibles exprimés dans une autre langue ou une variation arabe différente.

Détection de la langue à l'aide de modèles linguistiques pré-entraînés Pour réduire les efforts consacrés à la détection de la langue, nous avons également utilisé un modèle linguistique pré-entraîné affiné sur 2 000 tweets annotés manuellement (Caswell et al., 2020) pour identifier le twi et le xitsonga. Malgré nos efforts pour détecter les langues, nous notons que, le multilinguisme étant courant dans les sociétés africaines, le jeu de données final contient certains tweets mélangeant plusieurs langues (code-mixed).

## 4.3 Anonymisation et prétraitement des tweets

Nous avons anonymisé les tweets en remplaçant toutes les mentions @ par @user et supprimé toutes les URLs. Pour les ensembles de tests de la langue nigériane, nous avons également mis en minuscules les tweets (Muhammad et al., 2022).

## 5 défis de l'annotation des données

Les échantillons de tweets ont été sélectionnés au hasard en fonction des différentes stratégies de collecte. Ensuite, à l'exception des langues éthiopiennes, chaque tweet a été annoté par trois locuteurs natifs.

Nous avons utilisé le guide d'annotation Simple Sentiment Questionnaire de Mohammad (2016) et utilisé le vote majoritaire (Davani et al., 2021) pour déterminer l'étiquette de sentiment finale pour chaque tweet (Muhammad et al., 2022). Nous avons écarté les cas où tous les annotateurs étaient en désaccord. Les jeux de données des trois langues éthiopiennes (amharique, tigrinya et oromo) ont été annotés par deux annotateurs indépendants, puis curatés par un troisième individu plus expérimenté qui a décidé des étiquettes finales de référence.

Prabhakaran et al. (2021) ont montré que le vote majoritaire dissimule des désaccords systématiques entre les annotateurs résultant de leurs antécédents et expériences socioculturels. Par conséquent, nous publions toutes les étiquettes individuelles à la communauté de recherche. Nous rapportons les scores de kappa marginaux libres multi-évaluateurs (Randolph, 2005) dans le Tableau 5, car les scores ajustés par rapport au hasard, tels que le Fleiss-κ, peuvent être faibles malgré un accord élevé en raison des distributions d'étiquettes déséquilibrées (Falotico et Quatto, 2015; Matheson, 2019; Randolph, 2005). Nous avons obtenu des niveaux d'accord intermédiaires à bons (0,40 − 0,75) pour toutes les langues, à l'exception de l'Afaan Oromo pour lequel nous avons obtenu un score d'accord relativement faible en raison des défis d'annotation que nous abordons dans la Section 5.

Le tableau 6 montre le nombre de tweets dans chacun des 14 ensembles de données. La collection de tweets de Hausa est la plus grande de toutes les séries de données et celle de Xitsonga est la plus petite. La figure 3 montre la distribution des classes étiquetées dans les ensembles de données. Nous observons que la distribution pour certaines langues comme ha est assez équitable tandis que dans d'autres comme pcm, la proportion de tweets dans chaque classe varie considérablement. L'annotation de l'opinion pour les langues africaines présente certains défis (Muhammad et al., 2022) que nous mettons en évidence ci-dessous.

Haoussa, igbo et yorùbá sont des langues tonales, ce qui contribue à la difficulté de la tâche car le ton est rarement entièrement rendu sous forme écrite. Par exemple, en haoussa, Bàaba signifie papa et Baabà signifie maman (généralement écrit Baba sur les médias sociaux), et en yorùbá, èdè signifie langue, et edé signifie écrevisses (généralement écrit ede sur les médias sociaux).

De plus, l'intonation, qui est cruciale pour la compréhension du tweet, peut ne pas être transmise dans le texte.

E.g., ò nwèkwàrà mgbe i naenwe sense ?

(serez-vous jamais capable de parler raisonnablement? - Vous êtes un imbécile.) et ò nwèkwàrà mgbe i naenwe sense (parfois vous agissez avec une grande maturité. - Je suis impressionné.) sont presque identiques mais portent des sentiments différents (c'est-à-dire, négatifs et positifs, respectivement). Dans ce cas, la différence d'intonation peut ne pas être claire, ni en raison de la (non)utilisation de la ponctuation, ni en raison de l'absence de contexte.

Twi Une partie importante des tweets en twi étaient ambigus, ce qui rendait difficile de catégoriser le sentiment avec précision. Certains tweets contenaient des symboles non présents dans l'alphabet Twi, ce qui est une occurrence fréquente en raison du manque de support pour certaines lettres Twi sur les claviers (Scannell, 2011). Par exemple, "ɔ" est remplacé par la lettre anglaise "c", et "ɛ" est remplacé par "3".

p07-01.png

Tableau 5 : Scores d’accord inter-annotateurs à l’aide du kappa multi-évaluateur marginal libre (Randolph, 2005) pour les différentes langues.

p07-02.png

Tableau 6 : Partitions et tailles des jeux de données AfriSenti. Nous n'allouons pas de partitions d'entraînement pour l'Afaan Oromo (orm) et le Tigrinya (tir) en raison de la taille limitée des données et ne les évaluons que dans un cadre de transfert zéro-shot dans la section §6.

De plus, les tweets étaient souvent annotés comme négatifs (cf. Figure 3) en raison de certaines expressions courantes qui pouvaient être perçues comme offensantes selon le contexte. Par exemple, "Tweaa" était autrefois considéré comme une insulte mais est devenu une expression ludique grâce au trolling, et "gyae gyimii" est couramment utilisé par les jeunes pour dire "arrête" alors que sa signification littérale est "arrête de te moquer".

Portugais mozambicain et xitsonga L'un des défis majeurs pour les annotateurs de données en portugais mozambicain et en xitsonga était la présence de tweets mêlant plusieurs langues et de tweets sarcastiques. Le mélange de langues (code-mixing) dans les tweets a rendu difficile pour les annotateurs la détermination de la signification prévue du tweet car il impliquait plusieurs langues parlées au Mozambique que certains annotateurs ne connaissaient pas. De même, la présence de deux variantes du xitsonga parlées au Mozambique (Changana et Ronga) a ajouté à la complexité de la tâche d'annotation. De plus. Nous avons exclu de nombreux tweets du jeu de données final car le sarcasme présent dans les tweets était une autre source de désaccord entre les annotateurs.

Pour les langues éthiopiennes Afaan Oromo et Tigrinya, les défis comprenaient la recherche d'annotateurs et le manque de connexion Internet fiable et d'accès aux ordinateurs personnels. Bien que nous ayons formé les annoteurs Oromo, nous avons observé de graves problèmes dans la qualité des données annotées, ce qui a conduit à un faible score d'accord.

Pour l'arabe algérien, le principal défi était l'utilisation du sarcasme. Lorsque cela a provoqué un désaccord parmi les annotateurs, le tweet a été étiqueté à nouveau par deux autres annotateurs. Si les annotateurs ne sont pas parvenus à s'accorder sur une étiquette finale, le tweet a été écarté. Comme Twitter est également couramment utilisé pour discuter de sujets controversés dans la région, nous avons trouvé un grand nombre de tweets offensants partagés parmi les utilisateurs. Nous avons supprimé les tweets offensants pour protéger les annotateurs et éviter d'inclure de tels exemples dans un jeu de données d'analyse de sentiments.

## 6 Expériences

## 6.1 Configuration

Pour nos expériences de référence, nous avons considéré trois configurations : (1) des modèles de référence monolingues basés sur des modèles de langage pré-entraînés multilingues pour 12 langues AfriSenti avec des données d'entraînement, (2) un entraînement multilingue de toutes les 12 langues et leur évaluation sur un test combiné de toutes les 12 langues, (3) un transfert zéro-shot vers l'oromo (orm) et le tigrinya (tir) à partir de l'une des 12 langues avec des données d'entraînement disponibles. Nous avons utilisé une configuration standard pour l'ajustement fin de classification de textes sur HuggingFace avec un taux d'apprentissage de 2e−5 pour les PLM plus petits et 1e−5 pour les PLM plus grands, une taille de lot de 128, et 10 époques.

Modèles de référence monolingues Nous ajustons finement des PLM massivement multilingues entraînés sur 100 langues du monde entier ainsi que des PLM centrés sur l'Afrique entraînés exclusivement sur les langues parlées en Afrique. Pour les PLMs massivement multilingues, nous avons sélectionné deux PLMs représentatifs : XLM-R-{base & large} (Conneau et al., 2020) et mDeBER-TaV3 (He et al., 2021). Pour les modèles centrés sur l'Afrique, nous avons utilisé AfriBERTa-large (Ogueji et al., 2021a) et AfroXLMR-{base & large} (Alabi et al., 2022) — un modèle XLM-R adapté aux langues africaines. AfriBERTa a été pré-entraîné à partir de zéro sur 11 langues africaines, dont neuf des langues AfriSenti, tandis qu'AfroXLMR prend en charge 10 des langues AfriSenti. De plus, nous affinons XLM-T (Barbieri et al., 2022a), un modèle XLM-R adapté au domaine multilingue de Twitter, supportant plus de 30 langues mais moins de langues africaines en raison d'un manque de couverture par l'API linguistique de Twitter (cf. §4).

p08-01.png

Tableau 7 : Scores d'exactitude des références monolingues pour AfriSenti sur les 12 langues avec des partitions d'entraînement. Les résultats sont moyennés sur 5 exécutions.

## 6.2 Résultats expérimentaux

Le tableau 7 montre les résultats des modèles de référence monolingues sur AfriSenti. AfriBERTa a obtenu les pires performances en moyenne (61,7), en particulier pour les langues sur lesquelles il n'a pas été pré-entraîné (par exemple, < 50 pour les dialectes arabes), contrairement aux langues sur lesquelles il a été pré-entraîné, telles que hau, ibo, swa, yor. XLM-R-base a conduit à des performances comparables à celles d'AfriBERTa en moyenne, mais a obtenu de moins bons résultats pour la plupart des langues africaines, à l'exception des dialectes arabes et du pt-MZ. D'autre part, AfroXLMR-base et mDeBERTaV3 obtiennent des performances similaires, bien qu'AfroXLMR-base se comporte légèrement mieux pour kin et pcm par rapport aux autres modèles.

Dans l'ensemble, en considérant des modèles avec jusqu'à 270M de paramètres, XLM-T obtient les meilleures performances, ce qui souligne l'importance d'un pré-entraînement spécifique au domaine. XLM-T se comporte particulièrement bien sur les dialectes arabe et portugais, c'est-à-dire arq, ary et pt-MZ, où il surpasse AfriBERTa de 21,8, 14,2 et 13,0 points F1 et AfroXLMR-base de 4,0, 5,9 et 4,7 points F1 respectivement. AfroXLMR-large obtient les meilleures performances globales et s'améliore par rapport à XLM-T de 2,5 points F1, ce qui montre l'avantage de la mise à l'échelle pour les PLM de grande taille. Néanmoins, la mise à l'échelle est d'une utilité limitée pour XLM-R-large car il n'a pas été pré-entraîné sur de nombreuses langues africaines.

p08-02.png

Tableau 8: Entraînement multilingue et évaluation sur des ensembles de tests combinés de toutes les langues.Nous montrons les scores moyens sur 5 runs.

Nos résultats montrent l'importance du pré-entraînement spécifique au langage et au domaine et soulignent les avantages de l'échelle pour les modèles pré-entraînés de manière appropriée.

Le tableau 8 montre les performances des modèles multilingues ajustés sur les données d'entraînement combinées et évalués sur les données de test combinées de toutes les langues. Comme précédemment, AfroXLMR-large réalise les meilleures performances, surpassant AfroXLMR-base, XLM-R-large et XLM-T-base de plus de 2,5 points F1.

Enfin, le Tableau 9 montre la performance de transfert croisé sans apprentissage (zero-shot) des modèles entraînés sur différentes langues sources avec des données d'entraînement disponibles dans les langues de test uniquement orm et tir. Les meilleures langues sources sont haoussa ou amharique pour orm et haoussa ou yorùbá pour tir.

Fait intéressant, le haoussa surpasse même un modèle entraîné de manière multilingue. La performance impressionnante pour le transfert entre le haoussa et l'oromo peut être due au fait que les deux appartiennent à la même famille de langues et partagent un système d'écriture latin similaire. De plus, le hausa possède le plus grand jeu de données d'entraînement dans AfriSenti. Il a été démontré que la similarité linguistique et la taille des données de la langue source étaient en corrélation avec un transfert interlinguistique réussi (Lin et al., 2019).

p09-01.png

Tableau 9 : Évaluation zéro-shot sur orm et tir. Toutes les langues sources sont entraînées sur AfroXLMR-large.

Cependant, il n'est pas clair pourquoi le Yorùbá se comporte particulièrement bien pour tir malgré la différence d'écriture. Une hypothèse est que le Yorùbá pourrait être une bonne langue source en général, comme le prétendent Adelani et al. (2022) où le Yorùbá était la deuxième meilleure langue source pour la reconnaissance d'entités nommées dans les langues africaines.

## 7 Conclusion et travaux futurs

Nous avons présenté AfriSenti, une collection de jeux de données Twitter d'analyse de sentiments annotés par des locuteurs natifs dans 14 langues africaines : l'amharique, l'arabe algérien, le haoussa, l'igbo, le kinyarwanda, l'arabe marocain, le portugais mozambicain, le pidgin nigérian, l'oromo, le swahili, le tigrinya, le twi, le xitsonga et le yorùbá, utilisés dans la première tâche partagée SemEval afro-centrée — SemEval 2023 Task 12 : Analyse de sentiments pour les langues africaines (AfriSenti-SemEval). Nous avons rapporté les défis rencontrés lors de la collecte et de l'annotation des données, en plus des résultats expérimentaux dans différents contextes.

Nous publions publiquement les ensembles de données et d’autres ressources, telles que les lexiques de la collection pour la communauté des chercheurs impliqués dans l’analyse des sentiments et les langues sous-représentées. À l'avenir, nous prévoyons d'étendre AfriSenti à d'autres langues africaines et à d'autres sous-tâches d'analyse des sentiments.

## 8 Déclaration éthique

L'analyse automatique de sentiments peut être utilisée abusivement par ceux qui ont le pouvoir de réprimer la dissidence. Ainsi, nous interdisons explicitement l'utilisation des ensembles de données à des fins commerciales ou par des acteurs étatiques, sauf autorisation explicite des créateurs des ensembles de données. Les systèmes de sentiment automatiques ne sont pas non plus fiables au niveau des instances individuelles et sont impactés par les changements de domaine. Par conséquent, les systèmes entraînés sur nos jeux de données ne doivent pas être utilisés pour prendre des décisions à enjeux élevés pour les individus, comme dans les applications de santé. Voir Mohammad (2022, 2023) pour une discussion complète des considérations éthiques pertinentes à l'analyse des sentiments et des émotions.

## 9 Limites

Lors de la collecte des données, nous avons supprimé les tweets offensants et contrôlé les plus contradictoires en ajoutant une annotation ou en supprimant certains tweets comme expliqué dans la section 5. Nous reconnaissons que l'analyse des sentiments est une tâche subjective et, par conséquent, nos données peuvent encore souffrir du biais d'étiquetage dont souffrent la plupart des jeux de données. Cependant, nous partageons toutes les étiquettes attribuées pour atténuer ce problème et aider la communauté de recherche intéressée par l'étude des désaccords.

Compte tenu de la rareté des données dans les langues africaines, nous avons dû nous appuyer sur des mots-clés et des lieux géographiques pour la collecte des données. Par conséquent, nos jeux de données sont parfois déséquilibrés, comme le montre la Figure 3.

Enfin, bien que nous nous soyons concentrés sur 14 langues, nous avons l'intention de collecter des données pour plus de langues. Nous invitons la communauté à étendre nos ensembles de données et à les améliorer.

## Remerciements

Nous remercions tous les annotateurs bénévoles impliqués dans ce projet. Sans leur soutien et leurs précieuses contributions, ce projet n'aurait pas été possible. Cette recherche a été financée en partie par le Fonds Lacuna, une initiative cofondée par la Fondation Rockefeller, Google.org et le Centre de recherches pour le développement international du Canada.

Les opinions exprimées dans le présent document ne représentent pas nécessairement celles de Lacuna Fund, de son comité directeur, de ses bailleurs de fonds ou de Meridian Institute. Nous sommes reconnaissants à Adnan Ozturel pour ses commentaires utiles sur une ébauche de ce document. Nous remercions Tal Perry de nous avoir fourni l'outil d'annotation LightTag (Perry, 2021). Nous remercions également le Language Technology Group, Université de Hambourg, de nous avoir permis d'utiliser l'outil d'annotation WebAnno (Yimam et al., 2013) pour toutes les tâches d'annotation des langues éthiopiennes. David Adelani reconnaît le soutien du programme DeepMind Academic Fellowship. Enfin, nous sommes reconnaissants du soutien de Masakhane.

## Notes

1 La tâche partagée AfriSenti comptait plus de 200 participants. Voir site web: https://afrisenti-semeval.github.io

2 Par souci de simplicité, nous utilisons le terme langue pour désigner les variétés linguistiques, y compris les dialectes.

3 Les ensembles de données sont accessibles au public sur https://github.com/afrisenti-semeval/afrisent-semeval-2023

4 Le tableau 1 montre un exemple de tweets en arabe marocain/darija écrits en écriture latine et arabe. Pour l'arabe algérien/darja et l'amharique, AfriSenti inclut des données uniquement en scripts arabe et guèze.

5 Le processus de collecte des données a été mené avant le 20 décembre 2022. C'est-à-dire avant le changement de politique qui a eu lieu en 2023.

6 https://blog.twitter.com/engineering/en_us/a/2015/evaluating-language-identification-performance

7 https://github.com/google/cld3

8 https://pypi.org/project/pycld2/

## Références

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire M. Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Basant Agarwal and Namita Mittal. 2016. Machine learning approach for sentiment analysis. In Prominent feature extraction for sentiment analysis, pages 21–45. Springer.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Nana Aba Appiah Amfo and Jemima Anderson. 2019. Multilingualism and language policies in the african context: lessons from ghana.

Jason Angel, Segun Taofeek Aroyehun, Antonio Tamayo, and Alexander Gelbukh. 2020. NLP-CIC at SemEval-2020 task 9: Analysing sentiment in code-switching language using a simple deep-learning classifier. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 957–962, Barcelona (online). International Committee for Computational Linguistics.

JoAnne Banks-Wallace. 2002. Talk that talk: Storytelling and analysis rooted in african american oral tradition. Qualitative Health Research, 12(3):410–426. PMID: 11918105.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022a. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022b. XLM-T: Multilingual language models in Twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266, Marseille, France. European Language Resources Association.

Tadesse Destaw Belay, Abinew Ali Ayele, Getie Gelaye, Seid Muhie Yimam, and Chris Biemann. 2021. Impacts of homophone normalization on semantic models for amharic. In 2021 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pages 101–106.

Erik Cambria, Qian Liu, Sergio Decherchi, Frank Xing, and Kenneth Kwok. 2022. Senticnet 7: a commonsense-based neurosymbolic ai framework for explainable sentiment analysis. Proceedings of LREC 2022.

Jan Carter-Black. 2007. Teaching cultural competence: An innovative strategy grounded in the universality of storytelling as depicted in african and african american storytelling traditions. Journal of Social Work Education, 43(1):31–50.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Chenhua Chen, Zhiyang Teng, Zhongqing Wang, and Yue Zhang. 2022. Discrete opinion tree induction for aspect-based sentiment analysis. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2051–2064.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Aida Mostafazadeh Davani, Mark D'iaz, and Vinodkumar Prabhakaran. 2021. Dealing with disagreements: Looking beyond the majority vote in subjective annotations. Transactions of the Association for Computational Linguistics, 10:92–110.

Peter Sheridan Dodds, Eric M Clark, Suma Desu, Morgan R Frank, Andrew J Reagan, Jake Ryland Williams, Lewis Mitchell, Kameron Decker Harris, Isabel M Kloumann, James P Bagrow, et al. 2015. Human language reveals a universal positivity bias. Proceedings of the national academy of sciences, 112(8):2389–2394.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2020. Ethnologue: Languages of the World. Twenty-third edition. Dallas, Texas: SIL International. Url: http://www.ethnologue.com.

Abdeljalil El Abdouli, Larbi Hassouni, and Houda Anoun. 2017. Sentiment analysis of moroccan tweets using naive bayes algorithm. International Journal of Computer Science and Information Security (IJCSIS), 15(12).

Chris Chinenye Emezue, Hellina Hailu Nigatu, Cynthia Thinwa, Helper Zhou, Shamsuddeen Hassan Muhammad, Lerato Louis, Idris Abdulmumin, Samuel Gbenga Oyerinde, Benjamin Ayoade Ajibade, Olanrewaju Samuel, et al. 2022. The african stopwords project: Curating stopwords for african languages. In 3rd Workshop on African Natural Language Processing.

Rosa Falotico and Piero Quatto. 2015. Fleiss' kappa statistic without paradoxes. Quality & Quantity, 49(2):463–470.

Quintin Gee. 2005. Review of script displays of african languages by current software. New Review of Hypermedia and Multimedia, 11:247 – 255.

Itisha Gupta and Nisheeth Joshi. 2020. Enhanced twitter sentiment analysis using hybrid approach and by accounting local contextual semantic. Journal of intelligent systems, 29(1):1611–1625.

William L Hamilton, Jure Leskovec, and Dan Jurafsky. 2016. Diachronic word embeddings reveal statistical laws of semantic change. arXiv preprint arXiv:1605.09096.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing.

Haoming Jiang, Pengcheng He, Weizhu Chen, Xiaodong Liu, Jianfeng Gao, and Tuo Zhao. 2020. SMART: Robust and efficient fine-tuning for pre-trained natural language models through principled regularized optimization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 2177–2190, Online. Association for Computational Linguistics.

Dr Kaur et al. 2022. Incorporating sentimental analysis into development of a hybrid classification model: A comprehensive study. International Journal of Health Sciences, 6:1709–1720.

C Maria Keet. 2021. Natural language generation requirements for social robots in sub-saharan africa. In 2021 IST-Africa Conference (IST-Africa), pages 1–8. IEEE.

Hoai Bac Le and Huy Nguyen. 2020. Twitter sentiment analysis using machine learning techniques. In International Conference on Computer Science, Applied Mathematics and Applications.

Paul M. A. Lewis. 2009. Ethnologue : languages of the world.

Wei Liang, Yuming Shi, Chi K. Tse, Jing Liu, Yanli Wang, and Xunqiang Cui. 2009. Comparison of co-occurrence networks of the chinese and english languages. Physica A: Statistical Mechanics and its Applications, 388(23):4901–4909.

Yunlong Liang, Fandong Meng, Jinan Xu, Yufeng Chen, and Jie Zhou. 2022. Msctd: A multimodal sentiment chat translation dataset. arXiv preprint arXiv:2202.13645.

Yu-Hsiang Lin, Chian-Yu Chen, Jean Lee, Zirui Li, Yuyan Zhang, Mengzhou Xia, Shruti Rijhwani, Junxian He, Zhisong Zhang, Xuezhe Ma, Antonios Anastasopoulos, Patrick Littell, and Graham Neubig. 2019. Choosing transfer languages for cross-lingual learning. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3125–3135, Florence, Italy. Association for Computational Linguistics.

Bing Liu. 2020. Sentiment analysis: Mining opinions, sentiments, and emotions. Cambridge university press.

Gati L Martin, Medard E Mswahili, and Young-Seob Jeong. 2021. Sentiment classification in swahili language using multilingual bert. arXiv preprint arXiv:2104.09006.

M'hamed Mataoui, Omar Zelmati, and Madiha Boumechache. 2016. A proposed lexicon-based sentiment analysis approach for the vernacular algerian arabic. Research in Computing Science, 110(1):55–70.

Granville J Matheson. 2019. We need to talk about reliability: making better use of test-retest studies for study design and interpretation. PeerJ, 7:e6918.

Million Meshesha and C. V. Jawahar. 2008. Indigenous scripts of african languages. Indilinga: African Journal of Indigenous Knowledge Systems, 6:132–142.

Saif Mohammad. 2016. A practical guide to sentiment annotation: Challenges and solutions. In Proceedings of the 7th Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 174–179, San Diego, California. Association for Computational Linguistics.

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. Computational Linguistics, 48(2):239–278.

Saif M. Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif M. Mohammad, Svetlana Kiritchenko, and XiaoDan Zhu. 2013. Nrc-canada: Building the state-of-the-art in sentiment analysis of tweets. In International Workshop on Semantic Evaluation.

Leila Moudjari, Karima Akli-Astouati, and Farah Benamara. 2020. An Algerian corpus and an annotation platform for opinion and emotion analysis. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 1202–1210, Marseille, France. European Language Resources Association.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. SemEval-2023 task 12: Sentiment analysis for African languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 2319–2337, Toronto, Canada. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021a. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy J. Lin. 2021b. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. Proceedings of the 1st Workshop on Multilingual Representation Learning.

Aissam Outchakoucht and Hamza Es-Samaali. 2021. Moroccan dialect -darijaopen dataset.

Tal Perry. 2021. LightTag: Text annotation platform. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 20–27, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Soujanya Poria, Devamanyu Hazarika, Navonil Majumder, and Rada Mihalcea. 2020. Beneath the tip of the iceberg: Current challenges and new directions in sentiment analysis research. IEEE Transactions on Affective Computing.

Vinodkumar Prabhakaran, Aida Mostafazadeh Davani, and Mark D'iaz. 2021. On releasing annotator-level labels and information in datasets. ArXiv, abs/2110.05699.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, Peter J Liu, et al. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. J. Mach. Learn. Res., 21(140):1–67.

Justus J Randolph. 2005. Free-marginal multirater kappa (multirater k [free]): An alternative to fleiss' fixed-marginal multirater kappa. Online submission.

Andrew J. Reagan, Lewis Mitchell, Dilan Kiley, Christopher M. Danforth, and Peter S. Dodds. 2016. The emotional arcs of stories are dominated by six basic shapes. EPJ Data Science, 5(1):1–12. Copyright - EPJ Data Science is a copyright of Springer, 2016; Last updated - 2017-02-06.

Sebastin Santy, Anirudh Srinivasan, and Monojit Choudhury. 2021. BERTologiCoMix: How does code-mixing interact with multilingual BERT? In Proceedings of the Second Workshop on Domain Adaptation for NLP, pages 111–121, Kyiv, Ukraine. Association for Computational Linguistics.

Kevin P Scannell. 2011. Statistical unicodification of african languages. Language resources and evaluation, 45(3):375–386.

Laura Sterponi and Paul F. Lai. 2014. Culture and language development. In Farzad Sharifian, editor, The Routledge Handbook of Language and Culture, pages 339–356. Routledge, London, UK.

Maite Taboada, Julian Brooke, Milan Tofiloski, Kimberly D. Voll, and Manfred Stede. 2011. Lexicon-based methods for sentiment analysis. Computational Linguistics, 37:267–307.

S Thara and Prabaharan Poornachandran. 2018. Code-mixing: A brief survey. In 2018 International Conference on Advances in Computing, Communications and Informatics (ICACCI), pages 2382–2388.

Peter D. Turney. 2002. Thumbs up or thumbs down? semantic orientation applied to unsupervised classification of reviews. In Annual Meeting of the Association for Computational Linguistics.

Ashima Yadav and Dinesh Kumar Vishwakarma. 2020. Sentiment analysis using deep learning architectures: a review. Artificial Intelligence Review, 53(6):4335–4385.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ali Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In International Conference on Computational Linguistics.

Seid Muhie Yimam, Abinew Ali Ayele, and Chris Biemann. 2019. Analysis of the Ethiopic Twitter Dataset for Abusive Speech in Amharic. In In Proceedings of International Conference On Language Technologies For All: Enabling Linguistic Diversity And Multilingualism Worldwide (LT4ALL 2019), pages 1–5, Paris, France.

Seid Muhie Yimam, Iryna Gurevych, Richard Eckart de Castilho, and Chris Biemann. 2013. WebAnno: A flexible, web-based and visually supported system for distributed annotations. In Proceedings of the 51st Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 1–6, Sofia, Bulgaria. Association for Computational Linguistics.

Lei Zhang, Shuai Wang, and Bing Liu. 2018. Deep learning for sentiment analysis: A survey. Wiley Interdisciplinary Reviews: Data Mining and Knowledge Discovery, 8(4):e1253.

## A Annexe

p14-01.png

Tableau 10 : Tweets annotés avec leurs traductions en anglais.
