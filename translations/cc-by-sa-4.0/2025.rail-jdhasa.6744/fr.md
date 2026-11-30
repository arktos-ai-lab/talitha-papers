> Machine translation (fr) of "Traditional Readability Approaches in Sesotho and isiZulu: A (First) Overview" by Johannes Sibeko, Mthuli Buthelezi, https://upjournals.up.ac.za/index.php/dhasa/article/view/6744, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Approches traditionnelles de la lisibilité du sesotho et de l'isiZulu : un (premier) aperçu

Johannes Sibeko, Mthuli Buthelezi

**Affiliations**  
Johannes Sibeko  
Nelson Mandela University  
Gqeberha, South Africa  
Mthuli Buthelezi  
University of Kwa-Zulu Natal  
Mazisi Kunene Road, eThekwini, South Africa  
  


## Résumé

Cet article présente un aperçu conceptuel des mesures de lisibilité traditionnelles adaptées à deux langues autochtones d'Afrique du Sud, l'isiZulu et le Sesotho, qui diffèrent orthographiquement avec des systèmes d'écriture conjonctifs et disjonctifs, respectivement. Les deux langues sont peu dotées en ressources, manquant de corpus étendus, de lexiques et de modèles pré-entraînés nécessaires pour l'évaluation automatique de la lisibilité. En examinant de manière critique ces adaptations, nous mettons en évidence les défis liés à l’application de métriques basées sur l’anglais à des langues africaines morphologiquement complexes et soulignons la nécessité de ressources numériques spécifiques à la langue qui reflètent les structures linguistiques locales. Notre travail s'inscrit dans le cadre des efforts en cours pour développer et améliorer les ressources linguistiques pour les langues indigènes africaines sous-dotées en ressources, soutenant ainsi leur présence et leur accessibilité évolutives à l'ère numérique, y compris les contextes façonnés par les grands modèles de langage.

## 1 Introduction

La maîtrise de la lecture reste un défi persistant en Afrique australe. Bien que des recherches récentes aient examiné des facteurs contributifs communs tels que la formation insuffisante des enseignants et diverses difficultés d'apprentissage, il reste une lacune notable dans la littérature concernant les types de textes prescrits aux apprenants et la manière dont ces textes influencent le développement de la lecture (Sibeko, 2024a). C'est-à-dire que la lisibilité des textes, la facilité avec laquelle les textes peuvent être lus (Dahl, 2004, 2009), a reçu une attention limitée, en particulier dans les langues indigènes à faibles ressources telles que celles de l'Afrique australe.

Cet article examine les recherches existantes sur la lisibilité en sesotho et en isiZulu, qui restent considérablement sous-dotées en ressources dans le domaine des langues numériques (Roux et Bosch, 2019). C'est-à-dire qu'en termes de traitement automatique des langues (TAL), le sesotho et l'isiZulu sont considérés comme des langues à ressources rares (Mahloane et Trausan-Matu, 2015; Moors et al., 2018; Wills et al., 2020), en particulier lorsqu'ils sont évalués par rapport à la disponibilité de modèles pré-entraînés, de ressources linguistiques de base, de corpus et de données d'entraînement nécessaires à l'automatisation des tâches (Marivate et al., 2020), telles que l'analyse de la lisibilité du texte (Cucu et al., 2014; Magueresse et al., 2020; Bansal et al., 2021; Zupon et al., 2021).

Avant que des mesures de lisibilité ne soient développées pour des langues africaines australes spécifiques, les études dans le contexte sud-africain s'appuyaient largement sur des formules anglaises traditionnelles (voir Grabar et al. (2014), Joubert et Githinji (2014), Sibanda (2014), Buthelezi (2017a), Leopeng (2019), De Wet (2021)). Ces formules sont calibrées pour le système éducatif américain, limitant leur pertinence pour les contextes locaux. Bargate (2012) a tenté d'aligner ces métriques avec les niveaux de classe sud-africains, mais uniquement en anglais, car aucun outil comparable n'existait pour les langues indigènes à l'époque. L'émergence de mesures de lisibilité pour des langues comme le sesotho et l'isiZulu ouvre de nouvelles possibilités pour une évaluation de la lisibilité adaptée au contexte.

L'adaptation des mesures de lisibilité pour les langues à faibles ressources repose sur le principe que ces mesures doivent être différentes de celles mises au point pour les langues à ressources élevées. Cependant, il existe peu de recherches comparatives sur le fonctionnement de ces métriques à travers différentes langues indigènes d'Afrique australe. Cet article aborde cette lacune en examinant l'application des mesures de lisibilité traditionnelles en sesotho et isiZulu, en demandant si la lisibilité peut être évaluée de la même manière dans ces langues typologiquement et orthographiquement distinctes.

Nous nous concentrons sur Sesotho et isiZulu parce que, à notre connaissance, ce sont les seules langues bantoues sud-africaines avec des mesures de lisibilité existantes. Ils représentent également des langues orthographiquement et structurellement distinctes, le sesotho étant disjonctif et l'isiZulu conjonctif. Ces caractéristiques posent des défis pour l'application des formules de lisibilité basées sur l'anglais et soulignent la nécessité d'adaptations spécifiques à la langue adaptées aux contextes linguistiques africains.

Le reste de ce document est structuré comme suit : La section 2 passe en revue la littérature connexe pour contextualiser notre discussion. La section 3 examine les propriétés textuelles du sesotho qui influencent l'applicabilité des mesures traditionnelles de lisibilité, tandis que la section 4 considère des propriétés comparables dans l'isiZulu. La section 5 de cet article élabore sur les caractéristiques de niveau de surface à la fois de l'isiZulu et du Sesotho. La section 6 synthétise ces idées, en soulignant les principales différences dans le développement des mesures de lisibilité entre les deux langues. Enfin, la section 7 conclut l'article en résumant les résultats de notre analyse comparative.

## 2 Littérature associée

En général, la lisibilité peut être abordée soit sous un angle relatif, soit sous un angle absolu. L'approche relative, comme on le voit dans Bunch et al. (2014) et Collins-Thompson (2014), encadre la lisibilité en termes de difficulté de lecture et de texte, la compréhension variant selon le lecteur. Dans cette vue, la lisibilité dépend de la façon dont un lecteur spécifique comprend un texte donné. D'autre part, l'approche absolue quantifie les caractéristiques linguistiques pour estimer la lisibilité indépendamment des lecteurs individuels. En général, les mesures objectives modernes combinent les formules traditionnelles de lisibilité avec des caractéristiques textuelles plus nuancées (Daelemans et al., 2017).

Auparavant, les chercheurs ont utilisé diverses méthodes pour étudier la lisibilité du texte, y compris les mesures de lisibilité traditionnelles (Kondru, 2006; Feng, 2010; Janan, 2011; Bendová, 2021), l’apprentissage automatique (Sjöholm, 2012; Andova, 2017), le traitement du langage naturel (Gonzalez-Dios, 2016), l’apprentissage profond (Alkaldi, 2022) et le suivi oculaire (Newbold, 2013). Bien que nous les spécifions dans cet article, nous reconnaissons que la plupart de ces méthodes se chevauchent car elles utilisent une forme d'apprentissage automatique. Globalement, ces projets de recherche ont apporté des contributions significatives à la recherche sur la lisibilité des textes. Pour autant que nous sachions, pour cet article, il y a peu de recours à ces méthodes pour élaborer des mesures de lisibilité pour les langues officielles autochtones d’Afrique du Sud. Ainsi, nous discutons des mesures de lisibilité traditionnelles pour Sesotho et isiZulu qui sont adaptées des mesures de lisibilité anglaises.

Nous avons connaissance des mesures de lisibilité développées pour l'afrikaans (voir van Rooyen (1986), Jansen et al. (2017) et Du Plessis et Vos (2022)). Notez que l'Afrikaans VivA-Leesbaarheidsindeks' accessible à https://viva-afrikaans.org/afdelings/tegnologie présente peut-être la seule plate-forme en ligne ou basée sur le Web pour mesurer la lisibilité des textes en afrikaans ou dans toute autre langue officielle non anglaise d'Afrique du Sud. Le portail inclut l'étude de Combrink (1992), qui est décrite en détail par McDermid (2007) et Jansen et coll. (2017). Il inclut également les formules de Flesch Reading Ease et de Flesh-Kincaid Grade Level pour l'anglais.

Dans leur étude sur la lisibilité des textes médicaux traduits en isiXhosa, en afrikaans et en anglais, Leopeng (2019) a utilisé la formule du Læsbarhetsindex (LIX), en partant de l'hypothèse - partagée par Naveed (2024, 1750) - que l'absence de constantes spécifiques à la langue dans la formule la rend applicable à la fois à l'anglais et aux langues étrangères, telles que nos langues indigènes. Cette hypothèse, cependant, risque de négliger les caractéristiques structurelles et orthographiques uniques des langues individuelles. C'est-à-dire que la simplicité et la facilité d'application perçues de la formule LIX ne garantissent pas sa validité dans des langues typologiquement diverses. En effet, la généralisabilité des mesures de lisibilité traditionnelles et plus avancées doit être étayée empiriquement plutôt que prise pour acquise. Par exemple, l’importance d’adapter les approches méthodologiques aux conditions linguistiques et aux ressources de langues spécifiques est clairement illustrée dans les travaux de Grabar et al. (2014). Leur étude interlingue de la compréhension de la terminologie médicale en français et en isiXhosa met en évidence un contraste frappant dans la sophistication méthodologique. C’est-à-dire que si le français a bénéficié d’approches plus complexes et riches en ressources, isiXhosa a été limité à des méthodes plus basiques en raison de contraintes dans les ressources linguistiques.

## 3 Lisibilité et système d'écriture disjonctif

Malgré une large utilisation, une récente évaluation du kit de ressources linguistiques de base du sesotho (BLARK) a révélé une grave pénurie de ressources linguistiques numériques, confirmant sa classification comme langue à faibles ressources (Roux et Bosch, 2019; Sibeko et Setaka, 2022). Malheureusement, ce manque de ressources linguistiques fondamentales limite l'utilisation de mesures de lisibilité plus avancées qui vont au-delà des caractéristiques de surface.

Bien que le développement des métriques de lisibilité du sesotho soit détaillé ailleurs (voir Sibeko (2024b) et Sibeko et van Zaanen (2024a)), la discussion qui y est menée n'est pas contextualisée dans la discussion du système d'écriture du sesotho ou d'autres langues d'Afrique australe.

Le sesotho utilise une orthographe principalement disjonctive, dans laquelle les mots et les morphèmes sont écrits séparément. Cela a des implications importantes pour la lisibilité, car la segmentation des mots affecte à la fois l'analyse syntaxique visuelle et l'interprétation syntaxique. Un bref aperçu du système d'écriture du sesotho est nécessaire pour mettre en évidence comment la complexité du texte, la longueur des mots et la structure des phrases influencent les mesures de lisibilité.

Le sesotho s'écrit selon deux orthographes largement reconnues, généralement associées aux pays dans lesquels elles sont principalement utilisées. On les a désignées comme l'orthographe sesotho du Lesotho (LS) et l'orthographe sesotho d'Afrique du Sud (SAS) (Mohasi et Mashao, 2005 ; Motjope-Mokhali et al., 2020). Bien qu'il existe peu de littérature sur le sesotho zimbabwéen, des études ont identifié au moins des différences mineures entre les variantes du Lesotho et d'Afrique du Sud en termes d'orthographe (Eldredge, 2002 ; Makutoane, 2022), de vocabulaire (Motjope-Mokhali et al., 2020) et de syntaxe (Sekere, 2004). En outre, le Lesotho et l’Afrique du Sud maintiennent chacun des conventions d’orthographe distinctes pour le sesotho (Matlosa, 2017; Bardill et Cobbe, 2019).

De plus, Sibeko et van Zaanen (2024a) accordent une attention particulière aux semi-voyelles : (w et y), à la consonne latérale : (l), à la glide : (ɡ), et telles qu'utilisées dans l'orthographe SAS (Demuth, 2007 ; Nkolola-Wakumelol et al., 2012 ; Anghelescu, 2016 ; Chokoe, 2020). L'orthographe SAS a été privilégiée dans le développement des mesures de lisibilité pour le sesotho. Il est donc important de noter ces différences orthographiques dans l'utilisation des mesures de lisibilité de Sibeko et van Zaanen (2024a).

La compréhension de la nature disjonctive du sesotho, ainsi que des variations entre les orthographes lesothane et sud-africaine, est essentielle pour une évaluation précise de la lisibilité. C'est-à-dire que la segmentation des mots, les conventions orthographiques et le traitement des semi-voyelles et des glissantes influencent directement la complexité du texte et l'analyse syntaxique. Par conséquent, les mesures de lisibilité pour le sesotho doivent tenir compte de ces caractéristiques orthographiques pour fournir des évaluations linguistiquement informées et fiables.

## 4 Lisibilité et système d'écriture conjonctive

Comme le sesotho, l'isiZulu est une langue agglutinante. Cependant, contrairement au système d'écriture disjonctif du sesotho, l'isiZulu emploie un système conjonctif, dans lequel de courts morphèmes s'attachent à un radical pour former des mots orthographiques uniques (Land, 2016). En conséquence, les mots en isiZulu sont souvent longs et morphologiquement complexes; un mot écrit en isiZulu peut correspondre à plusieurs mots en anglais. Cette structure agglutinante et l'orthographe conjonctive ont des implications importantes pour la lecture et la lisibilité du texte, car le traitement de chaque mot morphologiquement complexe nécessite plus d'effort cognitif que la lecture d'un texte plus simple et disjonctif.

Les langues telles que l'isiZulu ont été largement exclues de la révolution numérique en raison de l'absence de corpus étendus, de lexiques complets et d'outils logiciels de soutien (Buthelezi, 2025). Cette rareté numérique signifie que peu d'outils, y compris les outils de formule de lisibilité, ont été développés pour isiZulu. Par conséquent, l'évaluation de la lisibilité des textes isiZulu reste un défi important, car la segmentation des mots et des phrases diffère fondamentalement des langues pour lesquelles des métriques conventionnelles ont été créées. La structure interne complexe des mots en isiZulu et des langues bantoues apparentées pose des difficultés majeures pour la construction d'outils numériques tels que les formules de lisibilité (Prinsloo et Schryver, 2002). Malgré sa grande base de locuteurs, isiZulu a relativement peu de soutien scientifique et technologique - confirmant son statut de langue à faibles ressources.

IsiZulu utilise une convention d'écriture de l'alphabet latin et a une relation étroite graphème-phonème. En outre, il a cinq voyelles a, e, i, o, u, et deux voyelles non phonémiques ɛ, et ɔ (Buthelezi, 2024). De plus, l’isiZulu a 49 sons distincts (Simelane et al., 2024).

IsiZulu présente un ensemble relativement restreint de combinaisons de lettres autorisées par rapport aux langues avec des motifs orthographiques plus diversifiés. Les limitations de la structure des syllabes de la langue entraînent une répétition fréquente de courtes séquences de lettres dans les textes (Land, 2016).

Les recherches démontrent de manière constante que les textes en isiZulu sont lus plus lentement que des textes comparables dans des langues ayant des caractéristiques orthographiques et morphologiques différentes, comme le Sesotho. Par exemple, des études de suivi oculaire révèlent que les lecteurs expérimentés de la langue isiZulu présentent des durées de fixation plus longues, des longueurs de saccades plus courtes et des régressions plus fréquentes par rapport aux lecteurs de langues dont les systèmes morphologiques sont moins complexes (Land, 2016). De plus, les lecteurs de l'isiZulu semblent employer des stratégies de compréhension différentes de celles des lecteurs de langues plus analytiques. La complexité morphologique des mots isiZulu nécessite des approches de traitement à grain fin où les lecteurs doivent prêter attention aux morphèmes individuels plutôt que de traiter des mots entiers comme des unités (Land, 2016). Cette approche de traitement affecte la vitesse de lecture et peut influencer l'exactitude de la compréhension, façonnant ainsi directement la lisibilité du texte.

Le système d'écriture conjonctif et la morphologie agglutinante de l'isiZulu entraînent des mots longs et morphologiquement complexes qui nécessitent un traitement fin au niveau du morphème. Cette complexité structurelle ralentit la lecture, augmente la charge cognitive et affecte la compréhension, comme le montrent des études de suivi oculaire (Land, 2016). Par conséquent, toute mesure de lisibilité pour l'isiZulu doit tenir compte de son orthographe conjonctive et de sa structure interne des mots pour fournir des évaluations significatives et linguistiquement informées de la difficulté du texte.

## 5 Caractéristiques de surface

Les caractéristiques au niveau de la surface fournissent une mesure fondamentale de la complexité du texte. Pour les langues à ressources limitées comme le sesotho et l'isiZulu, elles offrent un point de départ fiable pour l'évaluation de la lisibilité, permettent la comparaison entre les systèmes d'écriture disjonctifs et conjoints, et soutiennent l'adaptation des formules pour capturer les différences significatives de difficulté du texte. Nous nous concentrons sur au moins quatre caractéristiques principales, y compris les caractéristiques de syllabe, de mot, de phrase et de ton.

## 5.1 Information sur les syllabes

Dans l'enseignement précoce de la lecture pour des langues telles que le sesotho et l'isiZulu dans les écoles sud-africaines, les apprenants sont généralement initiés à la méthode phonique syllabique, où ils apprennent à décoder les correspondances graphème-phonème à travers des motifs tels que a, e, i, o, u et ba, be, bi, bo, bu. Cette approche de décodage basée sur les syllabes s'aligne étroitement avec la structure syllabique consonne-voyelle (CV) de ces langues. Bien qu'elles ne soient pas encore testées empiriquement, notre hypothèse initiale est que si les structures de syllabes peuvent faciliter l'enseignement de la lecture précoce parce qu'elles sont enseignables et reconnaissables, elles peuvent avoir un impact limité sur la fluidité de la lecture et l'évaluation computationnelle de la lisibilité du texte dans Sesotho. Alors que le sesotho et l'isiZulu partagent des structures syllabiques similaires telles que voyelle seule, consonne-voyelle — permettant jusqu'à cinq consonnes d'attaque et une voyelle par syllabe (Land, 2015) —, leur traitement dans l'analyse computationnelle de la lisibilité diffère significativement. Le sesotho bénéficie d'un système de syllabification basé sur des règles qui permet l'extraction automatique de 16 types de syllabes distincts et de possibles ruptures de syllabes, facilitant son intégration dans des mesures traditionnelles de lisibilité automatisées (Sibeko et van Zaanen, 2024b). En revanche, l'isiZulu, malgré ses structures de syllabes principalement (V), (CV), et nasale syllabique (N) (Buthelezi, 2017b), manque d'un outil de syllabification automatisé, attestant de la préoccupation liée aux ressources limitées que nous avons soulevée plus tôt dans cet article. Ceci est particulièrement limitant étant donné que les mots en isiZulu contiennent souvent quatre syllabes ou plus (Buthelezi, 2017a), une caractéristique qui, selon les normes de lisibilité en anglais, indiquerait une plus grande complexité. En raison de cette restriction - l'absence d'un système de syllabification - l'automatisation de l'évaluation de la lisibilité est limitée.

## 5.2 Informations sur les mots

Une autre caractéristique typique des mesures traditionnelles de lisibilité est leur concentration sur les longueurs des mots. En sesotho, les longueurs des mots peuvent être affectées par les différences d'orthographes. C'est-à-dire que l'orthographe SAS utilise des mots plus longs grâce à l'utilisation de digraphes dans les endroits où l'orthographe LS utilise des lettres simples. Par exemple, l'orthographe SAS utilise le digraphe (tj) là où l'orthographe LS utilise (c).

Bien que des variations telles que les préférences pour des lettres isolées spécifiques (par exemple, l et d) n'influencent pas les résultats des mesures, l'utilisation de lettres isolées dans une orthographe par rapport aux digrammes dans une autre (par exemple, c, š vs tj, sh) peut avoir un impact sur les propriétés linguistiques telles que la longueur moyenne des mots.

La morphologie agglutinante d'IsiZulu représente peut-être la caractéristique de surface la plus significative affectant la lisibilité. Un seul mot peut contenir plusieurs préfixes, radicaux et suffixes qui contribuent chacun à des informations grammaticales ou sémantiques distinctes (Keet et Khumalo, 2017). Cette richesse morphologique permet l'expression d'idées complexes au sein de mots individuels mais crée des défis pour la compréhension de lecture et le traitement du texte. La nature agglutinante de l'isiZulu signifie que les lecteurs doivent analyser plusieurs morphèmes dans un seul mot orthographique pour en extraire le sens complet. Ce processus d'analyse syntaxique requiert des stratégies cognitives différentes de celles employées dans les langues dont les structures de mots sont plus analytiques. Les lecteurs doivent identifier les limites des morphèmes, reconnaître les significations des morphèmes individuels et intégrer ces composantes pour dériver la signification globale du mot (Land, 2015).

## 5.3 Longueur de phrase

Bien qu'il soit généralement admis que les phrases plus courtes améliorent la lisibilité (Duvenhage et al., 2017), il n'existe pas de longueurs de phrases optimales largement acceptées pour le sesotho et l'isiZulu. Comme l'isiZulu, le sesotho est une langue agglutinante, ce qui signifie qu'il construit le sens au moyen de séquences de morphèmes. Cependant, Sesotho utilise une orthographe disjonctive, contrairement au système conjonctif d'isiZulu. Cette différence orthographique affecte de manière significative la façon dont la longueur des phrases est mesurée. En isiZulu, les éléments grammaticaux tels que le sujet, le temps et l'objet sont souvent combinés en un seul mot, faisant apparaître les phrases plus courtes en nombre de mots tout en masquant la complexité sous-jacente. En sesotho, ces éléments sont écrits séparément, augmentant les comptes de mots et faisant apparaître les phrases plus longues. Par conséquent, l'application de mesures de lisibilité basées sur l'anglais, dont beaucoup s'appuient sur les comptes de mots pour évaluer la longueur des phrases, peut conduire à des évaluations déformées dans les deux langues. Bien que de telles mesures puissent être plus facilement appliquées au sesotho, elles ne parviennent toujours pas à saisir toute la complexité grammaticale inhérente à la langue.

## 5.4 Marquage du ton

Le sesotho exprime le sens par l'utilisation du ton (Raborife et al., 2015). Par conséquent, les mêmes mots, tels qu'utilisés dans les exemples 1 et 2 pour le sesotho lesothan et l'exemple 3 pour le sesotho sud-africain ci-dessous, peuvent avoir des significations différentes en fonction du ton utilisé lors de la lecture. Les exemples 1 et 2 illustrent comment le ton peut être porté à travers les voyelles dans le sesotho du Lesotho.

p05-patch01.png

Dans le sesotho du Lesotho, les diacritiques sont plus couramment utilisés pour indiquer le ton, qui est phonémiquement distinctif et change le sens.

Selon Dickens (1978) et Matlosa (2017), sept voyelles phonologiques sont reconnues à travers le groupe de langues sotho : ɑ, e, i, o, u, ɛ, et ɔ. Cependant, à l'écrit, l'orthographe du sesotho sud-africain (SAS) les réduit à cinq voyelles morphologiques: a, e, i, o, et u.

En plus des distinctions tonales portées par les voyelles, le sesotho utilise également quatre consonnes pour marquer le ton: m, n, ŋ, et ɲ. Ces indices de tonalité sont généralement déduits du contexte plutôt que marqués explicitement par écrit.

Semblable à Sesotho, l'absence de marquage de tonalité dans isiZulu écrit représente un défi important pour la lisibilité du texte, car la variation tonale peut changer de sens même lorsque la forme orthographique reste identique. Les exemples 4 et 5 illustrent comment un ton non marqué peut être représenté par écrit.

p05-patch02.png

Bien que les deux phrases soient orthographiées de la même manière, leurs significations diffèrent entièrement en fonction du ton. Bien que l'ambiguïté puisse ne pas affecter la fluidité de lecture, cette ambiguïté oblige les lecteurs à s'appuyer sur le traitement contextuel et inférentiel pour déterminer l'interprétation souhaitée. Par conséquent, le ton non marqué augmente la charge cognitive pendant la lecture, ce qui rend le décodage plus lent et plus difficile. Bien que les mesures traditionnelles de lisibilité, telles que celles adaptées aux langues autochtones, ne tiennent pas compte des difficultés de traitement et de compréhension, nous reconnaissons qu'elles ont une influence qui devrait être étudiée plus en profondeur pour les langues en question.

## 6 Discussion

## 6.1 Mesures de lisibilité en sesotho

Les efforts récents pour adapter les formules traditionnelles de lisibilité en anglais au sesotho ont abouti à un ensemble de métriques spécifiques à la langue, calibrées sur les caractéristiques linguistiques de celle-ci (Sibeko et van Zaanen, 2024a). Ces mesures énumérées dans le tableau 1 comprennent des adaptations de formules bien connues telles que le Flesch-Kincaid Grade Level (FKGL), Flesch Reading Ease (FRE), Gunning Fog Index (GFI),

Simple Measure of Gobbledygook (SMOG), Coleman-Liau Index (CLI), Automated Readability Index (ARI), LIX, RIX, et Dale-Chall Index (DCI). Chaque formule a été recalibrée à l'aide de données de corpus issues de textes en sesotho et évaluée en relation avec des unités linguistiques telles que les syllabes, les mots polysyllabiques et les mots morphologiquement complexes.

Tableau 1: Mesures de lisibilité et formules de Sesotho adaptées correspondantes (Sibeko et van Zaanen, 2024a).

p06-01.png

Les formules adaptées conservent la structure de base de leurs homologues anglaises mais appliquent des coefficients dérivés de l'analyse statistique des données Sesotho. Par exemple, F KGLSesotho et F RESesotho conservent la logique centrale selon laquelle la longueur de la phrase et de la syllabe influence le niveau scolaire ou la facilité, mais les coefficients reflètent des structures de phrase et des schémas de formation des mots plus typiques du sesotho. De même, GF ISesotho et SMOG<sub>Sesotho</sub> capturent la complexité syntaxique et morphologique en se concentrant sur la longueur des phrases et la présence de mots polysyllabiques ou complexes — des unités qui nécessitent des stratégies d'identification sur mesure dans les langues agglutinantes.

Notamment, CLI<sub>Sesotho</sub> et ARI<sub>Sesotho</sub> intègrent des métriques basées sur les lettres et les échantillons, utiles dans les orthographes typologiquement disjonctives comme le sesotho, où la segmentation des mots s'aligne plus étroitement sur l'anglais. LIX<sub>Sesotho</sub> et RIX<sub>Sesotho</sub> mettent l'accent sur les mots longs et la structure des phrases, tandis que DCI<sub>Sesotho</sub> introduit un accent sur les "mots difficiles" basés sur la fréquence ou la familiarité, fournissant une mesure plus lexicalement sensible.

Ensemble, ces formules adaptées constituent un point de départ pour des évaluations de lisibilité standardisées en sesotho.

## 6.2 Le calculateur de lisibilité des textes en isiZulu (ITRC)

L'IsiZulu Text Readability Calculator (ITRC) est un programme logiciel basé sur un corpus qui estime la lisibilité d'un texte en fonction de la fréquence des mots. Son algorithme calcule un indice de lisibilité en additionnant les valeurs de fréquence des mots dans le texte en entrée. L'ITRC possède un corpus intégré. Dans l'évaluation de la lisibilité, les mots du texte d'entrée sont comparés à ceux du corpus intégré. Ainsi, la valeur de chaque mot dans le texte d'entrée est sommée et le résultat est divisé par le nombre de mots dans le texte. Les mots qui se produisent plus fréquemment dans le corpus intégré sont supposés être plus faciles à lire, tandis que les mots plus rares signalent une difficulté plus élevée.

L'ITRC fournit également des seuils de lisibilité supérieurs et inférieurs et catégorise les textes en niveaux 'débutant', 'intermédiaire' ou 'avancé'. Les utilisateurs peuvent téléverser des échantillons de texte isiZulu depuis leur appareil et calculer le score de lisibilité en cliquant sur le bouton « calculer l'index de lisibilité ». L'interface de l'ITRC affiche un score destiné à soutenir le jugement humain de la lisibilité.

p07-01.png

Figure 1: Outil de lisibilité de texte IsiZulu

## 6.2.1 Uhlelo lokuhlaziya ukufundeka kwemibhalo (Programme d'analyse de la lisibilité des textes)

Ce programme détermine la lisibilité en calculant la longueur moyenne des mots dans un texte isiZulu donné. Les textes avec une longueur moyenne de mot supérieure à cinq caractères sont classés comme difficiles à lire, tandis que ceux avec cinq caractères ou moins sont considérés comme plus faciles. La valeur 5 se situe à la moyenne statistique et au point médian perceptuel pour la longueur des mots en isiZulu (Buthelezi, 2017a), d'où son choix. Bien que la longueur des mots soit une métrique simple, elle sert de proxy initial pour la difficulté textuelle, en particulier dans les langues agglutinantes comme l'isiZulu.

Comme l'ITRC, cet outil est conçu pour assister plutôt que remplacer le jugement humain. Autrement dit, il prend en charge la mesure semi-automatisée de la lisibilité.

Selon (Buthelezi, 2025), pour étendre cet outil à d'autres langues africaines, son algorithme devrait être adapté pour refléter la longueur moyenne des mots de la langue cible. Bien que la longueur moyenne des mots soit une mesure généralisable, des seuils de lisibilité spécifiques à la langue devraient être établis par divers moyens tels que l'analyse de corpus.

## 6.2.2 L'interface graphique de uhlelo lokuhlaziya ukufundeka kwemibhalo

L'interface graphique utilisateur (GUI) de uhlelo lokuhlaziya ukufundeka kwemibhalo, présentée dans la Figure 1, est conçue pour une utilisation facile. En son centre se trouve une zone de texte défilante où les utilisateurs peuvent taper ou coller du texte. Les utilisateurs peuvent également téléverser un fichier en utilisant le bouton « faka umbhalo ebese uyawuhlaziya » (téléverser et analyser le texte), qui affiche le contenu dans la zone de texte. En dessous de la zone d'entrée se trouvent trois boutons principaux:

'hlaziya umbhalo' (analyser le texte),

'veza onhlamvunye' (montrer les n-grammes); et

Résultat et étiquettes de n-gramme.

Le programme représente une étape significative vers l'évaluation de la lisibilité computationnelle en isiZulu. Bien que sa mesure de longueur de mot offre une mesure objective de base, la lisibilité reste multiforme et est mieux évaluée à l'aide de modèles qui capturent les propriétés linguistiques et structurelles uniques de chaque langue africaine. Dans les langues agglutinantes et écrites de manière conjointe comme l'isiZulu, la longueur des mots seule ne peut pas refléter adéquatement l'effort cognitif requis pour la lecture.

## 7 Conclusion

Cet article a offert un aperçu conceptuel des mesures de lisibilité pour isiZulu et Sesotho, deux langues autochtones africaines structurellement distinctes. Bien que la lisibilité joue un rôle critique dans l'éducation, l'accessibilité linguistique et le développement de ressources numériques, elle est souvent évaluée à l'aide de métriques conçues pour les langues indo-européennes. Nous soutenons que de telles métriques ne sont pas facilement transférables aux langues agglutinantes et peu dotées en ressources comme l'isiZulu et le Sesotho.

En comparant l'application des outils de lisibilité existants dans ces langues, nous avons souligné l'importance d'approches spécifiques à la langue qui reflètent les différences typologiques et orthographiques. En examinant comment la lisibilité est abordée en isiZulu et en Sesotho, cet article contribue à des conversations plus larges sur la représentation numérique des structures linguistiques dans les langues africaines à faibles ressources. Notre analyse souligne la nécessité de ressources linguistiques adaptées aux réalités linguistiques locales, en particulier à mesure que les grands modèles de langage influencent de plus en plus les technologies linguistiques numériques. De cette manière, l'article s'adresse directement au thème de l'atelier sur les ressources linguistiques à l'ère des grands modèles de langage.

Bien que ce document ne propose pas de nouveaux outils, il fournit une base pour la recherche et le développement futurs. Dans le cas de l'isiZulu, des améliorations futures - telles que l'affinement des seuils de classification, l'incorporation de métriques basées sur les syllabes, et l'expansion sur la morphologie et la densité de mots (Buthelezi, 2025) - pourraient améliorer les évaluations de lisibilité et faciliter l'adaptation interlangues. Pour Sesotho, la recherche en cours impliquant des enseignants dans des projets d’évaluation humaine aidera à affiner les mesures existantes grâce à un engagement pratique en classe.

Ensemble, ces efforts soulignent l'importance croissante des approches sensibles au contexte dans le développement d'outils de lisibilité pour les langues africaines - des outils qui doivent être ancrés dans les réalités linguistiques plutôt que d'être imposés par des modèles externes.

## Limites

Cet article présente une vue d'ensemble conceptuelle plutôt qu'une évaluation empirique. Alors que nous réfléchissons aux outils et cadres théoriques existants, nous ne présentons pas de nouvelles données expérimentales ou d'analyses basées sur des corpus. Ainsi, nos observations sur la performance et l'applicabilité des mesures de lisibilité restent indicatives et bénéficieraient d'une validation empirique plus approfondie.

Deuxièmement, l'article n'inclut pas l'évaluation de l'utilisateur final. La lisibilité est en fin de compte vécue par les lecteurs, mais cette étude n’intègre pas directement leurs perspectives. Comme indiqué ci-dessus, cependant, la recherche en cours sur Sesotho implique une évaluation humaine avec les enseignants, ce qui permettra d'affiner les mesures existantes.

Troisièmement, bien que nous nous concentrions sur isiZulu et Sesotho-deux langues sud-africaines largement parlées, la portée comparative est limitée. Nos résultats peuvent ne pas se généraliser à d'autres langues africaines indigènes, en particulier celles ayant des caractéristiques orthographiques ou morphologiques différentes.

Enfin, nous n’avons pas encore exploré les approches computationnelles avancées telles que l’apprentissage profond ou la modélisation psycholinguistique, qui sont de plus en plus appliquées dans des contextes à hautes ressources. Nous espérons que, à mesure que davantage de ressources linguistiques fondamentales seront développées pour le sesotho et l'isiZulu, les recherches futures pourront expérimenter ces méthodes pour améliorer la précision et la pertinence des évaluations de lisibilité dans les langues africaines.

## Remerciements

Cette recherche a été soutenue en partie par un financement de la National Research Foundation (NRF) d'Afrique du Sud dans le cadre du Thuthuka Post PhD Track (numéro de subvention TTK240411213481). Les opinions et conclusions exprimées dans cet article sont celles de l'auteur et ne reflètent pas celles de la NRF ou de l'Université Nelson Mandela.

## Références

Wejdan Alkaldi. 2022. Enhancing text readability using deep learning techniques. Ph.D. thesis, Université d'Ottawa/University of Ottawa.

Andrejaana Andova. 2017. Assessment of text readability using statistical and machine learning approaches. Ph.D. thesis, University of Ljubljana.

Andrei Anghelescu. 2016. Distinctive transitional probabilities across words and morphemes in Sesotho. University of British Columbia Working Papers in Linguistics, 3(1):1-17.

Rachit Bansal, Himanshu Choudhary, Ravneet Punia, Niko Schenk, Jacob L Dahl, and E PagèPerron. 2021. How low is too low? a computational perspective on extremely low-resource languages. arXiv:2105.14515, preprint. https://aclanthology.org/2021.acl-srw.5.

John E Bardill and James H Cobbe. 2019. Lesotho: dilemmas of dependence in Southern Africa. Routledge, Cape Town, SA.

Karen Bargate. 2012. The readability of managerial accounting and financial management textbooks. Meditari Accountancy Research, 20(1):4-20.

Kiára Bendová. 2021. Using a parallel corpus to adapt the Flesch Reading Ease formula to Czech. Journal of linguistics, 72(2):477-487.

George C Bunch, Aída Walqui, and P David Pearson. 2014. Complex text and new common standards in the united states: Pedagogical implications for English learners. Tesol Quarterly, 48(3):533-559.

Mthuli Buthelezi. 2017a. A corpus analysis of readability and the degree of complexity of isiZulu texts. Uploaded on Research Gate, pages 1-22. Available at: https://doi.org/10.13140/RG.2.2.22908.74888.

Mthuli Buthelezi. 2017b. Isizulu and its readability levels: Investigating the applicability of selected readability formulae to isizulu texts. Master's thesis, University of KwaZulu-Natal, Durban.

Mthuli Buthelezi. 2024. A description of articulated isizulu and chinese vowels for pedagogical purposes. Journal of African Language and Culture Studies, 6:18-67.

Mthuli Buthelezi. 2025. IsiZulu and algorithms: A language-agnostic approach to developing software for African languages. Uluntu Algorithms, eThekwini.

Sekgaila Chokoe. 2020. Spell it the way you like: The inconsistencies that prevail in the spelling of Northern Sotho loanwords. South African Journal of African Languages, 40(1):130-138.

Kevyn Collins-Thompson. 2014. Computational assessment of text readability: A survey of current and future research. ITL-International Journal of Applied Linguistics, 165(2):97-135.

Johannes Gert Hendrik Combrink. 1992. Hoe om'n verslag te skryf. Tafelberg.

Horia Cucu, Andi Buzo, Laurent Besacier, and Corneliu Burileanu. 2014. SMT-based ASR domain adaptation methods for under-resourced languages: Application to Romanian. Speech Communication, 56:195-212.

Walter Daelemans, Orphée De Clercq, and Véronique Hoste. 2017. Stylene: An environment for stylometry and readability research for Dutch. In CLARIN in the Low Countries, pages 195-210. Ubiquity Press, London.

Osten Dahl. 2004. The growth and maintenance of linguistic complexity (Studies in Language Companion Series), volume 71. John Benjamins Publishing, Amsterdam.

Osten Dahl. 2009. Testing the assumption of complexity invariance: the case of elfdalian and swedish. In G Sampson, D Gil, and P Trudgill, editors, Language Complexity as an Evolving Variable, page 50-63. Oxford: Oxford University Press.

Anneliese De Wet. 2021. The development of a contextually appropriate measure of individual recovery for mental health service users in a South African context. Thesis, Stellenbosch University.

Katherine Demuth. 2007. Sesotho speech acquisition. In S McLeod, editor, The international guide to speech acquisition. Thomson Delmar Learning, pages 526-538. Thomson Delamar Learning, New York, USA.

Patrick Dickens. 1978. A preliminary report on Kgalagadi vowels. African Studies, 37(1):99-106.

Carmen Du Plessis and Elize Vos. 2022. Selfgerigte tekskeuse vir afrikaans huistaal in die intermediêre fase met behulp van 'n leesbaarheidsindeks. Journal for Language Teaching, 56(2).

Bernardt Duvenhage, Mfundo Ntini, and Phala Ramonyai. 2017. Improved text language identification for the South African languages. In 2017 Pattern Recognition Association of South Africa and Robotics and Mechatronics (PRASA-RobMech), pages 214-218. IEEE.

Elizabeth A Eldredge. 2002. A South African kingdom: The pursuit of security in nineteenth-century Lesotho, volume 78. Cambridge University Press, Camridge.

Lijun Feng. 2010. Automatic readability assessment. New York: City University of New York.

Itziar Gonzalez-Dios. 2016. Readability Assessment and Automatic Text Simplification. The Analysis of Basque Complex Structures. Phd thesis, University of the Basque country.

Natalia Grabar, Izak Van Zyl, Retha De la Harpe, and Thierry Hamon. 2014. The comprehension of medical words - cross-lingual experiments in french and xhosa. In Proceedings of the International Joint Conference on Biomedical Engineering Systems and Technologies, pages 334-342.

Dahlia Janan. 2011. Towards a new model of readability. Ph.D. thesis, University of Warwick.

Carel Jansen, Rose Richards, and Liezl Van Zyl. 2017. Evaluating four readability formulas for Afrikaans. Stellenbosch Papers in Linguistics Plus, 53:149-166.

Karin Joubert and Esther Githinji. 2014. Quality and readability of information pamphlets on hearing and paediatric hearing loss in the gauteng province, South Africa. International journal of pediatric otorhinolaryngology, 78(2):354-358.

C Maria Keet and Langa Khumalo. 2017. Grammar rules for the isizulu complex verb. Southern African linguistics and applied language studies, 35(2):183-200.

Jagadeesh Kondru. 2006. Using part of speech structure of text in the prediction of its readability. Ph.D. thesis, The University of Texas at Arlington.

Sandra Land. 2015. Reading and the orthography of isiZulu. South African Journal of African Languages, 35(2):163-175.

Sandra Land. 2016. Automaticity in reading isizulu. Reading & Writing-Journal of the Reading Association of South Africa, 7(1):1-13.

Makiti Thelma Leopeng. 2019. Translations of informed consent documents for clinical trials in South Africa: Are they readable? Thesis, University of Cape Town.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. ArXiv, abs/2006.07264. https://api.semanticscholar.org/CorpusID:219636137.

Malefu Justina Mahloane and Stefan Trausan-Matu. 2015. Metaphor annotation in Sesotho text corpus: Towards the representation of resource-scarce languages in NLP. In The 20th International Conference on Control Systems and Computer Science, pages 405-410, New York. IEEE.

Tshokolo J Makutoane. 2022. 'The people divided by a common language': The orthography of Sesotho in Lesotho, South Africa, and the implications for Bible translation. HTS Teologiese Studies/Theological Studies, 78(1):9.

Vukosi Marivate, Tshephisho Sefara, Vongani Chabalala, Keamogetswe Makhaya, Tumisho Mokgonyane, Rethabile Mokoena, and Abiodun Modupe. 2020. Investigating an approach for low resource language dataset creation, curation and classification: Setswana and sepedi. arXiv preprint arXiv:2003.04986.

Litšepiso Matlosa. 2017. Sesotho orthography called into question: the case of some Sesotho personal names. Nomina Africana: Journal of African Onomastics, 31(1):51-58.

Heyns J McDermid. 2007. Readability statistics for afrikaans. Paper read at the LSSA/SAALT/SAALA Joint Annual Conference, North-West University, Potchefstroom, 4 July 2007.

Lehlohonolo Mohasi and Daniel Mashao. 2005. Phonetization for text-to-speech synthesis in Sesotho. In The sixteenth annual symposium of the Pattern Recognition Association of South Africa, pages 121-122, Langebaan, South Africa. Citeseer.

Carmen Moors, Illana Wilken, Tebogo Gumede, and Karen Calteaux. 2018. Human Language Technology audit 2017/18. Available at: https://sadilar.org/index.php/en/2-general/284-health-resources [Accessed: 14 May. 2023].

Tankiso Lucia Motjope-Mokhali, Ingeborg M Kosch, and Munzhedzi James Mafela. 2020. Sethantso sa Sesotho and Sesuto-English dictionary: A comparative analysis of their designs and entries. Lexikos, 30:1-17.

Muhammad Shumail Naveed. 2024. Readability of wikipedia pages on covid-19. Universal Access in the Information Society, pages 1-12.

Neil Newbold. 2013. New Approaches for Text Readability. Thesis, University of Surrey.

Mildred Nkolola-Wakumelol, Liketso Rantsoz, and Keneiloe Matlhaku. 2012. Syllabification of consonants in Sesotho and Setswana. In H S NgingaKoumba-Binza and S Bosch, editors, Language Science and Language technology in Africa: Festschrift for Justus C. Roux, pages 10-13. Sun Express, Stellenbosch, South Africa.

Daniele Prinsloo and Gilles-Maurice De Schryver. 2002. Towards an 11 x 11 array for the degree of conjunctivism/disjunctivism of the south african languages. Nordic Journal of African Studies, 11(2):249-265.

Mpho Raborife, Sigrid Ewert, and Sabine Zerbian. 2015. Improving a tone labeling algorithm for sesotho. Language Resources and Evaluation, 49(1):19-50.

Justus C Roux and Sonja E Bosch. 2019. Preserving and developing indigenous languages in the South African context. In Proceedings of the Language Technologies for All (LT4All), Paris, France, pages 97--100, Paris. European Language Resources Association.

Ntaoleng Belina Sekere. 2004. Sociolinguistic variation in spoken and written Sesotho: A case study of speech varieties in Qwaqwa. Thesis, University of South Africa.

Lucy Sibanda. 2014. The readability of two grade 4 natural sciences textbooks for South African schools. South African Journal of Childhood Education, 4:154-175.

Johannes Sibeko. 2024a. Exploring the readability of sesotho grade 12 examination texts using english readability metrics. Southern African Linguistics and Applied Language Studies, 42(sup1):S271-S284.

Johannes Sibeko. 2024b. Measuring Text Readability in Sesotho. Ph.D. thesis, North-West University, Potchefstroom, South Africa.

Johannes Sibeko and Mmasibidi Setaka. 2022. Sesotho BLARK content. Journal of Digital Humanities Association of South Africa, 4(2):1-11.

Johannes Sibeko and Menno van Zaanen. 2024a. Adapting nine traditional text readability measures into sesotho. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LRECCOLING 2024, pages 66-76, Torino, Italia. ELRA and ICCL.

Johannes Sibeko and Menno van Zaanen. 2024b. Developing and testing syllabification systems for south african sesotho. Language Resources and Evaluation, pages 1-16.

Fikile Winnie Simelane, Jaclyn de Klerk, and Elizabeth Henning. 2024. Challenges of teaching isizulu reading in the early grades. Southern African Linguistics and Applied Language Studies, 42(sup1):S35-S52.

Johan Sjöholm. 2012. Probability as readability: A new machine learning approach to readability assessment for written Swedish. Thesis, Linköpings Universitet.

Rien van Rooyen. 1986. Eerste afrikaanse leesbaarheidsformules. Communication, 12(1):59-69.

Simone Wills, Pieter Uys, Charl Johannes Van Heerden, and Etienne Barnard. 2020. Language modeling for speech analytics in under-resourced languages. In Interspeech 2020, pages 4941-4945.

Andrew Zupon, Evan Crew, and Sandy Ritchie. 2021. Text normalization for low-resource languages of Africa. preprint, arXiv:2103.15845.
