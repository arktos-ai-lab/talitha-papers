> Machine translation (fr) of "Walia-LLM: Enhancing Amharic-LLaMA by Integrating Task-Specific and Generative Datasets" by Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, Seid Muhie Yimam, https://arxiv.org/abs/2402.08015, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Walia-LLM : Améliorer Amharic-LLaMA en intégrant des jeux de données génératifs et spécifiques à une tâche

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, Seid Muhie Yimam

**Affiliations**  
Israel Abebe Azime 1, Atnafu Lambebo Tonja 2,3, Tadesse Destaw Belay 2, Mitiku Yohannes Fuge 4,  
Aman Kassahun Wassie4, Eyasu Shiferaw Jada, Yonas Chanie5, Walelign Tewabe Sewunetie 6,  
Seid Muhie Yimam7  
∀ Masakhane NLP, ∀ Ethio NLP,1 Saarland University, Germany,,2 Instituto Politécnico Nacional, Mexico,3 Lelapa AI,4 AIMS  
5Carnegie Mellon University,6 Debre Markos University, 7Universität Hamburg, Germany

## Résumé

Les grands modèles de langage (LLMs) ont reçu beaucoup d'attention dans la recherche en traitement automatique du langage naturel (NLP) en raison de leur performance exceptionnelle dans la compréhension et la génération de langues humaines. Cependant, les langues peu dotées en ressources sont laissées de côté en raison de l'indisponibilité des ressources. Dans ce travail, nous nous concentrons sur l'amélioration du modèle LLAMA-2-Amharic en intégrant des jeux de données spécifiques à la tâche et génératifs pour améliorer les performances du modèle de langage pour l'amharique. Nous compilons un jeu de données d'ajustement fin d'instructions amhariques et un modèle LLAMA-2-Amharic ajusté finement. Le modèle ajusté montre des résultats prometteurs dans différentes tâches de NLP. Nous explorons également l'efficacité des jeux de données d'instructions traduites par rapport au jeu de données que nous avons créé. Notre pipeline de création de jeux de données, ainsi que les jeux de données d'instructions, les modèles entraînés et les résultats d'évaluation, sont mis à la disposition du public pour encourager la recherche dans les modèles spécifiques à la langue.

## 1 Introduction

Les grands modèles de langage (LLM) tels que la série GPT (Brown et al., 2020), LLAMA-2 (Touvron et al., 2023), Phi2 (Javaheripi et al., 2023), Mistral (Jiang et al., 2023), Mixtral (Jiang et al., 2024), PaLM (Chowdhery et al., 2023), Gemini (Team et al., 2023), BLOOM (Workshop et al., 2022), ont démontré des performances exceptionnelles dans la compréhension et la génération du langage humain, présentant une gamme de capacités allant de la compréhension linguistique de base à la génération de textes complexes.

LLAMA-2 (Touvron et al., 2023), une famille de grands modèles de langage (LLMs) pré-entraînés et ajustés finement, a démontré des performances impressionnantes dans plusieurs tâches, en particulier dans les interactions basées sur le dialogue. Indépendamment de ces réalisations, le pré-entraînement de LLAMA-2 prend en charge un petit nombre de langues, ce qui n'inclut pas les langues peu dotées comme l'amharique. Cela rend l'adaptation des LLM aux langues à faibles ressources qui ne sont pas incluses un défi important.

L'adoption de ces LLM dans les langues locales nécessite la préparation d'un jeu de données d'instruction de qualité. L'amharique est l'une des langues sémitiques de la famille des langues afro-asiatiques parlée en Éthiopie avec plus de 57 millions de locuteurs. Il existe de nombreux jeux de données spécifiques à des tâches pour l'amharique (Tonja et al., 2023) comparé à d'autres langues éthiopiennes. Cet article se concentre sur l'amélioration du modèle LLAMA-2-Amharic (Andersland, 2024) avec des jeux de données de qualité créés en convertissant des jeux de données existants en anglais en jeux de données amhariques basés sur des instructions. De plus, nous créons de nouveaux jeux de données d'instructions en suivant l'approche de Wei et al. (2022).

Le modèle LLAMA-2-Amharic d'Andersland (2024) a été créé par le pré-entraînement du modèle LLAMA-2 7B en utilisant un corpus amharique open source et traduit. Après avoir effectué l'expansion du vocabulaire et le pré-entraînement, Andersland (2024) a procédé à l'ajustement fin du modèle créé en traduisant des jeux de données d'instructions anglaises en amharique à l'aide d'outils de traduction commerciaux. Dans notre recherche, nous visons à améliorer les performances du modèle LLAMA amharique en intégrant des jeux de données spécifiques à la tâche et génératifs, comme indiqué dans le tableau 1. Les contributions du présent document sont les suivantes :

Création de données d'ajustement fin d'instructions amhariques à partir de jeux de données génératifs et spécifiques à une tâche de TAL existants.

Évaluer la performance des modèles nouveaux et existants.

Explorer l'effet des jeux de données soigneusement sélectionnés en les combinant avec des jeux de données d'instructions traduits par machine.

Exploration de l'effet des instructions sur la performance du modèle en introduisant des instructions de mélange de codes.

Mettre en open source notre pipeline de création de jeux de données, nos jeux de données d'instructions, nos modèles entraînés et nos sorties d'évaluation pour promouvoir des études spécifiques à la langue sur ces modèles.

## 2 Travaux connexes

L'introduction de LLM open-source comme LLAMA-2 (Touvron et al., 2023) a permis la création de plusieurs modèles de langage qui se concentrent sur des applications spécifiques. Cette application donne plus de capacités à ces LLM en leur apprenant à utiliser des outils (Schick et al., 2023), à écrire du code (Rozière et al., 2023), à comprendre des vidéos (Zhang et al., 2023a), ou à travailler pour différentes langues (Cui et al., 2023). Pour atteindre des capacités de compréhension et de génération remarquables, les LLM nécessitent de grandes données d'entraînement et d'énormes ressources de calcul (Hoffmann et al., 2022).

Le travail de Dong et al. (2023) explore comment les capacités de génération, de compréhension du langage naturel et de résolution de problèmes des LLMs sont liées aux données sur lesquelles ils sont entraînés et à leur composition. Ce travail suggère que la quantité de données de composition est plus importante pour que ces capacités se manifestent dans un scénario à faibles ressources.

En utilisant un ajustement fin auto-instruit, les travaux de Wei et al. (2022) ; Taori et al. (2023) ; Cui et al. (2023) ont montré une nouvelle approche pour aligner les sorties de génération des modèles génératifs par l'application de tâches de TAL. Ces tâches sont structurées autour de modèles d'instruction en langage naturel, offrant un moyen novateur de guider le processus de génération du modèle vers une meilleure adhérence aux exigences spécifiques à la tâche. LLAMA-Adapter (Zhang et al., 2023b) montre également qu'il est possible de réduire le temps d'ajustement fin de LLAMA-7B en introduisant des adaptateurs légers au-dessus du modèle.

L'acquisition et la préparation d'un jeu de données pour l'ajustement fin des instructions présentent un défi important en raison de la main-d'œuvre et des ressources considérables requises. Il existe plusieurs méthodes pour acquérir des données d'instruction, notamment la création manuelle de jeux de données, l'utilisation de modèles génératifs (Wang et al., 2022; Taori et al., 2023), ou l'utilisation de données d'instruction de traduction automatique pour l'entraînement de LLMs pour des langues spécifiques (Cui et al., 2023).

L'ajustement fin de LLM tels que LLAMA-2 pour des tâches spécifiques est également un domaine d'exploration. Le traducteur avancé basé sur un modèle de langue (ALMA) (Xu et al., 2023) a surpassé le modèle de l'état de l'art (SOTA) No Language Left Behind (NLLB) (NLLB Team et al., 2022) sur la tâche de TA. Ils ont travaillé sur l'ajustement fin de données monolingues et l'ajustement fin ultérieur avec des données parallèles. Outre LLAMA-2, (Moslem et al., 2023) ont travaillé sur l'ajustement fin de Mistral 7B pour la traduction automatique du domaine médical, où ils ont montré une amélioration de la traduction de l'espagnol vers l'anglais par rapport aux performances de référence.

Après la sortie de LLAMA-2, les chercheurs ont réussi à adapter le modèle à d'autres langues. Le travail de Cui et al. (2023) a consisté à créer un tokeniseur unique pour le chinois, à prolonger la phase de pré-entraînement, puis à procéder à l'ajustement fin du modèle. Ce travail intègre un pré-entraînement secondaire utilisant des données chinoises et effectue un ajustement fin du modèle avec des jeux de données d'instruction chinoises. Le résultat montre une amélioration significative de la capacité du modèle à comprendre et à exécuter des instructions.

Selon la même approche que le travail de Cui et al. (2023), LLAMA-2 a également été adopté pour l'amharique (Andersland, 2024). Pendant le pré-entraînement, Andersland (2024) a utilisé un corpus amharique open source avec un certain corpus traduit de l'anglais, et pour l'ajustement fin, les jeux de données d'instruction anglais disponibles ont été traduits en amharique en utilisant l'API Google Translate et SeamlessM4T. Suite à l'augmentation de la taille du vocabulaire de LLAMA de 32k à 51k et au pré-entraînement ultérieur avec un grand corpus de texte amharique, ils ont effectué un ajustement fin d'instruction supervisée en utilisant des jeux de données traduits par machine. Ensuite, ils ont évalué leur modèle en utilisant le jeu de données à choix multiples en anglais MMLU (Hendrycks et al., 2020) en le traduisant en amharique. Le modèle est disponible sans les évaluations originales en amharique car il n'existe pas de jeux de données basés sur des instructions pour l'amharique.

## 3 Préparation des jeux de données

Dans ce travail, nous avons converti des jeux de données existants spécifiques à des tâches de TAL, comme l'analyse de sentiments et la traduction automatique, en jeux de données d'instructions. Nous avons créé un modèle d'instructions pour chaque tâche et développé un pipeline de création de données (Figure 1) qui fusionne chaque instruction de modèle avec les données appropriées d'un jeu de données préexistant. Ce pipeline nous aide à créer des jeux de données d'instructions à partir de jeux de données de tâches de TAL préexistants. Pour la nouvelle tâche de TAL, nous nous sommes concentrés sur la collecte d'un nouveau jeu de données pouvant être converti en données d'instruction. Nous avons également créé de nouveaux jeux de données en modifiant des jeux de données existants. Enfin, nous avons inclus un jeu de données d'ajustement par instructions converti en langue amharique à l'aide de systèmes de traduction automatique. Le tableau 1 montre une distribution détaillée des données de tâches d'instruction.

p03-01.png

Tableau 1 : Jeu de données utilisé pour la préparation des données d'ajustement fin aux instructions. Est nouveau = nouveau jeu de données personnalisé. Les détails de chaque source de données sont expliqués dans la Section 3. La Figure 1 montre comment un jeu de données est converti en données d'instruction à l'aide de notre Pipeline de traitement des données.

## 3.1 Jeu de données d'instructions à partir de jeux de données existants

Nous avons utilisé plusieurs jeux de données existants pour créer un jeu de données d'instructions à partir d'un jeu de données existant. La production de ces jeux de données comprend le moissonnage de données, l'étiquetage humain et la vérification. En collectant et en utilisant ce jeu de données pour l'instruction, nous assurons la qualité de notre jeu de données d'instruction. L'autre avantage de travailler avec ces jeux de données est que nous assurons des instructions génératives similaires dans tous nos modèles pour les tests, ce qui élimine la variance de performance liée aux instructions génératives qui est généralement rapportée lors de l'évaluation de la performance de ce jeu de données dans les LLM génératifs.

Pour les données d'analyse des sentiments, nous avons utilisé AfriSenti (Muhammad et al., 2023), un jeu de données de référence pour l'analyse des sentiments pour 14 langues africaines dont l'amharique. Le jeu de données est étiqueté avec trois classes de sentiment : positif, négatif et neutre. Le nombre de jeux de données d'entraînement, de test et de validation est présenté dans le Tableau 1. Nous avons utilisé la version amharique des classes pour les cas de test, et des tests ont été effectués pour vérifier si le modèle donne l'une des classes de sentiments lors de la génération.

Nous avons également travaillé avec MasakhaNews (Adelani et al., 2023), un jeu de données de référence pour la classification de sujets d'actualités couvrant 16 langues largement parlées en Afrique. Il fournit une évaluation des modèles de référence à partir de modèles d'apprentissage automatique classiques et effectue l'ajustement fin de plusieurs modèles de langage.

Pour tester si notre modèle a la capacité d'identifier les noms à partir de phrases, nous avons modifié MasakhaNER (Adelani et al., 2021), qui est un jeu de données pour la reconnaissance d'entités nommées (NER) dans dix langues africaines. Nous avons créé des questions pour extraire uniquement les noms personnels pour ce travail, et nous prévoyons d'en inclure davantage dans nos futurs travaux.

AmharicQA (Abedissa et al., 2023) est un jeu de données de questions-réponses ouvertes en amharique accessible au public. Il s’agit d’un crowdsourcing de 2 628 paires de questions-réponses sur 378 articles de Wikipédia. Ces paires de questions-réponses sont complétées par un contexte que le modèle de langage peut utiliser pour répondre aux questions. Nous avons également utilisé ce jeu de données pour évaluer nos modèles en le convertissant en un jeu de données d'instructions.

Pour des tâches comme le résumé automatique de texte en amharique, nous avons utilisé XL-Sum (Hasan et al., 2021), un jeu de données complet et diversifié comprenant 1M paires d'articles-résumés annotés. Le jeu de données couvre 44 langues, allant de celles à faibles ressources à celles à ressources élevées. Nous avons utilisé la partie amharique du jeu de données de deux manières. Tout d'abord, nous avons pris le texte et préparé un jeu de données d'instructions pour tester la capacité de notre modèle à résumer le texte. Nous avons également créé une tâche d'expansion de texte où notre modèle prend la phrase la plus courte et produit une explication détaillée du texte, l'inverse de la tâche de résumé de texte.

Enfin, nous avons utilisé le jeu de données de Barrault et al. (2019) ; NLLB Team et al. (2022) pour préparer l'entraînement, la validation et les tests pour la traduction automatique. Notre jeu de données d'entraînement provient de WMT19 (Barrault et al., 2019), et la validation et les tests proviennent de (NLLB Team et al., 2022).

Le jeu de données de correction orthographique amharique est conçu pour évaluer l'efficacité des modèles dans la correction des erreurs d'orthographe amharique, couvrant les fautes d'orthographe courantes pour faire progresser les outils de TAL pour la langue. Nous avons exploité des textes d'actualités de la BBC en amharique issus de XL-Sum (Hasan et al., 2021) pour cette tâche. Nous avons également utilisé la bibliothèque d'augmentation de texte nlpaug (Ma, 2019). Nous avons introduit quelques augmentations de caractères aléatoires, y compris l'insertion, la substitution, l'échange, la suppression et le recadrage de mots. Cette augmentation est faite aléatoirement et appliquée à une partie du jeu de données.

p04-01.png

Figure 1 : Pipeline de traitement des données. Le pipeline crée des données d'instruction à partir de jeux de données de tâches existants, et à partir de jeux de données génératifs, que nous avons collectés. Toutes les instructions, entrées et sorties sont en amharique, sauf dans le cas de la MT, comme le montre l'image. La source de données ne sera pas utilisée pendant l'entraînement.

Après avoir préparé chaque jeu de données, nous avons constaté que le jeu de données de traduction automatique dont nous disposions était significativement plus grand que les autres tâches, nous avons donc défini un seuil maximum de 10k instructions tirées aléatoirement pour la répartition d'entraînement de chaque jeu de données. Pour la validation et les tests, nous n'avons utilisé qu'un seul patron par tâche, et nous n'avons pas augmenté la taille des données. D'autres exemples de jeux de données et explications se trouvent à l'annexe B.

## 3.2 Nouveaux jeux de données personnalisés

La plupart des jeux de données de tâches que nous avons préparés à la section 3.1 ne se concentraient pas sur les tâches de génération. Les tâches de génération sont moins explorées pour les langues peu dotées comme l'amharique, nous avons donc créé des jeux de données originaux collectés à partir de sources accessibles au public.

En amharique, la musique, les histoires et les poèmes représentent des artefacts culturels fascinants. Nous avons créé trois nouveaux jeux de données pour faciliter l'entraînement et l'évaluation des capacités des modèles dans le traitement de ces tâches. La première piste que nous avons considérée est la génération de paroles de chansons religieuses. Nous avons inclus plusieurs types de paroles musicales dans ce jeu de données. Nous avons collecté les paroles des 2k chants spirituels amhariques mentionnés ci-dessus à partir de WikiMezmur. Malgré la popularité de la musique non religieuse en Éthiopie, trouver une source librement disponible pour l'inclure dans nos données était difficile ; par conséquent, nos données de musique non religieuse étaient plus petites que les autres. Pour élargir ce jeu de données, nous avons divisé les paroles en versets et créé une nouvelle tâche de complétion où l'entrée est le premier verset et la sortie est le verset entier restant.

Pour comprendre les capacités de génération de récits de différents modèles, nous avons créé un jeu de données pour les contes éthiopiens : nous avons recueilli plusieurs contes éthiopiens sur EthopianFolkTales. Ces histoires sont recueillies dans toutes les régions éthiopiennes. Étant donné que le jeu de données comprend des histoires traditionnelles éthiopiennes, il n'y a aucune restriction de droit d'auteur sur celles-ci, et notre utilisation est uniquement à des fins de recherche. Nous avons également collecté des poèmes en amharique à partir de plusieurs canaux Telegram publics.

Pour la génération de titres d'actualité, nous avons collecté 50 000 paires de titres et de corps d'actualités provenant de différentes sources d'actualités amhariques telles que BBC News, Deutsche Welle (DW) news, Sheger FM, Addis Admass Newspaper, et VOA Amharique. Pour économiser les crédits GPT-4, nous avons effectué nos tests uniquement sur les 1300 premiers éléments de ces données.

## 3.3 Jeu de données d'ajustement fin avec instructions traduites

Pendant l'ajustement fin des modèles LLAMA par auto-instruction (Touvron et al., 2023), des jeux de données d'instructions comme Alpaca (Taori et al., 2023) et dolly (Conover et al., 2023) ont été largement utilisés. Dans le travail Andersland (2024), des systèmes de traduction automatique ont été utilisés pour traduire ces jeux de données en données d'ajustement fin d'instructions en amharique. Cette méthode est utilisée par la plupart des articles qui tentent d'adopter des modèles LLAMA pour leur langue, comme (Cui et al., 2023). Pour les versions amhariques des jeux de données alpaca et dolly, nous avons utilisé les jeux de données utilisés par l'entraînement de LLAMA-2-Amharic (Andersland, 2024). Nous avons exploré l'effet de l'entraînement d'un modèle en utilisant uniquement nos données relativement propres et vérifiées par des humains, ainsi qu'en combinaison avec ces données de traduction automatique.

## 4 Expériences

Nous avons suivi les expériences de Chinese LLAMA (Cui et al., 2023) pour effectuer un ajustement fin supervisé (SFT) sur notre jeu de données en utilisant différents types du jeu de données que nous avons créés. La figure 2 montre le pipeline d'entraînement complet qui résume les étapes globales de l'expérience que nous avons suivies. Nous avons utilisé des codes disponibles sur le référentiel Chinese-LLAMA-Alpaca. Nous avons utilisé 4 GPU A100 avec les paramètres par défaut dans le référentiel. Tout l'entraînement est effectué pendant trois époques. Tous les modèles et codes d'évaluation seront disponibles dans notre référentiel. Pour la tâche de MT, nous avons également travaillé sur les modèles M2M100 (Fan et al., 2021) et NLLB (NLLB Team et al., 2022).

Lors de l'évaluation des modèles, nous avons utilisé gpt-4-0613 pour GPT-4. Pour nos modèles basés sur LLAMA, nous avons utilisé des paramètres de génération fixes entre les modèles. Nous avons également évalué divers modèles qui prétendaient supporter cette langue mais nous les avons exclus en raison de leur incapacité à effectuer les tâches requises. Cela est discuté plus en détail dans l'annexe A.

Notre expérience principale comprend:

Évaluation des modèles existants sur notre jeu de données.

Ajustement fin du modèle en utilisant un jeu de données détaillé dans le Tableau 1, appelé Walia (données de tâche). Contrairement à l'approche adoptée dans le modèle LLAMA-2-Amharic (Andersland, 2024), cette expérience n'a pas intégré de données d'instruction traduites par machine.

Ajustement fin du modèle en utilisant Walia (données combinées), qui consiste en notre jeu de données préparé ainsi que les données d'instruction traduites par machine précédemment utilisées dans le modèle LLAMA-2-Amharic (Andersland, 2024).

Ajustement fin de Walia TA, le modèle de TA que nous avons entraîné pour effectuer la tâche de traduction automatique dans notre jeu de données. Dans cette expérience, nous avons utilisé uniquement des jeux de données TA du tableau 1 et les avons mis à l'échelle à 200k données plutôt que 20k comme indiqué dans le tableau.

Exploration de l'effet des instructions génératives dans les modèles existants et disponibles pour les tâches en amharique. De plus, comment le mélange de codes affecte les performances des modèles. Cela inclut les expériences discutées en 4.3.

## 4.1 Jeux de données

La première série d'expériences que nous avons menées consistait à évaluer le modèle de base LLAMA-2-Amharic (Wei et al., 2022) sur notre ensemble de test personnalisé, qui a été créé à partir de différents jeux de données de tâches de TAL. Cela nous fournira une performance de base pour les tâches en amharique. La série d'expériences suivante a utilisé différents jeux de données de tâches de TAL qui ont été convertis en un jeu de données d'instructions par notre pipeline de génération de données. Nous avons utilisé le modèle LLAMA-2-Amharic (Andersland, 2024), qui est pré-entraîné en utilisant le modèle LLAMA-2 pour la langue amharique et a effectué un ajustement fin supervisé par instruction sur les jeux de données de tâches. Cela garantit que notre modèle n'a accès qu'à des jeux de données de qualité qui ont été adoptés à partir de tâches de TAL vérifiées. Enfin, nous avons combiné notre jeu de données d'instructions avec les jeux de données d'instructions traduites par machine. Dans les différents jeux de données ci-dessus, nous avons plafonné notre jeu de données d'entraînement à un maximum de 10k données par tâche individuelle, comme le montre le Tableau 1. Nous avons maintenu une instruction et une fréquence de données fixes dans notre ensemble de validation et de test pour éviter toute variation de performance due à des différences d'instruction. Pour les expériences de traduction automatique, nous avons créé des données supplémentaires contenant 200k points de données provenant de Barrault et al. (2019) et de l'équipe NLLB (2022).

## 4.2 Métriques d'évaluation

Pour les tâches de TALN sélectionnées dans cet article, nous avons utilisé différentes métriques d'évaluation. Pour les tâches d'analyse des sentiments et de classification des nouvelles, nous avons utilisé le score f1 pondéré. Pour ces tâches de classification, nous gardons également une trace du nombre de fois que le modèle renvoie une sortie qui ne peut pas être classée comme l'une des classes.

p06-01.png

Figure 2 : Pipeline d'entraînement complet qui résume le travail effectué.

Pour les tâches de génération, nous avons utilisé les scores Rogue (Lin, 2004). Nous avons utilisé les scores Rogue pour évaluer les tâches xlmsummarization, reverse summarization et AmharicQA. Nous avons rapporté les métriques Rogue1, Rogue2 et RugueL pour les tâches de génération, mais nous nous appuyons fortement sur RogueL pour l'analyse puisqu'il se concentre sur la plus longue sous-séquence commune plutôt que sur les n-grammes. Nous avons observé que la plupart de nos sorties de génération ne partagent pas de n-grammes communs lorsque n est supérieur à 2, et les générations de systèmes comme GPT-4 tendent à être plus longues, ce qui fait que les méthodes de comparaison de n-grammes expriment moins bien les résultats. De plus, nous avons utilisé des métriques d’évaluation automatique basées sur les mots, SacreBLEU (Post, 2018) et des métriques d’évaluation basées sur les caractères, chrF++ (Popović, 2017) pour les tâches de TA. Nous avons ajouté des métriques basées sur les caractères (chrf++) car, pour les langues à ressources limitées avec des morphologies complexes, chrF++ offre une métrique plus robuste et adaptable par rapport aux métriques basées sur les mots comme SacreBLEU.

Enfin, nous avons effectué une évaluation humaine pour les tâches génératives telles que la génération de musique, de poésie et de récits. Nous avons échantillonné 120 éléments individuels et mené des évaluations à l'aveugle en utilisant trois personnes pour chaque question. Nous avons créé un système de notation de 1 à 5 avec des instructions détaillées et rapporté la note moyenne par tâche et par modèle.

Nous avons effectué plusieurs évaluations pour certaines tâches difficiles à évaluer, par exemple, nous avons utilisé les scores d'exactitude et SacreBLEU comme métriques d'évaluation pour AmharicQA suivant la suggestion par Abedissa et al. (2023) ; Lee et al. (2021). Pour les tâches qui nécessitent une sortie de texte spécifique, nous avons effectué la normalisation des caractères et le nettoyage du texte sur les sorties avant l'évaluation pour éviter l'analyse en raison de fautes de frappe et de problèmes de formatage.

En plus des méthodes d’évaluation mentionnées ci-dessus, nous avons exploré la possibilité d’utiliser GPT-4 à des fins d’évaluation, suivant les travaux du LLAMA chinois (Cui et al., 2023). Notre évaluation a couvert diverses tâches de génération, montrant que GPT-4 se comporte bien dans la plupart des domaines. Cependant, il montre une incohérence dans la notation en raison des différences dans l'échelle de notation qu'il attribue lors de chaque exécution. De plus, il a du mal à évaluer les tâches de génération de poèmes et de musique, car il ne comprend pas pleinement la structure poétique amharique. En outre, il rencontre quelques difficultés dans l'évaluation de la traduction automatique, manquant souvent des détails grammaticaux dans les phrases amhariques. Malgré ces limitations, le GPT-4 a le potentiel d'évaluer les tâches s'il est couplé avec des contrôles manuels pour assurer la cohérence. Nous nous attendons à des difficultés similaires dans d'autres langues à faibles ressources sur la base de nos conclusions préliminaires. Bien que nous n'ayons pas inclus les scores GPT-4 dans nos rapports actuels en raison de contraintes de temps et de coûts, nous prévoyons de les inclure dans les recherches futures.

p06-02.png

Figure 3 : Scores de génération : scores f1 pondérés pour AfriSenti et MasakhaNews (à gauche) et score SacreBLEU pour Amharic QA (à droite)

## 4.3 Expériences basées sur des instructions génératives

Tout au long de notre enquête, nous avons observé que l'utilisation d'une seule instruction pour une tâche introduit une forte dépendance à l'instruction générative, ce qui conduit à un surapprentissage de l'instruction générative.

Dans ce cas, les modèles échouent à accomplir des tâches comme la classification de sentiments lorsqu'ils sont présentés avec différentes instructions. Pour résoudre ce problème, nous avons travaillé sur des modèles produits manuellement pour chaque tâche comme indiqué dans le tableau 1.

p07-01.png

Figure 4 : Scores de traduction automatique : scores de traduction de l'amharique vers l'anglais (à droite) et scores de traduction de l'anglais vers l'amharique (à gauche).

En outre, nous avons expérimenté avec la partie d'en-tête d'instruction générative du jeu de données montré en 1. L'en-tête de l'instruction générative est un texte anglais supplémentaire qui indique : « Voici une instruction qui décrit une tâche. Rédigez une réponse qui répond de manière appropriée à la demande. » L'introduction de cet élément dans des modèles comme GPT-4 a entraîné une réduction significative des sorties classifiables, ce qui met en évidence l'efficacité de l'incorporation d'instructions anglaises claires pour orienter le modèle vers le résultat souhaité.

p07-02.png

Tableau 2 : I = Walia (données de tâche), II = Walia (données combinées). Scores ROUGEL pour le résumé de texte, l'expansion de texte et la réponse aux questions en amharique.

## 5 Résultats

Ci-dessous, nous discutons de la performance de chaque modèle que nous avons testé par type de tâche et stratégie d'évaluation.

## 5.1 Résultats de la classification

Pour les tâches de classification, nous avons utilisé deux métriques. Nos modèles améliorent les scores de LLAMA-2-Amharic comme le montre AfriSenti, MasakhaNews, et les tâches QA dans la Figure 3. Les autres mesures que nous avons rapportées mesurent combien de fois le modèle renvoie l'une des catégories. Pour la tâche de classification AfriSenti, 759 et 52 des 1999 données de test ne sont dans aucune des trois classes pour LLAMA-2-Amharic et GPT-4, respectivement. Nos modèles réduisent ces résultats inutilisables et ne produisent pas de sorties inutilisables. Pour MasakhaNews 248, 136, 106 et 3, les résultats sont inutilisables pour LLAMA-2-Amharic, Walia (données de tâche), Walia (données combinées) et GPT-4, respectivement. Dans le cas de MasakhaNews, le GPT-4 a tendance à prendre les devants en produisant des résultats raisonnables.

p07-03.png

Tableau 3: I = Walia (données de la tâche), II = Walia (données combinées). Évaluation humaine moyenne à l’aveugle sur 5, pour trois personnes dans chaque tâche. (1) texte vide ou non amharique. (2) non écrit dans le format de la tâche. (3) écrit dans le format de la tâche mais pas d’idée cohérente et des erreurs d’orthographe. (4) ressemble à cette tâche de génération spécifique mais a des erreurs d’orthographe et de grammaire. (5) cela ressemble à une génération parfaite de la tâche. Le texte souligné indique les cas où nous voyons une amélioration par rapport à LLAMA-2-Amharic.

## 5.2 Résultats de la génération

Comme expliqué à la section 4.2, nous nous concentrons sur les mesures RogueL pour notre analyse. À travers la synthèse de texte et AmharicQA, GPT-4 prend la tête, montrant que la capacité de génération du modèle est très élevée. Nous avons pu améliorer la capacité du modèle LLAMA-2-Amharic pour cette tâche en utilisant nos données, comme le montre le Tableau 2.

Nous avons effectué une évaluation humaine pour les modèles qui n'ont pas d'étiquettes en or fixe, comme le montre le tableau 3. Le résultat du Tableau 3 montre que la capacité de génération de LLLAMA-2-Amharic peut être améliorée en ajoutant des jeux de données spécifiques à la génération. Walia manque de compréhension du formatage spécifique des textes en raison des limitations de notre pré-traitement. Cependant, il montre une amélioration significative là où LLAMA-2-Amharic échoue à comprendre la requête.

## 5.3 Traduction automatique (MT)

Pour la tâche de TA, nous avons évalué deux modèles séquence à séquence open source (M2M100 (Fan et al., 2021) et NLLB (NLLB Team et al., 2022)), GPT-4, LLAMA-2-Amharic et nos modèles. La figure 4 montre les résultats de SacreBLEU et chrF++ pour les modèles MT ci-dessus. Comme le montre la figure, à partir des modèles de MT, GPT-4 a montré de meilleurs résultats que les autres modèles en utilisant l'anglais comme langue cible. Cependant, nos modèles ont donné des résultats comparables à ceux des modèles NLLB et m2m100 et ont surpassé le modèle LLAMA-2-Amharic pour la traduction amharique-anglais. Pour la traduction anglais-amharique, le modèle NLLB a surpassé les autres en score SacreBLEU, tandis que nos modèles ont montré des résultats comparables et ont surpassé les modèles GPT-4, LLAMA-2-Amharic et m2m100 dans cette direction de traduction. Dans notre évaluation MT, nous avons remarqué des irrégularités entre les résultats des deux mesures d'évaluation. Puisque SacreBLEU est une métrique basée sur les mots, les résultats montrent que les scores sont trop bas. Cela montre que l'utilisation uniquement de métriques d'évaluation automatiques rend l'interprétation et la généralisation des résultats difficiles. Nous ajouterons des mesures comme l'évaluation humaine pour évaluer les résultats de MT à l'avenir.

## 6 Conclusion et travaux futurs

Dans ce travail, nous avons créé un jeu de données d'ajustement fin d'instructions en amharique, évalué les performances des modèles existants et de nos modèles ajustés finement sur le nouveau jeu de données, et exploré l'effet de jeux de données soigneusement constitués sur les performances des modèles. Nous avons observé une possibilité de réutiliser des jeux de données spécifiques à la tâche pour améliorer la génération et la performance de la tâche du modèle LLAMA-2-Amharic existant.

Notre pipeline de génération de données qui génère des jeux de données d'instructions à partir de jeux de données de tâches peut être utilisé pour la génération de jeux de données similaires pour d'autres langues, étant donné des instructions modèles. Nous travaillons sur ce type de jeu de données pour toutes les langues incluses dans MasakaNER (Adelani et al., 2021), MasakhaNews (Adelani et al., 2023), AfriSenti (Muhammad et al., 2023) et plus encore pour améliorer les modèles LLAMA multilingues. Nous prévoyons d'ouvrir les jeux de données d'instructions avec le code de génération.

À l’avenir, nous visons à améliorer à la fois la qualité et le volume des données utilisées. Les créations de jeux de données spécifiques aux tâches sont destinées à compléter, et non à remplacer, les créations de jeux de données d'instructions spécifiques à la langue, et nous prévoyons de travailler sur la création de jeux de données d'instructions de qualité en plus d'utiliser des jeux de données de tâches existants. Nous prévoyons également d'explorer la pertinence de l'utilisation des LLM pour l'évaluation dans les langues à faibles ressources comme l'amharique et d'incorporer des LLM pour évaluer nos LLM.

## 7 Limites

Une limitation que nous avons observée dans notre travail est le manque de mesures de génération fiables pour nos tâches. Les modèles ont tendance à générer des sorties verbeuses et expliquées malgré nos tentatives de concevoir spécifiquement le modèle d'instruction. Comme solution, nous avons utilisé plusieurs métriques qui peuvent exprimer la capacité d'une tâche et rapporté celle la mieux adaptée.

Dans notre évaluation actuelle de tous les modèles, nous avons observé des limitations significatives lors de l'exécution des tâches de correction orthographique et de reconnaissance d'entités nommées. Pour la correction orthographique de l'amharique, les quatre modèles de génération, y compris GPT-4, tentent de générer d'autres éléments liés au texte, et le taux d'erreur de mot pour tous est proche de 99 %.

Nous n’avons pas encore exploré l’effet de l’utilisation d’ensembles de données d’instructions traduites automatiquement pour construire des LLM spécifiques à une langue en ce qui concerne l’introduction de biais culturels.

## Notes

1 Pour le pipeline de génération de données, voir https://github.com/EthioNLP/afri-sft-data. Pour les modèles et les jeux de données, reportez-vous à https://huggingface.co/EthioNLP.

2 https://wikimezmur.org/am

3 https://www.ethiopianfolktales.com/am

4 https://www.bbc.com/amharic

5 https://www.dw.com/am

6 https://www.shegerfm.com/

7 https://www.addisadmassnews.com/

8 https://amharic.voanews.com

9 https://github.com/ymcui/Chinese-LLaMA-Alpaca

10 https://github.com/ymcui/Chinese-LLaMA-Alpaca

## Références

Tilahun Abedissa, Ricardo Usbeck, and Yaregal Assabie. 2023. Amqa: Amharic question answering dataset. arXiv preprint arXiv:2303.03290.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, Abraham Owodunni, Nnaemeka Obiefuna, Muhidin Mohamed, Shamsuddeen Hassan Muhammad, Teshome Mulugeta Ababu, Saheed Abdullahi Salahudeen, Mesay Gemeda Yigezu, Tajuddeen Gwadabe, Idris Abdulmumin, Mahlet Taye, Oluwabusayo Awoyomi, Iyanuoluwa Shode, Tolulope Adelani, Habiba Abdulganiyu, Abdul-Hakeem Omotayo, Adetola Adeeko, Abeeb Afolabi, Anuoluwapo Aremu, Olanrewaju Samuel, Clemencia Siro, Wangari Kimotho, Onyekachi Ogbu, Chinedu Mbonu, Chiamaka Chukwuneke, Samuel Fanijo, Jessica Ojo, Oyinkansola Awosan, Tadesse Kebede, Toadoum Sari Sakayo, Pamela Nyatsine, Freedmore Sidume, Oreen Yousuf, Mardiyyah Oduwole, Kanda Tshinu, Ussen Kimanuka, Thina Diko, Siyanda Nxakama, Sinodos Nigusse, Abdulmejid Johar, Shafie Mohamed, Fuad Mire Hassan, Moges Ahmed Mehamed, Evrard Ngabire, Jules Jules, Ivan Ssenkungu, and Pontus Stenetorp. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

Michael Andersland. 2024. Amharic llama and llava: Multimodal llms for low resource languages. Preprint, arXiv:2403.06354.

Loïc Barrault, Ondřej Bojar, Marta R. Costa-jussà, Christian Federmann, Mark Fishel, Yvette Graham, Barry Haddow, Matthias Huck, Philipp Koehn, Shervin Malmasi, Christof Monz, Mathias Müller, Santanu Pal, Matt Post, and Marcos Zampieri. 2019. Findings of the 2019 conference on machine translation (WMT19). In Proceedings of the Fourth Conference on Machine Translation (Volume 2: Shared Task Papers, Day 1), pages 1–61, Florence, Italy. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, et al. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2023. Palm: Scaling language modeling with pathways. Journal of Machine Learning Research, 24(240):1–113.

Mike Conover, Matt Hayes, Ankit Mathur, Xiangrui Meng, Jianwei Xie, Jun Wan, Sam Shah, Ali Ghodsi, Patrick Wendell, Matei Zaharia, and Xin Reynold. 2023. Free dolly: Introducing the world's first truly open instruction-tuned llm.

Yiming Cui, Ziqing Yang, and Xin Yao. 2023. Efficient and effective text encoding for chinese llama and alpaca. arXiv preprint arXiv:2304.08177.

Guanting Dong, Hongyi Yuan, Keming Lu, Chengpeng Li, Mingfeng Xue, Dayiheng Liu, Wei Wang, Zheng Yuan, Chang Zhou, and Jingren Zhou. 2023. How abilities in large language models are affected by supervised fine-tuning data composition. arXiv preprint arXiv:2310.05492.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, et al. 2021. Beyond english-centric multilingual machine translation. Journal of Machine Learning Research, 22(107):1–48.

Tahmid Hasan, Abhik Bhattacharjee, Md Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M Sohel Rahman, and Rifat Shahriyar. 2021. Xl-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. In International Conference on Learning Representations.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Mojan Javaheripi, Sébastien Bubeck, Marah Abdin, Jyoti Aneja, Sebastien Bubeck, Caio César Teodoro Mendes, Weizhu Chen, Allie Del Giorno, Ronen Eldan, Sivakanth Gopi, et al. 2023. Phi-2: The surprising power of small language models.

Albert Q Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, et al. 2023. Mistral 7b. arXiv preprint arXiv:2310.06825.

Albert Q Jiang, Alexandre Sablayrolles, Antoine Roux, Arthur Mensch, Blanche Savary, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Emma Bou Hanna, Florian Bressand, et al. 2024. Mixtral of experts. arXiv preprint arXiv:2401.04088.

Hwanhee Lee, Seunghyun Yoon, Franck Dernoncourt, Doo Soon Kim, Trung Bui, Joongbo Shin, and Kyomin Jung. 2021. KPQA: A metric for generative question answering using keyphrase weights. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 2105–2115, Online. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain.

Peiqin Lin, Shaoxiong Ji, Jörg Tiedemann, André F. T. Martins, and Hinrich Schütze. 2024. Mala-500: Massive language adaptation of large language models. Preprint, arXiv:2401.13303.

Edward Ma. 2019. Nlp augmentation. https://github.com/makcedward/nlpaug.

Yasmin Moslem, Rejwanul Haque, and Andy Way. 2023. Fine-tuning large language models for adaptive machine translation. arXiv preprint arXiv:2312.12740.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Destaw Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981, Singapore. Association for Computational Linguistics.

Marta R. Costa-jussà NLLB Team, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Maja Popović. 2017. chrf++: words helping character n-grams. In Proceedings of the second conference on machine translation, pages 612–618.

Matt Post. 2018. A call for clarity in reporting bleu scores. arXiv preprint arXiv:1804.08771.

Baptiste Roziere, Jonas Gehring, Fabian Gloeckle, Sten Sootla, Itai Gat, Xiaoqing Ellen Tan, Yossi Adi, Jingyu Liu, Tal Remez, Jérémy Rapin, et al. 2023. Code llama: Open foundation models for code. arXiv preprint arXiv:2308.12950.

Timo Schick, Jane Dwivedi-Yu, Roberto Dessì, Roberta Raileanu, Maria Lomeli, Luke Zettlemoyer, Nicola Cancedda, and Thomas Scialom. 2023. Toolformer: Language models can teach themselves to use tools. arXiv preprint arXiv:2302.04761.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Atnafu Lambebo Tonja, Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Moges Ahmed Mehamed, Olga Kolesnikova, and Seid Muhie Yimam. 2023. Natural language processing in Ethiopian languages: Current state, challenges, and opportunities. In Proceedings of the Fourth workshop on Resources for African Indigenous Languages (RAIL 2023), pages 126–139, Dubrovnik, Croatia. Association for Computational Linguistics.

Hugo Touvron, Louis Martin, Kevin Stone, Peter Albert, Amjad Almahairi, Yasmine Babaei, Nikolay Bashlykov, Soumya Batra, Prajjwal Bhargava, Shruti Bhosale, et al. 2023. Llama 2: Open foundation and fine-tuned chat models. arXiv preprint arXiv:2307.09288.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2022. Self-instruct: Aligning language model with self generated instructions. arXiv preprint arXiv:2212.10560.

Jason Wei, Maarten Paul Bosma, Vincent Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew Mingbo Dai, and Quoc V. Le. 2022. Finetuned language models are zero-shot learners.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Haoran Xu, Young Jin Kim, Amr Sharaf, and Hany Hassan Awadalla. 2023. A paradigm shift in machine translation: Boosting translation performance of large language models. arXiv preprint arXiv:2309.11674.

Hang Zhang, Xin Li, and Lidong Bing. 2023a. Videollama: An instruction-tuned audio-visual language model for video understanding. arXiv preprint arXiv:2306.02858.

Renrui Zhang, Jiaming Han, Aojun Zhou, Xiangfei Hu, Shilin Yan, Pan Lu, Hongsheng Li, Peng Gao, and Yu Qiao. 2023b. Llama-adapter: Efficient fine-tuning of language models with zero-init attention. arXiv preprint arXiv:2303.16199.

## A Détails expérimentaux

Nous avons adopté notre code expérimental d'ajustement d'instructions LLAMA-2 à partir du dépôt Chinese-LLAMA-Alpaca par (Cui et al., 2023). Nous avons effectué notre ajustement d'instructions pour trois époques sur 4 GPUs A100 en utilisant les paramètres du Tableau 4. Dans la phase de génération, nous avons utilisé les paramètres du tableau 5 pour tous les modèles sauf le GPT-4.

p11-01.png

Tableau 4 : Paramètres d'entraînement

## B Détails du jeu de données

La figure 5 montre comment nous avons réutilisé les données d'analyse de sentiments existantes pour les convertir en un jeu de données d'instructions. Nous avons utilisé un modèle de tâche sélectionné au hasard dans notre collection. Le nombre de modèles collectés pour chaque tâche est indiqué dans le tableau. La raison de conserver l'en-tête d'instruction générative en anglais est discutée dans la section 4.3.

Pour éviter le surapprentissage des instructions, comme discuté dans la Section 4.3, nous avons collecté une variété d'instructions, comme l'exemple montré dans la Figure 6. L'exemple affiche différentes instructions qui peuvent être associées à un jeu de données de traduction automatique pour créer un jeu de données d'instructions de traduction automatique. Cette étape est répétée pour toutes les tâches, y compris des tâches comme la génération de poèmes, que nous avons créées en collectant à partir de différents sites web.

En raison de la difficulté que nous avons rencontrée dans l'évaluation des tâches de génération, nous avons utilisé l'évaluation humaine. La figure 7 montre comment les évaluateurs ont noté chaque résultat de génération pour le cas de la tâche de génération d’histoires.

p11-02.png

Figure 5 : Exemple de sortie de données de notre pipeline de création de jeux de données. 1

p11-03.png

Tableau 5 : Paramètres de configuration pour la génération de jetons.

## C Détails des résultats

Dans le tableau 6, nous présentons des scores détaillés pour le résumé du texte, l'expansion du texte et l'assurance qualité amharique. Le choix du bon paramètre nécessite une exploration plus approfondie, mais RogueL est une bonne métrique pour montrer l'amélioration car elle ne dépend pas de similitudes spécifiques de n-grammes.

Dans la figure 8, nous démontrons que même si la sortie du modèle ne correspond pas exactement, nous avons créé un pipeline pour vérifier et identifier la sortie correcte de la séquence générée. Nous nous limitons à GPT-4 en tant que modèle externe car il n'est pas exploré dans les autres modèles bien connus. De plus, nous révèlent que le modèle mala-500 (Lin et al., 2024) produit des sorties non liées, ce qui mérite un examen plus approfondi.

p12-01.png

Figure 6 : Exemples de modèles pour la tâche de traduction automatique avec traduction en anglais. En utilisant des instructions aléatoires pour les tâches, nous nous assurons que le modèle ne s'adapte pas aux instructions spécifiques pour les tâches.

p12-02.png

Figure 7: Formulaire utilisé pour l'annotation humaine avec instruction d'étiquetage. Nous voyons dans la figure comment une question de la tâche de génération d'histoire d'échantillon est validée.

p12-03.png

Tableau 6 : Scores Rogue1/Rogue2/RogueL pour la synthèse de texte, l'expansion de texte et AmharicQA

p13-01.png

Figure 8 : Exemple d’analyse que nous avons effectuée sur les résultats du modèle.

p13-02.png
