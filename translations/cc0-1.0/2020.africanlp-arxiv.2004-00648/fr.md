> Machine translation (fr) of "Igbo-English Machine Translation: An Evaluation Benchmark" by Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, Mark Hepple, https://arxiv.org/abs/2004.00648, licensed Creative Commons CC0 1.0 Universal (Public Domain Dedication) (https://creativecommons.org/publicdomain/zero/1.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TRADUCTION AUTOMATIQUE IGBO-ANGLAIS : UN BENCHMARK D’ÉVALUATION

Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, Mark Hepple

**Affiliations**  
I. Ezeani, P. Rayson  
Lancaster University,  
Lancaster, UK  
I. Onyenwe, C. Uchechukwu  
Nnamdi Azikiwe University,  
Awka, Nigeria  
Mark Hepple  
Sheffield University,  
Sheffield, UK

## 1 INTRODUCTION

Bien que les chercheurs repoussent les limites et améliorent les capacités des outils et des méthodes de TAL, les travaux sur les langues africaines sont à la traîne. Beaucoup d'attention est portée sur les langues bien dotées en ressources telles que l'anglais, le japonais, l'allemand, le français, le russe, le mandarin chinois, etc. Plus de 97 % des 7000 langues du monde, y compris les langues africaines, sont faibles en ressources pour le TAL, c'est-à-dire qu'elles ont peu ou pas de données, d'outils et de techniques pour la recherche en TAL. Par exemple, seulement 5 des 2965 (0,19 %) auteurs d'articles complets dans l'ACL Anthology extraits des 5 principales conférences de 2018 (ACL, NAACL, EMNLP, COLING et CoNLL) sont affiliés à des institutions africaines.

Dans ce travail, nous discutons de notre effort vers la construction d'un ensemble de données de référence d'évaluation standard pour les tâches de traduction automatique Igbo-anglais. L'Igbo est l'une des 3 principales langues nigérianes parlées par plus de 50 millions de personnes dans le monde, dont 50 % se trouvent dans le sud-est du Nigeria. L'Igbo est une langue peu dotée en ressources malgré certains efforts pour développer l'IgboNLP tels que l'étiquetage morpho-syntaxique : Onyenwe et al. (2014), Onyenwe et al. (2019) ; et la restauration des diacritiques : Ezeani et al. (2016), Ezeani et al. (2018).

Bien qu’il existe des sources existantes pour la collecte de données monolingues et parallèles en igbo, telles que le projet OPUS (Tiedemann (2012)) ou JW.ORG, elles présentent certaines limites. Le projet OPUS est une bonne source de données d'entraînement, mais, comme il n'y a pas de validation humaine, il peut ne pas être bon comme référence d'évaluation. Les contenus de JW.ORG, en revanche, sont générés par des humains et de bonne qualité, mais le genre est souvent biaisé vers des contextes religieux et donc peut ne pas être bon pour construire un modèle généralisable.

Ce projet se concentre sur la création et la publication d'un jeu de données de banc d'essai d'évaluation standard pour la recherche en traduction automatique igbo-anglais pour la communauté de recherche en TAL. Ce projet vise à construire, maintenir et partager publiquement un ensemble de données de référence standard pour la recherche en traduction automatique Igbo-Anglais. Il y a trois objectifs clés:

1. Créez un minimum de 10 000 paires de phrases de qualité humaine en anglais-igbo, principalement issues du domaine de l'actualité

2. Assembler et nettoyer un minimum de 100 000 phrases monolingues en igbo, principalement issues du domaine de l'actualité, en tant que données monolingues complémentaires pour l'entraînement de modèles de TA.

3. Divulguer l'ensemble de données à la communauté des chercheurs, le présenter lors d'une conférence et publier un article de revue décrivant en détail les procédés utilisés.

## 2 MÉTHODES

Pour atteindre les objectifs ci-dessus, la tâche a été répartie dans les phases suivantes:

## Phase 1: Collecte et prétraitement des données brutes:

Cette phase vise à produire des phrases nettoyées et pré-traitées, au minimum 10 000 : 5 000 en anglais et 5 000 en igbo. Il a impliqué la collecte, le nettoyage et le pré-traitement (normalisation, restauration des signes diacritiques, correction orthographique, etc.) de phrases en igbo et en anglais à partir de textes électroniques librement disponibles (par exemple Wikipedia, CommonCrawl, documents gouvernementaux locaux, stations de télévision / radio locales, etc.).

## Phase 2: Traduction et correction

Dans cette phase, les 10 000 paires de phrases sont créées par traduction et correction manuelle. Les principales tâches comprennent :

1. Traduire des phrases anglaises en igbo (EN-IG)

2. Traduire des phrases en igbo vers l'anglais (IG-EN)

3. Correction des traductions

5 locuteurs igbos ont été engagés pour les traductions bidirectionnelles, tandis que 3 autres locuteurs igbos, dont un linguiste igbo, aident aux corrections en cours. Des morceaux (≈ 250 chacun) de phrases sont donnés à chaque traducteur dans chaque direction (c'est-à-dire IG-EN et EN-IG). Au moment de la soumission, nous avons 11 584 paires de phrases comme détaillé dans le Tableau 1, tandis que la répartition des données parallèles en ensembles de développement, de texte et de test caché est présentée dans le Tableau 2.

Tableau 1 : Répartition des données parallèles de l'évaluation de référence

p02-01.png

Tableau 2 : Répartitions des données parallèles d'évaluation de référence

p02-02.png

## Phase 3 : Vérifications manuelles et accord entre traducteurs

Cette phase est actuellement en cours et consiste à vérifier et à corriger manuellement les 10 000 paires de phrases traduites. Il s’agit de s’assurer que les traductions sont conformes à l’usage communicatif contemporain des langues. Notre approche jusqu'à présent est simpliste, c'est-à-dire qu'elle cherche à établir un accord absolu entre les traducteurs. Nous savons que cela pourrait exagérer l’accord (Lommel et al., 2014), mais nous croyons que cela améliorera la qualité de la traduction. Plus de travail sera effectué dans ce domaine à l'avenir.

## Phase 4: Collecte et pré-traitement des phrases en igbo monolingue

L'objectif ici est de collecter et nettoyer un minimum de 100 000 phrases monolingues en igbo. le processus de nettoyage implique la normalisation, la restauration des diacritiques, la correction orthographique à partir de sources librement disponibles (actualités, documents gouvernementaux, littérature igbo, chaînes de télévision/radio locales, etc).

Une grande partie des données est recueillie à partir du contenu Igbo des Témoins de Jéhovah. Bien que nous ayons inclus la Bible, les contenus plus contemporains (livres et magazines, par exemple Teta! (Réveillez-vous!), Ulo Nche! (WatchTower) ont été l'objectif principal. En outre, nous avons obtenu des contenus de BBC-Igbo et IgboRadio (https://www.bbc.com/igbo) ainsi que des œuvres littéraires Igbo (Eze Goes To School et Mmadu Ka A Na-Aria de Chuma Okeke). Cette phase est toujours en cours, mais nous avons jusqu'à présent recueilli et nettoyé ≈ 380k phrases Igbo comme détaillé dans le tableau 3. Il est important de souligner que nous avons également collecté des données dans d'autres formats (par exemple, audio, textes non électroniques) auprès de médias locaux que nous espérons également transcrire et inclure dans notre collection.

Tableau 3 : Sources de données et décomptes

p03-01.png

## 3 ACCÈS AUX DONNÉES

Toutes les données générées comme décrit ci-dessus sont disponibles sous la licence Creative Commons de ce dépôt GitHub et seront régulièrement mises à jour.

## 4 CONCLUSION

Ce travail présente un projet en cours de construction d'un ensemble de données d'évaluation de référence pour le projet de traduction automatique Igbo-Anglais. Nous espérons que l'ensemble de données publié sera utile pour comparer de manière équitable et plus fiable les performances des modèles construits pour les traductions IG-EN.

Nos efforts pour augmenter le nombre de paires de phrases ainsi qu'améliorer la qualité des traductions se poursuivront et seront publiés au fur et à mesure de nos progrès. En plus de mettre le jeu de données à la disposition de la communauté de recherche, nos plans pour les travaux futurs incluent la construction et la comparaison de divers modèles de traduction automatique basés sur les méthodes de pointe actuelles. Cela sera suivi d'une analyse approfondie de leurs performances.

## REMERCIEMENTS

Les auteurs souhaitent reconnaître et remercier Facebook AI Research (Facebook AI) pour le financement de ce projet. Notre immense gratitude s'adresse également à MarcAurelio Ranzato et Francisco Guzmán pour avoir initié, facilité le financement et nous avoir fourni de nombreuses idées techniques.

## Notes

1 https://www.aclweb.org/anthology/

2 Source : http://www.marekrei.com/blog/geographic-diversity-of-nlp-conferences/

3 Igbo : https://en.wikipedia.org/wiki/Igbo_language

4 Source : https://www.jw.org/ig/

5 https://www.bbc.com/igbo/

6 https://bit.ly/2vdGvKN

7 https://github.com/IgnatiusEzeani/IGBONLP/tree/master/ig_en_mt

## RÉFÉRENCES

Ignatius Ezeani, Mark Hepple, and Ikechukwu Onyenwe. Automatic restoration of diacritics for igbo language. In International Conference on Text, Speech, and Dialogue, pp. 198–205. Springer, 2016.

Ignatius Ezeani, Ikechukwu Onyenwe, and Mark Hepple. Transferred embeddings for igbo similarity, analogy, and diacritic restoration tasks. In Proceedings of the Third Workshop on Semantic Deep Learning, pp. 30–38, 2018.

Arle Lommel, Maja Popovic, and Aljoscha Burchardt. Assessing inter-annotator agreement for translation error annotation. In MTE: Workshop on Automatic and Manual Metrics for Operational Translation Evaluation, 2014.

Ikechukwu Onyenwe, Chinedu Uchechukwu, and Mark Hepple. Part-of-speech tagset and corpus development for igbo, an african language. In Proceedings of LAW VIII-The 8th Linguistic Annotation Workshop, pp. 93–98, 2014.

Ikechukwu E Onyenwe, Mark Hepple, Uchechukwu Chinedu, and Ignatius Ezeani. Toward an effective igbo part-of-speech tagger. ACM Transactions on Asian and Low-Resource Language Information Processing (TALLIP), 18(4):1–26, 2019.

Jörg Tiedemann. Parallel data, tools and interfaces in opus. In Nicoletta Calzolari (Conference Chair), Khalid Choukri, Thierry Declerck, Mehmet Ugur Dogan, Bente Maegaard, Joseph Mariani, Jan Odijk, and Stelios Piperidis (eds.), Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12), Istanbul, Turkey, may 2012. European Language Resources Association (ELRA). ISBN 978-2-9517408-7-7.
