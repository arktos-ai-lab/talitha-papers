> Machine translation (fr) of "AfriVox: Probing Multilingual and Accent Robustness of Speech LLMs" by Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka, https://aclanthology.org/2026.eacl-long.122/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AfriVox : Exploration de la robustesse multilingue et accentuelle des LLMs de parole

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka

**Affiliations**  
Busayo Awobade1,9, Mardhiyah Sanni1,7,9, Tassallah Abdullahi2,9, Chibuzor Okocha3,9,  
Kelechi Ezema4,9, Devendra Deepak Kayande5,9, Lukman E. Ismaila6,9, Tobi Olatunji 1,8,9,  
Gloria Ashiya Katuka9  
1Intron, 2Brown University, 3University of Florida, 4University of Colorado Boulder,  
5IIIT Allahabad, 6John Hopkins University,  
7University of Edinburgh, 8Georgia Tech, 9BioRAMP.  
, 

## Résumé

Les récentes avancées dans les grands modèles de langage (LLMs) multimodaux et natifs de la parole ont permis d'obtenir des capacités impressionnantes en reconnaissance automatique de la parole, traduction, compréhension et systèmes de questions-réponses pour les langues bien dotées. Cependant, les langues africaines et les accents non natifs de français ou d'anglais restent dramatiquement sous-représentés dans les bancs d'essai, limitant la compréhension et l'applicabilité des principaux LLMs pour des millions d'utilisateurs francophones et anglophones dans des contextes peu dotés. Nous présentons AfriVox, un banc d'essai open source (incluant de nouveaux jeux de données spécifiques au domaine et non scriptés) couvrant 20 langues africaines, le français avec accent africain, l'arabe et 100+ accents anglais africains, contrastant les principaux LLMs multimodaux de la parole avec les modèles traditionnels unimodaux de transcription automatique de la parole (ASR) et de traduction (AST). Notre analyse révèle une variation significative de la couverture linguistique, des gains de performance de traduction LLM surprenants (par exemple Gemini), des problèmes de robustesse avec la parole non scriptée et des disparités de performance substantielles pour les langues africaines prises en charge. Nous présentons les forces, les limites et la prise en charge linguistique de chaque modèle, et effectuons le premier réglage fin ciblé d'un LLM de parole moderne (Qwen2.5-Omni) pour trois langues nigérianes, dépassant l'état de l'art, et réalisant jusqu'à 54% de réduction relative des WER et des gains BLEU significatifs, offrant des conseils pratiques aux développeurs cherchant à servir les utilisateurs de la langue locale.

## 1 Introduction

L'impact transformateur des LLMs dans la technologie mondiale—en particulier les LLMs dotés de capacités vocales et multimodaux—a ouvert de nouvelles frontières pour l'interaction homme-machine (AlSaad et al., 2024). Les récentes avancées majeures, telles que GPT-4o d'OpenAI (Hurst et al., 2024), Google Gemini (Google DeepMind, 2024) et SeamlessM4T de Meta (Barrault et al., 2023), ont permis le développement d'applications vocales qui promettent de rendre l'information et les services plus accessibles, en particulier dans les régions où la littératie textuelle et la maîtrise des langues bien dotées peuvent être des facteurs limitants (Peng et al., 2025).

À travers l'Afrique, les systèmes alimentés par des LLM sont déjà déployés dans des secteurs comme la santé, l'agriculture et l'inclusion financière, fonctionnant dans de grandes langues via des interfaces textuelles (Olatunji et al., 2023; Nazi et Peng, 2024; Al-Garadi et al., 2025). Cependant, comme les LLM nativement vocaux et multilingues se sont rapidement améliorés (Bai et al., 2024; Google DeepMind, 2024), les implémenteurs de technologies à travers l'Afrique sont désireux de passer à des interfaces pilotées par la parole plus naturelles, pertinentes et intuitives qui reflètent véritablement les préférences linguistiques et la diversité linguistique des utilisateurs (Sanni et al., 2025).

Malgré cette demande, aucun banc d'essai complet n'existe pour évaluer systématiquement les LLMs modernes de parole sur les langues africaines et les accents (Adelani et al., 2025; Ojo et al., 2025). Les bancs d'essai existants tels que MLS, mSTEB, NaijaVoices et ML-SUPERB 2.0 incluent une couverture très limitée des langues africaines et manquent de parole non scriptée, spécifique au domaine, réelle et récente, surtout pour les architectures émergentes de LLMs (Pratap et al., 2020a; Beyene et al., 2025; Emezue et al., 2025; Shi et al., 2024). La plupart des affirmations de performance sont basées sur les langues bien dotées, fournissant peu de conseils exploitables aux équipes technologiques africaines qui décident de faire confiance aux LLMs pour un déploiement local (Reid et al., 2021).

Pour combler cette lacune, nous introduisons AfriVox, une suite de bancs d'essai unifiés qui agrège et étend plusieurs jeux de données de parole africaines et publie deux nouveaux jeux de données sous une licence CC-BY-NC-SA, à savoir (1) Afrispeech-Parliamentary–parole parlementaire de 4 pays, et (2) Afrivox-Medical–conversations axées sur la santé dans 20 langues africaines. En outre, nous menons la première évaluation systématique et reproductible des LLM de la parole de pointe et des modèles unimodaux dans 20 langues et plus de 100 accents anglais, français et arabes.

Nous utilisons AfriVox pour répondre à deux questions critiques pour les implémenteurs : (1) Quels modèles de langage de parole (LLM) supportent de manière fiable certaines langues africaines et (2) Comment les principaux modèles de langage multimodaux (LLM) se comparent-ils aux modèles traditionnels de pointe ASR/AST pour comprendre la parole africaine réaliste ? Les implémenteurs devraient-ils passer des modèles ASR unimodaux aux LLM? De plus, nous fournissons une analyse détaillée des erreurs et des conseils pratiques, y compris des expériences d'ajustement fin avec Qwen2.5-Omni sur les principales langues nigérianes en utilisant uniquement une quantité modérée de données.

## 2 Travaux connexes

Les dernières années ont vu des progrès remarquables dans la parole et les grands modèles de langage multimodaux (LLM) (Yu et al.), portés par des avancées dans l'apprentissage auto-supervisé, les lois d'échelle et les techniques d'apprentissage par renforcement (Ghosh et al., 2024). Cependant, ces améliorations ont disproportionnellement profité aux langues bien dotées, les langues africaines étant encore sous-représentées dans l'entraînement et l'évaluation des modèles (Adelani et al., 2025; Ojo et al., 2025).

Bancs d'essai de la parole multilingue : Les bancs d'essai tels que MLS (Multilingual LibriSpeech) (Pratap et al., 2020a), mSTEB (Beyene et al., 2025) et ML-SUPERB 2.0 (Shi et al., 2024) ont fourni de précieuses ressources d'évaluation, mais offrent une couverture limitée des langues africaines, et leurs données sont principalement de la parole lue ou de nature synthétique. ML-SUPERB 2.0 et mSTEB en particulier ont amélioré la rigueur de l'évaluation multilingue, mais ils ne couvrent qu'un petit nombre de langues africaines et manquent de représentation des divers accents et des domaines conversationnels du monde réel (Pratap et al., 2020a). Notre banc d'essai, AfriVox, comble ces lacunes en incluant (a) un ensemble plus large et plus granulaire de langues africaines et d'accents, (b) des audios spécifiques au domaine, du monde réel (par exemple, des sessions parlementaires, des dialogues de santé), et (c) une évaluation explicite à la fois des LLMs unimodaux et des LLM multimodaux à l'état de l'art.

LLM de la parole et multimodaux : des modèles unimodaux à grande échelle tels que Whisper (Radford et al., 2023a), MMS (Denisov et Vu, 2024), et Parakeet (Galvez et al., 2024) ont démontré des performances robustes en reconnaissance automatique de la parole dans des contextes riches en ressources, mais leur fiabilité dans les tâches liées aux langues africaines reste largement anecdotique (Ojo et al., 2025). Les modèles multimodaux récents, notamment Google AudioPaLM (Rubenstein et al., 2023), Meta SeamlessM4T (Barrault et al., 2023), Qwen-Audio (Chu et al., 2024) et Gemini (Google DeepMind, 2024), promettent d'unifier les tâches de parole, de texte et de traduction, mais ils n'ont pas encore été systématiquement évalués sur les données africaines (Adelani et al., 2025).

Ajustement fin efficace en paramètres (PEFT) : La mise à l'échelle des LLM pour des tâches en aval dans des contextes peu dotés peut être prohibitivement coûteuse. Les approches PEFT telles que LoRA (Karimi Mahabadi et al., 2021), Adapters (Han et al., 2024) et QLoRA (Dettmers et al., 2023) permettent une adaptation pratique du modèle en n’entraînant qu’un petit sous-ensemble de paramètres. Cependant, la plupart des études antérieures se sont concentrées sur les langues bien dotées ou asiatiques (Bai et al., 2024); on sait peu de choses sur leur impact sur les LLM de la parole pour les contextes africains (Emezue et al., 2025).

Jeux de données de parole africaine : Les corpus publics de parole africaine, notamment NCHLT (Barnard et al., 2014), CommonVoice (Ardila et al., 2020) et FLEURS (Conneau et al., 2023), ont joué un rôle vital, mais la couverture, la diversité des accents et la pertinence du domaine restent limitées. Des ensembles de données récents comme AfriSpeech (Olatunji et al., 2025) et NaijaVoices (Emezue et al., 2025) ont commencé à relever ces défis. Nos travaux s'appuient sur ces efforts et les élargissent, apportant de nouveaux jeux de données et un banc d'essai unifié pour une évaluation complète et reproductible.

À notre connaissance, Afrivox est le premier à regrouper et comparer à la fois des LLMs de parole unimodaux et multimodaux à travers 20+ langues africaines et 100+ accents anglais, fournissant des conseils pratiques et fondés sur des données aux implémenteurs sur l'adéquation des LLMs par rapport aux ASR traditionnels pour un déploiement local.

## 3 Méthodologie

p02-01.png

Tableau 1 : Résumé des ensembles de données sur la parole en anglais avec accent africain.

p03-01.png

Tableau 2 : Résumé des ensembles de données multilingues sur la parole.

p03-02.png

Tableau 3 : Ensembles de données sur la parole multilingue : Langue, région, famille et nombre de locuteurs.

## 3.1 Conception de bancs d'essai et jeux de données

Nous concevons le banc d'essai AfriVox pour évaluer les LLMs de parole et les modèles ASR/AST sur des cas d'utilisation réalistes des langues et accents africains. Ce référentiel unifie et élargit les corpus existants, en intégrant à la fois des ensembles de données nouveaux et publics afin de maximiser la couverture et la pertinence.

## 3.1.1 Parole anglaise à accent africain (AES)

Afrivox-AES combine NCHLT (Barnard et al., 2014), AfriSpeech-200 (Olatunji et al., 2025), Common Voice 17 (Ardila et al., 2020) (filtré pour les accents africains), et un jeu de données AfriSpeech-Parl nouvellement créé composé de débats parlementaires transcrits par des humains (disponibles publiquement) de 4 pays africains (Ghana, Kenya, Nigeria et Afrique du Sud). La parole a été transcrite par des locuteurs natifs. L'AES totalise plus de 63 heures, avec plus de 2 000 locuteurs de 12 pays et 108 accents anglais africains distincts (tableau 1).

Curation et contrôle de la qualité : Common Voice a été filtré pour les accents africains en utilisant les métadonnées des locuteurs disponibles et la validation manuelle des accents. La qualité des enregistrements parlementaires transcrits a été contrôlée par des locuteurs natifs diplômés. De manière similaire à Common Voice (Ardila et al., 2020), les évaluateurs ont écouté l'audio et vérifié que les transcriptions étaient exactes et ont donné une note positive (pouce vers le haut) ou négative (pouce vers le bas) par paire audio et transcription. Les évaluateurs ont évalué manuellement 10 à 20 % des clips par contributeur, rejetant strictement les échantillons pour incompatibilité linguistique, erreurs de contenu ou inintelligibilité. Seuls les contributeurs avec un taux d'exactitude validé dépassant 80% par les réviseurs ont été inclus dans cette version afin d'assurer la fiabilité du banc d'essai.

## 3.1.2 Parole africaine multilingue (MLS)

Afrivox-MLS comprend des jeux de données de transcription open source existants – NCHLT, Common Voice 17 (filtré pour les langues africaines), FLEURS (Conneau et al., 2023), OpenSLR, BibleTTS (Meyer et al., 2022), FISD (Asamoah Owusu et Omane Boateng, 2022), NaijaVoices (Emezue et al., 2025) – et le nouveau jeu de données AfriVox-Medical, un jeu de données de traduction et de transcription multilingue de parole lue de conversations textuelles simulées relatives à la santé, couvrant 20 langues.

Pour créer Afrivox-Medical, nous avons extrait plus de 40 000 énoncés d'ensembles de données de conversations médecin-patient textuelles open source populaires (Korfiatis et al., 2022; Fareez et al., 2022; He et al., 2020), et avons demandé à des locuteurs natifs bilingues de les traduire en langues africaines et de lire la traduction du texte dans leur langue maternelle, créant un ensemble de données parallèles de texte anglais, de texte en langue locale et de voix en langue locale, fournissant à la fois des données de transcription et de traduction.

Pour la traduction, nous incluons FLEURS (Conneau et al., 2023), CoVoST (Wang et al., 2020), NaijaVoices (Emezue et al., 2025), IWSLT-LRST (Cettolo et al., 2017), et AfriVox-Medical.

MLS représente 20 langues dans 8 ensembles de données, plus de 3 000 locuteurs et 81,5 heures de contenu audio (tableaux 3 et 2). La couverture inclut à la fois des langues à grande population et des langues peu dotées, et présente des familles linguistiques diverses (Langues nigéro-congolaises, afro-asiatiques, etc.). Les détails sur le nombre d'heures par langue sont inclus dans le tableau 9 de l'annexe.

## Post-traitement, éthique et contrôle de la qualité:

Tous les fichiers audio sont mono-canal WAV à 16kHz. Toutes les données sont soit open source, soit collectées avec un consentement explicite. En utilisant la même plate-forme et le même processus décrits pour Afrispeech Parl ci-dessus, le contrôle de la qualité pour Afrivox-Medical a été effectué par des locuteurs natifs, et SEULEMENT les contributeurs avec 80% de traductions et d'enregistrements corrects ont été inclus dans le jeu de données final. Tous les contributeurs et les évaluateurs ont été rémunérés équitablement via une plate-forme de production participative.

Les caractéristiques et les instructions des annotateurs sont incluses dans la section A.1 de l'appendice.

## 3.2 Modèles évalués

Nous avons évalué un mélange de modèles unimodaux et multimodaux : ASR unimodal : Canary (Puvvada et al., 2024), Parakeet (NeMo et Suno.ai, 2023), Whisper (Medium/Large) (Radford et al., 2023b), MMS (avec/sans adaptateurs linguistiques) (Pratap et al., 2024), Sahara-v2* (modèle en prévisualisation de recherche). AST unimodal [X->En] : Whisper, MMS. LLM multimodaux : Google Gemini-2.0-Flash (Google DeepMind, 2024), Google Gemini-3.0-Flash, OpenAI GPT-4o (OpenAI et al., 2024), Alibaba Qwen2.5-Omni (Chu et al., 2024), Meta SeamlessM4T (Aharoni et al., 2019), Meta Omnilingual ASR (team et al., 2025), tous répondant aux critères des LLM (Wikipedia contributors, 2025) – caractérisés par (a) la génération automatique de texte, (b) de vastes données d'entraînement, (c) une grande taille de paramètres – et prenant en charge au moins une modalité supplémentaire (par exemple, la parole, les images) au-delà du texte.

Les langues prises en charge pour chaque modèle sont présentées dans le tableau 6. Les "langues couvertes" sont définies soit par la documentation du modèle des langues prises en charge (par exemple, MMS, Whisper), des travaux antérieurs (Beyene et al., 2025 ; Adelani et al., 2025), soit par des tests manuels pour la génération automatique de texte et les systèmes de questions-réponses dans les langues locales (par exemple, GPT-4, Gemini) où les LLM montrent une compréhension claire de la langue locale et peuvent discuter couramment dans les langues africaines (par exemple, Yoruba, Kinyarwanda, Swahili, etc.) comme le montre (Beyene et al., 2025 ; Adelani et al., 2025).

Les modèles ont été choisis pour leurs performances rapportées comme étant à l'état de l'art, leur disponibilité publique, leur couverture linguistique (prenant en charge une ou plusieurs langues africaines), ou leur pertinence pour un déploiement réel en Afrique. Tous ont été utilisés dans leurs formes pré-entraînées, prêtes à l'emploi, sauf indication contraire.

## 3.3 Ajustement fin

Pour démontrer l'utilité des jeux de données localisés pour adapter les LLM de la parole aux langues africaines, nous avons réglé finement Qwen2.5-Omni (Chu et al., 2024) sur le jeu de données NaijaVoices – 1 800 heures, plus de 5 000 locuteurs, équilibrés par sexe et âge, couvrant 3 langues nigérianes – haoussa, igbo et yoruba. Qwen2.5-Omni est un LLM multimodal et multilingue de 10B sélectionné pour PEFT en raison de sa disponibilité open source, de son support multilingue et de sa taille relativement petite (limitations de calcul).

Réglage fin : Nous avons effectué un réglage fin sur quatre GPU NVIDIA 3090 avec environ 280 heures de parole par langue, en utilisant LoRA (rang 8, alpha 32) appliqué à toutes les couches linéaires tout en figeant l'encodeur de vision. Nous avons entraîné le modèle pendant trois époques en utilisant un taux d'apprentissage de 1e-4 et un rapport d'échauffement de 0,05 avec une précision bfloat16, avec une taille de lot de 256. Les détails du formatage des instructions génératives sont inclus dans l'annexe A

## 3.4 Évaluation

Les tâches comprennent (1) la reconnaissance automatique de la parole (ASR), où l'audio a été transcrit dans le système d'écriture natif, (2) la traduction automatique de la parole (AST), et la traduction de l'audio dans la langue locale en texte anglais.

Tous les modèles ont été testés avec des instructions génératives cohérentes et standardisées (zero-shot et few-shot) pour l'équité et la reproductibilité (voir l'Appendice A pour les détails). Les sorties du modèle ont été normalisées pour la ponctuation, la casse et l'élimination des diacritiques afin d'assurer la comparabilité.

Tout le code, les configurations du modèle et les nouvelles données seront open source; les résultats sont rapportés pour les exécutions uniques.

## 3.4.1 Mesures et évaluation humaine

Les transcriptions ont été évaluées à l'aide du taux d'erreur de mots (WER), tandis que les traductions ont été évaluées à l'aide de BLEU (Papineni et al., 2002), chrF (Popović, 2015), et AfriCOMET-STL (Wang et al., 2023).

L'évaluation humaine des traductions est un processus très coûteux et chronophage. Puisque des travaux antérieurs ont établi l’efficacité de mesures automatisées plus récentes comme COMET (Rei et al., 2020; Wang et al., 2023), notre objectif était de déterminer si ces mesures automatisées SOTA publiées étaient fiables pour notre analyse. Des locuteurs natifs de niveau master ont manuellement examiné et noté 50 traductions de modèle échantillonnées aléatoirement par langue pour la fluidité et l'adéquation. Nous émettons l'hypothèse que les métriques sont fiables là où, par langue, la corrélation est modérément à fortement positive (Tableau 19 de l'annexe).

## 3.4.2 Atténuation de la contamination des bancs d'essai

Nous notons et analysons la possibilité que des ensembles de données publics plus anciens apparaissent dans le pré-apprentissage du modèle et faisons explicitement la distinction entre les données «anciennes» (NCHLT, CommonVoice) et «nouvelles» (AfriSpeech-200, Afrispeech-Parl) dans l'analyse pour mesurer la véritable généralisation.

## 4 Résultats et analyse

p05-01.png

Tableau 4 : Taux d'erreur de mots (WER) à travers des sources de données de parole en anglais avec accent africain et Librispeech test-clean [Lib] (Panayotov et al., 2015). Af : Afrispeech, NC : NCHLT, CV : Common Voice, Parl : débats parlementaires. Les modèles de la section supérieure sont des ASR unimodaux tandis que ceux du bas sont des LLMs multimodaux.

Les tableaux 4 et 5 présentent les résultats de transcription sur les ensembles de données de la parole anglaise avec accent africain et de la parole africaine multilingue. Les résultats présentés concernent des exécutions uniques. Les résultats indiquent que, dans la plupart des cas, les modèles unimodaux ont surpassé les modèles multimodaux. Alors que le tableau 6 montre les avantages des modèles multimodaux sur les modèles unimodaux pour la tâche de traduction de la parole. De plus, le tableau 8 montre la comparaison entre les résultats du modèle de base et du modèle Qwen 2.5 Omni affiné. Une analyse détaillée des résultats par langue individuelle est fournie en annexe A. Nous fournissons l'analyse suivante basée sur les résultats de nos expériences :

## 4.1 Variation généralisée de la performance et de la prise en charge des langues et accents africains

Les tableaux 4 et 5 révèlent que, malgré les récentes avancées et une meilleure couverture des langues africaines, les modèles de parole à la fois unimodaux et multimodaux présentent des écarts de performance substantiels sur les langues africaines et les accents anglais non natifs par rapport aux grandes langues et aux accents natifs (Multilingual Librispeech). Une grande variation au sein des modèles existe, la plus évidente avec Seamless et Whisper pour les langues prises en charge. Conformément aux affirmations multilingues dans sa documentation, Gemini surpasse GPT-4o avec une large marge, parfois avec un WER 2 à 4 fois meilleur.

Des taux d'erreur de mots inhabituellement élevés pour les langues prises en charge : sur l'anglais avec accent africain, les modèles ASR unimodaux état de l'art (par exemple, Whisper Large-v3) présentent une augmentation de 10 à 15 fois du taux d'erreur de mots (WER) par rapport aux bancs d'essai standards – par exemple, le WER passe de 2,0 % (LibriSpeech) à 26–38 % (AfriSpeech, NCHLT) (Tableau 4). Pour les langues africaines, les WER dépassent régulièrement 50 % et, pour certaines langues (par exemple, le yoruba, le haoussa, le swahili), dépassent 100 %, malgré la prise en charge autodéclarée pour ces langues (tableau 5), ce qui indique une production presque inintelligible. Ces résultats suggèrent que la simple inclusion de données africaines dans le pré-entraînement ne fournit pas de garanties de performance.

Potentiel de contamination des bancs d'essai : Comme le montre le Tableau 4, la performance sur les nouveaux jeux de données est significativement inférieure à celle des anciens, ce qui suggère une exposition potentielle de ces modèles aux bancs d'essai existants.

Couverture linguistique des modèles multimodaux : les LLMs multimodaux (par exemple, Gemini, SeamlessM4T, GPT-4o) prennent en charge plus de langues africaines que la plupart des modèles ASR/AST unimodaux et peuvent être sollicités sans étiquettes linguistiques explicites, mais leur exactitude est souvent inférieure à celle des modèles unimodaux pour la transcription. SeamlessM4Tv2, par exemple, présente des résultats particulièrement solides pour les langues d'Afrique australe et d'Afrique de l'Est, fournissant des indices sur la répartition des langues dans ses données d'entraînement.

## 4.2 Transcription vs. Traduction : Tendances des modèles unimodaux et multimodaux

Transcription (ASR) : Comme le montre le tableau 5, les modèles unimodaux, en particulier Sahara v2 * et le modèle Omni-ASR, surpassent les LLM multimodaux pour une transcription exacte dans la plupart des langues africaines. Gemini se distingue, surpassant les deux modèles dans 4 langues, indiquant des progrès vers des LLMs multimodaux plus inclusifs. Cependant, avec des WER toujours supérieurs à 20 % pour plusieurs langues et une parole avec accent, les meilleurs modèles ASR et LLMs ont encore du mal avec la diversité des accents/langues et la parole bruyante ou spontanée.

p06-01.png

Tableau 5 : WER (%) par modèle et langue sur le jeu de données de transcription de la parole africaine multilingue. Les valeurs en gras indiquent le WER le plus bas (le meilleur) pour chaque langue. « - » indique qu'aucun résultat n'est disponible. La première section du tableau montre les performances de référence sur LibriSpeech multilingue (Pratap et al., 2020b)

p06-02.png

Figure 1: WER pour les modèles les plus performants sur l'ensemble de données multilingues sur la parole en Afrique

Traduction (AST) : Les modèles multimodaux (Tableau 6), en particulier Gemini et SeamlessM4T, surpassent de manière significative les références unimodales pour la traduction vers l'anglais de l'audio en langues africaines peu dotées. Ils obtiennent des scores BLEU et AfriCOMET-STL plus élevés et fournissent des traductions sémantiquement plus fidèles, en particulier sur des énoncés plus longs et riches en contexte. Le tableau 19 de l'annexe montre la corrélation d'AfriCOMET-STL avec l'évaluation humaine.

p07-01.png

Tableau 6 : Scores d’AfriComet-STL dans les différentes langues pour chaque modèle. « – » signifie que la langue n’est pas prise en charge par le modèle. Les scores mis en évidence sont les meilleurs scores par langue.

p07-02.png

Tableau 7 : Pourcentage de WER de transcription pour chaque paire modèle-langue sur le sous-ensemble NaijaVoices du jeu de données multilingue de transcription de parole africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p07-03.png

Tableau 8: Performances de Qwen-Omni2 ASR (score WER) et AST (AfriComet-STL) avant et après le réglage fin

## 4.3 Robustesse à la parole du monde réel

Conditions bruyantes réalistes : Comme le montre le tableau 4, lorsque l'on compare avec les anciens jeux de données, tous les modèles ont une performance de 7 à 70 % inférieure sur le jeu de données des débats parlementaires, qui contient un bruit ambiant élevé, des locuteurs qui se chevauchent et de la parole spontanée avec accent du monde réel. Ici, les WERs doublent même pour les meilleurs modèles par rapport à une parole lue et sans bruit. MMS se distingue particulièrement dans ce domaine, avec une dégradation du WER de 5 fois, ce qui démontre probablement une surdépendance à la parole propre/lue pendant l'entraînement.

Variabilité de l'accent et du dialecte : Comme le montrent les configurations propres (Afrispeech) et bruyantes (Parl) (4), la transcription de la parole anglaise avec accent reste un problème non résolu. Les travaux antérieurs (Radford et al., 2023a ; Galvez et al., 2024 ; Puvvada et al., 2024) et les classements publics (Srivastav et al., 2023) montrent que les modèles sélectionnés fonctionnent jusqu'à 50 % mieux sur la parole anglaise native bruyante, par exemple Vox-populi (Parlementaire) (Wang et al., 2021), AMI (réunions) (von Platen et al., 2019) et Earnings-21 (Del Rio et al., 2021).

Le français avec accent (Tableau 5) renforce davantage l'observation selon laquelle les performances se dégradent pour les accents et dialectes sous-représentés, et ce même au-delà de l'anglais. L’inclusion de données sur la diversité des accents révèle des faiblesses dans presque tous les modèles, le WER diminuant d’environ 2 fois.

## 4.4 Le réglage fin débloque des gains substantiels

Ajustement fin efficace en paramètres (PEFT) : Tableau ?? Zoom sur les performances du modèle pour les 3 langues sélectionnées pour le réglage fin. Bien que les 3 langues ne soient pas prises en charge par Qwen2.5-Omni, le tableau 8 montre que l'ajustement fin sur seulement 280 heures par langue de NaijaVoices donne une réduction de 54% du WER et jusqu'à 21 points de gains en BLEU pour l'igbo, le haoussa et le yoruba, dépassant l'état de l'art (MMS) sur l'igbo. Bien que les résultats semblent attendus, il s'agit de l'un des premiers LLM multimodaux open source à prendre en charge ces 3 langues africaines. AfriCOMET-STL (performance de traduction) fait plus que doubler pour les trois langues, dépassant l'état de l'art (Gemini) sur l'igbo. Ces résultats démontrent que, même avec une quantité modérée de données du domaine, les LLM open source de la parole peuvent être rapidement adaptés aux langues africaines en utilisant PEFT, offrant une voie viable pour les équipes locales.

## 4.5 Analyse des erreurs

Verbatim vs. Paraphrase : Les modèles multimodaux paraphrasent ou résument fréquemment plutôt que de fournir des transcriptions exactes (Figure 2), ce qui est inapproprié pour de nombreux cas d'utilisation de l'ASR. En revanche, les modèles ASR unimodaux sont plus susceptibles de tenter de produire une sortie verbatim, bien qu'avec des taux plus élevés d'erreurs d'insertion et de substitution sur les langues peu dotées.

p08-01.png

Figure 2 : Exemples de paraphrase et de description audio.

Hallucinations : Similaires aux résultats de (Barański et al., 2025 ; Serai et al., 2022 ; Koenecke et al., 2024) sur les hallucinations dans les modèles neuronaux de reconnaissance automatique de la parole, Whisper et Canary hallucinent parfois du contenu — répétant du texte (Oscillations (Frieske et Shi, 2024)) ou remplissant des segments silencieux avec des mots sans rapport comme le montre la Figure 3. Les modèles multimodaux sont sujets à des complétions "utiles" (Figure 3), comme la génération de réponses plausibles à des questions non présentes dans l'audio.

p08-02.png

Figure 3 : Exemples d'oscillations, d'hallucinations, de substitutions de mots et d'inadéquation linguistique dans les sorties ASR des modèles unimodaux et multimodaux.

p08-03.png

Figure 4 : Exemples de sorties AST au sens modifié des modèles unimodaux et multimodaux.

Les erreurs de traduction contextuelles : Dans les tâches AST, les modèles multimodaux substituent parfois des synonymes ou omettent des mots importants (Figure 4), produisant des traductions plausibles sur le plan contextuel mais non littérales, mises en évidence par AfriCOMET-STL (Tableau 6, qui capture mieux l'adéquation que le BLEU seul.

Sensibilité au bruit : Tous les modèles souffrent d'une sortie dégradée sous un chevauchement de la parole et du bruit du monde réel, avec des échecs fréquents pour segmenter les locuteurs ou filtrer les sons d'arrière-plan, indiquant l'échec du modèle à généraliser adéquatement à la parole spontanée du monde réel.

## 4.6 Implications pour la technologie vocale inclusive

Nos résultats ont des implications claires pour les implémenteurs, les chercheurs et les équipes de produits:

Sélection de modèle : Pour les applications nécessitant une transcription exacte—comme les dossiers juridiques ou médicaux—les modèles ASR unimodaux restent préférables lorsqu'ils prennent en charge la langue cible. Cependant, pour les interfaces conversationnelles ou les tâches de traduction, les récents LLM multimodaux (par exemple, Gemini) offrent une couverture linguistique plus large et une meilleure traduction sémantique, même dans un contexte peu doté.

Valeur de l'ajustement fin : Les améliorations spectaculaires obtenues avec l'ajustement fin PEFT sur Qwen2.5-Omni (Tableau 8) mettent en lumière une voie prometteuse pour les praticiens du TAL africain. Les jeux de données spécifiques au domaine de taille modérée peuvent débloquer des gains substantiels, rendant les LLMs open source beaucoup plus pratiques pour un déploiement local.

Pertinence des bancs d'essai : Notre analyse souligne la nécessité d'avoir des bancs d'essai modernes et représentatifs comme AfriVox. Les résultats sur des jeux de données plus anciens (par exemple, CommonVoice, NCHLT) surestiment souvent la performance du modèle en raison de la contamination probable des bancs d'essai ; des jeux de données plus récents et plus difficiles comme AfriSpeech-200 et Afrispeech-Parliamentary exposent le véritable écart de généralisation.

Priorisation de la langue et de l'accent : Les schémas d'erreurs suggèrent que les modèles bénéficient de données d'entraînement et d'évaluation équilibrées et diversifiées en termes d'accent. Les développeurs devraient donner la priorité à l'expansion de la couverture des dialectes et de la parole spontanée, et pas seulement des langues principales.

## 5 Conclusion

Ce travail introduit AfriVox, le premier banc d'essai complet conçu pour évaluer les LLMs de parole à la fois unimodaux et multimodaux sur les langues africaines et l'anglais avec accent, répondant directement au besoin urgent de directives fondées sur des preuves alors que l'IA pilotée par la parole se répand en Afrique. Notre comparaison systématique des modèles de pointe révèle que, malgré les récentes avancées, des lacunes majeures persistent en matière d'exactitude des modèles, de prise en charge des langues et de robustesse—en particulier pour la parole spontanée, les divers dialectes et les conditions réelles.

## Limites

Alors qu'AfriVox fait un pas important vers une évaluation comparative rigoureuse et inclusive pour les technologies de la parole en Afrique, plusieurs contraintes méthodologiques sont à noter :

Représentation des ensembles de données : Bien qu'AfriVox couvre plus de langues et d'accents africains que les travaux précédents, bon nombre des plus de 2 000 langues d'Afrique restent non représentées ou couvertes par des échantillons de petite taille. La diversité des dialectes et de la parole spontanée est encore loin d'être exhaustive.

Contamination des bancs d'essai : Certains jeux de données publics plus anciens (p. ex., CommonVoice, NCHLT) peuvent se chevaucher avec les données de pré-entraînement pour les modèles populaires, ce qui peut gonfler les performances apparentes du modèle par rapport à l'audio inédit et vraiment hors domaine. Nos résultats sur les ensembles de données nouvellement organisés sont plus fiables, mais toujours limités en taille et en portée.

Portée de l'évaluation : La plupart des évaluations portent sur la transcription et la traduction directe de l'audio vers l'anglais. Nous ne testons pas la gamme complète des capacités multimodales des LLM de la parole (par exemple, le dialogue, les systèmes de questions-réponses oraux), et nous ne testons pas non plus de manière exhaustive les différentes stratégies d'instructions génératives ou les configurations de tâches en raison des contraintes de calcul.

Expériences d'ajustement fin : Notre ajustement fin efficace en paramètres est limité à trois langues nigérianes, en utilisant des quantités modérées (non minimales) de données étiquetées. Les résultats peuvent ne pas se généraliser aux langues ultra-peu dotées ou aux domaines avec beaucoup moins de données disponibles.

Tests en conditions réelles et de bruit : Bien qu'AfriVox inclue des sons difficiles du monde réel, notre analyse de robustesse n'est pas exhaustive. D'autres travaux devraient explorer plus en profondeur le bruit antagoniste, l'alternance codique et le dialogue multi-locuteurs.

Malgré ces contraintes, AfriVox établit un plan pratique et extensible pour l'évaluation et l'amélioration continues des LLM de parole et de texte en Afrique. Nous espérons que ce travail catalysera un partage de données ouvert plus poussé, une évaluation pilotée par la communauté et le développement de systèmes d'IA vocale qui servent réellement la diversité linguistique de l'Afrique.

## Notes

1 https://huggingface.co/datasets/naijavoices/naijavoices-dataset

2 https://github.com/Ashesi-Org/Financial-Inclusion-Speech-Dataset

3 https://huggingface.co/datasets/intronhealth/afrivox

4 https://huggingface.co/datasets/intronhealth/afrispeech-parliament

5 https://speech.intron.health/

6 https://www.intron.io/

7 https://gemini.google.com/app

## Références

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. arXiv preprint. ArXiv:2406.03368 [cs].

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

Mohammed Al-Garadi, Tushar Mungle, Abdulaziz Ahmed, Abeed Sarker, Zhuqi Miao, and Michael E. Matheny. 2025. Large Language Models in Healthcare. arXiv preprint. ArXiv:2503.04748 [cs].

Rawan AlSaad, Alaa Abd-alrazaq, Sabri Boughorbel, Arfan Ahmed, Max-Antoine Renault, Rafat Damseh, and Javaid Sheikh. 2024. Multimodal Large Language Models in Health Care: Applications, Challenges, and Future Outlook. Journal of Medical Internet Research, 26(1):e59505. Company: Journal of Medical Internet Research Distributor: Journal of Medical Internet Research Institution: Journal of Medical Internet Research Label: Journal of Medical Internet Research Publisher: JMIR Publications Inc., Toronto, Canada.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Korsah A. Quartey B. Nwolley Jnr. S. Sampah D. Adjepon-Yamoah D. Asamoah Owusu, D. and L. Omane Boateng. 2022. GitHub - AshesiOrg/Financial-Inclusion-Speech-Dataset: A speech dataset to support financial inclusion created by Ashesi University and Nokwary Technologies with funding from Lacuna Fund. [link].

Ye Bai, Jingping Chen, Jitong Chen, Wei Chen, Zhuo Chen, Chuang Ding, Linhao Dong, Qianqian Dong, Yujiao Du, Kepan Gao, and 1 others. 2024. Seedasr: Understanding diverse speech and contexts with llm-based speech recognition. arXiv preprint arXiv:2407.04675.

Mateusz Barański, Jan Jasiński, Julitta Bartolewska, Stanisław Kacprzak, Marcin Witkowski, and Konrad Kowalczyk. 2025. Investigation of whisper asr hallucinations induced by non-speech audio. In ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The nchlt speech corpus of the south african languages. In 4th Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU 2014), pages 194–200.

Loïc Barrault, Yu-An Chung, Mariano Cora Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, and 1 others. 2023. Seamlessm4tmassively multilingual & multimodal machine translation. arXiv preprint arXiv:2308.11596.

Luel Hagos Beyene, Vivek Verma, Min Ma, Jesujoba O Alabi, Fabian David Schmidt, Joyce Nakatumba-Nabende, and David Ifeoluwa Adelani. 2025. msteb: Massively multilingual evaluation of llms on speech and text tasks. arXiv preprint arXiv:2506.08400.

Mauro Cettolo, Marcello Federico, Luisa Bentivogli, Jan Niehues, Sebastian Stüker, Katsuhito Sudoh, Koichiro Yoshino, and Christian Federmann. 2017. Overview of the IWSLT 2017 evaluation campaign. In Proceedings of the 14th International Conference on Spoken Language Translation, pages 2–14, Tokyo, Japan. International Workshop on Spoken Language Translation.

Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, Chang Zhou, and Jingren Zhou. 2024. Qwen2-audio technical report. Preprint, arXiv:2407.10759.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805. IEEE.

Miguel Del Rio, Natalie Delworth, Ryan Westerman, Michelle Huang, Nishchal Bhandari, Joseph Palakapilly, Quinten McNamara, Joshua Dong, Piotr Zelasko, and Miguel Jetté. 2021. Earnings-21: A practical benchmark for asr in the wild. arXiv preprint arXiv:2104.11348.

Pavel Denisov and Ngoc Thang Vu. 2024. Teaching a multilingual large language model to understand multilingual speech via multi-instructional training. arXiv preprint arXiv:2404.10922.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Sewade Ogun, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Bunmi Akinremi, David Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages.

Faiha Fareez, Tishya Parikh, Christopher Wavell, Saba Shahab, Meghan Chevalier, Scott Good, Isabella De Blasi, Rafik Rhouma, Christopher McMahon, Jean-Paul Lam, and 1 others. 2022. A dataset of simulated patient-physician medical interviews with a focus on respiratory cases. Scientific Data, 9(1):313.

Rita Frieske and Bertram E Shi. 2024. Hallucinations in neural automatic speech recognition: Identifying errors and hallucinatory models. arXiv preprint arXiv:2401.01572.

Daniel Galvez, Vladimir Bataev, Hainan Xu, and Tim Kaldewey. 2024. Speed of light exact greedy decoding for rnn-t speech recognition models on gpu. arXiv preprint arXiv:2406.03791.

Sreyan Ghosh, Sonal Kumar, Ashish Seth, Chandra Kiran Reddy Evuru, Utkarsh Tyagi, S. Sakshi, Oriol Nieto, Ramani Duraiswami, and Dinesh Manocha. 2024. GAMA: A Large Audio-Language Model with Advanced Audio Understanding and Complex Reasoning Abilities. arXiv preprint. ArXiv:2406.11768 [cs].

Google DeepMind. 2024. Gemini 2.0 flash: Built for the agentic era.

Zeyu Han, Chao Gao, Jinyang Liu, Jeff Zhang, and Sai Qian Zhang. 2024. Parameter-efficient fine-tuning for large models: A comprehensive survey. arXiv preprint arXiv:2403.14608.

Xuehai He, Shu Chen, Zeqian Ju, Xiangyu Dong, Hongchao Fang, Sicheng Wang, Yue Yang, Jiaqi Zeng, Ruisi Zhang, Ruoyu Zhang, and 1 others. 2020. Meddialog: Two large-scale medical dialogue datasets. arXiv preprint arXiv:2004.03329.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Rabeeh Karimi Mahabadi, James Henderson, and Sebastian Ruder. 2021. Compacter: Efficient low-rank hypercomplex adapter layers. Advances in Neural Information Processing Systems, 34:1022–1035.

Allison Koenecke, Anna Seo Gyeong Choi, Katelyn X Mei, Hilke Schellmann, and Mona Sloane. 2024. Careless whisper: Speech-to-text hallucination harms. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, pages 1672–1681.

Alex Papadopoulos Korfiatis, Francesco Moramarco, Radmila Sarac, and Aleksandar Savkov. 2022. Primock57: A dataset of primary care mock consultations. arXiv preprint arXiv:2204.00333.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack Julian Weber, Salomon Kabongo, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, and 1 others. 2022. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. arXiv preprint arXiv:2207.03546.

Zabir Al Nazi and Wei Peng. 2024. Large language models in healthcare and medical domain: A review. In Informatics, volume 11, page 57. MDPI. Issue: 3.

NVIDIA NeMo and Suno.ai. 2023. Parakeet tdt 1.1b: An asr model with fastconformer and tdt decoder.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How Good are Large Language Models on African Languages? arXiv preprint. ArXiv:2311.07978 [cs].

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. AfriSpeech-200: Pan-African accented speech dataset for clinical and general domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, Bonaventure F. P. Dossou, Moshood Yekini, Jonas Kemp, Katherine Heller, Jude Chidubem Omeke, Chidi Asuzu MD, Naome A. Etori, Aimérou Ndiaye, Ifeoma Okoh, and 7 others. 2025. AfriMed-QA: A Pan-African, Multi-Specialty, Medical Question-Answering Benchmark Dataset. arXiv preprint. ArXiv:2411.15640 [cs].

OpenAI, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, A. J. Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, and 400 others. 2024. GPT-4o System Card. arXiv preprint. ArXiv:2410.21276 [cs].

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. Librispeech: An asr corpus based on public domain audio books. In 2015 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5206–5210.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Jing Peng, Yucheng Wang, Yu Xi, Xu Li, Xizhuo Zhang, and Kai Yu. 2025. A Survey on Speech Large Language Models. arXiv preprint. ArXiv:2410.18908 [eess] version: 3.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020a. MLS: A Large-Scale Multilingual Dataset for Speech Research. ArXiv:2012.03411 [eess].

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020b. Mls: A large-scale multilingual dataset for speech research. In Interspeech 2020, pages 2757–2761.

Krishna C. Puvvada, Piotr Żelasko, He Huang, Oleksii Hrinchuk, Nithin Rao Koluguri, Kunal Dhawan, Somshubra Majumdar, Elena Rastorgueva, Zhehuai Chen, Vitaly Lavrukhin, Jagadeesh Balam, and Boris Ginsburg. 2024. Less is more: Accurate speech recognition & translation without web-scale data. In Interspeech 2024, pages 3964–3968.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023a. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492–28518. PMLR.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023b. Robust speech recognition via large-scale weak supervision. In Proceedings of the 40th International Conference on Machine Learning, ICML'23. JMLR.org.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. arXiv preprint. ArXiv:2109.04715 [cs].

Paul K Rubenstein, Chulayuth Asawaroengchai, Duc Dung Nguyen, Ankur Bapna, Zalán Borsos, Félix de Chaumont Quitry, Peter Chen, Dalia El Badawy, Wei Han, Eugene Kharitonov, and 1 others. 2023. Audiopalm: A large language model that can speak and listen. arXiv preprint arXiv:2306.12925.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra D. Kayande, Emmanuel Ayodele, Naome A. Etori, Michael S. Mollel, Moshood Yekini, Chibuzor Okocha, Lukman E. Ismaila, Folafunmi Omofoye, Boluwatife A. Adewale, and Tobi Olatunji. 2025. Afrispeech-Dialog: A Benchmark Dataset for Spontaneous English Conversations in Healthcare and Beyond. arXiv preprint. ArXiv:2502.03945 [cs].

Prashant Serai, Vishal Sunder, and Eric Fosler-Lussier. 2022. Hallucination of speech recognition errors with sequence to sequence learning. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 30:890–900.

Jiatong Shi, Shih-Heng Wang, William Chen, Martijn Bartelds, Vanya Bannihatti Kumar, Jinchuan Tian, Xuankai Chang, Dan Jurafsky, Karen Livescu, Hung-yi Lee, and Shinji Watanabe. 2024. ML-SUPERB 2.0: Benchmarking Multilingual Speech Models Across Modeling Constraints, Languages, and Datasets. arXiv preprint. ArXiv:2406.08641 [cs].

Vaibhav Srivastav, Somshubra Majumdar, Nithin Koluguri, Adel Moumen, Sanchit Gandhi, and 1 others. 2023. Open automatic speech recognition leaderboard. https://huggingface.co/spaces/hf-audio/open_asr_leaderboard.

Omnilingual ASR team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, and 14 others. 2025. Omnilingual asr: Open-source multilingual speech recognition for 1600+ languages. Preprint, arXiv:2511.09690.

Patrick von Platen, Chao Zhang, and Philip Woodland. 2019. Multi-span acoustic modelling using raw waveform signals. arXiv preprint arXiv:1906.11047.

Changhan Wang, Juan Pino, Anne Wu, and Jiatao Gu. 2020. Covost: A diverse multilingual speech-to-text translation corpus. arXiv preprint arXiv:2002.01320.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021. Vox-populi: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. arXiv preprint arXiv:2101.00390.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, and 1 others. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Wikipedia contributors. 2025. Large language model - Wikipedia, the free encyclopedia. [Online; accessed 6-October-2025].

Wenyi Yu, Siyin Wang, Xiaoyu Yang, Xianzhao Chen, Xiaohai Tian, Jun Zhang, Guangzhi Sun, Lu Lu, Yuxuan Wang, and Chao Zhang. Salmonn-omni: A speech understanding and generation llm in a codecfree full-duplex framework.

## A Annexe

## A.1 Caractéristiques et instructions des annotateurs

Les annotateurs étaient des locuteurs natifs diplômés âgés de 22 à 40 ans situés dans leurs pays respectifs, par exemple au Nigeria, au Ghana, au Kenya et en Afrique du Sud.

Les annotateurs de transcription ont été invités à transcrire les fichiers audio mot à mot en prêtant attention aux entités nommées et autres termes spécifiques au domaine, en ajoutant des balises de locuteur lorsque plusieurs locuteurs existent, et en ignorant les segments avec une parole indistincte ou chevauchante, en ignorant les disfluences et les mots de remplissage.

Tableau 9 : Résumé des ensembles de données par langue et domaine

p13-01.png

Les traducteurs ont reçu pour instruction de traduire du mieux qu'ils pouvaient, y compris les segments incomplets ou incompréhensibles, en s'abstenant d'ajouter au sens du texte source. Les mots en alternance codique ou inexistants dans la langue cible devaient être utilisés sous leur forme source. Les nombres, les dates et les autres expressions non textuelles devaient être traduits par la forme la plus proche dans la langue cible.

## A.2 Reconnaissance automatique de la parole

## A.2.1 Instructions génératives ASR

Pour la reconnaissance automatique de la parole (ASR), nous évaluons trois stratégies d'instructions génératives. Le premier utilise une instruction simple : "Transcribe this audio." Le second inclut la spécificité linguistique : « Transcribe the entire audio in {source_language}. » Le troisième est une variante few-shot de la deuxième instruction générative, qui fournit deux exemples de transcription audio comme démonstrations pour guider la sortie du modèle.

## A.3 Traduction automatique de la parole

## A.3.1 Stratégies d'instructions génératives AST

Nous évaluons trois stratégies d'instructions génératives AST:

1. Traduction zero-shot :

"Given audio in {source_language}, translate to English."

2. Transcription puis traduction zero-shot:

"Given audio in {source_language}, first transcribe the speech, then translate the transcript into English."

3. Variantes few-shot :

Pour chacune des instructions génératives ci-dessus, nous ajoutons deux exemples de paires audio-traduction pour fournir des démonstrations contextuelles du comportement souhaité.

Nous avons trouvé que la stratégie transcription puis traduction zero-shot donne le meilleur résultat car elle encourage le modèle à comprendre l'audio en le transcrivant d'abord, avant de tenter de le traduire.

## A.3.2 Performance à travers les sources

p14-01.png

Tableau 10 : % de WER pour chaque paire modèle–langue sur le sous-ensemble FLEURS du jeu de données de transcription de parole multilingue africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p14-02.png

Tableau 11 : % de WER pour chaque paire modèle–langue sur le sous-ensemble Intron-AfriVox du jeu de données multilingue de transcription de parole africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p14-03.png

Tableau 12 : % de WER pour chaque paire modèle–langue sur le sous-ensemble ALFFA du jeu de données Multilingual African Speech transcription ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p14-04.png

Tableau 13 : % de WER pour chaque paire modèle–langue sur le sous-ensemble OpenSLR du jeu de données de transcription de parole multilingue africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p15-01.png

Tableau 14 : % de WER pour chaque paire modèle–langue sur le sous-ensemble Ashesi Financial Inclusion du jeu de données de transcription de parole africaine multilingue ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p15-02.png

Tableau 15 : % de WER pour chaque paire modèle-langue sur le sous-ensemble Common Voice du jeu de données de transcription de parole multilingue africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p15-03.png

Tableau 16 : % de WER pour chaque paire modèle-langue sur le sous-ensemble NCHLT du jeu de données multilingue de transcription de parole africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p15-04.png

Tableau 17 : % de WER pour chaque paire modèle–langue sur le sous-ensemble NaijaVoices du jeu de données multilingue de transcription de parole africaine ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p15-05.png

Tableau 18 : % de WER pour chaque paire modèle-langue sur le sous-ensemble BibleTTS du jeu de données de transcription de parole africaine multilingue ; le WER le plus bas (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p16-01.png

Tableau 19 : Corrélations de Pearson (r) entre les métriques automatiques et les évaluations humaines de la fluidité et de l'adéquation pour la traduction automatique de la parole.

p16-02.png

Tableau 20 : Scores BLEU pour chaque paire modèle-langue sur le jeu de données de traduction de la parole multilingue africaine ; le score BLEU le plus élevé (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p17-01.png

Tableau 21 : Scores CHrF pour chaque paire modèle-langue sur le jeu de données de traduction de la parole multilingue africaine ; le score CHrF le plus élevé (le meilleur) par langue est indiqué en gras. "-" indique que la langue n'est pas prise en charge par le modèle.

p17-02.png

Tableau 22 : Scores BLEU et CHrF pour chaque paire modèle-langue sur le sous-ensemble FLEURS de l’ensemble de données de traduction de la parole africaine multilingue. Le score BLEU et CHrF le plus élevé (le meilleur) par langue est indiqué en gras et le score CHrF est souligné. « - » indique que la langue n’est pas prise en charge par le modèle.

p18-01.png

Tableau 23: Scores BLEU & CHrF pour chaque paire modèle-langue sur le sous-ensemble Intron-AfriVox de l'ensemble de données de traduction de la parole africaine multilingue; le score BLEU & CHrF le plus élevé (meilleur) par langue est indiqué en gras avec le score CHrF souligné. "-" indique que la langue n'est pas prise en charge par le modèle.

p18-02.png

Tableau 23: Scores BLEU & CHrF pour chaque paire modèle-langue sur le sous-ensemble Intron-AfriVox de l'ensemble de données de traduction de la parole africaine multilingue; le score BLEU & CHrF le plus élevé (meilleur) par langue est indiqué en gras avec le score CHrF souligné. "-" indique que la langue n'est pas prise en charge par le modèle.

p18-03.png

Tableau 24 : Scores BLEU et chrF pour chaque paire modèle-langue sur le sous-ensemble NaijaVoices du jeu de données Multilingual African Speech Translation. Le score BLEU et chrF le plus élevé (le meilleur) par langue est indiqué en gras, avec le score chrF en outre souligné. « – » indique que la langue n'est pas prise en charge par le modèle.

p19-01.png

Tableau 25 : Scores BLEU et CHrF pour chaque paire modèle-langue sur le sous-ensemble IWSLT_LRST de l’ensemble de données de traduction de la parole africaine multilingue. Le score BLEU et CHrF le plus élevé (le meilleur) par langue est indiqué en gras et le score CHrF est souligné. « - » indique que la langue n’est pas prise en charge par le modèle.

p19-02.png

Tableau 26 : Scores BLEU et CHrF pour chaque paire modèle-langue sur le sous-ensemble Covost de l’ensemble de données de traduction de la parole africaine multilingue. Le score BLEU et CHrF le plus élevé (le meilleur) par langue est indiqué en gras et le score CHrF est souligné. « - » indique que la langue n’est pas prise en charge par le modèle.

p19-03.png

Tableau 26 : Scores BLEU et CHrF pour chaque paire modèle-langue sur le sous-ensemble Covost de l’ensemble de données de traduction de la parole africaine multilingue. Le score BLEU et CHrF le plus élevé (le meilleur) par langue est indiqué en gras et le score CHrF est souligné. « - » indique que la langue n’est pas prise en charge par le modèle.
