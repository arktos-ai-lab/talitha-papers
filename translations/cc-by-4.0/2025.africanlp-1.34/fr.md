> Machine translation (fr) of "Y-NQ: English-Yorùbá Evaluation dataset for Open-Book Reading Comprehension with Open-Ended Questions" by Marta R. Costa-jussà, Joy Chen, Ife Adebara, Joe Chuang, Christophe Ropers, Eduardo Sánchez, https://aclanthology.org/2025.africanlp-1.34/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Y-NQ : jeu de données d'évaluation anglais-yorùbá pour la compréhension écrite à livre ouvert avec questions ouvertes

Marta R. Costa-jussà, Joy Chen, Ife Adebara, Joe Chuang, Christophe Ropers, Eduardo Sánchez

**Affiliations**  
Marta R. Costa-jussà, Joy Chen, Ifeoluwanimi Adebara,  
Joe Chuang,Christophe Ropers, Eduardo Sánchez  
FAIR, Meta  


## Résumé

Le but de ce travail est de partager un jeu de données d'évaluation anglais-yorùbá pour la compréhension de lecture en livre ouvert avec des questions ouvertes afin d'évaluer les performances des modèles à la fois dans une langue à ressources élevées et une langue à faibles ressources. Le jeu de données contient 358 questions et réponses sur 338 documents en anglais et 208 documents en Yorùbá. Les expériences montrent une disparité constante des performances entre les deux langues, le yorùbá étant à la traîne par rapport à l'anglais pour les métriques automatiques même si les documents sont beaucoup plus courts pour cette langue. Pour un petit ensemble de documents de longueur comparable, la performance de Yorùbá chute de 2,5 fois et cette comparaison est validée par une évaluation humaine. En analysant les performances par longueur, nous observons que le Yorùbá diminue considérablement les performances pour les documents qui atteignent 1500 mots, tandis que les performances de l'anglais sont à peine affectées à cette longueur. Notre jeu de données ouvre la voie à la démonstration de savoir si les capacités de compréhension de lecture des LLM en anglais s'étendent au yorùbá, ce qui n'est pas le cas pour les LLM évalués.

## 1 Introduction

Cette étude explore l'intersection de la compréhension de la lecture avec des questions ouvertes, en examinant la façon dont les modèles fonctionnent sur une tâche nécessitant à la fois une compréhension en contexte (c'est-à-dire un modèle open-book, où le modèle a accès au document de contexte lors de l'inférence pour répondre à une question particulière) et une production de texte générative (c'est-à-dire que la réponse est un texte libre qui doit être comparé à une référence gold standard). Nous visons à étudier la performance de cette tâche dans deux langues : une langue à ressources abondantes (l'anglais) et une langue à ressources limitées (le Yorùbá). Pour cela, nous introduisons Y-NQ (Yorùbá Natural Questions), un ensemble de données complet de questions-réponses open-book (Section 2). Y-NQ provient de NQ (Kwiatkowski et al., 2019) et fournit un contexte d’article complet pour des réponses éclairées, ainsi que des documents parallèles sur le même sujet pour les langues à ressources élevées et faibles. L'ensemble de données comprend également la comparabilité des réponses dans les langues. En conséquence, nous augmentons les ressources en traitement automatique des langues (TAL) en yorùbá (Ahia et al., 2024). Notre ensemble de données est comparé à des modèles linguistiques de grande taille (LLM) de pointe. Les résultats et l'analyse (Section 3) montrent que les réponses en Yorùbá sont plus inexactes que celles en anglais. En tant que produit dérivé des annotations humaines, nous identifions des inexactitudes dans la version en anglais de certains articles de Wikipédia (26 réponses incorrectes sur 1 566 questions analysées par des humains dans le sous-ensemble d'articles en anglais), ce qui confirme l'existence de disparités d'exactitude entre les langues pour les mêmes sujets de Wikipédia, soutenant ainsi, par exemple, la nécessité de mieux interlier les articles de Wikipédia entre les langues (Klang et Nugues, 2016).

## 2 Description de l'ensemble de données

## 2.1 Exigences et contexte

La performance de compréhension de lecture (RC) dans les LLM a été explorée dans différents contextes. À un niveau élevé, les tâches de RC peuvent relever de deux catégories principales : les tâches en mode "livre ouvert", telles que dans SQuAD (Rajpurkar et al., 2016), et les tâches en mode "livre fermé", telles que dans TriviaQA (Joshi et al., 2017). Les formats de réponse varient également selon les tâches de RC et incluent : la classification vrai/faux (par exemple, BoolQ ; Clark et al., 2019), les questions à choix multiples (par exemple, Belebele), la sélection de span (par exemple, SQuAD), et la génération de texte (par exemple, NQ ou TriviaQA).

Étant donné que nous sommes intéressés à explorer l'intersection de la compréhension en lecture avec des questions ouvertes couvrant à la fois une langue à ressources élevées et une langue à faibles ressources, nous pouvons explicitement définir nos exigences pour inclure pour chacun des deux types de langue: (a) longs articles (>100s de mots), (b) paires question-réponse avec des réponses longues (>10s de mots), et (c) annotations d'équivalence pour les réponses interlingues. Puisqu’il n’existe pas d’ensemble de données à cet effet, nous étendons la recherche existante en adaptant un ensemble de données établi à nos besoins spécifiques. Nous justifions notre choix de jeux de données et de sélection de langues peu dotées comme expliqué ci-dessous.

Jeu de données. Parmi les jeux de données de compréhension de lecture à livre ouvert avec questions ouvertes, l'un des plus grands disposant d'informations multilingues est NQ, partagé sous la licence Creative Commons Share-Alike 3.0.

Langue peu dotée. Il existe un grand nombre de langues peu dotées qui pourraient être explorées ici. Nous donnons la priorité à une langue à faibles ressources qui a des ressources numériques globalement limitées (conformément à la définition de faible ressource), mais qui a une forte représentation sur Wikipédia (de l’ordre de plusieurs milliers d’entrées) et un nombre important de locuteurs (de l’ordre de dizaines de millions), et qui utilise la même écriture (latine) que la langue à ressources élevées dans laquelle les résultats sont comparés. L'une des langues qui répond à tous ces critères est le Yorùbá, dans lequel on peut également trouver des travaux sur la compréhension de la langue dans le domaine des examens de langue (Aremu et al., 2024), basés sur de courts passages et des réponses à choix multiples. Un autre travail est l'ensemble de données AfriQA (Ogundepo et al., 2023) pour répondre aux questions de récupération ouverte, avec un accent principal sur la récupération des réponses correctes qui peuvent être répondues sur Wikipédia. Cependant, cela ne peut pas être utilisé comme un livre ouvert. Enfin, Bebebele (Bandarkar et al., 2024) inclut également le Yorùbá, bien qu'il utilise des passages courts et des réponses à choix multiples.

## 2.2 Création de l'ensemble de données

Pré-sélection NQ. Nous avons examiné 315 203 exemples et 231 695 pages uniques de l'anglais de Wikipédia à partir des ensembles de données d'entraînement et de validation de NQ. Nous filtrons les questions uniquement pour celles où chaque réponse longue est contenue dans une balise html < p > où < p > est la première balise html identifiée dans l'intervalle de la réponse longue. Cela filtre environ 25 pour cent des questions.

Nous avons extrait 2 855 pages de Wikipédia en Yorùbá qui sont activement associées aux pages anglaises ci-dessus. Nous avons supprimé les documents contenant moins de 500 caractères, y compris la mise en forme, et effectué plusieurs procédures de nettoyage, telles que la suppression de la mise en forme html, la suppression des notations de citations, et le filtrage des sections non pertinentes dans les articles de Wikipédia (par exemple, les références, les tableaux). 664 documents Yorùbá et 1 566 questions ont été envoyés pour annotation humaine. Nous avons tenté un effort de pré-annotation pour réduire automatiquement la charge de travail. Même si cela n'a pas fonctionné, nous le signalons pour l'intérêt de résultats négatifs.

Effort automatique de pré-annotation. Afin de réduire la charge de travail d'annotation, nous avons automatiquement présélectionné des phrases en Yorùbá qui pourraient être de bons candidats à la réponse en calculant un score de similitude. Si la réponse à la question était en accord avec un score de similarité élevé, l'annotateur gagnerait du temps en consultant le document et en vérifiant uniquement si la correspondance était correcte. Nous avons réalisé une analyse de similarité d'embedding SONAR (Duquenne et al., 2023) entre des documents Yorùbá et des réponses longues en anglais. Nous avons utilisé les sentencizers Stopes sur tout le texte extrait des éléments < p > pour les articles de Wikipédia en Yorùbá collectés à l'étape précédente et les pages Wikipédia originales de NQ. Nous avons ensuite créé des embeddings SONAR de chaque phrase extraite et identifié celles des pages Yorùbá qui étaient les plus similaires aux phrases des réponses longues en anglais en fonction de leurs scores de similarité cosinus. Pour un petit ensemble d'échantillons, nous avons demandé aux annotateurs d'examiner les entrées d'un petit ensemble de données de validation afin d'identifier un seuil raisonnable indiquant une similarité élevée entre les phrases Yorùbá/anglais, qui pourrait ensuite être appliqué au reste de l'ensemble de données. L'analyse montre un faible taux de correspondance de similarité, ce qui est probablement dû à la faible qualité et à la courte longueur de nombreux articles Yorùbá et/ou aux embeddings SONAR n'étant pas adaptés à une telle tâche. Compte tenu de cette faible fiabilité, nous avons abandonné cette pré-annotation automatique, qui n'aurait pas réduit les efforts d'annotation.

Lignes directrices et exigences en matière d'annotation. Nous avons conçu les lignes directrices d'annotation comme suit. Nous avons fourni un contexte sur l'objectif de la tâche ainsi que le contexte du projet et la description de la tâche. Les lignes directrices sont résumées au tableau 1.

Enfin, au-delà des directives, nous avons fourni des exemples supplémentaires et demandé que les annotateurs soient des locuteurs natifs de la langue des documents sources et qu'ils aient au moins un niveau de compétence C2 du CECR en anglais.

p03-01.png

Tableau 1 : Lignes directrices linguistiques et annotation

p03-02.png

Tableau 2 : Statistiques des ensembles de données. La longueur est exprimée en mots.

Observations des annotateurs. Nous avons remarqué que de nombreux articles ont une quantité importante de contenu en anglais. Plusieurs documents contenaient également des erreurs, comme une orthographe incorrecte, des phrases non grammaticales et des phrases qui manquaient de clarté ou de sens. Nous avons ignoré de tels articles et corrigé les articles qui étaient contaminés par une petite quantité de contenu en anglais. Nous avons également supprimé les entrées où aucune réponse n'a pu être trouvée dans les articles en Yorùbá.

Suivant les directives, les annotateurs ont rencontré les éléments suivants : (a) des questions avec plusieurs réponses correctes, pour lesquelles ils ont annoté chaque réponse correcte pour la question; (b) des questions avec des réponses correctes en Yorùbá, mais incorrectes en anglais, où ils ont annoté la partie Yorùbá de manière appropriée, mais ont marqué la partie anglaise comme incorrecte (il y avait 26 questions dans la catégorie); (c) des questions peu claires (5 questions) auxquelles aucune annotation n'a été attribuée; (d) des réponses existant dans plusieurs paragraphes du document pour lesquelles ils ont annoté la ligne avec tous les paragraphes. Il y avait 456 documents en Yorùbá qui ne répondaient pas à la question ; par conséquent, nous les avons écartés. Seules huit réponses anglaises incorrectes des 26 précédentes restent dans le jeu de données final, et nous ne les avons pas corrigées puisque les documents anglais sont restés les mêmes que dans l'original NQ.

Statistiques. Le tableau 2 détaille les statistiques de l'ensemble de données. Notre sélection soigneusement curatée contient 208 documents uniques de Wikipédia en Yorùbá avec une moyenne de 430 mots, et 358 questions. Seules les questions sont strictement comparables. Les documents en anglais et en Yorùbá ne sont pas comparables en nombre ou en longueur, mais le sont en sujet et en domaine. Les réponses ne sont pas comparables en longueur. Notez que les documents en anglais surpassent en nombre les documents en Yorùbá principalement en raison de : (1) plusieurs versions du même sujet en anglais comptées comme des documents différents, tandis qu'en Yorùbá nous avons sélectionné une seule version du document ; et (2) plusieurs sujets en anglais qui correspondent au même sujet en Yorùbá, en raison des ressources limitées en Yorùbá sur Wikipédia. En outre, la longueur plus courte des documents en Yorùbá (par rapport aux documents en anglais) est due à la quantité limitée de ressources en Yorùbá sur Wikipédia.

Le fait que les documents en anglais soient plus longs que ceux en Yorùbá rend la tâche plus facile pour le Yorùbá, puisque les documents sont significativement plus courts dans le même sujet ou domaine. Nous avons identifié un sous-ensemble de quatre documents qui sont strictement comparables en longueur et en sujet pour l'anglais et le Yorùbá, ce qui nous permet de faire une comparaison équitable. Le tableau 3 présente la liste des champs dans Y-NQ et un exemple d'entrée.

## 3 Expériences

Baselines Nous évaluons notre jeu de données avec GPT-4o (et al., 2024b), o1-mini, et LlaMA-3.1-8b (et al., 2024a), couvrant ainsi à la fois les modèles ouverts et fermés, ainsi que des modèles de différentes tailles.

p04-01.png

Tableau 3 : Champs des ensembles de données, descriptions et exemples de saisie.

p04-02.png

Tableau 4: Résultats pour 3 LLM en termes de Rouge calculés pour l'ensemble des questions.

Pour chaque entrée Y-NQ, nous fournissons aux modèles les instructions formatées suivantes.

p04-patch01.png

Évaluation. Nous évaluons les résultats en comparant le texte généré et la réponse longue de référence à l'aide de plusieurs versions de Rouge (Lin, 2004) (Rouge-1, Rouge-2, Rouge-L).

Les métriques automatiques. Le tableau 4 présente les résultats montrant que le yorùbá obtient systématiquement de moins bons résultats que l’anglais (p. ex., perdant 0,4 dans Rouge-1). Cependant, la tâche en Yorùbá est beaucoup plus facile car les documents sont beaucoup plus courts, ce qui signifie que répondre à la question devient une tâche plus facile. Même si nous demandons au modèle de ne répondre qu'en fonction du document en contexte, nous ne pouvons pas écarter l'idée que l'anglais puisse obtenir de meilleurs résultats grâce à l'utilisation des connaissances internes du modèle.

p04-03.png

Figure 1: Impact des compartiments de longueur de document sur les scores de performance pour l’anglais (en haut) et le yorùbá (en bas) pour les sorties GPT-4

Analyse de longueur. Les performances du modèle changent avec la longueur du document, comme le montre la figure 1. L'ensemble de données a été divisé en documents de taille égale dans chaque compartiment de longueur. Nous pouvons constater une baisse des performances lorsque les documents en yorùbá atteignent 1 500 mots, ce qui montre les défis auxquels les modèles actuels sont confrontés dans la compréhension de longs contextes pour les langues peu dotées.

Documents comparables. Pour une petite portion de documents suffisamment longs de longueur comparable entre l'anglais et le Yorùbá (seulement 4 documents de plus de 900 mots de long), la performance de l'anglais démontre un avantage significatif (1,58X-2,56X), voir Tableau 5.

Évaluation humaine. Pour les documents comparables, nous avons effectué une évaluation humaine. Un locuteur bilingue de l'anglais et du yorùbá a évalué les résultats des modèles. L'évaluation a été réalisée en utilisant une échelle de Likert de 1 à 3, 3 étant une réponse parfaite. En moyenne, les réponses en anglais à travers les modèles ont obtenu 2,33, tandis que les réponses en Yorùbá ont obtenu 2.

Le tableau 6 présente un échantillon complet et ses scores humains pour tous les résultats des modèles.

p05-01.png

Tableau 5: Résultats et évaluation humaine (Hum) pour quatre documents comparables en anglais et en yorùbá Les documents en anglais ont une longueur moyenne de 3299 mots et les documents en yorùbá ont une longueur moyenne de 3070 mots.

p06-01.png

Tableau 6 : Exemple de cotes d'évaluation humaine pour tous les modèles.

## 4 Conclusions

Y-NQ est un jeu de données récemment publié qui permet de comparer la compréhension générative de la lecture de livres ouverts entre l'anglais et le yorùbá. Les principales contributions de notre ensemble de données sont de permettre la comparaison des résultats des LLMs dans une tâche de compréhension de lecture entre une langue à ressources élevées et une langue à ressources faibles, montrant quelles sont les capacités de généralisation des LLMs dans ce cas particulier. De plus, nos annotations ont confirmé des variations dans l'exactitude des articles de Wikipédia dans toutes les langues. En particulier, nous identifions des réponses inexactes en anglais pour le contenu spécifique à la langue Yorùbá. Y-NQ nous permet d'évaluer comment les capacités de compréhension de lecture s'étendent au Yorùbá. Y-NQ n'est pas exactement comparable dans sa totalité entre les langues.

Étant donné que Yorùbá a des documents plus courts que l'anglais, la tâche de compréhension de la lecture est plus facile pour Yorùbá. Par conséquent, les résultats sur cette langue devraient être bien meilleurs que sur l’anglais pour s’attendre à une parité entre les langues. Nos expériences montrent que les capacités de compréhension en lecture des LLM anglais actuels ne s'étendent pas au Yorùb. Y-NQ est disponible gratuitement.

## Limites et considérations éthiques

Y-NQ est limité en taille, en langue et en couverture de domaine. Le fait d'utiliser Wikipedia et d'étendre un jeu de données open-source existant (NQ) peut jouer en faveur de meilleurs résultats dans les deux langues en raison de la contamination. De plus, l’ensemble de données n’est pas entièrement comparable entre l’anglais et le yorùbá, puisque les documents et les réponses varient en longueur.

Notre expérimentation est limitée aux modèles et aux métriques d'évaluation automatique, ce qui est compensé par une évaluation humaine de petite taille. Les annoteurs étaient rémunérés à un taux équitable et ils consentaient à l'utilisation des données qu'ils annotaient. Les annotateurs sont inclus en tant qu'auteurs de l'article.

## Remerciements

Ce document fait partie du projet LCM et les auteurs aimeraient remercier toute l'équipe LCM pour les discussions fructueuses.

## Notes

1 https://github.com/facebookresearch/stopes

2 version gpt-4o 2024-08-06

3 version o1-mini 2024-09-12

4 https://huggingface.co/datasets/facebook/Y-NQ

5 https://github.com/facebookresearch/large_concept_models

## Références

Orevaoghene Ahia, Anuoluwapo Aremu, Diana Abagyan, Hila Gonen, David Ifeoluwa Adelani, Daud Abolade, Noah A. Smith, and Yulia Tsvetkov. 2024. Voices unheard: NLP resources and models for Yorùbá regional dialects. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 4392–4409, Miami, Florida, USA. Association for Computational Linguistics.

Anuoluwapo Aremu, Jesujoba O. Alabi, Daud Abolade, Nkechinyere F. Aguobi, Shamsuddeen Hassan Muhammad, and David Ifeoluwa Adelani. 2024. Naijarc: A multi-choice reading comprehension dataset for nigerian languages. Preprint, arXiv:2308.09768.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Christopher Clark, Matthew Gardner, Tom Fevry, and Robert Weischedel. 2019. Boolq: Exploring the surprising difficulty of natural yes/no questions. arXiv preprint arXiv:1905.10044.

Paul-Ambroise Duquenne, Holger Schwenk, and Benoît Sagot. 2023. Sonar: Sentence-level multimodal and language-agnostic representations. Preprint, arXiv:2308.11466.

Abhimanyu Dubey et al. 2024a. The llama 3 herd of models. Preprint, arXiv:2407.21783.

OpenAI et al. 2024b. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Mandar Joshi, Eunsol Choi, Daniel Weld, and Luke Zettlemoyer. 2017. Triviaqa: A large scale question-answer dataset for reading comprehension. arXiv preprint arXiv:1705.03551.

Marcus Klang and Pierre Nugues. 2016. Pairing Wikipedia articles across languages. In Proceedings of the Open Knowledge Base and Question Answering Workshop (OKBQA 2016), pages 72–76, Osaka, Japan. The COLING 2016 Organizing Committee.

Tom Kwiatkowski, Jennimaria Palomaki, Olivia Redfield, Michael Collins, Ankur Parikh, Chris Alberti, Danielle Epstein, Illia Polosukhin, Matthew Kelcey, Jacob Devlin, Kenton Lee, Kristina N. Toutanova, Llion Jones, Ming-Wei Chang, Andrew Dai, Jakob Uszkoreit, Quoc Le, and Slav Petrov. 2019. Natural questions: a benchmark for question answering research. Transactions of the Association of Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Odunayo Ogundepo, Tajuddeen Gwadabe, Clara Rivera, Jonathan Clark, Sebastian Ruder, David Adelani, Bonaventure Dossou, Abdou Diop, Claytone Sikasote, Gilles Hacheme, Happy Buzaaba, Ignatius Ezeani, Rooweither Mabuya, Salomey Osei, Chris Emezue, Albert Kahira, Shamsuddeen Muhammad, Akintunde Oladipo, Abraham Owodunni, Atnafu Tonja, Iyanuoluwa Shode, Akari Asai, Anuoluwapo Aremu, Ayodele Awokoya, Bernard Opoku, Chiamaka Chukwuneke, Christine Mwase, Clemencia Siro, Stephen Arthur, Tunde Ajayi, Verrah Otiende, Andre Rubungo, Boyd Sinkala, Daniel Ajisafe, Emeka Onwuegbuzia, Falalu Lawan, Ibrahim Ahmad, Jesujoba Alabi, Chinedu Mbonu, Mofetoluwa Adeyemi, Mofya Phiri, Orevaoghene Ahia, Ruqayya Iro, and Sonia Adhiambo. 2023. Cross-lingual open-retrieval question answering for African languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 14957–14972, Singapore. Association for Computational Linguistics.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. 2016. Squad: 100,000+ questions for machine comprehension of text. arXiv preprint arXiv:1606.05250.
