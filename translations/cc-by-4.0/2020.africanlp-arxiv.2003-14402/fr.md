> Machine translation (fr) of "Low Resource Neural Machine Translation: A Benchmark for Five African Languages" by Surafel M. Lakew, Matteo Negri, Marco Turchi, https://arxiv.org/abs/2003.14402, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TRADUCTION AUTOMATIQUE NEURALE À FAIBLES RESSOURCES : UN BENCHMARK POUR CINQ LANGUES AFRICAINES

Surafel M. Lakew, Matteo Negri, Marco Turchi

**Affiliations**  
Surafel M. Lakew†+, Matteo Negri+ & Marco Turchi+  
†University of Trento, Trento, Italy  
+Fondazione Bruno Kessler, Trento, Italy  
†,+

## RÉSUMÉ

Les avancées récentes en traduction automatique neuronale (NMT) ont montré des améliorations dans les tâches de traduction pour les langues peu dotées (LRL). Dans ce travail, nous évaluons la traduction automatique neuronale (NMT) entre l'anglais et cinq paires de langues africaines à faible ressource (LRL) (swahili, amharique, tigrigna, oromo, somali [SATOS]). Nous avons rassemblé les ressources disponibles sur les langues SATOS pour évaluer l'état actuel de la NMT pour les LRL. Notre évaluation, comparant un modèle NMT de base à une seule paire de langues contre l'apprentissage semi-supervisé, l'apprentissage par transfert et la modélisation multilingue, montre des améliorations significatives des performances à la fois dans les directions En → LRL et LRL → En. En termes de score BLEU moyen, l'approche multilingue montre les gains les plus importants, jusqu'à +5 points, dans six des dix directions de traduction. Pour démontrer la capacité de généralisation de chaque modèle, nous rapportons également des résultats sur des ensembles de tests multi-domaines. Nous publions les données expérimentales normalisées et les ensembles de test pour les travaux futurs portant sur les défis de la NMT dans des contextes de langues peu dotées, en particulier pour les langues SATOS.

## 1 INTRODUCTION

Depuis l'introduction des réseaux de neurones artificiels récurrents (Sutskever et al., 2014; Cho et al., 2014; Bahdanau et al., 2014) et récemment avec l'utilisation généralisée du modèle Transformer (Vaswani et al., 2017), la NMT a montré une qualité de traduction toujours meilleure (Bentivogli et al., 2018). Malgré ces progrès, le paradigme de la NMT est gourmand en données et présente encore des limites lorsque les modèles sont entraînés sur de petits corpus parallèles (Koehn & Knowles, 2017). Malheureusement, la plupart des 7 000+ langues et variétés linguistiques actuellement parlées dans le monde relèvent de cette condition de faible ressource. Pour ces langues, l’absence de modèles NMT utilisables crée une barrière dans les dimensions sociales, économiques et politiques de plus en plus numérisées. Pour surmonter cette barrière, la construction de modèles de NMT efficaces à partir d'ensembles d'entraînement de petite taille est devenue un défi majeur dans la recherche en MT.

Les progrès récents, cependant, ont montré la possibilité d'apprendre de meilleurs modèles même dans ce scénario difficile. Les approches prometteuses reposent sur l'apprentissage semi-supervisé (Sennrich et al., 2016), l'apprentissage par transfert (Zoph et al., 2016) et les solutions multilingues NMT (Johnson et al., 2017; Ha et al., 2016). Cependant, en raison des problèmes de disponibilité des ressources et de la priorité donnée aux bancs d'essai d'évaluation bien établis, la couverture linguistique et géographique de la NMT n'a pas encore atteint de nouveaux sommets. Cela nécessite une étude plus approfondie de l'état actuel de la NMT en utilisant de nouvelles langues, en particulier à un moment où un échange efficace et équitable de l'information à travers les frontières et les cultures est la nécessité la plus importante pour beaucoup.

Par conséquent, les objectifs de ce travail sont : i) pour évaluer et étendre les limites actuelles de la NMT à cinq langues importantes utilisées dans la région de l'Afrique de l'Est (c'est-à-dire le swahili, l'amharique, le tigrigna, l'oromo et le somali), qui n'ont pas encore été largement étudiées dans le cadre de la NMT, ii) pour étudier les forces et les faiblesses de la NMT appliquée aux LRL et définir les problèmes ouverts, iii) pour publier un jeu de données d'entraînement standardisé pour les cinq LRL, ainsi que des ensembles de test multidomaines pour jusqu'à 20 directions, afin d'encourager les recherches futures sur la traduction zero-shot et non supervisée entre LRLs.

## 2 PARAMÈTRES EXPÉRIMENTAUX

## 2.1 ENSEMBLE DE DONNÉES ET PRÉTRAITEMENT

Pour les cinq langues alignées sur l'anglais, nous collectons toutes les données parallèles disponibles du corpus Opus (Tiedemann, 2012), y compris JW300 (Agić & Vulić, 2019), Bible (Christodouloupoulos & Steedman, 2015), Tanzil, et les conférences TED (Cettolo et al., 2012). Pour le pré-entraînement d'un modèle multilingue massif pour nos expériences d'apprentissage par transfert (TL), nous utilisons le corpus des conférences Ted par Qi et al. (2018), qui contient des données parallèles alignées sur l'anglais pour 58 langues mais n'inclut pas celles des langues SATOS. Les données monolingues pour chaque langue SATOS sont extraites des dumps de Wikipédia et du corpus Habit (Rychlỳ & Suchomel, 2016). Notez que, compte tenu des conditions de rareté des données caractérisant les langues SATOS, notre objectif est de collecter tous les corpus disponibles pour ces langues, afin de fournir à terme un ensemble de données standardisées comprenant des benchmarks de test multi-domaines facilitant les recherches futures. Les tableaux 3 et 4 montrent la quantité de données collectées dans des configurations parallèles et monolingues.

Au moment du prétraitement, les données sont divisées en ensembles d'entraînement, de développement et de test. Pour éviter les biais envers des domaines spécifiques, des ensembles de développement et de test équilibrés sont construits en sélectionnant aléatoirement jusqu'à 5K segments. Le matériel restant est laissé comme données d'entraînement, après avoir filtré les segments similaires à ceux contenus dans les ensembles de développement et de test afin d'éviter tout chevauchement potentiel. Ensuite, les données standardisées sont segmentées en unités de sous-mots à l’aide de SentencePiece (Kudo & Richardson, 2018). Les règles de segmentation sont définies à 16K pour tous les modèles, à l'exception des modèles multilingues qui utilisent 32K sous-mots. Lorsque cela est nécessaire, en particulier pour l'évaluation, le kit d'outils Moses Koehn et al. (2007) est utilisé pour tokeniser/détokeniser les segments. Sauf indication contraire, nous utilisons les mêmes étapes de pré-traitement pour entraîner tous les modèles.

## 2.2 TYPES DE MODÈLES ET ÉVALUATION

Pour évaluer différentes approches de NMT sur des LRL, nous entraînons les types de modèles suivants:

i. S-NMT: un total de 10 modèles de paires de langues uniques entraînés pour chaque paire SATOS ↔En.

ii. SS-NMT: modèles semi-supervisés entraînés avec les données parallèles originales d'un modèle S-NMT et des données synthétiques générées avec rétro-traduction pour chaque paire de langues.

iii. TL : modèle enfant adapté pour chaque paire de langues à partir des données parallèles du modèle parent massivement multilingue (M-NMT116).

iv. M-NMT: un modèle multilingue unique entraîné sur l'agrégation de toutes les données SATOS ↔En.

Ces modèles NMT sont évalués sur des ensembles de test multi-domaines lorsqu'ils sont disponibles; sinon, seul l'ensemble de test dans le domaine est utilisé. BLEU (Papineni et al., 2002) est utilisé pour mesurer la performance des systèmes. Lorsque En est la langue cible, les scores BLEU sont calculés sur des paires (hypothèse, référence) détokenisées. Lorsque la cible est une LRL, nous signalons BLEU tokenisé. Des détails supplémentaires sur les types de modèles de traduction automatique neuronale considérés dans notre évaluation sont donnés en Annexe A.3.

## 2.3 PARAMÈTRES DU MODÈLE

Tous les modèles sont entraînés à l'aide de l'implémentation OpenNMT (Klein et al., 2017) du transformeur (Vaswani et al., 2017). Les paramètres du modèle sont définis sur 512 unités cachées et une dimension de plongement, 4 couches d'encodeur-décodeur auto-attentionnel avec 8 têtes. À l'entraînement, nous utilisons une taille de lot de niveau token de 4 096 avec une longueur de phrase maximale de 100. Pour l'inférence, nous conservons une taille de lot de 32 exemples, avec une largeur de faisceau de 5. LazyAdam (Kingma & Ba, 2014) est appliqué à toutes les stratégies avec un taux d’apprentissage initial constant de 2. Compte tenu de la rareté des données, le taux d’abandon (Srivastava et al., 2014) est fixé à 0,3. Les modèles multilingues (M-NMT et M-NMT116) sont exécutés pendant 1M étapes, tandis que les modèles S-NMT, SS-NMT et les étapes d'adaptation de l'approche TL varient en fonction de la quantité de données utilisées. Dans tous les essais, la convergence des modèles est vérifiée en fonction de la perte de validation.

Tableau 1: Scores BLEU pour les directions SATOS ↔ En, les meilleurs résultats spécifiques au domaine sont mis en évidence pour chaque direction, tandis que les caractères gras indiquent les meilleurs résultats globaux en termes de score AVG.

p03-01.png

## 3 RÉSULTATS ET DISCUSSION

Le tableau 1 montre la performance des différents critères de modélisation LRL avec des ensembles de tests multi-domaines. En regardant les modèles NMT à paire unique (S-NMT), nous observons que dans tous les domaines de test, ils sous-performent par rapport aux modèles SS-NMT, TL ou M-NMT en termes de scores BLEU moyennés (AVG). Spécifiquement à chaque domaine, les modèles S-NMT fonctionnent raisonnablement bien sur les ensembles de test intra-domaine, tandis que pour l'ensemble de test Ted hors-domaine, nous observons souvent des dégradations plutôt importantes. Par exemple, sur les ensembles de test Ted Sw/Am/So-En, on observe une baisse constante des performances dans les deux directions de traduction LRL ↔ En. La baisse de performance avec des ensembles de tests comportant un changement de domaine par rapport aux données d'entraînement montre la susceptibilité du NMT dans une condition d'entraînement à faibles ressources. Nous nous attendons à ce que les performances du modèle S-NMT puissent être améliorées avec les modèles plus robustes décrits dans la Sec. A.3.

En effet, les scores AVG BLEU des modèles SS-NMT, TL et M-NMT montrent de meilleures performances dans la plupart des cas par rapport au modèle S-NMT. Spécifiquement, M-NMT réalise les résultats les plus élevés dans six des dix directions. Il est intéressant de noter qu'à l'exception de En→Om/So, toutes les autres améliorations de la M-NMT se produisent lors de la traduction en En, c'est-à-dire dans les directions Am/Ti/Om/So→En. Ces améliorations sont fortement liées au fait que tous les LRL sont appariés avec En, maximisant la distribution des données En à la fois du côté du codeur et du côté du décodeur. M-NMT montre également les plus grandes baisses de performance lorsqu'il est comparé à tous les autres modèles. Ces baisses se produisent particulièrement pour la paire Sw-En, avec une diminution de -1.82 et -3.67 respectivement par rapport aux approches les plus performantes (TL, SS-NMT). De même, une légère dégradation est observée dans les directions En→Am/Ti. Notre observation est que Sw-En peut exploiter la plus grande quantité de données parallèles, suivi par Am-En et Ti-En. Cela indique que les paires les moins dotées en ressources (Om-En et So-En) bénéficient le plus de la modélisation M-NMT. De plus, il est facile de remarquer que la majeure partie de la dégradation des performances se produit lors de la traduction en LRL.

Pour les approches SS-NMT et TL, nos expériences montrent des performances comparables dans la plupart des directions de traduction. Les deux approches surpassent le M-NMT dans un total de quatre directions : le SS-NMT dans En→Sw/Am, tandis que TL dans Sw→En et En→Ti. En comparant SS-NMT et TL, ce dernier montre des performances soit comparables, soit meilleures. Plus particulièrement, pour les paires Om/So-En moins bien dotées en ressources, l'approche TL améliore les résultats de SS-NMT. En effet, ces comparaisons dépendent fortement de plusieurs facteurs : le type de données d'entraînement (monolingues pour SS-NMT, et corpus parallèles pour TL), la taille et la distribution des données, et le décalage de domaine entre les données monolingues et parallèles. Par exemple, pour la paire So-En, le SS-NMT montre une baisse même s'il y a plus de données d'entraînement à partir de l'étape de rétro-traduction. Peut-être, en plus de la mauvaise qualité de la rétro-traduction, la baisse peut être attribuée à la dissimilarité des données monolingues cibles par rapport aux corpus parallèles originaux.

De plus, les performances au niveau du domaine des modèles SS-NMT, TL et M-NMT présentent un schéma similaire à celui du S-NMT. Un aspect intéressant est que les performances sur l'ensemble de test hors domaine (Ted∗ ) montrent une plus grande marge d'amélioration que les ensembles de test dans le domaine, où les meilleures performances proviennent des modèles TL et M-NMT. Par exemple, TL améliore le Sw→En à 19,74 BLEU par rapport au S-NMT de référence à 16,63 et le En→Sw à 14,81 par rapport à 11,92. Notez que ces améliorations peuvent être attribuées à la similarité de domaine entre le modèle M-NMT116 qui est entraîné avec des données Ted talks et utilisé pour les étapes TL. Cependant, en utilisant toutes les paires SATOS, le modèle M-NMT améliore tous les cas de test hors domaine, avec des gains importants dans les paires extrêmement à faibles ressources (Om / So-En). Globalement, en utilisant toutes les données à notre disposition, nous pouvons montrer des améliorations par rapport aux modèles de base S-NMT. Un résumé des problèmes ouverts pour le NMT des LRL basé sur les résultats de ce travail est présenté dans la Section A.4.

## 4 CONCLUSIONS

Dans ce travail, nous avons analysé l'état des approches NMT en utilisant cinq langues à faibles ressources. Notre investigation montre que le modèle de base en paire unique peut être significativement amélioré par les approches de modélisation semi-supervisée, d'apprentissage par transfert et multilingue plus robustes. Cependant, un test sur des données hors domaine montre la mauvaise performance de toutes les approches. Nous espérons que ce travail préparera le terrain pour d'autres recherches sur la modélisation NMT à faibles ressources. Les données, les modèles et les scripts sont disponibles sur https://github.com/surafelml/Afro-NMT. Pour les problèmes ouverts observés dans ce travail, voir la Section A.4.

## Notes

1 Les données, modèles et scripts peuvent être consultés à l'adresse https://github.com/surafelml/Afro-NMT

2 Wikipedia: https://dumps.wikimedia.org/

3 Habit : http://habit-project.eu/wiki/SetOfEthiopianWebCorpora.

4 En considérant la localisation géographique, il existe bien plus de 100 langues dans la Corne de l'Afrique que nous prévoyons d'étudier dans un futur travail.

5 SentencePiece : https://github.com/google/sentencepiece

6 Moses Toolkit : http://www.statmt.org/moses

7 OpenNMT : http://opennmt.net/

## RÉFÉRENCES

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 3204–3210, Florence, Italy, July 2019. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/P19-1310.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, et al. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019, 2019.

Mikel Artetxe, Gorka Labaka, and Eneko Agirre. Unsupervised statistical machine translation. arXiv preprint arXiv:1809.01272, 2018.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. Neural machine translation by jointly learning to align and translate. arXiv preprint arXiv:1409.0473, 2014.

Luisa Bentivogli, Arianna Bisazza, Mauro Cettolo, and Marcello Federico. Neural versus phrase-based mt quality: An in-depth analysis on english-german and english-french. Computer Speech & Language, 49:52–70, 2018.

Nicola Bertoldi and Marcello Federico. Domain adaptation for statistical machine translation with monolingual resources. In Proceedings of the fourth workshop on statistical machine translation, pp. 182–189. Association for Computational Linguistics, 2009.

Isaac Caswell, Ciprian Chelba, and David Grangier. Tagged back-translation. arXiv preprint arXiv:1906.06442, 2019.

Mauro Cettolo, Christian Girardi, and Marcello Federico. Wit3: Web inventory of transcribed and translated talks. In Proceedings of the 16th Conference of the European Association for Machine Translation (EAMT), volume 261, pp. 268, 2012.

Kyunghyun Cho, Bart Van Merriënboer, Caglar Gulcehre, Dzmitry Bahdanau, Fethi Bougares, Holger Schwenk, and Yoshua Bengio. Learning phrase representations using rnn encoder-decoder for statistical machine translation. arXiv preprint arXiv:1406.1078, 2014.

Christos Christodouloupoulos and Mark Steedman. A massively parallel corpus: the bible in 100 languages. Language resources and evaluation, 49(2):375–395, 2015.

Daxiang Dong, Hua Wu, Wei He, Dianhai Yu, and Haifeng Wang. Multi-task learning for multiple language translation. In ACL (1), pp. 1723–1732, 2015.

Sergey Edunov, Myle Ott, Michael Auli, and David Grangier. Understanding back-translation at scale. arXiv preprint arXiv:1808.09381, 2018.

Orhan Firat, Kyunghyun Cho, and Yoshua Bengio. Multi-way, multilingual neural machine translation with a shared attention mechanism. arXiv preprint arXiv:1601.01073, 2016.

Jonas Gehring, Michael Auli, David Grangier, Denis Yarats, and Yann N Dauphin. Convolutional sequence to sequence learning. In Proceedings of the 34th International Conference on Machine Learning-Volume 70, pp. 1243–1252. JMLR. org, 2017.

Jiatao Gu, Yong Wang, Kyunghyun Cho, and Victor OK Li. Improved zero-shot neural machine translation via ignoring spurious correlations. arXiv preprint arXiv:1906.01181, 2019.

Francisco Guzmán, Peng-Jen Chen, Myle Ott, Juan Pino, Guillaume Lample, Philipp Koehn, Vishrav Chaudhary, and Marc'Aurelio Ranzato. Two new evaluation datasets for low-resource machine translation: Nepali-english and sinhala-english. arXiv preprint arXiv:1902.01382, 2019.

Thanh-Le Ha, Jan Niehues, and Alexander Waibel. Toward multilingual neural machine translation with universal encoder and decoder. arXiv preprint arXiv:1611.04798, 2016.

Melvin Johnson, Mike Schuster, Quoc V Le, Maxim Krikun, Yonghui Wu, Zhifeng Chen, Nikhil Thorat, Fernanda Viégas, Martin Wattenberg, Greg Corrado, Macduff Hughes, and Jeffrey Dean. Google's multilingual neural machine translation system: Enabling zero-shot translation. Transactions of the Association for Computational Linguistic, 5:339–351, 2017. URL https://aclweb.org/anthology/Q/Q17/Q17-1024.pdf.

Nal Kalchbrenner and Phil Blunsom. Recurrent continuous translation models. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pp. 1700–1709, 2013.

Diederik Kingma and Jimmy Ba. Adam: A method for stochastic optimization. arXiv preprint arXiv:1412.6980, 2014.

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander M Rush. Opennmt: Open-source toolkit for neural machine translation. arXiv preprint arXiv:1701.02810, 2017.

Tom Kocmi and Ondřej Bojar. Trivial transfer learning for low-resource neural machine translation. arXiv preprint arXiv:1809.00357, 2018.

Philipp Koehn and Rebecca Knowles. Six challenges for neural machine translation. arXiv preprint arXiv:1706.03872, 2017.

Philipp Koehn, Hieu Hoang, Alexandra Birch, Chris Callison-Burch, et al. Moses: Open source toolkit for statistical machine translation. In Proc. of ACL, 2007.

Taku Kudo and John Richardson. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226, 2018.

Surafel M Lakew, Quintino F Lotito, Negri Matteo, Turchi Marco, and Federico Marcello. Improving zero-shot translation of low-resource languages. In 14th International Workshop on Spoken Language Translation, 2017a.

Surafel Melaku Lakew, Mattia Antonino Di Gangi, and Marcello Federico. "Multilingual Neural Machine Translation for Low Resource Languages". In Proceedings of the 4th Italian Conference on Computational Linguistics (CLiC-IT), Rome, Italy, 2017b.

Surafel Melaku Lakew, Aliia Erofeeva, Matteo Negri, Marcello Federico, and Marco Turchi. "Transfer Learning in Multilingual Neural Machine Translation with Dynamic Vocabulary". In 15th International Workshop on Spoken Language Translation (IWSLT), Bruges, Belgium, 2018.

Guillaume Lample, Ludovic Denoyer, and Marc'Aurelio Ranzato. Unsupervised machine translation using monolingual corpora only. In Proceedings of the 6th International Conference on Learning Representations, 2018.

Graham Neubig and Junjie Hu. Rapid adaptation of neural machine translation to new languages. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pp. 875–880. Association for Computational Linguistics, 2018. URL https://aclweb.org/anthology/D18-1103.

Toan Q Nguyen and David Chiang. Transfer learning across low-resource, related languages for neural machine translation. arXiv preprint arXiv:1708.09803, 2017.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting on association for computational linguistics, pp. 311–318. Association for Computational Linguistics, 2002.

Ye Qi, Devendra Singh Sachan, Matthieu Felix, Sarguna Janani Padmanabhan, and Graham Neubig. When and why are pre-trained word embeddings useful for neural machine translation? In Proceedings of NAACL-HLT 2018, pp. 529–535. Association for Computational Linguistics, 2018. URL https://aclweb.org/anthology/N18-2084.

Pavel Rychlỳ and Vít Suchomel. Annotated amharic corpora. In International Conference on Text, Speech, and Dialogue, pp. 295–302. Springer, 2016.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Improving neural machine translation models with monolingual data. arXiv preprint arXiv:1511.06709, 2015.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics, pp. 1715–1725. Association for Computational Linguistics (ACL), 8 2016. ISBN 978-1-945626-03-6. doi: 10.18653/v1/P16-1162.

Nitish Srivastava, Geoffrey E Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. Dropout: a simple way to prevent neural networks from overfitting. Journal of machine learning research, 15(1):1929–1958, 2014.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. Sequence to sequence learning with neural networks. In Advances in neural information processing systems, pp. 3104–3112, 2014.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Wolfgang Menzel. Morpheme-based language modeling for amharic speech recognition. In Human Language Technology. Challenges for Computer Science and Linguistics. Citeseer, 2009.

Jörg Tiedemann. Parallel data, tools and interfaces in opus. In Proceedings of Language Resources and Evaluation (LREC), 2012.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Advances in Neural Information Processing Systems, pp. 6000–6010, 2017.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. Transfer learning for low-resource neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 1568–1575. Association for Computational Linguistics, 2016. URL https://aclweb.org/anthology/D16-1163.

## A ANNEXE

## A.1 LANGUES À FAIBLES RESSOURCES (SATOS)

Tableau 2 : Contexte des langues SATOS considérées dans ce travail. Le nombre de locuteurs suit les estimations fournies par https://www.ethnologue.com (2015).

p07-01.png

## A.2 DONNÉES ET STATISTIQUES

Tableau 3 : Statistiques de données en nombre d'exemples pour chaque paire de langues SATOS jumelée avec l'anglais, dans quatre domaines.

p07-02.png

Tableau 4 : Taille des données monolingues des langues SATOS collectées à partir du Wiki dump et du projet Habit (Rychlỳ & Suchomel, 2016). Notez que le côté monolingue En provient uniquement de Wiki et est sélectionné proportionnellement à chaque donnée monolingue de LRL.

p07-03.png

Figure 1 : Modélisation NMT, de gauche à droite : stratégies mono-paires, semi-supervisées, multilingues et d’apprentissage par transfert.

p08-01.png

## A.3 APPROCHES DE NMT POUR LES LANGUES PEU DOTÉES

## A.3.1 TRADUCTION AUTOMATIQUE NEURONALE

La TA consiste à mapper une séquence de langue source X = x<sub>1</sub>, x<sub>2</sub>,..., x<sub>Lx</sub> dans une langue cible Y = y<sub>1</sub>, y<sub>2</sub>. . . , y<sub>LY</sub>, où L<sub>x</sub> et L<sub>y</sub> peuvent différer. Plusieurs types d’architectures ont été proposées pour modéliser la NMT: récurrente (Kalchbrenner & Blunsom, 2013; Sutskever et al., 2014; Cho et al., 2014; Bahdanau et al., 2014), convolutionnelle (Gehring et al., 2017), et récemment Transformer (TNN) par Vaswani et al. (2017) qui ont montré de meilleures performances et un traitement efficace des jetons d’entrée de manière simultanée. Bien qu'il existe différentes formalisations de NMT pour la représentation de séquence, le principe sous-jacent commun est d'apprendre un modèle de bout en bout. En général, un réseau encodeur lit la séquence d'entrée (X) et crée une représentation latente de celle-ci, tandis qu'un réseau décodeur apprend à générer la séquence de sortie (Y). Dans ce travail, nous utilisons le TNN pour modéliser les systèmes NMT.

TNN est construit à l'aide d'un mécanisme appelé auto-attention, qui calcule les relations entre les différentes positions d'une séquence donnée pour générer des représentations cachées. Tant l'encodeur que le décodeur de TNN constituent une pile de couches d'auto-attention suivies de couches entièrement connectées de type feed-forward (FNN). L'encodeur est composé d'un nombre N de couches similaires. Chacune des N couches comprend deux sous-couches. La première sous-couche est une auto-attention multi-têtes, tandis que la seconde est un FNN. Le côté décodeur est similaire à l'encodeur, sauf qu'une troisième couche d'auto-attention multi-têtes est ajoutée, afin de porter spécifiquement l'attention sur la représentation de l'encodeur. Pour chaque étape de prédiction du jeton cible, une probabilité conditionnelle est calculée en utilisant le jeton précédemment décodé et la séquence source (X):

p08-04.png

Le réseau est entraîné de bout en bout pour trouver les paramètres ˆ θ qui maximisent la log-vraisemblance de l'ensemble d'entraînement {(x<sub>t</sub>, y<sub>t</sub>) : t = 1, . . . , L<sub>y</sub>} :

p08-05.png

L'apprentissage de la traduction automatique neuronale standard (S-NMT) nécessite la disponibilité d'un corpus parallèle aligné de la langue source à la langue cible. Par conséquent, la fonction objective est simplement d'apprendre le mappage à partir des exemples d'entraînement source et cible. De plus, plusieurs objectifs d'apprentissage ont été suggérés pour l'apprentissage de la traduction automatique neuronale, comme illustré dans la Figure 1, que nous discuterons dans les sections suivantes.

## A.3.2 NMT SEMI-SUPERVISÉ

Dans le NMT semi-supervisé (SS-NMT), les données monolingues sont utilisées pour améliorer le modèle S-NMT. La principale méthode de réalisation de la SS-NMT est connue sous le nom de rétrotraduction (Bertoldi & Federico, 2009; Sennrich et al., 2015). Par conséquent, pour améliorer un modèle Source → Cible avec des données monolingues en langue cible, une SS-NMT peut être formalisée en trois étapes: i) entraîner le modèle Cible → Source en inversant les données parallèles, ii) traduire les données monolingues cibles avec le modèle inverse, et iii) entraîner le modèle Source → Cible en fusionnant les données parallèles synthétiques originales et nouvellement générées.

L'attente est que, avec les données augmentées, les performances de traduction Source → Cible puissent être encore améliorées. Il existe d’autres variantes de SS-NMT basées sur la rétrotraduction (Edunov et al., 2018; Caswell et al., 2019), cependant, pour ce travail, nous nous concentrons sur les trois étapes ci-dessus suivant Sennrich et al. (2015).

## A.3.3 NMT FONDÉE SUR L’APPRENTISSAGE PAR TRANSFERT

Zoph et al. (2016) ont proposé un paradigme TL, où un modèle entraîné avec une paire de langues à ressources élevées (parent) est utilisé pour initialiser l'entraînement d'un modèle pour la paire LRL (enfant). Plus tard, l'approche TL est améliorée en incorporant des langues apparentées dans la configuration de transfert parent-enfant (Nguyen & Chiang, 2017; Kocmi & Bojar, 2018). Le parent peut également être entraîné avec des données multilingues à grande échelle (Neubig & Hu, 2018) et adapté à la paire LRL. De plus, en adaptant le vocabulaire parent et les paramètres de modèle associés à la paire enfant/nouvelle LRL (Lakew et al., 2017b) ont montré un TL positif meilleur, également connu sous le nom de TL dynamique.

Compte tenu de la diversité des langues et des scripts d’écriture, dans ce travail, nous utilisons le mécanisme TL dynamique suivant la configuration expérimentale de Lakew et al. (2018). En d'autres termes, en supposant un modèle parent pré-entraîné avec de grandes données multilingues, mais pas les langues SATOS, l'étape TL doit impliquer la personnalisation de la paire LRL. Notre objectif est d'étudier dans quelle mesure le modèle pré-entraîné aide à améliorer une nouvelle paire LRL plutôt que de comparer les différentes approches TL.

## A.3.4 NMT MULTILINGUE

La M-NMT peut être considérée sous l'égide de l'approche TL, cependant, au sein d'un seul modèle (parent) qui regroupe toutes les données parallèles de N paires de langues. Ainsi, le TL peut se produire implicitement, en se basant sur l'hypothèse que la combinaison de toutes les paires de données disponibles apporte plus de diversité au corpus d'entraînement du modèle. Bien qu'il existe plusieurs mécanismes de modélisation M-NMT (Dong et al., 2015; Firat et al., 2016), nous suivons l'approche basée sur un seul encodeur-décodeur (Johnson et al., 2017; Ha et al., 2016), qui fonctionne en ajoutant un indicateur de langue cible au début de chaque exemple de langue source. Notre objectif est d'évaluer de manière comparative l'apport du modèle M-NMT qui tire parti de l'agrégation de toutes les données des langues SATOS.

## A.4 PROBLÈMES OUVERTS

Les résultats rapportés dans le tableau 1 et la discussion confirment ce qui a été rapporté dans la littérature sur la rétro-traduction, l'apprentissage par transfert et la modélisation multilingue pour améliorer les tâches de traduction LRL. Cependant, il reste des problèmes ouverts qui nécessitent une étude plus approfondie en ce qui concerne les langues SATOS et d'autres langues disposant de peu de données d'entraînement :

Langue et données : Comme le montre le tableau 2, nous avons étudié cinq langues qui sont à la fois pauvres en ressources et très diverses. Les caractéristiques variées de ces langues peuvent poser de nouveaux défis, d’autant plus dans le contexte de la NMT à faibles ressources. Cela signifie que chaque langue peut présenter ses caractéristiques qui pourraient nécessiter un critère de modélisation spécialisé. Par exemple, l'Am et le Ti sont des langues hautement morphologiques (Tachbelie et al., 2009), qui pourraient être améliorées avec des méthodes de modélisation d'entrée alternatives à l'approche de segmentation (Kudo & Richardson, 2018) que nous avons utilisée dans ce travail. Plus important encore, la disponibilité des ressources d'entraînement de modèles, tant en format parallèle que monolingue, est limitée. Par conséquent, les approches de génération de données qui peuvent diversifier les exemples existants peuvent être un ingrédient clé pour améliorer encore la performance du modèle actuel. Dans ce sens, Arivazhagan et al. (2019) ont indiqué l'importance de formuler des algorithmes d'apprentissage efficaces et des approches qui peuvent tirer parti d'autres formes de données, telles que la parole et les images.

Décalage de domaine: peut être caractérisé par des scénarios tels que le déséquilibre de domaine au sein d'une donnée d'entraînement ou l'inadéquation de domaine entre une donnée parallèle et monolingue. Les mauvaises performances de chaque type de modélisation sur les conférences Ted sont une bonne indication pour identifier et évaluer facilement la faiblesse de la NMT, plus encore dans le contexte de faibles ressources. De plus, les mauvaises performances du SS-NMT sont un autre exemple où la rétro-traduction peut également nuire aux performances du modèle initial (S-NMT) si les données monolingues sont trop éloignées des données dans le domaine. Ainsi, en l'absence de suffisamment de matériel d'entraînement, l'apprentissage d'un meilleur modèle de traduction en exploitant tous les domaines disponibles est un critère important. Cette direction nécessite un modèle qui peut bien généraliser à travers les domaines tout en minimisant l'effet négatif comme observé dans le cas SS-NMT.

Langue sans ressource : comme nous l'avons noté dans la section 1, la majorité des langues du monde ne disposent pas de matériel d'apprentissage parallèle. Par conséquent, pour les paires de langues avec uniquement des données monolingues (c.-à-d., les langues à zéro ressource), des stratégies de modélisation alternatives sont nécessaires. Nous soulignons cet aspect, considérant qu'une véritable modélisation NMT à faibles ressources devrait viser à permettre et à améliorer la traduction entre les paires LRL. En effet, les progrès récents dans les approches zero-shot (Johnson et al., 2017; Ha et al., 2016) et non supervisées (Artetxe et al., 2018; Lample et al., 2018) demeurent les principales options à explorer. Cependant, à la lumière des études récentes (Neubig & Hu, 2018; Guzmán et al., 2019), qui montrent la faiblesse des approches sans ressources, des investigations supplémentaires sont nécessaires pour des langues telles que SATOS. En d'autres termes, certaines LRL partagent peu de similitudes (par exemple Am vs Sw), et en l'absence de données monolingues comparables et en grande quantité, les scénarios de NMT sans ressources deviennent très difficiles. Dans un tel contexte de ressources rares, l’apprentissage incrémental et l’amélioration des directions sans ressources à partir de données monolingues en tirant parti d’un modèle multilingue (Lakew et al., 2017a; Gu et al., 2019) pourraient être une alternative prometteuse à étudier.
