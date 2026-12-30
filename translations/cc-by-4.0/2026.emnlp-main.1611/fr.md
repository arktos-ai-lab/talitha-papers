> Machine translation (fr) of "UniMER: Multilingual Multimodal Emotion Recognition with Prototype-Guided Attention Pooling" by Yinghua Qin, David C. Anastasiu, https://aclanthology.org/2026.emnlp-main.1611/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## UniMER : reconnaissance multilingue d'émotions multimodale avec regroupement d'attention guidé par prototypes

Yinghua Qin, David C. Anastasiu

**Affiliations**  
Yinghua Qin*, David C. Anastasiu  
Department of Computer Science and Engineering  
Santa Clara University, CA, USA

## Résumé

La reconnaissance des émotions conversationnelles souffre de deux limitations cumulatives : les modèles entraînés sur des données déséquilibrées rapportent un F1 proche de zéro sur les émotions minoritaires, et l'évaluation a été presque exclusivement en anglais, si bien qu'on ignore si les méthodes actuelles se généralisent à travers les langues. Nous proposons UniMER, un cadre efficace en paramètres construit sur l'idée que la langue naturelle est l'interface universelle : les indices visuels, acoustiques et faciaux sont convertis en texte par un LLM multimodal, permettant à un seul modèle de base adapté par LoRA de traiter toutes les modalités et langues à travers une représentation partagée. Pour empêcher l'effondrement des classes minoritaires sous un déséquilibre extrême, nous introduisons le regroupement d'attention par prototype de classe, qui ancre chaque tête d'attention à un prototype de classe apprenable afin que chaque émotion conserve une capacité de représentation dédiée. Avec seulement 2,4% de paramètres entraînables, UniMER atteint des résultats de pointe sur trois bancs d'essai dans trois familles de langues : MELD (anglais, +14,0pp macro F1), M3ED (chinois, +3,2pp wF1, texte uniquement), et AkaCE (akan, +11,5pp macro F1), faisant passer les scores F1 de « Peur » et « Dégoût » sur AkaCE de quasi zéro (<0,1%) à 58% et 40%. Les trois benchmarks partagent la taxonomie Ekman à 7 classes, permettant une évaluation directe du transfert entre ensembles de données. L'analyse interlingue révèle des confusions universelles basées sur l'éveil ainsi que des schémas culturellement spécifiques : une absorption neutre accrue en chinois et une confusion prosodique en akan absente en anglais.

## 1 Introduction

La reconnaissance des émotions dans les conversations a progressé rapidement, mais presque exclusivement en anglais et presque exclusivement sur les émotions communes. Sur des bancs d'essai comme MELD (Poria et al., 2019), les méthodes état de l'art rapportent régulièrement une exactitude globale de 65–70% tout en obtenant un F1 proche de zéro sur les classes minoritaires comme Peur et Dégoût. Ces métriques agrégées masquent un échec fondamental : les modèles existants apprennent à prédire la classe majoritaire tout en négligeant les catégories minoritaires. Il ne s'agit pas simplement d'un artefact de mesure. Les émotions qui sont rares dans les données (peur, dégoût, surprise) sont précisément celles qui sont les plus importantes dans des applications comme le suivi de la santé mentale et la détection de crises.

De plus, l’accent écrasant mis sur l’anglais a laissé ouverte la question de savoir si la reconnaissance des émotions se généralise dans toutes les langues. Les émotions présentent des interactions complexes entre des manifestations universelles et spécifiques à une culture (Jack et al., 2012; Zhao et al., 2022) : l'expression émotionnelle indirecte en chinois (Tsai et al., 2007), les schémas d'accentuation prosodique en akan (Sasu et al., 2025), et les conventions de politesse différentes façonnent tous la manière dont le même affect sous-jacent se manifeste dans la conversation. Sans évaluation multilingue, on ignore si nos modèles capturent l'émotion ou simplement des schémas de surface spécifiques à l'anglais.

Entre-temps, l'approche standard de la reconnaissance des émotions multimodales, qui apprend des encodeurs spécifiques à chaque modalité et aligne leurs espaces de plongement par des mécanismes de fusion (Mao et al., 2021; Zou et al., 2022; Huang et al., 2024), crée une complexité d'ingénierie qui ne s'adapte pas bien aux nouvelles modalités et aux nouvelles langues. Chaque nouvelle combinaison nécessite sa propre architecture de fusion, ce qui rend difficile la construction de systèmes simultanément multimodaux, multilingues et efficaces.

Nous proposons une solution simple à ces trois problèmes. Notre principale intuition est que le langage naturel est l'interface universelle : si un LLM multimodal convertit les indices visuels, acoustiques et faciaux en texte descriptif (par exemple, « voix tremblante avec une intonation montante, sourcils froncés »), alors un seul modèle de base basé sur le texte peut traiter toutes les modalités et toutes les langues à travers une seule représentation partagée, éliminant les encodeurs spécifiques à la modalité, les couches de fusion et les architectures spécifiques à la langue. Cette approche de légendage guidée par LLM exploite les riches connaissances du monde des modèles ajustés par instructions pour l'interprétation multimodale, produit des représentations intermédiaires lisibles par l'homme et réduit la fusion multimodale à la concaténation de chaînes.

En nous appuyant sur cette idée, nous présentons UniMER (Unified Multilingual Emotion Recognition), un cadre économe en paramètres qui combine la génération de légendes multimodales guidée par LLM avec la classification adaptée par LoRA sous un entraînement équilibré par classe. Un seul tronc Gemma-3-12B figé avec des adaptateurs LoRA par jeu de données (2,4 % de paramètres entraînables) gère l'anglais, le chinois et l'akan, y compris AkaCE (Sasu et al., 2025), le premier jeu de données d'émotion multimodal pour une langue africaine. Nous nous concentrons sur trois bancs d'essai qui partagent la taxonomie standard à 7 classes d'Ekman (Ekman, 1992) (neutre, colère, dégoût, peur, joie, tristesse, surprise), permettant une évaluation directe de transfert inter-jeux de données à travers les langues. Les rapports de déséquilibre varient de 11:1 à 25:1; nous rapportons les moyennes sur cinq graines aléatoires à côté des résultats de la meilleure graine.

Nos contributions sont :

Nous démontrons que la génération de légendes en langage naturel de signaux multimodaux, combinée à une classification adaptée par LoRA, atteint l'état de l'art en termes de macro-F1 et de performance sur les classes rares en conditions d'extrême déséquilibre sur trois bancs d'essai et trois familles de langues : MELD (71,1 % d'exactitude, 58,7 % de macro F1), M3ED (56,9 % d'exactitude, 56,1 % de F1 pondéré, texte seul) et AkaCE (59,3 % d'exactitude, 45,0 % de macro F1), avec des améliorations de 3,7 à 4,5 fois sur les émotions rares de MELD (Peur, Dégoût) et une augmentation de la F1 de Peur et Dégoût d'AkaCE de quasi zéro (<0,1 %) à 58 % et 40 %, respectivement.

Nous proposons le regroupement d'attention par prototype de classe, où chaque classe d'émotion conditionne une tête d'attention dédiée sur les représentations de tokens de LLM, empêchant l'effondrement de la tête sous un extrême déséquilibre. Le regroupement des prototypes améliore la macro F1 sur les trois bancs d'essai (AkaCE +4,0pp, MELD +1,4pp, M3ED +0,4pp), les gains augmentant avec la gravité du déséquilibre.

Nous montrons que la génération de légendes multimodale guidée par LLM offre des gains substantiels par rapport à la classification textuelle uniquement (+14,1 points de pourcentage de macro F1 sur AkaCE, +2,7 points de pourcentage sur MELD), proposant une alternative interprétable et indépendante de la langue qui évite la complexité d'ingénierie des encodeurs spécifiques à la modalité et des architectures de fusion.

Grâce à une analyse interlingue couvrant les familles de langues indo-européenne, sino-tibétaine et nigéro-congolaise, nous identifions à la fois des schémas universels (confusions basées sur l'éveil dans toutes les langues) et des schémas culturellement spécifiques (absorption neutre accrue en chinois, confusion prosodique en akan), fournissant des conseils fondés empiriquement pour la conception de systèmes culturellement conscients.

## 2 Travaux connexes

Suivant Wu et al (2025a), les méthodes de reconnaissance des émotions conversationnelles peuvent être catégorisées en approches basées sur des graphes, basées sur la fusion et basées sur LLM.

Méthodes basées sur les graphes. Ces méthodes modélisent la structure conversationnelle à travers les GNN (Ghosal et al., 2019; Ren et al., 2022; Ghosal et al., 2020; Li et al., 2021; Meng et al., 2024). Malgré des performances globales solides, ces méthodes rapportent systématiquement un F1 proche de zéro sur les émotions minoritaires.

Méthodes basées sur la fusion. Les méthodes basées sur la fusion intègrent les signaux textuels, acoustiques et visuels par des mécanismes multimodaux (Mao et al., 2021; Li et al., 2022; Zou et al., 2022; Huang et al., 2024; Ma et al., 2024a,b; Xie et al., 2025), mais n'abordent généralement pas le déséquilibre des classes.

Approches basées sur LLM. Les méthodes récentes ajustées par instructions formulent la reconnaissance des émotions comme une tâche de génération (InstructERC (Lei et al., 2023), DialogueLLM (Zhang et al., 2025)), tandis que les extensions multimodales (BeMERC (Fu et al., 2025), MERITS-L (Dutta and Ganapathy, 2025)) intègrent des indices visuels. Emotion-LLaMA (Cheng et al., 2024) ajuste par instructions un LLM multimodal, mais cible des bancs d'essai chinois avec différentes taxonomies d'émotions, ce qui exclut une comparaison directe (voir la section 4.3). Une tendance émergente utilise les LLM comme interprètes multimodaux, convertissant les signaux non textuels en texte ; notre travail adopte ce paradigme de génération de légendes avec une classification basée sur LoRA sous un déséquilibre extrême des classes.

Reconnaissance des émotions basée sur des prototypes. Les méthodes antérieures basées sur les prototypes, telles que ProEmoTrans (Peng et al., 2025), utilisent des prototypes sémantiques comme plongements de description d'étiquette, en faisant correspondre des représentations regroupées aux prototypes via la similarité cosinus pour la reconnaissance zero-shot d'émotions non vues où les ensembles d'étiquettes d'entraînement et de test sont disjoints. Notre méthode de regroupement d'attention par prototype de classe (Section 3.2.3) diffère à la fois par la tâche et par le mécanisme : chaque prototype p<sub>k</sub> est une requête d'attention apprise qui conditionne l'attention sur les représentations de tokens de LLM pendant le regroupement, donnant à chaque classe—y compris les rares—une tête d'attention dédiée sous une seule taxonomie fixe partagée entre l'entraînement et le test. Cela aborde directement l'effondrement de la classe majoritaire en cas de déséquilibre extrême des classes.

ERC multilingue. La plupart des recherches sur l'ERC ciblent l'anglais. M3ED (Zhao et al., 2022) a introduit le premier ensemble de données émotionnelles multimodales chinoises à grande échelle, et AkaCE (Sasu et al., 2025) le premier pour une langue africaine (Akan). Nous évaluons une architecture commune aux trois langues.

## 3 Méthodologie

Nous présentons UniMER, un cadre économe en paramètres pour la reconnaissance des émotions conversationnelles multilingues multimodales sous déséquilibre de classe extrême. Nous formalisons le problème (Section 3.1), détaillons notre architecture (Section 3.2), et décrivons la formulation de la perte (Section 3.3).

## 3.1 Formulation du problème

Étant donné un jeu de données conversationnel D = {(x<sub>i</sub>, v<sub>i</sub>, h<sub>i</sub>, y<sub>i</sub>, ℓ<sub>i</sub>)}<sup>N</sup><sub>i=1</sub> avec l'énoncé x<sub>i</sub> dans la langue ℓ<sub>i</sub> ∈ {en, zh, ak}, la vidéo optionnelle v<sub>i</sub>, le contexte h<sub>i</sub> (les k énoncés précédents), et l'étiquette d'émotion y<sub>i</sub> ∈ {1, . . . , K}. UniMER fonctionne en deux étapes : (1) Prétraitement : lorsque la vidéo est disponible, un LLM multimodal synthétise les preuves audio, visuelles et des AUs faciales en un résumé en langage naturel s<sub>i</sub> = Caption(v<sub>i</sub>); lorsque la vidéo est indisponible, s<sub>i</sub> est omis et le modèle fonctionne sur le texte seul; (2) Classification : un LLM adapté avec LoRA apprend f<sub>θ</sub> : (x, s, h, ℓ) → y.

## 3.2 Aperçu de l'architecture

Notre architecture comprend quatre composants clés : (1) extraction de caractéristiques multimodales, (2) modèle de base adapté avec LoRA, (3) regroupement d'attention par prototypes de classe, et (4) tête de classification. La figure 1 illustre le système complet de bout en bout.

## 3.2.1 Prétraitement des données et génération de légendes multimodale guidée par LLM

Plutôt que d'utiliser des encodeurs spécifiques à chaque modalité avec fusion tardive ou précoce, nous employons un LLM multimodal dédié (Gemma-3n-E4B-it) pour analyser indépendamment chaque modalité, y compris l'audio (ton vocal, hauteur, rythme), le visuel (expressions faciales à partir des images clés émotionnelles identifiées via la détection d'AU par OpenFace (Baltrušaitis et al., 2018)), et la vidéo (dynamique des scènes), et synthétiser les résultats en une légende unifiée en langage naturel. Cette approche préserve les indices émotionnels fins sous forme textuelle (par exemple, "voix tremblante avec une hauteur croissante"), évite l'alignement des espaces de plongement hétérogènes, et produit des représentations intermédiaires lisibles par l'homme. Les études d'ablation confirment les gains constants de cette approche de génération de légendes : +14,1 pp de macro F1 sur AkaCE et +2,7 pp sur MELD (Tableau 7). La procédure complète de génération de légendes est résumée dans l'algorithme 1 ; les détails complets, y compris les correspondances entre AU et émotion et les invites spécifiques à la modalité, sont fournis à l'annexe B.

Algorithme 1 Légendage multimodal guidé par LLM

p03-01.png

p03-patch01.png

Tableau 1 : Exemple de génération de légendes multimodale guidée par LLM sur un énoncé MELD (dia29_utt6). Le texte seul se lit comme un conseil calme ; l'image du pic et la légende révèlent des indices de désambiguïsation critiques : un serre-paupière très haut (3.27) indique une forte appréhension, tandis que les expressions inquiètes du groupe et l'atmosphère tendue signalent une anxiété sous-jacente, résolvant correctement l'émotion rare de peur.

Pour chaque énoncé, nous construisons une séquence d'entrée unifiée :

p03-03.png

où Context inclut les k énoncés précédents et Summary est la description multimodale générée par le LLM. Aucune instruction explicite en langue naturelle n'est fournie.

p04-01.png

Figure 1 : Architecture du système UniMER. À gauche : Génération de légendes multimodales guidée par LLM (Algorithme 1). OpenFace extrait les unités d'action faciales et identifie les images clés des émotions. Gemma-3n-E4B-it analyse indépendamment les modalités audio, visuelle et vidéo, puis synthétise toutes les preuves en un résumé unifié en langage naturel. Au milieu : Gemma-3-12B ajusté par instructions traite l'entrée multilingue unifiée (contexte, transcription et résumé multimodal) avec adaptation LoRA (rank=64, 292M paramètres entraînables, 2,4 % du modèle de base) sur les 48 blocs transformeurs. À droite : Regroupement par attention de prototypes de classe (Algorithme 2), où K vecteurs prototypes apprenables (un par classe d'émotion) produisent des représentations de contexte conditionnelles par classe, suivies d'une tête de classification avec perte équilibrée par classe dans trois configurations d'évaluation.

## 3.2.2 Modèle de base et adaptation LoRA

Nous utilisons Gemma-3-12B-it (Team et al., 2025) comme notre LLM de base avec adaptation LoRA (Hu et al., 2022a) :

p04-02.png

où B ∈ R<sup>d×r</sup>, A ∈ R<sup>r×k</sup>, et r ≪ min(d, k). Nous appliquons LoRA à toutes les projections d'attention (Q, K, V, O) et aux couches FFN (gate, up, down) à travers les 48 couches transformeur. Pour chaque jeu de données, nous entraînons un ensemble distinct d'adaptateurs LoRA sur la base figée partagée, permettant une adaptation spécifique à la langue tout en maintenant une architecture commune. Avec rang r=64 et α=128, cela donne 292M de paramètres entraînables (2,4% du modèle de base).

## 3.2.3 Regroupement d'attention par prototype de classe

Le regroupement par attention multi-têtes standard utilise des têtes génériques qui accordent de l'attention aux tokens émotionnellement saillants, mais en cas de déséquilibre extrême des classes, toutes les têtes convergent vers les caractéristiques des émotions majoritaires, laissant les classes minoritaires avec des représentations faibles. Nous proposons un regroupement d'attention de type classe-prototype, où chaque tête d'attention est explicitement conditionnée sur un plongement de prototype de classe apprenable, assurant que chaque émotion, y compris les plus rares, reçoit une représentation dédiée et spécialisée.

Étant donné les représentations de tokens H = [h<sub>1</sub>, h<sub>2</sub>, . . . , h<sub>T</sub> ] du LLM, nous maintenons un ensemble de K vecteurs prototypes apprenables {p<sub>1</sub>, . . . , p<sub>K</sub>} (un par classe d'émotion), chaque p<sub>k</sub> ∈ R<sup>d</sup>. Chaque prototype définit une tête d'attention spécifique à la classe :

p04-03.png

p04-04.png

p04-05.png

où l'énergie d'attention e<sup>(k)</sup><sub>t</sub> évalue la pertinence du token h<sub>t</sub> pour la classe d'émotion k, α<sup>(k)</sup><sub>t</sub> sont les poids d'attention conditionnels par classe, et c<sub>k</sub> est le vecteur de contexte spécifique à la classe. Les K vecteurs de contexte sont concaténés et projetés pour produire la représentation finale regroupée :

p04-06.png

où la projection est un MLP à deux couches avec activation GELU et décrochage. Chaque tête d'attention est ancrée à une classe d'émotion spécifique, empêchant l'effondrement des têtes sous un entraînement déséquilibré. Les études d'ablation (Section 4.4) confirment les améliorations sur les trois bancs d'essai, avec des gains évoluant en fonction de la gravité du déséquilibre.

Algorithme 2 UniMER Classification de bout en bout

p05-01.png

## 3.2.4 Tête de classification

La représentation regroupée s produit des logits de classe via p(y | x) = softmax(W<sub>c</sub>s + b<sub>c</sub>), où W<sub>c</sub> ∈ R<sup>K×d</sup>. La tête de classification et les vecteurs prototypes sont entraînés à partir de zéro tandis que le LLM de base reste figé sauf pour les adaptateurs LoRA. L'algorithme 2 résume le pipeline complet de bout en bout.

## 3.3 Équilibrage adaptatif des classes et formulation des pertes

Nous adoptons un objectif d'entropie croisée pondérée avec une régularisation basée sur KL:

p05-02.png

où L<sub>CE</sub> = − ∑<sup>N</sup><sub>i=1</sub> w<sub>yi</sub> log p<sub>θ</sub>(yi | x<sub>i</sub>) est l'entropie croisée pondérée par classe avec des poids de classe w<sub>k</sub> suivant le schéma du nombre effectif d'échantillons (Cui et al., 2019), w<sup>eff</sup><sub>k</sub> = (1 − β)/(1 − β<sup>n<sub>k</sub></sup>) avec β = 0,9999, et L<sub>KL</sub> = E<sub>x</sub>[D<sub>KL</sub>(p<sub>θ</sub> ∥ Uniform)] encourage la diversité distributive. Le terme KL (λ=0.02) empêche l'effondrement de la classe majoritaire, et le lissage des étiquettes (ϵ=0.15) réduit la surconfiance. Les deux bénéficient principalement aux ensembles de données à faibles ressources.

## 4 Expériences

Nous avons évalué UniMER sur trois jeux de données couvrant trois langues avec des déséquilibres variables (MELD : 18:1, M3ED : 11:1, AkaCE : 25:1), en le comparant aux méthodes état de l'art et en effectuant des ablations exhaustives sur la configuration LoRA, la pondération des classes, le regroupement des prototypes et la formulation de la perte.

## 4.1 Ensembles de données et évaluation

Nous avons évalué trois ensembles de données de référence dans trois langues, tous partageant la taxonomie des émotions d’Ekman à 7 classes (tableau 2). Cet espace d’étiquetage unifié permet une évaluation directe du transfert entre ensembles de données (section 4.5).

MELD (Poria et al., 2019) contient 13 708 énoncés en anglais de Friends avec 7 émotions.

M3ED (Zhao et al., 2022) est le plus grand jeu de données multimodal d'émotions en chinois avec 24 449 énoncés issus de 990 dialogues (longueur moyenne de 24,7 énoncés). Les données ont été réparties chronologiquement : 70 %/15 %/15 %.

AkaCE (Sasu et al., 2025) est le premier ensemble de données multimodales sur les émotions pour une langue africaine (akan/twi), contenant 6 162 énoncés provenant de 385 dialogues avec des annotations prosodiques au niveau des mots. Après avoir supprimé 596 énoncés invalides, nous utilisons 3,908/821/837 échantillons d'entraînement/de validation/de test.

Nous rapportons l'exactitude, le F1 pondéré et le macro F1, en utilisant les résultats publiés pour les références.

## 4.2 Détails de la mise en œuvre

Nous avons utilisé Gemma-3-12B-it comme modèle de base avec LoRA (r = 64, α = 128) appliqué à toutes les couches d'attention et de FFN dans tous les ensembles de données. Des descriptions multimodales ont été générées à l'aide de Gemma-3n-E4B-it pour MELD et AkaCE ; les expériences M3ED ont utilisé une entrée textuelle parce que les fichiers vidéo du jeu de données ne sont pas distribués publiquement en raison des restrictions de droit d'auteur sur la série télévisée source (Zhao et al., 2022). La longueur du contexte était de 40 énoncés pour MELD, 20 pour M3ED et 2 pour AkaCE.

L'entraînement a utilisé l'optimiseur AdamW avec un taux d'apprentissage de 5 × 10<sup>−5</sup>, un programme en cosinus avec préchauffage, un lissage de labels ϵ = 0.15, et une pondération de classes par nombre effectif. Les tailles de lots effectives ont été ajustées par jeu de données : 48 pour MELD (1 époque), et 24 pour M3ED et AkaCE (3 époques chacune). Arrêt précoce avec patience=3 sur un seul GPU A100 de 80 Go (mémoire de pointe ≈50 Go, entraînement terminé en 1,6 à 2,8 heures par jeu de données). Nous rapportons la moyenne et l'écart-type sur cinq graines aléatoires (42, 123, 456, 789, 2024) ; les décompositions par classe dans les tableaux de comparaison SOTA proviennent de la graine la plus performante, comme indiqué dans les légendes des tableaux. Nous rapportons l'exactitude, le F1 pondéré et le F1 macro pour tous les jeux de données afin de fournir une image complète de la performance globale, pondérée par la distribution et par classe.

p06-01.png

Tableau 2 : Statistiques des jeux de données pour les bancs d'essai en anglais (MELD), chinois (M3ED) et akan (AkaCE). Les trois jeux de données partagent la taxonomie Ekman à 7 classes, permettant un transfert direct entre les jeux de données. Les en-têtes indiquent (classes, langue, ratio de déséquilibre N<sub>max</sub>/N<sub>min</sub>). Les classes minoritaires sont soulignées.

L'efficacité d'inférence. UniMER prédit chaque étiquette en un seul passage : le regroupement de prototypes convertit les états cachés LLM en une représentation de taille fixe, et une tête de classification softmax produit directement l'étiquette. Aucun token n'est généré pendant l'inférence. Cela contraste avec les méthodes ERC basées sur la génération qui décodent les étiquettes ou les explications de manière autorégressive, entraînant une latence qui évolue avec la longueur de sortie. La génération de légendes multimodale est effectuée une fois hors ligne par énoncé et n'est pas nécessaire pendant la prédiction.

## 4.3 Principaux résultats

Sur MELD (Tableau 3), UniMER atteint une exactitude de 70,7±0,4 %, un score F1 pondéré de 70,3±0,5 % et un score F1 macro de 57,3±1,3 % (moyennes sur 5 graines), dépassant la méthode basée sur les graphes la plus performante en termes d'exactitude et de score F1 macro. Pour les émotions rares (figure 2), les scores F1 de Dégoût et de Peur augmentent de 10,7 % à 48,1 % et de 10,8 % à 39,6 %, respectivement, atténuant la performance précédemment proche de zéro. Des gains de performance sont également observés pour les émotions communes, notamment Neutre (81,8%), Surprise (62,0%) et Joie (67,8%).

Sur M3ED (Tableau 4), en utilisant uniquement des entrées textuelles en raison des restrictions de licence vidéo (Section 4.2), UniMER atteint une exactitude de 56,3 ± 0,7 %, une macro F1 de 45,9 ± 0,3 % et une F1 pondérée de 55,5 ± 0,4 %. Comparé à la récente MERC-PLTAF (Wu et al., 2025b), notre moyenne de 5 graines (56,3 %) améliore celle de MERC-PLTAF (53,6 %) de +2,7 points de pourcentage en exactitude. UniMER surpasse également les meilleures références multimodales de l'article original M3ED (Zhao et al., 2022) : DialogueRNN atteint une F1 pondérée de 52,3 % avec la fusion texte + visuel, et notre moyenne à 5 graines dépasse cela de +3,2 pp (55,5 % contre 52,3 %) en utilisant le texte seul. Pour les émotions rares (Figure 2, centre), la F1 de Dégoût atteint 36,4 % et celle de Peur 15,7 %, notablement plus basses que celles de MELD et AkaCE, reflétant à la fois la limitation texte-seul et le ratio de déséquilibre de 11:1 de M3ED.

p06-02.png

Figure 2 : Comparaison de la F1 des émotions rares à travers trois jeux de données et langues. Gauche : Sur MELD (anglais), UniMER réalise des améliorations de 3,7× (Peur) et 4,5× (Dégoût) par rapport à la meilleure méthode précédente. Centre : Sur M3ED (chinois, texte uniquement), UniMER atteint 15,7 % de Peur et 36,4 % de Dégoût F1 malgré un déséquilibre de 11:1 et aucune entrée multimodale. Droite : Sur AkaCE (akan), les méthodes précédentes rapportent une F1 proche de zéro (<0,1 %) sur la Peur et le Dégoût ; UniMER les porte à 58,1 % et 40,0 %, respectivement.

Sur AkaCE (Tableau 5), UniMER atteint une exactitude de 57,2±1,1%, un F1 pondéré de 55,3±1,4% et un F1 macro de 43,2±1,5%. Ce F1 macro dépasse la référence de fusion Transformer multimodale (Sasu et al., 2025) (31,7 %) de +11,5 points de pourcentage, le meilleur F1 pondéré de la meilleure graine (57,7 %) dépassant la référence la plus forte (56,1 %). L'analyse par classe (Tableau 5) montre que UniMER améliore substantiellement la reconnaissance des émotions rares : le F1 de la Peur passe de près de zéro (0,08%) à 58,1%, celui du Dégoût de 0,02% à 40,0% (Figure 2, droite). Nous notons que les classes rares d'AkaCE ont des ensembles de test très petits (Dégoût : 11 échantillons, Peur : 16, Surprise : 26), donc les métriques par classe ont une variance élevée entre les graines (écart-type F1 macro = ±1,5 point de pourcentage) ; les nombres par classe rapportés proviennent de la graine la plus performante et doivent être interprétés avec prudence. La tendance d'amélioration cohérente dans toutes les classes rares, combinée au gain de +11,5pp en macro F1 (moyenne sur 5 graines), confirme l'efficacité de notre approche d'équilibrage des classes et de regroupement des prototypes.

Au-delà des références basées sur les graphes et les fusions, nous comparons également UniMER à l'ajustement fin supervisé de modèles de langage plus petits sur MELD (Tableau 6). La F1 pondérée d'UniMER (70,7 %) dépasse toutes les valeurs de référence de SFT de ≥ 4,7 pp, dépassant MERITS-L (Dutta et Ganapathy, 2025) (66,0 %). Bien qu'UniMER utilise davantage de paramètres entraînables (292M), ceux-ci ne représentent que 2,4 % du modèle de base, et les ablations confirment que les gains proviennent de la génération de légendes multimodale et de l'équilibrage des classes plutôt que de la seule échelle. Sur MELD, DialogueLLM (Zhang et al., 2025) rapporte un F1 pondéré de 71,9 % et SpeechCueLLM (Wu et al., 2025c) de 67,6 %, comparé aux 70,7 % de UniMER ; cependant, aucun ne rapporte le F1 par classe ou macro, rendant la performance des émotions rares incertaine. Le regroupement des prototypes de classe et la formulation de la perte adaptative de UniMER ciblent explicitement les classes rares, entraînant des améliorations substantielles sur Dégoût et Peur (Figure 2, gauche), qui ne sont pas rapportées dans les références basées sur les LLM.

## 4.4 Études d'ablation

Nous avons effectué des ablations systématiques sur trois choix de conception fondamentaux : le regroupement de prototypes de classes (Proto Pool), l'ajustement fin supervisé basé sur LoRA (SFT) et la génération de légendes multimodale guidée par LLM (LMCF). Le tableau 7 présente les résultats pour les trois ensembles de données. La ligne « All » représente le système complet avec regroupement de prototypes de classe ; la ligne « w/o Proto Pool » utilise un regroupement multi-têtes standard, et les ablations de composants suivantes retirent un composant à la fois de cette configuration de base. La suppression du regroupement des prototypes entraîne la plus grande baisse d'exactitude sur AkaCE (−3,7 points de pourcentage), avec un impact qui augmente avec la gravité du déséquilibre. Le réglage fin de LoRA produit les plus grandes baisses sur MELD et M3ED, tandis que LMCF est le plus impactant sur AkaCE (−14.1pp mF1), où les indices prosodiques et visuels complètent le texte limité, et contribue modérément à MELD (−2.7pp mF1). Les expériences M3ED n'utilisent que des entrées de texte, de sorte que l'ablation LMCF n'est pas applicable.

Le regroupement de prototypes est l’ajout le plus impactant sur AkaCE (−3,7pp Acc, −4,0pp mF1 lorsqu’il est retiré), les gains augmentant avec la gravité du déséquilibre (AkaCE 25:1 > MELD 18:1 > M3ED 11:1). L'ajustement fin LoRA produit les plus grandes baisses de composants (−3,9 points de pourcentage d'exactitude et −7,6 points de pourcentage de mF1 sur MELD lorsqu'il est supprimé). La génération de légendes guidée par LLM a le plus d'impact sur AkaCE (−14,1pp mF1), où les indices visuels et prosodiques sont essentiels pour le contexte peu doté, et bénéficie modérément à MELD (−2,7pp mF1).

## 4.5 Généralisation inter-ensembles de données

Nous évaluons le transfert zero-shot entre les trois ensembles de données partageant la taxonomie Ekman à 7 classes (tableau 8). La qualité du transfert varie avec la distance linguistique : M3ED→MELD atteint une exactitude de 52,3 % avec un mF1 de 37,4 %, suggérant un transfert interlingue partiel, tandis que MELD→AkaCE atteint une exactitude de 52,2 % mais seulement un mF1 de 23,3 %, indiquant une prédiction de classe majoritaire. Les modèles entraînés en Akan atteignent une exactitude de 46,7 à 49,7 % sur les bancs d'essai en anglais et en chinois malgré seulement 3,9 k échantillons d'entraînement. Ces résultats confirment que les représentations multilingues de Gemma-3 permettent un certain transfert interlingue des émotions, mais la qualité dépend de la distance typologique des langues.

## 4.6 Schémas d'émotion interlingues

Nos expériences multilingues révèlent des schémas à la fois universels et spécifiques à la culture (voir la section 4.7 pour des matrices de confusion détaillées). Les schémas universels incluent des confusions cohérentes basées sur l'éveil (colère/dégoût, joie/surprise) dans toutes les langues.

Les différences spécifiques à la langue sont substantielles. Le chinois M3ED présente une absorption neutre significativement plus élevée que l'anglais MELD (taux moyen de 40 % contre 22 %), avec les plus grandes différences sur Happy→Neutral (56 % contre 18 %) et Fear→Neutral (53 % contre 32 %), en accord avec la retenue émotionnelle culturelle (Tsai et al., 2007). AkaCE (Akan) montre un schéma qualitativement différent : plutôt que de supprimer les émotions vers le neutre, il présente une confusion basée sur l'éveil — Peur↔Dégoût (25 %/27 %) absente en anglais et en chinois — suggérant que les frontières émotionnelles en Akan sont organisées par l'éveil plutôt que par la valence.

La sensibilité au contexte varie également selon les langues: M3ED bénéficie le plus de fenêtres de contexte plus longues, MELD montre une sensibilité limitée, et AkaCE est optimal dans un contexte court (context=2), ce qui suggère que les fenêtres de contexte optimales devraient être adaptées en fonction de la structure conversationnelle plutôt que d'utiliser une valeur fixe. L'annexe A isole les schémas d'absorption neutre culturellement spécifiques via les écarts par émotion par rapport à la moyenne de chaque jeu de données (Figure 6).

p08-01.png

Tableau 3 : Comparaison avec les méthodes basées sur les graphes et la fusion sur MELD. UniMER atteint une exactitude de 71,1 %, un F1 pondéré de 70,7 % et un F1 macro de 58,7 % (meilleur sur 5 graines ; moyenne ± écart-type : 70,7 ± 0,4 % / 70,3 ± 0,5 % / 57,3 ± 1,3 %). Le meilleur résultat est en gras, le deuxième en souligné.

p08-02.png

Tableau 4 : Comparaison état de l'art sur M3ED (chinois). Les références rapportent uniquement des métriques agrégées ; le F1 par classe n'est pas disponible dans les publications originales. UniMER atteint une exactitude de 56,9 % (+3,3 points de pourcentage par rapport à MERC-PLTAF) et un wF1 de 56,1 % (+3,8 points de pourcentage par rapport à DialogueRNN), en utilisant une entrée textuelle uniquement. F1 par classe de UniMER (meilleure graine) : Neu 63,0, Ang 65,5, Sur 57,8, Sad 46,4, Hap 38,6, Dis 36,4, Fea 15,7. Moyenne ± écart-type sur 5 graines : 56,3 ± 0,7 % / 45,9 ± 0,3 % / 55,5 ± 0,4 %.

p08-03.png

Tableau 5 : Comparaison état de l'art sur AkaCE (Akan). La référence AkaCE est le modèle de fusion de transformeurs multimodal (Texte+Audio+Vidéo) le plus performant de Sasu et al. (2025). UniMER atteint 45,0 % de macro F1 (+13,3 points de pourcentage par rapport à la référence). La F1 de Peur passe de 0,08 % à 58,1 %, celle de Dégoût de 0,02 % à 40,0 %. Les petits ensembles de test pour les classes rares (Dégoût : 11, Peur : 16, Surprise : 26) entraînent une forte variance par classe ; la moyenne sur 5 graines (57,2±1,1 % acc, 43,2±1,5 % mF1, 55,3±1,4 % wF1) fournit une estimation plus robuste.

## 4.7 Analyse des erreurs et schémas de confusion

Les matrices de confusion (Figure 3, Figure 4, Figure 5) révèlent des schémas propres aux ensembles de données. Sur MELD, les émotions rares sont fréquemment mal classées comme neutres (peur → neutre 32%, dégoût → neutre 22%). Sur M3ED, l'absorption neutre est encore plus prononcée (Happy→Neutral 56 %, Fear→Neutral 53 %), cohérente avec la retenue émotionnelle chinoise (Tsai et al., 2007) ; la confusion croisée entre les émotions négatives est également notable — Fear→Sad 19 %, Disgust→Anger 13 % — reflétant les limites subtiles des émotions négatives en chinois, tandis que Surprise atteint la plus haute exactitude (57 %), probablement en raison de marqueurs linguistiques distinctifs. Sur AkaCE, le déséquilibre de 25:1 produit une dominance neutre sévère (Joie→Neutre 69%), bien que UniMER atteigne une reconnaissance non triviale sur les sept classes y compris la plus rare; les petits ensembles de test pour Dégoût (11) et Peur (16) entraînent une forte variance par classe, et Peur et Dégoût présentent une confusion bidirectionnelle unique (25% et 27%), suggérant des indices prosodiques partagés pour ces émotions négatives à haut niveau d'excitation.

p08-04.png

Tableau 6 : Comparaison des méthodes basées sur SFT et LLM sur MELD. UniMER atteint 70,7 % de F1 pondéré, contre 71,9 % pour DialogueLLM et 67,6 % pour SpeechCueLLM. Le meilleur résultat est en gras ; le deuxième meilleur est souligné.

## 5 Conclusion

La conclusion centrale de ce travail est que le langage naturel est une interface universelle très efficace pour la reconnaissance des émotions multimodales. La conversion des indices visuels, acoustiques et faciaux en descriptions textuelles permet à un seul LLM adapté avec LoRA de gérer toutes les modalités et toutes les langues, atteignant un état de l'art en macro-F1 et en performance sur les classes rares, ainsi qu'un F1 pondéré compétitif, sur trois bancs d'essai dans trois familles de langues sous un déséquilibre de classe sévère, tout en n'utilisant que 2,4 % de paramètres entraînables. Le regroupement par attention de classe-prototype garantit que cette représentation partagée sert toutes les émotions de manière égale, avec des gains proportionnels à la gravité du déséquilibre (AkaCE +4.0pp, MELD +1.4pp, M3ED +0.4pp mF1).

p09-01.png

Tableau 7 : Ablation de composants (seed 42). "All" est le système UniMER complet avec regroupement par prototype de classe. La ligne "w/o Proto Pool" utilise un regroupement multi-têtes standard ; les ablations de composants suivantes (indentées) retirent un composant à la fois de cette configuration de base. Le regroupement par prototype donne les gains les plus importants sur AkaCE (−3,7 points de pourcentage d'Acc, −4,0 points de pourcentage de mF1 lors de son retrait), en fonction de la gravité du déséquilibre. L'ajustement fin LoRA produit les plus fortes baisses de composants (−3,9 points de pourcentage d'Acc, −7,6 points de pourcentage de mF1 sur MELD). Les entrées marquées "–" pour M3ED indiquent que la génération de légendes guidée par LLM n'est pas applicable : les fichiers vidéo de M3ED ne sont pas distribués publiquement en raison de restrictions liées au droit d'auteur, donc toutes les expériences M3ED utilisent une entrée texte uniquement.

p09-02.png

Tableau 8 : Transfert inter-jeux de données zero-shot parmi les trois jeux de données partageant une taxonomie Ekman à 7 classes. Les entrées en gras indiquent les performances intra-domaine avec regroupement par prototype de classe. M3ED→MELD atteint une exactitude de 52,3 % avec un mF1 de 37,4 %, suggérant un transfert interlingue partiel, tandis que MELD→AkaCE atteint une exactitude de 52,2 % mais seulement un mF1 de 23,3 %, indiquant une prédiction de classe majoritaire. Les modèles entraînés sur AkaCE atteignent une exactitude de 46,7 à 49,7 % sur les bancs d'essai en anglais et en chinois malgré seulement 3,9k échantillons d'entraînement.

L'analyse interlingue révèle que l'émotion est à la fois plus universelle et plus spécifique culturellement que ne le supposent les systèmes actuels : les confusions basées sur l'éveil se produisent dans les trois familles de langues, tandis que les locuteurs chinois suppriment plus souvent l'émotion vers le neutre et les locuteurs akan montrent des confusions prosodiques absentes en anglais. Le principal goulot d'étranglement dans la reconnaissance des émotions multilingues est la représentation des données, et non la capacité du modèle. Nous posons que ce paradigme de "texte en tant qu'interface universelle" s'étend au-delà de la reconnaissance des émotions et nous publions notre code et nos modèles pour permettre une exploration plus approfondie.

p09-03.png

Figure 3: Matrice de confusion pour MELD (7 classes, 18:1).

p09-04.png

Figure 4: Matrice de confusion pour M3ED (7 classes, 11:1).

p09-05.png

Figure 5: Matrice de confusion pour AkaCE (7 classes, 25:1).

## 6 Limites

Les expériences M3ED utilisent une entrée textuelle parce que les fichiers vidéo ne sont pas distribués publiquement en raison de restrictions du droit d'auteur (Zhao et al., 2022), ce qui limite l'évaluation multimodale complète sur ce banc d'essai. De plus, aucun des trois jeux de données ne fournit d'informations sur le profil des locuteurs (par exemple, âge, genre, traits de personnalité), donc notre modèle ne peut pas exploiter les a priori au niveau des locuteurs qui pourraient bénéficier à la reconnaissance des émotions dans les conversations plus longues.

## 7 Déclaration éthique

Nous remercions Poria et al. (Poria et al., 2019), Zhao et al. (Zhao et al., 2022) et Sasu et al. (Sasu et al., 2025) pour leur précieux travail dans la construction et le partage des ensembles de données MELD, M3ED et AkaCE. MELD est sous licence GNU General Public License v3.0, M3ED est disponible publiquement sous ses conditions de publication originales, et AkaCE est disponible publiquement. Notre pipeline de prétraitement multimodal utilise des outils disponibles publiquement, y compris OpenFace (Baltrušaitis et al., 2018) pour l'extraction des unités d'action faciales et Gemma-3n-E4B-it pour la génération de descriptions visuelles, fonctionnant uniquement sur des données vidéo existantes sans collecter de nouvelles informations personnelles.

Bien que notre travail repose sur des ensembles de données de recherche accessibles au public avec des protocoles éthiques établis, nous reconnaissons les préoccupations plus larges entourant les technologies de reconnaissance des émotions, comme discuté par Stark et Hutson (2022) et Stark et Hoey (2021). S'ils sont déployés dans des contextes réels, de tels systèmes peuvent soulever des considérations éthiques liées à la vie privée des utilisateurs, au consentement libre et éclairé et aux biais algorithmiques. Nous soulignons que toute application pratique devrait : (1) obtenir un consentement libre et éclairé explicite pour l'analyse des émotions et le traitement des données faciales ; (2) mettre en œuvre des protections de la vie privée appropriées, y compris l'anonymisation des données et le stockage sécurisé ; (3) évaluer et atténuer les biais démographiques potentiels ; et (4) se conformer aux réglementations et lignes directrices éthiques pertinentes.

Nous nous engageons à la transparence dans nos méthodes de recherche, nos sources de données et nos limites. Tous les codes et matériaux sont publiés sur GitHub et HuggingFace Hub sous une licence MIT open-source pour faciliter la vérification indépendante et la réutilisation responsable. Les travaux futurs devraient privilégier la validation interculturelle sur des ensembles de données plus diversifiés et élaborer de solides stratégies d’atténuation des biais pour assurer un rendement équitable entre les groupes démographiques.

## Notes

* Actuellement chez Microsoft, Redmond, USA

1 Code disponible sur https://github.com/davidanastasiu/unimer.

2 https://github.com/declare-lab/MELD/blob/master/LICENSE

3 https://github.com/aim3-ruc/rucm3ed

4 https://github.com/sasudavid/AkaCE

5 https://github.com/davidanastasiu/unimer

## Références

Tadas Baltrušaitis, Amir Zadeh, Yao Chong Lim, and Louis-Philippe Morency. 2018. Openface 2.0: Facial behavior analysis toolkit. In Proceedings of the 13th IEEE International Conference on Automatic Face and Gesture Recognition, pages 59–66.

Zebang Cheng, Zhi-Qi Cheng, Jun-Yan He, Jingdong Sun, Kai Wang, Yuxiang Lin, Zheng Lian, Xiaojiang Peng, and Alexander G. Hauptmann. 2024. Emotion-llama: Multimodal emotion recognition and reasoning with instruction tuning. In Advances in Neural Information Processing Systems, volume 37, pages 110805–110853. Curran Associates, Inc.

Yin Cui, Menglin Jia, Tsung-Yi Lin, Yang Song, and Serge Belongie. 2019. Class-balanced loss based on effective number of samples. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 9268–9277.

Soumya Dutta and Sriram Ganapathy. 2025. LLM supervised pre-training for multimodal emotion recognition in conversations. In ICASSP 2025 - IEEE International Conference on Acoustics, Speech and Signal Processing, pages 1–5. IEEE.

Paul Ekman. 1992. An argument for basic emotions. Cognition & Emotion, 6(3-4):169–200.

Yumeng Fu, Junjie Wu, Zhongjie Wang, Meishan Zhang, Yulin Wu, and Bingquan Liu. 2025. BeMERC: Behavior-aware MLLM-based framework for multimodal emotion recognition in conversation. arXiv preprint arXiv:2503.23990.

Deepanway Ghosal, Navonil Majumder, Alexander Gelbukh, Rada Mihalcea, and Soujanya Poria. 2020. COSMIC: COmmonSense knowledge for eMotion identification in conversations. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2470–2481, Online. Association for Computational Linguistics.

Deepanway Ghosal, Navonil Majumder, Soujanya Poria, Niyati Chhaya, and Alexander Gelbukh. 2019. DialogueGCN: A graph convolutional neural network for emotion recognition in conversation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 154–164, Hong Kong, China. Association for Computational Linguistics.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022a. Lora: Low-rank adaptation of large language models. In Proceedings of the International Conference on Learning Representations.

Guimin Hu, Ting-En Lin, Yi Zhao, Guangming Lu, Yuchuan Wu, and Yongbin Li. 2022b. UniMSE: Towards unified multimodal sentiment analysis and emotion recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Jingwen Hu, Yuchen Liu, Jinming Zhao, and Qin Jin. 2021. MMGCN: Multimodal fusion via deep graph convolution network for emotion recognition in conversation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5666–5675. Association for Computational Linguistics.

Zilong Huang, Man-Wai Mak, and Kong Aik Lee. 2024. Mm-nodeformer: Node transformer multimodal fusion for emotion recognition in conversation. In Proceedings of Interspeech 2024, pages 4069–4073. ISCA.

Rachael E. Jack, Oliver G. B. Garrod, Hui Yu, Roberto Caldara, and Philippe G. Schyns. 2012. Facial expressions of emotion are not culturally universal. Proceedings of the National Academy of Sciences, 109(19):7241–7244.

Taewoon Kim and Piek Vossen. 2021. Emoberta: Speaker-aware emotion recognition in conversation with roberta. Preprint, arXiv:2108.12009.

Yoon Kim. 2014. Convolutional neural networks for sentence classification. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing, pages 1746–1751. Association for Computational Linguistics.

Shanglin Lei, Guanting Dong, Xiaoping Wang, Keheng Wang, Runqi Qiao, and Sirui Wang. 2023. Instructerc: Reforming emotion recognition in conversation with multi-task retrieval-augmented large language models. arXiv preprint arXiv:2309.11911.

Jiangnan Li, Zheng Lin, Peng Fu, and Weiping Wang. 2021. Past, present, and future: Conversational emotion recognition through structural modeling of psychological knowledge. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 1204–1214, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Zaijing Li, Fengxiao Tang, Ming Zhao, and Yusen Zhu. 2022. EmoCaps: Emotion capsule based model for conversational emotion recognition. In Findings of the Association for Computational Linguistics: ACL 2022. Association for Computational Linguistics.

Yuxiang Lin and Shunchao Zheng. 2025. MER-Factory: Automated factory for multimodal emotion recognition and reasoning data. Software, version 0.1.0.

Hui Ma, Jian Wang, Hongfei Lin, Bo Zhang, Yijia Zhang, and Bo Xu. 2024a. A transformer-based model with self-distillation for multimodal emotion recognition in conversations. IEEE Transactions on Multimedia, 26:776–788.

Wenxuan Ma, Shuang Li, Lincan Cai, and Jingxuan Kang. 2024b. Learning modality knowledge alignment for cross-modality transfer. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 33777–33793. PMLR.

Ziyang Ma, Zhisheng Zheng, Jiaxin Ye, Jinchao Li, Zhifu Gao, ShiLiang Zhang, and Xie Chen. 2024c. emotion2vec: Self-supervised pre-training for speech emotion representation. In Findings of the Association for Computational Linguistics: ACL 2024, pages 15747–15760, Bangkok, Thailand. Association for Computational Linguistics.

Navonil Majumder, Soujanya Poria, Devamanyu Hazarika, Rada Mihalcea, Alexander Gelbukh, and Erik Cambria. 2019. Dialoguernn: An attentive rnn for emotion detection in conversations. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 33, pages 6818–6825.

Yuzhao Mao, Guang Liu, Xiaojie Wang, Weiguo Gao, and Xuan Li. 2021. DialogueTRM: Exploring multimodal emotional dynamics in a conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Tao Meng, Fuchen Zhang, Yuntao Shou, Hongen Shao, Wei Ai, and Keqin Li. 2024. Masked graph learning with recurrent alignment for multimodal emotion recognition in conversation. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 32:4298–4312.

Kun Peng, Cong Cao, Hao Peng, Guanlin Wu, Zhifeng Hao, Lei Jiang, Yanbing Liu, and Philip S. Yu. 2025. Emotion transfer with enhanced prototype for unseen emotion recognition in conversation. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 596–608, Suzhou, China. Association for Computational Linguistics.

Soujanya Poria, Erik Cambria, Devamanyu Hazarika, Navonil Majumder, Amir Zadeh, and Louis-Philippe Morency. 2017. Context-dependent sentiment analysis in user-generated videos. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (ACL), pages 873–883.

Soujanya Poria, Devamanyu Hazarika, Navonil Majumder, Gautam Naik, Erik Cambria, and Rada Mihalcea. 2019. Meld: A multimodal multi-party dataset for emotion recognition in conversations. In Minjie Ren, Xiangdong Huang, Wenhui Li, Dan Song, and Weizhi Nie. 2022. Lr-gcn: Latent relation-aware graph convolutional network for conversational emotion recognition. IEEE Transactions on Multimedia, 24:4422–4432.

David Sasu, Zehui Wu, Ziwei Gong, Run Chen, Pengyuan Shi, Lin Ai, Julia Hirschberg, and Natalie Schluter. 2025. Akan cinematic emotions (ACE): A multimodal multi-party dataset for emotion recognition in movie dialogues. In Findings of the Association for Computational Linguistics: ACL 2025, pages 9820–9831. Association for Computational Linguistics.

Luke Stark and Jesse Hoey. 2021. The ethics of emotion in artificial intelligence systems. In Proceedings of the 2021 ACM conference on fairness, accountability, and transparency, pages 782–793.

Luke Stark and Jevan Hutson. 2022. Physiognomic artificial intelligence. Fordham Intell. Prop. Media & Ent. LJ, 32:922.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, and 1 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Jeanne L. Tsai, Felicity F. Miao, Emma Seppala, Helene H. Fung, and Dannii Y. Yeung. 2007. Influence and adjustment goals: Sources of cultural differences in ideal affect. Journal of Personality and Social Psychology, 92(6):1102–1117.

ChengYan Wu, Yiqiang Cai, Yang Liu, Pengxu Zhu, Yun Xue, Ziwei Gong, Julia Hirschberg, and Bolei Ma. 2025a. Multimodal emotion recognition in conversations: A survey of methods, trends, challenges and prospects. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 6257–6274. Association for Computational Linguistics.

Yuezhou Wu, Siling Zhang, and Pengfei Li. 2025b. Multi-modal emotion recognition in conversation based on prompt learning with text-audio fusion features. Scientific Reports, 15:8855.

Zehui Wu, Ziwei Gong, Lin Ai, Pengyuan Shi, Kaan Donbekci, and Julia Hirschberg. 2025c. Beyond silent letters: Amplifying LLMs in emotion recognition with vocal nuances. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 2202–2218, Albuquerque, New Mexico. Association for Computational Linguistics.

Yunhe Xie, Chengjie Sun, Ziyi Cao, Bingquan Liu, Zhenzhou Ji, Yuanchao Liu, and Lili Shan. 2025.

A dual contrastive learning framework for enhanced multimodal conversational emotion recognition. In Proceedings of the 31st International Conference on Computational Linguistics, pages 4055–4065, Abu Dhabi, UAE. Association for Computational Linguistics.

Amir Zadeh, Paul Pu Liang, Navonil Mazumder, Soujanya Poria, Erik Cambria, and Louis-Philippe Morency. 2018. Memory fusion network for multi-view sequential learning. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 32.

Yazhou Zhang, Mengyao Wang, Youxi Wu, Prayag Tiwari, Qiuchi Li, Benyou Wang, and Jing Qin. 2025. Dialoguellm: Context and emotion knowledge-tuned large language models for emotion recognition in conversations. Neural Networks, 192:107901.

Jinming Zhao, Tenggan Zhang, Jingwen Hu, Yuchen Liu, Qin Jin, Xinchao Wang, and Haizhou Li. 2022. M3ED: Multi-modal multi-scene multi-label emotional dialogue database. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5699–5710. Association for Computational Linguistics.

Shihao Zou, Xianying Huang, Xudong Shen, and Hankai Liu. 2022. Improving multimodal fusion with main modal transformer for emotion recognition in conversation. Knowledge-Based Systems, 258:109978.

## A Analyse des erreurs et schémas de confusion

Les matrices de confusion MELD, M3ED et AkaCE apparaissent dans la section 4.7 (Figure 3, Figure 4 et Figure 5, respectivement). Les principaux schémas spécifiques à MELD au-delà de ceux discutés dans la section 4.7—au-delà de l'absorption neutre, Tristesse→Colère (8%) et Dégoût→Colère (16%)—indiquent une confusion entre les émotions de valence négative partageant des indices lexicaux similaires dans le dialogue des sitcoms anglaises. La figure 6 isole ces effets culturellement spécifiques des taux de confusion bruts en traçant, pour chaque émotion, dans quelle mesure son taux d'absorption neutre s'écarte de la moyenne globale du jeu de données ; cela supprime la difficulté générale du jeu de données comme facteur de confusion et met en évidence quelles confusions basées sur l'absorption neutre et l'éveil sont distinctement culturelles plutôt qu'universelles.

## B Détails du légendage multimodal guidé par LLM

Cette section fournit des détails complets sur la mise en œuvre du pipeline de génération de légendes résumé dans l'algorithme 1 et la section 3.2.

p13-01.png

Figure 6 : Déviation des taux d'absorption neutre par émotion par rapport à la moyenne de chaque jeu de données (MELD µ=22%, M3ED µ=40%, AkaCE µ=38%), isolant les motifs culturellement spécifiques de la difficulté générale du jeu de données. Le M3ED chinois montre un excès de +16,3 points de pourcentage pour Happy→Neutral et de +13,4 points de pourcentage pour Fear→Neutral, cohérent avec la retenue émotionnelle culturelle (Tsai et al., 2007). L'AkaCE montre une absorption disproportionnée de Joy→Neutral (+31,2 points de pourcentage) et de Surprise→Neutral (+15,9 points de pourcentage), tandis que Peur est plutôt confondue avec Dégoût (−31,7 points de pourcentage), suggérant des motifs de confusion basés sur l'éveil plutôt que suppressifs en akan.

Détection des pics d'UA. Nous extrayons les UA image par image en utilisant OpenFace (Baltrušaitis et al., 2018), puis appliquons la détection de pics (scipy.signal.find_peaks, seuil τ=0,8) suivant MER-Factory (Lin et Zheng, 2025 ; Cheng et al., 2024). Les motifs d'activation des UA aux pics sont associés à des catégories d'émotions (par exemple, AU06+AU12 → heureux).

Invites spécifiques à la modalité. Gemma-3n-E4B-it analyse l'audio, l'image du pic et la vidéo indépendamment. Toutes les invites demandent uniquement des caractéristiques observables sans étiquetage des émotions. Les quatre invites sont les suivantes :

p<sub>audio</sub>: "Describe all audible characteristics in this clip. If speech is present, describe the speaker's pitch contour (rising, falling, flat, tonal variations), speech rate (rushed, hesitant, steady), voice quality (tense, breathy, trembling, loud, soft), rhythm and emphasis patterns, and any non-verbal vocalizations (pauses, sighs, laughter, exclamations). If speech is absent or minimal, describe background music (tempo, key mode, instrumentation, dynamics) and ambient sounds (silence, environmental noise, sound effects)."

p<sub>image</sub>: "Describe the person's observable facial configuration (brow position, eye openness, mouth shape, muscle tension), body posture, hand gestures, and gaze direction. "

p<sub>video</sub>: "Describe what happens in this video clip. Note changes over time in the speaker's facial configuration, body movement, gestures, and spatial behavior toward others. "

p<sub>synth</sub>: "You are an expert in multimodal behavioral analysis across cultures. Given the following observational field notes, systematically organize the evidence by modality (audio, visual, video, facial action units). For each piece of evidence, describe what behavioral pattern it reflects, noting that the same cue can carry different meanings across languages and cultures. Produce a structured summary of all observed behavioral signals."

Toutes les invites sont culturellement neutres et sans étiquette; la classification des émotions est reportée au classificateur LoRA supervisé (section 3.2). Cela découple la perception du jugement, permettant au classificateur d'apprendre des mappages de signaux-émotions spécifiques à la culture. L'invite de synthèse reçoit la concaténation de toutes les analyses de modalité et des pics d'émotion dérivés des UA en tant que contexte de ses « Observational Field Notes ».

## C Configuration détaillée pour la reproductibilité

Les tableaux 9 et 10 énumèrent tous les hyperparamètres de nos méthodes.

p14-01.png

Tableau 9 : Configuration par jeu de données. Les paramètres non répertoriés sont partagés entre tous les ensembles de données (tableau 10). Les graines de table SOTA sont les graines les plus performantes de l'évaluation à 5 graines.

p14-02.png

Tableau 10 : Configuration partagée entre tous les jeux de données. LoRA est appliqué à toutes les projections d'attention (Q, K, V, O) et aux couches FFN (gate, up, down) à travers les 48 blocs transformeurs.
