> Machine translation (fr) of "Crowdsourced Phrase-Based Tokenization for Low-Resourced Neural Machine Translation: The Case of Fon Language" by Bonaventure F. P. Dossou, Chris C. Emezue, https://arxiv.org/abs/2103.08052, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Tokenisation par crowdsourcing basée sur des phrases pour la traduction automatique neuronale à faibles ressources : le cas de la langue Fon

Bonaventure F. P. Dossou, Chris C. Emezue

**Affiliations**  
Bonaventure F. P. Dossou  
Chris C. Emezue  
Jacobs University Bremen  
Technical University of Munich  
  


## Résumé

Construire des modèles de traduction automatique neuronale (NMT) efficaces pour les langues africaines indigènes très peu dotées en ressources et morphologiquement riches constitue un défi ouvert. En plus de la question de la recherche de ressources disponibles pour elles, beaucoup de travail est consacré au prétraitement et à la tokenisation. Des études récentes ont montré que les méthodes de tokenisation standard ne traitent pas toujours adéquatement les propriétés grammaticales, diacritiques et tonales de certaines langues africaines. Cela, couplé à la disponibilité extrêmement faible d'échantillons d'entraînement, entrave la production de modèles NMT fiables. Dans cet article, en utilisant la langue fon comme étude de cas, nous revisitons les méthodes de tokenisation standard et introduisons la tokenisation basée sur les expressions de mots (WEB), une stratégie de tokenisation de super-mots impliquant l'humain pour créer un vocabulaire plus représentatif pour l'entraînement. De plus, nous comparons notre stratégie de tokenisation à d'autres sur les tâches de traduction Fon-Français et Français-Fon.

## 1 Introduction

Motivation : Dans ce travail, quand nous disons traduction, nous nous concentrons en fait sur la transcréation, qui est une forme de traduction qui prend en considération les attributs culturels de la langue. En fait, alors que la traduction se concentre sur le remplacement des mots dans une langue source par les mots correspondants dans une langue cible, la transcréation se concentre sur la transmission du même message et du même concept dans une langue cible tout en conservant le style, l’intention et le contexte de la langue cible.

La transcréation est d'une importance capitale dans les langues africaines car la manière dont les idées sont transmises dans les langues africaines est entièrement différente de l'anglais ou d'autres langues non africaines. Par exemple, la langue igbo n'a pas de traduction littérale pour "Bonjour", mais a plutôt sa façon d'exprimer quelque chose de similaire: "Ị bọọla chị". Dans la langue fon également, il n'existe pas de traduction littérale pour "Merci", et ils disent "Enan tchè numi" comme moyen d'exprimer de la gratitude. Alors que la plupart des langues du monde ont quelques-unes de ces "expressions" qui ne sont pas traduites littéralement, elles (expressions linguistiques avec des significations non littérales) abondent dans la plupart des langues africaines. Cela souligne l'importance de revoir la traduction des langues africaines, en insistant sur la transmission du message dans sa forme originale, plutôt que sur une traduction mot à mot.

Problème de tokenisation avec la transcréation : Ici, nous essayons de démontrer l'effet de la tokenisation sur la transcréation et l'importance de la connaissance préalable de la langue pour la tokenisation des langues africaines contraintes en ressources comme le Fon.

Compte tenu de la phrase fon suivante : « mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ », comment la tokeniseriez-vous le mieux ? Que se passe-t-il si nous mettons en œuvre la méthode standard de division de la phrase en ses éléments de mot : soit en utilisant le délimiteur d'espace, soit en utilisant des unités de sous-mot ?

p01-02.png

Figure 1 : Tokenisation de « mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ » en utilisant le délimiteur d'espace

Cela a été fait (voir Figure 1) et nous avons découvert qu'un modèle de traduction (vers le français), entraîné sur des phrases divisées de cette manière, a donné une traduction littérale de «chaque singe est entré dans la vie avec sa tête, son destin» pour la phrase Fon ci-dessus. Mais nous ne parlons pas d'un singe ici.

C'est une métaphore et donc le sens de certains des mots doit être considéré collectivement comme des syntagmes.

En utilisant un tokeniseur basé sur les syntagmes, nous avons obtenu le regroupement montré dans la Figure 2. Un locuteur natif A, en examinant certaines de ces expressions groupées, signalera rapidement le problème posé par ces expressions groupées. Peut-être que le modèle basé sur les syntagmes n'a pas pu apprendre efficacement les syntagmes en raison des faibles données sur lesquelles il a été entraîné ? De plus, nous avons obtenu une traduction de «singe chaque vient au monde dans vie avec tête et destin» (en anglais : «monkey each comes into world in life with head and fate»). Cependant, cela ne capte pas pleinement l'idée et la signification du message en Fon.

p02-01.png

Figure 2 : Tokenisation de « mɛtà mɛtà wɛ zìnwó hɛn wa aligbo mɛ » à l'aide d'un tokeniseur basé sur les syntagmes

Maintenant, avec l'aide de A, pour cet exemple particulier, nous obtenons un regroupement surprenant comme le montre la Figure 3 : Lorsque nous entraînons un modèle basé sur le regroupement de mots et d'expressions fourni par A, nous obtenons une traduction qui est la plus proche de l'expression réelle : « Chaque être humain naît avec ses chances ». Une autre interprétation serait que nous devons être ouverts aux changements et apprendre constamment à tirer parti de chaque situation de la vie.

p02-03.png

Figure 3 : Tokenisation utilisant des connaissances préalables de A

La tokenisation est généralement considérée comme un problème résolu. Pourtant, dans la pratique, nous rencontrons souvent des difficultés à utiliser des tokeniseurs standards pour des tâches NMT, comme montré ci-dessus avec le fon. Cela peut être dû à des besoins spéciaux de tokenisation pour des domaines particuliers (comme la médecine (He et Kayaalp, 2006; Cruz Díaz et Maña López, 2015)), ou des langues. Le Fon, l'une des cinq classes des groupes de langues Gbe (Aja, Ewe, Fon, Gen, et Phla-Phera selon (Capo, 2010)), est parlé par environ 1,7 million de personnes situées dans le sud-ouest du Nigeria, au Bénin, au Togo et dans le sud-est du Ghana. Il existe environ 53 dialectes différents de Fon parlés dans tout le Bénin. Fon a une grammaire et une syntaxe complexes, est très tonal avec des diacritiques très influents (Dossou et Emezue, 2020). Malgré le fait qu'il soit parlé par 1,7 million de locuteurs, Joshi et al. (2020) ont classé le fon comme «laissé pour compte» ou «peu étudié» en TALN. Cela pose un défi lors de l'utilisation des méthodes de tokenisation standard.

Étant donné que la plupart des phrases Fon (et par extension la plupart des langues africaines) ressemblent à la phrase de la figure 1 (ou à la combinaison de telles expressions), il est nécessaire de revoir la tokenisation de ces langues. Dans cet article, en utilisant le Fon dans notre expérience, nous examinons les méthodes de tokenisation standard, et introduisons la tokenisation basée sur les expressions de mots (WEB). De plus, nous testons notre stratégie de tokenisation sur les tâches de traduction Fon-Français et Français-Fon. Nos principales contributions sont le jeu de données, notre analyse et la proposition de WEB pour les langues africaines extrêmement peu dotées en ressources (ALRLs). Le jeu de données, les modèles et le code seront publiés en accès libre sur notre page GitHub.

## 2 Contexte et travaux connexes

Les modèles modernes de NMT nécessitent généralement une grande quantité de données parallèles afin d'apprendre efficacement les représentations de langues source et cible morphologiquement riches. Bien que les solutions proposées, telles que l'apprentissage par transfert à partir d'une langue à ressources élevées (HRL) vers la langue à faibles ressources (LRL) (Gu et al., 2018 ; Renduchintala et al., 2018 ; Karakanta et al., 2018), et l'utilisation de données monolingues (Sennrich et al., 2016a ; Zhang et Zong, 2016 ; Burlot et Yvon, 2018 ; Hoang et al., 2018), se sont avérées efficaces, elles ne sont toujours pas capables de produire de meilleurs résultats de traduction pour la plupart des ALRL. Les méthodes de tokenisation standard, comme Subword Units (SU) (Sennrich et al., 2015), inspirées par le codage par paires d'octets (BPE) (Gage, 1994), ont grandement amélioré les systèmes NMT actuels. Cependant, des études ont montré que le BPE n'améliore pas toujours les performances des systèmes de NMT pour les langues analytiques (Abbott et Martinus, 2018). Ngo et al. (2019) montrent que lorsque des différences morphologiques existent entre les langues sources et cibles, les SU n'améliorent pas significativement les résultats. Par conséquent, il y a un grand besoin de revisiter la NMT en mettant l'accent sur les langues morphologiquement complexes et peu dotées comme le fon. Cela peut impliquer d'examiner comment adapter les stratégies NMT standard à ces langues.

## 3 stratégies de tokenisation et leurs défis pour Fon

Dans cette section, nous discutons brièvement des stratégies de tokenisation standard utilisées dans NMT, ainsi que des défis rencontrés lors de leur application à Fon. La tokenisation basée sur les mots (WB) consiste à diviser les phrases en mots, selon un délimiteur. Nous montrerons les limites de cette méthode à l'aide de cette expression fon : «un ɖo ganji». «Un» en soi est une interjection, pour exprimer une émotion de surprise ou d’étonnement. Mais « un ɖo » signifie déjà « je suis », « je suis à » ou « j'ai », selon le contexte dans lequel il est utilisé. L'expression complète, «un ɖo ganji», peut signifier «je vais bien» ou «ça va».

La tokenisation basée sur les syntagmes (PhB) encode les syntagmes (groupes de mots) comme des unités atomiques, au lieu des mots. En conséquence, les modèles entraînés sur PhB ont la capacité d'apprendre et d'interpréter des syntagmes spécifiques à la langue (syntagmes nominaux, verbaux et prépositionnels), ce qui le rend meilleur que WB pour la langue fon. Cependant, en raison du faible niveau de ressources de la langue et de l'aléa des alignements PhB, certaines paires extraites ne sont pas toujours irréprochables sur le plan contextuel. Par exemple, l'alignement informatique a donné respectivement [zɛn, une (un, une)] et [azɔn, la (le, la, les)], au lieu de [zɛn, une marmite (une marmite)] et [azɔn, la maladie (la maladie)].

L’encodage avec SU a fait de grands progrès en NMT, en particulier en raison de sa capacité à encoder efficacement des mots rares hors vocabulaire (Sennrich et al., 2016b). Machácek et al. (2018), en analysant la segmentation des mots pour la NMT, ont rapporté que la propriété commune de BPE et SU repose sur la distribution des séquences de caractères, mais ne tient pas compte des propriétés morphologiques des langues en question. Outre la tokenisation basée sur des règles, il existe également des approches d’apprentissage automatique de la tokenisation, qui nécessitent malheureusement une quantité importante d’échantillons d’entraînement (versions originales et tokenisées des mêmes textes) (Riley, 1989; Mikheev, 2000; Jurish et Würzner, 2013). À notre connaissance, il n'existe aucune tokenisation spécifique à la langue proposée pour le fon en particulier, ni pour les ALRLs en général, bien qu'un certain nombre de travaux aient porté sur l'adaptation de la NMT spécifiquement à ces langues (comme (Orife et al., 2020; van Biljon et al., 2020; Vaswani et al., 2017), pour n'en citer que quelques-uns).

## 4 Tokenisation basée sur les expressions de mots (WEB)

WEB implique l'alignement et l'extraction d'expressions significatives basées sur les composantes linguistiques du Fon (phonèmes, morphèmes, lexèmes, syntaxe et contexte). Cela nécessite l'assistance de locuteurs natifs bilingues fon-français. Quelques exemples de bons alignements sont :

p03-02.png

Il est important de noter que WEB n'est pas un processus humain dans la boucle, car il ne nécessite pas d'intervention humaine pour s'exécuter. L'intervention humaine se produit lors du nettoyage et du prétraitement de l'ensemble de données. Nous décrivons notre algorithme comme un algorithme de recherche récursive qui trouve la combinaison optimale de mots et d'expressions qui produira une meilleure traduction pour une phrase source. L'algorithme suivant a été conçu pour encoder les phrases d'entrée en utilisant les vocabulaires établis:

1. parcourir le vocabulaire et produire une liste L de toutes les combinaisons de mots possibles pour les mots et expressions apparaissant dans la phrase S.

2. Principe important en Fon: ordres de mots plus élevés = expressions plus précises et plus significatives. En utilisant ce principe, pour chaque élément (mot ou expression), w ∈ L,

(a) Vérifiez s'il existe un ordre de mot supérieur, v ∈ L, tel que w ⊊ v.

(b) Si 2a est vrai, écarter w, sinon conserver w.

3. La sortie est une liste L̂ des expressions optimales issues de la liste L initiale, constituant la phrase initiale S.

4. Ajoutez les étiqueteurs <start> et <end> respectivement au début et à la fin de chaque élément ŵ (mot ou expression) ∈ L̂.

5. Encodez chaque ŵ (mot ou expression) ∈ L̂

Nous soutenons que WEB s'adapte bien car il ne nécessite que des connaissances et des intuitions de la part de bilingues, ce qui signifie que nous pouvons obtenir ces syntagmes par production participative (crowdsourcing). Nous voulons affirmer clairement, afin d'éviter toute confusion, que WEB pourrait être interprété comme une autre version de PhB, impliquant une évaluation humaine.

Pour notre étude, il a fallu un groupe de 8 personnes, toutes bilingues parlant Fon et français, et environ 350 heures au total pour aligner et extraire manuellement des phrases significatives. Aucune formation préalable n’a été faite avec les annoteurs, étant donné qu’ils sont en majorité linguistes et natifs de la langue fon. Cela a rendu l'étape de la division des phrases en expressions plus naturelle, plus fiable et plus rapide.

## 5 Le jeu de données Fon-Français : processus de collecte, de nettoyage et d'expansion des données

Comme notre objectif est de créer un système de traduction fiable pour être utilisé par la communauté fon-parlante moderne, nous avons décidé de recueillir plus de données sur le domaine des conversations quotidiennes pour cette étude. Grâce à de nombreuses collaborations avec des bilingues fon-français, des journalistes et des linguistes, nous avons recueilli des citations courantes, des proverbes et des phrases avec leur traduction française. Après l'étape de la collecte, nous avons obtenu un jeu de données de 8074 paires de phrases Fon-français.

Le processus de nettoyage, qui impliquait les bilingues fon-français, consistait principalement à analyser les significations contextuelles des phrases fon et à vérifier la qualité des traductions françaises. Dans de nombreux cas, où les traductions françaises étaient vraiment mauvaises, nous avons apporté des corrections importantes.

Une autre observation majeure a été la présence de nombreuses phrases longues et complexes. C'est d'où est venue l'idée d'élargir l'ensemble de données: nous avons procédé à diviser, lorsque cela était possible, les phrases Fon en expressions courtes, indépendantes et significatives (expression de 1-6 mots), et en conséquence ajouter leurs traductions françaises respectives. À la fin de ces processus, nous avons obtenu notre jeu de données final de 25 383 paires de phrases fon-françaises. Les expériences, décrites dans cet article, ont été réalisées en utilisant le jeu de données final (Dossou et al., 2021).

Nous croyons fermement que l’implication des bilingues fon-français dans le processus de nettoyage a grandement amélioré la qualité de l’ensemble de données. En effet, de nombreuses erreurs de traduction initiales ont été ignorées par la tokenisation et les techniques de nettoyage standardisées, basées sur des règles (comme WB, PhB et SU). Cependant, grâce aux connaissances intuitives ou en langage naturel des bilingues Fon-Français, la plupart des erreurs ont été corrigées. Cela souligne l'importance d'avoir des locuteurs natifs de langues africaines peu dotées en ressources pour nettoyer et examiner le jeu de données durant les premières étapes de sa compilation.

## 6 Méthodologie, résultats et conclusion

Dans cette section, nous décrivons l'implémentation de WB, PhB, SU, WEB et nous comparons les résultats de notre modèle NMT entraîné sur eux pour notre analyse.

## 6.1 Création de vocabulaires pour WB, PhB, SU et WEB

Pour WB, nous avons segmenté les phrases selon le délimiteur standard « espace », en utilisant le tokeniseur de texte TensorFlow-Keras, obtenant un vocabulaire de 7 845 et 8 756 tokens (mots) respectivement en fon et en français.

Pour PhB, nous avons utilisé le modèle IBM1 du module nltk.translate.api pour aligner et extraire toutes les paires de phrases possibles. Notre principale observation était que certaines paires générées n'étaient soit pas significatives, soit ne correspondaient pas, mais nous n'avons pas tenté de les réorganiser afin de voir comment les paires générées, sans intervention humaine, affecteraient la qualité de la traduction. En procédant ainsi, nous avons obtenu un vocabulaire de 10 576 et 11 724 jetons Fon et Français respectivement (mots et expressions).

Pour SU, nous avons utilisé le SubwordTextEncoder de TensorFlow avec une taille de vocabulaire cible de 8500, conduisant à une taille de vocabulaire de 7 952 et 8 116 pour Fon et le français respectivement. Des travaux de recherche indiquent qu'il est nécessaire d'ajuster le seul hyperparamètre du BPE – la taille du vocabulaire cible – car, bien que l'effet de la taille du vocabulaire sur la qualité de traduction soit relativement faible pour les langues bien dotées (Haddow et al., 2018), les vocabulaires volumineux dans les langues peu dotées conduisent souvent à ce que des sous-mots peu fréquents soient représentés comme des unités atomiques au moment de l'entraînement, ce qui entrave la capacité à apprendre de bonnes représentations en haute dimension (Sennrich and Zhang, 2019a). Pour notre étude pilote, nous n'avons cependant effectué aucun réglage.

Pour implémenter WEB, nous avons considéré les expressions uniques comme des unités atomiques. En utilisant les étapes mises en évidence pour WEB dans la section 4, nous avons encodé ces unités atomiques et obtenu un vocabulaire de 18 759 et 19 785 jetons Fon et français (mots et expressions) utilisés pour l'entraînement du modèle.

p05-01.png

Tableau 1: Résultats expérimentaux de notre modèle entraîné sur WB, SU, PhB et WEB.

## 6.2 Fractionnement des ensembles de données, architecture du modèle et entraînement.

De l'ensemble de données, et en raison de la quantité de données à utiliser pour l'entraînement, nous avons soigneusement sélectionné 155 phrases représentatives mixtes (courtes, longues et complexes), c'est-à-dire des phrases composées de 2 expressions (ou mots) ou plus, comme données de test; des phrases qui, selon nous, testeraient la capacité du modèle à traduire correctement des expressions d'ordre supérieur en Fon. 10 % des données d'entraînement ont été mises de côté pour la validation.

Pour l'entraînement, nous avons utilisé une architecture de type encodeur-décodeur (Sutskever et al., 2014), composée de couches récurrentes d'unités rectifiées à portes (GRU) de dimension 128 (Cho et al., 2014), avec une couche de plongement lexical de dimension 256 et un modèle d'attention de dimension 10 (Bahdanau et al., 2015).

Nous nous sommes entraînés avec une taille de lot de 100, un taux d'apprentissage de 0,001 et 500 époques, en utilisant la perte de validation pour suivre les performances du modèle. L'entraînement a pris toutes les 500 époques, avec la perte diminuant d'une époque à l'autre. Nous aimerions souligner que ce n'est qu'à 500 époques, avec les hyperparamètres donnés, que nous avons obtenu des traductions significatives et pertinentes.

Tous les processus d'entraînement ont pris 14 jours sur un GPU Tesla K80 de 16 Go. Nous avons évalué les performances de nos modèles NMT en utilisant les métriques SacreBleu (Post, 2018), METEOR (Banerjee et Lavie, 2005), CharacTER (TER) (Wang et al., 2016) et chrF (Popović, 2015).

## 6.3 Résultats et Conclusion

Le tableau 1 et le tableau 2 montrent que notre modèle de base fonctionne mieux avec PhB, et le mieux avec WEB, en termes de métrique et de qualité de traduction. Il est important de noter que tandis que les scores BLEU de PhB et WEB, ont diminué sur la tâche Fr→Fon, les scores BLEU de WB et SU se sont améliorés sur celle-ci. Nous supposons que cela pourrait être dû au fait que WB et SU ont amélioré la compréhension du modèle des expressions françaises par rapport à Fon, confirmant les résultats de (Abbott et Martinus, 2018) et (Ngo et al., 2019). Cela corrobore notre argument selon lequel pour aider les systèmes NMT à mieux traduire les ALRL, il est primordial de créer des processus de tokenisation adéquats qui peuvent mieux représenter et encoder leur structure et leur morphologie.

p05-02.png

Tableau 2: Traductions de modèles avec WB, PhB, SU et WEB

Il s'agit d'un projet pilote et il y a de la marge de manœuvre à explorer avec l'amélioration du WEB. Nous travaillons également sur la combinaison de WEB avec SU optimisé, pour obtenir le meilleur des deux mondes. Par exemple, Sennrich et Zhang (2019b) et Sennrich et al. (2017) ont souligné l’importance d’ajuster la taille du vocabulaire du BPE, en particulier dans un contexte de faibles ressources. Comme aucun réglage n'a été fait dans notre expérience, il n'est pas clair si SU pourrait être exécuté de manière à conduire à de meilleures performances. Deuxièmement, nous travaillons sur la mise à disposition de plateformes pour l'utilisation du service de traduction. Nous pensons que ce serait une bonne façon de recueillir plus de données et de continuer à améliorer constamment les performances du modèle.

## 7 Remerciements

Nous tenons à remercier les annotateurs qui ont aidé à avoir un meilleur jeu de données utilisé dans cette étude : cela inclut notamment Fabroni Bill Yoclounon et Ricardo Ahounvlame. Nous aimerions également remercier les relecteurs pour leurs critiques constructives, et Julia Kreutzer pour son aide et son mentorat.

## Notes

1 https://www.nltk.org/)

2 https://www.tensorflow.org/api_docs/python/tf/keras/preprocessing/text/Tokenizer

3 https://www.nltk.org/api/nltk.translate.html

4 https://www.tensorflow.org/datasets/api_docs/python/tfds/deprecated/text/SubwordTextEncoder

## Références

Jade Z. Abbott and Laura Martinus. 2018. Towards neural machine translation for african languages. CoRR, abs/1811.05467.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. 2015. Neural machine translation by jointly learning to align and translate. In 3rd International Conference on Learning Representations, ICLR 2015, San Diego, CA, USA, May 7-9, 2015, Conference Track Proceedings.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Elan van Biljon, Arnu Pretorius, and Julia Kreutzer. 2020. On optimal transformer depth for low-resource language translation. In Proceedings of the International Conference on Learning Representations, https://arxiv.org/abs/2004.04418.

Franck Burlot and François Yvon. 2018. Using monolingual data in neural machine translation: a systematic study. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 144–155, Belgium, Brussels. Association for Computational Linguistics.

Hounkpati B.C. Capo. 2010. A Comparative Phonology of Gbe. De Gruyter Mouton, Berlin, Boston.

Kyunghyun Cho, Bart van Merrienboer, Çaglar Gülçehre, Fethi Bougares, Holger Schwenk, and Yoshua Bengio. 2014. Learning phrase representations using RNN encoder-decoder for statistical machine translation. CoRR, abs/1406.1078.

Noa P. Cruz Díaz and Manuel Maña López. 2015. An analysis of biomedical tokenization: Problems and strategies. In Proceedings of the Sixth International Workshop on Health Text Mining and Information Analysis, pages 40–49, Lisbon, Portugal. Association for Computational Linguistics.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.0: Fon-french neural machine translation. In Proceedings of the AfricanNLP Workshop, International Conference on Learning Representations, arXiv:arXiv:2003.12111.

Bonaventure F. P. Dossou, Fabroni Yoclounon, Ricardo Ahounvlamè, and Chris Emezue. 2021. Fon french daily dialogues parallel data.

Philip Gage. 1994. A new algorithm for data compression. C Users J., 12(2):23–38.

Jiatao Gu, Hany Hassan, Jacob Devlin, and Victor O.K. Li. 2018. Universal neural machine translation for extremely low resource languages. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 344–354, New Orleans, Louisiana. Association for Computational Linguistics.

Barry Haddow, Nikolay Bogoychev, Denis Emelin, Ulrich Germann, Roman Grundkiewicz, Kenneth Heafield, Antonio Valerio Miceli Barone, and Rico Sennrich. 2018. The university of Edinburgh's submissions to the WMT18 news translation task. In Proceedings of the Third Conference on Machine Translation: Shared Task Papers, pages 399–409, Belgium, Brussels. Association for Computational Linguistics.

Ying He and Mehmet Kayaalp. 2006. A Comparison of 13 Tokenizers on MEDLINE.

Vu Cong Duy Hoang, Philipp Koehn, Gholamreza Haffari, and Trevor Cohn. 2018. Iterative back-translation for neural machine translation. In Proceedings of the 2nd Workshop on Neural Machine Translation and Generation, pages 18–24, Melbourne, Australia. Association for Computational Linguistics.

Pratik M. Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. ArXiv, abs/2004.09095.

Bryan Jurish and Kay-Michael Würzner. 2013. Word and sentence tokenization with hidden markov models. J. Lang. Technol. Comput. Linguistics, 28:61–83.

Alina Karakanta, Jon Dehdari, and Josef Genabith. 2018. Neural machine translation for low-resource languages without parallel corpora. Machine Translation, 32(1-2):167-189.

Dominik Machácek, Jonás Vidra, and Ondrej Bojar. 2018. Morphological and language-agnostic word segmentation for NMT. CoRR, abs/1806.05482.

Andrei Mikheev. 2000. Tagging sentence boundaries. In Proceedings of the 1st North American Chapter of the Association for Computational Linguistics Conference, NAACL 2000, page 264–271, USA. Association for Computational Linguistics.

Thi-Vinh Ngo, Thanh-Le Ha, Phuong-Thai Nguyen, and Le-Minh Nguyen. 2019. Overcoming the rare word problem for low-resource language pairs in neural machine translation. In Proceedings of the 6th Workshop on Asian Translation, pages 207–214, Hong Kong, China. Association for Computational Linguistics.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – machine translation for africa.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting BLEU scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186–191, Belgium, Brussels. Association for Computational Linguistics.

Adithya Renduchintala, Pamela Shapiro, Kevin Duh, and Philipp Koehn. 2018. Character-aware decoder for neural machine translation. CoRR, abs/1809.02223.

Michael D. Riley. 1989. Some applications of tree-based modelling to speech and language. In Proceedings of the Workshop on Speech and Natural Language, HLT '89, page 339–352, USA. Association for Computational Linguistics.

Rico Sennrich, Alexandra Birch, Anna Currey, Ulrich Germann, Barry Haddow, Kenneth Heafield, Antonio Valerio Miceli Barone, and Philip Williams. 2017. The university of Edinburgh's neural MT systems for WMT17. In Proceedings of the Second Conference on Machine Translation, pages 389–399, Copenhagen, Denmark. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2015. Neural machine translation of rare words with subword units. CoRR, abs/1508.07909.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016a. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 86–96, Berlin, Germany. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016b. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1715–1725, Berlin, Germany. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019a. Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221, Florence, Italy. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019b. Revisiting low-resource neural machine translation: A case study. CoRR, abs/1905.11901.

Ilya Sutskever, Oriol Vinyals, and Quoc V. Le. 2014. Sequence to sequence learning with neural networks. CoRR, abs/1409.3215.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. CoRR, abs/1706.03762.

Weiyue Wang, Jan-Thorsten Peter, Hendrik Rosendahl, and Hermann Ney. 2016. CharacTer: Translation edit rate on character level. In Proceedings of the First Conference on Machine Translation: Volume 2, Shared Task Papers, pages 505–510, Berlin, Germany. Association for Computational Linguistics.

Jiajun Zhang and Chengqing Zong. 2016. Exploiting source-side monolingual data in neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, page 1535, Austin, Texas. Association for Computational Linguistics.
