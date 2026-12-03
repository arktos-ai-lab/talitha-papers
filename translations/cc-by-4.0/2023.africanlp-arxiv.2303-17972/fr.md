> Machine translation (fr) of "ε KÚ <MASK>: Integrating Yorùbá cultural greetings into machine translation" by Idris Akinade, Jesujoba Alabi, David Adelani, Clement Odoje, Dietrich Klakow, https://arxiv.org/abs/2303.17972, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ε kú <mask> : Intégration des salutations culturelles yorùbá dans la traduction automatique

Idris Akinade, Jesujoba Alabi, David Adelani, Clement Odoje, Dietrich Klakow

**Affiliations**  
Idris Akinade1 ∗, Jesujoba O. Alabi2 ∗, David Ifeoluwa Adelani3,  
Clement Odoje1, and Dietrich Klakow2  
1Department of Linguistics and African Languages, University of Ibadan, Nigeria  
2Spoken Language Systems, Saarland University, Saarland Informatics Campus, Germany  
3University College London, United Kingdom  
  
, 

## Résumé

Cet article examine les performances des systèmes de traduction automatique neuronale (NMT) massivement multilingues dans la traduction des salutations yorùbá (ε kú <mask>), qui constituent une grande partie de la langue et de la culture yorùbá, en anglais. Pour évaluer ces modèles, nous présentons IkiniYorùbá, un jeu de données de traduction Yorùbá-anglais contenant certaines salutations Yorùbá, ainsi que des cas d'utilisation échantillonnés. Nous avons analysé les performances de différents systèmes NMT multilingues, y compris Google Translate et NLLB, et montré que ces modèles ont du mal à traduire avec précision les salutations en Yorùbá en anglais. De plus, nous avons entraîné un modèle yorùbá-anglais en ajustant finement un modèle NMT existant sur la partition d'entraînement d'IkiniYorùbá, ce qui a permis d'obtenir de meilleures performances par rapport aux modèles NMT multilingues pré-entraînés, bien qu'ils aient été entraînés sur un grand volume de données.

## 1 Introduction

Ces dernières années, les modèles de traduction automatique neuronale multilingue (NMT) ont montré une amélioration remarquable dans la traduction des langues à ressources élevées et faibles et sont devenus largement utilisés dans diverses applications (Kudugunta et al., 2019; Aharoni et al., 2019; NLLB Team et al., 2022; Bapna et al., 2022). Malgré ces progrès, les modèles NMT ont encore des difficultés à traduire avec précision les expressions idiomatiques (Fadaee et al., 2018; Baziotis et al., 2022), les concepts culturels tels que les proverbes (Al-khresheh et AlMaaytah, 2018; Adelani et al., 2021), et les salutations courantes, en particulier dans les langues africaines comme le yorùbá – une langue d'Afrique de l'Ouest, qui possède un riche patrimoine culturel.

p01-01.png

Tableau 1: Résultats de traduction de 3 modèles différents de NMT.

Le tableau 1 illustre une phrase en Yorùbá contenant des phrases de salutation fréquemment utilisées par le peuple Yorùbá, et les traductions correspondantes générées à partir de trois systèmes NMT multilingues, à savoir: NLLB de Meta (NLLB Team et al., 2022), Google Translate et notre propre modèle.

Un examen des résultats des modèles NLLB et Google Translate révèle qu'ils ne parviennent pas tous à produire des traductions précises pour la phrase d'entrée. Une explication possible à cela est le manque de données d'entraînement suffisantes incluant ces types de salutations, même s'ils ont été entraînés sur un grand volume de données multilingues. En outre, kú, un mot commun dans ce genre de salutations, a deux interprétations principales qui pourraient signifier soit la mort, soit un compliment, selon le contexte. De même, le cadre syntaxique d'occurrence détermine également le sens du verbe (le type de complément et d'adjoint), et cela est dû à la nature ambiguë des verbes yorùbá. Par conséquent, il est possible que ces modèles aient été entraînés sur des données avec kú ayant le sens de mort.

Pour répondre à ce problème, cet article présente un nouvel ensemble de données appelé IkiniYorùbá, un ensemble de données de traduction Yorùbá-anglais des salutations populaires Yorùbá. Nous évaluons la performance des systèmes NMT multilingues existants sur cet ensemble de données, et les résultats démontrent que bien que les systèmes NMT multilingues actuels soient bons pour traduire des phrases Yorùbá en anglais, ils ont du mal à traduire avec précision les salutations Yorùbá, soulignant le besoin de recherches supplémentaires dans la traduction de tels concepts culturels sur les langues africaines à faibles ressources.

## 2 Salutations culturelles Yorùbá

Le Yorùbá est une langue parlée par le peuple Yorùbá. Elle est native du Nigeria, du Bénin et du Togo avec une estimation de plus de 40 millions de locuteurs (Eberhard et al., 2020). Le yorùbá utilise 25 lettres latines à l'exclusion des caractères latins (c, q, v, x et z), et des lettres supplémentaires (ẹ, gb, ṣ, ọ). Le Yorùbá est une langue tonale avec trois tons: bas, moyen et haut. Ces tons sont représentés respectivement par l'accent grave (par exemple "à "), le macron optionnel (par exemple "ā") et l'accent aigu (par exemple "á").

Les salutations sont indissociables du peuple Yorùbá puisqu'elles sont importantes pour les premières impressions et sont même considérées comme faisant partie de l'identité Yorùbá. Après l'abolition de la traite des esclaves au début du 19ème siècle, les autochtones Yorùbá qui ont été secourus par le navire de guerre britannique se sont installés à Freetown, un lieu situé dans l'actuelle Sierra Leone. Les gens ont commencé à les appeler a kú, qui est un fragment attaché à toutes les formes de salutations en Yorùbá (Webster, 1966). C'est parce que tandis qu'un anglophone dira good morning, happy birthday, merry Christmas, et ainsi de suite, les Yorùbá diraient ẹ káàrọ̀, ẹ kú ọjọ́ ìbí, et ẹ kú ọdún kérésìmesì. La récurrence de ẹ kú dans leurs conversations quotidiennes a donné lieu à l’appellation a kú.

Ẹ kú a la même importance sémantique que « good- », « merry- » et « happy- » dans les salutations en anglais. Sans le fragment ẹ kú dans le cadre de la communication de salutation, les connaissances culturelles partagées par les interlocuteurs seront perdues.

Sur le plan structurel, ẹ kú peut être expliqué syntaxiquement comme ayant une relation sujet-prédicat, plutôt que d'être un lexème unique ou un préfixe comme le prétendent la plupart des chercheurs. En utilisant la relation paradigmatique (de Saussure, 1983; Asher et Simpson, 1994) comme lentille, ẹ peut être remplacé par tout pronom ou élément nominal (comme décrit par les interlocuteurs) avec la caractéristique +humain et s'intégrer parfaitement. La caractéristique +humain est nécessaire car les compliments s'adressent principalement aux humains et kú nécessite une restriction de sélection pour éliminer les éléments non humains. Le tableau 2 montre certaines de ces constructions. Il est tout aussi important de noter ici que ẹ kú peut aussi être utilisé pour des êtres surnaturels ou des êtres métaphysiques, ce qui, sous cette forme, ressemble à une personnification.

p02-01.png

Tableau 2 : Quelques constructions Ẹ kú

Kú, d'autre part, est un prédicat transitif qui nécessite un compliment. Ce complément pourrait être soit un nom qui signifie le temps comme àárọ̀ (matin), un nom qui dénote une saison comme ọ̀ririn/òtútù (froid), un nom qui renvoie à une célébration comme kérésìmesì (Noël), un verbe nominalisé qui décrit un événement ou une action comme ìjókòó (le fait de s'asseoir), et bien d'autres encore. Omission du complément dans une construction de salutation modifiera l'interprétation de l'expression qui peut également changer le sens de kú en mort.

## 3 Travaux connexes

Le développement de systèmes de traduction automatique pour des langues peu dotées en ressources comme le Yorùbá a fait l'objet d'un nombre important d'efforts de recherche ces dernières années. L'un des principaux domaines d'intervention a été la constitution (curation) des jeux de données de traduction pour ces langues, qui sont collectés à l'aide de méthodes automatiques ou manuelles. Des exemples de jeux de données collectés automatiquement qui incluent le Yorùbá sont JW300 (Agić et Vulić, 2019), CCMatrix (Schwenk et al., 2021), et CCAligned (El-Kishky et al., 2020). D’autre part, des exemples d’ensembles de données traduits manuellement pour le yoruba incluent MENYO-20k (Adelani et al., 2021), MAFAND-MT (Adelani et al., 2022), FLORES-101 (Goyal et al., 2022) et NTREX (Federmann et al., 2022). Ces jeux de données ont été essentiels dans l'étude, le développement et l'amélioration des systèmes de traduction automatique pour le Yorùbá.

Par exemple, Adelani et al. (2021) ont étudié comment la qualité des données de domaine et l'utilisation des diacritiques, un aspect crucial de l'orthographe Yorùbá, impactent les traductions Yorùbá-Anglais. Adebara et al. (2022) ont examiné l'efficacité de la traduction automatique Yorùbá-Anglais dans la traduction des noms nus (BN), en comparant les résultats obtenus à l'aide de méthodes de traduction automatique statistique et d'approches neuronales. Adelani et al. (2022) ont étudié comment exploiter efficacement les modèles pré-entraînés pour la traduction des langues africaines, y compris le Yorùbá. Malgré les tentatives de création d’ensembles de données et de développement de systèmes de traduction pour le Yorùbá, à notre connaissance, seuls Adelani et al. (2021) ont examiné un aspect culturel du Yorùbá en évaluant leurs modèles sur les proverbes Yorùbá, qui constituent une partie importante de la tradition Yorùbá. Cependant, cette recherche n'a pas examiné comment ces modèles se comportent sur un autre aspect culturel, à savoir les salutations Yorùbá. En outre, il ne semble pas y avoir de travaux antérieurs qui ont évalué la performance de la traduction automatique spécifiquement pour cet aspect de la langue et pour d'autres langues. Par conséquent, dans ce travail, nous étudions la performance des modèles de traduction Yorùbá-anglais sur les salutations Yorùbá.

## 4 Corpus IkiniYorùbá

Jeu de données de salutations : Nous introduisons IkiniYorùbá, un jeu de données de traduction yorùbá-anglais pour les salutations en yorùbá et leur utilisation dans divers contextes, contenant 960 instances parallèles. Le processus de curation des données impliquait trois étapes clés. Tout d'abord, nous avons rassemblé les salutations Yorùbá couramment utilisées qui couvrent une variété de situations telles que l'heure, la saison, la célébration, et plus encore, comme décrit dans la Section 2, aboutissant à un total de 160 salutations Yorùbá. Deuxièmement, nous avons créé 5 phrases d'exemple différentes pour chaque salutation, où les salutations sont utilisées dans leur contexte, par des locuteurs natifs de la langue, ce qui donne un total de 800 cas d'utilisation. Enfin, nous avons demandé à un traducteur expert de traduire les données de départ et les cas d'utilisation en anglais. Nous avons divisé les données créées en ensembles d'entraînement/validation/test avec 100/20/40 instances de salutations de départ. Pour chaque instance dans une partition, les 5 phrases d'exemple créées sont attribuées à la même partition.

Ensemble de données conversationnelles: Pour nos expériences, nous avons utilisé le sous-ensemble de transcriptions de films du jeu de données MENYO-20k (Adelani et al., 2020), qui est un jeu de données anglais-yorùbá traduit par des humains pour les transcriptions de films. Nous avons sélectionné cet ensemble de données car il se compose de données conversationnelles.

Le tableau 3 montre les exemples de phrases dans les ensembles de données IkiniYorùbá et Movie Transcript, tandis que le tableau 4 met en évidence les statistiques de ces ensembles de données.

## 5 Expériences

## 5.1 Configuration expérimentale

Les salutations jouent un rôle crucial dans la culture Yorùbá et sont largement utilisées dans les conversations quotidiennes par les Yorùbá. Pour chaque action, il existe une manière coutumière de saluer ou de complimenter les personnes impliquées en utilisant la phrase Ẹ kú. Dans ce travail, nous comparons plusieurs systèmes de traduction existants et évaluons leurs performances sur les salutations en Yorùbá. Nous démontrons l'efficacité de ces systèmes de traduction en les testant sur des transcriptions de films, qui sont de nature conversationnelle. Ci-dessous, nous décrivons nos expériences.

p03-01.png

Tableau 3 : Exemples de paires de phrases des ensembles de données IkiniYorùbá et Movie Transcripts.

p03-02.png

Tableau 4 : Répartition des données

Modèles de traduction : Dans cette étude, nous évaluons la performance de trois systèmes de NMT multilingues. Ces systèmes ont été pré-entraînés sur diverses langues, et il s'agit du système NMT multilingue de Google, de la version distillée du NLLB de Meta (NLLB Team et al., 2022) avec 600M de paramètres, et d'un M2M-100 accessible au public (Fan et al., 2020) avec 418M de paramètres ajustés finement sur le jeu de données MENYO-20k. Nous avons généré des traductions pour les ensembles de test à l'aide de l'application web Google Translate, tandis que pour les modèles M2M-100 et NLLB de Meta, nous avons utilisé la bibliothèque de transformeurs HuggingFace.

Prétraitement et évaluation des données : Afin de standardiser le format des deux ensembles de données parallèles, nous avons converti les textes en Yorùbá de l’ensemble de données en Unicode Normalization Form Composition (NFC). Et pour évaluer automatiquement les performances des modèles, nous avons utilisé le score BLEU (Papineni et al., 2002) implémenté dans SacreBLEU (Post, 2018).

## 5.2 Résultats expérimentaux

Le tableau 5 présente les résultats de l'évaluation des trois modèles différents sur les deux jeux de données : la partition de test d'IkiniYorùbá et Movie Transcripts. Les modèles ont obtenu des performances impressionnantes sur les données des Transcriptions de Films avec des scores BLEU élevés, mais de mauvaises performances sur les données IkiniYorùbá avec des scores significativement plus bas. Cela met en évidence leur incapacité à traduire le contenu culturel Yorùbá tel que les salutations. Le modèle le plus performant, M2M-100, a obtenu un score BLEU de 34,70 sur les données de transcription de films, car il a été entraîné sur ces mêmes données par ses auteurs. Cependant, il avait un score de 4,3 sur les données de salutations. Le deuxième meilleur modèle, Google Translate, était 3,65 points en dessous du meilleur modèle sur Movie Transcript. Il a obtenu de meilleurs résultats sur les données de salutations avec un score de 9,47, bien que toujours inférieur à ses performances sur les données de transcription de films.

En outre, nous avons effectué un ajustement fin du modèle M2M-100 sur IkiniYorùbá, les transcriptions de films et une combinaison des deux sources de données et évalué les modèles sur la partition de test IkiniYorùbá. Nos résultats montrent que l'ajustement fin du M2M-100 sur les Transcriptions de Films améliore les performances du modèle sur IkiniYorùbá de 1,92 points BLEU par rapport au M2M-100 original. Cependant, la meilleure performance a été obtenue lorsque le M2M-100 a subi un ajustement fin sur la partition d'entraînement IkiniYorùbá, avec un score BLEU de 29,67. L'ajustement fin du M2M-100 sur la combinaison des deux jeux de données n'a entraîné aucune amélioration. Nous n'évaluons pas le modèle M2M-100 ajusté finement sur les données MovieTranscript sur les données MovieTranscript, car cela résulterait en une évaluation sur les mêmes données utilisées pour l'entraînement.

Pour comprendre les performances des modèles individuels sur l'ensemble de test IkiniYorùbá, nous avons effectué des évaluations humaines des résultats traduits de Google Translate, NLLB, M2M-100 et M2M-100 avec ajustement fin sur le jeu de données IkiniYorùbá. Nous avons demandé à trois locuteurs natifs de Yorùbá parlant couramment l'anglais d'évaluer les 240 phrases pour chaque système sur deux critères: l'adéquation (sur une échelle de Likert de 1 à 5) et la préservation du contenu culturel - CCP (échelle binaire de 0 ou 1). Ici, l'adéquation décrit dans quelle mesure la signification de la traduction de référence a été préservée dans la sortie MT, et CCP indique si les salutations / compliments dans la traduction sont préservés ou non. Les résultats montrent que les systèmes NMT ont du mal à traduire avec précision les salutations en Yorùbá, et ils confirment les résultats de l'évaluation automatique, montrant que M2M-100 ajusté finement sur IkiniYorùbá surpasse tous les autres modèles. Dans l'ensemble, nous avons observé que l'évaluation humaine montre un accord modéré avec l'évaluation automatique.

## 5.3 Analyse qualitative des résultats de traduction

Dans le tableau 6, nous présentons quelques résultats de traduction des différents modèles pour 5 phrases Yorùbá échantillonnées à partir de la partition de test IkiniYorùbá.

Google Translate et NLLB fonctionnent bien dans certains cas en générant des traductions similaires et contextuellement appropriées, par exemple dans les deuxième et troisième exemples. Google Translate a donné le résultat le plus similaire à la phrase cible dans le premier exemple. Notre modèle dans ce cas a traduit « ọdún » (signifiant « année » isolément ou « célébration » quand il se produit seul avec ẹ kú) tout à fait indépendamment de « àjínde » (signifiant « résurrection » isolément). Par conséquent, 'célébration de la résurrection' apparaît dans la sortie. NLLB échoue dans cet exemple mais dans le deuxième exemple, il donne l'interprétation contextuelle la plus proche tandis que notre modèle a tout bien fait sauf 'àpèjẹ' qui est traduit par 'réception' au lieu de 'festin'.

Notre modèle surpasse Google Translate et NLLB dans les troisième et quatrième exemples. Il a généré une sortie presque identique à la phrase cible, montrant ainsi la préservation à la fois du contenu culturel et de la capacité d'interprétation sémantique apprise à partir des données d'entraînement. En revanche, Google Translate et NLLB n'ont pas réussi à produire la traduction correcte. Le troisième exemple est une enquête sur le bien-être et il est donc approprié d'utiliser le mot «bien» et non «paix». Dans le quatrième exemple, notre modèle montre également une compréhension de l'utilisation contextuelle de kú comme compliment, ce que Google Translate et NLLB n'ont pas réussi à faire. De plus, de manière similaire au résultat d'évaluation automatique, notre modèle a généré de meilleures sorties lorsqu'il a été comparé à M2M-100, qui était le modèle de base sur lequel il a été entraîné, confirmant la capacité du modèle à apprendre à partir de quelques instances d'entraînement même pour des langues peu dotées en ressources telles que le Yorùbá (Adelani et al., 2022).

p05-01.png

Tableau 5 : Performance des modèles sur IkiniYorùbá et Movie Transcript. Les modèles M2M-100 et NLLB ont respectivement 418M et 600M paramètres. CCP signifie Préservation du Contenu Culturel et indique si les salutations/compliments dans les phrases sources sont préservés ou non dans les sorties de traduction.

p05-02.png

Tableau 6: Exemples de sortie MT pour différents modèles NMT. Exemples sélectionnés à partir de l'ensemble de test.

Cependant, tous les modèles ont échoué dans le dernier exemple. Les modèles ont intégré le concept de célébration ou d'anniversaire dans leur sortie, mais aucun d'entre eux n'a été capable de produire une sortie qui soit exactement ou sémantiquement équivalente à la phrase cible.

Une erreur commune à toutes les sorties des modèles, sauf pour M2M-100, est qu'ils ont tenté de traduire 'Olúwadámiláre' qui est un nom de personne et ne devrait pas être traduit. Il est donc nécessaire de redoubler d'efforts pour résoudre cette tâche de traduction de salutations, soit en créant plus de données, soit en développant de meilleures approches pour traduire ces salutations en anglais.

## 6 Conclusion

Dans cette étude, nous avons analysé la performance des modèles de traduction automatique dans la traduction des salutations en Yorùbá vers l’anglais. Pour atteindre cet objectif, nous avons introduit un nouveau jeu de données appelé IkiniYorùbá, qui contient une collection de salutations Yorùbá et leurs cas d'utilisation de phrases respectifs. Nous avons évalué trois modèles de traduction automatique publics sur ce jeu de données et constaté que, malgré leur capacité à traduire d'autres textes Yorùbá, ils n'ont pas réussi à traduire avec précision les salutations Yorùbá, qui sont un aspect crucial de la culture Yorùbá. Dans les recherches futures, nous visons à élargir l'ensemble de données IkiniYorùbá en ajoutant plus de salutations basées sur la profession et en explorant des moyens d'améliorer les performances des modèles de traduction automatique avec ces données.

## Limites

Une des principales limites de notre étude est le manque de données parallèles pour les salutations en Yorùbá. Par conséquent, nous avons dû créer IkiniYorùbá, qui a 960 phrases parallèles et peut ne pas être représentatif de toutes les salutations en langue Yorùbá, y compris les salutations basées sur la profession. De plus, notre étude n'a pas exploré l'utilisation de méthodes de désambiguïsation des verbes ou de bases de connaissances externes, pour améliorer les performances de nos modèles. Nous laissons cela pour les recherches futures.

## Remerciements

Nous remercions le Dr Ezekiel Soremekun pour la discussion initiale qui a mené à ce travail. Nous sommes reconnaissants pour les commentaires du Dr Rachel Bawden, Vagrant Gautam et des critiques anonymes de AfricaNLP et C3NLP. De plus, nous aimerions remercier Timileyin Adewusi, Ganiyat Afolabi et Oluwatosin Koya qui ont participé au processus d'évaluation humaine. Jesujoba Alabi a été partiellement financé par le projet SLIK du BMBF dans le cadre de la subvention 01IS22015C du ministère fédéral de l'Éducation et de la Recherche. David Adelani reconnaît le soutien du programme DeepMind Academic Fellowship.

## Notes

∗ Contribution égale.

1 Pour simplifier la notation dans le titre, nous utilisons ε – la représentation béninoise en yorùbá de la lettre Ẹ (utilisée au Nigeria), et <mask> fournit le contexte de salutation.

2 https://translate.google.com/ évalué le 23 janvier 2023

3 https://translate.google.com/ évalué le 23 janvier 2023

4 https://github.com/huggingface/transformers

5 case:mixed|eff:no|tok:13a|smooth:exp|version:2.3.1

6 se traduit par : « le seigneur me justifie », mais les modèles ont tout de même échoué dans ce cas.

## Références

Ife Adebara, Muhammad Abdul-Mageed, and Miikka Silfverberg. 2022. Linguistically-motivated Yorùbá-English machine translation. In Proceedings of the 29th International Conference on Computational Linguistics, pages 5066–5075, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of Machine Translation Summit XVIII: Research Track, pages 61–75, Virtual. Association for Machine Translation in the Americas.

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba Oluwadara Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2020. Menyo-20k: A multi-domain english-yorùbá corpus for machine translation and domain adaptation. ArXiv, abs/2103.08647.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

Mohammad H. Al-khresheh and Shahab A. AlMaaytah. 2018. English proverbs into arabic through machine translation. International Journal of Applied Linguistics and English Literature.

R.E. Asher and J.M.Y. Simpson. 1994. The Encyclopedia of Language and Linguistics. Number Bd. 9 in The Encyclopedia of Language and Linguistics. Pergamon Press.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi Nikhil Baljekar, Xavier Garcia, Wolfgang Macherey, Theresa Breiner, Vera Saldinger Axelrod, Jason Riesa, Yuan Cao, Mia Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, Apu Shah, Yanping Huang, Zhifeng Chen, Yonghui Wu, and Macduff Richard Hughes. 2022. Building machine translation systems for the next thousand languages. Technical report, Google Research.

Christos Baziotis, Prashant Mathur, and Eva Hasler. 2022. Automatic evaluation and analysis of idioms in neural machine translation.

Ferdinand de Saussure. 1983. Course in general linguistics. (trans. Roy Harris).

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

Marzieh Fadaee, Arianna Bisazza, and Christof Monz. 2018. Examining the tip of the iceberg: A data set for idiom translation. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. arXiv preprint.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Sneha Kudugunta, Ankur Bapna, Isaac Caswell, and Orhan Firat. 2019. Investigating multilingual NMT representations at scale. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1565–1575, Hong Kong, China. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia-Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Brussels, Belgium. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021. CCMatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500, Online. Association for Computational Linguistics.

J. B. Webster. 1966. A preface to modern nigeria: The 'sierra leonians' in yoruba, 1830–1890. by jean herskovits kopytoff. Africa, 36(4):452–453.
