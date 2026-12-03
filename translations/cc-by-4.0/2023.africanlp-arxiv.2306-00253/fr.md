> Machine translation (fr) of "AfriNames: Most ASR models "butcher" African Names" by Tobi Olatunji, Tejumade Afonja, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, Sahib Singh, https://arxiv.org/abs/2306.00253, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriNames : la plupart des modèles ASR « massacrent » les noms africains

Tobi Olatunji, Tejumade Afonja, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Chris Chinenye Emezue, Amina Mardiyyah Rufai, Sahib Singh

**Affiliations**  
Tobi Olatunji†1,2,∗, Tejumade Afonja†3,4,∗, Bonaventure F. P. Dossou 5,6,7,8,∗, Atnafu Lambebo  
Tonja9,∗, Chris Chinenye Emezue6,8,10,∗, Amina Mardiyyah Rufai11,∗, Sahib Singh12,∗  
1Intron Health Inc2 Georgia Institute of Technology3 AI Saturdays Lagos4 CISPA Helmholtz Center for Information Security5  
McGill University6 Mila Quebec AI Institute7 Lelapa AI8 Lanfrica9 Instituto Politécnico Nacional10 Technical University of  
Munich11 Idiap Research Institute12 Ford Motor Company ∗Masakhane NLP  
, , ,  
, , ,  


## Résumé

Les agents conversationnels utiles doivent capturer avec précision les entités nommées pour minimiser les erreurs des tâches en aval, par exemple, demander à un assistant vocal de jouer une piste d'un certain artiste, lancer la navigation vers un lieu spécifique, ou documenter un résultat de laboratoire pour un patient. Cependant, lorsque des entités nommées telles que « Ukachukwu » (igbo), « Lakicia » (swahili) ou « Ingabire » (rwandais) sont prononcées, la performance des modèles de reconnaissance automatique de la parole (ASR) se dégrade significativement, propageant des erreurs aux systèmes en aval. Nous modélisons ce problème comme un changement de distribution et démontrons qu'un tel biais de modèle peut être atténué par un pré-entraînement multilingue, des stratégies intelligentes d'augmentation de données pour augmenter la représentation des entités nommées africaines, et l'ajustement fin de modèles ASR multilingues sur plusieurs accents africains. Les modèles ajustés qui en résultent montrent une amélioration relative de WER de 81,5 % par rapport à la référence sur les échantillons contenant des entités nommées africaines.

## Mots-clés

Reconnaissance automatique de la parole, reconnaissance d'entités nommées, changement de distribution, parole accentuée

## 1. Introduction et motivation

La reconnaissance automatique de la parole (ASR) alimente les assistants vocaux, qui utilisent l'apprentissage automatique et d'autres techniques d'intelligence artificielle pour interpréter et comprendre automatiquement les langues parlées à des fins de conversation. Avec l'avènement de percées telles que Alexa d'Amazon, Siri d'Apple, etc., la technologie de l'assistant vocal est devenue de plus en plus répandue avec des applications diverses [1]. Cependant, à mesure que ces dispositifs gagnent en adoption au-delà des données démographiques de leurs données d’entraînement, il est nécessaire de disposer d’agents d’IA plus inclusifs et robustes avec de meilleures capacités de compréhension du langage parlé (SLU) et de reconnaissance de l’accent [2, 3].

Les agents conversationnels utiles doivent capturer avec précision les entités nommées pour minimiser les erreurs pour les tâches en aval. Par exemple, dans la commande "Play Billie Jean by Micheal Jackson", les agents conversationnels doivent exceller dans 3 tâches de base: reconnaissance vocale, reconnaissance d'entités nommées et liaison d'entités, pour répondre correctement aux commandes. Le composant ASR du système doit transcrire correctement la parole, posant ainsi une bonne base pour la reconnaissance d'entités nommées (NER) [4], qui est, à son tour, nécessaire pour une liaison d'entités efficace.

Cependant, dans la commande "Play 'Trouble Sleep Yanga Wake Am' by Fela Anikulapo Kuti" prononcée par un Nigérian avec un fort accent Yoruba, la variabilité phonétique et linguistique de la parole fortement accentuée présente un double dilemme pour de tels systèmes. Premièrement, l'accent lourd et la tonalité peuvent être difficiles pour le système à reconnaître, et deuxièmement, l'utilisation de mots hors vocabulaire peut confondre le modèle, ce qui rend presque impossible pour le système de générer une réponse correcte. Siri répond « Je n'ai pas pu trouver 'trouble sleep younger we' de Fela et Kolapo Coochie dans votre bibliothèque », « massacrant » efficacement le nom, ce qui illustre les échecs d'agents similaires sur des entités nommées hors distribution. Plus d'exemples dans le tableau 1.

Nous émettons l'hypothèse que la sous-représentation (et parfois l'absence totale) d'entités nommées africaines dans leurs données d'entraînement peut expliquer en partie le biais du modèle et l'éventuel « massacre » des noms africains par de nombreux assistants vocaux et agents conversationnels.

Nos contributions sont les suivantes :

1. Nous étudions les performances des modèles ASR de pointe (SOTA) sur les entités nommées africaines. Pour ce faire, nous concevons une stratégie efficace pour évaluer les modèles ASR sur des ensembles de données de parole sans annotations NER préalables. Notre étude met en évidence l'échec des modèles SOTA et ASR commerciaux existants sur des échantillons avec des entités nommées africaines

2. Nous élaborons une stratégie d'augmentation de données pour accroître la représentation des entités nommées africaines, en créant un corpus oral inédit riche en entités nommées africaines, et montrons qu'en procédant à l'ajustement fin des modèles pré-entraînés sur les données accentuées augmentées, nous améliorons considérablement la capacité des modèles pré-entraînés à reconnaître les entités nommées africaines. Nous publions en open source le jeu de données et les modèles ajustés.

## 2. Travaux connexes

Le développement de systèmes ASR pour les langues peu dotées reste difficile en raison de la rareté des données d'entraînement et des ressources. Par conséquent, les modèles entraînés sur des langues bien dotées en ressources, telles que l'anglais, ne fonctionnent pas bien sur les langues peu dotées en ressources [5]. Pour y remédier, les chercheurs ont proposé plusieurs solutions telles que des représentations interlingues où le système apprend une représentation partagée pour plusieurs langues [6], des techniques d'augmentation de données [7] et l'ajustement fin de modèles ASR entraînés sur des langues bien dotées sur des langues peu dotées [8]. Les modèles ASR multilingues SOTA récents tels que Whisper [9] – entraînés sur plus de 680K heures d'échantillons de parole étiquetés, y compris des corpus de parole multilingues tels que Common Voice [10] – ont considérablement amélioré le paysage ASR, surpassant leurs homologues monolingues tels que HuBERT [11], wavLM [12] et wav2vec2 [13] dans diverses tâches en aval. Malgré ces percées, les systèmes ASR, qu'ils soient open source ou commerciaux, présentent encore des biais raciaux [14], une erreur plus élevée sur la parole accentuée [15] et des transcriptions incorrectes des entités nommées. Des études antérieures ont mis en évidence des défis avec la reconnaissance d'entités nommées (NER) pour ASR et ont étudié diverses méthodes pour améliorer les performances NER. Par exemple, des chercheurs français [16] ont décrit les étapes pour évaluer le NER dans les transcriptions françaises d'émissions de radio, tandis que [17] a évalué l'ASR d'accent chinois sur un service de requête vocale automatique (AVQS), soulignant les graves limitations de tels systèmes pour les utilisateurs de mandarin avec des accents multiples. Plus récemment, [18, 19] a tenté d'extraire l'information sémantique directement à partir de signaux de parole en utilisant un modèle unique de bout en bout qui apprend les tâches ASR et NER ensemble. Cependant, aucun de ces travaux ne se concentre sur les entités nommées dans les ensembles de données africains, ce qui présente un nouveau domaine de recherche et ses défis uniques.

Tableau 1 : Exemples de comportement des modèles sur des entités nommées africaines natives

p02-01.png

## 3. Méthodologie

p02-02.png

Figure 1 : Processus d'augmentation de l'ensemble de données AfriNames.

## 3.1 Processus d'augmentation des entités nommées africaines

Entités nommées occidentales vs entités nommées africaines : Nous utilisons le terme « entités nommées occidentales » pour désigner les noms qui sont couramment utilisés dans les cultures et les langues occidentales, tels que Laura et Buenos Aires, et qui peuvent ne pas avoir de traduction directe dans les langues africaines. En revanche, nous utilisons le terme « entités nommées africaines » pour désigner les noms, les lieux et les références culturelles qui sont issus des langues et des cultures africaines, et qui peuvent ne pas être couramment utilisés ou reconnus en dehors de ces contextes.

Approche: Nous abordons le problème de généralisation comme un changement de domaine, représenté à la Figure 1. Notre jeu de données initial, noté D<sub>1</sub>, se compose d'échantillons audio occidentaux X<sup>E1</sup> et de leurs transcriptions correspondantes Y<sup>E1</sup>. Nous utilisons un modèle de reconnaissance d'entités nommées (NER) pré-entraîné R<sub>1</sub> pour extraire les entités nommées (NEs) de Y<sup>E1</sup>, ce qui donne la liste d'entités nommées principalement occidentales E<sub>1</sub>. Pour injecter des entités nommées africaines, nous masquons des tokens dans des échantillons sélectionnés aléatoirement de Y<sup>E1</sup> qui correspondent aux entités de E<sub>1</sub>. Ce processus génère le jeu de données modifié D′<sub>1</sub> avec les transcriptions modifiées Y′<sup>E1</sup>. Nous insérons ensuite aléatoirement des tokens d'une liste constituée d'entités nommées africaines E<sub>2</sub> pour remplacer les tokens masqués dans Y′<sup>E1</sup>, créant ainsi un jeu de données augmenté D<sub>2</sub> avec des transcriptions modifiées Y<sup>E2</sup>. Ces transcriptions sont envoyées à des travailleurs africains de crowdsourcing pour enregistrement, ce qui donne un nouveau corpus nommé D′<sub>2</sub> avec des paires augmentées {(X<sup>E2</sup>, Y<sup>E2</sup>)}. Ce nouveau jeu de données comprend des échantillons audio accentués et des paires de transcriptions augmentées, combinant des distributions issues de D<sub>1</sub> et D<sub>2</sub> avec des entités nommées anglo-centriques E<sub>1</sub> et des entités nommées africaines E<sub>2</sub>. Ensuite, nous utilisons un modèle NER spécialisé R<sub>2</sub> pour annoter toutes les entités nommées occidentales et africaines (appelées E<sub>3</sub>) présentes dans D<sub>2</sub>. En utilisant ces annotations NER, nous sélectionnons le sous-ensemble de D<sub>2</sub> contenant des NEs. Ce sous-ensemble d'entités nommées D<sub>3</sub> (appelé AfriNER) contient la parole accentuée X<sup>E3</sup> et les transcriptions correspondantes Y<sup>E3</sup> avec des entités nommées extraites à la fois de Y<sup>E1</sup> et de Y<sup>E2</sup>. De plus, en utilisant la liste vérifiée de NE africaines E<sub>2</sub>, nous filtrons également Y<sup>E3</sup> pour créer D<sub>4</sub> dont la présence de NE africaines est confirmée (appelé AfriVal).

## 3.2. Jeux de données

Dans cette étude, nous explorons principalement le jeu de données AfriSpeech-200, un nouveau corpus oral de parole anglaise accentuée de 200,91 heures, riche en entités nommées africaines, organisé pour l'ASR pour les domaines clinique et général en utilisant le processus d'augmentation décrit ci-dessus. 67 577 énoncés ont été enregistrés par 2 463 locuteurs africains uniques issus de 13 pays anglophones d'Afrique subsaharienne et des États-Unis. La durée audio moyenne était de 10,7 secondes (tableau 2).

## 3.3. AfroAug: Augmentation des entités nommées africaines

Pour augmenter la représentation des entités nommées africaines, nous commençons avec un corpus D<sub>1</sub> utilisant de grands corpus open source principalement occidentaux : Wikitext-103 [20] et collectons des sites web africains de divertissement et d'actualités pour augmenter la représentation du contenu africain. Nous augmentons cet ensemble de données en utilisant deux stratégies principales. Nous constituons une liste E<sub>2</sub> d'environ 100 000 noms africains à partir d'une base de données de 90 000 noms africains de [21], 965 noms igbos nigérians de [22], et 1 000 noms africains obtenus à partir de manuels scolaires disponibles gratuitement, de sites web de prénoms pour bébés, d'entretiens oraux, d'articles publiés et de forums en ligne comme Instagram et Twitter ; et une liste de villes africaines de Wikipedia. Nous augmentons D′1 en trois étapes clés :

Tableau 2: Statistiques de l’ensemble de données AfriSpeech-200

p03-01.png

1. Extraction d'entités nommées avec des modèles NER : Nous exploitons des modèles NER pré-entraînés disponibles [23] et annotons toutes les entités nommées dans le corpus Y E1 pour extraire la liste E<sub>1</sub>, les tokens étiquetés avec [PER], [LOC] ou [ORG]. Nous masquons ces tokens e<sub>i</sub> ∈ E<sub>1</sub> pour un sous-ensemble de transcriptions échantillonné aléatoirement.

2. Sélection de gabarits : Nous examinons, sélectionnons et validons manuellement 140 de ces phrases où le remplacement des tokens masqués par des entités nommées africaines semble naturel et conserve un sens dans son contexte. Ces phrases sélectionnées avec des jetons masqués sont retenues comme gabarits finaux.

3. Remplacement des entités nommées : Nous remplaçons au hasard (de manière uniforme) toutes les balises [LOC] par des villes africaines de E<sub>2</sub>, et toutes les balises [PER] et [ORG] par des noms africains de E<sub>2</sub>. Nous répétons ce processus 200 fois pour créer le corpus Y<sup>E2</sup> composé de 28 000 transcriptions augmentées inédites combinées aux transcriptions de Y<sup>E1</sup> (plus de 100 000 phrases). Y<sup>E2</sup> est enregistré par des travailleurs recrutés en ligne. Nous échantillonnons un sous-ensemble d'utilisateurs à partir des partitions entraînement/validation/test pour ce travail.

Un exemple concret de D<sup>E1</sup> est LibriSpeech [24], un jeu de données parole-texte de 1 000 heures provenant de livres audio uniquement en anglais. Le modèle ASR résultant M<sub>1</sub><sup>E1</sup>, tel que Wav2vec2 [13], se généralise donc mal aux entités nommées africaines E<sub>2</sub> (Tableau 1). Le modèle ASR pré-entraîné M<sub>1</sub><sup>E1</sup> est ainsi affiné sur le nouveau jeu de données d'entraînement augmenté D′<sub>2</sub>, et apprend une nouvelle correspondance f : X<sup>E2</sup> −→ Y<sup>E2</sup> résultant en un modèle plus robuste M<sub>1</sub><sup>E2</sup>, adapté à la distribution cible D<sup>E2</sup>.

## 4. Expériences

## 4.1 Bancs d'essai

Nous comparons les modèles ASR pré-entraînés open source de pointe : Whisper [9], Wav2vec2 [13], XLSR [25], Hubert [11] et WavLM [12], avec des systèmes ASR commerciaux. Nous renvoyons les lecteurs aux articles respectifs pour les détails sur les corpus de pré-entraînement, l'architecture du modèle et les hyperparamètres. Nous comparons 4 catégories de modèles : (1) Modèles monolingues pré-entraînés ou affinés exclusivement sur des transcriptions principalement occidentales, de la parole en anglais occidental et des entités nommées occidentales (2) Modèles multilingues pré-entraînés sur des transcriptions de plusieurs domaines, de la parole occidentale et accentuée, mais avec des quantités minimales d'entités nommées africaines (3) API ASR commerciales (4) Le nôtre affiné sur des entités nommées occidentales et africaines appariées avec des audios en anglais africain accentué.

## 4.2. Ajustement fin

Nous sélectionnons les deux modèles open source les plus performants de la section 4.1 et effectuons leur réglage fin sur un corpus de parole accentuée dense en entités nommées africaines et occidentales pour atteindre la robustesse aux entités nommées occidentales et africaines. Nous comparons les performances du modèle pré-entraîné avec des points de contrôle affinés. Les architectures de modèles sélectionnées comprennent :

wav2vec2-large-xlsr-53 [25] : une architecture encodeur-décodeur avec un extracteur de caractéristiques basé sur CNN, un livre de codes et un encodeur basé sur transformateur, 378,9M paramètres ; taux d'apprentissage de 1e-4.

whisper-medium [9] : une architecture multitâche à décodeur seul, 789,9M paramètres ; taux d'apprentissage de 2.5e-4. (Nous ne procédons pas au réglage fin de whisper-large en raison de contraintes de ressources de calcul)

Pour chaque modèle, nous avons effectué un ajustement fin avec FP16 [26], AdamW [27], une taille de lot de 16, pendant 10 époques, avec une décroissance linéaire du taux d'apprentissage jusqu'à zéro après une phase de préchauffage sur les 10 % premières itérations. XLSR a été entraîné sur un seul GPU Tesla T4 avec 16GB de mémoire GPU tandis que Whisper a été entraîné sur un GPU RTX8000 avec 48GB de mémoire GPU. L'ajustement fin a pris 24 à 48 heures.

## 4.3. Évaluation

Le taux d'erreur de mot (WER) et le taux d'erreur de caractère (CER) sont des mesures courantes pour évaluer les modèles ASR. WER mesure les erreurs de mots, CER mesure les erreurs de caractères. Des valeurs inférieures sont meilleures pour les deux.

## 4.3.1. AfriNER : Évaluation des entités nommées

Pour évaluer la performance de l'ASR sur des entités nommées (NE), nous avons besoin d'un moyen fiable d'identifier des échantillons dans Y<sub>2</sub> avec des NE. Les transcriptions de vérité terrain Y<sub>2</sub> contiennent les entités E<sub>1</sub> et E<sub>2</sub>, appelées conjointement E<sub>3</sub>. Pour extraire tous les échantillons dans Y<sub>2</sub> avec des NEs dans E<sub>3</sub>, nous effectuons une inférence NER sur tous les échantillons de test dans Y<sub>2</sub> en utilisant un modèle NER performant spécialisé R<sub>2</sub> de [31] qui prédit conjointement l'ensemble des entités nommées africaines et occidentales E<sub>3</sub>. Nous sélectionnons les phrases de test où une entité est détectée avec une confiance (score) supérieure à 0,8. Cela semblait être un seuil raisonnable sur la base d'une analyse ad hoc. R2 est également capable d'identifier des entités nommées africaines inconnues dans Y2 qui ne proviennent pas de E<sub>2</sub> (mais qui sont présentes dans Y<sub>1</sub>). Nous désignons ce sous-ensemble Y<sub>3</sub> (Afri-NER). Pour chaque modèle, nous calculons le WER sur les prédictions de modèle correspondantes Z<sub>3</sub>.

## 4.3.2. AfriValidation au niveau des phrases: Validation des entités nommées africaines

Notre objectif principal est d'évaluer M<sub>1</sub><sup>E1</sup> et M<sub>1</sub><sup>E2</sup> sur des transcriptions avec des NE « africaines ». Pour isoler des échantillons avec des NE africains, nous extrayons le sous-ensemble de Y<sub>2</sub> de la partition de test avec tous les NE de E<sub>2</sub> pour créer le sous-ensemble AfriVal. Comme ces phrases sont connues pour contenir des NEs africains, elles sont Afri-Validées, et garantissent que nous pouvons évaluer de manière fiable les modèles ASR sur les transcriptions prédites avec des NEs africains. Pour chaque modèle, nous calculons le WER sur les prédictions du modèle correspondant.

## 4.3.3 AfriValidation au niveau des caractères

Puisque le WER au niveau de la phrase est impacté par les jetons non-NE, nous calculons le CER sur les jetons NE en les isolant comme suit: 1) Nous exécutons R<sub>2</sub> sur les transcriptions prédites par le modèle Z<sub>2</sub> et Z<sub>3</sub> pour obtenir des jetons NE prédits avec un score de confiance > 0,8. Pour atténuer l'impact des erreurs de NER de R<sub>2</sub>, pour chaque phrase de vérité terrain et prédite, nous concaténons tous les tokens de NER e<sub>i</sub> ∈ E<sub>3</sub> de Y<sub>3</sub> et tous les z<sub>i</sub> ∈ Z<sub>3</sub> en supprimant tous les espaces et calculons le CER. Pour les modèles ASR pré-entraînés et commerciaux sélectionnés M<sub>1</sub><sup>E1</sup>, ainsi que les modèles affinés M<sub>1</sub><sup>E2</sup>, nous évaluons le WER et le CER sur des échantillons contenant une ou plusieurs entités nommées et présentons les résultats d'une exécution unique dans le tableau 3.

Tableau 3 : Résultats WER sur les échantillons de test Afrispeech. All est le WER moyen sur tous les échantillons de test. No-NER est le WER moyen sur les échantillons SANS entités nommées prédites (NE). AfriNER est le WER moyen sur toutes les phrases AVEC les NE prédites. AfriVal est le WER moyen sur les échantillons AfriValidated. char-AfriNER et char-AfriVal sont les CER moyens sur AfriNER et AfriVal respectivement. char-AfriNER et char-AfriVal concatènent les NE dans les transcriptions prédites et de référence.

p04-01.png

## 5. Résultats et discussion

## 5.1. Les entités nommées africaines posent des défis

Le modèle de référence dans le Tableau 3 démontre la tendance dominante dans nos résultats. Le WER sur tous les échantillons (colonne 4, All) s'améliore de 13,6 % (relatif) lorsque les échantillons avec des entités nommées sont EXCLUS (colonne 5, No-NER), se dégrade de 11,7 % (relatif) lorsque les échantillons avec des entités nommées (occidentales + africaines) sont isolés (colonne 6, AfriNER). La performance chute de 29,7 % (relatif) sur le sous-ensemble des exemples Afri-validés (colonne 7, AfriVal) – échantillons avec des entités nommées africaines de E2. Ce schéma est cohérent dans toutes les catégories de modèles à l'exception de Ours où nous avons observé une amélioration relative du WER de 41,9 % (whisper) et de 10,2 % (xlsr) sur les phrases AfriVal.

## 5.2 Biais des données d'entraînement

Comme le montre le tableau 3, le pré-entraînement multilingue/multitâche surpasse le pré-entraînement/ajustement fin monolingue. Les modèles multilingues/multitâches [9, 25, 32] apprennent des représentations plus utiles, sont plus diversifiés linguistiquement, robustes et généralisent mieux la parole accentuée par rapport aux modèles monolingues affinés sur des ensembles de données (par exemple Librispeech [24] et Switchboard [33]) avec des NE et des accents occidentaux prédominants. Après un réglage fin sur AfriSpeech avec des NE africains et une parole accentuée, notre meilleur modèle, whisper-medium, s’améliore sur la ligne de base de 81,5% par rapport à 16,4% pour le modèle pré-entraîné.

## 5.3. Le préentraînement multilingue est insuffisant

Malgré un pré-entraînement approfondi sur 680k heures de données multilingues (90 langues), le modèle ajusté surpasse le modèle pré-entraîné de 77,9 % (relatif). Nos résultats démontrent que le pré-entraînement multilingue/multi-tâche est inadéquat, car ces modèles de pointe commettent plusieurs erreurs avec les entités nommées africaines. Les résultats d'ajustement fin montrent que notre approche est efficace pour atténuer le biais dans ces grands modèles.

## 5.4 Analyse au niveau des caractères

Lorsque les entités nommées sont isolées comme décrit dans la section 4.3.2, nous observons que notre modèle whisper-medium finement ajusté se dégrade de 1,9 % (relatif) en comparaison avec le modèle whisper-large pré-entraîné (colonne 8, char-AfriNER). Cela peut être dû au nombre significativement plus élevé de paramètres dans whisper-large généralisant mieux à certaines entités nommées. Cependant, lorsqu'il est évalué sur le jeu de données Afrivalidated (colonne 9, char-AfriVal), notre modèle whisper-medium affiné surpasse à la fois les modèles whisper-large et medium pré-entraînés (gain relatif de 17,7 % et 22,9 % respectivement). Ces résultats confirment notre affirmation selon laquelle la présence d’entités nommées africaines est cruciale pour obtenir de meilleures performances dans les modèles ASR.

## 5.5 Utilisation de modèles de langage

Le tableau 1 montre certaines des difficultés avec les API commerciales où un modèle de langage (LM) est probablement utilisé pour réévaluer le score de la transcription ASR brute. Cela est particulièrement destructeur pour les entités africaines. Parce que ces entités nommées (par exemple "Ifeadigo") sont absentes des données d'entraînement LM, où la probabilité de séquences avec des NE africains est effectivement nulle, et que ces transcriptions sont déclassées par l'algorithme en faveur de jetons plus probables comme "Diego" comme on le voit dans l'exemple du tableau 1. Des seuils de score de prédiction peuvent également être utilisés sous le capot dans ces systèmes commerciaux, ce qui limite la sortie ASR lorsque la confiance est faible, ce qui entraîne une production tronquée comme le montre le tableau 1.

## 6. Conclusion

La reconnaissance automatique de la parole (ASR) pour les entités nommées africaines est une tâche difficile pour la plupart des modèles ASR de pointe (SOTA), y compris ceux entraînés avec des données multilingues et des objectifs multitâches. Nous démontrons que ce biais peut être atténué en effectuant un ajustement fin de ces modèles sur des corpus de parole accentuée riches en entités nommées africaines, modifiant ainsi la distribution de la robustesse dans le contexte africain.

## Notes

† Contribution égale.

1 https://techxplore.com/news/2022-09-effective-automatic-speech-recognition.html

2 Fela est l'un des artistes les plus légendaires d'Afrique

3 « Écorcher » un nom signifie le mal prononcer, ce qui entraîne un écart important par rapport à la prononciation correcte.

4 https://huggingface.co/datasets/tobiolatunji/afrispeech-200

5 En raison des influences de la colonisation et de la mondialisation, de nombreux noms occidentaux ont été adoptés dans les cultures africaines. Par conséquent, bien que ces noms n'aient pas de traductions directes dans les langues africaines, ils peuvent encore être utilisés et reconnus dans les contextes africains. Notre travail se concentre spécifiquement sur les entités nommées africaines qui sont dérivées des langues africaines.

6 https://en.wikipedia.org/wiki/List_of_cities_in_Africa_by_population

7 https://huggingface.co/masakhane/afroxlmr-large-ner-masakhaner-1.0_2.0

## 7. Références

[1] I. Siegert, "Speaker anonymization solution for public voice-assistant interactions–presentation of a work in progress development," in Proc. 2021 ISCA Symposium on Security and Privacy in Speech Communication, 2021.

[2] T. Desot, F. Portet, and M. Vacher, "Towards end-to-end spoken intent recognition in smart home," in 2019 International Conference on Speech Technology and Human-Computer Dialogue (SpeD). IEEE, 2019.

[3] D. I. Adelani, J. Abbott, G. Neubig, D. D'souza, J. Kreutzer, C. Lignos, C. Palen-Michel, H. Buzaaba, S. Rijhwani, S. Ruder et al., "Masakhaner: Named entity recognition for african languages," Transactions of the Association for Computational Linguistics, 2021.

[4] M. Nguyen and Z. Yu, "Improving named entity recognition in spoken dialog systems by context and speech pattern modeling," 2021.

[5] Ł. Lepak, K. Radzikowski, R. Nowak, and K. J. Piczak, "Generalisation gap of keyword spotters in a cross-speaker low-resource scenario," Sensors, 2021.

[6] G. Lample, A. Conneau, M. Ranzato, L. Denoyer, and H. Jégou, "Word translation without parallel data," in International Conference on Learning Representations, 2018.

[7] S. Y. Feng, V. Gangal, J. Wei, S. Chandar, S. Vosoughi, T. Mitamura, and E. Hovy, "A survey of data augmentation approaches for nlp," in Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, 2021.

[8] A. Anaby-Tavor, B. Carmeli, E. Goldbraich, A. Kantor, G. Kour, S. Shlomov, N. Tepper, and N. Zwerdling, "Do not have enough data? deep learning to the rescue!" in Proceedings of the AAAI Conference on Artificial Intelligence, 2020.

[9] A. Radford, J. W. Kim, T. Xu, G. Brockman, C. McLeavey, and I. Sutskever, "Robust speech recognition via large-scale weak supervision," arXiv preprint arXiv:2212.04356, 2022.

[10] R. Ardila, M. Branson, K. Davis, M. Kohler, J. Meyer, M. Henretty, R. Morais, L. Saunders, F. Tyers, and G. Weber, "Common voice: A massively-multilingual speech corpus," in Proceedings of the Twelfth Language Resources and Evaluation Conference. Marseille, France: European Language Resources Association, 2020.

[11] W.-N. Hsu, B. Bolte, Y.-H. H. Tsai, K. Lakhotia, R. Salakhutdinov, and A. Mohamed, "Hubert: Self-supervised speech representation learning by masked prediction of hidden units," IEEE/ACM Transactions on Audio, Speech, and Language Processing, 2021.

[12] S. Chen, C. Wang, Z. Chen, Y. Wu, S. Liu, Z. Chen, J. Li, N. Kanda, T. Yoshioka, X. Xiao et al., "Wavlm: Large-scale self-supervised pre-training for full stack speech processing," IEEE Journal of Selected Topics in Signal Processing, 2022.

[13] A. Baevski, Y. Zhou, A. Mohamed, and M. Auli, "wav2vec 2.0: A framework for self-supervised learning of speech representations," Advances in Neural Information Processing Systems, 2020.

[14] A. Koenecke, A. Nam, E. Lake, J. Nudell, M. Quartey, Z. Mengesha, C. Toups, J. R. Rickford, D. Jurafsky, and S. Goel, "Racial disparities in automated speech recognition," Proceedings of the National Academy of Sciences, 2020.

[15] A. Hinsvark, N. Delworth, M. Del Rio, Q. McNamara, J. Dong, R. Westerman, M. Huang, J. Palakapilly, J. Drexler, I. Pirkin et al., "Accented speech recognition: A survey," arXiv preprint arXiv:2104.10747, 2021.

[16] S. Galliano, G. Gravier, and L. Chaubard, "The ester 2 evaluation campaign for the rich transcription of french radio broadcasts," in Tenth Annual Conference of the International Speech Communication Association, 2009.

[17] K. Xiao and Z. Qian, "Automatic voice query service for multi-accented mandarin speech," in 2021 IEEE International Conference on Systems, Man, and Cybernetics (SMC). IEEE, 2021.

[18] S. Mdhaffar, J. Duret, T. Parcollet, and Y. Estève, "End-to-end model for named entity recognition from speech without paired training data," in Interspeech 2022, 2022.

[19] A. Caubrière, S. Rosset, Y. Estève, A. Laurent, and E. Morin, "Where are we in named entity recognition from speech?" in Proceedings of the 12th Language Resources and Evaluation Conference, 2020.

[20] S. Merity, C. Xiong, J. Bradbury, and R. Socher, "Pointer sentinel mixture models," in International Conference on Learning Representations, 2017.

[21] R. Anderson, A. Borucki, D. D. Da Silva, D. Eltis, P. Lachance, P. Misevich, and O. Ojo, "Using african names to identify the origins of captives in the transatlantic slave trade: crowd-sourcing and the registers of liberated africans, 1808-1862," History in Africa, 2013.

[22] H. I. Okagbue, A. A. Opanuga, M. O. Adamu, P. O. Ugwoke, E. C. Obasi, and G. A. Eze, "Personal name in igbo culture: a dataset on randomly selected personal names and their statistical analysis," Data in brief, 2017.

[23] A. Conneau, K. Khandelwal, N. Goyal, V. Chaudhary, G. Wenzek, F. Guzmán, E. Grave, M. Ott, L. Zettlemoyer, and V. Stoyanov, "Unsupervised cross-lingual representation learning at scale," in Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics, 2020.

[24] V. Panayotov, G. Chen, D. Povey, and S. Khudanpur, "Librispeech: an asr corpus based on public domain audio books," in 2015 IEEE international conference on acoustics, speech and signal processing (ICASSP). IEEE, 2015.

[25] J. Grosman, "Fine-tuned XLSR-53 large model for speech recognition in English," https://huggingface.co/jonatasgrosman/wav2vec2-large-xlsr-53-english, 2021.

[26] P. Micikevicius, S. Narang, J. Alben, G. Diamos, E. Elsen, D. Garcia, B. Ginsburg, M. Houston, O. Kuchaiev, G. Venkatesh et al., "Mixed precision training," in International Conference on Learning Representations, 2018.

[27] I. Loshchilov and F. Hutter, "Decoupled weight decay regularization," in International Conference on Learning Representations, 2019.

[28] Microsoft, "Real-time speech-to-text," https://speech.microsoft.com/portal/speechtotexttool, 2023, [Online; accessed 1-December-2022].

[29] Google, "Speech-to-text," https://cloud.google.com/speech-to-text/, 2023, [Online; accessed 1-December-2022].

[30] Amazon, "Amazon transcribe," https://aws.amazon.com/transcribe/, 2023, [Online; accessed 1-December-2022].

[31] D. I. Adelani, G. Neubig, S. Ruder, S. Rijhwani, M. Beukman, C. Palen-Michel, C. Lignos, J. O. Alabi, S. H. Muhammad, P. Nabende, C. M. B. Dione, A. Bukula, R. Mabuya, B. F. P. Dossou, B. K. Sibanda, H. Buzaaba, J. Mukiibi, G. Kalipe, D. Mbaye, A. Taylor, F. Kabore, C. C. Emezue, A. Aremu, P. Ogayo, C. W. Gitau, E. Munkoh-Buabeng, V. M. Koagne, A. A. Tapo, T. Macucwa, V. Marivate, E. Mboning, T. R. Gwadabe, T. P. Adewumi, O. Ahia, J. Nakatumba-Nabende, N. L. Mokono, I. M. Ezeani, C. I. Chukwuneke, M. Adeyemi, G. Hacheme, I. Abdulmumin, O. Ogundepo, O. Yousuf, T. M. Ngoli, and D. Klakow, "Masakhaner 2.0: Africa-centric transfer learning for named entity recognition," ArXiv, 2022.

[32] A. Gulati, J. Qin, C.-C. Chiu, N. Parmar, Y. Zhang, J. Yu, W. Han, S. Wang, Z. Zhang, Y. Wu et al., "Conformer: Convolution-augmented transformer for speech recognition," 2020.

[33] J. J. Godfrey, E. C. Holliman, and J. McDaniel, "Switchboard: Telephone speech corpus for research and development," in Acoustics, Speech, and Signal Processing, IEEE International Conference on. IEEE Computer Society, 1992.
