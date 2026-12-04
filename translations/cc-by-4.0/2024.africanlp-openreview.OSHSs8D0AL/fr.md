> Machine translation (fr) of "EkoHate: Offensive and Hate Speech Detection for Code-switched Political discussions on Nigerian Twitter" by Comfort Eseohen Ilevbare, Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Firdous Damilola Bakare, Oluwatoyin Bunmi Abiola, Oluwaseyi Adesina Adeyemo, https://openreview.net/forum?id=OSHSs8D0AL, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## EKOHATE : DÉTECTION DE DISCOURS OFFENSIF ET DE DISCOURS DE HAINE POUR LES DISCUSSIONS POLITIQUES À ALTERNANCE DE CODES SUR TWITTER AU NIGÉRIA

Comfort Eseohen Ilevbare, Jesujoba Oluwadara Alabi, David Ifeoluwa Adelani, Firdous Damilola Bakare, Oluwatoyin Bunmi Abiola, Oluwaseyi Adesina Adeyemo

**Affiliations**  
Comfort Eseohen Ilevbare1 ∗, Jesujoba Oluwadara Alabi2 ∗, David Ifeoluwa Adelani3,  
Firdous Damilola Bakare1, Oluwatoyin Bunmi Abiola1 and Oluwaseyi Adesina Adeyemo1  
1Department of Computer Science, Afe Babalola University, Ado-Ekiti, Nigeria  
2Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
3University College London  
,   


## RÉSUMÉ

Les Nigérians ont une présence notable en ligne et discutent activement de questions politiques et d'actualité. Cela a été particulièrement évident tout au long des élections générales de 2023, où Twitter a été utilisé pour faire campagne, pour la vérification des faits et la vérification, et même pour des discours positifs et négatifs. Cependant, peu ou pas de travail a été fait dans la détection du langage abusif et des discours de haine au Nigeria. Dans cet article, nous constituons un jeu de données Twitter en code-switching visant les trois mousquetaires de l'élection au poste de gouverneur de l'État le plus peuplé et économiquement dynamique du Nigéria, l'État de Lagos, dans le but de détecter les propos offensants et le discours de haine dans les discussions politiques. Nous développons EKOHATE—un jeu de données de langage abusif et de discours de haine pour les discussions politiques entre les trois candidats et leurs partisans en utilisant un schéma d'annotation binaire (normal vs offensif) et à grain fin à quatre étiquettes. Nous avons analysé notre jeu de données et fournissons une évaluation empirique des méthodes de l'état de l'art dans les contextes d'apprentissage par transfert supervisé et de transfert interlingue. Dans le cadre supervisé, nos résultats d'évaluation dans les schémas d'annotation binaire et à quatre étiquettes montrent que nous pouvons atteindre 95,1 et 70,3 points F1 respectivement. De plus, nous montrons que notre jeu de données se transfère très bien à deux jeux de données offensants publiquement disponibles (OLID et HateUS2020) avec au moins 62,7 points F1.

## 1 INTRODUCTION

L'internet, avec diverses plateformes de médias sociaux, a interconnecté notre monde, facilitant la communication en temps réel. Un domaine qui a bénéficié de l'utilisation des plateformes de médias sociaux est celui des élections à divers niveaux. Des recherches ont montré que ces plateformes ont un impact sur le résultat des élections dans différents pays (Fujiwara et al., 2021; Carney, 2022), mais pas sans la propagation de fausses informations (Grinberg et al., 2019; Carlson, 2020; Yerlikaya & Toker, 2020), la diffusion de discours de haine (Siegel et al., 2021; Nwozor et al., 2022), et diverses autres formes d'attaques. Par conséquent, des efforts ont été faits pour identifier automatiquement les commentaires haineux et diviseurs Davidson et al. (2017). Ils incluent des méthodes supervisées, qui se concentrent sur la création de jeux de données de discours de haine (Mathew et al., 2021; Demus et al., 2022; Ron et al., 2023; Piot et al., 2024).

Cependant, la majorité de ces ensembles de données ont été créés pour des élections aux États-Unis (Suryawanshi et al., 2020; Grimminger & Klinger, 2021; Zahrah et al., 2022) et dans d'autres pays non africains (Alfina et al., 2017; Febriana & Budiarto, 2019). Dans ce travail, nous nous concentrons sur les élections nigérianes. Les Nigérians ont une présence notable en ligne et discutent activement de questions politiques et d'actualité. Cela a été particulièrement évident tout au long des élections générales de 2023, où Twitter a été utilisé pour faire campagne, pour la vérification des faits et la vérification, et même pour des discours positifs et négatifs. Cependant, peu ou pas de travail a été fait dans la détection des discours offensants et de haine au Nigeria.

Dans cet article, nous créons EKOHATE—un nouveau jeu de données de détection de langage abusif et de discours de haine à alternance codique contenant 3 398 tweets annotés recueillis à partir des publications et des réponses de trois candidats politiques de premier plan à Lagos, annotés à l'aide d'un schéma d'annotation binaire (« normal » vs « offensif », c'est-à-dire abusif et haineux) et d'un schéma d'annotation fin à quatre étiquettes. Le schéma d'annotation à quatre étiquettes catégorise les tweets en "normal", "abusif", "haineux" et "mépris". La dernière catégorie a été ajoutée en raison de la difficulté à classer certains tweets qui ne s'intègrent pas correctement dans "normal" ou "abusif" mais expriment un fort mépris dans un ton neutre, comme le suggère (Ron et al., 2023). Le tableau 1 montre quelques exemples de tweets et leur catégorisation. Le dernier exemple "You will still be voted out of office sir." ne correspond pas à la catégorisation de "offensif" mais peut être "méprisant" envers un gouverneur en exercice, impliquant que malgré sa campagne, il serait tout de même voté hors de ses fonctions.

p02-01.png

Tableau 1: Exemples de tweets, leurs étiquettes sous deux schémas d'étiquetage. Où N est Normal, O est offensant (c'est-à-dire abusif et haineux), A est abusif et C est mépris.

Notre évaluation montre que nous pouvons identifier les tweets offensants avec la haute performance de 95,1 F1 en affinant un modèle Twitter BERT spécifique au domaine Barbieri et al., (2020). Cependant, sur un schéma d'annotation à quatre étiquettes, le score F1 chute à 70,3 F1, ce qui montre la difficulté du schéma d'étiquetage à grain fin. En outre, nous menons des expériences d’apprentissage par transfert intercorpus en utilisant OLID (Zampieri et al., 2019) et HateUS2020 (Grimminger & Klinger, 2021) qui ont atteint respectivement 71,1 F1 et 58,6 F1 sur l’ensemble de test EKOHATE. Fait intéressant, nous constatons que notre jeu de données obtient une bonne performance de transfert vers les jeux de données existants, atteignant un score F1 de 71,8 sur OLID et de 62,7 sur HateUS2020, ce qui montre que notre jeu de données annoté se généralise aux discussions politiques dans d'autres régions comme les États-Unis malgré la spécificité culturelle et la nature à alternance codique de notre jeu de données. Nous espérons que notre jeu de données encourage l'évaluation des méthodes de détection de discours de haine dans divers pays. Pour la reproductibilité, nous publions notre code, nos données et nos modèles sur GitHub

## 2 ENSEMBLE DE DONNÉES EKOHATE

## 2.1 ÉLECTIONS GUBERNATOIRES DE LAGOS

Lagos (également connu sous le nom Èkó) est le centre névralgique commercial du Nigeria, l'ancienne capitale fédérale du Nigeria, et la ville la plus peuplée du Nigeria et de l'Afrique avec plus de 15 millions d'habitants selon Sasu (2023). Lors de l'élection nigériane de 2023, Lagos est probablement l'État le plus stratégique en raison de son pouvoir de vote, et surtout parce que le candidat principal pour l'élection présidentielle est originaire de Lagos. Il y avait trois candidats principaux des principaux partis politiques : All Progressives Congress (APC), Peoples Democratic Party (PDP) et Labour Party (LP). Ce dernier était particulièrement populaire sur les médias sociaux et surtout parmi les jeunes parce que les Nigérians le considéraient comme une troisième force. Par conséquent, il y a eu beaucoup de tweets controversés et offensants sur les médias sociaux pendant l'élection de Lagos. Ainsi, nous nous concentrons sur l'analyse des tweets politiques pendant la dernière élection de Lagos.

## 2.2 SCHÉMA D'ÉTIQUETAGE

Il existe différents systèmes d’étiquetage pour les discours offensants et haineux sur les médias sociaux. L'approche la plus simple consiste à catégoriser les tweets comme étant soit offensants, soit non offensants (Zampieri et al., 2019). Dans la littérature (Davidson et al., 2017; Founta et al., 2018), il est populaire de distinguer le type de contenu offensant comme abusif ou haineux. Ici, nous avons adopté le schéma d'étiquetage de normal (ou non offensif), abusif, haineux et méprisant. Le dernier a été ajouté en raison de la difficulté de classer avec précision certains tweets politiques exprimant une forte antipathie envers quelqu'un mais formulés avec un ton neutre, suivant la catégorisation de Ron et al. (2023). Des exemples de tels tweets sont : « Just dey play oooo » et « The sheer effrontery! (..to be contesting) », « As if we were sitting before » (une réponse à — Èkó E dìde (stand up Lagos)!! GRV..).

Collecte de données et annotation Les tweets ont été extraits manuellement de la plateforme Twitter sur une période de dix semaines et environ 3 398 tweets ont été collectés et annotés. Pour les besoins de cette étude, seuls les tweets et les réponses de trois candidats — Babajide Olusola Sanwo-Olu représentant l'APC, Gbadebo Chinedu Patrick Rhodes-Vivour, plus connu sous le nom de GRV représentant le LP, et Abdul-Azeez Olajide Adediran, plus connu sous le nom de Jandor représentant le PDP — ont été utilisés en raison du trafic et des réactions substantiels sur leurs pages, fournissant ainsi des données suffisantes pour cette recherche. Le corpus a été annoté par deux bénévoles pour les cinq catégories d'étiquettes différentes suivantes : normal, méprisant, abusif, haineux et indéterminé. Aucun des tweets n'a été classé comme indéterminé. Le score inter-accord de l'annotation en termes de score Fleiss Kappa est de 0,43 ce qui signifie un accord modéré. Puisque nous n'avons que deux annotateurs, nous n'avons pas pu utiliser le vote majoritaire. Pour déterminer l'annotation finale, nous demandons aux deux de se rencontrer en personne, de discuter et de résoudre les annotations contradictoires. Enfin, l'un des auteurs de l'article a fait une revue de l'annotation pour vérifier la cohérence.

p03-01.png

(a) La distribution des classes par candidat.

p03-02.png

(b) La distribution des étiquettes selon les langues.

Figure 1 : EkoHate : Le jeu de données en résumé.

Les statistiques des données EkoHate présentées dans la Figure 1a montrent la distribution des données annotées pour les trois candidats politiques : Jandor, GRV et Sanwo-Olu, avec respectivement 332, 1385 et 1682 tweets. Le gouverneur sortant, représentant l'APC, a obtenu le plus d'engagement, ce qui a entraîné davantage de tweets. Parmi ces candidats, les tweets classés comme abusifs représentaient 40 % du total, tandis que les tweets haineux étaient la catégorie la moins courante dans l'ensemble.

Le jeu de données présente trois caractéristiques principales : il est multilingue, comporte de l'alternance codique et est intrinsèquement bruyant en raison de son origine sur les médias sociaux. Il a des tweets en anglais, en yoruba et en pidgin nigérian (ou Naija), qui sont des langues couramment utilisées au Nigeria. De plus, il inclut des cas de code-switching entre ces langues. La figure 1b montre la distribution des tweets à travers le Yoruba, le Naija, le Code-Switch et l'Anglais, avec 120 (3,5 %), 247 (7,3 %), 884 (26,0 %) et 2 144 (63,2 %) tweets respectivement. Les tweets abusifs dépassent en nombre les tweets normaux dans toutes les langues, avec les tweets en Yoruba, Code-Switch et Naija ayant une proportion plus élevée de contenu abusif par rapport aux autres catégories au sein de chaque langue.

Nous avons divisé les données par étiquette en 70%, 10% et 20% pour créer les ensembles d'entraînement, de développement et de test.

## 3 CONFIGURATION DE L'EXPÉRIENCE

Jeu de données Pour notre étude, nous avons opté pour des configurations binaires et multi-classes. Pour les configurations binaires avec EkoHate, nous considérons les configurations d'étiquettes binaires : « normal vs. offensant » (N-O), et « normal vs. haineux » (N-H). Pour les multi-classes, nous considérons: "normal vs. abusif vs. haineux" (N-A-H), et "normal vs. abusif vs. haineux vs. mépris" (N-A-H-C).

Pour évaluer la qualité et la cohérence de nos annotations par rapport aux travaux précédents, nous avons mené des expériences de transfert entre les corpus. Pour cette tâche, nous avons opté pour deux ensembles de données largement connus, à savoir un ensemble de données d’identification de langage offensant (OLID) (Zampieri et al., 2019), et un corpus de détection de discours et de positions offensants lors des élections américaines de 2020 (HateUS2020) (Grimminger & Klinger, 2021). Il s’agit à la fois d’ensembles de données collectés sur Twitter et annotés manuellement. Alors que OLID utilisait un schéma offensant et non offensant, HateUS2020 utilisait un schéma haineux et non haineux. Ces jeux de données n'avaient pas d'ensemble de validation, nous avons donc échantillonné 10 % de leurs divisions d'entraînement comme ensemble de développement. Voir le Tableau 2 pour les répartitions et les tailles des données.

p04-01.png

Tableau 2 : Répartition des différents ensembles de données.

p04-02.png

Tableau 3 : Résultat de la détection de langage haineux et offensant sur le jeu de données EkoHate.

Modèles et entraînement : nous avons affiné Twitter-RoBERTa-base (Barbieri et al., 2020) en utilisant les jeux de données respectifs. Chaque modèle a été entraîné pendant 10 époques avec une longueur d'entrée maximale de 256, une taille de lot de 16, un taux d'apprentissage de 2 · 10<sup>−5</sup> en utilisant le cadre Huggingface Transformers (Wolf et al., 2020). Nous avons rapporté le score F1 par étiquette ainsi que la moyenne F1 de 5 runs pour les différents modèles.

## 4 RÉSULTATS

Référence EkoHate Nous effectuons le réglage fin de Twitter-RoBERTa-base sur le jeu de données EkoHate dans les configurations binaire et multi-classes et présentons les résultats dans le Tableau 3. Nous avons observé que les configurations binaires sont des tâches faciles avec un F1 élevé, cependant, les configurations multiclasses sont difficiles où les classes ne sont pas prédites de manière égale. Enfin, nous avons observé que dans tous les contextes, la classe haineuse était la plus difficile.

Paramétrage de transfert inter-corpus Pour cette expérience, nous avons entraîné Twitter-RoBERTa-base sur des jeux de données existants et évalué ses performances sur le jeu de données EkoHate et vice versa. Le tableau 4 montre le résultat de notre expérience de transfert inter-corpus zero-shot. Comme prévu, lorsque les modèles entraînés sur des corpus sont évalués sur leurs données de test correspondantes, nous avons obtenu un score F1 élevé, le plus bas étant HateUS2020, où nous avons obtenu un score F1 de 77,8. Cependant, lorsque ces modèles sont évalués sur un corpus différent, nous avons observé une performance significativement faible, par exemple, HateUS2020→ EkoHate a donné 58,6 points. Étonnamment, en transférant à partir de nos données nouvellement créées, EkoHate fonctionne légèrement mieux que OLID (+1%) et HateUS2020 (+4%), ce qui montre que notre ensemble de données se généralise davantage.

Effet de l'assemblage de modèles Au lieu de rapporter le score F1 moyen, nous avons choisi d'évaluer l'impact de l'assemblage des modèles de référence EkoHate. Le tableau 5 montre une amélioration de +2,3 dans le schéma N-A-H-C avec la combinaison de modèles, tandis que les autres schémas n'ont montré qu'une amélioration marginale.

p05-01.png

Tableau 4 : Résultats des transferts intercorpus entre EkoHate et d'autres ensembles de données.

p05-02.png

Tableau 5 : Résultat de l'ensemblage du modèle dans différents contextes.

## 5 TRAVAUX CONNEXES

Plusieurs travaux ont été menés pour créer des jeux de données sur les discours de haine, mais la majorité se sont concentrés sur l'anglais et d'autres langues bien dotées en ressources, souvent dans le contexte de pays spécifiques (Mathew et al., 2021; Demus et al., 2022; Ron et al., 2023; Ayele et al., 2023a; Piot et al., 2024). Cependant, dans le contexte de l’Afrique, seuls quelques ensembles de données sur les discours de haine existent à notre connaissance. Par exemple, Ayele et al. (2023b) ont créé un jeu de données sur les discours de haine pour les tweets en amharique en utilisant un schéma de discours de haine et de non-discours de haine, tandis qu'Aliyu et al. (2022) ont créé un jeu de données pour détecter les discours de haine contre les éleveurs peuls en utilisant un schéma de haine/non-haine/indéterminé. Ces travaux, cependant, se concentrent principalement sur la haine raciale. Dans ce travail, nous nous concentrons sur les discours de haine liés aux élections, qui incluent des éléments raciaux.

## 6 CONCLUSION

Dans cet article, nous présentons le jeu de données EkoHate pour la détection des discours offensants et haineux. Notre jeu de données est à alternance codique et axé sur la discussion politique lors des dernières élections de Lagos en 2023. Nous avons mené des évaluations empiriques dans des contextes entièrement supervisés, couvrant à la fois les tâches binaires et multiclasses, constatant que la tâche multiclasse était plus difficile. Cependant, les méthodes d'ensemble ont légèrement amélioré les performances multiclasses. De plus, les expériences inter-corpus entre EkoHate et les jeux de données existants ont confirmé l'alignement de nos annotations et l'utilité de notre jeu de données.

## REMERCIEMENTS

Jesujoba Alabi a été partiellement soutenu par le projet SLIK du BMBF (Ministère fédéral allemand de l'éducation et de la recherche) sous la subvention 01IS22015C. David Adelani reconnaît le soutien du programme DeepMind Academic Fellowship. Oluwaseyi Adeyemo reconnaît le soutien du Fondateur de l'Université Afe Babalola, Ado-Ekiti, Nigeria.

## Notes

∗ Contribution égale.

1 https://github.com/befittingcrown/EkoHate

2 Bien que nos données soient multilingues et à code commuté, nous constatons que le modèle en anglais seulement a mieux fonctionné que le modèle multilingue de notre première analyse. Le résultat se trouve en Annexe A.

## RÉFÉRENCES

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Nicoletta Calzolari, Chu-Ren Huang, Hansaem Kim, James Pustejovsky, Leo Wanner, Key-Sun Choi, Pum-Mo Ryu, Hsin-Hsi Chen, Lucia Donatelli, Heng Ji, Sadao Kurohashi, Patrizia Paggio, Nianwen Xue, Seokhwan Kim, Younggyun Hahm, Zhong He, Tony Kyungil Lee, Enrico Santus, Francis Bond, and Seung-Hoon Na (eds.), Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Ika Alfina, Rio Mulia, Mohamad Ivan Fanany, and Yudo Ekanata. Hate speech detection in the indonesian language: A dataset and preliminary study. In 2017 International Conference on Advanced Computer Science and Information Systems (ICACSIS), pp. 233–238, 2017. doi: 10.1109/ICACSIS.2017.8355039.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. Herdphobia: A dataset for hate speech against fulani in nigeria, 2022.

Abinew Ali Ayele, Skadi Dinter, Seid Muhie Yimam, and Chris Biemann. Multilingual racial hate speech detection using transfer learning. In Ruslan Mitkov and Galia Angelova (eds.), Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pp. 41–48, Varna, Bulgaria, September 2023a. INCOMA Ltd., Shoumen, Bulgaria. URL https://aclanthology.org/2023.ranlp-1.5.

Abinew Ali Ayele, Seid Muhie Yimam, Tadesse Destaw Belay, Tesfa Asfaw, and Chris Biemann. Exploring Amharic hate speech data collection and classification approaches. In Ruslan Mitkov and Galia Angelova (eds.), Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pp. 49–59, Varna, Bulgaria, September 2023b. INCOMA Ltd., Shoumen, Bulgaria. URL https://aclanthology.org/2023.ranlp-1.6.

Francesco Barbieri, Jose Camacho-Collados, Luis Espinosa Anke, and Leonardo Neves. TweetEval: Unified benchmark and comparative evaluation for tweet classification. In Trevor Cohn, Yulan He, and Yang Liu (eds.), Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 1644–1650, Online, November 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.findings-emnlp.148. URL https://aclanthology.org/2020.findings-emnlp.148.

Matt Carlson. Fake news as an informational moral panic: the symbolic deviancy of social media during the 2016 us presidential election. Information, Communication & Society, 23(3):374–388, 2020. doi: 10.1080/1369118X.2018.1505934. URL https://doi.org/10.1080/1369118X.2018.1505934.

Kevin Carney. The effect of social media on voters: experimental evidence from an indian election. Job Market Paper, pp. 1–44, 2022.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116, 2019. URL http://arxiv.org/abs/1911.02116.

Thomas Davidson, Dana Warmsley, Michael Macy, and Ingmar Weber. Automated hate speech detection and the problem of offensive language. In Proceedings of the 11th International AAAI Conference on Web and Social Media, ICWSM '17, pp. 512–515, 2017.

Christoph Demus, Jonas Pitz, Mina Schütz, Nadine Probol, Melanie Siegel, and Dirk Labudde. Detox: A comprehensive dataset for German offensive language and conversation analysis. In Kanika Narang, Aida Mostafazadeh Davani, Lambert Mathias, Bertie Vidgen, and Zeerak Talat (eds.), Proceedings of the Sixth Workshop on Online Abuse and Harms (WOAH), pp. 143–153, Seattle, Washington (Hybrid), July 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.woah-1.14. URL https://aclanthology.org/2022.woah-1.14.

Trisna Febriana and Arif Budiarto. Twitter dataset for hate speech and cyberbullying detection in indonesian language. In 2019 International Conference on Information Management and Technology (ICIMTech), volume 1, pp. 379–382, 2019. doi: 10.1109/ICIMTech.2019.8843722.

Antigoni Founta, Constantinos Djouvas, Despoina Chatzakou, Ilias Leontiadis, Jeremy Blackburn, Gianluca Stringhini, Athena Vakali, Michael Sirivianos, and Nicolas Kourtellis. Large scale crowdsourcing and characterization of twitter abusive behavior. Proceedings of the International AAAI Conference on Web and Social Media, 12(1), Jun. 2018. doi: 10.1609/icwsm.v12i1.14991. URL https://ojs.aaai.org/index.php/ICWSM/article/view/14991.

Thomas Fujiwara, Karsten Müller, and Carlo Schwarz. The effect of social media on elections: Evidence from the united states. Working Paper 28849, National Bureau of Economic Research, May 2021. URL http://www.nber.org/papers/w28849.

Lara Grimminger and Roman Klinger. Hate towards the political opponent: A Twitter corpus study of the 2020 US elections on the basis of offensive speech and stance detection. In Orphee De Clercq, Alexandra Balahur, Joao Sedoc, Valentin Barriere, Shabnam Tafreshi, Sven Buechel, and Veronique Hoste (eds.), Proceedings of the Eleventh Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pp. 171–180, Online, April 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.wassa-1.18.

Nir Grinberg, Kenneth Joseph, Lisa Friedland, Briony Swire-Thompson, and David Lazer. Fake news on twitter during the 2016 u.s. presidential election. Science, 363(6425):374–378, 2019. doi: 10.1126/science.aau2706. URL https://www.science.org/doi/abs/10.1126/science.aau2706.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692, 2019.

Binny Mathew, Punyajoy Saha, Seid Muhie Yimam, Chris Biemann, Pawan Goyal, and Animesh Mukherjee. Hatexplain: A benchmark dataset for explainable hate speech detection. Proceedings of the AAAI Conference on Artificial Intelligence, 35(17):14867–14875, May 2021. doi: 10.1609/aaai.v35i17.17745. URL https://ojs.aaai.org/index.php/AAAI/article/view/17745.

Agaptus Nwozor, Olanrewaju OP Ajakaiye, Onjefu Okidu, Alex Olanrewaju, and Oladiran Afolabi. Social media in politics: Interrogating electorate-driven hate speech in nigeria's 2019 presidential campaigns. JeDEM-eJournal of eDemocracy and Open Government, 14(1):104–129, 2022.

Paloma Piot, Patricia Martín-Rodilla, and Javier Parapar. Metahate: A dataset for unifying efforts on hate speech detection, 2024.

Gal Ron, Effi Levi, Odelia Oshri, and Shaul Shenhav. Factoring hate speech: A new annotation framework to study hate speech in social media. In Yi-ling Chung, Paul R\"ottger, Debora Nozza, Zeerak Talat, and Aida Mostafazadeh Davani (eds.), The 7th Workshop on Online Abuse and Harms (WOAH), pp. 215–220, Toronto, Canada, July 2023. Association for Computational Linguistics. doi: 10.18653/v1/2023.woah-1.21. URL https://aclanthology.org/2023.woah-1.21.

Doris Dokua Sasu. Population of lagos, nigeria 2000-2035. statista, Dec. 2023. URL https://www.statista.com/statistics/1308467/population-of-lagos-nigeria/.

Alexandra A. Siegel, Evgenii Nikitin, Pablo Barberá, Joanna Sterling, Bethany Pullen, Richard Bonneau, Jonathan Nagler, and Joshua A. Tucker. Trumping hate on twitter? online hate speech in the 2016 u.s. election campaign and its aftermath. Quarterly Journal of Political Science, 16 (1):71–104, 2021. ISSN 1554-0626. doi: 10.1561/100.00019045. URL http://dx.doi.org/10.1561/100.00019045.

Shardul Suryawanshi, Bharathi Raja Chakravarthi, Mihael Arcan, and Paul Buitelaar. Multimodal meme dataset (MultiOFF) for identifying offensive content in image and text. In Ritesh Kumar, Atul Kr. Ojha, Bornini Lahiri, Marcos Zampieri, Shervin Malmasi, Vanessa Murdock, and Daniel Kadar (eds.), Proceedings of the Second Workshop on Trolling, Aggression and Cyberbullying, pp. 32–41, Marseille, France, May 2020. European Language Resources Association (ELRA). ISBN 979-10-95546-56-6. URL https://aclanthology.org/2020.trac-1.6.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. Transformers: State-of-the-art natural language processing. In Qun Liu and David Schlangen (eds.), Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pp. 38–45, Online, October 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.emnlp-demos.6. URL https://aclanthology.org/2020.emnlp-demos.6.

Turgay Yerlikaya and Seca Toker. Social media and fake news in the post-truth era: The manipulation of politics in the election process. Insight Turkey, 22:177–196, 2020. URL https://api.semanticscholar.org/CorpusID:225728790.

Fatima Zahrah, Jason R. C. Nurse, and Michael Goldsmith. A comparison of online hate on reddit and 4chan: a case study of the 2020 us election. In Proceedings of the 37th ACM/SIGAPP Symposium on Applied Computing, SAC '22, pp. 1797–1800, New York, NY, USA, 2022. Association for Computing Machinery. ISBN 9781450387132. doi: 10.1145/3477314.3507226. URL https://doi.org/10.1145/3477314.3507226.

Marcos Zampieri, Shervin Malmasi, Preslav Nakov, Sara Rosenthal, Noura Farra, and Ritesh Kumar. Predicting the type and target of offensive posts in social media. In Jill Burstein, Christy Doran, and Thamar Solorio (eds.), Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 1415–1420, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1144. URL https://aclanthology.org/N19-1144.

## UNE PERFORMANCE UTILISANT DIFFÉRENTS MODÈLES DE LANGAGE PRÉ-ENTRAÎNÉS

Nous avons comparé les performances de RoBERTa Liu et al. (2019) (modèle PLM anglais), XLM-RoBERTa Conneau et al. (2019) (PLM multilingue entraîné sur 100 langues à l'exclusion du pidgin nigérian et du yoruba), Twitter-RoBERTa (Barbieri et al., 2020) (entraîné sur des tweets anglais) et AfroXLMR (Alabi et al., 2022) (un PLM centré sur l'Afrique qui couvre l'anglais, le pidgin nigérian et le yoruba dans son pré-entraînement). Nos résultats montrent que les modèles anglais ont de meilleures performances que les variantes multilingues, et que le PLM du domaine Twitter a une performance similaire au modèle RoBERTa entraîné sur le domaine général. Nous avons décidé d'utiliser le modèle spécifique au domaine Twitter pour les expériences restantes.

p08-01.png

Tableau 6: Comparaison des variantes de RoBERTa sur EkoHate N-A-H-C. Nous rapportons la moyenne Macro F1 après 5 essais.
