> Machine translation (fr) of "Interpreting isiZulu Idioms with Large Language Models: A Comparative Study of Zero-Shot Prompting, Retrieval-Augmented Generation, and Supervised Fine-Tuning" by Nontokozo Buhle Ntandoyenkosi Manukuza, Vukosi Marivate, Joseph Sefara, Kwanele R, Sthembiso Mkhwanazi, https://upjournals.up.ac.za/index.php/dhasa/article/view/7708, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Interpréter les idiomes isiZulu avec des grands modèles de langage : une étude comparative du prompting zero-shot, de la génération à enrichissement contextuel et de l'ajustement fin supervisé

Nontokozo Buhle Ntandoyenkosi Manukuza, Vukosi Marivate, Joseph Sefara, Kwanele R, Sthembiso Mkhwanazi

**Affiliations**  
Nontokozo Buhle Ntandoyenkosi Manukuza1, Vukosi Marivate1,2,3, Tshephisho Joseph Sefara4,  
Sthembiso Mkhwanazi1, Lungile Mncwango5, Kwanele Radele1  
1Data Science for Social Impact, Department of Computer Science, University of Pretoria, South Africa  
2Lelapa AI, South Africa  
3African Institute of Data Science and Artificial Intelligence, University of Pretoria, South Africa  
4Council for Scientific and Industrial Research, Pretoria, South Africa  
5Department of African Languages, University of Pretoria, South Africa  
, , 

## Résumé

L’interprétation idiomatique nécessite des connaissances culturelles, un contexte et une compréhension pragmatique qui ne peuvent être déduits de la seule signification littérale des mots. Ce défi est particulièrement important pour l'isiZulu, une langue bantoue nguni richement fléchie avec une représentation limitée dans les corpus à grande échelle utilisés pour entraîner les grands modèles de langage (LLMs) modernes. Nous comparons trois approches d'interprétation des idiomes en isiZulu (prompting zero-shot, génération à enrichissement contextuel (RAG) avec des preuves de glossaire et ajustement fin supervisé sur un corpus conçu à cette fin et riche en contexte) sur cinq LLMs à poids ouverts, en les évaluant sur 323 idiomes réservés. La performance est évaluée à l'aide de métriques automatisées et d'une évaluation humaine par des locuteurs experts de l'isiZulu. L'ajustement fin supervisé offre la meilleure amélioration globale, augmentant la note moyenne de l'évaluation humaine de 2,61 à 3,68 sur 5. Le RAG améliore également la qualité de l'interprétation, bien que ses gains soient plus faibles et ne soient pas pleinement capturés par les métriques conventionnelles de niveau de surface. Parmi les quinze systèmes modèle–condition, COMET s'aligne le mieux avec l'évaluation humaine, tandis que la similarité cosinus des plongements est la seule métrique qui ne s'aligne pas positivement avec celle-ci, suggérant que cette métrique devrait être validée par rapport au jugement humain avant d'être utilisée pour évaluer l'interprétation idiomatique dans les langues peu dotées. Nous apportons le jeu de données isiZulu Idiom Dataset, un pipeline de récupération sensible à la morphologie et un protocole réutilisable pour évaluer l'interprétation idiomatique fondée sur les LLM dans les langues africaines à faibles ressources.

## 1 Introduction

Lorsqu'un locuteur aisé de l'isiZulu dit que quelqu'un ucele empunzini (littéralement, « il ou elle a demandé au duiker »), il ne parle pas du tout de la petite antilope. Ils veulent dire que la personne a fui à grande vitesse, par peur ou en fuite urgente face au danger : l'image s'inspire de l'habitude du duiker de s'enfuir instantanément dès qu'il est menacé, comme si la personne avait emprunté la vitesse de l'animal pour s'échapper. Aucune traduction mot à mot ne restitue cela. Un lecteur qui ne connaît que les sens du dictionnaire de ukucela ("demander") et impunzi ("duiker") manque entièrement le sens, car il ne réside pas dans les mots mais dans la connaissance culturelle partagée de la communauté qui les utilise. Invité à interpréter une telle expression, un grand modèle de langage (LLM) se heurte exactement à l'écart entre la forme de surface et le sens transmis que les idiomes exploitent.

L'écart est criant pour l'isiZulu, une langue bantoue nguni parlée à la maison par environ quinze millions de Sud-Africains mais soutenue par une empreinte computationnelle très mince (Joshi et al., 2020; Adebara et Abdul-Mageed, 2022). Les expressions idiomatiques sont fréquentes dans la parole, culturellement denses et presque absentes des corpus à l'échelle du Web, ce qui en fait le domaine dans lequel le déficit de ressources est le plus important. Malgré la dynamique croissante du traitement du langage naturel en langue africaine (NLP) (Nekoto et al., 2020), le langage figuratif reste largement non traité pour les langues bantoues. Deux propriétés de la langue aggravent la difficulté : la morphologie agglutinative regroupe les accords, le temps, l'aspect et les affixes dérivationnels en des formes uniques, de sorte que l'élément décisif d'un idiome peut être une racine verbale enfouie sous plusieurs couches d'affixes (Marquard et al., 2025 ; Tsotetsi et al., 2025) ; et l'orthographe conjonctive écrit ces complexes comme des mots ininterrompus, contrecarrant la tokenisation qui fractionne le texte aux espaces. Le problème ne tient pas seulement au volume de données, cependant : même avec un grand corpus, l'interprétation des expressions idiomatiques resterait difficile, car la manière dont le sens figuré est stocké et activé résiste aux hypothèses compositionnelles des architectures actuelles (Section 2.1). Cela permet de distinguer l’échec dû à un manque d’exposition de l’échec dû à un manque de représentation adéquate.

Nous comparons donc trois stratégies complémentaires, chacune ciblant une partie différente du problème. Le prompting zero-shot demande au modèle de fonctionner à froid, sans exemples ni informations supplémentaires, et teste ainsi la compétence figurative qu'il possède déjà. La génération à enrichissement contextuel (RAG) est comparable à la remise d'un dictionnaire ouvert au modèle : les entrées de glossaire pertinentes sont recherchées et placées dans le prompt avant qu'il ne réponde. Le réglage fin supervisé donne au modèle des leçons d'entraînement supplémentaires sur des paires idiome–interprétation, modifiant ses paramètres internes. À notre connaissance, aucune comparaison systématique de ces stratégies n'existe pour l'interprétation idiomatique isiZulu, ni aucune analyse de la façon dont le pré-entraînement d'un modèle interagit avec chacun dans un contexte morphologiquement complexe et à faibles ressources. Nous comblons cette lacune avec une évaluation contrôlée et entièrement croisée de cinq LLMs à poids ouverts dans les trois conditions sur un ensemble de test commun, notée par des métriques automatisées et un jugement humain expert. Le présent document fait quatre contributions :

Une ressource. Le jeu de données d'idiomes isiZulu : un jeu de données de 3 233 entrées annotées par des experts, chacune accompagnée d'une interprétation figurée et d'exemples d'utilisation ; aucune ressource d'idiomes bantous d'Afrique subsaharienne n'apparaît dans les bancs d'essai antérieurs sur le langage figuré.

Un pipeline. Un pipeline de récupération morphologiquement informé (un glossaire bilingue indexé avec FAISS (Facebook AI Similarity Search), un module de décomposition morphologique et une couche de désambiguïsation du sens des mots (WSD) basée sur LLM), ainsi que des protocoles de réglage fin QLoRA (adaptation quantifiée de bas rang), à publier lorsque cela est autorisé.

Une comparaison empirique. La première évaluation de ces stratégies pour une langue africaine à faibles ressources, ancrée par un jugement humain d'expert fiable et examinant comment l'historique de pré-entraînement façonne le rendement de chacune.

Une constatation de fiabilité métrique. Les données provenant des quinze systèmes modèle-condition montrent que COMET suit le mieux le jugement d'expert, tandis que la similarité cosinus des plongements est la seule métrique dont la corrélation de rang avec celui-ci est négative (τ = -0,251 ; non significative), une direction soutenue par un test au niveau de l'élément.

Comme ce travail couvre le TAL et les sciences humaines, chaque abréviation est développée lors de sa première utilisation, et l'annexe A les rassemble dans un glossaire avec des liens vers des explications introductives. La section 2 situe le travail dans la psycholinguistique des idiomes et les travaux antérieurs en TAL pour les langues peu dotées. La section 3 décrit l'ensemble de données, les trois conditions et le protocole d'évaluation. La section 4 rapporte les résultats automatisés, de récupération et humains et teste quelles métriques automatisées peuvent remplacer le jugement humain. La section 5 interprète les résultats et en dégage les implications pour l’évaluation, la dotation en ressources et le travail sur le patrimoine culturel.

## 2 Travaux connexes

## 2.1 Pourquoi les idiomes résistent aux modèles de langage

La recherche psycholinguistique explique à la fois pourquoi l’interprétation idiomatique est difficile et motive nos trois stratégies. L'hypothèse de la représentation lexicale (Cacciari et Tabossi, 1988 ; Swinney et Cutler, 1979) soutient que les expressions idiomatiques sont stockées sous forme de blocs de plusieurs mots, et le modèle d'accès direct (Gibbs, 1980) montre que les expressions idiomatiques dans un contexte favorable ne sont pas traitées plus lentement que les paraphrases littérales, de sorte que le contexte est essentiel à l'activation du sens figuré ; c'est la justification du RAG. L'hypothèse de configuration (Titone et Connine, 1999) ajoute que la compréhension se poursuit de manière compositionnelle jusqu'à ce qu'un mot clé saillant déclenche la lecture idiomatique, les significations des mots contribuant toujours même aux idiomes conventionnels (Cacciari et Glucksberg, 1991). En isiZulu, ce mot clé peut être une racine verbale enfouie sous une morphologie agglutinante, donc un tokeniseur qui ne peut pas récupérer les racines manque le déclencheur même si l'idiome a été vu lors de l'entraînement, la justification de notre module de décomposition morphologique. Enfin, l'idiomaticité est scalaire (Nunberg et al., 1994) : certains idiomes sont partiellement transparents, d'autres totalement opaques. Le jeu de données couvre cette plage, que notre grille d'évaluation humaine multidimensionnelle respecte.

## 2.2 Compétence idiomatique dans les LLM

Deux modes de défaillance se reproduisent dans les travaux sur les expressions idiomatiques dans les LLM. Le premier est l'interprétation littérale en l'absence de contexte (Mi et al., 2025), un déficit d'ancrage que notre condition RAG cible. Le second est que la compétence sur les idiomes familiers reflète souvent la mémorisation plutôt que l'interprétation (Kim et al., 2025), un déficit de représentation que notre condition d'ajustement fin cible. Les deux s'intensifient à mesure que les ressources diminuent (Almheiri et al., 2026; Sakhawat et al., 2026). L'isiZulu, dont les données idiomatiques sont presque absentes des corpus de pré-entraînement, est ainsi un cas de test exigeant : la compétence observée, le recours à l'heuristique de mémorisation étant indisponible, reflète une interprétation authentique, que la condition zero-shot quantifie avant toute intervention.

Deux lacunes structurelles motivent cette étude. Premièrement, les ressources idiomatiques annotées restent concentrées dans les langues à ressources élevées. Les bancs d'essai multilingues récents élargissent la couverture mais excluent toujours les langues bantoues d'Afrique subsaharienne : MIDAS (Kim et al., 2025) associe des idiomes à leurs significations dans six langues, dont le turc agglutinant, mais ne contient aucune langue africaine, et l'enquête la plus exhaustive sur les jeux de données à ce jour (Flor et al., 2025) n'identifie aucun cadre d'annotation, banc d'essai ou pipeline pour une langue africaine. Deuxièmement, l'évaluation de la génération figurée repose généralement sur des métriques de chevauchement de surface ou de plongement dont la validité pour cette tâche est supposée plutôt qu'établie ; l'accord entre les métriques automatiques et le jugement humain est rarement quantifié dans un contexte peu doté et culturellement ancré. Nous comblons la première lacune avec un jeu de données conçu à cet effet et la seconde avec une analyse explicite de la fiabilité des métriques.

## 2.3 Ajustement fin efficace en paramètres

L'adaptation de rang bas (LoRA) (Hu et al., 2022) et sa variante quantifiée QLoRA (Dettmers et al., 2023) rendent possible l'adaptation spécifique à la tâche de modèles de milliards de paramètres sur un matériel modeste. Au lieu de mettre à jour chaque poids, ils entraînent un petit ensemble de matrices "adaptateur" complémentaires au-dessus d'un squelette gelé, que QLoRA compresse en outre avec une précision de 4 bits pour économiser de la mémoire. Ces méthodes conviennent aux contextes peu dotés, où l'ajustement fin complet est impraticable et où de petits jeux de données soigneusement sélectionnés font courir un risque réel de surajustement. QLoRA permet en particulier d'affiner l'ensemble de nos cinq modèles, y compris un modèle de 20 milliards de paramètres, sur une seule unité de traitement graphique (GPU).

## 2.4 Génération à enrichissement contextuel

RAG (Lewis et al., 2020) augmente les connaissances stockées dans les paramètres d'un modèle avec des preuves récupérées au moment de l'inférence. Son efficacité dans les langues pauvres en ressources et riches en morphologie repose sur deux déterminants. Sur l'architecture, les récupérateurs sensibles à la morphologie, conçus pour les langues bantoues agglutinantes, surpassent considérablement les références multilingues génériques (Nzeyimana et Rubungo, 2025), donc la récupération doit tenir compte de la morphologie des classes nominales plutôt que de s'appuyer sur une correspondance générique de sous-mots. En ce qui concerne la qualité des corpus, les corpus non filtrés dégradent la génération et les plongements non natifs injectent du bruit dans la récupération (Wu et al., 2024), nous associons donc le récupérateur à un glossaire soigné, vérifié par des experts, plutôt qu'à du texte collecté ; un prompting ancré culturellement sur les preuves récupérées s'est également révélé efficace pour les tâches figuratives dans d'autres langues peu dotées (Thakur, 2025). La question de savoir si une récupération de grande qualité produit des gains en aval dépend en fin de compte de la capacité du modèle à intégrer les données probantes, et notre évaluation de la récupération intrinsèque aide à séparer cette capacité de la couverture.

## 3 Méthodologie

Nous construisons et évaluons trois conditions (un protocole zero-shot, un pipeline RAG, et un ensemble de variantes ajustées finement) pour cinq modèles sur un seul ensemble de test réservé, de sorte que chaque condition est notée sur des éléments identiques. L'étude est guidée par quatre questions de recherche (RQ) :

RQ1 À quel point les LLMs actuels peuvent-ils interpréter avec précision, fluidité et pertinence culturelle les idiomes isiZulu en zero-shot, selon une évaluation automatique et humaine ?

RQ2 Le RAG sur un glossaire bilingue morphologiquement informé améliore-t-il la qualité de l'interprétation par rapport à la ligne de base zéro-shot?

RQ3 Le réglage fin du QLoRA améliore-t-il la qualité par rapport à la base de référence, et comment se compare-t-il au RAG?

RQ4 Comment les caractéristiques du modèle de base influencent-elles l'efficacité de chaque stratégie?

## 3.1 Modèles

Les cinq modèles sont choisis pour couvrir délibérément différents choix de conception (pré-entraînement en langues africaines, échelle des paramètres, ajustement par instructions et lignée architecturale) : AfroLlama V1 (8B, c'est-à-dire 8 milliards de paramètres) est pré-entraîné en continu sur des données en langues africaines ; Meta-Llama 3.1 8B est un modèle de base open-weight polyvalent performant ;

Meta-Llama 3.1 8B Instruct est sa variante ajustée par instructions ; GPT-OSS 20B est un modèle open-weight substantiellement plus grand ; et Gemma 3 12B représente une lignée architecturale distincte. Parce que ces propriétés varient conjointement à travers les cinq modèles (même la paire Llama 3.1 base/Instruct diffère à la fois en ajustement par instructions et en précision d'inférence de référence, FP16 (16 bits en virgule flottante) versus 4 bits), les différences par modèle sont rapportées comme des associations observées, et non comme des effets causaux de l'une quelconque de ces propriétés.

## 3.2 L'ensemble de données isiZulu Idiom

L'ensemble de données comprend 3 233 expressions idiomatiques tirées de sources lexicographiques faisant autorité, éclairées par des études linguistiques de l'idiome isiZulu (Khumalo et Dlamini, 2025), et vérifiées par un panel de quatre locuteurs natifs adultes isiZulu externes à l'équipe de recherche (sources à l'annexe B). Chaque entrée enregistre la forme de surface de l'idiome, son interprétation figurative de référence, et au moins un exemple d'utilisation fixant le contexte pragmatique. Étant donné que l’idiomaticité est scalaire, le corpus s’étend d’expressions partiellement transparentes à des expressions entièrement opaques, ce qui permet à l’évaluation de distinguer les modèles qui mémorisent des gloses de ceux qui récupèrent des indices de composition.

Les 3 233 idiomes sont mélangés sous une graine fixe (42) et divisés en 80/10/10, identiquement pour les cinq modèles, en un ensemble d'entraînement de 2 587 idiomes, les seuls éléments utilisés pour les mises à jour des paramètres ; un ensemble de validation de 323, utilisé pour la recherche hyperparamétrique et la sélection du meilleur point de contrôle ; et un ensemble de test réservé de 323, sur lequel chaque modèle et condition est évalué et chaque résultat rapporté est calculé. Les trois ensembles ne se chevauchent pas, et l'ensemble de test n'est jamais vu pendant l'entraînement, le réglage ou la sélection du point de contrôle, de sorte que les différences de niveau de condition reflètent l'adaptation plutôt que la difficulté de l'élément.

## 3.3 Condition 1 : Référence zero-shot

Chaque modèle interprète chaque idiome de test en utilisant uniquement ses connaissances paramétriques, sous une invite fixe en isiZulu demandant une interprétation figurative et des exemples d'utilisation: aucune preuve externe et aucun réglage spécifique à la tâche, de sorte que toute interprétation correcte doit provenir de la compétence latente en pré-entraînement (RQ1). Cela fixe le point de référence par rapport auquel les deux stratégies d'adaptation sont mesurées. La même invite zero-shot, sans exemples travaillés et sans adaptation spécifique au modèle, est appliquée de manière identique aux cinq modèles (Appendice C).

## 3.4 Condition 2 : Génération à enrichissement contextuel

Le pipeline RAG se déroule en quatre étapes (figure 1). (i) La décomposition morphologique segmente chaque idiome en racines et affixes candidats, révélant les racines verbales que l'orthographe conjonctive et la tokenisation sous-mot obscurcissent. (ii) La recherche explore un glossaire bilingue isiZulu–anglais indexé avec FAISS (Johnson et al., 2019), une bibliothèque pour la recherche rapide des plus proches voisins sur les plongements vectoriels. Les entrées du glossaire sont plongées avec un encodeur multilingue afin que les formes apparentées se trouvent proches les unes des autres, et les k (k = 3) candidats principaux par composant sont retournés par similarité cosinus. (iii) Une couche de désambiguïsation du sens des mots (WSD) (la tâche de WSD consistant à choisir lequel des sens d'un mot est visé dans le contexte) résout le sens parmi les candidats. Cela est essentiel car les racines agglutinatives sont fréquemment polysémiques ; pour chaque mot, la couche sélectionne soit un candidat (SELECT), soit les rejette tous et fournit le sens elle-même (REJECT), tandis que les mots n'ayant qu'un seul candidat récupéré sont marqués SINGLE en amont et contournent le modèle. Son taux de réussite est rapporté comme le taux de réussite de la WSD. (iv) Les gloses résolues sont fournies au modèle générateur avec une invite de chaîne de pensée et trois exemples travaillés, qui lui demande de raisonner étape par étape des significations littérales des mots à l'image littérale au sens figuratif.

Le module de décomposition n'est pas un analyseur complet à états finis mais un segmentateur léger, ancré lexicalement : les racines candidates proviennent de la suppression des préfixes et des suffixes à base de règles, de la correspondance de sous-mots fastText avec le vocabulaire du glossaire, et de la correspondance floue (distance d'édition) pour les variantes orthographiques et flexionnelles. Il favorise délibérément la couverture des candidats par rapport à une segmentation rigide unique, puisque la couche WSD prend la décision finale en termes de sens. Le récupérateur utilise intfloat/multilingual-e5-large (plongements de 1024 dimensions), qui couvre l'isiXhosa étroitement apparenté mais atteint l'isiZulu uniquement par transfert interlingue. La couche WSD est un modèle Gemma séparé, plus petit (gemma:2b, pas l'un des cinq modèles évalués) à une température de 0,3, maintenu fixe dans toutes les exécutions, de sorte que les preuves fournies à chaque générateur sont identiques et que les différences intermodèles reflètent l'intégration plutôt que la désambiguïsation. Les annexes F et G donnent les règles de décomposition et les invites textuelles; le code sera publié là où cela est permis.

5 https://en.wikipedia.org/wiki/Word-sense_disambiguation

p05-01.png

Figure 1 : Pipeline RAG pour l'interprétation idiomatique isiZulu.

## 3.5 Condition 3 : Ajustement fin supervisé

Chaque modèle est réglé finement sur l'ensemble d'entraînement de 2 587 idiomes (Section 3.2 ; Figure 2) en utilisant QLoRA : les adaptateurs LoRA (r = 16) sont entraînés sur un backbone quantifié en 4-bit NormalFloat (NF4), avec la même configuration d'adaptateur pour les cinq modèles (à l'exception du dropout ; Annexe E). L'optimisation des hyperparamètres (HPO) utilise l'estimateur de Parzen structuré en arbre (TPE) d'Optuna, une méthode de recherche bayésienne, pour minimiser la perte sur l'ensemble de validation de 323 idiomes sur un budget fixe de dix essais par modèle (cinq époques chacun) et un espace de recherche identique (Annexe E) ; cette uniformité empêche les différences entre modèles d'être confondues avec des différences dans la région recherchée. La génération de référence et réglée finement est gloutonne (déterministe), sauf pour GPT-OSS 20B en référence, qui utilise une température de 0,7 car le décodage glouton a produit des réponses vides dégénérées ; la génération RAG échantillonne à une température de 0,7 pour les cinq modèles, avec un budget de tokens plus important. La comparaison entre la base de référence et le réglage fin est donc déterministe pour quatre des cinq modèles (voir Limitations).

Parce que le cadre de sortie Isisho/Incazelo/Izibonelo (idiome / explication / exemples) est appris pendant l'entraînement, les modèles ajustés finement sont sollicités avec seulement l'instruction nue et l'idiome cible. La condition ajustée finement reçoit donc strictement moins de contexte de sollicitation que la référence, donc ses gains ne peuvent pas être un artefact d'une sollicitation plus riche.

## 3.6 Protocole d'évaluation

Des métriques automatisées. Cinq métriques réparties en trois niveaux triangulent différentes notions de qualité. Recouvrement de surface : chrF++ (Popović, 2017), un score F basé sur les n-grammes de caractères et de mots, bien adapté à la morphologie agglutinante où les métriques au niveau des mots, telles que BLEU (Bilingual Evaluation Understudy), se fragmentent. Similarité de plongement : BERTScore F1 (Zhang et al., 2020) (calculé avec XLM-R-large), qui fait correspondre les plongements de tokens contextuels de la prédiction et de la référence, et la similarité cosinus des plongements au niveau de la phrase. Métriques apprises entraînées sur des jugements humains : COMET (Crosslingual Optimized Metric for Evaluation of Translation) (Rei et al., 2020), entraîné sur des évaluations directes par des humains des traductions, et AfriCOMET (Wang et al., 2024), qui réentraîne COMET sur des évaluations humaines pour les langues africaines en utilisant un encodeur centré sur l'Afrique (Alabi et al., 2022). Toutes sont appliquées en dehors de leur usage prévu à une tâche monolingue qui n'est pas de la traduction et sont donc validées par rapport à un jugement humain plutôt que considérées comme vérité terrain. SSA-COMET (Sub-Saharan Africa COMET) (Li et al., 2025), publié après que nos résultats métriques ont été finalisés, est la prochaine mesure naturelle à valider.

p06-01.png

Figure 2: Pipeline de réglage fin pour l'interprétation idiomatique isiZulu.

Évaluation humaine par des experts. Un panel de trois experts locuteurs isiZulu a évalué les sorties selon une grille d'évaluation directe (DA) (évaluations absolues de chaque sortie plutôt que des classements) avec cinq dimensions indépendantes de 1 à 5 : Fluidité, Adéquation, Fidélité culturelle, Complétude et Cohérence (Annexe H). Une grille d'évaluation multidimensionnelle est nécessaire car l'interprétation des idiomes échoue de manière qualitativement différente : fluide mais incorrecte, correcte mais culturellement plate, adéquate mais incomplète. Après avoir supprimé 123 soumissions en double (en conservant la dernière note de chaque évaluateur par élément; aucune note n'a été modifiée ou rapprochée d'un consensus), l'ensemble comprend 1 800 notes et 1 473 commentaires en texte libre. Les mêmes 40 expressions, tirées de l'ensemble de test de 323 éléments, ont été utilisées pour chaque modèle et chaque condition, de sorte que chacune des 15 cellules modèle×condition contient 40 résultats évalués par les trois experts (120 évaluations par cellule), et toutes les évaluations humaines sont directement comparables sur un ensemble d'éléments identiques. Les évaluations n'étaient pas aveugles au modèle ou à la condition, et les évaluateurs sont co-auteurs (voir Limitations). Les évaluations humaines servent à la fois de vérité terrain sur la qualité de l'interprétation et de référence pour tester chaque métrique automatisée.

## 4 Résultats

## 4.1 Résultats automatisés

Pour répondre aux questions RQ2 et RQ3, l'ajustement fin supervisé donne la meilleure performance automatisée globale (Tableau 1) : il augmente la moyenne COMET, AfriCOMET, BERTScore et chrF++, tandis que RAG produit des changements plus faibles, dépendants des métriques. La similarité cosinus se comporte différemment, augmentant sous RAG mais diminuant après l'ajustement fin ; nous revenons à cette divergence dans la Section 4.4.

La désagrégation par modèle fait apparaître la tendance liée au modèle de base que RQ4 aborde : le modèle pré-entraîné sur des langues africaines présente la référence automatisée la plus élevée, tandis que les gains issus de l'adaptation sont les plus importants pour les modèles qui partent avec les performances les plus faibles. AfroLlama V1 détient la référence AfriCOMET la plus élevée (0.411), bien au-dessus des 0.256 et 0.249 des deux modèles Llama de base, un schéma cohérent avec le pré-entraînement en langues africaines conférant une avance, bien que le pré-entraînement ne soit pas varié indépendamment des autres propriétés du modèle dans cette conception. Les modèles Llama de base tirent le plus profit de l'ajustement fin : Llama 3.1 8B Instruct fait passer COMET de 0.563 à 0.726 et AfriCOMET de 0.249 à 0.361, comblant presque entièrement l'écart COMET avec AfroLlama (0.726 contre 0.731), bien qu'un écart persiste sur AfriCOMET (0.361 contre 0.411). chrF++, la métrique la plus sensible à la morphologie isiZulu, fait exception : son gain d'ajustement fin le plus important est pour AfroLlama V1 (14.40→19.26), le modèle de référence le plus fort. Deux modèles brisent le schéma général. GPT-OSS 20B est dégradé par la récupération, enregistrant la chrF++ la plus basse de l'étude (8.23) et le BERTScore F1 (0.802). Gemma 3 12B montre la plus grande baisse d'AfriCOMET sous ajustement fin (0.360 → 0.294) et est le seul modèle dont les scores RAG surpassent ses scores ajustés finement sur BERTScore F1 et chrF++, une anomalie qui réapparaît dans les données humaines.

Tableau 1 : Résultats automatisés par modèle selon cinq métriques et trois conditions (B = référence, R = RAG, F = ajustement fin) ; plus la valeur est élevée, mieux c'est. Meilleur résultat par modèle/métrique en gras.

p07-01.png

## 4.2 Qualité de la récupération

Sur un échantillon de référence vérifié à la main de 100 mots composants, le récupérateur a placé le lemme correct en premier pour 71 % des mots (rappel@1 = 0,71) et dans le top trois pour 86 % (rappel@3 = 0,86), avec un rang réciproque moyen (MRR) de 0,773. Sur l'ensemble de test complet, l'étape WSD a résolu une proportion presque identique de mots pour chaque modèle (taux de réussite 70,7–71,9 %). Parce que la couverture est élevée et effectivement indépendante du modèle, chaque générateur reçoit essentiellement les mêmes preuves, et la variation de l'effet de RAG entre les modèles est plus plausiblement attribuable à la façon dont chaque modèle intègre ces preuves qu'à la couverture de récupération.

## 4.3 Évaluation humaine

Accord inter-évaluateurs. La fiabilité est mesurée avec α de Krippendorff (Krippendorff, 2004), un coefficient d'accord corrigé du hasard où 1 signifie un accord parfait et 0 un accord au niveau du hasard ; nous utilisons la distance d'intervalle, qui pénalise davantage les grands désaccords (Appendice I). Sur les 600 résultats entièrement croisés, le panel est très fiable: α = 0,890 sur le score global, avec les cinq valeurs par dimension dans [0,829, 0,882] (ordinal α: 0,822–0,868), au-dessus du seuil de 0,80 conventionnellement considéré comme un accord fort. Les moyennes par évaluateur se situent dans une bande étroite de 0,21 point (3,12–3,33), donc aucun évaluateur n'est nettement indulgent ou sévère.

Les cinq dimensions sont liées mais séparables (Spearman par paires ρ de 0,75 à 0,86; Annexe J).

Résultats. La note globale passe de 2,61 en référence à 3,30 sous RAG et 3,68 sous ajustement fin (Tableau 2). Les trois différences par paires sont significatives selon un test de rang signé de Wilcoxon apparié par idiome (+0,69 RAG sur la base, +0,39 ajustement fin sur RAG, +1,08 ajustement fin sur la base, calculé à partir de scores non arrondis; chaque p < 0,001, N = 40), et l'ajustement fin dépasse RAG sur chaque dimension individuelle au même niveau de signification. Trois schémas se dégagent. Premièrement, l'amélioration de l'ajustement fin par rapport à la référence est remarquablement uniforme entre les dimensions (+1,05 à +1,10 points chacune), élevant l'ensemble du profil de qualité plutôt qu'en échangeant une facette contre une autre. Deuxièmement, un écart persistant entre la fluidité et l'adéquation (+0,26 à +0,31 points) se maintient dans les trois conditions: les modèles produisent un isiZulu bien formé qui est néanmoins moins fidèle au sens de l'idiome. Troisièmement, un écart clair par rapport au plafond reste : la référence (2,61) se situe en dessous du point médian de l'échelle, et même la meilleure condition (3,68) et la meilleure cellule modèle×condition unique (3,93) restent bien en deçà de 5. La plus forte progression pour un seul modèle est celle de Llama 3.1 8B Instruct, dont la note globale passe de 2,30 à 3,93 après ajustement fin.

L'ajustement fin est la meilleure condition pour quatre des cinq modèles ; Gemma 3 12B fait exception, atteignant son pic sous RAG (3.53 contre 3.25), tandis qu'AfroLlama V1 a la meilleure référence (2.83), légèrement devant Gemma 3 12B (2.82) ; les évaluations par modèle sont données en Annexe K. Les cellules par modèle ne sont pas testées formellement : les tests de signification ci-dessus sont calculés au niveau de la condition, regroupés sur les cinq modèles, et aucun contraste par modèle n'est testé ou corrigé pour la multiplicité. Les motifs humains par modèle sont donc descriptifs et sont lus en parallèle avec les métriques automatisées calculées sur l'ensemble de test complet de 323 idiomes (Tableau 1).

Tableau 2 : Notes humaines moyennes (1–5) par condition (trois évaluateurs, cinq modèles). « Global » est la moyenne des cinq dimensions. L'intervalle de confiance (IC) à 95 % donne l'étendue probable de chaque moyenne globale, estimée en rééchantillonnant les 40 expressions idiomatiques au hasard 2 000 fois (bootstrap). L'ordre référence < RAG < ajusté s'applique à toutes les dimensions, et toutes les différences par paire dans Global sont significatives (test des rangs signés de Wilcoxon, p < 0,001).

p08-01.png

Tableau 3 : Le coefficient de corrélation de Kendall τ entre chaque métrique automatisée et la note humaine moyenne sur les 15 cellules modèle×condition. L'IC à 95 % donne la plage probable de chaque τ, estimée en rééchantillonnant les 15 cellules de manière aléatoire 10 000 fois (bootstrap) ; ∗ significatif à p < 0,05. La similarité cosinus est la seule métrique avec un coefficient négatif, et elle n'est pas significative.

p08-02.png

## 4.4 Les métriques automatisées sont-elles en accord avec les humains ?

Nous calculons le τ de Kendall (une corrélation de rang qui mesure à quelle fréquence deux mesures classent une paire d'éléments de la même manière) entre chaque métrique et la note humaine moyenne sur les quinze cellules modèle×condition (Tableau 3).

Chaque coefficient repose sur quinze cellules et porte une grande incertitude, nous rapportons donc un IC de 95% avec chacun pour montrer combien cela pourrait varier. COMET mène (τ = +0,505, p = 0,008), suivi de près par BERTScore F1 (τ = +0,498, p = 0,010); tous deux récompensent la fidélité sémantique par rapport à la forme de surface. chrF++ et AfriCOMET corrèlent positivement mais pas significativement. La similarité cosinus de plongement est la seule métrique dont la corrélation avec le jugement humain est négative (τ = -0.251). Ce coefficient n'est pas statistiquement significatif (p = 0.196 ; IC [-0.63, +0.16]) et nous ne prétendons pas à une corrélation négative prouvée ; son signe est, cependant, stable sous une vérification leave-one-cell-out (négatif dans les quinze plis, τ ∈ [-0.34, -0.18]) et sur chaque dimension humaine (Appendice L).

Parce que quinze cellules ne peuvent pas résoudre la question, nous ajoutons un test au niveau de l'élément qui ne dépend pas de la corrélation au niveau du système. Sur l'ensemble des 1 615 éléments notés (323 idiomes × 5 modèles), un test des rangs signés de Wilcoxon apparié par idiome et par modèle montre que les sorties ajustées finement obtiennent des scores significativement plus bas en similarité cosinus que les sorties de référence (corrélation bisériale de rangs rrb = -0,39) et les sorties RAG (r<sub>rb</sub> = -0,54 ; les deux p corrigés de Holm < 0,001), bien que l'ajustement fin soit la condition que les experts notent le plus haut. La similarité des cosinus va donc à l’encontre du jugement humain sur le contraste qui importe le plus dans cette étude. Nous interprétons ces résultats comme une preuve dans le cadre de cette expérience, et comme une mise en garde contre l'utilisation non validée de la similarité cosinus, et non comme une déclaration générale sur la fiabilité de la métrique.

## 4.5 Analyse qualitative des erreurs

Les commentaires des évaluateurs montrent une progression cohérente de la base de référence au RAG à l'ajustement fin. Les erreurs dominantes sont le littéralisme, l'aplatissement culturel, la sortie tronquée, l'intégration incorrecte de la récupération et la confiance hallucinée (Annexe M). Le cas le plus instructif est un paradoxe de RAG : sur chrF++ et AfriCOMET, RAG obtient un score inférieur à la référence, pourtant les évaluateurs humains le placent clairement au-dessus de la référence sur chaque dimension. La récupération ajoute des gloses correctes mais non intégrées qui éloignent la sortie de la référence d'or concise, abaissant les scores de chevauchement, même si les évaluateurs les lisent comme une amélioration. Le paradoxe n'est donc pas une preuve contre RAG mais une raison supplémentaire de faire preuve de prudence avec ces métriques : les deux qui sous-évaluent la récupération sont celles dont la corrélation avec le jugement humain n'était pas significative.

## 5 Discussion

## 5.1 Réponses aux questions de recherche

Sur RQ1, l'interprétation zero-shot est loin d'être résolue : les modèles sont fluides mais faibles en adéquation et en fidélité culturelle, et la compétence de référence varie avec le modèle de base, le modèle pré-entraîné sur des langues africaines étant en tête des métriques automatisées et les modèles Llama à usage général obtenant les scores les plus bas en référence. Sur RQ2, la récupération aide, mais seulement partiellement, et son plafond est l’intégration plutôt que la couverture (recall@3 = 0,86). Sur RQ3, l'ajustement fin QLoRA est le plus efficace globalement, le meilleur sur les évaluations humaines et quatre des cinq métriques automatisées, donc les conditions se classent ainsi : ajustement fin > RAG > référence. Sur RQ4, aucune stratégie n'est universellement la meilleure, et trois associations se reproduisent. Premièrement, les modèles les plus faibles gagnent le plus : les deux modèles Llama à usage général commencent les plus bas et gagnent le plus de l'ajustement fin (+1,40 et +1,63 points d'évaluation humaine), bien que les gains ne soient pas strictement ordonnés par la force de référence (AfroLlama V1 gagne +1,05 à partir de la référence conjointe la plus élevée, plus que +0,87 pour GPT-OSS 20B et +0,43 pour Gemma 3 12B). Deuxièmement, le contraste contrôlé le plus proche, la paire base/Instruct de Llama 3.1, se comporte presque identiquement en référence et sous RAG, et la variante Instruct gagne légèrement plus de l'ajustement fin. Troisièmement, la meilleure stratégie varie selon le modèle, et GPT-OSS 20B, le plus grand modèle, n'est le mieux noté dans aucune condition. GPT-OSS 20B, qui enregistre le moindre gain par rapport à sa référence (2,71), comporte également une mise en garde concernant le décodage, car il a été échantillonné plutôt que décodé de manière gloutonne à la référence.

## 5.2 Pourquoi le réglage fin est plus utile que la récupération

Les explications psycholinguistiques de la section 2.1 suggèrent une explication. La récupération fournit les significations littérales des parties d'une expression idiomatique et demande au modèle de raisonner à partir d'elles jusqu'à la signification figurative. Cela convient aux idiomes dont le sens peut être partiellement reconstruit à partir de leur image, comme dans ikati lilele eziko (« le chat dort sur le foyer » : pas de feu, donc pas de nourriture, donc pauvreté). Pour les idiomes opaques, cependant, le sens figuré est un fait conventionnel de la communauté de parole qu'aucune chaîne de raisonnement littéral ne peut retrouver ; il doit être connu, comme le soutient l'hypothèse de la représentation lexicale. L'ajustement fin fournit précisément cette connaissance stockée, de la phrase entière, ainsi que le registre et la structure d'une bonne explication, ce qui est cohérent avec son gain uniforme sur les cinq dimensions humaines. Nous proposons cette explication comme une hypothèse : son test nécessite de classer les idiomes de test par transparence, ce que nous laissons à des travaux futurs.

Le plafond d'intégration a également un aspect pratique. Le rappel@3 est élevé (0,86) et chaque modèle reçoit les mêmes preuves, pourtant GPT-OSS 20B est dégradé par les mêmes preuves qui aident Gemma 3 12B. La fourniture d'informations correctes est donc nécessaire mais non suffisante; les modèles diffèrent quant à savoir s'ils peuvent tisser des gloses en une seule lecture figurative ou simplement les énumérer. Cela plaide pour évaluer la récupération et la génération séparément, comme nous le faisons, plutôt que de ne rapporter que des scores de bout en bout.

## 5.3 Implications pour l'évaluation

La génération figurative dans les langues à faibles ressources ne peut pas être jugée par la seule similitude de surface. Nous recommandons de rapporter COMET comme proxy automatisé principal, de traiter chrF++ et AfriCOMET comme des compléments, et de ne pas rapporter la similarité cosinus des plongements comme signal de qualité à moins qu'elle n'ait d'abord été validée par rapport au jugement humain. Une explication plausible de son comportement est qu'il récompense la proximité lexicale large par rapport à la référence, ce que les interprétations compactes ajustées finement réduisent ; cela expliquerait également pourquoi il a été le seul à augmenter sous RAG et à diminuer sous ajustement fin. Ces recommandations reposent sur une tâche, une langue, et quinze systèmes, et doivent être révalidées dans d'autres contextes. Plus largement, l'écart persistant entre Fluidité et Adéquation montre que la fluidité ne doit jamais être évaluée en isolation : une réponse fluide mais incorrecte est le type d'erreur le plus convaincant.

## 5.4 Implications pour la dotation en ressources et le travail patrimonial

Parce que les gains de l'adaptation variaient largement selon le modèle, le choix de la stratégie devrait être vérifié par rapport au modèle de base à portée de main: dans nos données, un modèle général faible profitait le plus d'un réglage fin sur un corpus modeste organisé, tandis que pour les modèles avec des lignes de base plus fortes, les gains étaient plus petits et la meilleure stratégie différait selon le modèle (Gemma 3 12B a culminé sous RAG). Pour les communautés disposant de ressources informatiques limitées, cela suggère qu'un jeu de données modeste, vérifié par des experts, combiné à un ajustement fin efficace en paramètres sur un seul GPU peut combler une grande partie de l'écart avec un modèle pré-entraîné sur les langues africaines.

Pour les humanités numériques, les résultats comportent une mise en garde ainsi qu’une opportunité. Des expressions idiomatiques telles que ucele empunzini encodent des connaissances culturelles de plus en plus transmises par écrit plutôt que par parole, et les LLMs pourraient aider les lexicographes, les enseignants et les projets de patrimoine à rédiger des explications et des exemples d'utilisation à grande échelle. Pourtant, l'analyse des erreurs montre que même la meilleure condition produit une "confiance hallucinée" : des explications fluides et plausibles qui sont fausses. De tels résultats devraient être traités comme une ébauche soumise à l’examen d’experts, et jamais comme une autorité en matière de signification culturelle. Le jeu de données lui-même (approvisionné par la communauté, vérifié par des experts et structuré comme idiome, interprétation et utilisation) est également une ressource patrimoniale numérisée à part entière, indépendante de tout modèle.

## 6 Conclusion

Nous présentons une comparaison croisée complète de l'approche zero-shot, du RAG et de l'ajustement fin pour l'interprétation des idiomes isiZulu à travers cinq LLMs à poids ouverts. L'ajustement fin s'est révélé le plus efficace ; le RAG a offert des gains plus modestes que les évaluateurs humains ont perçus mais que les métriques de surface ont sous-estimés ; et le gain de chaque stratégie variait selon le modèle de base, les modèles les plus faibles gagnant le plus et aucune stratégie unique n'étant la meilleure pour tous les modèles. Nous publierons le jeu de données (là où les licences le permettent), le pipeline et le protocole d'évaluation, et avertissons que les métriques de similarité doivent être validées par rapport au jugement humain avant d'être fiables pour la génération figurative dans les langues peu dotées.

## Limites

Seuls cinq modèles ont été évalués, et ils diffèrent simultanément en termes d'architecture, d'échelle, de données de pré-entraînement et d'ajustement par instructions, donc les résultats au niveau du modèle sont des associations plutôt que des effets contrôlés ; l'ajustement fin a été limité à QLoRA et dix essais HPO par modèle en raison des contraintes de calcul. L'étude couvre uniquement l'isiZulu : le pipeline peut être transféré à d'autres langues bantoues nguni, mais cela n'a pas été testé, et sans une évaluation parallèle dans une langue bien dotée en ressources, nous ne pouvons pas séparer les difficultés spécifiques à l'isiZulu de la difficulté générale d'interprétation des idiomes. Le jeu de données s'appuie largement sur une seule source lexicographique, et l'évaluation humaine couvre 40 idiomes, un échantillon de convenance fixe utilisé de manière identique pour tous les modèles et conditions plutôt qu'un tirage stratifié ; il peut ne pas représenter pleinement l'ensemble de test de 323 éléments ; les contrastes par modèle sont non testés et donc descriptifs ; et les corrélations métrique-humaine reposent sur seulement quinze cellules au niveau du système. COMET et AfriCOMET sont appliqués en dehors de leur usage prévu à la génération monolingue ; SSA-COMET (Li et al., 2025) et l'évaluation LLM-as-judge n'ont pas été testés, et cette dernière hériterait également des limitations du modèle de jugement en isiZulu. Le décodage n'a pas été entièrement apparié : GPT-OSS 20B échantillonne au niveau de référence, et la génération RAG échantillonne (température 0,7) avec un budget de jetons plus important pour chaque modèle ; un balayage apparié est laissé aux travaux futurs. La condition RAG associe des preuves récupérées à un échafaudage de chaîne de pensée, des exemples de travail et des instructions en anglais, donc son effet ne peut pas être attribué uniquement à la récupération. Les notations n'étaient pas aveugles au modèle ou à la condition, et les évaluateurs sont co-auteurs ; la taille et la cohérence des effets ainsi que leur accord avec les métriques automatisées plaident contre un biais d'attente, mais un panel indépendant et aveugle est la vérification appropriée. Enfin, le droit d'auteur sur des sources telles qu'Inqolobane Yesizwe (Nyembezi et Nxumalo, 1966) limite la redistribution : le code, les annotations, les partitions et les protocoles seront publiés là où cela est permis, et le contenu dérivé des sources suivra les licences applicables.

Les travaux futurs étendront l'évaluation à d'autres langues bantoues nguni et à un banc d'essai d'idiomes anglais, combineront l'ajustement fin avec le RAG, réaliseront des études d'ablation sur les composants de décomposition, de récupération top-k et de WSD, classeront les idiomes selon leur transparence, élargiront l'évaluation humaine afin que l'accord métrique-humain puisse être estimé au niveau des éléments et développeront des métriques culturellement conscientes pour le langage figuratif.

## Déclaration éthique

Les travaux sur les sujets humains ont été approuvés par le Comité d'éthique de la recherche de la Faculté d'ingénierie, de l'environnement bâti et des technologies de l'information (EBIT) de l'Université de Pretoria, avec une participation informée et volontaire et aucune donnée d'identification personnelle. Les évaluateurs experts sont des co-auteurs; les auteurs n'ont pas d'autres intérêts concurrents.

## Remerciements

Les auteurs remercient le Data Science for Social Impact (DSFSI) Lab, soutenu par la Chaire ABSA de Data Science et l'Institut africain de Data Science et d'IA (AfriDSAI). Ce travail a été mené dans le cadre du programme AI4D (Intelligence artificielle pour le développement), avec le soutien financier du gouvernement du Royaume-Uni par le biais de son portefeuille mondial de recherche et de développement technologique, ainsi que du Centre de recherches pour le développement international (CRDI) du Canada. DSFSI reconnaît également les dons de NVIDIA, Google.org, OpenAI et Meta. Nous remercions les locuteurs isiZulu qui ont annoté le jeu de données.

## Notes

1 https://en.wikipedia.org/wiki/ Zero-shot_learning

2 https://en.wikipedia.org/wiki/ Retrieval-augmented_generation

3 https://en.wikipedia.org/wiki/ Fine-tuning_(deep_learning)

4 https://github.com/facebookresearch/faiss

6 https://en.wikipedia.org/wiki/ Krippendorff%27s_alpha

7 https://zuluring.blogspot.com

8 https://indabukoyakho.com

9 https://izithakazelo.blog

10 https://iafrika.org

11 https://emandulokingdom.wordpress.com

12 https://www.ulwaziprogramme.org

## Références

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards Afrocentric NLP for African languages: where we are and where we can go. In Proceedings of the Association for Computational Linguistics (ACL).

Jesujoba Alabi et al. 2022. AfroXLMR: Adapting multilingual encoders to African languages.

Shatha Almheiri et al. 2026. Multilingual idioms in sentences and conversations across resource levels. In Proceedings of the Association for Computational Linguistics (ACL).

Cristina Cacciari and Sam Glucksberg. 1991. Understanding idiomatic expressions: the contribution of word meanings. In Advances in Psychology, volume 77, pages 217–240. Elsevier.

Cristina Cacciari and Patrizia Tabossi. 1988. The comprehension of idioms. Journal of Memory and Language.

Tim Dettmers et al. 2023. QLoRA: Efficient finetuning of quantized LLMs. In Advances in Neural Information Processing Systems (NeurIPS).

Michael Flor, Xinyi Liu, and Anna Feldman. 2025. A survey of idiom datasets for psycholinguistic and computational research. In Proceedings of KONVENS.

Raymond W. Gibbs. 1980. Spilling the beans on understanding and memory for idioms. Memory & Cognition.

Edward J. Hu et al. 2022. LoRA: Low-rank adaptation of large language models. In International Conference on Learning Representations (ICLR).

Jeff Johnson, Matthijs Douze, and Hervé Jégou. 2019. Billion-scale similarity search with GPUs (FAISS). IEEE Transactions on Big Data.

Pratik Joshi et al. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the Association for Computational Linguistics (ACL).

S. P. Khumalo and S. Z. Dlamini. 2025. IsiZulu idiomatic expressions derived from selected biblical figures: a morpho-syntactic & socio-cultural assimilation critique. Cogent Arts & Humanities, 12(1):2488651.

Jisu Kim et al. 2025. Memorization or reasoning? exploring the idiom understanding of LLMs (MIDAS). In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

Klaus Krippendorff. 2004. Content Analysis: An Introduction to Its Methodology, 2nd edition. Sage.

Patrick Lewis et al. 2020. Retrieval-augmented generation for knowledge-intensive NLP tasks. In Advances in Neural Information Processing Systems (NeurIPS).

Shenbin Li et al. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

C. Marquard, S. Mawere, and F. Meyer. 2025. Neural morphological tagging for Nguni languages. In AfricaNLP Workshop.

Maggie Mi, Aline Villavicencio, and Nafise Sadat Moosavi. 2025. Rolling the DICE on idiomaticity: how LLMs fail to grasp context. In Proceedings of the Association for Computational Linguistics (ACL).

Wilhelmina Nekoto et al. 2020. Participatory research for low-resourced machine translation: a case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP.

Geoffrey Nunberg, Ivan A. Sag, and Thomas Wasow. 1994. Idioms. Language.

C. L. S. Nyembezi and O. E. H. Nxumalo. 1966. Inqolobane Yesizwe. Shuter & Shooter, Pietermaritzburg.

Antoine Nzeyimana and Andre Niyongabo Rubungo. 2025. KinyaColBERT: a lexically grounded retrieval model for low-resource RAG. ArXiv:2507.03241.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Conference on Machine Translation (WMT).

Ricardo Rei et al. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP).

Ahmed Sakhawat et al. 2026. When words don't mean what they say: figurative understanding in Bengali idioms. In Proceedings of the Language Resources and Evaluation Conference (LREC). ArXiv:2602.12921.

David A. Swinney and Anne Cutler. 1979. The access and processing of idiomatic expressions. Journal of Verbal Learning and Verbal Behavior.

Manish Thakur. 2025. Culturally-grounded chain-of-thought (CG-CoT) for culturally-specific tasks in low-resource languages. ArXiv:2506.01190.

Debra A. Titone and Cynthia M. Connine. 1999. On the compositional and noncompositional nature of idiomatic expressions. Journal of Pragmatics.

N. Tsotetsi, L. van Huyssteen, and M. L. Kabinde Machate. 2025. Locatives in isiZulu: a grammatico-linguistic analysis of usage trends. South African Journal of African Languages, 45(1):20–26.

Jiayi Wang et al. 2024. AfriMTE and AfriCOMET: enhancing COMET to embrace under-resourced African languages. In Proceedings of the North American Chapter of the Association for Computational Linguistics (NAACL).

Suhang Wu et al. 2024. Not all languages are equal: insights into multilingual retrieval-augmented generation. ArXiv:2410.21970.

Tianyi Zhang et al. 2020. BERTScore: Evaluating text generation with BERT. In International Conference on Learning Representations (ICLR).

## Aperçu de l'annexe

Les annexes suivent la propre structure du document. L'annexe A rassemble les abréviations et les termes techniques. L'annexe B documente l'ensemble de données. Les annexes C à G couvrent les méthodes et la configuration du modèle dans l'ordre dans lequel les conditions apparaissent à la section 3 : les modèles d'invite de référence et d'ajustement fin (annexe C), le format des données d'ajustement fin supervisé (annexe D) et la configuration (annexe E), et le prétraitement morphologique du pipeline RAG (annexe F) et les modèles d'invite (annexe G). Les annexes H–L donnent les détails de l'évaluation : la grille d'évaluation humaine, l'accord inter-évaluateurs, la séparabilité des dimensions, les notes humaines par modèle, et l'accord métrique-humain par dimension. L'annexe M présente des sorties de modèle représentatives.

## A Glossaire des termes et abréviations

Le tableau 4 détaille chaque abréviation et terme technique utilisé dans l'article.

## B Sources et détails de construction des jeux de données

L'Idiom Dataset isiZulu s'appuie à la fois sur des ressources lexicographiques numériques et imprimées, sélectionnées pour leur ancrage communautaire et leur autorité lexicographique.

Sources numériques. Parmi les sources numériques consultées figurent des sites Web consacrés à la langue et à la culture zouloues (Zuluring Blog, Indabukoyakho, Izithakazelo Blog, iAfrika, Emandulo Kingdom et le programme Ulwazi), ainsi que Wikipédia en zoulou et des contenus généraux en langue zouloue sur les réseaux sociaux.

Source imprimée. Une ressource lexicographique imprimée primaire a également été utilisée: Inqolobane Yesizwe de C. L. S. Nyembezi et O. E. H. Nxumalo, publié en 1966 par Shuter et Shooter (Nyembezi et Nxumalo, 1966).

Construction et vérification. La structure de chaque entrée, la gamme d'expressions idiomatiques couvertes et la procédure de vérification par les experts sont décrites à la section 3.2.

Tableau 4: Glossaire des abréviations et des termes techniques. Dans le PDF, chaque terme lié (en couleur) ouvre une explication introductive.

p12-01.png

## C Invites de référence et d'ajustement fin

Cette annexe reproduit, mot à mot, les modèles d'invite utilisés dans les conditions d'inférence de base (zero-shot) et affinées décrites à la section 3. Dans chaque modèle, le marqueur {idiom} est remplacé au moment de l'exécution par l'idiome en cours d'évaluation; tous les autres éléments restent constants à travers les idiomes et les modèles.

Configuration de l'invite. Dans la condition de base, l'invite est le seul mécanisme par lequel le contexte de la tâche est communiqué au modèle; c'est donc la variable de conception critique distinguant la base de référence des autres conditions. La sortie requise est un échafaudage standardisé en trois parties en isiZulu: une section Isisho reproduisant ou étiquetant l'idiome d'entrée, une section Incazelo fournissant une interprétation sémantique concise en isiZulu, et une section Izibonelo comprenant des phrases d'exemple contextuelles numérotées. Cet échafaudage reflète la structure utilisée dans les conditions d'ajustement fin et d'augmentation par récupération, garantissant que les différences de qualité de sortie entre les conditions sont attribuables à la manipulation expérimentale plutôt qu'à des différences de formatage.

L'invite par défaut en zero-shot (Encadré 1) a été appliquée de manière identique aux cinq modèles. L'invite s'ouvre avec l'instruction en isiZulu Chaza lesisisho sesiZulu (« Expliquez cet idiome en isiZulu »), indique au modèle de répondre en utilisant un format fixe (Phendula ngale fomethi kuphela, « Répondez en utilisant ce format uniquement »), puis présente le gabarit Isisho/Incazelo/Izibonelo, que le modèle complète. Aucun exemple travaillé n'est intégré dans cette invite, donc c'est strictement zero-shot. Le modèle complet est présenté dans l'encadré 1.

p13-01.png

L'encadré 2 donne l'invite d'inférence affinée. Comme le cadre Isisho/Incazelo/Izibonelo est appris pendant l'ajustement fin (Annexe D), les modèles ajustés finement ne nécessitent aucune instruction de format au moment de l'inférence, donc l'invite se réduit à l'instruction nue et à l'idiome cible. Le modèle reproduit la structure en trois parties à partir de son comportement appris plutôt que de l'invite, de sorte que toute erreur de format résiduelle est attribuable à l'apprentissage plutôt qu'à une sous-spécification de l'invite.

p13-02.png

## D Format de données de réglage fin supervisé

Les enregistrements JSON bruts ont été convertis en un format d'ajustement fin supervisé adapté à l'entraînement d'un modèle de langage causal sous un paradigme de suivi d'instructions. Chaque enregistrement a été transformé en une seule chaîne codant à la fois l'invite et la complétion cible en utilisant les tokens spéciaux natifs du modèle, suivant la structure de l'encadré 3 (montrée avec les tokens spéciaux de Llama ; les autres modèles utilisent leurs propres équivalents).

p13-03.png

## E Configuration de l'ajustement fin et espace de recherche HPO

Cette annexe donne la configuration de réglage fin de QLoRA et l'espace de recherche hyperparamétrique partagé résumé dans la section 3.

Adaptateurs LoRA. LoRA décompose chaque mise à jour de poids en un produit de rang inférieur BA (r ≪ d, k), de sorte que W ′ = W + BA avec W figé et seulement A, B entraînés; à r = 16, une seule projection 4096 × 4096 passe de ≈16,7M à ≈131K paramètres entraînables (∼128: 1). Une configuration d'adaptateur fixe (rang et α) est appliquée uniformément aux cinq modèles ; le dropout de l'adaptateur est le seul paramètre qui diffère entre les pipelines d'entraînement PEFT et Unsloth (voir ci-dessous).

Modules cibles. La décomposition est appliquée aux sept projections linéaires par bloc transformeur : les quatre projections d'auto-attention et les trois projections de feed-forward à portes.

Quantification NF4. Chaque backbone est chargé en 4-bit NormalFloat (NF4) via BitsAndBytes tandis que les adaptateurs s'entraînent en bfloat16. Seul le dropout de chargement de l'adaptateur diffère entre les pipelines PEFT et Unsloth ; tous les autres paramètres sont maintenus constants.

Optimisation des hyperparamètres. L'optimisation bayésienne des hyperparamètres utilisant un estimateur de Parzen structuré en arbre (TPE, via Optuna) minimise la perte sur l'ensemble de validation de 323 idiomes sur un budget fixe de dix essais par modèle, cinq époques chacun, dans l'espace de recherche partagé du Tableau 5. La contrainte du GPU unique qui motive QLoRA limite également ce budget, en particulier pour le modèle de 20 milliards de paramètres.

Tableau 5 : Espace de recherche des hyperparamètres partagés appliqué uniformément à travers les cinq modèles dans l'optimisation TPE d'Optuna (dix essais chacun).

p14-01.png

## F Prétraitement morphologique

L'isiZulu présente une morphologie agglutinante riche, avec des préfixes de classe nominale (umu-, isi-, ama-, aba-, ili-, in-, iz-, u-, i-), des formes locatives (e-. . . -ini), et des flexions verbales (-ile, -ela, -isa) qui obscurcissent régulièrement la relation entre une forme de surface et son lemme dans le dictionnaire (Marquard et al., 2025; Tsotetsi et al., 2025). Le pipeline RAG met en œuvre un module de décomposition morphologique à base de règles appliquant des transformations systématiques d'élimination de préfixes et de suffixes, générant des formes de racine candidates pour chaque mot.

Les règles de décomposition sont organisées en quatre catégories : suppression des préfixes et des suffixes locatifs (par exemple e-... -ini → i-... ), suppression des marqueurs de temps, suppression des suffixes verbaux (-ile, -ela, -isa, -ana, -eka, -wa, -iswa, -elwa, -iwe), et suppression des préfixes de classe nominale. Les règles de préfixes nominaux encodent en outre la coalescence phonologique (par exemple, lorsque le préfixe a précède un radical commençant par i, la séquence se contracte en e) et les alternances du pluriel au singulier, y compris izi- à isi-, ama- à ili- et i-, et aba- à umu-, um-, et u-. Un filtre de validité phonologique de l'isiZulu (is_valid_zulu_form) écarte les racines candidates plus courtes que trois caractères ou dépourvues d'une voyelle. Cette approche est reconnue comme une approximation basée sur des règles plutôt qu'un analyseur morphologique complet, ce qui est conforme à la position avancée par Marquard et al. (2025) selon laquelle, pour les langues bantoues à faibles ressources, les approximations basées sur des règles permettent souvent d'obtenir un rappel pratique comparable à un coût de développement considérablement inférieur.

## G Modèles de requêtes RAG et exemples résolus

Cette annexe reproduit, mot à mot, les deux modèles d’invite utilisés dans le pipeline RAG: l’invite de désambiguïsation du sens du mot (WSD) (encadré 4) et l’invite d’explication de la chaîne de pensée (encadré 5), chacune d’entre elles intégrant des exemples travaillés.

p14-02.png

Encadré 5 : Invite d'explication par chaîne de pensée du RAG (texte intégral)

p15-01.png

## H Grille d'évaluation humaine

Le tableau 6 définit les cinq dimensions de l'évaluation directe, chacune notée de 1 à 5.

Tableau 6 : Les cinq dimensions de l'évaluation humaine.

p15-02.png

## I Accord inter-évaluateurs : α de Krippendorff

La fiabilité est quantifiée à l'aide de l'α de Krippendorff (Krippendorff, 2004), défini comme α = 1 − D<sub>o</sub>/D<sub>e</sub>, où D<sub>o</sub> est le désaccord observé et D<sub>e</sub> le désaccord attendu par hasard,

p15-03.png

p15-04.png

avec o<sub>ck</sub> le nombre de paires d'évaluateurs attribuant les valeurs c et k au même élément, n<sub>c</sub> le nombre total de notations c, n le nombre de valeurs appariables, et la distance d'intervalle δ2 (c, k) = (c - k)2, qui traite l'échelle de notation de 1 à 5 comme des données d'intervalle.

## J Séparabilité Dimensionnelle

Le tableau 7 rapporte les corrélations de Spearman par paires parmi les cinq dimensions sur l'ensemble des 1 800 évaluations. Les valeurs sont fortes mais bien inférieures à 1, donc les évaluateurs n'ont pas fusionné les dimensions en un seul axe de qualité. La paire Fluidité–Adéquation (ρ = 0,77), les deux facettes qui divergent le plus souvent selon l'étude, figure parmi les paires les moins corrélées.

Tableau 7 : Corrélation de Spearman entre les dimensions de l'évaluation humaine.

p15-05.png

## K Notations humaines par modèle

Le tableau 8 donne la note humaine globale moyenne pour chaque modèle dans chaque condition (120 notes par cellule), avec le gain de chaque modèle à partir de RAG et de l'ajustement fin par rapport à sa propre référence.

Tableau 8 : Note humaine globale moyenne (1–5) par modèle et condition. Meilleur par modèle en gras. Les gains sont calculés à partir des moyennes non arrondies, donc ils peuvent différer de 0,01 par rapport aux valeurs imprimées.

p15-06.png

## L Accord métrique-humain par dimension

Le tableau 9 étend le tableau 3 à chaque dimension de l'évaluation humaine, à nouveau calculée sur les 15 cellules modèle×condition. L'ordre des mesures est stable à travers les dimensions: COMET et BERTScore F1 sont corrélés positivement et significativement sur chaque dimension, chrF++ et AfriCOMET positivement mais pas significativement, et la similarité cosinus est négative sur chaque dimension, bien qu'aucun de ses coefficients ne soit statistiquement significatif.

Tableau 9 : τ de Kendall entre chaque métrique automatisée et la note humaine moyenne, globale et par dimension, sur les 15 cellules modèle×condition (Flu. = Fluidité, Adeq. = Adéquation, Cult. = Fidélité culturelle, Comp. = Complétude, Coh. = Cohérence ; ∗ significatif à p < 0,05).

p16-01.png

## M Exemples de Sorties de Modèle

Cette annexe présente trois résultats représentatifs du système couvrant les conditions et les modèles, ainsi que la note moyenne attribuée par le groupe d'experts. Ils illustrent la progression qualitative de la référence à RAG à l'ajustement fin discutée dans la Section 4.

## Encadré 6 : Sortie RAG de Gemma 3 12B (moyenne humaine 4,0/5)

p16-02.png

Raisonnement figuratif: qhumisa (éclat) suggère une libération soudaine et incontrôlable; combiné avec uhleko (rire) il évoque un rire intense et explosif, signifiant une situation extrêmement drôle.

## Encadré 7 : Résultat de référence d’AfroLlama V1 (moyenne humaine 2,6/5): littéralisme

p16-03.png

## Encadré 8 : Sortie ajustée de Llama 3.1 8B (moyenne humaine 4.0/5)

p16-04.png
