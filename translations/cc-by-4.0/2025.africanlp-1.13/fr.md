> Machine translation (fr) of "Automatic Speech Recognition for African Low-Resource Languages: Challenges and Future Directions" by Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2025.africanlp-1.13/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Reconnaissance automatique de la parole pour les langues africaines à faibles ressources : défis et orientations futures

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahmed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, Shamsuddeen Hassan Muhammad

**Affiliations**  
Sukairaj Hafiz Imam1,10, Babangida Sani2,10, Dawit Ketema Gete3,  
Bedru Yimam Ahamed4, Ibrahim Said Ahmad1,5,10, Idris Abdulmumin6,10,  
Seid Muhie Yimam7,9, Muhammad Yahuza Bello1, Shamsuddeen Hassan Muhammad1,8,10  
1Bayero University, Kano, 2Kalinga University, 3Debre Birhan University, 4Wollo University,  
5Northeastern University, 6University of Pretoria, 7University of Hamburg, 8Imperial College London,  
9EthioNLP, 10HausaNLP

## Résumé

Les technologies de reconnaissance automatique de la parole (ASR) ont transformé l’interaction homme-ordinateur; cependant, les langues à faibles ressources en Afrique restent considérablement sous-représentées à la fois dans la recherche et dans les applications pratiques. Cette étude examine les principaux défis qui entravent le développement des systèmes ASR pour ces langues, notamment la rareté des données, la complexité linguistique, les ressources informatiques limitées, la variabilité acoustique et les préoccupations éthiques entourant les préjugés et la vie privée. L’objectif principal est d’analyser de manière critique ces obstacles et d’identifier des stratégies pratiques et inclusives pour faire progresser les technologies ASR dans le contexte africain. Les récentes avancées et études de cas soulignent des stratégies prometteuses telles que la collecte de données pilotée par la communauté, l'apprentissage auto-supervisé et multilingue, les architectures de modèles légers et les techniques qui privilégient la vie privée. Les preuves issues de projets pilotes impliquant diverses langues africaines montrent la faisabilité et l’impact de solutions personnalisées, qui englobent la modélisation basée sur les morphèmes et les applications ASR spécifiques à un domaine dans des secteurs tels que la santé et l’éducation. Les conclusions mettent en évidence l'importance de la collaboration interdisciplinaire et de l'investissement soutenu pour relever les défis linguistiques et infrastructurels distincts auxquels est confronté le continent. Cette étude propose une feuille de route progressive pour la création de systèmes ASR éthiques, efficaces et inclusifs qui non seulement protègent la diversité linguistique, mais améliorent également l’accessibilité numérique et favorisent la participation socio-économique des locuteurs des langues africaines.

## 1 Introduction

L’ASR a émergé comme une technologie innovante, permettant des interactions naturelles entre les humains et les ordinateurs dans diverses applications, y compris les assistants virtuels, les services de transcription, l’apprentissage des langues et les outils d’accessibilité. Cependant, le développement des systèmes de reconnaissance automatique de la parole (ASR) s'est principalement concentré sur les langues bien dotées en ressources comme l'anglais et le mandarin, reléguant ainsi au second plan les langues africaines, parlées par des centaines de millions de personnes à travers le continent. Cette exclusion numérique limite non seulement l'accès à des technologies vitales, mais met également en péril la préservation du patrimoine linguistique et culturel. (Abate et coll., 2020a; Alabi et coll., 2024).

Les langues africaines sont complexes, décrites par une morphologie riche, une variation tonale et une diversité dialectale substantielle. Ces caractéristiques, combinées à un grave manque de données vocales annotées, à une infrastructure informatique limitée et à des outils linguistiques sous-développés, constituent des défis importants pour le développement de l'ASR. En outre, des préoccupations éthiques, telles que le biais algorithmique, la sous-représentation de certains dialectes et l’insuffisance des protections de la vie privée, perturbent davantage les progrès. Le sous-développement de l’ASR pour les langues africaines représente à la fois une lacune technologique et un biais sociolinguistique qui doit être abordé avec urgence et soin (Nzeyimana, 2023; Tachbelie et Abate, 2023; Martin et Wright, 2023; Jacobs et al., 2023; Gutkin et al., 2020; Sirora et Mutandavari, 2024).

L’objectif de ce document est d’examiner de manière critique les principaux défis qui entravent l’avancement de l’ASR pour les langues africaines à faibles ressources tout en identifiant les stratégies émergentes qui offrent des voies viables pour aller de l’avant. Les objectifs spécifiques incluent (i) l'analyse des barrières linguistiques, techniques et éthiques au développement de l'ASR, (ii) l'exploration des solutions actuelles, notamment l'apprentissage auto-supervisé, les initiatives de données pilotées par la communauté et la modélisation légère, et (iii) la proposition de futures orientations qui favorisent la création de systèmes d'ASR inclusifs, efficaces et conscients du contexte, adaptés au déploiement dans diverses langues africaines peu dotées.

Le reste de cet article est structuré comme suit : la section 2 fournit des informations de base et passe en revue la littérature pertinente. La section 3 explore les défis importants auxquels est confronté le développement de la reconnaissance automatique de la parole (ASR) pour les langues africaines, tandis que la section 4 met en évidence les orientations futures prometteuses. Le document se conclut dans la Section 5 par des réflexions finales et des considérations concernant les implications plus larges du développement inclusif de l'ASR.

## 2 Contexte et analyse de la littérature

Les technologies de Reconnaissance Automatique de la Parole ont connu des avancées significatives ces dernières années. Le domaine est passé des techniques traditionnelles, telles que les Modèles de Markov Cachés (HMMs), à des méthodologies plus innovantes qui emploient l'apprentissage profond et les architectures basées sur les transformeurs. Cette transformation marque un changement pivot dans le paysage de la reconnaissance de la parole. Bien que les HMMs aient établi les principes fondamentaux en utilisant des méthodes statistiques pour interpréter la langue parlée, ils sont insuffisants pour répondre aux complexités inhérentes aux schémas de parole contemporains (El Ouahabi et al., 2023; Badji et al., 2020).

Les langues africaines présentent une diversité remarquable, caractérisée par des structures morphologiques complexes, des variations tonales sophistiquées et une grande variété de dialectes. Par exemple, Yoruba et Wolaitta sont deux langues tonales importantes qui emploient des variations de hauteur; même une légère altération du ton peut complètement changer le sens d'une phrase (Caubrière et Gauthier, 2024; Abdou Mohamed et al., 2024). L'amharique et le tigrinya illustrent le riche patrimoine culturel de leurs locuteurs, caractérisé par leur complexité morphologique. Ces langues présentent des systèmes complexes de conjugaison et d'inflexion, qui contribuent à leur vivacité et à leur expressivité (Koffi, 2020 ; Tachbelie et al., 2020 ; Ibrahim et al., 2022).

Afin d'améliorer les performances des systèmes de reconnaissance automatique de la parole (ASR) pour les langues africaines, des recherches récentes ont exploré des techniques modernes telles que l'apprentissage auto-supervisé (SSL), l'entraînement multilingue et l'enrichissement dynamique des données (Ejigu et Asfaw, 2024 ; Caubrière et Gauthier, 2024). Malgré les progrès substantiels dans ce domaine, les progrès sont souvent limités par la rareté des ensembles de données de haute qualité et la disponibilité limitée des ressources informatiques. Ces facteurs présentent des défis significatifs pour la recherche dans ce domaine d'étude (Shamore et al., 2023 ; Nzeyimana, 2023).

D'autre part, il y a de nombreuses préoccupations éthiques à l'égard de la recherche ASR actuelle. Par exemple, les locuteurs de dialectes sous-représentés rencontrent souvent des biais contre leurs langues, ce qui compromet la fiabilité et la précision de ces systèmes. En outre, les préoccupations concernant l’atteinte à la vie privée demeurent un problème, en particulier lorsque la technologie ASR est utilisée pour des applications sensibles, comme dans des environnements juridiques ou médicaux (Martin et Wright, 2023; Jimerson et al., 2023).

## 3 Défis en ASR pour les langues africaines peu dotées

Malgré l’intérêt croissant pour l’ASR pour les langues africaines à faibles ressources, plusieurs défis persistants perturbent le développement de systèmes efficaces et inclusifs. Ces perturbations surviennent à la fois dans des contextes techniques et sociolinguistiques et doivent être systématiquement prises en compte pour garantir un accès équitable aux technologies de parole à travers le continent.

## 3.1 Pénurie de données

Un défi important dans le développement de systèmes ASR pour les langues africaines est la rareté des ensembles de données vocales annotées de haute qualité. Bien que des initiatives comme Mozilla Common Voice offrent des ressources précieuses, la variabilité des conditions d'enregistrement, de la représentation des locuteurs et de la qualité audio peut compromettre l'utilisabilité et la représentativité globale des données. De plus, l’absence d’ensembles de données spécifiques au domaine et équilibrés limite la capacité des modèles à généraliser efficacement à travers divers contextes de parole et démographies d’utilisateurs. (Abubakar et al., 2024; Azunre et Ibrahim, 2023).

## 3.2 Complexité linguistique

Les langues africaines possèdent une riche diversité linguistique, caractérisée par des structures morphologiques complexes et des caractéristiques tonales qui posent des défis importants pour les systèmes ASR. Dans les langues tonales comme le Yoruba et le Wolaitta, même de petites variations de hauteur peuvent complètement changer le sens d'un mot, ce qui causera des complications dans la précision. De même, des langues comme l'Amharique et le Tigrinya présentent une inflection et une dérivation étendues, entraînant des taux élevés de mots hors vocabulaire (OOV) et rendant difficile pour les systèmes ASR de traiter des formes de mots qui n'ont pas été rencontrées pendant l'entraînement. (Koffi, 2020; Abate et al., 2020b).

## 3.3 Ressources informatiques limitées

La plupart des institutions et développeurs de recherche africains rencontrent des défis infrastructurels, en particulier lorsqu'il s'agit d'accéder aux ressources de calcul haute performance. L'entraînement et l'ajustement fin des modèles ASR modernes, en particulier ceux utilisant de grandes architectures de transformeurs, exigent souvent des GPU puissants et une mémoire suffisante. Dans les zones où les infrastructures technologiques sont limitées, cela pose un obstacle considérable à l'innovation et à l'expérimentation locales avec les méthodes de pointe. (Abubakar et al., 2024 ; Zellou et Lahrouchi, 2024 ; Kivaisi et al., 2023).

## 3.4 Bruit environnemental et variation dialectale

Le déploiement dans le monde réel des systèmes ASR dans les langues africaines à faibles ressources implique généralement des conditions acoustiques très variables. Le bruit de fond, le chevauchement de la parole et les styles de parole informels, principalement dans les espaces publics tels que les marchés, les écoles et les cliniques, peuvent réduire considérablement la précision de la reconnaissance. De plus, la large gamme de dialectes, d'accents et de schémas de parole à travers les régions ajoute une autre couche de complexité. De nombreux systèmes ASR existants ont du mal à s'adapter à cette diversité en raison de données d'entraînement limitées qui capturent la variation intra-linguistique (Ramanantsoa, 2023; Babatunde et al., 2023).

## 3.5 Considérations éthiques et sociales

Les technologies ASR reflètent en permanence les biais contenus dans les jeux de données sur lesquels elles sont entraînées. Pour les langues africaines à faibles ressources, cela peut entraîner des performances déséquilibrées entre les dialectes, les groupes sociaux et les identités de genre, ce qui peut entraîner une exclusion systématique ou une fausse représentation de certains utilisateurs. De plus, lorsqu’ils sont déployés dans des domaines sensibles comme les soins de santé, les systèmes ASR soulèvent des préoccupations importantes en matière de confidentialité, en particulier dans les situations où les politiques de protection des données sont faibles ou non appliquées. Si nous ne prêtons pas une attention particulière à l'éthique, à l'inclusivité et à la confiance des utilisateurs, ces technologies pourraient finir par renforcer les inégalités existantes au lieu d'aider à les résoudre. (Martin et Wright, 2023; Afonja et al., 2024).

En résumé, l’avancement des systèmes ASR pour les langues africaines à faibles ressources fait face à plusieurs défis, notamment la rareté des données, la complexité linguistique, les contraintes informatiques, la variabilité acoustique et les considérations éthiques. Résoudre ces problèmes exige des approches novatrices et sensibles au contexte qui vont au-delà de la conception traditionnelle de l’ASR. La section suivante se penche sur les nouvelles orientations de recherche et les stratégies pratiques visant à surmonter ces obstacles et à promouvoir le développement de systèmes ASR inclusifs, efficaces et éthiques, en particulier dans le paysage linguistique diversifié de l’Afrique.

## 4 Orientation future

Pour relever les défis du développement des systèmes ASR pour les langues africaines à faibles ressources, les chercheurs doivent adopter des stratégies innovantes et inclusives. Les orientations suivantes décrivent les domaines clés pour les travaux futurs:

## 4.1 Élargissement et diversification des ensembles de données

L’amélioration des ensembles de données vocales grâce à l’engagement communautaire est une première étape fondamentale vers l’amélioration des systèmes ASR. Les contributeurs locaux ont efficacement collecté des données vocales diverses qui représentent une variété d'accents, de dialectes et d'environnements sur des plateformes telles que Mozilla Common Voice. (Abubakar et coll., 2024; Alabi et coll., 2024; Ogunremi et coll., 2023). En outre, les techniques de génération de données synthétiques, y compris l'injection de bruit, la variation de vitesse et le clonage de la voix, peuvent améliorer considérablement la qualité de l'ensemble de données et la capacité du modèle à se généraliser efficacement. (Ejigu et Asfaw, 2024).

## 4.2 Aborder la complexité linguistique

La complexité morphologique et la diversité tonale dans la plupart des langues africaines présentent des obstacles considérables dans la généralisation du modèle. Par conséquent, les modèles futurs devraient adopter des représentations au niveau des sous-mots, telles que la modélisation basée sur les morphèmes, pour gérer efficacement les vastes modèles d'inflexion et de dérivation. En outre, les progrès dans les techniques de conversion graphème-phonème (G2P) sont cruciaux pour corréler précisément les représentations écrites avec leurs prononciations respectives, en particulier dans les langues tonales. (Emiru et al., 2021; Abubakar et al., 2024; Ogunremi et al., 2023).

## 4.3 Amélioration de l'efficacité computationnelle

Les contraintes de ressources dans diverses régions d'Afrique nécessitent la conception de modèles ASR légers. En optimisant l'architecture du modèle et en réduisant le nombre de paramètres, il est possible de préserver les performances tout en réduisant les exigences de calcul. De plus, des techniques comme l'apprentissage par transfert et l'ajustement de modèles pré-entraînés peuvent encore réduire le temps et la consommation d'énergie de l'entraînement, rendant le développement de l'ASR réalisable même dans des environnements à faibles ressources (Olatunji et al., 2023 ; Afonja et al., 2024 ; Nzeyimana, 2023).

## 4.4 Systèmes ASR éthiques et inclusifs

Pour promouvoir l'équité, les futurs systèmes de reconnaissance automatique de la parole (ASR) devraient être entraînés sur des jeux de données diversifiés et représentatifs. Cette inclusivité est cruciale pour atténuer les biais, en particulier pour les locuteurs de dialectes et d'accents qui ont traditionnellement été sous-représentés. En outre, l'intégration de techniques de préservation de la vie privée, telles que l'apprentissage fédéré, permet aux modèles d'apprendre à partir de données décentralisées tout en préservant la confidentialité des utilisateurs. Ces stratégies sont particulièrement importantes dans les domaines sensibles comme les soins de santé. (Martin et Wright, 2023 ; Afonja et al., 2024)

## 4.5 Applications dans des contextes réels

L'amélioration de la robustesse au bruit est une exigence cruciale pour la mise en œuvre réussie de systèmes ASR dans des environnements acoustiquement divers du monde réel. En utilisant des techniques avancées de traitement du signal et des algorithmes de suppression du bruit, les modèles ASR peuvent maintenir une performance élevée même dans des contextes difficiles tels que les établissements de santé bondés et les espaces éducatifs dynamiques (El Ouahabi et al., 2023). Des preuves empiriques confirment ce potentiel ; par exemple, dans les zones rurales du Ghana, un système ASR basé sur le twi utilisé en milieu clinique a atteint 85 % de satisfaction des cliniciens, malgré une légère réduction de l'exactitude dans les salles très bruyantes. De même, une application éducative basée sur le shona au Zimbabwe a entraîné une réduction de 30 % des taux de mauvaise prononciation et a doublé l'engagement des élèves. Ces résultats soulignent l’efficacité tangible et la pertinence contextuelle des technologies ASR spécifiques au domaine et résistantes au bruit pour répondre aux besoins uniques des communautés africaines. (Doumbouya et al., 2021; El Ouahabi et al., 2023; Sirora et Mutandavari, 2024).

## 4.6 Essais sur le terrain et métriques de performance

Les initiatives de données pilotées par la communauté ont montré un grand potentiel pour améliorer la reconnaissance automatique de la parole pour les langues africaines. Un projet pour le Yorùbá utilisant Mozilla Common Voice a collecté plus de 120 heures de données de parole provenant d'un groupe diversifié de 250 locuteurs. Un processus de contrôle qualité en deux étapes a permis d'atteindre un taux d'acceptation des clips de 92 %. La mise au point d'un modèle Wav2Vec2 sur ces données a considérablement réduit le taux d'erreur de mots, de 28 % à 17 %, soulignant l'efficacité de la collecte de données de base pour les langues tonales.

Un modèle ASR très efficace pour les périphériques de bord a été développé par (Nzeyimana, 2023), qui a utilisé la quantification et l'élagage sur une architecture basée sur un transformateur pour réduire sa taille de 300 Mo à 50 Mo. Cette optimisation a permis une inférence en temps réel sur un Raspberry Pi 4 avec un facteur de temps réel de 0,8×, introduisant une légère augmentation du WER de 22 % à 25 %, tout en maintenant une latence et une utilisation du CPU acceptables. Les résultats démontrent le potentiel de déploiement de systèmes ASR avancés dans des environnements à ressources limitées.

(Olatunji et al., 2023) souligne l'importance de la diversité en collectant des échantillons de parole (dataset Pan-Afrique) auprès de 200 locuteurs dans les domaines clinique et général. Un modèle Wav2Vec2 auto-supervisé a été affiné, ce qui a conduit à une réduction relative de plus de 10% du taux d'erreur de mot (WER) pour les tâches de transcription clinique, démontrant comment les ensembles de données spécifiques à l'application peuvent améliorer la robustesse de l'ASR.

Le corpus "Iroyinspeech", développé par (Ogunremi et al., 2023), comprend un grand nombre d'énoncés en Yorùbá issus à la fois de dialectes urbains et ruraux. Lorsqu'il est utilisé dans un cadre d'ajustement multilingue, cet ensemble de données élargi a réduit les taux d'erreur de mots (WER) sur la parole accentuée rurale d'environ 15%, soulignant l'importance de la diversité dialectale et de l'implication communautaire dans le développement de l'ASR.

(Ramanantsoa, 2023) souligne le potentiel de l’utilisation des archives audio existantes pour améliorer la précision de la transcription. Les chercheurs ont atteint plus de 80 % d'exactitude dans la transcription des émissions de radio du monde réel grâce à la récolte ciblée et à l'augmentation dynamique du bruit. Cela démontre que même les langues sous-dotées peuvent bénéficier d'une utilisation stratégique des audios publics pour développer des modèles de reconnaissance automatique de la parole efficaces.

Le tableau 1 présente un résumé des défis qui perturbent le développement de l'ASR et décrit les orientations futures possibles.

## 5 Conclusion

Les technologies ASR ont donné des promesses significatives pour améliorer l’accessibilité numérique, préserver le patrimoine linguistique et promouvoir l’inclusion socio-économique des langues à faibles ressources en Afrique. Cependant, des défis tels que des ensembles de données annotés limités, des structures linguistiques complexes et des considérations éthiques perturbent les progrès. Pour améliorer les performances de l'ASR, des solutions comme l'apprentissage auto-supervisé, la modélisation multilingue et la génération de données synthétiques ont été suggérées. Les recherches futures devraient mettre l'accent sur le développement de jeux de données de haute qualité grâce à des initiatives pilotées par la communauté et le développement de modèles capables de traiter les variations tonales et les complexités morphologiques des langues africaines. Il est très important d'utiliser des méthodes préservant la vie privée pour un déploiement éthique, surtout dans des contextes sensibles. Les architectures ASR légères faciliteront leur utilisation dans des environnements limités en ressources. Pour réaliser des progrès significatifs, il est nécessaire de collaborer entre linguistes, technologues, décideurs politiques et communautés locales afin de garantir que les langues africaines soient soutenues et préservées à l'ère numérique.

p05-01.png

Tableau 1 : Défis et orientations futures de la recherche sur l'ASR

## Références

Solomon Teferra Abate, Martha Yifiru Tachbelie, and Tanja Schultz. 2020a. Deep neural networks based automatic speech recognition for four ethiopian languages. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 8274–8278. IEEE.

Solomon Teferra Abate, Martha Yifiru Tachbelie, and Tanja Schultz. 2020b. Multilingual acoustic and language modeling for ethio-semitic languages. In Interspeech, pages 1047–1051.

Naira Abdou Mohamed, Anass Allak, Kamel Gaanoun, Imade Benelallam, Zakarya Erraji, and Abdessalam Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1–16.

Abdulqahar Mukhtar Abubakar, Deepa Gupta, and Susmitha Vekkot. 2024. Development of a diacritic-aware large vocabulary automatic speech recognition for hausa language. International Journal of Speech Technology, 27(3):687–700.

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, Naome A Etori, Abraham Owodunni, and Moshood Yekini. 2024. Performant asr models for medical entities in accented speech. arXiv preprint arXiv:2406.12387.

Jesujoba O Alabi, Xuechen Liu, Dietrich Klakow, and Junichi Yamagishi. 2024. Afrihubert: A self-supervised speech representation model for african languages. arXiv preprint arXiv:2409.20201.

Paul Azunre and Naafi Dasana Ibrahim. 2023. Breaking the low-resource barrier for dagbani asr: From data collection to modeling. In 4th Workshop on African Natural Language Processing.

Oreoluwa Boluwatife Babatunde, Emmanuel Akeweje, Sharon Ibejih, Victor Tolulope Olufemi, and Sakinat Oluwabukonla Folorunso. 2023. Automatic speech recognition for nigerian-accented english. In Deep Learning Indaba 2023.

Aliou Badji, Youssou Dieng, Ibrahima Diop, Papa Alioune Cisse, and Boubacar Diouf. 2020. Automatic speaker recognition (asr) application in the monitoring of plhiv in the cross-border area between the gambia, guinea-bissau and senegal. In Proceedings of the 10th International Conference on Information Systems and Technologies, pages 1–9.

Antoine Caubrière and Elodie Gauthier. 2024. Africa-centric self-supervised pre-training for multilingual speech representation in a sub-saharan context. arXiv preprint arXiv:2404.02000.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: towards an intelligent virtual assistant for illiterate users. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35, pages 14757–14765.

Yohannes Ayana Ejigu and Tesfa Tegegne Asfaw. 2024. Large scale speech recognition for low resource language amharic, an end-to-end approach.

Safâa El Ouahabi, Sara El Ouahabi, and Mohamed Atounti. 2023. Comparative study of amazigh speech recognition systems based on different toolkits and approaches. In E3S Web of Conferences, volume 412, page 01064. EDP Sciences.

Eshete Derb Emiru, Shengwu Xiong, Yaxing Li, Awet Fesseha, and Moussa Diallo. 2021. Improving amharic speech recognition system using connectionist temporal classification with attention model and phoneme-based byte-pair-encodings. Information, 12(2):62.

Tessfu Geteye Fantaye, Junqing Yu, and Tulu Tilahun Hailu. 2020. Investigation of automatic speech recognition systems via the multilingual deep neural network modeling methods for a very low-resource language, chaha. Journal of Signal and Information Processing, 11(1):1–21.

A. Gutkin, I. Demirsahin, O. Kjartansson, C. Rivera, and K. Túbòsún. 2020. Developing an open-source corpus of Yoruba speech. In Proceedings of the Annual Conference of the International Speech Communication Association, INTERSPEECH, volume 2020-Octob, pages 404–408.

U. A. Ibrahim, M. M. Boukar, and M. A. Suleiman. 2022. Development of Hausa acoustic model for speech recognition. International Journal of Advanced Computer Science and Applications, 13(5):503–508.

C. Jacobs, N. C. Rakotonirina, E. A. Chimoto, B. A. Bassett, and H. Kamper. 2023. Towards hate speech detection in low-resource languages: Comparing ASR to acoustic word embeddings on Wolof and Swahili. In Proceedings of the Annual Conference of the International Speech Communication Association, INTERSPEECH, volume 2023-Augus, pages 436–440.

R. Jimerson, Z. Liu, and E. Prud'hommeaux. 2023. An (unhelpful) guide to selecting the right ASR architecture for your under-resourced language. In Proceedings of the Annual Meeting of the Association for Computational Linguistics, volume 2, pages 1008–1016.

Alexander R Kivaisi, Qingjie Zhao, and Jimmy T Mbelwa. 2023. Swahili speech dataset development and improved pre-training method for spoken digit recognition. ACM Transactions on Asian and Low-Resource Language Information Processing, 22(7):1–24.

Ettien Koffi. 2020. A tutorial on acoustic phonetic feature extraction for automatic speech recognition (asr) and text-to-speech (tts) applications in african languages. Linguistic Portfolios, 9(1):11.

Joshua L Martin and Kelly Elizabeth Wright. 2023. Bias in automatic speech recognition: The case of african american language. Applied Linguistics, 44(4):613–630.

Antoine Nzeyimana. 2023. Kinspeak: Improving speech recognition for kinyarwanda via semi-supervised learning methods. arXiv preprint arXiv:2308.11863.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2023. \{I} r\{o} y\{i} nspeech: A multi-purpose yor\{u} b\'{a} speech corpus. arXiv preprint arXiv:2307.16071.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure FP Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, et al. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Falia Ramanantsoa. 2023. Voxmg: An automatic speech recognition dataset for malagasy. In 4th Workshop on African Natural Language Processing.

Selamu Shamore, Amin Tuni Gure, and Mohammed Abebe Yimer. 2023. Hadiyyissa automatic speech recognition using deep learning approach. In 2023 International Conference on Information and Communication Technology for Development for Africa (ICT4DA), pages 144–149. IEEE.

L. W. Sirora and M. Mutandavari. 2024. A deep learning automatic speech recognition model for shona language. International Journal of Innovative Research in Computer and Communication Engineering, 12(9).

Martha Yifiru Tachbelie and Solomon Teferra Abate. 2023. Lexical modeling for the development of amharic automatic speech recognition systems. Language Resources and Evaluation, 57(3):963–984.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020. Dnn-based multilingual automatic speech recognition for wolaytta using oromo speech. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 265–270.

Georgia Zellou and Mohamed Lahrouchi. 2024. Linguistic disparities in cross-language automatic speech recognition transfer from arabic to tashlhiyt. Scientific Reports, 14(1):313.
