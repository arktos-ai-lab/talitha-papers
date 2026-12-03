> Source text of "Adapting to the Low-Resource Double-Bind: Investigating Low-Compute Methods on Low-Resource African Languages" by Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi, https://arxiv.org/abs/2303.16985, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## ADAPTING TO THE LOW-RESOURCE DOUBLE-BIND: INVESTIGATING LOW-COMPUTE METHODS ON LOW-RESOURCE AFRICAN LANGUAGES

Colin Leong, Herumb Shandilya, Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Joel Mathew, Abdul-Hakeem Omotayo, Oreen Yousuf, Zainab Akinjobi, Chris Chinenye Emezue, Shamsudeen Muhammad, Steven Kolawole, Younwoo Choi, Tosin Adewumi

**Affiliations**  
∀*, Colin Leong1, Herumb Shandilya∗, Bonaventure F. P. Dossou 2,3,4,14, Atnafu Lambebo Tonja5,  
Joel Mathew6, Abdul-Hakeem Omotayo 7, Oreen Yousuf∗, Zainab Akinjobi 8,  
Chris Chinenye Emezue 9,14, Shamsudeen Muhammad 10, Steven Kolawole 11,  
Younwoo Choi 12, Tosin Adewumi13  
∗Masakhane NLP, 1University of Dayton, 2Center for Intelligent Machines, McGill University, 3Mila Quebec AI Institute,  
4Lelapa AI, 5Instituto Polit´ecnico Nacional, 6USC Information Sciences Institute, 7University of California, Davis  
8New Mexico State University,9 Technical University of Munich, 10University of Porto, 11ML Collective,  
12University of Toronto, 13ML Group, Lule˚a University of Technology,14Lanfrica.

## ABSTRACT

Many natural language processing (NLP) tasks make use of massively pre-trained language models, which are computationally expensive. However, access to high computational resources added to the issue of data scarcity of African languages constitutes a real barrier to research experiments on these languages. In this work, we explore the applicability of low-compute approaches such as language adapters in the context of this low-resource double-bind. We intend to answer the following question: do language adapters allow those who are doubly bound by data and compute to practically build useful models? Through fine-tuning experiments on African languages, we evaluate their effectiveness as cost-effective approaches to low-resource African NLP. Using solely free compute resources, our results show that language adapters achieve comparable performances to massive pre-trained language models which are heavy on computational resources. This opens the door to further experimentation and exploration on full-extent of language adapters capacities.

## 1 INTRODUCTION AND MOTIVATION: ADAPTING TO THE LOW-RESOURCE DOUBLE-BIND PROBLEM

Ahia et al. (2021) coined the term low-resource double-bind to describe the co-occurrence of data limitations and compute resource constraints. Especially in the African setting, this double limitation often occurs because most people do not have access to compute resources like GPUs and TPUs to construct different research projects that require more and more computational resources. The other limitation is the availability of datasets: African languages account for a small fraction of available language resources, and NLP research rarely considers them (Nekoto et al., 2020). This has a big impact on researchers working on different NLP tasks for African languages. In this study, we embrace this double limitation and investigate computationally efficient methods under low-data and compute conditions that will enable the researchers to work on different NLP tasks for African languages without being limited to the dataset and computational resources. We seek to answer if, and how, these can be used to build useful models for different NLP tasks. We focus specifically on training language and task adapters Pfeiffer et al. (2020) and evaluating them on downstream Named Entity Recognition (NER) tasks.

## 1.1 UNIQUE CHALLENGES FOR DOUBLE-BIND MODEL TRAINING

Training under the double-bind scenario introduces a number of unique challenges. For example, using free compute limits the size of the model, dataset; and it leads to the length of training. Resource limits may cause training runs to timeout, putting wall-clock limits on training.

## 1.2 LANGUAGE ADAPTERS, TASK ADAPTERS AND ADAPTERHUB

Fine-tuning all or a majority of a pre-trained model needs a lot of computational resources and also it depends on the availability of the dataset for the specific task which is the problem in the African context. Pfeiffer et al. (2020) introduced AdapterHub, which is a central repository for pre-trained adapter modules. Adapters refers to a set of newly introduced weights, typically within the layers of a transformer model. Adapters provide an alternative to fully fine-tuning the model for each downstream task while maintaining performance. Adapters also have the benefit of requiring as little as 1MB of storage space per task (Houlsby et al., 2019). Rather than pre-training a large language model, a language adapter can be pre-trained for each language. Adapter modules are parameter-efficient, sustainable, and achieve near SOTA results on low-resource and cross-lingual tasks (Houlsby et al., 2019; He et al., 2021). In this work, we leverage Adapter-based tuning for African languages because it has been shown to mitigate forgetting issues better than fine-tuning, as it yields representations with less deviation from those generated by the original pre-training (He et al., 2021). Moreover, Adapter fine-tuning does not take a lot of time because of its lightweight nature: we believe this will be one of the main advantages for people who are highly limited with computational resources.

## 2 CURRENT STATUS AND RESULTS: COMMUNITY MODEL TRAINING USING FREE RESOURCES

We ran a collaborative project, where community volunteers used free resources (i.e., Google Colab) to pre-train language adapters for several African languages, then used those language adapters to fine-tune on the MasakhaNER 1.0 and 2.0 datasets (Adelani et al., 2021; 2022b), to determine how much benefit the language adapters would provide. We used Weights and Biases (Biewald, 2020) for experiment tracking and analysis. Community Members were told not to use any computing resources that would not be available to a graduate student in Africa with limited funds.

## 2.1 INITIAL EXPERIMENTS: PRE-TRAIN LANGUAGE ADAPTERS AND FINE-TUNE ON NER

For our initial experiments, we concentrated on creating a pipeline to evaluate monolingual language adapters. We used default settings taken from AdapterHub examples, and pre-trained monolingual language-adapter modules using roberta-base as the base model. Each language adapter was then used to perform downstream NER tasks on the respective language. Each language adapter is pre-trained using the MAFAND-MT dataset, the largest MT benchmark dataset for African languages in the news domain, covering 21 languages (Adelani et al., 2022a). We used target-language sentences to pre-train monolingual language adapters, and fine-tuning on NER was performed using both MasakhaNER (1.0 and 2.0) datasets. To compare and evaluate the performance using language adapters in a downstream task, we conducted a baseline experiment by fine-tuning roberta-base pre-trained language model. Information about dataset splits has been presented and detailed in Table 1.

## 3 RESULTS AND FUTURE WORKS

In this section, we discuss the experimental results of our approach and future works.

## 3.1 ADAPTERS ENABLE RAPID ITERATION

In Table 2, we present the results of two experiments, across 12 African Languages:

p03-01.png

Table 1: Languages with ISO 639-2 Code. Language adapter training data was taken from the MAFAND dataset. NER fine-tuning and Evaluation data was taken from the MasakhaNER and MasakhaNER 2.0 datasets.

p03-02.png

Table 2: Results for averaged eval and predict F1 scores by language.

Baseline NER: setup where roberta-base has been used to directly perform NER downstream (fine-tuning and evaluation) using MasakhaNER 1.0 and 2.0.

Adapter NER: setup where we first of all trained a language adapter based on roberta-base, then used the latter to perform downstream NER task.

Our initial results (Table 2) with language adapters show comparable average performance to roberta-base finetuned on the NER downstream task: this demonstrates that it is indeed feasible to train a monolingual language adapter in African low-resource settings, only with free computational resources while achieving comparable performance to massive pre-trained language model which requires a lot of computational resources.

Given how rapidly adapters can be trained and re-trained, it is possible to conduct rapid and iterative experiments. Therefore, there are many experiments we further wish to explore:

Extending experiments to Other Base Models: We will extend our experiments to several massive multilingual pre-trained language models like XLM-R (Conneau et al., 2020), but also to Afro-centric language models like AfroLM (Dossou et al., 2022), AfriBERTa (Ogueji et al., 2021), and AfroXLMR (Alabi et al., 2022). This will allow direct comparison with previous benchmarks on MasakhaNER datasets.

Alleviating Low-Data Issues with Phylogeny-based Methods: We will analyze how phylogeny-based adapter training affects performance. Faisal & Anastasopoulos (2022) carried this task out on other, non-African, low-resource languages. As training individual language adapters have proved to be time-efficient, we hope that training adapters on multiple, linguistically similar, languages yields better results.

Quantifying Performance Improvement Tradeoffs vs Dataset Size: Given how quickly adapters can be trained, we can determine ratios of optimal data size to maximize performance. Power usage would have to be analyzed in this context as well.

Other low-compute methods: In addition to the AdapterHub paradigm, we wish to comparatively analyze other low-compute methods such as Geiping & Goldstein (2022)

## 4 CONCLUSION

We built a pipeline for analyzing low-compute methods on low-resource languages. Initial results suggest that language adapter modules can be quickly and easily trained on entirely free resources such as Google Colab, opening the door to further experimentation and exploration. We hope to conduct further rounds of experiments and release both trained models and best practices for practical training of models when constrained by both low-data and low-compute.

## Notes

∀To represent the whole Masakhane community.

## REFERENCES

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pp. 3053-3070, Seattle, United States, July 2022a. Association for Computational Linguistics. doi: 10.18653/v1/2022.naacl-main.223. URL https://aclanthology.org/2022.naacl-main.223.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pp. 4488-4508, Abu Dhabi, United Arab Emirates, December 2022b. Association for Computational Linguistics. URL https://aclanthology.org/2022.emnlp-main.298.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale

Akinfaderin, Tendai Marengereke, and Salomey Osei. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9: 1116-1131, 2021. doi: 10.1162/tacl a 00416. URL https://aclanthology.org/2021.tacl-1.66.

Orevaoghene Ahia, Julia Kreutzer, and Sara Hooker. The low-resource double bind: An empirical study of pruning for low-resource machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2021, pp. 3316-3333, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.findings-emnlp.282. URL https://aclanthology.org/2021.findings-emnlp.282.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pp. 4336-4349, Gyeongju, Republic of Korea, October 2022. International Committee on Computational Linguistics. URL https://aclanthology.org/2022.coling-1.382.

Lukas Biewald. Experiment tracking with weights and biases, 2020. URL https://www.wandb.com/. Software available from wandb.com.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pp. 8440-8451, Online, July 2020. Association for Computational Linguistics. doi: 10.18653/v1/2020.acl-main.747. URL https://aclanthology.org/2020.acl-main.747.

Bonaventure F. P. Dossou, Atnafu Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. AfroLM: A self-active learning-based multilingual pre-trained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pp. 52-64, Abu Dhabi, United Arab Emirates (Hybrid), December 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.sustainlp-1.11.

Fahim Faisal and Antonios Anastasopoulos. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 434-452, Online only, November 2022. Association for Computational Linguistics. URL https://aclanthology.org/2022.aacl-main.34.

Jonas Geiping and Tom Goldstein. Cramming: Training a language model on a single gpu in one day, 2022. URL https://arxiv.org/abs/2212.14034.

Ruidan He, Linlin Liu, Hai Ye, Qingyu Tan, Bosheng Ding, Liying Cheng, Jiawei Low, Lidong Bing, and Luo Si. On the effectiveness of adapter-based tuning for pre-trained language model adaptation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pp. 2208-2222, Online, August 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021.acl-long.172. URL https://aclanthology.org/2021.acl-long.172.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. Parameter-efficient transfer learning for NLP. In Kamalika Chaudhuri and Ruslan Salakhutdinov (eds.), Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pp. 2790-2799. PMLR, 09-15 Jun 2019. URL https://proceedings.mlr.press/v97/houlsby19a.html.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, et al. Participatory research for low-resourced machine translation: A case study in african languages. arXiv preprint arXiv:2010.02353, 2020.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. Small data? no problem! exploring the viability of pre-trained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pp. 116-126, Punta Cana, Dominican Republic, November 2021. Association for Computational Linguistics. doi: 10.18653/v1/2021. mrl-1.11. URL https://aclanthology.org/2021.mrl-1.11.

Jonas Pfeiffer, Andreas Rücklé, Clifton Poth, Aishwarya Kamath, Ivan Vulić, Sebastian Ruder, Kyunghyun Cho, and Iryna Gurevych. Adapterhub: A framework for adapting transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020): Systems Demonstrations, pp. 46-54, Online, 2020. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/2020.emnlp-demos.7.
