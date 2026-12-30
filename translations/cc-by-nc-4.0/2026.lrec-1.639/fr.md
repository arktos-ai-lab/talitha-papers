> Machine translation (fr) of "Enhancing Multi-Label Emotion Analysis and Corresponding Intensities for Ethiopian Languages" by Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Iqra Ameer, Grigori Sidorov, Seid Muhie Yimam, https://aclanthology.org/2026.lrec-1.639/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amélioration de l'analyse d'émotions multi-étiquettes et des intensités correspondantes pour les langues éthiopiennes

Tadesse Destaw Belay, Dawit Ketema Gete, Abinew Ali Ayele, Olga Kolesnikova, Iqra Ameer, Grigori Sidorov, Seid Muhie Yimam

**Affiliations**  
Tadesse Destaw Belay1, Dawit Ketema Gete2, Abinew Ali Ayele3,  
Olga Kolesnikova1, Iqra Ameer4, Grigori Sidorov1 and Seid Muhie Yimam5  
1Instituto Politécnico Nacional, Mexico City, Mexico, 2Wollo University, Kombolcha, Ethiopia,  
3Bahir Dar University, Bahir Dar, Ethiopia, 4Pennsylvania State University, PA, USA,  
5University of Hamburg, Hamburg, Germany  
, , ,  
, , 

## Résumé

Le développement et l'intégration de modèles de compréhension des émotions sont essentiels pour une large gamme de tâches d'interaction homme-machine, y compris l'analyse des retours clients, la recherche marketing et la surveillance des médias sociaux. Étant donné que les utilisateurs expriment souvent plusieurs émotions simultanément dans une seule instance, l'annotation des ensembles de données d'émotions dans un format multi-étiquettes est essentielle pour capturer cette complexité. L'ensemble de données EthioEmo, un ensemble de données d'émotions multilingues et multi-étiquettes pour les langues éthiopiennes, manque d'annotations d'intensité émotionnelle, qui sont cruciales pour distinguer les différents degrés d'émotion, car toutes les émotions ne sont pas exprimées avec la même intensité. Nous étendons l'ensemble de données EthioEmo pour combler cette lacune en ajoutant des annotations d'intensité émotionnelle. En outre, nous évaluons les modèles de langage pré-entraînés à encodeur seul (PLM) et les grands modèles de langage (LLM) à l'état de l'art sur ce jeu de données enrichi. Nos résultats démontrent que les modèles à encodeur seul centrés sur l'Afrique surpassent systématiquement les LLM open source, soulignant l'importance des petits modèles adaptés culturellement et linguistiquement dans la compréhension des émotions. L'intégration d'une caractéristique d'intensité émotionnelle pour une classification des émotions multi-étiquettes permet d'obtenir de meilleures performances. Les données sont disponibles à https://huggingface.co/datasets/Tadesse/EthioEmo-intensities.

## 1. Introduction

La compréhension des émotions humaines est l’une des tâches les plus difficiles et subjectives du traitement du langage naturel (Ziems et al., 2024). Contrairement à de nombreuses autres tâches de TAL, il nécessite l'attribution d'une étiquette(s) d'émotion à un texte qui reflète le plus fidèlement l'état mental de l'auteur (écrivain) ou d'un lecteur. La capacité de détecter les émotions dans le texte a de nombreuses applications, allant de l’identification de la (dés)satisfaction dans les commentaires des clients à l’évaluation du bien-être émotionnel des individus et des sociétés (Machová et al., 2023; Zhang et al., 2024c; Pereira et al., 2024). La façon dont les gens transmettent leurs points de vue et leurs émotions est intrinsèquement diversifiée, souvent façonnée par des facteurs sociodémographiques tels que le contexte culturel, les expériences personnelles, les styles de communication et les états émotionnels (Hoemann et al., 2025).

Il est crucial d'adopter des méthodologies systématiques pour organiser les émotions dans les données textuelles afin d'analyser et d'interpréter efficacement les manières complexes et variées dont elles sont exprimées. Cela implique d'utiliser des méthodes d'annotation structurées pour catégoriser les émotions et leurs échelles d'intensité de manière significative (Zhang et al., 2024a). Il existe deux approches pour annoter un jeu de données d'émotions : l'étiquetage unique et l'étiquetage multiple. Dans l'approche à étiquette unique, un texte est attribué à une seule classe d'émotion ou à aucune émotion. En revanche, l'approche multi-étiquettes permet à un texte d'être associé à aucune, une, plusieurs ou toutes les étiquettes d'émotion ciblées. Les annotations à étiquette unique et à étiquettes multiples peuvent être multiclasses, c'est-à-dire des ensembles de données avec plus de deux classes. De plus, l'intensité de l'émotion est une extension de la tâche de classification des émotions qui quantifie la force ou le degré de chaque émotion exprimée (Mashal et Asnani, 2017). Dans l’annotation des émotions, en particulier dans les émotions multi-étiquettes, l’ajout de l’intensité de chaque émotion correspondante est très crucial, car chaque émotion étiquetée ne peut pas toujours être exprimée de manière égale dans un contenu (Firdaus et al., 2020; Labat et al., 2022).

Détecter la force/intensité de l’émotion aide à comprendre son urgence et son accentuation. Par exemple, certains sentiments peuvent être subtilement présents, tandis que d'autres dominent plus nettement. Cette complexité souligne l'importance d'évaluer l'intensité, car elle fournit une compréhension nuancée de la manière dont les émotions sont exprimées. Considérez un exemple de phrase : « Bien que je sois incroyablement excité de commencer mon nouveau travail, je me sens un peu triste de quitter mes amis que j'ai faits là-bas. » Ici, le sentiment de bonheur (joie) est prononcé et primaire, tandis que le sentiment de tristesse est secondaire et moins intense. Comme illustré dans la Figure 1, certains textes ont une seule étiquette d'émotion avec sa valeur correspondante sur l'échelle d'intensité, tandis que d'autres ont plusieurs émotions, chacune avec sa propre échelle d'intensité.

p02-01.png

Figure 1: Le jeu de données EthioEmo est un jeu de données d'émotions multi-étiquettes pour les langues éthiopiennes, enrichi de nouvelles caractéristiques d'intensité des émotions. Chaque texte peut exprimer une, deux, plusieurs ou toutes les émotions, et chaque émotion annotée se voit attribuer un niveau d'intensité allant de 1 (faible), 2 (moyen) ou 3 (élevé).

Le travail de Belay et al. (2025b) a créé EthioEmo, un jeu de données d'émotions multi-étiquettes pour quatre langues peu dotées d'Éthiopie, à savoir l'amharique (amh), l'oromo (orm), le somali (som) et le tigrigna (tir). Cependant, cet ensemble de données d'émotions multi-étiquettes est annoté sans tenir compte de l'intensité de chaque émotion étiquetée. Les principales contributions de nos travaux sont :

Élargir le jeu de données EthioEmo pour intégrer les multiples émotions ainsi que leur intensité correspondante afin de fournir les informations affectives complètes d'une instance donnée, enrichissant ainsi l'applicabilité du jeu de données pour l'analyse nuancée des émotions et de leur intensité correspondante.

Mener une évaluation complète des modèles de langage pré-entraînés (PLMs) basés sur BERT, des grands modèles de langage open source (LLMs) et des LLMs propriétaires pour leur efficacité dans la classification d'émotions multi-étiquettes et la prédiction d'intensité.

Exploration de la faisabilité de l'apprentissage par transfert interlingue dans un contexte de langues peu dotées et de la transférabilité des émotions à travers les langues éthiopiennes.

## 2. Travaux connexes

Émotion multi-étiquette : L'émotion est au cœur de la nature humaine, et à mesure que les interactions en ligne augmentent, les utilisateurs expriment et réagissent à un contenu de diverses manières. Une expression textuelle est la principale et peut manifester simultanément plusieurs émotions pour refléter les nuances émotionnelles complexes transmises (Mashal et Asnani, 2017). Pour gérer ces expressions émotionnelles multiples complexes simultanément, certains des jeux de données récents sur les émotions multi-étiquettes sont SemEval-2018 Task 1 (Mohammad et al., 2018), GoEmotions (Demszky et al., 2020), EmoInHindi (Singh et al., 2022), WASSA-2024 Task 2 (Giorgi et al., 2024), BRIGHTER (Muhammad et al., 2025a), EthioEmo (Belay et al., 2025b), et les données de SemEval2025 Task 11 (Muhammad et al., 2025b) en font partie. Bien que la reconnaissance des émotions soit largement étudiée, le simple fait d'identifier le type d'émotion dans un texte est souvent insuffisant pour la prise de décision (Al Maruf et al., 2024) ; son intensité correspondante est très cruciale.

Intensité dans l'émotion multi-étiquette : En plus de la classification des émotions, l'analyse du degré de chaque émotion fournit des informations plus approfondies, conduisant à des décisions plus éclairées et efficaces (Maruf et al., 2024). Annoter avec précision l'intensité de chaque émotion étiquetée est essentiel pour faire progresser les capacités des modèles de langage, car cela présente un défi supplémentaire pour la reconnaissance nuancée des émotions. La plupart des jeux de données d'émotion multi-étiquette les plus courants (Mohammad et al., 2018 ; Singh et al., 2022 ; Giorgi et al., 2024 ; Muhammad et al., 2025a) incluent des échelles d'intensité pour l'émotion étiquetée correspondante. Cependant, le jeu de données EthioEmo est annoté dans une configuration d'annotation multi-étiquettes sans spécifier l'intensité de chaque émotion correspondante. Inspirés par ce travail et par l’importance d’incorporer l’intensité dans l’annotation multi-étiquettes des émotions, nous étendons l’ensemble de données EthioEmo en ajoutant une caractéristique d’intensité. Les travaux connexes sur les ensembles de données multi-étiquettes sur les émotions et l’intensité des émotions sont résumés dans le tableau 1.

p03-01.png

Tableau 1: Résumé des travaux relatifs aux ensembles de données multi-étiquettes sur les émotions et les intensités.

Expérimentation interlinguistique: L’apprentissage par transfert interlinguistique est apparu comme une approche prometteuse pour remédier à la rareté des données dans les langues à faibles ressources (Maladry et al., 2024). Il a été utilisé pour transférer des connaissances des langues bien dotées vers les langues peu dotées et entre langues peu dotées (Zhang et al., 2024b). En utilisant des approches interlingues, une langue peut bénéficier des ressources et des enseignements d'une autre, améliorant ainsi la généralisation du modèle sur les tâches liées aux émotions (Zhu et al., 2024; Kadiyala, 2024; Cheng et al., 2024). L'expérimentation interlingue pourrait explorer si la classification des émotions peut être améliorée en transférant des connaissances entre les langues. Navas Alejo et al. (2020) ont exploré diverses stratégies interlingues pour la détection des émotions et la gradation de l'intensité, illustrant comment les modèles peuvent s'adapter à différentes langues. Cependant, l'évaluation du transfert interlingue entre différentes langues parlées au sein du même pays n'a pas été largement étudiée. Dans ce travail, nous menons une analyse interlingue des émotions parmi les langues éthiopiennes, caractérisées par des systèmes d'écriture distincts : l'amharique (amh) et le tigrigna (tir) utilisent l'alphabet éthiopien (Ge'ez), tandis que l'oromo (orm) et le somali (som) utilisent l'alphabet latin.

## 3. Jeu de données EthioEmo

Le jeu de données d'émotions EthioEmo est un jeu de données d'émotions qui couvre quatre langues éthiopiennes. Les données ont été collectées à partir de plateformes de médias sociaux telles que X (Twitter) et de portails d’actualités et annotées dans une configuration multi-étiquettes. Les classes d'émotions ciblées sont les six classes d'émotions de base (colère, dégoût, peur, joie, tristesse et surprise). Le texte sans étiquette d'émotion se voit attribuer l'étiquette neutre "0". Chaque instance de l'ensemble de données est annotée par un minimum de trois et un maximum de cinq annotateurs. Les étiquettes d'émotions finales sont déterminées par un vote majoritaire (deux votes ou plus pour les trois annotateurs et trois votes ou plus pour les cinq annotateurs).

L'annotation de l'intensité émotionnelle Le degré de sentiment dans un jeu de données d'émotions est crucial pour comprendre avec précision les émotions complexes (Firdaus et al., 2020). Nous avons amélioré l'ensemble de données EthioEmo en incluant des annotations pour l'intensité de chaque émotion identifiée. Les annotateurs ont été entraînés à attribuer une étiquette d'intensité à chaque catégorie d'émotion. Nous avons utilisé la version personnalisée de l'outil d'annotation POTATO (Pei et al., 2022) ainsi que des pratiques d'annotation internes. Les annotateurs sont entraînés à attribuer une étiquette d'intensité à chaque catégorie d'émotion identifiée. Nous suivons les approches d'échelle d'intensité émotionnelle des travaux précédents (Mohammad et al., 2018 ; Singh et al., 2022 ; Muhammad et al., 2025b) et l'échelle d'intensité comprend quatre niveaux : 0 (aucune intensité pour une classe d'émotion quelconque — neutre), 1 (émotion légère, par exemple, légère colère), 2 (émotion modérée, par exemple, colère modérée), et 3 (émotion intense, par exemple, colère intense). Suivant la configuration d'annotation du jeu de données d'origine et en fonction de la disponibilité des annotateurs, chaque instance dans orm, som et tir a été annotée par un minimum de trois annotateurs, tandis que chaque instance dans amh est annotée par cinq annotateurs, et l'étiquette finale a été déterminée par vote majoritaire. La justification de l'attribution d'un minimum de trois annotateurs est fondée sur les annotations antérieures de jeux de données connexes (Belay et al., 2025b; Mohammad et al., 2018; Muhammad et al., 2025b). Il représente également le nombre minimum rentable requis pour obtenir un vote majoritaire, en particulier dans les contextes où la disponibilité des annotateurs est limitée. Les guides d'annotation et les détails des annotateurs se trouvent en Annexe G.

Le score d'intensité final pour chaque émotion est obtenu en utilisant la règle d'agrégation suivante. Pour trois annotateurs par instance, au moins deux annotateurs doivent attribuer une valeur d'intensité non nulle (1, 2 ou 3) ; les instances avec moins de deux annotations non nulles sont écartées, voir règle 1. Dans la configuration à cinq annotateurs (règle 2), la règle est appliquée chaque fois qu'au moins deux annotateurs attribuent une intensité non nulle. L'intensité de chaque émotion pour les configurations à trois et à cinq annotateurs est ensuite calculée à l'aide des formules suivantes.

Pour trois annotateurs par instance (1) :

p04-01.png

Pour cinq annotateurs par instance (2) :

p04-02.png

où Avg est le score d'intensité moyen parmi les annotateurs d'une instance.

Concordance inter-juges Nous avons obtenu des résultats modérés de concordance inter-juges (IAA) basés sur le Kappa de Cohen (voir Tableau 2), où les scores < 0,0 indiquent un faible accord, 0,00–0,20 léger, 0,21–0,40 moyen, 0,41–0,60 modéré, 0,61–0,80 substantiel, et 0,81–1,00 presque parfait (Sánchez-Velázquez et Sierra, 2016). Le score d'accord IAA modéré montre la difficulté de la tâche d'annotation de l'intensité de l'émotion.

p04-03.png

Tableau 2 : Scores de concordance inter-juges (IAA) Kappa de Cohen (Cohen, 1960) pour l'intensité émotionnelle selon les langues et les émotions.

La distribution des émotions et de leur intensité dans l’ensemble de données est présentée à la figure 2. La plupart des instances ont une intensité émotionnelle faible ou moyenne, tandis que Joie en orm, Dégoût en tir et les langues orm ont de nombreuses instances avec une intensité émotionnelle élevée par rapport aux autres classes d'émotions.

## 4. Configuration de l'expérience

## 4.1. Sélection du modèle

Nous sélectionnons des modèles de langage pour évaluation selon différentes perspectives, telles que les PLMs multilingues généraux, les PLMs centrés sur l'Afrique, les LLMs open source et les LLMs propriétaires. La raison derrière le choix des LLM est que les petites et grandes variantes (telles que Llama-3.1-8B et Llama-3.3-70B) se concentrent sur le support multilingue et la popularité.

PLM multilingues généraux Nous évaluons les PLM multilingues de type BERT les plus courants tels que LaBSE (Feng et al., 2022), RemBERT (Chung et al., 2021), XLM-RoBERTa (Conneau et al., 2020), mBERT (Libovický et al., 2019), et mDeBERTa (He et al., 2021).

PLMs centrés sur l'Afrique Nous expérimentons l'ajustement fin des modèles de langage les plus courants centrés sur l'Afrique tels que AfriBERTa (Ogueji et al., 2021), AfroLM (Dossou et al., 2022), AfroXLMR (61 et 76 langues) (Alabi et al., 2022), EthioLLM (Tonja et al., 2024), et AfroXLMR-Social (Belay et al., 2025a).

p05-01.png

Figure 2 : Distribution de l'intensité des émotions à travers les étiquettes d'émotion avec trois niveaux d'intensité (faible, moyen et élevé de l'émotion correspondante). Les instances qui n'ont pas été étiquetées avec l'une des émotions données ne sont pas incluses dans les statistiques, les instances qui n'ont aucune des émotions ciblées sont de 1021 pour l'amharique (amh), 1357 pour l'oromo (orm), 2156 pour le somali (som) et 1336 pour le tigrinya (tir). Les statistiques de chaque émotion à travers toutes les langues peuvent être trouvées en Annexe D.

LLM open source En nous basant sur leur popularité dans la communauté open source et sur un meilleur support multilingue, nous évaluons les LLM open source suivants : Gemma-3-12B (Kamath et al., 2025), Llama-3.1-8B (Dubey et al., 2024), Llama-3.3-70B (Dubey et al., 2024) et DeepSeek-R1-70B (Guo et al., 2025).

LLM propriétaires Nous examinons les versions légères et les plus récentes des modèles propriétaires, GPT-4.1-mini (OpenAI et al., 2025) et Gemini-2.5-pro-flash (DeepMind, 2025) pour la reproductibilité et le rapport coût-efficacité.

## 4.2. Configuration d'évaluation

Pour les modèles à encodeur seul, nous effectuons leur réglage fin en utilisant la division entraînement–test du jeu de données pour la classification des émotions, la prédiction de l'intensité des émotions et les expériences de transfert interlingue. Les paramètres des expériences d'entraînement sont présentés en Annexe A pour assurer la reproductibilité. Pour les LLM, la stratégie d'invites de chaîne de pensée (CoT) est largement utilisée, particulièrement efficace pour diverses tâches de TAL, y compris le raisonnement mathématique. Cependant, inciter les modèles à choisir parmi une liste prédéfinie d'émotions, comme inciter les LLM à choisir l'émotion d'un texte donné à partir de [colère, dégoût, peur, joie, tristesse, surprise], conduit souvent à une sur-prédiction, où les modèles attribuent plusieurs classes d'émotions même lorsque la plupart des instances ne contiennent qu'une seule émotion. Pour atténuer cela, nous avons utilisé les invites CoT (Wei et al., 2022) avec une prédiction binaire d'émotions, en évaluant une émotion à la fois avec une réponse oui/non.

## 4.3. Formulation des tâches d'évaluation

En utilisant les modèles de langage mentionnés ci-dessus et le jeu de données d'émotion multi-étiquettes avec les échelles d'intensité correspondantes, nous menons des expériences avec une répartition 60:10:30 train-dev-test à partir d'un total de jeux de données amh - 5 915, orm – 5 737, som – 5 654, et tir – 6 135. En utilisant ces ensembles de données, nous évaluons les tâches d'analyse des émotions suivantes:

Classification des émotions multi-étiquettes : La tâche de classification des émotions est formulée comme une décision binaire pour chaque émotion (une émotion à la fois), où le modèle fournit une réponse oui/non (1/0) à des questions telles que « Le texte transmet-il la colère ou non? » La même configuration est appliquée pour toutes les autres émotions.

Prédiction de l'intensité de l'émotion: Pour la prédiction de l'intensité, nous fournissons le texte avec la liste des émotions et demandons au modèle de prédire le niveau d'intensité de chaque émotion correspondante de 0 (non), 1 (faible), 2 (moyen) ou 3 (élevé).

Évaluation interlingue multi-étiquettes des émotions : Notre configuration expérimentale interlingue implique deux types : 1) ajuster finement des modèles de type BERT à encodeur seul sur des jeux de données de toutes les langues disponibles, à l'exception de la langue cible, qui est réservée à l'évaluation, et 2) ajuster finement un modèle multilingue unique qui inclut toutes les langues.

## 4.4. Métriques d'évaluation

Basé sur les évaluations de tâches multi-étiquettes des travaux similaires précédents (Mohammad et al., 2018 ; Muhammad et al., 2025b) et pour des données très déséquilibrées, nous avons utilisé le score Macro-F1 qui prend la moyenne des scores F1 individuels des émotions. Pour la prédiction d'intensité, nous avons utilisé le coefficient de corrélation de Pearson (r) (Schober et al., 2018) entre les valeurs d'intensité prédites et réelles.

## 5. Résultats des expériences

## 5.1 Classification multi-étiquettes des émotions

Les résultats de la classification des émotions à étiquettes multiples sont présentés au tableau 3. Comme indiqué, les modèles à encodeur seul de type BERT atteignent de meilleures performances que les LLM zero-shot. AfroXLMR-Social obtient des résultats plus solides, peut-être pour trois raisons principales : (1) il s'agit d'un modèle pré-entraîné en continu à partir du modèle AfroXLMR centré sur l'Afrique utilisant un corpus de réseaux sociaux spécifique au domaine — un corpus de X (Twitter) et d'actualités, (2) il est basé sur XLM-RoBERTa multilingue qui couvre 100 langues (Conneau et al., 2020) et affiné sur 76 langues africaines, et (3) il bénéficie d'une taille de paramètres plus grande (comparativement aux modèles à encodeur seul) et de données d'entraînement plus diverses qu'EthioLLM. AfroXLMR, la base de AfroXLMR-Social, a été entraîné sur environ ≈ 12 GB de texte africain multilingue, ce qui permet un transfert interlingue plus efficace que EthioLLM (entraîné sur un corpus de ≈3 GB).

Les grands modèles de langage (LLMs) fonctionnent moins efficacement pour les langues peu dotées évaluées, et leur performance dépend fortement de la taille des paramètres. Par exemple, Llama-3.1-8B obtient les pires performances parmi les LLM évalués, tandis que Llama-3.3-70B obtient de meilleures performances. Comparativement, l'amharique est mieux représenté que les autres langues éthiopiennes. Globalement, les modèles uniquement encodeurs continuent de surpasser à la fois les LLMs open source et propriétaires dans l'analyse des émotions multi-étiquettes pour les langues peu dotées. Les PLMs centrés sur l'Afrique sont meilleurs pour classer les émotions multi-étiquettes que les LLMs.

Comment l'ajout de caractéristiques d'intensité correspondantes améliore-t-il les performances multi-étiquettes de l'émotion ? Nous évaluons notre meilleur modèle à encodeur seul, AfroXLMR-Social, pour évaluer l'impact de l'incorporation d'une caractéristique d'intensité d'émotion pour la classification multi-étiquettes d'émotion. Le modèle obtient des scores macro F1 de 82,13 pour amh, 62,36 pour orm, 57,53 pour som et 65,19 pour tir. Ces résultats représentent des améliorations allant de 1,62 à 11,47 points par rapport aux résultats de référence multi-étiquettes émotionnels uniquement qui sont présentés dans le Tableau 3. L'entraînement avec des annotations d'intensité d'émotion fournit un signal de supervision plus dense que les étiquettes émotionnelles uniquement binaires. En particulier, le modèle apprend à mettre l'accent sur les signaux émotionnels de haute intensité tout en réduisant naturellement l'ambiguïté associée aux cas de faible intensité ou aux cas limites.

p07-01.png

Tableau 3 : Résultats de la prédiction d'émotion multi-étiquettes F1 macro (à gauche) et résultats de la prédiction de l'intensité émotionnelle (à droite) utilisant la corrélation de Pearson. Les meilleurs scores de performance sont mis en évidence en gras. Tous les LLM open source évalués sont des versions ajustées par instructions.

## 5.2. Prédiction de l'intensité émotionnelle

Le tableau 4 présente les résultats de la prédiction d'intensité. Comme toutes les langues éthiopiennes ne sont pas incluses lors du pré-entraînement, mBERT fonctionne moins bien; les performances légèrement meilleures sur orm et som pourraient être dues au fait que ces langues utilisent l'écriture latine et partagent un certain vocabulaire. De même, dans la tâche de classification des émotions, AfroXLMR-Social atteint la plus haute performance en prédiction d'intensité. Les LLM en prédiction d'intensité sont moins performants que dans la tâche de classification des émotions, cela pourrait être dû au fait que la subjectivité et la complexité de la prédiction de l'intensité des émotions posent un plus grand défi même pour les langues bien dotées, telles que l'anglais (Muhammad et al., 2025a). Les résultats globaux montrent que la compréhension des émotions et la prédiction des intensités à partir du texte sont difficiles.

Comment les LLM aident-ils à l'annotation de l'émotion et de son intensité pour les langues à faibles ressources? Les LLM de l'état de l'art, tels que GPT, démontrent des performances proches du niveau humain dans la génération d'annotations de haute qualité sur l'émotion et l'intensité pour l'anglais (Pavlovic et Poesio, 2024; Bagdon et al., 2024). Cependant, pour les langues à faibles ressources, leurs performances chutent considérablement - en dessous de 50% pour toutes les langues éthiopiennes. Un examen plus approfondi des sorties de prédiction de GPT révèle que le modèle tente souvent de traduire le texte d'entrée en anglais avant de prédire les émotions et leurs intensités correspondantes (particulièrement pour les langues en système d'écriture éthiopien telles que amh et tir), malgré les instructions explicites de l'invite d'éviter les explications ou les traductions. Par conséquent, le modèle produit fréquemment "aucune émotion" et "aucune intensité" pour ces langues.

p08-01.png

Tableau 4 : Résultats de prédiction d'émotions interlingues. Résultats de l'entraînement avec toutes les langues sauf la langue mise de côté (à gauche) et colonne de l'entraînement avec uniquement des systèmes d'écriture similaires (à droite). Les meilleures performances sont mises en évidence en gras.

p08-02.png

Figure 3 : Analyse des erreurs d'émotion à travers les langues et les étiquettes d'émotion des meilleurs LLMs (GPT-4.1-mini 5-shot). Gold Count est le nombre d'étiquettes annotées par des humains, Correct Count est le nombre d'étiquettes que le modèle a prédites correctement à partir du nombre total donné de Gold Count, et Predicted Count est le nombre total de prédictions du modèle pour cette émotion spécifique.

## 5.3. Classification interlingue d'émotions

Comment fonctionne le transfert interlingue des émotions parmi les langues éthiopiennes ? Le tableau 4 présente les résultats des expériences d'apprentissage par transfert interlingue. AfroXLMR-Social obtient à nouveau les meilleures performances pour les évaluations interlingues car il inclut toutes les langues éthiopiennes ciblées lors du pré-entraînement. Globalement, en comparant les résultats interlingues dans tous les paramètres multilingues et uniquement à système d'écriture similaire, toutes les langues ont bénéficié de l'entraînement multilingue. Plus précisément, l'amharique (amh) et le tigrigna (tir) ont obtenu des performances de transfert plus élevées, probablement parce que les deux utilisent le système d'écriture éthiopien (Ge'ez).

Parmi les modèles de type BERT, mBERT obtient les plus mauvaises performances, car aucune des langues cibles n'a été incluse lors de son pré-entraînement. Le modèle AfroLM est le deuxième moins performant, car il n’inclut que l’amharique (amh) dans son pré-entraînement.

Analyse des erreurs Nous avons mené une analyse détaillée des prédictions pour la prédiction des émotions et de l'intensité afin de comprendre pourquoi les LLMs (spécifiquement GPT-4.1-mini 5-shot dans cette analyse) ont des performances inférieures à celles des modèles de type BERT. La figure 3 présente des statistiques détaillées, y compris le nombre d'étiquettes annotées par des humains (Gold Count), le nombre d'étiquettes prédites correctement (Correct Count) parmi le total des étiquettes gold et le nombre total de prédictions faites par le modèle pour chaque émotion (Predicted Count). Sur la base des statistiques: 1) Le nombre d'étiquettes correctement prédites est constamment inférieur au nombre d'étiquettes de référence, et 2) La plupart du temps, le modèle a tendance à sur-prédire, à l'exception de la classe d'émotion de dégoût à travers les langues. Bien que l'émotion de dégoût ait l'une des distributions les plus élevées entre les langues dans le jeu de données EthioEmo, elle est prédite moins fréquemment que les autres classes d'émotions. Une tendance similaire est observée dans les résultats de prédiction d'intensité, où la plupart des erreurs sont des sur-prédictions, par exemple, l'attribution d'intensités d'émotion à des instances qui ne sont pas étiquetées avec une émotion, et la prédiction d'intensités 2 (moyenne) et 3 (haute) pour les instances qui ont des annotations de faible intensité.

## 6. Conclusion

Dans ce travail, nous avons étendu le jeu de données EthioEmo sur les émotions en ajoutant l'intensité des émotions correspondantes étiquetées. En utilisant le jeu de données, nous expérimentons la classification multi-étiquettes des émotions, la prédiction de l'intensité des émotions et l'apprentissage par transfert interlingue parmi les langues éthiopiennes. Généralement, le modèle de langage centré sur l'Afrique tel qu'AfroXLMR-Social, qui inclut les langues d'évaluation pendant le pré-entraînement, obtient les meilleures performances pour l'émotion, l'intensité et la transférabilité interlingue de l'émotion entre les langues éthiopiennes. Cet ensemble de données et ce benchmark contribueront au développement d’une tâche d’évaluation des émotions plus robuste pour les langues à faibles ressources. Dans les travaux futurs, nous prévoyons de publier les données au niveau de l'annotateur et suggérons de modéliser les données au niveau de l'annotateur au lieu de faire le vote majoritaire, car le vote majoritaire ne prend pas en compte les perspectives minoritaires des annotateurs pour les tâches subjectives de TALN telles que l'analyse des émotions et la prédiction de l'intensité des émotions.

## Limites

Notre travail n'est pas sans limitation et nous avons identifié les limitations suivantes avec les orientations futures.

Nombre limité d'annotateurs par instance Bien qu'il soit courant d'annoter des émotions multi-étiquettes en utilisant trois annotateurs par instance, comme pour le jeu de données GoEmotions (Demszky et al., 2020), l'intensité des émotions WRIME (Kajiwara et al., 2021), et d'autres, il est recommandé que plus il y a d'annotateurs, plus la qualité du jeu de données est élevée (Troiano et al., 2021; Suzuki et al., 2022). Par exemple, l’intensité de l’émotion correspondante de l’ensemble de données BRIGHTER (Muhammad et al., 2025a) est annotée par un minimum de cinq annotateurs. Sur la base de notre portée, nous annotons l'intensité en utilisant seulement un minimum de trois évaluateurs par instance, et amh a cinq annotateurs par instance. Les travaux futurs peuvent ajouter plus d'annotations en plus de nos trois annotateurs pour une meilleure qualité de l'intensité de l'émotion.

Limitation du vote majoritaire En ce qui concerne la décision de l'intensité finale, nous avons déterminé l'étiquette d'intensité en utilisant le vote majoritaire et la moyenne seuil des valeurs d'intensité. Cette approche peut ne pas intégrer tous les points de vue des annotateurs, car c'est l'inconvénient général du vote majoritaire. Nous prévoyons de rendre les données au niveau de l’annotateur accessibles au public et de les ouvrir pour une exploration plus approfondie afin de déterminer l’intensité finale des émotions. Alternativement, il peut être utilisé pour modéliser les perspectives des annotateurs sans appliquer un vote majoritaire.

Évaluation d'un nombre limité de modèles Nous avons évalué un nombre limité de LLM dans une configuration zero-shot en fonction de nos limites de ressources. Cette évaluation peut être étendue en incluant davantage de LLMs open source, de LLMs propriétaires et diverses configurations d'évaluation few-shot. De plus, les données peuvent être explorées de nombreuses façons, par exemple si certaines émotions ou langues sont plus subjectives que d'autres.

## Considérations éthiques

Comme nous l’avons commencé à partir d’un ensemble de données publié précédemment (Belay et al., 2025b), l’annotation, la perception et l’expression de l’intensité émotionnelle sont subjectives et nuancées car elles sont fortement liées aux aspects sociodémographiques (par exemple, contexte culturel, groupe social, expériences personnelles, contexte social). Ainsi, nous ne pouvons jamais vraiment identifier comment on se sent en se basant uniquement sur les extraits de texte donnés avec une certitude absolue. Nous assurons une analyse juste et honnête tout en menant notre travail de manière éthique et sans nuire à personne.

## 7. Références bibliographiques

Abdullah Al Maruf, Fahima Khanam, Md Mahmudul Haque, Zakaria Masud Jiyad, Muhammad Firoz Mridha, and Zeyar Aung. 2024. Challenges and opportunities of text-based emotion detection: a survey. IEEE access, 12:18416–18450.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Christopher Bagdon, Prathamesh Karmalkar, Harsha Gurulingappa, and Roman Klinger. 2024. "You are an expert annotator": Automatic Best–Worst-Scaling Annotations for Emotion Intensity Modeling" . In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 7924–7936, Mexico City, Mexico. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Idris Abdulmumin, Abinew Ali Ayele, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025a. AfroXLMR-Social: Adapting Pre-trained Language Modelsfor African Languages Social Media Text. arXiv preprint arXiv:2503.18247.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025b. Evaluating the Capabilities of Large Language Models for Multi-label Emotion Understanding. In Long Cheng, Qihao Shao, Christine Zhao, Sheng Bi, and Gina-Anne Levow. 2024. TEII: Think, Explain, Interact and Iterate with Large Language Models to Solve Cross-lingual Emotion Detection. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 495–504, Bangkok, Thailand. Association for Computational Linguistics.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking Embedding Coupling in Pre-trained Language Models. In International Conference on Learning Representations.

Alexandra Ciobotaru, Mihai Vlad Constantinescu, Liviu P. Dinu, and Stefan Dumitrescu. 2022. RED v2: Enhancing RED Dataset for Multi-Label Emotion Detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 1392–1399, Marseille, France. European Language Resources Association.

Jacob Cohen. 1960. A coefficient of Agreement for Nominal Scales. Educational and psychological measurement, 20(1):37–46.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised Cross-lingual Representation Learning at Scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

DeepMind. 2025. Gemini 2.5: Our most intelligent AI model. https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/. [Accessed 15-10-2025].

Dorottya Demszky, Dana Movshovitz-Attias, Jeongwoo Ko, Alan Cowen, Gaurav Nemade, and Sujith Ravi. 2020. GoEmotions: A Dataset of Fine-Grained Emotions. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4040–4054, Online. Association for Computational Linguistics.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A Self-Active Learning-based Multilingual Pretrained Language Model for 23 African Languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The Llama 3 Herd of Models. arXiv e-prints, pages arXiv–2407.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT Sentence Embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics, pages 878–891, Dublin, Ireland. Association for Computational Linguistics.

Mauajama Firdaus, Hardik Chauhan, Asif Ekbal, and Pushpak Bhattacharyya. 2020. MEISD: A Multimodal Multi-Label Emotion, Intensity and Sentiment Dialogue Dataset for Emotion Recognition and Sentiment Analysis in Conversations. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4441–4453, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Salvatore Giorgi, João Sedoc, Valentin Barriere, and Shabnam Tafreshi. 2024. Findings of WASSA 2024 Shared Task on Empathy and Personality Detection in Interactions. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 369–379, Bangkok, Thailand. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, et al. 2025. Deepseek-r1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning. arXiv preprint arXiv:2501.12948.

Pengcheng He, Jianfeng Gao, and Weizhu Chen. 2021. DeBERTaV3: Improving DeBERTa using ELECTRA-Style PreTraining with Gradient-Disentangled Embedding Sharing.

Katie Hoemann, Yeasle Lee, Èvelyne Dussault, Simon Devylder, Lyle H Ungar, Dirk Geeraerts, and Batja Mesquita. 2025. The construction of emotional meaning in language. Communications Psychology, 3(1):99.

Ram Mohan Rao Kadiyala. 2024. Cross-lingual Emotion Detection through Large Language Models. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 464–469, Bangkok, Thailand. Association for Computational Linguistics.

Tomoyuki Kajiwara, Chenhui Chu, Noriko Takemura, Yuta Nakashima, and Hajime Nagahara. 2021. WRIME: A New Dataset for Emotional Intensity Estimation with Subjective and Objective Annotations. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2095–2104, Online. Association for Computational Linguistics.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, et al. 2025. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Sofie Labat, Naomi Ackaert, Thomas Demeester, and Veronique Hoste. 2022. Variation in the Expression and Annotation of Emotions: A Wizard of Oz Pilot Study. In Proceedings of the 1st Workshop on Perspectivist Approaches to NLP @LREC2022, pages 66–72, Marseille, France. European Language Resources Association.

Jindřich Libovický, Rudolf Rosa, and Alexander Fraser. 2019. How Language-Neutral is Multilingual BERT?

Kristína Machová, Martina Szabóova, Ján Paralič, and Ján Mičko. 2023. Detection of emotion by text analysis using machine learning. Frontiers in Psychology, Volume 14 - 2023.

Aaron Maladry, Pranaydeep Singh, and Els Lefever. 2024. Findings of the WASSA 2024 EXALT shared task on Explainability for Cross-Lingual Emotion in Tweets. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 454–463, Bangkok, Thailand. Association for Computational Linguistics.

Abdullah Al Maruf, Fahima Khanam, Md. Mahmudul Haque, Zakaria Masud Jiyad, M. F. Mridha, and Zeyar Aung. 2024. Challenges and Opportunities of Text-Based Emotion Detection: A Survey. IEEE Access, 12:18416–18450.

Sonia Xylina Mashal and Kavita Asnani. 2017. Emotion intensity detection for social media data. In 2017 International Conference on Computing Methodologies and Communication (ICCMC), pages 155–158.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 Task 1: Affect in Tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, LA, USA. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufiño, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Alexander Panchenko, Andrew Piper, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics, pages 8895–8916, Vienna, Austria. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval Task 11: Bridging the Gap in Text-Based Emotion Detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual Emotion Intensity Prediction. In Proceedings of the Third Workshop on Computational Modeling of People's Opinions, Personality, and Emotion's in Social Media, pages 140–152, Barcelona, Spain (Online). Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small Data? No Problem! Exploring the Viability of Pretrained Multilingual Language Models for Low-resourced Languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Emily Öhman, Marc Pàmies, Kaisla Kajava, and Jörg Tiedemann. 2020. XED: A Multilingual Dataset for Sentiment Analysis and Emotion Detection. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6542–6552, Barcelona, Spain (Online). International Committee on Computational Linguistics.

OpenAI, Ananya Kumar, Juahui Yu, John Hallman, and Michelle Pokrass et al. 2025. Introducing GPT-4.1 in the API. https://openai.com/index/gpt-4-1/. Accessed: 2025-10-22.

Maja Pavlovic and Massimo Poesio. 2024. The Effectiveness of LLMs as Annotators: A Comparative Overview and Empirical Analysis of Direct Representation. In Proceedings of the 3rd Workshop on Perspectivist Approaches to NLP (NLPerspectives) @ LREC-COLING 2024, pages 100–110, Torino, Italia. ELRA and ICCL.

Jiaxin Pei, Aparna Ananthasubramaniam, Xingyao Wang, Naitian Zhou, Apostolos Dedeloudis, Jackson Sargent, and David Jurgens. 2022. POTATO: The Portable Text Annotation Tool. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 327–337, Abu Dhabi, UAE. Association for Computational Linguistics.

Rafael Pereira, Carla Mendes, Jose Ribeiro, Roberto Ribeiro, Rolando Miragaia, Nuno Rodrigues, Nuno Costa, and António Pereira. 2024. Systematic review of emotion detection with computer vision and deep learning. Sensors, 24(11):3484.

Hubert Plisiecki, Piotr Koc, Maria Flakus, and Artur Pokropek. 2025. Predicting emotion intensity in polish political texts: comparing supervised models and large language models in a low-resource language. Quality & Quantity, 59:3405--3427.

Abu Bakar Siddiqur Rahman, Hoang-Thang Ta, Lotfollah Najjar, Azad Azadmanesh, and Ali Saffet Gönul. 2024. DepressionEmo: A novel dataset for multilabel classification of depression emotions. Journal of Affective Disorders, 366:445–458.

Octavio Sánchez-Velázquez and Gerardo E Sierra. 2016. Let's Agree to Disagree: Measuring Agreement between Annotators for Opinion Mining Task. Research on computing science, 110:9–19.

Patrick Schober, Christa Boer, and Lothar A Schwarte. 2018. Correlation Coefficients: Appropriate use and Interpretation. Anesthesia & analgesia, 126(5):1763–1768.

Gopendra Vikram Singh, Priyanshu Priya, Mauajama Firdaus, Asif Ekbal, and Pushpak Bhattacharyya. 2022. EmoInHindi: A Multi-label Emotion and Intensity Annotated Dataset in Hindi for Emotion Recognition in Dialogues. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 5829–5837, Marseille, France. European Language Resources Association.

Haruya Suzuki, Sora Tarumoto, Tomoyuki Kajiwara, Takashi Ninomiya, Yuta Nakashima, and Hajime Nagahara. 2022. Emotional Intensity Estimation based on Writer's Personality. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing: Student Research Workshop, pages 1–7, Online. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, Dietrich Klakow, and Seid Muhie Yimam. 2024. EthioLLM: Multilingual Large Language Models for Ethiopian Languages with Task Evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352, Torino, Italia. ELRA and ICCL.

Enrica Troiano, Sebastian Padó, and Roman Klinger. 2021. Emotion Ratings: How Intensity, Annotation Confidence and Agreements are Entangled. In Proceedings of the Eleventh Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis, pages 40–49, Online. Association for Computational Linguistics.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed H. Chi, Quoc V. Le, and Denny Zhou. 2022. Chain-of-thought prompting elicits reasoning in large language models. In Proceedings of the 36th International Conference on Neural Information Processing Systems, NIPS '22, Red Hook, NY, USA. Curran Associates Inc.

Fa Zhang, Jian Chen, Qian Tang, and Yan Tian. 2024a. Evaluation of emotion classification schemes in social media text: an annotation-based approach. BMC psychology, 12(1):503.

Jinghui Zhang, Yuan Zhao, Siqin Zhang, Ruijing Zhao, and Siyu Bao. 2024b. Enhancing Cross-Lingual Emotion Detection with Data Augmentation and Token-Label Mapping. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 528–533, Bangkok, Thailand. Association for Computational Linguistics.

Junbo Zhang, Qi Chen, Jiandong Lu, Xiaolei Wang, Luning Liu, and Yuqiang Feng. 2024c. Emotional expression by artificial intelligence chatbots to improve customer satisfaction: Underlying mechanism and boundary conditions. Tourism Management, 100:104835.

Xiliang Zhu, Shayna Gardiner, Tere Roldán, and David Rossouw. 2024. The Model Arena for Cross-lingual Sentiment Analysis: A Comparative Study in the Era of Large Language Models. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 141–152, Bangkok, Thailand. Association for Computational Linguistics.

Caleb Ziems, William Held, Omar Shaikh, Jiaao Chen, Zhehao Zhang, and Diyi Yang. 2024. Can large language models transform computational social science? Computational Linguistics, 50(1):237–291.

## Annexe

## A. Paramètres d'entraînement/d'essai du modèle

Les hyperparamètres d'ajustement fin des PLM à encodeur seul sont époques 3, lrate = 5e-5, max-token 256 et taille de lot 8.

Invite de classification multi-étiquettes des émotions :

"Evaluate whether the author of the following text conveys the emotion {{EMOTION}}. Think step by step before you answer. Answer with ONLY 'yes' or 'no'. Do not provide any explanation. Text: {text} "

p15-01.png

## B. Résultats supplémentaires

Le tableau 5 présente les résultats détaillés à chaque niveau de classe d'émotion à partir du meilleur modèle AfroXLMR-Social (Belay et al., 2025a).

p15-02.png

Tableau 5: Résultats au niveau de la classe émotionnelle du meilleur modèle (AfroXLML-Social).

## C. Co-occurrence d'émotions

La figure 4 montre la co-occurrence entre les classes d'émotions. Constamment dans toutes les langues, la colère et le dégoût sont les émotions les plus courantes qui apparaissent ensemble. La colère, le dégoût et la joie sont les trois émotions ayant le plus haut niveau d'intensité, car elles ont également le plus de statistiques parmi les autres émotions, telles que la peur et la surprise.

p16-01.png

Figure 4 : Co-occurrence des émotions à travers les six émotions de base et les langues

## D. Distribution d'étiquettes émotionnelles

La figure 5 montre la distribution des étiquettes d'émotion à travers les langues. Comme EthioEmo est annoté dans une approche d'émotion multi-étiquettes, un texte peut n'avoir aucune émotion, une, deux, plusieurs ou toutes les étiquettes d'émotion; la plupart des instances dans toutes les langues ont une seule étiquette d'émotion.

p16-02.png

Figure 5 : Statistiques d'émotions dans le nombre d'étiquettes d'émotions pour chaque instance. La plupart des instances du jeu de données ont une seule étiquette d'émotion. L'amharique (1600) et le tigrigna (758) ont une instance de double émotion comparativement plus élevée que l'oromo (371) et le somali (285).

## E. Analyse de prédiction des intensités émotionnelles

Le tableau 3 montre les distributions de prédiction de GPT (GPT-4.1-mini 5-shot) des échelles d'intensité de 0 (aucune) à 3 (élevée) pour l'émotion correspondante et à travers les langues.

p17-01.png

Tableau 6 : Distribution de l'intensité des émotions selon les langues. Les niveaux d'intensité sont définis comme suit : 0 = absence d'émotion, 1 = faible, 2 = moyenne et 3 = forte pour chaque catégorie d'émotion correspondante. Gold indique le nombre d'instances annotées par des humains, Correct représente le nombre d'instances que le modèle a correctement prédites parmi les étiquettes Gold, et Pred. (Prédiction) correspond au nombre total d'instances que le modèle a prédites pour ce niveau d'intensité spécifique. Les résultats sont obtenus à partir du meilleur LLM performant, GPT-4.1-mini, évalué dans un cadre de 5-shot.

## F. Détails du modèle, articles, et son nom Hugging-face

LaBSE (Feng et al., 2022) - sentence-transformers/LaBSE

RemBERT (Chung et al., 2021) - google/rembert

XLM-RoBERTa - FacebookAI/xlm-roberta-base (large) (Conneau et coll., 2020)

mDeBERTa (He et coll., 2021) - microsoft/mdeberta-v3-base

mBERT (Libovický et al., 2019) - google-bert_bert-base-multilingual-cased

EthioLLM (Tonja et al., 2024) - EthioNLP/EthioLLM-l-70K : modèles multilingues pour cinq langues éthiopiennes (amh, gez, orm, som, et tir) et l'anglais.

AfriBERTa (Ogueji et al., 2021) - castorini/afriberta_large : pré-entraîné sur 11 langues africaines. Il comprend nos quatre langues éthiopiennes cibles.

AfroXLMR (Alabi et al., 2022) - Davlan/afro-xlmr-large-61L (76L) - adapté de XLM-R-large (Conneau et al., 2020) (a deux versions: 61 et 76 langues) pour les langues africaines, y compris les quatre langues éthiopiennes et les langues à ressources élevées telles que l'anglais, le français, le chinois et l'arabe.

AfroLM (Dossou et al., 2022) - bonadossou/afrolm_active_learning - un modèle multilingue pré-entraîné sur 23 langues africaines, y compris amh et orm des langues éthiopiennes.

AfroXLMR-Social (Belay et al., 2025a) - Tadesse/AfroXLMR-Social - un modèle multilingue pré-entraîné sur 23 langues africaines, y compris amh et orm des langues éthiopiennes.

DeepSeek-R1-70 (Guo et al., 2025) - deepseek-ai/DeepSeek-R1-Distill-Llama-70B

Gemma-3-12B (Kamath et al., 2025) - google/gemma-3-12b-it

Llama-3.1-8B (Dubey et al., 2024) - meta-llama/Llama-3.1-8B-Instruct

Llama-3.3-70B (Grattafiori et al., 2024) - meta-llama/Llama-3.3-70B-Instruct

## G. Directives d'annotation

Sur la base des guides d'annotation précédents sur l'émotion et son intensité correspondante pour d'autres langues, nous avons préparé des guides d'annotation sur l'intensité. Nous avons demandé aux annotateurs laquelle des options ci-dessous décrit le mieux les sentiments du narrateur (sélectionnez une option pour chaque ligne): Pour l'annotation d'intensité, nous avons employé des locuteurs natifs de chaque langue. Nous avons fourni des guides d'annotation détaillés avec des exemples de texte, des étiquettes d'émotion et chaque niveau d'intensité des émotions. Nous avons rémunéré les annotateurs à un taux horaire en Éthiopie. Au total, 20 hommes et cinq femmes ont participé à l'annotation. Leur statut académique est une licence ou au-dessus.

p18-01.png

## G.1. Catégories et définitions des émotions

Joie : Expressions de bonheur, de plaisir ou de contentement. Considérez le bonheur comme une catégorie large qui comprend: joyeux, exalté, content, gai, heureux, ravi, joyeux, satisfait, extatique, optimiste, heureux, etc. "Je viens de réussir mes examens ! "

Tristesse : Expressions de malheur, de chagrin ou de déception. Considérez la tristesse comme une catégorie large qui inclut : mélancolique, abattu, morose, brisé, nostalgique, en deuil, abattu, découragé, consterné, etc. « Ma famille me manque tellement. Ça a été une année difficile. »

Colère : Expressions de frustration, d'irritation ou de rage. Considérez la colère comme une catégorie large qui comprend: irritée, agacée, aggravée, indignée, rancunière, offensée, exaspérée, livide, irritée. etc. "Pourquoi internet est-il si lent aujourd'hui ?!"

Peur : Expressions d’anxiété, d’appréhension ou d’effroi. Considérez la peur comme une catégorie large qui comprend: effrayé, alarmé, craintif, intimidé, paniqué, méfiant, terrible, secoué, etc. "Un énorme orage arrive vers nous. J'espère que tout le monde restera en sécurité."

Surprise: Expressions d'étonnement ou d'événements inattendus. Considérez la surprise comme une catégorie large qui inclut : déconcerté, perplexe, étonné, émerveillé, surpris, stupéfait, déconcerté, choqué, médusé, confondu, stupéfait, etc. « Je n’arrive pas à croire qu’il me l’ait proposé ! »

Dégoût : Une réaction à quelque chose d'offensant ou de désagréable. Considérez le dégoût comme incluant la distinction d'un individu ou d'une organisation uniquement en fonction de leur identité/humanité, c'est-à-dire la religion, l'ethnicité, la langue, et les mots insultants, méprisants ou obscènes. Cela signifie détester une personne pour son humanité. "Je déteste les noirs"

Instructions sommaires Lisez attentivement les instructions détaillées avant de procéder à la tâche. Vous recevrez une phrase linguistique tirée au hasard d'un média social (X, commentaires vidéo et titres de nouvelles) et des options à choix multiples pour les émotions ressenties par le narrateur. Marquez toutes les options qui s'appliquent. Les options correspondent à sept émotions (colère, tristesse, peur, dégoût, bonheur et surprise). Sélectionnez l'intensité de l'émotion choisie sur une échelle allant de l'absence d'émotion, d'une légère émotion, d'une émotion modérée à une émotion élevée.

Contrôle de la qualité Certaines questions ont des réponses correctes prédéterminées. Si vous marquez ces questions incorrectement, nous vous donnerons un retour immédiat dans une boîte pop-up. Une mauvaise réponse occasionnelle est acceptable. Cependant, si le taux de mauvaises réponses est élevé (p. ex., > 20 %), tous les HIT peuvent être rejetés.

## G.2. Résultats supplémentaires des LLMs

Le tableau 7 présente des résultats supplémentaires des LLM en 0-shot et 5-shot. Sur toutes les langues testées, les modèles Gemma-3 surpassent systématiquement la concurrence, avec la variante 12b obtenant les scores les plus élevés dans les deux configurations 0-shot et 5-shot. Alors que la plupart des modèles montrent des gains de performance en passant des invites 0-shot aux invites 5-shot, d'autres, comme LLaMa-3.1 et Ministral-8b, présentent parfois une dégradation ou une stagnation de la performance, suggérant une difficulté avec l'apprentissage en contexte dans ces langues peu dotées.

p20-01.png

Tableau 7 : Résultats supplémentaires des LLMs en 0-shot et 5-shot.
