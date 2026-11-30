> Machine translation (fr) of "Building Corpora for Low-Resource Kenyan Languages" by Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, Vivian Oloo, https://upjournals.up.ac.za/index.php/dhasa/article/view/6747, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Construire des corpus pour les langues kenyanes à faibles ressources

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, Vivian Oloo

**Affiliations**  
Audrey Mbogho  
USIU-Africa  
Nairobi, Kenya  
  
Quin Awuor  
USIU-Africa  
Nairobi, Kenya  
  
Andrew Kipkebut  
Kabarak University  
Nakuru, Kenya  
  
Lilian Wanzare  
Maseno University  
Maseno, Kenya  
  
Vivian Oloo  
Maseno University  
Maseno, Kenya  


## Résumé

Le traitement du langage naturel est une frontière cruciale de l'intelligence artificielle, avec une large application dans les domaines de la santé publique, de l'agriculture, de l'éducation et du commerce. Cependant, en raison du manque de ressources linguistiques substantielles, de nombreuses langues africaines restent sous-représentées dans cette transformation numérique. Cet article présente une étude de cas sur le développement de corpus linguistiques pour trois langues kényanes sous-dotées, le Kidaw'ida, le Kalenjin et le Dholuo, dans le but de faire progresser le traitement automatique des langues et la recherche linguistique dans les communautés africaines. Notre projet, qui a duré un an, a employé une méthodologie de crowdsourcing sélective pour collecter des données textuelles et vocales auprès de locuteurs natifs de ces langues. La collecte de données comprenait (1) l’enregistrement et la transcription de conversations et la traduction du texte résultant en Kiswahili, la création de corpus parallèles, et (2) la lecture et l’enregistrement de textes écrits pour générer des corpus de parole. Nous avons rendu ces ressources librement accessibles sur des plateformes de recherche ouvertes, à savoir Zenodo pour les corpus textuels parallèles et Mozilla Common Voice pour les jeux de données de parole, facilitant ainsi les contributions continues et l'accès des développeurs pour entraîner des modèles et développer des applications de traitement automatique des langues.

## 1 Introduction

Le traitement du langage naturel (NLP) est devenu une composante essentielle de l'intelligence artificielle (IA) moderne, façonnant divers secteurs, des soins de santé au commerce. Ces dernières années, les progrès du matériel, les algorithmes sophistiqués et la disponibilité de grands jeux de données textuelles ont permis aux systèmes de TAL d'offrir des capacités sans précédent, transformant de nombreux aspects de l'activité humaine (Chollet, 2021). Les outils d’IA générative, tels que ChatGPT, illustrent la portée et l’impact des innovations du NLP. Toutefois, ces avancées ont aggravé la fracture numérique mondiale, notamment en termes linguistiques. De nombreuses langues africaines, y compris celles indigènes au Kenya, restent exclues de ces développements, limitant l'accès de leurs locuteurs à des informations cruciales et aux bénéfices technologiques (Nekoto et al., 2020).

La fracture linguistique est enracinée dans les inégalités historiques qui découlent du colonialisme, lequel a imposé des langues étrangères telles que l'anglais, le français et le portugais comme moyens de communication officiels en Afrique. Ces langues dominent l'éducation, la gouvernance et la technologie, souvent au détriment des langues indigènes (Bamgbose, 2011). Les politiques linguistiques en matière d'éducation, bien que parfois favorables à l'instruction dans la langue maternelle sur le papier, manquent souvent de mécanismes de mise en œuvre pratiques (Awuor, 2019). Cet héritage a conduit à la marginalisation d'une grande partie de la population africaine, qui ne parle pas couramment ces langues coloniales, limitant leur accès à des informations essentielles et aux outils technologiques développés pour ces langues (Nduati, 2016). Pendant la pandémie de COVID-19, par exemple, les informations essentielles sur la santé publique au Kenya ont été principalement diffusées en anglais et en kiswahili, excluant les locuteurs de langues autochtones, en particulier dans les zones rurales.

Cette exclusion linguistique souligne le besoin urgent d'intégrer les langues africaines dans les technologies d'IA et de TAL. Construire des corpus linguistiques de haute qualité pour les langues sous-représentées est crucial pour permettre des technologies langagières telles que la traduction automatique, la reconnaissance automatique de la parole et la synthèse vocale pour les langues africaines. Dans ce contexte, notre projet s'est concentré sur le développement de corpus linguistiques pour les trois langues kenyanes Kidaw'ida, Kalenjin et Dholuo, en recueillant des données textuelles et vocales et en traduisant les données textuelles en Kiswahili pour générer des corpus parallèles. Ces ressources sont destinées à faciliter le développement d'applications de TAL qui répondent aux besoins des communautés africaines, promouvant ainsi la diversité linguistique dans le développement de l'IA.

Au cours des cinq dernières années, il y a eu une augmentation de l'activité de TAL pour les langues africaines. Il est nécessaire de se faire une idée globale de ce qui est fait et où. Une recherche sur "African language NLP" révèle une concentration d'activités dans seulement quelques pays, parmi lesquels l'Afrique du Sud, le Nigeria, l'Éthiopie, le Kenya et le Ghana. Cette situation est illustrée à la figure 1 sur la base du nombre de mentions de langues africaines spécifiques dans des sources Internet accessibles au public. Bien que notre projet se soit concentré sur seulement trois langues kényanes, un objectif de cet article est d'inspirer d'autres à initier des projets similaires à travers le continent africain et de veiller à ce qu'aucune langue ne soit laissée de côté.

p02-01.png

Figure 1 : Répartition de l'activité de TAL en Afrique selon le nombre de termes de TAL apparaissant en relation avec chaque pays dans les sources publiques

Cette recherche visait à répondre aux questions suivantes:

1. Quelles sont les méthodes efficaces d’acquisition de données pour la construction de corpus linguistiques pour les langues à faibles ressources?

2. Qu'est-ce qui peut motiver les membres des communautés de langues cibles à contribuer des données linguistiques ?

3. Quelles méthodes peuvent être appliquées pour garantir la qualité des données linguistiques collectées ?

## 2 Contexte sur Kidaw'ida, Kalenjin et Dholuo

Dans cette section, nous fournissons des informations de base sur chaque langue et décrivons les données linguistiques disponibles pour chacune. Nous décrivons également le statut de la langue en ce qui concerne les ressources de traitement automatique du langage.

## 2.1 Kidaw'ida (Code ISO 639-3 : dav)

Kidaw'ida est une langue bantoue parlée au Kenya par environ un demi-million de personnes dans le comté de Taita Taveta dans le sud-est. En dehors de la Bible et de l'Anglican Hymn Book, peu de publications en kidaw'ida peuvent être trouvées. Frank Mcharo et Peter Bostock ont publié, en kidaw'ida, un petit livre de 71 pages sur les coutumes et traditions des W'adaw'ida (Mcharo, 1995). Il s'agit d'une ressource protégée par le droit d'auteur et ne peut être utilisée qu'avec permission. De plus, il n'est disponible qu'en version imprimée. Bien que des articles en ligne, des publications sur les médias sociaux et des livres d'histoires auto-édités écrits en kidaw'ida soient connus pour exister, ils sont difficiles à découvrir et à consolider. En effet, des plateformes de réseaux sociaux comme Facebook, X et WhatsApp pourraient être une source riche de texte en kidaw'ida, mais extraire ce texte du mélange de langues utilisé sur de telles plateformes présente un défi significatif.

Le kidaw'ida est menacé de glottophagie par le kiswahili plus dominant en raison de leur proximité géographique étroite et du mélange des locuteurs de différentes langues kényanes. La glottophagie est un terme forgé par le linguiste français Louis-Jean Calvet (Calvet, 1974) pour décrire la « dévoration » d'une langue par une autre plus dominante. Il capture parfaitement ce qui est sans doute la plus grande menace actuelle pour Kidaw'ida. Cette menace est observée en temps réel car les mots Kiswahili remplacent rapidement les mots Kidaw'ida dans les conversations quotidiennes. Dans des circonstances normales, l'emprunt de mots est une bénédiction pour une langue car il donne à la langue des mots qui lui manquent, renforçant ainsi le pouvoir expressif de la langue. Mais le remplacement de mots lorsqu'il n'est pas nécessaire est très préoccupant car cela pourrait signifier l'érosion de la culture et la perte de connaissances indigènes cruciales. Il ne s'agit pas de nier l'évolution inévitable de toutes les langues, mais plutôt de tirer la sonnette d'alarme sur la rapidité des changements affectant des langues comme le kidaw'ida qui sont parlées par une petite population et qui sont menacées par une langue dominante.

## 2.2 Kalenjin (code ISO 639-3: kln)

Kalenjin est une langue nilotique, appartenant à la branche nilotique orientale de la famille des langues nilo-sahariennes. Il est principalement parlé par le peuple Kalenjin, qui réside principalement dans la région de la vallée du Rift au Kenya, en particulier dans les comtés tels que Uasin Gishu, Elgeyo-Marakwet, Bomet, Baringo, Nandi et Kericho. La langue est également parlée par de plus petites populations dans certaines parties de l'Ouganda et de la Tanzanie (Naibei et Lwangale, 2018). Le peuple Kalenjin fait partie du plus grand groupe nilotique qui a migré de la vallée du Nil vers la région des Grands Lacs d’Afrique de l’Est il y a des milliers d’années (Chelimo et Chelelgo, 2016). Le processus de migration, qui a commencé vers le quinzième siècle, a vu les Kalenjin se répandre à travers la vallée du Rift et dans les zones environnantes. En tant que membre du groupe nilotique oriental, le kalenjin partage des caractéristiques linguistiques avec d'autres langues telles que le turkana, le pokot et le maasaï, toutes parlées par des groupes ethniques de la même région (Naibei et Lwangale, 2018). Le kalenjin revêt une importance significative dans la vie culturelle et sociale de ses locuteurs. Il est utilisé pour la communication quotidienne, dans les cérémonies traditionnelles et dans la narration, la littérature orale étant une partie vitale de l'identité culturelle de Kalenjin. Cependant, comme de nombreuses langues africaines, l'utilisation du kalenjin dans des domaines formels tels que l'éducation, la gouvernance et les médias est limitée. Au Kenya, l'anglais et le kiswahili dominent dans ces secteurs, reléguant principalement Kalenjin à la communication informelle (Ogot, 2002). Le kalenjin, comme d'autres langues indigènes au Kenya, fait face au défi du changement de langue, où les jeunes générations ont tendance à préférer l'anglais et le kiswahili pour la mobilité sociale et les opportunités économiques. Malgré cela, la langue demeure une partie centrale de l'identité Kalenjin et continue d'être transmise de génération en génération, en particulier dans les zones rurales.

## 2.3 Dholuo (code ISO 639-3: luo)

Le dholuo est une langue nilotique appartenant à la branche occidentale nilotique de la famille des langues nilo-sahariennes. Elle est principalement parlée par le groupe ethnique luo, qui réside principalement dans les parties occidentales du Kenya, le long des rives du lac Victoria, ainsi que dans certaines parties de la Tanzanie et de l'Ouganda (Omulo et Williams, 2018). La langue trouve ses origines dans la migration des peuples nilotiques depuis le sud du Soudan, qui se sont progressivement installés dans la région des Grands Lacs en Afrique de l'Est vers le 15e siècle (Heine et Nurse, 2000). En tant que langue nilotique occidentale, le dholuo partage des similitudes linguistiques avec d'autres langues de cette famille, telles que l'acholi et le lango parlées en Ouganda et au Soudan du Sud.

Le dholuo joue un rôle important dans la vie culturelle et sociale des Luo, servant de moyen de communication dans la vie quotidienne, les pratiques traditionnelles et les expressions artistiques telles que la musique et la littérature orale. Cependant, son utilisation est limitée aux contextes informels, car l'anglais et le kiswahili dominent les domaines formels tels que l'éducation, la gouvernance et le commerce au Kenya (Nduati, 2016).

## 2.4 Défis auxquels sont confrontées les langues africaines à faibles ressources

Les défis rencontrés par les trois langues de cette étude illustrent les obstacles courants qui empêchent les langues africaines peu dotées de devenir numériquement viables pour les applications de TAL. S'inspirant des expériences avec le Kidaw'ida, le Kalenjin et le Dholuo, nous identifions les lacunes critiques suivantes (Mbogho et al., 2025) :

1. Ressources numériques insuffisantes : Les corpus textuels complets, les enregistrements de parole et les jeux de données annotés sont rares ou inexistants. Sans données linguistiques substantielles, il est difficile de développer des applications NLP efficaces telles que la reconnaissance vocale, la traduction automatique et la génération de langage.

2. Capacité de recherche limitée: La recherche sur les langues à faibles ressources nécessite généralement des locuteurs de la langue avec une formation technique pertinente. Les communautés linguistiques plus petites rencontrent des difficultés à trouver des chercheurs possédant à la fois des connaissances linguistiques et une expertise en TAL pour mener de telles initiatives.

3. Manque de soutien institutionnel : Les domaines formels tels que l'éducation, la gouvernance et les médias utilisent principalement les langues dominantes (anglais et kiswahili au Kenya), reléguant les langues autochtones à la communication informelle. Les politiques linguistiques, bien que parfois favorables sur le papier, manquent souvent de mécanismes de mise en œuvre pratique (Awuor, 2019).

4. Défis de l'engagement communautaire : Bien qu'il y ait un enthousiasme initial, le maintien de la participation communautaire à long terme dans les projets de collecte de données linguistiques nécessite un engagement constant et une rémunération appropriée. Les bénévoles ont besoin d'une motivation au-delà de la préservation linguistique seule.

5. Risque de marginalisation numérique : Sans efforts substantiels pour construire des ressources linguistiques et des outils de TAL, les langues sous-dotées risquent l'extinction numérique, où les locuteurs sont exclus des technologies de communication et des services numériques alimentés par l'IA.

6. Extensibilité des ressources : Les projets actuels sur les langues africaines génèrent des jeux de données modestes (des dizaines de milliers de tokens ou des centaines d'heures de parole), tandis que les modèles de langage à l'état de l'art exigent des jeux de données massifs de l'ordre de billions de tokens (Liu et al., 2024). Les méthodes doivent être évolutives et durables.

## 3 Travaux connexes

De nombreuses langues africaines sont principalement orales, avec des documents écrits limités et encore moins disponibles par voie électronique. Cela signifie que les approches standard de la récolte de données en ligne, telles que le web crawling, sont exclues dans de nombreux cas. Par conséquent, pour de nombreuses langues africaines, les chercheurs doivent s'appuyer sur d'autres méthodes pour collecter des données, telles que les travaux de terrain, l'implication de la communauté et les collaborations avec les locuteurs natifs. En recherchant activement et en collectant des données par ces moyens, les chercheurs peuvent garantir que leur travail est inclusif et représentatif du paysage linguistique diversifié de l'Afrique. Cette section passe en revue quelques exemples d'approches d'autres chercheurs pour construire des corpus en langue africaine dont nous nous sommes inspirés pour notre propre projet.

Kencorpus (Wanjawa et al., 2023) est un corpus de Kiswahili, Dholuo et Luhya, trois des langues les plus parlées au Kenya. Le corpus comprend des documents textuels, des fichiers vocaux et un ensemble de données de questions-réponses. La collecte des données a été réalisée par des chercheurs déployés dans des communautés, des écoles et des maisons de presse. Kencorpus a collecté 4 442 phrases textuelles et 177 heures de parole enregistrée. À partir des données brutes, le projet a annoté les textes Dholuo et Luhya avec des balises de parties du discours et a créé des paires question-réponse pour le corpus Kiswahili. En outre, un corpus parallèle a été créé en traduisant les ensembles de données Dholuo et Luhya en Kiswahili.

Adelani et al. (2021) ont utilisé des sites d'actualités en ligne pour développer des jeux de données de reconnaissance d'entités nommées (NER) pour dix langues africaines : l'amharique, le haoussa, l'igbo, le kinyarwanda, le luganda, le luo, le pidgin nigérian, le swahili, le wolof et le yorùbá. Les données consistaient en environ 30 000 phrases qui ont été annotées pour la tâche NER. La taille de la population des locuteurs des dix langues varie de 4 millions pour le Dholuo à 98 millions pour le Kiswahili. Les volontaires ont annoté les données brutes avec des étiquettes d'entité pour la personne, le lieu, l'organisation et la date. Les annotateurs faisaient partie de la communauté Masakhane et n'ont pas été rémunérés, mais ont été inclus comme coauteurs de l'article. Plusieurs annoteurs des mêmes entités ont fourni la fiabilité et l'assurance de la qualité. Cette approche offre une alternative viable à l'approche plus courante de crowdsourcing payant ou non payant. Les bénévoles qui font partie d'une communauté comme Masakhane, organisée pour le travail linguistique, sont déjà motivés et informés et peuvent être mieux préparés pour participer.

Nakatumba-Nabende et al. (2024) ont développé des ressources textuelles et vocales pour quatre langues ougandaises et le kiswahili. Les quatre langues ougandaises sont Luganda, Runyankore-Rukinga, Lumasaba et Acholi. Certaines des données textuelles ont été créées en traduisant le texte anglais dans les cinq langues africaines. Le texte en anglais a été obtenu à partir de diverses sources publiées, y compris Wikipédia en anglais, les médias sociaux, les journaux locaux en ligne, des livres d'histoires, des romans et des chartes des droits de l'homme. En plus de générer des données pour les langues africaines, ce processus a également généré des corpus parallèles pour l'anglais et les langues africaines. Du texte supplémentaire a été obtenu en recrutant des locuteurs natifs via du crowdsourcing pour écrire des phrases et les examiner pour la qualité. En raison d'un manque d'accès aux ordinateurs, certains contributeurs ont écrit leurs phrases à la main, qui ont dû être tapées plus tard. Les phrases textuelles ont ensuite été lues par des locuteurs natifs, à nouveau via du crowdsourcing, et enregistrées pour générer des corpus vocaux. Cinq corpus de textes parallèles ont été créés, composés de 40 000 paires de phrases chacun. Le projet a également enregistré 582 heures de parole en luganda et 1 100 heures de parole en swahili.

Ogayo et al. (2022) ont construit un ensemble de données de synthèse vocale pour 11 langues africaines: Dhouo, Lingala, Kikuyu, Yoruba, Hausa, Luganda, Ibibio, Kiswahili, Wolof, Fongbe et Suba. Les données se composaient d'un total de 65 537 énoncés répartis inégalement entre les langues, allant de 125 à 11 971 énoncés. Ces énoncés correspondaient à un total de 113,84 heures d'enregistrements, allant de 0,33 à 24,82 heures. Les textes religieux et d'autres sources en ligne et imprimées ont été utilisés comme sources de données. Les données ont été complétées par les contributions des participants recrutés. Pour aider à encourager la participation de la communauté, des directives complètes sur les méthodes de collecte de données et la licence de données ont été fournies. En raison de la qualité de parole requise pour la synthèse vocale, les talents vocaux ont été soigneusement sélectionnés et rémunérés en espèces et en nature.

Les exemples discutés dans cette section donnent une idée des types d'activités qui se déroulent dans la construction de corpus pour le TAL des langues africaines, et suggèrent des approches qui ont fait leurs preuves et que d'autres peuvent imiter. Il est essentiel de noter que ces exemples se concentrent sur des régions et des langues spécifiques et ne représentent que partiellement la diversité linguistique de l'Afrique. Ils n'offrent également qu'un aperçu de la quantité significative de travaux de TAL en cours (y compris la construction de corpus) en Afrique. À mesure que l'élan des technologies linguistiques africaines se renforce, les chercheurs doivent veiller à ce qu'aucune langue ne soit laissée de côté et que les inégalités mondiales ne soient pas reproduites localement.

Comme le montrent ces exemples, les projets actuels en langue africaine, quelles que soient les méthodes utilisées, ne génèrent que des quantités modestes de données, généralement des dizaines de milliers de jetons ou des centaines d’heures de parole enregistrée. D'autre part, les dernières avancées en TAL concernent les grands modèles de langage (LLM), qui nécessitent des jeux de données massifs. Llama 2 de Meta a été entraîné sur 2 billions de tokens (Touvron et al., 2023) ; le dernier LLM d'OpenAI a été entraîné sur encore plus de données que cela, bien que les détails n'aient pas été officiellement divulgués. Par conséquent, il est important que les méthodes employées pour la collecte de données soient évolutives et durables afin de soutenir des efforts de recherche plus vastes à travers le continent. Il s'agit d'un défi significatif qui nécessite des solutions innovantes et nous espérons que notre travail apporte une contribution positive aux approches disponibles.

## 4 Notre méthodologie

Notre objectif principal était de collecter des données textuelles et de parole pour trois langues kenyanes autochtones, à savoir le kidaw'ida, le kalenjin et le dholuo. Ces langues ont été choisies car ce sont les langues maternelles de l'équipe de recherche. Le projet proposait de recueillir des données auprès des membres des communautés linguistiques par le biais du crowdsourcing. La collecte de données a été réalisée grâce à une subvention du Lacuna Fund, ce qui a permis de verser de petites indemnités pour compenser les contributeurs de données linguistiques pour leur temps, leurs efforts et les connaissances partagées.

## 4.1 Collecte de données textuelles

Deux approches ont été utilisées pour générer des données textuelles:

1. Les contributeurs ont écrit des phrases dans les trois langues couvertes par ce projet. Il peut s'agir de phrases inventées ou de phrases tirées de documents du domaine public. Certains contributeurs voulaient utiliser la bible, mais la plupart des bibles en langue locale au Kenya sont protégées par les droits d'auteur de la Société biblique du Kenya et de la Société biblique britannique et étrangère. Cependant, nous leur avons conseillé qu'ils pouvaient utiliser de tels matériaux protégés par le droit d'auteur comme source d'inspiration. Par exemple, une histoire biblique pourrait servir de déclencheur et leur rappeler autre chose à propos de quoi ils pourraient écrire. La question de l'adéquation culturelle des données est souvent citée comme allant à l'encontre de l'utilisation de textes d'origine étrangère, mais nous proposons que de tels textes peuvent catalyser des idées.

2. Les contributeurs ont enregistré des conversations dans les trois langues, et les conversations ont ensuite été transcrites. Les participants aux conversations ont été informés de l'enregistrement à l'avance et ont été invités à signer un formulaire de consentement. Pendant la transcription, les mots qui étaient dans une langue autre que la langue cible ont été remplacés, car la parole à code commuté était en dehors de la portée du projet.

Les phrases recueillies ont été traduites en kiswahili pour générer trois corpus parallèles. Microsoft Excel et Google Sheets ont été utilisés pour composer et traduire les phrases. Les feuilles de calcul résultantes ont été stockées sur Google Drive et GitHub pendant toute la durée du projet.

L'assurance qualité a été réalisée en identifiant des contributeurs ayant un niveau élevé de maîtrise linguistique, désignés comme Chefs de Collecte de Données (DCLs) et payés un salaire mensuel. Les DCL ont identifié les contributeurs linguistiques qu'ils savaient qualifiés et les ont recommandés pour le recrutement. Les DCLs ont également contribué aux données et vérifié les données des contributeurs pour l'orthographe correcte, la grammaire, la fluidité et la traduction appropriée en kiswahili. Les DCL ont corrigé toutes les erreurs qu'ils ont trouvées dans les données.

Pour accroître l'inclusion dans les travaux de TAL, 7 des DCL sélectionnés étaient des femmes et 5 étaient des hommes, et 5 des chercheurs étaient des femmes et 1 était un homme. Les femmes étaient également bien représentées parmi les contributeurs, comme on peut le voir dans le Tableau 1. Il est important d'avoir un équilibre des genres dans les projets linguistiques pour garantir que les applications fonctionnent pour tous et aussi pour éviter les biais, par exemple, dans l'IA générative.

## 4.2 Collecte de données vocales

Pour permettre à nos contributeurs géographiquement dispersés de fournir facilement des contributions de données de voix, nous avons déterminé qu'une plateforme en ligne en libre accès serait idéale. De manière assez surprenante, nous n'avons trouvé que deux options : Living Dictionaries (https://livingdictionaries.app) et Mozilla Common Voice (https://commonvoice.mozilla.org).

Initialement, il semblait que Living Dictionaries serait plus facile à utiliser. Mozilla Common Voice implique une phase de démarrage assez abrupte, que nous expliquons ci-dessous. Living Dictionaries, bien que facile à prendre en main, s'est avéré ne pas convenir car l'objectif principal de cette plateforme est la documentation linguistique et elle est conçue pour le travail linguistique plutôt que pour les projets de TAL. Par exemple, lors de l'enregistrement de voix pour la NLP, la même phrase doit être lue par plusieurs personnes. Ceci n'est pas bien pris en charge dans Living Dictionaries car l'intérêt y est de capturer comment une phrase est prononcée et il suffit qu'une seule personne la prononce. D'autre part, en NLP et, plus spécifiquement, en reconnaissance automatique de la parole (ASR), les différentes caractéristiques des voix des personnes en parlant la même phrase doivent être capturées, afin que les applications construites sur ces données puissent fonctionner pour tout le monde.

Ainsi, nous nous sommes finalement installés sur Mozilla Common Voice. La première étape était de faire une demande de langue. Une fois cette demande approuvée pour chacune de nos trois langues, nous avons dû localiser les pages associées à nos langues en utilisant une plate-forme fournie par Mozilla connue sous le nom de Pontoon (https://pontoon.mozilla.org). Cela impliquait de traduire plus d'un millier de chaînes techniques dans chaque langue, une tâche nécessitant à la fois des connaissances techniques et des compétences linguistiques, y compris la capacité de créer des termes appropriés pour de nouveaux concepts techniques tels que « base de données », « téléchargement » ou « reconnaissance automatique de la parole ». Ce processus a pris beaucoup de temps et était une étape nécessaire avant le lancement de la langue sur Mozilla Common Voice. Après le lancement, nous avons téléchargé les phrases de texte collectées précédemment et une fois qu'il y avait assez de texte disponible sur la plateforme, nous avons pu commencer à lire et à enregistrer. Nos DCL ont recruté davantage de bénévoles pour lire et enregistrer, assurant la diversité des voix nécessaire pour les données de parole.

Les DCL ont fourni une assurance continue de la qualité en examinant et en corrigeant, au besoin, à la fois le texte et les données audio en même temps que la contribution aux données.

## 5 Résultats

## 5.1 Données textuelles

Nous avons recueilli 30 000 phrases de texte pour chacune des trois langues et avons demandé à des contributeurs maîtrisant à la fois leur langue maternelle et le Kiswahili de fournir des traductions. Cela a abouti à la création de trois corpus parallèles : Kidaw'ida-Kiswahili,

Kalenjin-Kiswahili et Dholuo-Kiswahili. Ces corpus parallèles sont disponibles gratuitement en téléchargement sur https://zenodo.org/records/13355021 (Mbogho et al., 2025). Le même dépôt reste sur Github, où il peut être mis à jour et réuploadé sur Zenodo. Ceci est important non seulement pour l'expansion continue des ensembles de données, mais aussi pour apporter les corrections et les améliorations de qualité nécessaires.

Pour analyser la cohérence de traduction des corpus, nous avons utilisé deux mesures. La première est le Ratio de Longueur Moyenne de Phrase qui calcule le ratio de la longueur moyenne des phrases de la langue cible par rapport à la longueur moyenne des phrases de la langue source. Cette mesure montre si les traductions s'étendent ou se contractent par rapport aux originaux. Un nombre compris entre 0,8 et 1,3 est généralement considéré comme indicatif de traductions de bonne qualité. Pour les trois corpus de cette étude, le rapport moyen de longueur de phrase se situe dans la plage 1,0-1,2, ce qui indique que les phrases cibles sont généralement plus longues, jusqu'à 14 % pour le dholuo-kiswahili et 13 % pour le kidawida-kiswahili. Pour le Kalenjin-Kiswahili, l'expansion est minime (les phrases source et cible sont généralement de la même longueur) avec un pourcentage inférieur à 1 % (voir Tableau 2).

Le tableau 2 montre également la corrélation de longueur de phrase calculée à l'aide de la mesure r de Pearson. Cela montre à quel point les longueurs de phrases correspondent fortement entre les deux langues dans un ensemble de données parallèles. Elle mesure la cohérence de la traduction, où les valeurs supérieures à 0,8 indiquent une probabilité d'un bon alignement et de motifs de longueur de traduction cohérents, tandis que les valeurs inférieures à 0,5 montrent des problèmes d'alignement possibles ou des différences structurelles majeures entre les langues. Les trois corpus montrent des modèles d'alignement cohérents entre le kiswahili et les langues locales correspondantes avec des valeurs supérieures à 0,8, à l'exception de Kalenjin, qui a environ 0,75.

Les informations ci-dessus seront utiles lorsque les modèles de traduction automatique seront entraînés et que les applications correspondantes seront développées.

## 5.2 Données de voix

La collecte de données vocales est en cours, mais actuellement les données de parole sur Mozilla Common Voice sont telles qu'indiquées dans le Tableau 2.

Comme le genre, l'âge est un facteur important à prendre en compte lors de la collecte de données vocales, car la voix d'une personne change normalement avec l'âge. Pour cette raison, les catégories d'âge devraient couvrir une large gamme et correspondre autant que possible à la distribution dans la population générale. La figure 1 montre la répartition par âge des contributeurs de voix dans notre projet. La plupart des contributeurs avaient entre 20 et 29 ans. Il y a donc place à l'amélioration à cet égard alors que nous planifions l'expansion des travaux.

p07-01.png

Tableau 1 : Analyse de la cohérence de la traduction

p07-02.png

Tableau 2 : Données de parole sur Mozilla Common Voice

p07-03.png

Figure 2 : Tranche d’âge des contributeurs de voix

## 6 Discussion

Ce travail a été guidé par trois questions de recherche. Nous avons cherché à déterminer quelles méthodes sont efficaces pour acquérir des données destinées à la construction de corpus linguistiques pour les langues peu dotées ; comment motiver les communautés à contribuer aux données linguistiques ; et comment garantir la qualité des données collectées.

Nous avons désigné le type de crowd-sourcing que nous avons utilisé comme "sélectif" car les contributeurs étaient connus des membres de l'équipe de projet. Les chercheurs ont recruté des DCL qu'ils connaissaient et, à leur tour, les DCL ont recruté des contributeurs parmi leurs contacts proches. C'était important parce que la maîtrise de la langue était une considération clé et que l'utilisation d'une foule « aléatoire » aurait pu compromettre la qualité des données. Nous avons constaté que le crowd-sourcing sélectif était une approche utile pour le développement de corpus de langues africaines, permettant de concilier la génération rapide de données et l'assurance qualité. Cependant, cette approche peut ne pas bien s'adapter aux projets de plus grande envergure. Dans ce cas, un projet peut devoir accepter des données de qualité variée, puis appliquer des mesures de contrôle de qualité supplémentaires de manière plus agressive lors d'une phase ultérieure.

En ce qui concerne la motivation des communautés à participer à des projets linguistiques comme le nôtre, la leçon tirée de ce projet est que la rémunération est cruciale. Certains de nos contributeurs traversaient des périodes de chômage, et c'est ce qui leur a permis de participer librement. Il est important d'offrir une compensation raisonnable pour le temps, les efforts et l'expertise linguistique des contributeurs. Nous avons également constaté que de nombreuses personnes avec lesquelles nous avons parlé n'avaient pas conscience de l'importance de leur propre langue. Grâce à notre projet, nous avons des preuves anecdotiques qu'il y a une prise de conscience accrue de la valeur des langues africaines et des moyens dont disposent les communautés pour participer aux efforts de constitution de corpus.

La qualité des données recueillies demeure un défi. Bien que la plupart des données que nous avons produites dans ce projet soient de bonne qualité, nous trouvons parfois des contributions de faible qualité dans les ensembles de données. Le travail de révision et de correction est donc en cours. Nous attribuons ce défi à un manque de sérieux envers la tâche parmi une minorité des contributeurs. Nous spéculons que la compensation nécessaire que nous avons soulignée ci-dessus peut être une arme à double tranchant; un projet peut attirer des participants en raison de la rémunération, plutôt que de tout engagement à fournir des contributions linguistiques de qualité. Cependant, nous sommes encouragés par le fait que la majorité des participants étaient sérieux au sujet de la tâche et estimaient qu'ils avaient un intérêt personnel à promouvoir leur propre langue. Éduquer les communautés africaines sur la valeur de leurs langues et leur potentiel à apporter des contributions importantes devrait être une priorité dans les projets linguistiques.

## 7 Conclusions et travaux futurs

Le projet a duré un an et a généré environ 90 000 paires de phrases pour les corpus de textes parallèles Kidaw'ida-Kiswahili, Kalenjin-Kiswahilli et Dholuo-Kiswahili. Nous avons également recueilli 268 heures de parole enregistrée pour le kidaw'ida, le kalenjin et le dholuo au moment de la conclusion du projet.

Les chercheurs cherchent activement à obtenir plus de financement pour poursuivre le travail et l'étendre à d'autres langues africaines. Nous recommandons que les jeux de données soient utilisés dans leur état actuel pour entraîner des modèles afin d'établir une référence pouvant servir d'indication du niveau d'exactitude actuellement atteignable. Il est également important de documenter ce qui est possible avec de petits ensembles de données, car toutes les applications ne nécessitent pas des quantités massives de données.

Les ensembles de données sont disponibles sur des plateformes en libre accès, à savoir Zenodo et Mozilla Common Voice. Toute personne souhaitant télécharger les données depuis l'une ou l'autre des plateformes peut le faire sans frais et avec des obstacles minimaux, car les licences sur les deux plateformes sont très permissives. Les développeurs sont encouragés à profiter de cet accès non restreint aux données pour entraîner des modèles et développer des applications dans ces trois langues. Les communautés linguistiques sont encouragées à continuer d'enrichir les dépôts afin d'atteindre une plus grande exactitude dans les futurs modèles.

Le projet démontre comment les efforts de base dans la construction de corpus peuvent soutenir l'inclusion des langues africaines dans les innovations de l'intelligence artificielle. En plus de combler les lacunes en matière de ressources, ces corpus sont essentiels pour promouvoir la diversité linguistique et autonomiser les communautés locales en permettant des applications de traitement du langage naturel adaptées à leurs besoins. Alors que des pays africains comme le Kenya adoptent de plus en plus la transformation numérique, le développement de ressources linguistiques en langues autochtones devient essentiel pour une croissance inclusive. Nous encourageons la collaboration continue des locuteurs natifs et des développeurs pour étendre et utiliser ces corpus.

## Limites

Une limite de ce projet est que nous n'avons pas fait suffisamment d'efforts pour recruter des participants de tous les groupes d'âge. La plupart d'entre eux sont tombés dans la tranche d'âge 20-29. Cela limiterait les performances des modèles de reconnaissance automatique de la parole entraînés sur les données. Toutefois, nous nous attendons à ce que la contribution continue de l'ensemble de la communauté donne lieu à une plus grande représentation en ce qui concerne l'âge. Pourtant, il est important de prêter attention à l'aspect de l'âge dans les travaux futurs.

Les problèmes de licences sont une préoccupation majeure dans la constitution de corpus pour les langues à faibles ressources. Une implication plus grande des spécialistes de la propriété intellectuelle est essentielle pour garantir que les communautés linguistiques ne soient pas désavantagées mais plutôt bénéficient des données résultantes et des applications associées. Cette considération a été écartée par les fonds disponibles.

Comme mentionné précédemment, même si nous avons veillé à ce que chaque contributeur soit connu de quelqu'un dans l'équipe du projet, nous avons encore eu des participants qui n'ont pas pris le travail au sérieux et ont contribué des données de faible qualité. Dans les projets futurs, nous donnerons la priorité à une vérification plus rigoureuse des contributeurs et au recrutement d'une équipe d'assurance qualité plus importante.

## Remerciements

Ce travail a été réalisé avec le soutien de Lacuna Fund, une initiative cofondée par The Rockefeller Foundation, Google.org, le Centre de recherches pour le développement international du Canada et la GIZ au nom du ministère fédéral allemand de la Coopération économique et du Développement (BMZ). Les auteurs souhaitent également remercier les communautés linguistiques Kidaw'ida, Kalenjin et Dholuo d'avoir partagé leurs langues avec le monde.

## Déclarations

Les opinions exprimées ici ne reflètent pas nécessairement celles de Lacuna Fund, de son comité de pilotage, de ses financeurs ou de Meridian Institute.

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, and 1 others. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Quin Elizabeth Awuor. 2019. Language policy in education: The practicality of its implementation and way forward. Journal of Language, Technology & Entrepreneurship in Africa, 10(1):94–109.

Ayo Bamgbose. 2011. African languages today: The challenge of and prospects for empowerment under globalization. In Selected proceedings of the 40th annual conference on African linguistics, pages 1–14. Cascadilla Proceedings Project Somerville.

Louis-Jean Calvet. 1974. Linguistique et colonialisme. Petit traité de glottophagie, Paris, Payot.

Florence J. Chelimo and Kiplagat Chelelgo. 2016. Precolonial political organization of the kalenjin of kenya: An overview. International journal of innovative research and development, 5.

François Chollet. 2021. Deep learning with Python. Manning.

Bernd Heine and Derek Nurse. 2000. African languages: An introduction. Cambridge University Press, United Kingdom.

Yang Liu, Jiahuan Cao, Chongyu Liu, Kai Ding, and Lianwen Jin. 2024. Datasets for large language models: A comprehensive survey. arXiv preprint arXiv:2402.18041.

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, and Vivian Oloo. 2025. Building low-resource african language corpora: A case study of kidawida, kalenjin and dholuo. arXiv preprint arXiv:2501.11003.

A.F. Mcharo. 1995. Mizango na Maza ra Kidawida ra Kufuma Kokala. Peter Bostock, Kenya.

Faith K Naibei and David Lwangale. 2018. A comparative study of the kalenjin dialects. International Journal of Academic Research in Business and Social Sciences, 8(8):476–503.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and 1 others. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: Experiences and lessons. Applied AI Letters, 5(2):e92.

Rosemary N Nduati. 2016. The post-colonial language and identity experiences of transnational Kenyan teachers in US Universities. Ph.D. thesis, Syracuse University.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353.

Perez Ogayo, Graham Neubig, and Alan W Black. 2022. Building tts systems for low resource languages under resource constraints. In Proc. S4SG 2022.

Bethwell A Ogot. 2002. Historical portrait of western kenya up to 1895 bethwell a. ogot. Historical Studies and Social Change in Western Kenya: Essays in Memory of Professor Gideon S. Were, 13(4):99–120.

Albert Gordon Omulo and John James Williams. 2018. A survey of the influence of 'ethnicity', in african governance, with special reference to its impact in kenya vis-à-vis its luo community. African Identities, 16(1):87–102.

Hugo Touvron, Louis Martin, Kevin R. Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, and 1 others. 2023. Llama 2: Open foundation and fine-tuned chat models. ArXiv, abs/2307.09288.

Barack Wanjawa, Lilian Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2023. Kencorpus: A kenyan language corpus of Swahili, dholuo and luhya for natural language processing tasks. In Journal for Language Technology and Computational Linguistics, Vol. 36 No. 2, pages 1–27, unknown. German Society for Computational Linguistics and Language Technology.
