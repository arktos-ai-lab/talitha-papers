> Machine translation (fr) of "Africa-Centric Self-Supervised Pretraining for Multilingual Speech Representation in a Sub-Saharan Context" by Antoine Caubrière, Elodie Gauthier, https://openreview.net/forum?id=zLOhcft2E7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## PRÉ-ENTRAÎNEMENT AUTOSUPERVISÉ CENTRÉ SUR L'AFRIQUE POUR LA REPRÉSENTATION MULTILINGUE DE LA PAROLE DANS UN CONTEXTE SUBSAHARIEN

Antoine Caubrière, Elodie Gauthier

**Affiliations**  
Antoine Caubrière & Elodie Gauthier, Orange Innovation, France  


## RÉSUMÉ

Nous présentons le premier modèle de parole multilingue auto-supervisé entraîné exclusivement sur la parole africaine. Le modèle a appris de près de 60 000 heures de segments de parole non étiquetés dans 21 langues et dialectes parlés en Afrique subsaharienne. Sur le sous-ensemble SSA du jeu de données FLEURS-102, notre approche basée sur une architecture HuBERT<sub>base</sub> (0.09B) montre des résultats compétitifs, pour la tâche en aval d'ASR, comparée au modèle pré-entraîné w2v-bert-51 (0.6B) proposé dans le banc d'essai FLEURS, tout en étant plus efficace en utilisant 7 fois moins de données et 6 fois moins de paramètres. De plus, dans le contexte d'une tâche en aval de LID, notre approche surpasse l'exactitude des références de FLEURS de plus de 22 %.

## 1 INTRODUCTION

Les approches d'apprentissage auto-supervisé (SSL) populaires ont démontré leur potentiel pour traiter la reconnaissance automatique de la parole multilingue (ASR) et sont capables d'atteindre des performances de premier plan (Conneau et al. (2021); Chung et al. (2021); Pratap et al. (2023)). Ils permettent de pré-entraîner un modèle sur une vaste quantité de données non étiquetées, produisant une représentation audio plus riche pour l'entraînement des modèles en aval, par rapport aux descripteurs acoustiques standard tels que les MFCC ou les bancs de filtres. Un modèle pré-entraîné peut être utilisé comme un encodeur de parole avec un ajustement fin ou comme un extracteur de caractéristiques en figeant ses poids pendant l'entraînement des tâches en aval. Dans tous les cas, les performances des modèles de tâches en aval seront affectées par les caractéristiques des données de parole utilisées pour le pré-entraînement (Zhao & Zhang, 2022).

Bien que Pires et al. (2019) aient déjà démontré, il y a cinq ans, que l'apprentissage par transfert des langues riches en ressources vers les langues pauvres en ressources est plus efficace lorsque les langues partagent des caractéristiques typologiques similaires et, plus tard, Joshi et al. (2020) aient révélé que 48 % des caractéristiques typologiques indexées dans le projet de classification World Atlas of Language Structures (WALS) n'apparaissent pas dans les jeux de données, la plupart des modèles de parole pré-entraînés multilingues publiés aujourd'hui sont encore principalement appris à partir de très peu de langues, causant leur surreprésentation au détriment des autres (Valk & Alumäe (2021) ; Conneau et al. (2022) ; Babu et al. (2022) ; Zhang et al. (2023)). Les langues africaines, qui ont des caractéristiques uniques et sont des langues peu dotées, sont sévèrement affectées par cette situation (Clements & Rialland (2007); Yadav & Sitaram (2022)).

Heureusement, les langues africaines suscitent un intérêt croissant dans la communauté du TALN. Plusieurs études ont démontré l'efficacité des modèles pré-entraînés centrés sur l'Afrique, montrant des performances supérieures par rapport aux grands modèles pré-entraînés multilingues principalement entraînés sur l'anglais (Ogueji et al. (2021); Adelani et al. (2022); Dossou et al. (2022); Adebara et al. (2022)). En traitement de la parole, plusieurs défis et publications de nouvelles ressources sont récemment apparus (Sikasote & Anastasopoulos (2021); Boito et al. (2022); Olatunji et al. (2023); Wanjawa et al. (2023)). Sur la tâche en aval de l'ASR, Ritchie et al. (2022) ont obtenu de meilleures performances pour plusieurs langues africaines en appliquant des techniques auto-supervisées et une modélisation multilingue, par rapport aux approches traditionnelles.

En ligne avec ces travaux, nous abordons dans cet article la sous-représentation des langues africaines en proposant un modèle de pré-entraînement multilingue de la parole spécifiquement conçu pour effectuer des tâches en aval dans les langues d'Afrique subsaharienne (SSA), en utilisant uniquement des données parlées de cette région.

## 2 JEUX DE DONNÉES

Le jeu de données pré-entraîné non étiqueté que nous avons créé est composé d'enregistrements d'informations diffusées provenant de diverses sources publiquement disponibles sur le Web, dans plusieurs pays, durant le mois de mai 2023. Parfois, le même enregistrement pouvait être disponible dans différentes langues parlées dans le pays. Les données collectées contenaient à la fois des enregistrements en studio (environnement contrôlé, discours préparés) et des interviews de rue (environnement bruyant, discours spontané). Parfois, des jingles ou des chansons apparaissaient dans le contenu audio. Nous avons donc appliqué un outil de détection de l'activité vocale (VAD) (Bredin, 2023) pour obtenir des segments contenant uniquement de la parole. Enfin, nous avons rassemblé un jeu de données qui comprend près de 60 000 heures de segments de parole et couvre 21 langues et variantes. Pour plus de détails, voir l'annexe A.

Étiqueté : Conneau et al. (2022) ont publié un jeu de données de parole parallèle dans 102 langues et l'ont proposé comme banc d'essai. Les données sont divisées en sept macro-familles, dont un groupe d'Afrique subsaharienne. Nous évaluons donc notre approche sur ce sous-ensemble SSA (FLEURS<sub>SSA</sub>) qui est composé de 20 langues, dont 5 sont présentes dans notre jeu de données pré-entraîné.

## 3 EXPÉRIENCES

Les expériences ont été réalisées en utilisant l'approche bien connue HuBERT (Hsu et al., 2021) avec la configuration de base (90M paramètres). La tâche de pré-entraînement a été réalisée en utilisant les données non étiquetées et la boîte à outils fairseq (Ott et al., 2019) au cours de deux itérations successives sur 4 GPU A100 de 40 Go. La première itération a été entraînée pour 275k étapes, en utilisant un clustering K-means calculé sur les MFCCs extraits de l'ensemble d'entraînement comme étiquettes cibles. La deuxième itération a été entraînée pendant 500k étapes, et a utilisé les embeddings de la 6ème couche de transformer en utilisant 600 heures de l'ensemble d'entraînement. Le ratio entre les langues a été préservé. Le modèle pré-entraîné finalement obtenu est disponible publiquement.

Pour l'entraînement des tâches en aval, nous avons utilisé la boîte à outils SpeechBrain (Ravanelli et al., 2021). Le modèle pré-entraîné final est considéré comme un encodeur de parole et est entièrement ajusté avec deux couches linéaires de 1024 et une sortie softmax au sommet. Un premier pool de système de reconnaissance automatique de la parole (60k<sub>(0.09B)</sub>) est obtenu par un ajustement fin direct de l'ensemble du modèle sur chaque langue du jeu de données FLEURS. Un second pool (60k<sub>FT−ALL(0.09B)</sub>) est ensuite obtenu en effectuant d'abord un ajustement fin conjoint sur toutes les langues avant de procéder à nouveau à un ajustement fin sur chaque langue.

En suivant la méthodologie de l'article FLEURS (Conneau et al., 2022) et pour être cohérent avec leurs résultats, nous n'avons pas rescoré l'hypothèse avec un modèle de langage. Les taux d'erreur de caractères moyens (CERs) obtenus sur les 20 langues de l'ensemble de test FLEURS<sub>SSA</sub> sont donnés dans le tableau 1. Les scores détaillés par langue sont fournis en annexe B.

p02-01.png

Tableau 1 : Résultats moyens sur la sous-partie SSA de l'ensemble de test FLEURS-102. (résultats détaillés en annexe)

Les résultats montrent qu'un modèle six fois plus petit et entraîné avec sept fois moins de données peut atteindre un niveau de performance très proche de la meilleure base de référence de FLEURS. Ce modèle représente une étape dans la direction d'approches pré-entraînées plus spécifiques mais rentables.

Pour garantir la qualité de la représentation de la parole, nous avons affiné notre modèle pré-entraîné avec SpeechBrain pour une tâche en aval d'identification de la langue (LID). Nous avons utilisé le pooling de moyennes adaptatives pour produire une sortie avec la forme [Batch,1,20] et nous avons appliqué un softmax. Nous appelons ce modèle 60K<sub>LID</sub>. Le modèle est entraîné pour 15 époques sur les 20 langues du sous-ensemble FLEURS<sub>SSA</sub>.

Nous proposons également un second scénario où nous avons utilisé le pooling de moyennes adaptatives pour produire une sortie avec la forme [Batch,1,768], avec l'ajout de deux couches linéaires pour diminuer en douceur la dimension de 768 à 256 puis de 256 à 20. Nous appelons ce modèle 60K<sub>LID−smooth</sub>. Il est entraîné dans les mêmes conditions que 60K<sub>LID</sub>. L'exactitude pour les deux scénarios est présentée au tableau 2.

p03-01.png

Tableau 2 : Exactitude de la LID sur le sous-ensemble SSA de l'ensemble de test FLEURS-102.

Les expériences ont montré que notre modèle pré-entraîné donne des résultats significativement améliorés. Cette amélioration peut être attribuée à la spécialisation du modèle dans les langues SSA. Plus précisément, nous avons utilisé uniquement des données de parole SSA pour le pré-entraînement et, lors de l'ajustement fin, le modèle a été entraîné exclusivement sur les 20 langues SSA du jeu de données FLEURS, plutôt que sur le jeu de données complet de 102 langues.

Les résultats obtenus sur les deux tâches en aval suggèrent que nos modèles produisent des représentations vocales multilingues pertinentes dans le contexte spécifique des langues SSA.

## 4 CONCLUSION

À notre connaissance, nous présentons le premier modèle open source SSL exclusivement pré-entraîné sur des langues d'Afrique subsaharienne. En nous concentrant uniquement sur la parole africaine qui contient des caractéristiques spécifiques non observées dans d'autres langues parlées dans le monde, nous avons amélioré la robustesse de la tâche ASR en aval pour les langues d'Afrique subsaharienne. Bien que nous obtenions des résultats similaires sur le sous-ensemble global SSA que le meilleur modèle présenté dans l'article FLEURS (w2v-BERT-51), notre approche est plus efficace en utilisant beaucoup moins de données et un nombre réduit de paramètres pour le pré-entraînement. Sur une tâche en aval de LID, les résultats montrent que notre modèle spécialisé, entraîné sur le contexte SSA, performe mieux que les deux lignes de base de FLEURS, en obtenant plus de 22 % d'exactitude absolue.

## Notes

1 https://wals.info/feature

2 https://huggingface.co/Orange/

## RÉFÉRENCES

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. Serengeti: Massively multilingual language models for africa. arXiv preprint arXiv:2212.10785, 2022.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric Transfer Learning for Named Entity Recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488–4508, Abu Dhabi, United Arab Emirates, December 2022. Association for Computational Linguistics. doi: 10.18653/v1/2022.emnlp-main.298. URL https://aclanthology.org/2022.emnlp-main.298.

Arun Babu, Changhan Wang, Andros Tjandra, Kushal Lakhotia, Qiantong Xu, Naman Goyal, Kritika Singh, Patrick von Platen, Yatharth Saraf, Juan Pino, Alexei Baevski, Alexis Conneau, and Michael Auli. XLS-R: Self-supervised Cross-lingual Speech Representation Learning at Scale. In Proc. Interspeech 2022, pp. 2278–2282, 2022. doi: 10.21437/Interspeech.2022-143.

Marcely Zanon Boito, Fethi Bougares, Florentin Barbier, Souhir Gahbiche, Loïc Barrault, Mickaël Rouvier, and Yannick Estève. Speech resources in the tamasheq language. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 2066–2071, 2022.

Hervé Bredin. pyannote.audio 2.1 speaker diarization pipeline: principle, benchmark, and recipe. In Proc. Interspeech 2023, 2023.

Yu-An Chung, Yu Zhang, Wei Han, Chung-Cheng Chiu, James Qin, Ruoming Pang, and Yonghui Wu. w2v-bert: Combining contrastive learning and masked language modeling for self-supervised speech pre-training. In 2021 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pp. 244–250, 2021. doi: 10.1109/ASRU51503.2021.9688253.

G. N. Clements and Annie Rialland. Africa as a phonological area, pp. 36–85. Cambridge Approaches to Language Contact. Cambridge University Press, 2007.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. Unsupervised Cross-Lingual Representation Learning for Speech Recognition. In Proc. Interspeech 2021, pp. 2426–2430, 2021. doi: 10.21437/Interspeech.2021-329.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pp. 798–805, 2022. doi: 10.1109/SLT54892.2023.10023141.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52–64, 2022.

Wei-Ning Hsu, Benjamin Bolte, Yao-Hung Hubert Tsai, Kushal Lakhotia, Ruslan Salakhutdinov, and Abdelrahman Mohamed. HuBERT: Self-Supervised Speech Representation Learning by Masked Prediction of Hidden Units. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 29:3451–3460, 2021. doi: 10.1109/TASLP.2021.3122291.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. The state and fate of linguistic diversity and inclusion in the nlp world. arXiv preprint arXiv:2004.09095, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, 2021.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. AfriSpeech-200: Pan-African Accented Speech Dataset for Clinical and General Domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685, 12 2023. ISSN 2307-387X. doi: 10.1162/tacl a 00627. URL https://doi.org/10.1162/tacl_a_00627.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. fairseq: A fast, extensible toolkit for sequence modeling. CoRR, abs/1904.01038, 2019. URL http://arxiv.org/abs/1904.01038.

Telmo Pires, Eva Schlinger, and Dan Garrette. How multilingual is multilingual BERT? In Anna Korhonen, David Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 4996–5001, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1493. URL https://aclanthology.org/P19-1493.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. Scaling speech technology to 1,000+ languages, 2023.

Mirco Ravanelli, Titouan Parcollet, Peter Plantinga, Aku Rouhe, Samuele Cornell, Loren Lugosch, Cem Subakan, Nauman Dawalatabad, Abdelwahab Heba, Jianyuan Zhong, Ju-Chieh Chou, Sung-Lin Yeh, Szu-Wei Fu, Chien-Feng Liao, Elena Rastorgueva, François Grondin, William Aris, Hwidong Na, Yan Gao, Renato De Mori, and Yoshua Bengio. Speechbrain: A general-purpose speech toolkit, 2021.

Sandy Ritchie, You-Chi Cheng, Mingqing Chen, Rajiv Mathews, Daan van Esch, Bo Li, and Khe Chai Sim (eds.). Large vocabulary speech recognition for languages of Africa: multilingual modeling and self-supervised learning, 2022. URL https://arxiv.org/abs/2208.03067.

Claytone Sikasote and Antonios Anastasopoulos. Bembaspeech: A speech recognition corpus for the bemba language, 2021.

Jörgen Valk and Tanel Alumäe. Voxlingua107: a dataset for spoken language recognition. In 2021 IEEE Spoken Language Technology Workshop (SLT), pp. 652–658. IEEE, 2021.

Barack W. Wanjawa, Lilian D. A. Wanzare, Florence Indede, Owen Mconyango, Lawrence Muchemi, and Edward Ombui. Kenswquad—a question answering dataset for swahili low-resource language. ACM Trans. Asian Low-Resour. Lang. Inf. Process., 22(4), apr 2023. ISSN 2375-4699. doi: 10.1145/3578553. URL https://doi.org/10.1145/3578553.

Hemant Yadav and Sunayana Sitaram. A survey of multilingual models for automatic speech recognition, 2022.

Yu Zhang, Wei Han, James Qin, Yongqiang Wang, Ankur Bapna, Zhehuai Chen, Nanxin Chen, Bo Li, Vera Axelrod, Gary Wang, Zhong Meng, Ke Hu, Andrew Rosenberg, Rohit Prabhavalkar, Daniel S. Park, Parisa Haghani, Jason Riesa, Ginger Perng, Hagen Soltau, Trevor Strohman, Bhuvana Ramabhadran, Tara Sainath, Pedro Moreno, Chung-Cheng Chiu, Johan Schalkwyk, Françoise Beaufays, and Yonghui Wu. Google usm: Scaling automatic speech recognition beyond 100 languages, 2023.

Jing Zhao and Wei-Qiang Zhang. Improving automatic speech recognition performance for low-resource languages with self-supervised models. IEEE Journal of Selected Topics in Signal Processing, 16(6):1227–1241, 2022. doi: 10.1109/JSTSP.2022.3184480.

## DÉTAILS DU JEU DE DONNÉES PRÉ-ENTRAÎNÉ A

Dans le tableau 3 suivant, nous présentons la distribution des langues dans l'ensemble de pré-entraînement.

Nous avons appliqué la segmentation automatique sur les enregistrements bruts. Pour l'ensemble de la langue française, seul le français accentué africain a été utilisé. La ligne « Inconnu » à la fin du tableau signifie des enregistrements de parole avec mélange de langues. Aucun LID automatique n'a été appliqué aux segments.

p06-01.png

Tableau 3 : Répartition des langues dans l'ensemble de pré-entraînement.

## B RÉSULTATS DÉTAILLÉS SUR LA SOUS-PARTIE SSA DE FLEURS-102

Les résultats énumérés ci-dessous sont obtenus en appliquant l'ajustement fin monolingue sur chaque langue d'Afrique subsaharienne fournie dans l'ensemble de test du banc d'essai FLEURS.

Les scores en gras indiquent le meilleur résultat selon l'approche. Nous montrons les scores de taux d'erreur de caractère (CER) ainsi que les taux d'erreur de mot (WER).

p07-01.png

Tableau 4: Résultats obtenus sur l'ensemble de test des 20 langues de la sous-partie SSA de FLEURS-102.
