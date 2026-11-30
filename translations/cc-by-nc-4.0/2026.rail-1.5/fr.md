> Machine translation (fr) of "Benchmarking Text Embedding Models for South African Languages" by Ockert de Villiers, Roald Eiselen, https://aclanthology.org/2026.rail-1.5/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Benchmarking des Modèles d'Embedding Textuel pour les Langues d'Afrique du Sud

Ockert de Villiers, Roald Eiselen

**Affiliations**  
Ockert de Villiers, Roald Eiselen  
Centre for Text Technology (CTexT)  
North-West University, Potchefstroom, South Africa  


## Résumé

Dans ce travail, nous présentons une collection de modèles de plongement monolingues pour dix langues sud-africaines selon quatre architectures différentes. Pour déterminer la qualité des modèles de plongement, nous évaluons les plongements sur deux tâches d'étiquetage de séquences, à savoir l'étiquetage de catégories grammaticales (POS) et la reconnaissance d'entités nommées (NER). Les langues sont regroupées en conjonctives (isiNdebele, isiXhosa, isiZulu, et Siswati), disjonctives (Sepedi, Sesotho, Setswana, Tshivenḓa, et Xitsonga), et Afrikaans pour établir l'influence de la taille et de la typologie des ensembles de données d'entraînement sur la qualité des différents embeddings. Pour isoler les effets de représentation, nous entraînons des étiqueteurs BiLSTM-CRF, tout en maintenant fixes l'architecture, les divisions de données et le budget d'entraînement, en ne faisant varier que les représentations de plongement d'entrée, à savoir GloVe, fastText, Flair et RoBERTa. Dans nos expériences, GloVe est en retard par rapport à fastText, Flair et les modèles basés sur les transformeurs, confirmant que les vecteurs statiques au niveau des mots sont moins adaptés aux langues peu dotées et morphologiquement complexes. Les plongements sensibles aux sous-mots tels que fastText restent une référence fiable et efficace en termes de calcul, tandis que Flair est le plus compétitif dans l'ensemble pour les tâches d'étiquetage POS et de NER.

## Mots-clés

Langues sud-africaines, embeddings, étiquetage morphosyntaxique, reconnaissance d'entités nommées, TAL en contexte de faible ressource

## 1. Introduction

Les représentations vectorielles des mots sous forme d'embeddings ont signalé le début d'un changement majeur dans le traitement automatique du langage naturel (NLP). Les modèles basés sur ces plongements ont conduit à de nombreuses améliorations de l'état de l'art dans une variété de méthodes et d'applications linguistiques computationnelles. Les embeddings ont également souligné les premières améliorations rendues possibles par les architectures d'apprentissage profond, menant finalement à l'émergence des transformeurs et à la révolution de l'IA en cours. Bien que les premiers modèles d'embeddings, tels que Word2Vec et GloVe, aient été dépassés par les représentations contextualisées telles que BERT, ces modèles contextuels nécessitent généralement beaucoup plus de données d'entraînement pour construire de bonnes représentations que les embeddings originaux. Dans des environnements à ressources limitées, des embeddings plus statiques peuvent encore avoir un rôle à jouer dans les applications de NLP et la recherche en linguistique computationnelle. Dans cet article, nous introduisons un ensemble de modèles d'embedding pour dix langues sud-africaines couvrant les principales architectures d'embedding et évaluons leur qualité relative à travers deux tâches d'annotation linguistique, l'étiquetage morpho-syntaxique (POS) et la reconnaissance d'entités nommées (NER).

Bien que différents modèles de plongement existent depuis plus d'une décennie (Mikolov et al., 2013a ; Pennington et al., 2014 ; Bojanowski et al., 2017 ; Akbik et al., 2018 ; Liu et al., 2019), il n'existe encore qu'un nombre limité de plongements monolingues disponibles pour les langues sous-dotées, et certains des modèles disponibles (Grave et al., 2018) sont entraînés uniquement sur des données de Wikipédia, dont la portée peut être limitée. La plupart des langues sud-africaines sont considérées comme agglutinantes, avec une structure morphosyntaxique riche, mais il existe une distinction dans les orthographes des langues. Les langues sotho et tswa-ronga suivent une orthographe disjonctive où les morphèmes sont écrits comme des tokens séparés, par exemple, Sesotho ke a mo rata, tandis que d'autres sont conjonctives (morphèmes fusionnés en un seul mot), par exemple, isiZulu ngiyamthanda - les deux signifiant « Je l'aime ». Ces caractéristiques, lorsqu'elles sont couplées à une morphologie riche et à de petits corpus d'entraînement, ont été montrées par le passé comme ayant un impact négatif sur la qualité des modèles d'étiquetage de séquence (Loubser et Puttkammer, 2020). Il reste également une question pratique qui est peu documentée : Quels embeddings sont le meilleur choix pour les langues sous des contraintes typiques de faible ressource ? Parce que l'orthographe, la morphologie et la disponibilité des données diffèrent considérablement pour les langues sud-africaines, cela fournit un bon banc d'essai pour déterminer comment différents embeddings se comportent entre différentes typologies et disponibilités de données d'entraînement.

Cette étude a trois objectifs : (i) introduire six modèles de plongement différents pour dix langues sud-africaines à partir de quatre architectures de plongement ; (ii) fournir une comparaison contrôlée de ces modèles de plongement pour l'étiquetage POS et la NER ; et (iii) déterminer comment la disponibilité des données et la typologie orthographique (conjonctive vs. disjonctive) influencent systématiquement la qualité des différents types de plongement.

En gardant le modèle, les divisions de données et le budget d'entraînement identiques, ce travail offre un banc d'essai de plongement qui isole les effets de représentation. Nous évaluons les modèles de plongement GloVe (Pennington et al., 2014), fastText (Bojanowski et al., 2017), Flair (Akbik et al., 2018, 2019), RoBERTa (Liu et al., 2019) et XLM-R (Conneau et al., 2020) sur l'étiquetage POS et la NER pour dix langues sud-africaines, en regroupant les langues selon leurs orthographes conjonctives ou disjonctives, et en incluant également l'afrikaans.

## Contributions

Présenter des modèles de plongement pour dix langues sud-africaines dans quatre architectures différentes.

Fournir un benchmark contrôlé comparant les différentes architectures d'embedding à travers les tâches d'étiquetage morpho-syntaxique (POS) et de reconnaissance d'entités nommées (NER) pour dix langues sud-africaines.

Fournir une analyse typologique contrastant les résultats pour les systèmes d'écriture conjonctifs et disjunctifs.

## Principales conclusions

Pour les tâches d'étiquetage de séquences comme l'étiquetage des parties du discours et la NER, les modèles de langage LSTM basés sur des caractères de Flair présentent la qualité la plus élevée et la plus constante, en particulier pour les langues conjonctives. fastText reste un concurrent proche, offrant de fortes performances d'étiquetage POS à un coût de calcul réduit.

## 2. Contexte et travaux connexes

## 2.1. Embeddings de mots

Les embeddings de mots permettent de mapper des tokens vers des vecteurs denses qui peuvent servir d'entrées à diverses applications de traitement linguistique, mais aussi d'outil d'investigation pour l'analyse linguistique. Bien que les représentations vectorielles de mots aient été introduites pour la première fois en 2003 (Bengio et al., 2003), ces représentations sont devenues plus largement utilisées après l'introduction des modèles d'embedding Word2Vec (Mikolov et al., 2013b,a) et GloVe (Pennington et al., 2014). Ces embeddings ont permis un entraînement efficace de représentations incluant à la fois des informations sémantiques et morphosyntaxiques. Cela a permis à son tour à des architectures neuronales plus complexes de modéliser avec précision diverses tâches de TAL. Par la suite, des modèles de plongement alternatifs ont été introduits, d'abord en incluant des sous-mots dans le calcul des plongements (Bojanowski et al., 2017), puis par l'introduction de plongements contextualisés au niveau des caractères (Akbik et al., 2018) et des mots (Devlin et al., 2019).

L'entraînement de modèles de plongement nécessite de grandes quantités de données textuelles pour apprendre des représentations informatives, les modèles originaux étant entraînés sur des corpus de plusieurs milliards de tokens (Pennington et al., 2014 ; Mikolov et al., 2013b ; Bojanowski et al., 2017), tandis que les modèles transformeurs les plus récents pour les langues bien dotées et les modèles multilingues sont entraînés sur des centaines de milliards de tokens. La disponibilité de données à cette échelle reste un défi important pour la plupart des langues dans le Sud mondial, et même lorsque des quantités substantielles de données sont disponibles, la qualité des données est souvent discutable (Kreutzer et al., 2022).

Nous considérons trois familles d'embeddings avec différents compromis pertinents pour les langues sud-africaines : (i) des plongements de mots statiques qui attribuent un vecteur par token (GloVe) ; (ii) des plongements statiques sensibles aux sous-mots qui composent des plongements à partir d'une combinaison de n-grammes de mots et de caractères (fastText) ; et (iii) des plongements contextuels dont les représentations de tokens dépendent du contexte de la phrase (Flair et RoBERTa). Nous mettons l'accent sur la manipulation hors vocabulaire, la robustesse morphologique et l'efficacité des données.

Les vecteurs de mots statiques GloVe (Pennington et al., 2014) apprennent des vecteurs de mots statiques en ajustant un modèle de moindres carrés pondérés aux statistiques de co-occurrence globales, en entraînant le produit scalaire des vecteurs de mots et de contexte à approximer le logarithme des comptes de co-occurrence. GloVe représente chaque type de mot avec un seul vecteur et ne peut pas produire de représentations uniques pour les mots non vus (OOVs).

Vecteurs statiques sensibles aux sous-mots fastText (Bojanowski et al., 2017) produisent des embeddings statiques mais sensibles aux sous-mots, plus robustes à la complexité morphologique et capables de composer des vecteurs pour des mots non vus (OOV). Chaque mot est représenté comme la combinaison des vecteurs de token et de n-grammes de caractères, entraînés avec soit un objectif skip-gram soit un continuous bag-of-words (CBOW).

Les plongements contextuels Flair (Akbik et al., 2018, 2019) fournissent des plongements de chaînes contextuels en entraînant des modèles de langage LSTM au niveau des caractères avant et arrière, faisant de la représentation de chaque token une fonction des caractères composant le token, ainsi que du contexte environnant. Les modèles transformeurs (par exemple, BERT (Devlin et al., 2019), RoBERTa (Liu et al., 2019)) produisent des plongements contextuels au niveau des sous-mots via l'auto-attention, offrant généralement de bonnes performances à un coût de calcul plus élevé.

## 2.2. Contexte du TAL sud-africain

Au cours des deux dernières décennies, le TAL sud-africain a connu une croissance substantielle, divers groupes de recherche se concentrant sur le développement de ressources et de technologies de TAL tant pour les langues sud-africaines que pour les langues africaines plus généralement, avec un écosystème relativement important de corpus et de jeux de données (Eiselen and Puttkammer, 2014; Barnard et al., 2014; Orife et al., 2020; Adelani et al., 2021; Dione et al., 2023), mais plusieurs défis subsistent : une disponibilité inégale des données, des différences orthographiques (Loubser and Puttkammer, 2020) et une alternance codique fréquente observée dans la communication multilingue (Moodley, 2007; Biswas et al., 2022). La communauté Masakhane (Orife et al., 2020) a fait progresser la création et l'évaluation collaboratives de jeux de données et a publié les jeux de données MasakhaNER (Adelani et al., 2021) et MasakhaPOS (Dione et al., 2023) ainsi que des étiqueteurs de séquences de référence (CNN-BiLSTM-CRF ; mBERT/XLM-R affinés) pour les langues sud-africaines et africaines. Les institutions locales ont contribué des corpus parallèles (par exemple Autshumato (Groenewald et Fourie, 2009; Gaustad et McKellar, 2024)) et des analyseurs morphologiques (du Toit et Puttkammer, 2021); des travaux récents ajoutent des corpus annotés morphologiquement pour neuf langues sud-africaines (Gaustad et McKellar, 2024).

Plus récemment, plusieurs études ont évalué la viabilité des approches neuronales pour les langues d'Afrique du Sud. Loubser et Puttkammer (2020) ont rapporté des gains importants sur l'analyse des composés et des moyennes modestement plus faibles pour les langues conjonctives par rapport aux langues disjonctives en ce qui concerne l'étiquetage des parties du discours et la reconnaissance d'entités nommées. du Toit et Puttkammer (2021) ont souligné l’impact de la typologie sur la conception des modèles pour les langues nguni. AfriBERTa (Ogueji et al., 2021) et AfroXLMR (Alabi et al., 2022) ont démontré que des transformeurs multilingues compétitifs peuvent être entraînés sur des corpus de langues africaines relativement petits, soulignant le potentiel des plongements contextuels de sous-mots dans des contextes peu dotés.

Malgré ces progrès, la rareté des données et le déséquilibre persistent, en particulier pour les langues sud-africaines. Bien que l'afrikaans, l'isiXhosa et l'isiZulu disposent de corpus plus importants, l'isiNdebele, le siswati, le tshivenḓa et le xitsonga restent gravement sous-dotés en ressources. Il existe encore plusieurs efforts en cours pour améliorer la disponibilité des données dans ces langues, mais la plupart de ces langues resteront sous-dotées en ressources pour l'avenir prévisible.

## 3. Modèles de plongement

Bien que les différentes architectures de plongement utilisent des stratégies différentes pour apprendre des représentations vectorisées, elles nécessitent toutes de grandes quantités de données textuelles. Dans le contexte des langues sud-africaines, la quantité de données disponibles pour les différentes langues varie considérablement, depuis des quantités très limitées de données disponibles pour l'isiNdebele, jusqu'à des quantités relativement importantes de données disponibles pour l'afrikaans. Afin de maximiser la quantité de données d'entraînement disponibles, plusieurs sources ont été étudiées pour déterminer leur qualité et leur utilité pour l'entraînement de modèles de plongement, notamment OPUS (Skadiņš et al., 2014), Leipzig Corpora Collection (Goldhahn et al., 2012), CommonCrawl, NCHLT (Eiselen and Puttkammer, 2014) et Autshumato (Gaustad et al., 2024a,b; Gaustad and McKellar, 2024; Groenewald and Fourie, 2009).

Après suppression des éléments en double, toutes les données issues de ces collectes de données accessibles au public ont été passées dans l'identificateur de langue sud-africaine NCHLT (Puttkammer et al., 2016) afin de garantir que toutes les données étaient dans la langue requise. Après l'identification de la langue, les données ont été nettoyées en supprimant les éléments susceptibles d'être mal formés, tels que les phrases composées uniquement de chiffres, les lignes contenant des adresses e-mail et des hyperliens, et les caractères UTF-8 mal formés. Aucune suppression de capitalisation ou normalisation n'a été effectuée, car ces caractéristiques peuvent être utiles dans certains contextes tels que la reconnaissance d'entités nommées, où la capitalisation reste importante. Ces sources ont été combinées avec du matériel interne pour lequel des accords de droit d'auteur ont été signés, mais qui n'est pas dans le domaine public, pour créer des ensembles de données monolingues pour chacune des langues.

Le Tableau 1 fournit un résumé des comptes finaux de phrases et de tokens des données d'entraînement de plongement disponibles pour chaque langue. Outre la disparité dans la disponibilité des données pour les langues respectives, la distinction entre les langues écrites conjonctivement et disjonctivement ressort également de ce tableau. À titre d'exemple, bien que le Sesotho (sot) et le Siswati (ssw) aient un nombre similaire de phrases disponibles, le Siswati a moins de la moitié du nombre de jetons. Cela est particulièrement pertinent pour les plongements lexicaux, car les représentations apprises reposent sur la cooccurrence des mots et, par conséquent, pour les langues avec des comptes de tokens plus faibles et des vocabulaires plus grands, la qualité des plongements est également susceptible d'être plus faible. Au total, six modèles de plongement différents ont été entraînés pour chaque langue, deux variantes pour fastText, le sac de mots continu (CBOW) et les Skip-grams, les plongements GloVe, les plongements Flair avant et arrière, et un modèle de langage masqué RoBERTa. Les détails des hyperparamètres d'entraînement pour chacun des modèles sont fournis dans le tableau 3 en annexe A.

p04-01.png

Tableau 1 : Comptes de phrases et de tokens des données d'entraînement de plongement

## 4. Configuration expérimentale

## 4.1. Jeux de données

Afin d'établir la qualité et l'utilité des embeddings, nous évaluons les embeddings sur deux tâches d'annotation linguistique : le POS tagging et le NER. Pour les deux tâches, nous utilisons des corpus annotés existants pour les langues sud-africaines provenant de cinq jeux de données accessibles au public :

Les données MasakhaNER et MasakhaPOS pour le tsn, le xho et le zul ;

Données POS annotées NCHLT (Eiselen et Puttkammer, 2014) pour afr (Puttkammer et al., 2014a) et langues disjonctives (nso, sot, tsn, tso et ven) (Puttkammer et al., 2014b,c,d,e,f);

Corpus linguistiquement enrichis (CLE) (Gaustad et Puttkammer, 2022) pour les langues écrites conjonctives (nbl, ssw, xho et zul) (Puttkammer et Gaustad, 2021); et

Corpus annotés d'entités nommées pour toutes les langues NCHLT (Eiselen, 2016) (Golele et al., 2016; Mahlangu et Eiselen, 2016; Malangwane et al., 2016; Manzini et Eiselen, 2016; Phakedi et Eiselen, 2016; Podile et Eiselen, 2016; Prinsloo et Eiselen, 2016; Setaka et Eiselen, 2016; Tshikota et al., 2016; van Huyssteen et al., 2016).

Étant donné que les corpus respectifs annotés avec les POS ne suivaient pas tous les mêmes schémas d'annotation, et afin de rendre possibles les comparaisons entre les ensembles de données respectifs, toutes les annotations ont été simplifiées à l'ensemble des parties du discours universelles telles que définies dans le cadre du projet Universal dependency (De Marneffe et al., 2021). Le tableau 2 fournit un résumé des ensembles de données respectifs utilisés dans les expériences de référence.

p04-02.png

Tableau 2 : Nombre de tokens pour les corpus POS et NER dans les langues sud-africaines.

## 4.2. Modèles de plongement

Nous comparons les six modèles de plongement entraînés, comme discuté dans la Section 3, pour chacune des langues. En plus de ces modèles monolingues, nous incluons également un modèle de langage multilingue, XLM-R-base, pour établir si les modèles monolingues surpassent le modèle multilingue.

fastText (CBOW, Skip-gram) (Bojanowski et coll., 2017)

GloVe (Pennington et coll., 2014)

Flair (avant, arrière) (Akbik et al., 2018, 2019)

RoBERTa (Liu et coll., 2019)

XLM-R-base (Conneau et coll., 2020)

## 4.3. Cadre d'apprentissage et hyperparamètres

Pour toutes les expériences, nous utilisons le tagger Flair BiLSTM-CRF (Akbik et al., 2019) pour entraîner et évaluer les modèles respectifs. Bien que des architectures plus modernes, telles que les classifieurs basés sur les transformeurs, aient démontré une amélioration des performances sur certaines tâches d'étiquetage de séquences, les premières expériences avec les transformeurs ont constamment sous-performé dans un environnement peu doté.

p05-01.png

Figure 1 : Scores Micro-F1 pour UPOS par variante de modèle de plongement pour les langues disjonctives

p05-02.png

Figure 2 : Scores Micro-F1 pour UPOS par variante de modèle de plongement pour les langues conjonctives et l'afrikaans

Afin d'isoler les effets de la représentation des embeddings dans les expériences, nous maintenons les paramètres du modèle, les divisions des données et le budget d'entraînement constants entre les exécutions ; le seul facteur qui change est le type d'embedding utilisé. Nous optimisons en utilisant la descente de gradient stochastique (SGD) avec un planificateur de taux d'apprentissage AnnealOnPlateau, configuré avec une patience de 3 époques, un facteur de réduction de 0,5 et un taux d'apprentissage minimum (min LR) de 1×10-4. Nous utilisons un décrochage de mot (0,05) et un décrochage verrouillé (variationnel) (0,5). L'entraînement est effectué sur un GPU NVIDIA RTX5000.

Pour l'évaluation, nous utilisons le Micro-F1 au niveau du token pour l'étiquetage POS (une tâche d'étiquetage de token unique), et la correspondance exacte au niveau de l'entité pour la NER (une tâche d'étiquetage multi-tokens).

## 5. Résultats

## 5.1. Étiquetage des parties du discours (POS)

Les figures 1 et 2 montrent les résultats de l'étiquetage POS pour les variantes de modèles de plongement par langue, respectivement pour les langues disjonctives et les langues conjonctives (avec l'afr présenté séparément). Pour les langues disjonctives, les modèles de plongement monolingues ont tous des performances très similaires, les plongements GloVe étant légèrement moins performants pour toutes les langues disjonctives, et le modèle XLM-R étant nettement moins performant. Cependant, il n'existe aucun modèle de plongement unique qui soit systématiquement le plus performant dans toutes les langues. Les deux langues disposant de beaucoup moins de données d'entraînement pour les modèles de plongement, le xitsonga et le tshivenḓa, obtiennent effectivement de moins bons résultats que les trois autres langues disjonctives, mais la différence n'est pas aussi importante qu'on pourrait s'y attendre.

Pour les langues conjonctives, la variance est un peu plus grande pour les modèles de plongement respectifs, en particulier pour les modèles GloVe qui sont nettement moins performants que les autres modèles, à l'exception de l'isiNdebele et de l'isiZulu, même par rapport aux plongements XLM-R. Cette performance relativement moins bonne de GloVe est très probablement due au fait que les langues conjonctives ont une morphologie beaucoup plus complexe et, par extension, un vocabulaire plus étendu avec une représentation plus clairsemée dans les corpus d'entraînement des plongements. Étant donné que GloVe ne tient pas compte des caractéristiques morphologiques, telles que les sous-mots, il n'est pas surprenant que ces plongements soient les moins performants. Là encore, il n'existe pas de modèle de plongement unique clairement meilleur dans tous les cas, mais les variantes Flair sont généralement l'un des deux modèles les plus performants dans cette tâche. Comme ce fut le cas pour les langues disjunctives, le modèle XLM-R est nettement moins performant, même pour les langues incluses dans son régime d’apprentissage (afrikaans et isiXhosa). De manière assez surprenante, les deux langues conjonctives disposant de très peu de données d'entraînement de plongement, l'isiNdebele et le siswati, atteignent tout de même une exactitude d'étiquetage POS relativement bonne, ce qui indique que même avec peu de données d'entraînement, les modèles de plongement monolingues encapsulent suffisamment d'informations linguistiques pour fournir un étiquetage POS précis.

Les scores relativement plus bas sur les ensembles de données Masakhane pour les langues à la fois conjonctives et disjonctives peuvent principalement être attribués au fait que ces ensembles de données ont considérablement moins de données d'entraînement, mais peuvent également être dus aux domaines cibles des ensembles de données respectifs. Puisqu'une partie substantielle des données d'entraînement des embeddings provient du domaine gouvernemental, et que les données annotées NCHLT proviennent également du domaine gouvernemental, les représentations apprises peuvent ne pas être aussi représentatives des domaines dont proviennent les données Masakhane.

## 5.2. Reconnaissance d'entités nommées (NER)

Les résultats pour la NER sont fournis dans les figures 3 et 4 pour les langues disjonctives et conjonctives respectivement. Les résultats reflètent un schéma similaire à ceux trouvés pour l'étiquetage POS, avec relativement peu de variance pour les langues disjonctives, un peu plus de variance pour les langues conjonctives, et aucun modèle de plongement unique ne performant le mieux dans tous les cas. Comme pour les expériences POS, les plongements GloVe sont nettement moins performants que les autres plongements, en particulier pour les langues conjonctives. En général cependant, les plongements les plus performants à travers les langues semblent être l'une des variantes Flair, en particulier pour les langues conjonctives, et peuvent probablement être attribués au fait que les plongements contextuels au niveau des caractères sont mieux adaptés pour fournir l'information vectorielle nécessaire pour distinguer les entités nommées dans ces langues.

p06-01.png

Figure 3 : Scores Micro-F1 pour la NER par variante de plongement pour les langues disjonctives.

La performance substantiellement plus faible du sesotho et du tshivenḓa (<.70) semble être fonction de la cohérence de l'annotation dans les données d'entraînement, mais peut aussi indiquer certaines lacunes dans les modèles de plongement pour ces langues, d'autant plus que le sesotho dispose d'un corpus d'entraînement de plongement relativement grand, et qu'une performance comparable au sesotho sa leboa et au setswana serait attendue. Il est également surprenant que l'isiNdebele et le Siswati se comportent relativement bien dans cette tâche, étant donné le nombre limité de données d'apprentissage disponibles.

En ce qui concerne les résultats sur les ensembles de données Masakhane, et en particulier les résultats XLM-R, nos résultats contredisent quelque peu ceux présentés par (Dione et al., 2023; Adelani et al., 2022). Cela peut être dû au fait que, dans leurs expériences, ils ont effectué un réglage fin des modèles de plongement dans le cadre de leur régime d'entraînement. Nous avons choisi de ne pas effectuer de réglage fin des plongements en partant de l'hypothèse que les ensembles d'entraînement considérés sont très petits et que l'ajustement des plongements pourrait nuire à leur qualité sur un ensemble de test plus vaste ou plus général.

## 6. Discussion

D'après nos expériences avec différents modèles de plongement monolingues sur une gamme de langues et de typologies, les plongements Flair sont les plus régulièrement performants à la fois pour les tâches de POS et de NER et pour différentes typologies linguistiques. Les plongements fastText offrent toujours une référence solide et efficace sur le plan computationnel (à moins de ≈0,3 point pour le POS et ≈1 point pour le NER en moyenne). Les modèles transformeurs RoBERTa, plus complexes, égalent Flair sur le POS mais ne surpassent ni Flair ni fastText sur le NER. Les plongements statiques GloVe obtiennent des performances nettement moins bonnes sur les deux tâches et pour toutes les langues, en particulier pour les langues conjonctives, où leur absence de modélisation de sous-mots et de traitement des tokens hors vocabulaire ou morphologiquement complexes limite la qualité des représentations disponibles. De plus, tous les modèles surpassent le modèle multilingue XLM-R, même lorsqu'une langue a été incluse dans le régime d'entraînement de XLMR.

p06-02.png

Figure 4 : Scores micro-F1 pour le NER par plongement pour les langues conjonctives, y compris l'afrikaans

## 7. Conclusion

Dans ce travail, nous avons présenté six modèles de plongement monolingues pour dix langues sud-africaines issus de quatre architectures de plongement, à savoir GloVe, fastText, Flair et RoBERTa. Les modèles de plongement ont été entraînés sur une combinaison de corpus accessibles au public et de matériel protégé par le droit d'auteur interne à l'institution, avec une grande variance entre le plus grand corpus, plus de 380 millions de tokens pour l'afrikaans, et le plus petit, seulement 3,6 millions de tokens pour l'isiNdebele. Cette disparité dans la taille du corpus d'entraînement, ainsi que la nature typographique diverse des langues sud-africaines, ont fait de ces modèles un terrain d'essai idéal pour évaluer l'impact de la taille des données d'entraînement et de la typologie linguistique sur les tâches d'annotation linguistique.

Dans nos expériences d'étiquetage POS et de NER, nous avons constaté que, bien que les langues disposant de plus grands ensembles d'entraînement de plongement surpassent celles disposant d'ensembles plus petits, les représentations de plongement de toutes les langues ont produit des résultats relativement acceptables pour toutes les langues, à une ou deux exceptions près. Il a également été démontré que ces modèles d'embeddings monolingues surpassent le modèle multilingue XLM-R dans toutes les expériences, même pour les langues incluses dans le régime d'entraînement de XLM-R. Bien que la plupart des modèles de plongement aient obtenu des performances comparables au sein de chaque langue, les plongements Flair obtiennent systématiquement de bonnes performances, indépendamment de la tâche ou de la typologie. Les modèles transformeurs RoBERTa, plus complexes et plus coûteux en calcul, n'ont pas obtenu d'aussi bonnes performances, mais pourraient être mieux adaptés à des tâches autres que l'étiquetage de séquences linguistiques dans des environnements à faibles ressources.

Bien que ces modèles fournissent une bonne référence et un point de départ pour fournir des représentations vectorielles, plusieurs pistes de recherche future restent à explorer. En plus de l'ajustement fin de modèles multilingues existants, et en particulier de modèles afrocentriques, avec des données supplémentaires pour ces langues sous-dotées, ces modèles de plongement devraient être testés sur une plus grande variété de tâches au-delà de l'étiquetage de séquences. Des recherches plus approfondies sur la nature et les représentations internes des modèles de plongement pourraient également fournir une meilleure compréhension du type d'informations encodées dans les modèles, qui pourraient être utilisées dans de futurs développements en TAL et dans la recherche en linguistique computationnelle pour les langues sud-africaines.

## 8. Limites

Nos conclusions sont limitées par les déséquilibres de taille de jeu de données entre les langues et par une architecture fixe ; les résultats peuvent varier avec des modèles plus grands ou des étiqueteurs alternatifs, ainsi que d'autres paramètres ou configurations. De plus, une grande partie des données utilisées pour entraîner les embeddings et les étiqueteurs ultérieurs proviennent de documents gouvernementaux, surtout pour les langues avec très peu de données. Ces modèles et les résultats rapportés peuvent se dégrader substantiellement sur des ensembles de test dans d'autres domaines. Enfin, les modèles d'embedding n'ont été testés que sur deux tâches d'étiquetage de séquence, et leur utilité pour des tâches plus complexes et d'autres benchmarks doit être vérifiée.

## Notes

1 https://commoncrawl.org/

2 https://github.com/masakhane-io/masakhane-ner

3 https://github.com/masakhane-io/masakhane-pos

4 Tous les modèles de plongement sont disponibles en téléchargement à l'adresse https://repo.sadilar.org/home

5 Les résultats complets sont disponibles dans les tableaux 4 et 5 de l'annexe B

## 9. Références bibliographiques

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Elvis Mboning, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo L. Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Adeyemi, Gilles Q. Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu Ngoli, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Alan Akbik, Tanja Bergmann, Duncan Blythe, Kashif Rasul, Stefan Schweter, and Roland Vollgraf. 2019. Flair: An easy-to-use framework for state-of-the-art nlp. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Demonstrations, pages 54–59, Minneapolis, USA. ACL.

Alan Akbik, Duncan Blythe, and Roland Vollgraf. 2018. Contextual string embeddings for sequence labeling. In Proceedings of the 27th International Conference on Computational Linguistics (COLING), pages 1638–1649, Santa Fe, New Mexico. ACL.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The NCHLT speech corpus of the south african languages. In Proceedings of the 4th Workshop on Spoken Language Technologies for Under-resourced Languages (SLTU), St. Petersburg, Russia. ISCA.

Yoshua Bengio, Réjean Ducharme, Pascal Vincent, and Christian Jauvin. 2003. A neural probabilistic language model. Journal of machine learning research, 3(Feb):1137–1155.

Astik Biswas, Emre Yılmaz, Ewald van der Westhuizen, Febe de Wet, and Thomas Niesler. 2022. Code-switched automatic speech recognition in five south african languages. Computer Speech & Language, 71:101262.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. 2017. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marie-Catherine De Marneffe, Christopher D Manning, Joakim Nivre, and Daniel Zeman. 2021. Universal Dependencies. Computational Linguistics, 47(2):255–308.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of NAACL-HLT 2019, pages 4171–4186.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Fatoumata Ouoba Kabore, Amelia Taylor, Godson Kalipe, Tebogo Macucwa, Vukosi Marivate, Tajuddeen Gwadabe, Mboning Tchiaze Elvis, Ikechukwu Onyenwe, Gratien Atindogbe, Tolulope Adelani, Idris Akinade, Olanrewaju Samuel, Marien Nahimana, Théogène Musabeyezu, Emile Niyomutabazi, Ester Chimhenga, Kudzai Gotosa, Patrick Mizha, Apelete Agbolo, Seydou Traore, Chinedu Uchechukwu, Aliyu Yusuf, Muhammad Abdullahi, and Dietrich Klakow. 2023. MasakhaPOS: Part-of-Speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

J. du Toit and M. Puttkammer. 2021. Neural approaches to core technologies for nguni languages. Information, 12(7):276.

Roald Eiselen. 2016. Government domain named entity recognition for South African languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3344–3348, Portorož, Slovenia. European Language Resources Association (ELRA).

Roald Eiselen and Martin J. Puttkammer. 2014. Developing text resources for ten South African languages. In Proceedings of the Ninth International Conference on Language Resources and Evaluation (LREC 2014), pages 3698–3703, Reykjavik, Iceland. European Language Resources Association (ELRA).

Tanja Gaustad and Cindy McKellar. 2024. Updated morphologically annotated corpora for 9 South African languages. Journal of Open Humanities Data, 10(38):1–5.

Tanja Gaustad, Cindy McKellar, and Martin Puttkammer. 2024a. Dataset for Siswati: Parallel textual data for English and Siswati and monolingual textual data for Siswati. Data in Brief, 54.

Tanja Gaustad, Cindy A. McKellar, and Martin J. Puttkammer. 2024b. Machine translation training data for English–Tshivenḓa. Data in Brief, 57.

Tanja Gaustad and Martin J. Puttkammer. 2022. Linguistically annotated dataset for four official South African languages with a conjunctive orthography: isiNdebele, isiXhosa, isiZulu, and Siswati. Data in Brief, 41.

Dirk Goldhahn, Thomas Eckart, and Uwe Quasthoff. 2012. Building large monolingual dictionaries at the Leipzig corpora collection: From 100 to 200 languages. In Proceedings of the 8th International Language Resources and Evaluation (LREC'12), pages 759–765, Istanbul, Turkey. European Language Resource Association (ELRA).

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the International Conference on Language Resources and Evaluation (LREC 2018).

Hendrik Johannes Groenewald and Wildrich Fourie. 2009. Introducing the autshumato integrated translation environment. In Proceedings of the 13th Annual Conference of the European Association for Machine Translation (EAMT), Barcelona, Spain.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, and Claytone Sikasote. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized bert pretraining approach. arXiv preprint arXiv:1907.11692.

Melinda Loubser and Martin J. Puttkammer. 2020. Viability of neural networks for core technologies for resource-scarce languages. Information, 11(1):41.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013a. Efficient estimation of word representations in vector space. arXiv preprint arXiv:1301.3781.

Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg S. Corrado, and Jeffrey Dean. 2013b. Distributed representations of words and phrases and their compositionality. In Advances in Neural Information Processing Systems (NeurIPS 2013), volume 26.

Visvaganthie Moodley. 2007. Codeswitching in the multilingual english first language classroom. International Journal of Bilingual Education and Bilingualism, 10(6):707–722.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020. Masakhane: Machine translation for africa. arXiv preprint arXiv:2003.11529.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. 2014. Glove: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. ACL.

Raivis Skadiņš, Jörg Tiedemann, Roberts Rozis, and Daiga Deksne. 2014. Billions of parallel words for free: Building and using the eu bookshop corpus. In Proceedings of the 9th International Conference on Language Resources and Evaluation (LREC-2014), Reykjavik, Iceland. European Language Resources Association (ELRA).

## 10. Références des ressources linguistiques

N.C.P. Golele and X.E. Mabaso and Roald Eiselen. 2016. NCHLT Xitsonga Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/362.

K.S. Mahlangu and Roald Eiselen. 2016. NCHLT isiNdebele Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/306.

B.B. Malangwane and M.N. Kekana and S.S. Sedibe and B.C. Ndhlovu and Roald Eiselen. 2016. NCHLT Siswati Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/346.

A.N. Manzini and Roald Eiselen. 2016. NCHLT isiZulu Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/319.

S.S.B.M. Phakedi and Roald Eiselen. 2016. NCHLT Setswana Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/341.

K. Podile and Roald Eiselen. 2016. NCHLT isiXhosa Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/312.

D.J. Prinsloo and Roald Eiselen. 2016. NCHLT Sepedi Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/328.

Martin Puttkammer and Tanja Gaustad. 2021. Linguistically enriched corpora for conjunctively written South African languages. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/546.

Martin Puttkammer and Justin Hocking and Roald Eiselen. 2016. NCHLT South African Language Identifier. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/350.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014a. NCHLT Afrikaans Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/296.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014b. NCHLT Sepedi Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/325.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014c. NCHLT Sesotho Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/332.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014d. NCHLT Setswana Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/337.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014e. NCHLT Siswati Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/344.

Martin Puttkammer and Martin Schlemmer and Ruan Bekker. 2014f. NCHLT Tshivenda Annotated Text Corpora. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/353.

M. Setaka and Roald Eiselen. 2016. NCHLT Sesotho Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/334.

S.L. Tshikota and M.E. Takalani and A. Nyoni and Roald Eiselen. 2016. NCHLT Tshivenda Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/355.

Gerhard van Huyssteen and Martin Puttkammer and E.B. Trollip and J.C. Liversage and Roald Eiselen. 2016. NCHLT Afrikaans Named Entity Annotated Corpus. Centre for Text Technology (CTexT). SADiLaR Language Resource Repository. PID https://hdl.handle.net/20.500.12185/299.

## Annexe A : Paramètres d'entraînement des modèles de plongement

Le tableau 3 fournit des détails sur les hyperparamètres pertinents utilisés pendant l'entraînement des modèles de plongement. Les hyperparamètres rapportés ont été initialement sélectionnés après avoir effectué des tests préliminaires pour les langues conjonctive et disjonctive. En raison du grand nombre d'hyperparamètres possibles, seuls les paramètres qui ont été explicitement testés et qui s'écartent des valeurs par défaut sont rapportés ici.

p10-01.png

Tableau 3 : Hyperparamètres d'entraînement des modèles de plongement pour l'afrikaans, les langues conjonctives et les langues disjonctives.

## Annexe B : Résultats complets de l'évaluation

p11-01.png

Tableau 4 : Scores Micro-F1 pour l'UPOS par variante de modèle de plongement dans dix langues sud-africaines

p11-02.png

Tableau 5 : Scores Micro-F1 pour le NER par variante de modèle de plongement dans dix langues sud-africaines
