> Machine translation (fr) of "Institutional Repositories in the Linked Open Data Cloud" by Grant Miller, Laurette Pretorius, https://upjournals.up.ac.za/index.php/dhasa/article/view/4035, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, fix-qwen3.6-27b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Dépôts institutionnels dans le Nuage de Données Ouvertes Liées

Grant Miller, Laurette Pretorius

**Affiliations**  
Miller, Grant  
School of Computing, College of Science, Engineering  
& Technology, University of South Africa, Gauteng,  
South Africa  
  
Pretorius, Laurette  
School of Computing, College of Science, Engineering  
& Technology, University of South Africa, Gauteng,  
South Africa  


## Résumé

Nous pensons que la richesse des ressources de recherche en humanités numériques disponibles dans les dépôts institutionnels en Afrique australe est largement négligée car elle n’est pas explorable par machine telle que définie par (Berners-Lee 2006). Nous soutenons que l'extraction de la recherche des Dépôts Institutionnels, que (Berners-Lee 2006) décrit comme des données liées « une étoile », puis l'enrichissement de cette recherche et son stockage sous forme de tuples dans un triple store (magasin de données RDF) exposera la recherche à un public plus large, la rendra explorable par machine et l'intégrera dans un réseau plus large de Données Liées, connu sous le nom de Nuage de Données Liées Ouvertes (LODC).

Notre approche consiste à utiliser des blocs de construction de logiciels sous licences de logiciels libres et open source (FLOSS) et à créer un pipeline qui peut potentiellement transformer tout dépôt institutionnel en un triple store, qui peut être publié sur Internet dans le cadre du LODC.

Notre processus de transformation prend en compte les institutions sous-dotées en utilisant des composants FLOSS et en exploitant les ressources numériques déjà publiées sur Internet afin de faire passer les travaux de recherche de données liées une étoile à des données liées cinq étoiles dans la taxonomie des données liées de (Berners-Lee 2006).

## Mots-clés

Graphe de connaissances, Savoir scientifique, Libre accès, Données ouvertes liées, Ressource

## Cadre de description

## 1 Introduction

Notre recherche multidisciplinaire se déroule à l'intersection de ces concepts fondamentaux : les Humanités Numériques (DH), les Dépôts Institutionnels en Libre Accès (OAIR), les Graphes de Connaissances (KG) et le LODC.

Dans son sens le plus large, la recherche en DH se compose de deux composantes principales : les données sous forme d’actifs numériques et de ressources électroniques d’une part, et les technologies sémantiques et du Web sémantique qui peuvent être utilisées ensemble pour explorer ces données, d’autre part.

Les technologies sémantiques constituent une famille de technologies assez diversifiée qui existe depuis longtemps et qui vise à aider à dériver du sens à partir de l'information. Les exemples sont le traitement du langage naturel (NLP), l'exploration de données, l'intelligence artificielle (IA), le marquage des catégories et la recherche sémantique. Les technologies du Web sémantique sont une famille de normes technologiques très spécifiques du World Wide Web Consortium (W3C) qui sont conçues pour décrire et relier des données sur le Web et à l'intérieur des entreprises. Ces normes comprennent un modèle de données flexible (RDF), des langages de schéma et d'ontologie pour décrire les concepts et les relations (RDFS et OWL), un langage de requête (SPARQL), un langage de règles (RIF), un langage de marquage des données à l'intérieur des pages Web (RDFa), etc. [1] Nous sommes spécifiquement d’avis qu’un manque de technologies linguistiques limite la recherche en DH disponible pour cette langue. Notre avis est que la disponibilité à la fois des ressources électroniques et des outils linguistiques est essentielle pour promouvoir la recherche novatrice dans la mesure où elle permet de poser des questions complètement nouvelles. Ainsi, pour une recherche DH réussie, les aspects fondamentaux suivants doivent être disponibles:

1. données compréhensibles par machine

2. les outils linguistiques pour poser des questions innovantes sur ces données

Nous adoptons une vision de haut niveau lorsque nous considérons les OAIR, et nous les considérons comme des dépôts numériques de recherche. La recherche disponible dans ces dépôts est aussi diversifiée que les facultés et les chercheurs affiliés à l'institution. (Suber 2012) affirme que « la littérature en libre accès (OA) est numérique, en ligne, gratuite et libre de la plupart des restrictions de droit d'auteur et de licence. » La plupart des Dépôts Institutionnels Universitaires ont au moins des ressources partiellement en libre accès, ce qui dépend généralement de leur niveau d'engagement envers la philosophie du libre accès. La partie OA de ces dépôts nous intéresse parce qu'ils ne nécessitent pas d'autorisations spéciales pour y accéder; la licence est ouverte, ce qui nous permet d'améliorer et de republier. Nous pensons qu'il est important de respecter le modèle de droit d'auteur et de licence sous lequel la recherche a été publiée. La partie des dépôts institutionnels qui a été fermée, en ce sens qu'elle nécessite une connexion valide pour y accéder ou qu'un modèle de licence restrictive est en place, est donc omise de notre recherche.

Le dépôt institutionnel de l'UNISA (UIR) est l'un de ces dépôts qui contient des ressources en libre accès et des ressources fermées. Nous avons utilisé la partie OA de l'UIR comme base pour un corpus qui pourrait être utilisé pour l'expérimentation. Nous désignons ce corpus par OAUIR, qui fait référence à la partie en libre accès du dépôt institutionnel de l'UNISA.

Un objectif clé de notre recherche était de nous assurer que nos résultats seraient consultables par machine. À la base du concept de recherche par machine se trouve d'abord l'idée que les données doivent être 'compréhensibles' par une machine avant de pouvoir être parcourues, recherchées et explorées. Alors que les banques de données traditionnelles, telles que les bases de données relationnelles, peuvent être utilisées pour stocker ces informations, il existe une technologie beaucoup plus flexible, concise et standardisée pour stocker des données pour le traitement des machines. Linked Data est un concept formulé par Tim Berners-Lee, qui est responsable de l'invention de l'Internet. (Berners-Lee 2006) a proposé le concept de Linked Data (LD), où il définit les règles fondamentales pour lier les données de manière compréhensible par machine sur l'Internet. La liste suivante résume les règles de Berners-Lee :

2. Utilisez des URI HTTP : Cette règle indique que les URI doivent utiliser le protocole HTTP (HyperText Transfer Protocol) qui est le protocole standard utilisé pour Internet.

3. Mettre des informations à disposition sur le Web via un URI : Cette règle souligne la nécessité de rendre disponibles à la fois les ontologies et les jeux de données effectifs sur Internet à l'aide d'URIs.

4. Faites des liens partout : Cette règle énonce la nécessité de relier les informations sur Internet.

(W3C 2014) ont fait évoluer légèrement cette définition pour inclure Internationalized Resource Identifier (IRI) qui étend le concept URI pour inclure le codage pour inclure tous les caractères Unicode mais maintient la syntaxe définie dans RFC3987-2005 par (Duerst & Suignard 2005). Cette extension permet l'adoption mondiale des IRI en raison du vaste support linguistique fourni par Unicode, (Unicode-org 2020). Cependant, nous devons mentionner qu'il existe encore des langues non prises en charge et qu'Unicode ne prend pas actuellement en charge le codage universel du texte, (Unicode-org 2022).

À l'intersection de LD et OA, nous trouvons Linked Open Data (LOD) qui est une unification de ces termes, fournissant des données liées qui sont en libre accès. Nous abordons ce sujet plus en détail dans la Section 3.

(W3C 2014) a affiné les concepts de Berners-Lee en définissant le Resource Description Framework (RDF), qui énonce "Un triplet RDF est constitué de trois composantes :

le sujet, qui est un IRI ou un nœud vide

le prédicat, qui est un IRI

l'objet, qui est un IRI, un littéral ou un nœud vide

Ce concept d'un RDF est visualisé dans la Figure 1 et un exemple est montré dans la Figure 2.

p02-01.png

Figure 1 : Triple RDF (W3C 2014)

(W3C 2014) décrit en outre les triplets RDF comme « La structure de base de la syntaxe abstraite est un ensemble de triplets, chacun composé d'un sujet, d'un prédicat et d'un objet. Un ensemble de tels triplets est appelé un graphe RDF. Un graphe RDF peut être visualisé comme un diagramme de nœuds et d'arcs orientés, dans lequel chaque triplet est représenté comme un lien nœud-arc-nœud. » Cette définition de sujet-prédicat-objet peut également être appelée un triplet RDF en raison des trois entités qui constituent la définition RDF. À la suite de cela, nous désignons une collection de triplets sous le terme de magasin de triplets. Ces magasins de triplets RDF sont des entrepôts de données conçus spécifiquement pour les données liées.

'Un KG, également connu sous le nom de réseau sémantique, représente un réseau d'entités du monde réel - c'est-à-dire des objets, des événements, des situations ou des concepts - et illustre la relation entre eux. Cette information est généralement stockée dans une base de données de graphes et visualisée comme une structure de graphe, ce qui a donné naissance au terme « graphe » de la connaissance. Un KG est constitué de trois composants principaux : les nœuds, les arêtes et les étiquettes. N'importe quel objet, lieu ou personne peut être un nœud. Une arête définit la relation entre les nœuds » (IBM 2021). Par exemple, un nœud pourrait être une personne, comme Berners-Lee, et un objet comme l'Internet. Une arête permettrait de catégoriser la relation comme invention, entre Berners-Lee et Internet (voir Figure 2). Comme dans la Figure 1, ces nœuds connectés par une arête dirigée sont analogues à la définition d'un triplet RDF.

'Le cœur du KG est un modèle de connaissances – une collection de descriptions interliées de concepts, d'entités, de relations et d'événements où :'

Les descriptions ont une sémantique formelle qui permet à la fois aux personnes et aux ordinateurs de les traiter de manière efficace et non ambiguë ;

Les descriptions contribuent les unes aux autres, formant un réseau, où chaque entité représente une partie de la description des entités qui lui sont liées;

p03-01.png

Figure 2 : Exemple de triplet RDF

Des données diverses sont connectées et décrites par des métadonnées sémantiques selon le modèle de connaissances. ' (Ontotext.com 2018)

Par conséquent, dans cet article, un entrepôt de triplets RDF peut être décrit comme un KG.

Les KG qui utilisent le standard ouvert RDF peuvent être interrogés en utilisant SPARQL, qui est un autre standard ouvert du W3C. (W3C 2013) indique que SPARQL est « un ensemble de spécifications qui fournissent des langages et des protocoles pour interroger et manipuler le contenu des graphes RDF sur le Web ou dans un magasin RDF ». L'un des principaux atouts de la définition de requête SPARQL est de permettre des requêtes à travers des magasins de triplets RDF distribués, également connus sous le nom de requêtes fédérées.

Ainsi, à l'intersection de DH, OAIR, KGs et LD se trouve la capacité d'interroger ces données lisibles par machine de manière plus sophistiquée. En effet, effectuer des requêtes sophistiquées en utilisant des données compréhensibles par la machine est au cœur du succès de DH. Dans cet article, nous présentons un pipeline qui convertit un OAIR en un KG basé sur FLOSS, afin qu'il soit réutilisable dans tout environnement à ressources limitées.

La structure de cet article est la suivante : la section 2 couvre brièvement les travaux connexes sur les KGs. La section 3 introduit le LODC. La section 4 constitue le corps de l'article et présente le pipeline de transformation d'un LOD d'une étoile à un LOD de cinq étoiles. Dans la section 5, nous discutons des résultats de notre pipeline et la section 6 conclut l'article et discute des travaux futurs.

## 2 Travaux connexes

Bien que des recherches approfondies sur les KG aient été menées ces dernières années, il est hors du cadre de cet article de fournir un aperçu complet. Des exemples bien connus sont Google, premier grand moteur de recherche à adopter le KG pour la recherche (Singhal 2012), Bing qui a mentionné que leur moteur de recherche populaire Bing[2] utilise un KG pour la recherche (Microsoft.com 2017) et Amazon a révélé (Flint 2021) qu'Amazon Alexa[3] a été construit en utilisant un KG. Il convient de noter que ces implémentations (Google Search, Microsoft Bing et Amazon Alexa) de KGs permettent des recherches publiques ; toutefois, les KGs sous-jacents (magasins de triplets) qui alimentent ces moteurs de recherche restent propriétaires et donc fermés.

Semantic Scholar[4] et Microsoft Academic KG[5] sont des exemples de moteurs de recherche académiques basés sur un KG qui est utile pour interroger des articles académiques. Le Microsoft Academic KG (Färber 2019) et (Färber & Ao 2022) est disponible pour les requêtes SPARQL[6] et peut donc être considéré comme faisant partie du LODC. Malheureusement, ce n'est pas le cas de Semantic Scholar, qui n'expose pas leur KG sous-jacent à l'aide d'un point de terminaison SPARQL et ne peut donc pas être considéré comme faisant partie du LODC.

Des exemples de KGs appliqués aux ressources de bibliothèques telles que les dépôts institutionnels sont (Sadeghi et al. 2017), (Zhang 2019) et (Jin & Sandberg 2019), ce qui soutient davantage notre approche.

## 3 Nuage de données ouvertes liées

Le LODC est une collection de KG construits sur des normes ouvertes bien définies, telles que la norme W3C RDF, et adhère à la philosophie OA. (Berners-Lee 2006) a poursuivi sa définition des données liées et a décrit cette taxonomie à cinq niveaux, que nous appelons la classification 5 étoiles des données ouvertes liées (Berners-Lee 2006):

Le LOD deux étoiles (⋆⋆) désigne des données structurées lisibles par machine. Par exemple, utiliser Excel au lieu d'un scan d'image d'un tableau.

Le LOD à une étoile (⋆) désigne des données dans n'importe quel format qui sont publiées sur Internet avec une licence ouverte. L’utilisation d’une licence ouverte qualifie ces données d’Open Data.

Le niveau trois étoiles (⋆ ⋆ ⋆) désigne des données structurées lisibles par machine dans un format non propriétaire. Par exemple, en utilisant un format Comma Separated Values (CSV) au lieu du format propriétaire de Microsoft.

LOD de quatre étoiles (⋆ ⋆ ⋆⋆) fait référence à tout ce qui précède et inclut l'utilisation de normes ouvertes du W3C (RDF et SPARQL) pour identifier les choses, afin que les personnes puissent pointer vers vos données.

Le LOD cinq étoiles (⋆ ⋆ ⋆ ⋆ ⋆) désigne tout ce qui précède et les données sont liées aux LOD d'autres personnes pour fournir un contexte.

La figure 3 montre visuellement cette classification des données liées.

C'est le niveau LOD à cinq étoiles (⋆ ⋆ ⋆ ⋆ ⋆) qui fixe la norme pour le LODC, qui est l'assemblage de KGs publiées ouvertement qui sont interconnectées sur Internet et qui offrent la plus grande valeur pour la recherche par machine. Pour commencer à saisir l’étendue de ce nuage de données (McCrae 2021) fournit une petite visualisation, illustrée à la figure 4, et cela montre uniquement les KG qui ont été soumis et qui respectent ces lignes directrices:

Il doit y avoir des URI http:// (ou https://) résolubles.

La résolution de ces URI doit renvoyer, avec ou sans négociation de contenu, des données RDF dans l'un des formats RDF populaires (RDFa, RDF/XML, Turtle, N-Triples).

Le jeu de données doit contenir au moins 1000 triplets.

L'ensemble de données doit être connecté via des liens RDF à un ensemble de données qui est déjà dans le diagramme. Cela signifie que votre jeu de données doit utiliser des URI de l'autre jeu de données, ou vice versa. Nous exigeons arbitrairement au moins 50 liens.

L’accès à l’ensemble des données doit être possible via le crawling RDF, via un dump RDF ou via un endpoint SPARQL.

Le diagramme du LODC, présenté dans la Figure 3, contient 1301 KGs avec 16283 liens entre ces KGs, en date de mai 2021, (McCrae 2021). Il ne s'agit en aucun cas d'une vue d'ensemble complète du LODC, mais plutôt d'un échantillonnage qui nous permet de commencer à appréhender l'ampleur et la profondeur du LODC.

p04-01.png

Figure 3 : taxonomie 5 étoiles (Berners-Lee 2012)

À la base des KGs LODC se trouvent les vocabulaires qui ont été utilisés pour les définir. (Vandenbussche et al. 2017) organise une vue de ces vocabulaires ouverts liés (LOV) comme le montre la figure 5, qui contient 777 vocabulaires. Au centre du diagramme LOV, nous trouvons une ontologie bien utilisée, l'ontologie des termes Dublin Core (dcterms)[7], qui a été l'une des premières ontologies à être adoptée sur Internet. Les ontologies Dublin Core sont sous licence Creative Commons[8], et donc disponibles pour le partage et l'adaptation tant qu'il y a attribution et toute redistribution devrait être sous la même licence Creative Commons.

Nous considérons les ontologies comme fournissant le vocabulaire avec lequel nous pouvons décrire les données, donc l'utilisation d'une ontologie bien adoptée nous permet de nous connecter avec un groupe plus large de chercheurs. Plus formellement, (W3C 2015) affirme que « les vocabulaires sont utilisés pour classer les termes qui peuvent être utilisés dans une application particulière, caractériser les relations possibles et définir les contraintes possibles sur l'utilisation de ces termes ».

(W3C 2015) déclare également que "La tendance est d'utiliser le mot 'ontologie' pour une collection de termes plus complexe et peut-être assez formelle, tandis que 'vocabulaire' est utilisé lorsque ce formalisme strict n'est pas nécessairement utilisé ou seulement dans un sens très large.Les vocabulaires sont les blocs de construction de base pour les techniques d'inférence sur le Web sémantique."

Notre décision d'utiliser le Dublin Core comme notre ontologie principale était basée sur ces raisons. À savoir, l'adoption généralisée et la licence Creative Commons.

Nous discutons maintenant de la manière dont ces différents concepts ont été consolidés dans notre pipeline de transformation.

## 4 Pipeline de transformation

Conceptuellement, la transformation des données Open Data disponibles dans l'OAUIR était notre point de départ, et ces données devaient être traitées et enrichies par le système de classification de (Berners-Lee 2006) pour produire le résultat final. La représentation graphique de ce processus de conversion est présentée dans la Figure 6.

Avant de passer en revue les documents découverts sur l'OAUIR et de discuter de leur classification, il est important de noter que nous avons découvert plusieurs fichiers images (JPEG, PNG et apparentés) qui tombent en dessous de la classification une étoile. Ces ressources ont été exclues de l'analyse approfondie en raison de nos ressources limitées, et nous avons choisi de nous concentrer sur la majorité des ressources disponibles.

Nous avons utilisé une file d'attente de messages (RabbitMQ[9]) pour coupler de manière lâche plusieurs microservices et créer un pipeline de transformation. Cette collection de microservices utilisant des messages qui contenaient l'état du processus nous a permis de développer des microservices dédiés sans état pour effectuer des tâches spécifiques du pipeline. L'utilité des microservices sans état est qu'ils permettent une scalabilité horizontale.

Au fur et à mesure que nous développions notre pipeline, nous avons découvert que nous avions besoin d'un état partagé, surtout pour réduire le temps de traitement lors de l'enrichissement des ressources. Nous avons choisi d'utiliser Redis[10], sous licence BSD à trois clauses[11], comme notre magasin clé-valeur en mémoire pour stocker l'état, tel qu'un mot avec sa définition. Notre utilisation de ce magasin de données en mémoire pour rechercher un mot avec sa définition nous a empêchés d'appeler des API accessibles au public qui étaient lentes à répondre. Les API Internet publiques mettaient souvent plusieurs secondes à répondre, et étaient toujours limitées en débit. Nous avons développé du code pour surveiller et respecter les taux d'appel des API externes. L'utilisation d'un cache pour stocker ces résultats nous a aidés à rester dans les limites de la fréquence d'appel maximale de ces API. Cela conduit à d'autres défis, tels que la nécessité de mettre ces demandes en file d'attente. Une autre approche que nous avons également utilisée était d'avoir un service préféré et un service alternatif. Le microservice utiliserait le service préféré jusqu'à ce qu'il utilise le quota autorisé, puis passerait automatiquement au service secondaire. Lorsque le service principal deviendrait de nouveau disponible, le service passerait à son utilisation. Cela a bien fonctionné, sauf lorsque le primaire et le secondaire ont épuisé leurs quotas. Lorsque cela se produisait, nous devions suspendre le traitement pendant une journée, pour recevoir de nouveaux quotas, avant de reprendre.

p05-01.png

Figure 4: (Vandenbussche et al. 2017) Vocabulaires ouverts liés

Dans notre environnement à ressources limitées, qui utilisait un volume physique partagé pour les puits de données (Fuseki triple store et cluster Elasticsearch) et qui a par conséquent fréquemment connu une utilisation à 100 %, provoquant un blocage des écritures au niveau du disque. La meilleure façon d'y remédier aurait été d'utiliser des disques séparés pour chacun des puits de données et, comme chacun d'entre eux est un service à part entière, il faudrait les séparer de l'environnement virtuel où fonctionne le pipeline d'enrichissement de base. Idéalement, l’ensemble de notre pipeline devrait être situé dans la même région et le même centre de données dans un environnement cloud afin de réduire la latence du réseau. Malheureusement, nous n'avons pas pu tester notre théorie de cette mise à l'échelle du système pour réduire la contention d'écriture sur disque en raison des ressources limitées du projet. Par conséquent, nous avons adopté une approche pragmatique consistant à réessayer les opérations d'écriture ayant échoué. Cela a été utile pour comprendre que le goulot d'étranglement au niveau de l'écriture sur disque a causé le blocage de notre thread jusqu'à ce que l'écriture soit terminée (ou ait échoué). Ce retard dans l'écriture a provoqué la saturation de notre pool de threads pendant une période plus longue, ce qui signifiait que notre file d'attente de tâches ne pouvait pas être traitée. Nous ne pouvions donc pas lire à partir de la file d'attente de message parce qu'il n'y avait aucune capacité disponible dans la file d'attente de tâche. Cela signifie que le service publiant dans la file d'attente de messages a finalement reçu une erreur du bus de messages indiquant que les messages ne pouvaient pas être acceptés en raison de la file d'attente en aval remplie à pleine capacité. Cela nous a amené à introduire l'algorithme Binary Exponential Backoff pour diminuer la fréquence des réessais, en utilisant un délai exponentiellement croissant, lors de la publication d'un message à partir de ce service en amont. (Goodman et al. 1988) décrit l'algorithme de backoff exponentiel binaire dans le contexte des paquets de réseau, qui est étroitement lié aux messages de notre système. Cette accumulation de messages en raison d'un goulot d'étranglement de traitement est généralement appelée « contre-pression ». Il y avait plusieurs causes de contre-pression dans notre prototype, y compris l'utilisation d'appels API lents et de disques partagés. (Tassiulas & Ephremides 1990) ont d'abord décrit le concept d'« algorithme de routage de contre-pression » dans lequel ils décrivent comment contourner les goulets d'étranglement (ou les files d'attente fournissant une contre-pression). L'amélioration du système prototype pour mieux résoudre la contre-pression est réservée aux travaux futurs. Les défis fournis par la contre-pression très réelle dans notre pipeline nous ont mis au défi de l'atténuer en utilisant une résilience de service accrue, cependant, nous croyons que davantage pourrait être fait.

4.1 LOD à une étoile (⋆) Nous avons découvert les données initiales de l'OAUIR grâce à un moteur d'exploration du Web (robot d'indexation) adapté utilisant les technologies de base Java FLOSS. C'est au cours de ce processus que nous avons découvert que les ressources étaient principalement associées à des documents PDF. "L'objectif du PDF est de permettre aux utilisateurs d'échanger et de visualiser des documents électroniques facilement et de manière fiable, indépendamment de l'environnement dans lequel ils ont été créés ou de l'environnement dans lequel ils sont visualisés ou imprimés" (ISO 2008)

"PDF/E (ISO 24517) fournit un mécanisme pour la représentation de documents d'ingénierie et l'échange de données d'ingénierie. Comme les grandes entreprises, les organismes gouvernementaux et les établissements d'enseignement rationalisent leurs opérations en remplaçant le flux de travail sur papier par l'échange électronique d'informations, l'impact et les possibilités d'application du PDF continueront de croître à un rythme rapide. Le format PDF, ainsi que les logiciels permettant de créer, de visualiser, d'imprimer et de traiter les fichiers PDF de diverses manières, répondent à un ensemble d'exigences pour les documents électroniques, notamment:

p07-01.png

Figure 5 : Pipeline de transformation

la préservation de la fidélité des documents indépendamment de l'appareil, de la plate-forme et du logiciel,

fusion de contenu provenant de diverses sources – sites Web, traitement de texte et tableurs, documents numérisés, photos et graphiques – en un seul document autonome tout en maintenant l’intégrité de tous les documents sources originaux,

édition collaborative de documents à partir de plusieurs emplacements ou plateformes,

signatures numériques pour certifier l'authenticité,

sécurité et autorisations permettant au créateur de conserver le contrôle du document et des droits associés,

l’accessibilité du contenu aux personnes handicapées,

extraction et réutilisation de contenu pour une utilisation avec d'autres formats de fichiers et applications, et

formulaires électroniques pour recueillir des données et les intégrer avec les systèmes d'entreprise. "(ISO 2008)

Notre vision de cette définition PDF est qu'elle fournit le format de fichier idéal pour l'échange humain de documents électroniques, et il n'est pas surprenant que la majorité des ressources en libre accès disponibles sur l'OAUIR aient un document PDF associé.

Il était donc crucial que notre pipeline de transformation prévoie la prise en charge des fichiers PDF, et dans ce but nous avons exploré plusieurs alternatives avant de sélectionner Apache Tika, (Apache Software Foundation 2022) décrit comme 'Le kit de développement logiciel Apache Tika TM, qui détecte et extrait les métadonnées et le texte de plus d'un millier de types de fichiers différents (tels que PPT, XLS et PDF). Tous ces types de fichiers peuvent être analysés à travers une seule interface, ce qui rend Tika utile pour l'indexation des moteurs de recherche, l'analyse de contenu, la traduction et bien plus encore.' En plus de fournir l'analyse de contenu et la conversion de nombreux types de documents, Apache Tika est sous licence Apache 2.0[12], et c'est une bonne chose car elle n'est pas restrictive pour notre recherche.

4.2 Deux étoiles (⋆⋆) LOD Chaque page web que nous avons découverte incluait des métadonnées concernant la ressource que nous devions extraire. Au cœur de cette découverte se trouvait l'identification d'une URL unique, ou IRI. L'IRI forme ensuite la référence principale pour toutes les étapes futures dans le pipeline concernant cette ressource.

Nous avons utilisé la bibliothèque FLOSS jsoup[13], sous licence MIT[14], pour extraire des informations des documents HTML. Ces métadonnées extraites, y compris les liens vers les documents associés, ont ensuite été empaquetées dans un objet JSON et partagées dans la file d'attente des messages.

Notre analyse manuelle des documents joints dans OAUIR a révélé certains types de fichiers qui étaient lisibles par machine et des données structurées, ce qui inclut les fichiers Microsoft PowerPoint (PPT) et Microsoft Excel (XLS). Cependant, leur format propriétaire signifie qu'ils étaient limités au LOD Deux étoiles.

Encore une fois, notre choix d'Apache Tika TM nous a permis d'analyser et d'extraire des données de ces fichiers.

Le prochain microservice à recevoir le message, qui incluait des liens vers les documents de la ressource, était alors chargé de télécharger, d'analyser et d'extraire le texte de chaque document associé. Ce contenu de document et ces métadonnées étaient ensuite stockés dans Elasticsearch.

Nous avons donc converti les formats de fichiers propriétaires en un format texte brut à l'aide d'Apache Tika TM dans le cadre de notre processus de conversion. Ces fichiers ont été stockés dans un index Elasticsearch, afin qu'ils puissent être recherchés à l'aide d'un moteur de recherche très puissant.

(Elasticsearch 2022) explique cet outil comme suit : « Elasticsearch est un moteur de recherche et d'analyse distribué, gratuit et ouvert pour tous les types de données, y compris textuelles, numériques, géospatiales, structurées et non structurées. Elasticsearch est construit sur Apache Lucene et a été publié pour la première fois en 2010 par Elasticsearch N.V. (aujourd'hui connu sous le nom d'Elastic). Connu pour ses API REST simples, sa nature distribuée, sa vitesse et son évolutivité, Elasticsearch est le composant central de l'Elastic Stack, un ensemble d'outils gratuits et ouverts pour l'ingestion, l'enrichissement, le stockage, l'analyse et la visualisation des données. » Par conséquent, nous avons utilisé Apache Tika pour effectuer l'extraction initiale du texte à partir des sources de données à une et deux étoiles sur l'OAUIR ; puis nous avons stocké les données extraites dans Elasticsearch, qui crée des index basés sur ce texte extrait brut. Nos index Elasticsearch, construits sur ces données nues, permettaient une recherche de texte très approfondie, ce qui a soutenu notre processus d’enrichissement.

4.3 LOD trois étoiles (⋆ ⋆ ⋆) Dans notre analyse approfondie de l'OAUIR, nous n'avons découvert aucun fichier CSV publié sur l'OAUIR. Les conversions intermédiaires des formats de fichiers propriétaires (PDF, XLS et PPT) ne nous intéressaient pas pour la publication car notre objectif était de publier un magasin de triplets RDF de l'OAUIR.

Cependant, nous pouvons penser que les documents stockés dans Elasticsearch sont des LOD à trois étoiles car ils sont dans un format ouvert (texte brut) pouvant être recherché par machine. Notre utilisation d'Elasticsearch pour stocker nos documents et ensuite utiliser efficacement les index Elasticsearch nous a donné un outil pour rechercher des mots (ou des phrases) dans tous les documents du cluster Elasticsearch. Ces index Elasticsearch relient les mots spécifiques dans les documents que nous avons identifiés de manière unique avec un IRI, par conséquent, nous avons pu effectuer cette recherche pour trouver des documents de recherche connexes, même lorsqu'il n'y avait pas de lien évident.

4.4 LOD quatre étoiles (⋆ ⋆ ⋆⋆) L'OAUIR n'héberge pas de magasin de triplets interrogeable à l'aide de SPARQL ; cependant, certaines métadonnées relatives à chaque ressource étaient intégrées dans la page HTML hébergeant la ressource, quel que soit le type de fichier joint. Ces métadonnées intégrées ont été organisées par des humains et nous ont grandement aidé à mapper ces métadonnées aux triplets RDF. Nous avons extrait ces métadonnées de la page HTML en utilisant jsoup, comme indiqué ci-dessus, et il a fourni des données cohérentes et valides que nous avons pu mapper à des triplets RDF.

Nous avons utilisé une autre bibliothèque FLOSS, Apache Jena[15] sous licence open source Apache 2.0[16] pour la gestion des données RDF dans notre pipeline.

Cette extraction de données à la fois des pages Web HTML, ainsi que des documents joints, puis leur transformation en une collection de triplets RDF a été au centre de notre projet de recherche.

Notre transformation des données comprenait les aspects clés suivants pour chaque page Web que notre robot d’indexation personnalisé a découverte :

Chaque page Web de ressources de l'OAUIR a été considérée comme une référence Web unique, ce qui satisfait à l'exigence d'un IRI. Cet IRI peut être considéré comme l'adresse unique que nous avons utilisée pour associer tous les triplets RDF associés.

Utilisez les métadonnées extraites de la page Web de la ressource OAUIR et convertissez-les en un ensemble de triplets à l'aide de l'ontologie Dublin Core et associez-les à l'IRI unique (découvert ci-dessus).

Utilisez le texte intégral du document extrait pour découvrir des mots clés supplémentaires. Liez ces mots-clés à la page Web de la ressource OAUIR en utilisant l'IRI découverte ci-dessus.

L'enrichissement de ces ressources, identifiées par leur IRI, s'est ensuite déroulé comme suit :

La détection de langue Apache Tika TM a été utilisée sur le document extrait et retourne un code ISO 639[17] décrivant la langue détectée. Cette détection inclut un indicateur de confiance concernant la langue retournée. Lorsque l'on pense aux langues sud-africaines officielles[18], on note que cet outil de détection de langue ne prend en charge que l'anglais[19]. C'est un bon exemple de cas où les outils linguistiques des logiciels FLOSS ne prennent pas en charge les langues sous-dotées.

Par conséquent, nous avons restreint notre pipeline à la langue anglaise, car les autres langues identifiées dans l'OAUIR ont des outils linguistiques limités disponibles. L'anglais dispose d'outils linguistiques matures disponibles et offre un cas optimal pour notre pipeline de transformation automatisée. Nous avons choisi de reporter le support multilingue pour des recherches futures et nous avons concentré cette recherche sur la construction d'un prototype de pipeline fonctionnel.

En utilisant Python NLP Toolkit[20], nous avons standardisé l'entrée en ASCII à partir d'Unicode; supprimé les mots d'arrêt anglais standard; utilisé le Stemmer (Porter 1980) pour standardiser les mots; extrait les entités nommées; puis tokenisé les résumés associés à chaque ressource. Cela nous a permis de créer des triplets RDF pour toutes les entités nommées associées à la ressource, ainsi que de condenser le résumé de la ressource dans un format qui pourrait être tweeté. Ce processus de TAL a également permis l'extraction de mots clés qui pouvaient être associés à la ressource.

Le processus d'enrichissement a ensuite examiné à la fois la liste des entités nommées et les mots clés et a recherché une définition commune en utilisant la stratégie suivante:

Vérifiez si le mot a été recherché précédemment, si c'est le cas, utilisez la définition précédemment stockée.

Utilisez DBpedia Spotlight[21] pour trouver si le mot (soit l'entité nommée ou le mot-clé) apparaît dans DBpedia et utilisez cette définition. S'il est découvert, nous stockons le mot avec sa définition dans un magasin de données en mémoire pour une recherche plus rapide lors de la prochaine utilisation.

Si le mot n'était pas disponible dans DBPedia, utilisez une API Datamuse librement disponible[22] pour rechercher la signification du terme. Ensuite, nous stockons le mot avec sa définition dans le magasin de données en mémoire.

Les termes enrichis ont ensuite été liés à la ressource originale (IRI) et stockés comme un ensemble de triplets RDF.

4.5 Niveau LOD cinq étoiles (⋆ ⋆ ⋆ ⋆ ⋆)
Le niveau le plus élevé LOD cinq étoiles exige que ce dépôt de triplets RDF soit publié sur Internet avec des interconnexions avec d'autres dépôts de triplets.

Nous avons utilisé Ansible[23], une technologie d'automatisation informatique, pour déployer notre triple store et notre site web sur notre serveur hébergé sur Internet. Le site de recherche est disponible sur le domaine https://polysemous.org.

C'était notre objectif ultime et nous avons publié le stockage de triplets RDF sur un serveur web public avec une interface de recherche simple[24]. Cependant, le stockage de triplets n'est pas exposé publiquement pour des requêtes SPARQL sur Internet à ce jour.

Nous avons produit un logiciel prototype pour extraire et transformer l'OAUIR en un entrepôt de données liées ou KG et nous pensons qu'il pourrait bien y avoir d'autres OAIRs qui pourraient bénéficier de ce travail.

## 5 Résultats

En avril 2022, l'OAUIR contient 22309 ressources valides (IRI uniques), mais au moment de la création du magasin de triplets RDF, il n'y avait que 14388 ressources valides (IRI uniques). À partir de la découverte de 14 388 IRI, nous avons construit un magasin de triplets RDF enrichi contenant 720 542 triplets uniques en utilisant notre logiciel prototype en 2018.

Nous avons extrait 78389 mots-clés uniques (y compris les entités nommées) de l'OAUIR en utilisant notre logiciel prototype. Les vingt mots-clés les plus référencés sont présentés dans la Figure 7.

À partir de ces principaux mots-clés, notre stratégie de recherche a trouvé des définitions pour la plupart des termes généraux. Cependant, les termes spécifiques au domaine, tels que 'United Party', 'National Party', 'Apartheid', 'ODL' et 'Chordophones' n'ont pas été trouvés. Cela est dû au fait que la base de connaissances des outils que nous avons utilisés (Spotlight et Datamuse) est large et non spécifique au contexte sud-africain. La probabilité de trouver de tels magasins de triplets spécifiques au contexte sud-africain est faible, et nous obligerait probablement à définir un nouveau magasin de triplets avant de procéder. ODL, qui signifie 'Online Distance Learning' et Chordophone qui signifie 'un instrument de musique à cordes' n'ont pas non plus été trouvés parce qu'ils sont des domaines de recherche spécifiques. À l'avenir, cela peut être résolu en trouvant des sources LOD qui sont spécifiques au domaine et permettent à ces termes de recherche précis d'être liés aux définitions existantes. (Yarowsky 1992) affirme qu'il existe des défis significatifs en TAL lors de la désambiguïsation des termes, que nous devons surmonter avant de trouver la définition appropriée et de l'associer correctement.

p11-01.png

Figure 6 : Les 20 mots-clés principaux dans OAUIR

(Dewey 1894) a fourni un système de classification et d'indexation par sujets qui a été bien adopté par les bibliothécaires depuis sa création. Il n'est pas surprenant que de nombreuses ressources disponibles sur l'OAUIR aient été taguées avec un numéro de classification décimale de Dewey (DDC). Seulement environ un tiers des ressources disponibles ont été classifiées avec une DDC et, lorsqu'elles étaient disponibles, celles-ci ont été ajoutées à la liste des attributs de la ressource (IRI) sous forme de triplet RDF en utilisant le terme DDC de l'ontologie Dublin Core[25]. Parmi les ressources (IRI) qui ont été classées à l'aide de termes DDC, les vingt premiers sujets DDC sont présentés dans la figure 8. En utilisant le schéma de tri DDC, nous avons découvert trois cent cinquante-quatre (354) sujets distincts. Cela donne une idée de la diversité de l'OAUIR.

Notre site web de recherche simple propose une recherche basée sur des mots-clés, par exemple, la recherche de Apartheid[26] donne le résultat montré dans la Figure 9. La liste des ressources disponibles est affichée à gauche au milieu de l'écran, et celles-ci peuvent être cliquées et développées pour montrer le résumé, les mots-clés, les liens vers le résumé et le texte intégral. En cliquant sur l'un des mots-clés, vous commencerez une nouvelle recherche en utilisant le mot-clé sélectionné. À droite se trouve une liste de sujets extraits des résultats accumulés. En survolant l'un des sujets, vous verrez la définition du terme telle qu'elle a été découverte à l'aide de nos ressources API (décrites dans la section 4.4 ci-dessus). Cliquer sur l'un de ces liens ouvrira une nouvelle page web et affichera la définition du mot. Dans la mesure du possible, le lien vers DBpedia est utilisé, cependant, si aucun lien DBpedia n'a été trouvé, un lien vers Wikipédia[27] est utilisé. (Head et al. 2021) explorent une idée similaire d’expliquer des concepts à l’aide d’une interface utilisateur augmentée, mais se concentrent sur les formules mathématiques et scientifiques.

En ouvrant l'un des liens vers une ressource sur l'OAUIR, nous trouverions une page web telle que celle illustrée à la Figure 10.

p12-01.png

Figure 7 : Les 20 premières classifications décimales de Dewey dans OAUIR

p12-02.png

Figure 8 : Recherche d'Apartheid sur le site web prototype

Notre logiciel prototype a découvert cette page web, extrait les données, enrichi les données et les a encodées en RDF (format n3)[28] comme le montre la Figure 11. Notez l'utilisation du vocabulaire « Friend of a Friend » (FOAF)[29] pour indiquer que les auteurs se connaissent. Nous aurions préféré utiliser un ORCID[30], cependant, la découverte et la désambiguïsation des auteurs étaient en dehors de la portée de cette recherche initiale. (Subramanian et al. 2021) explorent la désambiguïsation des noms d'auteurs en utilisant leur modèle S2AND[31], disponible sous la licence Apache 2.0, qui offre un point de départ intéressant pour approfondir notre implémentation.

Nous avons également utilisé l'ontologie Dublin Core TM[32] pour référencer des concepts tels que le titre, les sujets, les contributeurs, le résumé, l'éditeur, la date d'acceptation et les concepts connexes.

Pour revenir à l'exemple de recherche illustré à la figure 9, la requête SPARQL simplifiée exécutée sur notre magasin de triplets est illustrée à la figure 12. Cette requête SPARQL renvoie une liste unique de sujets (IRI) où le sujet Dublin Core correspond à la requête de recherche et limite les résultats aux vingt premières ressources.

Notre travail de transformation du dépôt OAUIR de manière automatisée consistait à créer un pipeline utilisant des technologies open source capable de traiter toutes les ressources disponibles sans intervention humaine. L'utilisation de technologies open source permet à la solution d'être utilisée dans des environnements sous-dotés. Le but de notre recherche était de connecter l'OAUIR au LODC et de fournir une interface pour rechercher ce KG afin de démontrer la puissance des données ouvertes liées dans le web sémantique.

## 6 Conclusion et travaux futurs

Nous avons montré qu'un OAIR peut être converti en un KG en démontrant notre logiciel prototype qui découvre, extrait, enrichit les ressources disponibles sur l'OAUIR et publie ensuite le KG résultant sur Internet avec une interface de recherche rudimentaire.

Nous reconnaissons que notre travail peut être davantage amélioré. L'utilisation d'un moteur sud-africain pour détecter les langues serait une bonne amélioration. Une autre amélioration consisterait à utiliser des KGs spécifiques au domaine sud-africain pour interroger et trouver des définitions de mots qui ne sont pas inclus dans les magasins de triplets plus génériques. De même, des domaines spécialisés tels que les termes éducatifs et les instruments de musique bénéficieraient également de magasins de triplets plus spécifiques. La découverte, ou la création si elles n'existent pas, de ces ressources spécifiques au domaine reste un travail futur. De plus, nous reconnaissons que la disponibilité des termes DDC dans notre KG peut également être étendue en se connectant à un magasin de triplets de classification de bibliothèque approprié.

L'utilisation d'Apache Tika TM pour extraire du texte à partir de documents PDF n'a été couronnée de succès que lorsque le PDF a été codé en tant que texte. Malheureusement, toutes les informations de style sont perdues au cours de ce processus, telles que les titres de chapitre et les en-têtes. (Neumann et al. 2021) a réalisé des travaux approfondis sur l'extraction de texte à partir de fichiers PDF, en tentant spécifiquement de conserver la structure du document à l'aide d'annotations. Une limitation supplémentaire d'Apache Tika TM est que le PDF est une collection d'images, un exemple de telle ressource est une série de lettres manuscrites qui ont été scannées en images et insérées dans des fichiers PDF. Dans ce cas, Apache Tika TM n'est pas en mesure d'extraire l'image en tant que texte. La conversion d'images manuscrites en texte et l'extraction d'images en texte sont réservées aux travaux futurs. (Rajesh et al. 2021) montre une exactitude de 86,6 % lors de la conversion de l'écriture manuscrite scannée en images en texte à l'aide d'un réseau de neurones artificiels convolutif (CNN) et cela montre que cette conversion est possible.

Nous avons précédemment noté que les outils linguistiques en anglais sont matures, et nous avons utilisé ceux-ci pour la conversion de la majeure partie des ressources de l'OAUIR. Cependant, il existe des ressources disponibles dans les autres langues autochtones d'Afrique du Sud qui nous intriguent. Ces langues sont typiquement sous-dotées et la disponibilité des outils linguistiques nécessaires est rare. Découvrir les outils linguistiques disponibles, ou construire les outils pour ces langues, reste un travail à venir.

p14-01.png

Figure 9 : Exemple d'une ressource typique de LOD OAUIR à une étoile

p14-02.png

Figure 10 : Exemple d'une ressource OAUIR typique à quatre étoiles LOD

Nous croyons que l'approfondissement de nos recherches sur la désambiguïsation des auteurs, telles que (Subramanian et al. 2021) pour la désambiguïsation des auteurs, et l'utilisation d'une source de données telle que ORCID[33] pour identifier de manière unique les auteurs seront avantageux.

D'un point de vue technologique, nous reconnaissons que notre pipeline a fonctionné de manière satisfaisante, cependant, davantage pourrait être fait pour gérer la contre-pression causée par les ressources partagées. Le disque partagé et l'utilisation de ressources API publiques sur Internet sont des ressources partagées qui fonctionnent en secondes, plutôt qu'en millisecondes.

Nous rappelons également (Flint 2021) qu'Amazon Alexa utilise un KG, et nous pensons qu'une mise en œuvre similaire d'Intelligence Artificielle (IA) utilisant notre KG serait une extension utile pour l'avenir.

Notre pipeline basé sur FLOSS sera disponible pour une utilisation par d'autres organisations afin de transformer leurs OAIRs en ressources LODC.

## Notes

[1] https://cambridgesemantics.com/blog/semantic-university/comparing-semantic-technologies

[2] https://www.bing.com

[3] https://www.amazon.com/b?ie=UTF8&node=21576558011

[4] https://www.semanticscholar.org/

[5] https://makg.org/

[6] https://makg.org/sparql-endpoint/

[7] https://www.dublincore.org/specifications/dublin-core/dcmi-terms/

[8] https://creativecommons.org/licenses/by/4.0/

[9] https://www.rabbitmq.com/

p15-01.png

Figure 11 : Une simple requête SPARQL

[10] https://redis.io/

[11] https://redis.io/docs/about/license/

[12] https://www.apache.org/licenses/LICENSE-2.0

[13] https://jsoup.org/

[14] https://jsoup.org/license

[15] https://jena.apache.org/

[16] https://www.apache.org/licenses/LICENSE-2.0

[17] https://www.iso.org/iso-639-language-codes.html

[18] https://southafrica-info.com/arts-culture/11-languages-south-africa/

[19] https://svn.apache.org/repos/asf/tika/branches/1.2/tika-core/src/main/resources/org/apache/tika/language/tika.language.properties

[20] https://www.nltk.org/

[21] https://www.dbpedia-spotlight.org/

[22] https://www.datamuse.com/api/

[23] https://www.ansible.com/

[24] https://polysemous.org

[25] https://dbpedia.org/ontology/dcc

[26] https://polysemous.org

[27] https://en.wikipedia.org/

[28] https://www.w3.org/TeamSubmission/n3/

[29] http://xmlns.com/foaf/spec/

[30] https://orcid.org/

[31] https://github.com/allenai/S2AND/

[32] https://www.dublincore.org/specifications/dublin-core/

[33] https://orcid.org/

## Remerciements

Nous sommes reconnaissants à la bibliothèque de l’UNISA de nous avoir permis d’accéder à leur IR afin que nous puissions effectuer cette recherche.

## Notes

1 Identifier avec des URIs : Cette règle énonce la nécessité d'identifier de manière unique les éléments de données en utilisant un Identifiant Uniforme de Ressource (URI).

## Références

Apache Software Foundation, T. (2022), 'Apache tika - a content analysis toolkit'. URL: https: // tika. apache. org/

Berners-Lee, T. (2006), 'Linked data'. URL: http: // www. w3. org/ DesignIssues/ LinkedData. html

Berners-Lee, T. (2012), '5 star open data'. URL: https: // 5stardata. info/ en Dewey, M. (1894), Decimal Classification and Relativ Index for Libraries: Clippings, Notes, Etc, Library bureau.

Duerst, M. & Suignard, M. (2005), 'Rfc3987'. URL: https: // datatracker. ietf. org/ doc/ html/ rfc3987

Elasticsearch (2022), 'What is elasticsearch?'. URL: https: // www. elastic. co/ what-is/ elasticsearch

Färber, M. (2019), The microsoft academic knowledge graph: a linked data source with 8 billion triples of scholarly data, in 'International semantic web conference', Springer, pp. 113–129.

Färber, M. & Ao, L. (2022), 'The microsoft academic knowledge graph enhanced: Author name disambiguation, publication classification, and embeddings', Quantitative Science Studies 3(1), 51–98.

Flint, E. (2021), 'Announcing alexa entities (beta): Create more intelligent and engaging skills with easy access to alexa's knowledge'. URL: https: // developer. amazon. com/ en-US/ blogs/ alexa/ alexa-skills-kit/ 2021/ 02/ alexa-entities-beta Goodman, J., Greenberg, A. G., Madras, N. & March, P. (1988), 'Stability of binary exponential backoff', Journal of the ACM (JACM) 35(3), 579–602.

Head, A., Lo, K., Kang, D., Fok, R., Skjonsberg, S., Weld, D. S. & Hearst, M. A. (2021), Augmenting scientific papers with just-in-time, position-sensitive definitions of terms and symbols, in 'Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems', pp. 1–18.

IBM (2021), 'Knowledge graph'. URL: https: // www. ibm. com/ cloud/ learn/ knowledge-graph

ISO (2008), 'Iso 32000-1:2008(en) document management - portable document format — part 1: Pdf 1.7'. URL: https://www.iso.org/ obp/ ui\ #iso: std: iso: 32000: -1: ed-1: v1: en

Jin, Q. & Sandberg, J. (2019), 'Crafting linked open data to enhance the discoverability of institutional repositories on the web', Qualitative and Quantitative Methods in Libraries 7(4), 595-606.

McCrae, J. P. (2021), 'Linked open data cloud'. URL: https: // lod-cloud. net Microsoft.com (2017), 'Bring rich knowledge of people, places, things and local businesses to your apps'. URL: https://bit.ly/3wHRM56

Neumann, M., Shen, Z. & Skjonsberg, S. (2021), 'Pawls: Pdf annotation with labels and structure', arXiv preprint arXiv:2101.10281.

Ontotext.com (2018), 'What is a knowledge graph?'. URL: https: // www. ontotext. com/ knowledgehub/ fundamentals/ what-is-a-knowledge-graph

Porter, M. F. (1980), 'An algorithm for suffix stripping', Program: electronic library and information systems 14(3), 130–137.

Rajesh, B., Jain, P., Javed, M. & Doermann, D. (2021), Hh-compwordnet: Holistic handwritten word recognition in the compressed domain, in '2021 Data Compression Conference (DCC)', IEEE, pp. 362–362.

Sadeghi, A., Lange, C., Vidal, M.-E. & Auer, S. (2017), Integration of scholarly communication metadata using knowledge graphs, in 'International Conference on Theory and Practice of Digital Libraries', Springer, pp. 328–341.

Singhal, A. (2012), 'Introducing the knowledge graph: things, not strings'. URL: https://bit.ly/3lvTUrf

Suber, P. (2012), Open access, The MIT Press.

Subramanian, S., King, D., Downey, D. & Feldman, S. (2021), S2and: A benchmark and evaluation system for author name disambiguation, in '2021 ACM/IEEE Joint Conference on Digital Libraries (JCDL)', IEEE, pp. 170–179.

Tassiulas, L. & Ephremides, A. (1990), Stability properties of constrained queueing systems and scheduling policies for maximum throughput in multihop radio networks, in '29th IEEE Conference on Decision and Control', IEEE, pp. 2130–2132.

Unicode-org (2020), 'Scripts and languages'. URL: https: // unicode-org. github. io/ cldr-staging/ charts/ 37/ supplemental/ scripts_and_languages. html Unicode-org (2022), 'As yet unsupported scripts'. URL: https: // unicode. org/ standard/ unsupported. html

Vandenbussche, P.-Y., Atemezing, G. A., PovedaVillalón, M. & Vatant, B. (2017), 'Linked open vocabularies (lov): a gateway to reusable semantic vocabularies on the web', Semantic Web 8(3), 437–452.

W3C, S. W. G. (2013), 'Sparql 1.1 overview'. URL: https://www.w3.org/ TR/ sparql11-overview/

W3C, T. W. W. W. C. (2014), 'Rdf 1.1 concepts and abstract syntax'. URL: https://www.w3.org/ TR/ rdf11-concepts/

W3C, T. W. W. W. C. (2015), 'Vocabularies'. URL: https://www.w3.org/ standards/ semanticweb/ ontology

Yarowsky, D. (1992), Word-sense disambiguation using statistical models of roget's categories trained on large corpora, in 'Proceedings of the 14th Conference on Computational Linguistics - Volume 2', COLING '92, Association for Computational Linguistics, USA, p. 454–460. URL: https: // doi. org/ 10. 3115/ 992133. 992140

Zhang, L. (2019), 'Describe library resources with knowledge graph'. URL: http: // library. ifla. org/ id/ eprint/ 2753/ 1/ s02-2019-zhang-en. pdf
