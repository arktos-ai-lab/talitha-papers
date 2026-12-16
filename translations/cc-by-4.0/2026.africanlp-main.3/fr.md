> Machine translation (fr) of "InstructLR: A Scalable Approach to Create Instruction Dataset for Under-Resourced Languages" by Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo, https://aclanthology.org/2026.africanlp-main.3/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## InstructLR : une approche évolutive pour créer un ensemble de données d'instructions pour les langues sous-dotées

Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo

**Affiliations**  
Mamadou K. KEITA1, Sebastien Diarra2, Christopher Homan1, Seydou Diallo3  
1Rochester Institute of Technology, 2RobotsMali 3MALIBA-AI

## Résumé

La génération de texte efficace et les interfaces de chat pour les langues à ressources limitées (LRL) restent un défi pour les grands modèles de langage (LLMs) à soutenir. Cela est principalement dû à la difficulté d’organiser des ensembles de données d’instruction de haute qualité pour les LRL, une limitation répandue dans les langues parlées sur le continent africain et dans d’autres régions. Les approches actuelles, telles que la traduction automatique et la génération de données synthétiques, produisent fréquemment des résultats qui manquent de fluidité ou même de cohérence orthographique. Dans cet article, nous présentons InstructLR, un nouveau cadre conçu pour générer des ensembles de données d'instructions de haute qualité pour les LRL. Notre approche intègre la génération de texte pilotée par LLM avec un mécanisme de filtrage de qualité à double couche: une couche de filtrage automatisée basée sur la génération augmentée par récupération (RAG) et une couche de validation humaine dans la boucle. S'inspirant de benchmarks tels que MMLU dans la définition des tâches, InstructLR a facilité la création de trois benchmarks d'instruction multi-domaines : ZarmaInstruct-50k, BambaraInstruct-50k et FulfuldeInstruct-50k.

## 1 Introduction

Les grands modèles de langage (LLM) sont compétents dans de nombreuses tâches, les modèles récents surpassant parfois les humains, en fonction de la langue. Ils ont tendance à performer sensiblement moins bien sur les langues à faibles ressources (LRL), telles que celles parlées à travers l'Afrique et d'autres régions, que sur les langues à ressources plus importantes. Cet écart de performance est manifestement dû à la représentation limitée de ces langues dans les jeux de données de pré-entraînement et de fine-tuning. Bien que les LLM tels que GPT-4 (OpenAI et al., 2024) et Gemini (Team et al., 2024) aient fait des progrès dans les capacités multilingues, de nombreuses LRL restent mal, voire pas du tout, soutenues.

Les approches existantes pour combler cette lacune se heurtent également à des limites majeures. La traduction automatique (MT) des ensembles de données de réglage fin des langues à ressources plus élevées en LRL produit souvent un texte non naturel qui ne parvient pas à capturer des nuances spécifiques à la langue (Zhu et al., 2024). La génération de données synthétiques entraîne souvent un contenu halluciné et un manque de sensibilisation culturelle (Guo et Chen, 2024). Le coût relativement élevé de la création de données d'instructions annotées par des humains pour les LRL aggrave la situation.

Nous présentons InstructLR, un nouveau cadre conçu pour produire des ensembles de données de réglage d'instructions de haute qualité pour les LRL grâce à une approche combinée qui équilibre l'automatisation avec la validation humaine en boucle. Contrairement aux approches de traduction directe qui produisent souvent des sorties non naturelles, InstructLR utilise la traduction au stade de la génération de la réponse aux instructions, où les instructions - initialement dans une langue à ressources élevées (par exemple, le français) - sont traduites vers la LRL cible avec les autres composants de sortie. Cela permet au modèle de générer des réponses contextuellement appropriées directement dans la langue cible (puisque les instructions à ressources élevées et à ressources faibles seront toutes deux intégrées lors de la génération des réponses)-plutôt que de traduire des paires complètes d'instructions-réponses. Nos contributions sont les suivantes :

Nous proposons InstructLR, un pipeline évolutif qui intègre la génération de LLM, la correction basée sur RAG et la validation humaine en boucle pour produire des données d'instruction de haute qualité pour les LRL.

Nous utilisons ce cadre pour créer trois bancs d'essai d'instructions multi-domaines à l'échelle de 50k : ZarmaInstruct-50k, BambaraInstruct-50k et FulfuldeInstruct-50k-all, sous licence CC-BY-SA 4.0, avec des liens disponibles à l'adresse suivante : https://huggingface.co/datasets/27Group/InstructLR_Generate_Datasets.

Nous menons des expériences comparant trois approches d'entraînement : le baseline zero-shot (sans ajustement fin), le baseline MT-Seed (ajustement fin sur des instructions traduites par machine), et InstructLR (ajustement fin sur la sortie de notre cadre). Cette comparaison vise à isoler l'efficacité de notre framework par rapport aux méthodes de traduction directe.

Notre évaluation aborde trois questions de recherche: (RQ1) Comment les LLM open-source se comportent-ils dans les tâches de suivi d'instructions pour ces LRL sans réglage fin? (RQ2) Dans quelle mesure le réglage fin sur les ensembles de données InstructLR améliore-t-il les performances par rapport aux lignes de base MT? (RQ3) À quel point les modèles entraînés sur InstructLR généralisent-ils bien aux tâches en aval ?

Notre étude démontre qu'InstructLR permet un suivi efficace des instructions dans des langues précédemment non prises en charge, en atteignant des scores BLEU de 22,8 (Zarma), 30,1 (Bambara) et 28,9 (Fulfulde) par rapport à des performances de référence proches de zéro. En outre, le cadre réduit les coûts de création d'ensembles de données de 88% grâce au filtrage automatisé de la qualité tout en maintenant une bonne qualité linguistique, comme l'ont validé les locuteurs natifs qui ont préféré les sorties d'InstructLR aux lignes de base de traduction automatique dans 78-84% des comparaisons.

## 2 InstructLR

Nous avons conçu InstructLR (Figure 1) pour aider à créer des ensembles de données d'instructions spécifiques au domaine pour les LRL.

InstructLR se compose de plusieurs étapes — incluant : l'instruction de départ, la création de paires instruction-réponse, la vérification automatique de la qualité, la validation humaine et le jeu de données final — organisées sous forme de pipeline. Dans cette section, nous décrivons chaque étape et montrons comment elles fonctionnent ensemble pour produire des données d'instruction propres.

## 2.1 Instruction sur les semences

Sélection des sujets Pour garantir que le jeu de données final soit complet et utile pour l'entraînement des modèles, InstructLR commence par constituer un ensemble diversifié de sujets. Nous nous inspirons de benchmarks multitâches établis comme MMLU (Hendrycks et al., 2021) car ils fournissent un cadre structuré de domaines de connaissance et de compétences de raisonnement. Notre processus de sélection vise une distribution équilibrée sur une large gamme de domaines. Celles-ci incluent les domaines STEM (par exemple, la Physique, les Mathématiques, l'Informatique), les sciences humaines (par exemple, l'Histoire, le Droit, la Philosophie), et les sciences sociales. Le but est de créer un ensemble de données qui soutient non seulement le rappel des connaissances, mais aussi le développement de capacités de raisonnement complexes.

Génération d'instructions sur les semences Après avoir rassemblé la liste des sujets, les instructions sur les semences sont générées dans un langage à ressources élevées. Cette approche est une adaptation nécessaire de la méthode d’auto-instruction (Wang et al., 2023) pour le contexte LRL. La boucle d'auto-instruction standard est techniquement impossible ici, car elle nécessite un modèle d'enseignant avec de fortes capacités génératives dans la langue cible pour créer de nouvelles instructions - une condition préalable que les modèles actuels ne répondent pas pour des langues comme Zarma. Notre méthode contourne cela en utilisant le LLM pour la tâche qu'il peut bien effectuer (idée en français). Le choix de la langue à ressources élevées dépend de sa présence dans la région où la langue cible LRL est utilisée - par exemple, les pays francophones utiliseront le français.

Le processus de génération de semences utilise une méthode d'auto-instruction modifiée, dans laquelle nous concevons un modèle d'invite de génération d'instructions (voir la section I.1) pour produire des instructions diverses et appropriées au domaine. Nous intégrons deux mécanismes de contrôle de qualité dans le prompt : (1) Nous ajoutons de la diversité dans les instructions en utilisant différents verbes directifs - par exemple, expliquer, décrire, analyser - pour éviter les instructions répétitives. (2) L'invite comprend des lignes directrices pour éviter les sorties qui contiennent des hallucinations, du contenu sensible ou qui tombent en dehors du domaine cible.

Le résultat est structuré dans un format JSONL, où chaque instruction est basée sur un sujet.

## 2.2 Paires d'instruction-réponse

Une fois que l'ensemble sélectionné d'instructions de départ est préparé, l'étape suivante consiste à générer des paires instruction-réponse dans la LRL cible. Cela se fait en utilisant un LLM avec une certaine capacité de base - la capacité de générer des sorties médiocres, mais acceptables - pour générer du contenu dans la LRL cible.

Le LLM est invité à utiliser un modèle de prompt structuré-(voir Section I.2)-avec des directives spécifiques pour gérer les cas limites souvent rencontrés lors de la traduction entre la langue à ressources élevées et la langue cible LRL, ainsi que d'autres spécifications telles que la longueur de la réponse. Les instructions de départ permettent au modèle de traduire les instructions vers la LRL et de générer des réponses directement dans la LRL, informées à la fois par les instructions de haute ressource et celles de la LRL, contrairement aux approches de TA qui traduisent des segments alignés préexistants. Le modèle inclut des contraintes explicites abordant : (1) L'adaptation des mots : règles pour gérer les termes techniques, les noms propres et le vocabulaire spécifique au domaine qui pourraient ne pas avoir d'équivalents directs dans la LRL cible. (2) Prioriser la compréhensibilité : directives pour prioriser la compréhensibilité et la fidélité par rapport à la traduction mot à mot. (3) Contraintes spécifiques à la langue : directives spécifiques à la langue qui ne peuvent pas être généralisées.

p03-01.png

Figure 1 : Le pipeline InstructLR pour la création de jeux de données de réglage d'instructions de haute qualité pour les LRL. Le pipeline commence par la curation des sujets et se termine par la sortie finale.

Pour les tâches de raisonnement, l'invite demande en outre un composant de chaîne de pensée (CoT) dans la LRL cible et garantit que les réponses générées incluent des étapes de raisonnement explicites dans la LRL.

Cette étape produit des ébauches structurées par champs de métadonnées clés, comme le montre le tableau 11. Chaque brouillon comprend l'instruction originale dans la langue à ressources élevées, l'instruction traduite dans la LRL cible, la réponse générée dans la LRL cible, et, pour les tâches de raisonnement, l'explication CoT - dans le cas des tâches de raisonnement - dans la LRL cible.

## 2.3 Filtrage de qualité à double couche

Les brouillons bruts produits par un LLM contiennent souvent des incohérences de domaine, des problèmes de fluidité et des erreurs factuelles, en particulier pour les LRL dont la couverture est limitée dans les données de pré-entraînement. Pour fournir un ensemble de données avec un taux d'erreur minimisé tout en maintenant l'effort humain abordable, nous avons mis en œuvre un pipeline de qualité à deux couches qui combine une évaluation de la qualité automatisée et humaine.

Couche 1 : Vérification automatique de la qualité Un vérificateur automatique de génération augmentée par récupération (RAG) traite les brouillons en utilisant une base de connaissances de phrases propres, de règles de grammaire et de glossaires de la LRL. Pour ancrer l'évaluation automatique de la qualité, le vérificateur RAG récupère des informations pertinentes pour guider les suggestions de correction de l'LLM, et garantit que chaque correction respecte les règles linguistiques de la LRL. Avec un n-shot prompting élaboré, il suggère des corrections ou signale les brouillons pour révision humaine. Lorsque le RAG réussit à corriger une ébauche, elle est marquée comme étant de « faible priorité » pour révision humaine. Si le RAG signale un projet comme problématique mais ne peut pas proposer une correction, il est marqué comme "priorité absolue" pour l'examen humain. Les brouillons sans problèmes détectés sont acceptés tels quels.

Le composant RAG est pratique lorsque le LLM utilisé pour la vérification a une compétence modérée dans la LRL. Pour les LRL sans support LLM, des stratégies alternatives pour la couche automatisée seraient nécessaires; et pour les LRL où les LLM sont déjà très compétents, une sollicitation plus simple pourrait suffire pour la vérification automatisée.

Niveau 2 : Validation humaine Une équipe de locuteurs natifs vérifie les brouillons signalés ou corrigés par le système RAG. Le protocole de validation humaine varie en fonction de la langue. Cependant, l'objectif principal est d'évaluer la grammaire, l'orthographe et la fluidité. Tous les brouillons corrigés et validés sont ensuite formatés en JSONL.

InstructLR est conçu pour être indépendant de la langue, nécessitant seulement une adaptation minimale pour cibler une nouvelle LRL. La modularité du framework permet d'améliorer ou de remplacer les composants en fonction du contexte.

## 3 Création et analyse des ensembles de données

Pour démontrer l'efficacité d'InstructLR pour générer des ensembles de données d'instructions, nous rapportons son utilisation pour créer un ensemble de données en zarma, une langue ouest-africaine parlée par plus de six millions de personnes (Keita et al., 2024).

## 3.1 Création d'instructions sur les semences

Pour cette étape, nous avons sélectionné 20 sujets-énumérés avec des descriptions dans le tableau 10-et procédé à la génération d'instructions. Puisque le zarma coexiste avec le français dans l’usage quotidien (Keita et al., 2024), nous avons choisi le français comme langue principale pour générer des instructions de semences, et un modèle approprié pour le français : le modèle Mistral 7b (Jiang et al., 2023). Nous avons ensuite généré des instructions en français par sujet et les avons également réparties équitablement entre les sujets (≈ 5% par sujet).

## 3.2 Génération d'ébauche

Une fois que nous avions l’ensemble d’instructions de base en français et leurs sujets associés, nous avons commencé à générer les premières ébauches de paires instruction-réponse en Zarma. Pour ce faire, nous avons testé plusieurs modèles - Gemini 2.5 Pro, GPT 4.o, et Llama 3.3 (Grattafiori et al., 2024) - pour déterminer lequel d'entre eux démontrait une compréhension relativement acceptable du Zarma.

Nous avons sélectionné Gemini 2.5 Pro en raison de sa compréhension de base du zarma. Bien qu'il ne soit pas parfait, il a surpassé les autres modèles en générant des textes Zarma cohérents avec moins d'hallucinations.

Nous avons ajusté le modèle de prompt (voir Section I.2) pour Gemini et avons inclus les directives spécifiques suivantes pour gérer les cas limites pouvant survenir lors de la traduction entre le français et le zarma. Cela incluait :

Manipulation des noms et des mots de prêt: Nous avons demandé au modèle de ne pas changer les noms propres. Par exemple, les noms de personnes, de villes comme Niamey, ou de pays comme le Niger devraient rester tels quels, rendus dans l'écriture phonétique de la langue cible. De même, pour les mots de prêt français courants déjà compris dans Zarma, le modèle a été invité à conserver la forme couramment utilisée.

Termes scientifiques ou techniques: Si le texte d'entrée contenait des termes scientifiques ou techniques qui n'ont pas d'équivalent direct, communément connu en Zarma, par exemple, un terme comme "photosynthèse" ou "algorithme", l'instruction était de garder le terme original inchangé. Les mêmes règles s'appliquent aux titres de livres, etc. L'objectif était d'éviter que le modèle n'invente de nouveaux mots qui ne seraient pas compris.

Gestion des mots français inconnus : Pour les mots français dans l'entrée que le modèle devait utiliser dans la sortie mais qui pourraient ne pas avoir d'équivalent standard ou d'emprunt courant dans la langue cible, nous avons permis un processus d'adaptation phonétique. Cela signifie que le modèle pourrait "franciser" le mot en l'écrivant dans l'écriture phonétique de la langue cible en fonction de sa prononciation française. Un bon exemple de ceci pourrait être le mot français "politique", qui pourrait être écrit comme "politik" en Zarma ou Bambara, si cela correspond à la façon dont ces mots sont généralement empruntés et écrits phonétiquement. Cela a été préféré plutôt que d'omettre le concept ou de faire une traduction directe potentiellement incorrecte.

## 3.3 Évaluation de la qualité

Construction de la base de connaissances : Notre vérificateur RAG a utilisé une base de connaissances de 3 000 phrases propres tirées de l’ensemble de données Feriji (Keita et al., 2024), 20 règles de grammaire Zarma chacune suivies d’exemples et des glossaires bilingues, tous codés avec un indice dense FAISS (Douze et al., 2025). Cette base de connaissances a permis au système de contextualiser et d’évaluer les ébauches avec une grande précision.

Modèle de base : Nous nous sommes appuyés sur le modèle flash Gemini 2.0 pour notre RAG. De même que pour la raison de la sélection de Gemini 2.5 Pro pour la génération de brouillons, le choix du modèle est guidé par le fait que le modèle a déjà une compréhension de base du langage.

Le détail complet de notre vérificateur RAG est expliqué dans la Section C.

Après avoir traité l'ensemble de données de 50 000 ébauches, 4 563 ébauches ont été marquées comme hautement prioritaires - un ratio de 9,126% de l'ensemble de données - tandis que 2 535 ont été corrigées avec succès par le RAG, considérées comme de faible priorité (5,07%). Les 42 902 projets restants ont été acceptés sans correction.

## 3.3.1 Évaluation humaine

Piscine d'annotateurs : Nous avons recruté cinq bénévoles, tous locuteurs natifs du zarma et ayant une expérience préalable de la lecture et de l'écriture dans cette langue. Avant de commencer le travail, les annoteurs ont suivi une courte séance de formation couvrant: la tâche d'annotation elle-même, comment utiliser les outils, et quels types de corrections sont acceptables. De plus, nous avons évalué l'accord inter-annotateurs à l'aide de l'Alpha de Krippendorff, et obtenu un score de 0,793 sur 351 échantillons des ensembles annotés. Les résultats de l'évaluation sont présentés au tableau 1.

Résultats de l'évaluation : Comme le montre le Tableau 1, parmi les 4 563 échantillons prioritaires signalés, les problèmes principaux détectés étaient des problèmes de fluidité (56,40 %), suivis d'erreurs d'utilisation incorrecte des suffixes (24,14 %) et d'erreurs de cohérence des temps (19,46 %). Parmi les 2 535 échantillons de faible priorité, 1 978 (78,028 %) étaient déjà corrects malgré le signalement par le système automatisé, les 557 restants (21,97 %) nécessitant uniquement des ajustements typographiques mineurs n'affectant pas la compréhensibilité.

## 3.4 Ensemble de données ZarmaInstruct-50k

En suivant le pipeline InstructLR, nous avons créé ZarmaInstruct-50k, le premier benchmark d'instructions multi-domaines dans la langue zarma. L'ensemble de données est composé de 50 000 paires instruction-réponse couvrant 20 sujets différents (comme le montre le tableau 10). Le Tableau 1 présente les statistiques de ZarmaInstruct-50k.

## 3.5 Généralisation au Bambara et au Fulfulde

Pour valider la nature linguistique et l’évolutivité de notre cadre, nous avons appliqué l’intégralité du pipeline InstructLR à deux LRL supplémentaires en Afrique de l’Ouest : Bambara et Fulfulde. Nous avons maintenu la méthodologie de base utilisée pour Zarma, générant 50 000 paires instruction-réponse pour chaque langue en utilisant les mêmes sujets de base et le français comme langue à haute ressource. L'objectif était de confirmer que le cadre pouvait être redéployé efficacement avec une adaptation minimale.

Le processus a donné lieu à deux nouveaux benchmarks à grande échelle : BambaraInstruct-50k et FulfuldeInstruct-50k. Les premières ébauches brutes générées par Gemini 2.5 Pro présentaient des schémas d'erreurs comparables à ceux observés dans Zarma, y compris des problèmes de fluidité mineurs et des hallucinations occasionnelles au niveau des mots, ce qui souligne la nécessité d'un mécanisme de filtrage de qualité à double couche pour traiter ces erreurs.

Plus de détails sur le processus de génération, l'évaluation de la qualité des résultats bruts et les statistiques complètes des ensembles de données pour Bambara et Fulfulde sont fournis à la section D.

## 4 Expériences

Nous évaluons InstructLR à travers des expériences systématiques qui évaluent à la fois la qualité de sortie et la performance des tâches en aval.

Configurations expérimentales Nous évaluons six modèles open-source à différentes échelles de paramètres : Gemma-3-270M, Gemma-3-1B, Gemma-3-4B (Team et al., 2025), Llama-3.1-8B (Grattafiori et al., 2024), Mistral-7B-Instruct-v0.3, et Phi-4 (Abdin et al., 2024). Pour chaque langue, nous divisons nos ensembles de données de 50k en 49 000 paires d'entraînement et 1 000 paires de test mises de côté pour l'évaluation.

Pour les baselines, nous comparons deux baselines; Baseline Zero-Shot : Chaque modèle de base évalué sur des ensembles de test sans ajustement fin. MT-Seed Baseline: Pour isoler l'effet de notre pipeline de génération, nous créons une comparaison contrôlée en utilisant la MT directe de nos instructions de semences françaises. Nous peaufinons Llama-3.1-8B (notre meilleur modèle dans toutes les langues expérimentées avant la MT) sur des ensembles de données créés en traduisant les mêmes 50 000 instructions de semences françaises en utilisant MADLAD-400 (Kudugunta et al., 2023) - parce que MADLAD est le seul modèle connu (jusqu'à cette date) qui supporte les trois langues de cette expérience. Cette approche évite la confusion causée par des instructions spécifiques à la culture dans des ensembles de données existants tels que Alpaca (Taori et al., 2023).

Nous utilisons unsloth (Daniel Han et son équipe, 2023) avec QLoRA (Dettmers et al., 2023) pour un réglage fin efficace. Les paramètres d'entraînement comprennent: taux d'apprentissage 2e-5, 3 époques, avec des réponses CoT incluses comme cibles supervisées. Nous veillons à ce qu’il n’y ait pas de chevauchement entre les ensembles d’entraînement et de test.

Le tableau 2 de l'évaluation automatique présente les résultats sur des ensembles de test réservés en utilisant les métriques BLEU (Papineni et al., 2002), ROUGE-L (Lin, 2004), et METEOR (Banerjee et Lavie, 2005). Les performances de l’essai Zero-shot démontrent les limites des LLM actuels pour ces langues, avec des scores proches de zéro dans tous les modèles, ce qui confirme que le zarma, le bambara et le fulfulde sont peu ou pas couverts par les modèles utilisés pour les formations.

Le réglage fin sur les ensembles de données InstructLR produit des améliorations importantes. Le modèle le plus performant (Llama-3.1-8B avec InstructLR) atteint 22,8 BLEU sur Zarma, 30,1 sur Bambara et 28,9 sur Fulfulde. Ces résultats démontrent que notre cadre permet des capacités efficaces de suivi des instructions dans des langues précédemment non supportées en raison de leur incapacité à générer des réponses cohérentes dans ces langues. Les baselines MT-Seed obtiennent des scores modérés (plage de 2,1 à 3,3) mais restent en deçà de la performance d'InstructLR. InstructLR obtient de bons scores dans toutes les langues, Bambara et Fulfulde affichant des notes particulièrement élevées (4,0-4,2). Les scores légèrement plus bas du zarma (plage de 2,9 à 3,7) reflètent la structure grammaticale plus complexe et nos critères d'évaluation lors du processus de validation humaine.

Tableau 1 : Caractéristiques et évaluation de la qualité de l'ensemble de données ZarmaInstruct-50k. * Pourcentage d'ébauches de haute priorité (4 563). † Pourcentage d'ébauches de faible priorité (2 535).

p06-01.png

## 4.1 Évaluation des tâches en aval

Pour évaluer l'utilité pratique au-delà de l'instruction-suivi, nous évaluons les modèles sur la reconnaissance d'entités nommées (NER). Nous avons créé des ensembles de données NER de 1 000 déclarations par langue avec des annotations pour les personnes, les lieux et les entités organisationnelles. Les modèles ont été invités à extraire des entités en utilisant le prompting zéro-shot sans ajustement spécifique à la tâche. Nous évaluons en utilisant l'exactitude de correspondance exacte et les scores F1 macro-moyennés.

Le tableau 4 montre que les modèles entraînés avec InstructLR démontrent une forte généralisation aux tâches en aval. InstructLR atteint des scores de correspondance exacte de 41,2 % (Zarma), 54,4 % (Bambara) et 50,6 % (Fulfulde), surpassant à la fois les lignes de base zero-shot (plage de 9-13 %) et les lignes de base MT-Seed (plage de 27-37 %).

Les améliorations par rapport aux baselines MT-Seed (des gains de 13 à 17 points de pourcentage) confirment que notre approche de filtrage de la qualité produit des données d'entraînement plus fiables qui permettent une meilleure généralisation des tâches.

## 5 Discussion

Nos résultats expérimentaux démontrent qu'InstructLR crée avec succès des jeux de données d'instructions utiles pour les langues sous-équipées. Les expériences confirment que les modèles sont fine-tunés sur nos langues.

La ligne de base MT-Seed sous-performe par rapport à InstructLR dans toutes les langues. Sur Zarma, InstructLR surpasse MT-Seed de 9,3 points BLEU (22,8 vs 13,5).

Évaluation humaine Nous réalisons une évaluation humaine complète avec des locuteurs natifs en utilisant notre modèle le mieux performant (Llama-3.1-8B avec InstructLR) selon trois protocoles d'évaluation.

Évaluation des préférences par paires Deux locuteurs natifs par langue ont comparé indépendamment les sorties du système sur 500 invites sélectionnées aléatoirement dans nos ensembles de test. Les évaluateurs ont choisi entre les sorties du système ou ont marqué des égalités lorsque les sorties étaient équivalentes en qualité.

Le tableau 3 montre une forte préférence pour InstructLR dans toutes les langues. Par rapport aux lignes de base zéro-shot, InstructLR gagne dans 89,2% des comparaisons Zarma, 94,0% des comparaisons Bambara et 91,8% des comparaisons Fulfulde. Les taux d'égalité élevés avec les baselines zero-shot (4-6 %) reflètent les cas où les deux systèmes ont produit une sortie minimale ou nulle. Lorsqu'il est comparé aux baselines MT-Seed, InstructLR maintient des avantages avec des taux de victoire de 78,4 % (Zarma), 83,6 % (Bambara) et 80,8 % (Fulfulde). Les marges inférieures par rapport à MT-Seed reflètent le fait que les deux systèmes produisent des résultats fluides, mais InstructLR démontre une qualité linguistique et une pertinence supérieures.

Évaluation de la qualité Des locuteurs natifs ont évalué 500 réponses par protocole sur trois aspects de qualité à l'aide d'échelles à 5 points : fluidité, exactitude et pertinence.

Le tableau 4 démontre les avantages de qualité d'InstructLR dans tous les aspects et langues. Les valeurs de référence zéro-shot obtiennent de mauvais résultats (1,1-1,6) car les données obtiennent des améliorations importantes par rapport aux valeurs de référence zéro-shot et MT. De plus, les gains de performance sur trois langues différentes — zarma, bambara et fulfuldé — prouvent la conception du cadre indépendante de la langue.

p07-01.png

Tableau 2 : Résultats des expériences basées sur les métriques. G = Gemma-3, L = Llama-3.1-8B, R-L = ROUGE-L, MTR = METEOR.

Un composant important derrière l'efficacité du cadre est son mécanisme de filtrage de la qualité à double couche. La couche automatisée basée sur RAG traite la majorité des données (85,8 %) sans intervention humaine, ce qui permet directement une réduction des coûts de 88 % par rapport à une annotation humaine complète (voir la section F). Cet équilibre rend la création de grands ensembles de données économiquement réalisable. La qualité des données obtenues est confirmée par les performances élevées sur les mesures automatiques, où le réglage fin donne des scores BLEU aussi élevés que 22,8 (Zarma), 30,1 (Bambara) et 28,9 (Fulfulde) à partir de niveaux de référence proches de zéro.

L'évaluation humaine souligne davantage ces résultats. Les locuteurs natifs ont montré une forte préférence pour les sorties d'InstructLR par rapport aux baselines dans 78-94% des comparaisons. En outre, le modèle entraîné sur ZarmaInstruct atteint un score de correspondance exacte de 41,2% sur une tâche NER à zéro tir, une amélioration considérable par rapport aux lignes de base. Ces résultats suggèrent que les ensembles de données d'InstructLR peuvent servir de ressources fondamentales pour des applications du monde réel.

p07-02.png

Tableau 3: Résultats de l'expérience sur les préférences humaines. L'évaluation humaine et MT-Seed ont été réalisées avec notre modèle le plus performant (Lama-3.1-8B avec InstructLR).

En résumé, ces résultats positionnent InstructLR comme un cadre efficace et économiquement avantageux pour la création d'un ensemble de données d'instructions multi-domaines pour les LRL, ouvrant ainsi plus d'opportunités de recherche pour ces langues.

## 6 Conclusion et travaux futurs

Cet article présente InstructLR, un cadre pour générer des ensembles de données d'instructions de haute qualité pour les langues peu dotées en ressources. Notre travail aborde le manque de données critiques qui limite la performance LLM dans ces langues. En utilisant ce pipeline, nous avons créé trois benchmarks à l'échelle 50k: ZarmaInstruct-50k, BambaraInstruct-50k, et FulfuldeInstruct-50k. Le filtre de qualité à deux couches du framework, qui combine la vérification basée sur RAG avec la validation humaine, corrige efficacement les erreurs tout en gérant les coûts. Nos expériences démontrent que le réglage fin de ces ensembles de données permet aux modèles open source de suivre les instructions dans les langues cibles, montrant des améliorations significatives par rapport aux lignes de base zéro et de traduction automatique.

Les travaux futurs seront axés sur plusieurs domaines clés. Nous visons à réduire la dépendance du cadre vis-à-vis des LLM commerciaux afin d'accroître son accessibilité. De plus, nous prévoyons d'étendre InstructLR à 12 nouvelles langues, y compris celles ayant des langues de contact à ressources élevées différentes et celles n'ayant pas de couverture existante par un LLM. Enfin, nous travaillerons au développement de techniques d'évaluation automatique de la qualité plus sophistiquées. Ces améliorations cibleront des règles grammaticales complexes et viseront à améliorer la détection des incohérences factuelles ou culturelles.

Tableau 4: Cotes de qualité humaine et NER en aval. L'expérience NER a été menée avec notre meilleur modèle de l'évaluation automatique: (Lama-3.1-8B avec InstructLR) (voir Tableau 2)

(a) Notations de qualité humaines.

p08-01.png

## Notes

1 Cette phase ne fonctionne que si le LLM choisi possède effectivement une capacité de base à générer dans la LRL cible. Sinon, le contenu produit serait des sorties hallucinées.

2 Les 50 000 instructions ont été traitées, et un aperçu des résultats est présenté au tableau 11.

(b) NER (correspondance exacte & macro-F1).

p08-02.png

## Références

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce NakatumbaNabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

Tuka Alhanai, Adam Kasumovic, Mohammad Ghassemi, Aven Zitzelberger, Jessica Lundin, and Guillaume Chabot-Couture. 2024. Bridging the gap: Enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. Preprint, arXiv:2412.12417.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics.

Pinzhen Chen, Shaoxiong Ji, Nikolay Bogoychev, Andrey Kutuzov, Barry Haddow, and Kenneth Heafield. 2024. Monolingual or multilingual instruction tuning: Which makes a better alpaca. In Findings of the Association for Computational Linguistics: EACL 2024, pages 1347-1356, St. Julian's, Malta. Association for Computational Linguistics.

Michael Han Daniel Han and Unsloth team. 2023. Unsloth.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, Damai Dai, Daya Guo, Dejian Yang, Deli Chen, Dongjie Ji, Erhang Li, Fangyun Lin, Fucong Dai, and 181 others. 2025. Deepseek-v3 technical report. Preprint, arXiv:2412.19437.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient fine-tuning of quantized llms. Preprint, arXiv:2305.14314.

Matthijs Douze, Alexandr Guzhva, Chengqi Deng, Jeff Johnson, Gergely Szilvasy, Pierre-Emmanuel Mazaré, Maria Lomeli, Lucas Hosseini, and Hervé Jégou. 2025. The faiss library. Preprint, arXiv:2401.08281.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad AlDahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Xu Guo and Yiqiang Chen. 2024. Generative ai for synthetic data generation: Methods, challenges and the future. Preprint, arXiv:2403.04190.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Mamadou Keita, Elysabhete Ibrahim, Habibatou Alfari, and Christopher Homan. 2024. Feriji: A FrenchZarma parallel corpus, glossary & translator. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 1-9, Bangkok, Thailand. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics.

Youmi Ma, Sakae Mizuki, Kazuki Fujii, Taishi Nakamura, Masanari Ohi, Hinari Shimada, Taihei Shiotani, Koshiro Saito, Koki Maeda, Kakeru Hattori, Takumi Okamoto, Shigeki Ishida, Rio Yokota, Hiroya Takamura, and Naoaki Okazaki. 2025. Building instruction-tuning datasets from human-written instructions with open-weight large language models. Preprint, arXiv:2503.23714.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2023. Cross-lingual generalization through multitask fine-tuning. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15991-16111, Toronto, Canada. Association for Computational Linguistics.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, and 262 others. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Victor Sanh, Albert Webson, Colin Raffel, Stephen H. Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Teven Le Scao, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, and 22 others. 2022. Multitask prompted training enables zero-shot task generalization. Preprint, arXiv:2110.08207.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemini Team, Rohan Anil, Sebastian Borgeaud, JeanBaptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M. Dai, Anja Hauth, Katie Millican, David Silver, Melvin Johnson, Ioannis Antonoglou, Julian Schrittwieser, Amelia Glaese, Jilin Chen, Emily Pitler, Timothy Lillicrap, Angeliki Lazaridou, and 1331 others. 2024. Gemini: A family of highly capable multimodal models. Preprint, arXiv:2312.11805.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024. AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571-13585, Miami, Florida, USA. Association for Computational Linguistics.

Alex Wang, Yada Pruksachatkun, Nikita Nangia, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2020. Superglue: A stickier benchmark for general-purpose language understanding systems. Preprint, arXiv:1905.00537.

Alex Wang, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2019. Glue: A multi-task benchmark and analysis platform for natural language understanding. Preprint, arXiv:1804.07461.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics.

Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, Tianle Li, Max Ku, Kai Wang, Alex Zhuang, Rongqi Fan, Xiang Yue, and Wenhu Chen. 2024. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. Preprint, arXiv:2406.01574.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Fine-tuned language models are zero-shot learners. Preprint, arXiv:2109.01652.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2765-2781, Mexico City, Mexico. Association for Computational Linguistics.

## A Limites

Bien qu'InstructLR offre un cadre robuste pour la génération de jeux de données d'instructions pour les LRL, nous reconnaissons plusieurs limitations qui affectent son efficacité et sa scalabilité actuelles.

Tout d'abord, notre cadre repose actuellement sur des LLMs commerciaux pour la génération du brouillon initial, car ce sont souvent les seuls modèles ayant même une capacité de base dans de nombreuses LRL. Cette dépendance introduit un facteur de coût qui peut poser un défi pour les chercheurs. De plus, le pipeline InstructLR exige que la LRL cible soit au moins minimalement couverte par une LLM existante. Pour les langues qui ne sont pas actuellement prises en charge par LLM, le cadre est inapplicable sans adaptations significatives.

Une autre limitation concerne la portée démontrée de notre cadre. Bien que nous l'ayons appliqué avec succès à trois langues ouest-africaines distinctes, les trois partagent le français comme langue de contact à ressources élevées. Par conséquent, des travaux supplémentaires sont nécessaires pour valider son efficacité pour les langues ayant des caractéristiques ou des systèmes d'écriture différents.

La portée de notre évaluation de la qualité présente également une limitation. Les couches d'évaluation automatique de la qualité et de validation humaine se concentrent principalement sur la correction grammaticale et la fluidité, et non sur l'exactitude factuelle. Des erreurs dans les connaissances de la source LLM pourraient donc se propager dans les ensembles de données finaux. De plus, le fait de se fier aux instructions françaises sur les semences, même sur des sujets généraux inspirés par MMLU, pourrait introduire un biais culturel en faveur des perspectives occidentales ou francophones. Enfin, notre validation humaine repose sur de petites pools d'annotateurs, ce qui peut ne pas capturer toute la variation dialectale au sein des communautés linguistiques.

## B Travaux connexes

## Tuning d'instructions pour les langages à faibles ressources

Le réglage des instructions aligne les LLM sur les besoins des utilisateurs en affinant les données d'instruction de tâche (Ma et al., 2025). Des benchmarks comme FLAN, T0, etc. fournissent des jeux de données d'instructions pour l'entraînement des LLMs (Wei et al., 2022; Sanh et al., 2022; Wang et al., 2024; Hendrycks et al., 2021; Wang et al., 2020, 2019). Cependant, ces avancées sont centrées sur les langues à ressources plus élevées, laissant les LRL avec une couverture marginale. Cela est particulièrement vrai pour de nombreuses langues africaines, en raison du manque de données spécifiques aux tâches et du coût abordable de la création de données. Des travaux récents comblent cette lacune grâce au réglage d'instructions multilingues. Muennighoff et al. (2023) ont montré que l'ajustement d'un modèle multilingue sur des tâches en anglais peut permettre le suivi d'instructions sans exemple dans d'autres langues présentes uniquement dans les données de pré-entraînement. De plus, l'ajout d'une petite portion de données multilingues lors de l'ajustement permet d'améliorer davantage les tâches dans la langue cible (Muennighoff et al., 2023). Néanmoins, les LRL « sévèrement » sous-dotées — en particulier les langues africaines — restent à la traîne, car les bancs d'essai actuels ne couvrent que des langues relativement mieux représentées, comme le haoussa ou le swahili.

Plusieurs travaux fournissent des données d'instruction spécifiquement pour les langues africaines. Par exemple, Masakhane a produit des jeux de données pour des tâches telles que la traduction automatique (MT) ou la reconnaissance d'entités nommées (par exemple, MasakhaNER prend en charge 10 langues africaines (Adelani et al., 2021)). AfriInstruct intègre les données de traduction (FLORES, MAFAND-MT pour 16 langues), les données de classification et de résumé automatique (XL-Sum, etc.), les corpus de sentiments (AfriSenti et NollySenti) et les bancs d'essai Masakhane (NER, étiquetage POS) dans un ensemble d'entraînement unifié (Uemura et al., 2024). Pourtant, celles-ci sont limitées à quelques langues africaines – pas même la moitié du total des langues présentes dans la région. Notre travail répond au besoin d'outils adaptés à l'échelle pour la construction de jeux de données d'instruction pour les LRL.

Instructions synthétiques En raison du manque de données d'instructions rédigées par des humains dans la plupart des LRL, une alternative populaire est la génération d'instructions synthétiques. Le cadre d'auto-enseignement proposé par Wang et al. (2023) a démontré que l'on peut créer un ensemble de données d'instructions en incitant un modèle de langage avec une poignée de tâches de départ à produire de nouvelles paires instruction-réponse. Suite à cela, les chercheurs ont exploré l'extension de l'auto-instruction à d'autres langues. Par exemple, Chen et al. (2024) traduisent les instructions anglaises d'Alpaca en huit langues pour comparer l'ajustement des instructions multilingues par rapport aux instructions monolingues, et constate que même les instructions traduites par machine peuvent fournir des avantages croisés linguistiques.

Par ailleurs, il est important de mentionner la tendance récente à utiliser les LLMs comme annotateurs pour réduire le coût de la création de données LRL. Par exemple, Alhanai et al. (2024) utilisent GPT-4o pour automatiser certaines parties de leur processus d'évaluation de la qualité en faisant évaluer par le modèle le texte généré sur des métriques telles que la fluidité et la cohérence factuelle.

Cependant, les approches de données purement synthétiques ne sont pas entièrement fiables en termes de qualité. Les instructions générées par le modèle peuvent contenir des erreurs, un phrasé non fluide ou un caractère culturel inapproprié dans la LRL cible. Des travaux récents soulignent la nécessité de contrôler soigneusement les données synthétisées par les LLM en utilisant des stratégies telles que la réécriture des instructions générées ou le fait que plusieurs LLM discutent entre eux pour stimuler le dialogue de rétroaction (Ma et al., 2025). Malgré ces solutions, cette limitation demeure et prouve la nécessité d'approches humaines dans la boucle au sein de ces processus.

InstructLR tire parti de ces approches précédentes et combine leurs forces dans un cadre unifié pour générer des données d'instructions synthétiques de qualité pour les LRL avec une intervention humaine minimale. Bien que les approches d'auto-instruction et de traduction offrent une scalabilité, elles manquent souvent de qualité pour les LRL. InstructLR répond à cette limitation en intégrant un processus robuste de filtrage de qualité à double couche prenant en compte les LRL, qui comprend des contrôles basés sur RAG et une validation humaine dans la boucle pour assurer une plus grande fidélité et fluidité.

## C RAG-Based Checker Détails

Dans cette section, nous donnons un aperçu du vérificateur RAG (Retrieval-Augmented Generation) développé pour l'évaluation de la qualité du texte Zarma. Notre système combine la récupération dense avec l'analyse de modèle linguistique pour détecter et corriger les erreurs grammaticales et améliorer la fluidité textuelle.

## C.1 Architecture du système

Le vérificateur RAG intègre deux composants principaux : un module de récupération et un module de génération/évaluation. Le module de récupération utilise une base de connaissances comprenant 3 000 phrases Zarma propres de l’ensemble de données Feriji (Keita et al., 2024), 20 règles de grammaire Zarma avec des exemples et des glossaires bilingues. Ces ressources ont été encodées avec un index dense FAISS (Douze et al., 2025) pour une récupération sémantique efficace.

Pour le composant de génération, nous avons utilisé le modèle Gemini 2.0 Flash, choisi pour sa compréhension des structures linguistiques du zarma. Ce modèle traite les informations contextuelles récupérées en même temps que le texte d'entrée pour effectuer la vérification et la correction grammaticales.

p11-01.png

Tableau 5: Mesures de performance du vérificateur basé sur RAG sur 300 phrases de test Zarma

Le système fonctionne à travers le flux de travail suivant:

1. Le texte d'entrée est analysé pour identifier les modèles d'erreur potentiels.

2. Les règles de grammaire pertinentes, les phrases d'exemple et les entrées de vocabulaire sont récupérées dans la base de connaissances.

3. Le contexte récupéré est intégré dans une invite qui guide le LLM à analyser et, si nécessaire, corriger le texte.

4. Le système produit une évaluation structurée, y compris l'identification des erreurs et des suggestions de correction.

Notre conception rapide était importante pour assurer des performances fiables. L'invite comprenait des instructions pour reconnaître les noms appropriés, maintenir la cohérence linguistique et fournir un raisonnement explicite pour toute correction.

## C.2 Protocoles d'évaluation

Pour évaluer le vérificateur RAG, nous avons conçu un ensemble de tests contrôlés de 300 phrases en zarma. L'ensemble de tests comprenait 200 phrases avec des erreurs grammaticales injectées, créées en demandant au modèle de langage profond DeepSeek v3 (DeepSeek-AI et al., 2025) de violer des règles de grammaire spécifiques en zarma, et 100 phrases non modifiées qui ont servi d'étalon-or pour mesurer les taux de faux positifs. Chaque phrase a été traitée par l'analyseur RAG, et les évaluations et corrections du système ont été comparées aux références en or.

## C.3 Résultats de l'évaluation

Le tableau 5 présente les résultats quantitatifs de l'essai contrôlé. Le score moyen de GLEU (0,8978) reflète un alignement proche du n-gramme avec les corrections d'or. L'exactitude M2 de 0,3400 indique qu'au moins une suggestion correspondait exactement à la correction de référence pour 34 % des phrases contenant des erreurs. Aucun faux positif n'a été enregistré sur les 100 phrases correctes. En outre, 2 locuteurs natifs de Zarma ont évalué la fluidité des sorties à 4.3/5.

## C.4 Configuration rapide

Le vérificateur utilise l'invite de base suivante:

p12-01.png

Figure 2 : Invite utilisée pour l'analyse et l'évaluation basée sur RAG.

## C.5 Analyse d'exemple

p12-02.png

Figure 3 : Exemple de sortie d'analyse RAG pour une seule phrase.

## D Généralisabilité : Adaptation d’InstructLR au Bambara et au Fulfulde

Pour valider l'adaptabilité et l'évolutivité d'InstructLR dans différentes langues, nous avons appliqué le cadre à deux langues supplémentaires d'Afrique de l'Ouest: Bambara et Fulfulde.

## Configuration expérimentale

Pour ces expériences, nous avons conservé la structure de pipeline de base utilisée dans l'implémentation Zarma. Nous avons généré 50 000 paires instruction-réponse pour le Bambara et le Fulfulde en utilisant Gemini 2.5 Pro, le même modèle utilisé pour le Zarma, avec des instructions réparties aléatoirement sur les 20 sujets. L'objectif était d'évaluer si le cadre pouvait se transférer à d'autres LRL avec des modifications minimales.

Pour évaluer la qualité de la sortie brute et mieux comprendre la nécessité de l'étape de filtrage automatisé, nous avons mis en œuvre une version simplifiée du pipeline en excluant le mécanisme de filtrage de qualité à double couche. Au lieu de cela, nous avons fourni un échantillon aléatoire de 300 paires instruction-réponse pour chaque langue à des locuteurs natifs pour une évaluation manuelle de la qualité.

## Résultats de l'évaluation

Pour Bambara, l'évaluation des locuteurs natifs a révélé qu'environ 26% des échantillons présentaient des problèmes de fluidité mineurs. Ces problèmes n'ont pas eu d'impact significatif sur la compréhension, mais ont indiqué la nécessité d'une meilleure formulation. Un problème plus significatif a été la détection de mots hallucinés dans 2 % des échantillons - un cas avec un mot en hindi et un autre contenant un mot en russe. Malgré ces problèmes, les 72 % d'échantillons restants ont été jugés corrects et compréhensibles.

Pour Fulfulde, l'évaluation a montré une tendance similaire, avec environ 17% des échantillons contenant des erreurs de fluidité et 1% contenant des mots hallucinés. Les erreurs dans Fulfulde souvent liées à son système complexe de classe de nom-quelque chose que notre vérificateur RAG pourrait gérer.

Pour les deux langues, les évaluateurs ont noté que le contenu était facilement accessible aux locuteurs bilingues. Cette accessibilité découle de l'approche du cadre en matière de terminologie technique, qui est demeurée inchangée ou qui a été adaptée du français. Bien que cela assure la compréhension pour les locuteurs bilingues, les locuteurs monolingues pourraient faire face à des défis avec ces concepts techniques.

Ces expériences à grande échelle avec le bambara et le fulfulde démontrent que la composante centrale de génération d'instruction-réponse d'InstructLR se transfère bien à travers des LRL linguistiquement diverses. La présence de problèmes de fluidité et d'hallucinations souligne l'importance de l'approche de filtrage de qualité à double couche pour produire des ensembles de données haute fidélité à grande échelle.

## Protocole d'annotation et assurance qualité E

L'intégrité des ensembles de données finaux repose en partie sur la qualité et la cohérence de la couche de validation humaine. Pour assurer un haut niveau de précision, nous avons conçu et mis en œuvre un protocole structuré pour le recrutement, la formation et la gestion du flux de travail des annoteurs. Cette section fournit un compte rendu détaillé de ce processus.

## E.1 Recrutement et formation

Nous avons recruté une équipe de locuteurs natifs pour chaque langue cible. L'effort de validation primaire pour ZarmaInstruct-50k a été mené par une équipe de cinq annotateurs. Pour les évaluations initiales de la qualité de Bambara et Fulfulde, nous avons travaillé avec deux locuteurs natifs pour chaque langue. Tous les participants sont des étudiants diplômés ayant une formation formelle en informatique et maîtrisent à la fois leur langue maternelle et le français. Bien qu'aucun n'ait eu d'expérience formelle préalable en annotation linguistique, leur expérience technique a facilité une adoption rapide des exigences de la tâche structurée.

Avant de commencer la tâche principale d'annotation, tous les participants ont suivi une séance de formation obligatoire de 40 minutes. La session couvrait :

1. Objectifs du projet: Un aperçu de l'objectif du projet de créer des ensembles de données d'instruction de haute qualité et le rôle de la validation humaine dans la correction des erreurs nuancées que les systèmes automatisés manquent.

2. Outillage: Une présentation pratique de l'interface d'annotation, qui a été implémentée dans Google Sheets pour ses fonctionnalités d'accessibilité et de collaboration en temps réel.

3. Directives linguistiques : une revue détaillée des directives d'annotation (voir la section E.3), avec un accent sur la distinction entre différents types d'erreurs.

Après l'entraînement, les annotateurs ont participé à une phase de calibrage. Au cours de cette phase, tous les annoteurs ont évalué indépendamment un ensemble commun de 50 ébauches. Ensuite, l'équipe s'est réunie pour discuter de leurs décisions et résoudre les éventuels désaccords.

## E.2 Flux de travail et outils d'annotation

La tâche d'annotation a été entièrement gérée dans un environnement Google Sheets partagé. Chaque langue avait un cahier de travail dédié, et les ébauches étaient assignées aux annotateurs par lots de 200. La feuille a été structurée avec les colonnes suivantes pour créer un flux de travail clair et efficace:

draft_id : identifiant unique pour chaque paire instruction-réponse.

instruction_lrl: L'instruction originale, non corrigée, dans la LRL cible, telle que générée par le LLM. Ce champ a été verrouillé.

response_lrl: La réponse originale, non corrigée dans la LRL cible. Ce champ a été verrouillé.

rag_status: Le statut assigné par le vérificateur automatisé (par exemple, 'top_priority', 'low_priority').

is_correct: Un menu déroulant avec deux options ('Oui', 'Non'). Les annoteurs ont sélectionné « Oui » si l'ébauche était entièrement exempte d'erreurs.

corrected_instruction: Un champ modifiable où l'annoteur fournirait la version corrigée de l'instruction, si nécessaire.

corrected_response : Un champ modifiable pour la version corrigée de la réponse.

error_category : Un menu déroulant avec des catégories d'erreurs prédéfinies (par exemple, 'Fluency', 'Suffix Misuse', 'Tense Inconsistency', 'Orthography'). Ces données structurées étaient essentielles pour notre analyse des erreurs.

comments : un champ de texte optionnel permettant à l'annotateur de laisser des notes sur les cas ambigus ou les corrections complexes.

Les annoteurs ont reçu l'instruction d'évaluer d'abord l'ébauche et de définir l'indicateur is _correct. Si ils choisissaient 'Non', ils devaient ensuite fournir des corrections dans les champs 'corrected_' correspondants et sélectionner la catégorie d'erreur principale.

## E.3 Directives d'annotation

Pour maintenir la cohérence, tous les annoteurs ont adhéré à un ensemble défini de lignes directrices:

Tableau 6: Statistiques de l'ensemble de données BambaraInstruct-50k.

p14-01.png

Tableau 7 : Statistiques du jeu de données FulfuldeInstruct-50k.

p14-02.png

1. Préserver l'intention sémantique : La règle principale était de corriger les erreurs linguistiques sans altérer le sens ou l'intention de base de l'instruction française originale. L'objectif était de corriger la langue, pas le contenu.

2. Prioriser la fluidité et le naturel: Les corrections devraient aboutir à un texte qui sonne naturel pour un locuteur natif. Cela impliquait souvent de reformuler des phrases grammaticalement correctes mais idiomatiquement maladroites en raison de la traduction littérale.

3. Corriger toutes les erreurs linguistiques: Les annotateurs étaient chargés d'identifier et de corriger toutes les erreurs grammaticales, orthographiques (orthographe) et syntaxiques. Cela comprenait des problèmes de temps, d'accord nom-verbe et d'utilisation abusive de mots de fonction ou de suffixes.

4. Assurer une gestion cohérente des emprunts : Les annotateurs ont suivi les mêmes règles fournies au LLM : les termes techniques du français devaient être conservés, et les autres mots non traduisibles devaient être rendus à l'aide d'une adaptation phonétique.

## E.4 Catégories d'erreurs courantes et exemples de correction

Lors de la phase de validation humaine, plusieurs schémas d'erreurs récurrents sont apparus. Le tableau 8 fournit des exemples illustrant ces erreurs courantes et les corrections appliquées par les annoteurs pour la langue zarma.

## E.5 Accord Inter-Annotateurs (IAA)

Pour valider la cohérence de notre processus d'annotation et la clarté de nos directives, nous avons mesuré l'accord inter-annotateurs (IAA). Nous avons calculé l'alpha de Krippendorff (α). Pour le jeu de données Zarma, un échantillon aléatoirement sélectionné de 351 brouillons a été annoté par tous les cinq annotateurs. Pour Bambara et Fulfulde, un plus petit échantillon de 50 ébauches a été annoté pour valider la tâche initiale d'évaluation de la qualité.

Tableau 8 : Exemples d'erreurs courantes et de corrections appliquées en Zarma.

p15-01.png

Les résultats, présentés dans le tableau 9, montrent un niveau élevé d'accord pour la tâche d'annotation primaire de Zarma et d'accord pour les évaluations initiales de Bambara et Fulfulde.

Le score alpha assez élevé pour Zarma (α = 0,793) indique que les lignes directrices étaient efficaces et que les annoteurs les ont appliquées. Une analyse des désaccords a révélé deux sources principales :

Subjectivité dans la fluidité : la source la plus fréquente de désaccord provenait de la nature subjective de la fluidité. Un annotateur pourrait accepter un phrasé comme adéquat, tandis qu'un autre suggérerait un phrasé alternatif.

Variation dialectale: Des désaccords mineurs ont parfois surgi à partir de variations régionales dans le vocabulaire ou les structures de phrases préférées.

Dans tous les cas de désaccord, la version finale incluse dans l'ensemble de données a été déterminée par un vote majoritaire. S'il n'y avait pas de majorité, une décision finale a été prise par l'auteur principal en consultation avec les annotateurs.

## F Comparaison des coûts

Pour quantifier l'efficacité économique de notre cadre, nous fournissons une comparaison détaillée des coûts pour la construction d'un ensemble de données d'instructions LRL de 50 000 paires selon trois scénarios distincts: LLM uniquement (pas de QC), correction humaine complète et notre pipeline proposé InstructLR (RAG + Human). L'analyse, résumée dans la Figure 4, couvre à la fois les modèles d'API commerciaux et les modèles open-source auto-hébergés, en tenant compte de leurs coûts par jeton et des taux d'erreur de base estimés - la proportion de paires générées nécessitant une correction avant tout filtrage.

Notre modèle de coût repose sur les estimations suivantes à jour :

Coûts LLM: Nous utilisons une moyenne de 75 jetons par paire instruction-réponse, totalisant environ 3,75 millions de jetons pour l'ensemble des données. Les prix des API commerciales sont estimés à 12 $/1M de jetons pour Gemini 2.5 Pro et 10 $/1M de jetons pour GPT-4o. Les modèles open source auto-hébergés ont un coût de calcul négligeable, estimé à moins de 0,01 $ / 1M de jetons sur un seul GPU grand public.

Coût de l'annotation humaine : Nous supposons qu'un annoteur professionnel peut examiner et corriger une paire générée à un coût de 0,40 $ par paire. Ce taux a été choisi en se basant sur une étude similaire menée par le passé.

Taux d'erreur de référence : Sur la base de nos premières expériences, nous utilisons les taux d'erreur suivants pour les brouillons générés bruts : Gemini 2.5 Pro (15 %), DeepSeek-V3 (25 %), GPT-4o (70 %) et Llama-3-8B (95 %).

Les résultats montrent des différences de coûts principalement dues au travail humain requis. Dans un scénario de correction humaine complète, chacune des 50 000 ébauches est examinée. Cela fixe le coût de la main-d'œuvre humaine à un substantiel 20 000 $ (50 000 paires × 0,40 $/paire), ce qui rend le coût initial de l'API LLM (45 $ pour Gemini) presque insignifiant pour le budget total du projet. Ce coût élevé rend la création de grands ensembles de données "TRÈS DIFFICILE" pour de nombreuses équipes de recherche.

Tableau 9 : Scores d'accord inter-annotateurs

p16-01.png

Le pipeline InstructLR vise à relever ce défi. Notre processus de filtrage à double couche réduit le nombre de paires nécessitant une révision humaine d'environ 88%, ce qui signifie que les validateurs n'ont besoin d'inspecter que les 6 000 paires marquées comme « prioritaires » ou corrigées par le système RAG. Cela réduit le coût de validation humaine de 20 000 $ à seulement 2 400 $ (6 000 paires × 0,40 $/paire).

Ce gain d'efficacité a plusieurs implications. Pour un modèle commercial performant comme Gemini 2.5 Pro, InstructLR réduit le coût total du projet de 20 045 $ (correction complète) à 2 445 $, soit une économie de près de 88 %. Le cadre rend même les modèles avec des taux d'erreur très élevés économiquement viables ; un modèle Llama-3-8B auto-hébergé, malgré son taux d'erreur de 95 %, peut être utilisé pour produire un ensemble de données de haute qualité pour un coût total d'environ 2 400 $, le filtre RAG automatisé gérant la grande majorité des erreurs.

Ces résultats soulignent que la valeur "primaire" d'InstructLR réside dans sa réduction ciblée du travail humain. En fusionnant la génération évolutive des LLM avec un filtre de qualité automatisé et efficace, notre cadre rend la création de jeux de données d'instructions à grande échelle et de haute qualité pour les LRL financièrement réalisable.

## G Zarma Règles de grammaire

Nous avons rédigé les règles ci-dessous en fonction de la documentation linguistique et des observations provenant de multiples sources. Les règles ne sont pas limitées à celles-ci ; cependant, cela constitue une base pour les travaux futurs.

## Règle 1: Pronoms - Pronoms personnels

Les pronoms personnels en zarma sont invariables dans les cas nominatif, objectif et possessif.

ay - je, moi, mon

ni - toi, ton/ta (singulier)

a (nga) - lui, elle, il; son, sa, son

iri (ir) - nous, nous, notre

p16-02.png

i (ngey, ey) - ils, elles, leur, leurs

## Règle 2: Pronoms - Pronoms démonstratifs

Les pronoms démonstratifs indiquent des éléments spécifiques; un suffixe din peut être ajouté aux noms pour la spécificité.

wo - ceci, cela

wey - ceux-ci, ceux-là

## Règle 3: Pronoms - Pronoms indéfinis

Les pronoms indéfinis se réfèrent à des entités non spécifiques.

boro - quelqu'un, une (personne)

hay kulu - tout

hay fo - quelque chose

## Règle 4: Noms - Article défini

Les articles définis s'expriment en ajoutant "a" ou "o" au nom en fonction de sa terminaison.

## Modèles :

Terminaison en « a » : ajouter « a » (ex. zanka → zankaa) ; exceptions : les textes antérieurs à 1999 peuvent ne pas être modifiés.

Terminaison « o » : changer en « a » ou ajouter « a » (ex. wayboro → waybora).

p17-01.png

Figure 4 : Coût total estimé du projet pour la production de 50 000 paires instruction-réponse sous trois scénarios de contrôle de qualité. Chaque barre montre le coût combiné de calcul/API du LLM et toute annotation humaine requise.

Terminaison « ko » : changer en « kwa » (par ex. darbayko → darbaykwa).

Finissant par "e, i, u, consonne" : changer en "o" ou ajouter "o" (ex. wande → wando).

Terminaison « ay » : changer « ay » en « a » ou ajouter « o » (par ex. farkay → farka ou farkayo).

## Exemples :

zanka → zankaa - un enfant → l'enfant

wayboro → waybora - une femme → la femme

darbayko → darbaykwa - un pêcheur → le pêcheur

hansi → hanso - un chien → le chien

farkay → farka - un âne → l'âne

## Règle 5: Noms - Pluriel défini

Le pluriel défini est formé en remplaçant la voyelle du singulier défini par "ey".

Remplacez la voyelle finale par "ey" (par exemple zankaa → zankey).

zankaa → zankey - l'enfant → les enfants

hanso → hansey - le chien → les chiens

farka → farkey - l'âne → les ânes

## Règle 6: Noms - Article indéfini

Il n'existe pas d'article indéfini explicite ; « fo » (un) est utilisé pour préciser « un certain » ou « un ».

Ajoutez "fo" après le nom pour la spécificité (par exemple musu → musu fo).

musu - un chat

musu fo - un (certain) chat, un chat

## Règle 7: Noms - genre

Pas de genre grammatical ; des mots spécifiques indiquent le masculin/féminin pour les êtres vivants.

alboro - homme

wayboro - femme

## Règle 8 : Verbes - Action accomplie (Temps du passé)

Les verbes sans auxiliaires indiquent des actions accomplies (temps du passé).

Sujet + Verbe (par ex. ay neera).

ay neera - j'ai vendu

a neera - il/elle a vendu

zankaa kani - l'enfant est allé se coucher

## Règle 9 : Verbes - Action inachevée (Temps futur)

Le temps futur utilise le "ga" auxiliaire avant le verbe.

Sujet + ga + Verbe (par ex. ay ga neera).

ay ga neera - Je vais vendre

i ga neera - ils vendront

## Règle 10: Verbes - Aspect continu

L'aspect continu utilise "go no ga" avant le verbe pour les actions en cours.

Sujet + go no ga + Verbe (par ex. ay go no ga neera).

ay go no ga neera - Je vends

a go no ga neera - il/elle vend

## Règle 11 : Verbes - Subjonctif

Le subjonctif utilise "ma" pour indiquer des actions possibles.

Sujet + ma + Verbe (par ex. ay ma neera).

ay ma neera - Je devrais vendre

ni ma neera - tu devrais vendre

## Règle 12 : Verbes - Impératif

L'impératif utilise "ma" ou "wa" avant le verbe, ou simplement le verbe seul.

p18-01.png

p18-02.png

p18-03.png

p18-04.png

## Règle 13: Verbes - À être

Le verbe « to be » varie selon le contexte : « go », « ya... no », ou « ga ti ».

A go fu - Il/elle est à la maison

Ay ya alfa no - Je suis un enseignant

Nga ga ti wayboro — Elle est une femme

## Règle 14: Verbes - Verbes irréguliers

Certains verbes placent les objets de manière inhabituelle (par ex. l'objet direct avant le verbe sans « na »).

Ay di a - Je l'ai vu

A ne ay se - Il/Elle m'a dit

## Règle 15 : Adjectifs - Adjectifs qualificatifs

Les adjectifs suivent le substantif qu'ils modifient.

fu beeri - une grande maison

hansi kayna - un petit chien

## Règle 16 : Structure de la phrase - Ordre de base

L'ordre de base des phrases est sujet-verbe-objet (SVO).

Ay neera bari - J'ai vendu un cheval

## Règle 17 : Structure de la phrase - Objet direct

L'objet direct avant le verbe nécessite "na" dans le passé positif.

Ay na bari neera - J'ai vendu un cheval

## Règle 18 : Structure de la phrase - Objet indirect

L'objet indirect est marqué avec "se" après l'objet.

Ay no bari wayboro se - J'ai donné un cheval à la femme

## Règle 19 : Négation - Passé négatif

Le passé négatif utilise "mana" après le sujet.

Ay mana neera - Je n'ai pas vendu

## Règle 20: Négation - Négatif présent/futur

Le négatif présent/futur utilise « si » au lieu de « ga ».

Ay si neera - Je ne vends pas / ne vendrai pas

## H Sujets sélectionnés

Dans cette section, nous fournissons la liste des sujets - et une brève description pour chacun - que nous avons utilisés pour la création d'ensembles de données tout au long de ce document.

## I Modèles de requêtes

Dans cette section, nous montrons tous les différents modèles d'invites utilisés dans le framework InstructLR.

## I.1 Modèle d'invite d'instructions sur les semences

## I.2 Modèle d'invite d'instruction-réponse

Nous avons alimenté le modèle Gemini avec l'invite ci-dessous pour obtenir une paire instruction-réponse LRL à partir d'une entrée française.

## J Instantanés de jeux de données générés

Tableau 10 : Liste des 20 thèmes utilisés pour la génération des ensembles de données.

p19-01.png

p19-02.png

Figure 5: Prompt utilisé pour générer des instructions de semences à partir d'un domaine spécifique.

p19-03.png

Figure 6: Configuration rapide pour générer des paires d'instructions LRL (Low-Resource Language).

Tableau 11 : Instantané de 20 paires instruction-réponse de ZarmaInstruct-50k. Instantané des brouillons générés. Les colonnes représentent : instr_fr = instruction en français, instr_lrl = instruction dans la langue cible LRL, resp_lrl = réponse dans la LRL, CoT_lrl = Chaîne de Pensées dans la génération de la réponse dans la LRL (N/A pour les sujets non liés à la raison), topic_fr = nom du sujet en français, lang = code de langue.

p20-01.png
