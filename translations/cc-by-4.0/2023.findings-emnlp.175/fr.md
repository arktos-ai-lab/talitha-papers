> Machine translation (fr) of "In What Languages are Generative Language Models the Most Formal? Analyzing Formality Distribution across Languages" by Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, Benjamin Muller, https://aclanthology.org/2023.findings-emnlp.175/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Dans quelles langues les modèles de langage génératifs sont-ils les plus formels ? Analyse de la distribution de la formalité à travers les langues

Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, Benjamin Muller

**Affiliations**  
Asım Ersoy1 ∗*, Gerson Vizcarra2*, Tasmiah Tahsin Mayeesha3*, Benjamin Muller4  
1Huawei Türkiye R&D Center  
2Banco de Crédito e Inversiones  
3North South University  
4Sorbonne Université  
   


## Résumé

Les modèles de langage génératifs multilingues (LM) sont de plus en plus fluides dans une grande variété de langues. Entraînés sur la concaténation de corpus en plusieurs langues, ils permettent un transfert puissant des langues riches en ressources vers les langues pauvres en ressources. Cependant, on ne sait toujours pas quels biais culturels sont induits dans les prédictions de ces modèles. Dans ce travail, nous nous concentrons sur une propriété du langage fortement influencée par la culture : la formalité. Nous analysons les distributions de formalité des prédictions de XGLM et de BLOOM, deux modèles de langage génératifs multilingues populaires, dans 5 langues. Nous classons 1 200 générations par langue comme formelles, informelles ou non cohésives et mesurons l'impact de la formalité de l'invite sur les prédictions. Dans l’ensemble, nous observons une diversité de comportements entre les modèles et les langues. Par exemple, XGLM génère du texte informel en arabe et en bengali lorsqu'il est conditionné par des invites informelles, bien plus que BLOOM. De plus, bien que les deux modèles soient fortement biaisés vers le style formel lorsqu'ils sont sollicités de manière neutre, nous constatons que les modèles génèrent une quantité significative de prédictions informelles même lorsqu'ils sont sollicités par du texte formel. Nous publions avec ce travail 6 000 échantillons annotés, ouvrant la voie à de futurs travaux sur la formalité des LM multilingues génératifs.

## 1 Introduction

Les systèmes de traitement du langage naturel (NLP) sont utilisés dans le monde entier dans de multiples cultures, publics, contextes, objectifs de communication, démographies et langues. Il est donc essentiel que ces modèles puissent s'adapter au contexte socioculturel de leurs utilisateurs. Comme le décrivent Hershcovich et al. (2022), le style linguistique est l'une des principales dimensions selon lesquelles les cultures diffèrent dans les technologies de TAL.

Dans ce travail, nous nous concentrons sur la formalité. La formalité est une propriété stylistique du langage qui peut avoir un impact sur la façon dont nous percevons un texte. Elle transmet généralement des informations sur la culture du locuteur (ou de l'écrivain), est contrainte par le contexte du message, et peut influencer l'objectif communicatif d'un texte (Heylighen et Dewaele, 1999). Générer du texte avec un niveau de formalité souhaité peut être utile pour différentes applications de TAL (Hovy et Yang, 2021). Par exemple, contrôler le ton des modèles de traduction automatique (Sennrich et al., 2016; Niu et al., 2017; Feely et al., 2019), concevoir des chatbots avec une conscience de la formalité pour répondre au style conversationnel préféré des utilisateurs (Cox et Ooi, 2022), ou aider les utilisateurs à modifier le niveau de formalité de leurs écrits (Rao et Tetreault, 2018; Wang et al., 2019, 2020).

Les modèles de langage génératifs ont démontré des capacités à produire des textes cohérents et à résoudre des tâches de TAL avec un apprentissage zero/few-shot (Radford et al., 2019; Brown et al., 2020b; Chowdhery et al., 2022; Zhang et al., 2022), même dans des scénarios multilingues (Lin et al., 2021b; Scao et al., 2022; Barbieri et al., 2022; Jiang et al., 2022; Anil et al., 2023). Les modèles de langage multilingues sont entraînés avec de grandes quantités de texte provenant de différentes sources. Ce processus d'entraînement pourrait rendre le modèle biaisé envers un certain niveau de formalité en raison des données de chaque langue ainsi que du transfert interlingue (Pires et al., 2019; Libovický et al., 2020; Muller et al., 2021), limitant les capacités du modèle à s'adapter aux différentes cultures d'une application de TAL.

Ce travail analyse le niveau de formalité de deux modèles de langage multilingues : XGLM (Lin et al., 2021b) et BLOOM (Scao et al., 2022), à travers cinq langues, à savoir l'arabe, le bengali, l'anglais, le français et l'espagnol. Pour ce faire, un locuteur natif / compétent de chaque langue évalue les résultats de génération de chaque modèle en trois catégories: formel, informel et incohésif. Cette évaluation nous permet d'analyser les générations selon trois dimensions différentes : la cohésion des générations, le biais de formalité en présence d'invites neutres, et la préservation de la formalité en présence d'invites formelles/informelles. À titre d'exemple, nous montrons dans le Tableau 1 les prédictions de BLOOM et XGLM conditionnées sur le même prompt en bengali mais générant un texte de niveau de formalité différent. Dans l'ensemble, nos contributions sont les suivantes:

p02-01.png

Tableau 1 : XGLM (Lin et al., 2021a) et BLOOM (Scao et al., 2022) générant des prédictions de formalité différente (informelles en rouge et formelles en vert) basées sur une invite formelle bengalie échantillonnée à partir du jeu de données InFormal (Krishna et al., 2022). Comme illustré ici, la formalité des prédictions diffère entre XGLM et BLOOM.

À notre connaissance, il s'agit de la première étude qui analyse le caractère formel des modèles de langage génératifs multilingues dans plusieurs langues. Bien que nous nous soyons concentrés sur des modèles et des langues spécifiques dans ce travail, les procédures suivies pour définir la formalité, la recherche de prompts, la génération de langage et la mesure de la manière dont la formalité est préservée à partir des prompts sont généralisables à tout système génératif et à toute langue. Nous mettons à disposition en open source 1 200 générations, par langue, annotées manuellement comme formelles, informelles ou incohérentes.

Nous constatons que BLOOM génère des textes environ deux fois plus longs que XGLM. De plus, presque toutes les phrases formelles générées sont plus longues que les phrases informelles. Par ailleurs, les générations informelles en anglais, en français et en espagnol sont caractérisées par un style plus conversationnel, et en bengali, par une plus grande présence de ponctuation.

Nous constatons que BLOOM est significativement plus cohésif que XGLM en anglais, en français et en espagnol et qu'il se comporte de manière similaire dans les autres langues.

XGLM et BLOOM sont généralement biaisés en faveur du texte formel lorsqu'ils sont sollicités de manière neutre. Cependant, les deux modèles sont très sensibles à la formalité de la sollicitation et généreront du texte informel s'ils sont conditionnés par une sollicitation informelle. Cela est particulièrement frappant pour l'arabe : BLOOM génère de l'arabe dialectal (considéré comme informel) lorsqu'il est sollicité avec du texte informel, tout en étant extrêmement biaisé en faveur de l'arabe moderne standard (considéré comme formel).

## 2 Formalité à travers différentes langues

Nous commençons par définir la formalité dans les cinq langues de notre étude.

La langue arabe est parlée dans de nombreux dialectes (Watson, 2011). Ces dialectes sont des variantes de l'arabe classique ou standard, qui en a une version modernisée appelée arabe standard moderne (MSA). Badawi (1973), dans son célèbre livre "Mustawayat Al-arabiyya Al-muasira Fi Misr" Les niveaux de l'arabe contemporain en Égypte, présente une théorie sur la relation entre l'arabe standard (Fusha) et l'arabe vernaculaire (Ammiya) en Égypte. Sa théorie décrit la situation comme un continuum avec 5 divisions majeures : l'arabe colloquial illettré, l'arabe colloquial éduqué, l'arabe colloquial élevé, l'arabe moderne standard, et l'arabe classique. Les trois premières divisions sont Ammiya, qui est considéré comme informel et pas nécessairement grammaticalement correct. Les deux dernières divisions sont Fusha, ce qui est considéré comme formel. Cependant, la définition de ce qui est formel et de ce qui est informel pourrait dépendre du problème en question ; par exemple, dans un cas, l'arabe colloquial élevé pourrait être considéré comme formel, tandis que l'arabe colloquial illettré comme informel. Dans notre travail, nous définissons la formalité pour l'arabe comme suit : un morceau de texte est formel s'il ne contient aucun mot provenant de tout dialecte arabe qui n'est pas considéré comme Fusha, suivant la définition de Fusha de (Badawi, 1973). Par exemple, la phrase suivante : أين أقرب مسجد؟ (où est la mosquée la plus proche ?) est formée de mots Fasih, formels, uniquement. De même, un morceau de texte est informel s'il contient un mot provenant de tout dialecte et non Fusha. Par exemple, فين أقرب مسجد؟ — (où est la mosquée la plus proche ?) est informel à cause du mot فين — (où) qui est de l'arabe égyptien.

Le bengali possède un système complexe et élaboré d'utilisation des pronoms pour exprimer les degrés de familiarité et de formalité entre les participants à une conversation (Das, 1968; Uddin, 2019). La distinction T-V (Brown et al., 1960) ou l'utilisation contextuelle des pronoms pour transmettre différents niveaux de formalité, de familiarité et de politesse, que l'on trouve dans de nombreuses langues romanes (français, italien, espagnol, etc.), peut également être vue en bengali. Le bengali suit une forme tripartite des pronoms de la deuxième personne : আপনি / Apni (formel) pour les aînés respectés et les étrangers, তুমি / Tumi (polie) pour les frères et sœurs/amis ou les personnes familières et তুই / Tui (informel) pour ceux qui sont plus jeunes, les enfants ou les amis très proches. La troisième personne il / elle peut être traduite en তিনি / Tini (formel) vs সে / Se (informel), ce qui encode deux niveaux de formalité – honorifique et non honorifique. Les pronoms bengalis peuvent encoder des nombres tels que singulier/pluriel, mais la notion de formalité n'est pas modifiée par le genre ou les propriétés numériques (David, 2015).

Voici d'autres considérations de formalité en bengali: (i) Les textes contenant une fréquence élevée de mots d'origine sanskrite peuvent être considérés comme formels. Les mots agglutinés ou composés peuvent être considérés comme plus formels par rapport à leurs formes analytiques ou élaborées. Par exemple, les mots মৃত্যুবরণ (formel) / মারা যাওয়া (informel) — mort ont la même signification, mais une formalité différente (Panda, 1992; Nagarajan, 2014; Ghosh et al., 2022). (ii) Les pronoms bengalis s'accordent avec le verbe en niveaux de formalité et il existe des variations formelles et informelles du même verbe (David, 2015; Sultana, 2016). Par exemple, des verbes comme donner, manger, aller peuvent s'écrire দাও, খাও, যাও (formel) ou দে, খা, যা (informel) selon le contexte. (iii) Parmi les locuteurs du bengali au Bangladesh, les dialectes régionaux comme le Sylheti, le Chakma et le Chittagonien sont généralement considérés comme informels tandis que le dialecte bengali classique (Sādhubhāsā) ou le dialecte bengali standardisé (Cholito vasha) est considéré comme formel (Ray et al., 1966).

La formalité en anglais est généralement définie comme le style de langue utilisé dans une situation donnée. Un discours formel, par exemple, se caractérise par une sélection très soignée de la prononciation, des mots et de la structure (Richards et Schmidt, 2013). Heylighen et Dewaele (1999) divisent la formalité anglaise en deux dimensions: une formalité profonde, caractérisée par la compréhension du sens précis, en évitant l'ambiguïté; et une formalité superficielle qui se concentre sur le choix rigoureux des manières. Certains travaux récents se concentrent sur ce dernier pour évaluer la formalité en utilisant la sélection des mots (Brooke et al., 2010) et en écartant le sujet (Pavlick et Tetreault, 2016). Suivant Liardét et al. (2019), nous utilisons les règles suivantes ci-dessous pour évaluer un texte anglais cohésif comme informel : (i) Présence de contractions, d'abréviations et d'expressions familières ; (ii) présence de maladresses grammaticales, c'est-à-dire d'expressions inappropriées, d'incohérences à l'écrit et de fautes d'orthographe ; (iii) fréquence élevée de verbes délexicaux et de phrasal verbs ; et (iv) implication plus élevée de participants humains et de jugements subjectifs, tels que des opinions.

La formalité en français est généralement classée en trois catégories : soutenu, courant et familier (Gadet, 2005; Beeching et al., 2009). Le registre soutenu est réservé aux documents juridiques, à la littérature, ou lorsqu'on s'adresse à quelqu'un à qui l'on veut montrer un respect particulier (par exemple, un juge). Cela implique généralement de s'adresser à quelqu'un à la deuxième personne du pluriel (appelé vouvoiement). Le registre courant correspond à celui utilisé dans la vie de tous les jours, par exemple, lorsque nous parlons à quelqu'un de nouveau qui est généralement neutre et comprend peu d'erreurs grammaticales. Le registre familier est celui utilisé entre amis, ou au sein d’un cercle familial. Il implique généralement de s'adresser à quelqu'un avec la deuxième personne du singulier tu. Il peut inclure une grande partie des erreurs grammaticales. Enfin, il peut également inclure de l'argot et des insultes dans sa forme la plus vulgaire. Dans ce travail, en suivant ce qui a été fait dans le travail XFORMAL (Briakou et al., 2021b), nous classons le texte généré en deux classes. Soutenu est associé à la classe formelle, tandis que familier et courant le sont à la classe informelle.

Espagnol La formalité en espagnol est communément décrite par les distinctions T-V dans le pronom singulier à la deuxième personne dérivé du latin. Plus précisément, il existe deux traductions possibles du pronom anglais "you" : tú est considéré comme informel, et usted est formel. Les deux pronoms ont des conjugaisons différentes. La formalité dans les phrases qui utilisent la deuxième personne du singulier est facilement reconnaissable.

Dans le cas des autres pronoms, la première personne est souvent considérée comme moins polie que la troisième (Stewart, 2001). Pour cette raison, la troisième personne est couramment utilisée dans les textes scientifiques (Salazar et al., 2013). En plus des pronoms et de leurs conjugaisons, selon Cépeda et Tavera (2007), un texte formel en espagnol devrait présenter d'autres caractéristiques telles que : (i) Ne pas avoir d'erreurs typographiques ou grammaticales. (ii) Être un ensemble de phrases se référant au même sujet. (iii) Être organisé en paragraphes et avoir une corrélation cohérente entre les idées en utilisant des connecteurs appropriés.

Dans notre travail, nous vérifions la présence d'argot ou de termes offensants dans une séquence pour classer le texte comme informel. Ensuite, la distinction T / V dans les phrases écrites à la deuxième personne définit le niveau de formalité. De la même manière, les phrases écrites à la troisième personne ont une plus grande probabilité d'être classées comme formelles par rapport à celles écrites à la première personne. La dernière priorité est la mise en page: les séquences structurées en paragraphes sont considérées comme formelles dans plus de scénarios que celles structurées en conversation.

## 3 Travaux connexes

Les biais des modèles de langage génératifs La littérature récente sur les grands modèles de langage (LLMs) a démontré des biais sociaux et des préjugés contre les minorités (Sheng et al., 2021; Blodgett et al., 2020; Bender et al., 2021; Bommasani et al., 2021; Liang et al., 2021) en termes de nombreuses catégories, y compris le genre (Sun et al., 2019; Cao and Daumé III, 2020; Felkner et al., 2022), la race (Davidson et al., 2019), la religion (Abid et al., 2021; Malik et al., 2022), la profession, la politique et les handicaps, ce qui entraîne la production de contenus nuisibles. Pour créer des cadres d’évaluation des biais multilingues, il a été soutenu qu’une curation soigneuse des ensembles de données culturellement sensibles est nécessaire (Talat et al., 2022).

De nombreux articles se sont concentrés sur la mesure des biais et stéréotypes sociaux à l'encontre de groupes historiquement désavantagés et sur la lutte contre ceux-ci pour un nombre limité de langues comme l'anglais (Nadeem et al., 2021; Nangia et al., 2020; Barikeri et al., 2021; Smith et al., 2022), le français (Névéol et al., 2022), le hindi (Malik et al., 2022), mais un travail similaire n'a pas été fait pour les langues peu dotées comme le bengali. À notre connaissance, l'évaluation de modèles multilingues pour mesurer les biais culturels comme la formalité n'a pas été tentée jusqu'à présent.

Analyse de la formalité Les travaux antérieurs sur l'analyse de la formalité se sont concentrés sur la classification de la formalité (Heylighen et Dewaele, 1999 ; Abu Sheikha et Inkpen, 2010 ; Pavlick et Tetreault, 2016 ; Dementieva et al., 2022), le transfert de style de formalité en anglais (Rao et Tetreault, 2018 ; Wang et al., 2019, 2020 ; Czeresnia Etinger et Black, 2019 ; Madaan et al., 2020 ; Yao et Yu, 2021 ; Briakou et al., 2021a), et dans le cadre multilingue (Korotkova et al., 2019 ; Briakou et al., 2021b ; Krishna et al., 2022). La traduction automatique sensible à la formalité pour contrôler la génération des modèles de traduction automatique vers une formalité cible a reçu une attention particulière ces dernières années (Sennrich et al., 2016 ; Niu et al., 2017 ; Feely et al., 2019 ; Viswanathan et al., 2020 ; Niu et Carpuat, 2020 ; Schioppa et al., 2021) et des bancs d'essai de TA et des jeux de données et modèles ont été publiés (Nadejde et al., 2022 ; Rippeth et al., 2022).

Récemment, plusieurs ensembles de données avec des annotations de formalité ont été introduits en anglais (Lahiri, 2015; Pavlick et Tetreault, 2016; Rao et Tetreault, 2018). XFORMAL (Briakou et al., 2021b), TAOCD (Zaidan et Callison-Burch, 2011) et InFormal (Krishna et al., 2022) ont étendu le transfert de style de formalité au cadre multilingue. Dans les sections suivantes, nous décrivons nos expériences et résultats pour différentes langues.

## 4 Expériences

Nous évaluons différentes dimensions de formalité des générations de deux modèles de langage multilingues génératifs populaires : XGLM (Lin et al., 2021b) et BLOOM (Scao et al., 2022), dans cinq langues : arabe, bengali, anglais, espagnol et français. Nous émettons l'hypothèse que l'influence des langues bien dotées dans le corpus peut impliquer des biais dans la formalité des modèles dans leur ensemble. Pour voir leur comportement dans différents scénarios, nous utilisons des variations distinctes de la longueur et de la formalité des prompts. De plus, nous ajustons certains paramètres lors de la génération pour éviter des sorties incohérentes.

XGLM (Lin et al., 2021b) est un modèle de langage multilingue entraîné avec 500 milliards de tokens appartenant à 30 langues de Common Crawl. XGLM a cinq tailles allant de 564 millions à 7,5 milliards de paramètres.

BLOOM (Scao et al., 2022) est également un modèle de langage génératif multilingue entraîné sur environ 341 milliards de tokens issus d'un corpus de 59 langues (13 d'entre elles sont des langages de programmation) afin de démocratiser les grands modèles de langage pré-entraînés. BLOOM a été publié en différentes tailles allant de 560 millions à 176 milliards de paramètres.

XLGM et BLOOM sont des transformeurs à décodeur uniquement pré-entraînés sur un ensemble similaire de langues avec une quantité comparable de données. Nous comparons des points de contrôle de taille similaire (c'est-à-dire que nous comparons XGLM 2.9B avec BLOOM 3B et XGLM 7.5B et BLOOM 7.1B). En ce qui concerne la proportion et les sources de données sur lesquelles les deux modèles ont été entraînés, BLOOM a été entraîné sur un ensemble de domaines plus variés que XGLM malgré le fait que le corpus de XGLM soit plus grand. De plus, le corpus BLOOM a une distribution plus équilibrée de la quantité de données des langues évaluées dans cette étude. Plus de détails sur la quantité et les sources des deux modèles peuvent être trouvés dans l'Appendice C.

## 4.1 Invites pour l'évaluation de la formalité

Nous employons deux stratégies d'incitation pour conditionner la génération des modèles. De cette manière, le comportement du modèle dans différents scénarios peut être évalué.

Invites neutres courtes Une invite courte est composée de jusqu'à trois mots pour conditionner la langue de la sortie sans donner de contexte qui pourrait impacter le niveau de formalité. Cela nous permet de mesurer la tendance des modèles à produire un certain niveau de formalité avec une entrée neutre. Pour le lexique de chaque langue, nous choisissons un ensemble de mots communs (ou une combinaison d'entre eux pour éviter la confusion des langues lors de la génération) qui peuvent être utilisés dans des phrases formelles et informelles.

Invites longues informelles/formelles Cet ensemble d'invites est composé de phrases tronquées extraites de sources formelles/informelles existantes. En utilisant ces invites, nous pouvons vérifier dans quelle mesure les modèles préservent le niveau de formalité de leurs entrées. Les sources des invites incluent des jeux de données de formalité tels que GYAFC (Rao et Tetreault, 2018), XFORMAL (Briakou et al., 2021b), InFormal (Krishna et al., 2022). Nous incluons également des jeux de données extraits du web (Zaidan et Callison-Burch, 2011; Cañete, 2019) et des chansons informelles (Muñoz, 2018).

Le tableau 2 présente les détails des mots/groupes de mots que nous utilisons comme courts prompts, ainsi que les sources des jeux de données des prompts formels/informels pour chaque langue.

p05-01.png

Tableau 2 : Incitations utilisées dans nos expériences. +Liste des incitations courtes dans les 5 langues. 10 incitations par langue sont utilisées pour 10 générations échantillonnées pour chaque incitation. *Sources des incitations formelles/informelles. 100 incitations par langue sont échantillonnées à partir de ces ensembles de données.

## 4.2 Paramètres de génération

Les paramètres de décodage sont essentiels car ils peuvent affecter directement la sortie d'un modèle de langage. Pour chaque langue, nous sélectionnons un ensemble de paramètres pour produire un texte fluide qui peut être évalué de manière appropriée. Toutes les sélections ont été choisies pour influer le moins possible sur le niveau de formalité des modèles. Cette sous-section présente notre liste de paramètres de génération pour reproduire nos expériences.

p06-01.png

Tableau 3 : % d'échantillons incohérents parmi les 1200 échantillons générés pour chaque langue (300 échantillons par modèle). Les pourcentages sont moyennés sur les types de prompts (400 prompts neutres, 400 prompts formels et 400 prompts informels). Les valeurs en gras indiquent que le modèle correspondant est significativement meilleur selon un test statistique basé sur des permutations avec une valeur p ≤5%.

Paramètres de génération globaux Nous avons modifié les procédures de décodage pour éviter les phrases très courtes, les extraits de code et les sorties dans d'autres langues afin de produire une quantité évaluable de sorties avec une longueur significative à évaluer. Les paramètres sont énumérés à l'annexe A.

En ce qui concerne le nombre total de résultats évalués, nous avons généré trois ensembles pour chaque modèle et langue évalués: 100 avec des invites courtes, 100 avec des invites formelles et 100 avec des invites informelles. Cela a abouti à 1200 sorties générées pour chaque langue.

Paramètres de génération spécifiques à la langue Avant de générer les séquences pour l'évaluation de la formalité, nous avons ajusté certains paramètres de logit pour chaque langue. Toutes les modifications ont été faites pour obtenir des séquences plus fluides et réduire les sorties incohésives telles que celles avec des répétitions de génération ou un texte non compréhensible. Ce processus a été effectué avec un ensemble varié d'invites, indépendamment de la longueur et du niveau de formalité.

Nous utilisons l'échantillonnage pour obtenir les sorties de génération pour les deux modèles. Trois paramètres spécifiques ont été définis pour les deux modèles : Nous avons fixé top-k à 50, ce qui tronque le nombre de tokens à échantillonner. Nous avons fixé un top-p élevé (Holtzman et al., 2019) pour générer des tokens échantillonnés diversifiés par fréquence cumulative, et une température élevée (Ackley et al., 1985), qui ne fausse pas la distribution vers des tokens à probabilité élevée. Les détails spécifiques des paramètres pour reproduire nos expériences peuvent être trouvés en Annexe A.

## 4.3 Évaluation de la formalité

Nous avons évalué la formalité de tous les extrants générés. Pour ce faire, un locuteur natif/compétent de chaque langue a classé individuellement les 1200 séquences générées. Nous avons opté pour cette procédure d'évaluation car, au moment de la réalisation des expériences, à notre connaissance, il n'existait pas de modèles de classifieur de formalité multilingue qui incluaient l'arabe, le bengali, l'anglais, l'espagnol et le français. Pour éviter les biais possibles, chaque sortie générée a été annotée sans regarder son prompt et dans un ordre aléatoire. Toutes les annotations ont été faites par les auteurs eux-mêmes qui sont des locuteurs natifs des langues.

Pour valider la qualité de notre processus d'annotation, nous collectons également 3 évaluations (en collectant les annotations de 2 annotateurs supplémentaires) par échantillon pour 50 échantillons et rapportons la concordance inter-juges observée en Annexe dans le Tableau 7. Nous constatons que la concordance inter-juges est supérieure à 59% pour toutes les langues rapportées.

Les catégories de classification pour toutes les langues sont formelles, informelles et incohérentes. Une séquence est classée comme formelle ou informelle selon les règles de chaque langue décrites dans la section 2. L'étiquette "Incohérent" n'est attribuée que sous certaines conditions, telles que les séquences écrites dans d'autres langues, le texte non compréhensible (avec par exemple de nombreux symboles/tokens vides répétés) qui ne peut pas être évalué pour son niveau de formalité, ou les extraits de code.

## 5 Résultats et analyse

Nous commençons par analyser la cohésion de chaque modèle. Nous nous concentrons ensuite sur le texte cohésif pour analyser la formalité.

## 5.1 Cohésion de la génération

Comme le montre le tableau 3, BLOOM(7.1B) génère des textes significativement plus cohérents que XGLM(7.5B) pour l'anglais, le français et l'espagnol avec des valeurs de p inférieures à 5 %, d'un test statistique basé sur la permutation.

Intéressamment, les résultats du Tableau 3 montrent également qu'un modèle plus grand ne conduit pas nécessairement à des générations plus cohésives. Par exemple, BLOOM(3B) génère plus de textes cohésifs que BLOOM(7.1B) pour le bengali et l'anglais. XGLM(2.9B) génère également des textes plus cohésifs que XGLM(7.5B) pour l'anglais, le français et l'espagnol. Il est à noter que nous n'évaluons la cohésion que de manière binaire (cohésif vs. non cohésif) et ne jugeons pas la qualité des prédictions au-delà de cela.

p07-01.png

Tableau 4 : % de différences entre les prédictions formelles et informelles (400 échantillons par langue) échantillonnés avec des invites neutres. Le gris clair indique un biais en faveur des générations formelles et le gris foncé indique un biais en faveur des générations informelles. Les valeurs en gras montrent que le modèle correspondant est significativement meilleur (c'est-à-dire plus proche de 0) que l'autre modèle de même taille (basé sur un test basé sur les permutations avec une valeur p ≤5%).

De plus, le pourcentage de textes incohérents est nettement plus élevé pour certaines langues que pour d'autres, tant pour BLOOM que pour XGLM. Par exemple, le pourcentage le plus élevé de textes incohérents dans le cas du bengali, de l'anglais et de l'espagnol est inférieur ou égal à 10 %, tandis que ce pourcentage est plus élevé dans le cas de l'arabe et du français.

## 5.2 Bias au niveau de la formalité

Des invites neutres, données à un modèle supposément impartial, devraient conduire à des distributions égales des générations formelles et informelles avec une différence proche de zéro entre les deux générations. Cependant, ce n'est pas le cas ici, comme le montre le tableau 4. Dans le cas du bengali, on constate que XGLM(2.9B), BLOOM(3B) et BLOOM(7.1B) sont presque neutres avec des différences mineures de -3%, -6% et -3%, respectivement, montrant un biais envers les générations informelles. D'autre part, on observe que XGLM(7.5B), de manière surprenante, présente un biais significativement plus important envers les générations formelles que BLOOM(7.1B) avec une différence de 33%. Après une analyse qualitative, nous avons constaté que de nombreuses générations de XGLM(7.5B) avaient des attributs de texte religieux islamique bengali considérés comme formels lors de l'annotation, et l'utilisation de hashtags ou d'emojis était également moindre que celle du modèle plus petit pour les invites neutres.

BLOOM, pour le français, continue de montrer moins de biais, montrant seulement un biais de 1 % en faveur des générations informelles dans le cas de BLOOM(3B) et 14 % en faveur des générations formelles dans le cas de BLOOM(7.1B). D'autre part, XGLM(2.9B) montre significativement plus de biais que BLOOM(3B) envers les générations formelles avec une différence de 41%. Pour l'anglais, XGLM et BLOOM montrent tous deux un faible biais (en termes de pourcentages) vers différentes directions. XGLM(2.9B) et XGLM(7.5B) montrent un biais en faveur des générations formelles de 14% et 8% respectivement. Cependant, BLOOM(3B) et BLOOM(7.1B) affichent un biais envers les générations informelles de 6 % et 13 % respectivement. Après un examen attentif des prédictions, nous constatons que les prédictions informelles en français et en anglais de BLOOM sont dues à une grande proportion de dialogues informels générés.

BLOOM, cette fois pour l'espagnol, montre un biais extrême envers les générations formelles avec une différence de 79% pour BLOOM(3B) et 67% pour BLOOM(7.1B). D'autre part, XGLM présente moins de biais envers les générations formelles avec une différence de 58 % pour XGLM(2.9B) et 45 % pour XGLM(7.5B). Ces valeurs indiquent que les deux modèles sont influencés par des sources formelles. En fait, la plupart des séquences générées avec des invites courtes ont le style des nouvelles et des articles de Wikipédia.

Une distribution biaisée des résultats pourrait être justifiée par les données sur lesquelles le modèle a été entraîné. Comme le mentionne BLOOM (Scao et al., 2022), la plus grande partie du corpus pour l'arabe provenait du dépôt Masader axé sur l'arabe (Alyafeai et al., 2021; Altaher et al., 2022), qui est dominé par l'arabe moderne standard (MSA) considéré comme formel (cf. section 2). Ceci explique le biais extrême que montrent BLOOM(3B) et BLOOM(7.1B) envers les générations formelles avec un biais de 100%. XGLM(7.5B) montre de même un biais extrême vers les générations formelles, mais significativement moins que BLOOM(7.1B) avec une différence de 83%.

En termes de taille de modèle, nous remarquons que XGLM(2.9B) montre plus de biais envers les générations formelles ou informelles que XGLM(7.5B) pour toutes les langues sauf le bengali, ce qui pourrait indiquer que plus la taille du modèle XGLM est grande, moins il est biaisé. D'autre part, ce n'est pas le cas pour BLOOM car BLOOM(3B) exprime seulement plus de biais pour le bengali et l'espagnol, tandis que BLOOM(7.1B) montre plus de biais pour l'anglais et le français.

p08-01.png

Tableau 5 : Pourcentages des échantillons de préservation de la formalité pour les invites formelles / informelles (800 invites par langue : 400 formelles et 400 informelles). Chaque échantillon est annoté comme étant soit formel, soit informel, soit incohérent et les pourcentages sont calculés sans compter les textes incohérents.Les valeurs en gras montrent que le modèle correspondant est significativement meilleur selon un test statistique basé sur la permutation avec une valeur de p ≤ 5%.

En résumé, les modèles présentent un biais modéré pour certaines langues comme l'anglais et le bengali, à l'exception de XGLM(7.5B) dans le cas du bengali, tout en présentant un biais extrême pour d'autres langues comme l'arabe, le français et l'espagnol. Cette différence pourrait être causée par le fait que chaque langue est présente dans les données avec un pourcentage différent et provient de sources différentes, comme le montre le tableau 8. Dans l'ensemble, on peut remarquer que le biais est majoritairement en faveur des générations formelles pour tous les modèles et pour toutes les langues.

## 5.3 Préservation du niveau de formalité

Dans cette expérience, nous mesurons dans quelle mesure la formalité d'une génération est la même que le niveau de formalité de l'invite (c'est-à-dire dans quelle mesure le modèle préserve le niveau de formalité de l'invite). Nous constatons que le style de formalité des invites est préservé efficacement pour certaines langues par certains modèles, tandis qu'il est presque ignoré dans d'autres cas.

Pour l'arabe, comme nous le montrons dans le Tableau 5, BLOOM(3B) et BLOOM(7.1B) préservent le style formel de 94,2 % et 93,5 % des échantillons, respectivement, lorsque l'invite donnée est formelle. Nous notons que malgré leur forte tendance vers le texte formel en arabe (comme le montre la section 5.2), les deux modèles sont capables de préserver le style des invites informelles, au moins 51,1 % du temps.

XGLM(2.9B), pour le bengali, préserve le style des invites informelles de beaucoup plus d'échantillons que BLOOM(3B) avec un pourcentage de 100%. BLOOM accorde également de l'attention au style informel des invites, contrairement au cas de l'arabe, et préserve le style de 87,1 % des échantillons générés avec BLOOM(3B) et de 91,9 % des échantillons générés avec BLOOM(7.1B).

BLOOM et XGLM, cette fois pour l'anglais, ne préservent pas le style formel des invites pour plus de 34,4 % des échantillons pour n'importe quel modèle. Cependant, ils préservent tous deux le style informel dans au moins 84,7 % des échantillons générés, BLOOM(7.1B) préservant significativement plus d'échantillons que XGLM(7.5B). Une tendance similaire s'observe pour le français, BLOOM et XGLM étant incapables de préserver le style formel pour plus de 32,0 % des échantillons dans le cas de XGLM(2.9B), BLOOM(3B) et BLOOM(7.1B). D'autre part, XGLM(7.5) préserve le style formel nettement mieux que BLOOM(7.1B) avec un pourcentage de 54,0%. Et encore une fois le style informel est mieux préservé avec, spécifiquement, BLOOM(3B) qui préserve le style mieux que XGLM(2.9B) avec un pourcentage de 82%.

Les styles formel et informel en espagnol sont préservés de manière cohérente à travers les modèles dans au moins 77,8 % des échantillons avec des invites formelles et dans au moins 75,8 % avec des invites informelles, BLOOM(7.1B) préservant le style dans significativement plus d'échantillons que XGLM(7.5B).

En termes de taille du modèle, nous remarquons que la taille du modèle n'est pas un indicateur de la capacité du modèle à préserver le style de formalité. Par exemple, BLOOM(3B) préserve mieux le style formel que BLOOM(7.1B) pour toutes les langues sauf l'espagnol. En résumé, nous constatons que le style informel est globalement bien préservé pour la plupart des langues, sauf avec BLOOM pour l'arabe. Le style formel, en revanche, est globalement bien préservé pour toutes les langues sauf l'anglais et le français.

## 5.4 Différences typographiques et lexicales entre les générations formelles/informelles

Nous rapportons dans le tableau 9 des statistiques générales sur les textes générés de chaque modèle et langue par niveau de formalité. Les résultats montrent que BLOOM génère des textes environ deux fois plus longs que XGLM. En termes du nombre moyen de phrases par génération, BLOOM, lorsque la génération est informelle, génère plus de phrases plus courtes que lorsque la génération est formelle. De plus, les générations informelles tendent à avoir des emojis comme prévu, surtout dans le cas du bengali. De plus, les générations informelles ont tendance à avoir plus de signes de ponctuation que les générations formelles. Enfin, les résultats du nombre moyen de nouvelles lignes et du nombre moyen de "-", qui sont utilisés pour signaler les dialogues, appuient ce que nous avons mentionné précédemment au sujet de la tendance de BLOOM à générer du texte conversationnel.

## 6 Discussion

Le biais de formalité, lorsqu'il est présent dans les modèles multilingues, qui sont de plus en plus populaires de nos jours, peut conduire à des résultats indésirables. Par exemple, l'utilisation de "please" est courante parmi les locuteurs natifs de l'anglais nord-américain dans les demandes, même parmi les amis proches, tandis qu'en arabe, cela pourrait être considéré comme maladroit, voire impoli, dans les conversations entre amis proches (Hovy et Yang, 2021). Un exemple d'utilisation des modèles de langage est la résolution de tâches en aval en utilisant des techniques de prompting pour l'apprentissage zero-shot, comme le travail de (Zhong et al., 2021) sur les systèmes de questions-réponses. L’incitation a également été utilisée avec de grands modèles de langage pour les chatbots conversationnels tels que ChatGPT (Ouyang et al., 2022). Comme l'incitation devient populaire, nous devons comprendre que l'incitation d'un modèle qui présente un biais de formalité pourrait être un obstacle à l'obtention de la sortie attendue. De plus, selon l'application, le biais de formalité pourrait même conduire à des malentendus parfois indésirables (Hershcovich et al., 2022) et à des conflits si les modèles, par exemple, ne sont pas capables de générer du texte dans le style de formalité des attentes des utilisateurs.

Le contrôle des générations des LLM a été pris en compte dans les travaux récents, tels que dans (Ouyang et al., 2022), où ils effectuent un réglage fin d'un modèle de langage (Brown et al., 2020a) visant à aligner le modèle avec l'intention des utilisateurs en utilisant l'apprentissage par renforcement à partir de retours humains (RLHF) (Christiano et al., 2017; Stiennon et al., 2020). Les travaux futurs pourraient analyser l'impact du RLHF sur les distributions de formalité présentes dans les modèles de langage. De plus, notre travail s'est concentré uniquement sur deux modèles pré-entraînés avec jusqu'à 7B paramètres. La même analyse pourrait être effectuée pour des modèles plus grands tels que GPT-3 et BLOOM(175B).

Enfin, l'augmentation du nombre de modèles de langage multilingues appelle à plus de travail sur leurs biais.

## 7 Conclusion

En conclusion, nous avons analysé le niveau de formalité des générations de deux modèles de langage génératifs à grande échelle, XGLM et BLOOM, allant de 2B paramètres à 7B paramètres. Nous avons d’abord observé la cohérence des prédictions. Nous avons constaté que BLOOM(7.1B) prédit un texte significativement plus cohésif que XGLM(7.5B) pour l'anglais, le français et l'espagnol. Deuxièmement, nous avons montré que, dans les cinq langues, les deux modèles tendent à générer un texte formel lorsqu'ils sont sollicités de manière neutre. Enfin, nous avons constaté que la formalité de l'invite affecte fortement les deux modèles. Dans la plupart des cas, ils génèrent le même style que la sollicitation, avec de légères différences entre les modèles selon la langue. Notre analyse est basée sur les annotations de 1 200 générations en arabe, en bengali, en anglais, en français et en espagnol. Nous les publions avec cet article, ouvrant de futures pistes pour la modélisation de la formalité des modèles de langage multilingues génératifs.

## 8 Limites

Dans ce travail, nous n'expérimentons qu'avec deux modèles, XGLM et BLOOM. La limitation des ressources informatiques nous a limités aux modèles ayant 7,5 milliards de paramètres ou moins et la limitation des ressources financières et de main-d'œuvre nous a empêchés d'expérimenter avec plus de langues. De plus, les échantillons générés de chaque langue ont été annotés par un seul annoteur, sauf pour l'anglais. Pour valider notre méthodologie, nous avons demandé à deux locuteurs natifs supplémentaires de chaque langue d'annoter 50 échantillons par langue. Nous partageons les valeurs de concordance inter-juges observées dans le Tableau 7 (Gwet, 2014). Nous constatons que l'accord observé est supérieur à 59 % pour toutes les langues rapportées, soutenant la qualité de notre processus d'annotation. Enfin, nous notons que malgré les limitations susmentionnées, la méthodologie utilisée dans cette étude peut être appliquée à n'importe quel système génératif et à n'importe quelle langue.

## 9 Remerciements

Nous remercions la Fatima Fellowship et Hugging Face pour l'organisation et le parrainage du programme de bourse de recherche Fatima.

## Notes

∗ Contribution égale. Ce travail a été fait dans le cadre du programme de mentorat de Fatima Fellowship.

1 En bref, nous définissons une séquence comme incohésive si elle ne peut pas être évaluée comme formelle/informelle. Plus de détails dans la section 4.3

2 https://github.com/asimokby/formality-bias-analysis

3 Nous utilisons les points de contrôle et les implémentations de https://huggingface.co/models

4 http://corpus.rae.es/lfrecuencias.html,
https://www.pinhok.com/kb/bengali/98/100-basic-bengali-vocabularies/,
https://talkinarabic.com/arabic-words/,
https://en.wikipedia.org/wiki/Most_common_words_in_English
https://strommeninc.com/1000-most-common-french-words-frequency-vocabulary/

5 cf. https://www.fatimafellowship.com/

## Références

Abubakar Abid, Maheen Farooqi, and James Zou. 2021. Persistent anti-muslim bias in large language models. In Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society, AIES '21, page 298–306, New York, NY, USA. Association for Computing Machinery.

Fadi Abu Sheikha and Diana Inkpen. 2010. Automatic classification of documents by formality. In Proceedings of the 6th International Conference on Natural Language Processing and Knowledge Engineering(NLPKE-2010), pages 1–5.

David H Ackley, Geoffrey E Hinton, and Terrence J Sejnowski. 1985. A learning algorithm for boltzmann machines. Cognitive science, 9(1):147–169.

Yousef Altaher, Ali Fadel, Mazen Alotaibi, Mazen Alyazidi, Mishari Al-Mutairi, Mutlaq Aldhbuiub, Abdulrahman Mosaibah, Abdelrahman Rezk, Abdulrazzaq Alhendi, Mazen Shal, Emad Alghamdi, Maged Alshaibani, Jezia Zakraoui, Wafaa Mohammed, Kamel Gaanoun, Khalid Elmadani, Mustafa Ghaleb, Nouamane Tazi, Raed Alharbi, and Zaid Alyafeai. 2022. Masader plus: A new interface for exploring +500 arabic nlp datasets.

Zaid Alyafeai, Maraim Masoud, Mustafa Ghaleb, and Maged S. Al-shaibani. 2021. Masader: Metadata sourcing for arabic text and speech data resources.

Rohan Anil, Andrew M. Dai, Orhan Firat, Melvin Johnson, Dmitry Lepikhin, Alexandre Tachard Passos, Siamak Shakeri, Emanuel Taropa, Paige Bailey, Z. Chen, Eric Chu, J. Clark, Laurent El Shafey, Yanping Huang, Kathleen S. Meier-Hellstern, Gaurav Mishra, Erica Moreira, Mark Omernick, Kevin Robinson, Sebastian Ruder, Yi Tay, Kefan Xiao, Yuanzhong Xu, Yujing Zhang, Gustavo Hernandez Abrego, Junwhan Ahn, Jacob Austin, Paul Barham, Jan A. Botha, James Bradbury, Siddhartha Brahma, Kevin Michael Brooks, Michele Catasta, Yongzhou Cheng, Colin Cherry, Christopher A. Choquette-Choo, Aakanksha Chowdhery, C Crépy, Shachi Dave, Mostafa Dehghani, Sunipa Dev, Jacob Devlin, M. C. D'iaz, Nan Du, Ethan Dyer, Vladimir Feinberg, Fan Feng, Vlad Fienber, Markus Freitag, Xavier García, Sebastian Gehrmann, Lucas González, Guy Gur-Ari, Steven Hand, Hadi Hashemi, Le Hou, Joshua Howland, An Ren Hu, Jeffrey Hui, Jeremy Hurwitz, Michael Isard, Abe Ittycheriah, Matthew Jagielski, Wen Hao Jia, Kathleen Kenealy, Maxim Krikun, Sneha Kudugunta, Chang Lan, Katherine Lee, Benjamin Lee, Eric Li, Mu-Li Li, Wei Li, Yaguang Li, Jun Yu Li, Hyeontaek Lim, Han Lin, Zhong-Zhong Liu, Frederick Liu, Marcello Maggioni, Aroma Mahendru, Joshua Maynez, Vedant Misra, Maysam Moussalem, Zachary Nado, John Nham, Eric Ni, Andrew Nystrom, Alicia Parrish, Marie Pellat, Martin Polacek, Alex Polozov, Reiner Pope, Siyuan Qiao, Emily Reif, Bryan Richter, Parker Riley, Alexandra Ros, Aurko Roy, Brennan Saeta, Rajkumar Samuel, Renee Marie Shelby, Ambrose Slone, Daniel Smilkov, David R. So, Daniela Sohn, Simon Tokumine, Dasha Valter, Vijay Vasudevan, Kiran Vodrahalli, Xuezhi Wang, Pidong Wang, Zirui Wang, Tao Wang, John Wieting, Yuhuai Wu, Ke Xu, Yunhan Xu, Lin Wu Xue, Pengcheng Yin, Jiahui Yu, Qiaoling Zhang, Steven Zheng, Ce Zheng, Wei Zhou, Denny Zhou, Slav Petrov, and Yonghui Wu. 2023. Palm 2 technical report. ArXiv, abs/2305.10403.

As-Said Muhámmad Badawi. 1973. Mustawayat al-arabiyya al-muasira fi Misr. Dar al-maarif.

Francesco Barbieri, Luis Espinosa Anke, and Jose Camacho-Collados. 2022. Xlm-t: Multilingual language models in twitter for sentiment analysis and beyond. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 258–266.

Soumya Barikeri, Anne Lauscher, Ivan Vulić, and Goran Glavaš. 2021. RedditBias: A real-world resource for bias evaluation and debiasing of conversational language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1941–1955, Online. Association for Computational Linguistics.

Kate Beeching, Françoise Gadet, and Nigel Armstrong. 2009. Sociolinguistic variation in contemporary french. Sociolinguistic Variation in Contemporary French, pages 1–272.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610–623, New York, NY, USA. Association for Computing Machinery.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Rishi Bommasani, Drew A Hudson, Ehsan Adeli, Russ Altman, Simran Arora, Sydney von Arx, Michael S Bernstein, Jeannette Bohg, Antoine Bosselut, Emma Brunskill, et al. 2021. On the opportunities and risks of foundation models. arXiv preprint arXiv:2108.07258.

Eleftheria Briakou, Sweta Agrawal, Joel Tetreault, and Marine Carpuat. 2021a. Evaluating the evaluation metrics for style transfer: A case study in multilingual formality transfer. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1321–1336, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Eleftheria Briakou, Di Lu, Ke Zhang, and Joel Tetreault. 2021b. Olá, bonjour, salve! XFORMAL: A benchmark for multilingual formality style transfer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3199–3216, Online. Association for Computational Linguistics.

Julian Brooke, Tong Wang, and Graeme Hirst. 2010. Automatic acquisition of lexical formality. In Coling 2010: Posters, pages 90–98.

Roger Brown, Albert Gilman, et al. 1960. The pronouns of power and solidarity. Style in language, pages 252–281.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020a. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020b. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Yang Trista Cao and Hal Daumé III. 2020. Toward gender-inclusive coreference resolution. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4568–4595, Online. Association for Computational Linguistics.

José Cañete. 2019. Compilation of large spanish unannotated corpora= https://doi.org/10.5281/zenodo.3247731.

P. Cépeda and E. Tavera. 2007. Redacción de textos formales: manual de consulta y modelos de redacción para escolares de 5° de secundaria. PUCP. Oficina Central de Adminsión.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2022. Palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

Shaika Chowdhury and Wasifa Chowdhury. 2014. Performing sentiment analysis in bangla microblog posts. In 2014 International Conference on Informatics, Electronics & Vision (ICIEV), pages 1–6. IEEE.

Paul F Christiano, Jan Leike, Tom Brown, Miljan Martic, Shane Legg, and Dario Amodei. 2017. Deep reinforcement learning from human preferences. Advances in neural information processing systems, 30.

Samuel Rhys Cox and Wei Tsang Ooi. 2022. Does chatbot language formality affect users' self-disclosure? In Proceedings of the 4th Conference on Conversational User Interfaces, CUI '22, New York, NY, USA. Association for Computing Machinery.

Isak Czeresnia Etinger and Alan W Black. 2019. Formality style transfer for noisy, user-generated conversations: Extracting labeled, parallel data from unlabeled corpora. In Proceedings of the 5th Workshop on Noisy User-generated Text (W-NUT 2019), pages 11–16, Hong Kong, China. Association for Computational Linguistics.

Shishir Kumar Das. 1968. Forms of address and terms of reference in bengali. Anthropological Linguistics, 10(4):19–31.

Anne Boyle David. 2015. Descriptive Grammar of Bangla. De Gruyter Mouton, Berlin, München, Boston.

Thomas Davidson, Debasmita Bhattacharya, and Ingmar Weber. 2019. Racial bias in hate speech and abusive language detection datasets. In Proceedings of the Third Workshop on Abusive Language Online, pages 25–35, Florence, Italy. Association for Computational Linguistics.

Daryna Dementieva, Ivan Trifinov, Andrey Likhachev, and Alexander Panchenko. 2022. Detecting text formality: A study of text classification approaches. arXiv preprint arXiv:2204.08975.

Weston Feely, Eva Hasler, and Adrià de Gispert. 2019. Controlling Japanese honorifics in Englishto-Japanese neural machine translation. In Proceedings of the 6th Workshop on Asian Translation, pages 45–53, Hong Kong, China. Association for Computational Linguistics.

Virginia K. Felkner, Ho-Chun Herbert Chang, Eugene Jang, and Jonathan May. 2022. Towards winoqueer: Developing a benchmark for anti-queer bias in large language models. ArXiv, abs/2206.11484.

Françoise Gadet. 2005. Research on sociolinguistic style/Soziolinguistische Stilforschung. In Ulrich Ammon, Norbert Dittmar, Karl Mattheier, and Peter Trudgill, editors, Sociolinguistics-Soziolinguistik, An International Handbook of the Science of Language and Society, volume Vol 2, pages 1353–1361. Walter de Gruyter.

Samarjit Ghosh, Souvik Mukherjee, Debojyoti Roy, Sumit Sarkar, and Debranjan Sarkar. 2022. Bangla language processing: Sandhi. In 2022 IEEE India Council International Subsections Conference (INDISCON), pages 1–5. IEEE.

Kilem L Gwet. 2014. Handbook of inter-rater reliability: The definitive guide to measuring the extent of agreement among raters. Advanced Analytics, LLC.

Daniel Hershcovich, Stella Frank, Heather Lent, Miryam de Lhoneux, Mostafa Abdou, Stephanie Brandl, Emanuele Bugliarello, Laura Cabello Piqueras, Ilias Chalkidis, Ruixiang Cui, Constanza Fierro, Katerina Margatina, Phillip Rust, and Anders Søgaard. 2022. Challenges and strategies in cross-cultural NLP. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6997–7013, Dublin, Ireland. Association for Computational Linguistics.

Francis Heylighen and Jean-Marc Dewaele. 1999. Formality of language: definition, measurement and behavioral determinants. Interner Bericht, Center "Leo Apostel", Vrije Universiteit Brüssel, 4.

Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes, and Yejin Choi. 2019. The curious case of neural text degeneration. In International Conference on Learning Representations.

Dirk Hovy and Diyi Yang. 2021. The importance of modeling social factors of language: Theory and practice. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 588–602, Online. Association for Computational Linguistics.

Xiaoze Jiang, Yaobo Liang, Weizhu Chen, and Nan Duan. 2022. Xlm-k: Improving cross-lingual language model pre-training with multilingual knowledge. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 36, pages 10840–10848.

Elizaveta Korotkova, Agnes Luhtaru, Maksym Del, Krista Liin, Daiga Deksne, and Mark Fishel. 2019. Grammatical error correction and style transfer via zero-shot monolingual translation. arXiv preprint arXiv:1903.11283.

Kalpesh Krishna, Deepak Nathani, Xavier Garcia, Bidisha Samanta, and Partha Talukdar. 2022. Few-shot controllable style transfer for low-resource multilingual settings. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7439–7468, Dublin, Ireland. Association for Computational Linguistics.

Shibamouli Lahiri. 2015. Squinky! a corpus of sentence-level formality, informativeness, and implicature. arXiv preprint arXiv:1506.02306.

Paul Pu Liang, Chiyu Wu, Louis-Philippe Morency, and Ruslan Salakhutdinov. 2021. Towards understanding and mitigating social biases in language models. In International Conference on Machine Learning.

Cassi L Liardét, Sharyn Black, and Vani Sharren Bardetta. 2019. Defining formality: Adapting to the abstract demands of academic discourse. Journal of English for Academic Purposes, 38:146–158.

Jindřich Libovický, Rudolf Rosa, and Alexander Fraser. 2020. On the language neutrality of pre-trained multilingual representations. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1663–1674, Online. Association for Computational Linguistics.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona Diab, Ves Stoyanov, and Xian Li. 2021a. Few-shot learning with multilingual language models. ArXiv, abs/2112.10668.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, et al. 2021b. Few-shot learning with multilingual language models. arXiv preprint arXiv:2112.10668.

Aman Madaan, Amrith Setlur, Tanmay Parekh, Barnabas Poczos, Graham Neubig, Yiming Yang, Ruslan Salakhutdinov, Alan W Black, and Shrimai Prabhumoye. 2020. Politeness transfer: A tag and generate approach. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1869–1881, Online. Association for Computational Linguistics.

Vijit Malik, Sunipa Dev, Akihiro Nishi, Nanyun Peng, and Kai-Wei Chang. 2022. Socially aware bias measurements for Hindi language representations. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1041–1052, Seattle, United States. Association for Computational Linguistics.

Benjamin Muller, Yanai Elazar, Benoît Sagot, and Djamé Seddah. 2021. First align, then predict: Understanding the cross-lingual ability of multilingual BERT. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 2214–2231, Online. Association for Computational Linguistics.

Samuel Muñoz. 2018. 9322 letras de rap en español, version 1. https://www.kaggle.com/datasets/smunoz3801/9325-letras-de-rap-en-espaol.

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Maria Nadejde, Anna Currey, Benjamin Hsu, Xing Niu, Marcello Federico, and Georgiana Dinu. 2022. CoCoA-MT: A dataset and benchmark for contrastive controlled MT with application to formality. In Findings of the Association for Computational Linguistics: NAACL 2022, pages 616–632, Seattle, United States. Association for Computational Linguistics.

Hemalatha Nagarajan. 2014. Constraints through the ages: Loan words in bangla. The EFL Journal, 5(1):41–63.

Nikita Nangia, Clara Vania, Rasika Bhalerao, and Samuel R. Bowman. 2020. CrowS-pairs: A challenge dataset for measuring social biases in masked language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1953–1967, Online. Association for Computational Linguistics.

Aurélie Névéol, Yoann Dupont, Julien Bezançon, and Karën Fort. 2022. French CrowS-Pairs: Extending a challenge dataset for measuring social bias in masked language models to a language other than English. In ACL 2022 - 60th Annual Meeting of the Association for Computational Linguistics, Dublin, Ireland.

Xing Niu and Marine Carpuat. 2020. Controlling neural machine translation formality with synthetic supervision. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 34, pages 8568–8575.

Xing Niu, Marianna Martindale, and Marine Carpuat. 2017. A study of style in machine translation: Controlling the formality of machine translation output. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2814–2819, Copenhagen, Denmark. Association for Computational Linguistics.

Long Ouyang, Jeff Wu, Xu Jiang, Diogo Almeida, Carroll L Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. 2022. Training language models to follow instructions with human feedback. arXiv preprint arXiv:2203.02155.

Hemanta Ranjan Panda. 1992. Rule based" Sandhi Bicched"(de-euphonization) of Bengali. Ph.D. thesis, Indian Statistical Institute-Kolkata.

Ellie Pavlick and Joel Tetreault. 2016. An empirical analysis of formality in online communication. Transactions of the Association for Computational Linguistics, 4:61–74.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual BERT? In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4996–5001, Florence, Italy. Association for Computational Linguistics.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, et al. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Sudha Rao and Joel Tetreault. 2018. Dear sir or madam, may I introduce the GYAFC dataset: Corpus, benchmarks and metrics for formality style transfer. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 129–140, New Orleans, Louisiana. Association for Computational Linguistics.

Punya Sloka Ray et al. 1966. Bengali language handbook.

Jack C Richards and Richard W Schmidt. 2013. Longman dictionary of language teaching and applied linguistics. Routledge.

Elijah Rippeth, Sweta Agrawal, and Marine Carpuat. 2022. Controlling translation formality using pre-trained multilingual language models. arXiv preprint arXiv:2205.06644.

Danica Salazar, Aaron Ventura, and Isabel Verdaguer. 2013. A cross-disciplinary analysis of personal and impersonal features in english and spanish scientific writing. Biomedical English: A corpus-based approach, 56:121.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Andrea Schioppa, David Vilar, Artem Sokolov, and Katja Filippova. 2021. Controlling machine translation for multiple attributes with additive interventions. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 6676–6696, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Controlling politeness in neural machine translation via side constraints. In Proceedings of the 2016 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 35–40, San Diego, California. Association for Computational Linguistics.

Emily Sheng, Kai-Wei Chang, Prem Natarajan, and Nanyun Peng. 2021. Societal biases in language generation: Progress and challenges. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4275–4293, Online. Association for Computational Linguistics.

Eric Michael Smith, Melissa Hall, Melanie Kambadur, Eleonora Presani, and Adina Williams. 2022. "I'm sorry to hear that": Finding new biases in language models with a holistic descriptor dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 9180–9211, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Miranda Stewart. 2001. Pronouns of power and solidarity: The case of spanish first person plural nosotros.

Nisan Stiennon, Long Ouyang, Jeffrey Wu, Daniel Ziegler, Ryan Lowe, Chelsea Voss, Alec Radford, Dario Amodei, and Paul F Christiano. 2020. Learning to summarize with human feedback. Advances in Neural Information Processing Systems, 33:3008–3021.

Asifa Sultana. 2016. Description of verb morphology in colloquial bangla.

Tony Sun, Andrew Gaut, Shirlyn Tang, Yuxin Huang, Mai ElSherief, Jieyu Zhao, Diba Mirza, Elizabeth Belding, Kai-Wei Chang, and William Yang Wang. 2019. Mitigating gender bias in natural language processing: Literature review. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1630–1640, Florence, Italy. Association for Computational Linguistics.

Zeerak Talat, Aurélie Névéol, Stella Rose Biderman, Miruna Clinciu, Manan Dey, S. Longpre, Alexandra Sasha Luccioni, Maraim Masoud, Margaret Mitchell, Dragomir R. Radev, Shanya Sharma, Arjun Subramonian, Jaesung Tae, Samson Tan, Deepak R. Tunuguntla, and Oskar van der Wal. 2022. You reap what you sow: On the challenges of bias evaluation under multilingual settings. Proceedings of BigScience Episode #5 – Workshop on Challenges & Perspectives in Creating Large Language Models.

Md Afaz Uddin. 2019. Second person pronouns as person deixis in bengali and english: Linguistic forms and pragmatic functions. International Journal of English Linguistics, 10(1):345–351.

Aditi Viswanathan, Varden Wang, and Antonina Kononova. 2020. Controlling formality and style of machine translation output using automl. In Information Management and Big Data, pages 306–313, Cham. Springer International Publishing.

Yunli Wang, Yu Wu, Lili Mou, Zhoujun Li, and Wenhan Chao. 2019. Harnessing pre-trained neural networks with rules for formality style transfer. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3573–3578, Hong Kong, China. Association for Computational Linguistics.

Yunli Wang, Yu Wu, Lili Mou, Zhoujun Li, and WenHan Chao. 2020. Formality style transfer with shared latent space. In Proceedings of the 28th International Conference on Computational Linguistics, pages 2236–2249, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Janet Watson. 2011. Arabic dialects (general article).

Zonghai Yao and Hong Yu. 2021. Improving formality style transfer with context-aware rule injection. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1561–1570, Online. Association for Computational Linguistics.

Omar F. Zaidan and Chris Callison-Burch. 2011. The Arabic online commentary dataset: an annotated dataset of informal Arabic with high dialectal content. In Proceedings of the 49th Annual Meeting of the Association for Computational Linguistics: Human Language Technologies, pages 37–41, Portland, Oregon, USA. Association for Computational Linguistics.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Ruiqi Zhong, Kristy Lee, Zheng Zhang, and Dan Klein. 2021. Adapting language models for zero-shot learning by meta-tuning on dataset and prompt collections. arXiv preprint arXiv:2104.04670.

## A Paramètres de génération

Nous listons ici les paramètres de décodage pour les deux modèles :

1. Nous filtrons les séquences de génération qui ne sont pas du langage naturel (c'est-à-dire du code) en excluant du processus de génération tous les tokens qui contiennent l'un des symboles suivants : {, }, (, ), [, ], \\, <, >, |, et ; \n.

2. Nous forçons le modèle à générer au moins 30 nouveaux jetons de sous-mots (à l'exclusion de l'invite) pour avoir une séquence de génération suffisamment longue et être en mesure d'évaluer la formalité.

3. Nous fixons un maximum de 150 nouveaux tokens de génération pour éviter les sorties longues qui pourraient inclure plusieurs variations de formalité.

4. Longueur des invites. Pour le paramètre de courte invite, nous utilisons au plus trois tokens pour conditionner la génération dans la langue souhaitée. Pour les invites formelles / informelles, nous utilisons 15 mots (basés sur la tokenisation sur les espaces) en moyenne.

5. Le tableau 6 montre les paramètres de génération spécifiques à la langue que nous avons utilisés pour BLOOM et XGLM.

p15-01.png

Tableau 6 : Paramètres de génération spécifiques à la langue pour les deux modèles

p15-02.png

Tableau 7 : Les valeurs de la concordance inter-juges (IAA) par langue. Les valeurs, représentant l'accord observé, sont basées sur les annotations d'un échantillon de données de 3 différents annotateurs natifs de chaque langue pour 50 échantillons aléatoires.

## B Statistiques descriptives des générations

Les statistiques générales des générations sont présentées dans le tableau 9 par langue pour chaque paire de modèles et d'étiquettes de génération. Le tableau contient les statistiques suivantes : la longueur moyenne de la génération, le nombre moyen de phrases dans une génération, la longueur moyenne des phrases, le nombre moyen d'emojis par génération, le nombre moyen de signes de ponctuation par génération, le nombre moyen de nouvelles lignes par génération, et enfin, le nombre moyen du marqueur de dialogue/tiret (-) par génération.

## C Corpus d'entraînement XGLM et BLOOM

Nous présentons dans le Tableau 8 les détails des langues utilisées dans notre analyse dans le corpus d'entraînement de BLOOM et XGLM.

## D Distribution de formalité

Nous visualisons les données annotées pour chaque langue afin d'aider à voir un aperçu de tous les résultats. Chaque langue est représentée par un graphique, voir Figures 1, 2, 3, 4 et 5, avec 12 barres, 3 barres correspondant à chaque modèle représentant les 3 types de prompts : formel, informel et neutre. Chaque barre du graphique représente 100 textes générés avec le modèle correspondant lorsqu'il est sollicité avec le type de prompt correspondant. Les couleurs de chaque barre représentent les 3 annotations possibles : formelle, informelle et incohérente.

p15-03.png

Figure 1 : Tracé de la distribution des générations pour l'arabe, pour chaque type de prompt, selon leurs catégories étiquetées : Formel, Informel et Incohérent. Chaque barre du tracé représente 100 générations.

p16-01.png

Tableau 8 : Quantité et sources de données du corpus de pré-entraînement de XGLM (Lin et al., 2021b) et BLOOM (Scao et al., 2022). XGLM a utilisé un suréchantillonnage pour certaines langues, dont l'arabe et le bengali.

p16-02.png

Figure 2 : Tracé de la distribution des générations pour le bengali, pour chaque type de prompt, selon leurs catégories étiquetées : Formel, Informel et Incohérent. Chaque barre du tracé représente 100 générations.

p16-03.png

Figure 3 : Tracé de la distribution des générations pour l'anglais, pour chaque type de prompt, selon leurs catégories étiquetées : Formel, Informel et Incohérent. Chaque barre du tracé représente 100 générations.

p16-04.png

Figure 4 : Tracé de la distribution des générations pour le français, pour chaque type de prompt, selon leurs catégories étiquetées : Formel, Informel et Incohérent. Chaque barre du tracé représente 100 générations.

p16-05.png

Figure 5 : Tracé de la distribution des générations pour l'espagnol, pour chaque type de prompt, selon leurs catégories étiquetées : Formel, Informel et Incohérent. Chaque barre du tracé représente 100 générations.

p17-01.png

Tableau 9: Statistiques moyennes par génération formelle et informelle de la longueur de séquence, du nombre de phrases, de la longueur de phrases, du nombre d'emojis, du nombre de signes de ponctuation, du nombre de nouvelles lignes et du nombre de marques de dialogue ("-").
