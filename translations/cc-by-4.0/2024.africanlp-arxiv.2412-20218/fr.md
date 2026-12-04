> Machine translation (fr) of "YAD: Leveraging T5 for Improved Automatic Diacritization of Yorùbá Text" by Akindele Michael Olawole, Jesujoba O. Alabi, Aderonke Busayo Sakpere, David I. Adelani, https://arxiv.org/abs/2412.20218, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## YAD : TIRER PARTI DE T5 POUR UNE DIACRITISATION AUTOMATIQUE AMÉLIORÉE DU TEXTE YORÙBÁ

Akindele Michael Olawole, Jesujoba O. Alabi, Aderonke Busayo Sakpere, David I. Adelani

**Affiliations**  
Akindele Michael Olawole1 ∗, Jesujoba O. Alabi2*, Aderonke Busayo Sakpere1, David I. Adelani3  
1Department of Computer Science, University of Ibadan, Nigeria  
2Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
3University College London  
, 

## RÉSUMÉ

Dans ce travail, nous présentons le jeu de données de référence YAD (Yorùbá Automatic Diacritization) pour évaluer les systèmes de diacritisation du Yorùbá. De plus, nous pré-entraînons un transformeur texte-à-texte, le modèle T5 pour le Yorùbá et avons montré que ce modèle surpasse plusieurs modèles T5 entraînés de manière multilingue. Enfin, nous avons montré que plus de données et des modèles plus grands sont meilleurs pour la diacritisation du Yorùbá.

Introduction Le yorùbá, une langue parlée principalement en Afrique de l'Ouest, est réputé pour sa nature tonale caractérisée par une utilisation importante de diacritiques pour signifier les variations de ton. En Yorùbá et dans de nombreuses autres langues, les signes diacritiques jouent un rôle crucial dans la clarification des significations des mots et dans la prononciation des mots, ce qui rend une diacritisation précise essentielle pour une communication efficace et des tâches de traitement du langage (Skiredj & Berrada, 2024). Cependant, la diacritisation manuelle prend du temps et nécessite une expertise linguistique spécialisée, motivant le développement de systèmes de diacritisation automatiques. Ces dernières années, des progrès significatifs ont été réalisés dans les techniques de traitement automatique des langues (NLP), conduisant à l'exploration de diverses approches pour automatiser le processus de diacritisation pour les langues utilisant des diacritiques (Náplava et al., 2018 ; Mubarak et al., 2019 ; Náplava et al., 2021 ; Stankevicius et al., 2022, inter alia) y compris le yorùbá (Orife, 2018 ; Orife et al., 2020). Malgré ces efforts, il manque un jeu de données de référence standard pour évaluer et comparer les systèmes de diacritisation du yorùbá développés. De plus, l'accent a été principalement mis sur le développement de modèles plutôt que sur l'évaluation de l'utilisabilité de ces systèmes, en particulier dans le contexte de modèles légers face à la prévalence des grands réseaux de neurones dans la recherche contemporaine en NLP. Dans cette étude, nous comblons ces lacunes en introduisant YAD (Yorùbá Automatic Diacritization Dataset), que nous avons créé en nous appuyant sur le jeu de données MENYO-20k (Adelani et al., 2021). De plus, nous nous concentrons sur le développement de diacritiseurs légers pour le yoruba, en tirant parti de T5 (Raffel et al., 2020), une architecture de transformeur texte-à-texte, pour améliorer l'utilisabilité et l'efficacité à l'ère des grands réseaux de neurones artificiels. Pour la reproductibilité, nous mettons notre code et nos données à disposition sur GitHub.

L'orthographe de la langue Yorùbá est basée sur l'alphabet latin. Ses alphabets comprennent 25 lettres latines excluant les caractères c, q, v, x et z, et il a cinq lettres supplémentaires (ẹ, gb, ṣ, ọ) représentant certains sons. Les signes diacritiques, y compris les accents et les dépoints, sont utilisés en Yorùbá pour capturer le ton et la hauteur des voyelles. Les tons incluent le ton bas, moyen et haut qui sont respectivement représentés par l'accent grave (par exemple "à"), le macron facultatif (par exemple "ā") et l'accent aigu (par exemple "á").

Jeu de données de diacritisation automatique du Yorùbá (YAD) Dans ce travail, nous présentons YAD, un jeu de données créé pour évaluer les systèmes de diacritisation pour le Yorùbá. YAD est construit sur la base du jeu de données MENYO-20k, qui est un benchmark pour la traduction anglais-Yorùbá, contenant 20 000 phrases parallèles. Nous avons divisé le côté Yorùbá des données de test de MENYO-20k en deux moitiés, en allouant une moitié comme ensemble de développement (Dev.) et l'autre moitié comme ensemble de test (Test). Nous nous sommes assurés que les deux moitiés des données avaient une représentation égale dans tous les domaines présents dans MENYO-20k. Compte tenu de ces divisions, nous avons appliqué quatre heuristiques sur les données, en tenant compte de la nature séquence-à-séquence de la tâche de diacritisation. Cette tâche nécessite un côté source et un côté cible, où le côté source peut consister en texte Yorùbá sans signes diacritiques ou en textes partiellement diacrités, et le côté cible en textes Yorùbá entièrement diacrités.

Pour créer et préparer le côté source des données, les heuristiques suivantes ont été appliquées avec des proportions spécifiques sur les textes originaux, bien diacritisés: (i) suppression de tous les signes diacritiques pour 60 % des données, (ii) suppression uniquement des marques tonales pour 20 % des données, (iii) une combinaison de (ii) et de la suppression de tout mot au hasard pour 10 % des données, et (iv) une combinaison de (ii) et de l’échange de deux mots distincts (applicable uniquement aux phrases de plus de deux mots). Où (iii) et (iv) peuvent être considérés comme des tâches de remplissage et de correction d'erreurs grammaticales respectivement. Exemple 1, montre un exemple de l'ensemble de développement où (iv) a été appliqué où sibẹsibẹ, et Ṣugbọn ont été échangés sur le côté source.

(1) source: sibẹsibẹ, Ṣugbọn Mama o gbagbọ. reference: Ṣùgbụ́n síbẹ̀síbẹ̀, Màmá ò gbàgbọ́

Nous pré-entraînons des modèles T5 à partir de zéro en utilisant le corpus Yorùbá WURA (Oladipo et al., 2023) et JW300 (Agić & Vulić, 2019) avec différentes tailles: tiny (nombre de couches encodeur/décodeur (L=4), têtes (H=4)), mini (L=4, H=4), small (L=8, H=6), base (L=12, H=12) correspondant aux paramètres 14M, 18M, 60M et 280M. Tous les modèles utilisent une taille de vocabulaire de 32K sauf le petit modèle. Nous avons appelé notre modèle oyo-T5. . Tous les modèles ont été pré-entraînés en utilisant le code HuggingFace Flax et TPU v3-8 pour 100-200K étapes, ce qui a pris environ un jour chacun.

Après le pré-entraînement, nous avons entraîné nos modèles de diacritiques de base en affinant les modèles linguistiques multilingues existants, MT5 (Xue et al., 2021), AfriMT5 (Adelani et al., 2022), AfriTeVa-V2 (Oladipo et al., 2023) et UMT5 (Chung et al., 2023). Nous utilisons MT5-base, Afri-MT5-base, les variantes base et large de AfriTeVa-V2, et UMT5. Nous ajustons finement ces modèles en utilisant HuggingFace Transformers (Wolf et al., 2020). Ces modèles de diacritisation éventuels sont évalués à l'aide des ensembles de test et de développement SacreBLEU (Post, 2018) et ChrF (Popović, 2015).

Données d'entraînement et d'évaluation Pour nos expériences, nous avons entraîné des modèles de diacritisation en utilisant des données provenant de trois sources, à savoir la Bible Yorùbá, une combinaison de la division d'entraînement et de développement de MENYO-20k (désormais appelée division d'entraînement YAD), et JW300 (Agić & Vulić, 2019). Le tableau 1 indique le nombre de phrases dans chaque tranche. Différentes combinaisons de ces ensembles de données ont été utilisées pour l'entraînement de nos modèles, et sauf indication contraire, nous avons également mis en œuvre les quatre heuristiques décrites précédemment sur les données d'entraînement. Nous avons évalué nos modèles sur le développement et les divisions de test de YAD, ainsi que sur un ensemble de tests Global Voices (GV) existant d’Orife et al. (2020). De plus, nous avons utilisé un échantillon de 10% de la Bible comme ensemble de test. Pour la reproductibilité, nous mettons notre code, nos données et nos modèles à disposition sur GitHub.

Modèles et résultats de référence Nous avons entraîné des modèles de diacritisation en ajustant finement MT5, Afri-MT5, AfriTeVa-V2 et UMT5 sur la division d'entraînement de YAD. Les résultats expérimentaux présentés dans le Tableau 2 montrent que AfriTeVa-V2-large surpasse les autres modèles de langage massivement multilingues. Intéressamment, Oyo-T5-base démontre une compétitivité à la fois sur BLEU et CHRF similaire à AfriTeVa-V2-large, malgré le fait d'avoir moins de paramètres que AfriTeVa-V2-large.

p02-01.png

Tableau 2 : Évaluation du modèle de diacritisation sur les ensembles YAD Dev. et Test.

Tableau 1: Répartition des données de différents corpus.

Effet de la mise à l'échelle du modèle Étant donné qu'Oyo-T5-base est un modèle compétitif malgré sa taille, nous avons choisi d'entraîner des diacritiseurs légers en ajustant finement les variantes plus petites du modèle Oyo-T5 sur les données d'entraînement YAD pour vérifier l'effet de la taille du modèle sur cette tâche. Nous avons évalué les modèles sur YAD dev. et des ensembles de tests. Comme le montre le tableau 4, les modèles plus grands sont meilleurs pour cette tâche. Cependant, Oyo-T5-small avec 60M paramètres a même surpassé AfriTeVa-base avec 313M paramètres sur la même tâche.

Effet de la mise à l'échelle des données d'entraînement. Allant plus loin, nous choisissons d'évaluer l'effet de la taille des données d'entraînement sur les modèles de diacritisation. Par conséquent, nous avons entraîné de nouveaux modèles de diacritisation sur Bible, JW300, et une combinaison de ceux-ci et des données d'entraînement YAD en utilisant Oyo-T5-base comme modèle de base et nous les évaluons sur les ensembles de test Bible, GV et YAD. Pour ces ensembles de tests, nous utilisons la version où tous les signes diacritiques ont été supprimés du côté source sans appliquer les heuristiques décrites précédemment.

Le tableau 3 montre que l'entraînement sur plus de données est préférable. De plus, l'entraînement sur JW300 uniquement a surpassé le meilleur résultat obtenu par Orife et al. (2020) sur GV de +11,6 points BLEU. Par ailleurs, nous avons observé que les modèles entraînés sur un domaine spécifique tendent à mieux performer sur ce domaine. Par exemple, les modèles entraînés sur la Bible ont obtenu une amélioration de +17,6 points BLEU par rapport au modèle suivant le plus performant, qui a été entraîné sur JW300. Il est important de noter que les données d'entraînement de YAD, obtenues à partir de la combinaison des splits d'entraînement et de développement de MENYO-20k, incluaient les actualités de Global Voices. Par conséquent, nous soupçonnons que ses scores élevés BLEU sur les tests GV pourraient être attribués à une fuite de données potentielle. Enfin, nos résultats suggèrent qu'un plus grand nombre de données conduit généralement à une meilleure performance, comme en témoignent les résultats du modèle entraîné sur l'ensemble de données combiné.

p03-01.png

Tableau 3 : Effet de l'échelle des données sur Bible, GV & YAD. Tableau 4 : Effet de l'échelle du modèle sur YAD.

Conclusion Dans ce travail, nous présentons le jeu de données de référence YAD (Yorùbá Automatic Diacritization) pour évaluer les systèmes de diacritisation du Yorùbá. De plus, nous pré-entraînons un transformeur texte-à-texte, le modèle T5 pour le Yorùbá et avons montré que ce modèle surpasse plusieurs modèles T5 entraînés de manière multilingue. Enfin, nous avons montré que plus de données et de plus grands modèles sont meilleurs pour la diacritisation du Yorùbá.

## REMERCIEMENTS

Jesujoba Alabi a été partiellement soutenu par le projet SLIK du BMBF (Ministère fédéral allemand de l'Éducation et de la Recherche) dans le cadre de la subvention 01IS22015C. David Adelani reconnaît le soutien du programme DeepMind Academic Fellowship. Ce travail a été soutenu en partie par des crédits Oracle Cloud et des ressources connexes fournies par Oracle.

## Notes

∗ Contribution égale.

1 https://github.com/ajesujoba/YAD

2 dialecte Oyo Yorùbá (YO) de T5. Le dialecte Oyo est le dialecte standardisé pour l'écriture du Yorùbá

3 "intl" tokeniseur, toutes les données sont fournies non tokenisées.

4 https://github.com/ajesujoba/YAD

5 Nous analysons également cet effet sur des textes avec uniquement un sous-point du côté source et fournissons le résultat en Annexe A

## RÉFÉRENCES

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. The effect of domain and diacritics in Yoruba–English neural machine translation. In Kevin Duh and Francisco Guzmán (eds.), Proceedings of Machine Translation Summit XVIII: Research Track, pp. 61–75, Virtual, August 2021. Association for Machine Translation in the Americas. URL https://aclanthology.org/2021.mtsummit-research.6.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053–3070, Seattle, United States, July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Anna Korhonen, David Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 3204–3210, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1310. URL https://aclanthology.org/P19-1310.

Hyung Won Chung, Xavier Garcia, Adam Roberts, Yi Tay, Orhan Firat, Sharan Narang, and Noah Constant. Unimax: Fairer and more effective language sampling for large-scale multilingual pretraining. In The Eleventh International Conference on Learning Representations, 2023. URL https://openreview.net/forum?id=kXwdL1cWOAi.

Hamdy Mubarak, Ahmed Abdelali, Hassan Sajjad, Younes Samih, and Kareem Darwish. Highly effective Arabic diacritization using sequence to sequence modeling. In Jill Burstein, Christy Doran, and Thamar Solorio (eds.), Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 2390–2395, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1248. URL https://aclanthology.org/N19-1248.

Jakub Náplava, Milan Straka, Pavel Straňák, and Jan Hajič. Diacritics restoration using neural networks. In Nicoletta Calzolari, Khalid Choukri, Christopher Cieri, Thierry Declerck, Sara Goggi, Koiti Hasida, Hitoshi Isahara, Bente Maegaard, Joseph Mariani, Hélène Mazo, Asuncion Moreno, Jan Odijk, Stelios Piperidis, and Takenobu Tokunaga (eds.), Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan, May 2018. European Language Resources Association (ELRA). URL https://aclanthology.org/L18-1247.

Jakub Náplava, Milan Straka, and Jana Straková. Diacritics restoration using BERT with analysis on czech language. CoRR, abs/2105.11408, 2021. URL https://arxiv.org/abs/2105.11408.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. Better quality pre-training data and t5 models for African languages. In Houda Bouamor, Juan Pino, and Kalika Bali (eds.), Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pp. 158–168, Singapore, December 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.emnlp-main.11. URL https://aclanthology.org/2023.emnlp-main.11.

Iroro Orife. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text. Proc. Interspeech 2018, pp. 2848–2852, 2018.

Iroro Orife, David I. Adelani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Olamilekan Wahab, and Kola Tubosun. Improving yorùbá diacritic restoration, 2020.

Maja Popović. chrF: character n-gram F-score for automatic MT evaluation. In Ondřej Bojar, Rajan Chatterjee, Christian Federmann, Barry Haddow, Chris Hokamp, Matthias Huck, Varvara Logacheva, and Pavel Pecina (eds.), Proceedings of the Tenth Workshop on Statistical Machine Translation, pp. 392–395, Lisbon, Portugal, September 2015. Association for Computational Linguistics. doi: 10.18653/v1/W15-3049. URL https://aclanthology.org/W15-3049.

Matt Post. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pp. 186–191, Belgium, Brussels, October 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/W18-6319.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of Machine Learning Research, 21(140):1–67, 2020. URL http://jmlr.org/papers/v21/20-074.html.

Abderrahman Skiredj and Ismail Berrada. Arabic text diacritization in the age of transfer learning: Token classification is all you need, 2024.

Lukas Stankevicius, Mantas Lukosevicius, Jurgita Kapociute-Dzikiene, Monika Briediene, and Tomas Krilavicius. Correcting diacritics and typos with byt5 transformer model. CoRR, abs/2201.13242, 2022. URL https://arxiv.org/abs/2201.13242.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Qun Liu and David Schlangen (eds.), Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020. emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. mT5: A massively multilingual pre-trained text-to-text transformer. In Kristina Toutanova, Anna Rumshisky, Luke Zettlemoyer, Dilek Hakkani-Tur, Iz Beltagy, Steven Bethard, Ryan Cotterell, Tanmoy Chakraborty, and Yichao Zhou (eds.), Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 483–498, Online, June 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.naacl-main.41. URL https://aclanthology.org/2021.naacl-main.41.

## A EFFET DE L'APPLICATION DE DIACRITIQUES À DES TEXTES NON DIACRITIQUES PAR RAPPORT À UN TEXTE AVEC UNIQUEMENT UN POINT SOUSCRIT

p05-01.png

Tableau 5 : Effet de l'application de signes diacritiques à des textes non diacritiques par rapport à un texte comportant uniquement des points souscrits
