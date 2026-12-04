> Machine translation (fr) of "TangaleNLP: Building Po Tangle to English Parallel Corpora and Machine Translation of the Tangle (Tangale) Language" by Gideon George, Olubayo Adekanmbi, Anthony Soronnadi, Amina Sambo, Olufunke Vincent, Nebath Tanglang, https://openreview.net/forum?id=xLNUQTWsS7, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TANGALENLP : CONSTRUCTION DE CORPUS PARALLÈLES PO DE TANGLE À L'ANGLAIS ET TRADUCTION AUTOMATIQUE DE LA LANGUE TANGLE (TANGALE)

Gideon George, Olubayo Adekanmbi, Anthony Soronnadi, Amina Sambo, Olufunke Vincent, Nebath Tanglang

**Affiliations**  
Gideon George1,2, Olubayo Adekanmbi1, Anthony Soronnadi1, Amina Sambo2, Olufunke  
Vincent2, and Nebath Tanglang2  
1Data Science Nigeria (DSN)  
2Africa Centre of Excellence on Technology Enhanced Learning (ACETEL)

## RÉSUMÉ

Dans un monde connecté numériquement, les barrières linguistiques réduisent au silence des millions de personnes, laissant des communautés comme Tangle (Tangale) avec un accès limité à l'information et aux opportunités en ligne, et leur riche héritage s'estompe. Cette recherche offre l'espoir que le traitement du langage naturel et la traduction automatique peuvent combler ce fossé. Nos efforts vont au-delà de Po Tangle. Nous ouvrons la voie à des systèmes similaires dans d'autres langues africaines et promouvons un espace numérique plus diversifié. Nous avons créé avec succès un système de traduction automatique Po Tangle-anglais utilisant l'IA de pointe en affinant le modèle M2M100 pré-entraîné à l'aide de 1150 phrases parallèles de l'ensemble de données et obtenu des résultats montrant que le système fonctionne et produit des traductions. Le système atteint un score d'évaluation BLEU de 6,7604 et un score de prédiction BLEU de 6,0101. Cela indique le potentiel pour des traductions fluides avec des données plus substantielles. En construisant un corpus parallèle avec des locuteurs natifs pour garantir l'authenticité culturelle, nous découvrons bien plus que de simples chiffres. Cela permet aux communautés de prendre le contrôle, de favoriser le développement socio-économique et de préserver le patrimoine linguistique. Nos recherches ont un impact sous la forme d'interventions plus ciblées, d'une meilleure éducation et de communautés en ligne plus dynamiques. Il ouvre la voie à un avenir où chaque voix est entendue et célébrée, quelle que soit la langue. Il s'agit d'un mouvement vers l'inclusion et l'égalité, nous brisons les barrières linguistiques, célébrons la symphonie des voix humaines et veillons à ce qu'aucune communauté ne soit laissée pour compte à l'ère numérique.

## 1 INTRODUCTION

Le multilinguisme n'est pas seulement une réalité linguistique, mais aussi une question de droits fondamentaux dans un monde de plus en plus numérique. Selon Ethnologue (a), il y a 7 164 langues dans le monde, dont environ 3 000 sont africaines. Le Nigeria seul compte environ 525 langues. De nombreuses langues, comme le Tangale, sont soit négligées, soit insuffisamment desservies par la communauté du traitement automatique des langues, malgré cette riche diversité linguistique. Ethnologue (b) Tangale est une langue autochtone en danger de disparition au Nigeria et appartient à la famille de langues afro-asiatiques. C'est la première langue de tous les adultes dans la communauté ethnique, mais tous les jeunes ne la parlent pas et on ne sait pas qu'elle est enseignée dans les écoles. Avec un accès limité aux informations essentielles et aux ressources en ligne, ces communautés linguistiques risquent l'isolement culturel et l'exclusion des avantages de l'ère numérique. Orife (2020) a soutenu que de nombreuses langues nigérianes ont connu un déclin de statut par rapport à l'anglais et au pidgin nigérian. Cela a conduit à des inégalités d'accès à l'information et à l'engagement social. Un moyen prometteur de préserver les langues menacées et de promouvoir l'inclusion économique et sociale est l'avènement de la traduction automatique. Dans cet article, nous présentons une approche de traduction automatique pour la paire de langues Po Tangle-English. Cette approche pourrait ouvrir la voie à la numérisation de ces langues au Nigeria et en Afrique en général.

Tangle (Tangale) est une langue de la région tchadienne occidentale du Nigeria. La grande majorité des locuteurs natifs vivent dans les zones de gouvernement local d'Akko, Billiri, Kaltungo et Shongom de l'État de Gombe, dans la région du nord-est du pays. Billiri/Akko appartient aux communautés Tangale occidentales, tandis que Kaltungo/Shongom appartient aux communautés Tangale orientales. Bien que les locuteurs de la langue soient moins d'un million, elle possède une identité linguistique unique et un patrimoine culturel fort. Dans l'espace numérique, cependant, la langue a très peu de présence. C'est un obstacle pour accéder à des informations vitales et à des supports d'apprentissage. Cela entrave le progrès et la facilitation de la communication dans l'éducation, la santé et les entreprises en ligne, et cela contribue également à la perpétuation des inégalités économiques et sociales.

Animé par un engagement en faveur de l'inclusion linguistique et de l'équité culturelle, ce travail de recherche vise à donner du pouvoir aux locuteurs du Po Tangle (langue Tangale). Un corpus parallèle Po Tangle-English sera créé. Ce sera une ressource fondamentale pour l'entraînement d'un système de traduction automatique robuste. En exploitant la puissance des modèles d'IA générative adaptés aux langues africaines, ce système comblera le fossé de communication entre le Po Tangle et l'Anglais. Il garantira que les communautés Tangale continuent de pouvoir accéder à la richesse d'informations disponible dans le monde numérique.

## 1.1 LE CONTEXTE HISTORIQUE ET CULTUREL DE LA LANGUE TANGLE

Un examen de l'orthographe et des caractéristiques linguistiques de la langue Tangle, tel qu'étudié par Tadi & Zakayo (2008b) sur l'orthographe Po Tangle, révèle une histoire profonde d'influence coloniale et d'identité culturelle. Le terme «tangle» lui-même a été imposé par les colonialistes et les missionnaires britanniques comme une étiquette pour différencier les communautés Tangale orientales et occidentales. C'était un terme controversé, en particulier parmi les habitants de Kaltungo et Shongom, qui l'ont rejeté et ont réaffirmé leur identité en changeant le titre de leur livre de cantiques chrétiens. Le préfixe 'Po', comme dans 'Po Tangle', qui est utilisé pour désigner la langue, est central à l'identité de Tangle. Cet indicateur linguistique est un reflet d'une résistance culturelle plus large à la catégorisation externe.

La revue met en évidence le fait que le problème avec le nom de la langue, tel qu'énoncé par les Britanniques et les missionnaires, concerne uniquement le mot 'Po', et non 'Po Tangle'. Cela s'explique par le fait que même avant l'arrivée des Britanniques et des missionnaires, les locuteurs s'appelaient eux-mêmes et leur langue Tangle. Il est également important de noter que le nom bien connu 'Tangale', désignant ce groupe de locuteurs, était une aberration des Hausas. De plus, 'Pok' signifie bouche en Tangle, ce qui est utilisé pour désigner la langue, donc 'Po Tangle' peut être compris comme la langue de Tangle. L'omission de 'k' est due à l'élision riche dans la forme parlée du Tangle.

Faisant partie du groupe Bole-Tangale des langues tchadiennes, le tangle présente des différences dialectales significatives, en particulier dans le vocabulaire et la phonologie, qui mettent au défi la compréhension mutuelle, en particulier entre les locuteurs Kaltungo/Shongom et Billiri/Akko. Cependant, la socialisation accrue et l'interaction entre les clans réduisent progressivement ces différences.

Il existe de nombreux dialectes au sein du Tangle. Ceux-ci comprennent Tangaltong, Kalmai, Banganje, Tanglang, Tal et Todi. Malgré ces variations, le dialecte Tangaltong a été stratégiquement choisi pour l'orthographe en raison de son importance à Billiri, le centre nerveux des locuteurs du Tangle. L'orthographe du langage Tangle a évolué d'un alphabet initial de 25 lettres à l'actuel système de 21 lettres. Ce système est commun à tous les dialectes du Tangle dans les zones de gouvernement local de Billiri et Akko.

Il y a neuf sons de voyelles et vingt-huit sons de consonnes dans ce système.

Elisions et diphtongues ajoutent à la complexité de la structure phonologique de la langue. Elles révèlent sa richesse et sa complexité. Les sons labialisés contribuent davantage à ses caractéristiques phonétiques uniques et renforcent sa distinctivité au sein de la famille des langues tchadiques.

Outre l'orthographe de la langue, le Dictionnaire et Vocabulaire Po Tangle-Anglais, une publication du Comité Po-Tangle, est également instrumental dans les traductions des phrases parallèles lors de l'élaboration du jeu de données pour cette tâche de traduction automatique, qui est rédigé par Tadi & Zakayo (2008a). Cela prouve qu'il existe une collection de corpus en Tangle.

La langue Tangle est plus qu'un moyen de communication. C’est un témoignage de résilience culturelle et d’identité. Bien que ses caractéristiques orthographiques et linguistiques soient diverses et complexes, elles reflètent aussi un attachement profondément enraciné au patrimoine et à la communauté.

L'objectif est d'aller au-delà du simple progrès de la technologie. Nous envisageons un avenir dans lequel les utilisateurs de Tangle pourront naviguer sans effort dans le paysage numérique, s'engager avec l'actualité, participer aux débats en ligne et avoir accès à des produits et informations essentiels, innovants et de pointe dans leur langue maternelle. Ce système de traduction automatique a le potentiel d’habiliter la communauté Tangale, de promouvoir les opportunités économiques et de contribuer à un espace numérique plus diversifié et équitable en favorisant l’inclusion linguistique et la préservation culturelle des langues africaines.

## 2 CONTEXTE ET TRAVAUX CONNEXES

La scène linguistique africaine est riche d'une multitude de langues diverses, chacune portant un message culturel unique. Cependant, beaucoup entravent la communication en raison du manque de systèmes de traduction automatique (MT) robustes. Dans cette revue, nous faisons des efforts considérables pour nous appuyer sur l'abondante recherche qui a été façonnée par les efforts passés.

Nous pouvons imaginer un avenir où les locuteurs du tangale pourront naviguer dans le monde numérique sans difficulté, en exploitant des produits technologiques émergents comme la MT précise et culturellement sensible. Ce rêve s'inscrit dans la lignée des travaux novateurs d'Adelani et al. (2022), qui ont démontré le potentiel des modèles pré-entraînés pour les traductions d'actualités en Afrique. Nous sommes inspirés par leur accent mis sur le réglage fin avec une quantité limitée de données de haute qualité, une technique cruciale pour les langues pauvres en ressources telles que Po Tangle.

Tout comme différents joueurs sont nécessaires pour une équipe, MT prospère sur la participation de la communauté locale. En soulignant le rôle vital des efforts collaboratifs et des corpus parallèles plus importants, Nekoto et al. (2022) défendent cette vision. Leur travail constitue la base de notre engagement à impliquer des personnes de la communauté Tangale dans la construction des corpus parallèles et dans la conception et la maintenance du système de traduction automatique.

En plus de l’exactitude, la question de la sensibilité culturelle est également de la plus haute importance. Les travaux récents de Vegi et al. (2022) sur ANVITA-African, un système de MT neural multilingue spécialement conçu pour les langues africaines, nous encouragent à étudier des moyens similaires de rendre la traduction de Po Tangle plus efficace dans son contexte linguistique diversifié.

La réalité difficile des langues telles que le Nko, mise en évidence par Doumbouya et al. (2023), souligne davantage l'urgence de notre mission. Leur étude de la traduction assistée par logiciel nous rappelle les défis posés par les corpus limités. Il nous incite à rechercher des solutions créatives pour le projet TangaleNLP.

Nwafor & Andy (2022) appellent à une plus grande implication dans la recherche sur la traduction automatique dans les langues africaines, ce qui nous rejoint entièrement. Par conséquent, nous considérons ce système de traduction automatique non seulement comme un triomphe technologique, mais aussi comme un outil permettant de combler les lacunes en matière de communication et de développement socio-économique en Afrique.

La clé du progrès est en effet la standardisation. Le travail de Reid et al. (2021) pour établir AFROMT comme un benchmark pour les langues africaines, et celui d'Ezeani et al. (2020) pour créer des outils d'évaluation pour l'Igbo, nous encourage à travailler vers le développement d'un cadre robuste pour TangaleNLP MT.

Le pouvoir des initiatives communautaires est immense. L'efficacité des efforts locaux pour créer des ressources pour les langues sous-dotées est démontrée par Akera et al. (2022). Leur forte insistance sur les applications pratiques et les ensembles de données ouverts est cohérente avec notre vision de rendre ce système de traduction automatique disponible et d'autonomiser la communauté Tangle.

Il y a de l'espoir, même pour les langues extrêmement pauvres en ressources. Tapo et al. (2020) ont démontré cela dans leur étude de cas sur le bambara, fournissant quelques informations précieuses sur la manière de gérer les données limitées et d'atteindre une qualité de traduction acceptable. Leur travail alimente notre optimisme pour TangaleNLP MT.

Orife et al. (2020) ont montré que MASAKHANE est un excellent exemple d'action collective, rassemblant des chercheurs pour relever les défis de la rareté des ressources et de l'acceptation des langues africaines. Nous nous joignons à eux pour croire que la collaboration est la clé pour libérer le potentiel transformable de la MT pour Tangle et au-delà.

La recherche innovante et collaborative de Nekoto et al. (2020) ouvre la voie au développement inclusif et durable de la traduction automatique. Grâce à leur engagement en faveur de l'évaluation humaine et à l'implication des agents locaux, nous sommes encouragés à privilégier la sensibilité culturelle et les pratiques éthiques à chaque étape de notre parcours.

Enfin, les progrès d’Ogueji & Ahia (2019) en MT non supervisé pour l’anglais pidgin ouest-africain nous fournissent des informations précieuses. Leurs travaux démontrent le potentiel de la MT pour combler les fossés linguistiques et promouvoir la compréhension interculturelle.

Cette recherche reflète un rêve commun : un monde où les barrières linguistiques tombent et sont remplacées par des ponts de compréhension. En suivant ces pistes, nous nous lançons dans la construction d'un système TangaleNLP MT robuste et culturellement sensible, ouvrant la voie à la communication, au partage des connaissances et à la préservation culturelle. Le voyage ne fait que commencer. Mais avec les leçons apprises des efforts passés et le soutien indéfectible de Data Science Nigeria (DSN) et du Centre d'Excellence Africain pour l'Apprentissage Amélioré par la Technologie (ACETEL), nous croyons que ce rêve ne peut pas seulement devenir une réalité mais est déjà en attente de manifestation imminente.

## 3 MÉTHODOLOGIE

## 3.1 PRÉ-ENTRAÎNEMENT ET JEU DE DONNÉES

Nous avons adopté une approche d'apprentissage par transfert en affinant un modèle M2M100 pré-entraîné (Facebook/m2m100 418M), en exploitant ses riches connaissances linguistiques pour améliorer les performances de traduction de Po Tangle.

Nous avons traduit 711 phrases à partir du jeu de données Flores200 Dev Benchmark. Cet ensemble de données contient 979 phrases originales. Par conséquent, nous avons ajouté 62 phrases de l'ensemble de données FloresDevTest et 377 phrases des ensembles de données Daily Trust Dev pour obtenir 1150 phrases traduites de l'anglais en Po Tangle, qui est divisé en 80% de l'ensemble d'entraînement et 10% chacun pour les ensembles Dev et Test.

## 3.2 FORMATION DU MODÈLE

Nous utilisons la bibliothèque Transformers de Hugging Face pour ses capacités améliorées et son intégration fluide de modèles avec la modélisation Seq2Seq de pointe.

Le processus d'entraînement a été soigneusement conçu pour optimiser les performances du modèle, en utilisant les étapes clés suivantes :

Réglage des hyper-paramètres : Nous effectuons des expériences avec différents hyper-paramètres tels que le nombre d'époques, les tailles de lots et le taux d'apprentissage, dans les limites des données pour identifier une configuration appropriée pour la traduction Po Tangle.

Fonction de perte : Une fonction de perte appropriée, l'entropie croisée avec lissage des étiquettes, est sélectionnée pour guider l'apprentissage du modèle afin de produire des traductions.

Régularisation : Compte tenu de la taille de l'ensemble de données, nous avons mis en œuvre une technique de régularisation par abandon pour éviter le sur-ajustement et améliorer la généralisation du modèle.

Évaluation et raffinement : Conscients des limites de l'utilisation d'un petit jeu de données pour l'évaluation, nous surveillons les performances du modèle tout au long de l'entraînement en utilisant des métriques établies telles que le score BLEU (bilingual evaluation understudy), un algorithme pour l'évaluation de la qualité d'un texte qui a été traduit par machine d'une langue naturelle à une autre, et une évaluation humaine pour évaluer la qualité de la traduction, la fluidité et l'adéquation culturelle.

Notre méthodologie consistait à créer un système fonctionnel de MT Po Tangle-English en peaufinant un modèle M2M100 pré-entraîné avec un ensemble de données limité. Malgré la quantité de données, notre système a donné des résultats prometteurs. Ceux-ci indiquent sa capacité à produire des traductions. Par conséquent, le réglage fin d'un modèle pré-entraîné s'avère efficace pour la traduction de Po Tangle, même avec un ensemble de données modeste de 1150 phrases. Il peut être mis à l'échelle. L'utilisation de jeux de données plus importants, tels que des corpus de 5 000 à 15 000 phrases, améliorera grandement son exactitude.

## 4 RÉSULTATS ET DISCUSSION

Le modèle a été entraîné en utilisant un entraînement distribué avec une seule GPU. Le processus d'entraînement a pris environ 16 minutes et 59 secondes pour 10 époques. La perte d'entraînement a diminué de 4.3968 à 0.6254 au cours du processus d'entraînement. Les métriques d'évaluation après 10 époques sont les suivantes :

Évaluation BLEU Score: 6.7604

Longueur de la génération d'évaluation: 51.8087

Perte d'évaluation: 4.6902

Durée d'évaluation: 1 minute et 15,04 secondes

Échantillons d'évaluation : 115

Échantillons d'évaluation par seconde: 1.532

Étapes d'évaluation par seconde: 0.386

Le modèle a également subi une prédiction avec les métriques suivantes :

Prédiction BLEU Score: 6.0101

Longueur de la génération de prédiction: 51.0565

Perte de prédiction: 4.7735

Durée de la prédiction: 2 minutes et 2.82 secondes

Échantillons de Prédiction : 230

Échantillons de prédiction par seconde: 1.873

Étapes de prédiction par seconde: 0,472

Ces résultats indiquent une performance raisonnable du modèle, notamment en termes de score BLEU.

BLEU est une métrique commune pour évaluer la qualité des modèles de traduction automatique. Par conséquent, notre système de traduction automatique (TA) de l'anglais vers le po tangle a obtenu des résultats très prometteurs avec seulement 1150 corpus de phrases parallèles, démontrant sa capacité à surmonter les barrières linguistiques et à promouvoir l'inclusivité linguistique.

## 4.1 DISCUSSION DES RÉSULTATS

Les résultats de notre étude démontrent la faisabilité et le potentiel de la mise au point d'un modèle M2M100 pré-entraîné pour la traduction automatique de Po Tangle-English avec une quantité limitée de données. Le modèle a obtenu des résultats prometteurs malgré la taille de l'ensemble de données. Cela est démontré par le score d'évaluation BLEU de 6,7604 et le score BLEU prédictif de 6,0101. Ces scores indiquent que, en particulier avec plus de données à apprendre, le modèle peut produire des traductions qui peuvent être raisonnablement proches des traductions humaines. Cela est particulièrement vrai compte tenu de la complexité et de la diversité linguistique de Tangle.

Plusieurs facteurs peuvent expliquer les scores de BLEU relativement faibles. Tout d'abord, la capacité du modèle à apprendre pleinement les nuances de la langue Tangle et sa traduction en anglais était limitée par la petite taille de l'ensemble de données. Deuxièmement, améliorer la qualité des données en suivant l'orthographe et en diacrisant tous les alphabets pertinents de manière appropriée. Troisièmement, le modèle M2M100, bien que polyvalent, peut ne pas être spécifiquement optimisé pour le langage Tangle, ce qui pourrait affecter ses performances par rapport aux modèles entraînés sur des ensembles de données plus grands et plus diversifiés.

Notre étude constitue une étape importante dans le développement d'un système de traduction automatique robuste pour le Po Tangle. En affinant les modèles pré-entraînés et en élargissant notre ensemble de données, nous visons à créer un système capable de fournir des traductions précises et culturellement sensibles, ce qui profitera à la fois à la communauté parlant Tangle et aux milliers d’autres langues négligées ou mal desservies qui sont sérieusement menacées.

## 4.2 PRINCIPALES CONCLUSIONS

Mesures de performance : Le modèle développé a obtenu un score BLEU de 6,7604 lors de l'évaluation, indiquant son exactitude, et un score BLEU prédit de 6,0101 sur des données non vues, soulignant sa fiabilité.

Qualité de la traduction : Malgré la limitation du jeu de données, nos traductions tendent à être fluides et claires, démontrant la solidité et l'efficacité de notre approche.

Sensibilité culturelle : Notre système de traduction automatique privilégie la préservation des nuances culturelles. Cela facilite une compréhension et une appréciation plus profondes des langues.

À l'avenir, nous prévoyons d'étendre nos données d'entraînement à 5 000 ou même jusqu'à 15 000 phrases parallèles. Nous construirons également les corpus parallèles nécessaires et appliquerons des techniques d'adaptation de domaine, surtout avec le financement approprié. Nous impliquerons également les acteurs locaux. Cela garantira que notre système répond aux besoins uniques de la communauté Tangle, afin de favoriser un effort organisé harmonieux de tous les canaux requis, en travaillant ensemble pour atteindre notre objectif principal défini collectivement.

Impact social : Notre travail vise à autonomiser les locuteurs du Po Tangle, leur permettant de participer à l'économie numérique mondiale, et à préserver leur patrimoine linguistique pour les générations futures, ainsi que la numérisation et les avancées technologiques de langues similaires à travers le continent africain.

Notre recherche incarne l'inclusivité, l'égalité et la vision d'une Afrique linguistiquement diverse. Celle qui favorise la compréhension mutuelle et le progrès collectif. Nous nous engageons à autonomiser les communautés marginalisées, à défendre la préservation des langues négligées et à créer un avenir où chaque voix est entendue, quelle que soit la langue.

## 5 CONCLUSION

Notre recherche démontre avec succès la faisabilité d'affiner un modèle M2M100 pré-entraîné pour la traduction automatique Po Tangle-anglais, même avec un ensemble de données limité. Malgré cette contrainte, le modèle a obtenu des résultats prometteurs, comme le reflètent le score d'évaluation BLEU de 6.7604 et le score de prédiction BLEU de 6.0101. Ces scores indiquent la capacité du modèle à générer des traductions.

Nos résultats suggèrent que des gains de performance significatifs peuvent être obtenus en élargissant l'ensemble de données à entre 5 000 et 15 000 phrases parallèles. Les recherches futures exploreront la pertinence d'autres modèles pré-entraînés pour le langage Tangle, en appliquant l'apprentissage en contexte avec l'IA générative, et étudieront également l'inclusion de techniques d'adaptation de domaine pour améliorer encore la précision de la traduction.

En fin de compte, cette recherche vise à donner du pouvoir à l'ensemble de la communauté de locuteurs du Tangle en fournissant un accès à des outils de traduction automatique précis et culturellement sensibles. Elle démontre également la faisabilité de la numérisation de toute langue africaine, indépendamment du nombre de locuteurs. Ce travail constitue une étape importante vers la promotion de la compréhension interculturelle et de la diversité linguistique, contribuant ainsi à une société mondiale plus inclusive et connectée.

## 6 REMERCIEMENTS

Une mention spéciale est accordée à Data Science Nigeria (DSN) pour leurs efforts impactants visant à former 1 million de talents en IA au Nigeria, impactant directement ou indirectement les communautés Tangale d'ici 2020. L'exécution réussie par le DSN de l'invasion annuelle de l'IA à la fois à Billiri et à Kaltungo souligne leur engagement, ainsi que leur soutien inestimable aux personnes qui perfectionnent actuellement leurs compétences en IA. Nous remercions notre mentor principal et coordinateur, le Dr Olubayo Adekanmi, pour son rôle pivot dans la réalisation de tout cela. Nous remercions également Mme Toyin Adekanmi pour son soutien innovant dans le domaine du bien-être du personnel, qui a été crucial pour surmonter des défis significatifs. Nous tenons également à remercier l'équipe de recherche et d'innovation de DSN, dirigée par M. Anthony Soronnadi, dont l'inspiration et les conseils ont contribué à faire accepter ce document pour l'atelier AfricaNLP à la conférence ICLR.

Nous tenons également à exprimer notre plus profonde gratitude au Dr David I. Adelani pour son précieux conseil et son soutien indéfectible tout au long de ce projet. L'expertise du Dr Adelani, son mentorat et le code original de son article de recherche "A few thousand translations go a long way!" ont contribué au succès de notre recherche de son début à son achèvement. Son dévouement à l'avancement du domaine de la traduction automatique et son engagement à former et à encadrer la prochaine génération de chercheurs ont été une source d'inspiration pour nous, et ses idées et ses contributions ont grandement enrichi notre travail et contribué à l'obtention de nos résultats.

Nous exprimons notre plus profonde gratitude aux éminents traducteurs dont la dévotion et l'expertise ont été essentielles à la réussite de cette recherche. Grâce à leur travail méticuleux, ils n'ont pas seulement traduit des mots et des phrases, mais ont également préservé l'essence et la richesse culturelle de la langue Tangle. Leurs noms seront à jamais inscrits dans les annales de ce projet en témoignage de leur engagement envers la diversité linguistique et la compréhension interculturelle. Leurs contributions ont non seulement facilité l'avancement de la traduction automatique, mais ont également permis à la communauté de locuteurs du Tangle d'accéder à l'information et aux idées dans leur langue maternelle. Ils sont énumérés ci-dessous:

(a) Prof. Nebath Tanglang

(b) Dr. Malata A. Zakayo

(c) Mr. Sokomi Sariel Ankruma

(d) Mr. Ankale Yelyel Tiling

(e) Mr. Jibrin Dawa Butak

(f) Rev. Barnabas Kano

(g) Mr. Yusuf Ahmed Danhausa

(h) Mr. Obed Tarkie K.

(i) Mrs. Briska Keftin Amuga

(j) Mrs. Nita Priscilla Bello

(k) Revd Inspector Ankayo Iliyasu John

(l) Mr. Danladi London

(m) Mr. Emmanuel Umaru

(n) Mr. Mallum Amos

(o) Mr. Kela Andrew Mela

(p) Mr. Stephen Laiko

(q) Mr. Naaman Lamela

(r) Mr. Abdullahi Fredrick

(s) Mr. Dulyamba Bagauda Alkeria

(t) Mrs. Esther Durami

(u) Mrs. Briska Bulus

(v) Zaphaniah Buba

(w) Mrs. Betty Elisabeth Bako

(x) Mr. Isa Ezra Yunusa

(y) Mrs. Angela Butack

Nous rendons hommage à leur rôle inestimable dans cette entreprise, et Nous exprimons notre profonde gratitude pour leur soutien indéfectible et leurs contributions exceptionnelles. Leur travail est un phare d'excellence et une source de fierté pour la communauté Tangle et pour tous ceux qui valorisent la préservation des langues et des cultures.

Plusieurs personnes méritent une reconnaissance particulière pour leur contribution extraordinaire au succès de ce projet. Les outils fondamentaux de Mme Asabe Mwalin Bulack ont été cruciaux pour poser les bases sans lesquelles ce projet n'aurait pas été possible. Le guidage et le leadership du Professeur Nebath Tanglang dans plusieurs aspects ont été inestimables. Son expérience, y compris la collaboration avec trois aînés expérimentés de la communauté Tangle qui avaient précédemment traduit la Bible Tangle, à savoir M. Ankale Yelyel Tiling, M. Jibrin Dawa Butak, et le Rév. Barnabas Kano, ainsi que le soutien de l'institution ACETEL, a grandement contribué au succès du projet. Le rôle du Dr Malata Andrew Zakayo en tant que linguiste en chef a été crucial. Sa guidance, ses revues linguistiques, et son expérience acquise en co-écrivant le Dictionnaire Po Tangle - Anglais et l'Orthographe Po Tangle ont été inestimables. Les contributions de M. Sokomi Sariel ont été immenses, notamment en fournissant des traductions de haute qualité et des leçons précieuses pour toute l'équipe. Sa capacité à attirer et à utiliser une équipe de grande qualité dès le début du projet a également été remarquable. Les efforts inlassables du Dr Amina Sambo ont été cruciaux pour le succès global du projet, ses contributions inestimables ne peuvent être quantifiées et sont profondément appréciées. Sans oublier M. Yusuf Ahmed Danhausa qui a toujours été là avec le professionnalisme linguistique qui a contribué à façonner le travail et M. Emmanuel Okose qui a joué un rôle crucial sur une base quotidienne grâce à des encouragements, des conseils d'experts et des orientations, entre autres choses.

Enfin, nous tenons à remercier les membres de la communauté Tangle qui ont généreusement donné leur temps, leur expertise et leur soutien à ce projet. Leur engagement et leur dévouement sont inestimables à chaque étape de cet effort de recherche. Nous sommes particulièrement reconnaissants envers ceux qui ont contribué avant le projet, pendant le projet, et surtout envers ceux qui s'engagent à étendre le jeu de données de 1150 à entre 5000 et 15000 phrases parallèles idéales pour fournir un corpus suffisant pour la traduction automatique complète et des jeux de données pour d'autres tâches de traitement automatique du langage naturel. C’est parce que MT se nourrit de la participation active de la communauté, y compris les linguistes d’origine Tangle, qui jouent un rôle crucial dans la préservation et l’enrichissement de la langue Tangle.

Bien que la liste soit longue, nous tenons à exprimer notre gratitude à toutes les personnes, sans toutefois nous limiter à : Asabe Mwalin Bulack, Pheetami Alexandra, Bilyminu Babadidi, Rambi Ayala, Danlami Arabs Rukuijei, Stephen Garba Chikasoro, Yusufu Maimuruchi, Abner Ibrahim Longi, Shedrack Napoleon Abimaje, David Mele Ankama, Esther Wada, Musa Dawa, Gaius George, Bedan Kwaras, Rita Begel, Ann George, Sambo Raymond, Joel James Radakson, Gabrial George, Mahmood Mustapha, Jerry Charles, Mohammed Mustapha, Maikwada Maikenti, Mark Dawa, Iliya Charles Adamu, John Jack, Ibrahim Babaji Babadidi, Liatu Caleb Kapau, Emmanuel Ehud, Isaiah Yusuf, Ezekiel Bako, Yusuf Babadidi, Ayuba Maikaho, Kabati Ankale, Zainab Sabo Mustapha, Andrew Balarabe Barnabas, Emmanuel Maisamari, Ibrahim Pane, Alfred John, Lilian Moses Ngbale, Theresa Tibangs Sani, Suleiman Silas, Peter Tibangs, Daniel Yakubu Molmela, Timza Dantata, Benjamin Dangoma, Isaac Abraham, Mwalin Abdu Buba, Emmanuel Ibrahim, Naomi Ibrahim, Edna Danladi Natti, Musa Ankama, Tafida Sabulu, Paul Yarida, Mela Richard Wada, Molta Ibrahim Lakajang, Molmela John Panguru, Musa Kwangs, Ruben Nahaya, Tinah Shehu, Bore Baras, Hassan Hussaini, Joseph Miller, Alice Stephen Bulack, Mikah Ruben, Mela Ankale, Mela Maddo, Ibrahim Dauda Karau, Abubaker Jimeta, Samuel Pane, Samuel Silas, Yakong Madugu, Kabrang Nayako, Timodok Ankale, AbdulRasheed Abdulaziz, Khamis Adamu, Sadiq Ibrahim Mailafiya, Lydia Maddo, Ishaku David Dantata, Serah Stephen, Umbi Henry Wada, Umar Ibrahim Dikko, Vicky Solomon, Yilla Maddo, Shuaibu Jimeta, Wada D Wada, Samuel Peter, Lydia Kure, Gabrial Mabudi, Caleb Abigail Kapau, Ankale Manzo Memucan, Yohanna Angela Butack, Luka Elkana, Solomon Simon, Joram Jonathan, Ezra Madaki, Yila John Tadi, Yakubu James, Samaila Stephen, Dora Nebath, Susanna Stephen, Joshua Ankama, et les 300 membres du groupe WhatsApp.

D'une manière ou d'une autre, et différents dans leurs capacités, chacun de ces individus a joué ou joue un rôle vital dans l'avancement de notre compréhension et de notre appréciation de la langue Tangle et de ses contributions. Nous sommes très reconnaissants de leur soutien et fiers de reconnaître leurs contributions inestimables.

Remerciements spéciaux à Google Africa pour l'attribution de la bourse de voyage pour conférence afin de participer à la conférence ICLR et à l'atelier AfricaNLP 2024. Cette bourse permet non seulement d'assister à cet événement prestigieux, mais reflète également l'engagement de Google à soutenir le développement de la recherche en IA en Afrique. Cette opportunité est vraiment un honneur et est grandement appréciée.

Merci

## RÉFÉRENCES

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022, 2022.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. Machine translation for african languages: Community creation of datasets and models in uganda. 2022.

Moussa Koulako Bala Doumbouya, Baba Mamadi Diané, Solo Farabado Cissé, Djibrila Diané, Abdoulaye Sow, Séré Moussa Doumbouya, Daouda Bangoura, Fodé Moriba Bayo, Ibrahima Sory Condé, Kalo Mory Diané, et al. Machine translation for nko: Tools, corpora and baseline results. arXiv preprint arXiv:2310.15612, 2023.

Ethnologue. Languages of the world. https://www.ethnologue.com/, a. Accessed on April 8, 2024.

Ethnologue. Tangale: A language of nigeria. https://www.ethnologue.com/language/tan, b. Accessed on April 8, 2024.

Ignatius Ezeani, Paul Rayson, Ikechukwu Onyenwe, Chinedu Uchechukwu, and Mark Hepple. Igbo-english machine translation: An evaluation benchmark. arXiv preprint arXiv:2004.00648, 2020.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353, 2020.

Wilhelmina Nekoto, Julia Kreutzer, Jenalea Rajab, Millicent Ochieng, and Jade Abbott. Participatory translations of oshiwambo: Towards sustainable culture preservation with language technology. In 3rd Workshop on African Natural Language Processing, 2022.

Ebelechukwu Nwafor and Anietie Andy. A survey of machine translation tasks on nigerian languages. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pp. 6480–6486, 2022.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english. arXiv preprint arXiv:1912.03444, 2019.

Iroro Orife. Towards neural machine translation for edoid languages. arXiv preprint arXiv:2003.10704, 2020.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715, 2021.

Nerus Yerima Tadi and Malata Andrew Zakayo. Po tangle - english dictionary and vocabulary. Po-Tangle Committee, 2008a.

Nerus Yerima Tadi and Malata Andrew Zakayo. Po tangle orthography. Nigerian Educational Research and Development Council, 2008b.

Allahsera Auguste Tapo, Bakary Coulibaly, Sébastien Diarra, Christopher Homan, Julia Kreutzer, Sarah Luger, Arthur Nagashima, Marcos Zampieri, and Michael Leventhal. Neural machine translation for extremely low-resource african languages: A case study on bambara. arXiv preprint arXiv:2011.05284, 2020.

Pavanpankaj Vegi, J Sivabhavani, Biswajit Paul, KR Prasanna, and Chitra Viswanathan. Anvita-african: A multilingual neural machine translation system for african languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pp. 1090–1097, 2022.
