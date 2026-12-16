> Machine translation (fr) of "Sudanese-Flores: Extending FLORES+ to Sudanese Arabic Dialect" by Hadia Mohmmedosman Ahmed Samil, David Ifeoluwa Adelani, https://aclanthology.org/2026.africanlp-main.25/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Sudanese-Flores : Extension de Flores+ au dialecte arabe soudanais

Hadia Mohmmedosman Ahmed Samil, David Ifeoluwa Adelani

**Affiliations**  
Hadia Mohmmedosman Ahmed Samil  
Mila - Quebec AI Institute, Montreal, Canada  
  
David Ifeoluwa Adelani  
Mila - Quebec AI Institute, McGill University & Canada CIFAR AI Chair  


## Résumé

Dans ce travail, nous introduisons Sudanese-Flores, une extension du benchmark populaire Flores+ de traduction automatique (MT) au dialecte arabe soudanais. Nous traduisons les splits DEV et DEVTEST de l’ensemble de données en arabe standard moderne dans le dialecte soudanais correspondant, ce qui donne un total de 2 009 phrases. Bien que le dialecte ait été récemment introduit dans Google Translate, il n'existe aucun benchmark disponible dans ce dialecte malgré le fait qu'il soit parlé par plus de 40 millions de personnes. Notre évaluation sur GPT-4.1, Gemini 2.5 Flash et les modèles open-weight (LLaMA-3.3 70B et Qwen-3 80B) a montré que, bien que les performances de l'anglais vers l'arabe soient impressionnantes (plus de 23 BLEU), ils ont du mal avec le dialecte soudanais (moins de 11 BLEU) en configuration zero-shot. Dans le scénario few-shot, nous n'avons obtenu qu'une légère amélioration des performances.

## 1 Introduction

L'arabe soudanais est une variété largement parlée au Soudan, mais il reste sous-représenté dans les ressources de traitement du langage naturel (NLP), limitant la recherche sur la traduction automatique et la modélisation multilingue pour cette langue. Malgré l’intérêt croissant pour les langues à faibles ressources et les dialectes arabes, la plupart des benchmarks de TALN se concentrent sur l’arabe standard moderne (MSA) ou d’autres dialectes largement parlés, laissant l’arabe soudanais largement inexploré. Cet écart motive le besoin de jeux de données parallèles qui permettent une évaluation systématique des modèles de traduction automatique pour l'arabe soudanais.

Dans ce travail, nous présentons Sudanese-Flores, une extension du benchmark d’évaluation Flores+ qui s’appuie sur Flores-200 (NLLB-Team et al., 2022) avec des traductions en arabe soudanais pour toutes les phrases de l’ensemble de données DEV & DEVTEST original. Nos nouvelles données sont principalement traduites de l'arabe standard moderne (MSA), avec une vérification supplémentaire de la division originale en anglais. Le Sudanese-Flores permet la traduction entre l'arabe soudanais et toutes les autres >200 langues de FLORES, y compris les six directions : MSA ↔ arabe soudanais, arabe soudanais ↔ anglais et MSA↔ anglais. Notre nouvel ensemble de données préserve la diversité des domaines et des types de phrases présents dans FLORES+, assurant une large représentation linguistique et culturelle.

Nous réalisons des expériences de traduction automatique zéro-shot en utilisant des modèles propriétaires (GPT-4.1, Gemini 2.5 Flash) ainsi que des modèles à poids ouverts (LLaMA-3.3, Qwen-3) pour équilibrer l'évaluation des performances et la reproductibilité. La qualité de la traduction est évaluée à l'aide des métriques BLEU et ChrF, mettant en évidence à la fois les forces et les faiblesses dans différentes directions. Nos expériences montrent que les LLM peinent à traduire de l'anglais vers l'arabe soudanais par rapport à l'arabe standard moderne (MSA), avec une chute de performance de plus de 13,0 points BLEU. Nos résultats mettent en évidence la nécessité d'étendre les capacités de traduction automatique à des langues et dialectes à faibles ressources. En publiant Sudanese-Flores, nous fournissons un benchmark qui permet la recherche reproductible, soutient le développement de modèles NLP multilingues inclusifs, et contribue à l'extension de la couverture NLP aux langues et dialectes sous-représentés.

## 2 Travaux connexes

La recherche sur le TALN arabe s’est traditionnellement concentrée sur le MSA, négligeant souvent les variétés dialectales. Alors que davantage de dialectes arabes africains sont représentés dans des ensembles de données à grande échelle tels que Flores-200 (NLLB-Team et al., 2022) et SIB-200 (Adelani et al., 2024) (arabe tunisien, arabe marocain et arabe égyptien), l’arabe soudanais n’est pas couvert. En général, l’arabe soudanais est particulièrement sous-représenté dans la recherche sur le TALN, comme la traduction automatique, l’analyse des sentiments et la reconnaissance vocale. Les corpus dialectaux existants qui incluent l'arabe soudanais (Jarrar et al., 2022) sont relativement petits et principalement conçus pour l'analyse morphologique plutôt que pour la TA, ce qui souligne le besoin de jeux de données plus grands et axés sur la traduction. De même, d’autres données de pré-entraînement à grande échelle couvrant plus de 400 langues, telles que FineWeb2 (Penedo et al., 2025) et MADLAD-400 (Kudugunta et al., 2023), n’incluent pas le dialecte soudanais.

p02-01.png

Tableau 1 : Exemples de phrases de Sudanese-FLORES. Dans la colonne de l'arabe soudanais, les mots spécifiques au dialecte sont mis en gras pour montrer les différences linguistiques par rapport au MSA. Ces mots reflètent des choix lexicaux locaux (par exemple, زول ، الكدايس ، الشفع) et illustrent des expressions authentiques de l'arabe soudanais capturées dans le jeu de données. À notre connaissance, ces mots ne sont utilisés qu'au Soudan.

## 3 Dataset et configuration expérimentale

## 3.1 Création d'ensembles de données

Le Sudanese-Flores a été créé par un seul locuteur natif soudanais, trilingue (parle anglais, arabe et dialecte soudanais). Les traductions représentent la variété dialectale de Khartoum/Soudan central, qui est largement comprise à travers le Soudan et les régions voisines. L'ensemble de données contient 1 012 phrases dans l'ensemble DEV et 997 phrases dans l'ensemble DEVTEST. Bien qu'elle soit fluente dans les trois langues, pour faciliter la traduction, elle a traduit l'arabe en soudanais puisqu'ils sont étroitement liés. Dans les cas où le texte du MSA était ambigu, la source anglaise a été consultée pour s'assurer que le sens était préservé. Cette traduction a pris entre trois et quatre semaines, avec des commentaires d'autres locuteurs natifs au cours du processus. Le tableau 1 fournit des exemples qui mettent en évidence certaines différences entre le MSA et le dialecte arabe soudanais.

En outre, 100 phrases ont été sélectionnées au hasard pour vérification par un deuxième locuteur natif, qui a confirmé que chaque phrase préservait le sens original et utilisait un arabe soudanais naturel. Nous notons qu'il n'y a pas de façon standardisée d'écrire l'arabe soudanais et que certaines lettres ont la même prononciation. Ces différences dans l'écriture ne causent pas de problèmes dans la compréhension, et les lecteurs peuvent interpréter clairement le sens de toutes les phrases.

## 3.2 Configuration des expériences

Nous avons sollicité deux LLMs de premier plan avec des prompts en zero-shot et en few-shot (5-shots) : GPT-4.1 et Gemini 2.5 Flash. De plus, nous évaluons également les grands modèles de langage à poids ouverts, y compris Llama-3.3 et Qwen-3, afin d'améliorer la reproductibilité et l'accessibilité. Nous faisons usage d'une seule invite. Le même modèle d'invite est utilisé pour tous les modèles et toutes les directions de traduction. Le prompt que nous avons utilisé est très simple, obtenu à partir de l'article AfroBench (Ojo et al., 2025) :

p02-03.png

Pour le few-shot, nous avons ajouté cinq exemples du jeu DEV dans l'invite. Nous notons que, bien que le prompting few-shot (quelques exemples) puisse améliorer les performances dans certains cas, il peut également affecter négativement les résultats, en particulier pour la traduction dialectale, ce qui suggère que le prompting few-shot (quelques exemples) ne se généralise pas systématiquement dans toutes les directions de traduction pour l'arabe soudanais.

p03-01.png

Tableau 2 : Performance BLEU / ChrF++ de la traduction MT sur Sudanese-Flores dans six directions de traduction : dialectes arabes → anglais (arb-eng & apd-eng), anglais → dialectes arabes (eng-arb & eng-apd), et arabe standard (MSA) ↔ arabe soudanais (apd-arb & arb-apd). Les résultats sont rapportés sur l'ensemble DEVTEST. Les meilleurs résultats sont en gras et les deuxièmes meilleurs sont soulignés.

Nous évaluons six directions de traduction pour évaluer de manière exhaustive les performances du modèle: MSA↔anglais, arabe soudanais↔anglais et MSA↔arabe soudanais. Les directions de langue indiquées dans le tableau 1 sont classées par paires source-cible et incluent toutes les combinaisons de arb, apd et eng.

## 3.3 Métriques d'évaluation

Nous mesurons la qualité de la traduction en utilisant BLEU (SacreBLEU) (Post, 2018) et ChrF++ (Popović, 2017).

## 4 Résultats et discussion

Le tableau 2 montre les résultats de GPT-4.1 et Gemini 2.5 Flash ainsi que des modèles open-weight (Llama-3.3 et Qwen-3) sur Sudanese-Flores dans des configurations zero-shot et few-shot à travers les six directions de traduction. Les résultats sont rapportés sur le split DEVTEST en utilisant les métriques BLEU et ChrF.

GPT-4.1 surpasse généralement Gemini 2.5 Flash

Dans les paramètres zero-shot, nous constatons que GPT-4.1 est capable de mieux traduire que Gemini-2.5 Flash dans presque toutes les directions, sauf arb-apd. Dans la direction apd-eng, l'écart de performance en points BLEU est de plus de +10, cependant, dans eng-apd, il est plus faible. Ce résultat est similaire à l’observation d’AfroBench-Lite (Ojo et al., 2025)

Les LLM propriétaires sont systématiquement meilleurs que les LLM ouverts

Dans presque toutes les configurations, nous constatons que les LLM propriétaires tels que GPT-4.1 et Gemini 2.5 Flash offrent de meilleures performances que les LLM ouverts tels que Llama 3.3 70B et Qwen 3 80B.

Cependant, avec peu de tirés, il y a une augmentation significative des performances pour Llama 3.3 70B avec au moins une augmentation de +2.0 pour la direction vers le dialecte soudanais, surtout pour la direction arb-apd. D'autre part, les gains de Qwen 3 80B après few-shot ne sont pas cohérents et souvent plus petits.

La traduction de l'anglais vers le dialecte soudanais est difficile.

Nous constatons un écart important de performance entre la traduction de l'eng-arb et de l'eng-apd, avec une baisse de près de -17 points BLEU avec GPT-4.1 et de -13 points avec Gemini-2.5 Flash en configuration zero-shot. Une dégradation similaire est observée pour les modèles à poids ouverts, indiquant que la traduction vers l'arabe soudanais reste un défi pour différentes familles de modèles. De manière surprenante, le few-shot n'a pas semblé aider beaucoup bien qu'il y ait quelques légères améliorations.

La traduction du dialecte soudanais vers l'anglais semble plus facile.

Étant donné la similarité du MSA et du dialecte soudanais, il n'est pas surprenant que les LLM soient capables de traduire facilement vers l'anglais. Bien que la performance soit inférieure à celle du MSA, elle est sensiblement élevée (c'est-à-dire plus de 32 BLEU avec GPT-4.1 et plus de 21 BLEU avec Gemini). Cette tendance est cohérente entre les modèles, bien que la performance reste inférieure à la traduction de MSA.

Few-shot n'est pas très utile, et peut même nuire aux performances

La direction la plus facile que nous trouvons est du MSA vers le soudanais, et vice versa. Cependant, avec le few-shot, cela aide parfois dans le sens apd-arb, tandis que dans d'autres cas, cela nuit gravement aux performances lors de la génération en arabe soudanais. Cela suggère en outre que l'amorçage few-shot ne se généralise pas de manière cohérente d'une direction de traduction à l'autre pour l'arabe soudanais. Nous laissons une étude plus approfondie des stratégies de prompting pour les travaux futurs.

p04-01.png

Tableau 3 : Analyse qualitative des erreurs dans toutes les directions de traduction. Chaque entrée affiche la phrase source, la sortie du modèle, la référence, le type d'erreur et les observations décrivant l'écart. Les écarts spécifiques à la dialecte ou stylistiques sont mis en évidence dans la colonne des observations; les mots spécifiques au Soudan sont en gras dans la sortie du modèle.

## 5 Analyse qualitative des erreurs

Pour mieux comprendre le comportement du modèle sur les données dialectales, nous effectuons une analyse qualitative des erreurs avec des exemples représentatifs présentés dans le tableau 3. Le modèle présente des hallucinations MSA occasionnelles lors de la traduction de l'arabe soudanais, en insérant des formes standard non présentes dans la source. Pour les sorties en arabe soudanais, les erreurs concernent principalement la réalisation dialectale, y compris les choix lexicaux incohérents et l'affaiblissement des expressions idiomatiques ou des marqueurs morphologiques spécifiques au Soudan, tandis que le sens fondamental est préservé. Globalement, les erreurs sont largement stylistiques plutôt que sémantiques et sont les plus prononcées dans les directions liées au soudanais en raison de la variabilité dialectale et des données d'entraînement limitées.

## 6 Conclusion

Dans cet article, nous introduisons Sudanese-Flores, un nouveau benchmark qui étend Flores-200 au dialecte arabe soudanais. Nos évaluations montrent clairement la nécessité d'un tel benchmark, puisque les LLMs actuels ont du mal à générer le dialecte soudanais, surtout lors de la traduction de l'anglais, qui est également une langue officielle au Soudan.

## 7 Remerciements

Cette recherche a été soutenue par la subvention P2v5 de l'Institut Mila-Quebec AI. Nous sommes reconnaissants du soutien de Siva Reddy tout au long du projet.

## Limites

Bien que Sudanese-Flores offre un benchmark précieux pour la traduction automatique (MT) de l'arabe soudanais, il présente certaines contraintes inhérentes. L'ensemble de données a été principalement créé par un seul locuteur natif, ce qui peut limiter la variation dialectale, bien que nous ayons inclus la vérification d'un deuxième locuteur natif pour assurer le naturel. La taille du jeu de données (2 009 phrases) est modeste, reflétant la nature des ressources limitées de ce dialecte, mais elle est suffisante pour le benchmarking et l'évaluation. Notre concentration sur le dialecte de Khartoum/Soudan central assure une intelligibilité large à travers le Soudan, bien que des variations régionales puissent exister. Enfin, l'orthographe de l'arabe soudanais n'est pas entièrement standardisée, ce qui peut affecter l'évaluation de surface mais n'entrave pas la compréhension sémantique.

## Considérations éthiques

Nous privilégions l'intégrité linguistique et culturelle de l'arabe soudanais. Les traductions ont été réalisées par un locuteur natif et vérifiées par un second locuteur natif pour garantir l'exactitude et la naturalité. L'ensemble de données ne contient aucune information personnellement identifiable ou contenu sensible. Les utilisateurs doivent être conscients que les modèles de TA peuvent reproduire des biais présents dans leurs données d'entraînement; une évaluation attentive est conseillée lors de l'application de modèles dans des contextes réels impliquant ce dialecte.

## Références

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226-245, St. Julian's, Malta. Association for Computational Linguistics.

Mustafa Jarrar, Fadi A. Zaraket, Tymaa Hammouda, Daanish Masood Alavi, and Martin Wählisch. 2022. Lîsan: Yemeni, iraqi, libyan, and sudanese arabic dialect corpora with morphological annotations. Preprint, arXiv:2212.06468. Accessed: 2025-12-20.

Sneha Kudugunta, Isaac Rayburn Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. MADLAD-400: A multilingual and document-level large audited dataset. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

NLLB-Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095, Vienna, Austria. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all — adapting pre-training data processing to every language. In Second Conference on Language Modeling.

Maja Popović. 2017. chrF++: Towards character and word n-gram F-score for automatic mt evaluation. In Proceedings of the Second Conference on Machine Translation, pages 568-575. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191. Association for Computational Linguistics.
