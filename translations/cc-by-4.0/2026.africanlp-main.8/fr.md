> Machine translation (fr) of "ÒWE-Voice: An Evaluation of Monolingual and Multilingual ASR Model Using Yoruba Proverb Speech Dataset" by Daud Abolade, https://aclanthology.org/2026.africanlp-main.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÒWE-Voice: Une évaluation du modèle ASR monolingue et multilingue utilisant le jeu de données de discours de proverbe yoruba

Daud Abolade

**Affiliations**  
Daud Abolade  
Masakhane  
NITHUB, University of Lagos  
NKANDA  


## Résumé

Compte tenu de l'avancement de diverses technologies d'intelligence artificielle (IA) au 21e siècle, la reconnaissance automatique de la parole (ASR) joue un rôle essentiel dans l'interaction humaine et machine et sert d'interface pour un large éventail d'applications. Le développement de ces technologies performantes, robustes et utiles continue d'attirer davantage l'attention sur les langues à ressources élevées en raison de la haute disponibilité des données linguistiques, de la domination de la rentabilité du marché et de l'accès aux initiatives de financement et de recherche par rapport aux langues marginalisées à faibles ressources. Malgré les efforts déployés pour développer des systèmes ASR pour les langues africaines, il reste de nombreux défis à relever en raison des ensembles de données limitées sur la parole, de la complexité tonale et de la variation dialectale. Dans cette étude, nous avons organisé un ensemble de données de discours spécifique à un domaine pour l'une des littératures orales yoruba, les proverbes, qui sont fortement culturellement inclinés. Nous avons utilisé l'application d'enregistrement yoruba qui a été développée pour le projet Iroyin-speech pour enregistrer 6 heures de phrases de proverbes yoruba. Le modèle NCAIR1/Yoruba-ASR qui a été affiné sur Open AI Whisper Small and Massively Multilingual Speech, un modèle de parole multilingue mettant en vedette des langues à faibles ressources, y compris la langue yoruba, a été évalué avec les proverbes yoruba enregistrés. L'évaluation a été effectuée en fonction du taux d'erreur de mot (WER) et du taux d'erreur de ton (TER). Notre résultat montre que les systèmes ASR actuels prenant en charge le yoruba ne capturent pas les nuances culturelles. Ces résultats mettent en évidence un besoin urgent de créer des ensembles de données vocales plus robustes qui sont culturellement intégrés pour les langues à faibles ressources et, dans ce cas particulier, la langue yoruba afin de construire des outils technologiques qui préservent la culture, la langue et l’identité africaines.

## 1 Introduction

Avant l'adoption généralisée de la littératie en Afrique, les systèmes de connaissances étaient transmis principalement par les traditions orales. Parmi ces traditions, les proverbes constituent l'une des formes les plus significatives de connaissance culturelle. Les proverbes, aux côtés des contes populaires, de la poésie de louange et du corpus oral de l'Ifa, vont au-delà des simples expressions créatives. Il sert d’outil cognitif pour l’enseignement, la résolution de problèmes, le raisonnement et la préservation de la langue et de l’identité culturelle. L'oralité est le patrimoine africain, à travers les observations sociétales naissent les proverbes. Dans la culture yoruba, les proverbes occupent une place particulière car ils véhiculent des valeurs, des idées, des logiques, des expressions et des expériences avec le langage figuratif, ce qui rend difficile pour les locuteurs non natifs et les locuteurs natifs qui ne sont pas bien ancrés dans la langue de décoder sa signification (Olusanya et al., 2025). Leur signification dépend souvent du raisonnement logique, ce qui la rend difficile pour les humains et les machines.

Avec l'expansion rapide des technologies de la parole à travers le monde, l'absence de systèmes de reconnaissance automatique de la parole (ASR) précis et culturellement adaptés pour les langues africaines constitue un obstacle majeur à la préservation numérique des connaissances indigènes, contribuant ainsi au fossé numérique. L’une des solutions majeures est de créer des ensembles de données culturellement inclinés et de les intégrer dans des modèles pour plus d’inclusivité. Bien qu'il y ait eu une série de développements dans la construction de systèmes de synthèse vocale et de reconnaissance vocale à usage général, ce qui a donné naissance à des produits numériques tels que Siri, Alexa, Gemini de Google et Microsoft Cortana pour les langues à ressources élevées, les langues africaines ont encore du mal à atteindre ce niveau en raison de la quantité limitée de corpus de parole de qualité. Il convient de mentionner que de nombreuses traditions orales africaines sont menacées en raison de l'urbanisation rapide, du changement linguistique et de la diminution de la transmission des connaissances indigènes entre les générations. Les progrès récents dans les modèles de parole multilingues tels que Whisper, MMS et SeamlessM4T montrent des possibilités prometteuses pour de nombreuses langues à faibles ressources (Radford et al., 2022; Pratap et al., 2023; Communication et al., 2023). Cependant, leur performance sur des ensembles de données culturellement nuancés reste inexplorée et la littérature orale africaine reste difficile pour les systèmes ASR, car elle s’écarte souvent des modèles de conversation quotidiens, contient des éléments lexicaux inhabituels et repose fortement sur la précision tonale pour préserver la signification sémantique. Des efforts ont été déployés pour la constitution de jeux de données vocales afin d'entraîner, évaluer et affiner les modèles de synthèse vocale et de reconnaissance vocale pour les langues peu dotées en ressources (Junczyk, 2024 ; Emezue et al., 2025 ; Oliveira et al., 2023), pourtant, ces jeux de données négligent souvent le contenu de la littérature orale africaine, qui est le fondement de la riche culture de l'Afrique.

Pour répondre à ce défi, cette étude présente Òwe-voice, un ensemble de données de discours de proverbes Yoruba de 6 heures ainsi qu'une expérimentation de deux modèles ASR de pointe, évalués sur un ensemble de données de discours culturellement incliné de 1 250 proverbes Yoruba enregistrés. Nous évaluons NCAIR1/Yoruba-ASR qui est un modèle spécifique à Yoruba et MMS-1b-all en utilisant WER et TER.

## 2 Langue yoruba

La langue yoruba est parlée dans 10 États du sud-ouest du Nigéria et dans certaines communautés des républiques du Bénin et du Togo, avec plus de 40 millions de locuteurs natifs. Langue appartenant à la famille des langues nigéro-congolaises, elle compte environ 20 dialectes et est l'une des langues nationales du Nigeria, également parlée dans d'autres pays comme le Ghana, la Côte d'Ivoire, la Sierra Leone, Cuba et le Brésil (Owolabi, 2006), ce qui en fait l'une des langues africaines les plus importantes et les plus largement parlées au monde. La langue possède 25 lettres de l'alphabet latin, y compris des lettres supplémentaires contenant des sous-points, telles que (e., gb, ṣ, et o.). Le yoruba est une langue tonale, ce qui signifie qu'elle possède trois niveaux de tons distinctifs - haut, moyen et bas - qui sont décisifs dans la distinction des mots. Les tons Haut et Bas sont marqués avec des diacritiques aigus (´) et graves (') respectivement, tandis que le ton Moyen n'est généralement pas marqué dans l'orthographe standard. La prononciation exacte dépend grandement des marques tonales et des sous-points. Le yoruba est une langue culturellement riche qui a sa propre façon particulière de préserver et de transmettre le savoir oral avant la colonisation.

## 3 Travaux connexes

Plusieurs recherches ont mis en évidence le besoin d'une grande quantité de données textuelles et vocales pour construire des modèles ASR. Les travaux antérieurs se sont concentrés sur la création d'un ensemble de données de parole à usage général dans les trois principales langues nigérianes (Igbo, Hausa et Yoruba). (Ogunremi et al., 2024) Création d’environ 42 heures de données vocales enregistrées par 80 volontaires, et de 6 heures d’enregistrements validés des domaines de l’actualité et de l’écriture créative. (Meyer et coll., 2022) Un ensemble de données de domaine religieux de 86 heures de discours ouvert pour dix langues parlées en Afrique subsaharienne où ils ont entraîné le modèle de synthèse vocale de bout en bout VITS. (van Niekerk et al., 2015) ce jeu de données a été présenté comme étant organisé pour la recherche en reconnaissance automatique de la parole, avec environ 33 locuteurs divers, à la fois de genre masculin et féminin. Le plus grand corpus de discours actuel pour le Hausa, l’Igbo et le Yoruba est (Emezue et al., 2025), où un processus de création d’ensembles de données connu sous le nom de data farming a été mis en œuvre pour organiser 1839 heures d’enregistrement de discours sur plusieurs domaines. (Ahia et al., 2024) ont introduit un corpus de textes et de discours parallèles du yoruba standard et de ses dialectes pour effectuer une tâche de traduction automatique, de reconnaissance automatique de la parole et de traduction de la parole en texte.

Bien que toutes ces études aient grandement exploré la curation des ensembles de données vocales avec différentes modalités, des quantités substantielles de données vocales pour entraîner des modèles ASR pour les langues nigérianes et d'autres langues africaines à faibles ressources sont encore limitées.

## 4 Ensemble de données ÒWE-Voice

## 4.1 Préparation des données textuelles

Le texte du proverbe utilisé dans le développement de Òwe-Voice, Yoruba Proverb Speech Dataset a été obtenu à partir de deux sources différentes. Notre source textuelle principale était Òwe-Yor, un ensemble de données de classification de textes yoruba contenant des phrases proverbiales et non proverbiales (Olusanya et al., 2025). Nous avons filtré l'ensemble de données pour n'isoler que les textes contenant des proverbes. Pour étendre la couverture de l’ensemble de données au-delà des collections basées sur le corpus, nous avons mené un travail de terrain communautaire à Lagos et dans l’État d’Ogun. Nous avons impliqué à la fois les aînés et les jeunes locuteurs natifs qui font preuve d'une forte connaissance culturelle et d'une compétence en tradition orale. Grâce à la courte session d'entretien qui a été menée, nous avons recueilli 70 proverbes supplémentaires. Le travail sur le terrain a été adopté pour capturer les proverbes qui n'apparaissent pas dans les ensembles de données proverbiales existants. Un nettoyage manuel et une vérification orthographique, suivant l'orthographe standard du yoruba avec les marques de ton précises, ont été effectués sur les données collectées.

## 4.2 Enregistrement des données vocales

Pour créer des jeux de données audio de haute qualité de ÒWE-Voice, nous avons suivi le processus utilisé pour la création de Iroyin-Speech. Des locuteurs natifs de Yoruba qui sont des étudiants en linguistique à l'Université de Lagos se sont portés volontaires et ils ont été testés pour confirmer et vérifier leur compétence en lecture de la langue Yoruba. Un total de 12 talents vocaux ont été engagés, représentant à la fois des locuteurs masculins et féminins pour assurer une diversité acoustique. L'enregistrement a été réalisé dans un environnement contrôlé à l'aide d'un microphone Audio-Technical AT2020USB-X et d'un studio calme pour minimiser le bruit de fond. L'application Yorùbá Voice SpeechRecorder développée pour Iroyin speech (Orife et al., 2022) traite un fichier texte, contenant généralement 250 phrases, en affichant séquentiellement chaque ligne pour l'entrée vocale. La fonctionnalité comprend: l'enregistrement, la lecture, la gestion de fichiers et la suppression, dans le cas d'enregistrements multiprises. Pour standardiser le protocole d'enregistrement, nous avons adopté certaines modalités qui sont :

p03-01.png

Tableau 1 : Jeu de données constitué via le corpus Òwe et la collecte de terrain.

p03-02.png

Figure 1 : Une illustration montrant la configuration de l'environnement et la manière dont Òwe-Voice a été créé.

1) Chaque orateur a reçu un lot de 250 proverbes.

2) Les phrases étaient affichées avec le ton correct et son orthographe standard.

3) Tout le son a été enregistré à 48 kHz, format WAV 16 bits.

4) L'artiste vocal a été guidé par un prompteur qui était à la fois linguiste et technicien compétent dans l'utilisation de l'enregistreur vocal Yorùbá Voice SpeechRecorder.

L’ensemble de données final contient 6 heures d’échantillons audio de proverbes yoruba, chacun jumelé à sa transcription.

## 5 Expérience et résultat

Dans cette étude, nous avons effectué une évaluation zero-shot des modèles ASR existants suivants sur le jeu de données Òwe-Voice. Nous avons échantillonné 25% des énoncés de tous les orateurs pour l'évaluation, en nous assurant que chaque intervenant était représenté dans la division d'évaluation. Les 75 % restants des données ont été réservés pour d'éventuelles expériences de réglage fin.

p04-01.png

Tableau 2 : Résultat des modèles évalués sur 25% du jeu de données Òwe-Voice

NCAIR1/Yoruba-ASR-v1.0 (Awarri Technologies & Centre national pour l'intelligence artificielle et la robotique (NCAIR), 2025) : Il s'agit d'un modèle de reconnaissance automatique de la parole (ASR) monolingue affiné sur l'architecture Whisper Small, spécifiquement pour la langue Yoruba, qui devrait capturer les motifs linguistiques et les conventions orthographiques.

MMS (Pratap et al., 2023) : Il s'agit du modèle open source de Meta basé sur l'architecture wav2vec2 (Baevski et al., 2020) à 1 milliard de paramètres, prenant en charge 1162 langues, dont le yoruba.

La comparaison de NCAIR1/Yoruba-ASR avec MMS-1b-all nous permet d'étudier l'état actuel de la sortie de ce modèle sur l'ensemble de données de discours des proverbes yorubas dans le cadre de la connaissance orale autochtone du peuple yoruba.

## 5.1 Taux d'erreur de mot

Le taux d'erreur de mot (WER) a été utilisé comme mesure principale pour quantifier l'exactitude de la transcription au niveau lexical. Le modèle NCAIR1/YorubaASR a atteint un WER de 72,45 %, ce qui indique qu'il fonctionne mieux que le modèle de parole multilingue. Bien que le taux d'erreur élevé montré dans ce résultat indique que le modèle a encore du mal avec les expressions proverbiales même si le modèle a été affiné spécifiquement sur la langue yoruba. D'autre part, le MMS a produit un WER beaucoup plus élevé de 95,42%. Ce résultat confirme que les modèles de parole multilingues, malgré leur large couverture d'entraînement, manquent de représentation suffisante de l'orthographe Yoruba. Le modèle a mal reconnu des éléments lexicaux communs en yoruba et a produit des erreurs de suppression et de substitution élevées. Globalement, l'analyse du WER montre que les deux modèles ont du mal à transcrire significativement la parole de proverbes Yoruba, le modèle spécifique au Yoruba offrant seulement des améliorations partielles tandis que le modèle multilingue échoue largement à généraliser. Ces résultats mettent en évidence la difficulté de l’ASR pour les langues tonales à faibles ressources.

p04-02.png

Figure 2 : Visualisation des scores WER et TER

## 5.2 Taux d'erreur tonale

Au-delà de l'investigation lexicale, nous avons évalué l'exactitude tonale en utilisant le TER, une métrique qui compare les séquences de tons prédites aux séquences de tons de référence extraites de la transcription prédite du modèle et de la transcription de référence élaborée en même temps que le jeu de données de parole. TER donne un aperçu de la capacité du modèle à préserver les distinctions prosodiques yoruba, ce qui est un phénomène crucial car les différences tonales signalent souvent des significations différentes dans les expressions proverbiales. Le modèle NCAIR1/Yoruba-ASR a révélé un score TER inférieur à celui du MMS, ce qui montre que le modèle capte mieux les motifs de tonalité du yoruba que le modèle MMS. Cependant, son exactitude tonale globale est restée difficile. De nombreuses erreurs de ton sont survenues même lorsque la transcription segmentale était correcte, indiquant que le modèle peut prédire le bon mot mais échouer à assigner le ton correct. Le modèle MMS affichait un TER significativement plus élevé, démontrant une très mauvaise généralisation tonale. Ceci est attendu parce que l'entraînement multilingue ne met généralement pas l'accent sur l'information tonale, et MMS ne modélise pas explicitement les tons Yoruba. En conclusion, les résultats du TER révèlent que les erreurs tonales restent un goulot d'étranglement majeur pour le langage Yoruba dans les performances du modèle ASR.

## 6 Au-delà des expériences

Jeu de données de proverbes Yoruba créé lors d'un Speech Hackathon où nous avons développé une application web de synthèse vocale de texte de proverbes Yoruba visant à évaluer les performances du modèle Spitch TTS, un modèle commercial de technologies de la parole construit par une entreprise de technologies du langage au Nigeria. L'application web a été conçue pour produire des proverbes yorubas parlés directement à partir du texte et pour fournir une interface permettant aux utilisateurs d'interagir avec le modèle.

p05-01.png

Figure 3

p05-02.png

Figure 4: Page d’accueil de l’application web de synthèse vocale des proverbes yoruba

La motivation principale derrière ce hackathon était double. Premièrement, il offrait une opportunité pratique d'évaluer dans quelle mesure un modèle TTS de grade industriel peut gérer les complexités prosodiques de la langue yoruba, en particulier les expressions proverbiales, puisque nous avons des startups technologiques linguistiques qui émergent au Nigeria. Deuxièmement, il s'alignait sur notre mission de préserver le savoir oral yoruba par la technologie.

## 7 Conclusion et travaux futurs

Ce travail a présenté Òwe-Voice, un jeu de données de parole proverbiale yoruba, et ce jeu de données a été utilisé pour évaluer les performances des modèles ASR monolingues et multilingues sur du matériel linguistique culturellement riche et peu doté. Les proverbes yorubas sont structurellement complexes, ce qui les rend difficiles pour les modèles ASR entraînés sur le discours général. En raison du manque de ressources suffisantes et d'accès aux GPU, nous n'avons pas pu ajuster finement les modèles. Notre évaluation a démontré que le modèle monolingue NCAIR1/Yoruba-ASR surpassait le modèle MMS, avec un taux d'erreur de mot (WER) et un taux d'erreur de ton (TER) plus faible. En nous appuyant sur ce travail, nous prévoyons d'étendre le jeu de données de proverbes à d'autres langues africaines et également de constituer des jeux de données de parole comprenant de nombreuses heures d'enregistrements pour entraîner les systèmes ASR contemporains existants, y compris les systèmes de parole basés sur de grands modèles de langue tels que les modèles multimodaux de type GPT-4o/GPT-5, Qwen3-ASR, les variantes de Whisper et les API ASR commerciales. Nous visons également à construire d'autres jeux de données qui ciblent les connaissances orales africaines telles que la poésie de louange, les folklores et restructurer l'application web de proverbes Yoruba. Òwe-Voice peut également être exploré dans un large éventail de tâches telles que la traduction de la parole.

## Limites

Il existe plusieurs limitations dans cette étude. Tout d'abord, en raison des contraintes de ressources informatiques, nous n'avons pas été en mesure d'affiner les modèles évalués avant l'évaluation. Deuxièmement, la portée de l'ensemble de données était limitée en raison des difficultés rencontrées dans la collecte de l'ensemble de données. Bien que l'accent ait été mis sur la recherche de proverbes Yoruba culturellement ancrés, le temps, la logistique et les contraintes budgétaires ont rendu impossible la collecte d'une grande quantité de données de parole. Ces contraintes ont également empêché l'expansion de l'ensemble de données à d'autres langues africaines qui ont une littérature orale riche.

Ainsi, même si l’ensemble de données Òwe-Voice est une ressource importante qui permet d’évaluer de manière critique les modèles ASR sur les nuances culturelles yorubas, le corpus doit encore documenter de manière adéquate le système de connaissances orales africaines dans son ensemble.

## Notes

1 https://github.com/Holuwasege/ OWE-Voice-Evaluation

2 https://orature.vercel.app/

## Références

Orevaoghene Ahia, Anuoluwapo Aremu, Diana Abagyan, Hila Gonen, David Ifeoluwa Adelani, Daud Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: Nlp resources and models for yorùbá regional dialects. Preprint, arXiv:2406.19564.

Awarri Technologies & National Centre for Artificial Intelligence and Robotics (NCAIR). 2025. Yoruba-asr v1.0: Automatic speech recognition for yoruba language. Hugging Face Model Hub. Accessed: 2025-12-09.

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Seamless Communication, Loïc Barrault, YuAn Chung, Mariano Coria Meglioli, David Dale, Ning Dong, Mark Duppenthaler, PaulAmbroise Duquenne, Brian Ellis, Hady Elsahar, Justin Haaheim, John Hoffman, MinJae Hwang, Hirofumi Inaguma, Christopher Klaiber, Ilia Kulikov, Pengwei Li, Daniel Licht, Jean Maillard, and 46 others. 2023. Seamless: Multilingual expressive and streaming speech translation. Preprint, arXiv:2312.05187.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. Preprint, arXiv:2505.20564.

Michał Junczyk. 2024. Framework for curating speech datasets and evaluating asr systems: A case study for polish. Preprint, arXiv:2408.00005.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack Julian Weber, Salomon Kabongo, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, Chris Emezue, Jonathan Mukiibi, Salomey Osei, Apelete Agbolo, Victor Akinode, Bernard Opoku, Samuel Olanrewaju, Jesujoba Alabi, and Shamsuddeen Muhammad. 2022. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. Preprint, arXiv:2207.03546.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. Ìròyìnspeech: A multi-purpose yorùbá speech corpus. Preprint, arXiv:2307.16071.

Frederico S. Oliveira, Edresson Casanova, Arnaldo Cândido Júnior, Anderson S. Soares, and Arlindo R. Galvão Filho. 2023. Cmltts a multilingual dataset for speech synthesis in low-resource languages. Preprint, arXiv:2306.10097.

Joy Olusanya, NLP Masakhane, and Daud Abolade. 2025. Owe-yor: Leveraging transformer based models for yoruba proverb classification. In Proceedings of the Conference.

Iroro Orife, Aremu Anuoluwapo, Kọ́lá Túbọ̀sún, , David Ifeoluwa Adelani, and Tolúlọpẹ́ Ógúnrẹ̀mí. 2022. Yorùbá voice speech recorder.

K. Owolabi. 2006. Yoruba. In Keith Brown, editor, Encyclopedia of Language&Linguistics (Second Edition), second edition edition, pages 735-738. Elsevier, Oxford.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, WeiNing Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. Preprint, arXiv:2212.04356.

Daniel van Niekerk, Etienne Barnard, Oluwapelumi Giwa, and Azeez Sosimi. 2015. Lagos-NWU yoruba speech corpus. SADiLaR Language Resource Repository, License: Creative Commons Attribution 2.5 South Africa License: http://creativecommons.org/licenses/by/2.5/za/legalcode.
