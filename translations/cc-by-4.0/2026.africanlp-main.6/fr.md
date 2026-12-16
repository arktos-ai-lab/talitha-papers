> Machine translation (fr) of "Developing an English–Efik Corpus and Machine Translation System for Digitization Inclusion" by Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey, https://aclanthology.org/2026.africanlp-main.6/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Développement d’un corpus anglais-Efik et d’un système de traduction automatique pour l’inclusion numérique

Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey

**Affiliations**  
Offiong Bassey Edet1,2, Mbuotidem Sunday Awak2, Emmanuel Oyo-Ita1,  
Benjamin Okon Nyong3, Ita Etim Bassey4,  
1University of Cross River River State, 2ML Collective, 3Arthur Jarvis University,  
4University of Calabar,  
, , ,  
, 

## Résumé

Les langues à faibles ressources servent de dépositaires inestimables de l'histoire humaine, préservant la diversité culturelle et intellectuelle. Malgré leur importance, ils restent largement absents des systèmes modernes de traitement du langage naturel. Bien que des progrès aient été réalisés pour les langues africaines largement parlées comme le swahili, le yoruba et l'amharique, les petites langues indigènes comme l'efik continuent d'être sous-représentées dans la recherche sur la traduction automatique. Cette étude évalue l'efficacité des modèles de traduction automatique neuronale multilingue de pointe pour la traduction anglais-Efik, en tirant parti d'un corpus parallèle à petite échelle de 13 865 paires de phrases. Nous avons affiné le modèle multilingue mT5 et le modèle NLLB-200 sur cet ensemble de données. NLLB-200 a surpassé mT5, obtenant des scores BLEU de 26,64 pour anglais-efik et 31,21 pour efik-anglais, avec des scores chrF correspondants de 51,04 et 47,92, indiquant une fluidité et une fidélité sémantique améliorées. Nos résultats démontrent la faisabilité du développement d'outils de traduction automatique pratiques pour les langues peu dotées et soulignent l'importance des pratiques de données inclusives et des évaluations ancrées culturellement pour faire progresser un TAL équitable.

## 1 Introduction

L’avancement rapide de l’intelligence artificielle (IA), en particulier dans le domaine du traitement du langage naturel (NLP), a considérablement amélioré la capacité de traduire des langues avec précision (Vaswani et al., 2017; Fan et al., 2021). Toutefois, toutes les langues n’ont pas bénéficié de manière égale de ces améliorations technologiques. De nombreuses langues indigènes, en particulier celles classées comme « à ressources limitées », manquent de jeux de données linguistiques suffisants et d'outils numériques nécessaires au développement de systèmes de traduction efficaces (Joshi et al., 2020 ; Nekoto et al., 2020). L'une de ces langues est l'efik, parlée principalement dans la partie sud de l'État de Cross River, au Nigéria, en particulier à Calabar South, Calabar Municipality, Odukpani, Akpabuyo, Bakassi et dans certaines parties d'Akamkpa. L'Efik est également parlé dans certaines parties de l'État d'Akwa Ibom au Nigeria et dans le nord-ouest du Cameroun (Mensah et Dzokoto, 2023 ; Offiong et Ansa, 2013 ; Mensah et Mensah, 2014).

Des technologies de traduction efficaces qui font le lien entre l'anglais et l'Efik pourraient donc avoir des avantages socio-économiques et culturels substantiels, améliorant la communication, favorisant l'inclusion et préservant l'identité culturelle.

Le manque de données reste un problème critique dans le développement de systèmes de traduction automatique neuronale pour les langues africaines à faibles ressources. La plupart des données Web disponibles sont petites et de mauvaise qualité (Adelani et al., 2022). Les systèmes existants ne parviennent souvent pas à traduire avec précision les expressions idiomatiques, les nuances culturelles et les structures linguistiquement complexes, ce qui affecte la qualité globale de la traduction. Le défi principal est la pénurie sévère de corpus parallèles (ensembles de phrases appariées en anglais et en efik), qui sont essentiels pour l'entraînement des modèles de traduction par IA (Agić et Vulić, 2019). De récentes tâches partagées telles que le défi AmericasNLP 2025 ont montré que la TA pour les langues autochtones à faibles ressources demeure extrêmement difficile en raison de la grave pénurie de données et de la complexité linguistique spécifique au domaine (Gibert et al., 2025).

Compte tenu de ces défis, cette étude évalue l'efficacité des modèles de traduction automatique multilingue de pointe, en particulier mT5 et NLLB-200, ajustés pour la traduction de l'anglais vers l'Efik.

## 2 Aperçu d'Efik

L'Efik est la langue indigène du peuple Efik, dont les principaux établissements se trouvent dans la partie sud de l'État de Cross River dans le sud-est du Nigeria (Mensah et Dzokoto, 2023). L'efik est l'une des premières langues du Nigeria à avoir été écrite et étudiée de manière systématique. Son prestige précoce a conduit les missionnaires à développer l’orthographe, la grammaire, le lexique et un corpus littéraire substantiel (Offiong et Ansa, 2013).

La langue fonctionne comme une lingua franca dans le sud de l'État de Cross River et est largement utilisée dans les programmes de radio et de télévision, les marchés, les églises et les activités politiques telles que les campagnes et les rassemblements. Elle est également enseignée dans la plupart des écoles primaires et secondaires publiques de la région, ainsi que dans les départements de linguistique de l'Université de Calabar et de l'Université de technologie de Cross River. Plusieurs dénominations religieuses, dont l'Église apostolique du Nigéria, l'Église du Mont Zion et l'Église presbytérienne, utilisent l'efik pendant les services, souvent avec une interprétation en temps réel en anglais.

L'Efik a été la première langue nigériane à être réduite à l'écriture (Noah, 2004) et la deuxième à recevoir une traduction complète de la Bible après le Yoruba (Offiong et Ansa, 2013).

## 2.1 Déclin et efforts de revitalisation

## 2.1.1 Déclin

L'efik occupait autrefois une place importante dans la radiodiffusion nationale et régionale, y compris dans les programmes d'information de Radio Nigeria de la fin des années 1960 au début des années 1980. Aujourd'hui, cependant, il n'est plus utilisé dans les médias de diffusion nationaux. La langue a également été abandonnée à un moment donné par le Conseil ouest-africain des examens (WAEC), malgré sa longue histoire en tant que langue écrite. Plusieurs facteurs contribuent à son déclin d'utilisation : un soutien technologique limité, un encouragement institutionnel insuffisant et une transmission intergénérationnelle décroissante. Peu de nouveaux matériaux ont été développés ces dernières décennies par rapport aux périodes antérieures. De plus, de nombreuses familles privilégient désormais l'anglais à l'Efik. Dans de nombreux foyers et quartiers, l'anglais est utilisé dans la communication quotidienne, souvent en raison de la fausse idée que la maîtrise de l'anglais est un marqueur d'intelligence. Par conséquent, de nombreux parents découragent les enfants d'apprendre ou de parler l'Efik, une tendance qui menace la vitalité de la langue dans les générations futures (Offiong et Ansa, 2013).

## 2.1.2 Efforts de revitalisation

Historiquement, diverses tentatives ont été faites pour élargir l'orthographe et le vocabulaire de l'Efik, bien que beaucoup n'aient pas connu une adoption généralisée. La dépendance de longue date aux emprunts lexicaux anglais continue de poser des défis dans le développement d'un système d'écriture robuste et entièrement standardisé (Offiong et Ansa, 2013).

Des outils communautaires tels que le dictionnaire en ligne Tete Dictionary ont émergé pour soutenir la littératie et l'accès au vocabulaire en Efik pour les apprenants (Odey et al., 2025).

## 3 Travaux connexes

Des recherches antérieures d'Arikpo et Dickson (2018) se sont concentrées sur le développement d'un système de traduction automatique anglais-efik utilisant une approche basée sur des règles plutôt que la traduction automatique neuronale (NMT) moderne. Le système reposait sur un petit dictionnaire bilingue contenant 500 mots anglais-efik et des règles de transfert définies manuellement pour effectuer les traductions. Bien qu'il ait produit des résultats raisonnables pour des phrases simples, ses performances se sont fortement dégradées sur des phrases complexes ou composées, soulignant les limites des méthodes basées sur des règles dans la gestion de structures syntaxiques diverses, d'inflections morphologiques et d'expressions idiomatiques. L'étude représente une première tentative d'automatiser la traduction pour l'efik, mais était limitée par la taille réduite du dictionnaire, l'absence de métriques d'évaluation robustes et l'incapacité à généraliser au-delà des règles codées manuellement. Malgré ces limitations, il reste un premier effort notable en matière de traduction automatique anglais-efik et souligne la nécessité de corpus plus importants, fondés sur des données, et de techniques modernes de traitement automatique du langage pour améliorer la qualité de la traduction des langues peu dotées en ressources.

Le corpus parallèle JW300, d'abord collecté par Agić et Vulić (2019), a fourni un ensemble à grande échelle de paires de versets bibliques en anglais et en efik et est devenu fondamental pour les premières recherches en traduction. S'appuyant sur cela, l'initiative communautaire Masakhane (Nekoto et al., 2020) a démontré l'efficacité des données issues du crowdsourcing : des bénévoles à travers l'Afrique ont aligné du texte en efik, et leur modèle de traduction automatique basé sur Transformer a obtenu des scores BLEU de 33,48 pour l'anglais-efik et de 33,68 pour l'efik-anglais, démontrant une performance de traduction solide et contribuant à des protocoles d'évaluation ouverts.

Plus récemment, Kalejaiye et al. (2025) ont introduit le jeu de données Ibom NLP, couvrant plusieurs langues de l'Akwa Ibom, y compris l'Efik. Leur travail démontre l’efficacité de la mise au point de modèles massivement multilingues, tels que M2M-100 et NLLB-200 (NLLB Team et al., 2022), pour les langues nigérianes à faibles ressources. Sur la traduction anglais-efik, les modèles ont obtenu des scores BLEU allant jusqu'à 36, tandis que pour l'efik-anglais, le meilleur score BLEU atteint était de 34,6, soulignant le potentiel du transfert croisé-linguistique même avec des données limitées.

Alors que des travaux antérieurs tels que Nekoto et al (2020) rapportent des scores BLEU plus élevés sur les données anglais-Efik basées sur JW300, ces résultats sont largement spécifiques au domaine (religion-bible). En revanche, notre corpus introduit des données plus diverses et naturelles à travers plusieurs domaines, y compris la conversation quotidienne, la famille et les relations, l'agriculture, l'environnement, la santé et l'éducation, en mettant l'accent sur la généralisation plutôt que sur la mémorisation du domaine.

## 4 Méthodologie

## 4.1 Création d'un ensemble de données

Toutes les phrases en anglais ont été traduites par six locuteurs natifs de l’efik et deux linguistes formés à l’efik, et vérifiées indépendamment par deux linguistes supplémentaires. Tous les annotateurs sont bilingues anglais et Efik. Nous avons initialement traduit 14 000 phrases anglaises en Efik. Après avoir supprimé les entrées en double, les traductions incomplètes et les paires de phrases bruitées lors du nettoyage des données, l'ensemble de données final contient 13 865 paires parallèles anglais-Efik de haute qualité. Le jeu de données est stocké au format JSONL encodé en UTF-8 pour un prétraitement efficace et une reproductibilité.

Chaque phrase a été attribuée à un traducteur principal, qui a produit une seule traduction en Efik. La traduction a ensuite été examinée de manière indépendante par au moins deux annotateurs différents qui n'ont pas produit la traduction originale. En cas de désaccord, un examinateur linguiste a procédé à l'arbitrage final et à la correction.

## 4.1.1 Collecte des données

Les phrases sources en anglais ont été créées par une combinaison de génération par un grand modèle de langage (LLM) contrôlé dans plusieurs domaines, de phrases écrites manuellement par des linguistes bilingues Efik-anglais et des locuteurs natifs, ainsi que d'exemples de phrases tirés d'un dictionnaire Efik-anglais imprimé. Les invites du LLM ont été conçues pour générer des phrases courtes et diversifiées par domaine, couvrant des domaines tels que la conversation quotidienne, la nourriture, les récits, la religion et les connaissances générales. Les exemples de dictionnaire ont été sélectionnés, numérisés et vérifiés manuellement pour garantir leur exactitude et leur usage contemporain.

Les annoteurs ont été instruits de préserver le sens sémantique tout en assurant un phrasé naturel en efik plutôt qu’une traduction littérale mot pour mot. Le Learner's Dictionary of the Efik Language (Aye, 1991) a été utilisé comme ressource de référence pour résoudre l'ambiguïté lexicale, vérifier les significations des mots et confirmer les conventions orthographiques, en particulier pour le vocabulaire moins fréquent ou plus ancien. Chaque phrase traduite a été revue par au moins deux annoteurs indépendants pour assurer la correction grammaticale, la fidélité sémantique et la naturalité.

## 4.1.2 Couverture de domaine

Le tableau 1 montre la répartition par domaine des phrases anglaises collectées avant le nettoyage final.

L’ensemble de données couvre un large éventail de domaines, la plus grande partie provenant de la conversation quotidienne (7 245 phrases), suivie de la famille et des relations (1 885) et de l’alimentation et de l’agriculture (1 237). Les catégories plus petites comprennent la nature et l'environnement, la religion, le temps et le nombre, la santé, l'éducation et les salutations. Les phrases qui ne s'intégraient pas clairement dans l'une de ces catégories ont été regroupées sous "autres" (872), garantissant ainsi que tout le matériel source était pris en compte tout en maintenant une classification de domaine significative.

p03-01.png

Tableau 1 : Distribution des domaines des phrases.

## 4.1.3 Extraction des données

Chaque paire parallèle a été stockée en tant qu'objet JSON en utilisant la structure suivante :

{ "eng": "my sister is brushing her hair before going to school.",

"efi": "eyeneka mi ke asari idet esie mbemiso enye aka ufọkñwed." }

Chaque ligne du fichier JSONL représente une paire de phrases English-Efik, ce qui rend le jeu de données facile à prétraiter et compatible avec les boîtes à outils NLP standard telles que HuggingFace Transformers, OpenNMT et Fairseq.

## 4.2 Prétraitement des données

## 4.2.1 Nettoyage des données

Le jeu de données a subi des étapes de nettoyage, y compris la suppression des doublons, l'élimination des espaces supplémentaires et la standardisation de l'encodage du texte en UTF-8. Les phrases avec des traductions incomplètes ou incohérentes ont été écartées.

## 4.2.2 Fractionnement des ensembles de données

Après nettoyage et normalisation, le corpus parallèle anglais-efik contenant 13 865 paires de phrases a été divisé en 10 398 pour l'entraînement, 1 387 pour la validation et 2 080 pour les tests, comme résumé dans le Tableau 2.

p04-01.png

Tableau 2 : Répartition des ensembles de données.

## 4.3 Statistiques et analyse des ensembles de données

## 4.3.1 Aperçu qualitatif

L'ensemble de données contient 13 865 entrées parallèles anglais-efik, couvrant un large éventail de communications quotidiennes.

Il comprend à la fois des traductions au niveau des phrases et des entrées au niveau des mots ou des expressions, en particulier pour les termes culturellement spécifiques qui nécessitent une explication contextuelle. Lexicalement, le corpus contient 11 080 types de mots anglais uniques avec 103 734 jetons, et 11 218 types de mots Efik uniques avec 100 458 jetons.

L'anglais et Efik partagent la même phrase la plus longue de l'ensemble de données, composée de 57 mots, tandis que les entrées les plus courtes sont des traductions d'un seul mot. Cette distribution reflète un mélange d'échanges conversationnels, d'expressions générales de domaine, et de passages narratifs ou didactiques plus longs.

## 4.3.2 Distribution de la longueur des phrases

Les phrases en anglais ont une longueur moyenne d'environ 6 mots, avec la plupart des phrases se situant entre 2 et 12 mots. Les phrases en efik ont une longueur moyenne d'environ 5 mots, la plupart des entrées se situant entre 2 et 10 mots.

En résumé, le corpus présente une grande variété de longueurs de phrases, ce qui est important pour l'entraînement d'un modèle de traduction qui doit traiter à la fois des énoncés conversationnels courts et des phrases plus longues et structurellement complexes. Les phrases courtes incluent généralement des salutations, des réponses, des exclamations et des échanges conversationnels simples, tandis que les phrases plus longues proviennent souvent de contenus éducatifs, descriptifs ou religieux.

p04-02.png

p04-03.png

Figure 1 : Distribution de la longueur des phrases pour l’anglais et l’Efik.

## 4.3.3 Fréquence du vocabulaire

p04-04.png

Tableau 3: Top 10 des mots les plus fréquents en anglais et en efik avec leur nombre.

D'après le tableau 3, on peut constater que certains mots fonctionnels Efik apparaissent avec une fréquence très élevée comparée à l'anglais, reflétant les schémas morphologiques et syntaxiques de la langue. Dans l'ensemble, la distribution souligne les défis communs dans les langues à faibles ressources et riches morphologiquement, y compris la diversité lexicale clairsemée, la répétition élevée des marqueurs grammaticaux et les taux accrus de jetons hors vocabulaire, ce qui motive l'utilisation de la tokenisation des sous-mots et des corpus plus larges et plus diversifiés pour améliorer la qualité de la traduction.

## 4.4 Formation des modèles

## 4.4.1 Configuration d'entraînement

Nous avons adopté une approche de transfert d'apprentissage en ajustant finement deux modèles massivement multilingues : mT5-small (Xue et al., 2021), un Transformer texte-à-texte pré-entraîné sur 101 langues, et NLLB-200 (NLLB Team et al., 2022), un modèle séquence-à-séquence couvrant plus de 200 langues. Il a été démontré que l’apprentissage par transfert est plus efficace pour les langues à faibles ressources que l’apprentissage de modèles à partir de zéro (Downey et coll., 2024).

Les deux modèles ont été sélectionnés pour leur efficacité, leur généralisabilité et leur adéquation pour l'adaptation multilingue. L'entraînement a été effectué à l'aide de la bibliothèque Hugging Face Transformers avec une optimisation structurée et des paramètres hyperparamétriques adaptés à la traduction anglais-Efik à faibles ressources.

p05-01.png

Tableau 4 : Hyperparamètres finaux utilisés pour les modèles mT5 et NLLB.

## 4.5 Méthodologie d'évaluation

La qualité de la traduction a été évaluée à l'aide de métriques automatiques et d'une analyse qualitative des erreurs.

## 4.5.1 Évaluation automatique

Nous avons calculé BLEU (Papineni et al., 2002) et chrF (Popović, 2015) en utilisant la bibliothèque Evaluate de Hugging Face. BLEU mesure le chevauchement des n-grammes, tandis que chrF, une métrique basée sur les n-grammes de caractères, capture les modèles morphologiques et orthographiques, ce qui est particulièrement important pour les langues avec une complexité tonale et flexionnelle.

Le tableau 5 résume les scores BLEU et chrF pour les modèles mT5 et NLLB zéro-shot et affinés sur la traduction anglais-Efik dans les deux directions. Les cellules ombrées en gris indiquent les meilleurs résultats pour chaque métrique et direction. Les deux modèles fonctionnent mal en mode zero-shot, avec mT5 largement incapable de générer des traductions significatives et NLLB produisant des sorties sémantiquement faibles. Le réglage fin améliore considérablement les performances: mT5-FT réalise des gains modérés, tandis que NLLBFT atteint les scores les plus élevés dans toutes les directions et mesures, démontrant une gestion supérieure de la signification sémantique et de la fluidité.

p05-02.png

Tableau 5 : Scores BLEU et chrF pour les modèles mT5 et NLLB en zéro-shot et affinés sur la traduction anglais-efik.

## 4.5.2 Analyse qualitative des erreurs

Nous avons réalisé une analyse qualitative des erreurs sur un échantillon de phrases de test pour les modèles mT5-FT et NLLBFT. Chaque traduction a été soigneusement inspectée pour les substitutions, les omissions et les mots partiellement corrects. Les erreurs sont surlignées en rouge et le contenu omis est indiqué en utilisant des crochets rouges en italique. Cette analyse fournit des informations supplémentaires sur les forces et les faiblesses de chaque modèle, complétant les métriques d'évaluation automatique (Tableau 5).

Le tableau 6 présente des exemples sélectionnés de traductions de l'anglais à l'Efik. Dans le premier exemple, le modèle mT5 omet la phrase répétée eti eti, tandis que NLLB la conserve correctement. Dans le second exemple, NLLB produit une traduction plus fluide et sémantiquement précise que mT5, qui échoue dès le départ en introduisant un contenu fallacieux et des choix de mots incorrects. Dans les exemples anglais-Efik, bien que NLLB préserve la plupart du sens, il manque certaines nuances contextuelles à la fin de la phrase (par exemple, la traduction de "fancy").

Le tableau 7 présente des traductions sélectionnées de l'Efik vers l'Anglais. NLLB maintient la signification sémantique globale des phrases sources, même lorsque la traduction n'est pas strictement mot à mot, ce qui est typique et souhaitable dans la traduction naturelle. En revanche, mT5 produit souvent des choix lexicaux incorrects, modifie la signification des termes spécifiques au domaine et ne traduit pas correctement les entités nommées, telles que "Otu".

p06-01.png

Tableau 6 : Comparaison qualitative des traductions de l'anglais vers l'Efik produites par mT5 et NLLB.

p06-02.png

Tableau 7 : Comparaison qualitative des traductions de l'Efik vers l'anglais produites par mT5 et NLLB.

Dans l'ensemble, NLLB démontre une fidélité, une fluidité et une gestion robuste du contenu culturellement spécifique plus élevées que mT5 dans la traduction de l'Efik à l'Anglais.

## 5 Résultats et discussion

La traduction entre l’anglais et l’Efik reste difficile malgré l’utilisation de modèles d’apprentissage par transfert multilingues. mT5 et NLLB fonctionnent bien sur les mots à haute fréquence et les phrases simples, mais ils ont souvent du mal avec les expressions idiomatiques, les inflexions morphologiques et les structures plus longues ou plus complexes.

L'analyse qualitative révèle que mT5 produit fréquemment des choix lexicaux incorrects, modifie les significations spécifiques au domaine et échoue parfois à traduire correctement les entités nommées. NLLB, en revanche, préserve généralement la signification sémantique globale, même lorsque les traductions ne sont pas strictement mot à mot, démontrant une fidélité, une fluidité plus élevées et une meilleure gestion du contenu culturellement spécifique.

Ces limitations sont en partie dues à la rareté des données parallèles, à l'absence d'équivalents directs en efik pour certains termes anglais et au vocabulaire moins couramment utilisé. Dans l'ensemble, les résultats mettent en évidence le potentiel des approches actuelles de réglage fin multilingue pour les langues peu dotées en ressources, tout en soulignant la nécessité de disposer de données supplémentaires et d'une couverture de domaine plus large pour améliorer la qualité et la couverture de la traduction.

## 6 Conclusion

Cette étude présente des systèmes de traduction multilingue affinés pour l'anglais-Efik, utilisant à la fois les modèles mT5-small et NLLB-200 sur un corpus parallèle de 13 865 paires de phrases. Les résultats démontrent que, même avec des données limitées, NLLB produit des traductions qui préservent mieux le sens sémantique, gèrent le contenu culturellement spécifique et maintiennent la fluidité par rapport à mT5, qui a du mal avec la précision lexicale et les entités nommées. Les deux modèles, cependant, font face à des défis avec des expressions idiomatiques, des structures de phrases complexes et un vocabulaire moins commun ou plus ancien, reflétant les difficultés intrinsèques de la traduction de langues à faibles ressources.

Notre travail contribue à un ensemble de données anglais-Efik organisé par la communauté et à un pipeline reproductible pour affiner les modèles multilingues, fournissant une base pour la recherche future en TALN sur les langues africaines sous-représentées. Les résultats soulignent l'importance d'augmenter le volume et la diversité des données parallèles pour améliorer la fidélité et la couverture de la traduction. Des techniques telles que la rétrotraduction, l’augmentation des données et l’annotation par crowdsourcing pourraient aider à combler les lacunes actuelles en matière de représentation linguistique.

Enfin, cette étude met en évidence le potentiel des grands modèles de traduction multilingue spécialisés, comme démontré par mT5 et NLLB-200, pour la traduction automatique bidirectionnelle anglais-efik. En combinant des données parallèles de haute qualité avec un réglage fin efficace de tous les paramètres, les travaux futurs peuvent améliorer davantage les métriques d'évaluation automatique et la qualité de traduction perçue par l'humain. Dans l'ensemble, cette recherche représente une étape vers une NLP plus inclusive, soutenant le développement de systèmes de traduction robustes et linguistiquement informés pour l'Efik et d'autres langues africaines à ressources limitées.

## 7 Limites

Malgré des résultats prometteurs, notre étude présente plusieurs limitations. La taille de l'ensemble de données (13.8K paires de phrases) limite l'exposition aux expressions idiomatiques et au langage spécifique au domaine. La variation orthographique, en particulier dans la marque de ton et les différences dialectales au sein de l'Efik, peut réduire la cohérence de la traduction. Bien que le BLEU et le chrF (Papineni et al., 2002 ; Popović, 2015) fournissent des informations quantitatives utiles, ils ne capturent pas pleinement les jugements humains en matière de fluidité ou d'adéquation culturelle (Kreutzer et al., 2022). De plus, notre évaluation humaine a été limitée en échelle en raison des contraintes de ressources. Les travaux futurs devraient élargir le jeu de données, appliquer une normalisation phonologique et impliquer une annotation pilotée par la communauté afin de mieux capturer la diversité linguistique et les nuances culturelles (Joshi et al., 2020).

## 8 Remerciements

Nous tenons à remercier le Prof. Eyo Mensah, le Dr. David Adelani, le Dr. Orok Duke, le Dr. Enoima Umoh, Gideon George, Abraham Owodunni, Steven Kolawole, Luel Hagos et Saheed Azeez pour leurs précieux retours et leur soutien tout au long de ce travail. Nous adressons également nos sincères remerciements à Archibong Archibong, Andrew Nkpanam, Pst. Praize Aye, M. Archibong Effiong, Mme Edung, Elder Edem Mensah, Mme Ansa Edem, M. Felix Effiom, Sylvia Edem Mensah, et d’autres locuteurs natifs, linguistes et contributeurs de la communauté pour leurs efforts de traduction et de validation. Leur expertise linguistique et culturelle a rendu ce projet possible.

Nous remercions également le chef E. U. Aye pour sa contribution fondamentale à la documentation linguistique de l'efik à travers A Learner's Dictionary of the Efik Language, qui a servi de référence importante lors de l'élaboration du jeu de données.

Nous reconnaissons également la communauté Africa NLP open-source, en particulier Masakhane, pour avoir favorisé un environnement de recherche collaboratif qui a permis une recherche reproductible. Enfin, nous remercions le Machine Learning Collective, une communauté de chercheurs en apprentissage automatique, pour leur soutien et leurs conseils.

## Références

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen R. Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint. ArXiv:2205.02022.

Željko Agić and Ivan Vulić. 2019. Jw300: A widecoverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the ACL, Florence, Italy.

Iwara Arikpo and Iniobong Dickson. 2018. Development of an automated english-to-local-language translator using natural language processing. International Journal of Scientific and Engineering Research, 9.

E. U. Aye. 1991. A Learner's Dictionary of the Efik Language, volume 1. Evans Brothers (Nigeria Publishers) Limited.

C.M. Downey, Terra Blevins, Dhwani Serai, Dwija Parikh, and Shane Steinert-Threlkeld. 2024. Targeted multilingual adaptation for low-resource language families. In Findings of the Association for Computational Linguistics: EMNLP 2024, page 15647-15663.

Angela Fan, Shruti Bhosale, Holger Schwen, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goya, Tom Birch Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. JMLR, pages 1-48.

Ona de Gibert, Robert Pugh, Ali Marashian, Raúl Vázquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan C. Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno Veliz, Ángel Lino Campos, Rolando Coto-Solano, Aldo Alvarez, Marvin Agüero-Torales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, and 3 others. 2025. Findings of the americasnlp 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), page 134-152.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-Mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom nlp: A step toward inclusive natural language processing for nigeria's minority languages. arXiv preprint arXiv:2511.06531.

Julia Kreutzer, Isaac Caswell, Lisa Wang3, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb1, Benoît Sagot1, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, and 33 others. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, Volume 10, page 50-72.

Eyo Mensah and Eyamba Mensah. 2014. The adaptation of english consonants by efik learners of english. English Language Teaching, 7(3).

Eyo O. Mensah and Vivian Afi Dzokoto. 2023. Melting intestines, red hearts, and scattering eyes: exploring embodiment in the efik feeling lexica.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo1, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and 29 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

P. Noah. 2004. Toward a more phonemic efik orthography. In O. Ndimele, editor, Language and Culture in Nigeria. A Festschrift for Okon Essien, pages 587-594. Emhai Press, Port Harcourt.

Elizabeth Akpanke Odey, Emmanuel E. Etta, Louis Ajom Edet, Ikike I. Ufford, Columba Apeh Apeh, James Ajang Aboh, Essien Udoka Edem, Alex Abang Ebu, Eni Eja Alobo, Miebaka Nabiebu, and Gabriel Etim-Ben Inyang. 2025. Efik cultural context in language acquisition: A comparative study of immersion versus traditional methods. Forum for Linguistic Studies, 7.

Offiong Ani Offiong and Stella Ansa. 2013. The efik language: A historical profile. Research in Humanities and Social Sciences, 3(6).

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, page 311-318.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, page 392-395.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. arXiv preprint arXiv:1706.03762.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, page 483-498. Association for Computational Linguistics.
