> Machine translation (fr) of "Improving Question-Answering Capabilities in Large Language Models Using Retrieval Augmented Generation (RAG): A Case Study on Yoruba Culture and Language" by Adejumobi Joshua, https://openreview.net/forum?id=ZTt8f8ILOb, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## AMÉLIORER LES CAPACITÉS DE RÉPONSE AUX QUESTIONS DANS LES GRANDS MODÈLES DE LANGAGE EN UTILISANT LA GÉNÉRATION AUGMENTÉE PAR RÉCUPÉRATION (RAG) : UNE ÉTUDE DE CAS SUR LA CULTURE ET LA LANGUE YORUBA

Adejumobi Joshua

**Affiliations**  
Adejumobi Joshua∗  
Department of Computer Science  
Federal University of Agriculture Abeokuta  


## RÉSUMÉ

Cette étude aborde le phénomène d'hallucination dans les grands modèles de langage (LLM), en particulier dans GPT-3.5 turbo, lorsqu'ils sont chargés de traiter des requêtes en yoruba, une langue peu dotée. L'hallucination fait référence à la génération d'informations incorrectes, souvent due à la non-familiarité du modèle avec un contenu spécifique ou des langues non largement couvertes lors de sa phase de pré-entraînement. Nous proposons une méthodologie novatrice qui intègre des techniques de génération augmentée par récupération (RAG) pour atténuer ce problème. Notre méthode utilise un ensemble de données exclusif dérivé d'un blog centré sur le yoruba, couvrant un éventail de sujets allant des ressources d'apprentissage de la langue à son folklore. En intégrant ces données dans une base de données chroma open-source, nous améliorons la capacité de GPT-3.5 turbo à fournir des réponses qui sont non seulement linguistiquement et factuellement correctes, mais qui résonnent également avec les nuances culturelles du patrimoine yoruba. Cette amélioration marque une étape importante vers la création d'un chatbot visant à promouvoir et à diffuser les connaissances sur la culture et la langue yoruba.

## 1 INTRODUCTION

Aborder la question de l'hallucination est crucial dans le domaine de la réponse aux questions génératives (GQA), où l'objectif principal est de fournir aux utilisateurs des réponses précises et factuelles. La présence de contenu halluciné dans les réponses ne trompe pas seulement les utilisateurs, mais elle mine également gravement la fiabilité des systèmes GQA. (Ji et al., 2023). Pour atténuer ce problème, la recherche a introduit des innovations telles que le Knowledge-Enriched Answer Generator (KEAG) par (Bi et al., 2019), qui synthétise les réponses en tissant ensemble des faits provenant de multiples sources. De même, (Li et al., 2021) a développé le Rationale-Enriched Answer Generator (REAG), améliorant l'exactitude des réponses en incorporant l'extraction du raisonnement lors de la phase d'encodage, assurant ainsi que le décodeur fonde sa réponse à la fois sur le raisonnement extrait et l'entrée initiale. Malgré des avancées significatives, y compris les contributions de (Fan et al., 2019), (Krishna et al., 2021), (Nakano et al., 2021), et (Su et al., 2022), l'évaluation des systèmes GQA implique fréquemment un jugement humain pour déterminer la véracité des réponses, corrélant essentiellement l'exactitude factuelle avec une moindre propension à l'hallucination.

Cette recherche étudie spécifiquement le défi des hallucinations dans GPT-3.5 turbo lors de la réponse à des requêtes en yoruba, une langue à faibles ressources, en utilisant le cadre RAG introduit par (Lewis et al., 2020). Nous compilons un ensemble de données imprégné de l'essence culturelle Yoruba à partir d'un blog dédié et l'intégrons dans une base de données chroma, améliorant ainsi les performances de GPT-3.5 turbo pour produire des réponses factuellement correctes. Similaire au domaine plus large de GQA, cette étude utilise l'évaluation humaine pour mesurer la sortie du modèle, car la meilleure métrique automatique pour évaluer ce travail n'a pas été décidée, par exemple l'efficacité de RAGAs sur les données yoruba n'a pas été pleinement déterminée.

## 2 COLLECTE ET TRAITEMENT DES DONNÉES

L’ensemble de données pour cette étude a été collecté par un processus de web scraping à partir de https://www.theyorubablog.com/, en utilisant la bibliothèque Beautiful Soup en Python pour analyser le contenu HTML. Le site web est dédié à la préservation et à la promotion de la culture Yoruba, nous avons spécifiquement extrait du texte lié aux traditions culturelles, à l'apprentissage des bases de la langue, à la culture Yoruba, à la nourriture et aux noms. Après la collecte, les données brutes ont subi une série d'étapes de prétraitement pour garantir leur adéquation à l'analyse.

## 3 GÉNÉRATION À ENRICHISSEMENT CONTEXTUEL

## 3.1 SEGMENTATION ET EMBEDDING

Après avoir sauvegardé les données de blog Yoruba extraites dans un fichier texte, nous avons utilisé le diviseur de texte récursif de Langchain pour diviser le contenu du site en morceaux. Cela permet d'améliorer l'efficacité du traitement et de préparer les données pour le modèle à utiliser, car gpt 3.5 turbo a une longueur maximale de 4 096 tokens. La capacité du diviseur de texte récursif à maintenir le texte lié ensemble a également aidé à préserver la cohérence et la pertinence culturelle des informations. Pour gérer efficacement la langue Yoruba, nous avons utilisé le modèle Language-Agnostic BERT Sentence Embedding (LaBSE) de Google. Étant donné l'entraînement de LaBSE sur un ensemble diversifié de langues, y compris les langues peu dotées en ressources, il a aidé à créer des embeddings qui capturent les nuances sémantiques des phrases Yoruba. Les embeddings générés ont ensuite été stockés dans une base de données Chroma, offrant une solution de stockage structurée et efficace.

## 3.2 RÉCUPÉRATION ET GÉNÉRATION

Le mécanisme de récupération au sein d'une base de données Chroma repose sur la similarité des embeddings. Lorsqu’un utilisateur pose une requête, Chroma transforme cette requête en embedding en utilisant le même modèle ou framework spécifié pour les données stockées, dans notre cas LaBSE. La similarité cosinus entre l'embedding de la requête et les embeddings stockés dans la collection spécifiée est ensuite calculée. Le système récupère les entrées avec les scores de similarité les plus élevés, utilisant efficacement les embeddings comme un pont entre les données textuelles brutes ou non structurées et les besoins informationnels de l'utilisateur. Le module LangChain Retrieval QA a été utilisé pour la génération, ce module est un cadre avancé pour la construction de systèmes de réponse aux questions qui tirent parti des grands modèles de langage (LLM). Lors de la récupération de documents pertinents à partir de la base de données chroma, le contenu récupéré est soigneusement fusionné avec la requête initiale de l'utilisateur, créant ainsi une invite enrichie. Cette invite enrichie est ensuite introduite dans un LLM, tel que GPT-3.5 turbo d'OpenAI, qui synthétise habilement les informations intégrées pour formuler une réponse. Ce processus bénéficie du contexte détaillé fourni par les documents récupérés, ainsi que de la vaste connaissance pré-entraînée du modèle, pour générer une réponse nuancée et informée.

## 4 RÉSULTATS EXPÉRIMENTAUX, CONCLUSION ET TRAVAUX FUTURS

En intégrant le cadre RAG (Retrieval-Augmented Generation), la performance du GPT dans la réponse à certaines requêtes a montré une amélioration notable, telle qu'évaluée par les évaluateurs humains comparant les résultats du GPT avec et sans la mise en œuvre du RAG. Cette preuve soutient l'hypothèse que RAG peut en effet atténuer le problème de la production de contenu erroné ou non pertinent, en particulier dans les réponses aux requêtes sur des contenus spécifiques dans des langues peu dotées. Pour les efforts futurs, l'expansion de la base de données pour inclure les données audio du site est proposée pour enrichir davantage l'ensemble de données. De plus, la combinaison de RAG avec des techniques d'ajustement fin et l'utilisation d'une métrique automatique bien définie pour l'évaluation sont suggérées pour améliorer le processus d'évaluation et la performance globale du système.

## Notes

∗ Utilisez une note de bas de page pour fournir des informations supplémentaires sur l'auteur (page web, adresse alternative) — pas pour remercier les agences de financement. Les reconnaissances de financement se trouvent à la fin du document.

## RÉFÉRENCES

Bin Bi, Chen Wu, Ming Yan, Wei Wang, Jiangnan Xia, and Chenliang Li. Incorporating external knowledge into machine reading for generative question answering. arXiv preprint arXiv:1909.02745, 2019.

Angela Fan, Yacine Jernite, Ethan Perez, David Grangier, Jason Weston, and Michael Auli. Eli5: Long form question answering. arXiv preprint arXiv:1907.09190, 2019.

Ziwei Ji, Nayeon Lee, Rita Frieske, Tiezheng Yu, Dan Su, Yan Xu, Etsuko Ishii, Ye Jin Bang, Andrea Madotto, and Pascale Fung. Survey of hallucination in natural language generation. ACM Computing Surveys, 55(12):1–38, 2023.

Kalpesh Krishna, Aurko Roy, and Mohit Iyyer. Hurdles to progress in long-form question answering. arXiv preprint arXiv:2103.06332, 2021.

Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, et al. Retrieval-augmented generation for knowledge-intensive nlp tasks. Advances in Neural Information Processing Systems, 33: 9459–9474, 2020.

Chenliang Li, Bin Bi, Ming Yan, Wei Wang, and Songfang Huang. Addressing semantic drift in generative question answering with auxiliary extraction. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pp. 942–947, 2021.

Reiichiro Nakano, Jacob Hilton, Suchir Balaji, Jeff Wu, Long Ouyang, Christina Kim, Christopher Hesse, Shantanu Jain, Vineet Kosaraju, William Saunders, et al. Webgpt: Browser-assisted question-answering with human feedback. arXiv preprint arXiv:2112.09332, 2021.

Dan Su, Xiaoguang Li, Jindi Zhang, Lifeng Shang, Xin Jiang, Qun Liu, and Pascale Fung. Read before generate! faithful long form question answering with machine reading. arXiv preprint arXiv:2203.00343, 2022.

## A ANNEXE

Les images ci-dessous montrent certaines des requêtes posées au modèle, avec et sans RAG.

p03-01.png

Figure 1: Avec RAG

p03-02.png

Figure 2 : Sans RAG

p04-01.png

Figure 3: Avec RAG

p04-02.png

Figure 4 : Sans RAG
