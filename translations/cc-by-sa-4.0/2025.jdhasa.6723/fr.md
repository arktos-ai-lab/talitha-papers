> Machine translation (fr) of "Shedding Light on Loadshedding with Natural Language Processing: A social media case study on public perspectives of the South African electricity crisis in 2022" by Avashlin Moodley, Privolin Naidoo, https://upjournals.up.ac.za/index.php/dhasa/article/view/6723, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

Avashlin Moodley, Privolin Naidoo

**Affiliations**  
Shedding Light on Loadshedding with Natural Language Processing: A  
social media case study on public perspectives of the South African  
electricity crisis in 2022  
Avashlin Moodley1, Privolin Naidoo1,  
1Natural Language Processing Research Group, Council for Scientific and Industrial Research (CSIR)  
Email:  

## Résumé

En période d’inconfort collectif et d’insatisfaction, les gens trouvent souvent du réconfort dans l’adversité partagée sur les plateformes de médias sociaux comme X (anciennement connu sous le nom de Twitter). Ces plateformes offrent une fenêtre unique sur les émotions et les points de vue du public concernant les défis communs. En 2022, l'Afrique du Sud a connu une crise électrique, au cours de laquelle le pays a été soumis à des coupures de courant tournantes, communément appelées loadshedding, par Eskom, le principal fournisseur d'électricité du pays, pour éviter une panne du réseau électrique national. Cette étude a mené une exploration axée sur les données du discours public entourant Eskom et le délestage sur X en utilisant des techniques de traitement du langage naturel et de science des données. Le jeu de données utilisé pour cette étude était composé de tweets contenant des mots-clés liés à Eskom et au loadshedding. L'étude a approfondi les sujets de discussion en appliquant des techniques de modélisation thématique pour découvrir les thèmes latents au sein du discours. Les sujets ont été analysés à travers une lentille multidimensionnelle pour décomposer et mettre en évidence les schémas dans les sentiments, les émotions et les préjugés qui sous-tendent les conversations liées au délestage et à Eskom. Une inclusion notable dans l'analyse a été l'incorporation de classifications de sarcasme, ce qui a amélioré l'interprétation de l'émotion et du sentiment au sein des sujets discutés. Les résultats découverts à partir de l'analyse ont été contrastés avec les événements liés au loadshedding en 2022 pour comprendre le discours public à mesure que la crise électrique s'aggravait. La méthodologie de cette étude fournit un cadre pour l'utilisation des techniques de traitement du langage naturel pour découvrir et examiner les perspectives d'un collectif dans le discours lié aux événements d'intérêt commun.

## Mots-clés

médias sociaux, exploration de texte, traitement automatique des langues, modélisation thématique, délestage, Eskom

## 1 Introduction

En 2022, le paysage énergétique de l'Afrique du Sud était soumis à des contraintes considérables, principalement en raison des difficultés rencontrées par son principal fournisseur d'électricité pour faire face à la demande d'électricité. En conséquence, le pays a été soumis à des délestages, qui consistent en une réduction contrôlée de l'alimentation électrique pour éviter un effondrement total du réseau. Au cours de cette période, l’Afrique du Sud a été soumise à des périodes récurrentes de coupures de courant de phase 6 (une réduction de 6 000 mégawatts de l’approvisionnement en électricité, chaque phase étant équivalente à une réduction de 1 000 mégawatts), ce qui a fait que les citoyens moyens ont vécu plus de 25 % de leur journée sans électricité. Cela a entraîné des pannes de courant devenant une norme pénible, provoquant des perturbations dans la vie quotidienne, les activités économiques et le développement national.

Les plateformes de médias sociaux comme X (anciennement connu sous le nom de Twitter) ont fourni aux citoyens un moyen d’exprimer leurs opinions et leurs préoccupations au sujet de leurs expériences personnelles autour de la crise énergétique et d’exiger des comptes de l’entreprise publique. La population a subi des coupures de courant quasi quotidiennes, dont la gravité s'est considérablement aggravée au fil de l'année. Le discours sur X en 2022 sert de microcosme de la crise énergétique nationale vécue, offrant une fenêtre unique pour mesurer la perception et l’opinion du public.

Le discours X entourant un sujet spécifique, comme Eskom et Loadshedding en 2022, constitue une source riche d'informations textuelles. Naviguer et comprendre manuellement de grandes quantités de tweets textuels est une tâche laborieuse et infaisable. C'est là qu'intervient le traitement automatique des langues (TAL), l'utilisation de techniques TAL telles que la modélisation thématique et l'analyse de sentiments offre un mécanisme pour comprendre les thèmes de haut niveau et la polarité de l'opinion dans ces thèmes. Les modèles thématiques fournissent une catégorisation qui peut être utilisée pour une analyse plus approfondie et comme caractéristique dans les tâches de classification en aval. L'analyse de sentiments fournit une classification sur une échelle de positif, neutre et négatif pour un morceau de texte basé sur l'utilisation de la langue et le contexte du texte. Enrichir l'analyse de sentiments avec des classifications TAL supplémentaires, telles que le sarcasme et l'émotion, permet une analyse plus approfondie de l'opinion.

Dans cette étude, nous avons utilisé une combinaison de techniques de TALN pour disséquer le discours entourant Eskom et les coupures de courant sur Twitter. Nous avons classé le sentiment, l'émotion et le sarcasme au sein des tweets pour comprendre les nuances émotionnelles et les biais des discussions et identifier les sujets prévalents afin de saisir les points focaux des préoccupations publiques. À travers cette approche multifacette, nous avons cherché à répondre aux questions suivantes : Quels sont les principaux sujets de conversation concernant Eskom et les délestages ? Quelles observations peuvent être faites concernant la relation entre le sarcasme et le sentiment au sein des sujets clés ? La méthodologie adoptée était-elle un cadre réalisable pour évaluer l'émotion, l'opinion et le biais sur des sujets d'adversité publique ?

## 2 Travaux connexes

L’analyse des sentiments et la modélisation des sujets se sont révélées être des outils utiles pour extraire des informations précieuses à partir de données de médias sociaux telles que les tweets.

Valence Aware Dictionary and Sentiment Reasoner (VADER) fournit un modèle robuste basé sur des règles pour l'analyse des sentiments du texte des médias sociaux (Hutto et Gilbert, 2015). Ce modèle utilise des lexiques et des règles de grammaire afin de capturer des expressions de sentiments complexes. Le travail de (Pak et Paroubek, 2010) souligne les complexités de la classification de sentiments dans le langage informel, comme on le voit dans les données Twitter.

(Albu et Spînu, 2022) ont introduit une nouvelle approche de détection des émotions en étendant le jeu de données WASSA (Mohammad et Bravo-Marquez, 2017) pour inclure des émotions telles que la peur, la tristesse, la joie, la colère et une émotion neutre. Le cœur de leur approche réside dans la combinaison du modèle BERTweet avec le modèle SVM, aboutissant à un modèle d'ensemble qui a surpassé les autres variantes.

(Habib et Nithyanand, 2023) ont exploré les récits partagés par les victimes de la COVID-19 sur Twitter. En utilisant des méthodologies incluant la modélisation thématique et le plongement lexical, la recherche visait à révéler les thèmes et tendances sous-jacents dans ces récits.

(Tinsman et al., 2023) ont examiné le lien potentiel entre l’utilisation des médias sociaux pendant la pandémie de COVID-19 et l’émergence de symptômes de traumatisme. En utilisant des techniques de régression et de classification par forêt d'arbres décisionnels sur des données d'enquête, l'étude révèle des connexions latentes au sein des informations collectées.

(Aldous et al., 2019) ont examiné l’engagement des utilisateurs avec du contenu lié aux actualités sur diverses plateformes de médias sociaux. En utilisant des outils tels que Twitter-LDA pour la modélisation thématique et VADER pour l'analyse de sentiments, l'étude offre des perspectives sur les interactions des utilisateurs avec divers contenus.

(Pfeffer et al., 2023) ont présenté une analyse exhaustive d'une journée de données Twitter, mettant en lumière la diffusion de l'information, le comportement des utilisateurs et les schémas linguistiques. Bien que principalement axée sur l'impact sociétal de Twitter, l'étude utilise des méthodologies englobant l'analyse de réseaux, l'analyse de sentiments et la modélisation thématique.

(Moodley et Marivate, 2019) ont examiné des articles de presse de 2014 et 2019 en utilisant les techniques de modélisation des sujets LDA et Factorisation de matrices non négatives (NMF) pour comparer les thèmes discutés par rapport aux élections générales sud-africaines ces deux années.

(Marivate et al., 2021) ont appliqué la technique de modélisation thématique semi-supervisée Corex de (Gallagher et al., 2017) pour extraire et catégoriser des sujets qui mesurent la réponse du public en relation avec la correspondance sur la COVID-19 issue de la communication officielle du gouvernement.

(Butgereit, 2015) a tenté de mesurer la colère dirigée envers Eskom pendant les délestages pour évaluer l'ampleur de la perception émotionnelle du public envers leur approvisionnement en électricité. (Butgereit, 2015) fait état de difficultés liées aux données utilisées.

Les études discutées donnent un aperçu des méthodologies, des modèles et des visualisations qui éclairent la méthodologie utilisée dans cette étude.

## 3 Méthodologie

Cette étude visait à acquérir une compréhension des thèmes latents au sein du corpus Eskom Twitter. Par la suite, l’analyse des thèmes à travers une lentille multidimensionnelle de différentes classifications NLP pour tirer des observations de haut niveau sur les perceptions et les opinions du public concernant Eskom et le délestage.

La méthodologie a été décomposée en 4 étapes, ce qui a permis d’extraire les enseignements de cette étude.

## 3.1 Collecte de données & Préparation

Le corpus de tweets Eskom a été collecté en utilisant la bibliothèque Python Snscrape. Le processus d'ingestion consistait à collecter des tweets contenant les mots-clés "Eskom" ou "loadshedding". Le processus de collecte a duré 3 semaines et a collecté des données couvrant la période de 2008 à 2022.

Le corpus a été segmenté pour extraire les données de 2022 pour le contexte de cette étude. Les données ont été soumises à un pipeline de prétraitement pour préparer le texte pour la modélisation et le marquage à des stades ultérieurs. Les liens de sites web, les mentions, la ponctuation et les emojis ont été supprimés des données dans le cadre de cette étape de prétraitement. Le texte résultant a été réduit en minuscules et soumis à la tokenisation et à la lemmatisation. Cette étape réduit la taille du vocabulaire du corpus en réduisant les tokens qui sont sémantiquement identiques mais syntaxiquement différents. À ce stade, les données étaient sous une forme appropriée pour être marquées par les modèles de sentiment, d'émotion et de sarcasme.

Pour la tâche de modélisation thématique, les données ont été enrichies par l'ajout de bigrammes et de trigrammes afin de fournir aux tokens un contexte plus riche qui aide à la création de sujets de meilleure qualité. Les données enrichies sont ensuite vectorisées à l'aide d'un vectorisateur Term Frequency - Inverse Document Frequency (TF-IDF).

## 3.2 Étiquetage de sentiment et d'émotion

La construction de classifieurs capables de prédire le sentiment et l'émotion adaptés à la langue utilisée par la population sud-africaine de Twitter nécessite des données étiquetées et de nombreuses itérations d'entraînement et d'évaluation de modèle. Cela dépassait la portée de cette étude en raison de contraintes de temps et de ressources; par conséquent, des modèles préconstruits élaborés pour les prédictions de sentiment et d'émotion ont été utilisés pour étiqueter les données avec des métadonnées de sentiment et d'émotion afin d'enrichir l'analyse.

Le Valence Aware Dictionary and sEntiment Reasoner (VADER) possède une compréhension nuancée des émotions, ce qui le rend particulièrement adapté à l'analyse des émotions dans les textes courts, principalement présents dans les données Twitter (Hutto et Gilbert, 2015). Le modèle de sentiment VADER était robuste, facile à mettre en œuvre et capable d'obtenir des résultats comparables avec les méthodes récentes basées sur les transformateurs, comme le montre l'étude (Saha et al., 2023). Le modèle de sentiment VADER a été appliqué aux données préparées pour attribuer des étiquettes de sentiment qui répondent à 3 classes: positive, neutre et négative.

Pour la reconnaissance des émotions, le processus incluait l'inférence du modèle sur trois modèles préexistants du dépôt de transformeurs HuggingFace entraînés pour la reconnaissance des émotions. Le modèle initial a été affiné à l'aide de T5 de Google (Raffel et al., 2019) sur l'ensemble de données de reconnaissance des émotions (Saravia et al., 2018). Le modèle couvre cinq émotions: la joie, la peur, la tristesse, la colère et la surprise. Le modèle était susceptible d'erreurs de classification dans les situations où les phrases contenaient des mots de négation. Le deuxième modèle employait une architecture basée sur Roberta sur le jeu de données Go Emotions (Demszky et al., 2020), il gère la classification multi-étiquettes avec 28 étiquettes issues de Reddit. Cependant, le modèle a classé la majorité des tweets comme neutres, ce qui était indésirable. Utilisant un modèle d'émotions pré-entraîné basé sur Roberta, le troisième modèle couvre une gamme étendue d'émotions: colère, dégoût, peur, joie, neutre, tristesse et surprise. Le troisième modèle a été sélectionné pour la reconnaissance des émotions dans les tweets car il était plus performant sur les lacunes de ses prédécesseurs.

## 3.3 Étiquetage du sarcasme

Le sarcasme est souvent défini comme le fait de communiquer le contraire de ses véritables intentions par des mots, généralement pour se moquer, montrer de l'irritation ou pour l'humour (Merriam-Webster, 2023). L'objectif de cette étude n'est pas de définir et de créer un modèle spécialisé de balisage du sarcasme, mais de déterminer l'impact que la compréhension des tons sarcastiques au sein du corpus aurait sur l'analyse des sentiments et des émotions. Cela nous a amené à utiliser un modèle assez simple. Nous avons utilisé un modèle BERT affiné, spécifiquement une base «bert-base-uncased» qui avait été affinée à l'aide d'un ensemble de données Kaggle open source utilisant News Headlines for Sarcasm Detection. La raison de ce choix était les parallèles entre la nature concise des titres d'actualité et des tweets. Les données ont été nettoyées comme cela avait été fait précédemment pour l'analyse des sentiments et des émotions avant l'étiquetage des données.

## 3.4 Modélisation thématique

Les modèles thématiques fournissent un moyen d'acquérir une compréhension de haut niveau des thèmes qui existent dans un corpus de texte. Le discours sur Twitter contient de courts extraits de texte avec un contexte limité, ce qui peut rendre difficile la construction de modèles thématiques cohérents en utilisant des techniques non supervisées telles que LDA et NMF. Les modèles thématiques semi-supervisés permettent de fournir des mots d'amorce qui peuvent guider l'entraînement des modèles thématiques. Ces modèles infèrent des thèmes alignés sur les mots clés spécifiés (Gallagher et al., 2017). Les modèles basés sur les transformateurs dominent le domaine du TAL à l'heure actuelle ; une technique populaire de modélisation thématique sémantique qui permet une supervision des thèmes est Bertopic (Grootendorst, 2022).

Dans cette étude, les données ont été préparées selon le processus décrit dans la section 3.1. Tout d'abord, des modèles de sujets Corex et Bertopic non supervisés ont été construits. Les modèles non supervisés ont produit des sujets qui contenaient des mots-clés liés à des phrases très utilisées dans le discours; Cependant, ils n'étaient pas les plus cohérents à interpréter. Les mots-clés des sujets ont été extraits pour informer la compilation des mots de départ listés dans le tableau 1.

p04-01.png

Tableau 1 : Tokens de départ utilisés pour superviser les sujets

Les mots-semences ont été utilisés pour construire des modèles de sujets semi-supervisés en utilisant les deux techniques d'intérêt. Le modèle Bertopic a pris significativement plus de temps que le modèle thématique Corex pour s'entraîner et a produit des sujets comparables aux sujets Corex en termes de syntaxe et de distributions des grappes de sujets. Cette comparaison a mené à la sélection de la technique de modélisation thématique de Corex pour permettre la simplicité dans le cadre proposé.

## 4 Aperçu des données

Les données Twitter collectées sur Eskom ont été segmentées et nettoyées pour inclure uniquement les données 2022. Le tableau 2 donne une vue des caractéristiques des tweets.

p04-02.png

Tableau 2 : Statistiques décrivant les données utilisées dans cette étude

Les tweets dans le jeu de données ont une moyenne de 20 jetons et contiennent un peu plus de 100 caractères en moyenne. Une particularité de ce tableau est la relation entre les tokens et les tokens uniques. Il y a 2,7 millions de tokens, mais seulement 64 mille tokens uniques. Cela indique qu'une grande partie du discours contient un vocabulaire commun, mais est suffisamment riche pour contenir des sujets divers.

## 5 Explorer les thèmes phares pour l’opinion publique

## 5.1 Principaux sujets

Les modèles de sujets Corex ont été construits en utilisant les mots de départ du Tableau 1. Deux modèles de sujets ont été sélectionnés pour un examen plus approfondi. L’un a été construit sur l’ensemble du corpus, l’autre sur des tweets étiquetés comme sarcastiques. Les deux modèles devraient présenter des sujets alignés sur les mots de départ, permettant ainsi de comparer les résultats. Le modèle sarcastique est discuté plus tard dans la Section 6.1 ; cette section se concentrera sur le corpus complet.

Le tableau 3 donne un aperçu des mots-clés et des étiquettes annotées par des humains pour certains des principaux sujets qui représentent les préoccupations du public. Comme on pouvait s’y attendre, les sujets spécifiques au délestage (1 et 3) ont émergé de manière assez importante lorsque les utilisateurs de Twitter se sont engagés dans un discours autour des pannes et des étapes de délestage, avec un grand sujet contenant des tweets liés au délestage en général. Un sujet a été soulevé avec des mots-clés indiquant que le public exhortait à déclarer un état de catastrophe en ce qui concerne la crise énergétique. Il y avait un autre sujet qui cherchait à fournir des raisons pour les défis, avec des mots-clés citant les connexions électriques illégales, le pillage, le vol de câbles et les quartiers informels comme causes possibles de la crise énergétique.

Un sujet a émergé concernant l'ancien PDG d'Eskom, qui décrit probablement l'opinion publique liée au travail qu'il effectuait ainsi que des questions le concernant qui étaient d'actualité à l'époque. Il y avait aussi un sujet qui comprenait des mentions d’entreprises d’État, susceptibles d’exprimer une insatisfaction envers ces entités.

p04-03.png

Tableau 3 : Thèmes clés à partir de 2022

Alors que l'inspection des mots-clés de sujet offrait une vue sur le discours, les chronologies de sujets offraient une fenêtre sur les moments où ces sujets étaient des questions urgentes. La figure 1 illustre quand des pics de volume se produisent dans les sujets, ce qui peut être un indicateur d'un événement se produisant.

Les deux grands pics observés dans le sujet 3 se produisent en février et en septembre. Ceux-ci sont notables car février 2022 était la première fois en 2 mois que le pays a connu des délestages, ce qui a probablement entraîné une vive réaction en ligne en raison des inconvénients que beaucoup pensaient être terminés, en raison de la pause de 2 mois. En revanche, septembre a marqué le début des délestages devenant une caractéristique permanente pour les Sud-Africains ; les points de discussion notables de cette période étaient liés aux délestages de stade 4 à 6 devenant une occurrence quotidienne. Le sujet du délestage a fait l'objet de discussions constantes tout au long de l'année, le sujet lié aux niveaux connaissant des pics avec les changements dans le calendrier de délestage. Le sujet de l’état de catastrophe a également affiché des pics de volume qui étaient corrélés à l’augmentation du sujet lié aux étapes de délestage.

## 5.2 Décomposition des sentiments et des émotions

L’analyse des thèmes et des chronologies permet d’avoir une vision du contenu qui existait dans le discours et des facteurs temporels qui lui étaient associés. Les distributions de sentiment et d'émotion dans la Figure 2 et la Figure 3 indiquent les sentiments du public en relation avec Eskom et les délestages.

L'examen de la Figure 2 met en évidence la négativité dominante associée à chacun des sujets mis en avant. Les thèmes 1 et 3 affichent du contenu qui a été marqué positif; cela est probable dans les moments où les étapes de délestage sont réduites. La grande composante neutre dans ces sujets était liée à des publications informatives visant à fournir des informations et des mises à jour sur le délestage.

La distribution des émotions au sein des sujets présente une observation intéressante. La figure 3 illustre les émotions associées à chaque thème. La tendance de la négativité l'emportant sur la positivité est constamment observée dans les balises d'émotion, ce qui indique que la modélisation des émotions fonctionne au moins suffisamment bien pour séparer le contenu lié à la positivité et à la négativité. Les grands volumes de contenu neutre dans les sujets 1 et 3 sont probablement indicatifs de messages d’information liés au délestage. Les niveaux similaires de colère et de surprise sur le thème 3 étaient corrélés aux annonces de phases plus avancées du délestage. La tristesse est une émotion importante dans les sujets 1,3 et 9. Le sujet 9 concerne l'ancien PDG d'Eskom ; ce sujet présente le ratio le plus élevé de colère par rapport à la tristesse, ce qui indique que le discours public concernant l'ancien PDG était très négatif, ce qui s'aligne avec le sentiment indiqué dans la figure 2.

p05-01.png

Figure 1 : Chronologies de sujets pour les sujets mis en avant

p05-02.png

Figure 2 : Répartition du sentiment sur les principaux sujets

p05-03.png

Figure 3 : Distribution des émotions sur les sujets mis en avant

## 6 Analyse du sarcasme

En raison de la nature des tweets en combinaison avec leurs réponses, le modèle des questions rhétoriques et des commentaires sarcastiques est répandu. Dans notre corpus, 34 % des tweets ont été marqués comme sarcastiques, ce qui représente un sous-ensemble important des données.

Reconnaissant que notre modèle d'étiquetage n'était pas spécifiquement adapté aux données de Twitter, nous avons entrepris une revue manuelle des tweets sarcastiques catégorisés. En sélectionnant au hasard des échantillons du corpus et en évaluant manuellement le contenu du tweet, nous avons pu clarifier la précision du modèle et mieux comprendre les nuances linguistiques impliquées. Parmi les tweets sarcastiques ayant fait l'objet d'une analyse manuelle, un thème récurrent était leur ton dominant de plainte et de détresse transmis par l'humour. Ces griefs étaient souvent formulés sous forme de questions ou de remarques pleines d’esprit, faisant principalement référence à des problèmes liés au délestage. Cet examen a été non seulement éclairant, mais aussi instrumental pour évaluer l'efficacité de l'approche d'étiquetage du sarcasme.

Certains tweets étaient assez explicites dans leur ton sarcastique et ne nécessitaient pas de contexte supplémentaire pour être compris, par exemple : « Great job again Eskom we really appreciate all your non service. ». Cependant, ce n'est pas toujours le cas, plus souvent qu'autrement, plus de contexte est requis pour vraiment déduire si une déclaration était sarcastique. « Awesome I'll be sure to send any bills and costs for damages their way » n'est pas ouvertement sarcastique tant qu'il n'est pas placé dans son contexte, étant donné que le tweet est une réponse à un message sur les dommages causés par les coupures de courant. De plus, de nombreux tweets étaient simplement des blagues et de l'humour aux dépens d'Eskom, ce qui incluait souvent des tropes et des memes de la culture populaire "Eskom can't turn off Chuck Norris's electricity instead Chuck Norris loadsheds Eskom".

L'analyse manuelle a révélé que la plupart des tweets étaient appropriément catégorisés comme sarcastiques. Le reste, bien que non sarcastique, affichait des sentiments contradictoires ou des déclarations et questions exagérées, avec un sous-ensemble étant des tweets spam génériques et des mises à jour concernant les coupures de courant. Ces tweets, bien qu'ils ne correspondent pas au moule du sarcasme, étaient riches en profondeur émotionnelle et en pensée expressive.

## 6.1 Modélisation thématique

Le processus décrit à la section 3.4 a été utilisé pour extraire les sujets du sous-ensemble du corpus étiqueté comme sarcastique. Une approche à la fois non supervisée et supervisée a été prise, les sujets finaux retenus étant les sujets supervisés. Cela était dû au fait que le modèle supervisé produisait des sujets plus cohérents. Pour que l'analyse reste cohérente sur l'ensemble du corpus et ce sous-ensemble, nous avons utilisé exactement le même vocabulaire et le même modèle de vectorisation. Cela a permis de garantir que l'information sémantique extraite de l'ensemble du corpus restait cohérente à travers nos évaluations.

Il est intéressant de noter que les sujets de 4 ne s’écartent pas trop du corpus complet, ce qui indique que les sujets discutés sur un ton sarcastique ne s’écartent pas trop du corpus complet. Les sujets communs d'Eskom, de la coupure de courant, de la corruption et du PDG d'Eskom, Andre de Ruyter, étaient attendus car le corpus tournait principalement autour de ces sujets, en plus d'être inclus dans les mots de base. Une vision unique, cependant, était qu'Eskom était forte sur plusieurs sujets liés à la corruption au sein d'Eskom, à l'état de catastrophe, à la modernisation de l'entreprise de services publics et enfin à l'inutilité de l'entreprise de services publics.

p06-01.png

Tableau 4 : Principales caractéristiques des sujets issus de tweets identifiés comme sarcastiques

L'un des sujets qui sont apparus avait une différence majeure entre les deux ensembles de sujets extraits. Les données sarcastiques ont extrait un sujet lié à l'ANC qui portait principalement sur le terme « Voetsak ANC », tandis que le sujet lié à l'ANC dans l'ensemble des données mentionnait principalement « Viva ANC ». D'autres différences notables résident dans la distribution des mots-clés au sein de sujets similaires, où les données étiquetées comme sarcastiques ont montré moins de variation en ce qui concerne les entités autres qu'Eskom mentionnées.

## 6.2 Analyse des émotions et des sentiments

L'analyse des émotions et l'analyse de sentiments ont été appliquées au sous-ensemble de données étiquetées comme sarcastiques. Cela a permis de comprendre s'il y avait des écarts significatifs dans la distribution causés par les tweets sarcastiques. Nous ne voyons pas d'écart majeur dans la distribution du sentiment dans le tableau 5 et de l'émotion dans le tableau 6. Il y a eu une légère augmentation du sentiment négatif et une diminution du sentiment neutre, et une légère augmentation de la tristesse, de la colère et de la surprise.

p06-02.png

Tableau 5: Répartition du sentiment entre les données étiquetées sarcastiques et non sarcastiques

Cela n'est pas resté cohérent entre les distributions au niveau des sujets par rapport au corpus complet, seul le sujet 9 présentant un écart significatif en ce qui concerne l'émotion. Le sujet 9 concerne principalement l'ex-PDG d'Eskom et a montré des niveaux de colère plus élevés avec des niveaux réduits de contenu triste et neutre.

p07-01.png

Tableau 6: Répartition du sentiment entre les données étiquetées sarcastiques et non sarcastiques

Simplement en regardant les statistiques, il s'est avéré que les tweets sarcastiques n'avaient pas une influence significative sur l'analyse des émotions et des sentiments. Cependant, il a mis en évidence des problèmes au sein du corpus qui doivent être abordés, pour une représentation plus propre des émotions et des sentiments dans un corpus comme celui-ci. Grâce à l'analyse manuelle des données étiquetées comme sarcastiques, nous avons constaté que la majorité de ces tweets exprimaient plus d'une émotion et d'un sentiment, souvent dirigés vers différentes entités ou sujets. Cette caractéristique n'était pas unique au sous-ensemble sarcastique. Ce balancement des émotions et des sentiments pose un problème qui doit être abordé davantage. Le marquage du sarcasme a aidé à identifier cela dans le corpus.

Cela pourrait également aider à expliquer le niveau de neutralité capté au sein de l'ensemble ainsi que la grande déviation entre le niveau de neutralité au sein du sentiment et de l'émotion. Bien que l'analyse des sentiments les plus probables s'avère utile, l'ajustement fin de l'approche pour tenir compte de la distribution qui peut survenir au sein d'un seul document peut peut-être donner des résultats plus perspicaces.

## 7 Conclusion

Cette étude visait à révéler les thèmes et perspectives latents des Sud-Africains sur X en relation avec Eskom et les délestages en 2022. L'analyse a utilisé des techniques de TAL pour attribuer des métadonnées de sujets, de sentiment, d'émotion et de sarcasme aux tweets en vue d'une analyse ultérieure. La méthodologie employée dans cette étude fournit un cadre simpliste pour utiliser des modèles de TAL afin de promouvoir la compréhension d'un corpus basé sur du texte tel que les tweets.

Les thèmes saillants extraits du corpus ont trait au délestage et aux différentes étapes et pannes qui l’entourent. Des sujets ont émergé concernant l'ancien PDG, Andre de Ruyter, et les appels du public à déclarer l'état de catastrophe. Des pics de volumes de tweets liés aux étapes de délestage ont été observés autour des dates d'annonce de longues périodes de blackouts. Les distributions d'émotions et de sentiments à travers les sujets ont souligné les émotions négatives que le public ressentait envers Eskom en 2022.

L'analyse du sarcasme a mis en évidence les travaux supplémentaires à réaliser pour mieux comprendre et extraire des informations des tweets. Déterminer la distribution des émotions sur un seul document texte, surtout un texte court, est une tâche difficile compte tenu du contexte limité qui existe. Cela sera pris en compte pour les travaux futurs.

Les travaux futurs sur le corpus de tweets d'Eskom consisteront à explorer les tendances temporelles dans un corpus multi-années et à étudier les nuances des distributions de sentiment et de sarcasme qui peuvent coexister au sein d'un document textuel.

## Remerciements

Cette étude a été rendue possible grâce au financement reçu du Département des Sciences, de la Technologie et de l'Innovation (DSTI).

## Notes

1 https://github.com/JustAnotherArchivist/snscrape

## Références

Ionuţ-Alexandru Albu and Stelian Spînu. 2022. Emotion detection from tweets using a bert and svm ensemble model.

Kholoud Khalil Aldous, Jisun An, and Bernard J. Jansen. 2019. View, like, comment, post: Analyzing user engagement by topic at 4 levels across 5 social media platforms for 53 news organizations. Proceedings of the International AAAI Conference on Web and Social Media, 13(01):47–57.

Laurie Butgereit. 2015. An algorithm for measuring relative anger at eskom during load-shedding using twitter. In AFRICON 2015, pages 1–5. IEEE.

Dorottya Demszky, Dana Movshovitz-Attias, Jeongwoo Ko, Alan Cowen, Gaurav Nemade, and Sujith Ravi. 2020. Goemotions: A dataset of fine-grained emotions. Preprint, arXiv:2005.00547.

Ryan J. Gallagher, Kyle Reing, David Kale, and Greg Ver Steeg. 2017. Anchored Correlation Explanation: Topic Modeling with Minimal Domain Knowledge. Transactions of the Association for Computational Linguistics, 5:529–542.

Maarten Grootendorst. 2022. Bertopic: Neural topic modeling with a class-based tf-idf procedure. arXiv preprint arXiv:2203.05794.

Hussam Habib and Rishab Nithyanand. 2023. The morbid realities of social media: An investigation into the narratives shared by the deceased victims of covid-19. Proceedings of the International AAAI Conference on Web and Social Media, 17(1):303–314.

C.J. Hutto and Eric Gilbert. 2015. Vader: A parsimonious rule-based model for sentiment analysis of social media text.

Vukosi Marivate, Avashlin Moodley, and Athandiwe Saba. 2021. Extracting and categorising the reactions to covid-19 by the south african public-a social media study. In 2021 IEEE AFRICON, pages 1–6. IEEE.

Merriam-Webster. 2023. Sarcasm.

Saif M. Mohammad and Felipe Bravo-Marquez. 2017. WASSA-2017 shared task on emotion intensity. In Proceedings of the Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis (WASSA), Copenhagen, Denmark.

Avashlin Moodley and Vukosi Marivate. 2019. Topic modelling of news articles for two consecutive elections in south africa. In 2019 6th International Conference on Soft Computing Machine Intelligence (ISCMI), pages 131–136.

Alexander Pak and Patrick Paroubek. 2010. Twitter as a corpus for sentiment analysis and opinion mining. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Jürgen Pfeffer, Daniel Matter, Kokil Jaidka, Onur Varol, Afra Mashhadi, Jana Lasser, Dennis Assenmacher, Siqi Wu, Diyi Yang, Cornelia Brantner, Daniel M. Romero, Jahna Otterbacher, Carsten Schwemmer, Kenneth Joseph, David Garcia, and Fred Morstatter. 2023. Just another day on twitter: A complete 24 hours of twitter data. Proceedings of the International AAAI Conference on Web and Social Media, 17(1):1073–1081.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J. Liu. 2019. Exploring the limits of transfer learning with a unified text-to-text transformer. arXiv preprint.

Subrata Saha, Md. Imran Hossain Showrov, Md Rahman, and Md Majumder. 2023. Vader vs. bert: A comparative performance analysis for sentiment on coronavirus outbreak. pages 371–385.

Elvis Saravia, Hsien-Chi Toby Liu, Yen-Hao Huang, Junlin Wu, and Yi-Shin Chen. 2018. Carer: Contextualized affect representations for emotion recognition. In Conference on Empirical Methods in Natural Language Processing.

Claudine Tinsman, Siddharth Arora, and Max Van Kleek. 2023. News hurts: Exploring the link between pandemic-related social media use and trauma symptoms.
