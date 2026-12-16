> Machine translation (fr) of "M-MiniGPT4: Multilingual VLLM Alignment via Translated Data" by Seung Hun Eddie Han, Youssef Mohamed, Mohamed Elhoseiny, https://aclanthology.org/2026.africanlp-main.2/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, mistral-small3.2-24b, opus-mt); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## M-MiniGPT4: Alignement multilingue VLLM via des données traduites

Seung Hun Eddie Han, Youssef Mohamed, Mohamed Elhoseiny

**Affiliations**  
Seung Hun Han ⋆†*  
Youssef Mohamed ⋆  
Mohamed Elhoseiny  
MBZUAI  
KAUST  
KAUST  
  
†Work done while being an intern at KAUST  
⋆ Equal Contribution

## Résumé

Cet article présente un modèle de langage large de vision multilingue, nommé M-MiniGPT4. Notre modèle démontre de fortes capacités de compréhension vision-langage (VLU) à travers 11 langues. Nous utilisons un mélange de données natives multilingues et traduites pour renforcer les performances VLU multilingues de l'architecture MiniGPT4. En outre, nous proposons une étape d'entraînement d'alignement multilingue qui utilise des corpus de textes parallèles pour améliorer encore les capacités multilingues de notre modèle. M-MiniGPT4 atteint une exactitude de 36 % sur le banc d'essai multilingue MMMU, surpassant les modèles de l'état de l'art dans la même catégorie de poids, y compris des modèles de fondation publiés après que la majeure partie de ce travail a été achevée. Nous mettons à disposition nos modèles, notre code et nos ensembles de données traduits pour faciliter la recherche future dans des contextes multilingues et à faibles ressources.

## 1 Introduction

Avec l'essor des grands modèles de langage (LLMs) polyvalents et puissants, les extensions multimodales ont commencé à attirer une attention significative. En particulier, les Vision Large Language Models (VLLMs) combinent les capacités de raisonnement des LLMs avec la perception visuelle à l'aide d'un encodeur de vision. Parmi les exemples notables de VLLMs open-source précoces, on trouve (Zhu et al., 2023a), (Liu et al., 2023) et (Dai et al., 2023a).

Cependant, comme le développement précoce des LLM s'est principalement concentré sur la langue anglaise, les VLLMs dérivés avaient également tendance à posséder des capacités multilingues limitées. Par conséquent, le public bénéficiaire a été limité aux anglophones, laissant environ 75% de la population mondiale incapable de bénéficier des avancées de ces puissants VLLM open-source.

Récemment, des LLMs open-source entraînés sur des données multilingues, tels que Llama 3.1 (Dubey et al., 2024), Qwen (Team, 2024), et Command R (AI, 2024), ont émergé. De même, Qwen-VL (Bai et al., 2023), basé sur Qwen 2.5 (Yang et al., 2024), a démontré des capacités multilingues améliorées. Cependant, beaucoup de ces modèles n'ont pas été développés avec le multilingue comme objectif principal, ce qui entraîne des limitations en termes de couverture linguistique. Dans ce travail, nous explorons le développement et le benchmarking de VLLM massivement multilingues utilisant à la fois des données synthétiques et traduites par des humains. En outre, nous démontrons que le cadre plug-and-play de MiniGPT4 est bien adapté à l'apprentissage multilingue, ce qui lui permet d'évoluer avec des avancées indépendantes dans les LLM en texte seul et les encodeurs de vision.

Les VLLMs sont généralement entraînés en trois étapes. La première étape est conçue pour aligner les modalités de vision et de langage et implique des données image-langage appariées à grande échelle. Les modèles suivant l'étape 1 ont tendance à montrer de faibles performances de raisonnement; ainsi, une deuxième étape impliquant des données d'instruction de haute qualité est nécessaire pour produire des modèles performants. Alors que les données pour les deux étapes sont facilement disponibles pour l'anglais, les données multimodales multilingues de haute qualité sont rares, et les ensembles de données multimodales multilingues parallèles sont pratiquement inexistants. Pour atténuer ce problème, nous utilisons des modèles de traduction de pointe pour traduire des ensembles de données vision-langage populaires. Nous montrons que les données traduites améliorent les performances multilingues du modèle sans dégradation notable des performances en anglais.

Cependant, les données traduites ne tiennent pas compte des nuances culturelles et linguistiques qui ne se manifestent que dans les ensembles de données collectés de manière native. En conséquence, compter uniquement sur la traduction peut entraîner des VLLM multilingues sous-optimaux. Pour remédier à cela, nous utilisons des corpus de textes parallèles utilisés pour l'entraînement des modèles de traduction automatique, ainsi que des données textuelles non parallèles multilingues, afin d'améliorer l'alignement multilingue de nos modèles.

Pour résumer, nos contributions sont :

Nous traduisons plusieurs jeux de données vision-langage pour créer de nouvelles ressources multilingues.

Nous démontrons l'utilisation de corpus de textes parallèles pour améliorer les performances multilingues des VLLM.

Nous entraînons un VLLM multilingue de pointe (SOTA) basé sur l'architecture MiniGPT4.

Nous traduisons le benchmark MMMU pour évaluer la performance de raisonnement multilingue des VLLM.

Nous mettons en open source tous les ensembles de données et modèles traduits pour soutenir la communauté.

## 2 Travaux connexes

Grands Modèles de Langage et Multilingualité. Les LLM ont émergé comme une force transformatrice dans l'intelligence artificielle, avec un succès attribué aux progrès des capacités des GPU et des données d'entraînement à grande échelle. Le domaine a connu un changement de paradigme avec GPT-3 (Brown et al., 2020), démontrant des capacités zéro-shot remarquables. Cela a déclenché le développement de nombreux modèles, y compris des alternatives open-source telles que Bloom et OPT (Scao et al., 2022; Zhang et al., 2022), et des modèles propriétaires comme Chinchilla (Hoffmann et al., 2022), PaLM (Chowdhery et al., 2022), et Megatron-Turing NLG (Smith et al., 2022).

Alors que LLaMA (Touvron et al., 2023) a introduit une approche avec moins de paramètres mais plus de données d'entraînement étendues, et que le domaine continue d'évoluer avec Llama 2/3, GPT-4 et Mistral (Jiang et al., 2023), ces modèles se concentrent principalement sur l'anglais. Pour remédier à cela, les Multilingual Large Language Models (MLLMs) ont émergé, excellant dans les tâches de transfert croisé linguistique. XLM-R (Conneau et al., 2019) a été le pionnier des capacités multilingues, suivi par des modèles comme Bloom et mT5 (Xue et al., 2020) qui intègrent intentionnellement des données non anglaises substantielles. Leurs variantes ajustées par instruction, Bloomz et mT0 (Muennighoff et al., 2022), ont davantage avancé les capacités multilingues. Notre recherche exploite ces capacités robustes de transfert croisé linguistique pour étendre les modèles Vision et Langage à des applications multilingues.

VLLMs : Les récentes avancées en matière d'intégration vision-langage ont porté sur l'adaptation des LLMs pour traiter les informations visuelles. Les premières approches comme VisualGPT (Chen et al., 2022) et Flamingo (Alayrac et al., 2022) combinaient des LLM pré-entraînés avec des caractéristiques visuelles. BLIP-2 (Li et al., 2023) a introduit le Q-former pour relier les représentations visuelles et linguistiques. En s'appuyant sur cela, MiniGPT-4 (Zhu et al., 2023b) a amélioré les performances en incorporant le modèle Vicuna. LLaVA (Liu et al., 2023) a aligné un encodeur d'image figé avec LLaMA grâce à un réglage par instruction, tandis qu'InstructBLIP (Dai et al., 2023b) a exploité 26 jeux de données divers. Bien qu'efficaces pour l'anglais, les capacités croisées linguistiques de ces modèles restent largement inexplorées.

Récemment, des modèles tels que PALO (Rasheed et al., 2025) ont abordé l’aspect multilingue des VLLM, soutenant le raisonnement visuel pour 10 langues via des ensembles de données d’instructions traduites. Bien que PALO ait montré une compréhension visuelle prometteuse, il a mal performé sur les benchmarks de raisonnement visuel. Nous avons observé que les modèles PALO excellaient dans les longues descriptions, mais échouaient à répondre directement aux questions. Dans cet article, nous montrons que ce problème découle de la taille limitée de l'ensemble de données PALO. En conséquence, nous fournissons un jeu de données traduit plus diversifié, entraînant une performance significativement meilleure dans les tâches de compréhension et de raisonnement.

## 3 Jeux de données

Les VLLM nécessitent des données multimodales de haute qualité. Nous avons utilisé No Language Left Behind (NLLB 1.3B) (Costa-jussà et al., 2022) pour traduire des ensembles de données populaires sur la vision en 10 langues : chinois, hindi, espagnol, français, arabe, bengali, russe, ourdou, japonais et coréen. De plus, nous avons traduit le benchmark de raisonnement visuel MMMU (Yue et al., 2024) en utilisant le même modèle. Nous utilisons à la fois des jeux de données V&L et des jeux de données uniquement textuels.

## 3.1 Ensembles de données V&L

Conceptual Captions (Sharma et al., 2018), SBU (Ordonez et al., 2011), et LAION (Schuhmann et al., 2021) sont des ensembles de données faiblement étiquetés composés de paires image-légende en anglais. Ils sont utilisés pour le pré-entraînement de l'étape 1 afin d'aligner les modalités vision et texte. Collectivement, ils se composent d'environ 5 millions d'instances.

LLaVA-Instruct se compose de 6,8 millions de paires image-texte en anglais utilisées pour entraîner le modèle LLaVA 1.5 (Liu et al., 2023). Le texte se compose de conversations et de réponses générées par GPT-4. Nous avons traduit ce jeu de données en utilisant NLLB vers les 10 langues cibles. Nous faisons référence à la version traduite sous le nom de LAVAM.

PALO se compose de 2 millions de paires image-texte utilisées pour entraîner le modèle PALO (Rasheed et al., 2025). Les fournisseurs de jeux de données ont traduit le jeu de données LLaVA-665K en 9 langues différentes.

Cambrian Image (CI) est un ensemble de données multimodales de haute qualité publié pour la famille de modèles Cambrian-1 (Tong et al., 2024), composé d'environ 58 millions de paires image-texte en anglais. Nous avons traduit cet ensemble de données dans les 10 langues cibles et nous nous référons à la version traduite comme CI M.

WIT est un ensemble de données nativement multilingue dérivé de Wikipédia, composé de 130K paires image-article (Srinivasan et al., 2021). Nous avons filtré plus de 95 % des points de données originaux en raison de problèmes de qualité (texte corrompu, articles ébauches). Nous avons utilisé le modèle NLLB-CLIP (Visheratin, 2023) pour mesurer la similarité cosinus entre les légendes et les images (S<sub>I,C</sub>) et nous n'avons sélectionné que les paires où S<sub>I,C</sub> ≥ 0,0.

## 3.2 Texte Corpora

Cambrian Text (CT) est un ensemble de données textuelles de haute qualité publié pour les modèles Cambrian-1 (Tong et al., 2024), composé de 22 millions de points de données. Nous avons traduit cela dans les langues cibles, en nommant la version CT M.

Flores est un jeu de données nativement multilingue dérivé de Wikipédia, composé de 110K paires de traductions entre 11 langues (Team, 2022).

XStoryCloze est un jeu de données de complétion de paragraphes traduit par des humains, dérivé de StoryCloze (Lin et al., 2021), composé de 20K points de données répartis sur 10 langues.

Nous combinons Flores et XStoryCloze dans MText dans nos expériences.

## 3.3 Benchmark multilingue MMMU

Nous avons utilisé NLLB pour traduire le benchmark MMMU, qui est conçu pour évaluer les capacités de raisonnement des VLLM. Nous avons validé la qualité de notre traduction par une évaluation avant et après rétrotraduction. spécifiquement, nous avons évalué notre modèle sur le MMMU officiel en anglais, traduit le MMMU vers les langues cibles, puis de nouveau vers l'anglais. Enfin, nous avons évalué notre modèle sur la version rétro-traduite. Si la traduction a causé une perte d'information importante, les performances devraient diminuer; cependant, comme le montre le tableau 1, les performances restent constantes.

p03-01.png

Tableau 1: Validation des performances par rétrotraduction. Nous rapportons la précision moyenne après rétrotraduction de toutes les langues cibles.E-MMMU: English MMMU; BT-MMMU: Back-Translated MMMU.

## 4 Expériences

## 4.1 Configuration du modèle

Nous basons notre modèle sur l'architecture MiniGPT4 (Zhu et al., 2023b). Pour soutenir le multilinguisme, nous remplaçons le LLM Vicuna par Llama 3 (Dubey et al., 2024), ce qui démontre des performances supérieures sur les tâches multilingues. Notre pipeline d'entraînement se compose de trois étapes, chacune conçue pour améliorer des aspects spécifiques de la performance du modèle.

L’étape 1 vise à aligner les modalités visuelles et linguistiques. Nous utilisons des jeux de données image-légende à grande échelle (Conceptual Captions, SBU et LAION). Nos expériences indiquent que l'incorporation d'ensembles de données supplémentaires à ce stade ne permet pas d'améliorer les performances; ainsi, cette étape reste cohérente avec la mise en œuvre originale de MiniGPT4.

L'étape 2 améliore la compréhension multilingue en s'entraînant avec des données multimodales multilingues. Nous utilisons nos jeux de données traduits (ccSBU, LAION, LAVAM, PALO). Nous expérimentons davantage avec le jeu de données Cambrian Image (CI) et sa version traduite (CI M).

La phase 3 se concentre sur le renforcement des capacités multilingues. Nous menons des études d'ablation en utilisant des ensembles de données CI et Cambrian Text (CT) dans les versions originales et traduites (CI M, CT M), ainsi que les corpus parallèles utilisés pour la traduction (MText).

## 4.2 Résultats

Le tableau 3 compare notre modèle avec des modèles de langage de vision de pointe sur les benchmarks MMMU et MMMU Multi. Sur MMMU Multi, notre modèle surpasse nettement les autres approches d'ajustement fin construites sur le même modèle de base, passant de 13,12 % (PALO) à 33,45 %, bien que les deux méthodes utilisent l'architecture Llama-3. Notre approche dépasse également la performance du dernier modèle de base open-source, Qwen-VL 2.5, qui atteint 25,46% sur ce benchmark, soulignant l'efficacité de la méthode proposée pour le raisonnement multi-modal et multi-étapes.

p04-01.png

Tableau 2 : Études d'ablation sur des combinaisons de données d'entraînement. CI : Image cambrienne; CT : Texte cambrien; M : Version traduite/multilingue.

p04-02.png

Tableau 3: Comparaison avec les modèles SOTA Vision-Language.

Sur le banc d'essai standard MMMU, Qwen-VL 2.5 atteint une exactitude plus élevée (52,89 %) que notre modèle. Nous attribuons cet écart principalement aux différences d'échelle d'ajustement des instructions et de diversité des données, car Qwen-VL 2.5 bénéficie d'un ajustement des instructions plus étendu que celui appliqué dans notre configuration.

Le tableau 2 présente nos études d'ablation. Plusieurs observations clés se dégagent :

L'ajout de l'ensemble de données Cambrian Image (CI) à l'étape 2 améliore les performances sur les deux benchmarks.

L'utilisation de la version traduite (CI M) à l'étape 2 donne des améliorations supplémentaires (36,69% sur MMMU et 33,57% sur MMMU Multi).

La configuration optimale combine CI M dans l'étape 2 avec CI M + CT M + MText dans l'étape 3.

L'inclusion de données de texte multilingues (MText) à l'étape 3 améliore généralement les performances lorsqu'elles sont combinées à des ensembles de données traduits.

Ces résultats démontrent l'efficacité de notre approche d'apprentissage en trois étapes et l'importance d'incorporer des données multimodales multilingues pour améliorer la compréhension croisée vision-langage.

## 5 Conclusion

Dans cet article, nous avons présenté M-MiniGPT4, un modèle de vision-langage multilingue qui démontre de fortes performances dans 11 langues. Notre approche s’appuie sur un processus d’apprentissage en trois étapes qui combine efficacement des données multilingues natives avec des ensembles de données traduits pour optimiser la compréhension interlinguistique du langage visuel. Nous avons démontré que l'utilisation de données de vision-langage traduites améliore significativement les performances multilingues et que l'incorporation de corpus de textes parallèles améliore encore les capacités du modèle.

Nos expériences montrent que M-MiniGPT4 atteint des performances multilingues de pointe sur le benchmark MMMU Multi (33,45%), dépassant considérablement les modèles existants tels que Qwen-VL 2.5 et PALO dans les tâches de raisonnement visuel multilingue. En ouvrant nos modèles et nos ensembles de données traduits, nous facilitons la poursuite de la recherche en IA multimodale multilingue, rendant ces technologies plus accessibles aux non-anglophones du monde entier.

## 6 Limites

Malgré des résultats prometteurs, M-MiniGPT4 fait face à plusieurs limitations:

Nuance de traduction : Le recours à la traduction automatique peut ne pas saisir pleinement les nuances culturelles et les subtilités linguistiques présentes dans les données multilingues collectées nativement.

Couverture linguistique : Bien que notre modèle ait été affiné sur 11 langues, cela ne couvre qu'une fraction des langues du monde.

Disparité des ressources : La qualité de la traduction varie, les langues à ressources élevées (par exemple, l’espagnol, le français) bénéficiant de meilleures traductions que les langues à faibles ressources (par exemple, le bengali, l’ourdou).

Évaluation : Nos métriques peuvent ne pas évaluer de manière exhaustive tous les aspects de la compréhension interculturelle dans le raisonnement visuel.

Biais hérités : Le recours à des LLM pré-entraînés hérite des biais et des limites inhérents aux modèles de base.

Les travaux futurs devraient se concentrer sur l'extension de la couverture linguistique, l'incorporation de plus de données multilingues collectées nativement, et le développement de cadres d'évaluation nuancés pour la compréhension interculturelle.

## Notes

* Corrsponding author:  1 cochrane.org/news/cochrane-evidence-differentlanguages

## Références

Cohere AI. 2024. Cohere command r models. Accessed: 2024-12-24.

Jean-Baptiste Alayrac, Jeff Donahue, Pauline Luc, Antoine Miech, Iain Barr, Yana Hasson, Karel Lenc, Arthur Mensch, Katherine Millican, Malcolm Reynolds, et al. 2022. Flamingo: a visual language model for few-shot learning. Advances in Neural Information Processing Systems, 35:23716-23736.

Jinze Bai, Shuai Bai, Shusheng Yang, Shijie Wang, Sinan Tan, Peng Wang, Junyang Lin, Chang Zhou, and Jingren Zhou. 2023. Qwen-vl: A versatile vision-language model for understanding, localization, text reading, and beyond. Preprint, arXiv:2308.12966.

Tom B. Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel M. Ziegler, Jeffrey Wu, Clemens Winter, Christopher Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. Preprint, arXiv:2005.14165.

Jun Chen, Han Guo, Kai Yi, Boyang Li, and Mohamed Elhoseiny. 2022. Visualgpt: Data-efficient adaptation of pre-trained language models for image captioning. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 18030-18040.

Aakanksha Chowdhery, Sharan Narang, Jacob Devlin, Maarten Bosma, Gaurav Mishra, Adam Roberts, Paul Barham, Hyung Won Chung, Charles Sutton, Sebastian Gehrmann, et al. 2022. Palm: Scaling language modeling with pathways. arXiv preprint arXiv:2204.02311.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Marta R Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Wenliang Dai, Junnan Li, Dongxu Li, Anthony Meng Huat Tiong, Junqi Zhao, Weisheng Wang, Boyang Li, Pascale Fung, and Steven Hoi. 2023a. Instructblip: Towards general-purpose vision-language models with instruction tuning. Preprint, arXiv:2305.06500.

Wenliang Dai, Junnan Li, Dongxu Li, Anthony Meng Huat Tiong, Junqi Zhao, Weisheng Wang, Boyang Li, Pascale Fung, and Steven Hoi. 2023b. Instructblip: Towards general-purpose vision-language models with instruction tuning. arXiv preprint arXiv:2305.06500.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, et al. 2022. Training compute-optimal large language models. arXiv preprint arXiv:2203.15556.

Albert Q Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, et al. 2023. Mistral 7b. arXiv preprint arXiv:2310.06825.

Junnan Li, Dongxu Li, Silvio Savarese, and Steven Hoi. 2023. Blip-2: Bootstrapping language-image pretraining with frozen image encoders and large language models. arXiv preprint arXiv:2301.12597.

Xi Victoria Lin, Todor Mihaylov, Mikel Artetxe, Tianlu Wang, Shuohui Chen, Daniel Simig, Myle Ott, Naman Goyal, Shruti Bhosale, Jingfei Du, Ramakanth Pasunuru, Sam Shleifer, Punit Singh Koura, Vishrav Chaudhary, Brian O'Horo, Jeff Wang, Luke Zettlemoyer, Zornitsa Kozareva, Mona T. Diab, Veselin Stoyanov, and Xian Li. 2021. Few-shot learning with multilingual language models. CoRR, abs/2112.10668.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2023. Visual instruction tuning. In NeurIPS.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Cross-lingual generalization through multitask fine-tuning. arXiv preprint arXiv:2211.01786.

Vicente Ordonez, Girish Kulkarni, and Tamara Berg. 2011. Im2text: Describing images using 1 million captioned photographs. In Advances in Neural Information Processing Systems, volume 24. Curran Associates, Inc.

Hanoona Rasheed, Muhammad Maaz, Abdelrahman Shaker, Salman Khan, Hisham Cholakal, Rao M. Anwer, Tim Baldwin, Michael Felsberg, and Fahad S. Khan. 2025. Palo: A large multilingual multimodal language model. In Proceedings of the IEEE/CVF Winter Conference on Applications of Computer Vision (WACV 2025).

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, Matthias Gallé, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Christoph Schuhmann, Richard Vencu, Romain Beaumont, Robert Kaczmarczyk, Clayton Mullis, Aarush Katta, Theo Coombes, Jenia Jitsev, and Aran Komatsuzaki. 2021. Laion-400m: Open dataset of clip-filtered 400 million image-text pairs. arXiv preprint arXiv:2111.02114.

Piyush Sharma, Nan Ding, Sebastian Goodman, and Radu Soricut. 2018. Conceptual captions: A cleaned, hypernymed, image alt-text dataset for automatic image captioning. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2556-2565.

Shaden Smith, Mostofa Patwary, Brandon Norick, Patrick LeGresley, Samyam Rajbhandari, Jared Casper, Zhun Liu, Shrimai Prabhumoye, George Zerveas, Vijay Korthikanti, et al. 2022. Using deep-speed and megatron to train megatron-turing nlg 530b, a large-scale generative language model. arXiv preprint arXiv:2201.11990.

Krishna Srinivasan, Karthik Raman, Jiecao Chen, Michael Bendersky, and Marc Najork. 2021. Wit: Wikipedia-based image text dataset for multimodal multilingual machine learning. In Proceedings of the 44th International ACM SIGIR Conference on Research and Development in Information Retrieval, SIGIR '21, page 2443-2449. ACM.

NLLB Team. 2022. No language left behind: Scaling human-centered machine translation.

Qwen Team. 2024. Qwen2.5 technical report. Preprint, arXiv:2412.15115.

Shengbang Tong, Ellis Brown, Penghao Wu, Sanghyun Woo, Manoj Middepogu, Sai Charitha Akula, Jihan Yang, Shusheng Yang, Adithya Iyer, Xichen Pan, Ziteng Wang, Rob Fergus, Yann LeCun, and Saining Xie. 2024. Cambrian-1: A fully open, vision-centric exploration of multimodal llms. Preprint, arXiv:2406.16860.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Alexander Visheratin. 2023. Nllb-clip - train performant multilingual image retrieval model on a budget. Preprint, arXiv:2309.01859.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2020. mt5: A massively multilingual pre-trained text-to-text transformer. arXiv preprint arXiv:2010.11934.

An Yang, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chengyuan Li, Dayiheng Liu, Fei Huang, Haoran Wei, et al. 2024. Qwen2. 5 technical report. arXiv preprint arXiv:2412.15115.

Xiang Yue, Yuansheng Ni, Kai Zhang, Tianyu Zheng, Ruoqi Liu, Ge Zhang, Samuel Stevens, Dongfu Jiang, Weiming Ren, Yuxuan Sun, et al. 2024. Mmmu: A massive multi-discipline multimodal understanding and reasoning benchmark for expert agi. In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition, pages 9556-9567.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona Diab, Xian Li, Xi Victoria Lin, et al. 2022. Opt: Open pre-trained transformer language models. arXiv preprint arXiv:2205.01068.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023a. Minigpt-4: Enhancing vision-language understanding with advanced large language models. Preprint, arXiv:2304.10592.

Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. 2023b. Minigpt-4: Enhancing vision-language understanding with advanced large language models. arXiv preprint arXiv:2304.10592.
