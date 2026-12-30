> Machine translation (fr) of "Sentiment Analysis and Language Models for Kwanyama" by Ndapa Nakashole, https://aclanthology.org/2026.lrec-1.237/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Analyse de sentiments et modèles de langage pour le Kwanyama

Ndapa Nakashole

**Affiliations**  
Ndapa Nakashole1,2  
1University of California, San Diego  
2Okalai AI  


## Résumé

Le Kwanyama est apparenté au swahili, au zoulou et aux plus de 300 autres langues de la famille bantoue. Pourtant, contrairement à ses cousins plus connus, il reste presque entièrement absent du traitement automatique des langues (TAL) moderne. Nous faisons entrer le Kwanyama dans l'ère des LLM du TAL grâce à deux contributions clés. Premièrement, nous introduisons OKASENTIMENT, le premier jeu de données étiqueté en sentiment pour le Kwanyama. Contrairement aux corpus de sentiment africains antérieurs qui s'appuient principalement sur les médias sociaux, OKASENTIMENT est ancré dans un domaine hors ligne, culturellement pertinent : les avis sur les relations de travail domestique. L'ensemble de données est annoté par plus de 40 locuteurs natifs, sous la supervision d'experts, avec un contrôle de qualité rigoureux. Deuxièmement, nous présentons OKALM, les premiers modèles de langage pour le Kwanyama (1B, 3B et 8B paramètres), obtenus par prétraînement continu des points de contrôle LLaMA-3 sur un corpus Kwanyama soigneusement sélectionné. Ensemble, OKASENTIMENT et OKALM font entrer une langue laissée de côté dans le paysage du TAL moderne, en fournissant son premier banc d'essai et ses premiers modèles de langage.

## Mots-clés

analyse de sentiments pour langues peu dotées, ressources linguistiques, TAL africain, Kwanyama, Langues bantoues, modèles de langage

## 1. Introduction

Dans leur étude de 2 485 langues dans laquelle ils évaluent l'inclusion des ressources en TAL, Joshi et al. (2020) ont constaté que plus de 88 % (2 191) étaient "Laissées-Pour-Compte" : souffrant à la fois de rareté des données étiquetées et non étiquetées. Les auteurs ont conclu que ce serait un « effort monumental, probablement impossible, de les élever dans l'espace numérique ». Pourtant, avec l'optimisme d'initiatives telles que No Language Left Behind (NLLB) (Goyal et al., 2022), nous faisons un pas concret vers cet objectif en intégrant le Kwanyama dans le TAL moderne.

Le kwanyama est une langue bantoue liée au swahili, au zoulou et au lingala (Maho, 1999; Guthrie, 1967, 1935). C'est la langue du plus grand groupe ethnique de Namibie (Census, 2023), avec une communauté importante de locuteurs dans le sud de l'Angola (Figure 1), totalisant environ 1,5 million de personnes. Malgré cette large base de locuteurs, le Kwanyama manque même des infrastructures TAL les plus basiques—aucun plongement pré-entraîné (Mikolov et al., 2013; Grave et al., 2018), aucun modèle de langage contextualisé (Vaswani et al., 2017; Peters et al., 2018; Devlin et al., 2019), et aucune représentation dans les bancs d'essai multilingues de LLM (Conneau et al., 2020; Xue et al., 2021; Muennighoff et al., 2022). En termes simples, il n'y a pas de corpus étiquetés ou non étiquetés disponibles pour une utilisation informatique.

Nous prenons les premières mesures pour combler cet écart grâce à deux nouvelles ressources. Tout d'abord, nous présentons OKASENTIMENT, le premier jeu de données d'analyse de sentiments en kwanyama, ancré dans le domaine des relations de travail domestiques. Bien que le sentiment soit l'une des tâches les plus étudiées du TALN, les ensembles de données existants, qu'ils soient en anglais ou en langues africaines, couvrent généralement des critiques de films, de restaurants ou de produits d'achat en ligne. En revanche, OKASENTIMENT reflète un contexte socialement central et culturellement ancré : les jugements quotidiens de confiance, de fiabilité et d'équité dans les relations d'emploi rurales, telles que celles entre les familles et les travailleurs domestiques (par exemple, les femmes de ménage, les bergers de chèvres). Cet accent contraste avec les précédents corpus de sentiment africain, qui reposent principalement sur les données des médias sociaux, en particulier Twitter (maintenant X.COM) (El Abdouli et al., 2017; Moudjari et al., 2020; Yimam et al., 2020; Martin et al., 2021; Muhammad et al., 2022, 2023).

p01-01.png

Figure 1 : Répartition géographique des locuteurs du kwanyama dans le nord de la Namibie et le sud de l'Angola. La carte met également en évidence le ndonga, un dialecte étroitement apparenté fréquemment utilisé en alternance codique et reflété dans des parties du jeu de données OKASENTIMENT.

Deuxièmement, nous développons OKALM, les premiers modèles de langage ouverts pour le kwanyama, avec 1, 3 et 8 milliards de paramètres. Ces modèles sont obtenus par le pré-entraînement continu de la famille LLaMA-3 (Dubey et al., 2024) sur un corpus Kwanyama soigneusement sélectionné.

Le préfixe oka- dans nos noms de ressources est un diminutif en Kwanyama, choisi pour refléter à la fois l'échelle modeste de ces premières contributions et le stade précoce de l'infrastructure numérique pour la langue.

## Contributions.

Notre travail apporte les contributions suivantes :

1. OKALM : les premiers modèles de langage ouverts pour le Kwanyama (1 milliard, 3 milliards et 8 milliards de paramètres ; voir §2), publiés publiquement pour soutenir la poursuite de la recherche et du développement dans cette langue sous-représentée.

2. OKASENTIMENT : le premier jeu de données sur le sentiment pour le Kwanyama, axé sur le travail domestique, annoté par plus de 40 locuteurs natifs sous supervision experte, validé via i)analyse de la perplexité, ii) statistiques lexicales, et iii) évaluation experte (§3, §4).

3. Un banc d'essai de 14 modèles : couvrant à la fois les systèmes ouverts et propriétaires, évalués sur OKASENTIMENT, mettant en évidence les défis de la classification des sentiments pour une langue peu dotée et la promesse d'une adaptation ciblée (§5).

Les ressources de ce travail sont publiées ouvertement sur https://github.com/okalai-ai/okaResource.

## 2. Modèles de langage pour le kwanyama

Les modèles de langage sous-tendent presque toutes les capacités modernes de TAL, du calcul de la perplexité à la génération de texte et à l'ajustement fin des classifieurs en aval sur des représentations contextualisées. Pour permettre ces capacités pour le Kwanyama, nous développons OKALM, les premiers modèles de langage ouverts pour cette langue.

Nous poursuivons le pré-entraînement à partir des points de contrôle LLaMA-3 (Dubey et al., 2024) pour produire trois modèles de langage Kwanyama à poids ouvert (1B, 3B, 8B), entraînés sur un corpus de 6,58 millions de tokens dérivé principalement de textes religieux et gouvernementaux. Notre entraînement suit un régime à une époque, suivant les idées des lois de mise à l'échelle (Kaplan et al., 2020; Hoffmann et al., 2022). Fait intéressant, les lois d'échelle pour les données répétées (Muennighoff et al., 2023) ne se sont pas appliquées dans notre contexte : l'entraînement au-delà d'une époque a conduit à un surapprentissage, probablement en raison de la taille limitée du corpus.

Nous optimisons la perte standard de modélisation de langage autorégressive : L<sub>next</sub> = - log p(t<sub>i+1</sub> | t<sub>1</sub>, t<sub>2</sub>, . . . , t<sub>i</sub>) où t<sub>i</sub> représente le i-ème token dans la séquence d'entrée.

## Corpus de modélisation du langage.

Notre corpus de modélisation du langage comprend 6,58 millions de tokens. Comme pour de nombreuses langues à faibles ressources, les textes religieux constituent une partie substantielle des données. La majorité de nos données ont été extraites de jw.org, un site Web accessible au public géré par une société religieuse. Cette source a également servi de base à des corpus multilingues antérieurs tels que JW300 (Agić et Vulić, 2019), et en partie, GloT-500 (Imani et al., 2023). Bien qu'explicitement religieux, les textes couvrent divers thèmes, notamment la famille, la communauté, la santé et la vie quotidienne, et offrent ainsi un échantillon lexicalement et thématiquement diversifié de la langue.

Les articles sont principalement des traductions d'une source en anglais. Dans notre cas, plus de 70 % des données proviennent de ce domaine, le reste étant constitué de documents gouvernementaux (par exemple, des textes juridiques tels que la constitution) et d'une petite quantité de contenu d'actualité.

Pour garantir la qualité des données, nous avons appliqué des étapes de prétraitement conformes aux bonnes pratiques pour l'entraînement des LLMs (Soldaini et al., 2024). Ceux-ci comprenaient le filtrage de la langue pour supprimer le contenu non kwanyama, la normalisation de l'encodage et l'exclusion du texte de mauvaise qualité ou bruité.

Pour le filtrage linguistique, nous avons fait une exception pour certains contenus en anglais où ils offraient une valeur linguistique. Par exemple, nous avons conservé des documents gouvernementaux parallèles en anglais et en kwanyama. Nous émettons l'hypothèse que ce contenu anglais soigneusement sélectionné pourrait aider à l'alignement interlingue et faciliter le transfert de connaissances sémantiques vers le Kwanyama.

Nous utilisons le tokeniseur par défaut de LLaMA-3 ; cependant, les tokeniseurs sous-mot entraînés sur des données multilingues fragmentent souvent de manière disproportionnée les langues peu dotées, ce qui entraîne des taux de tokenisation plus élevés et une qualité de représentation dégradée (Ahia et al., 2023 ; Zhang et al., 2022 ; Rust et al., 2021 ; Muller et al., 2021). Les travaux futurs pourraient explorer la tokenisation personnalisée pour le kwanyama.

## Configuration d'entraînement.

L'entraînement a été réalisé en utilisant la précision mixte (fp16) sur 4×GPU A40 avec un taux d'apprentissage maximal de 1e-5, en utilisant un programme de taux d'apprentissage cosinus et 2500 étapes d'échauffement. Nous avons observé une convergence stable pour toutes les tailles de modèles, comme le montre la Figure 2. Pour tout l'entraînement et l'expérimentation, nous avons utilisé la bibliothèque HuggingFace Transformers (Wolf et al., 2020), permettant la reproductibilité et le déploiement facile de nos modèles.

## Émissions de carbone.

Malgré la petite taille de notre jeu de données, l'entraînement de modèles de langage engendre encore des coûts environnementaux. Ainsi, conformément aux normes émergentes en matière de transparence, nous rapportons les heures GPU et les émissions estimées de CO<sub>2</sub> dans le Tableau 1. Nous avons appliqué une intensité carbone de 0,2 kgCO<sub>2</sub>e/kWh, représentative des émissions du réseau électrique de la région du serveur.

p03-01.png

Figure 2 : Courbes de perte d'entraînement pour les trois modèles OKALM. Toutes les tailles montrent une convergence stable malgré des données d'entraînement limitées.

p03-02.png

Tableau 1 : Estimation des émissions de carbone provenant de l'entraînement des modèles OKALM.

## 3. Jeu de données OKASENTIMENT

Nous passons maintenant à la création d'OKASENTIMENT, le premier jeu de données étiqueté par sentiment en kwanyama. L'analyse de sentiments en tant que tâche de TAL est techniquement mature et socialement résonnante. Des avis sur des produits au discours politique, il aide les machines à saisir non seulement ce qui a été dit, mais comment cela a été ressenti (Turney, 2002; Pang et al., 2002; Maas et al., 2011; Socher et al., 2013; Liu, 2015; Barbieri et al., 2020; Muhammad et al., 2023).

Dans le contexte du Kwanyama, l'analyse de sentiments peut aider à mettre en lumière la confiance, la réputation et l'expérience dans les relations de travail domestique. Les travailleurs domestiques tels que les bergers de chèvres, les nounous et les femmes de ménage vivent souvent dans les maisons de leurs employeurs. Ces relations peuvent aller bien ou mal. Pourtant, il n'existe aucun système formel de responsabilisation ou de partage de la réputation. Le recrutement repose encore sur le bouche à oreille ou sur des annonces radiophoniques ponctuelles. L’absence de mécanismes de rétroaction structurés peut mener à des occasions manquées, ou pire, à l’exploitation. Notre travail pourrait soutenir des outils futurs pour la rétroaction, le recrutement ou la construction de la confiance dans les réseaux de travail domestique.

À cette fin, nous introduisons OKASENTIMENT, le premier jeu de données étiqueté en sentiment en Kwanyama. Contrairement aux ressources de sentiment africaines antérieures qui se concentrent sur les média sociaux, OKASENTIMENT est ancré dans un domaine hors ligne, du monde réel : les avis sur les relations de travail domestique.

## 3.1. Conception du processus de révision

Nous avons recruté des étudiants participants des deux plus grandes universités publiques de Namibie, en tirant parti de leur maîtrise bilingue et de leurs liens communautaires. Les premières tentatives de collecte de critiques ouvertes ont conduit à une faible diversité lexicale et à un fort biais vers un sentiment positif. Pour atténuer cela, nous avons recommencé et adopté une stratégie d'annotation basée sur l'amorçage, inspirée par les travaux de TAL qui utilisent des invites structurées pour obtenir des données plus variées, telles que HotpotQA (Yang et al., 2018). L'incitation des participants avec une étiquette de sentiment, une polarité et un aspect—similaire à l'analyse de sentiments basée sur les aspects (Pontiki et al., 2014), mais ancrée dans le contexte socio-économique du travail domestique—a encouragé une génération de critiques plus spécifiques et réalistes.

En outre, les participants ont également été invités à attribuer un nom et un village à la personne examinée. Bien que nous ne leur ayons pas explicitement demandé de s'inspirer de leur expérience personnelle, beaucoup d'entre eux avaient probablement une connaissance des relations de travail domestique.

## Pipeline d'annotation.

Dans l'ensemble, le processus d'annotation impliquait les éléments suivants :

## Sélection des participants.

65 étudiants universitaires ont complété un test court évaluant la maîtrise de l'écriture en Kwanyama. 46 participants ont réussi la sélection par un coordinateur parlant couramment le kwanyama, et ont été approuvés pour une pleine participation.

## Contrôle de qualité.

Toutes les critiques soumises ont été inspectées manuellement par le coordinateur. Seules les soumissions d'un seul participant ont été exclues en raison de leur mauvaise qualité, ne contenant que quelques mots par avis. Alors que les participants ont été explicitement invités à utiliser le Kwanyama standard, certains ont utilisé le dialecte Ndonga, qui est étroitement lié et mutuellement intelligible avec le Kwanyama. Plutôt que d'exclure ces critiques, nous les avons conservées pour refléter la variation dialectale naturelle et les pratiques d'alternance codique courantes dans la région.

## Compensation.

La collecte de données a été réalisée sur une période d'un mois. Tous les contributeurs ont été rémunérés de manière équitable, et le coût total s'élevait à environ 2 500 USD.

## 3.2 Statistiques des ensembles de données

Le jeu de données final OKASENTIMENT contient : 1 127 avis avec un total de 19 927 tokens, avec une longueur moyenne d'avis de 18 mots et un maximum de 80 (Figure 3a).

Des statistiques détaillées sont présentées au tableau 2. Les 11 aspects annotés sont:

honnêteté, décence, propreté, gestion des enfants, cuisine, ponctualité, respect, paiement à temps, communication, fiabilité, et recommandation globale.

Malgré nos efforts, un léger biais subsiste en raison d'un faux départ initial et d'un arrêt précoce de la collecte de données en raison de contraintes budgétaires. Néanmoins, la distribution des étiquettes est proche de l'équilibre, permettant une analyse significative et un entraînement efficace du modèle.

p04-01.png

Tableau 2: Statistiques de l'ensemble de données OKASENTIMENT.

p04-02.png

Figure 3 : (a) : longueur des avis en mots. (b) : Top 20 des bigrammes les plus fréquents dans le jeu de données.

## 4. Qualité linguistique des avis

Avant d'évaluer les performances du modèle sur OKASENTIMENT, nous évaluons la qualité de la langue elle-même : est-elle naturelle, fluide et reconnaissable pour les locuteurs natifs ? De nombreux jeux de données à faibles ressources souffrent de problèmes de qualité des données, établir la validité linguistique est essentiel pour garantir que les modèles entraînés sur les données se généraliseront aux cas d'utilisation réels.

## 4.1. Scores de perplexité

La perplexité est une métrique standard pour estimer la capacité d'un modèle de langage à prédire un échantillon de texte, les valeurs plus faibles indiquant une plus grande fluidité et prévisibilité d'une séquence. Nous calculons la perplexité en utilisant LLaMA-3 8B, BLOOMZ (bloomz-7b1) (Muennighoff et al., 2022), un LLM multilingue entraîné sur 46 langues—y compris les langues africaines apparentées au Kwanyama, comme le swahili—et nos trois variantes OKALM (1B, 3B, 8B).

Nous évaluons la perplexité sur quatre domaines: 1) Un roman en Kwanyama (fiction) 2) Articles de presse (non-fiction journalistique) 3) La Bible (texte religieux traduit) 4) Les critiques OKASENTIMENT (notre jeu de données). Les trois premiers domaines sont inclus pour fournir une référence de comparaison, car ils contiennent du texte de haute qualité en Kwanyama. Les articles de presse proviennent d'un journal local publié après la date de coupure des données d'entraînement. La Bible fait probablement partie du corpus de prétraînement de nombreux LLMs, y compris LLaMA-3 et BLOOMZ.

p04-03.png

Figure 4 : Perplexité (plus faible est meilleure) de divers modèles de langage dans quatre domaines en kwanyama. Les modèles OKALM surpassent systématiquement les références LLaMA-3 non ajustés.

Comme le montre la figure 4, les modèles OKALM surpassent considérablement la ligne de base LLaMA-3 non ajustée dans tous les domaines. Bien qu'OKALM-8B atteigne la perplexité globale la plus faible, même le plus petit modèle (OKALM-1B) offre de forts gains par rapport aux modèles de base. La Bible montre la perplexité de base la plus faible, même sur les LLaMA-3 non ajustés, probablement en raison de sa présence dans le corpus de pré-entraînement de la plupart des LLM. BLOOMZ, malgré son entraînement multilingue, a produit des scores de perplexité dépassant 300 dans tous les domaines sauf la Bible. Cela est probablement dû au fait que, bien que les langues bantoues partagent un ancêtre commun, leurs formes modernes ont divergé tant au niveau du lexique que de la structure (Maho, 1999). Pour des raisons de lisibilité, les chiffres de BLOOMZ sont omis de la figure 4.

Dans l'ensemble, les réductions de perplexité dans notre jeu de données suggèrent que les avis sont fluides et naturels, et que les modèles OKALM capturent efficacement la langue kwanyama.

## 4.2. Composition lexicale

Comme autre dimension de notre analyse de la qualité de la langue, nous comparons la composition lexicale des avis OKASENTIMENT à celle des trois corpus de référence mentionnés ci-dessus. Nous calculons les distributions de fréquence des unigrammes pour chaque jeu de données et visualisons les résultats dans la Figure 5, qui montre les histogrammes de fréquence des tokens à travers les quatre jeux de données. Les distributions sont globalement similaires, avec une utilisation fréquente de mots fonctionnels courants en Kwanyama tels que kwa (était), na (avoir), et li (être). Sur l'ensemble des quatre jeux de données, les 10 tokens les plus fréquents représentent 24-28 % du jeu de données, tandis que les tokens restants entrent dans la catégorie « OTHER ».

La distribution réaliste des fréquences, similaire aux corpus de référence, est un autre indicateur que la langue dans OKASENTIMENT est représentative de l'usage naturel du Kwanyama.

p05-01.png

Figure 5 : Distributions de unigrammes à travers quatre corpus Kwanyama. Chaque barre montre la fréquence en pourcentage de chacun des 10 tokens les plus fréquents, les tokens restants étant regroupés sous "AUTRES". Toutes les distributions présentent une dominance typique des mots fonctionnels et des biais de fréquence similaires, soutenant la naturalité linguistique des critiques OKASENTIMENT.

p05-02.png

Tableau 3 : Exemples d'avis sélectionnés comme étant de haute qualité par un expert humain à partir du jeu de données OKASENTIMENT, avec leurs étiquettes de sentiment, de cible et d'aspect.

## 4.3. Évaluation par des experts humains

Pour compléter nos évaluations automatiques de la qualité de la langue, nous avons fait appel à un linguiste kwanyama, auteur d'une grammaire de la langue, pour évaluer l'ensemble de test OKASENTIMENT (§3).

L'expert a été invité à attribuer des étiquettes de sentiment aux 300 avis de test, et à fournir des commentaires qualitatifs sur la fluidité et l'expressivité de la langue utilisée dans les avis. L'expert a obtenu un accord de 90,33 % avec les étiquettes de référence, démontrant que la tâche est réalisable pour les locuteurs natifs fluents. Parmi les 29 désaccords, 22 étaient des cas où des critiques neutres ont été mal classées comme positives ou négatives. Après inspection, celles-ci étaient souvent dues à la difficulté d'écrire une critique vraiment neutre.

Au-delà de l'étiquetage, l'expert a salué la qualité globale des avis. Il a souligné l'utilisation d'idiomes et de proverbes avec une sagesse ancrée dans la région, et dans un cas, une référence biblique a été utilisée. Au total, 38 avis ont été notés par l'expert comme étant remarquables sur le plan linguistique ou social. Des exemples d'avis mis en évidence par l'expert sont présentés dans le tableau 3.

Pour évaluer davantage la cohérence des étiquettes, un second annotateur humain a étiqueté indépendamment un sous-ensemble des avis. La concordance inter-juges, mesurée par le κ de Cohen, était de 0,73, indiquant un accord substantiel (Cohen, 1960), montrant que les étiquettes de sentiment sont fiables et cohérentes entre différents annotateurs.

## 4.4. Résumé de la qualité linguistique

Ensemble, la faible perplexité, les distributions lexicales réalistes et la validation par des experts confirment que les avis OKASENTIMENT sont représentatifs du kwanyama naturel et contemporain.

## 5. Étude et analyse expérimentales

Comment les modèles modernes de TAL se comportent-ils en analyse de sentiments en Kwanyama ? Nous évaluons un ensemble diversifié de modèles sur OKASENTIMENT, allant des petits apprenants supervisés, des transformeurs pré-entraînés multilingues de type encodeur uniquement, des LLMs propriétaires, et une référence simple basée sur des caractéristiques discrètes, résumés dans le Tableau 4, comme suit :

1. Ajustement fin supervisé : Nous réglons finement sept modèles transformeurs en utilisant la partie d'entraînement d'OKASENTIMENT. Ceux-ci incluent : Nos trois variantes OKALM personnalisées (1B, 3B, 8B) ; et quatre transformeurs multilingues à encodeur seul : AfroXLM-R (Alabi et al., 2022), AfriBERTa (Ogueji et al., 2021), XLM-R Large (Conneau et al., 2020), et mBERT (Devlin et al., 2019), tous couramment utilisés dans les bancs d'essai de TAL africain.

p06-01.png

Tableau 4 : Modèles évalués sur OKASENTIMENT. Les LLM interrogés par invite ont été accessibles via des API payantes.

2. LLM interrogés par invite : Les modèles de langage commerciaux, disponibles via des API (payantes) ont été largement présentés comme ayant des capacités multilingues (Ahuja et al., 2023; Kasai et al., 2023; Lai et al., 2023). ChatGPT, par exemple, couvrirait plus de 90 langues (Ahuja et al., 2023). Nous évaluons donc six LLMs commerciaux : Gemini 2.0 (Anil et al., 2023), Claude 3 (Anthropic, 2025), DeepSeek-V3 (DeepSeek-AI, 2024), GPT-4o (OpenAI, 2023), GPT-3.5 (Brown et al., 2020), et Mistral-Large (Mistral-AI, 2024). Nous avons effectué les requêtes dans un cadre zero-shot, car des expériences préliminaires avec 3 et 5 exemples utilisant des classes de sentiment équilibrées n'ont donné aucune amélioration mesurable, nous nous concentrons donc sur l'évaluation zero-shot.

3. Référence discrète : En tant que banc d'essai non neuronal, et pour l'interprétabilité, nous incluons un classifieur de régression logistique (Cox, 1958) entraîné sur des caractéristiques TF-IDF sur des n-grammes de mots (n=1–3). Il s'agit d'une base de référence standard dans les premières études de classification du sentiment.

## 5.1. Résultats principaux de la classification de sentiment

La figure 6 présente l'exactitude globale de la classification des sentiments pour tous les modèles sur l'ensemble de test mis de côté. Nous formulons les principales observations suivantes :

## Les modèles supervisés surpassent les LLM interrogés par invite.

Les modèles transformeurs ajustés surpassent significativement les LLM propriétaires accessibles via invite. AfroXLM-R et AfriBERTa atteignent tous deux la performance la plus élevée à 76,67 %, en accord avec les preuves antérieures de leur force sur les langues africaines (Dione et al., 2023). Cela souligne la valeur de l'adaptation supervisée, même sur des jeux de données modestes, lorsque le modèle a une exposition préalable à des langues typologiquement ou lexicalement similaires.

## Les caractéristiques discrètes sont compétitives.

De manière surprenante, le modèle de régression logistique entraîné sur des n-grammes atteint une exactitude de 74 %, se rapprochant presque des meilleurs transformeurs ajustés finement. Cela suggère que de nombreuses critiques contiennent des marqueurs de polarité identifiables. Cependant, ce modèle est moins robuste sur les avis plus longs avec des indicateurs de sentiment plus subtils tels que la négation ou le sarcasme, qui sont mieux capturés par des représentations contextuelles profondes.

## Effets de mise à l'échelle OKALM.

Parmi nos modèles, OKALM-8B atteint 70%, surpassant OKALM-3B (62%) et OKALM-1B (55%). Ces résultats s'alignent sur nos tendances de perplexité (§4) et reflètent les schémas des travaux antérieurs sur les variantes de LLaMA adaptées à des domaines (Etxaniz et al., 2024), où les modèles plus grands surpassent généralement les plus petits, un cas rarement bien étudié dans la littérature sur les lois d'échelle standard (Kaplan et al., 2020 ; Hoffmann et al., 2022). Bien que les modèles OKALM soient à la traîne par rapport aux modèles multilingues plus performants, leurs performances confirment la faisabilité de la modélisation du langage et de l'ajustement fin dans des contextes fortement contraints. Cependant, les modèles OKALM surpassent toujours les LLM interrogés par invite, ce dont nous discutons ci-après.

## Les LLM interrogés par invite donnent de mauvaises performances.

Gemini 2.0 et Claude 3 obtiennent les meilleures performances dans ce groupe, avec une exactitude de 64,33% et 61,67%, respectivement. Cependant, les autres modèles ont des performances significativement inférieures : GPT-4o, DeepSeek-V3 et GPT-3.5 tombent tous en dessous de 47 %, et Mistral-Large a un niveau de performance aléatoire (33,33 %).

Nous avons analysé les prédictions du modèle à l'aide d'une matrice de confusion, qui a révélé que GPT-3.5 et Mistral-Large sont biaisés vers les étiquettes négatives. En revanche, Gemini et Claude produisent des prédictions plus équilibrées et semblent présenter un ancrage partiel dans la sémantique lexicale du Kwanyama, une observation étayée par une analyse plus approfondie dans la section §4.

p07-01.png

Figure 6 : Exactitude de la classification de sentiment sur OKASENTIMENT. LR est une référence de régression logistique entraînée sur des n-grammes. Random est une référence au niveau du hasard. La performance humaine provient d'un linguiste expert.

p07-02.png

Tableau 5 : Principales caractéristiques lexicales sélectionnées pour chaque classe de sentiment, basées sur les poids de la régression logistique, présentées sous leur forme originale en Kwanyama (traductions en anglais entre parenthèses).

## Un écart avec la performance humaine demeure.

Même les modèles les plus performants sont loin d'atteindre les 90,33 % d'exactitude réalisés par un expert humain sur le même ensemble de test (§4). Il s'agit d'une opportunité. Tout comme les bancs d'essai tels que SuperGLUE (Wang et al., 2019), MMLU (Hendrycks et al., 2021), et BIG Bench (bench authors, 2023) ont stimulé les progrès en TAL général, nous voyons OKASENTIMENT jouer un rôle parallèle pour le Kwanyama : un défi qui stimule à la fois le développement des modèles et l'innovation en matière d'évaluation.

## 5.2. Analyse de la performance du modèle

## Analyse des erreurs.

Nous examinons les erreurs de l'un des meilleurs modèles (AfroXLM-R). La classe positive a présenté le taux d'erreur le plus élevé (27 %), principalement confondue avec la classe négative. La classe neutre a suivi (23%), avec un penchant vers le négatif. Les exemples négatifs ont eu le taux d'erreur le plus bas (20 %).

Les sources communes d'erreur incluent la variation dialectale provenant du dialecte Ndonga, et la mauvaise classification du sentiment clairement exprimé. De nombreuses erreurs sont survenues sur des exemples non ambigus (par exemple, ceux qu'un expert humain a bien classés), suggérant que les modèles ont encore du mal avec les indices de polarité de base et nécessitent un ancrage lexical plus fort en Kwanyama.

## Analyse des caractéristiques discrètes.

Nous examinons les 20 premiers n-grammes prédictifs du modèle de régression logistique. Des termes comme « indigne de confiance », « sale » et « dur » sont des indicateurs forts de sentiment négatif. Les caractéristiques pour les classes positives et neutres étaient également cohérentes sur le plan sémantique, comme indiqué dans le (Tableau 5), renforçant davantage la validité du jeu de données.

p07-03.png

Figure 7 : La distribution POS des mots dans notre lexique bilingue anglais-kwanyama.

## Ancrage lexical dans les LLMs interrogés par invite.

Pour tester si les LLMs interrogés par invite comprennent réellement le kwanyama ou s'ils devinent simplement le sentiment, nous leur avons demandé de traduire 1 000 mots anglais tels que « book », « man » et « milk » en kwanyama. Nous avons sélectionné ce lexique bilingue pour couvrir une gamme de catégories grammaticales (POS) et de domaines sémantiques, y compris les noms communs, les verbes, les adjectifs et les mots fonctionnels. La distribution des POS des mots dans notre lexique bilingue anglais-kwanyama est présentée dans la Figure 7.

Nous avons recueilli ces mots à partir de ressources hors ligne existantes, spécifiquement, un dictionnaire de l'ère missionnaire (Tobias et Turvey, 1954).

p08-01.png

Figure 8 : Scores chrF des LLMs interrogés par invite sur la tâche de traduction de mots OKALEXICON anglais-kwanyama.

p08-02.png

Figure 9 : Corrélation entre les scores chrF de la tâche de traduction de mots et l'exactitude de la classification de sentiment sur OKASENTIMENT.

À l'exception de Claude et Gemini, la plupart des LLM ont répondu par ce qui semblait être une supposition, une hallucination ou un mot d'une langue africaine aléatoire. Nous avons évalué les sorties en utilisant chrF (Popović, 2015), une métrique au niveau des caractères qui capture le chevauchement partiel des mots, car le Kwanyama est une langue agglutinante avec une morphologie complexe, et ainsi chrF est plus indulgent que la correspondance exacte.

Comme le montre la figure 8, les LLM les plus performants sur le sentiment, Claude et Gemini, obtiennent également les scores les plus élevés en chrF. Nous observons une forte corrélation (r de Pearson = 0,78) entre le chrF et l’exactitude du sentiment (Figure 9), ce qui suggère que la compétence lexicale est un goulot d’étranglement. Cela s'aligne sur les premières approches d'analyse de sentiments, qui reposaient souvent sur des lexiques de mots positifs et négatifs (Liu, 2015). Les LLM de pointe pourraient également bénéficier d'un ancrage plus solide dans le vocabulaire Kwanyama.

## 6. Travaux connexes

Notre travail construit des ressources d'analyse de sentiments et des modèles de langage, étendant ces avancées à une langue largement absente du TAL, le kwanyama. Nous discutons des travaux connexes dans deux domaines : l'analyse de sentiments dans les langues africaines, et l'adaptation de modèles pré-entraînés avec de petits corpus.

## Analyse de sentiments dans les langues africaines.

La plupart des jeux de données d'analyse de sentiments antérieurs pour les langues africaines sont tirés des réseaux sociaux, principalement de Twitter, et manquent d'ancrage dans un domaine (El Abdouli et al., 2017; Moudjari et al., 2020; Yimam et al., 2020; Martin et al., 2021). Les efforts multilingues plus importants tels que NaijaSenti (Muhammad et al., 2022) et AfriSenti (Muhammad et al., 2023) sont également basés sur les médias sociaux, et bien que plus larges en termes de couverture, ces efforts favorisent encore les langues africaines mieux dotées. En revanche, OKASENTIMENT est construit pour une langue auparavant non représentée et sans ressources, avec des critiques centrées sur le travail domestique, un domaine hors ligne, socio-économiquement enraciné et d'une grande pertinence locale.

Bien que modeste en taille, OKASENTIMENT se compare favorablement aux premiers benchmarks de sentiment anglais, tels que l'ensemble de données de critiques de films de Pang et al. (2002), qui contient 752 critiques négatives et 1 301 critiques positives. À mesure qu'OKALM continue d'évoluer, nous anticipons qu'il supportera l'apprentissage few-shot (Brown et al., 2020) pour le sentiment et au-delà.

## Adaptation de modèles pré-entraînés avec de petits corpus.

Nous effectuons un pré-entraînement continu des modèles LLaMA-3 en utilisant des mises à jour complètes des paramètres sur un corpus à petite échelle. Bien que des travaux futurs puissent explorer des techniques de réglage fin efficaces en termes de paramètres, telles que des méthodes basées sur des adaptateurs (Houlsby et al., 2019; Pfeiffer et al., 2020, 2021) ou LoRA (Hu et al., 2022), des résultats récents suggèrent que le pré-entraînement continu reste la meilleure option sous des contraintes de données extrêmes, comme l’ont démontré Ebrahimi et Kann (2021) qui ont montré de fortes améliorations par rapport à XLM-R (Conneau et al., 2020) en utilisant uniquement le texte du Nouveau Testament dans plus de 1600 langues. Ces informations éclairent directement notre approche.

## 7. Conclusion

Nous avons présenté pour le kwanyama les premiers : 1) jeu de données d'analyse de sentiments, et 2) modèles de langage ouverts. Ces ressources commencent à combler l'absence d'outils de TAL pour une communauté de plus d'un million de locuteurs. Au-delà des résultats techniques, nous avons mis l’accent sur des pratiques éthiques et transparentes, notamment la rémunération équitable des contributeurs et la déclaration des émissions de carbone. Nous espérons que notre travail ne catalyse pas seulement la recherche en TAL pour le Kwanyama, mais inspire également des travaux sur des langues dans une situation similaire.

## 8. Références bibliographiques

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Orevaoghene Ahia, Sachin Kumar, Hila Gonen, Jungo Kasai, David Mortensen, Noah Smith, and Yulia Tsvetkov. 2023. Do all languages cost the same? tokenization in the era of commercial language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 9904–9923, Singapore. Association for Computational Linguistics.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2023. MEGA: Multilingual evaluation of generative AI. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4232–4267, Singapore. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M. Dai, Anja Hauth, Katie Millican, David Silver, Slav Petrov, Melvin Johnson, Ioannis Antonoglou, Julian Schrittwieser, Amelia Glaese, Jilin Chen, Emily Pitler, Timothy P. Lillicrap, Angeliki Lazaridou, Orhan Firat, James Molloy, Michael Isard, Paul Ronald Barham, Tom Hennigan, Benjamin Lee, Fabio Viola, Malcolm Reynolds, Yuanzhong Xu, Ryan Doherty, Eli Collins, Clemens Meyer, Eliza Rutherford, Erica Moreira, Kareem Ayoub, Megha Goel, George Tucker, Enrique Piqueras, Maxim Krikun, Iain Barr, Nikolay Savinov, Ivo Danihelka, Becca Roelofs, Anaïs White, Anders Andreassen, Tamara von Glehn, Lakshman Yagati, Mehran Kazemi, Lucas Gonzalez, Misha Khalman, Jakub Sygnowski, and et al. 2023. Gemini: A family of highly capable multimodal models. CoRR, abs/2312.11805.

Anthropic. 2025. Claude opus 4-5. https://www.anthropic.com/.

Francesco Barbieri, Jose Camacho-Collados, Luis Espinosa Anke, and Leonardo Neves. 2020. TweetEval: Unified benchmark and comparative evaluation for tweet classification. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1644–1650, Online. Association for Computational Linguistics.

BIG bench authors. 2023. Beyond the imitation game: Quantifying and extrapolating the capabilities of language models. Transactions on Machine Learning Research.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems 33: Annual Conference on Neural Information Processing Systems 2020, NeurIPS 2020, December 6-12, 2020, virtual.

Namibia Statistics Agency Census. 2023. 2023 population and housing census main report.

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

David R Cox. 1958. The regression analysis of binary sequences. Journal of the Royal Statistical Society Series B: Statistical Methodology, 20(2):215–232.

DeepSeek-AI. 2024. Deepseek-v3 technical report.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, et al. 2024. The llama 3 herd of models.

Abteen Ebrahimi and Katharina Kann. 2021. How to adapt your pretrained multilingual model to 1600 languages. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4555–4567, Online. Association for Computational Linguistics.

Abdeljalil El Abdouli, Larbi Hassouni, and Houda Anoun. 2017. Sentiment analysis of moroccan tweets using naive bayes algorithm. International Journal of Computer Science and Information Security (IJCSIS), 15(12):191–200.

Julen Etxaniz, Oscar Sainz, Naiara Perez, Itziar Aldabe, German Rigau, Eneko Agirre, Aitor Ormazabal, Mikel Artetxe, and Aitor Soroa. 2024. Latxa: An open language model and evaluation suite for Basque. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14952–14972, Bangkok, Thailand. Association for Computational Linguistics.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Malcolm Guthrie. 1935. Lingala grammar and dictionary. (Lingala).

Malcolm Guthrie. 1967. Comparative bantu. an introduction to comparative linguistics and the prehistory of the bantu languages.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for nlp. In International conference on machine learning, pages 2790–2799. PMLR.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. Lora: Low-rank adaptation of large language models. In ICLR.

Ayyoob Imani, Peiqin Lin, Amir Hossein Kargaran, Silvia Severini, Masoud Jalili Sabet, Nora Kassner, Chunlan Ma, Helmut Schmid, André Martins, François Yvon, and Hinrich Schütze. 2023.

Glot500: Scaling multilingual corpora and language models to 500 languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1082–1117, Toronto, Canada. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. arXiv preprint arXiv:2001.08361.

Jungo Kasai, Yuhei Kasai, Keisuke Sakaguchi, Yutaro Yamada, and Dragomir Radev. 2023. Evaluating gpt-4 and chatgpt on japanese medical licensing examinations. arXiv preprint arXiv:2303.18027.

Viet Dac Lai, Nghia Trung Ngo, Amir Pouran Ben Veyseh, Hieu Man, Franck Dernoncourt, Trung Bui, and Thien Huu Nguyen. 2023. Chatgpt beyond english: Towards a comprehensive evaluation of large language models in multilingual learning. arXiv preprint arXiv:2304.05613.

Bing Liu. 2015. Sentiment Analysis: Mining Opinions, Sentiments, and Emotions. Cambridge University Press.

Andrew L. Maas, Raymond E. Daly, Peter T. Pham, Dan Huang, Andrew Y. Ng, and Christopher Potts. 2011. Learning word vectors for sentiment analysis. In Proceedings of the 49th Annual Meeting of the Association for Computational Linguistics: Human Language Technologies, pages 142–150, Portland, Oregon, USA. Association for Computational Linguistics.

Jouni Filip Maho. 1999. A Comparative Study of Bantu Noun Classes, volume 13 of Orientalia et Africana Gothoburgensia. Acta Universitatis Gothoburgensis, Göteborg. Doctoral dissertation, University of Gothenburg, November 1999.

Gati L Martin, Medard E Mswahili, and Young-Seob Jeong. 2021. Sentiment classification in swahili language using multilingual bert. arXiv preprint arXiv:2104.09006.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient estimation of word representations in vector space. arXiv preprint arXiv:1301.3781.

Mistral-AI. 2024. Mistral large. https://mistral.ai/news/mistral-large.

Leila Moudjari, Karima Akli-Astouati, and Farah Benamara. 2020. An Algerian corpus and an annotation platform for opinion and emotion analysis. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 1202–1210, Marseille, France. European Language Resources Association.

Niklas Muennighoff, Alexander Rush, Boaz Barak, Teven Le Scao, Nouamane Tazi, Aleksandra Piktus, Sampo Pyysalo, Thomas Wolf, and Colin A Raffel. 2023. Scaling data-constrained language models. Advances in Neural Information Processing Systems, 36:50358–50376.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Crosslingual generalization through multitask finetuning. arXiv preprint arXiv:2211.01786.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Alipio Jorge, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Stephen Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

OpenAI. 2023. GPT-4 technical report. CoRR, abs/2303.08774.

Bo Pang, Lillian Lee, and Shivakumar Vaithyanathan. 2002. Thumbs up? sentiment classification using machine learning techniques. In Proceedings of the 2002 Conference on Empirical Methods in Natural Language Processing (EMNLP 2002), pages 79–86. Association for Computational Linguistics.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. 2018. Deep contextualized word representations. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 2227–2237, New Orleans, Louisiana. Association for Computational Linguistics.

Jonas Pfeiffer, Aishwarya Kamath, Andreas Rücklé, Kyunghyun Cho, and Iryna Gurevych. 2021. AdapterFusion: Non-destructive task composition for transfer learning. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 487–503, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Maria Pontiki, Dimitris Galanis, John Pavlopoulos, Harris Papageorgiou, Ion Androutsopoulos, and Suresh Manandhar. 2014. SemEval-2014 task 4: Aspect based sentiment analysis. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 27–35, Dublin, Ireland. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Phillip Rust, Jonas Pfeiffer, Ivan Vulić, Sebastian Ruder, and Iryna Gurevych. 2021. How good is your tokenizer? on the monolingual performance of multilingual language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 3118–3135, Online. Association for Computational Linguistics.

Richard Socher, Alex Perelygin, Jean Wu, Jason Chuang, Christopher D Manning, Andrew Y Ng, and Christopher Potts. 2013. Recursive deep models for semantic compositionality over a sentiment treebank. In Proceedings of the 2013 conference on empirical methods in natural language processing, pages 1631–1642.

Luca Soldaini, Rodney Kinney, Akshita Bhagia, Dustin Schwenk, David Atkinson, Russell Authur, Ben Bogin, Khyathi Chandu, Jennifer Dumas, Yanai Elazar, Valentin Hofmann, Ananya Jha, Sachin Kumar, Li Lucy, Xinxi Lyu, Nathan Lambert, Ian Magnusson, Jacob Morrison, Niklas Muennighoff, Aakanksha Naik, Crystal Nam, Matthew Peters, Abhilasha Ravichander, Kyle Richardson, Zejiang Shen, Emma Strubell, Nishant Subramani, Oyvind Tafjord, Evan Walsh, Luke Zettlemoyer, Noah Smith, Hannaneh Hajishirzi, Iz Beltagy, Dirk Groeneveld, Jesse Dodge, and Kyle Lo. 2024. Dolma: an open corpus of three trillion tokens for language model pretraining research. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15725–15788, Bangkok, Thailand. Association for Computational Linguistics.

George Wolfe Robert Tobias and Basil HC Turvey. 1954. English-kwanyama dictionary. Witswatersrand University Press.

Peter Turney. 2002. Thumbs up or thumbs down? semantic orientation applied to unsupervised classification of reviews. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 417–424, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Advances in neural information processing systems, 30.

Alex Wang, Yada Pruksachatkun, Nikita Nangia, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel Bowman. 2019. Superglue: A stickier benchmark for general-purpose language understanding systems. Advances in neural information processing systems, 32.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander Rush. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Zhilin Yang, Peng Qi, Saizheng Zhang, Yoshua Bengio, William Cohen, Ruslan Salakhutdinov, and Christopher D. Manning. 2018. HotpotQA: A dataset for diverse, explainable multi-hop question answering. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2369–2380, Brussels, Belgium. Association for Computational Linguistics.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring Amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Shiyue Zhang, Vishrav Chaudhary, Naman Goyal, James Cross, Guillaume Wenzek, Mohit Bansal, and Francisco Guzman. 2022. How robust is neural machine translation to language imbalance in multilingual tokenizer training? In Proceedings of the 15th biennial conference of the Association for Machine Translation in the Americas (Volume 1: Research Track), pages 97–116, Orlando, USA. Association for Machine Translation in the Americas.
