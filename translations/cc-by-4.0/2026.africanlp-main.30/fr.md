> Machine translation (fr) of "AfriNLLB: Efficient Translation Models for African Languages" by Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe, https://aclanthology.org/2026.africanlp-main.30/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriNLLB: Modèles de traduction efficaces pour les langues africaines

Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe

**Affiliations**  
Yasmin Moslem*  
Aman Kassahun Wassie*  
Amanuel Gizachew Abebe*  
ADAPT Centre  
African Institute for  
Shaggar Institute of  
Trinity College Dublin  
Mathematical Sciences (AIMS)  
Technology (SIT)  
Dublin, Ireland  
Addis Ababa, Ethiopia  
Shaggar city, Ethiopia  
  
  


## Résumé

Dans ce travail, nous présentons AfriNLLB, une série de modèles légers pour une traduction efficace depuis et vers les langues africaines. AfriNLLB prend en charge 15 paires de langues (30 directions de traduction), y compris le swahili, le haoussa, le yoruba, l'amharique, le somali, le zoulou, le lingala, l'afrikaans, le wolof, et l'arabe égyptien, ainsi que d'autres langues officielles de l'Union africaine telles que l'arabe (MSA), le français, le portugais et l'espagnol. Nos données d’apprentissage couvrent la traduction bidirectionnelle entre l’anglais et 13 langues, et entre le français et deux langues (le lingala et le wolof).

Les modèles AfriNLLB sont basés sur NLLB-200 600M, que nous compressons en utilisant l'élagage itératif des couches et la quantification. Nous affinons les modèles élagués sur des corpus parallèles que nous avons constitués pour les langues africaines, en employant la distillation de connaissances à partir d'un modèle enseignant plus grand. Notre travail vise à permettre un déploiement efficace des modèles de traduction pour les langues africaines dans des contextes de ressources limitées.

Nos résultats d'évaluation démontrent que les modèles AfriNLLB atteignent des performances comparables à la ligne de base tout en étant significativement plus rapides. Nous publions deux versions des modèles AfriNLLB, une version Transformers qui permet un ajustement fin supplémentaire et une version CTranslate2 pour une inférence efficace. De plus, nous publions toutes les données d'entraînement que nous avons utilisées pour affiner les modèles de référence et les modèles élagués afin de faciliter d'autres recherches.

## 1 AfriNLLB: Contexte et motivation

L'Afrique est un continent linguistiquement riche, avec plus de 2 000 langues natives (Grimes, 1996 ; Heine et Nurse, 2000). Bien que les langues africaines comptent des millions de locuteurs natifs, la plupart d’entre elles sont des langues à faibles ressources (Azime et al., 2024; Wassie, 2024; Adelani et al., 2025b; Farouq et al., 2025; Ojo et al., 2025). Il en résulte une pénurie de jeux de données et de modèles africains pour diverses tâches de traitement automatique des langues, y compris la traduction automatique (TA). Étant donné que les ressources de MT pour les langues africaines sont dispersées à travers de multiples sources, la collecte de ces ressources pour affiner les modèles open source est coûteuse et prend du temps. De plus, fournir un soutien à la traduction aux locuteurs de ces langues à faibles ressources dans les secteurs gouvernemental et de la santé reste un défi important (Anastasopoulos et al., 2020; Wassie et al., 2025).

AfriNLLB cherche à combler cette lacune en fournissant des modèles de traduction efficaces et des données d'entraînement organisées.<sup>1,2</sup> La sélection des langues pour AfriNLLB a pris en compte plusieurs facteurs, notamment le nombre de locuteurs natifs en Afrique et la disponibilité des jeux de données. Les modèles AfriNLLB sont basés sur NLLB-200 (Costa-jussà et al., 2022), et prennent en charge 15 paires de langues (30 directions de traduction), dont 10 langues africaines natives: swahili, haoussa, yoruba, amharique, somali, zoulou, lingala, afrikaans, wolof et arabe égyptien (cf. tableau 1). De plus, nous incluons 5 des langues officielles de l'Union africaine, à savoir l'arabe (MSA), l'anglais, le français, le portugais et l'espagnol. Puisque plusieurs langues africaines partagent une partie de leur lexique avec ces langues en raison des contacts historiques, les modèles multilingues peuvent exploiter cette similarité linguistique par l'apprentissage par transfert des langues bien dotées pour améliorer les performances des langues peu dotées (Liu et al., 2020; Fan et al., 2021).

AfriNLLB est une série de modèles multilingues open-source efficaces pour les langues africaines, motivés par de multiples objectifs:

Collecte et curation de jeux de données d'entraînement bilingues pour les langues africaines

Construire des modèles MT légers spécialisés dans la traduction des langues africaines, en utilisant des approches de compression telles que l'élagage et la quantification

p02-01.png

Tableau 1: Langues africaines dans AfriNLLB

p02-02.png

Tableau 2 : Langues non natives dans AfriNLLB

Mise en open source du code, des données d'entraînement et des modèles que nous avons créés

Partage de nos approches et des leçons apprises pour faciliter les travaux futurs dans ce domaine

## 2 Données

Nous utilisons un ajustement fin multi-étapes avant et après l'élagage du modèle. Tout d'abord, nous ajustons la ligne de base NLLB-200 600M pour améliorer les performances pour les langues africaines. Ensuite, nous ajustons finement à nouveau les modèles élagués pour restaurer les performances de traduction. À cette fin, nous collectons des jeux de données principalement dans les langues africaines (swahili, haoussa, yoruba, amharique, somali, zoulou, lingala, afrikaans, wolof et arabe égyptien) et quelques langues à ressources élevées pertinentes (arabe (MSA), français, espagnol, portugais).

## 2.1 Sources de données

Nous recueillons principalement les ensembles de données d’OPUS (Tiedemann, 2012) et de Hugging Face (Lhoest et al., 2021), avec des données supplémentaires de GitHub et d’autres sources en ligne accessibles au public. Cela donne un total de 1,2M d'échantillons pour 11 paires de langues africaines (9 de/vers l'anglais, et 2 de/vers le français). Pour les langues à ressources élevées (arabe, français, espagnol, portugais), nous nous concentrons sur la collecte de seulement 1,5M pour le traitement, le filtrage des données, puis l'échantillonnage de 200k de chaque paire de langues pour l'entraînement. Le tableau 3 résume les données avant et après le filtrage, tandis que le tableau 6 détaille les sources de données.

## 2.2 Traitement des données

Pour assurer la qualité des données, nous traitons les ensembles de données dans un pipeline en quatre étapes: (i) filtrage à base de règles, (ii) détection de langue, (iii) filtrage sémantique, et (iv) estimation de la qualité. Alors que le filtrage basé sur des règles utilise des règles prédéfinies, les autres étapes du pipeline emploient un modèle pour générer des scores et filtrer les données en fonction d'un seuil. Nous avons expérimenté avec différentes valeurs de seuil et avons trouvé que 0,6 était un choix raisonnable.

Le filtrage basé sur des règles implique la déduplication, la suppression des segments vides et le retrait des balises HTML. Nous filtrons également les paires de phrases dont les longueurs sont inférieures à 3 ou supérieures à 200 caractères. De plus, pour éviter les segments mal alignés, nous retirons les paires de traduction dépassant le ratio de longueur source-cible de 2x.

La détection de la langue élimine les segments qui sont peu susceptibles d'être dans la langue attendue. Nous utilisons deux modèles de détecteurs de langage, AfroLID (Adebara et al., 2022) pour les langues africaines et fastText (Joulin et al., 2017) pour le reste des langues.

Le filtrage sémantique évalue les paires de traductions avec des scores de similarité cosinus dérivés de modèles de plongement de phrases, en utilisant la bibliothèque SentenceTransformers (Reimers et Gurevych, 2019). Pour gérer toutes les langues, nous employons différents modèles de plongement en fonction du support linguistique. Nous utilisons DistilUSE (Reimers et Gurevych, 2020; Yang et al., 2020) pour toutes les paires de langues à ressources élevées et LaBSE (Feng et al., 2022) pour les langues africaines. Nous appliquons le filtrage sémantique pour toutes les langues à l'exception du lingala car nous n'avons pas pu trouver un modèle de plongement qui le supporte.

L'estimation de la qualité est la dernière étape du pipeline de filtrage, dans laquelle nous appliquons une évaluation sans référence de la traduction et excluons les segments inférieurs au seuil. Nous utilisons COMET (Rei et al., 2020) pour les paires de langues à ressources élevées, et le modèle de Masakhane AfriCOMET-QE-STL (Wang et al., 2024) pour les langues africaines.

Après avoir soigneusement traité l'ensemble de données, nous fusionnons les ensembles de données et dédupliquons l'ensemble de données combiné pour éviter la répétition de différentes sources. Nous avons obtenu un total de 6,4M. Cependant, pour atténuer le déséquilibre des données, nous avons réduit l'échantillonnage des langues à fortes ressources à seulement 200k par paire de langues. Cela donne un total de 1,6M échantillons (3,2M échantillons bidirectionnels, après inversion du jeu de données), que nous utilisons pour l'entraînement. La taille du jeu de données pour chaque direction de langue est présentée dans le Tableau 3, et détaillée dans le Tableau 6.

## 2.3 Validation et données d'essai

Nous utilisons Flores200<sup>3</sup> (Costa-jussà et al., 2022) pour la validation et le test, car il couvre toutes les langues de nos expériences. Nous utilisons la partition dev (997 segments) de Flores200 pour la validation pendant l'entraînement, ainsi que pour l'évaluation de l'importance des couches dans le cadre de l'élagage itératif des couches (cf. Section 3), et nous utilisons la partition devtest (1 012 segments) pour les tests et l'évaluation de nos modèles.

p03-01.png

Tableau 3 : Tailles de corpus parallèles avant et après traitement depuis et vers l'anglais et le français. Étant donné que toutes les données sont inversées pour créer la direction de traduction opposée, la taille finale de l'ensemble de données est effectivement doublée.

## 3 Méthodologie

Dans nos expériences, nous appliquons l'élagage itératif des couches au modèle NLLB-200 600M après l'avoir affiné sur le jeu de données d'entraînement. Cette approche identifie et supprime progressivement les couches dont la contribution à la qualité de la traduction est minimale, une couche à la fois. Les modèles élagués résultant de ce processus sont ensuite affinés à nouveau pour restaurer la plupart de la qualité de traduction du modèle de base. Les modèles qui en résultent sont plus petits et plus rapides tout en conservant ou en surpassant la qualité de la ligne de base. Les points suivants détaillent le processus.

Évaluation de l'importance des couches : Nous effectuons une évaluation de l'importance des couches en mesurant la performance de traduction sans chaque couche. Dans cette approche gourmande d’élagage de couches (Peer et al., 2022 ; Rostami et Dousti, 2024 ; Moslem et al., 2025 ; Moslem, 2025), pour élaguer n + 1 couches, une seule couche optimale à élaguer doit être ajoutée à la solution déjà connue pour l’élagage de n couches. Après avoir identifié et supprimé la couche la moins critique, nous répétons l'évaluation de l'importance de la couche sur les couches restantes jusqu'à atteindre notre cible d'élagage n. Nous observons que si la suppression de certaines couches du modèle (par exemple, la première ou la dernière couche) dégrade considérablement les performances de traduction, d'autres entraînent des baisses de performance minimales. Conformément à Moslem (2025), nous utilisons la métrique chrF++ pour l'évaluation de l'importance des couches, tant pour une meilleure efficacité que pour une meilleure qualité. Nous utilisons la partition dev du jeu de données Flores200, principalement lorsque les langues africaines sont les cibles, pour améliorer leur qualité de traduction. À l'avenir, nous prévoyons d'expérimenter en utilisant les deux directions.

Élagage des couches : Nous élaguons de manière itérative une couche de décodeur à la fois, en sélectionnant la couche dont la suppression a le moins d’impact négatif sur la qualité de traduction, mesurée par les scores chrF++. À chaque itération, nous évaluons les performances de traduction du modèle élagué sur la partition dev du jeu de données Flores200, après avoir supprimé chaque couche candidate. La couche dont le retrait donne la meilleure performance est finalement élaguée. Ce processus se poursuit jusqu'à ce qu'un nombre prédéfini de couches (4, 6 ou 8 couches) ait été supprimé. En supprimant itérativement les couches les moins importantes, cette méthode guidée par la performance produit un modèle plus compact qui peut être affiné davantage pour retrouver la qualité de traduction du modèle original. Nous avons également expérimenté l'élagage de couches intermédiaires et avons constaté que l'élagage itératif des couches donne de meilleurs résultats (cf. section 4.1).

p04-01.png

Tableau 4 : Performance moyenne par direction de traduction. La catégorie en ↔ xx inclut 13 paires de langues (26 directions de traduction), tandis que la catégorie fr ↔ xx inclut 2 paires de langues pour le lingala et le wolof (4 directions de traduction). Les modèles élagués sont jusqu'à 20 % plus rapides que la référence sans quantification, et 57 % plus rapides avec la quantification float16. Bien que plus efficaces, la qualité de traduction des modèles compressés est comparable à celle du modèle NLLB-200 affiné. Le tableau 5 détaille les résultats expérimentaux.

Affinage: Nous employons un affinage en plusieurs étapes. Tout d'abord, nous ajustons le modèle NLLB-200 de base sur l'ensemble de données d'entraînement pour améliorer sa qualité pour les langues africaines. Étant donné que l'élagage des modèles ajustés entraîne une dégradation des performances, l'étape d'élagage est suivie par l'ajustement fin du modèle élagué pour 1 époque à l'aide du jeu de données d'entraînement (cf. Section 2). Pendant l'entraînement, nous utilisons un taux d'apprentissage de 5e-5, une taille de lot de 8, des étapes d'accumulation de gradients de 4, et un arrêt précoce avec une valeur de patience de 10 exécutions d'évaluation. L'évaluation a lieu toutes les 1000 étapes d'entraînement. Le modèle final sauvegardé est le meilleur modèle basé sur le score de perte d'évaluation. L'entraînement est effectué sur un GPU A40 48GB. Nous utilisons le framework Transformers<sup>4</sup> (Wolf et al., 2020) pour l'entraînement. Comme l'illustre le Tableau 4, cette étape d'affinage permet de récupérer la qualité de traduction du modèle de base.

Distillation des connaissances: Pour améliorer la qualité de nos modèles, nous utilisons la distillation des connaissances au niveau de la séquence (Kim et Rush, 2016; Crego et Senellart, 2016; Gandhi et al., 2023), où le modèle de l'étudiant est affiné sur une combinaison de données authentiques et de données synthétiques générées par le modèle de l'enseignant pour le même ensemble de données d'entraînement. Dans ce cas, le modèle enseignant est le modèle de base NLLB-200 3.3B, tandis que les modèles élèves sont le modèle de base NLLB-200 600M, puis les modèles élagués basés sur notre version affinée. Après avoir généré les données, nous les filtrons en supprimant les doublons (correspondances exactes du côté cible des données authentiques), et nous suivons le pipeline de filtrage que nous utilisons pour le traitement des données d'entraînement originales (cf. Section 2). Les données de distillation des connaissances après filtrage sont de 568k segments pour les langues africaines.

## 4 Évaluation et résultats

Pour l'inférence, nous utilisons CTranslate2<sup>5</sup> (Klein et al., 2020), avec une taille de faisceau de 3 et une taille de lot de 1024 tokens, sur un GPU A40 48 Go.

Pour évaluer nos systèmes, nous avons calculé les scores BLEU (Papineni et al., 2002) et chrF++ (Popović, 2017), tels qu'implémentés dans la bibliothèque sacreBLEU<sup>6</sup> (Post, 2018). Pour l'évaluation sémantique, nous utilisons AfriCOMET (Wang et al., 2024) pour les langues africaines, et COMET (Rei et al., 2020) pour l'arabe et les langues européennes.<sup>7</sup>

Le processus d'élagage itératif des couches de 4 couches de décodeur a créé un modèle 548M qui est 23% plus rapide en moyenne que la ligne de base. De plus, la dégradation de la qualité causée par l'élagage a été atténuée grâce à un réglage fin et à la distillation des connaissances. Comme le démontre le Tableau 4 et comme l'explique le Tableau 7, à la fin du processus, le modèle élagué pouvait retrouver la plupart de la qualité de traduction du modèle de référence. De plus, la quantification (float16) du modèle élagué a encore amélioré les performances d'inférence, rendant le modèle 57% plus rapide que la base de référence.

## 4.1 Étude d'ablation

Dans cette étude d'ablation, nous comparons trois scénarios : (i) supprimer les couches intermédiaires<sup>8</sup> au lieu de déterminer itérativement les couches à supprimer en se basant sur l'évaluation de l'importance des couches (cf. Section 3), (ii) élaguer à la fois les couches de l'encodeur et du décodeur au lieu d'élaguer uniquement les couches du décodeur, et (iii) élaguer différentes valeurs de couches du décodeur, à savoir 4, 6 et 8 couches.

Nous observons que l'élagage itératif des couches surpasse nettement l'élagage des couches intermédiaires dans les deux cas de suppression des couches de décodeur uniquement ou des couches d'encodeur et de décodeur. L'ajustement fin après l'élagage est crucial dans tous les cas, car il atténue l'effet de l'élagage sur les performances. La figure 1 illustre quatre modèles élagués, à la fois avant et après le réglage fin:

Middle pruning, 4 decoder layers (Mid 548M)

Middle pruning, 4 encoder layers and 4 decoder layers (Mid 498M)

Iterative pruning, 4 decoder layers (Iter 548M)

Iterative pruning, 4 encoder layers and 4 decoder layers (Iter 498M)

En ce qui concerne le retrait des couches de l'encodeur en plus des couches du décodeur, il n'est pas clair dans quelle mesure cela affecte la qualité. Évidemment, le retrait des couches de l'encodeur réduit davantage la taille du modèle, ce qui peut entraîner une dégradation des performances. Des travaux antérieurs sur la parole (Gandhi et al., 2023; Moslem, 2025) recommandaient de conserver intactes les couches de l'encodeur, ce qui pose la question de savoir si le même concept s'applique aux modèles d'encodeur-décodeur basés sur le texte tels que NLLB-200. Nous avons l'intention d'approfondir cette question dans nos travaux futurs.

De plus, nous avons étudié en profondeur l'effet de conserver toutes les 12 couches de l'encodeur intactes tout en supprimant de manière itérative différents nombres de couches du décodeur. Nous avons expérimenté trois configurations d'élagage, en supprimant 4, 6 ou 8 couches de décodeur, ce qui a donné des modèles avec 12 couches d'encodeur et 8, 6 ou 4 couches de décodeur, respectivement. Comme l'illustrent les figures 2 et 3, l'effet du nombre de couches de décodeur supprimées varie selon les paires de langues, bien que la suppression de jusqu'à 6 couches (50 %) produise des performances similaires ou meilleures par rapport à la ligne de base NLLB-200 600M, grâce au réglage fin avant et après l'élagage. Le tableau 5 détaille davantage les résultats de performance en termes de qualité de traduction et de vitesse d'inférence.

p05-01.png

Figure 1 : Comparaison qualité-efficacité. Les modèles élagués de manière itérative présentent un équilibre supérieur entre vitesse et qualité par rapport aux variantes élaguées au milieu. Les modèles 548M comprennent 12 couches d'encodeur et 8 couches de décodeur (c'est-à-dire que 4 couches de décodeur sont élaguées), tandis que les modèles 498M comprennent 8 couches d'encodeur et 8 couches de décodeur (c'est-à-dire que 8 couches sont élaguées, 4 de l'encodeur et 4 du décodeur). Le graphique rapporte les scores chrF++ moyens sur toutes les paires de langues avant et après l'ajustement fin des modèles élagués.

## 5 Conclusions et travaux futurs

Dans ce travail, nous avons présenté AfriNLLB, des modèles légers pour les langues africaines, qui atteignent des gains de performance d'inférence de plus de 20–50 % par rapport à leur référence NLLB-200 600M. Nous publions des modèles de différentes tailles pour répondre à différents besoins.

Nous avons démontré que l'élagage itératif des couches est une approche efficace pour la compression de modèle tout en conservant la qualité de la traduction. La méthode repose sur l'évaluation de l'importance des couches, suivie d'un ajustement fin sur un jeu de données de taille moyenne. Ce processus itératif d'élagage des couches réduit la taille du modèle et accélère l'inférence. Nous mettons à disposition du public les modèles et les données AfriNLLB. En outre, pour garantir la reproductibilité, nous mettons à disposition du public l'ensemble du code de traitement et d'apprentissage.

Dans les futures versions de AfriNLLB, nous prévoyons d'ajouter plus de langues. Les orientations de recherche comprennent l'étude des approches d'augmentation des données en plus de la distillation des connaissances, telles que la rétro-traduction. De plus, nous prévoyons d'étendre notre approche à d'autres architectures, telles que les grands modèles de langage autorégressifs et les modèles uniquement encodeurs.

Nous espérons qu'en publiant les modèles AfriNLLB, les données d'entraînement et le code, nous facilitons davantage la recherche sur les langues africaines, et soutenons la communauté africaine dans le monde entier.

## Notes

1 https://github.com/AfriNLP/AfriNLLB

2 https://hf.co/collections/AfriNLP/afrinllb

* Contribution égale

3 https://hf.co/datasets/facebook/flores

4 https://github.com/huggingface/transformers

5 https://github.com/OpenNMT/CTranslate2

6 https://github.com/mjpost/sacrebleu

7 En particulier, nous avons utilisé le modèle "africomet-mtl" pour AfriCOMET et le modèle "wmt22-comet-da" pour COMET.

8 Pour l'élagage de la couche intermédiaire, nous enlevons les couches 4 à 7 inclusivement.

p09-01.png

p09-02.png

Figure 2 : Performance de traduction (chrF++) de l'anglais/du français vers les langues africaines.

p09-03.png

p09-04.png

Figure 3 : Performance de traduction (chrF++) des langues africaines vers l'anglais/le français.

p10-01.png

Tableau 5 : Évaluation complète des performances selon les directions de traduction. Les modèles AfriNLLB utilisent diverses configurations de couches encodeur-décodeur (12-8, 12-6, 12-4, 8-8) avec et sans quantification float16.

p11-01.png

Tableau 6 : Statistiques des jeux de données pour toutes les paires de langues. Les valeurs sont indiquées comme Original/Final (K=mille, M=million), et "-" indique que le jeu de données n'est pas utilisé.

p12-01.png

Tableau 7 : Évaluation détaillée des modèles AfriNLLB pour chaque direction linguistique. Globalement, les modèles compressés atteignent une qualité de traduction comparable ou améliorée tout en générant des gains de débit d'inférence significatifs par rapport au modèle de référence NLLB-200 600M.

## Références

Idris Abdulmumin, Satya Ranjan Dash, Musa Abdullahi Dawud, Shantipriya Parida, Shamsuddeen Muhammad, Ibrahim Sa'id Ahmad, Subhadarshi Panda, Ondřej Bojar, Bashir Shehu Galadanci, and Bello Shehu Bello. 2022. Hausa visual genome: A dataset for multi-modal English to Hausa machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6471-6479, Marseille, France. European Language Resources Association.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, and 14 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053-3070. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and Cristina Espa na-Bonet. 2021. MENYO-20k: A multi-domain English-Yor'ub'a corpus for machine translation and domain adaptation. In Proceedings of the Second Workshop on African Natural Language Processing, pages 27-34. Association for Computational Linguistics.

David Ifeoluwa Adelani, Alison Chi, Simbiat Aderibigbe, Butoyi Beatrice, Tumaini Balikwisha, Barkwende Hugues Diallo, Tunde Oluwaseyi Ajayi, Joseph K. O. Oaminu, Ruqayya Nasir Iro, and 12 others. 2025a. AFRIDOC-MT: Document-level MT Corpus for African Languages. arXiv preprint arXiv:2501.06374.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, and 18 others. 2025b. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Rania Al-Sabbagh. 2024. Arzen-multigenre: An aligned parallel dataset of egyptian arabic song lyrics, novels, and subtitles, with english translations. Data in Brief, 54:110271.

Duarte Miguel Alves, Jose Pombal, Nuno M. Guerreiro, Pedro Henrique Martins, Joao Alves, Amin Farajian, Ben Peters, Ricardo Rei, Patrick Fernandes, and 4 others. 2025. WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects. arXiv preprint arXiv:2502.12404.

Antonios Anastasopoulos, Alessandro Cattelan, ZiYi Dou, Marcello Federico, Christian Federmann, Dmitriy Genzel, Franscisco Guzmán, Junjie Hu, Macduff Hughes, and 9 others. 2020. TICO-19: the Translation Initiative for COvid-19. In Proceedings of the 1st Workshop on NLP for COVID-19 (Part 2) at EMNLP 2020, Online. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432-444, Miami, Florida, USA. Association for Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, and 13 others. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. arXiv preprint arXiv:2502.12301.

Mauro Cettolo, Christian Girardi, and Marcello Federico. 2012. WIT3: Web inventory of transcribed and translated talks. In Proceedings of the 16th Annual Conference of the European Association for Machine Translation, pages 261-268. European Association for Machine Translation.

Christos Christodouloupoulos and Mark Steedman. 2015. A massively parallel corpus: the bible in 100 languages. Language Resources and Evaluation, 49(2):375-395.

Marta R Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, and 29 others. 2022. No Language Left Behind: Scaling human-centered machine translation. arXiv [cs.CL].

Josep Crego and Jean Senellart. 2016. Neural Machine Translation from Simplified Translations. arXiv [cs.CL].

Andreas Eisele and Yu Chen. 2010. MultiUN: A multilingual corpus from united nation documents. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10). European Language Resources Association (ELRA).

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, and 77 others. 2025. Mmteb: Massive multilingual text embedding benchmark. arXiv preprint arXiv:2502.13595.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, and 7 others. 2021. Beyond English-Centric Multilingual Machine Translation. Journal of Machine Learning Research, 22(107):1-48.

Muhammad Hazim Al Farouq, Aman Kassahun Wassie, and Yasmin Moslem. 2025. Bemba Speech Translation: Exploring a Low-Resource African Language. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 354-359, Vienna, Austria (in-person and online). Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 - a benchmark for evaluating machine translation performance. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21-24. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878-891, Stroudsburg, PA, USA. Association for Computational Linguistics.

Sanchit Gandhi, Patrick von Platen, and Alexander M Rush. 2023. Distil-Whisper: Robust knowledge distillation via large-scale pseudo labelling. arXiv [cs.CL].

Barbara F. Grimes. 1996. Ethnologue: Languages of the World, 13th edition. SIL International, Dallas, TX. Summer Institute of Linguistics.

Bernd Heine and Derek Nurse, editors. 2000. African Languages: An Introduction. Cambridge University Press, Cambridge.

Andreea Iana, Goran Glavoči'c, and Heiko Paulheim. 2023. News without borders: Domain adaptation of multilingual sentence embeddings for cross-lingual news recommendation. In Proceedings of the 17th ACM Conference on Recommender Systems. ACM.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of Tricks for Efficient Text Classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427-431, Valencia, Spain. Association for Computational Linguistics.

Yoon Kim and Alexander M Rush. 2016. Sequence-Level Knowledge Distillation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1317-1327, Austin, Texas. Association for Computational Linguistics.

Guillaume Klein, Dakun Zhang, Clément Chouteau, Josep Crego, and Jean Senellart. 2020. Efficient and high-quality neural machine translation with OpenNMT. In Proceedings of the Fourth Workshop on Neural Generation and Translation, pages 211-217, Stroudsburg, PA, USA. Association for Computational Linguistics.

Laban Kumbuga, Joyce Nakatumba-Nabende, Jonathan Mukiibi, and Andrew Katumba. 2024. SALT: Sunbird African language translation corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 5462-5472. ELRA and ICCL.

Quentin Lhoest, Albert Villanova del Moral, Yacine Jernite, Abhishek Thakur, Patrick von Platen, Suraj Patil, Julien Chaumond, Mariama Drame, Julien Plu, and 23 others. 2021. Datasets: A community library for natural language processing. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 175-184, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual Denoising Pre-training for Neural Machine Translation. Transactions of the Association for Computational Linguistics, 8:726-742.

Yasmin Moslem. 2025. Efficient speech translation through model compression and knowledge distillation. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 379-388, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yasmin Moslem, Muhammad Hazim Al Farouq, and John Kelleher. 2025. Iterative layer pruning for efficient translation inference. In Proceedings of the Tenth Conference on Machine Translation, pages 1022-1027, Suzhou, China. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095, Vienna, Austria. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a Method for Automatic Evaluation of Machine Translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

David Peer, Sebastian Stabinger, Stefan Engl, and Antonio Rodríguez-Sánchez. 2022. Greedy-layer pruning: Speeding up transformer models for natural language processing. Pattern Recognit. Lett., 157:76-82.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612-618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post. 2018. A Call for Clarity in Reporting BLEU Scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191, Brussels, Belgium. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A Neural Framework for MT Evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685-2702, Online. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. SentenceBERT: Sentence Embeddings using Siamese BERT-Networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982-3992, Hong Kong, China. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4512-4525, Stroudsburg, PA, USA. Association for Computational Linguistics.

Pedram Rostami and Mohammad Javad Dousti. 2024. CULL-MT: Compression using language and layer pruning for machine translation. arXiv [cs.CL].

Ralf Steinberger, Bruno Pouliquen, Anna Widiger, Camelia Ignat, Tomaž Erjavec, Dan Tufiş, and Dániel Varga. 2006. The JRC-Acquis: A multilingual aligned parallel corpus with 20+ languages. In Proceedings of the Fifth International Conference on Language Resources and Evaluation (LREC'06), Genoa, Italy. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel Data, Tools and Interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214-2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Jörg Tiedemann. 2020. The Tatoeba Translation Challenge - Realistic Data Sets for Low Resource and Multilingual MT. In Proceedings of the Fifth Conference on Machine Translation, pages 1174-1182, Online. Association for Computational Linguistics.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, and 49 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Stroudsburg, PA, USA. Association for Computational Linguistics.

Aman Kassahun Wassie. 2024. Machine translation for ge'ez language. arXiv preprint arXiv:2311.14530, arXiv:2311.14530.

Aman Kassahun Wassie, Mahdi Molaei, and Yasmin Moslem. 2025. Domain-specific translation with open-source large language models: Resourceoriented analysis. arXiv preprint arXiv:2412.05862, arXiv:2412.05862.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, and 13 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinfei Yang, Daniel Cer, Amin Ahmad, Mandy Guo, Jax Law, Noah Constant, Gustavo Hernandez Abrego, Steve Yuan, Chris Tar, and 3 others. 2020. Multilingual Universal Sentence Encoder for Semantic Retrieval. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 87-94, Online. Association for Computational Linguistics.

Biao Zhang, Philip Williams, Ivan Titov, and Rico Sennrich. 2020. Improving massively multilingual neural machine translation and zero-shot translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1628-1639. Association for Computational Linguistics.
