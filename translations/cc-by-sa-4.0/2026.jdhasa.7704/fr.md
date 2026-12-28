> Machine translation (fr) of "AfriBase-Speech: Auditing, Tiering, and Packaging African Speech Resources from Government Public Domain Archives" by Ernst Augustus Petrus van Gassen, https://upjournals.up.ac.za/index.php/dhasa/article/view/7704, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriBase-Parole : Audit, Classement, et Conditionnement des Ressources de Parole Africaines issues des Archives du Domaine Public Gouvernemental

Ernst Augustus Petrus van Gassen

**Affiliations**  
Ernst van Gassen  
Independent researcher at Arktos AI Lab  
The Netherlands  
[address removed]  
ORCID 0009-0000-0314-6441

## Résumé

Les données vocales africaines pour le traitement du langage naturel (NLP) ont connu une croissance rapide, mais les licences qui les régissent sont fragmentées. Nous documentons le lavage de licence dans quatre jeux de données de parole africaines : une étiquette permissive Creative Commons Attribution (CC BY) sur la plateforme d'hébergement, contredite par des termes restrictifs dans la fiche de données, l'accord de licence utilisateur final ou les conditions d'utilisation. Comme alternative, nous empaquetons l'audio source qui n'a pas besoin de licence aux États-Unis (US) dans un ensemble de données publié sous CC BY 4.0. Le Foreign Service Institute des États-Unis, le Peace Corps et le Defense Language Institute ont produit des cours de langue pour former des diplomates, des volontaires et des militaires, et ont enregistré les leçons de ces cours sous forme audio (« lesson audio »). En tant qu'œuvres du gouvernement fédéral américain, ces enregistrements sont dans le domaine public aux États-Unis en vertu de la section 105 de la loi américaine sur le droit d'auteur (titre 17 du Code des États-Unis), mais ils n'ont jamais été préparés pour une utilisation NLP. Nous inventorions de telles leçons audio pour 22 langues africaines et le créole haïtien. Notre pipeline divise chaque enregistrement en énoncés, les étiquette avec Whisper large-v3, et supprime la parole anglaise de l'instructeur du cours par identification de la langue ; l'anglais représente 2 à 36 % des segments, selon la langue. Le réglage fin de Whisper-small sur le résultat réduit de 13 à 57 points le taux d’erreur de mots sur le benchmark FLEURS (Few-shot Learning Evaluation of Universal Representations of Speech) pour trois langues sur cinq. La suppression de l'anglais le déplace de moins de 2 points, sauf pour l'amharique, où la qualité des étiquettes de la machine limite l'entraînement. Le corpus, ses fiches de données par langue et le code du pipeline sont publiés.

## Mots-clés

licences pour les données de parole, blanchiment de licences, audio de domaine public, langues africaines, provenance des corpus, ajustement fin de Whisper

## 1 Introduction

Au cours des cinq dernières années, les ressources de parole africaines pour le traitement automatique des langues (TAL) ont considérablement augmenté. Les corpus couvrant des dizaines de langues sont indexés sur HuggingFace, Zenodo et OpenSLR (trois plates-formes publiques d'hébergement de données), beaucoup avec des balises Creative Commons (CC) qui signalent une utilisation permissive. La licence ouverte a été conçue pour exactement cette lisibilité : un petit vocabulaire de balises standard qui communiquent les droits d'utilisation d'un coup d'œil. Le tag le plus souvent utilisé est CC BY, la licence Creative Commons Attribution, qui permet toute utilisation, y compris l'utilisation commerciale et la modification, à condition que la source soit créditée.

Dans un nombre croissant de cas, la lisibilité induit en erreur. Une balise CC BY 4.0 (version 4.0 de cette licence) enregistre ce que le déposant revendique sur les droits d'utilisation, et non ce qu'un utilisateur en aval acquiert réellement. Le contrat de licence de l'utilisateur final (EULA), la carte de données ou les conditions d'utilisation du déposant peuvent imposer des restrictions dont la balise ne donne aucun signe et qui contredisent les libertés accordées par une licence CC BY. Les exemples incluent des interdictions sur la synthèse vocale, des restrictions sur l’utilisation commerciale de l’intelligence artificielle (IA) et du contenu dont le déposant n’est pas propriétaire. Quiconque s'appuie sur l'étiquette sans lire les documents sous-jacents hérite de l'erreur.

Nous appelons ce schéma le blanchiment de licence : une étiquette permissive qui implique des droits plus larges que ceux que les termes réels fournissent. Cela n'a pas besoin d'être délibéré ; cela reflète souvent l'incertitude quant à ce qu'une licence CC peut couvrir dans une collection agrégée. Son effet ne dépend pas de l'intention. Un praticien qui vérifie la conformité en récupérant des métadonnées passera à côté de restrictions non documentées à grande échelle.

Cet article étudie deux types de matériel. Le premier est un ensemble de 20 jeux de données de parole africaine. Quatre présentent un blanchiment de licence : DDD-Kenya, un corpus de 1 664 heures de parole en Luhya, Kamba, Gusii et Somali ; Swivuriso, un corpus sud-africain ; le West African Radio Corpus (SLR105), 142 heures d'audio de radio ouest-africaine ; et Gamayun Kenyan Swahili, un corpus distribué par CLEAR Global. Deux autres, Esethu (parole isiXhosa de Lelapa AI) et le corpus DhoNam Dholuo, qui utilise la licence Nwulite Obodo Open Data License (NOODL), portent des licences intentionnellement protectrices de la communauté, qui sont des choix légitimes de souveraineté des données plutôt que du blanchiment. Le second type de matériel est l'audio de cours de langue de trois agences fédérales américaines, le Foreign Service Institute (FSI), le Peace Corps et le Defense Language Institute (DLI) : des enregistrements de leçons pour 22 langues africaines et le créole haïtien, dans le domaine public (PD) aux États-Unis. Nous segmentons cet audio, l’étiquetons automatiquement avec le modèle de reconnaissance vocale Whisper large-v3, supprimons la parole en anglais des instructeurs du cours et empaquetons le résultat. Nous regroupons le matériel en niveaux en fonction de la base juridique de son statut de droits. Le niveau 1 est du matériel dans le domaine public parce que la loi américaine refuse le droit d'auteur aux œuvres du gouvernement fédéral. L'audio des leçons est le niveau 1a. La diffusion audio de Voice of America (VOA), également une œuvre du gouvernement américain, est de niveau 1b, décrite dans un document complémentaire (van Gassen, 2026b) accepté à cette conférence et qui apparaîtra dans les mêmes actes. Nous évaluons l'audio des leçons en ajustant finement le modèle Whisper-small pour cinq langues et en mesurant le taux d'erreur de mots sur FLEURS (Few-shot Learning Evaluation of Universal Representations of Speech), un banc d'essai de parole lue couvrant plus de 100 langues.

Ce document apporte trois contributions :

1. Audit de licence. Sur les 20 jeux de données de parole africains examinés, nous documentons le blanchiment de licence dans quatre d'entre eux, et les distinguons de deux licences intentionnellement protectrices de la communauté, Esethu et NOODL.

2. Corpus du domaine public. Nous répertorions, téléchargeons, segmentons et conditionnons les audios de leçons du gouvernement américain de domaine public pour 22 langues africaines et le créole haïtien. À notre connaissance, il s'agit de la première préparation systématique de ce matériel pour la TAL.

3. Évaluation en aval. Nous réglons finement Whisper-small sur l'audio segmenté pour cinq langues et mesurons le taux d'erreur de mots sur FLEURS.

Le reste du document est organisé comme suit. La section 2 passe en revue les ressources orales africaines existantes, les cadres de licence et le matériel gouvernemental du domaine public. La section 3 présente la vérification des licences. La section 4 décrit l'audio des leçons et le pipeline de traitement, et la section 5 la catégorie Voice of America. La section 6 rapporte l'évaluation, la section 7 le package publié, et les sections 8 et 9 donnent la discussion et la conclusion. Les limitations suivent la conclusion. L'annexe A présente l'inventaire des fichiers audio des leçons et l'annexe B les jeux de données examinés.

## 2 Contexte

## 2.1 Ressources de parole africaines et leurs lacunes

Le banc d'essai FLEURS (Conneau et al., 2023) couvre 102 langues sous licence CC BY 4.0, dont plus de 20 africaines, et est devenu l'ensemble d'évaluation standard pour la reconnaissance automatique de la parole à faibles ressources. Le projet MMS (Massively Multilingual Speech) de Meta a étendu la reconnaissance automatique de la parole (ASR) à 1 107 langues (Pratap et al., 2024). Ces modèles ont dépassé l'offre de données d'entraînement avec une licence claire pour les langues qu'ils couvrent.

Le corpus du National Centre for Human Language Technology (NCHLT) (Barnard et al., 2014) fournit 56 heures par langue pour les 11 langues officielles de l’Afrique du Sud sous licence CC BY, et reste la principale ressource étiquetée pour ces langues. Une version ultérieure moins connue, les corpus auxiliaires du NCHLT, ajoute 1 421 heures sous CC BY 4.0 (Badenhorst et de Wet, 2022) ; publiée en 2019, elle est postérieure à l'entraînement des principaux modèles de fondation et a connu une adoption limitée. WAXAL (Diack et al., 2026) est la plus grande addition récente, avec environ 1 250 heures de parole déclenchée par image dans 24 langues africaines et un composant distinct de synthèse vocale de texte de 235 heures à locuteur unique. Son papier indique une licence uniforme CC BY 4.0, mais sa carte HuggingFace ne le fait pas, comme l’a montré van Gassen (2026a). Seules les contributions de l'Université de Ghana (Akan, Ewe, Dagbani, Dagaare, Ikposo) sont sous CC BY 4.0 ; le reste, y compris Lingala, Hausa, Igbo et Yoruba, sont sous CC BY-SA 4.0. CC BY-SA est CC BY plus une condition de partage à l'identique (SA): tout ce qui est construit à partir du matériel doit être partagé sous la même licence. Une hypothèse générale de CC BY ne tient donc pas pour la plupart du corpus.

Aucune ressource existante ne traite systématiquement les audios d'entraînement linguistique du gouvernement américain. FSI, le Peace Corps et DLI ont produit des cours de langue africaine à partir des années 1960. Les cours circulent sous forme de fichiers audio individuels au format MP3 et de manuels au format Portable Document Format (PDF). Le Live Lingua Project les indexe par agence, avec les cours africains à des chemins tels que livelingua.com/project/fsi/yoruba et livelingua.com/project/peace-corps/ewe, et l'Internet Archive conserve des copies miroirs (tous deux consultés le 17 octobre 2026). Nous avons téléchargé l'audio à partir de l'Internet Archive; les identifiants d'éléments sont livrés avec le corpus. Les conditions d'utilisation de l'Archive accordent l'accès « à des fins d'étude et de recherche uniquement » (Internet Archive, 2014). Notre utilisation est la recherche. Ces conditions régissent l'accès à l'Archive et ne modifient pas le statut de domaine public des enregistrements. Aucun hôte n'offre d'annotation ou de conditionnement TAL, et aucun travail antérieur n'a segmenté ou évalué le matériel.

## 2.2 Cadre de licences et leurs limites

Les licences Creative Commons ont été conçues pour les œuvres créatives et scientifiques, et trois de leurs dispositions causent des frictions dans l'utilisation computationnelle. La restriction non commerciale (NC) est délibérément large, et ce qu'elle couvre dans l'utilisation computationnelle n'est pas tranché. L'obligation de SA soulève des questions ouvertes pour les ensembles de données dérivées et les poids des modèles. Le plus important ici est la portée: une licence CC BY sur une base de données ne couvre pas le contenu dont les détenteurs de droits d'auteur n'y sont pas parties.

Certains jeux de données récents de parole africaine adoptent plutôt des licences protectrices de communauté : Esethu pour le jeu de données isiXhosa de Lelapa AI (Rajab et al., 2025), et NOODL pour le corpus DhoNam Dholuo (Okorie et Omino, 2025). Celles-ci répondent légitimement aux pratiques extractives de données et se distinguent du blanchiment de licences (Section 3.3).

## 2.3 Domaine public gouvernemental en NLP

LibriSpeech a construit un large corpus oral à partir d'audiolivres du domaine public (Panayotov et al., 2015), et Common Voice a ajouté des enregistrements crowdsourcés sous CC0 (Ardila et al., 2020), une dédicace au domaine public par laquelle les contributeurs renoncent à leurs droits dans la mesure où la loi le permet. Aucun des deux ne traite des enregistrements audio d'instruction linguistique gouvernementale. Selon la Section 105 du Titre 17 du Code des États-Unis (17 U.S.C. § 105), la protection par le droit d'auteur américain n'est pas disponible pour les œuvres préparées par des agents ou employés du gouvernement américain dans le cadre de leurs fonctions officielles. Cela couvre les cours produits par le personnel du FSI, de la Peace Corps et du DLI : enregistrements, manuels, listes de vocabulaire et transcriptions, indépendamment de la langue ou de la date.

## 3 Blanchiment de licence : cas documentés

## 3.1 Méthode d'audit

Nous avons examiné 20 jeux de données de parole africaine qu'un praticien construisant un pipeline de reconnaissance automatique de la parole ou de synthèse vocale est susceptible de rencontrer : ceux cités dans des articles récents sur la parole africaine ou répertoriés sur OpenSLR, HuggingFace et Zenodo sous une langue africaine. L'annexe B liste les 20 avec notre constat pour chacun. Pour chaque jeu de données, nous avons d'abord récupéré la balise de licence à partir de la plate-forme d'hébergement (la carte HuggingFace, l'enregistrement Zenodo ou la page OpenSLR). Nous avons ensuite lu l'EULA complet, la fiche de données, le README et les conditions de la plateforme, et enregistré toute restriction qui contredit ou restreint l'étiquette. Nous classons une divergence comme un lavage lorsque l'étiquette représente mal les conditions réelles, et comme une restriction intentionnelle lorsque les conditions sont clairement énoncées mais ne sont pas une licence CC standard. Le premier est un échec de la documentation; le second est un choix délibéré de licence. Parmi les 20, quatre présentent un blanchiment de licence, deux comportent des restrictions intentionnelles, et les autres sont soit correctement étiquetés, soit hors du champ d'étude.

## 3.2 Cas de lavage

DDD-Kenya. Ce corpus de 1 664 heures de parole Luhya, Kamba, Gusii et Somali porte une étiquette CC BY 4.0 dans ses métadonnées HuggingFace. Son EULA interdit « l'utilisation dans des systèmes d'intelligence artificielle commerciaux », « le clonage de voix » et « l'identification biométrique ». CC BY 4.0 n'autorise pas l'ajout de telles restrictions aux matériaux sous licence, mais l'EULA peut néanmoins lier les utilisateurs en tant que contrat indépendamment de l'étiquette.

Swivuriso (za-african-next-voices). Ce corpus sud-africain (arXiv 2512.02201) porte une étiquette CC BY 4.0 sur HuggingFace. L'accès est contrôlé par une licence EULA à cliquer qui interdit "toute forme de synthèse vocale de texte (TTS), de clonage de voix, de synthèse de voix" et enregistre que les locuteurs "refusent explicitement leur consentement pour les applications de synthèse vocale." Un utilisateur qui lit uniquement les métadonnées du référentiel ne voit jamais la restriction. Nous avons lu la licence EULA en passant la porte d'accès. La carte ne publie aucune taille de corpus, donc nous n'en rapportons aucune.

Corpus radiophonique ouest-africain (SLR105). Ce corpus de 142 heures d'audio de radio ouest-africaine est publié sous licence CC BY-SA 4.0. Les émissions de radio contiennent de la musique, des segments de fil de nouvelles et d'autres contenus tiers dont les déposants ne détiennent pas les droits d'auteur, de sorte qu'ils ne peuvent pas les concéder sous licence CC. La licence CC ne couvre donc pas ce contenu.

p04-01.png

Tableau 1: Cas de lavage de licence dans les ensembles de données de la parole en Afrique.

Gamayun Kenyan Swahili. CLEAR Global distribue ce corpus sous une licence personnalisée. Il est décrit comme « ouvert », mais la licence restreint l'utilisation à des fins non commerciales, et les descriptions des dépôts ne font pas apparaître cette restriction.

Le tableau 1 résume les quatre cas.

## 3.3 Licences intentionnellement protectrices des communautés

Deux ensembles de données imposent des restrictions délibérées et clairement énoncées. Nous les incluons parce que les praticiens peuvent les rencontrer comme des alternatives apparentes de CC, mais nous ne les classons pas comme blanchiment de licence : les restrictions sont l'objectif.

Esethu (isiXhosa, 10 heures, Lelapa AI). La licence Esethu exige des utilisateurs commerciaux dans les pays de l'Organisation de coopération et de développement économiques (OCDE) de partager les bénéfices, afin que les communautés dont la parole est enregistrée reçoivent de la valeur de l'utilisation commerciale. La licence est clairement documentée ; le problème est qu'une plateforme peut ne faire apparaître qu'une étiquette de type CC.

NOODL (DhoNam Dholuo, 51 heures). NOODL offre un accès par palier selon la géographie : les utilisateurs du Sud global peuvent utiliser les données sans redevance, tandis que les utilisateurs commerciaux des pays de l'OCDE doivent accepter de partager les bénéfices. Il déplace les licences de la restriction des copies vers la restriction des utilisations et le partage des avantages, ce qui mérite une attention particulière, qu'il corresponde ou non aux catégories CC.

Tous deux perpétuent la tradition participative de la communauté Masakhane (Nekoto et al., 2020). AfriBase-Speech n’utilise aucun des deux ensembles de données, non pas parce que les cadres sont erronés, mais parce que notre objectif de conception est un corpus que n’importe qui peut redistribuer avec attribution comme seule condition.

## 3.4 Implication

L’extraction de métadonnées n’est pas suffisante pour la conformité aux licences dans le TALN des langues africaines. Tout ensemble de données utilisé dans un pipeline redistribuable nécessite une lecture manuelle de ses termes réels. AfriBase-Speech est conçu pour rendre cette lecture inutile : ses sources sont dans le domaine public selon la législation américaine et ne comportent aucun terme caché, et le jeu de données compilé porte une seule licence standard, CC BY 4.0.

## 4 Niveau 1a : Audio de leçon gouvernementale

## 4.1 Base juridique

FSI (qui fait partie du Département d'État), le Corps de la Paix et DLI (qui fait partie du Département de la Défense) sont des agences fédérales américaines, et leur personnel a enregistré l'audio des leçons dans le cadre de la formation linguistique officielle. En vertu de la Section 105, ces œuvres ne sont pas protégées par le droit d'auteur aux États-Unis, elles n'ont donc pas besoin de licence là-bas et ne nécessitent aucune négociation. Nous attribuons néanmoins chaque enregistrement à son agence et à son cours. La loi américaine sur le droit d'auteur n'exige pas cela, mais le statut de domaine public ne met pas fin à toute revendication d'être nommé : dans certains pays, comme la France, le droit moral de l'auteur à être identifié ne s'éteint pas. L’attribution permet également de vérifier la provenance de chaque enregistrement.

## 4.2 Inventaire des sources

Nous avons identifié des fichiers audio de leçons du domaine public accessibles pour 22 langues africaines et le créole haïtien au sein des trois agences. Le volume varie de l’amharique (180 fichiers, 21,2 heures, FSI) au siSwati (9 fichiers, environ 45 minutes, Peace Corps). Cinq langues, l'amharique, le haoussa, le lingala, le swahili et le yoruba, combinent suffisamment d'audio avec un ensemble de tests FLEURS; ce sont les langues d'évaluation de la section 6. L'annexe A donne l'inventaire complet.

Neuf fichiers en siSwati constituent une ressource limitée, mais le siSwati est une langue nationale de l'Eswatini, qui accueille cette conférence. Nous l'incluons indépendamment du volume.

Le matériel n'existe qu'en tant que fichiers MP3 de niveau cours, sans segmentation, sans transcriptions alignées sur l'audio, ni métadonnées au niveau des énoncés.

## 4.3 Le problème des langues mixtes

Dans les audios de cours, un instructeur anglophone présente des phrases, explique la grammaire et traduit, tandis qu'un locuteur natif produit le matériel dans la langue cible lentement et clairement. Les deux voix alternent tout au long. L'audio ingéré sans filtrage mélange donc l'instruction en anglais dans les données destinées à une autre langue. La part de l'anglais varie selon la conception et la position du cours. Dans le cours de yoruba, elle passe de 59,3 % des segments dans la première moitié des fichiers à 28,1 % dans la seconde, tandis que le swahili ne montre pas une telle baisse. La section 4.5 le mesure par langue.

## 4.4 Pipeline

Le pipeline comporte quatre étapes, appliquées par langue. Ses composantes sont des pratiques établies : les longs enregistrements sont systématiquement divisés en énoncés lors des pauses, et l’étiquetage de la parole non transcrite à l’aide d’un système de reconnaissance plus grand est l’approche utilisée à grande échelle pour entraîner Distil-Whisper (Gandhi et coll., 2023). Ce qui est spécifique à ce pipeline, c'est la suppression du discours de l'instructeur dans une langue seconde.

Segmentation. Chaque fichier est converti en mono 16 kHz et divisé aux pauses, en utilisant la détection de silence dans la bibliothèque pydub (pauses d'au moins 500 millisecondes en dessous de -35 décibels par rapport à la pleine échelle). L'audio des leçons laisse une pause après chaque phrase pour que l'élève puisse répéter, donc ces divisions récupèrent les limites des énoncés.

Filtrage de qualité. Un segment est conservé s'il dure de 1 à 15 secondes, a un rapport signal-bruit (SNR) d'au moins 10 décibels (dB) et a une fraction de parole d'au moins 0,60. Le SNR est estimé à partir de l'énergie de trame, en comparant le quart le plus fort des trames avec le quart le plus calme; la fraction de parole est la part du segment au-dessus du seuil de silence.

Pseudo-étiquetage. Les cours sources ont des manuels imprimés mais pas de transcriptions alignées sur l'audio, donc chaque segment est transcrit par Whisper large-v3 (Radford et al., 2023) avec la langue cible définie à l'avance. Le paramétrage de la langue est important : avec la détection automatique, 98,5 % des étiquettes en amharique sont affichées en écriture arabe plutôt qu'en écriture ge'ez, contre 5,0 % lorsque la langue est définie. Les étiquettes sont donc des sorties de machine, pas des transcriptions humaines, et leur qualité est limitée par la capacité de large-v3 dans chaque langue (Section 6).

Identification de la langue. Chaque segment est transmis à l'identificateur de langue de Whisper large-v3 via l'implémentation faster-whisper. Un segment dont la langue la plus probable est l'anglais est supprimé en tant que parole de l'instructeur. Cette étape est entièrement automatique :

les décisions de l'identificateur n'ont pas été vérifiées par écoute ou par rapport à des étiquettes linguistiques attribuées par des humains (voir Limitations). Nous n'exigeons pas que la langue détectée corresponde à la cible, car la détection est peu fiable sur de courts segments de langues peu dotées ; la langue d'instruction, en revanche, est systématiquement reconnue.

p05-01.png

Tableau 2 : Effet de l'identification de la langue sur les langues d'évaluation (par ordre alphabétique). « Segments » désigne les segments ayant passé le filtre de qualité ; « Anglais » est la part retirée en tant que parole de l'instructeur ; « Gardés » et « Heures gardées » désignent ce qui reste.

Le code de pipeline est publié (Section 7).

## 4.5 Quelle proportion de l'audio est en anglais

Le tableau 2 indique l'étape d'identification de la langue. La parole de l'instructeur en anglais représente 2,1 à 36,3 % des segments et 1,5 à 41,5 % de la durée des segments, selon la langue. La part reflète la quantité de chaque cours enseignée en anglais, de 41,5 % de la durée du yoruba à 1,5 % de la durée du lingala. Le détecteur nomme rarement la langue cible pour les segments conservés: il étiquette 56,8% des segments amhariques conservés comme arabe et seulement 19,9% des segments yoruba conservés comme yoruba, c'est pourquoi nous filtrons uniquement sur l'anglais. Les comptes de ce tableau, et non la durée brute du cours, sont les données d'entraînement utilisées dans la section 6.

## 4.6 Propriétés de l'audio

Les leçons audio sont utiles mais limitées en tant que données d'entraînement ASR. Les orateurs ont été choisis pour une prononciation claire et parlent lentement. En revanche, le domaine est étroit (salutations, voyages, services gouvernementaux, commerce de base), chaque cours a un à trois intervenants, et le registre est pédagogique plutôt que conversationnel. Les modèles entraînés sur ces données peuvent ne pas se transférer à la parole conversationnelle ou radiodiffusée, une question que l'article complémentaire aborde (van Gassen, 2026b).

## 5 Niveau 1b : Audio de diffusion de la Voix de l'Amérique

Voice of America (VOA) est exploité par l'Agence américaine pour les médias mondiaux, une agence fédérale, et les conditions d'utilisation de VOA stipulent que le matériel qu'il produit est dans le domaine public. Après la fermeture de la division Afrique de la VOA en mars 2025, son archive reste en ligne mais n'est plus maintenue. Nous incluons l'audio de la VOA comme un deuxième niveau du domaine public car il offre ce qui manque à l'audio des leçons : une parole naturelle, au rythme de l'actualité, provenant de nombreux locuteurs natifs.

Les deux niveaux diffèrent acoustiquement. L'audio des leçons est propre, lent et enregistré en studio. L'audio de VOA est compressé pour la radio, implique de nombreux locuteurs et est diffusé à un rythme naturel dans des conditions de bruit variables. Sans transcriptions de référence, il est mieux adapté à l'apprentissage auto-supervisé et à l'adaptation de domaine qu'à l'entraînement supervisé. Kimanuka et al. (2023) ont publié 741 heures de radio congolaise non étiquetée sous CC BY, et le pré-entraînement sur celle-ci a réduit le taux d’erreur de mot lingala (WER) de 13,3% pour une ligne de base de réseau neuronal à retard de temps à 6,81%. Ce corpus ne peut toutefois plus être reconstruit à partir de ses sources : 402 de ses 405 vidéos sources ne sont plus en ligne (van Gassen, 2026a). VOA Lingala offre un équivalent dans le domaine public.

Les émissions de VOA contiennent également du matériel dont VOA n'est pas propriétaire : de la musique entre les segments, des extraits de dépêches d'agences de presse, et des intervenants extérieurs. La section 105 ne couvre pas ces éléments. L'article complémentaire (van Gassen, 2026b) décrit comment l'archive est parcourue, segmentée, filtrée par SNR et langue de page, et transcrite; nous empaquetons sa sortie en tant que Tier 1b. Le lingala, le haoussa, l'amharique, le somali, le shona et l'afaan oromo disposent à la fois d'audio VOA et d'un ensemble de test FLEURS, et sont les cibles naturelles pour un pré-entraînement sur ce niveau, que nous laissons à des travaux futurs.

## 6 Évaluation en aval

Question. L'ajustement fin de Whisper-small sur les audios de leçons de Tier 1a réduit-il son taux d'erreur de mots dans les langues où sa performance zero-shot est faible ?

Métrique. Le WER compte les substitutions, suppressions et insertions nécessaires pour transformer la sortie du système en référence, divisé par le nombre de mots de référence. Comme les insertions sont comptées, le WER dépasse 100 % lorsqu'un système produit plus de mots incorrects que la référence n'en contient, ce qui est courant pour les langues peu dotées.

Configuration. Nous comparons Whisper-small (244 millions de paramètres, publié sous la licence MIT, une licence de logiciel permissive qui permet toute utilisation, modification et redistribution à condition de conserver l'avis de droit d'auteur) zero-shot avec le même modèle ajusté finement sur les segments de niveau 1a de la langue, tous deux évalués sur la partition de test de FLEURS avec la langue cible définie à l'avance. Chaque langue est entraînée séparément. Les segments du tableau 2 sont divisés en 95/5 pour les ensembles d'entraînement et de validation. L'entraînement se déroule sur 10 époques avec une taille de lot de 8, un taux d'apprentissage de 10-5, un échauffement d'au plus 200 étapes, et une précision mixte; nous conservons le point de contrôle d'époque avec le WER de validation le plus bas contre les pseudo-étiquettes. L'entraînement a utilisé un seul GPU d'ordinateur portable (GPU; NVIDIA RTX 5090 Laptop, 24 GB) et a pris entre 16 minutes (Hausa) et 3,1 heures (Amharic) par langue. Aucun cluster informatique ou budget cloud n'est nécessaire : un chercheur ou un petit groupe avec une seule machine grand public peut répéter l'ajustement fin, ou l'appliquer à une autre langue. Pour isoler l'étape d'identification de la langue, nous rapportons également le même entraînement sur les segments avant que l'anglais ne soit supprimé.

Résultats. Le tableau 3 donne les résultats ; un WER plus bas est meilleur. L'ajustement fin sur les segments filtrés aide pour trois langues : le WER chute de 13,4 points pour le Lingala, de 22,3 pour le Swahili, et de 56,7 pour le Yoruba, bien que le Yoruba reste au-dessus de 100 %. Le Hausa reste essentiellement inchangé, et l'Amharique se dégrade de 60,7 points.

La suppression de la parole de l'instructeur en anglais a-t-elle une incidence sur ces scores ? Pour quatre langues, il modifie le WER de moins de 2 points (entre −1,7 et +1,4) par rapport à l'entraînement sur les segments non filtrés; pour l'amharique, il modifie le WER de +9,5 points. Pour le yoruba, cela reste vrai même si le filtre supprime 41,5 % de l'audio d'entraînement : 1,3 heure de yoruba donne le même résultat que 2,3 heures de yoruba et d'anglais mélangés. Sur ce benchmark, donc, le filtre change ce que le corpus contient plus que le score du modèle. Chaque condition a été exécutée une fois, donc les différences d'un ou deux points ne doivent pas être interprétées comme des effets.

Pourquoi certaines langues ne s'améliorent pas. Le volume d'entraînement ne prédit pas le résultat: l'amharique a de loin le plus de segments mais régresse le plus. La qualité des pseudo-étiquettes est le facteur plus plausible. Elles proviennent de Whisper large-v3, dont le propre WER zero-shot FLEURS est de 157,9 % pour l'amharique et 86,2 % pour le haoussa, contre 35,2 % pour le swahili (van Gassen, 2026b). Lorsque le modèle d'étiquetage ne peut pas transcrire une langue, le réglage fin enseigne au petit modèle ses erreurs. Un second facteur est le décalage de domaine entre la parole pédagogique lente et les phrases de nouvelles lues de FLEURS, ce qui affecte les cinq langues de la même manière et ne peut donc pas expliquer pourquoi la direction diffère.

p07-01.png

Tableau 3 : WER (%) de Whisper-small sur la partie test de FLEURS, les langues étant classées par ordre alphabétique. LangID désigne l'identification de la langue. « Sans LangID » entraîne sur tous les segments filtrés en fonction de la qualité, y compris la parole de l'instructeur en anglais ; « avec LangID » entraîne sur les segments conservés dans le Tableau 2, dont la partie d'entraînement est donnée en « Heures d'entraînement ». Variation compare le modèle avec LangID au modèle zero-shot, en points de pourcentage ; un résultat négatif est meilleur. Lingala, Swahili et Yoruba ont un RSB moyen de 14,9, 17,3 et 19,3 dB ; Amharique et Haoussa ont 18,3 et 16,3 dB.

-56.7

## 7 Le package de corpus AfriBase-Speech

## 7.1 Format

Chaque langue est distribuée sous forme de répertoire de fichiers audio mono à 16 kHz au format Waveform Audio (WAV) avec un fichier de métadonnées au format JSON Lines (JSONL), un enregistrement par énoncé. Les codes de langue suivent ISO 639-3, la norme à trois lettres de l'Organisation internationale de normalisation (ici yor pour Yoruba; les autres langues d'évaluation sont swh pour Swahili et lin pour Lingala). Un enregistrement ressemble à ceci:

p07-02.png

Le champ text_source marque chaque étiquette comme étant générée par une machine, et les champs d'identification de la langue permettent aux utilisateurs d'appliquer leur propre filtre plus strict. Comme 98,0% des étiquettes yoruba conservées, celle montrée ne porte aucune des marques tonales ou des sous-points de l'orthographe yoruba standard.

## 7.2 Feuilles de données

Chaque langue est accompagnée d’une fiche de données (Gebru et coll., 2021) couvrant les conditions de collecte, les informations sur les locuteurs lorsque la source les documente, le domaine, les utilisations prévues et hors champ, et les limitations connues, y compris la diversité des locuteurs, l’inadéquation des domaines et la qualité des pseudo-étiquettes.

## 7.3 Publication

Le corpus sera déposé dans un dépôt public qui attribue un identifiant persistant et sera mis en miroir sur HuggingFace. Deux couches se distinguent. Les enregistrements sources restent PD-US (domaine public aux États-Unis), et le champ de licence de chaque enregistrement donne ce statut de source. Le jeu de données compilé, c'est-à-dire la segmentation, le filtrage, les étiquettes, les métadonnées et le conditionnement, est notre propre travail et est publié sous CC BY 4.0, de sorte que sa seule condition est l'attribution. Les points de contrôle Whisper-small ajustés finement seront publiés avec lui. Le code du pipeline, du téléchargement à la segmentation, en passant par le pseudo-étiquetage, l'identification de la langue, le réglage fin et l'évaluation, est disponible sous la licence MIT (une licence logicielle, distincte de l'état des données) à l'adresse https://github.com/arktos-ai-lab/afribase-speech-pipeline. Il s'applique à tout enregistrement d'instruction avec une langue d'instruction dominante et un contenu du domaine public ou sous licence permissive.

## 8 Discussion

## 8.1 Ce qu'AfriBase-Speech permet

Ajustement fin de l'ASR. La section 6 teste directement cette utilisation. Les praticiens qui ont besoin d'audio d'entraînement pour les langues africaines sans négociation de licence disposent désormais d'une source documentée, avec la réserve que ses étiquettes ne sont pas meilleures que le modèle qui les a produites.

Initialisation de la synthèse vocale de texte. Le son de la leçon à un seul locuteur, lent, clairement énoncé, est proche des conditions d'enregistrement en studio pour la synthèse vocale. Associé à des transcriptions, il offre une voie vers des systèmes ouverts de synthèse vocale neuronale pour les langues qui n'en disposent pas. Nous ne le démontrons pas ici.

Référence phonétique. Pour les linguistes de terrain construisant des ressources phonologiques, la parole de leçon soigneusement énoncée est une référence pratique pour les outils d'alignement forcé.

## 8.2 Ce qu'il ne peut pas faire

AfriBase-Speech ne remplace pas les données de parole naturelles. Il couvre au maximum trois locuteurs par langue, un domaine restreint, et un registre pédagogique qui peut ne pas se transférer à la conversation.

Sa couverture linguistique est également étroite : 22 langues africaines sur plus de 2 000. La sélection reflète les investissements du gouvernement américain dans l'entraînement linguistique, qui suivaient les intérêts stratégiques de la Guerre froide et ultérieurs. L'Afrique de l'Ouest et l'Afrique de l'Est sont bien représentées; l'Afrique centrale et l'Afrique australe ne le sont pas. Le NCHLT comble en partie le vide pour l'Afrique du Sud.

## 8.3 L’audit des licences comme appel à l’action

Les quatre cas de lavage sont un problème de transparence résoluble. Les plates-formes affichent les étiquettes de licence bien en évidence, tandis que les restrictions du CLUF et des cartes de données nécessitent une navigation manuelle pour être trouvées. Les dépôts pourraient exposer des restrictions telles que les interdictions TTS en tant que champs structurés à côté de l'étiquette de licence. Jusqu'à ce qu'ils le fassent, la lecture des termes réels est la seule pratique de conformité fiable, et nous la recommandons comme standard.

## 9 Conclusion

AfriBase-Speech apporte trois contributions. Il documente le blanchiment de licences dans quatre des 20 jeux de données de parole africaines examinées et les sépare de deux licences intentionnellement protectrices de la communauté. Il regroupe les enregistrements audio des leçons du gouvernement américain pour 22 langues africaines et le créole haïtien en un jeu de données prêt pour le TAL d'enregistrements du domaine public, publié sous licence CC BY 4.0, et montre que la parole des instructeurs en anglais constitue une part substantielle de ces audios, et que cette parole doit être retirée. Il évalue les corpus en affinant Whisper-small pour cinq langues: WER diminue pour le lingala, le swahili et le yoruba et augmente pour l'amharique, où le modèle d'étiquetage lui-même ne peut pas transcrire la langue. Aux États-Unis, les œuvres du gouvernement fédéral n'ont pas besoin de licence et ne comportent pas de conditions cachées.

L'argument plus large est de construire sur le niveau du domaine public en premier, avant de négocier des licences CC, d'auditer des EULA ou de faire confiance à ce que les métadonnées du référentiel impliquent. Une provenance propre permet une réplication propre.

## Limites

Les taux d'erreur restent très élevés. Six des 15 valeurs WER du tableau 3, toutes pour l'amharique et le yoruba, dépassent 100 %. Aucun de ces systèmes n'est utilisable pour la transcription. La contribution est une comparaison contrôlée sur un ensemble de test fixe, et non un reconnaisseur déployable.

Les étiquettes sont générées par machine. Les étiquettes d'entraînement sont la sortie de Whisper large-v3, pas des transcriptions humaines, et aucune personne ne les a vérifiées. Là où large-v3 est faible, comme pour l'amharique, les étiquettes sont largement incorrectes.

L'évaluation est de petite envergure et à exécution unique. Cinq des 23 langues inventoriées sont évaluées, chaque condition une fois, sans graines, variance ou intervalles de confiance. Les différences de quelques points ne doivent pas être considérées comme significatives.

L'identification de la langue est imparfaite. La suppression de l'anglais repose sur l'identificateur de langue de Whisper, que nous n'avons pas validé par rapport au jugement humain. Une partie de l'anglais peut rester et certains segments de la langue cible peuvent avoir été supprimés.

L'incompatibilité de domaine n'est pas contrôlée. L'audio d'entraînement est une parole pédagogique lente ; FLEURS est une lecture de nouvelles. Sans un ensemble de tests dans le domaine, nous ne pouvons pas séparer l'effet de réglage fin de celui de la non-correspondance.

Ewe est empaqueté mais n'est pas évalué. Sa partition WAXAL (CC BY 4.0) est l'ensemble de test prévu.

Le statut des droits a une limite. La section 105 couvre le travail des employés fédéraux dans le cadre de leurs fonctions. Le matériel provenant d’entrepreneurs, de bénéficiaires de subventions, d’instructeurs du pays hôte ou d’autres tiers est exclu. Nous nous sommes appuyés sur la provenance au niveau de la collection, et non sur des vérifications d'auteurs enregistrement par enregistrement.

## Notes

1 https://github.com/jiaaro/pydub

2 https://github.com/SYSTRAN/

## Références

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proc. LREC 2020, pages 4218-4222.

Jaco Badenhorst and Febe de Wet. 2022. NCHLT auxiliary speech data for ASR technology development in South Africa. Data in Brief, 41:107860.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The NCHLT speech corpus of the South African languages. In Proc. SLTU 2014.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. FLEURS: Few-shot learning evaluation of universal representations of speech. In Proc. IEEE SLT 2022, pages 798-805.

Abdoulaye Diack, Perry Nelson, Kwaku Agbesi, Angela Nakalembe, Mohamed MohamedKhair, Vusumuzi Dube, Tavonga Siyavora, Subhashini Venugopalan, Jason Hickey, Uche Okonkwo, Abhishek Bapna, Isaac Wiafe, and others. 2026. WAXAL: A large-scale multilingual African language speech corpus. arXiv:2602.02734.

Sanchit Gandhi, Patrick von Platen, and Alexander M. Rush. 2023. Distil-Whisper: Robust knowledge distillation via large-scale pseudo labelling. arXiv:2311.00430.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna Wallach, Hal Daumé III, and Kate Crawford. 2021. Datasheets for datasets. Communications of the ACM, 64(12):86-92.

Internet Archive. 2014. Terms of use, privacy policy, and copyright policy (terms of use dated 31 December 2014). https://archive.org/about/terms.php, accessed 30 October 2026.

Ussen Kimanuka, Ciira wa Maina, and Osman Büyük. 2023. Speech recognition datasets for low-resource Congolese languages. Data in Brief, 52:109796.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, and others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of EMNLP 2020.

Chijioke I. Okorie and Melissa Omino. 2025. Addressing inequitable openness in licences for sharing African data and datasets through the Nwulite Obodo Open Data Licence. Law, Technology and Humans, 7(3):94-110.

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. LibriSpeech: An ASR corpus based on public domain audio books. In Proc. ICASSP 2015.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1-52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In Proc. ICML 2023, pages 28492-28518.

Jenalea Rajab, Anuoluwapo Aremu, Everlyn Asiko Chimoto, Dale Dunbar, Graham Morrissey, Fadel Thior, Luandrie Potgieter, Jessico Ojo, Atnafu Lambebo Tonja, Maushami Chetty, Wilhelmina Nekoto, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2025. The Esethu framework: Reimagining sustainable dataset governance and curation for low-resource languages. In Proc. ACL 2025, pages 30763-30776.

Ernst A. P. van Gassen. 2026a. Open but unvetted: The ethics of African language data. In Proc. RAIL 2026 at LREC 2026, pages 128-139. ELRA.

Ernst van Gassen. 2026b. Archival ASR for African broadcasting: Automatic transcription of VOA African-language audio. To appear in Proc. DHASA 2026 (accepted; submission 140).

## A Inventaire des fichiers audio des leçons de niveau 1a

p09-01.png

Tableau 4 : Leçons audio du domaine public de niveau 1a, par ordre alphabétique. ∗Mesuré sur les leçons audio téléchargées des cinq langues d’évaluation, qui proviennent uniquement des cours FSI. Les autres heures sont des estimations tirées des métadonnées des fichiers, sauf pour l’ewe, qui a été mesuré.

## B Ensembles de données examinés dans l'audit de licence

p10-01.png

Tableau 5 : Les 20 jeux de données de parole africains examinés, regroupés par constat. Termes vérifiés entre juin et octobre 2026. NC : non commercial ; ND : pas de dérivés ; SA : partage dans les mêmes conditions ; ZA : Afrique du Sud.
