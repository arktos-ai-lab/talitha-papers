> Machine translation (fr) of "Evaluating Robustness of LLMs to Typographical Noise in Yorùbá QA" by Paul Okewunmi, Favour James, Oluwadunsin Fajemila, https://aclanthology.org/2025.africanlp-1.29/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluer la robustesse des LLMs face au bruit typographique dans les QA en Yorùbá

Paul Okewunmi, Favour James, Oluwadunsin Fajemila

**Affiliations**  
Paul Okewunmi1,2*  
Favour James1,2  
Oluwadunsin Fajemila1,2  
1ML Collective  
2Obafemi Awolowo University  


## Résumé

Les modèles d'IA générative sont principalement accessibles via des interfaces de chat, où les requêtes des utilisateurs contiennent souvent des erreurs typographiques. Alors que ces modèles fonctionnent bien en anglais, leur robustesse aux entrées bruitées dans les langues à faibles ressources comme le Yorùbá reste sous-explorée. Ce travail étudie une tâche de question-réponse (QA) en Yorùbá en introduisant du bruit typographique synthétique dans des entrées propres. Nous concevons une stratégie probabiliste d’injection de bruit qui simule des typos humaines réalistes. Dans nos expériences, chaque caractère d'une phrase propre est modifié indépendamment, avec des niveaux de bruit allant de 10 % à 40 %. Nous évaluons les performances de trois modèles multilingues robustes en utilisant deux métriques complémentaires : (1) un BERTScore multilingue pour évaluer la similarité sémantique entre les sorties sur des entrées propres et bruitées, et (2) une approche LLM-as-judge, où le meilleur modèle capable de traiter le yorùbá évalue la fluidité, la compréhension et l'exactitude sur une échelle de 1 à 5. Les résultats montrent que, bien que la performance de QA en anglais se dégrade progressivement, la QA en Yorùbá subit une baisse plus brutale. À 40% de bruit, GPT-4o connaît une baisse de plus de 50% de sa capacité de compréhension, avec des baisses similaires pour Gemini 2.0 Flash et Claude 3.7 Sonnet. Nous concluons avec des recommandations pour un entraînement conscient du bruit et des benchmarks dédiés au Yorùbá bruité afin d'améliorer la robustesse des LLM dans les contextes à ressources limitées.

## 1 Introduction

Les grands modèles de langage (LLM) ont transformé le paysage du traitement du langage naturel (NLP), permettant des capacités avancées de raisonnement et de réponse aux questions (QA). Ces modèles fonctionnent exceptionnellement bien dans les langues bien dotées comme l'anglais, où des données d'entraînement étendues et des mécanismes de traitement du bruit améliorent la robustesse. Cependant, leur efficacité dans les langues à faibles ressources comme le Yorùbá reste sous-explorée (Inuwa-Dutse, 2025).

p01-01.png

Figure 1 : La conversation du haut représente une réponse correcte, tandis que la conversation du bas illustre des erreurs dues au bruit typographique. La question dans l'exemple du bas contient plusieurs types d'erreurs, qui incluent le remplacement et la transposition. Par conséquent, le modèle ne parvient pas à comprendre la requête et répond avec confusion.

Un défi clé affectant la robustesse des LLM est la sensibilité aux variations des entrées. De légères erreurs typographiques, telles que des lettres omises ou des diacritiques mal placées, peuvent considérablement dégrader les performances du modèle. Des recherches antérieures (Moradi et Samwald, 2021 ; Vaibhav et al., 2019) ont analysé ce phénomène dans des tâches de QA en anglais, révélant comment de légères distorsions induisent les modèles en erreur. Cependant, peu de choses sont connues sur ses effets en Yorùbá, une langue tonale qui dépend fortement des diacritiques pour transmettre le sens. Les signes diacritiques mal placés ou omis peuvent altérer entièrement les mots — par exemple, « Ògún » (une divinité) vs. « ogun » (guerre) vs. « ogún » (vingt), présentant un risque encore plus grand de mauvaise interprétation (Jimoh et al., 2025).

Malgré l'importance linguistique des diacritiques, le texte Yorùbá est souvent écrit sans eux dans les médias électroniques, le plus souvent en raison des limitations des claviers ou des habitudes des utilisateurs, ce qui entraîne une perte d'informations significative (Jimoh et al., 2025). Comme l'illustre la Figure 1, les distorsions typographiques peuvent conduire à des interprétations erronées qui affectent les performances des modèles dans les tâches de QA. Les LLM entraînés principalement sur des langues bien dotées en ressources peuvent avoir du mal à gérer ces nuances, soulevant une question cruciale : Dans quelle mesure les LLM gèrent-ils les erreurs typographiques dans les systèmes de réponse aux questions en Yorùbá ?

La manipulation de texte bruyant est cruciale pour les applications du monde réel, en particulier dans les paramètres multilingues. Alors que les perturbations typographiques et les attaques adverses ont été largement étudiées en anglais, les évaluations systématiques pour le yorùbá font défaut — bien que la langue soit parlée par plus de 40 millions de personnes. Comprendre dans quelle mesure les LLMs gèrent les entrées bruitées en Yorùbá est essentiel pour améliorer leur fiabilité dans divers contextes linguistiques.

Pour combler cette lacune, nous construisons un jeu de données contrôlé de QA Yorùbá avec du bruit typographique synthétique en utilisant une approche de modélisation probabiliste du bruit. Les caractères dans les phrases propres sont modifiés indépendamment à des niveaux de bruit allant de 10 % à 40 %, introduisant des erreurs telles que des insertions, des remplacements et des transpositions (échange) basées sur la contiguïté du clavier. Nous explorons également une variante où les types d'erreur sont sélectionnés au hasard, en incorporant des remplacements leet (par exemple, 'e' → '3', 'o' → '0','s' → '$')(Zhang et al., 2022). Les réponses des modèles aux entrées bruyantes sont évaluées par rapport à un texte propre en utilisant des métriques de similarité sémantique telles que BERTScore (Zhang et al., 2020) et un cadre d'évaluation LLM-as-juge (Zheng et al., 2023).

Nos contributions sont les suivantes :

1. Nous proposons une méthode probabiliste de génération de bruit qui simule les erreurs typographiques humaines en Yorùbá.

2. Nous évaluons systématiquement l'impact du bruit typographique sur les performances de QA en Yorùbá en utilisant GPT-4o, Gemini 2.0 Flash et Claude 3.7 Sonnet.

3. Nous fournissons des informations pour éclairer l'entraînement conscient du bruit, développer des jeux de données d'évaluation et établir des benchmarks pour évaluer la robustesse typographique dans le TAL du Yorùbá.

## 2 Travaux connexes

Compte tenu de la prévalence croissante des modèles de langage basés sur le chat facilitant l'interaction textuelle entre les utilisateurs et les modèles de langage, plusieurs études ont exploré comment les erreurs typographiques générées par les utilisateurs influencent la performance du modèle. Des recherches antérieures ont utilisé des ensembles de données bruitées générées artificiellement et créées au moyen de diverses méthodologies de simulation (Kumar et coll., 2020; Cai et coll., 2022). Plus précisément, ces études ont introduit du bruit en modifiant aléatoirement un pourcentage de caractères en fonction de la proximité dans la disposition du clavier QWERTY, simulant ainsi efficacement les erreurs de frappe typiques rencontrées dans les interactions du monde réel.

Cependant, une grande partie de ces recherches s'est principalement concentrée sur des contextes monolingues, principalement en anglais, négligeant l'évaluation des modèles linguistiques multilingues avec des scénarios de test multilingues divers (Moradi et Samwald, 2021 ; Wang et al., 2023). Par conséquent, les investigations sur le bruit textuel ont été largement restreintes aux contextes de langue anglaise. Malgré les performances impressionnantes des grands modèles multilingues dans diverses tâches et langues, leur efficacité a tendance à diminuer de manière significative lorsqu'il est appliqué à des langues autres que l'anglais, en particulier les langues à faibles ressources (Etxaniz et al., 2023).

De plus, la littérature existante a principalement évalué des modèles basés sur des transformateurs tels que BERT, ce qui suggère une lacune de recherche concernant des modèles de langage plus larges et récemment popularisés (Cooper Stickland et al., 2023). Les études précédentes ont démontré la robustesse des modèles comme BERT, XLM-Roberta et XLNet face au bruit textuel, notant leur performance remarquable malgré leurs tailles relativement modestes, généralement inférieures à 0,3 milliard de paramètres. Cela met en évidence une distinction claire avec les LLM contemporains, qui possèdent souvent des nombres de paramètres dans les milliards, soulignant la nécessité d'enquêtes plus approfondies sur leur résilience aux entrées bruyantes.

Cette étude aborde l'écart entre les LLM contemporains basés sur le chat et les erreurs typographiques authentiques observées dans l'utilisation pratique. Il examine la robustesse des grands modèles de langage dotés de capacités multilingues, en utilisant spécifiquement des jeux de données Yorùbá réels et bruités.

p03-01.png

Tableau 1 : Texte Yorùbá avec différents types d'erreurs.

## 3 Méthodologie

## 3.1 Types d'erreurs typographiques

Pour reproduire efficacement les interactions des utilisateurs dans le monde réel, nous nous concentrons sur la modification des mots de manière à refléter les erreurs de frappe courantes commises lors des conversations des chatbots avec les LLM. Pour évaluer leur impact, nous introduisons quatre catégories principales d'erreurs typographiques en utilisant une approche de modélisation probabiliste:

Erreurs d'insertion: Un caractère supplémentaire, soit le même que celui prévu (double saisie) ou une touche adjacente d'un clavier QWERTY, est inséré immédiatement après le caractère d'origine. Cela simule les fautes de frappe accidentelles courantes lors de la frappe rapide.

Erreurs de remplacement: Le caractère prévu est remplacé par une touche voisine basée sur la disposition QWERTY, imitant les caractères mal tapés.

Erreurs de transposition (permutation) : deux caractères adjacents échangent leurs positions, reproduisant des erreurs courantes de frappe où les dactylographes inversent accidentellement l'ordre de deux caractères voisins.

Erreurs aléatoires : Une combinaison d'insertions, de remplacements, de transpositions et de substitutions de caractères par des symboles (erreurs de leetspeak, par exemple, remplacer 'e' par '3', 'o' par '0') est appliquée. Cette catégorie d'erreurs mixtes reflète étroitement les fautes de frappe non structurées du monde réel.

Ces types d'erreurs représentent collectivement des erreurs réalistes qui peuvent affecter substantiellement la performance des modèles linguistiques, en particulier dans un contexte linguistiquement sensible tel que les tâches de questions et réponses en Yorùbá. Le tableau 1 montre des exemples de ces erreurs dans une phrase.

## 3.2 Stratégie d'injection de bruit

Pour évaluer précisément l'impact des erreurs typographiques, nous utilisons une approche d'injection de bruit probabiliste. Étant donné une séquence de texte propre de longueur N, nous introduisons des erreurs à un taux prédéfini p, en modifiant une fraction de caractères pour simuler des fautes de frappe du monde réel.

Le nombre de caractères modifiés, N<sub>e</sub>, est déterminé comme suit :

p03-02.png

où p est le taux d'erreur (p. ex., 10 %, 20 %, 40 %).

Pour chaque position de caractère sélectionnée, l'un des types d'erreur décrits précédemment est appliqué. Le type d'erreur est soit prédéterminé (pour les expériences contrôlées) ou choisi au hasard pour une plus grande variabilité.

Le processus d'injection de bruit suit ces étapes:

1. Tokenisation du texte : Le texte d'entrée est divisé en caractères individuels tout en conservant les espaces.

2. Injection d'erreur : Un sous-ensemble aléatoire de caractères, déterminé par N<sub>e</sub>, est sélectionné, et un type d'erreur est appliqué.

3. Reconstruction du texte : La séquence modifiée est reconstruite, en veillant à ce que l'espacement et les limites des mots restent intacts.

Puisque la sélection des caractères à modifier est effectuée uniformément au hasard, chaque caractère du texte a une probabilité égale d'être sélectionné pour modification. La probabilité qu'un caractère spécifique x<sub>i</sub> soit sélectionné pour modification est :

p03-03.png

Cela implique que chaque caractère a une probabilité indépendante p d'être modifié, indépendamment de sa position dans la séquence. Le processus global est illustré plus en détail dans l'algorithme 1.

Algorithme 1 Injection de faute de frappe probabiliste

p04-01.png

## 4 Expérimentation

## 4.1 Jeu de données

L’ensemble de données utilisé dans cette étude se compose de 50 paires de QA Yorùbá, soigneusement sélectionnées pour assurer un équilibre entre les questions culturellement spécifiques et les questions de connaissances générales. Les questions culturellement particulières se concentrent sur des sujets enracinés dans les traditions, la langue et l'histoire Yorùbá, tandis que les questions de connaissances générales couvrent des faits largement connus qui ne sont pas limités à un contexte culturel spécifique. La longueur moyenne des questions est d'environ 15 mots.

Chaque question de l'ensemble de données est structurée de manière à encourager des réponses détaillées plutôt que des réponses en un mot. Ce choix de conception garantit que l'évaluation n'est pas basée sur des correspondances exactes, mais plutôt sur la capacité du LLM à comprendre la question et à générer une réponse précise et adaptée au contexte.

## 4.2 Génération de variantes bruitées à partir du jeu de données

Pour évaluer l'impact du bruit typographique sur le QA en Yorùbá, nous introduisons du bruit contrôlé pour créer des variations des questions propres dans le jeu de données. Pour chaque question, nous introduisons des erreurs typographiques à des taux prédéfinis. Chaque question subit des modifications correspondant aux quatre types d'erreurs, avec des taux d'erreur variant de 10% à 40% par incréments de 10%. Cette gamme garantit que nous capturons un spectre d'erreurs du monde réel, des fautes de frappe mineures aux distorsions plus graves. Augmenter le bruit au-delà de ce seuil pourrait entraîner des phrases peu naturelles, rendant l'évaluation moins significative.

Pour tenir compte de la variabilité, nous générons trois variations distinctes pour chaque type d'erreur à chaque niveau de bruit, en nous assurant que différents sous-ensembles de caractères sont affectés. Il en résulte un total de:

p04-02.png

versions bruyantes par phrase. Puisque nous avons 50 phrases dans notre ensemble de données, nous obtenons un total de :

p04-03.png

phrases, permettant une évaluation diversifiée de la robustesse du modèle.

Avoir plusieurs variations par phrase améliore la profondeur et la fiabilité de l'évaluation. Tout d'abord, il fournit une évaluation complète de la façon dont les différents types et niveaux de bruit affectent la performance du modèle. De plus, en générant plusieurs variations au même niveau de bruit, nous garantissons que les résultats de l'évaluation ne sont pas biaisés par une sélection spécifique de caractères, réduisant ainsi la variance et améliorant la signification statistique. Enfin, cette approche reflète étroitement les erreurs de frappe du monde réel, car les utilisateurs font rarement la même erreur dans un modèle fixe.

## 4.3 Modèles

Chaque variation bruyante de l'ensemble de données est entrée dans les modèles en utilisant la même invite système pour assurer la cohérence entre les évaluations. L'invite indique explicitement aux modèles de limiter les réponses à un maximum de 25 mots, en équilibrant l'efficacité du calcul avec la pertinence de la réponse.

Pour appliquer des sorties déterministes, nous réglons la température à 0, en assurant un modèle de réponse fixe pour chaque entrée. Les réponses générées sont enregistrées pour une évaluation ultérieure, permettant des comparaisons directes entre les variations d'entrée propres et bruitées.

## 4.4 Processus d'évaluation

Nous passons les questions propres aux modèles, en utilisant leur sortie retournée comme étalon-or pour la comparaison. Ensuite, nous introduisons le bruit typographique et comparons les réponses des modèles à leurs homologues à entrée propre pour mesurer la dégradation des performances.

p05-01.png

Tableau 2 : Performance du modèle selon les taux d’erreur : fluidité, compréhension, exactitude, taux de refus et BERTScore

## 4.4.1 Métriques pour mesurer la robustesse

BERTScore pour la similarité sémantique : Pour évaluer comment le bruit typographique affecte les réponses, nous calculons le BERTScore entre les sorties du modèle pour des entrées propres et bruitées. Contrairement à BLEU (Papineni et al., 2002), qui repose sur des n-grammes, BERTScore tire parti des plongements contextuels issus de modèles pré-entraînés pour mesurer la similarité sémantique.

Cependant, l'efficacité de BERTScore pour le Yorùbá est limitée par la faible qualité de ses embeddings linguistiques dans les modèles multilingues, car les langues peu dotées en ressources manquent souvent de données d'entraînement suffisantes pour des représentations robustes. En conséquence, bien qu'il puisse mesurer la similitude, il ne parvient parfois pas à refléter à quel point deux phrases Yorùbá sont vraiment différentes, ce qui nécessite des méthodes d'évaluation supplémentaires.

Évaluation par LLM-as-a-Judge : Compte tenu des limites de BERTScore, nous utilisons une approche LLM-as-a-Judge, en exploitant Google's Gemini 2.0 Flash pour une évaluation de type humain. Cette méthode évalue si les modèles maintiennent une compréhension significative malgré le bruit. L’invite du système fournie au LLM agissant en tant qu’arbitre est présentée à l’annexe B.

Le processus d'évaluation suit ces étapes :

1. La question propre et la paire réponse-bruitée sont fournies au modèle.

2. Le modèle évalue la réponse, en se basant sur les éléments suivants :

Fluidité: Correction grammaticale et naturel.

Compréhension : Compréhension de la question.

Exactitude : Exactitude de la réponse.

3. Le modèle classe également les réponses dans les catégories suivantes:

Une tentative valable de répondre à la question.

Un refus ou un manque de compréhension, y compris des réponses telles que: "Mo nílò àlàyé síwájú sí" ("J'ai besoin de plus de précisions.") ou "Èmi kò lè dáhùn ìbéèrè yìí." ("Je ne peux pas fournir une réponse.").

Cela nous aide à calculer le taux de refus:

p05-02.png

En combinant BERTScore avec l'évaluation basée sur LLM, nous obtenons une évaluation plus complète des performances du modèle, capturant à la fois la similarité sémantique et le jugement humain à travers différents niveaux de bruit typographique.

## 5 Résultats et constatations

Le tableau 2 présente les principaux résultats sur l'effet de différents niveaux de bruit typographique dans les phrases en Yorùbá sur les LLM, en utilisant différentes métriques d'évaluation à travers les trois modèles.

## 5.1 Tendance de la performance globale

Les résultats révèlent que le bruit typographique affecte gravement la compréhension et l'exactitude dès qu'il dépasse 20 % — tous les modèles présentent une difficulté comparable à extraire du sens d'entrées de plus en plus déformées. La fluidité reste relativement stable dans tous les modèles, ce qui indique que, bien que les modèles puissent encore générer des phrases bien formées, ils interprètent souvent mal les entrées bruitées ou, dans d'autres cas, ils disent simplement qu'ils ne peuvent pas répondre ou qu'ils ont besoin de plus d'informations dans une phrase bien écrite. De même, le taux de refus augmente considérablement après le niveau de bruit de 20 %, ce qui indique que les modèles refusent de répondre à mesure que le bruit augmente. Cela suggère que, au-delà d’un certain seuil, les modèles donnent la priorité à éviter les réponses incorrectes plutôt qu’à tenter une réponse fondée sur des données incertaines.

p06-01.png

Figure 2 : Évaluation de la fluidité, de la compréhension et de l'exactitude par un LLM comme juge en fonction des taux d'erreur

p06-02.png

Figure 3 : Évaluation BERTScore (F1) selon les taux d'erreur et les types d'erreur

## 5.2 Quel type d'erreur a l'effet le plus significatif sur les performances ?

Différents types d'erreurs ont un impact sur les performances de différentes manières, comme le montre la figure 3. À partir du graphique, nous notons que les erreurs d'insertion introduisent un bruit mineur, mais ne dégradent pas significativement la compréhension. En revanche, les erreurs de remplacement provoquent la baisse la plus substantielle, car elles altèrent les structures de mots fondamentales. Les erreurs aléatoires et les erreurs de swap ont produit des résultats mitigés, mais ont suivi une tendance générale à la baisse.

## 5.3 Lequel des modèles est le plus robuste?

Aucun modèle ne se distingue particulièrement par sa robustesse, chacun présentant plutôt des tendances uniques. Par exemple, dans le tableau 2, nous notons qu'à des niveaux de bruit plus élevés (30-40%), GPT-4o a tendance à tenter de répondre à la question même lorsque la compréhension est très faible, mais Gemini essaie de jouer la sécurité en refusant de donner une réponse. À partir de la Figure 2, on peut voir que claude performe légèrement mieux en compréhension que GPT-4o à des niveaux de bruit plus faibles (10-20%) mais se détériore plus rapidement à des taux de bruit plus élevés. Gemini conserve la plus grande stabilité en fluidité, mais son exactitude et sa compréhension déclinent significativement à partir de 30 % de bruit.

## 5.4 Quel type de rendement observons-nous pour l’anglais

Une évaluation similaire a été menée sur les traductions anglaises des phrases Yorùbá en utilisant la même stratégie d'injection d'erreurs, révélant un contraste frappant en matière de robustesse du modèle. Alors que la compréhension du Yorùbá chute rapidement avec l'augmentation des niveaux de bruit, comme prévu, l'anglais maintient des scores élevés de précision et de compréhension, comme le montre l'annexe A. Cela illustre davantage le fait que les LLMs sont considérablement plus résistants au bruit typographique en anglais en raison d'une plus grande exposition aux données d'entraînement et d'une familiarité avec les variations de texte bruité dans les langues bien dotées.

## 6 Conclusion

Cette étude met en évidence le défi critique de maintenir la robustesse dans les LLM sous bruit typographique dans les langues à faibles ressources, en se concentrant spécifiquement sur le Yorùbá, une langue tonale très sensible aux nuances orthographiques telles que les signes diacritiques. Nos résultats expérimentaux soulignent la vulnérabilité des modèles de pointe (GPT-4 Omni, Gemini 2.0 Flash et Claude 3.7 Sonnet) aux erreurs typographiques dans les tâches de QA en Yorùbá. Ces résultats mettent en évidence le besoin urgent d'un entraînement conscient du bruit, soulignant la robustesse typographique, en particulier pour les langues à ressources limitées comme le Yorùbá. Nous recommandons la création de benchmarks dédiés de QA en Yorùbá bruyant et de stratégies d'entraînement conscient du bruit pour améliorer la robustesse dans le monde réel des LLMs multilingues.

## Limites

Notre recherche comporte plusieurs limites que des études futures pourraient aborder. Premièrement, l'utilisation d'erreurs typographiques synthétiques peut ne pas rendre pleinement compte de la complexité et de la variabilité des erreurs de frappe générées par les utilisateurs dans le monde réel. La collecte de données bruitées authentiques en Yorùbá améliorerait la validité écologique et l'applicabilité des résultats. De plus, bien que le jeu de données soit étendu à 2400 échantillons à partir d'un ensemble initial de 50 paires QA, l'incorporation de plus de paires QA améliorerait probablement les évaluations de généralisabilité et de robustesse. De plus, de meilleures métriques de similarité sémantique adaptées spécifiquement au Yorùbá devraient être développées, compte tenu des limites du BERTScore multilingue. Enfin, une réévaluation périodique à l'aide de LLMs mis à jour est nécessaire pour refléter les avancées continues en matière de robustesse des modèles.

## Remerciements

Nous tenons à remercier Abraham Owodunni, dont l’idée initiale a suscité la curiosité qui a mené à cette recherche. Son orientation pour affiner la question de recherche et valider les idées clés a été inestimable. J’apprécie également le soutien de la communauté de chercheurs indépendants du MLC Nigeria, dont les encouragements et les idées ont joué un rôle déterminant tout au long du processus de recherche.

## Notes

* Auteur correspondant.

## Références

Shanqing Cai, Subhashini Venugopalan, Katrin Tomanek, Ajit Narayanan, Meredith Morris, and Michael Brenner. 2022. Context-aware abbreviation expansion using large language models. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1261–1275, Seattle, United States. Association for Computational Linguistics.

Asa Cooper Stickland, Sailik Sengupta, Jason Krone, Saab Mansour, and He He. 2023. Robustification of multilingual language models to real-world noise in crosslingual zero-shot settings with robust contrastive pretraining. In Proceedings of the 17th Conference of the European Chapter of the Association for Computational Linguistics, pages 1375–1391, Dubrovnik, Croatia. Association for Computational Linguistics.

Julen Etxaniz, Gorka Azkune, Aitor Soroa, Oier Lopez de Lacalle, and Mikel Artetxe. 2023. Do multilingual language models think better in english? Preprint, arXiv:2308.01223.

Isa Inuwa-Dutse. 2025. Naijanlp: A survey of nigerian low-resource languages. Preprint, arXiv:2502.19784.

Toheeb A. Jimoh, Tabea De Wille, and Nikola S. Nikolov. 2025. Bridging gaps in natural language processing for yorùbá: A systematic review of a decade of progress and prospects. Preprint, arXiv:2502.17364.

Ankit Kumar, Piyush Makhija, and Anuj Gupta. 2020. Noisy text data: Achilles' heel of bert. Preprint, arXiv:2003.12932.

Milad Moradi and Matthias Samwald. 2021. Evaluating the robustness of neural language models to input perturbations. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1558–1570, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Vaibhav Vaibhav, Sumeet Singh, Craig Stewart, and Graham Neubig. 2019. Improving robustness of machine translation with synthetic noise. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 1916–1920, Minneapolis, Minnesota. Association for Computational Linguistics.

Haoyu Wang, Guozheng Ma, Cong Yu, Ning Gui, Linrui Zhang, Zhiqi Huang, Suwei Ma, Yongzhe Chang, Sen Zhang, Li Shen, Xueqian Wang, Peilin Zhao, and Dacheng Tao. 2023. Are large language models really robust to word-level perturbations? Preprint, arXiv:2309.11166.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. Bertscore: Evaluating text generation with bert. Preprint, arXiv:1904.09675.

Yunxiang Zhang, Liangming Pan, Samson Tan, and Min-Yen Kan. 2022. Interpreting the robustness of neural NLP models to textual perturbations. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3993–4007, Dublin, Ireland. Association for Computational Linguistics.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph E Gonzalez, and Ion Stoica. 2023. Judging llm-as-a-judge with mt-bench and chatbot arena. In Advances in Neural Information Processing Systems, volume 36, pages 46595–46623. Curran Associates, Inc.

## Performance des modèles sur les questions anglaises traduites

p08-01.png

Figure 4: Évaluation Gemini 2.0 de la compréhension et de l'exactitude à travers les taux d'erreur

## B Invite système pour l'évaluation LLM-as-Judge

p08-patch01.png
