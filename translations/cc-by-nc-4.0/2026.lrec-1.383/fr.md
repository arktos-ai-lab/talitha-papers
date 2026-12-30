> Machine translation (fr) of "KinyCOMET: Automatic Evaluation of Machine Translation Systems for Kinyarwanda–English" by Prince Chris Mazimpaka, Jan Nehring, Samuel Rutunda, Cristina España-Bonet, https://aclanthology.org/2026.lrec-1.383/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## KinyCOMET: Évaluation automatique des systèmes de traduction automatique pour le kinyarwanda–anglais

Prince Chris Mazimpaka, Jan Nehring, Samuel Rutunda, Cristina España-Bonet

**Affiliations**  
Prince Chris Mazimpaka1, Jan Nehring2  
Samuel Rutunda3, Cristina España-Bonet4  
1Mbaza Open-Source Community, Kigali, Rwanda  
2Gesellschaft für Internationale Zusammenarbeit (GIZ), Regional AI Hub Rwanda, Kigali, Rwanda  
3Digital Umuganda, KG 7 Ave, Kigali, Rwanda  
4German Research Center for Artificial Intelligence (DFKI), Saarbrücken, Germany  
, ,  
, 

## Résumé

Ce document présente KinyCOMET, une nouvelle métrique d'évaluation automatique pour la traduction automatique (TA) Kinyarwanda–anglais. L'évaluation actuelle de la TA au Rwanda s'appuie principalement sur BLEU et chrF, qui ont montré une mauvaise corrélation avec les jugements humains. Pour combler cette lacune, nous avons créé un jeu de données d'évaluation directe (DA) pour les traductions Kinyarwanda-Anglais et l'avons utilisé pour ajuster finement les modèles COMET pour cette paire de langues. Nous évaluons deux variantes : KinyCOMET XLM-RoBERTa, entraîné à partir d'un encodeur multilingue sans données Kinyarwanda, et KinyCOMET Unbabel, une version ajustée finement du modèle COMET Unbabel. Les deux modèles atteignent de fortes corrélations avec les évaluations humaines, avec KinyCOMET Unbabel surpassant toutes les références, y compris AfriCOMET, chrF et BLEU. Nos résultats montrent que le réglage fin de modèles multilingues pré-entraînés peut produire des évaluateurs de haute qualité même pour des langues à faibles ressources sur lesquelles le modèle de base n'a pas été entraîné. Nous publions les deux modèles et le jeu de données annoté pour encourager davantage de recherches sur l'évaluation des langues africaines.

## Mots-clés

évaluation de la traduction automatique, kinyarwanda, COMET, langues africaines, TAL peu doté

## 1. Introduction

Le continent africain abrite une diversité linguistique remarquable, avec des estimations allant de 1 250 à 2 100 langues autochtones distinctes (Heine et Nurse, 2000), et selon certains chiffres dépassant les 3 000 (Epstein et Kole, 1998). Le nombre de langues est un obstacle au développement économique du pays. Un autre problème est que les personnes des zones rurales ont souvent du mal à comprendre l'anglais, ce qui les exclut des emplois lucratifs dans le secteur du tourisme et limite généralement leur participation au monde globalisé. La traduction automatique (TA) peut aider à surmonter ces problèmes. De plus, la TA est un élément clé pour d'autres technologies, telles que la génération de données d'entraînement dans les langues africaines, l'adaptation des outils en anglais aux langues africaines, et bien plus encore.

Le Rwanda abrite un écosystème florissant autour de la TA. Une liste de startups et d'entreprises informatiques, telles que Digital Umuganda, KINLP, Awesomity et Artemis AI, utilise des modèles de TA. En outre, il existe une gamme de modèles de TA open source pour le Kinyarwanda/anglais, par exemple, JoeyNMT (NLLB Team, 2024) ou NLLB (NLLB Team, 2024), qui prennent en charge de nombreuses langues, y compris le Kinyarwanda. De plus, il existe une liste de jeux de données open source pour la TA, tels que ceux de Digital Umuganda, Mbaza NLP, ou NLLB.

De la discussion avec la communauté, nous avons découvert qu'une difficulté majeure de la communauté TA rwandaise est l'évaluation. Les praticiens de la TA au Rwanda utilisent actuellement BLEU (Papineni et al., 2002) et chrF (Popović, 2015), qui ne correspondent pas bien aux évaluations humaines (Freitag et al., 2022). Par conséquent, la communauté rwandaise du TALN évalue ses modèles en utilisant des annotateurs humains, ce qui est coûteux et prend du temps. La communauté scientifique a proposé des métriques d'évaluation plus modernes, telles que METEOR (Banerjee et Lavie, 2005), les métriques basées sur les LLM (Huang et al., 2024), BERTScore (Zhang et al., 2020), et COMET (Rei et al., 2020).

Par conséquent, nous avons décidé de créer KinyCOMET, une métrique automatique basée sur COMET pour évaluer les modèles de traduction automatique Kinyarwanda–anglais. Les contributions scientifiques et les résultats de ce document sont les suivants :

Modèles KinyCOMET ouverts, publiés sur Huggingface

Jeu de données ouvert pour entraîner des modèles connexes, publié sur Huggingface

Une comparaison de KinyCOMET avec les métriques de pointe

Une comparaison des modèles de TA pour la traduction Kinyarwanda–anglais

Le jeu de données final et les modèles sont disponibles publiquement.

## 2. Contexte

La littérature scientifique mentionne diverses méthodes automatiques pour évaluer les performances des modèles de traduction automatique. Les premières métriques étaient basées sur le chevauchement lexical. BLEU (Papineni et al., 2002) mesure un chevauchement basé sur les tokens. De même, chrF (Popović, 2015) mesure un chevauchement basé sur les caractères et convient mieux aux langues morphologiquement riches telles que le kinyarwanda. Cependant, ces deux métriques échouent si une traduction correcte s'écarte fortement de la référence.

Ces premières approches sont connues sous le nom de métriques lexicales car elles reposent sur le chevauchement de surface entre les mots ou les caractères. En revanche, les métriques sémantiques évaluent dans quelle mesure une traduction préserve le sens plutôt que la forme, en utilisant des plongements contextuels issus de modèles de langage pré-entraînés. Les exemples incluent BERTScore, COMET et les méthodes récentes basées sur les LLM.

Crosslingual Optimized Metric for Evaluation of Translation (COMET) (Rei et al., 2020) est une métrique d'évaluation de la traduction automatique neuronale qui utilise un encodeur multilingue (par exemple XLM-RoBERTa (Conneau et al., 2020)) pour produire des plongements de phrases pour la source, la référence et l'hypothèse. Ensuite, il prédit un score de qualité via une tête de régression entraînée sur des données de qualité annotées par des humains. Un schéma d'annotation possible est l'évaluation directe (Graham et al., 2013) (DA), dans lequel les annotateurs humains jugent à quel point une traduction transmet avec précision et fluidité le sens de la source sur une échelle comprise entre 1 et 100. COMET comprend plusieurs variantes: Les modèles basés sur la référence (utilisés dans ce travail) prennent la source, l'hypothèse et la traduction de référence comme entrée pour prédire un score de qualité qui s'aligne avec les jugements humains. Les modèles sans référence reposent uniquement sur la source et l'hypothèse, ce qui est utile lorsque les références ne sont pas disponibles. Les modèles de classement sont entraînés pour ordonner les traductions par qualité plutôt que de prédire des scores exacts, tandis que les modèles d'explication mettent en évidence les mots ou les phrases qui influencent le plus l'évaluation.

AfriCOMET (Wang et al., 2024) étend COMET à 13 langues africaines, mais le kinyarwanda ne fait pas partie de ces langues. Une extension de COMET existe pour des langues supplémentaires et inclut le kinyarwanda (Li et al., 2025). Cependant, les évaluations que nous présentons dans ce travail montrent que la performance du modèle n'est pas assez élevée pour une utilisation pratique.

## 3. Méthode

## 3.1. Génération de données

p02-01.png

Tableau 1 : Nombre d'échantillons dans l'ensemble de données.

Nous avons utilisé trois corpus parallèles Kinyarwanda–anglais publics comme jeux de données sources : Mbaza Education, Mbaza Tourism, et le Digital Umuganda Dataset. Les ensembles de données source n'ont pas de direction annotée, ce sont juste des phrases parallèles.

29 étudiants en linguistique ont annoté les données dans le cadre d'un projet universitaire. Suivant la procédure d'AfriCOMET (Wang et al., 2024), ils ont annoté des scores DA sur une échelle allant de 1 à 100 en utilisant l'outil d'annotation open source.

De plus, un petit nombre de traductions étaient défectueuses. Par exemple, soit la source ou la cible était dans la mauvaise langue, soit la référence ne traduisait pas correctement la source. Pour résoudre ce problème, nous avons échantillonné 225 échantillons de chacun des trois ensembles de données sources, soit 675 échantillons au total. Ensuite, les étudiants ont annoté les scores DA entre 1 et 100 pour chaque échantillon. En raison d'un bug, chaque échantillon a été annoté par de nombreux annotateurs (un minimum de 6, une moyenne de 7,8 et un maximum de 29). Ensuite, nous avons utilisé les 150 meilleurs échantillons de chacun des ensembles de données, ce qui a donné un ensemble de données de 450 échantillons. Une inspection manuelle a confirmé que cela a résolu la plupart des problèmes de qualité susmentionnés.

À partir de ces jeux de données, nous avons produit des traductions automatiques en utilisant six systèmes : Claude 3.7-Sonnet (2025-02-19), OpenAI GPT-4o (2024-08-06), OpenAI GPT-4.1 (2025-04-14), Google Gemini Flash 2.0 (flash-001), et les modèles Facebook NLLB avec 1,3 milliard et 600 millions de paramètres (NLLB Team, 2024). Nous avons utilisé chaque échantillon deux fois, une fois pour chaque direction. Cela a donné 5400 échantillons, 50% pour chaque direction kin2eng et eng2kin.

Ensuite, les annotateurs ont annoté les scores DA. En raison des procédures universitaires, 16 annotateurs étaient disponibles pour la deuxième annotation. Ces annotateurs n'ont annoté qu'un sous-ensemble de 4 733 échantillons parmi nos 5 400 échantillons de haute qualité en raison de la confusion quant aux annotateurs réellement disponibles. Chaque échantillon a été annoté par trois annotateurs. Pour garantir une qualité élevée des données, nous avons retiré les échantillons avec un écart-type supérieur à 20, ce qui a entraîné le retrait de 410 échantillons, soit 9,5 % du total. Cela a donné 4303 échantillons, 2225 pour la direction eng2kin et 2078 pour la direction kin2eng. Nous avons divisé le jeu de données aléatoirement en 80% d'entraînement, 10% de validation et 10% de partitions de test. Le tableau 1 présente des renseignements plus détaillés sur l'ensemble de données.

## 3.2. Exemples tirés du jeu de données

Le tableau 2 présente trois échantillons de l'ensemble de données. Nous avons sélectionné les échantillons au hasard, mais nous avons choisi des échantillons avec un texte plus court pour correspondre au format de l'article.

## 3.3 Entraînement et évaluation du modèle

Nous avons affiné notre modèle COMET en utilisant deux modèles de base différents. Dans le premier cas, nous utilisons XLM-RoBERTa (Conneau et al., 2020), qui est un modèle transformeur similaire à RoBERTa (Liu et al., 2019) mais entraîné sur plus de 100 langues. Le kinyarwanda n'en fait pas partie. À notre connaissance, il n'existe pas de modèle transformeur multilingue open source entraîné sur des données en kinyarwanda. Nous appelons cette variante de modèle KinyCOMET XLM-RoBERTa.

Dans le second cas, nous procédons au réglage fin du modèle Unbabel COMET (Rei et al., 2022). Unbabel COMET est également basé sur XLM-RoBERTa. Il a été affiné sur les données de la tâche partagée WMT (Freitag et al., 2022) de 2017 à 2020. Nous appelons cette variante de modèle KinyCOMET Unbabel. Les deux modèles ont été entraînés à l'aide des scripts d'entraînement accessibles au public.

Les deux variantes de KinyCOMET ont été entraînées sur un GPU Tesla T4 en utilisant une précision mixte de 16 bits, avec 3 477 échantillons d'entraînement et 404 échantillons de l'ensemble de validation. Elles partagent plusieurs hyperparamètres : optimiseur AdamW, dropout de 0,1, décroissance par couche de 0,95 et écrêtage de gradient à 1,0. Dans les deux cas, nous avons optimisé la perte de MSE et sélectionné le meilleur point de contrôle en fonction de la corrélation Pearson la plus élevée sur l'ensemble de validation.

Les deux modèles diffèrent dans les paramètres suivants. Nous avons utilisé les paramètres par défaut des scripts d’entraînement publics d’Unbabel, en ajustant la taille du lot uniquement pour correspondre à notre serveur GPU. Pour la variante XLM-RoBERTa, nous avons utilisé une taille de lot de 8, un taux d'apprentissage de l'encodeur de 1 × 10<sup>−6</sup>, et un taux d'apprentissage principal de 1,5 × 10<sup>−5</sup>. L'entraînement a duré jusqu'à 10 époques avec une validation effectuée deux fois par époque, l'encodeur gelé pendant les premières 0.3 époques, et un arrêt anticipé avec une patience de 3.

Pour la variante Unbabel, nous avons utilisé une taille de lot de 4 avec accumulation de gradients sur 2 étapes (taille de lot effective de 8) et un taux d'apprentissage unifié de 1 × 10<sup>−5</sup> pour l'encodeur et les couches spécifiques à la tâche. L'entraînement a duré jusqu'à 15 époques avec validation effectuée deux fois par époque, et arrêt précoce avec une patience de 4.

Nous comparons nos deux modèles à plusieurs métriques existantes : Unbabel (Rei et al., 2020), qui est entraîné sur 102 langues, mais pas sur le Kinyarwanda. AfriCOMET STL 1.1 (Li et al., 2025) est la version entraînée sur les données AfriCOMET qui inclut le Kinyarwanda. De plus, nous comparons nos modèles à BLEU et chrF.

En suivant la méthodologie des auteurs de COMET (Rei et al., 2020), nous utilisons Kendall-Tau τ (Kendall, 1938) et Spearman ρ (Spearman, 1904) pour mesurer la corrélation entre les résultats du modèle et les scores des DA humains. Graham et al. (2015) soutient que Pearson est préférable à Kendall-Tau car il permet une comparaison directe des évaluations humaines continues, rend l'évaluation sans unité et plus intuitive, et supporte les tests de signification statistique.

Nous comparons tous les modèles ci-dessus sur la partition de test de notre jeu de données. Malheureusement, nous ne pouvons pas les comparer avec l'ensemble de tests SSA-COMET (Li et al., 2025) car, au moment de la rédaction, l'ensemble de données n'est pas public.

## 4. Les modèles

## 4.1. Évaluation de KinyCOMET

Le tableau 3 montre la corrélation de l'évaluation automatique des différentes métriques avec les jugements humains, pour les directions individuelles et la moyenne des deux directions. Nos deux modèles, KinyCOMET Unbabel et KinyCOMET XML-RoBERTa, atteignent des résultats au niveau de l'état de l'art. Comme prévu, chrF performe mieux que BLEU. En général (à une exception près), les modèles basés sur COMET surpassent les métriques BLEU et chrF. Les faibles scores pour les deux variantes AfriCOMET sont surprenants. Unbabel, qui n'est pas entraîné sur cette paire de langues spécifique, surpasse AfriCOMET. Notez que la direction eng2kin surpasse la direction kin2eng de manière cohérente dans toutes les métriques.

p04-01.png

Tableau 2 : Exemples tirés de l'ensemble de données

## 4.2. Évaluation de la traduction automatique Kinyarwanda–anglais

Le tableau 4 montre les scores DA des annotateurs humains pour les différents systèmes de TA utilisés pour générer notre jeu de données. En général, les approches basées sur les LLM surpassent les modèles NLLB. Alors que GPT-4.0 et GPT-4.1 ont les meilleures performances sur kin2eng, Gemini-2.0 Flash obtient des résultats de pointe pour eng2kin. En moyenne sur les deux directions, GPT-4o, GPT-4.1 et Gemini-2.0-Flash obtiennent les meilleurs résultats. Cependant, les scores sont très similaires les uns aux autres, et tous les scores se situent dans les écarts-types les uns des autres. En particulier, les modèles LLM ont des résultats très similaires.

## 4.3. Répartition des scores d'évaluation directe

Pour comprendre la nature du jeu de données, nous comparons la distribution de nos DA à celles d'un jeu de données standard utilisé dans l'évaluation de la TA, les jeux de données WMT (données de 2017 à 2022 provenant de 41 paires de langues différentes) (Bojar et al., 2017; Ma et al., 2018, 2019; Mathur et al., 2020; Freitag et al., 2021, 2022). De plus, nous avons ajouté la distribution des DAs que les différents modèles prédisaient sur la partition de test des ensembles de données KinyCOMET. Les données WMT utilisent une autre échelle pour DA que la nôtre, nous avons donc mis à l'échelle tous les scores individuellement pour chaque jeu de données ou modèle sur une échelle de 0 à 1 en utilisant la normalisation Min-Max x̃ = (x−min(x)) / (max(x)−min(x)).

La figure 1 montre un diagramme en boîte des scores de DA normalisés. Dans les deux ensembles de données, les scores sont centrés principalement sur une petite plage de l'échelle. Seuls KinyCOMET XML-RoBERTa et KinyCOMET Unbabel capturent bien la distribution.

Lorsque la majorité des données d'entraînement se situe dans un intervalle aussi petit, les modèles pourraient apprendre à prédire des scores DA centrés autour de cette petite zone également.

p04-02.png

Figure 1: Distribution des scores de DA dans les données WMT 2017-2022, notre ensemble de données et les prédictions du modèle sur notre ensemble de données.

Si le jeu de données de test se situe dans le même intervalle, nous obtenons de bons résultats. Cela pourrait également expliquer les faibles scores d’AfriCOMET sur notre ensemble de données de test, car les scores d’AfriCOMET pourraient suivre une distribution différente.

Si nous réexécutions la collecte de données, nous inclurions des modèles de TA plus faibles pour capturer des scores de DA inférieurs et pour apprendre au modèle à prédire des scores inférieurs également.

p05-01.png

Tableau 3 : Corrélation des métriques avec les jugements humains, pour les directions individuelles et la moyenne des deux directions.

p05-02.png

Tableau 4 : Comparaison de la DA pour les systèmes de TA utilisés pour les deux sens de traduction et leur moyenne (les deux). Le tableau montre la DA moyenne et l'écart-type entre parenthèses.

## 5. Discussion

Notre modèle surpasse l'état de l'art actuel. Le réglage fin d'Unbabel pour notre cas d'utilisation spécifique s'est avéré plus efficace que l'entraînement d'un modèle à partir de zéro. Nous émettons l'hypothèse que KinyCOMET Unbabel bénéficie de l'apprentissage par transfert à partir des autres langues sur lesquelles il a été initialement entraîné. Dans l'ensemble, Unbabel atteint une performance élevée, en moyenne meilleure que celle d'AfriCOMET, ce qui est surprenant étant donné que ni le modèle de base ni l'ajustement fin n'ont utilisé de données en kinyarwanda.

En général, les scores du kinyarwanda vers l'anglais (kin2eng) sont plus élevés que les scores de l'anglais vers le kinyarwanda (eng2kin). Cela est inattendu, car on pourrait supposer que le modèle de langage anglais est plus fort que le modèle Kinyarwanda, et évaluerait donc plus précisément les échantillons en anglais. Nous laissons à de futures recherches le soin d’expliquer ce phénomène.

Notre jeu de données révèle également une distribution inhabituellement concentrée des scores d'évaluation directe (DA), suggérant qu'un jeu de données plus diversifié fournirait des résultats d'évaluation plus informatifs. Enfin, les données montrent clairement que les scores chrF et BLEU ne s'alignent pas bien avec les jugements humains.

## 6. Considérations éthiques

## 6.1 Indemnisation des annotateurs

Nos annotateurs de données ont généré le jeu de données dans le cadre d'un séminaire universitaire et ont donc été indemnisés par la validation de leurs exigences académiques et par un apprentissage pratique de la génération de données pour l'évaluation de la traduction automatique. Les annotateurs n'ont pas reçu de compensation financière supplémentaire.

## 6.2 Extractivisme des données et partage des avantages

Les discussions récentes sur l'extractivisme des données et le partage équitable des avantages (Okorie et Omino, 2025 ; Rajab et al., 2025) ont critiqué les pratiques de licence courantes dans la recherche en TAL. Typiquement, les jeux de données et les modèles d'IA sont publiés sous des licences ouvertes telles que la licence Creative Commons Attribution, qui permettent une utilisation libre dans le but de promouvoir l'innovation et de permettre des applications commerciales. Cependant, cette approche peut perpétuer l'extractivisme des données : en raison des asymétries de pouvoir entre les acteurs du Nord global et du Sud global, les acteurs bien dotés en ressources du Nord global sont mieux positionnés pour transformer les jeux de données publiés ouvertement (provenant du Sud global) en produits/technologies rentables qui peuvent alors / sont alors réintroduits dans les mêmes communautés d'origine sous forme de services numériques commerciaux. Okorie et Omino (2025) et Rajab et coll. (2025) soulignent que les ensembles de données linguistiques représentent le savoir collectif des communautés qui parlent ces langues et soutiennent que ces communautés devraient participer à toute utilisation ou commercialisation en aval de leurs ressources linguistiques et en bénéficier équitablement.

## 6.3. Cadre de licence

Parce que notre ensemble de données repose sur des ressources linguistiques produites par des locuteurs et des étudiants rwandais, les mécanismes de partage équitable des avantages sont particulièrement pertinents. Nous avons l’intention d’adopter le cadre de licence NOODL (Okorie et Omino, 2025) pour la publication de notre ensemble de données. La licence NOODL fait la distinction entre deux types d’utilisateurs : alors que les utilisateurs des pays en développement peuvent accéder gratuitement à l’ensemble de données, les utilisateurs des pays développés doivent fournir une forme de partage des avantages (par exemple, frais de licence monétaire, accès aux ressources et à l’infrastructure, collaboration). Afin de gérer ce processus de partage des avantages, nous prévoyons nommer un dépositaire de licences qui pourra déterminer le partage des avantages / la tarification du jeu de données et servir de point de contact pour les utilisateurs du Nord global cherchant à obtenir une licence pour les données. Étant donné que la communauté parlant le kinyarwanda est principalement composée de personnes originaires du Rwanda, nous considérons que le gouvernement rwandais est le dépositaire approprié des données. Alors que la licence NOODL s'applique directement à l'ensemble de données, les mêmes procédures de partage des avantages s'étendent à nos modèles en tant qu'œuvres dérivées des données.

## 6.4. Calendrier de mise en œuvre des licences

Ces cadres de licence sont très nouveaux, et il n'y a pas de précédents établis pour la publication d'ensembles de données sous la licence NOODL. En particulier, l'engagement avec la communauté, la prise de contact avec le gouvernement rwandais et l'établissement de leur rôle en tant que gardien des données nécessiteront un processus long. Pour assurer une adoption rapide de notre jeu de données et de nos modèles par la communauté de recherche et les entreprises de traduction automatique rwandaises, nous les publierons initialement sous la licence Creative Commons BY. À mesure que nos discussions avec le gouvernement rwandais progresseront, et en attendant leur accord pour servir de gardien des données, nous passerons à la licence NOODL. Le dépositaire des données peut également choisir de permettre aux utilisateurs du Nord global d'accéder librement aux données et aux modèles à des fins de recherche non commerciale. En fin de compte, NOODL souligne que les dispositions de partage des avantages doivent être définies par la communauté d'origine (généralement par l'intermédiaire d'un gardien des données désigné). Par conséquent, en tant que créateurs de jeux de données, nous nous abstenons de définir unilatéralement les termes de la licence au nom de la communauté.

## 7. Conclusion

Dans ce travail, nous avons introduit KinyCOMET, une métrique d'évaluation automatique adaptée à la traduction automatique Kinyarwanda–Anglais. En ajustant finement les modèles COMET avec des données d'évaluation directe (DA) nouvellement collectées, nous avons démontré que notre approche obtient de fortes corrélations avec les jugements humains et surpasse les métriques existantes, notamment AfriCOMET, BLEU et chrF.

Au-delà du modèle lui-même, nous apportons un jeu de données de haute qualité, accessible au public, d'évaluations humaines de traductions pour le kinyarwanda–anglais. Cette ressource comble une lacune importante pour la recherche sur les langues africaines et fournit une base pour la poursuite des travaux sur l'évaluation et le développement de modèles.

## Notes

1 https://digitalumuganda.com

2 https://kinlp.org

3 https://awesomity.rw

4 https://artemis.rw

5 https: //github.com/mbaza-nlp

6 https://huggingface.co/datasets/chrismazii/kinycomet_dataset

7 https://huggingface.co/chrismazii/kinycomet_unbabel

8 https://github.com/marek357/annotation-tool-frontend

9 https://wmt-metrics-task.github.io

10 https://github.com/Unbabel/COMET

11 https://creativecommons.org/licenses/by/4.0

## 8. Références bibliographiques

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Ondřej Bojar, Yvette Graham, and Amir Kamran. 2017. Results of the WMT17 metrics shared task. In Proceedings of the Second Conference on Machine Translation, pages 489–513, Copenhagen, Denmark. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek,

Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

E.L. Epstein and R. Kole. 1998. The Language of African Literature. Africa World Press.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, Eleftherios Avramidis, Tom Kocmi, George Foster, Alon Lavie, and André F. T. Martins. 2022. Results of WMT22 metrics shared task: Stop using BLEU – neural metrics are better and more robust. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 46–68, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Markus Freitag, Ricardo Rei, Nitika Mathur, Chi-kiu Lo, Craig Stewart, George Foster, Alon Lavie, and Ondřej Bojar. 2021. Results of the WMT21 metrics shared task: Evaluating metrics with expert-based human evaluations on TED and news domain. In Proceedings of the Sixth Conference on Machine Translation, pages 733–774, Online. Association for Computational Linguistics.

Yvette Graham, Timothy Baldwin, and Nitika Mathur. 2015. Accurate evaluation of segment-level machine translation metrics. In Proceedings of the 2015 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1183–1191, Denver, Colorado. Association for Computational Linguistics.

Yvette Graham, Timothy Baldwin, Alistair Moffat, and Justin Zobel. 2013. Continuous measurement scales in human evaluation of machine translation. In Proceedings of the 7th Linguistic Annotation Workshop and Interoperability with Discourse, pages 33–41, Sofia, Bulgaria. Association for Computational Linguistics.

Michael Hanna and Ondřej Bojar. 2021. A fine-grained analysis of BERTScore. In Proceedings of the Sixth Conference on Machine Translation, pages 507–517, Online. Association for Computational Linguistics.

Bernd Heine and Derek Nurse. 2000. African Languages: An Introduction. Cambridge University Press, Cambridge.

Xu Huang, Zhirui Zhang, Xiang Geng, Yichao Du, Jiajun Chen, and Shujian Huang. 2024. Lost in the source language: How large language models evaluate the quality of machine translation. In Findings of the Association for Computational Linguistics: ACL 2024, pages 3546–3562, Bangkok, Thailand. Association for Computational Linguistics.

M. G. Kendall. 1938. A new measure of rank correlation. Biometrika, 30(1/2):81–93.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs Outperform Learned Metrics in Evaluating MT for Under-Resourced African Languages?

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach.

Qingsong Ma, Ondřej Bojar, and Yvette Graham. 2018. Results of the WMT18 metrics shared task: Both characters and embeddings achieve good performance. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 671–688, Belgium, Brussels. Association for Computational Linguistics.

Qingsong Ma, Johnny Wei, Ondřej Bojar, and Yvette Graham. 2019. Results of the WMT19 metrics shared task: Segment-level and strong MT systems pose big challenges. In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 62–90, Florence, Italy. Association for Computational Linguistics.

Nitika Mathur, Johnny Wei, Markus Freitag, Qingsong Ma, and Ondřej Bojar. 2020. Results of the WMT20 metrics shared task. In Proceedings of the Fifth Conference on Machine Translation, pages 688–725, Online. Association for Computational Linguistics.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630:pages841–846.

Patrick Nyongabo. 2017. Kinyarwanda-English Translator. A Statistical Machine Learning Approach. Bachelor's thesis, Hendrix University, 1600 Washington Ave, Conway, AR 72032, United States.

Antoine Nzeyimana. 2024. Low-resource neural machine translation with morphological modeling. ArXiv:2404.02392 [cs].

Chijioke I Okorie and Melissa Omino. 2025. Addressing inequitable openness in licences for sharing african data and datasets through the nwulite obodo open data licence. Law, Technology and Humans.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. BLEU: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Jenalea Rajab, Anuoluwapo Aremu, Everlyn Asiko Chimoto, Dale Dunbar, Graham Morrissey, Fadel Thior, Luandrie Potgieter, Jessica Ojo, Atnafu Lambebo Tonja, Wilhelmina NdapewaOnyothi Nekoto, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and Benjamin Rosman. 2025. The esethu framework: Reimagining sustainable dataset governance and curation for low-resource languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 30763–30776, Vienna, Austria. Association for Computational Linguistics.

Ricardo Rei, José G. C. de Souza, Duarte Alves, Chrysoula Zerva, Ana C Farinha, Taisiya Glushkova, Alon Lavie, Luisa Coheur, and André F. T. Martins. 2022. COMET-22: Unbabel-IST 2022 submission for the metrics shared task. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 578–585, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

C. Spearman. 1904. The Proof and Measurement of Association Between two Things. American Journal of Psychology, 15:88–103.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Hassan Ayinde, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Njoroge Kiragu, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Ochieng' , Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023, Mexico City, Mexico. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTScore: Evaluating text generation with BERT. In International Conference on Learning Representations.

## 9. Références des ressources linguistiques
