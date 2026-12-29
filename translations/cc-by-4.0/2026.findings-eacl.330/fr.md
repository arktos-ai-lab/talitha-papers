> Machine translation (fr) of "Multi-Hall-SA: A Cross-lingual Benchmark for Multi-Type Hallucination Detection in Low-Resource South African Languages" by Sello Ralethe, Jan Buys, https://aclanthology.org/2026.findings-eacl.330/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Multi-Hall-SA : un banc d'essai interlingue pour la détection d'hallucinations de plusieurs types dans les langues sud-africaines peu dotées

Sello Ralethe, Jan Buys

**Affiliations**  
Sello Ralethe and Jan Buys  
Department of Computer Science, University of Cape Town, South Africa  
, 

## Résumé

Les hallucinations générées par les grands modèles de langage (LLMs) posent des défis importants pour leur application aux langues peu dotées. Nous présentons Multi-Hall-SA, un banc d'essai interlingue pour la détection des hallucinations couvrant l'anglais et quatre langues sud-africaines peu dotées : l'isiZulu, l'isiXhosa, le Sepedi et le Sesotho. Dérivé de textes gouvernementaux, ce banc d'essai classe les hallucinations en quatre types alignés sur des taxonomies établies d'erreurs factuelles : les décalages temporels, les erreurs d'entité, les inexactitudes numériques et les erreurs de localisation. La validation humaine confirme la qualité et l'alignement interlingue de nos hallucinations générées synthétiquement. Notre méthodologie d'alignement interlingue permet une comparaison directe des performances entre les langues bien dotées et les langues peu dotées, révélant des écarts notables dans les capacités de détection. L'évaluation de quatre modèles de pointe montre qu'ils détectent jusqu'à 23,6% moins d'hallucinations dans les langues sud-africaines par rapport à l'anglais. L'augmentation des connaissances réduit cette disparité, diminuant les écarts de performance interlingues de 59,4 % en moyenne. Au-delà de l'introduction d'une ressource validée pour les langues peu dotées, Multi-Hall-SA fournit un cadre pour évaluer et améliorer la fiabilité factuelle à travers les frontières linguistiques, favorisant un développement de l'IA plus inclusif et équitable. Nous publions l'ensemble de données.

## 1 Introduction

Les grands modèles de langage (LLM) ont transformé le traitement du langage naturel, mais leur tendance à générer des hallucinations (informations fausses ou non étayées) pose des défis importants, en particulier pour les langues à faibles ressources (Maynez et al., 2020; Filippova, 2020; Zhou et al., 2021). Ce défi est particulièrement aigu pour les langues africaines, où les données d'entraînement et les ressources informatiques limitées augmentent la fréquence des hallucinations et compliquent les efforts de détection (Xu et al., 2023; Raunak et al., 2021). Dans des domaines critiques tels que les soins de santé, l’éducation et la communication publique, ces risques sont amplifiés, car la désinformation peut avoir de graves conséquences sociétales (Maynez et al., 2020; Falke et al., 2019).

Ce défi est urgent pour les langues sud-africaines qui, malgré le fait de servir des millions de locuteurs et de détenir un statut officiel, restent peu desservies par les technologies actuelles de TAL. Pour répondre à cette lacune critique, nous présentons Multi-Hall-SA, un banc d'essai multilingue de détection d'hallucinations dérivé de sources gouvernementales couvrant quatre grandes langues sud-africaines : isiZulu, isiXhosa, Sepedi et Sesotho.

Multi-Hall-SA va au-delà des approches de détection d'hallucination existantes grâce à une taxonomie qui s'appuie sur les classifications établies d'hallucinations factuelles (Huang et al., 2025a), conçue pour évaluer les capacités de détection interlingue. Notre cadre identifie et catégorise quatre types distincts d'hallucinations factuelles: les erreurs basées sur l'entité, temporelles, numériques et basées sur la localisation. Ces catégories s'alignent sur les taxonomies antérieures des hallucinations extrinsèques (Li et al., 2023) tout en se concentrant sur les erreurs factuelles vérifiables pouvant être identifiées de manière cohérente à travers les langues.

En s'appuyant sur des sources gouvernementales de haute qualité, nous garantissons la fiabilité du banc d'essai tout en maintenant l'adéquation culturelle et linguistique. Une caractéristique distinctive de Multi-Hall-SA est sa méthodologie d'alignement interlingue, qui permet une comparaison directe des performances des modèles entre les langues bien dotées (anglais) et les langues peu dotées. Cette structure parallèle à travers les langues fournit des aperçus sur la façon dont les capacités de détection des hallucinations varient à travers les frontières linguistiques, révélant des disparités systématiques qui restent cachées dans les benchmarks monolingues.

Pour garantir la qualité des données, nous avons effectué une validation humaine avec des locuteurs natifs, obtenant une concordance inter-juges substantielle (kappa de Cohen moyen = 0,83). Cette validation confirme à la fois l'alignement sémantique des faits entre les langues et la mise en œuvre correcte des types d'hallucination prévus, comblant une lacune importante dans la génération de benchmarks synthétiques pour les langues peu dotées.

Notre travail contribue à la fois à la détection des hallucinations et au traitement des langues peu dotées en : (1) fournissant un cadre validé pour catégoriser et détecter plusieurs types d'hallucinations fondés sur des taxonomies établies, (2) créant un jeu de données parallèles validé par des humains pour l'anglais et quatre langues sud-africaines, (3) établissant une méthodologie pour générer des hallucinations contrôlées adaptées à l'évaluation interlingue avec assurance qualité, et (4) introduisant une approche d'évaluation augmentée de connaissances qui réduit les écarts de performance interlingues tout en reconnaissant sa nature idéalisée comme un plafond pour les systèmes de récupération en conditions réelles.

Nos évaluations approfondies révèlent des écarts de performance interlingues significatifs, les modèles détectant jusqu'à 23,6 % de moins d'hallucinations dans les langues sud-africaines par rapport à l'anglais. L'augmentation des connaissances s'avère une stratégie d'atténuation utile, réduisant cet écart de 59,4 % en moyenne sur toutes les langues et tous les modèles. Ces résultats soulignent l’importance de développer des techniques spécialisées pour les langues à faibles ressources afin d’assurer une détection fiable des hallucinations dans divers contextes linguistiques.

## 2 Travaux connexes

Les récentes avancées en génération de langage naturel ont placé la détection des hallucinations au premier plan de la recherche en TAL. Nous examinons les approches actuelles de détection des hallucinations, les stratégies d'atténuation et leurs limitations dans les contextes à faibles ressources.

## 2.1 Cadres de détection des hallucinations

Les méthodes de détection des hallucinations ont évolué des simples métriques de chevauchement aux approches neuronales sophistiquées (Pagnoni et al., 2021; Dhingra et al., 2019). Les méthodes dépendantes des références utilisent des comparaisons avec la vérité terrain pour identifier les incohérences, comme le montrent PARENT et PARENT-T (Dhingra et al., 2019; Wang et al., 2020b), qui évaluent la fidélité en mesurant l'alignement avec les documents sources et les références. En résumé automatique, des mesures spécialisées comme FEQA (Durmus et al., 2020), QAGS (Wang et al., 2020a) et QuestEval (Scialom et al., 2021) utilisent des techniques de génération de questions et de réponses.

Les méthodes sans référence offrent des solutions lorsque la vérité terrain est indisponible, en utilisant la quantification de l'incertitude (Huang et al., 2025b; Manakul et al., 2023) et des vérifications de cohérence interne (Elaraby et al., 2023; Raj et al., 2022). Les récentes avancées incluent les approches d'auto-cohérence (Manakul et al., 2023), l'évaluation atomique fine (Min et al., 2023), et les bancs d'essai spécifiques à la tâche (Li et al., 2023).

Des cadres taxonomiques ont émergé pour catégoriser les types d'hallucinations de manière systématique. Huang et coll. (2025a) font une distinction entre les hallucinations intrinsèques (qui contredisent l'entrée) et les hallucinations extrinsèques (non vérifiables à partir de l'entrée). Li et al. (2023) catégorisent davantage les hallucinations factuelles en sous-catégories incluant les erreurs d'entité, de relation et de contradiction. Notre taxonomie s'appuie sur ces classifications établies, en se concentrant sur les hallucinations factuelles extrinsèques qui peuvent être vérifiées de manière cohérente à travers les langues.

Ces approches, bien qu'efficaces pour les langues bien dotées, restent largement non évaluées dans les contextes à faibles ressources. Notre travail comble cette lacune en fournissant un banc d'essai spécifiquement conçu pour l'évaluation interlingue avec des types d'hallucination contrôlés alignés sur les taxonomies établies.

## 2.2 Stratégies d'atténuation et applications

Le domaine a développé diverses stratégies d'atténuation des hallucinations dans les applications de TAL. Pour le résumé automatique abstractif, les chercheurs ont proposé des modifications architecturales (Aralikatte et al., 2021; Cao et al., 2018; Li et al., 2018) et des techniques d'apprentissage contrastif (Cao et Wang, 2021). Les approches de post-traitement (Cao et al., 2020; Dong et al., 2020) ont montré leur efficacité, bien que leurs exigences computationnelles limitent leur application dans les environnements à ressources contraintes.

Les systèmes de dialogue ont bénéficié de l'ancrage des connaissances (Shuster et al., 2021) et de la génération contrôlée (Rashkin et al., 2021), tandis que la traduction automatique a exploré le filtrage des corpus (Raunak et al., 2021), la divergence factorisée (Briakou et Carpuat, 2021), et des objectifs d'entraînement spécialisés (Wang et Sennrich, 2020). Ces approches reposent souvent sur des données et des ressources informatiques étendues, limitant leur applicabilité dans un contexte peu doté.

## 2.3 Défis dans les contextes à faibles ressources

L'intersection des langues peu dotées et de la détection des hallucinations présente des défis uniques qui restent largement non abordés (Xu et al., 2023; Raunak et al., 2021). Les bancs d'essai existants se concentrent principalement sur les langues bien dotées, créant une lacune dans la compréhension des schémas d'hallucination dans des contextes à faibles ressources. Cette disparité est particulièrement évidente pour les langues africaines, où les ressources limitées du TAL aggravent les défis de détection.

Les travaux antérieurs se sont principalement concentrés sur l'augmentation de données (Xu et al., 2023) et l'apprentissage par transfert interlingue (Raunak et al., 2021), mais manquent de cadres d'évaluation systématiques avec assurance qualité. Les bancs d'essai récents de détection d'hallucination comme HaluEval (Li et al., 2023), FactScore (Min et al., 2023), et SelfCheckGPT (Manakul et al., 2023) offrent des capacités d'évaluation améliorées mais négligent l'évaluation interlingue, en particulier pour les langues peu dotées. De plus, ces bancs d'essai manquent généralement de validation humaine lorsqu'ils sont étendus à de nouvelles langues, une lacune importante que nous comblons grâce à notre protocole de validation.

Multi-Hall-SA aborde ces limites en introduisant des techniques spécialisées pour les langues africaines à faibles ressources avec une validation humaine complète. Contrairement aux approches précédentes nécessitant des données d'entraînement étendues (Feng et al., 2020; Zhou et al., 2021), notre cadre fonctionne efficacement dans des contraintes de faible ressource. En nous concentrant sur l'isiZulu, l'isiXhosa, le Sepedi et le Sesotho, nous contribuons au développement de technologies TAL plus inclusives tout en introduisant une taxonomie validée qui permet une identification précise des types d'hallucination les plus susceptibles de provoquer des écarts de performance interlingues.

## 3 Méthodologie

## 3.1 Aperçu du banc d'essai

Nous présentons Multi-Hall-SA, un nouveau banc d'essai multilingue pour la détection des hallucinations en anglais et dans quatre langues sud-africaines : l'isiZulu, l'isiXhosa, le Sepedi et le Sesotho. Le banc d'essai permet une évaluation rigoureuse des capacités de détection des hallucinations dans des contextes interlingues et peu dotés grâce à deux aspects distinctifs : (1) l'alignement interlingue, où chaque instance d'hallucination existe en parallèle à travers les paires de langues, permettant une comparaison directe entre les langues bien dotées et les langues peu dotées ; et (2) une typologie des hallucinations contrôlées à travers quatre catégories distinctes fondées sur des taxonomies établies des hallucinations factuelles extrinsèques (erreurs temporelles, d'entité, numériques et de localisation), permettant une analyse fine des performances des modèles.

Notre taxonomie des hallucinations se concentre sur les erreurs factuelles vérifiables qui surviennent fréquemment dans les tâches d'extraction d'information et de génération. Ces catégories s'alignent avec les classifications établies des hallucinations extrinsèques (Huang et al., 2025a) et des types d'erreurs factuelles identifiés dans les travaux antérieurs (Li et al., 2023), tout en étant spécifiquement choisies pour leur vérifiabilité interlingue claire. Les modifications temporelles testent la compréhension par les modèles des informations liées au temps, les altérations d'entités évaluent la connaissance des organisations et des personnes, les ajustements numériques évaluent le raisonnement quantitatif, et les substitutions de lieux examinent la connaissance géographique. Cette taxonomie offre une couverture globale des types d'hallucinations factuelles tout en maintenant la cohérence entre les langues.

## 3.2 Sources de données et sélection du modèle

Nous recueillons des documents parallèles à partir du portail des services gouvernementaux sud-africains, qui fournit des informations dans plusieurs domaines, notamment les services pour les résidents, les organisations, les ressortissants étrangers et les services en ligne. Ces domaines couvrent des sujets allant de l'éducation et des permis de conduire aux procédures commerciales et aux exigences de citoyenneté, offrant ainsi un contenu diversifié pour notre banc d'essai. Bien que spécifiques au domaine, les textes gouvernementaux présentent plusieurs avantages : une exactitude factuelle garantie, une qualité de traduction professionnelle, une pertinence culturelle et un parallélisme naturel entre les langues.

## 3.2.1 Justification du choix du modèle

Pour la génération du banc d'essai, nous avons sélectionné Claude-3.7-Sonnet en nous basant sur plusieurs critères. Tout d'abord, nous avons exigé de solides capacités multilingues dans les langues sud-africaines. Deuxièmement, nous avions besoin de performances cohérentes dans l'extraction des faits et la génération contrôlée des hallucinations. Troisièmement, le modèle devait maintenir l'alignement sémantique entre les paires de langues. Nous avons validé ces capacités grâce à des tests préliminaires sur des versions isiZulu et Sepedi de CommonsenseQA et OpenBookQA traduites manuellement, obtenues de Ralethe et Buys (2025), où Claude-3.7-Sonnet a atteint une exactitude parfaite (100 %), confirmant ainsi son adéquation pour la génération de bancs d'essai.

Pour l'évaluation, nous avons sélectionné quatre modèles open source divers allant de 8 milliards à 12 milliards de paramètres : Gemma 3 (12B), Aya-101 (11B), T0++ (11B) et Llama 3.1 (8B). Cette sélection offre une diversité d'architectures (uniquement décodeur vs. encodeur-décodeur), d'objectifs d'entraînement (standard vs. ajusté par instructions), et d'exposition à l'entraînement multilingue. La gamme de paramètres a été choisie pour représenter des modèles accessibles à la recherche tout en étant suffisamment large pour avoir des capacités multilingues significatives. Nous reconnaissons que les modèles propriétaires de plus grande taille pourraient obtenir de meilleures performances, mais nous nous concentrons sur les modèles accessibles qui peuvent être reproduits par la communauté de la recherche.

p04-01.png

Figure 1 : Architecture de traitement pour la génération du banc d'essai Multi-Hall-SA

## 3.3 Pipeline de génération de bancs d'essai

Le pipeline de génération du banc d'essai Multi-Hall-SA comprend deux phases principales : (1) l'extraction de faits alignés et (2) la génération d'hallucinations contrôlées, comme illustré à la Figure 1.

## 3.3.1 Extraction de faits alignés

Un défi technique clé consiste à assurer l'alignement sémantique entre les faits à travers les langues. Notre approche utilise le traitement parallèle pour extraire des faits sémantiquement équivalents à travers les paires de langues en considérant simultanément les deux langues pendant l'extraction. Le système traite les textes en anglais et en langue cible avec des instructions explicites pour identifier les énoncés présents dans les deux textes.

Cette approche garantit un alignement sémantique grâce à trois mécanismes : (1) une vérification interlingue explicite, exigeant que les faits extraits soient présents dans les deux langues ; (2) un alignement structurel, maintenant un nombre identique de faits dans chaque langue ; et (3) la préservation des caractéristiques de la langue d'origine sans artefacts de traduction. Le système produit des paires de faits numérotées avec chaque énoncé anglais suivi de son équivalent sémantique dans la langue cible. Des modèles de prompts détaillés sont fournis en Annexe B.

## 3.3.2 Génération contrôlée d'hallucinations

Pour la génération d'hallucinations, nous mettons en œuvre une stratégie de modification contrôlée qui modifie des types d'information spécifiques tout en préservant la structure globale de l'énoncé. Pour chaque paire de faits, nous générons des versions hallucinées correspondant à notre taxonomie, avec les types spécifiques générés en fonction du contenu d'information disponible dans chaque énoncé source:

1. Les modifications temporelles remplacent les dates ou les périodes de temps tout en préservant les relations entre les événements (par exemple, en remplaçant "établi en 2001" par "établi en 1989").

2. Les modifications d'entités remplacent les organisations ou les personnes par des alternatives plausibles mais incorrectes (par exemple, en remplaçant "Department of Home Affairs" par "Department of Social Development").

3. Les ajustements numériques modifient des quantités ou des statistiques tout en maintenant leur plausibilité (par exemple, en faisant passer les taux de contribution de 2 % à 5 %).

4. Les substitutions de lieux remplacent par des emplacements incorrects les références géographiques dans le même contexte (par exemple, passer de "Pretoria" à "Cape Town")

Il est important de noter que nos prompts donnent explicitement pour instruction au modèle d'apporter des modifications identiques dans les deux langues afin d'assurer la cohérence interlingue des hallucinations. Tous les énoncés factuels ne contiennent pas tous les types d'information; par exemple, un énoncé sur les procédures organisationnelles peut manquer de références temporelles et ne peut donc pas générer une hallucination temporelle. Cette génération dépendante du contenu entraîne une distribution inégale des types d'hallucinations, ce que nous abordons par un échantillonnage équilibré pour l'évaluation (voir Section 3.5). Les stratégies de prompting détaillées sont fournies en Annexe B.

## 3.4 Validation humaine

Pour garantir la qualité et l'exactitude de notre banc d'essai généré synthétiquement, nous avons mené une validation humaine complète avec des locuteurs natifs dans les quatre langues cibles.

## 3.4.1 Protocole de validation

Pour chaque langue, nous avons utilisé deux annotateurs ayant une maîtrise native ou quasi native de l'anglais et de la langue cible. Les annotateurs ont été informés des types d'hallucinations et des critères d'évaluation, y compris des explications détaillées avec 5-10 exemples par type dans les deux langues.

Le protocole d'évaluation exigeait que les annotateurs : (1) confirment l'exactitude factuelle des énoncés originaux dans les deux langues, en consultant des documents de référence en cas d'incertitude; (2) vérifient que les versions hallucinées contiennent exactement une modification correspondant au type prévu; (3) évaluent le caractère naturel et la plausibilité linguistiques malgré les erreurs; et (4) signalent les cas de désaccord.

p05-01.png

Tableau 1 : Schémas d'accord entre annotateurs pour la validation humaine. "Les deux corrects" indique que les deux annotateurs ont classé la paire d'énoncés comme factuellement exacte et correctement alignée ; "Les deux incorrects" indique que les deux ont identifié des erreurs ou un désalignement ; "Divergence" indique des classifications divergentes.

## 3.4.2 Résultats de validation

Pour chacune des quatre langues, deux annotateurs ont chacun évalué 500 paires d'énoncés (100 pour chacun des quatre types d'hallucinations plus 100 énoncés originaux), totalisant 4 000 instances évaluées dans toutes les langues. Le tableau 1 présente les schémas d'accord entre les annotateurs.

Les résultats de validation démontrent un fort accord entre les annotateurs, avec un kappa de Cohen allant de 0,79 (Sepedi) à 0,86 (isiZulu), en moyenne de 0,83 sur toutes les langues. La forte proportion de classifications consensuelles (98,15% globalement) confirme la qualité du banc d'essai. Les désaccords sont survenus principalement aux frontières des catégories, en particulier pour les hallucinations d'entités où des modifications pourraient avoir des implications temporelles, ou lors de la distinction entre des départements gouvernementaux étroitement liés.

L'analyse des classifications par consensus révèle que 97,2 % des énoncés originaux ont été validés comme factuellement précis par les deux annotateurs, les 2,8 % restants contenant des ambiguïtés mineures plutôt que des erreurs. Parmi les énoncés hallucinés, 94,8 % ont été correctement classés avec leur type prévu, et surtout, 96,3 % ont maintenu des modifications identiques dans les versions en anglais et en langue cible. L'accord légèrement inférieur pour le Sepedi (88,2% de consensus) reflète une plus grande variation dialectale. Ces résultats de validation confirment à la fois l'alignement sémantique de notre approche de génération interlingue et l'efficacité de notre méthodologie d'hallucinations contrôlées.

p05-02.png

Tableau 2 : Exemples d'hallucinations issues du banc d'essai Multi-Hall-SA. Chaque ligne montre un énoncé original en anglais, sa version hallucinée, et l'énoncé halluciné correspondant dans l'une des langues cibles, démontrant la nature parallèle de la génération d'hallucinations.

## 3.5 Structure du jeu de données

Chaque entrée dans le banc d'essai Multi-Hall-SA contient un index des faits sources et une catégorie d'hallucination, suivis des versions originale et hallucinée en anglais et dans la langue cible. Cette structure permet une évaluation à la fois monolingue et interlingue sur des contenus sémantiquement équivalents.

Le tableau 2 présente des exemples de types d'hallucination issus de notre banc d'essai, illustrant comment les modifications contrôlées préservent l'alignement interlingue. Cette approche garantit à la fois un contrôle des types d'hallucination et un alignement interlingue, chaque hallucination étant générée en parallèle entre les langues.

## 3.5.1 Statistiques et distribution du jeu de données

Pendant la génération, chaque énoncé factuel source peut produire jusqu'à quatre versions hallucinées en fonction de son contenu. Cependant, puisque tous les énoncés factuels ne contiennent pas tous les types d'information (par exemple, un énoncé sur la structure organisationnelle peut manquer de données numériques), la génération brute donne une distribution inégale entre les types d'hallucination.

p06-01.png

Tableau 3 : Distribution des énoncés dans le jeu de données d'évaluation Multi-Hall-SA par langue et type d'hallucination. La distribution inégale entre les types d'hallucination reflète la disponibilité des différents types d'informations dans les documents gouvernementaux sources. Les hallucinations d'entités et de lieux sont plus fréquentes, les textes gouvernementaux faisant souvent référence à des départements et à des lieux, tandis que le contenu numérique apparaît moins fréquemment.

Pour l'évaluation, nous avons construit un ensemble de données équilibré par échantillonnage à partir du pool généré. Le jeu de données de l'évaluation finale contient 3 500 énoncés par langue, structurés comme suit : 1 750 énoncés factuels (50 %) et 1 750 énoncés hallucinés (50 %). Les énoncés hallucinés sont répartis entre les quatre types en fonction de leur disponibilité dans le contenu source. Le tableau 3 présente la répartition détaillée des types d'hallucinations par langue.

La distribution reflète la nature des documents de service du gouvernement : les références d'entités (noms de départements, d'unités organisationnelles) et les mentions d'emplacement (bureaux, centres de services) apparaissent fréquemment, tandis que les données numériques spécifiques (pourcentages, quantités) et les références temporelles (dates, délais) apparaissent moins souvent. Cette distribution axée sur le contenu garantit que le banc d'essai reflète des schémas réalistes d'informations factuelles dans le domaine source plutôt que des catégories artificiellement équilibrées.

## 4 Configuration expérimentale

Nous évaluons quatre modèles de langage sur la détection des hallucinations en anglais et dans quatre langues sud-africaines dans deux conditions : la détection zero-shot et l'évaluation augmentée de connaissances.

## 4.1 Modèles et conditions d'évaluation

Nous avons sélectionné quatre modèles différents pour l'évaluation: Gemma 3 (12B), Aya-101 (11B), Llama 3.1 (8B) et T0++ (11B, encodeur-décodeur basé sur T5). Cette sélection offre une diversité architecturale tout en maintenant la reproductibilité grâce à des tailles de modèle accessibles.

Notre évaluation utilise deux conditions. Dans l'évaluation zero-shot de référence, les modèles reçoivent uniquement l'énoncé à classer et une identification minimale de la langue, établissant ainsi les capacités inhérentes de détection interlingue. Dans la condition augmentée par des connaissances, les modèles reçoivent des informations factuelles pertinentes extraites d'une base de connaissances avant d'évaluer chaque énoncé. Nous utilisons les bases de connaissances interlingues développées par Ralethe et Buys (2025), qui fournissent des triplets sémantiques parallèles entre l'anglais et les langues sud-africaines projetés à l'aide de leur méthodologie LeNS-Align. Ces bases de connaissances, dérivées de ConceptNet et DBpedia, ont été spécialement conçues pour les langues sud-africaines à faibles ressources. Pour chaque énoncé, nous récupérons jusqu'à 5 triplets pertinents à l'aide d'un processus de récupération à deux sauts décrit en détail à l'annexe C. Cela représente un scénario de récupération idéalisé, fournissant une limite supérieure sur les améliorations réalisables plutôt que les attentes de performances dans le monde réel.

## 4.2 Métriques d'évaluation et méthodologie d'analyse

Nous utilisons un ensemble de métriques pour évaluer les performances de détection des hallucinations à travers les langues. En plus de la classification par langue, nous utilisons également un certain nombre de métriques de disparité interlingue.

Métriques de classification standard : L'exactitude, la précision, le rappel et le score F1 fournissent une évaluation de référence des performances pour chaque modèle et chaque langue.

Taux d'hallucinations non détectées : Le pourcentage d'hallucinations réelles que le modèle identifie correctement en anglais mais ne parvient pas à détecter dans la langue cible.

Taux de fausses hallucinations : Le pourcentage d'énoncés factuels que le modèle identifie correctement en anglais mais qu'il signale à tort comme des hallucinations dans la langue cible.

Taux global de divergence : La proportion d'énoncés pour lesquels la prédiction d'un modèle diffère entre l'anglais et la langue cible, qu'il s'agisse d'une hallucination réelle ou d'un énoncé factuel.

p07-01.png

Tableau 4 : Performance globale de détection des hallucinations à travers les modèles (moyennée sur toutes les langues). Toutes les métriques rapportées en pourcentages.

## 4.3 Mise en œuvre

Nous évaluons 3 500 énoncés par langue (50 % factuels, 50 % hallucinés répartis sur quatre types comme indiqué dans le tableau 3) en utilisant la génération déterministe (température = 0,0) avec des sorties de classification binaire. Les modèles traitent les énoncés par le biais de prompts zero-shot qui présentent la tâche comme une détection experte d'erreurs factuelles. Les détails de mise en œuvre et les modèles de prompts sont fournis dans les Annexes E et D.

## 5 Résultats

Nous analysons les performances de détection des hallucinations à travers les modèles, les langues et les conditions, en nous concentrant sur les disparités interlingues et l'impact de l'augmentation des connaissances.

## 5.1 Performance de référence et écarts interlingues

L'évaluation de référence révèle une grande variation entre les modèles (tableau 4), Gemma 3 obtenant le score F1 global le plus élevé (76,91 %). Tous les modèles montrent une précision supérieure au rappel, ce qui indique une détection conservatrice qui manque les hallucinations plutôt que de sur-signaler les énoncés factuels.

L'analyse interlingue (Tableau 5) révèle une dégradation de performance constante dans les langues sud-africaines. L'écart varie de 8,54 points de pourcentage (isiXhosa) à 16,06 points (Sepedi), suggérant que la distance linguistique a un impact sur les capacités de détection. Cette disparité se manifeste de manière asymétrique : les modèles ratent 21,67 % des hallucinations qu'ils identifient correctement en anglais, mais signalent faussement seulement 4,73 % des énoncés factuels, ce qui révèle un rapport de 4,6:1 en faveur du scepticisme en anglais.

## 5.2 Impact de l'augmentation des connaissances

L'augmentation des connaissances améliore la détection dans tous les modèles et toutes les langues (tableau 6), avec des avantages disproportionnés pour les langues sud-africaines. L'amélioration moyenne atteint 13,45 points de pourcentage pour les langues cibles contre 5,62 points pour l'anglais. Cette différence suggère que l'augmentation des connaissances compense les lacunes de connaissances paramétriques dans les langues à faibles ressources, bien que ces résultats représentent une limite supérieure dans des conditions de récupération idéalisées.

Le schéma d'amélioration est corrélé inversement avec la performance de référence : les modèles ayant des capacités initiales plus faibles montrent des gains plus importants grâce à l'augmentation. T0++, malgré sa performance de référence la plus faible, atteint une quasi-parité avec des modèles plus forts lorsqu'il est augmenté, atteignant 76,41% F1 pour Sesotho par rapport à la référence de Gemma 3 de 73,21%. Cette convergence suggère que la fourniture explicite de connaissances peut partiellement surmonter les limitations architecturales dans la compréhension multilingue. De plus, la constance de l'amélioration à travers des langues cibles linguistiquement diverses indique que l'augmentation des connaissances comble des lacunes fondamentales de représentation plutôt que des déficiences spécifiques à la langue.

Fait notable, l'augmentation réduit considérablement les taux d'hallucinations non détectées: T0++ chute de 24,04% à 4,97% (réduction relative de 79,3%), avec Sepedi montrant la plus grande amélioration (de 29,82% à 5,73%). Le taux résiduel de non-détection de 4,97 % est probablement dû à des limites intrinsèques du modèle que les connaissances externes ne peuvent pas corriger, telles que des échecs de raisonnement compositionnel ou des biais linguistiques profondément ancrés. Ce taux d'erreur résiduel est également cohérent avec nos résultats de validation humaine, où 94,8 % des énoncés hallucinés ont été correctement classifiés, suggérant que certaines parties des erreurs résiduelles peuvent refléter des ambiguïtés inhérentes dans les données du banc d'essai lui-même plutôt que des limitations uniquement du modèle. Même dans des conditions idéalisées, cela démontre le potentiel des approches augmentées par récupération pour les langues peu dotées.

## 5.3 Performance par type d'hallucination

L'analyse par type d'hallucination (tableau 7) révèle des tendances cohérentes entre les modèles. Les hallucinations numériques sont détectées le plus fiablement, dépassant les autres types de 5 à 13 points de pourcentage, suggérant que les concepts mathématiques transcendent les frontières linguistiques. Les erreurs d'entité s'avèrent les plus difficiles, en particulier pour les langues cibles où l'écart de détection atteint 15,85 points de pourcentage sans augmentation.

La hiérarchie de la difficulté de détection reste cohérente entre les langues, mais avec des disparités amplifiées dans les contextes à faibles ressources. Alors que l'anglais montre une performance relativement uniforme entre les types d'hallucination (écart-type de 3,42 points de pourcentage pour Gemma 3), les langues cibles présentent une plus grande variance (écart-type de 6,89 points de pourcentage), ce qui indique une qualité de représentation multilingue inégale entre les catégories sémantiques. Les hallucinations temporelles et de localisation occupent une position intermédiaire, avec des écarts interlingues de 12,93 et 12,09 points de pourcentage respectivement, suggérant que le raisonnement spatiotemporel se transfère modérément bien mais reste culturellement et linguistiquement contextualisé. Fait intéressant, l'amélioration relative due à l'augmentation des connaissances est inversement corrélée avec l'exactitude de détection de référence : les erreurs d'entités s'améliorent de 19,91 points de pourcentage dans les langues cibles tandis que les hallucinations numériques ne s'améliorent que de 6,38 points, indiquant que les connaissances externes ciblent le plus efficacement les zones d'incertitude les plus grandes du modèle.

p08-01.png

Tableau 5: Score F1 de détection d'hallucinations (%) par langue avec des écarts de performance moyens par rapport à l'anglais.

p08-02.png

Tableau 6 : Impact de l'augmentation des connaissances sur les scores F1. L'augmentation des connaissances représente un scénario de récupération idéalisé.

p08-03.png

Tableau 7: scores F1 (%) par type d'hallucination pour les modèles représentatifs.

L'augmentation des connaissances produit les plus grandes améliorations pour les erreurs d'entité (augmentation de 19,91 points de pourcentage pour les langues cibles), ce qui indique que ces hallucinations bénéficient le plus d'un ancrage factuel explicite. La convergence de la performance entre les types d'hallucinations sous l'augmentation de la connaissance (l'étendue se réduit de 14,87 à 4,34 points de pourcentage) suggère que les approches augmentées par la connaissance peuvent harmoniser les capacités de détection entre les catégories sémantiques. Ce schéma s'aligne sur les résultats de validation humaine, où les hallucinations d'entités ont montré la plus faible concordance inter-juges (κ = 0,74), suggérant une ambiguïté inhérente que les connaissances externes aident à résoudre.

## 6 Discussion

Nos résultats révèlent des disparités systématiques dans les capacités de détection des hallucinations entre les langues, avec des implications pour le déploiement des modèles de langage dans des contextes multilingues. Les écarts de performance constants entre l'anglais et les langues sud-africaines, allant de 9 à 16 points de pourcentage, indiquent que les modèles multilingues actuels maintiennent des biais importants malgré les affirmations d'un large soutien linguistique.

La nature asymétrique des disparités interlingues est particulièrement préoccupante. Les modèles sont 4,4 fois plus susceptibles de rater les hallucinations dans les langues sud-africaines que de les identifier à tort, ce qui suggère qu’ils appliquent des normes de scepticisme différentes selon les langues. Ce schéma reflète probablement la distribution des données d'entraînement, où le contenu en anglais reçoit une vérification et une validation des faits plus rigoureuses que le contenu en langue peu dotée.

L'augmentation des connaissances émerge comme une stratégie d'atténuation puissante, réduisant les écarts interlingues de 59 % en moyenne. Cependant, nous reconnaissons que notre évaluation représente un scénario avec une récupération presque parfaite. Les applications du monde réel feraient face à des défis supplémentaires, notamment des erreurs de récupération, des bases de connaissances incomplètes et des inadéquations de domaine. Les améliorations observées (en particulier pour les hallucinations d'entités) suggèrent que la génération à enrichissement contextuel devrait être priorisée pour les applications en langues peu dotées, même avec des systèmes de récupération imparfaits.

La variation de la performance par type d’hallucination donne un aperçu de la nature des représentations multilingues. Les hallucinations numériques présentent les écarts interlingues les plus faibles, suggérant que les concepts mathématiques sont plus uniformément représentés à travers les langues. En revanche, les hallucinations d'entité et de lieu montrent de plus grandes disparités, reflétant la nature centrée sur l'anglais de la connaissance du monde dans les modèles actuels.

## 7 Conclusion

Multi-Hall-SA fournit un banc d'essai interlingue validé pour la détection des hallucinations couvrant l'anglais et quatre langues sud-africaines. Grâce à une validation humaine complète (κ moyen = 0,83), nous confirmons la qualité de notre banc d'essai et démontrons des écarts de fiabilité interlingue significatifs, les modèles détectant jusqu'à 23,6 % d'hallucinations en moins dans les langues sud-africaines. Le ratio de 4,6:1 des hallucinations manquées par rapport aux fausses révèle un biais systématique favorisant le scepticisme en anglais.

L'augmentation des connaissances réduit les écarts de performance de 59,4 % en moyenne, bien que cela représente une limite supérieure dans des conditions de récupération idéalisées. Les hallucinations basées sur les entités montrent à la fois les plus grands écarts interlingues et le plus grand potentiel d'amélioration, tandis que les hallucinations numériques restent les plus régulièrement détectées dans les différentes langues.

Ces résultats soulignent l'importance cruciale des approches augmentées par récupération dans les applications pour langues peu dotées et mettent en évidence les risques liés au déploiement de modèles évalués uniquement sur des langues bien dotées. Les travaux futurs devraient étendre la couverture à d'autres langues africaines, explorer les schémas d'hallucination naturels et développer des systèmes de récupération optimisés pour les contextes à faibles ressources.

## Limites

Bien que Multi-Hall-SA apporte des contributions significatives à la détection des hallucinations interlingues, plusieurs limites doivent être reconnues. Le banc d'essai englobe quatre langues sud-africaines, qui ne représentent qu'un sous-ensemble de la diversité linguistique de l'Afrique. L'accent mis sur les domaines gouvernementaux assure l'exactitude factuelle, mais peut ne pas représenter pleinement les schémas d'hallucination dans des contextes créatifs, conversationnels ou techniques.

Nos hallucinations sont générées synthétiquement par le biais de modifications contrôlées plutôt que collectées à partir de sorties de modèle produites spontanément. Bien que cela permette un contrôle précis et un alignement interlingue, cela présente un compromis inhérent : les perturbations synthétiques peuvent ne pas capturer la distribution complète des erreurs organiques du modèle, qui présentent souvent des inexactitudes complexes et cumulées que les modifications de type unique ne peuvent reproduire. Par conséquent, bien que notre banc d'essai mesure efficacement la capacité de détection pour des catégories bien définies, les performances sur les hallucinations naturelles peuvent différer. Les travaux futurs devraient compléter les bancs d'essai contrôlés par des évaluations des erreurs générées naturellement.

Bien que notre validation humaine ait donné des résultats solides (94,8 % de classification correcte, 97,2 % d'exactitude factuelle, 96,3 % d'alignement interlingue), elle ne couvre qu'un échantillon plutôt que l'ensemble du jeu de données. L'évaluation de l'augmentation des connaissances représente une récupération presque parfaite; les applications du monde réel feraient face à des erreurs de récupération et à des lacunes dans la base de connaissances, ce qui fait de nos résultats une limite supérieure. Notre évaluation est également limitée aux modèles allant de 8B à 12B paramètres; les schémas de performance peuvent différer pour les modèles plus grands ou ceux spécifiquement entraînés pour les langues africaines.

Malgré ces limitations, Multi-Hall-SA fournit un cadre validé pour évaluer la détection des hallucinations interlingues avec une utilité démontrée dans divers modèles.

## Remerciements

Ce travail est basé sur des recherches soutenues en partie par la Fondation nationale de recherche d'Afrique du Sud (n° de subvention: 129850). Sello Ralethe est soutenu par le Hasso Plattner Institute for Digital Engineering, par le biais de l'école de recherche HPI à l'Université de Cape Town.

## Notes

1 https://github.com/sello-ralethe/multi_hall_sa

2 https://www.gov.za/services

## Références

Rahul Aralikatte, Shashi Narayan, Joshua Maynez, Sascha Rothe, and Ryan T. McDonald. 2021. Focus attention: Promoting faithfulness and diversity in summarization. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 6078–6095. Association for Computational Linguistics.

Eleftheria Briakou and Marine Carpuat. 2021. Beyond noise: Mitigating the impact of fine-grained semantic divergences on neural machine translation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 7236–7249. Association for Computational Linguistics.

Meng Cao, Yue Dong, Jiapeng Wu, and Jackie Chi Kit Cheung. 2020. Factual error correction for abstractive summarization models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing, EMNLP 2020, Online, November 16-20, 2020, pages 6251–6258. Association for Computational Linguistics.

Shuyang Cao and Lu Wang. 2021. CLIFF: contrastive learning for improving faithfulness and factuality in abstractive summarization. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 7-11 November, 2021, pages 6633–6649. Association for Computational Linguistics.

Ziqiang Cao, Furu Wei, Wenjie Li, and Sujian Li. 2018. Faithful to the original: Fact aware neural abstractive summarization. In Proceedings of the Thirty-Second AAAI Conference on Artificial Intelligence, (AAAI-18), the 30th innovative Applications of Artificial Intelligence (IAAI-18), and the 8th AAAI Symposium on Educational Advances in Artificial Intelligence (EAAI-18), New Orleans, Louisiana, USA, February 2-7, 2018, pages 4784–4791. AAAI Press.

Bhuwan Dhingra, Manaal Faruqui, Ankur P. Parikh, Ming-Wei Chang, Dipanjan Das, and William W. Cohen. 2019. Handling divergent reference texts when evaluating table-to-text generation. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pages 4884–4895. Association for Computational Linguistics.

Yue Dong, Shuohang Wang, Zhe Gan, Yu Cheng, Jackie Chi Kit Cheung, and Jingjing Liu. 2020. Multi-fact correction in abstractive text summarization. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing, EMNLP 2020, Online, November 16-20, 2020, pages 9320–9331. Association for Computational Linguistics.

Esin Durmus, He He, and Mona T. Diab. 2020. FEQA: A question answering evaluation framework for faithfulness assessment in abstractive summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020,

Online, July 5-10, 2020, pages 5055–5070. Association for Computational Linguistics.

Mohamed Elaraby, Mengyin Lu, Jacob Dunn, Xueying Zhang, Yu Wang, and Shizhu Liu. 2023. Halo: Estimation and reduction of hallucinations in open-source weak large language models. CoRR, abs/2308.11764.

Tobias Falke, Leonardo F. R. Ribeiro, Prasetya Ajie Utama, Ido Dagan, and Iryna Gurevych. 2019. Ranking generated summaries by correctness: An interesting but challenging application for natural language inference. In Proceedings of the 57th Conference of the Association for Computational Linguistics, ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pages 2214–2220. Association for Computational Linguistics.

Yang Feng, Wanying Xie, Shuhao Gu, Chenze Shao, Wen Zhang, Zhengxin Yang, and Dong Yu. 2020. Modeling fluency and faithfulness for diverse neural machine translation. In The Thirty-Fourth AAAI Conference on Artificial Intelligence, AAAI 2020, The Thirty-Second Innovative Applications of Artificial Intelligence Conference, IAAI 2020, The Tenth AAAI Symposium on Educational Advances in Artificial Intelligence, EAAI 2020, New York, NY, USA, February 7-12, 2020, pages 59–66. AAAI Press.

Katja Filippova. 2020. Controlled hallucinations: Learning to generate faithfully from noisy data. In Findings of the Association for Computational Linguistics: EMNLP 2020, Online Event, 16-20 November 2020, volume EMNLP 2020 of Findings of ACL, pages 864–870. Association for Computational Linguistics.

Lei Huang, Weijiang Yu, Weitao Ma, Weihong Zhong, Zhangyin Feng, Haotian Wang, Qianglong Chen, Weihua Peng, Xiaocheng Feng, Bing Qin, and Ting Liu. 2025a. A survey on hallucination in large language models: Principles, taxonomy, challenges, and open questions. ACM Trans. Inf. Syst., 43(2):42:1–42:55.

Yuheng Huang, Jiayang Song, Zhijie Wang, Shengming Zhao, Huaming Chen, Felix Juefei-Xu, and Lei Ma. 2025b. Look before you leap: An exploratory study of uncertainty analysis for large language models. IEEE Trans. Software Eng., 51(2):413–429.

Haoran Li, Junnan Zhu, Jiajun Zhang, and Chengqing Zong. 2018. Ensure the correctness of the summary: Incorporate entailment knowledge into abstractive sentence summarization. In Proceedings of the 27th International Conference on Computational Linguistics, COLING 2018, Santa Fe, New Mexico, USA, August 20-26, 2018, pages 1430–1441. Association for Computational Linguistics.

Junyi Li, Xiaoxue Cheng, Xin Zhao, Jian-Yun Nie, and Ji-Rong Wen. 2023. HaluEval: A large-scale hallucination evaluation benchmark for large language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6449–6464, Singapore. Association for Computational Linguistics.

Potsawee Manakul, Adian Liusie, and Mark J. F. Gales. 2023. Selfcheckgpt: Zero-resource black-box hallucination detection for generative large language models. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, EMNLP 2023, Singapore, December 6-10, 2023, pages 9004–9017. Association for Computational Linguistics.

Joshua Maynez, Shashi Narayan, Bernd Bohnet, and Ryan T. McDonald. 2020. On faithfulness and factuality in abstractive summarization. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 1906–1919. Association for Computational Linguistics.

Sewon Min, Kalpesh Krishna, Xinxi Lyu, Mike Lewis, Wen-tau Yih, Pang Koh, Mohit Iyyer, Luke Zettlemoyer, and Hannaneh Hajishirzi. 2023. FActScore: Fine-grained atomic evaluation of factual precision in long form text generation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 12076–12100, Singapore. Association for Computational Linguistics.

Artidoro Pagnoni, Vidhisha Balachandran, and Yulia Tsvetkov. 2021. Understanding factuality in abstractive summarization with FRANK: A benchmark for factuality metrics. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2021, Online, June 6-11, 2021, pages 4812–4829. Association for Computational Linguistics.

Harsh Raj, Domenic Rosati, and Subhabrata Majumdar. 2022. Measuring reliability of large language models through semantic consistency. CoRR, abs/2211.05853.

Sello Ralethe and Jan Buys. 2025. Cross-lingual knowledge projection and knowledge enhancement for zero-shot question answering in low-resource languages. In Proceedings of the 31st International Conference on Computational Linguistics, pages 10111–10124, Abu Dhabi, UAE. Association for Computational Linguistics.

Hannah Rashkin, David Reitter, Gaurav Singh Tomar, and Dipanjan Das. 2021. Increasing faithfulness in knowledge-grounded dialogue with controllable features. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing, ACL/IJCNLP 2021, (Volume 1: Long Papers), Virtual Event, August 1-6, 2021, pages 704–718. Association for Computational Linguistics.

Vikas Raunak, Arul Menezes, and Marcin Junczys-Dowmunt. 2021. The curious case of hallucinations in neural machine translation. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2021, Online, June 6-11, 2021, pages 1172–1183. Association for Computational Linguistics.

Thomas Scialom, Paul-Alexis Dray, Sylvain Lamprier, Benjamin Piwowarski, Jacopo Staiano, Alex Wang, and Patrick Gallinari. 2021. Questeval: Summarization asks for fact-based evaluation. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 7-11 November, 2021, pages 6594–6604. Association for Computational Linguistics.

Kurt Shuster, Spencer Poff, Moya Chen, Douwe Kiela, and Jason Weston. 2021. Retrieval augmentation reduces hallucination in conversation. In Findings of the Association for Computational Linguistics: EMNLP 2021, Virtual Event / Punta Cana, Dominican Republic, 16-20 November, 2021, pages 3784–3803. Association for Computational Linguistics.

Alex Wang, Kyunghyun Cho, and Mike Lewis. 2020a. Asking and answering questions to evaluate the factual consistency of summaries. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 5008–5020. Association for Computational Linguistics.

Chaojun Wang and Rico Sennrich. 2020. On exposure bias, hallucination and domain shift in neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 3544–3552. Association for Computational Linguistics.

Zhenyi Wang, Xiaoyang Wang, Bang An, Dong Yu, and Changyou Chen. 2020b. Towards faithful neural table-to-text generation with content-matching constraints. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, ACL 2020, Online, July 5-10, 2020, pages 1072–1086. Association for Computational Linguistics.

Weijia Xu, Sweta Agrawal, Eleftheria Briakou, Marianna J. Martindale, and Marine Carpuat. 2023. Understanding and detecting hallucinations in neural machine translation via model introspection. Trans. Assoc. Comput. Linguistics, 11:546–564.

Chunting Zhou, Graham Neubig, Jiatao Gu, Mona T. Diab, Francisco Guzmán, Luke Zettlemoyer, and Marjan Ghazvininejad. 2021. Detecting hallucinated content in conditional neural sequence generation. In Findings of the Association for Computational Linguistics: ACL/IJCNLP 2021, Online Event, August 1-6, 2021, volume ACL/IJCNLP 2021 of Findings of ACL, pages 1393–1404. Association for Computational Linguistics.

## A Sélection et vérification du modèle

Nous avons effectué des tests préliminaires pour nous assurer que les modèles de fondation possédaient des capacités suffisantes dans les langues sud-africaines cibles. Nous avons testé Claude-3.7-Sonnet et GPT-4o sur des versions manuellement traduites en isiZulu et en Sepedi de CommonsenseQA et OpenBookQA obtenues de Ralethe et Buys (2025). Les deux modèles ont obtenu des performances parfaites (exactitude de 100 %) sur les deux langues, confirmant leur adéquation pour la génération de bancs d'essai. Sur la base de la cohérence des capacités de génération interlingue, nous avons sélectionné Claude-3.7-Sonnet pour le pipeline de création de bancs d'essai.

Pour s'assurer que les modèles traitaient réellement le contenu dans ces langues plutôt que de s'appuyer sur la compréhension des instructions en anglais, toutes les instructions ont été données exclusivement dans la langue cible.

## B Instructions génératives de génération de bancs d'essai

## B.1 Extraction de faits alignée

Le processus d'extraction de faits parallèles a utilisé des instructions génératives soigneusement conçues qui ont assuré un alignement sémantique entre les langues :

p12-patch02.png

## B.2 Génération contrôlée d'hallucinations

Pour la génération d'hallucinations, nous avons mis en œuvre des instructions génératives structurées garantissant des modifications identiques entre les langues :

p12-patch01.png

p12-patch03.png

## C Structure et récupération de la base de connaissances

Les bases de connaissances utilisées pour l'évaluation augmentée de connaissances étaient structurées sous forme de triplets sémantiques dans plusieurs langues, dérivées de Ralethe et Buys (2025). Le graphe de connaissances contient environ 127 000 triplets en anglais et entre 72 000 et 98 000 triplets dans les langues cibles. L'analyse de couverture a indiqué qu'environ 88 % des entités mentionnées dans les énoncés du banc d'essai avaient des entrées correspondantes dans le graphe de connaissances.

Pour la récupération, nous avons mis en œuvre un processus à deux sauts : (1) l'identification des entités clés dans l'énoncé, (2) la récupération des triplets contenant ces entités, et (3) l'expansion pour inclure les triplets connexes par le biais d'entités partagées. Cette approche fournit un contexte pertinent tout en reconnaissant qu'elle représente un scénario de récupération idéalisé.

## C.1 Exemples de triplets de connaissances

Le tableau 8 fournit des exemples de triplets de connaissances utilisés au cours de l’évaluation, montrant des représentations parallèles en anglais et dans les langues cibles.

p13-01.png

Tableau 8 : Exemples de triplets de connaissances de la base de connaissances interlingue montrant des représentations sémantiques parallèles.

## C.2 Exemple d'invite enrichie de connaissances

Ce qui suit montre un exemple complet d'une invite de classification augmentée de connaissances :

p13-patch01.png

## C.3 Analyse de la couverture des connaissances

Nous avons effectué une analyse de couverture détaillée, en comparant les entités et les relations dans les énoncés du banc d'essai avec celles disponibles dans le graphe de connaissances. Les résultats sont présentés dans le tableau 9.

p14-01.png

Tableau 9 : Couverture du graphe de connaissances par langue et type d'entité

## D Détails des invites d'évaluation

## D.1 Invites d'évaluation Zero-shot

p13-02.png

p13-patch02.png

## D.2 Invites d'évaluation augmentées de connaissances

p13-patch03.png

## E Détails de la mise en œuvre

Toutes les évaluations ont été réalisées selon les spécifications suivantes :

Points de terminaison API : tous les modèles accessibles via Vertex AI

Paramètres de génération: Température=0.0, TopP=1.0, MaxTokens=10

Gestion des erreurs : Logique de réessai avec attente exponentielle (maximum 5 tentatives)

Traitement parallèle : 8 processus simultanés

Validation des réponses : Vérification automatique du format

Reproductibilité: Graines aléatoires fixes (42)

## F Résultats supplémentaires

## F.1 Analyse interlingue de la direction de divergence

Le tableau 11 présente une analyse détaillée des divergences interlingues par direction, montrant la proportion d'énoncés pour lesquels les modèles ont fait des prédictions différentes entre l'anglais et les langues cibles.

Les données montrent une forte asymétrie dans le sens des écarts. Les cas où les modèles classaient des énoncés comme des hallucinations dans la langue cible mais comme factuels en anglais (E=F, T=H) étaient relativement rares (4,7 % en moyenne), tandis que le scénario inverse (E=H, T=F) était beaucoup plus courant (14,6 % en moyenne). Cette asymétrie suggère que les modèles ont un scepticisme plus fort en anglais, reflétant peut-être la distribution de leurs données d'entraînement.

## F.2 Performance par taille de modèle

Nous avons analysé la relation entre la taille du modèle et la performance de détection des hallucinations interlingues:

Les résultats suggèrent que l'architecture du modèle et l'objectif d'entraînement influencent la cohérence interlingue au-delà du simple nombre de paramètres bruts.

## F.3 Analyse des erreurs

Nous avons effectué une analyse détaillée des erreurs sur des échecs de détection échantillonnés aléatoirement (Tableau 12) :

Dans les langues cibles, le désalignement du contexte culturel et la confusion des entités représentent une plus grande proportion d'erreurs, tandis que l'ambiguïté temporelle est plus prévalente dans les erreurs en anglais.

p15-01.png

Tableau 10 : Performance de détection des hallucinations selon la taille du modèle (scores F1)

p15-02.png

Tableau 11 : Analyse de la direction de la divergence interlingue (évaluation de référence)

p15-03.png

Tableau 12 : Distribution des types d'erreurs dans les échecs de détection des hallucinations
