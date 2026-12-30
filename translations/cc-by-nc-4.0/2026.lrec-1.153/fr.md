> Machine translation (fr) of "DATASHI: A Parallel English–Tashlhiyt Corpus for Orthography Normalization and Low-Resource Language Processing." by Nasser-Eddine Monir, Zakaria Baou, https://aclanthology.org/2026.lrec-1.153/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## DATASHI : un corpus parallèle anglais-tachelhit pour la normalisation de l'orthographe et le traitement des langues peu dotées.

Nasser-Eddine Monir, Zakaria Baou

**Affiliations**  
Nasser-Eddine Monir1, Zakaria Baou2  
1Université de Lorraine, CNRS, Inria, LORIA, F-54000 Nancy, France  
2ISIMA, Université Clermont Auvergne, 63178 Aubière, France  
, 

## Résumé

DATASHI est un nouveau corpus parallèle anglais–tachelhit qui comble une lacune critique dans les ressources informatiques pour les langues amazighes. Il contient 5 000 paires de phrases, y compris un sous-ensemble de 1 500 phrases avec des versions standardisées par les experts et non standard générées par les utilisateurs, permettant une étude systématique de la diversité orthographique et de la normalisation. Cette double conception prend en charge les tâches de TAL basées sur du texte, telles que la tokenisation, la traduction et la normalisation, et sert également de base à la collecte de données de parole lue et à l'alignement multimodal. Des évaluations complètes avec des grands modèles de langage à l'état de l'art (GPT-5, Claude-Sonnet-4.5, Gemini-2.5-Pro, Mistral, Qwen3-Max) montrent des améliorations claires des invites zero-shot aux invites few-shot, avec Gemini-2.5-Pro atteignant les taux d'erreur les plus bas au niveau des mots et des caractères et exhibant une robuste généralisation interlingue. Une analyse fine des opérations d'édition – suppressions, substitutions et insertions – à travers les classes phonologiques (géminées, emphatiques, uvulaires et pharyngées) met en évidence les sensibilités spécifiques des modèles aux caractéristiques marquées du tachelhit et fournit de nouvelles informations diagnostiques pour la normalisation de l'orthographe amazighe à faibles ressources.

## Mots-clés

Corpus, langues à faibles ressources, normalisation orthographique, tachelhit

## 1. Introduction

Le tachelhit — également connu dans la littérature sous les noms de Tashelhiyt ou Shilha — est l'une des trois principales variétés amazighes parlées au Maroc, aux côtés du tamazight de l'Atlas central et du Tarifit. Il appartient à la famille des langues afro-asiatiques et est principalement utilisé dans les régions méridionales du Maroc, du Haut Atlas à la région du Sous. Bien qu'il soit parlé par plusieurs millions de personnes, le tachelhit reste notablement sous-représenté dans les ressources numériques et les recherches computationnelles. Selon des enquêtes récentes sur les technologies linguistiques amazighes (Akallouch et al., 2025), la distribution globale des jeux de données de traitement automatique des langues (TAL) entre les dialectes est très inégale car le tachelhit ne reçoit qu'une couverture limitée, ce qui entraîne un écart de performance de 20 à 25 % dans les systèmes multilingues ou inter-dialectaux.

La création de ressources informatiques dédiées au tachelhit est essentielle pour faire progresser les technologies basées sur le texte. La plupart des jeux de données existants sont soit trop petits, soit trop thématiquement restreints, soit insuffisamment standardisés pour soutenir une évaluation robuste et la reproductibilité. Le corpus DATASHI comble cette lacune en fournissant des données parallèles anglais–tachelhit capturant à la fois l'écriture non standard générée par les utilisateurs et les équivalents standardisés par les experts. Cette double représentation est précieuse pour développer des modèles de normalisation et évaluer comment la variation orthographique affecte les tâches de TAL en aval telles que la traduction, la tokenisation et la modélisation du langage.

À un niveau plus large, les corpus qui encodent explicitement la diversité orthographique améliorent non seulement le traitement basé sur le texte, mais facilitent également le transfert inter-domaines vers les technologies liées à la parole. Une normalisation de texte cohérente améliore la modélisation de la prononciation, l'alignement forcé et la construction de lexique—des composants clés pour la construction de systèmes de reconnaissance automatique de la parole ou de synthèse vocale dans des contextes peu dotés. En ce sens, bien que DATASHI soit principalement une ressource textuelle, sa conception standardisée permet une extension systématique vers la collecte de données de parole lue.

Cet objectif double s'inscrit dans le cadre des efforts plus larges de documentation linguistique des langues peu dotées, où les jeux de données multimodaux unifiés se sont révélés cruciaux pour accélérer le développement à la fois du traitement automatique des langues (TAL) et des technologies de la parole (Adda et al., 2022; Besacier et al., 2014). Des initiatives multilingues récentes telles que GlobalPhone (Schultz, 2002), CMU Wilderness (Black, 2019) et BABEL (Gales et al., 2014) ont montré que la création de ressources équilibrées et linguistiquement informées entre les modalités peut réduire considérablement les goulots d'étranglement liés à la rareté des données. Cependant, pour les langues amazighes — et surtout pour le tachelhit — aucune ressource comparable n'existe actuellement qui fournisse un texte propre et normalisé adapté à la modélisation au niveau des phonèmes ou à l'alignement multimodal.

Le document est organisé comme suit. La section 2 passe en revue les travaux antérieurs et les défis clés en TAL du tachelhit. La section 3 présente le corpus DATASHI et sa conception linguistique. La section 4 détaille le cadre de normalisation orthographique. La section 5 décrit la configuration de l'évaluation, et la section 6 présente les résultats et les analyses phonologiques avant de conclure avec les orientations futures dans la section 7.

## 2. Contexte

## 2.1. TAL de l'amazighe et du tachelhit

Les langues amazighes (berbères) marocaines restent parmi les langues les plus sous-dotées en traitement automatique des langues. Les ressources numériques existantes sont rares, inégalement réparties et manquent de grands corpus annotés ou d'outils de traitement standardisés (Ataa Allah et Boulaknadel, 2012; Akallouch et al., 2025). Les jeux de données disponibles ciblent principalement l'étiquetage morpho-syntaxique, la reconnaissance d'entités nommées et les petits corpus parallèles, mais restent insuffisants pour l'entraînement et l'évaluation de grands modèles (Maarouf, 2025; Amri et Zenkouar, 2017).

Les travaux informatiques ont produit un nombre limité d'analyseurs morphologiques, de systèmes OCR pour le tifinagh, et de modèles expérimentaux de traduction automatique, bien que les développements existants restent de petite envergure, spécifiques au domaine, et rarement intégrés dans des pipelines TAL de bout en bout (Akallouch et al., 2025). Les enquêtes exhaustives identifient de manière constante la richesse morphologique, l'hétérogénéité dialectale et la variation orthographique comme principales barrières aux progrès. De plus, la distribution des ressources reste asymétrique : le tamazight marocain standard bénéficie de jeux de données comparativement plus importants, tandis que les variétés tachelhit et tarifit restent gravement sous-représentées (Amri et Zenkouar, 2017).

Pour le tachelhit, les investigations linguistiques documentent sa morphologie particulièrement complexe, incluant des processus non concaténatifs à racines et schèmes, une utilisation extensive de la gémination des consonnes, et des systèmes d'accord complexes pour le genre et le nombre (Ridouane, 2014; Oussou, 2021; Riad, 2022).

La variation substantielle des systèmes d'écriture et de l'orthographe au sein du tachelhit – des écritures latine, néo-tifinaghe et arabe aux orthographes non standard générées par les utilisateurs – rend des tâches telles que la tokenisation, l'alignement de phrases et la normalisation bien plus difficiles que dans les langues plus normalisées (Ataa Allah et Boulaknadel, 2012; Chaker et Sellès, 2016).

De plus, les corpus disponibles qui couvrent le tachelhit (ou l'incluent) restent très limités, et les corpus parallèles de grande envergure et de haute qualité alignant le tachelhit avec une langue majeure sont notablement absents (Akallouch et al., 2025). Le développement d'un corpus parallèle et standardisé dédié constitue donc une étape essentielle pour permettre une évaluation reproductible, faire avancer la recherche en normalisation et soutenir la création plus large de ressources de TAL pour le tachelhit et les variétés amazighes connexes.

## 2.2. Normalisation

La diversité orthographique observée en tachelhit reflète la situation plus large de multiscripturalité de l'écriture amazighe au Maroc. Depuis l'adoption officielle de l'alphabet Neo-Tifinagh par l'Institut Royal de la Culture Amazighe (IRCAM) en 2003, il a servi de norme institutionnelle pour l'alphabétisation amazighe. Cependant, la transcription basée sur le latin reste prédominante dans la recherche, l'éducation et la communication numérique (Ataa Allah et Boulaknadel, 2012; Chaker et Sellès, 2016).

Dans les contextes informels—en particulier sur les réseaux sociaux—les utilisateurs emploient à la fois le système d'écriture arabe standard et, fréquemment, des orthographies latines adaptées aux conventions en ligne. Ce dernier système implique l'utilisation de chiffres et de caractères non standard (par exemple, "3", "7", "9") pour représenter des phonèmes absents de l'alphabet latin. (Boulaknadel, 2018). Cette orthographe numérique hybride, combinée à la coexistence de ces deux scripts avec le Tifinagh, amplifie les incohérences dans les données écrites et entrave la conception de pipelines de TALN unifiés. Comme le notent (Akallouch et al., 2025), une telle hétérogénéité des systèmes d'écriture pose des défis structurels pour la normalisation de texte, la tokenisation et l'alignement de corpus dans des contextes amazighes à faibles ressources.

La normalisation de texte—le processus de mise en correspondance des orthographes non standard et des variantes orthographiques avec une forme cohérente—est un composant critique des pipelines de TAL pour les langues peu dotées. À cet égard, la normalisation a été largement explorée comme stratégie pour atténuer le bruit orthographique et la sparsité lexicale. Des études sur les dialectes arabes, les langues africaines et les langues sud-asiatiques démontrent que la normalisation explicite améliore considérablement les performances en aval dans la traduction automatique, le post-traitement ASR et l'étiquetage morphologique (Zhang et al., 2023; Al-Sallab et al., 2018; Haque et Dossou, 2021).

Dans le cas du tachelhit, la littérature rapporte encore des travaux très limités traitant de la normalisation orthographique, que ce soit au niveau du mot ou de la phrase (Akallouch et al., 2025), laissant un écart méthodologique et empirique clair que cette étude cherche à combler.

Des recherches récentes ont étudié les grands modèles de langage (LLM) pour la correction d'orthographe et la normalisation orthographique dans diverses langues. Des modèles tels que GPT-3, mT5 et BLOOM démontrent des capacités de généralisation prometteuses en zéro et few-shot pour la normalisation, même dans des langues absentes de leurs données d'entraînement (Madaan et al., 2023 ; Anastasopoulos et al., 2023). Des variantes basées sur des invites ou ajustées par instructions ont été appliquées à la standardisation des dialectes, à la normalisation graphème-à-phonème et au nettoyage de texte dans des langues sous-représentées, surpassant souvent les systèmes supervisés plus petits dans des régimes de faible quantité de données (Madaan et al., 2023).

p03-01.png

Tableau 1 : Statistiques du corpus DATASHI

p03-02.png

Tableau 2 : Statistiques pour le sous-ensemble de 1 500 phrases en tachelhit du corpus DATASHI, comparant les versions non standard et expert-standardisées utilisées pour la normalisation de l'orthographe.

Ces résultats suggèrent que les LLMs encodent des régularités orthographiques interlingues qui pourraient être exploitées pour la normalisation du tachelhit, fournissant à la fois une référence méthodologique et une sonde diagnostique pour la couverture linguistique dans les modèles de fondation multilingues.

## 3. Création du corpus

## 3.1. Anglais et tachelhit non standard

Le corpus DATASHI a été conçu pour capturer la diversité linguistique quotidienne en tachelhit tout en maintenant un équilibre thématique et un alignement parallèle avec l'anglais. Pour atteindre cet objectif, nous avons défini 20 domaines thématiques—y compris la maison et la vie quotidienne, la nourriture, la santé et le corps, les salutations, l'argent, la technologie et la religion—et généré 250 phrases par domaine, ce qui a donné un total de 5 000 phrases en anglais. Les phrases en anglais ont été créées en utilisant une procédure d'élicitation semi-contrôlée : des modèles initiaux ont été rédigés par les auteurs et étendus pour couvrir des situations communicatives courantes au sein de chaque domaine, puis revus manuellement pour garantir la correction grammaticale, la diversité lexicale et la naturalité. Chaque domaine a été examiné pour garantir la représentativité des contextes communicatifs du quotidien et la couverture d'une large gamme de constructions lexicales et morphosyntaxiques.

Pour l'alignement parallèle, 34 locuteurs natifs du tachelhit (17 hommes, 17 femmes), âgés de 20 à 50 ans, ont été recrutés. Ces participants étaient des non-experts, peu familiers avec les orthographes basées sur le latin ou le néo-tifinagh, et ont reçu l'instruction de transcrire les 5 000 phrases anglaises en utilisant leurs propres conventions spontanées d'écriture non standard. Le matériel qui en résulte reflète donc une variation authentique dans les pratiques d'écriture communautaire.

Par la suite, un groupe de sept experts de la langue amazighe (quatre hommes, trois femmes), tous ayant une maîtrise avancée de l'anglais (environ niveau CEFR C1 ou supérieur), a manuellement standardisé un sous-ensemble de 1 500 phrases sans aucune étape préalable de normalisation automatique ou semi-automatique. Ce sous-ensemble constitue la référence étalon-or pour les expériences de normalisation présentées plus loin dans cette étude.

Le tableau 1 résume les statistiques au niveau du corpus pour l'ensemble des données DATASHI. La partie en anglais comprend 43 654 tokens avec une longueur moyenne de phrase de 8,68 tokens (allant de 2 à 16), tandis que le côté non standard en tachelhit contient 35 714 tokens, avec une moyenne de 7,11 tokens par phrase (plage de 2–18). La taille du vocabulaire atteint 3 160 types uniques en anglais et 7 261 en tachelhit non standard, illustrant la forte variabilité lexicale induite par les conventions d'orthographe et d'espacement non réglementées typiques de l'écriture informelle.

## 3.2. Tachelhit standard et non standard

En plus du corpus complet, le tableau 2 présente des statistiques pour le sous-ensemble de 1 500 phrases utilisé pour la normalisation par des experts. Dans ce sous-ensemble, la partie non standardisée en tachelhit contient 10 698 tokens avec une longueur moyenne de phrase de 7,13 tokens, tandis que la version standardisée comprend 12 211 tokens et une longueur moyenne légèrement plus élevée de 8,14 tokens. La longueur maximale de phrase augmente également de 18 à 21 tokens après normalisation.

La différence de taille de vocabulaire au sein du sous-ensemble de 1 500 phrases — entre les versions standard et non standard — est particulièrement informative. Dans ce sous-ensemble, la diversité lexicale plus élevée observée dans les données non standard de tachelhit provient principalement d'une segmentation orthographique incohérente. Dans les écrits communautaires, les locuteurs fusionnent ou séparent souvent de manière imprévisible les morphèmes et les clitiques. Par exemple, l'expression ɣ akud ann ("À ce moment-là") peut apparaître sous la forme ghakudan, ghakudane, gha kudan, ou même rakudan. Une telle variation gonfle la taille apparente du vocabulaire en générant plusieurs formes orthographiques pour la même unité lexicale. La version standardisée par les experts atténue cette redondance, réduisant la taille du vocabulaire de 4 583 à 3 683 types uniques.

p04-01.png

Tableau 3 : Nombre d'occurrences de voyelles et de consonnes dans le corpus standardisé de tachelhit.

p04-02.png

Tableau 4 : Nombre d'occurrences de consonnes pharyngées et uvulaires dans le corpus tachelhit standardisé.

p04-03.png

Tableau 5 : Nombre d'occurrences de consonnes labialisées (marquées ʷ) dans le corpus standardisé de tachelhit.

Un phénomène similaire est observé dans le corpus complet de 5 000 phrases, où le côté non standard du tachelhit atteint 7 261 types uniques. La couverture thématique plus large et le plus grand nombre de contributeurs amplifient la diversité orthographique.

La composition phonémique du corpus standardisé tachelhit est résumée dans les tableaux 3–6. Comme le montre le tableau 3, les consonnes dominent le jeu de données, avec 32 688 occurrences comparées à 16 101 voyelles. Ce profil à dominante consonantique est caractéristique de la phonotaxie du tachelhit, qui permet des groupes de consonnes complexes et même des syllabes entièrement sans voyelles (Ridouane, 2014). La distorsion résultante en faveur des segments consonantiques met en évidence l'un des principaux défis typologiques pour le traitement de la parole et du texte : la syllabification, l'insertion de voyelles et l'alignement des phonèmes sont considérablement moins évidents que dans les langues plus riches en voyelles.

Le tableau 4 détaille la répartition des consonnes pharyngées et uvulaires, qui sont des caractéristiques saillantes de l'inventaire phonémique du tachelhit. La fricative uvulaire voisée /ɣ/ est le membre le plus fréquent de cette classe (1 193 tokens), reflétant sa haute productivité lexicale et sa présence à la fois dans les formes natives et empruntées. La pharyngée sonore /ɛ/ et la pharyngée sourde /ḥ/ sont également fréquentes, ce qui illustre la forte présence de contrastes pharyngés. Ces sons sont typologiquement significatifs et contribuent à la variabilité spectrale et articulatoire qui peut compliquer les tâches de reconnaissance automatique de la parole (ASR) et de normalisation de texte (Ridouane, 2014; Boulaknadel, 2018).

p04-04.png

Tableau 6 : Nombre d'occurrences de patrons de consonnes géminées dans le corpus normalisé de tachelhit, classées de la plus fréquente à la moins fréquente.

Les schémas de labialisation, présentés dans le Tableau 5, révèlent que les consonnes labialisées—surtout gʷ et kʷ—sont relativement rares mais systématiquement attestées. Leur occurrence démontre que le corpus capture des détails phonologiques fins présents dans le tachelhit naturel, où les articulations secondaires telles que la labialisation et la palatalisation jouent un rôle dans les contrastes lexicaux. L'inclusion de ces formes est pertinente pour l'élaboration de schémas de normalisation orthographique capables de traiter les consonnes marquées diacritiquement et les notations en exposant (par exemple, ʷ).

Enfin, le tableau 6 résume la distribution des modèles de consonnes géminées. La gémination est omniprésente dans la morphologie et la phonologie du tachelhit, signalant souvent des limites morphologiques, des distinctions aspectuelles ou des contrastes lexicaux. Les géminées les plus fréquentes—tt, ll et nn—reflètent des racines morphologiques et des schémas dérivationnels courants. Fait intéressant, les géminées emphatiques et pharyngées (ṭṭ, ṣṣ, ḍḍ, ẓẓ) sont également bien représentées, soulignant la complexité phonologique que tout modèle de normalisation ou de conversion graphème-phonème doit prendre en compte. La rareté des /ɣ/ et /ḥ/ géminés est cohérente avec les restrictions phonotactiques rapportées dans les grammaires descriptives, où de tels modèles sont généralement interdits ou fortement marqués (Ridouane, 2014). Dans l'ensemble, les statistiques au niveau des phonèmes confirment que le corpus préserve les structures phonologiques authentiques du tachelhit, ce qui le rend approprié pour une modélisation informatique qui respecte les spécificités typologiques et articulatoires de la langue.

p05-01.png

Tableau 7 : Exemples comparant les mots tachelhit néologiques (Neo.) et vernaculaires (Ver.).

## 4. Méthodologie

## 4.1. Orthographie

Normaliser le texte généré par les utilisateurs en tachelhit est un défi en raison de l'absence d'une seule norme d'écriture universellement appliquée. Bien que le Tifinagh soit le système d'écriture officiel promu par l'IRCAM, la maîtrise de la lecture et de l'écriture reste limitée (Ait Laaguid et Khaloufi, 2023). Par conséquent, les locuteurs utilisent souvent des orthographes latines non standardisées influencées par les conventions de discussion en français et en arabe, créant un écart entre l'écriture spontanée et les formes standardisées requises pour le TAL.

Nous avons adopté l'écriture berbère latine (Nait Zerad, 2011), suivant les conventions de l'IRCAM (Boukhris et al., 2008), car elle équilibre l'inclusivité et l'utilisabilité pratique. Pour illustrer, considérez:

Non-standard Tashlhiyt: Irgha l7al ossanad, our ssn7 manikhd kolo sigh ika l7mayad.

Standardized Tashlhiyt: Irɣa lḥal ussan ad, ur ssinɣ mani ɣ d kullu siɣ ikka lḥma ad.

English: It's been hot these days, I don't know where all this heat is coming from.

La normalisation fonctionne à plusieurs niveaux. Au niveau des caractères, les chiffres et les digraphes représentant des phonèmes absents (par exemple, 7→ḥ, gh→ɣ) sont standardisés (Kessai, 2018). Les représentations de voyelles influencées par l'orthographe française (o, ou→u) et les limites de mots incohérentes (par exemple, ossanad→ussan ad) sont corrigées systématiquement. Au niveau morpho-syntaxique, la variation dialectale et grammaticale nécessite une normalisation linguistique. Par exemple, notre ssn7→ur ssinɣ implique (a) le remplacement du suffixe régional -ḥ (-7) par -ɣ (Chaker, 2019), et (b) l'application de la forme négative du verbe ssinɣ sous ur (Bensoukas, 2009).

Enfin, les processus phonologiques tels que l'assimilation et la fusion sont résolus pour préserver les formes canoniques. Par exemple, ayt dari→ayddari (assimilation de voisement) et tkkst tt→tkksst illustrent des orthographes phonétiques nécessitant une normalisation morphophonémique (Boukhris et al., 2008).

p05-02.png

Tableau 8 : Exemples de termes archaïques (Arc.) du tachelhit et leurs équivalents contemporains (Con.) utilisés dans le corpus.

## 4.2. Vocabulaire

Un défi majeur consiste à concilier les lexiques amazighs standardisés – souvent prescriptifs et riches en néologismes – avec le tachelhit parlé contemporain (Aït Ouguengay et Bouhjar, 2010; Bouhjar, 2008). De nombreux corpus officiels emploient des termes inconnus de la plupart des locuteurs (Idhssaine, 2023). Notre approche est descriptive, privilégiant l'authenticité lexicale et l'usage moderne.

Nous avons exclu les néologismes artificiels manquant d'adoption par la communauté, en conservant les emprunts courants issus du darija, du français et de l'anglais, qui font partie du lexique vivant (Soulaimani, 2016). Le tableau 7 illustre les contrastes typiques entre les néologismes et leurs équivalents vernaculaires.

Les formes archaïques n'ont été incluses que lorsqu'elles étaient encore largement comprises, garantissant que le corpus résultant reflète l'usage communicatif réel plutôt qu'une norme linguistique idéalisée. Cette approche vise à créer un jeu de données à la fois linguistiquement solide et pratiquement pertinent pour les applications de TAL.

## 5. Configuration expérimentale

## 5.1. Jeu de données

Pour l'évaluation des grands modèles de langage sur la normalisation orthographique du tachelhit, nous nous appuyons sur le sous-ensemble normalisé manuellement de 1 500 paires de phrases parallèles du corpus DATASHI décrit dans la section 3. En outre, un ensemble soigneusement sélectionné de 30 phrases représentatives—distinct du sous-ensemble d'évaluation de 1 500 phrases—a été choisi dans le corpus plus large pour les invites few-shot (voir Sous-section 5.3). Ces phrases ont été standardisées manuellement et sélectionnées pour maximiser la diversité orthographique, couvrant un large spectre de correspondances graphémiques, de substitutions au niveau des caractères et d'alternances morphophonémiques caractéristiques de l'écriture non standard du tachelhit.

## 5.2. Grands modèles de langage

Pour établir une référence solide pour le tachelhit, nous avons évalué les performances de plusieurs grands modèles de langage (LLM) à l'état de l'art. L'objectif était de mesurer leur capacité intrinsèque à gérer les variations orthographiques, morphologiques et phonologiques complexes présentes dans notre ensemble de données sans aucun ajustement du modèle.

p06-01.png

Tableau 9 : Performance moyenne de normalisation à travers les modèles en configurations zero-shot et few-shot, mesurée à l'aide du WER et du LD.

p06-02.png

Tableau 10 : Nombre total de suppressions par catégorie phonologique dans tous les modèles.Un nombre inférieur indique moins d'erreurs de suppression par rapport à la référence.

Notre sélection de modèles a été conçue pour couvrir les principales architectures des principaux laboratoires de recherche en IA, représentant la frontière actuelle des capacités de compréhension et de génération du langage. Les cinq modèles suivants ont été utilisés dans nos expériences : GPT-5 (OpenAI, 2025), le modèle multimodal phare d'OpenAI, connu pour établir les références du secteur en matière de raisonnement et de tâches multilingues ; Claude-Sonnet-4.5 (Anthropic, 2025), le dernier modèle d'Anthropic reconnu pour sa vitesse et ses solides performances dans le suivi d'instructions intensives en règles ; Gemini-2.5-Pro (?), le modèle à l'état de l'art de Google, distingué par sa fenêtre de contexte massive et son raisonnement multilingue avancé ; Mistral Large 2411 (AI, 2024), le modèle propriétaire haut de gamme de Mistral AI, très apprécié pour son puissant raisonnement et sa fluidité multilingue ; et Qwen3 Max (Team, 2025), un modèle ouvert très performant de Qwen qui a démontré des capacités compétitives par rapport aux systèmes propriétaires leaders.

## 5.3. Invites

Notre stratégie d'invites a été conçue pour contraindre rigoureusement les sorties des LLM et ancrer leur comportement dans des règles linguistiques établies. L'invite elle-même est multi-facettes : elle s'ouvre avec une instruction directe pour normaliser l'entrée, immédiatement suivie d'un jeu de caractères exhaustif (a, b, c, ḍ...) pour éviter une orthographe invalide. Le cœur de l'invite détaille les règles spécifiques basées sur l'IRCAM pour gérer les caractéristiques phonologiques et morphologiques clés du tachelhit, y compris la labialisation (ʷ), les consonnes emphatiques/pharyngées (ṭ, ḍ, ḥ, ɛ), la gémination et la standardisation des voyelles. Bien que cette invite ait fourni le contexte complet pour l'évaluation zero-shot, dans le cadre few-shot, elle a encadré la tâche, permettant aux modèles de généraliser à partir des exemples fournis en se basant sur ces règles explicites.

## 5.4. Métriques d'évaluation

La performance de normalisation a été évaluée à l'aide du taux d'erreur de mots (WER) et de la distance de Levenshtein (LD). Le WER fournit une mesure au niveau des tokens des erreurs d'insertion, de suppression et de substitution entre les phrases prédites et de référence, tandis que la LD offre une métrique complémentaire au niveau des caractères sensible aux variations orthographiques plus fines typiques de l'orthographe du tachelhit.

Lors des expériences préliminaires, certaines sorties de LLM ont introduit des caractères non inclus dans l'inventaire orthographique spécifié dans l'invite (par exemple, č, š). Ces cas ont été comptés comme des erreurs d'insertion mais ne sont pas rapportés séparément dans l'analyse.

## 6. Résultats et discussion

## 6.1. Performance globale de normalisation

Le tableau 9 présente la performance moyenne de normalisation de tous les modèles évalués dans les deux configurations zero-shot et few-shot, en utilisant deux métriques complémentaires : le WER et le LD.

Dans le cadre zero-shot, Gemini-2.5-Pro a clairement surpassé tous les autres modèles, obtenant le taux d'erreur le plus bas (WER 37.8%) et le LD le plus bas (3.94). Claude-Sonnet-4.5 a suivi avec des résultats modérés (WER 47.5%, Lev. 4.86), tandis que GPT-5 et Mistral ont montré des taux d'erreur plus élevés (WER 51.9% et 58.2%, respectivement). Qwen3-Max a affiché les performances les plus faibles, avec à la fois le WER le plus élevé (63.4%) et le LD le plus élevé (7.46), suggérant une difficulté à gérer la variabilité morphologique et orthographique du corpus lorsqu'aucun exemple préalable n'était fourni.

p07-01.png

Tableau 11 : Comptages totaux des suppressions, substitutions et insertions (D, S, I) dans le corpus tachelhit pour chaque sortie de modèle en configuration few-shot.

Dans le cadre few-shot, qui intègre un petit nombre d'exemples de démonstration, tous les modèles se sont améliorés à des degrés divers. Gemini-2.5-Pro a de nouveau obtenu la meilleure performance globale (WER 35.5%, Lev. 3.65), confirmant sa robustesse et son adaptabilité à la tâche de normalisation. Claude-Sonnet-4.5 et GPT-5 ont également tiré profit de la configuration few-shot, réduisant leurs WER à 43,1 % et 48,7 %, respectivement. Mistral et Qwen3-Max ont montré des améliorations, bien que leur classement relatif soit resté inchangé par rapport à la condition zero-shot. Globalement, ces résultats mettent en avant Gemini-2.5-Pro comme le modèle le plus fiable pour la normalisation du tachelhit, tant en contexte zero-shot qu'en contexte few-shot. L'amélioration constante des modèles dans le cadre few-shot démontre également l'avantage de l'apprentissage en contexte pour les tâches de normalisation impliquant des langues à ressources limitées ou morphologiquement riches.

## 6.2. Analyse fine des erreurs phonologiques

Dans cette section, nous effectuons une analyse détaillée des opérations d'édition, décomposées en suppressions, substitutions et insertions, comme résumé dans le tableau 11. Pour affiner cette analyse, les tableaux 10–13 présentent une décomposition phonologique de ces opérations d'édition, montrant comment chaque modèle se comporte par rapport à des catégories phonologiques spécifiques, à savoir les emphatiques, les pharyngées, les uvulaires, les consonnes labialisées et les géminées.

## Suppressions

Dans l'ensemble, les résultats indiquent que Gemini-2.5-Pro produit systématiquement les plus faibles nombres de suppressions dans presque toutes les classes phonologiques, confirmant la robustesse déjà observée au niveau global. Claude-Sonnet-4.5 et GPT-5 suivent de près, montrant des performances modérées, particulièrement sur les consonnes emphatiques et uvulaires. En revanche, Mistral et Qwen3-Max affichent des fréquences de suppression sensiblement plus élevées, en particulier dans les segments géminés, où les suppressions sont d'un ordre de grandeur supérieur à celui des autres catégories.

La concentration des erreurs de suppression dans la gémination et les consonnes emphatiques reflète la sensibilité des modèles aux structures morphologiques et morphophonologiques non-concaténatives caractéristiques des langues amazighes. Ces résultats soulignent l'importance de la modélisation au niveau des sous-mots et sensible à l'orthographe pour améliorer l'exactitude de la normalisation, en particulier pour les langues morphologiquement riches et sous-dotées telles que le tachelhit.

## Substitutions

Les erreurs de substitution sont généralement plus fréquentes que les suppressions ou les insertions dans tous les modèles, ce qui indique que les écarts de normalisation ont tendance à impliquer des remplacements incorrects plutôt que des omissions ou des ajouts. Dans l'ensemble, Gemini-2.5-Pro présente les occurrences de substitution les plus faibles dans toutes les classes phonologiques, suivi de Claude-Sonnet-4.5 et GPT-5, tandis que Mistral et Qwen3-Max affichent des taux sensiblement plus élevés.

Un examen plus approfondi par catégorie phonologique (tableau 12) révèle que la gémination domine les erreurs de substitution pour tous les modèles, Mistral et Qwen3-Max produisant les plus grands dénombrements (4 200 et 4 470, respectivement). En revanche, Gemini-2.5-Pro maintient les substitutions de gémination les plus faibles (2 380), montrant une meilleure préservation des contrastes de longueur des consonnes. Pour les consonnes emphatiques, les erreurs de substitution restent relativement stables entre les modèles, avec les valeurs les plus basses observées pour Gemini-2.5-Pro (686) et les plus élevées pour Qwen3-Max (1 450). Dans les catégories pharyngées et uvulaires, Claude-Sonnet-4.5 et Gemini-2.5-Pro montrent une confusion minimale, tandis que Mistral et GPT-5 présentent des remplacements plus fréquents, suggérant une robustesse plus faible dans la gestion des caractéristiques phonologiques marquées.

Ces résultats indiquent que les erreurs de substitution ne sont pas uniformément réparties, mais plutôt concentrées dans des segments marqués phonologiquement tels que les emphatiques, les pharyngées et les géminées. Alors que Gemini-2.5-Pro démontre le comportement le plus équilibré entre les catégories, Mistral et Qwen3-Max ont tendance à surnormaliser ou à déformer ces formes orthographiques phonologiquement complexes, soulignant leurs limites dans la capture des distinctions segmentaires reflétées dans la morphologie et l'orthographe du tachelhit.

## Insertions

Les erreurs d'insertion sont généralement moins fréquentes que les suppressions et les substitutions, ce qui indique que les écarts de normalisation résultent principalement d'omissions ou de remplacements plutôt que de segments ajoutés.

Parmi les modèles, Mistral présente le plus faible nombre global d'insertions, suivi de près par Claude-Sonnet-4.5 et Gemini-2.5-Pro, qui présentent tous deux un comportement d'insertion relativement contrôlé dans toutes les catégories. En revanche, Qwen3-Max affiche des taux d'insertion nettement plus élevés, en particulier pour la gémination (4 296) et les segments pharyngés (109). GPT-5 produit des niveaux d'insertion modérés, avec des erreurs concentrées dans les consonnes géminées et labialisées, ce qui suggère une certaine instabilité dans le traitement de la répétition orthographique et du marquage segmentaire.

p08-01.png

Tableau 12: Substitutions totales par catégorie phonologique entre les modèles. Les nombres inférieurs indiquent moins d'erreurs de substitution par rapport à la référence.

p08-02.png

Tableau 13 : Nombre total d'insertions par catégorie phonologique entre les modèles. Les nombres inférieurs indiquent moins d'erreurs d'insertion par rapport à la référence.

La prédominance des insertions dans les consonnes géminées souligne à nouveau la capacité limitée des modèles à préserver les contrastes de longueur des consonnes – un indice morphologique et orthographique important en tachelhit. La sur-génération occasionnelle de consonnes pharyngées et uvulaires dans les modèles moins performants peut refléter des correspondances incohérentes de segments phonologiques marqués à leurs équivalents orthographiques normalisés. Dans l'ensemble, les tendances d'insertion corroborent les tendances observées pour les suppressions et les substitutions : Mistral, Gemini 2.5 et Claude 4 maintiennent un comportement de normalisation relativement stable, tandis que Qwen3-Max présente la plus grande redondance et incohérence entre les catégories phonologiques.

## 7. Conclusion

Dans cet article, nous avons présenté DATASHI, le premier corpus parallèle anglais–tachelhit conçu pour la normalisation orthographique et le développement plus large du TAL amazigh. En combinant des textes générés par les utilisateurs et des textes standardisés par des experts, il capture la variation orthographique réelle tout en fournissant un banc d'essai cohérent pour les tâches de normalisation et de traduction.

L'évaluation avec des LLMs de l'état de l'art a montré que Gemini-2.5-Pro atteint la meilleure exactitude de normalisation et la couverture phonologique la plus stable, confirmant que les modèles de fondation peuvent se généraliser aux contextes peu dotés mais font encore face à des défis avec la gémination et les contrastes emphatiques.

Au-delà de sa contribution textuelle, DATASHI établit une base évolutive pour les extensions multimodales—en particulier l'alignement de la parole et la modélisation de la prononciation. Les travaux futurs étendront le corpus avec des données de parole lue, effectueront un réglage fin des modèles multilingues sur du texte normalisé et intégreront DATASHI dans des bancs d'essai inter-amazighes. Ensemble, ces étapes visent à promouvoir l’équité des ressources et une évaluation reproductible pour les langues amazighes.

## 8. Déclaration éthique

Tous les participants ont donné leur consentement libre et éclairé avant de participer. La participation était volontaire, et les contributeurs ont été informés des objectifs de la recherche avant la collecte de données. Aucune donnée personnelle n'a été collectée. Le corpus respecte la vie privée des locuteurs, la représentation culturelle et la diversité linguistique. Les données et les scripts seront publiés ouvertement pour la recherche reproductible, suivant la charte éthique du LREC et assurant un développement responsable et axé sur la communauté des ressources linguistiques tachelhit.

Lors d'expériences préliminaires, nous avons observé que plusieurs LLM introduisaient occasionnellement des caractères non inclus dans l'inventaire orthographique spécifié dans l'invite, tels que č ou š. Étant donné que de telles sorties violent le jeu de caractères explicitement défini et reflètent des conventions orthographiques en dehors de la portée de la tâche de normalisation, elles ont été exclues de l'analyse des erreurs rapportée dans cet article.

## Notes

1 Le tifinagh est un alphabet d'origine amazighe ancienne utilisé pour écrire les langues amazighes modernes, officiellement adopté au Maroc pour une orthographe standardisée.

2 Toutes les ressources utilisées dans cette étude — y compris le jeu de données complet (5 000 paires de phrases et le sous-ensemble standardisé de 1 500), le code de prétraitement et d'évaluation, ainsi que le texte intégral de l'invite — sont publiquement disponibles à https://github.com/Nasseredd/datashi pour soutenir la transparence et la reproductibilité.

## 9. Références bibliographiques

Gilles Adda, Laurent Besacier, Sebastian Stüker, and Daan van Esch. 2022. Towards open multimodal corpora for low-resource languages. In Proceedings of the 13th Language Resources and Evaluation Conference (LREC).

Mistral AI. 2024. Mistral-large-instruct-2411 (123b parameters) [model card]. https://huggingface.co/mistralai/Mistral-Large-Instruct-2411. Accessed: 2025-10-25.

Brahim Ait Laaguid and Azeddine Khaloufi. 2023. Amazigh language use on social media: An exploratory study. Jurnal Arbitrer, 10(1):24–34. Accessed: 2025-10-25.

Youssef Aït Ouguengay and Aïcha Bouhjar. 2010. For standardised Amazigh linguistic resources. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Oussama Akallouch, Mohammed Akallouch, and Khalid Fardousse. 2025. Advances in amazigh language technologies: A comprehensive survey across processing domains. Information, 16(7):600.

Ahmad Al-Sallab, Wael Salloum, and Nizar Habash. 2018. Arabic dialect normalization for improved nlp performance. In Proceedings of the LREC 2018 Workshop on Arabic NLP, pages 47–55, Miyazaki, Japan.

Samir Amri and Lahbib Zenkouar. 2017. Coupling an annotated corpus and a lexicon for amazigh pos tagging. Journal of Mobile Multimedia, 13(3&4):222–232.

Antonios Anastasopoulos, Peng Qi, and Graham Neubig. 2023. Large multilingual models for low-resource languages: Capabilities and limitations. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (ACL), pages 10245–10258, Toronto, Canada.

Anthropic. 2025. Introducing claude sonnet 4.5. https://www.anthropic.com/news/claude-sonnet-4-5. Accessed: 2025-10-25.

Fadoua Ataa Allah and Siham Boulaknadel. 2012. Natural language processing for amazigh language: Challenges and future directions. In Workshop on Language Technology for Normalisation of Less-Resourced Languages (SALTMIL8/AfLaT2012), Rabat, Morocco.

Karim Bensoukas. 2009. The loss of negative verb morphology in tashlhit: A variation approach. Asinag, (2):89–110. Accessed: 2025-10-25.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Alan W. Black. 2019. Cmu wilderness multilingual speech dataset. In Proceedings of ICASSP 2019.

Aicha Bouhjar. 2008. Amazigh language terminology in morocco or management of a "multidimensional" variation. In Proceedings of the Sixth International Conference on Language Resources and Evaluation (LREC'08), Marrakech, Morocco. European Language Resources Association (ELRA).

Fatima Boukhris, Abdallah Boumalk, El Houssaïn El Moujahid, and Hamid Souifi. 2008. La nouvelle grammaire de l'amazighe. Institut Royal de la Culture Amazighe, Rabat, Morocco. Accessed: 2025-10-25.

Siham Boulaknadel. 2018. Sociolinguistic patterns and orthographic practices in online amazigh communication. Revue des Études Amazighes, 12:45–59.

Salem Chaker. 2019. Syntaxe. Encyclopédie berbère, 43:7644–7655. Accessed: 2025-10-25.

Salem Chaker and Anissa Sellès. 2016. Writing and rewriting amazigh/berber identity: Orthographies and language ideologies. Writing Systems Research, 8(1):1–18.

Mark Gales, Kate Knill, Anton Ragni, and Santosh Rath. 2014. Speech recognition and keyword spotting for low-resource languages: Babel project overview. In Proceedings of SLTU 2014.

Rezaul Haque and Bonaventure Dossou. 2021. Low-resource text normalization for african languages: A case study on wolof and hausa. In Proceedings of the AfricaNLP Workshop at EACL, pages 120–129.

Abdellah Idhssaine. 2023. A critical review of the sociolinguistics of the amazigh language in morocco: Documentation, teaching, and officialization. Langues et Littératures, 28:179–201.

Fodil Kessai. 2018. Élaboration d'un dictionnaire électronique de berbère. Ph.D. thesis, Institut National des Langues et Civilisations Orientales. Accessed: 2025-10-25.

Otman Maarouf. 2025. Amazigh linguistic dataset: Part-of-speech tagging, named entity recognition, and parallel corpus (tifinagh-english).

Aman Madaan, Abhilasha Suresh, and Graham Neubig. 2023. Prompting Large Language Models for text normalization in low-resource settings. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 13012–13025, Singapore.

Kamal Nait Zerad. 2011. Mémento grammatical et orthographique de berbère : Kabyle – Chleuh - Rifain, 1 edition. Éditions L'Harmattan, Paris. Accessed: 2025-10-25.

OpenAI. 2025. Introducing gpt-5. https://openai.com/index/introducing-gpt-5/. Accessed: 2025-10-25.

Said Oussou. 2021. Amazigh language morphology: Examples from tashlhiyt in ayt hdidou. Lingua. Language and Culture, 1:212–224.

Tomas Riad. 2022. The secret morphology of tashlhiyt berber. Brill's Journal of Afroasiatic Languages and Linguistics, 14(2):273–307.

Rachid Ridouane. 2014. Tashlhiyt berber. Journal of the International Phonetic Association, 44(2):207–221.

Tanja Schultz. 2002. Globalphone: A multilingual speech and text database developed at karlsruhe university. In Proceedings of the International Conference on Spoken Language Processing (ICSLP).

Dris Soulaimani. 2016. Becoming amazigh: Standardisation, purity, and questions of identity. The Journal of North African Studies, 21(3):485–500.

Qwen Team. 2025. Qwen3-max: Just scale it.

Yi Zhang, Rob van der Goot, and Barbara Plank. 2023. Universal text normalization for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 12456–12468, Singapore.
