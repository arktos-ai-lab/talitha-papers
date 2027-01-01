> Machine translation (fr) of "McGill-NLP at SemEval-2025 Task 11: Bridging the Gap in Text-Based Emotion Detection" by Vivek Verma, David Ifeoluwa Adelani, https://aclanthology.org/2025.semeval-1.235/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## McGill-NLP à SemEval-2025 Tâche 11: Combler l'écart dans la détection des émotions basées sur le texte

Vivek Verma, David Ifeoluwa Adelani

**Affiliations**  
Vivek Verma1,2*, David Ifeoluwa Adelani2,3,4  
1Université de Montréal, 2Mila - Quebec AI Institute,  
3McGill University 4Canada CIFAR AI Chair  


## Résumé

Dans cet article, nous présentons les résultats de notre tâche partagée sur la détection des émotions SemEval-2025, piste A, qui se concentre sur la détection d'émotions multi-étiquettes. Notre approche d'équipe exploite l'utilisation de prompts avec GPT-4o, l'ajustement fin de l'encodeur NLLB-LLM2Vec, et un ensemble de ces deux approches pour résoudre la piste A. Notre méthode d'ensemble surpasse la méthode de référence qui a ajusté finement l'encodeur RemBERT dans 24 des 28 langues. De plus, nos résultats montrent que la performance moyenne est bien plus faible pour les langues sous-dotées des familles afro-asiatique, nigéro-congolaise et austronésienne, avec des scores de performance à 50 points F1 et en dessous. Notre approche simple a été classée deuxième pour le kinyarwanda, et dans le top-5 pour l'afrikaans, l'arabe algérien, le pidgin nigérian, le soundanais et le swahili, dans la piste A de la tâche partagée sur la détection des émotions.

## 1 Introduction

La détection des émotions est la tâche d'identifier et de catégoriser les émotions exprimées dans les données textuelles (Acheampong et al., 2020). Étant donné un morceau de texte, tel qu'une phrase, un document, une phrase ou un résumé, l'objectif pourrait être de déterminer l'émotion sous-jacente transmise par le locuteur ou celle invoquée chez l'auditeur. Les émotions jouent un rôle essentiel dans l’interaction humaine et les relations interpersonnelles (Ekman, 1999). Dans la parole réelle, les locuteurs donnent souvent de nombreux indices non verbaux tels que des expressions faciales ou des gestes de la main pour transmettre leurs émotions. Même alors, les émotions du locuteur peuvent être difficiles à détecter et ce problème devient encore plus difficile pour le texte en raison des indices subtils, du manque d’émoticônes, de sarcasme ou de satire, ou de la complexité et de l’ambiguïté du langage (Kratzwald et al., 2018; Chatterjee et al., 2019).

Les gens utilisent du texte sur les médias sociaux tels que reddit et il y a une croissance du dialogue textuel avec une importance croissante de ces plateformes (Chatterjee et al., 2019). La plupart des interactions humain-LLM se font par texte, et la détection des émotions dans le texte est donc importante pour que les modèles de TAL répondent de manière appropriée. Nandwani et Verma (2021) décrivent une grande variété de cas pour les entreprises, le secteur de la santé, le secteur de l'éducation, etc. qui ont besoin d'une détection précise des émotions.

Une large gamme d'approches a été testée pour résoudre la détection des émotions. Acheampong et coll. (2020) fournissent une liste des approches de pointe de 2015 à 2020, y compris les approches fondées sur des règles, les approches fondées sur l’apprentissage automatique et les approches hybrides qui combinent les deux. Dans SemEval2018 (Mohammad et al., 2018), Alhuzali et Ananiadou (2021) utilisent BERT (Devlin et al., 2019) pour apprendre des représentations contextuelles de mots et les combinent avec une couche linéaire pour obtenir un score unique pour chaque token afin de résoudre la détection d'émotions multi-étiquettes en anglais, arabe et espagnol. Pour la même tâche, Huang et al. (2021) utilisent des LSTMs bidirectionnels comme encodeurs et décodeurs. Das et al. (2021) expérimentent avec diverses architectures basées sur l'apprentissage automatique, l'apprentissage profond et les transformeurs et obtiennent les meilleures performances de XLM-R (Conneau et al., 2020) pour la classification des émotions sur du texte bengali. Plaza-del Arco et al. (2022) explorent la classification des émotions dans un cadre d'apprentissage zero-shot avec l'inférence en langage naturel (NLI). Plus récemment, les LLM sont utilisés pour toutes sortes de tâches de TALN et à la tâche 3 de SemEval-2024 (Wang et al., 2024), un tiers des équipes ont utilisé des LLM. L’équipe petkatz (Kazakov et al., 2024), qui s’est classée deuxième, a affiné le GPT-3.5 pour la classification des émotions.

Notre équipe a utilisé une combinaison de GPT-4o (OpenAI, 2024) étant donné le succès de GPT-4 (OpenAI et al., 2024), et NLLB-LLM2Vec (Schmidt et al., 2024) qui intègre des encodeurs de traduction automatique (TA) dans des modèles de base LLM. Les MT-LLMs préservent l'alignement de la représentation multilingue de l'encodeur MT, permettant aux langues à faibles ressources d'exploiter les connaissances des LLMs centrés sur l'anglais. Pour GPT-4o, nous utilisons la technique d'invites few-shot (Brown et al., 2020) et avec NLLB-LLM2Vec, nous effectuons le réglage fin des adaptateurs LoRA pour chaque langue avec l'ensemble d'entraînement et de développement des données fournies.

## 2 Description de la tâche

La tâche (Muhammad et al., 2025b) se concentre sur l'identification et la quantification de l'émotion perçue du locuteur à partir d'une phrase donnée ou d'un court extrait de texte. Cela signifie déterminer l'émotion que le locuteur semble exprimer, plutôt que les émotions suscitées chez l'auditeur, ou chez toute autre personne mentionnée dans le texte, ou l'émotion réelle du locuteur.

Les émotions examinées pour cette tâche proviennent des six émotions de base d'Ekman (Ekman, 1992) - la joie, la tristesse, la peur, la colère, la surprise ou le dégoût. La définition de ces émotions est fournie dans Muhammad et al. (2025a), que nous présentons ici:

Joie : « Expressions de bonheur, de plaisir ou de contentement. »

Tristesse : « Expressions de malheur, de chagrin ou de déception. »

Peur : "Expressions d'anxiété, d'appréhension ou de crainte."

Colère: "Expressions de frustration, d'irritation ou de rage."

Surprise: "Expressions d'étonnement ou d'événements inattendus."

Dégoût : "Une réaction à quelque chose d'offensant ou de désagréable."

Les tâches partagées ont trois pistes de problèmes - la piste A, la piste B et la piste C. La piste A est pour la détection d'émotions multi-étiquettes où, avec un morceau de texte, nous évaluons la présence de chacune des six émotions décrites ci-dessus et donnons une classification binaire de 0 ou 1 pour chacune d'elles. La piste B est pour la détection de l'intensité des émotions où chacune des émotions peut avoir des valeurs ordinales de 0 à 3. 0 signifiant aucune émotion, 1 pour un faible degré d'émotion, 2 pour un degré modéré d'émotion, et 3 pour un degré élevé d'émotion. La piste C concerne la détection interlingue des émotions où, à partir de données d'entraînement étiquetées dans une langue, des prédictions doivent être faites pour des instances de texte dans une autre langue. Certaines langues dans les 3 tâches incluent cinq émotions, à l'exclusion de l'émotion dégoût.

Nous nous concentrons sur une seule piste, donc notre soumission est seulement pour la piste A qui avait 28 langues dans le jeu de données (Muhammad et al., 2025a; Belay et al., 2025) : afrikaans (afr), arabe algérien (arq), amharique (amh), portugais (brésilien) (ptbr), chinois mandarin (chn), emakhuwa (vmw), anglais (eng), allemand (deu), haoussa (hau), hindi (hin), igbo (ibo), kinyarwanda (kin), espagnol (Amérique latine) (esp), marathi (mar), arabe marocain (ary), portugais (mozambicain) (pt-MZ), pidgin nigérian (pcm), oromo (orm), roumain (ron), russe (rus), somali (som), sundanais (sun), swahili (swa), suédois (swe), tatar (tat), tigrinya (tir), ukrainien (ukr), yoruba (yor).

## 3 Aperçu du système

Notre système pour résoudre la piste A se compose de GPT-4o, NLLB-LLM2Vec et une méthode d'ensemble pour combiner les meilleurs résultats des deux. Nous décrivons chacun de ces éléments ci-dessous :

## 3.1 Interrogation de GPT-4o par invites dans un cadre few-shot

Nous sollicitons GPT-4o via l'API. Pour chaque langue, l'invite comporte une partie de contexte statique composée de la description de la tâche, de l'ordre des émotions et des 50 premiers exemples de l'ensemble d'entraînement. Une requête dynamique est ajoutée au contexte statique pour chaque entrée de l'ensemble de test, nécessitant un appel API pour chaque entrée.

L'ensemble DEV est utilisé heuristiquement, avant l'exécution sur l'ensemble de test, pour essayer différentes invites et structures d'invite, et en choisir une qui donne le meilleur score F1. Pour toutes les langues, nous avons gardé l'invite en anglais et n'utilisons que des exemples et des cas de test dans la langue cible. Nous nous en tenons à la rédaction des invites en anglais puisque des travaux antérieurs suggèrent déjà que la rédaction des invites en anglais fonctionne mieux en moyenne (Lin et al., 2021).

## 3.2 NLLB - LLM2Vec

NLLB-LLM2Vec a été développé pour combiner les excellentes représentations multilingues des modèles de TA avec les LLM qui excellent en compréhension de l'anglais, en raison de leur entraînement de modélisation linguistique sur de grands corpus. Il fusionne l'encodeur TA du modèle NLLB à 600 millions de paramètres (Team et al., 2022) et la variante Llama 3-8B (Meta AI, 2024) qui a subi le « processus LLM2Vec » (BehnamGhader et al., 2024)

Nous affinons les adaptateurs LoRA pour chaque langue. Nous entraînons avec un rang r=16, alpha α=32, et utilisons une quantification de style QLoRA en 4 bits (Dettmers et al., 2023). Nous utilisons un taux de décroissance des poids de 0.01, une taille de lot par appareil de 4, et entraînons pendant 2 époques. Nous utilisons l'ensemble d'entraînement et l'ensemble de développement fournis entièrement comme ensembles d'entraînement et de validation. Après réglage fin, nous recherchons un seuil entre 0,3 et 0,7 par incréments de 0,05 pour la classification afin de maximiser le score f1 sur l'ensemble de validation. Nous générons ensuite des prédictions sur l'ensemble de tests à partir d'un modèle affiné. L'ajustement fin a été effectué sur un seul GPU Nvidia V100 32GB.

p03-01.png

Tableau 1 : Résultat sur l'ensemble de test pour GPT-4o (few-shot), NLLB-LLM2Vec et l'Ensemble de ces deux (soumission classée), ainsi que le score RemBERT de référence. Les cas où notre méthode Ensemble fait mieux que RemBERT de référence sont marqués en gras. La macro F1 moyenne sur toutes les langues pour chaque système est indiquée dans la dernière ligne.

## 3.3 Ensemble de GPT-4o et NLLB-LLM2Vec

Pour notre soumission finale, nous utilisons les meilleurs résultats des deux systèmes au niveau de chaque émotion. Cela signifie qu'une soumission pour une seule langue pourrait avoir quelques émotions de GPT-4o et quelques autres de NLLB-LLM2Vec en fonction de celui des deux qui a mieux performé pour chaque émotion. Idéalement, cela devrait être fait en regardant ces résultats sur l'ensemble de validation et pré-décidé, au lieu de regarder les résultats de l'ensemble de test et de choisir le meilleur.

## 4 Résultats et discussion

Les résultats des deux approches, ainsi que l'ensemble qui constitue notre soumission finale classée, sont présentés dans le Tableau 1. La performance varie de 0,1256 macro F1 pour l'emakhuwa (vmw), la valeur la plus faible, à 0,8802 pour le hindi (hin), la valeur la plus élevée. Nous avons calculé les résultats pour les 28 langues. En comparant nos résultats aux autres équipes, sur 12 langues sur 28, notre équipe est dans le top 10 des classements pour cette langue. Notre méthode d'ensemble performe mieux que la référence RemBERT (Chung et al., 2021) fournie par les organisateurs de la tâche (Muhammad et al., 2025a) sur 24 langues parmi les 28.

p03-02.png

Tableau 2 : Score F1 macro moyen de la soumission classée, regroupé par famille de langues.

Le score F1 moyen par famille de langues (Muhammad et al., 2025a; Belay et al., 2025) est présenté dans le Tableau 2. Nous voyons que les langues turciques et indo-européennes ont les scores les plus élevés tandis que les langues austronésiennes et nigéro-congolaises ont les scores les plus bas. Le few-shot prompting sur GPT-4o fonctionne mieux que NLLB-LLM2Vec pour la plupart des langues des familles indo-européenne, nigéro-congolaises, turciques et austronésiennes, tandis que NLLB-LLM2Vec fonctionne mieux pour les langues des familles créoles et sino-tibétaines et la moitié des langues de la famille afro-asiatique.

Il y a quelques choses que nous aurions pu faire pour rechercher de meilleures performances. Nous avons les mêmes paramètres d'entraînement pour NLLB-LLM2Vec pour chaque langue et nous aurions peut-être pu bénéficier de l'ajustement des paramètres au niveau de la langue. Nous aurions également pu augmenter le nombre d'époques d'entraînement pour de meilleures performances.

## 4.1 Expérimentations après la date limite du concours

Compte tenu de nos lacunes dans l'ajustement fin de notre NLLB-LLM2Vec, nous évaluons les langues de manière plus granulaire pour améliorer les performances. Nous introduisons un lora dropout de 0,05 dans les paramètres LoRA, nous entraînons pendant 5 époques au lieu de 2 et choisissons l'époque qui maximise le score F1 sur l'ensemble de développement. À chaque époque, nous générons des probabilités de classification pour chaque émotion dans l'ensemble de développement. Pour convertir les probabilités en classification, nous avons besoin d'un seuil de coupure, et nous choisissons d'avoir un seuil différent pour chaque émotion. Nous faisons cela en balayant les valeurs de seuil dans la plage [0,05, 0,7], par incréments de 0,05, et en sélectionnant celle qui maximise le score F1 macro sur l'ensemble de développement. Nous utilisons la prédiction de l'ensemble de test de l'époque avec le meilleur score F1 sur l'ensemble de développement.

p04-01.png

Tableau 3 : Résultats sur l'ensemble de test pour NLLB-LLM2Vec (Ajusté) avec une meilleure optimisation des hyperparamètres (après la date limite de la compétition) comparée à celle des résultats de la soumission classée avant la date limite de la compétition. Nous observons un gain de performance significatif sur l'ensemble de test par rapport à notre précédente itération pour NLLB-LLM2Vec, avec une moyenne macro F1 augmentant de 49,6 à 55,8. Cette amélioration dépasse la moyenne macro F1 de référence de 50,9. Les langues avec une amélioration significative due à l'optimisation des hyperparamètres sont marquées en gras.

Notre effort dédié aux langues améliore les performances de NLLB-LLM2Vec. Nous effectuons un réglage fin uniquement sur le jeu de développement sans regarder l'ensemble de test et n'évaluons l'ensemble de test qu'une seule fois à la fin. Les nouveaux scores sont présentés dans le tableau 3.

Nous voyons que le score macro F1 moyen a augmenté de 49,6 à 55,8, ce qui est légèrement inférieur à GPT-4o avec un score macro F1 moyen de 56,9. NLLB-LLM2Vec seul, sans aucune technique d'ensemble, fait mieux que le score de RemBERT de référence sur 19 langues sur 28 et sur la moyenne macro F1. Sur quelques langues, il fait mieux que la méthode Ensemble précédente, le saut le plus remarquable étant sur Emakhuwa (vmw) de 12,6 à 28,4. Cela aurait placé notre équipe à la deuxième place pour cette langue. Dans environ la moitié des langues, il y a un saut de plus de 5 points dans le score F1, soulignant l'importance d'un meilleur réglage des hyperparamètres.

## 5 Conclusion

Dans ce travail, nous présentons notre approche pour la piste A de la tâche 11 de SemEval-2025 pour la détection d'émotions multi-étiquettes dans le texte sur 28 langues. Nous expérimentons avec deux méthodes - le few-shot prompting avec GPT-4o et l'ajustement fin de NLLB-LLM2Vec avec des adaptateurs LoRA, et présentons un ensemble de ces deux pour nos meilleurs résultats. Notre modèle surpasse les résultats de référence dans la plupart des langues. Nous constatons également que les scores F1 moyens sont de 50 points F1 et moins pour les langues sous-dotées dans les familles afro-asiatique, nigéro-congolaise et austronésienne.

Nous présentons également des améliorations et une analyse des performances de NLLB-LLM2Vec pour cette tâche avec un meilleur réglage des hyperparamètres sur l'ensemble de développement. Cela permet à NLLB-LLM2Vec de battre les résultats de référence dans 19 langues, et ses performances se rapprochent des performances de GPT-4o sur le score moyen de macro F1 dans toutes les langues. Des travaux supplémentaires peuvent être réalisés pour améliorer la technique d'Ensemble afin qu'elle fonctionne plus fluidement et combiner les résultats de GPT-4o et de NLLB-LLM2Vec en fonction de l'ensemble de développement. Cela donnerait invariablement de meilleurs résultats que notre soumission classée.

## Notes

* Ce travail a été effectué pendant le stage à Mila.

1 Notre code sera disponible ici

## Références

Frank A. Acheampong, Wenyu Chen, and Henry Nunoo-Mensah. 2020. Text-based emotion detection: Advances, challenges, and opportunities. Engineering Reports, 2(e12189).

Hassan Alhuzali and Sophia Ananiadou. 2021. SpanEmo: Casting multi-label emotion classification as span-prediction. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1573–1584, Online. Association for Computational Linguistics.

Parishad BehnamGhader, Vaibhav Adlakha, Marius Mosbach, Dzmitry Bahdanau, Nicolas Chapados, and Siva Reddy. 2024. Llm2vec: Large language models are secretly powerful text encoders. Preprint, arXiv:2404.05961.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. CoRR, abs/2005.14165.

Ankush Chatterjee, Umang Gupta, Manoj Kumar Chinnakotla, Radhakrishnan Srikanth, Michel Galley, and Puneet Agrawal. 2019. Understanding emotions in text using deep learning and big data. Computers in Human Behavior, 93:309–317.

Hyung Won Chung, Thibault Fevry, Henry Tsai, Melvin Johnson, and Sebastian Ruder. 2021. Rethinking embedding coupling in pre-trained language models. In International Conference on Learning Representations.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Avishek Das, Omar Sharif, Mohammed Moshiul Hoque, and Iqbal H. Sarker. 2021. Emotion classification in a resource constrained language using transformer-based approach. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Student Research Workshop, pages 150–158, Online. Association for Computational Linguistics.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. QLoRA: Efficient fine-tuning of quantized LLMs. In Thirty-seventh Conference on Neural Information Processing Systems.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Paul Ekman. 1992. Are there basic emotions? Psychological Review, 99(3):550–553.

Paul Ekman. 1999. Basic emotions. In Tim Dalgleish and Mick J. Power, editors, Handbook of Cognition and Emotion, pages 45–60. John Wiley & Sons Ltd.

Chenyang Huang, Amine Trabelsi, Xuebin Qin, Nawshad Farruque, Lili Mou, and Osmar Zaïane. 2021. Seq2Emo: A sequence to multi-label emotion classification model. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4717–4724, Online. Association for Computational Linguistics.

Roman Kazakov, Kseniia Petukhova, and Ekaterina Kochmar. 2024. PetKaz at SemEval-2024 task 3: Advancing emotion classification with an LLM for emotion-cause pair extraction in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1127–1134, Mexico City, Mexico. Association for Computational Linguistics.

Bernhard Kratzwald, Suzana Ilić, Mathias Kraus, Stefan Feuerriegel, and Helmut Prendinger. 2018. Deep learning for affective computing: Text-based emotion recognition in decision support. Decision Support Systems, 115:24–35.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. 2021. Few-shot learning with multilingual language models. CoRR, abs/2112.10668.

Meta AI. 2024. Llama 3 model card.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 task 1: Affect in tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Pankaj Nandwani and Raksha Verma. 2021. A review on sentiment analysis and emotion detection from text. Social Network Analysis and Mining, 11(1):81.

OpenAI. 2024. Hello gpt-4o. Online. Accessed: 2025-02-25.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, Irwan Bello, Jake Berdine, Gabriel Bernadett-Shapiro, Christopher Berner, Lenny Bogdonoff, Oleg Boiko, Madelaine Boyd, Anna-Luisa Brakman, Greg Brockman, Tim Brooks, Miles Brundage, Kevin Button, Trevor Cai, Rosie Campbell, Andrew Cann, Brittany Carey, Chelsea Carlson, Rory Carmichael, Brooke Chan, Che Chang, Fotis Chantzis, Derek Chen, Sully Chen, Ruby Chen, Jason Chen, Mark Chen, Ben Chess, Chester Cho, Casey Chu, Hyung Won Chung, Dave Cummings, Jeremiah Currier, Yunxing Dai, Cory Decareaux, Thomas Degry, Noah Deutsch, Damien Deville, Arka Dhar, David Dohan, Steve Dowling, Sheila Dunning, Adrien Ecoffet, Atty Eleti, Tyna Eloundou, David Farhi, Liam Fedus, Niko Felix, Simón Posada Fishman, Juston Forte, Isabella Fulford, Leo Gao, Elie Georges, Christian Gibson, Vik Goel, Tarun Gogineni, Gabriel Goh, Rapha Gontijo-Lopes, Jonathan Gordon, Morgan Grafstein, Scott Gray, Ryan Greene, Joshua Gross, Shixiang Shane Gu, Yufei Guo, Chris Hallacy, Jesse Han, Jeff Harris, Yuchen He, Mike Heaton, Johannes Heidecke, Chris Hesse, Alan Hickey, Wade Hickey, Peter Hoeschele, Brandon Houghton, Kenny Hsu, Shengli Hu, Xin Hu, Joost Huizinga, Shantanu Jain, Shawn Jain, Joanne Jang, Angela Jiang, Roger Jiang, Haozhun Jin, Denny Jin, Shino Jomoto, Billie Jonn, Heewoo Jun, Tomer Kaftan, Łukasz Kaiser, Ali Kamali, Ingmar Kanitscheider, Nitish Shirish Keskar, Tabarak Khan, Logan Kilpatrick, Jong Wook Kim, Christina Kim, Yongjik Kim, Jan Hendrik Kirchner, Jamie Kiros, Matt Knight, Daniel Kokotajlo, Łukasz Kondraciuk, Andrew Kondrich, Aris Konstantinidis, Kyle Kosic, Gretchen Krueger, Vishal Kuo, Michael Lampe, Ikai Lan, Teddy Lee, Jan Leike, Jade Leung, Daniel Levy, Chak Ming Li, Rachel Lim, Molly Lin, Stephanie Lin, Mateusz Litwin, Theresa Lopez, Ryan Lowe, Patricia Lue, Anna Makanju, Kim Malfacini, Sam Manning, Todor Markov, Yaniv Markovski, Bianca Martin, Katie Mayer, Andrew Mayne, Bob McGrew, Scott Mayer McKinney, Christine McLeavey, Paul McMillan, Jake McNeil, David Medina, Aalok Mehta, Jacob Menick, Luke Metz, Andrey Mishchenko, Pamela Mishkin, Vinnie Monaco, Evan Morikawa, Daniel Mossing, Tong Mu, Mira Murati, Oleg Murk, David Mély, Ashvin Nair, Reiichiro Nakano, Rajeev Nayak, Arvind Neelakantan, Richard Ngo, Hyeonwoo Noh, Long Ouyang, Cullen O'Keefe, Jakub Pachocki, Alex Paino, Joe Palermo, Ashley Pantuliano, Giambattista Parascandolo, Joel Parish, Emy Parparita, Alex Passos, Mikhail Pavlov, Andrew Peng, Adam Perelman, Filipe de Avila Belbute Peres, Michael Petrov, Henrique Ponde de Oliveira Pinto, Michael, Pokorny, Michelle Pokrass, Vitchyr H. Pong, Tolly Powell, Alethea Power, Boris Power, Elizabeth Proehl, Raul Puri, Alec Radford, Jack Rae, Aditya Ramesh, Cameron Raymond, Francis Real, Kendra Rimbach, Carl Ross, Bob Rotsted, Henri Roussez, Nick Ryder, Mario Saltarelli, Ted Sanders, Shibani Santurkar, Girish Sastry, Heather Schmidt, David Schnurr, John Schulman, Daniel Selsam, Kyla Sheppard, Toki Sherbakov, Jessica Shieh, Sarah Shoker, Pranav Shyam, Szymon Sidor, Eric Sigler, Maddie Simens, Jordan Sitkin, Katarina Slama, Ian Sohl, Benjamin Sokolowsky, Yang Song, Natalie Staudacher, Felipe Petroski Such, Natalie Summers, Ilya Sutskever, Jie Tang, Nikolas Tezak, Madeleine B. Thompson, Phil Tillet, Amin Tootoonchian, Elizabeth Tseng, Preston Tuggle, Nick Turley, Jerry Tworek, Juan Felipe Cerón Uribe, Andrea Vallone, Arun Vijayvergiya, Chelsea Voss, Carroll Wainwright, Justin Jay Wang, Alvin Wang, Ben Wang, Jonathan Ward, Jason Wei, CJ Weinmann, Akila Welihinda, Peter Welinder, Jiayi Weng, Lilian Weng, Matt Wiethoff, Dave Willner, Clemens Winter, Samuel Wolrich, Hannah Wong, Lauren Workman, Sherwin Wu, Jeff Wu, Michael Wu, Kai Xiao, Tao Xu, Sarah Yoo, Kevin Yu, Qiming Yuan, Wojciech Zaremba, Rowan Zellers, Chong Zhang, Marvin Zhang, Shengjia Zhao, Tianhao Zheng, Juntang Zhuang, William Zhuk, and Barret Zoph. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Flor Miriam Plaza-del Arco, María-Teresa MartínValdivia, and Roman Klinger. 2022. Natural language inference prompts for zero-shot emotion classification in text across corpora. In Proceedings of the 29th International Conference on Computational Linguistics, pages 6805–6817, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Fabian David Schmidt, Philipp Borchert, Ivan Vulić, and Goran Glavaš. 2024. Self-distillation for model stacking unlocks cross-lingual nlu in 200+ languages. Preprint, arXiv:2406.12739.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Fanfan Wang, Heqing Ma, Rui Xia, Jianfei Yu, and Erik Cambria. 2024. SemEval-2024 task 3: Multimodal emotion cause analysis in conversations. In Proceedings of the 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 2039–2050, Mexico City, Mexico. Association for Computational Linguistics.
