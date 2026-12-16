> Machine translation (fr) of "Dealing with the Hard Facts of Low-Resource African NLP" by Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal, https://aclanthology.org/2026.africanlp-main.1/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## S'occuper des faits difficiles du TAL africain peu doté

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal

**Affiliations**  
Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté,  
Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, Michael Leventhal  
RobotsMali AI4D Lab, Bamako, Mali; Correspondence: 

## Résumé

La création d’ensembles de données vocales, de modèles et de cadres d’évaluation pour les langues à faibles ressources reste un défi étant donné le manque d’une large base d’expérience pertinente à laquelle puiser. Cet article rend compte de la collecte sur le terrain de 612 heures de discours spontané en bambara, une langue ouest-africaine à faibles ressources; l'annotation semi-automatisée de cet ensemble de données avec des transcriptions; la création de plusieurs modèles ultra-compacts et petits monolingues à l'aide de l'ensemble de données; et l'évaluation automatique et humaine de leur production. Nous proposons des suggestions pratiques pour les protocoles de collecte de données, l'annotation et la conception de modèles, ainsi que des preuves de l'importance de la réalisation d'une évaluation humaine. En plus de l'ensemble de données principal, plusieurs ensembles de données d'évaluation, modèles et codes sont mis à la disposition du public.

## 1 Introduction

Les systèmes ASR de bout en bout (E2E-ASR) pour les langues avec de grandes quantités de données textuelles, en particulier l’anglais, ont atteint des performances de niveau humain sur plusieurs benchmarks (Xiong et al., 2016). En revanche, l'entraînement de l'E2E-ASR pour les langues peu dotées en ressources reste un défi en raison des quantités importantes de données étiquetées et des ressources informatiques nécessaires aux architectures modernes d'apprentissage profond (Kaplan et al., 2020).

Jusqu'à récemment, les données alignées pour la reconnaissance automatique de la parole (ASR) des langues africaines n'existaient qu'en infime proportion dans de grands jeux de données multilingues, souvent principalement à des fins de référence (Ardila et al., 2020; Goyal et al., 2022), plutôt que pour l'entraînement de modèles destinés à être déployés dans des systèmes reconnaissant la parole du monde réel. Aucun modèle ASR ouvert n'existe pour la grande majorité des 2000+ langues du continent.

Dans la poursuite de ce qu'ils appellent l'omnilingualisme, Meta a publié les suites de modèles Massively Multilingual Speech (Pratap et al., 2023) et Omnilingual ASR (Omnilingual ASR Team et al., 2025) en 2023 et 2025. Leur approche a utilisé un apprentissage auto-supervisé massif (Baevski et al., 2020) et un réglage fin sur de petits ensembles de données étiquetées, constitués principalement de lectures de textes religieux accessibles au public dans la version 2023, et de données obtenues à partir de données collectées auprès de la communauté dans la version 2025. Ce projet a fourni pour la première fois un certain niveau de capacité ASR pour de nombreuses langues africaines et non africaines. Bien qu'il s'agisse d'une évolution positive, il y a moins de 50 heures de données pour de nombreuses de ces langues, certaines avec moins de 10 heures, une très petite fraction des 120 710 heures sur lesquelles les modèles d'ajustement fin supervisé (SFT) ont été entraînés. L'encodeur auto-supervisé sous-jacent (un modèle wav2vec 2.0 à 7B de paramètres) a été entraîné sur environ 4,3 millions d'heures d'audio non étiqueté (Omnilingual ASR Team et al., 2025).

Pour le bambara, une langue mandingue parlée dans plusieurs pays d'Afrique de l'Ouest (principalement au Mali), avec plus de 15 millions de locuteurs L1 et L2 et une intelligibilité mutuelle avec le malinké, le dioula et le mandinka, qui sont parlés par 25 millions de personnes supplémentaires, le développement de la technologie de reconnaissance vocale pourrait affecter une population d'environ 40 millions de personnes (Eberhard et al., 2023). Cependant, en tant que langue à faible alphabétisation, principalement orale, la transcription du bambara pose un problème difficile : peu de locuteurs savent l'écrire, et même ceux qui savent le faire manquent de facilité pour le faire rapidement et facilement (Diarra et al., 2025b).

Le CMU Wilderness Multilingual Speech Dataset, un ensemble de données de phrases alignées et d'audio pour quelque 700 langues basé sur des lectures du Nouveau Testament, est, à notre connaissance, la première mention du bambara dans les corpus de discours préparés spécifiquement pour entraîner des modèles de synthèse vocale (Black, 2019). L'ensemble de données n'a jamais été publié en tant que ressource ouverte. Jeli-ASR, un corpus de 30 heures de narrations de griots avec leurs transcriptions et traductions en français, a été jusqu'à présent le seul jeu de données ASR ouvert pour le bambara (Diarra et al., 2022). Depuis sa sortie en 2022, Jeli-ASR a donné naissance à des ensembles de données dérivés et a soutenu le développement des premiers modèles ASR ouvertement publiés pour Bambara sur Hugging Face.

Le projet African Next Voices (ANV), mené par un réseau d'universités et d'organisations africaines, a récemment publié ce qui est considéré comme le plus grand jeu de données de langues africaines pour l'IA à ce jour (Marivate et al., 2025), avec encore plus à venir. Le projet vise à enregistrer et à transcrire plus de 9 000 heures de parole dans 18 langues à travers l’Afrique du Sud, le Kenya, le Nigeria et le Mali (après que le Bambara ait complété la liste en tant qu’ajout ultérieur).

Dans cet article, nous présentons la partie Bambara de cette initiative pour laquelle nous avons collecté et annoté 612 heures de discours Bambara spontané collectées dans le sud du Mali. Nous partageons des statistiques et des métadonnées sur l'ensemble de données, le processus de collecte et les résultats de nos expériences ASR avec des modèles affinés et testés sur un sous-ensemble de 101 heures.

## 2 Collecte de données et annotation

Lors de la phase d'enregistrement audio, nous avons suivi une approche similaire à celle d'Emezue et al., en utilisant des facilitateurs : des individus ayant des connaissances de la langue-L1 ou des locuteurs-L2-que nous avons formés aux directives de collecte de données et à l'utilisation de notre application mobile de collecte de données. Les lignes directrices portaient sur les exigences relatives à l'environnement d'enregistrement, aux contrôles de la qualité du bruit de fond et à la gestion des contributions des participants en ce qui concerne la qualité de la voix, le maintien du sujet et la minimisation de l'alternance codique vers le français. La prononciation, souvent un problème lorsque les enregistrements sont basés sur une parole lue, était rarement une préoccupation ici, car nous avons enregistré une parole spontanée sur des sujets familiers de la part de contributeurs L1/L2. Au total, nous avons collecté 626,32 heures d'audio et traité 612 heures pour créer l'ensemble de données.

Les enregistrements bruts ont ensuite été segmentés à l'aide du modèle de détection de l'activité vocale ouverte de Silero VAD (Silero Team, 2024), conservant en moyenne 70% de la durée originale et donnant 423 heures de morceaux de parole allant de 240 millisecondes à 30 secondes. Cette étape a également permis de supprimer les longs silences et les paroles inaudibles des enregistrements, augmentant la quantité de parole utilisable pour le pipeline de transcription et éliminant la segmentation manuelle (Li et al., 2019). Presque tous les segments sont mono-interlocuteurs, bien qu'un petit nombre d'enregistrements incluent des paroles brèves de facilitateur ; les chevauchements sont rares. Les segments ont d'abord été pré-transcrits avec RobotsMali / soloni-114m-tdt-ctc-v0, et les transcripteurs humains ont été chargés d'examiner et de corriger ces transcriptions générées par le modèle plutôt que de transcrire à partir de zéro. Nous avons ensuite affiné RobotsMali/soloni-114m-tdt-ctc-v2 sur 98 heures de transcriptions corrigées par des humains et retranscrit les segments avec ce modèle. Les métriques WER et CER ont été utilisées pour comparer les deux ensembles de transcriptions, et la revue et la correction humaines ont continué sur les nouvelles sorties du modèle pendant un certain temps pour évaluer leur impact sur le processus d'annotation (Section 5.2). De plus amples détails sur les lignes directrices en matière de transcription et l'interface d'étiquetage sont fournis aux annexes A et B.

## 3 Le jeu de données ANV Bambara

L’ensemble de données African Next Voices est le plus grand corpus ouvert d’ASR de Bambara collecté à ce jour. Composé de parole naturelle et spontanée, souvent de personnes ayant de grandes connaissances dans des domaines tels que la santé, l'agriculture, l'industrie alimentaire, l'art, etc., nous avons capturé un instantané profond et authentique de la société et de la culture maliennes en bambara relativement pur, avec l'alternance codique habituelle vers le français minimisée. La collecte des ensembles de données a également été conçue pour limiter la variance des accents et des styles de parole, en se concentrant sur les régions du sud du Mali, relativement proches de la capitale. Alors qu’un ensemble de données véritablement représentatif inclurait le code-switching et la variation régionale de l’accent, l’objectif fixé pour l’ANV était de recueillir des données homogènes qui simplifieraient l’apprentissage et fourniraient une base de référence pour un groupe de langues à faibles ressources avec un soutien limité du TALN.

## 3.1 Profil de l'ensemble de données

Le jeu de données comprend 512 locuteurs uniques de Bamako, la capitale, et de quatre localités situées entre 25 et 300 km de Bamako : Ségou, Sikasso, Bagineda et Bougouni. La figure 1 présente un aperçu de la répartition par sexe, âge, région et sujet dans l'ensemble de données. La catégorie "Divers" englobe des sujets allant de l'éducation aux normes et croyances sociales, en passant par l'histoire, l'industrie, l'art et la mode. La distribution des locuteurs n'est pas équilibrée en fonction du genre, reflétant les contraintes culturelles et de sécurité au moment de la collecte.

p03-01.png

Figure 1: Graphiques d'aperçu des statistiques de l'ensemble de données d'African Next Voices Bambara: âge, sexe, région et distribution des sujets. Les trois premiers graphiques sont calculés en fonction du nombre de locuteurs tandis que les distributions des sujets sont exprimées en durées.Les lieux représentés comme «autres» se réfèrent aux zones rurales / villages autour des 5 autres régions principales.

La durée moyenne des segments est d'environ 2 secondes. Les morceaux de moins d'une seconde n'ont pas été téléchargés dans le pipeline d'annotation car ils se composent souvent d'expressions formules, de marqueurs de discours et de réponses fixes de 1 à 3 mots tels que nse, nba (réponse féminine ou masculine à une salutation), ayiwa (un terme utilisé pour exprimer un accord ou une fermeture) ou nka (mais). Ces segments courts sont transcrits avec précision par les modèles à des taux d'erreur beaucoup plus faibles que les énoncés nouveaux plus longs (Tall, 2025). Ils représentent un pourcentage important de l’ensemble de données total, de sorte que leur inclusion fausserait les mesures du WER/CER sans contribuer au rendement de l’ASR. L'ensemble de données Hugging Face est divisé en 3 sous-ensembles totalisant 874 762 énoncés totalisant environ 423 heures. Chaque sous-ensemble contient les segments audio et deux ensembles de transcriptions accompagnantes étiquetés soit v1, créés par soloni-v0, entraînés principalement sur Jeli-asr, et v2 créés par soloni-v2, affinés à partir de soloni-v0 en utilisant 98 heures de segments et des transcriptions corrigées par des humains collectées au cours du projet.

Le sous-ensemble « corrigé par l'humain » : un sous-ensemble de 159 heures (260 008 énoncés) avec des transcriptions examinées, corrigées et validées par l'humain. Ce sous-ensemble est le seul avec un attribut 'texte' contenant une transcription qui a fait l'objet d'une révision et d'une correction humaines.

Le sous-ensemble « model-annotated » : un sous-ensemble de 212 heures (355 571 énoncés) qui a des transcriptions générées par le modèle qui n'ont pas été examinées par des humains. Ce sous-ensemble ne comporte que les étiquettes v1 et v2 correspondant au modèle utilisé pour générer les transcriptions.

Le sous-ensemble « court » : Un sous-ensemble de 52 heures (259 183 énoncés) d'une durée inférieure à une seconde que nous avons filtré du pool de segments à annoter. Ces énoncés courts sont annotés par un modèle et ont des étiquettes v1 et v2.

Nous avons également publié le jeu de données original de 612 heures composé de 1777 enregistrements bruts allant de 8 secondes à 1,48 heure, avec tous les horodatages de segments associés, les métadonnées anonymisées, les résultats du contrôle de qualité SNR et tout le code de prétraitement.

## 3.2 Le rapport signal sur bruit comme proxy de la qualité audio

Nous utilisons une méthode basée sur la détection d'activité vocale (VAD) pour estimer le SNR. La sortie VAD est utilisée pour séparer le signal en deux régions distinctes: l'activité de la parole (vad[n] = 1) et la voix inactive (vad[n] = 0). Nous utilisons VAD pour estimer la puissance de la parole et du bruit au lieu d'une approche basée sur l'histogramme telle que la méthode SNR standard NIST. Dans notre configuration, le SNR est défini, en utilisant VAD, comme le rapport entre la puissance de parole estimée (à partir des régions d’activité de la parole) et la puissance de bruit estimée (généralement la puissance moyenne dans les régions de silence) à partir du même enregistrement (Vondrasek et Pollák, 2005; Silero Team, 2024).La figure 2 montre la distribution des valeurs SNR à partir des enregistrements non segmentés dans l’ensemble de données.

p04-01.png

Figure 2 : Distribution de densité des valeurs du rapport signal sur bruit dans le jeu de données African Next Voices Bambara. Notez que les valeurs du SNR ne sont pas bornées.

La définition classique du RSB donne une distribution de valeurs différente des estimations basées sur le VAD, nous suivons donc Xu et al., qui rapportent des RSB basés sur le VAD pour plusieurs types de bruit et niveaux à 5, 10 et 20 dB et traitent 30 dB comme de la parole sans bruit ; le tableau 1 regroupe nos enregistrements en cinq bandes en utilisant des seuils dérivés de leurs points de données. Nous préférons ici un SNR basé sur le VAD car les performances de l'ASR dépendent de la qualité des trames de parole plutôt que de la forme d'onde entière, y compris le silence. L'estimation de la puissance du signal sur les régions de parole identifiées par le VAD et de la puissance du bruit sur les régions non parlées donne une mesure du SNR qui reflète mieux la difficulté de reconnaissance dans notre petit corpus et nous permet de conserver et de prioriser les segments de parole de haute qualité à partir de fichiers par ailleurs bruyants.

p04-02.png

Tableau 1 : Distribution des enregistrements audio par catégorie de rapport signal/bruit (SNR).

71,75 % des enregistrements se situent dans les catégories « SNR élevé » à « SNR très élevé », ce qui indique que l'ensemble de données se compose d'enregistrements audio relativement propres.

## 4 Expériences ASR

Nous avons effectué des expériences avec un sous-ensemble de nos segments transcrits corrigés par des humains pour explorer le potentiel de l'ensemble de données ANV Bambara pour la modélisation ASR monolingue. Nous avons affiné les modèles de nos expériences précédentes avec Jeli-asr - eux-mêmes affinés à partir de différents modèles de la famille Parakeet de NVIDIA de modèles ASR entraînés en anglais et sur QuartzNet - et évalué tous les modèles à la fois sur l'ensemble de test de notre expérience (Afvoices Test) et sur un benchmark plus petit et plus hétérogène (Nyana Eval) que nous présentons également dans cet article. Nous rapportons également une évaluation humaine par des locuteurs natifs, comparant les résultats obtenus à partir des derniers modèles affinés et de leurs prédécesseurs sur le benchmark Nyana Eval (section 5.2).

Configuration expérimentale : Pour nos expériences, nous avons affiné des modèles open-source basés sur la famille Parakeet de NVIDIA et QuartzNet.

Nous avons affiné un modèle Parakeet à 114M et deux modèles à 600M de paramètres, mais comme nous n'avons pas effectué d'évaluation humaine sur le modèle plus grand, nous ne présentons que le modèle à 114M, soloni-114m-tdt-ctc-v0, dans cette étude. soloni-114m-tdt-ctc-v0 utilise un encodeur Fast-Conformer (Rekesh et al., 2023) et une configuration de décodage hybride avec deux décodeurs indépendants mais entraînés conjointement: un décodeur Token-and-Duration Transducer (TDT) -une extension du RNN-Transducer qui prédit à la fois un jeton et sa durée (Xu et al., 2023)-et un décodeur convolutionnel entraîné avec une perte de Classification Temporelle Connectionniste (CTC) (Graves et al., 2006). Cette conception à double décodeur rend le modèle particulièrement intéressant pour analyser comment les deux approches de décodage se comportent dans les mêmes conditions d'entraînement. soloni-114m-tdt-ctc-v0 donne également un aperçu de la performance de l'architecture lors du passage à l'échelle des modèles plus grands de la famille.

stt-bm-quartznet15x5-v0 est une mise au point du modèle QuartzNet ultra-compact à 18M de paramètres de NVIDIA, une architecture convolutionnelle de bout en bout avec des convolutions 1D séparables par canal temporel (Kriman et al., 2019). Ce modèle répond à un cas d'utilisation particulièrement critique au Mali où une grande partie de la population n'a pas accès à la connectivité internet. Nous avions déjà déployé ce modèle dans une application de tuteur de lecture basée sur l'ASR en langue bambara qui fonctionne localement sur des smartphones bas de gamme.

QuartzNet est un modèle de décodage basé sur les caractères. Le vocabulaire de l'ensemble de données se compose de 38 caractères uniques, y compris les 30 lettres de l'alphabet bambara, 5 voyelles françaises accentuées, espace blanc, trait d'union (utilisé dans certains mots composés) et apostrophe (largement utilisé dans les contractions d'écriture). Pour soloni, nous entraînons un tokeniseur SentencePiece avec une taille de vocabulaire de 512. Nous avions 4 GPU NVIDIA A100 avec un total combiné de 320 Go de VRAM pour l'expérience.

Données d'entraînement : Nous avons affiné les deux modèles sur 98 heures de données vocales avec des transcriptions corrigées par l'homme, composées de 167 816 énoncés, et testées sur 3 heures (5175 échantillons). Nous avons mis en œuvre et appliqué la plupart des étapes de normalisation décrites par Zupon et al. avant l'entraînement, mais nous n'avons supprimé aucune des étiquettes d'événement acoustique (présentées à l'annexe A) car nous voulions modéliser ces événements.

Configurations d'entraînement : Nous avons d'abord entraîné soloni pendant 110k étapes sur 2 GPUs, avec une taille de lot de 32, en utilisant l'optimiseur AdamW et le planificateur Noam avec un facteur d'échelle de taux d'apprentissage de 0,003 et un ratio de préchauffage de 10 % (Vaswani et al., 2017). Ensuite, nous avons entraîné le modèle résultant pendant 100k étapes supplémentaires sur tous les 4 GPUs, cette fois avec un facteur d'échelle de LR de 1,5 et un ratio de préchauffage de 2 %, le tout sans accumulation de gradient et avec une précision bf16.

Nous avons entraîné QuartzNet pendant 65k étapes sur 4 GPU, avec une taille de lot de 64, en utilisant l'optimiseur Novograd (Ginsburg et al., 2020) et un planificateur de taux d'apprentissage cosinus avec des bornes supérieure et inférieure de 1 × 10³ et 1 × 10⁶ et 6 000 étapes d'échauffement.

## 5 Évaluation des modèles

Nous avons évalué soloni-114m-tdt-ctc-v0 à la fois avec les décodeurs CTC et TDT, ainsi que le modèle QuartzNet sur l'ensemble de test Afvoices et un benchmark plus petit, ɲɛna (translittéré en Nyana pour les claviers anglais et nyana-eval pour l'identification sur Hugging Face), que nous avons compilé par échantillonnage stratifié de 15 fichiers audio de chacun des :

l'ensemble de test de Kunkado (Diarra et al., 2025a) ;

un sous-ensemble généralement inutilisé de Jeli-asr (interviews de rue) que nous avons préalablement nettoyé (Diarra et al., 2022);

Enregistrements participatifs de lectures d’extraits des livres du projet GAIFE (Tapo et al., 2025).

## 5.1 Évaluation du WER

Le tableau 2 présente les taux d'erreur de mot et les taux d'erreur de caractère des deux modèles avant et après nos expériences de réglage fin. Nous montrons une amélioration significative pour tous les modèles dans toutes les métriques et benchmarks, jusqu'à 37% d'amélioration WER pour soloni-114m-tdt, le modèle le plus performant dans l'ensemble. L'amélioration relativement plus faible du WER sur le banc d'essai plus difficile Nyana Eval, contenant des audios beaucoup plus bruyants — parfois multi-locuteurs — issus d'interviews de rue et d'enregistrements radio, par rapport aux données d'entraînement et de test Afvoices, met en évidence les limites potentielles du modèle dans des scénarios de déploiement en conditions réelles.

Nous notons que la branche CTC de soloni a perdu son avantage sur la branche TDT sur l’ensemble de test Afvoices lorsque nous avons augmenté la quantité de données d’entraînement de 30 heures de Jeli-asr à 98 heures dans cette expérience, confirmant que, pour de nombreuses tâches de modélisation de séquences, les architectures autorégressives surpassent les architectures non autorégressives lorsque nous mettons à l’échelle les données d’entraînement (Graves, 2012; Li et al., 2020).

p05-01.png

Figure 3 : WER vs évaluation humaine. Figure extraite de (Tall, 2025)

## 5.2 Évaluation humaine

Nous avons effectué une analyse humaine détaillée des résultats de plusieurs modèles RobotsMali ASR, y compris les modèles de cette expérience, en utilisant Nyana Eval comme données de test (Tall, 2025). À travers les modèles, nous avons observé des difficultés systématiques avec les disfluences, les noms propres, le code-switching et les chevauchements de parole. Le modèle le mieux noté lors de cette évaluation est soloni-v1, un finetune de soloni-v0 entraîné sur RobotsMali/kunkado (Diarra et al., 2025a), un ensemble de données composé de parole quotidienne. soloni-v2, finetuné sur l'ensemble de données Afvoices avec un bruit, un code-switching et un chevauchement de voix minimisés, a été jugé légèrement moins robuste par les évaluateurs humains sur les enregistrements plus naturels de Nyana Eval, malgré une meilleure WER (36,07 % contre 39,44 %). La figure 3 trace la WER sur Nyana Eval contre les scores d'évaluation humaine correspondants.

p06-01.png

Tableau 2: Métriques de l'expérience ASR: Nous appliquons les mêmes étapes de normalisation à nos ensembles de test et cette fois nous supprimons les balises d'événements acoustiques à la fois de la référence et de la prédiction avant de calculer le WER et le CER.Les valeurs en gras mettent en évidence les meilleures performances par métrique

Nous rapportons également des gains de vitesse après avoir remplacé les transcriptions v0 par les v2 dans le pipeline de révision et de correction humaine. L'équipe de transcription a terminé 45 heures d'audio en environ 800 heures de travail, correspondant à un facteur de temps réel de 17× (17 heures d'annotation par heure de parole). L'utilisation de soloni-v2 au lieu de soloni-v0 a permis une amélioration de 112 % du taux de production de transcriptions corrigées par des humains, par rapport à une étude antérieure dans laquelle un ratio de 36× avait été observé (Diarra et al., 2025b).

## 6 Conclusion

Nous avons publié 612 heures de parole spontanée en Bambara et un corpus segmenté de 423 heures, accompagnés de métadonnées, d'estimations du RSB basées sur la VAD, de directives de transcription, d'une application d'enregistrement mobile minimaliste, de multiples ensembles d'évaluation et de modèles ASR monolingues (une variante ultra-compacte de QuartzNet et un modèle basé sur Parakeet de 114M paramètres). Pour une langue faiblement alphabétisée, principalement orale, cela augmente considérablement le bassin de ressources accessibles au public.

L'utilisation de soloni-114m-tdt-ctc-v0 dans une boucle humain-modèle a permis une annotation semi-automatisée, réduisant le temps requis pour les transcriptions corrigées et améliorant le WER/CER à la fois dans le domaine et sur des bancs d'essai plus difficiles. L’évaluation humaine sur Nyana Eval a révélé des écarts systématiques entre les mesures automatiques basées sur les chaînes et les jugements des locuteurs natifs.

Pris ensemble, ces éléments définissent un flux de travail pratique pour faire face aux faits durs du TAL africain à faibles ressources : collecte ciblée sur le terrain avec des facilitateurs entraînés, prétraitement sensible au bruit, annotation semi-automatisée et protocoles d'évaluation qui combinent des mesures automatiques et humaines tout en tenant compte du déploiement sur un matériel modeste. Les travaux futurs étendront cette approche à d'autres langues mandingues et à des jeux de données qui reflètent plus pleinement la parole en situation réelle.

## Limites

L’ensemble de données Bambara d’African Next Voices (ANV) a été méticuleusement conçu pour fournir une base propre et de haute qualité pour la recherche ASR. Tout en réussissant à établir le plus grand corpus ouvert pour la langue, cette simplification intentionnelle introduit intrinsèquement des limites lorsqu'on considère le déploiement de modèles dérivés dans des contextes maliens authentiques et sans contrainte. La limitation principale réside dans le compromis nécessaire entre la collecte de données contrôlées et la nature complexe de l'environnement réel. Nous pouvons énumérer les limitations clés suivantes :

Pureté acoustique vs défis du monde réel : l'accent mis sur les enregistrements propres a donné lieu à un jeu de données où 71,75 % des enregistrements ont été classés avec un « RSB élevé » ou un « RSB très élevé ». Cela limite l'exposition du modèle à des conditions acoustiques difficiles, telles que le bruit des rues urbaines et les voix de fond qui caractérisent les environnements maliens typiques. Par conséquent, les modèles entraînés exclusivement sur ce corpus peuvent présenter une baisse de performance notable lorsqu'ils sont déployés dans le monde réel.

Suppression du code-switching et du multilinguisme : le mandat du protocole de transcription de remplacer les termes code-switchés et les mots étrangers par le tag générique [cs], ou de forcer une transcription selon la phonologie bambara, simplifie le vocabulaire cible pour l'entraînement de l'ASR. Cependant, cette approche sacrifie le réalisme linguistique. Les modèles qui en résultent ne sont fondamentalement pas préparés à transcrire les changements courants et fluides entre le bambara et le français, qui font partie intégrante de la parole spontanée.

En fin de compte, le jeu de données ANV Bambara représente une version simplifiée de la réalité acoustique et linguistique de la langue. Bien que cette simplification fournisse une base plus stable pour la recherche ASR de base, elle se fait au détriment de la robustesse du monde réel. Les praticiens qui cherchent à déployer ces modèles dans des contextes maliens authentiques caractérisés par un bruit inhérent, une commutation de code fluide et des accents divers doivent anticiper la nécessité d’une adaptation ciblée du domaine.

## Notes

1 Meta a publié une partie de leur corpus étiqueté en open source, offrant des enregistrements de parole spontanée et leurs transcriptions pour 348 langues sous-représentées, ainsi que la configuration des scripts d'entraînement et la documentation : https://github.com/facebookresearch/omnilingual-asr/

2 oza75 a sorti un modèle Whisper finement ajusté au début de 2024 (plus tard retiré), suivi de plusieurs versions par RobotsMali au début de 2025

3 Nous avons également publié en open source cette application, un outil minimaliste basé sur Flutter conçu avec une interface utilisateur simple pour minimiser le temps d'entraînement des utilisateurs : https://github.com/RobotsMali-AI/Africa-Voice-App

4 Nous avons rendu les enregistrements et les métadonnées disponibles via Google Cloud Storage. Le lien sera trouvé dans le dépôt GitHub contenant le code: https://github.com/RobotsMali-AI/afvoices

5 Nous avons entraîné le modèle Parkeet 600M avec un décodeur auto-régressif et le modèle 600M avec un décodeur convolutionnel. Bien que ces modèles ne soient pas davantage discutés dans cet article, tous nos modèles avec leurs métriques associées peuvent être trouvés dans le dépôt Hugging Face de RobotsMali.

6 Notre application de tutorat de lecture utilisant le modèle QuartzNet, An BE Kalan, est disponible pour iOS et Android

7 ñEna signifie « opinion », ce qui souligne l'accent mis sur l'évaluation humaine de l'ensemble de données. Nous le publions également sur Hugging Face : https://huggingface.co/datasets/RobotsMali/nyana-eval

8 Nous avons travaillé en étroite collaboration avec l'Académie malienne des langues (AMALAN) et la Direction nationale de l'éducation non formelle et des langues nationales (DNENF-LN) avant ce projet et nous avons pu tirer parti de leur expertise pour toutes les questions relatives aux normes linguistiques nationales pour le bambara.

## Références

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis M. Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proceedings of The 12th Language Resources and Evaluation Conference (LREC 2020), pages 4211-4215, Marseille, France. European Language Resources Association (ELRA).

Alexei Baevski, Henry Zhou, Abdelrahman Mohamed, and Michael Auli. 2020. wav2vec 2.0: A framework for self-supervised learning of speech representations. Preprint, arXiv:2006.11477.

Alan W Black. 2019. Cmu wilderness multilingual speech dataset. In ICASSP 2019 - 2019 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5971-5975.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Coulibaly, Panga Azazia Kamaté, and Michael Leventhal. 2025a. kunnafonidilaw ka cadeau: an ASR dataset to power the development of models that understand present-day bambara. Hugging Face Datasets. Arxiv coming soon.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, and Michael Leventhal. 2025b. Cost analysis of human-corrected transcription for predominately oral languages. Preprint, arXiv:2510.12781.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2023. Ethnologue: Languages of the World, 26th edition. SIL International, Dallas, TX.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. Preprint, arXiv:2505.20564.

Boris Ginsburg, Patrice Castonguay, Oleksii Hrinchuk, Oleksii Kuchaiev, Vitaly Lavrukhin, Ryan Leary, Jason Li, Huyen Nguyen, Yang Zhang, and Jonathan M. Cohen. 2020. Stochastic gradient methods with layer-wise adaptive moments for training of deep networks. Preprint, arXiv:1905.11286.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, PengJen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522-538.

Alex Graves. 2012. Sequence transduction with recurrent neural networks. Preprint, arXiv:1211.3711.

Alex Graves, Santiago Fernández, Faustino Gomez, and Jürgen Schmidhuber. 2006. Connectionist temporal classification: Labelling unsegmented sequence data with recurrent neural 'networks. In ICML 2006, volume 2006, pages 369-376.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. Preprint, arXiv:2001.08361.

Mamadou Konta and Valentin Vydrin. 2014. Propositions pour l'orthographe du bamanankan. Mandenkan, (52):3-38.

Samuel Kriman, Stanislav Beliaev, Boris Ginsburg, Jocelyn Huang, Oleksii Kuchaiev, Vitaly Lavrukhin, Ryan Leary, Jason Li, and Yang Zhang. 2019. Quartznet: Deep automatic speech recognition with 1d time-channel separable convolutions. Preprint, arXiv:1910.10261.

Jinyu Li, Yu Wu, Yashesh Gaur, Chengyi Wang, Rui Zhao, and Shujie Liu. 2020. On the comparison of popular end-to-end models for large scale speech recognition. Preprint, arXiv:2005.14327.

Xinjian Li, Zhong Zhou, Siddharth Dalmia, Alan W. Black, and Florian Metze. 2019. Santlr: Speech annotation toolkit for low resource languages. Preprint, arXiv:1908.01067.

Vukosi Marivate, Ife Adebara, and Lilian Wanzare. 2025. African languages for ai: the project that's gathering a huge new dataset. The Conversation. Accessed: 2025-11-13.

Omnilingual ASR Team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, Kehan Lyu, and 13 others. 2025. Omnilingual ASR: Open-source multilingual speech recognition for 1600+ languages.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Dima Rekesh, Nithin Rao Koluguri, Samuel Kriman, Somshubra Majumdar, Vahid Noroozi, He Huang, Oleksii Hrinchuk, Krishna Puvvada, Ankur Kumar, Jagadeesh Balam, and Boris Ginsburg. 2023. Fast conformer with linearly scalable attention for efficient speech recognition. Preprint, arXiv:2305.05084.

Silero Team. 2024. Silero vad: pre-trained enterprisegrade voice activity detector (vad), number detector and language classifier. https://github.com/snakers4/silero-vad.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Allahsera Auguste Tapo, Nouhoum Coulibaly, Seydou Diallo, Sebastien Diarra, Christopher M Homan, Mamadou K. Keita, and Michael Leventhal. 2025. GAIfE: Using GenAI to improve literacy in lowresourced settings. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 7914-7929, Albuquerque, New Mexico. Association for Computational Linguistics.

Maxim Tkachenko, Mikhail Malyuk, Andrey Holmanyuk, and Nikolai Liubimov. 2020-2022. Label Studio: Data labeling software. Open source software available from https://github.com/heartexlabs/label-studio.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. Preprint, arXiv:1706.03762.

Martin Vondrasek and Petr Pollák. 2005. Methods for speech snr estimation: Evaluation tool and analysis of vad dependency. Radioengineering, 14.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.

Wayne Xiong, Jasha Droppo, Xuedong Huang, Frank Seide, Michael Seltzer, Andreas Stolcke, Dong Yu, and Geoffrey Zweig. 2016. Achieving human parity in conversational speech recognition. IEEE/ACM Transactions on Audio, Speech, and Language Processing, PP.

Hainan Xu, Fei Jia, Somshubra Majumdar, He Huang, Shinji Watanabe, and Boris Ginsburg. 2023. Efficient sequence transduction by jointly predicting tokens and durations. Preprint, arXiv:2304.06795.

Haitian Xu, Zheng-Hua Tan, Paul Dalsgaard, and Børge Lindberg. 2005. Robust speech recognition based on noise and snr classification - a multiple-model framework. In Interspeech 2005, pages 977-980.

Andrew Zupon, Evan Crew, and Sandy Ritchie. 2021. Text normalization for low-resource languages of africa. Preprint, arXiv:2103.15845.

## A Lignes directrices pour la transcription

Le processus de transcription pour cet ensemble de données Bambara a été mis en œuvre comme une tâche de première révision, où les annoteurs ont corrigé et validé les segments audio pré-transcrits. Les annoteurs ont reçu l’instruction de respecter les règles suivantes afin de simplifier et de normaliser la transcription et d’assurer des données de haute qualité pour l’entraînement et l’évaluation de l’ASR.

## Langue et orthographe

Utilisez l'orthographe standardisée de Bambara (Konta et Vydrin, 2014). Corriger les erreurs orthographiques ou les caractères non standard (par exemple, les caractères accentués sont interdits, conformément à l'ordonnance d'AMALAN).

p09-01.png

Figure 4 : Interface d'étiquetage pour le projet African Next Voices Bambara Transcription. L'interface affiche la forme d'onde audio originale, la pré-transcription générée automatiquement et le champ de correction/validation humaine.

Ne corrigez pas les fautes de grammaire ou de prononciation de l'orateur.

Elision et fausse prononciation: Transcrivez exactement ce qui est prononcé. Par exemple, transcrivez "Ne b'a fɛ" au lieu de "Ne be a fɛ" si "b'a" a été prononcé.

Noms propres : Doivent être écrits avec une majuscule.

Répétitions, disfluences et bégaiement : Écrivez les mots/phonèmes répétés sans utiliser d'ellipse (p. ex., « n'i ko ko ko ne kalabanci e dun? »).

Consultez le dictionnaire Bamadaba pour les références linguistiques (Vydrin, 2022).

## Nombres, abréviations et mots étrangers

Nombres : Doit être écrit en lettres pleines exactement comme prononcé (par exemple, 35 → *bi saba ni duuru / bi saba ni Loru*).

Les formes ordinales (par exemple, *folo*, *filanan*, *sabanan*) doivent également être écrites en lettres pleines.

Si un nombre est prononcé dans une langue étrangère (par exemple, le français), utilisez la balise de commutation de code [cs].

Abréviations et acronymes : Transcrivez-les tels qu’ils sont prononcés et en majuscules (p. ex., FIFA, BIM, ORTM). N'utilisez pas de points dans les sigles.

Mots orthographiés : Utilisez des tirets pour séparer les lettres (p. ex., K-E-L-E-N).

Alternance codique/mots étrangers :

Si le mot existe en Bamadaba et a été prononcé avec la phonologie locale bambara, transcrivez-le tel qu’il est écrit dans le dictionnaire (par exemple, Parce que → *paseke*, passerelle → *pasereli*). Cette règle existe parce que le Bambara, comme de nombreuses langues africaines, a emprunté, transformé et standardisé de nombreux mots de l'ancienne langue coloniale.

Si le mot est prononcé avec sa prononciation étrangère d'origine et/ou n'est pas reconnu dans Bamadaba, remplacez-le par l'étiquette [cs] (par exemple, ne ka véhicule → ne ka [cs]).

## Étiquettes d'événements acoustiques (pour la modélisation ASR)

Les événements acoustiques et les sons de fond ont été conservés et modélisés dans les transcriptions finales en utilisant les balises spécifiques suivantes:

Parole inaudible/incomplète ou chevauchement de parole : Utilisez la balise [?] pour les paroles incompréhensibles, non audibles, ou les chevauchements de parole.

Vocalisés/Disfluences (Sons de la bouche): Utilisez la balise [um] pour les sons comme *ɛɛ*, *hum*, *onh*, *ah*, *unhun*, etc.

Silences longs : Utilisez la balise [pause] pour les silences de plus de 5 secondes (ou de plus de 3 secondes au début ou à la fin d'un segment). Cette balise a été rarement utilisée après la segmentation VAD.

Bruit de fond : Utilisez la balise [noise] pour toutes les occurrences de bruit de fond fort, y compris les applaudissements, la toux, les rires, les sonneries de téléphone, les enfants, etc.

## Punctuation

La ponctuation standard (virgules, points, points d'interrogation, etc.) doit être utilisée.

## B Interface d'étiquetage

L'annotation des données pour le projet ANV Bambara a été réalisée à l'aide d'une plateforme sur mesure construite sur Label Studio (Tkachenko et al., 2020-2022). Cette interface a facilité la tâche en présentant des segments audio pré-transcrits pour correction et validation humaine. Les fichiers audio et leurs pré-étiquettes ont été chargés séquentiellement depuis Google Cloud Storage dans l'interface d'étiquetage.

Comme le montre la Figure 4, l'interface simple fournissait les éléments clés suivants :

Segment audio : L'interface affiche la forme d'onde audio et les commandes de lecture, permettant à l'annotateur d'écouter le segment.

Pré-transcription: La transcription initiale a été générée automatiquement par nos modèles ASR.

Champ de correction : L’annotateur valide et corrige la transcription automatique dans un champ désigné.

Étiquettes d'événements acoustiques : Une rangée de boutons permet un accès rapide aux étiquettes d'événements acoustiques et aux quelques caractères Bambara qui ne sont généralement pas trouvés sur un clavier standard.

Ce processus de pré-transcription suivi d'une correction humaine a permis de minimiser le travail humain pour la segmentation tout en optimisant les données de parole utilisables pour le pipeline de transcription.
