> Source text of "What Happens When Small Is Made Smaller? Exploring the Impact of Compression on Small Data Pretrained Language Models" by Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole, https://arxiv.org/abs/2404.04759, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## WHAT HAPPENS WHEN SMALL IS MADE SMALLER? EXPLORING THE IMPACT OF COMPRESSION ON SMALL DATA PRETRAINED LANGUAGE MODELS

Busayo Awobade, Mardiyyah Oduwole, Steven Kolawole

**Affiliations**  
Busayo Awobade ∗,  
Mardiyyah Oduwole ∗,  
Steven Kolawole∗  
ML Collective  


## ABSTRACT

Compression techniques have been crucial in advancing machine learning by enabling efficient training and deployment of large-scale language models. However, these techniques have received limited attention in the context of low-resource language models, which are trained on even smaller amounts of data and under computational constraints, a scenario known as the "low-resource double-bind." This paper investigates the effectiveness of pruning, knowledge distillation, and quantization on an exclusively low-resourced, small-data language model, AfriBERTa. Through a battery of experiments, we assess the effects of compression on performance across several metrics beyond accuracy. Our study provides evidence that compression techniques significantly improve the efficiency and effectiveness of small-data language models, confirming that the prevailing beliefs regarding the effects of compression on large, heavily parameterized models hold true for less-parameterized, small-data models.

## 1 INTRODUCTION

One of the most challenging aspects of working with large language models (LLMs) is their computational complexity (Zhang et al., 2021). With 340M parameters, even the BERT-large model is impractical for deployment on low-end devices with inadequate computational power (Treviso et al., 2022). Several architectural changes to make the BERT model more efficient have been made (Jiao et al., 2019; Sanh et al., 2019; Lan et al., 2019). However, to achieve adequate performance on downstream tasks, LLMs require huge training corpora (billions of tokens), which are unavailable for most African languages (Nekoto et al., 2020). The omission of African languages from the pre-training phase of LLMs results in low performance in these languages, making NLP tasks participatory difficult (Kreutzer et al., 2022). Ahia et al. (2021) termed this situation the "low-resource double-bind" to describe the coexistence of data and computation limitations on resources. This is a popular NLP setting for low-resource languages, although the performance trade-offs are understudied.

One of the most promising attempts to mitigate the sparse presence of low-resource African languages in model training is the creation of AfriBERTa, the first multilingual language model trained purely and from scratch on African languages with < 1GB of data. AfriBERTa (Ogueji et al., 2021) beats competitive models like mBERT (Devlin et al., 2019) and XLM-R (Conneau et al., 2020) on text categorization and NER tasks. Instead of depending on high-resource languages for transfer learning, AfriBERTa takes advantage of linguistic similarities between languages from low-resource environments to yield promising results, which is critical in determining the sustainability of language models trained on small datasets. However, with 126M parameters, the AfriBERTa-large model is still impractical for deployment on low-end devices with inadequate computational power. Moreover, little is known about the ability of a small-data, low-resource-focused model like AfriBERTa to generalize to unseen-before languages, considering its small size, and its ability to get "smaller" for efficient usage by resource-constrained users.

This research attempts to bridge the gap between a low-resource, small-data, high-performance multilingual language model and an ultra-efficient, deployable model for double-bind users. Our experimental results demonstrate that pruning achieves ≈ 60% reduction in model size with a minimal performance drop. Furthermore, generalization tests reveal varied outcomes, with some languages surpassing dense models even with extreme pruning. Distillation achieves compression rates between 22% and 33% with comparable performances. Additionally, quantization reduces the model size by 64.08%, inference time by 52.3%, and even outperforms the baseline model in the F1 score for certain languages. Our contributions address the following questions:

1. How tiny can we construct a small-data model using the knowledge distillation framework?

2. What are the efficiency and generalization limits of pruning on a small-data model?

3. What are the optimal reductions we can achieve in size and latency utilizing quantization?

Related work First introduced by Hinton et al. (2015), Sanh et al. (2019) demonstrated similar performances on downstream tasks with smaller language models pre-trained using distillation, which is faster at inference and suitable for edge devices. Jiao et al. (2019) proposed a transformer-specific distillation method, employing a two-stage learning framework with general and task-specific distillation using BERT. Han et al. (2015) reintroduced modern pruning as "network pruning." and the spotlight intensified with Frankle & Carbin (2019) suggesting the existence of subnetworks within a dense neural network that matches or surpass the dense model's performance—termed "winning tickets." Yu et al. (2019) and Renda et al. (2020) also found winning tickets early in training for Transformers and LSTMs. Chen et al. (2020) and Prasanna et al. (2020) also explored trainable subnetworks in pre-trained BERT models, locating matching subnetworks at 40% to 90% sparsity across various applications. Li et al. (2020) demonstrated that heavily compressing large models resulted in higher accuracy than lightly compressing small models. Bai et al. (2022) also introduced post-training quantization for language models, minimizing training time, memory, and data consumption, while Wang et al. (2022) achieved 16× compression by quantizing transformer backbones to 4-bit and applying 50% fine-grained structural sparsity. Additionally, Xiao et al. (2022) enabled 8-bit weight, 8-bit activation quantization for large language models, addressing activation outliers, and Dettmers et al. (2022) used LLM.int8() on transformers with 16 or 32-bit weights for immediate inference using vector-wise quantization and mixed-precision decomposition. As far as we know, our work is the first to explore these techniques' efficacy in a low-resource double-bind setting.

## 2 APPROACH

This section details our experimental settings for the compression techniques we used to evaluate efficiency in our small-data, pre-trained model of choice. Further details on our training setup can be found in Appendix A, and all settings stay consistent for all our experiments.

Data We use the AfriBERTa corpus for distillation; it comprises 11 African languages. We use the MasakhaNER dataset (Adelani et al., 2021), a Named Entity Recognition dataset that spans 10 African languages, for task-specific compression evaluation.

Model Training This study uses the AfriBERTa models, Base and Large, which are based on the XLM-R architecture. For the different compression strategies we explore, we use either or both the large variant and base variant for our study. The final results were averaged over three training runs with different training seeds for all reported results. We notice an insignificant standard deviation and distribution between the results of the different seeds.

Tasks Evaluation The evaluation of the compressed models in this study focuses on the NER task due to its significant relevance in downstream applications such as question answering and information extraction (Tjong Kim Sang & De Meulder, 2003). We adopt the F1 score as our primary evaluation metric, and the evaluation dataset is the MasakhaNER dataset (Adelani et al., 2021).

Table 1: Average results for the distilled models on NER task across 10 languages. The best student variant for each teacher is highlighted, and the best variant for each strategy is underlined.

p03-01.png

## 2.1 EFFICIENCY EVALUATION

Distillation We apply both task-agnostic and task-specific distillation approaches on the base and large variants of the AfriBERTa model. We distil knowledge from the pre-trained AfriBERTa model into relatively smaller models for task-agnostic distillation and evaluate them for the NER downstream task. For the task-specific distillation, we distil knowledge from a model fine-tuned for the NER downstream task into smaller models.

Pruning Our pruning experiments at various sparsity levels range from 10% to 95%. We prune the model before, after, and during fine-tuning to examine the impact of pruning at each phase of the training process. We also examine the computational efficiency of the pruned models by measuring their inference time on the test data at all sparsity levels. Furthermore, we evaluate the generalization capabilities of the pruned models by fine-tuning and testing them on out-of-distribution (OOD) data. We compare the performance of the pruned models to the original dense model to assess any influence of pruning on cross-lingual knowledge transfer and the model's level of generalizability, using MasakhaNER 2.0 (Adelani et al., 2022) and MSRA NER (Feng et al., 2006) dataset.

Quantization We examine the effects of quantization on the large AfriBERTa model, which has been fine-tuned for Named Entity Recognition (NER) tasks. Our study utilizes two quantization approaches. The first is the LLM.int8() method, which uniformly converts the model's weights, activations, and attention mechanisms to an 8-bit integer (int8) format. The second approach is dynamic quantization, which dynamically converts the weights of linear layers from floating-point to integer data types at runtime and quantizes the activation layers during CPU-based inference.

Table 2: Comparison of NER results between the teachers and the best students. The underlined scores are instances where the distilled model outperformed any of the teacher models.

p03-02.png

## 3 RESULTS AND DISCUSSION

## 3.1 HOW SMALL CAN WE MAKE THESE LANGUAGE MODELS?

Using our distillation methods, we achieve up to 31% compression while maintaining competitive results, with only a 7% performance drop for our least-performing model and only a 1.9% decline compared to the best-performing AfriBERTa model at 22% compression, as shown in table 2. We notice only marginal differences between the teachers' and students' performances in some languages. We also see the student model trained by the large teacher outperform the base teacher in specific languages. Additionally, our task-agnostic models outperform the task-specific models in terms of F1 score, but with relatively minimal differences.

p04-01.png

p04-02.png

Figure 1: Pruning before vs after fine-tuning: F1 score of sparsified models, averaged across languages. (a) Pruning before fine-tuning (b) Pruning after fine-tuning

## 3.2 WHICH IS THE BEST TEACHER: BASE VS LARGE?

Although there is a performance decline of roughly 1.9% from the AfriBERTa-large baseline, we discover that the AfriBERTa-large model produced the student with the best grade. However, the best-performing student by the base model only showed a performance decline of 1.3% between the original scores of the base model and the student scores (see Table 2). According to the results, the base model is comparatively better at imparting most of its knowledge to its students, even though the larger model creates the best overall student. Additionally, as the attention head and layer ratio reduce, the students being taught using the base model catch up to those taught by the larger model with no discernible difference in performance, as seen in Table 1. Our results suggest that the selected instructor model significantly influences the performance of student models.

## 3.3 HOW DOES PRUNING BEFORE AND AFTER FINE-TUNING AFFECT MODEL PERFORMANCE?

As seen in Figure 1, our results show that pruning before fine-tuning produces fairly consistent performance with the dense model up to a sparsity level of 60%. However, above this threshold, the model's performance gradually declines. Still, it remains competitive even at 80% sparsity, with an average F1 score of over 70% (detailed tables and charts in Appendix D.1). When fine-tuning is performed before pruning, however, our results demonstrate that the model's performance stays firmly on par with, and even exceeds, the performance of the dense model up to 50% sparsity. However, when the sparsity level increases, especially from the 70% sparsity, we find a dramatic deterioration in performance. It is worth mentioning that both methods have advantages and disadvantages. Pruning before fine-tuning results in more stable and predictable performance at greater sparsity levels, making it a feasible alternative for applications requiring high sparsity levels. On the other hand, pruning after fine-tuning can greatly improve the model's performance at lower sparsity levels, making it a better technique for applications that emphasize high accuracy.

## 3.4 EXPLORING THE LIMITS OF PRUNING FOR SMALL-DATA PRE-TRAINED MODELS

In our findings (see Appendix D.1), we notice that despite the limitations of AfriBERTa's training data and architecture, we find constant performance up to 50% and 60% sparsity. Notably, certain languages maintain a moderate degree of performance even at 95% sparsity, suggesting that the model might have a certain level of robustness to pruning. Nonetheless, we notice dramatic reductions in performance for several languages, such as Yoruba and Luganda, at this level. This might be attributable to these languages' particular characteristics, such as their high inflectional complexity and the sparse nature of their datasets, which may make them more prone to pruning-induced degeneration. To confirm the robustness of our results, we also explored cross-lingual transfer on AfriBERTa leveraging pruning, as detailed in Appendix D.2. While our results show that aggressive pruning is possible for small-data pre-trained models, it is also critical to take into account the unique qualities of each language and dataset when calculating the ideal sparsity level for pruning.

Table 3: F1 Scores by Language and Quantization Methods.

p05-01.png

Table 4: Inference Time Comparison (ms) for the quantization Methods and the baseline model.

p05-02.png

## 3.5 HOW DOES PRUNING AFFECT OUT-OF-DOMAIN GENERALIZATION?

Our findings (Figure 7) reveal that pruning can positively impact OOD generalization for some languages, while for others, the benefits are limited. Surprisingly, for many languages, including Swahili, the performance of the pruned models remains consistent with or surpasses that of the original dense model up to a sparsity level of 60%, with ≈ 90% for Swahili. However, for languages such as Yoruba, which exhibit a higher level of linguistic complexity, the performance is lower even for the dense model, with an F1 score of around 60%, highlighting the challenge of compressing models with complex linguistic structures.

## 3.6 EFFECTIVENESS OF QUANTIZATION ON MODEL EFFICIENCY

Our results, as shown in Table 3, show that the LLM.int8() quantization method generally outperformed the dynamic quantization method across all languages, with an average decrease in the F1-score of just 4.7%. Moreover, our findings suggest that for some languages, such as Swahili, Luganda, and Hausa, LLM.int8() may be preferable to the original dense model.

Model size reduced varyingly across languages, with dynamic quantization resulting in a 42.44% reduction and LLM.int8() resulting in a 64.08% reduction. There is no one-size-fits-all solution when it comes to quantization. The performance of quantized models depends on various factors, such as the language, the type of data being processed, and the adapted quantization technique.

Table 4 shows that quantization can significantly reduce inference time for all languages. For example, in the case of Amharic, quantization lead to a 50% reduction in inference time compared to the baseline model. Similarly, for Hausa and Swahili, quantization resulted in a 35% and 40% reduction in inference time, respectively. An average reduction of 40.9% for dynamic quantization and 52.3% for LLM.int8() was observed. These findings suggest that quantization effectively optimises small data-pre-trained models for deployment on devices with limited resources.

## 4 CONCLUSION AND FUTURE WORK

This study investigates the effectiveness of pruning, knowledge distillation, and quantization on a small-data language model, AfriBERTa, trained on low-resource languages. Our findings indicate that compression techniques can significantly improve the efficiency and effectiveness of small-data language models. Also, we identify the importance of balancing the attention head and hidden layers when using knowledge distillation to compress small-data language models. Additionally, further experiments with different variations of quantization strategies yield results comparable to the original models. Our study balances compressed small-data language models' efficiency-accuracy tradeoff and generalization capabilities.

However, our work's novelty lies in applying existing compression techniques to a low-resource setting. We do not introduce new techniques or approaches but adapt and evaluate existing methods. Moreover, while NER is a crucial NLP task, a focus for future work is to explore the applicability of our findings to other NLP tasks.

## ACKNOWLEDGEMENTS

We thank the ML Collective community for the generous computational support, as well as helpful discussions, ideas, and feedback on experiments.

## Notes

∗ These authors contributed equally to this work.

1 https://www.bbc.co.uk/ws/languages (scraped up to January 17, 2021)

## REFERENCES

D. Adelani, Jade Abbott, Graham Neubig, Daniel D'Souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, S. Muhammad, Chris C. Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, J. Alabi, Seid Muhie Yimam, Tajuddeen R. Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, V. Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin P. Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, C. Chukwuneke, N. Odu, Eric Peter Wairagala, S. Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane Mboup, D. Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima Diop, A. Diallo, Adewale Akinfaderin, T. Marengereke, and Salomey Osei. Masakhaner: Named entity recognition for african languages. ArXiv, abs/2103.11811, 2021.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O Alabi, Shamsuddeen H Muhammad, Peter Nabende, et al. Masakhaner 2.0: Africa-centric transfer learning for named entity recognition. arXiv preprint arXiv:2210.12391, 2022.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316–3333, 2021.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting Pre-trained Language Models to African Languages via Multilingual Adaptive Fine-Tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336–4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Haoli Bai, Lu Hou, Lifeng Shang, Xin Jiang, Irwin King, and Michael R Lyu. Towards efficient post-training quantization of pre-trained language models. Advances in Neural Information Processing Systems, 35:1405–1418, 2022.

Tianlong Chen, Jonathan Frankle, Shiyu Chang, Sijia Liu, Yang Zhang, Zhangyang Wang, and Michael Carbin. The lottery ticket hypothesis for pre-trained bert networks. In Advances in Neural Information Processing Systems, volume 33, pp. 15834–15846, 2020. URL https://proceedings.neurips.cc/paper/2020/hash/b6af2c9703f203a2794be03d443af2e3-Abstract.html.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Édouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440–8451, 2020.

Tim Dettmers, Mike Lewis, Younes Belkada, and Luke Zettlemoyer. Llm. int8 (): 8-bit matrix multiplication for transformers at scale. arXiv preprint arXiv:2208.07339, 2022.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://aclanthology.org/N19-1423.

David M Eberhard, Gary F Simons, and Charles D Fennig. Ethnologue: languages of the world. dallas, texas: Sil international. Online version: http://www. ethnologue. com, 22, 2019.

Yuanyong Feng, Le Sun, and Yuanhua Lv. Chinese word segmentation and named entity recognition based on conditional random fields models. In Proceedings of the Fifth SIGHAN Workshop on Chinese Language Processing, pp. 181–184, 2006.

Jonathan Frankle and Michael Carbin. The lottery ticket hypothesis: Finding sparse, trainable neural networks. In International Conference on Learning Representations, 2019.

Song Han, Huizi Mao, and William J. Dally. Deep compression: Compressing deep neural network with pruning, trained quantization and huffman coding. arXiv: Computer Vision and Pattern Recognition, 2015.

Geoffrey E. Hinton, Oriol Vinyals, and Jeffrey Dean. Distilling the knowledge in a neural network. ArXiv, abs/1503.02531, 2015.

Xiaoqi Jiao, Yichun Yin, Lifeng Shang, Xin Jiang, Xiao Chen, Linlin Li, Fang Wang, and Qun Liu. Tinybert: Distilling bert for natural language understanding. In Findings, 2019.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. CoRR, abs/1412.6980, 2014.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. Quality at a Glance: An Audit of Web-Crawled Multilingual Datasets. Transactions of the Association for Computational Linguistics, 10:50–72, January 2022. ISSN 2307-387X. doi: 10.1162/tacl_a_00447. URL https://direct.mit.edu/tacl/article/doi/10.1162/tacl_a_00447/109285/Quality-at-a-Glance-An-Audit-of-Web-Crawled.

Zhenzhong Lan, Mingda Chen, Sebastian Goodman, Kevin Gimpel, Piyush Sharma, and Radu Soricut. ALBERT: A Lite BERT for Self-supervised Learning of Language Representations. April 2019. URL https://openreview.net/forum?id=H1eA7AEtvS&utm_campaign=The%20Batch&utm_source=hs_email&utm_medium=email&_hsenc=p2ANqtz-_QwAkpWYd5cbmMTX5gb9_GYEBsWkI_vi0WyIti1i3vzXI7Qw0zTGiLe6VfcuW-v15PRAlZ.

Zhuohan Li, Eric Wallace, Sheng Shen, Kevin Lin, Kurt Keutzer, Dan Klein, and Joey Gonzalez. Train big, then compress: Rethinking model size for efficient training and inference of transformers. In International Conference on machine learning, pp. 5958–5968. PMLR, 2020.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, et al. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pp. 2144–2160, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116–126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. URL https://aclanthology.org/2021.mrl-1.11.

Sumanth Prasanna, Anna Rogers, and Anna Rumshisky. When bert plays the lottery, all tickets are winning. arXiv preprint arXiv:2005.00561v2, May 2020. URL https://arxiv.org/abs/2005.00561v2.

Alaa Renda, Jonathan Frankle, and Michael Carbin. Comparing rewinding and fine-tuning in neural network pruning. arXiv preprint arXiv:2003.02389v1, 2020.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. Distilbert, a distilled version of bert: smaller, faster, cheaper and lighter. ArXiv, abs/1910.01108, 2019.

Erik F Tjong Kim Sang and Fien De Meulder. Introduction to the conll-2003 shared task: language-independent named entity recognition. In Proceedings of the seventh conference on Natural language learning at HLT-NAACL 2003-Volume 4, pp. 142–147, 2003.

Marcelo Treviso, Tao Ji, Jung-uk Lee, Betty van Aken, Qingyun Cao, Marius R Ciosici, Meni Hassid, Kenneth Heafield, Simon Hooker, Pedro Henrique Martins, André FT Martins, Peter Milder, Colin Raffel, Edmund Simpson, Noam Slonim, Niranjan Balasubramanian, Leon Derczynski, and Roy Schwartz. Efficient methods for natural language processing: A survey. arXiv preprint arXiv:2209.00099, 2022. doi: 10.48550/arXiv.2209.00099.

Naigang Wang, Chi-Chun Charlie Liu, Swagath Venkataramani, Sanchari Sen, Chia-Yu Chen, Kaoutar El Maghraoui, Vijayalakshmi Viji Srinivasan, and Leland Chang. Deep compression of pre-trained transformer models. Advances in Neural Information Processing Systems, 35:14140–14154, 2022.

Guangxuan Xiao, Ji Lin, Mickael Seznec, Julien Demouth, and Song Han. Smoothquant: Accurate and efficient post-training quantization for large language models. arXiv preprint arXiv:2211.10438, 2022.

Haonan Yu, Sergey Edunov, Yuandong Tian, and Ari S Morcos. Playing the lottery with rewards and multiple languages: lottery tickets in rl and nlp. arXiv preprint arXiv:1906.02768, 2019.

Yian Zhang, Alex Warstadt, Xiaocheng Li, and Samuel R. Bowman. When Do You Need Billions of Words of Pretraining Data? In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 1112–1125, Online, 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.90. URL https://aclanthology.org/2021.acl-long.90.

## A TRAINING SETUP

## A.1 DATA

The AfriBERTa corpus is a multilingual dataset comprising 11 African languages. The data was primarily sourced from the BBC news and the Common Crawl Corpus (Conneau et al., 2020). Although relatively small at 0.91 GB, it was specifically engineered to present a first-of-its-kind attempt to train a multilingual language model exclusively on low-resource languages. Table 5 shows language-specific information and token details.

The MasakhaNER dataset (Adelani et al., 2021) is used for task-specific compression and evaluation. It is a Named Entity ecognition dataset comprising PER, ORG, LOC, and DATE entities annotated for the 10 African languages. It was used to evaluate the original AfriBERTa model. The languages contained in the dataset are Amharic, Hausa, Igbo, Kinyarwanda, Luganda, Luo, Nigerian Pidgin, Swahili, Wolof, and Yorùbá. Table 7 summarizes the dataset's details, including the languages included in the dataset.

Table 5: AfriBERTa corpus (Ogueji et al., 2021): Size of each language in the dataset covering numbers of sentences, tokens, and uncompressed disk size.

p09-01.png

Table 6: Model architecture details for AfriBERTa-base and AfriBERTa-large.

p09-02.png

## A.2 DATA PREPROCESSING

Similar to the original preprocessing step for the AfriBERTa model (Ogueji et al., 2021), we use the AfriBERTa tokenizer. We also remove lines that are empty or contain only punctuations to ensure that the dataset is clean and contains meaningful text. We also enforce a minimum length restriction by retaining sentences with more than 11 tokens. This step helps to filter out concise sentences that may not provide enough context for the model to learn effectively. Furthermore, we take preprocessing steps significant to the performance of the AfriBERTa model and DistilBERT (Sanh et al., 2019). We use the entire pre-training corpus since it's already a small amount of data of 1GB in size.

## A.3 NER

Adapted from the AfriBERTa experiment setup learning rate: 5e-5 max sequence length: 164 batch size: 16 num' epochs:50

Tokenizer: 'afriberta original tokenizer' (Ogueji et al., 2021) optimizer: Adam (Kingma & Ba, 2014) training seeds: [1, 3, 5]

## B DISTILLATION

We experiment using task-agnostic and task-specific distillation approaches on both the base and significant variants of the AfriBERTa model.

Task-Agnostic Distillation Task-agnostic distillation involves distilling a large pre-trained language model into a smaller model that is not optimized for any specific downstream task. Knowledge from the teacher model was used to pretrain the student model which is then further fine-tuned on a downstream task, in our case here, the NER downstream task.

Task-Specific Distillation The already fine-tuned teacher model was used to teach the already distilled student model on a downstream task. Task-specific distillation involves fine-tuning the pre-trained model on the target task and distilling knowledge from the fine-tuned model into the already distilled pretrained student model.

Table 7: Statistics of MasakhaNER datasets Adelani et al. (2021) including their source, number of sentences in each split, number of annotators, and number of entities of each label type, combined with information on language, family, number of speakers (Eberhard et al., 2019), and African regions. Adapted from (Adelani et al., 2021)

p10-01.png

## B.0.1 TASK AGNOSTIC

Adapted from HuggingFace distillation temperature: [2, 3, 6]

## B.0.2 TASK SPECIFIC

Adapted from TextBrewer.

temperature: 8

## C ADDITIONAL RESULTS REFERENCES FOR DISTILLATION

See table 1 and figures 3 & 4 for references.

## D PRUNING

Unstructured magnitude pruning involves setting a binary mask, M, that determines which weights in the network are pruned based on their magnitude relative to a pruning threshold, t. Specifically, we define the mask M as:

p10-02.png

where W<sub>i,j</sub> is the weight at position (i, j) in the weight matrix, and t is a threshold determined by the desired sparsity level.

## D.1 AVERAGE PERFORMANCES BEFORE AND AFTER FINE-TUNING

This section details the performance scores of all language tasks on all sparsity levels, before and after fine-tuning. See Tables 8 & 9 and Figures 5 & 6 for references.

## D.2 THE IMPACT OF PRUNING ON CROSS-LINGUAL TRANSFER

This section analyses the impact of pruning on the cross-lingual transfer learning capabilities of the AfriBERTa model.

Few-shot learning To evaluate the effectiveness of the AfriBERTa model in capturing linguistic intricacies in "unknown" languages, we fine-tuned it on two low-resource African languages - Fon and Bambara - from MasakhaNER 2.0. Results show that the performances when pruning after fine-tuning were comparable to the performances of the known languages. However, we observed that inference time increased by 2 to 3 times the usual inference time, and performances deteriorated rapidly from 70% sparsity downwards. These observations suggest that the AfriBERTa model might have leveraged linguistic similarities and relationships inherent in languages sharing geographical regions.

Table 8: Pruning before Finetuning: Performance metrics of each language at all sparsity levels

p11-01.png

p12-01.png

Table 9: Pruning after Finetuning: Performance metrics of each language at all sparsity levels

p13-01.png

p14-01.png

Figure 2: A chart of the F1 scores for the best-performing student models and the teacher models across each language in the NER task.

p15-01.png

Figure 3: Performance (F1 score) during task agnostic and task-specific distillation across different languages in the NER task. (a) Task agnostic (b) Task specific

p15-02.png

Knowledge transfer from low-resource to high-resource Our results show that AfriBERTa leverages the linguistic similarities and relationships inherent in languages that share geographical regions (Ogueji et al., 2021). To test this assumption, we performed downstream on a high-resource language, Chinese, from the MSRA NER dataset (Feng et al., 2006). Surprisingly, AfriBERTa performed very strongly, implying that cross-lingual transfer is possible even between languages with no known affiliation. However, inference time is about four times (5–7 sec) the usual time it takes to perform inference on familiar language data.

p16-01.png

p16-02.png

Figure 4: Performance comparison between students and teachers (distillation). (c) Base teacher vs Students (d) Large teacher vs Students

p16-03.png

Figure 5: Pruning before vs after fine-tuning: F1 scores averaged across the performances of each language. (a) Pruning before fine-tuning (b) Pruning after fine-tuning

p16-04.png

p16-05.png

Figure 6: Comparison of how Sparsity Level and Language Groups affect Inference Time. (a) Inference Time wrt Sparsity Level (b) Inference Time wrt Language Groups

Zero-shot learning We further explored the zero-shot transferability of AfriBERTa on an unseen-before language at different levels of sparsity. Our findings reveal that F1 scores ranging between 40% and 60% remain competitive with MasakhaNER 2.0's zero-shot experiments on Afro-XLMR(Alabi et al., 2022), even at 50% sparsity. Predicting on a new language from models trained on languages from the same geographical region seems to perform zero-shot more confidently, consistent with findings in MasakhaNER 2.0's experiments (Adelani et al., 2022). However, we observed a considerable drop in performance at 70% sparsity, indicating that pruning might not be suitable for zero-shot learning in low-resource settings beyond a certain threshold.

p17-01.png

p17-02.png

Figure 7: OOD Generalization: Performances stay consistent with dense models up till 50% sparsity. (a) Mean F1 scores of languages over sparsity levels (b) Distribution of the languages F1-scores over sparsity levels

## D.3 IMPACT OF PRUNING ON INFERENCE TIME

The effect of pruning on inference time is a significant component of our research, and we discovered that when the sparsity level grows, inference time decreases noticeably. However, our investigation in Figure 6 indicated a wide range of inference time disparities, which might be related to variables other than the pruning rate itself. Our findings indicate that language-specific characteristics may have a considerable impact on inference time, as performance indicators showed no true connection with inference time. Further investigation is needed to study the language-specific aspects influencing inference time and to establish the ideal sparsity values for each language, taking both performance metrics and inference time into account.
