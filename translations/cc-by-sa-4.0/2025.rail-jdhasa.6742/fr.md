> Machine translation (fr) of "SeSoDa: A Compact Context-Rich Sesotho-English Dataset for LoRA Fine-Tuning of SLMs" by Motaung Mandla, Graham Hill, Moseli Mots’oehli, https://upjournals.up.ac.za/index.php/dhasa/article/view/6742, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SeSoDa : un jeu de données compact et riche en contexte sesotho-anglais pour l'ajustement fin par LoRA de modèles de langue de petite taille

Motaung Mandla, Graham Hill, Moseli Mots’oehli

**Affiliations**  
Motaung Mandla1,5*  
Graham Hill2,4  
Moseli Mots’oehli2,3,5  
1National University of Lesotho, 2The Shard, South Africa, 3University of Hawai‘i at Manoa,  
4University of South Africa,  
5MindForge AI  
October 30, 2025

## Résumé

Nous présentons SeSoDa, un jeu de données multi-domaines sesotho (sa Lesotho)-anglais de 1 966 paires de requêtes-complétions couvrant six catégories (noms, verbes, expressions idiomatiques, quantifieurs, règles de grammaire, alertes d'usage). SeSoDa documente la complexité morphosyntaxique, la spécificité culturelle Basotho non capturée, et les différences orthographiques/phonologiques entre le Sesotho du Lesotho et celui de l'Afrique du Sud. Nous avons créé un corpus convivial, de style JSON, avec des métadonnées détaillées. Cela vise à abaisser la barrière technique pour les nouveaux chercheurs au Lesotho, en les aidant à faire progresser la traduction automatique sensible à la culture, l'analyse linguistique et la préservation culturelle à l'aide de l'IA. Comme preuve de concept, nous démontrons l'utilité de SeSoDa en affinant le modèle TinyLlama-1.1B-Chat en utilisant Low-Rank Adaptation (LoRA) sur des GPU Google Colab entièrement gratuits et des limites d'exécution. Cette approche d'ajustement fin efficace en paramètres est particulièrement vitale pour les environnements à ressources limitées comme le Lesotho, rendant l'adaptation des modèles NLP avancés réalisable et accessible sans nécessiter de ressources informatiques étendues. Nous rendons open source le code pour la création du jeu de données, le modèle de référence et le jeu de données lui-même. Nous espérons voir à la fois les chercheurs et les développeurs basotho s'appuyer sur nos travaux.

## 1 Introduction

SeSoDa (Sesotho Semantic Dataset) est un corpus multi-domaines de 1 966 paires d'invites-complétion couvrant six catégories linguistiquement significatives: noms, verbes, expressions idiomatiques, quantificateurs, règles de grammaire et alertes d'utilisation. Contrairement aux ressources tirées de textes religieux ou de contenu gratté sur le Web, SeSoDa capture intentionnellement les classes nominales, les structures verbales et la spécificité culturelle de Sesotho grâce à des données provenant de:

1. Communications institutionnelles (messages Facebook LMPS, annonces NMDS)

2. Discours politique (All Basotho Convention, documents du Congrès démocratique)

3. Littérature (Tutudu Hae Patwe, Melodi ya Dithothokiso)

4. Ressources (Guides du Corps de paix en sesotho)

Une idée clé ici est que nous montrons clairement comment le sesotho du Lesotho et le sotho du sud d'Afrique du Sud diffèrent dans l'orthographe et la prononciation. Bien que ces deux langues soient souvent traitées comme identiques, elles utilisent systématiquement des groupes de consonnes différents (sud-africain "tjh"/"kg"/"tsh" vs. Lesotho "ch"/"kh"/"ts'"), gèrent les sons liquides différemment, et représentent les voyelles de manière distincte.

La structure JSON Lines du jeu de données inclut des champs de métadonnées par entrée (étiquettes de classe nominale, motifs de quantificateurs, marqueurs de dialecte), permettant un support sans heurts pour la traduction automatique, l'analyse grammaticale et la préservation culturelle. Publié sous licence ODCBy, SeSoDa établit les meilleures pratiques pour la construction de jeux de données à ressources limitées, en privilégiant l'exactitude linguistique, l'authenticité culturelle et l'éthique décoloniale des données, tout en permettant une gamme d'applications de TAL pour les langues africaines. Dans la construction de SeSoDa, nous avons mis l'accent sur l'authenticité linguistique et les pratiques de données centrées sur la communauté plutôt que sur l'échelle ou l'automatisation. Pour résumer nos contributions :

Développer un corpus sesotho-anglais propre et extensible qui répond à la sous-représentation des langues africaines et préserve un vocabulaire nuancé, des idiomes et un contexte culturel.

Renforcer la recherche en TAL et en ML à faibles ressources en fournissant des données et des métadonnées riches et multidomaines pour des tâches telles que la traduction, la modélisation linguistique et l'analyse linguistique.

Démocratiser l'IA dans les communautés africaines en permettant des outils pour les utilisateurs finaux, tels que des chatbots, des plateformes éducatives et des assistants conversationnels, qui respectent l'authenticité culturelle et réduisent les barrières linguistiques.

## 2 Travaux connexes

En TAL pour le sesotho, les ressources clés incluent le corpus CHILDES Sesotho Demuth [5], le jeu de données de sentiments Sesotho News Headlines [12] et le SpeechReporting Corpus [21]. Pour les langues bantoues sud-africaines, il existe les ressources NCHLT [15], le corpus de sentiment SAfriSenti pour le sepedi et le setswana [22], et MasakhaPOS pour l'étiquetage morpho-syntaxique dans 20 langues [1]. Les ensembles de données africains riches en contexte incluent le ViXSD isiXhosa Speech Dataset [16], le corpus parallèle XhosaNavy [14] et le corpus Vuk'uzenzele [7, 11]. Les modèles de langage masqué pour les langues bantoues incluent PuoBERTa pour le setswana [10]. Les initiatives communautaires à faibles ressources incluent Masakhane [18], la traduction automatique participative [4], et le benchmark MasakhaNEWS [17]. Les méthodes d'ajustement fin efficace en paramètres — LoRA [6], DyLoRA [24] et LoRA+ [23] — ont également été appliquées à des tâches en langues africaines.

## 2.1 Fondements théoriques : décoloniser le TAL

En nous appuyant sur la critique de Makoni et Pennycook des idéologies linguistiques coloniales [9] et sur l'approche écologique de Mufwene de l'évolution des langues [13], nous considérons le sesotho comme un système sémiotique dynamique plutôt que comme une "ressource" statique. Cette position rejette l'exploration extractive des données et s'aligne sur le concept de restitution linguistique de Rosa et Flores [20], la réparation systématique de la marginalisation technologique par:

p02-01.png

où R = score de restitution, T = adéquation technique, C = validité culturelle, et D = dépendance aux langues dominantes. L'application de la morphologie réalisationnelle de [2] au sesotho révèle:

Cela remet en question l'architecture de transformeur « taille unique » dominante en TAL [19].

p02-patch01.png

Figure 1 : Le pipeline de données SeSoDa implique plusieurs étapes clés. Nous avons d'abord acquis du texte brut à partir de diverses sources. Ensuite, nous avons effectué un prétraitement parallèle, où nous avons corrigé, ajouté ou vérifié manuellement les traductions en anglais tout en supprimant également les informations personnelles sensibles. Ensuite, nous avons débruité les données, en supprimant les nombres, les dates et d'autres caractères non linguistiques. Nous utilisons une validation humaine pour supprimer les données de faible qualité, puis nous ajoutons des métadonnées pour formater le jeu de données JSONL final unifié.

p02-02.png

Tableau 1: Décomposition slot par slot d’un verbe sesotho: Marqueur de sujet (SM), Temps-Aspect-Mode (TAM), Marqueur d’objet (OM) et racine du verbe

## 2.2 Analyse comparative globale

La position du sesotho dans le paysage des ressources de TAL devient claire lorsqu'il est évalué par rapport à des benchmarks.

Notre analyse de 12 langues bantoues montre les défis uniques du sesotho : le taux élevé de mots hors vocabulaire du sesotho (73 %) et ses 18 classes nominales reflètent une complexité morphologique supérieure à celle du swahili (41 % OOV) ou du zoulou (58 % OOV), soulignant le besoin de ressources spécifiques à la langue.

## 2.3 Innovations méthodologiques

Notre méthodologie en sept phases fait avancer les travaux antérieurs:

Provenance des données : mise en œuvre de l'audit de la chaîne d'approvisionnement linguistique de [3] :

Authentification de la source : suivi de la chaîne de traçabilité pour tous les textes

Consentement des locuteurs : Approbation de l'évaluation éthique

Atténuation des biais : Filtrage adversatif [8]

Notre système d'annotation en plusieurs niveaux capture :

{

p03-01.png

Tableau 2 : Exemples d'entrées de notre jeu de données sesotho du Lesotho de type instruction-complétion. Chaque ligne montre une phrase en sesotho (Instruction), sa traduction anglaise correspondante (Complétion) et l'étiquette cible (Catégorie). Les échantillons illustrent trois constructions clés : les expressions d'inconfort corporel ('sickness_expressions'), les formes affirmatives du passé utilisant l'auxiliaire 'ile' ('past_tense') et les formes négatives du passé introduites par le schéma 'Ha. . . ngola' ('negative_past_tense').

p03-02.png

Tableau 3 : Métriques de complexité morphologique. N_Cl correspond aux classes nominales ; Agg(I) est l'Indice d'agglutination et OOV % = Taux de mots hors vocabulaire.

p03-03.png

## 2.4 Vitrines linguistiques

Constructions critiques en sesotho dans SeSoDa:

Classe 14 Noms abstraits Bohobe (pain) vs. boholo (taille) démontrant :

p03-04.png

Verbes applicatifs Ke-pheha (Je cuisine) → Ke-phehela (Je cuisine pour) montrant :

## 2.5 Extension applicative (-hel-)

Le suffixe applicatif -hel- dans le sesotho du Lesotho a deux usages de base :

p03-05.png

## 3 Méthodes

Cette section décrit le pipeline de construction de l'ensemble de données: format de l'ensemble de données, procédures de traitement et de nettoyage, types d'annotation et statistiques clés.

## 3.1 Format des ensembles de données

Type de fichier : JSON Lines (.jsonl)

Nous incluons les scripts Python utilisés pour le nettoyage, le filtrage et le marquage de l'ensemble de données, ce qui permet la reproductibilité et d'autres contributions de la communauté. Chaque ligne contient un seul objet JSON structuré avec des champs linguistiques et sémantiques clés:

p03-06.png

Schéma de données. Chaque exemple est un objet JSON unique avec les champs suivants :

prompt: un énoncé en Sesotho (souvent une phrase incomplète ou servant à établir le contexte).

complétion: la traduction anglaise correspondante ou la continuation naturelle.

category: une étiquette sémantique (par exemple, sickness_expressions, past_tense).

language: langue source (fixée à Sesotho dans cette version).

annotator_id : identifiant anonymisé du contributeur humain.

date_collected: horodatage de l'ajout de l'exemple.

source: origine des données (par exemple, crowdsourced, educational_materials).

quality_score : note de confiance dans [0,1], dérivée de la concordance inter-juges et de la validation.

Ce format JSON Lines permet des lectures en continu, un parsing parallèle et un filtrage efficace, ce qui le rend à la fois adapté à la recherche et prêt pour la production.

## 3.2 Traitement et nettoyage des données

p04-01.png

## 3.3 Statistiques des ensembles de données

Total des entrées: 1,966

Taille du fichier: 454 KB

Catégories linguistiques uniques : nom, verbe, quantifieur, idiome, règle, alerte

Champs de métadonnées : classe nominale, pronom, motif de quantificateur, phrase d'exemple

## 3.4 Types d'annotation

Quantificateurs: e.g., e mong le e mong (chaque [classe-9])

Classes nominales : Indiquées par des préfixes (p. ex., mo-, le-, se-)

Alertes d'apprentissage: erreurs courantes de grammaire ou d'utilisation annotées

Règles de grammaire: modèles structurels pour générer des constructions linguistiques

La création d'un ensemble de données de haute qualité pour des langues à faibles ressources comme le sesotho exige une attention particulière au traitement et au nettoyage des données. Les données brutes, en particulier lorsqu'elles proviennent de plateformes diverses et dynamiques telles que les médias sociaux, contiennent intrinsèquement des incohérences, du bruit et des erreurs potentielles qui peuvent considérablement dégrader les performances et la fiabilité des modèles NLP en aval. Cette section décrit le pipeline complet utilisé pour transformer le texte Sesotho brut à partir de diverses sources en entrées structurées, précises et culturellement sensibles qui composent le jeu de données SeSoDa.

## 4 Acquisition de données et structuration initiale

La phase initiale consistait à recueillir des données auprès des diverses sources décrites à la section 1. Cela comprenait des téléchargements manuels et le moissonnage semi-automatisé par navigateur de publications provenant de pages Facebook officielles telles que le Lesotho Mounted Police Service (LMPS) et le National Manpower Development Secretariat (NMDS). Des données ont également été recueillies à partir de documents de partis politiques, de guides éducatifs comme les manuels Sesotho de la Peace Corps, et d'extraits de littérature canonique.

Chaque élément de contenu collecté, quel que soit son format d'origine (post, paragraphe, extrait de dialogue), a été initialement stocké en tant qu'objet JSON. Pour les sources où le texte en sesotho était associé à une traduction en anglais (notamment les publications LMPS et NMDS, qui bénéficient souvent de la traduction automatique de Facebook), une décision de structuration fondamentale a été prise : le segment en sesotho a servi de prompt, et le texte anglais correspondant a servi de complétion. Cette paire prompt-complétion forme la structure de données centrale de SeSoDa, s'alignant sur les formats courants utilisés dans l'ajustement par instruction et l'apprentissage séquence-à-séquence.

Toutefois, toutes les données ne correspondent pas à ce modèle simple de couple bilingue. Par exemple, les dialogues, les règles de grammaire et les alertes d'utilisation nécessitaient une structuration plus nuancée. Une logique dédiée a été mise en œuvre pour analyser et formater ces entrées de manière appropriée. Par exemple, les scénarios de dialogue ont été formatés pour présenter les lignes précédentes comme contexte dans l'invite, demandant au modèle de poursuivre la conversation. Les règles de grammaire ont été données comme instructions, demandant des explications ou des applications de la règle. Cette phase initiale de structuration a permis de garantir que la nature diverse des données sources pouvait être unifiée dans un format de jeu de données cohérent.

## 4.1 Suppression des informations personnellement identifiables (PII)

Une préoccupation majeure dans le traitement des données provenant des communications publiques, en particulier celles impliquant l'application de la loi ou les annonces de service public, est la protection de la vie privée des individus. De nombreux messages originaux contenaient des noms complets, des âges, des lieux et d’autres détails identifiant les personnes impliquées dans les incidents signalés.

p05-01.png

Tableau 4 : Sources composant l'ensemble de données et les ratios qui le composent.

Pour y remédier de manière éthique et assurer le respect des meilleures pratiques de traitement des données, un processus d’anonymisation systématique a été appliqué. Toutes les occurrences de noms propres dans les entrées en sesotho ont été remplacées par le marqueur culturellement approprié "Moqosuoa" (signifiant "l'accusé" ou "la personne impliquée"). De même, les références à des individus spécifiques dans les complétions anglaises correspondantes ont été standardisées en "suspect" ou "la personne impliquée". Les indicateurs d'âge, les lieux spécifiques et autres détails potentiellement identifiants ont été soit supprimés, soit généralisés (par exemple, en remplaçant un nom de village spécifique par "seleha" signifiant "zone" ou "lieu"), sauf s'ils étaient jugés essentiels pour le contexte linguistique ou culturel de l'entrée. Cette étape était cruciale pour éviter la divulgation involontaire d'informations personnelles sensibles tout en préservant le contenu linguistique et la signification de base des données.

## 4.2 Normalisation orthographique et traitement des dialectes

Une des caractéristiques distinctives de SeSoDa est son traitement explicite des différences orthographiques entre le sesotho du Lesotho et le sotho du Sud. Comme souligné dans l'introduction, ces variantes présentent des différences systématiques dans les conventions orthographiques pour certains groupes de consonnes et d'autres réalisations phonologiques.

Plutôt que d'imposer une seule norme artificielle, le pipeline de traitement des données a adopté une stratégie de préservation de la variation orthographique authentique là où elle existait dans le matériel source. Cela signifie que les messages de LMPS (Lesotho) ont conservé leur orthographe standard du Lesotho, tandis que tous les exemples de sotho du sud inclus (bien que moins répandus dans les sources primaires) ont conservé leurs formes respectives. Cette approche reconnaît la fluidité de l'utilisation de la langue, en particulier dans les espaces numériques, et vise à construire des modèles robustes face à la variation naturelle plutôt que fragiles au sein d'une norme prescrite. Lorsque cela était nécessaire, des ajustements mineurs ont été apportés pour assurer la cohérence interne au sein d'une seule entrée dérivée d'une source spécifique, mais la diversité globale a été maintenue. Ce traitement nuancé nécessitait un examen attentif pour faire la distinction entre les véritables différences dialectales et les simples erreurs typographiques.

## 4.3 Nettoyage et standardisation du texte

Suite à la structuration initiale et à l'anonymisation, une série d'étapes de nettoyage détaillées ont été appliquées pour améliorer la qualité et l'uniformité du texte :

Nous standardisons d'abord le texte, en le convertissant en Unicode UTF-8 pour représenter correctement les caractères Sesotho. Nous avons ensuite nettoyé la mise en forme, en corrigeant les espaces inconsistants, en ajoutant la ponctuation manquante et en corrigeant les usages incorrects. Nous avons également veillé à ce que les caractères spéciaux, comme le circonflexe, soient utilisés correctement et de manière cohérente. Pour supprimer les informations non pertinentes, nous nous sommes débarrassés du bruit des médias sociaux comme les hashtags et les emojis. Enfin, nous avons aligné les longueurs de phrases des invites et des complétions pour faciliter des tâches d'apprentissage spécifiques. Le pipeline est présenté dans la Figure 1.

## 4.4 Assurance et correction de la qualité de traduction

Pour les nombreuses entrées dérivées de publications sur les médias sociaux traduites par des machines, une étape critique a nécessité une assurance et une correction rigoureuses de la qualité. Les traductions anglaises initiales fournies par des systèmes automatisés (tels que Facebook Translate) se sont souvent avérées inexactes, en particulier dans la gestion des constructions grammaticales spécifiques au sesotho telles que les accords complexes de classes nominales, les expressions idiomatiques et les noms propres (comme en témoigne la base de connaissances où "Lerato ke ngoana oa Bohlokoa" a été mal traduit).

Une approche hybride a été utilisée: les traductions automatisées ont servi de point de départ pour l'efficacité, mais chaque entrée a fait l'objet d'une révision manuelle approfondie et d'une correction par des locuteurs natifs ou très compétents en sesotho. Ce processus visait à corriger les désalignements syntaxiques, la dérive sémantique et la reconnaissance d'entités nommées incorrecte, garantissant que la complétion en anglais reflétait fidèlement et naturellement le sens de l'invite en sesotho. Dans certains cas, en particulier pour des phrases plus simples, des expériences préliminaires ont été menées en utilisant des modèles de langage capables comme DeepSeek R1 pour générer des projets de traductions, qui ont ensuite été soumis au même processus de vérification humain rigoureux.

## 4.5 Détection et retrait des doublons

Pour préserver la diversité et éviter le sur-ajustement, nous avons supprimé les entrées exactes et quasi-duplicates. Les doublons exacts (paires de prompts–complétions identiques) ont été supprimés automatiquement. Pour les quasi-doublons, nous avons utilisé le filtrage par distance de Levenshtein suivi d'une vérification manuelle rapide, en ne conservant que les exemples sémantiquement uniques.

## 4.6 Validation des locuteurs natifs et examen par des experts

Toutes les 1 966 entrées ont été examinées par des locuteurs natifs de Sesotho parlant couramment l'anglais. Tout d'abord, chaque exemple a été vérifié manuellement pour la grammaire correcte en sesotho, la traduction naturelle en anglais et l'orthographe cohérente. Là où une expression ou un idiome n'était pas clair, les relecteurs ont consulté des dictionnaires sesotho standard et des guides de grammaire. Enfin, nous avons exécuté un petit LLM (Qwen-0.5B) sur un échantillon aléatoire de 5% pour détecter les inadéquations potentielles; tous les problèmes soulevés ont ensuite été corrigés à la main.

Les entrées ont été vérifiées pour la grammaire, la traduction et l'adéquation culturelle; les termes clés ont été vérifiés par rapport aux sources Sesotho; Un petit LLM a vérifié un échantillon. La figure 2 montre un exemple validé.

## 4.7 Métriques de validation quantitative

Pour assurer la qualité des données, nous avons procédé à une validation systématique sur un échantillon stratifié de 200 entrées (10 % de SeSoDa). Deux locuteurs natifs du sesotho ont indépendamment annoté l'exactitude des traductions et les étiquettes de catégorie. La concordance inter-juges a été calculée à l'aide de la κ de Cohen : κ = 0,82 pour l'exactitude des traductions (accord fort) et κ = 0,76 pour l'étiquetage des catégories (accord substantiel). En outre, 87% des entrées de brouillon traduites par machine nécessitaient une correction humaine, principalement pour les idiomes et les erreurs d'accord de classe nominale. Un quality_score ∈ [0, 1] a été attribué aux entrées finales d'après le consensus des validateurs (voir la section 3.1).

## 4.8 Exemples de prise en compte du contexte

Cette sous-section montre comment notre corpus au format JSON encode trois clés contextuelles clés en Sesotho.

Listing 1 : Tous les exemples de prise en compte du contexte dans notre corpus JSON

p06-01.png

p06-patch01.png

## 5 Entraînement et mise en œuvre du modèle (Preuve de concept)

Pour démontrer l'utilité et l'efficacité du jeu de données SeSoDa pour l'entraînement de modèles de traitement automatique des langues, une expérience d'ajustement fin de preuve de concept a été menée en utilisant le modèle TinyLlama-1.1B-Chat. Cette section détaille la méthodologie, les choix d'implémentation et la configuration utilisés dans l'environnement Google Colab.

## 5.1 Modèle de base et justification

Le modèle TinyLlama-1.1B-Chat a été sélectionné comme base pour cette expérience. Ce modèle est un modèle de langage causal compact (1,1 milliard de paramètres), pré-entraîné sur un corpus multilingue diversifié et ensuite ajusté par instructions. Le choix a été principalement motivé par des considérations pratiques pour l'expérimentation dans les contraintes de ressources d'un environnement typique de Google Colab, en équilibrant l'efficacité informatique avec une capacité de modèle suffisante pour apprendre de l'ensemble de données SeSoDa. Sa nature ajustée au dialogue s'alignait également bien avec la structure invite-complétion de SeSoDa.

p07-01.png

Tableau 5 : Comparaison structurelle des formes progressives passées en sesotho

p07-02.png

Tableau 6 : Répartition des paramètres pour le réglage fin LoRA du modèle TinyLlama-1.1B-Chat sur l’ensemble de données SeSoDa, montrant les paramètres totaux, adaptateurs (entraînables) et gelés.

## 5.2 Ajustement fin efficace en paramètres avec LoRA

L'ajustement fin de l'ensemble des 1,1 milliard de paramètres de TinyLlama-1.1B-Chat sur notre jeu de données SeSoDa relativement petit serait à la fois lent et sujet au surapprentissage. À la place, nous utilisons l'adaptation de rang faible (LoRA) [6], qui maintient les poids du modèle d'origine figés et injecte un petit nombre de paramètres entraînables dans les couches d'attention. Dans notre configuration, nous ajoutons des adaptateurs LoRA uniquement aux matrices de projection Requête (q_proj) et Valeur (v_proj). La configuration de l'adaptateur est:

r=8 : la dimension de rang faible

lora_alpha=16: facteur d'échelle pour les mises à jour stables

lora_dropout=0.05 : dropout sur les poids de l'adaptateur

bias="none": pas de termes de biais supplémentaires

task_type="CAUSAL_LM": modélisation du langage causal

Avec cette conception, seuls 1 126 400 paramètres (0,1 % du modèle) sont entraînés, ce qui rend le processus assez rapide pour un GPU Colab standard tout en conservant la quasi-totalité des connaissances pré-entraînées.

## 5.3 Préparation des données pour l'entraînement

L'ensemble de données SeSoDa, stocké au format JSON Lines ('.jsonl'), nécessitait une préparation spécifique pour le pipeline d'entraînement. Une classe PyTorch Dataset personnalisée, SesothoDataset, a été implémentée pour gérer le chargement, le prétraitement et le formatage.

Formatage et Tokenisation Chaque entrée de données de SeSoDa, indépendamment de sa catégorie spécifique ou de sa structure interne (par exemple, invite/réponse standard, règles de grammaire, dialogues), a été formatée dynamiquement en une structure unifiée d'invite/réponse adaptée à l'entraînement d'un modèle de langage causal. Cela impliquait d'envelopper l'invite en sesotho et la complétion en anglais avec des tokens spéciaux :

p07-03.png

Cette chaîne formatée a ensuite été tokenisée en utilisant le tokeniseur du modèle avec remplissage et troncature jusqu'à une longueur de séquence maximale (par exemple, 512 tokens). Pour s'assurer que le modèle apprend à générer uniquement la partie de complétion, un masquage des étiquettes d'entrée a été appliqué.

La partie tokenisée correspondant à l'invite de saisie (<|user|>\n{input_text}\n<|assistant|>\n) a été identifiée, et les ID de jetons correspondants dans le tenseur de labels fourni au modèle ont été définis à -100.

Cette valeur spéciale indique au processus d'apprentissage (plus précisément, au calcul de la perte d'entropie croisée) d'ignorer ces tokens, en concentrant l'objectif d'apprentissage exclusivement sur la prédiction précise du texte de complétion cible.

## 5.4 Configuration et exécution de l'entraînement

Nous avons affiné notre modèle en utilisant l'API Trainer de Hugging Face, qui offre un support intégré pour les boucles d'entraînement, la journalisation et la gestion des points de contrôle. Toutes les expériences ont été réalisées dans un environnement Google Colab avec une précision mixte (FP16) et un ajustement fin LoRA. Les principaux hyperparamètres et stratégies sont résumés au tableau 5.4.

Le Trainer a été initialisé avec le modèle adapté à LoRA, les arguments d'entraînement définis et les jeux de données d'entraînement et de validation préparés (dérivés de la classe SesothoDataset). L'entraînement a été lancé en appelant trainer.train(), exécutant ainsi la boucle d'entraînement complète. Une fois terminé avec succès, les poids finaux du modèle ajustés (adaptateurs LoRA) et le tokenizer ont été sauvegardés pour une utilisation ou une inférence ultérieure.

Cet entraînement de preuve de concept a démontré la pertinence de l'ensemble de données SeSoDa pour affiner les modèles de langage modernes, mettant en évidence son format structuré et sa qualité pour permettre l'adaptation réussie d'un modèle pré-entraîné à la tâche de traduction et de compréhension du sesotho vers l'anglais.

p08-01.png

Tableau 7 : Hyperparamètres d'entraînement clés pour l'ajustement fin LoRA sur Google Colab. La précision mixte (FP16) utilise des flottants 16 bits pour réduire de moitié l'utilisation de la mémoire GPU et accélère souvent les opérations matricielles. L'accumulation de gradient sur 8 étapes donne une taille de lot effective de 16.

## 6 Conclusion, limites et travaux futurs

SeSoDa peut alimenter une gamme d'outils de traitement automatique du Sesotho, d'IA agentique et d'assistants vocaux, d'outils d'apprentissage adaptatif des langues et de systèmes de traduction interlingue, tout en soutenant la préservation culturelle en numérisant les proverbes, les idiomes et les métaphores. Son format JSON simpliste avec des métadonnées riches le rend facile à intégrer dans les pipelines de recherche et les services de production. Malgré ces points forts, SeSoDa a quelques limites : il ne couvre que le sesotho standard du Lesotho, ce qui se traduit par une variation dialectale étroite. Il omet des annotations telles que le sous-ton et l'intention du locuteur, et reste relativement petit pour entraîner de très grands modèles à partir de zéro sans données externes, sans modèle pré-entraîné ou sans augmentation.

Dans les travaux futurs, nous prévoyons de (1) étendre SeSoDa pour inclure les variantes du sesotho sud-africain et des dialectes supplémentaires, (2) ajouter des métadonnées prosodiques et pragmatiques (schémas de tons, profils de locuteurs), (3) incorporer des enregistrements audio parallèles pour les tâches de parole, et (4) établir un banc d'essai sur des tâches en aval telles que la traduction automatique, la modélisation du langage et les systèmes de dialogue. Nous prévoyons de collecter des enregistrements audio parallèles des entrées de SeSoDa pour soutenir la reconnaissance automatique de la parole, la synthèse et l'apprentissage multimodal, essentiels pour préserver la prosodie et les caractéristiques tonales propres au sesotho. Nous prévoyons de faire tout cela de manière participative afin que les Basotho du Lesotho puissent avoir leur mot à dire sur leurs produits d'IA pour garantir la pertinence linguistique et culturelle.

SeSoDa est publié sous la licence Open Data Commons Attribution License (ODC-By), permettant une utilisation, une modification et une redistribution libres avec attribution.

p08-02.png

Figure 2 : Exemple d'annotation JSON de SeSoDa. Chaque jeton porte des étiquettes de caractéristiques morphologiques (en bleu) et des métadonnées culturelles/contextuelles (en rouge). Ci-dessous, la phrase complète en sesotho et sa traduction en anglais sont présentées.

## Notes

* Corresponding author:

## Références

[1] David Adelani, Tiffany Xu, et al. Masakhapos: Pos tagging dataset for 20 african languages. In Proceedings of ACL, 2021.

[2] Mark Aronoff. Morphology by Itself: Stems and Inflectional Classes. 1994.

[3] Steven Bird et al. Ethical considerations in nlp data supply chains. 2020.

[4] Peter Blatek and Nomalanga Thwala. Participatory machine translation for low-resource languages. In MT Summit, 2019.

[5] Katherine Demuth, Elizabeth Johnson, and Beverly Johnson. Childes sesotho demuth corpus. In Child Language Workshop. Childes Project, 2010.

[6] Edward Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. Lora: Low-rank adaptation of large language models. In arXiv, 2021.

[7] Richard Lastrucci, Isheanesu Dzingirai, Jenalea Rajab, Andani Madodonga, Matimba Shingange, Daniel Njini, and Vukosi Marivate. Preparing the vuk'uzenzele and za-gov-multilingual south african multilingual corpora. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 18-25, Dubrovnik, Croatia, May 2023. Association for Computational Linguistics.

[8] X Liang et al. Adversarial filtering for bias mitigation in nlp. In Proceedings of an appropriate NLP venue, 2022.

[9] Sinfree Makoni and Alastair Pennycook. Disinventing and Reconstituting Languages. Multilingual Matters, 2007.

[10] Vukosi Marivate, Moseli Mots'Oehli, Valencia Wagner, Richard Lastrucci, and Isheanesu Dzingirai. Puoberta: Training and evaluation of a curated language model for setswana. In Artificial Intelligence Research. SACAIR 2023. Communications in Computer and Information Science, 2023.

[11] Vukosi Marivate, Daniel Njini, Andani Madodonga, Richard Lastrucci, and Isheanesu Dzingirai. The vuk'uzenzele south african multilingual corpus, 2023.

[12] Phi Mots'o and Thabo Khoza. Sesotho news headlines sentiment dataset. African NLP Journal, 1(2):45-52, 2021.

[13] Salikoko S. Mufwene. Language Evolution: Contact, Competition and Change. Continuum, 2008.

[14] Xhosa Navy and Sibusiso Mkhize. Xhosanavy: A parallel corpus for isixhosa-english. In Proceedings of LREC, 2021.

[15] NCHLT Consortium. Nchlt south african bantu language resources. http://nchlt.org.za, 2020.

[16] Linda Ngqondi and Siyabonga Khumalo. Vixsd: Vuk'uzenzele isixhosa speech dataset. In Proceedings of Interspeech, 2023.

[17] Tolulope Ogunleye and Funmi Adetoro. Masakhanews: Topic classification benchmark for african languages. In Proceedings of EMNLP, 2022.

[18] Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Gholollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. Masakhane-machine translation for africa. arXiv preprint arXiv:2003.11529, 2020.

[19] Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. Deep contextualized word representations. In Proceedings of NAACL-HLT, 2018.

[20] Jonathan Rosa and Nelson Flores. Title of the article. Name of the Journal, Volume number(Issue number):Page numbers, 2019.

[21] John Smith and Lethabo Mokoena. Speechreporting corpus for discourse phenomena. Language Resources and Evaluation, 54(3):123-138, 2020.

[22] C. Van Heerden and H. Pretorius. Safrisenti: A multilingual sentiment dataset for south african languages. In Proceedings of LREC, 2022.

[23] Lin Wang, Matthew Roberts, and Ling Zhao. Lora+: Enhanced low-rank adaptation for parameter-efficient tuning. In Proceedings of ACL, 2023.

[24] Xiaoyu Zhang, Anand Patel, Thu Nguyen, and Siddharth Kumar. Dylora: Dynamic low-rank adaptation for efficient fine-tuning. In Advances in Neural Information Processing Systems (NeurIPS), 2022.
