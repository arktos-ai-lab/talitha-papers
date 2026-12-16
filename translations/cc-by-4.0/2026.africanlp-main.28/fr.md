> Machine translation (fr) of "Eyaa-Tom 26, Yodi-Mantissa and Lom Bench: A Community Benchmark for TTS in Local Languages" by Bakoubolo Essowe Justin, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Eli Jean Doumeyan, Julie Pato, Notou Your Timibe, Emile KOGBEDJI Agossou, Guedela Bakouya, https://aclanthology.org/2026.africanlp-main.28/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Eyaa-Tom 26, Yodi - Mantissa et Lom Bench : un benchmark communautaire pour la TTS dans les langues locales

Bakoubolo Essowe Justin, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Eli Jean Doumeyan, Julie Pato, Notou Your Timibe, Emile KOGBEDJI Agossou, Guedela Bakouya

**Affiliations**  
Justin E. Bakoubolo1 Catherine N. N. Essuman1 Messan Agbobli1,2  
Ahoefa Kansiwer1,2 Eli Jean DOUMEYAN1 Julie PATO1  
Notou Your Timibe1,3 Agossou1,4 Guedela Bakouya1,2 and al.  
1Umbaji, Lomé, Togo  
2University of Lomé, Togo  
3University of Kara, Togo  
4UCAO  


## Résumé

Nous présentons une extension de nos travaux précédents sur le TALN multilingue pour les langues togolaises en introduisant de nouveaux ensembles de données, des modèles améliorés et un benchmark d'évaluation communautaire pour la synthèse vocale (TTS). Nous élargissons le corpus multilingue Eyaa-Tom avec des données vocales supplémentaires d'environ 26,9k enregistrements (30,9 heures) dans 10 langues locales, et incorporons 64,6k clips (46,6 heures) de contributions Mozilla Common Voice pour Adja, Nawdm, Mina et Tem pour renforcer la reconnaissance automatique de la parole (ASR) et la synthèse vocale. Nous détaillons comment les contributeurs de la communauté - y compris la collaboration avec un journaliste de la télévision nationale - ont aidé à collecter et valider les textes en Kabyè et en français, avec un modèle de compensation éthique en place. Nous effectuons le réglage fin de modèles de pointe : OpenAI Whisper et faster-whisper, et le modèle NLLB-200 de Meta pour la traduction automatique dans 11 langues (atteignant un score BLEU de 19,4 pour français→éwé et un score BLEU de 26,1 pour kabyè→français). Nous présentons également le Lom Bench, un benchmark basé sur la communauté où les locuteurs natifs évaluent la sortie TTS, indiquant des résultats préliminaires prometteurs dans Mina et la lingua franca française togolaise, bien que des données supplémentaires soient nécessaires. Nous fournissons une analyse comparative de nos résultats avec des systèmes multilingues récents, y compris Simba, Omnilingual ASR de Meta, et UBC Toucan. Notre travail met l'accent sur les voies pratiques et sur la manière dont l'approvisionnement en données FAIR et la participation communautaire peuvent stimuler le développement durable du TAL pour les langues sous-représentées.

## 1 Introduction

Le Togo abrite plus de quarante langues, y compris des langues nigéro-congolaises éminentes telles que l'Ewè, le Kabyè, le Tem (Kotokoli) et l'Adja, ainsi que le Moba, le Losso, le Mina et d'autres. Malgré leur importance culturelle, ces langues restent sous-représentées dans les ressources de TALN : il existe peu de corpus parallèles, d’ensembles de données vocales ou de modèles de traduction et de parole de haute qualité. Cette pénurie de données entrave le développement de technologies inclusives pour la diffusion des nouvelles, l’éducation et l’accessibilité. Notre travail précédent YodiV3, a franchi une première étape en publiant le jeu de données Eyaa-Tom et les systèmes ASR/MT de référence pour dix langues togolaises et a introduit la métrique Lom pour évaluer la préparation linguistique (Bakoubolo et al., 2024).

Les récentes avancées en TAL multilingue offrent une opportunité de combler l'écart. No Language Left Behind (NLLB) de Meta a entraîné des modèles de traduction couvrant 200 langues à l'aide d'un mélange d'experts épars (Team, 2022), et Massively Multilingual Speech (MMS) a mis à l'échelle des modèles de parole à plus de 1 000 langues à l'aide d'un pré-entraînement auto-supervisé (Pratap et al., 2023a). Omnilingual ASR étend davantage la couverture de la reconnaissance automatique de la parole à 1 600 langues en combinant des ressources publiques avec des données issues de la communauté et en évoluant vers 7 milliards de paramètres (Keren et al., 2025). Les modèles Toucan de l'Université de la Colombie-Britannique appliquent un réglage fin à de grands LM pré-entraînés pour prendre en charge 156 paires de langues africaines et présentent AfroLingua-MT (Elmadany et al., 2024), démontrant une traduction de haute qualité pour des langues telles que l'ewè et le kabyè. Ces développements montrent que les modèles à ressources élevées peuvent être adaptés aux langues peu dotées lorsqu'ils sont complétés par des données soigneusement sélectionnées, mais ils négligent souvent les dialectes locaux ou ne parviennent pas à capturer les accents régionaux et les noms propres.

Cet article présente Yodi-Mantissa, une mise à jour complète qui combine une collecte de données compensée pilotée par la communauté, un ajustement fin des modèles et une évaluation centrée sur l'humain. Nous élargissons Eyaa-Tom avec du nouveau texte parallèle et de la parole enregistrée, intégrons des données Common Voice et des corpus monolingues supplémentaires, et développons une plateforme communautaire pour engager les contributeurs de manière éthique. Nous effectuons un réglage fin des modèles NLLB, Whisper et de synthèse vocale de texte sur ces ressources, obtenant des améliorations notables. Pour évaluer la parole synthétique, nous utilisons le benchmark Lom où les locuteurs natifs évaluent la sortie TTS. Notre travail met l'accent sur la reproductibilité, l'éthique des données et l'analyse comparative avec les modèles récents (par exemple, Omnilingual ASR, SimbaBench et Toucan). Nous espérons démontrer une voie pratique pour que les langues mal desservies bénéficient des avancées mondiales tout en centrant les voix locales.

## 2 Travaux connexes

La recherche sur les langues africaines a pris de l'ampleur ces dernières années. Des initiatives communautaires comme Masakhane ont mobilisé des chercheurs pour créer des ensembles de données et des modèles pour de nombreuses langues africaines via des approches participatives. Par exemple, le projet Masakhane MT a produit des benchmarks de traduction pour plusieurs paires de langues africaines, et MasakhaNER par (Adelani et al., 2021) a fourni des données de reconnaissance d'entités nommées (NER) pour 10 langues. Ces efforts démontrent le pouvoir de la collaboration à la base, une philosophie que nous avons adoptée (Bakoubolo et al., 2024) en faisant participer des linguistes et des bénévoles locaux à la collecte et à la validation des données. Des enquêtes telles que NLP in Kenya comme (Amol et al., 2024), et pour les langues éthiopiennes comme (Tonja et al., 2023) soulignent que de nombreuses langues africaines font encore face à une grave pénurie de données et à des défis techniques (par exemple, des orthographes complexes, la tonalité). Notre travail est similaire dans l'esprit, en se concentrant sur les langues togolaises qui appartiennent principalement à la famille Niger-Congo (avec des systèmes tonaux) et ont encore moins de ressources existantes. À notre connaissance, avant (Bakoubolo et al., 2024), il n'existait aucun benchmark ou jeu de données complet en TAL dédié aux langues du Togo, ce qui fait de notre corpus élargi Eyaa-Tom une ressource inédite.

Collecte de données participative. Le projet Masakhane de Nekoto et al., en 2020, a montré que les efforts menés par la communauté peuvent produire des ensembles de données de traduction et des repères pour plus de trente langues africaines, prouvant la faisabilité de la recherche participative. Nous nous appuyons sur cette philosophie en recrutant des locuteurs natifs via notre Data Hub et en les rémunérant pour leurs contributions.

Modèles MT multilingues. Le projet NLLB de Meta a introduit un modèle de MT de 200 langues utilisant un mélange d'experts épars et une évaluation centrée sur l'humain (Team, 2022). Le Toucan de l'UBC étend ce travail en effectuant un réglage fin de grands LM pour créer un système multilingue couvrant 156 paires de langues africaines (Elmadany et al., 2024).

Toucan s'entraîne sur le benchmark AfroLingu-MT et obtient de fortes performances sur des paires de langues incluant le français-Éwé et le français-Kabiyè. Notre article effectue le réglage fin de NLLB sur onze langues togolaises et le français, fournissant de nouveaux résultats d'évaluation et de comparaison avec les systèmes existants.

Bancs d'essai et modèles de parole africains. Whisper de Radford et al. (2022) et MMS Pratap et al. (2023b) sont des systèmes ASR à grande échelle entraînés sur des données faiblement supervisées. Whisper prend en charge environ 100 langues et peut être affiné pour la parole accentuée et les noms propres, tandis que MMS étend la couverture à plus de 1 000 langues. L'ASR omnilingue de Meta étend la couverture à plus de 1 600 langues en mettant à l'échelle le pré-entraînement auto-supervisé à 7 milliards de paramètres et en intégrant des données provenant de la communauté (Keren et al., 2025). SimbaBench par Elmadany et al. (2025) fournit des modèles et des références de la parole de pointe à travers les langues africaines. De tels benchmarks sont essentiels pour cartographier les progrès ; dans notre contexte, nous compilons également le Lom Bench pour évaluer continuellement la qualité du TTS. Pour la TTS, le système de TTS à méta-apprentissage de Meta entraîne des voix pour plus de 7 000 langues (Lux et al., 2024). Nous tirons parti de Whisper et Faster-Whisper pour ASR et nous comparons avec MMS et Omnilingual ASR lorsque cela est possible.

Un autre effort notable est le travail ASR Bambara de RobotsMali (Diarra et al., 2025), où ils ont recueilli 612 heures de parole spontanée en Bambara et formé des modèles ultra-compacts pour cette langue orale. Leur étude "Hard Facts" offre des directives pratiques pour la collecte de données sur le terrain et a montré que l'ajustement fin plus la transcription en boucle humaine peuvent entraîner des réductions substantielles du WER. En outre, (Tapo et al., 2025) ont créé Bayelemabaga, un corpus parallèle français → bambara de 47k phrases, et ont démontré que l'augmentation des données existantes avec de nouvelles données organisées peut améliorer les performances de la MT de +4,5 BLEU sur Bambara. Nous nous inspirons de ces œuvres. Comme le bambara, de nombreuses langues togolaises sont d’abord orales et bénéficient d’une curation soigneuse; et comme Simba, nous visons une large évaluation multitâche (couvrant la traduction, l’ASR, la TTS, etc., pour chaque langue). Nos modèles ne sont pas encore aussi avancés que les meilleurs systèmes de Simba ou l'encodeur 7B d'Omnilingual, mais notre approche de réglage fin et notre évaluation de la communauté aident à réduire l'écart pour nos cas d'utilisation spécifiques.

## 3 Jeux de données

## 3.1 L'expansion Eyaa-Tom

Le corpus existant original contient environ 8 heures de données de parole et 30 000 phrases parallèles à travers dix langues togolaises et le français (Bakoubolo et al., 2024). L'ensemble de données de travail précédent a été partiellement publié sous une licence open source. (Bakoubolo et al., 2025) Pour ce travail, nous élargissons à la fois le texte et la parole. Travaillant avec un journaliste de la télévision nationale, nous développons les travaux antérieurs en collectant et en vérifiant des textes en kabyè-français dans des domaines tels que l'actualité et la communication publique, ajoutant plus de 3000 nouvelles paires de phrases. Nous avons également organisé des textes supplémentaires spécifiques au domaine pour Ewè, Nawdm, Mina et d’autres langues à partir de sources sur le climat, la santé et la finance. Au total, chaque langue dispose désormais d'au moins 5000 nouvelles phrases parallèles. Le Eyaa-Tom 26 contient maintenant:

1. +2000 phrases de traduction NMT pour Kabyè, Ewè, Nawdem, Lama

2. +5000 phrases de traduction NMT pour Tem, Mina

Pour la parole, nous avons organisé des campagnes d'enregistrement sur notre Yodi Data Hub. Les contributeurs ont enregistré des invites dans leur langue maternelle et en français. Dans les dix langues, nous avons rassemblé 26 909 enregistrements validés pour un total de 30,9 heures. La figure 1 montre la répartition des enregistrements par langue; Nawdm a le plus d'heures (8.6h), tandis que Ewè, Adja, Bassar, Mina, Kabyè, Lamba et Moba ont chacun contribué 2-5h.

p03-01.png

Figure 1 : Nombre d'enregistrements et nombre total d'heures par langue dans le corpus de parole Eyaa-Tom élargi. Les barres montrent le nombre d'enregistrements (axe y), avec des étiquettes d'heures au-dessus de chaque barre (par exemple, 8,6 h pour Nawdm). Le nombre total d'enregistrements pour toutes les langues est de 26 909 (30,9 h).

## 3.2 Mozilla Common Voice et texte monolingue

Pour augmenter nos données d'apprentissage acoustique, nous avons importé des enregistrements validés de Mozilla Common Voice pour quatre langues togolaises : Adja (Foundation, 2025a), Nawdm (Foundation, 2025c), Mina (Foundation, 2025d) et Kotokoli (Foundation, 2025b). Grâce à des campagnes communautaires organisées par notre équipe et Mozilla, ces langues ont collectivement contribué à 64 580 clips (46,6 h) (Ardila et al., 2020), avec une longueur moyenne de clip de 2,6 s. La figure 2 résume la répartition des heures et des clips par langue. Ces données de parole offrent une couverture acoustique propre et complètent les enregistrements plus variés du corpus existant.

p03-02.png

Figure 2 : Contributions de Common Voice pour les langues togolaises. Chaque barre montre le nombre total d'heures (étiquette supérieure) et le nombre de clips validés collectés. Adja, Nawdm, Mina et Kotokoli contribuent à hauteur de 46,6 h (64 580 clips) au total.

## 3.3 Plateforme Yodi Data Hub

Le Yodi Data Hub est notre plateforme web pour le crowdsourcing de la parole et du texte avec une compensation équitable. La figure 3 illustre l'interface. Les contributeurs se connectent, sélectionnent leur langue et lisent ou traduisent les invites. Chaque session d'enregistrement montre la progression et offre l'option d'ajouter des traductions en français lorsqu'elles manquent. Les clips soumis entrent dans une file d'attente de validation où d'autres volontaires vérifient la prononciation et la transcription. Un système de récompense attribue des points pour l'enregistrement et la validation, et les contributeurs peuvent demander des paiements lorsqu'un seuil est atteint. Un tableau de bord affiche les statistiques globales du corpus (p. ex., 60 650 clips recueillis, 415 contributeurs de six pays) et une carte de la répartition des contributeurs. La participation éthique est soulignée par une politique de données visible et un accord utilisateur.

p04-01.png

Figure 3: Captures d'écran de notre Data Hub. En haut: interface d'enregistrement montrant l'invite Kabyè, le bouton d'enregistrement et la barre de progression. Au milieu: menu contributeur pour suivre les contributions et demander des paiements. En bas: tableau de bord résumant les clips collectés, le nombre de contributeurs, les langues actives et la répartition géographique.

## 4 Méthodes

## 4.1 Reconnaissance automatique de la parole

Nous avons sélectionné Whisper (Radford et al., 2022) comme ASR de référence en raison de sa forte performance multilingue. Nous avons évalué le petit modèle standard sur le français accentué togolais, puis l’avons affiné sur une combinaison de 8 heures de français accentué, y compris les transcriptions reçues des journalistes et nous avons utilisé la même approche avec le jeu de données Mozilla mais avec MMS-1b pour la comparaison. Le réglage fin a utilisé Adam avec un taux d'apprentissage de 1e-5 pour 3 époques. Nous avons également déployé le modèle à l'aide de Faster-Whisper, un moteur d'inférence optimisé fonctionnant en temps quasi réel sur CPU. Le taux d'erreur de mot (WER), le taux d'erreur de caractère (CER) et un test de reconnaissance de nom propre ont été calculés.

## 4.2 Traduction automatique

Nous avons effectué un ajustement fin bidirectionnel avec le modèle NLLB-medium de 600M paramètres sur notre corpus parallèle de onze langues (dix langues locales plus le français). Chaque ensemble de données avait une paire de phrases initiale d'environ 5000, qui ont été augmentées par la translittération et la suppression des signes diacritiques pour créer environ 14 000 paires de phrases pour le réglage fin avec une répartition 80/20 entre entraînement et test, un taux d'apprentissage de 3e-5 exécuté sur 8 époques. L'évaluation a utilisé BLEU et METEOR sur les ensembles de tests retenus pour chaque direction de paire de langues. Nous comparons nos résultats avec ceux du NLLB de base et avec le modèle de traduction Toucan de l'UBC (Team, 2022; Elmadany et al., 2024) lorsque cela est possible.

## 4.3 Synthèse vocale de texte et Lom Bench

Pour TTS, nous avons expérimenté deux boîtes à outils: les voix pré-entraînées MMS de Meta et le Simba (Elmadany et al., 2024).

Lom Bench Nous avons créé Lom Bench, une plateforme d’évaluation communautaire intégrée à notre Data Hub 3.3. Nous enregistrons des scores d'opinion moyens (MOS) adaptés aux contextes à faibles ressources et recueillons des transcriptions pour l'intelligibilité des utilisateurs en fonction de certains critères: qualité, naturalité et prononciation. La plateforme prend actuellement en charge Mina et la lingua franca togolaise, le français. L'évaluation est toujours en cours dans le but de valider avec un maximum de locuteurs natifs, avec environ 10 experts et contributeurs communautaires qui ont évalué la qualité de la TTS jusqu'à présent.

## 5 Évaluation

## 5.1 Résultats de l'ASR

Le tableau 1 indique le WER et le CER sur les tests de français togolais et d'autres langues togolaises et l'exactitude sur une liste de noms propres. L'ajustement de Whisper réduit le WER de 50 % à 10 % en français. La reconnaissance des noms propres s'améliore de 18 % à 68 % après ajustement fin. Faster-Whisper donne une précision identique mais une inférence plus rapide.

## 5.2 Résultats MT

Le tableau 2 liste les scores BLEU/METEOR pour la traduction entre le français et chaque langue locale. Notre modèle affiné atteint 19.4 BLEU et 0.45 METEOR pour Français→Ewè et 24.8 BLEU / 0.53 METEOR pour Ewè→Français. Kabyè→Français atteint 26.1 BLEU. Les scores pour l'Adja, le Tem (Kotokoli), le Moba et d'autres langues sont plus bas (9-14 BLEU), reflétant leurs ensembles d'entraînement plus petits. Dans l'ensemble, le réglage fin donne une amélioration relative de 50 à 60 % par rapport au NLLB de base. Nous comparons nos résultats à ceux rapportés par Toucan lorsque cela est disponible (Elmadany et al., 2024) ; nos résultats pour l'Éwé et le Kabyè sont compétitifs bien que Toucan bénéficie de données d'entraînement plus importantes et d'une taille de modèle plus grande.

p05-01.png

Tableau 1 : Performance de l'ASR telle que rapportée dans les rapports fournis. Pour Umbaji/Eyaa-Tom (Whisper), les WER et CER sont rapportés. Pour Mina/Adja/Kotokoli/Losso (MMS), seul le WER est rapporté dans le rapport (CER non fourni). Plus la valeur est basse, meilleure est la performance.

## 6 Éthique et gouvernance des données

Nous avons respecté les principes éthiques tout au long de ce projet. Tous les contributeurs ont accepté une politique de données expliquant l'objectif de la recherche, les droits d'utilisation (CC-BY) et l'interdiction du contenu personnel sensible. Les enregistrements ont été validés par au moins un autre locuteur pour le contrôle de la qualité. Les contributeurs gagnent des points pour l'enregistrement, la validation et la traduction, échangeables contre des paiements modestes, assurant une compensation équitable. La plateforme de données fournit des statistiques transparentes et des indicateurs de progrès, encourageant la responsabilisation. Nous nous efforçons d'équilibrer le libre accès avec la propriété communautaire, assurée par le système de licence Nwulite Obodo (NOODL).

## 7 Conclusion

Yodi-Mantissa fait progresser les ressources et les modèles de TAL pour les langues togolaises en combinant la collecte de données pilotée par la communauté, l'ajustement des modèles et l'évaluation participative. Nous avons élargi le corpus multilingue existant, intégré Common Voice et des textes monolingues, et mis en place une plateforme de contribution éthique et conforme aux principes FAIR. Nos modèles NLLB et Whisper affinés offrent des performances de traduction et d'ASR améliorées, et nos voix TTS pilotes démontrent la faisabilité de la synthèse Mina. L'introduction de Lom Bench offre une nouvelle façon d'évaluer la parole synthétique avec des locuteurs natifs. Nous comparons Yodi-Mantissa aux systèmes multilingues de pointe et mettons en évidence les complémentarités.

## 8 Limitations et travaux futurs

La composante TTS de ce travail en est encore à ses étapes préliminaires, et par conséquent nous ne fournissons aucun détail sur l'aspect de l'évaluation comme cela a été fait avec les autres méthodes. Un travail détaillé sur l'évaluation de l'approche TTS, y compris le MOS, sera disponible dans des publications ultérieures.

Les travaux futurs étendront la couverture à l'approche TTS, à davantage de langues, renforceront les métriques existantes avec la nouvelle version du jeu de données, fourniront des métriques pour d'autres jeux de données existants, effectueront un benchmark des modèles pour les langues africaines et continueront d'affiner Lom Bench. Nous espérons que nos ensembles de données, modèles et benchmark ouverts faciliteront le développement inclusif de l'IA pour les langues à faibles ressources et inspireront des projets similaires centrés sur la communauté dans le monde entier.

p06-01.png

Tableau 2 : Scores BLEU & METEOR pour les paires de langues français-langue locale. L'ajustement fin de NLLB sur les données Yodi V3.1 donne des améliorations significatives par rapport au modèle de base. L'éwé et le kabyè obtiennent les scores les plus élevés, tandis que les langues avec moins de données d'entraînement (par exemple, le mina et le konkomba) restent difficiles.

p06-02.png

Tableau 3 : Comparaison détaillée des systèmes multilingues couvrant les langues togolaises (Ewe et Kabyè). Les indicateurs incluent WER (taux d'erreur de mots), CER (taux d'erreur de caractères) et BLEU (qualité de la TA). Simba, NLLB et Toucan fournissent les scores BLEU publiés pour l'Ewe et le Kabyè ; MMS rapporte les WER/CER pour la parole ; YodiV3.1 prend en charge à la fois le texte et la parole, mais reste propriétaire.

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. In Transactions of the Association for Computational Linguistics, volume 9, pages 167-184. MIT Press.

Cynthia Jayne Amol, Everlyn Asiko Chimoto, Rose Delilah Gesicho, Antony M. Gitau, Naome A. Etori, Caringtone Kinyanjui, Steven Ndung'u, Lawrence Moruye, Samson Otieno Ooko, Kavengi Kitonga, Brian Muhia, Catherine Gitau, Antony Ndolo, Lilian D. A. Wanzare, Albert Njoroge Kahira, and Ronald Tombe. 2024. State of nlp in kenya: A survey. Preprint, arXiv:2410.09948.

Rosana Ardila, Megan Branson, Kelly Huang, Will Wang, and 1 others. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the 12th Language Resources and Evaluation Conference. Describes the Mozilla Common Voice corpus, a crowdsourced dataset of read speech across many languages.

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, Agossou, Guedela Bakouya, Bruno Koukoudjoe, and Samuel Kossi Mawouena Afola. 2025. Eyaa-tom: A multidomain parallel corpus for togolese languages. https://huggingface.co/datasets/Umbaji/Eyaa-Tom.GitHub/Hugging Face repository.

Justin E. Bakoubolo, Catherine Nana Nyaah Essuman, Messan Agbobli, Ahoefa Kansiwer, Kpona Sekpane Kpatika, Notou Your Timibe, and 1 others. 2024. YodiV3: NLP for togolese languages with Eyaa-Tom dataset and the Lom metric. In Proceedings of the 2024 International Conference on Computational Linguistics. Introduces the Eyaa-Tom dataset for multiple Togolese languages, baseline ASR/MT models, and the Lom metric for assessing language readiness.

Sebastien Diarra, Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Christopher M Homan, Mamadou K Keita, and Michael Leventhal. 2025. Gaife: Using genai to improve literacy in low-resourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 442-456. Association for Computational Linguistics.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024. Toucan: Many-to-many translation for 150 african language pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189-13206. Introduces Cheetah pretraining and fine-tunes it to create Toucan, a multilingual translation model covering 156 African language pairs including Ewè and Kabyè; describes the AfroLingu-MT benchmark.

AbdelRahim Elmadany, Ife Adebara, Stéphane Clemens, Geoffrey Bate, Michael Auli, and Muhammad Abdul-Mageed. 2025. Voice of a continent: Simba - mapping africa's speech technology frontier. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing. Presents SimbaBench and the Simba family of speech models for African languages, setting state-of-the-art results across ASR and TTS tasks.

Mozilla Foundation. 2025a. Common voice scripted speech 24.0 - adja (ajg). https://datacollective.mozillafoundation.org/datasets/cmj8u3orn000hnxxbz6440x52. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025b. Common voice scripted speech 24.0 - kotokoli (kdh). https://datacollective.mozillafoundation.org/datasets/cmj8u3paz00d9nxxb5gc0lfgm. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025c. Common voice scripted speech 24.0 - losso (nmz). https://datacollective.mozillafoundation.org/datasets/cmj8u3pk800jlnxxbz1hvhe7u. Mozilla Data Collective, CC0 license.

Mozilla Foundation. 2025d. Common voice scripted speech 24.0 - mina (gej). https://datacollective.mozillafoundation.org/datasets/cmj8u3p4p0091nxxb1nbd3uzd. Mozilla Data Collective, CC0 license.

Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, Kevin Chan, and 1 others. 2025. Omnilingual ASR: Open-source multilingual speech recognition for 1600+ languages. arXiv preprint arXiv:2511.09690. Introduces Omnilingual ASR, a 7B-parameter encoder-decoder ASR system that covers over 1,600 languages by combining public and community-sourced data, enabling communities to add new languages with limited data.

Hannes Lux, Daniel Eonghin, John Peters, Marcella Cornia, Antje Kruger, Sebastian Müller, and 1 others. 2024. Meta learning text-to-speech synthesis in over 7000 languages. In Proceedings of the 35th International Conference on Neural Information Processing Systems. Presents a meta-learning approach to train TTS models across 7,000+ languages, enabling zero-shot synthesis and releasing code and data.

Wilhelmina Nekoto, Vukosi Marivate, Carel Van Niekerk, Oluwafemi Fagbohungbe, Kabelo Mohale, René Niyongabo, Malte Onyango, and 1 others. 2020. Participatory research for low-resource machine translation: A case study of african languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics. Highlights the Masakhane initiative and demonstrates the feasibility of participatory MT research for African languages.

Vineel Pratap, Jacob Kahn, Qiantong Xu, Pasquale Tomasello, Tatiana Likhomanenko, Awni Hannun, Wei-Ning Hsu, Michael Auli, Vitaly Liptchinsky, and Gabriel Synnaeve. 2023a. Massively multilingual speech. Preprint, arXiv:2305.13516.

Vineel Pratap, Kaushik Ram Sadagopan, Jean Maillard, Peter Liu, Michael Auli, and 1 others. 2023b. Scaling speech technology to 1,000+ languages. In Proceedings of Interspeech 2023. Presents the Massively Multilingual Speech project, building ASR and TTS models for over 1,000 languages using self-supervised pretraining and Bible readings.

Alec Radford, Jong Wook Kim, Christopher Hallacy, Rachel McDowell, Aditya Ramesh, Gabriel Lawson, Jeff Clark, Chris Krueger, Alejandro Jay, Girish Prabhu, and 1 others. 2022. Robust speech recognition via large-scale weak supervision. OpenAI Technical Report. Introduces Whisper, a multilingual ASR model trained on 680,000 hours of weakly supervised data.

Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Sebastien Diarra, Christopher M Homan, Mamadou K Keita, and Michael Leventhal. 2025. Gaife: Using genai to improve literacy in low-resourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 442-456. Association for Computational Linguistics.

NLLB Team. 2022. No Language Left Behind: Scaling human-centered machine translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics. Introduces a 200-language translation model using sparsely gated mixture-of-experts and evaluates it on the FLORES benchmark.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Moges Ahmed Mehamed, Olga Kolesnikova, and Seid Muhie Yimam. 2023. Natural language processing in ethiopian languages: Current state, challenges, and opportunities. Preprint, arXiv:2303.14406.
