> Machine translation (fr) of "Afri-MCQA: Multimodal Cultural Question Answering for African Languages" by Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio, https://aclanthology.org/2026.acl-long.1869/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Afri-MCQA : systèmes de questions-réponses culturels multimodaux pour les langues africaines

Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio

**Affiliations**  
Atnafu Lambebo Tonja1,∗,†, Srija Anand2,∗,†, Emilio Villa-Cueva3,*, Israel Abebe Azime4,  
Jesujoba O. Alabi4, Muhidin A. Mohamed5, Debela Desalegn Yadeta6, Negasi Haile Abadi7,  
Abigail Oppong8, Nnaemeka Casmir Obiefuna9, Idris Abdulmumin10, Naome A. Etori11,  
Eric Peter Wairagala12, Kanda Patrick Tshinu13, Imanigirimbabazi Emmanuel14,  
Gabofetswe Malema15, Alham Fikri Aji3, David Ifeoluwa Adelani16, Thamar Solorio3  
1UCL, 2AI4Bharat, Indian Institute of Technology, Madras,3 MBZUAI, 4Saarland University, 5Aston University,  
6Addis Ababa University, 7Lesan AI, 8Independent, 9Friedrich-Alexander University, 10University of Pretoria,  
11University of Minneosta -Twin Cities, 12Lelapa AI,13Tshwane University of Technology,  
14Digital Umuganda, 15University of Botswana, 16Mila, McGill University & Canada CIFAR AI Chair

## Résumé

L'Afrique abrite plus d'un tiers des langues du monde, mais reste sous-représentée dans la recherche sur l'IA. Nous présentons Afri-MCQA, le premier banc d'essai de systèmes de questions-réponses culturels multilingues couvrant 7,5k paires Q&A à travers 15 langues africaines de 12 pays. Le banc d'essai propose des paires de questions-réponses parallèles en anglais et en langues africaines dans des modalités textuelles et vocales et a été entièrement créé par des locuteurs natifs. L'évaluation des grands modèles de langage (LLM) sur Afri-MCQA montre que les modèles à poids ouverts présentent de mauvaises performances à travers les cultures évaluées, avec une exactitude proche de zéro sur les VQA ouvertes lorsqu'ils sont interrogés en langue ou parole native. Pour évaluer la compétence linguistique, nous incluons des expériences de contrôle destinées à évaluer cet aspect spécifique séparément des connaissances culturelles, et nous observons des écarts de performance significatifs entre les langues natives et l'anglais pour le texte et la parole. Ces résultats soulignent la nécessité d'approches basées sur la parole, de prétrainings ancrés culturellement et de transferts culturels interlingues. Nous publierons Afri-MCQA pour soutenir le développement d'une IA multimodale plus inclusive.

## 1 Introduction

L'Afrique est l'une des régions les plus culturellement diverses et à la croissance la plus rapide au monde. Elle abrite plus d'un tiers des langues du monde (Hammarström, 2018) et une population dépassant 1,3 milliard, projetée pour dépasser 2,5 milliards d'ici 2050 (Simane et al., 2025). Les langues africaines ont des caractéristiques linguistiques très différentes de nombreuses langues bien dotées représentées dans les LLMs, notamment une morphologie riche, l'utilisation de classes nominales, la tonalité et les constructions à verbes sériels, entre autres (Nurse et Philippson, 2006; Adebara et Abdul-Mageed, 2022). En outre, de nombreuses langues africaines sont principalement parlées, l'alphabétisation se produisant souvent dans une langue coloniale ou étrangère. Cela rend les applications basées sur la parole, telles que les grands modèles de langage multimodaux (MLLMs), particulièrement pertinentes pour permettre l'accès à la technologie.

p01-01.png

Figure 1: Exemples de points de données Afri-MCQA, contenant des paires parallèles de texte et de parole QA fondées sur des images culturellement pertinentes en anglais et en langues autochtones africaines.

Les MLLM fonctionnent bien sur les tâches qui nécessitent un raisonnement sur les entrées visuelles, orales et textuelles pour suivre les instructions de l’utilisateur (Liu et al., 2021a; Kamath et al., 2025; Abdin et al., 2024). Cependant, ces systèmes sont développés principalement pour les langues à ressources abondantes, majoritairement centrés sur l'Occident, ou comme le disent Mihalcea et al. (2025), ils ont une couverture 'WEIRD'. En conséquence, leurs connaissances et leurs capacités de raisonnement tendent à favoriser les langues et les cultures représentées dans leurs données d’entraînement (Mihalcea et al., 2025).

Bien que la plupart des jeux de données d'évaluation pour les langues peu dotées soient traduits (NLLB Team, 2022; Adelani et al., 2024, 2025; Azime et al., 2024; Alabi et al., 2025), les chercheurs ont récemment réalisé des progrès prometteurs dans la création de bancs d'essai culturellement pertinents pour les langues africaines à travers diverses tâches de TAL (Adelani et al., 2023; Azime et al., 2025; Muhammad et al., 2025; Yu et al., 2025; Tonja et al., 2024b,a). Cependant, ces évaluations sont conçues pour des tâches ne comportant que du texte. Dans l'espace vision et langage, des bancs d'essai récents évaluent les connaissances culturelles mondiales par le biais de systèmes de questions-réponses (Romero et al., 2024; Vayani et al., 2025a; Winata et al., 2025), mais leur couverture des langues et contextes africains reste limitée.

La riche diversité culturelle de l'Afrique exige des systèmes d'IA capables de servir efficacement ses communautés. Une étape cruciale vers cet objectif consiste à évaluer dans quelle mesure les MLLM actuels comprennent et raisonnent sur les connaissances culturelles africaines dans des contextes multimodaux. Pour permettre cela, nous introduisons Afri-MCQA, le premier jeu de données multilingue de VQA culturel supportant les modalités texte et parole (comme le montre la Figure 1). Le jeu de données comprend environ 7,5k paires Q&A (en anglais et en langues natives) couvrant 15 langues africaines issues de 12 pays. Notre collecte de données implique des locuteurs natifs en tant qu'annotateurs, qui résident dans les pays où leurs langues respectives sont parlées. Chaque langue couvre ≈ 500 échantillons de Q&R basés sur des images, avec à la fois du texte et de l’audio parlé dans la langue maternelle et en anglais. Nous évaluons plusieurs MLLMs dans diverses configurations pour répondre aux questions de recherche suivantes :

RQ1 : Dans quelle mesure les MLLMs comprennent-ils les contextes culturels africains dans les tâches de QA visuellement ancrées ?

RQ2: Comment la modalité d'entrée (texte vs. parole) affecte-t-elle les performances?

RQ3 : Comment la langue de la requête (langue maternelle vs. anglais) affecte-t-elle les performances, et les différences reflètent-elles des lacunes dans la compréhension de la langue ou des connaissances culturelles ?

RQ4: Comment le format de tâche (Choix multiple vs. QA ouvert) affecte-t-il la précision?

Nos contributions sont : (1) Nous introduisons Afri-MCQA, le premier banc d'essai multilingue de QA visuelle culturelle à grande échelle pour 15 langues africaines réparties dans 12 pays, avec des QA textuelles et de parole parallèles créées par des locuteurs natifs. (2) Nous démontrons que la capacité multilingue basée sur le texte ne se transfère pas à la compréhension de la parole, soulignant la nécessité d'une meilleure représentation des langues africaines dans l'entraînement multimodal. (3) Nous publions Afri-MCQA pour faire progresser la recherche multimodale pour les langues et cultures diverses de l'Afrique.

## 2 Travaux connexes

Avec la popularité croissante des LLM et des MLLM, l'évaluation multimodale culturelle et multilingue a reçu une plus grande attention. Par exemple, Liu et al. (2021b) ont testé des modèles pour vérifier des énoncés concernant des paires d'images culturellement liées, mais cela a été présenté comme une simple tâche de classification binaire. CVQA (Romero et al., 2024) et CulturalVQA (Nayak et al., 2024) ciblent explicitement les connaissances culturelles grâce à des questions rédigées par des humains, mais elles sont limitées à un petit ensemble de langues par continent. ALM-bench (Vayani et al., 2025a) élargit la couverture linguistique, mais s'appuie fortement sur des questions générées par des LLMs et des images issues du web. De plus, une limitation commune à ces bancs d'essai est qu'ils interrogent les modèles uniquement par texte, négligeant l'importance de la parole, une modalité importante pour les communautés où la langue est principalement parlée.

Les travaux antérieurs sur les langues africaines se sont principalement concentrés sur les bancs d'essai basés sur le texte. Bien que certaines ressources multilingues, telles que GlobalMMLU (Singh et al., 2024), incluent un petit sous-ensemble de langues africaines, d'autres bancs d'essai spécifiques à la région offrent une couverture plus large. Parmi ces exemples, on trouve MasakhaNEWS (Adelani et al., 2023) qui évalue la classification de textes, AfriQA (Ogundepo et al., 2023) pour les systèmes de questions-réponses interlingues, ou des suites plus vastes telles que AfroBench (Ojo et al., 2025) et IrokoBench (Adelani et al., 2025) qui couvrent plusieurs tâches textuelles. À travers ces efforts, une constatation cohérente est que les modèles fonctionnent mal sur les langues africaines, avec des modèles à poids ouverts montrant un écart important par rapport aux systèmes propriétaires.

Malgré ces progrès, toutes ces évaluations restent limitées au texte, tandis que la connaissance visuelle et le raisonnement multimodal pour les contextes africains sont encore largement non testés. Les ensembles de données multimodales multirégionaux existants (Romero et al., 2024; Vayani et al., 2025b) ne comprennent que quelques langues africaines et ne capturent pas adéquatement la diversité de la région. Afri-MCQA répond à ces lacunes avec trois contributions clés : (1) une couverture plus large avec 15 langues dans 12 pays, (2) l'inclusion de la modalité de la parole avec un audio parallèle en langues natives et en anglais avec accent africain, et (3) des expériences de contrôle diagnostique qui séparent la compétence linguistique des limites des connaissances culturelles.

## 3 Jeu de données

Pour créer Afri-MCQA, nous avons sélectionné 15 langues largement parlées en Afrique subsaharienne (par nombre de locuteurs, selon Ethnologue) dans 12 pays, représentant une population totale de locuteurs d'environ 392,6 millions (voir Tableau 2). Nous avons embauché des locuteurs natifs comme annotateurs via Upwork. Les critères de sélection étaient basés sur (i) la maîtrise de l'anglais, (ii) l'expérience préalable en matière d'annotation ou de collecte de données, (iii) un taux élevé d'achèvement de projet sur Upwork et (iv) la résidence dans un pays où la langue cible est parlée. Après le processus de sélection, nous avons divisé l'annotation en deux phases conçues pour assurer la qualité.

p03-01.png

Tableau 1: Statistiques de données pour Afri-MCQA par rapport aux ensembles de données VQA existants qui incluent les langues africaines.

## 3.1 Collecte des ensembles de données

Préparation des lignes directrices et de la plateforme Nous avons suivi le guide d'annotation de Romero et al. (2024), y compris les catégories d'images, les modèles de questions et les distracteurs, et nous l'avons étendu pour inclure les instructions d'enregistrement audio (pour la langue maternelle et l'anglais) et ajouté un processus de révision et de vérification en deux étapes. Les guides d'annotation complets sont fournis en Annexe J.

Phase d'entraînement et de sélection La première phase consistait en un pilote à petite échelle conçu pour entraîner et sélectionner les annotateurs. Nous avons fourni des lignes directrices détaillées et une formation pour nous assurer que les annotateurs comprenaient les critères de la tâche et les normes de qualité. Après l'entraînement, chaque annotateur a soumis 50 échantillons QA. Nous avons examiné ces soumissions pour vérifier leur alignement avec les directives. Sur la base de cet examen, nous avons fourni des commentaires détaillés et, au besoin, planifié des réunions de suivi pour clarifier les problèmes. Seuls les annotateurs dont les soumissions répondaient à nos critères de qualité et qui avaient intégré avec succès les commentaires ont été sélectionnés pour la phase suivante. Les échantillons approuvés de cette phase de sélection ont été inclus dans le jeu de données final.

Phase d'annotation principale Lors de cette phase, les 450 éléments restants par langue ont été collectés par des annotateurs sélectionnés lors de la première phase. Pour garantir la qualité au travers du grand volume de soumissions, nous avons impliqué des coordinateurs linguistiques, des locuteurs natifs expérimentés avec de solides connaissances linguistiques et culturelles pour chaque langue. Les coordinateurs ont examiné toutes les soumissions pour l'exactitude linguistique, l'adéquation culturelle, le respect des directives, et la qualité audio. Les directives de révision sont fournies en Annexe O. Lorsque des problèmes sont survenus, les coordinateurs les ont discutés directement avec les annotateurs pour les résoudre. Les désaccords non résolus ont ensuite été soulevés auprès de l'équipe projet pour une décision finale. Les coordinateurs linguistiques sont co-auteurs de cet article et ont joué un rôle majeur dans le processus d'assurance qualité. Après leur approbation, l'équipe projet a effectué une revue finale pour garantir la qualité globale des données.

## 3.2 Composition des ensembles de données

Chaque point de données dans Afri-MCQA comprend une image et un ensemble de questions à choix multiples soigneusement construites dans les deux modalités de texte et de parole, à la fois en anglais et dans la langue maternelle. Ci-dessous, nous décrivons chacun de ces composants.

Sélection d'images / de catégories Pour constituer l'ensemble d'images d'Afri-MCQA, nous avons encouragé les annotateurs à contribuer leurs propres images chaque fois que possible. Lorsque l'auto-sourcing n'était pas réalisable, nous avons permis l'utilisation d'images sous licence ouverte provenant des sites web que nous avons fournis (voir l'Appendice J pour la liste des sites web). Toutes les images collectées ont été classées dans les 10 classes définies par Romero et al. (2024). La Figure 2 montre les distributions des images par catégorie (voir l'Appendice A pour les distributions de catégories par langues).

p03-02.png

Figure 2 : Catégories d’images dans notre ensemble de données et leurs distributions.

Génération de questions et réponses Pour chaque image, les annotateurs ont écrit jusqu'à 3 triplets QA à choix multiples (question + 1 réponse correcte + 3 distracteurs) dans leur langue maternelle et en anglais. Pour garantir que le banc d'essai reste difficile, nous avons demandé aux annotateurs de concevoir des questions complexes nécessitant un raisonnement pour répondre correctement (voir le guide d'annotation dans l'annexe J).

p04-01.png

Tableau 2 : Aperçu des langues dans Afri-MCQA. #spk = nombre estimé de locuteurs L1 & L2, #eng (h) = heures d'audio en anglais accentué, #nat (h) = heures d'audio en langue maternelle. – indique que l'audio en anglais n'a pas été collecté pour cette langue.

Pour évaluer la clarté et l’absence d’ambiguïté des questions, nous avons recruté un locuteur natif indépendant qui n’a pas participé à la création de l’ensemble de données original et mené une étude de validation à petite échelle en cinq langues (amharique, oromo, tigrinya, somali et luganda). Pour chaque langue, nous avons échantillonné au hasard 20 questions et fourni une paire image-question sans la bonne réponse aux validateurs, et leur avons demandé de fournir leurs propres réponses aux questions à partir de l'image. Ensuite, nous avons comparé leurs réponses à l'aide d'une correspondance binaire par rapport aux réponses de référence (correspondance = 1, pas de correspondance = 0). Dans toutes les langues, les réponses des validateurs correspondaient à nos réponses de référence, confirmant que les questions sont claires, sans ambiguïté et bien formées.

Enregistrement audio Pour étudier les capacités de compréhension de la langue parlée, nous avons demandé aux annotateurs d'enregistrer l'audio pour chaque question et ses réponses correspondantes, en les lisant clairement dans la langue maternelle et en anglais. Par conséquent, Afri-MCQA comprend des enregistrements audio pour les questions et les réponses dans la langue maternelle et l'anglais avec accent africain.

## 4 Configuration expérimentale

Notre conception expérimentale est organisée pour répondre à chaque question de recherche comme suit :

Modèles : Pour évaluer dans quelle mesure les MLLMs actuels comprennent les contextes culturels africains (RQ1), nous avons sélectionné des modèles en fonction de deux critères : a) prise en charge de l'entrée image et audio, permettant une évaluation multimodale, et b) disponibilité de différentes tailles de modèles au sein de chaque famille pour évaluer les effets de mise à l'échelle. Parmi les MLLM à poids ouvert, nous avons sélectionné Qwen 2.5-Omni (3B & 7B) (Jin Xu, 2025) et Gemma-3n-(2B & 4B)-it (Kamath et al., 2025). Pour les lignes de base en texte seul, nous incluons Gemma3 (12B & 27B)-it (Kamath et al., 2025). Pour la comparaison avec les modèles à source fermée, nous incluons Gemini-2.5 Pro (Comanici et al., 2025), qui prend en charge les entrées audio, texte et vision.

Modalité de requête: Pour explorer comment la modalité d'entrée affecte la performance (RQ2), nous évaluons les modèles en utilisant à la fois les modalités texte et audio. Pour l'évaluation du texte, les modèles reçoivent la version écrite de la question. Pour l'évaluation audio, nous utilisons des enregistrements de locuteurs natifs des mêmes questions et options, ce qui nous permet d'évaluer la capacité des MLLMs actuels à gérer les entrées en langue parlée, tant dans les langues africaines que dans l'anglais accentué. Cette comparaison montre si les performances du modèle se généralisent du texte à la parole. Puisque nous évaluons le VQA, toutes les configurations incluent l'image liée à la question.

Langues de requête : Pour explorer comment les langues de requête affectent la performance des modèles et si les lacunes reflètent des limitations linguistiques ou culturelles (RQ3), chaque question est présentée dans la langue maternelle et en anglais. Cette configuration nous permet de comparer le comportement du modèle entre l'anglais et les langues maternelles.

Format de la tâche : Pour comprendre comment le format de la tâche affecte la performance du modèle (RQ4), nous évaluons les modèles à la fois sur la VQA à choix multiples (MC-VQA) et la VQA ouverte. MC-VQA fournit des options de réponse, tandis que la VQA ouverte nécessite la génération de réponses. La comparaison de ces formats montre si la forte performance MC-VQA reflète une compréhension culturelle réelle ou simplement un choix parmi les options proposées. Pour chaque format de tâche, nous utilisons les mêmes modèles de prompt à travers les modèles et les langues.

Nous avons évalué tous les paramètres et modèles en utilisant un prompt sensible à la localisation (ajoutant la localisation/pays comme contexte). Nous avons choisi cette configuration car elle fonctionnait mieux que les prompts d'image uniquement (sans fournir de contexte). Nous fournissons les résultats pour les prompts basés uniquement sur l'image et les résultats par langue dans l'Appendice C, et les prompts utilisés se trouvent dans l'Appendice B.

## 5 Évaluation

Cette section décrit nos deux configurations d'évaluation et les métriques utilisées dans cette étude.

## 5.1 Évaluation culturelle de la VQA

Nous évaluons les modèles sur la QA culturelle ancrée visuellement en utilisant Afri-MCQA dans les deux modalités. Pour toutes les tâches, les modèles sont fournis avec une image et doivent utiliser des informations visuelles pour répondre à la question.

VQA basée sur le texte: Pour la modalité texte, nous utilisons deux formats d'évaluation: (1) MC-VQA: Les modèles reçoivent une image, une question de texte et quatre options de réponse. Ils doivent sélectionner la bonne option en raisonnant sur l'image et la question. (2) VQA ouvert : Les modèles reçoivent une image et une question textuelle sans options de réponse, et doivent générer la bonne réponse. Cela teste leur capacité à récupérer et à raisonner sur les connaissances culturelles sans indices potentiels dans le jeu de réponses.

VQA basée sur l'audio : De même, nous évaluons la modalité audio en utilisant deux formats : (1) Audio MC-VQA : Même configuration que MC-VQA décrite ci-dessus, mais les modèles sont interrogés à travers de la parole en anglais avec accent africain et en langue maternelle. (2) VQA ouverte basée sur l'audio : Étant donnée une image et la question au format parole sans options de réponse, les modèles doivent générer la bonne réponse en texte.

## 5.2 Expériences de contrôle

Bien qu'il soit techniquement difficile de déterminer si les échecs de prédiction sur Afri-MCQA proviennent de limitations dans la compréhension du langage ou de lacunes dans les connaissances culturelles, nous menons des expériences de contrôle sur des tâches faciles qui nécessitent principalement la compréhension du langage sous forme de texte ou de parole. Ces évaluations fournissent des preuves pour comprendre dans quelle mesure les limitations de la compréhension de la langue peuvent contribuer aux échecs observés.

Expériences basées sur le texte : Pour évaluer la compréhension du texte, nous utilisons deux bancs d'essai : (1) AfriXNLI (Adelani et al., 2025) : inférence en langage naturel, et (2) AfriMMLU (Adelani et al., 2025) : QA de connaissances générales. En analysant les performances sur ces tâches basées uniquement sur le texte et en les comparant aux résultats sur Afri-MCQA, nous obtenons une mesure approximative de la compétence linguistique de référence des modèles sur les langues étudiées.

Expériences basées sur l'audio : Pour évaluer la compréhension audio, nous réalisons deux tâches : (1) ASR : transcrire des audios de langues africaines parlées en texte, évaluant si les modèles peuvent capturer avec précision le contenu parlé comme prérequis pour répondre aux questions. (2) Identification de la langue (LID) : identifier laquelle des 15 langues est parlée, testant la capacité du modèle à reconnaître les langues parlées. Ces tâches révèlent si une mauvaise VQA audio résulte d'échecs de traitement de la parole ou de limitations de raisonnement culturel.

## 5.3 Métriques d'évaluation

Nous évaluons les modèles dans un cadre zéro-shot en utilisant des métriques automatiques dans toutes les tâches, avec une évaluation humaine supplémentaire pour la VQA ouverte (texte).

Évaluation automatique : Nous rapportons les scores d'exactitude pour les tâches MC-VQA et de classification, et utilisons GPT-4o-mini (Hurst et al., 2024) comme juge pour le VQA ouvert. Pour le QA ouvert, nous calculons en outre les scores chrF++ (Popović, 2015) et les présentons en Annexe C. Nous rapportons le taux d'erreur de mots (WER) pour l'ASR.

Évaluation humaine: Nous évaluons 50 questions échantillonnées au hasard par langue sur le modèle le plus performant par famille. Des locuteurs natifs bilingues ont évalué si les sorties du modèle correspondaient à la réponse de référence ou s'il s'agissait d'alternatives valides.

## 6 Résultats

Dans cette section, nous présentons les résultats organisés par type d'évaluation, en commençant par la performance en VQA culturelle dans les tâches MC-VQA et VQA ouverte, suivie d'expériences de contrôle.

## 6.1 Résultats de VQA Culturelle

Nous présentons des évaluations sur les tâches MC-VQA et VQA ouverte, comparant les performances dans les modalités texte et audio en anglais et en langue maternelle.

## 6.1.1 QA basée sur le texte

La figure 3 montre l'exactitude moyenne de MC-VQA (3(a)) et les scores LLM-as-a-judge (3(b)) pour le QA ouvert en anglais et en langues africaines natives en utilisant des invites sensibles à la localisation. Dans la figure 5, nous rapportons l'exactitude par langue pour le VQA basé sur le texte sur les questions en anglais et en langues africaines.

Les modèles à poids ouverts obtiennent systématiquement de meilleurs résultats lorsque la question est en anglais par rapport aux langues maternelles dans les deux tâches. Nous observons également un écart de performance significatif entre le MC-VQA et le QA à réponses ouvertes, où tous les modèles, y compris Gemini-2.5 Pro, montrent des baisses majeures lorsqu'ils sont chargés de répondre dans un cadre à réponses ouvertes, même en anglais. Cela suggère que la génération de réponses ancrées culturellement est plus difficile que la sélection parmi des options prédéfinies, particulièrement pour les requêtes en langue maternelle, où la performance se dégrade significativement comparée aux requêtes en anglais.

Nous constatons également que l'augmentation de la taille des modèles à poids ouverts ne se traduit pas nécessairement par une amélioration des performances dans les langues peu dotées. Les variantes plus grandes montrent une amélioration limitée ou nulle par rapport aux plus petites homologues en QA de langue native, indiquant que la mise à l'échelle du modèle seule est insuffisante pour relever les défis des langues peu dotées. Notamment, certains modèles plus petits atteignent une exactitude proche de zéro pour les langues natives en QA ouverte. En revanche, Gemini-2.5-Pro surpasse tous les modèles à poids ouverts dans les deux tâches tout en maintenant des performances comparables entre l'anglais et les langues maternelles, soulignant l'écart actuel entre les modèles propriétaires et les modèles à poids ouverts.

Les évaluations humaines sur la VQA ouverte (dans la Figure 6), réalisées sur un sous-ensemble aléatoire de 50 échantillons à travers sept langues, sont cohérentes avec les tendances observées dans les évaluations LLM-as-a-Judge, Gemini-2.5 Pro performant le mieux lorsqu'il est interrogé dans les langues natives par rapport à l'anglais. Dans le tableau 3, nous rapportons l'accord inter-évaluateurs (Krippendorff, 2011) entre LLM-as-a-Judge et l'évaluation humaine sur un sous-ensemble aléatoire de 50 échantillons dans sept langues pour quatre modèles. Comme le montre le tableau 3, LLM-as-a-Judge montre un fort accord inter-évaluateur avec l'évaluation humaine sur un petit sous-ensemble de données dans les deux configurations, démontrant sa fiabilité pour la génération ouverte dans les langues à faibles ressources. Nous avons ajouté les scores par langue à l'annexe D.

p06-01.png

Tableau 3 : Accord inter-évaluateurs moyen par modèle (LLM-as-a-Judge vs évaluateur humain) pour l'anglais et les langues natives sur un sous-ensemble aléatoire de 50 échantillons.

## 6.1.2 QA audio

La figure 4 montre l'exactitude de MC-VQA (4(a)) et les scores de LLM-as-a-judge pour le QA ouvert (4(b)) sur des entrées audio en anglais et en langues africaines natives. Comme dans l'évaluation basée sur le texte, les modèles à poids ouverts atteignent des performances plus élevées lorsqu'ils sont interrogés en anglais par rapport aux langues maternelles dans les deux tâches. Pour les modèles à poids ouvert, la modalité audio est nettement plus difficile que la modalité texte, avec une dégradation notable des performances dans les deux tâches. Gemini-2.5-Pro, cependant, démontre des capacités multimodales robustes, avec des performances cohérentes entre les modalités. La baisse de performance de MC-VQA à QA ouvert est également notable dans la modalité audio, avec une exactitude presque nulle dans les langues natives parlées. Ces résultats s'alignent avec nos analyses de LID et d'ASR (Section 6.2.2). Les modèles à poids ouverts démontrent de mauvaises capacités de LID, en particulier les variantes Qwen, qui présentent une exactitude proche du hasard et une performance d'ASR native significativement compromise par rapport à l'anglais. Ces défaillances affectent également la performance des modèles dans les tâches en aval, telles que la VQA ouverte. Comme pour les évaluations textuelles, nous constatons que l'augmentation de la taille du modèle montre peu d'amélioration dans la compréhension des langues natives.

## 6.2 Résultats pour des expériences de contrôle

Nous présentons les résultats d'expériences de contrôle sur des bancs d'essai établis, en parallèle avec notre tâche de QA culturelle, visant à sonder la compétence linguistique des modèles testés et à fournir des indications sur les raisons pour lesquelles les modèles échouent sur Afri-MCQA.

## 6.2.1 Expériences basées sur le texte

Dans le tableau 4, nous rapportons la performance des modèles sur les bancs d'essai de contrôle en plus d'Afri-MCQA. Tous les modèles ont montré une dégradation des performances de l'anglais vers les langues maternelles dans tous les benchmarks. Gemini-2.5-Pro maintient les plus petits écarts, en particulier sur Afri-MCQA, où la baisse est minimale. Les modèles à poids ouvert montrent une forte baisse, avec les variantes de Qwen montrant les écarts les plus graves sur AfriXNLI et AfriMMLU.

p07-01.png

Figure 3 : Comparaison des performances des modèles sur des tâches de systèmes de questions-réponses basées sur du texte : (a) Text MC-VQA (choix multiple) et (b) Text questions-réponses ouvertes en anglais et en langues natives.

p07-02.png

Figure 4 : Comparaison des performances des modèles sur des tâches de systèmes de questions-réponses basés sur l'audio : (a) Audio MC-VQA (Choix Multiple) et (b) Audio VQA ouverte en anglais et en langues natives.

p07-03.png

Figure 5 : Exactitude par langue de sept LLM multimodaux sur la tâche VQA basée sur le texte, évaluée séparément sur les questions en anglais et en langue maternelle africaine.

p08-01.png

Figure 6 : Évaluation humaine pour la VQA à réponse ouverte. Exactitude parmi les modèles les plus performants pour l'anglais et la langue maternelle. Nous avons observé que, bien que la plupart des modèles donnent de meilleurs résultats dans le cadre de l'anglais, Gemini-2.5 Pro semble mieux performer dans la langue maternelle.

Lors de la comparaison entre AfriMMLU et Afri-MCQA, les modèles à poids ouverts présentent des scores AfriMMLU en anglais considérablement plus élevés que les scores Afri-MCQA, ce qui suggère que, bien que les modèles possèdent des connaissances factuelles générales, ils manquent de compréhension culturelle spécifique à l'Afrique. Gemini-2.5-Pro présente un écart plus faible entre ces bancs d'essai, indiquant qu'il a acquis plus de connaissances culturelles africaines lors de l'entraînement. AfriXNLI révèle les écarts interlingues les plus sévères, en particulier pour les modèles Qwen, suggérant que les tâches de raisonnement linguistique sont plus sensibles à la disponibilité des ressources linguistiques que les tâches de récupération factuelle.

Nous calculons également les corrélations de rang Spearman entre Afri-MCQA et nos ensembles de données de contrôle de texte (voir Annexe E). Nous observons des corrélations fortes et statistiquement significatives entre les performances d'AfriXNLI et d'AfriMMLU pour plusieurs modèles. En revanche, les corrélations entre Afri-MCQA et AfriXNLI ou AfriMMLU sont généralement plus faibles et non statistiquement significatives. Par conséquent, bien que les limitations de la compréhension du langage puissent jouer un rôle important dans l'explication de l'échec des modèles dans Afri-MCQA, d'autres facteurs liés aux connaissances culturelles et visuelles africaines peuvent également être importants.

## 6.2.2 Expériences basées sur l'audio

La figure 7 montre trois évaluations sur l’audio en langues autochtones africaines. LID : Gemini-2.5-Pro atteint une exactitude LID presque parfaite, tandis que les variantes de Gemma montrent des performances modérées. Les modèles Qwen fonctionnent à des niveaux presque aléatoires, ce qui indique une exposition minimale à l'audio en langue africaine pendant le pré-entraînement. Performance ASR : le WER montre un schéma similaire. Gemini-2.5-Pro maintient une ASR native raisonnable, tandis que les modèles Gemma présentent une dégradation substantielle. Les modèles Qwen produisent des taux d'erreur élevés, indiquant des hallucinations plutôt qu'une transcription significative. Cela s'aligne sur les résultats observés pour la VQA ouverte (Audio). Gemini-2.5-Pro atteint une exactitude modérée, tandis que les modèles à poids ouverts obtiennent des scores proches de zéro. À la lumière de ces résultats, il est probable que les modèles échouent sur la VQA ouverte (Audio) car ils ne peuvent pas correctement identifier ou transcrire les langues parlées testées.

p08-02.png

Tableau 4 : Performance basée sur le texte (%). Eng = exactitude en anglais, Nat = exactitude en langue maternelle, ∆ = écart anglais − langue maternelle (négatif = baisse).

Par conséquent, les mauvais résultats de la VQA (audio) ouverte proviennent d'erreurs à chaque étape: (1) les modèles ouverts échouent souvent à identifier les langues africaines, ce qui reflète des lacunes fondamentales dans la représentation audio, (2) ils montrent des erreurs ASR élevées, ce qui suggère que la plupart des contenus parlés ne sont pas perçus de manière adéquate pour comprendre et répondre à une question (3) ces erreurs peuvent se transmettre à la VQA ouverte lorsque les modèles reçoivent de mauvaises transcriptions, car ils ne peuvent pas répondre correctement même s'ils connaissent le contenu culturel. Ces résultats démontrent que les capacités fondamentales de traitement de la parole sont des conditions préalables à une évaluation significative du raisonnement culturel dans les langues africaines.

## 7 Discussion

Nous organisons maintenant nos résultats pour répondre à chaque question de recherche, en résumant les principaux schémas observés à travers les modèles, les modalités et les langues.

RQ1 : Dans quelle mesure les MLLMs comprennent-ils les contextes culturels africains dans les tâches de QA visuellement ancrées ? Les MLLM montrent une compréhension limitée des contextes culturels africains. Comme le montrent les figures 3 et 4, même le modèle le mieux performant (Gemini-2.5-Pro) n'atteint que 78 % sur MC-VQA et 38 % sur Open-VQA (basé sur le texte, en anglais). Les modèles plus petits (Gemma3, Qwen2.5) fonctionnent nettement moins bien, allant de 50 à 59% sur MC-VQA et de 9 à 24% sur Open-VQA, ce qui indique une marge d'amélioration significative.

p09-01.png

Figure 7 : Résultats de sondage audio sur les langues africaines natives : (a) LID (↑ plus élevé est meilleur), (b) ASR (↓ plus bas est meilleur), et (c) VQA à réponse libre (↑ plus élevé est meilleur). (+) signifie que le WER est supérieur à 100 %.

RQ2: Comment la modalité d'entrée (texte vs. parole) affecte-t-elle les performances? Les performances se dégradent lors du passage de l'entrée texte à l'entrée parole, en particulier pour les modèles plus petits. Comme le montrent les figures 3 et 4, sur MC-VQA, les modèles Qwen chutent d'environ 1–2 % tandis que les modèles Gemma présentent des résultats mitigés. L'écart est plus visible dans Open-VQA, où les requêtes en langue native basées sur l'audio donnent une exactitude presque nulle (2–5 %) pour les modèles plus petits. Les expériences de contrôle pour l'audio montrent que cela provient d'une mauvaise identification de la langue (2–4 % pour Qwen) et de taux d'erreur de mots ASR élevés (85–100 %+ pour les modèles non-Gemini).

RQ3 : Comment la langue de la requête (native vs. anglais) affecte-t-elle les performances, et les différences reflètent-elles des lacunes de compréhension linguistique ou des lacunes de connaissances culturelles ? Les requêtes en anglais surpassent systématiquement les requêtes en langue maternelle dans tous les modèles et configurations. Comme le montre la Figure 3, l'écart varie de 2 % (Gemini-2.5-Pro sur MC-VQA) à 19 % (Qwen sur MC-VQA). Les expériences de contrôle sur AfriXNLI et AfriMMLU (Tableau 4) montrent que les lacunes de compréhension linguistique (∆ = 13–47 %) sont sensiblement plus importantes que les lacunes de connaissances culturelles (∆ = 2–19 % sur Afri-MCQA), suggérant que la compréhension linguistique est la limitation dominante. Cependant, les modèles ont également des difficultés avec la QA culturelle en anglais, indiquant que les limitations linguistiques et culturelles contribuent toutes deux aux mauvaises performances.

RQ4: Comment le format de la tâche (Question à Choix Multiples vs. QA Ouverte) affecte-t-il l'exactitude? Comme le montrent les figures 3 et 4, les modèles fonctionnent nettement mieux sur MC-VQA que sur Open-VQA. Gemini-2.5-Pro atteint 78% sur MC-VQA contre 38% sur Open-VQA (un écart de 40%). Les modèles plus petits montrent des baisses relatives encore plus importantes, avec certains scores inférieurs à 10% sur Open-VQA. Cet écart de performance suggère que MC-VQA bénéficie d'une sélection de réponses simplifiée, tandis qu'Open-VQA expose de véritables limites. Les modèles ont du mal à générer des réponses culturellement ancrées même en anglais, avec une performance qui se dégrade davantage pour les langues natives.

## 8 Conclusion

Nous avons introduit Afri-MCQA, le premier banc d'essai multilingue et multimodal à grande échelle pour la QA visuelle culturelle africaine, couvrant 15 langues à travers 12 pays avec plus de 7,5k paires QA dans les modalités texte et parole. Notre évaluation montre: 1) Les MLLM peinent significativement avec les connaissances culturelles africaines, 2) le traitement de la parole présente un goulot d'étranglement critique, et 3) des lacunes persistent entre les langues et les formats de tâches.

Ces résultats motivent plusieurs directions de recherche : (1) approches basées sur la parole : De nombreuses langues africaines sont principalement orales, pourtant les modèles actuels à poids ouverts manquent de capacités de base en LID et en ASR pour ces langues ; (2) prétraînement ancré culturellement : L'écart entre les performances d'AfriMMLU et d'Afri-MCQA suggère que les données linguistiques seules sont insuffisantes ; les modèles ont besoin d'une exposition explicite au contenu culturel africain ; et (3) transfert culturel interlingue : Les modèles peuvent "connaître" des faits culturels en anglais mais ne peuvent pas y accéder par le biais de requêtes dans la langue maternelle, ce qui motive la recherche sur la récupération de connaissances interlingues.

Nous publions Afri-MCQA pour fournir à la fois un banc d'essai et une base pour la construction de systèmes multimodaux plus inclusifs et culturellement conscients qui représentent mieux les langues africaines et les cultures.

## 9 Limites

Nous pensons qu'Afri-MCQA représente une étape importante vers une évaluation plus inclusive en mettant en avant les langues africaines et les contextes culturels qui ont longtemps été négligés dans les bancs d'essai existants. Bien que le jeu de données couvre 15 langues à travers 12 pays, l'Afrique abrite des milliers de langues et de groupes culturels, dont beaucoup restent non représentés. De plus, bien que nos catégories de questions visent à refléter des connaissances ancrées culturellement, la culture elle-même est fluide, subjective et profondément contextuelle. Notre formulation élimine inévitablement les variations plus fines telles que les différences régionales, générationnelles ou liées à l'implication de la communauté-LLM dans la compréhension culturelle. Comme avec la plupart des ensembles de données sélectionnés par l'homme, des biais potentiels dans la collecte de données demeurent. Les antécédents des annotateurs et leurs interprétations de la « pertinence culturelle » peuvent influencer la formulation des questions ou la sélection des images. De plus, en raison de contraintes informatiques et financières, nous n'évaluons qu'un ensemble limité de modèles à source ouverte et fermée, de sorte que les écarts de performance signalés peuvent ne pas refléter pleinement le paysage plus large. Concernant l'utilisation d'un LLM comme juge pour les langues peu dotées : nous n'avons pas utilisé GPT-4o-mini pour générer des questions, évaluer la validité culturelle ou fournir une notation subjective. Au lieu de cela, il a été utilisé strictement pour vérifier l'équivalence sémantique entre la prédiction d'un modèle et une réponse de référence. Il s'agit d'une tâche d'appariement limitée, et non d'une évaluation ouverte, et le risque d'introduction d'un biais est donc limité. De plus, nous avons complété l'exactitude du LLM comme juge avec des scores chrF++ et une évaluation humaine sur un sous-ensemble des données. La cohérence entre ces mesures suggère que les tendances rapportées ne sont pas des artefacts de la notation basée sur le LLM. Enfin, Afri-MCQA est, qui sont des locuteurs natifs, sans l'implication de LLMs et avec une dépendance minimale sur les images provenant du Web. Étant donné que ce processus est intrinsèquement long, l’ensemble de données est de taille modérée et est destiné à servir de référence d’évaluation plutôt que de ressource de pré-entraînement ou de réglage fin, car sa taille modérée entraînerait probablement un sur-ajustement.

## 10 Considérations éthiques

Notre travail implique la collecte de paires de questions-réponses ancrées culturellement dans 15 langues africaines, annotées, parlées et examinées par des locuteurs natifs. Tous les annotateurs ont participé volontairement et ont été rémunérés équitablement pour leur travail conformément aux normes salariales locales sur la plateforme Upwork. Avant de commencer l'annotation, les contributeurs ont été informés des objectifs du projet, de l'utilisation prévue de l'ensemble de données à des fins de recherche et d'évaluation, et de leur droit de se retirer de la participation à n'importe quelle étape.

Nous avons pris plusieurs mesures pour assurer la sensibilité et le respect culturels tout au long du processus de création des données. Les lignes directrices sur la formulation des questions ont été conçues pour éviter les stéréotypes préjudiciables, le contenu offensant ou le cadrage culturellement inapproprié. Toutes les annotations ont été examinées par des coordinateurs linguistiques qui sont eux-mêmes des locuteurs natifs pour vérifier l'exactitude, l'adéquation contextuelle et la représentation respectueuse. Malgré ces efforts, nous reconnaissons que la culture est profondément complexe et subjective, et que notre ensemble de données peut encore refléter certains biais ou simplifications excessives.

## Notes

* Contribution égale

† Travail effectué pendant que les auteurs étaient au MBZUAI

1 https://huggingface.co/datasets/Atnafu/Afri-MCQA

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.upwork.com/

4 Cette étude a reçu l'approbation de l'Institutional Review Board (IRB) de MBZUAI avant la collecte des données.

## Références

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, and 46 others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Yonas Chanie, Bontu Fufa Balcha, Negasi Haile Abadi, Henok Biadglign Ademtew, Mulubrhan Abebe Nerea, Debela Desalegn Yadeta, Derartu Dagne Geremew, Assefa Atsbiha Tesfu, Philipp Slusallek, Thamar Solorio, and Dietrich Klakow. 2025. ProverbEval: Exploring LLM evaluation challenges for low-resource language understanding. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 6250–6266, Albuquerque, New Mexico. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432–444, Miami, Florida, USA. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Harald Hammarström. 2018. A survey of african languages.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Jinzheng He Hangrui Hu Ting He Shuai Bai Keqin Chen Jialin Wang Yang Fan Kai Dang Bin Zhang Xiong Wang Yunfei Chu Junyang Lin Jin Xu, Zhifang Guo. 2025. Qwen2.5-omni technical report. arXiv preprint arXiv:2503.20215.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, Gaël Liu, and 196 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Klaus Krippendorff. 2011. Computing krippendorff's alpha-reliability.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021a. Visually grounded reasoning across languages and cultures. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10467–10485, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021b. Visually grounded reasoning across languages and cultures. arXiv preprint arXiv:2109.13238.

Rada Mihalcea, Oana Ignat, Longju Bai, Angana Borah, Luis Chiruzzo, Zhijing Jin, Claude Kwizera, Joan Nwatu, Soujanya Poria, and Thamar Solorio. 2025. Why ai is weird and shouldnt be this way: Towards ai for everyone, with everyone, by everyone.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, and 8 others. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Aishwarya Agrawal, and 1 others. 2024. Benchmarking vision language models for cultural understanding. arXiv preprint arXiv:2407.10920.

James Cross Onur Çelebi Maha Elbayad Kenneth Heafield Kevin Heffernan Elahe Kalbassi Janice Lam Daniel Licht Jean Maillard Anna Sun Skyler Wang Guillaume Wenzek Al Youngblood Bapi Akula Loic Barrault Gabriel Mejia Gonzalez Prangthip Hansanti John Hoffman Semarley Jarrett Kaushik Ram Sadagopan Dirk Rowe Shannon Spruit Chau Tran Pierre Andrews Necip Fazil Ayan Shruti Bhosale Sergey Edunov Angela Fan Cynthia Gao Vedanuj Goswami Francisco Guzmán Philipp Koehn Alexandre Mourachko Christophe Ropers Safiyyah Saleem Holger Schwenk Jeff Wang NLLB Team, Marta R. Costa-jussà. 2022. No language left behind: Scaling human-centered machine translation.

Derek Nurse and Gerard Philippson, editors. 2006. The Bantu Languages. Routledge Language Family Series. Routledge, London, England.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, and 1 others. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Adamu Kakudi. 2023. Havqa: A dataset for visual question answering and multimodal research in hausa language. arXiv preprint arXiv:2305.17690.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

David Romero, Chenyang Lyu, Haryo Wibowo, Santiago Góngora, Aishik Mandal, Sukannya Purkayastha, Jesus-German Ortiz-Barajas, Emilio Cueva, Jinheon Baek, Soyeong Jeong, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Advances in Neural Information Processing Systems, 37:11479–11505.

Florian Schneider and Sunayana Sitaram. 2024. M5–a diverse benchmark to assess the performance of large multimodal models across multilingual and multicultural vision-language tasks. arXiv preprint arXiv:2407.03791.

Belay Simane, Thandi Kapwata, Natasha Naidoo, Guéladio Cissé, Caradee Y. Wright, and Kiros Berhane. 2025. Ensuring africas food security by 2050: The role of population growth, climate-resilient strategies, and putative pathways to resilience. Foods, 14(2):262.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, and 1 others. 2024. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. arXiv preprint arXiv:2412.03304.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, and 1 others. 2024a. Ethiollm: Multilingual large language models for ethiopian languages with task evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and 1 others. 2024b. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025a. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025b. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Wang Yutong, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, Anar Rzayev, Anirban Das, Ashmari Pramodya, Aulia Adila, Bryan Wilie, Candy Olivia Mawalim, Cheng Ching Lam, Daud Abolade, Emmanuele Chersoni, and 32 others. 2025. WorldCuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 3242–3264, Albuquerque, New Mexico. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

## A Catégories d'images

## A) Répartition par langue des catégories

p14-01.png

Figure 8 : Distribution des catégories par langue.

## B) Distribution des catégories d'images

p15-01.png

Figure 9 : Répartition des 6 principales catégories d'images

## B Prompt

Pour chaque format QA, nous utilisons les mêmes modèles de prompt afin de garantir la cohérence entre les modèles et les langues. Nous avons évalué les modèles sous deux conditions distinctes pour évaluer l'impact de l'ancrage visuel et contextuel:

Image-grounded: [Image] Question: {q} Options: {opts}

Image + Location: [Image] Location: {country}. Question: {q} Options: {opts}

Les figures 10 et 11 montrent les invites sensibles au lieu que nous avons utilisées dans les deux configurations pour les modalités audio et texte.

## Invites de texte

p16-01.png

Figure 10 : Invites textuelles sensibles à la localisation.

## Invites sonores

p16-patch01.png

Figure 11 : Invites audio sensibles à la localisation.

## C Résultats des expériences supplémentaires

## C.1 QA basée sur le texte

Dans cette section, nous présentons des résultats détaillés pour les invites sensibles au lieu et Image uniquement, ainsi que des résultats par pays et par langue.

p17-01.png

Tableau 5 : Invite de texte - Sensible à l'emplacement/à la langue – Anglais

p17-02.png

Tableau 6 : Invite de texte - Sensible au lieu/langue – native

p18-01.png

Tableau 7 : Invite - Image uniquement – Anglais (basé sur le texte)

p18-02.png

Tableau 8: Image seulement-native (texte)

p18-03.png

Tableau 9 : Sensible au lieu/Langue - Anglais (VQA à Réponse Ouverte - Basé sur le Texte)

p19-01.png

Tableau 10 : Localisation/langue sensible-native (VQA ouverte - basée sur le texte)

p19-02.png

Tableau 11 : Image uniquement-anglais (VQA à réponse ouverte - basé sur le texte)

p19-03.png

Tableau 12: Image seulement-native (VQA ouverte-texte)

p20-01.png

Tableau 13 : Audio-Loc-Lang sensible(MC-VQA)

p20-02.png

Tableau 14 : MC-VQA Audio - Image uniquement

p20-03.png

Tableau 15 : Questions ouvertes audio pour l'anglais (Loc-Lang Aware)

p21-01.png

Tableau 16 : Questions audio ouvertes pour l'audio natif (Loc-Lang Aware)

p21-02.png

Tableau 17 : VQA audio ouverte pour l'anglais (Image uniquement audio)

p22-01.png

Tableau 18 : Questions ouvertes audio pour Native (Image seulement Audio)

## D Accord inter-évaluateurs par langue

p23-01.png

Tableau 19 : Accord inter-évaluateurs moyen par langue (LLM-as-a-Judge vs évaluateur humain) pour l’anglais et la langue maternelle sur un sous-ensemble aléatoire de 50 échantillons.

## E Statistiques de corrélation

p23-02.png

Tableau 20: Statistiques de corrélation des expériences contrôlées pour le texte

## F Guide d'annotation

## Lignes directrices pour les annotateurs

Ce qui suit montre les exigences détaillées et les règles pour la création d'ensembles de données lors de l'annotation de l'ensemble de données.

## Sélection de l'image:

Recueillez des images qui représentent les divers aspects culturels et le contexte culturel spécifique de votre pays. L'image doit tomber dans l'une des catégories ci-dessous. Choisissez l'une des catégories les plus pertinentes (nous y reviendrons plus tard) :

p24-patch01.png

Les images doivent être pertinentes pour votre culture ou votre pays.

Assurez-vous que les images sont pertinentes par rapport aux questions posées. En d'autres termes, l'image est nécessaire pour répondre à la question.

Si l'image contient le texte de la réponse, vous pouvez flouter / recadrer l'image afin qu'elle ne contienne pas la réponse.

Source de l'image:

Photo personnelle (fortement préférable). Demandez à votre famille ou à vos amis de faire don de leurs photos, si possible.

Nous acceptons également des images externes provenant de:

Flickr : https://www.flickr.com/explore (veuillez vous assurer que la licence associée à l'image est Creative Commons), cela peut être sélectionné en haut à gauche de Flickr ("Any License").

Wikimedia Commons: https://commons.wikimedia.org/wiki/Main_Page (ici vous n'avez pas besoin de sélectionner une licence pour les images),

Unsplash : https://unsplash.com/ (veuillez d'abord rechercher l'image et sélectionner la licence : Free). Plus de détails (Tutoriel) à la fin de ce document.

## G Guide d'annotation

Dollar Street: https://www.gapminder.org/dollar-street (ici vous n'avez pas besoin de sélectionner une licence pour les images). Cette page Web ne contient des images que de certains pays; veuillez vous assurer de sélectionner votre pays pour trouver des images le cas échéant.

Des instructions plus détaillées pour chaque page web sont présentées à la fin de ce document.

Si vous utilisez une image externe, vous devrez mettre l'URL de l'image originale.

L'image doit être de qualité raisonnable (non pixelisée ou floue) et compréhensible. Vous pouvez télécharger des images de n'importe quel ratio tant qu'elles ne sont pas trop hautes ou larges (par exemple : ne soumettez pas de photos panoramiques).

Ne pas montrer d'informations personnellement identifiables (PII) telles que les visages, les plaques de voiture, les adresses de maison. Les visages de personnages publics ou de personnages fictifs sont ok. Assurez-vous également de brouiller le texte dans l'image qui laissera échapper la réponse. "PicdeFacer" peut être utilisé pour flouter : https://picdefacer.com/en/. Un tutoriel sur l'utilisation de PicdeFacer est présenté à la fin de ce document.

## Création de Questions et Réponses :

Après avoir trouvé l'image, vous devez formuler 1-3 questions + réponses à partir de cette image. Plus précisément:

La question ne doit pouvoir être répondue qu'en regardant l'image.

Assurez-vous que les questions soient culturellement pertinentes et spécifiques au contenu de l'image.

Fournissez des réponses qui sont concises, précises, et directement liées à la question.

Vous devez également fournir une option correcte et trois autres options incorrectes (distracteurs). Pour les distracteurs, choisissez des options pertinentes, pas des réponses évidemment fausses.

La question doit avoir une réponse même sans questions à choix multiples. Exemple de question invalide : ("Quelle chanson n'est pas interprétée par cet artiste" - sans réponse possible si vous ne connaissez pas les choix)

Assurez-vous que les questions sont rédigées de manière fluide dans la langue locale et en anglais. Utilisez un vérificateur de grammaire si nécessaire, c'est-à-dire si vous ne parlez pas couramment l'anglais.

Soyez conscient des sensibilités culturelles et évitez de stéréotyper ou de déformer les aspects culturels.

Niveaux de complexité : Incluez une variété de types de questions :

Questions de raisonnement multi-hop

Questions de comptage ou d'estimation

Questions nécessitant une connaissance du bon sens local

## H Guide d'annotation

Questions d'inférence culturelle

Assurez-vous qu'il y a des variations dans votre question. Créez des questions complexes (par exemple, des questions nécessitant un raisonnement multi-hop, un dénombrement, des références, ou des questions qui exigent des connaissances de bon sens locales) plutôt que de poser des questions d'identité (par exemple, "Qu'est-ce que c'est ?" ou "Où est-ce ?").

## Types de complexité des questions

Lors de la formulation de questions, incluez les complexités suivantes

Superlatif (par exemple, Q: Qui était le plus jeune parmi eux? A: Cyril Ramaphosa, B:--- )

Multi-hop (par exemple, Q: Quel est le nom de la marque que la personne sur la photo dirige en tant que PDG? A: Nando's B: Shoprite C: Woolworths D: Checkers )

p26-01.png

p26-02.png

## I Guide d'annotation

par exemple, Q : Où est née la personne sur la photo ? A : Ruanda-Urundi, B…..)

p27-01.png

Intersection (par exemple, quel plat national est souvent préparé avec les ingrédients ci-dessus dans _____

p27-02.png

## Exigences en matière d'enregistrement audio

## Spécifications d'enregistrement

Format : MP3 ou WAV (MP3 préféré pour la taille du fichier)

Environnement : Enregistrez dans un espace calme avec un bruit de fond minimal

## Quoi enregistrer

Pour chaque paire question-réponse, enregistrez :

1. Question en langue maternelle

2. Question en anglais

3. Options en langue maternelle

4. Options en anglais

## Lignes directrices d'enregistrement

Style d'élocution :

## Guide d'annotation

Parlez clairement et à un rythme naturel

Utilisez la prononciation standard pour votre langue/dialecte

Évitez un discours précipité ou trop lent

Cohérence : Maintenez un volume et un ton cohérents entre les enregistrements

Prises multiples : Enregistrez plusieurs prises et sélectionnez la version la plus claire

Locuteurs natifs seulement : Les questions doivent être enregistrées par des locuteurs natifs de la langue

## Définition de la catégorie

Lorsque vous sélectionnez une catégorie, choisissez l'une des plus pertinentes. Veuillez suivre les directives :

Véhicules et transports : Transports publics locaux, véhicules locaux.

Objets, matériaux, vêtements : Questions sur les vêtements locaux/traditionnels. Outils ou éléments uniques/locaux.

Cuisine et Nourriture : Plats locaux et nourriture/boisson. Cette catégorie inclut les fruits indigènes dans le contexte de l'image si ce fruit est servi comme aliment/boisson.

Géographie, bâtiments, points de repère : Points de repère populaires/communs, architecture/bâtiments locaux. Les monuments locaux.

Plantes et animaux : Plantes et animaux communément trouvés dans la région.

Marques, produits et entreprises: Questions sur la compréhension des marques ou des entreprises locales mais populaires. Même si la marque concerne la nourriture/le transport, si le principal sujet de la question est la reconnaissance de la marque elle-même, alors elle devrait être dans cette catégorie.

Sports et loisirs: Sports locaux et activités amusantes. Se concentre sur l'activité elle-même plutôt que sur l'emplacement (dans ce cas, il va à la catégorie «point de repère»).

Tradition, Art, Histoire : Cérémonies/festivals/événements locaux, danse/musique locale, folklores. Artefacts historiques.

Personnes & Vie Quotidienne : Se concentre sur les personnes elles-mêmes : c'est-à-dire les habitudes/coutumes courantes, les occupations et emplois courants, les activités religieuses routinières, les activités/routines quotidiennes.

Personnalités publiques et culture populaire : Questions sur la compréhension des personnalités publiques courantes (p. ex., politiciens, artistes, musiciens, etc.). Culture populaire commune telle que les films et les jeux.

Si la catégorie est encore ambiguë pour vous, choisissez celle que vous pensez être la plus appropriée.

## K Démographie des annotateurs

p29-01.png

Tableau 21 : Démographie des annotateurs

## Lignes directrices relatives à l'examen

## Lignes directrices pour l'examen des ensembles de données Afri-MC-VQA

## Aperçu

Ce document fournit des lignes directrices complètes pour les évaluateurs afin d’assurer le contrôle de la qualité et la cohérence dans toutes les soumissions pour l’ensemble de données Afri-MC-VQA. Les évaluateurs doivent évaluer soigneusement chaque soumission en fonction de ces critères afin d’assurer l’intégrité de l’ensemble de données.

## 1. Critères d'examen des images

## 1.1 Confidentialité et anonymisation

Toutes les images doivent protéger la vie privée

Visages : Tous les visages d'individus privés doivent être flous (les personnalités publiques sont exemptées)

Information personnelle : Doit être complètement masquée :

Numéros d'immatriculation des véhicules

Numéros de téléphone

Adresses de domicile

Documents d'identification personnels

Informations de carte de crédit

Vérification : utilisez le zoom d'image pour vérifier tout PII oublié

## 1.2 Pertinence culturelle

L'image doit représenter clairement les aspects de la culture locale

Doit être significative pour le pays/la région spécifique

Doit s’aligner sur l’une des catégories culturelles désignées

Rejeter les images génériques qui pourraient provenir de n'importe où

## 1.3 Unicité de l'image

Vérifier les images dupliquées dans le même lot

Vérification par rapport aux soumissions existantes pour éviter les répétitions

Des scènes similaires sous différents angles sont acceptables si elles permettent de poser différentes questions

Signaler des photos de stock ou du contenu trop générique

## 2. Normes de qualité des questions

## 2.1 Qualité linguistique

## M Lignes directrices pour l'examen

Version anglaise

Doit être grammaticalement correcte

Phrase naturelle (pas de traductions maladroites)

Claire et sans ambiguïté

Version en langue maternelle :

Fluide et naturelle dans la langue locale

Registre et ton appropriés

Correction de l'orthographe et des signes diacritiques

## 2.2 Exactitude de la traduction

Équivalence sémantique : Les deux versions doivent transmettre un sens identique

Pas mot à mot : Les traductions doivent être idiomatiques, pas littérales

Adaptation culturelle : Acceptable pour adapter le phrasé au contexte culturel tout en conservant le sens

## 2.3 Indépendance des questions

Autonome : La question doit avoir une réponse à partir de l'image seule

Aucune dépendance d'option: Supprimer les questions comme "Lequel de ceux-ci n'est PAS..." qui nécessitent de voir les options

Réponse claire et unique : Une seule option devrait être incontestablement correcte

Test : couvrez les options - la question peut-elle encore avoir une réponse ?

## 2.4 Clarité et Spécificité

Aucune imprécision : Les questions doivent être précises

Spécification de l'objet : Lorsque plusieurs objets sont présents, indiquez clairement lequel

## 2.5 Mise en forme

Pas de numérotation : Les questions ne doivent pas commencer par "1.", "Q:", etc.

Ponctuation appropriée : Terminez par un point d'interrogation

Majuscules : Suivez les règles standard pour les deux langues

## 3. Examen des options à choix multiples

## 3.1 Vérification de la plausibilité

Toutes les options sont crédibles : Une personne qui ne connaît pas la culture devrait trouver toutes les options possibles

Pas d'éliminations évidentes: évitez les options qui sont clairement mauvaises

## N Lignes directrices pour l'examen

Contexte approprié : toutes les options doivent correspondre au contexte de la question

## 3.2 Cohérence du format

Structure uniforme : Toutes les options doivent avoir une longueur et un niveau de détail similaires

Grammaire parallèle : même structure grammaticale entre les options

## 3.3 Types de réponses interdites

Ne jamais accepter :

« Aucune des précédentes »

"Pas de réponse"

"Rien"

"Tout ce qui précède"

"Non applicable"

## 3.4 Exigences en matière d'objectivité

Pas d'adjectifs subjectifs : éviter beau, laid, joli, mauvais, etc.

Descriptions factuelles seulement : Concentrez-vous sur les caractéristiques observables

## 4. Exigences en matière de révision audio

## 4.1 Exactitude des transcriptions

L'audio doit correspondre au texte EXACTEMENT

Mot-à-Mot : Aucune déviation, ajout ou omission

Prononciation: claire et précise pour la langue

Méthode de vérification : Suivez le texte tout en écoutant

## 4.2 Structure audio

Format de la question : Lecture naturelle avec une intonation appropriée

Espacement des options : brève pause (0,5-1 seconde) entre chaque option

Position de la réponse : La bonne réponse doit TOUJOURS être la première option énoncée

## 4.3 Qualité audio

Clarté: Pas de bruit de fond ou de distorsion

Volume : Constant tout au long de l'enregistrement

Vitesse : rythme de parole naturel (ni précipité ni trop lent)

Complet: Question complète et toutes les options incluses

## O Lignes directrices pour l'examen

## 5. Points d'examen critiques

## 5.1 Alignement question-option

Vérifiez : Assurez-vous que le type de question correspond au format des options

Problème fréquent : Question Oui/Non avec options descriptives

Vérifiez : la grammaire de la question est alignée avec la grammaire de l'option

## 5.2 Sensibilité culturelle

Pas de stéréotypes : Éviter de renforcer les stéréotypes culturels négatifs

Représentation respectueuse : Assurer une représentation digne des éléments culturels

Vue équilibrée: Inclure à la fois les aspects traditionnels et modernes

## 5.3 Contrôle de la qualité linguistique

Orthographe : Vérifiez soigneusement les deux langues

Grammaire: Assurer une bonne structure de phrase

Ponctuation : Utilisation cohérente et correcte

Diacritiques : vérifier les marques correctes pour les langues qui les requièrent

## 5.4 Diversité du contenu

Évitez les répétitions: des questions similaires sur différentes images

Complexité variée : mélange de questions simples et complexes

Différents types de questions : Pas uniquement des questions « Qu'est-ce que... »

Répartition des sujets : Équilibrée entre les catégories culturelles

## 5.5 Complexité des questions

Évitez les questions triviales:

Exiger des connaissances culturelles : Les questions doivent tester la compréhension, pas seulement l'observation

Valeur informative : Chaque question devrait enseigner quelque chose sur la culture

## P Exemples

Tableau 22 : Exemples du benchmark Afri-MCVQA

p34-01.png
