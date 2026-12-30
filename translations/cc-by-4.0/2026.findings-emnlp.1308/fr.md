> Machine translation (fr) of "AFROSCOPE: A Framework for Studying the Linguistic Landscape of Africa" by Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed, https://aclanthology.org/2026.findings-emnlp.1308/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed

**Affiliations**  
AFROSCOPE:  
A Framework for Studying the Linguistic Landscape of Africa  
Sang Yun Kwonξ  
AbdelRahim Elmadanyξ  
Muhammad Abdul-Mageedξ,λ  
ξThe University of British Columbia  
λCanada Research Chair in NLP and ML  
{skwon01@mail.,a.elmadany@,muhammad.mageed@}ubc.ca

p01-02.png

Figure 1 : Aperçu du cadre AFROSCOPE. Jeu de données & Couverture construit AFROSCOPE-DATA en agrégeant des jeux de données multilingues et des métadonnées sur les familles de langues, les systèmes d'écriture et les domaines, tout en appliquant une analyse de contamination pour soutenir une évaluation propre. Modèle & Analyse effectue un réglage fin des modèles de référence pour produire AFROSCOPE-MODELS, introduit AFROSCOPE-MIRROR pour la désambiguïsation hiérarchique des langues étroitement apparentées, et étudie le transfert interlingue et la robustesse à travers les langues africaines.

## Résumé

L'identification de la langue (LID), la tâche consistant à déterminer la langue d'un texte donné, est une étape de prétraitement fondamentale qui façonne la fiabilité des applications TAL en aval. Bien que des travaux récents aient élargi la LID africaine, les systèmes existants restent limités en termes de couverture linguistique et de discrimination fine entre les langues et les variétés étroitement liées. Nous présentons AFROSCOPE, un cadre unifié pour la LID africaine qui comprend AFROSCOPE-DATA, un jeu de données couvrant 640 langues, et AFROSCOPE-MODELS, une suite de modèles de LID performants avec une large couverture des langues africaines. Pour remédier aux confusions persistantes entre les langues étroitement apparentées, nous proposons une approche de classification hiérarchique qui s'appuie sur AFROSCOPE-MIRROR, un modèle de plongement spécialisé pour une désambiguïsation ciblée. Cette approche améliore le macro-F<sub>1</sub> de 1,57 points sur le sous-ensemble ambigu par rapport à notre meilleur modèle de base. Nous analysons en outre les effets de transfert interlingue et de domaine, montrant comment la structure de la famille de langues, la compatibilité des systèmes d'écriture et la couverture de domaine façonnent les performances LID. Nous positionnons la LID africaine comme une technologie habilitante pour la mesure à grande échelle du paysage linguistique de l'Afrique dans le texte numérique et publions AFROSCOPE-DATA et AFROSCOPE-MODELS en ligne.

## 1 Introduction

L’identification de la langue (LID), la tâche consistant à déterminer la langue d’un texte donné, est une étape fondamentale dans la curation de corpus multilingues à partir de crawls web (Penedo et al., 2025; Foroutan et al., 2026). Les erreurs de LID se propagent aux étapes en aval telles que la tokenisation (Duvenhage et al., 2017), le filtrage (Grattafiori et al., 2024; Li et al., 2024), et la planification des données pour le pré-entraînement multilingue (Conneau et al., 2020; de Gibert et al., 2024; Laurençon et al., 2022). De manière cruciale, les systèmes de LID déterminent non seulement la fiabilité avec laquelle chaque langue est prédite, mais aussi l'étendue des langues identifiables. Si une langue est hors périmètre, son texte est soit abandonné, soit attribué à tort à une langue dans le périmètre, faussant la composition du corpus et l'évaluation en aval (Costa-Jussà et al., 2022 ; Adebara et al., 2022).

Bien que la LID soit souvent considérée comme largement résolue (McNamee, 2005 ; Blodgett et O'Connor, 2017), des évaluations récentes montrent que les performances restent inégales selon les langues et les domaines (Ojo et al., 2025 ; Suarez et al., 2026). La LID pour les langues africaines reste particulièrement difficile. Les benchmarks existants ne couvrent qu'une petite fraction des langues du continent, et même dans cette couverture limitée, les performances sont souvent inférieures à celles des langues disposant de plus de ressources. Dans le même temps, les principaux corpus collectés sur le Web pour les langues africaines souffrent de problèmes de qualité systématiques (Kreutzer et al., 2022), notamment de textes bruyants ou inutilisables, de documents mal attribués (Alabi et al., 2020) et d'une forte concentration de documents religieux ou traduits qui ne reflètent pas adéquatement l'utilisation quotidienne de la langue (Kargaran et al., 2023). Ces artefacts dégradent les performances en aval et gonflent la couverture apparente – une forme de blanchiment de la représentation (Burchell et al., 2023) qui renforce les disparités dans les technologies du langage (Blasi et al., 2022). Les systèmes LID récents (Kargaran et al., 2023 ; Foroutan et al., 2026), y compris les modèles axés sur l'Afrique (Adebara et al., 2022), ont réalisé des progrès importants. Cependant, deux lacunes centrales persistent : la portée, c'est-à-dire l'ensemble des langues africaines qui peuvent être identifiées de manière fiable, et la granularité, c'est-à-dire la capacité à distinguer les langues et variétés étroitement apparentées. Nous comblons ces lacunes avec AFROSCOPE, un cadre unifié pour la LID africaine. Comme le montre la Figure 1, AFROSCOPE comprend trois contributions principales :

i) Données et modèles axés sur la couverture. Nous présentons AFROSCOPE-DATA, un jeu de données multilingue à grande échelle conçu pour étendre à la fois la couverture linguistique et la couverture de domaine pour la LID africaine. AFROSCOPE-DATA couvre 640 langues à travers plusieurs orthographes et domaines (§3), permettant une évaluation plus complète de la performance des LID africains, y compris une analyse fine à travers les domaines. En utilisant AFROSCOPE-DATA, nous entraînons AFROSCOPE-MODELS, une famille de modèles LID qui surpassent les précédentes références LID africaines dans notre cadre d'évaluation (§4).

(ii) Désambiguïsation hiérarchique des langues étroitement apparentées. Nous montrons que les langues génétiquement apparentées et géographiquement proches sont une source majeure de faux positifs, en particulier lorsque les étiquettes correspondent à des variétés étroitement apparentées ou à des membres de macrolangues. Pour remédier à cela, nous introduisons AFROSCOPE-MIRROR, un modèle de plongement contrastif léger spécialisé pour les groupes de langues fréquemment confondus, et nous l'utilisons dans une procédure d'inférence hiérarchique qui effectue une désambiguïsation ciblée uniquement lorsque la séparation fine est nécessaire (§6.1.1). Cette conception améliore la discrimination entre les langues étroitement apparentées tout en préservant une couverture large de la LID.

(iii) Analyse du transfert et de la robustesse. En nous appuyant sur AFROSCOPE-DATA, nous analysons les performances de LID en fonction de la couverture et du domaine (§5), et étudions les effets de transfert multilingue—y compris le transfert positif et l'interférence négative—en fonction de la structure des familles de langues et de la superposition des systèmes d'écriture (§6.2). Ces analyses fournissent des orientations pratiques pour la construction, l'évaluation et la curation de systèmes de LID africains robustes.

## 2 Travaux connexes

La diversité linguistique en Afrique. L'Afrique est l'une des régions les plus diversifiées sur le plan linguistique, couvrant de nombreuses familles de langues et profils typologiques (Heine et Nurse, 2000; Eberhard et al., 2021). Pour les systèmes de TAL, cette diversité se manifeste par des phénomènes qui éprouvent directement la curation de corpus et la LID, y compris une morphologie riche, une variation orthographique et des pratiques multilingues omniprésentes telles que l'alternance codique (Ojo et al., 2025; Hussen et al., 2025). De plus, les variétés linguistiques aux frontières fluides compliquent l'étiquetage et l'évaluation (Abdulmumin et al., 2024; Alabi et al., 2025), en particulier pour les langues africaines diglossiques comme l'arabe. Des travaux récents ont répondu avec de nouvelles ressources, bancs d'essai, et modèles axés sur l'Afrique, que nous discutons—ainsi que les défis connexes—dans l'Appendice A.1.

Authenticité des données et qualité du corpus. Les grands corpus multilingues contiennent fréquemment des textes mal attribués, des codes linguistiques ambigus et d'autres problèmes de qualité qui affectent de manière disproportionnée les contextes peu dotés (Kreutzer et al., 2022). Des études antérieures sur des ressources et des pipelines multilingues largement utilisés documentent le bruit systématique et les erreurs d’étiquetage (Bañón et al., 2020; Schwenk et al., 2021; Xue et al., 2021), et soulignent le rôle de la qualité et du prétraitement des LID dans l’atténuation de ces artefacts (Agarwal et al., 2023). L'amélioration de l'authenticité est donc centrale pour la construction de technologies linguistiques fiables et culturellement représentatives (Ojo et al., 2023; Zhong et al., 2024; Alhanai et al., 2025), motivant la construction de jeux de données qui contrôlent explicitement la couverture, la diversité de domaine et la contamination.

p03-01.png

Figure 2 : Répartition des ressources linguistiques et des domaines pour GlotLID-C, AfroLID et AFROSCOPE-DATA. Chaque paire de graphiques montre la répartition linguistique des nombres de phrases entre les langues (à gauche) et la composition de domaine correspondante (à droite). AFROSCOPE-DATA réduit le déséquilibre linguistique et la concentration de domaine par rapport aux corpus sources. Les domaines représentant moins de 3% d'un ensemble de données sont regroupés sous Autres.

## Progrès dans l'identification des langues africaines.

Des évaluations récentes montrent que la couverture de la LID pour les langues africaines reste étroite et que les performances accusent un retard considérable (Suarez et al., 2026). Malgré les progrès accomplis, depuis les systèmes basés sur FastText (Joulin et al., 2017 ; Kargaran et al., 2023 ; Burchell et al., 2023) jusqu'aux modèles transformeurs axés sur l'Afrique (Adebara et al., 2022, 2023, 2024), ainsi que les avancées méthodologiques grâce à l'apprentissage contrastif (Foroutan et al., 2026) et aux approches hiérarchiques (Agarwal et al., 2023), des efforts ciblés pour la LID africaine restent nécessaires afin de résoudre des problèmes spécifiques aux langues africaines, tels que la variation de domaine et les variétés étroitement apparentées (Salamanca et al., 2026).

## 3 Remédier aux lacunes de couverture et à l'asymétrie de domaine : AFROSCOPE-DATA

La construction de systèmes robustes de LID pour les langues africaines nécessite des données qui sont larges selon deux axes : la couverture linguistique et la couverture des domaines. Les ressources existantes ne couvrent qu'un petit sous-ensemble de langues africaines, laissant de nombreuses langues sous-représentées ou entièrement absentes et rendant difficile la mesure du progrès réel. Même parmi les langues couvertes, le nombre de phrases est fortement concentré dans un petit nombre de langues relativement riches en ressources (figure 2a). La couverture des domaines est également biaisée: les textes religieux, principalement les traductions de la Bible, représentent respectivement 73,10% et 94,70% des phrases dans GlotLID (Figure 2a) et AfroLID (Figure 2b). Cette distribution étroite limite la généralisation aux textes numériques hétérogènes, y compris les textes web, les documents administratifs et la parole transcrite.

Pour relever ces défis, nous constituons AFROSCOPE-DATA (Figure 2c) en utilisant une stratégie guidée par deux objectifs : (i) maximiser la couverture linguistique pour réduire les erreurs de cousins hors modèle (Caswell et al., 2020; Kreutzer et al., 2022), où le texte d’une langue non prise en charge est mal attribué au parent pris en charge le plus proche; et (ii) augmenter la diversité des domaines pour atténuer la concentration étroite des domaines dans les données disponibles sur les langues africaines.

AFROSCOPE-DATA (Tableau 1) couvre 640 langues africaines à travers huit familles linguistiques, sept systèmes d'écriture et huit domaines. À notre connaissance, AFROSCOPE-DATA fournit la couverture la plus large publiquement décrite pour la LID africaine en termes de nombre conjoint d'étiquettes de langue africaine et de catégories de domaines.

## 3.1 Curation et échantillonnage des données

Nous compilons AFROSCOPE-DATA à partir de sources décrites publiquement, en donnant la priorité aux jeux de données qui fournissent suffisamment de métadonnées de provenance pour attribuer des étiquettes de domaine grossières. Pour maximiser la couverture, nous utilisons GlotLID-C (Kargaran et al., 2023), AfroLID (Adebara et al., 2022) et SimbaText (Elmadany et al., 2025) comme sources d'entraînement, étant donné leur ampleur et la disponibilité des métadonnées (Tableau 1).

Pour atténuer le déséquilibre linguistique, nous échantillonnons un corpus d'entraînement de taille fixe en utilisant le lissage par température, suivant les pratiques multilingues antérieures (Arivazhagan et al., 2019; Costa-Jussà et al., 2022; Burchell et al., 2023). Pour une langue l avec une fraction de corpus p<sub>l</sub>, nous échantillonnons proportionnellement à p<sub>l</sub><sup>α</sup>, où α = 0,3. Nous appliquons le même lissage de manière hiérarchique au niveau du domaine : au sein du budget de chaque langue, un domaine d avec une fraction intra-langue p<sub>d</sub> est échantillonné proportionnellement à p<sub>d</sub><sup>α</sup>. Cela réduit la dominance des domaines à haute fréquence, tels que les textes religieux, et augmente la représentation des domaines à plus faible fréquence.

Grâce à cette stratégie d'échantillonnage, AFROSCOPE-DATA atténue le déséquilibre le long des deux axes (Figure 2c). Les 10 premières langues ne représentent que 9 % des phrases, contre 29 % dans GlotLID-C. Le contenu dérivé de la Bible est réduit à 53,5%, comparé à 73,1% et 94,7% dans GlotLID-C et AfroLID, respectivement. Nous fournissons plus de détails concernant la curation et l'échantillonnage des données dans l'Appendice B.

p04-01.png

Tableau 1 : Statistiques sommaires pour les jeux de données utilisés pour construire et évaluer AFROSCOPE-DATA. Nous indiquons le nombre de phrases (Sent.), les étiquettes de langue (Lang.), les regroupements de familles de langues de haut niveau (Family), les systèmes d'écriture (Script) et les domaines (Domain). Les carrés de couleur indiquent les catégories de domaine représentées dans chaque source. Des détails sur la composition des sources et la correspondance des domaines sont fournis à l'annexe B.2.

## 3.2 Couverture de la famille, du système d'écriture et du domaine

Famille de langues. AFROSCOPE-DATA couvre huit groupes de haut niveau: afro-asiatique, austronésien, créole, indo-européen, Khoe-Kwadi, langue mixte, Niger-Congo et nilo-saharien. Cette diversité réduit le recours aux indices des familles dominantes telles que le Niger-Congo et soutient l’évaluation de la généralisation interfamiliale. Nous utilisons cette hiérarchie dans nos analyses de transfert (§6.2).

Système d'écriture. Nous incluons sept systèmes d'écriture : latin (Latn), arabe (Arab), guèze (Ethi), n'ko (Nkoo), tifinagh (Tfng), copte (Copt) et vaï (Vaii). Nous étiquetons explicitement les systèmes d'écriture pour chaque langue (language_script), car les langues individuelles peuvent utiliser plusieurs systèmes d'écriture (par exemple, gof, ttq), ce qui permet une évaluation tenant compte du système d'écriture et une analyse des variations orthographiques.

Domaine. Pour analyser les effets de domaine, nous adoptons d'abord la catégorisation de domaine source de GlotLID (Kargaran et al., 2023), qui regroupe les sources en catégories grossières telles que bible, actualités, web, gouvernement et texte social. Nous étendons cette correspondance aux sources absentes de la taxonomie originale de GlotLID, en utilisant les métadonnées d'origine fournies par chaque jeu de données. Cela donne un ensemble compact de domaines : Parole, Droits de l'homme, Crowdsourcing, Actualités, Bible, Web, Gouvernement et Autres. Nous attribuons à chaque phrase une étiquette de domaine grâce à cette correspondance au niveau source et utilisons les étiquettes pour une évaluation contrôlée par domaine ; nous discutons des effets de domaine en détail dans §5.

## 4 Configuration expérimentale

Données d'évaluation. Nous évaluons sur six ensembles d'EVALUATION externes couvrant divers domaines et langues : FLORES+ (NLLB Team et al., 2024), UDHR (Kargaran et al., 2023), MAFAND (Adelani et al., 2022), SmolSent (Caswell et al., 2025), MCS-350 (Agarwal et al., 2023), et CommonLID (Suarez et al., 2026). Nous évaluons également sur une partition de test AFROSCOPE-DATA mise de côté. Ensemble, ces bancs d'essai nous permettent d'évaluer la LID africaine à large couverture et la robustesse à travers les domaines.

Analyse de contamination. Comme plusieurs ressources LID africaines sont dérivées de sources publiques chevauchantes, nous mesurons explicitement le chevauchement résiduel entre les données d'ENTRAÎNEMENT et d'ÉVALUATION. Nous utilisons un critère de contamination strict de 4-grammes : une phrase de test est marquée comme contaminée si tous ses 4-grammes apparaissent dans une seule phrase d'entraînement. Le tableau 3 rapporte les taux de contamination à travers trois corpus d'entraînement et les six ensembles d'évaluation externes. AFROSCOPE-DATA ne présente aucune contamination détectée sur aucun des ensembles EVALUATION sous ce critère, alors que les corpus AfroSimba et GlotLID-C montrent un chevauchement non trivial, en particulier sur MCS-350 (14,15% avec GlotLID-C) et MAFAND (8,13% avec GlotLID-C). Nous revenons sur la relation entre la contamination et la performance des modèles en aval dans la section §5.

p05-01.png

Tableau 2 : Performance de l'identification de la langue à travers sept bancs d'essai d'évaluation, où n désigne le nombre de langues africaines dans chaque banc d'essai. Nous rapportons macro-F<sub>1</sub> et le taux de faux positifs (FPR), avec un macro-F<sub>1</sub> plus élevé et un FPR plus faible indiquant une meilleure performance. Les indices désignent le corpus d'ajustement fin : <sub>GL</sub> = GlotLID, <sub>AS</sub> = AfroSimba, et <sub>AF</sub> = AFROSCOPE. + Mirror ajoute AFROSCOPE-MIRROR pour une désambiguïsation ciblée. Les soulignements rouges indiquent les résultats des bancs d'essai affectés par une contamination élevée entre l'entraînement et l'évaluation, et le gras désigne le meilleur score macro-F<sub>1</sub> pour chaque banc d'essai.

p05-02.png

Tableau 3 : Contamination entraînement-évaluation à travers les bancs d'essai externes. Nous rapportons le pourcentage de phrases d'évaluation contaminées (Cont.) et le nombre de langues affectées (Lang.) par corpus d'entraînement. Les taux de contamination les plus élevés sont en gras.

## 4.1 Protocole d'évaluation et métriques

Suivant (Kargaran et al., 2023), nous évaluons chaque modèle sur le benchmark complet plutôt que de filtrer les exemples à l'ensemble de langues pris en charge par le modèle, c'est-à-dire les langues dans son espace d'étiquettes d'entraînement. Ce cadre reflète des conditions de déploiement LID plus réalistes, où les systèmes rencontrent du texte dans des langues en dehors de leur espace d'étiquetage d'entraînement et doivent éviter d'assigner incorrectement un tel texte à une langue dans leur champ d'application. Cela rend également visibles les différences de couverture : les modèles avec des espaces d'étiquetage plus restreints sont pénalisés lorsqu'ils forcent des langues non supportées dans des étiquettes supportées apparentées ou superficiellement similaires.

Nous rapportons Macro-F<sub>1</sub>, qui fait la moyenne des performances entre les langues, ainsi que le taux de faux positifs (FPR), défini comme : FPR = FP/(FP+TN), où FP est le nombre de faux positifs et TN est le nombre de vrais négatifs. Macro-F<sub>1</sub> mesure la qualité moyenne d'identification par langue, tandis que FPR capture la fréquence à laquelle un modèle attribue faussement un texte à une langue à laquelle il n'appartient pas. Cette distinction est importante pour la LID africaine, où des langues non prises en charge ou étroitement apparentées peuvent autrement être classées à tort comme des langues apparentées mieux dotées en ressources.

## 4.2 Systèmes de référence

Nous comparons avec un ensemble diversifié de systèmes LID, allant des classificateurs basés sur FastText aux modèles de langues africaines basés sur des transformateurs.

Modèles FastText. Nous évaluons trois systèmes LID existants basés sur FastText: GlotLID-M (Kargaran et al., 2023), OpenLID (Burchell et al., 2023) et ConLID (Foroutan et al., 2026). ConLID intègre l'apprentissage contrastif supervisé pour améliorer la robustesse sur les données hors domaine.

Modèles neuronaux. Nous évaluons trois modèles basés sur des transformateurs développés pour les langues africaines : AfroLID (Adebara et al., 2022), Serengeti (Adebara et al., 2023) et Cheetah (Adebara et al., 2024). Pour isoler l'effet des données d'entraînement, nous effectuons un réglage fin de ces modèles sur chaque source TRAIN, le cas échéant, et désignons collectivement les modèles résultants sous le nom d'AFROSCOPE-MODELS. Comme SimbaText est sensiblement plus petit que les autres sources d'entraînement, nous le fusionnons avec AfroLID pour former une source d'entraînement combinée, AfroSimba. Des hyperparamètres de réglage fin sont fournis à l'annexe C.

## 5 Résultats

Le tableau 2 présente les scores macro-F<sub>1</sub> et FPR de tous les jeux de données d'évaluation externes pour l'ensemble des références et des variantes d'AFROSCOPE-MODELS. AFROSCOPE-MODELS obtient la meilleure performance globale, menant sur cinq des sept benchmarks, les gains les plus importants apparaissant sur les benchmarks avec une couverture linguistique plus large. Les améliorations les plus fortes se produisent sur les deux ensembles d'évaluation les plus larges, AFROSCOPE-DATA Test (640 langues) et UDHR (117 langues), où la meilleure variante Serengeti<sub>AF+ Mirror</sub> obtient 97,87 et 77,91 macro-F<sub>1</sub>, respectivement, avec des FPR de 0,0000 et 0,0006. Les ensembles de données ayant une couverture linguistique plus étroite, comme FLORES+, CommonLID et SmolSent, montrent le même schéma général, mais avec des marges plus petites. GlotLID-M et ConLID, tous deux entraînés sur le corpus GlotLID-C, obtiennent les meilleurs résultats uniquement sur MAFAND (90,87 et 90,65 macro-F<sub>1</sub>) et MCS-350 (77,56 macro-F<sub>1</sub>). Ce sont également les jeux de données d'évaluation pour lesquels le corpus GlotLID-C présente la contamination la plus élevée, ce qui suggère que le chevauchement des évaluations peut contribuer à leur avantage sur ces bancs d'essai plutôt que de refléter une généralisation plus large.

Performance et couverture. La couverture est un facteur important des différences de performance entre les ensembles d'évaluation. Les langues absentes de l'espace d'étiquetage d'entraînement d'un modèle sont vulnérables aux attributions forcées, où le modèle les assigne à une langue apparentée ou superficiellement similaire prise en charge, gonflant ainsi le FPR. Sur les sept jeux de données d'évaluation, l'espace d'étiquetage du corpus GlotLID-C manque de couverture pour 171 entrées de langues d'évaluation, tandis qu'AFROSCOPE-DATA couvre toutes sauf 31. Sur les jeux de données où les deux corpus couvrent presque toutes les langues d'évaluation, comme FLORES+, MAFAND et SmolSent, la performance du modèle se regroupe dans une plage macro-F<sub>1</sub> relativement étroite. En revanche, sur des ensembles d'évaluation plus larges avec des écarts de couverture plus importants, tels que UDHR et MCS-350, les variantes AFROSCOPE-MODELS atteignent un macro-F<sub>1</sub> moyen de 75,25 par rapport à 67,25 pour les références non-AFROSCOPE-DATA, tandis que le FPR moyen diminue de 0,00101 à 0,00067.

Performance par domaine. La figure 3 montre que la performance du modèle est fortement influencée par la quantité et la distribution des données d'entraînement spécifiques au domaine. Les domaines bien dotés en ressources, tels que Bible, News, Crowdsourcing et Government, obtiennent généralement des scores macro-F<sub>1</sub> par langue élevés, la plupart des langues étant regroupées près du sommet de la distribution. En revanche, les domaines moins riches ou plus hétérogènes présentent un comportement plus faible et moins stable. Le domaine Human Rights ne contient que quelques exemples d'entraînement pour 60 langues, et ses résultats par langue incluent une queue inférieure sévère, avec plusieurs langues obtenant des scores macro-F<sub>1</sub> proches de zéro. Ce schéma aide à expliquer la performance relativement faible sur UDHR, un banc d'essai des droits de l'homme. De même, le domaine Web a une couverture d'apprentissage modérée mais une performance de la queue inférieure nettement plus faible, ce qui suggère que la diversité du domaine et l'hétérogénéité du texte affectent également la robustesse au-delà du seul nombre d'exemples bruts. Dans l'ensemble, ces résultats montrent que la performance de LID dépend à la fois de la couverture linguistique et de la couverture du domaine : les domaines bien représentés dans l'entraînement se généralisent de manière plus fiable, tandis que les domaines peu nombreux ou répartis de manière inégale produisent des performances fragiles pour certaines langues.

p06-01.png

Tableau 4 : Comparaison des systèmes LID dédiés et des LLM de pointe sur le test AFROSCOPE.

p06-02.png

Figure 3 : Scores macro-F<sub>1</sub> par langue à travers les domaines. La taille des bulles correspond aux exemples d'entraînement.

Comparaison avec les LLM de pointe. Étant donné que les LLMs définissent désormais l'état de l'art dans de nombreuses tâches de TAL, nous évaluons trois LLMs de pointe sur AFROSCOPE-DATA test : Gemini-Pro, Claude-4.7-OPUS et GPT-5.4-mini. Les modèles de prompts, le formatage des étiquettes candidates et autres détails d'évaluation sont fournis en Annexe D. Comme le montre le Tableau 4, les trois LLMs accusent un retard substantiel par rapport aux systèmes LID dédiés : le plus performant, Claude-4.7-OPUS, n'atteint que 47.40 F<sub>1</sub> (FPR 0.0041), contre 69.08 pour GlotLID-M et 97.71 pour AFROSCOPE-MODELS. Cet écart suggère que, malgré leurs larges capacités multilingues, les LLM à usage général ne sont pas un substitut aux modèles LID spécialement conçus pour les langues africaines.

## 6 Analyse

Dans cette section, nous analysons les schémas derrière les résultats agrégés du Tableau 2. Nous nous concentrons principalement sur le test AFROSCOPE-DATA car il a la couverture linguistique la plus large, tout en utilisant des ensembles d'évaluation externes pour tester si les mêmes schémas se reproduisent à travers les domaines et les bancs d'essai. Notre analyse aborde deux questions : (i) comment la confusion entre des langues étroitement apparentées affecte-t-elle la performance? et (ii) quelles langues se potentialisent ou interfèrent le plus les unes avec les autres, et comment les relations de famille de langues et la compatibilité des systèmes d'écriture façonnent-elles ces effets ?

## 6.1 Confusabilité dans les langues apparentées

Nous constatons que la confusion des étiquettes est un mode d'échec principal : l'assignation répétée de faux positifs entre une langue étudiée et un petit ensemble d'étiquettes apparentées ou géographiquement proches. Le tableau 5 donne un aperçu des schémas de confusion représentatifs identifiés dans les ensembles d'évaluation. De tels cas sont particulièrement fréquents dans les groupes de macrolangues ISO et les langues ou variétés étroitement apparentées qui partagent un chevauchement lexical et orthographique substantiel. Nous constatons que ces confusions se répètent dans au moins quatre des six ensembles d'évaluation, ce qui indique que les erreurs sont stables dans les jeux de données plutôt que d'être des artefacts isolés de banc d'essai. Parmi les variétés de macrolangues, l'arabe (ara: aeb, ary, arz) et le fulah (ful: fub, fuf, fuv) sont représentatifs. Les couples à forte confusion sont souvent génétiquement liés et géographiquement proches, tels que Lamnso (lns) et Tikar (tik) au Cameroun, et Anii (blo) et Lukpa (dop) au Togo. Ces regroupements représentent une part disproportionnée de faux positifs, suggérant que les modèles ont du mal à discriminer les variétés fines. Ensemble, ces schémas indiquent que de nombreuses erreurs reflètent une véritable similarité linguistique et une granularité des étiquettes plutôt qu'un bruit aléatoire. Nous fournissons d'autres exemples dans l'annexe E.1.

p07-01.png

Tableau 5 : Schémas représentatifs de faux positifs pour les langues hautement confondables. Nous regroupons les cas en confusions liées aux macrolangues et autres groupes de langues à forte confusion. FP rapporte le taux de faux positifs (%), FC rapporte le nombre de faux positifs, et TC énumère les étiquettes cibles les plus fréquentes auxquelles la langue étudiée est incorrectement assignée.

## 6.1.1 Désambiguïsation AFROSCOPE-MIRROR

Pour remédier à ces confusions systématiques, nous introduisons AFROSCOPE-MIRROR, un modèle de plongement contrastif léger utilisé dans une procédure d'inférence hiérarchique. Le modèle LID de base produit d'abord une prédiction à large couverture. Lorsque la prédiction se situe dans un groupe ambigu prédéfini et que la confiance du modèle est inférieure à un seuil τ, AFROSCOPE-MIRROR effectue une étape de désambiguïsation spécifique au groupe en utilisant des plongements spécialisés. Nous construisons AFROSCOPE-MIRROR à partir de AfroLID<sub>AF</sub> et Serengeti<sub>AF</sub>, nos modèles de base les plus performants sur les ensembles d'évaluation externes, et nous l'entraînons avec Mirror-BERT (Liu et al., 2021), un objectif d'apprentissage contrastif non supervisé qui rapproche les représentations sémantiquement similaires tout en éloignant les représentations non liées. Les procédures d'entraînement détaillées et les hyperparamètres se trouvent dans l'annexe E.1.

La figure 4 compare les espaces de plongement produits par Serengeti<sub>AF</sub> et Serengeti<sub>AF + Mirror</sub>, illustrant visuellement une séparation plus claire parmi les étiquettes confondables et un regroupement intra-étiquette plus serré après spécialisation.

Nous évaluons cette stratégie sur les 30 langues confondables du tableau E.2, y compris les langues étudiées et leurs principaux partenaires de confusion, à travers les seuils de confiance. Sur l'ensemble complet, le gain moyen de macro-F<sub>1</sub> est de +1,57 points. Comme le montre le tableau 2, l’ajout d’AFROSCOPE-MIRROR donne des gains constants dans les benchmarks externes : Serengeti<sub>AF + Mirror</sub> s’améliore par rapport à son modèle de base sur les sept ensembles d’évaluation (par exemple, +2,40 sur FLORES+, +3,28 sur UDHR, +2,47 sur Mafand), et AfroLID<sub>AF + Mirror</sub> s’améliore sur cinq des sept ensembles de données. Au niveau de la langue (tableau 6), nous observons des améliorations pour les variétés étroitement liées au sein des regroupements de macro-langues, telles que les variétés arabes (ara) aeb, arq et ary, qui s'améliorent respectivement de +0,63, +0,79 et +0,31, ainsi que la variété swahili (swa) swc (+0,55). Nous observons également des améliorations pour les paires régionales confondables, notamment le kinyarwanda (kin) et le run (+0,71). Cependant, un petit nombre de langues déclinent, notamment le niq (-0,10) et le kbp (-0,14), suggérant que le routage hiérarchique peut introduire une complexité inutile lorsque le modèle de base est déjà fiable pour une étiquette donnée.

p08-01.png

Figure 4 : Visualisation UMAP comparant les espaces de plongement de base Serengeti<sub>AF</sub> (haut) et Serengeti<sub>AF + Mirror</sub> (bas). Nous visualisons quatre groupes : deux macro-langues, l'arabe (ara) et le dinka (din), et deux groupes de confusion Anii (blo) et kinyarwanda (kin). Les plongements spécialisés montrent une séparation améliorée entre les variétés linguistiques étroitement liées.

p08-02.png

Tableau 6 : Exemples de résultats de classification hiérarchique utilisant les plongements AFROSCOPE-MIRROR à travers les seuils de confiance τ. La référence F<sub>1</sub> montre la performance de base de Serengeti ; les colonnes ∆ montrent l'amélioration de F<sub>1</sub> par rapport à la référence. Le texte en gras indique le meilleur F<sub>1</sub> par langue. Les résultats complets sont fournis dans l'annexe E.2.

## 6.2 Synergie de transfert et interférences

Compte tenu des ressources limitées et asymétriques, une LID africaine efficace dépend du transfert interlingue. Nous étudions quelles langues entrent en synergie ou interfèrent le plus, et comment la famille de langues et la compatibilité des systèmes d'écriture façonnent ces effets. Pour quantifier cela, nous adaptons le Bilingual Transfer Score (BTS) (Longpre et al., 2025) à l'identification de la langue. Pour une langue source s et une langue cible t, nous comparons un modèle monolingue entraîné sur les données cibles D<sub>t</sub> à un modèle bilingue entraîné sur D<sub>t</sub> ∪ D<sub>s</sub>, évalué sur un ensemble de test cible mis de côté. Pour la perte d'entropie croisée, où plus bas est mieux, nous définissons:

p08-03.png

afin que les valeurs positives indiquent une amélioration. De façon analogue, pour macro-F<sub>1</sub>, où plus haut est mieux, nous définissons :

p08-04.png

Nous calculons les deux scores sur 30 langues africaines représentatives couvrant cinq groupes de familles.

La figure 5 montre que le transfert interlingue dans la LID africaine est régi par un système d'écriture partagé et une parenté linguistique fine plutôt que par une appartenance familiale grossière. Le co-entraînement produit les plus grands gains F1 pour les cibles à faibles ressources dotées de références monolingues faibles (p. ex., fuv, dyu, bam ; F<sub>1</sub> BTS jusqu'à +0,22), ce qui est cohérent avec un rattrapage de la référence plutôt qu'avec un transfert spécifique à la famille. Point crucial, les relations les plus proches ne sont pas uniformément bénéfiques : les variétés mutuellement intelligibles telles que le groupe arabe (arz, ary, aeb) et la paire mandée bam–dyu améliorent F<sub>1</sub> mais dégradent l'étalonnage de la probabilité, avec un BTS basé sur la perte aussi bas que -0,24. Une régression sur toutes les paires confirme que le système d'écriture et cette relation de cousins confondables—et non la famille de langues—sont les principaux prédicteurs du transfert ; l'appartenance à une famille seule n'est pas significative. Ce compromis exactitude–étalonnage motive la désambiguïsation hiérarchique. Nous rapportons une analyse complète par famille dans l'annexe E.2.

p09-01.png

Figure 5 : Effets de transfert par paires entre les langues africaines, mesurés par (a) F<sub>1</sub>-BTS (exactitude) et (b) loss-BTS (calibration). Les lignes indiquent les langues cibles et les colonnes indiquent les langues sources utilisées pour l'apprentissage conjoint ; les valeurs des cellules montrent le score de transfert, les couleurs chaudes indiquant un transfert positif et les couleurs froides indiquant un transfert négatif. Les barres de couleurs le long des axes indiquent les regroupements de haut niveau des familles de langues. Les cadres en pointillés mettent en évidence des groupes sélectionnés au sein de la même famille ou du même script où le transfert est particulièrement structuré, tels que les variétés arabes, les langues bantoues du Sud, les langues mandées et les variétés fulah. Les deux panneaux partagent une échelle de couleurs symétrique commune ; notez que F<sub>1</sub>-BTS et loss-BTS sont des quantités distinctes, donc une même paire peut gagner en exactitude en (a) tout en perdant en calibration en (b).

## 7 Conclusion

Nous présentons AFROSCOPE, un cadre unifié pour la LID africaine qui combine des données à large couverture, des modèles LID solides, une désambiguïsation ciblée et une analyse linguistique. Nous présentons AFROSCOPE-DATA, un jeu de données à grande échelle couvrant 640 étiquettes linguistiques, que nous utilisons pour entraîner AFROSCOPE-MODELS, une famille de modèles LID africains qui surpassent les références précédentes axées sur l'Afrique dans le cadre d'évaluations internes et externes.

Pour remédier aux confusions persistantes entre les langues et variétés étroitement apparentées, nous proposons une approche hiérarchique d'inférence basée sur AFROSCOPE-MIRROR, un modèle de plongement spécialisé pour les groupes de langues fréquemment confondues. Sur l'ensemble complet des groupes de confusion identifiés, cette approche améliore le macro-F<sub>1</sub> de +1,57 points en moyenne.

Enfin, notre analyse de transfert montre que le transfert de la LID africaine est façonné par le système d'écriture, la parenté familiale à grain fin et la confusabilité plutôt que par l'appartenance familiale grossière. Ces relations peuvent améliorer les performances à faibles ressources tout en dégradant l'étalonnage, en motivant une désambiguïsation ciblée avec AFROSCOPE-MIRROR. Nous espérons qu'AFROSCOPE, AFROSCOPE-DATA et AFROSCOPE-MODELS soutiendront un TAL africain fiable et les travaux futurs sur les variétés fines, les changements de domaine et les textes multilingues mélangés.

## Limites

Nous notons plusieurs limitations de l'étude actuelle.

1. Texte en langues mixtes et à alternance codique. Notre formulation traite chaque instance comme appartenant à une seule étiquette de langue. Cela ne saisit pas pleinement les phénomènes importants dans le paysage linguistique africain, y compris l'alternance codique, les documents en langues mixtes, les pratiques de translanguaging et les variétés de contact telles que les pidgins et les créoles. Étendre AFROSCOPE à l'identification de la langue multi-étiquettes, au niveau du document ou au niveau des segments est une direction importante pour les travaux futurs. De même, la granularité à laquelle les langues sont annotées est inégale à travers nos sources de données, et dans certains cas, des variétés étroitement liées ou des langues distinctes peuvent être confondues sous une seule étiquette. Une vérification plus minutieuse de ces décisions d'étiquetage, en veillant à ce que les distinctions linguistiques soient établies de manière cohérente et appropriée, est nécessaire, mais dépasse la portée de ce travail.

2. Métadonnées linguistiques et choix de classification. AFROSCOPE-DATA s'appuie sur des catalogues externes, principalement Ethnologue, pour attribuer des identificateurs de langue, des regroupements généalogiques et des métadonnées de système d'écriture. Des ressources alternatives, telles que Glottolog, peuvent différer en termes de classification, de dénomination, de traitement des macrolangues et de hiérarchie des familles. Ces choix peuvent affecter les analyses qui dépendent de la proximité généalogique ou de la compatibilité des systèmes d'écriture. Les travaux futurs devraient évaluer la sensibilité aux sources de métadonnées alternatives et fournir des correspondances entre les normes de catalogage.

3. Routage et étalonnage basés sur la confiance. Notre méthode de désambiguïsation hiérarchique repose sur la confiance du modèle pour décider quand invoquer l'étape de raffinement spécifique au groupe. Bien que cela améliore les performances sur de nombreuses étiquettes ambiguës, les gains ne sont pas uniformes entre les langues ou les seuils, et certains cas présentent une dégradation. L'amélioration de l'étalonnage des probabilités et l'apprentissage d'une politique de routage, plutôt que de s'appuyer sur des seuils de confiance fixes, peuvent encore augmenter la robustesse.

4. Déséquilibre de domaine et de source. Bien qu'AFROSCOPE-DATA améliore la diversité des domaines par rapport aux ressources LID africaines antérieures, certains domaines restent substantiellement plus petits ou plus hétérogènes que d'autres. En conséquence, les performances peuvent encore être fragiles pour les domaines avec des données d'entraînement limitées ou une variation interne élevée, comme les textes web, les documents sur les droits de l'homme ou le contenu généré par les utilisateurs de manière informelle. Les travaux futurs devraient élargir les données spontanées dans les domaines sous-représentés et évaluer la robustesse en cas de changement de domaine.

## Remerciements

Nous reconnaissons le soutien du Canada Research Chairs (CRC), de CLEAR Global pour le financement de la Fondation Gates, du Conseil de recherches en sciences naturelles et en génie du Canada (CRSNG; RGPIN-2026-07098), du Conseil de recherches en sciences humaines du Canada (CRSH; 895-2020-1004), de la Fondation canadienne pour l'innovation (FCI; 37771), de l'Alliance de recherche numérique du Canada, et de UBC ARC-Sockeye. Les constatations et conclusions contenues dans ce travail sont celles des auteurs et ne reflètent pas nécessairement les positions ou les politiques des bailleurs.

## Notes

1 https://github.com/UBC-NLP/AfroScope

† Nous réduisons l'échantillon à 100 exemples par langue pour réduire les coûts d'inférence.

3 https://alliancecan.ca

4 https://arc.ubc.ca/ubc-arc-sockeye

5 https://github.com/cambridgeltl/mirror-bert

## Références

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12798–12823, Bangkok, Thailand. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Milind Agarwal, Md Mahfuz Ibn Alam, and Antonios Anastasopoulos. 2023. LIMIT: Language identification, misidentification, and translation using hierarchical models in 350+ languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14496–14519, Singapore. Association for Computational Linguistics.

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Tuka Alhanai, Adam Kasumovic, Mohammad M Ghassemi, Aven Zitzelberger, Jessica M Lundin, and Guillaume Chabot-Couture. 2025. Bridging the gap: enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, pages 27802–27812.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, et al. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. Paracrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett and Brendan O'Connor. 2017. Racial disparity in natural language processing: A case study of social media african-american english. arXiv preprint arXiv:1707.00061.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Djibrila Diane, Solo Farabado Cissé, Koulako Moussa Doumbouya, Edoardo Ferrante, Alessandro Guasoni, Christopher Homan, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, Muhammad Ravi Shulthan Habibi, Sina Ahmadi, Anthony Munthali, Jonathan Mingfei Liu, and Jonathan Eng. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. In Proceedings of the Tenth Conference on Machine Translation, pages 1103–1123, Suzhou, China. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Ona de Gibert, Graeme Nail, Nikolay Arefyev, Marta Bañón, Jelmer van der Linde, Shaoxiong Ji, Jaume Zaragoza-Bernabeu, Mikko Aulamo, Gema Ramírez-Sánchez, Andrey Kutuzov, Sampo Pyysalo, Stephan Oepen, and Jörg Tiedemann. 2024. A new massive multilingual dataset for high-performance language technologies. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 1116–1128, Torino, Italia. ELRA and ICCL.

Bernardt Duvenhage, Mfundo Ntini, and Phala Ramonyai. 2017. Improved text language identification for the south african languages. In 2017 Pattern Recognition Association of South Africa and Robotics and Mechatronics (PRASA-RobMech), pages 214–218. IEEE.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2021. Ethnologue: Languages of the World, 24th edition. SIL International, Dallas, Texas.

AbdelRahim A. Elmadany, Sang Yun Kwon, Hawau Olamide Toyin, Alcides Alcoba Inciarte, Hanan Aldarmaki, and Muhammad Abdul-Mageed. 2025. Voice of a continent: Mapping Africa's speech technology frontier. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 11028–11050, Suzhou, China. Association for Computational Linguistics.

Negar Foroutan, Jakhongir Saydaliev, Grace Kim, and Antoine Bosselut. 2026. ConLID: Supervised contrastive learning for low-resource language identification. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6693–6708, Rabat, Morocco. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

B. Heine and D. Nurse. 2000. African Languages: An Introduction. Cambridge University Press.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. arXiv preprint arXiv:2506.02280.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schuetze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155–6218, Singapore. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Alex Wang, Abdul Wahab, Naman Goyal, Noah Constant, Xinying Chen, Guillaume Wenzek, Vishrav Chaudhary, Francisco Guzmán, Philipp Koehn, Ondřej Bojar, Christian Federmann, Nizar Habash, Yulia Tsvetkov, Holger Schwenk, and Alexis Conneau. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 6825–6843.

Hugo Laurençon, Lucile Saulnier, Thomas Wang, Christopher Akiki, Albert Villanova del Moral, Teven Le Scao, Leandro Von Werra, Chenghao Mou, Eduardo González Ponferrada, Huu Nguyen, Jörg Frohberg, Mario Šaško, Quentin Lhoest, Angelina McMillan-Major, Gerard Dupont, Stella Biderman, Anna Rogers, Loubna Ben allal, Francesco De Toni, Giada Pistilli, Olivier Nguyen, Somaieh Nikpoor, Maraim Masoud, Pierre Colombo, Javier de la Rosa, Paulo Villegas, Tristan Thrush, Shayne Longpre, Sebastian Nagel, Leon Weber, Manuel Muñoz, Jian Zhu, Daniel Van Strien, Zaid Alyafeai, Khalid Almubarak, Minh Chien Vu, Itziar Gonzalez-Dios, Aitor Soroa, Kyle Lo, Manan Dey, Pedro Ortiz Suarez, Aaron Gokaslan, Shamik Bose, David Adelani, Long Phan, Hieu Tran, Ian Yu, Suhas Pai, Jenny Chim, Violette Lepercq, Suzana Ilic, Margaret Mitchell, Sasha Alexandra Luccioni, and Yacine Jernite. 2022. The bigscience roots corpus: A 1.6tb composite multilingual dataset. In Advances in Neural Information Processing Systems, volume 35, pages 31809–31826. Curran Associates, Inc.

Jeffrey Li, Alex Fang, Georgios Smyrnis, Maor Ivgi, Matt Jordan, Samir Gadre, Hritik Bansal, Etash Guha, Sedrick Keh, Kushal Arora, Saurabh Garg, Rui Xin, Niklas Muennighoff, Reinhard Heckel, Jean Mercat, Mayee Chen, Suchin Gururangan, Mitchell Wortsman, Alon Albalak, Yonatan Bitton, Marianna Nezhurina, Amro Abbas, Cheng-Yu Hsieh, Dhruba Ghosh, Josh Gardner, Maciej Kilian, Hanlin Zhang, Rulin Shao, Sarah Pratt, Sunny Sanyal, Gabriel Ilharco, Giannis Daras, Kalyani Marathe, Aaron Gokaslan, Jieyu Zhang, Khyathi Chandu, Thao Nguyen, Igor Vasiljevic, Sham Kakade, Shuran Song, Sujay Sanghavi, Fartash Faghri, Sewoong Oh, Luke Zettlemoyer, Kyle Lo, Alaaeldin El-Nouby, Hadi Pouransari, Alexander Toshev, Stephanie Wang, Dirk Groeneveld, Luca Soldaini, Pang Wei Koh, Jenia Jitsev, Thomas Kollar, Alexandros G. Dimakis, Yair Carmon, Achal Dav, Ludwig Schmidt, and Vaishaal Shankar. 2024. Datacomp-lm: in search of the next generation of training sets for language models. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Fangyu Liu, Ivan Vulić, Anna Korhonen, and Nigel Collier. 2021. Fast, effective, and self-supervised: Transforming masked language models into universal lexical and sentence encoders. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1442–1459, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Shayne Longpre, Sneha Kudugunta, Niklas Muennighoff, I Hsu, Isaac Caswell, Alex Pentland, Sercan Arik, Chen-Yu Lee, Sayna Ebrahimi, et al. 2025. Atlas: Adaptive transfer scaling laws for multilingual pretraining, finetuning, and decoding the curse of multilinguality. arXiv preprint arXiv:2510.22037.

Paul McNamee. 2005. Language identification: a solved problem suitable for undergraduate instruction. J. Comput. Sci. Coll., 20(3):94–101.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

Tolúlp Ògúnrmí, Christopher D. Manning, and Dan Jurafsky. 2023. Multilingual self-supervised speech representations improve the speech recognition of low-resource African languages with code-switching. In Proceedings of the 6th Workshop on Computational Approaches to Linguistic Code-Switching, pages 83–88, Singapore. Association for Computational Linguistics.

Jessica Ojo, Zina Kamel, and David Ifeoluwa Adelani. 2025. Divers-bench: Evaluating language identification across domain shifts and code-switching. arXiv preprint arXiv:2509.17768.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Kayode Olaleye, Arturo Oncevay, Mathieu Sibue, Nombuyiselo Zondi, Michelle Terblanche, Sibongile Mapikitla, Richard Lastrucci, Charese Smiley, and Vukosi Marivate. 2025. AfroCS-xs: Creating a compact, high-quality, human-validated code-switched dataset for African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33391–33410, Vienna, Austria. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, et al. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2021. Wikimatrix: Mining 135m parallel sentences in 1620 language pairs from wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361.

Pedro Ortiz Suarez, Laurie Burchell, Catherine Arnett, Rafael Mosquera, Sara Hincapié Monsalve, Thom Vaughan, Damian Stewart, Malte Ostendorff, Idris Abdulmumin, Vukosi Marivate, Shamsuddeen Hassan Muhammad, Atnafu Lambebo Tonja, Hend Al-Khalifa, Nadia Ghezaiel Hammouda, Verrah Akinyi Otiende, Tack Hwa Wong, Jakhongir Saydaliev, Melika Nobakhtian, Muhammad Ravi Shulthan Habibi, Chalamalasetti Kranti, Carol Muchemi, Khang Nguyen, Faisal Muhammad Adam, Luis Frentzen Salim, Reem Alqifari, Cynthia Jayne Amol, Joseph Marvin Imperial, Ilker Kesen, Ahmad Mustafid, Pavel Stepachev, Leshem Choshen, David Anugraha, Hamada Nayel, Seid Muhie Yimam, Vallerie Alexandra Putra, My Chiffon Nguyen, Azmine Toushik Wasi, Gouthami Vadithya, Rob van der Goot, Lanwenn ar C'horr, Karan Dua, Andrew Yates, Mithil Bangera, Yeshil Bangera, Hitesh Laxmichand Patel, Shu Okabe, Fenal Ashokbhai Ilasariya, Dmitry Gaynullin, Genta Indra Winata, Yiyuan Li, Juan Pablo Martínez, Amit Agarwal, Ikhlasul Akmal Hanif, Raia Abu Ahmad, Esther Adenuga, Filbert Aurelian Tjiaranata, Weerayut Buaphet, Michael Anugraha, Sowmya Vajjala, Benjamin L Rice, Azril Hafizi Amirudin, Jesujoba Oluwadara Alabi, Srikant Panda, Yassine Toughrai, Bruhan Kyomuhendo, Daniel Ruffinelli, Akshata, Manuel Goulão, Ej Zhou, Ingrid Gabriela Franco Ramirez, Cristina Aggazzotti, Konstantin Dobler, Jun Kevin, Quentin Pagès, Nicholas Andrews, Nuhu Ibrahim, Mattes Ruckdeschel, Amr Keleg, Mike Zhang, Casper Rufaro Muziri, Saron Samuel, Sotaro Takeshita, Kun Kerdthaisong, Luca Foppiano, Rasul Dent, Tommaso Green, Ahmad Mustapha Wali, Kamohelo Makaaka, Vicky Feliren, Inshirah Idris, Hande Celikkanat, Abdulhamid Abubakar, Jean Maillard, Benoît Sagot, Thibault Clérice, Kenton Murray, and Sarah K. K. Luger. 2026. CommonLID: Re-evaluating state-of-the-art language identification performance on web data. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33063–33080, San Diego, California, United States. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Ansari Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, Hanqi Jiang, et al. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. arXiv preprint arXiv:2412.04497.

## Annexes

Les appendices suivants fournissent des documents supplémentaires complets soutenant les principales conclusions de ce travail. Nous incluons une revue de la littérature élargie, des descriptions détaillées des ensembles de données et des modèles, une discussion plus approfondie de la configuration expérimentale et des analyses et discussions supplémentaires.

§A: Examen plus approfondi de la littérature

§B : Curation des données & prétraitement

§C: Modèles de référence

§E : Discussions

## A Revue de la littérature

## A.1 Diversité linguistique de l'Afrique.

De nombreuses langues africaines sont agglutinantes (par exemple, le swahili, le zoulou), ce qui complique la tokenisation et l'analyse syntaxique (Abdulmumin et al., 2024 ; Hussen et al., 2025), tandis que la communication quotidienne implique souvent une alternance codique avec l'anglais et d'autres langues (Ògúnrmí et al., 2023).

Des jeux de données comme AfroCS-xs démontrent que de petites ressources de haute qualité peuvent améliorer les performances des LLM sur les tâches d'alternance codique (Olaleye et al., 2025). Des modèles tels que Afrolid, SERENGETI et Cheetah démontrent la faisabilité de la modélisation massivement multilingue pour les langues africaines (Adebara et al., 2022, 2023, 2024). Des bancs d'essai incluant Sahara (Adebara et al., 2025), SimbaBench (Elmadany et al., 2025), IrokoBench (Adelani et al., 2025), et AfroBench (Ojo et al., 2023).

## A.2 Authenticité des données.

Les études de corpus multilingues tels que ParaCrawl (Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021) et mC4 (Xue et al., 2021) révèlent des erreurs répandues, des données mal étiquetées et des codes linguistiques ambigus (Kreutzer et al., 2022). Par exemple, Alabi et al. (2020) ont montré que de nombreux plongements fastText étaient fortement mal étiquetés avec des mots d'autres langues. Une mauvaise authenticité des données compromet directement la représentation culturelle, car les données inexactes ou mal étiquetées ne parviennent pas à saisir les contextes linguistiques et culturels nuancés inhérents aux langues à faibles ressources (Zhong et al., 2024). Aborder ces problèmes de qualité est essentiel pour construire des technologies linguistiques fiables (Alhanai et al., 2025; Ojo et al., 2023).

## B Curation et échantillonnage des données

## B.1 Curation des données

Nous dédupliquons les phrases dans toutes les sources pour nous assurer que chaque exemple apparaît au plus une fois dans AFROSCOPE-DATA. Nous partitionnons ensuite les données en partitions d'entraînement, de développement et de test, en effectuant une déduplication avant la partition afin qu'aucune phrase ne soit partagée entre les partitions. Nous nous assurons que chaque phrase est écrite dans le système d'écriture correct, en nous basant sur les bases de données des systèmes d'écriture d'Ethnologue (Eberhard et al., 2021). Lors de l'échantillonnage par température, nous fixons le nombre maximum de phrases à 10M phrases. Les ensembles résultants contiennent 5 952 573 phrases pour l'entraînement, 463 875 pour le développement et 232 563 pour le test. La liste complète des langues prises en charge par AFROSCOPE, ainsi que le nombre de phrases par langue, est fournie dans les tableaux E.5–E.8.

Ci-dessous, nous décrivons les sources utilisées pour construire AFROSCOPE-DATA.

## Corpus d'entraînement

GlotLID-C. Nous extrayons 523 langues africaines de GlotLID-C, une collection couvrant 2 099 langues dans le monde (Kargaran et al., 2023).

AfroLID. Un ensemble de données Web multi-domaines organisé manuellement couvrant 513 langues africaines (Adebara et al., 2022).

SimbaText. Données textuelles dérivées de la parole couvrant 103 langues africaines, initialement collectées pour l'identification de la parole et de la langue (Elmadany et al., 2025).

## Ensembles de données d'évaluation

FLORES+. Des phrases traduites professionnellement dans 200 langues, fournissant un référentiel propre et standardisé, en particulier pour les langues à faibles ressources (NLLB Team et al., 2024).

MAFAND. Données auditées manuellement à partir d'articles de presse, de Wikipédia et de textes religieux couvrant 55 langues africaines (Adelani et al., 2022).

SMOL. Jeu de données de référence multilingue composé de données traduites professionnellement au niveau des phrases et des documents pour 115 LRL (Caswell et al., 2025).

MCS-350. Histoires pour enfants parallèles dans 151 langues africaines, tirées d'une collection multilingue de 50 000 textes dans plus de 350 langues (Agarwal et al., 2023).

UDHR. La Déclaration universelle des droits de l’homme, traduite dans un large éventail de langues (Kargaran et al., 2023).

CommonLID. Données parallèles traduites professionnellement pour 115 langues sous-représentées (Suarez et al., 2026).

## B.2 Classification de domaine.

Nous attribuons des domaines en faisant correspondre les mots-clés trouvés dans les métadonnées associées à chaque phrase, en suivant le schéma de catégorisation de (Kargaran et al., 2023). Le tableau B.2 répertorie les correspondances de mots clés spécifiques.

p16-01.png

Tableau B.1 : Exemples d'identifiants de métadonnées au niveau de la phrase utilisés pour l'attribution de domaine.

## C Hyperparamètres d'entraînement pour les modèles de référence

Pour isoler l'effet des données d'entraînement, nous entraînons ou réglons finement des architectures de modèles comparables sur chaque source TRAIN lorsque cela est applicable. Cela nous permet d'évaluer si les gains proviennent de l'architecture du modèle, du corpus d'entraînement ou de leur interaction. Comme SimbaText est sensiblement plus petit que les autres sources d'entraînement, nous le fusionnons avec AfroLID pour former une source d'entraînement combinée, AfroSimba. AfroLID et Serengeti sont des variantes XLM-RoBERTa, et Cheetah est un modèle basé sur T5.

## C.1 Modèles neuronaux

Nous utilisons les hyperparamètres du tableau D.1 pour AfroLID (Adebara et al., 2022) et Serengeti (Adebara et al., 2023) (les deux variantes XLM-R), et le tableau D.2 pour Cheetah (Adebara et al., 2024).

p16-02.png

Tableau B.2 : Mots-clés extraits des métadonnées des jeux de données pour associer les sources aux catégories de domaines.

## D Évaluation des LLMs Open-Source

## D.1 Invites pour modèles open source

La figure D.1 montre le modèle d'invite utilisé pour obtenir des prédictions de langue à partir des LLM. Nous fournissons les étiquettes ISO 639-3 candidates dans la requête et demandons au modèle de retourner uniquement le code de langue. Pour réduire le coût d'inférence, nous réduisons les exemples de chaque langue à 100 exemples par langue.

p16-03.png

Tableau D.1 : Hyperparamètres d'entraînement pour Afrolid et Serengeti.

p16-04.png

Tableau D.2 : Hyperparamètres d'entraînement pour le modèle Cheetah.

## E Discussions

## E.1 Confusabilité dans des langues apparentées

Pour étudier les langues avec un FPR élevé, nous isolons les langues avec des scores inférieurs à F<sub>1</sub> 90 dans tous les ensembles de données d'évaluation et identifions les trois erreurs de classification les plus fréquentes pour chacune afin de former des groupes de confusion. Cette analyse produit 13 groupes distincts comprenant 30 langues au total. Nous constatons que ces confusions proviennent principalement de structures de macrolangues (p. ex., ful vs. fub) ou de proximité géographique (p. ex., bsq vs. bas). Le tableau E.2 détaille la composition de tous les groupes de confusion, et nous rapportons les améliorations de performance correspondantes pour chaque langue individuelle.

p17-01.png

Figure D.1 : Modèle d'invite utilisé pour l'identification de la langue basée sur les LLM.

Procédure d'entraînement de Mirror-BERT Nous suivons les procédures du dépôt github officiel de Mirror-BERT. Nous utilisons Serengeti<sub>AF</sub> pour cette expérience car c'est notre modèle le plus performant. Le tableau E.1 montre les hyperparamètres que nous utilisons pour entraîner AFROSCOPE-MIRROR. Nous voyons dans la figure 4 que les espaces d'étiquettes de Serengeti<sub>AF + Mirror</sub> montrent une bien meilleure séparation dans les espaces de plongement que Serengeti<sub>AF</sub>.

p17-02.png

Tableau E.1 : Hyperparamètres d'entraînement pour le modèle Mirror-BERT.

## E.2 Synergie de transfert et interférences

Nous adaptons le Bilingual Transfer Score (BTS) (Longpre et al., 2025) à l'identification de la langue. Pour une source s et une cible t, nous comparons un modèle monolingue entraîné sur les données cibles D<sub>t</sub> avec un modèle bilingue entraîné sur D<sub>t</sub> ∪ D<sub>s</sub>, évalué sur un ensemble de test cible mis de côté. Pour la perte d'entropie croisée, où plus bas est mieux, nous définissons:

p17-03.png

afin que les valeurs positives indiquent une amélioration. Pour macro-F<sub>1</sub>, où plus haut est mieux, nous définissons :

p17-04.png

## E.2.1 Sélection des langues

Nous sélectionnons 30 langues couvrant cinq groupes. Pour couvrir une gamme de distances généalogiques, nous regroupons les langues éligibles (celles ayant au moins 10 000 phrases) par leur hiérarchie familiale partagée et conservons les groupes qui contiennent des paires confondables documentées, tirées de notre analyse des faux positifs (Appendice E.1). Cela donne des grappes de variétés mutuellement intelligibles – les dialectes arabes (arz, ary, aeb), les variétés de Fula (fub, fuv, fuh, fuq, fue) et le couple de Mande (bam, dyu) – ainsi que des langues de même famille plus éloignées et des groupes externes non apparentés (plt, afr, sag). La figure E.1 montre la parenté fine des langues sélectionnées à travers la hiérarchie de la famille.

## E.2.2 Configuration expérimentale

Chaque langue fournit 1 000 phrases cibles et un ensemble de test mis de côté ; les modèles bilingues reçoivent 200 phrases de fond de toutes les autres langues, de sorte que tous les modèles partagent un espace d'étiquettes. Nous effectuons le réglage fin de Serengeti<sub>AF</sub> pour les 30 références monolingues (médiane sur trois graines) et les 435 paires de langues (une graine), ce qui donne une matrice de transfert directionnel de 30 X 30 par mesure.

Les gains de F<sub>1</sub> suivent la marge de progression. Les valeurs F<sub>1</sub>-BTS les plus élevées se produisent pour les références les plus faibles—fuv (0.62), fuq (0.53), dyu (0.69), bam (0.73)—qui s'améliorent à partir de presque toute source (bam→dyu = +0.22, fub→fuv = +0.16; Tableau E.3). F<sub>1</sub>-BTS est corrélé avec la marge de progression cible (r = 0,60), indiquant un rattrapage de langues peu dotées plutôt qu'un transfert spécifique à la famille ; les références fortes (kin, xho, tso, tsn, toutes > 0,98) affichent un BTS proche de zéro.

Les cousins dégradent l'étalonnage. Le signal le plus clair se trouve dans la loss-BTS. Les variétés arabes forment un bloc de loss-BTS négative (aeb→ary = -0,24, aeb→arz = -0,18, ary→aeb = -0,15), et la paire mandé reproduit ce phénomène (dyu→bam = -0,17). Tous montrent un F<sub>1</sub>-BTS positif: le co-entraînement de variétés mutuellement intelligibles choisit la bonne étiquette mais répartit la masse de probabilité sur le cousin, augmentant l'entropie croisée. Ce compromis est visible sur la figure E.2, où les paires cousines se trouvent dans la région de gain mutuel sous F<sub>1</sub> mais la région de perte mutuelle sous entropie croisée. Bambara (bam) et Jula (dyu) sont des variétés mandingues adjacentes parlées à travers le Mali, la Côte d'Ivoire et le Burkina Faso (Eberhard et al., 2021), donc cette interférence est attendue.

Le système d'écriture conditionne le transfert. Le transfert substantiel est limité aux paires de même système d'écriture : 78 % des changements de F<sub>1</sub> avec |BTS| ≥ 0,05 et tous les changements d'étalonnage avec |BTS| ≥ 0,10 se produisent au sein d'un système d'écriture (tableau E.4). En contrôlant la marge de progression et le statut de cousin, le système d'écriture partagé prédit indépendamment une plus grande magnitude de transfert F<sub>1</sub> (β = +0,005). L'exception est le rattrapage des langues peu dotées, où les cibles Fula faibles s'améliorent à partir de n'importe quelle source. Les systèmes d'écriture distinctifs avec des références fortes, comme la paire éthiopienne amh–tir (> 0,99), montrent un transfert négligeable (moyenne |BTS<sup>L</sup>| = 0,006), car la distinction orthographique ne laisse aucune confusion à résoudre.

La distance limite l'effet. Les paires de familles différentes présentent un loss-BTS proche de zéro (moyenne de distance-5 = +0,002, n = 472). La régression de loss-BTS sur la distance généalogique d et d<sup>2</sup> donne un U inversé significatif (β<sub>d</sub> = +0,015, β<sub>d²</sub> = −0,002) : les cousins à distance-0 sont uniquement négatifs (moyenne = -0,029), toutes les distances plus grandes sont proches de zéro. F<sub>1</sub>-BTS ne montre aucun schéma de distance, masqué par la saturation du plafond.

p19-01.png

Tableau E.2 : Résultats de classification hiérarchique utilisant les plongements AFROSCOPE-MIRROR à travers les seuils de confiance disponibles (τ = 0,75, 0,85, 0,95). La référence F<sub>1</sub> montre la performance de base de Serengeti ; les colonnes ∆ montrent l'amélioration par rapport à la référence. Le texte en gras indique la meilleure performance par langue.

p20-01.png

Figure E.1 : Répartition des langues entre les grands groupes linguistiques, les sous-familles intermédiaires et les groupes plus fins, en tenant compte de leurs relations génétiques.

p20-02.png

Figure E.2 : Symétrie de transfert directionnel pour (a) F<sub>1</sub>-BTS et (b) loss-BTS. Chaque point représente une paire de langues ; les axes montrent le BTS dans chaque direction, et la ligne en pointillés marque une symétrie parfaite. Les cousins confondables (encerclés) se situent dans la région de gain mutuel (en haut à droite) sous F<sub>1</sub> mais dans la région de perte mutuelle (en bas à gauche) sous l'entropie croisée, illustrant le compromis exactitude–calibrage ; les points hors diagonale indiquent un transfert asymétrique.

p21-01.png

Tableau E.3 : Plus grands événements de transfert de F<sub>1</sub>. Les cousins confondables améliorent F<sub>1</sub> tout en dégradant le calibrage (BTS<sup>L</sup> négatif).

p21-02.png

Tableau E.4 : Magnitude moyenne de transfert par paire de systèmes d'écriture. Les paires intra-système d'écriture (en gras) dominent ; le bloc intra-arabe porte les plus grands effets de calibration.

p22-01.png

Tableau E.5 : Langues couvertes dans AFROSCOPE-DATA – Partie I.

p23-01.png

Tableau E.6 : Langues couvertes dans AFROSCOPE-DATA – Partie II.

p24-01.png

Tableau E.7 : Langues couvertes dans AFROSCOPE-DATA – Partie III.

p25-01.png

Tableau E.8 : Langues couvertes dans AFROSCOPE-DATA – Partie IV.

p26-01.png

Tableau E.9 : Langues couvertes dans AFROSCOPE-DATA – Partie V.
