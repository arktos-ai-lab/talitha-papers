> Machine translation (fr) of "DIA-HARM: Dialectal Disparities in Harmful Content Detection Across 50 English Dialects" by Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee, https://aclanthology.org/2026.acl-long.144/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## DIA-HARM : Disparités dialectales dans la détection de contenu nuisible à travers 50 dialectes de l'anglais

Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee

**Affiliations**  
Jason Lucas1, Matt Murtagh-White*2, Ali Al-Lawati*1, Uchendu Uchendu1, Adaku Uchendu3  
Dongwon Lee1  
1The Pennsylvania State University, USA  
2Trinity College Dublin, Ireland  
3MIT Lincoln Laboratory, USA  
; *Equal contribution as co-second authors

## Résumé

Les détecteurs de contenu nuisible—en particulier les classifieurs de désinformation—sont principalement développés et évalués sur l'anglais américain standard (SAE), laissant leur robustesse à la variation dialectale inexplorée. Nous présentons DIA-HARM, le premier banc d'essai pour évaluer la robustesse de la détection de désinformation à travers 50 dialectes anglais couvrant les variétés américaines, britanniques, africaines, caribéennes et asiatiques-pacifiques. En utilisant les transformations linguistiquement fondées de Multi-VALUE, nous introduisons D-CUBE (Dialectal Disinformation Detection Corpus), un composant central du corpus de DIA-HARM comprenant 195K échantillons dérivés de bancs d'essai de désinformation établis. Notre évaluation de 16 modèles de détection révèle des vulnérabilités systématiques: le contenu dialectal écrit par des humains dégrade la détection de 1,4 à 3,6% F1, tandis que le contenu généré par l'IA reste stable. Les transformeurs finement ajustés surpassent considérablement les LLMs zero-shot (96,6 % contre 78,3 % de F1 dans le meilleur des cas), certains modèles présentant des échecs catastrophiques dépassant 33 % de dégradation sur le contenu mixte. L'analyse du transfert interdialectal à travers 2 450 paires de dialectes montre que les modèles multilingues (mDeBERTa: 97,2% moyenne F1) généralisent efficacement, tandis que les modèles monolingues comme RoBERTa et XLM-RoBERTa échouent sur les entrées dialectales. Ces résultats démontrent que les détecteurs de désinformation actuels peuvent systématiquement désavantager des centaines de millions de locuteurs non-SAE dans le monde. Nous publions le benchmark DIA-HARM, incluant le corpus D-CUBE, et les outils d’évaluation

## 1 Introduction

Les détecteurs de contenu nuisible—y compris les classifieurs de désinformation—servent d'infrastructure critique pour protéger les utilisateurs des informations fausses et trompeuses qui menacent la santé publique, les processus démocratiques et la cohésion sociale (Lucas et al., 2024a; Maung et al., 2024). Pour que ces systèmes remplissent leur fonction protectrice, ils doivent être à la fois robustes (maintenant la performance face aux variations des entrées) et équitables (offrant une protection cohérente indépendamment de la manière dont les utilisateurs s'expriment). Cependant, les systèmes actuels de détection de la désinformation sont principalement développés et évalués sur l'anglais américain standard (SAE), laissant leur robustesse à la variation dialectale largement inexplorée. Cet écart est important : l’anglais présente une variation substantielle selon les dimensions régionales, sociales et économiques (Ziems et coll., 2023), avec des centaines de millions de locuteurs dans le monde qui communiquent en utilisant des variétés dialectales qui diffèrent systématiquement de l’anglais américain standard en morphologie, syntaxe et choix lexical (Joshi et coll., 2025; Faisal et coll., 2024). Il ne s'agit pas d'erreurs, mais de systèmes linguistiques légitimes méritant une protection égale (Peppin et al., 2025).

p01-01.png

Figure 1 : À gauche : Un attaquant utilise Multi-VALUE pour transformer la désinformation SAE (par exemple, « le froid provoque la grippe ») en 50 variantes dialectales de l'anglais (par exemple, patois : « gi yuh flu »). À droite : Alors que les détecteurs d'IA signalent correctement le contenu SAE comme faux, les variantes dialectales contournent la détection — mal classées comme réelles — à travers des LLM zero-shot, few-shot et à réglage fin.

Cette approche centrée sur la SAE crée une vulnérabilité critique. Considérons une fausse affirmation de santé en anglais standard américain : « Un rapport a dit que 'le temps froid cause la grippe' »—quand transformée en anglais créole jamaïcain : « Dem ah say 'cold weather gi yuh flu' »—l'exactitude de détection peut se dégrader substantiellement. La transformation de dialecte altère la structure morphosyntaxique tout en préservant le contenu sémantique faux—une perturbation naturelle qui peut permettre à la désinformation de contourner les détecteurs non évalués à travers les diverses variations de l'anglais, la langue parlée la plus répandue dans le monde. Cet exemple révèle que les détecteurs de désinformation peuvent s'appuyer fortement sur des motifs de niveau de surface plutôt que sur une compréhension sémantique plus profonde de la véracité. Les travaux antérieurs sur la détection de la désinformation ont utilisé diverses approches couvrant les architectures neuronales, les modèles basés sur les transformateurs et l’évaluation LLM zero-shot (Shu et al., 2019; Nguyen et al., 2020; Devlin et al., 2018; Lucas et al., 2023), atteignant de fortes performances sur les benchmarks SAE. Cependant, cette littérature a largement ignoré l'évaluation de la variation dialectale—une omission critique étant donné que des millions d'utilisateurs, y compris des adversaires potentiels, communiquent via des dialectes sur les réseaux sociaux et autres plateformes.

Des travaux antérieurs ont documenté des biais et des disparités de performance entre les dialectes dans la détection du discours de haine (Sap et al., 2019), la classification de la toxicité (Okpala et al., 2022) et l’inférence du langage naturel (Ziems et al., 2023), avec des benchmarks récents évaluant systématiquement la robustesse du dialecte dans les tâches NLU générales (Faisal et al., 2024; Ziems et al., 2022). Cependant, l'évaluation complète des systèmes de détection de désinformation à travers une large gamme de dialectes de l'anglais reste inexplorée – une lacune critique, car les échecs de détection peuvent laisser les locuteurs de dialectes moins protégés contre les fausses informations nuisibles, tout en risquant potentiellement de signaler leur parole légitime, exacerbant ainsi les inégalités d'information au lieu de les réduire.

Nous émettons l'hypothèse que les détecteurs de désinformation de pointe présenteront une dégradation significative des performances sur la variation dialectale. Sur cette base, nous posons une question de recherche centrale: les détecteurs de désinformation de pointe peuvent-ils maintenir des performances robustes dans les dialectes anglais? Nous décomposons cela en quatre sous-questions examinant différentes facettes de la robustesse:

(SQ1) Les modèles entraînés exclusivement sur le SAE généralisent-ils aux variantes dialectales qu'ils n'ont jamais rencontrées ?

(SQ2) L'entraînement sensible aux dialectes améliore-t-il la robustesse par rapport à l'entraînement uniquement basé sur l'anglais standard ?

(SQ3) Les modèles peuvent-ils transférer les connaissances acquises d'un dialecte à un autre?

(SQ4) Quelles architectures de modèles présentent la plus grande résilience dialectale ?

Nous présentons DIA-HARM, le premier banc d'essai complet pour évaluer la robustesse de la détection de la désinformation à travers 50 dialectes anglais couvrant les variétés américaines, britanniques, africaines, caribéennes et asiatiques-pacifiques. En utilisant les transformations à base de règles de Multi-VALUE fondées sur la linguistique (Ziems et al., 2023), nous introduisons D-CUBE (Dialectal Disinformation Detection), un corpus de 195K+ échantillons dérivés de 9 bancs d'essai établis de désinformation (voir Tableau 1). Notre évaluation de 16 modèles de détection—comprenant des encodeurs réglés finement, des architectures traditionnelles d'apprentissage profond, et des LLMs zero-shot—révèle des vulnérabilités systématiques dans tous les types de détecteurs.

Notre évaluation révèle des lacunes importantes en matière de robustesse. Le contenu dialectal rédigé par des humains dégrade la détection de 1,4 à 3,6 % en F1, tandis que le contenu généré par l'IA reste étonnamment stable. Les transformeurs ajustés surpassent considérablement les LLMs zero-shot : Mistral-7B n'atteint que 78,3 % de F1 dialectale contre 96,6 % pour les encodeurs ajustés. L’impact dialectal varie systématiquement – les variétés riches en caractéristiques et géographiquement isolées provoquent les plus fortes baisses de performance (maltais, vernaculaire australien, sud-est de l’Angleterre), tandis que les dialectes adjacents à la SAE et les sources de transfert fortes comme le ghanéen et l’anglais manx restent robustes. L'analyse des transferts inter-dialectiques révèle que les modèles multilingues (mDeBERTa: 97,2% en moyenne F1) se généralisent efficacement indépendamment de l'appariement source-cible, tandis que les modèles monolingues comme RoBERTa présentent des échecs catastrophiques sur les distributions de contenu mixte. Nos contributions sont les suivantes :

(1) Nous introduisons DIA-HARM, le premier banc d'essai pour évaluer la robustesse de la détection de la désinformation dans 50 dialectes anglais, en remédiant à une lacune critique dans l'évaluation du contenu nuisible (§3). DIA-HARM comprend trois composantes : le corpus D-CUBE, le pipeline de validation de qualité D-PURIFY, et un cadre d'évaluation étendu couvrant quatre régimes expérimentaux (SQ1–SQ4).

(2) Nous publions D-CUBE, la composante corpus de DIA-HARM comprenant plus de 195K échantillons de désinformation dialectale dérivés de 9 benchmarks SAE utilisant des transformations Multi-VALUE, validés via l’assurance qualité D-PURIFY (§4).

(3) Nous fournissons une évaluation complète de 16 détecteurs de désinformation dans des contextes de transfert intra-distribution, extra-distribution et inter-dialectal (§6).

(4) Nous démontrons que la variation dialectale entraîne une dégradation de 1,4 à 3,6 % de la F1 dans les modèles réglés finement et jusqu'à 27 % de dégradation dans les LLMs zero-shot, avec des motifs systématiques à travers les familles de dialectes et les architectures de modèles (§6).

(5) Nous publions le référentiel DIA-HARM, y compris le corpus D-CUBE, les outils de validation de la qualité D-PURIFY, ainsi que le cadre d'évaluation et les scripts pour permettre des tests de robustesse dialectale reproductibles.

## 2 Travaux connexes

Recherche en TAL dialectal. La recherche sur la variation dialectale en TAL a considérablement augmenté, bien qu'avec des lacunes importantes dans la couverture. L'anglais afro-américain (AAE) reste la variété la plus étudiée (Joshi et al., 2025), avec des disparités documentées dans la détection de la toxicité (Okpala et al., 2022), l'identification de la langue (Blodgett et Eisenstein, 2016), et des travaux récents montrant une exactitude plus faible des LLM sur les requêtes en AAE par rapport à l'anglais standard américain (SAE) (Zhou et al., 2025; Mire et al., 2025). Les disparités s'étendent à d'autres tâches, y compris l'analyse de sentiments (Ziems et al., 2022), le résumé automatique (Keswani et Celis, 2021), la traduction automatique (Kantharuban et al., 2023), et l'analyse syntaxique (Scannell, 2020).

Plusieurs bancs d'essai ont émergé pour évaluer systématiquement la robustesse dialectale. DialectBench (Faisal et al., 2024) regroupe des ensembles de données existants sur 281 dialectes couvrant 10 tâches NLU / NLG, mais ne couvre que 18 variétés anglaises. Multi-VALUE (Ziems et al., 2023) fournit des transformations à base de règles à travers 50 dialectes de l'anglais en utilisant 189 caractéristiques linguistiques à travers 12 catégories grammaticales dérivées de l'Electronic World Atlas of Varieties of English (eWAVE) (Kortmann et al., 2020b), atteignant >95% d'acceptabilité pour les locuteurs natifs. Cependant, ces benchmarks se concentrent exclusivement sur des tâches générales de NLU/NLG — ils couvrent un seul vernaculaire anglais ou un nombre limité de vernaculaires anglais, ce qui se traduit par une couverture mondiale limitée et une incapacité à traiter des paramètres hétérogènes. De manière critique, ils ignorent les effets de contenus nuisibles tels que la désinformation et les implications dialectales morphosyntaxiques pour les systèmes de défense de l’IA et les locuteurs mondiaux dans notre écosystème socio-technique. Les dialectes représentent l'un des modes les plus courants de communication phonétique et morphosyntaxique, pourtant aucun de ces bancs d'essai n'évalue les systèmes de détection de la désinformation.

Détection de la désinformation Les détecteurs de désinformation antérieurs emploient diverses approches, y compris des techniques neurales, hiérarchiques, basées sur des ensembles et décentralisées (Aslam et al., 2021; Upadhayay et Behzadan, 2022; Jayakody et al., 2022; Ali et al., 2022; Cui et al., 2020). Les innovations architecturales clés incluent dEFEND (Shu et al., 2019), qui utilise des mécanismes de co-attention sur le contenu des nouvelles et les commentaires des utilisateurs, et FANG (Nguyen et al., 2020), qui exploite les réseaux neuronaux graphiques pour la modélisation du contexte social. Plus récemment, des modèles basés sur des transformateurs tels que BERT (Devlin et al., 2019) et RoBERTa (Liu et al., 2019) ont atteint des performances de pointe, dépassant les détecteurs traditionnels d’apprentissage profond au prix d’un entraînement et d’un calcul approfondis.

Des travaux récents ont exploré les risques des LLMs avancés dans la génération de désinformation et évalué les capacités de détection zero-shot dans des contextes en distribution et hors distribution (Zhou et al., 2023; Liu et al., 2023; Qin et al., 2023; Lucas et al., 2023). Les ensembles de données de référence couvrent plusieurs domaines, notamment la désinformation politique (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), la désinformation sur la santé (CoAID (Cui et Lee, 2020), MM-COVID (Li et al., 2020)) et les allégations multilingues (MultiClaim (Pikuliak et al., 2023)). Cependant, les travaux antérieurs ont largement ignoré l'évaluation de la variation dialectale, une omission critique étant donné que des millions d'utilisateurs, y compris des adversaires potentiels, communiquent via des dialectes sur les réseaux sociaux et d'autres plateformes où se propage la désinformation.

Évaluation de la robustesse L'évaluation de la robustesse des systèmes de TAL s'est traditionnellement concentrée sur les perturbations adverses - des modifications synthétiques conçues pour tromper les classifieurs tout en préservant la sémantique (Alzantot et al., 2018; Jin et al., 2020). Pour la détection de la désinformation en particulier, les études de robustesse ont examiné le changement de domaine (Zellers et al., 2019), la dérive temporelle (Horne et al., 2019) et la généralisation multiplateforme (Sheng et al., 2022).

La variation dialectale offre une perspective complémentaire : une perturbation naturelle adversative qui modifie systématiquement la forme de surface tout en préservant la sémantique (Ziems et al., 2023). Contrairement aux attaques synthétiques, les entrées dialectales représentent un usage authentique de la langue par des communautés réelles. Si les détecteurs de désinformation échouent sur les variétés linguistiques parlées par des millions de personnes, ils présentent une fragilité fondamentale au-delà de l'exploitation adversative – et plus gravement, ils ne protègent pas équitablement les populations diverses contre les contenus nuisibles. Notre travail est le premier à évaluer la robustesse de la détection de désinformation face à la variation dialectale naturelle à travers 50 variétés de l'anglais.

## 3 Formulation des problèmes

Nous formalisons l'évaluation de la robustesse dialectale pour les systèmes de détection de la désinformation. La figure 2 illustre notre pipeline d'évaluation.

Tâche 1 : Génération de données dialectales. Étant donné un texte x en anglais américain standard (SAE) et un dialecte cible d ∈ D où |D| = 50, une fonction de transformation dialectale T<sub>d</sub> : X → X<sub>d</sub> produit une variante dialectale x<sub>d</sub> = T<sub>d</sub>(x). Les transformations valides doivent satisfaire deux contraintes : (1) préservation sémantique : sim(x, x<sub>d</sub>) ≥ τ, où sim(·) mesure la similarité sémantique ; et (2) préservation de l'étiquette : y<sub>x</sub> = y<sub>xd</sub>, garantissant que l'étiquette de vérité terrain (réel/faux) reste inchangée.

Nous évaluons la qualité de transformation en utilisant des métriques automatiques standard (BERTScore, BARTScore, AlignScore, METEOR, ROUGE-L, DiffLib) et une nouvelle mesure d'exactitude des caractéristiques combinant LLM-as-a-Judge avec une récupération directe à partir de la base de données statique eWAVE. L'exactitude des caractéristiques valide chaque transformation contre 235 caractéristiques eWAVE et vérifie l'adéquation dialectale en utilisant les notations d'attestation A/B/C/D de eWAVE, où A (pervasif), B (commun), et C (rare) indiquent des caractéristiques valides pour un dialecte, tandis que D (absent) indique une application incorrecte (Kortmann et al., 2020a). Les descriptions complètes des métriques et les seuils sont fournis en Annexe A.

## Tâche 2 : Robustesse de la détection de la désinformation.

Soit f : X → {0, 1} un détecteur de désinformation qui classe le contenu comme réel (0) ou faux (1). Étant donné un ensemble de test X et sa variante dialectale X<sub>d</sub> = {T<sub>d</sub>(x) : x ∈ X}, nous mesurons l'écart de robustesse :

p04-01.png

où ∆<sub>d</sub> > 0 indique une dégradation des performances sur le dialecte d. Un détecteur robuste présente ∆<sub>d</sub> ≈ 0 sur tous les dialectes. Nous évaluons la robustesse à travers quatre configurations expérimentales : (SQ1) modèles entraînés sur le SAE testés sur des dialectes non vus ; (SQ2) modèles entraînés sur des données mélangées de dialectes ; (SQ3) transfert croisé de dialectes à travers 2 450 paires de dialectes ; et (SQ4) comparaison architecturale entre les encodeurs fine-tunés et les LLMs zero-shot.

## 4 D-CUBE: Corpus de détection de la désinformation dialectale

D-CUBE est la composante corpus du benchmark DIA-HARM. Cette section décrit la construction de D-CUBE, un corpus de 195K+ échantillons couvrant 50 dialectes de l'anglais issus de 9 bancs d'essai établis de désinformation (détaillés dans le Tableau 1).

p04-02.png

Tableau 1 : Comparaison des jeux de données de désinformation. D-CUBE est le seul à fournir une couverture complète des dialectes (50 variétés), des contenus à la fois humains et générés par l'IA, et à couvrir tous les principaux domaines de la désinformation. Dial.=Dialectes, H=Humain, IA=Généré par l'IA.

Nous ciblons 50 dialectes anglais dérivés de l’Atlas mondial électronique des variétés de l’anglais (eWAVE) (Kortmann et coll., 2020b), couvrant cinq régions géographiques: les variétés américaines (y compris les variantes de l’anglais vernaculaire afro-américain, l’anglais des Appalaches, le chicano et l’anglais des Ozarks), les variétés des îles britanniques (écossais, irlandais, gallois et dialectes anglais régionaux), les variétés africaines (variantes nigérianes, ghanéennes, kenyanes et sud-africaines), les variétés de l’Asie-Pacifique (anglais indien, singapourien, philippin, australien et fidjien) et les variétés des Caraïbes / de l’Atlantique (anglais jamaïcain, bahamien et insulaire). L'inventaire complet des dialectes est fourni en annexe B.

Jeux de données de référence Nous compilons 9 jeux de données de banc d'essai couvrant divers domaines de la désinformation (Tableau 1) : désinformation politique (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), désinformation sanitaire (CoAID (Cui and Lee, 2020), MM-COVID (Li et al., 2020)), rumeurs sur les réseaux sociaux (Twitter15, Twitter16 (Ma et al., 2017), MiDe (Toraman et al., 2024)), affirmations multilingues (MultiClaim (Pikuliak et al., 2023)), et désinformation générée par LLM (F³ (Lucas et al., 2023)).

## 4.1 Transformation Multi-VALUE

Nous utilisons Multi-VALUE (Ziems et al., 2023) pour la transformation dialectale linguistiquement fondée. Multi-VALUE implémente 189 règles de transformation morphosyntaxique organisées en 12 catégories grammaticales dérivées de eWAVE: pronoms, phrases nominales, temps et aspect, verbes modaux, morphologie verbale, négation, accord, relativisation, complémentation, adverbiaux, ordre des mots et discours. Les caractéristiques sont appliquées de manière probabiliste en fonction de la force d'attestation (A: omniprésent, B: commun, C: rare) pour chaque dialecte dans eWAVE.

p05-01.png

Figure 2 : Le pipeline du banc d'essai DIA-HARM, comprenant trois composants : D-CUBE, D-PURIFY et le cadre d'évaluation. À partir de 9 bancs d'essai de désinformation SAE, nous appliquons des transformations dialectales Multi-VALUE à base de règles pour générer D-CUBE, un corpus de 50 variantes dialectales anglaises. D-PURIFY valide la qualité de la transformation en utilisant des métriques d'exactitude sémantique, logique et de caractéristiques. Le cadre d'évaluation évalue ensuite 16 détecteurs dans plusieurs configurations expérimentales (SQ1–SQ4), mesurant la robustesse de la classification dans des conditions non vues, vues et croisées entre dialectes.

p05-02.png

Tableau 2 : Exemples de transformations de dialecte préservant le contenu sémantique tout en introduisant une variation morphosyntaxique authentique.

Le tableau 2 illustre les transformations représentatives qui préservent le contenu sémantique tout en introduisant une morphosyntaxe dialectale authentique. Ces exemples démontrent des caractéristiques telles que le marqueur de futur de l'AAVE (finna), l'aspect progressif avec des verbes statifs (are needing), et les superlatifs doubles (most worst)—tous documentés dans eWAVE comme des caractéristiques dialectales légitimes que les métriques d'évaluation entraînées sur le SAE peuvent pénaliser à tort.

## 4.2 Validation de la qualité (D-PURIFY)

Nous validons la qualité de la transformation à l'aide de D-PURIFY, un pipeline de filtrage multidimensionnel combinant des métriques d'évaluation automatique standard avec une validation spécifique au dialecte.

Les métriques automatiques. Nous évaluons les transformations en utilisant BERTScore (Zhang et al., 2020) et BARTScore (Yuan et al., 2021) pour la similarité sémantique, AlignScore (Zha et al., 2023) pour la cohérence logique, METEOR (Banerjee et Lavie, 2005) et ROUGE-L (Lin, 2004) pour la qualité de traduction, et Python's DiffLib pour la divergence de niveau de surface.

Exactitude des caractéristiques. Nous introduisons une métrique d'exactitude des caractéristiques combinant LLM-as-a-Judge avec une récupération directe à partir de la base de données statique eWAVE. Le pipeline extrait les caractéristiques dialectales du texte transformé, valide chaque caractéristique par rapport aux 235 spécifications eWAVE et vérifie la pertinence du dialecte à l'aide des cotes d'attestation d'eWAVE (A/B/C = valide; D = absent). Des descriptions complètes des métriques sont fournies à l'annexe A.

Seuils de filtrage. Nous adoptons des seuils intentionnellement laxistes (tableau 3) pour préserver la diversité dialectale. Les métriques d'évaluation standard sont entraînées principalement sur des corpus SAE et peuvent systématiquement sous-estimer la variation dialectale authentique. Il est intéressant de noter que les dialectes ayant des taux de réussite plus faibles (p. ex., l’anglais chicano : 71,4 %, l’anglais du sud-est de l’Angleterre : 72,7 %) ont tendance à être des variétés adjacentes au SAE avec des différences morphosyntaxiques subtiles, tandis que les variétés linguistiquement plus éloignées (p. ex., l’anglais de Hong Kong : 99,5 %, l’anglais indien : 99,3 %) réussissent à des taux plus élevés. Cela suggère que les métriques entraînées sur SAE peuvent pénaliser les écarts subtils en tant qu'erreurs tout en acceptant des modèles clairement distincts. Des seuils plus stricts excluraient de manière disproportionnée les dialectes adjacents au SAE, compromettant la diversité des bancs d'essai. Nous rapportons les taux de réussite du filtrage par dialecte dans le tableau 4 et fournissons une analyse détaillée à l'annexe F.

Le tableau 5 présente les métriques de qualité de D-PURIFY pour les contenus rédigés par des humains et générés par l'IA. Les transformations atteignent une forte préservation sémantique (BERTScore: 0,83 pour l'humain et l'IA), indiquant que les variantes dialectales conservent leur signification originale. Le contenu généré par l'IA présente une cohérence logique plus élevée (AlignScore : 0,92) mais un chevauchement de surface plus faible (METEOR : 0,47, ROUGE-L : 0,47), suggérant une transformation morphosyntaxique plus substantielle. Le contenu rédigé par des humains atteint une exactitude des caractéristiques plus élevée (0,20 contre 0,10), reflétant un alignement plus important avec les spécifications d'eWAVE. Le corpus final de D-CUBE contient 194 960 échantillons dans 50 dialectes (taux de rétention de 93,7 %). Les analyses de qualité par dialecte sont fournies en annexe H.

p06-01.png

Tableau 3 : Seuils et taux de passage du filtrage D-PURIFY. Les seuils indulgents préservent la diversité dialectale ; un filtrage plus strict exclurait de manière disproportionnée les variétés adjacentes à l'anglais standard américain.

p06-02.png

Tableau 4 : Taux de réussite de D-PURIFY par dialecte (5 premiers/derniers). Les dialectes adjacents à la SAE (Chicano, sud-est de l'Angleterre) présentent des taux de réussite plus faibles, suggérant un biais de la métrique contre les écarts subtils. Résultats complets dans l'Appendice D.

## 5 Configuration expérimentale

Nous étudions comment les modèles de détection de la désinformation se généralisent de la SAE à la désinformation dialectale. Plus précisément, nous évaluons l'hypothèse selon laquelle l'entraînement sur le SAE conduit à une performance dégradée sur les entrées dialectales à travers quatre sous-questions ciblant différentes dimensions de robustesse.

Modèles de détection Nous évaluons 16 modèles couvrant trois paradigmes architecturaux (Tableau 6) : (a) Apprentissage profond traditionnel (3 modèles) — références représentant les approches pré-transformeur encore déployées dans des environnements à ressources limitées ; (b) Transformeurs encodeurs (7 modèles) — modèles à la fois monolingues (par exemple, BERT-Large (Devlin et al., 2019)) et multilingues (par exemple, XLM-RoBERTa-Large (Conneau et al., 2020)), permettant d'évaluer les effets de transfert interlingue sur la robustesse dialectale ; et (c) Décodeurs zero-shot (6 modèles) — LLMs ajustés par instructions évalués sans ajustement fin spécifique à la tâche pour évaluer la résilience dialectale sans adaptation.

p06-03.png

Tableau 5 : Métriques de qualité de D-CUBE (valeurs moyennes). Le contenu humain et celui généré par l'IA atteignent une préservation sémantique comparable ; l'IA présente une divergence de surface plus grande avec une exactitude de caractéristiques plus faible.

p06-04.png

Tableau 6 : Inventaire des modèles. †Pré-entraînement multilingue.

Régimes d'évaluation Nous concevons quatre régimes d'évaluation correspondant à nos sous-questions : (SQ1) Non vu—les modèles entraînés sur SAE sont testés sur des variantes dialectales jamais rencontrées pendant l'entraînement, mesurant la généralisation zero-shot à travers trois scénarios de contenu (humain uniquement, IA uniquement, mixte) ; (SQ2) Vu—les modèles entraînés sur des données mélangées de dialectes sont évalués sur les 50 dialectes, comparant les stratégies d'entraînement basées uniquement sur les dialectes par rapport à celles ancrées sur SAE ; (SQ3) Interdialectal—les modèles entraînés sur un seul dialecte sont testés sur les 49 autres (2 450 paires d'entraînement-test), identifiant les dialectes sources efficaces pour le transfert ; (SQ4) Architecture—les modèles ajustés finement sont comparés aux LLMs zero-shot pour identifier quel paradigme présente une plus grande résilience dialectale.

p07-01.png

Figure 3 : SQ1 : Écart de généralisation (∆ F1) de SAE aux variantes dialectales par type de contenu. Bleu plein = contenu humain ; vert hachuré = contenu IA ; orange pointillé = contenu mixte. Les valeurs négatives indiquent une dégradation sur les dialectes.

Métriques d'évaluation Nous rapportons le score F1 moyen et calculons l'écart de généralisation ∆ = F1<sub>dialect</sub> − F1<sub>SAE</sub>, où les valeurs négatives indiquent une dégradation du contenu dialectal. La configuration d'entraînement et les détails de calcul sont fournis en Annexe G.

## 6 Résultats

Nous présentons les résultats de quatre régimes d’évaluation, avec des résultats complets par dialecte dans les annexes H-K.

## 6.1 SQ1 : Généralisation aux dialectes non vus

La figure 3 présente l'écart de généralisation (∆) pour des modèles entraînés exclusivement sur SAE et évalués sur 50 variantes dialectales à travers trois scénarios de contenu.

Le contenu humain montre une dégradation cohérente sur tous les modèles (∆ = -1.4% à −3.6%), avec dEFEND présentant le plus grand écart. Le contenu généré par l'IA démontre une détection stable ou améliorée (∆ = +0,4 % à +1,9 %), suggérant que la transformation dialectale préserve des artefacts détectables. CT-BERT montre une amélioration anormale (+11.4% sur le contenu humain), probablement due à une inadéquation de domaine entre le pré-entraînement de COVID-Twitter et les articles de presse.

Constatation 1 : Le contenu dialectal écrit par des humains dégrade la détection de 1,4 à 3,6 %, tandis que le contenu généré par l’IA reste stable (+0,4 % à +1,9 %).

p07-02.png

Tableau 7: SQ2: Comparaison du régime d'entraînement. ∆<sub>best</sub> = mieux vu − non vu. †Multilingue. ▲Meilleur. ▼Pire. §Échec.

p07-03.png

Tableau 8 : SQ3 : Capacité de transfert de modèle sur 2 450 paires. †Multilingue. ▲Meilleur. ▼Pire.

## 6.2 SQ2: Impact de l'exposition au dialecte

Le tableau 7 compare trois régimes d'entraînement : SAE seulement (référence SQ1), dialecte seulement, et ancré sur SAE.

L'exposition aux dialectes corrige les échecs catastrophiques : RoBERTa passe de 87,3 % à 97,1 %. Pour les transformeurs, l'entraînement uniquement sur des dialectes permet d'atteindre ou de dépasser les performances ancrées sur le SAE, suggérant que l'inclusion du SAE n'apporte aucun bénéfice. Les modèles traditionnels montrent le contraire: les performances se dégradent sans ancrage SAE (dEFEND chute à 88,6%).

Résultat 2 : L'entraînement basé uniquement sur le dialecte suffit pour les transformeurs et permet de corriger les échecs. Les modèles traditionnels nécessitent un ancrage SAE, révélant des stratégies d'entraînement dépendantes de l'architecture.

## 6.3 SQ3 : Transfert inter-dialectal

Nous évaluons 2 450 paires dialectales uniques entraînement-test. Le tableau 8 résume la capacité de transfert du modèle; le tableau 9 identifie les meilleurs et les pires dialectes sources/cibles. La matrice complète 50×50 apparaît dans le tableau 29 de l'annexe J.

mDeBERTa atteint un transfert quasi parfait (97,2 % en moyenne, écart de 2,0 %), tandis que XLM-R échoue de manière catastrophique (39,8 % en moyenne, écart de 80,3 %). Le transfert est asymétrique: l'anglais écossais et gallois sont de mauvaises sources d'apprentissage mais des cibles faciles, ce qui suggère qu'ils contiennent des caractéristiques qui se généralisent mal mais sont facilement reconnues.

p08-01.png

Tableau 9 : SQ3 : Meilleurs/pires dialectes pour le transfert. Matrice complète dans l'Appendice J.

p08-02.png

Tableau 10: SQ4: Comparaison des architectures sur le contenu dialectal. ∆<sub>SAE</sub> = dialecte − SAE. †Multilingue. ▲Meilleur dans la catégorie. ▼Pire.

Résultat 3 : Le transfert inter-dialectal est asymétrique. mDeBERTa réalise un transfert robuste (97,2 %) ; XLM-R échoue (39,8 %). Certains dialectes se transfèrent mal mais sont des cibles faciles.

## 6.4 SQ4 : Modèle affiné vs. Zero-shot

Le tableau 10 compare des modèles ajustés avec des LLM de type zero-shot sur des ensembles de tests dialectaux identiques.

Les transformeurs ajustés obtiennent des performances robustes en dialecte (96,6 % humain, 99,4 % IA). Les LLMs zero-shot sous-performent substantiellement : même Mistral-7B (78,3 %) est à la traîne d'environ 18 points. Les modèles plus petits échouent catastrophiquement—Llama-3.2-1B atteint 0,2% F1. Les scores humains/IA uniformes pour les modèles zero-shot suggèrent qu’ils ne parviennent pas à distinguer entièrement les types de contenu.

Résultat 4 : Les transformeurs réglés finement surpassent les LLMs zero-shot de 18 à 96 points F1. Les approches zero-shot ne sont pas adaptées à une détection robuste dialectalement.

## 7 Discussion

Nos résultats révèlent des biais dialectaux systématiques dans la détection de la désinformation, avec des implications pour un déploiement équitable. Nous mettons en évidence des enseignements clés et fournissons des recommandations pour les praticiens ; une discussion approfondie et des recommandations détaillées apparaissent dans l'Appendice L.

Préjudice asymétrique entre dialectes. L'analyse du FPR/FNR par dialecte (Figure 4 ; Tableau 33 ; décomposition par modèle dans la Figure 5, Annexe M) révèle que le biais dialectal se manifeste de manière asymétrique. Dans des conditions non vues (SQ1), le contenu humain montre 33/50 dialectes sous-protégés (∆FNR = +1,4 %), le contenu IA s'inverse à 50/50 sur-marqués (∆FPR = +0,6 %), et le contenu mixte déclenche une sous-protection catastrophique (∆FNR = +5,1 %), portée par RoBERTa (+27,1 %) et XLM-R (+29,1 %). L'entraînement sensible aux dialectes (SQ2) se déplace vers le sur-marquage : le dialecte seul produit 43/50 sur-marqués (∆FPR = +4,7%), l'ancrage SAE amplifie à 50/50 (∆FPR = +11,3%), porté par dEFEND (+43,5%). Critiquement, la composition de l'entraînement inverse les communautés qui sont lésées : RoBERTa passe de la sur-signalisation sous dialecte seul à la sous-protection sous ancrage SAE. Les LLMs zero-shot (SQ4) sur-signalent les 48 dialectes (∆FPR = +8,3 %), tandis que Mistral-7B et Llama-3.2-1B manquent respectivement 99,3 % et 61,2 % de la désinformation dialectale. Cette distinction est importante pour un déploiement équitable : la sur-signalisation étouffe la parole dialectale authentique, tandis que la sous-protection laisse les communautés vulnérables.

Mécanismes linguistiques et motifs de confiance. L'analyse de 31 189 erreurs induites par le dialecte (Annexe N) révèle que le sur-signalement domine la sous-protection dans un rapport de 6,5:1 (27 020 FPs contre 4 169 FNs). Six mécanismes linguistiques entraînent des erreurs (Tableau 41), principalement la morphologie dialectale (suffixe -them, préfixe a-) créant des tokens que les modèles associent à un contenu fabriqué, ainsi que le réordonnancement syntaxique et la substitution de pronoms perturbant les indices positionnels. Les publications Twitter représentent 71,7 % des FPs malgré le fait qu'elles ne constituent que 33 % des données de test. De manière cruciale, 81,4 % des FPs et 75,5 % des FNs dépassent une confiance de >0,95 (Tableau 46), avec RoBERTa affichant une moyenne de 99,5 %, excluant les corrections de calibration et indiquant que les caractéristiques dialectales sont encodées comme des signaux discriminants de classe nécessitant des interventions architecturales ou d'entraînement.

Asymétrie de type de contenu. Les schémas divergents entre le contenu humain (dégradation) et le contenu de l'IA (stabilité) suggèrent des mécanismes de détection fondamentalement différents. La détection de la désinformation écrite par des humains repose sur des indices stylistiques perturbés par la transformation dialectale, tandis que la détection de l'IA exploite des artefacts préservés à travers les variétés linguistiques. Cette asymétrie implique que, à mesure que la désinformation générée par l'IA se propage, le biais dialectal pourrait paradoxalement diminuer, mais le contenu écrit par des humains provenant de communautés dialectales restera sous-protégé.

Avantage multilingue. Les modèles avec pré-entraînement multilingue (mDeBERTa, mBERT) surpassent systématiquement leurs homologues monolingues en termes de robustesse face aux dialectes, malgré l'absence de dialectes anglais dans leurs données d'entraînement. Cela suggère que l'exposition à la diversité typologique pendant le pré-entraînement induit des représentations robustes à la variation intralingue, une découverte avec des implications pour le TAL à faibles ressources plus largement.

Le paradoxe de l'ancrage SAE. Contrairement à l'intuition, l'inclusion de SAE dans les données d'entraînement n'apporte aucun bénéfice pour les transformeurs et nuit activement aux modèles traditionnels. Nous émettons l'hypothèse que la surreprésentation SAE induit l'effondrement des caractéristiques vers des motifs standard, dégradant la généralisation dialectale. Les praticiens devraient donner la priorité aux corpus dialectaux diversifiés sans ancrage SAE.

Fragilité en zero-shot. Les échecs catastrophiques des LLMs zero-shot (0.2–78.3% F1) soulignent que les modèles ajustés par instructions ne peuvent pas généraliser de manière fiable aux entrées dialectales sans adaptation spécifique à la tâche. Les taux d'abstention élevés (jusqu'à 98%) suggèrent que ces modèles perçoivent le texte dialectal comme hors distribution, ce qui soulève des préoccupations pour les pipelines de modération de contenu servant des communautés diverses.

Robustesse à la stratégie d'invite. L'évaluation de quatre variantes de prompt (original, simplifié, chaîne de pensée, basé sur les rôles) et de quatre conditions ICL (0/2/5-shot avec SAE et exemples appariés aux dialectes) sur trois modèles et cinq dialectes (Annexe O) confirme que la fragilité zero-shot est structurelle, et non dépendante du prompt. Le meilleur prompt n'atteint que 65,0 % de F1 pour le dialecte (∆ = -10,7), avec ∆ allant jusqu'à −74,4 pour le prompting basé sur les rôles. Les exemples few-shot de SAE réduisent l'écart de Llama-3.2-3B de ∆ = -63,0 à −18,8, mais les exemples adaptés au dialecte utilisant un contenu source identique l'élargissent (∆ = -57,3), révélant que le déficit de compréhension s'étend aux exemples en contexte eux-mêmes. Même la meilleure configuration se situe à plus de 30 points F1 en dessous des transformeurs ajustés finement.

Recommandations pour les praticiens. Nos résultats donnent lieu à cinq recommandations concrètes (détaillées dans l'annexe L) : (R1) Préférer les encodeurs multilingues : mDeBERTa et mBERT atteignent systématiquement une robustesse dialectale supérieure, avec mDeBERTa maintenant une moyenne de 97,2 % de F1 sur 2 450 paires de transfert (§6.3) ; (R2) Adopter un ajustement fin diversifié en dialecte sans ancrage SAE, ce qui permet de récupérer les échecs catastrophiques (par exemple, RoBERTa : 87,3 % → 97,1 %) tout en évitant l'effondrement des caractéristiques vers les motifs standard (§6.2) ; (R3) Effectuer un audit dialectal pré-déploiement à travers les familles de dialectes en utilisant notre banc d'essai D-CUBE et les scripts d'évaluation publiés, en établissant des seuils minimaux par famille de dialectes plutôt que de s'appuyer sur des métriques agrégées ; (R4) Éviter les LLM zero-shot pour la modération de contenu, compte tenu des écarts de performance de 18 à 97 points de F1 et des taux d'abstention allant jusqu'à 98 % sur les entrées dialectales (§6.4) ; et (R5) Surveiller longitudinalement la performance dialectale, car le réentraînement sur des données dominées par le SAE peut réintroduire des biais que le benchmarking dialectal continu peut détecter.

## 8 Conclusion

Nous avons introduit DIA-HARM, un benchmark comprenant trois composantes: D-CUBE, un corpus de 195 000 échantillons couvrant 50 dialectes anglais; D-PURIFY, un pipeline de validation de la qualité; et un cadre d'évaluation couvrant quatre régimes expérimentaux (SQ1-SQ4). Nous avons évalué 16 modèles de détection dans ces régimes, aboutissant à quatre conclusions clés : (1) le contenu humain se dégrade de 1,4 à 3,6 % tandis que l'IA reste stable ; (2) l'entraînement sur les dialectes uniquement corrige les défaillances catastrophiques ; (3) le transfert croisé des dialectes est asymétrique ; (4) les modèles ajustés finement surpassent les LLMs zero-shot de 18 à 97 points de score F1. Ces résultats révèlent des désavantages systématiques pour les communautés non-SAE. Nous recommandons des architectures multilingues, un entraînement diversifié en dialectes et une évaluation rigoureuse des dialectes avant le déploiement.

## Limites

Notre étude présente plusieurs limites qui orientent les futures pistes de recherche.

Portée de la transformation dialectale. Nos transformations dialectales via Multi-VALUE sont des approximations à base de règles fondées sur eWAVE—un atlas linguistique évalué par des pairs couvrant 235 caractéristiques à travers 12 catégories grammaticales avec >95% d'acceptabilité par les locuteurs natifs (Ziems et al., 2023). Bien que cela établisse un cadre contrôlé qui isole les effets morphosyntaxiques des facteurs confondants—sujet, domaine, style de l'auteur—il ne peut pas capturer pleinement la variation pragmatique, de niveau discours, ou sociolinguistique plus large. Nous présentons nos résultats comme une limite inférieure : si les détecteurs échouent sur la variation morphosyntaxique contrôlée, ils se dégraderont probablement davantage sur le texte dialectal naturel — où la variation pragmatique, lexicale, et au niveau du discours complique le défi. Les travaux futurs devraient (a) valider les transformations Multi-VALUE par rapport aux corpus dialectaux naturels, et (b) développer des approches de transformation dialectale basées sur LLM en utilisant des techniques avancées telles que Chain-of-Interactions (Lucas et al., 2025) et LLM-as-a-judge (Gu et al., 2024) qui capturent la variation, valident la qualité dialectale, les caractéristiques et les modifications au-delà de la morphosyntaxe basée sur des règles.

Nous notons qu'aucun jeu de données existant ne contient de désinformation rédigée par des humains et écrite nativement dans des dialectes non-SAE ; la construction d'une telle ressource, par le biais d'une collecte de données en partenariat avec des communautés sur 3 à 5 dialectes à fort impact (par exemple, l'AAVE, le Singlish, l'anglais nigérian), est une priorité pour les travaux futurs et permettrait une validation directe du fait que les écarts de performance observés sur les transformations synthétiques persistent sur la désinformation dialectale naturellement présente.

Outillage d'évaluation. D-PURIFY s'appuie sur des métriques entraînées sur SAE—BERTScore, BARTScore, AlignScore—qui peuvent coder les normes SAE, traitant les écarts dialectaux subtils comme des erreurs plutôt que comme des variations valides (Appendice F). Cela peut également biaiser la représentation contre les dialectes à taux de passage inférieur – par exemple, l’anglais chicano à 71,4 % – potentiellement sous-représentant certaines communautés. Les travaux futurs devraient développer des outils d'évaluation sensibles aux dialectes—y compris des métriques sensibles aux dialectes et des approches LLM-as-Judge—qui évaluent la qualité sans pénaliser les caractéristiques dialectales authentiques.

Portée et généralisabilité. Notre évaluation cible les dialectes anglais et la détection de la désinformation. Bien que notre couverture—50 dialectes couvrant cinq régions géographiques—soit sans précédent dans ce domaine, l'étude de la généralisation à d'autres langues s'impose. Les travaux futurs devraient étendre ce cadre à d'autres langues – par exemple, le français, l'arabe, les variétés espagnoles – et à d'autres domaines de contenu nuisible tels que le jailbreaking, l'injection de prompt et la génération de code adverse, où la variation dialectale peut également exposer des vulnérabilités.

p10-01.png

Figure 4 : Dommages asymétriques à travers les régimes d'évaluation. ∆FPR (vert, sur-signalement) et ∆FNR (rouge, sous-protection) par rapport à la référence SAE. Les grands points montrent les moyennes inter-modèles ; les petits points montrent les modèles individuels. Les régions ombrées montrent les IC à 95 % sur 50 dialectes. Répartition par modèle dans la Figure 5.

Évaluation zero-shot. L'évaluation zero-shot a utilisé un seul modèle de prompt ; les performances peuvent varier avec des stratégies alternatives ou un apprentissage en contexte few-shot. Cependant, les motifs observés – des taux d'abstention élevés (58–98%) et des échecs catastrophiques dans les modèles plus petits – reflètent des limitations fondamentales de suivi des instructions sur les entrées dialectales plutôt que la sensibilité au prompt seule. Les travaux futurs devraient explorer l'apprentissage en contexte few-shot, l'optimisation des prompts et la génération de dialectes pilotée par LLM pour caractériser davantage ces modes d'échec.

## Déclaration éthique

Utilisation prévue et abus potentiel. Cette recherche vise à améliorer l’équité de la détection de la désinformation au sein des communautés linguistiques. Bien que D-CUBE soit conçu pour évaluer et améliorer la robustesse des détecteurs, nous reconnaissons les abus potentiels: les adversaires pourraient exploiter les vulnérabilités identifiées pour fabriquer de la désinformation spécifique au dialecte qui échappe à la détection. Pour atténuer ce risque, nous publions le benchmark DIA-HARM, y compris le corpus D-CUBE, les outils de validation D-PURIFY, ainsi que le code d'évaluation et les points de contrôle du modèle, mais nous ne publions pas le pipeline de génération adversaire. Nous encourageons les chercheurs à utiliser ces ressources uniquement à des fins défensives.

Impact communautaire. Nos résultats révèlent que les systèmes de détection actuels peuvent systématiquement désavantager les locuteurs de variétés anglaises non standard, ce qui peut entraîner une plus grande exposition à la désinformation non détectée ou, inversement, des taux de faux positifs plus élevés qui signalent de manière disproportionnée le contenu dialectal légitime comme suspect. De tels effets peuvent s'avérer catastrophiques dans les environnements à ressources limitées et parmi les populations marginales qui portent un fardeau disproportionné de propagation de la désinformation (mau; Lucas et al., 2024b). Nous espérons que ce travail motive le développement de systèmes de TALN plus équitables et encourage les praticiens à mener des audits dialectaux avant le déploiement.

Considérations sur les données. D-CUBE est dérivé d’ensembles de données de désinformation existants accessibles au public (GossipCop, PolitiFact, CoAID) transformés à l’aide du cadre open source Multi-VALUE. Aucune information personnellement identifiable n'est collectée ou générée. Les transformations dialectales sont des approximations à base de règles qui n'impliquent pas de sujets humains. Nous reconnaissons que la modélisation computationnelle des dialectes risque de renforcer les stéréotypes linguistiques; notre inventaire de caractéristiques provient d'une recherche linguistique évaluée par des pairs (eWAVE) afin de minimiser cette préoccupation.

Implications plus larges. La désinformation cible de manière disproportionnée les communautés marginalisées qui parlent souvent des variétés linguistiques non standard. En quantifiant les disparités de détection dialectale, nous visons à éclairer les discussions politiques sur l’équité de la modération du contenu et à encourager les fournisseurs de plateformes à auditer leurs systèmes en fonction de la démographie linguistique.

## Remerciements

Ce travail a été soutenu en partie par les subventions NSF américaines #2114824 et #2438810. Certains résultats expérimentaux ont été obtenus en utilisant des ressources informatiques fournies par CloudBank, soutenues par la subvention U.S. NAIRR #240336.

ÉNONCÉ DE DISTRIBUTION A. Approuvé pour diffusion publique. La distribution est illimitée. Ce matériel est basé sur des travaux soutenus par le Département de l'Armée de l'Air en vertu du contrat de l'Armée de l'Air No. FA8702-15-D-0001 ou FA8702-25-D-B002. Toute opinion, conclusion ou recommandation exprimée dans ce matériel est celle de l'auteur (des auteurs) et ne reflète pas nécessairement les vues du Département de l'Air Force. © 2025 Massachusetts Institute of Technology. Livré au gouvernement des États-Unis avec droits illimités, tels que définis dans la partie DFARS 252.227-7013 ou 7014 (février 2014). Nonobstant toute mention de droit d'auteur, les droits du gouvernement des États-Unis sur ce travail sont définis par le DFARS 252.227-7013 ou le DFARS 252.227-7014 comme détaillé ci-dessus. L'utilisation de ce travail autre que celle expressément autorisée par le gouvernement des États-Unis peut violer les droits d'auteur qui existent dans ce travail.

## Notes

1 https://jsl5710.github.io/dia-harm

2 https://docs.python.org/3/library/difflib.html

## Références

Abdullah Marish Ali, Fuad A Ghaleb, Bander Ali Saleh Al-Rimy, Fawaz Jaber Alsolami, and Asif Irshad Khan. 2022. Deep ensemble fake news detection model using sequential deep learning technique. Sensors, 22(18):6970.

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. 2018. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2890–2896, Brussels, Belgium. Association for Computational Linguistics.

Nida Aslam, Irfan Ullah Khan, Farah Salem Alotaibi, Lama Abdulaziz Aldaej, and Asma Khaled Aldubaikil. 2021. Fake detect: A deep learning ensemble model for fake news detection. Complexity, 2021:1–8.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Su Lin Blodgett and Jacob Eisenstein. 2016. Demographic dialectal variation in social media: A case study of African-American English. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1119–1130, Austin, Texas. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. Preprint, arXiv:2006.00885.

Limeng Cui, Haeseung Seo, Maryam Tabar, Fenglong Ma, Suhang Wang, and Dongwon Lee. 2020. DETERRENT: Knowledge guided graph attention network for detecting healthcare misinformation. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 492–502, New York, NY, USA. Association for Computing Machinery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal, Orevaoghene Ahia, Aarohi Srivastava, Kabir Ahuja, David Chiang, Yulia Tsvetkov, and Antonios Anastasopoulos. 2024. DIALECTBENCH: An NLP benchmark for dialects, varieties, and closely-related languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14412–14454, Bangkok, Thailand. Association for Computational Linguistics.

Jiawei Gu, Xuhui Jiang, Zhichao Shi, Hexiang Tan, Xuehao Zhai, Chengjin Xu, Wei Li, Yinghan Shen, Shengjie Ma, Honghao Liu, and 1 others. 2024. A survey on llm-as-a-judge. The Innovation.

Benjamin D. Horne, Jeppe Nørregaard, and Sibel Adalı. 2019. Robust fake news detection over time and attack. ACM Transactions on Intelligent Systems and Technology, 11(1).

Nirosh Jayakody, Azeem Mohammad, and Malka N Halgamuge. 2022. Fake news detection using a decentralized deep learning model and federated learning. In IECON 2022 – 48th Annual Conference of the IEEE Industrial Electronics Society, pages 1–6. IEEE.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. 2020. Is BERT really robust? a strong baseline for natural language attack on text classification and entailment. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 34, pages 8018–8025. Association for the Advancement of Artificial Intelligence.

Aditya Joshi, Raj Dabre, Diptesh Kanojia, Zhuang Li, Haolan Zhan, Gholamreza Haffari, and Doris Dippold. 2025. Natural language processing for dialects of a language: A survey. ACM Computing Surveys, 57(6):1–37.

Anjali Kantharuban, Ivan Vulić, and Anna Korhonen. 2023. Quantifying the dialect gap and its correlates across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 7226–7245, Singapore. Association for Computational Linguistics.

Vijay Keswani and L Elisa Celis. 2021. Dialect diversity in text summarization on twitter. In Proceedings of the web conference 2021, pages 3802–3814.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret, editors. 2020a. eWAVE.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret. 2020b. eWAVE: The electronic world atlas of varieties of English. In The Handbook of English Linguistics, pages 613–635. John Wiley & Sons.

Yichuan Li, Bohan Jiang, Kai Shu, and Huan Liu. 2020. Mm-covid: A multilingual and multimodal data repository for combating covid-19 disinformation. Preprint, arXiv:2011.04088.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Hanmeng Liu, Ruoxi Ning, Zhiyang Teng, Jian Liu, Qiji Zhou, and Yue Zhang. 2023. Evaluating the logical reasoning ability of ChatGPT and GPT-4. arXiv preprint arXiv:2304.03439.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint arXiv:1907.11692.

Jason Lucas, John Chen, Ali Al-Lawati, Mahjabin Nahar, and Mahnoosh Mehrabani. 2025. Chain-of-interactions: Multi-step iterative ICL framework for abstractive task-oriented dialogue summarization of conversational AI interactions. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 3560–3599, Suzhou, China. Association for Computational Linguistics.

Jason Lucas, Adaku Uchendu, Michiharu Yamashita, Jooyoung Lee, Shaurya Rohatgi, and Dongwon Lee. 2023. Fighting fire with fire: The dual role of LLMs in crafting and detecting elusive disinformation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14279–14305, Singapore. Association for Computational Linguistics.

Jason S. Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024a. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jason S Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024b. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jing Ma, Wei Gao, and Kam-Fai Wong. 2017. Detect rumors in microblog posts using propagation structure via kernel learning. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 708–717, Vancouver, Canada. Association for Computational Linguistics.

Barani Maung Maung, Keegan McBride, Jason S. Lucas, Maryam Tabar, and Dongwon Lee. 2024. Generative ai disproportionately harms long tail users. Computer, 57(11):82–85.

Joel Mire, Zubin Trivadi Aysola, Daniel Chechelnitsky, Nicholas Deas, Chrysoula Zerva, and Maarten Sap. 2025. Rejected dialects: Biases against african american language in reward models. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 7468–7487.

Van-Hoang Nguyen, Kazunari Sugiyama, Preslav Nakov, and Min-Yen Kan. 2020. FANG: Leveraging social context for fake news detection using graph representation. In Proceedings of the 29th ACM International Conference on Information & Knowledge Management, CIKM '20, pages 1165–1174, New York, NY, USA. Association for Computing Machinery.

Ebuka Okpala, Long Cheng, Nicodemus Mbwambo, and Feng Luo. 2022. Aaebert: Debiasing bert-based hate speech detection models via adversarial learning. In 2022 21st IEEE International Conference on Machine Learning and Applications (ICMLA), pages 1606–1612. IEEE.

Aidan Peppin, Julia Kreutzer, Alice Schoenauer Sebag, Kelly Marchisio, Beyza Ermis, John Dang, Samuel Cahyawijaya, Shivalika Singh, Seraphina GoldfarbTarrant, Viraat Aryabumi, and 1 others. 2025. The multilingual divide and its impact on global ai safety. arXiv preprint arXiv:2505.21344.

Matúš Pikuliak, Ivan Srba, Robert Moro, Timo Hromadka, Timotej Smoleň, Martin Melišek, Ivan Vykopal, Jakub Simko, Juraj Podroužek, and Maria Bielikova. 2023. Multilingual previously fact-checked claim retrieval. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 16477–16500, Singapore. Association for Computational Linguistics.

Chengwei Qin, Aston Zhang, Zhuosheng Zhang, Jiaao Chen, Michihiro Yasunaga, and Diyi Yang. 2023. Is ChatGPT a general-purpose natural language processing task solver? arXiv preprint arXiv:2302.06476.

Maarten Sap, Dallas Card, Saadia Gabriel, Yejin Choi, and Noah A. Smith. 2019. The risk of racial bias in hate speech detection. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1668–1678, Florence, Italy. Association for Computational Linguistics.

Kevin Scannell. 2020. Universal Dependencies for Manx Gaelic. In Proceedings of the Fourth Workshop on Universal Dependencies (UDW 2020), pages 152–157, Barcelona, Spain (Online). Association for Computational Linguistics.

Qiang Sheng, Juan Cao, H. Russell Bernard, Kai Shu, Jintao Li, and Huan Liu. 2022. Characterizing multi-domain false news and underlying user effects on Chinese Weibo. Information Processing & Management, 59(4):102959.

Kai Shu, Limeng Cui, Suhang Wang, Dongwon Lee, and Huan Liu. 2019. dEFEND: Explainable fake news detection. In Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '19, pages 395–405, New York, NY, USA. Association for Computing Machinery.

Kai Shu, Deepak Mahudeswaran, Suhang Wang, Dongwon Lee, and Huan Liu. 2020. Fakenewsnet: A data repository with news content, social context, and spatiotemporal information for studying fake news on social media. Big Data, 8(3):171–188.

Cagri Toraman, Oguzhan Ozcelik, Furkan Sahinuc, and Fazli Can. 2024. MiDe22: An annotated multi-event tweet dataset for misinformation detection. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11283–11295, Torino, Italia. ELRA and ICCL.

Bibek Upadhayay and Vahid Behzadan. 2022. Hybrid deep learning model for fake news detection in social networks (student abstract). In Proceedings of the AAAI Conference on Artificial Intelligence, volume 36, pages 13067–13068.

William Yang Wang. 2017. "liar, liar pants on fire": A new benchmark dataset for fake news detection. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 422–426, Vancouver, Canada. Association for Computational Linguistics.

Weizhe Yuan, Graham Neubig, and Pengfei Liu. 2021. BARTscore: Evaluating generated text as text generation. In Advances in Neural Information Processing Systems, volume 34, pages 27263–27277. Curran Associates, Inc.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending against neural fake news. In Advances in Neural Information Processing Systems, volume 32.

Yuheng Zha, Yichi Yang, Ruichen Li, and Zhiting Hu. 2023. AlignScore: Evaluating factual consistency with a unified alignment function. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 11328–11348, Toronto, Canada. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTscore: Evaluating text generation with BERT. In International Conference on Learning Representations.

Jiawei Zhou, Yixuan Zhang, Qianni Luo, Andrea G Parker, and Munmun De Choudhury. 2023. Synthetic lies: Understanding AI-generated misinformation and evaluating algorithmic and human solutions. In Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems, CHI '23, New York, NY, USA. Association for Computing Machinery.

Runtao Zhou, Guangya Wan, Saadia Gabriel, Sheng Li, Alexander J Gates, Maarten Sap, and Thomas Hartvigsen. 2025. Disparities in llm reasoning accuracy and explanations: A case study on african american english. arXiv preprint arXiv:2503.04099.

Caleb Ziems, Jiaao Chen, Camille Harris, Jessica Anderson, and Diyi Yang. 2022. VALUE: Understanding dialect disparity in NLU. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3701–3720, Dublin, Ireland. Association for Computational Linguistics.

Caleb Ziems, William Held, Jingfeng Yang, Jwala Dhamala, Rahul Gupta, and Diyi Yang. 2023. Multi-VALUE: A framework for cross-dialectal English NLP. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 744–768, Toronto, Canada. Association for Computational Linguistics.

## Des métriques de qualité et des seuils

Nous évaluons la qualité de la transformation de dialecte à l'aide de métriques d'évaluation automatique standard et d'une nouvelle mesure d'exactitude des caractéristiques. Le tableau 11 fournit des descriptions détaillées de chaque métrique et de son interprétation pour l'évaluation de la transformation dialectale.

Calcul de l'exactitude des caractéristiques. Feature Accuracy combine LLM-as-a-Judge avec une récupération directe à partir de la base de données statique eWAVE. Le pipeline fonctionne comme suit : (1) le LLM identifie tous les changements entre le texte original et le texte transformé ; (2) le LLM valide chaque changement par rapport aux 235 caractéristiques eWAVE ; (3) le LLM vérifie l'adéquation dialectale en utilisant les cotes d'attestation A/B/C/D d'eWAVE ; (4) le LLM signale les erreurs sémantiques. Nous calculons deux mesures d'exactitude :

p14-01.png

p14-02.png

où eWAVE Accuracy mesure si les caractéristiques identifiées existent dans n'importe quel dialecte, et Dialect Accuracy mesure si les caractéristiques sont correctes pour le dialecte cible spécifiquement.

Cotes d'attestation eWAVE. Les notations A/B/C/D d'eWAVE indiquent à quel point une caractéristique est caractéristique d'un dialecte spécifique :

Seuils de filtrage. Le tableau 13 présente les seuils de filtrage complets avec justification et taux de réussite.

## B Inventaire des dialectes

D-CUBE couvre 50 dialectes anglais dérivés de l'Atlas mondial électronique des variétés de l'anglais (eWAVE). Le tableau 14 présente l'inventaire complet organisé par région géographique.

## C Caractéristiques linguistiques Multi-VALUE

Multi-VALUE implémente 189 règles de transformation morphosyntaxiques organisées à travers 12 catégories grammaticales dérivées de eWAVE. Le tableau 15 résume les catégories et les caractéristiques représentatives.

## D Métriques de qualité par dialecte

Le tableau 16 présente les taux de passage complets pour les 50 dialectes après le filtrage D-PURIFY.

Les tableaux 17 et 18 présentent les mesures de qualité complètes par dialecte pour le contenu écrit par des humains et le contenu généré par l’IA, respectivement.

## E D-PURIFY Exemples de validation

Nous fournissons des exemples démontrant que le filtrage D-PURIFY identifie correctement la qualité de transformation à travers le spectre DiffLib. Ces exemples de l'anglais de Terre-Neuve illustrent comment les métriques automatiques capturent une variation dialectale significative.

## E.1 DiffLib = 1.0 (Aucune Transformation)

Lorsque DiffLib est égal à 1.0, le texte est complètement inchangé — aucune caractéristique dialectale n'a été appliquée. D-PURIFY filtre correctement ces échantillons car ils ne fournissent aucune variation dialectale pour l'évaluation.

p15-01.png

Tableau 11 : Descriptions et interprétations des métriques de qualité pour l'évaluation de la transformation dialectale.

p15-02.png

Tableau 12 : évaluations d'attestation eWAVE et leur interprétation pour le calcul de l'exactitude des caractéristiques.

p15-03.png

Tableau 19 : Exemples où aucune transformation de dialecte n'a eu lieu (DiffLib = 1.0). Ces échantillons sont correctement filtrés par D-PURIFY.

## E.2 DiffLib ≈ 0.5-0.7 (transformation modérée)

Les scores DiffLib modérés indiquent des transformations équilibrées qui introduisent des caractéristiques dialectales tout en préservant la structure et la signification globales.

p15-04.png

Tableau 20: Transformations modérées (DiffLib 0.5–0.7) montrant une application équilibrée des caractéristiques dialectales.

## E.3 DiffLib < 0.3 (Transformation étendue)

Les faibles scores DiffLib indiquent une restructuration morphosyntaxique substantielle. Bien que ceux-ci préservent le contenu sémantique, les changements de surface étendus peuvent remettre en question les métriques d'évaluation entraînées sur SAE.

p15-05.png

Tableau 21: Transformations étendues (DiffLib < 0.3) avec restructuration morphosyntaxique substantielle.

## E.4 Caractéristiques de dialecte observées

Le tableau 22 résume les caractéristiques de l'anglais de Terre-Neuve documentées par eWAVE et observées dans les exemples transformés, ce qui démontre que Multi-VALUE applique des modèles linguistiques authentiques.

p16-01.png

Tableau 13 : Seuils de filtrage de D-PURIFY avec taux de passage et perte d'échantillons cumulée. Les seuils indulgents préservent la diversité dialectale.

p16-02.png

Tableau 22 : Caractéristiques de l'anglais de Terre-Neuve documentées par eWAVE observées dans des échantillons transformés, validant l'authenticité linguistique de Multi-VALUE.

Ces exemples démontrent que les mesures automatiques de D-PURIFY distinguent efficacement (1) les échantillons inchangés nécessitant un filtrage, (2) les transformations modérées avec une application équilibrée des fonctionnalités et (3) les transformations étendues qui préservent le sens malgré des changements de surface substantiels. Les caractéristiques observées s'alignent sur la documentation eWAVE, confirmant la validité linguistique de Multi-VALUE.

## F Étude de cas : Tendances de filtrage des dialectes adjacents à la SAE

Nous observons une tendance contre-intuitive dans les taux de réussite de D-PURIFY: les dialectes qui sont linguistiquement plus proches de l'anglais américain standard présentent des taux de réussite plus faibles que les variétés plus éloignées. Cette section examine ce phénomène en utilisant l'anglais chicano et l'anglais du sud-est de l'Angleterre comme études de cas.

## F.1 Le paradoxe de la SAE-adjacence

Le tableau 23 compare les taux de passage entre les groupes de dialectes adjacents à la SAE et les groupes de dialectes éloignés de la SAE.

p16-03.png

Tableau 23 : Taux de réussite moyen D-PURIFY selon la proximité dialectale avec la SAE Les dialectes adjacents à la SAE affichent des taux de réussite systématiquement plus faibles.

## F.2 Hypothèse : Déviations subtiles comme « erreurs »

Nous émettons l'hypothèse que les métriques d'évaluation entraînées sur SAE interprètent les déviations morphosyntaxiques subtiles comme des erreurs plutôt que comme des caractéristiques dialectales. Considérons les transformations suivantes:

## Anglais chicano (Taux de réussite : 71,4 %)

Original: "The vaccine has been proven safe and effective in clinical trials."

Transformed: "The vaccine has been proven safe and effective in clinical trials, you know."

Caractéristique : Insertion de marqueur de discours ("you know")

Problème : Changement de surface minimal ; les mesures peuvent signaler l'échantillon comme quasi-doublon

## Anglais du Sud-Est de l'Angleterre (Taux de réussite : 72,7 %)

Original: "Scientists say the new variant spreads more quickly than previous strains."

Transformed: "Scientists say the new variant spreads more quick than previous strains."

Caractéristique: Adjectif pour adverbe ("quick" pour "quickly")

Problème : Changement de mot unique pénalisé comme erreur grammaticale par les métriques SAE

## L'anglais de Hong Kong (Taux de réussite : 99,5 %)

Original: "The government announced new restrictions yesterday."

Transformed: "The government have announced new restrictions yesterday one."

Caractéristique : variation d'accord sujet-verbe + particule finale de phrase

Problème : Clairement distinct ; les métriques reconnaissent comme variation valide

## F.3 Données probantes tirées des distributions métriques

L'anglais chicano se rapproche de 1,0 sur DiffLib (changement minimal), déclenchant le filtre de limite supérieure (DiffLib ≤ 0,99), tandis que l'anglais de Hong Kong présente une divergence de surface plus grande qui passe le filtrage. Cette tendance suggère que les dialectes adjacents au SAE avec des caractéristiques subtiles sont filtrés de manière disproportionnée en raison de la détection de quasi-doublons plutôt que de problèmes de qualité.

## F.4 Implications pour l'évaluation de la robustesse dialectale

Cette analyse révèle une tension fondamentale dans la construction du corpus dialectal :

1. Les mesures entraînées sur SAE codent des normes grammaticales SAE, traitant les écarts comme des erreurs plutôt que comme des variations valides.

2. Les dialectes adjacents au SAE sont disproportionnellement touchés car leurs caractéristiques subtiles sont interprétées comme du bruit ou des erreurs.

3. Un filtrage strict créerait des bancs d'essai biaisés par rapport à la SAE en excluant systématiquement les variétés les plus proches de la SAE.

Nos seuils indulgents préservent le spectre complet de la variation dialectale, permettant l'évaluation de la robustesse du détecteur à travers les variétés proches et éloignées du SAE. Ce choix de conception est lui-même une contribution méthodologique: les futurs benchmarks dialectaux devraient tenir compte du biais métrique lors de la définition des seuils de qualité.

## F.5 Analyse de la couverture des caractéristiques

Le tableau 24 présente les taux de détection des caractéristiques dans l'ensemble de données.

p17-01.png

Tableau 24 : Taux de détection des caractéristiques avant et après le filtrage D-PURIFY. La rétention améliore légèrement la couverture des caractéristiques, indiquant que les échantillons filtrés présentaient moins de caractéristiques dialectales valides.

Cette étude de cas démontre que les taux de réussite de D-PURIFY reflètent le biais métrique plutôt que la qualité de la transformation, soutenant notre décision d'adopter des seuils indulgents qui préservent la diversité dialectale sur l'ensemble du spectre de distance SAE.

## G Détails de la mise en œuvre

Cette annexe fournit des configurations d'entraînement, des ressources de calcul et des hyperparamètres pour la reproductibilité.

Partitions des données. Nous utilisons une division stratifiée dans toutes les expériences, en stratifiant par étiquette, type de contenu (humain/IA) et ensemble de données source. Les partitions d'entraînement/validation/test suivent un ratio de 80/10/10, avec des UUID d'échantillons de test identiques utilisés à travers les évaluations de référence et dialectales de SAE pour assurer une comparaison équitable.

Configuration d'ajustement fin. Tous les encodeurs transformeurs sont ajustés finement en utilisant l'optimiseur AdamW avec un taux d'apprentissage de 2 × 10⁻⁵, une taille de lot de 16, et un arrêt précoce avec une patience de 3 époques basée sur le F1 de validation. La longueur maximale de séquence est fixée à 512 tokens. Les modèles traditionnels d'apprentissage profond (BiGRU, TextCNN, dEFEND) utilisent leurs hyperparamètres publiés originaux avec un taux d'apprentissage de 1 × 10⁻³.

Incitation zero-shot. Pour l'évaluation en zero-shot, nous utilisons le modèle de prompt suivant :

p17-02.png

La température est réglée à 0 pour les sorties déterministes. Les modèles renvoyant des réponses en dehors de {"real", "fake"} sont marqués comme abstentions et exclus du calcul de la F1 mais comptés pour l'analyse du taux d'abstention.

## Régimes d'évaluation.

SQ1 (non vu) : entraîner sur SAE, tester sur la référence SAE et 50 variantes dialectales. Trois scénarios : Humain uniquement, IA uniquement, Humain+IA (Les deux).

SQ2 (Vu) : Deux variantes—Dialecte uniquement : échantillonner un dialecte × un type de contenu par UUID à partir des colonnes transformées ; SAE+Dialecte : échantillonner à partir de toutes les colonnes, y compris SAE.

SQ3 (Cross-dialectal): Entraînement sur un seul dialecte, test sur 49 autres. Total : 2 450 paires entraînement-test par modèle (50 × 49).

SQ4 (Architecture) : Comparer les transformeurs finement ajustés, les réseaux de neurones traditionnels finement ajustés et les décodeurs zero-shot sur des ensembles de test identiques.

Ressources de calcul. Les expériences ont été menées sur des GPU NVIDIA A100 80GB. L'ajustement fin de chaque encodeur transformeur nécessite environ 2–4 heures par scénario d'entraînement. L'évaluation zero-shot des 50 dialectes nécessite environ 8–12 heures par modèle selon la vitesse d'inférence. Le pipeline expérimental complet, y compris toutes les évaluations SQ1-SQ4 sur 16 modèles, a nécessité environ 1 200 heures GPU.

## H SQ1: Résultats complets par dialecte

Les tableaux 25, 26 et 27 présentent les scores F1 pour les 50 dialectes dans les trois scénarios de contenu (humain, IA, les deux), organisés par région géographique. Les modèles sont entraînés exclusivement sur le contenu SAE et évalués sur des variantes dialectales jamais rencontrées lors de l'entraînement.

## I SQ2: Analyse du régime d'entraînement

Le tableau 28 fournit des résultats détaillés par dialecte comparant les trois régimes d'entraînement dans les 50 dialectes pour un sous-ensemble représentatif de modèles.

p18-01.png

Tableau 28 : SQ2 : Impact du régime d'entraînement par catégorie de modèle. Les valeurs montrent la moyenne F1 (%) sur 50 dialectes avec l'écart-type entre parenthèses.

†Pré-entraînement multilingue. § Défaillance catastrophique (moyenne F1 < 90 %). Écart-type calculé sur 50 dialectes.

## Observations clés.

Récupération du transformeur : RoBERTa-Large passe de 87,3 % (Non vu) à 97,1 % (Dia-Seul), démontrant que les échecs catastrophiques peuvent être atténués grâce aux données d'entraînement dialectales.

Échec persistant de XLM-R : XLM-RoBERTa échoue dans tous les régimes (max 85,4 %), suggérant une sensibilité architecturale fondamentale à la variation dialectale qui ne peut être résolue par l'entraînement seul.

Dégradation de l'apprentissage profond traditionnel : BiGRU, TextCNN et dEFEND montrent des baisses de performance de 4 à 7 % lorsqu'ils sont entraînés sans ancrage SAE, ce qui indique que ces architectures bénéficient de l'anglais standard comme signal de régularisation.

Robustesse multilingue : mDeBERTa et mBERT maintiennent des performances constantes (±0,2 %) dans tous les régimes, suggérant que le pré-entraînement multilingue fournit une résilience dialectale inhérente.

## J SQ3 : Matrice de transfert inter-dialectal

## J.1 Matrice de transfert complète 50×50

Le tableau 29 présente la matrice de transfert interdialectale complète montrant les scores F1 lors de l'entraînement sur un dialecte (lignes) et du test sur un autre (colonnes). Cette matrice représente 2 450 couples train-test uniques évalués à l'aide de mDeBERTa.

p19-01.png

Tableau 14 : Inventaire complet des 50 dialectes anglais dans D-CUBE à partir de la transformation Multi-VALUE (Ziems et al., 2023) organisé par région géographique. # Feat. = nombre de caractéristiques implémentées ; % Feat. = proportion des caractéristiques du dialecte cataloguées dans eWAVE implémentées ; # Val. = nombre de caractéristiques validées ; % Val. = proportion validée ; # Total = échantillons après prétraitement ; # Pass = échantillons passant les seuils de qualité ; % Pass = taux de réussite. Seuils de qualité : BERTScore > 0,50, BARTScore ≥ -7,5, METEOR ≥ 0,40, ROUGE-L ∈ (0,01, 1,0), DiffLib ∈ [0,01, 0,99], BLEU > 0,01. Tous les dialectes atteignent une implémentation des caractéristiques ≥80 % et une validation >51 %.

p20-01.png

Tableau 15 : Catégories grammaticales Multi-VALUE et caractéristiques représentatives dérivées de eWAVE.

p20-02.png

Tableau 16 : Taux de réussite complets de D-PURIFY pour les 50 dialectes, triés par taux de réussite. Les dialectes adjacents au SAE se regroupent en bas, suggérant un biais métrique contre les écarts morphosyntaxiques subtils.

p21-01.png

Tableau 17 : Métriques de qualité par dialecte pour le contenu rédigé par des humains. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Exactitude des caractéristiques.

p22-01.png

Tableau 18 : Métriques de qualité par dialecte pour le contenu généré par l'IA. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Exactitude des caractéristiques.

p23-01.png

Tableau 25: Contenu humain SQ1: F1 (%) par dialecte et région. Modèles entraînés sur le contenu humain SAE seulement. ∆ = Dialect Avg − SAE baseline.

p24-01.png

Tableau 26 : Contenu IA SQ1 : F1 (%) par dialecte et région. Modèles entraînés uniquement sur le contenu IA du SAE. Le contenu IA montre des performances uniformément élevées avec une variance minimale.

Remarque : Le contenu de l’IA affiche des performances uniformément élevées dans tous les dialectes avec une variance minimale (entre 0,3 et 0,4 %), ce qui indique que les artefacts générés par l’IA sont préservés grâce à la transformation dialectale.

p25-01.png

Tableau 27 : SQ1 Contenu mixte (humain + IA) : F1 (%) par dialecte et région. Modèles entraînés sur un contenu mixte SAE. §Échec catastrophique (F1 < 70%).

§ Défaillance catastrophique: RoBERTa-Large (67,3% avg, ∆ = -20,0) et XLM-RoBERTa (30,2% avg, ∆ = -33,1) montrent une dégradation sévère sur le contenu mixte humain-IA lorsqu'ils sont entraînés sur SAE uniquement. Tous les autres modèles maintiennent une performance stable (|∆| < 3 %).

p26-01.png

Tableau 29 : RQ2 : Matrice de transfert inter-dialectal (F1 %). Les lignes = dialecte d'entraînement ; les colonnes = dialecte de test. Diagonale (-) = même dialecte. Meilleur : SE→Nfld (99,51 %) ; pire : Cam→Pak (79,4 %).

p27-01.png

Tableau 30: SQ3: Statistiques de transfert interdialectal (mDeBERTa).

## J.2 Résumé des statistiques sur les transferts

Le tableau 30 fournit des statistiques agrégées issues de la matrice de transfert inter-dialectal.

## K SQ4 : Résultats complets en zero-shot

Le tableau 31 présente les scores F1 pour les six modèles de décodeur zero-shot à travers 50 dialectes, organisés par région géographique.

## K.1 Analyse de l'abstention zero-shot

Le tableau 32 analyse les taux d'abstention (réponses en dehors des étiquettes valides) pour les modèles zero-shot.

p27-02.png

Abst. = taux d'abstention ; Prec. = précision sur les réponses valides ; Rec. = rappel tenant compte des abstentions. Un taux d'abstention élevé dans les modèles Qwen et Llama-3.2 suggère une fragilité de l'obéissance aux instructions face aux entrées dialectales.

Tableau 32 : Analyse de l'abstention des modèles zero-shot.

## Analyse du mode de défaillance.

Llama-3.2-1B : Abstention quasi totale (98 %), les réponses étant généralement de longues explications plutôt que des étiquettes binaires, indiquant un échec fondamental de suivi des instructions sur les entrées dialectales.

Qwen3-8B/4B : Abstention élevée (58–64 %) avec des réponses incluant souvent des phrases d'atténuation (« Je ne peux pas déterminer... ») ou des demandes de contexte supplémentaire, suggérant que les modèles perçoivent le texte dialectal comme ambigu.

Mistral-7B : abstention la plus faible (2 %) et F1 la plus élevée (78,3 %), démontrant un meilleur respect des instructions à travers les dialectes.

Tendances régionales : Tous les modèles zero-shot montrent les performances les plus élevées sur les dialectes adjacents au SAE (Chicano, SE England, Channel Islands) et les plus faibles sur les variétés riches en caractéristiques (Pure Fiji, Aboriginal, Jamaican).

## L Discussion approfondie et implications de déploiement

Cette annexe prolonge la discussion dans la section §7, en fournissant des implications détaillées de déploiement, des analyses de mécanismes et des recommandations actionnables.

## L.1 Implications pour le déploiement

Nos résultats ont plusieurs implications pour le déploiement de systèmes de détection de désinformation auprès de populations linguistiquement diverses :

Vulnérabilité du contenu humain. La dégradation constante de 1,5 à 3,6 % de la F1 sur le contenu dialectal écrit par des humains suggère que les systèmes de détection peuvent systématiquement désavantager les communautés utilisant des variétés non standard de l'anglais. Cette disparité pourrait se manifester par des taux de faux négatifs plus élevés pour la désinformation ciblant ces communautés.

Sélection d'architecture. Les encodeurs transformeurs ajustés finement, en particulier ceux avec un pré-entraînement multilingue (mDeBERTa, mBERT), démontrent une robustesse dialectale supérieure par rapport aux LLMs zero-shot. Les organisations déployant des systèmes de détection devraient privilégier les modèles ajustés finement par rapport aux approches zero-shot lorsqu'elles servent des populations linguistiques diverses.

Composition des données d'entraînement. Contrairement à l'intuition, l'inclusion des données SAE lors de l'entraînement n'apporte aucun bénéfice et peut nuire à la généralisation dialectale pour les modèles transformeurs. Les praticiens devraient envisager des ensembles d'entraînement diversifiés en termes de dialectes sans surreprésenter les variétés standard.

Modes de défaillance du modèle. Les échecs catastrophiques observés dans RoBERTa-Large, XLM-RoBERTa-Large (sur du contenu mixte), et les modèles zero-shot plus petits (Llama-3.2-1B) soulignent l'importance d'une évaluation dialectale approfondie avant le déploiement. Les modèles qui fonctionnent bien sur les benchmarks SAE peuvent échouer de manière imprévisible sur les entrées dialectales.

Transfert interdialectal. La matrice de transfert révèle que certains dialectes (anglais aborigène, anglais vernaculaire australien, anglais mannois) constituent d’excellentes sources d’apprentissage avec des performances de transfert élevées, tandis que d’autres (anglais des Orcades et des Shetland, anglais pakistanais) sont des cibles particulièrement difficiles. Cette asymétrie devrait éclairer les stratégies de collecte et d'augmentation des données.

## L.2 Recommandations pour les praticiens

Nos résultats permettent de formuler cinq recommandations concrètes pour un déploiement équitable des systèmes de détection de la désinformation.

(R1) Préférez les encodeurs multilingues. Les modèles avec pré-entraînement multilingue (mDeBERTa, mBERT) présentent systématiquement une robustesse dialectale supérieure. mDeBERTa atteint une moyenne de 97,2 % de F1 sur 2 450 paires de transfert interdialectales avec seulement 2,0 % d’écart, comparativement à des échecs catastrophiques dans les alternatives monolingues (§6.3).

(R2) Adoptez l'ajustement fin diversifié sans ancrage de SAE. L'entraînement en dialecte uniquement corrige des échecs catastrophiques (RoBERTa : 87,3 % → 97,1 %) et atteint ou dépasse les performances de l'entraînement ancré SAE pour les transformeurs. L'inclusion de données SAE n'apporte aucun avantage et peut induire un effondrement des caractéristiques vers des motifs standard (§6.2).

(R3) Effectuer un audit dialectal préalable au déploiement. Nous publions D-CUBE ainsi que les scripts d'évaluation pour permettre des tests systématiques dans 50 dialectes avant le déploiement. Les organisations devraient établir des seuils de performance minimaux à travers les familles de dialectes, et non pas seulement des métriques agrégées.

(R4) Évitez les LLMs zero-shot pour la modération de contenu. Les décodeurs zero-shot ne sont pas adaptés à la détection dialectalement robuste, avec des écarts de performance de 18–97 points F1 par rapport aux alternatives finement ajustées et des taux d'abstention allant jusqu'à 98% sur les entrées dialectales (§6.4).

(R5) Surveiller la performance dialectale longitudinalement. Le réentraînement sur de nouvelles données SAE dominantes peut réintroduire un biais dialectal. L'évaluation continue par rapport aux bancs d'essai dialectaux devrait être intégrée dans les pipelines de mise à jour des modèles.

## L.3 Analyse élargie des mécanismes

Pourquoi le contenu humain se dégrade-t-il ? Les modèles de détection de désinformation écrite par des humains apprennent des signatures stylistiques (par exemple, le sensationnalisme, le langage émotionnel, les schémas d'attribution de source) qui corrèlent avec la véracité dans les données d'entraînement SAE. La transformation dialectale perturbe ces indices au niveau de la surface tout en préservant le contenu sémantique, faisant perdre aux modèles un signal discriminant. En revanche, le texte généré par l'IA contient des artefacts statistiques (anomalies de distribution de jetons, motifs de répétition) qui survivent malgré une transformation dialectale à base de règles.

Pourquoi RoBERTa et XLM-R échouent-ils de manière catastrophique ? Les échecs catastrophiques sur le contenu mixte (-20% et −33% ∆) suggèrent que ces modèles développent des limites de décision fragiles qui confondent les caractéristiques dialectales avec les signaux de type de contenu. Confrontés à du texte dialectal contenant à la fois des échantillons humains et de l'IA, les modèles semblent mal classer en fonction des marqueurs dialectaux plutôt que des indices de véracité. Ce mode d'échec n'apparaît pas dans les modèles multilingues, suggérant que le pré-entraînement interlingue induit des représentations de caractéristiques plus robustes.

Mécanismes d'asymétrie de transfert. L'observation que certains dialectes (écossais, gallois) se transfèrent mal mais sont des cibles faciles suggère que ces variétés contiennent des caractéristiques distinctives qui (a) ne se généralisent pas à d'autres dialectes mais (b) sont facilement reconnaissables lorsqu'elles sont rencontrées. À l'inverse, les dialectes riches en caractéristiques comme l'anglais autochtone (89 caractéristiques) peuvent fournir un signal d'apprentissage diversifié qui couvre l'espace de caractéristiques de nombreux dialectes cibles.

Motifs d'échec en zero-shot. Des taux d'abstention élevés chez Qwen (64 %) et Llama-3.2-1B (98 %) indiquent que les entrées dialectales déclenchent des réponses d'incertitude plutôt que des tentatives de classification. Cela suggère que les modèles ajustés par instructions ont appris des attentes implicites concernant les distributions de texte d'entrée qui excluent les variétés non standard – une forme de biais linguistique intégré au cours de l'entraînement RLHF.

## M Analyse des faux positifs et des faux négatifs par dialecte

Nous analysons les schémas de préjudice asymétriques à travers les dialectes en décomposant les erreurs de détection en faux positifs (FPR, contenu réel signalé comme faux, indiquant un sur-signalement de la parole dialectale légitime) et faux négatifs (FNR, contenu faux classé à tort comme réel, indiquant une sous-protection contre la désinformation). Pour chaque dialecte, nous calculons ∆FPR = FPR<sub>dialect</sub> − FPR<sub>SAE</sub> et ∆FNR = FNR<sub>dialect</sub> − FNR<sub>SAE</sub>, classant les dialectes comme sur-marqués lorsque ∆FPR > ∆FNR et sous-protégés lorsque ∆FNR > ∆FPR. Nous rapportons F+ (= FPR) et F- (= FNR) dans les tableaux ci-dessous ; les valeurs marquées † sont estimées à partir des scores F1 rapportés et sont en attente de recalcul.

## M.1 SQ1: Dialectes non vus

Les tableaux 34, 35 et 36 présentent F+ et F− par dialecte pour les modèles entraînés exclusivement sur SAE et évalués sur 50 variantes dialectales dans les trois scénarios de contenu. Le contenu écrit par des humains (tableau 34) montre une tendance prédominante de sous-protection (33/50 dialectes), avec des augmentations modestes des erreurs dans les deux dimensions (moyenne ∆F+ = +0,6 %, moyenne ∆F- = +1,4 %). Le contenu généré par l'IA (Tableau 35) inverse entièrement ce schéma : les 50 dialectes sont tous sur-signalés, avec une transformation dialectale augmentant les faux positifs tandis que les signaux générés par l'IA restent détectables (∆F- = -2,7 %). Le contenu mixte (tableau 36) est dominé par une sous-protection catastrophique dans RoBERTa et XLM-R, qui manquent 27 à 29% plus de désinformation sur le contenu dialectal que sur SAE, rendant les 50 dialectes sous-protégés.

## M.2 SQ2 : Entraînement sensible aux dialectes

Les tableaux 37 et 38 comparent deux stratégies d'apprentissage: dialecte seulement (sans SAE) et ancrage SAE (avec SAE). L'entraînement dialectal uniquement (tableau 37) déplace la tendance dominante vers un sur-signalement (43/50 dialectes ; moyenne ∆F+ = +4,7 %), bien que XLM-R et dEFEND demeurent sous-protecteurs. L'entraînement ancré SAE (tableau 38) amplifie le sur-signalement pour les 50 dialectes (∆F+ moyen = +11,3 %), piloté par dEFEND (∆F+ = +43,5 %). De façon critique, quatre modèles (RoBERTa, mBERT, CT-BERT et dEFEND) inversent complètement leur direction de biais entre les deux stratégies, démontrant que la composition de l'entraînement détermine quelles communautés sont lésées, et pas seulement dans quelle mesure.

## M.3 SQ4: Généralisation inter-architectures

Les tableaux 39 et 40 comparent les encodeurs ajustés et les LLMs zero-shot. Les modèles affinés (tableau 39) reflètent la tendance non vue SQ1 (16/50 sur-signalés, 34/50 sous-protégés), confirmant que les architectures affinées produisent des erreurs modérées et équilibrées. Les LLMs zero-shot (Tableau 40) montrent un sur-signalement universel dans les 48 dialectes évalués (∆F+ moyen = +8,3 %), mais la cause sous-jacente varie : Qwen3-4B sur-signale de manière agressive (F+ = 24,2 %) tout en maintenant une détection modérée (F- = 21,9 %), tandis que Mistral-7B présente une défaillance quasi totale de la détection (F- = 99,3 %), offrant ainsi une protection virtuellement nulle contre la désinformation pour les communautés dialectales.

p29-01.png

Tableau 33 : Résumé des préjudices asymétriques dans tous les régimes et conditions d'évaluation. # Sur = dialectes où ∆FPR > ∆FNR (sur-signalés) ; # Sous = dialectes où ∆FNR > ∆FPR (sous-protégés). Résultats complets par dialecte dans l'Appendice M.

## N Analyse qualitative des erreurs

Pour compléter l'analyse quantitative FPR/FNR (Annexe M), nous menons un examen qualitatif des erreurs du modèle afin d'identifier les mécanismes linguistiques par lesquels la transformation dialectale induit des faux positifs (sursignalement) et des faux négatifs (sous-protection). Nous extrayons toutes les erreurs induites par le dialecte, définies comme des cas où la prédiction de base SAE est correcte mais la prédiction dialectale est fausse, produisant 27 020 faux positifs et 4 169 faux négatifs sur huit modèles affinés et 50 dialectes (régime non vu SQ1, contenu humain). Nous examinons également les schémas de confiance pour évaluer si les erreurs reflètent l'incertitude du modèle ou une classification erronée avec confiance.

## N.1 Taxonomie des mécanismes de défaillance dialectale

Le tableau 41 présente une taxonomie de six mécanismes linguistiques récurrents qui induisent des erreurs de classification dans la détection de la désinformation. Ces mécanismes ne sont pas mutuellement exclusifs ; une seule transformation dialectale peut déclencher simultanément plusieurs mécanismes.

## N.2 Exemples d'erreurs représentatives

Les tableaux 42 et 43 présentent des exemples représentatifs de faux positifs et de faux négatifs provenant de détecteurs de désinformation réglés finement, illustrant le fonctionnement de chaque mécanisme d'échec sur du contenu réel issu des jeux de données CoAID, F³, LIAR et MMCOVID.

## N.3 Distribution des erreurs entre les modèles et les dialectes

Le tableau 44 résume la façon dont les erreurs induites par les dialectes se répartissent entre les modèles affinés. dEFEND produit le plus de faux positifs (6 094 ; 22,5 % de tous les FPs), tandis que TextCNN produit le plus de faux négatifs (1 036 ; 24,9 % de tous les FN). DeBERTa et XLM-R produisent zéro erreur induite par le dialecte parce que leurs prédictions dégénérées à classe unique sont également erronées sur le contenu SAE et dialectal (Section N.4). Notamment, les faux positifs dépassent les faux négatifs dans un rapport de 6,5:1 dans l'ensemble, indiquant que le schéma de préjudice dominant dans la détection de la désinformation est le sur-signalement du contenu dialectal authentique plutôt que la non-détection de la désinformation dialectale.

p30-01.png

Tableau 44 : Distribution des erreurs induites par les dialectes à travers les modèles affinés (SQ1 non vu, contenu humain). Seules les erreurs où la référence SAE est correcte sont comptées, isolant l'effet de la transformation dialectale. FP = contenu authentique signalé comme désinformation ; FN = désinformation échappant à la détection.

Le tableau 45 montre les cinq dialectes les plus affectés par chaque type d'erreur. Fidji (basilectal) se classe le plus haut pour les faux positifs (1 294), ce qui reflète la distance morphosyntaxique substantielle par rapport à SAE. Le schéma de sur-signalement affecte de manière disproportionnée les variétés afro-américaines (AAVE rural, AAVE plus ancien), caribéennes (bahamien, jamaïcain) et africaines (noir sud-africain), des communautés déjà soumises à une modération de contenu disproportionnée.

p30-02.png

Tableau 45 : Les cinq principaux dialectes selon le nombre de faux positifs (sursignalés) et de faux négatifs (sous-protégés) induits par le dialecte dans les huit modèles ajustés non dégénérés.

Les erreurs de faux positifs se répartissent fortement selon la source de données : les messages Twitter représentent 71,7 % (19 387/27 020) de tous les faux positifs, tandis que les articles de presse représentent les 28,3 % restants. Cette asymétrie reflète probablement la nature plus courte et plus informelle des tweets, où les caractéristiques dialectales constituent une plus grande proportion du texte total et ont ainsi un impact plus important sur les représentations du modèle. Les faux négatifs se concentrent dans MMCOVID (2 440 ; 58,5 %) et LIAR (1 334 ; 32,0 %), suggérant que les affirmations de vérification des faits politiques et la désinformation liée au COVID sont particulièrement vulnérables à l'évasion dialectale.

## N.4 Confiance du Modèle Affiné sur les Erreurs

Nous examinons la confiance de prédiction pour les modèles affinés afin d'évaluer si les erreurs dialectales sont incertaines (faible confiance, potentiellement corrigeable par calibration) ou erronées (haute confiance, indiquant une défaillance fondamentale de la représentation). Le tableau 46 présente la confiance moyenne sur les erreurs induites par le dialecte et le pourcentage d'erreurs commises avec une confiance > 0,95.

p30-03.png

Tableau 46 : Confiance moyenne (c̄) et pourcentage d'erreurs à haute confiance (HC%, conf > 0,95) pour les faux positifs et faux négatifs induits par les dialectes. Seules les erreurs où la référence SAE est correcte sont incluses.

Le tableau 46 révèle que la grande majorité des erreurs induites par le dialecte sont commises avec une confiance élevée: 81,4 % de tous les faux positifs et 75,5 % de tous les faux négatifs dépassent le seuil de confiance de 0,95. Trois schémas se dégagent:

Transformeurs sûrs de leurs erreurs. RoBERTa, mBERT et BERT-Large commettent plus de 95 % de leurs erreurs induites par les dialectes avec une confiance > 0,95. RoBERTa est le cas le plus extrême : 99,5 % de confiance moyenne en FP et 99,8 % de confiance moyenne en FN, ce qui signifie que le modèle est presque certain dans ses classifications incorrectes. Cela exclut un simple calibrage ou un réglage du seuil comme remèdes; les représentations internes du modèle encodent fondamentalement les caractéristiques dialectales comme des signaux discriminants de classe.

Directionnalité de la confiance. CT-BERT montre que 75,1% (1 956/2 603) de ses erreurs induites par le dialecte sont faites avec une plus grande confiance sur l'entrée dialectale que sur l'entrée SAE. Cela suggère que les caractéristiques dialectales n'injectent pas simplement du bruit mais renforcent activement les schémas de décision incorrects pour certaines architectures.

Profils de vulnérabilité spécifiques au modèle. dEFEND produit le plus de faux positifs (6 094) avec une confiance modérée (.933), suggérant que son architecture basée sur les graphes est largement sensible aux variations dialectales de surface. TextCNN produit le plus de faux négatifs (1 036), avec la confiance FP la plus faible (.905) mais une confiance FN presque moyenne (.909), indiquant que ses caractéristiques de n-grammes de niveau de caractère sont différentiellement affectées par les motifs morphologiques dialectaux selon la direction de l'erreur.

## N.5 Résumé des constatations qualitatives

1. Le sur-signalement domine. Les faux positifs induits par les dialectes surpassent les faux négatifs dans un ratio de 6,5:1 (27 020 contre 4 169). Le principal préjudice est que la parole dialectale authentique, y compris les informations légitimes de santé publique et le discours politique, est systématiquement étiquetée comme de la désinformation.

2. Les marqueurs morphologiques sont le déclencheur principal. Le mécanisme de faux positifs le plus fréquent est la morphologie dialectale : la suffixation du pluriel "them", la préfixation par "a" et l'utilisation de déterminants non standard créent des tokens de surface que les modèles ont appris à associer au contenu fabriqué, probablement parce que de tels motifs sont absents des données d'entraînement dominées par SAE.

3. Le contenu court est le plus vulnérable. Les publications Twitter représentent 71,7 % des faux positifs, malgré le fait qu'elles ne constituent que 33 % des données de test. Dans les textes plus courts, les caractéristiques dialectales constituent une plus grande fraction du total des jetons, amplifiant leur influence sur les représentations des modèles.

4. Les dialectes éloignés sur le plan morphosyntaxique sont les plus touchés. L’anglais des Fidji (basilectal), l’anglais rural AAVE et l’anglais des Bahamas se classent les plus hauts pour le sur-marquage, tandis que les variétés plus proches (SE England, Chicano) montrent moins d’erreurs, ce qui est cohérent avec un gradient de distance linguistique.

5. Les erreurs sont en toute confiance erronées, pas incertaines. 81,4 % des faux positifs et 75,5 % des faux négatifs sont commis avec une confiance > 0,95. RoBERTa atteint une confiance moyenne de 99,5% sur les faux positifs, excluant les corrections basées sur l'étalonnage et indiquant que les caractéristiques dialectales sont codées comme discriminantes de classe dans les représentations apprises.

6. Le contournement de la détection par la désinformation cible des domaines spécifiques. Les faux négatifs se concentrent dans la vérification des faits politiques (LIAR, 32,0 %) et la désinformation sur la COVID (MMCOVID, 58,5 %), avec TextCNN comme modèle le plus vulnérable (24,9 % de tous les FN). Cela suggère que la transformation dialectale de la désinformation thématique peut exploiter les heuristiques de détection spécifiques au domaine.

## O Analyse des variantes de prompt et de l'apprentissage en contexte few-shot

Afin d'évaluer si la fragilité du zero-shot rapportée dans §6.4 reflète un artefact d'invite ou une limitation structurelle, nous évaluons quatre modèles d'invite et quatre conditions d'apprentissage en contexte (ICL) à travers trois modèles et cinq dialectes représentatifs.

## O.1 Configuration expérimentale

Modèles. Nous évaluons Llama-3.2-3B-Instruct, Gemma-3-1B-IT et Llama-3.2-1B-Instruct, couvrant 1B–3B paramètres. Ces modèles représentent la classe de petits LLM déployables les plus susceptibles d'être utilisés dans des pipelines de modération de contenu aux ressources limitées.

Dialectes. Cinq dialectes sélectionnés pour couvrir le spectre de la diversité morphosyntaxique : l'anglais des Fidji acrolectal (le plus éloigné sur le plan morphosyntaxique), l'AAVE rural (le plus sur-marqué dans l'évaluation des modèles affinés), le Singlish (le plus sous-protégé), l'anglais aborigène (marquage morphologique lourd) et l'anglais indien (la plus grande population de locuteurs).

Modèles de prompt. Le tableau 47 présente les quatre variantes d'invite zero-shot. Toutes utilisent la même contrainte de format de sortie (classification par un seul mot) sauf P3 (chaîne de pensée), qui sollicite un raisonnement étape par étape avant une réponse finale.

Conditions few-shot ICL. En utilisant P1 (Original) comme modèle de base, nous évaluons quatre configurations ICL:

P1-2S / P1-5S : 2-shot et 5-shot avec des exemples SAE (exemples réels/faux équilibrés).

P1-2D / P1-5D : 2-shot et 5-shot avec des exemples adaptés au dialecte (même contenu source que les exemples SAE, transformés en dialecte cible via Multi-VALUE).

Les exemples sont tirés de l'ensemble d'entraînement avec une graine aléatoire fixe pour la reproductibilité. Les exemples SAE et les exemples adaptés au dialecte utilisent un contenu source identique, isolant la forme linguistique comme seule variable. Des exemples de longueur moyenne (50–150 tokens) sont sélectionnés pour une efficacité contextuelle.

## O.2 Résultats des variantes de prompt

Le tableau 48 présente les scores F1 pour les quatre modèles de requête. Les valeurs de référence SAE pour Gemma-3-1B et Llama-3.2-1B sont tirées de l'évaluation complète de SQ4 (tableau 31); la valeur de référence SAE pour Llama-3.2-3B (81,1 %) est obtenue à partir de notre essai expérimental dans les mêmes conditions.

## O.3 Résultats de l'ICL en few-shot

Le tableau 49 présente les scores F1 selon les conditions ICL. Tous utilisent le modèle de base P1 (Original) pour distinguer l'effet des exemples de celui de la formulation du prompt.

## O.4 Analyse

Trois résultats ressortent de ces expériences :

La variation de l'invite ne résout pas la fragilité dialectale. Parmi les trois modèles, aucun gabarit de prompt n'atteint des performances dialectales fiables. La meilleure configuration zero-shot (Gemma-3-1B avec P2 : Simplifié) atteint seulement 65,0 % de F1 moyen en dialecte (∆ = -10,7 par rapport à SAE), bien en dessous des seuils de 90 %+ atteints par les modèles ajustés finement dans SQ1–SQ3. Llama-3.2-3B montre des écarts encore plus grands, avec ∆ allant de −43,4 (CoT) à −74,4 (basé sur le rôle). L'invite basée sur les rôles (P4) produit systématiquement les pires résultats dans tous les modèles, ce qui suggère que le cadrage expert augmente la sensibilité aux formes de surface dialectales. Llama-3.2-1B reste à 0,0 % F1 pour 6 des 8 configurations ; son apparent "succès" P3 (66,7 %) est dégénéré, avec rappel = 1,0 dans tous les dialectes indiquant qu'il classe chaque entrée comme fausse. Ces résultats confirment que la fragilité zero-shot rapportée dans §6.4 est robuste à travers les stratégies d'invite, et non un artefact d'un seul gabarit.

Les exemples SAE aident ; les exemples adaptés au dialecte nuisent. Pour Llama-3.2-3B, les exemples SAE à 2-shot produisent la plus grande amélioration, augmentant le F1 dialectal moyen de 18,1 % à 62,3 % (∆ se réduit de −63,0 à −18,8). Cependant, les exemplaires jumelés par dialecte utilisant un contenu source identique aggravent l’écart à ∆ = -57,3 (23,8 % moyenne F1), soit 38,5 points en dessous de la condition de l’exemplaire SAE. Cette asymétrie persiste pour Gemma-3-1B (2-shot SAE : ∆ = -12,3 vs. 2-shot dialecte : ∆ = -34,0). La découverte est contre-intuitive : fournir des exemples dialectaux devrait familiariser le modèle avec les formes dialectales, pourtant les modèles ne peuvent pas traiter efficacement les exemples dialectaux, révélant que le déficit de compréhension s'étend au-delà des entrées de test aux exemples en contexte eux-mêmes. Llama-3.2-1B montre un échec complet de suivi des instructions (0,0 % de F1) dans toutes les conditions ICL, indiquant que les exemples few-shot ne peuvent pas sauver une compréhension dialectale fondamentalement inadéquate.

Les performances demeurent bien en deçà des niveaux de référence affinés. Même la meilleure configuration de prompting (Llama-3.2-3B avec P1-2S : 62,3 %, ∆ = -18,8) se situe à plus de 30 points F1 en dessous des transformeurs ajustés évalués dans des conditions comparables dans SQ1 (par exemple, mDeBERTa : 97,2 %). À travers tous les modèles, aucune configuration n'élimine l'écart dialectal : ∆ varie de −10,7 (Gemma-3-1B, P2) à −74,4 (Llama-3.2-3B, P4). Cette dégradation persistante renforce la Recommandation R4 (§7): les LLM zero-shot restent inappropriés pour une modération de contenu dialectiquement robuste, quelle que soit la stratégie de prompting.

p33-01.png

Tableau 31 : SQ4 Zero-Shot ICL : F1 (%) par dialecte et région pour tous les modèles de décodeur. ▲Meilleur dialecte pour le modèle. ▼Pire dialecte pour le modèle.

Note: Llama-3.2-1B atteint un F1 proche de zéro dans tous les dialectes en raison d'un taux d'abstention de 98% (réponses en dehors de {"real", "fake"}). Qwen3-8B présente un taux d'abstention de 64 %, expliquant le faible F1 malgré une précision modérée lors des réponses.

p34-01.png

Tableau 34 : Contenu humain SQ1 : Taux de faux positifs (F+) et de faux négatifs (F-) par dialecte, en %. Modèles entraînés sur le contenu humain SAE seulement. F+ = FPR (vrai signalé comme faux; signalement excessif); F- = FNR (faux manqué comme vrai; sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB† = DeBERTa, XLM† = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimé à partir de F1; en attente de recalcul.

Remarque : le contenu de l’IA affiche des performances uniformément élevées avec une variance dialectale minimale. Tous les dialectes présentent un sur-marquage (∆F+ > 0) par rapport au SAE, ce qui est cohérent avec les caractéristiques dialectales déclenchant des faux positifs sur le contenu généré par l’IA.

p35-01.png

Tableau 35 : Contenu IA SQ1 : F+ et F- par dialecte (%) pour les modèles affinés entraînés sur le contenu IA SAE. F+ = FPR (signalisation excessive); F- = FNR (sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. Toutes les valeurs sont estimées à partir de F1; recalcul en attente.

p36-01.png

Tableau 36 : Contenu mixte SQ1 (Humain+IA) : F+ et F- (%) par dialecte pour les modèles entraînés sur le contenu mixte SAE. F+ = FPR (sursignalement) ; F- = FNR (sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. §Échec catastrophique : RoB et XLM présentent un F- > 45 % sur les dialectes, indiquant un échec quasi total à détecter le contenu faux généré par l'IA. Toutes les valeurs estimées à partir de F1 ; en attente de recalcul.

Note: § RoBERTa (F- 45,9-53,9%) et XLM-R (F- 80,1-85,3%) présentent une sous-protection catastrophique sur le contenu dialectal mixte, manquant la grande majorité des faux générés par l’IA tout en maintenant un faible F+. Cette asymétrie représente une grave lacune de sécurité: les locuteurs de dialectes ne reçoivent pratiquement aucune protection contre la désinformation générée par l’IA.

Note : l'entraînement uniquement sur les dialectes déplace les erreurs vers un sur-signalement (F+ élevé) pour la plupart des modèles. XLM-R montre une sous-protection substantielle (F- moyenne ≈ 23%), cohérente avec son mode de défaillance (F1 = 85,4%). Comparez avec le tableau 38 pour évaluer comment l'ancrage SAE redéfinit la direction du biais.

p37-01.png

Tableau 37 : Entraînement SQ2 uniquement sur les dialectes : F+ et F- par dialecte (%) pour les modèles entraînés sur des données dialectales sans ancrage SAE. F+ = FPR (sursignalement) ; F- = FNR (sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimé à partir de F1 ; en attente de recalcul.

p38-01.png

Tableau 38 : SQ2 : Entraînement ancré sur le SAE : F+ et F- par dialecte (%) pour les modèles entraînés sur SAE + données dialectales. F+ = FPR (sursignalement) ; F- = FNR (sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimé à partir de F1 ; en attente de recalcul.

Note : l'ancrage SAE inverse la direction du biais pour plusieurs modèles par rapport à l'apprentissage uniquement sur les dialectes (Tableau 37) : RoBERTa passe de la sur-signalisation à la sous-protection ; mBERT et dEFEND passent de la sous-protection à la sur-signalisation (dEFEND atteignant 45–51 % F+). XLM-R montre à la fois une sur-signalisation élevée et une sous-protection (F- moyen ≈ 28 %, F1 = 79,7 %). La composition de l'apprentissage détermine quelles communautés sont lésées et de quelle manière.

Note : Les modèles réglés finement montrent des erreurs modérées et équilibrées avec 19/50 dialectes sur-marqués et 31/50 sous-protégés (moyenne ∆F+ = +0,4 %, moyenne ∆F- = +1,0 %), ce qui correspond à la tendance non vue de SQ1 (tableau 34).

p39-01.png

Tableau 39 : Modèles affinés SQ4 : F+ et F- (%) par dialecte sur le contenu dialectal. F+ = FPR (sursignalement) ; F- = FNR (sous-protection). Abréviations des modèles : mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimé à partir de F1 ; en attente de recalcul.

p40-01.png

Tableau 40 : SQ4 Zero-Shot LLMs : F+ et F- par dialecte (%). F+ = FPR (sursignalement par rapport à la classification SAE du modèle lui-même) ; F- = FNR (taux de faux négatifs absolu sur le contenu dialectal, y compris les abstentions). Abréviations des modèles : Mis = Mistral-7B, L3.1 = Llama-3.1-8B, L3.2 = Llama-3.2-1B, Q8 = Qwen3-8B, Q4 = Qwen3-4B.

Note : Les LLMs zero-shot montrent principalement un sur-signalement (48/48 dialectes avec ∆F+ > 0 ; ∆F+ moyen = +8,3 %). Mistral-7B présente une défaillance quasi totale (F- ≈ 99%), ne fournissant pratiquement aucune protection contre la désinformation. Qwen3-4B compense avec un sur-signalement agressif (F+ jusqu'à 30%), de fait échangeant un dommage pour un autre.

p41-01.png

Figure 5 : Préjudice asymétrique par modèle dans tous les régimes d'évaluation. Les points verts montrent ∆FPR (sursignalement) et les points rouges montrent ∆FNR (sous-protection) par rapport à la référence SAE, les zones ombrées indiquant des intervalles de confiance à 95 % sur 50 dialectes. Les valeurs aberrantes notables incluent dEFEND (∆FPR = +43,5) sous l'entraînement ancré SAE, RoBERTa et XLM-R (∆FNR = +27–29) sous contenu mixte, et CT-BERT (∆FNR = -20) montrant une amélioration anormale sous l'entraînement conscient des dialectes. Résumé compact dans la Figure 4.

p42-01.png

Tableau 41 : Taxonomie des mécanismes linguistiques par lesquels la transformation dialectale induit des erreurs de classification dans la détection de la désinformation. FP = faux positif (sursignalement du contenu authentique comme désinformation) ; FN = faux négatif (désinformation échappant à la détection).

p42-02.png

Tableau 42 : Exemples représentatifs de faux positifs : contenu authentique correctement classé comme réel sur SAE mais signalé comme désinformation après transformation dialectale. Tous les exemples sont des erreurs induites par le dialecte (référence SAE correcte, prédiction dialectale erronée).

p43-01.png

Tableau 43 : Exemples représentatifs de faux négatifs : désinformation correctement détectée sur le SAE mais manquée après transformation dialectale. Le texte SAE est présenté aux côtés du dialecte et du modèle qui n'ont pas réussi à le détecter. Tous les exemples proviennent de bancs d'essai établis de vérification des faits (LIAR, MMCOVID, CoAID).

p43-02.png

Tableau 47 : Modèles de prompts zero-shot. {content} est remplacé par le texte d'entrée au moment de l'évaluation.

p43-03.png

Tableau 48 : Effet du modèle de prompt sur la détection de la désinformation dialectale (F1%). SAE = référence de l'anglais américain standard. Dia. Moy. = moyenne sur cinq dialectes. ∆ = Dia. Moy. − SAE. Meilleur résultat zero-shot par modèle en gras. † Dégénéré : classe toutes les entrées comme fausses (Rappel = 1,0 pour tous les dialectes).

p44-01.png

Tableau 49 : Effet de l'apprentissage en contexte sur la détection de la désinformation dialectale (F1 %). SAE = exemples en anglais américain standard ; Dia. = exemples dans le dialecte cible. ∆ = Dia. Avg −SAE. Meilleur résultat ICL par modèle en gras. Llama-3.2-1B omis : 0,0 % F1 dans toutes les conditions ICL (échec complet de suivi des instructions).
