> Machine translation (fr) of "UB_Tel-U at SemEval-2025 Task 11: Emotions Without Borders - A Unified Framework for Multilingual Classification Using Augmentation and Ensemble" by Tirana Noor Fatyanosa, Putra Pandu Adikara, Rochmanu Purnomohadi Erfitra, Muhammad Rajendra Alkautsar Dikna, Sari Dewi Budiwati, Cahyana, https://aclanthology.org/2025.semeval-1.253/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UB_Tel-U à SemEval-2025 Tâche 11: Émotions sans frontières - Un cadre unifié pour la classification multilingue utilisant l'augmentation et l'ensemble

Tirana Noor Fatyanosa, Putra Pandu Adikara, Rochmanu Purnomohadi Erfitra, Muhammad Rajendra Alkautsar Dikna, Sari Dewi Budiwati, Cahyana

**Affiliations**  
Tirana Noor Fatyanosa• Putra Pandu Adikara•∗ Rochmanu Purnomohadi Erfitra•  
Muhammad Rajendra Alkautsar Dikna• Sari Dewi Budiwati◦ Cahyana◦  
• Brawijaya University, ◦ Telkom University,  
  
  


## Résumé

Cet article présente la soumission de UB_Tel-U à la tâche 11 de SemEval 2025, qui aborde trois pistes : la détection d'émotions multi-étiquettes, l'intensité émotionnelle et la détection d'émotions interlingues. Notre approche exploite une stratégie d'entraînement multilingue unifiée enrichie par divers corpus externes et techniques d'augmentation de données, améliorant à la fois la diversité et la robustesse du jeu de données. Plutôt que de construire des modèles séparés pour chaque langue, nous consolidons toutes les données en un seul jeu de données multilingue, permettant au modèle d'apprendre efficacement les motifs émotionnels interlingues. Notre cadre d'ensemble combine la capacité multilingue de BERT, DistilBERT, XLM-RoBERTa, les capacités de généralisation zéro-shot de LLaMA 3.3, et un modèle spécifique à l'anglais affiné pour la classification des émotions. Le système proposé a obtenu des résultats compétitifs, se classant 11e pour l'afrikaans (afr) dans la piste A, 9e pour l'ukrainien (ukr) dans la piste B, et 3e pour l'amharique (amh), le chinois (chn), le hindi (hin), le marathi (mar), le portugais brésilien (ptbr), le russe (rus) et l'ukrainien (ukr) dans la piste C.

## 1 Introduction

Cet article présente la soumission de UB_Tel-U à la tâche 11 de SemEval 2025, abordant trois pistes : la détection d'émotions multi-étiquettes, l'intensité émotionnelle et la détection interlingue d'émotions (Muhammad et al., 2025b). Bien que la reconnaissance des émotions joue un rôle crucial dans diverses applications de TAL, les recherches existantes se sont principalement concentrées sur les langues bien dotées, laissant un écart de performance significatif pour les langues peu dotées qui manquent souvent de données annotées suffisantes (Muhammad et al., 2025a,b). La tâche partagée fournit un grand jeu de données multilingue (Muhammad et al., 2025a ; Belay et al., 2025a), offrant une opportunité d'explorer des systèmes de détection d'émotions évolutifs et interlingues.

Pour relever le défi multilingue, nous adoptons une stratégie de modélisation unifiée en fusionnant les données de toutes les langues dans un seul ensemble d'entraînement multilingue, permettant au modèle d'apprendre des représentations émotionnelles indépendantes de la langue. Le système UB_Tel-U intègre une combinaison de prétraitement de données, d'augmentation de données et d'apprentissage d'ensemble pour améliorer la robustesse et la généralisation. Nous exploitons plusieurs modèles basés sur des transformateurs, y compris des architectures multilingues, zero-shot et spécifiques à l'anglais, et enrichissons les données d'entraînement avec des corpus externes tels que SemEval 2018 Task 1. Les prédictions finales sont générées à l'aide de méthodes d'ensemble, qui aident à intégrer les résultats complémentaires du modèle et à atténuer les faiblesses individuelles.

Notre système a démontré de solides performances dans la piste C (Détection interlingue des émotions), se classant troisième pour plusieurs langues, notamment l'amharique (amh), le chinois (chn), le hindi (hin), le marathi (mar), le portugais brésilien (ptbr), le russe (rus) et l'ukrainien (ukr). Dans la piste A, notre meilleure performance a été en espagnol (esp) avec un score de 0,7083, tandis que dans la piste B, le russe (rus) a obtenu la corrélation de Pearson la plus élevée (0,7817). Malgré ces succès, le système a connu des difficultés avec certaines langues à faibles ressources, telles que l'emakhuwa (vmw) et le yoruba (yor), soulignant les limites des techniques actuelles en l'absence de données d'entraînement suffisantes. De plus, la prédiction de l'intensité des émotions (piste B) est restée particulièrement difficile, avec une variance considérable entre les langues.

En résumé, cet article présente une approche multilingue complète pour la détection des émotions. Notre système vise à offrir des performances évolutives et adaptables à la fois dans les langues bien dotées et les langues peu dotées en unifiant les données multilingues, en recourant à l'augmentation et en tirant parti des méthodes d'ensemble de modèles. Les résultats de notre approche mettent en lumière à la fois les forces et les limites des approches actuelles tout en indiquant des pistes pour améliorer la compréhension des émotions interlingues.

## 2 Contexte

## 2.1 Description de la tâche

La compétition SemEval 2025 Tâche 11 comprend trois sous-tâches, chacune avec des formats d'entrée et de sortie distincts (Muhammad et al., 2025a ; Belay et al., 2025a). Piste A : La détection d'émotions multi-étiquettes nécessite de détecter la présence de six émotions—joie, tristesse, peur, colère, surprise et dégoût—à partir d'un extrait de texte donné. La sortie est constituée d'étiquettes binaires indiquant si chaque émotion est présente (1) ou absente (0). Par exemple, l'entrée "I can't believe he forgot my birthday." pourrait produire la sortie {'anger': 1, 'sadness': 1, 'joy': 0, 'fear': 0, 'surprise': 0, 'disgust': 0}.

Piste B : La prédiction de l'intensité émotionnelle se concentre sur la quantification de la force d'une émotion exprimée. Avec un extrait de texte, le système affiche une valeur numérique comprise entre 0 et 3, où 0 n'indique aucune émotion et 3 représente une émotion forte. Par exemple, l'entrée "I am thrilled about my new job!" pourrait donner comme sortie {'joy': 3}.

Piste C : La détection interlingue des émotions étend la classification des émotions aux langues non vues. L'entrée est un extrait de texte dans une langue cible sans données d'entraînement disponibles, et la sortie suit le même format que la Piste A, en prédisant des étiquettes d'émotions dans un contexte multilingue.

## 2.2 Travaux connexes

Les récentes avancées en TAL multilingue ont considérablement amélioré la détection d'émotions multi-étiquettes, la prédiction de l'intensité des émotions et la classification interlingue des émotions. Les architectures basées sur les transformeurs, telles que BERT et RoBERTa, combinées à un prétraitement spécifique au domaine, ont amélioré l'exactitude de la classification des émotions dans les textes des média sociaux (Ying et al., 2019). Le développement de transformeurs multilingues comme mBERT a également conduit à une meilleure analyse de sentiments pour les langues codemixées et les langues peu dotées (Nazir et al., 2025).

Par ailleurs, des cadres de pondération dynamique ont été introduits pour traiter le déséquilibre des étiquettes dans les grands jeux de données multilingues (Yilmaz et al., 2023), tandis que des jeux de données multilingues complets offrent des bancs d'essai précieux pour évaluer les modèles de détection des émotions (Augustyniak et al., 2023). Cependant, la détection de l’intensité émotionnelle reste particulièrement difficile dans les langues à faibles ressources, où les données étiquetées sont rares et où les modèles ont du mal à généraliser (Plisiecki et al., 2024; Zhang et al., 2024; Belay et al., 2025b).

Les modèles supervisés surpassent souvent les LLM à usage général en termes d'exactitude, mais les LLM offrent une alternative viable lorsque les données étiquetées sont limitées (Plisiecki et al., 2024). Les modèles ajustés finement démontrent une performance supérieure dans la classification d'émotions multi-étiquettes, soulignant l'importance de l'adaptation spécifique à la langue (Belay et al., 2025b). De même, dans la traduction automatique multilingue, il a été démontré que le réglage fin améliore les performances du modèle dans diverses langues (Budiwati et al., 2021). En parallèle, les avancées en Informatique Affective (AC) soulignent les rôles de l'ajustement par instructions, de l'ingénierie de prompts et des cadres hybrides d'IA comme stratégies prometteuses pour améliorer la détection de l'intensité émotionnelle (Zhang et al., 2024).

La détection interlingue des émotions vise à transférer des modèles de classification des émotions d'une langue à l'autre tout en relevant des défis tels que les données étiquetées limitées, la variation linguistique et les influences culturelles sur l'expression des émotions (Zhao et al., 2024; Cheng et al., 2024; Barnes, 2023; Navas Alejo et al., 2020). Les approches existantes incluent les méthodes basées sur la traduction automatique, les modèles basés sur les embeddings et les stratégies d'apprentissage par transfert pour améliorer l'adaptation des sentiments multilingues (Zhao et al., 2024).

Les méthodes d'ensemble combinant les LLMs avec des classifieurs traditionnels ont montré des résultats prometteurs, surpassant les références dans les tâches de détection d'émotions multilingues (Cheng et al., 2024). Bien que les méthodes à base de règles restent efficaces dans les contextes peu dotés (Barnes, 2023), les approches hybrides qui intègrent les caractéristiques linguistiques avec l'apprentissage profond présentent les solutions les plus robustes pour des contextes linguistiques divers (Navas Alejo et al., 2020).

## 3 Aperçu du système

## 3.1 Comparaison des modèles basés sur les transformateurs

Les modèles basés sur les transformateurs exploitent des mécanismes d'auto-attention pour discerner des relations contextuelles complexes au sein du texte. Dans cette étude, nous examinons quatre modèles importants basés sur des transformateurs pour des tâches multilingues et spécifiques aux émotions: bert-base-multilingual-cased (Devlin et al., 2019), distilbert-base-multilingual-cased (Sanh et al., 2019), xlm-roberta-base (Conneau et al., 2020) et j-hartmann/emotion-english-distilroberta-base (Hartmann, 2021).

Nous affinons chaque modèle en utilisant une configuration de classification multi-étiquettes. La couche de sortie de chaque modèle a été configurée avec une fonction d'activation sigmoïde et le nombre de neurones de sortie égal au nombre d'étiquettes d'émotions. Cette configuration permet au modèle de prédire indépendamment la présence de chaque émotion par instance d'entrée. Nous avons utilisé la perte d'entropie croisée binaire comme fonction objectif, appropriée pour les tâches multi-étiquettes. Un seuil de 0,5 a été appliqué aux sorties sigmoïdes lors de l'évaluation pour déterminer l'attribution de l'étiquette. Les métriques d'évaluation comprenaient le score F1 moyen macro et l'exactitude globale. Les modèles ont été entraînés pendant cinq époques en utilisant l'optimiseur AdamW avec une taille de lot de 32 et des points de contrôle du modèle sauvegardés à chaque époque.

## 3.2 Prétraitement des données

Notre prétraitement des données implique trois étapes clés : la transformation du texte en minuscules, la fusion de toutes les langues en un seul jeu de données, et la conversion des émoticônes et émojis en tokens standardisés. Tout d'abord, nous convertissons tout le texte en minuscules pour réduire la variabilité. Ensuite, pour simplifier l'entraînement, nous fusionnons les données de plusieurs langues en un seul jeu de données unifié. Ensuite, nous créons un dictionnaire mappant les émoticônes communes (par exemple, « :) », « :-D ») à des étiquettes d'émotions spécifiques (par exemple, « happy », « very happy ») et remplaçons chaque occurrence dans le texte par son étiquette correspondante. Enfin, nous convertissons les emojis en descriptions textuelles standardisées.

## 3.3 Augmentation de données

Pour améliorer les capacités de classification d'émotions multilingue de notre modèle, nous avons appliqué une augmentation de données basée sur corpus en intégrant des jeux de données externes qui s'alignent étroitement avec nos données originales. Plus précisément, nous enrichissons notre ensemble d'entraînement avec des données de SemEval 2018 Task 1, qui incluent du contenu en anglais, espagnol et arabe (Mohammad et al., 2018). Des recherches antérieures (Wei et Zou, 2019 ; Ma, 2019) ont démontré que l'ajout de données d'entraînement réelles et synthétiques peut substantiellement améliorer les performances du modèle. Par conséquent, nous avons appliqué l'augmentation de données basée sur le corpus pour enrichir les données d'entraînement et améliorer la généralisation du modèle.

## 3.4 Classification zero-shot

Nous utilisons une classification zero-shot pour détecter automatiquement l'émotion à partir du texte donné. Cette classification zero-shot est basée sur LlaMa 3.3. Nous utilisons une invite spécifique et essayons plusieurs invites dans le cadre de l'ingénierie des invites (Annexe A). Puisque le modèle est principalement entraîné en utilisant un ensemble de données en anglais, nous demandons au modèle en anglais de faire une prédiction. La réponse de l'invite doit être concise et ne doit afficher que les étiquettes : 'anger', 'disgust', 'fear', 'joy', 'sadness', 'surprise'. Cependant, parfois la réponse peut être une phrase ou même un paragraphe, donc nous ajoutons une étape de post-traitement. Le post-traitement prend seulement la dernière phrase et filtre les autres mots et ne laisse que les étiquettes attendues. De plus, puisqu'il s'agit d'une tâche multilingue de détection d'émotions et pas seulement en anglais, nous demandons au modèle de prédire d'abord la langue du texte donné, si le texte n'est pas en anglais, de traduire d'abord le texte en anglais, si le modèle ne peut pas traduire directement en anglais, le modèle peut le traduire dans une autre langue transitivement vers l'anglais. À titre d'illustration, le texte peut être traduit d'abord d'une langue africaine vers le français, puis du français vers l'anglais. Cependant, en raison des différences de cultures et de langues, certains idiomes ou autres expressions culturelles, surtout ceux qui ont des émotions, peuvent être perdus dans la traduction lorsqu'ils sont traduits en anglais.

## 3.5 Ensemble de modèles

Nous explorons deux techniques d'ensemble : le vote majoritaire et l'ensemble selon la règle OU. Le vote majoritaire est une méthode d'ensemble largement utilisée où chaque classificateur émet un vote pour une étiquette de classe, et l'étiquette avec le plus de votes est sélectionnée comme prédiction finale. Le vote majoritaire est particulièrement efficace lorsque les classificateurs sont divers et indépendants (Zhu, 2013), et peut être mis en œuvre sous deux formes : le vote dur (basé sur des étiquettes prédites) ou le vote doux (basé sur des probabilités prédites). Dans ce travail, nous adoptons l'approche de vote dur.

En revanche, l'ensemble selon la règle OU (également connu sous le nom d'ensemble disjonctif) suit une stratégie plus inclusive, où la décision finale est prise si au moins un classifieur prédit un résultat positif. Plutôt que de s'appuyer sur la majorité, il applique une opération logique "OU" sur les sorties des classifieurs pour maximiser la couverture des étiquettes.

Spécifiquement pour la piste B, où les prédictions impliquent des valeurs d'intensité émotionnelle, nous adaptons l'agrégation en sélectionnant l'intensité maximale prévue à travers les modèles pour chaque émotion. Par exemple, si le Modèle 1 prédit une intensité de 1 et le Modèle 2 prédit une intensité de 3 pour la même émotion, la prédiction finale de l'ensemble choisira la valeur la plus élevée, 3.

## 4 Configuration expérimentale

Pour la comparaison des modèles, nous utilisons l'ensemble de développement (dev) comme ensemble de test et divisons l'ensemble d'entraînement en ensembles d'entraînement et de validation en utilisant MultilabelStratifiedShuffleSplit de la bibliothèque iterative-stratification (Sechidis et al., 2011) avec 'n_splits=1', nous attribuons 20% des données comme ensemble de validation (test_size=0.2) et fixons 'random_state=42' pour la reproductibilité. Les colonnes d'étiquettes comprennent {'anger', 'disgust', 'fear', 'joy','sadness','surprise', 'lang'}, avec l'ajout de l'étiquette 'lang' pour s'assurer que la stratification préserve la distribution linguistique dans les ensembles d'entraînement et de validation.

La métrique d'évaluation pour le Track A et le Track C est le score F1 moyen (macro), calculé en déterminant d'abord le score F1 moyen macro pour chaque langue, puis en faisant la moyenne de ces scores sur toutes les langues. Pour le Track B, où les intensités émotionnelles sont des valeurs continues allant de 0 à 3, la métrique d'évaluation est le coefficient de corrélation de Pearson, également moyenné sur toutes les langues.

Notre recherche utilise un ensemble complet de bibliothèques Python pour soutenir le prétraitement des données, l'entraînement des modèles et l'évaluation au sein de notre système de classification d'émotions multilingue. Pour la manipulation et le traitement des données, nous utilisons les bibliothèques emoji (Carreira, 2017) et pandas (Reback et al., 2020) pour traiter les données textuelles. La gestion et la préparation des ensembles de données sont prises en charge par la bibliothèque Hugging Face Datasets (Lhoest et al., 2021) pour un chargement et une augmentation efficaces des données, et par la bibliothèque de stratification itérative (Sechidis et al., 2011) pour effectuer un fractionnement stratifié sur des ensembles de données multi-étiquettes.

Pour le développement du modèle, nous utilisons la bibliothèque transformers de Hugging Face (Wolf et al., 2020) ainsi que PyTorch (Paszke et al., 2019) comme cadre d'apprentissage profond, permettant une intégration transparente des modèles pré-entraînés et des processus d'entraînement efficaces. Enfin, pour l'évaluation du modèle, nous utilisons scikit-learn (Pedregosa et al., 2011) pour calculer diverses métriques de performance. Notre code est disponible publiquement sur GitHub.

## 5 Résultats

## 5.1 Comparaison des modèles basés sur les transformateurs

Le tableau 1 présente une comparaison des modèles basés sur les transformateurs selon trois pistes d'évaluation, où les pistes A et C sont évaluées à l'aide de scores F1 à moyenne macro et la piste B est évaluée à l'aide de la corrélation de Pearson. Parmi les modèles, xlm-roberta-base obtient constamment les meilleures performances sur toutes les pistes, soulignant son efficacité dans les tâches de classification des émotions multilingues.

LLaMA 3.3 démontre également de solides performances, suggérant sa capacité à généraliser efficacement à travers les tâches. En revanche, bert-base-multilingual-cased et distilbert-base-multilingual-cased obtiennent des résultats modérés. Par ailleurs, emotion-english-distilroberta-base, qui est entraîné spécifiquement sur des données en anglais, est à la traîne lorsqu'il est évalué dans le cadre multilingue. Ces résultats soulignent l'importance du pré-entraînement multilingue et de la conception de modèles multilingues pour obtenir des performances robustes dans les tâches de classification des émotions.

## 5.2 Efficacité des méthodes d'ensemble

Nous comparons les performances de deux stratégies d'ensemble, le vote majoritaire et la règle OR, sur toutes les pistes, comme le montre le Tableau 2. La règle OR obtient les meilleurs résultats en piste A et en piste C, avec des scores macro F1 moyens de 0,4997 et 0,4619, respectivement, ce qui indique une sensibilité améliorée dans la détection de plusieurs étiquettes d'émotions. Pendant ce temps, le vote majoritaire donne la plus forte corrélation de Pearson dans la Piste B (0,5827), suggérant une performance plus forte dans la prédiction de l'intensité émotionnelle. Ces résultats indiquent que bien que la règle OR soit plus efficace pour les tâches de classification multi-étiquettes, le vote majoritaire pourrait être mieux adapté pour capturer des dimensions émotionnelles continues.

De plus, le tableau 3 montre que l'ensemble obtient toujours les meilleurs résultats sur le label «joy» sur toutes les pistes, atteignant les scores moyens les plus élevés en macro F1 dans la piste A (0.7554) et la piste C (0.7263), et la corrélation moyenne la plus élevée de Pearson dans la piste B (0.6889). Les émotions telles que 'sadness', 'anger' et 'fear' donnent également de bons résultats, tandis que 'disgust' et surtout 'surprise' montrent des scores relativement plus faibles, en particulier dans la Piste B. Ces résultats indiquent la force de l'ensemble pour détecter des émotions marquées comme 'joy' et 'sadness', mais soulignent les défis dans la gestion des émotions avec des expressions plus subtiles ou ambiguës.

## 5.3 Performance globale du système

Le tableau 4 montre l'impact progressif de chaque méthode sur la performance globale du système sur les trois pistes. Nous observons que l'incorporation du prétraitement des données seule ne donne lieu qu'à des améliorations marginales. En revanche, l'augmentation des données conduit à une augmentation des performances plus notable et cohérente sur toutes les pistes. La combinaison du prétraitement et de l'augmentation de données entraîne des gains de performance supplémentaires, démontrant l'efficacité des entrées d'entraînement enrichies et diversifiées. Cette combinaison s'avère particulièrement utile dans les contextes multilingues, où la variation de la qualité du texte et de la structure entre les langues peut être significative.

Tableau 1 : Résultats de comparaison des modèles basés sur les transformateurs.

p05-01.png

Tableau 2 : Résultats des ensembles de modèles.

p05-02.png

Tableau 3 : Performance d’ensemble par étiquette d’émotion.

p05-03.png

Les scores les plus élevés sont atteints grâce à l'approche par ensemble, atteignant 0,4997 dans la Piste A, 0,5827 dans la Piste B et 0,4619 dans la Piste C. L'apprentissage par ensemble exploite efficacement les forces complémentaires de chaque modèle individuel, compensant leurs faiblesses et réduisant le risque de surapprentissage à des langues ou des étiquettes d'émotion spécifiques.

## 5.4 Soumission

En raison des contraintes de temps et des limitations de soumission, nous n'avons pas pu soumettre le modèle le mieux performant identifié dans cette étude. Il est important de noter que tous les modèles soumis ont été entraînés à l'aide de l'ensemble combiné train + dev, tandis que les modèles rapportés dans notre analyse ont été entraînés sur l'ensemble train et évalués sur l'ensemble dev uniquement à des fins de comparaison.

Tous les modèles soumis utilisaient à la fois des techniques de prétraitement et d'augmentation. Pour la piste A, nous avons soumis un ensemble selon la règle OU composé de xlm-roberta-base (Conneau et al., 2020), j-hartmann/emotion-english-distilroberta-base (Hartmann, 2021) et llama3.3 (Meta AI, 2024). Pour la piste B et la piste C, nous avons soumis xlm-roberta-base individuellement comme modèle final.

Les résultats du tableau 5 révèlent des performances variées pour les trois tâches et les multiples langues, mettant en lumière à la fois les forces et les limites de notre système multilingue de classification des émotions. Dans la piste A, le système a obtenu des scores allant de 0,1399 à 0,7083. Notamment, l’afrikaans (afr) a obtenu un score de 0,5512, ce qui lui a valu un classement relativement élevé de 11, ce qui le place parmi les langues les plus performantes. En revanche, certaines langues comme Emakhuwa (vmw) et Yoruba (yor) ont montré des performances inférieures, avec des scores de 0,1399 et 0,225, respectivement. Ces résultats mettent en évidence la forte capacité du système dans les langues à ressources élevées ou modérément prises en charge, tout en soulignant les défis persistants pour obtenir des performances robustes pour les langues peu dotées.

Dans cette piste, le système a atteint des scores de corrélation Pearson allant de 0,3321 à 0,7817. Notamment, l’ukrainien (ukr) a obtenu un score de 0,5365, atteignant un rang élevé de 9 parmi les langues participantes. Le russe (rus) a obtenu le score le plus élevé de 0,7817, démontrant la forte capacité du système à gérer les tâches d'intensité émotionnelle pour certaines langues. Cependant, les performances ont varié de manière significative entre les langues, suggérant que la modélisation précise des intensités émotionnelles continues reste plus difficile que la classification multi-étiquettes.

Tableau 4 : Performance globale du système sur le jeu de dev.

p06-01.png

Tableau 5 : Résultats du classement.

p06-02.png

Dans la piste C, notre approche interlingue est testée sur des langues qui manquent de données d'entraînement directes. La performance dans cette piste montre une gamme prometteuse, avec des scores de 0,0423 à 0,8578. Notamment, l'amharique (amh), le chinois (chn), le hindi (hin), le marathi (mar), le portugais brésilien (ptbr), le russe (rus) et l'ukrainien (ukr) ont été classés troisièmes dans la piste C, démontrant la force de notre modèle dans le transfert de labels d'émotion entre les langues.

## 6 Conclusion

Dans cette étude, nous avons présenté un cadre unifié multilingue pour la classification des émotions, évalué à travers trois pistes diverses : la classification multi-étiquettes, la régression de l'intensité des émotions et la généralisation interlingue. Nos résultats expérimentaux montrent que la combinaison de plusieurs modèles basés sur des transformateurs avec le prétraitement de données stratégiques, l'augmentation et l'apprentissage d'ensemble améliore considérablement les performances du système. Parmi ces composants, l'approche par ensemble s'est révélée particulièrement efficace, surpassant systématiquement les modèles individuels en exploitant leurs forces complémentaires. Cette intégration a amélioré la robustesse entre les langues et souligné l'importance de la diversité des modèles et de l'enrichissement des données pour la reconnaissance des émotions multilingues.

Malgré ces avancées, plusieurs défis subsistent. La prédiction de l'intensité des émotions continue de présenter une variabilité à travers les langues, et la performance dans les contextes peu dotés est toujours limitée par la rareté des données et la diversité linguistique. Pour résoudre ces problèmes, des recherches futures pourraient explorer des stratégies plus sophistiquées d’augmentation des données, telles que la rétrotraduction dans des langues apparentées, la paraphrasation générative ou l’apprentissage adversatif. Enfin, l'intégration d'un pré-entraînement adapté au domaine ou d'adaptateurs spécifiques à la langue pourrait affiner davantage la sensibilité du modèle aux nuances culturelles et linguistiques.

## Notes

∗ Corresponding author: 

1 https://github.com/UB-Tel-U/semeval-2025-task-11

2 https://huggingface.co/google-bert/bert-base-multilingual-cased

3 https://huggingface.co/distilbert/distilbert-base-multilingual-cased

4 https://huggingface.co/FacebookAI/xlm-roberta-base

5 https://huggingface.co/j-hartmann/emotion-english-distilroberta-base

6 https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct

## Références

Łukasz Augustyniak, Szymon Woźniak, Marcin Gruza, Piotr Gramacki, Krzysztof Rajda, Mikołaj Morzy, and Tomasz Kajdanowicz. 2023. Massively multilingual corpus of sentiment datasets and multi-faceted sentiment classification benchmark. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Jeremy Barnes. 2023. Sentiment and emotion classification in low-resource settings. In Proceedings of the 13th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 290–304, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025a. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025b. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Sari Dewi Budiwati, Tirana Fatyanosa, Mahendra Data, Dedy Rahman Wijaya, Patrick Adolf Telnoni, Arie Ardiyanti Suryani, Agus Pratondo, and Masayoshi Aritsugi. 2021. To optimize, or not to optimize, that is the question: TelU-KU models for WMT21 large-scale multilingual machine translation. In Proceedings of the Sixth Conference on Machine Translation, pages 387–397, Online. Association for Computational Linguistics.

Vitor Carreira. 2017. emoji: Emoji for python. https://pypi.org/project/emoji/. Version 2.10.0.

Long Cheng, Qihao Shao, Christine Zhao, Sheng Bi, and Gina-Anne Levow. 2024. TEII: Think, explain, interact and iterate with large language models to solve cross-lingual emotion detection. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 495–504, Bangkok, Thailand. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Jan Hartmann. 2021. Emotion english distilroberta base. https://huggingface.co/j-hartmann/emotion-english-distilroberta-base.

Quentin Lhoest, Albert Villanova del Moral, Yacine Jernite, Abhishek Thakur, Patrick von Platen, Suraj Patil, Julien Chaumond, Mariama Drame, Julien Plu, Victor Sanh, and Thomas Wolf. 2021. Datasets: A community library for natural language processing. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 175–184, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Edward Ma. 2019. NLP augmentation. https://github.com/makcedward/nlpaug.

Meta AI. 2024. Llama 3.3 - 70b instruct. https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Irean Navas Alejo, Toni Badia, and Jeremy Barnes. 2020. Cross-lingual emotion intensity prediction. In Proceedings of the Third Workshop on Computational Modeling of People's Opinions, Personality, and Emotion's in Social Media, pages 140–152, Barcelona, Spain (Online). Association for Computational Linguistics.

Muhammad Kashif Nazir, Cm Nadeem Faisal, Muhammad Asif Habib, and Haseeb Ahmad. 2025. Leveraging multilingual transformer for multiclass sentiment analysis in code-mixed data of low-resource languages. IEEE Access, 13:7538–7554.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, Alban Desmaison, Andreas Kopf, Edward Yang, Zachary DeVito, Martin Raison, Alykhan Tejani, Srinath Chilamkurthy, Benoit Steiner, Lu Fang, Junjie Bai, and Soumith Chintala. 2019. Pytorch: An imperative style, high-performance deep learning library. In Advances in Neural Information Processing Systems 32 (NeurIPS 2019), pages 8024–8035.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, Jake Vanderplas, Alexandre Passos, David Cournapeau, Matthieu Brucher, Matthieu Perrot, and Édouard Duchesnay. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12:2825–2830.

Hubert Plisiecki, Piotr Koc, Maria Flakus, and Artur Pokropek. 2024. Predicting emotion intensity in polish political texts: Comparing supervised models and large language models in a resource-poor language.

Jeff Reback, Wes McKinney, jbrockmendel, Joris Van den Bossche, Tom Augspurger, Phillip Cloud, Simon Hawkins, Gfyoung, Sinhrks, Maxwell Roeschke, et al. 2020. pandas-dev/pandas: Pandas. Zenodo.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. 2019. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. arXiv preprint arXiv:1910.01108.

Konstantinos Sechidis, Grigorios Tsoumakas, and Ioannis Vlahavas. 2011. On the stratification of multi-label data. In Machine Learning and Knowledge Discovery in Databases, pages 145–158, Berlin, Heidelberg. Springer Berlin Heidelberg.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6382–6388, Hong Kong, China. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, and Jamie Brew. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45. Association for Computational Linguistics.

Selim F. Yilmaz, E. Batuhan Kaynak, Aykut Koç, Hamdi Dibeklioğlu, and Suleyman Serdar Kozat. 2023. Multi-label sentiment analysis on 100 languages with dynamic weighting for label imbalance. IEEE Transactions on Neural Networks and Learning Systems, 34(1):331–343.

Wenhao Ying, Rong Xiang, and Qin Lu. 2019. Improving multi-label emotion classification by integrating both general and domain-specific knowledge. In Proceedings of the 5th Workshop on Noisy User-generated Text (W-NUT 2019), pages 316–321, Hong Kong, China. Association for Computational Linguistics.

Yiqun Zhang, Xiaocui Yang, Xingle Xu, Zeran Gao, Yijie Huang, Shiyi Mu, Shi Feng, Daling Wang, Yifei Zhang, Kaisong Song, and Ge Yu. 2024. Affective computing in the era of large language models: A survey from the nlp perspective.

Chuanjun Zhao, Meiling Wu, Xinyi Yang, Wenyue Zhang, Shaoxia Zhang, Suge Wang, and Deyu Li. 2024. A systematic review of cross-lingual sentiment analysis: Tasks, strategies, and prospects. ACM Comput. Surv., 56(7).

Mu Zhu. 2013. When is the majority-vote classifier beneficial? Cornell University.

## A Annexe

Le prompt zero-shot utilisé pour toutes les pistes est présenté dans le Tableau 6. Les deux prompts diffèrent dans le détail de la classification et le format de sortie. Le premier prompt (Piste A et C) attribue uniquement des étiquettes d'émotion, produisant une simple liste séparée par des virgules, tandis que le second (Piste B) inclut des scores d'intensité (0-3) pour chaque émotion détectée. Le premier fournit une classification binaire (émotion présente ou non), tandis que le second capture l'intensité de l'émotion, offrant une analyse de sentiments plus fine. Par conséquent, le premier prompt convient à la détection générale des émotions, tandis que le second se concentre sur une analyse de sentiments détaillée, capturant à la fois le type et l'intensité des émotions.

p09-01.png

Tableau 6: Prompt zéro utilisé dans toutes les pistes.
