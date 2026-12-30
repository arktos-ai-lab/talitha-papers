> Machine translation (fr) of "A Dataset of Wolof Ajami Manuscripts for HTR and OCR" by Oreen Yousuf, Elhadji Djibril Diagne, Christian Høgel, Beata Megyesi, Joakim Nivre, https://aclanthology.org/2026.lrec-1.253/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Un jeu de données de manuscrits Wolof Ajami pour HTR et OCR

Oreen Yousuf, Elhadji Djibril Diagne, Christian Høgel, Beata Megyesi, Joakim Nivre

**Affiliations**  
Oreen Yousuf1, Elhadji Djibril Diagne2, Christian Høgel4  
Beáta Megyesi3, Joakim Nivre1  
1Uppsala University, Uppsala, Sweden  
2Murid Islamic Community in America, Inc. (MICA, Inc.), New York, USA  
3Stockholm University, Stockholm, Sweden  
4Lund University, Lund, Sweden  


## Résumé

Nous présentons le premier ensemble de données de manuscrits Ajami segmentés et transcrits manuellement écrits en wolof. Le terme Ajami fait référence aux orthographes modifiées de l'écriture arabe utilisées pour transcrire les langues africaines. Les modèles de reconnaissance de texte manuscrit (HTR) et de reconnaissance optique de caractères (OCR) pour les langues à écriture arabe fonctionnent mal pour les langues africaines écrites en orthographes Ajami, car ces langues ne sont pas représentées dans les données de pré-entraînement des modèles. Cela conduit à ce que les modèles de reconnaissance soient incapables d'extraire les lettres uniques de l'écriture arabe et les diacritiques omniprésents utilisés dans les langues africaines, et aient du mal à s'adapter aux divers styles de calligraphie utilisés à travers l'Afrique. Nous publions les éléments suivants sous forme de jeu de données open source : une mise en forme ALTO d'images de haute qualité de documents manuscrits et imprimés wolofs du 20e siècle ; une segmentation manuelle (région et ligne) ; et des transcriptions manuelles. Nous étendons notre contribution en évaluant plusieurs modèles de reconnaissance en écriture arabe destinés aux manuscrits historiques et constatons qu'ils produisent des taux d'erreur de caractères (CER) de 61–81 %. Des transcriptions produites par les modèles de reconnaissance évalués, ainsi qu'un clavier pour transcrire les manuscrits Wolof Ajami, sont également publiés. Le texte transcrit numériquement dans l'ensemble de données peut également être utilisé pour diverses tâches linguistiques historiques et de traitement du langage naturel (NLP).

## Mots-clés

reconnaissance de texte manuscrit, reconnaissance optique de caractères, jeu de données de référence, Ajami, Wolof

## 1. Introduction

Le wolof (ISO 639-3: wol) est une langue à faibles ressources parlée par environ 18 millions de personnes au Sénégal, en Gambie et en Mauritanie. Ces dernières années, le wolof a de plus en plus été inclus dans diverses études de traitement automatique des langues (TAL) (Adelani et al., 2022a,b; Dossou et al., 2022; Ogundepo et al., 2023; Dione et al., 2023). La reconnaissance de texte manuscrit (HTR) et la reconnaissance optique de caractères (OCR) est une branche de la vision par ordinateur et de la reconnaissance de formes qui vise à extraire automatiquement et avec précision le texte des images. Le texte numérisé peut ensuite être une ressource précieuse pour diverses tâches de TAL (Boroş et al., 2020; Ignat et al., 2022; Lopresti, 2008; Van Strien et al., 2020). Le développement d'ensembles de données de segmentation et de transcription HTR/OCR de référence est crucial pour effectuer une reconnaissance précise pour n'importe quelle langue. Les modèles entraînés pour plusieurs tâches de TAL et d'analyse de documents fonctionnent mal sur les langues peu dotées, y compris de nombreuses langues africaines (Adebara et al., 2025; Costa-Jussà et al., 2022), en partie à cause du manque de données d'entraînement de haute qualité pour des besoins spécialisés – y compris HTR/OCR (Belay et al., 2020; Oni et Asahiah, 2020).

Pour ces raisons, il est nécessaire de développer des ensembles de données HTR pour les documents modernes et historiques écrits en langues africaines. Des travaux récents ont été menés pour constituer des jeux de données historiques pour des manuscrits sélectionnés en langues africaines de l'Est et de l'Ouest (Belay et al., 2024 ; Yousuf et al., 2025).

Avant la colonisation européenne, plusieurs langues ouest-africaines étaient écrites en Ajami (Ngom, 2016; Ngom et al., 2023), des orthographes modifiées de l'alphabet arabe, qui différaient de l'alphabet arabe "standard" par l'inclusion de certaines lettres et diacritiques uniques. Les tashkīl sont des diacritiques de l'alphabet arabe utilisés pour la vocalisation, l'absence de vocalisation ou la gémination. Ils sont omniprésents dans plusieurs manuscrits en langue africaine et nécessaires à la lecture du texte. En revanche, les tashkīl sont facultativement écrits dans les langues les plus importantes de l'alphabet arabe en Asie (par exemple, l'arabe, le persan, l'ourdou). Cela se reflète directement dans l'absence de diacritiques dans les données de pré-entraînement pour les modèles de reconnaissance, ce qui entraîne des taux d'erreur de caractères (CER) élevés pour la reconnaissance de texte Ajami (Yousuf et al., 2025).

## 2. Jeu de données et curation

Nous avons sélectionné 19 manuscrits ajami en wolof du 20e siècle couvrant 4 743 lignes et 313 pages au total. Le manuscrit le plus long de l'ensemble de données est de 1 151 lignes (76 pages), tandis que le plus court est de 31 lignes (3 pages). L'ensemble de données comporte en moyenne 249,6 lignes et 16,5 pages par manuscrit. Alors que les manuscrits historiques ouest-africains couvraient de nombreux sujets (par exemple, textes juridiques et scientifiques, histoire, littérature, etc.) (Ngom, 2017), notre ensemble de données se compose de 9 manuscrits de prose et de 10 manuscrits de poésie. La provenance de tous les manuscrits est Touba, Sénégal.

Il y a 8 manuscrits écrits à la main et 11 manuscrits imprimés, tous dans le style de la calligraphie maghrébine. Nos manuscrits proviennent de la collection Ajami de l'Université de Boston, en particulier des dépôts "The Four Languages" et "African Ajami Library". L'ensemble de données est détaillé dans le tableau 1.

p02-01.png

Tableau 1 : Détails du jeu de données des manuscrits ajami en wolof.

Nous publions notre ensemble de données (Yousuf et al., 2026) dans un format ALTO (Analyzed Layout and Text Object). Ce jeu de données au format ALTO contient et relie les images des manuscrits de haute qualité, les coordonnées des polygones (c'est-à-dire les zones de délimitation) pour la segmentation manuelle des régions et des lignes, l'ordre des lignes et les transcriptions manuelles.

Nous suivons un protocole d'annotation strict pour créer cet ensemble de données Wolof Ajami. Nous utilisons eScriptorium (Kiessling et al., 2019) pour nos expériences, qui est un cadre pour transcrire numériquement et créer des outils de reconnaissance pour les documents historiques. La plateforme peut être utilisée pour cataloguer les manuscrits, créer des données de segmentation et de transcription manuelles ou automatiques, et importer et régler finement les modèles de reconnaissance. Chaque manuscrit a d'abord été transcrit par un philologue expert en Wolof Ajami, puis revu indépendamment pour la correction des erreurs par la suite.

La création de transcriptions numériques de documents historiques peut souvent nécessiter des méthodes de saisie spécialisées, car les orthographes historiques ne sont parfois pas facilement disponibles sur les claviers d'ordinateurs modernes. Comme l'écriture latine a été imposée aux locuteurs wolof pendant l'époque coloniale, il n'y a pas de clavier accessible pour taper dans l'orthographe historique wolof Ajami. Bien qu'il puisse exister des claviers Ajami en ligne, ces claviers sont souvent conçus pour les orthographes Ajami modernes qui ont été standardisées au cours des dernières décennies plutôt que pour les orthographes traditionnelles. Pour remédier à cela, nous avons créé un clavier Keyman avec des spécifications qui reflètent l'inventaire de caractères nécessaires pour transcrire des manuscrits wolofs historiques. Keyman Developer est une plateforme de saisie libre et open source qui peut être utilisée pour créer une méthode de saisie pour toute langue et tout système d'écriture (Showalter, 2016; Santos et Harrigan, 2020). Nous publions également ce clavier pour les manuscrits wolof ajami historiques en open source (Yousuf, 2026).

p03-01.png

Tableau 2 : Suite de modèles de reconnaissance OpenITI pour les langues historiques en écriture arabe.

## 3. Expériences de base

Nous étendons notre travail en évaluant les modèles HTR / OCR existants en écriture arabe sur les données Wolof Ajami. Nous sélectionnons une suite de modèles de reconnaissance entraînés sur des manuscrits historiques créés par l'Open Islamicate Texts Initiative (OpenITI), un groupe de recherche multi-institutionnel qui étudie les textes islamiques dans différentes langues (par exemple, arabe, persan, ourdou, turc ottoman) (Miller et al., 2018; Romanov et al., 2019). Ces modèles sont détaillés dans le tableau 2. Comme ces modèles sont entraînés sur diverses langues, y compris l'arabe standard, et divers styles de calligraphie dans un contexte peu doté (Kiessling et al., 2024), ils conviennent à nos études. Le CER a été utilisé comme notre métrique d'évaluation.

p03-02.png

Tableau 3 : Références des modèles de reconnaissance d'écriture arabe historique pour le jeu de données de manuscrits wolof ajami.

## 3.1. Résultats et analyse

Comme le montre le tableau 3, nous observons des CER élevés lorsque ces modèles de reconnaissance existants pour les manuscrits en écriture arabe historique tentent de transcrire des manuscrits Wolof Ajami. Nous constatons que MS Mellon Print donne les meilleurs résultats lors de la transcription de texte Wolof, avec un CER de 0,625. Il n'est pas surprenant que le modèle exclusif à l'ourdou (Urdu Print) soit le moins performant sur notre ensemble de données car l'ourdou, parlé principalement au Pakistan, est presque toujours écrit dans le style de calligraphie Nasta'liq - qui est inexistant dans les cultures manuscrites ouest-africaines. Inversement, le modèle Generalized est le seul modèle entraîné sur le style de calligraphie maghrébine, qui est le seul style dont se compose notre jeu de données wolof, pourtant il a une performance inférieure à celle de MS Mellon Print et MS Pretrained – tous deux n'ayant pas été exposés au style maghrébin pendant le pré-entraînement. On observe une baisse notable d'environ 0,10 du CER entre le modèle Generalized et le modèle Ottoturk, séparant ainsi nettement les trois modèles les plus performants des quatre moins performants.

p04-01.png

Figure 1 : Vérité terrain et transcriptions automatiques d'une ligne de "Yeneen mbindum Serigne Mor Kayre".

p04-02.png

Figure 2: Lettres de l’alphabet arabe utilisées en wolof, mais non utilisées dans les principales langues asiatiques à l’alphabet arabe comme l’arabe, le persan, etc.

Sans surprise, nos modèles évalués ont du mal à reconnaître la majorité des diacritiques de l'écriture arabe. Bien que ces signes diacritiques existent dans les langues incluses dans le pré-entraînement de ces modèles, ils sont peu utilisés dans la pratique. De plus, les modèles sont également incapables de reconnaître les lettres et diacritiques uniques qui existent dans l'orthographe Wolof Ajami (Figure 2) et qui ne sont pas représentés dans les données d'entraînement de ces modèles. Un exemple qualitatif est montré dans la Figure 1.

Nous observons qualitativement dans de nombreux exemples que les trois meilleurs modèles reconnaissent mieux la structure générale des lignes de vérité terrain. Bien que les transcriptions des modèles MS Mellon Print, MS Pretrained et Generalized soient dépourvues de diacritiques et incapables de reconnaître les caractères uniques du wolof, elles produisent régulièrement des mots de longueur similaire à ceux de la vérité terrain. Inversement, des mots beaucoup plus longs sont produits par les modèles Mellon Ottoturk Print et Mellon Print.

Les lettres dans le système d'écriture arabe ont souvent des points au-dessus ou en dessous du graphème de base (connu sous le nom d'i'jām). Ceux-ci diffèrent des tashkīl en faisant partie de la lettre elle-même et sont obligatoires à l'écrit. Cependant, la distinction visuelle entre i'jām et tashkīl est un défi notable et important dans la reconnaissance de l'écriture arabe (Faizullah et al., 2023; Kasem et al., 2023). Nous observons également que les modèles de reconnaissance évalués reconnaissent souvent incorrectement une lettre arabe sans i'jām comme un caractère similaire avec i'jām. Cependant, l'utilisation intensive du tashkīl sur les lettres sans i'jām a conduit les modèles à produire simplement des lettres avec i'jām à la place. Lutf et al (2014) se sont concentrés sur ce défi diacritique dans la reconnaissance de l'écriture arabe pour l'arabe. L'utilisation plus répandue des diacritiques dans les orthographes Ajami justifie la poursuite de cette recherche dans les travaux futurs.

## 4. Conclusion

Dans cet article, nous publions le premier ensemble de données de reconnaissance de texte manuscrit et de reconnaissance optique de caractères pour les manuscrits Wolof Ajami. Notre ensemble de données open-source contient des images de haute qualité de 17 manuscrits, une segmentation manuelle pour la région et le niveau de ligne, et des transcriptions diplomatiques fournies par des experts. Nous publions également un clavier spécialisé Wolof Ajami en open source pour le bénéfice des futurs chercheurs. Le jeu de données ne se limite pas à la HTR/OCR, car les chercheurs peuvent utiliser le texte numérisé seul pour diverses tâches de traitement automatique des langues.

Nous avons étendu notre travail en évaluant la suite de modèles de reconnaissance en écriture arabe d'OpenITI spécifiquement pour les manuscrits historiques sur notre ensemble de données. Nous constatons que ces modèles existants produisent des taux d'erreur de caractère élevés de 61 à 81% en essayant de transcrire le texte Wolof Ajami. Ces modèles fonctionnent mal en raison d'un manque de données d'entraînement appropriées pour l'orthographe Wolof Ajami. L'utilisation intensive des diacritiques de l'écriture arabe et des lettres uniques de l'écriture arabe dans le Wolof, qui sont absentes des langues de pré-entraînement des modèles (c'est-à-dire l'arabe, le persan, l'ourdou, le turc ottoman), contribue à la mauvaise performance des modèles.

Nous espérons que ce jeu de données améliore les modèles de reconnaissance pour des langues diverses et inspire la création de plus de jeux de données HTR/OCR pour les dizaines d'autres langues africaines avec des traditions de manuscrits Ajami (Mumin, 2014).

## 5. Remerciements

Nous tenons à tristement annoncer le décès d'Elhadji Djibril Diagne. Sa connaissance approfondie de la linguistique et des manuscrits wolof a été essentielle à ce travail, et il manquera beaucoup à ses proches et à ses collègues dans le domaine.

Ce travail a été financé en partie par l'École suédoise de philologie numérique par l'intermédiaire du Conseil suédois de la recherche (subvention 2022-06343); et par Riksbankens Jubileumsfond, subvention M24-0028: Echoes of History: Analysis and Decipherment of Historical Writings (DESCRYPT).

## Notes

1 https://keyman.com/

2 https://keyman.com/developer/

3 https://openiti.org/

## 6. Références bibliographiques

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating llm performance on african languages. arXiv preprint arXiv:2502.19582.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman,

Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. 2022b. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391.

Birhanu Belay, Tewodros Habtegebrial, Million Meshesha, Marcus Liwicki, Gebeyehu Belay, and Didier Stricker. 2020. Amharic ocr: an end-to-end learning. Applied Sciences, 10(3):1117.

Birhanu Hailu Belay, Isabelle Guyon, Tadele Mengiste, Bezawork Tilahun, Marcus Liwicki, Tesfa Tegegne, and Romain Egele. 2024. A historical handwritten dataset for ethiopic ocr with baseline models and human-level performance. In International Conference on Document Analysis and Recognition, pages 23–38. Springer.

Emanuela Boroş, Ahmed Hamdi, Elvys Linhares Pontes, Luis-Adrián Cabrera-Diego, Jose G Moreno, Nicolas Sidere, and Antoine Doucet. 2020. Alleviating digitization errors in named entity recognition for historical documents. In Proceedings of the 24th conference on computational natural language learning, pages 431–441.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Cheikh M Bamba Dione, David Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, et al. 2023. Masakhapos: Part-of-speech tagging for typologically diverse african languages. arXiv preprint arXiv:2305.13989.

Bonaventure FP Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Chinenye Emezue. 2022. Afrolm: A self-active learning-based multilingual pretrained language model for 23 african languages. arXiv preprint arXiv:2211.03263.

Safiullah Faizullah, Muhammad Sohaib Ayub, Sajid Hussain, and Muhammad Asad Khan. 2023. A survey of ocr in arabic language: applications, techniques, and challenges. Applied Sciences, 13(7):4584.

Oana Ignat, Jean Maillard, Vishrav Chaudhary, and Francisco Guzmán. 2022. Ocr improves machine translation for low-resource languages. arXiv preprint arXiv:2202.13274.

Mahmoud SalahEldin Kasem, Mohamed Mahmoud, and Hyun-Soo Kang. 2023. Advancements and challenges in arabic optical character recognition: A comprehensive survey. ACM Computing Surveys.

Benjamin Kiessling, Gennady Kurin, Matthew Thomas Miller, and Kader Smail. 2024. Advances and limitations in open source arabic-script ocr: A case study. arXiv preprint arXiv:2402.10943.

Benjamin Kiessling, Robin Tissot, Peter Stokes, and Daniel Stökl Ben Ezra. 2019. escriptorium: an open source platform for historical document analysis. In 2019 international conference on document analysis and recognition workshops (icdarw), volume 2, pages 19–19. IEEE.

Daniel Lopresti. 2008. Optical character recognition errors and their effects on natural language processing. In Proceedings of the second workshop on Analytics for Noisy Unstructured Text Data, pages 9–16.

Mohammed Lutf, Xinge You, Yiu-ming Cheung, and CL Philip Chen. 2014. Arabic font recognition based on diacritics features. Pattern Recognition, 47(2):672–684.

Matthew Thomas Miller, Maxim G Romanov, and Sarah Bowen Savant. 2018. Digitizing the textual heritage of the premodern islamicate world: Principles and plans. International Journal of Middle East Studies, 50(1):103–109.

Meikal Mumin. 2014. The arabic script in africa: understudied literacy. In The Arabic Script in Africa, pages 41–76. Brill.

Fallou Ngom. 2016. Muslims beyond the Arab world: The odyssey of ajami and the Muridiyya. Oxford University Press.

Fallou Ngom. 2017. West african manuscripts in arabic and african languages and digital preservation. In Oxford research encyclopedia of African history.

Fallou Ngom, Daivi Rodima-Taylor, and David Robinson. 2023. ajamī literacies of africa: The hausa, fula, mandinka, and wolof traditions. Islamic Africa, 14(2):119–143.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, et al. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Olalekan Joseph Oni and Franklin Oladiipo Asahiah. 2020. Computational modelling of an optical character recognition system for yorùbá printed text images. Scientific African, 9:e00415.

Maxim Romanov, Matthew Thomas Miller, Sarah Bowen Savant, and Masoumeh Seydi. 2019. Open islamicate texts initiative: A machine-readable corpus of texts produced in the premodern islamicate world (poster). In Digital Humanities 2019 Conference Papers (9-12 July 2019). Utrecht University, 2019.

Eddie Antonio Santos and Atticus Harrigan. 2020. Design and evaluation of a smartphone keyboard for plains cree syllabics. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 88–96.

Esther H Showalter. 2016. Mobile device keyboard customization for a newly constructed orthography of a rural west african language. In Proceedings of the Eighth International Conference on Information and Communication Technologies and Development, pages 1–4.

Daniel Van Strien, Kaspar Beelen, Mariona Coll Ardanuy, Kasra Hosseini, Barbara McGillivray, and Giovanni Colavizza. 2020. Assessing the impact of ocr quality on downstream nlp tasks.

Oreen Yousuf, Abdulmalik Aminu, Musa Salih Muhammad, Bashir Usman, Mustapha Kurfi Hashim, Joakim Nivre, Beáta Megyesi, and Christian Høgel. 2025. A handwritten text recognition dataset for ajami manuscripts in fulfulde and hausa. In International Conference on Document Analysis and Recognition, pages 620–637. Springer.

## 7. Références des ressources linguistiques

Yousuf, Oreen. 2026. Wolof Ajami Keyboard. Keyman keyboard to transcribe Wolof Ajami manuscripts. The keyboard is designed specifically to transcribe the Wolof Ajami manuscripts sourced from Boston University used in this paper: https://github.com/oyousuf/Ajami-Manuscript-Keyboards.

Yousuf, Oreen and Diagne, Elhadji Djibril and Nivre, Joakim and Megyesi, Beáta and Høgel, Christian. 2026. Wolof Ajami Handwritten Text Recognition Dataset. Handwritten and Printed Wolof Ajami manuscripts for HTR and OCR: https://doi.org/10.5281/zenodo.15691685.
