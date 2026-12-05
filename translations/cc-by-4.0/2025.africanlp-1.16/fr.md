> Machine translation (fr) of "Story Generation with Large Language Models for African Languages" by Catherine Nana Nyaah Essuman, Jan Buys, https://aclanthology.org/2025.africanlp-1.16/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Génération de récits avec des grands modèles de langage pour les langues africaines

Catherine Nana Nyaah Essuman, Jan Buys

**Affiliations**  
Catherine Nana Nyaah Essuman  
African Institute for Mathematical Sciences  
University of Cape Town  
  
Jan Buys  
University of Cape Town  


## Résumé

Le développement de grands modèles de langage (LLMs) pour les langues africaines a été freiné par le manque de données textuelles à grande échelle. Des recherches antérieures ont montré que des modèles de langage relativement petits, lorsqu'ils sont entraînés sur des données synthétiques générées par des modèles plus grands, peuvent produire des histoires courtes et fluides en anglais, offrant une alternative efficace en termes de données au pré-entraînement à grande échelle. Dans cet article, nous appliquons une approche similaire pour développer et évaluer de petits modèles de langage pour générer des histoires pour enfants en isiZulu et Yoruba, en utilisant des ensembles de données synthétiques créés par traduction et incitation multilingue. Nous entraînons six modèles spécifiques à chaque langue, variant en taille et en source de l'ensemble de données, et basés sur l'architecture GPT-2. Nos résultats montrent que les modèles entraînés sur des données synthétiques à faibles ressources sont capables de produire des histoires courtes cohérentes et fluides en isiZulu et Yoruba. Les modèles entraînés sur des ensembles de données synthétiques plus importants sont généralement plus performants en termes de cohérence et de grammaire, et tendent également à mieux généraliser, comme en témoignent leurs perplexités d'évaluation plus faibles. Les modèles entraînés sur des ensembles de données générés par incitation plutôt que par traduction génèrent des histoires similaires ou plus cohérentes et font preuve de plus de créativité, mais fonctionnent moins bien en termes de généralisation aux données non vues. En plus des applications éducatives potentielles de la génération automatisée d'histoires, notre approche a le potentiel d'être utilisée comme base pour des modèles de langage à faibles ressources et plus efficaces en termes de données.

## 1 Introduction

Ces dernières années, les modèles de langage transformeurs pré-entraînés ont été utilisés comme fondement des systèmes de TAL pour la génération automatique de texte, la compréhension et le résumé, ainsi que l'extraction d'information (Razumovskaia et al., 2024). Cependant, la plupart des avancées se sont concentrées sur les langues bien dotées (HRL) telles que l'anglais et le français, laissant les langues peu dotées (LRL) et les langues africaines en particulier sous-représentées dans les progrès des modèles de langage (LM). Certaines de ces langues, malgré le fait d'avoir des millions de locuteurs, manquent de données suffisantes en ligne pour entraîner des LM robustes ou développer et déployer des systèmes capables de répondre aux besoins de leurs locuteurs. Bien que de nombreux efforts aient été déployés pour créer des LM, le manque d’ensembles de données appropriés demeure un défi important. En réponse, des recherches récentes se sont concentrées sur la création de jeux de données pour les langues africaines, soit par des annotations manuelles, soit par la génération de données synthétiques (Adelani et al., 2023 ; Tonja et al., 2024 ; Adelani et al., 2025).

L'utilisation de données synthétiques s'est avérée essentielle pour l'entraînement des modèles de langage (LM) dans des contextes à ressources limitées. Liu et coll. (2024) soutiennent que les données synthétiques remédient à la rareté des données, permettant aux modèles de mieux généraliser, tandis que les données synthétiques de haute qualité aident à éviter les biais. Gunasekar et al. (2023) démontrent également que des jeux de données générés synthétiquement de haute qualité peuvent améliorer l'apprentissage des modèles. Notre travail est motivé par TinyStories (Eldan et Li, 2023), qui utilise des données synthétiques soigneusement sélectionnées composées de courtes histoires en langage simple pour entraîner de petits modèles de langage. Ce travail montre que des données synthétiques de haute qualité peuvent permettre à de petits modèles d'atteindre les performances de modèles plus grands en se concentrant sur un contenu cohérent et diversifié.

L'objectif de cet article est d'étudier si une approche similaire peut être appliquée pour générer des histoires synthétiques de haute qualité dans des langues peu dotées en ressources, qui peuvent ensuite être utilisées pour entraîner de petits mais capables modèles de langage. Nous entraînons six modèles basés sur l'architecture GPT-2 à partir de zéro pour l'isiZulu et le Yoruba, en utilisant des ensembles de données synthétiques de différentes tailles et approches pour générer des histoires pour enfants. Nous évaluons la performance de ces modèles à l'aide d'analyses qualitatives et quantitatives afin d'étudier si les LM entraînés sur des données LRL synthétiques peuvent produire des histoires cohérentes et fluides. Nous comparons la performance des modèles entraînés sur les histoires traduites à celle des modèles entraînés sur des histoires générées par incitation à partir d'un modèle multilingue.

## 2 Travaux connexes

La génération d'histoires avec les LLMs s'est avérée être une approche prometteuse pour générer des textes cohérents et attrayants. TinyStories (Eldan et Li, 2023) a montré que même les modèles de petite taille peuvent générer des histoires courtes fluides, offrant une approche prometteuse pour entraîner des modèles de génération d'histoires efficaces avec moins de ressources informatiques. Ce résultat offre une voie prometteuse pour développer des modèles pour les langues peu dotées (LRLs) dans des contextes qui manquent souvent également de l'infrastructure nécessaire à un pré-entraînement à grande échelle.

Razumovskaia et al. (2024) ont étudié la génération d’histoires multilingues en générant des histoires en plusieurs langues à partir d’un seul plan en anglais. Ce travail complète les conclusions d'Eldan et Li (2023), attirant l'attention sur la polyvalence des LLM à travers les langues, ce qui est essentiel pour les langues africaines manquant de données considérables. Les deux études soulignent l'importance de construire des LLM capables de générer des histoires cohérentes dans des environnements limités en ressources, ce qui constitue un défi majeur pour les langues africaines. Dans une approche différente, le cadre GROVE (Wen et al., 2023) utilise la génération augmentée par récupération (RAG) pour améliorer la cohérence et la complexité des histoires. Cette approche souligne en outre l'importance d'informations supplémentaires (que ce soit par le biais de plans multilingues ou de la recherche de preuves) pour améliorer la qualité des histoires. Les deux méthodes montrent que l'utilisation d'informations externes peut améliorer la capacité des générations de LLM.

Dans notre recherche, nous nous appuyons sur ces idées en utilisant deux méthodes pour la génération de données synthétiques : la traduction d'histoires existantes en isiZulu et Yoruba à l'aide d'un modèle de traduction multilingue, et le fait de demander directement à un modèle multilingue de générer des histoires dans les deux langues cibles, afin de créer des modèles de langage (LMs) capables de générer des histoires en isiZulu et Yoruba.

## 3 Méthodologie

## 3.1 Génération d'ensembles de données

Nous suivons deux approches pour générer des jeux de données synthétiques : la traduction automatique de récits en anglais vers les langues cibles, et l'utilisation d'un modèle de langage multilingue pour générer des récits dans les langues cibles.

Nous utilisons le jeu de données TinyStories (Eldan et Li, 2023) comme source des histoires anglaises à traduire. Cet ensemble de données se compose d'histoires générées en interrogeant GPT-3.5 et GPT-4. Les invites ont sélectionné des mots-clés aléatoires parmi un ensemble de 3 000 noms, verbes et adjectifs pour générer des histoires destinées aux enfants âgés de 3 à 5 ans. L'ensemble de données contient environ 2 millions d'histoires uniques, mais pour les besoins de cette étude, un huitième (250 000) de ces histoires ont été utilisées. Les contes ont été traduits de l'anglais vers l'isiZulu et le Yoruba en utilisant la version 2 du modèle Seamless Massively Multilingual and Multimodal Machine Translation (Seamless M4T-V2) (Communication et al., 2023).

Pour la deuxième approche de génération de données, nous avons utilisé AfroLlama, un modèle de génération de texte multilingue développé par Jacaranda Health, qui a été affiné à partir de Llama 3 de Meta AI, pour générer des histoires synthétiques directement dans l'isiZulu et le Yoruba. Pour générer les histoires, nous avons créé des invites variant dans le contenu mais avec une structure cohérente dans les langues cibles visant à guider le modèle pour produire des histoires pour enfants. Les exemples d'invites sont présentés dans le tableau 1. Nous avons généré 10 000 histoires courtes uniques sur différents personnages, avec un début, un milieu et une fin clairs.

Ensemble, nous avons créé six ensembles de données synthétiques:

isiZulu et Yoruba Large : 250 000 histoires tirées du jeu de données TinyStories, traduites en isiZulu et Yoruba.

isiZulu et Yoruba Mini: 10 000 histoires échantillonnées à partir de l’ensemble initial de 250 000 TinyStories, traduites en isiZulu et Yoruba.

isiZulu et Yoruba Prompt : 10 000 histoires générées en incitant Afro Llama à générer des histoires en isiZulu et Yoruba.

Nous avons divisé chacun des ensembles de données en ensembles d'entraînement (70 %), de validation (20 %) et d'évaluation (10 %).

## 3.2 Initialisation du modèle & Préentraînement

Pour les modèles entraînés dans cette étude, nous avons initialisé les poids de manière aléatoire, ce qui signifie qu'aucun poids de modèle pré-entraîné n'a été utilisé pendant le processus d'entraînement. Nous avons entraîné les modèles entièrement sur les ensembles de données synthétiques générés à partir de notre corpus, sans utiliser de corpus externes ni de pré-entraînement multilingue. Bien que cette approche permette d'étudier les performances des modèles uniquement sur la base de données synthétiques, l'absence d'exposition au langage du monde réel peut limiter la capacité des modèles à se généraliser efficacement aux données invisibles. L'entraînement à partir de zéro sur des données synthétiques pourrait entraîner des biais qui diffèrent de ceux observés dans les modèles pré-entraînés sur des données réelles. Notre motivation était d'isoler les effets de notre ensemble de données synthétiques et d'éviter les effets de transfert potentiels de corpus externes.

p03-01.png

Tableau 1 : Consignes pour la génération d'histoires en yobura (1 & 2) et en isiZulu (3 & 4)

## 3.3 Pré-traitement et entraînement du modèle

Nous avons entraîné six modèles spécifiques au langage, un pour chacun des ensembles de données synthétiques générés. Le texte a été tokenisé avec le Byte-Level Byte-Pair Encoding (BPE) (Wang et al., 2020) pour l'isiZulu et le SentencePiece BPE (Kudo et Richardson, 2018) pour le Yoruba. Le tableau 2 montre le nombre de tokens dans chacun des ensembles de données.

Nous entraînons des modèles de génération d'histoires en utilisant l'architecture GPT-2 (Generative Pre-trained Transformer 2), qui est un modèle de langage autoregressif basé sur un transformeur (Radford et al., 2019). Au cœur de celle-ci se trouve le bloc décodeur de transformeur introduit par (Vaswani et al., 2017), qui utilise des mécanismes d'auto-attention pour traiter les données séquentielles. Notre implémentation est basée sur le modèle nanoGPT d'Andrej Kaparthy. Nos modèles sont plus petits que la "petite" variante de GPT-2, avec les spécifications données dans le tableau 3. La taille du modèle est de 30,59 millions de paramètres pour les modèles isiZulu et de 29,20 millions de paramètres pour les modèles Yoruba. Les tailles des modèles ont été choisies en proportion de la taille des données d'entraînement disponibles, tout en tenant compte de la faisabilité computationnelle dans un contexte de faibles ressources. L'objectif est de montrer qu'avec un modèle encore plus petit, des histoires fluides et cohérentes peuvent toujours être générées dans une langue à ressources limitées.

## 3.4 Génération de récits à partir des modèles entraînés

Nous utilisons les modèles entraînés sur nos jeux de données isiZulu et Yoruba pour générer de nouvelles histoires. Nous évaluons les modèles en évaluant la qualité des histoires générées. Certaines évaluations utilisent également les jeux de données d'évaluation mis de côté à partir des jeux de données originaux générés par traduction ou par incitation. Nous générons 1 000 histoires à partir de chacun des modèles pour nous assurer qu'il y a suffisamment de données pour évaluer les performances des modèles en fonction des métriques d'évaluation choisies. Pour générer une histoire, nous incitons le modèle avec le jeton de départ et échantillonnons des histoires en utilisant les valeurs des hyperparamètres données dans le Tableau 4. Nous fixons ces hyperparamètres pour assurer un équilibre entre diversité et cohérence dans les histoires générées. Le nombre maximum de tokens de 512 est égal à la longueur du contexte du modèle pendant l'entraînement. Une température de 0,7 est utilisée pour assurer la diversité dans les générations de modèles, tandis que l'échantillonnage top-k avec k = 50 limite le nombre de mots suivants possibles à partir desquels le modèle peut échantillonner pour maintenir la cohérence.

## 3.5 Métriques d'évaluation

Afin d'évaluer la qualité de nos histoires générées et les performances de nos modèles, nous utilisons un certain nombre de métriques d'évaluation :

1. La perplexité est une mesure normalisée de la probabilité que le modèle attribue au texte :

p03-02.png

qui exponentie la Vraisemblance Logarithmique Négative moyenne, où N est le nombre de tokens dans l'ensemble d'évaluation et w<sub>1</sub>, w<sub>2</sub>, · · · , w<sub>N</sub> sont les tokens.

p04-01.png

Tableau 2 : Tailles des jeux de données (nombre de tokens) pour les jeux de données synthétiques générés

p04-02.png

Tableau 3 : Hyperparamètres de l'architecture Transformer

p04-03.png

Tableau 4: Hyperparamètres de génération d'histoires

2. Diversité Nous considérons deux métriques. Diversité lexicale, également connue sous le nom de Type-Token Ratio (TTR), mesure la variété du vocabulaire utilisé dans les histoires générées :

p04-04.png

La similarité sémantique mesure à quel point les histoires générées diffèrent les unes des autres en termes de sens, ce qui nous aide à comprendre si notre modèle est créatif dans la génération d'histoires uniques :

p04-05.png

où A et B sont les plongements de phrases de deux histoires différentes, et ||A|| et ||B|| sont leurs magnitudes respectives. Nous calculons le score de similarité sémantique en effectuant des comparaisons par paires entre toutes les histoires de chaque ensemble généré et de chaque ensemble d'évaluation, en faisant la moyenne des scores de similarité cosinus.

3. Évaluation de la qualité à l'aide de Gemini Nous suivons la méthodologie d'Eldan et Li (2023), qui a utilisé une requête pour que GPT-4 note les histoires générées. Nous demandons à Gemini 1.5 Pro, un LLM développé par Google, de noter les histoires générées et de référence de l'ensemble d'évaluation issues de chacun des six modèles en fonction de la grammaire, de la cohérence, de l'intrigue et de la créativité. Chacune des catégories est notée sur 10 et une note globale est également donnée. L'invite utilisée pour cette évaluation est présentée dans le Tableau 5.

p04-patch01.png

Tableau 5 : Requête pour l'évaluation de l'histoire

p04-06.png

Tableau 6 : Pertes d'entraînement et de validation pour les modèles

## 4 Résultats et discussion

Nous faisons référence aux six modèles entraînés comme suit :

Modèles isiZulu et Yoruba Plus : Il s’agit des modèles formés sur les grands ensembles de données isiZulu et Yoruba.

isiZulu et modèles Yoruba Lite : Il s'agit des modèles entraînés sur les jeux de données isiZulu Mini et Yoruba Mini.

isiZulu et Yoruba Guide Models : Il s'agit des modèles entraînés sur les ensembles de données isiZulu Prompt et Yoruba Prompt.

Le tableau 6 montre les pertes d'entraînement et de validation pour chacun des six modèles après l'entraînement pour 20 époques.

## 4.1 Évaluation du modèle

Les résultats de l'évaluation du modèle, utilisant la perplexité et les scores de diversité (ratio type-token et similarité sémantique), sont donnés dans le Tableau 7.

p05-01.png

Tableau 7 : Perplexité, ratio type-jeton et similarité sémantique pour les histoires générées et les jeux de données d'évaluation

Nous calculons la perplexité de chaque ensemble d'histoires générées avec le modèle utilisé pour générer l'ensemble d'histoires respectif. La comparaison révèle plusieurs points clés. YorubaPlus a la perplexité la plus faible de 5,92 pour la génération d'histoires, ce qui indique qu'il est plus confiant et précis dans la génération d'histoires cohérentes par rapport aux autres modèles. Cela contraste avec isiZuluPlus, qui a une perplexité plus élevée de 34,37, suggérant que isiZuluPlus lutte davantage pour générer des histoires cohérentes et précises.

De plus, nous calculons la perplexité des ensembles d'évaluation Large pour chaque langue dans chacun des modèles. Cela permet de comparer ces résultats de perplexité entre les modèles ; une perplexité plus faible indique une meilleure généralisation. Sur les ensembles d'évaluation, YorubaPlus se comporte encore bien avec une perplexité de 7,47, tandis que isiZuluPlus a une perplexité de 15,82, ce qui est mieux mais toujours plus élevé que YorubaPlus, montrant que le modèle Yoruba généralise plus efficacement.

De même, isiZuluLite a une perplexité plus élevée de 40,83 pour la génération de récits, ce qui indique qu'il est moins confiant dans la génération de texte cohérent par rapport à YorubaLite, qui a une perplexité de 7,43. YorubaLite fonctionne significativement mieux à la fois en génération et en évaluation, avec des perplexités de 7,43 et 7,13, respectivement, suggérant une meilleure généralisation et une génération plus précise.

Lors de l'analyse des modèles entraînés avec des jeux de données générés par incitation, isiZuluGuide a une perplexité de 15,98 pour la génération d'histoires, ce qui est inférieur à celle de isiZuluLite mais reste relativement élevé. Cependant, isiZuluGuide affiche une perplexité beaucoup plus élevée de 154,05 sur les ensembles d'évaluation, indiquant que bien qu'il génère des histoires relativement bonnes cohérentes avec les données d'entraînement, il a du mal à généraliser aux données invisibles. Notez que cette divergence est due à la source différente des données d'entraînement (les modèles Lite et Plus ayant la même source de données d'entraînement, utilisant simplement des tailles de données différentes).

Pour YorubaGuide, la perplexité pour générer des histoires est de 14,42, ce qui est supérieur à YorubaLite (7,43) mais inférieur à isiZuluGuide. Cependant, la perplexité d'évaluation pour YorubaGuide est de 275,62, ce qui est beaucoup plus élevée que celle de YorubaLite, soit 7,13, suggérant que YorubaGuide rencontre des difficultés importantes en matière de généralisation.

Ce TTR (Type-Token Ratio) est compris entre zéro et un, où une valeur TTR plus élevée indique une utilisation plus diversifiée du vocabulaire. La comparaison des scores TTR met en évidence plusieurs tendances basées sur la taille des données d'entraînement et le type d'ensemble de données. isiZuluLite a un TTR plus élevé de 0,0743 comparé à 0,0653 pour isiZuluPlus, ce qui suggère que les modèles entraînés sur des jeux de données plus petits peuvent présenter une plus grande diversité lexicale, cet effet étant plus notable en isiZulu qu'en Yoruba.

Lors de la comparaison des modèles entraînés sur des jeux de données avec incitation par rapport à des jeux de données traduits, isiZuluGuide présente un TTR plus faible de 0,0545, indiquant une diversité de vocabulaire moindre que isiZuluLite (0,0743) et isiZuluPlus (0,0653). Inversement, les modèles entraînés sur des ensembles de données yoruba générés par prompting (YorubaGuide: 0.0208) montrent plus de diversité lexicale que les modèles entraînés sur des ensembles de données traduits (YorubaLite: 0.0181, YorubaPlus: 0.0158). En outre, les ensembles d'évaluation présentent systématiquement des scores TTR plus élevés que les histoires générées, ce qui indique que les ensembles de données d'évaluation ont un vocabulaire plus riche. Par exemple, le TTR de l'ensemble d'évaluation isiZuluLite est de 0,1202 comparé au TTR des histoires générées de 0,0743. Cela suggère que, bien que les modèles capturent une certaine variété de jetons, les histoires générées manquent encore de la richesse du vocabulaire observée dans les ensembles d'évaluation, soulignant les limites de la diversité du vocabulaire lors de la génération d'histoires.

Les scores de similarité sémantique sont compris entre zéro et un, un score proche de zéro indiquant aucune similarité entre les histoires, et un score proche de un indiquant une forte similarité. La comparaison des scores de similarité sémantique met en évidence l'impact de la taille des données d'entraînement et du type d'ensemble de données. Les modèles entraînés sur des jeux de données plus volumineux (250 000 histoires) tendent à avoir des scores de similarité sémantique plus faibles par rapport à ceux entraînés sur des jeux de données plus petits (10 000 histoires) pour les histoires générées. Par exemple, isiZuluPlus obtient un score de 0,6549, tandis qu'isiZuluLite obtient un score de 0,7044, suggérant que les ensembles de données plus grands conduisent à des histoires légèrement moins similaires en isiZulu. Cependant, cette tendance n'est pas aussi prononcée dans les modèles Yoruba, où YorubaLite obtient un score de 0,7567 et YorubaPlus de 0,7505, ce qui indique que la taille de l'ensemble de données a moins d'impact sur la similitude des histoires générées pour Yoruba.

Les modèles entraînés sur des jeux de données générés par des invites (isiZuluGuide : 0.7453, YorubaGuide : 0.7451) présentent des scores de similarité sémantique plus cohérents par rapport à ceux entraînés sur des jeux de données traduits, comme isiZuluLite (0.7044), suggérant que les modèles entraînés sur des jeux de données générés par des invites mènent à une génération d'histoires plus stable. Lorsque l’on compare les histoires générées aux ensembles d’évaluation, les ensembles de données d’évaluation affichent systématiquement des scores de similarité plus élevés. Par exemple, les histoires générées par isiZuluPlus obtiennent un score de 0,6549, tandis que l'ensemble d'évaluation obtient un score de 0,7603. Ce modèle est observé dans tous les modèles, les modèles isiZulu montrant des écarts plus importants entre les histoires générées et l'ensemble d'évaluation, indiquant une plus grande diversité dans les histoires générées par rapport à l'ensemble de données d'évaluation. Notez que nous utilisons ici les ensembles d’évaluation correspondant à chacun des modèles, ce qui explique pourquoi les résultats des modèles Plus et Lite sont très proches les uns des autres, tandis que les résultats du Guide divergent.

Pour l'évaluation de la qualité, nous notons un sous-ensemble de 200 histoires générées à partir de chacun des modèles et 200 histoires de nos jeux de données d'évaluation (qui ont été générées par traduction ou par incitation). Gemini 1.5 Pro est invité à attribuer une note sur 10 pour chacune des catégories suivantes : Grammaire, Cohérence, Intrigue et Créativité. Le tableau 8 présente les notes moyennes pour chacune des catégories.

Lorsque l'on compare les modèles entraînés sur 250 000 histoires (isiZuluPlus et YorubaPlus) à ceux entraînés sur 10 000 histoires (isiZuluLite et YorubaLite), l'impact de la taille du jeu de données est évident. Les ensembles de données plus volumineux entraînent de meilleures performances en matière de grammaire et de cohérence, comme on le voit avec YorubaPlus qui obtient un score de 7.196 en grammaire comparé à 6.865 pour YorubaLite, et isiZuluPlus qui obtient un score de 5.120 en cohérence comparé à 3.475 pour isiZuluLite. Cependant, aucune différence significative n'est observée dans les scores de créativité et de trame narrative, ce qui suggère que ces aspects dépendent davantage de la nature de l'histoire que de la taille du jeu de données. Les modèles entraînés sur des ensembles de données générés par incitation, tels que isiZuluGuide et YorubaGuide, surpassent leurs homologues basés sur la traduction (isiZuluLite et YorubaLite) en matière de grammaire et de créativité, avec isiZuluGuide obtenant un score de 6.830 en grammaire et 5.490 en créativité comparé à 4.615 et 3.955 pour isiZuluLite. De même, YorubaGuide améliore la créativité avec un score de 5,890 par rapport à 4,910 pour YorubaLite, ce qui indique que l'incitation peut améliorer la diversité des données d'entraînement. En comparant les histoires générées aux ensembles de données d'évaluation, les ensembles d'évaluation obtiennent systématiquement des scores plus élevés dans toutes les catégories, ce qui démontre que, bien que les modèles saisissent certains aspects de la qualité, ils ne parviennent pas à reproduire pleinement les complexités des histoires originales générées par la traduction et l'incitation. Par exemple, l'ensemble d'évaluation isiZuluPlus obtient un score de 8,650 en grammaire, plus élevé que le score des histoires générées de 6,440, et l'ensemble d'évaluation YorubaLite obtient un score de 5,775 pour la créativité par rapport à 3,955 pour les histoires générées.

## 4.2 Exemples de Générations

La figure 1 montre deux exemples d'histoires générées, l'une du modèle YorubaPlus et l'autre du modèle isiZuluGuide, ainsi que leurs traductions en anglais.

## 4.3 Discussion

Globalement, parmi les six modèles, nous observons des différences de performance entre les modèles isiZulu et Yoruba, ainsi qu'entre les modèles entraînés sur des jeux de données générés par incitation versus traduction.

YorubaPlus présente systématiquement les scores de perplexité les plus bas, indiquant une meilleure cohérence et généralisation, tant pour la génération d'histoires que pour les ensembles d'évaluation. En revanche, isiZuluPlus et les modèles entraînés avec amorçage (isiZuluGuide, YorubaGuide) présentent des perplexités plus élevées, surtout lors de l'évaluation, indiquant qu'ils peinent à généraliser sur des données non vues. Cela démontre que, bien que les jeux de données générés par incitation puissent aider à générer des histoires plus cohérentes pendant l'entraînement, cela n'améliore pas nécessairement la capacité du modèle à généraliser sur des données non vues. Cependant, la plus petite taille des ensembles d'entraînement générés à l'invite est un facteur de confusion possible ici. Les modèles entraînés sur des ensembles de données plus importants (YorubaPlus et isiZuluPlus) ont tendance à mieux généraliser, comme en témoignent leurs perplexités d'évaluation plus faibles.

Les modèles entraînés sur des jeux de données plus petits ont tendance à présenter une diversité lexicale plus élevée que ceux entraînés sur des jeux de données plus grands, comme le montrent les scores élevés de TTR et de similarité sémantique. Les modèles entraînés sur de petits ensembles de données peuvent produire des histoires avec un vocabulaire plus varié, mais entraîneront des histoires générées avec une grande similarité entre elles. Nous observons cela davantage dans les modèles isiZulu par rapport à ceux des modèles Yoruba, ce qui suggère que la taille de l'ensemble de données a un impact sur les caractéristiques de ces langues.

## Histoire générée - YorubaPlus

Ìgbà kan wà tí e̱ye̱ kékeré kan wà tí orúko̱ rè̱ ń jé̱ Tweety. Tweety fé̱ràn láti máa fò lo̱ sókè lójú ò̱run, kó sì máa bá àwo̱n ò̱ré̱ ré̱ ṣeré. Ló̱jó̱ kan, nígbà tí Tweety ń fò lo̱, ó rí adágún omi kan tó lé̱wà ní òdìkejì adágún náà. Ó fé̱ sún mó̱ o̱n, àmó̱ ó ga jù fún un. Tweety so̱ pé: "Mo lè ràn é̱ló̱wó̱". Tweety àti Tweety jo̱ gbé e̱ye̱ kékeré náà kúrò nínú adágún náà. Lé̱yìn tí e̱ye̱ kékeré náà ti fò lo̱, Tweety so̱ pé: "O ṣeun fún ìrànló̱wó̱ re̱, Tweety kékeré. Inú mi dùn pé o ràn mí ló̱wó̱". Láti o̱jó̱ ye̱n ni Tweety àti Tweety ti di ò̱ré̱ tímó̱tímó̱, tí wó̱n sì máa ń jo̱ máa ṣeré lójoojúmó̱.

## Histoire générée - Guide isiZulu

Kwesinye isikhathi, kwakukhona umfana ogama lakhe lingu Liam owayehlala edolobhaneni elincane. Wayenobungani obukhulu nomndeni wakhe nabangane bakhe, kodwa wayezizwa eyedwa kancane. Ngelinye ilanga, uLiam wahlangana nentombazane egama layo lingu Zinhle. Njengoba bengazi omunye nomunye, baqala ukuba ngabangane bokuphila okujabulisayo ndawonye. Bahamba baya ohambweni ndawonye, babelana ngamabali nezindaba, futhi benza izinkumbulo eziningi ezimnandi. Ekugcineni, ubungani babo babuthuthukiswa ngaphezu kokuba ngabangani, futhi bobabili babazi ukuthi bazohlale bekhona komunye nomunye.

## Traduction anglaise - YorubaPlus

Il y avait un petit oiseau qui s'appelait Tweety. Tweety aimait voler dans le ciel, et un jour quand il volait, il a trouvé un bel étang de l'autre côté du lac. Il voulait se rapprocher, mais c'était trop haut pour lui. Tweety a dit, "Je peux t'aider." Tweety et le petit oiseau ont ensemble aidé le petit oiseau à sortir de l'étang. Après que le petit oiseau se soit envolé, Tweety a dit: "Merci pour votre aide, petit Tweety. Je suis heureux que vous m'ayez aidé." À partir de ce jour, Tweety et le petit oiseau sont devenus des amis proches et ont joué ensemble tous les jours.

## Traduction anglais - isiZuluGuide

Il était une fois un garçon nommé Liam qui vivait dans une petite ville. Il avait une grande amitié avec sa famille et ses amis, mais il se sentait un peu seul. Un jour, Liam a rencontré une fille nommée Zinhle. En apprenant à se connaître, ils ont commencé à être amis et à partager des aventures excitantes ensemble. Ils sont partis en voyage, ont partagé des histoires et ont créé de nombreux souvenirs merveilleux. Finalement, leur amitié a grandi au-delà d'être juste des amis, et ils savaient tous les deux qu'ils seraient toujours là l'un pour l'autre.

Figure 1: Exemples d’histoires générées et leurs traductions en anglais à partir de YorubaPlus et isiZuluGuide

p08-01.png

Tableau 8 : Notes moyennes pour les modèles isiZulu et Yoruba et les ensembles de données d'évaluation

Les modèles entraînés sur des jeux de données générés par incitation tendent à produire des scores de similarité sémantique et de TTR comparables à ceux entraînés sur des jeux de données générés par traduction. Les modèles isiZulu produisent des résultats stables à partir des ensembles de données basés sur l'invite par rapport aux ensembles de données basés sur la traduction.

En termes d'évaluation de la qualité, les résultats suggèrent que les modèles entraînés sur des ensembles de données générés par incitation sont généralement plus créatifs que les modèles entraînés sur des ensembles de données traduits. Cela renforce l'idée que les modèles qui sont entraînés sur des histoires générées par incitation peuvent mieux capturer les éléments imaginatifs dans la procédure de génération d'histoires.

Les modèles entraînés sur de grands jeux de données ont tendance à mieux performer en termes de grammaire et de cohérence des histoires générées. Cela implique que les modèles peuvent avoir besoin d'être entraînés sur des jeux de données plus volumineux pour pouvoir capturer les caractéristiques linguistiques des langues africaines. Cependant, les scores dans les catégories de créativité et d'intrigue ne sont pas très sensibles à la taille des données, ce qui indique que l'entraînement sur un grand jeu de données synthétiques pourrait ne pas être suffisant pour améliorer la créativité et l'intrigue du processus de génération. L’évaluation de la qualité de Gemini confirme que bien que nos modèles puissent générer des histoires qui fonctionnent bien grammaticalement et avec cohérence, ils ont du mal à produire des histoires créatives avec une intrigue cohérente.

Des histogrammes de la distribution des scores Gemini par catégorie sur chacune des histoires générées par le modèle et des histoires de l'ensemble de données d'évaluation sont donnés en Annexe A.

## 5 Conclusion

Cet article a étudié la faisabilité de l'entraînement de modèles pour la génération d'histoires dans des langues africaines peu dotées en utilisant des données synthétiques. Les résultats montrent qu'il est possible d'entraîner des modèles qui peuvent générer des histoires grammaticales et cohérentes, ce qui est prometteur en particulier compte tenu des tailles de données d'entraînement relativement petites. Les modèles entraînés sur des récits générés par l'invitation d'un grand modèle multilingue existant ont montré une force particulière en termes de qualité des sorties générées, mais ont affiché moins de généralisation que les modèles entraînés sur des récits traduits, qui présentent plus de diversité. Dans l'ensemble, en plus de fournir de nouveaux ensembles de données d'histoires d'enfants en isiZulu et en Yoruba, qui pourraient être d'une utilité pratique, par exemple dans les applications de tutorat en lecture, nos résultats suggèrent que le pré-entraînement sur des ensembles de données synthétiques contrôlés pourrait être une voie prometteuse pour l'investigation future de modèles linguistiques à faibles ressources à usage général.

## Limites

Notre approche repose sur la disponibilité de modèles de traduction de qualité suffisante ou de LLM multilingues pour les langues cibles, qui ne sont pas toujours disponibles pour les langues africaines à faibles ressources. Cependant, les modèles de traduction nécessitent généralement moins de données d'entraînement que l'entraînement de modélisation de langage multilingue à usage général. L'ajout de contraintes de génération ou de filtres de qualité pourrait aider à améliorer la qualité des données synthétiques dans des environnements à faibles ressources. Des ensembles de données d'entraînement synthétiques plus grands auraient probablement conduit à des modèles de meilleure qualité, cependant l'étude a été réalisée dans le cadre de ressources informatiques limitées disponibles. Prétraîner des modèles sur une combinaison de données réelles et synthétiques est susceptible de conduire à de meilleurs modèles. L'ajustement fin et l'évaluation des modèles sur les jeux de données d'ajustement par instructions permettront une meilleure évaluation du potentiel de cette approche à passer à l'échelle au-delà de la génération d'histoires.

## Remerciements

Catherine Essuman a été soutenue financièrement par le programme de master « IA pour les sciences » de l'Institut africain des sciences mathématiques (AIMS) de Google DeepMind. Ce travail est basé sur la recherche soutenue en partie par la Fondation nationale de recherche d'Afrique du Sud (numéro de subvention 151601).

## Notes

1 https://huggingface.co/datasets/roneneldan/TinyStories

2 https://huggingface.co/Jacaranda/AfroLlama_V1

3 https://github.com/karpathy/nanoGPT

## Références

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, and 46 others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Seamless Communication, Loïc Barrault, Yu-An Chung, Mariano Cora Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, Christopher Klaiber, Pengwei Li, Daniel Licht, Jean Maillard, Alice Rakotoarison, Kaushik Ram Sadagopan, Guillaume Wenzek, Ethan Ye, and 49 others. 2023. Seamlessm4t: Massively multilingual & multimodal machine translation. Preprint, arXiv:2308.11596.

Ronen Eldan and Yuanzhi Li. 2023. Tinystories: How small can language models be and still speak coherent english? Preprint, arXiv:2305.07759.

Suriya Gunasekar, Yi Zhang, Jyoti Aneja, Caio César Teodoro Mendes, Allie Del Giorno, Sivakanth Gopi, Mojan Javaheripi, Piero Kauffmann, Gustavo de Rosa, Olli Saarikivi, Adil Salim, Shital Shah, Harkirat Singh Behl, Xin Wang, Sébastien Bubeck, Ronen Eldan, Adam Tauman Kalai, Yin Tat Lee, and Yuanzhi Li. 2023. Textbooks are all you need. Preprint, arXiv:2306.11644.

Taku Kudo and John Richardson. 2018. SentencePiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 66–71, Brussels, Belgium. Association for Computational Linguistics.

Ruibo Liu, Jerry Wei, Fangyu Liu, Chenglei Si, Yanzhe Zhang, Jinmeng Rao, Steven Zheng, Daiyi Peng, Diyi Yang, Denny Zhou, and Andrew M. Dai. 2024. Best practices and lessons learned on synthetic data. In First Conference on Language Modeling.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. 2019. Language models are unsupervised multitask learners.

Evgeniia Razumovskaia, Joshua Maynez, Annie Louis, Mirella Lapata, and Shashi Narayan. 2024. Little red riding hood goes around the globe: Crosslingual story planning and generation with large language models. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 10616–10631, Torino, Italia. ELRA and ICCL.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2024. Inkubalm: A small language model for low-resource african languages. Preprint, arXiv:2408.17024.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. In Proceedings of the 31st International Conference on Neural Information Processing Systems, page 6000–6010.

Changhan Wang, Kyunghyun Cho, and Jiatao Gu. 2020. Neural machine translation with byte-level subwords. Proceedings of the AAAI Conference on Artificial Intelligence, 34(05):9154–9160.

Zhihua Wen, Zhiliang Tian, Wei Wu, Yuxin Yang, Yanqi Shi, Zhen Huang, and Dongsheng Li. 2023. GROVE: A retrieval-augmented complex story generation framework with a forest of evidence. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 3980–3998, Singapore. Association for Computational Linguistics.

## A Annexe

p10-01.png

Figure 2 : Distribution du score Gemini pour les générations de modèles isiZuluPlus

p10-02.png

Figure 3 : Distribution du score Gemini pour l'ensemble d'évaluation isiZuluPlus

p10-03.png

Figure 4 : Distribution des scores Gemini pour les générations du modèle YorubaPlus

p10-04.png

Figure 5 : Distribution des scores Gemini pour l'ensemble d'évaluation YorubaPlus

p10-05.png

Figure 6 : Distribution des scores Gemini pour les générations du modèle isiZuluLite

p10-06.png

Figure 7 : Distribution des scores Gemini pour l'ensemble d'évaluation isiZuluLite

p10-07.png

Figure 8: Distribution du score Gemini pour les générations de modèle YorubaLite

p10-08.png

Figure 9: Distribution des scores Gemini pour l'ensemble d'évaluation YorubaLite

p11-01.png

Figure 10 : Distribution des scores Gemini pour les générations de modèles isiZuluGuide

p11-02.png

Figure 11: Distribution des scores Gemini pour l'ensemble d'évaluation isiZuluGuide

p11-03.png

Figure 12: Distribution des scores Gemini pour les générations de modèles YorubaGuide

p11-04.png

Figure 13 : Distribution des scores Gémeaux pour l'ensemble d'évaluation YorubaGuide
