> Machine translation (fr) of "Amharic DBpedia Chapter: A Knowledge Graph for a Low-Resource Language" by HIzkiel Mitiku Alemayehu, Tilahun Abedissa Taffa, Meti Adane Bayissa, Andargachew Asfaw Zewge, Hamada Zahera, Ricardo Usbeck, Axel-Cyrille Ngonga Ngomo, https://aclanthology.org/2026.lrec-1.627/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Chapitre amharique de DBpedia : un graphe de connaissances pour une langue peu dotée

HIzkiel Mitiku Alemayehu, Tilahun Abedissa Taffa, Meti Adane Bayissa, Andargachew Asfaw Zewge, Hamada Zahera, Ricardo Usbeck, Axel-Cyrille Ngonga Ngomo

**Affiliations**  
Hizkiel Mitiku Alemayehu1, Tilahun Abedissa Taffa2,3, Meti Bayisa4,  
Andargachew Asfaw4, Hamada M. Zahera1, Ricardo Usbeck2,  
and Axel-Cyrille Ngonga Ngomo1  
1Data Science Group, Heinz Nixdorf Institute, Paderborn University, Paderborn, Germany  
2Artificial Intelligence and Explainability, Leuphana University of Lüneburg, Germany  
3Department of Informatics, University of Hamburg, Germany  
4Addis Ababa University, Addis Ababa, Ethiopia  
  
, , 

## Résumé

DBpedia est un projet piloté par la communauté qui extrait des connaissances structurées de Wikipédia via des chapitres spécifiques à la langue. Nous présentons les premières étapes vers le chapitre DBpedia en amharique en étendant le cadre d'extraction DBpedia (DEF) pour prendre en charge Wikipédia en amharique, y compris des composants spécifiques à la langue tels que des analyseurs syntaxiques de dates éthiopiennes, un convertisseur de calendrier éthiopien–grégorien, un convertisseur de nombres arabe–guèze, et des mappages de modèles amhariques, ainsi que des pipelines d'extraction automatisés et la publication du graphe de connaissances résultant via un site web en direct, une collection DBpedia Databus et des points de terminaison de requête. Pour le mappage, nous évaluons le modèle de traduction zero-shot NLLB-200 sur les noms de propriétés d'infobox en amharique, obtenant un score BLEU de 45,31. Pour l'alignement de l'ontologie, nous lions les propriétés mappées aux propriétés de l'ontologie DBpedia sur 58 classes DBpedia et évaluons des encodeurs multilingues prenant en charge l'amharique, y compris Afro-XLM-R Base, XLM-R Base et mBERT ajusté en amharique. Le modèle Afro-XLM-R ajusté fin atteint une exactitude Top-10 de 92,1 % et une forte performance de classement, mesurée par le Mean Reciprocal Rank (MRR). Nous publions toutes les ressources développées pour le chapitre DBpedia en amharique, y compris l'analyseur syntaxique de dates éthiopiennes, le convertisseur de calendrier éthiopien–grégorien, le convertisseur de numéraux arabe–guèze, les mappages de modèles amhariques, les flux de travail d'extraction automatisés et le graphe de connaissances DBpedia en amharique résultant avec accès public via la collection DBpedia Databus, le point de terminaison de requête Tentris et le site web en direct à l'adresse am.dbpedia.org.

## Mots-clés

DBpedia, graphe de connaissances, Web sémantique

## 1. Introduction

L'amharique est l'une des langues de travail nationales d'Éthiopie et est également utilisée comme langue de travail dans plusieurs États régionaux (Tesfagerish et al., 2022). Il appartient à la famille des langues afro-asiatiques, plus précisément à la branche éthio-sémitique, et est étroitement lié au tigrinya et au tigré (Hudson, 2013). Comme les autres langues sémitiques, l'amharique présente des caractéristiques linguistiques typiques, telles que la morphologie à racines et schèmes, dans laquelle les mots sont formés en insérant des voyelles dans des racines consonantiques pour exprimer différentes significations grammaticales (Hudson, 2013). La langue est écrite dans l'écriture ge'ez (les caractères connus sous le nom de Fidäl), qui suit le système d'écriture Abugida (አቡጊዳ) (Daniels et Bright, 1996).

L'écriture contient 33 caractères consonantiques de base, chacun apparaissant sous sept formes vocaliques (ordres), résultant en plus de 230 symboles syllabiques distincts (Daniels et Bright, 1996). Le système d'écriture se lit de gauche à droite et est également utilisé pour d'autres langues sémitiques éthiopiennes telles que le tigrinya (Daniels et Bright, 1996). En raison de sa longue utilisation historique dans la gouvernance, la littérature et la vie culturelle, l'amharique joue un rôle central dans le paysage linguistique et culturel de l'Éthiopie (Encyclopaedia Britannica, 2024).

Un projet piloté par la communauté, DBpedia extrait des connaissances structurées de Wikipedia et les publie sous forme de graphe de connaissances (KG) ouvert (Auer et al., 2007). L'objectif de DBpedia est de transformer les informations semi-structurées de Wikipédia en données structurées lisibles par machine qui peuvent être interrogées et intégrées avec d'autres ensembles de données sur le Web sémantique. DBpedia est devenu l'un des principaux hubs du nuage de données ouvertes liées, interconnectant de nombreux jeux de données et permettant des applications de KG telles que la recherche sémantique, les systèmes de questions-réponses et l'intégration de données (Auer et al., 2007).

Le DBpedia KG est généré à l'aide du DBpedia Extraction Framework (DEF), un framework logiciel qui traite les vidages de contenu Wikipedia et les convertit en triplets RDF structurés. Comme l'illustre la Figure 1, le cadre d'extraction suit un pipeline à plusieurs étapes. Tout d'abord, l'étape d'entrée obtient les données de Wikipédia soit à partir des fichiers de sauvegarde périodiques de Wikipédia, soit via l'API MediaWiki. Ces fichiers de sauvegarde contiennent le contenu textuel et structurel complet des articles de Wikipédia, y compris les infoboxes, les catégories, les modèles et les liens.

p02-01.png

Figure 1 : Aperçu du cadre d'extraction de DBpedia. Source de l'image (Morsey et al., 2012 ; Lehmann et al., 2015).

Lors de l'étape d'analyse syntaxique, le DEF traite la mise en forme Wikipédia à l'aide d'un analyseur syntaxique Wiki qui interprète la syntaxe MediaWiki et identifie les éléments structurels tels que les modèles d'infobox, les catégories et les liens. Cette étape convertit le balisage wiki brut en une représentation intermédiaire adaptée à l'extraction de données structurées. Dans l'étape d'extraction ultérieure, le cadre applique un ensemble d'extracteurs spécialisés pour générer des informations structurées à partir du contenu analysé. DBpedia emploie principalement deux approches d'extraction : l'extraction basée sur le mappage et l'extraction brute. L'extraction basée sur le mappage utilise des mappages d'ontologie définis par la communauté qui alignent les modèles d'infobox Wikipédia avec l'ontologie DBpedia, permettant la génération de triplets RDF cohérents entre les articles (Lehmann et al., 2015). En revanche, l'extraction brute récupère directement des informations telles que des étiquettes, des liens de page, des catégories, des coordonnées géographiques et d'autres métadonnées à partir du contenu de Wikipédia sans s'appuyer sur des mappages ontologiques prédéfinis (Morsey et al., 2012). Enfin, lors de l'étape de sortie, les triplets RDF générés sont écrits vers différentes destinations, y compris des fichiers de sauvegarde et des points de terminaison SPARQL. Ces jeux de données sont stockés dans des bases de triplets telles que Virtuoso, permettant un stockage et une interrogation efficaces des KG à grande échelle. L'ensemble de données DBpedia résultant est ensuite publié en tant que Linked Open Data. Il peut être consulté via des points de terminaison SPARQL, des navigateurs RDF et des interfaces web, permettant la transformation du contenu Wikipédia collaborativement organisé en un KG qui prend en charge diverses applications du web sémantique (Auer et al., 2007 ; Lehmann et al., 2015).

DBpedia est organisé en chapitres spécifiques à la langue qui localisent les connaissances structurées pour les différentes communautés linguistiques en extrayant les informations des éditions linguistiques correspondantes de Wikipédia. Chaque chapitre adapte le pipeline d'extraction de DBpedia aux caractéristiques linguistiques et structurelles d'une langue particulière, permettant la publication de KG qui reflètent les connaissances locales. Ces chapitres sont construits en utilisant le DEF, qui combine l'extraction basée sur le mappage à partir des infoboxes de Wikipedia avec l'extraction brute à partir de texte semi-structuré (Morsey et al., 2012). L'extraction basée sur le mappage repose sur des mappages d'ontologie qui alignent les modèles Wikipédia avec les propriétés d'ontologie de DBpedia. En revanche, l'extraction brute récupère des informations supplémentaires telles que les étiquettes, les catégories, les liens et les coordonnées géographiques directement à partir du balisage Wikipedia. Grâce à ces mécanismes, les chapitres linguistiques jouent un rôle important dans l'expansion de la couverture multilingue de DBpedia et garantissent que les connaissances des différentes communautés Wikipédia deviennent disponibles sous forme de données ouvertes liées.

Bien que le DEF ait eu un impact important sur les langues à ressources élevées, sa couverture des langues à faibles ressources reste limitée (Cojan et al., 2013; Cabrio et al., 2014; Al-Feel, 2013), limitant l’accès aux connaissances structurées et entravant les applications en aval. Pour combler cette lacune, nous étendons le DEF pour prendre en charge l'amharique. La figure 2 présente un exemple de triplets extraits de la DBpedia amharique, offrant un aperçu des types de faits représentés dans le graphe de connaissances. Nous croyons que ce travail peut servir d'exemple pratique pour étendre DBpedia à d'autres langues à faibles ressources.

## Contributions

Cet article présente les premières étapes vers le chapitre amharique de DBpedia. L'amharique pose des défis linguistiques et techniques uniques, notamment l'écriture Ge'ez (éthiopienne) et le calendrier éthiopien, ainsi que des outils et des ressources communautaires limités (Chali et Parapatics, 2023; Al-Feel, 2015; Adnew et Liang, 2024; Nigatu et al., 2024). Les principales contributions de ce travail sont:

1. Extension du cadre d'extraction DBpedia à l'amharique. Nous étendons le cadre d'extraction DBpedia (DEF) avec des composants de traitement spécifiques à l'amharique, notamment un analyseur syntaxique de dates éthiopiennes, un convertisseur de calendrier éthiopien–grégorien et un convertisseur de numéraux arabes–guèze, permettant l'extraction structurée de l'encyclopédie Wikipédia en amharique.

2. Ressources de mappage en amharique. Nous créons des fichiers de mappage spécifiques à l'amharique dans le cadre de mappage de DBpedia pour aligner les propriétés de modèle de Wikipédia en amharique avec les propriétés de l'ontologie DBpedia et permettre l'extraction basée sur le mappage.

3. Automatisation pour le mappage et l'alignement d'ontologies. Nous étudions l'automatisation du mappage de modèles à ontologies en évaluant la traduction zero-shot NLLB-200 pour les propriétés d'infobox en amharique et en évaluant des encodeurs multilingues pour l'alignement d'ontologies.

4. Ressources et infrastructure ouvertes pour la DBpedia amharique. Nous publions le graphe de connaissances DBpedia amharique extrait et les ressources associées via des infrastructures publiques, y compris un site web en direct, une collection DBpedia Databus, un point de terminaison de requête Tentris, des flux de travail automatisés, une documentation et une version archivée sur Zenodo. Le tableau 1 résume les ressources et l'infrastructure pour le chapitre DBpedia amharique,

p03-01.png

Figure 2 : Cette image présente un extrait de triplets extraits de la DBpedia amharique, offrant un aperçu des faits dans le KG. Sont mis en évidence des faits sur l'Éthiopie, tels que sa monnaie (Birr), sa forme de gouvernement (république fédérale), son rang mondial en termes de population (13e) et sa capitale (Addis-Abeba, fondée en 1885). Ainsi que des informations historiques sur l'empereur Ménélik II (l'un des rois des rois de l'histoire éthiopienne), y compris son épouse Etege Tayitu Bitul, la fille de la reine Zewditu, et ses dates de naissance et de décès.

## 2. Travaux connexes

Au cours des deux dernières décennies, l'internationalisation de DBpedia s'est étendue grâce à la création de chapitres spécifiques à la langue, notamment en arabe, en coréen et en grec, pour répondre aux défis linguistiques et structurels uniques de chaque langue.

Al-Feel (Al-Feel, 2015) décrit la création d’une version structurée et de données liées de Wikipédia en arabe. Ils soulignent l'importance de l'implication de la communauté, des efforts de localisation et d'une vision à long terme pour soutenir la langue arabe dans l'intelligence artificielle et les applications basées sur la connaissance. Kim et al. (Kim et al., 2010) discutent de leurs efforts pour améliorer l'édition coréenne de DBpedia et proposent des méthodes pour enrichir la Wikipédia coréenne en utilisant les données de DBpedia. Leur travail se concentre principalement sur l'amélioration du cadre d'extraction pour mieux gérer les caractères non latins, spécifiquement le coréen, en introduisant un système de plug-in adapté à l'extraction spécifique à la langue. Cette amélioration a conduit à une augmentation significative de la quantité de données structurées extraites de la Wikipédia coréenne. De plus, ils explorent la traduction automatique des données d'infobox de la Wikipédia anglaise vers le coréen, visant à remédier aux déséquilibres d'information et à enrichir le contenu de la Wikipédia coréenne.

p03-02.png

Tableau 1 : Ressources et infrastructures publiques pour le chapitre amharique de DBpedia.

L'article présente également OntoCloud, une ontologie construite pour organiser et cartographier efficacement les modèles d'infobox et leurs attributs, facilitant une meilleure synchronisation et intégration des informations dans les différentes éditions linguistiques de Wikipédia. Pour le grec, Kontokostas et al. (Kontokostas et al., 2012) ont adapté le framework DBpedia pour supporter la langue grecque. Ils se concentrent sur l'activation des identifiants internationaux de ressources (IRI) qui permettent aux caractères grecs d'être utilisés directement dans les URI de ressources. Ils ont développé de nouveaux extracteurs adaptés à la Wikipédia grecque pour résoudre les problèmes de mappage des modèles et de normalisation du contenu.

## 3. Défis dans la construction du chapitre Amharique de DBpedia

Le cadre d'extraction construit des chapitres linguistiques via deux pipelines complémentaires : l'extraction basée sur le mappage, qui convertit les paramètres des infobox en triplets RDF à l'aide de mappages rédigés par la communauté, et l'extraction brute, qui exploite le contenu semi-structuré du texte de l'article. En pratique, la plupart des triplets de haute précision proviennent du chemin basé sur le mappage ; par conséquent, tout décalage entre l'utilisation de l'infobox de la page et la spécification correspondante du modèle/mappage entraîne des échecs. De même, la mise en forme spécifique à la langue (par exemple, calendriers, chiffres) que les analyseurs syntaxiques ne peuvent pas normaliser soit fera perdre des faits, soit introduira des valeurs invalides. Les défis suivants décrivent comment ces modes de défaillance se manifestent pour l'amharique.

## 3.1. Incohérences dans les Infoboxes de Wikipédia

Un défi important est l'incohérence entre les propriétés du modèle d'infobox de Wikipédia et leur utilisation sur les pages de Wikipédia en amharique. Cette inadéquation affecte directement la qualité et la couverture des triplets que nous pouvons extraire via des mappings. Les incohérences entre la conception du modèle et l'utilisation des pages sont un problème connu dans les pipelines d'extraction basés sur Wikipédia (Morsey et al., 2012).

Cas 1 (propriété obsolète sur la page). Après une mise à jour de modèle, le paramètre et la balise HTML sont mis à jour, mais l'instance de page fait toujours référence à un nom de propriété précédent ; le paramètre n'est donc pas affiché dans l'infobox, et l'extracteur basé sur le mappage ne renvoie aucun triplet.

Cas 2 (non-correspondance à l'intérieur des balises d'inclusion). Le nom du paramètre de modèle et l'utilisation de la page sont mis à jour correctement, mais une balise liée interne au sein du modèle utilise toujours l'ancienne étiquette. Même si le modèle et la page semblent corrects, la balise include obsolète empêche le rendu, donc l'extracteur ne voit jamais la valeur, et aucun triplet n'est généré. En revanche, les paramètres déjà alignés avec la définition du modèle sont rendus et extraits, ce qui rend généralement ce problème difficile à détecter automatiquement.

Dans une analyse préliminaire de plusieurs pages de Wikipédia en amharique, des cas récurrents de telles incohérences ont été identifiés. Étant donné que chaque incohérence supprime tous les triplets pour le champ concerné, même un petit nombre de cas entraîne une perte disproportionnée de connaissances extraites. De plus, la localisation et la réparation de telles incohérences nécessitent des modifications manuelles au niveau de la page ou du modèle, une tâche de maintenance fastidieuse et chronophage pour les communautés de langues peu dotées (Nigatu et al., 2024).

Nous avons résolu les incohérences en (i) corrigeant directement les pages concernées et (ii) en ajoutant des redirections/alias dans les définitions de modèles pour préserver les noms de paramètres hérités. Bien qu’efficaces, les deux approches prennent du temps et ne peuvent pas être mises à l’échelle.

## 3.2. Défis spécifiques à la langue

Au-delà des problèmes structurels, l'amharique introduit des problèmes de normalisation spécifiques à la langue pour les dates et les chiffres.

Un défi majeur dans l'extraction de données structurées à partir de Wikipédia en amharique provient des différences entre les calendriers éthiopien et grégorien. Le calendrier éthiopien se compose de 13 mois (12 mois de 30 jours et un 13e mois court de 5 ou 6 jours), tandis que le calendrier grégorien suit une structure de 12 mois avec des longueurs de mois variables. Par conséquent, les dates apparaissant dans les infoboxes peuvent ne pas être conformes aux attentes grégoriennes; par exemple, une valeur telle que 1.13.2017 est syntaxiquement valide dans le calendrier éthiopien mais invalide selon les conventions grégoriennes. Par conséquent, les analyseurs syntaxiques conçus pour les formats de date grégorienne échouent lorsqu'ils rencontrent un 13e mois. De plus, le Nouvel An éthiopien (Meskerem 1) a lieu le 11 septembre (ou le 12 septembre les années bissextiles grégoriennes), décalant l'alignement temporel des événements entre les deux systèmes (Tamrat, 2008). Ces différences structurelles compliquent l'analyse syntaxique et la normalisation automatiques des valeurs de date au sein du DBpedia Extraction Framework, qui suppose des formats de date grégorienne.

Un autre défi concerne la représentation des nombres en utilisant des chiffres Ge'ez. Contrairement au système décimal positionnel utilisé dans les chiffres arabes, le système de numération guèze combine des symboles additifs et multiplicatifs, où des marqueurs tels que ፻ (100) et ፼ (10 000) fonctionnent comme des multiplicateurs hiérarchiques au sein d'une expression numérique. Par conséquent, un numéral tel que ፯፻፷፭፼፵፫፻፳፩ ne peut pas être interprété par une simple correspondance de tokens ou une analyse syntaxique positionnelle. Au lieu de cela, la structure du numéral encode des relations multiplicatives imbriquées qui doivent être résolues pour obtenir la valeur numérique correspondante.

Cette représentation non positionnelle pose des difficultés aux systèmes d'extraction d'information conçus pour les langues utilisant les chiffres arabes, nécessitant des stratégies d'analyse syntaxique spécialisées pour interpréter correctement les expressions numériques dans la Wikipédia en amharique. Les différences de calendrier et de numéraux illustrent comment les conventions spécifiques à la langue introduisent une complexité supplémentaire lors de l'adaptation du DBpedia Extraction Framework à l'amharique.

## 4. Le chapitre Amharique de DBpedia

Pour créer le chapitre Amharique de DBpedia, nous avons d'abord mis en place des extracteurs personnalisés et des outils linguistiques. Nous avons adapté l'extracteur basé sur le mappage pour traiter le système d'écriture Ge'ez (éthiopien) et pour gérer les formats de calendrier éthiopiens (par exemple, 2016 ዓ.ም).

Ensuite, nous avons mis à jour le serveur de mappages pour inclure des liens de prédicats amharique–anglais pour des ontologies principales telles que dbo:Person, dbo:Place et dbo:Event. Par exemple, nous associons l'attribut de l'infobox amharique የተወለዱበት ቀን (date de naissance) à dbo:birthDate. Cela garantit que les valeurs des infoboxes de haute précision sont systématiquement converties en triplets RDF.

## 4.1. Création de nouveaux mappages

Dans Wikipédia, les infoboxes présentent des faits clés dans un résumé tabulaire défini par des modèles (Auer et al., 2007). Figure ?? montre une infobox amharique pour l'Afrique. Notre couche de mappage aligne ces attributs d'infobox avec les propriétés de l'ontologie DBpedia, permettant une extraction fiable et consciente du schéma.

Pour extraire des données de la boîte d'information de Wikipédia, nous avons créé et ajouté manuellement de nouveaux fichiers de mappage amharique au wiki de mappages DBpedia. Les statistiques actuelles de mappage pour l'amharique sont résumées dans le Tableau 2.

p05-01.png

Tableau 2 : Statistiques de mappage pour l'amharique (am) : pourcentage et nombre de (1) modèles mappés — modèles d'infobox distincts liés aux mappages DBpedia, (2) propriétés mappées — paramètres de modèle uniques assignés à des propriétés d'ontologie, (3) occurrences de modèles mappés — utilisations totales de modèles mappés à travers les pages de Wikipédia, et (4) occurrences de propriétés mappées — occurrences totales de propriétés mappées à travers Wikipédia en amharique.

Nous avons poursuivi en étendant le cadre pour l'amharique en configurant des extracteurs et en ajoutant des composants d'analyse syntaxique sensibles à la langue pour extraire des connaissances structurées de Wikipédia en amharique.

## 4.2. Extension du cadre d'extraction de DBpedia

Nous avons étendu le DBpedia Extraction Framework (DEF) avec des analyseurs syntaxiques adaptés à l'amharique et introduit des extracteurs supplémentaires en adaptant des composants de la configuration anglaise. Ces extracteurs et analyseurs syntaxiques sont inclus dans la configuration par défaut du DEF amharique.

GeoCoordinate Parser extrait les coordonnées géographiques (Auer et al., 2007).

Date Time Parser — normalise les dates/heures pour l'ingestion de KG (Auer et coll., 2007).

Date Interval Mapping capture les plages de temps pour les événements (Auer et al., 2007).

Disambiguation Extractor traite les pages de désambiguïsation (Auer et al., 2007).

Gender Extractor ajoute des informations sur le genre lorsqu’elles sont disponibles (Auer et al., 2007).

Homepage Extractor — lie les entités aux sites Web officiels (Auer et al., 2007).

Image Extractor — récupère des images représentatives (Auer et al., 2007).

Infobox Extractor convertit les champs infobox en triplets (Auer et al., 2007).

Topical Concepts Extractor — identifie les concepts saillants (Auer et al., 2007).

Le tableau 3 montre le nombre de triplets RDF uniques, l'extracteur utilisé et le type de données extraites.

Le tableau 4 présente un résumé général des données extraites. Les données ont été extraites du dump de Wikipédia du 8 août 2025.

## 4.3. Gestion des nuances spécifiques à l'amharique

Conversion de calendrier. L'algorithme 1 montre la procédure de conversion de date. Il convertit une date du calendrier éthiopien en calendrier grégorien en utilisant une procédure en deux étapes. Tout d'abord, la date éthiopique est convertie en un Numéro de Jour Julien (JDN), qui représente un décompte continu de jours à partir d'un point de référence fixe. Deuxièmement, le JDN est transformé en la date grégorienne correspondante.

L'entrée consiste en une année éthiopienne Y<sub>e</sub>, un mois M<sub>e</sub>, et un jour D<sub>e</sub>, où 1 ≤ M<sub>e</sub> ≤ 13. Dans le calendrier éthiopien, les douze premiers mois contiennent chacun 30 jours, tandis que le treizième mois (Pagume) contient cinq jours dans les années ordinaires et six jours dans les années bissextiles.

p06-01.png

Tableau 3 : Résumé des extracteurs et nombre de triplets uniques.

p06-02.png

Tableau 4 : Résumé du graphe (instantané de DBpedia en amharique ; extraction basée sur un dump). « Degré sortant moyen (IRIs uniquement) » exclut les objets littéraux.

L'algorithme commence par définir l'époque éthiopienne E<sub>0</sub>, qui correspond au numéro de jour julien du premier jour du calendrier éthiopien (1 Meskerem 1). Il définit également une fonction d'année bissextile IsLeap(Y<sub>e</sub>), où une année est considérée comme une année bissextile si (Y<sub>e</sub> + 1) mod 4 = 0. Cela détermine si Pagume contient cinq ou six jours.

Avant d'effectuer la conversion, l'algorithme vérifie que la date d'entrée est valide. Si le mois est Pagume (M<sub>e</sub> = 13) et que le jour dépasse le nombre maximal de jours autorisés dans ce mois (cinq ou six selon l'année bissextile), l'algorithme retourne un résultat invalide.

La date éthiopienne est ensuite convertie en un numéro de jour julien en calculant le nombre total de jours qui se sont écoulés depuis l'époque éthiopienne. Ce calcul inclut les jours apportés par les années précédentes, les jours bissextiles, les mois complétés dans l'année en cours et le jour actuel dans le mois.

Une fois le numéro de jour julien obtenu, l'algorithme le convertit en date grégorienne en utilisant la méthode Fliegel-Van Flandern (Fliegel et Van Flandern, 1968). Cette procédure arithmétique déduit l'année, le mois et le jour grégoriens par une séquence d'opérations entières basées sur le JDN.

Enfin, l'algorithme retourne la date grégorienne correspondante (Y<sub>g</sub>, M<sub>g</sub>, D<sub>g</sub>).

p06-03.png

Conversion de numéraux. L'algorithme 2 convertit une séquence de tokens de numéraux gé'ez en une valeur numérique arabe en interprétant la structure multiplicative du système de numéraux gé'ez. L'entrée est un tableau de tokens A, où chaque token a déjà été mappé à sa valeur entière correspondante. L'algorithme définit également un ensemble de marqueurs multiplicatifs M = {100, 10000}, qui représentent les chiffres spéciaux Ge'ez utilisés pour désigner les centaines et les dizaines de milliers.

La conversion est effectuée par la fonction récursive Calc(start, end), qui évalue la valeur numérique représentée par la sous-séquence de tokens entre les indices start et end. Si la sous-séquence est vide, la fonction renvoie None. Si la sous-séquence contient un seul token, la valeur de ce token est retournée directement.

Pour des séquences plus longues, l'algorithme balaye d'abord la plage de tokens de droite à gauche pour identifier des indices correspondant à des symboles multiplicateurs (c'est-à-dire des tokens dont la valeur appartient à M). Ces multiplicateurs agissent comme des séparateurs structuraux dans le système numérique Ge'ez.

Pour chaque position de multiplicateur i, la séquence est divisée en une partie gauche et une partie droite. La partie gauche représente le coefficient qui multiplie la valeur du multiplicateur, tandis que la partie droite représente le reste du nombre. L'algorithme évalue récursivement les deux parties en utilisant Calc. Si la partie gauche est absente, la valeur par défaut est 1, reflétant le multiplicateur implicite dans des expressions telles que "×100". Si la partie droite est absente, elle vaut 0 par défaut.

Pour garantir une structure numérique valide, l'algorithme vérifie que le coefficient précédant un multiplicateur ne dépasse pas le multiplicateur lui-même. Plus précisément, si le multiplicateur est 100, la valeur gauche doit être inférieure à 100, et si le multiplicateur est 10000, la valeur gauche doit être inférieure à 10000. Si cette condition est violée, l'algorithme renvoie None, indiquant une forme numérique non valide.

Si la structure du multiplicateur est valide, la valeur numérique est calculée comme la valeur du multiplicateur multipliée par le coefficient de gauche, plus la valeur de la sous-séquence droite. Si aucun token multiplicateur n'est trouvé dans la plage, la séquence est interprétée comme un numéral purement additif, et le résultat est obtenu en faisant la somme de toutes les valeurs des tokens.

Cette procédure récursive permet à l'algorithme d'évaluer correctement les formes additives simples et les formes multiplicatives composées dans le système numérique Ge'ez.

Algorithme 2 Conversion des chiffres Ge'ez en chiffres arabes

p07-03.png

## 5. Automatisation

L'objectif de cette section est d'examiner si les modèles de langage de pointe peuvent aider à créer de nouveaux chapitres DBpedia pour les langues à faibles ressources. Plutôt que d'automatiser entièrement le processus, notre objectif est d'évaluer dans quelle mesure ces modèles peuvent soutenir fiablement les tâches clés du flux de travail de mappage de DBpedia, en particulier la traduction des propriétés de modèle et l'alignement des propriétés de l'ontologie. Nous explorons le mappage basé sur la traduction en utilisant un modèle de traduction automatique multilingue et l'alignement des propriétés de l'ontologie en utilisant des encodeurs. Grâce à cette investigation, nous visons à comprendre les forces et les limites des modèles de langage actuels.

## 5.1. Traduction des propriétés de modèles

La création d'un nouveau chapitre DBpedia nécessite la construction de mappages de modèles qui relient les attributs d'infobox aux propriétés de l'ontologie DBpedia. Cependant, la rédaction manuelle de ces mappages prend du temps et est sujette aux erreurs, en particulier pour les langues peu dotées telles que l'amharique, où la participation communautaire est limitée et les contributeurs experts sont rares. Pour réduire l'effort manuel, nous avons exploré l'automatisation basée sur la traduction pour générer des candidats de propriétés de modèle en amharique.

Ce travail a utilisé NLLB-200 (No Language Left Behind), un modèle de traduction automatique neuronale multilingue (Team et al., 2022). NLLB-200 a été sélectionné pour son support explicite en amharique et sa disponibilité ouverte, permettant un pipeline DBpedia pratique et reproductible. Par rapport à d'autres références de TA amharique accessibles au public, il a démontré de meilleures performances lors d'évaluations antérieures (Alemayehu et al., 2024 ; Nigatu et al., 2025 ; Belay et al., 2022).

Configuration expérimentale. Nous avons compilé un ensemble de test de propriétés de modèles d'infobox en sélectionnant 10 modèles couramment utilisés de Wikipédia (par exemple, Person, Continents, Kings), chacun avec 25–96 paramètres. Chaque propriété a été indépendamment traduite en amharique par trois annotateurs. La concordance inter-juges, mesurée avec le kappa de Fleiss (Fleiss, 1971), était κ = 0,73. Pour la traduction de référence finale, nous avons appliqué le vote à la majorité : si deux ou trois annotateurs produisaient la même traduction, cette version était sélectionnée ; si les trois divergeaient, un quatrième annotateur tranchait. Les noms de propriétés en anglais ont également été traduits en amharique à l'aide de NLLB-200 dans un cadre zero-shot.

Résultats. Nous évaluons la qualité de traduction en utilisant les métriques standard BLEU (Papineni et al., 2002), METEOR (Banerjee et Lavie, 2005), ChrF++ (Popović, 2015), TER (Snover et al., 2009). Le modèle zero-shot NLLB-200 a obtenu les scores suivants : BLEU 45,31, chrF++ 73,13, TER 45,58 et METEOR 39,55. Ces résultats indiquent que le modèle capture une fidélité lexicale et sémantique substantielle pour l'amharique dans un scénario à faibles ressources.

Analyse des erreurs. Malgré des scores prometteurs, une post-édition est nécessaire avant d'intégrer les traductions dans les fichiers de mapping. Les problèmes typiques comprennent:

Perte de contexte : termes relationnels traduits trop littéralement.

Incohérence de terme: variantes de phrasés pour le même concept à travers les modèles.

Terminologie technique : termes de domaine qui doivent rester inchangés.

Dérive de formatage : variations structurelles qui rompent la syntaxe de mappage.

## 5.2. Alignement automatisé des propriétés d'ontologie pour l'amharique

Dans la section précédente, nous avons exploré l'automatisation de l'étape de mappage des modèles en utilisant un modèle de traduction pour aligner les champs de modèle amharique avec leurs homologues anglais. La présente sous-section porte sur l'étape suivante : l'alignement ontologique. Concrètement, après avoir mappé un champ de modèle amharique tel que « የትውልድ ቀን » (yetiwilidi k'eni, « date de naissance ») au champ de modèle anglais dateOfBirth, l'étape suivante consiste à assigner la propriété d'ontologie DBpedia correcte (par exemple, dbo:birthDate). Étant donné que l'amharique est une langue à faibles ressources, l'exécution manuelle de l'alignement de l'ontologie prend du temps et est sujette à des incohérences. Par conséquent, nous étudions si des encodeurs multilingues pré-entraînés peuvent aligner automatiquement les propriétés des modèles amhariques avec les propriétés de l'ontologie DBpedia.

Formellement, étant donné une propriété de modèle telle que "የመንግስት ዓይነት" (yemenigisiti 'ayineti), signifiant "type de gouvernement" dans la classe Country, la tâche est de prédire la propriété d'ontologie DBpedia correcte (par exemple, dbo:governmentType) à partir d'un ensemble de propriétés d'ontologie candidates. Nous formulons ce problème comme une tâche de classement sur l'ensemble des propriétés de l'ontologie.

Pour résoudre ce problème, nous modélisons l'alignement des ontologies comme un problème de récupération. Chaque propriété de modèle amharique est représentée comme une prémisse textuelle tenant compte de la classe, tandis que chaque propriété candidate de l'ontologie DBpedia est représentée par son texte de propriété. Les modèles de plongement de phrases sont entraînés en utilisant un objectif contrastif (MultipleNegativesRankingLoss) afin que les paires correctes prémisse–propriété soient rapprochées dans l'espace de plongement, tandis que les autres propriétés du lot servent de négatifs. Lors de l'inférence, nous encodons chaque prémisse et toutes les propriétés d'ontologie candidates, calculons les scores de similarité cosinus et classons les propriétés d'ontologie pour chaque instance de test.

Nous construisons un jeu de données de mappage de propriétés en amharique dérivé de la ressource Amharic Mapping et le stockons au format JSONL contenant des paires premise et property_text. Les paires en double sont supprimées avant l'entraînement et l'évaluation. Les expériences utilisent des divisions prédéfinies d'entraînement, de développement et de test ; les statistiques sommaires sont présentées dans le tableau 5.

p08-01.png

Tableau 5: Statistiques des ensembles de données.

Nous avons sélectionné trois encodeurs multilingues pré-entraînés avec un soutien confirmé à l'amharique. À savoir, Afro-XLM-R Base, (Alabi et al., 2022), XLM-R Base (Conneau et al., 2019) et mBERT (affiné sur l'amharique) Adelani (2021). Contrairement aux bancs d'essai multilingues génériques, ces modèles incluent soit un pré-entraînement en amharique, soit une adaptation à l'amharique.

L'entraînement et l'évaluation ont été effectués sur un seul GPU NVIDIA GeForce RTX 3090 (24GB) avec prise en charge de CUDA 12.6. Le système disposait de 64GB de RAM et fonctionnait sous Ubuntu 22.04 LTS. Les hyperparamètres sont résumés dans le tableau 6.

Nous rapportons les performances de classement à la fois en mode zero-shot et en mode ajusté finement en utilisant l'exactitude Top-k, le Rang Réciproque Moyen (MRR), et le Rang Moyen ; ici, le MRR est la moyenne réciproque du rang de la propriété correcte (plus c'est élevé, mieux c'est), et le Rang Moyen est la position moyenne du rang de la propriété correcte (plus c'est bas, mieux c'est). Les résultats sont résumés en 7.

La performance zero-shot est très faible, démontrant que l'alignement des propriétés ne peut pas être résolu sans ajustement fin, même avec de grands encodeurs multilingues.

p09-01.png

Tableau 6 : Configuration d'entraînement.

p09-02.png

Tableau 7 : Performance du mappage d'ontologies : zero-shot vs. affiné. La performance en zero-shot est extrêmement faible, ce qui indique qu'un ajustement fin est nécessaire pour obtenir des résultats efficaces. (Plus la valeur est basse, meilleur est le Mean Rank.)

L'ajustement fin améliore considérablement les performances, Afro-XLM-R apprenant efficacement la sémantique des propriétés conditionnées par classe et atteignant plus de 89 % d'exactitude dans le Top-5, ce qui en fait un candidat solide pour le démarrage de la DBpedia amharique. Dans l'ensemble, le réglage fin des encodeurs pré-entraînés permet un alignement précis et évolutif de l'ontologie DBpedia pour l'amharique. C'est aussi un témoignage du fait que l'intégration des LLM peut aider à enrichir les jeux de données pour les langues peu dotées. L'objectif de cette section est d'examiner si les modèles de langage de pointe peuvent aider à créer de nouveaux chapitres DBpedia pour les langues à faibles ressources. Plutôt que d'automatiser entièrement le processus, notre objectif est d'évaluer dans quelle mesure ces modèles peuvent soutenir fiablement les tâches clés du flux de travail de mappage de DBpedia, en particulier la traduction des propriétés de modèle et l'alignement des propriétés de l'ontologie. Nous explorons le mappage basé sur la traduction en utilisant un modèle de traduction automatique multilingue et l'alignement des propriétés de l'ontologie en utilisant des encodeurs. Grâce à cette investigation, nous visons à comprendre les forces et les limites des modèles de langage actuels.

## 6. Conclusion et recommandations

Ce travail a présenté le premier chapitre de DBpedia en amharique et a introduit des outils et des méthodes pour l'extraction de connaissances structurées dans une langue à faibles ressources. Nous avons étendu le DBpedia Extraction Framework avec des composants sensibles à l'amharique, y compris la conversion du calendrier éthiopien et la normalisation des numéraux Ge'ez. En outre, nous avons créé des correspondances de modèles amharique–anglais et exploré l'automatisation de la traduction de modèles et de l'alignement d'ontologies à l'aide de modèles de traduction automatique et d'encodeurs multilingues pré-entraînés. Nos résultats montrent que, bien que les modèles de langage zero-shot soient insuffisants pour un mappage d'ontologie précis, l'ajustement fin améliore considérablement la qualité de l'alignement, démontrant que l'automatisation sélective peut efficacement soutenir la construction de KG dans des contextes peu dotés. Nous avons extrait 528 370 triplets uniques de Wikipédia en amharique, fournissant la base de la DBpedia amharique. Toutes les ressources développées dans ce travail, y compris les mappages, les analyseurs syntaxiques, les extracteurs et les configurations de modèles, sont publiées sous une licence ouverte pour encourager la réutilisation et la contribution communautaire.

Bien que ce travail établisse la base technique du chapitre amharique, sa durabilité à long terme nécessite une implication active de la communauté. Un flux de travail collaboratif dans lequel les experts du domaine, les contributeurs linguistiques et les chercheurs participent aux examens de mappage et au raffinement de l'ontologie est essentiel. Les travaux futurs devraient se concentrer sur l'amélioration des outils d'automatisation pour réduire l'effort manuel, en particulier pour la validation du mappage et l'extraction incrémentielle. Étant donné que l'amharique partage une structure linguistique avec d'autres langues éthio-sémitiques telles que le tigrinya et le tigré, les approches présentées ici peuvent être étendues pour soutenir d'autres chapitres de DBpedia dans la région. En fin de compte, ce travail représente une étape cruciale vers l'amélioration de l'accès aux connaissances et de leur représentation pour les langues peu dotées sur le Web sémantique.

## 7. Remerciements

Ce travail a été soutenu par le ministère fédéral allemand de la Recherche, de la Technologie et de l'Espace (BMFTR) dans le cadre du projet KI-Akademie OWL sous le numéro de subvention 16IS24057B, et par le ministère de la Culture et de la Science de Rhénanie-du-Nord-Westphalie (MKW NRW) dans le cadre du projet SAIL sous le numéro de subvention NW21-059D. Ce travail est également soutenu par le consortium de la Fondation allemande pour la recherche (DFG) NFDI4DataScience (NFDI4DS) sous le numéro de subvention 460234259.

Nous remercions la communauté DBpedia pour son soutien et ses conseils, ainsi que le programme Google Summer of Code (GSoC) pour avoir permis des contributions au projet DBpedia amharique.

## Notes

1 https://github.com/dbpedia/extraction-framework

## 8. Références bibliographiques

Samuael Adnew and Paul Pu Liang. 2024. Semantically corrected amharic automatic speech recognition.

H. Al-Feel. 2015. The roadmap for the arabic chapter of dbpedia. In Proceedings. Available at: https://api.semanticscholar.org/Cor-pusID:207984981.

Haytham Al-Feel. 2013. A step towards the arabic dbpedia. International Journal of Computer Applications, 80(3).

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Hizkiel Mitiku Alemayehu, Hamada M Zahera, and Axel-Cyrille Ngonga Ngomo. 2024. Error analysis of multilingual language models in machine translation: A case study of English-Amharic translation. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 19758–19768, Miami, Florida, USA. Association for Computational Linguistics.

S. Auer, C. Bizer, G. Kobilarov, J. Lehmann, R. Cyganiak, and Z. Ives. 2007. Dbpedia: A nucleus for a web of open data. In The Semantic Web, volume 4825 of Lecture Notes in Computer Science, pages 722–735, Berlin/Heidelberg. Springer.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Tadesse Destaw Belay, Atnafu Lambebo Tonja, Olga Kolesnikova, Seid Muhie Yimam, Abinew Ali Ayele, Silesh Bogale Haile, Grigori Sidorov, and Alexander Gelbukh. 2022. The effect of normalization for bi-directional amharic-english neural machine translation.

Elena Cabrio, Serena Villata, and Fabien Gandon. 2014. Classifying inconsistencies in dbpedia language specific chapters. In LREC, pages 1443–1450. Citeseer.

Dawit Chali and Peter Parapatics. 2023. Language policy and practices in an ethiopian university towards multilingualism. Languages, 9(6):198.

Julien Cojan, Elena Cabrio, and Fabien Gandon. 2013. Filling the gaps among dbpedia multilingual chapters for question answering. In Proceedings of the 5th Annual ACM Web Science Conference, pages 33–42.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Peter T. Daniels and William Bright, editors. 1996. The World's Writing Systems. Oxford University Press, Oxford.

Encyclopaedia Britannica. 2024. Amharic language.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological Bulletin, 76(5):378–382.

Henry F. Fliegel and Thomas C. Van Flandern. 1968. A machine algorithm for processing calendar dates. Communications of the ACM, 11(10):657.

Grover Hudson. 2013. Northeast African Semitic: Lexical Comparisons and Analysis, volume 26 of Porta Linguarum Orientalium. Harrassowitz Verlag, Wiesbaden.

E. K. Kim, M. Weidl, K. S. Choi, and S. Auer. 2010. Towards a korean dbpedia and an approach for complementing the korean wikipedia based on dbpedia. In Proceedings of the 5th Open Knowledge Conference (OKCon 2010), CEUR Workshop Proceedings, pages 12–21.

D. Kontokostas, C. Bratsas, S. Auer, S. Hellmann, I. Antoniou, and G. Metakides. 2012. Internationalization of linked data: The case of the greek dbpedia edition. Journal of Web Semantics, 15:51–61.

Jens Lehmann, Robert Isele, Max Jakob, Anja Jentzsch, Dimitris Kontokostas, Pablo N Mendes, Sebastian Hellmann, Mohamed Morsey, Patrick Van Kleef, Sören Auer, et al. 2015. Dbpedia–a large-scale, multilingual knowledge base extracted from wikipedia. Semantic web, 6(2):167–195.

Mohamed Morsey, Jens Lehmann, Sören Auer, Claus Stadler, and Sebastian Hellmann. 2012. Dbpedia and the live extraction of structured data from wikipedia. Program, 46(2):157–181.

Hellina Hailu Nigatu, John Canny, and Sarah Chasins. 2024. Low-resourced languages and online knowledge repositories: A need-finding study. pages 1–21.

Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Henok Biadglign Ademtew, Hizkel Mitiku Alemayehu, Negasi Haile Abadi, Tadesse Destaw Belay, and Seid Muhie Yimam. 2025. A case against implicit standards: Homophone normalization in machine translation for languages that use the ge'ez script.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Matthew G Snover, Nitin Madnani, Bonnie Dorr, and Richard Schwartz. 2009. Ter-plus: paraphrase, semantic, and alignment enhancements to translation edit rate. Machine Translation, 23(2):117–127.

T. Tamrat. 2008. Ethiopian calendar & millennia highlights. International Journal of Ethiopian Studies, 3(2):177–188. Available at: http://www.jstor.org/stable/27828897.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Gebremichael Tesfagerish et al. 2022. Amharic-english neural machine translation. Journal of Artificial Intelligence Research.

## 9. Références des ressources linguistiques

David Ifeoluwa Adelani. 2021. Davlan/bert-base-multilingual-cased-finetuned-amharic. Accessed: 2025-10-24.
