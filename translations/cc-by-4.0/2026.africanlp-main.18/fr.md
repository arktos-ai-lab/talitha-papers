> Machine translation (fr) of "Kunnafonidilaw ka Cadeau: an ASR dataset of present-day Bambara" by Yacouba Diarra, Panga Azazia Kamaté, Nouhoum Souleymane Coulibaly, Michael Leventhal, https://aclanthology.org/2026.africanlp-main.18/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kunnafonidilaw ka Cadeau : un jeu de données ASR du Bambara actuel

Yacouba Diarra, Panga Azazia Kamaté, Nouhoum Souleymane Coulibaly, Michael Leventhal

**Affiliations**  
Yacouba Diarra, Panga Azazia Kamaté,  
Nouhoum Souleymane Coulibaly, Michael Leventhal  
RobotsMali AI4D Lab, Bamako, Mali; Correspondence: 

## Résumé

Nous présentons Kunkado, un jeu de données ASR Bambara de 160 heures compilé à partir des archives radiophoniques maliennes pour capturer la parole spontanée d'aujourd'hui sur une large gamme de sujets. Il inclut l'alternance codique, les disfluences, le bruit de fond et les locuteurs se chevauchant que les systèmes ASR pratiques rencontrent en utilisation réelle. Nous avons affiné les modèles basés sur Parakeet sur un sous-ensemble de 33,47 heures révisé par des humains et appliqué une normalisation pragmatique des transcriptions pour réduire la variabilité dans le formatage des nombres, les balises et les annotations de commutation de code. Évalué sur deux ensembles de test du monde réel, l'affinage avec Kunkado réduit le WER de 44,47 % à 37,12 % sur l'un et de 36,07 % à 32,33 % sur l'autre. En évaluation humaine, le modèle résultant surpasse également un système comparable avec la même architecture entraîné sur 98 heures de parole plus propre et moins réaliste. Nous publions les données et les modèles pour soutenir une reconnaissance automatique de la parole robuste pour les langues principalement orales.

## 1 Introduction

La disponibilité des données pour la reconnaissance automatique de la parole (ASR) pour la langue bambara a augmenté de manière significative cette année. Pendant environ trois ans, Jeli-ASR (Diarra et al., 2022), un corpus de 30 heures de narrations de griots transcrites, avait été le seul jeu de données ASR ouvert pour le bambara, mais fin 2025, une équipe du RobotsMali AI4D Lab a publié un jeu de données de 612 heures dans le cadre du projet African Next Voices (ANV) (Diarra et al., 2025a), augmentant la quantité de données ouvertes disponibles d'un facteur de 20x. Dans les deux cas, l'audio a été enregistré pendant le projet dans un environnement relativement contrôlé avec un contrôle de qualité cohérent avant la transcription.

Le coût et les défis de la collecte sur le terrain ont conduit à de nombreuses initiatives visant à augmenter les données de parole pour les langues peu dotées (LRL) soit en alignant des données déjà enregistrées telles que des lectures bibliques (Black, 2019; Pratap et al., 2023) soit en employant des techniques de génération synthétique (DeRenzi et al., 2025). La première nécessite un modèle acoustique prétrainé pour produire des alignements entre les caractéristiques acoustiques et les phonèmes correspondants dans un long transcript (Tsoukala et al., 2023) ou un ensemble aligné existant pour entraîner un synthétiseur de parole à générer des phones à partir du transcript et à trouver ces phones dans l'audio (Black, 2019). Les données de parole synthétique peuvent être utiles pour l'entraînement à la robustesse, mais leur valeur est significativement inférieure à celle de la parole réelle. Cela augmente également le risque de propagation des biais dans la distribution génératrice dans les modèles entraînés (Rosenberg et al., 2019; Moslem, 2024).

Le sexe et l'âge sont habituellement les principales préoccupations en ce qui concerne la représentativité du jeu de données. La naturalité dans la parole spontanée est souvent négligée même si c'est un facteur tout aussi important pour créer un jeu de données qui représente véritablement la parole dans toutes ses dimensions. De nombreux projets organisent les données en suivant les directives qui entravent la capture de la parole spontanée, cherchant à minimiser ou à interdire les commutations de code, le bruit de fond, l'argot et les constructions non grammaticales. De telles directives réduisent l'utilisabilité des modèles pour des scénarios de déploiement dans le monde réel (Diarra et al., 2025a), car ces phénomènes reflètent les réalités des interactions quotidiennes et l'évolution linguistique de nombreuses langues peu dotées. La parole quotidienne dans de nombreuses langues africaines présente des taux élevés de changements de langue inter-phrastiques et intra-phrastiques, à la fois entre les langues africaines et avec les langues coloniales à ressources élevées. L'alternance codique peut permettre aux modèles d'utiliser la langue bien dotée qui apparaît constamment dans les phrases et les conversations pour améliorer l'exactitude sur le LRL.

Parmi les LRL, les langues à prédominance orale (POL) constituent un sous-ensemble important où la parole, à l'exclusion presque complète de l'écriture, a été et reste le moyen dominant de transmission des connaissances. Le bambara, comme la plupart des langues africaines, est une langue à dominante orale. Pour beaucoup de ces langues, les émissions de radio et de télévision constituent le seul corpus de parole naturelle facilement disponible. Cette ressource inclut la musique de fond et de premier plan, divers types de bruit, et des appels téléphoniques dans lesquels le public intervient dans la conversation, apportant une variété d'accents et de dialectes (Doumbouya et al., 2021). Cette source abondante de données est rarement exploitée en raison des nombreux défis liés à la transcription de telles conversations imprévisibles et parce qu'elle implique de renoncer au contrôle des sujets et de la qualité audio.

Dans cet article, nous présentons Kunkado, un jeu de données ASR transcrit de 160 heures, compilé à partir d'archives radio. Le titre de cet article, Kunnafonidilaw ka cadeau, peut être traduit par « Le cadeau des médias ». C'est également un bon exemple du code-switching quotidien en Bambara, le mot cadeau étant un emprunt direct au français. L'ensemble des données a été transcrit automatiquement, avec 25% corrigés par des humains. Nous rapportons une évaluation humaine effectuée sur un modèle entraîné avec le sous-ensemble révisé de Kunkado, comparant ce résultat à celui du même modèle entraîné avec une quantité beaucoup plus grande de données soigneusement sélectionnées. (voir section 4). Dans la section suivante, nous partageons des observations sur la gestion de l'alternance codique et des nombres et comment des compromis peuvent être faits entre la cohérence et la simplicité dans la transcription.

## 2 Caractéristiques de Kunkado

Collecte et segmentation audio : Nous avons obtenu environ 300 heures d'enregistrements de diffusion de 4 stations de radio maliennes. Après segmentation, nous n'avons conservé que les segments dont la durée est comprise entre 600 millisecondes et 45 secondes. Nous avons publié, sur Hugging Face, 118 925 segments totalisant 161,15 heures. Environ 94 % des segments ont une durée inférieure à 15 secondes. La durée moyenne des segments est de 4,9 secondes.

Pour la segmentation audio, nous avons utilisé une méthode simple basée sur le seuil d’énergie implémentée via la fonction split_on_silence de la bibliothèque pydub (Robert, 2018). Cette fonction effectue la segmentation en analysant l'énergie efficace (RMS) de l'audio et en divisant le signal lorsque l'énergie tombe en dessous d'un seuil de volume absolu prédéfini. Plus précisément, nous avons utilisé les paramètres min_silence_len = 600 millisecondes et silence_thresh = -35 dBFS. Cette configuration a assuré que le flux audio n'était divisé que lorsque l'intensité sonore du signal est tombée en dessous de -35 dB par rapport au volume maximal possible pour une durée minimale de 600 millisecondes.

Bien que ce type de segmentation par approximation du silence soit beaucoup plus rapide que les méthodes modernes fondées sur la détection de l'activité vocale et ne rejette aucune partie de l'enregistrement original — autrement dit, il se contente de trouver des points de coupure en fonction des paramètres donnés, ce qui donne segments_duration = original_duration —, il produit également une segmentation et des coupures de parole bien plus grossières. Nous avons modélisé ces coupures lors de la transcription (voir Tableau 1).

Estimation du bruit : Nous calculons le rapport signal-bruit (RSB) comme une estimation du niveau de bruit/signal non-parole dans le jeu de données segmenté, en utilisant les mêmes seuils d'implémentation et de classification définis par Diarra et al.. 69,2% des segments se situent au-dessus de la catégorie Haut SNR (>15 dB). Bien qu'ils présentent une quantité considérable d'informations acoustiques non vocales, cette mesure SNR relativement bonne s'explique par le fait que le volume de ces événements est nettement inférieur à celui de la parole, les émissions étant enregistrées avec un équipement professionnel. Les mesures démontrent que les données radio sont une source de qualité pour créer des jeux de données de parole (Doumbouya et al., 2021). La figure 1 montre la distribution de densité des valeurs de RSB dans le jeu de données.

p02-01.png

Figure 1 : Distribution de densité des valeurs du rapport signal/bruit dans Kunkado. Ce graphique inclut les deux sous-ensembles.

Transcription : Nous avons repensé la transcription, visant à mieux adapter les exigences de la tâche au niveau de compétence des annotateurs disponibles pour nous et à accélérer le processus. Nous avons utilisé le processus décrit dans Diarra et al., redéfinissant l'annotation des segments comme une première tâche de révision où l'objectif est de corriger une transcription automatique générée par le modèle RobotsMali/soloni-114m-tdt-ctc-v0 Bambara ASR et de s'assurer qu'elle est conforme à nos lignes directrices.

p03-01.png

Tableau 1 : Étiquettes/Annotations pour les événements acoustiques et linguistiques capturés dans Kunkado

Nos lignes directrices indiquent aux annoteurs de transcrire les nombres avec des chiffres hindo-arabes, contrairement à la pratique orthodoxe de l'ASR où les nombres sont écrits comme des mots. L'écriture des chiffres accélère la transcription, réduit l'ambiguïté potentielle dans l'analyse de la quantité, simplifie le traitement en aval et est plus facilement validée par les réviseurs humains. Nous avons également créé des données pour la comparaison des approches de formatage des nombres dans les systèmes ASR de bout en bout, ce qui reste un défi même dans les langues bien dotées en ressources (Huber et Waibel, 2025). Les annotateurs ont été instruits d'utiliser 13 balises pour capturer autant d'informations acoustiques et linguistiques que possible. L'alternance codique vers le français a été transcrite en utilisant l'orthographe française, ignorant l'existence des orthographes bambaraïsées couramment, mais de manière incohérente, utilisées pour de nombreux mots et expressions français. L'alternance codique vers l'arabe a également suivi ce principe, bien que translittérée en alphabet latin. Une norme de translittération n'a pas été appliquée en raison des connaissances spécialisées requises et de la complexité que cela aurait ajoutée à la tâche d'annotation. Bien que le français soit souvent tissé dans le bambara de diverses manières, l'arabe est généralement limité à un petit ensemble d'expressions islamiques stéréotypées, bien que celles-ci soient utilisées fréquemment. Le tableau 1 présente la liste complète des tags et leurs significations. D'autres règles sur les noms propres, les acronymes et les mots écrits en toutes lettres sont similaires à celles utilisées dans le projet ANV Bambara (Diarra et al., 2025a). Bien que les annotateurs n'étaient pas tenus de suivre une seule orthographe standard du bambara, ils ont utilisé le dictionnaire Bamadaba (Vydrin, 2022) comme référence principale. Les annotateurs ont utilisé la même interface d'annotation de données décrite dans (Diarra et al., 2025a).

Malgré la complexité accrue en matière d'étiquetage et d'alternance codique, notre équipe de sept annotateurs a pu corriger 39,3 heures de segments en environ 1260 heures de travail humain, ce qui donne un ratio de 32x, un peu plus rapide que le point de référence de 36x rapporté dans l'étude sur l'analyse des coûts de transcription par (Diarra et al., 2025b) qui a utilisé le même modèle pour générer les transcriptions automatisées. Nous supposons que l'orthographe plus flexible et l'utilisation de chiffres plutôt que des nombres orthographiés ont contribué à cette différence 4x.

## 3 Expériences ASR

Nous avons effectué un ajustement fin de plusieurs modèles ASR Bambara, précédemment entraînés sur Jeli-ASR (Diarra et al., 2022), à partir des expériences ASR de référence de RobotsMali. Ces modèles sont basés sur la famille Parakeet de modèles ASR monolingues en anglais de NVIDIA (Rekesh et al., 2023). Nous avons évalué tous les modèles sur un ensemble de test de 5 heures prélevé à partir des données Kunkado, et Nyana-Eval, un petit jeu de données d'évaluation humaine stratifié avec seulement 45 entrées d'une durée totale de 3 minutes (Diarra et al., 2025a). Nous rapportons dans la section 4 les résultats d'évaluation automatique et humaine pour tous les modèles RobotsMali soloni, à l'exception de la version v3 pour laquelle nous rapportons uniquement les gains WER puisqu'elle ne faisait pas partie de l'évaluation humaine.

p04-01.png

Tableau 2 : Résultats de l'évaluation ASR : Nous appliquons les mêmes étapes de normalisation que celles expliquées dans la Section 3 et supprimons les balises à la fois de la référence et de la prédiction avant de calculer le WER et le CER. Les valeurs en gras mettent en évidence la meilleure performance par métrique pour chaque benchmark.

Configuration expérimentale : Nous avons utilisé 4 GPUs NVIDIA A100 avec 80 Go de VRAM chacun pour ces expériences. Nous avons affiné soloni-114m-tdt-ctc-v0 et soloni-114m-tdt-ctc-v2 dans cette étude. Les deux modèles ont une architecture hybride avec un encodeur FastConformer (Rekesh et al., 2023) et deux décodeurs entraînés conjointement : un décodeur TDT autoregressif, Token-and-Duration Transducer (Xu et al., 2023 ; Graves, 2012) et un décodeur convolutionnel entraîné avec une fonction de perte Connectionist Temporal Classification (CTC) (Graves et al., 2006). Nous nous référerons aux modèles soloni-v0 et soloni-v2. Les versions affinées de ces modèles sont identifiées sur Hugging Face comme v1 et v3, respectivement.

Données d’entraînement : Nous avons affiné les deux modèles sur l’ensemble d’entraînement du sous-ensemble de Kunkado examiné par des humains (33,47 heures). Nous avons simplifié l'apprentissage du modèle ASR en supprimant les symboles et les signes diacritiques, et en effectuant des normalisations numériques et spécifiques au Bambara à l'aide de notre package Python bambara-normalizer. Nous avons ensuite supprimé les marqueurs de commutation de code (les doubles traits de soulignement) et toute la ponctuation. Nous n'avons conservé qu'un ensemble réduit d'étiquettes d'événements acoustiques (p. ex., chevauchements, vocalisations paralinguistiques telles que le rire et la musique), qui sont modélisées pendant l'entraînement mais ignorées pendant l'évaluation. Nous avons appliqué ces étapes de normalisation après avoir remarqué que, avec seulement un peu plus de 30 heures de données d'entraînement, les modèles luttaient avec la variabilité d'annotation humaine présente dans les transcriptions de référence. Ces modèles se sont rarement améliorés au-delà de 70% WER en raison des incohérences dans les chiffres, les balises et le changement de code. Nous avons conclu qu'il faudrait beaucoup plus de données pour qu'un modèle ASR de bout en bout apprenne la tâche d'origine. Le tableau 3 contient 3 exemples de la manière dont cette normalisation simplifie la tâche.

Configurations d'entraînement : Nous avons entraîné soloni-v0 pendant 100k étapes sur 2 GPUs, avec une taille de lot de 40, en utilisant l'optimiseur AdamW et le planificateur Noam avec un facteur d'échelle de taux d'apprentissage de 0,03 et un ratio de préchauffage de 10 % (Vaswani et al., 2017). Nous avons gelé l'encodeur pour les 7 000 dernières étapes, n'entraînant que les 5M paramètres combinés des deux décodeurs.

Pour soloni-v2, entraîné sur beaucoup plus de données avec l’ensemble de données ANV, nous avons simplement entraîné tous les 114M de paramètres pour 13k étapes sur 4 GPU, avec une taille de lot de 64 et un facteur d’échelle LR de 1 et 3 000 étapes d’échauffement. Les deux modèles ont été entraînés avec la précision en virgule flottante bf16.

## 4 Évaluation & Résultats

Nous avons évalué le taux d'erreur de mot (WER) et le taux d'erreur de caractère (CER) des modèles résultants, et nous rapportons également les résultats de l'évaluation humaine menée pendant le projet Bambara ANV (Diarra et al., 2025a, Tall, 2025). Le tableau 2 présente les WER et CER des deux modèles avant et après nos expériences d'ajustement fin ; les termes entre parenthèses représentent le jeu de données sur lequel les versions non ajustées ont été entraînées et leurs identifiants de version sur Hugging Face. Puisque ces modèles ont deux décodeurs, nous ne rapportons que les meilleurs scores ; des métriques détaillées par décodeur peuvent être trouvées dans leurs cartes de modèle respectives. Les deux versions affinées réduisent le WER sur l'ensemble de test Kunkado. Soloni-v3, notre dernier modèle finement ajusté, obtient les meilleurs résultats sur les deux benchmarks.

Dans le rapport d'analyse comparative détaillé de Tall sur plusieurs modèles ASR de RobotsMali, nous avons constaté que soloni-v1 a obtenu le score d'évaluation humaine le plus élevé sur Nyana-Eval (59,5 sur 135), surpassant soloni-v2, qui a été entraîné avec 98 heures supplémentaires à partir du jeu de données African Next Voices Bambara. Tall a évalué les sorties des modèles sur une échelle de 0 à 3, où 0 indiquait des transcriptions à peine compréhensibles avec de multiples erreurs et 3 indiquait des transcriptions sémantiquement et lexicalement précises. Les scores ont été attribués en utilisant des critères tels que la fidélité sémantique et lexicale, la gestion du code-switching et des disfluences, ainsi que la reconnaissance précise des noms propres. Selon Tall, soloni-v1 montre des gains clairs dans la gestion des disfluences de la parole, des noms propres, du code-switching et des phénomènes de parole bruyante ou chevauchante qui sont courants dans les conversations naturelles en Bambara (Tall, 2025). Les modèles v3 ne sont pas inclus dans ce rapport car ils ont été finement ajustés à partir de v2 après la publication du rapport ; cependant, l'amélioration substantielle du WER dans soloni-v3 (32,33 % contre 36,07 %) suggère qu'une amélioration proportionnelle des scores humains est plausible. La Figure 2 (du rapport d'analyse comparative) classe les modèles à la fois par les scores humains et le WER. Tous ces modèles, ainsi que leurs variantes v3, sont disponibles sur le profil Hugging Face de RobotsMali.

p05-01.png

Tableau 3: Échantillon de transcriptions Kunkado avant et après normalisation

p05-02.png

Figure 2: WER vs évaluation humaine. Figure de (Tall, 2025)

## 5 Conclusion

Dans ce travail, nous présentons Kunkado, un jeu de données ASR pour le bambara de 160 heures compilé à partir d'archives radiophoniques maliennes, « le don des médias » pour le TAL du bambara, langue peu dotée (LRL), et conçu pour mieux refléter la parole naturelle actuelle. En passant de matériaux sources sélectionnés et nettoyés et de conditions d'enregistrement contrôlées à un contenu de diffusion contenant de l'alternance codique, des disfluences, un bruit de fond et un chevauchement de la parole, nous abordons une source majeure d'inadéquation de domaine qui donne souvent des modèles performants sur les données sélectionnées et nettoyées selon les métriques standard, mais peu performants sur les données et applications du monde réel. Nos expériences montrent que l'ajustement fin sur 33,47 heures de données Kunkado révisées par des humains donne des gains substantiels, et la configuration la plus performante (soloni-v3) améliore le WER à la fois sur les données de test issues de Kunkado et sur Nyana-Eval par rapport à son homologue non ajusté finement. Ces résultats soutiennent la conclusion plus large que, pour Bambara, la représentativité et le réalisme linguistique peuvent compter autant (ou plus) que les heures brutes lorsque l'objectif est l'utilisabilité dans le monde réel. En même temps, la richesse linguistique de la parole spontanée augmente la difficulté d'annotation et de modélisation, motivant des directives de transcription pragmatiques et des choix de normalisation, ainsi qu'un investissement continu dans la révision humaine. Nous publions Kunkado et les modèles associés pour encourager la recherche, les normes de qualité pilotées par la communauté et dirigées par des locuteurs natifs, ainsi que les travaux futurs sur l'évaluation et la collecte de données tenant compte de l'alternance codique et l'entraînement à partir de ressources à grande échelle telles que les émissions de radio pour les langues peu dotées, principalement orales.

## Limites

La conception du corpus Kunkado a délibérément privilégié l'authenticité linguistique de la langue bambara. Plus précisément, les données reflètent le registre le plus courant et contemporain du bambara parlé, caractérisé par des caractéristiques inhérentes aux contextes de conversation naturelle (par exemple, les podcasts, les émissions de télévision et les débats). Ces caractéristiques comprennent une alternance codique étendue, un argot répandu et des disfluences fréquentes de la parole spontanée, exactement les caractéristiques que les règles de base du projet African Next Voices nous obligeaient à exclure du jeu de données. (Diarra et coll., 2025a)

Nos expériences d'ASR ont démontré que ces complexités linguistiques ajoutées nécessitent des volumes de données significativement plus importants et une ingénierie de modèle avancée pour atteindre une performance robuste. Bien que les émissions radio, dans la région d'Afrique de l'Ouest, représentent une source de données quotidiennement générée et virtuellement inépuisable, les contraintes de ressources ont limité nos efforts d'étiquetage à seulement ≈ 40 heures dans le cadre de ce projet, en s'appuyant uniquement sur des fonds internes limités.

Les résultats convaincants de l'évaluation humaine indiquent que l'annotation et le développement continus sur des données plus authentiques pourraient accélérer considérablement le déploiement d'applications vocales haute fidélité et réelles pour les locuteurs de bambara. Pour la suite, nous plaidons pour une stratégie de conception de jeu de données pilotée par la communauté où les normes de qualité sont définies de manière organique avec une participation robuste des locuteurs natifs.

## Remerciements

Nous tenons à exprimer notre gratitude à Radio Benkouma, Mousso TV, ORTM et Radio Sahel FM pour avoir gracieusement partagé leurs archives avec nous et nous avoir permis de publier les données avec une licence open source.

## Notes

1 Le jeu de données complet est publié sous licence CC BY-SA 4.0 sur RobotsMali/kunkado sur HF

2 Nous publions toujours tous les autres modèles avec les scores WER correspondants. hf.co/RobotsMali/models

3 Notez que, comme un tiers de Nyana-Eval (15 exemples) provient de l'ensemble de test Kunkado, il existe une petite intersection entre les deux ensembles de test

## Références

Alan W Black. 2019. Cmu wilderness multilingual speech dataset. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5971-5975.

Brian DeRenzi, Anna Dixon, Mohamed Aymane Farhi, and Christian Resch. 2025. Synthetic voice data for automatic speech recognition in african languages. Preprint, arXiv:2507.17578.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, and Michael Leventhal. 2025a. Dealing with the hard facts of low-resource african nlp. Preprint, arXiv:2511.18557.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, and Michael Leventhal. 2025b. Cost analysis of human-corrected transcription for predominately oral languages. Preprint, arXiv:2510.12781.

Moussa Doumbouya, Lisa Einstein, and Chris Piech. 2021. Using radio archives for low-resource speech recognition: Towards an intelligent virtual assistant for illiterate users. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 35.

Alex Graves. 2012. Sequence transduction with recurrent neural networks. Preprint, arXiv:1211.3711.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural 'networks. In ICML 2006, volume 2006, pages 369-376.

Christian Huber and Alexander Waibel. 2025. Handling numeric expressions in automatic speech recognition. Preprint, arXiv:2408.00004.

Yasmin Moslem. 2024. Leveraging synthetic audio data for end-to-end low-resource speech translation. Preprint, arXiv:2406.17363.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and Boris Ginsburg. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. Preprint, arXiv:2305.05084.

James Robert. 2018. Pydub: Manipulate audio with a simple and easy high level interface.

Andrew Rosenberg, Yu Zhang, Bhuvana Ramabhadran, Ye Jia, Pedro J. Moreno, Yonghui Wu, and Zelin Wu. 2019. Speech recognition with augmented synthesized speech. 2019 IEEE Automatic Speech Recognition and Understanding Workshop (ASRU), pages 996-1002.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Chara Tsoukala, Kosmas Kritsis, Ioannis Douros, Nikolaos Kokkas, Vasileios Arampatzakis, Vasileios Sevetlidis, Stella Markantonatou, and George Pavlidis. 2023. Asr pipeline for low-resourced languages: A case study on pomak. pages 40-45.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.

Hainan Xu, Fei Jia, Somshubra Majumdar, He Huang, Shinji Watanabe, and Boris Ginsburg. 2023. Efficient sequence transduction by jointly predicting tokens and durations. Preprint, arXiv:2304.06795.
