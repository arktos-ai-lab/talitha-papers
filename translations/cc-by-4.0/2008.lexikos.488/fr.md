> Machine translation (fr) of "Improving the Computational Morphological Analysis of a Swahili Corpus for Lexicographic Purposes" by Guy De Pauw, Gilles-Maurice de Schryver, https://lexikos.journals.ac.za/pub/article/view/488, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Amélioration de l'analyse morphologique computationnelle d'un corpus swahili à des fins lexicographiques

Guy De Pauw, Gilles-Maurice de Schryver

**Affiliations**  
Guy De Pauw, CNTS — Language Technology Group, University of  
Antwerp, Antwerp, Belgium; School of Computing and Informatics,  
University of Nairobi, Nairobi, Kenya; and Xhosa Department, University of  
the Western Cape, Bellville, Republic of South Africa (),  
and  
Gilles-Maurice de Schryver, Department of African Languages and  
Cultures, Ghent University, Ghent, Belgium; Xhosa Department, University  
of the Western Cape, Bellville, Republic of South Africa; and TshwaneDJe  
HLT, Pretoria, Republic of South Africa ()

## Résumé

L'analyse morphologique computationnelle est une première étape importante dans le traitement automatique du langage naturel et un outil lexicographique utile. Cet article décrit une approche basée sur le corpus pour l'analyse morphologique du swahili. Nous concentrons particulièrement notre discussion sur sa capacité à récupérer des lemmes pour les formes de mots et à l'évaluer en tant qu'outil de compilation de dictionnaires à base de corpus.

## Mots-clés

LEXICOGRAPHIE, MORPHOLOGIE, ANNOTATION DE CORPUS, LEMMATISATION, APPRENTISSAGE AUTOMATIQUE, SWAHILI (KISWAHILI)

Samenvatting: Accuratere computationele morfologische analyse van een Swahili corpus voor lexicografische doeleinden. Computationele morfologische analyse is een belangrijke eerste stap in de automatische verwerking van natuurlijke taal en een nuttig lexicografisch hulpmiddel. Dit artikel beschrijft een corpusgebaseerde aanpak voor de morfologische analyse van het Swahili. We concentreren ons hierbij vooral op de lemmatiseringseigenschappen van het ontwikkelde systeem en evalueren het als een hulpmiddel bij de corpusgebaseerde ontwikkeling van woordenboeken.

Sleutelwoorden: LEXICOGRAFIE, MORFOLOGIE, CORPUSANNOTATIE, LEMMATISERING, AUTOMATISCHE LEERTECHNIEKEN, SWAHILI (KISWAHILI)

## 1. Lexicographie computationnelle bantoue

Les deux dernières années ont été marquées par un net changement empirique dans la lexicographie bantoue. L'intégration des données de corpus dans le processus ardu de compilation du dictionnaire permet au lexicographe de déterrer semi-automatiquement des exemples pour les entrées du dictionnaire dans l'usage réel de la langue. Il est devenu inimaginable de compiler un dictionnaire à large couverture pour une langue bantoue sans l'utilisation d'un grand corpus linguistique et d'un package de requête de corpus fonctionnel (CQP). Dans De Schryver et De Pauw (2007), il a été montré comment les domaines du traitement automatique des langues (TAL) et de la lexicographie peuvent collaborer pour améliorer la fonctionnalité d'un CQP, en intégrant un étiqueteur de catégories grammaticales (POS) rapide et précis basé sur les données.

Dans cet article, nous étudions comment un autre composant typique du TAL — à savoir l'analyse morphologique — peut être développé avec un effort manuel minimal, et nous démontrons comment il peut être utilisé comme un composant CQP. Comme étude de cas, nous choisissons le swahili, une langue bantoue largement parlée sans analyseur morphologique (accessible au public) ou lexique annoté morphologiquement. Nous montrerons comment ces deux ressources peuvent être facilement développées en utilisant une approche d'apprentissage automatique.

Dans la section 2, nous décrivons certaines des approches actuelles de l'analyse morphologique et fournissons un aperçu complet des travaux antérieurs sur les langues bantoues. Nous discutons ensuite, dans la section 3, de la construction d'une base de données morphologiques en swahili, qui sera utilisée comme source d'information pour l'approche d'apprentissage automatique décrite dans la section 4. Après une évaluation quantitative du système, dans la section 5, nous concluons, dans la section 6, par une discussion de l'état actuel des choses et quelques indications sur les travaux futurs.

## 2. Analyse morphologique computationnelle

L'analyse morphologique computationnelle est une première étape importante dans le traitement automatique du langage naturel. Trouver les unités de signification minimale qui constituent un mot, peut fournir une richesse d'informations linguistiques qui devient utile lors du traitement du texte sur d'autres niveaux de description linguistique, tels que la phonologie, la syntaxe et même la sémantique.

Dans la plupart des applications pratiques de la technologie du langage, l'analyse morphologique est utilisée pour effectuer la lemmatisation. Une application typique d'un lemmatizer est intégrée dans la fonction de recherche de Google, qui lemmatise automatiquement un terme de recherche comme 'discussions' pour produire également des résultats pour la forme du mot 'discussion'. La lemmatisation est également souvent utilisée pour améliorer les modèles statistiques de la langue dans d'autres applications des technologies du langage, comme la traduction automatique (Oflazer 2008) et la reconnaissance automatique de la parole (De Pauw et al. 2004). Il existe cependant peu de publications qui discutent explicitement de l'application lexicographique évidente d'un lemmatiseur, c'est-à-dire en tant que composant CQP (mais voir Christ 1994, Kilgarriff et al. 2008). Dans cet article, nous nous concentrerons donc sur la discussion des capacités de lemmatisation du système développé et l'évaluerons en tant qu'outil pour la compilation de dictionnaires basée sur des corpus.

## 2.1 Approches actuelles

L'approche la plus largement utilisée pour la morphologie computationnelle utilise le formalisme à deux niveaux (Koskenniemi 1983). Cette méthode basée sur des règles fonctionne généralement au niveau du caractère et associe chaque caractère à une propriété morphologique donnée. L'approche distingue les réalisations de surface et lexicales d'un morphème donné (d'où le caractère à deux niveaux) et tente d'établir une correspondance entre les deux. Le formalisme à deux niveaux utilise une (grande) collection de transducteurs à états finis qui mettent chacun en œuvre une règle morphologique particulière. Bien que le cadre lui-même soit indépendant de la langue, ces règles doivent généralement être construites manuellement pour chaque langue et/ou sous-domaine d'une langue, ce qui rend le développement d'un tel analyseur morphologique très coûteux et chronophage.

À la fin des années quatre-vingt-dix, quelques alternatives intéressantes basées sur des corpus ont émergé. Plutôt que d'exiger des connaissances linguistiques d'expert pour construire un analyseur morphologique, ces approches induisent automatiquement l'information requise à partir d'un ensemble de données morphologiquement annotées, comme CELEX (Baayen et al., 1995). À l'aide de traitements statistiques (Masaaki 1999) et/ou de techniques d'apprentissage automatique (Van den Bosch et Daelemans 1999), ces méthodes basées sur les données établissent une technique efficace et véritablement indépendante du langage pour l'analyse morphologique, qui peut facilement être portée vers de nouveaux domaines. De plus, les analyseurs à base de règles construits manuellement ne surpassent généralement pas significativement les approches basées sur les données lors d'une comparaison directe (De Pauw et al. 2004).

Ces dernières années, la recherche en morphologie computationnelle s'est principalement concentrée sur les approches non supervisées. Ces méthodes tentent d'induire automatiquement les propriétés morphologiques d'une langue sur la base d'un texte brut non annoté, en utilisant des métriques d'édition à distance minimale et des techniques de correspondance de motifs.

## 2.2 Analyse morphologique computationnelle bantoue

Bien que d'importants progrès aient été réalisés pour de nombreuses langues indo-européennes et asiatiques, la plupart des modèles morphologiques computationnels pour les langues bantoues en sont encore au stade du développement. Cela n'est pas seulement dû à l'intérêt commercial relativement limité pour ces langues, mais aussi à la morphologie souvent complexe, ce qui rend problématique à la fois la construction de méthodes basées sur des règles et sur des données.

La plupart des recherches sur la morphologie computationnelle des langues bantoues sont menées en Afrique du Sud et s'appuient sur le formalisme à deux niveaux à base de règles. Des analyseurs morphologiques sont en cours de développement pour le sotho du Nord (Kotzé et Anderson 2005, Bosch et al. 2006, Anderson et al. 2007), le zoulou (Taljard et Bosch 2005, Bosch et al. 2006, Pretorius et Bosch 2007), le xhosa, le swazi et le tswana (Bosch et al. 2006). Des projets plus modestes ont également étudié certains aspects de la morphologie du shona (Ridings et Mavhu 2002), du ndebele du Zimbabwe (Maphosa 2002), du kwanyama (Hurskainen et Halme 2001) et du kinyarwanda (Muhirwe 2007).

Le formalisme de morphologie à deux niveaux à base de règles a également été appliqué à la morphologie verbale du Gusii (Elwell 2006) et au swahili (Hurskainen 1992, 1996, 2004). Ce dernier analyseur morphologique basé sur des règles pour le swahili est connu sous le nom de SALAMA, et a été utilisé pour lemmatiser le Corpus d'Helsinki du swahili (HCS, Hurskainen 2004a). Ce système n'est cependant pas disponible publiquement.

L'interface utilisateur de deux dictionnaires en swahili sur Internet, à savoir le projet Kamusi et le dictionnaire en ligne swahili-anglais (Hillewaert, Joffe et De Schryver 2008), intègre des analyseurs morphologiques à base de règles. Ceux-ci sont utiles pour les requêtes de dictionnaire, mais sont limités à l'analyse des formes (verbales) pour lesquelles le lemme sous-jacent est également présent dans le dictionnaire.

Les approches fondées sur les données sont en effet rares, avec quelques exceptions notables. Un étiqueteur morpho-syntaxique fondé sur les données a été développé pour le swahili 1 (De Pauw et al. 2006) et le sotho du Nord 2 (De Schryver et De Pauw 2007). Une approche non supervisée de l'analyse morphologique a été appliquée au luo, une langue nilotique (De Pauw et al. 2007) et au gikuyu (De Pauw et Wagacha 2007). Cette dernière constitue en fait une alternative viable aux méthodes non supervisées telles qu'AutoMorphology (Goldsmith 2001) ou Morfessor (Creutz et al. 2005), qui ne sont pas bien équipées pour gérer la morphologie bantoue. Voir aussi Elwell (2008).

Lindén (2008) décrit une méthode semi-supervisée pour la lemmatisation des mots swahilis. La méthode utilise l'annotation de HCS pour induire un modèle probabiliste capable de deviner les formes de base de mots non vus auparavant.

Enfin, Elwell (2008) décrit une technique nouvelle pour l'analyse morphologique verbale du swahili. Elle utilise l'idée que les morphèmes swahilis sont des syllabes ouvertes et monosyllabiques pour créer un classifieur basé sur l'entropie maximale qui catégorise les syllabes pour différents aspects de la morphologie verbale. Bien que limitée à la morphologie verbale uniquement, c'est à notre connaissance la seule approche par apprentissage automatique de l'analyse morphologique qui s'adresse spécifiquement à une langue bantoue en termes de représentation des connaissances.

## 3. Vers une base de données morphologiques du swahili

La recherche décrite dans cet article veut combler le vide en créant un analyseur morphologique piloté par les données pour le swahili qui gère toutes les classes de mots morphologiquement productives. À cette fin, il est nécessaire de disposer d'une liste de mots annotée morphologiquement. Bien que cela ne soit pas disponible en tant que tel, on peut aller loin en extrayant les informations nécessaires de HCS, lemmatisé à l'aide de l'analyseur morphologique SALAMA.

Dans HCS, chaque mot est associé à son lemme, à sa balise POS, à certaines caractéristiques morphologiques et à une traduction en anglais, comme dans les exemples (1) et (2).

p05-01.png

p05-02.png

Nous pouvons utiliser cette information pour effectuer une correspondance de motifs et faire correspondre le lemme à la forme du mot. Grâce à cette opération, nous pouvons induire automatiquement une représentation de surface et lexicale segmentée morphologiquement de la forme du mot, dans laquelle nous distinguons un groupe de préfixes ([P]), le morphème racine ([R]) et un groupe de suffixes ([S]). Dans certains cas, cela est simple, comme pour l'entrée de l'exemple (1) qui peut facilement être transformée en exemple (3).

Pour l’entrée de l’exemple (2), cela conduit à la création d’un morphème racine lié anz-dans la représentation de surface, associé au lemme complet anza dans la représentation lexicale.

p05-03.png

p05-04.png

En utilisant cette méthode, nous avons automatiquement extrait une base de données morphologique de 97 000 entrées à partir du HCS de 9,7 millions de mots. Nous n'avons conservé que les formes de mots issues de classes de mots morphologiquement productives, et nous avons filtré le bruit autant que possible en écartant les tokens de faible fréquence et les mots anglais. Cependant, certains mots mal orthographiés (par exemple uuondoe) et des mots empruntés à des langues autres que l'anglais (par exemple Deutsche) représentent encore un certain bruit dans les données qui ne peut pas être automatiquement éliminé.

Puisque HCS a été lemmatisé à l'aide d'une méthode automatisée, on peut observer dans les données un certain nombre de lemmatisations erronées et incohérentes. Nous avons donc extrait aléatoirement 10 % des données de la base de données morphologiques et les avons fait annoter manuellement selon le protocole préfixe-racine-suffixe ([P]-[R]-[S]) illustré dans les exemples (3) et (4). La disponibilité de cet ensemble d'évaluation de référence annoté manuellement ne nous permet pas seulement de vérifier l'exactitude de notre système sur des données propres, mais elle permet également une évaluation a posteriori de l'approche à base de règles utilisée pour annoter HCS.

De manière similaire à l'approche d'annotation décrite dans De Schryver et De Pauw (2007), nous avons utilisé Microsoft Excel comme environnement d'annotation. La feuille d'annotation présentée dans la Figure 1 liste chaque mot sur une ligne distincte. La forme du mot lui-même est énumérée dans la colonne A. La colonne B contient une phrase extraite de HCS, illustrant cette forme du mot dans son contexte. La phrase minimisée peut être affichée en entier en double-cliquant sur la cellule. Les colonnes C et suivantes énumèrent les caractères individuels de la forme de mot de la colonne A, séparés par des cases vides.

Chaque cellule vide a une liste déroulante disponible avec trois options: P (fin du groupe préfixe), R (fin du groupe racine) et S (fin du groupe suffixe). L'annotateur peut se déplacer rapidement à travers le processus d'annotation en utilisant uniquement le clavier ou les clics de souris. En pratique, l'annotation S n'a pas besoin d'être indiquée, car tout caractère à droite du groupe racine constitue automatiquement le groupe suffixe (voir par exemple la ligne 7304). De plus, si le mot n'a pas de groupe de suffixe, seule l'annotation P doit être identifiée par l'annotateur, puisque ce qui reste est automatiquement considéré comme le groupe racine (voir par exemple ligne 7314).

De cette façon, la représentation en surface des limites des morphèmes est annotée. Lors d'une deuxième étape d'annotation, les représentations lexicales des racines, donc les lemmes réels, sont vérifiées et corrigées si nécessaire.

p06-01.png

Figure 1 : Feuille Excel contenant le matériau annoté par l’annotateur

## 4. L'analyseur morphologique swahili basé sur la mémoire (MBSMA)

Dans cette section, nous décrivons notre méthode basée sur les données pour l'analyse morphologique du swahili, qui repose sur l'apprentissage automatique supervisé. Elle réutilise et affine la méthodologie de base proposée dans Van den Bosch et Daelemans (1999), qui a été appliquée avec succès à des langues morphologiquement plus riches comme le néerlandais (De Pauw et al. 2004) et l'arabe (Van den Bosch et al. 2007). Nous utilisons l'ensemble de données décrit à la section 3 comme source d'information principale et nous décrivons deux systèmes.

## 4.1 Analyse morphologique basée sur les caractères

Le premier système transpose directement l'approche basée sur les caractères de la méthode originale (Van den Bosch et Daelemans 1999) au swahili. La technique repose sur la méthode d'apprentissage automatique de l'apprentissage basé sur la mémoire, qui utilise une base de données d'instances comme matériel d'entraînement. Ces instances doivent être représentées par une chaîne de longueur fixe de caractéristiques, qui décrivent le contexte linguistique du token à classer. Chaque instance est associée à une classe, dans ce cas une catégorie morphologique. L'algorithme d'apprentissage basé sur la mémoire stocke ensuite ces données en mémoire et classe de nouvelles instances non vues, en les comparant à celles en mémoire et en extrapolant la classe de l'instance la plus proche en mémoire.

Pour le traitement morphologique, nous avons extrait des instances de la base de données morphologique décrite dans la section 3 comme suit: pour chaque caractère dans chaque forme de mot, nous avons créé une seule instance qui décrit ce caractère dans son contexte. Dans le cas de l'exemple (4) (uliko[P] + anz[R] + ia[S]), nous pouvons extraire les dix instances affichées dans le Tableau 1. Chaque caractère est utilisé une fois comme caractère de focus (F) et associé aux cinq caractères à sa gauche (L1→L5) et aux cinq caractères à sa droite (R1→R5).

Le caractère o dans l'Instance 5, par exemple, est précédé d'un tiret (-) marquant la limite de mot et les caractères u, l, i et k. Il est suivi par les caractères a, n, z, i, a. Cette instance est alors associée à une classification morphologique, dans ce cas P(refix), marquant le fait que o est le dernier caractère du groupe préfixe. De même, le caractère z (Instance 8) est associé à la classe R(oot), et le a de l'Instance 10 à la classe S(uffix). Les caractères qui ne marquent pas la fin d'un morphème sont classés avec la catégorie par défaut 0.

La taille de la fenêtre pour le contexte environnant est un paramètre qui doit être optimisé. Des contextes trop petits ou trop grands nuiront aux performances du classifieur. La taille de fenêtre optimale de cinq caractères avant et après les caractères cibles a été établie automatiquement sur la base d'expériences comparatives sur un ensemble de développement.

Tableau 1: Instances fondées sur les caractères extraites de la base de données morphologique

p07-01.png

De plus, les caractères marqués avec une classification R peuvent avoir une instruction supplémentaire, comme dans l'Instance 8 du Tableau 1, où la classe complète est R+a. L'instruction +a ajoutée fonctionne comme une indication que la représentation lexicale complète de ce morphème racine doit être réparée de la représentation de surface à la représentation lexicale en ajoutant un -a à la fin.

Lors de l'analyse morphologique effective, c'est-à-dire la segmentation morphologique de formes de mots précédemment non vues, les mots sont de même déconstruits et représentés sous forme d'instances en utilisant les mêmes informations. Si, par exemple, nous devons segmenter morphologiquement le mot auparavant inconnu kulikoamuriwa (kuliko[P] + amuriwa[R]), nous classons les occurrences pour chaque caractère. Au cours du traitement de ce mot, nous rencontrerons l'instance dans le tableau 2, pour laquelle la classe morphologique est inconnue.

Tableau 2 : Instance à classer

Cette instance est comparée à chaque instance de l'ensemble d'entraînement, enregistrée par l'apprenant basé sur la mémoire. En faisant cela, le classifieur essaiera de trouver cet exemple d'entraînement en mémoire qui lui ressemble le plus. Pour l'instance du tableau 2, il pourrait s'agir de l'instance 5 du tableau 1, car elles partagent six caractéristiques (L4, L3, L2, L1, F et R1). L'apprenant basé sur la mémoire extrapole ensuite la classe P de cette instance d'apprentissage et la prédit comme étant la classe de la nouvelle instance. Enfin, dans une phase de post-traitement, les mots sont recompilés et les classes prédites, c'est-à-dire les limites de morphèmes, sont insérées.

p08-01.png

## 4.2 Analyse morphologique basée sur les syllabes

La deuxième version de l'analyseur morphologique basé sur la mémoire s'éloigne du niveau par défaut du caractère et décrit plutôt le problème au niveau de la syllabe. Pour le swahili, cela a déjà été démontré comme constituant un niveau de description pertinent (Elwell 2008).

Utiliser des syllabes plutôt que des caractères comme caractéristiques implique une étape supplémentaire de pré-traitement, à savoir la syllabification. Nous avons adopté l'approche de syllabification décrite dans Ngugi, Okelo-Odongo et Wagacha (2005) et avons marqué les limites des syllabes pour les mots de notre base de données morphologique. Ce processus est très précis pour les formes de mots swahilis, bien que des erreurs soient faites sur les mots d'emprunt fléchis. L'exemple (5) illustre le processus de syllabification pour le mot ulikoanzia. Notez que la syllabe zi n'est jamais considérée comme une syllabe dans la représentation, car elle est divisée par une limite de morphème qui donne le morphème de racine lié désiré.

p08-02.png

Le reste du traitement reste le même. Les instances sont extraites à peu près de la même manière, sauf que les caractéristiques se réfèrent maintenant à des syllabes au lieu de caractères simples (voir Tableau 3). Travailler au niveau des syllabes signifie également que moins d'instances sont extraites, ce qui permet d'accélérer les temps d'apprentissage pour l'apprenant basé sur la mémoire.

Tableau 3 : Instances syllabiques extraites de la base de données morphologique syllabifiée

p09-01.png

## 5. Expérimentation et évaluation

Dans cette section, nous évaluons MBSMA. Tout d'abord, nous examinons ses performances en tant qu'outil de TAL en soi, en observant son exactitude en tant que segmentateur morphologique et lemmatiseur. Ensuite, nous examinons de manière plus qualitative l'approche en tant qu'outil lexicographique.

## 5.1 Évaluation en tant qu'outil de TAL

Nous nous intéressons principalement à l'exactitude de l'analyseur morphologique sur des mots non vus auparavant : dans quelle mesure le système est-il capable de segmenter et de lemmatiser morphologiquement des formes de mots inconnues ? Pour étudier cela, nous effectuons un test à l'aveugle, qui consiste à diviser les données en deux parties : une partition de 90 % pour entraîner le système et une partition de 10 % pour l'évaluer. Pour cette dernière, nous utilisons l'ensemble d'évaluation de référence annoté manuellement, décrit dans la section 3.

Il y a beaucoup de paramètres expérimentaux à considérer lors de la construction du système. La combinaison optimale de la source d'information et des paramètres algorithmiques peut être établie grâce à une expérimentation approfondie sur l'ensemble d'entraînement. À aucun moment de ce processus d'optimisation, cependant, nous n'évaluons les performances du système sur l'ensemble d'évaluation. Cela produirait non seulement des scores d'exactitude artificiellement gonflés dans l'évaluation finale, mais servirait également à sur-ajuster le système sur un ensemble particulier de mots.

Nous comparons l'exactitude de quatre approches différentes de segmentation morphologique et de lemmatisation du swahili :

Morfessor (Creutz et al. 2005): une approche non supervisée qui prend une liste de mots (sans annotation) et induit automatiquement un modèle morphologique. Ce modèle est ensuite utilisé pour segmenter les mots de l'ensemble d'évaluation.

SALAMA x (Hurskainen 2004): l'analyseur morphologique utilisé pour lemmatiser le HCS. Puisque l'analyseur morphologique SALAMA lui-même n'est pas disponible publiquement, nous avons rétro-ingéniéré son score d'exactitude en comparant l'annotation originale des annotations de HCS à l'annotation corrigée manuellement de l'ensemble d'évaluation de référence.

MBSMA-c : l'analyseur morphologique basé sur la mémoire travaillant au niveau du caractère.

MBSMA-s : l'analyseur morphologique basé sur la mémoire travaillant au niveau de la syllabe.

Nous suivrons l'approche standard consistant à utiliser le taux d'erreur de mots (WER) comme métrique d'évaluation principale. Elle exprime l'exactitude au niveau du mot, c'est-à-dire combien de mots n'ont pas été complètement correctement segmentés et lemmatisés. En d'autres termes : plus le WER est bas, mieux c'est pour le système.

Le tableau 4 présente les résultats expérimentaux. Comme prévu, Morfessor n'obtient pas un score d'exactitude élevé. Il n'est capable de segmenter complètement correctement la représentation de surface des mots dans l'ensemble d'évaluation que 29,3% du temps. Morfessor est en outre handicapé dans son exactitude de lemmatisation, car il est incapable de faire correspondre les représentations de surface aux représentations lexicales. Il convient toutefois de souligner qu'il s'agit de loin du système le plus rentable à développer, car il ne nécessite aucune connaissance préalable de la morphologie de la langue en question et, par conséquent, il élimine complètement l'élément humain.

Tableau 4 : Scores d'exactitude pour Morfessor, SALAMA x, MBSMA-c et MBSMA-s sur l'ensemble d'évaluation annoté manuellement

p10-01.png

Nous avons évalué SALAMA x en comparant l'annotation HCS originale à l'ensemble d'évaluation annoté manuellement. SALAMA x fonctionne évidemment beaucoup mieux avec un WER de 11,7 %, une réduction énorme des erreurs par rapport à Morfessor. La plupart des erreurs sont commises lors de la sélection du mauvais lemme pour une forme de mot donnée, ce qui se répercute davantage dans la segmentation.

Le résultat pour MBSMA-c montre que le simple portage de la méthodologie originale décrite dans Van den Bosch et Daelemans (1999) fournit un analyseur morphologique fonctionnel axé sur les données. Cependant, cette approche basée sur les caractères est encore significativement dépassée par SALAMA x.

Enfin, lorsque nous élevons le niveau de description au niveau de la syllabe, on observe que MBSMA-s, l'approche basée sur la mémoire, surpasse légèrement SALAMA x, ce qui se traduit par une réduction faible mais statistiquement significative du WER pour la segmentation de niveau de surface et par une réduction plus importante pour la lemmatisation.

Ce résultat peut être surprenant : comment une approche basée sur les données peut-elle surpasser le système qui a été utilisé pour créer sa source d’information ? La réponse à cette question réside dans les capacités de généralisation de la technique d'apprentissage automatique. Comme mentionné précédemment et comme l'illustrent davantage les résultats de SALAMA x dans le Tableau 4, on peut trouver un certain nombre d'analyses erronées dans l'annotation de HCS. Plutôt que d'imiter complètement les propriétés des données que l'approche d'apprentissage automatique utilise pour entraîner son modèle, elle généralise implicitement les données et filtre le bruit.

Un examen plus approfondi de la production de MBSMA-s révèle certaines tendances générales. Environ la moitié des erreurs sont commises par MBSMA-s soit en introduisant un groupe de préfixes là où il ne devrait pas y en avoir (36 %) soit en jugeant mal la longueur du groupe de préfixes (18 %). MBSMA-s échoue à identifier un groupe de préfixes 22 % du temps et l'attache simplement à la racine. Cela se produit également 18 % du temps pour le groupe de suffixes. Ce n'est que très rarement que MBSMA-s est incapable de récupérer le bon lemme à partir d'une représentation de surface correctement segmentée, soulignant sa capacité à restaurer une forme de racine de surface dans sa représentation lexicale sous-jacente.

## 5.2 L'évaluation comme outil lexicographique

Maintenant que nous avons établi l'exactitude de l'analyseur morphologique swahili sur une base purement quantitative, nous nous tournons vers son évaluation en tant qu'outil de lexicographie. Dans cette discussion, nous nous concentrerons sur les capacités de lemmatisation de l'analyseur morphologique et discuterons des temps de traitement, de la récupérabilité et de la découverte de lemmes dans le contexte de la lexicographie. Nous nous référons à deux aspects du lemmatiseur en tant qu'outil de lexicographie :

Le lemmatiseur en tant que composant dans un CQP : nous voulons que l'outil puisse lemmatiser rapidement et avec précision tous les mots d'un corpus, afin que les exemples de contextes pour une entrée de dictionnaire/lemme donnée puissent être facilement recherchés et inclus dans la description. Nous considérons cela comme une tâche hors ligne.

Le lemmatiseur comme outil de consultation de dictionnaire numérique : un utilisateur devrait pouvoir entrer une forme de mot fléchie dans l'interface de recherche. Cette forme de mot est ensuite lemmatisée à la volée et son lemme associé est recherché dans le dictionnaire. Ceci est considéré comme une tâche en ligne.

En particulier, ce dernier objectif exige que le lemmatizer soit rapide. Les délais de traitement sont heureusement assez favorables pour MBSMA-s. Sur une machine standard Duo Core 2Ghz, le système est capable de lemmatiser plus de 70 mots par seconde, en utilisant environ 64Mo de mémoire interne. La vitesse et l'utilisation de la mémoire peuvent être encore optimisées en utilisant des paramètres algorithmiques plus efficaces avec un impact négatif minimal sur son exactitude.

Outre la vitesse de traitement, nous identifions également un autre paramètre pour évaluer le lemmatiseur en tant qu'outil lexicographique, à savoir la récupérabilité, littéralement définie comme sa capacité à récupérer les formes de mots pour un lemme donné. Lors de la compilation du dictionnaire, nous voulons être en mesure de fournir au lexicographe autant de phrases d'exemple correctes que possible pour une entrée de dictionnaire donnée. Le lemmatizer peut être d'une grande aide dans cette tâche.

Nous pouvons quantifier la performance de récupérabilité d'un lemmatiseur en effectuant une expérience contrôlée : nous regroupons les formes de mot dans l'ensemble d'évaluation annoté manuellement selon le lemme. Nous ne considérons que les lemma qui sont associés à au moins deux formes de mots distinctes dans l'ensemble d'évaluation, comme dans l'exemple (6).

(6) umba: alituumba aliumba aliwaumba aliyemuumba

Nous examinons ensuite la sortie du lemmatiseur MBSMA-s et regroupons de manière similaire les formes de mots selon leur lemme prédit, comme dans l'exemple (7).

(7) umba: aliumba aliwaumba aliyemuumba itayumba uliyumba

Nous remarquons trois problèmes dans (7) : la forme de mot alituumba qui aurait dû figurer dans cette liste, n'y est pas, tandis que les formes de mots itayumba et uliyumba sont erronément associées au lemme umba. Nous pouvons quantifier les performances de récupération du lemmatiseur en calculant la précision et le rappel:

La précision compte le nombre de formes de mots correctes récupérées par le lemmatiseur et le divise par le nombre total de lemmes trouvés. Dans l'exemple (7), la précision serait de 3/5 ou 60%.

Le rappel compte à nouveau le nombre de formes de mots correctement associées par le lemmatiseur au lemme en question et le divise par le nombre de lemmes qui auraient dû être récupérés, c'est-à-dire le nombre de formes de mots dans l'exemple (6). Pour les prédictions de l'exemple (7), le lemmatiseur obtient un score de rappel de 3/4 ou 75%.

Si nous effectuons ce calcul pour chaque lemme de l'ensemble d'évaluation et que nous faisons la moyenne des scores, nous obtenons une certaine compréhension de la performance du lemmatiseur en termes de récupérabilité (voir Tableau 5), et nous constatons que MBSMA-s se compare favorablement à SALAMA x. Le score de précision indique que neuf formes de mot sur dix fournies par le lemmatiseur sont des flexions correctes du lemme, tandis que le score de rappel montre que le lemmatiseur échoue en moyenne à récupérer seulement deux formes de mot sur dix pour un lemme donné.

Tableau 5 : Quantification de la récupérabilité du lemmatiseur

p12-01.png

Un dernier aspect du lemmatizer comme outil de CQP concerne la découverte de nouveaux lemmas. Non seulement nous voulons que le lemmatiseur mette en relation des formes de mots avec des lemmes existants, mais nous voulons aussi qu'il soit capable de découvrir de nouveaux lemmes qui ne sont pas encore décrits dans le dictionnaire.

Pour évaluer le lemmatiseur sous cet angle, nous réalisons une autre expérience contrôlée, en utilisant à nouveau l'ensemble d'évaluation annoté manuellement. Nous énumérons tous les lemmas dans l'ensemble d'évaluation et supprimons ensuite toutes les formes de mots associées à ces lemmas dans l'ensemble d'entraînement. Cela signifie que l'ensemble d'évaluation ne contient que des formes de mots pour des lemmes pour lesquels aucune preuve linguistique n'existe dans l'ensemble d'entraînement. Après avoir réentraîné le système sur le nouvel ensemble d'entraînement désavantagé, nous pouvons estimer les performances de MBSMA-s en tant que technique de découverte de lemmes, en calculant combien de lemmes de l'ensemble d'évaluation sont encore correctement trouvés.

Le tableau 6 présente les résultats de cette expérience. Nous fournissons également des résultats extrapolés d'une expérience similaire, utilisant une méthode probabiliste semi-supervisée (Lindén 2008). Notez qu'il ne s'agit pas d'une comparaison directe — puisque différentes techniques d'évaluation et jeux de données ont été utilisés — et qu'elle ne sert donc que de ligne directrice pour interpréter les scores pour MBSMA-s. Le score exprime le pourcentage de lemmes inconnus qui ont été correctement identifiés. Les résultats pour MBSMA-s sont encourageants.

Tableau 6 : Quantification de la capacité de découverte du lemmatiseur

p13-01.png

## 6. Discussion et travaux futurs

Au mieux de nos connaissances, les résultats de recherche présentés ci-dessus décrivent la première tentative de construire un analyseur morphologique complet basé sur des données pour une langue bantoue. Il améliore les approches à base de règles précédentes en termes de temps de développement et d'exactitude, ainsi que dans sa capacité à gérer les formes de mots pour des lemmes non vus auparavant.

Nous avons démontré comment cela peut être réalisé avec relativement peu d'effort manuel, et les résultats expérimentaux montrent que la méthode se compare favorablement à une technique basée sur des règles méticuleusement conçues, même lorsqu'elle est entraînée sur la base de sa sortie. En définissant le problème de l'analyse morphologique basée sur les données au niveau de la syllabe, plutôt qu'au niveau du caractère, nous avons en outre montré comment les techniques généralement conçues pour le traitement des langues indo-européennes peuvent également être ajustées pour fonctionner pour les langues bantoues. Le système montre des résultats prometteurs en tant qu'outil lexicographique : le lemmatiseur donne des résultats encourageants lorsqu'il est considéré comme un outil d'annotation de corpus et peut donc être considéré comme un complément utile à un CQP. De plus, le lemmatiseur permet la découverte de lemmes précédemment non enregistrés et peut également fonctionner comme un composant dans une interface pour la consultation de dictionnaire.

La performance du système peut sans aucun doute encore être améliorée. Le système actuel a été entraîné sur un corpus de swahili automatiquement annoté.

Les résultats expérimentaux montrent que l'algorithme d'apprentissage automatique est dans une certaine mesure capable de filtrer le bruit dans les données, nous pensons cependant que des données d'entraînement plus propres peuvent améliorer significativement l'exactitude de l'analyseur morphologique induit.

Au cours du développement de l'analyseur morphologique, nous avons fait quelques abstractions importantes et nécessaires. Dans le contexte de la construction d'un lemmatiseur, il n'est pas problématique de limiter le système à reconnaître des groupes entiers de préfixe et de suffixe. Un véritable analyseur morphologique devrait cependant aussi être capable de segmenter et d'étiqueter les affixes individuels. À cette fin, la construction d'une grande base de données morphologiques swahili serait la bienvenue, de portée similaire à celle de CELEX. Nous sommes confiants que l'analyseur morphologique décrit dans cet article peut aider de manière significative la construction de ces données en fournissant un pré-processeur automatique rapide et précis à l'annotation manuelle.

## Système de démonstration et remerciements

Un système de démonstration pour le système MBSMA-s peut être trouvé sur le site web d'AfLaT (http://aflat.org/?q=node/241).

Guy De Pauw est financé en tant que chercheur postdoctoral de la Fondation pour la Recherche – Flandre (FWO). Gilles-Maurice de Schryver aimerait remercier l'Université de Gand pour son soutien continu à ses expéditions sur le terrain en Afrique du Sud. Les deux auteurs tiennent également à remercier Naomi Maajabu (http://aflat.org) pour ses efforts d'annotation.

## Notes de fin

1. Pour une démonstration en ligne du tagger swahili, consulter http://aflat.org/?q=node/10

2. Pour une démonstration en ligne de l'outil d'étiquetage en sotho du Nord, voir http://aflat.org/?q=node/177

## Notes

* Une version antérieure de cet article a été présentée à la Treizième Conférence Internationale de l'Association Africaine de Lexicographie, organisée par le Bureau du Woordeboek van die Afrikaanse Taal, Stellenbosch, République d'Afrique du Sud, 1–3 juillet 2008.

## Références

Anderson, W.A., P.M. Kotzé and A.E. Kotzé. 2007. Application and Testing of Performance Enhancing Morphological Analysis Techniques. Paper presented at the LSSA/SAALA/SAALT Joint Annual Conference, held at the North-West University, Potchefstroom, Republic of South Africa, 4–6 July 2007.

Baayen, R.H., R. Piepenbrock and L. Gulikers. 1995. The Celex Lexical Database (Release2) [CD-ROM]. Philadelphia: University of Pennsylvania, Linguistic Data Consortium.

Bosch, S.E., J. Jones, L. Pretorius and W.A. Anderson. 2006. Resource Development for South African Bantu Languages: Computational Morphological Analysers and Machine-Readable Lexicons.

Roux, J. (Ed.). 2006. Proceedings of the Workshop on Networking the Development of Language Resources for African Languages, LREC 2006: 38-43. Genoa: ELRA.

Christ, O. 1994. A Modular and Flexible Architecture for an Integrated Corpus Query System. Proceedings of COMPLEX'94: 3rd Conference on Computational Lexicography and Text Research: 23-32. Budapest: Hungarian Academy of Sciences, Linguistics Institute.

Creutz, M., K. Lagus, K. Lindén and S. Virpioja. 2005. Morfessor and Hutmegs: Unsupervised Morpheme Segmentation for Highly-Inflecting and Compounding Languages.

Langemets, M. and P. Penjam (Eds.). 2005. Proceedings of the Second Baltic Conference on Human Language Technologies: 107-112. Tallinn: Tallinn University of Technology.

De Pauw, G., G.-M. de Schryver and P.W. Wagacha. 2006. Data-driven Part-of-speech Tagging of Kiswahili.

Sojka, P. et al. (Eds.). 2006. Proceedings of Text, Speech and Dialogue, 9th International Conference: 197-204. Berlin: Springer.

De Pauw, G., T. Laureys, W. Daelemans and H. van Hamme. 2004. A Comparison of Two Different Approaches to Morphological Analysis of Dutch. Proceedings of the Seventh Meeting of the ACL Special Interest Group in Computational Phonology: 62-69. Barcelona: ACL.

De Pauw, G. and P.W. Wagacha. 2007. Bootstrapping Morphological Analysis of Gĩkũyũ Using Unsupervised Maximum Entropy Learning. Proceedings of the Eighth INTERSPEECH Conference, Antwerp, Belgium.

De Pauw, G., P.W. Wagacha and D.A. Abade. 2007. Unsupervised Induction of Dholuo Word Classes using Maximum Entropy Learning.

Getao, K. and E. Omwenga (Eds.). 2007. Proceedings of the 1st International Conference in Computer Science and ICT: 139-143. Nairobi: University of Nairobi.

De Schryver, G.-M. and G. De Pauw. 2007. Dictionary Writing System (DWS) + Corpus Query Package (CQP): The Case of TshwaneLex. Lexikos 17: 226-246.

Elwell, R. 2006. Finite State Methods for Bantu Verb Morphology. Proceedings of the Texas Linguistics Society X, Austin.

Elwell, R. 2008. Using Syllables as Features in Morpheme Tagging in Swahili. Proceedings of the Fifth Midwest Computational Linguistics Colloquium, East Lansing.

Gelbukh, A. (Ed.). 2008. Computational Linguistics and Intelligent Text Processing: 9th International Conference, CICLing 2008 Proceedings. Berlin: Springer.

Goldsmith, J. 2001. Unsupervised Learning of the Morphology of a Natural Language. Compututational Linguistics 27: 153-198.

Google. 2008. Google Search Engine [online]. http://google.com/.

Hillewaert, S., P. Joffe and G.-M. de Schryver. 2008. Kamusi ya Kiswahili — Kiingereza Katika Mtandao/Online Swahili–English Dictionary [online]. http://africanlanguages.com/swahili/.

Hurskainen, A. 1992. A Two-Level Computer Formalism for the Analysis of Bantu Morphology: An Application to Swahili. Nordic Journal of African Studies 1: 87-119.

Hurskainen, A. 1996. Disambiguation of Morphological Analysis in Bantu Languages. Proceedings of the 16th Conference on Computational Linguistics: 568-573. Copenhagen: ACL.

Hurskainen, A. 2004. Swahili Language Manager: A Storehouse for Developing Multiple Computational Applications. Nordic Journal of African Studies 13: 363-397.

Hurskainen, A. 2004a. HCS 2004 — Helsinki Corpus of Swahili. Compilers: Institute for Asian and African Studies (University of Helsinki) and CSC.

Hurskainen, A. and R. Halme. 2001. Mapping Between Disjoining and Conjoining Writing Systems in Bantu Languages: Implementation on Kwanyama. Nordic Journal of African Studies 10: 399-414.

Kamusi Project. 2008. The Internet Living Swahili Dictionary [online]. http://kamusiproject.org/.

Kilgarriff, A. et al. 2008. Sketch Engine [online]. http://sketchengine.co.uk/.

Koskenniemi, K. 1983. Two-level Morphology: A General Computational Model for Word-form Recognition and Production. Helsinki: University of Helsinki, Department of General Linguistics.

Kotzé, P.M. and W.A. Anderson. 2005. A Computational Morphological Analyser for Northern Sotho Deverbative Nouns: Applying Xerox Finite-state Software to Traditional Grammar. South African Journal of African Languages 25: 59-70.

Lindén, K. 2008. A Probabilistic Model for Guessing Base Forms of New Words by Analogy.

Gelbukh, A. (Ed.). 2008: 106-116.

Maphosa, M. 2002. Word Division and Orthography as Some of the Factors Posing Challenges in the Development of the Ndebele Grammatical Parser. Paper presented at the Seventh International Conference of the African Association for Lexicography, organized by the Dictionary Unit of South African English, Rhodes University, Grahamstown, Republic of South Africa, 8–10 July 2002. For an abstact, see the AFRILEX 2002 conference brochure, 23-24.

Masaaki, N. 1999. A Japanese Morphological Analysis Method Using a Statistical Language Model and an N-best Search Algorithm. Transactions of Information Processing Society of Japan 40: 3420-3431.

Muhirwe, J. 2007. Computational Analysis of Kinyarwanda Morphology: The Morphological Alternations.

Kizza, J.M. et al. (Eds.). 2007. Special Topics in Computing and ICT Research: Strengthening the Role of ICT in Development: 78-87. Kampala: Fountain Publishers.

Ngugi, K., W. Okelo-Odongo and P.W. Wagacha. 2005. Swahili Text-to-Speech System. African Journal of Science and Technology 6(1): 80-89.

Oflazer, K. 2008. Statistical Machine Translation into a Morphologically Complex Language.

Gelbukh, A. (Ed.). 2008: 376-388.

Pretorius, L. and S.E. Bosch. 2007. Containing Overgeneration in Zulu Computational Morphology.

Vetulani, Z. (Ed.). 2007. Human Language Technologies as a Challenge for Computer Science and Linguistics, Proceedings of 3rd Language and Technology Conference: 54-58. Poznan: Wydawnictwo Poznańskie Sp. z o.o.

Ridings, D. and W. Mavhu. 2002. Problems and Challenges Encountered when Developing a Morphological Parser for the Shona Language. Paper presented at the Seventh International Conference of the African Association for Lexicography, organized by the Dictionary Unit of South African English, Rhodes University, Grahamstown, Republic of South Africa, 8–10 July 2002. For an abstact, see the AFRILEX 2002 conference brochure, 24-26.

Taljard, E. and S.E. Bosch. 2005. A Comparison of Approaches Towards Word Class Tagging: Disjunctively vs Conjunctively Written Bantu Languages. Proceedings of the Conference on Lesser Used Languages and Computer Linguistics, Bolzano.

Van den Bosch, A. and W. Daelemans. 1999. Memory-based Morphological Analysis. Proceedings of the 37th Annual Meeting of the Association for Computational Linguistics: 285-292. Maryland: ACL.

Van den Bosch, A., E. Marsi and A. Soudi. 2007. Memory-based Morphological Analysis and Partof-speech Tagging of Arabic.

Soudi, A. et al. (Eds.). 2007. Arabic Computational Morphology: Knowledge-based and Empirical Methods: 203-219. Berlin: Springer.
