> Machine translation (fr) of "Building a Luganda Text-to-Speech Model From Crowdsourced Data" by Sulaiman Kagumire, Andrew Katumba, Joyce Nakatumba-Nabende, John Quinn, https://arxiv.org/abs/2405.10211, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Construire un modèle de synthèse vocale de texte en luganda à partir de données issues d'une collecte participative

Sulaiman Kagumire, Andrew Katumba, Joyce Nakatumba-Nabende, John Quinn

**Affiliations**  
Sulaiman Kagumire & Andrew Katumba  
Department of Electrical and Computer Engineering  
Makerere University  
Kampala, Uganda  
,   
Joyce Nakatumba-Nabende  
Department of Computer Science  
Makerere University  
Kampala, Uganda  
  
John Quinn  
Sunbird AI  
Kampala, Uganda  


## Résumé

Le développement de la synthèse vocale (TTS) pour les langues africaines comme le luganda est encore limité, principalement en raison de la rareté des enregistrements de haute qualité, à voix unique, essentiels pour l'entraînement des modèles TTS. Les travaux antérieurs se sont concentrés sur l'utilisation des enregistrements de collecte participative Common Voice en luganda, provenant de plusieurs locutrices âgées de 20 à 49 ans. Bien que la parole générée soit intelligible, elle est encore de qualité inférieure à celle de leur modèle entraîné sur des enregistrements de qualité studio. Cela est dû à l'insuffisance des méthodes de prétraitement des données appliquées pour améliorer la qualité des enregistrements de Common Voice. En outre, la convergence de la parole est plus difficile à réaliser en raison des différentes intonations de plusieurs locuteurs, ainsi que du bruit de fond dans les échantillons d'entraînement. Dans cet article, nous montrons que la qualité du TTS Luganda de Common Voice peut s'améliorer en s'entraînant sur plusieurs locuteurs à intonation proche en plus du prétraitement supplémentaire des données d'entraînement. Plus précisément, nous avons sélectionné six locuteurs féminins avec une intonation proche déterminée en écoutant subjectivement et en comparant leurs enregistrements vocaux. En plus de couper les parties silencieuses au début et à la fin des enregistrements, nous avons appliqué un modèle d'amélioration de la parole pré-entraîné pour réduire le bruit de fond et améliorer la qualité audio. Nous avons également utilisé un modèle d'estimation pré-entraîné, non intrusif et auto-supervisé du score moyen d'opinion (MOS) pour filtrer les enregistrements avec un MOS estimé supérieur à 3,5, ce qui indique une qualité perçue élevée. Les évaluations subjectives MOS de neuf locuteurs natifs de Luganda démontrent que notre modèle TTS obtient un MOS significativement meilleur de 3,55 par rapport aux 2,5 MOS rapportés du modèle existant. De plus, pour une comparaison équitable, notre modèle entraîné sur six locuteurs surpasse les modèles entraînés sur un seul locuteur (3,13 MOS) ou deux locuteurs (3,22 MOS). Cela montre l'efficacité de la compensation du manque de données d'un seul locuteur par des données de plusieurs locuteurs à intonation proche pour améliorer la qualité du TTS.

## Mots-clés

Synthèse vocale de texte, collecte participative, luganda, parole, texte, locuteurs multiples

## 1 Introduction

La technologie de synthèse vocale a considérablement progressé ces dernières années avec les modèles de réseaux de neurones profonds, permettant des applications réussies telles que les assistants virtuels basés sur la parole. Bien que ces avancées soient évidentes dans les langues populaires telles que l'anglais, le français et l'espagnol, de nombreuses langues africaines peu dotées en ressources sont encore largement à la traîne. Notamment, les principales plateformes de synthèse vocale de texte (TTS) comme Polly d'Amazon, NaturalReader, Voice Dream Reader, Speechify, et la reconnaissance et synthèse vocales de Google, n'ont pas encore inclus la prise en charge de diverses langues africaines. La disparité provient du fait que les modèles de synthèse vocale de texte déployés sur de telles plateformes nécessitent un nombre relativement important d'enregistrements de haute qualité avec des transcriptions textuelles provenant d'un seul locuteur professionnel pour générer un son naturel Ogayo et al. (2022). Pour de nombreuses langues africaines peu dotées en ressources comme le luganda, non seulement ce type de données est difficile à collecter, mais les existantes sont souvent propriétaires, ce qui limite leur accessibilité pour le développement TTS. Le luganda est une langue bantoue parlée par plus de 20 millions de personnes dans le monde et par plus de 16,7 % de la population ougandaise Babirye et al., 2022. Malgré le fait d’avoir un nombre relativement élevé de locuteurs, la langue est arguablement négligée dans le développement des systèmes TTS actuels en raison du manque de corpus TTS de haute qualité à locuteur unique.

Pour réduire la dépendance aux ensembles de données de locuteurs uniques dans les contextes à ressources limitées, des études antérieures Latorre et al. (2019) ; Luong et al. (2019) ont montré que l'entraînement de modèles TTS sur un mélange de plusieurs locuteurs disponibles peut générer une parole synthétique de meilleure qualité et stabilité qu'un modèle dépendant du locuteur. Un travail récent d'Owomugisha et al. (2023) a développé un modèle de synthèse vocale de texte en luganda[1] à partir d'enregistrements en luganda de Common Voice, collectés de manière participative, provenant de plusieurs locutrices âgées de 20 à 49 ans. Malgré l'intelligibilité acceptable de leur modèle, celui-ci est de qualité inférieure par rapport à leur modèle entraîné sur des enregistrements en studio à locuteur unique[2]. De plus, la convergence de la parole était plus difficile à atteindre avec Common Voice en raison des intonations variables de plusieurs locuteurs, ainsi que de l'existence de bruit de fond dans les données d'entraînement car Common Voice est principalement collecté pour la reconnaissance automatique de la parole (ASR), plutôt que pour la génération de la parole Ardila et al. (2019). Il est donc nécessaire d'améliorer les modèles de synthèse vocale de texte entraînés sur le jeu de données Luganda de Common Voice, constitué par production participative.

Dans cet article, nous présentons un modèle amélioré de synthèse vocale en luganda entraîné sur l'enregistrement Common Voice de six locuteurs féminins avec une intonation proche qui est déterminée par l'écoute et la comparaison des voix. Cette approche améliore la convergence de la parole pendant la synthèse, offrant une amélioration notable par rapport au modèle existant où les voix d'entraînement individuelles sont assez diverses. En plus de couper les parties silencieuses du début et de la fin de chaque enregistrement, une technique adoptée par le modèle existant, nous décrivons des étapes supplémentaires de prétraitement des données pour améliorer la qualité des données vocales et textuelles d'entraînement. Ces mesures permettent non seulement d'affiner la qualité des données vocales d'entraînement, mais aussi d'améliorer la qualité de la parole générée. En affinant un modèle TTS anglais pré-entraîné et de bout en bout sur les enregistrements de Common Voice, notre modèle atteint un niveau de naturalité de la parole qui surpasse celui du modèle existant. En outre, nous comparons également les performances du modèle entraîné sur six locuteurs féminins à des modèles entraînés sur un seul locuteur ou deux locuteurs. Les résultats de l'évaluation montrent que l'entraînement sur un jeu de données plus étendu et plus divers produit une parole plus naturelle que ceux entraînés sur une seule locutrice ou moins de locutrices.

En incorporant des données vocales provenant de plusieurs locuteurs avec une intonation proche, notre modèle est devenu plus robuste face aux défis communs de la synthèse vocale tels que les styles de prononciation variés et les phrases mal étiquetées. Le modèle a capturé une gamme plus large de nuances de la parole, telles que des variations subtiles de hauteur, de ton et d'émotion, qui sont des caractéristiques de la parole naturelle. De plus, en exposant le modèle à une gamme de motifs phonétiques et prosodiques dans une plage d'intonation contrôlée, sa capacité à généraliser et à reproduire avec précision les sons de la parole pour des entrées de texte non vues a été significativement améliorée.

Dans la section 2, nous discutons des travaux connexes qui utilisent des données issues d'une collecte participative pour la synthèse vocale de texte en luganda. La section 3 décrit la méthodologie, y compris les données et les techniques de prétraitement. La section 4 présente les expériences et les résultats d'évaluation subjective de notre modèle. La section 5 conclut le document.

## 2 Travaux connexes

Il existe des travaux antérieurs visant à construire des modèles de synthèse vocale de texte en utilisant des données ASR issues d'une collecte participative comme alternative aux jeux de données de qualité studio. En exploitant le jeu de données Common Voice English, un modèle multi-locuteurs GlowTTS Ogun et al. (2023) a été entraîné sur des enregistrements sélectionnés automatiquement à l'aide d'un estimateur de score d'opinion moyen (MOS) non intrusif, WVMOS[3]. Leur approche améliore la qualité globale des énoncés générés de 1,26 point MOS par rapport à l'entraînement sur tous les échantillons et de 0,35 point MOS par rapport à l'entraînement sur le jeu de données LibriTTS[4].

Dans leur récent travail Owomugisha et al. (2023), Sunbird AI[5] a présenté un modèle basé sur Tacotron2 affiné sur 15 000 enregistrements Common Voice en luganda provenant de locutrices âgées de 20 à 49 ans. Ils ont utilisé la détection de l'activité vocale[6] pour supprimer les parties silencieuses au début et à la fin de chaque enregistrement de parole. Bien que la parole générée par leur modèle soit suffisamment intelligible pour être utilisable dans certaines applications pratiques, elle est de moindre qualité en raison de l'existence de bruit de fond dans les données d'entraînement. Le modèle a appris que le bruit est une partie intrinsèque des signaux de parole qu'il doit générer. En conséquence, la sortie du modèle inclut un bruit similaire, abaissant la qualité globale de la parole générée.

## 3 Méthodologie

## 3.1 Données

Dans ce travail, nous avons utilisé les données de parole monolingues gratuites et crowdsourcées en luganda (version 12.0) obtenues à partir de la plateforme Mozilla Common Voice[7]. Les données contiennent des enregistrements audio mp3 qui sont votés positivement ou négativement par des volontaires selon une liste de critères[8]. Les énoncés avec plus de deux votes positifs sont marqués comme validés, sinon, ils sont marqués comme invalidés. Les données sont fournies avec un fichier CSV qui contient des informations importantes sur les fichiers audio, y compris la transcription textuelle de l'énoncé de chaque locuteur, le nom / chemin de l'énoncé, le sexe et l'âge de l'orateur. Au cours de toutes les expériences, nous n’avons pris en compte que les énoncés validés de locuteurs féminins.

## 3.2 Sélection des locutrices

Parmi les 20 locutrices les plus actives, nous avons identifié six voix de locutrices dont l'intonation correspondait étroitement (la montée et la descente d'une voix en parlant). Nous avons déterminé les locutrices dont les voix étaient très similaires en écoutant et en comparant l'intonation de leurs enregistrements respectifs. Cette similarité était essentielle pour garantir que la parole synthétisée sonne naturellement et de manière cohérente, car elle minimise la variabilité qui apparaît lors de la combinaison de données de parole provenant de plusieurs locuteurs.

Pour évaluer l'impact de l'utilisation de plusieurs locuteurs par rapport à un seul locuteur ou à un plus petit groupe de locuteurs, nous avons entraîné le modèle en utilisant les données de la femme ayant le plus contribué, puis séparément avec les données des deux femmes ayant le plus contribué parmi les six locuteurs sélectionnés. Le tableau 1 fournit les détails statistiques pour les six locuteurs, ainsi que pour le locuteur unique et les deux locuteurs.

Tableau 1 : Statistiques des six locuteurs, d'un locuteur et de deux locuteurs

p03-01.png

## 3.3 Prétraitement des données

## 3.3.1 Amélioration de la qualité audio

Un problème majeur avec les données vocales de Common Voice est l'existence d'échantillons audio déformés ou bruyants. La présence de clics de souris, de bruit basse fréquence, de locuteurs en arrière-plan et de musique, entre autres, peut être observée. En outre, des silences au début et à la fin de plusieurs énoncés peuvent être remarqués, ce qui provoque un désalignement entre le texte et l'audio qui dégrade la qualité de la synthèse vocale de texte.

Pour éliminer le silence au début et à la fin des enregistrements, nous avons utilisé la détection d'activité vocale (VAD) WebRTC[9] qui a été employée dans les travaux antérieurs de Sunbird AI. Tout d'abord, chaque fichier wav est lu, et son contenu audio est traité en trames d'une durée de 30 millisecondes à l'aide d'un algorithme VAD fourni par la bibliothèque webrtcvad[10]. L'algorithme VAD identifie les segments de l'audio contenant la parole. Une fois que les segments de parole sont détectés, ils sont collectés et concaténés pour former des segments de parole continus. Ces segments de parole sont ensuite enregistrés en tant que nouveaux fichiers WAV dans un répertoire désigné. De plus, tout segment de parole plus court que 1 seconde est considéré comme problématique et marqué pour un examen ultérieur. Ce processus filtre efficacement les parties silencieuses des fichiers audio, ne conservant que les segments contenant de la parole.

De plus, pour améliorer la qualité des audios découpés, nous avons appliqué un modèle de renforcement de la parole pré-entraîné[11] qui fonctionne directement sur les données audio brutes pour débruiter et améliorer la qualité audio. Le modèle est basé sur une architecture codeur-décodeur avec des sauts de connexions Defossez et al. (2020). Il est optimisé sur les domaines du temps et de la fréquence, en utilisant de multiples fonctions de perte telles que la fonction de perte de régression (perte L1), complétée par un spectrogramme de perte de domaine (Yamamoto et al., 2020; 2019). Les preuves empiriques montrent qu'il est capable de supprimer divers types de bruits de fond, y compris les bruits stationnaires et non stationnaires, ainsi que la réverbération de la pièce Defossez et al. (2020).

De plus, pour garantir l'inclusion uniquement d'échantillons audio d'entraînement de bonne qualité, nous avons pris en compte une mesure objective absolue de la qualité de la parole basée sur la prédiction directe du score MOS par un modèle wave2vec2.0 affiné (WV-MOS) Andreev et al. (2022). WV-MOS est signalé pour avoir une meilleure corrélation au niveau du système avec des mesures subjectives de la qualité que les autres mesures objectives telles que l'évaluation perceptive de la qualité de la parole (PESQ) Rix et al. (2001) et Short-Time Objective Intelligibility (STOI) Taal et al. (2010). Nous avons sélectionné des enregistrements débruités présentant un score MOS estimé supérieur à 3,5 selon WV-MOS[12].

## 3.3.2 Prétraitement de texte

Nous avons éliminé toutes les transcriptions contenant moins de trois mots, ainsi que leurs échantillons audio correspondants. Nous avons également remplacé les caractères spéciaux par des représentations standard compatibles avec l'entrée TTS. Par exemple, le caractère ŋ en Luganda a été remplacé par les caractères ng comme le montre le Tableau 2. De plus, les ponctuations mal écrites ont également été remplacées par des symboles de ponctuation standard. Par exemple: deux ou trois arrêts complets ont été trouvés au milieu ou à la fin de la phrase, et ceux-ci ont été remplacés par un arrêt complet.

Tableau 2: Exemple de phrase prétraitée avec le caractère ŋ dans la phrase originale remplacé par les caractères ng dans la nouvelle phrase

p04-01.png

## 3.4 Modèle

Pour ce travail, nous avons affiné un modèle TTS Variational Autoencoder with Adversarial Learning (VITS) de Kim et al. (2021) pré-entraîné sur LJ Speech, un jeu de données anglais à un seul locuteur d’Ito & Johnson (2017). VITS est un modèle de synthèse vocale de bout en bout qui prédit une forme d'onde vocale conditionnée par une séquence textuelle d'entrée. Il s'agit d'un autoencodeur variationnel conditionnel (VAE) Kingma & Welling (2013) composé d'un encodeur postérieur, d'un décodeur et d'un encodeur conditionnel antérieur.

VITS est entraîné de bout en bout avec une combinaison de pertes dérivées de la limite inférieure variationnelle et de l'entraînement adversatif. Pour améliorer l'expressivité du modèle, des flux de normalisation sont appliqués à la distribution a priori conditionnelle. Au cours de l'inférence, les codages de texte sont suréchantillonnés en fonction du module de prédiction de la durée, puis convertis en forme d'onde à l'aide d'une cascade du module de flux et du décodeur HiFi-GAN. L'approche de bout en bout de VITS combine l'encodeur GlowTTS de Kim et al. (2020) et le vocodeur HiFiGAN de Kong et al. (2020), ce qui a simplifié notre pipeline d'entraînement de synthèse vocale, le rendant plus rationalisé et plus facile à mettre en œuvre.

## 3.5 Évaluation

Pour évaluer les performances de notre modèle entraîné sur six locuteurs, nous avons réalisé des tests de score d'opinion moyen (MOS). Ces tests consistaient à synthétiser des échantillons audio en utilisant chaque modèle et à évaluer ensuite leur naturel perçu sur une échelle de 5 points. Nous avons généré 100 échantillons audio à partir du modèle et les avons présentés à 10 locuteurs natifs de Luganda, qui ont été chargés d'évaluer le caractère naturel de la parole synthétisée.

Le MOS est calculé comme suit:

p05-01.png

Où :

MOS : score d'opinion moyen.

∑ scores : Somme des scores individuels fournis par tous les évaluateurs.

N : Nombre total de scores individuels fournis par tous les évaluateurs.

## 4 Expériences et résultats

Des expériences d'entraînement de modèles ont été réalisées à l'aide de la bibliothèque Coqui TTS[13]. Pour toutes les expériences, nous avons affiné un modèle VITS anglais fourni par Coqui. Tous les modèles ont été entraînés sur un seul GPU NVIDIA GeForce GTX 1080 Ti pendant 1 000 000 étapes à un taux d'apprentissage de 0,001 et une taille de lot de 16. L'optimiseur AdamW a été utilisé pour mettre à jour les paramètres du modèle avec une décroissance de pondération de 0,01. L'ensemble de données a été divisé en un ensemble d'entraînement de 90 % et un ensemble de validation de 10 %. Les meilleurs paramètres d'entraînement qui se sont avérés donner la meilleure performance de synthèse possible sur les données Common Voice sont présentés dans le Tableau 3. Ceux-ci ont subi quelques contrôles de qualité, notamment l'examen du niveau de bruit des clips en vérifiant les spectrogrammes ainsi que la recherche de paramètres de traitement audio appropriés. Nous avons également réduit la fréquence d'échantillonnage à 22,05 kHz pour accélérer le chargement des données et par conséquent accélérer l'entraînement du modèle.

Tableau 3: Hyperparamètres ajustés pour adapter le modèle VITS pré-entraîné à Common Voice

p05-03.png

Les résultats de l'évaluation MOS de notre modèle par dix locuteurs natifs du luganda sont présentés dans le Tableau 4. Nous comparons nos résultats aux résultats du modèle MOS existant tels que rapportés dans leur article Owomugisha et al (2023). Ils ont effectué un ajustement fin d'un modèle Tacotron2 sur le corpus Luganda Common Voice de locutrices âgées de 20 à 49 ans. Bien que le modèle existant ait été entraîné sur une gamme plus large de locuteurs, notre modèle a obtenu un score de qualité plus élevé. Nos résultats soulignent l'importance non seulement de la quantité, mais aussi de la sélection des locuteurs avec une intonation proche. Notre approche s'est concentrée sur la sélection de locuteurs dont les intonations étaient étroitement alignées, ce qui s'est avéré plus efficace pour maintenir une voix de synthèse plus cohérente que la sélection plus large basée sur l'âge utilisée dans le modèle Tacotron2. De plus, la qualité de notre modèle est influencée par les étapes de prétraitement des données prises pour nettoyer les enregistrements de parole d'entraînement. En réduisant le bruit de fond et en sélectionnant l'enregistrement avec un MOS estimé supérieur à 3,5, nous nous assurons que le modèle apprend à partir d'échantillons de parole de meilleure qualité que de couper uniquement les parties silencieuses, ce qui permet des échantillons déformés dans les données d'entraînement. Cette approche permet à notre modèle de se concentrer plus efficacement sur l'apprentissage des caractéristiques de la parole elle-même, ce qui entraîne un discours synthétisé plus naturel.

Tableau 4: Comparaison MOS de notre modèle VITS entraîné sur six locuteurs féminins de Luganda au modèle Tacotron2 existant

p06-01.png

## 4.1 Comparaison par nombre de locuteurs

Nous avons également entraîné deux modèles sur un seul locuteur et deux locuteurs ayant le plus grand nombre d'échantillons parmi les six locuteurs. Comme le montre le tableau 5, nous comparons leurs performances à notre modèle entraîné sur l'ensemble des six locuteurs, qui obtient de meilleurs résultats. Nous avons également remarqué que le modèle entraîné sur deux locuteurs d'intonation proche a également obtenu de meilleurs résultats que celui entraîné sur un seul locuteur. Nos résultats mettent en évidence l'impact significatif de l'utilisation de plusieurs locuteurs par rapport à un seul locuteur ou à un nombre réduit de locuteurs. L’amélioration observée en termes de naturalité avec plusieurs locuteurs peut être attribuée aux avantages de l’entraînement sur un ensemble de données plus vaste et plus diversifié. Les améliorations incrémentales de MOS d'un à deux locuteurs, puis à six locuteurs, suggèrent que même si une petite augmentation de la diversité des locuteurs peut améliorer la qualité de la parole, des ensembles de données plus importants et plus diversifiés offrent des améliorations plus significatives. En intégrant des données de parole de nombreux locuteurs avec une intonation proche, le modèle est devenu plus robuste face aux défis courants de la synthèse de la parole tels que les styles de prononciation variés et les phrases incorrectement étiquetées. Cela signifie que l'entraînement sur plusieurs locuteurs d'intonation proche compense le manque de données provenant d'un seul locuteur, un défi commun pour les langues sous-représentées dans la recherche en synthèse vocale. L'éventail plus large d'échantillons de parole des locuteurs fournit au modèle une compréhension complète des nuances phonétiques et prosodiques de la langue, ce qui lui permet de mieux généraliser à de nouvelles entrées et de maintenir une qualité de voix plus cohérente pendant la synthèse.

Tableau 5 : Comparaison MOS selon le nombre de locuteurs différents

p06-02.png

## 5 Conclusion et travaux futurs

Dans cet article, nous avons présenté un modèle de synthèse vocale de texte en luganda entraîné à partir de données de Common Voice issues d'une collecte participative, provenant de plusieurs locuteurs dont l'intonation correspondait étroitement, déterminée en écoutant et en comparant leurs voix. De plus, nous avons présenté des techniques de prétraitement visant à réduire le bruit des données vocales et textuelles de Luganda Common Voice, cruciales pour un entraînement TTS efficace. Les résultats des évaluations MOS montrent que notre modèle (3,55 MOS) entraîné sur six locuteurs d'intonation similaire peut produire une meilleure qualité que le modèle existant (2,50 MOS) qui a été entraîné sur plusieurs locuteurs en fonction de la tranche d'âge. Nos résultats montrent que, en sélectionnant soigneusement plusieurs locuteurs ayant des intonations proches, le modèle peut générer une voix plus cohérente et de meilleure qualité lors de la synthèse que l'apprentissage sur des locuteurs ayant des intonations différentes malgré le fait qu'ils proviennent d'une certaine tranche d'âge. En outre, nos résultats soulignent l'importance de l'entraînement sur un ensemble de données diversifié et multi-parleurs, car il produit systématiquement des résultats de meilleure qualité par rapport aux modèles entraînés sur un seul locuteur ou moins de locuteurs. Nous montrons que cela est vrai pour notre modèle entraîné sur six locuteurs et pour des modèles entraînés sur un seul locuteur et deux locuteurs. Les travaux futurs se concentreront sur l'application de notre méthodologie pour construire des modèles à partir des données Common Voice d'autres langues africaines peu dotées en ressources.

## Notes

1 https://huggingface.co/Sunbird/sunbird-lug-tts-commonvoice-female

2 https://huggingface.co/Sunbird/sunbird-lug-tts

3 https://github.com/AndreevP/wvmos

4 https://openslr.org/60/

5 https://sunbird.ai/

6 https://github.com/wiseman/py-webrtcvad/blob/master/example.py

7 https://commonvoice.mozilla.org/en

8 https://commonvoice.mozilla.org/en/guidelines

9 https://github.com/wiseman/py-webrtcvad/blob/master/example.py

10 https://github.com/wiseman/py-webrtcvad

11 https://github.com/facebookresearch/denoiser

12 https://github.com/AndreevP/wvmos

13 https://github.com/coqui-ai/TTS

## Références

Pavel Andreev, Aibek Alanov, Oleg Ivanov, and Dmitry Vetrov. Hifi++: a unified framework for neural vocoding, bandwidth extension and speech enhancement. arXiv e-prints, pp. arXiv–2203, 2022.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Henretty, Michael Kohler, Josh Meyer, Reuben Morais, Lindsay Saunders, Francis M Tyers, and Gregor Weber. Common voice: A massively-multilingual speech corpus. arXiv preprint arXiv:1912.06670, 2019.

Claire Babirye, Joyce Nakatumba-Nabende, Andrew Katumba, Ronald Ogwang, Jeremy Tusubira Francis, Jonathan Mukiibi, Medadi Ssentanda, Lilian D Wanzare, and Davis David. Building text and speech datasets for low resourced languages: A case of languages in east africa. 2022.

Alexandre Defossez, Gabriel Synnaeve, and Yossi Adi. Real time speech enhancement in the waveform domain. arXiv preprint arXiv:2006.12847, 2020.

Keith Ito and Linda Johnson. The lj speech dataset. https://keithito.com/LJ-Speech-Dataset/, 2017.

Jaehyeon Kim, Sungwon Kim, Jungil Kong, and Sungroh Yoon. Glow-tts: A generative flow for text-to-speech via monotonic alignment search. Advances in Neural Information Processing Systems, 33:8067–8077, 2020.

Jaehyeon Kim, Jungil Kong, and Juhee Son. Conditional variational autoencoder with adversarial learning for end-to-end text-to-speech. In International Conference on Machine Learning, pp. 5530–5540. PMLR, 2021.

Diederik P Kingma and Max Welling. Auto-encoding variational bayes. arXiv preprint arXiv:1312.6114, 2013.

Jungil Kong, Jaehyeon Kim, and Jaekyoung Bae. Hifi-gan: Generative adversarial networks for efficient and high fidelity speech synthesis. Advances in Neural Information Processing Systems, 33:17022–17033, 2020.

Javier Latorre, Jakub Lachowicz, Jaime Lorenzo-Trueba, Thomas Merritt, Thomas Drugman, Srikanth Ronanki, and Viacheslav Klimkov. Effect of data reduction on sequence-to-sequence neural tts. In ICASSP 2019-2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 7075–7079. IEEE, 2019.

Hieu-Thi Luong, Xin Wang, Junichi Yamagishi, and Nobuyuki Nishizawa. Training multi-speaker neural text-to-speech systems using speaker-imbalanced speech corpora. arXiv preprint arXiv:1904.00771, 2019.

Perez Ogayo, Graham Neubig, and Alan W Black. Building TTS systems for low resource languages under resource constraints. In Proc. 1st Workshop on Speech for Social Good (S4SG), 2022.

Sewade Ogun, Vincent Colotte, and Emmanuel Vincent. Can we use common voice to train a multi-speaker tts system? In 2022 IEEE Spoken Language Technology Workshop (SLT), pp. 900–905. IEEE, 2023.

Isaac Owomugisha, Benjamin Akera, Ernest Tonny Mwebaze, and John Quinn. Multilingual model and data resources for text-to-speech in ugandan languages. In 4th Workshop on African Natural Language Processing, 2023.

Antony W Rix, John G Beerends, Michael P Hollier, and Andries P Hekstra. Perceptual evaluation of speech quality (pesq)-a new method for speech quality assessment of telephone networks and codecs. In 2001 IEEE international conference on acoustics, speech, and signal processing. Proceedings (Cat. No. 01CH37221), volume 2, pp. 749–752. IEEE, 2001.

Cees H Taal, Richard C Hendriks, Richard Heusdens, and Jesper Jensen. A short-time objective intelligibility measure for time-frequency weighted noisy speech. In 2010 IEEE international conference on acoustics, speech and signal processing, pp. 4214–4217. IEEE, 2010.

Ryuichi Yamamoto, Eunwoo Song, and Jae-Min Kim. Probability density distillation with generative adversarial networks for high-quality parallel waveform generation. arXiv preprint arXiv:1904.04472, 2019.

Ryuichi Yamamoto, Eunwoo Song, and Jae-Min Kim. Parallel wavegan: A fast waveform generation model based on generative adversarial networks with multi-resolution spectrogram. In ICASSP 2020-2020 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 6199–6203. IEEE, 2020.
