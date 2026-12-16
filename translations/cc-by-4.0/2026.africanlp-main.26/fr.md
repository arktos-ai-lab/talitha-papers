> Machine translation (fr) of "Where Are We at with Automatic Speech Recognition for the Bambara Language?" by Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara, https://aclanthology.org/2026.africanlp-main.26/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Où en sommes-nous avec la reconnaissance automatique de la parole pour la langue Bambara ?

Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara

**Affiliations**  
Seydou Diallo1,4,5, Yacouba Diarra1,2, Mamadou K. KEITA1,3,  
Panga Azazia Kamaté1,2, Adam Bouno Kampo1, Aboubacar Ouattara4  
1MALIBA-AI  
2RobotsMali AI4D Lab  
3Rochester Institute of Technology  
4DJELIA  
5Dakar American University of Science and Technology

## Résumé

Cet article présente le premier benchmark standardisé pour évaluer la reconnaissance automatique de la parole (ASR) dans la langue bambara, en utilisant une heure de texte constitutionnel malien enregistré professionnellement. Conçu comme un ensemble de référence contrôlé dans des conditions acoustiques et linguistiques quasi optimales, le banc d'essai a été utilisé pour évaluer 37 modèles, allant des systèmes entraînés sur le bambara aux modèles commerciaux à grande échelle. Nos résultats révèlent que la performance actuelle de l’ASR reste significativement inférieure aux normes de déploiement dans un domaine formel étroit; le système le plus performant en termes de taux d’erreur de mot (WER) a atteint 46,76% et le meilleur taux d’erreur de caractère (CER) de 13,00% a été établi par un autre modèle, tandis que plusieurs modèles multilingues éminents ont dépassé 100% WER. Ces résultats suggèrent que le pré-entraînement multilingue et la mise à l'échelle du modèle seuls sont insuffisants pour les langues sous-représentées. De plus, comme ce jeu de données représente le meilleur scénario de la forme la plus simplifiée et la plus formelle du bambara parlé, ces chiffres n'ont pas encore été testés par rapport à des contextes pratiques et réels. Nous fournissons le banc d'essai et un classement public l'accompagnant pour faciliter l'évaluation transparente et les recherches futures dans la technologie de la parole bambara.

## 1 Introduction

La reconnaissance vocale automatique (ASR) pour Bambara a suscité un intérêt croissant au cours des trois dernières années. Depuis la publication de Jeli-ASR en 2022 (Diarra et al., 2022), le premier ensemble de données ASR ouvert pour le langage, de nombreux modèles et ensembles de données ont émergé à la fois des laboratoires de recherche et des initiatives communautaires. Cependant, cette croissance rapide soulève des préoccupations concernant la qualité et l'utilisabilité, des préoccupations qui ne peuvent être abordées sans une évaluation standardisée.

La qualité, lorsqu'il s'agit des langues africaines à ressources limitées, fait l'objet de vifs débats au sein de la communauté de traitement automatique des langues africaines en raison de la variété des dialectes, des systèmes d'écriture et des normes (Hussen et al., 2025), mais aussi de la complexité du phénomène de contact entre les langues africaines et les langues occidentales, à savoir le code-switching.

Comme le Taux d'Erreur de Mot (WER) n'est pertinent que lorsque nous avons déjà défini et évalué la qualité de l'ensemble d'évaluation, quelle que soit la signification de la qualité pour chacun, certains chercheurs recommandent de se rabattre sur l'évaluation humaine par des locuteurs natifs (Lau et al., 2025 ; Tall, 2025). Cependant, ce processus est long et coûteux, de plus les métriques de distance d'édition comme le WER ou le Taux d'Erreur de Caractère (CER) restent instructives sur un benchmark soigneusement sélectionné et standardisé.

Cependant, il n'existait pas de référence de ce type pour évaluer les modèles ASR de Bambara, la plupart des modèles publiés ouvertement signalent les valeurs de WER et de CER sur les ensembles de tests internes. Pour répondre à ce problème et offrir un ensemble de tests de référence, nous publions le premier benchmark et leaderboard Bambara ASR soutenu par des transcriptions validées par des experts.

À mesure que des initiatives de collecte de données pour les langues africaines émergent, souvent avec des règles strictes pour capturer une langue et un contexte simplifiés, comme pas d'argot, pas d'alternance de code, pas de bruit de fond, etc., nous avons conçu ce premier benchmark pour représenter une version également "pure" de la langue bambara. Les résultats d’évaluation relativement médiocres des modèles entraînés sur un bambara plus moderne et plus accessible (voir la section 3) soulèvent des questions sur la représentativité et l’utilisabilité du langage simplifié pour les applications du monde réel où les données naturelles comprennent souvent du bruit, des termes informels et des changements de code. Par conséquent, nous anticipons que ce banc d'essai figurera parmi les ensembles de test les plus difficiles pour les systèmes ASR bambara actuels, couvrant un domaine spécialisé et hautement formel, et nous plaidons pour son interprétation comme un ensemble de test de référence pour le bambara pur.

p02-01.png

Figure 1 : Performance combinée des modèles sur Bambara Benchmark. Plus faible, mieux c’est.

## 2 Caractéristiques du benchmark

Cette première version de l'évaluation consiste en un enregistrement d'une heure d'une version professionnellement traduite de la constitution malienne, traduite et enregistrée par la Direction Nationale de l'Education Non Formelle et des Langues Nationales (DNENF-LN) dans des conditions de studio, mettant en vedette une voix masculine adulte unique.

Avec le premier texte juridique du Mali comme sujet, l'ensemble de données dispose d'un vocabulaire très formel et diversifié qui déballe de nombreux aspects de l'organisation de la société malienne, les lois, les institutions, les droits et les responsabilités, tous écrits dans l'écriture latine Bambara en utilisant l'orthographe standard et sans changement de code. L'ensemble de données a également une représentation importante des nombres, car la constitution contient 191 articles en date de juillet 2023, dont 160 sont clairement énoncés dans l'enregistrement, en particulier sous forme ordinale.

Nous avons effectué une segmentation manuelle et un alignement audio-texte à l'aide du logiciel Audacity (Audacity Team, 2024). Ensuite, nous avons réalisé une étape finale de contrôle de qualité au cours de laquelle les énoncés alignés ont été examinés pour corriger les divergences résultant de la nature de parole lue (READ) du corpus, en abordant spécifiquement les cas où le locuteur paraphrasait ou interprétait le texte plutôt que de fournir une récitation littérale. Ce processus a donné lieu à 500 énoncés audio de longueur variable allant de 600 ms à 46 secondes, avec une durée moyenne de 7,57 secondes. Avec cette variabilité, le benchmark vise à tester les capacités des modèles sur la transcription des formes courtes et longues.

Nous avons calculé le rapport signal-bruit (SNR) comme une estimation de la pureté acoustique du benchmark (une valeur plus élevée est préférable). Nous avons utilisé la même implémentation basée sur la détection d'activité vocale et les seuils de classification que Diarra et al., mais nous avons calculé le SNR sur les énoncés segmentés, car l'enregistrement original présente des transitions musicales et des silences plus longs qui nuiraient à la précision de l'estimation, tout segment non vocal étant pris en compte pour estimer la puissance du bruit dans cette implémentation (Diarra et al., 2025 ; Vondrasek et Pollák, 2005). Notez que nous avons quand même gardé 8 de ces segments silence/musique dans le benchmark final pour tester la robustesse des modèles, notamment la tendance à "halluciner" les jetons au fur et à mesure que le silence devient long alors qu'il n'y a en fait pas de parole. Le tableau 1 montre la distribution SNR des 492 segments de parole restants.

p03-01.png

Tableau 1: Distribution des énoncés audio par catégorie de rapport signal-bruit.

Nous notons que 99 % des énoncés sont classés comme relativement exempts de bruit. C’est un point important pour l’interprétation de nos résultats : ce benchmark représente des conditions acoustiques quasi-optimales. Toute mise en production ferait face à une qualité audio significativement plus difficile, donc ces résultats doivent être interprétés avec prudence étant donné la nature spécialisée de l'ensemble de test de référence et sa pureté acoustique.

## 3 Classement et résultats des modèles Open Bambara ASR

Nous avons évalué 37 modèles ASR disponibles publiquement sur notre benchmark, y compris des modèles ASR monolingues, des modèles multilingues avec support Bambara, et des systèmes ASR commerciaux à grande échelle. Le tableau 2 présente le classement complet selon une moyenne pondérée du WER et du CER (50 % WER + 50 % CER). Cette pondération égale reflète une position neutre qui ne privilégie ni l'exactitude au niveau des mots ni celle au niveau des caractères, traitant les deux comme également informatifs pour évaluer la qualité de la transcription. Nous reconnaissons que la pondération optimale peut dépendre des exigences de l'application en aval, par exemple, les applications sensibles à l'exactitude sémantique peuvent prioriser WER, tandis que celles tolérantes aux erreurs de limite de mot peuvent favoriser CER. Pour y remédier, notre classement public permet aux utilisateurs d'ajuster ces pondérations en fonction de leurs besoins spécifiques, et nous rapportons l'analyse de sensibilité sous pondérations alternatives dans le tableau 5. Toutes les évaluations ont été réalisées en utilisant du texte normalisé (minuscules, sans ponctuation et sans espace blanc consécutif) afin de garantir une comparaison équitable entre les modèles.

## 3.1 Évaluation

La principale conclusion de cette évaluation est que les systèmes ASR actuels de Bambara ne respectent pas encore les seuils de préparation à la production communément acceptés dans le domaine étroit représenté dans notre ensemble de tests. Sous notre métrique d'évaluation combinée, le modèle le mieux classé atteint un taux d'erreur de mot de 47,50 %, ce qui indique que près de la moitié de tous les mots sont mal transcrits.

Pour le contexte, les systèmes ASR de qualité de production pour les langues bien dotées en ressources atteignent généralement des taux d'erreur de mot de l'ordre de 5 à 15% (Nahabwe et al., 2025). La performance actuelle de l’ASR Bambara reste donc d’environ 30 à 40 points de pourcentage en dessous de ces niveaux, ce qui suggère un écart important qui nécessitera des avancées significatives en matière de données, de modélisation et d’évaluation pour être comblé.

La parole bambara dans le monde réel présente des défis supplémentaires : des enregistrements de qualité téléphonique ou ambiante, des locuteurs multiples avec des accents et des dialectes variés, un changement de code français omniprésent, un vocabulaire informel, un équipement d’enregistrement variable et un bruit de fond. Par conséquent, ce benchmark donne peu d'indications sur les performances de ces modèles avec une parole véritablement naturaliste.

## 3.2 Constatations propres au modèle

Nous constatons que les ajustements spécialisés de Djelia et RobotsMali surpassent substantiellement leur version de base (parakeet, whisper) et tous les autres modèles issus de grandes initiatives multilingues.

Les modèles multilingues présentent des taux d'erreur élevés. Toutes les variantes de OpenAI Whisper évaluées présentent un WER dépassant 100 %, indiquant que les modèles génèrent plus de jetons que ceux présents dans l'audio de référence, un phénomène d'hallucination. Cette tendance est cohérente à travers les tailles de modèles : whisper-tiny (112,72 %), whisper-small (109,97 %), whisper-medium (123,18 %), whisper-large-v2 (106,84 %) et whisper-large-v3 (121,06 %). NVIDIA Parakeet-tdt-0.6b-v3 (100.06% WER) et Canary-1b-v2 (111.64% WER) montrent un comportement similaire.

Ces résultats sont cohérents avec les conclusions selon lesquelles les modèles ASR multilingues prêts à l'emploi nécessitent une adaptation spécifique à la langue pour bien fonctionner dans les langues sous-représentées (Nahabwe et al., 2025). Il est important de noter que, bien que multilingues, les versions de base de Whisper et Canary, ainsi que les modèles monolingues Parakeet de Nvidia, inclus dans cette étude, n'incluaient pas Bambara dans leurs ensembles d'entraînement respectifs. Cependant, leur évaluation nous a permis d'exclure l'hypothèse selon laquelle un multilinguisme massif pourrait se traduire par de meilleures performances sur des langues africaines non vues et sous-représentées comme le bambara grâce à l'apprentissage par transfert. D'autre part, les performances remarquablement meilleures des modèles ASR et MMS omnilingues de Meta montrent que même une quantité négligeable de données Bambara dans l'ensemble d'entraînement peut radicalement changer ces chiffres.

p04-01.png

Tableau 2 : Classement du banc d'essai ASR bambara. Score combiné = 0,5 × WER + 0,5 × CER. Les scores plus bas indiquent une meilleure performance.

L'échelle du modèle ne compense pas la rareté des données. La famille omniASR de Meta fournit un aperçu des effets de mise à l'échelle. Le modèle CTC à 7 milliards de paramètres (74,65 % WER) est moins performant que la variante LLM à 300 millions de paramètres (63,32 % WER), et tous deux sont en retard sur les modèles soloni monolingues à 114 millions de paramètres (48,32 % WER).

La précision au niveau des caractères dépasse la précision au niveau des mots. Les résultats du CER sont nettement meilleurs que ceux du WER dans tous les modèles, le meilleur atteignant 13,00 % (djelia/asr-v1). Cela suggère que les modèles capturent les motifs phonétiques avec plus de succès que les frontières des mots et le vocabulaire, une tendance cohérente avec les défis des langues morphologiquement riches où les mots composés et l'agglutination sont fréquents.

## 3.3 Analyse qualitative des erreurs

Pour mieux illustrer les modes de défaillance du modèle, nous présentons des exemples représentatifs de notre évaluation.

Hallucination dans les modèles multilingues. Le tableau 3 montre des hallucinations graves dans les modèles de Whisper, où la sortie contient des scripts entièrement sans rapport avec Bambara.

p05-01.png

Tableau 3: Hallucination dans les modèles multilingues: générer des jetons à partir d'une langue différente et non apparentée.

Erreurs de délimitation des mots et complexité morphologique. Le tableau 4 illustre les cas où la précision au niveau des caractères est élevée mais où la précision au niveau des mots est faible. Cette tendance reflète les défis liés à la morphologie agglutinative du bambara, où les mots composés sont courants.

p05-02.png

Tableau 4 : Erreurs de délimitation des mots : CER faible mais WER élevé en raison de la segmentation des mots composés.

Par exemple, dans l'énoncé 125, la référence contient le composé yɛrɛmahɔrɔya ("Souveraineté/Indépendance"), que le modèle MMS segmente en yɛrɛma hɔrɔya, presque identique au niveau des caractères mais compté comme deux erreurs de mots. De même, l'énoncé 450 contient le composé : kiritigɛfanga ("pouvoir judiciaire") devient kiritigɛ fanga. Ces différences de segmentation expliquent l'écart important entre le CER (5,9 %) et le WER (85,7 %).

Cette tendance où les modèles capturent les séquences phonétiques plus précisément que les frontières des mots est cohérente avec les défis posés par les langues morphologiquement riches, où l'agglutination et la composition sont fréquentes.

## 3.4 Sensibilité à la pondération métrique

Pour comprendre comment le choix métrique affecte le classement et les interprétations, nous avons analysé la performance sous différentes pondérations de WER et CER (tableau 5). Bien que les classements relatifs changent légèrement, la constatation fondamentale est cohérente.

p05-03.png

Tableau 5 : Meilleures performances du modèle selon différentes pondérations WER/CER.

## 4 Discussion

## 4.1 Le manque de préparation à la production

Nos résultats indiquent que Bambara ASR n’est pas encore prêt pour le déploiement en production. Pour contextualiser cet écart, considérons les exigences typiques de production à travers différentes applications :

Les services de transcription (podcasts, réunions, procédures judiciaires) exigent généralement un WER inférieur à 10 %. Les systèmes actuels pour le bambara se situent 35 à 40 points de pourcentage au-dessus de ce seuil.

Les assistants vocaux et les systèmes interactifs nécessitent généralement un WER inférieur à 15% pour obtenir une expérience utilisateur acceptable. Les systèmes actuels se traduiraient par une mauvaise reconnaissance de près d’un mot sur deux.

Les applications d'accessibilité (captionnement, aide auditive) ont des exigences de précision strictes que les systèmes actuels ne peuvent pas respecter.

La saisie vocale nécessite une transcription quasi parfaite pour une utilité pratique. À 47% WER, l'effort de correction peut dépasser celui de la dactylographie manuelle.

Ces comparaisons suggèrent que Bambara ASR nécessite actuellement un développement supplémentaire important avant son déploiement dans les applications utilisateur.

## 4.2 Facteurs contributifs

Plusieurs facteurs contribuent aux niveaux de performance actuels, conformément aux défis identifiés dans les récentes revues systématiques de l’ASR en langue africaine (Imam et al., 2025):

Données d'entraînement limitées. Le bambara reste un langage à faibles ressources en termes de corpus de parole étiquetés. Bien que des initiatives récentes de collecte de données aient élargi la disponibilité des données (Diarra et al., 2025), la quantité totale de données de parole bambara reste bien inférieure à l’échelle généralement nécessaire pour les systèmes ASR à haute performance. En revanche, les grands modèles multilingues tels que Whisper, qui bénéficient de données d'entraînement multilingues étendues, montrent des performances catastrophiques avec des langues non vues, sous-représentées, comme nous le démontrons en 3.2. Les études comparatives indiquent que la performance concurrentielle de l’ASR nécessite généralement des volumes importants de données étiquetées (Nahabwe et al., 2025).

Décalage de domaine. La plupart des ensembles de données disponibles sur la parole bambara consistent en une parole spontanée sursimplifiée avec un vocabulaire limité, enregistrée dans des conditions contrôlées (Diarra et al., 2025; Diarra et al., 2022). Cela crée un décalage de distribution lorsque les modèles rencontrent des registres très formels ou inversement très informels, un vocabulaire spécialisé, ou des conditions acoustiques difficiles (Tall, 2025). Notre benchmark expose également cette lacune à travers son domaine juridique/constitutionnel.

Variation orthographique et dialectale. La normalisation du bambara écrit est une recherche récente (Konta et Vydrin, 2014; Vydrin, 2022), malgré la création d’une institution dédiée – l’Académie malienne des langues (AMALAN) – l’orthographe la plus récente n’est pas universellement adoptée, et la variation dialectale entre les régions introduit une complexité supplémentaire (Imam et al., 2025). En outre, le texte Bambara disponible sur Internet présente souvent des incohérences, des normes anciennes et mixtes, des modèles entraînés sur une variante pouvant avoir du mal avec d’autres, fragmentant un pool de données déjà limité.

Complexité morphologique. La morphologie agglutinante de Bambara rend la détection des limites des mots intrinsèquement difficile. L'écart entre le CER et le WER à travers les modèles reflète cette difficulté : les modèles capturent plus efficacement les motifs phonétiques que la structure des mots.

## 4.3 Implications pour la recherche et le développement

Nos résultats ont plusieurs implications :

Le benchmarking standardisé soutient le progrès. Le domaine bénéficie d'une évaluation rigoureuse par rapport à des benchmarks communs. Nous encourageons les chercheurs à rapporter les résultats sur des ensembles de tests standardisés en plus des évaluations internes.

La collecte de données devrait privilégier la diversité. Les efforts actuels de collecte de données, bien que précieux, peuvent ne pas préparer adéquatement les modèles pour un déploiement dans le monde réel. Les efforts futurs devraient tenir compte de la parole naturaliste, du code-switching, de la variation dialectale et des conditions acoustiques variées.

Des recherches en architecture peuvent être nécessaires. La sous-performance constante des modèles multilingues à l'échelle suggère que les architectures existantes peuvent ne pas être adaptées de manière optimale aux scénarios à faibles ressources. La recherche sur les architectures conçues pour des contextes de pénurie de données peut s'avérer précieuse.

Le transfert multilingue a des limites. Les mauvaises performances de Whisper et de systèmes similaires démontrent que le pré-entraînement multilingue ne se transfère pas automatiquement aux langues sous-représentées. La dominance des modèles monolingues de RobotsMali suggère que, pour le bambara et les langues similaires, un développement ciblé semble plus efficace que de compter sur le transfert à partir d'un entraînement multilingue massif.

## 4.4 Directions pour progresser

Malgré les limitations actuelles, nos résultats suggèrent des pistes prometteuses :

Le succès de modèles plus petits et spécifiques au bambara (114 à 600 millions de paramètres) par rapport à des systèmes multilingues massifs indique que le développement ciblé donne de meilleurs résultats que la seule échelle. Le rétrécissement de l'écart entre les solutions propriétaires et open-source suggère que le développement piloté par la communauté peut produire des systèmes compétitifs. La performance raisonnable du CER (13-15% pour les meilleurs modèles) indique que la modélisation phonétique est plus maniable que la transcription au niveau des mots, ce qui suggère que des améliorations dans la modélisation du langage et le traitement du vocabulaire par le post-traitement pourraient produire des gains significatifs.

Combler le fossé de la préparation à la production nécessitera des investissements soutenus dans la collecte de données, la recherche en architecture et l’infrastructure d’évaluation à des échelles qui n’existent pas actuellement pour le bambara et les langues similaires.

## 5 Conclusion

Nous présentons le premier benchmark standardisé pour évaluer les systèmes de reconnaissance automatique de la parole Bambara et fournissons une réponse empirique à la question posée dans notre titre : les systèmes actuels de reconnaissance automatique de la parole Bambara ne sont pas encore prêts pour un déploiement en production.

Notre évaluation de 37 modèles ASR sur un benchmark d'une heure de qualité studio révèle que:

Le modèle le plus performant sur notre benchmark est djelia/asr-v2, atteignant un score combiné de 29,73 (WER 47,50%, CER 13,56%) dans des conditions idéales.

Aucun système évalué n'atteint la plage WER de 5-15% typique des systèmes ASR prêts à la production.

Toutes les variantes d'OpenAI Whisper et les systèmes commerciaux multilingues (non entraînés sur le Bambara) présentent un échec catastrophique, avec un WER dépassant 100 %, pire qu'une performance d'un modèle initialisé aléatoirement. Suggérer que l'apprentissage par transfert échoue là où la similitude entre la langue cible et les langues d'entraînement s'arrête.

Ces résultats devraient éclairer les attentes pour le déploiement de Bambara ASR. Les systèmes actuels peuvent convenir à des fins de recherche et de développement, mais le déploiement dans des applications de production où les utilisateurs dépendent d'une transcription précise doit être abordé avec prudence.

Le benchmark et le classement sont accessibles au public pour soutenir le développement continu et permettre une comparaison rigoureuse des futurs systèmes. Nous espérons que cette ressource contribue à une évaluation honnête des progrès et motive les investissements soutenus nécessaires à la mise en production de Bambara ASR.

## 6 Limites

Ce benchmark présente plusieurs limitations :

Conditions d'évaluation simplifiées. Notre benchmark représente des conditions acoustiques quasi idéales : enregistrement en studio, locuteur professionnel, SNR élevé, orthographe standardisée. Bien que nous supposions que les mesures rapportées ici représentent probablement les limites supérieures des performances dans le monde réel, cette affirmation pourrait ne pas tenir si certains des modèles que nous évaluons ont été entraînés sur des données plus naturalistes. En d'autres termes, l'affirmation inverse selon laquelle les modèles entraînés sur des données naturelles peuvent rencontrer plus de difficultés sur ce benchmark peut également être une interprétation valable.

Un seul locuteur et un seul domaine. La version actuelle contient des enregistrements d’un seul orateur adulte de sexe masculin lisant le texte constitutionnel. Cela limite l'évaluation de la variabilité du locuteur et du domaine, bien qu'il fournisse également un environnement d'évaluation cohérent et contrôlé.

Taille limitée. Une heure d'audio est un benchmark minimal. Cependant, des tendances cohérentes à travers 37 modèles suggèrent que les résultats se généraliseraient à des évaluations plus larges.

Limites métriques. WER et CER peuvent ne pas capturer de manière optimale la qualité de transcription pour les langues morphologiquement riches. Les travaux futurs pourraient explorer des mesures au niveau des morphèmes ou des mesures de similarité sémantique.

Sensibilité à la normalisation. Notre évaluation a appliqué une normalisation minimale du texte (minuscules, suppression de la ponctuation, normalisation des espaces blancs) pour assurer une comparaison équitable. Cependant, l'orthographe bambara permet une variation valide substantielle que notre normalisation n'aborde pas entièrement. Des contractions telles que b'a versus bɛ a, ou le k'a ambigu qui peut légitimement s'étendre à ka a, kɛ a, ou ko a selon le contexte grammatical, représentent des transcriptions équivalentes qui seraient pénalisées comme des erreurs sous le calcul standard du WER. De même, la segmentation des mots composés (yɛrɛmahɔrɔnya versus yɛrɛma hɔrɔnya) et les variantes orthographiques héritées (è/ɛ, ny/ɲ) introduisent des artefacts de notation sans rapport avec la précision de la reconnaissance. Un cadre de normalisation plus sophistiqué tenant compte de ces équivalences linguistiques pourrait donner des taux d'erreur différents et potentiellement plus significatifs. Les travaux futurs devraient étudier des stratégies de normalisation qui distinguent les véritables erreurs de reconnaissance des variations orthographiques valides ou obsolètes.

Code-switching. Le vrai discours bambara incorpore fréquemment le français, en particulier dans le contexte urbain, mais aussi dans des contextes formels, assez fréquemment. Cependant, ce premier benchmark n’informe pas sur la capacité d’un modèle à gérer le code-switching puisque cette caractéristique est délibérément absente des données.

Nous considérons ce benchmark comme une base pour le développement continu, avec des versions futures intégrant la diversité des locuteurs, la variation des domaines, la parole naturaliste et le changement de code.

## Disponibilité des données et du code

Le jeu de données de référence, le code d'évaluation et le classement public sont disponibles pour soutenir la reproductibilité et les recherches futures :

Ensemble de données de référence :

https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark

## Classement public :

https://huggingface.co/spaces/MALIBA-AI/bambara-asr-leaderboard

https://github.com/MALIBA-AI/bambara-asr-leaderboard

Nous encourageons les chercheurs à soumettre les résultats de leurs modèles au classement et à rapporter les performances sur ce benchmark dans les futures publications.

## Notes

1 hf.co/facebook ; facebookresearch/omnilingual-asr ; hf.co/asr-africa ; hf.co/MALIBA-AI ; hf.co/RobotsMali ; hf.co/djelia

2 DNENF-LN est l'organisation fondée par le gouvernement chargée de la formation en alphabétisation et de la traduction des documents officiels dans les 13 langues nationales du Mali : https://dnenfln.ml/

3 Dans les futures versions, nous collecterons des données dans divers domaines sous différentes conditions d'enregistrement, en essayant de maximiser la diversité et la représentativité du monde réel plutôt que la pureté

## Références

Audacity Team. 2024. Audacity(r). Free software distributed under the terms of the GNU General Public License (GPL). Accessed: February, 2025.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, and Michael Leventhal. 2025. Dealing with the hard facts of low-resource african nlp. Preprint, arXiv:2511.18557.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. Preprint, arXiv:2506.02280.

Sukairaj Hafiz Imam and 1 others. 2025. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. arXiv preprint arXiv:2510.01145.

Mamadou Konta and Valentin Vydrin. 2014. Propositions pour l'orthographe du bamanankan. Mandenkan, (52):3-38.

Mingfei Lau, Qian Chen, Yeming Fang, Tingting Xu, Tongzhou Chen, and Pavel Golik. 2025. Data quality issues in multilingual speech datasets: The need for sociolinguistic awareness and proactive language planning. Preprint, arXiv:2506.17525.

Alvin Nahabwe and 1 others. 2025. Benchmarking automatic speech recognition models for african languages. arXiv preprint arXiv:2512.10968.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Martin Vondrasek and Petr Pollák. 2005. Methods for speech snr estimation: Evaluation tool and analysis of vad dependency. Radioengineering, 14.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.
