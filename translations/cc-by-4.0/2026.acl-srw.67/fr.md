> Machine translation (fr) of "Thesis Proposal: Self-Adaptive and Epistemic Uncertainty-Guided ASR of Dense Intra-Sentential Code-Switched Speech for African Low-Resource Languages" by Umar Baba Umar, Sulaimon Adebayo Bashir, Abdulmalik Danlami Mohammed, Amina Gogo Tafida, https://aclanthology.org/2026.acl-srw.67/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Projet de thèse : ASR auto-adaptatif et guidé par l'incertitude épistémique de la parole dense intra-sententielle à alternance codique pour les langues africaines peu dotées

Umar Baba Umar, Sulaimon Adebayo Bashir, Abdulmalik Danlami Mohammed, Amina Gogo Tafida

**Affiliations**  
Umar Baba Umar  
Sulaimon Adebayo Bashir  
Abdulmalik Danlami Mohammed  
Amina Gogo Tafida  
Federal University of Technology Minna, Nigeria  


## Résumé

La reconnaissance automatique de la parole (ASR) a obtenu de bonnes performances pour les langues bien dotées, mais la parole dense à alternance codique intra-phrastique dans les contextes africains peu dotés reste sous-explorée. Les systèmes ASR multilingues et prétrainés existants améliorent l'exactitude de reconnaissance générale, mais ils restent faibles au niveau des régions de commutation, sensibles au déséquilibre linguistique lors de l'adaptation, et sont généralement évalués avec des métriques qui masquent les erreurs spécifiques à la commutation. Cette thèse propose un cadre auto-adaptatif et guidé par l'incertitude épistémique pour l'ASR en alternance codique pour les langues africaines peu dotées, en utilisant le haoussa–anglais (Engausa) et le haoussa–yorùbá comme études de cas. Le travail examine trois questions liées : (1) comment concevoir un corpus en alternance codique linguistiquement informé avec une annotation explicite des régions de commutation et des partitions étiquetées/non étiquetées pour l'apprentissage adaptatif, (2) si l'incertitude épistémique est systématiquement élevée autour des régions de commutation et peut guider la sélection de pseudo-étiquettes dans l'entraînement semi-supervisé, et (3) si l'adaptation consciente de la commutation avec une tâche auxiliaire d'identification de la langue et une supervision des frontières peut réduire les erreurs de reconnaissance sans augmenter l'oubli catastrophique. L'objectif à long terme est de développer des systèmes ASR évolutifs et économes en données qui modélisent l'alternance codique comme un phénomène linguistique structuré plutôt que comme du bruit dans la parole africaine multilingue.

## 1 Introduction

La reconnaissance automatique de la parole (ASR) est devenue un composant fondamental du traitement automatique des langues, permettant aux machines de transcrire et d'interpréter la langue parlée à grande échelle. Les avancées dans l'apprentissage profond, le pré-entraînement auto-supervisé et le transfert multilingue ont considérablement amélioré les performances de l'ASR pour les langues bien dotées, soutenant des applications telles que les assistants vocaux, la transcription de réunions et les systèmes de sous-titrage (Radford et al., 2022; Pratap et al., 2024). De grands modèles multilingues tels que Whisper (Radford et al., 2022) et Massively Multilingual Speech (MMS) (Pratap et al., 2024) démontrent un transfert interlingue efficace à travers des centaines de langues.

p01-01.png

Figure 1 : Exemple d'alternance codique intra-phrastique dense dans la parole haoussa–anglais. L'énoncé contient de multiples alternances de langues au sein d'une seule phrase, reflétant les schémas de communication bilingue naturels.

Cependant, les environnements de parole du monde réel ne sont pas uniformément monolingues. Dans les communautés multilingues, les locuteurs alternent fréquemment entre les langues au cours d'une conversation ou même au sein d'un seul énoncé, un phénomène connu sous le nom d'alternance codique (Poplack, 1980; Myers-Scotton, 1997). L'alternance codique intra-phrastique dense est particulièrement difficile pour l'ASR car elle introduit des transitions phonologiques, lexicales et syntaxiques abruptes au sein de la même phrase. Ces transitions augmentent l'ambiguïté acoustique, perturbent la continuité de la langue et concentrent souvent les erreurs de reconnaissance autour des régions de commutation.

Pour illustrer l'alternance codique intra-phrastique dense dans les contextes multilingues africains, considérons l'exemple de la Figure 1, où un locuteur alterne entre le haoussa et l'anglais à plusieurs reprises au sein d'un seul énoncé.

Ce défi est particulièrement pertinent dans les contextes multilingues africains. Au Nigeria, les langues autochtones coexistent avec l'anglais dans l'éducation, les médias, le commerce, la gouvernance et la communication quotidienne, rendant la parole bilingue et multilingue très courante. Dans de tels environnements, les locuteurs peuvent alterner entre l'anglais et les langues locales pour l'emphase, le vocabulaire technique, le changement de sujet, l'identité sociale et l'efficacité communicative. Pourtant, la recherche ASR à alternance codique s'est concentrée de manière disproportionnée sur des paires à ressources élevées ou relativement bien étudiées telles que mandarin-anglais et arabe-anglais (Lyu et al., 2010; Ali et Aldarmaki, 2024). Ces lignes de travail sont importantes, mais elles ne résolvent pas la combinaison spécifique de ressources bilingues clairsemées, de déséquilibre linguistique et d'adaptation à faibles ressources qui caractérise l'ASR à alternance codique en Afrique.

Une lecture attentive de la littérature existante suggère que le problème est plus large que la simple rareté des données. Premièrement, de nombreux corpus disponibles sont principalement monolingues ou faiblement annotés pour la commutation. Deuxièmement, les systèmes ASR multilingues actuels traitent généralement la commutation comme un sous-produit implicite de l'apprentissage multilingue plutôt que comme une cible de modélisation supervisée. Troisièmement, les méthodes d'apprentissage adaptatif et semi-supervisé restent vulnérables au bruit des pseudo-étiquettes, au biais de la langue dominante et à l'oubli catastrophique. Enfin, les métriques d'évaluation standard telles que le taux d'erreur de mots (WER) cachent fréquemment les erreurs spécifiques qui comptent le plus dans la parole à alternance codique, en particulier les échecs dans les régions de frontière et le déséquilibre linguistique.

Cette thèse aborde ces problèmes par le biais d'un programme de recherche unifié axé sur l'ASR intra-sententiel africain à code commuté, en utilisant Hausa-anglais (Engausa) et Hausa-Yorùb comme études de cas. Les travaux sont guidés par trois questions de recherche :

RQ1 : Comment concevoir un corpus oral africain à alternance codique informé par la linguistique pour capturer les régions de commutation, distinguer les emprunts des événements d'alternance codique authentiques et soutenir à la fois l'entraînement supervisé et semi-supervisé de l'ASR ?

RQ2: L'incertitude épistémique est-elle systématiquement plus élevée dans les régions à commutation de code que dans les régions monolingues, et l'incertitude consciente des frontières peut-elle améliorer la sélection des pseudo-étiquettes dans l'ASR à commutation de code semi-supervisée?

RQ3: L'adaptation consciente des commutations qui combine la tâche auxiliaire d'identification de la langue, la supervision des régions de frontière et la pondération guidée par l'incertitude peut-elle améliorer l'ASR intra-phrastique dense à alternance codique tout en réduisant l'oubli catastrophique entre les langues?

Ensemble, ces questions définissent un cadre pour traiter l'alternance codique non pas comme du bruit, mais comme un phénomène linguistique structuré qui nécessite une conception explicite de corpus, un apprentissage adaptatif et une évaluation sensible aux commutations.

## 2 Contexte

## 2.1 Reconnaissance automatique de la parole en alternance codique

L'alternance codique désigne l'alternance entre deux ou plusieurs langues au sein d'un discours ou d'un même énoncé (Poplack, 1980). Dans les communautés de parole multilingues, la commutation intra-phrastique est particulièrement difficile pour l'ASR car elle introduit des discontinuités acoustiques et lexicales localisées. Les systèmes ASR monolingues traditionnels supposent des distributions acoustiques et des lexiques relativement stables au sein d'un énoncé, tandis que l'ASR à alternance codique doit gérer la transcription et la différenciation implicite des langues autour des transitions linguistiques.

Les premiers systèmes ASR d'alternance codique utilisaient souvent des stratégies de pipeline qui combinaient l'identification de la langue avec le décodage monolingue (Lyu et Lyu, 2008). Bien que de tels systèmes aient amélioré la segmentation dans des contextes contrôlés, ils ont souvent souffert de la propagation des erreurs et de la reconnaissance instable aux points de commutation. Des travaux ultérieurs ont introduit des corpus conversationnels à alternance codique tels que SEAME pour l'ASR mandarin–anglais (Lyu et al., 2010) et des modèles acoustiques multilingues pour la reconnaissance de langues mélangées (Yılmaz et al., 2018). Les méthodes plus récentes utilisent des transformeurs multilingues, des modèles de parole prétraînés et un ajustement fin basé sur des adaptateurs (Radford et al., 2022; Pratap et al., 2024; Kulkarni et al., 2023). Pourtant, la littérature rapporte de manière constante que les régions de commutation restent difficiles et que les améliorations globales du WER n'impliquent pas nécessairement une gestion stable des commutations intra-phrastiques denses.

## 2.2 Parole africaine peu dotée et conception de corpus

Des initiatives récentes ont amélioré les ressources de la parole africaine peu dotée, notamment OkwuGbé (Dossou et Emezue, 2021), les efforts liés à Masakha (Adelani et al., 2021), NaijaVoices (Emezue et al., 2025) et WAXAL (Diack et al., 2026). Ces jeux de données sont précieux pour l'ASR multilingue, mais la plupart sont principalement monolingues et ne fournissent pas d'annotation dense de l'alternance intra-phrastique. Les revues centrées sur les données montrent également que l'augmentation synthétique peut étendre les ensembles d'entraînement à alternance codique, mais que la parole synthétique manque souvent de variabilité conversationnelle et de comportement réaliste de commutation (Sharma et al., 2020; Nguyen et al., 2022; Yu et al., 2023; Hussein et al., 2023; Liang et al., 2023). La principale limitation des données est donc structurelle plutôt que purement quantitative.

## 2.3 Apprentissage adaptatif et estimation de l'incertitude

Les méthodes ASR adaptatives et semi-supervisées visent à réduire la dépendance à la parole étiquetée en affinant des modèles multilingues pré-entraînés ou en exploitant la parole non étiquetée par pseudo-étiquetage (Zhang et al., 2020; Khurana et al., 2021; Radford et al., 2022; Pratap et al., 2024). Bien que ces méthodes améliorent l'efficacité des données, elles restent vulnérables au bruit des pseudo-étiquettes, au déséquilibre linguistique et à l'oubli catastrophique (Lugosch et al., 2022; Babatunde et al., 2025a). Les approximations bayésiennes telles que le Monte Carlo Dropout offrent une méthode pratique pour estimer l'incertitude épistémique (Gal et Ghahramani, 2016). Cependant, dans l'ASR à alternance codique, l'incertitude a rarement été analysée comme un signal structuré lié à des régions de commutation.

## 2.4 Défis d'évaluation dans l'ASR à alternance codique

Le WER reste la métrique d'évaluation dominante en ASR, mais les travaux centrés sur l'évaluation montrent que le WER global cache souvent les échecs dans les régions de frontière et le déséquilibre linguistique dans la parole en alternance codique (Sitaram et al., 2019; Winata et al., 2023). Dans la parole bilingue, un système peut obtenir un WER global inférieur tout en ayant de mauvaises performances sur les segments de langue enchâssée ou près des régions de commutation. Cela suggère que l'évaluation robuste de l'ASR à commutation de code nécessite de multiples mesures complémentaires, y compris le WER spécifique à la langue et l'analyse des erreurs dans les régions de commutation.

## 2.5 Lacunes en matière de recherche

La littérature révèle quatre lacunes interconnectées :

1. Lacune de données : Les corpus africains à alternance codique restent rares, structurellement faibles ou mal annotés pour les régions de commutation.

2. Manque de modélisation: Les systèmes ASR multilingues existants ne traitent pas explicitement les régions de commutation comme des cibles de modélisation supervisées.

3. Écart d'apprentissage adaptatif : Les approches semi-supervisées et d'ajustement fin restent instables sous le bruit des pseudo-étiquettes et le déséquilibre linguistique.

4. Écart d'évaluation : le WER global masque souvent les échecs spécifiques aux frontières et spécifiques à la langue qui définissent l'ASR dense intra-phrastique à alternance codique.

## 3 Méthodologie

## 3.1 RQ1 : Conception de corpus pour l'ASR d'alternance codique dense africaine

Question de recherche. Comment peut-on concevoir un corpus oral africain à alternance codique, informé par la linguistique, pour capturer les régions de commutation, distinguer les emprunts des événements de commutation authentiques, et soutenir à la fois l'entraînement supervisé et semi-supervisé de l'ASR?

Travaux connexes et limitation. Les corpus existants à alternance codique, tels que SEAME, ont considérablement amélioré la recherche sur l'ASR mandarin–anglais (Lyu et al., 2010), et les jeux de données africains multilingues ont élargi la couverture de la parole peu dotée (Dossou et Emezue, 2021; Emezue et al., 2025; Diack et al., 2026). Cependant, ces ressources ne répondent pas pleinement aux exigences de l'ASR à alternance codique intra-sententielle dense en Afrique. Beaucoup d'ensembles de données restent principalement monolingues, faiblement annotés pour la commutation, ou structurellement inadaptés à l'apprentissage semi-supervisé.

Des méthodes d'augmentation synthétique ont été proposées pour atténuer la rareté des données (Sharma et al., 2020; Yu et al., 2023; Hussein et al., 2023). Bien que ces approches augmentent le volume des données, elles échouent souvent à capturer le comportement réaliste des limites de commutation, les effets de co-articulation et les schémas sociolinguistiques de la parole naturelle. De même, les méthodes de génération de texte linguistiquement motivées (Pratapa et al., 2018) améliorent la validité grammaticale mais sont rarement intégrées à la modélisation au niveau de la parole dans les contextes africains à faibles ressources.

La limitation principale n'est donc pas seulement la rareté des données, mais le manque de jeux de données structurellement appropriés qui représentent explicitement les régions de commutation, soutiennent l'interaction bilingue et permettent l'apprentissage adaptatif.

Méthodologie proposée. Cette thèse construira un corpus africain d'alternance codique informé linguistiquement centré sur le haoussa–anglais et le haoussa–yorùbá. Soit la partie étiquetée désignée par

p03-01.png

où X<sub>i</sub> est le signal de parole, Y<sub>i</sub> est la transcription, L<sub>i</sub> est la séquence d'étiquettes linguistiques au niveau des tokens, et B<sub>i</sub> est l'ensemble des étiquettes de régions de commutation. La portion non étiquetée est

p04-01.png

Plutôt que de forcer une seule trame de commutation exacte, le protocole d'annotation définit une région de commutation comme une courte fenêtre temporelle centrée sur une transition linguistique au niveau du token. Une région de commutation pour l'énoncé i est définie comme

p04-02.png

où T<sub>i</sub><sup>switch</sup> désigne les temps de commutation alignés et δ contrôle la largeur de la fenêtre de limite. Cette formulation aborde explicitement l'ambiguïté dans l'alignement des frontières, y compris les pauses, la co-articulation et les transitions progressives, comme le soulignent les défis ASR antérieurs.

Pour améliorer davantage le réalisme et le passage à l'échelle, le jeu de données combinera la collecte de données naturelle avec une augmentation synthétique contrainte linguistiquement. Un sous-ensemble de phrases collectées naturellement servira de données de départ pour générer du texte supplémentaire en alternance codique intra-phrastique en utilisant des grands modèles de langage (LLMs). Le processus de génération sera guidé par des théories linguistiques établies, y compris la théorie de la contrainte d'équivalence (Poplack, 1980) et le modèle de cadre de la langue matrice (Myers-Scotton, 1997). Ces cadres garantissent que les phrases générées préservent la cohérence grammaticale, maintiennent la structure de la langue matrice et reflètent les schémas de commutation réalistes observés dans la parole bilingue.

Le texte généré sera ensuite converti en parole à l'aide de systèmes multilingues de synthèse vocale de texte, produisant un audio synthétique qui complète les enregistrements naturels tout en maintenant une plausibilité linguistique. Cette approche hybride permet une expansion contrôlée des schémas de commutation tout en conservant la variabilité acoustique de la parole dans le monde réel.

Le protocole d'annotation distinguera également explicitement l'emprunt lexical des véritables événements de commutation. Les tokens qui sont devenus conventionnels dans la langue matrice seront étiquetés en conséquence, tandis que les portées de langue enchâssée qui conservent l'identité lexicale seront annotées en tant que régions de commutation. Cette distinction est essentielle pour éviter la surestimation de la fréquence de commutation et assurer une modélisation précise du comportement de la parole bilingue.

Contribution attendue. RQ1 apporte une ressource structurée de parole africaine à alternance codique avec:

annotation explicite de région de commutation,

balises linguistiques bilingues au niveau du token,

partitions étiquetées et non étiquetées pour l'apprentissage semi-supervisé,

Augmentation synthétique linguistiquement fondée guidée par Poplack et MLFM.

Cela aborde directement le manque de données structurelles dans la parole africaine dense intra-sententielle à alternance codique et fournit une base pour la modélisation consciente des frontières et l'apprentissage adaptatif.

## 3.2 RQ2 : Incertitude épistémique sensible aux frontières pour l'apprentissage semi-supervisé

Question de recherche. L'incertitude épistémique est-elle systématiquement plus élevée dans les régions à alternance codique que dans les régions monolingues, et l'incertitude consciente des frontières peut-elle améliorer la sélection de pseudo-étiquettes dans l'ASR semi-supervisé à alternance codique?

Travaux connexes et limitation. L'apprentissage semi-supervisé et l'auto-apprentissage de pseudo-étiquettes ont amélioré la reconnaissance automatique de la parole à faibles ressources en exploitant la parole non étiquetée (Zhang et al., 2020). Les méthodes de filtrage basées sur l'incertitude telles que DUST améliorent la qualité des pseudo-étiquettes en excluant les prédictions non fiables (Khurana et al., 2021), et le Monte Carlo Dropout offre une approximation pratique de l'incertitude épistémique (Gal et Ghahramani, 2016). Cependant, la plupart des approches existantes estiment l'incertitude au niveau de l'énoncé et ne testent pas si l'incertitude est spécifiquement concentrée au niveau des régions de commutation. Des revues adaptatives montrent en outre que la qualité des pseudo-étiquettes se dégrade souvent sous le biais de la langue dominante dans des contextes multilingues (Lugosch et al., 2022). L'écart clé est donc l'absence de modélisation de l'incertitude consciente des frontières dans l'ASR à alternance codique.

La motivation empirique. Des observations préliminaires et des études antérieures suggèrent que les erreurs de reconnaissance dans l'ASR en alternance codique sont disproportionnellement concentrées autour des points de transition linguistique (Yılmaz et al., 2018; Winata et al., 2023). Ces régions introduisent des changements brutaux dans la phonologie, le lexique et le contexte linguistique, ce qui viole les hypothèses de stationnarité typiquement apprises par les modèles ASR. En conséquence, les distributions postérieures du modèle deviennent moins confiantes, conduisant à une entropie prédictive plus élevée autour des limites de commutation.

Pour valider cette intuition, nous effectuons une analyse préliminaire à l'aide d'un modèle ASR multilingue avec Monte Carlo Dropout. L'incertitude par trame est calculée à travers les énoncés à alternance codique, et les résultats montrent des pics cohérents dans l'entropie prédictive autour des régions de commutation annotées par rapport aux segments monolingues environnants. Ce schéma suggère que l'incertitude épistémique n'est pas uniformément répartie sur un énoncé, mais est plutôt systématiquement élevée près des transitions linguistiques.

Ces observations fournissent un soutien empirique pour le traitement de l'incertitude aux frontières comme un signal structuré, motivant son utilisation pour la sélection de pseudo-étiquettes sensibles aux commutations et l'apprentissage adaptatif dans l'ASR à commutation de code à faibles ressources.

Méthodologie proposée. Soit un modèle ASR avec des paramètres θ définissant la distribution conditionnelle

p05-01.png

En utilisant Monte Carlo Dropout, M passes en avant stochastiques sont effectuées, donnant

p05-02.png

où θ<sub>m</sub> désigne la réalisation du paramètre échantillonné au passage m. L'entropie prédictive au niveau du token est ensuite définie comme

p05-03.png

où V est le vocabulaire de sortie.

Cette thèse traite d'abord l'incertitude élevée des frontières comme une hypothèse testable, et non comme un postulat. L'incertitude moyenne dans les régions de commutation sera comparée à l'incertitude moyenne dans les régions monolingues:

p05-04.png

p05-05.png

où M<sub>i</sub> désigne des régions monolingues non-frontières. La question diagnostique est de savoir si

p05-06.png

se vérifie systématiquement.

Pour l'apprentissage semi-supervisé, des pseudo-étiquettes sont générées comme

p05-07.png

L'incertitude au niveau de l'énoncé est

p05-08.png

mais la méthode proposée calcule également l'incertitude au niveau de la région autour des fenêtres de commutation:

p05-09.png

Plutôt que d'écarter un énoncé entier riche en commutations, le cadre pondérera les régions incertaines. L’objectif semi-supervisé est

p05-10.png

où

p05-11.png

désigne la perte ASR supervisée calculée sur la parole étiquetée, et w<sub>j</sub> est un poids dérivé de l'incertitude, tenant compte de l'incertitude au niveau de l'énoncé et de la région.

Pour rendre le poids de l'incertitude explicite, le poids de confiance de la pseudo-étiquette est défini comme

p05-12.png

où U(X<sub>j</sub>) désigne l'incertitude au niveau de l'énoncé, U<sub>bnd</sub>(X<sub>j</sub>) désigne l'incertitude aux limites de commutation, et η, λ<sub>u</sub>, et λ<sub>b</sub> sont des hyperparamètres de mise à l'échelle contrôlant l'influence de l'incertitude pendant l'apprentissage des pseudo-étiquettes. Cette thèse traite d'abord l'incertitude élevée des frontières comme une hypothèse testable, et non comme un postulat. Pour rendre cette hypothèse explicite, la Figure 2 illustre le comportement attendu de l'incertitude par trame dans un énoncé, où l'incertitude culmine autour des régions de commutation par rapport aux plages monolingues environnantes.

L'incertitude moyenne dans les régions de commutation sera comparée à l'incertitude moyenne dans les régions monolingues:

p06-01.png

Figure 2 : Illustration de l'incertitude épistémique par trame à travers un énoncé à alternance codique. L'incertitude est censée augmenter autour des régions de commutation et rester relativement plus faible dans les segments monolingues environnants. Les zones ombrées indiquent les fenêtres de commutation annotées plutôt que des trames de frontière exactes uniques.

Contribution attendue. RQ2 fournit un cadre d'incertitude sensible aux frontières pour l'ASR à alternance codique. Premièrement, il teste empiriquement si l'incertitude épistémique est systématiquement élevée autour des régions de commutation. Deuxièmement, il utilise cette incertitude pour guider la sélection et la pondération des pseudo-étiquettes dans l'apprentissage semi-supervisé, dans le but d'améliorer l'efficacité des données sans écarter la parole informative riche en commutations.

## 3.3 RQ3 : Adaptation consciente des commutations et oubli catastrophique

Question de recherche. L'adaptation consciente des commutations qui combine la tâche auxiliaire d'identification de la langue, la supervision des régions de frontière et la pondération guidée par l'incertitude peut-elle améliorer l'ASR intra-phrastique dense à alternance codique tout en réduisant l'oubli catastrophique entre les langues?

Travaux connexes et limitation. Les modèles ASR multilingues actuels améliorent l'exactitude moyenne de reconnaissance mais restent instables au niveau des régions de commutation (Yılmaz et al., 2018; Radford et al., 2022; Pratap et al., 2024). L'identification de la langue (LID) a été utilisée comme prétraitement, supervision auxiliaire ou information de routage (Lyu et Lyu, 2008 ; Shan et al., 2019 ; Zeng et al., 2019 ; Seki et al., 2018), mais elle est rarement intégrée avec une supervision explicite de la région de commutation dans un cadre encodeur-décodeur ASR. Les approches basées sur les adaptateurs réduisent les interférences mais reposent encore sur des données étiquetées d'alternance codique et ne résolvent souvent pas l'oubli catastrophique (Kulkarni et al., 2023). Les études d'adaptation bilingue africaine signalent également un déséquilibre linguistique et une dégradation interlinguistique pendant l'ajustement fin (Babatunde et al., 2025b,a,c). L'écart clé est donc l'absence d'un objectif d'adaptation conscient des commutations qui cible explicitement les régions de transition et l'équilibre interlinguistique.

Méthodologie proposée. Un encodeur-décodeur multilingue ou un modèle ASR multilingue pré-entraîné sera utilisé comme système de reconnaissance de base. Au lieu de remplacer l'objectif du décodeur, une tête LID auxiliaire sera attachée aux représentations de l'encodeur. Soit la perte standard d'ASR

p06-02.png

Soit la perte de la tâche auxiliaire d'identification de la langue

p06-03.png

où h<sub>u</sub> désigne la représentation de l'encodeur au temps ou au pas de token u, ℓ<sub>u,c</sub> est l'étiquette de langue de référence, et C est l'ensemble des classes de langues.

L’objectif commun est alors

p06-04.png

où λ contrôle la force de la supervision sensible à la langue. Pour mettre l'accent sur les régions de commutation, un terme de pondération sensible aux limites est ajouté :

p06-05.png

où

p06-06.png

L'objectif d'adaptation complète devient

p06-07.png

où γ contrôle la contribution semi-supervisée.

Contribution attendue. RQ3 apporte une stratégie d'adaptation consciente des commutations pour l'ASR à commutation de code intra-sententiel dense africain. Le résultat attendu n'est pas seulement une réduction globale de l'erreur de mot (WER), mais aussi une amélioration de l'équilibre linguistique, une réduction de l'erreur dans les zones de frontière et une diminution de l'oubli catastrophique lors de l'adaptation bilingue.

## 3.4 Plan de collecte de données et d'annotation

Cette thèse construira des corpus de parole spontanée et semi-structurée en alternance codique pour le haoussa–anglais et le haoussa–yorùbá sous consentement libre et éclairé de locuteurs volontaires. L'accent principal sera mis sur la parole conversationnelle spontanée afin de capturer des schémas d'interaction bilingue réalistes, bien qu'une composante plus petite d'élicitation contrôlée puisse être incluse pour assurer une couverture suffisante des structures de commutation ciblées.

Parce que la commutation intra-sententielle dense naturelle peut être difficile à obtenir de manière cohérente, les locuteurs participeront à des scénarios de conversation guidés impliquant une discussion informelle, une narration, un dialogue axé sur les tâches et des invites de sujet bilingues conçues pour encourager le comportement de commutation naturel tout en préservant la spontanéité conversationnelle.

Taille visée. La cible initiale est :

10 heures de parole à alternance codique étiquetée transcrite manuellement par paire de langues,

20+ heures d'enregistrements spontanés non étiquetés par paire de langues.

Bien que la taille du corpus proposé soit modeste par rapport aux très grands jeux de données multilingues d'ASR, l'objectif de cette thèse ne se limite pas à la performance à grande échelle du banc d'essai, mais à l'étude de la modélisation des zones de commutation, de l'apprentissage adaptatif et de l'entraînement semi-supervisé guidé par l'incertitude dans des conditions réalistes de faible ressource. La combinaison de la parole étiquetée, de la parole non étiquetée et de l'augmentation synthétique linguistiquement contrainte devrait améliorer la couverture effective des données au-delà du seul sous-ensemble transcrit manuellement.

Diversité des locuteurs. Les participants seront équilibrés en fonction du genre, des groupes d'âge et des origines dialectales afin de capturer la variation réaliste de la parole bilingue.

Transcription et annotation de commutation. La parole étiquetée sera transcrite manuellement par des annotateurs bilingues. Des étiquettes linguistiques au niveau des tokens seront attribuées, et les régions de commutation seront alignées avec la parole. Les directives distingueront l'emprunt lexical des événements de commutation authentiques. Un sous-ensemble des données sera doublement annoté pour estimer l'accord inter-annotateurs.

Les directives d'annotation aborderont également l'ambiguïté de la langue et le chevauchement lexical entre les langues. Dans les cas où un token pourrait appartenir aux deux langues, les annotateurs tiendront compte de la prononciation, du rôle syntaxique, du contexte discursif et de l'intention de l'interlocuteur avant d'attribuer des étiquettes. Les éléments ambigus peuvent recevoir une annotation à double relecture lors du contrôle de qualité.

Le protocole distinguera davantage l'emprunt lexical des véritables événements d'alternance codique. Les formes empruntées qui se sont intégrées phonologiquement ou lexicalement dans la langue matrice ne seront pas automatiquement traitées comme des événements de commutation, réduisant ainsi l'inflation artificielle des estimations de densité de commutation.

Partitions des données. Le corpus sera divisé en ensembles d'entraînement, de validation et de test avec séparation des locuteurs et densité de commutation équilibrée.

## 3.5 Considérations éthiques

Tous les participants fourniront un consentement éclairé. Les données seront anonymisées, stockées en toute sécurité et utilisées exclusivement à des fins de recherche. Les enregistrements sensibles seront traités avec des mesures de confidentialité supplémentaires, et les informations permettant d'identifier personnellement les individus seront retirées des données et des métadonnées publiées.

## 4 Configuration expérimentale et références

## 4.1 Systèmes de référence

Pour isoler la contribution de chaque composante proposée, les expériences seront comparées à :

Base de référence multilingue zéro-adaptation. Un modèle multilingue pré-entraîné ASR évalué directement sur le hausa–anglais et le hausa–yorùbá sans ajustement fin.

Référence d'ajustement fin standard. Ajustement fin entièrement supervisé sur le corpus étiqueté en alternance codique en utilisant l'Éq. 16.

Référence naïve d'auto-entraînement. Auto-apprentissage par pseudo-étiquetage utilisant de la parole non étiquetée sans sélection ni pondération basée sur l'incertitude.

Base de référence conjointe ASR + LID. Un modèle multitâche entraîné avec l'Eq. 18 mais sans pondération sensible aux limites.

## 4.2 Variantes proposées

Le cadre proposé sera évalué progressivement :

auto-apprentissage guidé par l'incertitude

un filtrage d'incertitude conscient des limites,

entraînement conjoint conscient des commutations avec LID auxiliaire,

modèle complet combinant l'apprentissage semi-supervisé sensible aux frontières et l'adaptation sensible aux commutations.

## 4.3 Métriques d'évaluation

Les performances seront mesurées à l'aide de métriques complémentaires :

Taux d'erreur de mots (WER). Le WER global est défini comme suit :

p08-01.png

où S, D et I désignent les nombres de substitution, de suppression et d'insertion, et N est le nombre de mots de référence.

WER des régions de commutation. Pour évaluer les performances spécifiques à la transition, un WER de région de commutation sera calculé sur les tokens alignés avec des fenêtres de limites.

WER spécifique à la langue. Des WER distincts seront calculés pour les segments haoussa, anglais et Yorùbá. Le déséquilibre linguistique sera résumé comme

p08-02.png

Calibration. L'erreur de calibration attendue (ECE) sera utilisée pour évaluer dans quelle mesure la confiance du modèle s'aligne avec la justesse empirique.

Ce cadre multi-métrique est motivé par des travaux d'évaluation antérieurs montrant que le WER global seul cache souvent un déséquilibre linguistique et des échecs dans les zones frontalières.

## Limites

Plusieurs limitations doivent être reconnues. Premièrement, le corpus proposé restera modeste par rapport aux très grands ensembles de données multilingues. Deuxièmement, la thèse se concentre sur le hausa–anglais et le hausa–yorùbá comme études de cas, donc une généralisation plus large à d'autres paires de langues africaines nécessitera une validation future. Troisièmement, l'annotation des régions de commutation reste complexe dans les cas d'emprunt, de chevauchement ou de transition progressive. Quatrièmement, l'incertitude épistémique sera approximée à l'aide de Monte Carlo Dropout, qui est pratique mais pas une méthode bayésienne parfaite. De plus, les systèmes multilingues de synthèse vocale de texte peuvent ne pas reproduire parfaitement les caractéristiques phonétiques et prosodiques de la parole africaine naturellement alternée. Par conséquent, l'augmentation synthétique sera traitée principalement comme une ressource complémentaire plutôt que comme un remplacement de la parole bilingue naturellement recueillie.

Enfin, les limites de calcul peuvent restreindre le nombre de passes stochastiques et l'échelle des expériences d'ablation.

## 5 Conclusion

Cette thèse propose un cadre auto-adaptatif et guidé par l'incertitude épistémique pour l'ASR à alternance codique intra-phrastique dense et peu doté en contexte africain, en utilisant haoussa–anglais et haoussa–Yorùbá comme études de cas. En combinant la conception structurée de corpus, l'analyse de l'incertitude sensible aux frontières et l'adaptation multilingue sensible aux commutations, ce travail vise à améliorer la robustesse de la reconnaissance dans des contextes où les systèmes ASR actuels restent faibles. Plus largement, la thèse positionne la parole multilingue africaine comme un banc d'essai rigoureux pour le développement de systèmes ASR efficaces en données et ancrés linguistiquement.

## Références

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel Preoţiuc-Pietro, and 1 others. 2021. MasakhaNER: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Maryam Al Ali and Hanan Aldarmaki. 2024. Mixat: A data set of bilingual emirati-english speech. In Proceedings of the 11th Workshop on Spoken Language Technologies for Under-Resourced Languages (SIGUL 2024). Used here as the cited 2024 Arabic–English code-switching dataset paper.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025a. Beyond monolingual limits: Fine-tuning monolingual ASR for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025b. Beyond monolingual limits: Fine-tuning monolingual asr for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25. Association for Computational Linguistics.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025c. Beyond monolingual limits: Fine-tuning monolingual ASR for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25. Alias key retained to match manuscript.

Abdoulaye Diack, Patrick Nelson, Kossi Agbesi, and 1 others. 2026. WAXAL: A large-scale multilingual african language speech corpus. arXiv preprint arXiv:2602.02734.

Bonaventure F. P. Dossou and Chris Chinenye Emezue. 2021. OkwuGbé: End-to-end speech recognition for fon and igbo. In Proceedings of the Fifth Workshop on Widening Natural Language Processing, pages 1–4, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Chris Chinenye Emezue, Bonaventure Dossou, Abdoulaye Diallo, David Ifeoluwa Adelani, and 1 others. 2025. The NaijaVoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. arXiv preprint arXiv:2505.20564.

Yarin Gal and Zoubin Ghahramani. 2016. Dropout as a Bayesian approximation: Representing model uncertainty in deep learning. Proceedings of the 33rd International Conference on Machine Learning, 48:1050–1059.

Amir Hussein, Abhijit Biswas, Emre Yılmaz, and Henk van den Heuvel. 2023. Speech collage: Code-switching data augmentation without TTS. arXiv preprint arXiv:2309.15674.

Sameer Khurana, Niko Moritz, Takaaki Hori, and Jonathan Le Roux. 2021. Unsupervised domain adaptation for speech recognition via uncertainty driven self-training. In ICASSP 2021 – 2021 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6553–6557. IEEE.

Atharva Kulkarni, Maryam Al Ali, and Hanan Aldarmaki. 2023. Code-switched speech recognition using transformer code switching and post adapter code switching with massively multilingual speech models. arXiv preprint arXiv:2310.07423.

Yue Liang, Zhenhua Chen, and Haizhou Li. 2023. Speech editing for code-switching speech data augmentation. arXiv preprint arXiv:2306.08588.

Loren Lugosch, Tatiana Likhomanenko, Gabriel Synnaeve, and Ronan Collobert. 2022. Pseudo-labeling for massively multilingual speech recognition. In ICASSP 2022 – 2022 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 7687–7691. IEEE.

Dau-Cheng Lyu and Ren-Yuan Lyu. 2008. Language identification on code-switching utterances using multiple cues. In Proceedings of Interspeech 2008, pages 2506–2509. ISCA.

Dau-Cheng Lyu, Tien-Ping Tan, Eng-Siong Chng, and Haizhou Li. 2010. SEAME: A mandarin-english code-switching speech corpus in south-east asia. In Proceedings of Interspeech 2010, pages 1986–1989. ISCA.

Carol Myers-Scotton. 1997. Duelling Languages: Grammatical Structure in Code-Switching. Oxford University Press, Oxford.

Tuan Nguyen, Xiang Li, and Pascale Fung. 2022. Synthetic code-switched text generation for semi-supervised bilingual ASR. arXiv preprint arXiv:2210.12214.

Shana Poplack. 1980. Sometimes i'll start a sentence in spanish y termino en español: Toward a typology of code-switching. Linguistics, 18(7-8):581-618.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Adithya Pratapa, Monojit Choudhury, and Sunayana Sitaram. 2018. Language modeling for code-mixing: The role of linguistic theory based synthetic data. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (ACL), pages 1543–1553.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. arXiv preprint arXiv:2212.04356.

Hiroshi Seki, Shinji Watanabe, Takaaki Hori, Jonathan Le Roux, and John R. Hershey. 2018. An end-to-end language-tracking speech recognizer for mixed-language speech. In ICASSP 2018 – 2018 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 4919–4923. IEEE.

Changhao Shan, Chao Weng, Guangsen Wang, Dan Su, and Dong Yu. 2019. Investigating end-to-end speech recognition for mandarin-english code-switching. In ICASSP 2019 – 2019 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6056–6060. IEEE.

Prashant Sharma, Emre Yılmaz, Henk van den Heuvel, and David A. van Leeuwen. 2020. Improving low-resource code-switched ASR using synthetic data augmentation. In Proceedings of Interspeech 2020.

Sunayana Sitaram, Monojit Choudhury, Kalika Bali, Yulan He, Sudha Rao, and Alan W. Black. 2019. A survey of code-switched speech and language processing. Computer Speech & Language, 54:28–44.

Genta Indra Winata, Andrea Madotto, Zhaojiang Lin, and Pascale Fung. 2023. Code-switching in speech and language processing: A survey. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 31:146–166.

Emre Yılmaz, Henk van den Heuvel, and David A. van Leeuwen. 2018. Acoustic and language modelling for code-switching speech recognition. Speech Communication, 105:1–12.

Jiatong Yu, Bohan Li, Shuo Zhang, and Helen Meng. 2023. Synthetic code-switching data augmentation for end-to-end speech recognition. arXiv preprint arXiv:2303.10949.

Zhiping Zeng, Yerbolat Khassanov, Van Tung Pham, Haihua Xu, Eng Siong Chng, and Haizhou Li. 2019. On the end-to-end solution to mandarin-english code-switching speech recognition. In Proceedings of Interspeech 2019, pages 2165–2169. ISCA.

Yu Zhang, James Qin, Daniel S. Park, Wei Han, Chung-Cheng Chiu, Ruoming Pang, Quoc V. Le, and Yonghui Wu. 2020. Pushing the limits of semi-supervised learning for automatic speech recognition. arXiv preprint arXiv:2010.10504.
