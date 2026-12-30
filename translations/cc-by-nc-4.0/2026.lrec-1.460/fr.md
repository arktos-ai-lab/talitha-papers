> Machine translation (fr) of "SALAN: A Massive ASR Dataset for the Languages of Niger" by Mamadou K. Keita, Christopher M. Homan, Emily Prud’hommeaux, Abdoulaye Sako, Seydou Diallo, https://aclanthology.org/2026.lrec-1.460/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SALAN : un jeu de données ASR massif pour les langues du Niger

Mamadou K. Keita, Christopher M. Homan, Emily Prud’hommeaux, Abdoulaye Sako, Seydou Diallo

**Affiliations**  
Mamadou K. Keita1, Christopher M. Homan1, Emily Prud’hommeaux2, Abdoulaye  
Sako3, Seydou Diallo4  
1Rochester Institute of Technology, 2Boston College, 3ESEO, 4DAUST

## Résumé

Nous présentons SALAN, un jeu de données de parole à grande échelle couvrant huit des principales langues autochtones du Niger : Zarma, haoussa, Buduma, Gourmantchema, Tubu, Tamasheq, Fulfulde et Kanuri. Le jeu de données final dépasse les 2 000 heures d'audio, provenant en grande partie d'émissions de radio et d'enregistrements communautaires. Nous avons transcrit des parties de l'audio en utilisant le modèle MMS et effectué une vérification manuelle pendant 110 heures à travers le zarma et le haoussa. Nous avons ensuite utilisé l'apprentissage actif pour étendre l'annotation à 5 heures supplémentaires de segments Zarma à haute incertitude. Pour évaluer l'utilité de SALAN pour l'ASR, nous avons affiné les modèles Wav2vec2 XLS-R et Whisper sur des sous-ensembles en zarma et effectué un pré-entraînement supplémentaire avec des données multilingues non étiquetées. Notre meilleur modèle a obtenu un taux d'erreur de mots de 25,3 % et un taux d'erreur de caractères de 6,2 %. SALAN et les modèles entraînés seront mis à disposition du public pour une utilisation par les chercheurs et les locuteurs, avec un potentiel d'impact sur plus de 20 millions de personnes au Niger et dans les pays voisins.

## 1. Introduction

Malgré les récentes avancées en reconnaissance automatique de la parole (ASR), de nombreuses langues africaines restent peu desservies en partie en raison de la disponibilité limitée de jeux de données de parole transcrits (Olatunji et al., 2023). Les langues du Niger ne font pas exception à ce problème. Plus de 20 millions de personnes parlent quotidiennement des langues telles que le zarma, le haoussa ou le fulfulde, pourtant la rareté des données étiquetées ralentit le développement de systèmes ASR précis pour ces langues et d'autres langues du Niger. En conséquence, les technologies vocales qui prennent en charge ce que de nombreux anglophones pourraient considérer comme les fonctions de base d’un smartphone typique, telles que la capacité de dicter des messages texte, ne sont pas disponibles pour les locuteurs de ces langues.

Dans cet article, nous présentons SALAN (dérivé du mot Zarma pour parler), un nouvel ensemble de données multilingues sur la parole qui couvre huit des langues les plus parlées du Niger. SALAN contient plus de 2 000 heures d'audio, recueillies à partir d'archives radio, d'enregistrements communautaires et d'autres sources librement disponibles. Nous effectuons le débruitage, la segmentation et la transcription sur cet ensemble de données pour assurer une ressource pratique pour la communauté. Nous avons vérifié manuellement 110 heures de transcriptions pour le zarma et le haoussa, fournissant ainsi des données étiquetées de haute qualité pour les travaux en ASR.

Nos principales contributions sont :

1. Premier jeu de données massif pour les langues nigériennes : SALAN compte plus de 2 000 heures d'audio pour huit langues nigériennes distinctes, avec 110 heures de transcriptions vérifiées manuellement pour le zarma et le haoussa.

2. Pipeline de transcription semi-automatique + apprentissage actif : Nous utilisons le modèle MMS (Pratap et al., 2023) pour la reconnaissance initiale et appliquons la vérification humaine pour affiner 110 heures de transcriptions pour le zarma et le haoussa. Nous utilisons ensuite une stratégie d'apprentissage actif pour identifier et annoter 5 heures supplémentaires de segments à haute incertitude.

3. Modèle ASR de pointe pour le zarma : Nous avons effectué un ajustement fin de Wav2vec2 XLS-R (Conneau et al., 2020) et de Whisper (Radford et al., 2022) sur un sous-ensemble zarma de SALAN. Notre meilleur modèle obtient des scores de taux d'erreur de mots (WER) et de taux d'erreur de caractères (CER) de 25,3 % et 6,2 %.

4. Expériences avec l'exploitation des données non étiquetées : Nous utilisons des données non étiquetées pour améliorer les performances de l'ASR du modèle wav2vec2 XLS-R.

5. Publication publique: Nous fournissons un accès ouvert à notre ensemble de données et des alignements avec des directives spécifiques pour des utilisations éthiques.

## 2. Travaux connexes

Plusieurs initiatives s’attaquent au manque d’ensembles de données vocales pour les langues africaines. Un des premiers efforts, le projet ALFFA (African Languages in the Field: speech Fundamentals and Automation), a collecté plusieurs dizaines d'heures de données audio soigneusement transcrites pour l'entraînement de modèles ASR pour le swahili, l'amharique et le wolof (Abate et al., 2005; Gelas et al., 2012; Gauthier et al., 2016). (Zanon Boito et al., 2022) ont introduit deux corpus, dont un axé sur le tamasheq et un autre de plus de 600 heures d'audio non étiqueté en fulfulde, haoussa, tamasheq et zarma. Leur travail a porté une attention particulière au tamasheq mais n'a pas couvert d'autres langues nigériennes. De même, (Diarra et al., 2022) ont présenté le jeu de données Griot, qui contient plus de 31 heures de parole en bambara. Ce projet est l'une des rares ressources ASR disponibles pour les langues mandingues. Un sous-ensemble de cet ensemble de données a été utilisé pour entraîner des systèmes ASR robustes en utilisant les deux architectures que nous explorons ici (Tapo et al., 2024). Le projet Common Voice de Mozilla recueille activement des données de parole pour de nombreuses langues sous-représentées en s'appuyant sur le crowdsourcing (Ardila et al., 2020).

Adelani et al. (2021) ont étudié la modélisation multilingue et l'apprentissage auto-supervisé pour développer l'ASR pour 15 langues africaines, réalisant des améliorations substantielles par rapport aux méthodes traditionnelles. Dans le travail de Dossou et Emezue (2021), des systèmes ASR de bout en bout pour Fon et Igbo ont été développés, fournissant un aperçu de la gestion des complexités linguistiques des langues africaines telles que le ton et les diacritiques. Mohamud et al. (2021) ont démontré comment l'apprentissage auto-supervisé peut être utilisé pour développer l'ASR pour des langues africaines à ressources limitées comme le Wolof, le Ga et le Somali, même en utilisant aussi peu qu'une heure de données transcrites. Des ensembles de données ASR pour les langues de la République démocratique du Congo, similaires à notre ensemble de données mais à plus petite échelle avec moins de langues, ont été développés et publiés (Kimanuka et al., 2024). Bien qu'il ne traite pas directement des langues africaines, (Olatunji et al., 2023) a développé AfriSpeech-200, un jeu de données de parole à accent pan-africain visant des tâches ASR cliniques et générales. Sa couverture des divers accents et dialectes à travers l'Afrique le rend particulièrement pertinent pour la recherche interlingue.

## 3. Langues du Niger

Notre ensemble de données comprend des données provenant des huit langues suivantes parlées au Niger, qui sont membres de trois familles linguistiques distinctes. Bien qu'un certain nombre d'autres langues soient parlées au Niger – notamment le français et l'arabe – nous nous concentrons sur ces huit comme particulièrement représentatives des langues et cultures autochtones au Niger.

Le zarma (dje) est parlé dans certaines parties de l'Afrique de l'Ouest, notamment autour du fleuve Niger. Il compte plus de 6 millions de locuteurs, et c'est l'une des langues principales de Niamey, la capitale du Niger (Eberhard et al., 2023). Zarma appartient à la famille des langues nilo-sahariennes.

Le tubu (dzg) (ou dazaga) est principalement utilisé dans les régions désertiques, y compris dans les régions du Tchad et du nord du Niger. Il compte environ 1 million de locuteurs, avec la plus forte concentration au Tchad et au Niger (tou, 2022). Le Tubu relève de la branche saharienne de la famille de langues nilo-sahariennes et possède plusieurs variantes régionales.

Le kanuri (krt) est répandu autour du bassin du lac Tchad, couvrant des parties du Niger, du Nigeria, du Tchad et du Cameroun. Il compte plus de 5 millions de locuteurs, dont environ 450 000 au Niger. Comme le tubu, le kanuri appartient également à la famille des langues nilo-sahariennes.

Gourmantche (gux) (ou Gourmanché) est parlé dans l'est du Burkina Faso et les régions voisines du Niger, du Togo et du Bénin. C’est une langue nigero-congolaise et compte plus de 1,2 million de locuteurs (Rédaction, 2019).

Buduma (bdm), parfois appelé Yedina, est principalement parlé autour du lac Tchad. Bien qu'il compte moins de 200 000 locuteurs, nous l'incluons pour élargir la couverture de l'ensemble de données des langues sous-représentées. C'est une langue de la famille afro-asiatique.

Le haoussa (hau) est l'une des langues les plus parlées en Afrique de l'Ouest et en Afrique centrale, avec environ 50 millions de locuteurs natifs et 20 millions de locuteurs de langue seconde supplémentaires. Plus de la moitié de la population du Niger parle le haoussa, ce qui en fait une langue majeure de la vie quotidienne. En tant que membre de la famille de langues afro-asiatiques et en raison de sa prévalence dans la région, il a bénéficié d'une plus grande attention linguistique par rapport aux autres langues discutées ici.

Tamasheq (taq), parfois orthographié Tamashek, est une langue berbère de la famille afro-asiatique. Il est utilisé par les Touaregs et compte environ 1,2 million de locuteurs. Le Tamasheq se distingue par son système d'écriture Tifinagh, un système ancien qui a été réhabilité ces dernières années.

Fulfulde (fuh) – également connu sous le nom de Fula ou Fulani – est parlé dans plusieurs pays d’Afrique de l’Ouest et compte environ 25 millions de locuteurs. Langue nigéro-congolaise, elle présente une diversité dialectale marquée, reflétant la dispersion géographique de ses communautés.

## 4. Collecte des données

## 4.1. Sources de données

Le Niger a une riche tradition orale, où la plupart des informations sont transmises oralement plutôt que sous forme écrite. Les stations de radio jouent un rôle majeur dans la diffusion des nouvelles, ce qui en fait la plus grande source d'audio dans le pays. Pour construire notre ensemble de données, nous avons demandé la permission d'acquérir des données audio auprès de plusieurs grandes agences de radio et de télévision: RTN, Kalangou Studio, Tambara RTVT et RTL-Niger. Ils nous ont accordé l'accès à leur contenu, qui se compose principalement de podcasts et d'émissions d'actualités en langues locales.

Nous avons suivi une approche en plusieurs phases pour collecter et accéder légalement aux ressources audio. Initialement, nous avons contacté plusieurs agences de radiodiffusion par courrier électronique et par téléphone, décrivant les objectifs, la portée et les considérations éthiques du projet. Au cours de ces échanges, nous avons souligné que les données seraient publiées comme une ressource open source. Chaque agence a accordé son autorisation, stipulant des conditions telles que la mention de la source.

Après avoir reçu les approbations, nous avons rassemblé les fichiers audio disponibles publiquement dans leurs dépôts respectifs. Nous avons également obtenu des jeux de données plus petits auprès d'organisations communautaires – qui possédaient des enregistrements non archivés dans des langues locales – principalement des enregistrements religieux. De plus, nous avons promis à tous les contributeurs de données un accès aux outils et aux modèles qui seront entraînés sur le jeu de données SALAN.

En plus des émissions radio, nous avons intégré des enregistrements audio provenant d'autres sources publiques. Certaines langues, par exemple, comprenaient des lectures de textes religieux du domaine public.

## 4.2. Traitement et nettoyage des données

De nombreux fichiers audio contenaient des éléments indésirables—tels que des introductions musicales, des bruits de fond et des réponses en fréquence incohérentes. Certains de ces problèmes provenaient d'archives plus anciennes ou d'équipements aux capacités d'enregistrement limitées. Pour résoudre ces problèmes, nous avons d’abord localisé les intros standard pour chaque diffusion – généralement les 7 à 16 premières secondes – et les avons supprimés. Nous avons ensuite appliqué des procédures de débruitage et d'amélioration en utilisant le modèle Resemble Enhance. Cela a aidé à éliminer les bruits transitoires tout en préservant la clarté de la voix du locuteur.

Ensuite, nous avons segmenté l'audio en plus petits morceaux. Nous avons adopté la stratégie de pause respiratoire présentée par (Shu et al., 2023), mais avons apporté de légères modifications pour tenir compte des structures phonétiques spécifiques à la langue. Par exemple, dans les langues à ton comme le zarma et le haoussa, la durée et le placement des pauses peuvent transmettre des informations qui influencent l'interprétation du sens. Dans ces cas, nous avons conservé des pauses légères pour préserver ce contenu.

Nous avons conservé les fichiers audio originaux, non modifiés et non segmentés comme ressource supplémentaire. Notez que nous n'avons pas effectué de diarisation des locuteurs. Notre objectif était de réduire le risque d'erreurs dues à l'étiquetage automatique des locuteurs, et nous voulions éviter d'injecter un biais potentiel dans le jeu de données.

## 4.3. Transcription et alignement

Nous avons adopté un pipeline de transcription semi-automatique qui combine le modèle MMS — qui offre au moins une certaine couverture de 363 langues africaines et dialectes avec un CER moyen d'environ 2,6 % globalement (bien que pas spécifiquement sur les langues africaines) — avec des annotations et des vérifications d'alignement humaines. Notre flux de travail d'alignement et de transcription a utilisé un mélange d'ajustements automatisés et humains pour produire les transcriptions finales. La figure 1 présente un aperçu de ce pipeline. et le processus de recrutement et d'entraînement des annotateurs sont décrits dans la Section 5.1.

En utilisant le modèle MMS, nous avons généré des transcriptions automatiques au niveau de l'énoncé pour l'audio disponible dans chaque langue. Pour les langues avec plus de 50 heures d'audio disponibles, nous avons transcrit 100 heures. Pour les langues disposant de moins de 50 heures d'audio, nous avons transcrit toutes les heures disponibles. Après le passage automatisé, nos annotateurs ont ensuite examiné et corrigé les sorties MMS dans toutes les langues. Cependant, en raison de la disponibilité limitée d'annotateurs pour les langues autres que le zarma et le haoussa, nous avons jusqu'à présent terminé la vérification manuelle uniquement pour ces deux langues. Les transcriptions des six autres langues restent actuellement au stade des sorties brutes de MMS. Pour toutes les transcriptions, nous avons utilisé un outil d'alignement forcé pour créer des alignements temporels au niveau du mot entre les transcriptions et leurs segments audio correspondants. Après correction humaine, nous estimons que les transcriptions de zarma et de haoussa vérifiées manuellement ont une exactitude d'environ 83-94 % au niveau du mot. Cela est dû au fait que certains mots n'ont pas une seule orthographe acceptable ; par exemple en zarma : "Kwara" et "Kwaara" sont tous deux acceptés. Nous laissons donc place à des améliorations.

Bien que notre approche accélère le processus de transcription, elle comporte également un risque d'inexactitudes de transcription. La section 9 traite des implications du recours à des transcriptions brutes pour certaines langues et décrit nos plans visant à inclure davantage de vérification manuelle dans les futures versions des ensembles de données.

Après nettoyage et traitement, l'ensemble du jeu de données couvre huit langues et totalise 110 heures d'audio corrigé manuellement—50 heures pour le haoussa, et 60 pour le zarma. Le tableau 1 détaille la distribution de l'audio nettoyé pour chaque langue.

## 5. Annotation des données

## 5.1. Annotateurs

Au total, nous avons recruté 17 annotateurs pour ce projet. Chaque annotateur avait entre 19 et 28 ans et avait des connaissances techniques, souvent en informatique ou dans des domaines connexes. Ci-dessous, nous détaillons leur processus de recrutement, leurs profils, leurs guides d'annotation et leurs modalités de compensation.

Nous avons contacté une institution éducative locale au Niger (CODELOCCOL) pour trouver des annotateurs potentiels. Notre email de recrutement expliquait les objectifs du projet, l'engagement de temps attendu et les exigences de base en matière de connaissances linguistiques. Une fois que nous avons reçu leurs confirmations, nous avons invité les candidats sélectionnés à une session d'orientation. Lors de cette session, ils ont examiné nos directives de transcription, effectué des tâches pratiques courtes et appris à utiliser nos Google Sheets, l'interface que nous avons utilisée pour réaliser l'annotation.

p04-01.png

Tableau 1 : Statistiques des données par langue. Ci-dessous, nous indiquons le nombre total d'heures d'enregistrements audio disponibles pour chaque langue (Total Hours) suivi du nombre d'heures transcrites avec MMS (Hrs Transcribed). Pour les deux langues pour lesquelles nous avons terminé l'alignement et la transcription vérifiés manuellement jusqu'à présent, nous indiquons également le nombre d'heures réelles de parole qui ont été examinées (Hrs Adjusted).

Tous les annotateurs avaient de solides compétences en informatique. Ils étaient soit des développeurs de logiciels, soit des étudiants en informatique. Bien que la plupart d’entre eux aient une expérience linguistique limitée, ils parlaient au moins l’une des langues cibles – le haoussa et le zarma – de manière native, ce qui leur a permis de comprendre la sémantique de base et les variations phonétiques.

Nous avons offert une petite compensation à chaque annotateur, en reconnaissant qu'elle était inférieure au taux du marché. De plus, nous leur avons accordé un accès anticipé au jeu de données final, ainsi qu'une utilisation prioritaire de tout modèle de langage ou logiciel dérivé.

## 5.2 Lignes directrices sur les annotations

Parce que de nombreuses langues couvertes – à l'exception du haoussa et du fulfulde – ne disposent pas d'un système d'écriture standardisé, nous avons développé des directives concises, spécifiques à la langue. Ces directives abordaient :

Conventions orthographiques: Nous avons adopté des orthographes pour les mots communs et les sons de la parole. Pour cela, nous nous référons au dictionnaire de l’ensemble de données Feriji (Keita et al., 2024) comme guide principal pour les mots communs en zarma.

Annotation de chevauchement de parole : En cas de parole de plusieurs locuteurs parlant en même temps, nous leur avons demandé de se concentrer sur l'ajustement de la transcription obtenue à partir du processus automatique, indépendamment du locuteur.

Segments ambigus : Lorsqu'un des annotateurs rencontrait un énoncé de parole ou un segment difficile à interpréter, ce segment était partagé avec les autres annotateurs pour désambiguïsation. Nous avons soutenu ces directives par des exemples illustratifs afin que les annotateurs aient une référence pour les cas ambigus.

p04-02.png

Figure 1 : Aperçu du flux de travail d'alignement et de transcription.

## 6. Expériences

## 6.1 MMS de base

Avant de mener nos expériences, nous avons évalué la performance prête à l'emploi du modèle MMS sur nos transcriptions vérifiées manuellement. Nous l'avons testé sur les 10 heures de données zarma et les 10 heures de données haoussa qui avaient toutes été examinées et corrigées par des humains. Pour Zarma, MMS a obtenu un WER de 43,8 % et un CER de 29,6 %. Pour le haoussa, le modèle a obtenu un WER de 35,3 % et un CER de 22,7 %.

Ces résultats suggèrent que, bien que MMS offre un point de départ convenable pour la transcription automatisée initiale, son exactitude reste faible pour une utilisation précise dans ces langues. Les taux d'erreur élevés justifient notre décision de développer des modèles ASR affinés pour ces langues du Niger.

De plus, nous avons délibérément choisi de ne pas effectuer de réglage fin de MMS lui-même dans nos expériences, car cela introduirait un biais potentiel.

## 6.2. Entraînements

Pour évaluer l'utilité pratique de SALAN pour le développement de modèles ASR, nous avons mené des expériences en utilisant le zarma, l'une des deux langues pour lesquelles nous disposons de transcriptions vérifiées manuellement. Parmi les 60 heures de données Zarma vérifiées manuellement, nous avons sélectionné un sous-ensemble de 10 heures pour nos expériences d'entraînement et conservé 2 heures pour la validation. Comme le montre la section 5, le modèle de référence MMS a obtenu un WER de 43,8 % et un CER de 29,6 % sur nos données zarma vérifiées, soulignant la nécessité de modèles améliorés. Nous avons mené trois configurations expérimentales : (1) En utilisant wav2vec2 XLS-R et Whisper, nous réalisons un ajustement fin direct sur les 10 heures de données zarma étiquetées manuellement, comme cela est couramment fait pour l'ASR sous-doté. (2) Dans le cadre de wav2vec2 XLS-R uniquement, nous effectuons un pré-entraînement continu à l'aide d'audio non étiqueté de six des sept langues qui manquaient de transcriptions vérifiées manuellement: Tubu, Kanuri, Gourmantche, Buduma, Tamasheq, Fulfulde. Nous effectuons ensuite le réglage fin de ce modèle nouvellement pré-entraîné sur le sous-ensemble de 10 heures de données Zarma vérifiées manuellement. (3) Nous explorons une stratégie d'apprentissage actif pour maximiser l'efficacité de l'annotation.

p05-01.png

Tableau 2 : Paramètres et résultats de toutes les expériences. Les expériences « de référence » sont celles qui utilisent uniquement l'ajustement fin direct, avec 10 heures de données Zarma étiquetées. Les expériences « + non étiquetées » ajoutent 60 heures de données non étiquetées de Tubu, Kanuri, Gourmantche, Buduma, Tamasheq et Fulfulde au cours d'une première série de pré-entraînement continu, suivie d'un ajustement fin sur les 10 heures de données Zarma étiquetées. L'expérience « + Apprentissage actif » utilise 450 heures de données audio Zarma non étiquetées à partir desquelles nous avons sélectionné des segments à haute incertitude pour une annotation ciblée, ce qui élargit l'ensemble d'entraînement à 15 heures.

Les expériences d'ajustement fin direct ont été réalisées sur un GPU A100 avec 80 Go de mémoire, et les expériences de pré-entraînement ont été réalisées dans les mêmes conditions. Nous avons sélectionné des modèles Whisper-medium et Wav2vec2-XLS-R-53 pour nos expériences. Nous avons utilisé l'ajustement fin direct sur Whisper car il a été pré-entraîné sur plusieurs langues africaines et démontre déjà une bonne exactitude, surtout pour le haoussa. Nous avons appliqué les deux approches—l'ajustement fin direct et le pré-entraînement suivi d'un ajustement fin—pour l'architecture Wav2vec-XLS-R.

Dans la troisième configuration, nous avons exploré une stratégie d'apprentissage actif pour maximiser la valeur de notre budget d'annotation limité. Nous avons d'abord ajusté finement Wav2vec-XLS-R sur le sous-ensemble Zarma original de 10 heures. Nous avons ensuite noté les 450 h restantes d'audio Zarma non étiqueté avec ce modèle et sélectionné les 1 000 segments avec la perte CTC la plus élevée au niveau de la trame (≈ 5 h) pour la réannotation humaine. Après correction, l'ensemble élargi de 15 heures a été utilisé pour un deuxième réglage fin. Le tableau 2 montre cette condition « + apprentissage actif ».

## 7. Résultats et discussion

Le tableau 2 présente les résultats des trois configurations d'entraînement. Comme mentionné dans la section 5, le modèle MMS de base a atteint 43,8% WER et 29,6% CER sur nos données Zarma vérifiées manuellement. Les résultats de référence dans le tableau montrent les deux expériences de réglage fin direct, où seules les 10 heures de données Zarma vérifiées manuellement sont utilisées. Les deux architectures surpassent la ligne de base MMS, avec Whisper atteignant un WER de 27,4% et un CER de 7,2%, et Wav2vec2 produisant un WER de 32,6% et un CER de 11,3%. Ces résultats représentent des améliorations de WER de ≈ 37% et 26% par rapport au MMS pour Whisper et Wav2vec2 respectivement.

L'entrée "+Non étiquetée" intègre 60 heures de données non étiquetées des autres langues lors d'une étape initiale de pré-entraînement continu. Nous voyons que le pré-entraînement continu avec des données non étiquetées des autres langues a encore amélioré les performances, réduisant le WER de 32,6% à 30,7% et le CER de 11,3% à 8,4%. Bien que non significatif, cela démontre que notre grand ensemble de données non étiquetées peut améliorer les performances de l'ajustement fin même avec un jeu de données étiquetées limité pour une langue spécifique.

Bien que ces expériences aient utilisé un petit jeu de données étiquetées et des époques d'entraînement limitées, les résultats obtenus représentent un banc d'essai pour le zarma. Les performances peuvent potentiellement être encore améliorées en augmentant la taille des données d'entraînement, en ajustant le nombre d'époques d'entraînement et en mettant en œuvre des stratégies d'entraînement plus élaborées.

Notre expérience d'apprentissage actif a obtenu les meilleurs résultats, réduisant le WER de 30,7 % à 25,3 % et le CER de 8,4 % à 6,2 % par rapport à la référence de pré-entraînement continu. Cela représente une réduction de 42 % du WER par rapport à la référence MMS d'origine (43,8 % à 25,3 %) et une réduction de 79 % du CER (29,6 % à 6,2 %). Ces résultats montrent que l'annotation ciblée d'échantillons à haute incertitude donne des gains plus importants que l'expansion uniforme de l'ensemble marqué.

Ces améliorations confirment l'utilité de notre grand ensemble non étiqueté pour améliorer les performances de l'ajustement fin en utilisant un ensemble limité de données étiquetées pour une langue spécifique.

## 8. Conclusion et travaux futurs

Dans cet article, nous avons présenté SALAN, un ensemble de données sur la parole à grande échelle qui se concentre sur huit des principales langues autochtones du Niger. Nous avons combiné un pipeline de transcription semi-automatique avec une vérification humaine partielle, permettant une curation efficace des données sous contraintes de ressources. Nos expériences mettent en évidence comment les données non étiquetées peuvent améliorer davantage les performances ASR dans des contextes à faibles ressources, même avec un petit sous-ensemble étiqueté.

Le Niger est un pays multilingue où les langues locales jouent un rôle important dans la communication quotidienne (WorldAtlas, 2017). Son taux d'alphabétisation reste parmi les plus bas au monde, avec environ 68,9 % des jeunes incapables de lire ou d'écrire. Compte tenu de ces réalités, SALAN a le potentiel de bénéficier à plus de 20 millions de personnes à travers le Niger en rendant les technologies pilotées par la parole disponibles dans leurs langues maternelles. Par exemple, l'ensemble de données peut être utilisé pour développer des systèmes ASR plus précis, ce qui pourrait à son tour aider à automatiser la transcription pour les diffuseurs de médias, améliorer l'accès à l'information avec moins d'efforts, ou permettre des interfaces utilisateur basées sur la voix pour les communautés à faible niveau d'alphabétisation. De plus, les technologies de la parole peuvent être utilisées pour soutenir l'éducation à la littératie et améliorer les interventions en matière de littératie tant chez les enfants que chez les adultes.

Une voie évidente pour la recherche future est d'étendre la vérification manuelle et la correction à des parties non étiquetées de l'ensemble de données SALAN. Notre premier objectif sera de vérifier manuellement les transcriptions pour 10 heures de chacune des 8 langues. Notre travail ici démontre le potentiel de notre pipeline, en particulier grâce à la participation d'étudiants désireux de contribuer au développement de nouvelles technologies d'IA. À mesure que l'exactitude de nos modèles ASR s'améliore, l'efficacité de notre pipeline pour produire des transcriptions vérifiées manuellement augmentera. Nous notons qu'un certain nombre de langues dans notre ensemble de données ont une variation dialectale significative. Dans nos travaux futurs, nous étudierons également les variations d'accent et les dialectes, ce qui peut réduire les erreurs pour une utilisation localisée. Nous espérons également réaliser une diarisation semi-supervisée. Enfin, nous avons l'intention d'explorer des stratégies d'adaptation de domaine, des ensembles d'entraînement plus grands et des entraînements prolongés pour créer des modèles ASR de l'état de l'art pour les langues du Niger.

## 9. Limites

Même si ce projet a un large éventail d'impacts, nous reconnaissons certaines limitations.

Seule une petite partie des données pour seulement deux des langues – haoussa et zarma – a été transcrite et corrigée manuellement. Nous nous sommes appuyés sur les sorties brutes de MMS pour les autres langues, qui contiennent presque certainement des erreurs, en particulier au niveau du mot. Notre capacité d'annotation limitée rend la vérification humaine complète impossible pour le moment.

Nous avons collecté des enregistrements audio provenant de sources et de périodes hétérogènes, entraînant des différences dans les configurations de microphones, les environnements acoustiques et les rapports signal-sur-bruit. Bien que nous ayons appliqué le nettoyage et l'amélioration, un certain bruit peut rester.

Nous avons décidé de ne pas mettre en œuvre d'identification automatique des locuteurs pour éviter les erreurs et les biais potentiels. Ce choix limite l'utilité de l'ensemble de données pour des tâches telles que l'analyse spécifique des locuteurs ou la recherche sur l'équilibre entre les sexes.

## 10. Remerciements

Nous sommes reconnaissants au département de calcul de recherche du RIT (RIT, 2025) d'avoir fourni des ressources de calcul pour ce projet.

## Notes

1 https://www.ortn.ne/

2 https://www.studiokalangou.org/

3 https://www.youtube.com/@tambarartvt106

4 https://www.youtube.com/@GroupeLabariTv

5 https://www.resemble.ai/introducing-resemble-enhance/

6 https://huggingface.co/MahmoudAshraf/mms-300m-1130-forced-aligner

7 https://www.anp.ne/

## Références

2022. Toubou people. Accessed: 2024-12-23.

Solomon Teferra Abate, Wolfgang Menzel, and Bairu Tafila. 2005. An amharic speech corpus for large vocabulary continuous speech recognition. In INTERSPEECH-2005.

David Ifeoluwa Adelani, Sandy Ritchie, You-Chi Cheng, Mingqing Chen, Rajiv Mathews, Daan van Esch, Bo Li, and Khe Chai Sim. 2021. Large vocabulary speech recognition for languages of africa: multilingual modeling and self-supervised learning.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2020. Unsupervised cross-lingual representation learning for speech recognition.

Bonaventure F. P. Dossou and Chris Chinenye Emezue. 2021. Okwugbé: End-to-end speech recognition for fon and igbo.

M. Paul Eberhard, Gary F. Simons, and Charles D. Fennig. 2023. Ethnologue: Languages of the World. SIL International.

Elodie Gauthier, Laurent Besacier, Sylvie Voisin, Michael Melese, and Uriel Pascal Elingui. 2016. Collecting resources in sub-saharan african languages for automatic speech recognition: a case study of wolof. In LREC.

Hadrien Gelas, Laurent Besacier, and Francois Pellegrino. 2012. Developments of Swahili resources for an automatic speech recognition system. In SLTU - Workshop on Spoken Language Technologies for Under-Resourced Languages, Cape-Town, Afrique Du Sud.

Mamadou Keita, Elysabhete Ibrahim, Habibatou Alfari, and Christopher Homan. 2024. Feriji: A French-Zarma parallel corpus, glossary & translator. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 1–9, Bangkok, Thailand. Association for Computational Linguistics.

Jama Hussein Mohamud, Laurent Besacier, Francis Muthumbi, and Justin T. Chibueze. 2021. Fast development of asr in african languages using self supervised speech representation learning.

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. Afrispeech-200: Pan-african accented speech dataset for clinical and general domain asr. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision.

RIT. 2025. Research computing services.

La Rédaction. 2019. A la découverte du Gulmu - Gulmu Info — gulmu.info. https://www.gulmu.info/a-la-decouverte-du-gulmu/. [Accessed 23-12-2024].

Yuchun Shu, Haoneng Luo, Shiliang Zhang, Longbiao Wang, and Jianwu Dang. 2023. A cif-based speech segmentation method for streaming e2e asr. IEEE Signal Processing Letters, 30:344–348.

Allahsera Tapo, Éric Le Ferrand, Zoey Liu, Christopher Homan, and Emily Prud'hommeaux. 2024. Leveraging speech data diversity to document indigenous heritage and culture. In Proceedings of the Annual Conference of the International Speech Communication Association (Interspeech), pages 5088–5092.

WorldAtlas. 2017. What Languages Are Spoken In Niger? — worldatlas.com. https://www.worldatlas.com/articles/what-languages-are-spoken-in-niger.html. [Accessed 20-12-2024].

## Références des ressources linguistiques

Ardila, Rosana and Branson, Megan and Davis, Kelly and Kohler, Michael and Meyer, Josh and Henretty, Michael and Morais, Reuben and Saunders, Lindsay and Tyers, Francis and Weber, Gregor. 2020. Common Voice: A Massively-Multilingual Speech Corpus. European Language Resources Association.

Sebastien Diarra and Michael Leventhal and Allahsera Auguste Tapo. 2022. RobotsMali Griots Speech Dataset, and ASR.

Ussen Kimanuka and Ciira wa Maina and Osman Büyük. 2024. Speech recognition datasets for low-resource Congolese languages.

Olatunji, Tobi and Afonja, Tejumade and Yadavalli, Aditya and Emezue, Chris Chinenye and Singh, Sahib and Dossou, Bonaventure F. P. and Osuchukwu, Joanne and Osei, Salomey and Tonja, Atnafu Lambebo and Etori, Naome and Mbataku, Clinton. 2023. AfriSpeech-200: Pan-African Accented Speech Dataset for Clinical and General Domain ASR.

Zanon Boito, Marcely and Bougares, Fethi and Barbier, Florentin and Gahbiche, Souhir and Barrault, Loïc and Rouvier, Mickael and Estève, Yannick. 2022. Speech Resources in the Tamasheq Language. European Language Resources Association.
