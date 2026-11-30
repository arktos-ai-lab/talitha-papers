> Machine translation (fr) of "Bootstrapping Siswati lexical resources from isiZulu" by Roné Wierenga, Laurette Marais, Ilana Wilken, https://upjournals.up.ac.za/index.php/dhasa/article/view/6738, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Bootstrapping des ressources lexicales de l’isiZulu en Siswati

Roné Wierenga, Laurette Marais, Ilana Wilken

**Affiliations**  
Roné Wierenga  
Laurette Marais  
Ilana Wilken  
NLP Research Group  
NLP Research Group  
NLP Research Group  
CSIR  
CSIR  
CSIR  
Pretoria, South Africa  
Pretoria, South Africa  
Pretoria, South Africa  
  
  


## Résumé

L'isiZulu et le Siswati sont des langues étroitement apparentées qui partagent des caractéristiques morphosyntaxiques importantes. Des différences systématiques entre ces langues ont été identifiées aux niveaux phonologique et morphosyntaxique. En raison du statut de ressources limitées de ces langues, cette similarité a conduit à l'amorçage de ressources linguistiques computationnelles aux niveaux morphologique et syntaxique. Dans ce travail, nous étudions la faisabilité d'adapter les éléments lexicaux dans un lexique computationnel de isiZulu à Siswati. Nous utilisons des grammaires de ressources du Grammatical Framework pour les deux langues afin d'analyser et de transformer des items lexicaux, qui sont ensuite évalués par rapport à une liste de termes parallèles. Un processus itératif donne un taux de réussite de 70,5%, indiquant que cette approche est largement viable comme un moyen de réduire considérablement l'effort manuel nécessaire pour développer des lexiques pour les ressources informatiques pour Siswati.

## 1 Introduction

Le siswati est une langue bantoue méridionale de la famille des langues nguni. De nombreuses langues nguni, dont l'isiZulu et le siswati, présentent un degré élevé d'intelligibilité mutuelle, ce qui facilite l'adaptation des ressources linguistiques développées pour une langue à une autre avec des modifications relativement mineures (Bosch et al., 2008; Marais et al., 2024).

Siswati et isiZulu sont reconnus comme langues officielles en Afrique du Sud; Cependant, les données du recensement indiquent que isiZulu est la langue la plus parlée dans le pays, avec plus de 15 millions de locuteurs, alors que Siswati est un groupe linguistique comparativement plus petit, avec environ 3 millions de locuteurs en Afrique du Sud et environ 1 million de locuteurs au Royaume d’Eswatini (Moors et al., 2018). Par conséquent, beaucoup plus de ressources linguistiques ont été développées pour l'isiZulu que pour le Siswati, bien que les deux langues soient classées comme peu dotées. Marais et al. (2024) ont démontré que les ressources syntaxiques peuvent être bootstrapées avec succès de l'isiZulu au siswati en raison de leurs caractéristiques linguistiques partagées, telles que l'orthographe conjonctive et l'affixation morphophonologique (voir Taljaard et Bosch (1988) pour un aperçu de la grammaire isiZulu et Taljaard et al. (1991) pour le siswati). S'appuyant sur cette recherche, la présente étude a utilisé des méthodes semi-automatiques pour dériver les lexiques computationnels de Siswati à partir de ceux d'isiZulu. Nous montrons comment les grammaires de ressources parallèles du Grammatical Framework pour l'isiZulu et le Siswati permettent le processus de démarrage en permettant l'analyse morphosyntaxique des termes isiZulu, ainsi que la génération de termes Siswati parallèles. Une évaluation est effectuée en comparant les termes générés automatiquement avec ceux trouvés dans les dictionnaires parallèles pour isiZulu et Siswati.

## 2 Différences morphophonologiques et lexicales entre l’isiZulu et le Siswati

Comme mentionné précédemment, le siswati et l'isiZulu sont des langues bantoues étroitement apparentées. Les grammaires des deux langues sont régies par deux principes fondamentaux: (i) la classification nominale, qui implique un système de classes nominales, et (ii) la conjugaison de diverses catégories de mots pour assurer l'accord concordial. Typiquement, les noms se composent d'un préfixe de classe nominale et d'une racine ou d'un radical. Les préfixes des noms déterminent la classe des noms, qui fonctionne comme un système de genre grammatical, regroupant les noms en classes spécifiques. Chaque classe nominale est associée à des paramètres systématiques qui régulent l'accord grammatical. En outre, les classes nominales sont numérotées, et les systèmes de classes nominales de isiZulu et Siswati sont largement similaires.

Les deux langues utilisent également un élément structurel souvent appelé morphème d'accord, qui marque formellement la relation entre le nom et tous les autres mots qui partagent une relation sémantique-syntaxique avec lui, assurant un accord grammatical (ou con-cordal). Considérez l'exemple suivant en isiZulu:

(1) Ukudla kumnandi.

La nourriture est délicieuse.

Dans l'exemple (1), le préfixe de classe nominale uku- établit l'accord avec le préfixe verbal ku-, qui exprime la troisième personne du singulier au présent. Ce type de morphème est appelé marqueur d'accord du sujet. Ces morphèmes d'accord peuvent marquer l'accord sujet-verbe et exprimer des fonctions sémantiques telles que la possession, la vocation, la négation et la pluralité. Marais et al. (2024) résument les principales différences morphophonologiques systématiques entre isiZulu et Siswati, telles que décrites dans la littérature existante. Par souci de clarté, un bref aperçu est fourni ci-dessous:

Bien que les lexiques de l'isiZulu et du Siswati soient très similaires, certains éléments lexicaux, y compris des emprunts, existent dans une langue sans exister dans l'autre. Ces différences dans les deux langues ne sont pas nécessairement systématiques et il n'est pas nécessairement possible d'identifier quels mots d'emprunt ou éléments lexicaux sont susceptibles d'apparaître dans les deux langues ou où les lexiques de ces langues divergent.

## 3 Méthodologie

La figure 1 montre un aperçu de notre méthodologie, qui se compose de trois phases distinctes. Ces phases sont indiquées par des flèches de différentes couleurs: vert clair pour la phase 1 (compilation de la liste des termes), bleu clair pour la phase 2 (adaptation du lexique) et bleu foncé pour la phase 3 (évaluation).

## 3.1 Phase 1 : Compilation de la liste de termes

La liste de termes a été compilée en capturant manuellement des éléments lexicaux à partir du The Official Foundation Phase CAPS English-isiZulu Dictionary et du The Official Foundation Phase CAPS English-Siswati Dictionary, qui sont des dictionnaires illustrés développés par les National Lexicography Units d'Afrique du Sud pour les niveaux R à 3. Une liste parallèle de termes représentés par des mots uniques à la fois en isiZulu et en Siswati a été extraite. Un aperçu des travaux réalisés dans cette phase est présenté à la section 4.

## 3.2 Phase 2 : Amorçage du lexique

La phase 2 a impliqué l'utilisation de la isiZulu Resource Grammar (RG) pour faciliter l'identification des racines et des radicaux dans la liste de termes isiZulu en effectuant l'analyse syntaxique des mots isiZulu. Après avoir identifié dans la littérature les différences phonologiques et orthographiques systématiques entre l'isiZulu et le Siswati, un script Python a été développé pour adapter les racines et les radicaux isiZulu en fonction de ces différences. Enfin, le RG siswati a été utilisé pour générer (via linéarisation) des termes siswati en utilisant les racines et les radicaux adaptés. Ce processus est discuté dans la section 5.

## 3.3 Phase 3 : Évaluation

La phase finale consistait à évaluer les éléments lexicaux générés via la grammaire de ressources Siswati en les comparant à la liste de termes saisie manuellement développée au cours de la phase 1. L'objectif principal de cette phase était de quantifier le succès de l'approche de bootstrapping via l'adaptation, ainsi que de catégoriser et quantifier les erreurs produites. De cette manière, des informations pouvaient être obtenues sur la faisabilité de l'approche de bootstrapping pour le développement de lexiques Siswati à partir de sources isiZulu à l'avenir, en référence à la quantité et à la nature de la postédition requise pour obtenir une ressource de haute qualité. L'analyse et l'évaluation du processus sont discutées dans la Section 6.

## 4 Phase 1 : Compilation de la liste des termes

L'une des ressources parallèles utilisées pour ce projet est la série de dictionnaires d'images bilingues de l'Official Foundation Phase Curriculum and Assessment Policy Statement (CAPS) publiée par les Unités nationales de lexicographie sud-africaines (NLU) pour chacune des langues officielles de l'Afrique du Sud. Pour ce projet, les dictionnaires anglais-isiZulu (Mbatha et al., 2018) et anglais-Siswati (Lubisi et al., 2018) ont été utilisés. Les dictionnaires illustrés utilisent l'anglais comme langue pivot pour faciliter l'acquisition lexicale en Grades R, 1, 2 et 3, collectivement connus comme la phase de fondation dans le système éducatif sud-africain. Les enfants de cette phase ont généralement entre six et neuf ans. Les dictionnaires illustrés constituent une liste parallèle de termes dans 11 des langues officielles de l'Afrique du Sud (à l'exclusion de la langue des signes sud-africaine). Avec l'anglais comme langue pivot, chaque terme correspond à un seul mot anglais, mais est souvent exprimé dans les autres langues en utilisant des termes multi-mots.

Comme ces dictionnaires ont été développés par les NLU sous l'égide du Pan South African Language Board (PanSALB), nous pouvons supposer que les lexiques ont été compilés par (i) des locuteurs natifs de chaque langue et (ii) des équipes d'experts en linguistique et en pratique des langues spécialisés dans divers sous-domaines. Étant donné que de nombreuses langues bantoues sud-africaines, y compris le siswati, restent peu dotées, certaines terminologies n'existent pas encore (voir Khumalo et Nkomo (2022) pour une discussion sur les défis du développement de la terminologie en isiZulu). Ainsi, en général, il existe souvent des incertitudes concernant la validité de traductions spécifiques en raison de la variation dialectale ou de l'absence de formes standardisées pour certains termes (Khumalo et Nkomo, 2022). Cependant, ces dictionnaires illustrés particuliers peuvent être considérés comme vérifiés et relativement fiables, puisque tout problème de standardisation ou toute disparité dialectale aurait été résolu par les NLU respectives. Le processus de capture des termes des dictionnaires pour chaque langue a impliqué un travail manuel intensif et a été réalisé sur une feuille de calcul Microsoft Excel. Tout d'abord, tous les termes anglais ont été saisis à la main et classés selon les thèmes et les catégories prédéfinis tels que définis dans les dictionnaires. Pour chaque terme anglais, une balise a été ajoutée pour indiquer si le terme est un nom, un verbe, un adjectif, un adverbe ou une phrase, comme indiqué dans les dictionnaires. Les traductions en isiZulu et en siswati de chaque terme ont été ajoutées à côté de l'anglais. Pour plusieurs termes anglais, plus d'une traduction a été fournie en isiZulu ou en siswati. Dans ces cas, des cellules ont été ajoutées à la feuille de calcul pour s'assurer que les traductions restaient alignées sur les trois langues. Pour la liste anglais-isiZulu, un total de 1990 termes ont été enregistrés, et 1917 termes pour la liste anglais-Siswati. Ces termes étaient principalement des noms, suivis par des verbes, des adjectifs, des phrases et des adverbes.

p03-01.png

Tableau 1: Différences morphophonologiques systématiques entre isiZulu et Siswati.

p04-01.png

Figure 1: Aperçu de la méthodologie

À partir de cette liste de termes, tous les termes qui comprenaient des mots uniques à la fois en isiZulu et en Siswati ont été extraits. La raison en est que, afin de développer des lexiques parallèles Grammatical Framework (GF), une liste fiable de mots équivalents en sens isiZulu et Siswati est nécessaire pour le processus d'amorçage.

## 5 Phase 2: Bootstrapping du lexique

La grammaire de ressource isiZulu possède un lexique étendu comprenant plusieurs milliers d'entrées lexicales, et le travail décrit dans cet article vise le développement éventuel d'un lexique Siswati de taille similaire.

L'artefact en vue est donc un module de lexique GF qui peut être utilisé en conjonction avec la grammaire de la ressource Siswati. Un tel lexique repose sur la spécification des radicaux nominaux et des racines verbales, la grammaire elle-même prenant en charge toute la morphologie applicable. Par conséquent, une liste de radicaux et de racines Siswati doit être développée pour servir de base à un lexique GF.

Dans cette section, nous décrivons le processus consistant à tirer parti des capacités d'analyse syntaxique et de linéarisation de l'environnement d'exécution GF (Angelov et Ljunglöf, 2014), en conjonction avec les grammaires de ressources isiZulu et Siswati, pour extraire les radicaux et les racines des termes isiZulu constitués d'un seul mot, pour les adapter au Siswati, puis pour générer automatiquement des termes Siswati constitués d'un seul mot à l'aide d'un script fondé sur les différences systématiques connues exposées à la Section 2.

p05-01.png

Tableau 2 : Catégories lexicales des mots dans la liste de termes finale

## 5.1 Analyse syntaxique des mots isiZulu

Une liste d'environ 1500 paires de termes isiZulu-Siswati constituées d'un seul mot, saisies manuellement, a servi de point de départ, comprenant des noms, des verbes et ce que l'on appelle des adjectifs. En réalité, les véritables adjectifs en isiZulu et en Siswati constituent une petite classe fermée dont les racines peuvent facilement être énumérées. Les adjectifs anglais sont presque toujours traduits en isiZulu (et Siswati) en utilisant des qualificatifs basés sur des prédicats. En fait, une analyse de l'isiZulu Wordnet (Griesel et al., 2019) a révélé que 98 % des termes capturés en traduisant les adjectifs anglais en isiZulu étaient des constructions morphologiquement complexes, basées sur des prédicats, impliquant un verbe ou un nom (Marais et Pretorius, 2023).

La grammaire de ressources isiZulu (ZRG) a été utilisée pour effectuer une analyse morphosyntaxique de chaque mot isiZulu. Cela a été fait en employant la ZRG comme analyseur morphosyntaxique. Environ 400 éléments n'ont pas pu être analysés, principalement en raison de leur statut de noms propres ou de mots empruntés qui ne sont pas inclus dans le grand lexique isiZulu. Cependant, un total de 1138 éléments lexicaux ont été analysés avec succès, représentant un taux de réussite d'environ 75% et fournissant une base représentative convenable pour l'expérience d'adaptation. Une ventilation de la composition de la liste finale des termes selon la catégorie lexicale est donnée dans le Tableau 2.

Comme exemple de la sortie du processus d'analyse syntaxique, et pour illustrer la manière dont les adjectifs anglais qui ont été traduits comme qualificatifs ont été traités, considérons l'arbre syntaxique obtenu par l'analyse syntaxique du token isiZulu okuthambile, comme le montre la Figure 2. À part les nœuds feuilles, chaque étiquette de nœud se compose d'un nom de fonction et d'une catégorie syntaxique, séparés par deux-points.

L'arbre représente un segment de phrase relative impliquant un verbe dit statif, qui peut être traduit en anglais d'une manière syntaxiquement quelque peu équivalente par « (that) which has become soft », mais qui se traduit plus naturellement simplement par « (that) which is soft ». La présence du pronom (Pron) dans l'arbre est due au fait que le morphème initial oku- est le morphème d'accord relatif de la classe 17, qui est souvent utilisé pour indiquer un accord indéfini en l'absence d'un nom spécifique. L'adjectif anglais a donc été saisi par le développeur du dictionnaire à l'aide d'une construction relative avec un verbe statif et un choix particulier d'informations d'accord (il convient de noter que dans d'autres cas, des choix différents d'accord ont été faits). C’est ce verbe statif que notre processus vise à adapter de isiZulu à Siswati.

Les nœuds feuilles de l'arbre représentent les sous-chaînes à base de morphèmes qui composent le mot. En fait, l'un d'eux est la racine du verbe que nous cherchons à extraire afin de l'adapter au Siswati, à savoir thamb, qui signifie « devenir mou ». Cette information est capturée dans le ZRG dans son module lexique de la manière suivante :

p05-02.png

Dans ce code, become_soft_V est le nom d'une fonction lexicale abstraite qui produit une expression de type V, représentant un verbe. Cela est défini dans le module abstrait. Le module concret contient la logique de la façon dont ce verbe doit être représenté dans isiZulu. Par conséquent, mkV est une opération pour générer un enregistrement qui représente un verbe isiZulu, et il utilise la chaîne de caractères "thamb", la racine, pour ce faire.

La grammaire de ressources Siswati (SRG) possède également une opération mkV, qui accepte de manière similaire une chaîne racine comme argument et produit l'enregistrement correct représentant un verbe Siswati. Nous savons qu'un changement systématique qui remplace /th/ par /ts/ dans ce contexte produirait la racine correcte tsamb. Notre objectif pour cet exemple serait donc de produire la ligne de code suivante à inclure dans un module de lexique Siswati :

become_soft_V = mkV "tsamb" ; -- concrete

Ce processus est abordé dans la section suivante.

p06-01.png

Figure 2 : Arbre abstrait obtenu par l'analyse syntaxique du token isiZulu okuthambile

## 5.2 Adaptation automatique des radicaux et des racines

Une fois les arbres morphosyntaxiques obtenus et les racines et radicaux qu'ils contiennent identifiés, une adaptation systématique a pu être mise en œuvre pour faciliter la compilation d'un module de lexique siswati. Étant donné que l'approche d'adaptation a été appliquée directement aux racines et aux radicaux, il n'était pas nécessaire de tenir compte de facteurs contextuels supplémentaires. Par conséquent, la solution d'adaptation a fonctionné efficacement comme un mécanisme de recherche et de remplacement, car les morphèmes adjacents aux racines ou aux radicaux avaient déjà été retirés de l'entrée. En fait, notre processus capture les racines et les radicaux sous leurs formes lemmatisées. Les règles de remplacement présentées dans le Tableau 3 ont été appliquées dans l'ordre spécifié.

Cette solution présente certaines limitations. Sous sa forme actuelle, elle ne distingue pas les emprunts des autres items lexicaux. Comme les emprunts ne suivent pas toujours les mêmes règles phonologiques que les items lexicaux natifs, il est possible que les règles de substitution ne s'appliquent pas de manière cohérente à ceux-ci. Cependant, aucun module ou dictionnaire existant ne différencie systématiquement les mots empruntés des autres éléments lexicaux en isiZulu ou en Siswati. Par conséquent, cette distinction devrait être faite manuellement.

De plus, l'approche actuelle ne tient pas compte des exceptions aux règles de substitution définies. Bien que des efforts aient été déployés pour identifier les exceptions ou les écarts systématiques, l'incorporation de telles exceptions a entraîné des erreurs involontaires dans la génération d'autres éléments lexicaux. Par conséquent, aucune exception systématique n'a pu être traitée sans compromettre la précision globale du processus de transformation.

Ces deux limitations présentent des opportunités pour des recherches supplémentaires. Des travaux futurs pourraient explorer des méthodes pour distinguer les emprunts, potentiellement par le biais d'analyses basées sur des corpus ou d'approches d'apprentissage automatique qui se concentrent sur l'identification de motifs phonologiques. De même, l'affinement des règles de substitution pour tenir compte des exceptions sans introduire d'erreurs pourrait améliorer l'exactitude et l'applicabilité de cette approche.

p06-02.png

Tableau 3: Règles de remplacement pour la conversion de isiZulu en Siswati

## 5.3 Linéarisation des formes de surface du siswati

Une fois les radicaux adaptés automatiquement, un module de lexique siswati a été généré comme décrit dans la section 5.1. Cela nous a permis d'utiliser le SRG, en conjonction avec le nouveau module de lexique, pour relinéariser l'arbre présenté dans la figure 2. Le résultat pour notre exemple est la chaîne de caractères "lokutsambile", adaptée, via les grammaires parallèles, à partir de "okuthambile".

À ce stade, il est possible d'effectuer une comparaison directe entre la chaîne générée et la chaîne trouvée dans le dictionnaire original. Si elle est identique, nous savons que le radical a été adapté avec succès. Cependant, dans le cas de notre exemple, le dictionnaire Siswati contient "tsambile", au lieu de "lokutsambile". La différence est que la chaîne générée correspond à la forme morphosyntaxique du terme du dictionnaire isiZulu, tandis que le même terme a été inclus dans le dictionnaire Siswati sous une forme légèrement différente. Le terme isiZulu représente une construction relative pleinement réalisée utilisant la valeur d'accord non spécifiée de la classe 17, tandis que le terme siswati représente une forme quelque peu lemmatisée dépourvue de tout préfixe verbal. Cependant, il est clair que l'adaptation du radical a réussi, que l'entrée correcte dans le lexique GF siswati a été générée et que le processus d'évaluation devrait donc en tenir compte.

Pour tenir compte de ces différences dans la forme morphosyntaxique entre les deux dictionnaires, dans tous les cas où les chaînes générées en Siswati n'ont pas réussi une comparaison directe avec le terme isiZulu, le terme du dictionnaire Siswati a été lui-même analysé en utilisant le lexique nouvellement créé. Dans notre exemple, cela signifie analyser "tsambile" en utilisant le SRG ainsi que le lexique Siswati nouvellement créé. Le résultat est montré dans la figure 3, qui montre la fonction lexicale correcte be_soft_V utilisée pour analyser la chaîne en tant que morceau. Cela confirme que le processus d'adaptation a été couronné de succès pour la racine verbale concernée.

## 6 Phase 3 : Évaluation/analyse

Comme mentionné, la troisième phase de l'expérience s'est concentrée sur l'évaluation de la précision de la solution d'adaptation en comparant les termes Siswati générés automatiquement avec ceux capturés manuellement à partir du dictionnaire Siswati.

p07-01.png

Figure 3 : Arbre abstrait obtenu par l'analyse syntaxique du token siswati tsambile

p07-02.png

Tableau 4 : Aperçu des résultats du bootstrapping

Le succès de la solution de bootstrapping a été évalué en tenant compte de plusieurs facteurs. Ceux-ci sont décrits dans cette section. Les résultats quantitatifs globaux sont présentés au tableau 4.

Le nombre total d'éléments isiZulu fait référence au nombre d'éléments lexicaux constitués d'un seul mot extraits du dictionnaire illustré isiZulu. Comme mentionné, seuls les éléments lexicaux à mot unique ont été inclus dans l'expérience. Les "succès" font référence au nombre d'éléments lexicaux isiZulu qui ont été convertis avec succès en éléments lexicaux Siswati en utilisant la solution de bootstrapping. Un élément lexical a été marqué comme un "reparse" lorsque l'isiZulu et le Siswati ne constituent pas la même construction. Comme indiqué dans la Section 5, les termes Siswati échouant à une comparaison initiale ont été réanalysés pour déterminer si la raison de l'échec est le choix de formes différentes de la même racine ou du même radical par les différents développeurs des dictionnaires isiZulu et Siswati. Les réanalyses sont donc également considérées comme ayant été amorcées avec succès, car la racine ou le radical Siswati a été adapté avec précision.

Enfin, le tableau 4 indique le nombre d'échecs. Il s'agissait d'instances où la solution de bootstrap n'a pas pu générer automatiquement l'élément lexical siswati correct. Afin d'identifier pourquoi l'élément lexical Siswati n'a pas pu être prédit avec succès, les échecs ont été classés manuellement dans les sous-groupes présentés dans le tableau 5.

p08-01.png

Tableau 5 : Aperçu des résultats du bootstrapping

## 6.1 Analyse des défaillances

Erreurs de capitalisation : Trois verbes siswati ont été catégorisés à tort comme des échecs parce que la capitalisation des mots est mal alignée. Par exemple, le mot chinois (Eng), iShayina (zul) a été capitalisé comme liShayina quand le terme dans le dictionnaire est donné comme Lishayina (ssw). Nous ne considérons donc pas ce genre d'incohérence comme une véritable erreur.

Erreurs de classe : dans ces cas, les éléments lexicaux ont été générés correctement, mais le morphème de classe incorrect a été ajouté. Par exemple iNgisi (zul) a été utilisé pour générer liNgisi (ssw); cependant la forme correcte incluse dans le dictionnaire d'images Siswati était Umngisi (ssw). Seules 21 erreurs de classe ont été commises.

Éléments lexicaux uniques et mots provenant d’autres langues : Les cas où les éléments lexicaux isiZulu et Siswati ne sont pas dérivés de la même racine et où la contrepartie Siswati ne peut en aucun cas être dérivée de l’isiZulu ont été classés comme des éléments lexicaux uniques ou des mots provenant d’autres langues. Les traductions en isiZulu et en Siswati pour cellphone sont iselula et makhalekhikhini, respectivement. La forme isiZulu est dérivée de l'anglais tandis que la forme Siswati ne peut être dérivée ni de l'anglais ni de l'isiZulu, rendant ces éléments lexicaux impossibles à prédire en utilisant la solution de bootstrapping.

Différences phonologiques : Les échecs où le siswati s'écarte de l'isiZulu en raison d'une différence de prononciation représentée orthographiquement, par exemple langue se dit ulimi en isiZulu et lulwimi en siswati, ont été catégorisés comme différences phonologiques. Beaucoup des mots présentant des différences phonologiques sont des emprunts de l'isiZulu en siswati.

Erreurs d'exception : Les cas où la solution de bootstrapping a été appliquée à des items lexicaux pouvant être considérés comme des exceptions aux règles et où les changements apportés par la solution de bootstrapping ont conduit à la génération de la forme incorrecte en siswati ont été catégorisés comme des erreurs d'exception. Dans ces cas, la forme en siswati est dérivée de la même racine que la forme en isiZulu mais s'en écarte de manière imprévisible ou non systématique, rendant difficile la prise en compte de ces dérivations dans la solution de bootstrapping du siswati sans causer un taux d'échec plus élevé. Certaines de ces déviations sont minimes, par exemple un <h> est ajouté au mot isiZulu pour bœuf inkabi pour former inkhabi en Siswati, tandis que d'autres présentent un niveau de déviation plus élevé, comme les mots pour souris igundane (zul) et ligundvwane (ssw) où le préfixe pourrait être correctement généré par le RG mais le <vw> dans <dvwane> ne pouvait être ni anticipé ni pris en compte dans la solution d'amorçage. Dans des cas comme ligundvwane (ssw), la simplicité des règles stipulées dans la solution de bootstrapping empêche la forme correcte d'être générée, cependant, l'ajout de couches de nuances à ces règles aurait pu rendre la forme correcte. Le raffinement de ces règles pour accommoder plus d'exceptions est réservé aux recherches futures.

Erreurs de dictionnaire : Ces cas étaient soupçonnés de résulter d'entrées de dictionnaire incorrectes, de variantes dialectales ou d'incohérences humaines dans le dictionnaire illustré de Siswati.

Pris ensemble, ces résultats indiquent un taux de réussite global de 62,5% en incluant les erreurs de capitalisation et les échecs dus à l'unicité d'un élément lexical - en particulier ceux provenant d'autres langues. Si ceux-ci, ainsi que les erreurs de dictionnaire suspectées, sont exclus, la solution de bootstrapping a atteint une exactitude affinée de 70,5 %. Cela s'aligne sur d'autres résultats en linguistique bantoue computationnelle qui montrent des taux de réussite compris entre 65 et 75 % pour les transferts à base de règles entre langues étroitement apparentées (Marais et al., 2024), renforçant le potentiel de l'amorçage interlinguistique dans des contextes peu dotés.

## 7 Conclusion

Cet article a démontré le potentiel de l’amorçage d’un lexique computationnel pour Siswati en utilisant les ressources existantes dans isiZulu, en tirant parti de leur étroite affinité linguistique au sein du cluster de la langue nguni. Grâce à l'utilisation des grammaires de ressources du Grammatical Framework, nous avons pu évaluer l'application de transformations phonologiques et morphologiques systématiques pour générer des termes parallèles en isiZulu et en Siswati.

Les résultats indiquent un taux de réussite de 70,5%, ce qui rend cette approche largement viable comme un moyen de réduire considérablement l'effort manuel nécessaire pour développer des lexiques pour les ressources informatiques pour Siswati. Ce résultat est comparable, et dans certains cas dépasse, les taux de réussite rapportés dans des travaux connexes ayant appliqué le bootstrapping et l'apprentissage par transfert sur des langues bantoues étroitement apparentées (Marais et al., 2024), et spécifiquement l'isiZulu et le Siswati. Cependant, la marge d'erreur restante souligne des défis persistants, notamment les exceptions phonologiques, les correspondances morphologiques irrégulières et l'alignement incomplet des catégories lexicales.

Un thème récurrent a été le défi présenté par les mots incorporés dans l'isiZulu et le Siswati provenant d'autres langues, souvent l'anglais. Les méthodes axées sur la phonologie peuvent fournir un moyen de remédier à cette lacune de la méthodologie actuelle de bootstrapping.

Ces résultats confirment la revendication linguistique plus large selon laquelle le partage de ressources au sein des familles de langues peut être productif, mais ils appuient également des observations antérieures dans la littérature selon lesquelles les disparités de standardisation et la variation dialectale doivent être prises en compte pour optimiser les résultats.

## Remerciements

## Notes

1 Bien que le nom de la fonction ait été choisi pour simplifier la discussion du code GF pour les lecteurs anglophones, il n'a aucune signification computationnelle.

## Références

Krasimir Angelov and Peter Ljunglöf. 2014. Fast statistical parsing with parallel multiple context-free grammars. In Proceedings of the 14th Conference of the European Chapter of the Association for Computational Linguistics, pages 368-376.

Sonja Bosch, Laurette Pretorius, and Axel Fleisch. 2008. Experimental Bootstrapping of Morphological Analysers for Nguni Languages. Nordic Journal of African Studies, 17(2):23.

Marissa Griesel, Sonja Bosch, and Mampaka Lydia Mojapelo. 2019. Thinking globally, acting locally–progress in the African wordnet project. In Proceedings of the 10th global wordnet conference, pages 191-196.

Langa Khumalo and Dion Nkomo. 2022. The intellectualization of african languages through terminology and lexicography: Methodological reflections with special reference to lexicographic products of the university of kwazulu-natal. Lexikos, 32:1817-1853.

M. Lubisi, South African National Lexicography Units, and Siswati National Lexicography Unit. 2018. Official foundation phase CAPS English-Siswati picture dictionary. South African National Lexicography Units.

Laurette Marais and Laurette Pretorius. 2023. Extending the usage of adjectives in the Zulu AfWN. In Proceedings of the 12th Global Wordnet Conference, pages 303-314.

Laurette Marais, Laurette Pretorius, and Lionel Clive Posthumus. 2024. Bootstrapping syntactic resources from isiZulu to Siswati. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages@ LREC-COLING 2024, pages 77-85.

M.O. Mbatha, South African National Lexicography Units, and IsiZulu National Lexicography Unit. 2018. Official foundation phase CAPS English-isiZulu picture dictionary. South African National Lexicography Units.

Carmen Moors, Ilana Wilken, Karen Calteaux, and Tebogo Gumede. 2018. Human language technology audit 2018: analysing the development trends in resource availability in all South African languages. In In Proceedings of the Annual Conference of the South African Institute of Computer Scientists and Information Technologists, SAICSIT '18, page 296-304.

P.C. Taljaard and Sonja Bosch. 1988. Handbook of IsiZulu. J.L. Van Schaik, Johannesburg.

P.C. Taljaard, J.N. Khumalo, and Sonja Bosch. 1991. Handbook of Siswati. J.L. Van Schaik, Johannesburg.
