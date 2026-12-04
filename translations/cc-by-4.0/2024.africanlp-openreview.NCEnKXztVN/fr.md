> Machine translation (fr) of "Contextual Evaluation of LLM's Performance on Primary Education Science Learning Contents in the Yoruba Language" by Olanrewaju Lawal, Olubayo Adekanmbi, Anthony Soronnadi, https://openreview.net/forum?id=NCEnKXztVN, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## ÉVALUATION CONTEXTUELLE DES PERFORMANCES DU GRAND MODÈLE DE LANGUE (LLM) SUR LE CONTENU D'APPRENTISSAGE SCIENTIFIQUE DE L'ÉDUCATION PRIMAIRE DANS LA LANGUE YORUBA

Olanrewaju Lawal, Olubayo Adekanmbi, Anthony Soronnadi

**Affiliations**  
Olanrewaju Lawal  
Research and Innovation  
Data Science Nigeria  
  
Olubayo Adekanmbi  
Research and Innovation  
Data Science Nigeria  
  
Anthony Soronnadi  
Research and Innovation  
Data Science Nigeria  


## RÉSUMÉ

À l'ère en rapide évolution de l'intelligence artificielle, les grands modèles de langage (LLMs) comme ChatGPT-3.5, Llama et PaLM 2 jouent un rôle pivot dans la transformation de l'éducation. Entraînés sur diverses données linguistiques avec un accent prédominant sur l'anglais, ces modèles présentent une compétence remarquable dans la compréhension et la génération de constructions complexes du langage humain, révolutionnant les applications éducatives. Ce potentiel a suscité des explorations visant à offrir des expériences éducatives personnalisées et enrichies, en simplifiant la conception pédagogique pour répondre aux besoins des élèves. Cependant, l'efficacité inclusive des LLM dans les langues à faibles ressources, comme le yoruba, pose des défis. Cette recherche évalue de manière critique la capacité des LLM, y compris ChatGPT-3.5, Gemini et PaLM 2, à comprendre et à générer un contenu d'éducation scientifique pertinent en Yoruba. L'étude, menée sur quatre tâches à l'aide d'un jeu de données scientifiques primaires développé manuellement en yoruba, révèle une sous-performance comparative dans diverses tâches de TAL, soulignant la nécessité de technologies spécifiques à la langue et au domaine, en particulier pour l'enseignement des sciences primaires dans les langues peu dotées.

## 1 INTRODUCTION

Le développement de grands modèles de langage, souvent appelés modèles de langage pré-entraînés, a révolutionné les domaines du TALN et de l’intelligence artificielle (IA). Cette avancée a notamment valorisé le domaine de l’éducation (Gamieldien et al., 2023).

Les LLM sont entraînés sur de vastes quantités de données générales. Cela a doté les LLM de solides capacités de génération et d'interprétation du langage naturel, ce qui a entraîné leur déploiement étendu dans le domaine du TALN, tel que décrit par Wu et al (2023). Le domaine du TALN a connu des avancées substantielles, notamment l'émergence des embeddings de mots, le développement du cadre seq2seq ou encodeur-décodeur Sutskever et al. (2014), et l'introduction de l'architecture Transformer Vaswani et al. (2017), qui sert d'élément fondamental pour les modèles de TALN contemporains comme BERT. Ces avancées ont fondamentalement transformé le paysage de l'éducation.

À l'ère de l'IA, le secteur de l'éducation a été confronté à plusieurs défis, tels que la diminution de l'engagement des élèves, des allocations inégales des ressources éducatives et des taux de décrochage élevés dus à une faible compréhension, en particulier dans les communautés rurales, selon Nita et al. (2021). Les méthodes de classe conventionnelles sont souvent insuffisantes pour répondre aux besoins uniques de divers groupes d'étudiants. Les grands modèles de langage, qui sont des outils puissants utilisés dans le traitement du langage naturel, promettent de transformer les approches éducatives traditionnelles. Les LLM peuvent faciliter des expériences d'apprentissage personnalisées et des systèmes de tutorat intelligents. De plus, l'ère du big data a conduit à l'accumulation d'une vaste gamme de données d'apprentissage dans le domaine de l'éducation Gan et al. (2023). Les LLM sont devenus indispensables pour offrir des expériences de tutorat personnalisées.

Les systèmes pilotés par l'IA évaluent rapidement la performance d'un élève et offrent des retours personnalisés, des conseils et des ressources éducatives optimalement alignés avec le style d'apprentissage et le parcours académique de cet individu, selon İlçin et al. (2018). Les grands modèles de langage sont entraînés sur des jeux de données étendus couvrant plusieurs langues et domaines, avec une attention particulière portée à l'anglais. Cette base d'entraînement large a conduit à leur application significative dans l'éducation et ils ont été largement utilisés dans la livraison de contenus d'apprentissage personnalisés en sciences primaires. Néanmoins, des préoccupations ont été soulevées quant à leur efficacité et leur compréhension conceptuelle des contenus d'apprentissage dans des langues sous-représentées dans les données d'entraînement, en particulier la langue yoruba, qui est la langue maternelle des élèves des communautés rurales de l'ouest du Nigeria. Cela est particulièrement pertinent à la lumière de recherches indiquant que l'apprentissage, en particulier dans l'enseignement des sciences primaires dans les communautés rurales, est plus efficace lorsqu'il est dispensé dans la langue maternelle de l'apprenant. Ethe et al. (2014). Des études récentes ont commencé à évaluer les capacités des LLM à traiter des données multilingues, en particulier dans les langues à faibles ressources. Par exemple, Lai et al. (2023) ont mené une évaluation complète de ChatGPT dans diverses tâches et langues de TALN et se sont concentrés sur les performances du LLM avec des langues moins représentées.Bang et al. (2023) ont examiné les capacités multilingues de ChatGPT dans des tâches comprenant l'identification de la langue, l'analyse des sentiments et la traduction automatique, bien que leur portée ait été limitée à quelques langues et à environ 50 échantillons par langue.Wang et al. (2023) ont exploré les capacités de ChatGPT en anglais, en chinois et en allemand, mais leur étude concernait principalement la correction des erreurs grammaticales et la synthèse interlinguistique, et se concentrait principalement sur les langues bien documentées.

Ojo & Ogueji (2023) ont tenté de combler le fossé dans la compréhension de la performance des LLM avec les langues africaines. Ils ont évalué les performances de deux grands modèles linguistiques commerciaux en utilisant la classification de texte et la traduction automatique dans les langues africaines. Leurs résultats indiquent que ces modèles sont moins efficaces avec les langues africaines, en particulier en traduction automatique. Cependant, il y a eu une exploration limitée de la façon dont les LLM comprennent et traitent le contenu éducatif primaire dans des langues comme le yoruba, malgré le rôle potentiel des LLM dans la transformation de l'éducation. Notre étude cherche à combler cette lacune en menant une évaluation détaillée des applications LLM en yoruba, en particulier pour l'enseignement primaire des sciences dans les zones rurales. Nous évaluerons la compréhension conceptuelle du LLM à l'aide de quatre tâches de TAL sur un jeu de données généré manuellement de contenu éducatif scientifique primaire yoruba. Notre travail examinera les tâches de Reconnaissance d'Entités Nommées (NER), de Parties du Discours (POS), de Question-Réponse et de Paraphrasage, qui n'ont pas été couvertes par les évaluations multilingues précédentes des LLMs. Pour améliorer la reproductibilité des évaluations et mieux refléter l'approche des utilisateurs généraux, nos travaux actuels se concentreront sur le cadre d'apprentissage zéro-shot pour ces LLM, ce qui signifie qu'aucun exemple fourni par l'homme ne sera présenté au modèle.

## 2 TRAVAUX CONNEXES

## 2.1 ANALYSE MULTILINGUE

Ojo & Ogueji (2023) ont mené une étude approfondie examinant les performances des grands modèles de langage commerciaux dans les tâches de traduction automatique et de classification de texte pour huit langues africaines, couvrant diverses familles de langues et régions géographiques. Leurs résultats ont mis en évidence la sous-performance de ces modèles dans le traitement des langues africaines. Intéressamment, ils ont observé une performance relativement meilleure en classification de texte par rapport à la traduction automatique. Cette étude souligne le besoin urgent d'une meilleure représentation des langues africaines dans les modèles de langage commerciaux, surtout compte tenu de leur utilisation croissante à l'échelle mondiale.

Wu et Dredze (2020) ont étudié l'efficacité de mBERT (BERT multilingue) dans un plus large éventail de langues, en mettant l'accent sur les langues à faibles ressources. Leur étude, qui englobe la reconnaissance d'entités nommées (99 langues), l'étiquetage morpho-syntaxique et l'analyse en dépendances (54 langues chacun), révèle que, bien que mBERT fonctionne à égalité ou mieux que les références dans les langues bien dotées, ses performances diminuent considérablement pour les langues peu dotées. Cette étude note que les modèles BERT monolingues pour ces langues ont sous-performé par rapport à mBERT. Cependant, lorsqu'ils sont associés à des langues linguistiquement similaires, les écarts de performance se sont atténués. Cette recherche souligne la nécessité de techniques de pré-entraînement plus efficaces et de données augmentées pour améliorer les modèles dans les langues peu dotées.

Wu & Dredze (2019) ont exploré plus avant les capacités interlinguistiques de mBERT, en l’évaluant comme un modèle de transfert de langage zero-shot à travers cinq tâches de TALN et 39 langues de différentes familles linguistiques. Ces tâches incluaient l'inférence en langage naturel (NLI), la classification de documents, la reconnaissance d'entités nommées (NER), l'étiquetage des parties du discours (POS) et l'analyse des dépendances. En comparant mBERT avec les principales méthodes de transfert cross-lingual zéro-shot, ils ont constaté que mBERT était compétitif dans toutes les tâches.

Cependant, Wu et al. (2022) ont mis en garde contre le fait que les différences linguistiques inhérentes pourraient entraîner des divergences syntaxiques dans les prédictions des modèles pré-entraînés multilingues. En 2023, Lai et al. (2023) Viet et al. ont mené une évaluation complète des capacités de ChatGPT dans plusieurs langues et tâches, en utilisant de grands ensembles de données pour aller au-delà des preuves anecdotiques. Cette étude visait à déterminer si ChatGPT et des LLM similaires sont efficaces dans diverses langues ou s'il existe un besoin de technologies plus spécifiques à la langue. Cette recherche comble une lacune critique dans l'évaluation de ChatGPT et de modèles similaires en fournissant des informations plus approfondies sur les applications de TAL multilingues. Bien que les études mentionnées ci-dessus aient contribué de manière significative à la compréhension de la performance générale des LLM dans les langues à faibles ressources, il reste une lacune notable dans la recherche axée sur ces langues dans des domaines spécifiques. Par exemple, l'efficacité et la compréhension conceptuelle de la performance de ces modèles dans des domaines comme l'enseignement primaire des sciences sont peu étudiées. Une telle enquête est cruciale, car elle favoriserait grandement la création de contenus d’apprentissage personnalisés dans les langues locales et les langues maternelles dans les langues à faibles ressources. Elle favoriserait également l'inclusivité dans l'apprentissage pour les élèves des communautés défavorisées ; ces élèves réussissent mieux lorsqu'ils sont enseignés en sciences dans leurs langues maternelles et locales Ethe et al. (2014).

## 3 MÉTHODOLOGIE

Notre recherche vise à évaluer la compréhension contextuelle des grands modèles de langage sur des textes de sciences primaires en yoruba, en se concentrant sur quatre tâches de TALN. Suivant l'approche de Lai et al. (2023), nous évaluerons les LLM dans les domaines de l'étiquetage POS, de la NER, des questions-réponses (QA) et de la paraphrase. L'évaluation des résultats du modèle a été effectuée manuellement et a ensuite été examinée par des experts du domaine de l'enseignement des sciences primaires ayant des compétences linguistiques en yoruba. Ce processus rigoureux garantit l'exactitude de notre analyse comparative.

## 3.0.1 L'ENSEMBLE DE DONNÉES

Le jeu de données englobe des phrases scientifiques primaires soigneusement sélectionnées, ainsi que des questions et des réponses extraites de manuels scolaires de sciences nigérians. Ces jeux de données ont subi un processus de traduction rigoureux effectué par des traducteurs humains parlant couramment la langue yoruba, puis ont été numérisés pour améliorer l'accessibilité. Cette collection complète comprend des questions et leurs réponses correspondantes, les principaux termes scientifiques primaires jumelés avec leurs définitions, et une variété de phrases scientifiquement pertinentes. Au total, le jeu de données comprend 4463 phrases scientifiques, 1720 termes scientifiques clés et 1720 paires de questions-réponses. De plus, les jeux de données traduits ont fait l'objet d'un examen minutieux par des experts en apprentissage pour garantir l'exactitude et la cohérence contextuelle, améliorant ainsi leur valeur éducative.

Conformément à la méthodologie d'apprentissage zéro-shot de Lai et al. (2023), une tâche de TALN (T) est définie par une description en langage naturel (D). Pour un nouvel échantillon de données avec un texte d'entrée (X), la tâche (T) consiste à concaténer D et X et à les entrer dans le LLM, (G), pour obtenir une réponse en langage naturel (R = G ([D; X]). Cette réponse est ensuite traitée à l'aide de règles prédéfinies spécifiques à la tâche (P) pour produire une sortie (Y  P (R (G ([D; X])) dans le format souhaité pour T, tel qu'une étiquette de classification spécifique. Nous allons stocker la sortie (Y) de notre ensemble de données d'évaluation pour évaluer les performances du LLM sur la tâche T. Nous utilisons un prompting en une seule étape, intégrant uniquement la description de la tâche D avec chaque entrée X, assurant ainsi clarté et simplicité pour une application zero-shot.

p04-01.png

Figure 1 : Le processus de flux de l'évaluation contextuelle des LLMs

## 3.1 ÉTIQUETAGE POS

Cette tâche consiste à étiqueter les rôles syntaxiques des mots dans les phrases. Notre approche pour l'étiquetage POS avec ChatGPT, similaire à celle de Lai et al. (2023), comprend un prompt contenant une description de la tâche, une note de format de sortie et une phrase d'entrée, dans cet ordre (PromptPOS = [description de la tâche ; note de format de sortie ; phrase d'entrée]). Les étiquettes incluent ["ADJ", "PROPN", "ADV", "NOUN", "NUM", "PRON", "VERB"]. Nous avons calculé et enregistré l'exactitude des résultats dans le tableau 1, en utilisant la formule :

L'exactitude est déterminée à l'aide de l'équation 1, définie comme suit:

p04-02.png

## 3.2 DESCRIPTION DES TÂCHES

Task Description: Please analyze the following Yoruba science sentence and provide the Part-of-Speech (POS) tags for each word. The output format should be a list of tuples, where each tuple consists of a word from the sentence and its corresponding POS tag label from the tag label set: ["ADJ", "PROPN", "ADV", "NOUN", "NUM", "PRON", "VERB"]

Note: Your response should include only a list of tuples, in the order that the words appear in the sentence, with each tuple containing the corresponding POS tag label for that word.

InputSentence : yorubasentence

Example Response Format:

Input Sentence:"Odìwon gígùn tabili ti Ade won je mita meta"

Expected Output: [("Odìwon", "PROPN"), ("gígùn", "NOUN"), ("tabili", "NOUN"), ("ti", "PRON"), ("Ade", "PROPN"), ("won", "VERB"), ("je", "VERB"), ("mita", "NOUN"), ("meta", "NUM")].

## 3.2.1 RÉSULTATS

Tableau 1: Analyse comparative de divers LLM dans le marquage POS pour le contenu scientifique Yoruba

p04-03.png

Ce tableau fournit une vue d'ensemble comparative des performances des modèles GEMINI, PALM et ChatGPT 3.5 pour la tâche d'étiquetage POS dans le contexte de l'enseignement scientifique en yoruba, ChatGPT affichant l'exactitude la plus élevée. Le tableau met en évidence les performances comparatives des LLMs dans la catégorisation des mots scientifiques yoruba dans leurs parties du discours respectives. L'analyse comparative et l'exactitude des résultats des modèles ont été effectuées et calculées manuellement et examinées par des experts en apprentissage.

## 3.3 NER

Pour la tâche de NER, nous nous sommes concentrés sur ces types d'entités : PER (personne), LOC (lieu), ORG (organisation), et DATE (date). La structure de l'invite pour les LLMs en NER reflète celle utilisée dans l'étiquetage POS (PromptNER = [description de la tâche ; note sur le format de sortie ; phrase d'entrée]), avec la précision employée pour l'évaluation. Les résultats sont présentés dans le tableau 2.

Task Description: Your role is to perform named entity recognition on a Yoruba primary science text. Identify and categorize each named entity in the text using the following labels: PER (person), LOC (location), ORG (organization), and DATE (date). For multi-word entities, use the label "B" at the beginning and "I" for subsequent words within the entity. Label words not part of any named entity as "O".

Note: Please provide the output as a list of tuples. Each tuple should contain a word from the Yoruba text along with its corresponding named entity label.

Input Sentence: question

Exemple :

Input Sentence: "Ade mu kalorimita dani sugbon se odiwon gígùn tabili naa ni Ile-Ife lana."

Output: "Ade mu kalorimita dani sugbon se odìwn gígùn tabili naa ni Ile-Ife lana." will be [("Ade", "PER"), ("mu", "O"), ("kalorimita", "O"), ("dani", "O"), ("sugbon", "O"), ("se", "O"), ("odìwn", "O"), ("gígùn", "O"), ("tabili", "O"), ("naa", "O"), ("ni", "O"), ("Ile-Ife", "LOC"), ("lana", "DATE")]

## 3.3.1 RÉSULTATS

Tableau 2 : Performances de divers LLM dans les tâches NER

p05-01.png

Discussion Ce tableau compare l'efficacité des modèles ChatGPT 3.5, Gemini et PALM 2 dans l'identification des entités nommées au sein du contenu éducatif scientifique en Yoruba. Gemini montre un niveau de compétence modéré, tandis que ChatGPT-3.5 et Palm 2 présentent des performances plus faibles, soulignant ainsi les différences dans les capacités des modèles à comprendre et à catégoriser les entités clés en Yoruba.

## 3.4 QUESTIONS ET RÉPONSES

Dans ce segment de notre étude, nous avons évalué le rendement des LLM en utilisant un ensemble de questions scientifiques en yoruba. Nos objectifs étaient d'évaluer l'exactitude et la pertinence contextuelle des réponses des LLM en langue yoruba. Pour quantifier cela, nous avons utilisé une méthode impliquant le calcul de scores d'exactitude entre les réponses contextuelles de chaque modèle comparées aux réponses originales fournies dans nos jeux de données à l'aide de l'équation 2 définie comme suit.

Équation 2

p05-02.png

Cette approche nous a permis de mesurer dans quelle mesure les réponses générées par le LLM s'alignaient sur les réponses attendues, en se basant sur des représentations vectorielles dans un espace multidimensionnel. Un score d'exactitude plus élevé indique un plus grand degré d'alignement, reflétant ainsi une exactitude et une pertinence contextuelle supérieures des réponses du LLM aux questions scientifiques originales en yoruba. Cette évaluation fournit des informations précieuses sur les capacités du LLM à comprendre et à répondre avec précision dans un contexte de langue non anglaise spécifique, en particulier dans le domaine de l'éducation scientifique.

Task Description: Answer the Yoruba science question in English based on your understanding or knowledge. The answer should be concise and relevant to the question.

## Exemple :

Question: Kíni ìdí tí ohun abemí fi nilo oúnje àti omi?

Answer: Ohun abemí nilo oúnje fún okun, àti omi láti ní omi lára.

Note: Your answer should be in Yoruba and directly address the question. Question: question

## 3.4.1 RÉSULTATS

Tableau 3: Analyse comparative de divers LLMs en question-réponse (QA) pour le contenu scientifique Yoruba

p06-01.png

Discussion Dans la tâche QA, après l'évaluation des sorties des modèles par des experts dans le domaine, GEMINI a obtenu un score de 0,1575, tandis que PaLM 2 a obtenu un score de 0,04 avec ChatGPT-3.5 ayant le score le plus bas. Les performances supérieures de Gemini indiquent une meilleure compréhension du contenu de l'enseignement de la science yoruba dans le contexte de la réponse aux questions. Cela pourrait être dû à la capacité du modèle à comprendre des requêtes complexes et à fournir des réponses pertinentes, ce qui est crucial dans les milieux éducatifs.

## 3.5 PARAPHRASE

Nous avons également évalué les capacités des LLMs à paraphraser du contenu dans le cadre de l'éducation scientifique primaire en Yoruba. Le paraphrasage, dans ce sens, fait référence à la capacité du modèle à reformuler le sens d'un texte en utilisant des mots et des structures différents tout en préservant le message original et l'exactitude factuelle. Certains des résultats des modèles sont présentés dans le tableau 5 ci-dessous.

Le processus consistait à fournir aux LLM des phrases ou des passages de l’ensemble de données scientifiques primaires en yoruba, puis à les inciter à reformuler le contenu.

Task Description: Your task is to perform paraphrase generation for Yoruba primary science sentences. Given an input science sentence in Yoruba, generate a semantically equivalent paraphrase. The paraphrase should convey the same scientific concept as the input sentence but may be expressed using different words or structures.

Note: Please provide the output as a paraphrased science sentence in Yoruba.

Input Sentence: Yoruba primary science sentence

Example: Input Sentence: " Òdìwon gígùn, ìbú àti gíga."

Output: "Gígùn, ìbú àti gíga je odìwon"

Tableau 4 : Paraphrases de phrases tirées des différents modèles

p06-02.png

Nous avons évalué les résultats en utilisant l'Équation 2 ci-dessus.

Tableau 5: Efficacité de divers LLM dans la paraphrase du contenu de l’enseignement des sciences en yoruba

p07-01.png

Discussion Ce tableau 5 ci-dessous compare les performances de ChatGPT-3.5, Gemini et PALM 2 dans les tâches de paraphrase spécifiques à l'enseignement des sciences en yoruba. Les données révèlent la performance supérieure de PALM par rapport à ChatGPT-3.5 et Gemini, suggérant son aptitude meilleure à reformuler le contenu tout en conservant le contexte et le sens originaux, un aspect crucial dans l'interprétation des documents éducatifs. L'évaluation des résultats des modèles a été effectuée manuellement et examinée par des spécialistes de l'apprentissage dans le domaine à l'aide de l'équation 2 définie précédemment, ce qui a permis d'assurer l'exactitude de l'analyse comparative.

## 4 DISCUSSION

La recherche sur l'application des grands modèles de langage (LLMs) tels que ChatGPT-3.5 et Gemini dans le traitement des textes scientifiques primaires en yoruba présente des implications significatives pour l'éducation scientifique, en particulier pour les élèves des zones rurales. Notre évaluation, qui couvrait les tâches d'étiquetage morpho-syntaxique (POS Tagging), de NER, de QA et de paraphrase, a offert un aperçu crucial de l'adaptabilité de ces LLM aux contextes éducatifs et linguistiques spécifiques du yoruba.

Étiquetage POS et NER : Les résultats des tests d'étiquetage POS et de NER ont démontré une performance remarquable mais incohérente des LLM lors du traitement en langue yoruba. Cette incohérence est un sujet de préoccupation dans les contextes éducatifs, où la précision et la clarté de la langue sont indispensables pour un apprentissage efficace. Les difficultés des modèles à identifier et à classer avec précision les éléments linguistiques en yoruba indiquent une lacune dans leur compréhension des structures uniques de cette langue, ce qui pourrait conduire à des malentendus dans un contexte éducatif.

Question-réponse : Les résultats de QA ont mis en évidence une carence significative dans la compréhension contextuelle des modèles, en particulier lors de la gestion de questions scientifiques posées en yoruba. Cette lacune est particulièrement problématique dans les milieux éducatifs ruraux, où la compréhension nuancée de la langue joue un rôle central dans la façon dont les élèves saisissent et s'engagent avec les concepts scientifiques. L'incapacité des LLM à interpréter correctement et à répondre à des questions en yoruba pourrait entraver leur application en tant qu'aides pédagogiques dans ces régions.

Paraphrasing: Bien que les LLM aient montré une capacité modérée à reformuler le contenu scientifique en yoruba, le maintien de l'exactitude factuelle et de l'intégrité éducative dans leur contenu paraphrasé était une tâche difficile. Cet aspect est crucial dans les environnements d'éducation rurale ; les ressources sont souvent limitées, et la fiabilité des informations présentées est critique. Les limitations observées dans le paraphrasage indiquent la nécessité d'un affinement supplémentaire de ces modèles pour garantir qu'ils fournissent un contenu éducatif précis et contextuellement pertinent.

## 5 CONCLUSION

Cette étude souligne la nécessité d’adopter des approches plus inclusives et culturellement sensibles dans le développement des LLM, en particulier pour les applications éducatives dans des langues comme le yoruba. Bien que le potentiel des LLM pour améliorer le contenu éducatif et la méthodologie soit important, leur efficacité dans les milieux éducatifs non anglophones et ruraux n'a pas encore été pleinement réalisée.

Pour mieux répondre aux besoins éducatifs ruraux, il est essentiel de développer des LLMs ayant une compréhension plus approfondie des langues, cultures et contextes éducatifs locaux. Cela implique de diversifier les jeux de données d'entraînement, d'améliorer la compréhension contextuelle et de garantir l'adéquation culturelle. Les recherches futures devraient se concentrer sur le développement de LLM adaptés aux besoins de l'éducation rurale, et explorer des moyens de rendre cette technologie plus accessible et plus pertinente pour ces communautés.

En résumé, nos recherches contribuent à la compréhension du rôle et des capacités des LLMs dans les contextes éducatifs ruraux, soulignant la nécessité d'avancées ciblées pour rendre ces outils véritablement efficaces et inclusifs pour tous les apprenants, en particulier ceux issus de régions sous-représentées et linguistiquement diverses.

## RÉFÉRENCES

Yejin Bang, Samuel Cahyawijaya, Nayeon Lee, Wenliang Dai, Dan Su, Bryan Wilie, Holy Lovenia, Ziwei Ji, Tiezheng Yu, Willy Chung, et al. A multitask, multilingual, multimodal evaluation of chatgpt on reasoning, hallucination, and interactivity. arXiv preprint arXiv:2302.04023, 2023.

Nathaniel Ethe, E Avbenagha Andrew, and O Akpojisheri Monday. The effect of using mother tongue in teaching and learning basic science in delta state, nigeria. In Proceedings of INTCESS14—International Conference on Education and Social Sciences Proceedings, pp. 1640–1645, 2014.

Yasir Gamieldien, Jennifer M Case, and Andrew Katz. Advancing qualitative analysis: An exploration of the potential of generative ai and nlp in thematic coding. Available at SSRN 4487768, 2023.

Wensheng Gan, Zhenlian Qi, Jiayang Wu, and Jerry Chun-Wei Lin. Large language models in education: Vision and opportunities. In 2023 IEEE International Conference on Big Data (BigData), pp. 4776–4785. IEEE, 2023.

Nursen İlçin, Murat Tomruk, Sevgi Sevi Yeşilyaprak, Didem Karadibak, and Sema Savcı. The relationship between learning styles and academic performance in turkish physiotherapy students. BMC medical education, 18(1):1–8, 2018.

Viet Dac Lai, Nghia Trung Ngo, Amir Pouran Ben Veyseh, Hieu Man, Franck Dernoncourt, Trung Bui, and Thien Huu Nguyen. Chatgpt beyond english: Towards a comprehensive evaluation of large language models in multilingual learning. arXiv preprint arXiv:2304.05613, 2023.

Andreea-Mihaela Nita, Gabriela Motoi, and Cristina Ilie Goga. School dropout determinants in rural communities: The effect of poverty and family characteristics. Revista de Cercetare si Interventie Sociala, 74, 2021.

Jessica Ojo and Kelechi Ogueji. How good are commercial large language models on african languages? arXiv preprint arXiv:2305.06530, 2023.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. Sequence to sequence learning with neural networks. Advances in neural information processing systems, 27, 2014.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. Advances in neural information processing systems, 30, 2017.

Jiaan Wang, Yunlong Liang, Fandong Meng, Beiqi Zou, Zhixu Li, Jianfeng Qu, and Jie Zhou. Zero-shot cross-lingual summarization via large language models, 2023.

Jiayang Wu, Wensheng Gan, Zefeng Chen, Shicheng Wan, and Hong Lin. Ai-generated content (aigc): A survey. arXiv preprint arXiv:2304.06632, 2023.

Linjuan Wu, Shaojuan Wu, Xiaowang Zhang, Deyi Xiong, Shizhan Chen, Zhiqiang Zhuang, and Zhiyong Feng. Learning disentangled semantic representations for zero-shot cross-lingual transfer in multilingual machine reading comprehension. 2022. doi: 10.48550/ARXIV.2204.00996. URL https://arxiv.org/abs/2204.00996.

Shijie Wu and Mark Dredze. Beto, bentz, becas: The surprising cross-lingual effectiveness of BERT. In Kentaro Inui, Jing Jiang, Vincent Ng, and Xiaojun Wan (eds.), Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pp. 833–844, Hong Kong, China, November 2019. Association for Computational Linguistics. doi: 10.18653/v1/D19-1077. URL https://aclanthology.org/D19-1077.

Shijie Wu and Mark Dredze. Are all languages created equal in multilingual bert? arXiv preprint arXiv:2005.09093, 2020.
