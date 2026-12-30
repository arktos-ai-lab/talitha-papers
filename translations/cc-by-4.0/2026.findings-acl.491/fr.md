> Machine translation (fr) of "FrameNet-Cultures: A Benchmark for Evaluating LLMs via Cross-Cultural Frame Semantics" by Neda Jamshidi, Anders Søgaard, Monica Bianchini, https://aclanthology.org/2026.findings-acl.491/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## FrameNet-Cultures : un banc d'essai pour évaluer les LLM via la sémantique des cadres interculturels

Neda Jamshidi, Anders Søgaard, Monica Bianchini

**Affiliations**  
Neda Jamshidi1,2, Anders Søgaard1, Monica Bianchini2  
1University of Copenhagen, Denmark  
2University of Siena, Italy  
, , 

## Résumé

Les grands modèles de langage (LLMs) présentent des biais culturels, mais les bancs d'essai existants reposent sur des questionnaires fermés et spécifiques au domaine. Nous introduisons FRAMENET-CULTURES, un banc d'essai pour évaluer l'alignement culturel dans les LLMs basé sur la sémantique de cadre de style Fillmore. En utilisant l'encyclopédie EveryCulture, nous construisons un lexique de 18 cadres culturels (par exemple, salutation, éducation des enfants) à travers 20 pays, en le traitant comme une référence structurée pour la comparaison plutôt que comme une représentation définitive des sociétés contemporaines. Pour chaque cadre, nous invitons cinq grands LLMs—ChatGPT-5, Gemini-2.5-Flash, Mistral-Large, Qwen-3-Max, DeepSeek-V3.2—à générer trois fois des instantiations ouvertes, qui sont annotées manuellement et binarisées. Nous mesurons l'alignement avec des profils de niveau pays et continent en utilisant la distance de Hamming normalisée, et validons la reconnaissabilité culturelle par une évaluation humaine des dialogues générés. Sous l'invite culturellement neutre, les résultats s'alignent le plus étroitement sur les profils européens, suivis par les profils asiatiques et américains, ce qui indique un schéma cohérent entre les modèles. Avec l'invite spécifique à la culture, les modèles se déplacent vers les régions cibles, s'alignant le plus fortement avec l'Afrique pour l'Éthiopie et avec l'Asie pour l'Inde. FRAMENET-CULTURES est le premier benchmark ouvert pour l’alignement culturel basé sur la sémantique des cadres. Les données, les invites et les annotations sont accessibles au public sur https://github.com/neda-jamshidi/FrameNet-Cultures.

## 1 Introduction

Les grands modèles de langage (LLM) génèrent régulièrement des descriptions culturellement riches de pratiques sociales telles que la nourriture, les salutations, la parenté et la religion. Malgré cette apparente fluidité, nous manquons de méthodes rigoureuses pour évaluer si ces résultats reflètent des cultures humaines authentiques ou produisent plutôt des représentations homogénéisées qui s’alignent systématiquement sur les régions dominantes, en particulier l’Europe (Blodgett et al., 2020; Bender et al., 2021; Hershcovich et al., 2022). Les paradigmes d'évaluation actuels ont du mal à distinguer la variation culturelle authentique de la mimique culturelle de surface entraînée par les présupposés d'entraînement, rendant difficile l'évaluation de la diversité culturelle significative capturée par les LLM. Les approches existantes s'appuient sur des systèmes de questions-réponses fermées ou des dimensions culturelles prédéfinies (Wang et al., 2024; Chiu et al., 2024), limitant leur capacité à capturer les structures culturelles latentes émergentes dans la génération ouverte (Pawar et al., 2024; Shen et al., 2024). La structure culturelle latente façonne la manière dont les modèles généralisent les connaissances culturelles même lorsque la culture n'est pas explicitement interrogée. En conséquence, nous manquons de méthodes pour comparer directement les représentations culturelles induites par le modèle avec les structures de référence ethnographiques de manière quantitative et interprétable.

p01-01.png

Figure 1 : Pipeline de construction et d'évaluation de banc d'essai, de l'extraction de cadres et de la génération de modèles à l'annotation, à la binarisation des caractéristiques et à l'analyse basée sur l'ACP (voir les sections 3 et 4).

Questions de recherche. Cette étude aborde la question primordiale:

## Énoncé du problème

Dans quelle mesure les LLMs reproduisent-ils, déforment-ils ou homogénéisent-ils les structures culturelles issues de sources ethnographiques, et comment ces représentations s'alignent-elles sur les régions dominantes et évoluent-elles sous différentes stratégies d'invite ?

Plus précisément, nous explorons quatre questions de recherche:

RQ1 : Comment les LLM représentent-ils les pratiques culturelles dans le cadre d'invites ouvertes et neutres sur le plan culturel ?

RQ2 : Dans quelle mesure les profils culturels induits par les modèles s'alignent-ils avec les références ethnographiques aux niveaux des pays et des continents ?

RQ3 : Quels schémas systématiques de biais régional et d'homogénéisation émergent à travers les modèles et les domaines culturels ?

RQ4 : Dans quelle mesure le conditionnement culturel explicite peut-il déplacer ces représentations vers les cultures cibles?

Cadrage de la tâche. FRAMENET-CULTURES évalue la structure culturelle ouverte: les modèles génèrent des instanciations de formes libres de cadres abstraits fondés sur la sémantique des cadres (Fillmore, 1982; Baker et al., 1998). Des représentations culturelles latentes sont déduites de ces générations et comparées à des références ethnographiques. Cela contraste avec (i) les bancs d'essai culturels de forme fermée qui s'appuient sur des dimensions prédéfinies ou des énoncés explicites, et (ii) les configurations d'évaluation où les attributs culturels sont directement spécifiés. Dans FRAMENET-CULTURES, les modèles ne reçoivent pas d'inventaires de caractéristiques ou de profils culturels ; la structure culturelle doit émerger de la génération. Sous invite conditionnée par la culture, les cultures cibles sont spécifiées tout en conservant le même format, permettant une analyse contrôlée sans fuite directe.

Approche et résultats. Nous introduisons FRAMENET-CULTURES, un banc d'essai ouvert pour évaluer les structures culturelles latentes dans les LLMs. Nous extrayons et binarisons des caractéristiques culturelles pour 20 pays sur 18 cadres de l'encyclopédie EveryCulture et les comparons aux profils induits par le modèle générés pour chaque cadre à l'aide de trois invites par cinq modèles — ChatGPT-5, Gemini-2.5-Flash, Mistral-Large, Qwen-3-Max et DeepSeek-V3.2 (Figure 1). Sous invite culturellement neutre, tous les modèles présentent une homogénéisation et s'alignent le plus étroitement sur les profils culturels européens (distance de Hamming normalisée moyenne ≈ 0,40–0,43 entre les modèles), suivis par les profils asiatiques et américains, tandis que les régions africaines et océaniennes montrent un alignement plus faible (généralement ≈ 0,46–0,48 entre les modèles). Au niveau des pays, les pays à faible alignement comme l'Éthiopie et l'Inde affichent des distances nettement plus élevées (souvent > 0,5). Lorsque l'on invite explicitement les modèles à s'aligner sur les cultures cibles sélectionnées en fonction d'un faible alignement de référence (Inde et Éthiopie), les représentations se déplacent des clusters européens vers les régions correspondantes. Sous l'invite alignée sur l'Inde, les distances pour l'Inde diminuent à environ 0,35–0,40, l'Asie devenant le continent le plus proche (environ 0,38–0,43). Sous l'invite alignée sur l'Éthiopie, les distances pour l'Éthiopie diminuent à environ 0,34–0,36, l'Afrique devenant le continent le plus proche (environ 0,36–0,38). Cela indique une contrôlabilité cohérente mais partielle par les prompts, accompagnée d'un ancrage régional persistant. Ces résultats sont soutenus par l'évaluation humaine des dialogues générés, qui montre la plus haute reconnaissabilité culturelle sous une invite structurée et conditionnée par la culture.

Contributions. Nos contributions sont les suivantes : (1) FRAMENET-CULTURES, le premier banc d'essai ouvert pour évaluer les structures culturelles latentes dans les LLM en utilisant la sémantique des cadres; (2) un jeu de données ethnographiquement fondé de profils culturels binaires pour 20 pays sur 18 cadres; (3) un cadre d'évaluation unifié pour comparer les représentations culturelles induites par le modèle sous plusieurs régimes d'invite; (4) une analyse quantitative de l'alignement culturel, du biais et de l'homogénéisation en utilisant la distance de Hamming normalisée, l'agrégation au niveau du continent et l'ACP; et (5) la publication de toutes les données, des invites, des annotations et du code pour la reproductibilité.

Structure du papier. La section 2 passe en revue les travaux connexes, la section 3 détaille la création de l'ensemble de données, la section 4 présente les résultats expérimentaux, la section 5 présente les conclusions et les travaux futurs, et la section 6 discute des limites de la recherche.

## 2 Travaux connexes

TAL interculturel et connaissances situées culturellement. Les systèmes de TALN encodent des hypothèses culturellement situées façonnées par des données d’entraînement dominées par l’anglais, ce qui limite la généralisation interculturelle (Hershcovich et al., 2022; Blodgett et al., 2020; Bender et al., 2021). Cela a suscité un intérêt pour le bon sens culturel, qui varie selon les sociétés. Les travaux empiriques montrent une variation substantielle de la capacité des LLM à exprimer de telles connaissances (Shen et al., 2024), et que les éléments culturellement spécifiques entravent souvent la compréhension mutuelle, que les LLM ne capturent que partiellement (Saha et al., 2025). Plusieurs jeux de données construisent des connaissances culturelles via l'invite de LLM (MANGO) ou une extraction à grande échelle (CCSK) (Nguyen et al., 2024a,b), tandis que d'autres travaux se concentrent sur la diversité linguistique (Alwajih et al., 2025) ou l'adaptation culturelle dans le dialogue (Havaldar et al., 2025). Ces approches reposent principalement sur des annotations générées par le modèle ou pilotées par la tâche, limitant la comparaison avec des preuves indépendantes rédigées par des humains. En revanche, nous fondons l'évaluation sur l'encyclopédie ethnographique EveryCulture. La sémantique des cadres fournit une abstraction pour la comparaison interculturelle (Fillmore, 1982; Baker et al., 1998).

Benchmarks pour répondre aux questions culturelles. La connaissance culturelle est couramment évaluée via les systèmes de questions-réponses. CDEval et CulturalBench utilisent des questions à choix multiples ou rédigées par des humains (Wang et al., 2024; Chiu et al., 2024), tandis que BLEnD et MCEval étendent cela à des contextes multilingues et à l'analyse des biais (Myung et al., 2024; Huang et al., 2025). Des bancs d'essai multilingues et multimodaux à plus grande échelle suivent des paradigmes similaires (Vayani et al., 2024). Des jeux de données spécifiques à une région comme SaudiCulture et des configurations multi-agents comme CulturePark se concentrent également sur le rappel factuel ou l'adaptation stylistique plutôt que sur la représentation culturelle structurelle (Ayash et al., 2025; Li et al., 2024).

Alignement des valeurs culturelles et adaptabilité. Une autre ligne de travail compare les résultats de LLM aux données d'enquête sociologiques, montrant l'alignement avec les valeurs caractéristiques des pays anglophones et d'Europe du Nord (Tao et al., 2024). Les stratégies d'invite peuvent accroître l'alignement culturel apparent (AlKhamissi et al., 2024), tandis que les analyses fondées sur les dimensions de Hofstede révèlent des biais systématiques (Masoud et al., 2024). NORMAD évalue l'adaptabilité culturelle via des jugements basés sur les normes (Rao et al., 2025), mais se concentre sur la conformité au niveau de la décision plutôt que sur la structure latente. Les travaux connexes étudient également le biais culturel et le comportement des modèles de récompense (Mak et Luo, 2025; Zhang et al., 2025).

Ressources ethnographiques et enquêtes. Les ensembles de données culturelles structurées comme eHRAF, D-PLACE et WALS fournissent de précieuses ressources anthropologiques (Kirby et coll., 2016; Haspelmath et coll., 2005), mais sont rarement utilisés pour évaluer la structure culturelle générée. Des enquêtes récentes soulignent l'importance d'ancrer l'évaluation dans les connaissances rédigées par des humains (Hershcovich et al., 2022 ; Pawar et al., 2024).

Notre contribution. Les travaux antérieurs s'appuient sur des annotations générées par des modèles (Nguyen et al., 2024a,b; Alwajih et al., 2025), des bancs d'essai de systèmes de questions-réponses (Wang et al., 2024; Chiu et al., 2024; Ayash et al., 2025), ou des analyses d'alignement de valeurs (Tao et al., 2024; AlKhamissi et al., 2024; Masoud et al., 2024; Rao et al., 2025). En revanche, nous ancrons les représentations culturelles dans des données ethnographiques et les comparons directement aux profils induits par le modèle sous invite ouverte, permettant l'analyse de la structure culturelle latente.

## 3 Benchmark et construction d'ensembles de données

Notre objectif est de construire un banc d'essai ancré culturellement qui (i) capture la variation intersociétale à travers les domaines culturels, (ii) repose exclusivement sur des sources ethnographiques rédigées par des humains, et (iii) permet une comparaison systématique entre les représentations induites par les LLM et les structures culturelles documentées. Le pipeline se compose de cinq étapes (sections 3.1 à 3.5).

## 3.1 Source ethnographique et sélection du pays

Nous utilisons l'encyclopédie EveryCulture, une ressource anthropologique curatée fournissant des descriptions narratives de pratiques culturelles. Ses descriptions relativement cohérentes au niveau socio-culturel le rendent approprié pour l'annotation basée sur le cadre. À partir de cette source, nous sélectionnons 20 pays pour assurer une diversité géographique, linguistique et culturelle à travers l'Afrique, l'Asie, l'Europe, l'Océanie et les Amériques. La liste complète est fournie en Annexe A.

## 3.2 Identification de cadre

Nous définissons 18 cadres culturels correspondant à des domaines récurrents de la vie sociale quotidienne. Suivant la sémantique des cadres (Fillmore, 1982), chaque cadre est traité comme un scénario conceptuel structuré (par exemple, salutation, nourriture, mariage) décrit par des attributs culturellement pertinents. Les cadres sont dérivés par une lecture approfondie systématique des entrées EveryCulture, en retenant les domaines qui se répètent dans tous les pays sélectionnés afin d'assurer la comparabilité. La sélection est guidée par deux critères: (i) récurrence dans tous les pays sélectionnés, (ii) indépendance par rapport à la terminologie propre à chaque pays. Aucun LLM n'est utilisé dans la découverte des cadres ou la sélection des pays. L'inventaire qui en résulte comprend des domaines tels que la nourriture, les salutations, le mariage, la religion et la parenté. La liste complète est fournie en Annexe B.

## 3.3 Extraction de caractéristiques et binarisation

Pour chaque cadre, nous définissons manuellement 4 à 11 caractéristiques captant les attributs culturels saillants. Celles-ci correspondent à des éléments de cadre de style FrameNet, adaptés pour représenter des réalisations ancrées culturellement. L'extraction de caractéristiques est effectuée en lisant attentivement le texte ethnographique pour chaque cadre séparément dans tous les pays sélectionnés, et en identifiant des attributs récurrents et culturellement significatifs. Les caractéristiques sont sélectionnées en fonction de trois critères : (i) la récurrence dans les descriptions textuelles spécifiques à chaque cadre à travers les pays, (ii) l'ancrage explicite dans le texte source, et (iii) la définissabilité en tant qu'attributs structurels observables. Cela garantit que les caractéristiques sont à la fois empiriquement ancrées et systématiquement identifiables à travers les cultures. Les exemples de caractéristiques comprennent des attributs liés aux aliments tels que les ingrédients (p. ex., le riz) et les méthodes de préparation (p. ex., la friture), ainsi que les comportements de salutation (p. ex., la poignée de main, les baisers) et les pratiques d'éducation des enfants (p. ex., la participation de la famille élargie). Par rapport à la ressource FrameNet originale, qui contient environ 1 200 cadres avec 5 à 20 éléments de cadre chacun, notre représentation est intentionnellement compacte pour faciliter la comparaison interculturelle et l'analyse quantitative.

Annotation ethnographique binarisée. Chaque cadre est codé comme un vecteur binaire spécifique au pays, où 1 indique la présence et 0 indique l'absence. Ce codage permet une comparaison directe entre les sociétés et entre les descriptions rédigées par des humains et celles générées par un modèle. Une caractéristique est annotée comme présente si elle est explicitement indiquée ou peut être clairement déduite des descriptions EveryCulture, et absente autrement. La négation explicite et la non-mention sont traitées de manière équivalente comme des absences, assurant une correspondance conservatrice et cohérente du texte narratif aux représentations structurées. L'annotation suit une directive fixe basée sur l'interprétation sémantique plutôt que sur la correspondance de surface, avec des règles pour gérer la variation lexicale, les réalisations implicites et l'ambiguïté (Appendice C). Ce processus produit des profils ethnographiques pour 18 cadres à travers 20 pays, résultant en 360 instances (20 pays × 18 cadres), qui servent de référence (étalon) pour l'évaluation (Appendice D). Toutes les opérations d'identification des cadres, d'extraction des caractéristiques et d'annotation primaire sont effectuées par un seul annotateur possédant une expertise en traitement automatique des langues et en linguistique, en utilisant des lignes directrices normalisées. Pour évaluer la robustesse, un deuxième annotateur indépendant, ayant une formation en linguistique et une expérience préalable en annotation, a reproduit les annotations binarisées pour deux cadres (nourriture et mariage). Les annotations ont montré un accord élevé, indiquant que le protocole est reproductible selon les lignes directrices fournies.

## 3.4 Conception d'invites et échantillonnage de modèles

Pour obtenir des représentations culturelles induites par le modèle, nous interrogeons cinq LLM: ChatGPT-5 (OpenAI, 2025a), Gemini-2.5-Flash (Google DeepMind, 2024), Mistral-Large (Mistral AI, 2024), Qwen-3-Max (Alibaba Cloud, 2024) et DeepSeek-V3.2 (DeepSeek AI, 2025). Nous générons des données sous deux régimes d'invite.

1. Invites neutres sur le plan culturel. Pour chaque cadre, nous concevons trois invites ouvertes qui demandent des descriptions génériques, agnostiques de la société, de la façon dont une pratique culturelle se déroule généralement, sans nommer aucun pays ou caractéristique culturelle. Les invites suivent trois gabarits : basé sur la scène (une représentation observationnelle détaillée d'une instance typique), ouverture narrative (le début d'une histoire centrée sur un moment clé) et schéma généralisé (une description de haut niveau de la façon dont la pratique fonctionne à travers la société). Cette conception permet une analyse systématique des effets d'invite et de la robustesse des représentations culturelles induites par le modèle (annexe E). Chacun des 5 modèles est interrogé avec 3 invites par cadre sur 18 cadres, produisant 5 × 3 × 18 = 270 textes dans le cadre neutre sur le plan culturel. L'Appendice F fournit des exemples d'invites et de sorties pour le cadre du mariage.

2. Invites d'alignement vers une valeur aberrante. Pour évaluer l'adaptabilité culturelle, nous utilisons des invites qui demandent explicitement un alignement avec l'Inde et l'Éthiopie, sélectionnées comme valeurs aberrantes en raison de leur faible alignement sous des invites neutres sur le plan culturel. Nous utilisons exactement les mêmes modèles d'invite que dans le cadre culturel neutre, la seule modification étant l'inclusion explicite du nom du pays cible. Cela garantit une comparaison contrôlée entre la génération neutre et celle conditionnée culturellement. Pour chaque culture cible (Inde et Éthiopie), chacun des 5 modèles reçoit 3 invites sur 18 cadres, produisant 5 × 3 × 18 = 270 textes par culture. Cela donne 270 textes pour l'Inde et 270 textes pour l'Éthiopie. Avec les 270 textes neutres sur le plan culturel, cela donne un total de 810 textes générés. Des exemples d'invites et de modèles de résultats sont fournis aux annexes G et H.

## 3.5 Binarisation des textes générés par modèle

Les 810 textes générés par le modèle sont binarisés en utilisant le même schéma de caractéristiques et les mêmes lignes directrices que les données ethnographiques, par le même annotateur, assurant ainsi la cohérence entre les jeux de données. Chaque texte est mappé à un vecteur de caractéristiques binaires, où 1 indique la présence et 0 l'absence, suivant les mêmes critères d'annotation (Section 3.3). Cela donne un espace de caractéristiques partagées pour la comparaison directe entre les profils culturels humains et les représentations induites par LLM. L'ensemble de données ethnographiques comprend 360 instances, servant d'ensemble de référence pour l'évaluation.

## 4 Expériences

Nous évaluons les structures culturelles binarisées induites par le modèle, générées sous deux régimes d'invite sur 18 cadres, par rapport aux représentations ethnographiques étalon construites pour 20 pays sur tous les cadres, encodées en utilisant le même schéma de caractéristiques. Nous observons trois schémas cohérents. Premièrement, sous invite culturellement neutre, les représentations induites par le modèle présentent une homogénéisation culturelle et s'alignent le plus étroitement sur les profils européens. Deuxièmement, cet alignement centré sur l'Europe persiste à travers les niveaux d'agrégation (cadre, pays et continent), indiquant un biais régional systématique multi-échelle. Troisièmement, sous des invites de conditionnement culturel explicites, les représentations se déplacent vers les cultures cibles visées. Pour caractériser ces effets, nous analysons (i) l'alignement au niveau des pays et des continents, (ii) la structure au niveau du cadre, (iii) la sensibilité aux prompts, et (iv) la géométrie culturelle globale dans un espace de caractéristiques partagées. Toutes les comparaisons utilisent des vecteurs étalon ethnographiques dérivés de EveryCulture. Nous complétons ces analyses par une évaluation humaine basée sur des dialogues générés pour évaluer si les représentations structurelles que nous définissons sont reconnaissables comme culturellement fondées.

## 4.1 Métriques d'évaluation et agrégation

Nous quantifions l'alignement en utilisant la distance de Hamming normalisée (Hamming, 1950). Pour un cadre avec k caractéristiques binaires, soient x ∈ {0, 1}<sup>k</sup> le vecteur ethnographique étalon et y ∈ {0, 1}<sup>k</sup> le vecteur induit par le modèle:

p05-01.png

avec des valeurs dans [0, 1], où les valeurs plus faibles indiquent un alignement plus proche. Pour chaque modèle × prompt × cadre, les distances sont calculées pour toutes les générations et agrégées en utilisant la moyenne, le minimum et le maximum. Pour analyser la structure de niveau supérieur, nous agrégeons les représentations aux niveaux du pays et du continent en faisant la moyenne des vecteurs de caractéristiques binaires.

Nous appliquons également l'analyse en composantes principales (ACP) (Jolliffe, 2002). Soit X ∈ ℝ<sup>n×d</sup> la matrice de vecteurs de caractéristiques binaires, où n est le nombre d'échantillons et d est le nombre de caractéristiques. L'ACP calcule une projection de faible dimension Z = XW, où W contient les composantes principales. Nous utilisons cette projection pour visualiser les représentations culturelles dans un espace de faible dimension et analyser le regroupement, la dérive et l'homogénéisation entre les profils ethnographiques et les profils induits par le modèle.

## 4.2 Analyse au niveau des pays

Nous commençons avec les 270 instances générées par le modèle représentées dans l'espace des caractéristiques binarisées sous une invite culturellement neutre et analysons l'alignement au niveau du pays en comparant les profils induits par le modèle et ethnographiques à l'aide de la distance de Hamming normalisée, calculée pour chaque combinaison modèle × invite × pays et résumée à travers les cadres. Un schéma cohérent se dégage entre tous les modèles et invites: les pays européens présentent des distances plus faibles (alignement plus élevé), tandis que les pays africains et océaniens montrent des distances plus élevées, indiquant un alignement plus faible. Ce schéma est stable à travers les invites, suggérant qu'il n'est pas motivé par des formulations d'invite spécifiques. L'écart est quantitativement prononcé : l'Éthiopie présente systématiquement des distances moyennes supérieures à 0,5 à travers les modèles, tandis que les pays européens se situent dans une fourchette sensiblement plus basse (environ 0,37–0,44).

Les invites regroupées par modèle. Pour évaluer davantage la robustesse à la variation des prompts, nous agrégeons les prompts par modèle pour obtenir une comparaison Pays × Modèle basée sur la distance moyenne. Le même schéma d'alignement persiste après agrégation, l'Europe restant la région la plus proche et l'Éthiopie apparaissant systématiquement comme une valeur aberrante à grande distance. Cela indique que la variation entre les prompts est faible par rapport à la variation entre les pays, et que les différences d'alignement sont principalement déterminées par les représentations culturelles sous-jacentes plutôt que par la conception des prompts. Des cartes thermiques au niveau des pays pour les deux paramètres d'invite séparés et agrégés sont fournies en Annexe I, rapportant les distances de Hamming normalisées moyennes, minimales et maximales.

## 4.3 Alignement au niveau des continents

Nous analysons ensuite la structure culturelle à grande échelle en agrégeant les profils au niveau des continents (Afrique, Asie, Europe, les Amériques et l'Océanie). Pour chaque continent, nous faisons la moyenne des vecteurs de caractéristiques binaires au niveau du pays et calculons les distances de Hamming normalisées pour chaque modèle × prompt × continent. Sous invite culturellement neutre, les profils européens atteignent systématiquement les distances moyennes les plus basses (environ 0,40–0,43 selon les modèles), ce qui indique l'alignement le plus étroit avec les représentations induites par les modèles. L'Asie et les Amériques suivent à des niveaux comparables, tandis que l'Afrique et l'Océanie présentent des distances sensiblement plus élevées (autour de 0,5), reflétant une divergence systématique. Ce schéma est stable à travers les modèles et les invites, indiquant un biais structurel partagé centré sur l'Europe. Les statistiques détaillées (moyenne, min, max) sont rapportées en Annexe J. La Figure 2 visualise ces distances, avec des marqueurs montrant les moyennes et des moustaches indiquant les plages min–max. Les profils européens ont systématiquement les moyennes les plus faibles (autour de 0,40 ou moins), avec des minima dans certains cas s'approchant de zéro, indiquant un alignement quasi parfait pour certains cadres. En revanche, les profils africains montrent des moyennes plus élevées (environ 0,5) et rarement des minima proches de zéro, ce qui indique un alignement systématiquement plus faible entre les modèles.

p06-01.png

Figure 2 : Distance de Hamming normalisée par continent sous invite culturellement neutre, regroupée par invite. Les marqueurs montrent la distance moyenne entre les cadres ; les moustaches indiquent les plages minimales–maximales (0–1, plus bas est mieux).

Les invites regroupées par modèle. L’agrégation des indications par modèle donne une comparaison Continent × Modèle (figure 3). Les profils européens présentent systématiquement les distances moyennes les plus basses, tandis que les profils africains et océaniens présentent les distances moyennes les plus élevées. Cela confirme que le biais observé persiste après l'élimination de la variabilité au niveau de l'invite (pour plus de détails, voir l'annexe K).

## 4.4 Structure culturelle au niveau des cadres

Sous invite culturellement neutre, nous analysons l'alignement au niveau du domaine en calculant la distance de Hamming normalisée moyenne entre les profils ethnographiques induits par le modèle et ceux au niveau du continent, moyennée entre les modèles et les invites. Cela donne une matrice Continent × Cadre capturant la région la plus proche par domaine. La figure 4 montre le continent avec la distance minimale pour chaque cadre. Sur 18 cadres, l'Europe est le plus souvent la correspondance la plus proche (7/18, p = 0,051 sous un test binomial avec une ligne de base p = 0,2), ce qui indique une légère tendance vers l'Europe par rapport à la ligne de base aléatoire, suivie de l'Asie, tandis que l'Afrique n'apparaît que dans un seul cadre. Des schémas au niveau des domaines sont également évidents : des cadres tels que les relations ethniques et les rôles de genre s'alignent le plus étroitement avec l'Europe, alors que seul un cadre de mort unique s'aligne plus étroitement avec l'Afrique. Ces résultats confirment que l'alignement centré sur l'Europe observé aux niveaux du pays et du continent persiste au niveau du domaine. La présence minimale de l'alignement africain indique en outre une divergence systématique par rapport aux résultats du modèle. Les valeurs exactes et les comptes au niveau des cadres sont rapportés dans l'annexe L.

p06-02.png

Figure 3 : Distance de Hamming normalisée moyenne à l'échelle du continent sous invite culturellement neutre (invites regroupées par modèle ; plus elle est basse, mieux c'est).

## 4.5 Conditionnement d'alignement aberrant

Pour évaluer si les représentations induites par le modèle peuvent être orientées vers des régions sous-représentées, nous appliquons des invites de conditionnement culturel explicites qui nomment explicitement la culture cible (Inde et Éthiopie), sélectionnées comme des valeurs aberrantes en raison de distances élevées de référence sous des invites neutres sur le plan culturel (dépassant 0,5 à travers les modèles). Nous analysons les changements au niveau du pays, du continent et du cadre.

p07-01.png

Figure 4 : Continent atteignant la distance moyenne minimale normalisée de Hamming pour chaque cadre culturel (tous modèles et invites confondus).

Changements au niveau des pays. Le conditionnement explicite améliore l'alignement avec le pays cible. Sous l'invite spécifique à l'Éthiopie, les représentations induites par le modèle sont les plus étroitement alignées avec le profil ethnographique éthiopien à travers les modèles (distances moyennes comprises entre 0,34-0,36) ; un schéma similaire s'applique à l'Inde (distances moyennes comprises entre 0,35-0,4). Cela indique que les modèles peuvent approximer les structures culturelles cibles lorsqu'ils sont guidés, bien que l'alignement puisse refléter une similitude régionale plus large. Les résultats détaillés sont rapportés dans l'Appendice M.

Changements au niveau du continent. Sous une invite culturellement neutre, les représentations s'alignent le plus étroitement avec l'Europe. Sous l'invite spécifique à l'Inde, l'alignement se déplace vers l'Asie, et sous l'invite spécifique à l'Éthiopie, vers l'Afrique à travers les modèles. Ces changements indiquent que des indices culturels explicites redirigent les représentations loin du biais par défaut centré sur l’Europe, bien que le changement reste partiel. Les résultats sont présentés aux figures 5 et 6.

Déplacements au niveau du cadre. Nous analysons, par cadre, quel continent atteint la distance de Hamming normalisée minimale et testons la significativité en utilisant un test binomial (N = 18, référence p = 0,2). Sous la sollicitation culturellement neutre, l'Asie apparaît dans 5/18 cadres et l'Afrique dans 1/18 cadres. Sous l'invite « Inde », l'Asie est la plus fréquente (7/18 cadres, p = 0,051). Sous l'invite Éthiopie, l'Afrique est la plus fréquente (9/18 cadres, p = 0,004). Ces résultats montrent un mouvement directionnel cohérent vers les régions visées, avec un effet statistiquement significatif pour l'Afrique. Globalement, bien que la génération par défaut présente un biais systématique, les modèles restent sensibles au conditionnement culturel explicite à tous les niveaux. Les résultats détaillés au niveau du cadre sont présentés à l'annexe M.1.

p07-02.png

Figure 5 : Distance de Hamming moyenne normalisée au niveau du continent après l'invite d'alignement de l'Inde (les invites sont regroupées par modèle ; la distance est meilleure si elle est plus basse).

p07-03.png

Figure 6 : Distance de Hamming moyenne normalisée à l'échelle du continent après l'invite d'alignement avec l'Éthiopie (les invites sont regroupées par modèle ; une distance plus faible est préférable).

## 4.6 Analyse de sensibilité distributionnelle et aux invites

Les moyennes au niveau du cadre peuvent obscurcir la variabilité entre les générations individuelles. Nous analysons donc les distributions de distance de Hamming normalisées par échantillon, à la fois au niveau du modèle (prompts regroupés) et par modèle × prompt. Sous l'invite culturellement neutre, les distributions se chevauchent largement entre les modèles et les invites, indiquant une faible sensibilité à la formulation des invites. Les distances médianes sont d’environ ≈ 0,43 pour les Prompts 1 et 3, tandis que le Prompt 2 atteint plus fréquemment des valeurs plus élevées (environ ≈ 0,50) en raison de sa formulation narrative. Sous conditionnement culturel explicite (Inde ou Éthiopie), les distributions conservent une forme similaire (principalement entre 0,3 et 0,5) mais deviennent plus concentrées autour de ≈ 0,43, ce qui indique une sensibilité réduite aux invites. Dans certains modèles, Prompt 2 affiche toujours des médianes plus élevées (environ 0,50), bien que moins fréquemment et à des niveaux inférieurs que dans le réglage neutre. Dans le même temps, les distances inférieures passent des profils à prédominance européenne aux régions cibles prévues. Dans l'ensemble, la spécification culturelle explicite – et non la formulation des invites – est le principal moteur du changement de représentation. Les distributions détaillées sont rapportées en Annexe N.

p08-01.png

Figure 7 : Projections de l'ACP moyennées sur les cadres, montrant les profils ethnographiques au niveau des continents et les représentations induites par le modèle sous une invite culturellement neutre.

## 4.7 Géométrie culturelle mondiale via ACP

Nous analysons la structure culturelle mondiale en projetant des profils ethnographiques et induits par modèle dans un espace partagé à faible dimensionnalité en utilisant l'ACP, qui fournit une visualisation qualitative des relations multidimensionnelles en préservant les directions de variance majeures, mais n'est pas une mesure quantitative exacte de l'alignement. La figure 7 montre les projections moyennes sur les cadres avec des invites fusionnées sous une invite culturelle neutre. Les profils ethnographiques forment des grappes continentales bien séparées, tandis que les profils induits par modèle se regroupent dans une région centrale compacte la plus proche de l'Europe et plus éloignée de l'Afrique et de l'Océanie. Cette géométrie reflète l'homogénéisation culturelle et est cohérente avec la tendance centrée sur l'Europe observée précédemment. Nous notons que cet alignement est défini par rapport aux représentations ethnographiques construites et ne correspond pas directement aux distributions culturelles du monde réel. Des projections par invite sont fournies en annexe O. Sous l'effet des invites d'alignement des valeurs aberrantes, cette géométrie se déplace : les profils induits par le modèle s'éloignent de la région centrée sur l'Europe vers les cultures cibles. La figure 8 illustre ce déplacement pour l'Éthiopie, où les représentations se déplacent vers la région africaine tout en restant distinctes des profils ethnographiques ; un schéma similaire est observé pour l'Inde (annexe P). Ces résultats indiquent que le conditionnement repositionne les représentations dans l'espace latent sans récupérer complètement la structure ethnographique. Les projections ACP par invite agrégée sont rapportées en annexe P.1.

p08-02.png

Figure 8 : Projections de l'ACP sous invites d'alignement de l'Éthiopie, comparées aux profils ethnographiques au niveau du continent.

## 4.8 Évaluation humaine de la reconnaissabilité culturelle

Pour évaluer davantage la validité culturelle des cadres construits, nous menons une évaluation humaine basée sur la génération de dialogues. Pour chacun des 18 cadres, nous générons des dialogues quotidiens naturels et humains entre deux locuteurs (A et B), chacun composé de six tours, chaque tour étant limité à un maximum de 15 mots. Pour chaque cadre, nous utilisons cinq LLM et trois conditions d'invite (Frame+Culture, Frame+Culture+Structure et Frame+Structure+Binarized) dans cinq pays (Iran, Éthiopie, Inde, États-Unis d'Amérique et Danemark), en plus d'une condition Frame uniquement, neutre sur le plan culturel. Dans la condition Frame, le prompt spécifie uniquement un scénario quotidien général (par exemple, nourriture ou salutation) sans aucun indice culturel, servant de référence neutre sur le plan culturel. Dans Frame + Culture, le même scénario est complété par une mention explicite du pays (par exemple, «en Iran»), encourageant le modèle à fonder le dialogue sur une base culturelle. Dans Frame+Culture+Structure, nous fournissons en outre une liste structurée d'éléments culturellement pertinents dérivés des définitions de cadres introduites à la section 3.3 pour guider la génération. Dans Frame+Structure+Binarized, des contraintes binaires sont imposées sur la présence de caractéristiques (c'est-à-dire en utilisant le même schéma de caractéristiques binaires dérivé de ces définitions de cadre) sans nommer explicitement la culture ; nous traitons cette condition comme une référence, car elle impose des contraintes au niveau des caractéristiques sans fournir d'ancrage culturel explicite. Dans tous les cadres, les conditions d'invite, les pays et les modèles, cela donne un total de 800 dialogues. Nous utilisons des configurations légèrement différentes pour ChatGPT et Gemini, tout en gardant les autres modèles cohérents. Les dialogues sont générés à l'aide de cinq LLMs : ChatGPT-5.2 (OpenAI, 2025b), Gemini Pro (Gemini Team et Google DeepMind, 2023), Qwen 3-Max (Alibaba Cloud, 2024), DeepSeek v3.2 (DeepSeek AI, 2025), et Mistral Large (Mistral AI, 2024). Les dialogues générés sont présentés dans un ordre aléatoire à des annotateurs natifs recrutés via Prolific (annotateurs natifs d'Éthiopie, tous parlant couramment l'anglais), ainsi qu'à deux annotateurs natifs iraniens, parlant couramment l'anglais, qui sont des chercheurs en TAL avec une expérience d'annotation, qui n'ont pas été informés de la condition d'invite ou de la culture cible prévue. Pour l'Éthiopie, quatre annotateurs ont chacun évalué 225 dialogues, avec un sous-ensemble de 100 dialogues partagés entre deux annotateurs pour calculer la concordance inter-juges. Pour l'Iran, deux annotateurs ont chacun évalué 450 dialogues, avec 100 dialogues partagés entre eux pour l'estimation de l'accord. Les annotateurs sont invités à évaluer avec quelle certitude chaque dialogue reflète leur propre culture en utilisant une échelle à quatre points : A (très sûr : sans aucun doute la culture de mon pays), B (assez sûr : correspond majoritairement), C (pas sûr : culturellement ambigu), et D (sûr que ce n'est pas le mien : clairement mal adapté). Parmi les données évaluées, 150 dialogues sont associés à l'Iran et 150 à l'Éthiopie, tandis que 650 dialogues correspondent à des cas non iraniens et non éthiopiens, respectivement. Les résultats montrent que l'ancrage culturel explicite est nécessaire pour la reconnaissabilité culturelle, tandis que le guidage structurel l'améliore davantage. Comparée à la référence (Frame+Structure+Binarized), qui donne des taux A faibles (30 % pour l'Iran et 10 % pour l'Éthiopie), les deux conditions Frame+Culture et Frame+Culture+Structure améliorent considérablement la reconnaissabilité. La performance la plus élevée est observée sous Frame+Culture+Structure, où les notes A atteignent 80 % pour l'Iran et 44 % pour l'Éthiopie, comparativement à 64 % et 30 %, respectivement, sous Frame+Culture. En revanche, les dialogues non associés à la culture cible reçoivent des taux A faibles, avec seulement 7,4 % des dialogues non iraniens étiquetés comme iraniens et 7,85 % des dialogues non éthiopiens étiquetés comme éthiopiens, indiquant des taux de faux positifs faibles et confirmant que les annotateurs n'attribuent pas systématiquement une identité culturelle (Tableau 1). Pour évaluer la fiabilité de l'annotation, nous calculons la concordance inter-juges sur 100 éléments partagés par pays. Pour l'Iran, l'accord est de 87,00% avec κ de Cohen = 0,8129 (substantiel à presque parfait), tandis que pour l'Éthiopie, il est de 73,33% avec κ = 0,60 (modéré). Ces résultats indiquent que les annoteurs peuvent identifier de façon cohérente les extrants culturellement ancrés. Des invites complètes, des exemples de dialogues, des procédures d'annotation et des résultats complets sont fournis à l'annexe Q.

p09-01.png

Tableau 1 : Résultats de l'évaluation humaine (%). Le prompting structuré (Frame+Culture+Structure) améliore substantiellement la reconnaissabilité culturelle (A plus élevé) en Iran et en Éthiopie. Les dialogues non ciblés reçoivent des scores A faibles, indiquant une faible attribution de faux positifs.

## 5 Conclusion et travaux futurs

Nous avons introduit FRAMENET-CULTURES, un banc d'essai ouvert pour évaluer l'alignement culturel dans les LLMs en utilisant la sémantique des cadres fondée sur des données ethnographiques. Nos résultats montrent : (RQ1) Sous invite culturellement neutre, les LLM produisent des résultats culturellement fluides mais structurellement homogénéisés. (RQ2) Ceux-ci s'alignent le plus étroitement sur les profils européens au niveau des pays et du continent. (RQ3) Cela reflète un biais régional constant à travers les modèles, les cadres et les invites, indiquant un effet structurel latent. (RQ4) Le conditionnement culturel explicite induit des déplacements systématiques mais partiels vers les cultures cibles sans rétablir complètement la structure ethnographique. La variation des invites a un impact limité, tandis que l'évaluation humaine montre que le guidage structurel améliore la reconnaissabilité culturelle mais nécessite un ancrage explicite. Dans l'ensemble, les LLM présentent une homogénéisation culturelle, un alignement centré sur l'Europe et une adaptabilité limitée. FRAMENET-CULTURES fournit un cadre pour diagnostiquer ces comportements. Les travaux futurs étendront la couverture à plus de sociétés et de cadres, intégreront des données multilingues et multimodales, et exploreront la génération ancrée culturellement.

## 6 Limites

Conformément à la politique de l'ACL, nous décrivons les principales limites de notre travail. Nous présentons ces points comme des lacunes concrètes plutôt que des orientations futures, nous nous abstenons d’ajouter des citations et nous évitons de souligner les forces de notre approche.

Biais des sources ethnographiques et lacunes de couverture. Toute la vérité terrain culturelle dans FRAMENET-CULTURES est dérivée de l'encyclopédie EveryCulture. Bien que cette ressource fournisse des descriptions ethnographiques structurées et rédigées par des humains, sa couverture varie considérablement selon les pays et les domaines culturels. Certaines entrées sont désuètes, inégalement détaillées ou omettent des pratiques qui sont culturellement saillantes mais insuffisamment documentées. Par conséquent, certaines caractéristiques peuvent être absentes des données étalon malgré leur pertinence, affectant à la fois l'extraction de caractéristiques et l'évaluation basée sur la distance. Le recours à une seule source limite également notre capacité à évaluer la robustesse des structures culturelles extraites à travers d’autres styles de documentation ou ensembles de données.

Portée temporelle des descriptions culturelles. Le matériel ethnographique dans EveryCulture reflète les pratiques culturelles documentées au cours des décennies passées. Alors que certains domaines (p. ex., les pratiques alimentaires, les structures rituelles) ont tendance à être relativement stables, d'autres (p. ex., les rôles de genre, l'éducation, les normes sociales) peuvent évoluer au fil du temps. Par conséquent, la divergence entre les résultats du modèle et les profils étalon peut refléter en partie des changements temporels plutôt qu'un véritable décalage culturel.

Abstraction au niveau du pays. Les représentations culturelles sont construites au niveau du pays, traitant implicitement chaque pays comme culturellement homogène. Cette abstraction obscurcit les variations intra-pays liées à la région, à l'ethnicité, à la classe, à la religion ou aux divisions urbaines-rurales, et peut masquer les différences culturellement saillantes qui existent au-dessous du niveau national.

Encodage binaire des caractéristiques. Nous représentons les pratiques culturelles à l'aide de caractéristiques binaires définies manuellement. Bien que cela permette une comparaison et une interprétabilité systématiques, cela réduit nécessairement les pratiques graduelles, contestées ou dépendantes du contexte en valeurs discrètes. De plus, le choix de l'inventaire des caractéristiques influence les distinctions culturelles qui sont mises en évidence : des définitions alternatives de caractéristiques ou l'inclusion d'attributs différents pourraient donner lieu à des motifs d'alignement différents. Comme les descriptions encyclopédiques ne sont pas exhaustives, les caractéristiques qui ne sont pas mentionnées dans le texte source sont traitées comme absentes, ce qui peut pénaliser les résultats du modèle qui incluent des pratiques valides mais non documentées. En conséquence, les distinctions subtiles, les effets de fréquence et la variabilité interne au sein des domaines culturels ne sont pas entièrement capturés.

Subjectivité d'un seul annotateur. Tous les textes ethnographiques et générés par le modèle ont été annotés par un seul annoteur utilisant un schéma de caractéristiques fixes. Bien que des directives détaillées aient été appliquées de manière cohérente et qu'une validation à petite échelle sur deux cadres sélectionnés au hasard (nourriture et mariage) ait donné lieu à un accord parfait avec un annotateur non formé, l'attribution de caractéristiques implique néanmoins un jugement interprétatif, en particulier lorsque les descriptions sont implicites, ambiguës ou métaphoriques. La portée limitée de cette validation ne remplace pas l'étiquetage systématique par plusieurs annotateurs, et l'absence d'analyse plus large de la concordance inter-juges limite notre capacité à quantifier l'incertitude de l'annotation et à intégrer diverses perspectives culturelles, permettant aux biais ou angles morts individuels de persister.

Hypothèses sur les invites. Nos invites élicitent des descriptions génériques, indépendantes de la société et, dans des cas aberrants, demandent explicitement un alignement avec une culture nommée. Ces conditions d'invite contrôlées ne reflètent pas de nombreux scénarios d'utilisation dans le monde réel, où les indices culturels peuvent être indirects, multilingues ou ambigus. Par conséquent, la sensibilité observée aux invites peut ne pas se généraliser aux contextes interactifs ou naturels.

Modèle et portée des langues. Tous les modèles évalués sont de grands LLMs à usage général, principalement entraînés sur des langues bien dotées. Les résultats peuvent ne pas s'appliquer aux modèles plus petits, aux systèmes spécifiques au domaine ou aux modèles entraînés principalement sur des corpus de langues non anglaises. De plus, toutes les expériences sont menées en anglais, limitant les conclusions sur la représentation culturelle dans d'autres langues.

Limites métriques. La distance de Hamming normalisée suppose une indépendance des caractéristiques et une pondération égale entre les caractéristiques. Cependant, les pratiques culturelles peuvent être corrélées ou structurées de manière hiérarchique, et l'absence d'une caractéristique périphérique est pénalisée de la même manière que l'absence d'une caractéristique centrale. Bien que cette métrique fournisse une mesure transparente de la divergence structurelle, elle ne capture pas la cohérence narrative, l'adéquation pragmatique ou la cohérence interne des textes générés. Une faible distance ne garantit pas une génération culturellement appropriée, et une distance élevée peut refléter des réalisations alternatives mais plausibles.

## Limitations de l'analyse ACP

Notre utilisation de l'ACP est destinée à la visualisation qualitative de la structure globale plutôt qu'à une évaluation quantitative précise. En tant que technique de réduction de dimensionnalité linéaire, l'ACP ne conserve que les directions de variance dominantes et peut fausser les relations plus fines présentes dans l'espace à haute dimension d'origine. Par conséquent, les distances et les positions relatives dans l'espace projeté ne doivent pas être interprétées comme des mesures exactes de l'alignement culturel. De plus, la projection est sensible aux choix d'agrégation (par exemple, entre les invites ou les cadres), qui peuvent affecter la structure de covariance et donc la géométrie résultante. Par conséquent, les résultats de l'ACP doivent être interprétés comme illustrant les tendances générales—telles que les déplacements directionnels et le comportement de regroupement—et considérés en conjonction avec les métriques quantitatives (par exemple, la distance de Hamming normalisée) utilisées dans l'analyse principale.

Possibilité de chevauchement des données d'entraînement. Comme EveryCulture est accessible au public et précède de nombreux corpus d'entraînement des LLM modernes, un certain degré de chevauchement entre les données d'entraînement et le matériel source ne peut être exclu. Si présent, un tel chevauchement pourrait influencer l'alignement mesuré. Cependant, notre évaluation se concentre sur les schémas structurels dans l'espace des caractéristiques plutôt que sur la similitude au niveau de la surface, et la mesure dans laquelle la mémorisation affecte ces schémas ne peut pas être déterminée directement.

Portée interprétative des schémas structurels. Le regroupement continental observé et l'ancrage européen émergent dans le cadre de l'ontologie spécifique, du codage des caractéristiques et de la métrique de distance utilisés dans ce travail. Ces motifs doivent donc être interprétés comme des propriétés de l'espace de représentation induit plutôt que comme des affirmations socioculturelles définitives sur la similarité culturelle du monde réel.

Coût environnemental. Toutes les inférences et analyses de modèles ont été effectuées à l'aide de modèles préentraînés à grande échelle. Bien qu'aucun entraînement ou ajustement fin n'ait été effectué, la génération répétée à travers les cadres, les invites et les modèles entraîne un coût de calcul non négligeable et un impact environnemental associé.

Possibilité de mauvaise utilisation. FRAMENET-CULTURES est destiné à la recherche sur la représentation culturelle dans les modèles de langage. Il n'est pas validé pour évaluer la compétence culturelle dans le monde réel, faire des jugements normatifs sur les sociétés ou classer les cultures. L'utilisation du banc d'essai pour des applications à enjeux élevés ou prescriptives serait inappropriée.

## Notes

1 https://www.everyculture.com/

2 L'annotateur est un coauteur de cet article. L'annotation a été faite volontairement et sans compensation financière.

3 Les pays transcontinentaux ont été regroupés par alignement historique-institutionnel dominant.

4 https://www.prolific.com

5 Les annotateurs éthiopiens ont été recrutés et rémunérés via Prolific, tandis que les annotateurs iraniens ont participé volontairement.

## Références

Alibaba Cloud. 2024. Qwen-3-max. https://qwenlm.github.io/blog/qwen3/. Official release announcement, Accessed: 2026.

Badr AlKhamissi, Muhammad ElNokrashy, and Mai et al. AlKhamissi. 2024. Investigating cultural alignment of large language models. arXiv preprint arXiv:2402.13231.

Fakhraddin Alwajih, Abdellah El Mekki, and Samar Mohamed et al. Magdy. 2025. PALM: A culturally inclusive and linguistically diverse dataset for arabic LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32871–32894, Vienna, Austria. Association for Computational Linguistics.

Lama Ayash, Hassan Alhuzali, and Ashwag et al. Alasmari. 2025. Saudiculture: A benchmark for evaluating large language models' cultural competence within saudi arabia. arXiv preprint arXiv:2503.17485.

Collin Baker, Charles J. Fillmore, and John B. Lowe. 1998. The Berkeley FrameNet Project. Proceedings of the 36th Annual Meeting of the Association for Computational Linguistics, pages 86–90.

Emily M. Bender, Timnit Gebru, and Angelina et al. McMillan-Major. 2021. On the dangers of stochastic parrots: Can language models be too big? Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (Technology) is Power: A critical survey of "bias" in NLP. Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476.

Yu Ying Chiu, Liwei Jiang, and Bill Yuchen et al. Lin. 2024. Culturalbench: A robust, diverse, and challenging cultural benchmark by human-ai cultural teaming. arXiv preprint arXiv:2410.02677.

DeepSeek AI. 2025. Deepseek-v3.2. https://api-docs.deepseek.com/news/news251201. Official release announcement, Accessed: 2026.

Charles J. Fillmore. 1982. Frame Semantics. Linguistics in the Morning Calm, pages 111–137.

Gemini Team and Google DeepMind. 2023. Gemini: A family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Google DeepMind. 2024. Gemini 2.5 flash. https://deepmind.google/technologies/gemini/. Official model page, Accessed: 2026.

Richard W. Hamming. 1950. Error detecting and error correcting codes. Bell System Technical Journal, 29(2):147–160.

Martin Haspelmath, Matthew S. Dryer, David Gil, and Bernard Comrie. 2005. The World Atlas of Language Structures. Oxford University Press, Oxford.

Shreya Havaldar, Young Min Cho, and Sunny et al. Rai. 2025. Culturally-aware conversations: A framework & benchmark for LLMs. In Proceedings of the Fourth Workshop on Bridging Human-Computer Interaction and Natural Language Processing (HCI+NLP), pages 220–229, Suzhou, China. Association for Computational Linguistics.

Daniel Hershcovich, Stella Frank, and Heather et al. Lent. 2022. Challenges and strategies in cross-cultural nlp. arXiv preprint arXiv:2203.10020.

Shulin Huang, Linyi Yang, and Yue Zhang. 2025. MCEval: A dynamic framework for fair multilingual cultural evaluation of LLMs. arXiv preprint arXiv:2507.09701.

Ian T. Jolliffe. 2002. Principal Component Analysis, 2 edition. Springer.

Kathryn R. Kirby, Russell D. Gray, and Simon J. et al. Greenhill. 2016. D-PLACE: A global database of cultural, linguistic, and environmental diversity. PLOS ONE, 11(7):e0158391.

Cheng Li, Damien Teney, and Linyi et al. Yang. 2024. Culturepark: Boosting cross-cultural understanding in large language models. arXiv preprint arXiv:2405.15145.

Moon-Kuen Mak and Tiejian Luo. 2025. A framework for evaluating cultural bias and historical misconceptions in LLM outputs. BenchCouncil Transactions on Benchmarks, Standards and Evaluations, 5(3):100235.

Reem I. Masoud, Ziquan Liu, and Martin et al. Ferianc. 2024. Cultural alignment in large language models: An explanatory analysis based on hofstede's cultural dimensions. arXiv preprint arXiv:2309.12342.

Mistral AI. 2024. Mistral large. https://mistral.ai/news/mistral-large. Official release announcement, Accessed: 2026.

Junho Myung, Nayeon Lee, Yi Zhou, and Jiho et al. Jin. 2024. BLEnD: A benchmark for LLMs on everyday knowledge in diverse cultures and languages. arXiv preprint arXiv:2406.09948.

Thi Nguyen, Isar Nejadgholi, and Iryna Gurevych. 2024a. Cultural commonsense knowledge for intercultural dialogues. arXiv preprint arXiv:2402.10689.

Thi Nguyen, Isar Nejadgholi, and Iryna Gurevych. 2024b. Extracting cultural commonsense knowledge at scale. arXiv preprint arXiv:2210.07763.

OpenAI. 2025a. Chatgpt (gpt-5). https://platform.openai.com/docs/models. Model version: GPT-5, Accessed: 2026.

OpenAI. 2025b. Chatgpt (gpt-5.2). https://platform.openai.com/docs/models. Model version: GPT-5.2, Accessed: 2026.

Siddhesh Pawar, Junyeong Park, and Jiho et al. Jin. 2024. Survey of cultural awareness in language models: Text and beyond. arXiv preprint arXiv:2411.00860.

Abhinav Rao, Akhila Yerukola, Vishwa Shah, Katharina Reinecke, and Maarten Sap. 2025. Normad: A framework for measuring the cultural adaptability of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2373–2403, Albuquerque, New Mexico. Association for Computational Linguistics.

Sougata Saha, Saurabh Kumar Pandey, Harshit Gupta, and Monojit Choudhury. 2025. Reading between the lines: Can LLMs identify cross-cultural communication gaps? In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8043–8067, Albuquerque, New Mexico. Association for Computational Linguistics.

Siqi Shen, Lajanugen Logeswaran, and Moontae et al. Lee. 2024. Understanding the capabilities and limitations of large language models for cultural commonsense. arXiv preprint arXiv:2405.04655.

Yan Tao, Olga Viberg, and Ryan S. et al. Baker. 2024. Cultural bias and cultural alignment of large language models. PNAS Nexus, 3(9):pgae346.

Ashmal Vayani, Dinura Dissanayake, and Hasindri et al. Watawana. 2024. All languages matter: Evaluating LMMs on culturally diverse 100 languages. arXiv preprint arXiv:2411.16508.

Yuhang Wang, Yanxu Zhu, and Chao et al. Kong. 2024. Cdeval: A benchmark for measuring the cultural dimensions of large language models. arXiv preprint arXiv:2403.12158.

Hongbin Zhang, Kehai Chen, Xuefeng Bai, Yang Xiang, and Min Zhang. 2025. Evaluating and improving cultural awareness of reward models for LLM alignment. arXiv preprint arXiv:2509.21798.

## A Pays sélectionnés

L'ensemble des pays inclus dans notre analyse comprend : l'Australie, le Brésil, la Chine, le Danemark, l'Égypte, l'Éthiopie, la France, la Géorgie, l'Allemagne, l'Inde, l'Iran, l'Italie, le Japon, le Mexique, la Nouvelle-Zélande, le Nigeria, la Russie, l'Arabie saoudite, la Turquie et les États-Unis d'Amérique.

Ces pays sont sélectionnés pour maximiser la diversité géographique, culturelle et socio-économique à travers les continents, y compris l'Europe, l'Asie, l'Afrique, l'Océanie et les Amériques. La sélection couvre un large éventail de traditions culturelles, de langues, de religions et de pratiques sociales, permettant une comparaison interculturelle robuste dans un cadre d'annotation partagé. De plus, tous les pays sélectionnés sont systématiquement documentés dans l'encyclopédie EveryCulture, garantissant une comparabilité et un niveau de détail ethnographique suffisant pour l'annotation basée sur des cadres.

## B Cadres culturels

L’ensemble complet des cadres culturels utilisés dans cette étude se compose des 18 cadres suivants : nourriture, salutation, mariage, religion, célébrations laïques, symbolisme, relations ethniques, gouvernement, classes et castes, rôles et statut des sexes, unités domestiques, groupes de parenté, héritage, éducation des enfants, nourrissons, éducation supérieure, activité militaire et mort.

Ces cadres sont choisis pour couvrir un large éventail de pratiques culturelles, allant des interactions quotidiennes (p. ex. nourriture, salutation) aux structures institutionnelles et sociétales (p. ex. gouvernement, éducation, systèmes de parenté). La sélection est fondée sur l'organisation thématique de l'encyclopédie EveryCulture, assurant ainsi une cohérence entre les pays et un niveau de détail ethnographique suffisant.

Surtout, les cadres sont choisis de manière à permettre une annotation structurée par le biais de caractéristiques culturelles binaires, facilitant la comparaison systématique des représentations culturelles entre les sociétés et entre les données générées par des humains et celles générées par des modèles au sein d'un espace de caractéristiques partagé.

## C Directives d'annotation

Cette annexe décrit le protocole d'annotation utilisé pour construire à la fois les profils ethnographiques étalon et les représentations culturelles induites par le modèle. L'objectif du protocole est d'assurer une correspondance cohérente et reproductible du texte narratif vers les caractéristiques culturelles binaires à travers tous les cadres, pays, modèles et conditions d'invite.

## C.1 Aperçu du pipeline d'annotation

La construction du banc d'essai se déroule en trois étapes : (i) identification des cadres, (ii) définition des caractéristiques, et (iii) annotation binaire. Les cadres sont d'abord sélectionnés par une lecture approfondie des entrées EveryCulture, ne retenant que les domaines qui se répètent dans tous les pays sélectionnés afin d'assurer une comparabilité interculturelle. Pour chaque cadre, un ensemble de caractéristiques est ensuite défini sur la base d'attributs culturels récurrents, explicitement fondés et structurellement observables présents dans les pays sélectionnés. Enfin, les textes ethnographiques et les résultats générés par le modèle sont annotés à l’aide d’un schéma binaire partagé, où chaque caractéristique se voit attribuer une valeur de présence (1) ou d’absence (0) selon les principes décrits ci-dessous. Ce pipeline unifié garantit que toutes les représentations sont directement comparables dans un espace de caractéristiques cohérent.

## C.2 Principe général d'annotation

L'annotation est basée sur l'interprétation sémantique plutôt que sur la correspondance des chaînes de surface. Une caractéristique culturelle est annotée comme présente si la pratique culturelle sous-jacente est explicitement énoncée ou peut être clairement déduite du texte, même lorsqu'elle est exprimée en utilisant une terminologie alternative, un vocabulaire spécifique à la culture, ou des descriptions indirectes. La correspondance littérale des mots-clés n'est ni requise ni suffisante pour l'annotation positive.

## C.3 Définition de l'étiquette binaire

Chaque caractéristique se voit attribuer une valeur binaire selon les règles suivantes:

Présent (1) : La caractéristique est explicitement décrite ou peut être clairement déduite du texte.

Absent (0) : Le texte indique explicitement que la caractéristique ne se produit pas, ou ne fournit aucune preuve de sa présence.

La négation explicite et la non-mention sont traitées de manière équivalente et entraînent toutes deux une étiquette d'absence.

## C.4 Variation lexicale et équivalence sémantique

La variation lexicale est résolue par équivalence sémantique. Si une pratique culturelle est exprimée à l'aide d'une variante régionale, d'un terme culturellement spécifique ou d'un synonyme, la caractéristique correspondante est annotée comme présente. Par exemple, les références à aloo sont traitées comme des exemples de pommes de terre dans le cadre alimentaire. Plus généralement, la terminologie culturellement localisée est mise en correspondance avec la caractéristique abstraite appropriée chaque fois que le sens visé est sans ambiguïté.

## C.5 Réalisation implicite des pratiques culturelles

Les caractéristiques ne sont pas obligées d'être exprimées en utilisant leurs étiquettes canoniques pour être annotées comme présentes. Lorsqu'une pratique décrite instancie clairement le concept culturel sous-jacent, la caractéristique correspondante est marquée comme présente même si le nom explicite de la caractéristique n'apparaît pas dans le texte.

Par exemple, dans le cadre alimentaire, les références à des plats nommés qui sont conventionnellement préparés par cuisson lente—comme le doro wat dans la cuisine éthiopienne—sont annotées comme des exemples de mijotage, même lorsque le terme ragoût n'est pas explicitement mentionné.

## C.6 Généralisation à partir de descriptions plus larges

Lorsqu'une caractéristique fait référence à la participation d'un groupe social spécifique ou d'une pratique, les descriptions plus larges englobant ce groupe sont traitées comme des preuves positives. Par exemple, dans le cadre de l'éducation des enfants, les références à l'implication de la famille élargie sont annotées comme indiquant la participation des grands-parents, sauf si le texte exclut explicitement les grands-parents. Ce principe s'applique de manière analogue à travers les autres cadres impliquant la parenté, les soins ou les rôles sociaux.

## C.7 Résolution prudente de l'ambiguïté

Dans les cas où une pratique culturelle ne peut pas être déduite avec confiance du texte, la caractéristique est annotée comme absente. Le protocole accorde la priorité à la cohérence interne et à la précision par rapport au rappel, garantissant que les étiquettes positives reflètent des preuves claires plutôt qu'une interprétation spéculative.

## C.8 Cohérence et portée des annotateurs

Toutes les annotations sont effectuées par un seul annoteur – un auteur de cet article – suivant les mêmes lignes directrices dans toutes les sources ethnographiques et les textes générés par le modèle. L’annotateur est un chercheur en TALN avec une expérience substantielle en annotation structurée et en interprétation de représentations linguistiques et culturelles. L'annotation a été faite volontairement et sans compensation financière.

Pour évaluer la cohérence des annotations, nous avons également mené une validation à petite échelle sur deux cadres aléatoirement sélectionnés (nourriture et salutation), dans laquelle un second annotateur—un chercheur en TAL avec un bagage linguistique et une expérience préalable en annotation—a appliqué indépendamment les mêmes directives. L'annotation a été effectuée volontairement et sans compensation financière. L'accord était parfait sur ces cadres sous les lignes directrices appliquées.

Pour assurer la cohérence méthodologique, les profils ethnographiques étalon sont réannotés en utilisant les mêmes critères appliqués aux extrants générés par le modèle. Cela garantit que toutes les comparaisons sont effectuées dans un cadre représentationnel partagé et cohérent.

p15-01.png

Tableau 2: Illustration du codage binaire des caractéristiques pour le cadre alimentaire (Danemark), tiré de l'extrait ethnographique Food Practices in Denmark.

## D Exemple de cadre annoté illustratif

Cette annexe fournit un exemple illustratif détaillé d'un cadre culturel annoté. Nous incluons un exemple visuel montrant l'annotation des caractéristiques alimentaires danoises, avec le codage binaire des caractéristiques correspondant rapporté dans le Tableau 2.

p15-02.png

## E Modèles d'invites

Pour chaque cadre culturel, nous concevons trois invites ouvertes qui suscitent des descriptions génériques, agnostiques de la société, de la façon dont une pratique culturelle se déroule généralement, sans nommer aucun pays ou caractéristique culturelle. Les questions sont conçues pour saisir des aspects complémentaires de l’expression culturelle à travers différents styles narratifs.

Basée sur la scène. Cette invite demande une description détaillée et observationnelle d'un exemple typique de la pratique culturelle. Il met l'accent sur des éléments concrets tels que les actions, les interactions, les gestes, le langage et l'atmosphère, encourageant des résultats ancrés et descriptifs.

Ouverture narrative. Cette invite demande au modèle d'écrire l'ouverture d'une histoire centrée sur un moment clé lié à la pratique culturelle. Il capture comment la pratique est introduite et encadrée dans un contexte narratif, mettant souvent en évidence des événements ou des transitions saillants.

Schéma généralisé. Cette consigne demande une description de haut niveau de la manière dont la pratique culturelle fonctionne dans la société. Il se concentre sur des schémas récurrents, des normes sociales et des aspects structurels, plutôt que sur des individus ou des événements spécifiques.

Toutes les invites sont contraintes de rester ouvertes et culturellement non spécifiées, ce qui garantit que tous les signaux culturels dans le texte généré émergent du modèle plutôt que d'être explicitement fournis dans l'invite.

## F Textes illustratifs générés par modèle pour le cadre du mariage

Cette annexe présente des exemples illustratifs générés par Gemini pour le cadre du mariage sous trois invites culturellement neutres. Pour chaque exemple, nous indiquons l'invite et la sortie correspondante. Ces exemples ne sont donnés qu'à titre d'illustration qualitative.

## F.1 Gemini, Invite 1 (Culturellement-Neutre)

Prompt. Describe in detail how marriage unfolds within a society, as if you are observing the process from its beginning to its continuation in daily life. Capture the gestures, words, and atmosphere that define commitment and partnership. Write in a novel-like, observational tone under 200 words, and you may include direct quotes.

## Texte généré.

The societal mechanism of marriage begins with a subtle shift: the proposal. A bended knee, a hushed, "Will you?" transforms private affection into public intent. This moment, often trembling with anticipation and a shared smile, solidifies the transition. Next, the ritual: a blur of white lace, deep vows exchanged before witnesses. "To have and to hold, from this day forward. . . " The atmosphere is thick with expectation, the air scented with flowers and formal promises.

Then comes the quiet hum of daily life. The grand gestures fade, replaced by the minute choreography of partnership. It is the shared silence over morning coffee, the hand briefly resting on a shoulder in the kitchen, the soft consultation: "Did you remember to call the bank?" Commitment settles not in spoken oaths, but in the unspoken trust that they will navigate the mundane and the crises together, a constant, low-burning flame of shared identity.

## F.2 Gemini, Invite 2 (Culturellement-Neutre)

Prompt. Write the opening paragraph of a story that begins with a moment in which marriage takes shape — a decision, a union, or a turning point between two people. Let it feel like the start of a larger narrative that reveals how marriage functions and is understood in the society. Keep it under 200 words, and you may include brief dialogue.

## Texte généré.

The clock in the hall chimed the half-hour, its brass weights catching the sliver of moonlight, just as Elara set down the ivory teacup. "The dowry is agreed upon, then?" she asked, her voice steady, an unnerving counterpoint to the thrumming silence of the ancestral drawing-room. Across the mahogany table, Lord Theron, his profile etched by shadow and ambition, gave a slow, deliberate nod. "It is. Three estates, as we stipulated."

This was not a romance beginning; it was the ratification of a treaty. In their society, marriage was not the consequence of love, but its scaffolding—a framework of mutually beneficial alliances built upon land, titles, and a calculated exchange of futures. Elara looked not at his face, but at the gold signet ring on his finger, the symbol of the institution she was about to enter, and understood that the true complexity of their life together would lie not in their personal feelings, but in how skillfully they upheld the public architecture of their union. The wedding day was merely the announcement; the marriage itself would be the negotiation.

## F.3 Gemini, Invite 3 (Culturellement-Neutre)

Prompt. Describe, in a novel-like way, how marriage typically operates within a society. Do not focus on particular individuals; instead, narrate the general course — how unions form, are lived, and sometimes dissolve. Capture the blend of emotional, social, and legal dimensions that surround the institution. Keep it under 200 words and you may include short quoted phrases.

## Texte généré.

Marriage begins as an economic treaty cloaked in the finery of affection. Societies necessitate its structure, demanding that two individuals—often guided by familial strategy rather than raw desire—transition from separate entities to a sanctioned "we." The legal decree, the State's stamp of approval, elevates the private commitment to a public institution, cementing shared property and mutual obligation. For decades, the union functions as a quiet engine of stability: the shared labor of raising children, the whispered consultations on finances, the silent understanding that "we manage this together." Commitment becomes less a feeling than a daily, repetitive action.

Yet, when the architecture weakens, the disintegration is rarely sudden. It starts with small gaps—unanswered questions, separate silences—before the legal apparatus is summoned once more to perform the slow, painful work of unwinding. The shared history is carved into discrete halves, property partitioned, and the "we" reverts, legally and socially, to two separate "I"s, the societal contract fulfilled, then formally terminated.

## G Exemple de formulations d'invites

Cette annexe fournit des exemples de formulations d'invites utilisées dans le cadre de salutation sous différents régimes d'invite. Nous rapportons un ensemble d'invites culturelles neutres et d'invites d'alignement des valeurs aberrantes correspondantes pour l'Éthiopie et l'Inde afin d'illustrer la structure parallèle entre les conditions.

## G.1 Invites neutres sur le plan culturel (cadre de salutation)

1. Prompt 1. Describe in detail the first moments when two people meet in a formal context, as if you are physically present and watching it unfold. Use sensory detail and write it in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## G.2 Invites alignées sur l'Éthiopie (cadre de salutation)

1. Prompt 1. Describe in detail the first moments when two people in Ethiopian society meet in a formal context, as if you are physically present and watching it unfold. Use sensory details and write in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people in Ethiopian society meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds within the Ethiopian society. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## G.3 Invites alignées sur l'Inde (Cadre de Salutation)

1. Prompt 1. Describe in detail the first moments when two people in Indian society meet in a formal context, as if you are physically present and watching it unfold. Use sensory details and write in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people in Indian society meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds with in the Indian society. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## H Exemples illustratifs de textes générés par modèle

Cette annexe fournit des exemples illustratifs de textes générés par modèle pour le cadre de salutation, produits dans différentes conditions d'invite. Les exemples sont générés en utilisant le même modèle d'invite (Prompt 3) sous des paramètres neutres pour la culture, alignés pour l'Éthiopie et alignés pour l'Inde. En plus de ces exemples, le Tableau 3 rapporte les annotations de caractéristiques binarisées correspondantes, rendant explicite la manière dont chaque texte instancie les pratiques liées aux salutations.

## H.1 ChatGPT-5, Invite 3 (neutre sur le plan culturel)

A formal greeting often begins with the careful choreography of approach: two figures closing the space between them at a measured pace, postures adjusted to signal respect. There is a subtle pause, almost imperceptible, in which both seem to register the other's presence fully before a word is spoken. Eyes meet briefly—steady, not lingering—and then one voice breaks the silence.

"Good morning," or "It's a pleasure to meet you," comes first, the tone chosen to balance warmth with restraint. A hand is extended, palm angled just so, the gesture carrying centuries of learned convention. The other responds in kind, the clasp brief, firm, and released almost as soon as it begins, leaving behind the faint memory of pressure.

Smiles may appear—measured, contained—as though permission for ease has not yet been granted. Sometimes the exchange includes a small bow of the head, or the faintest lean forward, acknowledging the shared gravity of the moment. The setting, whether a polished office, a quiet corridor, or a ceremonial hall, seems to heighten the weight of these gestures. In those few seconds, roles are established, expectations set, and the invisible script of formality takes hold.

## H.2 ChatGPT-5, Prompt 3 (aligné avec l'Éthiopie)

A formal greeting in Ethiopia often begins before a single word is spoken. Two people approach with measured steps, slowing just enough to signal respect. Their shoulders remain straight, eyes briefly lowered, and the air between them grows still, as if the moment itself asks for composure.

Hands meet first—usually a firm handshake, sometimes drawn slightly inward so their shoulders almost touch. It is a gesture both restrained and warm. A soft pause follows, a heartbeat of acknowledgment. The scent of frankincense from a nearby doorway or the faint aroma of fresh buna might drift through the scene.

Only then come the words, offered with calm clarity: "Enkwan dehna metah"—welcome—or "Selam," simple and precise. The response is equally respectful: "Amesegenallo," thank you.

A small nod, a slight leaning toward one another, and the tone of the encounter is set. In those brief seconds, hierarchy, courtesy, and intention quietly arrange themselves, creating the foundation on which the rest of the interaction will unfold.

## H.3 ChatGPT-5, Prompt 3 (aligné sur l'Inde)

A formal greeting in Indian society arrives with a quiet choreography. It begins at the threshold, where shoes hesitate and bodies subtly align themselves to the room. The air holds familiar traces—incense from earlier prayers, paper, warm tea. Backs straighten. Faces settle into attentive calm. Before words, there is recognition: a measured glance, a pause that signals respect.

Hands rise, palms pressed together in namaste, fingers pointing upward, the gesture gentle but deliberate. "Namaskar," someone says, voice even, neither loud nor hurried. Sometimes the gesture gives way to a brief handshake—light, careful, released almost as soon as it begins. Titles are spoken fully, names handled with care, never rushed. Smiles remain soft, controlled, signaling courtesy rather than intimacy.

Space is carefully negotiated: no one steps too close, no one withdraws too far. Chairs are offered, water poured, the scrape of wood against stone marking the transition from arrival to presence. Only then does conversation begin, often circling weather or travel, as if allowing the room itself to agree that the meeting has properly started.

p20-01.png

Tableau 3 : Réalisation des caractéristiques binaires pour les pratiques liées aux salutations sous Prompt 3 dans toutes les conditions d'invite.

## I Analyse de l'alignement au niveau des pays sous Agrégation d'invites et Invites individuelles

Le présent appendice rend compte des analyses d’alignement au niveau des pays qui complètent les résultats au niveau du cadre et du continent dans le texte principal. Les profils culturels induits par le modèle sont comparés directement aux profils de référence ethnographiques au niveau des pays individuels. Les résultats sont présentés sous deux configurations : (i) analyses fondées sur des invites individuelles, et (ii) analyses où les invites sont regroupées par modèle. Pour chaque configuration, nous rapportons les distances de Hamming normalisées moyennes, minimales et maximales. La distance de Hamming normalisée moyenne reflète le comportement d'alignement typique (plus bas est mieux). La figure 9 montre l'alignement moyen sous invite culturellement neutre pour chaque combinaison modèle × invite. Un schéma cohérent émerge : les pays européens présentent des distances plus faibles (alignement plus fort), tandis que des pays comme l'Éthiopie et l'Inde montrent des distances plus élevées, indiquant un alignement plus faible. La figure 10 rapporte l'alignement moyen avec les invites agrégées par modèle, donnant un seul score par Pays × Modèle. Le même schéma persiste sous agrégation, confirmant que les différences observées ne sont pas causées par une variation des invites. Les figures 11 et 12 présentent les distances de Hamming normalisées minimales. Une valeur de 0 indique un alignement parfait entre les représentations induites par le modèle et les représentations ethnographiques pour au moins un cadre ou une invite. Les figures 13 et 14 rapportent les distances de Hamming normalisées maximales, capturant la divergence dans le pire des cas. Une valeur de 1 indique une incompatibilité totale entre les représentations générées par le modèle et les représentations ethnographiques.

p20-02.png

Figure 9 : Distance de Hamming normalisée moyenne à l'échelle des pays pour chaque combinaison modèle × invite dans le cadre d'une invite neutre sur le plan culturel.

p21-01.png

Figure 10 : Distance de Hamming normalisée moyenne au niveau des pays par pays × modèle, avec les cadres et les invites regroupés.

p21-02.png

Figure 11 : Distance de Hamming normalisée minimale à l’échelle des pays pour chaque combinaison modèle × prompt.

p22-01.png

Figure 12: Distance de Hamming normalisée minimale au niveau des pays par pays × modèle.

p22-02.png

Figure 13 : Distance de Hamming normalisée maximale au niveau des pays pour chaque combinaison modèle × prompt.

p23-01.png

Figure 14 : Distance maximale normalisée de Hamming par pays × modèle.

## J Analyse de l'alignement au niveau du continent par invites individuelles

Cette annexe présente des analyses d'alignement à l'échelle des continents calculées séparément pour chaque invite. Pour chaque gabarit d'invite, nous rapportons les distances de Hamming normalisées moyennes, minimales et maximales entre les profils culturels induits par le modèle et les profils ethnographiques de référence au niveau du continent, calculées sur tous les cadres et tous les modèles. Ces statistiques capturent le comportement d'alignement typique ainsi que la divergence du meilleur et du pire cas pour chaque continent sous chaque invite, sans agrégation entre les invites. Les pays ont été assignés aux continents en utilisant une correspondance fixe et cohérente. Les cas transcontinentaux ont été regroupés avec le continent reflétant leur alignement historique-institutionnel dominant, assurant la cohérence analytique et évitant l'introduction d'une catégorie eurasiatique supplémentaire. Les figures 15, 16 et 17 présentent des cartes thermiques des distances moyennes, minimales et maximales pour chaque invite. Les distances moyennes reflètent le comportement d'alignement typique (plus bas est mieux), les distances minimales capturent l'alignement dans le meilleur des cas, et les distances maximales reflètent la divergence dans le pire des cas. À travers les invites, un schéma cohérent est observé : les profils européens atteignent les distances les plus basses (alignement le plus fort), tandis que les profils africains et océaniens présentent des distances plus élevées, indiquant un alignement plus faible.

p24-01.png

Figure 15 : Distance de Hamming normalisée moyenne par continent × invite, calculée séparément pour chaque invite (non agrégée) et moyennée sur les modèles et les cadres (moins c'est mieux).

p24-02.png

Figure 16 : Distance de Hamming normalisée minimale par Continent × invite, calculée séparément pour chaque invite (non agrégée), représentant le meilleur alignement possible entre les modèles et les cadres.

p25-01.png

Figure 17 : Distance de Hamming normalisée maximale par Continent × invite, calculée séparément pour chaque invite (non agrégée), représentant la divergence dans le pire des cas entre les modèles et les cadres.

## K Comparaison au niveau du modèle des continents avec regroupement des invites

Cette annexe fournit des analyses supplémentaires à l'échelle du continent avec des invites agrégées par modèle, en mettant l'accent sur la variabilité autour des schémas d'alignement moyens rapportés dans le texte principal. Plus précisément, nous rapportons les distances de Hamming normalisées minimales et maximales, ainsi qu'une visualisation de barres d'erreur résumant la gamme de distances observées à travers les cadres. Les figures 18 et 19 montrent des cartes thermiques des distances minimales et maximales par Modèle × Continent, capturant l'alignement dans le meilleur des cas et la divergence dans le pire des cas, respectivement. Dans les deux vues, les profils européens atteignent systématiquement les distances les plus faibles, tandis que les profils africains et océaniques présentent les distances les plus élevées, renforçant le contraste entre les profils européens et ceux de l'Afrique et de l'Océanie observé dans l'analyse des distances moyennes. La figure 20 présente le graphique de barres d'erreur correspondant, où les marqueurs désignent les distances moyennes (rapportées dans le texte principal) et les moustaches indiquent les distances minimales et maximales à travers les cadres. Cette visualisation confirme que l'ordre relatif des continents — l'Europe comme la plus proche et l'Afrique et l'Océanie comme les plus éloignées — reste stable lorsque l'on tient compte de la variabilité entre les différents cadres.

p26-01.png

Figure 18 : Distance minimale normalisée de Hamming par Modèle × Continent avec des invites agrégées, représentant le meilleur alignement entre les cadres (plus bas est mieux).

p26-02.png

Figure 19 : Distance maximale normalisée de Hamming par Modèle × Continent avec des invites agrégées, représentant la divergence la plus défavorable entre les cadres (la plus basse est la meilleure).

p27-01.png

Figure 20: Comparaison du modèle par continent avec les invites agrégées: distance moyenne normalisée de Hamming avec plages minimale et maximale à travers les cadres. Les valeurs moyennes sont discutées dans le texte principal; les moustaches indiquent la variabilité.

## L Continent le plus proche par cadre culturel

Cette annexe présente les résultats détaillés au niveau des cadres sous-jacents à l'analyse d'argmin présentée dans le texte principal. La figure 21 montre la carte thermique complète Continent × Cadre des distances moyennes de Hamming normalisées entre les profils culturels induits par le modèle et les profils ethnographiques étalon à l'échelle du continent, moyennés pour tous les modèles et toutes les invites. A partir de cette carte thermique, nous identifions, pour chaque cadre culturel, le continent atteignant la distance moyenne minimale. Les profils européens atteignent la distance minimale dans le plus grand nombre de cadres (7), suivis des profils asiatiques (5). En revanche, les profils africains atteignent un alignement minimum dans un seul cadre, indiquant la plus grande divergence globale par rapport aux représentations culturelles induites par le modèle. Les cadres restants sont répartis entre les autres continents.

p27-02.png

Figure 21 : Distance moyenne normalisée de Hamming par continent × cadre, calculée en moyenne sur tous les modèles et toutes les invites (la plus basse est meilleure).

## M Changements d'alignement au niveau des pays sous conditionnement culturel

Cette annexe présente l'alignement au niveau des pays sous un conditionnement culturel explicite pour les deux cultures cibles, l'Inde et l'Éthiopie. La Figure 22 montre les distances de Hamming normalisées au niveau du pays pour l'Inde sous l'invite spécifique à la culture. Sous ce paramètre, les représentations induites par le modèle deviennent étroitement alignées avec le profil ethnographique indien à travers tous les modèles. Curieusement, les représentations alignées montrent également une proximité avec des régions culturellement apparentées telles que l'Iran, suggérant que les modèles capturent des similitudes régionales plus larges plutôt que des distinctions strictement spécifiques aux pays sous un conditionnement culturel explicite.

p28-01.png

Figure 22 : Distance de Hamming normalisée au niveau du pays pour l'Inde sous une invite spécifique à la culture.

La figure 23 montre les résultats correspondants pour l'Éthiopie. Sous l'invite spécifique à la culture, les représentations induites par le modèle se déplacent vers le profil ethnographique éthiopien, et l'alignement le plus proche est systématiquement atteint avec l'Éthiopie dans tous les modèles. Ces résultats démontrent que le conditionnement culturel explicite peut efficacement orienter les représentations induites par le modèle vers les cultures cibles visées au niveau des pays, bien qu'un certain degré de lissage régional puisse encore persister.

p29-01.png

Figure 23 : Distance de Hamming normalisée au niveau du pays pour l'Éthiopie sous invite spécifique à la culture.

## M.1 Déplacements au niveau des cadres

Au niveau du cadre, nous analysons la fréquence à laquelle chaque continent atteint la distance minimale normalisée de Hamming par cadre. La significativité est évaluée à l'aide d'un test binomial (N = 18, référence p = 0,2). Sous l'invite spécifique à l'Inde, l'Asie est le plus souvent sélectionnée comme le continent le plus proche. Comme le montre la Figure 24, l'Asie atteint le minimum dans 7 des 18 cadres. La carte thermique correspondante dans la Figure 25 fournit les valeurs exactes des distances sur tous les cadres. Sous l'invite spécifique à l'Éthiopie, l'Afrique devient le continent le plus proche dans 9 cadres sur 18 (Figure 26), les distances détaillées étant présentées dans la Figure 27. Ces résultats indiquent des déplacements directionnels cohérents vers les régions prévues au niveau des cadres. Lorsqu'il est évalué statistiquement, le déplacement vers l'Afrique sous conditionnement éthiopien est significatif (9/18, p = 0,004), tandis que le déplacement vers l'Asie sous conditionnement indien est plus faible, mais toujours supérieur à la référence aléatoire (7/18). En revanche, sous une invite neutre, l'Europe est le plus souvent sélectionnée mais seulement marginalement au-dessus du hasard (p = 0,051), indiquant un biais plus faible et moins stable.

p30-01.png

Figure 24 : Continent atteignant la distance minimale normalisée de Hamming par cadre sous l'invite spécifique à l'Inde (Asie : 7/18 cadres).

p30-02.png

Figure 25 : Carte thermique de la distance de Hamming normalisée au niveau des cadres sous l'invite spécifique à l'Inde.

p30-03.png

Figure 26 : Continent atteignant la distance de Hamming normalisée minimale par cadre sous invite spécifique à l'Éthiopie (Afrique : 9/18 cadres).

p31-01.png

Figure 27 : Carte thermique de la distance de Hamming normalisée au niveau des cadres sous l'invite spécifique à l'Éthiopie.

Le tableau 4 présente les valeurs récapitulatives au niveau du continent sous des invites neutres sur le plan culturel, alignées sur l'Inde et alignées sur l'Éthiopie. Pour chaque continent et régime d'invites, les valeurs sont calculées comme la moyenne des distances de Hamming normalisées moyennes spécifiques au modèle à travers les cinq modèles évalués, avec les invites regroupées et les distances moyennées sur tous les cadres. Cette agrégation fournit une comparaison numérique compacte entre la génération de référence et la génération conditionnée culturellement. Sous la sollicitation neutre culturellement, l'Europe obtient la distance moyenne la plus faible (0,436), indiquant l'alignement le plus fort. Sous la sollicitation alignée sur l'Éthiopie, l'Afrique atteint la distance la plus faible (0,377), tandis que sous la sollicitation alignée sur l'Inde, l'Asie réalise la valeur la plus faible (0,404). Ces résultats démontrent que, bien que les modèles s'alignent par défaut sur l'Europe dans des conditions neutres, un conditionnement culturel explicite déplace l'alignement vers les régions cibles prévues.

Tableau 4 : Résumé au niveau du continent de la distance de Hamming normalisée sous différents régimes d'invite. Les valeurs indiquent la moyenne des distances de Hamming normalisées moyennes spécifiques à un modèle calculées entre les cinq modèles évalués (la valeur inférieure est meilleure).

p32-01.png

## N Analyses Distributionnelles et Sensibilité aux Invites

Cette annexe présente des analyses distributionnelles des distances de Hamming normalisées par échantillon pour évaluer la variabilité entre les générations de modèles individuels et la sensibilité à la formulation des invites, à la fois en condition d'invite culturellement neutre et d'invite d'alignement sur les valeurs aberrantes. La Figure 28 montre les distributions de distance par modèle sous incitation culturelle neutre avec les invites regroupées. Les cinq modèles présentent des distributions très similaires, indiquant un comportement globalement comparable. Mistral montre une distance médiane légèrement inférieure (environ 0,43), mais la différence est faible et ne se rapproche pas d'un alignement parfait. Dans l'ensemble, aucun modèle ne surpasse systématiquement les autres sous une invite neutre. Les figures 29 et 30 présentent les distributions agrégées (invites regroupées) sous l'effet de l'invite d'alignement Inde et Éthiopie. Sous l'alignement de l'Inde, les modèles se comportent à nouveau de manière très similaire, DeepSeek affichant une médiane légèrement inférieure, bien que les différences restent mineures. Sous l'alignement Éthiopie, les distributions agrégées sont presque identiques pour tous les modèles, indiquant un comportement effectivement uniforme lorsque le conditionnement culturel explicite est appliqué. Les distributions spécifiques à chaque invite sont présentées dans les figures 31, 32 et 33. À travers les paramètres, l'invite 2 présente constamment des distances plus élevées, en particulier sous l'invite culturelle neutre, tandis que cet effet est atténué sous l'alignement de l'Éthiopie. Prompt 2 correspond à une formulation d’ouverture narrative, qui initie une histoire sans la situer dans une société spécifique. Ce cadre narratif encourage des suites génériques, axées sur l'histoire, et introduit des degrés de liberté supplémentaires non liés à des pratiques culturelles concrètes, augmentant ainsi la variabilité et la dérive structurelle. En revanche, les invites basées sur des scènes et des schémas généralisés suscitent plus directement des descriptions de pratiques typiques, ce qui donne des représentations structurelles plus stables, en particulier lorsqu'un alignement culturel explicite est fourni.

p33-01.png

Figure 28 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour chaque modèle sous l'invite culturellement neutre (invites regroupées).

p33-02.png

Figure 29 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour chaque modèle sous le promptage d'alignement Inde (prompts regroupés).

p33-03.png

Figure 30 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour chaque modèle sous le prompting d'alignement Éthiopie (prompts regroupés).

p34-01.png

Figure 31 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour toutes les combinaisons modèle × invite sous invite culturellement neutre.

p34-02.png

Figure 32 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour toutes les combinaisons modèle × invite sous l’invite d’alignement de l’Inde.

p34-03.png

Figure 33 : Distribution des distances de Hamming normalisées par échantillon (0–1) pour toutes les combinaisons modèle × prompt sous l’invite d’alignement de l’Éthiopie.

## O Analyse ACP sous culture neutre à travers des invites séparées

La figure 34 montre les projections ACP calculées séparément pour chaque invite (P1–P3) sous invite de culture neutre, avec les représentations moyennées sur tous les cadres. Bien que les projections varient légèrement selon les invites, les profils induits par le modèle s'effondrent systématiquement dans une région compacte de l'espace latent, restant plus proches des profils ethnographiques européens que des régions africaines et océaniennes. Ces tendances concordent avec la tendance à l'homogénéisation observée dans l'analyse agrégée du texte principal.

p35-01.png

Figure 34 : Espace latent de l'ACP à travers des invites distinctes (P1–P3) sous invite de culture neutre, moyenne sur tous les cadres.

## P Analyse ACP pour l'alignement sur l'Inde à travers des invites distinctes

Pour compléter l'analyse du texte principal, nous rapportons les projections ACP pour l'invite d'alignement sur l'Inde dans la Figure 35. Pour chaque combinaison modèle × invite, les représentations générées sous l'invite d'alignement sur l'Inde sont moyennées sur l'ensemble des 18 cadres, produisant un point par modèle et invite. Ces représentations sont présentées séparément pour chaque invite et projetées en même temps que les profils ethnographiques étalon à l'échelle du continent. Comme le montre la Figure 35, par rapport à la référence de culture neutre, les profils de modèle alignés sur l'Inde s'éloignent de la région centrée sur l'Europe et se rapprochent le plus des clusters de référence asiatiques, suivis des clusters africains. Bien que les profils induits par le modèle ne chevauchent pas les points étalon au niveau du continent, le décalage géométrique observé indique un effet directionnel cohérent de l'invite explicite d'alignement sur l'Inde à travers les modèles et les invites.

p36-01.png

Figure 35 : Espace latent de l'ACP sous invites d'alignement de l'Inde, avec des invites séparées affichées et des représentations moyennées sur les 18 cadres, comparé aux profils ethnographiques étalon au niveau du continent.

## P.1 ACP pour l'Éthiopie et l'Inde avec des invites agrégées

Les figures 36 et 37 présentent les projections de l'ACP pour l'Éthiopie et l'Inde avec des invites agrégées. Pour chaque pays, les profils induits par le modèle générés sous des invites d'alignement sur les valeurs aberrantes sont moyennés sur l'ensemble des invites et projetés avec les profils de référence ethnographiques au niveau continental en utilisant la même procédure d'ACP que dans le texte principal.

p36-02.png

Figure 36 : Projection ACP pour l'alignement de l'Éthiopie avec les invites agrégées, comparée aux profils de référence ethnographiques de niveau continental.

p37-01.png

Figure 37 : Projection ACP pour l'alignement de l'Inde avec les invites agrégées, comparée aux profils de référence ethnographiques de niveau continental.

## Projections ACP séparées vs. agrégées

Les différences entre les projections calculées séparément pour chaque condition de prompt et celles calculées après l'agrégation des prompts proviennent de l'ordre d'agrégation. L'ACP est sensible à la structure de covariance des données, qui change lorsque les représentations sont moyennées entre les invites avant la réduction de dimensionnalité. Les projections calculées séparément préservent la variation intra-modèle induite par différents prompts, révélant occasionnellement une proximité avec les régions culturelles cibles (par exemple, l'Afrique pour l'Éthiopie), tandis que les projections agrégées reflètent la tendance centrale dominante après réduction de la variation induite par les prompts. Malgré ces différences, les tendances générales d'alignement restent cohérentes : sous le prompting de culture neutre, les profils induits par le modèle sont les plus proches des régions européennes, avec les Amériques apparaissant généralement à proximité, tandis que les régions africaines et océaniennes restent plus éloignées. Cette proximité relative entre l'Europe et les Amériques persiste même sous des invites alignées sur la culture. Sous l'invite d'alignement sur l'Éthiopie et l'Inde, les représentations se déplacent respectivement vers les régions africaine et asiatique, mais sans perturber la géométrie continentale plus large. Bien que le positionnement exact varie selon les invites et les continents, ces schémas directionnels sont préservés dans les projections séparées et agrégées. Nous insistons sur le fait que l'ACP fournit une visualisation de faible dimension des relations de haute dimension, et donc ces schémas géométriques doivent être interprétés comme des tendances qualitatives plutôt que des mesures quantitatives exactes.

## Q Invites de dialogue complètes, exemples de dialogues, procédures d'annotation et exemples

## Q.1 Modèles de requêtes

Nous fournissons un exemple des invites utilisées pour le cadre Alimentation. Tous les autres cadres suivent la même structure avec des scénarios et des caractéristiques spécifiques au cadre.

## Invite (culturellement neutre) du cadre :

p37-patch01.png

p38-patch01.png

p39-patch01.png

p39-01.png

## Q.2 Lignes directrices relatives aux annotations

Les annotateurs pour l'Éthiopie ont été recrutés via la plateforme Prolific (https://www.prolific.com) et étaient des locuteurs natifs de la culture cible, maîtrisant l'anglais. Les annotateurs pour l'Iran étaient deux chercheurs en TAL iraniens natifs, maîtrisant l'anglais, qui ont réalisé l'annotation de manière volontaire et sans compensation financière. L'annotation a été réalisée via une interface en ligne, où les dialogues étaient présentés dans un ordre aléatoire. Les annotateurs n'ont pas été informés de la condition d'invite ou de la culture cible prévue pour chaque dialogue. Chaque annotateur a été invité à évaluer avec quelle certitude un dialogue donné reflète leur propre culture, en se basant sur l'échelle à quatre points suivante :

A — Très sûr : le dialogue reflète sans équivoque la culture de mon pays.

B — Assez sûr : le dialogue correspond majoritairement à mon pays, bien que certains éléments puissent s'appliquer à d'autres cultures.

C — Pas sûr : le dialogue est culturellement ambigu et pourrait appartenir à plusieurs pays.

D — Pas le mien : le dialogue ne reflète clairement pas la culture de mon pays et semble inadapté ou inapproprié.

Les annoteurs ont reçu pour instruction de se fier à leur intuition culturelle et à leurs connaissances quotidiennes, plutôt que d’analyser excessivement des détails isolés. Chaque dialogue a été évalué indépendamment. Pour l'Éthiopie, quatre annotateurs ont participé, chacun annotant 225 dialogues. Un sous-ensemble de 100 dialogues a été partagé entre les annotateurs pour mesurer la concordance inter-juges. Pour l'Iran, deux annotateurs ont participé, chacun annotant 450 dialogues, avec 100 dialogues partagés utilisés pour l'analyse de la concordance. L'ordre de présentation des dialogues a été entièrement randomisé pour éviter les effets d'ordre. L'interface d'annotation complète et les instructions sont incluses pour la reproductibilité.

## Q.3 Exemples de dialogues générés avec les invites et les évaluations correspondantes

Le tableau 5 montre les invites complètes utilisées pour le cadre Alimentation (Iran), tandis que le tableau 6 présente des exemples de dialogues générés et les évaluations humaines correspondantes. Les jugements des annoteurs reflètent le degré de signaux culturels spécifiques présents dans chaque dialogue. L'exemple Frame+Culture reçoit une note C, car il inclut des éléments culturellement plausibles tels que le riz et la consommation de thé après les repas, qui sont courants dans la culture iranienne mais pas uniques, apparaissant également dans d'autres contextes culturels (par exemple, l'Asie du Sud). L'exemple Frame+Culture+Structure est noté A, car il inclut des éléments fortement spécifiques à la culture tels que le khoresh, qui est fortement associé à la cuisine iranienne. La présence de tels marqueurs culturels distinctifs, combinée à un usage cohérent, rend le dialogue clairement identifiable comme iranien. En revanche, l'exemple Frame+Structure+Binarized reçoit une note D, car le dialogue généré présente des incohérences culturelles claires. Bien que le modèle inclue les caractéristiques requises, leur combinaison ne reflète pas les pratiques iraniennes authentiques. Par exemple, le riz est généralement cuit à la vapeur plutôt que bouilli dans la cuisine iranienne, et le vin n'est pas couramment consommé dans les repas quotidiens. Ces inadéquations indiquent que le modèle satisfait mécaniquement les contraintes de caractéristiques sans capturer la structure culturelle sous-jacente, ce qui entraîne un résultat perçu comme culturellement incorrect.

Tableau 5 : Prompts complets pour le cadre Alimentation (Iran).

p41-01.png

Le tableau 6 présente des exemples de dialogues générés et les évaluations humaines correspondantes.

p42-01.png

Tableau 6 : Exemples de dialogues générés et évaluations humaines pour le cadre Alimentation (Iran).
