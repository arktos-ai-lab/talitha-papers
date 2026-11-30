> Machine translation (fr) of "Extension of Linguistic Resources for South African Languages: Part-of-Speech Annotated Domain-Specific Data" by Tanja Gaustad, Roald Eiselen, Cindy Arlene McKellar, https://aclanthology.org/2026.rail-1.2/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Extension des ressources linguistiques pour les langues sud-africaines : données annotées en catégories grammaticales et spécifiques au domaine

Tanja Gaustad, Roald Eiselen, Cindy Arlene McKellar

**Affiliations**  
Tanja Gaustad, Roald Eiselen, Cindy McKellar  
Centre for Text Technology (CTexT)  
North-West University, Potchefstroom, South Africa  


## Résumé

Dans cet article, nous présentons des données spécifiques à un domaine annotées avec des étiquettes de partie du discours (POS) pour neuf langues d'Afrique du Sud. Les données ont été extraites de cinq domaines différents (deux domaines académiques, Caps et thèses, deux domaines non académiques, actualités et magazines, et un domaine de fiction, romans), uniformément pré-traitées, automatiquement étiquetées avec des POS et ensuite corrigées par des experts linguistiques. Les ensembles de données gouvernementales NCHLT largement utilisés (Eiselen et Puttkammer, 2014) ont également été ré-étiquetés avec les ensembles d'étiquettes actuels et corrigés manuellement. Les nouveaux ensembles de données spécifiques à un domaine ainsi que les ensembles de données NCHL re-étiquetés ont été téléchargés dans un dépôt public. Pour illustrer les caractéristiques des données de domaine par rapport aux données gouvernementales, nous incluons et discutons des statistiques de données, à savoir le rapport type-token (TTR), les tokens par phrase et les taux de mots hors vocabulaire (OOV), ainsi que les résultats d'étiquetage POS avec un étiqueteur de référence entraîné sur les données NCHLT et appliqué aux différents domaines pour toutes les langues. Les statistiques de données ainsi que les résultats POS montrent clairement que les données de domaine sont significativement différentes des données gouvernementales : Pour tous les domaines et langues, la précision de l'étiquetage diminue significativement comparée à un test sur des données gouvernementales intra-domaine. De plus, les résultats POS pour les deux domaines présentant les taux OOV les plus élevés pour toutes les langues (Caps et romans) sont bien inférieurs à ceux des autres domaines. Ces résultats soulignent la nécessité de ressources de données plus diversifiées qui, à leur tour, contribueront au développement de technologies langagières plus indépendantes des domaines.

## Mots-clés

Annotation POS, données spécifiques au domaine, langues sous-dotées, langues sud-africaines

## 1. Introduction et Contexte

Les données sont essentielles aux développements les plus récents dans le domaine de la technologie du langage humain (HLT) et de l'apprentissage automatique, par exemple l'apprentissage profond. De plus, les corpus linguistiques (divers) profitent à la recherche linguistique et à l'apprentissage des langues. Cependant, les langues officielles de l'Afrique du Sud restent sous-dotées en ressources en raison de diverses raisons, telles que les inégalités historiques, les désincitations économiques ou les barrières éducatives pour n'en citer que quelques-unes. De plus, en conséquence de la rareté des données, on ne trouve pas beaucoup de variété dans les types de données pour les langues d'Afrique du Sud.

Dans cet article, nous décrivons de nouvelles données annotées sur les parties du discours (POS) pour neuf langues sud-africaines provenant de plusieurs domaines, à savoir les textes académiques, les textes non académiques et la fiction. Notre objectif est d'étendre les données annotées en POS disponibles pour les quatre langues officielles sud-africaines à orthographe conjonctive, à savoir l'isiNdebele (NR), l'isiXhosa (XH), l'isiZulu (ZU) et le Siswati (SS), ainsi que pour les cinq langues à écriture disjonctive, à savoir le Sesotho sa Leboa/Sepedi (NSO), le Sesotho (ST), le Setswana (TN), le Tshivenḓa (VE) et le Xitsonga (TS).

Avec les données présentées ici, nous espérons apporter une contribution significative à la disponibilité de ressources annotées linguistiquement de haute qualité pour le développement de technologies HLT, mais aussi pour la poursuite de l'étude des langues sud-africaines par les linguistes (corpus), les humanistes numériques et autres, dans une gamme de domaines différents.

Au-delà de la disponibilité des données, il est bien établi que les technologies de traitement automatique du langage naturel (TALN) entraînées sur un domaine particulier fonctionnent généralement beaucoup moins bien lorsqu'elles sont appliquées à un autre domaine (Van Asch et Daelemans, 2010; Derczynski et al., 2013; Schnabel et Schütze, 2013; Plank et al., 2014; Eiselen et Gaustad, 2026). Ces nouveaux jeux de données permettront également d'entraîner des étiqueteurs plus robustes pour améliorer l'annotation automatique dans une plus grande variété de domaines.

Le reste de l'article est organisé comme suit : la section 2 contient une description des données spécifiques au domaine incluses dans les nouveaux corpus publiés, détaillant les sources utilisées, la quantité de jetons incluse ainsi qu'une discussion sur la procédure de pré-traitement et de sélection des données suivie pour aboutir aux ensembles de données finaux. Une présentation de diverses statistiques sur les données dans la section 3, incluant par exemple le Type-Token Ratio (TTR) et les jetons par phrase, sert à démontrer la différence de structure et de contenu des données spécifiques au domaine pour les différentes langues. Dans la section 4, l'annotation POS est décrite. En outre, nous discutons de la mise en place d'expériences POS (non exhaustives) réalisées ainsi que de leurs résultats à l'aide d'un modèle entraîné sur des données gouvernementales et appliqué aux différents ensembles de données du domaine. Nous concluons par un résumé de nos constatations et remarques sur les travaux futurs à la section 5.

## 2. Données spécifiques au domaine

Pour les ressources de données décrites ici, nous avons annoté des données provenant de différents domaines pour les neuf langues bantoues d'Afrique du Sud. Cela a donné lieu à des corpus de 55 000 à 75 000 tokens par langue, contenant des portions égales de cinq types de textes différents, à savoir deux types de textes académiques (examens du National Senior Certificate (Caps), thèses de master/doctorat), deux types de textes non académiques (actualités, magazines) et de la fiction (romans). Toutes les ressources de données sont accessibles au public (Gaustad, 2026a,b,c,m,n,o,p,q,r). Nous incluons également une description des corpus du domaine gouvernemental, les ensembles de données NCHLT (National Centre for Human Language Technology) convertis et corrigés. Voir le Tableau 1 pour un aperçu complet des ensembles de données finaux.

## 2.1. Norme de facto : Domaine gouvernemental

Pour les langues sud-africaines, le développement de technologies de base, comme les étiqueteurs morphosyntaxiques ou les reconnaisseurs d'entités nommées, s'est principalement appuyé sur des corpus du domaine gouvernemental, ce qui en fait le type de données standard de facto. Ces corpus, initialement publiés sous forme d’ensembles de données NCHLT en 2014 (Eiselen et Puttkammer, 2014), contiennent des données extraites des sites Web du gouvernement sud-africain car elles sont relativement facilement accessibles et libres d’utilisation. Le matériel textuel est une combinaison de brochures, de formulaires, de textes législatifs, de matériel scolaire et de contenus d'information sur divers sujets (santé, municipalités locales, tourisme, etc.). Dans le cadre du travail décrit ici, les corpus NCHLT ont été convertis aux ensembles d'étiquettes révisés établis comme nouvelle norme et utilisés dans des recherches plus récentes (du Toit et Puttkammer, 2021 ; Gaustad et Puttkammer, 2021 ; Puttkammer et Gaustad, 2021) et ont fait l'objet d'un contrôle de qualité approfondi. Cela a donné lieu à des corpus uniformément annotés linguistiquement pour les POS (et les lemmes) pour neuf langues (Gaustad, 2026d,e,f,g,h,i,j,k,l), et permet également de combiner les ensembles de données NCHLT avec les ensembles de données gouvernementales pour les langues conjonctives publiées plus récemment (Gaustad et Puttkammer, 2022), ce qui augmente les données gouvernementales disponibles d’environ 50 000 jetons à 100 000 jetons pour ces quatre langues.

Bien que les textes gouvernementaux contiennent une variété de contenus et que les technologies centrales développées fonctionnent de manière adéquate au sein du même domaine, il a été démontré que leur application et leur évaluation sur différents domaines entraînent une perte substantielle de performance (Van Asch et Daelemans, 2010; Derczynski et al., 2013; Schnabel et Schütze, 2013; Plank et al., 2014; Eiselen et Gaustad, 2026). Cette perte de performance pourrait être due à des différences de vocabulaire, de sujets et de style d'écriture entre les données d'entraînement et de test (Manning, 2011), et peut être ressentie plus vivement par les chercheurs dans des domaines connexes, qui veulent de bons résultats quel que soit le domaine d'origine sur lequel un modèle a été entraîné. D'où l'initiative d'annoter des données plus diverses.

## 2.2. Académique: Examens nationaux de certificat supérieur (Caps)

Une source facilement disponible de données académiques pour toutes les langues officielles de l'Afrique du Sud sont les examens nationaux de certificat supérieur (communément appelés «examens matriques»). Chaque élève du secondaire en Afrique du Sud est tenu de choisir au moins deux des douze langues officielles sud-africaines comme matières afin de se qualifier pour un diplôme d'études secondaires. Au moins une des langues choisies doit être complétée au niveau "Home Language" qui se réfère à une langue dans laquelle l'apprenant a maîtrisé la lecture, l'écriture et la communication interpersonnelle. Le matériel de test de la 12e année des années précédentes est mis à disposition via le site web du Département de l'Éducation de Base et contient généralement des questions de compréhension de lecture ainsi que des textes de rédaction de résumés (voir Sibeko et van Zaanen (2023) pour une discussion plus approfondie du contenu de ces examens).

Pour la compilation de ce corpus, nous avons téléchargé les examens pour toutes les langues (sauf l’anglais) testées comme langue maternelle de 2017 à 2024 et appliqué nos étapes de prétraitement (voir Section 2.7) pour la sélection finale des données. Le tableau 1 montre le nombre de jetons collectés et annotés pour le domaine Caps par langue.

## 2.3. Académique: thèses de maîtrise et de doctorat

Outre les données du domaine Caps destinées aux apprenants de 12e année, le deuxième exemple d'écriture académique que nous avons inclus dans notre collecte de données sont les thèses de master et de doctorat. L'écriture dans les thèses universitaires représente un langage hautement académique et formel et se concentre généralement sur l'analyse critique d'un sujet donné. La plupart des universités sud-africaines disposent de dépôts électroniques de thèses et de mémoires, mais la majorité des documents sont en anglais, suivis de l'afrikaans. Les autres langues sud-africaines sont moins représentées, le plus gros obstacle étant de trouver des thèses en isiNdebele, Sesotho et Siswati.

p03-01.png

Tableau 1 : Aperçu du nombre de jetons par domaine et par langue pour les corpus finaux.

Une fois les données source acquises, nous avons appliqué nos étapes de prétraitement pour assurer un traitement uniforme de tous les différents types de données et pour sélectionner le nombre de jetons requis. Voir le tableau 1 pour un aperçu du nombre de tokens par langue pour les thèses académiques.

## 2.4. Non universitaire : Actualités

Les articles de presse sélectionnés sont informatifs, axés sur la diffusion de nouvelles opportunes et objectives, et destinés à un public plus large et plus général, ce qui nécessite que l'écriture soit plus accessible et moins formelle que la plupart des textes de l'administration publique ou académiques. Les textes non académiques privilégient généralement la lisibilité et l'engagement, en utilisant un langage moins complexe, conçu pour l'accentuation, la clarté, et dans certains cas, le sensationnalisme (Bhatia, 1993).

Même si les données d'actualité sont facilement disponibles pour de nombreuses langues bien dotées en ressources, ce n'est pas le cas pour les langues sud-africaines. Cela est partiellement dû aux restrictions de droits d'auteur, mais aussi au fait que de nombreux éditeurs de presse optent pour l'anglais plutôt que de publier de manière multilingue (ce qui nécessite plus de temps, d'efforts et d'argent).

Les sources suivantes ont été utilisées pour collecter les données d'actualités :

Le journal Dizindaba, petit journal commercial des provinces du Cap-Oriental et du Cap-Occidental, en isiXhosa;

Isolezwe (via Leipzig Corpora Collection, Goldhahn et al., 2012), a daily Durban-based newspaper, for isiZulu;

Limpopo Mirror, un journal communautaire desservant les communautés rurales le long du fleuve Limpopo, pour le tshivenḓa;

KZN Namuhla, un journal communautaire proposant des actualités locales et récentes, en isiZulu ;

Seipone, une publication bimensuelle de nouvelles locales, pour Sepedi;

Vuk'uzunzele, un bulletin d'information publié par le gouvernement, pour l'isiNdebele, le Sepedi, le Sesotho, le Setswana, le Siswati et le Tshivenḓa.

Le tableau 1 contient le décompte final des données sur les journaux par langue.

## 2.5. Non académique: Magazines

De même que les nouvelles, les magazines sont considérés comme de la littérature populaire car les articles de magazine sont écrits et lus par le grand public. Ils sont des sources d'information et couvrent généralement un contenu plus approfondi, spécialisé ou thématique qui est publié moins fréquemment que les journaux.

Malheureusement, peu de magazines sont (ouvertement) disponibles pour les langues sud-africaines. Par conséquent, cette catégorie de données est plutôt mélangée et les contenus varient considérablement entre les langues. Les sources suivantes ont été incluses :

Bona magazine, un magazine générique, pour le sesotho, l'isiXhosa et l'isiZulu ;

Pula/Imvula, un magazine destiné à éduquer les agriculteurs émergents, en sesotho, sesotho sa Leboa, setswana, isiXhosa et isiZulu (voir Gaustad et al. (2025) pour plus de détails);

VIV Mag, un magazine en ligne, pour le Xitsonga.

Pour l'isiNdebele, le Siswati et le Tshivenḓa, nous n'avons pas pu trouver de magazines. Afin d'atteindre tout de même un total d'au moins 50 000 tokens par langue, nous avons augmenté les données incluses pour trois autres catégories, à savoir les actualités, les romans et Caps, mais en conséquence, seuls quatre types de corpus de domaine (au lieu de cinq) sont disponibles pour ces trois langues. Voir le tableau 1 pour un aperçu complet du nombre de mots pour les magazines.

## 2.6. Fiction: romans

Le dernier domaine inclus dans les corpus spécifiques aux domaines publiés sont les romans, qui représentent des récits de fiction. Les romans sont généralement écrits pour transmettre une histoire, des émotions et des expériences, et le langage utilisé varie de très littéraire et descriptif à direct et conversationnel, selon le style d'écriture et le type de roman. Malheureusement, nous ne disposons pas d'informations détaillées sur le contenu ou le public cible de tous les romans inclus, car ces informations sont souvent indisponibles.

Les romans dans les ressources décrites ont été sourcés comme suit :

Les romans publiés par Oxford University Press ainsi que Shuter et Shooter à partir de 2007 et acquis par le Centre sud-africain pour les ressources linguistiques numériques (SADiLaR), pour l’isiNdebele, le Siswati, le Sepedi, le Sesotho, le Setswana, le Tshivenḓa, l’isiXhosa et l’isiZulu;

Livres pour enfants de African Storybook en Xitsonga ;

Livres pour enfants de Bookdash pour Xitsonga.

Le tableau 1 montre le nombre de tokens pour les données issues de romans pour chaque langue.

## 2.7. Prétraitement et sélection des données

Dans un premier temps, tous les documents recueillis ont été extraits dans des fichiers texte UTF-8 et combinés par type de source, y compris le balisage pour maintenir les fichiers sources séparés pendant le traitement. Les fichiers ont été séparés en phrases et toutes les copies exactes ont été supprimées. Cette étape de pré-traitement a donné lieu à cinq différents fichiers texte spécifiques au domaine par langue (ou quatre lorsque les magazines n'étaient pas disponibles), chacun contenant des données uniques séparées par des phrases. En raison de la nature hautement répétitive de la source de données Caps, et de la duplication complète ou partielle d'articles et d'histoires dans certaines sources d'actualités, de romans et de magazines, cette étape de déduplication a supprimé des quantités variables de données selon les langues et les domaines : les données Caps pour toutes les langues ont été réduites de 20 %–25 %, tandis que les autres domaines ont subi des coupes moins importantes, souvent inférieures à 10 %, avec quelques valeurs aberrantes dans les romans en isiNdebele (44 %), les magazines en Xitsonga (63 %) et les actualités en isiXhosa et en isiZulu (42 % et 89 % respectivement). Le résultat de cette première étape de prétraitement était des collections de textes de taille importante pour chaque domaine, ce qui a permis de supprimer suffisamment de segments indésirables pour que les données finales soient de la meilleure qualité possible. Les comptes de mots variaient entre 500 000+ pour les langues les mieux dotées en ressources, comme l'isiXhosa et le Sepedi, et 30 000 par domaine pour les langues plus petites et moins dotées en ressources, comme l'isiNdebele et le Siswati.

Les publications dans les langues sud-africaines contiennent souvent de nombreuses phrases ou expressions en anglais ou dans d'autres langues sud-africaines mélangées à la langue principale d'un document. Pour s'assurer que les données utilisées pour l'étiquetage morpho-syntaxique (POS) soient principalement dans la langue cible, toutes les données ont été triées à l'aide d'un identifiant de langue propriétaire. Les phrases identifiées comme appartenant à une langue donnée avec une probabilité supérieure au seuil fixé ont été conservées, toutes les phrases avec des probabilités inférieures ont été écartées. Étant donné que certaines des langues sont considérées comme des ressources rares, que certains types de textes spécifiques au domaine étaient très difficiles à localiser et que certaines des langues sont très similaires, ce qui rend l'identification erronée plus probable, la barrière de probabilité a été fixée différemment pour chaque langue et domaine. Cela a permis de s'assurer que les données conservées étaient aussi bonnes que possible sans trop sacrifier et sans tomber en dessous des quantités cibles nécessaires pour le projet d'annotation. Toutes les langues et tous les domaines ont été filtrés pour l'identification des langues avec une probabilité minimale de 50 %, certains des domaines et langues les plus riches en ressources étant filtrés jusqu'à 80 %.

Étant donné que de nombreuses sources de données provenaient de documents PDF, elles devaient être extraites en texte brut. Pour les documents plus récents, cela fonctionne très bien, mais les documents plus anciens doivent être soumis à une reconnaissance optique de caractères pour créer leurs formats de texte correspondants. Cela peut entraîner l'introduction d'erreurs, telles que des caractères inexistants (causés par des diacritiques cassés), des mots fragmentés ou soudés, et des fautes d'orthographe. Afin de minimiser ces problèmes, le texte a d'abord été filtré par un script de nettoyage qui a supprimé toutes les lignes contenant des caractères qui n'étaient pas communs dans cette langue afin de supprimer les signes diacritiques brisés, puis vérifié l'orthographe pour supprimer les fautes d'orthographe causées par une OCR incorrecte. Au cours de cette phase de nettoyage, toutes les phrases ont été vérifiées et filtrées en fonction du pourcentage de mots correctement orthographiés. Comme les correcteurs orthographiques pour les langues conjonctives ont un taux de reconnaissance plus faible et que les différents domaines et langues disposaient de quantités différentes de données supplémentaires, toutes les langues n’ont pas été filtrées sur le même pourcentage de mots correctement orthographiés. Le pourcentage le plus bas utilisé était de 60%, appliqué uniquement aux langues conjonctives en raison du nombre plus élevé de mots correctement orthographiés que les correcteurs orthographiques ne peuvent pas reconnaître. Les autres langues ont été filtrées soit sur 70% ou 80% de mots correctement orthographiés par phrase, en fonction de la quantité de données supplémentaires disponibles.

Après vérification orthographique, les données restantes ont en outre été filtrées pour supprimer les phrases fragmentées causées par l’extraction de PDF, les titres et les éléments de liste. Comme l'étiquetage POS repose sur la structure de la phrase, le filtrage a été effectué dans le but de ne conserver que les phrases complètes, c'est-à-dire les phrases commençant par des lettres majuscules et se terminant soit par une ponctuation de fin de phrase, soit par des deux-points. À cette étape, toutes les phrases composées de plus de la moitié de lettres majuscules ont également été filtrées pour supprimer les instructions et les titres partiels présents dans les données Caps.

Toutes ces mesures de nettoyage signifiaient que les données restantes n'étaient plus un texte continu comme on le trouve dans les documents ordinaires. Cela a également entraîné l'élimination d'une deuxième quantité importante de données. Les données exclues à ce stade (sans compter les données déjà supprimées lors de la déduplication) représentaient en moyenne 48 % si elles étaient comptabilisées dans toutes les langues et tous les domaines. Les langues conjonctives ont cependant connu une perte de données moyenne plus élevée que les disjonctives (43% pour les disjonctives et 54% pour les conjonctives), principalement en raison des problèmes mentionnés précédemment avec la vérification orthographique des langues fortement agglutinantes. D'autres variations dans la quantité de données rejetées peuvent être attribuées à la qualité de l'entrée d'origine, le texte provenant d'anciens fichiers PDF étant le plus problématique. Compte tenu de la quantité de données à annoter par domaine, le processus de nettoyage rigoureux a garanti que les données finales seraient de la plus haute qualité et utilisabilité possible.

Pour certains domaines et langues, beaucoup plus de données sont restées que nécessaire pour l'annotation, donc les données restantes ont été à ce stade davantage réduites à environ la quantité souhaitée, en laissant une certaine marge pour l'étape de nettoyage finale. Au cours de cette étape de sélection des données, des morceaux aléatoires de 10 phrases ont été choisis de telle sorte que les données de chaque fichier de la sélection d'origine ont été incluses et que les fichiers plus grands ont contribué plus de morceaux que les petits fichiers. De cette façon, la sélection de données a été répartie uniformément sur tous les fichiers originaux.

La dernière étape de pré-traitement appliquée était la vérification de similarité. Comme l'annotation POS est coûteuse et que le budget de ce projet était limité, seule une quantité déterminée de données de chaque domaine a pu être annotée. Pour cette raison, nous avons essayé d'éviter la (presque) duplication des phrases afin d'inclure plus de données nouvelles et uniques. Les phrases identiques à l'exception d'une seule lettre, d'un seul chiffre ou d'un seul mot étaient particulièrement fréquentes dans les données de Caps. Pour éliminer ces phrases presque identiques, toutes les données sélectionnées (par domaine) ont été soumises à un script de filtrage par similitude. Le script a comparé chaque nouvelle phrase à toutes les phrases conservées auparavant en mesurant la distance de Levenshtein entre les phrases. Les phrases avec une similarité de 70 % et plus ont été écartées tandis que les phrases moins similaires ont été ajoutées aux données conservées pour être comparées aux futures phrases. Ce processus est plutôt lent, c'est pourquoi il n'a été effectué qu'après la sélection de données décrite dans le paragraphe précédent. La déduplication basée sur la similarité conduit à la suppression de très petites quantités de données, presque tous les domaines subissant une perte de 1% au maximum. L'exception à cela était le domaine Caps où la perte de données était en moyenne de 6 % en raison de la nature très répétitive des données de ce domaine.

## 3. Statistiques de données

Le tableau 2 présente un résumé des statistiques pertinentes pour les ressources linguistiques présentées dans le présent document. Nous avons agrégé les différents comptes pour les langues écrites de manière conjonctive et disjonctive dans l'intérêt de la lisibilité du tableau et rapportons les écarts-types. Cet aperçu — ainsi que les résultats d'étiquetage morpho-syntaxique (POS) discutés dans la Section 4 — sert à mettre en évidence les similarités et les différences entre les groupes de langues ainsi qu'entre les domaines, et illustre, nous l'espérons, la nécessité de données spécifiques au domaine pour diversifier le contenu des ressources linguistiques disponibles.

Le rapport type-token (TTR) normalisé met en évidence l'impact des deux orthographes différentes utilisées pour les langues bantoues d'Afrique du Sud : les langues écrites de manière conjonctive (NR, SS, XH, ZU) ont des valeurs de TTR beaucoup plus élevées que les langues écrites de manière disjonctive (NSO, ST, TN, TS, VE). De plus, les phrases sont généralement plus courtes, c'est-à-dire qu'elles contiennent moins de jetons, pour les langues conjonctives par rapport aux langues disjonctives (voir Prinsloo et de Schryver (2002) pour une discussion plus approfondie de ces mesures et de leur signification pour le contexte sud-africain).

Afin d'évaluer les différences lexicales entre les domaines, les taux de mots hors vocabulaire (OOV) sont également inclus. Ceux-ci montrent le ratio des mots inconnus par rapport à un corpus générique, dans notre cas le corpus d'entraînement NCHLT contenant des données gouvernementales. Les valeurs rapportées dans le tableau 2 illustrent bien que tous les différents corpus de domaines contiennent une quantité importante de nouveaux éléments de vocabulaire non présents dans les données d'entraînement du NCHLT, et contribuent ainsi à la diversification du contenu lexical disponible.

p06-01.png

Tableau 2 : Résumé des statistiques des données spécifiques au domaine avec les langues moyennées par style d'écriture (écart-type entre parenthèses).

Lors de la comparaison des valeurs pour les différents domaines, nous constatons que les actualités (pour les langues écrites de manière conjointe) et Caps et actualités (pour les langues écrites de manière disjointe) présentent le TTR le plus élevé, tandis que le corpus d'entraînement NCHLT et les thèses (pour les deux styles d'écriture) ont le TTR le plus faible. Cela indique une plus grande répétition dans les deux domaines ayant des valeurs de TTR plus faibles, ce qui correspond à un usage plus codifié de la langue (thèses et données gouvernementales) ainsi qu'à une focalisation/thématique plus étroite (thèses). De même, les actualités, l'entraînement NCHLT et les thèses (pour les langues conjonctives) et les actualités, les magazines et l'entraînement NCHLT (pour les langues disjonctives) contiennent tous des phrases longues, tandis que les romans et les textes Caps (pour les deux styles orthographiques) comprennent des phrases plus courtes. Cela peut éventuellement être attribué au niveau attendu de maîtrise de la langue du public visé, à savoir les apprenants de langue de 12e année pour Caps et les jeunes lecteurs pour au moins une partie des romans. Il est intéressant de noter que les taux OOV observés pour les romans et Caps (là encore pour les deux styles d'écriture) montrent également la plus grande quantité de vocabulaire absent des données d'entraînement NCHLT. Comme nous le verrons dans la discussion des résultats POS dans la section 4.3, cela indique que ces deux domaines sont les plus dissemblables aux données gouvernementales.

## 4. Étiquetage POS

## 4.1. Annotation de POS et ensembles d'étiquettes

Après avoir finalisé l'acquisition des données, le prétraitement et la sélection finale des données, nous avons procédé à l'annotation POS. Dans une première étape, toutes les données ont été automatiquement annotées avec des informations POS en utilisant les services Web CTexT NCHLT disponibles à l'adresse https://hlt.nwu.ac.za/. Ces annotations automatiques ont ensuite été vérifiées et si nécessaire corrigées par des experts linguistiques. Au cours de cette étape, les fautes d’orthographe, les erreurs OCR et autres problèmes dus à des processus de numérisation et d’extraction imparfaits ont également été identifiés et corrigés manuellement.

Contrairement à un jeu d'étiquettes POS pour l'anglais, par exemple celui du Penn Treebank avec un total de 48 étiquettes (Marcus et al., 1993; Taylor et al., 2003), ou le jeu d'étiquettes POS universel (UPOS) (Petrov et al., 2012) avec 17 étiquettes, un jeu d'étiquettes POS complet pour les langues bantoues est généralement nettement plus grand pour prendre en compte la distinction de traits linguistiques tels que les classes nominales (comptant entre 12 et 20 classes différentes), divers accords, ainsi que des types supplémentaires de pronoms. Bien qu'il y ait eu des tentatives pour quelques langues bantoues d'utiliser l'ensemble d'étiquettes UPOS indépendant de la langue (Dione et al., 2023; Gaustad et al., 2024), la recherche des étiquettes UPOS correspondantes pour certaines catégories POS spécifiques aux langues bantoues s'est avérée difficile.

Pour les données présentées ici, les ensembles complets d'étiquettes POS vont de 107 étiquettes pour les langues conjonctives à entre 197 (NSO) et 243 (VE) étiquettes pour les langues disjonctives. La raison principale des jeux d'étiquettes POS plus grands pour les langues à écriture disjonctive réside dans l'orthographe : les tokens qui sont écrits de manière agglutinative pour l'isiNdebele, l'isiXhosa, l'isiZulu et le Siswati (et donc non étiquetés séparément) nécessitent leur propre étiquette POS dans les langues à écriture disjonctive, par exemple PART pour les particules ou MORPH pour les marqueurs de temps, d'aspect et de négation. Les protocoles POS contenant les jeux d'étiquettes pertinents, les exemples et les notes sont distribués avec les données.

## 4.2. Expériences POS et étiqueteurs

Afin d'obtenir une première impression de l'impact de différents domaines sur l'exactitude de l'étiquetage POS, nous avons mené une expérience de base et non exhaustive en utilisant un modèle entraîné sur des données gouvernementales pour chaque langue, puis en appliquant ces étiqueteurs morphosyntaxiques de référence à chaque jeu de données de domaine différent à tour de rôle. Les étiqueteurs respectifs spécifiques à la langue ont été entraînés sur les données d'entraînement annotées en POS de NCHLT en utilisant le framework FLAIR biLSTM-CRF (Akbik et al., 2019) et les plongements de caractères rétrogrades FLAIR (Eiselen, 2023a,b,c,d,e,f,g,h,i). Le biLSTM se compose de 512 unités cachées entraînées pour un maximum de 80 époques avec une taille de lot de 128.

Les embeddings n'ont pas été ajustés pendant l'entraînement. Pour garantir des résultats comparables entre les langues et les domaines, les expériences ont utilisé la même architecture d'étiqueteur pour toutes les langues, même s'il pourrait y avoir des réglages plus optimaux pour des langues individuelles, comme l'utilisation de modèles de plongement différents, de tailles de lot différentes ou de nombres différents d'unités cachées.

## 4.3. Résultats POS

Les résultats des étiqueteurs entraînés sur les données NCHLT et appliqués à chaque domaine et langue sont présentés dans les Figures 1a (par langue et domaine) et 1b (par domaine). Ces résultats indiquent clairement la nature et l'ampleur de la dégradation de la précision de l'étiquetage lorsque nos données de différents domaines sont automatiquement annotées.

Tout d'abord, les évaluations de test intra-domaine NCHLT dans la Figure 1a montrent les meilleures performances pour toutes les langues, et dans la plupart des cas, surpassent considérablement les étiqueteurs des autres domaines. Cela peut également être observé dans la Figure 1b, où l'isiNdebele est l'évidente exception dans les données de test NCHLT. La dégradation pour les autres domaines est la plus notable pour les domaines Caps et roman, avec des régressions comprises entre ∼4 % (ZU Caps) et ∼13 % (romans ST et SS) en exactitude absolue.

Ces résultats d'exactitude reflètent aussi généralement les taux de OOV des différents ensembles (voir Tableau 2), les Caps et les romans présentant les taux de OOV les plus élevés, tandis que les magazines et les données d'actualité ont des taux de OOV plus faibles et surpassent généralement les domaines Caps et romans, comme l'illustre la Figure 1b. Cette figure a également bien illustré que les romans présentent la plus large dispersion des exactitudes d'étiquetage, suivis des Caps et des thèses, tandis que les actualités et les magazines ont des performances plus uniformes entre les langues (avec deux valeurs aberrantes notables : NSO performant beaucoup mieux pour les magazines et NR performant beaucoup moins bien pour les actualités).

De plus, il y a (encore une fois) une distinction claire entre les deux styles orthographiques : les langues disjonctives ont généralement de meilleures performances que les langues conjonctives, bien qu'il y ait quelques exceptions spécifiques aux langues et aux domaines dans les résultats. Par exemple, le siswati a des performances similaires à celles des langues disjonctives sur le test NCHLT et les sources de magazines/actualités, mais il est le moins performant sur le domaine des thèses. Le sesotho obtient également des résultats similaires à ceux des autres langues disjonctives sur l'ensemble de test NCHLT, mais obtient des résultats comparables à ceux des langues conjonctives pour les ensembles Caps, romans et thèses. Un autre écart notable concerne les magazines pour le Xitsonga, qui est le domaine le moins performant pour la langue. Cela peut être dû en partie au fait que le magazine d'où proviennent les données contient un nombre relativement important de nouvelles en série, qui présentent des propriétés plus semblables aux romans qu'au contenu typique des magazines.

En conclusion, l'étiqueteur de sesotho sa leboa obtient les meilleures performances dans les différents domaines, tandis que les résultats d'exactitude de l'étiquetage en isiNdebele sont généralement les pires pour les différents domaines, à l'exception du domaine des thèses où le siswati obtient les pires performances. Pour toutes les langues, les romans constituent le domaine le plus difficile à adapter, avec les pires scores globaux, suivis du domaine Caps, tandis que les données des magazines, des actualités et des thèses obtiennent toutes des performances similaires, à une ou deux exceptions près.

## 5. Conclusion et travaux futurs

Dans cet article, nous avons présenté de nouvelles données provenant de cinq domaines différents pour les neuf langues bantoues d'Afrique du Sud, ainsi que les données NCHLT annotées de manière uniforme en POS, dans le but d'aider à réduire la rareté des données et de contribuer à la diversification des ressources linguistiques pour ces langues. Les statistiques de données incluses et les résultats d'exactitude POS d'un étiqueteur « générique » entraîné sur des données gouvernementales et appliqué aux différents domaines illustrent tous deux les différences de contenu et de composition des données provenant de domaines non gouvernementaux : dans nos données, nous constatons que les domaines non universitaires des actualités et des magazines sont plus similaires aux données gouvernementales que les thèses universitaires, tandis que les données Caps (universitaires) et les romans (fiction) sont les plus dissemblables des données gouvernementales.

p08-01.png

(a) Carte de chaleur de l'exactitude de l'étiquetage POS par langue et par domaine. Notez que les résultats pour les magazines et les actualités en NR, SS et VE sont conservés à l'identique (comme décrit dans la Section 2.5).

p08-02.png

(b) Diagramme en boîte de la précision de l'étiquetage POS par domaine.

Figure 1 : Résultats de l’exactitude de l’étiquetage POS par langue et domaine pour un modèle entraîné sur des données NCHLT.

Ces résultats montrent l'importance d'inclure autant de sources de données diverses que possible dans les ressources pour une langue donnée et peuvent potentiellement être utilisés pour guider les futurs efforts d'acquisition et de collecte de données. De plus, les données spécifiques au domaine sont essentielles pour tester la capacité de généralisation et les performances des technologies de base, telles que les étiqueteurs morphosyntaxiques, en particulier si ces technologies sont appliquées à de nouveaux domaines, par exemple en humanités numériques. L'ajout de divers types de données spécifiques au domaine aux ensembles d'entraînement peut également accroître l'exactitude de l'étiquetage POS ou de la reconnaissance d'entités nommées, ce qui peut à son tour améliorer les tâches en aval, telles que l'analyse en dépendances ou la traduction automatique.

En utilisant les données présentées ici, les travaux futurs incluront la construction de technologies de base améliorées et plus indépendantes du domaine. Nous prévoyons de rendre ces ressources disponibles sous forme de paquets Python open source, ainsi que de les intégrer dans l'API Web NCHLT existante pour un accès et une utilisation faciles par les chercheurs, également en dehors de HLT. En outre, nous continuerons à explorer les répercussions de différents domaines et de la parcimonie des données sur les performances de la technologie de base.

## 6. Considérations éthiques et limites

Les données décrites dans cet article ont été collectées avec le plus grand soin en respectant les normes éthiques les plus élevées possibles, et nous espérons favoriser un accès plus équitable à des données diverses en rendant ces ressources ouvertement disponibles dans le dépôt SADiLaR.

La principale limitation du travail présenté provient des données disponibles : comme détaillé dans la Section 2, avec le choix limité pour les langues bantoues d'Afrique du Sud, toutes les options possibles ont dû être poursuivies pour trouver suffisamment de données de haute qualité pour les corpus spécifiques au domaine visés de min. 10 000 jetons chacun. Cela entraîne des données plus hétérogènes que ce ne serait le cas pour des langues mieux dotées en ressources, influençant ainsi la généralisabilité des données et les résultats obtenus à partir de celles-ci. Cependant, nous croyons que des ressources de données plus diversifiées sont précieuses, indépendamment de cette limitation potentielle.

## 7. Remerciements

Cette recherche a été financée par le South African Centre for Digital Language Resources (SADiLaR) dans le cadre des projets «Enrichissement du corpus linguistique pour les langues sud-africaines» et «Mise à jour et extension des ressources linguistiques et des technologies de base pour les langues sud-africaines». Le SADiLaR est une infrastructure de recherche établie par le Department of Science and Innovation (DSI) du gouvernement sud-africain dans le cadre de la South African Research Infrastructure Roadmap (SARIR).

## Notes

1 Voir le billet de blog « NLP with low-resourced languages: beyond bean counting artefacts » (https://keet.wordpress.com/2026/01/) et Keet et Khumalo (2026) pour une discussion sur la dotation en ressources linguistiques.

2 Les travaux pour l'afrikaans sont actuellement en cours et ces données seront également publiées sous peu.

3 Pour l'isiZulu et le Sepedi, les données sont une combinaison de 20 000 et 30 000 jetons précédemment annotés respectivement (Gaustad, 2024a,b) (utilisés comme preuve de concept pour obtenir des financements) avec des données supplémentaires pour constituer un corpus complet d'au moins 55 000 jetons par langue.

4 Les ensembles de données originaux du NCHLT sont disponibles chez Puttkammer et al. (2014a,b,c,d,e,f,g,h,i).

5 Incluant la langue des signes sud-africaine (SASL), reconnue comme langue officielle en 2023.

6 https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations.aspx

7 https://dizindaba.co.za/

8 https://corpora.uni-leipzig.de/

9 https://www.limpopomirror.co.za/

10 https://kznnamuhlanews.co.za/

11 https://seiponemadireng.co.za/

12 https://www.vukuzenzele.gov.za/

13 https://www.bona.co.za/

14 https://www.vivmag.co.za/

15 https://sadilar.org/en/

16 https://www.africanstorybook.org/

17 https://bookdash.org/

18 Les statistiques complètes des données par langue sont disponibles dans le Tableau 3 en Annexe A.

19 Le rapport type-token est normalisé par tranche de 1 000 tokens.

20 Les paquets python sous-jacents sont disponibles sur https://pypi.org/project/ctextcore/.

21 Pour la plupart des langues incluses, nous n’avions accès qu’à un seul expert linguistique qualifié (le manque de ressources s’applique également aux experts linguistiques), et nous ne pouvons donc pas faire état d’un accord entre les annotateurs.

22 Une analyse plus approfondie de l'adaptation de domaine dépasse le cadre de cet article. Cependant, des résultats pour l'adaptation du domaine POS sur les données isiZulu et Sepedi peuvent être trouvés dans Eiselen et Gaustad (2026).

23 https://hlt.nwu.ac.za/

24 https://repo.sadilar.org/home

## 8. Références bibliographiques

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. FLAIR: An easy-to-use framework for state-of-the-art NLP. In NAACL 2019, 2019 Annual Conference of the North American Chapter of the Association for Computational Linguistics (Demonstrations), pages 54–59.

Vijay K. Bhatia. 1993. Analyzing Genre: Language use in professional settings. Longman, New York.

Leon Derczynski, Alan Ritter, Sam Clark, and Kalina Bontcheva. 2013. Twitter part-of-speech tagging for all: Overcoming sparse and noisy data. In Proceedings of the International Conference Recent Advances in Natural Language Processing RANLP 2013, pages 198–206, Hissar, Bulgaria. INCOMA Ltd. Shoumen.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Jakobus S. du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(520):1–12.

Roald Eiselen and Tanja Gaustad. 2026. Domain adaptation in sequence labelling: A case study for two South African languages. Northern European Journal of Language Technology, 12(1).

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC 2014), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Tanja Gaustad, Ansu Berg, Rigardt Pretorius, and Roald Eiselen. 2024. The first universal dependency treebank for Tswana: Tswana-Popapolelo. In Proceedings of the Fifth Workshop on Resources for African Indigenous Languages @ LREC-COLING 2024, pages 55–65, Torino, Italy. ELRA and ICCL.

Tanja Gaustad, Cindy A. McKellar, and Martin J. Puttkammer. 2025. Multilingual data from the agricultural domain: Presenting the NWU-Pula/Imvula Corpora. Journal of the Digital Humanities Association of Southern Africa (DHASA), 6(2).

Tanja Gaustad and Martin J. Puttkammer. 2021. Development of linguistically annotated parallel language resources for four South African languages. Journal of the Digital Humanities Association of Southern Africa (DHASA): Proceedings of the 2nd workshop on Resources for African Indigenous Language (RAIL) at DHASA 2021, 3(3).

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official South African languages with a conjunctive orthography: isiNdebele, isiXhosa, isiZulu, and Siswati. Data in Brief, 41.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the 8th International Language Resources and Evaluation (LREC'12), pages 759–765, Istanbul, Turkey. European Language Resource Association (ELRA).

C. Maria Keet and Langa Khumalo. 2026. Contextualising levels of language resourcedness for NLP tasks. Technical report, arXiv.

Chris Manning. 2011. Part-of-speech tagging from 97% to 100%: Is it time for some linguistics? In Computational Linguistics and Intelligent Text Processing. CICLing 2011., volume 6608 of Lecture Notes in Computer Science, pages 171–189, Berlin, Heidelberg. Springer.

Mitchell P. Marcus, Beatrice Santorini, and Mary Ann Marcinkiewicz. 1993. Building a large annotated corpus of English: The Penn Treebank. Computational Linguistics, 19(2):313–330.

Slav Petrov, Dipanjan Das, and Ryan McDonald. 2012. A universal part-of-speech tagset. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2089–2096, Istanbul, Turkey. European Language Resources Association (ELRA).

Barbara Plank, Anders Johannsen, and Anders Søgaard. 2014. Importance weighting and unsupervised domain adaptation of POS taggers: a negative result. In 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 968–973, Doha, Qatar. Association for Computational Linguistics.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2002. Towards an 11x11 array for the degree of conjunctivism / disjunctivism of the South African languages. Nordic Journal of African Studies, 11(2):249–265.

Tobias Schnabel and Hinrich Schütze. 2013. Towards robust cross-domain domain adaptation for part-of-speech tagging. In Proceedings of the Sixth International Joint Conference on Natural Language Processing, pages 198–206, Nagoya, Japan. Asian Federation of Natural Language Processing.

Johannes Sibeko and Menno van Zaanen. 2023. A data set of final year high school examination texts of South African Home and First Additional Language subjects. Journal of Open Humanities Data, 9(1).

Ann Taylor, Mitchell Marcus, and Beatrice Santorini. 2003. The Penn Treebank: An overview. In Anne Abeillé, editor, Treebanks: Building and using Parsed corpora, volume 20 of Text, Speech and Language Technology, pages 5–22. Springer, Dordrecht.

Vincent Van Asch and Walter Daelemans. 2010. Using domain similarity for performance estimation. In Proceedings of the 2010 Workshop on Domain Adaptation for Natural Language Processing, pages 31–36, Uppsala, Sweden. Association for Computational Linguistics.

## 9. Références des ressources linguistiques

Roald Eiselen. 2023a. NCHLT isiNdebele FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/607.

Roald Eiselen. 2023b. NCHLT isiXhosa FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/614.

Roald Eiselen. 2023c. NCHLT isiZulu FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/615.

Roald Eiselen. 2023d. NCHLT Sepedi FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/608.

Roald Eiselen. 2023e. NCHLT Sesotho FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/610.

Roald Eiselen. 2023f. NCHLT Setswana FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/611.

Roald Eiselen. 2023g. NCHLT Siswati FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/609.

Roald Eiselen. 2023h. NCHLT Tshivenda FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/613.

Roald Eiselen. 2023i. NCHLT Xitsonga FLAIR-backward embeddings. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/612.

Tanja Gaustad. 2024a. POS annotated corpus in 5 different genres for Sepedi. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/670.

Tanja Gaustad. 2024b. POS annotated corpus with 5 different text types for isiZulu. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/671.

Tanja Gaustad. 2026a. isiNdebele Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/704.

Tanja Gaustad. 2026b. isiXhosa Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/702.

Tanja Gaustad. 2026c. isiZulu Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/701.

Tanja Gaustad. 2026d. NCHLT isiNdebele POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/713.

Tanja Gaustad. 2026e. NCHLT isiXhosa POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/711.

Tanja Gaustad. 2026f. NCHLT isiZulu POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/712.

Tanja Gaustad. 2026g. NCHLT Sepedi POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/708.

Tanja Gaustad. 2026h. NCHLT Sesotho POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/709.

Tanja Gaustad. 2026i. NCHLT Setswana POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/707.

Tanja Gaustad. 2026j. NCHLT Siswati POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/710.

Tanja Gaustad. 2026k. NCHLT Tshivenda POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/706.

Tanja Gaustad. 2026l. NCHLT Xitsonga POS and Lemma annotated corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/705.

Tanja Gaustad. 2026m. Sepedi Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/700.

Tanja Gaustad. 2026n. Sesotho Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/699.

Tanja Gaustad. 2026o. Setswana Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/698.

Tanja Gaustad. 2026p. Siswati Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/703.

Tanja Gaustad. 2026q. Tshivenda Domain corpus POS annotated (4 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/696.

Tanja Gaustad. 2026r. Xitsonga Domain corpus POS annotated (5 domains). Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/697.

Martin Puttkammer and Tanja Gaustad. 2021. Linguistically enriched corpora for conjunctively written South African languages. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/546.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014a. NCHLT isiNdebele Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/302.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014b. NCHLT isiXhosa Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/309.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014c. NCHLT isiZulu Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/315.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014d. NCHLT Sepedi Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/325. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014e. NCHLT Sesotho Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/332. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014f. NCHLT Setswana Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/337. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014g. NCHLT Siswati Annotated Text Corpora. Centre for Text Technology (CTexT). SADi- LaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/344. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014h. NCHLT Tshivenda Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/353. Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014i. NCHLT Xitsonga Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/359.

## Annexe A : Tableau des statistiques des données

p13-01.png

Tableau 3 : Statistiques des données spécifiques au domaine par langue.
