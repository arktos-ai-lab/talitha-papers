> Machine translation (fr) of "Open but Unvetted: The Ethics of African Language Data" by Ernst A.P. van Gassen, https://aclanthology.org/2026.rail-1.13/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Ouvert mais non vérifié : l’éthique des données linguistiques africaines

Ernst A.P. van Gassen

**Affiliations**  
Ernst A.P. van Gassen  
Arktos AI Labs  
The Netherlands  
[address removed]

## Résumé

Les licences Creative Commons (CC) sont répandues dans les publications de corpus de traitement automatique des langues (TAL) africains, mais leurs implications en matière de compatibilité sont rarement examinées de manière systématique. CC-BY-SA et CC-BY-NC ne peuvent pas être combinées dans un seul ensemble de données publié ; une clause NoDerivs (ND) interdit la redistribution des dérivés tokenisés ou annotés. Cet article présente un audit empirique de la provenance des licences à travers plus de vingt familles de corpus utilisées dans le TAL africain, en appliquant des règles de compatibilité établies à trois langues d'étude de cas : Kituba/Munukutuba, Zarma et Moore. Quatre modes de défaillance sont documentés avec des preuves de sources primaires : interdiction pure et simple (JW300, retiré de OPUS après un audit juridique confirmant une violation des conditions d'utilisation) ; mauvaise représentation de la licence composite (WAXAL, dont la revendication CC-BY 4.0 est contredite par sa carte de jeu de données HuggingFace) ; une restriction ND non reflétée dans l'étiquette CC-BY (Tanzil) ; et échec de persistance des données (le Corpus de la Radio Congolaise, où 402 des 405 URL sources ne sont plus accessibles). Une liste de contrôle de diligence raisonnable et une enquête sur les opportunités d’enrichissement juridiquement conformes concluent le document. Nous soutenons que l'utilisation légale des données est une ligne de base éthique : pour les communautés de langues africaines avec des recours institutionnels limités, les violations de licence ne sont pas seulement des risques juridiques, mais des échecs éthiques qui aggravent les asymétries de pouvoir existantes.

## Mots-clés

licences de jeux de données, compatibilité des licences, provenance des données, Creative Commons, TAL africain, langues peu dotées, reproductibilité, audit de corpus

## 1. Introduction

Les chercheurs en TAL ne sont généralement pas formés en droit. Pour les langues bien dotées, ce n'est souvent pas un problème pratique. De nombreux corpus largement utilisés ont été examinés de manière informelle au cours de décennies d'utilisation. Pour les langues africaines à faibles ressources, ces conditions ne sont souvent pas remplies.

Depuis 2019, des corpus parallèles, des jeux de données de reconnaissance d'entités nommées (NER), des benchmarks de sentiment et des ressources de parole ont été publiés pour des dizaines de langues africaines. Une grande partie de ces productions n'a pas fait l'objet d'un examen systématique des licences. Les conséquences commencent à faire surface. JW300 (Agić et Vulić, 2019) était un corpus parallèle couvrant plus de 300 langues, dont beaucoup sans source alternative. Il a été construit en violation des conditions d'utilisation du site Web des Témoins de Jéhovah, qui interdisent l'exploration de texte et de données. Un audit juridique par le Centre pour la Propriété Intellectuelle et les Technologies de l'Information (CIPIT) à Nairobi a confirmé cela (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). OPUS a par la suite retiré le corpus. Les jeux de données, modèles et bancs d'essai qui incorporaient JW300 portent désormais une chaîne de provenance contaminée.

JW300 n'est pas un cas isolé. GEITje, un modèle en néerlandais, a été mis hors ligne après une action en application du droit d'auteur par Stichting BREIN (Rijgersberg, 2023 ; nu.nl / Tweakers, 2024 ; RTL Nieuws, 2024 ; Tweakers, 2024 ; GoingDutch.ai, 2024). Pour les langues bien dotées en ressources, de tels incidents sont perturbateurs mais récupérables. Pour les langues africaines, perdre un seul corpus peut signifier perdre la seule source utilisable pour cette langue. Common Corpus (Langlais et al., 2025), un corpus d'environ deux mille milliards de jetons constitué pour une licence ouverte, illustre la référence : dans notre audit de sa table d'entraînement, 15 langues natives d'Afrique subsaharienne représentent environ 91 lignes au total, contre 18 485 pour l'anglais (Section 5.1).

Les enjeux sont plus élevés pour les langues africaines peu dotées que dans de nombreux autres contextes de TAL, pour des raisons qui se cumulent : lorsqu'une source est perdue, il peut n'y avoir aucun substitut utilisable ; l'investissement en annotation est irrécupérable ; un seul conflit de licence peut éliminer une part substantielle des données disponibles ; et les sources problématiques peuvent se propager via les publications de bancs d'essai multilingues.

La contribution de ce document réside dans l'application plutôt que dans le cadre. La logique de compatibilité des licences et l'expression des droits sous forme lisible par machine sont des outils standard dans les communautés des bibliothèques et de l'open source depuis le début des années 2000 ; leur adoption limitée dans la pratique du TAL africain est une lacune spécifique à la discipline, et documenter cette lacune est la contribution empirique de cet article. Nous avançons également un argument normatif : l'utilisation licite des données est une référence éthique, et non une préoccupation distincte de l'éthique de la recherche en TAL. Un corpus qui viole la licence de sa source est non seulement un risque juridique, mais aussi un échec éthique envers les communautés dont il encode la langue. Pour les communautés linguistiques africaines disposant de recours institutionnels limités, de tels échecs peuvent aggraver les asymétries de pouvoir existantes. Nous proposons que les déclarations de provenance des données deviennent une pratique standard dans les déclarations d'éthique en TAL, analogues aux déclarations d'approbation des comités d'examen institutionnels (IRB) dans la recherche sur des sujets humains.

Trois langues ancrent les études de cas. Le kituba (ktu/mkw), langue véhiculaire du sud du Congo-Brazzaville, compte 5–8 millions de locuteurs mais est absent de FLORES-200. Le zarma (dje), parlé par 5 millions de personnes au Niger, dispose de ressources de traduction automatique et de reconnaissance d'entités nommées mais manque de représentation dans les principaux benchmarks ; OCHA le liste comme une langue de communication prioritaire. Le mooré (mos), avec une couverture dans FLORES-200 et des groupes de recherche actifs au Burkina Faso, sert de référence supérieure pour une langue à ressources limitées relativement bien étudiée.

## 2. Travaux connexes

Métadonnées de droits lisibles par machine et interopérabilité des licences. Les défis de la compatibilité des licences et de l'expression des droits lisible par machine précèdent de deux décennies l'engagement du TAL avec les données ouvertes. L'incompatibilité des licences open source, l'incapacité de combiner le code sous la licence publique générale GNU (GPL) avec d'autres licences copyleft, a été reconnue comme un problème d'ingénierie et juridique à la fin des années 1990. Cela a conduit à des réponses pratiques telles que la norme d'identification SPDX (Software Package Data Exchange) et le processus d'approbation de licence OSI (Open Source Initiative) (Rosen, 2004; Linux Foundation, 2010). L'Open Digital Rights Language (ODRL), une norme du W3C publiée pour la première fois en 2001, a proposé une ontologie formelle pour exprimer les permissions, les interdictions et les obligations sur le contenu numérique sous une forme actionnable par machine (Iannella et Villata, 2012). Creative Commons a abordé directement la lisibilité par machine. Le CC Rights Expression Language (ccREL, 2008) intègre les métadonnées de licence en utilisant RDFa, permettant aux outils automatisés de parser la licence d'une page web sans interprétation humaine (Abelson et al., 2008). Les communautés des bibliothèques et des sciences de l'information ont abordé ces questions très tôt. Ils ont débattu des déclarations de droits exploitables par machine et de l’interopérabilité des référentiels numériques au cours de la même période (Coyle, 2004). Ces instruments existent depuis plus de vingt ans. Leur application limitée dans les corpus de TAL africains n'est donc pas due à la nouveauté. Les outils et les concepts sont établis. Cette lacune est spécifique à la discipline, et la documenter est la contribution centrale de cet article.

La doctrine juridique sur les licences ouvertes. Les licences Creative Commons ont attiré des critiques académiques soutenues. Katz (2006) identifie deux problèmes structurels : la prolifération des variantes crée une confusion chez les utilisateurs, et les clauses ShareAlike créent des blocages de compatibilité qui empêchent la distribution légale des œuvres dérivées. Boyle (2003) fournit un cadre théorique, faisant valoir que les licences restrictives de propriété intellectuelle (PI) constituent un second mouvement des enclosures.

Provenance des données et audits de licence en TAL. Gebru et al. (2021) et Bender et Friedman (2018) proposent des normes de documentation structurée pour les jeux de données et les corpus de TAL. Les deux font valoir que la provenance et les licences devraient être traitées comme des métadonnées de première classe. Dodge et al. (2021) applique cette approche à de grands corpus de webtext, identifiant du texte généré par machine et une contamination des benchmarks que la documentation aurait probablement révélée. Kreutzer et al. (2022) audite 205 corpus spécifiques à une langue dans cinq jeux de données multilingues issus de l'exploration du web et constate qu'au moins 15 ne contiennent aucun texte utilisable, tandis que beaucoup utilisent des codes de langue ambigus.

Les défis des corpus extraits du web pour le pré-entraînement des grands modèles de langage (LLMs) sont passés en revue dans Perełkiewicz et Poświata (2024).

Le travail le plus proche de cet article est l'initiative Data Provenance (Longpre et al., 2023, 2024). Il audite plus de 1 800 ensembles de données textuelles utilisés pour les LLM, signalant des taux d'omission de licence supérieurs à 70% et des taux d'erreur supérieurs à 50%. L'initiative opère au niveau des données d'entraînement des LLMs à usage général et ne se concentre pas sur les langues africaines, ne construit pas de matrice de compatibilité des licences, ni n'analyse les modes de défaillance documentés ici. Mahari et Longpre (2024) étend cette ligne de travail à l'analyse juridique, arguant que la documentation de la provenance affecte les revendications d'utilisation équitable pour les données d'ajustement fin.

Analyse juridique des données d'entraînement de l'IA. Henderson et al. (2023) analyse les quatre facteurs d'usage loyal en vertu du droit d'auteur des États-Unis appliqués à l'entraînement de modèles de fondation, concluant que l'usage loyal est plausible mais non garanti. Lee et al. (2023) cartographie les questions de droit d'auteur sur toute la chaîne d'approvisionnement de l'IA générative. Jernite et al. (2022) propose un cadre de gouvernance des données multi-parties prenantes qui aborde la licence à chaque étape du cycle de vie des données. Aucun de ces travaux n’applique ce cadre aux langues africaines à faibles ressources.

Licences de données de TAL africain. Nekoto et al. (2020) est l'article fondateur de Masakhane et l'un des premiers travaux de TAL africain à aborder explicitement la propriété des données et la gouvernance des licences. Il a attiré l’attention de la communauté sur la question des licences du JW300 et a motivé l’audit juridique subséquent du CIPIT (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). Adelani et al. (2021, 2022) documentent les décisions de licence pour les versions de MasakhaNER. Okerie et Marivate (2024) enquête auprès de la communauté africaine de TAL sur les obstacles liés au droit d'auteur, constatant que le retrait de JW300 a créé une perturbation en aval pour les projets sans sources alternatives. Omino (2025) propose la Nwulite Obodo Open Data License (NOODL), une licence communautaire à plusieurs niveaux conçue pour les ensembles de données en langue africaine.

Tiedemann (2020) démontre la valeur de Tatoeba pour le benchmarking de la traduction automatique (MT) à faibles ressources. Ici, nous nous concentrons sur le sous-ensemble de la langue africaine et les contraintes de licence régissant les sources qui peuvent être légalement combinées. La matrice de compatibilité dans la Section 4 est le résultat pratique de cette analyse.

## 3. Taxonomie des licences

Je définis six niveaux de licences pour les corpus de textes de TAL africain, ordonnés du moins restrictif au plus restrictif. Pour les lecteurs non-spécialistes : NC (Non-Commercial) signifie que la ressource ne peut pas être utilisée à des fins génératrices de revenus telles que définies par la licence. Ce qui constitue un usage commercial dépend du contexte et de la juridiction, mais publier un jeu de données annoté via un service payant ou une API commerciale est un cas clair. ND (NoDerivs) signifie que la licence interdit de partager des versions modifiées, adaptées, tokenisées ou autrement dérivées. L'utilisation privée peut encore être autorisée par la loi applicable (par exemple, l'utilisation équitable ou les exceptions de fouille de textes et de données (TDM)), mais les jeux de données annotés dérivés de sources ND ne peuvent pas être légalement distribués selon les termes de la licence.

p03-01.png

Tableau 1 : Taxonomie des niveaux de licence. T4a et T4b sont séparés car leurs restrictions fonctionnent différemment et sont mutuellement incompatibles avec T3.

La distinction pratique clé se situe entre T3 (le partage à l'identique se propage mais les dérivés sont autorisés) et T4b (les dérivés ne sont pas autorisés). De nombreux praticiens confondent ces deux types, traitant toutes les sources non-T2 comme nécessitant simplement une licence de sortie plus restrictive. C'est incorrect : une source T4b ne peut être incorporée dans aucun ensemble de données d'annotation publié, quelle que soit la licence de sortie choisie.

Droits sur les bases de données et corpus issus du minage du web. La taxonomie par paliers capture la compatibilité des licences de droit d'auteur, mais pas les droits sur les bases de données. Dans les juridictions de l'UE, les collections de corpus peuvent également être protégées par des droits de base de données sui generis, indépendamment du droit d'auteur dans le texte sous-jacent. Les licences telles que l'Open Database License (ODbL) régissent l'extraction et la réutilisation de la base de données dans son ensemble, mais ne précisent pas nécessairement les droits sur le contenu sous-jacent (Open Data Commons, 2007). Cette distinction est particulièrement pertinente pour les corpus extraits du web, où la licence du jeu de données peut s'appliquer à la collection tandis que le texte sous-jacent reste protégé par le droit d'auteur. Pour les jeux de données d'annotation, qui redistribuent du texte, cela crée une couche supplémentaire de risque juridique non capturée par la classification en niveaux.

## 4. Matrice de compatibilité des licences

Le tableau 2 montre la licence de sortie légalement valide lorsque deux sources de corpus sont combinées. "×" désigne une combinaison incompatible, où aucune licence unique ne satisfait les exigences des deux sources.

p03-02.png

Tableau 2 : Matrice de compatibilité des licences. Chaque cellule indique la licence de sortie requise lors de la combinaison d'une source de ligne et d'une source de colonne dans un ensemble de données publié. × = combinaison incompatible ; aucune licence de sortie valide n'existe. T1+ = toute licence compatible acceptable. T4b et T5 sont incompatibles avec tous les autres niveaux.

Une note sur la qualité de provenance indépendante du niveau de licence. La matrice de compatibilité reflète les exigences relatives aux licences de sortie, et non la fiabilité du processus de collecte. Deux ensembles de données peuvent porter la même licence tout en ayant une provenance très différente. ParaCrawl (Bañón et al., 2020) est un corpus parallèle à l’échelle du Web cofinancé par le Mécanisme pour l’interconnexion en Europe de l’UE, avec l’Université d’Édimbourg comme institution chef de file, et porte la licence CC0. ParaCrawl indique explicitement qu'il ne possède pas le texte sous-jacent ; CC0 s'applique uniquement aux droits de conditionnement et de base de données. Son contexte institutionnel offre un degré de responsabilité que les collectes informelles sur le web n'ont pas. JW300 se présentait également comme étant en libre accès, mais a été construit en violation des conditions d'utilisation de la plateforme. Le niveau de licence seul ne distingue pas ces cas ; la provenance doit être évaluée séparément. La matrice traite donc de la compatibilité, pas de la provenance ; les deux doivent être évalués en pratique.

## 4.1. Licence d'ensemble de données versus droits de redistribution

Plusieurs corpus largement utilisés sont extraits du web, ce qui signifie que la licence du jeu de données reflète des droits de conditionnement ou de base de données plutôt que des droits sur le texte sous-jacent (Perełkiewicz et Poświata, 2024). CCMatrix (Schwenk et al., 2021) est extrait de clichés Common Crawl et n'indique pas de licence textuelle sur OPUS ou dans son document. NLLB mined bitext (NLLB Team et al., 2022) utilise les fichiers Common Crawl Web Extracted Text (WET) comme source primaire; la licence ODC-BY sur NLLB bitext régit les droits de base de données, pas le texte sous-jacent. WURA (Oladipo et al., 2023) est construit en auditant mC4 (lui-même dérivé de Common Crawl) et des crawls supplémentaires ciblés. Pour ces corpus, la licence au niveau de l'ensemble de données ne couvre pas les droits sur le texte sous-jacent pour la redistribution ou la relicence.

Une distinction des cas d'utilisation est pratiquement importante. L'apprentissage de modèles sur du texte dérivé de mC4 peut être défendable en vertu de l'utilisation loyale ou des exceptions TDM de l'UE, selon la juridiction. La publication d'un ensemble de données annotées dérivé du même texte constitue une redistribution du contenu protégé par le droit d'auteur. L'étiquette d'emballage Apache 2.0 ou CC de l'ensemble de données ne change pas cela ; elle s'applique à la collection, pas au texte sous-jacent. Cette distinction n'est pas prise en compte par la matrice de compatibilité. Pour la production principale de la communauté africaine de TAL, les jeux de données d'annotation publiés, le risque de redistribution s'applique donc aux sources dérivées de mC4, quelle que soit leur licence déclarée. Les sources aux droits libérés (UDHR, TICO-19, FLEURS, SMOL, enregistrements de parole originaux) évitent ce risque. Les praticiens qui utilisent WURA ou Leipzig comme graines d'annotation pour des ensembles de données publiés de reconnaissance d'entités nommées (NER) ou de parties du discours (POS) redistribuent du texte Web protégé par des droits d'auteur sans l'autorisation explicite des détenteurs des droits d'origine.

Un indicateur de la qualité de la provenance est le contexte institutionnel. Les projets bénéficiant d'un soutien institutionnel identifiable, avec des chercheurs principaux nommés et des déclarations publiques d'éthique, tendent à offrir davantage de redevabilité que les téléchargements anonymes. Il s'agit d'un signal de risque moindre, non d'une garantie. L'affiliation institutionnelle ne remplace pas la vérification de la méthode de collecte réelle.

ParaCrawl (Bañón et al., 2020) illustre les deux côtés de cette distinction. Il s'agit d'un projet financé par l'UE avec des responsables académiques nommés et des méthodes de collecte documentées, mais il est toujours extrait du web. Le texte sous-jacent provient de sites Web de plusieurs juridictions, et le label CC0 s'applique à l'ensemble de données tel que publié plutôt que d'impliquer des droits sur les textes individuels. Le contexte institutionnel réduit donc l'incertitude mais ne résout pas les questions de droits sous-jacentes. Pour les langues africaines, les versions bonus de ParaCrawl incluent l'anglais–swahili (132 517 paires de phrases, CC0) et l'anglais–somali (14 879 paires de phrases, CC0).

Trois résultats de cette matrice sont pratiquement importants pour le TAL africain :

(1) T3 × T4a = incompatible. Wikipédia (CC-BY-SA, T3) et le corpus Feriji Zarma de 27Group (CC-BY-NC, T4a) ne peuvent pas être combinés dans un seul jeu de données publié sous une licence valide. Un praticien qui annote des phrases de Wikipédia parallèlement à des phrases de Feriji et publie le résultat se heurterait à des exigences de licence incompatibles. L'exigence de partage à l'identique de Wikipédia implique une sortie sous CC-BY-SA, tandis que la restriction non commerciale de Feriji impose le CC-BY-NC. Aucune licence unique ne satisfait les deux.

(2) T4b × n'importe quoi = bloqué. Tout corpus soumis à une clause ND, y compris Tanzil, un corpus de traduction du Coran largement utilisé (tanzil.net), ne peut être utilisé pour créer un jeu de données d'annotation publié selon les termes de la licence. L'annotation constitue une œuvre dérivée. Ce n'est pas une question de licence de sortie; la distribution d'un ensemble de données annotées dérivées de ces sources n'est pas autorisée par la licence, quelles que soient les exceptions spécifiques à une juridiction pouvant s'appliquer à un usage privé.

(3) T3 se propage; T4a de la même manière. Une source T2 combinée avec une source T3 produit une sortie T3. Une source T2 ou T3 combinée avec une source T4a produit une sortie T4a, car la restriction non commerciale est héritée. Les praticiens qui utilisent Wikipedia comme graine d'annotation doivent donc publier sous licence CC-BY-SA 4.0. MasakhaNER 2.0 (Adelani et al., 2022) utilise du texte Wikipedia dans son pipeline d'annotation. La fiche du jeu de données HuggingFace indique CC BY-NC 4.0 pour la publication du jeu de données, tandis que la licence du texte source est hétérogène. Les praticiens doivent vérifier la version spécifique qu'ils utilisent. Le point clé est que les décisions de licence doivent être prises avant que l'annotation ne commence. Choisir CC-BY-SA peut limiter certaines utilisations commerciales en aval.

## 5. Enquête sur les corpus de TAL africain

Le tableau A1 passe en revue les familles de corpus utilisées en TAL africain avec leurs affectations de niveau (voir l'annexe A). Un astérisque (*) marque les corpus extraits du web où la licence du jeu de données couvre les droits de conditionnement ou de base de données plutôt que le texte sous-jacent.

## 5.1. Common Corpus : Représentation des langues africaines

Nous avons diffusé en continu l'intégralité de la division d'entraînement du Common Corpus (Langlais et al., 2025) et filtré par le champ de langue. Les 91 lignes natives de la sous-région subsaharienne portent toutes des licences CC-BY-SA ; les champs subset et url sont nuls partout. Le contenu textuel identifie la source comme Wikipédia 2023 via le balisage MediaWiki (par exemple {{infobox tanàna dans les lignes en malgache).

Les 16 lignes étiquetées « Various open data » (lingala 7, kabyle 5, wolof 3, haoussa 1) semblent être des erreurs d'identification de la langue sur des documents d'archives français ; aucune ne contient de texte utilisable en langue africaine. Common Corpus n'est donc pas une source indépendante de langues africaines : il reprend largement les mêmes dépôts de Wikipédia audités dans le Tableau A1, avec des métadonnées de provenance moins détaillées. Les chercheurs ne doivent pas compter les deux comme des entrées distinctes.

Le ratio est d'environ 200:1 (anglais 18 485 lignes; toutes les 15 langues natives d'Afrique subsaharienne combinées, 91 lignes); l'afrikaans seul, avec 11 lignes, dépasse le total des langues natives. Ce déséquilibre reflète également une boucle de rétroaction structurelle. Des plateformes telles que YouTube génèrent des transcriptions ASR sous licence CC uniquement pour les langues disposant d'un modèle de départ existant. Le swahili est actuellement la seule langue subsaharienne prise en charge par YouTube ASR. Il accumule plus de texte CC à chaque téléchargement, tandis que le même processus ne se produit pas pour Lingala, Kikongo ou Tshiluba. Une masse critique de données de parole étiquetées est donc un prérequis, et non un simple objectif.

## 5.2. Application de la matrice de compatibilité aux langues d'étude de cas

Le tableau 3 montre quelles combinaisons de sources sont légalement valides pour les trois langues de l'étude de cas et la licence de sortie requise par chaque combinaison.

Pour Moore, le paysage des licences est relativement propre. Les principales sources (MT560, FLORES-200, WURA, MooreFRCollections) sont toutes T2 ou T3 et compatibles. Une réserve s'applique : le jeu de données de sentiment mooré de 125 695 lignes (michsethowusu/mossi-sentiments-corpus) attribue des étiquettes via une rétrotraduction en anglais par DistilBERT. Dans la littérature sur l'annotation en TAL, les étiquettes silver sont générées automatiquement, tandis que les étiquettes gold sont annotées par un humain dans la langue cible. Ce jeu de données ne devrait pas être utilisé comme référence (gold standard) pour l'évaluation comparative de l'analyse des sentiments sans vérification humaine d'un échantillon stratifié.

p05-01.png

Tableau 3 : Analyse de compatibilité pour les combinaisons de langues de l'étude de cas. Les entrées « Non » indiquent des combinaisons juridiquement non valides sous les termes de la licence.

Pour Zarma, la combinaison de Feriji (T4a) avec le corpus bruyant de 27Group GEC (T3) est incompatible. Les deux corpus sont publiés par le même groupe de recherche. Un praticien qui utiliserait les deux dans un seul pipeline d'annotation ferait face à des exigences de licence incompatibles et ne pourrait pas publier l'ensemble de données résultant sous une licence valide.

## 6. Quatre modes de défaillance

Les quatre cas ci-dessous ne sont pas destinés à constituer un échantillon aléatoire de mauvaises pratiques. Ils représentent quatre façons structurellement distinctes par lesquelles la conformité des licences peut échouer dans le TAL africain, chacune avec des causes et des implications différentes. (a) Violation des droits à la source (JW300) : le corpus a été construit en violation des conditions d'utilisation de la source ; aucun choix de licence en aval ne peut remédier à une collecte interdite. (b) Fausse déclaration d'étiquette (WAXAL) : un jeu de données composite a été publié avec une revendication de licence uniforme qui contredit les conditions de chaque fournisseur ; les praticiens agissant de bonne foi sur la base de l'étiquette indiquée peuvent, sans le savoir, violer ces conditions. (c) Restriction cachée (Tanzil) : une clause NoDerivs était présente sur la page de licence mais absente de l'étiquette CC visible par les agrégateurs ; l'interprétation standard par niveaux échoue lorsque l'étiquette est incomplète. d) Défaillance de l'infrastructure (Corpus radiophonique congolais) : le corpus existait sous la forme d'un ensemble d'URL de plates-formes tierces; lorsque ces URL sont devenues indisponibles, la ressource n'a plus pu être vérifiée. Ces quatre modes partagent une structure commune: dans chaque cas, une hypothèse juridique implicite a été faite qui n'aurait pas survécu à un examen explicite.

## 6.1. Interdiction : JW300

JW300 (Agić et Vulić, 2019) était un corpus parallèle couvrant plus de 300 langues, construit à partir du site Web jw.org des Témoins de Jéhovah. Il a été largement utilisé dans le TAL africain à partir de 2019 en raison de la couverture de langues avec peu ou pas de texte parallèle alternatif.

La question juridique est claire. Les conditions d'utilisation de jw.org (ToS) interdisent la fouille de textes et de données. Un audit juridique par CIPIT Nairobi a confirmé cela (Centre for Intellectual Property and Information Technology Law (CIPIT), 2020). OPUS a retiré le corpus suite à la demande formelle de permission de Masakhane, qui a été refusée (Walled Culture, 2020). Cela correspond au niveau 5 dans la taxonomie ci-dessus : interdit, quelle que soit la manière dont le corpus a été obtenu.

Le risque pour les praticiens actuels est indirect. Les LLM, les plongements interlingues et les systèmes de banc d'essai entraînés avant 2021 peuvent incorporer des représentations dérivées de JW300. Les ensembles de données dérivés construits à partir de tels modèles peuvent donc comporter une provenance incertaine. Les articles de TAL africain devraient inclure une déclaration explicite : « Ce jeu de données n'inclut pas le texte dérivé de JW300 ou ses dérivés. » Ceci est analogue aux énoncés d'approbation éthique dans la recherche sur des sujets humains : une déclaration reproductible que les évaluateurs peuvent vérifier.

## 6.2. Fausse déclaration de licence composite : WAXAL

WAXAL (Diack et al., 2026) est un jeu de données vocales de 2026 couvrant 19 langues africaines pour la reconnaissance automatique de la parole (ASR) et 16 pour la synthèse vocale de texte (TTS). L'article arXiv associé affirme que la collection est publiée sous une licence uniforme CC‑BY 4.0. La carte de jeu de données HuggingFace (Google, 2026) contredit cela, en énumérant les licences par fournisseur. L'attribution par fournisseur peut être tracée à partir des tableaux supplémentaires de WAXAL :

CC-BY 4.0 (T2) : Contributions uniquement de l'Université du Ghana : Akan, Ewe, Dagbani, Dagaare, Ikposo (ASR) ; Fante, Twi (TTS).

CC-BY-SA 4.0 (T3) : Toutes les autres contributions : Université Makerere (Acholi, Luganda, Masaaba, Nyankole, Soga), Digital Umuganda (Fula, Lingala, Shona, Malagasy, Amharic, Oromo, Sidama, Tigrinya, Wolaytta), Media Trust (Fula, Igbo, Hausa, Yoruba, Nigerian Pidgin), Loud and Clear (Kikuyu, Luganda, Luo, Swahili), AIMS Sénégal (Bambara, Pular, Wolof).

L'ensemble de données combine donc les contributions sous différentes licences plutôt qu'une seule licence uniforme.

La fausse déclaration composite crée un échec juridique concret. Un praticien qui lit le résumé arXiv de WAXAL, télécharge le sous-ensemble lingala, annote un jeu de données NER à partir de ses transcriptions et publie sous CC-BY 4.0 violerait l'exigence de partage à l'identique CC-BY-SA 4.0 de la contribution de Digital Umuganda. Cela se produit malgré le fait d'agir de bonne foi sur la licence indiquée. Lingala, Hausa, Igbo, Yoruba, et toutes les langues issues de Makerere dans WAXAL nécessitent une sortie CC-BY-SA 4.0 pour tout dérivé publié.

Une asymétrie notable existe. L'ensemble de données AfriVoice indépendant de Digital Umuganda, qui couvre les mêmes enregistrements en lingala, est publié sous licence CC-BY 4.0. Les mêmes données de parole sont soumises à des conditions différentes selon l'emballage du jeu de données par lequel on y accède. Les praticiens ne peuvent pas résoudre ce problème sans le traçage de provenance par fournisseur que le document arXiv ne facilite pas.

Les articles sur les jeux de données composites devraient inclure un tableau de provenance et de licence par langue en tant qu'artéfact de métadonnée requis.

## 6.3. Restriction cachée de NoDerivs : Tanzil

Tanzil (tanzil.net) fournit des traductions du Coran dans environ 40 langues, y compris plusieurs langues africaines (hausa, swahili, somali, amharique, partiellement yoruba). Sa licence déclarée est CC-BY 3.0. Dans la littérature du TAL, CC-BY est généralement traité comme niveau 2 : permissif, dérivés autorisés, attribution requise.

La page de licence Tanzil indique explicitement: "Vous n'êtes pas autorisé à modifier ce texte de quelque manière que ce soit" (Tanzil Project, 2010). Il s'agit d'une restriction NoDerivs (niveau 4b). Elle n'est pas mentionnée dans l'étiquette CC-BY. Un praticien qui tokénise le texte de Tanzil, l'aligne sur une cible parallèle et publie le résultat comme jeu de données d'entraînement a violé cette restriction. L'interdiction des œuvres dérivées s'applique quelle que soit la licence de sortie choisie.

La clause ND reflète le statut religieux du Coran dans l'Islam. La politique de Tanzil stipule que le texte du Coran ne peut être modifié, afin de préserver l'intégrité d'un texte considéré comme sacré dans la tradition islamique (Tanzil Project, 2010). Cette restriction n'est donc pas fortuite mais reflète une contrainte normative sur la modification. En conséquence, même les transformations techniques telles que la tokenisation ou l’alignement peuvent tomber sous le coup de l’interdiction de distribuer des versions modifiées.

Un ensemble de données d'annotation dérivé d'un texte Tanzil ne peut être légalement publié sous aucune licence ouverte. La clause NoDerivs interdit entièrement l'œuvre dérivée. Dans la mesure où du texte dérivé de Tanzil a été incorporé dans des pipelines de traitement automatique des langues africaines pour des langues ayant une couverture de traduction du Coran, ces pipelines portent ce risque juridique non divulgué.

Aucune traduction moderne du Coran en langue africaine n'est disponible dans un format lisible par machine clairement de domaine public ou CC-BY (sans ND). Les traductions anglaises classiques de Sale (1734, Project Gutenberg #7440), Rodwell (1861, #3434) et Palmer (1880, Wikisource) sont dans le domaine public. Ces traductions anglaises du domaine public ne fournissent aucun texte en langue africaine et n'ont aucune utilité directe pour les praticiens construisant des ressources de TAL pour les langues africaines.

## 6.4. Défaillance de la persistance des données : le corpus radiophonique congolais

Le CRC (Wheatley et al., 2020) pour le Lingala a été publié avec une affirmation de centaines d'heures d'audio de diffusion provenant de YouTube. Un audit mené en février 2026 a révélé que 402 des 405 identifiants YouTube référencés dans le CRC ne sont plus accessibles, renvoyant des erreurs 404 dues au retrait de vidéos ou à la suppression de chaînes. La partie reproductible du corpus est d'environ 14,4 heures de parole LRSC suscitée et d'émissions de Radio Okapi.

Il ne s'agit pas d'une critique des auteurs originaux. Cela met en évidence une limitation structurelle : les corpus qui dépendent des URLs de plateformes tierces sont souvent non persistants. Un corpus publié qui ne peut pas être reproduit par un chercheur ultérieur peut ne pas fonctionner comme une ressource scientifique stable. Le CRC n'est pas un cas isolé. Common Voice supprime les enregistrements lorsque les contributeurs retirent leur consentement. Les ensembles de données HuggingFace sont parfois supprimés par leurs propriétaires. Les chaînes YouTube sont supprimées régulièrement.

Les corpus distribués via des dépôts avec des identifiants persistants, tels que les DOIs de Zenodo, les identifiants stables d'OpenSLR ou les numéros de catalogue de LDC, sont restés reproductibles au fil du temps. Nous recommandons que les lieux de publication africains en TAL adoptent une norme de disponibilité des données exigeant soit (a) un dépôt persistant avec DOI pour toutes les ressources de corpus, soit (b) une déclaration explicite des composants qui dépendent de la plateforme et qui peuvent devenir indisponibles.

Un problème connexe est l'absence de documentation de provenance dans les téléchargements de la communauté HuggingFace. Plusieurs grands corpus parallèles pour les langues africaines portent des étiquettes telles que "MT560/OPUS-derived" sans URL source, documentation de pipeline de traduction ou paramètres de filtre de qualité. Par exemple : michsethowusu/english-luba-kasai_sentence-pairs_mt560 (292 000 lignes, CC-BY 4.0), michsethowusu/english-congo-swahili_sentence-pairs_mt560 (272 000 lignes, CC-BY 4.0) et michsethowusu/english-zarma_sentence-pairs_mt560 (60 000 lignes, CC-BY 4.0) entrent dans cette catégorie. Ces ensembles de données ne peuvent pas être audités pour la provenance des licences. Un praticien ne peut pas vérifier si les sources T5 ont été incluses dans le pipeline, les rendant juridiquement ambiguës malgré les étiquettes de licence permissives.

Persistance des données et souveraineté numérique. L'échec du CRC n'est pas seulement un problème technique ; il soulève également des questions de souveraineté des données. Les plateformes impliquées dans la perte de données NLP africaines, y compris YouTube, HuggingFace, GitHub et OPUS, sont maintenues par des organisations américaines ou européennes avec une responsabilité directe limitée envers les communautés linguistiques africaines. Lorsque un corpus devient indisponible sur ces plateformes, il peut ne pas y avoir d'institution ayant le mandat ou la capacité de le récupérer. Cela suggère un rôle pour une infrastructure numérique contrôlée par les Africains pour les données linguistiques. Des initiatives telles que SADILAR (South African Centre for Digital Language Resources) et le système d'identifiant persistant ISLRN pointent vers un modèle dans lequel les ressources linguistiques africaines sont déposées dans des archives gérées régionalement avec des identifiants persistants (Nekoto et al., 2020; Omino, 2025). Le cas du CRC illustre une conséquence pratique de cette dépendance : un corpus publié peut devenir une ressource non vérifiable.

## 7. Opportunités d'enrichissement au sein du paysage des licences ouvertes

L'analyse qui précède peut paraître pessimiste. Les contraintes juridiques sont importantes, plusieurs corpus documentés présentent des problèmes de licence, et les textes authentiques sous licence ouverte pour les langues africaines sous-dotées sont limités. Une lecture plus productive est que l'identification claire de ces contraintes rend l'enrichissement réalisable.

Transcription de discours non transcrits. WAXAL comprend des sous-ensembles de discours pour lesquels les transcriptions ne sont pas publiées. Les sous-ensembles de l'Université de Ghana (ASR Akan, Ewe, Dagbani, Dagaare, Ikposo ; TTS Fante, Twi) portent une licence CC-BY 4.0. La transcription de ces enregistrements par des annotateurs communautaires et leur publication sous licence CC-BY 4.0 produirait de nouveaux corpus textuels exempts de restrictions sur les œuvres dérivées, sans nécessiter de collecte de données supplémentaire.

Annotation des textes de départ T2/T3 existants. Pour chaque langue de l'étude de cas, le texte de base T2 existe et peut être annoté pour le NER, le POS ou le sentiment nommé. La décision juridique clé est d'inclure Wikipédia (T3, nécessitant une sortie CC-BY-SA 4.0) ou de restreindre l'annotation aux sources T2 (permettant une sortie CC-BY 4.0). Cette décision doit être prise avant que l'annotation ne commence, car elle affecte l'utilisabilité commerciale en aval. Une autre distinction s'applique aux sources T2 extraites du web telles que WURA et Leipzig : leur licence de conditionnement n'autorise pas la redistribution du texte sous-jacent. La publication d'un jeu de données annoté dont les phrases de départ proviennent de WURA constitue une redistribution de contenu dérivé de mC4. Les sources T2 dont les droits sont libérés (FLEURS, SMOL, TICO-19) ne comportent pas ce risque et sont préférables comme textes de départ d'annotation lorsque la couverture est suffisante.

Pour le kituba, l'entrée mkw_community_2017 de la Leipzig Corpora Collection (Goldhahn et al., 2012) (143 476 phrases, CC-BY, T2) est, à la connaissance de l'auteur, le plus grand corpus de kituba disponible et n'a pas été utilisé dans des travaux de TAL publiés. Combiné avec les paires SMOL gatitos__en_ktu (863 phrases, CC-BY 4.0, T2), il fournit une graine d'annotation NER avec une provenance connue qui permet la sortie CC-BY 4.0 sans propagation à l'identique.

Pour le zarma, le corpus parallèle MT560 (60 515 phrases, CC-BY 4.0, T2) fournit une annotation de départ appropriée pour une production sous CC-BY 4.0. Le corpus GEC bruyant de 27Group (508 869 phrases, T3) est également disponible mais nécessite une sortie CC-BY-SA 4.0 et est incompatible avec Feriji (T4a).

Ressources parallèles et pontées. Pour les paires africain–africain sans pivot, la DUDH (T1, domaine public) fournit les 30 mêmes articles dans plus de 570 éditions linguistiques sous forme alignée au niveau des phrases sur OPUS. Deux éditions peuvent être jumelées directement sans intermédiaire français ou anglais. NTREX-128 (Federmann et al., 2022) fournit 1 997 phrases d'actualités traduites professionnellement dans 24 langues africaines sous licence CC-BY-SA 4.0 ; la source partagée permet le couplage direct de n'importe quelle paire de langues. Pour les langues en dehors de ces ressources, la construction de ponts via FLORES-200 (T3, CC-BY-SA) ou TICO-19 (T1, CC0) est possible lorsque les deux langues ont des segments alignés sur le même pivot. L'anglais, le français, l'arabe et le portugais couvrent les principaux groupes pivots régionaux. Global Voices (OPUS, CC-BY 3.0) fournit des traductions humaines en swahili (≈20K paires) et en amharique (≈1K). Aucune de ces ressources ne remplace les grands corpus d'entraînement, mais toutes sont juridiquement propres et actuellement disponibles.

La découverte de kgwiki. Une découverte avec des implications directes d'enrichissement est que la Wikipédia Kongo (kgwiki), étiquetée et indexée comme Kongo, est écrite en Kituba/Munukutuba. Cela est soutenu par l'inspection du contenu des articles et la carte de jeu de données Svngoku, qui invite explicitement les locuteurs de Munukutuba, Kituba et Kikongo ya Leta à contribuer. En conséquence, plus de 1 200 articles de texte Kituba utilisable (CC-BY-SA 4.0, T3) peuvent avoir été négligés par les praticiens effectuant des recherches sous les codes ISO standard (ktu, mkw). La même erreur d'étiquetage apparaît dans l'entrée kon_Latn de FLORES-200. Les chercheurs qui construisent des systèmes de TAL pour le kongo peuvent donc avoir entraîné leurs modèles sur des données en kituba, tandis que les chercheurs qui construisent des systèmes pour le kituba peuvent avoir manqué cette ressource. Résoudre cette confusion des codes ISO, qui implique au moins cinq codes (kon/kg, ktu, mkw, kwy), est un prérequis pour l'enrichissement systématique.

## Vers une infrastructure de données contrôlée par les Africains.

Les opportunités d'enrichissement identifiées ci-dessus dépendent des ressources existantes sous licence ouverte. Ils n’abordent pas le problème structurel selon lequel les données sur les langues africaines sont principalement hébergées, autorisées et contrôlées par des institutions non africaines. Une approche complémentaire est l'accès contrôlé : les détenteurs de corpus déposent des ressources sous les termes de licence CC standard mais contrôlent qui peut y accéder.

Ce modèle est déjà utilisé à grande échelle par les jeux de données à accès contrôlé HuggingFace et par PhysioNet. Sa valeur pour les communautés linguistiques africaines est double. Premièrement, la clarté juridique est maintenue sans introduire de nouveaux instruments de licence, puisque les termes CC standards continuent de régir l'utilisation des données. Deuxièmement, les demandes d'accès créent un contact de chercheur à chercheur : les détenteurs de corpus peuvent voir qui utilise leurs données et dans quel but, soutenant la coordination communautaire.

Africa Arxiv (africarxiv.org) démontre que les infrastructures universitaires sous contrôle africain peuvent être entretenues par les communautés sans un soutien institutionnel important. Les dépôts restreints de Zenodo avec des identifiants ISLRN pourraient fournir une mise en œuvre pratique, combinant l'identification persistante avec un accès contrôlé. Le défi restant est la gouvernance et le financement durable, qui est organisationnel plutôt que technique.

La liste de vérification de la section 7 et le présent modèle d'infrastructure fonctionnent à différents niveaux. La liste de contrôle aborde ce que les chercheurs individuels peuvent faire avec les ressources existantes. Le modèle d'accès contrôlé répond à ce que la communauté pourrait devoir construire pour éviter des pertes futures telles que les cas CRC et JW300.

## 8. Une liste de contrôle de diligence raisonnable juridique

Une procédure pratique de due diligence. La procédure en cinq étapes suivante fournit un flux de travail minimal pour la construction d'ensembles de données conformes aux licences.

Step 1: Inventory sources. Consult Wikipedia, Leipzig, UDHR, Tatoeba, FLORES-200, FLEURS, WAXAL, WURA, TICO-19, Common Voice, and OPUS. Avoid: CCMatrix (no license), TED2020 (T4b), JW300 (T5), and Tanzil (T4b).

Étape 2 : Attribuer des niveaux. Utilisez le tableau 1. Vérifier les licences par rapport aux sources originales : Tanzil est T4b malgré son étiquette CC-BY ; les sous-ensembles de WAXAL sont T3 malgré une revendication CC-BY 4.0. Distinguer l'apprentissage de modèles (exceptions TDM) de la redistribution d'ensembles de données (risque plus élevé).

Étape 3 : Appliquer la compatibilité. Utiliser le tableau 2. Résoudre × par : (a) abandonner une source ; (b) adopter la licence la plus restrictive ; ou (c) demander une dérogation. Abandonner la clause ShareAlike favorise l'utilisation commerciale ; abandonner la clause Non-Commercial protège les droits de la communauté.

Étape 4 : Vérification et archivage. Recouper les codes ISO (par exemple, kgwiki est Kituba, pas Kongo). Enregistrez les versions de licence et les sommes de contrôle. Déposez des instantanés dans des archives persistantes (Zenodo/SADILAR) et incluez une déclaration de provenance dans la déclaration d'éthique du document.

## 9. Discussion

Aucune des erreurs documentées ici n'était intentionnelle; chacune reflète une hypothèse juridique que la pratique du TAL n'a pas explicitée de manière cohérente. La matrice de compatibilité (tableau 2) ne nécessite aucune expertise juridique : il s'agit d'une table de correspondance. Les affectations de niveaux nécessitent une vérification de provenance ponctuelle. La liste de contrôle exige de la discipline.

ShareAlike comme protection. L'exigence CC-BY-SA de Wikipedia est souvent présentée comme une contrainte : le partage à l'identique propage et limite l'utilisation commerciale. Ce cadrage mérite d'être examiné. ShareAlike empêche un acteur bien doté en ressources de prendre les données d'une communauté, d'y ajouter une valeur propriétaire et de fermer l'œuvre dérivée. Pour les communautés africaines produisant des ressources pour des langues avec des incitations commerciales limitées, la SA peut être le choix approprié précisément parce qu’elle empêche ce scénario. CC-BY maximise l'adoption par l'écosystème, tandis que CC-BY-SA protège les ressources contre l'enclosure. Les deux sont des objectifs légitimes. La liste de contrôle dans la section 6 fournit le vocabulaire pour cette décision intentionnelle.

Omino (2025) étend cette logique. NOODL est un instrument conçu par la communauté avec des garde-fous pour les communautés de données du Sud mondial, reflétant la reconnaissance que les licences CC standard peuvent ne pas répondre à la souveraineté communautaire. En tant que proposition pour 2025, elle demeure une orientation plutôt qu’un instrument éprouvé.

Éthique de l'utilisation légale. La communauté du TAL a établi des énoncés d'éthique pour les sujets humains et le consentement, mais pas encore pour la provenance des données. Pour les langues africaines à faibles ressources, où une seule perte de corpus est irrécupérable, la documentation est une nécessité éthique. Un corpus qui viole la licence de sa source constitue à la fois un risque juridique et une défaillance éthique envers les communautés qu'il encode, renforçant les asymétries de pouvoir existantes.

Nous proposons une déclaration standard de provenance des données dans les énoncés d'éthique, analogue à l'approbation du comité d'éthique (IRB) :

Toutes les sources de corpus ont été examinées pour leur provenance. Aucune source interdite ou violant les ToS n'est incluse. Les affectations de niveau sont documentées dans le matériel supplémentaire.

Cela ne nécessite qu'une seule vérification de provenance par source. L'évaluation par les pairs peut aider à établir cela comme une norme communautaire.

Droits sur les bases de données. Une dimension que ce document ne résout pas est le droit sui generis sur les bases de données dans les juridictions européennes. Un détenteur de corpus peut détenir des droits sur une collection indépendamment du droit d'auteur sur son texte. La licence Open Database License (ODbL) aborde ce droit explicitement ; les licences CC standard ne le font pas (Open Data Commons, 2007). La question de savoir si un corpus de textes constitue une "base de données" dans ce cadre reste une question juridique ouverte avec des conséquences pour ceux qui redistribuent les corpus assemblés par les institutions européennes. Cette dimension sous-explorée mérite une attention accrue.

## 10. Conclusion

Les quatre études de cas révèlent un schéma commun : des hypothèses juridiques implicites qui ne résisteraient pas à un examen approfondi. JW300 a été utilisé parce qu'il semblait ouvert ; Tanzil parce que son étiquette indiquait CC-BY ; WAXAL parce que les conditions par fournisseur n'ont pas été retracées ; et CRC parce que la persistance des URL n'a pas été vérifiée. Tous étaient évitables.

Les résultats concrets incluent : l'incompatibilité de Feriji (T4a) et de GEC (T3) au sein d'un même jeu de données ; la découverte de l'entrée mkw de Leipzig comme le plus grand corpus kituba ouvert ; et l'étiquetage erroné de texte kituba dans le Wikipédia kongo (kgwiki) et FLORES-200. L'enregistrement des données et l'archivage persistant devraient devenir des pratiques standard de publication pour les travaux de TAL africains.

## 11. Carte LRE

Ce document n'introduit pas de nouvelles ressources linguistiques; il vérifie la provenance des licences existantes. Aucune nouvelle entrée LRE Map n'est créée. Toutes les ressources citées ici sont des ressources cataloguées existantes; leurs identifiants (ISLRN, ID d'ensemble de données HuggingFace, ID de corpus OPUS ou dépôts GitHub) sont référencés dans la bibliographie. L'URL de la carte LRE est http://lremap.elra.info.

## 12. Considérations éthiques

Cet article vérifie la provenance des licences des ressources existantes; aucun nouvel ensemble de données, modèle ou donnée personnelle n’a été recueilli. L'analyse s'appuie sur des rapports publiés, le texte des pages de licence et les fiches de jeux de données récupérées en janvier–février 2026. Aucun des corpus identifiés comme juridiquement problématiques (JW300, Tanzil, TED2020) n'a été utilisé pour produire des résultats. Les licences peuvent changer après la date de récupération ; les praticiens doivent les vérifier indépendamment. Ce document ne constitue pas un avis juridique. Les futurs travaux d'annotation sur les langues étudiées devraient suivre les protocoles de consentement communautaire tels qu'énoncés par Nekoto et al. (2020).

## 13. Limites

Les lois spécifiques à chaque juridiction (par exemple, les exceptions au TDM de l'UE en vertu de la directive DSM) peuvent avoir une incidence sur les conclusions pratiques; la redistribution des corpus modifiés resterait restreinte. Les affectations de niveau pour les ensembles de données MT560/HuggingFace sont provisoires en raison de la provenance non documentée. Cet audit ne démontre pas une application en aval de TAL ; les travaux futurs visant à construire des corpus annotés pour les trois langues des études de cas testeront la valeur pratique de la liste de contrôle. Les affectations de niveau dans le tableau A1 sont également fournies sous forme de fichier de données structuré dans le matériel supplémentaire pour soutenir la réutilisation et la citation.

## 14. Références

Hal Abelson, Ben Adida, Mike Linksvayer, and Nathan Yergler. 2008. ccREL: The Creative Commons rights expression language. Technical report, Creative Commons.

David Ifeoluwa Adelani, Jade Abbott, et al. 2021. MasakhaNER: Named entity recognition for African languages. In Transactions of the Association for Computational Linguistics, volume 9, pages 1116–1131. MIT Press.

David Ifeoluwa Adelani, Graham Carr, et al. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508. Association for Computational Linguistics.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Marcin Junczys-Dowmunt, Samuel Ma, Prashant Mathur, Paul Paul, Johann Roturier, and Rico Sennrich. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567.

Emily M Bender and Batya Friedman. 2018. Data statements for natural language processing: Toward mitigating system bias and enabling better science. volume 6, pages 587–604. MIT Press.

James Boyle. 2003. The second enclosure movement and the construction of the public domain. Law and Contemporary Problems, 66(1/2):33–74.

Centre for Intellectual Property and Information Technology Law (CIPIT). 2020. Masakhane projects' use of the JW300 dataset for natural language processing: Copyright issues, contract overrides and cross-border implications.

Karen Coyle. 2004. Rights expression languages: A report for the library of congress.

Thierno Diack et al. 2026. WAXAL: A large-scale multilingual speech dataset for African languages. arXiv preprint arXiv:2602.02734.

Jesse Dodge, Maarten Sap, Ana Marasovic, William Agnew, Gabriel Ilharco, Dirk Groeneveld, Margaret Mitchell, and Matt Gardner. 2021. Documenting large webtext corpora: A case study on the colossal clean crawled corpus. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1286–1305.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Systematic Biases in MT Research.

Timnit Gebru et al. 2021. Datasheets for datasets. Communications of the ACM, 64(12):86–92.

GoingDutch.ai. 2024. GEITje takedown. https://goingdutch.ai/nl/posts/geitje-takedown/. Accessed February 2026.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC 2012), pages 759–765. European Language Resources Association (ELRA).

Google. 2026. WAXAL: A large-scale multilingual African language speech corpus – dataset card. https://huggingface.co/datasets/google/WaxalNLP. Accessed February 2026. Dataset card specifies per-provider licenses: University of Ghana contributions are CC-BY 4.0; Makerere University, Digital Umuganda, Media Trust, and Loud and Clear contributions are CC-BY-SA 4.0. Contradicts the uniform CC-BY 4.0 claim in the arXiv paper.

GoURMET Consortium. 2020. GoURMET: Generalisation of underrepresented languages with modern transformers and evaluation of robustness. EU Horizon 2020 Project 825299; lead institution: University of Sheffield; CC0 parallel corpora available via OPUS.

Peter Henderson, Xuechen Li, Dan Jurafsky, Tatsunori Hashimoto, Mark A. Lemley, and Percy Liang. 2023. Foundation models and fair use. Journal of Machine Learning Research, 24.

Renato Iannella and Serena Villata. 2012. ODRL version 2.0 core model. W3C community group report, W3C.

Yacine Jernite, Huu Nguyen, Stella Biderman, et al. 2022. Data governance in the age of large-scale data-driven language technology. In Proceedings of the 2022 ACM Conference on Fairness, Accountability, and Transparency, pages 2206–2222.

Zachary Katz. 2006. Pitfalls of open licensing: An analysis of creative commons licensing. IDEA: The Intellectual Property Law Review, 46(3).

Julia Kreutzer et al. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Pierre-Carl Langlais, Carlos Rosas Hinostroza, Mattia Nee, Catherine Arnett, et al. 2025. Common corpus: The largest collection of ethical data for LLM pre-training. arXiv preprint arXiv:2506.01732. Approximately two trillion tokens; multilingual, with 53% of tokens from non-Western-country sources; African languages listed as a future expansion target (Swahili, Wolof, Bambara); web-mined components carry provenance questions analogous to those in WURA and CCMatrix.

Katherine Lee, A. Feder Cooper, and James Grimmelmann. 2023. Talkin' 'bout AI generation: Copyright and the generative-AI supply chain. Journal of the Copyright Society of the USA.

Linux Foundation. 2010. SPDX specification 1.0. https://spdx.org/specifications. Software Package Data Exchange standard; current version maintained at spdx.org.

Shayne Longpre, Robert Mahari, Anthony Chen, Naana Obeng-Marnu, Damien Sileo, William Brannon, Niklas Muennighoff, Nathan Khazam, Jad Kabbara, Kartik Perisetla, Xinyi Wu, Enrico Shippole, Kurt Bollacker, Tongshuang Wu, Luis Villa, Sandy Pentland, and Sara Hooker. 2023. The data provenance initiative: A large scale audit of dataset licensing and attribution in AI. arXiv preprint arXiv:2310.16787.

Shayne Longpre, Robert Mahari, Anthony Chen, et al. 2024. The data provenance initiative: A large scale audit of dataset licensing and attribution in AI. Nature Machine Intelligence, 6.

Robert Mahari and Shayne Longpre. 2024. Discit ergo est: Training data provenance and fair use. Network Law Review. Winter 2024. Also available at SSRN 4795277.

Wilhelmina Nekoto et al. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160. Association for Computational Linguistics.

NLLB Team, Marta R Costa-jussà, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672. FLORES-200 benchmark included; 200 languages, CC-BY-SA 4.0. nu.nl / Tweakers. 2024. Ontwikkelaar haalt Nederlands AI-taalmodel offline na verzoek Stichting BREIN. https://www.nu.nl/tweakers/6343889/ontwikkelaar-haalt-nederlands-ai-taalmodel-offline-na-verzoek-stichting-brein.html. Accessed February 2026.

Chijioke Okerie and Vukosi Marivate. 2024. How African NLP experts are navigating the challenges of copyright, innovation, and access. Carnegie Endowment for International Peace.

Ifeoluwa Adeyemi Oladipo, Abdulmumin Idris, Aremu Anuoluwapo, et al. 2023. Better quality pretraining data and T5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168. Association for Computational Linguistics.

Melissa Omino. 2025. The nwulite obodo open data license (NOODL): Licensing African datasets to support research and AI in the global south. Conference on Copyright and the Public Interest in Africa and the Global South, Johannesburg. CIPIT, Strathmore University.

Open Data Commons. 2007. Open Database License (ODbL) v1.0. https://opendatacommons.org/licenses/odbl/1-0/. Addresses sui generis database rights independently of copyright in database contents.

Michał Perełkiewicz and Rafał Poświata. 2024. A review of the challenges with massive web-mined corpora used in large language models pre-training. arXiv preprint arXiv:2407.07630. ICAISC 2024. Surveys noise, duplication, bias, and legal issues in web-mined LLM pre-training data.

Edwin Rijgersberg. 2023. GEITje: A large open dutch language model. GitHub repository; model subsequently removed from HuggingFace at the request of Stichting BREIN due to copyright concerns over Dutch GigaCorpus training data. Demonstrates that training data provenance problems are not limited to low-resource languages; a Dutch (high-resource) language model was taken down following copyright enforcement action by a national rights management foundation.

Lawrence Rosen. 2004. Open Source Licensing: Software Freedom and Intellectual Property Law. Prentice Hall, Upper Saddle River, NJ.

RTL Nieuws. 2024. Illegale dataset van zinnen uit Nederlandse films en boeken offline. https://www.rtl.nl/nieuws/tech/artikel/5465687/illegale-dataset-van-zinnen-uit-nederlandse-films-en-boeken-offline. Accessed February 2026.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Édouard Grave, Armand Joulin, and Angela Fan. 2021. CCMatrix: Mining billions of high-quality parallel sentences on the WEB. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics, pages 932–944. Association for Computational Linguistics.

Tanzil Project. 2010. Text license — tanzil documents. Accessed February 2026. States: "You are not allowed to modify this text in any way.".

Jörg Tiedemann. 2020. The tatoeba translation challenge – realistic data sets for low resource and multilingual MT. In Proceedings of the Fifth Conference on Machine Translation, pages 1174–1182.

Tweakers. 2024. BREIN haalt illegale Nederlandstalige dataset voor trainen AI-modellen offline. https://tweakers.net/nieuws/225340/brein-haalt-illegale-nederlandstalige-dataset-voor-trainen-ai-modellen-offline.html. Accessed February 2026.

Walled Culture. 2020. A "blatant no" from a copyright holder stops vital linguistic research work in Africa.

## 15. Références des ressources linguistiques

Wheatley, Julian and others. 2020. Congolese Radio Corpus (CRC) for Lingala. Data persistence failure. Originally claimed hundreds of hours of YouTube broadcast audio. Audit conducted February 2026 found 402 of 405 YouTube IDs dead (404 errors). Reproducible content: approximately 8.3 hours elicited LRSC speech (IPA-transcribed) + approximately 6.1 hours Radio Okapi broadcast audio = approximately 14.4 hours total.

## A. Enquête sur les corpus de TAL africains

p12-01.png

Tableau A1 : Attribution des niveaux de licence pour les principales familles de corpus de TAL africain. L'astérisque (*) marque les corpus extraits du web où la licence du jeu de données s'applique aux droits de conditionnement ou de base de données plutôt qu'au texte sous-jacent. Les entrées en italique dans la colonne Niveau représentent les cas où la licence indiquée diffère de la licence effective après examen.
