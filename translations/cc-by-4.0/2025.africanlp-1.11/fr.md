> Machine translation (fr) of "Fine-tuning Whisper Tiny for Swahili ASR: Challenges and Recommendations for Low-Resource Speech Recognition" by Avinash Kumar Sharma, Manas Pandya, Arpit Shukla, https://aclanthology.org/2025.africanlp-1.11/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Affinement de Whisper Tiny pour la reconnaissance automatique de la parole en swahili : défis et recommandations pour la reconnaissance vocale à ressources limitées

Avinash Kumar Sharma, Manas Pandya, Arpit Shukla

**Affiliations**  
Avinash Kumar Sharma, Manas R Pandya, Arpit Shukla  
  
Indian Institute of Technology Madras, Zanzibar Campus

## Résumé

Les technologies de reconnaissance automatique de la parole (ASR) ont connu des progrès significatifs, mais de nombreuses langues largement parlées restent sous-représentées. Cet article explore l'ajustement fin du modèle Whisper Tiny d'OpenAI (39M paramètres) pour le swahili, une lingua franca pour plus de 100 millions de personnes à travers l'Afrique de l'Est. En utilisant un ensemble de données de 5 520 échantillons audio en swahili, nous analysons les performances du modèle, les schémas d'erreur et les limitations après l'ajustement fin. Nos résultats démontrent le potentiel de l'ajustement fin pour améliorer la précision de la transcription, tout en soulignant les défis persistants tels que les interprétations phonétiques erronées, les échecs de reconnaissance des entités nommées et les difficultés avec les mots morphologiquement complexes. Nous fournissons des recommandations pour l'amélioration de l'ASR swahili, y compris la mise à l'échelle vers des variantes de modèle plus grandes, des adaptations architecturales pour les langues agglutinantes et des stratégies d'amélioration des données. Ce travail contribue à l'ensemble croissant de la recherche sur l'adaptation des systèmes ASR multilingues pré-entraînés aux langues peu dotées, soulignant la nécessité d'approches qui tiennent compte des caractéristiques linguistiques uniques des langues bantoues.

## 1 Introduction

La reconnaissance automatique de la parole (ASR) a révolutionné l’interaction homme-ordinateur, mais de nombreuses langues largement parlées, dont le swahili, restent sous-représentées dans la technologie ASR. Le swahili (Kiswahili) est une lingua franca pour plus de 100 millions de personnes à travers l'Afrique de l'Est, mais sa présence dans les systèmes modernes de reconnaissance vocale est minime comparée à celle des langues bien dotées en ressources comme l'anglais, le mandarin et l'espagnol.

Cette étude explore l'ajustement fin du modèle Whisper Tiny d'OpenAI - une variante légère du système ASR Whisper - pour la reconnaissance de la parole en swahili. Whisper, entraîné sur un vaste jeu de données multilingue de 680k heures, montre des promesses pour plusieurs langues mais nécessite une adaptation ciblée pour les langues peu dotées comme le swahili afin de bien fonctionner. Nous étudions l'impact de l'ajustement fin sur la performance du modèle, en nous concentrant sur la précision de la transcription, les schémas d'erreur et les défis d'adaptation des modèles compacts de reconnaissance automatique de la parole pour les langues à ressources limitées.

Pour guider cette recherche, nous visons à répondre aux questions clés suivantes:

Comment le réglage fin du modèle Whisper Tiny (39M paramètres) améliore-t-il ses performances pour la reconnaissance de la parole en swahili ? Quelles sont les principales erreurs de transcription observées dans le modèle réglé finement, et comment peut-on les corriger ? Quels sont les défis de l'utilisation de modèles compacts de reconnaissance automatique de la parole pour les langues peu dotées en ressources, et comment peut-on les atténuer par des stratégies d'entraînement et des adaptations architecturales ?

En répondant à ces questions, ce travail contribue à l’effort continu d’amélioration de l’ASR pour les langues avec des ressources numériques limitées, ouvrant la voie à des technologies de la parole plus inclusives. Nos résultats mettent en évidence l'importance de l'ajustement fin pour les langues peu dotées et fournissent des recommandations concrètes pour la recherche et le développement futurs en ASR swahili.

## 2 Contexte et travaux connexes

## 2.1 Reconnaissance automatique de la parole pour les langues à faibles ressources

Le développement de systèmes de reconnaissance automatique de la parole (ASR) pour des langues à ressources limitées comme le swahili présente des défis importants, principalement en raison de la rareté des données de parole transcrites. La plupart des modèles ASR de pointe s'appuient sur des ensembles de données audio-texte à grande échelle, qui sont souvent indisponibles pour de telles langues. Les progrès récents en apprentissage par transfert ont permis l'adaptation de modèles pré-entraînés sur des langues bien dotées, permettant aux systèmes ASR de bien fonctionner même avec des données limitées en langue maternelle (Besacier et al., 2014). L'ajustement de ces modèles est crucial pour atteindre des performances optimales, car il permet au système de s'adapter aux caractéristiques phonétiques et linguistiques uniques de la langue cible. Notre étude explore ce processus en affinant le modèle Whisper Tiny pour le swahili, en évaluant ses performances et en identifiant les domaines à améliorer.

## 2.2 Le système Whisper ASR

Le modèle Whisper d'OpenAI représente une avancée majeure dans l'ASR multilingue Radford et al. (2023). Entraîné sur un ensemble de données diversifié de 680 000 heures d'audio étiqueté, il offre des capacités de transcription robustes dans plusieurs langues. La famille Whisper se compose de modèles de différentes tailles, allant de Tiny (39M paramètres) à Large (1,5B paramètres), chacun équilibrant efficacité computationnelle et exactitude de transcription. Les chercheurs ont réussi à affiner Whisper pour plusieurs langues à faibles ressources, telles que l’amharique (Abdou Mohamed et al., 2024), le yoruba (Ahia et al., 2024) et le népalais (Ghimire et al., 2024). Malgré ces avancées, les études exhaustives sur l'adaptation de Whisper pour le swahili restent limitées. Notre travail aborde cette lacune en évaluant l'impact du réglage fin sur la performance de l'ASR en swahili, en fournissant des informations sur les défis et les opportunités d'adapter des modèles ASR compacts pour les langues à faibles ressources.

Alors que l’ASR pour les principales langues a connu des avancées substantielles, le développement de l’ASR swahili reste limité malgré son utilisation répandue. Les efforts récents incluent les travaux de Tunde-Onadele et Chao (2022) qui ont développé des modèles initiaux de reconnaissance automatique de la parole pour le swahili en utilisant les approches traditionnelles de modèle de Markov caché. À l'ère du neural, plusieurs modèles pré-entraînés ont été adaptés pour le swahili, y compris des variantes de wav2vec 2.0 (Akash, 2023; SpeechBrain Team, 2022) qui exploitent l'apprentissage auto-supervisé sur des audios non étiquetés. Ces efforts, cependant, manquent souvent d'une documentation détaillée du processus d'ajustement et d'une analyse des erreurs spécifiques aux caractéristiques linguistiques du swahili. Notre travail complète ces efforts en fournissant une analyse systématique du fine-tuning d'un modèle compact basé sur les transformateurs et en documentant les défis spécifiques à la langue.

## 3 Méthodologie

## 3.1 Caractéristiques de l'ensemble de données

Cette étude a utilisé un ensemble de données complet sur la parole en swahili comprenant 5 520 échantillons audio avec les transcriptions correspondantes.

L’ensemble de données provenait de KenSpeech (Awino et coll., 2022) et d’un pool initial d’environ 6 300 échantillons. Les fichiers audio ont été extraits par lots avec des délais de traitement appropriés pour garantir l'intégrité des données. Chaque fichier audio a été jumelé avec sa transcription correspondante, créant un corpus parallèle adapté à l'entraînement du modèle ASR.

Nous avons filtré les transcriptions en utilisant la détection automatique de la langue via la bibliothèque langdetect. Les transcriptions principalement identifiées comme étant du swahili ont été conservées, tandis que celles détectées comme étant principalement en anglais ont été exclues. Ce processus de filtrage a assuré la pureté linguistique nécessaire à l’entraînement d’un système ASR robuste en swahili.

## 3.1.1 Distributions de longueur

Les longueurs des transcriptions de l'ensemble de données suivent une distribution approximativement normale, avec une légère asymétrie négative. La majorité des échantillons (69,7 %) contiennent entre 21 et 40 mots, ce qui indique une prédominance d’énoncés de longueur moyenne adaptés à l’entraînement de l’ASR. La figure 1 montre la distribution des longueurs des transcriptions par catégorie.

p02-01.png

Figure 1 : Répartition des catégories de longueur de transcription montrant le nombre d'échantillons dans chaque plage de nombre de mots. Les plages de 21-30 et 31-40 mots contiennent la majorité des échantillons (69,7 %).

La distribution détaillée des fréquences des comptages de mots est illustrée à la figure 2, qui montre les valeurs moyennes et médianes.

Les transcriptions tokenisées présentent un schéma de distribution similaire, mais avec des valeurs plus élevées, comme illustré à la figure 3. Cela reflète la nature de la tokenisation des sous-mots, où les mots individuels sont souvent divisés en plusieurs jetons, en particulier dans les langues morphologiquement riches comme le swahili.

Grâce à l'analyse statistique, nous trouvons que les transcriptions swahilies ont une moyenne de 27,23 mots et 71,5 jetons, avec des maximums de 67 mots et 170 jetons; les médianes étaient légèrement supérieures aux moyennes.

p03-01.png

Figure 2 : Histogramme des longueurs de transcriptions montrant la distribution de fréquence des comptages de mots. La moyenne (27,23 mots) et la médiane (29,00 mots) sont indiquées par des lignes verticales en pointillés.

p03-02.png

Figure 3 : Distribution des longueurs de tokens dans l'ensemble de données. La moyenne (71,50 tokens) et la médiane (76,00 tokens) sont indiquées par des lignes verticales en pointillés, montrant la granularité accrue lorsque les mots sont tokenisés.

## 3.1.2 Partitionnement des données

Pour faciliter l'entraînement et l'évaluation du modèle, le jeu de données a été divisé en utilisant une répartition standard de 80/20, résultant en un ensemble d'Entraînement de 4 416 échantillons (80 %), et un ensemble de Validation de 1 104 échantillons (20 %).

Cette stratégie de partitionnement garantit des données suffisantes pour l'apprentissage du modèle tout en conservant une portion adéquate pour la validation afin d'évaluer les performances de généralisation. L'approche de fractionnement stratifié a maintenu des distributions de longueur de transcription similaires dans les deux ensembles pour éviter le biais d'évaluation.

## 3.2 Architecture du modèle

Cette étude a utilisé le modèle Whisper Tiny d'OpenAI comme base pour le développement de l'ASR swahili. La famille de modèles Whisper représente une approche de pointe pour la reconnaissance vocale multilingue, avec des variantes allant de Tiny (39M paramètres) à Large (1,5B paramètres).

p03-03.png

Figure 4 : Schéma simplifié de l'architecture du modèle Whisper, montrant le pipeline de traitement de l'entrée audio à la sortie de texte à travers la structure de transformeur encodeur-décodeur.

## 3.2.1 Spécifications de Whisper Tiny

Le modèle Whisper Tiny (OpenAI, 2023), sélectionné pour son efficacité de calcul tout en maintenant des performances raisonnables, présente les spécifications architecturales indiquées dans le tableau 1.

p03-04.png

Tableau 1 : Spécifications architecturales du modèle Whisper Tiny

Comparé aux plus grandes variantes de Whisper, le modèle Tiny offre des exigences de calcul considérablement réduites tout en conservant les éléments architecturaux de base qui permettent une reconnaissance vocale efficace. La figure 4 illustre la conception architecturale globale du modèle Whisper.

## 3.2.2 Pipeline de traitement audio

L'architecture Whisper traite l'audio à travers un pipeline à plusieurs étapes conçu pour transformer efficacement l'audio brut en texte transcrit:

Prétraitement audio: L'audio brut est rééchantillonné à 16 kHz et converti en spectrogrammes log-Mel à 80 canaux avec des fenêtres de 25ms et une foulée de 10ms. Traitement de l'encodeur : L'encodeur, composé de 4 couches de transformeurs avec 4 têtes d'attention chacune, traite ces spectrogrammes pour créer des représentations audio contextuelles. Cette étape capture les caractéristiques acoustiques et phonétiques de la parole d'entrée.

Génération du décodeur : Le décodeur, comprenant également 4 couches de transformeur, génère des tokens de texte de manière autoregressive en se basant sur les représentations encodées. Le décodeur intègre des mécanismes d'attention croisée qui prennent en charge les sorties de l'encodeur, permettant au modèle d'aligner les caractéristiques de la parole avec les éléments textuels.

Prédiction de jeton: À chaque étape de décodage, le modèle prédit le jeton suivant à partir d'un vocabulaire multilingue d'environ 50.000 jetons, qui comprend des unités de sous-mots pour le swahili et d'autres langues.

## 3.2.3 Adaptation pour le swahili

Alors que le modèle de base Whisper Tiny inclut un certain soutien pour le swahili grâce à son pré-entraînement multilingue, des adaptations spécifiques ont été mises en œuvre pour améliorer ses performances:

Initialisation spécifique à la langue: Le décodeur a été initialisé avec des jetons d'identification de langue swahili pour biaiser la génération vers la sortie swahili.

Configuration de la tâche : Le modèle a été configuré spécifiquement pour les tâches de transcription plutôt que de traduction, en concentrant ses capacités sur un traitement précis dans la langue.

## 4 Résultats

## 4.1 Progression de l'entraînement

Le modèle a été entraîné pendant 5 et 100 époques, avec des métriques d'évaluation capturées aux étapes intermédiaires et finales. L'entraînement de 5 époques s'est déroulé sans problème technique significatif, bien que certains défis de traitement audio aient été observés. L'entraînement prolongé de 100 époques a démontré des améliorations substantielles, avec une diminution régulière de la perte de validation et un WER passant de 82,95 % à 30,62 %, soulignant les avantages du réglage fin prolongé pour les langues peu dotées en ressources.

Comparé au petit modèle Whisper entraîné par Pplantiga sur Hugging Face (Plantinga, 2025), qui a atteint un WER de 27,62%, notre petit modèle, avec un WER de 30,62%, offre un meilleur compromis en réduisant considérablement la complexité, même si la performance est légèrement inférieure.

## 4.2 Dynamique d'apprentissage et de validation

Le tableau 2 résume les métriques d'entraînement et de validation pour les deux régimes d'entraînement de 5 époques et de 100 époques.

p04-01.png

Tableau 2 : Métriques pour l'entraînement de 5 époques et de 100 époques

Le modèle à 100 époques a atteint un WER de 30,62%, ce qui représente une amélioration de 63,1% par rapport au modèle à 5 époques. Cette réduction du WER souligne l'importance d'un entraînement prolongé pour les langues peu dotées, bien que des défis persistent pour atteindre une utilité pratique (généralement <20 % WER).

## 4.3 Analyse qualitative des erreurs

Un examen détaillé des résultats du modèle a révélé plusieurs modèles d'erreur récurrents, avec des améliorations notables dans le modèle de 100 époques.

## 4.3.1 Approximations phonétiques

Le modèle a fréquemment produit des transcriptions phonétiquement plausibles mais incorrectes, comme le montre le Tableau 3. Alors que le modèle des 100 époques réduisait les erreurs telles que les omissions de voyelles doubles et les problèmes de segmentation, les défis persistaient.

p04-02.png

Tableau 3: Exemple d'erreurs d'approximation phonétique

## 4.3.2 Reconnaissance d'entités nommées

Le modèle présentait des difficultés avec les noms propres, comme le montre le tableau 4. Le modèle de 100 époques a montré de légères améliorations, mais a encore du mal avec les noms non-swahili.

p05-01.png

Tableau 4 : Exemple d'erreurs de reconnaissance d'entités nommées

## 4.3.3 Génération de motifs répétitifs

Dans plusieurs cas, le modèle a produit une sortie répétitive et non informative, en particulier lorsqu'il rencontrait des audios difficiles, comme le montre le Tableau 5. Le modèle de 100 époques a réduit la fréquence de telles erreurs mais ne les a pas éliminées entièrement.

p05-02.png

Tableau 5 : Exemple de génération de motifs répétitifs

## 4.3.4 Corrélation de la longueur des phrases

L'analyse a indiqué que l'exactitude de la transcription avait une corrélation négative modérée avec la longueur des phrases, les phrases plus longues présentant généralement des taux d'erreur plus élevés. Cette tendance a persisté dans le modèle de 100 époques, bien que la magnitude de la corrélation ait été légèrement réduite.

## 5 Discussion

## 5.1 Limites de capacité du modèle

Le taux d'erreur de mot élevé (WER) observé dans le modèle de 5 époques (82,95 %) suggère que la capacité du modèle Whisper Tiny (39M paramètres) est insuffisante pour une reconnaissance automatique de la parole robuste en swahili. Le modèle de 100 époques a atteint un WER de 30,62%, démontrant une amélioration significative mais toujours en deçà de l'utilisabilité pratique.

## 5.2 Défis linguistiques en ASR swahili

Plusieurs caractéristiques linguistiques du swahili présentent des défis particuliers pour les systèmes ASR:

## 5.2.1 Complexité morphologique

En tant que langue agglutinante, le swahili construit des mots en combinant plusieurs morphèmes. Un seul verbe swahili peut encoder des informations sur le sujet, l'objet, le temps, l'aspect et le mode à travers des préfixes et des suffixes. Cette complexité augmente l'espace du vocabulaire et rend la détection des limites des mots difficile, comme en témoignent des erreurs comme la division de jitihada en jiti ada. Le modèle de 100 époques a montré de légères améliorations dans la gestion des mots morphologiquement complexes, mais a encore eu du mal avec la segmentation.

## 5.2.2 Variations tonales

Bien que le swahili standard ne soit pas strictement tonal, les variations d'intonation peuvent affecter le sens, en particulier dans les dialectes régionaux. La difficulté du modèle avec certaines distinctions phonétiques peut être partiellement attribuée à une représentation inadéquate des caractéristiques tonales. Un entraînement prolongé a réduit certaines erreurs phonétiques, mais n'a pas entièrement résolu ce défi.

## 5.2.3 Diversité dialectale

Le swahili présente des variations dialectales significatives à travers l'Afrique de l'Est, avec des différences notables entre les variétés tanzaniennes et kenyanes. La représentation régionale de l'ensemble de données peut avoir une incidence sur la capacité du modèle à se généraliser au-delà des frontières dialectales. Le modèle de 100 époques a montré une généralisation améliorée, mais a toujours lutté avec des variations spécifiques au dialecte.

## 5.3 Considérations sur les données

La taille de l'ensemble de données d'entraînement (5 520 échantillons ≈ 19,7 heures) est relativement faible par rapport aux ensembles de données utilisés pour le développement d'ASR de langues à ressources élevées, qui comprennent souvent des dizaines de milliers d'heures d'audio. Le tableau 6 présente une comparaison avec d'autres ensembles de données ASR.

p06-01.png

Tableau 6 : Comparaison des tailles des ensembles de données pour le développement de l'ASR

La diversité limitée des données peut limiter la capacité du modèle à se généraliser à des locuteurs variés, à des environnements acoustiques et à des contextes linguistiques. L'entraînement prolongé a amélioré les performances, mais n'a pas entièrement compensé les limites de l'ensemble de données.

## 6 Travaux futurs

Sur la base de nos résultats de réglage fin à 5 et à 100 époques, nous proposons plusieurs recommandations pour améliorer la performance de l'ASR swahili:

## 6.1 Améliorations de l'architecture du modèle

Le tableau 7 résume nos recommandations pour la mise à l'échelle vers des variantes de modèle plus grandes, ce qui pourrait réduire davantage le WER observé dans nos expériences.

p06-patch01.png

Tableau 7 : Recommandations d'échelle de modèle

Le tableau 8 présente nos recommandations pour les adaptations architecturales afin de mieux gérer les caractéristiques linguistiques du swahili.

p06-03.png

Tableau 8 : Recommandations d'adaptation architecturale

## 6.2 Améliorations de la méthodologie d'entraînement

1. Durée d'entraînement prolongée : Notre entraînement de 100 époques a démontré des améliorations significatives du WER, suggérant que des durées d'entraînement plus longues sont bénéfiques pour les langues à ressources limitées. L'arrêt précoce basé sur la performance de validation peut prévenir le surapprentissage.

2. Planification du taux d'apprentissage : mettre en œuvre des programmes de taux d'apprentissage plus sophistiqués, tels que le recuit cosinus avec redémarrages à chaud, pour améliorer la dynamique d'optimisation et la convergence.

3. Optimisation hyperparamétrique: Effectuer une recherche systématique dans la grille ou une optimisation bayésienne des hyperparamètres clés, y compris la taille des lots et le taux d'apprentissage, afin de maximiser les performances.

4. Apprentissage progressif : Mettre en œuvre une approche d'apprentissage par curriculum où le modèle s'entraîne initialement sur des énoncés plus courts et plus simples avant de progresser vers des exemples plus complexes, car les phrases longues restent difficiles.

## 6.3 Stratégies d'amélioration des données

Le tableau 9 présente nos stratégies recommandées d'amélioration des données pour remédier aux limitations du jeu de données actuel.

## 7 Conclusion

Cette étude a évalué l'ajustement fin du modèle Whisper Tiny pour la reconnaissance automatique de la parole en swahili avec des régimes d'entraînement de 5 époques et de 100 époques. Le modèle à 100 époques a atteint un WER de 30,62%, nettement mieux que le modèle à 5 époques (82,95%). Cependant, les performances restent en dessous de l'utilité pratique, soulignant les défis liés à l'adaptation des modèles compacts de reconnaissance automatique de la parole pour les langues peu dotées en ressources.

p07-01.png

Tableau 9 : Stratégies recommandées d'amélioration des données

Les modèles d'erreur, tels que les approximations phonétiques et les difficultés avec la reconnaissance d'entités nommées et les variations dialectales, suggèrent des limites dans la capture des complexités linguistiques du swahili. Bien que l'entraînement prolongé ait réduit certaines erreurs, les problèmes avec les mots morphologiquement complexes persistent.

Cette recherche contribue à l'adaptation des systèmes de reconnaissance automatique de la parole multilingues pour les langues peu dotées en ressources et souligne la nécessité d'approches adaptées aux langues bantoues comme le swahili. Le travail doit se concentrer sur :

Évaluer les modèles Whisper plus grands pour l'évolutivité. Développer des adaptations architecturales pour les langues swahili et bantou. Créer des ensembles de données de discours swahili plus diversifiés. Exploration des approches d'apprentissage multitâche. Le développement de systèmes ASR pour des langues comme le swahili est une étape cruciale vers une technologie de la parole plus inclusive pour diverses communautés linguistiques.

## Limites

Cette étude présente plusieurs limitations. Tout d'abord, seul le modèle Whisper Tiny a été utilisé, ce qui peut ne pas représenter la performance des variantes Whisper plus grandes pour l'ASR swahili. Deuxièmement, l'ensemble de données, avec 5 520 échantillons, est petit, limitant potentiellement l'exposition à divers modèles de parole swahili. Troisièmement, nous nous sommes concentrés sur le dialecte standard du swahili sans tenir compte des variations régionales. Quatrièmement, une optimisation supplémentaire de l'hyperparamètre pourrait améliorer les résultats, malgré l'entraînement pendant 100 époques. Enfin, notre évaluation basée sur le Word Error Rate ne reflète peut-être pas pleinement l'exactitude sémantique ou l'utilité pratique des transcriptions.

## Notes

1 La configuration est dans l'Appendice A

## Références

Noreen Abdou Mohamed, Arbi Allak, Karim Gaanoun, Ibrahim Benelallam, Zineb Erraji, and Ahmed Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1–16.

Orevaoghene Ahia, Ayeni Aremu, David Abagyan, Hila Gonen, David I. Adelani, David Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: Nlp resources and models for yorúbá regional dialects. arXiv preprint arXiv:2406.19564.

P. B. Akash. 2023. Xlsr swahili model. https://huggingface.co/Akashpb13/Swahili_xlsr.

David Awino, Lawrence Muchemi, Lilian D. A. Wanzare, Evans Ombui, Bernard Wanjawa, Ochieng McOnyango, and Florence Indede. 2022. Kenspeech: Swahili speech transcriptions. https://doi.org/10.7910/DVN/YHXJSU.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Ram Rijal Ghimire, Prajwal Poudyal, and Bal Krishna Bal. 2024. Improving on the limitations of the asr model in low-resourced environments using parameter-efficient fine-tuning. In Proceedings of the 21st International Conference on Natural Language Processing (ICON), pages 408–415.

OpenAI. 2023. Whisper: A universal speech recognition model. [Accessed: 9-Mar-2025].

Peter Plantinga. 2025. Whisper small model for swahili.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International Conference on Machine Learning, pages 28492–28518. PMLR.

SpeechBrain Team. 2022. Asr wav2vec2 model for swahili. https://huggingface.co/speechbrain/asr-wav2vec2-dvoice-swahili.

Olamide Tunde-Onadele and Joseph Chao. 2022. Speech recognition for low-resource languages: Case study on swahili. In Proceedings of the 3rd Workshop on Computational Methods for Endangered Languages, pages 148–152.

## Annexe

## A Configuration d'ajustement fin

L'adaptation du modèle Whisper Tiny pour la reconnaissance automatique de la parole en swahili a été réalisée par un processus d'ajustement fin ciblé optimisé pour un apprentissage efficace tout en empêchant le surapprentissage. Le tableau 10 détaille les hyperparamètres sélectionnés pour cette procédure d'ajustement fin.

p08-01.png

Tableau 10 : Hyperparamètres pour le réglage fin de Whisper Tiny

La sélection de ces hyperparamètres a été guidée par plusieurs considérations :

Optimisation de la mémoire: La combinaison d'une taille de lot modérée (8) avec des étapes d'accumulation de gradient (4) a donné une taille de lot efficace de 32, équilibrant entre l'efficacité statistique et les contraintes de mémoire GPU.

Dynamique d'apprentissage : Le taux d'apprentissage de 5e-5 avec un ratio de préchauffage de 0,1 a été choisi pour permettre une adaptation progressive des poids pré-entraînés tout en évitant les mises à jour destructrices au début de l'entraînement.

Efficacité computationnelle : L'entraînement en précision mixte (FP16) et le point de contrôle des gradients ont été activés pour optimiser l'utilisation de la mémoire GPU et accélérer l'entraînement sans sacrifier la qualité du modèle.

Spécificité de la langue : Des identifiants de décodeurs forcés ont permis de s’assurer que le modèle générait du texte swahili, quel que soit le langage détecté dans l’audio, ce qui était essentiel pour une adaptation ciblée.

## A.1 Infrastructure d'entraînement

Le réglage fin a été effectué sur un environnement de calcul haute performance avec les spécifications présentées dans le Tableau 11.

p08-02.png

Tableau 11 : Spécifications de l'infrastructure d'apprentissage
