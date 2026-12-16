> Machine translation (fr) of "Real-Time Spoken Instruction Following and Translation in Ugandan Languages" by Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma, Yiga Gilbert, Ernest Tonny Mwebaze, John Quinn, https://aclanthology.org/2026.africanlp-main.20/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Suivi et traduction en temps réel d'instructions orales dans les langues d'Ouganda

Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma, Yiga Gilbert, Ernest Tonny Mwebaze, John Quinn

**Affiliations**  
Benjamin Akera, Tim Wenjie Hu, Patrick Walukagga, Evelyn Nafula Ouma,  
Gilbert Yiga, Engineer Bainomugisha, Ernest Tonny Mwebaze and John Quinn  
Sunbird AI, Kampala, Uganda  
Corresponding Authors: (info, bakera)@sunbird.ai

## Résumé

De nombreuses langues sont principalement parlées plutôt qu'écrites, et pour apporter les avantages des LLM aux locuteurs de ces langues, il est essentiel que les modèles répondent à la modalité vocale. L'approche typique est de cascader les modèles ASR, LLM et TTS ensemble, bien que cela se traduise par des systèmes à latence élevée, ce qui les rend impropres à l'interaction naturelle en temps réel. Nous décrivons les résultats obtenus en prenant la partie encodeur d'un modèle basé sur Whisper entraîné pour reconnaître dix langues communes en Ouganda, et en utilisant l'architecture Ultravox pour projeter sa sortie directement dans l'espace d'incorporation d'entrée d'un modèle de texte basé sur Qwen 3 32B, également entraîné pour comprendre ces langues. Le résultat est un LLM de parole avec une haute exactitude et une très faible latence. Pour la plupart des invites vocales, nous pouvons commencer à diffuser une réponse textuelle en aussi peu que 50 ms, et une réponse audio vocale en environ une seconde, rendant possible pour la première fois une interaction vocale en temps réel avec un LLM dans ces langues. Le modèle est disponible en open source sur Hugging Face.

## 1 Introduction

Les LLM de la parole revêtent une importance particulière pour les langues qui sont principalement parlées plutôt qu'écrites. Lorsqu'une application pratique nécessite une entrée vocale dans un LLM dans une langue à faibles ressources, la méthode la plus courante est d'entraîner séparément un modèle de reconnaissance vocale (ASR) et éventuellement un modèle de traduction automatique (MT), puis de les enchaîner simplement de manière à ce que le texte soit entré dans le LLM. Les inconvénients de cette approche sont que (1) la latence est élevée, car les modèles ASR et MT doivent à leur tour terminer la génération de jetons avant que le LLM puisse commencer ; (2) les erreurs sont amplifiées le long de la cascade de modèles, conduisant souvent à des sorties nonsensiques dans le cas des langues à ressources limitées.

p01-01.png

Figure 1 : Architecture de LLM de parole au style Ultravox : les états de l'encodeur Whisper sont projetés par un projecteur entraînable dans l'espace d'intégration d'entrée du modèle de texte, afin que les invites de parole et de texte puissent être concaténées. La TTS est optionnelle.

Dans ce travail, nous appliquons des résultats récents sur le couplage des modèles ASR et LLM à un niveau plus profond que les jetons de texte à un contexte de faible ressource, spécifiquement les langues ougandaises et d'Afrique de l'Est. L'architecture Ultravox (Fixie AI, 2024) est un projecteur multimodal linéaire qui prend un embedding de haute dimension de la partie encodeur d'un modèle ASR et le mappe à la dimension d'entrée d'un LLM. Le modèle LLM de parole fusionnée qui en résulte est entraîné de manière à ce que la sortie soit la même, que les invites soient entrées sous forme de texte ou lues sous forme de parole.

En commençant par entraîner à la fois un modèle ASR et un LLM textuel multilingue pour nos langues d'intérêt (Luganda, Runyankore, Acholi, Ateso et Lugbara), nous appliquons ensuite cette approche de projecteur multimodal pour créer un seul modèle de parole capable de répondre directement aux prompts audio, sans avoir besoin d'une étape distincte d'ASR. Nous démontrons que cela aboutit à un modèle qui présente une latence très faible et une grande exactitude pour la traduction de la parole et le suivi des instructions.

Les contributions du présent document sont les suivantes :

Nous décrivons le développement du premier modèle LLM de parole, à notre connaissance, capable de traduction en temps réel et de réponses à des instructions vocales dans certaines langues africaines.

Plutôt que d'ajouter un adaptateur Ultravox à un LLM prêt à l'emploi tel que Gemma ou Llama, nous démontrons comment cela peut être appliqué à un nouveau LLM multilingue et à des modèles ASR entraînés séparément pour avoir une compréhension de plusieurs nouvelles langues.

Nous étendons le pipeline d'entraînement pour Ultravox, spécifiquement sur l'utilisation de l'optimisation des politiques relatives de groupe pour le post-entraînement du LLM.

En outre, nous mettons le modèle à disposition du public, ce qui, nous l’espérons, permettra de progresser vers d’importantes applications de la parole, par exemple dans l’éducation, les soins de santé et la traduction en temps réel.

## 2 Travaux connexes

Modèles de langage de la parole: Les travaux récents ont dépassé les pipelines ASR-LLM en cascade pour se rapprocher de la compréhension de la parole de bout en bout. Qwen Audio (Chu et al., 2023) et Qwen2-Audio (Chu et al., 2024) étendent la famille Qwen LLM avec des encodeurs audio démontrant de fortes performances sur les tâches de reconnaissance vocale, de traduction et de raisonnement audio dans plusieurs langues. Moshi introduit un système de dialogue parlé en duplex intégral capable d'écoute et de parole simultanées avec des latences inférieures à 200 ms (Défossez et al., 2024). Plus pertinent pour notre travail, Ultravox (Fixie IA, 2024) projette les sorties de l'encodeur Whisper directement dans l'espace de plongement d'un LLM via un projecteur multimodal léger, évitant ainsi une transcription explicite tout en préservant la flexibilité d'utiliser n'importe quelle architecture de base LLM à poids ouvert. Nous adoptons cette architecture pour sa modularité : l'encodeur audio et le LLM peuvent être entraînés indépendamment, puis alignés par le biais du projecteur seul.

Faibles ressources et ASR des langues africaines: Alors que les modèles à grande échelle comme Whisper (Radford et al., 2023) et MMS (Pratap et al., 2024) comprennent certaines langues africaines, la couverture reste clairsemée et la performance est nettement inférieure aux langues à ressources élevées. Des efforts récents ont produit des jeux de données ciblés tels que SALT (Owomugisha et al., 2023 ; Nakatumba-Nabende et al., 2024), Commonvoice (Ardila et al., 2020), Flores et le projet NLLB (Pratap et al., 2024), permettant des modèles ajustés avec une exactitude sensiblement améliorée. Cependant, ces progrès en ASR n'ont pas encore été couplés avec des LLM capables de comprendre et de générer du texte dans ces langues. À notre connaissance, aucun travail antérieur n'a appliqué des architectures de LLM natives de la parole aux langues africaines régionales. Les LLM de parole existants se concentrent principalement sur les langues bien dotées ou s'appuient sur la traduction vers l'anglais comme étape intermédiaire. Nous relions des composants entraînés indépendamment: un encodeur Whisper affiné sur 10 langues ougandaises et un LLM avec une compréhension native de ces langues, permettant une interaction orale directe sans erreurs en cascade ni goulets d'étranglement de traduction. Notre système atteint une exactitude comparable à l'approche en cascade, mais avec une latence extrêmement faible allant jusqu'à 50ms au premier token.

## 3 Modèle

Notre architecture (Figure 1) suit la conception Ultravox (Fixie AI, 2024), comprenant trois composants : (1) un encodeur audio qui convertit la parole en représentations continues, (2) un projecteur multimodal qui mappe ces représentations dans l'espace de plongement du LLM, et (3) un grand modèle de langage qui génère du texte conditionné par l'audio projeté. En suivant une taxonomie récente (Arora et al., 2025), notre système peut être caractérisé comme un modèle de langage adapté à la parole : un LLM enrichi d'un encodeur vocal qui traite l'audio directement, plutôt que de recourir à un ASR en cascade.

Encodeur audio. Nous utilisons l'encodeur d'un modèle Whisper Large V3 (Radford et al., 2023) affiné sur dix langues ougandaises. Étant donné un audio d'entrée, l'encodeur produit une séquence d'états cachés h ∈ RT ×1280, où T dépend de la durée de l'audio. La partie décodeur du modèle Whisper est écartée; le LLM multilingue plus grand que nous ajoutons ci-dessous devient le nouveau décodeur. L'encodeur prend un audio à 16 KHz, utilisé pour calculer un spectrogramme log Mel de 80 dimensions sur des fenêtres de 25 ms avec un pas de 10 ms. Les couches de l'encodeur Whisper sous-échantillonnent la dimension temporelle d'un facteur de 2, de sorte que chaque trame de l'encodage résultant représente 20 ms d'audio.

Projecteur multimodal. Le projecteur relie les espaces de représentation audio et texte. Suivant Ultravox, nous appliquons d'abord une opération d'empilage qui concatène 8 trames adjacentes, réduisant la longueur de la séquence à 6,25 trames par seconde tout en augmentant la dimensionnalité à 1280 × 8 = 10240. C'est crucial pour l'efficacité : les sorties brutes de l'encodeur produiraient autrement des séquences trop longues pour l'attention du LLM. Les caractéristiques empilées passent par un MLP à deux couches avec activation SwiGLU et normalisation RMS, produisant des embeddings adaptés à la dimension cachée du LLM.

Le projecteur est entraîné pour minimiser la perte d'entropie croisée sur les jetons de transcription. De plus, nous utilisons la divergence KL pour encourager les embeddings audio projetés à correspondre aux embeddings textuels de transcriptions équivalentes, assurant ainsi l'alignement des modalités. Le but de cet entraînement est que le LLM devrait produire des logits de sortie similaires pour un énoncé de prompt d'entrée donné, indépendamment du fait que ces mots soient sous forme textuelle ou parlée.

Modèle de langage. Nous utilisons Sunflower-32B (Akera et al., 2025), basé sur Qwen 3 32B et adapté aux langues ougandaises par préentraînement continu et ajustement par instructions sur un corpus de données de langues ougandaises. Pendant l'inférence, les plongements audio projetés remplacent les jetons de substitution dans la séquence d'entrée, et le LLM génère du texte de manière autorégressive.

Synthèse vocale de texte. La sortie en synthèse vocale de texte est facultative, mais préférée pour permettre une interaction entièrement orale avec le modèle. Nous utilisons une version de SparkTTS ajustée finement pour produire de la parole en anglais ougandais, luganda, acholi, lugbara, runyankole et ateso, puis appliquons des optimisations d'inférence pour diffuser l'audio phrase par phrase avec une latence de quelques centaines de millisecondes.

## 4 Entraînement

Chaque composant est entraîné indépendamment avant l'alignement du projecteur.

## 4.1 Encodeur audio

Le modèle Whisper Large V3 a été affiné sur l’ensemble de données SALT (Owomugisha et al., 2023), qui fournit la parole transcrite dans dix langues courantes en Ouganda: anglais, luganda, Acholi, Lugbara, Ateso, Runyankole, Lumasaba, Lusoga, swahili et kinyarwanda. L'entraînement a intégré des jetons spécifiques à chaque langue, permettant une reconnaissance consciente des langues sans identification explicite comme étape de prétraitement. Le modèle résultant atteint un taux d'erreur de mot (WER) de 1,8 % en anglais, de 14,2 % en luganda et de 11,1 % en kinyarwanda. Une variante entraînée sur environ 1 400 heures de parole en kinyarwanda a obtenu un WER de 7,1 %, se classant première dans la compétition Digital Umuganda ASR.

## 4.2 Modèle de langage

Sunflower-32B (Akera et al., 2025) s'appuie sur Qwen 3 grâce à un pré-entraînement continu sur environ un milliard de caractères de texte en langues ougandaises, y compris des livres numérisés, des transcriptions et des corpus parallèles dans 31 langues. Le modèle subit ensuite un ajustement fin supervisé avec LoRA pour le suivi des instructions, en mettant l'accent sur les tâches de traduction, suivi par un apprentissage par renforcement via l'optimisation des préférences directes pour réduire les hallucinations. Sur les benchmarks de traduction, Sunflower-32B atteint des performances de pointe dans 24 des 31 langues ougandaises, dépassant GPT-4o et Gemini 2.5 Pro dans les deux directions xx→eng et eng→xx.

## 4.3 Alignement du projecteur

Avec l'encodeur et le LLM gelés, nous entraînons uniquement le projecteur sur des données de transcription de parole appariées à partir de SALT. L'entraînement suit un format basé sur le chat où chaque exemple est structuré comme :

p03-01.png

Nous modifions la recette d'entraînement d'Ultravox pour utiliser une invite spécifique pour la traduction (« Translate to [language]: [text to be translated] ») qui correspond aux modèles d'ajustement par instructions du LLM Sunflower. Cela garantit que le LLM reconnaît le cadrage de la tâche à partir de son entraînement antérieur, réduisant la charge sur le projecteur pour apprendre à la fois l'alignement des modalités et la spécification de la tâche simultanément.

Le marqueur <|audio|> est remplacé par des intégrations audio projetées pendant le passage avant.

Nous utilisons des invites tenant compte de la langue, en insérant le nom de la langue détectée (par exemple, "Luganda", "Acholi") pour fournir au modèle un contexte de langue explicite.

La perte est calculée uniquement sur les jetons de réponse de l'assistant ; les jetons système et utilisateur sont masqués. Cela concentre l'apprentissage sur la tâche de transcription plutôt que sur la reconstruction du prompt. Les échantillons audio sont filtrés pour des durées comprises entre 0,5 et 25 secondes.

Nous nous entraînons pendant 2 époques avec une taille de lot de 4 et une accumulation de gradient sur 8 étapes (taille de lot effective 32). Nous utilisons AdamW avec un taux d'apprentissage de 2 × 10-5, un programme de décroissance cosinus, et 500 étapes d'échauffement.

Optionnellement, nous appliquons LoRA à l'encodeur et au LLM pour un ajustement fin conjoint : rang 32 pour les couches d'attention de l'encodeur audio, et rang 64 pour les projections d'attention et feed-forward du LLM. Cela permet une adaptation limitée des backbones gelés tout en gardant les coûts de calcul gérables.

## 4.4 Post-entraînement du LLM

Le LLM ajusté par instruction (Section 4.2) répond parfois de manière conversationnelle aux invites plutôt que de suivre l'instruction de tâche littérale. Par exemple, étant donné "Transcribe: Tell me a story about a goat", le modèle peut générer une histoire plutôt que de répéter le texte d'entrée. Ce comportement, bien qu'inhérent pour la réponse aux questions, dégrade les performances pour les tâches de transcription et de traduction où une sortie verbatim est requise. Nous abordons cela à travers un entraînement en deux étapes. Tout d'abord, nous effectuons un ajustement fin supervisé sur des exemples associant des invites à la sortie textuelle attendue. Ceci établit le comportement de base de la transcription. Deuxièmement, nous appliquons l'optimisation de la politique relative de groupe (GRPO) (Guo et al., 2025) avec une fonction de récompense basée sur la distance d'édition négative entre la sortie du modèle et la transcription attendue. Pour chaque invite, nous générons plusieurs complétions et récompensons celles qui ont une distance de Levenshtein inférieure à la cible, pénalisant les écarts jusqu'à un maximum de 100 caractères. Cette phase d'apprentissage par renforcement renforce l'adhérence du modèle à la transcription littérale même lorsque l'entrée ressemble à une question ou une instruction.

## 5 Résultats

Nous évaluons la transcription (WER) et la traduction de la parole (BLEU) dans les ensembles de tests SALT, couvrant 10 paires de langues pour la traduction (5 directions xx→eng et 5 eng→xx) et 8 langues pour la transcription.

Tableau 1 : Qualité de traduction de la parole (BLEU ↑). Notre modèle : Ultravox. En cascade : transcription Whisper suivie de la traduction Sunflower. Texte uniquement : Sunflower traduisant le texte de vérité terrain (limite supérieure de l'oracle).

p04-01.png

Traduction de la parole. Le tableau 1 compare notre modèle Ultravox avec deux lignes de base : (1) un système en cascade qui transcrit avec Whisper puis traduit avec Sunflower, et (2) un oracle qui traduit à partir du texte de référence. Notre modèle atteint des performances similaires à la ligne de base en cascade pour la plupart des paires de langues (Tableau 1), obtenant un score de 38,2 BLEU pour Luganda→Anglais contre 38,3 pour le système en cascade. Nous pouvons donc égaler l'exactitude de traduction d'un système en cascade, mais avec une latence très faible, permettant la traduction de la parole en temps réel dans ces langues pour la première fois.

Suivi des instructions. Un avantage clé de notre architecture est que le modèle généralise naturellement au-delà des tâches de transcription et de traduction observées lors de l'entraînement du projecteur. Lorsque nous omettons toute instruction textuelle et fournissons au modèle une consigne constituée uniquement d'audio de parole, il adopte par défaut le comportement d'un assistant conversationnel, ce qui permet une interaction vocale de forme libre. Le tableau 2 montre un exemple où le modèle répond à une question factuelle en Luganda. Cette capacité émergente découle du fait que nous nous entraînons uniquement sur des jetons de réponse, ce qui permet aux capacités de suivi des instructions du LLM de se transférer directement à la modalité de la parole.

Transcription. Le tableau 3 compare notre modèle avec le modèle encodeur-décodeur complet de Whisper entraîné sur des données identiques. Pour la transcription pure, notre modèle sous-performe Whisper, comme prévu: nous écartons le décodeur de Whisper (optimisé pour la transcription) en faveur d'un LLM à usage général qui permet des capacités plus larges. Lorsque nous examinons le schéma des erreurs, les taux d'erreur de mot plus élevés qui en résultent ont deux causes. Premièrement, le modèle a tendance à répondre de manière conversationnelle lorsqu'on lui demande de transcrire de la parole contenant une question ou quelque chose qui ressemble à une instruction. Deuxièmement, le modèle paraphrase souvent le sens de ce qui a été dit dans le texte, plutôt qu'une transcription textuelle mot à mot. Les premières expériences que nous avons menées avec Group Relative Policy Optimization indiquent que cet écart peut être réduit, ce qui sera au centre des travaux futurs.

Tableau 2 : Exemple de réponse du modèle lorsqu'on lui donne une invite audio en luganda. Lorsqu'on lui donne une invite audio sans instruction textuelle, le modèle répond par défaut comme un assistant conversationnel. La réponse est générée directement à partir de l'audio, sans aucune étape ASR séparée.

p05-01.png

Tableau 3 : Qualité de la transcription (WER ↓, médiane %). Les valeurs de Whisper proviennent d'un modèle encodeur-décodeur standard entraîné sur les mêmes données. Notre modèle échange l'exactitude de la transcription contre la flexibilité pour prendre en charge différentes tâches et une latence plus faible.

p05-02.png

Latence. Le tableau 4 rapporte la latence d'inférence mesurée sur un GPU A100-80GB en utilisant vLLM. Notre modèle atteint un temps médian jusqu'au premier jeton (TTFT) de 55 ms après la phase de préchauffage, ce qui permet une sortie en continu réactive. La première requête après le démarrage à froid entraîne une latence de ∼8s en raison du chargement du modèle et de l'initialisation du cache KV; les requêtes suivantes bénéficient de la mise en cache des préfixes (taux de réussite > 85%).

Tableau 4 : Latence sur A100-80GB. Le temps jusqu'au premier jeton (TTFT) mesure le délai côté serveur entre la réception de la requête et la génération du premier jeton. Le système en cascade ne peut pas produire de sortie tant que Whisper n'est pas terminé, ce qui rend le TTFT réel indéfini. Exclut le démarrage à froid (∼8s).

p05-03.png

La ligne de base en cascade ne peut pas diffuser la sortie tant que Whisper n'a pas terminé la transcription complète. L'architecture encodeur-décodeur de Whisper traite l'ensemble du contexte audio de manière non causale, excluant ainsi une sortie incrémentale (Radford et al., 2023). Cette contrainte architecturale entraîne des latences dépassant une seconde pour des énoncés typiques, soit un ordre de grandeur plus lent que notre modèle de bout en bout. Cette différence est essentielle pour les applications en temps réel telles que la traduction en direct et les assistants vocaux.

## 6 Limites

Plusieurs limitations méritent d'être discutées. Premièrement, l'exactitude de la transcription est à la traîne par rapport au modèle Whisper autonome, reflétant le compromis entre latence et fidélité lors du rejet du décodeur. Les mesures d'atténuation potentielles incluent l'ajout d'un autre encodeur de parole, par exemple basé sur Wav2Vec2, et la concaténation des embeddings d'entrée ensemble pour une représentation plus riche de l'audio d'entrée. Deuxièmement, le modèle paraphrase parfois des énoncés ou répond de manière conversationnelle aux questions plutôt que de transcrire mot à mot. Ces comportements sont hérités du LLM ajusté aux instructions et peuvent être partiellement atténués par l'apprentissage par renforcement, comme le montre le Tableau 3. Enfin, notre évaluation se concentre sur la traduction et la transcription ; la capacité du modèle à gérer des instructions parlées plus complexes (par exemple, dialogue à plusieurs tours, raisonnement sur l'audio) reste inexplorée.

Considérations d'efficacité. Notre modèle nécessite un GPU A100-80GB pour l'inférence, ce qui limite l'accessibilité dans des contextes aux ressources limitées. Plusieurs pistes existent pour améliorer l'efficacité :

1. Quantification via GPTQ ou AWQ pourrait réduire les besoins en mémoire à 20 Go (quantification 4 bits) avec une perte de qualité minimale.

2. Petits backbones : L’architecture modulaire permet une mise à l’échelle indépendante de chaque composant. L'utilisation de Whisper Small ou Medium avec un LLM de 7B-14B réduirait les exigences de mémoire de 80 Go à moins de 20 Go, avec des compromis attendus en matière d'exactitude de transcription pour les langues moins dotées en ressources.

3. Distillation: Le projecteur de parole pourrait potentiellement être transféré à un LLM étudiant plus petit. Nous laissons l'évaluation systématique de ces compromis d'efficacité aux travaux futurs, mais notons que la modularité de notre architecture rend de telles adaptations simples.

## 7 Conclusion

Nous avons présenté le premier grand modèle de langage natif de la parole pour les langues ougandaises, combinant un encodeur Whisper affiné sur SALT avec le modèle de langage Sunflower-32B via le projecteur multimodal Ultravox. Notre modèle répond aux instructions de parole libre et atteint une qualité de traduction équivalente à celle de Whisper→LLM en cascade, tout en réduisant le temps jusqu'au premier jeton de plus d'une seconde à 55 millisecondes, permettant pour la première fois des applications de streaming en temps réel dans ces langues. Notre évaluation se concentre sur la transcription et la traduction en un seul tour ; les dialogues multi-tours, la réponse aux questions orales et le suivi des instructions contraintes restent à évaluer systématiquement, en attendant le développement de benchmarks spécifiques pour les langues ougandaises. Néanmoins, les preuves qualitatives suggèrent que les capacités conversationnelles du LLM se transfèrent efficacement à la modalité de la parole.

Les travaux futurs permettront d’étendre la couverture à d’autres langues africaines, d’améliorer la fidélité de la transcription grâce à l’apprentissage par renforcement et de réduire la latence TTS pour permettre une conversation full-duplex. Nous publions nos modèles pour soutenir d'autres recherches sur les LLM natifs de la parole pour les langues à faibles ressources.

## Remerciements

Nous reconnaissons la contribution des linguistes, éducateurs et traducteurs de l'Université Makerere, dont l'expertise a rendu ce jeu de données possible. Nous remercions également l'équipe Ultravox pour leur excellent travail open source, ainsi que les évaluateurs anonymes dont les commentaires ont amélioré l'article.

## Notes

1 https://www.kaggle.com/competitions/kinyarwanda-automatic-speech-recognition-track-b

## Références

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, and 1 others. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the twelfth language resources and evaluation conference, pages 4218-4222.

Siddhant Arora, Kai-Wei Chang, Chung-Ming Chien, Yifan Peng, Haibin Wu, Yossi Adi, Emmanuel Dupoux, Hung-Yi Lee, Karen Livescu, and Shinji Watanabe. 2025. On the landscape of spoken language models: A comprehensive survey. arXiv preprint arXiv:2504.08528.

Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, and 1 others. 2024. Qwen2-audio technical report. arXiv preprint arXiv:2407.10759.

Yunfei Chu, Jin Xu, Xiaohuan Zhou, Qian Yang, Shiliang Zhang, Zhijie Yan, Chang Zhou, and Jingren Zhou. 2023. Qwen-audio: Advancing universal audio understanding via unified large-scale audio-language models. arXiv preprint arXiv:2311.07919.

Alexandre Défossez, Laurent Mazaré, Manu Orsini, Amélie Royer, Patrick Pérez, Hervé Jégou, Edouard Grave, and Neil Zeghidour. 2024. Moshi: a speech-text foundation model for real-time dialogue. arXiv preprint arXiv:2410.00037.

Fixie AI. 2024. Ultravox: A fast multimodal llm for real-time voice. https://github.com/fixie-ai/ultravox. Accessed: 2025-12-19.

Daya Guo, Dejian Yang, Haowei Zhang, Junxiao Song, Ruoyu Zhang, Runxin Xu, Qihao Zhu, Shirong Ma, Peiyi Wang, Xiao Bi, and 1 others. 2025. Deepseek-r1: Incentivizing reasoning capability in llms via reinforcement learning. arXiv preprint arXiv:2501.12948.

Joyce Nakatumba-Nabende, Claire Babirye, Peter Nabende, Jeremy Francis Tusubira, Jonathan Mukiibi, Eric Peter Wairagala, Chodrine Mutebi, Tobius Saul Bateesa, Alvin Nahabwe, Hewitt Tusiime, and 1 others. 2024. Building text and speech benchmark datasets and models for low-resourced east african languages: experiences and lessons. Applied AI Letters, 5(2):e92.

Isaac Owomugisha, Benjamin Akera, Ernest Tonny Mwebaze, and John Quinn. 2023. Multilingual model and data resources for text-to-speech in ugandan languages. In 4th Workshop on African Natural Language Processing.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, and 1 others. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1-52.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492-28518. PMLR.
