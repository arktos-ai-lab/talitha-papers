> Machine translation (fr) of "Beyond Generalization :Evaluating Multilingual LLMs for Yorùbá Animal Health Translation" by Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara, Olubayo Adekanmbi, https://aclanthology.org/2025.africanlp-1.28/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Au-delà de la généralisation : évaluation des LLM multilingues pour la traduction en santé animale en yorùbá

Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara, Olubayo Adekanmbi

**Affiliations**  
Godwin Adegbehingbe, Anthony Soronnadi, Ife Adebara,Olubayo Adekanmbi  
Research & Innovation Department  
Data Science Nigeria  
Lagos, Nigeria  


## Résumé

La traduction automatique (TA) a considérablement progressé pour les langues bien dotées, mais la traduction de domaines spécialisés reste un défi pour les langues peu dotées. Cette étude évalue la capacité des modèles multilingues état de l'art à traduire des rapports de santé animale de l'anglais vers le yorùbá, une tâche cruciale pour la communication vétérinaire dans les régions défavorisées. Nous avons constitué un jeu de données de 1 468 phrases parallèles et comparé plusieurs modèles de TA en configuration zero-shot et après réglage fin. Nos résultats indiquent des limitations substantielles dans leur capacité à généraliser à la traduction spécifique au domaine, avec des erreurs communes découlant de l'inadéquation du vocabulaire, de la rareté des données d'entraînement et de la complexité morphologique. L'ajustement améliore les performances, en particulier pour le modèle NLLB 3.3B, mais des défis persistent dans la préservation de l'exactitude technique. Ces résultats soulignent la nécessité d'adopter des approches plus ciblées en matière de LLM multilingues et culturellement adaptés aux langues africaines.

## 1 Introduction

La traduction automatique (MT) a le potentiel d'améliorer la communication dans les langues africaines, mais la plupart des modèles de pointe sous-performent dans des domaines spécialisés. Les communautés de langue yorùbá comptent sur des traductions vétérinaires précises pour la surveillance des maladies et la santé du bétail. Cependant, les modèles génériques de MT ont du mal avec les termes techniques et les complexités tonales. Cette étude évalue les modèles de MT pour la traduction spécifique au domaine, en soulignant les défis et les améliorations par le réglage fin.

## 2 Travaux connexes

Les progrès récents de la traduction automatique (TA) ont considérablement amélioré la traduction dans les langues à faibles ressources grâce à l’apprentissage par transfert et aux techniques de TA non supervisée. Pour les langues africaines, en particulier le Yorùbá, les modèles multilingues pré-entraînés comme mT5 et mBART (Lee et al., 2022) ont montré des résultats prometteurs lorsqu'ils sont affinés sur des données Yorùbá (Adelani et al., 2022). Cependant, des défis persistent dans les applications spécifiques à un domaine, en particulier dans les domaines spécialisés tels que la santé animale, où les terminologies standardisées sont souvent absentes ou sous-développées (Abenet). Les systèmes de TA existants tels que NLLB et Google Translate produisent fréquemment des traductions erronées des termes techniques, soulignant la nécessité d'un affinement spécifique au domaine (Adebara et Abdul-Mageed, 2022). Pour faire face à la rareté des données dans les systèmes de MT à faibles ressources, les chercheurs ont exploré diverses techniques d’augmentation. La rétrotraduction s’est révélée prometteuse en créant des données parallèles synthétiques à partir de contenu monolingue dans la langue cible (Jauregi Unanue et Piccardi, 2020), bien que son efficacité pour préserver l’exactitude technique reste incertaine pour les traductions spécifiques à un domaine (Baruah et Singh, 2022). Des techniques de génération de données synthétiques ont été étudiées pour la TA neuronale (Tonja et al., 2023), tandis que des stratégies de type humain-dans-la-boucle incorporant des experts du domaine (Nunes Vieira, 2019) sont devenues des approches cruciales pour améliorer la qualité de la traduction, en particulier dans les domaines spécialisés (Yang et al., 2023). L'évaluation des systèmes de MT dans des domaines spécialisés nécessite des approches d'évaluation complètes qui vont au-delà des mesures traditionnelles. Bien que des métriques telles que BLEU, AfriComet et chrF fournissent des informations sur différents aspects de la qualité de la traduction, (Zappatore et Ruggieri, 2023) soutiennent que les domaines spécialisés comme la TA biomédicale nécessitent des stratégies d'évaluation sur mesure mettant l'accent sur l'exactitude terminologique et l'utilisabilité pratique. Pour la traduction de la santé animale en Yorùbá, ces métriques offrent collectivement un cadre d'évaluation multifacette : BLEU mesure le chevauchement des n-grammes, AfriComet prend en compte l'exactitude sémantique dans les langues africaines, et chrF capture la précision au niveau des caractères, particulièrement précieuse pour les langues morphologiquement riches comme le Yorùbá.

## 3 Ensemble de données et méthodologie

Nous introduisons VetYorùbá, un corpus soigneusement sélectionné de 1 468 phrases parallèles anglais-yorùbá, issues de rapports de santé vétérinaire. Le prétraitement des données a inclus une normalisation pour gérer l'orthographe tonale du Yorùbá. Nous avons évalué plusieurs modèles de TA, y compris NLLB 3.3B (Team et al., 2022), AfriTeVa (Jude Ogundepo et al., 2022) et mT0, dans des conditions zero-shot et après réglage fin. Des métriques telles que BLEU, chrF et AfriComet ont été utilisées pour évaluer la qualité de la traduction. Nous avons collecté nos données auprès de trois sources principales : les rapports de l'Organisation mondiale de la santé animale (OMSA) axés sur sept maladies épidémiologiquement significatives dans la région : la rage, la grippe aviaire, la maladie de Newcastle, la fièvre aphteuse (FA), la peste porcine africaine (PPA), la tuberculose bovine et la peste des petits ruminants (PPR). Documentation de l'Organisation des Nations Unies pour l'alimentation et l'agriculture (FAO) couvrant les pratiques de santé animale, les mesures préventives et les protocoles de gestion des épidémies, sélectionnée pour améliorer la portée terminologique du corpus. Données épidémiologiques en temps réel extraites à l’aide de PADI-Web (Valentin et al., 2020), un outil de surveillance événementiel qui agrège des informations provenant de sources structurées (rapports officiels) et non structurées (articles de presse, médias sociaux) (Oladipo et al., 2023). Nous nous sommes efforcés de maintenir une représentation équilibrée des différents contextes de maladies et des catégories de bétail. Des vétérinaires ont facilité la curation des données, tandis que des locuteurs natifs de Yorùbá ont traduit les phrases. Les traductions ont ensuite été validées par des vétérinaires parlant couramment le Yorùbá.

p02-01.png

Tableau 1: Répartition des ensembles de données et rapport type-jeton (TTR) pour les phrases en anglais et en yoruba

## 4 Résultats et discussion

La traduction zéro-shot a donné de mauvais résultats dans tous les modèles, avec NLLB 3.3B obtenant un score BLEU de 2,9. Le réglage fin a amélioré les performances de manière significative, augmentant BLEU à 45,89 pour NLLB 3.3B et améliorant les scores chrF et AfriComet. Cependant, des erreurs de traduction ont persisté, en particulier dans les termes vétérinaires complexes et les variations tonales. Ces résultats mettent en évidence les limites des grands modèles de langage à usage général dans la gestion des langues spécifiques à un domaine et peu dotées de ressources.

p02-02.png

Figure 1 : Performance du modèle de TA sur la traduction en santé animale du yoruba

La performance des modèles de traduction automatique évalués a été quantifiée à l'aide des métriques BLEU (Papineni et al., 2002), chrF (Popović, 2015) et AfriComet (Wang et al., 2024) dans des conditions à la fois zero-shot et avec réglage fin. Globalement, l'ajustement fin sur notre jeu de données spécifique au domaine de 1 468 paires de phrases anglais–yorùbá a entraîné des améliorations marquées sur toutes les métriques. Dans le cadre du paramétrage zero-shot, les modèles ont généralement affiché de faibles performances, beaucoup ayant du mal à produire des traductions cohérentes dans le domaine spécialisé de la santé animale. mT0 a obtenu un score BLEU de 11,57, tandis que d'autres modèles tels que Afri-mT5 et AfriTeVa_v2 ont enregistré des scores BLEU proches de zéro (0,0003 et 0,005, respectivement). L'ajustement fin des modèles sur le jeu de données vétérinaires soigneusement sélectionné a considérablement amélioré la qualité de la traduction. Le score BLEU du modèle mT0 s'est amélioré à 15,9, tandis que NLLB 3.3B a affiché le gain le plus spectaculaire, passant de 2,9 à 45,89. Cette amélioration s'est constamment reflétée dans les scores chrF, avec NLLB 3.3B passant de 19,47 à 66,85. La métrique AfriComet a encore soutenu ces améliorations, en particulier pour NLLB 3.3B et la base AfriTeVa, dont les scores après ajustement fin de 62 et 35, respectivement, signifiaient un meilleur alignement sémantique et une meilleure exactitude contextuelle dans les traductions. Les améliorations substantielles observées dans les modèles clés, en particulier NLLB 3.3B, confirment que l'ajustement fin peut atténuer les limites de la traduction zero-shot (Alabi et al., 2022) et conduire à des traductions plus exactes et fiables du contenu technique en yorùbá.

## 5 Conclusion et travaux futurs

Cette étude souligne les défis de l'application des LLM multilingues à des tâches de traduction spécialisées en langues africaines. Bien que l'ajustement fin améliore les performances, des limitations clés subsistent, soulignant la nécessité d'approches sur mesure intégrant des caractéristiques linguistiques telles que le ton et la morphologie.

La recherche future se concentrera sur l'expansion des corpus spécifiques à un domaine et le développement de modèles centrés sur l'Afrique pour les tâches de traduction technique en santé animale.

## Références

T. A. Abenet. Bridging the gap: Legal and medical translation in African indigenous languages. In Proceedings of ...

I. Adebara and M. Abdul-Mageed. 2022. Towards afro-centric nlp for african languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

D. I. Adelani, J. O. Alabi, A. Fan, J. Kreutzer, X. Shen, M. Reid, D. Ruiter, D. Klakow, P. Nabende, E. Chang, et al. 2022. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the North American Chapter of the Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Rupjyoti Baruah and Anil Kumar Singh. 2022. A Clinical Practice by Machine Translation on Low Resource Languages. CRC Press eBooks.

I. Jauregi Unanue and M. Piccardi. 2020. Pretrained language models and backtranslation for English-Basque biomedical neural machine translation. In Proceedings of the Fifth Conference on Machine Translation, pages 826–832, Online. Association for Computational Linguistics.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, Kelechi Ogueji, and Jimmy Lin. 2022. AfriTeVA: Extending ?small data? pretraining approaches to sequence-to-sequence models. In Proceedings of the Third Workshop on Deep Learning for Low-Resource Natural Language Processing, pages 126–135, Hybrid. Association for Computational Linguistics.

En-Shiun Annie Lee, Sarubi Thillainathan, Shravan Nayak, Surangika Ranathunga, David Ifeoluwa Adelani, Ruisi Su, and Arya D. McCarthy. 2022. Pretrained multilingual sequence-to-sequence models: A hope for low-resource language translation? In Findings of the Association for Computational Linguistics: ACL 2022, pages 58–67, Dublin, Ireland. Association for Computational Linguistics.

Lucas Nunes Vieira. 2019. Post-Editing of Machine Translation, pages 319–335.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

K. Papineni, S. Roukos, T. Ward, and W.-J. Zhu. 2002. BLEU: A method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, and Angela Fan. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

A. L. Tonja, O. Kolesnikova, A. Gelbukh, and G. Sidorov. 2023. Low-resource neural machine translation improvement using source-side monolingual data. Applied Sciences, 13(1201).

Sarah Valentin, Elena Arsevska, Sylvain Falala, Jocelyn de Goër, Renaud Lancelot, Alizé Mercier, Julien Rabatel, and Mathieu Roche. 2020. Padi-web: A multilingual event-based surveillance system for monitoring animal infectious diseases. Computers and Electronics in Agriculture, 169:105163.

Jiayi Wang, David Ifeoluwa Adelani, and Agrawal. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. Preprint, arXiv:2311.09828.

Xinyi Yang, Runzhe Zhan, Derek F. Wong, Junchao Wu, and Lidia S. Chao. 2023. Human-in-the-loop machine translation with large language model. In Proceedings of Machine Translation Summit XIX, Vol. 2: Users Track, pages 88–98, Macau SAR, China. Asia-Pacific Association for Machine Translation.

M. Zappatore and G. Ruggieri. 2023. Adopting machine translation in the healthcare sector: A methodological multi-criteria review. Computer Speech & Language, page 101582.
