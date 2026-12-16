> Machine translation (fr) of "Evaluating Yoruba Text-to-Speech Systems for Accessible Computer-Based Testing in Visually Impaired Learners" by Kausar Yetunde Moshood, Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, Williams Oluwademilade, https://aclanthology.org/2026.africanlp-main.23/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Évaluation des systèmes de synthèse vocale en yoruba pour des tests informatisés accessibles chez les apprenants déficients visuels

Kausar Yetunde Moshood, Victor Tolulope Olufemi, Oreoluwa Boluwatife Babatunde, Emmanuel Bolarinwa, Williams Oluwademilade

**Affiliations**  
Kausar Moshood1,2, Victor Olufemi1,3, Oreoluwa Babatunde1,  
Emmanuel Bolarinwa1, and Williams Oluwademilade1  
1LyngualLabs  
2Oregon State University  
3Carnegie Mellon University  


## Résumé

La technologie de synthèse vocale (TTS) offre un potentiel pour améliorer l'accessibilité des examens pour les apprenants malvoyants, mais les systèmes existants fonctionnent souvent mal dans les langues sous-représentées comme le yoruba. Cette étude évalue les modèles actuels de TTS Yoruba en fournissant un contenu d'examen standardisé à cinq étudiants malvoyants via une interface Web. Avant les tests, quatre systèmes de synthèse vocale de texte yoruba ont été comparés ; seuls les mms-tts-yor de Facebook et YarnGPT ont produit une parole yoruba intelligible. Les étudiants ont expérimenté des questions d'examen délivrées par une voix humaine, du braille et du TTS. Tous ont préféré le braille pour sa clarté et son indépendance, certains ont apprécié la narration humaine, tandis que le TTS a été le moins favorisé en raison de sa sortie robotique et peu claire. Ces résultats révèlent un écart important entre les capacités de TTS et les besoins des utilisateurs dans les langues à faibles ressources. L'article souligne l'urgence de développer des solutions de TTS sensibles aux tons et centrées sur l'utilisateur pour garantir un accès équitable à l'éducation numérique pour les malvoyants parlant des langues sous-représentées.

## 1 Introduction

Le test sur ordinateur (CBT) est devenu un format largement adopté dans les évaluations éducatives modernes, grâce à des avantages tels que la scalabilité, l'automatisation et la réduction des coûts logistiques. Par exemple, la plupart des examens aujourd'hui, des évaluations scolaires aux certifications professionnelles, utilisent une diffusion assistée par ordinateur (Patel et al., 2021). Cette approche permet de gérer les grands nombres de candidats tout en réduisant les dépenses d’impression et de distribution (Chukwuma-Nosike et Chukwuma, 2023). Cependant, cette transition numérique présente également des défis d'accessibilité sérieux pour les apprenants malvoyants. Des études ont montré que les étudiants aveugles ou malvoyants rencontrent souvent des obstacles avec les interfaces CBT standard, limitant leur capacité à accéder indépendamment au contenu des tests (Patel et al., 2021). Ces difficultés sont particulièrement prononcées dans les contextes de langues sous-représentées, où les outils d'assistance peuvent ne pas prendre en charge le script ou la parole de la langue locale (Tubosun, 2023).

Les technologies d'assistance telles que les lecteurs d'écran et les affichages Braille ont facilité l'accès à l'éducation numérique pour de nombreux utilisateurs aveugles. Les lecteurs d'écran, par exemple, convertissent le texte à l'écran en parole ou en Braille et sont une interface principale pour les utilisateurs aveugles d'ordinateurs (American Foundation for the Blind, 2025). Pourtant, l'efficacité de ces outils varie considérablement selon la langue et l'infrastructure concernées. De nombreuses langues africaines, y compris le Yoruba, l'Igbo et le Hausa, ont historiquement été marginalisées dans la technologie, entraînant un soutien limité dans les lecteurs d'écran et assistants vocaux grand public (Tubosun, 2023). En effet, jusqu'à récemment, aucun assistant intelligent majeur ne pouvait fonctionner dans une langue africaine indigène, obligeant les utilisateurs à se fier à l'anglais pour les retours vocaux (Tubosun, 2023). Cette lacune signifie que les élèves malvoyants dans de tels contextes linguistiques courent un risque plus élevé d’exclusion lorsque les examens passent aux formats numériques.

Les systèmes de synthèse vocale (TTS) offrent une voie prometteuse pour rendre les CBTs plus accessibles aux apprenants aveugles et malvoyants. Ces systèmes convertissent le contenu écrit en sortie vocale en temps réel, permettant aux élèves malvoyants d'interagir de manière indépendante avec des questions et des réponses basées sur ordinateur (Dhaliwal et Sharma, 2024). La technologie TTS a été saluée pour « révolutionner le monde en permettant aux personnes handicapées d'accéder à l'information et d'atteindre l'indépendance » (Dhaliwal et Sharma, 2024). Dans un contexte d'examen, une voix TTS fiable pourrait permettre à un preneur de test aveugle d'écouter des questions et de sélectionner des réponses sans avoir besoin d'un lecteur ou d'un surveillant humain, et sans les retards de la traduction en braille. Cependant, la plupart des modèles TTS de pointe actuels sont développés et optimisés pour des langues à ressources élevées comme l'anglais et le chinois, laissant un écart de performance significatif lorsqu'ils sont appliqués à des langues à ressources limitées avec des structures tonales et complexes telles que le yoruba (Ogunremi et al., 2024).

Le yoruba est une langue majeure du Nigeria parlée par plus de 40 millions de personnes à travers l'Afrique de l'Ouest (Eberhard et al., 2019). C'est également l'une des rares langues africaines indigènes proposées comme matière dans des examens nationaux standardisés comme ceux administrés par le West African Examinations Council (WAEC), par exemple, il existe une épreuve dédiée à la langue yoruba dans les examens du secondaire supérieur du WAEC (waec). Malgré sa grande base de locuteurs et son statut officiel dans l'éducation, on sait peu de choses sur la façon dont les systèmes TTS Yoruba existants peuvent fonctionner dans des environnements CBT à enjeux élevés pour les apprenants malvoyants. Jusqu'à présent, il n'y a eu pratiquement aucune recherche publiée sur l'application de Yoruba TTS pour la livraison de l'examen, ce qui indique une lacune de connaissances claire que cette étude vise à combler.

Dans cette étude, nous examinons la faisabilité et l'efficacité de l'utilisation de systèmes de synthèse vocale de texte yoruba pilotés par l'IA pour administrer des questions d'examen de type test sur ordinateur (CBT) à des élèves malvoyants du secondaire. En engageant cinq étudiants aveugles dans une configuration expérimentale, nous évaluons leur expérience en utilisant deux modèles TTS Yoruba accessibles au public, en comparant les résultats avec les modes de narration traditionnels en braille et humains. L'étude fournit à la fois des informations techniques et des preuves centrées sur l'humain pour informer le développement de technologies éducatives inclusives et linguistiquement conscientes. En fin de compte, notre objectif est de mettre en évidence si la technologie TTS actuelle est à la hauteur de la tâche de fournir du contenu d’examen en yoruba de manière accessible, et quelles améliorations sont nécessaires pour assurer un accès équitable aux évaluations numériques pour les apprenants malvoyants.

## 1.1 Questions de recherche

Cette étude a mené une expérience sur l'utilisation des systèmes TTS pour aider les élèves malvoyants lors des tests informatisés (CBTs). L'objectif était de comprendre l'efficacité des modèles Yoruba TTS actuels lorsqu'ils sont utilisés dans des conditions d'examen réelles. Les questions de recherche suivantes ont guidé l'étude :

Clarté de la sortie TTS : Les systèmes TTS Yoruba existants peuvent-ils lire clairement et correctement des questions d'examen standardisées pour les élèves aveugles (c'est-à-dire avec une intelligibilité et une exactitude suffisantes) ?

Compréhension comparée au braille/à la voix humaine : Les étudiants déficients visuels comprennent-ils les questions diffusées par synthèse vocale de texte en yoruba aussi bien qu'avec le braille ou une narration humaine lors de scénarios de test ?

Expérience et préférence des étudiants : Comment les étudiants perçoivent-ils l'utilisation de la synthèse vocale de texte dans un environnement de test sur ordinateur (CBT), en particulier en termes de confort, de concentration et de sentiment d'indépendance ?

## 2 Contexte et travaux connexes

## 2.1 Systèmes TTS et accessibilité

Les systèmes TTS jouent un rôle central dans l'accessibilité, en particulier pour les utilisateurs aveugles et malvoyants. Ces systèmes sont largement utilisés dans les lecteurs d'écran, les assistants numériques et les outils éducatifs pour fournir un accès auditif en temps réel au contenu écrit (American Foundation for the Blind, 2025 ; Rella, 2023). Dans les milieux éducatifs, TTS permet aux apprenants ayant une déficience visuelle de s’engager de manière indépendante avec du contenu informatique, y compris des évaluations, sans compter sur l’assistance humaine (Dhaliwal et Sharma, 2024).

Un pipeline TTS typique comprend la normalisation du texte, l'analyse linguistique, la modélisation acoustique et la génération de formes d'onde (Rella, 2023). Les progrès de l’apprentissage profond ont conduit au développement de modèles neuronaux de bout en bout comme Tacotron 2, FastSpeech et VITS, qui ont démontré une qualité de parole quasi humaine dans des langues à ressources élevées telles que l’anglais et le mandarin (Shen et al., 2018; Ren et al., 2019; Kim et al., 2021). Ces modèles ont considérablement amélioré la qualité de la voix dans les lecteurs d'écran et les outils d'accessibilité, offrant des expériences de lecture plus fluides et plus naturelles.

Cependant, le déploiement de TTS dans des scénarios à enjeux élevés comme les examens nécessite plus que de la fluidité. Le système doit produire une parole hautement intelligible, précise et bien prononcée, surtout dans les langues tonales où la hauteur peut changer le sens des mots (Ogunremi et al., 2024). Pour des langues comme le yoruba, qui nécessitent une sensibilité au ton et une modélisation spécifique à la langue, cela reste un défi majeur.

## 2.2 Défis en matière de TTS pour les langues sous-représentées

Le développement de systèmes TTS pour des langues sous-représentées comme le Yoruba présente des défis significatifs en raison des ressources linguistiques limitées. Le Yoruba est une langue tonale où les accents de hauteur (par exemple, á, à, a) influencent le sens. Lorsque les systèmes de synthèse vocale de texte ne parviennent pas à modéliser correctement le ton, ils risquent de générer une parole peu naturelle ou trompeuse (Ogunremi et al., 2024 ; Tubosun, 2023). Le manque de grands ensembles de données de haute qualité en yoruba, en particulier de textes marqués diacritiquement, complique davantage l'entraînement des modèles et l'apprentissage des tons.

Alors que des efforts multilingues comme le projet Massively Multilingual Speech (MMS) de Meta et Mozilla's Common Voice ont introduit le Yoruba dans leurs pools de données (Pratap et al., 2023; Ardila et al., 2020), les modèles construits à partir de ces jeux de données ont encore du mal avec la fluidité tonale et la prononciation. Les premiers systèmes de synthèse vocale de texte yoruba basés sur Festival ou sur des moteurs à base de règles ont atteint la justesse syntaxique, mais manquaient de prosodie expressive et étaient rarement testés dans des contextes appliqués tels que la livraison d'examens (Gutkin et al., 2020). De plus, de nombreux corpus existants sont limités à des domaines spécifiques, comme les lectures religieuses, et ne reflètent pas des cas d'utilisation diversifiés comme les évaluations standardisées.

En conséquence, les outils TTS actuels en yoruba sont souvent intelligibles au niveau de la phrase, mais peu fiables dans les scénarios qui exigent une précision tonale, tels que les examens à choix multiples où de légères différences tonales peuvent changer le sens des réponses.

## 2.3 Parole vs. Braille dans les tests éducatifs

Le braille reste une méthode de confiance pour les étudiants aveugles lors des tests standardisés. Il offre une interaction tactile et silencieuse avec le contenu de l'examen, soutenant l'indépendance, la concentration et la précision (Willings, 2017). Toutefois, les taux d’alphabétisation en braille restent faibles dans le monde en raison d’un accès limité à la formation et au matériel. Au Nigeria et dans des contextes similaires, de nombreux élèves malvoyants manquent d'infrastructure ou d'instruction nécessaires pour devenir des utilisateurs fluides du braille (National Federation of the Blind, 2009).

De plus, les solutions Braille numériques telles que les affichages Braille rafraîchissables sont coûteuses et rares dans les environnements à faibles ressources (Perkins School for the Blind, 2024). Le Braille sur papier, bien qu'utile, nécessite une préparation à l'avance et manque de flexibilité pour les systèmes de test informatisé (CBT) en temps réel ou adaptatifs. Cela limite sa praticité pour les systèmes d'éducation numériques et les plateformes nationales d'évaluation électronique.

Les systèmes TTS offrent une alternative qui peut s'étendre à travers les appareils sans matériel spécial. Lorsqu'ils sont correctement conçus, ils peuvent rendre des questions dans des langues locales sur des ordinateurs portables standards ou des téléphones mobiles. Cependant, les TTS pour les examens doivent être précis, rapides et linguistiquement adaptés. Dans les langues tonales comme le Yoruba, une prononciation incorrecte ou une prosodie plate peut compromettre la compréhension et l'équité. Malgré le potentiel du TTS, peu d'études ont directement comparé ses performances avec celles du braille dans des scénarios chronométrés, similaires à des examens, en particulier pour les langues africaines. Cette étude aborde cette lacune en utilisant des tests du monde réel avec des étudiants parlant yoruba.

## 3 Méthodologie

## 3.1 Conception de l'étude

Cette étude a utilisé une approche en trois phases pour comparer l'efficacité de la voix humaine, du braille et du TTS dans la fourniture de contenu d'examen standardisé aux étudiants malvoyants. Le même ensemble de questions du WAEC Yoruba a été présenté à chaque participant en utilisant les trois formats. Les réponses et les expériences des étudiants dans ces trois modes ont constitué la base des résultats.

## 3.2 Participants

Les cinq étudiants (trois garçons et deux filles) ayant participé à cette expérience étaient malvoyants, avaient une maîtrise courante de la langue yoruba, et étaient âgés de 15 à 18 ans. Ils ont été sélectionnés dans un établissement d'enseignement qui soutient les étudiants ayant des besoins spéciaux et chacun d'entre eux avait une expérience préalable de l'utilisation du braille mais une expérience limitée ou nulle avec les systèmes TTS.

## 3.3 Sélection des questions

Dix questions à choix multiples ont été sélectionnées à partir de la feuille d'examen de Yoruba de 2024 du WAEC. Les questions ont été standardisées et couvraient des thèmes courants tels que la compréhension, le vocabulaire sensible au ton et les expressions enracinées culturellement. Chaque question avait quatre options de réponse (A-D) et était stockée dans un fichier CSV structuré pour une utilisation pendant la phase TTS.

## 3.4 Phase Un : Livraison de la Voix Humaine

Dans la première phase, chaque question a été lue à voix haute aux élèves par un locuteur fluide en Yoruba dans une pièce calme. L'orateur a maintenu un rythme et un ton cohérents pour minimiser la variabilité tandis que les élèves écoutaient attentivement et choisissaient leurs réponses verbalement. Cette phase a servi de référence familière, car la narration humaine est souvent utilisée dans les environnements de test assistés.

## 3.5 Phase Deux : Livraison en Braille

La deuxième phase consistait à présenter les mêmes 10 questions à chaque étudiant au format Braille. Chaque élève a eu suffisamment de temps pour lire les questions et les options de manière indépendante, puis répondre verbalement. Cette phase reflétait les meilleures pratiques actuelles en matière d'administration d'examens inclusifs et offrait un point de comparaison direct pour évaluer l'utilisabilité de la TTS.

## 3.6 Phase trois : livraison via l'interface web de synthèse vocale de texte

La troisième phase a consisté à présenter les mêmes questions du WAEC en yoruba aux participants en utilisant une interface web personnalisée. Cette approche a testé si les modèles modernes de TTS Yoruba pourraient servir de méthode de livraison viable pour les tests informatisés (CBT) conçus pour les étudiants malvoyants.

## 3.6.1 Évaluation du modèle

Quatre modèles de TTS Yoruba ont été évalués pour déterminer leur aptitude à fournir du contenu d'examen aux apprenants malvoyants. Les modèles testés étaient : MMS-TTS-Yor de Facebook, YarnGPT, Tacotron 2 (Google) (Shen et al., 2018), YorubaTTS (Túbsún et Olúòkun, 2017). Chaque modèle a été évalué à l'aide du score d'opinion moyen (MOS), une mesure subjective standard utilisée dans les tests de qualité de la parole (UIT-T, 1996). Chaque modèle a été évalué par quatre locuteurs natifs du yoruba à l'aide d'une échelle de Likert à 5 points, où 1 = Très mauvais (très non naturel), 2 = Médiocre (non naturel), 3 = Passable (un peu non naturel), 4 = Bon (principalement naturel), 5 = Excellent (très naturel).

La MOS pour chaque modèle a été calculée en utilisant la formule :

p04-01.png

où r<sub>i</sub> représente la note attribuée par le i-ème évaluateur, et N le nombre total d'évaluateurs. Cette méthode, standardisée par l'Union internationale des télécommunications, garantit une métrique de qualité cohérente et interprétable à travers les systèmes de parole (ITUT, 1996).

Les modèles avec un score MOS de 3,0 ou plus ont été considérés comme acceptables pour être inclus dans la phase d'examen en direct. La sélection finale a été basée à la fois sur les résultats quantitatifs du MOS et sur les commentaires qualitatifs des auditeurs sur la prononciation, la fluidité et le traitement du ton.

## 3.6.2 Sélection du modèle

Sur les quatre modèles TTS évalués, deux ont été sélectionnés pour des tests supplémentaires en fonction de leur intelligibilité, de la précision du ton et de la facilité d'intégration du contenu de l'examen Yoruba.

Facebook MMS-TTS-Yor est un modèle de synthèse vocale neuronale publié par Meta AI dans le cadre du projet Massively Multilingual Speech. Il a été entraîné sur des enregistrements publics de la Bible en yorùbá et a produit une parole modérément naturelle et intelligible adaptée au contenu d'examen (Pratap et al., 2023).

YarnGPT est un modèle TTS Yorùbá léger et open-source hébergé sur Hugging Face (Azeez, 2025). Bien que moins naturel que MMS-TTS-Yor, il est resté intelligible et facile à intégrer dans l'interface de test.

## 3.6.3 Architecture du système et déploiement web

Pour rendre les modèles utilisables dans un environnement de test contrôlé, nous avons construit une interface web en utilisant Streamlit, un framework basé sur Python pour la construction d'applications de données interactives.

Interface Frontend: Chaque question a été présentée une à la fois avec des contrôles de lecture audio. La numérotation ordinale yoruba (p. ex., Keta, Kewàá) a été utilisée pour guider la progression des questions.

Traitement TTS: Pour chaque question, le texte a été passé dans le modèle mms-tts-yor de Facebook via les classes AutoTokenizer et AutoModelForTextToWaveform de Hugging Face. La forme d'onde résultante a été enregistrée à l'aide de la bibliothèque soundfile et jouée directement dans le navigateur.

Le système est déployé sur Streamlit Community Cloud (https://yoruba-cbt-tts.streamlit.app/), et le code source est disponible sur https://github.com/Moshood-Kausar/Yoruba_CBT_TTS.

## 4 Résultats et constatations

Cette section présente les retours de cinq étudiants malvoyants ayant participé à l'expérience. Chaque étudiant a interagi avec le même ensemble de questions Yoruba WAEC via trois méthodes de diffusion : voix humaine, Braille et synthèse vocale de texte (TTS) via une interface Web. Après les sessions, on leur a demandé d'identifier la méthode qu'ils préféraient et pourquoi.

## 4.1 Préférences de méthode de livraison

Tous les cinq étudiants ont choisi le braille comme leur préférence principale. Cela leur a donné un sentiment de contrôle, de calme et d'indépendance pendant le test.

Trois étudiants ont trouvé la méthode de la voix humaine utile et claire, mais ont également souligné que dépendre de quelqu'un d'autre était moins idéal. Les deux restants préféraient travailler seuls.

Tableau 1 : Scores d'opinion moyens (MOS) de quatre modèles de synthèse vocale automatique (TTS) testés en yoruba.

p05-01.png

Tableau 2 : Préférences exprimées par cinq élèves après avoir utilisé les trois méthodes de prestation.

p05-02.png

Un seul étudiant a apprécié l'idée d'utiliser la TTS, principalement pour son approche moderne, mais a soulevé des préoccupations concernant la mauvaise qualité de la voix, les erreurs de prononciation et les inexactitudes tonales.

## 5 Discussion

La génération actuelle de modèles de synthèse vocale (TTS) montre des capacités prometteuses dans les langues riches en ressources, mais reste largement insuffisante pour les langues sous-représentées comme le yoruba, en particulier dans des contextes éducatifs tels que les tests assistés par ordinateur (CBT) pour les apprenants malvoyants. Alors que l'utilisation de TTS offre une alternative évolutive et numérique aux méthodes traditionnelles, cette étude révèle des lacunes critiques dans sa capacité à soutenir la compréhension, l'indépendance et le confort de l'utilisateur dans les paramètres d'examen réels.

## 5.1 Lacunes de la synthèse vocale de texte en matière d'accessibilité

Les résultats indiquent que les systèmes TTS existants, en particulier mms-tts-yor et YarnGPT, ont encore des difficultés à produire une parole claire et naturelle. Les cinq participants ont tous préféré le braille à la TTS, citant une meilleure indépendance, moins de distractions et une compréhension plus solide. Les principaux problèmes avec la TTS comprenaient une livraison plate et robotique, des erreurs de prononciation et une gestion incohérente du ton.

La structure tonale de Yoruba le rend plus complexe que de nombreuses langues à ressources élevées, un seul mot peut avoir différentes significations basées sur le ton seul. Malheureusement, les modèles TTS testés n'ont pas été entraînés avec un contexte tonal suffisant ou des données Yoruba de haute qualité, ce qui les a rendus peu fiables dans un scénario CBT où la clarté est essentielle. Cet écart reflète les préoccupations plus larges concernant la marginalisation numérique des langues africaines dans les systèmes d'IA. Malgré l'essor des modèles multilingues, les déséquilibres des données d'entraînement restent un obstacle majeur à une performance inclusive.

## 5.2 Technologie vs. expérience utilisateur

Du point de vue de la convivialité, l’interface Web de TTS était fonctionnelle, accessible et facile à naviguer. Cependant, un bon design à lui seul ne compense pas la faible qualité audio. Si un étudiant a apprécié l'idée d'utiliser la technologie pour des tests indépendants, les autres ont trouvé la parole synthétisée difficile à suivre. Ces résultats renforcent l’idée que l’accessibilité ne consiste pas seulement à ajouter une sortie vocale, elle doit être précise, culturellement consciente et linguistiquement appropriée. Les apprenants malvoyants ont besoin d'outils qui les aident à se sentir en contrôle et confiants, surtout dans les situations d'examen. À l'heure actuelle, les systèmes TTS testés ne sont pas en mesure de fournir cette expérience.

## 6 Conclusion

Cette étude a examiné l'efficacité des modèles actuels de synthèse vocale (Text-to-Speech, TTS) pour la diffusion de contenu d'examen informatisé dans une langue sous-représentée, le yoruba, pour les étudiants malvoyants. En utilisant de vraies questions du WAEC en yoruba et des retours de cinq étudiants aveugles, nous avons comparé l'expérience d'écoute de la parole générée par TTS avec la narration humaine et le braille.

Nos résultats montrent que :

Le braille était la méthode la plus préférée, offrant clarté, facilité de navigation et un fort sentiment d'indépendance tout au long du test.

La voix humaine était partiellement utile, mais introduisait une dépendance.

Les modèles TTS, bien que prometteurs, n'étaient pas encore utilisables pour la CBT en raison d'une mauvaise gestion du ton et d'une livraison robotique.

Les limites de performance même des meilleurs modèles disponibles (comme'mms-tts-yor' de Facebook) révèlent un écart d'accessibilité clair dans la technologie de la parole pour les langues à faibles ressources. Bien que des outils comme le braille restent fiables, ils ne sont pas évolutifs dans les environnements numériques, ce qui fait de TTS un domaine critique pour le développement futur.

## 6.1 Travaux futurs

Il existe encore un écart important entre ce que les systèmes TTS actuels peuvent faire et ce dont les étudiants malvoyants ont réellement besoin, en particulier dans les langues qui sont sous-représentées dans le développement de l’IA. Pour avancer, une étape clé consiste à créer des jeux de données de parole Yoruba de haute qualité, open source, qui reflètent le rythme naturel, le ton et la variation de la langue. Cela permettrait d'entraîner des modèles qui non seulement produisent une parole intelligible, mais capturent également la richesse linguistique qui compte dans les contextes d'examen réels.

Il sera également important de concevoir et d'évaluer ces systèmes avec l'apport direct des utilisateurs. De nombreux modèles de synthèse vocale (TTS) actuels sont construits et testés à l'aide de métriques automatisées, mais cette étude montre que l'expérience réelle des étudiants raconte une tout autre histoire. Travailler en étroite collaboration avec les éducateurs, les centres d'accessibilité et les locuteurs du yoruba peut aider à garantir que les futurs outils sont réellement utilisables dans les salles de classe et les environnements de test. À mesure que ces systèmes s'améliorent, il sera également nécessaire de réfléchir à la manière dont ils s'intègrent dans les politiques éducatives et les cadres de tests standardisés. Avec le bon soutien, la technologie TTS peut devenir un outil fiable et inclusif non seulement pour le yoruba, mais aussi pour de nombreuses langues qui ont été laissées de côté dans l'espace numérique.

## Références

American Foundation for the Blind. 2025. Screen readers. Accessed: 2025-02-22.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common Voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218-4222, Marseille, France. European Language Resources Association.

Saheed Azeez. 2025. YarnGPT: Nigerian-accented English text-to-speech model.

Chika Chukwuma-Nosike and Peace Chukwuma. 2023. Computer-based test (CBT) evaluation innovation: Prospects in curriculum implementation in Nigeria. Journal of Agriculture and Food Sciences, 21(2). Special Issue: Man, Environmental Safety and Sustainability the Role of Research, Chapter 24, pp. 331-343.

Manpreet Kaur Dhaliwal and Rohini Sharma. 2024. Improving accessibility and independence for blind/visually impaired persons based on speech synthesis technology. International Journal of Computer Applications, 186(28):12-20.

David Eberhard, Gary Simons, and Chuck Fennig. 2019. Ethnologue: Languages of the World, 22nd edition. SIL International.

Alexander Gutkin, Isin Demirsahin, Oddur Kjartansson, Clara E. Rivera, and Kólá Túbọsún. 2020. Developing an open-source corpus of Yoruba speech. In Proc. of Interspeech 2020, pages 404-408, Shanghai, China.

ITU-T. 1996. Method for subjective determination of transmission quality. Technical Report Recommendation P.800, International Telecommunication Union - Telecommunication Standardization Sector. Retrieved from https://www.itu.int/rec/T-REC-P.800-199608-I/en.

Jaehyeon Kim, Jungil Kong, and Juhee Son. 2021. Conditional variational autoencoder with adversarial learning for end-to-end text-to-speech. Preprint, arXiv:2106.06103.

National Federation of the Blind. 2009. The Braille Literacy Crisis in America: Facing the Truth, Reversing the Trend, Empowering the Blind. NFB Jernigan Institute, Baltimore, MD.

Tolulope Ogunremi, Kola Tubosun, Anuoluwapo Aremu, Iroro Orife, and David Ifeoluwa Adelani. 2024. 'Ir'oy'inSpeech: A multi-purpose Yorùbá speech corpus. Preprint, arXiv:2307.16071.

Pawan Kumar Patel, Amey Karkare, and Gaurav Raheja. 2021. Inclusive accommodations for persons with visual impairments in computer-based tests. Studies in Health Technology and Informatics, 282:219-237.

Perkins School for the Blind. 2024. An overview of Braille devices. https://www.perkins.org/resource/overview-braille-devices/.

Vineel Pratap, Adithya Tjandra, Bowen Shi, Jing Huang, Qiantong Xu, Aravindh Krishnaswamy Babu, and Michael Auli. 2023. Scaling speech technology to 1,000+ languages. Preprint, arXiv:2305.13516.

Sirisha Rella. 2023. Exploring unique applications of text-to-speech technology.

Yi Ren, Yangjun Ruan, Xu Tan, Tao Qin, Sheng Zhao, Zhou Zhao, and Tie-Yan Liu. 2019. FastSpeech: Fast, robust and controllable text to speech. Preprint, arXiv:1905.09263.

Jonathan Shen, Ruoming Pang, Ron J. Weiss, Mike Schuster, Navdeep Jaitly, Zongheng Yang, Zhifeng Chen, Yu Zhang, Yuxuan Wang, R. J. Skerry-Ryan, Rif A. Saurous, Yannis Agiomyrgiannakis, and Yonghui Wu. 2018. Natural TTS synthesis by conditioning WaveNet on MEL spectrogram predictions. In 2018 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 4779-4783.

Kola Tubosun. 2023. Making machines speak Yorùbá.

Klá Túbsún and Adéday Olúòkun. 2017. Yorùbá text-to-speech system. https://www.ttsyoruba.com. Accessed: 2025-02-22. waec. The west african examinations council. Accessed: 2025-02-22.

Carmen Willings. 2017. Educational assessments for students who are blind or visually impaired.
