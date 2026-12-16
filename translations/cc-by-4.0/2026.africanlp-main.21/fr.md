> Machine translation (fr) of "SALT-31: A Machine Translation Benchmark Dataset for 31 Ugandan Languages" by Solomon Nsumba, Benjamin Akera, Evelyn Nafula Ouma, Medadi E. Ssentanda, Deo Kawalya, Engineer Bainomugisha, Ernest Tonny Mwebaze, John Quinn, https://aclanthology.org/2026.africanlp-main.21/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SALT-31 : Un jeu de données de référence pour la traduction automatique de 31 langues ougandaises

Solomon Nsumba, Benjamin Akera, Evelyn Nafula Ouma, Medadi E. Ssentanda, Deo Kawalya, Engineer Bainomugisha, Ernest Tonny Mwebaze, John Quinn

**Affiliations**  
Solomon Nsumba1,2, Benjamin Akera1, Evelyn Nafula Ouma1, Medadi Ssentanda2  
Deo Kawalya2, Engineer Bainomugisha1,2, Ernest Tonny Mwebaze1, John Quinn1  
1Sunbird AI, Kampala, Uganda, 2Makerere University, Kampala, Uganda  
Correspondence: 

## Résumé

Nous présentons le jeu de données de référence SALT-31 pour l'évaluation des modèles de traduction automatique couvrant 31 langues ougandaises. Contrairement aux ensembles d'évaluation au niveau des phrases, SALT-31 est construit à partir de mini-dialogues courts, basés sur des scénarios, conçus pour préserver le contexte discursif, la pragmatique et les schémas de communication ancrés culturellement, courants dans les contextes quotidiens ougandais. L'ensemble de données contient 100 phrases en anglais organisées en 20 scénarios de communication typiques, chacun représenté comme une mini-séquence de cinq phrases. Il peut donc être utilisé pour évaluer à la fois la traduction automatique au niveau des phrases et des paragraphes, et comprend presque toutes les langues parlées dans un pays à forte diversité linguistique. Il est disponible à l'adresse hf.co/datasets/Sunbird/salt-31.

## 1 Introduction

Les ensembles de données d'évaluation jouent un rôle central dans l'avancement de la traduction automatique pour les langues à faibles ressources, en particulier dans les régions multilingues et linguistiquement diverses telles que l'Afrique. Les travaux antérieurs ont souligné que les progrès en NLP africain sont souvent limités non seulement par la capacité des modèles, mais aussi par la disponibilité de ressources d'évaluation représentatives et de haute qualité (Wilhelmina et al., 2020).

Dans de nombreux benchmarks existants, y compris les suites d'évaluation multilingues largement utilisées, les phrases sont présentées isolément. Bien qu’efficace pour mesurer l’adéquation lexicale ou syntaxique, une telle évaluation au niveau de la phrase échoue souvent à saisir des phénomènes de discours tels que la coréférence, la prise de tour, l’intention pragmatique et le sens culturellement ancré (Bawden et al., 2018; Voita et al., 2018; Goyal et al., 2022).

Cette limitation est particulièrement prononcée pour les langues ougandaises et d'autres langues africaines, qui sont principalement utilisées dans des contextes oraux, conversationnels et centrés sur la communauté. Des études récentes ont souligné la nécessité de protocoles d'évaluation sensibles au contexte et ancrés localement pour mieux refléter l'utilisation réelle de la langue dans les contextes africains (Joshi et al., 2020).

Le jeu de données d'évaluation SALT-31 a été développé pour combler cette lacune en introduisant une ressource d'évaluation sensible au contexte basée sur des scénarios de communication réalistes en Ouganda. S'appuyant sur l'initiative Sunbird African Language Technology (SALT) (Akera et al., 2022; SunbirdAI, 2023), SALT-31 met l'accent sur la qualité de l'évaluation, la diversité linguistique et la cohérence contextuelle plutôt que sur les grands corpus parallèles. L’ensemble de données cible 31 langues ougandaises, couvrant plusieurs familles linguistiques, et comprend en outre un petit nombre de langues régionales étroitement liées. Beaucoup de ces langues restent sévèrement sous-représentées dans les benchmarks de traduction automatique standard. Pour plusieurs d'entre elles, ce jeu de données représente la première fois qu'un texte parallèle accessible au public au-delà des traductions bibliques est rendu disponible.

Tableau 1: Scénarios de communication dans SALT-31, couvrant les modes de communication formels, informels et quotidiens

p01-01.png

Tableau 2 : Résumé de l'ensemble des données de l'évaluation SALT-31

p02-01.png

Tableau 3: Texte anglais généré pour le scénario 10 (guide pratique pour mécanicien ou constructeur)

Tout d'abord, assurez-vous que la tranchée de fondation a au moins deux pieds de profondeur et qu'elle est bien compactée avant de poser des briques.

Mélangez le ciment, le sable et les agrégats dans un rapport 1:2:4 pour un béton solide, en particulier pour les piliers.

Utilisez un niveau à bulle pour garder les murs droits et vérifiez l'alignement après quelques couches de briques.

Gardez le site propre et arrosez régulièrement le béton en durcissement pendant au moins sept jours pour prévenir les fissures.

Enfin, assurez-vous que tous les points électriques et de plomberie sont marqués clairement avant de plâtrer les murs.

Bien que les ensembles de données de référence multilingues tels que FLORES fournissent une large couverture des langues, ils sont généralement au niveau de la phrase et ne sondent donc pas directement la cohérence du discours à tour de rôle. De plus, ils ne capturent pas les types de communication pertinents pour le contexte local. SALT-31 complète de tels benchmarks en se concentrant sur des séquences courtes et cohérentes de cinq phrases qui permettent d'évaluer des phénomènes sensibles au contexte (par exemple, la cohérence des rôles, l'anaphore, l'intention pragmatique) dans des contextes de communication réalistes en Ouganda.

Ce document décrit les principes de conception, le pipeline de génération de données, le flux de travail de traduction et la publication de l'ensemble de données d'évaluation SALT-31. Nous résumons également son application dans l'évaluation du modèle de langage multilingue Sunflower (Akera et al., 2025), qui est actuellement déployé dans un environnement de production.

## 2 Données et Méthodes

Un aperçu de l'ensemble de données d'évaluation SALT-31, y compris sa taille, sa structure de scénario, sa couverture linguistique et son format de diffusion, est résumé au tableau 2.

## 2.1 Scénario et génération de séquence

Les données sources en anglais ont été générées à l'aide d'une invite structurée qui a demandé aux grands modèles de langage (LLMs) de produire des mini-séquences de cinq phrases pour des scénarios prédéfinis. Au total, 20 scénarios ont été définis, chacun donnant une séquence de cinq phrases, ce qui donne 100 phrases en anglais. Les LLMs n'ont été utilisés que pour générer du texte anglais de départ contrôlé ; les séquences finales ont été revues et sélectionnées manuellement, et toutes les traductions ont été produites par des locuteurs natifs.

Un exemple de scénario est la communication patient-médecin dans un contexte médical, où le dialogue capture les symptômes, les questions de suivi et le raisonnement clinique. D'autres scénarios incluent les salutations quotidiennes, les conversations informelles, les négociations commerciales, les interactions scolaires et les discussions communautaires. Un exemple pour le scénario 10, des instructions pratiques pour un constructeur, sont présentées dans le tableau 3.

Pour encourager la diversité stylistique et réduire les artefacts spécifiques aux modèles, plusieurs LLM ont été utilisés pour générer des séquences candidates, notamment GPT-4.5, GPT-4o, DeepSeek R1, LLaMA 3.3 70B, Mistral Large, Gemini 2 Flash et Claude Sonnet. Pour chaque scénario, les extrants ont été examinés et une seule séquence a été sélectionnée en fonction de la pertinence contextuelle, de l’ancrage culturel et de la naturalité linguistique pour l’Ouganda.

## 2.2 Structuration des données

Une fois finalisées, les 20 mini-séquences ont été compilées dans une feuille de calcul structurée, chaque ligne correspondant à une seule phrase anglaise et à des métadonnées la reliant à son scénario et à sa position de séquence. Ce format intermédiaire a facilité la traduction systématique et le contrôle de la qualité.

## 2.3 Traduction pilotée par la communauté

La traduction a été réalisée en collaboration avec des experts en éducation en langue maternelle, en développement de la lecture précoce et en politique linguistique. Les locuteurs natifs ont traduit les phrases anglaises en 31 langues cibles couvrant trois grandes familles : Bantu (17 langues), Nilotique (11 langues) et Central Soudanique (3 langues). Des langues représentatives de chaque famille sont présentées dans le Tableau 4 ; la liste complète des langues est fournie en Annexe B.

Les traductions ont mis l'accent sur la préservation du sens, un phrasé naturel et la pertinence culturelle plutôt que sur une transposition littérale mot à mot.

Pour garantir une qualité de référence, toutes les traductions ont fait l'objet d'un processus de vérification indépendant mené par le Département de linguistique, d'études de la langue anglaise et de compétences en communication. Des équipes de linguistes formés et de locuteurs natifs ont examiné chaque traduction pour la fidélité sémantique, la correction grammaticale, le naturel d'expression et la pertinence culturelle. Les divergences ont été résolues par un examen par consensus, en se référant à la source originale en anglais et au contexte de communication prévu pour chaque scénario. Ce processus de vérification à plusieurs étapes a fourni une couche supplémentaire d'assurance de la qualité au-delà de la traduction initiale, augmentant la confiance dans la fiabilité du SALT-31 en tant qu'ensemble de données d'évaluation de référence.

## 3 Résultats et discussion

L'évaluation SALT-31 couvre 20 domaines de communication distincts (Tableau 1), allant des consultations de santé aux contextes de vulgarisation agricole identifiés par consultation communautaire comme critiques pour l'utilisation des langues en Ouganda. Cette diversité permet d'évaluer les systèmes de TA à travers divers registres, des discours gouvernementaux formels aux négociations de marché informelles.

Le tableau 4 illustre la diversité linguistique capturée à travers ces scénarios en montrant une seule phrase en anglais du scénario 10 (guide pratique de construction) traduite dans des langues représentatives de trois grandes familles : Bantu (par exemple, Luganda, Lusoga), Nilotique (par exemple, Acholi, Lango), et Central Soudanique (par exemple, Lugbara, Ma'di). Ces traductions révèlent des différences structurelles systématiques dans l'ordre des mots, la complexité morphologique et l'accord de classe nominale ; des caractéristiques qui posent des défis distincts pour les systèmes de TA.

## 3.1 Performance du modèle de référence

Nous avons évalué des modèles propriétaires (GPT-4o, Gemini 2.5 Pro, Grok-3) et des alternatives à poids ouvert (Sunflower-14B/32B, DeepSeek-Chat, NLLB-1.3B) en utilisant chrF comme métrique primaire, qui capture mieux la similitude morphologique dans les langues agglutinantes que BLEU (Popović, 2015).

Le tableau 5 présente les performances moyennes sur les 31 langues. Les modèles Sunflower obtiennent les scores les plus élevés dans les deux directions de traduction, Sunflower-32B excellant dans la traduction du local vers l'anglais (chrF = 0,435) et Sunflower-14B obtenant les meilleurs résultats pour la traduction de l'anglais vers le local (chrF = 0,366). Notamment, ces modèles régionaux spécialisés surpassent considérablement les systèmes d'usage général de plus grande envergure. GPT-4o n'atteint que 0,354 chrF pour xx→en et 0,235 pour en→xx, malgré une échelle sensiblement plus grande.

Cet écart de performance reflète des défis fondamentaux dans l'apprentissage massivement multilingue. Les modèles à grande échelle entraînés sur des centaines de langues doivent allouer une capacité de paramètres limitée à travers des distributions diverses, ce qui entraîne souvent une performance réduite sur les langues peu dotées en ressources par rapport aux approches régionales ciblées (Conneau et al., 2020 ; Arivazhagan et al., 2019). Nos résultats suggèrent que la spécialisation régionale, en concentrant la capacité du modèle sur des langues linguistiquement apparentées au sein d'une zone géographique cohérente, peut donner des résultats supérieurs pour les langues sous-représentées.

## 3.2 Performance par famille de langues

Les performances varient systématiquement selon les familles de langues (Tableau 6). Alors que la plupart des modèles obtiennent des scores raisonnables sur les langues bantoues (chrF moyen 0,30-0,41), les performances se dégradent pour les langues nilotiques et soudaniques centrales. GPT-4o obtient un chrF de 0,323 sur les langues bantoues, mais chute à 0,139 pour les langues nilotiques et à 0,094 pour les langues soudaniques centrales. Cet écart de performance de 3 à 4 fois expose des inégalités importantes dans les systèmes de TA actuels.

En revanche, les modèles Sunflower maintiennent des performances plus cohérentes entre les familles, avec seulement une dégradation modeste du bantou (0,413) au nilotique (0,312) au soudanique central (0,299). Cette cohérence valide l'efficacité de l'entraînement sur des groupes de langues régionalement cohérents où les similitudes structurelles permettent un transfert interlingue même pour des langues extrêmement peu dotées en ressources.

## 3.3 Constatations de l'évaluation contextuelle

La structure de mini-séquence a permis une analyse qualitative des phénomènes de niveau discursif. L'inspection manuelle des résultats du modèle par des locuteurs natifs a révélé trois modèles d'échec récurrents dans les mini-séquences:

Erreurs de coréférence : Les modèles ont fréquemment échoué à maintenir une référence pronominale cohérente dans les phrases. Dans le scénario 5 (consultation médicale), les références au « patient » ont été traduites de façon incohérente dans la séquence de cinq phrases, changeant parfois de genre ou de nombre de façon incorrecte.

Incohérence des registres : Dans les scénarios formels (p. ex., scénario 13, discours du gouvernement), les modèles ont produit des registres mixtes, combinant de façon inappropriée des constructions familières et formelles dans la même séquence.

Désalignement culturel: Les termes techniques et les concepts spécifiques à la culture étaient souvent mal traduits. Dans le scénario 14 (conseils agricoles), les références aux pratiques agricoles traditionnelles étaient parfois rendues avec une terminologie urbaine ou formelle inappropriée pour les contextes de vulgarisation rurale.

Tableau 4 : Exemple de phrase du scénario 10 traduite dans trois familles de langues, illustrant la diversité typologique dans l’ordre des mots, la morphologie et les systèmes d’accord

p04-01.png

Tableau 5: Moyenne des scores chrF dans 31 langues. Les modèles régionaux spécialisés surpassent les systèmes à usage général malgré une taille plus petite

p04-02.png

Ces échecs soulignent la valeur de SALT-31 en tant qu'outil de diagnostic. Alors que les métriques agrégées fournissent des estimations de qualité utiles, l’évaluation au niveau du discours révèle des faiblesses systématiques dans la gestion du contexte, une exigence essentielle pour le déploiement des systèmes de MT dans des contextes de communication réels en Ouganda.

## 4 Conclusions

Nous avons introduit le jeu de données d'évaluation SALT-31, un benchmark de traduction automatique sensible au contexte couvrant 31 langues ougandaises issues des familles linguistiques bantoue, nilotique et soudanique centrale. Contrairement aux ensembles d'évaluation conventionnels au niveau des phrases, SALT-31 structure les tâches de traduction sous forme de séquences de cinq phrases tirées de 20 scénarios de communication réalistes qui reflètent l'utilisation authentique de la langue en Ouganda. L'option de regrouper les phrases ensemble en mini-documents permet d'évaluer les modèles en ce qui concerne la résolution de la coréférence, la cohérence du registre et les phénomènes d'ancrage culturel que les bancs d'essai au niveau de la phrase ne peuvent pas capturer. Comme le jeu de données est axé sur les contextes dans lesquels ces langues sont généralement utilisées, les métriques d'évaluation aident en tant qu'indicateurs diagnostiques de la capacité des modèles à gérer des applications pratiques du monde réel - même si la petite taille du jeu de données signifie que des évaluations plus approfondies, et en particulier des évaluations humaines par des locuteurs natifs, seraient généralement nécessaires pour évaluer la préparation au déploiement dans un environnement de production.

Tableau 6 : chrF moyen (en→xx) par famille de langues. Les modèles généralistes présentent une dégradation de performance de 2 à 3 fois pour les langues non-Bantoues, tandis que Sunflower maintient une qualité plus constante entre les familles

p04-03.png

L'évaluation des systèmes de TA état de l'art sur SALT-31 révèle des écarts de performance substantiels. Alors que les modèles spécialisés régionaux comme Sunflower atteignent des performances robustes dans tous les groupes, les systèmes à usage général sont sous-performants malgré leur échelle. Nous avons observé une dégradation drastique des performances pour tous les modèles lors de la réalisation de la traduction automatique sur les langues les moins dotées en ressources, pour lesquelles très peu de données d'entraînement sont disponibles.

Les travaux futurs élargiront SALT-31 pour couvrir les motifs d'alternance codique, la variation dialectale et les modalités de la parole, permettant l'évaluation des systèmes de reconnaissance vocale (parole vers texte), essentiels pour l'Ouganda où de nombreuses langues restent principalement orales. SALT-31 est publié ouvertement sur Hugging Face pour permettre une évaluation reproductible et un benchmarking comparatif.

## Limites

SALT-31 est petit (100 phrases en anglais) et est conçu pour une évaluation contrôlée, sensible au contexte et une utilisation diagnostique, plutôt que d'être un ensemble de données qui soutiendrait une évaluation fine ou un entraînement de modèle. Bien que les scénarios aient été sélectionnés pour refléter une communication réaliste en Ouganda, ils ne peuvent pas couvrir tous les registres sociolinguistiques, les variations dialectales ou les schémas de passage d'une langue à l'autre présents à travers les 31 langues. Les expansions futures augmenteront la diversité des scénarios, intégreront des contextes plus longs et incluront des protocoles d'évaluation supplémentaires impliquant des jugements humains.

## Remerciements

Nous reconnaissons la contribution des linguistes, éducateurs et traducteurs de l'Université Makerere, dont l'expertise a rendu ce jeu de données possible. Nous remercions également l’équipe Sunbird AI pour son soutien dans la préparation, l’hébergement et l’évaluation des ensembles de données.

## Références

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, and 1 others. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, and 1 others. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Rachel Bawden, Rico Sennrich, Alexandra Birch, and Barry Haddow. 2018. Evaluating discourse phenomena in neural machine translation. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 1304-1313.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th annual meeting of the association for computational linguistics, pages 8440-8451.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522-538.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. arXiv preprint arXiv:2004.09095.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392-395.

SunbirdAI. 2023. Salt: Sunbird african language technology. https://github.com/SunbirdAI/salt.

Elena Voita, Pavel Serdyukov, Rico Sennrich, and Ivan Titov. 2018. Context-aware neural machine translation learns anaphora resolution. arXiv preprint arXiv:1805.10163.

Nekoto Wilhelmina, Marivate Vukosi, Matsila Tshinondiwa, Fasubaa Timi, Fagbohungbe Taiwo, Akinola Solomon Oluwole, Muhammad Shamsuddeen, Kabenamualu Salomon Kabongo, Osei Salomey, Sackey Freshia, and 1 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144-2160.

## 5 Annexes

## Un prompt utilisé pour la génération de scénarios

Nous avons utilisé le prompt suivant pour générer des mini-séquences en anglais pour tous les scénarios :

You are helping design a multilingual evaluation set for machine translation for use in Uganda. For each scenario, create a short dialogue or paragraph consisting of exactly 5 sentences, capturing natural, contextually realistic communication that would make sense in a Ugandan context. Use plain, accessible language, and keep the tone appropriate to the scenario (e.g., professional for business, conversational for daily life, etc.).

## B Liste complète des langues

Le tableau 7 présente la liste complète des 31 langues cibles, classées par famille de langues.

p06-01.png

Tableau 7 : Liste complète des 31 langues cibles dans SALT-31, organisée par famille de langues.
