> Machine translation (fr) of "Language Choice in Nigerian Social Media Hate Speech" by Nneoma C Udeze, Rob Voigt, https://aclanthology.org/2026.africanlp-main.9/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Choix de langue dans les discours de haine sur les réseaux sociaux nigérians

Nneoma C Udeze, Rob Voigt

**Affiliations**  
Nneoma C. Udeze  
Rob Voigt  
Northwestern University  
University of California, Davis  
  


## Résumé

Le choix linguistique dans les sociétés multilingues est rarement arbitraire. Au Nigeria, l'anglais, le pidgin nigérian (NP) et les langues indigènes sont déployés stratégiquement dans les discours en ligne, mais on sait peu de choses sur leur fonctionnement dans des contextes hostiles. Ici, nous effectuons la première analyse systématique de NP dans le discours de haine en ligne sur deux plates-formes, Twitter et Instagram. En utilisant un schéma d'annotation enrichi linguistiquement, nous étiquetons chaque publication pour la classe, le groupe cible, la variété linguistique et le type de haine. Nos résultats montrent que le NP est utilisé de manière disproportionnée dans le discours offensif et haineux, en particulier contre les Hausa, les femmes et les groupes LGBTQ+, et que les insultes sont la stratégie haineuse dominante. L’évaluation inter-domaines révèle en outre que les classificateurs entraînés sur Twitter sur-prédisent systématiquement la haine sur Instagram, soulignant les défis du transfert de domaine. Ces résultats soulignent le rôle du NP en tant que ressource linguistique pour l'hostilité et sa saillie sociolinguistique dans l'amplification des stéréotypes et de l'affect. Pour le TALN, ce travail démontre la nécessité de ressources spécifiques au NP, de sensibilité aux stratégies figurées et d'adaptation de domaine entre les plateformes. En reliant la sociolinguistique et la modélisation computationnelle, cette étude apporte de nouvelles preuves sur la manière dont le choix de la langue façonne les discours de haine en ligne dans un contexte africain multilingue.

## 1 Introduction

Le choix de la langue dans des contextes multilingues comme le Nigeria est rarement arbitraire. Il reflète les alignements sociaux, les positions idéologiques et l'intention rhétorique stratégique. Parmi les langues parlées au Nigeria, le pidgin nigérian (NP), un pidgin/créole basé sur l'anglais, est la langue la plus largement parlée malgré l'absence d'un statut politique gouvernemental officiel (Faraclas, 2021; Soneye, 2019). Bien que la NP ait longtemps été étudiée pour son rôle dans l’informalité, la solidarité et l’expression de l’identité, en particulier dans la culture numérique et de la jeunesse (Osoba, 2014; Agantiem et Alagbe, 2023; Usoro et Nsit, 2024; Nweke et al., 2024; Adegbija, 2004; Oluyinka Adebayo, 2023), son rôle dans les discours axés sur les conflits reste sous-exploré. Il est profondément ancré dans la vie quotidienne et joue un rôle de force unificatrice dans la société multiculturelle du Nigeria, fonctionnant à la fois comme une langue de rue et de maison, appréciée pour son humour et sa narration. Le discours de haine ajoute une couche de complexité à son analyse sociolinguistique. Les recherches existantes se concentrent souvent sur le contenu haineux ou le contexte politique, mais accordent peu d'attention aux variétés linguistiques spécifiques à travers lesquelles la haine est exprimée. Dans le paysage numérique hautement multilingue du Nigeria, les utilisateurs semblent alterner entre l'anglais, le NP et les langues autochtones de manières qui peuvent être interprétées comme encadrant l'hostilité, intensifiant l'émotion ou encodant des messages intragroupes. Des ensembles de données antérieurs (Muhammad et al., 2025) indiquent que l’expression de la haine multilingue est courante et que la modération des discours haineux à grande échelle et ciblés reste limitée en raison de la rareté des données de haute qualité dans les langues locales et de l’exclusion des communautés locales de la collecte de données, de l’annotation et des efforts de modération.

Cette étude examine donc le contexte très chargé du discours de haine en ligne pour se demander si le choix de la langue est important, en particulier l’utilisation du pidgin nigérian. Cette question est significative car le choix de la langue dans une société multilingue comme le Nigeria n'est jamais neutre ; il reflète les identités sociales, les relations de pouvoir et les alignements idéologiques. Le pidgin nigérian, en particulier, fonctionne à la fois comme une lingua franca unificatrice et comme un marqueur d'authenticité, de solidarité et d'informalité. Son utilisation dans les discours de haine en ligne offre donc une perspective sur la façon dont les locuteurs s’appuient sur des ressources linguistiques pour encadrer l’hostilité, exprimer leur position et indexer l’appartenance au groupe.

Bien que les modèles computationnels aient commencé à intégrer les NP dans les systèmes de détection de la haine (Adegoke et al., 2024), ces approches peuvent négliger les fonctions discursives et socio-idéologiques des NP dans l'expression de la toxicité. Par conséquent, le rôle de la NP dans l’encadrement de l’hostilité, le renforcement des stéréotypes et l’établissement de frontières intragroupes reste mal compris. Pour combler cette lacune, nous présentons ces questions de recherche :

1. Le pidgin nigérian est-il utilisé plus fréquemment dans les contenus offensants et haineux que dans les contenus neutres dans le contexte des médias sociaux nigérians multilingues?

2. Existe-t-il des groupes sociaux spécifiques qui sont plus fréquemment ciblés avec le pidgin nigérian dans les discours en ligne ?

3. Quels sont les schémas lexicaux et multi-mots associés aux différents types de haine (insultes, déshumanisation, diabolisation, incitation à la violence) et quels groupes sont les plus fréquemment ciblés par des types de haine spécifiques?

Pour atteindre cet objectif, nous examinons deux ensembles de données de discours en ligne : un échantillon réannoté du NaijaHate Twitter Corpus (Tonneau et al., 2024) et un nouvel ensemble de données de commentaires Instagram extraits de Instablog9ja (de juillet à septembre 2024). Nous combinons la classification computationnelle avec l'annotation linguistique manuelle pour identifier les langues utilisées, isoler les langues exprimant la toxicité et catégoriser les types de discours de haine. Nos contributions sont les suivantes :

1. Une analyse transplateforme du pidgin nigérian dans les discours de haine en ligne : Nous fournissons la première investigation systématique du NP à travers Twitter et Instagram, examinant comment le choix linguistique varie selon la classe (neutre, offensant, haineux) et le groupe visé.

2. Un cadre d'annotation enrichi linguistiquement pour les discours de haine : Nous développons et appliquons un schéma d'annotation qui capture non seulement les étiquettes de classe et les groupes ciblés, mais aussi les types de haine (insultes, déhumanisation, démonisation et incitation à la violence) et le choix du langage, permettant à la fois la modélisation quantitative et l'analyse qualitative.

3. Aperçu empirique et informatique de la détection de la haine multilingue: Grâce à l'analyse des erreurs interdomaines et à la modélisation de régression, nous montrons comment le NP code de manière disproportionnée l'hostilité, et nous soulignons les implications pour la construction de systèmes de détection de discours de haine culturellement informés.

Analyser systématiquement le rôle du pidgin nigérian dans la construction de l'hostilité à travers les plateformes est crucial car les classificateurs de discours haineux entraînés sur une seule plateforme ou sur des données de langue majoritaire (par exemple, l'anglais) peuvent échouer lorsqu'ils sont appliqués à d'autres plateformes ou à des variétés de langues locales. Cet article comble cette lacune en fournissant une analyse linguistique enrichie et multiplateforme du NP dans le discours de haine, combinant la modélisation computationnelle avec une annotation fine du choix de la langue, du type de haine et des groupes ciblés. En faisant cela, nous contribuons de nouvelles preuves empiriques à la sociolinguistique et au TALN, démontrant comment le choix de la langue fonctionne comme un mécanisme stratégique dans l'hostilité en ligne.

## 2 Contexte de l'étude

Les recherches sur le choix de la langue dans les sociétés multilingues montrent que les locuteurs changent de code pour exprimer l'identité, la solidarité, l'autorité ou l'informalité (Ifukor, 2011; Oduma et Gomwalk, 1986; Igboanusi, 2008a). Le changement de langue dans les forums numériques et les discours commerciaux sert souvent des objectifs rhétoriques, reflétant l'utilisation stratégique de la langue qui résonne le mieux avec les publics cibles (Ifukor, 2011; Dalamu, 2017; Doğruöz et al., 2021). L'anglais indexe souvent l'autorité, tandis que le pidgin nigérian indexe l'informalité et la solidarité, en particulier dans les interactions informelles (Oluyinka Adebayo, 2023; Balogun, 2013; Taiwo, 2010). Il est souvent préféré pour sa neutralité et sa large intelligibilité dans divers contextes publics multilingues tels que les marchés, les prisons ou les rassemblements interethniques. Sur les médias sociaux, le NP apparaît fréquemment pour des opinions fortes, des marques d’identité et des effets rhétoriques (Taiwo, 2010; Oluyinka Adebayo, 2023).

Malgré ce riche corpus de recherches, peu de choses sont connues sur la manière dont les NP fonctionnent dans les discours hostiles. La plupart des études sociolinguistiques se concentrent sur les usages des NP dans des contextes positifs ou neutres (Akande et Salami, 2010 ; Osoba, 2014 ; Balogun, 2013), tandis que les recherches computationnelles n'ont commencé à inclure les NP dans la détection des discours de haine que récemment (Adegoke et al., 2024). Les discours de haine introduisent une couche supplémentaire de complexité à l'étude du choix linguistique. Alors que une grande partie de la littérature existante se concentre sur le contenu sémantique ou l'orientation idéologique des messages haineux (AYENI, 2018, 2024 ; Adepoju et Kalu, 2022 ; Ononye et Nwachukwu, 2019), moins d'attention a été portée sur les stratégies linguistiques (comme le choix de la langue et les types de haine) par lesquelles un tel contenu est présenté et délivré.

La détection et la caractérisation des discours de haine ont été largement étudiées dans des contextes à ressources élevées (Zannettou et al., 2020; ElSherief et al., 2018; Warner et Hirschberg, 2012) et, de plus en plus, dans des contextes multilingues et à faibles ressources avec des jeux de données et des modèles spécialisés (Vargas et al., 2022; Geleta et al., 2023; Muhammad et al., 2025; Ayele et al., 2023). Pour cette étude, nous adoptons la définition du discours de haine proposée par les Nations Unies et utilisée par Tonneau et coll. (2024), comme « tout type de communication dans la parole, l’écriture ou le comportement, qui attaque ou utilise un langage péjoratif ou discriminatoire en référence à une personne ou à un groupe en fonction de ce qu’ils sont, en d’autres termes, en fonction de leur religion, de leur ethnicité, de leur nationalité, de leur race, de leur couleur, de leur ascendance, de leur sexe ou de tout autre facteur d’identité » (Nations Unies, 2019). Les discours de haine, comme le note Waseem et al. (2017), peuvent se manifester sous des formes explicites et implicites (Talat et al., 2017). Les discours de haine explicites comprennent généralement un langage clairement offensant, des insultes ou des menaces, ce qui les rend plus facilement reconnaissables par des méthodes de détection automatisée (Talat et al., 2017). Les discours de haine implicites, en revanche, sont souvent exprimés par le sarcasme, l'ironie ou un langage codé, et nécessitent une plus grande conscience contextuelle pour être identifiés, posant des défis significatifs tant pour les annotateurs humains que pour les modèles d'apprentissage automatique. Papcunová et al. (2023) contribuent davantage aux opérationnalisations des discours de haine en proposant un ensemble structuré d'indicateurs (Papcunová et al., 2023). Ceux-ci incluent les expressions qui promeuvent la violence, nient les droits de l'homme, invoquent des stéréotypes négatifs, utilisent des attaques ad hominem ou manipulent les faits historiques. De tels indicateurs offrent un cadre mesurable pour l'annotation et la détection.

Dans les travaux axés sur le Nigéria, plusieurs ensembles de données et systèmes informatiques ont émergé (Ilevbare et al., 2024; Adegoke et al., 2024; Aliyu et al., 2022; Tonneau et al., 2024; Asogwa et al., 2022; Nkemdilim et Somtochukwu, 2024), mais la plupart priorisent l'évaluation et la performance des modèles plutôt que le profilage linguistique des expressions haineuses. Des études récentes montrent que le contenu abusif est souvent plus fréquent en yoruba, en pidgin nigérian et dans les messages codés que dans l'anglais standard dans les contextes politiques (Ilevbare et al., 2024). Cependant, ces études peuvent souvent négliger l'interaction nuancée entre la forme linguistique, le type de haine et la variété linguistique. Par conséquent, notre travail fait le lien entre la sociolinguistique et le TALN en testant directement la prévalence des NP dans les contextes de haine, en profilant les expressions de haine au niveau lexical et phrasal, et en cartographiant leurs cibles spécifiques aux groupes, offrant les contributions mentionnées ci-dessus.

## 3 Collecte de données et annotation

## 3.1 Jeux de données

Cette étude est basée sur deux ensembles de données de médias sociaux: Twitter et Instagram. L'ensemble de données principal est le NaijaHate Twitter Corpus (Tonneau et al., 2024), une collection soignée d'environ 36 000 tweets recueillis entre juillet 2021 et juillet 2023, annotés pour la classe de tweet (neutre, offensant, haineux) et les groupes cibles. À partir du corpus NaijaHate Twitter, nous avons tiré un échantillon stratifié de 6 000 tweets (2 000 par classe) pour soutenir une analyse comparative équilibrée. Pour comparer le comportement interdomaines, nous avons extrait Instablog9ja, un compte Instagram nigérian à fort trafic, en utilisant Instaloader (Instaloader Developers, 2024) et recueilli 35 000 commentaires publics entre juillet et septembre 2024. Le classifieur NaijaXLM-T, un modèle XLM-R pré-entraîné existant ajusté finement sur le corpus Twitter NaijaHate, a initialement classé les commentaires Instagram collectés. À partir de l'ensemble de classification, nous avons sélectionné un échantillon équilibré de 1 500 commentaires (500 par classe) pour la ré-annotation et l'analyse manuelle. Nous avons utilisé le classificateur NaijaHatetrained pour proposer des étiquettes de langue et une étiquette de classe initiale pour Instagram. Toutes les analyses ultérieures rapportées ici reposent sur une réannotation manuelle pour assurer la cohérence des étiquettes entre les plateformes.

## 3.2 Schéma d'annotation

Pour capturer les nuances linguistiques et idéologiques, nous avons utilisé un schéma d'annotation élargi basé sur Bahador (2020) (Bahador, 2020) (figure 1). Plutôt qu'une distinction binaire, nous annotons la classe (neutre, offensant, haineux), la variété linguistique (anglais, pidgin nigérian, yoruba, igbo, hausa), les groupes cibles (Femmes, Igbo, Hausa, Yoruba, Chrétiens, Musulmans, LGBTQ+, Nordistes, Sudistes, Peuls, Éleveurs, Autres), et le type de haine. Les types de haine comprennent:

Insultes : Caractérisations négatives d'un groupe (p. ex. « stupide », « paresseux »).

Déshumanisation : Assimilation d'un groupe à des entités sous-humaines (par exemple, « rats », « porcs »).

p04-01.png

Figure 1 : Cadre d'annotation hiérarchique pour les classes, les langues, les types de haine et les groupes cibles

Démonisation : représenter le groupe comme une menace existentielle (par exemple, « monstres », « maladies »).

Incitation à la violence : appels au mal contre un groupe.

Les annotations de type groupe cible et de type haine sont multi-étiquettes; un seul commentaire peut cibler de nombreux groupes et utiliser plusieurs stratégies de haine.

## 3.3 Annotateurs

Les annotations ont été réalisées par l'auteur principal et un étudiant diplômé en linguistique. L'échantillon de NaijaHate a été ré-annoté pour la catégorie d'étiquette, le groupe ciblé, la ou les langues utilisées, et le type de haine. Un échantillon de 20% se chevauchant (1 200 tweets) a été utilisé pour calculer l'accord inter-annotateur pour la seule classe de parole. L'accord était élevé (Cohen's Kappa = 0.88), et la plupart des désaccords sont survenus entre les classes offensantes et haineuses, reflétant leur ambiguïté inhérente.

## 4 Performance interdomaine de NaijaHate

Nous avons évalué le classificateur formé par NaijaHate Twitter sur l'ensemble de données Instagram annoté manuellement pour tester l'adaptabilité du domaine. Cela a révélé une distribution déséquilibrée des classes dans l'échantillon Instagram, soulignant la divergence entre les prédictions du modèle et les annotations humaines. Le modèle a atteint une exactitude globale de 63,3 % lorsqu'il a été évalué par rapport aux annotations humaines (N = 1 396). La figure 2 montre une matrice de confusion qui compare les prédictions du modèle et les étiquettes humaines.

Nous observons un biais évident vers la classification haineuse, et le modèle présente un rappel exceptionnellement élevé pour la classe haineuse (94,1%) au prix d’une très faible précision (38,0%). Ce biais est problématique pour les systèmes de modération automatisés car il risque de gonfler les taux de faux positifs, ce qui pourrait entraîner une censure injustifiée du contenu neutre ou offensant. En revanche, le modèle montre un comportement plus conservateur pour le contenu neutre, atteignant une précision élevée (84,6 %) mais un rappel modéré (63,2 %), indiquant qu'il identifie correctement le contenu neutre lorsqu'il est prédit, mais en manque une partie substantielle des instances neutres.

p04-02.png

Figure 2: Matrice de confusion évaluant la performance du modèle NaijaHate par rapport aux annotations humaines

Nous avons initialement émis l'hypothèse que la mauvaise performance du modèle NaijaHate sur les données Instagram pourrait être attribuée à la prévalence du pidgin nigérian, une langue peu présente en grande proportion dans le corpus d'entraînement basé sur Twitter mais représentant une proportion sensiblement plus grande du discours sur Instagram.

Cependant, contrairement à cette attente, les classifications dans les commentaires en pidgin nigérian ont démontré une meilleure performance de classification pour toutes les mesures. Les commentaires contenant uniquement NP ont obtenu le score F1 le plus élevé pour la classe haine (0,67), surpassant considérablement le contenu uniquement en anglais (F1 = 0,57) malgré le fait que l'anglais soit la langue principale d'entraînement. Le mélange de code anglais-NP a donné un score F1 de 0,61.

Nos résultats indiquent des différences fondamentales entre les plates-formes dans la manifestation du discours de haine plutôt que des défis de classification spécifiques à la langue. La mauvaise performance du modèle sur le contenu en anglais suggère que l'anglais de Twitter et l'anglais d'Instagram pourraient représenter des domaines communicatifs différents avec des stratégies rhétoriques différentes pour exprimer la toxicité. La performance supérieure sur le contenu en NP implique que le pidgin nigérian emploie des stratégies rhétoriques plus directes qui s'alignent mieux avec les schémas appris par le modèle, tandis que le discours en anglais sur Instagram peut utiliser des stratégies linguistiques plus sophistiquées qui divergent des schémas d'apprentissage de Twitter. Cela révèle la nécessité d'un étalonnage sensible au domaine ou de stratégies pour prévenir la surgénéralisation nuisible.

## 5 Analyse et discussion du choix de la langue dans le discours de haine

L'analyse de l'utilisation du langage au sein des jeux de données Instagram et Twitter a révélé des distributions distinctes parmi les trois classes (neutre, offensante et haineuse). L'anglais et le pidgin nigérian dominent à la fois le contenu neutre et nuisible ; les langues indigènes (yoruba, igbo et hausa) apparaissent moins fréquemment. Les figures 3 et 4 montrent la répartition du langage par classe de commentaires et de tweets dans les ensembles de données Instagram et Twitter.

Parmi les langues autochtones, le yoruba apparaît le plus souvent, et de nombreux termes affectifs en NP sont empruntés au yoruba. Lorsque de tels emprunts se produisent intégrés dans un cadre syntaxique de Pidgin, ils sont étiquetés comme Pidgin nigérian ; lorsqu'ils apparaissent de manière isolée, ils sont annotés comme yoruba, illustrant des frontières fluides et des défis d'annotation. Ce chevauchement introduit une ambiguïté d'annotation qui a des implications directes pour la modélisation en aval. En classification supervisée, un tel usage hybride introduit effectivement du bruit d'étiquette, car des éléments lexicaux associés au yoruba peuvent apparaître dans des instances étiquetées en pidgin nigérian et vice versa. En conséquence, les modèles s'appuyant sur des caractéristiques lexicales de surface ou des hypothèses d'identification linguistique peuvent confondre l'appartenance linguistique avec l'intensité affective, potentiellement gonflant ou obscurcissant les effets spécifiques à la langue. Ces défis suggèrent que les modèles computationnels appliqués aux médias sociaux nigérians devraient aller au-delà des catégories linguistiques strictement discrètes et, au lieu de cela, accueillir des représentations de langues mixtes, par exemple, par le biais de la modélisation de sous-mots, des intégrations contextuelles ou de l'étiquetage de langues multi-étiquettes. La reconnaissance explicite et la modélisation du chevauchement des langages sont donc cruciales à la fois pour la performance prédictive et pour l’interprétabilité des résultats sociolinguistiques.

Compte tenu des données, nous structurons notre analyse autour de trois questions de recherche centrales qui visent à combler les principales lacunes des études existantes sur le discours de haine au Nigeria. Les résultats de ces analyses offrent une compréhension nuancée du fonctionnement de la NP dans le discours de haine en ligne et apportent de nouvelles perspectives sur la dynamique sociolinguistique du discours numérique au Nigeria.

p05-01.png

Figure 3: Répartition linguistique par classe de commentaires dans les données Instagram

p05-02.png

Figure 4 : Répartition linguistique par classe de commentaires dans les données de Twitter

## 5.1 RQ1 : Le pidgin nigérian est-il plus fréquent dans les commentaires offensants et haineux que dans le contenu neutre?

Dans les figures 5 et 6, nous remarquons que le pidgin nigérian (à la fois utilisé seul et mixte) est plus utilisé dans les données Instagram que dans les données Twitter. Deux modèles de régression ont été ajustés sur 1) l’ensemble des données pour déterminer la relation entre le NP et les commentaires et les tweets toxiques, et 2) un sous-ensemble de l’ensemble des données pour déterminer si un effet était principalement dû à l’utilisation d’une seule langue (NP) ou à un langage mixte (NP mélangé à d’autres langues).

Pour répondre à RQ1, un modèle de régression a été ajusté en utilisant un cadre de modèle linéaire généralisé (GLM) dans R pour prédire la probabilité qu'un commentaire soit écrit en pidgin nigérian en fonction de la classe, en contrôlant la plateforme et l'état de mélange de code. Deux modèles ont été estimés : 1) sur l'ensemble des données pour évaluer les relations langage-classe; 2) sur un sous-ensemble examinant NP monolingue vs NP dans des contextes à code mixte.

Les tests statistiques ont révélé un effet significatif pour la classe offensive par rapport à la classe neutre (p < 0,005) à la fois sur Instagram et Twitter, indiquant que le contenu offensant est plus susceptible d'être écrit en NP que le contenu neutre. Pour la classe haineuse, les effets étaient marginaux sur Instagram (b = -0,234, p = 0,059) et non significatifs sur Twitter (b = -2,234, p = 0,083), suggérant des tendances mais une puissance limitée en raison du nombre réduit d'instances haineuses et des effets de modération potentiels avant la collecte des données. Ces schémas doivent être interprétés à la lumière d'un déséquilibre marqué des classes, car le contenu haineux constituait une proportion sensiblement plus faible de l'ensemble de données par rapport aux commentaires offensants et neutres. Ce déséquilibre réduit la puissance statistique en gonflant les erreurs types pour les estimations spécifiques aux classes, rendant plus difficile la détection d'effets statistiquement significatifs même lorsque des tendances sous-jacentes sont présentes. Par conséquent, les coefficients associés à la classe haineuse sont intrinsèquement moins stables et plus sensibles à la variabilité de l'échantillonnage. Pour le contenu exprimé uniquement en NP par rapport à celui codé-mélangé avec l'anglais ou d'autres langues, ni les classes offensantes ni haineuses n'ont montré d'effets significatifs conduisant à l'association de NP dans ces classes pour Instagram et Twitter (p > 0,05). Cela suggère que l'association observée entre le NP et la parole nocive peut ne pas être motivée par un seul sous-ensemble de l'utilisation du NP. Au lieu de cela, l'effet semble émerger de l'influence combinée des commentaires NP monolingues et des commentaires à code mixte.

p06-01.png

Figure 5 : Distribution de l'utilisation du pidgin nigérian à travers les commentaires neutres, offensants et haineux dans les données Instagram

p06-02.png

Figure 7: Distribution du pidgin nigérian dans le discours de haine par groupe cible dans les données Instagram

p06-03.png

Figure 6: Distribution de l'utilisation de pidgin nigérian dans les commentaires neutres, offensants et haineux dans les données Twitter

D'un point de vue sociolinguistique, cela est cohérent avec les travaux antérieurs montrant que NP fonctionne comme un code informel et affectif utilisé pour exprimer l'humour, la critique et la solidarité (Oluyinka Adebayo, 2023). Cependant, dans des contextes hostiles, ces mêmes caractéristiques pragmatiques font de NP un véhicule naturel pour les insultes et la moquerie. Le fait que le NP soit plus prédictif du discours offensif que du discours neutre souligne son utilisation stratégique dans les interactions chargées émotionnellement. La tendance observée dans la classe haineuse justifie une enquête plus approfondie avec un ensemble de données plus équilibré, car il pourrait révéler si NP fonctionne également systématiquement comme un langage de discours de haine, au-delà de l'expression offensante.

## 5.2 RQ2 : Quels groupes sont de manière disproportionnée ciblés avec le pidgin nigérian ?

La figure 7 et 8 montre la proportion de commentaires et de tweets haineux (qui est le pourcentage de commentaires et de tweets en NP par rapport aux autres langues présentes dans le jeu de données) exprimés en pidgin nigérian à travers les groupes cibles, organisés par catégories thématiques (identité, région, religion et tribu).

NP est utilisé de manière disproportionnée lorsqu'il s'agit de cibler certains groupes, en particulier les Hausa, les femmes et les personnes LGBTQ+ sur Instagram. En revanche, les non-Nigérians (« autres ») ont reçu le moins de haine exprimée dans NP. Cela suggère que le NP est stratégiquement mobilisé dans l'hostilité en ligne où l'orateur cherche une résonance au sein d'un public de groupe. Sur Twitter, les proportions globales sont plus petites pour tous les groupes. Sur les deux plateformes, les groupes Hausa et LGBTQ+ sont les cibles dominantes des NP. Ainsi, l'utilisation sélective du NP démontre que le choix de la langue dans le discours de haine est sensible à l'auditoire.

p07-01.png

Figure 8 : Répartition de la pidgin nigériane dans le discours de haine par groupe cible dans les données Twitter

Le cas Hausa est particulièrement remarquable. En tant que groupe le plus fréquemment ciblé sur les deux plateformes de médias sociaux en NP, leur importance suggère que la langue est stratégiquement mobilisée par rapport au groupe Hausa, renforçant potentiellement leur marginalisation. De même, l'utilisation récurrente de NP dans la haine dirigée contre les femmes et les groupes LGBTQ + souligne sa force affective en amplifiant le ridicule et l'hostilité au sein de ces publics de groupe. Le Nigérian Pidgin était le moins souvent employé dans des commentaires hostiles dirigés contre des non-Nigérians. Au lieu de cela, l'anglais prédominait dans ces cas. Cela suggère que le NP est principalement réservé au ciblage intra-national, où il atteint une résonance affective plus forte au sein de la communauté de parole locale. Cela soutient l'affirmation de Osoba (2015: 138) selon laquelle le NP peut être considéré comme un langage informel très sensible où « des conceptions et des inclinations plus méchantes, plus pointues, plus basiques et plus naturellement discrètes vers un niveau brutalement inférieur de connaissance chargée d'émotion peuvent être observées pour apparaître plus en évidence » que toute autre langue capturée dans l'ensemble de données. Ainsi, l'utilisation sélective du NP démontre que le choix de la langue dans le discours de haine est sensible à l'auditoire. Les locuteurs semblent choisir NP lorsqu'ils s'adressent à des concitoyens, amplifiant l'hostilité à travers une langue qui maximise la signification culturelle partagée, tout en se tournant vers l'anglais pour s'adresser aux étrangers. Ces résultats montrent que la détection de la haine ne peut pas être basée uniquement sur les lexiques NP génériques. Les modèles doivent tenir compte de l'utilisation spécifique à la cible. Une formation consciente des biais et des schémas d'annotation sensibles aux groupes sont nécessaires pour atténuer la mauvaise classification et la sous-détection des préjudices.

## 5.3 RQ3 : Quelles stratégies rhétoriques apparaissent dans le discours haineux de NP?

Les insultes sont la stratégie de haine dominante à travers les plateformes et les langues. L'analyse de fréquence de la classe haineuse a révélé que des termes en pidgin nigérian (NP) tels que "mumu" (idiot) et "ashawo" (prostituée) figuraient parmi les 20 mots les plus fréquemment utilisés. Ces éléments, documentés dans des ressources en ligne telles que Naija Lingo, illustrent comment le NP fonctionne comme une ressource lexicale pour les expressions chargées émotionnellement. Leur importance souligne le rôle du NP en tant que moyen clé par lequel l'hostilité et le mépris sont codés linguistiquement dans les espaces numériques nigérians. En revanche, une analyse de fréquence de la classe haineuse dans les données Twitter a montré que des termes anglais tels que "stupid" et "useless" figuraient parmi les 35 mots les plus fréquents. Cette tendance n’est pas surprenante, étant donné que seulement 8% de l’ensemble de données Twitter est écrit en Pidgin nigérian. Notamment, dans les deux ensembles de données, les femmes sont apparues comme le groupe le plus fréquemment ciblé par les insultes.

La dépendance à l'égard du NP pour les insultes doit être comprise dans le contexte de l'écologie multilingue du Nigeria. En tant que créole basé sur l'anglais façonné par les langues indigènes, le NP combine une intelligibilité large avec un registre affectif et informel (Obi, 2014 ; Osoba et al., 2015). Les études antérieures montrent que les locuteurs choisissent souvent le NP pour exprimer l'humour, la solidarité ou la critique (Affia, 2025 ; Oluyinka Adebayo, 2023). Cependant, dans des contextes hostiles, cette même versatilité permet au NP d'être mobilisé stratégiquement pour intensifier l'insulte et la moquerie, en particulier contre les groupes marginalisés. Les attitudes négatives envers le NP, le considérant comme une langue inférieure et associée à une faible éducation, à la vulgarité et au manque de prestige (Osoba et al., 2018; Akande et Salami, 2010; Igboanusi, 2008b; Mann, 1996; Nwoda, 2023) renforcent encore son rôle de ressource linguistique pour positionner les cibles comme socialement inférieures.

Au-delà des insultes, le langage déhumanisant est apparu principalement contre le groupe musulman sur Instagram et les femmes sur Twitter. Mendelsohn & Budak (2025) mettent en évidence comment des métaphores telles que les catastrophes naturelles (par exemple les « inondations d'immigrants » ou les « infestations ») fonctionnent au niveau du discours pour renforcer les idéologies d'exclusion et justifier des politiques hostiles envers les migrants. Dans le contexte nigérian, alors que les métaphores spécifiques diffèrent, la logique de déshumanisation reste cohérente. Ces cadrages ne sont pas seulement rhétoriques ; ils ont des conséquences matérielles, car le discours déshumanisant abaisse les seuils de violence et légitime les préjudices sociaux ou physiques (Haslam, 2006 ; Haslam et Stratemeyer, 2016). En montrant que le discours en ligne nigérian déploie la déshumanisation de la même manière que le discours occidental sur l’immigration déploie les métaphores, nous apportons des preuves supplémentaires que la métaphore est un mécanisme par lequel l’hostilité est construite linguistiquement. Cela souligne également la nécessité urgente pour les modèles de détection des discours de haine de prendre en compte le langage métaphorique et figuré, qui peut encoder l'hostilité de manière plus subtile que les insultes directes, mais peut être tout aussi puissant dans la légitimation de la violence.

Un langage diabolisant a été utilisé contre plusieurs groupes, les femmes étant les cibles les plus fréquentes sur Instagram, reflétant des discours plus larges qui dépeignent les femmes comme la source du déclin sociétal. Cependant, elle a été utilisée le plus pour cibler le groupe Fulani sur Twitter. Notamment, l'incitation à la violence a été dirigée uniquement contre les femmes sur Instagram, où des exemples encouragent explicitement à faire du mal, à attaquer, et même à tuer. Ces schémas indiquent que les femmes occupent une position unique de vulnérabilité dans le discours de haine en ligne nigérian, ciblées non seulement par le mépris mais aussi par des appels explicites à la violence. Sur Twitter, elle a été utilisée à travers les cibles mais dans des proportions très faibles.

## 6 Discussion

Dans l’ensemble, nos résultats montrent que le NP joue un rôle rhétorique systématique dans le discours hostile en ligne. NP fonctionne comme une ressource pour exprimer une signification affective de manières dont l'anglais ne dispose souvent pas. Son déploiement stratégique reflète des modèles sociolinguistiques plus larges de choix de langue dans les sociétés multilingues, où les codes ont des significations idéologiques et affectives (Igboanusi, 2008a; Ifukor, 2011). NP, souvent considéré comme de "faible statut", est mobilisé pour renforcer les hiérarchies sociales et intensifier l'hostilité envers les groupes vulnérables. Cela est évident dans l’ensemble de données, où NP est utilisé de manière disproportionnée dans des expressions haineuses ciblant des groupes spécifiques. Pour le TALN, ces résultats soulignent la nécessité d'incorporer des connaissances sociolinguistiques dans les modèles informatiques. Cela s'explique par le fait que l'expression de la haine sur les réseaux sociaux nigérians est profondément influencée par les pratiques linguistiques locales et les significations socioculturelles que les modèles actuels de TALN ne parviennent pas à capturer. La surprédiction inter-domaines par le classificateur NaijaHate révèle des conséquences pratiques: les modèles entraînés sur des données spécifiques à la plate-forme (Twitter) peuvent mal classer le contenu dans d'autres environnements (Instagram), en particulier lorsque l'utilisation du langage et les normes conversationnelles diffèrent. Cela a des implications pour les systèmes de modération et pour la conservation des ensembles de données: l'adaptation du domaine et les annotations conscientes de la plate-forme sont nécessaires. Sur le plan computationnel, l'utilisation de NP (et le chevauchement de NP avec les mots empruntés au yoruba) suggère que les architectures de modèles doivent être sensibles aux jetons de code mixte, au traitement des mots empruntés et aux dispositifs figuratifs. Les embeddings multilingues, les modules de détection de métaphores et les métriques conscientes des biais peuvent aider, tout comme les pratiques d'annotation en boucle humaine qui intègrent l'expertise linguistique locale.

## 7 Conclusion

Cet article a fourni la première analyse systématique de corpus du pidgin nigérian dans les discours de haine en ligne sur Twitter et Instagram. En combinant l'annotation manuelle avec l'analyse des erreurs d'un classificateur entraîné sur le corpus Twitter NaijaHate, nous montrons que NP est utilisé de manière disproportionnée dans des contextes offensifs et est un moyen important pour les insultes et autres stratégies de haine figurative, ciblant particulièrement les Hausa, les femmes et les groupes LGBTQ +. Nos résultats suggèrent que le NP n'est pas simplement un code informel, mais une ressource linguistique déployée stratégiquement pour renforcer les stéréotypes et intensifier l'hostilité. Les associations sociolinguistiques du NP avec un faible prestige le rendent particulièrement puissant dans le positionnement des groupes comme inférieurs, tandis que sa large intelligibilité assure une résonance affective dans les environnements en ligne multiethniques. L'évaluation croisée de domaines révèle également que les classificateurs entraînés sur Twitter surprédisent la haine sur Instagram, soulignant la nécessité d'une adaptation de domaine.

Pour le TAL, ces résultats soulignent trois implications clés. Premièrement, la détection de la haine dans les contextes nigérians et autres contextes multilingues nécessite des ressources spécifiques au pidgin nigérian, y compris des lexiques, des plongements et des corpus annotés. Deuxièmement, les modèles doivent être sensibles aux stratégies figuratives et métaphoriques, qui encodent l'hostilité de manière plus subtile que les insultes directes. Troisièmement, l'adaptation de domaine entre les plateformes est essentielle, car l'usage de la langue varie significativement entre Twitter et Instagram. En mettant en avant à la fois les perspectives sociolinguistiques et computationnelles, ce travail comble un écart critique et pose les bases de la construction de systèmes de détection de la haine plus robustes et culturellement informés.

## 8 Travaux futurs

Les recherches futures devraient élargir la taille et l'équilibre des ensembles de données annotées, en particulier pour la classe haineuse, afin d'améliorer la puissance statistique et la robustesse du classificateur. Ils devraient également élargir l’annotation démographique pour contextualiser le choix de la langue. Étendre l'analyse au-delà d'Instagram et de Twitter à des plateformes telles que TikTok ou WhatsApp testerait la portabilité des modèles dans des environnements numériques encore plus divers. L'incorporation d'embeddings multilingues, de modules de détection de métaphores et de métriques d'évaluation sensibles aux biais sera cruciale pour capturer les façons subtiles et dépendantes du contexte dont l'hostilité est encodée. Enfin, la collaboration avec des linguistes, des sociologues et des communautés locales peut aider à garantir que les approches computationnelles restent sensibles aux dynamiques culturelles et politiques du choix de la langue au Nigeria et dans d'autres sociétés multilingues.

## Limites

Ce travail présente des limites. Les ensembles de données manquent de démographie des utilisateurs, limitant la contextualisation sociolinguistique. Il n'est pas clair si l'impact émotionnel de la NP est porté par des mots spécifiques ou par l'utilisation du langage complet dans des contextes à code mixte ou monolingue; des travaux expérimentaux sont nécessaires car les résultats sont largement descriptifs. Les contraintes de ressources signifiaient que les annotateurs n'étaient pas des spécialistes experts, ce qui peut avoir une incidence sur la qualité des étiquettes. Distinguer les catégories offensives et haineuses reste un défi.

## Notes

1 Le jeu de données NaijaHate et le classificateur NaijaXLM-T peuvent être consultés ici https://github.com/worldbank/NaijaHate

2 Le jeu de données Instagram annoté peut être consulté ici https://github.com/Nneoma-Udeze/Language-Choice-In-Nigerian-Social-Media-Hate-Speech

## Références

Efurosibina E Adegbija. 2004. Multilingualism: A Nigerian case study. Africa World Press.

Folake Oluwatoyin Adegoke, Bashir Tenuche, and Eneh Agozie. 2024. Development of pidgin english hate speech classification system for social media. American Journal of Information Science and Technology, 8(2):34-44.

B Adepoju and T Kalu. 2022. An ideological analysis of hate speech comments on selected online new reports.

Precious Isaac Affia. 2025. Nigerian pidgin: The identity of a nigerian away from home.

AA Agantiem and Joseph O Alagbe. 2023. A comparative study of nigerian english pidgin usage among students in federal university of lafia. Ansu Journal of Language and Literary Studies, 2(3).

Akinmade T Akande and L Oladipo Salami. 2010. Use and attitudes towards nigerian pidgin english among nigerian university students. In Marginal Dialects: Scotland, Ireland and Beyond. Aberdeen: Forum for Research on the Languages of Scotland and Ireland, pages 1-79.

Saminu Mohammad Aliyu, Gregory Maksha Wajiga, Muhammad Murtala, Shamsuddeen Hassan Muhammad, Idris Abdulmumin, and Ibrahim Said Ahmad. 2022. Herdphobia: A dataset for hate speech against fulani in nigeria. arXiv preprint arXiv:2211.15262.

Doris Chinedu Asogwa, Chiamaka Ijeoma Chukwuneke, CC Ngene, and GN Anigbogu. 2022. Hate speech classification using svm and naive bayes. arXiv preprint arXiv:2204.07057.

Abinew Ali Ayele, Skadi Dinter, Seid Muhie Yimam, and Chris Biemann. 2023. Multilingual racial hate speech detection using transfer learning. In Proceedings of the 14th International Conference on Recent Advances in Natural Language Processing, pages 41-48.

ABIODUN COMFORT AYENI. 2018. Sociopragmatic analysis of online hate speeches in nigeria.

ABIODUN COMFORT AYENI. 2024. Pragmatic Analysis of Hate Rhetoric on Selected Social Media Platforms in Nigeria. Ph.D. thesis, Doctoral dissertation, Federal University Lokoja.

Babak Bahador. 2020. Classifying and identifying the intensity of hate speech. Social Science Research Council. https://items. ssrc. org/disinformationdemocracy-and-conflictprevention/classifying-and-identifying-the-intensity-of-hate-speech.

Temitope Abiodun Balogun. 2013. In defense of nigerian pidgin. Journal of languages and culture, 4(5):90-98.

Taofeek Olaiwola Dalamu. 2017. A discourse analysis of language choice in MTN® and Etisalat® advertisements in Nigeria. University of Lagos (Nigeria).

A Seza Doğruöz, Sunayana Sitaram, Barbara Bullock, and Almeida Jacqueline Toribio. 2021. A survey of code-switching: Linguistic and social perspectives for language technologies. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1654-1666.

Mai ElSherief, Vivek Kulkarni, Dana Nguyen, William Yang Wang, and Elizabeth Belding. 2018. Hate lingo: A target-based linguistic analysis of hate speech in social media. In Proceedings of the international AAAI conference on web and social media, volume 12.

Nicholas Faraclas. 2021. Naija: A language of the future. Current trends in Nigerian Pidgin English: A sociolinguistic perspective, pages 9-38.

Raisa Romanov Geleta, Klaus Eckelt, Emilia ParadaCabaleiro, and Markus Schedl. 2023. Exploring intensities of hate speech on social media: A case study on explaining multilingual models with xai. In Proceedings of the 4th Conference on Language, Data and Knowledge, pages 532-537.

Nick Haslam. 2006. Dehumanization: An integrative review. Personality and social psychology review, 10(3):252-264.

Nick Haslam and Michelle Stratemeyer. 2016. Recent research on dehumanization. Current Opinion in Psychology, 11:25-29.

Presley Ifukor. 2011. Linguistic marketing in ". . . a marketplace of ideas": language choice and intertextuality in a nigerian virtual community. Pragmatics and Society, 2(1):110-147.

Herbert Igboanusi. 2008a. Changing trends in language choice in nigeria. Sociolinguistic Studies, 2(2):251-269.

Herbert Igboanusi. 2008b. Empowering nigerian pidgin: A challenge for status planning? World Englishes, 27(1):68-82.

Comfort Ilevbare, Jesujoba Alabi, David Ifeoluwa Adelani, Firdous Bakare, Oluwatoyin Abiola, and Oluwaseyi Adeyemo. 2024. Ekohate: Abusive language and hate speech detection for code-switched political discussions on nigerian twitter. In Proceedings of the 8th Workshop on Online Abuse and Harms (WOAH 2024), pages 28-37.

Instaloader Developers. 2024. Instaloader: Download instagram photos and metadata. urlhttps://instaloader.github.io/.

Charles C Mann. 1996. 10 anglo-nigerian pidgin in nigerian education: A survey of policy. Language, Education, and Society in a Changing World, page 93.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, and 1 others. 2025. Afrihate: A multilingual collection of hate speech and abusive language datasets for african languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854-1871.

Mbeledogu Njideka Nkemdilim and IkeOkonkwo Mishael Somtochukwu. 2024. Navigating the dark web of hate: Supervised machine learning paradigm and nlp for detecting online hate speeches. International Journal of Advanced Engineering Research and Science, 11:3.

Ogochukwu C Nweke, Koryoe Anim-Wright, and Bukola Towuru. 2024. The influence of pidgin english in nigerian media and its societal impact: A systematic literature review. Journal of Humanities, Arts and Social Science, 8(12).

Chinazor Nwoda. 2023. Attitudes regarding the use of nigerian pidgin english among nigerian students at coventry university. SCHOOL OF LANGUAGES, CULTURES AND LINGUISTICS SOAS UNIVERSITY OF LONDON, page 46.

Edith Ifeyinwa Obi. 2014. Language attitude and nigerian pidgin. AFRREV IJAH: An International Journal of Arts and Humanities, 3(4):34-46.

A Oduma and V Gomwalk. 1986. Towards a typology of variation in nigerian english: A critique of some existing frameworks of analysis. In 17th NESA Conference. University of Lagos.

Mosunmola Oluyinka Adebayo. 2023. Exploring the meaning of pidgin english on social media: A sociolinguistic analysis of nigerian pidgin hashtags as adapted speech. , 4(2):68-87.

Chuka Fred Ononye and Nkechinyere Juliana Nwachukwu. 2019. Metalinguistic evaluators and pragmatic strategies in selected hate-inducing speeches in nigeria. Indonesian Journal of Applied Linguistics, 9(1):48-57.

Joseph Babasola Osoba. 2014. The use of nigerian pidgin in media adverts. International Journal of English Linguistics, 4(2):26.

Joseph Babasola Osoba and 1 others. 2015. Analysis of discourse in nigerian pidgin. Journal of universal language, 16(1):131-159.

Joseph Babasola Osoba and 1 others. 2018. Power in nigerian pidgin (np) discourse. Journal of Universal Language, 19(1):1-32.

Jana Papcunová, Marcel Martončik, Denisa Fedáková, Michal Kentoš, Miroslava Bozogáňová, Ivan Srba, Robert Moro, Matúš Pikuliak, Marián Šimko, and Matúš Adamkovič. 2023. Hate speech operationalization: a preliminary examination of hate speech indicators and their structure. Complex & intelligent systems, 9(3):2827-2842.

Taiwo Soneye. 2019. David jowitt: Nigerian english.

Rotimi Taiwo. 2010. The dynamics of language mixing in nigerian digital communication. In Handbook of research on discourse behavior and digital communication: Language structures and social interaction, pages 180-190. IGI Global Scientific Publishing.

Zeerak Talat, Thomas Davidson, Dana Warmsley, and Ingmar Weber. 2017. Understanding abuse: A typology of abusive language detection subtasks. In Proceedings of the first workshop on abusive language online, pages 78-84.

Manuel Tonneau, Pedro Quinta De Castro, Karim Lasri, Ibrahim Farouq, Lakshmi Subramanian, Victor Orozco-Olvera, and Samuel Fraiberger. 2024. Naijahate: Evaluating hate speech detection on nigerian twitter using representative data. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9020-9040.

United Nations. 2019. United Nations Strategy and Plan of Action on Hate Speech. https://www.un.org/en/genocideprevention/documents/UN%20Strategy%20and%20Plan%20of%20Action%20on%20Hate%20Speech%2018%20June%20SYNOPSIS.pdf. Accessed on [Date you accessed the document].

Donatus George Usoro and Afaha Nsit. 2024. The status of nigerian pidgin in nigeria's linguistic landscape: Another examination. Erudite Compendiums in Education, pages 89-100.

Francielle Vargas, Isabelle Carvalho, Fabiana Rodrigues de Góes, Thiago Pardo, and Fabrício Benevenuto. 2022. Hatebr: A large expert annotated corpus of brazilian instagram comments for offensive language and hate speech detection. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 7174-7183.

William Warner and Julia Hirschberg. 2012. Detecting hate speech on the world wide web. In Proceedings of the second workshop on language in social media, pages 19-26.

Savvas Zannettou, Mai ElSherief, Elizabeth Belding, Shirin Nilizadeh, and Gianluca Stringhini. 2020. Measuring and characterizing hate speech on news websites. In Proceedings of the 12th ACM conference on web science, pages 125-134.

## Annexe : Exemples annotés de discours de haine

p12-01.png

## Annexe : Exemples annotés de discours de haine

p13-01.png

## Annexe : Exemples annotés de discours de haine

p14-01.png

## Annexe : Exemples annotés de discours de haine

p15-01.png
