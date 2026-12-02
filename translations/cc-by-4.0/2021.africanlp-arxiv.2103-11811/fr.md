> Machine translation (fr) of "MasakhaNER: Named Entity Recognition for African Languages" by David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, Salomey Osei, https://arxiv.org/abs/2103.11811, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MasakhaNER : reconnaissance d'entités nommées pour les langues africaines

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, Salomey Osei

**Affiliations**  
David Ifeoluwa Adelani1∗, Jade Abbott2∗, Graham Neubig3, Daniel D’souza4∗,  
Julia Kreutzer5∗, Constantine Lignos6∗, Chester Palen­Michel6∗, Happy Buzaaba7∗,  
Shruti Rijhwani3, Sebastian Ruder8, Stephen Mayhew9, Israel Abebe Azime10∗,  
Shamsuddeen H. Muhammad11,12∗, Chris Chinenye Emezue13∗, Joyce Nakatumba­Nabende14∗,  
Perez Ogayo15∗, Anuoluwapo Aremu16∗, Catherine Gitau∗, Derguene Mbaye∗,  
Jesujoba Alabi17∗, Seid Muhie Yimam18, Tajuddeen Rabiu Gwadabe19∗, Ignatius Ezeani20∗,  
Rubungo Andre Niyongabo21∗, Jonathan Mukiibi14, Verrah Otiende22∗,  
Iroro Orife23∗, Davis David∗, Samba Ngom∗, Tosin Adewumi24∗,  
Paul Rayson20, Mofetoluwa Adeyemi∗, Gerald Muriuki14, Emmanuel Anebi∗,  
Chiamaka Chukwuneke20, Nkiruka Odu25, Eric Peter Wairagala14,  
Samuel Oyerinde∗, Clemencia Siro∗, Tobius Saul Bateesa14, Temilola Oloyede∗,  
Yvonne Wambui∗, Victor Akinode∗, Deborah Nabagereka14, Maurice Katusiime14,  
Ayodele Awokoya26∗, Mouhamadane MBOUP∗, Dibora Gebreyohannes∗, Henok Tilaye∗,  
Kelechi Nwaike∗, Degaga Wolde∗, Abdoulaye Faye∗, Blessing Sibanda27∗,  
Orevaoghene Ahia28∗, Bonaventure F. P. Dossou29∗, Kelechi Ogueji30∗,  
Thierno Ibrahima DIOP∗, Abdoulaye Diallo∗, Adewale Akinfaderin∗,  
Tendai Marengereke∗, and Salomey Osei10∗  
∗Masakhane NLP, 1Spoken Language Systems Group (LSV), Saarland University, Germany  
2Retro Rabbit, 3Language Technologies Institute, Carnegie Mellon University  
4ProQuest, 5Google Research, 6Brandeis University, 8DeepMind, 9Duolingo  
7Graduate School of Systems and Information Engineering, University of Tsukuba, Japan.  
10African Institute for Mathematical Sciences (AIMS­AMMI), 11University of Porto  
12Bayero University, Kano, 13Technical University of Munich, Germany  
14Makerere University, Kampala, Uganda,15 African Leadership University, Rwanda  
16University of Lagos, Nigeria, 17Max Planck Institute for Informatics, Germany.  
18LT Group, Universität Hamburg, 19University of Chinese Academy of Science, China  
20Lancaster University, 21University of Electronic Science and Technology of China, China.  
22United States International University ­ Africa (USIU­A), Kenya. 23Niger­Volta LTI  
24Luleå University of Technology, 25African University of Science and Technology, Abuja  
26University of Ibadan, Nigeria, 27Namibia University of Science and Technology  
28Instadeep, 29Jacobs University Bremen, Germany, 30University of Waterloo

## Résumé

Nous faisons un pas vers la résolution de la sous-représentation du continent africain dans la recherche en TAL en rassemblant différents acteurs pour créer le premier grand jeu de données public, de haute qualité, pour la reconnaissance d'entités nommées (NER) dans dix langues africaines. Nous détaillons les caractéristiques de ces langues pour aider les chercheurs et les praticiens à mieux comprendre les défis qu'elles posent pour les tâches de NER. Nous analysons nos jeux de données et menons une évaluation empirique approfondie des méthodes de l'état de l'art dans les contextes d'apprentissage supervisé et par transfert. Enfin, nous publions les données, le code et les modèles pour inspirer de futures recherches sur le TAL africain.

## 1 Introduction

L'Afrique compte plus de 2 000 langues parlées (Eberhard et al., 2020) ; cependant, ces langues sont à peine représentées dans les jeux de données, la recherche et les outils existants en traitement automatique des langues (TAL) (Martinus et Abbott, 2019). ∀ et al. (2020) examinent les raisons de ces disparités en étudiant comment le TAL pour les langues peu dotées est limité par plusieurs facteurs sociétaux. L'un de ces facteurs est la diversité géographique et linguistique des chercheurs en TAL. Par exemple, parmi les 2 695 affiliations des auteurs dont les travaux ont été publiés lors des cinq grands congrès de TAL en 2019, seules cinq provenaient d'institutions africaines (Caines, 2019). Inversement, de nombreuses tâches de TAL telles que la traduction automatique, la classification de textes, l'étiquetage morpho-syntaxique et la reconnaissance d'entités nommées bénéficieraient de la connaissance des locuteurs natifs impliqués dans le développement des jeux de données et des modèles.

Dans ce travail, nous nous concentrons sur la reconnaissance d'entités nommées (NER) — l'une des tâches les plus impactantes en TAL (Sang et De Meulder, 2003; Lample et al., 2016). Le NER est une tâche importante d'extraction d'information et un composant essentiel de nombreux produits, notamment les correcteurs orthographiques, la localisation des systèmes de voix et de dialogue, et les agents conversationnels. Elle permet également d'identifier les noms, lieux et organisations africains pour la recherche d'informations. Les langues africaines sont sous-représentées dans cette tâche cruciale en raison du manque de jeux de données, de résultats reproductibles et de chercheurs qui comprennent les défis que ces langues présentent pour le NER.

Dans cet article, nous faisons un premier pas vers l'amélioration de la représentation des langues africaines pour la tâche de NER, en apportant les contributions suivantes :

(i) Nous réunissons des locuteurs de langues, des conservateurs d’ensembles de données, des praticiens du TALN et des experts en évaluation pour relever les défis auxquels est confronté le NER pour les langues africaines. En nous appuyant sur la disponibilité de corpus d'actualités en ligne et d'annotateurs pour ces langues, nous élaborons des jeux de données NER, des modèles et une évaluation couvrant dix langues africaines largement parlées.

(ii) Nous constituons des jeux de données NER à partir de sources locales afin de garantir la pertinence des recherches futures pour les locuteurs natifs des langues respectives.

(iii) Nous entraînons et évaluons de multiples modèles NER pour les dix langues. Nos expériences donnent un aperçu du transfert entre les langues et mettent en évidence les défis ouverts.

(iv) Nous publions les jeux de données, le code et les modèles pour faciliter les futures recherches sur les défis spécifiques soulevés par la NER pour les langues africaines.

## 2 Travaux connexes

Jeux de données NER africains Le NER est une tâche d'étiquetage de séquences bien étudiée (Yadav and Bethard, 2018) et a fait l'objet de nombreuses tâches partagées dans différentes langues (Tjong Kim Sang, 2002; Tjong Kim Sang and De Meulder, 2003; Sangal et al., 2008; Shaalan, 2014; Benikova et al., 2014). Toutefois, la plupart des jeux de données disponibles sont dans des langues bien dotées. Bien qu'il y ait eu des efforts pour créer des jeux de données NER pour les langues moins dotées en ressources, comme le corpus WikiAnn (Pan et al., 2017) couvrant 282 langues, ces jeux de données consistent en des étiquettes « silver standard » créées en transférant des annotations de l'anglais vers d'autres langues par le biais de liens interlingues dans les bases de connaissances. Comme les données du corpus WikiAnn proviennent de Wikipédia, elles incluent certaines langues africaines ; bien que la plupart comportent moins de 10k jetons.

D'autres jeux de données NER pour les langues africaines incluent SADiLaR (Eiselen, 2016) pour dix langues sud-africaines basées sur des données gouvernementales, ainsi que de petits corpus de moins de 2K phrases pour le yorùbá (Alabi et al., 2020) et le hausa (Hedderich et al., 2020). De plus, les paquets linguistiques LORELEI (Strassel et Tracey, 2016) incluent certaines langues africaines (yorùbá, hausa, amharique, somali, twi, swahili, wolof, kinyarwanda et zoulou), mais ne sont pas disponibles publiquement.

Les modèles d'étiquetage de séquences populaires pour la NER incluent le CRF (Lafferty et al., 2001), le CNN-BiLSTM (Chiu et Nichols, 2016), le BiLSTM-CRF (Huang et al., 2015), et le CNN-BiLSTM-CRF (Ma et Hovy, 2016). Le CRF traditionnel utilise des caractéristiques artisanales telles que les étiquettes de catégorie grammaticale, les mots contextuels et la capitalisation des mots. Les modèles neuronaux de NER, quant à eux, sont initialisés avec des plongements lexicaux comme Word2Vec (Mikolov et al., 2013), GloVe (Pennington et al., 2014) et FastText (Bojanowski et al., 2017). Plus récemment, des modèles de langage pré-entraînés tels que BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019) et LUKE (Yamada et al., 2020) ont été appliqués pour produire des résultats état de l'art pour la tâche NER. Les variantes multilingues de ces modèles, comme mBERT et XLM-RoBERTa (Conneau et al., 2020), permettent d'entraîner des modèles NER pour plusieurs langues en utilisant l'apprentissage par transfert. Des paramètres spécifiques à la langue et une adaptation aux données non étiquetées de la langue cible ont apporté des gains supplémentaires (Pfeiffer et al., 2020a,b).

## 3 Langues étudiées

Le tableau 1 donne un aperçu des langues considérées dans ce travail, de leur famille de langues, du nombre de locuteurs et des régions d'Afrique où elles sont parlées. Nous avons choisi de nous concentrer sur ces langues en raison de la disponibilité de corpus de nouvelles en ligne, d'annotateurs, et surtout parce qu'il s'agit de langues africaines natives largement parlées. La région comme la famille de langues peuvent indiquer une notion de proximité pour la NER, soit en raison de caractéristiques linguistiques partagées au sein de cette famille, soit parce que les sources de données couvrent un ensemble commun d'entités localement pertinentes. Nous mettons en évidence les spécificités de chaque langue pour illustrer la diversité de cette sélection de langues dans la section 3.1, puis nous présentons les différences entre les entités nommées à travers ces langues dans la section 3.2.

p03-01.png

Tableau 1 : Langue, famille, nombre de locuteurs (Eberhard et al., 2020) et régions en Afrique.

## 3.1 Caractéristiques des langues

L'amharique (amh) utilise l'écriture Fidel composée de 33 scripts de base (ሀ (hä) ለ (lä) መ (mä) ሠ (šä)...), chacun d'eux avec au moins 7 séquences de voyelles (telles que ሀ (hä) ሁ (hu) ሂ (hī) ሃ (ha) ሄ (hē) ህ (hi) ሆ (ho)). Il en résulte plus de 231 caractères ou Fidels. Les chiffres et les signes de ponctuation sont également représentés de manière unique avec des Fidels spécifiques (፩ (1), ፪ (2),... et ። (.),!(!), ፤ (;),).

Le haoussa (hau) comporte 23-25 consonnes, selon le dialecte, et cinq voyelles courtes et cinq longues. Le haoussa possède des consonnes phonémiques labialisées, comme dans /gw/ par exemple 'agwagwa.' Comme on le trouve dans certaines langues africaines, les consonnes implosives existent aussi en haoussa, par exemple 'b, 'd, etc. comme dans 'barna'. De même, l'approximante haoussa 'r' se réalise de deux manières distinctes : roulée et vibrante, comme dans 'rai' et 'ra'ayi', respectivement.

L'igbo (ibo) est une langue agglutinante, avec de nombreux suffixes et préfixes fréquents (Emenanjo, 1978). Un seul radical peut produire de nombreuses formes de mots par l'ajout d'affixes qui étendent son sens original (Onyenwe et Hepple, 2016). L'igbo est également une langue tonale, avec deux tons distinctifs (haut et bas) et un ton haut abaissé dans certains cas. L'alphabet se compose de 28 consonnes et de 8 voyelles (A, E, I, Ị, O, Ọ, U, Ụ). En plus des lettres latines (sauf c), l'igbo contient les digrammes suivants : (ch, gb, gh, gw, kp, kw, nw, ny, sh).

Le kinyarwanda (kin) utilise 24 caractères latins avec 5 voyelles similaires à l'anglais et 19 consonnes, à l'exclusion de q et x. De plus, le kinyarwanda possède 74 consonnes complexes supplémentaires (telles que mb, mpw et njyw). (Government, 2014) C'est une langue tonale avec trois tons : bas (pas de diacritique), haut (signalé par « / ») et descendant (signalé par « ^ »). L'ordre des mots par défaut est Sujet-Verbe-Objet.

Le luganda (lug) est une langue tonale avec un ordre des mots sujet-verbe-objet. L'alphabet luganda est composé de 24 lettres qui comprennent 17 consonnes (p, v, f, m, d, t, l, r, n, z, s, j, c, g), 5 sons vocaliques représentés par les cinq symboles alphabétiques (a, e, i, o, u) et 2 semi-voyelles (w, y). Il a aussi une consonne spéciale ng′.

Le luo (luo) est une langue tonale avec 4 tons (haut, bas, descendant, montant) bien que la tonalité ne soit pas marquée dans l'orthographe. Il comporte 26 consonnes latines sans les lettres latines (c, q, v, x et z) et des consonnes supplémentaires (ch, dh, mb, nd, ng', ng, ny, nj, th, sh). Il y a neuf voyelles (a, e, i, o, u, ɐ, ɛ, ɔ, ʊ) qui sont principalement distinguées par l'harmonie de la racine de la langue avancée (ATR) (De Pauw et al., 2007).

Le pidgin nigérian (pcm) est une lingua franca nationale largement orale, avec une phonologie distincte de celle de l'anglais, sa langue lexificatrice. Le portugais, le français et surtout les langues autochtones forment le substrat de l'influence lexical, phonologique, syntaxique et sémantique sur le pidgin nigérian (NP). Les items lexicaux anglais absorbés par le NP sont souvent phonologiquement plus proches des langues nigérianes indigènes, notamment dans la réalisation des voyelles. En tant que langue en évolution rapide, l'orthographe du NP est en cours de codification et d'indigénisation (Offiong Mensah, 2012; Onovbiona, 2012; Ojarikre, 2013).

Le swahili (swa) est la langue la plus largement parlée sur le continent africain. Il compte 30 lettres, dont 24 lettres latines sans les caractères (q et x) et six consonnes supplémentaires (ch, dh, gh, ng', sh, th) propres à la prononciation du swahili.

Le wolof (wol) possède un alphabet similaire à celui du français. Il est composé de 29 caractères, comprenant toutes les lettres de l'alphabet français sauf H, V et Z. Il comprend également les caractères Ŋ ("ng", minuscule: ŋ) et Ñ ("gn" comme en espagnol). Les accents sont présents, mais limités en nombre (À, É, Ë, Ó). Toutefois, à la différence de nombreuses autres langues nigéro-congolaises, le wolof n'est pas une langue tonale.

p04-01.png

Tableau 2 : Exemple d'entités nommées dans différentes langues. PER, LOC et DATE sont respectivement en violet, orange et vert.

Le yorùbá (yor) possède 25 lettres latines sans les caractères latins (c, q, v, x et z) et avec des lettres supplémentaires (ẹ, gb, ṣ, ọ). Le yorùbá est une langue tonale avec trois tons : bas (« \ »), moyen (« - », optionnel) et haut (« / »). Les marques tonales et les sous-points sont appelés diacritiques et sont nécessaires à la prononciation correcte d'un mot. Le yorùbá est une langue fortement isolante et la structure de la phrase suit l'ordre sujet-verbe-objet.

## 3.2 Entités nommées

La plupart des travaux sur le NER sont centrés sur l'anglais, et il n'est pas clair dans quelle mesure les modèles existants peuvent se généraliser à d'autres langues en termes de structure de phrase ou de formes de surface. Dans l'évaluation de Hu et al. (2020) sur la généralisation interlingue pour le NER, seules deux langues africaines ont été considérées et il a été constaté que les modèles basés sur les transformeurs avaient particulièrement du mal à généraliser aux entités nommées en swahili. Pour mettre en évidence les différences entre nos langues de focus, le tableau 2 montre une phrase d'exemple en anglais, avec les entités PER, LOC et DATE codées par couleur, et les traductions correspondantes. Les caractéristiques suivantes des langues dans notre ensemble de données pourraient poser des défis pour les systèmes NER développés pour l'anglais:

L'amharique ne partage aucun chevauchement lexical avec la phrase source anglaise.

Tandis que « Zhang » est identique dans toutes les langues à écriture latine, « Kano » présente des accents en wolof et en yorùbá en raison de sa localisation.

Le script Fidel n'a pas de majuscule, ce qui pourrait entraver le transfert d'autres langues.

Igbo, Wolof et Yorùbá utilisent tous des diacritiques, qui ne sont pas présents dans l'alphabet anglais.

La forme superficielle des entités nommées (NE) est la même en anglais et en pidgin nigérian, mais il existe des différences lexicales (par exemple en termes de réalisation du temps).

Entre les 10 langues africaines, "Nigeria" s'écrit de 6 façons différentes.

Numérique "18" : Igbo, Wolof et Yorùbá écrivent leurs nombres en toutes lettres, ce qui entraîne un nombre différent de jetons pour l'étendue de l'entité.

## 4 Méthodologie des données et des annotations

Nos données ont été obtenues à partir de sources d'actualités locales, afin de garantir la pertinence du jeu de données pour les locuteurs natifs de ces régions. Le jeu de données a été annoté à l'aide de l'outil ELISA (Lin et al., 2018) par des locuteurs natifs qui viennent des mêmes régions que les sources d'information et se sont portés volontaires via la communauté Masakhane. Les annotateurs n'ont pas été rémunérés mais font tous partie des auteurs de cet article. Les annotateurs ont été entraînés sur la manière d'effectuer l'annotation NER en utilisant le guide d'annotation MUC-6. Nous avons annoté quatre types d'entités : Nom de personne (PER), Lieu (LOC), Organisation (ORG) et date et heure (DATE). Les entités annotées ont été inspirées par le corpus anglais CoNLL-2003 (Tjong Kim Sang, 2002). Nous avons remplacé l'étiquette MISC par l'étiquette DATE en suivant Alabi et al. (2020), car l'étiquette MISC peut être mal définie et provoquer des désaccords parmi les annotateurs non experts. Nous rapportons le nombre d'annotateurs ainsi que les statistiques générales des jeux de données dans le tableau 3. Pour chaque langue, nous avons divisé les données annotées en segments d'entraînement, de développement et de test, représentant respectivement 70 % des données pour l'entraînement, 10 % pour le développement et 20 % pour le test.

p05-01.png

Tableau 3: Statistiques de nos ensembles de données, y compris leur source, le nombre de phrases dans chaque division, le nombre d'annotateurs, le nombre d'entités de chaque type d'étiquette, le pourcentage de jetons qui sont des entités nommées et le nombre total de jetons.

p05-02.png

Tableau 4 : Concordance inter-juges pour nos jeux de données calculée en utilisant le kappa de Fleiss (κ) au niveau du token et de l'entité. Le désaccord de type fait référence à la proportion de tous les désaccords au niveau de l'entité, qui sont dus uniquement à une incompatibilité de type.

Un objectif clé de notre procédure d'annotation était de créer des jeux de données de haute qualité en garantissant un accord élevé entre les annotateurs. Pour atteindre des scores d'accord élevés, nous avons organisé des ateliers collaboratifs pour chaque langue, ce qui a permis aux annotateurs de discuter de tout désaccord. ELISA fournit un score F1 au niveau de l'entité ainsi qu'une interface permettant aux annotateurs de corriger leurs erreurs, ce qui facilite l'obtention de scores de concordance inter-juges compris entre 0,96 et 1,0 pour toutes les langues.

Nous rapportons les scores de concordance inter-juges dans le Tableau 4 en utilisant le Kappa de Fleiss (Fleiss, 1971) à la fois au niveau du token et de l'entité. Ce dernier considère chaque empan qu'un annotateur a proposé comme une entité. À la suite de nos ateliers, tous nos jeux de données présentent une concordance inter-juges exceptionnellement élevée. Pour le kinyarwanda, le luo, le swahili et le wolof, nous rapportons des scores de concordance inter-juges parfaits (κ = 1). Pour chacune de ces langues, deux annotateurs ont annoté chaque token et ont reçu pour instruction de discuter et de résoudre les conflits entre eux. L'annexe fournit une matrice de confusion détaillée au niveau de l'entité dans le tableau 11.

## 5 Configuration expérimentale

## 5.1 Modèles de référence NER

Pour évaluer les performances de référence sur notre jeu de données, nous expérimentons trois modèles NER populaires : CNN-BiLSTM-CRF, BERT multilingue (mBERT) et XLM-RoBERTa (XLM-R). Les deux derniers modèles sont mis en œuvre à l'aide de la boîte à outils de transformeurs HuggingFace (Wolf et al., 2019). Pour chaque langue, nous entraînons les modèles sur les données d'entraînement de la langue et les évaluons sur ses données de test.

CNN-BiLSTM-CRF Cette architecture a été proposée pour la NER par Ma et Hovy (2016). Pour chaque séquence d'entrée, nous calculons d'abord la représentation vectorielle de chaque mot en concaténant les encodages au niveau des caractères issus d'un CNN et les plongements vectoriels pour chaque mot. Suivant Rijhwani et al. (2020), nous utilisons des plongements lexicaux initialisés aléatoirement puisque nous ne disposons pas de plongements pré-entraînés de haute qualité pour toutes les langues de notre jeu de données. Notre modèle est implémenté avec la bibliothèque logicielle DyNet (Neubig et al., 2017).

mBERT Nous effectuons le réglage fin du BERT multilingue (Devlin et al., 2019) sur notre corpus NER en ajoutant une couche de classification linéaire au modèle de transformeur pré-entraîné, et l'entraînons de bout en bout. mBERT a été entraîné sur 104 langues, dont seulement deux langues africaines : le swahili et le yorùbá. Nous utilisons le modèle mBERT-base cased avec des blocs transformeurs de 12 couches consistant en une taille cachée de 768 et 110M de paramètres.

XLM-R (Conneau et al., 2020) a été entraîné sur 100 langues, y compris l'amharique, le haoussa et le swahili. Les principales différences entre XLM-R et mBERT sont (1) XLM-R a été entraîné sur Common Crawl tandis que mBERT a été entraîné sur Wikipédia ; (2) XLM-R est basé sur RoBERTa, qui est entraîné avec un objectif de modèle de langage masqué (MLM) tandis que mBERT a en outre été entraîné avec un objectif de prédiction de phrase suivante. Nous utilisons les modèles XLM-R base et large pour les modèles de référence. Le modèle XLM-R-base composé de 12 couches, avec une taille cachée de 768 et 270M de paramètres. En revanche, le XLM-R-large a 24 couches, avec une taille cachée de 1024 et 550M paramètres.

MeanE-BiLSTM Il s'agit d'un modèle BiLSTM simple avec un classifieur linéaire supplémentaire. Pour chaque séquence d'entrée, nous extrayons d'abord un plongement de phrase du modèle de langage mBERT ou XLM-R (LM) avant de le passer dans le modèle BiLSTM. Suivant Reimers et Gurevych (2019), nous utilisons la moyenne des plongements de sortie des 12 couches du LM (c.-à-d. MeanE). Cela a été démontré comme fournissant de meilleures représentations de phrase que le plongement du token [CLS] utilisé pour l'ajustement fin de mBERT et XLM-R.

BERT de langue Les modèles mBERT et XLM-R ne prennent en charge respectivement que deux et trois des langues à l'étude. Une approche efficace pour adapter les modèles de transformeurs pré-entraînés à de nouveaux domaines est l'« ajustement fin adaptatif au domaine » (Howard et Ruder, 2018; Gururangan et al., 2020) — ajustement fin sur des données non étiquetées dans le nouveau domaine, qui fonctionne également très bien lors de l'adaptation à une nouvelle langue (Pfeiffer et al., 2020a; Alabi et al., 2020). Pour chacune des langues africaines, nous avons effectué un ajustement fin adaptatif à la langue sur des corpus non étiquetés disponibles, principalement issus de JW300 (Agić et Vulić, 2019), de sources d'information autochtones et des corpus Common Crawl de XLM-R (Conneau et al., 2020). L'annexe fournit les détails des corpus non étiquetés dans le Tableau 10. Cette approche est très utile pour les langues dont les systèmes d'écriture ne sont pas pris en charge par les modèles de transformeurs multilingues, comme l'amharique, où nous remplaçons le vocabulaire de mBERT par un vocabulaire amharique avant d'effectuer un ajustement fin adaptatif à la langue, de manière similaire à Alabi et al. (2020).

## 5.2 Amélioration des modèles de base

Dans cette section, nous examinons les techniques permettant d'améliorer les modèles de référence, telles que l'utilisation de nomenclatures, l'apprentissage par transfert à partir d'autres domaines et langues, et l'agrégation des jeux de données NER par régions. Pour ces expériences, nous nous concentrons sur les catégories PER, ORG et LOC, car les nomenclatures de Wikipedia ne contiennent pas d'entités DATE et certains domaines sources et langues que nous transférons ne possèdent pas l'annotation DATE. Nous appliquons ces modifications au modèle XLM-R car il surpasse généralement mBERT dans nos expérimentations (voir Section 6).

## 5.2.1 Répertoires géographiques pour NER

Les nomenclatures géographiques sont des listes d'entités nommées recueillies à partir de ressources créées manuellement telles que GeoNames ou Wikipedia. Avant l'adoption généralisée des réseaux de neurones artificiels, les méthodes NER utilisaient des caractéristiques basées sur des nomenclatures pour améliorer les performances (Ratinov et Roth, 2009). Ces caractéristiques sont créées pour chaque n-gramme dans le jeu de données et sont généralement à valeur binaire, indiquant si ce n-gramme est présent dans le répertoire.

Récemment, Rijhwani et al. (2020) ont montré que l'augmentation du modèle neuronal CNN‑BiLSTM‑CRF avec des caractéristiques de répertoire géographique peut améliorer les performances de NER pour les langues peu dotées. Nous menons des expériences similaires sur les langues de notre jeu de données, en utilisant des listes d'entités de Wikipédia comme nomenclatures. Pour le luo et le pidgin nigérian, qui n'ont pas leur propre Wikipédia, nous utilisons des listes d'entités de Wikipédia en anglais.

## 5.2.2 Apprentissage par transfert

Ici, nous nous concentrons sur le transfert interdomaine de Wikipédia vers le domaine des nouvelles, et sur le transfert interlingue des jeux de données NER en anglais et en swahili vers les autres langues de notre jeu de données.

Adaptation de domaine à partir de WikiAnn Nous utilisons le corpus WikiAnn (Pan et al., 2017), qui est disponible pour cinq des langues de notre ensemble de données : l'amharique, l'igbo, le kinyarwanda, le swahili et le yorùbá. Pour chaque langue, le corpus contient 100 phrases dans chacune des divisions d'entraînement, de développement et de test, sauf pour le swahili, qui contient 1K phrases dans chaque division. Pour chaque langue, nous nous entraînons sur l'ensemble d'entraînement WikiAnn correspondant et, soit nous effectuons un transfert zero-shot vers notre ensemble de test respectif, soit nous procédons à un réglage fin supplémentaire sur nos données d'entraînement.

Transfert interlingue Pour l'entraînement des modèles de transfert interlingue, nous utilisons le jeu de données NER CoNLL-2003 5 en anglais avec plus de 14K phrases d'entraînement et notre corpus annoté. La raison d'utiliser CoNLL-2003 est qu'il appartient au même domaine journalistique que notre corpus annoté. Nous utilisons également les langues qui sont prises en charge par le modèle XLMR et qui sont largement parlées en Afrique de l'Est et de l'Ouest, comme le swahili et le haoussa. Il a été démontré que le corpus anglais se transfère très bien vers les langues peu dotées (Hedderich et al., 2020; Lauscher et al., 2020). Nous nous entraînons d'abord soit sur les données anglaises de CoNLL-2003, soit sur nos données d'entraînement en swahili, haoussa ou pidgin nigérian avant de tester sur les langues africaines cibles.

## 5.3 Agrégation des langues par régions

Comme illustré précédemment dans le tableau 2, plusieurs entités ont la même forme dans différentes langues alors que certaines entités peuvent être plus courantes dans la région où la langue est parlée. Pour étudier les performances des modèles NER à travers les zones géographiques, nous combinons les langues en fonction de la région d'Afrique dans laquelle elles sont parlées (voir Tableau 1) : (1) région Est avec le kinyarwanda, le luganda, le luo et le swahili ; (2) région Ouest avec les langues haoussa, igbo, pidgin nigérian, wolof et yorùbá, (3) régions Est et Ouest — toutes les langues sauf l'amharique en raison de son système d'écriture distinct.

## 6 Résultats

## 6.1 Modèles de référence

Le tableau 5 donne le score F1 obtenu par les modèles CNN-BiLSTM-CRF, mBERT et XLM-R sur les ensembles de test des dix langues africaines lors de l'entraînement sur nos données d'entraînement dans la langue elle-même. Nous indiquons en outre si la langue est prise en charge par les modèles de langage pré-entraînés (✓). Le pourcentage d'entités qui sont hors vocabulaire (OOV ; entités dans l'ensemble de test qui ne sont pas présentes dans l'ensemble d'entraînement) est également rapporté aux côtés des résultats des modèles de référence. En général, les jeux de données avec un plus grand nombre d'entités OOV ont une performance plus faible avec le modèle CNN-BiLSTM-CRF, tandis que ceux avec des taux OOV plus faibles (Hausa, Igbo, Swahili) ont une performance plus élevée. Nous constatons que le modèle CNN-BiLSTM-CRF est moins performant que l'ajustement fin de bout en bout des modèles mBERT et XLMR (FTune). Nous nous attendons à ce que la performance soit meilleure (par exemple, pour l'amharique et le pidgin nigérian avec une différence de plus de 18 points de F1) lors de l'utilisation de plongements lexicaux pré-entraînés pour l'initialisation du modèle BiLSTM plutôt qu'une initialisation aléatoire (nous laissons cela pour des travaux futurs comme discuté dans la Section 7).

Il est intéressant de constater que les modèles de langage pré-entraînés (PLMs) ont des performances raisonnables même sur des langues sur lesquelles ils n'ont pas été entraînés, comme l'igbo, le kinyarwanda, le luganda, le luo et le wolof. Cependant, les langues prises en charge par le PLM tendent à avoir de meilleures performances globalement. Nous observons que les modèles XLM-R-base affinés ont des performances significativement meilleures sur cinq langues ; deux de ces langues (l'amharique et le swahili) sont supportées par le XLM-R pré-entraîné. De même, l'ajustement fin de mBERT donne de meilleures performances pour le Yorùbá puisque cette langue fait partie du corpus d'entraînement du PLM. Bien que mBERT soit entraîné sur le swahili, XLM-R-base affiche de meilleures performances. Cette observation est cohérente avec Hu et al. (2020) et pourrait s'expliquer par le fait que XLM-R est entraîné sur plus de texte en swahili (Common Crawl avec 275M tokens) tandis que mBERT est entraîné sur un corpus plus petit issu de Wikipedia (6M tokens).

Une autre observation est que mBERT a tendance à avoir de meilleures performances pour les langues nigéro-congolaises non bantoues, c'est-à-dire l'igbo, le wolof et le yorùbá, tandis que XLM-R-base fonctionne mieux pour les langues afro-asiatiques (c'est-à-dire l'amharique et le haoussa), les langues nilo-sahariennes (c'est-à-dire le luo) et les langues bantoues comme le kinyarwanda et le swahili. Nous notons également que le système d'écriture est l'un des principaux facteurs influençant le transfert de connaissances dans les PLM en ce qui concerne les langues sur lesquelles ils n'ont pas été entraînés. Par exemple, mBERT obtient un score F1 de 0,0 sur l'amharique parce qu'il n'a pas rencontré ce système d'écriture pendant le pré-entraînement. En général, nous trouvons que le XLM-R-large affiné (avec 550M paramètres) est meilleur que le XLM-R-base (avec 270M paramètres) et le mBERT (avec 110 paramètres) dans presque toutes les langues. Cependant, les modèles mBERT obtiennent des performances légèrement meilleures pour l'igbo, le luo et le yorùbá bien qu'ils aient moins de paramètres.

p08-01.png

Tableau 5 : Comparaison des modèles NER, montrant le score F1 sur les ensembles de test après 50 époques, en moyenne sur 5 exécutions. Ce résultat concerne les 4 étiquettes du jeu de données : PER, ORG, LOC, DATE. Le texte en gras indique le score le plus élevé (en cas d'égalité, s'il se situe dans la plage de SE). mBERT et XLM-R sont entraînés de deux manières (1) MeanE : les plongements de sortie moyens des 12 couches LM sont utilisés pour initialiser BiLSTM + un classifieur linéaire, et (2) FTune : le LM est ajusté finement de bout en bout avec un classifieur linéaire. Lang. BERT et Lang XLM-R (base) sont des modèles ajustés finement après un ajustement fin adaptatif de la langue.

p08-02.png

Tableau 6 : Amélioration des modèles NER à l’aide des nomenclatures géographiques. Le résultat ne concerne que 3 balises : PER, ORG et LOC. Les modèles ont été entraînés pour 50 époques. Le résultat est une moyenne sur 5 exécutions.

Nous analysons en outre les capacités de transfert de mBERT et XLM-R en extrayant des plongements de phrases des LMs pour entraîner un modèle BiLSTM (MeanE-BiLSTM) au lieu de procéder à un ajustement fin de bout en bout. Le tableau 5 montre que les langues non prises en charge par mBERT ou XLM-R ont généralement des performances inférieures à celles du modèle CNN-BiLSTM-CRF (malgré une initialisation aléatoire), à l'exception du kin. De plus, les plongements de phrases extraits de mBERT conduisent souvent à de meilleures performances que XLM‑R pour les langues qu'ils ne prennent pas en charge tous les deux (comme ibo, kin, lug, luo et wol).

Enfin, nous entraînons des modèles NER en utilisant des modèles BERT linguistiques qui ont été adaptés à chacune des langues africaines via un ajustement fin spécifique à la langue sur du texte non étiqueté. Dans tous les cas, l'ajustement fin des modèles BERT et XLM‑R par langue permet une amélioration de 1 à 7 % du score F1 par rapport à l'ajustement fin de mBERT‑base et de XLM‑R‑base, respectivement. Cette approche reste efficace pour les corpus de pré-entraînement de petite taille à condition qu'ils soient de bonne qualité. Par exemple, le corpus monolingue wolof, qui contient moins de 50K phrases (voir le tableau 10 en annexe), améliore tout de même les performances de plus de 4 % F1. De plus, nous obtenons une amélioration de plus de 60 % des performances pour le BERT amharique car mBERT ne reconnaît pas le système d'écriture amharique.

## 6.2 Évaluation des caractéristiques du répertoire d'entités

Le Tableau 6 montre les performances du modèle CNN-BiLSTM-CRF avec l'ajout des caractéristiques de répertoire d'entités, comme décrit dans la Section 5.2.1.

p09-01.png

Tableau 7 : Résultat de l'apprentissage par transfert (c.-à-d. score F1). 3 étiquettes : PER, ORG & LOC. WikiAnn, eng-CoNLL et les jeux de données annotées sont entraînés pendant 50 époques. L'ajustement fin ne dure que 10 époques. Les résultats sont moyennés sur 5 exécutions et la moyenne totale (avg) est calculée sur les langues ibo, kin, lug, luo, wol et yor. Le score F1 global le plus élevé est en gras, et le meilleur score F1 en configuration zero-shot est indiqué par un astérisque (*).

p09-02.png

Tableau 8 : Score F1 moyen par entité nommée pour la NER en zero-shot utilisant le modèle XLM-R. La moyenne est calculée sur les langues ibo, kin, lug, luo, wol, yor.

En moyenne, le modèle qui utilise les caractéristiques du répertoire d'entités fonctionne mieux que la référence. En général, les langues avec de plus grandes nomenclatures, telles que le swahili (16K entités dans la nomenclature) et le pidgin nigérian (pour lequel nous utilisons une nomenclature anglaise avec 2M entités), connaissent une plus grande amélioration de performance que celles avec moins d'entrées de nomenclature, telles que l'amharique et le luganda (2K et 500 entités de nomenclature respectivement). Cela indique qu'il est important de disposer de répertoires d'entités à couverture élevée pour que le modèle puisse tirer parti des caractéristiques du répertoire d'entités.

## 6.3 Expériences d'apprentissage par transfert

Le tableau 7 montre le résultat pour les différentes approches d'apprentissage par transfert, que nous discutons individuellement dans les sections suivantes. Nous utilisons le modèle XLM-R-base pour toutes les expériences de cette sous-section, car la différence de performance si nous utilisons XLM-R-large est faible (<2%) comme le montre le Tableau 5 et car il est plus rapide à entraîner.

## 6.3.1 Transfert interdomaine

Nous évaluons le transfert inter-domaines de Wikipédia vers le domaine des actualités pour les cinq langues disponibles dans le jeu de données WikiAnn (Pan et al., 2017). Dans le paramétrage zero-shot, le score F1 NER est faible : moins de 40 score F1 pour toutes les langues, le kinyarwanda et le yorùbá ayant moins de 10 score F1. Cela est probablement dû au nombre de phrases d'entraînement présentes dans WikiAnn : il n'y a que 100 phrases dans les jeux de données de l'amharique, de l'igbo, du kinyarwanda et du yorùbá. Bien que le corpus swahili comporte 1 000 phrases, le score F1 de 35 montre que le transfert n'est pas très efficace. En général, le transfert interdomaine est un problème difficile, et il l'est encore plus lorsque le nombre d'exemples d'entraînement du domaine source est faible. L'ajustement fin sur les données NER de nouvelles du domaine n'améliore pas les résultats par rapport à la référence (XLM-R-base).

## 6.3.2 Transfert interlingue

Zero-shot Dans le cadre du zero-shot, nous avons évalué des modèles NER entraînés sur le jeu de données anglais eng-CoNLL03 et sur les corpus annotés en pidgin nigérian (pcm), swahili (swa) et hausa (hau). Nous avons exclu l'entité MISC dans le corpus eng-CoNLL03 parce qu'elle est absente de nos jeux de données cibles. Le tableau 7 montre le résultat de la performance de transfert (zero-shot). Nous observons que plus les langues source et cible sont géographiquement proches, meilleure est la performance. Le modèle pcm (entraîné sur seulement 2K phrases) obtient des performances de transfert similaires à celles du modèle eng-CoNLL03 (entraîné sur 14K phrases). swa obtient de meilleurs résultats que pcm et eng-CoNLL03 avec une amélioration de plus de 14 points de F1 en moyenne. Nous avons constaté que, en moyenne, le transfert à partir du haoussa fournissait la meilleure F1, avec une amélioration de plus de 16 % et 1 % par rapport à l'utilisation des données eng-CoNLL et swa respectivement. L'analyse par entité dans le Tableau 8 montre que les plus grandes améliorations sont obtenues pour ORG. Les données pcm étaient plus efficaces pour le transfert vers LOC et ORG, tandis que swa et hau ont mieux performé lors du transfert vers PER. En général, le transfert zero-shot est le plus efficace lors du transfert depuis le haoussa et le swahili.

p10-01.png

Tableau 9 : Score F1 pour deux variétés d'entités difficiles à identifier : les entités de fréquence zéro qui n'apparaissent pas dans le corpus d'entraînement, et les entités plus longues de quatre mots ou plus.

Ajustement fin Nous utilisons le corpus de la langue cible pour effectuer l'ajustement fin des modèles NER précédemment entraînés sur eng-CoNLL, pcm et swa. En moyenne, on n'observe qu'une faible amélioration par rapport au modèle de base XLM-R. En particulier, nous observons une amélioration significative pour le haoussa, l'igbo, le kinyarwanda, le pidgin nigérian, le wolof et le yorùbá en utilisant soit swa soit hau comme modèle NER source.

## 6.4 Influence régionale sur la NER

Nous évaluons si la combinaison de différents jeux de données d'entraînement par région affecte les performances pour les langues individuelles. Le tableau 7 montre que toutes les langues parlées en Afrique de l'Ouest (ibo, wol, pcm, yor) à l'exception du hau ont des performances légèrement meilleures (0,1–2,6 F1) lorsque nous nous entraînons sur leurs données d'entraînement combinées. Toutefois, pour les langues d'Afrique de l'Est, le score F1 ne s'est amélioré (0,8–2,3 F1) que pour trois langues (kin, lug, luo). L'entraînement du modèle NER sur les neuf langues conduit à de meilleures performances sur toutes les langues sauf le swahili. En moyenne sur six langues (ibo, kin, lug, luo, wol, yor), la performance s'améliore de 1,6 F1.

## 6.5 Analyse des erreurs

Enfin, pour mieux comprendre les types d'entités qui ont été correctement identifiées et celles qui ont été manquées, nous avons effectué une analyse fine de nos méthodes de référence mBERT et XLM-R en utilisant la méthode de Fu et al. (2020), avec les résultats présentés dans le tableau 9. Plus spécifiquement, nous avons constaté que dans toutes les langues, les entités qui n'étaient pas contenues dans les données d'entraînement (entités à fréquence zéro) et les entités composées de plus de trois mots (entités longues) étaient particulièrement difficiles dans toutes les langues ; par rapport au score F1 sur toutes les entités, les scores ont chuté d'environ 5 points lorsqu'ils ont été évalués sur des entités à fréquence zéro, et d'environ 20 points lorsqu'ils ont été évalués sur des entités longues. Les travaux futurs sur la NER peu dotée ou l'apprentissage de représentations interlingues peuvent encore améliorer ces cas difficiles.

## 7 Conclusion et travaux futurs

Nous abordons la tâche de NER pour les langues africaines en réunissant diverses parties prenantes pour créer un jeu de données NER de haute qualité pour dix langues africaines. Nous évaluons de multiples modèles NER de l'état de l'art et établissons des références solides. Nous avons publié l'un de nos meilleurs modèles, capable de reconnaître les entités nommées dans dix langues africaines, sur le HuggingFace Model Hub. Nous étudions également le transfert interdomaine avec des expériences sur cinq langues avec le jeu de données WikiAnn, ainsi que le transfert interlingue pour la NER à faibles ressources en utilisant le jeu de données anglais CoNLL-2003 et d'autres langues prises en charge par XLM-R. À l'avenir, nous prévoyons d'utiliser des plongements lexicaux préentraînés tels que GloVe (Pennington et al., 2014) et fastText (Bojanowski et al., 2017) au lieu d'une initialisation aléatoire pour le CNN-BiLSTM-CRF, d'augmenter le nombre de phrases annotées par langue et d'étendre le jeu de données à davantage de langues africaines.

## Remerciements

Nous tenons à remercier Heng Ji et Ying Lin d'avoir fourni l'outil ELISA NER utilisé pour l'annotation. Nous remercions également la chaire des systèmes de langage parlé, Dietrich Klakow à l'université de la Sarre, pour avoir fourni des ressources GPU pour l'entraînement des modèles. Nous remercions Adhi Kuncoro et les relecteurs anonymes pour leurs retours utiles sur une version préliminaire de cet article. David Adelani reconnaît le soutien du projet COMPRISE financé par l'UE dans le cadre du programme H2020, en vertu de l'accord de subvention n° 3081705. Enfin, nous remercions Mohamed Ahmed pour la relecture de la version préliminaire.

## Notes

1 https://git.io/masakhane-ner

2 Bien que la phrase originale soit de BBC Pidgin https://www.bbc.com/pidgin/tori-51702073

3 https://www.masakhane.io

4 https://cs.nyu.edu/~grishman/muc6.html

5 Nous avons également essayé OntoNotes 5.0 en combinant FAC et ORG en « ORG », GPE et LOC en « LOC » et les autres en « O » sauf « PER », mais cela a donné une performance inférieure en transfert zero-shot (19,38 F1), tandis que CoNLL-2003 a donné 37,15 F1.

6 https://github.com/mayhewsw/multilingual-data-stats

7 https://huggingface.co/Davlan/xlm-roberta-large-masakhaner

8 https://opus.nlpl.eu/

9 http://data.statmt.org/cc-100/

10 https://huggingface.co/Davlan

## Références

D. Adelani, Dana Ruiter, J. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and C. España-Bonet. 2021. MENYO-20k: A Multi-domain English-Yorùbá Corpus for Machine Translation and Domain Adaptation. ArXiv, abs/2103.08647.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Darina Benikova, Chris Biemann, and Marc Reznicek. 2014. NoSta-D named entity annotation for German: Guidelines and dataset. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC'14), pages 2524–2531, Reykjavik, Iceland. European Language Resources Association (ELRA).

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146.

Andrew Caines. 2019. The geographic diversity of NLP conferences.

Jason P.C. Chiu and Eric Nichols. 2016. Named entity recognition with bidirectional LSTM-CNNs. Transactions of the Association for Computational Linguistics, 4:357–370.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Guy De Pauw, Peter W Wagacha, and Dorothy Atieno Abade. 2007. Unsupervised induction of Dholuo word classes using maximum entropy learning. Proceedings of the First International Computer Science and ICT Conference, page 8.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), Minneapolis, Minnesota. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition.

Roald Eiselen. 2016. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348, Portorož, Slovenia. European Language Resources Association (ELRA).

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020), pages 5960–5969, Online. Association for Computational Linguistics.

Nolue Emenanjo. 1978. Elements of Modern Igbo Grammar - a descriptive approach. Oxford University Press, Ibadan, Nigeria.

Ignatius Ezeani, Paul Rayson, I. Onyenwe, C. Uchechukwu, and M. Hepple. 2020. Igboenglish machine translation: An evaluation benchmark. ArXiv, abs/2004.00648.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378.

∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online.

Jinlan Fu, Pengfei Liu, and Graham Neubig. 2020. Interpretable multi-dataset evaluation for named entity recognition. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6058–6069, Online. Association for Computational Linguistics.

Rwanda Government. 2014. Official gazette number 41 bis of 13/10/2014.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Michael A. Hedderich, David Adelani, Dawei Zhu, Jesujoba Alabi, Udia Markus, and Dietrich Klakow. 2020. Transfer learning and distant supervision for multilingual transformer models: A study on African languages. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2580–2591, Online. Association for Computational Linguistics.

Jeremy Howard and Sebastian Ruder. 2018. Universal Language Model Fine-tuning for Text Classification. In Proceedings of ACL 2018.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A Massively Multilingual Multi-task Benchmark for Evaluating Cross-lingual Generalization. In Proceedings of ICML 2020.

Zhiheng Huang, W. Xu, and Kailiang Yu. 2015. Bidirectional LSTM-CRF Models for Sequence Tagging. ArXiv, abs/1508.01991.

John D. Lafferty, Andrew McCallum, and Fernando C. N. Pereira. 2001. Conditional random fields: Probabilistic models for segmenting and labeling sequence data. In Proceedings of the Eighteenth International Conference on Machine Learning, ICML '01, pages 282–289, San Francisco, CA, USA. Morgan Kaufmann Publishers Inc.

Guillaume Lample, Miguel Ballesteros, Sandeep Subramanian, Kazuya Kawakami, and Chris Dyer. 2016. Neural Architectures for Named Entity Recognition. In Proceedings of NAACL-HLT 2016.

Anne Lauscher, Vinit Ravishankar, Ivan Vulić, and Goran Glavaš. 2020. From zero to hero: On the limitations of zero-shot language transfer with multilingual Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4483–4499, Online. Association for Computational Linguistics.

Ying Lin, Cash Costello, Boliang Zhang, Di Lu, Heng Ji, James Mayfield, and Paul McNamee. 2018. Platforms for non-speakers annotating names in any language. In Proceedings of ACL 2018, System Demonstrations, pages 1–6, Melbourne, Australia. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach.

Xuezhe Ma and Eduard Hovy. 2016. End-to-end sequence labeling via bi-directional LSTM-CNNs-CRF. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1064–1074, Berlin, Germany. Association for Computational Linguistics.

Laura Martinus and Jade Z Abbott. 2019. A focus on neural machine translation for African languages. arXiv preprint arXiv:1906.05685.

MBS. 2020. Téereb Injiil: La Bible Wolof - Ancien Testament. http://biblewolof.com/.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S Corrado, and Jeff Dean. 2013. Distributed representations of words and phrases and their compositionality. In Advances in Neural Information Processing Systems, volume 26, pages 3111–3119. Curran Associates, Inc.

Graham Neubig, Chris Dyer, Y. Goldberg, A. Matthews, Waleed Ammar, Antonios Anastasopoulos, Miguel Ballesteros, David Chiang, Daniel Clothiaux, Trevor Cohn, Kevin Duh, Manaal Faruqui, Cynthia Gan, Dan Garrette, Yangfeng Ji, Lingpeng Kong, Adhiguna Kuncoro, Manish Kumar, Chaitanya Malaviya, Paul Michel, Y. Oda, M. Richardson, Naomi Saphra, Swabha Swayamdipta, and Pengcheng Yin. 2017. Dynet: The dynamic neural network toolkit. ArXiv, abs/1701.03980.

Rubungo Andre Niyongabo, Qu Hong, Julia Kreutzer, and Li Huang. 2020. KINNEWS and KIRNEWS: Benchmarking cross-lingual text classification for Kinyarwanda and Kirundi. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5507–5521, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Eyo Offiong Mensah. 2012. Grammaticalization in Nigerian Pidgin. Íkala, revista de lenguaje y cultura, 17(2):167–179.

Anthony Ojarikre. 2013. Perspectives and problems of codifying nigerian pidgin english orthography. Perspectives, 3(12).

Ijite Blessing Onovbiona. 2012. Serial verb construction in Nigerian Pidgin.

Ikechukwu E. Onyenwe and Mark Hepple. 2016. Predicting morphologically-complex unknown words in igbo. In Text, Speech, and Dialogue, pages 206–214, Cham. Springer International Publishing.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. 2017. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1946–1958, Vancouver, Canada. Association for Computational Linguistics.

Jeffrey Pennington, Richard Socher, and Christopher Manning. 2014. GloVe: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vuli, Iryna Gurevych, and Sebastian Ruder. 2020a. MAD-X: An Adapterbased Framework for Multi-task Cross-lingual Transfer. In Proceedings of EMNLP 2020.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020b. Unks everywhere: Adapting multilingual language models to new scripts. arXiv preprint arXiv:2012.15562.

Lev Ratinov and Dan Roth. 2009. Design challenges and misconceptions in named entity recognition. In Proceedings of the Thirteenth Conference on Computational Natural Language Learning (CoNLL-2009), pages 147–155, Boulder, Colorado. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. Sentencebert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Shruti Rijhwani, Shuyan Zhou, Graham Neubig, and Jaime Carbonell. 2020. Soft gazetteers for low-resource named entity recognition. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8118–8123, Online. Association for Computational Linguistics.

Erik F Sang and Fien De Meulder. 2003. Introduction to the conll-2003 shared task: Language-independent named entity recognition. In Proceedings of CoNLL 2003.

Rajeev Sangal, Dipti Misra Sharma, and Anil Kumar Singh. 2008. Proceedings of the IJCNLP-08 workshop on named entity recognition for south and south east Asian languages.

K. Shaalan. 2014. A survey of arabic named entity recognition and classification. Computational Linguistics, 40:469–510.

Stephanie Strassel and Jennifer Tracey. 2016. LORELEI language packs: Data, tools, and resources for technology development in low resource languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3273–3280, Portorož, Slovenia. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214–2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Erik F. Tjong Kim Sang. 2002. Introduction to the CoNLL-2002 shared task: Language-independent named entity recognition. In COLING-02: The 6th Conference on Natural Language Learning 2002 (CoNLL-2002).

Erik F. Tjong Kim Sang and Fien De Meulder. 2003. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pages 142–147.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, R'emi Louf, Morgan Funtowicz, and Jamie Brew. 2019. Huggingface's transformers: State-of-the-art natural language processing. ArXiv, abs/1910.03771.

Vikas Yadav and Steven Bethard. 2018. A survey on recent advances in named entity recognition from deep learning models. In Proceedings of the 27th International Conference on Computational Linguistics, pages 2145–2158, Santa Fe, New Mexico, USA. Association for Computational Linguistics.

Ikuya Yamada, Akari Asai, Hiroyuki Shindo, Hideaki Takeda, and Yuji Matsumoto. 2020. LUKE: Deep contextualized entity representations with entity-aware self-attention. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 6442–6454, Online. Association for Computational Linguistics.

p15-01.png

Tableau 10 : Corpora monolingues, leurs sources, taille et nombre de phrases

## A Annexe

## A.1 Accord entre annotateurs

Pour éclaircir davantage les rares cas où les annotateurs étaient en désaccord, nous fournissons les matrices de confusion au niveau des entités pour l'ensemble des dix langues dans le Tableau 11. La divergence la plus fréquente se situe entre les organisations et les lieux.

p15-02.png

Tableau 11 : Matrice de confusion au niveau des entités entre les annotateurs, calculée sur les dix langues.

## A.2 Hyperparamètres des modèles pour la reproductibilité

Pour l'ajustement fin de mBERT et XLM-R, nous avons utilisé les modèles de base et large avec une longueur de séquence maximale de 164 pour mBERT et de 200 pour XLM-R, une taille de lot de 32, un taux d'apprentissage de 5e-5 et un nombre d'époques de 50. Pour le modèle MeanE-BiLSTM, les hyperparamètres sont similaires à ceux de l'ajustement fin du LM, à l'exception du taux d'apprentissage que nous avons fixé à 5e-4 ; les hyperparamètres du BiLSTM sont : dimension d'entrée de 768 (car la taille du plongement de mBERT et XLM-R est de 768) dans chaque direction du LSTM, une couche cachée, taille de la couche cachée de 64 et probabilité de drop-out de 0,3 avant la dernière couche linéaire. Toutes les expériences ont été réalisées sur un seul GPU (Nvidia V100).

## A.3 Corpus monolingues pour l'ajustement fin adaptatif de la langue

Le Tableau 10 présente le corpus monolingue que nous avons utilisé pour l'ajustement fin adaptatif à la langue. Nous fournissons les détails sur la source des données et leurs tailles. Pour la plupart des langues, nous utilisons JW300 et CC-100 9. Dans certains cas, CC-Aligned (El-Kishky et al., 2020) a été utilisé, et dans ce cas, nous avons supprimé les phrases en double de CC-100. Pour l'ajustement fin du modèle de langage, nous utilisons le code HuggingFace (Wolf et al., 2019) avec un taux d'apprentissage de 5e-5. Cependant, pour le BERT amharique, nous utilisons un taux d'apprentissage plus faible de 5e-6 car le vocabulaire du BERT multilingue a été remplacé par le vocabulaire amharique, ce qui nous permet d'adapter lentement le LM mBERT à la compréhension des textes amhariques. Tous les modèles BERT par langue ont été pré-entraînés pendant 3 époques (« ibo », « kin », « lug », « luo », « pcm », « swa », « yor ») ou 10 époques (« amh », « hau », « wol ») selon leur convergence. Les modèles peuvent être trouvés sur HuggingFace Model Hub.
