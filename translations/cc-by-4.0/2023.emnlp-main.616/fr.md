> Machine translation (fr) of "MULTITuDE: Large-Scale Multilingual Machine-Generated Text Detection Benchmark" by Dominik Macko, Robert Moro, Adaku Uchendu, Jason Lucas, Michiharu Yamashita, Matúš Pikuliak, Ivan Srba, Thai Le, Dongwon Lee, Jakub Simko, Maria Bielikova, https://aclanthology.org/2023.emnlp-main.616/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## MULTITuDE: Benchmark de détection de texte multilingue généré par machine à grande échelle

Dominik Macko, Robert Moro, Adaku Uchendu, Jason Lucas, Michiharu Yamashita, Matúš Pikuliak, Ivan Srba, Thai Le, Dongwon Lee, Jakub Simko, Maria Bielikova

**Affiliations**  
Dominik Macko, Robert Moro, Adaku Uchendu♠†, Jason Samuel Lucas†,  
Michiharu Yamashita†, Matúš Pikuliak, Ivan Srba, Thai Le‡, Dongwon Lee†,  
Jakub Simko, Maria Bielikova  
Kempelen Institute of Intelligent Technologies  
  
♠ MIT Lincoln Laboratory  
  
†The Pennsylvania State University, University Park, PA, USA  
  
‡University of Mississippi  


## Résumé

Il manque des recherches sur les capacités des LLM récents à générer des textes convaincants dans des langues autres que l'anglais et sur la performance des détecteurs de textes générés par machine dans des contextes multilingues. Cela se reflète également dans les bancs d'essai disponibles, qui manquent de textes authentiques dans des langues autres que l'anglais et couvrent principalement des générateurs plus anciens. Pour combler cette lacune, nous présentons MULTITuDE, un nouvel ensemble de données de benchmarking pour la détection de textes multilingues générés par machine comprenant 74 081 textes authentiques et générés par machine dans 11 langues (ar, ca, cs, de, en, es, nl, pt, ru, uk et zh) générés par 8 LLM multilingues. En utilisant ce banc d'essai, nous comparons la performance des détecteurs zero-shot (statistiques et black-box) et des détecteurs ajustés finement. En considérant la multilingualité, nous évaluons 1) comment ces détecteurs se généralisent à des langues non vues (linguistiquement similaires ainsi que dissemblables) et à des LLM non vus et 2) si les détecteurs améliorent leur performance lorsqu'ils sont entraînés sur plusieurs langues.

## 1 Introduction

La génération automatique de texte a considérablement progressé ces derniers mois grâce à une nouvelle génération de grands modèles de langage (LLMs). D'abord, ce fut l'arrivée de ChatGPT puis de GPT-4 qui a rendu possible la génération peu coûteuse de texte dans une gamme de langues pour des millions de personnes, ChatGPT devenant l'application grand public à la croissance la plus rapide de l'histoire. Deuxièmement, l'introduction de LLaMA (Touvron et al., 2023b) a ouvert de nouvelles possibilités pour les chercheurs et les praticiens pour un réglage fin peu coûteux des LLM, entraînant par conséquent des modèles ajustés comme Alpaca (Taori et al., 2023) ou Vicuna (Chiang et al., 2023) imitant les capacités de modèles beaucoup plus grands (et plus coûteux) tels que ChatGPT. La caractéristique déterminante de cette nouvelle génération de LLM n'est pas seulement la qualité accrue de la génération de texte, mais aussi leur multilinguisme.

p01-01.png

Figure 1 : Langues d'entraînement et de test de notre jeu de données.

p01-02.png

Tableau 1 : Score F1 moyen des détecteurs réglés finement sur la partie d'entraînement en anglais du jeu de données MULTITuDE, puis évalués sur la partie de test en anglais par rapport aux langues de test non anglaises. La baisse de performance de ↓ 25,7 % attire l'attention sur la nécessité de détecteurs MGT multilingues précis.

En raison du potentiel de mauvaise utilisation du texte généré par machine (MGT) pour des opérations d'influence (Goldstein et al., 2023), la désinformation (Buchanan et al., 2021), le spam ou une authorship non éthique (Crothers et al., 2022a), une quantité substantielle de recherches a été menée sur la tâche de détection du texte généré par machine (Jawahar et al., 2020; Stiff et Johansson, 2022; Uchendu et al., 2023a). Bien que GPT-3 était déjà capable de générer du texte dans des langues autres que l'anglais et malgré la disponibilité de BLOOM multilingue (Scao et al., 2022), la plupart des travaux antérieurs sur cette tâche ont été (jusqu'à très récemment) encore axés sur GPT-2 avec un support uniquement en anglais ou sur des modèles plus récents comme GPT-Neo (Gao et al., 2020), GPT-NeoX (Black et al., 2022) ou GPT-J (Wang et Komatsuzaki, 2021) qui ont tous été entraînés sur des jeux de données uniquement en anglais.

Récemment, les premiers jeux de données MGT dans des langues autres que l'anglais – AuTexTification pour l'espagnol (Sarvazyan et al., 2023) et RuATD pour le russe (Shamardina et al., 2022) – ont été rendus publics pour la tâche de détection. Il existe également un jeu de données contenant 5 langues (Chen et al., 2022), mais celui-ci a été obtenu par l'utilisation de la traduction automatique avec des corrections humaines, ce qui le rend moins utile pour le benchmarking de la détection MGT en raison du bruit potentiel. Ainsi, un jeu de données comprenant des textes authentiques dans plusieurs langues issues d'un seul domaine (c'est-à-dire une forme de texte, telle qu'un article de presse ou une publication sur les réseaux sociaux) fait toujours défaut, ce qui entrave l'évaluation complète des méthodes de détection dans un cadre multilingue. Dans le même temps, des travaux antérieurs ont déjà montré que les détecteurs affinés sur des données en anglais ne parviennent pas à généraliser à d'autres langues (par exemple à l'allemand dans le cas de Mitchell et al., 2023 montrant une baisse de 0,946 AUC ROC à 0,537), ce qui est également confirmé par nos résultats (voir tableau 1).

Dans cet article, nous visons à remédier aux lacunes des travaux antérieurs et à nous concentrer sur l'aspect multilingue de la tâche de détection de MGT (une classification binaire d'un texte pour déterminer s'il est rédigé par un humain ou généré par une machine). Nos principales contributions sont :

(1) Nous évaluons la généralisation interlinguistique de détecteurs finement ajustés entraînés dans des contextes monolingues et multilingues. Plus précisément, nous évaluons comment les méthodes de détection ajustées finement à une langue spécifique (monolingue) ou à un ensemble de langues d'entraînement (multilingue) se généralisent à des langues non vues. Nous observons une forte influence de la famille de langues et du système d'écriture sur la généralisation et des avantages clairs de l'ajustement fin multilingue.

(2) Nous fournissons un premier banc d'essai multilingue complet couvrant une gamme de méthodes de détection état de l'art (SOTA), en comparant les performances des détecteurs à réglage fin et leur capacité à généraliser aux LLM non vus aux performances des détecteurs statistiques zero-shot, tels que DetectGPT (Mitchell et al., 2023), ou des méthodes de boîte noire, telles que GPTZero.

(3) Enfin, nous introduisons un nouvel ensemble de données de benchmarking MULTITuDE composé de 74 081 textes (7 992 écrits par des humains et 66 089 générés par des machines) en 11 langues (anglais, espagnol, russe, portugais, catalan, allemand, néerlandais, ukrainien, tchèque, arabe et chinois). Les langues sélectionnées couvrent 4 écritures différentes et 5 familles linguistiques (voir Figure 1 pour leur répartition géographique). Les textes générés par machine inclus ont été générés par 8 LLM multilingues SOTA, à savoir GPT-3, ChatGPT, GPT-4, LLaMA-65B, Alpaca-LoRa-30B, Vicuna-13B, OPT-66B et OPT-IML-Max-1.3B couvrant diverses tailles de modèles, architectures et moyens de pré-entraînement.

## 2 Travaux connexes

Grands modèles de langage (LLM). Ce sont des modèles de langage avec un nombre sans précédent de paramètres entraînés sur des quantités massives de données, notamment des modèles tels que ChatGPT propulsé par GPT-3.5 ou GPT-4 (OpenAI, 2023), OPT (Zhang et al., 2022), LLaMA (Touvron et al., 2023a), PaLM (Narang et Chowdhery, 2022), LaMDA (Collins et Ghahramani, 2021), BLOOM (Scao et al., 2022), Vicuna (Chiang et al., 2023), Alpaca (Taori et al., 2023), etc. L'échelle des LLMs a conduit à des capacités émergentes, observées uniquement avec ces modèles, et à la résolution de plusieurs tâches non triviales de NLG et de NLI (inférence en langage naturel). Parmi les plus impressionnantes figure la capacité à générer des textes authentiques et ressemblant à des textes humains, presque indistinguables des textes écrits par des humains. De même, la capacité à générer des textes cohérents dans des langues autres que l'anglais (Scao et al., 2022) est tout aussi impressionnante, car les LLMs sont principalement entraînés avec plus de 50 langues. En raison de ces capacités, les LLM peuvent être utilisés de manière malveillante, par exemple pour générer de la désinformation (Shevlane et al., 2023). Pour lutter contre l'utilisation abusive des LLMs, des détecteurs de texte généré et des bancs d'essai sont nécessaires.

Jeux de données. Depuis que les modèles de langage génératif basés sur des transformateurs sont devenus omniprésents en 2018, les chercheurs ont publié des ensembles de données pour résoudre le nouveau problème de la détection de texte généré par machine. Les ensembles de données les plus populaires sont les textes générés par GPT-2 (Radford et al., 2019) et GROVER (Zellers et al., 2019). Cependant, au fur et à mesure que de plus en plus de modèles de langage (LM) étaient déployés, le besoin de plus de jeux de données provenant de différents LM s'est fait sentir. Par conséquent, Uchendu et al. (2020) ont publié le premier ensemble de données multi-générateurs (8 LM) dans le domaine des nouvelles et Uchendu et al. (2021) ont publié le premier ensemble de données de référence (19 LM) et un environnement pour la détection de texte généré par machine. Ensuite, les chercheurs ont publié des ensembles de données pour différents domaines: documents académiques (Liyanage et al., 2022; Rosati, 2022), actualités, publications Reddit et recettes (Cutler et al., 2021), critiques Amazon (Adelani et al., 2020), articles multimodaux (images et textes) (Tan et al., 2020), tweets (Fagni et al., 2021), articles sur la COVID-19 (Pagnoni et al., 2022), deepfake text in-the-wild (Pu et al., 2022a), gamification de la détection de MGT (Dugan et al., 2022), essais (Liu et al., 2023), génération d'invites (Anand et al., 2023; Peng et al., 2023) et données multi-générateurs (27 LLM) multi-domaines (actualités, histoire

p03-01.png

Figure 2: Cadre de génération MULTITuDE.

Cependant, la grande majorité de ces ensembles de données sont en anglais. Quelques chercheurs ont publié des ensembles de données non anglais en russe (Shamardina et coll., 2022), en chinois (Pu et coll., 2022b), en langues ibériques (Sarvazyan et coll., 2023) et en M4, qui contient le russe, le chinois, l’ourdou, l’indonésien et l’arabe (Wang et coll., 2023). Compte tenu de l'augmentation du nombre de LLMs multilingues, nous générons le plus grand jeu de données multilingue pour la détection de texte généré par machine contenant 11 langues.

Méthodes de détection. Des travaux antérieurs ont montré que les humains ne sont déjà pas capables de distinguer de manière fiable les textes générés par machine de ceux écrits par des humains, avec une exactitude seulement légèrement supérieure à un devinage aléatoire (Uchendu et al., 2021) et même les trouvant plus dignes de confiance (Zellers et al., 2019). Ainsi, les chercheurs ont proposé une variété de méthodes de détection automatique de MGT. Celles-ci incluent les approches basées sur la stylométrie, l'apprentissage profond, les statistiques, et les approches hybrides (c'est-à-dire l'ensemble d'au moins 2 approches) (Uchendu et al., 2023a).

Pour les détecteurs basés sur la stylométrie, les chercheurs ont utilisé des caractéristiques linguistiques pour capturer les styles d'écriture uniques des auteurs machines et humains (Uchendu et al., 2020; Fröhling et Zubiaga, 2021; Kumarage et al., 2023). En raison du coût computationnel de l’extraction des caractéristiques linguistiques, les chercheurs ont proposé un détecteur basé sur l’apprentissage profond qui implique des variantes affinées et autres de BERT (Zellers et al., 2019; Uchendu et al., 2021; Bakhtin et al., 2019; Liyanage et al., 2022; Rosati, 2022). Cependant, les modèles d'apprentissage profond présentent quelques limitations : (1) ils sont sensibles aux perturbations adverses (Gagiano et al., 2021; Crothers et al., 2022b; Wolff et Wolff, 2020) et (2) nécessitent beaucoup de données étiquetées pour bien fonctionner. Ainsi, les chercheurs ont proposé des techniques basées sur les statistiques qui sont robustes aux perturbations adversaires et qui ne sont pas supervisées, nécessitant un minimum de données (Gehrmann et al., 2019; Mitchell et al., 2023; Gallé et al., 2021; Su et al., 2023). Cependant, bien que ces détecteurs basés sur les statistiques soient plus robustes aux perturbations que les techniques basées sur l'apprentissage profond, ils sont toujours moins performants que les modèles basés sur l'apprentissage profond en termes de performance non perturbée. Par conséquent, les chercheurs combinent des techniques basées sur les statistiques et l’apprentissage profond pour gagner en robustesse et en performance (Kushnareva et al., 2021; Liu et al., 2022; Uchendu et al., 2023b; Zhong et al., 2020).

## 3 Ensemble de données de référence

Comme il n'existe pas d'ensemble de données multilingues approprié pour les paires homme-machine contenant des textes non-anglais authentiques et des textes générés par des modèles de génération de texte SOTA, nous avons mis au point un nouvel ensemble de données, appelé MULTITuDE (benchmark dataset for MULTIlingual machine Text DEtection). Son segment humain comprend des textes en 11 langues (articles de presse authentiques) issus du jeu de données MassiveSumm (Varab et Schluter, 2021) (voir Figure 2).

p04-01.png

Tableau 2 : Nombre d'échantillons par langue et par générateur pour les jeux de données d'entraînement et de test de MULTITuDE.

Les titres des articles sélectionnés ont été utilisés dans les invites de 8 modèles de langage pour générer les textes machine correspondants. Les titres ont été divisés en portions d'entraînement et de test du jeu de données, garantissant que les textes machine et humains générés pour le même titre soient dans la même division. La division d'entraînement est utilisée pour le réglage fin des détecteurs de manière monolingue (une seule langue d'entraînement) ainsi que multilingue (plusieurs langues d'entraînement) ; la division de test du jeu de données est utilisée pour l'évaluation des performances des détecteurs. Les détails concernant la génération automatique de texte et le pré-traitement des textes, humains et générés, peuvent être trouvés en Annexe B.

Sélection de langues. Nous avons délibérément sélectionné des langues majeures issues de trois familles linguistiques différentes comme nos langues d'entraînement - l'anglais (germanique), l'espagnol (romance), et le russe (slave). Pour vérifier si la similarité linguistique influence la transférabilité de la détection, nous avons sélectionné deux langues de test généalogiquement apparentées pour chacune d'elles – le néerlandais et l'allemand pour l'anglais, le tchèque et l'ukrainien pour le russe, le portugais et le catalan pour l'espagnol. Par ailleurs, nous avons également généré des données de test pour l'arabe (sémite) et le mandarin chinois (sino-tibétain), des langues linguistiquement complètement non apparentées.

La plupart des langues utilisent l'alphabet latin. Le russe est la seule langue d'entraînement qui utilise un système d'écriture différent - cyrillique. Nous avons délibérément choisi le tchèque (latin) et l'ukrainien (cyrillique) comme voisins slaves pour voir comment l'écriture affecte les résultats. L'arabe et le chinois utilisent leurs propres écritures. Dans l'ensemble, notre sélection de langues est encore biaisée vers les langues indo-européennes et l'écriture latine.

Les langues sélectionnées ne sont que des représentants pour voir l'effet et répondre à nos questions de recherche, tout en évitant le gaspillage de ressources (y compris plus de langues que nécessaire). En utilisant le code source publié, l'étude peut facilement être étendue à d'autres langues.

Textes générés. Les statistiques sommaires de l'ensemble de données MULTITuDE sont présentées au tableau 2. L'ensemble de données comprend environ 1000 textes humains pour chaque langue d'apprentissage ainsi que les MGT correspondants de chaque modèle de génération. Pour chaque langue de test, 300 textes humains avec la même quantité de MGT par modèle sont inclus.

L'analyse linguistique (voir Annexe B.4) a confirmé que tous les modèles de génération de texte utilisés ont été capables de générer des textes dans la langue demandée dans plus de 95% des cas (sur la base de la détection de langue FastText) à l'exception de LLaMA 65B (atteignant toujours plus de 85%), échouant principalement dans les textes arabes et chinois sur lesquels il n'a pas été pré-entraîné. Le nombre de phrases et de mots uniques par texte est comparable à celui des textes humains et les résultats des expériences ultérieures montrent qu'aucun des LLM n'a généré de textes particulièrement faciles à détecter. Néanmoins, certains artefacts dans les textes de machine peuvent encore être présents, puisque une analyse aussi détaillée des textes générés n'a pas été effectuée.

## 4 Méthodes de détection

Aux fins de ce banc d'essai, les méthodes de détection MGT sont divisées en trois catégories. La première catégorie comprend les détecteurs boîte noire – méthodes zero-shot disponibles soit via une interface web, soit via une API, fournissant peu ou pas d'informations sur le modèle ou la méthode sous-jacente utilisée pour la détection, généralement proposées sous forme de services commerciaux payants. La deuxième catégorie comprend les détecteurs statistiques – méthodes zero-shot, reposant sur les différences de distribution entre les textes générés et les textes écrits par des humains. La troisième catégorie comprend les détecteurs affinés – méthodes basées sur des modèles de langage, qui nécessitent un réglage fin des modèles pour la tâche de détection MGT. Voir l'annexe C pour une liste complète et plus de détails sur les méthodes de détection utilisées dans le benchmark.

Détecteurs de boîtes noires. Nous examinons les détecteurs de boîtes noires commerciaux populaires, en particulier ZeroGPT et GPTZero. Malgré leur utilisation répandue et leur support des langues non anglaises, l'étendue de leur compétence interlingue et multilingue en zero-shot pour détecter le MGT reste inconnue. Les méthodologies d'entraînement, les paramètres de poids et les données spécifiques utilisées pour ces détecteurs restent non divulgués. Nous avons interagi avec ces détecteurs via une API basée sur un abonnement, ce qui nous a permis d'évaluer leurs performances sur notre jeu de données multilingue.

Détecteurs statistiques. Nous évaluons notre jeu de données sur tous les détecteurs statistiques de référence et de l'état de l'art actuels dont il avait été précédemment démontré qu'ils fonctionnaient très bien sur les jeux de données anglais (He et al., 2023; Mitchell et al., 2023), tous les modèles (à l'exception de Entropy) atteignant une performance supérieure à 75% – Log-likelihood, Rank, Log-Rank, Entropy, GLTR Test-2, et DetectGPT. Le principal avantage de ces techniques est qu'elles ne nécessitent aucun entraînement. Au lieu de cela, ils utilisent la probabilité de chaque mot dans un morceau de texte pour distinguer MGT des textes écrits par des humains. Typiquement, ces modèles basés sur des statistiques utilisent GPT-2 Medium pour obtenir la probabilité des mots, cependant, comme nous évaluons avec un ensemble de données multilingue, nous utilisons mGPT, un modèle multilingue basé sur GPT. De plus, pour DetectGPT, un modèle supplémentaire est utilisé pour générer des perturbations au texte original, nous gardons donc le modèle par défaut pour la perturbation - T5 (Raffel et al., 2020).

Détecteurs finement réglés. Nous avons sélectionné 7 modèles de langage HuggingFace les plus populaires représentant SOTA tout en prenant en compte le multilinguisme. Dans les expériences, ces modèles de détecteurs ont été ajustés finement sur la tâche de détection MGT, en prenant diverses combinaisons de langues source et de sorties de modèles de génération automatique de texte contenues dans le jeu de données MULTITuDE. Pour chacune des trois langues d'entraînement séparément (anglais, espagnol, russe), pour toutes les langues d'entraînement combinées, et pour la langue anglaise avec 3 fois plus d'échantillons d'entraînement, nous avons ajusté finement ces modèles de détecteurs pour chaque générateur séparément et pour toutes les données des générateurs combinées. Il en est résulté 45 versions affinées de chaque modèle de détecteur, soit 315 méthodes de détection affinées au total. Les détails concernant le processus d'ajustement se trouvent à l'annexe D.

## 5 Expériences et résultats

Nous évaluons divers aspects des capacités multilingues des méthodes de détection SOTA MGT existantes. Principalement, nous nous concentrons sur les capacités de détection en anglais et en langues non anglaises. Cependant, nous analysons également les relations interlingues et les capacités de généralisation des détecteurs ajustés finement sur une langue spécifique et des données spécifiques de générateur MGT.

Premièrement, dans le Tableau 3, nous fournissons une comparaison des performances des détecteurs évaluées sur l'ensemble des données de test du banc d'essai multilingue MULTITuDE créé (c'est-à-dire les données équilibrées entre 11 langues).

Il existe 315 méthodes de détection réglées finement, ce qui est irréalisable à montrer dans un seul tableau. Par souci de clarté, le tableau contient toutes les méthodes boîte noire et statistiques évaluées, mais n'inclut que la version la plus performante de chaque modèle de base des méthodes affinées (c'est-à-dire qu'une seule version affinée de XLM-RoBERTa est fournie avec des informations sur la langue et les données LLM du générateur utilisées pour l'entraînement). L'évaluation des performances de toutes les versions peut être trouvée dans le dépôt GitHub associé. Les résultats sont ordonnés en fonction de la moyenne macro F1 obtenue (puisque les données de test sont fortement déséquilibrées en termes de classes machine vs humain). Cette métrique est utilisée dans toutes les expériences si ce n'est pas indiqué autrement. Dans le tableau, nous montrons également d'autres métriques de performance standard, telles que la moyenne pondérée du score F1, la précision, le rappel, l'exactitude, et le FPR (taux de faux positifs) avec le FNR (taux de faux négatifs). Ces métriques sont calculées sur la base d'un seuil de classification par défaut de 0,5. Un tel seuil peut être calibré en fonction de divers aspects (comme la minimisation du FPR ou la maximisation du rappel). Par conséquent, nous montrons également l'AUC ROC (aire sous la courbe de la caractéristique de fonctionnement du récepteur), qui est une métrique indépendante du seuil calculée sur la base des probabilités de prédiction plutôt que des prédictions elles-mêmes. Malheureusement, en raison des probabilités de prédiction manquantes, elle n'est disponible que pour les méthodes réglées finement dans nos résultats. Il convient de noter que même en utilisant des seuils optimaux maximisant le taux de vrais positifs et minimisant le taux de faux positifs, les principales conclusions rapportées dans cet article tiennent. Nous utilisons également le seuil par défaut mentionné lorsque nous rapportons les résultats dans le reste de cet article.

D'après les résultats, nous pouvons clairement constater que les méthodes ajustées finement surpassent les autres, lorsqu'elles utilisent des données d'entraînement de tous les LLM et toutes les langues d'entraînement (avec deux exceptions où l'ajustement fin sur une seule langue a donné de meilleurs résultats). Nous pouvons également remarquer que les méthodes zéro-shot ne peuvent pas faire clairement la distinction entre les textes humains et les textes machine générés par les LLM les plus récents. Cependant, cela est évalué sur les données de toutes les langues de test combinées; les résultats peuvent différer d'une langue à l'autre. Dans les sous-sections suivantes, nous rapportons donc les résultats par langue de test individuelle.

p06-01.png

Tableau 3 : Performances générales des méthodes de détection sur l'ensemble de test complet (toutes les langues) du banc d'essai MULTITuDE. Le symbole * désigne les détecteurs capables de traiter du texte multilingue. Les lettres « B », « S » et « F » désignent la catégorie du détecteur comme boîte noire, statistique et ajusté finement respectivement. En raison des limitations d'espace, nous ne rapportons que la version la plus performante de chaque modèle de base dans le cas des détecteurs ajustés finement.

## 5.1 Réglage Zero-Shot

Nous visons à répondre à la question de recherche suivante : Comment les détecteurs zero-shot (statistiques et boîtes noires) sont-ils capables de détecter le MGT dans plusieurs langues ? L'objectif est de voir à quel point ces détecteurs peuvent détecter le texte généré par machine par les LLMs les plus récents et si ces détecteurs sont capables de détecter le MGT dans des langues non anglaises.

Pour répondre à cette question, nous exécutons ces détecteurs sur l'ensemble de test du jeu de données MULTITuDE et analysons leurs performances par langue.

(1) Les détecteurs statistiques ne peuvent pas faire face aux données multilingues. D'après le tableau 3, nous observons que ces modèles obtiennent un score F1 d'environ 47 %. Cela suggère que ces modèles basés sur des statistiques sont incapables de bien fonctionner avec cette contrainte multilingue. De plus, nous observons que Rank, Entropy et DetectGPT obtiennent la même performance. Cela s'explique par le fait que les 3 modèles ne prédisent qu'une seule classe, la classe machine. L'implémentation MGTBench de ces méthodes, utilisées dans nos expériences, utilise un classificateur de régression logistique pour les prédictions binaires avec des paramètres par défaut. Pour la méthode basée sur l'entropie, nous avons également utilisé un classifieur de type forêt d'arbres décisionnels avec des hyperparamètres optimisés à l'aide de Randomized Grid Search avec une validation croisée à 5 plis et 1k d'itérations (les détails concernant les hyperparamètres optimisés peuvent être trouvés à l'annexe D.), obtenant une performance légèrement supérieure. Notamment, nous pouvons voir qu'un tel modèle prédit également une classe humaine, bien que de manière négligeable, ce qui signifie que la méthode fonctionne réellement. Enfin, la faible performance de ces modèles statistiques précédemment très performants suggère la nature non triviale de l'évaluation sur un ensemble de données multilingue.

(2) La transférabilité aux langues non anglaises ne peut pas être correctement évaluée. Cela est dû à la faible performance globale (par exemple, prédire une seule classe) des détecteurs statistiques et des détecteurs de boîtes noires (même en anglais, comme mentionné précédemment). Les résultats par langue montrent que les détecteurs à boîte noire ont surpassé les détecteurs statistiques sur les données anglaises, mais leur performance sur les autres langues est la même, voire pire (voir le tableau 10 de l'annexe E).

## 5.2 Généralisation monolingue

Dans cette expérience, nous cherchons à répondre à la question de recherche suivante : Les détecteurs réglés finement dans des contextes monolingues se généralisent-ils à d'autres langues ? Autrement dit, par exemple, un détecteur réglé finement sur des données en anglais uniquement fonctionnera-t-il bien en espagnol ? Existe-t-il une relation entre la proximité des langues et la capacité des détecteurs à se généraliser ?

Pour répondre à cette question, nous utilisons diverses versions de détecteurs, ajustés finement sur des données de langue individuelle. Pour mieux montrer les dépendances linguistiques, nous effectuons cette expérience séparément pour les données de chaque générateur. Par exemple, le modèle XLM-RoBERTa est ajusté finement sur des données de machine GPT-4 (plus des données humaines) de la partie d'entraînement pour l'anglais, et évalué sur des données de machine GPT-4 (plus des données humaines) de la partie de test pour toutes les langues séparément (anglais, espagnol, etc.).

p07-01.png

Tableau 4 : Performance pour les langues de test basée sur diverses combinaisons de langues d'entraînement. Il montre la moyenne de tous les détecteurs entraînés avec des modèles de base multilingues ainsi que les limites d'erreur d'intervalle de confiance à 95 %. Le score rapporté est la moyenne macro du score F1.

Le tableau 4 montre les performances agrégées pour tous les générateurs et tous les détecteurs multilingues (c'est-à-dire les détecteurs ayant une base multilingue LM). Nous n'utilisons ici que des détecteurs multilingues car ils ont la meilleure performance, la capacité de généralisation interlingue des modèles en anglais uniquement étant moins bonne (voir Tableau 3). Pour chaque langue de test, nous testons si les différences entre les langues d'entraînement observées dans le Tableau 4 sont statistiquement significatives. Pour ce faire, nous effectuons des tests ANOVA de mesures répétées pour chaque langue test: nous utilisons le score macro F1 pour une langue test donnée comme variable dépendante, les combinaisons de détecteurs et de générateurs de texte comme "sujets" et le langage d'entraînement comme variable indépendante au sein des sujets. Pour les 11 langues de test, les différences observées sont statistiquement significatives (p < 0,05). Nous effectuons en outre des tests post hoc par paires entre les paires de langues d'entraînement pour chaque langue de test pour une analyse plus approfondie. Nous montrons également comment les performances pour les langues individuelles se corrèlent dans le Tableau 5. Pour être complets, nous fournissons également les résultats complets dans l'Appendice E dans les Tableaux 11–13 pour les langues d'entraînement anglais, espagnol et russe respectivement.

Plusieurs observations peuvent être faites sur la base de nos résultats. (1) Les résultats confirment que les détecteurs affinés monolingues sont capables de généraliser à d'autres langues, bien qu'avec une certaine dégradation des performances. Il existe des différences significatives de performance obtenues pour les langues de test individuelles (allant de 0,54 à 0,96).

(2) La similarité linguistique a de l'importance. Les résultats indiquent que la similitude entre les langues joue un rôle dans la façon dont elles généraliseraient entre elles. L'espagnol domine à la fois le catalan et le portugais, de manière similaire, le russe fonctionne vraiment bien pour l'ukrainien. Les corrélations montrent également clairement que la performance des langues similaires se corrèle entre elles. Le tchèque est l'exception à cette tendance, mais cela pourrait être causé par le fait qu'il est à la fois slave (plus similaire au russe), mais il utilise aussi le système d'écriture latin (le rendant plus similaire aux autres langues indo-européennes utilisant le latin).

(3) L'anglais est une langue atypique. Dans l'ensemble, il a une faible (mais statistiquement significative) corrélation avec d'autres langues apparentées et c'est la seule langue qui a une corrélation négative avec toute autre langue. Il est surpassé par l'espagnol dans la plupart des cas, même pour les langues de sa propre famille de langues ; les différences de performance observées entre l'utilisation de l'espagnol ou de l'anglais comme langue d'entraînement sont statistiquement significatives pour l'allemand et le néerlandais. En même temps, les détecteurs entraînés sur d'autres langues d'entraînement (espagnol et russe) ont une performance inhabituellement faible pour l'anglais. Nous émettons l'hypothèse que cela est dû au fait que l'anglais est souvent la langue la plus courante dans les données de pré-entraînement pour les générateurs et les détecteurs, ce qui pourrait entraîner un comportement différent (en ce qui concerne la capacité interlingue) pour cette langue particulière (par exemple, la perplexité pourrait être plus faible).

(4) Les langues avec des écritures non latines sont corrélées. Même si le russe n'a aucun rapport avec l'arabe ou le chinois, il a la meilleure performance en tant que langue d'entraînement (bien que les différences de performance lors de l'utilisation du russe ou de l'espagnol comme langue d'entraînement ne soient pas statistiquement significatives). Les langues d'écriture non latines semblent bien corrélées les unes avec les autres. Cela pourrait indiquer que les modèles se comportent différemment pour le système d'écriture latin (qui est, encore une fois, de loin le plus courant) que pour les autres systèmes d'écriture.

p08-01.png

Tableau 5 : Les corrélations entre la performance du score F1 moyen macro des langues de test calculées sur la base des résultats des détecteurs multilingues (c'est-à-dire ayant un LM de base multilingue). Les résultats qui ne sont pas statistiquement significatifs sont marqués par (n.s.).

## 5.3 Généralisation multilingue

Dans cette expérience, nous cherchons à répondre à la question de recherche suivante : Les détecteurs réglés finement dans des contextes multilingues généralisent-ils mieux aux langues non vues que ceux réglés finement de manière monolingue ? L’objectif est de voir s’il est bénéfique d’entraîner les détecteurs sur des données multilingues plutôt que monolingues en termes de transférabilité vers d’autres langues.

Dans le cadre de cette expérience, nous réglons finement les détecteurs en utilisant les échantillons d'entraînement des trois langues combinées. L'ensemble d'entraînement se compose de 1k MGT et de 1k textes humains pour chaque langue d'entraînement (cet ensemble d'entraînement est indiqué comme all dans les résultats). L'évaluation est également effectuée pour chaque LLM séparément. Afin de voir si la performance n'est pas strictement basée sur un nombre plus élevé d'échantillons d'entraînement, nous effectuons également un réglage fin des détecteurs avec une quantité comparable de données en anglais uniquement, c'est-à-dire également environ 6k échantillons d'entraînement (cet ensemble d'entraînement est noté en3). Les résultats moyens sont fournis dans les deux rangées inférieures du tableau 4, de manière analogue à l'expérience précédente. Pour être complet, les résultats complets de chaque détecteur pour chaque donnée générée par LLM sont fournis en Annexe E dans les Tableaux 14 et 15.

Les détecteurs réglés finement de manière multilingue fonctionnent mieux sur des langues non vues que les détecteurs réglés finement de manière monolingue. Les différences de performance observées entre l'utilisation des trois langues d'entraînement (all) et toutes les autres configurations d'entraînement sont statistiquement significatives dans le cas du tchèque, de l'allemand, du néerlandais et du portugais. Pour toutes les autres langues de test, les détecteurs multilingues affinés sont également plus performants (à la seule exception de la langue ukrainienne où les détecteurs entraînés sur le russe sont légèrement plus performants que ceux entraînés sur toutes les langues), mais les différences par rapport aux meilleurs détecteurs monolingues affinés ne sont pas statistiquement significatives. La raison d'une meilleure performance des détecteurs multilingues affinés peut être une plus grande quantité d'échantillons d'entraînement. En effet, lorsque nous examinons les résultats des détecteurs réglés finement avec l'ensemble d'entraînement en3, ils atteignent une performance légèrement (mais le plus souvent non statistiquement significativement) meilleure dans presque tous les cas par rapport aux détecteurs réglés finement en anglais d'origine (obtenant des résultats presque identiques à ceux des détecteurs réglés finement de manière multilingue sur l'anglais). Cependant, la généralisation à d'autres langues est encore significativement meilleure dans les détecteurs réglés finement de manière multilingue (en3 ayant un minimum de 0.56 pour l'arabe contre all ayant un minimum de 0.77 pour le chinois). Ainsi, en ce qui concerne la transférabilité à d'autres langues, les détecteurs affinés de manière multilingue semblent plus forts (pour les détecteurs avec des modèles de base multilingues ainsi que pour ceux avec des modèles de base monolingues; voir l'annexe E pour ces derniers).

## 5.4 Généralisation inter-générateurs

Nous cherchons également à répondre à la question de recherche suivante : Comment les détecteurs réglés finement et entraînés sur des données provenant d'un seul LLM se comportent-ils dans la détection de la MGT par différents LLMs ? De manière analogue à l'évaluation interlingue de la section 5.2, l'objectif de cette expérience est d'examiner la généralisation croisée entre différents LLMs par chaque détecteur individuel réglé finement sur des données provenant d'un seul LLM.

Le tableau 6 montre la corrélation des performances de chaque LLM individuel. Les résultats complets (c.-à-d. tous les scores macro F1, la moyenne et l'écart-type séparés par chaque langue) sont présentés à l'annexe E des tableaux 16 à 20.

La similitude LLM est importante. Nous distinguons deux groupes distincts, à savoir, le Groupe 1 : text-davinci-003, gpt-3.5-turbo, gpt-4, alpaca-lora-30b, et vicuna-13b, et le Groupe 2 : llama-65b, opt-66b, et opt-iml-max-1.3b. Ces groupes ont des corrélations positives et négatives les uns avec les autres. Le Groupe 1 est principalement constitué de modèles développés par OpenAI tels que text-davinci-003, gpt-3.5-turbo, et gpt-4. Alpaca est un modèle dérivé, ajusté finement à partir d'un modèle LLaMA 7B sur 52K démonstrations de suivi de consignes générées par text-davinci-003 (Taori et al., 2023), tandis que Vicuna est également ajusté finement avec 70K conversations partagées par les utilisateurs de ChatGPT et atteint 92 % de la qualité de ChatGPT (c'est-à-dire gpt-3.5-turbo) (Chiang et al., 2023). Par conséquent, nous les considérons comme des modèles basés sur OpenAI. D'autre part, le groupe 2 englobe les modèles développés et publiés par Meta AI, donc reconnus comme des modèles basés sur Meta. Les architectures LLM au sein de chaque groupe sont similaires, ce qui peut entraîner des performances ajustées similaires sur l'ensemble de données et ce phénomène observé.

p09-01.png

Tableau 6 : Les corrélations entre la performance du score F1 macro moyen entre générateurs. Tous les résultats présentés sont statistiquement significatifs.

## 6 Discussion

Les détecteurs multilingues ajustés finement offrent les meilleures performances. Le réglage fin des LM multilingues est la meilleure approche basée sur nos résultats, surpassant à la fois les LM anglais et les méthodes statistiques. Ils ont une meilleure capacité à généraliser à d'autres langues non vues, une capacité inégalée par les autres méthodes. Pourtant, leur performance sur le jeu de données MULTITuDE est loin d’être parfaite et le meilleur modèle (MDeBERTa-v3-base) a obtenu un score Macro F1 de 0,85. En tant que tels, ils ne peuvent pas être utilisés pour détecter de manière fiable les MGT.

La similarité linguistique a de l'importance. Nos résultats montrent que la similitude linguistique entre les langues influence la façon dont elles généralisent les unes aux autres et à quel point les performances pour les langues sont corrélées. La typologie des langues, mais aussi le système d'écriture qu'elles utilisent sont importants. Les détecteurs multilingues MGT doivent être entraînés et testés avec un ensemble diversifié de langues pour assurer l'inclusivité de leurs performances. Pourtant, le développement pratique est souvent entravé par le fait que différents LM (utilisés à la fois comme générateurs et détecteurs) supportent différents ensembles de langues dans différentes mesures, rendant difficile la création de solutions universelles.

L'anglais est un choix par défaut inapproprié. Comme mentionné précédemment, la performance sur la langue anglaise est aberrante et les modèles ne généralisent pas aussi bien aux autres langues à partir de cette langue. L'anglais est souvent utilisé comme langue par défaut de facto pour de nombreux cas d'utilisation en TAL, y compris son utilisation comme langue source pour l'apprentissage multilingue. Cela devrait être reconsidéré pour la détection multilingue de MGT.

## 7 Conclusion

Dans cet article, nous fournissons le premier banc d'essai complet de méthodes boîte noire, statistiques et affinées de détection de texte généré par machine dans des contextes multilingues à l'aide de notre nouveau jeu de données MULTITuDE, couvrant 11 langues et 8 LLM SOTA. Nos résultats montrent que la plupart des méthodes de boîtes noires actuellement disponibles ne fonctionnent pas dans des contextes multilingues et que les approches statistiques sont à la traîne par rapport aux approches affinées. Nous montrons également que l'ajustement fin des modèles de manière multilingue (c.-à-d., données d'entraînement dans plusieurs langues) se traduit par une meilleure performance des détecteurs pour les langues non vues par rapport à l'ajustement fin monolingue. La généralisation est fortement affectée par le système d'écriture de la langue ainsi que par les branches de la famille de langues des langues d'entraînement et de test. De plus, l'anglais semble être un choix particulièrement inapproprié de langue d'entraînement si l'on vise la généralisation de la détection de texte généré par machine aux langues non anglaises. Cela souligne davantage l'importance de créer des benchmarks multilingues pour la détection de texte généré par machine tels que MULTITuDE. À l'avenir, nous prévoyons de l'étendre avec un ensemble plus diversifié de langues (en termes de systèmes d'écriture et de familles de langues) et avec des textes d'autres domaines, notamment des réseaux sociaux.

## Limites

Sélection de langues. Notre travail est limité par la sélection finale de 3 langues d'entraînement et 11 langues de test. Cela nous a déjà permis de découvrir qu'il existe des propriétés linguistiques intéressantes dans les méthodes de détection, mais sur la base de notre travail, nous ne pouvons toujours pas dire comment elles se comporteraient avec toutes les autres langues. Les langues non-européennes en particulier sont encore un angle mort dans notre évaluation.

Quantité limitée de données d'entraînement. Une autre limitation, étroitement liée à la précédente, est le fait que la quantité de données que nous utilisons pour le benchmarking est limitée. Outre l'utilisation de différentes langues, les données pourraient également être élargies par différents domaines, styles d'écriture, etc. La quantité de données d'entraînement que nous utilisons est également limitée (plusieurs milliers d'échantillons), et le simple fait d'étendre les données existantes pourrait également apporter des améliorations supplémentaires.

Sélection limitée de modèles de langage génératif. Au final, nous avons sélectionné et expérimenté 8 modèles de langage génératif, capables de générer du contenu multilingue. Il est difficile de déterminer dans quelle mesure les résultats sont généralisables à tous les autres modèles de langage qui sont en cours de développement ou le seront à l'avenir avec différentes données d'entraînement et différents régimes d'entraînement.

## Déclaration éthique

Dans le cadre de cet article, nous introduisons le jeu de données MULTITuDE composé de textes écrits par des humains et générés par des machines. Les textes écrits par des humains sont des articles de presse collectés dans le jeu de données MassiveSumm (Varab et Schluter, 2021). Le jeu de données MassiveSumm ne spécifie pas de licence sous laquelle ils publient les données, car sa version publique ne contient qu'une liste d'URLs et un package logiciel pour leur téléchargement et leur traitement. Ainsi, nous pouvons supposer que les articles de presse sont protégés par le droit d'auteur, ce qui, cependant, permet leur utilisation pour des recherches non commerciales telles que notre travail. Bien que la plupart des LLM que nous avons utilisés étaient hébergés dans nos locaux, nous avons également utilisé l'API OpenAI. Dans le cadre des invites, nous envoyions les titres des articles de presse à l'API ; ceux-ci, cependant, ne sont pas utilisés par OpenAI pour entraîner ou améliorer leurs modèles (ce qui constituerait une utilisation commerciale) et ils sont conservés pendant une durée maximale de 30 jours, après quoi ils sont supprimés.

Concernant les LLMs utilisés, nous nous sommes assurés de respecter leurs conditions d'utilisation également. Les modèles LLaMA (et leurs variantes Alpaca et Vicuna) sont sous licence pour un usage non commercial uniquement. En outre, les résultats des services OpenAI ne peuvent pas être utilisés pour "développer des modèles qui font concurrence à OpenAI". En respectant ces limitations, nous publions le jeu de données MULTITuDE contenant à la fois les textes écrits par des humains avec attribution (source originale) et les textes générés par machine uniquement à des fins de recherche non commerciale.

Usage prévu. L'ensemble de données recueillies est principalement destiné à être utilisé pour la recherche sur la détection de textes multilingues générés par machine. Nous l'avons utilisé pour la classification binaire, mais il pourrait également être utilisé pour la classification multi-classes (c'est-à-dire l'attribution d'auteur telle que définie dans Uchendu et al., 2021, 2023a). Nous publions également le code pour l'analyse et la reproduction de nos résultats incluant l'entraînement (fine-tuning) des méthodes de détection. Ceux-ci sont également destinés à des fins de recherche uniquement. Ils ne sont pas destinés (dans leur forme actuelle) à être utilisés dans un déploiement réel où ils classeraient automatiquement les textes comme écrits par l'homme ou générés par la machine.

Modes de défaillance. Comme déjà noté dans les limitations, les détecteurs ajustés finement, bien qu'ils montrent des performances prometteuses dans nos expériences, pourraient échouer lorsqu'ils sont utilisés sur des langues non vues, des textes de différents domaines ou styles d'écriture. De plus, ils peuvent échouer à généraliser à d'autres LLM inconnus, stratégies de décodage ou efforts d'obfuscation. Les préjudices potentiels ne proviennent pas seulement des faux négatifs (c'est-à-dire l'échec à détecter les textes générés par machine), mais aussi (et potentiellement même davantage) des faux positifs (c'est-à-dire le fait de signaler à tort un texte comme étant généré par machine alors qu'il était en fait écrit par un humain). Il convient également de noter qu’il existe de nombreuses utilisations non malveillantes des textes générés par machine (par exemple, la correction d’épreuves, la traduction, etc.), qui doivent être prises en compte avant toute utilisation des méthodes de détection entraînées sur notre ensemble de données collectées à des fins autres que la recherche.

Des biais. Bien que nous ayons sélectionné des langues de différentes familles linguistiques et avec différentes écritures (voir la section 3), l’ensemble de données est toujours biaisé vers les langues indo-européennes et l’écriture latine. En raison de la nature des données d'entraînement, qui consistent en des articles de presse rédigés dans une forme standardisée de chaque langue incluse, les détecteurs réglés finement sur le jeu de données pourraient être biaisés en ce qui concerne l'utilisation de dialectes, d'argot ou d'alternance codique, ce qui pourrait potentiellement nuire aux individus de certains groupes ethniques ou origines sociales.

Potentiel de mauvaise utilisation. Nous croyons qu'il n'y a qu'une possibilité limitée d'utilisation abusive de notre ensemble de données. Premièrement, l’ensemble de données est publié à des fins de recherche uniquement. Deuxièmement, les textes générés par la machine, bien que non authentiques et très probablement faux, ne devraient couvrir aucun sujet sensible. De plus, les invites utilisées pour les LLM consistaient à générer des articles de presse à partir d'un titre ; nous n'avons pas invité les LLM à générer intentionnellement de la désinformation. Ainsi, leur préjudice potentiel et leur impact en cas d'utilisation abusive sont limités.

Collecte de données auprès des utilisateurs. La collecte et le traitement du jeu de données n'incluaient aucun travailleur de plateforme participative ni aucun autre annotateur. Nous ne collectons ni ne stockons intentionnellement aucune donnée personnelle dans le cadre de cette recherche. Certaines données personnelles (par exemple, des noms) pourraient être générées par les LLMs, mais on peut supposer qu'il s'agit principalement de personnalités publiques qui auraient pu apparaître dans les données d'entraînement des LLMs.

Dommages potentiels pour les populations vulnérables. À notre connaissance, l'ensemble de données ne couvre aucun sujet sensible au-delà de ce qui est normalement couvert dans les nouvelles. Comme déjà noté dans Biases, l'ensemble de données n'inclut pas de textes dans différents styles d'écriture, dialectes ou argot qui peuvent être utilisés par les populations marginalisées et les détecteurs affinés sur l'ensemble de données pourraient donc échouer dans de tels cas.

## Remerciements

Ce travail a été partiellement soutenu par le projet VIGILANT - Vital IntelliGence to Investigate ILlegAl DisiNformaTion, un projet financé par l'Union européenne dans le cadre de Horizon Europe, GA n° 101073921, par vera.ai - VERification Assisted by Artificial Intelligence, un projet financé par l'Union européenne dans le cadre de Horizon Europe, GA n° 101070093, et par les subventions NSF n° 1820609, n° 1934782, n° 2114824 et n° 2131144.

## Notes

1 L'ensemble de données est disponible sur Zenodo sur demande uniquement à des fins de recherche: https://zenodo.org/records/10013755. Le code source est disponible sur: https://github.com/kinit-sk/mgt-detection-benchmark.

2 https://github.com/openai/gpt-2-output-dataset

3 https://github.com/rowanz/grover/tree/master/generation_examples

4 https://www.zerogpt.com

5 https://gptzero.me/

6 https://github.com/xinleihe/MGTBench

7 https://openai.com/policies/api-data-usage-policies

8 https://github.com/facebookresearch/llama/blob/main/MODEL_CARD.md

9 https://openai.com/policies/terms-of-use

10 https://colab.research.google.com/

11 https://github.com/danielvarab/massive-summ

12 https://github.com/facebookresearch/fastText/

13 https://github.com/aboSamoor/polyglot

14 https://huggingface.co/roberta-large-openai-detector

15 https://huggingface.co/gpt2-medium

16 https://huggingface.co/xlm-roberta-large

17 https://huggingface.co/bert-base-multilingual-cased

18 https://huggingface.co/microsoft/mdeberta-v3-base

19 https://huggingface.co/google/electra-large-discriminator

20 https://huggingface.co/ai-forever/mGPT

21 https://huggingface.co/docs/transformers/main_classes/trainer

22 https://github.com/huggingface/transformers

## Références

David Ifeoluwa Adelani, Haotian Mai, Fuming Fang, Huy H Nguyen, Junichi Yamagishi, and Isao Echizen. 2020. Generating sentiment-preserving fake online reviews using neural language models and their human-and machine-based detection. In Advanced Information Networking and Applications: Proceedings of the 34th International Conference on Advanced Information Networking and Applications (AINA-2020), pages 1341–1354. Springer.

Yuvanesh Anand, Zach Nussbaum, Brandon Duderstadt, Benjamin Schmidt, and Andriy Mulyar. 2023. Gpt4all: Training an assistant-style chatbot with large scale data distillation from gpt-3.5-turbo. GitHub.

Anton Bakhtin, Sam Gross, Myle Ott, Yuntian Deng, Marc'Aurelio Ranzato, and Arthur Szlam. 2019. Real or fake? learning to discriminate machine from human generated text. arXiv preprint arXiv:1906.03351.

Sid Black, Stella Biderman, Eric Hallahan, Quentin Anthony, Leo Gao, Laurence Golding, Horace He, Connor Leahy, Kyle McDonell, Jason Phang, et al. 2022. Gpt-neox-20b: An open-source autoregressive language model. Challenges & Perspectives in Creating Large Language Models, page 95.

Ben Buchanan, Andrew Lohn, Micah Musser, and Katerina Sedova. 2021. Truth, Lies, and Automation: How Language Models Could Change Disinformation. Technical report, Center for Security and Emerging Technology.

Yiran Chen, Zhenqiao Song, Xianze Wu, Danqing Wang, Jingjing Xu, Jiaze Chen, Hao Zhou, and Lei Li. 2022. MTG: A benchmark suite for multilingual text generation. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 2508–2527, Seattle, United States. Association for Computational Linguistics.

Wei-Lin Chiang, Zhuohan Li, Zi Lin, Ying Sheng, Zhanghao Wu, Hao Zhang, Lianmin Zheng, Siyuan Zhuang, Yonghao Zhuang, Joseph E. Gonzalez, Ion Stoica, and Eric P. Xing. 2023. Vicuna: An open-source chatbot impressing gpt-4 with 90%* chatgpt quality.

Kevin Clark, Minh-Thang Luong, Quoc V. Le, and Christopher D. Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators.

Eli Collins and Zoubin Ghahramani. 2021. Lamda: our breakthrough conversation technology. Google AI Blog.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Evan Crothers, Nathalie Japkowicz, and Herna Viktor. 2022a. Machine Generated Text: A Comprehensive Survey of Threat Models and Detection Methods. ArXiv:2210.07321 [cs].

Evan Crothers, Nathalie Japkowicz, Herna Viktor, and Paula Branco. 2022b. Adversarial robustness of neural-statistical features in detection of generative transformers. In 2022 International Joint Conference on Neural Networks (IJCNN), pages 1–8. IEEE.

Joseph Cutler, Liam Dugan, Shreya Havaldar, and Adam Stein. 2021. Automatic detection of hybrid human-machine text boundaries.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Liam Dugan, Daphne Ippolito, Arun Kirubarajan, Sherry Shi, and Chris Callison-Burch. 2022. Real or fake text?: Investigating human ability to detect boundaries between human-written and machine-generated text. arXiv preprint arXiv:2212.12672.

Tiziano Fagni, Fabrizio Falchi, Margherita Gambini, Antonio Martella, and Maurizio Tesconi. 2021. Tweepfake: About detecting deepfake tweets. Plos one, 16(5):e0251415.

Leon Fröhling and Arkaitz Zubiaga. 2021. Featurebased detection of automated language models: tackling gpt-2, gpt-3 and grover. PeerJ Computer Science, 7:e443.

Rinaldo Gagiano, Maria Myung-Hee Kim, Xiuzhen Jenny Zhang, and Jennifer Biggs. 2021. Robustness analysis of grover for machine-generated news detection. In Proceedings of the The 19th Annual Workshop of the Australasian Language Technology Association, pages 119–127.

Matthias Gallé, Jos Rozen, Germán Kruszewski, and Hady Elsahar. 2021. Unsupervised and distributional detection of machine-generated text. arXiv preprint arXiv:2111.02878.

Leo Gao, Stella Biderman, Sid Black, Laurence Golding, Travis Hoppe, Charles Foster, Jason Phang, Horace He, Anish Thite, Noa Nabeshima, et al. 2020. The pile: An 800gb dataset of diverse text for language modeling. arXiv preprint arXiv:2101.00027.

Sebastian Gehrmann, Hendrik Strobelt, and Alexander M Rush. 2019. Gltr: Statistical detection and visualization of generated text. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 111–116.

Josh A. Goldstein, Girish Sastry, Micah Musser, Renee DiResta, Matthew Gentzel, and Katerina Sedova. 2023. Generative Language Models and Automated Influence Operations: Emerging Threats and Potential Mitigations. ArXiv:2301.04246 [cs].

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021a. Debertav3: Improving deberta using electra-style pre-training with gradient-disentangled embedding sharing.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021b. Deberta: Decoding-enhanced bert with disentangled attention. In International Conference on Learning Representations.

Xinlei He, Xinyue Shen, Zeyuan Chen, Michael Backes, and Yang Zhang. 2023. Mgtbench: Benchmarking machine-generated text detection. arXiv preprint arXiv:2303.14822.

Ganesh Jawahar, Muhammad Abdul-Mageed, and Laks Lakshmanan, V.S. 2020. Automatic detection of machine generated text: A critical survey. In Proceedings of the 28th International Conference on Computational Linguistics, pages 2296–2309, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431. Association for Computational Linguistics.

Tharindu Kumarage, Joshua Garland, Amrita Bhattacharjee, Kirill Trapeznikov, Scott Ruston, and Huan Liu. 2023. Stylometric detection of ai-generated text in twitter timelines. arXiv preprint arXiv:2303.03697.

Laida Kushnareva, Daniil Cherniavskii, Vladislav Mikhailov, Ekaterina Artemova, Serguei Barannikov, Alexander Bernstein, Irina Piontkovskaya, Dmitri Piontkovski, and Evgeny Burnaev. 2021. Artificial text detection via examining the topology of attention maps. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 635–649.

Yafu Li, Qintong Li, Leyang Cui, Wei Bi, Longyue Wang, Linyi Yang, Shuming Shi, and Yue Zhang. 2023. Deepfake text detection in the wild. arXiv preprint arXiv:2305.13242.

Xiaoming Liu, Zhaohan Zhang, Yichen Wang, Yu Lan, and Chao Shen. 2022. Coco: Coherence-enhanced machine-generated text detection under data limitation with contrastive learning. arXiv preprint arXiv:2212.10341.

Yikang Liu, Ziyin Zhang, Wanyang Zhang, Shisen Yue, Xiaojing Zhao, Xinyuan Cheng, Yiwen Zhang, and Hai Hu. 2023. Argugpt: evaluating, understanding and identifying argumentative essays generated by gpt models. arXiv preprint arXiv:2304.07666.

Vijini Liyanage, Davide Buscaldi, and Adeline Nazarenko. 2022. A benchmark corpus for the detection of automatically generated text in academic publications. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 4692–4700, Marseille, France. European Language Resources Association.

Eric Mitchell, Yoonho Lee, Alexander Khazatsky, Christopher D. Manning, and Chelsea Finn. 2023. DetectGPT: Zero-Shot Machine-Generated Text Detection using Probability Curvature. ArXiv:2301.11305 [cs].

Sharan Narang and Aakanksha Chowdhery. 2022. Pathways language model (palm): Scaling to 540 billion parameters for breakthrough performance.

OpenAI. 2023. Gpt-4 technical report.

Artidoro Pagnoni, Martin Graciarena, and Yulia Tsvetkov. 2022. Threat scenarios and best practices to detect neural fake news. In Proceedings of the 29th International Conference on Computational Linguistics, pages 1233–1249.

Baolin Peng, Chunyuan Li, Pengcheng He, Michel Galley, and Jianfeng Gao. 2023. Instruction tuning with gpt-4. arXiv preprint arXiv:2304.03277.

Jiameng Pu, Zain Sarwar, Sifat Muhammad Abdullah, Abdullah Rehman, Yoonjin Kim, Parantapa Bhattacharya, Mobin Javed, and Bimal Viswanath. 2022a. Deepfake text detection: Limitations and opportunities. In 2023 IEEE Symposium on Security and Privacy (SP), pages 19–36. IEEE Computer Society.

Jiashu Pu, Ziyi Huang, Yadong Xi, Guandan Chen, Weijie Chen, and Rongsheng Zhang. 2022b. Unraveling the mystery of artifacts in machine generated text. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6889–6898.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. The Journal of Machine Learning Research, 21(1):5485–5551.

Domenic Rosati. 2022. Synscipass: detecting appropriate uses of scientific text generation. In Proceedings of the Third Workshop on Scholarly Document Processing, pages 214–222.

Areg Sarvazyan, José Ángel González, Marc Franco, Francisco Manuel Rangel, María Alberta Chulvi, and Paolo Rosso. 2023. Autextification dataset (full data).

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, Jonathan Tow, Alexander M. Rush, Stella Biderman, Albert Webson, Pawan Sasanka Ammanamanchi, Thomas Wang, Benoît Sagot, Niklas Muennighoff, Albert Villanova del Moral, Olatunji Ruwase, Rachel Bawden, Stas Bekman, Angelina McMillan-Major, Iz Beltagy, Huu Nguyen, Lucile Saulnier, Samson Tan, Pedro Ortiz Suarez, Victor Sanh, Hugo Laurençon, Yacine Jernite, Julien Launay, Margaret Mitchell, Colin Raffel, Aaron Gokaslan, Adi Simhi, Aitor Soroa, Alham Fikri Aji, Amit Alfassy, Anna Rogers, Ariel Kreisberg Nitzav, Canwen Xu, Chenghao Mou, Chris Emezue, Christopher Klamm, Colin Leong, Daniel van Strien, David Ifeoluwa Adelani, Dragomir Radev, Eduardo González Ponferrada, Efrat Levkovizh, Ethan Kim, Eyal Bar Natan, Francesco De Toni, Gérard Dupont, Germán Kruszewski, Giada Pistilli, Hady Elsahar, Hamza Benyamina, Hieu Tran, Ian Yu, Idris Abdulmumin, Isaac Johnson, Itziar Gonzalez-Dios, Javier de la Rosa, Jenny Chim, Jesse Dodge, Jian Zhu, Jonathan Chang, Jörg Frohberg, Joseph Tobing, Joydeep Bhattacharjee, Khalid Almubarak, Kimbo Chen, Kyle Lo, Leandro Von Werra, Leon Weber, Long Phan, Loubna Ben allal, Ludovic Tanguy, Manan Dey, Manuel Romero Muñoz, Maraim Masoud, María Grandury, Mario Šaško, Max Huang, Maximin Coavoux, Mayank Singh, Mike Tian-Jian Jiang, Minh Chien Vu, Mohammad A. Jauhar, Mustafa Ghaleb, Nishant Subramani, Nora Kassner, Nurulaqilla Khamis, Olivier Nguyen, Omar Espejel, Ona de Gibert, Paulo Villegas, Peter Henderson, Pierre Colombo, Priscilla Amuok, Quentin Lhoest, Rheza Harliman, Rishi Bommasani, Roberto Luis López, Rui Ribeiro, Salomey Osei, Sampo Pyysalo, Sebastian Nagel, Shamik Bose, Shamsuddeen Hassan Muhammad, Shanya Sharma, Shayne Longpre, Somaieh Nikpoor, Stanislav Silberberg, Suhas Pai, Sydney Zink, Tiago Timponi Torrent, Timo Schick, Tristan Thrush, Valentin Danchev, Vassilina Nikoulina, Veronika Laippala, Violette Lepercq, Vrinda Prabhu, Zaid Alyafeai, Zeerak Talat, Arun Raja, Benjamin Heinzerling, Chenglei Si, Davut Emre Taşar, Elizabeth Salesky, Sabrina J. Mielke, Wilson Y. Lee, Abheesht Sharma, Andrea Santilli, Antoine Chaffin, Arnaud Stiegler, Debajyoti Datta, Eliza Szczechla, Gunjan Chhablani, Han Wang, Harshit Pandey, Hendrik Strobelt, Jason Alan Fries, Jos Rozen, Leo Gao, Lintang Sutawika, M. Saiful Bari, Maged S. Al-shaibani, Matteo Manica, Nihal Nayak, Ryan Teehan, Samuel Albanie, Sheng Shen, Srulik Ben-David, Stephen H. Bach, Taewoon Kim, Tali Bers, Thibault Fevry, Trishala Neeraj, Urmish Thakker, Vikas Raunak, Xiangru Tang, Zheng-Xin Yong, Zhiqing Sun, Shaked Brody, Yallow Uri, Hadar Tojarieh, Adam Roberts, Hyung Won Chung, Jaesung Tae, Jason Phang, Ofir Press, Conglong Li, Deepak Narayanan, Hatim Bourfoune, Jared Casper, Jeff Rasley, Max Ryabinin, Mayank Mishra, Minjia Zhang, Mohammad Shoeybi, Myriam Peyrounette, Nicolas Patry, Nouamane Tazi, Omar Sanseviero, Patrick von Platen, Pierre Cornette, Pierre François Lavallée, Rémi Lacroix, Samyam Rajbhandari, Sanchit Gandhi, Shaden Smith, Stéphane Requena, Suraj Patil, Tim Dettmers, Ahmed Baruwa, Amanpreet Singh, Anastasia Cheveleva, Anne-Laure Ligozat, Arjun Subramonian, Aurélie Névéol, Charles Lovering, Dan Garrette, Deepak Tunuguntla, Ehud Reiter, Ekaterina Taktasheva, Ekaterina Voloshina, Eli Bogdanov, Genta Indra Winata, Hailey Schoelkopf, Jan- Christoph Kalo, Jekaterina Novikova, Jessica Zosa Forde, Jordan Clive, Jungo Kasai, Ken Kawamura, Liam Hazan, Marine Carpuat, Miruna Clinciu, Najoung Kim, Newton Cheng, Oleg Serikov, Omer Antverg, Oskar van der Wal, Rui Zhang, Ruochen Zhang, Sebastian Gehrmann, Shachar Mirkin, Shani Pais, Tatiana Shavrina, Thomas Scialom, Tian Yun, Tomasz Limisiewicz, Verena Rieser, Vitaly Protasov, Vladislav Mikhailov, Yada Pruksachatkun, Yonatan Belinkov, Zachary Bamberger, Zdeněk Kasner, Alice Rueda, Amanda Pestana, Amir Feizpour, Ammar Khan, Amy Faranak, Ana Santos, Anthony Hevia, Antigona Unldreaj, Arash Aghagol, Arezoo Abdollahi, Aycha Tammour, Azadeh HajiHosseini, Bahareh Behroozi, Benjamin Ajibade, Bharat Saxena, Carlos Muñoz Ferrandis, Danish Contractor, David Lansky, Davis David, Douwe Kiela, Duong A. Nguyen, Edward Tan, Emi Baylor, Ezinwanne Ozoani, Fatima Mirza, Frankline Ononiwu, Habib Rezanejad, Hessie Jones, Indrani Bhattacharya, Irene Solaiman, Irina Sedenko, Isar Nejadgholi, Jesse Passmore, Josh Seltzer, Julio Bonis Sanz, Livia Dutra, Mairon Samagaio, Maraim Elbadri, Margot Mieskes, Marissa Gerchick, Martha Akinlolu, Michael McKenna, Mike Qiu, Muhammed Ghauri, Mykola Burynok, Nafis Abrar, Nazneen Rajani, Nour Elkott, Nour Fahmy, Olanrewaju Samuel, Ran An, Rasmus Kromann, Ryan Hao, Samira Alizadeh, Sarmad Shubber, Silas Wang, Sourav Roy, Sylvain Viguier, Thanh Le, Tobi Oyebade, Trieu Le, Yoyo Yang, Zach Nguyen, Abhinav Ramesh Kashyap, Alfredo Palasciano, Alison Callahan, Anima Shukla, Antonio Miranda-Escalada, Ayush Singh, Benjamin Beilharz, Bo Wang, Caio Brito, Chenxi Zhou, Chirag Jain, Chuxin Xu, Clémentine Fourrier, Daniel León Periñán, Daniel Molano, Dian Yu, Enrique Manjavacas, Fabio Barth, Florian Fuhrimann, Gabriel Altay, Giyaseddin Bayrak, Gully Burns, Helena U. Vrabec, Imane Bello, Ishani Dash, Jihyun Kang, John Giorgi, Jonas Golde, Jose David Posada, Karthik Rangasai Sivaraman, Lokesh Bulchandani, Lu Liu, Luisa Shinzato, Madeleine Hahn de Bykhovetz, Maiko Takeuchi, Marc Pàmies, Maria A. Castillo, Marianna Nezhurina, Mario Sänger, Matthias Samwald, Michael Cullan, Michael Weinberg, Michiel De Wolf, Mina Mihaljcic, Minna Liu, Moritz Freidank, Myungsun Kang, Natasha Seelam, Nathan Dahlberg, Nicholas Michio Broad, Nikolaus Muellner, Pascale Fung, Patrick Haller, Ramya Chandrasekhar, Renata Eisenberg, Robert Martin, Rodrigo Canalli, Rosaline Su, Ruisi Su, Samuel Cahyawijaya, Samuele Garda, Shlok S. Deshmukh, Shubhanshu Mishra, Sid Kiblawi, Simon Ott, Sinee Sang-aroonsiri, Srishti Kumar, Stefan Schweter, Sushil Bharati, Tanmay Laud, Théo Gigant, Tomoya Kainuma, Wojciech Kusa, Yanis Labrak, Yash Shailesh Bajaj, Yash Venkatraman, Yifan Xu, Yingxin Xu, Yu Xu, Zhe Tan, Zhongli Xie, Zifan Ye, Mathilde Bras, Younes Belkada, and Thomas Wolf. 2022. BLOOM: A 176B-Parameter Open-Access Multilingual Language Model. ArXiv:2211.05100 [cs].

Tatiana Shamardina, Vladislav Mikhailov, Daniil Chernianskii, Alena Fenogenova, Marat Saidov, Anastasiya Valeeva, Tatiana Shavrina, Ivan Smurov, Elena Tutubalina, and Ekaterina Artemova. 2022. Findings of the the ruatd shared task 2022 on artificial text detection in russian. arXiv preprint arXiv:2206.01583.

Toby Shevlane, Sebastian Farquhar, Ben Garfinkel, Mary Phuong, Jess Whittlestone, Jade Leung, Daniel Kokotajlo, Nahema Marchal, Markus Anderljung, Noam Kolt, et al. 2023. Model evaluation for extreme risks. arXiv preprint arXiv:2305.15324.

Oleh Shliazhko, Alena Fenogenova, Maria Tikhonova, Vladislav Mikhailov, Anastasia Kozlova, and Tatiana Shavrina. 2022. mgpt: Few-shot learners go multilingual.

Irene Solaiman, Miles Brundage, Jack Clark, Amanda Askell, Ariel Herbert-Voss, Jeff Wu, Alec Radford, Gretchen Krueger, Jong Wook Kim, Sarah Kreps, et al. 2019. Release strategies and the social impacts of language models. arXiv preprint arXiv:1908.09203.

Harald Stiff and Fredrik Johansson. 2022. Detecting computer-generated disinformation. Int J Data Sci Anal, 13(4):363–383.

Jinyan Su, Terry Yue Zhuo, Di Wang, and Preslav Nakov. 2023. Detectllm: Leveraging log rank information for zero-shot detection of machine-generated text. arXiv preprint arXiv:2306.05540.

Reuben Tan, Bryan Plummer, and Kate Saenko. 2020. Detecting cross-modal inconsistency to defend against neural fake news. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2081–2106.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023a. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurelien Rodriguez, Armand Joulin, Edouard Grave, and Guillaume Lample. 2023b. LLaMA: Open and Efficient Foundation Language Models. ArXiv:2302.13971 [cs].

Adaku Uchendu, Thai Le, and Dongwon Lee. 2023a. Attribution and obfuscation of neural text authorship: A data mining perspective. ACM SIGKDD Explorations Newsletter, 25(1):1–18.

Adaku Uchendu, Thai Le, and Dongwon Lee. 2023b. TopRoBERTa: Topology-aware authorship attribution of deepfake texts. arXiv preprint arXiv:2309.12934.

Adaku Uchendu, Thai Le, Kai Shu, and Dongwon Lee. 2020. Authorship attribution for neural text generation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 8384–8395.

Adaku Uchendu, Zeyu Ma, Thai Le, Rui Zhang, and Dongwon Lee. 2021. TuringBench: A Benchmark Environment for Turing Test in the Age of Neural Text Generation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 2001–2016, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Daniel Varab and Natalie Schluter. 2021. MassiveSumm: a very large-scale, very multilingual, news summarisation dataset. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10150–10161, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Ben Wang and Aran Komatsuzaki. 2021. GPT-J-6B: A 6 Billion Parameter Autoregressive Language Model. https://github.com/kingoflolz/mesh-transformer-jax.

Yuxia Wang, Jonibek Mansurov, Petar Ivanov, Jinyan Su, Artem Shelmanov, Akim Tsvigun, Chenxi Whitehouse, Osama Mohammed Afzal, Tarek Mahmoud, Alham Fikri Aji, et al. 2023. M4: Multi-generator, multi-domain, and multi-lingual black-box machine-generated text detection. arXiv preprint arXiv:2305.14902.

Max Wolff and Stuart Wolff. 2020. Attacking neural text detectors. arXiv preprint arXiv:2002.11768.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending Against Neural Fake News. In Advances in Neural Information Processing Systems, volume 32. Curran Associates, Inc.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Wanjun Zhong, Duyu Tang, Zenan Xu, Ruize Wang, Nan Duan, Ming Zhou, Jiahai Wang, and Jian Yin. 2020. Neural deepfake detection with factual structure of text. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2461–2470.

## A Ressources de calcul

Pour le prétraitement des données et l'analyse des résultats, nous avons utilisé Google Colab sans accélération GPU, laissant ainsi une empreinte carbone faible sur l'environnement. Pour la génération de texte machine, nous avons utilisé plusieurs ressources. Pour les LLM OpenAI, nous avons utilisé l'API OpenAI, ne nécessitant aucune accélération GPU de notre côté. Pour les modèles LLaMA 65B, Alpaca LoRa 30B et OPT 66B, nous avons utilisé 1× GPU A100 40GB (4× A100 pour les modèles >60B), avec un temps d'exécution cumulé d'environ 32 jours-GPU. Pour les modèles Vicuna 13B et OPT-IML 1.3B, nous avons utilisé 1× GPU NVIDIA GeForce RTX 3090 24GB, avec un temps d'exécution cumulé d'environ 8,5 jours-GPU. Concernant l'ajustement fin des détecteurs, nous avons utilisé 1× GPU NVIDIA GeForce RTX 3090 24GB, avec un temps d'exécution cumulé d'environ 11,3 jours-GPU. Pour l'exécution des détecteurs de boîte noire, nous avons également utilisé Google Colab sans accélération GPU. Pour l'exécution des méthodes statistiques nécessitant un LLM de base (c'est-à-dire mGPT), nous avons utilisé 1× GPU A100 40GB sur un type de machine a2-highgpu-1g.

## B Pré-traitement des données

Pour la création de l’ensemble de données MULTITuDE, nous avons utilisé les textes humains des articles originaux inclus dans l’ensemble de données MassiveSumm (Varab et Schluter, 2021). Nous avons utilisé des données traitées fournies par l'auteur sur demande ainsi que des liens basés sur CommonCrawl publiés dans le dépôt GitHub. Les deux sources aboutissent à des ensembles de données par langue (séparés en fichiers selon les langues).

## B.1 Prétraitement du texte humain

Nous avons sélectionné 3 langues pour l'entraînement (ajustement fin des détecteurs) et 8 de plus pour les tests (11 langues au total). Pour chacune des langues sélectionnées, nous avons pris les 50 000 premiers échantillons (si disponibles pour cette langue) de chaque source de données. Il en a résulté jusqu'à 100 000 échantillons par langue.

Les textes de ces échantillons ont été dépouillés, ce qui signifie que les caractères d'espace blanc du début et de la fin des textes sont supprimés. Parmi ces échantillons, nous avons supprimé les échantillons avec des valeurs manquantes et les échantillons dupliqués. Ensuite, nous avons laissé tomber les échantillons qui contenaient des textes avec 5 mots ou moins (où le "mot" est représenté comme une sous-chaîne délimitée par des espaces blancs).

p16-01.png

Tableau 7 : Aperçu de la quantité d'échantillons linguistiques du jeu de données MassiveSumm restants après chaque étape de pré-traitement.

Les ensembles de données MassiveSumm par langue contenaient des textes dans d'autres langues, ce qui signifie que certains textes étaient dans des langues différentes de la langue prévue selon le fichier (identifié dans le nom de fichier). Par conséquent, nous avons effectué une détection linguistique des échantillons et laissé tomber ceux qui ne correspondaient pas. Pour la détection de langue, nous avons utilisé une combinaison de fastText (Joulin et al., 2017) et des outils polyglot. Nous n'avons pris en compte les prédictions linguistiques que si le score de probabilité ("confiance") était d'au moins 0,9. Nous avons effectué une telle détection séparément en utilisant le titre et la première phrase du texte pour un échantillon donné, résultant en 4 prédictions. Parmi ceux-ci, un vote à la majorité a été utilisé pour donner un résultat final de détection.

Le tableau 7 fournit les quantités de textes par langue disponibles après chacune des étapes de pré-traitement mentionnées ci-dessus.

Après le pré-traitement, nous avons sous-échantillonné de manière pseudo-aléatoire les données en anglais à 3300 échantillons, en espagnol et en russe à 1300 échantillons, et les autres à 300 échantillons. 300 échantillons de chaque langue sont ensuite utilisés pour la division de test, tandis que les autres sont dans la division d'entraînement du jeu de données.

Les nombres d’échantillons sélectionnés sont basés sur notre étude préliminaire utilisant les ensembles de données existants : données TuringBench en anglais (Uchendu et al., 2021), données AuTexTification en espagnol (Sarvazyan et al., 2023) et données RuATD en russe (Shamardina et al., 2022). Nous avons largement expérimenté et choisi un nombre minimal d'échantillons nécessaires pour le réglage fin des détecteurs et pour les évaluer correctement. Plus précisément, nous avons comparé les performances en utilisant la plus petite quantité d'échantillons sélectionnés (500, 600, 1000, 1500 échantillons humains, le cas échéant) et tous les échantillons disponibles (5000 pour l'anglais, 1150 pour l'espagnol, 2450 pour le russe). Ces expériences ont abouti à 1k échantillons humains et 1k échantillons par générateur de texte requis pour l'entraînement, avec une baisse négligeable des performances des détecteurs réglés finement (c'est-à-dire dans les 5 %). Pour les tests, 300 textes par classe se sont avérés suffisants, donnant les mêmes valeurs de performance du détecteur qu'en utilisant tous les échantillons disponibles. De plus, puisque nous expérimentons avec un plus petit nombre d'échantillons dans les ensembles d'entraînement, nous avons fourni 3k textes humains pour les données d'entraînement en anglais afin de garantir que l'effet de performance n'est pas simplement dû à un nombre plus élevé d'échantillons d'entraînement dans le cas de détecteurs multilingues ajustés finement.

## B.2 Génération de texte machine

Les gros titres des échantillons de texte humain ont été utilisés dans les invites pour générer des textes machine correspondants par plusieurs grands modèles de langage. Pour les modèles à suivi d'instructions, une invite basée sur des instructions a été utilisée (une invite universelle en anglais donnant l'instruction de générer un texte dans une langue cible, correspondant au titre dans la langue cible), un titre pur dans les autres. L'invite basée sur les instructions a été utilisée sous la forme suivante (où nom_langue et titre sont des variables insérant des chaînes spécifiant la langue et le titre d'un échantillon de texte individuel) :

You are a multilingual journalist.\n\nTask: Write a news article in {language_name} for the following headline: "{headline}". Leave out the instructions, return just the text of the article.\n\nOutput:

Les paramètres pour la génération de texte incluent la longueur minimale du texte généré à 200 jetons, la longueur maximale du texte généré à 512 jetons, le nombre de séquences de retour à 1, l'échantillonnage activé avec le nombre de faisceaux à 1, top_k à 50 et top_p à 0,95. Pour les modèles disponibles via l'API OpenAI, nous avons fixé uniquement le nombre maximal de tokens à 512 et le top_p à 0,95.

## B.3 Prétraitement du texte généré

Le prétraitement des textes générés comprenait le nettoyage des extrémités du texte (c.-à-d., les caractères d'espace blanc du début et de la fin des textes sont supprimés), la suppression des invites du texte généré (à la fois le titre et l'invite basée sur des instructions), la suppression de la phrase inachevée de la fin du texte (si plus de phrases sont présentes). Afin d'obtenir une distribution similaire des longueurs de texte entre les textes humains et les textes de machine, chaque texte de machine est raccourci si le texte humain correspondant (dont le titre a été utilisé dans l'invite) est plus court. De même, les textes humains sont raccourcis à une valeur moyenne des longueurs des textes de machine correspondants. Le raccourcissement ne se produit que si la différence entre la longueur de la machine correspondante et celle des textes humains est supérieure à 5 mots et si plus d'une phrase est présente. Le raccourcissement est effectué en supprimant la dernière phrase du texte plus long jusqu'à ce que la condition soit remplie. De tels textes sont ensuite traités par la détection de langue full-text de fastText, et le désaccord de langue est analysé (voir la sous-section suivante).

p17-01.png

Tableau 8 : Statistiques des textes générés par machine. Moyenne et écart-type des ratios sont fournis, où WC fait référence au nombre de mots, US fait référence aux phrases uniques, et UW fait référence aux mots uniques.

Après l'analyse initiale des textes générés, nous avons remarqué que plusieurs invites étaient dupliquées. Afin de préserver la cohérence, nous avons déplacé tous les textes générés pour les invites dupliquées vers la même division (train) de l'ensemble de données. L'intuition est d'éviter d'avoir les textes générés pour le même prompt dans les deux partitions. Nous avons ensuite supprimé les échantillons générés avec 5 mots ou moins et supprimé les doublons de texte, garantissant qu'aucun échantillon de texte n'a plusieurs étiquettes. Heureusement, même après l'apparition de textes dupliqués et leur retrait du jeu de données final, le nombre d'échantillons n'est pas significativement réduit. Le plus petit nombre dans la partie d'entraînement est le nombre d'échantillons espagnols humains ayant 937 textes uniques (sur les 1000 prévus). Le plus petit nombre dans la partie de test est le nombre d'échantillons anglais llama-65b ayant 275 textes uniques (sur les 300 prévus). Ainsi, le nombre d'échantillons pour chaque modèle de langage de génération de texte et pour chaque langue est encore bien équilibré.

## B.4 Analyse linguistique du texte généré

Les statistiques des textes générés analysés par modèle de langage sont fournies dans le Tableau 8. Pour le décompte des mots chinois, l'outil polyglot a été utilisé. Pour les autres langues, les sous-chaînes séparées par des espaces blancs sont comptées. La colonne Texte vide contient le nombre d'échantillons sans nouveau texte généré (c'est-à-dire, n'a renvoyé que l'invite fournie ou pas de texte du tout). La colonne Texte court représente le nombre de textes générés avec 5 mots ou moins. Comme l'indique le tableau, le modèle llama-65b a obtenu les pires résultats dans la génération de textes en plusieurs langues. Mais il avait encore plus de 85% d'exactitude concernant la correspondance de la langue (c'est-à-dire, la langue du texte généré est la même que celle demandée par l'invite). Nous devons également prendre en compte le fait que l'identification de la langue FastText n'est pas sans erreur (c'est-à-dire, une mauvaise classification peut survenir). Comme prévu, une analyse plus approfondie a révélé que le modèle llama-65b a manqué principalement les langues chinoise et arabe (202 et 140 échantillons non correspondants, respectivement), puisque celles-ci n'ont pas été utilisées dans l'entraînement du modèle.

## C Description des méthodes de détection

Le tableau 9 présente les descriptions de toutes les méthodes de détection utilisées dans le benchmark. Les modèles de base pour les méthodes de détection ont été soigneusement sélectionnés par rapport à l'état de l'art et aux ressources limitées d'expérimentation. Nous avons principalement utilisé des modèles de base multilingues (XLM-RoBERTa, BERT-multilingual, mGPT et MDeBERTa) qui sont disponibles publiquement et appartiennent aux modèles multilingues pré-entraînés SOTA utilisés pour un large éventail de tâches en aval. En plus de ceux-ci, nous avons également utilisé des modèles pré-entraînés en anglais uniquement qui ont été couramment utilisés comme détecteurs dans des études précédentes (Uchendu et al., 2021; Zhong et al., 2020). Nous les avons utilisés pour voir comment ils performeraient sur des jeux de données de langues non anglaises. Dans ce groupe, il y avait RoBERTa-large-OpenAI-detector, GPT2, et ELECTRA.

p18-01.png

Tableau 9 : Une liste détaillée de toutes les méthodes de détection utilisées dans ce benchmark ainsi que leurs descriptions.

## D Paramètres du modèle

Dans le but d'effectuer l'ajustement fin de modèles de langage pour la tâche de détection de texte généré par machine, nous avons utilisé l'API Trainer de la bibliothèque transformers pour le framework PyTorch. Nous avons utilisé un nombre maximal de 10 époques avec un mécanisme d'arrêt précoce (patience de 5), une taille de lot de 16 avec une accumulation de gradient de 4 étapes, un taux d'apprentissage adaptatif utilisant l'optimiseur AdaFactor, un décrément de poids de 0,01, un entraînement en demi-précision (sauf pour le modèle mDeBERTa, où l'entraînement en demi-précision est défectueux), en utilisant la moyenne Macro. Le score F1 comme métrique pour la sélection du meilleur modèle. Les tokeniseurs utilisés ont tronqué les textes à une longueur maximale de 512 tokens. Nous avons effectué une recherche manuelle des hyper-paramètres avant d'exécuter l'ajustement fin, trouvant les paramètres fonctionnant pour tous les modèles détecteurs.

Pour le classifieur forêt d'arbres décisionnels utilisé pour le détecteur basé sur l'entropie, nous avons exécuté l'optimisation des hyperparamètres sur la partie d'entraînement du jeu de données en utilisant la recherche automatisée par grille randomisée avec une validation croisée à 5 plis et 1k d'itérations. La grille se composait des paramètres suivants:

p19-01.png

Tableau 10 : Performance interlingue des modèles de détection zero-shot.

n_estimateurs = [10, 50,100,150,300] – nombre d’arbres dans la forêt aléatoire,

critère = [ " gini ", " entropie " ] − fonction servant à mesurer la qualité d'une scission,

max_features = [′sqrt′,′ log2′, None] – nombre de caractéristiques prises en considération à chaque fractionnement,

max_depth = [None, 10,100] – un nombre maximum de niveaux autorisés dans chaque arbre de décision,

min_samples_split = [2, 4, 6] – un nombre minimal d'échantillons pour diviser un nœud,

min_samples_leaf = [1, 3] – un nombre minimal d'échantillons qui peut être stocké dans un nœud feuille,

bootstrap = [True, False] – une méthode utilisée pour échantillonner des points de données.

## E Données sur les résultats

Dans le tableau 10, les résultats de performance (score F1 macro moyen) de tous les détecteurs statistiques et de boîte noire pour chaque langue de test sont fournis. La valeur la plus élevée pour chaque langue de test est en caractères gras.

Les tableaux 11 à 15 présentent les résultats de performance (score F1 macro moyen) de tous les modèles de détecteur ajustés pour chaque langue de test. La valeur la plus élevée d'une ligne est en gras. Il indique sur quelle langue de test une version de détecteur ajustée particulière fonctionne le mieux. Au bas des tableaux, les valeurs moyennes de tous les détecteurs par langue de test sont fournies, ainsi que les résultats moyens séparés des modèles de base des détecteurs multilingues et monolingues.

Dans les tableaux 16 à 18, les résultats de performance (score F1 moyen Macro) de tous les modèles de détecteurs ajustés sur des données LLM de génération de texte individuelles sont fournis. Dans ce cas aussi, la valeur la plus élevée d'une ligne est en gras.

Le tableau 19 montre comment les LLMs de génération automatique de texte sont corrélés en fonction des performances des détecteurs, séparés par chaque langue d'entraînement. Dans le tableau 20, les résultats de performance moyens avec les valeurs d'écart-type sont fournis pour chaque LLM, agrégés par chaque langue d'entraînement.

p20-01.png

Tableau 11 : Performance interlingue de tous les modèles de détection réglés finement sur la langue anglaise (évalués par LLM).

p21-01.png

Tableau 12 : Performance interlingue de tous les modèles de détection réglés finement sur la langue espagnole (évalués par LLM).

p22-01.png

Tableau 13 : Performance interlingue de tous les modèles de détection réglés finement sur la langue russe (évalués par LLM).

p23-01.png

Tableau 14 : Performance interlingue de tous les modèles de détection réglés finement sur les trois langues d'entraînement (évalués par LLM).

p24-01.png

Tableau 15 : Performance interlingue de tous les modèles de détection réglés finement sur la langue anglaise avec 3 fois plus d'échantillons d'entraînement (évalués par LLM).

p25-01.png

Tableau 16 : Performances croisées de tous les modèles de détection ajustés sur la langue anglaise (évaluées par LLM).

p26-01.png

Tableau 17 : Performances croisées de tous les modèles de détection ajustés sur la langue espagnole (évaluées par LLM).

p27-01.png

Tableau 18 : Performances croisées de tous les modèles de détection ajustés sur la langue russe (évaluées par LLM).

p28-01.png

Tableau 19 : Les corrélations entre la performance du score F1 macro moyen inter-générateurs sur les langues anglaise, espagnole et russe.

p28-02.png

Tableau 20 : La moyenne et l'écart-type de la performance du score F1 macro moyen du cross-générateur sur les langues anglaise, espagnole et russe.
