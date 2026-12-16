> Machine translation (fr) of "Full Fine-Tuning vs. Parameter-Efficient Adaptation for Low-Resource African ASR: A Controlled Study with Whisper-Small" by Sukairaj Hafiz Imam, Muhammad Yahuza Bello, Hadiza Ali Umar, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad, https://aclanthology.org/2026.africanlp-main.19/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Réglage fin complet vs adaptation efficace des paramètres pour les ASR africains à faibles ressources: une étude contrôlée avec Whisper-Small

Sukairaj Hafiz Imam, Muhammad Yahuza Bello, Hadiza Ali Umar, Tadesse Destaw Belay, Idris Abdulmumin, Seid Muhie Yimam, Shamsuddeen Hassan Muhammad

**Affiliations**  
Sukairaj Hafiz Imam1,2, Muhammad Yahuza Bello1, Hadiza Ali Umar1,  
Tadesse Destaw Belay3, Idris Abdulmumin4, Seid Muhie Yimam5,  
Shamsuddeen Hassan Muhammad1,6  
1Bayero University Kano, 2Northwest University Kano, 3Instituto Politécnico Nacional,  
4University of Pretoria,5 University of Hamburg,6 Imperial College London  
Correspondence: 

## Résumé

La reconnaissance automatique de la parole (ASR) pour les langues africaines à faibles ressources (LRL) est souvent limitée par la rareté des données étiquetées et le coût élevé de l'adaptation des grands modèles de fondation. Cette étude évalue si l'ajustement fin paramétrique efficace (PEFT) peut servir d'alternative pratique à l'ajustement fin complet (FFT) pour adapter Whisper-Small avec des données de parole étiquetées limitées et des ressources de calcul contraintes. Nous avons utilisé un sous-ensemble de 10 heures de NaijaVoices couvrant Hausa, Yorùbá et Igbo, et nous avons comparé FFT avec plusieurs stratégies PEFT sous un protocole d'évaluation fixe. DoRA atteint un WER macro-moyen de 22,0 %, ce qui est très proche des 22,1 % obtenus par FFT tout en ne mettant à jour que 4M de paramètres au lieu de 240M, et cet écart reste dans la variabilité entre exécutions avec différentes graines aléatoires. Le yorùbá produit constamment les taux d'erreur de mots les plus bas, tandis que l'igbo reste le plus difficile, ce qui indique que PEFT peut fournir une exactitude proche de celle du FFT avec des exigences d'entraînement et de stockage considérablement réduites pour les systèmes ASR africains peu dotés.

## 1 Introduction

L’ASR africaine a progressé rapidement, grâce à de grands modèles de fondations auto-supervisées et multilingues tels que wav2vec 2.0, HuBERT, MMS et Whisper (Imam et al., 2025). Bien que ces modèles atteignent de bonnes performances pour de nombreuses langues bien dotées (Yang et al., 2025; Palivela et al., 2025), l'exactitude de la reconnaissance pour les LRL africaines reste souvent plus faible, ce qui se traduit généralement par des taux d'erreur de mots plus élevés et une évaluation standardisée plus limitée.

Les récents progrès en ASR africaine ont été stimulés par le pré-entraînement multilingue, l'adaptation ciblée, et la publication de corpus de parole plus diversifiés tels que AfriSpeech-200 par Afonja et al. (2024), ÌròyìnSpeech par Ogunremi et al. (2024), et NaijaVoices développé par Emezue et al. (2025). Cependant, l'adaptation des grands modèles encodeur-décodeur reste un défi en pratique en raison du coût computationnel de la FFT et de la complexité linguistique de nombreuses langues africaines, y compris le ton, les diacritiques et le code-switching fréquent.

PEFT résout cette limitation en figeant l’ossature et en mettant à jour seulement un petit nombre de paramètres d’adaptateur nouvellement introduits, plutôt que le modèle entier (Ali et coll., 2025). Des méthodes telles que LoRA (Kwok et al., 2024), DoRA (Joseph et Baby, 2024), AdaLoRA (Kwok et al., 2024), et IA3 (Wang et al., 2024) ont montré que des adaptations légères peuvent approcher les performances de FFT tout en nécessitant bien moins de paramètres entraînables. Malgré un intérêt croissant, leur comportement relatif pour la reconnaissance automatique de la parole africaine multilingue sous une supervision sévèrement faible en ressources reste peu exploré.

Dans ce travail, nous évaluons si PEFT peut efficacement adapter Whisper-Small à Hausa, Yoruba et Igbo dans des conditions de ressources extrêmement faibles. En utilisant NaijaVoices, nous construisons un sous-ensemble stratifié de 10 heures (environ 3,3 heures par langue), appliquons un prétraitement audio et textuel standard, et entraînons un ensemble de stratégies d'adaptation contrôlées (FFT et PEFT). Pour permettre une comparaison équitable entre les variantes de méthodes PEFT, nous fixons le rang de l'adaptateur à r = 32 et l'échelle à α = 64, et nous standardisons l'optimisation et le décodage sur tous les runs. Nous rapportons le WER par langue et le WER macro-moyen sur des données de test mises de côté, en mettant l'accent sur le compromis exactitude-paramètre lors de l'adaptation de grands modèles ASR dans des contextes de langues africaines contraints en termes de calcul et de données.

Le présent document contribue de trois façons : (i) Tout d'abord, nous présentons une configuration contrôlée pour l'adaptation de Whisper-Small sur NaijaVoices en utilisant seulement 10 heures de parole transcrite. (ii) nous effectuons un banc d'essai de FFT contre des méthodes PEFT courantes pour le hausa, le yorùbá et l'igbo, et (iii) nous analysons le compromis entre l'exactitude de reconnaissance et le nombre de paramètres entraînables pour montrer quand PEFT est une alternative pratique à FFT pour l'ASR des langues africaines peu dotées.

## 2 Travaux connexes

Les récents progrès en reconnaissance automatique de la parole (ASR) africaine ont été soutenus à la fois par les avancées méthodologiques et la publication de corpus de parole plus diversifiés. Les ensembles de données notables comprennent AfriSpeech-200, un corpus de 200 heures d’anglais accentué africain couvrant 120 accents (Afonja et al., 2024), ainsi que des ressources linguistiques spécifiques telles que ÌròyìnSpeech, un corpus de 42 heures de Yorùbá couvrant les nouvelles et le discours créatif (Ogunremi et al., 2024), et NaijaVoices, un vaste ensemble de données vocales nigérianes avec des accents et des contextes d’enregistrement variés (Emezue et al., 2025). Collectivement, ces efforts soulignent le rôle central de la taille de l'ensemble de données, de la couverture linguistique et de la qualité de la transcription dans la détermination de l'efficacité des modèles ASR pré-entraînés pour les langues africaines.

En plus de l'expansion des jeux de données, les améliorations ont été stimulées par l'apprentissage auto-supervisé (SSL) et les stratégies d'entraînement multilingues. Mdhaffar et al. (2024) ont comparé plusieurs encodeurs SSL pour l'ASR et la compréhension de la langue parlée sur le dialecte tunisien, rapportant le WER le plus bas parmi les modèles évalués avec w2v-BERT 2.0. De même, Abdou Mohamed et al. (2024) ont examiné l'ASR multilingue à travers plusieurs langues africaines en contrastant l'entraînement conjoint, l'entraînement dépendant de la langue avec identification de la langue, et la tokenisation indépendante de la langue, montrant que l'entraînement multilingue et la gestion minutieuse des diacritiques peuvent améliorer la reconnaissance pour les scripts tonaux. Le réglage fin reste particulièrement important dans les scénarios sensibles au domaine et à l'alternance codique. Par exemple, Babatunde et al. (2025) ont développé un système ASR en alternance codique yorùbá-anglais en procédant à l'ajustement fin de modèles monolingues et multilingues, tandis que Chevtchenko et al. (2025) ont ajusté finement Wav2Vec 2.0, HuBERT et Whisper pour l'évaluation de la lecture chez les enfants xhosa.

Malgré ces avancées, la plupart des travaux antérieurs en reconnaissance automatique de la parole africaine (ASR) s'appuient encore sur la FFT, qui met à jour tous les paramètres du modèle, augmentant ainsi les exigences de mémoire d'entraînement et produisant des poids de modèle sauvegardés qui nécessitent généralement un accès aux GPU modernes. Ces coûts deviennent plus restrictifs lorsque seule une quantité limitée de parole transcrite est disponible, comme dans les jeux de données tels que NaijaVoices. PEFT offre une alternative pratique en gelant le backbone et en n'entraînant que des modules légers spécifiques à la tâche, réduisant ainsi le nombre de paramètres entraînables et la taille des poids de modèle sauvegardés tout en supportant un entraînement itératif sous des contraintes de calcul (Kwok et al., 2024 ; Wang et al., 2024 ; Joseph et Baby, 2024).

## 3 Méthodologie

La figure 1 résume le pipeline expérimental conçu pour séparer et quantifier l’impact de PEFT en cas de rareté extrême des données. Le pipeline se compose de quatre étapes: (i) la curation et le prétraitement de données peu dotées, (ii) l'instanciation du modèle de base, (iii) l'évaluation comparative standardisée des stratégies FFT et PEFT avec des mises à jour de paramètres définies, et (iv) l'évaluation standardisée sous une métrique de décodage et de notation fixe. Pour garantir une évaluation standardisée et cohérente entre les méthodes, nous avons fixé la taille de l'ensemble d'entraînement (10 heures), la normalisation du texte, la configuration de décodage et les métriques d'évaluation pour toutes les expériences.

## 3.1 Curation et prétraitement des données

Nous utilisons le corpus NaijaVoices et nous concentrons sur le haoussa, le yorùbá et l'igbo, des langues nigérianes largement parlées avec des propriétés phonologiques et orthographiques diverses, y compris le ton et les diacritiques, ce qui permet une comparaison contrôlée au sein d'un seul jeu de données. Pour refléter un contexte réaliste de faibles ressources tout en maintenant les langues comparables, nous échantillonnons un sous-ensemble aléatoire stratifié de 10 heures qui est approximativement équilibré entre les trois langues (environ 3,3 heures par langue). Cela limite l'influence du déséquilibre linguistique sur les résultats, de sorte que les différences de WER sont moins susceptibles d'être causées par des données d'entraînement inégales entre les langues. Nous partitionnons ensuite ce sous-ensemble de 10 heures en répartitions 60/20/20 d'entraînement, de validation et de test en utilisant un découpage disjoint par locuteur (par speaker_id) pour éviter les fuites de locuteurs entre les répartitions. Tout l'audio est rééchantillonné à 16 kHz pour correspondre au front-end de Whisper, et chaque segment est complété ou tronqué pour s'adapter à la fenêtre de contexte de 30 secondes de Whisper (Simic et Bocklet, 2024). Les transcriptions sont normalisées à une orthographe cohérente tout en préservant les diacritiques spécifiques à la langue pour maintenir les distinctions lexicales et éviter les erreurs d'évaluation dues à une normalisation trop agressive.

## 3.2 Modèle de base

Nous adoptons Whisper-Small comme modèle de base ASR encodeur-décodeur. Il transforme une forme d'onde d'entrée en caractéristiques log-Mel et génère une séquence de jetons par décodage autorégressif. Bien que Whisper offre un fort transfert multilingue, la performance sur les langues sous-représentées peut être inférieure à celle des langues à ressources élevées (Pratama et Amrullah, 2024). Nous évaluons donc l'adaptation ciblée en utilisant le réglage fin complet (FFT) et le réglage fin efficace en paramètres (PEFT) dans des conditions expérimentales identiques. Whisper-Small est choisi comme un compromis pratique entre la capacité multilingue et le coût de calcul, permettant des comparaisons contrôlées et la réplication multi-semences sous un calcul limité.

p03-01.png

Figure 1 : Le pipeline montre un pipeline ASR peu doté : un sous-ensemble stratifié de 10 heures issu de NaijaVoices (Hausa/Yoruba/Igbo) est prétraité (16 kHz, 30s de remplissage/coupe, diacritique préservé), utilisé pour adapter un modèle Whisper pré-entraîné avec les méthodes FFT et PEFT (DoRA, AdaLoRA, LoRA, IA3), puis évalué sur la partition de test fixe réservée à partir du sous-ensemble de 10 heures (60/20/20).

## 3.3 Stratégies d'ajustement fin

Comme illustré à la figure 1, notre pipeline conserve l'ensemble de données, les étapes de prétraitement et le protocole d'évaluation fixes, puis applique cinq stratégies d'adaptation au même modèle de base Whisper pré-entraîné. Soit W ∈ Rd×k une matrice de pondération représentative du modèle, où d est la dimension des caractéristiques d'entrée et k est la dimension de sortie, et soit W<sub>0</sub> ∈ Rd×k la matrice de pondération pré-entraînée correspondante issue du point de contrôle Whisper. Cette notation offre une vue unifiée des branches d'adaptation en exprimant chaque méthode comme une manière particulière de mettre à jour W par rapport à W<sub>0</sub>.

FFT (FFT) : En tant que référence à haute capacité, FFT met à jour tous les paramètres du modèle (Simic et Bocklet, 2024) :

p03-02.png

où ∆W ∈ Rd×k est sans contrainte. Bien qu'elle offre une flexibilité maximale, la FFT est coûteuse en calcul et en mémoire, et elle est plus sujette au surapprentissage dans les contextes de faible volume de données.

LoRA (Low-Rank Adaptation) : LoRA gèle les poids pré-entraînés W0 et apprend une mise à jour de faible rang (Kwok et al., 2024) :

p03-03.png

où B ∈ Rd×r et A ∈ Rr×k sont les facteurs de rang faible entraînables. En particulier, B mappe un espace d'adaptation latent de dimension r à l'espace de sortie de dimension d, tandis que A projette l'entrée de dimension k dans le même espace de dimension r. Le rang r contrôle la capacité de l'adaptateur, avec r ≪ min(d, k).

La sortie de la couche pour un vecteur d'entrée x devient

p03-04.png

Ainsi, seuls A et B sont mis à jour pendant l'entraînement, contraignant l'adaptation à un sous-espace de faible dimension.

DoRA (Weight-Decomposed Low-Rank Adaptation): DoRA découple la magnitude du poids de sa direction pour mieux approximer le comportement de la FFT au niveau de la taille de la PEFT (Joseph et Baby, 2024). Spécifiquement, il représente les poids via un vecteur de magnitude m et une matrice directionnelle V :

p04-01.png

où ∥·∥<sub>c</sub> désigne la norme par colonne et ⊙ est le produit de Hadamard. Pendant l'adaptation, DoRA applique une mise à jour LoRA à la direction tout en apprenant explicitement la magnitude :

p04-02.png

Cette formulation permet un contrôle indépendant de la mise à l'échelle des caractéristiques (via m) et des changements directionnels (via V<sub>0</sub> + BA), ce qui peut être bénéfique dans les contextes peu dotés où des mises à jour trop flexibles peuvent entraîner un surajustement.

AdaLoRA : AdaLoRA étend LoRA en allouant dynamiquement la capacité de rang entre les couches pendant l'entraînement, en concentrant les paramètres dans les couches qui contribuent davantage à la tâche tout en maintenant une taille d'adaptation globale fixe (Kwok et al., 2024; Ali et al., 2025).

IA3 : IA3 module les activations en utilisant des vecteurs légers appris (Kwok et al., 2024). Une instantiation courante met à l'échelle les activations projetées en

p04-03.png

où l est entrainable et W<sub>0</sub> reste gelé. IA3 est très efficace en termes de paramètres mais peut être moins expressive que les mises à jour de poids de rang faible.

## 3.4 Protocole d'évaluation standardisé

Tous les résultats sont rapportés sur une division de test retenue construite à partir du même sous-ensemble de 10 heures pour assurer une évaluation juste et directement comparable entre les méthodes. Nous n'utilisons pas l'ensemble de test original de NaijaVoices car notre objectif n'est pas de comparer les performances sur le corpus complet, mais de comparer les stratégies d'adaptation sous une quantité fixe et étroitement contrôlée de parole transcrite. L'évaluation sur l'ensemble de test complet déplacerait l'évaluation en dehors de ce cadre contrôlé et rendrait plus difficile l'attribution des différences de performance à la méthode d'adaptation plutôt qu'aux différences dans les conditions de données.

## 4 Résultats et discussion

## 4.1 Configuration d'évaluation

Toutes les expériences utilisent le même point de contrôle Whisper-Small comme modèle de base et suivent la procédure de curation et de prétraitement des données décrite dans la section 3.1.

L'entraînement a été effectué sur un seul GPU NVIDIA A100 à l'aide de l'optimiseur AdamW avec une planification linéaire du taux d'apprentissage. Pour les méthodes PEFT (LoRA, AdaLoRA et DoRA), nous avons fixé la configuration de l'adaptateur à rang r = 32 et à échelle α = 64 pour permettre une comparaison contrôlée et adaptée à la capacité. IA3 ne repose pas sur des adaptateurs de rang inférieur et a été configuré sous sa formulation standard. Lors de l'inférence, nous avons appliqué le décodage gourmand (température T = 0) pour produire des hypothèses déterministes.

Réplication multi-semences. Parce que la marge DoRA-FFT est très faible (0,1 WER), nous quantifions en outre la variabilité d'une exécution à l'autre en réentraînant uniquement les deux configurations les plus performantes (FFT et DoRA) sur plusieurs graines aléatoires (42, 43, 44), tout en maintenant fixes le découpage des données, le prétraitement et tous les hyperparamètres. Nous rapportons la moyenne ± l'écart-type du WER sur la même partition de test retenue pour ces réplications.

## 4.2 Principales performances de l'ASR et tendances par langue

Le tableau 1 résume les performances comparatives des stratégies d'adaptation complètes et efficaces sur les paramètres de la division de test retenue de notre sous-ensemble stratifié de 10 heures. Les résultats révèlent un ordre stable entre les méthodes: DoRA obtient le meilleur WER macro-moyen, suivi de près par FFT (FFT), puis AdaLoRA, LoRA, et enfin IA3. DoRA atteint un WER moyen de 22,0%, correspondant effectivement à la ligne de base FFT de 22,1% malgré la mise à jour d'une petite fraction seulement des paramètres du modèle. Bien que l'écart absolu entre DoRA et FFT (0,1 WER) soit étroit et puisse tomber dans la variance expérimentale typique, l'implication clé est méthodologique. Pour valider cela, nous répétons FFT et DoRA sur trois graines aléatoires et rapportons WER moyen±std dans le tableau 2. Les résultats répliqués soutiennent la même interprétation que la comparaison en une seule exécution : DoRA est statistiquement comparable à FFT sous le régime de 10 heures. Sous une contrainte stricte de 10 heures, une approche PEFT peut atteindre la parité avec FFT, soutenant le PEFT comme une alternative pratique lorsque les budgets de calcul et de mémoire sont contraints ou lorsque FFT est sujet à l'instabilité.

L'analyse spécifique à la langue met également en évidence des modèles systématiques. Le yoruba donne systématiquement le WER le plus bas parmi les méthodes (20,1 %-23,6 %), ce qui suggère un transfert plus fort de la distribution de pré-entraînement du backbone ou un alignement acoustique/phonologique plus favorable dans notre sous-ensemble. En revanche, l'igbo reste la langue la plus difficile (23,5% à 27,2%), ce qui reflète la difficulté d'apprendre des mappages robustes à partir d'une exposition limitée dans un contexte sensible au ton où la hauteur peut altérer le sens lexical; sous de telles contraintes, les confusions tonales résiduelles peuvent contribuer à des erreurs de substitution et de suppression même lorsque l'orthographe est préservée. Hausa se situe généralement entre ces deux extrêmes. Fait important, DoRA améliore la LoRA standard de 1,3 WER absolu sur la macro-moyenne (22,0% contre 23,3%), ce qui indique que les gains ne sont pas simplement dus au PEFT lui-même, mais au raffinement architectural spécifique de DoRA. La figure 2 visualise les profils de WER par langue du tableau 1, soulignant la tendance constante selon laquelle le yoruba est le plus facile et l'igbo le plus difficile sous la contrainte des 10 heures. En même temps, DoRA reste compétitif dans les trois langues.

p05-01.png

Tableau 1 : Comparaison du WER sur la division de test réservée de notre sous-ensemble stratifié de 10 heures de NaijaVoices, rapportée par langue (hausa, yoruba, igbo) et comme macro-moyenne entre les langues pour toutes les stratégies d'ajustement fin.

p05-02.png

Tableau 2 : Sensibilité aux graines aléatoires sur la division de test retenue (même sous-ensemble de 10 heures) : WER moyen±écart-type sur trois graines aléatoires (42, 43, 44) pour les deux meilleures configurations.

## 4.3 Efficacité des paramètres et implications pratiques

Au-delà de l'exactitude, une motivation clé de PEFT est la réduction du nombre de paramètres entraînables et de la taille des mises à jour spécifiques à la tâche. La FFT (FFT) met à jour essentiellement tous les paramètres Whisper-Small, ce qui augmente généralement les exigences de mémoire en temps d'apprentissage car les gradients et les états d'optimisation doivent être stockés pour tous les paramètres. En revanche, DoRA entraîne uniquement un petit ensemble de paramètres supplémentaires tout en atteignant une proximité avec FFT en termes de WER moyen global. Un ensemble plus petit de paramètres entraînables implique également une empreinte d'adaptation plus petite, ce qui peut réduire le stockage nécessaire pour sauvegarder et partager les modèles adaptés et peut rendre l'itération plus réalisable sous des contraintes de calcul. La figure 3 résume le compromis exactitude-efficacité observé dans nos résultats.

p05-03.png

Figure 2 : Diagramme radar du WER (↓) à travers le haoussa, le yoruba et l'igbo. DoRA présente des performances proches de la référence par rapport à FFT dans toutes les langues, AdaLoRA et LoRA produisent un WER plus élevé, et IA3 réalise le pire ; le yoruba atteint le WER le plus bas tandis que l'igbo reste le plus difficile.

p05-04.png

Figure 3 : WER moyen (↓) tracé en fonction des paramètres entraînables. DoRA atteint une exactitude de niveau FFT (22,0 contre 22,1) tout en entraînant ∼4M de paramètres plutôt que ∼240M, tandis que IA3 est le plus efficace en termes de paramètres (<1M) mais subit la plus forte dégradation de l'exactitude.

## 4.4 Ablation : Contribution de la décomposition en poids de DoRA

Pour isoler la contribution de la décomposition magnitude-direction de DoRA, nous comparons DoRA directement avec LoRA standard sous une capacité d'adaptateur adaptée (r = 32, α = 64). Nous considérons cette comparaison comme une ablation architecturale, car LoRA effectue uniquement une mise à jour directionnelle de faible rang. En revanche, DoRA apprend en outre une composante de magnitude explicite qui découple le redimensionnement des caractéristiques des déplacements directionnels. Comme le montre le tableau 1, le passage de la DoRA à la LoRA fait passer la moyenne macro des WER de 22,0% à 23,3% (+1,3 absolu). Cette dégradation suggère que dans des contraintes de ressources extrêmement faibles, l'adaptation uniquement via un sous-espace directionnel de rang bas peut être insuffisante; la capacité de redimensionner explicitement les magnitudes des caractéristiques aide à aligner les représentations de Whisper pré-entraînées avec le domaine de langue cible, améliorant la stabilité et la généralisation. En ce sens, la composante magnitude dans DoRA n'est pas redondante - elle semble être un mécanisme essentiel pour une adaptation efficace lorsque les données étiquetées sont rares.

## 4.5 Limitations et travaux futurs

Malgré les résultats encourageants, plusieurs limitations subsistent. Tout d'abord, l'écart de performance entre DoRA et le réglage fin complet est faible, de sorte que nous quantifions explicitement la variabilité d'une exécution à l'autre en répliquant les deux configurations les plus fortes sur plusieurs graines aléatoires (tableau 2). Cependant, les références PEFT restantes sont rapportées à partir d'exécutions uniques ; une réplication plus large et des tests statistiques formels sur l'ensemble des méthodes restent des orientations importantes pour les travaux futurs.

Deuxièmement, l'étude évalue seulement trois langues, qui sont linguistiquement distinctes et sont tirées d'un seul contexte national. Étendre l'analyse à des langues d'autres régions et familles africaines aiderait à évaluer si la parité observée PEFT-FFT se généralise à une gamme plus large de conditions linguistiques et géographiques.

Troisièmement, nos expériences se concentrent sur un seul modèle de backbone, Whisper-Small. Les travaux futurs devraient examiner si des tendances similaires d'efficacité des paramètres s'appliquent à d'autres architectures pour clarifier la mesure dans laquelle les résultats sont spécifiques au modèle.

Quatrième, toutes les évaluations sont réalisées en domaine sur un sous-ensemble fixe de NaijaVoices. Bien que cette configuration contrôlée permette une comparaison nette des stratégies d’adaptation, des expériences supplémentaires sous changement de domaine refléteraient mieux le déploiement réel de l’ASR en Afrique.

Enfin, notre analyse considère un seul régime de ressources extrêmement faibles (10 heures de parole transcrite). L’exploration de multiples budgets de données (p. ex., 2h, 5h, 20h) permettrait de mieux comprendre quand le PEFT est le plus avantageux et comment ses avantages évoluent à mesure que de plus en plus de données étiquetées deviennent disponibles.

## 5 Conclusion

Cette étude a évalué la FFT et l'adaptation efficace en paramètres de Whisper-Small pour le haoussa, le yoruba et l'igbo en utilisant un sous-ensemble stratifié de 10 heures de NaijaVoices, les résultats étant rapportés sur la division de test réservée (60/20/20 entraînement/validation/test). DoRA a obtenu des performances macro-moyennes indiscernables de FFT (22,0% WER), correspondant à FFT (22,1%) tout en mettant à jour environ 4M de paramètres au lieu de 240M. La réplication avec plusieurs graines aléatoires des deux meilleures configurations conforte cette conclusion de parité dans le cadre des 10 heures. Ces résultats montrent que, dans des contraintes de ressources extrêmement faibles, une adaptation structurée de bas rang peut préserver les connaissances multilingues préalables de Whisper tout en offrant une exactitude de reconnaissance de niveau FFT avec des coûts d'entraînement et de stockage considérablement réduits. En traitant DoRA versus LoRA comme une ablation architecturale, la décomposition magnitude-direction ajoutée a amélioré le WER moyen de 1,3 points, suggérant que le rééchelonnement explicite des caractéristiques renforce la stabilité de l'adaptation au-delà des mises à jour directionnelles de bas rang seules. En pratique, cela fait du PEFT une option convaincante pour le développement de l'ASR en Afrique, où l'entraînement itératif et le déploiement sont souvent contraints. Bien qu'une évaluation supplémentaire de la robustesse soit nécessaire, les résultats établissent une forte ligne de base pour l'adaptation efficace et motivent des études plus larges à travers les domaines, les dialectes et une plus grande couverture linguistique.

## Références

Naira Abdou Mohamed, Anass Allak, Kamel Gaanoun, Imade Benelallam, Zakarya Erraji, and Abdessalam Bahafid. 2024. Multilingual speech recognition initiative for african languages. International Journal of Data Science and Analytics, pages 1-16.

Tejumade Afonja, Tobi Olatunji, Sewade Ogun, and 1 others. 2024. Performant asr models for medical entities in accented speech. arXiv preprint arXiv:2406.12387.

Mohamed Nabih Ali, Daniele Falavigna, and Alessio Brutti. 2025. Efl-peft: A communication efficient federated learning framework using peft sparsification for asr. In ICASSP 2025 - 2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1-5.

Oreoluwa Boluwatife Babatunde, Victor Tolulope Olufemi, Emmanuel Bolarinwa, Kausar Yetunde Moshood, and Chris Chinenye Emezue. 2025. Beyond monolingual limits: Fine-tuning monolingual asr for yoruba-english code-switching. In Proceedings of the 7th Workshop on Computational Approaches to Linguistic Code-Switching, pages 18-25.

Sergio Chevtchenko, Nikhil Navas, Rafaella Vale, Franco Ubaudi, Sipumelele Lucwaba, Cally Ardington, Soheil Afshar, Mark Antoniou, and Saeed Afshar. 2025. An end-to-end approach for child reading assessment in the Xhosa language, pages 106-119. Lecture Notes in Computer Science. Springer. International Conference on Artificial Intelligence in Education, AIED; Conference date: 22-07-2025 Through 26-07-2025.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Sewade Ogun, Bunmi Akinremi, David Ifeoluwa Adelani, and 1 others. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. arXiv preprint arXiv:2505.20564.

Sukairaj Hafiz Imam, Tadesse Destaw Belay, Kedir Yassin Husse, Ibrahim Said Ahmad, Idris Abdulmumin, Hadiza Ali Umar, Muhammad Yahuza Bello, Joyce Nakatumba-Nabende, Seid Muhie Yimam, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. arXiv preprint arXiv:2510.01145.

George Joseph and Arun Baby. 2024. Speaker Personalization for Automatic Speech Recognition using Weight-Decomposed Low-Rank Adaptation. In Interspeech 2024, pages 2875-2879.

Chin Yuen Kwok, Sheng Li, Jia Qi Yip, and Eng Siong Chng. 2024. Low-resource language adaptation with ensemble of peft approaches. IEEE, pages 1-6.

Salima Mdhaffar, Haroun Elleuch, Fethi Bougares, and Yannick Estève. 2024. Performance analysis of speech encoders for low-resource SLU and ASR in Tunisian dialect. In Proceedings of the Second Arabic Natural Language Processing Conference, pages 130-139. Association for Computational Linguistics.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. ÌròyìnSpeech: A multi-purpose Yorùbá speech corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LRECCOLING 2024), pages 9296-9303, Torino, Italia. ELRA and ICCL.

Hemant Palivela, Meera Narvekar, David Asirvatham, Shashi Bhusan, Vinay Rishiwal, and Udit Agarwal. 2025. Code-switching asr for low-resource indic languages: A hindi-marathi case study. IEEE Access.

Riefkyanov Surya Adia Pratama and Agit Amrullah. 2024. Analysis of whisper automatic speech recognition performance on low resource language. Jurnal Pilar Nusa Mandiri, 20(1):1-8.

Christopher Simic and Tobias Bocklet. 2024. Self-supervised adaptive av fusion module for pre-trained asr models. In ICASSP 2024-2024 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 12787-12791. IEEE.

Luping Wang, Sheng Chen, Linnan Jiang, Shu Pan, Runze Cai, Sen Yang, and Fei Yang. 2024. Parameter-efficient fine-tuning in large models: A survey of methodologies. arXiv preprint arXiv:2410.19878.

Yifan Yang, Zheshu Song, Jianheng Zhuo, Mingyu Cui, Jinpeng Li, Bo Yang, Yexing Du, Ziyang Ma, Xunying Liu, Ziyuan Wang, and 1 others. 2025. Gigaspeech 2: An evolving, large-scale and multidomain asr corpus for low-resource languages with automated crawling, transcription and refinement. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2673-2686.
