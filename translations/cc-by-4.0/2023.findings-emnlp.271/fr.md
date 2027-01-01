> Machine translation (fr) of "Evaluating Emotion Arcs Across Languages: Bridging the Global Divide in Sentiment Analysis" by Daniela Teodorescu, Saif Mohammad, https://aclanthology.org/2023.findings-emnlp.271/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluer les arcs émotionnels à travers les langues: combler le fossé mondial dans l'analyse des sentiments

Daniela Teodorescu, Saif Mohammad

**Affiliations**  
Daniela Teodorescu1,2∗ and Saif M. Mohammad3  
1MaiNLP, Center for Information and Language Processing, LMU Munich, Germany  
2Department of Computing Science, University of Alberta  
3National Research Council Canada  
, 

## Résumé

Les arcs émotionnels capturent comment un individu (ou une population) se sent au fil du temps. Ils sont largement utilisés dans l'industrie et la recherche; Cependant, il y a peu de travail sur l'évaluation des arcs générés automatiquement. Cela est dû à la difficulté d'établir le véritable arc d'émotion de référence. Notre travail, pour la première fois, évalue de manière systématique et quantitative les arcs émotionnels générés automatiquement. Nous comparons également deux méthodes courantes de génération d'arcs d'émotions: les modèles d'apprentissage automatique (ML) et les méthodes Lexicon-Only (LexO). En effectuant des expériences sur 18 jeux de données diversifiés dans 9 langues, nous montrons que, malgré une performance nettement médiocre au niveau de la classification émotionnelle des instances, les méthodes LexO sont très précises pour générer des arcs émotionnels en agrégeant des informations provenant de centaines d'instances. Nous montrons également, grâce à des expériences sur six langues africaines indigènes, ainsi que l'arabe et l'espagnol, que les traductions automatiques de lexiques émotionnels en anglais peuvent être utilisées pour générer des arcs émotionnels de haute qualité dans des langues moins dotées en ressources. Cela ouvre des pistes pour le travail sur les émotions dans les langues du monde entier ; ce qui est crucial pour le commerce, les politiques publiques et la recherche en santé au service des locuteurs souvent laissés pour compte. Code et ressources : https://github.com/dteodore/EmotionArcs

## 1 Introduction

Les applications commerciales ainsi que les projets de recherche bénéficient souvent d'un suivi précis des émotions associées à une entité au fil du temps. Les chercheurs en santé publique s'intéressent à l'analyse des publications sur les médias sociaux pour mieux comprendre le bien-être au niveau de la population (Vishnubhotla et Mohammad, 2022), la solitude (Guntuku et al., 2019), la dépression (De Choudhury et al., 2013), etc. Les décideurs politiques gouvernementaux bénéficient du suivi de l'opinion publique au fil du temps pour élaborer des interventions et des lois efficaces. Par exemple, le suivi du sentiment envers les interventions de santé telles que les mandats de masque et les politiques de vaccination (Hu et al., 2021). Les chercheurs en humanités numériques s'intéressent à la compréhension des composants de base des histoires telles que les structures de l'intrigue, la manière dont les émotions sont associées à des personnages convaincants, la catégorisation des histoires en fonction des changements émotionnels (Reagan et al., 2016), etc. Dans toutes ces applications, l'objectif est de déterminer si le degré d'une émotion choisie est resté stable, a augmenté ou diminué d'une étape temporelle à la suivante. Les pas de temps considérés peuvent être des jours, des semaines, des années, etc. Cette série d’étapes temporelles et de paires de valeurs émotionnelles, qui peut être représentée sous la forme d’un graphique de séries temporelles, est souvent appelée arc émotionnel (Mohammad, 2011; Reagan et coll., 2016).

Des méthodes automatiques génèrent des arcs émotionnels en utilisant :

Le texte d'intérêt où les phrases individuelles (ou instances) sont ordonnées temporellement ; éventuellement grâce aux horodatages disponibles indiquant quand les instances ont été publiées/énoncées : par exemple, tous les tweets pertinents pour (ou mentionnant) une politique gouvernementale ainsi que leurs métadonnées qui incluent la date et l'heure de publication.

La dimension/catégorie d'intérêt de l'émotion : p. ex. anxiété, colère, valence, excitation, etc.

La granularité de l'étape temporelle d'intérêt (p. ex., jours, semaines, mois, etc.)

Les arcs sont générés par un processus en deux étapes:

Appliquez des étiquettes émotionnelles aux unités de texte. Deux approches courantes pour l'étiquetage d'unités de texte sont : (1) la méthode Lexicon-Only (LexO) : pour étiqueter des mots en utilisant des lexiques d'émotions et (2) la méthode par apprentissage automatique (ML) : pour étiqueter des phrases entières en utilisant des modèles supervisés ML (avec ou sans utilisation de lexiques d'émotions).

Agréger les informations pour calculer les scores de valeur émotionnelle par étape temporelle ; par exemple, si l'on utilise l'approche lexicale : pour chaque étape temporelle, calculer le pourcentage de mots de colère dans le texte cible correspondant à chaque étape temporelle, et si l'on utilise l'approche ML : pour chaque étape temporelle, calculer le pourcentage de phrases en colère pour chaque étape temporelle.

Malgré leur utilisation répandue dans l'industrie et la recherche, il y a peu de travail sur l'évaluation des arcs émotionnels générés (en partie à cause de la difficulté d'établir le véritable arc émotionnel). Cela pose problème car nous devrions savoir à quel point les arcs émotionnels générés sont précis avant d'en tirer des inférences ou de déployer ces systèmes dans des applications. De plus, différentes méthodes de génération d'arcs émotionnels (LexO ou ML) ont des caractéristiques différentes. Par exemple, les méthodes LexO sont interprétables, accessibles, économes en calcul et ne nécessitent pas de données annotées (surtout pour chaque domaine d'application) (Mohammad, 2023, 2021; Öhman, 2021) ; tandis que les méthodes ML tendent à considérer le contexte et les dépendances à plus long terme, ce qui les rend plus précises pour étiqueter les instances individuelles pour les émotions. (Le tableau 5 de l'annexe A présente les avantages et les inconvénients de façon plus détaillée.) Ainsi, on suppose souvent que les méthodes ML sont nettement plus précises que les méthodes LexO pour toutes les tâches, y compris la création d'arcs émotionnels. Cependant, cette hypothèse peut être fausse ; et ne peut être testée pour la tâche de génération d'arcs émotionnels que lorsqu'il existe un mécanisme pour évaluer les arcs.

Une configuration robuste et simple pour évaluer les arcs émotionnels permet également de tester différentes décisions de conception concernant la manière dont les arcs sont générés. Par exemple, nous savons peu de choses sur la meilleure façon d'agréger les informations lors de l'utilisation de lexiques émotionnels ; par exemple, est-il préférable d'utiliser des lexiques grossiers ou fins, faut-il ignorer les mots légèrement émotionnels, etc.

Les travaux sur les émotions se sont largement concentrés sur l'anglais, excluant les voix, les cultures et les perspectives d'une majorité de personnes à travers le monde. Une telle exclusion est non seulement préjudiciable à ceux qui sont exclus, mais aussi au monde dans son ensemble. Par exemple, une science centrée sur l'Occident qui ne s'appuie que sur des données issues de langues occidentales peut faussement affirmer certaines universalités sur la langue, les émotions et les histoires, qui, lorsqu'elles sont testées sur des données d'autres cultures, ne tiennent plus. Ainsi, travailler avec plus de langues aide à découvrir de nouveaux paradigmes qui représentent mieux le monde.

Cependant, la génération d'arcs émotionnels dans la plupart des langues autres que l'anglais est entravée par le manque de ressources étiquetées par émotion. L'utilisation de textes étiquetés traduits avec des méthodes de ML pose problème (Mohammad et al., 2016; Hogenboom et al., 2014). Cependant, pour un certain nombre de tâches de TAL, les systèmes ont bénéficié de l'utilisation de traductions de ressources lexicales (par exemple de l'anglais) vers la langue cible. Ainsi, des méthodes LexO de haute précision pour la création d’arcs émotionnels peuvent ouvrir des avenues de travail dans différentes langues en utilisant des traductions (manuelles ou automatiques) de lexiques d’émotions existants.

Notre travail évalue, pour la première fois, de manière systématique et quantitative les arcs d'émotion générés automatiquement. Nous comparons également les méthodes ML et LexO pour la génération des arcs. Notez que notre objectif n'est pas de construire des systèmes de classification des émotions plus précis, mais plutôt d'appliquer des méthodes existantes pour évaluer les arcs d'émotions générés à travers les domaines et les langues. Nous avons mené des expériences sur 18 ensembles de données dans neuf langues de domaines divers, y compris: tweets, messages SMS, critiques, etc. (Deux ensembles de données anglais de critiques de films, quatre ensembles de données anglais de SemEval 2014, six ensembles de données de SemEval 2018 (deux chacun en anglais, arabe et espagnol), et six ensembles de données en langues africaines de SemEval 2023 (AfriSenti).)

Les émotions peuvent être caractérisées par diverses dimensions et catégories (par exemple, la valence, l'excitation, la dominance par rapport à la colère, la peur, la joie, la tristesse). Dans ce travail, nous explorons la valence (ou le sentiment), et donc générons des arcs de valence (ou de sentiment). Notre travail pose les bases pour les travaux futurs qui peuvent étendre les analyses à diverses catégories d'émotions.

## 2 Travaux connexes

Les arcs émotionnels ont généralement été créés à partir d'œuvres littéraires et de contenus de médias sociaux. Alm et Sproat (2005) ont été les premiers à classer automatiquement les phrases d'œuvres littéraires pour les émotions en utilisant un paradigme d'apprentissage automatique. Mohammad (2011) a été le premier à créer des arcs émotionnels et à analyser le flux d’émotions à travers le récit dans divers romans et livres en utilisant des lexiques émotionnels. Kim et al. (2017) se sont appuyés sur ce travail en créant des arcs émotionnels pour déterminer des informations émotionnelles pour divers genres en utilisant le lexique émotionnel NRC (Mohammad et Turney, 2013). Reagan et coll. (2016) et Del Vecchio et coll. (2018) ont regroupé les arcs émotionnels et ont trouvé des preuves de six formes d’arcs prototypiques dans les histoires. Hipson et Mohammad (2021) ont analysé les arcs émotionnels de personnages individuels (plutôt que de l’ensemble du récit) dans les dialogues de films. Les arcs émotionnels d'œuvres littéraires ont été utilisés pour mieux comprendre le développement de l'intrigue et des personnages (Reagan et al., 2016; Kim et al., 2017; Hipson et Mohammad, 2021) ; et aussi pour aider les auteurs à développer et améliorer des histoires (Ashida et al., 2021; Somasundaran et al., 2020).

Récemment, Hipson et Mohammad (2021) ont introduit comment les schémas selon lesquels les émotions changent au fil du temps — la dynamique des émotions — peuvent être déduits du texte. Vishnubhotla et Mohammad (2022) ont calculé les UED à partir de tweets et analysé comment ils ont changé au fil des ans. Teodorescu et al. (2023b) ont étudié le développement émotionnel dans l'écriture des enfants et ont trouvé des modèles significatifs à travers l'âge. Dans le domaine de la santé publique, Teodorescu et al. (2023a) ont créé des arcs émotionnels pour les tweeters qui se sont auto-déclarés comme ayant un diagnostic de santé mentale (sur Twitter). Ils ont constaté que certains schémas de dynamique des émotions différaient significativement entre les tweeters atteints de troubles de santé mentale (par exemple, trouble du déficit de l'attention avec hyperactivité, dépression, trouble bipolaire) par rapport au groupe témoin.

Cependant, il y a étonnamment peu de travaux sur l'évaluation des arcs. Une raison clé pour cela est qu'il est difficile de déterminer l'arc émotionnel réel d'une histoire à partir de l'annotation des données. Une tentative d’évaluer les aspects d’un arc émotionnel peut être vue dans Bhyravajjula et al (2022). Ils ont demandé à un volontaire de lire des mini-segments d'un roman "Le Seigneur des Anneaux" pour déterminer si la situation du protagoniste subit un changement positif ou négatif. Ils ont ensuite déterminé dans quelle mesure la méthode automatique capturait les mêmes changements. Nous proposons ici une méthode alternative plus simple pour évaluer de manière robuste les arcs émotionnels générés automatiquement sur une grande variété de domaines et plusieurs langues.

## 3 Configuration expérimentale pour évaluer les arcs émotionnels générés automatiquement

Nous commençons par décrire la configuration d'évaluation. Il s'agit d'une contribution clé de ce travail, car aucun travail antérieur n'évalue systématiquement les arcs d'émotion générés automatiquement. Nous construisons des arcs d'émotion de référence à partir de jeux de données existants où les instances individuelles sont annotées manuellement pour la valence (sentiment). Ici, une instance pourrait être un tweet, une phrase d'un avis client, une phrase d'un blog personnel, etc. Selon le jeu de données, les annotations manuelles pour une instance peuvent représenter l'émotion d'un locuteur, ou le sentiment envers un produit ou une entité. Pour une taille d'intervalle préchoisie de, par exemple, 100 instances par intervalle, nous calculons le score d'émotion de référence en prenant la moyenne des scores d'émotion étiquetés par des humains des instances dans cet intervalle (conformément aux cas d'utilisation du commerce et des médias sociaux discutés précédemment). Nous déplaçons la fenêtre d'une instance vers l'avant, calculons la moyenne dans cet intervalle, et ainsi de suite. (L'utilisation de tailles de fenêtre plus grandes n'impacte pas les conclusions.) Nous avons créé des flux de texte pour les expériences de la section 4 en ordonnant les instances d'un jeu de données par ordre croissant de score de référence avant le regroupement en intervalles. Cela a créé des arcs avec un taux de changement d'émotion plus cohérent et nous explorons d'abord les résultats dans ce scénario. Dans la Section 7, nous examinons l'impact de changements d'émotion plus dynamiques (par exemple, des hauteurs et largeurs de pics variables) sur les performances.

Nous générons automatiquement des arcs émotionnels en utilisant les méthodes LexO et ML discutées dans les deux sections suivantes. Nous avons standardisé tous les arcs (alias normalisation du score z) afin que les arcs de référence soient comparables aux arcs générés automatiquement. Enfin, nous évaluons la proximité des arcs d'émotion générés automatiquement avec les arcs de référence en utilisant deux métriques : corrélation linéaire et racine de l'erreur quadratique moyenne (RMSE). Nous utilisons la corrélation de rang Spearman (Spearman, 1987) (intervalle : -1 à 1). Une corrélation élevée implique une plus grande fidélité : peu importe la forme globale de l'arc d'émotion de référence, lorsqu'il monte (ou descend), l'arc d'émotion prédit monte également (ou descend). RMSE (plage: 0–∞) est une mesure de l'erreur entre les valeurs réelles et prévues. Il pénalise davantage les erreurs plus importantes, et est donc sensible aux valeurs aberrantes. Des scores plus proches de 0 indiquent de meilleures prédictions. Dans nos expériences, les scores de corrélation et de RMSE sont déterminés pour des milliers de points entre les arcs prédits et les arcs de référence.

Le tableau 1 montre les détails clés des ensembles de données étiquetés en anglais. Pour déterminer si l'utilisation de traductions automatiques de lexiques anglais dans des langues relativement moins riches en ressources est une option viable, nous expérimentons également avec des ensembles de données étiquetés par instance en arabe (Ar), espagnol (Es), amharique (Am), haoussa (Ha), igbo (Ig), kinyarwanda (Kr), swahili (Sw) et yoruba (Yo). Tout comme l'ensemble en anglais, ceux-ci contiennent des tweets originaux (non traduits) avec des étiquettes d'émotion par des locuteurs natifs. Les jeux de données sont de deux types : ceux avec des étiquettes catégorielles comme SemEval 2014, qui a -1 (négatif), 0 (neutre) et 1 (positif), ainsi que ceux avec des étiquettes continues comme SemEval 2018 (V-Reg), qui a des scores d'intensité de sentiment à valeurs réelles entre 0 (intensité la plus faible/aucune intensité) et 1 (intensité la plus élevée).

p04-01.png

Tableau 1 : Principales caractéristiques des jeux de données étiquetés en émotions en anglais utilisés. ∗Le jeu de données SemEval 2014 est une collection de 18 611 instances, incluant des publications LiveJournal (1 141), des SMS (2 082), des tweets (15 302), des tweets sarcastiques (86).

p04-02.png

Tableau 2 : Lexiques utilisés dans cette étude. Les sous-ensembles d'émotions explorés dans nos expériences sont marqués en gras.

Au total, nous avons mené des expériences avec 18 ensembles de données étiquetées par émotion provenant de neuf langues, avec des étiquettes catégorielles ou continues, pour la valence. Les résultats établissent également des repères clés, utiles aux praticiens pour estimer la qualité des arcs dans différents paramètres.

## 4 Arcs LexO : Arcs émotionnels générés à partir du comptage de mots émotionnels

Rappelons que dans l'Introduction nous avons décrit comment les arcs émotionnels sont générés automatiquement. Les paramètres clés de ce processus incluent la taille des intervalles, le type de lexique émotionnel utilisé (par exemple, des scores émotionnels catégoriques ou continus), et la manière de gérer les termes du texte qui ne figurent pas dans le lexique (termes OOV).

Le choix de la taille des intervalles dépend de l'application et des données disponibles. Par exemple, si une entreprise veut savoir comment la proportion de commentaires de colère a changé d'un mois à l'autre au cours des 10 dernières années, alors la taille de l'intervalle à utiliser est le mois. Si, au contraire, ils veulent savoir comment les choses ont changé sur une base jour par jour au cours des 45 derniers jours, alors la taille d'intervalle à utiliser est un jour. Selon le volume de données pertinentes et la taille d'intervalle choisie, les intervalles peuvent inclure un nombre plus élevé ou plus faible d'instances. Pour nos expériences, nous avons exploré diverses tailles d'intervalle (1, 10, 30, 50, 100, 200 et 300).

Le tableau 2 montre le lexique d'émotions en anglais que nous avons utilisé : le lexique NRC VAD. Il possède à la fois des versions catégorielles et à valeurs réelles, ce qui est utile pour étudier si l'utilisation de lexiques à grain fin conduit à des arcs émotionnels nettement meilleurs.

Les deux méthodes de gestion des OOV explorées étaient : 1. Attribuer l'étiquette NA (aucun score disponible) et ignorer ces mots, et 2. Attribuer un score de 0 (neutre ou non associé à une catégorie d'émotion), ce qui conduit ainsi à une note moyenne plus faible pour l'instance que si le mot était complètement ignoré.

Nous avons ensuite évalué dans quelle mesure les arcs correspondent aux arcs de valence de référence. En annexe B, nous montrons l'impact de l'utilisation de lexiques d'émotions de manière plus sélective—en utilisant uniquement les entrées qui ont une association émotionnelle supérieure à un seuil prédéterminé.

Résultats (Valence) : La figure 1 montre les corrélations et les valeurs RMSE entre les arcs de valence prédits et les arcs de valence de référence.

Taille de l'intervalle : Globalement, à travers les jeux de données et indépendamment du type de lexique utilisé et de la manière dont les mots OOV sont traités, l'augmentation de la taille de l'intervalle améliore considérablement la corrélation avec les arcs de référence. En fait, avec des tailles d'intervalle aussi petites que 50, de nombreux arcs générés ont des corrélations supérieures à 0,9. Avec une taille d'intervalle de 100 et au-dessus, les corrélations approchent des valeurs élevées, au-dessus de 0,90. De même, la RMSE commence à environ 1,20 à 1,10 pour un intervalle de taille 1, et diminue rapidement à mesure que la taille de l'intervalle augmente. À une taille d'intervalle de 300, le RMSE approche des scores assez bas (0,3–0,1).

Si nous utilisons une taille d'intervalle de 1, nous n'obtenons que les hauts et les bas des émotions associées aux mots individuels, ce qui sera probablement assez éloigné de l'arc émotionnel réel. À mesure que la taille de l'intervalle augmente (plus de données par intervalle), l'arc prédit se rapproche de l'arc réel probablement parce que :

Si l'intervalle x exprime davantage une émotion (intensité émotionnelle plus élevée) que l'intervalle y, alors x a un score moyen d'association mot–émotion plus élevé que y.

Lexiques catégoriels vs lexiques à valeurs réelles : L'utilisation d'un lexique à valeurs réelles permet d'obtenir des corrélations plus élevées pour toutes les tailles d'intervalle, les méthodes de traitement des termes OOV et les jeux de données. La différence est marquée pour les très petites tailles d'intervalle (comme 1 et 10) mais devient progressivement plus faible pour les tailles d'intervalle plus élevées. Les entrées des lexiques à valeurs réelles contiennent des informations plus fines sur les émotions, et il est probable que ces informations supplémentaires soient particulièrement utiles lorsque les arcs sont déterminés à partir de très peu de texte (comme dans le cas de petits intervalles).

Termes OOV: Les résultats avec les deux méthodes de traitement OOV étaient comparables (aucun gagnant clair).

p05-01.png

Figure 1 : Arcs de valence : corrélation de Spearman et valeurs RMSE entre LexO et les arcs de référence des jeux de données anglais.

Discussion: Pour de nombreuses applications de médias sociaux, on a accès à des dizaines de milliers, voire des millions de messages. Dans ces cas, il n'est pas rare d'avoir des pas de temps (intervalles) qui incluent des milliers d'instances. Ainsi, il est remarquable que même avec des tailles d'intervalle relativement petites de quelques centaines, l'approche par lexique simple soit capable d'obtenir des corrélations très élevées. Bien sûr, le point n'est pas que l'approche lexicale est en quelque sorte spéciale, mais plutôt que l'agrégation d'informations peut très rapidement générer des arcs de haute qualité, même si les signaux émotionnels individuels constitutifs sont quelque peu faibles.

## 5 Arcs ML : Arcs d'émotions générés à partir du comptage de phrases étiquetées par ML

Cette section explore comment l'exactitude de l'étiquetage des émotions au niveau des instances (niveau phrase ou tweet) impacte la qualité des arcs d'émotions générés. Nous avons abordé cette question en créant un système « oracle », qui a accès aux étiquettes d'émotions des instances de référence.

Il existe plusieurs métriques pour évaluer l'analyse de sentiments au niveau de l'instance, telles que l'exactitude, la corrélation ou le F-score. Cependant, nous nous concentrons sur l'exactitude car il s'agit d'une métrique simple et intuitive. Les entrées du système Oracle sont un jeu de données de texte (pour l'étiquetage des émotions) et un niveau d'exactitude (par exemple, une exactitude de 90 %) pour effectuer l'étiquetage des émotions au niveau de l'instance. Ensuite, le système passe par chaque instance et prédit l'étiquette d'émotion correcte avec une probabilité correspondant à l'exactitude préchoisie. Dans le cas où le système décide d'attribuer une étiquette incorrecte, il choisit au hasard l'une des étiquettes incorrectes possibles.

p06-01.png

Figure 2 : Arcs de valence : Corrélations de Spearman des arcs générés à l'aide du système Oracle de classification de valence (OS) avec les arcs de référence de tweets en anglais. Exactitude de l'OS : Exactitude au niveau de la classification de sentiment d'instance.

p06-02.png

Tableau 3 : Arcs de Valence : corrélations de Spearman entre les arcs générés à l'aide de modèles neuronaux pour la classification des sentiments au niveau de l'instance et les arcs de référence des flux de tweet anglais.

Nous utilisons l'Oracle pour générer des étiquettes d'émotion correspondant à divers niveaux d'exactitude, pour le même jeu de données. Nous générons ensuite des arcs d'émotion exactement comme décrit dans la section précédente (en prenant la moyenne des scores pour chaque instance dans un intervalle), et nous évaluons les arcs générés comme précédemment (en déterminant la corrélation avec l'arc de référence). Ce système Oracle nous permet de voir à quel point une approche d'étiquetage des émotions au niveau de l'instance doit être précise pour obtenir différents niveaux de qualité lors de la génération d'arcs d'émotions.

La figure 2 montre les corrélations des arcs de valence générés à l'aide du système Oracle avec les arcs de valence de référence créés à partir de l'ensemble de test V-OC de SemEval 2018 (qui comporte 7 étiquettes possibles : -3 à 3). Nous observons que, comme prévu, les systèmes Oracle avec une exactitude au niveau des instances supérieure à environ la référence aléatoire (14,3 % pour ce jeu de données) obtiennent des corrélations positives ; tandis que ceux avec moins de 14 % d'exactitude obtiennent des corrélations négatives. Comme on le voit avec les résultats de la section précédente, les corrélations augmentent considérablement avec l'augmentation de la taille des intervalles. Même avec une exactitude au niveau des instances de 60 %, la corrélation approche 1 pour des tailles d'intervalle plus grandes. Dans l'ensemble, nous observons à nouveau des arcs émotionnels de haute qualité avec des tailles d'intervalle de seulement quelques centaines d'instances.

Le tableau 3 montre les corrélations obtenues sur le même ensemble de données lors de l'utilisation de divers réseaux de neurones profonds et de systèmes basés sur des transformateurs. Observez que les systèmes récents obtiennent une corrélation presque parfaite aux tailles d'intervalle 200 et 300. Cependant, pour un scénario d'application donné, ces résultats ne peuvent être obtenus que lorsque le système d'apprentissage automatique est capable de s'entraîner sur des données d'entraînement suffisantes spécifiques au domaine (qui sont souvent rares), la puissance informatique et les connaissances pour travailler avec ces systèmes sont accessibles. Pour les applications où des systèmes simples, interprétables, peu coûteux et à faible empreinte carbone sont souhaités, les systèmes à lexique décrits dans la section précédente sont souvent plus appropriés.

## 6 Arcs LexO: Arcs d'émotions générés à partir de lexiques d'émotions traduits

Compte tenu de la performance compétitive de la méthode Lexicon-Only (LexO), et des nombreux avantages de la méthode LexO tels que leur simplicité et leur interprétabilité, nous explorons maintenant si des arcs émotionnels de haute qualité peuvent être créés pour les langues à faibles ressources en utilisant des traductions automatiques de lexiques émotionnels anglais. Plus précisément, nous utilisons des traductions des lexiques NRC de l'anglais vers la langue d'intérêt et effectuons des expériences similaires à celles décrites dans la section précédente. Nous explorons également des intervalles de 400 et 500, car nous nous attendons à ce que l'exactitude au niveau des instances soit plus faible dans le cas du lexique traduit.

Nous aimerions noter que les traductions automatiques peuvent ne pas être disponibles pour de nombreuses langues à très faibles ressources. Actuellement, Google Translate a la fonctionnalité de traduire dans environ 120 langues.

p07-01.png

Tableau 4 : Informations clés concernant les jeux de données de tweets étiquetés par émotion en langues africaines que nous utilisons dans nos expériences. Le nombre d'instances inclut le jeu d'entraînement pour la tâche 12 de SemEval 2023.

Cela peut sembler important (et c'est en effet une amélioration massive par rapport à il y a seulement une décennie), mais des milliers de langues restent encore de l'autre côté du fossé numérique. Ainsi, même nécessiter des traductions de mots est une limitation significative pour de nombreuses langues.

Nous avons généré et évalué des arcs émotionnels dans six langues africaines : l'amharique, le haoussa, l'igbo, le kinyarwanda, le swahili et le yoruba (en utilisant les jeux de données présentés dans le tableau 4). Ce sont certaines des langues africaines indigènes les plus largement parlées. Le tableau 6 en annexe présente des détails sur chacune d'elles, y compris leur famille de langues et les principales régions où elles sont parlées. Notez que ces langues elles-mêmes sont diversifiées, couvrant trois familles de langues différentes : afro-asiatique, bantoue et langues nigéro-congolaises. Le swahili est plus influencé par les langues indo-européennes que le haoussa — environ 40 % de son vocabulaire est constitué d'emprunts arabes. Nous contrastons les résultats sur ces langues avec l'arabe, une langue couramment parlée en Afrique du Nord qui dispose de quelque peu plus de ressources que les langues africaines indigènes. L'arabe dispose encore de beaucoup moins de ressources de TAL que l'anglais. Nous contrastons également nos résultats avec l'espagnol, qui dispose de moins de ressources que l'anglais ; et est plus similaire à l'anglais qu'à l'arabe. (Les ensembles de données étiquetés par valence Ar et Es utilisés sont présentés au tableau 7 de l'annexe.) Une haute fidélité des arcs prédits avec les arcs de référence permettra de libérer le potentiel de la recherche en psychologie liée aux affects, en sciences de la santé et en humanités numériques pour un grand nombre de langues.

## 6.1 Arcs de valence : Utilisation de lexiques traduits

Nous avons mené un large éventail d'expériences en arabe, en espagnol et dans les langues africaines avec toutes les variations de paramètres discutées précédemment. Nous avons constaté les mêmes tendances pour les paramètres de gestion des OOV et de granularité du lexique pour ces langues que pour l'anglais. Par conséquent, par souci de concision, la figure 3 ne montre que les résultats obtenus en utilisant des lexiques à valeurs réelles (qui ont obtenu de meilleurs résultats que les lexiques à score catégorique) et en attribuant l'étiquette NA aux mots OOV (ce qui était comparable à la méthode d'attribution d'un score neutre). La figure 3 montre les résultats pour générer des arcs émotionnels en utilisant des traductions de lexiques anglais en arabe, en espagnol et en langues africaines pour les ensembles de données de valence étiquetés de manière catégorique (par exemple, V-OC et SemEval 2023) et continue (par exemple, V-Reg). Nous fournissons également les résultats en anglais sur les ensembles de données correspondants pour faciliter la comparaison.

Pour l'arabe et l'espagnol (jeux de données V-OC et V-Reg) : les corrélations commencent à 0,40–0,50 au niveau des instances (taille d'intervalle 1), et atteignent 0,98–0,99 à partir des tailles d'intervalle 200 et plus. Les performances utilisant les traductions de lexiques anglais se révèlent surprenamment bonnes. À la taille d'intervalle 1, l'anglais obtient de meilleurs résultats d'environ 10 points, mais cette différence se dissipe rapidement à la taille d'intervalle 50 et au-delà.

Pour les textes en langues africaines (les ensembles de données SemEval 2023): Les corrélations commencent à des valeurs inférieures au niveau de l'instance, que pour l'arabe et l'espagnol. À la taille d'intervalle 1, les corrélations sont d'environ 0,1–0,2 à l'exception du haoussa à 0,374. Comme vu précédemment, avec l'augmentation de la taille de l'intervalle, nous sommes capables d'obtenir des améliorations substantielles de performance en agrégeant les informations. Avec une taille d'intervalle de 200 et plus, les corrélations atteignent le milieu des 0,90, ce qui représente un gain de performance important par rapport au niveau de l'instance. Parmi les langues africaines, à une taille d'intervalle de 1 à 50, les arcs pour le haoussa sont de loin les meilleurs, suivis par les arcs pour l'amharique ; puis les arcs pour l'igbo, le kinyarwanda et le swahili se comportent de manière similaire ; suivi par le yoruba. Pour les tailles d'intervalle de 100 et plus, le haoussa et le kinyarwanda deviennent les plus performants, suivis de l'igbo et de l'amharique avec des performances similaires, suivis du yoruba.

Discussion : L'utilisation de traductions de lexiques anglais nous permet de créer des arcs émotionnels de haute qualité dans les langues africaines. La variation de performance entre les langues africaines pourrait être due à la variation de la qualité des traductions automatiques des lexiques émotionnels entre les langues et aux différentes concordances inter-juges pour les étiquettes émotionnelles au niveau des instances dans les différents jeux de données.

p08-01.png

Figure 3 : Arcs de valence : Corrélations de Spearman entre les arcs générés à l'aide de lexiques d'émotions traduits et les arcs de référence créés à partir de données de test étiquetées de manière catégorielle et continue en arabe, en espagnol et en langues africaines. Les résultats en anglais non traduits sont présentés à titre de comparaison.

Bien que les résultats pour l'arabe et les langues africaines portent sur des jeux de données différents, il est intéressant de comparer les performances de l'arabe à celles des langues africaines, car les traductions de Google des mots du lexique vers l'arabe devraient être de meilleure qualité que celles vers les langues africaines (en raison des quantités relativement plus importantes de textes parallèles anglais-arabe). Globalement, il est intéressant de noter que la méthode de traduction crée des arcs relativement meilleurs lorsque la langue cible est plus proche de la langue source (par exemple, de l'anglais à l'espagnol). Cependant, même pour les langues éloignées, les performances peuvent être améliorées en augmentant la taille de l'intervalle (par exemple, certaines langues africaines). Bien sûr, l'augmentation de la taille des intervalles signifie une granularité plus faible, mais dans de nombreux scénarios d'application, et pour tracer des tendances larges, il est logique d'agréger des centaines ou des milliers d'instances dans chaque intervalle, ce qui conduit à des inférences plus fiables sur les tendances émotionnelles au fil du temps.

## 7 Qualité de l'arc sous des amplitudes et des pointes d'émotion variables

Les aspects de la manière dont les émotions changent à travers les intervalles impactent également la qualité des arcs générés. Par exemple, pour une montée ou une baisse d'émotion donnée, si le changement d'intensité émotionnelle est trop faible en magnitude (faible amplitude) ou se produit sur une période trop courte (forte acuité des pics), alors la méthode automatique peut ne pas enregistrer la montée/la baisse. Nous nous référerons aux arcs avec de nombreux changements émotionnels comme étant plus dynamiques que ceux avec des changements émotionnels plus graduels et de plus longue durée.

Rappelons que dans la Section 4, nous avons utilisé des flux de texte ordonnés par score de référence croissant. Maintenant, pour tester la robustesse de la méthode LexO, lorsqu'il s'agit de changements d'émotions dynamiques, nous avons créé de nouveaux flux de texte en réorganisant les tweets dans les ensembles de données étiquetés d'émotions de manière plus aléatoire et dramatique. Nous avons créé ces flux de texte dynamiques en échantillonnant des tweets à partir du jeu de données choisi avec remise jusqu'à ce que 200 crêtes et 200 creux de diverses amplitudes et acuités soient obtenus. L'arc de référence est ensuite normalisé comme précédemment. Nous désignerons ce nouveau flux de texte généré à partir d'un jeu de données par [dataset_name]-dynamic, et les arcs de référence créés par ce processus par arcs de référence dynamiques.

La courbe dorée de la Figure 4 montre la partie initiale de l'arc de valence de référence produit à partir du jeu de données SemEval 2018 (V-Reg) (taille de l'intervalle = 100). Observez que certains pics sont plutôt petits en amplitude alors que d'autres sont supérieurs à deux écarts-types. De plus, certains changements d'émotion se produisent sur une plus grande étendue de données (axe des x) alors que d'autres montrent un grand changement d'émotion et reviennent en peu de temps.

Nous avons ensuite généré l'arc prédit pour ce jeu de données en utilisant la méthode LexO, le lexique NRC VAD, et en ignorant les termes non trouvés dans le lexique lors de la détermination des scores des intervalles. La ligne verte dans la figure 4 montre la partie initiale de l'arc de valence de référence lors de l'utilisation d'une fenêtre glissante avec une taille d'intervalle de 100. Remarquez que la ligne verte suit de près la ligne dorée. Il y a aussi des occasions où elle dépasse ou ne parvient pas à atteindre l'arc de référence. La figure 4 montre les arcs de référence et prédits pour le jeu de données haoussa (taille de l'intervalle = 300). Observez qu'ici l'arc prédit suit toujours l'arc de référence de près (mais comme prévu, pas aussi près que a.)

p09-01.png

Figure 4 : Arcs dynamiques et prédits pour l'anglais (a) et le haoussa (b) en utilisant la méthode LexO.

Dans les expériences modifiant la taille d'intervalle, les arcs prédits obtiennent une corrélation élevée (au-dessus de 0,9) avec une taille d'intervalle de 100 (et au-dessus), même pour le flux de texte dynamique. Cependant, ces scores sont (comme prévu) systématiquement inférieurs à ceux observés pour le flux de texte non dynamique correspondant. Notez que la différence de scores est plus prononcée pour les plus petits intervalles que pour les plus grands. Par conséquent, dans les scénarios avec de plus petites quantités de données par intervalle, une utilisation judicieuse des paramètres décrits à la section 4 (p. ex., traiter les OOV comme neutres, utiliser des lexiques à valeurs réelles, etc.) peut avoir une influence marquée sur la qualité de l'arc. Globalement, cependant, ces résultats montrent que la méthode LexO fonctionne plutôt bien même dans le cas de changements émotionnels très dynamiques.

## 8 Remarques conclusives

Ce travail a apporté des contributions dans deux grandes directions : premièrement, nous avons montré comment les méthodes de prédiction des arcs d'émotion peuvent être évaluées, et nous l'avons utilisé pour évaluer systématiquement et quantitativement à la fois les méthodes Lexicon-Only et d'apprentissage automatique. Deuxièmement, nous avons montré que l'utilisation de traductions de lexiques anglais dans la langue d'intérêt peut générer des arcs émotionnels de haute qualité, même pour des langues très différentes de l'anglais.

Les méthodes ML et LexO ont produit des arcs émotionnels de haute qualité en utilisant une taille d'intervalle de 50 et plus (par exemple, avec une taille d'intervalle de 100 : obtenant des corrélations avec les arcs de valence de référence dépassant 0,98). Les méthodes ML sont capables d'obtenir des corrélations nettement plus élevées à des tailles d'intervalle très faibles (<50). Cependant, avec l'abondance de données textuelles disponibles à partir des médias sociaux, pour de nombreuses applications où l'on agrège des centaines ou des milliers d'instances dans chaque intervalle, les gains des méthodes ML en termes de scores de corrélation sont minimes.

Avec les expériences interlingues, nous avons créé des arcs émotionnels à partir de textes dans six langues africaines indigènes, ainsi que l'arabe et l'espagnol. Pour tous, les arcs émotionnels ont obtenu des corrélations élevées lorsque la taille de l'intervalle (niveau d'agrégation) était réglée sur au moins quelques centaines d'instances. Les corrélations entre les arcs émotionnels prédits et les arcs de référence étaient en général plus élevées lorsque la langue cible était plus proche de l'anglais.

Dans la dernière partie de l'article, nous avons exploré comment la dépendance aux données disponibles et à la granularité souhaitée des arcs émotionnels interagit avec les performances pour diverses amplitudes d'arcs et acuité des pics d'arcs. Nous avons montré que la méthode LexO fonctionne plutôt bien même en cas de changements émotionnels très dynamiques. Cependant, pour des tailles d'intervalle plus petites, l'arc prédit peut considérablement dépasser ou ne pas pleinement capturer le pic ou le creux de référence.

Au total, nous avons mené des expériences avec 18 ensembles de données étiquetées par sentiment provenant de 9 langues. Les conclusions tirées sont donc plutôt robustes. Les résultats sur les ensembles de données individuels établissent également des repères clés; utiles aux praticiens pour estimer la qualité des arcs dans divers paramètres. Enfin, puisque ce travail montre que les approches simples basées uniquement sur le lexique produisent des arcs précis, les praticiens de tous les domaines, ceux qui travaillent dans des langues à faibles ressources, ceux qui s’intéressent à l’interprétabilité ou ceux qui n’ont pas les ressources pour déployer des modèles neuronaux, peuvent facilement générer des arcs émotionnels de haute qualité pour leurs données.

## 9 Limites

Il est difficile de déterminer le véritable arc émotionnel d'un flux de texte ou d'une histoire à travers l'annotation des données. Cela est dû au fait que l'annotation de données est généralement effectuée sur des morceaux de texte plus petits tels que des phrases ou des paragraphes. Il est difficile pour les personnes de lire un grand corps de texte, par exemple, d'un roman, et de produire des annotations cohérentes sur la manière dont les émotions ont changé à mesure que le texte progresse du début à la fin. Dans le contexte des tweets, prendre la moyenne des scores émotionnels des phrases individuelles est une option raisonnable (comme nous l'avons fait ici) ; cependant, cela peut ne pas capturer les véritables émotions lorsqu'il s'agit de grands morceaux de texte écrits par la même personne, par exemple, les arcs émotionnels des histoires dans un roman. Nous espérons que les travaux futurs détermineront comment créer des arcs de référence dans de tels cas, et à quel point ces arcs diffèrent de ceux créés en faisant la moyenne des scores de phrases individuelles.

La construction de lexiques d'émotions à partir d'annotations humaines de scores d'émotions prend du temps et des ressources. Ainsi, ces ressources n’existent que pour une poignée de langues. En attendant, comme approche réalisable, nous utilisons des traductions automatiques de lexiques d'émotions de l'anglais vers une langue cible souhaitée pour générer des arcs d'émotions dans diverses langues. Bien que cette approche produise des arcs d'émotions très précis, plusieurs considérations s'imposent : différentes langues et cultures expriment les émotions différemment, il peut y avoir des lacunes lexicales entre les langues, et des caractéristiques et des significations peuvent être perdues dans la traduction. Par conséquent, on pourrait s’attendre à ce que l’utilisation de lexiques annotés par l’homme conduise à une qualité d’arc émotionnel plus élevée.

## 10 Déontologie

Notre intérêt de recherche est d'étudier les émotions à un niveau agrégé/collectif. Cela a des applications dans la détermination de la politique publique (par exemple, les initiatives de réponse à une pandémie) et le commerce (compréhension des attitudes envers les produits). Cependant, les émotions sont complexes, privées et centrales à l'expérience d'un individu. De plus, chaque individu exprime l'émotion différemment à travers le langage, ce qui entraîne une grande variabilité. Par conséquent, plusieurs considérations éthiques doivent être prises en compte lors de toute analyse textuelle des émotions (Mohammad, 2022, 2020). Celles que nous aimerions particulièrement mettre en avant sont listées ci-dessous :

Notre travail sur l'étude de l'utilisation des mots émotionnels ne doit pas être interprété comme la détection de la manière dont les gens se sentent ; plutôt, nous tirons des inférences sur les émotions qui sont transmises par les utilisateurs via le langage qu'ils utilisent.

La langue utilisée dans un énoncé peut transmettre des informations sur l'état émotionnel (ou l'état émotionnel perçu) du locuteur, de l'auditeur, ou d'une personne mentionnée dans l'énoncé. Cependant, ce n'est pas suffisant pour déterminer avec précision l'un de leurs états émotionnels momentanés. Décrypter le véritable état émotionnel momentané d'un individu nécessite un contexte extralinguistique et une connaissance du monde. Même alors, on peut facilement se tromper.

Les inférences que nous tirons dans le présent document sont fondées sur des tendances globales à l’échelle de grandes populations. Nous ne tirons pas de conclusions sur des individus spécifiques ou des états émotionnels momentanés.

## Remerciements

Remerciements à Krishnapriya Vishnubhotla pour le code-base Emotion Dynamics, qui a posé les bases du calcul des scores émotionnels moyens par instance. Cette recherche a été soutenue par le NSERC, l'Alliance canadienne de la recherche numérique (alliancecan.ca), Alberta Innovates et DeepMind. Ce projet de recherche est financé par le Bavarian Research Institute for Digital Transformation (bidt), un institut de l'Académie bavaroise des sciences et des humanités. L'auteur est responsable du contenu de cette publication.

## Notes

∗ Travail effectué alors que j'étais à l'Université de l'Alberta et en stage au Conseil national de recherches Canada.

1 Terminologie : La dimension positif-négatif (ou plaisir-désagrément) fait depuis longtemps l’objet d’études, notamment en psychologie. Ils se réfèrent à cette dimension comme valence. Cependant, les premiers travaux de TALN dans ce domaine utilisaient des ensembles de données de critiques de produits et de films, et faisaient référence à la dimension en tant que sentiment - un terme qui a persisté dans les travaux de TALN ultérieurs.

2 http://saifmohammad.com/WebPages/NRC-Emotion-Lexicon.htm

3 Soustraire la moyenne du score et diviser le résultat par l'écart-type (les arcs ont alors une moyenne nulle et une variance unitaire).

4 Différents ordres d'un jeu de données donné produisent des formes différentes ; cependant, la corrélation de Spearman entre les arcs automatique et de référence pour ce jeu de données reste la même.

5 Par exemple, dans un jeu de données avec 3K instances, lorsque l'on utilise une fenêtre glissante de taille d'intervalle 300, l'arc est constitué de 2700 points.

6 http://saifmohammad.com/WebPages/nrc-vad.html

7 La figure 5 (annexe) montre des résultats similaires du système Oracle pour d'autres jeux de données.

8 Les packages de lexiques d'émotions et de VAD de NRC sont fournis avec des traductions dans plus de 100 langues.

9 https://www.pangea.global/blog/2018/07/19/10-most-popular-african-languages/

10 L'échantillonnage avec remise a permis la réutilisation des données étiquetées limitées pour produire une longue onde.

11 Notez que notre objectif n'est pas de déterminer le pouvoir prédictif du système sur de nouvelles données d'essai inédites. Pour cela, il faudrait déterminer des seuils à partir d'un ensemble de développement, et appliquer le modèle sur des données de test non vues.

12 https://github.com/dteodore/EmotionArcs

## Références

Cecilia Ovesdotter Alm and Richard Sproat. 2005. Emotional sequencing and development in fairy tales. In Proceedings of the First International Conference on Affective Computing and Intelligent Interaction, ACII'05, page 668–674, Berlin, Heidelberg. Springer-Verlag.

Atsushi Ashida, Masataka Tokumaru, and Tomoko Kojiri. 2021. Characters' emotion design support system for writing novels based on story arcs of target readers. Information and Technology in Education and Learning, 1:Reg–p005.

Sriharsh Bhyravajjula, Ujwal Narayan, and Manish Shrivastava. 2022. Marcus: An event-centric nlp pipeline that generates character arcs from narratives. In Text2Story@ECIR.

Munmun De Choudhury, Michael Gamon, Scott Counts, and Eric Horvitz. 2013. Predicting depression via social media. In Seventh international AAAI conference on weblogs and social media, pages 128–137.

Marco Del Vecchio, Alexander Kharlamov, Glenn Parry, and Ganna Pogrebna. 2018. The Data Science of Hollywood: Using Emotional Arcs of Movies to Drive Business Model Innovation in Entertainment Industries. arXiv e-prints, page arXiv:1807.02221.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Sharath Chandra Guntuku, Rachelle Schneider, Arthur Pelullo, Jami Young, Vivien Wong, Lyle Ungar, Daniel Polsky, Kevin G Volpp, and Raina Merchant. 2019. Studying expressions of loneliness in individuals using Twitter: an observational study. BMJ open, 9(11):e030355.

Will E. Hipson and Saif M. Mohammad. 2021. Emotion dynamics in movie dialogues. PLOS ONE, 16(9):1–19.

Alexander Hogenboom, Bas Heerschop, Flavius Frasincar, Uzay Kaymak, and Franciska de Jong. 2014. Multi-lingual support for lexicon-based sentiment analysis guided by semantics. Decision Support Systems, 62:43–53.

Tao Hu, Siqin Wang, Wei Luo, Mengxi Zhang, Xiao Huang, Yingwei Yan, Regina Liu, Kelly Ly, Viraj Kacker, Bing She, et al. 2021. Revealing public opinion towards covid-19 vaccines with twitter data in the united states: spatiotemporal perspective. Journal of Medical Internet Research, 23(9):e30854.

Evgeny Kim, Sebastian Padó, and Roman Klinger. 2017. Investigating the relationship between literary genres and emotional plot development. In Proceedings of the Joint SIGHUM Workshop on Computational Linguistics for Cultural Heritage, Social Sciences, Humanities and Literature, pages 17–26, Vancouver, Canada. Association for Computational Linguistics.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach.

Saif Mohammad. 2011. From once upon a time to happily ever after: Tracking emotions in novels and fairy tales. In Proceedings of the 5th ACL-HLT Workshop on Language Technology for Cultural Heritage, Social Sciences, and Humanities, pages 105–114, Portland, OR, USA. Association for Computational Linguistics.

Saif Mohammad. 2023. Best practices in the creation and use of emotion lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif M. Mohammad. 2018. Obtaining reliable human ratings of valence, arousal, and dominance for 20,000 english words. In Proceedings of The Annual Conference of the Association for Computational Linguistics (ACL), Melbourne, Australia.

Saif M. Mohammad. 2020. Practical and ethical considerations in the effective use of emotion and sentiment lexicons.

Saif M. Mohammad. 2021. Sentiment analysis: Automatically detecting valence, emotions, and other affectual states from text. In Herb Meiselman, editor, Emotion Measurement (Second Edition). Elsevier.

Saif M. Mohammad. 2022. Ethics sheet for automatic emotion recognition and sentiment analysis. To Appear in Computational Linguistics.

Saif M. Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. Semeval-2018 Task 1: Affect in tweets. In Proceedings of International Workshop on Semantic Evaluation (SemEval-2018), New Orleans, LA, USA.

Saif M. Mohammad, Mohammad Salameh, and Svetlana Kiritchenko. 2016. How translation alters sentiment. J. Artif. Int. Res., 55(1):95–130.

Saif M. Mohammad and Peter D. Turney. 2013. Crowdsourcing a word-emotion association lexicon. Computational Intelligence, 29(3):436–465.

Shamsuddeen Muhammad, Seid Yimam, Idris Abdulmumin, Ibrahim Ahmad, David Adelani, Sebastian Ruder, Nedjma Ousidhoum, Saminu Aliyu, Abinew Ayele, Meriem Beloucif, Bello Bello, and Saif M. Mohammad. 2023. SemEval 2023 task 12: Sentiment analysis for african languages (afrisenti-semeval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), Toronto, Canada.

Shamsuddeen Hassan Muhammad, David Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Shehu Bello Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahuddeen Abdullahi, Anuoluwapo Aremu, Alipio Jeorge, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the 13th Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Emily Öhman. 2021. The validity of lexicon-based sentiment analysis in interdisciplinary research. In Proceedings of the Workshop on Natural Language Processing for Digital Humanities, pages 7–12, NIT Silchar, India. NLP Association of India (NLPAI).

Andrew J. Reagan, Lewis Mitchell, Dilan Kiley, Christopher M. Danforth, and Peter S. Dodds. 2016. The emotional arcs of stories are dominated by six basic shapes. EPJ Data Science, 5(1):1–12. Copyright - EPJ Data Science is a copyright of Springer, 2016; Last updated - 2017-02-06.

Sara Rosenthal, Alan Ritter, Preslav Nakov, and Veselin Stoyanov. 2014. SemEval-2014 task 9: Sentiment analysis in Twitter. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 73–80, Dublin, Ireland. Association for Computational Linguistics.

Richard Socher, Alex Perelygin, Jean Wu, Jason Chuang, Christopher D. Manning, Andrew Ng, and Christopher Potts. 2013. Recursive deep models for semantic compositionality over a sentiment treebank. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pages 1631–1642, Seattle, Washington, USA. Association for Computational Linguistics.

Swapna Somasundaran, Xianyang Chen, and Michael Flor. 2020. Emotion arcs of student narratives. In Proceedings of the First Joint Workshop on Narrative Understanding, Storylines, and Events, pages 97–107, Online. Association for Computational Linguistics.

Charles Spearman. 1987. The proof and measurement of association between two things. The American journal of psychology, 100(3/4):441–471.

Daniela Teodorescu, Tiffany Cheng, Alona Fyshe, and Saif M. Mohammad. 2023a. Language and mental health: Measures of emotion dynamics from text as linguistic biosocial markers. In The 2023 Conference on Empirical Methods in Natural Language Processing.

Daniela Teodorescu, Alona Fyshe, and Saif Mohammad. 2023b. Utterance emotion dynamics in children's poems: Emotional changes across age. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 401–415, Toronto, Canada. Association for Computational Linguistics.

Krishnapriya Vishnubhotla and Saif M. Mohammad. 2022. Tweet emotion dynamics: Emotion word usage in tweets from us and canada. In Proceedings of the Thirteenth International Conference on Language Resources and Evaluation (LREC 2022), Marseille, France.

Zhilin Yang, Zihang Dai, Yiming Yang, Jaime Carbonell, Russ R Salakhutdinov, and Quoc V Le. 2019. Xlnet: Generalized autoregressive pretraining for language understanding. In Advances in Neural Information Processing Systems, volume 32. Curran Associates, Inc.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring Amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain (Online). International Committee on Computational Linguistics.

## ANNEXE

## A Méthodes LexO vs. ML pour l'étiquetage des émotions

Dans le tableau 5, nous montrons les caractéristiques des méthodes basées sur le lexique seul (LexO) et l'apprentissage automatique (ML) pour l'étiquetage émotionnel des instances.

## B Impact de l'utilisation sélective du lexique

Les lexiques d'émotions étiquetés en continu comprennent des mots qui peuvent être très légèrement associés à une catégorie ou à une dimension d'émotion. Il est possible que les entrées à très faible association émotionnelle puissent en fait induire le système en erreur, entraînant de mauvais arcs émotionnels. Nous avons donc également étudié la qualité des arcs d'émotion en les générant uniquement à partir de termes avec un score d'association d'émotion supérieur à un seuil pré-choisi; utilisant ainsi les entrées du lexique de manière plus sélective. Nous avons systématiquement fait varier le seuil pour étudier quels schémas de seuil conduisent à de meilleurs arcs à travers les jeux de données de test d'émotion.

Dans l'ensemble, nous avons observé que la valence bénéficie de l'inclusion de tous les termes, même les mots d'émotion faiblement associés, car le seuil optimal dans les ensembles de données continus et catégoriques est 0 avec quelques exceptions notables (SemEval 2014 LiveJournal, SemEval 2014 tweets et V-OC). En général, l'inclusion uniquement des termes avec des scores d'émotion supérieurs à 0,33 à 0,5 améliore la qualité des arcs émotionnels.

## C Impact de la qualité de l'étiquetage des émotions au niveau des instances sur les arcs émotionnels

La figure 5 montre les résultats pour le système Oracle sur les ensembles de données SemEval 2014 étiquetés par catégorie. Nous observons des tendances similaires à celles discutées dans le document pour l’ensemble de données SemEval 2018 V-OC. (Notez que la référence de devinette aléatoire au niveau des instances dépend du nombre d'étiquettes de classe ; ainsi, l'exactitude minimale du système Oracle à laquelle des corrélations positives avec les arcs de référence apparaissent est différente selon les jeux de données.)

p13-01.png

Tableau 5 : Caractéristiques des méthodes basées sur le lexique seul (LexO) et l'apprentissage automatique (ML).

## D Langues africaines

Les informations sur les langues africaines utilisées dans notre étude sont présentées dans le tableau 6.

## E Jeux de données étiquetés en émotions

Dans le tableau 7, nous présentons les instances étiquetées par émotion pour les langues arabe et espagnole.

## F Code et ressources

Le code et les ressources utilisés sont mis à disposition gratuitement sur la page d'accueil du projet. Le code permet une génération facile d'arcs émotionnels de haute qualité pour le flux de texte fourni (surtout utile pour ceux en dehors de l'informatique).

p14-01.png

Figure 5 : Arcs de valence : corrélations de Spearman des arcs générés à l'aide du système Oracle de classification de sentiment avec les arcs de référence. Note : « OS (exactitude) » fait référence à l'exactitude du système Oracle pour la classification de sentiment au niveau des instances.

p14-02.png

Tableau 6 : Langues africaines autochtones incluses dans notre étude.

p14-03.png

Tableau 7 : Informations clés relatives aux jeux de données de tweets étiquetés par émotion en arabe (Ar) et en espagnol (Es) que nous utilisons dans nos expériences. #Instances comprend les ensembles d'entraînement, de développement et de test pour la tâche 1 de SemEval 2018.
