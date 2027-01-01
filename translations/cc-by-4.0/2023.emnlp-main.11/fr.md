> Machine translation (fr) of "Better Quality Pre-training Data and T5 Models for African Languages" by Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, Jimmy Lin, https://aclanthology.org/2023.emnlp-main.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Données de pré-entraînement et modèles T5 de meilleure qualité pour les langues africaines

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Toluwalase Owodunni, Odunayo Ogundepo, David Ifeoluwa Adelani, Jimmy Lin

**Affiliations**  
Akintunde Oladipo1, Mofetoluwa Adeyemi1, Orevaoghene Ahia2, Odunayo Ogundepo1,  
Abraham Toluwalase Owodunni3, David Ifeoluwa Adelani3,4, Jimmy Lin1  
1University of Waterloo  
2University of Washington  
3Masakhane  
4University College London  


## Résumé

Dans cette étude, nous mettons en évidence l'importance d'améliorer la qualité des données de pré-entraînement dans les modèles de langage multilingues. Les crawls web existants ont démontré des problèmes de qualité, en particulier dans le contexte des langues à faibles ressources. Par conséquent, nous introduisons un nouveau corpus de pré-entraînement multilingue pour 16 langues africaines, conçu en auditant soigneusement les corpus de pré-entraînement existants pour comprendre et corriger les problèmes de qualité prévalents. Pour compiler cet ensemble de données, nous procédons à un examen rigoureux des sources de données actuelles pour treize langues au sein de l'un des crawls web multilingues les plus étendus, mC4, et extrayons des données plus propres grâce à un audit méticuleux et à des stratégies de crawling web améliorées. Par la suite, nous pré-entraînons un nouveau modèle basé sur T5 sur cet ensemble de données et évaluons ses performances sur plusieurs tâches en aval. Notre modèle démontre une meilleure efficacité en aval par rapport aux modèles pré-entraînés existants sur quatre tâches de TAL, soulignant le rôle critique que joue la qualité des données dans le pré-entraînement des modèles de langage dans des scénarios peu dotés. Plus précisément, lors de l'évaluation interlingue de QA, notre nouveau modèle est plus de deux fois plus efficace que le T5 multilingue. Tout le code, les données et le modèle sont disponibles publiquement sur https://github.com/castorini/AfriTeVa-keji.

## 1 Introduction

À mesure que les modèles de langage ont gagné en taille et en capacité multilingue ces dernières années, un effort proportionnel a suivi pour sélectionner des données de pré-entraînement (Raffel et al., 2020) afin de soutenir cette croissance et d'améliorer l'alignement des modèles de langage.

Les modèles multilingues antérieurs tels que mBERT (Devlin et al., 2019) et XLM-R (Conneau et al., 2019) ont été entraînés sur des données monolingues issues de Wikipedia et/ou d'autres grandes collectes de données sur le web qui n'incluaient que quelques langues africaines. L’introduction de mC4 (Xue et al., 2021), un ensemble de données au niveau des documents couvrant 101 langues, a contribué à réduire cet écart de couverture. Cependant, des travaux antérieurs (Kreutzer et al., 2022) ont montré que mC4 et les autres corpus de pré-entraînement existants à grande échelle présentent de nombreux problèmes de qualité, en particulier pour les langues africaines peu dotées qu'ils contiennent.

Dans ce contexte, les efforts locaux pour construire des ressources linguistiques pour les langues africaines ont convergé vers deux approches : (1) un pré-entraînement sur de petites données de haute qualité (par exemple, 1 Go) où la plupart des données proviennent de sources propres ou vérifiées comme le domaine de l'actualité (Ogueji et al., 2021). (2) une grande agrégation de toutes les données disponibles (par exemple, 15 − 42 Go) provenant de sources bruyantes ou non vérifiées comme CC-100 (Conneau et al., 2020), et mC4, combinées avec des sources de haute qualité comme les corpus d'actualités (Adelani et al., 2022 ; Alabi et al., 2022 ; Adebara et al., 2022).

Ce compromis entre quantité et qualité est imposé par l'indisponibilité de grandes données de pré-entraînement de qualité pour les langues africaines. Motivés par ce besoin, nous introduisons un nouveau corpus de prétraînement multilingue dans 20 langues africaines. Nous nous appuyons sur l'audit des corpus de pré-entraînement existants de Kreutzer et coll. (2022) pour comprendre les problèmes de qualité prédominants. Pour mC4, ils citent un taux élevé à la fois de phrases dans des langues incorrectes (15,98 % en moyenne) et de contenu non linguistique (11,40 % en moyenne). Nous attribuons ces problèmes à la qualité des sources de données utilisées dans mC4 pour les langues de notre étude et nous concevons des heuristiques pour extraire efficacement du texte monolingue propre.

Plus particulièrement, nous démontrons comment les crawls web à grande échelle et les ensembles de données au niveau des documents, tels que mC4, peuvent être améliorés grâce à un audit méticuleux de leurs sources de documents, c'est-à-dire des URL de base (par exemple, www.voahausa.com). Fait intéressant, pour de nombreuses sources crédibles, mC4 englobe moins de documents que ce qui est réellement disponible. Nous effectuons notre propre crawl web de ces sources, collectant plus de documents que ce qui est présent dans mC4 pour les langues respectives. Nous consolidons le résultat de nos efforts (nettoyage et extraction) avec des données provenant d'autres sources, notamment Wikipedia, et incluons quatre langues bien dotées – l'arabe, l'anglais, le français et le portugais.

Pour évaluer la qualité de notre nouveau corpus, nous pré-entraînons un nouveau LM basé sur T5 sur l'ensemble de données collecté et comparons ses performances sur plusieurs tâches en aval. Notre modèle démontre une efficacité améliorée par rapport aux modèles de langage pré-entraînés existants, soulignant ainsi l'importance des jeux de données soigneusement sélectionnés pour le pré-entraînement des modèles de langage dans des scénarios à faibles ressources. Notre modèle était significativement meilleur que les modèles mT5 de référence sur quatre tâches en aval différentes. Plus précisément, lors de l'évaluation interlingue de QA, notre nouveau modèle atteint plus du double de la performance de T5 multilingue.

## 2 Jeu de données WURA

Nous présentons WURA, un ensemble de données multilingues comprenant 16 langues africaines et 4 langues à ressources élevées couramment parlées sur le continent africain - arabe, anglais, français et portugais.

La curation de WURA a été réalisée en trois étapes : – (i) Audit et nettoyage de mC4 (ii) Exploration de sites web locaux et (iii) Combinaison avec les ressources linguistiques existantes.

## 2.1 Audit et nettoyage de mC4

## 2.1.1 Contamination linguistique

Kreutzer et al. (2022) signalent le taux élevé dans mC4 de contenu non linguistique et de phrases dans des langues incorrectes, les langues africaines étant particulièrement préoccupantes. Les auteurs signalent une perte significative (jusqu'à 50 %) du rappel des phrases correctes dans la langue cible alors qu'ils augmentaient la précision de leur classification automatique des langues.

Notre audit manuel de mC4 corrobore les problèmes documentés. Nous mettons en évidence trois résultats importants : (1) La distribution des sources de documents de mC4 présente une longue traîne. De nombreuses publications de presse individuelles produisent des milliers de documents dans le mC4. (2) Les documents issus de publications d'actualités sont plus susceptibles d'être de meilleure qualité, c'est-à-dire à la fois dans la bonne langue et grammaticalement corrects, par rapport aux documents provenant d'autres sources web. (3) Certains documents proviennent de sites web qui traduisent le contenu en utilisant des outils de traduction en ligne. De tels documents sont souvent un mélange de texte dans la bonne langue et de texte bruyant ou non linguistique, et peuvent être mieux filtrés au niveau de la phrase. Prenant note de tous ces problèmes et conclusions, nous filtrons à trois niveaux :

Niveau corpus. Nous classons d'abord les sites web uniques par ordre décroissant du nombre de documents qu'ils apportent au corpus mC4 pour chaque langue. Ensuite, nous sélectionnons les 20 % de sites web les mieux classés pour chaque langue et collectons les documents provenant des sites web de cette liste. Cela préserve les sources à fort potentiel pour un filtrage ultérieur au niveau des documents.

Niveau document. Au niveau du document, nous filtrons les documents qui ne contiennent pas au moins 5 mots vides en utilisant les mots vides du jeu de données Stopword Lists for African Languages (Caswell et al., 2020).

Niveau passage. Après le filtrage au niveau du document, nous fragmentons l'ensemble de données en passages d'environ 512 jetons. Enfin, nous filtrons les passages qui contiennent moins de 4 mots uniques ou contiennent des répétitions pour plus de 20 % de leur longueur en mots ; ont plus de 40 % de leurs caractères numériques ou contiennent des marqueurs de contenu potentiellement offensant tels que ceux inclus dans le jeu de données Toxicity-200 (NLLB Team et al., 2022) pour la langue pertinente.

Alors que l'audit de mC4 réalisé par Kreutzer et al. (2022) n'a pas révélé une quantité significative de contenu offensant (0,06 % des phrases qu'ils ont auditées) et que nos collectes de données sur le web se sont principalement concentrées sur des publications d'actualités vérifiées, ces filtres garantissent que les contenus non linguistiques et offensants sont éliminés au niveau du passage.

## 2.1.2 mC4 est une excellente source !

L'inclusion par Xue et al. (2021) de l'URL d'où provient chaque document rend le corpus mC4 encore plus utile en tant que source de données. Généralement, plusieurs articles sont collectés à partir du même site Web de base, par exemple, des publications de nouvelles. Pour de nombreuses publications d'actualités qui fournissent un plan du site, nous constatons qu'il y a moins d'articles dans mC4 que ce qui est réellement disponible sur les sites Web. De plus, mC4 ne couvre que jusqu'en août 2020, donc la mise à jour des crawls jusqu'au jour actuel permet d'obtenir plus de données.

Nous initions des crawls ciblés pour de tels sites, ce qui conduit à une augmentation significative (> 100% pour le haoussa et le somali) de la quantité d'articles disponibles par langue. Pour toutes les langues que nous considérons, à l'exception du chichewa, du sesotho, du xhosa et du zoulou, nous collectons 1,39M d'articles (voir le tableau 6) à partir de sources crédibles trouvées dans mC4.

p03-01.png

Tableau 1 : Résultats de classification de MasakhaNews : L'évaluation est réalisée en utilisant le score F1 pondéré et les scores présentés sont moyennés sur 3 graines. AfriTeVa V2 dépasse mT5-base de jusqu'à 10 points. Les scores moyens excluant les langues non présentes dans le corpus mC4 sont également fournis dans AVG SL.

## 2.2 Combinaison avec des ressources linguistiques existantes et des langues non africaines

Suivant les travaux précédents (Alabi et al., 2022 ; Adebara et al., 2022), nous incluons certaines langues non africaines dans nos données de pré-entraînement. Plus précisément, nous incluons plus de 240 000 articles nouvellement extraits de 10 sites d'actualités africains diffusant des articles de presse en anglais, en français et en portugais. Nous incluons également un échantillon de 1,5 million d'articles Wikipédia pour l'anglais et le français, ainsi que des articles Wikipédia écrits en arabe égyptien. Pour les langues africaines, nous incluons tous les articles de Wikipédia. Enfin, nous dédupliquons en utilisant les URL du document. Ce faisant, nous donnons la priorité aux articles d’actualité dans nos analyses ciblées par rapport à leurs homologues existants dans mC4.

Statistiques du jeu de données final. Le tableau 6 présente un résumé statistique de notre jeu de données. L'ensemble de données combiné issu de l'exploration, de la combinaison avec des sources existantes et de la déduplication s'élève à environ 30 Go de données dans toutes les langues et à environ 19 Go pour les langues africaines.

## 3 Configuration expérimentale

## 3.1 Modèle

En utilisant t5x et seqio (Roberts et al., 2022), nous pré-entraînons un modèle T5 (Shazeer, 2020 ; Raffel et al., 2020) avec un tokeniseur à sous-mots d'une taille de vocabulaire de 150 000. Nous effectuons un pré-entraînement pendant 524 288 étapes sur l'objectif de corruption de segments en utilisant l'optimiseur Adafactor. Chaque lot d'apprentissage se compose de 512 exemples, chacun avec une entrée de 512 jetons et une sortie de 114 jetons. Notre nouveau modèle est connu sous le nom d'AfriTeVa V2, un modèle de 428M de paramètres.

## 3.2 Tâches en aval

## 3.2.1 Systèmes de questions-réponses interlingues

Nous avons évalué nos modèles sur l'ensemble de test de AfriQA Ogundepo et al. (2023), un jeu de données interlingue de systèmes de questions-réponses avec des questions dans 10 langues africaines et des passages de référence en anglais ou en français. Nous avons évalué dans des configurations zero-shot génératives interlingues de QA en utilisant des requêtes dans la langue et les passages de référence fournis en anglais.

## 3.2.2 Traduction automatique

Nous avons évalué en utilisant MAFAND-MT (Adelani et al., 2022) − un benchmark de traduction automatique dans le domaine des nouvelles. MAFAND-MT contient quelques milliers de phrases d'entraînement parallèles (2 500-30 000 phrases) pour 16 langues africaines, idéal pour évaluer l'adaptation efficace des LM pré-entraînés à de nouvelles langues et domaines.

## 3.2.3 Résumé

Pour le résumé automatique, nous utilisons XL-Sum (Hasan et al., 2021), un jeu de données de résumé automatique abstrait qui couvre 44 langues, dont 9 langues africaines. Les auteurs établissent de solides références sur les langues peu dotées et bien dotées du jeu de données grâce à l'ajustement fin multilingue de mT5.

## 3.2.4 Classification de textes

Nous utilisons le jeu de données de classification de sujets d'actualités récemment introduit par Adelani et al. (2023) pour 16 langues africaines, MasakhaNews. Les auteurs établissent plusieurs références sur le jeu de données en utilisant à la fois des modèles classiques d'apprentissage automatique et des modèles de langage par ajustement fin ou par prompting.

## 3.3 Modèles de référence

Nous comparons notre nouveau modèle, AfriTeVa V2, avec les variantes de base des modèles T5 multilingues existants : mT5 (Xue et al., 2021), ByT5 (Xue et al., 2022) et FlanT5 (Chung et al., 2022), ainsi que les modèles afrocentrés : AfriTeVa (Ogundepo et al., 2022), AfriMT5 & AfriByT5 (Adelani et al., 2022).

mT5 a été pré-entraîné sur le corpus mC4 qui est le point de départ de ce travail tandis que ByT5 est l'adaptation au niveau octet du modèle mT5. FlanT5 est le modèle T5 affiné par instructions pour des performances améliorées. Les modèles AfriTeVa, AfriMT5 et AfriByT5 offrent une comparaison plus proche étant donné la nature et le focus de notre recherche. Alors qu'AfriTeVa est un modèle T5 pré-entraîné sur un petit corpus (∼1GB), AfriMT5 & AfriByT5 sont adaptés à partir des modèles mT5 et ByT5 en utilisant un pré-entraînement continu. En dehors de AfriTeVa, AfriTeVa V2 a ∼26% moins de paramètres que les autres modèles de référence.

p04-01.png

Tableau 2: Résultats de MAFAND-MT: L'évaluation est faite en utilisant le score BLEU et nous obtenons des performances significativement meilleures en moyenne dans toutes les langues dans les directions en-xx et xx-en, sauf pour ibo et pcm.

## 4 Résultat et discussion

## 4.1 Performance en aval

Dans cette section, nous comparons AfriTeVa V2 aux modèles de référence sur des tâches sélectionnées. Pour chaque tâche en aval, nous évaluons dans les mêmes conditions. Nous avons effectué un réglage fin par langue pour la traduction automatique et la classification de textes, un réglage fin multilingue sur 35K étapes pour le résumé automatique.

## 4.1.1 Réponse aux questions interlingues :

AfriTeVa V2 obtient des résultats très impressionnants dans la tâche de systèmes de questions-réponses interlingues, en particulier pour les langues de nos données de pré-entraînement. Nous effectuons un réglage fin sur l'ensemble d'entraînement du jeu de données Squad 2.0 (Rajpurkar et al., 2016) et évaluons les performances des modèles sur l'ensemble de test AfriQA. Nous comparons les performances sur la prédiction générative des réponses aux passages de référence, avec des requêtes dans la langue et des passages en anglais. Le tableau 4 montre qu’AfriTeVa V2 obtient de bien meilleurs scores F1 et des précisions de correspondance exacte (∼2×) dans 6 langues sur 7 par rapport à l’utilisation de mT5-Base comme modèle de base.

## 4.1.2 Traduction automatique

Nous observons des scores BLEU plus élevés lors de la traduction des langues africaines vers l'anglais que dans la direction inverse. Selon le Tableau 2, nous obtenons un meilleur score en moyenne, dépassant les modèles de base mT5 et AfriMT5 de ∼1-3 points. Alors que les deux modèles de style ByT5 montrent une plus grande efficacité par rapport aux modèles mT5, AfriTeVa V2 améliore constamment les deux résultats pour toutes les langues sauf ibo et pcm, une langue créole basée sur l'anglais.

## 4.1.3 Résumé

Nous réalisons un entraînement multilingue pendant 35 000 étapes et échantillonnons chaque lot à partir d'une seule langue. Le tableau 3 montre que nous égalons les performances de mT5 sur orm & pcm et obtenons des améliorations par rapport aux scores Rouge de référence pour les autres langues que nous considérons, avec yor bénéficiant le plus.

## 4.1.4 Classification de textes

Nos résultats pour la tâche de classification des actualités sont présentés dans le Tableau 1. Nous ajustons AfriTeVa V2 sur MasakhaNews pour chaque langue, en le présentant comme une tâche de texte-à-texte en prédisant la classe de chaque article dans la séquence de décodage et en rapportant les résultats de 3 graines aléatoires. En moyenne, AfriTeVa V2 donne de meilleurs scores F1 sur toutes les langues et a le meilleur score F1 sur 10 des 16 langues.

## 4.2 Discussion

## 4.2.1 Résultats pour le pidgin nigérian

AfriTeVa V2 ne surpasse pas les modèles de référence pour la classification de textes, la traduction automatique et le résumé automatique en pidgin nigérian (pcm). Nous notons qu'AfriTeVa V2 n'a pas été pré-entraîné sur le pidgin nigérian. Comme le pidgin nigérian est un créole basé sur l'anglais, les modèles pré-entraînés sur de grandes quantités de texte en anglais sont censés être performants pour cette langue. Cependant, AfriTeVa V2 a été pré-entraîné sur beaucoup moins de texte anglais que les modèles de référence auxquels nous le comparons, à l'exception d'AfriTeVa. Néanmoins, nous obtenons des résultats pour le pidgin nigérian qui sont compétitifs avec les meilleures références dans les tâches d'évaluation.

## 4.2.2 Impact de la qualité des données sur les LM

Des travaux antérieurs ont montré la corrélation entre la qualité des données utilisées dans le pré-entraînement d’un modèle et la performance du modèle entraîné (Rae et al., 2021 ; Kreutzer et al., 2022 ; Hernandez et al., 2022). L'amélioration d'AfriTeVa V2 par rapport aux modèles de référence dans les tâches en aval suggère que cela est vrai. Nous notons que AfriTeVa V2 surpasse les plus grands AfriMT5 et AfriByT5 (Alabi et al., 2022) qui ont été entraînés sur un corpus mC4 non filtré.

p05-01.png

Tableau 3 : Résultats de XL-SUM : Performance basée sur Rouge-1, Rouge-2 et Rouge-L. AfriTeVa V2 est généralement plus efficace que mT5.

p05-02.png

Tableau 4 : Résultats des systèmes de questions-réponses interlingues : scores d'exactitude F1 et de correspondance exacte (EM) sur l'ensemble de test d'AfriQA (Ogundepo et al., 2023). Pour les deux métriques, AfriTeVa V2 surpasse mT5, à l'exception de twi.

Cependant, notre jeu de données de pré-entraînement, WURA, contient environ 1,5 fois plus de données que mC4 dans 16 langues africaines. Par conséquent, davantage d’expériences sont nécessaires pour séparer les effets de l’échelle de ceux de la qualité des données.

## 5 Modèle AfriTeVa V2 Large

Nous pré-entraînons également une grande variante de AfriTeVa V2 en utilisant la même configuration que le modèle T5-large, à l'exception de la taille du vocabulaire que nous fixons à 150 000, similaire à la configuration de AfriTeVa V2 (base) comme détaillé dans la sous-section 3.1. Nous présentons l'efficacité de l'échelle d'un grand modèle sur les tâches de résumé automatique et de classification de sujets d'actualités dans l'Appendice C.

## 6 Travaux connexes

L'absence d'un grand corpus monolingue a toujours été le principal défi pour tirer parti des avantages de l'auto-apprentissage supervisé pour la construction de représentations et de modèles de langage pour les langues africaines. Les corpus les plus disponibles proviennent principalement de corpus religieux comme la Bible (Resnik et al., 1999) ou JW300 (Agić et Vulić, 2019), de Wikipedia et de l'archive Common Crawl. Ce dernier présente souvent des problèmes de qualité significatifs (Kreutzer et al., 2022).

Les travaux antérieurs sur la construction de modèles de représentation de mots pour les langues africaines ont montré l'importance de développer des plongements FastText avec de petites données de haute qualité (Alabi et al., 2020) plutôt que des plongements FastText pré-entraînés développés à partir de données Common Crawl plus bruitées. L'obtention de telles données de haute qualité est fastidieuse puisqu'elle implique de sélectionner manuellement plusieurs sources vérifiées. Ainsi, les travaux précédents ont priorisé le filtrage des données de Common Crawl pour produire un jeu de données de meilleure qualité pour le pré-entraînement (Conneau et al., 2020; Ortiz Suárez et al., 2019; Xue et al., 2021; Bapna et al., 2022). Cependant, des problèmes de qualité persistent encore dans ces corpus filtrés. Une alternative à cela consiste essentiellement à agréger des données de haute qualité pour les langues africaines provenant principalement de sources vérifiées (Ogueji et al., 2021; Leong et al., 2022; Palen-Michel et al., 2022). Cependant, cela se traduit souvent par un corpus de plus petite taille.

Les modèles actuels avec des performances impressionnantes sur les langues africaines agrègent simplement des données de faible qualité et des données de haute qualité pour le pré-entraînement (Alabi et al., 2022 ; Adebara et al., 2022). La qualité de ces modèles implique qu'il doit y avoir des portions significatives des données qui sont de bonne qualité. À cette fin, nous avons systématiquement et rigoureusement filtré ces données de faible qualité provenant du corpus mC4 pour les langues africaines, à l’instar de l’approche OSCAR. À notre connaissance, aucun travail précédent n'a fait cela. L’ensemble de données OSCAR ne contient que peu de documents pour les langues africaines, par exemple 37,2 Mo pour l’ensemble de données afrikaans, alors que notre corpus filtré contient plus de 4,5 Go.

## 7 Conclusion

Dans ce travail, nous cherchons à remédier au manque de grands jeux de données de prétraînement de qualité pour les langues africaines. Alors que des travaux antérieurs ont souligné les problèmes de qualité dans les jeux de données de prétraînement existants tels que mC4, nous démontrons comment ces jeux de données peuvent être améliorés en auditant leurs sources de documents et en incorporant des méthodes de filtrage de données rigoureuses. Pour mettre en évidence l’efficacité de notre approche et la pertinence de ce nouvel ensemble de données, nous entraînons un nouveau modèle T5, AfriTeVa V2, sur notre ensemble de données. Nos expériences montrent des améliorations significatives sur les bancs d'essai de TAL existants pour les langues africaines, soulignant l'impact des données de pré-entraînement de qualité dans l'entraînement des modèles de langue.

## Limites

La représentativité de notre ensemble de données pose une limitation potentielle. Malgré nos efforts pour collecter des données auprès de plusieurs sites web d'actualités africains, il est possible que notre jeu de données ne capture pas pleinement la diversité et la richesse des articles de presse africains. La dépendance à des sites web spécifiques et l'utilisation du jeu de données mC4, ainsi que des corpus existants, peuvent introduire des biais inhérents que notre travail n'aborde pas.

En outre, notre mise en œuvre de techniques de filtrage à plusieurs niveaux, y compris la suppression du contenu non linguistique dans la langue cible, ne garantit pas la suppression complète de tout le texte dans différentes langues ou d'autres contenus toxiques qui peuvent être présents dans le corpus existant.

Enfin, nous reconnaissons la nécessité de travaux futurs pour inclure davantage de langues africaines. Notre ensemble de données ne couvre que 16 langues, ce qui limite la généralisation de nos résultats à travers le large éventail de langues parlées en Afrique.

## Remerciements

Cette recherche a été soutenue en partie par le Conseil de recherches en sciences naturelles et en génie du Canada (CRSNG) et une subvention AI for Social Good du Waterloo AI Institute. Les ressources informatiques ont été fournies par Compute Ontario et Compute Canada. Nous remercions également le programme Google TRC de nous avoir fourni un accès gratuit au TPU cloud.

## Notes

1 Alors que OSCAR (Suarez et al., 2019; Abadji et al., 2022) comprend 6 langues africaines, trois d’entre elles ont environ 1000 documents. Les 6 langues représentent moins de 200MB au total.

2 Wura signifie Or en Yoruba – avec un raffinage plus poussé, la qualité de nos données et de notre modèle s’améliore.

3 https://www.kaggle.com/datasets/rtatman/stopword-lists-for-african-languages

4 En raison de contraintes d'espace, nous incluons les résultats en annexe.

5 https://oscar-project.org/

6 La propriété hostname de l'interface URL est une chaîne contenant le nom de domaine de l'URL

7 Certains noms d'hôtes peuvent avoir été déplacés vers de nouvelles adresses ou arrêtés définitivement. Dans de tels cas, nous vérifions l'Internet Archive.

8 https://github.com/theyorubayesian/otelemuye

9 https://developers.google.com/search/docs/crawling-indexing/robots/intro

10 https://github.com/castorini/AfriTeVa-keji#dataset

## Références

Julien Abadji, Pedro Ortiz Suarez, Laurent Romary, and Benoît Sagot. 2022. Towards a Cleaner DocumentOriented Multilingual Crawled Corpus. ArXiv, abs/2201.06642.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2022. SERENGETI: Massively Multilingual Language Models for Africa. ArXiv, abs/2212.10785.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Rabiu Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris C. Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Z. Abbott, Mohamed Ahmed, Millicent A. Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing K. Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. In North American Chapter of the Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris C. Emezue, Sana Sabah Al-Azzawi, Blessing K. Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Oluwaseyi Ajayi, Tatiana Moteu Ngoli, Brian Odhiambo, Abraham Toluwase Owodunni, Nnaemeka C. Obiefuna, Shamsuddeen Hassan Muhammad, Saheed Salahudeen Abdullahi, Mesay Gemeda Yigezu, Tajuddeen Rabiu Gwadabe, Idris Abdulmumin, Mahlet Taye Bame, Oluwabusayo Olufunke Awoyomi, Iyanuoluwa Shode, Tolulope Anu Adelani, Habiba Abdulganiy Kailani, Abdul-Hakeem Omotayo, Adetola Adeeko, Afolabi Abeeb, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Raphael Ogbu, Chinedu E. Mbonu, Chiamaka Ijeoma Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola F. Awosan, Tadesse Kebede Guge, Sakayo Toadoum Sari, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Ussen Kimanuka, Kanda Patrick Tshinu, Thina Diko, Siyanda Nxakama, Abdulmejid Tuni Johar, Sinodos Gebre, Muhidin A. Mohamed, Shafie Abdi Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, and Pontus Stenetorp. 2023. MasakhaNEWS: News Topic Classification for African languages. ArXiv, abs/2304.09972.

Željko Agić and Ivan Vulić. 2019. JW300: A Wide-Coverage Parallel Corpus for Low-Resource Languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David R. Mortensen, Noah A. Smith, and Yulia Tsvetkov. 2023. Do All Languages Cost the Same? Tokenization in the Era of Commercial Language Models. ArXiv, abs/2305.13707.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. Curated Embeddings for Low-Resourced Languages: The Case of Yoruba and Twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In International Conference on Computational Linguistics.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi N. Baljekar, Xavier García, Wolfgang Macherey, Theresa Breiner, Vera Axelrod, Jason Riesa, Yuan Cao, Mia Xu Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, Apurva Shah, Yanping Huang, Z. Chen, Yonghui Wu, and Macduff Hughes. 2022. Building Machine Translation Systems for the Next Thousand Languages. ArXiv, abs/2205.03983.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the Wild: Unexpected Challenges on the Path to a Thousand-Language Web Text Corpus. ArXiv, abs/2010.14571.

Hyung Won Chung, Le Hou, S. Longpre, Barret Zoph, Yi Tay, William Fedus, Eric Li, Xuezhi Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac Suzgun, Xinyun Chen, Aakanksha Chowdhery, Dasha Valter, Sharan Narang, Gaurav Mishra, Adams Wei Yu, Vincent Zhao, Yanping Huang, Andrew M. Dai, Hongkun Yu, Slav Petrov, Ed Huai hsin Chi, Jeff Dean, Jacob Devlin, Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. 2022. Scaling Instruction-Finetuned Language Models. ArXiv, abs/2210.11416.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised Cross-lingual Representation Learning at Scale. In Annual Meeting of the Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised Cross-lingual Representation Learning at Scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In North American Chapter of the Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Oluwadara Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris C. Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing K. Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Rabiu Gwadabe, Mboning Tchiaze Elvis, Ikechukwu E. Onyenwe, Gratien Gualbert Atindogbé, Tolulope Anu Adelani, Idris Akinade, Olanrewaju Samuel, Marie-Rosette Nahimana, Th'eogene Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou T. Traoré, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abubakar Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-Speech Tagging for Typologically Diverse African Languages. In Annual Meeting of the Association for Computational Linguistics.

Guillaume Lample and Alexis Conneau. 2019. Cross-lingual Language Model Pretraining. In Neural Information Processing Systems.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Samin, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-Sum: Large-Scale Multilingual Abstractive Summarization for 44 Languages. In Findings.

Danny Hernandez, Tom Brown, Tom Conerly, Nova DasSarma, Dawn Drain, Sheer El-Showk, Nelson Elhage, Zac Hatfield-Dodds, Tom Henighan, Tristan Hume, et al. 2022. Scaling Laws and Interpretability of Learning from Repeated Data. ArXiv, abs/2205.10487.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Taku Kudo and John Richardson. 2018. SentencePiece: A Simple and Language Independent Subword Tokenizer and Detokenizer for Neural Text Processing. In Conference on Empirical Methods in Natural Language Processing.

Colin Leong, Joshua Nemecek, Jacob Mansdorfer, Anna Filighera, Abraham Owodunni, and Daniel Whitenack. 2022. Bloom Library: Multimodal Datasets in 300+ Languages for a Variety of Downstream Tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8608–8621, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. ArXiv, abs/2207.04672.

Kelechi Ogueji, Yuxin Zhu, and Jimmy J. Lin. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. Proceedings of the 1st Workshop on Multilingual Representation Learning.

Odunayo Ogundepo, Tajuddeen R. Gwadabe, Clara E. Rivera, Jonathan H. Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure F. P. Dossou, Abdou Aziz DIOP, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Njoroge Kahira, Shamsuddeen H. Muhammad, Akintunde Oladipo, Abraham Toluwase Owodunni, Atnafu Lambebo Tonja, Iyanuoluwa Shode, Akari Asai, Tunde Oluwaseyi Ajayi, Clemencia Siro, Steven Arthur, Mofetoluwa Adeyemi, Orevaoghene Ahia, Aremu Anuoluwapo, Oyinkansola Awosan, Chiamaka Chukwuneke, Bernard Opoku, Awokoya Ayodele, Verrah Otiende, Christine Mwase, Boyd Sinkala, Andre Niyongabo Rubungo, Daniel A. Ajisafe, Emeka Felix Onwuegbuzia, Habib Mbow, Emile Niyomutabazi, Eunice Mukonde, Falalu Ibrahim Lawan, Ibrahim Said Ahmad, Jesujoba O. Alabi, Martin Namukombo, Mbonu Chinedu, Mofya Phiri, Neo Putini, Ndumiso Mngoma, Priscilla A. Amuok, Ruqayya Nasir Iro, and Sonia Adhiambo. 2023. AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending Small Data Pretraining Approaches to Sequence-to-Sequence Models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135.

Pedro Javier Ortiz Suárez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous Pipelines For Processing Huge Corpora on Medium to Low-Resource Infrastructures. Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, pages 9 – 16, Mannheim. Leibniz-Institut für Deutsche Sprache.

Chester Palen-Michel, June Kim, and Constantine Lignos. 2022. Multilingual Open Text Release 1: Public Domain News in 44 Languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 2080–2089, Marseille, France. European Language Resources Association.

Aleksandar Petrov, Emanuele La Malfa, Philip H. S. Torr, and Adel Bibi. 2023. Language Model Tokenizers Introduce Unfairness Between Languages. ArXiv, abs/2305.15425.

Jack W Rae, S Borgeaud, T Cai, K Millican, J Hoffmann, HF Song, J Aslanides, S Henderson, R Ring, S Young, et al. 2021. Scaling Language Models: Methods, Analysis & Insights from Training Gopher (2021). ArXiv, abs/2112.11446.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the Limits of Transfer Learning With a Unified Text-to-Text Transformer. The Journal of Machine Learning Research, 21(1):5485–5551.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. SQuAD: 100,000+ Questions for Machine Comprehension of Text. In Conference on Empirical Methods in Natural Language Processing.

Philip Resnik, Mari Broman Olsen, and Mona T. Diab. 1999. The Bible as a Parallel Corpus: Annotating the 'Book of 2000 Tongues'. Computers and the Humanities, 33:129–153.

Adam Roberts, Hyung Won Chung, Anselm Levskaya, Gaurav Mishra, James Bradbury, Daniel Andor, Sharan Narang, Brian Lester, Colin Gaffney, Afroz Mohiuddin, Curtis Hawthorne, Aitor Lewkowycz, Alexandru Salcianu, Marc van Zee, Jacob Austin, Sebastian Goodman, Livio Baldini Soares, Haitang Hu, Sasha Tsvyashchenko, Aakanksha Chowdhery, Jasmijn Bastings, Jannis Bulian, Xavier García, Jianmo Ni, Andrew Chen, Kathleen Kenealy, J. Clark, Stephan Lee, Daniel H Garrette, James Lee-Thorp, Colin Raffel, Noam M. Shazeer, Marvin Ritter, Maarten Bosma, Alexandre Passos, Jeremy B. Maitin-Shepard, Noah Fiedel, Mark Omernick, Brennan Saeta, Ryan Sepassi, Alexander Spiridonov, Joshua Newlan, and Andrea Gesmundo. 2022. Scaling Up Models and Data with t5x and seqio. ArXiv, abs/2203.17189.

Noam M. Shazeer. 2020. GLU Variants Improve Transformer. ArXiv, abs/2002.05202.

Pedro Ortiz Suarez, Benoît Sagot, and Laurent Romary. 2019. Asynchronous Pipeline for Processing Huge Corpora on Medium to Low Resource Infrastructures.

Linting Xue, Aditya Barua, Noah Constant, Rami Al-Rfou, Sharan Narang, Mihir Kale, Adam Roberts, and Colin Raffel. 2022. ByT5: Towards a Token-Free Future with Pre-trained Byte-to-Byte Models. Transactions of the Association for Computational Linguistics, 10:291–306.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A Massively Multilingual Pre-trained Text-to-Text Transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Judit Ács. 2019. Exploring BERT's Vocabulary.

## A Données

## A.1 Audit de mC4

Nous visons à identifier des heuristiques garanties pour nous aider à extraire rapidement et de manière fiable du texte monolingue de haute qualité à travers les langues africaines dans mC4. Tout d'abord, nous réduisons l'URL source de chaque document à son nom d'hôte et gardons une liste de noms d'hôtes uniques qui existent pour chaque langue. Pour chaque langue, nous échantillonnons d'abord un nom d'hôte puis échantillonnons 20 documents provenant du nom d'hôte échantillonné. Cette stratégie d'échantillonnage permet non seulement d'auditer plus rapidement plus de documents et de sources, mais aussi de retracer les problèmes de qualité existants aux URL sources qui ont produit les documents. Nous suivons des stratégies d'audit non expert proposées par Kreutzer et al. (2022). De plus, nous visitons également l'URL du nom d'hôte pour vérifier son objectif pour les locuteurs de la langue et traduisons les paragraphes du document en utilisant Google Translate.

## A.2 Exploration du web

Nous publions Otelemuye en open source, un cadre extensible pour des explorations web à grande échelle. Dans notre travail, nous crawlons à un rythme sûr qui ne dégrade pas les performances du site web et respectons les règles que les sites web publient dans leur robots.txt. Dans la mesure du possible, nous incluons la catégorie sous laquelle chaque article a été publié. Cette information peut être utile pour l'identification des domaines dans notre ensemble de données. Nous publions également une liste des principales URL des documents pour chaque langue et invitons les locuteurs natifs à vérifier ces sources pour nous aider à améliorer la qualité de WURA.

p09-01.png

Tableau 5 : Fertilités des tokeniseurs : Nous mesurons les fertilités de nos tokeniseurs avec des tailles de vocabulaire variables en utilisant le jeu de données MasakhanePOS. Le tokeniseur de 150k offre le meilleur compromis en termes de taille et de scores de fertilité pour toutes les langues, en particulier dans la deuxième configuration d'échantillonnage.

## B Tokenisation

Dans des contextes multilingues, la conception des tokeniseurs a un grand impact sur l'utilité et le coût de l'inférence des modèles de langage à travers les langues (Petrov et al., 2023; Ahia et al., 2023). Nous caractérisons la performance de nos tokeniseurs en utilisant la fertilité (Ács., 2019), définie comme le nombre de sous-mots créés par mot (ou par jeu de données) par le tokeniseur. Nous calculons la fertilité sur les langues couvertes par MasakhanePOS (Dione et al., 2023).

Nous entraînons plusieurs modèles de langage unigrammes sur notre jeu de données en utilisant Sentencepiece (Kudo et Richardson, 2018) avec des tailles de vocabulaire allant de 100 000 à 250 000. Comme le montre le tableau 6 ci-dessus, la taille de nos jeux de données varie de plusieurs ordres de grandeur entre les langues. Pour atténuer le traitement inéquitable des langues les moins dotées en ressources parmi celles que nous considérons, nous suivons Guillaume Lample et Alexis Conneau (2019) pour apprendre les modèles de langage unigrammes sur des phrases échantillonnées selon une distribution multinomiale avec des probabilités q<sub>ii=1...N</sub> calculées comme suit :

p09-patch01.png

N désigne le nombre de langues et n<sub>i</sub>, le nombre de phrases dans la langue i. Nous désignons cela comme configuration d'échantillonnage ①. Nous étudions également une configuration d'échantillonnage ② dans laquelle nous suréchantillonnons en outre les langues qui n'ont toujours pas une représentation adéquate après l'échantillonnage de phrases avec les probabilités calculées. Simplement, après avoir calculé les probabilités en utilisant ①, nous suréchantillonnons par un facteur de 10 pour ibo, kin, nya, sna, sot, tir, xho, et un facteur de 5 pour amh, arz, mlg, som. Nous faisons ce choix de facteur de suréchantillonnage en tenant compte de la quantité maximale de données avec lesquelles nous pouvons entraîner le modèle, compte tenu de nos ressources CPU. La fertilité des tokeniseurs entraînés sur les phrases obtenues par les deux configurations d'échantillonnage est présentée dans le Tableau 5.

p10-01.png

Tableau 6 : Statistiques du jeu de données WURA : Nous fournissons le nombre d'articles collectés, d'articles Wikipédia, d'articles mC4 originaux et la taille finale avant le filtrage au niveau du passage pour chaque langue. Au total, nous avons environ 4,7 millions d'articles, soit plus de 1,5 fois ce que mC4 contient dans 16 langues africaines.

p10-02.png

Tableau 7 : Résultats de XL-SUM : Performance basée sur Rouge-1, Rouge-2 et Rouge-L. AfriTeVa V2 Large surpasse AfriTeVa V2 Base pour toutes les langues considérées.

p10-03.png

Tableau 8 : Résultats de classification de MasakhaNews : L'évaluation est réalisée à l'aide du score F1 pondéré et les scores présentés sont moyennés sur 3 graines. AfriTeVa V2 Large améliore marginalement les résultats de Base.

Dans les deux configurations ① et ②, nous obtenons le meilleur compromis entre les distributions de fertilité dans les langues et la taille du vocabulaire à 150 000. Les tokeniseurs obtenus à partir de ② fonctionnent mieux dans l'ensemble, améliorant considérablement la fertilité pour ibo, kin, nya, sna, xho, yor et zul sans affecter négativement la fertilité pour hau et swa.

## C AfriTeVa V2 Large

Nous préentraînons également une grande variante de AfriTeVa V2 et présentons son efficacité en résumé automatique (Tableau 7) et en classification (Tableau 8). Pour le résumé automatique, nous réglons finement les deux modèles pendant 10 époques et faisons de l'inférence en utilisant la recherche par faisceau avec une largeur de 4. Nous obtenons des améliorations par rapport au modèle de base dans les deux tâches, en particulier pour le résumé automatique où ibo bénéficie le plus.
