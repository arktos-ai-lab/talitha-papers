> Machine translation (fr) of "Exploring Transliteration-Based Zero-Shot Transfer for Amharic ASR" by Hellina Hailu Nigatu, Hanan Aldarmaki, https://aclanthology.org/2025.africanlp-1.10/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploration du transfert Zero-Shot basé sur la translittération pour l'ASR amharique

Hellina Hailu Nigatu, Hanan Aldarmaki

**Affiliations**  
Hellina Hailu Nigatu  
  
UC Berkeley  
USA, CA  
Hanan Aldarmaki  
  
MBZUAI  
UAE, Abu Dhabi

## Résumé

La performance de la reconnaissance automatique de la parole (ASR) dépend de la disponibilité de jeux de données de parole transcrits — souvent rares ou inexistants pour de nombreuses langues du monde. Cette étude étudie des stratégies alternatives pour combler le déficit de données en utilisant le transfert interlinguistique zero-shot, en tirant parti de la translittération comme méthode pour utiliser les données d'autres langues. Nous expérimentons la translittération à partir de différentes langues sources et démontrons les performances ASR dans un langage à faibles ressources, l'amharique. Nous constatons que les données sources qui s'alignent sur la distribution des caractères des données de test obtiennent les meilleures performances, indépendamment de la famille de langues. Nous expérimentons également le réglage fin avec un minimum de données transcrites dans la langue cible. Nos résultats démontrent que la translittération, en particulier lorsqu’elle est combinée avec un choix stratégique de langues sources, est une approche viable pour améliorer l’ASR dans des environnements zéro-shot et à faibles ressources.

## 1 Introduction

La reconnaissance automatique de la parole (ASR) est une technologie essentielle utilisée dans l’accessibilité numérique, le sous-titrage vidéo et les assistants virtuels. La performance des modèles de reconnaissance automatique de la parole dépend de la disponibilité de grandes quantités de données de parole transcrites pour l'apprentissage supervisé ; pourtant, de telles données font défaut pour la majorité des langues du monde. Les tentatives pour combler ce manque de ressources de données incluent les techniques d'augmentation de données par auto-apprentissage et synthèse vocale (Bartelds et al., 2023 ; Kahn et al.), l'apprentissage par transfert par pré-entraînement multilingue aux côtés de langues bien dotées en ressources (Radford et al., 2022), ou le transfert zero-shot (Żelasko et al., 2020 ; Feng et al., 2021). Les approches zéro-shot sont particulièrement attrayantes dans les contextes à faibles ressources car elles éliminent la nécessité de données alignées dans la langue cible.

Les langues utilisent des scripts d'écriture différents; Par conséquent, le transfert direct zéro coup vers le système d'écriture de la langue cible peut ne pas être possible. Les travaux antérieurs abordent ce défi en s'appuyant sur des transcriptions phonétiques, à savoir l'alphabet phonétique international (API), en tant que système universel qui peut être appliqué en zéro-shot à des langues non vues (par exemple, Feng et al., 2021). Bien que les représentations IPA soient bénéfiques pour la construction de systèmes de reconnaissance vocale sans texte pour les langues non écrites, elles ne conviennent pas aux cas d'utilisation où les utilisateurs interagissent directement avec la sortie ASR, comme la dictée automatique ou le sous-titrage vidéo, car la plupart des gens ne peuvent pas décoder l'IPA. Un autre défi dans l'ASR zéro-shot est que les langues ont des distributions phonétiques différentes. Dans de tels contextes croisés entre langues, une investigation plus approfondie du choix des langues de transfert peut améliorer les performances (Do et al., 2022 ; Khare et al., 2021).

Nous explorons comment utiliser au mieux la translittération comme mécanisme de transfert ASR zero-shot. Nous nous concentrons sur une seule langue à faibles ressources, l’amharique, comme langue cible, et expérimentons l’arabe, le xhosa, le français et l’espagnol comme langues de transfert. Nous avons sélectionné l'arabe et le xhosa en fonction de la famille linguistique et de la distribution phonétique partagée (§3.1), et le français et l'espagnol comme langues bien dotées en ressources mais non apparentées. Nous translittérons automatiquement les transcriptions des langues de transfert dans notre script de langue cible et expérimentons le transfert zero-shot avec les modèles wav2vec2 XLS-R et GMM-HMM (§3.3). Bien que la reconnaissance vocale à coup zéro ait généralement des taux d’erreur élevés (Gao et al., 2021), notre approche démontre des améliorations par rapport aux travaux antérieurs et donne un aperçu des meilleures pratiques pour le transfert interlinguistique.

Contributions Nos résultats démontrent comment la translittération peut être utilisée pour un transfert zero-shot efficace même lorsque la langue source ne couvre pas entièrement les phonèmes de la langue cible (§5.2). Avec seulement 22 heures de données provenant des langues de transfert – ce qui ne représente que 4 % de la taille des données utilisées dans les travaux antérieurs – le transfert zero-shot par translittération entraîne des gains de performance par rapport aux références existantes (§5.3). De plus, avec 10 minutes à une heure de données de la langue cible, nous constatons que la translittération offre un moyen efficace d'augmentation des données, permettant une réduction absolue allant jusqu'à ∼30 % du CER par rapport à l'augmentation avec les scripts de la langue source (§5.4).

## 2 Travaux connexes

Dans cette section, nous décrivons les travaux antérieurs sur la reconnaissance automatique de la parole (RAP) sans apprentissage (zero-shot ASR), l'utilisation de la translittération pour le transfert de RAP, la RAP en amharique, et l'impact de la sélection de la langue de transfert dans la RAP cross-linguale.

ASR zero-shot : Les travaux antérieurs ont exploré l'ASR interlingue zero-shot, s'appuyant principalement sur des transcriptions basées sur l'API et mesurant les taux d'erreur de phonèmes (PER) (Xu et al., 2022) ou les taux d'erreur de tokens phonétiques (PTER) (Żelasko et al., 2020). Les paramètres interlingues impliquent des modèles acoustiques partagés entraînés sur une ou plusieurs langues et testés sur une ou plusieurs langues non vues. Cependant, la performance dans ce cadre zero-shot présente des taux d'erreur élevés, de l'ordre de 70 à 90 % (Gao et al., 2021). Les travaux antérieurs se sont appuyés sur les connaissances linguistiques pour améliorer l'ASR zero-shot sous ces contraintes : Xu et al. (2022) ont mis en correspondance les phonèmes entre les langues de transfert et les langues cibles en se basant sur la distance d'édition entre les traits articulatoires afin de capturer les phonèmes hors vocabulaire (OOV) dans la langue cible. Gao et al. (2021) améliorent l'ASR zero-shot en ajoutant des plongements linguistiques pour capturer la « similarité phylogénétique et l'inventaire phonétique » de la langue cible, en plus de masquer les tokens phonétiques qui n'existent pas dans la langue cible. Cependant, l'ASR cross-lingual basée sur l'API nécessite une cartographie inverse vers l'orthographe originale des langues cibles lorsqu'elle est utilisée dans des applications destinées aux utilisateurs. En outre, PER et PTER ne reflètent pas les performances au niveau du mot, qui est l'unité de base pour de nombreuses langues.

ASR amharique : Des travaux antérieurs ont étudié à la fois des systèmes ASR à tir nul et supervisés pour l'amharique. Tachbelie et al. (2014) ont constaté que l'utilisation de morphèmes dans la modélisation lexicale et linguistique a conduit à un gain de performance amélioré pour l'amharique avec les modèles GMM-HMM. Dans les contextes multilingues, Whisper (Radford et al., 2022) qui contient 32 heures de discours en amharique avec un corpus traduit en anglais rapporte un WER de 140%. MMS (Pratap et al., 2023) qui contient des données de parole amharique a atteint 52,9% WER avec décodage CTC et 30,1% WER avec un modèle de langage externe pour l'amharique. Les travaux antérieurs (Feng et al., 2021) ont inclus l'amharique dans un cadre interlingue et ont constaté que, lors de l'utilisation d'un modèle de langage monolingue 3-gramme pour le décodage, le taux d'erreur de phonèmes (PER) pour l'amharique était de 74,8 % sur les données Babel (Gales et al., 2014). Żelasko et al. (2020) ont obtenu une performance similaire pour l’amharique dans le transfert interlinguistique zero-shot avec un PTER de 75,2% sur l’ensemble de données Babel.

Sélection de la langue de transfert: Des travaux antérieurs ont montré que la similitude phonétique du transfert et des langues cibles améliore les performances (Khare et al., 2021; Tachbelie et al., 2020a). Les phonèmes qui ne sont pas partagés entre les langues de transfert et les langues cibles souffrent d’ASR multilingue (Li et al., 2022; Khare et al., 2021). Do et al. (2022) ont constaté que les langues ayant des scores de Similarité Angulaire des Fréquences de Phonèmes (ASPF) plus élevés étaient de meilleures langues de transfert pour la synthèse vocale (SV) cross-linguale par rapport à la sélection d'une langue de transfert basée sur la famille linguistique. Tachbelie et al. (2020b) ont utilisé le chevauchement phonétique pour sélectionner une langue de transfert pour entraîner un modèle acoustique et tester la performance ASR sur la langue cible. Toutefois, Tachbelie et coll. (2020b) ont utilisé un dictionnaire phonétique et un modèle linguistique dans la langue cible.

Translittération : Lorsque l’orthographe de la langue de transfert est différente de celle de la langue cible, une solution possible est d’utiliser la translittération. En translittérant toutes les transcriptions dans un contexte multilingue vers un seul système d'écriture, les modèles peuvent bénéficier plus efficacement du transfert interlingue (Datta et al.). La translittération a également été utilisée comme stratégie d'augmentation de données : Khare et al. (2021) ont constaté que le pré-entraînement supplémentaire d'un modèle sur des données anglaises translittérées avant le réglage fin sur des données de langue cible améliorait les performances pour toutes les langues de leurs expériences, sauf l'amharique. Au mieux de nos connaissances, le transfert zero-shot avec translittération n'a pas été exploré.

## 3 ASR Zero-Shot basé sur la translittération pour l'amharique

Comme décrit dans la section précédente, la plupart des travaux antérieurs sur la reconnaissance automatique de la parole (RAP) sans apprentissage (zero-shot) sont basés sur des transcriptions phonétiques, ce qui limite l'utilisabilité du système de RAP résultant. En outre, les travaux précédents montrent des performances relativement faibles en ASR zero-shot pour l'amharique, même mesurées en taux d'erreur de phonèmes, par rapport à d'autres langues. Nous utilisons la translittération comme moyen d'atteindre la reconnaissance automatique de la parole (ASR) en zéro-shot directement dans l'orthographe de la langue cible. De plus, nous expérimentons avec quatre langues de transfert, en examinant la couverture phonétique et l'approximation par translittération. Nous expérimentons avec le réglage fin d'un modèle XLS-R pour l'ASR zero-shot. De plus, nous expérimentons des modèles GMM-HMM avec un modèle linguistique (ML) entraîné dans les données de la langue cible. Nous rapportons les performances en termes de taux d'erreur de mots (WER), de taux d'erreur de caractères (CER) et de taux d'erreur de tokens de phones (PTER).

## 3.1 Langues source et cible

Il existe plusieurs stratégies pour sélectionner les langues de transfert dans les systèmes de traitement de la parole cross-lingual, telles que l'utilisation de la similarité dans la distribution phonétique des unigrammes pour la reconnaissance automatique de la parole (Khare et al., 2021), ou la Similarité Angulaire des Fréquences de Phonèmes (ASPF) (Do et al., 2022). L’inadéquation des inventaires phonétiques entre les langues source et cible présente un défi pour l’ASR interlinguistique zero-shot, ce qui dégrade les performances (§2). Nous expérimentons avec la langue de transfert (1) de la même famille linguistique (arabe) (2) la couverture phonétique des unigrammes maximale (xhosa), et (3) des langues plus dotées en ressources et non apparentées (espagnol et français).

Langue cible : l'amharique est une langue afro-sémitique parlée en Éthiopie. Il est écrit en utilisant l'alphabet guèze (Adugna, 2023) et possède un système d'écriture abugida, qui consiste en des séquences consonne-voyelle écrites comme une unité. L'amharique a 38 phonèmes (31 consonnes et 7 voyelles) (Leslau, 2000). Il comprend des sons glottalisés ou éjectifs que l'on ne trouve pas dans de nombreuses langues mieux dotées en ressources (Tachbelie et al., 2014).

La langue source : l'arabe est une langue afro-sémitique, qui appartient à la même famille de langues que l'amharique. La langue arabe ne possède que trois voyelles avec des versions longues et courtes (ara, 2023) et les voyelles courtes ne sont pas toujours marquées à l'écrit, car elles se présentent sous la forme de diacritiques (Contributors to Wikimedia projects, 2023).

Langue source : Le xhosa est une langue nigéro-congolaise parlée en Afrique australe. Il utilise l'écriture latine et est connu pour avoir une lourde charge de sons de clic. Le xhosa a 30 phonèmes communs avec l'amharique, la couverture la plus élevée de toutes nos autres langues de transfert. Plus précisément, le xhosa couvre les 5 phonèmes éjectifs (k', p', t', /t͡s'/, /t͡ʃ'/) en amharique qui ne se trouvent dans aucune des trois autres langues de transfert.

Langue source: L'espagnol est une langue indo-européenne qui utilise l'écriture latine. Il a 5 voyelles et moins de 20 consonnes (Hualde, 2005) ; il ne couvre que 21 des 38 phonèmes en amharique. L'espagnol est considéré comme une langue à haut niveau de ressources en fonction de la disponibilité des données, du nombre de locuteurs et de la disponibilité des technologies linguistiques.

Langue source : le français est une langue indo-européenne qui utilise également l'alphabet latin. Il est également considéré comme une langue à ressources élevées. Le français couvre 23 des 38 phonèmes de l'amharique.

## 3.2 Translittération

Nous translittérons les transcriptions de la langue de transfert vers le système d'écriture de la langue cible. Aucune des langues ne couvre entièrement les phonèmes de la langue cible (voir Tableau 2). Il existe également des phonèmes dans les langues sources qui n'existent pas en amharique. Dans les deux cas, le processus de translittération approxime les phonèmes vers la langue cible de manière à maximiser la couverture ; par exemple, le caractère arabe « غ » /ɣ/ est translittéré en guèze « ግ » /g/. Pour le xhosa, le français et l'espagnol, nous avons utilisé l'API google-transliteration-api et pour l'arabe, nous avons construit un translittérateur à base de règles.

p03-02.png

Tableau 1 : Exemples d'entrées de lexique pour l'entraînement (arabe et xhosa) et le test (amharique). Nous présentons à la fois les transcriptions originales et celles en API pour faciliter la lecture.

## 3.3 Modèles

Les modèles GMM-HMM sont des modèles ASR traditionnels, dans lesquels la distribution des caractéristiques acoustiques à chaque pas de temps est modélisée en tant que modèles de mélange gaussien (GMM), et les transitions entre les téléphones (ou sous-phones) sont modélisées à l'aide de HMM. Pour l'inférence, un transducteur de grammaire au niveau des mots G, un lexique de prononciation L, un graphe de dépendance contextuelle C et des états HMM appris H sont utilisés pour créer un graphe WFST pour le décodage. Pour utiliser cette architecture dans un transfert sans apprentissage (zero-shot transfer), nous créons un lexique d'entraînement en utilisant les mots translittérés de nos langues de transfert. Chaque entrée du lexique se compose d'un mot de langue source translittéré, ainsi que de la séquence de caractères Ge'ez que nous utilisons à la place des phonèmes. Pour le lexique de prononciation, nous divisons les séquences consonne-voyelle du script Ge'ez de sorte que chaque caractère résultant représente un seul phonème. Le tableau 1 présente des exemples d'entrées de lexique. Pour le décodage, nous utilisons un lexique amharique et un modèle de langage. Ainsi, les graphes L et G au moment du test incluent des mots dans la langue cible, qui sont combinés avec les graphes H et C entraînés sur les données de langue de transfert translittérées pour créer notre graphe de décodage. De cette manière, le modèle est équipé de connaissances de la langue cible sans avoir besoin de données de parole alignées.

XLS-R-53 est un modèle acoustique neuronal de bout en bout auto-supervisé pré-entraîné sur 56k heures de 53 langues (Conneau et al., 2021). Le modèle peut être ajusté pour la reconnaissance vocale en ajoutant une couche de projection linéaire et en l'optimisant à l'aide de la perte CTC (Conneau et al., 2021). Pour notre proposition de reconnaissance automatique de la parole zéro-shot basée sur la translittération, nous utilisons les audios et les transcriptions translittérées des langues sources pour ajuster le modèle XLS-R. Ainsi, le modèle est entraîné à prédire directement les graphèmes de notre langue cible.

## 4 Paramètres expérimentaux

Dans cette section, nous décrivons les ensembles de données que nous avons utilisés pour nos expériences, les paramètres d'entraînement de nos modèles et les combinaisons de langues que nous avons essayées.

## 4.1 Jeux de données

Le tableau 2 montre les ensembles de données que nous avons utilisés pour chacune de nos langues de transfert. Pour l'arabe, la majorité des ensembles de données de discours ne contiennent pas de diacritiques (Aldarmaki et Ghannam, 2023), ce qui est un défaut qui peut avoir un impact négatif sur l'efficacité de la translittération. Par conséquent, nous avons utilisé le jeu de données ClArTTS (Kulkarni et al., 2023), qui consiste en une parole lue par un seul locuteur masculin en arabe classique et est transcrite avec des diacritiques complets. Pour contrôler l'effet de la taille des données sur les performances, nous sous-échantillonnons tous les jeux de données d'entraînement pour correspondre à la taille du plus petit jeu de données, qui est d'environ 12 heures.

Pour l'amharique, nous utilisons deux jeux de données publics : FLEURS (Conneau et al., 2022) et ALFFA (Tachbelie et al., 2014). FLEURS est un corpus parallèle de lecture en 102 langues, constitué de phrases traduites de Wikipédia en anglais, avec environ 12 heures de parole par langue. L'ensemble de test amharique de FLEURS comprend 516 énoncés. Dans toutes nos expériences avec l'ensemble de test FLEURS, nous avons effectué à la fois l'hypothèse et les prédictions à travers le normalisateur de Whipser. ALFFA contient environ 20 heures de discours en amharique du domaine de l'actualité. Les transcriptions pour ALFFA ont été segmentées à l'aide de Morfessor (Creutz et Lagus, 2005) pour obtenir des morphèmes; nous avons reconstruit manuellement les transcriptions de l'ensemble de test, qui comporte 359 énoncés, car nous nous intéressons à la performance au niveau des mots. Nous avons également utilisé l’ensemble de données de Babel (Gales et al., 2014), qui contient des données de conversation téléphonique scriptées, pour les comparer à des travaux antérieurs. Nous avons rééchantillonné toutes les données à 16 kHz.

## 4.2 Modèle GMM-HMM

Nous avons entraîné des modèles GMM-HMM triphones en utilisant la boîte à outils Kaldi sur les données translittérées en arabe et en xhosa. Comme décrit dans la section §3, nous avons utilisé les mots translittérés dans les deux langues pour créer le lexique d'apprentissage. Pour le décodage en amharique, nous avons créé un lexique à partir de données textuelles en langue amharique (Azime et Mohammed, 2021). Pour les expériences utilisant une seule langue source pour l'apprentissage, nous avons utilisé le même lexique d'apprentissage avec des mots translittérés des deux langues pour éviter les caractères OOV lors du décodage. Par conséquent, les phonèmes qui ne sont pas en arabe mais qui sont en xhosa, par exemple, seraient initialisés mais non entraînés.

Transfert monolingue vs multilingue Pour nos expériences GMM-HMM, nous avons sélectionné les langues avec la couverture phonétique la plus élevée et la plus faible avec notre langue cible : l'arabe et le xhosa. Nous avons entraîné des modèles monolingues en utilisant des données de chaque langue et des modèles de transfert multilingues avec des données combinées des deux langues.

## 4.3 wav2vec2 XLS-R

Entraînement Comme décrit dans la §3, nous effectuons le réglage fin de XLS-R en utilisant des données translittérées de nos langues de transfert. Nous avons utilisé le modèle XLS-R 53 (Conneau et al., 2021) qui a 317M paramètres. Le modèle a été entraîné sur un total de 56K heures de données provenant de 53 langues, ce qui inclut l'arabe, le français et l'espagnol, mais pas l'amharique ou le xhosa. Nous avons expérimenté avec différents taux d'apprentissage [3e-5, 1e-4, 1e-6, 3e-4] et utilisé un planificateur de taux d'apprentissage linéaire avec 500 étapes comme échauffement. Nous avons entraîné pendant un maximum de 18.5K étapes, avec un arrêt précoce basé sur la performance sur l'ensemble de validation. Toutes nos expériences ont été menées sur deux GPUs Titan RTX de 24GB avec la version CUDA 11.2.

p05-01.png

Tableau 2 : Comparaison du chevauchement des phonèmes et des jeux de données utilisés pour les langues de transfert. Le xhosa a le plus grand nombre de phonèmes communs avec l'amharique, tandis que l'espagnol a le plus faible. Les jeux de données varient selon le domaine et la durée, le jeu de données espagnol indiquant le nombre d'heures validées. Tous les jeux de données ont été sous-échantillonnés pour correspondre à la taille du jeu de données arabe pour l'uniformité.

p05-02.png

Figure 1 : Fréquence logarithmique des caractères dans les ensembles d'entraînement (jaune) comparée à l'ensemble de test FLEURS (bleu). Seuls les caractères ayant une fréquence relative minimale de 0,01 dans tous les ensembles sont inclus dans la visualisation.

p05-03.png

Tableau 3 : Performance en zéro-shot sur les ensembles de test pour l'amharique en utilisant les modèles GMM-HMM et XLS-R Nous rapportons les performances lors de l'entraînement avec uniquement des données en arabe, uniquement des données en xhosa, ou les deux (combinées).

Nous expérimentons le transfert monolingue où nous nous entraînons sur une quantité égale de données translittérées de chacune des langues de transfert séparément. Il en résulte quatre modèles entraînés sur des transcriptions translittérées et des données vocales dans chacune des langues de transfert. Ensuite, nous nous sommes entraînés sur des paires des quatre langues, ce qui donne 6 paires uniques pour le transfert multilingue.

Comparaison avec les modèles GMM-HMM Pour comparer avec les modèles GMM-HMM, nous avons utilisé les données de (Azime et Mohammed, 2021) pour entraîner un modèle de langage trigramme pour le décodage en utilisant le kit d'outils SIRLM. La fusion superficielle avec ce LM externe n'est utilisée que pour la comparaison avec la performance des GMM-HMM, garantissant que nos résultats dans d'autres configurations sont entièrement zero-shot.

## 5 Résultats

Dans cette section, nous rapportons les résultats des différents paramètres expérimentaux décrits ci-dessus.

## 5.1 Transfert avec GMM-HMM

Comme le montre le tableau 3, nous constatons que les modèles GMM-HMM surpassent les modèles XLS-R dans les configurations zero-shot en termes de WER. Le modèle XLS-R, en revanche, a obtenu un CER similaire ou légèrement meilleur, mais un WER beaucoup plus élevé, car le modèle n'a pas pu prédire les mots corrects dans la langue cible. Dans la configuration GMM-HMM, nous appliquons la structure de la langue pendant le temps de test à travers un lexique amharique et un LM amharique. L'ajout d'un LM externe pour le décodage avec le modèle XLS-R a amélioré le WER mais seulement légèrement, ce qui montre l'avantage du modèle HMM où la structure du langage cible peut être incorporée au moment du décodage. Nous voyons ces modèles dans des exemples pour les deux ensembles de tests en utilisant le modèle combiné arabe-Xhosa dans la figure 2. Bien que les phrases complètes n'aient pas de sens, nous voyons mis en évidence en vert des mots complets qui ont été capturés par le modèle GMM-HMM. Dans l'exemple de l'ALFFA dans la figure 2, nous voyons le premier mot mis en évidence en rouge ayant un son similaire avec le mot dans l'hypothèse mais un sens complètement sans rapport: le mot dans l'hypothèse dit "ye biraw" signifiant "La bière" tandis que le mot dans la prédiction dit "ye birow" signifiant "Le bureau". Le tableau 3 présente également les résultats obtenus en utilisant des données uniquement en arabe et uniquement en xhosa pour l'entraînement; nous constatons que les modèles uniquement en xhosa surpassent les modèles uniquement en arabe. Cela est probablement dû à la plus grande couverture des phonèmes amhariques en xhosa par rapport à l'arabe.

La meilleure performance est obtenue lorsque les deux langues sont combinées.

p06-01.png

Tableau 4 : Performance des modèles entraînés dans des contextes monolingues et multilingues. Les modèles entraînés sur des données en espagnol et en xhosa surpassent significativement les modèles entraînés sur des données en arabe et en français. Associer les langues de transfert les moins performantes avec celles qui le sont davantage améliore la performance.

p06-02.png

Tableau 5 : Pourcentage de caractères qui ne sont pas présents dans les ensembles de test mais qui sont présents dans l'ensemble d'entraînement des données translittérées. Chaque pourcentage quantifie le pourcentage du nombre total de caractères dans l'ensemble d'entraînement total que les caractères uniques représentent.

p06-03.png

Figure 2 : Échantillons montrant les prédictions du modèle GMM-HMM entraîné sur des données arabe-xhosa Bien que les phrases complètes des prédictions n’aient pas de sens, les mots et les caractères que le modèle a correctement prédits sont surlignés en vert.

## 5.2 Transfert avec XLS-R

Nous constatons que le modèle XLS-R monolingue entraîné sur le xhosa surpasse tous les autres modèles pour les deux ensembles de données, sauf pour le CER sur l'ensemble de données ALFFA où le modèle entraîné en espagnol surpasse (voir le tableau 4). Le modèle français est le moins performant dans les deux contextes et pour les deux mesures. Fait intéressant, le français a une performance inférieure à celle de l'espagnol malgré un plus grand chevauchement avec les phonèmes amhariques. Nous émettons l'hypothèse que les bonnes performances du modèle Xhosa peuvent s'expliquer par la couverture de 30 des 38 phonèmes de l'amharique par le Xhosa. De plus, puisque nous avons effectué une approximation douce par translittération (§3.2), nous émettons l'hypothèse que même si le phonème n'est pas présent dans la langue, la translittération pourrait encore approximer le caractère représentant le phonème.

p07-01.png

Tableau 6 : Comparaison de nos deux meilleurs modèles avec les performances rapportées dans les travaux antérieurs. Avec seulement 4 % de la taille des données d'entraînement et deux langues de transfert, notre meilleur modèle surpasse le PTER rapporté en ASR zero-shot pour l'amharique.

Pour mieux comprendre l'écart de performance, nous avons examiné la distribution des caractères dans les ensembles de test et les données d'entraînement translittérées de chacune des langues. La figure 1 montre des graphiques radar de chaque distribution en termes de fréquences logarithmiques (le logarithme est utilisé pour permettre une visualisation interprétable de la distribution de puissance des caractères). En raison du grand nombre de caractères composites dans l'alphabet amharique, nous n'affichons que les caractères ayant une fréquence normalisée relative minimale de 0,01 dans chaque ensemble. Les graphiques montrent un modèle clair: les ensembles de train Xhosa et espagnol ont une meilleure couverture des caractères fréquents dans l'ensemble de test. L'arabe manque de nombreux caractères fréquents, et le français inclut une fréquence relative élevée de caractères qui sont peu fréquents dans l'ensemble de test. Comme le montre le tableau 5, le français et l'arabe ont des caractères qui ne sont pas présents dans l'ensemble de test et qui représentent un pourcentage plus élevé de leur nombre total de caractères. Par exemple, les caractères qui se trouvent dans l'ensemble d'apprentissage du français translittéré, mais pas dans l'ensemble de test ALFFA, représentent 11,23 % du total. D'autre part, pour les ensembles d'entraînement de l'espagnol et du xhosa, les caractères qui existent dans l'ensemble d'entraînement mais qui n'existent pas dans l'ensemble de test représentent moins de 4 % du total. Cette analyse suggère que la distribution des caractères joue un rôle plus important que la couverture des phonèmes dans la performance du zero-shot.

Transfert multilingue Lors des tests avec des modèles entraînés en combinant deux langues, nous constatons que la combinaison de l'espagnol et du xhosa donne les meilleurs résultats, ce qui est attendu puisque les deux langues avaient les deux meilleurs résultats en configuration monolingue. La combinaison des modèles les moins performants a abouti à une amélioration des performances dans l'une ou l'autre des langues indépendamment pour ALFFA (86,67 % avec l'arabe uniquement et 87,29 % en français uniquement à 85,57 % en français-arabe combiné). Cependant, pour FLEURS, les performances se sont dégradées, avec une augmentation absolue de 3 % du CER par rapport au modèle français uniquement et une augmentation de 5 % du CER par rapport au modèle arabe uniquement. Nous constatons également que l'appariement des langues de transfert les moins performantes avec les langues les plus performantes améliore les performances sur les modèles monolingues: l'appariement des données arabes et xhosa a réduit le CER du modèle arabe uniquement d'une baisse absolue de 10% pour les deux ensembles de tests.

## 5.3 Comparaison avec les références

Nous comparons avec deux travaux précédents qui expérimentent l’amharique en zero-shot: Feng et al (2021) ont entraîné des modèles hybrides DNN-HMM avec des données d’entraînement provenant de 12 langues phonétiquement diverses et testées de manière interlinguistique sur l’amharique. Żelasko et al. (2020) ont entraîné un modèle ASR de bout en bout avec perte de CTC sur 12 langues et testé sur l’amharique. Les deux travaux entraînent des modèles avec des transcriptions en API et rapportent respectivement le taux d'erreur de phones (PER) et le taux d'erreur de tokens de phones (PTER) sur le jeu de données Babel. Dans le tableau 6, nous montrons les résultats rapportés pour nos deux meilleurs modèles sur Babel et les comparons aux lignes de base. Puisque nos modèles sont entraînés à prédire les graphèmes de la langue cible, nous utilisons le convertisseur graphème-phonème (g2p) de LanguageNet, également utilisé dans (Żelasko et al., 2020), pour convertir les prédictions de notre modèle et l'hypothèse Babel en API. Nous calculons ensuite le PTER sur les transcriptions IPA. Avec seulement 4% de la taille des données d'entraînement par rapport aux travaux précédents, notre modèle le plus performant entraîné avec seulement deux langues surpasse les lignes de base.

## 5.4 Ajustement fin few-shot

Comme le note la section 2, les performances de la reconnaissance automatique de la parole (RAP) croisée multilingue en zéro-shot présentent généralement des taux d'erreur élevés, même au niveau des phonèmes. Par conséquent, nous étudions la performance d'un réglage plus fin des modèles ASR dans des paramètres à faibles ressources, où nous n'utilisons que 10 minutes à 1 heure de données de la langue cible. Dans ce contexte, les données translittérées servent de forme d'augmentation de données, où le modèle est d'abord ajusté finement sur les langues sources, puis optimisé davantage sur la langue cible. Pour ces expériences, nous avons utilisé un planificateur de taux d'apprentissage linéaire avec 100 étapes comme échauffement et nous avons entraîné des modèles avec des étapes plus petites en fonction de la taille des données pour éviter le sur-ajustement. À titre de comparaison, nous (1) ajustons directement XLS-R sur les données cibles en amharique et (2) ajustons XLS-R avec des données de langue de transfert sans translittération, puis ajustons davantage les données en amharique. Les résultats sont présentés dans le tableau 7.

p08-01.png

Tableau 7 : Performances de XLS-R ajustées avec de petites quantités de données en amharique, de 10 minutes à 1 heure. Nous avons comparé l'ajustement direct sur les données en amharique et l'ajustement préalable avec les données de la langue de transfert, l'écriture originale ou l'écriture translittérée.

Nous notons comment un nouvel ajustement fin avec de petites quantités de données supervisées dans la langue cible entraîne des améliorations significatives des performances. Avec 20 minutes ou plus, nous observons de grandes réductions des taux d'erreur. Nous observons que le modèle entraîné sur les données translittérées surpasse à la fois le modèle entraîné sur les transcriptions sources originales (jusqu'à 30% de réduction absolue du CER) ainsi que le modèle directement affiné sur les seules données amhariques. L'écart de performance entre les trois configurations est le plus marqué lorsque les données sont plus petites, ce qui indique les avantages de l'utilisation de la translittération avec des langues de transfert soigneusement sélectionnées pour les ASR peu dotés. Comparé au zéro-shot, nous observons une réduction absolue d'environ 40% et 10% du CER et du WER, respectivement, avec 30 minutes de données amhariques.

## 6 Discussion

Nos expériences montrent comment utiliser la translittération pour le transfert zero-shot dans des contextes à faibles ressources. Avec seulement une fraction de la taille des données d'entraînement par rapport aux travaux antérieurs, notre modèle le plus performant surpasse les performances rapportées sur l'amharique dans un cadre zero-shot. De plus, en nous entraînant sur des données translittérées, nous prédisons directement dans l'orthographe de la langue cible.

Les taux d'erreur dans la reconnaissance automatique de la parole (ASR) en mode zero-shot sont généralement élevés pour une utilisation directe des systèmes (Gao et al., 2021). Cependant, les approches zero-shot nous donnent des indications sur la manière de sélectionner au mieux les langues de transfert lorsque nous disposons de données limitées. Conformément aux travaux antérieurs, nous constatons que les langues qui ont une couverture phonétique unigram élevée avec la langue cible sont de meilleures langues de transfert. En outre, nous constatons que grâce à une approximation douce via la translittération, même les langues qui n'ont pas une couverture phonétique élevée peuvent être de bonnes langues de transfert. Notre analyse révèle que les langues de transfert avec le taux le plus faible de caractères hors vocabulaire (OOV) après translittération dans l'ensemble de test cible fonctionnent le mieux comme langues de transfert, indépendamment de leur famille linguistique ou de leur degré de couverture phonétique inhérente.

Dans les paramètres zero-shot, les modèles GMM-HMM résultent en un WER significativement plus faible, ce qui est attribué au fait que les modèles incorporent le lexique de la langue cible dans le décodage, contrairement aux modèles de bout en bout qui manquent de telles connaissances linguistiques sans entraînement supervisé. Cependant, le CER est beaucoup plus faible en utilisant le modèle XLS-R. Dans les configurations à faibles ressources, avec 10 minutes à 1 heure de données d'entraînement dans la langue cible, la translittération améliore les performances par rapport au réglage fin direct dans la langue cible ou à l'utilisation des langues de transfert sans translittération.

## 7 Conclusion

Dans cette étude, nous avons exploré l'utilisation de la translittération pour le transfert ASR interlingue zero-shot et à faibles ressources. Nous constatons qu’avec une sélection minutieuse des langues sources, en utilisant 22 heures de données sources, nous pouvons construire des systèmes ASR zéro coup qui peuvent transcrire des mots directement dans l’orthographe de la langue cible. Avec de petites quantités de données transcrites dans la langue cible, des réductions importantes des taux d'erreur peuvent être obtenues en utilisant la translittération pour l'augmentation des données.

## Limites

Bien que nos résultats montrent des résultats prometteurs pour le transfert zero-shot pour l'amharique, il existe plusieurs pistes d'amélioration. Premièrement, les données arabes et françaises sont limitées par domaine. Les données arabes sont en outre limitées par la présence d'un seul locuteur. Comme discuté dans la section 4.1, nous n'avons pas pu trouver de données multilocuteurs diversifiées en domaine avec des marqueurs diacritiques pour l'arabe. Bien qu'il s'agisse d'une limitation, elle reflète également l'état réel de la construction de technologies linguistiques pour les langues à faibles ressources. Nos travaux actuels explorent jusqu’où nous pouvons aller avec les données et les outils qui sont actuellement à notre disposition dans un contexte à faibles ressources. Pour les travaux futurs, nous explorerons l'utilisation de méthodes automatisées pour ajouter des marqueurs diacritiques aux ensembles de données arabes existants. De plus, nous avons été limités à essayer des transferts multilingues avec seulement deux langues de transfert en raison des contraintes de ressources de calcul. Cependant, nos résultats démontrent encore que notre approche basée sur la translittération surpasse les performances précédemment rapportées pour la reconnaissance automatique de la parole zéro-shot pour l'amharique. Les travaux futurs pourront explorer l'ajout de davantage de langues et l'essai de plus de combinaisons de langues dans le cadre multilingue. De plus, notre travail s'est concentré sur une seule langue cible ; les travaux futurs pourraient explorer notre approche sur plus de langues.

## Notes

1 Les données, le code et les modèles seront disponibles sur https://github.com/hhnigatu/ASR-via-Translitration

2 https://www.omniglot.com/writing/ethiopic.htm

3 https://wals.info/chapter/7

4 https://www.omniglot.com/writing/xhosa.htm

5 pypi.org/project/google-transliteration-api

6 Par exemple, ራ /ra/ est divisé en les caractères ር /r/ et ኣ /a/.

7 Nous avons effectué des expériences préliminaires sans marques diacritiques et obtenu des performances médiocres.

8 https://pypi.org/project/whisper-normalizer

9 https://kaldi-asr.org

10 Nous avons expérimenté l'entraînement adaptatif aux locuteurs (SAT), mais nous avons constaté que les modèles de triphones indépendants des locuteurs donnent de meilleurs résultats. Cela est en accord avec les travaux antérieurs (Rouhe et al., 2022) sur les langues peu dotées en ressources utilisant GMM-HMM.

11 Le modèle inclut des données en arabe de Common Voice. Bien que le xhosa ne soit pas inclus, les données d'entraînement de XLS-R incluent le zoulou, une langue apparentée et mutuellement intelligible avec le xhosa (Spiegler et al., 2010).

12 http://www.speech.sri.com/projects/srilm

13 https://github.com/uiuc-sst/g2ps

## Références

The Arabic Alphabet: Vowels. [Online; accessed 14. Dec. 2023].

Gabe Adugna. 2023. Research: Language Learning - Amharic: Home. [Online; accessed 14. Dec. 2023].

Hanan Aldarmaki and Ahmad Ghannam. 2023. Diacritic Recognition Performance in Arabic ASR. In Proc. INTERSPEECH 2023, pages 361–365.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Israel Abebe Azime and Nebil Mohammed. 2021. An amharic news text classification dataset. In AfricaNLP.

Martijn Bartelds, Nay San, Bradley McDonnell, Dan Jurafsky, and Martijn Wieling. 2023. Making More of Little Data: Improving Low-Resource Automatic Speech Recognition Using Data Augmentation. ACL Anthology, pages 715–729.

Alexis Conneau, Alexei Baevski, Ronan Collobert, Abdelrahman Mohamed, and Michael Auli. 2021. Unsupervised Cross-Lingual Representation Learning for Speech Recognition.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2022. FLEURS: Few-shot Learning Evaluation of Universal Representations of Speech. arXiv.

Contributors to Wikimedia projects. 2023. Arabic diacritics - Wikipedia. [Online; accessed 14. Dec. 2023].

Mathias Creutz and K. Lagus. 2005. Unsupervised morpheme segmentation and morphology induction from text corpora using morfessor 1.0.

Arindrima Datta, Bhuvana Ramabhadran, Jesse Emond, Anjuli Kannan, and Brian Roark. Language-Agnostic Multilingual Modeling. In ICASSP 2020 - 2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 04–08. IEEE.

Nic J. de Vries, Marelie H. Davel, Jaco Badenhorst, Willem D. Basson, Febe de Wet, Etienne Barnard, and Alta de Waal. 2014. A smartphone-based ASR data collection tool for under-resourced languages. Speech Communication, 56:119–131.

Phat Do, Matt Coler, Jelske Dijkstra, and Esther Klabbers. 2022. Text-to-Speech for Under-Resourced Languages: Phoneme Mapping and Source Language Selection in Transfer Learning. ACL Anthology, pages 16–22.

Siyuan Feng, Piotr Żelasko, Laureano Moro-Velázquez, Ali Abavisani, Mark Hasegawa-Johnson, Odette Scharenborg, and Najim Dehak. 2021. How Phonotactics Affect Multilingual and Zero-Shot ASR Performance.

M. Gales, K. Knill, A. Ragni, and S. Rath. 2014. Speech recognition and keyword spotting for low-resource languages: Babel project research at CUED. Workshop on Spoken Language Technologies for Under-resourced Languages.

Heting Gao, Junrui Ni, Yang Zhang, Kaizhi Qian, Shiyu Chang, and Mark Hasegawa-Johnson. 2021. Zero-Shot Cross-Lingual Phonetic Recognition with External Language Embedding.

José Ignacio Hualde. 2005. The sounds of spanish.

Jacob Kahn, Ann Lee, and Awni Hannun. Self-Training for End-to-End Speech Recognition. In ICASSP 2020 - 2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 04–08. IEEE.

Shreya Khare, Ashish R. Mittal, Anuj Diwan, Sunita Sarawagi, P. Jyothi, and Samarth Bharadwaj. 2021. Low Resource ASR: The Surprising Effectiveness of High Resource Transliteration. Interspeech.

Ajinkya Kulkarni, Atharva Kulkarni, Sara Abedalmon'em Mohammad Shatnawi, and Hanan Aldarmaki. 2023. ClArTTS: An Open-Source Classical Arabic Text-to-Speech Corpus. In Proc. INTERSPEECH 2023, pages 5511–5515.

Wolf Leslau. 2000. Introductory grammar of Amharic, volume 21. Otto Harrassowitz Verlag.

Xinjian Li, Florian Metze, David R. Mortensen, Alan W. Black, and Shinji Watanabe. 2022. ASR2K: Speech Recognition for Around 2000 Languages without Audio.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling Speech Technology to 1,000+ Languages. arXiv.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust Speech Recognition via Large-Scale Weak Supervision. arXiv.

Aku Rouhe, Anja Virkkunen, Juho Leinonen, and Mikko Kurimo. 2022. Low Resource Comparison of Attention-based and Hybrid ASR Exploiting wav2vec 2.0. In Proc. Interspeech 2022, pages 3543–3547.

Sebastian Spiegler, Andrew van der Spuy, and Peter A. Flach. 2010. Ukwabelana - An open-source morphological Zulu corpus. ACL Anthology, pages 1020–1028.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Laurent Besacier. 2014. Using different acoustic, lexical and language modeling units for ASR of an under-resourced language – Amharic. Speech Communication, 56:181–194.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020a. Analysis of GlobalPhone and Ethiopian languages speech corpora for multilingual ASR. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4152–4156, Marseille, France. European Language Resources Association.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Tanja Schultz. 2020b. DNN-based multilingual automatic speech recognition for Wolaytta using Oromo speech. In Proceedings of the 1st Joint Workshop on Spoken Language Technologies for Under-resourced languages (SLTU) and Collaboration and Computing for Under-Resourced Languages (CCURL), pages 265–270, Marseille, France. European Language Resources association.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021. VoxPopuli: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 993–1003, Online. Association for Computational Linguistics.

Qiantong Xu, Alexei Baevski, and Michael Auli. 2022. Simple and Effective Zero-shot Cross-lingual Phoneme Recognition.

Piotr Żelasko, Laureano Moro-Velázquez, Mark Hasegawa-Johnson, Odette Scharenborg, and Najim Dehak. 2020. That Sounds Familiar: An Analysis of Phonetic Representations Transfer Across Languages.
