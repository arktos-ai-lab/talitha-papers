> Machine translation (fr) of "Leveraging CoHere Multilingual Embeddings and Inverted Softmax Retrieval for Automatic Parallel Sentence Alignment in Low-Resource Languages" by Abubakar Auwal Khalid, Salisu Musa Borodo, Amina Abubakar Imam, https://aclanthology.org/2026.africanlp-main.4/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploiter CoHere Embeddings multilingues et récupération Softmax inversée pour un alignement automatique des phrases parallèles dans les langues à faibles ressources

Abubakar Auwal Khalid, Salisu Musa Borodo, Amina Abubakar Imam

**Affiliations**  
Auwal Abubakar Khalid  
Salisu Musa Borodo  
Amina Imam Abubakar  
Bayero University, Kano  
Bayero University, Kano  
University of Abuja  
  
  
amina.imam@uniabuja

## Résumé

Nous présentons une méthode améliorée pour l'alignement automatique de phrases parallèles dans les langues peu dotées en ressources. Nous avons utilisé les embeddings multilingues CoHere et la récupération par softmax inversé. Notre technique a obtenu un score F1 plus élevé de 78,30 % sur l'ensemble de test MAFAND-MT, comparé aux 54,75 % de la technique existante. La précision et le rappel ont montré des performances similaires. Nous avons évalué la qualité des données extraites en démontrant qu'elle surpasse la technique existante en termes de performance de traduction à faibles ressources.

## 1 Introduction

En raison du manque de grands ensembles de données parallèles, les systèmes de traduction automatique neuronale entraînés sur des langues à faibles ressources produisent des résultats médiocres (Fernando et al., 2023; Haddow et al., 2022). Les corpus parallèles continuent d'être nécessaires pour un entraînement efficace des systèmes de traduction automatique (Althobaiti, 2021; Yousef et al., 2022; Kaufmann, 2012; Paetzold et al., 2017; Resnik et Smith, 2003). Signoroni et Rychlỳ (2023); Haddow et al (2022) ont constaté que la traduction automatique neuronale est moins fiable pour les paires de langues avec des ressources minimales. Même lorsque des données parallèles sont accessibles, elles sont généralement de qualité inférieure ou proviennent de sources très spécialisées, comme la documentation informatique ou la littérature religieuse (Jaworski et coll., 2023; Haddow et coll., 2022; Ling et coll., 2016). Par conséquent, elles ne peuvent pas être utilisées seules pour entraîner avec précision des systèmes de traduction à usage général. Pour remédier à ce problème, des corpus parallèles peuvent être extraits d'Internet (Fernando et al., 2023; Ling et al., 2016; Resnik et Smith, 2003). Il existe plusieurs phrases parallèles plausibles en ligne, notamment sur les sites d'actualités multilingues et les sites d'instructions (Zhao et al., 2021; Riesa et Marcu, 2012; Makazhanov et al., 2018). Les corpus parallèles sont généralement construits à l'aide d'approches automatisées d'alignement de phrases en raison des restrictions de temps et de ressources (Signoroni et Rychlỳ, 2023; Althobaiti, 2021; Hameed et al., 2016). L'alignement automatique des phrases est la technique de déterminer quelles phrases dans un texte source correspondent à quelles phrases dans un texte cible, permettant l'extraction des phrases parallèles probables des grands corpus (Chousa et al., 2020; Yousef et al., 2022; Brown et al., 1993). Plusieurs solutions ont été présentées. Les méthodes basées sur des embeddings de phrases multilingues ont montré un avantage dans l'extension des tâches de traitement automatique du langage (NLP) à un grand nombre de langues, sans avoir besoin d'entraîner un modèle spécifique à une langue (Signoroni et Rychlỳ, 2023; Heffernan et al., 2022; Chousa et al., 2020). Les embeddings multilingues fournissent une base universelle pour l'alignement de phrases qui dépasse les frontières linguistiques (Artetxe et Schwenk, 2019). En utilisant des méthodes basées sur les embeddings, les phrases dans les deux langues peuvent être représentées dans un seul espace vectoriel de sorte que les phrases ayant une similarité sémantique sont adjacentes les unes aux autres dans l'espace vectoriel (Althobaiti, 2021). Une étude récente d'Abdulmumin et al. (2023) montre que l'utilisation des embeddings multilingues CoHere à accès fermé a permis une amélioration considérable par rapport aux embeddings LASER de l'état de l'art antérieur dans l'alignement de phrases parallèles pour les langues peu dotées en ressources. Cependant, les auteurs ont mis en œuvre leur modèle d'alignement en utilisant la méthode standard de récupération du plus proche voisin. Bien que ce soit une méthode simple et intuitive pour trouver des instances similaires, l'algorithme standard du plus proche voisin ne fonctionne bien que pour des ensembles de données relativement petits. Il peut souffrir de hubness—où certaines phrases tendent à apparaître excessivement similaires à beaucoup d'autres dans un espace d'embedding (Dinu et al., 2015), et peut ne pas être efficace pour capturer les relations complexes entre les phrases dans différentes langues. Par conséquent, cette recherche vise à proposer une méthode de récupération améliorée - softmax inversé (Smith et al., 2017) - pour améliorer la précision d'alignement du modèle et, par conséquent, améliorer la qualité de la traduction.

## 2 Travaux connexes

La recherche sur l'alignement automatique des phrases a évolué des premières méthodes heuristiques aux approches neuronales modernes, en particulier dans le contexte des langues à faibles ressources. Les méthodes peuvent être largement classées en: (1) approches basées sur la longueur et les statistiques, (2) méthodes lexicales et basées sur le dictionnaire, (3) cadres hybrides et outils d'alignement et (4) approches basées sur l'intégration neuronale.

## 2.1 Méthodes basées sur la longueur et les statistiques

Les premiers efforts s'appuyaient fortement sur la longueur des phrases comme proxy de la probabilité d'alignement. Church (1993) a proposé un modèle probabiliste basé sur la longueur des caractères en utilisant la programmation dynamique. Brown et al. (1991) ont étendu cela avec des comptages de jetons et des points d'ancrage. Chen (1993); Papageorgiou et al. (1994) ont incorporé à la fois la longueur de la phrase et l'identité des mots. Ces méthodes supposaient un alignement monotone et fonctionnaient bien dans les données structurées et propres. Fung et McKeown (1994) ont introduit DK-Vec, ciblant des corpus parallèles bruyants en utilisant des heuristiques de fréquence et de position. Ces premiers modèles ont posé les bases d'outils d'alignement rapides et indépendants des langues.

## 2.2 Méthodes lexicales et basées sur les dictionnaires

Pour traiter l'ambiguïté d'alignement, les ressources lexicales sont devenues centrales. McEnery et al. (1994) ont utilisé une correspondance approximative des chaînes, améliorant les résultats de Kay et Roscheisen (1993). Hunalign (Varga et al., 2007) a combiné des statistiques de longueur de phrase avec des dictionnaires bilingues, en affinant les alignements par induction itérative du dictionnaire. Ma (2006) a proposé Champollion, qui pondère plus fortement les mots rares pour l'alignement, mais reste dépendant de la qualité du dictionnaire. Chen et Du (2003) ont traité les alignements de mots un-à-plusieurs dans des corpus parlés, tandis que Resnik et Smith (2003) ont utilisé le web mining pour extraire des données parallèles. D'autres travaux notables incluent Melamed (2001) sur l'alignement conscient des idiomes, et Semmar et Fluhr (2007) sur la recherche d'information multilingue.

## 2.3 Approches hybrides et basées sur des outils

Plusieurs boîtes à outils ont vu le jour combinant des méthodes statistiques, linguistiques et fondées sur des règles. Deng et Byrne (2006) ont introduit MTTK, une boîte à outils indépendante de la langue pour l'entraînement de la TSM. JMaxAlign (Kaufmann, 2012) a appliqué des classificateurs à entropie maximale, tandis que MASSAlign (Paetzold et al., 2017) a ciblé la simplification monolingue. Les efforts ont également exploré des domaines spécifiques : Ohmori et Higashida (1999) pour les collocations japonais-anglais, et Volk et al. (2008) pour l'alignement de corpus arborés. Certaines méthodes intègrent des outils de correction de l’alignement et de visualisation (Macdonald, 2001; Cardon et Grabar, 2019). Récemment, SpanAlign (Chousa et al., 2020) a appliqué la programmation linéaire en nombres entiers pour les alignements non monotones, et Stodden et Kallmeyer (2022) ont développé TS-ANNO pour les corpus simplifiés.

## 2.4 Approches basées sur les embeddings neuronaux

Les récentes avancées ont vu un déplacement vers les modèles basés sur les embeddings. VecAlign (Thompson et Koehn, 2019) a combiné la programmation dynamique avec les plongements LASER (Artetxe et Schwenk, 2019) pour aligner des paires de langues peu dotées telles que le sinhala-anglais et le népalais-anglais. Bien qu'efficace, il souffrait de mauvais alignements dans les phrases éloignées. Le filtrage au niveau des paragraphes a ensuite été introduit pour réduire ce problème, tel qu'appliqué dans l'alignement vietnamien-lao. Le réglage fin des embeddings de phrases multilingues a encore amélioré les performances. Chimoto et Bassett (2022) ont amélioré l'alignement zero-shot pour le luhya-swahili en effectuant un ajustement fin de LaBSE sur un petit corpus parallèle luhya, augmentant l'exactitude de 22 % à 85 % avec le filtrage par similarité cosinus. Abdulmumin et al. (2023) ont démontré que les embeddings multilingues à accès fermé de CoHere surpassaient significativement LASER sur le Hausa-Anglais. Leur méthode a amélioré la qualité MT en aval, bien qu'elle s'appuyait sur la récupération de base du plus proche voisin, ce que les auteurs ont reconnu comme une limitation. Nous proposons donc une meilleure technique de récupération - l'inverted softmax (Smith et al., 2017) - en raison de sa capacité à atténuer le hubness et à capturer des motifs complexes entre des phrases dans différentes langues.

## 3 Méthodologie

## 3.1 Flux de travail d'alignement

Donné des documents parallèles dans deux langues - source (s) et cible (t), la tâche est de faire correspondre les phrases qui sont des traductions les unes des autres. Les documents parallèles, sont ceux en deux langues contenant des informations similaires. Notre flux de travail d'alignement de phrases est présenté dans la figure 1. Les phrases sont alignées en trois (3) étapes :

i. Vectorisation de phrase : la première étape est la représentation de phrase. Chaque phrase dans les documents source (par exemple, Hausa) et cible (par exemple, anglais) est mappée dans un espace vectoriel partagé qui capture leurs caractéristiques sémantiques, en utilisant un modèle d'intégration de phrase multilingue pré-entraîné (intégration multilingue CoHere). Cela signifie qu'une phrase en haoussa et sa traduction correcte en anglais devraient être proches l'une de l'autre dans cet espace.

p03-01.png

Figure 1 : Flux de travail d'alignement de phrases

ii. Mesure de similarité : Pour chaque paire de phrases, la similarité cosinus est ensuite calculée. Cela mesure à quel point deux vecteurs sont proches en direction. La similarité cosinus est élevée (près de 1) si les phrases sont probablement des traductions les unes des autres.

iii. Récupération de traduction : Pour chaque vecteur de phrase source, l'algorithme de récupération (softmax inversé) recherche le vecteur de phrase cible le plus similaire en fonction de la similarité cosinus. C'est comme dire : « Pour cette phrase en haoussa, quelle phrase en anglais est la plus proche en signification selon leurs représentations vectorielles ? »

## 3.2 Modèle d'intégration multilingue CoHere

Le modèle de plongement multilingue CoHere de 768 dimensions a été développé pour prendre en charge un certain nombre de tâches, notamment la modération de contenu zero-shot interlingue, la recherche sémantique multilingue et la compilation des retours des clients, dans plus de 100 langues, y compris le haoussa. Ce modèle n'est accessible que via une API, qui nécessite une authentification avec une clé API. Cette clé d'API est disponible pour que les utilisateurs la génèrent sur leur site web<sup>1</sup>.

## 3.3 Algorithmes de récupération

Les algorithmes de récupération sont un composant clé des systèmes d'alignement automatique de phrases parallèles. Ils déterminent comment les phrases sémantiquement similaires à travers les langues sont identifiées dans un espace d'intégration partagé. Dans ce travail, nous comparons la récupération du voisin le plus proche standard avec notre récupération softmax inversée proposée, qui vise à améliorer la qualité d'alignement, en particulier dans des paramètres à faibles ressources et bruyants.

## 3.3.1 Récupération standard du plus proche voisin

La récupération du voisin le plus proche (NN) est l'une des méthodes les plus simples et les plus largement utilisées pour l'alignement des phrases. Pour chaque plongement de phrase source x<sub>i</sub>, la phrase cible y<sub>j</sub> la plus similaire est sélectionnée en fonction de la similarité cosinus :

p03-02.png

p03-03.png

Cette approche est efficace et facile à mettre en œuvre, ce qui en fait une ligne de base populaire dans les systèmes d'alignement multilingue. Cependant, elle présente des limitations notables. Dans les espaces de plongement de haute dimension, certaines phrases — souvent courtes ou génériques — ont tendance à apparaître trop similaires à beaucoup d'autres, un phénomène connu sous le nom de hubness. En conséquence, ces phrases "hub" sont fréquemment récupérées même lorsqu'elles ne sont pas de véritables traductions. De plus, la recherche est unidirectionnelle et ne tient pas compte de la normalisation de la similarité à travers l'ensemble de données.

## 3.3.2 Récupération inversée de Softmax

Pour remédier à ces problèmes, nous remplaçons la recherche du voisin le plus proche par la récupération Inverted Softmax (ISF) (Smith et al., 2017), une méthode probabiliste qui introduit une normalisation sur les embeddings sources. Cela aide à contrer l'effet de hubness et produit des alignements plus fiables. Étant donné un plongement source x<sub>i</sub> et un plongement cible y<sub>j</sub>, la probabilité que x<sub>i</sub> corresponde à y<sub>j</sub> est calculée comme :

où β est un paramètre de température qui détermine la pondération des similitudes. Contrairement à l'approche standard, ISF conditionne la phrase cible en normalisant sur tous les embeddings sources. Cela signifie qu'une phrase cible similaire à de nombreuses sources (un hub potentiel) reçoit des scores relatifs inférieurs, réduisant ainsi ses chances d'être mal aligné.

p03-04.png

## Avantages par rapport au voisin le plus proche

1. Réduit le hubness : ISF pénalise les cibles trop génériques qui semblent similaires à de nombreuses sources. 2. Améliore la précision : Il favorise les paires de phrases plus distinctives et contextuellement pertinentes. 3. Reste efficace : Malgré la normalisation ajoutée, ISF peut être mis en œuvre efficacement avec des opérations matricielles. Dans l'ensemble, la récupération softmax inversée fournit un mécanisme d'alignement plus équilibré et plus précis, particulièrement utile lorsque l'on travaille avec des données parallèles à faibles ressources ou bruitées.

## 4 Expérimentation

## 4.1 Jeux de données

## 4.1.1 Données analysées

Nous avons utilisé les 1 000 articles d'actualité les plus récents du site web Premium Times News<sup>2</sup><sup>3</sup> qui avaient été collectés en hausa et en anglais (Abdulmumin et al., 2023). Pour prétraiter ces données, nous avons séparé chaque document collecté en une liste de phrases à l'aide du tokeniseur de phrases du Natural Language Tool Kit (NLTK). Les fichiers cible et source ont ensuite été créés en combinant ces phrases. Après la tokenisation à l'aide du tokeniseur de mots de NLTK, nous avons supprimé les lignes vides et les phrases qui étaient soit plus courtes que cinq mots, soit plus longues que quatre-vingts mots. Le tableau 1 montre les statistiques des phrases récupérées.

## 4.1.2 MAFAND-MT

Nous évaluons les aligneurs proposés et de référence sur le jeu de données MAFAND-MT<sup>4</sup> (Adelani et al., 2022), un banc d'essai multilingue pour les tâches de traduction automatique et d'alignement en Afrique. L'ensemble de données contient des phrases parallèles de haute qualité couvrant plusieurs paires de langues africaines-anglaises, organisées professionnellement et nettoyées des nouvelles et des sources de domaine général. Dans ce travail, nous nous concentrons sur les sous-ensembles anglais-hausa et hausa-anglais. Chaque direction contient un texte parallèle divisé en sections de formation, de développement et de test, suivant le partitionnement officiel. La partie haoussa-anglais se compose de plusieurs dizaines de milliers de paires de phrases alignées, avec des ensembles de développement et de test généralement autour de 1-2K exemples chacun. Ce jeu de données offre un cadre d'évaluation réaliste pour l'alignement à faibles ressources en raison de la taille modérée du corpus, de la diversité linguistique et de la variation de domaine.

## 4.2 Mise en œuvre des alignements de phrases

Conformément à l'aligneur de référence par plus proche voisin (Abdulmumin et al., 2023), le script d'évaluation de vecmap<sup>5</sup> a été modifié pour formuler l'aligneur de phrases source-cible. Employant la récupération inversée de softmax, l'aligneur a été créé en utilisant le modèle de plongement multilingue CoHere pour transformer les phrases source et cible en un vecteur de 768 dimensions. L'API d'intégration CoHere, disponible gratuitement, impose une limite d'environ 6 000 conversions de phrases en intégrations par minute. Par conséquent, pour remédier à cette limitation, l'aligneur de phrases CoHere a été conçu pour faire une pause de 61 secondes après le traitement d'un lot de phrases source et cible. La taille du lot a été fixée à 2 000 (ou le nombre restant de phrases), englobant à la fois les phrases source et cible (totalisant 4 000) à chaque itération jusqu'à l'obtention d'incorporations pour chaque phrase. Pour préserver les intégrations générées pour une utilisation future potentielle, nous les sauvegardons dans un fichier et le téléchargeons chaque fois que l'intégration d'une phrase précédemment convertie est requise.

p04-01.png

Tableau 1 : Statistiques des phrases monolingues en haoussa et en anglais

## 4.3 Évaluation

Nous utilisons les ensembles de données MAFAND-MT (Adelani et al., 2022), qui fournissent des phrases cibles de référence, pour comparer les performances de l'aligneur softmax inversé proposé par rapport à l'aligneur du plus proche voisin existant. Cette configuration permet l'utilisation de la précision, du rappel et du score F1 pour mesurer objectivement la qualité des paires de phrases alignées. Pour l'évaluation, nous nous sommes concentrés sur le sous-ensemble anglais-hausa des ensembles d'entraînement, de développement et de test de MAFAND-MT. De plus, nous avons utilisé les données d'entraînement étiquetées de MAFAND-MT pour entraîner des modèles de traduction automatique de manière semi-supervisée, en incorporant les phrases extraites alignées automatiquement. Plus précisément, nous avons effectué un réglage fin d'un point de contrôle publiquement disponible du modèle séquence à séquence M2M-100<sup>6</sup> sur l'ensemble de développement de MAFAND-MT. L'architecture de transformateur M2M-100 a été conçue pour permettre une traduction directe entre 100 langues sans nécessiter l'anglais comme langue intermédiaire. Après l'entraînement, la performance du modèle a été évaluée à l'aide de la métrique sacreBLEU<sup>7</sup> sur l'ensemble de test de MAFAND-MT.

## 5 Résultats et discussion

## 5.1 Aligneurs de phrases

Comme le montre le Tableau 2, l'aligneur de phrases proposé surpasse la méthode existante sur tous les jeux de données et les métriques d'évaluation. Notamment, il réalise des gains substantiels en précision (par exemple, 74,9% vs. 46,8% sur Dev) et en rappel (par exemple, 80,5% vs. 55,4% sur Dev), conduisant à des scores F1 constamment plus élevés. Ces améliorations indiquent l'efficacité de la méthode proposée pour récupérer des paires de phrases parallèles plus précises et plus complètes, améliorant ainsi la qualité globale de l'alignement.

p05-01.png

Tableau 2 : Comparaison des performances des aligneurs de phrases existants et proposés sur le jeu de données Mafand en termes de précision (P), de rappel (R) et de score F1 (%). Les valeurs en gras indiquent une meilleure performance.

## 5.2 Traduction automatique

Le tableau 3 présente les performances des modèles qui ont été entraînés pour les directions de traduction de l'anglais au hausa et du hausa à l'anglais. Dans les deux directions, il est évident que les phrases alignées par aligner proposées sont plus avantageuses pour les modèles de traduction que les phrases alignées par aligner existantes, avec une augmentation de 0,8 point bleu dans la traduction anglais-hausa, et de 1,4 point bleu dans la traduction hausa-anglais.

p05-02.png

Tableau 3 : Scores BLEU des modèles de traduction entraînés sur des données générées par les aligneurs de phrases existants et proposés.

## Limites

Dans cette étude, nous avons proposé une méthode d'alignement de phrases améliorée pour les langues peu dotées en ressources, exploitant les embeddings multilingues de CoHere et la récupération par softmax inversé. L'aligneur proposé a constamment surpassé la méthode existante en termes de précision, de rappel et de score F1 dans tous les ensembles de données, démontrant une performance robuste et équilibrée. Il s'est avéré plus efficace dans l'identification de phrases parallèles précises, ce qui s'est traduit par des scores BLEU améliorés dans les tâches de traduction automatique anglais-hausa et hausa-anglais. Ces résultats mettent en évidence l'importance des stratégies de récupération dans la qualité de l'alignement des phrases. Les travaux futurs exploreront l'extension de cette technique à d'autres langues africaines à faibles ressources pour soutenir des efforts de TALN multilingues plus larges.

## Notes

1 https://dashboard.cohere.com/api-keys

2 https://www.premiumtimesng.com/

3 https://hausa.premiumtimesng.com/

4 https://github.com/masakhane-io/lafand-mt

5 https://github.com/artetxem/vecmap

6 https://huggingface.co/docs/transformers/model_doc/m2m_100

7 https://huggingface.co/spaces/evaluate-metric/sacrebleu

## Références

Idris Abdulmumin, Auwal Abubakar Khalid, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Lukman Jibril Aliyu, Babangida Sani, Bala Mairiga Abduljalil, and Sani Ahmad Hassan. 2023. Leveraging closed-access multilingual embedding for automatic sentence alignment in low resource languages. arXiv preprint arXiv:2311.12179.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. Preprint, arXiv:2205.02022.

Maha Jarallah Althobaiti. 2021. A simple yet robust algorithm for automatic extraction of parallel sentences: A case study on arabic-english wikipedia articles. IEEE Access, 10:401-420.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the association for computational linguistics, 7:597-610.

Peter F Brown, Stephen A Della Pietra, Vincent J Della Pietra, and Robert L Mercer. 1993. The mathematics of statistical machine translation: Parameter estimation. Computational linguistics, 19(2):263-311.

Peter F Brown, Jennifer C Lai, and Robert L Mercer. 1991. Aligning sentences in parallel corpora. In 29th annual meeting of the association for computational linguistics, pages 169-176.

Rémi Cardon and Natalia Grabar. 2019. Parallel sentence retrieval from comparable corpora for biomedical text simplification. In Proceedings of the International Conference on Recent Advances in Natural Language Processing (RANLP 2019), pages 168-177.

Boxing Chen and Limin Du. 2003. Preparatory work on automatic extraction of bilingual multi-word units from parallel corpora. In International Journal of Computational Linguistics & Chinese Language Processing, Volume 8, Number 2, August 2003, pages 77-92.

Stanley F Chen. 1993. Aligning sentences in bilingual corpora using lexical information. In 31st Annual Meeting of the Association for Computational Linguistics, pages 9-16.

Everlyn Asiko Chimoto and Bruce A Bassett. 2022. Very low resource sentence alignment: Luhya and swahili. arXiv preprint arXiv:2211.00046.

Katsuki Chousa, Masaaki Nagata, and Masaaki Nishino. 2020. Spanalign: Sentence alignment method based on cross-language span prediction and ilp. In Proceedings of the 28th International Conference on Computational Linguistics, pages 4750-4761.

Kenneth Church. 1993. Char_align: A program for aligning parallel texts at the character level. In 31st Annual Meeting of the Association for Computational Linguistics, pages 1-8.

Yonggang Deng and Bill Byrne. 2006. Mttk: An alignment toolkit for statistical machine translation. In Proceedings of the Human Language Technology Conference of the NAACL, Companion Volume: Demonstrations, pages 265-268.

Georgiana Dinu, Angeliki Lazaridou, and Marco Baroni. 2015. Improving zero-shot learning by mitigating the hubness problem. Preprint, arXiv:1412.6568.

Aloka Fernando, Surangika Ranathunga, Dilan Sachintha, Lakmali Piyarathna, and Charith Rajitha. 2023. Exploiting bilingual lexicons to improve multilingual embedding-based document and sentence alignment for low-resource languages. Knowledge and Information Systems, 65(2):571-612.

Pascale Fung and Kathleen McKeown. 1994. Aligning noisy parallel corpora across language groups: Word pair feature matching by dynamic time warping. arXiv preprint cmp-lg/9409011.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673-732.

Riyafa Abdul Hameed, Nadeeshani Pathirennehelage, Anusha Ihalapathirana, Maryam Ziyad Mohamed, Surangika Ranathunga, Sanath Jayasena, Gihan Dias, and Sandareka Fernando. 2016. Automatic creation of a sentence aligned sinhala-tamil parallel corpus. In Proceedings of the 6th Workshop on South and Southeast Asian Natural Language Processing (WSSANLP2016), pages 124-132.

Kevin Heffernan, OnurÇelebi, and Holger Schwenk. 2022. Bitext mining using distilled sentence representations for low-resource languages. Preprint, arXiv:2205.12654.

Rafał Jaworski, Sanja Seljan, and Ivan Dun d̄er. 2023. Four million segments and counting: Building an english-croatian parallel corpus through crowdsourcing using a novel gamification-based platform. Information, 14(4):226.

Max Kaufmann. 2012. Jmaxalign: A maximum entropy parallel sentence alignment tool. In Proceedings of COLING 2012: Demonstration papers, pages 277-288.

Martin Kay and Martin Roscheisen. 1993. Texttranslation alignment. Computational linguistics, 19(1):121-142.

Wang Ling, Luis Marujo, Chris Dyer, Alan W Black, and Isabel Trancoso. 2016. Mining parallel corpora from sina weibo and twitter. Computational linguistics, 42(2):307-343.

Xiaoyi Ma. 2006. Champollion: A robust parallel text sentence aligner. In LREC, pages 489-492.

Kirsty Macdonald. 2001. Improving automatic alignment for translation memory creation. In Proceedings of Translating and the Computer 23.

Aibek Makazhanov, Bagdat Myrzakhmetov, and Zhenisbek Assylbekov. 2018. Manual vs automatic bitext extraction. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018).

Anthony M McEnery, Michael P Oakes, and Roger G Garside. 1994. The use of approximate string matching techniques in the alignment of sentences in parallel corpora. In Proceedings of the Second International Conference on Machine Translation: Ten years on.

I Dan Melamed. 2001. Empirical methods for exploiting parallel texts. MIT press.

Kumiko Ohmori and Masanobu Higashida. 1999. Extracting bilingual collocations from non-aligned parallel corpora. In Proceedings of the 8th Conference on Theoretical and Methodological Issues in Machine Translation of Natural Languages.

Gustavo Paetzold, Fernando Alva-Manchego, and Lucia Specia. 2017. Massalign: Alignment and annotation of comparable documents. In Proceedings of the IJCNLP 2017, System Demonstrations, pages 1-4.

Harris Papageorgiou, Lambros Cranias, and Stelios Piperidis. 1994. Automatic alignment in parallel corpora. In 32nd Annual Meeting of the Association for Computational Linguistics, pages 334-336.

Philip Resnik and Noah A Smith. 2003. The web as a parallel corpus. Computational Linguistics, 29(3):349-380.

Jason Riesa and Daniel Marcu. 2012. Automatic parallel fragment extraction from noisy data. In Proceedings of the 2012 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 538-542.

Nasredine Semmar and Christian Fluhr. 2007. Arabic to french sentence alignment: Exploration of a cross-language information retrieval approach. In Proceedings of the 2007 Workshop on Computational Approaches to Semitic Languages: Common Issues and Resources, pages 73-80.

Edoardo Signoroni and Pavel Rychlỳ. 2023. Evaluating sentence alignment methods in a low-resource setting: an english-yorùbá study case. In Proceedings of the The Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 123-129.

Samuel L. Smith, David H. P. Turban, Steven Hamblin, and Nils Y. Hammerla. 2017. Offline bilingual word vectors, orthogonal transformations and the inverted softmax. Preprint, arXiv:1702.03859.

Regina Stodden and Laura Kallmeyer. 2022. Ts-anno: an annotation tool to build, annotate and evaluate text simplification corpora. In Proceedings of the 60th annual meeting of the association for computational linguistics: system demonstrations, pages 145-155.

Brian Thompson and Philipp Koehn. 2019. Vecalign: Improved sentence alignment in linear time and space. In Proceedings of the 2019 conference on empirical methods in natural language processing and the 9th international joint conference on natural language processing (EMNLP-IJCNLP), pages 1342-1348.

Dániel Varga, Péter Halácsy, András Kornai, Viktor Nagy, László Németh, and Viktor Trón. 2007. Parallel corpora for medium density languages. Amsterdam Studies In The Theory And History Of Linguistic Science Series 4,292:247.

Martin Volk, Torsten Marek, and Yvonne Samuelsson. 2008. Human judgements in parallel treebank alignment.

Tariq Yousef, Chiara Palladino, David J Wright, and Monica Berti. 2022. Automatic translation alignment for ancient greek and latin. In Proceedings of the Second Workshop on Language Technologies for Historical and Ancient Languages, pages 101-107.

Shiyu Zhao, Xiaopu Li, Minghui Wu, and Jie Hao. 2021. The mininglamp machine translation system for wmt21. In Proceedings of the Sixth Conference on Machine Translation, pages 260-264.
