> Machine translation (fr) of "Exploring Zoonotic Disease Knowledge Through AI for Enhanced Risk, Prevention, and Response Awareness in Low-Resource Languages" by Armand De Wet, Reolin Govender, Tedson Nkoana, Wanda Markotter, Abiodun Modupe, Vukosi Marivate, https://upjournals.up.ac.za/index.php/dhasa/article/view/6740, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Exploration des connaissances sur les maladies zoonotiques par l'IA pour une meilleure sensibilisation aux risques, à la prévention et à la réponse dans les langues à ressources limitées

Armand De Wet, Reolin Govender, Tedson Nkoana, Wanda Markotter, Abiodun Modupe, Vukosi Marivate

**Affiliations**  
Armand De Wet1, Reolin Govender1, Tedson Nkoana2, Wanda Markotter2,  
Abiodun Modupe1,3, Vukosi Marivate1,3,4, 5  
1Department of Computer Science, University of Pretoria,  
2Future Africa Institute, University of Pretoria,  
3Data Science for Social Impact,  
4AfriDSAI, University of Pretoria, 5Lelapa AI,  
Correspondence: 

## Résumé

L’inclusion linguistique limitée dans la communication de santé publique laisse de nombreuses communautés sud-africaines mal desservies, en particulier en ce qui concerne les informations essentielles sur les maladies zoonotiques telles que la rage. Cette étude pilote comble cette lacune en développant et en évaluant des méthodes basées sur l’IA pour fournir des informations fiables sur la rage aux locuteurs du sepedi, un groupe linguistique à faibles ressources. L'étude présente un jeu de données sepédi novateur et constitué avec soin de 60 paires question-réponse, créé grâce à un pipeline systématique : une analyse thématique de sources de référence en anglais a guidé la génération synthétique de paires QA, qui ont ensuite été traduites et vérifiées manuellement par un expert locuteur natif. Cet ensemble de données a été utilisé pour comparer deux grands modèles de langage, GPT-4o et Gemini-1.5 Flash, dans des conditions de base et affinées. L'évaluation a utilisé une grille de notation centrée sur l'humain évaluant la fluidité, l'exactitude et l'adéquation culturelle. Les résultats révèlent une nuance clé dans l'application des LLM aux domaines à faibles ressources. Le modèle de base GPT-4o, doté de solides capacités multilingues fondamentales, a surpassé toutes les autres configurations, y compris sa propre variante fine-tunée. En revanche, le réglage fin a apporté une nette amélioration au modèle Gemini de base moins performant. Ce résultat indique que le fine-tuning peut améliorer les modèles plus faibles ; ses avantages ne sont pas universels et peuvent être contrebalancés par la forte performance zero-shot des architectures de pointe lorsque les données d'entraînement sont rares. Le jeu de données QA sur la rage en Sepedi, soigneusement constitué, sera publié sous licence ouverte pour soutenir les travaux futurs en matière de communication sur la santé publique à faibles ressources. Les données peuvent être trouvées à ce lien GitHub.

## 1 Introduction

Les barrières linguistiques entravent de manière persistante une communication efficace en matière de santé publique en Afrique du Sud. Bien que les informations essentielles sur la santé soient largement disponibles en anglais, elles ne parviennent souvent pas aux communautés où les langues autochtones sont majoritairement parlées. Cet écart est périlleux dans le contexte de maladies à enjeu élevé comme la rage, une maladie zoonotique préventive mais mortelle qui continue de poser une menace dans les provinces rurales (World Health Organization, 2024; National Institute for Communicable Diseases, 2025). La rareté des ressources sanitaires accessibles et culturellement pertinentes dans des langues comme le Sepedi, parlée par plus de 4,6 millions de personnes, a été liée à une réduction de la sensibilisation aux maladies et à un traitement retardé, avec des conséquences graves (Makungo et al., 2025; Cotoc et Notaro, 2022).

L'émergence des grands modèles de langage (LLMs) présente une nouvelle opportunité pour combler ce fossé linguistique. Cette étude examine ce potentiel en développant et en évaluant des méthodes pilotées par l'IA pour fournir des informations fiables sur la rage en Sepedi. Au cœur de l'étude se trouve la création d'un nouveau jeu de données de questions-réponses (QA) structuré thématiquement en Sepedi. Pour construire cette ressource, des sources de santé publique de langue anglaise faisant autorité ont d’abord été analysées pour identifier les domaines thématiques clés. Ces thèmes ont ensuite été utilisés pour guider la génération de 60 paires de QA, qui ont été traduites en Sepedi et rigoureusement validées par un expert de langue maternelle pour assurer l’exactitude linguistique et culturelle. Cet ensemble de données a servi de base pour affiner et évaluer deux LLM de premier plan: GPT-4o d'OpenAI et Gemini-1.5 Flash de Google.

Ce document fait deux contributions principales. Premièrement, il présente ce qui est, à la connaissance des auteurs, le premier jeu de données QA organisé en sepedi pour un domaine spécifique de la santé publique. Le jeu de données est destiné à une publication publique sous une licence ouverte pour permettre une inspection et une réutilisation externes, et peut être trouvé à ce lien GitHub. Deuxièmement, il présente une évaluation comparative des LLM de base et affinés pour la communication en santé à faibles ressources. Les expériences ont donné un résultat significatif et contre-intuitif: le modèle de base GPT-4o, sans aucun réglage fin, a surpassé toutes les autres configurations, y compris sa propre variante réglée finement. Cette découverte remet en question l'hypothèse courante selon laquelle le fine-tuning est toujours optimal et souligne l'impact des capacités multilingues fondamentales solides lorsque les données d'entraînement sont rares. En revanche, le fine-tuning a apporté une amélioration marquée pour le modèle Gemini, indiquant que l'adaptation ciblée reste précieuse pour les modèles ayant des performances de base plus faibles dans ce contexte.

Le reste de ce document est organisé comme suit. La section 2 passe en revue les travaux connexes sur le traitement automatique des langues à ressources limitées et la communication en santé. La section 3 détaille notre processus de curation des données et l'analyse qui l'a guidé. La section 4 décrit notre approche de modélisation et les résultats obtenus. La section 6 discute des limites de l'étude et esquisse les orientations de recherches futures. Enfin, la section 5 résume nos principales conclusions et leurs implications plus larges.

Le présent document aborde cette lacune de deux manières. D'abord, il a construit un jeu de données de questions-réponses en sepédi sur la rage, à partir de documents publics sud-africains sur la santé, et vérifié par un locuteur natif du sepédi. Deuxièmement, il a évalué les variantes de base et affinées de deux grands modèles de langage, GPT-4o et Gemini-1.5 Flash, pour tester si elles peuvent générer des conseils de santé fiables et culturellement appropriés en sepedi. Il ne s'agit pas d'une étude générale sur "l'IA dans le domaine de la santé", mais d'un examen ciblé de la communication sur la rage en sepédi à l'aide de grands modèles de langage.

## 2 Revue de la littérature

Le développement d'outils d'IA efficaces pour la communication en santé publique dans des langues sous-dotées, comme le Sepedi, nécessite de naviguer à l'intersection du traitement automatique du langage naturel (TALN), de l'IA multilingue et de l'informatique médicale. Cette revue synthétise les recherches existantes dans ces domaines pour contextualiser les défis et les contributions de l'étude. La discussion se concentre sur trois aspects : la rareté des ressources linguistiques, l'utilisation des grands modèles de langage dans des contextes spécialisés et sous-dotés, et les méthodes guidant la curation et l'évaluation des données.

Cette pénurie est encore plus marquée dans des domaines spécialisés comme la santé publique. Des institutions comme l'Institut national des maladies transmissibles (NICD) produisent de nombreuses ressources en anglais sur des sujets comme la rage. Cependant, des documents similaires en Sepedi sont presque inexistants. Cette lacune linguistique entrave la communication efficace en matière de santé et accroît le besoin de jeux de données spécifiques au domaine qui soient à la fois médicalement pertinents et culturellement appropriés. Cette étude aborde directement ce problème en créant un jeu de données QA Sepedi sur la rage. Il fournit une ressource fondamentale pour le développement et l'évaluation de l'IA conversationnelle spécialisée.

## 2.1 Le défi de la rareté des données en Sepedi

Un manque de ressources numériques a longtemps entravé le développement du TAL pour les langues africaines. Le sepedi, en particulier, est systématiquement classé comme une langue à faibles ressources (Marivate et al., 2020). Les travaux de base du Centre national des technologies du langage humain (NCHLT) et des projets comme Atshumato ont mis en évidence la rareté des corpus structurés et des données annotées. Bien que les chercheurs aient démontré la faisabilité de l'entraînement de modèles pour le sepedi, ils notent constamment de graves contraintes liées à la taille et à la qualité du corpus (Makgatho et al., 2021). Le corpus Pedi demeure l’un des rares référentiels accessibles au public pour la langue, ce qui souligne le manque de ressources (Marivate et al., 2020).

## 2.2 Grands modèles de langage pour la communication en santé en contexte peu doté

Les progrès récents dans les LLM multilingues offrent une voie prometteuse pour combler les lacunes en matière d'information dans les soins de santé. La recherche a montré que l'ajustement fin de modèles sur des données spécialisées et spécifiques au domaine peut améliorer considérablement les performances. Par exemple, des études utilisant des dérivés de LLM dans la communication sanitaire vietnamienne ont démontré que le réglage fin ciblé améliore l'exactitude factuelle et la confiance des utilisateurs (Bui et al., 2025). De même, les travaux d'adaptation de modèles pour les systèmes de questions-réponses biomédicaux et ophtalmologiques ont confirmé que l'ajustement fin spécifique au domaine améliore à la fois la fluidité et l'exactitude factuelle (Tan et al., 2024 ; Christophe et al., 2024).

Ces résultats ont directement motivé notre décision d'expérimenter le réglage fin pour le Sepedi, plutôt que de s'appuyer uniquement sur le prompting zéro-shot. En outre, ce corpus de travaux met en lumière l'inadéquation des métriques automatisées standard (par exemple, BLEU, ROUGE) pour évaluer les performances dans des contextes spécialisés et peu dotés en ressources, justifiant ainsi la stratégie d'évaluation centrée sur l'humain employée dans notre étude.

## 2.3 Considérations méthodologiques pour l'analyse et l'évaluation

Le jeu de données a été construit en utilisant des techniques exploratoires NLP établies. La modélisation thématique, en particulier l’allocation de dirichlet latent (LDA) et la factorisation matricielle non négative (NMF), est efficace pour découvrir des thèmes latents dans les corpus de santé publique (Murel et Kavlakoglu, 2024; Murakami et al., 2017). Cette approche a été utilisée pour identifier les catégories informationnelles principales dans les documents sources. De même, la reconnaissance d'entités nommées (NER) est une méthode standard pour extraire des informations structurées, telles que les références organisationnelles et géographiques, à partir de textes (Li et al., 2022). Ces méthodes ont fourni une base empirique pour la structure thématique des paires QA générées.

Pour l'évaluation, notre approche centrée sur l'humain s'aligne sur un consensus croissant selon lequel une évaluation qualitative, dirigée par des experts, est essentielle dans les domaines à enjeux élevés. Contrairement aux métriques automatisées, une grille d'évaluation dirigée par des humains peut évaluer des dimensions telles que l'adéquation culturelle, la pertinence contextuelle et les nuances subtiles de l'exactitude factuelle, toutes essentielles pour construire des systèmes d'information sanitaire dignes de confiance. Cette approche qualitative garantit que notre évaluation de la performance du modèle est fondée sur l’efficacité communicative dans le monde réel plutôt que sur une similitude statistique abstraite.

## 3 Curation des données et analyse exploratoire

Un défi important dans le développement d'outils de TAL pour le sepedi est la rareté des textes numériques structurés et spécifiques au domaine. Pour remédier à cela dans le contexte de la rage, l'étude a adopté une approche en deux étapes. Tout d’abord, une analyse exploratoire des données (EDA) a été menée sur un corpus de langue anglaise afin d’identifier les principaux modèles thématiques et terminologiques. Deuxièmement, ces informations ont été utilisées pour guider la création d'un ensemble de données de questions-réponses (QA) synthétiques et de haute qualité en Sepedi pour l'ajustement fin.

## 3.1 Corpus source et analyse

Notre corpus initial a été compilé à partir de sources de langue anglaise faisant autorité, y compris des documents de sensibilisation du public de l'Institut national des maladies transmissibles (NICD), des rapports de surveillance régionaux et des études pertinentes évaluées par des pairs. Ce corpus a été soumis à un ensemble de techniques de TAL, y compris l'analyse de fréquence des mots, l'extraction de n-grammes, la modélisation thématique et la reconnaissance d'entités nommées (NER), afin de cartographier systématiquement le paysage informationnel de la rage dans le contexte sud-africain. L'objectif principal était d'établir un modèle de référence basé sur des preuves pour notre ensemble de données Sepedi.

## 3.2 Principales constatations tirées du corpus anglais

L’analyse a révélé un fort accent sur la santé publique et la réponse clinique. L'analyse de la fréquence des mots (figure 2) et l'extraction des n-grammes (figure 3) ont mis en évidence la centralité des termes tels que rage, animal, vaccination et expressions comme « prophylaxie post-exposition » et « rage en Afrique du Sud » (tableau 3).

Tableau 1 : Descriptions de sujets et thèmes clés utilisant le NMF

p03-01.png

Tableau 2 : Descriptions de sujets et thèmes clés utilisant LDA

p03-02.png

La modélisation thématique, utilisant à la fois l'allocation de dirichlet latent (LDA) et la factorisation matricielle non négative (NMF), a ensuite distillé ces modèles en groupes thématiques distincts (tableaux 2 et 1). Ces clusters s'alignaient de manière constante avec six domaines de santé publique fondamentaux :

1. Épidémiologie et surveillance

2. Prévention et contrôle

3. Virologie et diagnostic

4. Présentation clinique

5. Zones à risque géographique

6. Sensibilisation et éducation du public

Ces six domaines n'ont pas été choisis ad hoc. Ils ont été dérivés directement de sources sud-africaines faisant autorité en matière de santé publique, notamment les directives sur la rage de l'Institut national des maladies transmissibles (NICD), les rapports de surveillance provinciaux et les protocoles de gestion des morsures et de prophylaxie post-exposition à destination des cliniciens. La modélisation thématique, l'analyse de fréquence et la reconnaissance d'entités nommées sur ces matériaux ont confirmé que ces domaines capturaient les besoins informationnels fondamentaux concernant l'exposition, la vaccination, le signalement, l'escalade des symptômes et le risque géographique local.

p04-01.png

Figure 1 : Principales entités nommées identifiées à l'aide de la NER. Remarque : Certaines entités géographiques ont été mal classées en raison des limites du modèle (par exemple, « KwaZulu-Natal » a été classé comme ORG plutôt que GPE).

De plus, le NER a confirmé la pertinence régionale du corpus, identifiant des entités clés telles que l'Afrique du Sud, le Limpopo, le NICD et des vecteurs animaux spécifiques (figure 1). Bien que l'outil NER ait parfois mal classé certaines entités (p. ex., en traitant les provinces comme des organisations), il a fourni une confirmation de haut niveau utile de l'orientation du corpus.

Tableau 3 : Top 10 des trigrammes avec comptage des fréquences à partir du corpus source.

p04-02.png

p04-03.png

Figure 2 : Les 20 mots les plus fréquemment rencontrés dans le corpus source en anglais.

p04-04.png

Figure 3 : Réseau Bigram visualisant les paires de mots de base dans le corpus source.

## 3.3 Création guidée de l'ensemble de données Sepedi

Les six thèmes identifiés dans l’EDA ont servi de cadre structuré pour générer notre ensemble de données d’ajustement. Ce processus impliquait deux étapes clés :

1. Génération synthétique de paires question-réponse : Les premières paires question-réponse en anglais ont été produites en utilisant le GPT-4o d'OpenAI dans une session de navigateur interactive. Le modèle a reçu pour instruction de se comporter comme un explicateur de santé publique et de générer des réponses claires et non techniques sur la rage à l'intention d'un public général sud-africain. Les instructions ont souligné trois contraintes : (i) fournir des conseils médicalement responsables conformes à la pratique sud-africaine reconnue, (ii) décrire les actions immédiates après une exposition potentielle (par exemple le nettoyage des plaies et le signalement urgent) sans utiliser de langage alarmiste ou culpabilisant, et (iii) éviter d'inventer des services ou numéros de téléphone indisponibles. L'invite était itérative plutôt qu'entièrement scriptée : on demandait au modèle de générer des paires question-réponse pour chaque thème hautement prioritaire, les résultats étaient inspectés et les invites étaient affinées jusqu'à ce que tous les thèmes requis soient couverts. Aucun paramètre de décodage personnalisé (par exemple, la température ou le nombre maximum de jetons) n'a été défini manuellement dans cette interface, et les valeurs par défaut exactes du fournisseur de cette session ne sont pas récupérables. La « couverture complète » signifiait donc l'inclusion forcée de chacun des six domaines identifiés dans la section 3.2, et non l'acceptation aveugle de la première tentative du modèle.

Les 60 paires de questions-réponses en anglais ont été générées de manière à ce que les six domaines de la santé publique identifiés dans la section 3.2 (épidémiologie et surveillance, prévention et contrôle, virologie et diagnostic, présentation clinique, zones de risque géographique et sensibilisation et éducation du public) soient représentés. Au moins une paire QA a été créée pour chaque sous-thème au sein de ces domaines (par exemple, la vaccination, la réponse aux morsures et les exigences de signalement), garantissant qu'aucun domaine ne reste vide. Chaque domaine de base défini à partir de sources faisant autorité était présent dans l'ébauche avant la traduction, et aucun thème cliniquement significatif n'a été omis.

2. Traduction et vérification par un expert : Les paires en anglais ont ensuite été traduites en Sepedi à l'aide de GPT-4o et soumises à une revue manuelle par un locuteur natif du Sepedi ayant une familiarité pratique avec la communication en matière de santé. L'examinateur a examiné chaque paire de questions-réponses pour (i) l'exactitude grammaticale et le phrasé naturel dans Sepedi, (ii) la préservation de la signification factuelle de la source anglaise, (iii) la pertinence culturelle et situationnelle (par exemple, comment la recherche de soins ou l'exposition animale serait décrite de manière réaliste), et (iv) des conseils médicalement sûrs. Les corrections ont été appliquées au niveau de la phrase, et la terminologie des concepts clés de la rage (par exemple, la vaccination, le traitement post-exposition, le début des symptômes et l'urgence de déclaration) a été standardisée dans toutes les paires pour assurer la cohérence interne. Cette procédure reposait sur un seul expert réviseur et n'incluait pas un second évaluateur indépendant, donc aucun accord inter-évaluateurs n'a été calculé.

Cette méthodologie systématique nous a permis de surmonter la pénurie initiale de données en créant un ensemble de données Sepedi sur mesure et thématiquement robuste. Cet ensemble de données, bien que de taille modeste, est fondé sur les résultats empiriques de notre EDA et explicitement adapté pour affiner les LLM pour la communication sanitaire liée à la rage, formant la base des expériences détaillées dans la section 4.

## 4 Modélisation & Expérimentation

Cette section détaille la méthodologie expérimentale, y compris la sélection des grands modèles de langage, le processus de réglage fin, la stratégie d'évaluation et les résultats de notre analyse comparative.

## 4.1 Sélection du modèle

Deux modèles ont été sélectionnés pour cette étude : le gpt-4o-2024-08-06 d'OpenAI et le gemini-1.5-flash-001 de Google. Ces modèles ont été choisis pour des raisons à la fois pratiques et stratégiques. Les deux prennent en charge l'adaptation des paramètres via des API accessibles et offrent des SDK Python matures, qui facilitent l'intégration, l'expérimentation et l'orchestration de l'inférence. Leurs architectures transformeurs sous-jacentes et leur efficacité en matière de tokens en faisaient également des candidats adaptés à notre contexte à faibles ressources. L'objectif principal était de comparer deux modèles de pointe dans des conditions de base et d'ajustement fin pour évaluer leur capacité à générer des réponses précises en langue Sepedi.

## 4.2 Méthodologie d'ajustement fin

L'étape d'ajustement fin a utilisé le jeu de données validé de questions-réponses en Sepedi décrit à la Section 3.3. Chacune des 60 paires examinées a été convertie en la structure JSONL spécifique au fournisseur requise par les API de fine-tuning d'OpenAI et de Google (OpenAI, 2024 ; Google DeepMind, 2024). Les tâches de fine-tuning ont ensuite été lancées via les SDK respectifs, et les modèles GPT-4o et Gemini-1.5 Flash adaptés ont été exposés via leurs points de terminaison d'inférence. Cette sous-section se concentre donc sur la manière dont le jeu de données sélectionné a été consommé par les modèles et déployé pour l'inférence, plutôt que de redécrire le pipeline de création et de vérification des données déjà présenté dans la section 3.3.

## 4.3 Stratégie d'évaluation

Les métriques automatiques standard du TAL, telles que BLEU et ROUGE, sont connues pour être peu fiables dans les langues peu dotées et morphologiquement riches comme le Sepedi, car elles ne saisissent pas les formulations culturellement inappropriées ni les conseils médicalement dangereux. Pour cette raison, l'évaluation a été conçue autour du jugement humain plutôt que de s'appuyer uniquement sur les scores de similitude de texte.

On a créé une série de questions d'évaluation qui n'apparaissaient pas dans les données d'ajustement, mais qui suivaient les mêmes six thèmes de santé publique fondamentaux définis à la section 3 (épidémiologie et surveillance, prévention et contrôle, virologie et diagnostic, présentation clinique, zones géographiques à risque, et sensibilisation et éducation du public). Chaque question de cet ensemble a été posée à plusieurs variantes de modèles, et toutes les réponses des modèles ont été anonymisées et randomisées avant d’être notées. Cette configuration aveugle garantissait que l'examinateur ne pouvait pas voir quel système générait quelle réponse, ce qui réduisait le biais envers un modèle de fournisseur spécifique.

Le réviseur a été chargé d'évaluer chaque réponse pour son exactitude factuelle, sa clarté et son adéquation culturelle en Sepedi, en accordant une attention particulière au contenu lié à la sécurité, y compris les conseils sur l'exposition, la déclaration et le moment du traitement. Cette procédure a traité la tâche comme de la communication en santé, plutôt que comme de la traduction générique, et visait à se rapprocher de l'utilité réelle pour un utilisateur final parlant le Sepedi.

Un ensemble structuré de questions d'évaluation hors échantillon, distinct de l'ensemble d'entraînement mais aligné sur les six mêmes thèmes de santé publique, a été élaboré. Chaque question a été posée à quatre configurations modèles :

Base GPT-4o avec contexte

GPT-4o finement ajusté

Gemini-1.5 Flash de base avec contexte

Gemini-1.5 Flash finement ajusté

Les configurations « avec contexte » font référence à une stratégie simple d'ingénierie de requête dans laquelle chaque requête était précédée d'un résumé statique, rédigé manuellement, des informations clés sur la rage. Cette approche garantissait que les modèles de base avaient accès à des connaissances de domaine pertinentes sans la complexité d'un pipeline complet de génération augmentée par récupération (RAG). Toutes les sorties du modèle ont été anonymisées et leur ordre randomisé pour faciliter une évaluation aveugle par notre expert parlant Sepedi, minimisant ainsi les biais potentiels.

## 4.4 Rubrique d'évaluation

Les réponses du modèle ont été notées par rapport à une rubrique à cinq dimensions, détaillée dans le tableau 4. Les critères, la fluidité, l'exactitude factuelle, la pertinence, la clarté et la pertinence culturelle ont été évalués sur une échelle de cinq points allant de 1 (pauvre) à 5 (excellent). Ce cadre structuré a permis une analyse qualitative détaillée de la qualité des sorties, capturant des nuances qu'auraient manquées les métriques automatisées.

La rubrique a opérationnalisé la "qualité" telle qu'elle compte en pratique pour les conseils de santé : Un locuteur du Sepedi peut-il comprendre la réponse ? Les conseils sont-ils factuellement sûrs ? Le ton est-il localement approprié plutôt que culturellement étranger ou condescendant ?

Chaque critère a été noté sur une échelle de cinq points. Cela nous a permis de comparer les variantes du modèle sur les dimensions cliniquement et socialement pertinentes dans les messages de santé publique à enjeux élevés, plutôt que seulement sur le chevauchement du texte avec une référence.

## 4.5 Résultats et discussion

Les résultats de l'évaluation humaine, résumés dans la figure 4, révèlent des différences essentielles dans la performance du modèle. Contrairement à notre hypothèse initiale, le modèle de base GPT-4o a obtenu les scores les plus élevés sur les cinq critères, surpassant marginalement sa propre variante fine-tunée. Cela suggère que pour un modèle doté de capacités multilingues exceptionnellement fortes préexistantes, le fine-tuning sur un petit jeu de données apporte un bénéfice supplémentaire limité, voire inexistant.

En revanche, l'ajustement fin a produit une amélioration marquée pour le modèle Gemini. La version affinée a démontré une exactitude et une pertinence factuelles nettement meilleures par rapport à sa contrepartie de base, qui a obtenu le score le plus bas dans toutes les mesures. Cela met en évidence la valeur de l'adaptation spécifique au domaine pour les modèles ayant une performance de base plus faible dans une langue donnée à ressources limitées.

Ces résultats remettent en question l'hypothèse selon laquelle le réglage fin est universellement supérieur. Au lieu de cela, ils indiquent que l'efficacité de l'adaptation dépend fortement à la fois de la force du modèle de base et de l'échelle des données d'entraînement disponibles. Il est important de noter qu'un seul expert réviseur a mené cette évaluation. Bien que cela ait assuré la cohérence, cela introduit également une subjectivité ; les résultats doivent donc être interprétés comme indicatifs de la performance dans le cadre de cette étude pilote.

## 5 Conclusion

Cette étude pilote a étudié la faisabilité d'utiliser des LLM multilingues pour fournir des informations essentielles de santé publique sur la rage aux communautés de langue sepedi. En se concentrant sur une langue sous-dotée, ce travail a comblé une lacune significative dans l'accessibilité des ressources sanitaires numériques en Afrique du Sud. Il a exploré une voie vers une IA plus équitable sur le plan linguistique.

Tableau 4 : Grille d'évaluation utilisée pour l'évaluation humaine des réponses générées par le modèle en Sepedi.

p07-01.png

p07-02.png

Figure 4 : Graphique radar comparant les scores d'évaluation humaine selon cinq critères. Bien que le réglage fin ait amélioré les performances de Gemini, le modèle de base OpenAI a surpassé toutes les autres configurations, y compris sa version réglée finement. Les scores reflètent l'évaluation d'un seul expert évaluateur parlant le Sepedi.

La méthodologie a suivi un processus en plusieurs étapes, commençant par une analyse exploratoire de documents de référence pour identifier les thèmes clés de santé publique. Cette analyse a éclairé la création d'un jeu de données organisé de 60 paires de questions-réponses en sepedi, qui a ensuite été utilisé pour le réglage fin et l'évaluation de GPT-4o d'OpenAI et de Gemini-1.5 Flash de Google. En utilisant une grille d'évaluation centrée sur l'humain qui évaluait la fluidité linguistique, l'adéquation culturelle et l'exactitude factuelle, l'étude a comparé les performances des variantes de modèles de base et ajustés.

L’évaluation a permis d’obtenir un résultat clé et quelque peu contre-intuitif : le modèle GPT-4o de base a surpassé toutes les autres configurations, y compris sa propre version affinée. Ce résultat suggère que pour les modèles dotés de capacités multilingues fondamentales puissantes, les avantages de l'ajustement sur un petit jeu de données spécialisé peuvent être marginaux. En revanche, l'ajustement fin a significativement amélioré les performances du modèle Gemini, confirmant la valeur d'une adaptation spécifique à la tâche pour les LLM qui sont moins performants au niveau de base dans les langues peu dotées.

Cette asymétrie a des conséquences pratiques directes. Il suggère que dans un environnement de santé publique à faibles ressources, un modèle multilingue compétent peut déjà produire des conseils Sepedi utilisables lorsqu'il est associé à un conditionnement par prompt soigneux et à un amorçage contextuel, même sans ajustement fin spécifique à la tâche. En revanche, un modèle de base plus faible peut encore être rendu viable grâce à un réglage fin sur un ensemble de données petit mais vérifié. En pratique, la question n'est pas simplement "devrions-nous affiner", mais "quel type de modèle est en cours de déploiement". Cette distinction est cruciale pour tout déploiement dans le monde réel où les données étiquetées et la capacité d'examen par des experts sont limitées.

En résumé, cette recherche apporte une contribution précoce mais tangible à une IA équitable pour la communication en matière de santé. Son principal résultat n'est pas seulement un ensemble de modèles évalués, mais un flux de travail fondamental, de la curation thématique des données à l'évaluation centrée sur l'humain, qui peut être adapté à d'autres langues sous-dotées et à d'autres domaines de la santé. Les efforts futurs devraient privilégier le développement d’ensembles de données plus vastes, validés par la communauté, et de stratégies de déploiement robustes et adaptées à l’infrastructure afin d’améliorer la pertinence, la fiabilité et l’impact public de ces technologies.

Un obstacle majeur au déploiement est le manque d'infrastructure. L'approche actuelle suppose un accès en ligne aux points de terminaison d'inférence, ce qui n'est souvent pas garanti dans les zones rurales où le risque de rage est le plus élevé. Tout déploiement dans la réalité nécessitera des canaux capables de fonctionner hors ligne ou à faible bande passante (par exemple, SMS ou USSD), ainsi qu'une supervision humaine pour les escalades urgentes. Sans cela, les modèles techniquement solides ne se traduiront pas par un accès pratique.

Le flux de travail développé ici est intentionnellement modulaire. L'extraction thématique à partir de sources faisant autorité, la génération contrôlée de matériel QA, la correction par des locuteurs natifs pour l'adéquation linguistique et culturelle, et l'évaluation aveugle centrée sur l'humain peuvent, en principe, être répétées pour d'autres maladies et d'autres langues sud-africaines. Cela est important pour la scalabilité, car cela suggère que les agences de santé publique et les communautés linguistiques peuvent reproduire le processus pour des priorités telles que la santé maternelle ou la sensibilisation à la tuberculose sans avoir à reconstruire toute la méthodologie à partir de zéro.

## 6 Limites

Bien que cette étude pilote démontre le potentiel des LLMs pour la communication sanitaire en Sepedi, ses résultats sont soumis à plusieurs limitations qui définissent un agenda clair pour les travaux futurs.

Premièrement, la contrainte principale est le petit ensemble de données synthétiques de 60 paires question-réponse utilisées pour le réglage fin. Bien que soigneusement sélectionné pour sa pertinence thématique et son exactitude linguistique, sa taille limitée et son origine synthétique peuvent introduire des artefacts de traduction et ne pas parvenir à capturer pleinement la diversité des requêtes authentiques, spécifiques à une communauté. Cette rareté des données explique probablement pourquoi le réglage fin n'a produit que des améliorations marginales pour un modèle de base robuste comme GPT-4o, suggérant que l'adaptation à petite échelle n'a pas significativement amélioré ses capacités fondamentales solides.

Deuxièmement, le cadre d'évaluation, bien que qualitativement riche, reposait sur un seul expert examinateur. Cette approche, bien que cohérente, introduit une subjectivité potentielle et limite la généralisabilité de nos résultats. Une évaluation plus robuste nécessiterait un panel plus large d'évaluateurs et intégrerait des métriques structurées pour détecter les inexactitudes factuelles ou les hallucinations, qui sont cruciales pour un déploiement sûr dans un contexte de santé publique.

Troisièmement, la portée du projet était intentionnellement étroite, se concentrant sur une seule maladie (la rage) et une seule langue (Sepedi). L'applicabilité directe de ces modèles et résultats à d'autres domaines de la santé ou à des langues à faibles ressources n'est pas garantie sans une adaptation et une validation supplémentaires. Enfin, le prototype basé sur le web suppose un accès internet constant, ce qui reste un obstacle significatif dans de nombreuses communautés rurales que ce travail vise à servir. En se concentrant sur une langue peu dotée en ressources, ce travail a comblé une lacune substantielle dans l'accessibilité des ressources de santé numériques en Afrique du Sud. Il a exploré une voie vers une IA plus équitable sur le plan linguistique.

Cependant, le déploiement pratique reste limité par la disponibilité des infrastructures. L'approche actuelle suppose un accès aux points de terminaison d'inférence connectés à Internet, ce qui n'est pas garanti dans de nombreuses communautés rurales présentant le risque le plus élevé d'exposition à la rage. Cela crée un écart entre la faisabilité technique et la livraison réelle. Tout déploiement dans le monde réel nécessiterait des canaux capables de fonctionner hors ligne ou à faible bande passante, tels que le SMS ou l'USSD, ou des répondeurs légers sur appareil, ainsi qu'un mécanisme de supervision humaine dans les cas où l'escalade médicale est sensible au temps.

Le jeu de données QA validé sur la rage en sepedi décrit dans cette étude sera mis à la disposition du public sous une licence ouverte et peut être consulté à l'adresse suivante [lien GitHub]. Ceci est destiné à soutenir la reproductibilité et l'évaluation indépendante.

Ces limitations soulignent plusieurs directions clés pour les recherches futures :

Élargissement des ensembles de données grâce à la participation communautaire : Les travaux futurs devraient accorder la priorité à la création d’ensembles de données plus vastes et plus diversifiés pour remédier au goulet d’étranglement actuel en matière de données. Cela peut être réalisé grâce à des méthodes participatives, y compris l'engagement avec les agents de santé communautaires et les locuteurs locaux pour recueillir des questions authentiques et co-créer des réponses culturellement résonnantes.

Évaluation robuste et multi-examinateurs: Pour améliorer la fiabilité, l'évaluation future adoptera un cadre multi-examinateurs impliquant un panel de locuteurs natifs. Des protocoles pour la détection systématique des hallucinations et la vérification des faits par rapport à des sources médicales fiables compléteront cela.

Modèles de déploiement accessibles : les contraintes d'infrastructure constituent un obstacle pratique. Une priorité clé est d'explorer des modèles légers adaptés au déploiement hors ligne ou à faible bande passante. Cela inclut le développement d'interfaces accessibles via SMS ou USSD pour garantir un accès équitable aux communautés ayant une connectivité internet limitée.

Mise à l'échelle vers de nouveaux domaines et langues : Le workflow établi a été conçu pour être réutilisé. Les projets futurs adapteront ce cadre à d'autres sujets de santé publique critiques (par exemple, la santé maternelle, les maladies non transmissibles) et à d'autres langues sous-équipées d'Afrique australe.

En abordant ces domaines, ce travail peut être étendu vers des outils d'IA techniquement robustes, culturellement alignés et pratiquement accessibles pour la communication en matière de santé publique à travers le continent africain.

## Remerciements

Les auteurs remercient chaleureusement la chaire ABSA en science des données et le laboratoire Data Science for Social Impact (DSFSI) de l’Université de Pretoria. Ce travail a été soutenu par le Développement International du Royaume-Uni et le Centre de Recherche pour le Développement International (IDRC), Ottawa, Canada, dans le cadre du Programme AI4D Afrique. DSFSI reconnaît également les cadeaux de NVIDIA, Google.org, OpenAI et Meta.

Nous remercions également l’Institut national des maladies transmissibles du Service national des laboratoires de santé du Département national de la santé d’Afrique du Sud pour le soutien qu’il nous a apporté en matière de connaissances de base.

## Références

Nhat Bui, Giang Nguyen, Nguyen Nguyen, Bao Vo, Luan Vo, Tom Huynh, Arthur Tang, Van Nhiem Tran, Tuyen Huynh, Huy Quang Nguyen, and Minh Dinh. 2025. Fine-tuning large language models for improved health communication in low-resource languages. Computer Methods and Programs in Biomedicine, 263:108655.

Clément Christophe, Praveen K. Kanithi, Prateek Munjal, Tathagata Raha, Nasir Hayat, Ronnie Rajan, Ahmed Al-Mahrooqi, Avani Gupta, Muhammad Umar Salman, Gurpreet Gosal, Bhargav Kanakiya, Charles Chen, Natalia Vassilieva, Boulbaba Ben Amor, Marco A. F. Pimentel, and Shadab Khan. 2024. Med42: Evaluating fine-tuning strategies for medical LLMs: full-parameter vs. parameter-efficient approaches. Preprint, arXiv:2404.14779.

Crina Cotoc and Stephen Notaro. 2022. Race, zoonoses and animal-assisted interventions in paediatric cancer. International Journal of Environmental Research and Public Health, 19(13):7772.

Jing Li, Aixin Sun, Jianglei Han, and Chenliang Li. 2022. A survey on deep learning for named entity recognition. IEEE Transactions on Knowledge and Data Engineering, 34(1):50-70.

Mack Makgatho, Vukosi Marivate, Tshephisho Sefara, and Valencia Wagner. 2021. Training cross-lingual embeddings for setswana and sepedi. arXiv preprint arXiv:2111.06230.

Unarine Makungo, Lehlohonolo Kumalo, Jacqueline Weyer, Tumiso Malatji, Lebitsi Ranoto, and Veerle Msimang. 2025. Epidemiological trends of animal bites and human rabies cases in limpopo, south africa, 2011-2023: A retrospective review. Public Health Bulletin South Africa, 6(3). Polokwane Mankweng Research Ethics Committee Ref: PMREC 30 October UL 2024/A.

Vukosi Marivate, Tshephisho Sefara, Vongani Chabalala, Keamogetswe Makhaya, Tumisho Mokgonyane, Rethabile Mokoena, and Abiodun Modupe. 2020. Low resource language dataset creation, curation and classification: Setswana and sepedi. arXiv preprint arXiv:2004.13842.

Akira Murakami, Paul Thompson, Susan Hunston, and Dominik Vajn. 2017. ‹what is this corpus about?›: using topic modelling to explore a specialised corpus. Corpora, 12(2):243-277.

Jacob Murel and Eda Kavlakoglu. 2024. What is topic modeling?

National Institute for Communicable Diseases. 2025. Rabies (disease index).

Ting Fang Tan, Kabilan Elangovan, Liyuan Jin, Jie Yao, Yong Li, Joshua Lim, Stanley Poh, Wei Yan Ng, Daniel Lim, Yuhe Ke, Nan Liu, and Daniel Shu Wei Ting. 2024. Fine-tuning large language model (LLM) artificial intelligence chatbots in ophthalmology and LLM-based evaluation using GPT-4. Preprint, arXiv:2402.10083.

World Health Organization. 2024. Rabies.
