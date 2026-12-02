> Machine translation (fr) of "OkwuGbé: End-to-End Speech Recognition for Fon and Igbo" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2103.07762, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## OkwuGbé : Reconnaissance vocale de bout en bout pour le Fon et l'Igbo

Bonaventure F. P. Dossou, Chris C. Emezue

**Affiliations**  
Bonaventure F. P. Dossou∗  
Jacobs University Bremen  
  
Chris C. Emezue∗  
Technical University of Munich  


## Résumé

La langue est inhérente et obligatoire pour la communication humaine. Qu'il soit exprimé de manière écrite ou parlée, il assure la compréhension entre les personnes des mêmes régions et de régions différentes. Avec la prise de conscience et les efforts croissants pour inclure plus de langues à faibles ressources dans la recherche en TAL, les langues africaines ont récemment été un sujet majeur de recherche en traduction automatique et dans d'autres domaines du TAL basés sur le texte. Cependant, il existe encore très peu de recherches comparables en matière de reconnaissance vocale pour les langues africaines. Il est intéressant de noter que certaines des propriétés uniques des langues africaines affectant le TAL, comme leurs complexités diacritiques et tonales, ont une racine majeure dans leur parole, ce qui suggère qu'une interprétation attentive de la parole pourrait fournir plus d'intuition sur la façon de traiter les complexités linguistiques des langues africaines pour le TAL basé sur le texte. OkwuGbé est une étape vers la création de systèmes de reconnaissance vocale pour les langues africaines à faibles ressources. En utilisant Fon et Igbo comme étude de cas, nous effectuons une analyse linguistique complète de chaque langue et décrivons la création de modèles de reconnaissance vocale de bout en bout basés sur un réseau neuronal profond pour les deux langues. Nous présentons un modèle ASR de pointe pour Fon, ainsi que les résultats du modèle ASR de référence pour Igbo. Nos analyses linguistiques (pour le fon et l'igbo) fournissent des informations et des orientations précieuses pour la création de modèles de reconnaissance automatique de la parole pour d'autres langues africaines peu dotées en ressources, ainsi que pour guider les futures recherches en TAL pour le fon et l'igbo. Le code source des modèles Fon et Igbo a été rendu publiquement disponible.

## 1 Introduction

p01-patch01.png

OkwuGbé, l'union de deux mots issus de l'Igbo (Okwu) et du Fon (Gbé), signifie la parole des langues, et désigne l'étude et l'intégration de la reconnaissance automatique de la parole à plusieurs langues africaines dans un effort pour les unifier. Les langues africaines au cours de la dernière décennie ont reçu très peu, voire aucune recherche en traitement automatique des langues (TAL) (Joshi et al., 2020a; Andrew Caines, 2019), ce qui a incité à des efforts récents visant à améliorer l'état des langues africaines en TAL (∀ et al., 2020b; Abbott and Martinus, 2018; Siminyu et al., 2020; ∀ et al., 2020a). Cependant, il y a peu de travaux en cours sur la parole pour ces langues africaines, car on met davantage l'accent sur leur texte. En raison de la nature largement acoustique des langues africaines (majoritairement tonales, diacritiques, etc.), une analyse minutieuse de la parole des langues africaines pourrait fournir de meilleures perspectives pour le TAL basé sur le texte impliquant les langues africaines, ainsi que compléter les données textuelles nécessaires pour la traduction automatique ou la modélisation de langage. C'est ce qui a inspiré OkwuGbé et la concentration sur la reconnaissance automatique de la parole.

La reconnaissance automatique de la parole (ASR, ou speech-to-text) est une technologie linguistique dans laquelle les mots prononcés sont identifiés, interprétés et convertis en texte. ASR est en train de changer la façon dont les informations sont accessibles, traitées et utilisées. Ces dernières années, l'ASR a atteint des performances de pointe pour la plupart des langues occidentales et asiatiques telles que l'anglais, le français, le chinois, le japonais, etc., en raison de la disponibilité d'une grande quantité de ressources vocales de qualité. Les langues africaines, en revanche, manquent encore d'applications ASR. Cela est principalement dû au manque ou à l'indisponibilité des ressources de parole pour la plupart des langues africaines (AL). Dans cet article, nous introduisons des systèmes ASR pour deux langues à faibles ressources: Fon et Igbo. Nous montrons que l'utilisation de réseaux de neurones profonds de bout en bout (E2E DNN) avec la classification temporelle connectionniste (CTC) (Graves et al., 2006a), nous permet d'obtenir des résultats prometteurs sans utiliser de modèles de langage (LM), qui nécessitent généralement d'énormes quantités de données pour l'entraînement. Nous démontrons également que l'exploitation du mécanisme d'attention (Bahdanau et al., 2016) améliore la performance des modèles acoustiques.

Dans la section 2, nous donnons un aperçu des langues fon et igbo. Ensuite, nous discutons certains travaux connexes dans la section 3 et examinons les données et les techniques de traitement des données que nous avons employées dans cette recherche dans la section 4. Dans la section 5, nous explorons les architectures de modèles utilisées pour nos expériences et présentons notre évaluation dans la section 6.

## 2 Aperçu du fon et de l'igbo

Dans cette section, nous donnons un aperçu détaillé des deux langues. Le tableau 1 vise à résumer notre analyse pour le lecteur.

## 2.1 Fon

Le fon (également appelé fongbe) est une langue maternelle de la République du Bénin, parlée en moyenne par plus de 2,2 millions de personnes au Bénin, au Nigéria et au Togo (Eberhard et al., 2020). Le fon appartient à la famille des langues Niger-Congo-Gbe, et c'est une langue tonale, isolante et laissée pour compte selon (Joshi et al., 2020b), avec un ordre des mots de base Sujet-Verbe-Objet (SVO). Il existe actuellement environ 53 dialectes différents de la langue fon parlés à travers le Bénin (Lefebvre and Brousseau, 2002; Capo, 1991; Eberhard et al., 2020).

Son alphabet est basé sur l'alphabet latin, avec l'ajout des lettres : ɔ, ɗ, ɛ, et des digrammes gb, hw, kp, ny, et xw. Il existe 10 phonèmes vocaliques en fon : 6 dits fermés [i, u, ĩ, ũ], et 4 dits ouverts [ɛ, ɔ, a, ã]. Il y a 22 consonnes (m, b, n, ɗ, p, t, d, c, j, k, g, kp, gb, f, v, s, z, x, h, xw, hw, w). Le fon a deux tons phonémiques : haut et bas. Le ton haut se réalise comme montant (bas–haut) après une consonne. Les mots dissyllabiques de base présentent les quatre possibilités : haut-haut, haut-bas, bas-haut et bas-bas. Dans les mots phonologiques plus longs, comme les syntagmes verbaux et nominaux, un ton haut a tendance à persister jusqu'à la syllabe finale. Si cette syllabe a un ton bas phonémique, il devient descendant (haut–bas). Les tons bas disparaissent entre les tons hauts, mais leur effet persiste sous forme d'un downstep. Les tons montants (bas–haut) se simplifient en haut après un ton haut (sans déclencher d'abaissement) et en bas avant un ton haut (Lefebvre and Brousseau, 2002; Capo, 1991).

Le fon fait un usage extensif d'un riche système de marqueurs de temps ou d'aspect, exprime de nombreux traits sémantiques par des éléments lexicaux, et les constructions périphrastiques souvent employées sont de nature plus agglutinante (Capo, 1986). Les nominaux en fon sont généralement précédés d'un préfixe constitué d'une voyelle (par exemple le mot aɗú : « dent »). La qualité de cette voyelle est limitée au sous-ensemble des voyelles non nasales (Capo, 1991; Duthie et Vlaardingerbroek, 1981).

La réduplication est un processus morphologique dans lequel la racine ou la base d'un mot, ou une partie de celle-ci, est répétée. Le fon, comme les autres langues gbe, utilise de manière extensive la réduplication pour la formation de nouveaux mots, notamment pour dériver des noms, des adjectifs et des adverbes à partir de verbes. Par exemple, le verbe lã, qui signifie couper (à la fois en fon et en éwé), est nominalisé par réduplication, ce qui donne lãlã : l'action de couper. La triplication est utilisée pour intensifier le sens des adjectifs et des adverbes (Capo, 1991; Duthie et Vlaardingerbroek, 1981).

## 2.2 Igbo

L'igbo est une langue maternelle du peuple igbo, un groupe ethnique principalement situé dans le sud-est du Nigeria, comme dans les États d'Abia, d'Anambra, d'Ebonyi, d'Enugu et d'Imo, ainsi que dans le nord-est de l'État du Delta et dans le sud-est de l'État de Rivers. En dehors du Nigeria, il est un peu parlé au Cameroun et en Guinée équatoriale. L'igbo appartient au groupe bénoué-congolais de la famille de langues nigéro-congolaises et est parlé par plus de 27 millions de personnes (Eberhard et al., 2020). Il existe environ 30 dialectes igbo, dont certains ne sont pas mutuellement intelligibles. Pour illustrer la complexité de l'igbo, nous citons (Nwaozuzu, 2008) : « … presque chaque communauté vivant à seulement trois kilomètres de distance possède ses quelques particularités linguistiques. Si ces infimes particularités sont isolées et considérées comme capables d'attribuer une dépendance linguistique à chacune de ces communautés, nous nous vanterions alors de posséder pas moins d'un millier de langues dans ce que nous connaissons aujourd'hui comme la langue igbo. »

Ce grand nombre de dialectes et de particularités a inspiré le développement d'un Igbo parlé et écrit standardisé en 1962, appelé l'Igbo standard (Ohiri-Aniche, 2007) (auquel nous nous référerons lorsque nous dirons "Igbo"). Cependant, des études ont montré qu'il existe de nombreux sons (principalement des consonnes) présents dans certains autres dialectes de l'Igbo qui manquent dans l'orthographe de l'Igbo standard. Par exemple, Achebe et al. (2011) ont découvert environ 50 sons de parole uniques dans l'Igbo. Morphologiquement, l'Igbo est une langue agglutinante, avec une formation de mots composés : par exemple, ugbo (véhicule) + igwe (fer) = ugboigwe (locomotive). Igbo utilise aussi la duplication comme Fon. Igbo a 28 consonnes et 8 voyelles, totalisant 36 lettres de l'alphabet.

p03-01.png

Tableau 1 : Analyse sommaire de Fon et Igbo

Le système phonétique de l'igbo se compose de huit phonèmes de voyelles et de 28 phonèmes de consonnes (Ikekeonwu, 1999). Il existe quatre différents types de tons en langue igbo (Odinye et Udechukwu, 2016). Ils comprennent : ton haut (/), ton bas (\), downstep (-) (Rice, 1992), down drift (-). Le down drift n'est observé que dans les phrases igbo car on peut élever ou abaisser la hauteur avant qu'une phrase ne soit terminée. Le ton fait partie intégrante d'un mot en igbo. Il est l'interface de la phonologie et de la syntaxe en igbo car il remplit à la fois des fonctions lexicales et grammaticales (Nkamigbo, 2012). L'igbo a trois types de syllabes: consonne + voyelle (le type de syllabe le plus commun), voyelle ou nasale syllabique.

Le code-switching, l'acte d'"alternance de deux langues pendant la parole" (Poplack, 1979), est très fréquent chez les locuteurs bilingues igbo-anglais, ce qui en fait une caractéristique intéressante pour la recherche en reconnaissance vocale. Par conséquent, nous allons approfondir cela.

G.O et Mbagwu (2007); Obiamalu et Mbagwu (2010) ont fait des recherches approfondies sur le code-switching chez les locuteurs igbos, où ils l’ont classé en trois types : emprunt, quasi-emprunt et véritable code-switching (voir tableau 2). L'emprunt en igbo survient lorsque des mots anglais sont insérés dans l'igbo pendant la parole et que les mots subissent une transformation phonologique et morphologique (mark -> maakigo, table -> tebulu). Cela est généralement dû au fait que le locuteur ne peut pas rapidement trouver l'équivalent igbo du mot ou qu'un tel équivalent n'existe pas. Cela est illustré par 1 et 2. En quasi-emprunt, les équivalents igbo des mots anglais existent, mais les mots anglais sont plus souvent utilisés à la fois par les monolingues et les bilingues. Il peut ou non être assimilé en Igbo, comme dans l’emprunt. Ceci est illustré par 3 et 4. La troisième situation, appelée véritable code-switching, se produit lorsque le locuteur choisit délibérément d'utiliser le mot anglais, même si l'équivalent igbo est connu et toujours utilisé. C'est le plus courant chez les bilingues igbo-anglais. 5 et 6 sont de bons exemples.

p04-01.png

Tableau 2 : Types et exemples de commutation de codes. Adapté de (G.O et Mbagwu, 2007)

## 3 Travaux connexes

Dans cette section, nous passons en revue certains travaux connexes en fonction des ressources de données, des architectures de modèles et de l'état de la recherche ASR pour Fon et Igbo.

Les travaux antérieurs selon les ressources de données : Xu et al. (2020) ont classé les travaux antérieurs sur la reconnaissance automatique de la parole (ASR), selon les ressources de données, en configurations riches en ressources, pauvres en ressources et non supervisées, comme le montre le Tableau 3.

Dans le contexte des ressources riches, une grande quantité de données vocales et textuelles appariées est disponible pour l'apprentissage. Cela représente jusqu'à des centaines d'heures de la part de plusieurs locuteurs. De plus, le lexique de prononciation est également utilisé pendant l'entraînement pour de meilleurs résultats. Ce sont les langues pour lesquelles des modèles de reconnaissance automatique de la parole sont déjà déployés dans l'industrie. L'anglais est un exemple principal de ce cadre. Dans le cadre des ressources limitées, il n'y a qu'environ une dizaine de minutes de données appariées de haute qualité à locuteur unique, et quelques heures de données appariées de faible qualité à locuteurs multiples. Comparé au cadre des ressources abondantes, ces ressources de données contiennent moins de données appariées.

Dans le contexte de ressources extrêmement faibles, où se situe notre travail, il y a peu ou pas de ressources de données vocales appariées, une très faible présence en ligne et parfois aucune règle de lexique de prononciation ou modèle de langage développé pour améliorer les modèles ASR. Certaines de ces langues contiennent également peu de données multi-locuteurs non appariées. C'est le cas de nombreuses langues africaines.

Alors que les approches traditionnelles basées sur la phonétique (modèles de Markov cachés) ont produit des résultats considérables dans le passé, nous nous concentrons sur la reconnaissance automatique de la parole de bout en bout avec l'apprentissage profond (Chorowski et al., 2014a,b; Hannun et al., 2014; Amodei et al., 2015; Chan et al., 2016; Chiu et al., 2018) car il a été démontré qu'elles produisent de meilleurs résultats, avec peu de dépendance envers les caractéristiques artisanales et les dictionnaires de phonèmes.

Chorowski et al. (2014b) ont introduit une ASR continue de bout en bout utilisant un encodeur à réseau de neurones artificiels récurrent bidirectionnel (RNN) avec un décodeur RNN qui aligne les séquences d'entrée et de sortie à l'aide du mécanisme d'attention. Le modèle a obtenu un taux d'erreur de mot (WER) de 18,57 % sur le jeu de données TIMIT. Hannun et al. (2014); Amodei et al. (2015) ont présenté un système ASR de pointe utilisant des DNN E2E. Ils ont introduit un système qui n'utilise aucun composant de langage conçu à la main, ni même le concept de « phonème ». Leur résultat a été obtenu, comme les auteurs l'ont indiqué dans leur article original, grâce à un système d'entraînement RNN bien optimisé qui utilise plusieurs GPU, ainsi qu'un ensemble de nouvelles techniques de synthèse de données et de modèles de langage.

Suivant les caractéristiques prometteuses que les E2E DNNs offrent, Mamyrbayev et al. (2020) ont montré dans leurs études récentes que, les utiliser avec CTC fonctionne sans avoir besoin d'inclure directement des modèles de langage.

État des ressources de reconnaissance automatique de la parole pour les langues africaines : les données open-source pour la reconnaissance automatique de la parole sont l'un des moteurs de la recherche dans tout domaine de l'apprentissage profond, y compris la reconnaissance automatique de la parole, car elles favorisent l'expérimentation, l'entraînement et le développement de meilleurs modèles. Open Speech and Language Resources (OpenSLR) est une plateforme avec des ressources linguistiques et de parole open-source, telles que des corpus d'entraînement pour la reconnaissance vocale à usage public. Elle contient actuellement de nombreuses langues (à la fois riches et pauvres en ressources). Cependant, nous avons découvert que, parmi les 2000 langues africaines, seuls le yoruba (Gutkin et al., 2020), le pidgin nigérian et quatre langues sud-africaines (afrikaans, sesotho, setswana, isiXhosa) (van Niekerk et al., 2017) sont présents, à la date de rédaction de cet article. En outre, ils contiennent très peu d'échantillons (dizaines, quelques centaines d'heures audio), par rapport à leurs homologues à ressources élevées (milliers, millions d'heures audio). Cette pénurie de ressources ouvertes pour le développement de l’ASR pour les langues africaines à faibles ressources est l’un des principaux facteurs affectant le faible état de la recherche sur l’ASR dans les langues africaines. Bien qu'il puisse exister certaines ressources non ouvertes pour certaines de ces langues africaines, elles s'accompagnent de frais de licence élevés, parmi d'autres facteurs limitants.

p05-01.png

Tableau 3 : Sources de données pour construire des modèles de reconnaissance automatique de la parole et les travaux connexes correspondants dans les différents contextes. Adapté de (Xu et al., 2020).

État de la recherche ASR pour Fon et Igbo: Fon, contrairement à Igbo, a peu ou pas de présence numérique. Avec très peu de locuteurs, et presque pas de présence en ligne, il y a eu naturellement très peu d'analyse tonale ou de recherche ASR pour cette langue. Les rares qui existent sont principalement des chercheurs qui sont des locuteurs natifs de la langue.

À notre connaissance, seuls des efforts notables ont été déployés par Laleye (2016); Laleye et al. (2016) pour construire un ASR pour Fon, avec un taux d’erreur de mot (WER) de 14,83%. Ce résultat avait été obtenu en construisant deux modèles de langage (LMs) et uniquement après avoir normalisé et supprimé les diacritiques ; dont l'importance cruciale pour une reconnaissance automatique de la parole performante et une traduction automatique neuronale (NMT) a été prouvée par Orife (2018) ; Dossou et Emezue (2020). Cette question sera abordée plus loin dans la section 4.3.2. Le meilleur modèle avec des signes diacritiques a obtenu un (WER) de 44,04 %.

Igbo, d'autre part, a eu beaucoup de recherche tonale et d'analyse de la parole au cours de la dernière décennie, mais aucune recherche publique sur E2E DNN ASR, au meilleur de nos connaissances. Nous pensons que cela est largement dû au fait que 1) de nombreuses anciennes études sur l'Igbo se sont concentrées uniquement sur l'analyse tonale (Odinye et Udechukwu, 2016 ; Nkamigbo, 2012), et 2) il manque de données de parole open source pour encourager davantage de recherches sur l'exploration de l'ASR avec des méthodes d'apprentissage profond, qui sont connues pour être très gourmandes en données.

## 4 Corpus de parole vers texte et prétraitement des données

## 4.1 Corpus de transcription automatique de la parole Fon

Nous avons obtenu notre jeu de données de parole en Fon à partir du corpus oral Fon existant, qui a été construit à partir de la tâche fastidieuse d'enregistrer les textes prononcés par des locuteurs natifs (incluant 8 femmes et 20 hommes) du Fongbe dans un environnement sans bruit. Les enregistrements sont échantillonnés à une fréquence de 16Khz. Les 28 locuteurs natifs ont prononcé environ 1500 phrases (domaine des conversations quotidiennes). Ces enregistrements ont été réalisés avec l'application android LigAikuma. La durée minimale d'un échantillon de parole est de 2 secondes et la durée maximale est de 5 secondes, ce qui nous donne une moyenne de 4 secondes de longueur de contenu. Au total, environ 10 heures de données vocales ont été collectées.

L'ensemble de données global a été divisé en ensembles de données d'entraînement, de validation et de test. Le jeu de données d'entraînement contient 8 heures de parole (8235 échantillons de parole), le jeu de données de validation contient 1500 échantillons de parole et enfin le jeu de données de test contient 669 échantillons de parole. Le corpus textuel composé des 1500 phrases utilisées pour construire l'ensemble de données de parole a été extrait de BéninLangues.

## 4.2 Corpus de parole en igbo vers texte

Il était très difficile de trouver le jeu de données d'échantillons audio Igbo et de leurs transcriptions. Nous avons constaté qu'il existe un grand vide : même s'il y a eu beaucoup de recherches sur la phonologie de l'Igbo, il n'y a vraiment eu aucun (public) effort pour rassembler un ensemble de données de reconnaissance vocale pour cette langue.

L’ensemble de données pour nos expériences sur Igbo a été obtenu grâce à une licence du Linguistic Data Consortium (LDC2019S16: IARPA Babel Igbo Language Pack) (Nikki et al., 2019). Il contient environ 207 heures de parole téléphonique conversationnelle et scénarisée en igbo, collectées en 2014 et 2015, ainsi que les transcriptions correspondantes. L'ensemble de données (ci-après appelé IgboDataset) est composé d'appels téléphoniques représentant les dialectes Owerri, Onitsha et Ngwa parlés au Nigeria, échantillonnés à 8kHz, avec quelques échantillons à 48kHz. La répartition par sexe parmi les locuteurs est à peu près égale; l'âge des locuteurs varie de 16 ans à 67 ans. Les appels téléphoniques ont été effectués à l'aide de différents téléphones (p. ex., téléphone cellulaire, téléphone fixe) dans divers environnements, notamment dans la rue, à la maison ou au bureau, dans un lieu public et à l'intérieur d'un véhicule. Les diacritiques ont été initialement retirés des transcriptions.

Contrairement à l'ensemble de données Fon, qui était moderne et contenait un son très propre, IgboDataset avait de vieux schémas de parole et contenait de nombreux échantillons audio bruyants. Par conséquent, nous avons dû mettre en œuvre un certain nombre de stratégies de nettoyage (comme le filtrage basé sur la longueur des mots, le suréchantillonnage, l'exploration de différentes unités de mel-spectrogrammes et le nombre de bins de la Transformée de Fourier Rapide (FFT). La FFT est un algorithme qui calcule la transformation de Fourier discrète (DFT, décrite dans la section 4.3.1) d'une séquence. Nos stratégies de nettoyage nous ont donné un jeu de données réduit de 2,5 heures, que nous avons divisé en tailles d'entraînement, de développement et de test de 4000, 100 et 100 échantillons audio respectivement. Pour vérifier l’importance de notre prénettoyage, nous avons entraîné le modèle à la fois sur le grand ensemble de données non nettoyées et sur notre version nettoyée (les résultats sont discutés à la section 6).

## 4.3 Prétraitement des données

## 4.3.1 Prétraitement de la parole

Les signaux de parole sont constitués d'amplitudes et de fréquences. Les amplitudes indiquent simplement le volume de l'enregistrement sonore, sans information utile. Pour obtenir plus d'informations à partir de nos échantillons de parole, nous avons décidé de les mapper dans le domaine des fréquences. Deux des techniques connues, permettant la conversion des données de parole de son domaine temporel à son domaine fréquentiel, sont la Transformation de Fourier (FT) et la Transformation de Fourier Discrète (DFT) (Boashash, 2003; Bracewell, 2000).

FT est un concept mathématique qui convertit un signal continu du domaine temporel au domaine fréquentiel. FT décompose un signal continu en ses composantes de fréquence, donnant les fréquences présentes dans le signal, et leurs magnitudes respectives. La DFT, similaire à la FT, convertit une séquence, considérée comme un signal discret, en ses composantes fréquentielles.

Cependant, l'application de la FFT seule donne uniquement des valeurs de fréquence sans information temporelle. Afin de préserver les informations de fréquences, de temps et d'amplitudes des échantillons de parole, dans une gamme raisonnable et adéquate, nous avons décidé d'utiliser des mel-spectrogrammes.

L'échelle de mel est une échelle perceptuelle des hauteurs jugées par les auditeurs comme étant égales en distance les unes des autres (Stevens et al., 1937). Il est construit de telle sorte que les sons d'égale distance les uns des autres sur l'échelle mel, aussi «sonnent» aux humains comme ils sont égaux en distance les uns des autres. Une formule populaire pour convertir f hertz (mesures de fréquences) en m mel est la formule O'Shaughnessy décrite dans le livre O'Shaughnessy (O'Shaughnessy, 1987), défini comme

p06-01.png

Un spectrogramme est une image, une représentation tridimensionnelle (3D) qui montre comment les composantes des fréquences énergétiques de la parole changent au fil du temps. L'abscisse représente le temps, l'ordonnée représente la fréquence, et les amplitudes sont indiquées par la teinte d'une fréquence précise à un moment donné : les faibles amplitudes sont représentées par une couleur bleu clair, et les amplitudes très élevées sont représentées par un rouge foncé.

Il existe deux types de spectrogrammes: les spectrogrammes à large bande et les spectrogrammes à bande étroite.

Les spectrogrammes à large bande passante ont une résolution temporelle plus élevée, permettant la détection de variations de fréquence sur de courts intervalles de temps. Cependant, ils n'aident généralement pas à faire de bonnes distinctions de fréquence, car l'intervalle de temps pour chaque spectre est petit.

Les spectrogrammes à bande étroite ont une résolution en fréquence plus élevée, et un intervalle de temps plus grand pour chaque spectre que les spectrogrammes à large bande : cela permet la détection de très petites différences de fréquences. De plus, ils montrent des structures harmoniques individuelles, qui sont des plis de la fréquence de vibration de la parole, sous forme de striations horizontales.

Un mel-spectrogramme est donc un spectrogramme avec l'échelle mel. Dans notre étude, nous avons décidé d'utiliser des mel-spectrogrammes à bande étroite, comme caractéristiques d'entrée pour le modèle.

Nous avons utilisé 512 comme longueur de la fenêtre FFT, 512 comme longueur de saut (nombre d'échantillons entre les trames successives) et une taille de fenêtre de Hanning est définie à la longueur de la fenêtre FFT.

Pour traiter les données audio, nous avons utilisé l’utilitaire torchaudio de PyTorch (Paszke et al., 2019). Nous avons utilisé l’augmentation de spectrogramme (SpecAugment) (Park et al., 2019) comme une forme d’augmentation des données: nous avons découpé des blocs aléatoires de dimensions consécutives de temps et de fréquence. Des Mel-Spectogrammes ont été générés à partir de chaque échantillon de parole avec quelques hyper-paramètres ajustés :

sample_rate: fréquence d'échantillonnage du signal audio, réglée à 16000 hertz (16 kHz) pour Fon et 8000 hertz (8 kHz) pour Igbo.

n_mels: nombre de banques de filtres mel, fixé à 128 pour Fon et 64 pour Igbo.

## 4.3.2 Prétraitement de texte

Des chercheurs comme Orife (2018) et Dossou et Emezue (2020) ont montré dans leurs études que le maintien des diacritiques réduit la désambiguïsation lexicale et fournit plus d’informations morphologiques aux modèles de traduction automatique neuronale. De plus, les signes diacritiques transmettent le ton de la prononciation et le son généré, ce qui permet une meilleure compréhension des phrases et de leurs contextes.

p07-01.png

Tableau 4: Phrases Fon avant et après le prétraitement avec leurs traductions en anglais

p07-02.png

Tableau 5: Exemples d'inflexion tonale avec Fon et Igbo

Un diacritique est un glyphe ajouté à une lettre ou à un glyphe de base. Ils apparaissent au-dessus ou en dessous d'une lettre, ou dans une autre position telle que dans la lettre ou entre deux lettres. Certains signes diacritiques, tels que l'aigu (´) et le grave ('), sont souvent appelés accents. Dans Fon et Igbo, un bon exemple de l'importance peut être vu dans le tableau 5 (a) où nous démontrons que la suppression des diacritiques d'un mot pourrait conduire à l'ambiguïté et entraîner la confusion du mot. Par conséquent, nous avons prétraité les données textuelles sans supprimer les signes diacritiques. Les résultats du prétraitement des données textuelles sur l'ensemble de données Fon sont présentés dans le tableau 4. Pour Igbo, malheureusement, l'IgboDataset a été à l'origine dépouillé de ses diacritiques. Par conséquent, nous n'avons pas pu encoder d'information diacritique.

## 5 Architectures de Modèles et Expériences

## 5.1 Préliminaires

Nous prenons un moment pour définir brièvement la tâche de la reconnaissance automatique de la parole (ASR) mathématiquement. Nous avons un ensemble d'entraînement de n échantillons : χ = {(x(1), y(1)), (x(2), y(2)), ..., (x(n), y(n))}. Chaque énoncé, x(i), échantillonné à partir de l'ensemble d'entraînement, est une série temporelle de longueur T (i) où chaque tranche temporelle est un vecteur de caractéristiques audio, (x(i) t, t = 0, ..., T (i) −1. L'objectif de la reconnaissance automatique de la parole (ASR) est de générer des transcriptions ŷ(i) pour chaque énoncé x(i). Pour ce faire, nous utilisons une architecture composée d'un ou plusieurs réseaux de neurones récurrents (RNN), car ils sont les mieux adaptés aux données de séries temporelles.

p08-01.png

Figure 1 : Architecture du meilleur modèle pour Fon et Igbo, avec une extension de chaque composant du bloc rCNN et du bloc BiGRU.

Afin de générer ŷ(i) pour un énoncé x(i) donné, le RNN modélise la probabilité de choisir un caractère dans l'ensemble de caractères. Pour le formuler mathématiquement, à chaque pas de temps de sortie t, le RNN effectue une prédiction sur les caractères, p(c<sub>t</sub>|x(i)), où c<sub>t</sub> est soit un caractère de l'alphabet (incluant leurs diacritiques), soit le symbole blanc. En fon par exemple, en raison de notre inclusion des diacritiques, nous avons c<sub>t</sub> = {a, b, c, ..., z, à, á, ā, ă, è, é, ē, ĕ, ì, í, î, ï, ĭ, ó, ŏ, ò, ū, ŭ, ù, ú, ɔ, ɔ́, ɔ̀, ɔ̆, ɗ, ɛ, ɛ̀, ɛ́, ɛ̆, ɛ̃, point, apostrophe, virgule, espace, blanc}. Les caractères apostrophe, espace, virgule et point ont été ajoutés pour délimiter les frontières des mots. Pour l'Igbo, c<sub>t</sub> = {a, b, ..., z, point, apostrophe, virgule, blanc} qui est le même ensemble de caractères que pour la langue anglaise. Cette contrainte était due au fait que l’ensemble de données vocales pour l’igbo était déjà dépourvu des signes diacritiques, comme expliqué à la section 4.2.

## 5.2 Architecture du modèle

Les travaux connexes ont montré que nous pouvons augmenter la capacité du modèle, afin d'apprendre efficacement à partir de grands ensembles de données de parole, en ajoutant plus de couches cachées plutôt qu'en rendant chaque couche plus grande. Graves et al. (2013) ont exploré l'augmentation du nombre de couches récurrentes bidirectionnelles consécutives, et Amodei et al. (2015) ont proposé Deep Speech2, qui, parmi un certain nombre de techniques d'optimisation, a appliqué de manière extensive la normalisation par lots (Ioffe et Szegedy, 2015) aux RNN profonds.

De plus, Chorowski et al. (2014a) ont montré que l'utilisation du mécanisme d'attention (additif) de Badhanau (Bahdanau et al., 2016) pouvait réduire le taux d'erreur de phonème ou de mot (WER) du modèle de reconnaissance automatique de la parole. Cela est possible car le mécanisme d'attention force le décodeur à effectuer un alignement monotone et améliore ainsi les prédictions.

Notre architecture modèle, illustrée à la figure 1, s’inspire des résultats de ces recherches. Bien que notre modèle soit, dans son essence, similaire à Deep Speech 2, nos améliorations clés sont :

l'exploration de la combinaison de la mémoire à long et court terme bidirectionnelle (BiLSTMs) et des unités récurrentes à portes bidirectionnelles (BiGRUs) pour l'ASR à faibles ressources.

L'intégration du mécanisme d'attention de Badhanau, dont l'effet a été démontré sur Fon.

Notre modèle comporte deux modules principaux de réseau de neurones: des blocs N de réseaux de neurones convolutionnels résiduels (rCNNs) (He et al., 2015, 2016) et des blocs M de BiLSTMs et BiGRUs. Chaque bloc rCNN est constitué de deux couches CNN, deux couches de dropout et deux couches de normalisation (Ba et al., 2016) pour les entrées CNN. Nous avons tiré parti de la puissance des réseaux neuronaux convolutifs (CNN) pour extraire des caractéristiques abstraites en convertissant les signaux de parole en spectrogrammes. Les RNNs traitent les caractéristiques abstraites produites par les rCNNs, étape par étape, en faisant une prédiction pour chaque trame tout en utilisant le contexte des trames précédentes. Nous utilisons des BiRNNs (Schuster et Paliwal, 1997) car nous voulons le contexte non seulement de la trame avant chaque étape temporelle, mais aussi celle qui suit. Cela aide le modèle à faire de meilleures prévisions.

Dans notre scénario, les BiLSTMs et les BiGRUs servent respectivement de blocs encodeurs et décodeurs. Chaque bloc produit successivement des sorties et des états cachés transmis au bloc suivant. Le dernier état caché du dernier bloc BiGRU est utilisé pour calculer les poids d'attention et le vecteur de contexte, qui seront concaténés à la sortie BiGRU, pour servir de sortie finale. Entre et vers chaque sortie de bloc sont empilées des couches de dropout pour prévenir le surapprentissage (Srivastava et al., 2014).

La sortie des modèles est une matrice de probabilités pour les caractères qui sera alimentée dans un décodeur glouton. Nous avons implémenté le décodeur glouton suggéré par Graves et al. (2006b) pour extraire les caractères que le modèle croit être ceux ayant la probabilité la plus élevée d'avoir été prononcés. Ce décodeur simple, bien qu'il ne contienne aucune information linguistique, a démontré qu'il produisait des transcriptions utiles (Zenkel et al., 2017).

Notre modèle est entraîné pour prédire la distribution de probabilité de chaque caractère de l'alphabet à chaque pas de temps à partir du spectrogramme de bande étroite que nous lui fournissons. Les modèles ASR traditionnels nécessitent d'aligner le texte transcrit sur la parole avant l'entraînement, et le modèle est entraîné pour prédire des étiquettes spécifiques à des intervalles de temps spécifiques. Cependant, avec la fonction de perte CTC (Graves et al., 2006a), l'étape précédemment décrite est sautée et le modèle apprend directement à aligner la transcription elle-même pendant l'entraînement.

## 5.2.1 Mise en œuvre du mécanisme d'attention

Rappelons ici que nous avons 5 blocs de rCNNs, 3 blocs chacun de BiLSTMs et de BiGRUs. Bahdanu attention un peu modifié et mis en œuvre comme expliqué dans la figure 1, dans les étapes suivantes:

une entrée x des blocs empilés de rCNN est envoyée au BiLSTM (encodeur), et principalement normalisée en couches. La sortie est ensuite passée à travers une fonction d'activation GeLU, dont la sortie est alimentée aux couches BiLSTM du bloc en cours. Au sein du bloc encodeur actuel, chacune des couches BiLSTM, produit une sortie, un état caché et un état de cellule. La sortie de l'encodeur est finalement passée à une couche de dropout, et est utilisée comme entrée pour le bloc encodeur suivant. La sortie du dernier encodeur est utilisée comme entrée pour le premier bloc BiGRU (décodeur).

L'entrée du décodeur passe successivement par une couche de normalisation et une fonction d'activation GeLU. La sortie est ensuite alimentée vers les couches BiGRU du décodeur actuel, ce qui produit la sortie du décodeur et un état caché. En TAL courant, ou plus spécifiquement en traduction automatique neuronale (NMT), l'état caché est un tenseur à 2 dimensions. Cependant, ce n'est pas le cas ici, puisque nos caractéristiques d'entrée initiales de la pile de couches rCNN sont des tenseurs de forme en 4 dimensions (lot, canal, caractéristique, temps), et la sortie de la pile d'encodeurs est un tenseur de forme en 3 dimensions (batch_size, nombre de caractéristiques, taille cachée).

En utilisant l'état caché h, et les formes de sortie du décodeur x, trois couches denses sont créées en conséquence en utilisant le pseudo-code suivant de la version PyTorch :

p09-01.png

Au cours de notre manipulation, dans la tentative de personnaliser le concept de NMT selon nos besoins, nous avons rencontré quelques cas où les formes de la sortie du décodeur et de l'état caché ne correspondaient pas. Pour résoudre ce problème, nous avons augmenté le tenseur d'état caché, le long du deuxième axe (axe = 1) avec un nombre souhaitable de zéros. Cela a été fait pour deux raisons :

1. la concaténation n'affectera pas le tenseur d'état caché d'origine

2. tanh(x|x = 0) = 0 : 0 agit donc comme un élément neutre.

Une fois que nous avons des formes compatibles pour la sortie du décodeur et le tenseur de l'état caché, nous les avons utilisées pour calculer de manière conventionnelle les scores d'attention, s :

p10-01.png

Les poids d'attention sont ensuite calculés en faisant passer s à travers une opération softmax. Le vecteur de contexte, c<sub>v</sub>, qui est obtenu en multipliant les poids d'attention par x, est concaténé à la sortie du décodeur x pour obtenir les caractéristiques d'attention :

p10-02.png

La sortie du bloc décodeur actuel est la sortie de l'attention passée à travers une couche de dropout, et prise comme entrée pour le décodeur suivant.

## 5.3 Expériences

Au cours de nos expériences, nous avons exploré différentes architectures de modèles avec un nombre variable de couches convolutionnelles et bidirectionnelles récurrentes. Le meilleur modèle ASR, représenté sur la Figure 1 a 5 blocs de rCNNs, 3 blocs chacun de BiLSTMs et BiGRUs, avec l'attention incorporée dans chaque composant du bloc BiGRU. De plus, nous avons utilisé une forme de normalisation par lots dans tout le modèle.

Nous avons obtenu les meilleurs résultats d'évaluation avec les hyperparamètres suivants :

max learning_rate: 5e-4 (for Fon), 3e-4 (for Igbo)

batch_size: 20 (for Fon), 20 (for Igbo).

(N, M): (5, 3) pour Fon et Igbo.

embedding_size : 512

epochs: 500 (pour Fon) et 1000 (pour Igbo), avec arrêt anticipé après 100 époques.

activation_function: GeLU (Hendrycks et Gimpel, 2016)

optimizer: AdamW (Loshchilov and Hutter, 2019) (Fon), Nesterov accelerated descent (Nesterov, 1983) (Igbo)

Nous avons utilisé deux métriques pour évaluer les modèles: le taux d'erreur de caractère (CER) et le WER. Le WER utilise la distance de Levenshtein (Levenshtein, 1966) pour comparer le texte de référence et le texte d'hypothèse au niveau des mots. Même avec un CER faible, le WER peut être élevé : d'où la règle selon laquelle plus le WER est bas, meilleur est le modèle. Pour les processus d'entraînement, nous avons utilisé le WER de l'ensemble de données de validation pour sélectionner les meilleurs poids et paramètres.

## 6 Résultats

p10-03.png

Tableau 6: CER (%), et WER (%) de différents modèles sur les ensembles de données d'essai Fon et Igbo (originales et nettoyées).

Nous présentons nos résultats en utilisant 5 blocs de rCNNs avec :

3 blocs uniquement de BiGRUs

3 blocs uniquement de BiLSTMs

3 blocs chacun de BiLSTMs et BiGRUs

3 blocs chacun de BiLSTMs et BiGRUs + mécanisme d'attention.

Le tableau 6 présente les résultats de différentes architectures de modèles sur l'ensemble des données de test pour Fon et Igbo.

## 6.1 Résultats pour Fon

Nous montrons que la mise en œuvre d'un mécanisme d'attention réduit le WER de 5%. Notre modèle Fon ASR a surpassé le modèle Fon ASR actuel avec des signes diacritiques de Laleye et al (2016).

Le tableau 7 montre quelques prédictions décodées et des cibles du modèle Fon ASR, qui sont très similaires. Les erreurs courantes (en couleur), se produisent le plus souvent au niveau des caractères où un caractère est soit omis, ajouté ou remplacé par un autre. Les locuteurs natifs inclus dans cette étude ont attesté du fait que ces mots ou caractères mal appariés ne sont souvent pratiquement pas distinguables à l'oral. Le code source du modèle est open-source à l'adresse suivante : https://github.com/bonaventuredossou/fonasr

p11-01.png

Tableau 7: Prédictions et cibles décodées du meilleur modèle Fon ASR

## 6.2 Résultats pour Igbo

Une observation importante que nous montrons dans le tableau 6 est l'effet de l'état des échantillons audio sur la capacité d'apprentissage du modèle: pour nos grandes données Igbo avec bruit de fond, longueur audio inégale, faible taux d'échantillonnage, etc., le modèle a eu beaucoup de mal à apprendre les représentations de la parole. Prendre le temps de trier les données (dans la section 4.2) a atténué ce problème en aidant le modèle à mieux apprendre les caractéristiques abstraites, bien que sur un petit ensemble d'entraînement. Alors que le modèle est encore en train de s’entraîner sur plus d’époques (avec l’espoir de s’améliorer), nos résultats préliminaires servent de référence pour l’ASR sur Igbo. Le code source du modèle est accessible à l'adresse https://github.com/chrisemezue/IgboASR.

Dans le tableau 6, on peut observer la grande différence entre le CER et le WER sur la langue Fon, contrairement à l'Igbo. Nous croyons fortement que cela est dû au fait que l'ensemble des caractères pour le Fon contient toutes les diacritiques possibles pour chaque lettre de l'alphabet Fon, le rendant extrêmement grand (comparé à l'ensemble des caractères Igbo qui n'avait aucune information diacritique). Pour appuyer davantage notre affirmation, une observation attentive des cibles et des prédictions dans le tableau 7 révèle que les erreurs sont principalement dues à une omission ou à une inadéquation des signes diacritiques pour les caractères ('e' prédit au lieu de 'é' à la ligne 4 ou un espace ajouté entre 'go' et 'sin' à la ligne 3).

## 7 Travaux futurs

Notre travail montre des résultats prometteurs compte tenu des petites tailles d'entraînement, et nous avons présenté un modèle ASR de pointe pour Fon. En tant que voie future pour améliorer les modèles proposés, nous explorons des approches telles que l'exploitation de modèles de langage, des structures de modèles plus profondes, des transformeurs et l'externalisation ouverte / compilation d'un jeu de données de transcription automatique de la parole pour l'igbo et le fon.

Pour la langue igbo, la prochaine étape consiste à incorporer des informations diacritiques dans le modèle ASR. Nous avons commencé par rassembler de nouveaux ensembles de données sur la parole qui incluent les diacritiques.

## 8 Remerciements

Nous sommes reconnaissants au Professeur Graham Neubig de l'Université Carnegie Mellon d'être venu à notre secours en nous fournissant une instance Amazon EC2 pour l'entraînement de notre modèle lorsque nous étions très faibles en ressources de calcul. Nous remercions également le Dr Frejus Layele de nous avoir donné accès à l'ensemble de données Fon, et le Dr Iroro Orife, pour ses conseils sur la conception du modèle ASR et le nettoyage des IgboData.

## Notes

∗. Ces auteurs ont contribué de manière égale à ce travail.

1 http://openslr.org/index.html

2 https://paperswithcode.com/dataset/fongbe-speech-recognition

3 https://lig-aikuma.imag.fr/

4 https://beninlangues.com/fongbe

5 http://www.glottopedia.org/index.php/Spectrogram

6 http://www.cas.usf.edu/~frisch/SPA3011_L07.html

7 WER du meilleur modèle avec diacritiques de (Laleye et al., 2016)

## Références

Jade Z. Abbott and Laura Martinus. 2018. Towards neural machine translation for african languages. CoRR, abs/1811.05467.

Ike Achebe, Clara Ikekeonwu, Cecilia Eme, Nolue Emenanjo, and Nganga Wanjiku. 2011. A composite synchronic alphabet of igbo dialects (csaid). IADP, New York.

Dario Amodei, Rishita Anubhai, Eric Battenberg, Carl Case, Jared Casper, Bryan Catanzaro, Jingdong Chen, Mike Chrzanowski, Adam Coates, Greg Diamos, Erich Elsen, Jesse Engel, Linxi Fan, Christopher Fougner, Tony Han, Awni Hannun, Billy Jun, Patrick LeGresley, Libby Lin, Sharan Narang, Andrew Ng, Sherjil Ozair, Ryan Prenger, Jonathan Raiman, Sanjeev Satheesh, David Seetapun, Shubho Sengupta, Yi Wang, Zhiqian Wang, Chong Wang, Bo Xiao, Dani Yogatama, Jun Zhan, and Zhenyao Zhu. 2015. Deep speech 2: End-to-end speech recognition in english and mandarin.

Andrew Caines. 2019. The Geographic Diversity of NLP Conferences.

Jimmy Ba, J. Kiros, and Geoffrey E. Hinton. 2016. Layer normalization. ArXiv, abs/1607.06450.

Alexei Baevski, Michael Auli, and Abdelrahman Mohamed. 2020. Effectiveness of self-supervised pre–training for speech recognition.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2016. Neural machine translation by jointly learning to align and translate.

B. Boashash. 2003. Time-Frequency Signal Analysis and Processing: A Comprehensive Reference. Oxford: Elsevier Science.

R. N Bracewell. 2000. The Fourier Transform and Its Applications. Boston: McGraw-Hill.

Hounkpati B. C. Capo. 1986. Renaissance du gbe, une langue de l'Afrique occidentale: étude critique sur les langues ajatado, l'ewe, le fon, le gen, laja, le gun, etc. Université du Bénin, Institut national des sciences de l'éducation.

Hounkpati B. C. Capo. 1991. A comparative phonology of Gbe. Foris Publications.

William Chan, Navdeep Jaitly, Quoc V. Le, and Oriol Vinyals. 2016. Listen, attend and spell: A neural network for large vocabulary conversational speech recognition. In ICASSP.

Chung-Cheng Chiu, Tara N. Sainath, Yonghui Wu, Rohit Prabhavalkar, Patrick Nguyen, Zhifeng Chen, Anjuli Kannan, Ron J. Weiss, Kanishka Rao, Ekaterina Gonina, Navdeep Jaitly, Bo Li, Jan Chorowski, and Michiel Bacchiani. 2018. State-of-the-art speech recognition with sequence-to-sequence models.

Jan Chorowski, Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2014a. End-to-end continuous speech recognition using attention-based recurrent nn: First results.

Jan Chorowski, Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2014b. End-to-end continuous speech recognition using attention-based recurrent nn: First results.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.1: Fon-french neural machine translation.

Alan S. Duthie and R. K. Vlaardingerbroek. 1981. Bibliography of GBE: (Ewe, Gen, Aja, Xwala, Fon, Gun, etc.): publications "on" and "in" the language. Basler Afrika Bibliographien.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). 2020. Ethnologue: Languages of the world. twenty-third edition. ∀, Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. 2020a. Participatory research for low-resourced machine translation: A case study in african languages. Findings of EMNLP. ∀, Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020b. Masakhane – machine translation for africa.

Obiamalu G.O and D.U. Mbagwu. 2007. Code-switching: Insights from code-switched english/igbo expressions. pages 51–53. Awka Journal of Linguistics and Languages Vol 3.

A. Graves, Abdel rahman Mohamed, and Geoffrey E. Hinton. 2013. Speech recognition with deep recurrent neural networks. 2013 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6645–6649.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006a. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006b. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural networks. In Proceedings of the 23rd International Conference on Machine Learning, ICML '06, page 369–376, New York, NY, USA. Association for Computing Machinery.

Alexander Gutkin, Işın Demirşahin, Oddur Kjartansson, Clara Rivera, and Kọ́lá Túbọ̀sún. 2020. Developing an Open-Source Corpus of Yoruba Speech. In Proceedings of Interspeech 2020, pages 404–408, Shanghai, China. International Speech and Communication Association (ISCA).

Awni Hannun, Carl Case, Jared Casper, Bryan Catanzaro, Greg Diamos, Erich Elsen, Ryan Prenger, Sanjeev Satheesh, Shubho Sengupta, Adam Coates, and Andrew Y. Ng. 2014. Deep speech: Scaling up end–to-end speech recognition.

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. 2015. Deep residual learning for image recognition.

Kaiming He, Xiangyu Zhang, Shaoqing Ren, and Jian Sun. 2016. Identity mappings in deep residual networks.

Dan Hendrycks and Kevin Gimpel. 2016. Gaussian error linear units (gelus).

T. Hori, R. Astudillo, T. Hayashi, Y. Zhang, S. Watanabe, and J. Le Roux. 2019. Cycle-consistency training for end-to-end speech recognition. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 6271–6275.

Clara Ikekeonwu. 1999. Igbo", handbook of the international phonetic association.

Sergey Ioffe and Christian Szegedy. 2015. Batch normalization: Accelerating deep network training by reducing internal covariate shift.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020a. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020b. The state and fate of linguistic diversity and inclusion in the nlp world.

F. A. A. Laleye, L. Besacier, E. C. Ezin, and C. Motamed. 2016. First automatic fongbe continuous speech recognition system: Development of acoustic models and language models. In 2016 Federated Conference on Computer Science and Information Systems (FedCSIS), pages 477–482.

Frejus Adissa Akintola Laleye. 2016. Contributions à the á study and à automatic speech recognition in Fongbe. Theses, Universit é du Littoral C ô te d'Opale.

Claire Lefebvre and Anne-Marie Brousseau. 2002. A grammar of Fongbe. Mouton de Gruyter.

V. I. Levenshtein. 1966. Binary Codes Capable of Correcting Deletions, Insertions and Reversals. Soviet Physics Doklady, 10:707.

Naihan Li, Shujie Liu, Yanqing Liu, Sheng Zhao, and Ming Liu. 2019. Neural speech synthesis with transformer network. Proceedings of the AAAI Conference on Artificial Intelligence, 33(01):6706–6713.

Alexander H. Liu, Tao Tu, Hung yi Lee, and Lin shan Lee. 2020. Towards unsupervised speech recognition and synthesis with quantized speech representation learning.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization.

Orken Mamyrbayev, Keylan Alimhan, Bagashar Zhumazhanov, Tolganay Turdalykyzy, and Farida Gusmanova. 2020. End-to-end speech recognition in agglutinative languages. In Intelligent Information and Database Systems, pages 391–401, Cham. Springer International Publishing.

Y. Nesterov. 1983. A method for unconstrained convex minimization problem with the rate of convergence o(1/k2).

Daniel van Niekerk, Charl van Heerden, Marelie Davel, Neil Kleynhans, Oddur Kjartansson, Martin Jansche, and Linne Ha. 2017. Rapid development of TTS corpora for four South African languages. In Proc. Interspeech 2017, pages 2178–2182, Stockholm, Sweden.

Adams Nikki, Bills Aric, Conners Thomas, David Anne, Dubinski Eyal, Fiscus Jonathan G., Gann Ketty, Harper Mary, Kaiser-Schatzlein Alice, Kazi Michael, Malyska Nicolas, Melot Jennifer, Onaka Akiko, Paget Shelley, Ray Jessica, Richardson Fred, Rytting Anton, and Sinney Shen. 2019. Iarpa babel igbo language pack iarpa-babel306b-v2.0c ldc2019s16. web download.

Linda Chinelo Nkamigbo. 2012. A phonetic analysis of igbo tone. ISCA Archive, The Third International Symposium on Tonal Aspects of Languages.

G.I. Nwaozuzu. 2008. Dialects of the Igbo Language. University of Nigeria Press.

G. Obiamalu and Davidson U. Mbagwu. 2010. Motivations for code-switching among igboenglish bilinguals: A linguistic and sociopsychological survey. OGIRISI: a New Journal of African Studies, 5:27–39.

Sunny Odinye and Gladys Udechukwu. 2016. Igbo and chinese tonal systems: a comparative analysis. Ogirisi: A new Journal of African Studies, Volume 1:48.

Chinyere Ohiri-Aniche. 2007. Stemming the tide of centrifugal forces in igbo orthography. Dialectical Anthropology, 31(4):423–436.

Iroro Orife. 2018. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text.

Douglas O'Shaughnessy. 1987. Speech communication: human and machine. Journal of the Acoustical Society of America.

Daniel S. Park, William Chan, Yu Zhang, Chung-Cheng Chiu, Barret Zoph, Ekin D. Cubuk, and Quoc V. Le. 2019. Specaugment: A simple data augmentation method for automatic speech recognition. Interspeech 2019.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, Alban Desmaison, Andreas Köpf, Edward Yang, Zach DeVito, Martin Raison, Alykhan Tejani, Sasank Chilamkurthy, Benoit Steiner, Lu Fang, Junjie Bai, and Soumith Chintala. 2019. Pytorch: An imperative style, high-performance deep learning library.

S. Poplack. 1979. "sometimes i'll start a sentence in spanish y termino en español": Toward a typology of code-switching.

Yi Ren, Xu Tan, Tao Qin, Sheng Zhao, Zhou Zhao, and Tie-Yan Liu. 2019. Almost unsupervised text to speech and automatic speech recognition. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 5410–5419. PMLR.

Keren Rice. 1992. Language, 68(1):149–156.

Andrew Rosenberg, Yu Zhang, Bhuvana Ramabhadran, Ye Jia, Pedro Moreno, Yonghui Wu, and Zelin Wu. 2019. Speech recognition with augmented synthesized speech.

Steffen Schneider, Alexei Baevski, Ronan Collobert, and Michael Auli. 2019. wav2vec: Unsupervised Pre-Training for Speech Recognition. In Proc. Interspeech 2019, pages 3465–3469.

Mike Schuster and Kuldip Paliwal. 1997. Bidirectional recurrent neural networks. Signal Processing, IEEE Transactions on, 45:2673 – 2681.

Kathleen Siminyu, Sackey Freshia, Jade Abbott, and Vukosi Marivate. 2020. Ai4d – african language dataset challenge.

Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. 2014. Dropout: A simple way to prevent neural networks from overfitting. J. Mach. Learn. Res., 15(1):1929–1958.

Stanley Smith Stevens, John Volkmann, and Edwin B Newman. 1937. A scale for the measurement of the psychological magnitude pitch. Journal of the Acoustical Society of America.

Andros Tjandra, Sakriani Sakti, and Satoshi Nakamura. 2017. Listening while speaking: Speech chain by deep learning.

Jin Xu, Xu Tan, Yi Ren, Tao Qin, Jian Li, Sheng Zhao, and Tie-Yan Liu. 2020. Lrspeech: Extremely low-resource speech synthesis and recognition.

Thomas Zenkel, Ramon Sanabria, Florian Metze, Jan Niehues, Matthias Sperber, Sebastian Stüker, and Alex Waibel. 2017. Comparison of decoding strategies for ctc acoustic models.
