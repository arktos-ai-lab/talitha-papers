> Machine translation (fr) of "Multilingual Data from the Agricultural Domain: Presenting the NWU-Pula/Imvula Corpora" by Tanja Gaustad, Cindy McKellar, Martin J. Puttkammer, https://upjournals.up.ac.za/index.php/dhasa/article/view/6739, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Données multilingues du domaine agricole : présentation des corpus NWU-Pula/Imvula

Tanja Gaustad, Cindy McKellar, Martin J. Puttkammer

**Affiliations**  
Tanja Gaustad and Cindy McKellar and Martin J. Puttkammer  
Centre for Text Technology (CTexT)  
North-West University  
Potchefstroom, South Africa  


## Résumé

Cet article présente de nouveaux corpus multilingues du domaine agricole pour sept langues sud-africaines, à savoir l'afrikaans, l'anglais, l'isiXhosa, l'isiZulu, le sesotho, le sesotho sa Leboa et le setswana, basés sur le magazine Pula/Imvula. Après le prétraitement, les données ont été automatiquement segmentées en phrases, tokenisées, lemmatisées et annotées avec des informations de catégorie grammaticale à l'aide des services disponibles à l'adresse https://v-ctx-lnx7.nwu.ac.za/. Les ressources finales, comprenant entre 774k et 1,38M tokens par langue, sont incluses sur la plateforme de corpus Corpus Cooperative à l'Université du Nord-Ouest (COCO@NWU) à l'adresse https://coco.nwu.ac.za/ sous forme de corpus consultables. En outre, les données peuvent être mises à disposition sous forme de fichiers texte à des fins de recherche sur demande. Pour mettre en évidence la valeur de cette collection de données spécifique au domaine agricole par rapport à des données plus générales, nous incluons également certaines statistiques basées sur le corpus et des comparaisons avec des recherches antérieures.

## 1 Introduction

Comme l'a déjà souligné Hanks (2000), l'usage de la langue dépend du domaine. Par exemple, la lexicographie (Drouin, 2004), l’apprentissage des langues (Barrière, 2009) et la traduction automatique (van Noord et al., 2022) bénéficient grandement des corpus spécifiques au domaine. Les jeux de données spécifiques au domaine sont des collections de données adaptées à un domaine ou à une application particulière. Ces jeux de données se concentrent sur des types distincts de contenu, d'informations, de formats ou de cas d'utilisation pertinents pour un domaine, tels que les soins de santé, la finance ou, dans notre cas, l'agriculture. Par exemple, un ensemble de données financier pourrait contenir des enregistrements de transactions signalés pour fraude, ou un ensemble de données de questions-réponses pourrait contenir des données adaptées aux dossiers médicaux et aux diagnostics liés. Contrairement aux jeux de données généralistes, les jeux de données spécifiques au domaine traitent des problèmes de niche : leur valeur réside dans la capture de motifs du monde réel pertinents pour un domaine et introuvables dans des données génériques, ce qui permet aux modèles d'exécuter des tâches propres à ce domaine avec une plus grande exactitude.

Actuellement, à l'ère des grands modèles de langage (LLMs), on s'appuie sur de grandes quantités de données hétérogènes générales, en supposant implicitement que différents domaines seront couverts grâce au volume. Pour les langues avec moins de données, cependant, la couverture des différents domaines sera généralement (très) faible. Comme la plupart des langues sud-africaines sont considérées comme sous-dotées en ressources, des corpus spécifiques au domaine peuvent, espérons-le, apporter une valeur ajoutée au développement de solutions d'apprentissage automatique et d'IA, par exemple pour l'ajustement fin de LLM, dans des domaines importants pour la vie quotidienne.

L’un de ces domaines est l’agriculture : les moyens de subsistance de milliards de personnes dans le monde dépendent de l’agriculture et les solutions basées sur l’IA sont prometteuses pour contribuer à des solutions axées sur la réalisation des objectifs de développement durable (voir https://sdgs.un.org/goals). Cependant, l'entraînement ou l'information nécessaire n'est souvent pas disponible dans la langue maternelle des agriculteurs et n'atteint donc pas la main-d'œuvre. Avec les corpus multilingues présentés dans cet article, nous espérons contribuer une nouvelle ressource précieuse pour le développement d'outils visant l'agriculture.

Le reste de l'article est structuré comme suit : après une description du contexte de la recherche spécifique au domaine pour les contextes peu dotés dans la section 2, nous discutons des données sources utilisées (section 3) ainsi que du prétraitement et des annotations automatiques appliqués (section 4). Nous décrivons ensuite où les corpus peuvent être consultés (section 5), suivis de certaines statistiques basées sur les corpus et de comparaisons de lexiques pour donner au lecteur une meilleure idée de la valeur de ces données spécifiques au domaine agricole par rapport à des données plus générales (section 6). Nous terminons par des conclusions (section 7) et des limites.

## 2 Contexte

L'un des objectifs de l'initiative de l'UNESCO "Les technologies du langage pour tous" (LT4All) est de faire progresser les technologies du langage afin de (contribuer à) préserver le patrimoine linguistique et de promouvoir le multilinguisme. Un élément indispensable pour atteindre cet objectif sont les corpus linguistiques, car ils sont essentiels pour la recherche linguistique, l'apprentissage des langues et le développement des technologies linguistiques.

Faisant écho à certains des objectifs de LT4All, le récent livre blanc de Pava et al (2025) se concentre sur les défis et les stratégies de développement de LLM pour les langues à faibles ressources. Ces langues font face à des limitations dues à la rareté des données ainsi qu'à des données qui ne sont pas représentatives du contexte socio-culturel. L’une des recommandations du document est d’investir dans la recherche qui augmente la disponibilité et la qualité des données sur les langues à faibles ressources. Nous pensons que cela inclut les données spécifiques au domaine.

Récemment, les recherches sur l'utilisation de données spécifiques au domaine sont devenues populaires. Par exemple, Edwards et al. (2020) montrent que l'utilisation de données non étiquetées spécifiques au domaine dans la classification de textes supervisée donne des résultats plus robustes que des modèles entraînés sur davantage de données, mais uniquement générales, comme BERT (Devlin et al., 2019), même lorsque BERT est pré-entraîné sur des données pertinentes pour le domaine.

Les expériences menées par Singh et al. (2022) indiquent également que les modèles entraînés avec des raisonnements implicites spécifiques au domaine surpassent significativement les modèles généraux au domaine, tant dans les évaluations automatiques que dans les évaluations humaines.

Tang et Yang (2024) examinent si le développement de modèles de plongement spécifiques au domaine est nécessaire et même utile, en particulier pour le domaine financier. Ils arrivent à la conclusion que les modèles généralistes peinent à saisir les motifs linguistiques et sémantiques spécifiques au domaine, tandis que l'utilisation de données spécifiques au domaine offre de meilleures performances.

Les principaux avantages de l’IA spécifique au domaine basée sur des données spécifiques au domaine sont qu’elle est plus pertinente pour la tâche, plus fiable et plus facilement évolutive. Le principal inconvénient est l'adaptabilité limitée d'un système spécifique au domaine.

## 3 Données sources et langues incluses

Les données incluses dans les corpus présentés ici proviennent de Pula/Imvula, un magazine sud-africain axé sur l'agriculteur en développement et publié par Grain SA. L'objectif principal du magazine est de soutenir les agriculteurs en développement pour qu'ils deviennent des agriculteurs commerciaux durables. Le magazine est distribué sur une base mensuelle et actuellement disponible uniquement en anglais. Cependant, jusqu'en septembre 2024, il était publié dans cinq langues (anglais, isiXhosa, isiZulu, Sesotho et Setswana), et incluait auparavant également l'afrikaans et le Sesotho sa Leboa (discontinué en raison du manque de financement). Le Centre for Text Technology (CTexT) entretient une relation de travail de longue date avec les rédacteurs du magazine et reçoit et archive les documents MS Word originaux depuis 2007.

Pour les sept corpus, nous avons combiné des fichiers d'éditions acquises entre 2007 et 2024 pour l'anglais, l'isiXhosa, l'isiZulu, le Sesotho et le Setswana, et entre 2007 et 2019 pour l'afrikaans et le Sesotho sa Leboa (voir Tableau 1).

## 4 Pré-traitement des données et annotations automatiques

Pour préparer les données initialement reçues des éditeurs en vue de leur déploiement comme corpus, des étapes de prétraitement ainsi que la segmentation automatique en phrases, la tokenisation, la lemmatisation et l'annotation avec des étiquettes de catégorie grammaticale (POS) ont été nécessaires. Ces étapes vont maintenant être décrites plus en détail.

## 4.1 Prétraitement

Dans une première étape, toutes les données ont été extraites des documents MS Word originaux vers des fichiers texte encodés en UTF-8. Pour garantir l'exactitude et la qualité de nos corpus, tous les textes ont ensuite été soumis à un outil d'identification de la langue (Hocking, 2014; Puttkammer et al., 2018) afin de s'assurer que la langue correcte est contenue dans les corpus respectifs, puisque les documents sud-africains contiennent parfois des langues mélangées. Les données ont également été vérifiées pour les problèmes d'encodage causés par l'utilisation incorrecte des diacritiques, car c'est souvent un problème rencontré dans les textes sud-africains. Enfin, certains en-têtes en anglais avec des instructions aux rédacteurs en chef et aux traducteurs de la revue ont été supprimés.

Chaque fichier dans les corpus contient des métadonnées détaillant la source des données, la langue dans laquelle il se trouve ainsi que la date de publication. Voir le tableau 1 pour la quantité totale de jetons contenus dans les données finales pour chaque langue ainsi que la section 6 pour des informations plus détaillées sur les données.

p03-01.png

Tableau 1 : Aperçu des données finales incluses dans les corpus NWU-Pula/Imvula, y compris le nombre de jetons, le nombre de types et le rapport type-jeton (TTR).

## 4.2 Annotations automatiques

Toutes les données non anglaises ont été automatiquement segmentées en phrases, tokenisées, lemmatisées et annotées avec des informations sur les parties du discours (POS) à l'aide des services web CTexT NCHLT disponibles à l'adresse https://v-ctx-lnx7.nwu.ac.za/. Une explication approfondie des principales technologies utilisées ainsi que des résultats d'évaluation pour l'isiXhosa et l'isiZulu peut être trouvée dans (du Toit et Puttkammer, 2021).

Les données anglaises ont été traitées à l'aide du pipeline Stanza (Qi et al., 2020), produisant également un texte segmenté en phrases, tokenisé, lemmatisé et étiqueté en POS.

## 5 Disponibilité des corpus

La coopérative Corpus de l'Université North-West (COCO@NWU) est une initiative de la Faculté des sciences humaines de l'Université North-West (NWU). L’objectif général de l’initiative est de faire progresser la recherche basée sur les corpus, en particulier dans le domaine des sciences humaines numériques. Plus spécifiquement, elle vise également à rendre les corpus développés à la NWU disponibles pour tous les chercheurs et étudiants de la NWU, leurs collaborateurs, ou les chercheurs en dehors de la NWU.

Les corpus disponibles sur la plateforme COCO@NWU ont été développés pour la plupart en collaboration avec divers fournisseurs de corpus, tels que des maisons d'édition, des sites d'actualités, des sites de blogs (littéraires), des bibliothèques, etc. Par conséquent, ces corpus peuvent être utilisés uniquement à des fins de recherche académique.

En plus des corpus en afrikaans déjà disponibles sur la plateforme, les données multilingues Pula/Imvula ont été ajoutées en tant que corpus consultable pour chaque langue à l'adresse https://coco.nwu.ac.za/ où les chercheurs peuvent effectuer des analyses linguistiques (corpus) et statistiques des données. La plateforme inclut la possibilité de recherches simples par mots ainsi que des requêtes plus avancées utilisant des informations sur les mots, les POS, les lemmes, etc., et permet l'exportation des résultats des requêtes. La figure 1 contient une capture d'écran comme exemple de la façon dont la plate-forme peut être utilisée pour les requêtes. Les corpus peuvent également être mis à disposition sous forme de fichiers texte encodés UTF-8 à des fins de recherche sur demande.

## 6 Statistiques basées sur le corpus et le lexique

Le tableau 1 contient un aperçu des statistiques pertinentes pour les corpus présentés détaillant les années de données incluses, le nombre de jetons, le nombre de types et le ratio type-jeton associé pour chaque langue. Comme attendu, le ratio type-token pour l'isiXhosa et l'isiZulu, deux langues nguni, est plus élevé en raison de leur nature agglutinante et de leur style d'écriture conjonctif. Les trois langues sotho, le sesotho, le sesotho sa leboa et le setswana, ont toutes des ratios type-token plus faibles du fait qu'elles sont écrites de manière disjonctive. La valeur plus élevée pour l'afrikaans par rapport à l'anglais est due à son utilisation abondante de la composition.

En 2002, Prinsloo et de Schryver (2002) ont présenté un instrument pour mesurer le degré de conjunctivisme/disjunctivisme des langues sud-africaines. S'appuyant sur ce travail, ils ont ensuite proposé des règles lexicographiques multidimensionnelles pour toutes les langues d'Afrique du Sud, qui étaient des "instruments de prédiction visant à aider les lexicographes sud-africains dans la compilation de leurs dictionnaires nationaux" (Prinsloo et de Schryver, 2005). Ces règles s'appuyaient sur les corpus électroniques disponibles à l'époque ainsi que sur les données de dictionnaire, et leur objectif est d'aider à prédire quelle devrait être la distribution des entrées de dictionnaire par lettre pour une langue donnée. En regardant les entrées du dictionnaire pour l'anglais, par exemple, il est immédiatement évident qu'il y a beaucoup moins d'entrées commençant par X, Y et Z qu'il y a d'entrées commençant par S. La distribution est, bien sûr, différente pour différentes langues. Les auteurs ont pu établir que les soi-disant 'stretches', c'est-à-dire des sections contenant tous les lemmes commençant par la lettre A, puis B, etc. pouvaient être modélisés à partir de corpus disponibles pour la langue d'intérêt.

p04-01.png

Figure 1 : Capture d'écran de la plateforme COCO@NWU avec un résultat de recherche dans le corpus isiZulu Pula/Imvula.

Pour donner au lecteur une meilleure idée du contenu précieux de ces données spécifiques au domaine agricole par rapport à des données plus générales (bien que datant de 2005 et avant), nous comparons les corpus Pula/Imvula à ces règles. Cela aidera à identifier tout écart par rapport à la distribution attendue, indiquant éventuellement de nouveaux termes, des emprunts ou des variations d'orthographe non présents dans les corpus plus généraux utilisés par (Prinsloo and de Schryver, 2005).

Les figures 2 et 3 montrent la répartition des tronçons afrikaans et anglais par rapport à (Prinsloo et de Schryver, 2005). Pour l'afrikaans, nous observons une augmentation de 7,55 % de 'D' ainsi qu'une augmentation de 3,43 % de 'I', toutes deux expliquées par la présence de termes liés à l'agriculture tels que dier ('animal'), droog ('sec'), droogte ('sécheresse'), insek ('insecte'), inset ('contribution') dans les données Pula/Imvula, tandis que par exemple 'S' est 5,31 % plus bas par rapport aux données utilisées par (Prinsloo et de Schryver, 2005). Pour l'anglais, seul 'T' montre une grande différence avec une augmentation de 10,5%. En examinant les tokens commençant par 'T', nous trouvons plusieurs termes agricoles comme ton, tractor ou tillage qui expliquent l'augmentation.

Pour la figure 4, nous avons calculé et tracé la différence entre les valeurs des règles dans (Prinsloo et de Schryver, 2005) et dans les corpus lemmatisés Pula/Imvula pour le sesotho (ST), le sesotho sa Leboa (NSO) et le setswana (TN). Il est intéressant de noter que les variations sont très similaires pour les trois langues, à l'exception de 'G' où la différence n'est présente que pour Sesotho sa Leboa et Setswana (8,88 % et 10,29 % respectivement) et sur 'H' où la différence n'est présente que pour Sesotho (10,44 %). La fréquence plus élevée de 'G' dans les données Sesotho sa Leboa et Setswana peut être attribuée à l'utilisation plus importante que prévu de particules, par exemple go ('à/il') qui est aussi le mot le plus fréquent dans le corpus Setswana avec 95 725 occurrences, ga ('je/il/il/elle') et gore ('afin que'). Les données Sesotho montrent des observations similaires avec ho ('à/il') comme token le plus fréquent apparaissant 71 868 fois, suivi de ha ('je/il/il/elle') et hore ('afin que'). Faisant écho aux résultats pour « G » et « H », l'augmentation pour « T » est principalement due à la fréquence élevée de tse/tše (« ceci ») et tla (« doit/va »). L'utilisation plus élevée de particules peut possiblement être attribuée à la nature instructive du corpus.

Les différences marquées aux lettres 'K', 'L' et 'Y' peuvent s'expliquer par l'utilisation de vocabulaire spécialisé tel que khemikale ('chimique'), kgwedi ('mois'), kgwebo ('affaires'), laola ('gérer'), laodi (forme lemmatisée de molaodi/balaodi 'gestionnaire(s)') ou des emprunts spécifiques à l'agriculture tels que yunite ('unité') ou yield ('rendement'). La baisse notable des lemmes commençant par « M » est très probablement due à la suppression des préfixes de classe mo-, ma- et me- (utilisés dans 5 classes nominales différentes) lors de la lemmatisation.

Lorsque l'on examine les graphiques des données Pula/Imvula pour l'isiXhosa (XH) et l'isiZulu (ZU) dans la Figure 5, les différences par rapport aux règles sont assez similaires pour les deux langues. Les plus grandes différences sont sur 'F', 'K', 'L' et 'U'. En regardant les exemples de ces quatre lettres, nous trouvons que la grande déviation est due à deux raisons. D'une part, les mots liés à l'agriculture, à l'apprentissage ou aux partenaires commerciaux sont prédominants, par exemple fama ('ferme'), fundo/a ('étudier/apprendre'), khemikali ('chimique'), khiqiza/o ('produire/produit'), kg ('kilogramme'), USA, ou Ukraine. D'autre part, comme pour les langues sotho discutées ci-dessus, les données contiennent beaucoup de particules utilisées dans les instructions : lokho/u (« ceux-ci »), le/o (« ceci »), ukuthi (« que ») ou ukuze (« afin que »). Ces particules, ainsi que les formes lemmatisées de 'fermier' et 'culture(s)' (limi et limo), expliquent également la plus grande différence pour l'isiZulu concernant la lettre 'L'.

p05-01.png

Figure 2: Graphique montrant la répartition des tronçons pour l’afrikaans dans Pula/Imvula par rapport aux règles dans (Prinsloo et de Schryver, 2005).

p05-02.png

Figure 4: Graphique montrant les différences (calculées) de distribution pour le Sesotho, le Sesotho sa Leboa et le Setswana dans les corpus Pula/Imvula.

p05-03.png

Figure 3 : Graphique montrant la distribution des tronçons pour l'anglais dans Pula/Imvula comparée aux règles dans (Prinsloo et de Schryver, 2005).

En plus des règles lexicographiques, nous utilisons AntConc (Anthony, 2025) pour identifier les termes spécifiques au domaine possibles à partir des corpus Pula/Imvula en nous basant sur la pertinence calculée à l'aide de la vraisemblance logarithmique (Pojanapunya et Todd, 2018). Les 10 principaux termes pour chaque langue sont présentés dans le tableau 2.

Comme on pouvait s'y attendre, les termes (basés sur les formes de mots complètes, et non sur les lemmes) sont pour la plupart d'origine agricole, comme on peut le constater à partir de leurs traductions. À savoir, les mots farmer et farmers apparaissent dans la sélection des dix premiers pour chaque langue (afrikaans : boer/boere ; isiXhosa : umlimi/abalimi ; isiZulu : abalimi ; Sesotho/Sesotho sa Leboa : molemi/balemi ; Setswana : balemirui). Il y a également de nombreuses occurrences d'autres termes spécifiques au domaine à travers les langues dans ces seuls dix exemples, comme soil (afrikaans : grond ; Sesotho : mobu ; Sesotho sa Leboa : mmu) ou maize (afrikaans : mielies ; isiZulu : ummbila ; Sesotho : poone ; Sesotho sa Leboa : lehea).

p05-04.png

Figure 5 : Graphique montrant les différences (calculées) dans la distribution pour isiXhosa et isiZulu dans les corpus de Pula/Imvula.

Cela montre également que les corpus sont effectivement une source qui peut être utilisée pour identifier de nouveaux termes spécifiques au domaine agricole et pourraient être une source précieuse pour de futures recherches linguistiques. Il peut également être possible, avec un peu d'aide d'un locuteur natif, d'identifier les termes ainsi que leurs traductions dans d'autres langues, créant ainsi des listes de traduction de ces termes spécifiques au domaine.

p06-01.png

p06-02.png

Tableau 2 : Top 10 mots par langue basés sur la pertinence pour les corpus NWU-Pula/Imvula (AF = Afrikaans, EN = Anglais, NSO = Sesotho sa Leboa, ST = Sesotho, TN = Setswana, XH = isiXhosa, ZU = isiZulu). Les traductions incluses ont été ajoutées pour la compréhension et ne sont pas destinées à être exhaustives.

## 7 Conclusion

Cet article présentait une collection de sept corpus multilingues dans le domaine agricole contenant des données pour l'afrikaans, l'anglais, l'isiXhosa, l'isiZulu, le Sesotho, le Sesotho sa Leboa et le Setswana. À côté d’une description de la source de données, du traitement appliqué et de la disponibilité des corpus finaux, nous avons inclus des statistiques basées sur le corpus, c’est-à-dire le nombre de types et de jetons et les ratios type-jeton. De plus, nous avons fourni les 10 principaux termes spécifiques au domaine dans Pula/Imvula sur la base de la spécificité, ainsi qu'une comparaison des distributions lexicales entre les données de Pula/Imvula et des données plus génériques compilées par (Prinsloo and de Schryver, 2005). Ces statistiques visent à illustrer la valeur ajoutée de ces corpus spécifiques au domaine de l'agriculture.

Espérons que ces nouvelles ressources constituent un complément utile aux corpus déjà disponibles pour les langues sud-africaines sous-dotées. Le fait d'être accessible aux chercheurs via une plateforme de corpus en ligne recherchable augmentera sans aucun doute également l'utilisation des corpus présentés dans la communauté des humanités numériques et de la linguistique (corpus).

## Limites

Comme nous l'avons décrit dans cet article, les corpus NWU-Pula/Imvula ne sont pas des jeux de données exhaustifs sur tous les aspects de l'agriculture, mais contiennent des articles explicatifs visant l'amélioration de l'agriculture en Afrique du Sud. Les textes se concentrent sur les cultures cultivées en Afrique du Sud (principalement le maïs et le soja), la plantation / le semis, la lutte antiparasitaire, la gestion financière, etc. et les sujets abordés dépendent du contenu original des publications de Pula / Imvula.

En outre, nous ne pouvons pas tenir compte des biais dans les données découlant de l'orientation éditoriale du magazine, de l'utilisation (possible) de glossaires propriétaires, des préférences d'orthographe ou de l'inclusion d'emprunts.

## Remerciements

Nous reconnaissons le soutien financier généreux de la Faculté des Sciences Humaines de l'Université du Nord-Ouest (NWU) pour subventionner le Corpus Cooperative à la NWU (COCO@NWU). Grâce à ses objectifs de faire progresser la recherche basée sur le corpus dans les humanités numériques, il a directement soutenu et bénéficié de cette recherche. Néanmoins, toutes les recherches, calculs et interprétations des données contenues sur la plateforme COCO@NWU sont de la seule responsabilité du chercheur, et ne peuvent être attribuées à la NWU.

## Notes

1 https://www.grainsa.co.za/farmer-development

2 Les paquets python sous-jacents sont disponibles sur https://pypi.org/project/ctextcore/.

3 Ceci est dû à un glissement sonore entre 'g' et 'h' pour ces langues.

## Références

Laurence Anthony. 2025. Antconc (version 4.3.1) [computer software]. Tokyo, Japan: Waseda University.

Caroline Barrière. 2009. Finding domain specific collocations and concordances on the web. In Proceedings of the Workshop on Natural Language Processing Methods and Corpora in Translation, Lexicography, and Language Learning, pages 1-8, Borovets, Bulgaria. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Patrick Drouin. 2004. Detection of domain specific terminology using corpora comparison. In Proceedings of the Fourth International Conference on Language Resources and Evaluation (LREC'04), Lisbon, Portugal. European Language Resources Association (ELRA).

Jakobus S. du Toit and Martin J. Puttkammer. 2021. Developing core technologies for resource-scarce Nguni languages. Information, 12(520):1-12.

Aleksandra Edwards, Jose Camacho-Collados, Hélène De Ribaupierre, and Alun Preece. 2020. Go simple and pre-train on domain-specific corpora: On the role of training data for text classification. In Proceedings of the 28th International Conference on Computational Linguistics, pages 5522-5529, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Patrick Hanks. 2000. Contributions of lexicography and corpus linguistics to a theory of language performance. In Proceedings of the 9th EURALEX International Congress, pages 3-13, Stuttgart, Germany. Institut für Maschinelle Sprachverarbeitung.

Justin Hocking. 2014. Language identification for South African languages. In Proceedings of the Annual Pattern Recognition Association of South Africa and Robotics and Mechatronics International Conference (PRASA-RobMech). PRASA.

Juan N. Pava, Caroline Meinhardt, Haifa Badi Uz Zaman, Toni Friedman, Sang T. Truong, Daniel Zhang, Elena Cryst, Vukosi Marivate, and Sanmi Koyejo. 2025. Mind the (language) gap: Mapping the challenges of LLM development in low-resource language contexts. Technical report, Stanford University.

Punjaporn Pojanapunya and Richard Watson Todd. 2018. Log-likelihood and odds ratio: Keyness statistics for different purposes of keyword analysis. Corpus Linguistics and Linguistic Theory, 14(1):133-167.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2002. Towards an 11x11 array for the degree of conjunctivism / disjunctivism of the South African languages. Nordic Journal of African Studies, 11(2):249-265.

Danie J. Prinsloo and Gilles-Maurice de Schryver. 2005. Managing eleven parallel corpora and the extraction of data in all official South African languages. In Cobus Snyman Walter Daelemans, Theo du Plessis and Lut Teck, editors, Multilingualism and Electronic Language Management, pages 100-122. Van Schaik, Pretoria.

Martin Puttkammer, Roald Eiselen, Justin Hocking, and Frederik Koen. 2018. NLP web services for resource-scarce languages. In Proceedings of ACL 2018, System Demonstrations, pages 43-49, Melbourne, Australia. Association for Computational Linguistics.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A Python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations. Association for Computational Linguistics.

Keshav Singh, Naoya Inoue, Farjana Sultana Mim, Shoichi Naito, and Kentaro Inui. 2022. IRAC: A domain-specific annotated corpus of implicit reasoning in arguments. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 4674-4683, Marseille, France. European Language Resources Association (ELRA).

Yixuan Tang and Yi Yang. 2024. Do we need domain-specific embedding models? An empirical investigation. arXiv:2409.18511v3.

Rik van Noord, Cristian García-Romero, Miquel Esplà-Gomis, Leopoldo Pla Sempere, and Antonio Toral. 2022. Building domain-specific corpora from the web: the case of European digital service infrastructures. In Proceedings of the BUCC Workshop within LREC 2022, pages 23-32, Marseille, France. European Language Resources Association (ELRA).
