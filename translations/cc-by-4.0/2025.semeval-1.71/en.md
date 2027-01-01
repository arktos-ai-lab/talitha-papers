> Source text of "YNWA_PZ at SemEval-2025 Task 11: Multilingual Multi-Label Emotion Classification" by Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi, https://aclanthology.org/2025.semeval-1.71/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## YNWA_PZ at SemEval-2025 Task 11: Multilingual Multi-Label Emotion Classification

Mohammad Sadegh Poulaei, Mohammad Erfan Zare, Mohammad Reza Mohammadi, Sauleh Eetemadi

**Affiliations**  
Mohammad Sadegh Poulaei<sup>1</sup>, Erfan Zare<sup>1</sup>,  
Mohammad Reza Mohammadi<sup>1</sup>, Sauleh Etemadi<sup>2</sup>,  
<sup>1</sup>Iran University of Science and Technology, <sup>2</sup>University of Birmingham,  
, ,  
, 

## Abstract

This paper investigates multilingual emotion classification across three tasks: binary classification, intensity estimation, and cross-lingual emotion detection. To address challenges posed by linguistic diversity and limited annotated data, we explore a range of deep learning approaches, including transformer-based embeddings and traditional classifiers. Following extensive experimentation, language-specific embedding models were selected as the final approach due to their superior capability to capture linguistic and cultural nuances. Evaluations on both high- and low-resource languages demonstrate that this method yields strong performance, achieving competitive macro-average F1 scores across tasks. Notably, in the cross-lingual detection task, our approach secured first-place rankings in Oromo, Tigrinya, and Kinyarwanda, driven by the integration of advanced preprocessing techniques and tailored language modeling. Despite these advances, challenges persist due to data scarcity in underrepresented languages and the inherent complexity of emotional expression. This study underscores the importance of developing robust, language-aware emotion recognition systems and highlights future directions, including the expansion of multilingual datasets and continued refinement of modeling techniques.

## 1 Introduction

The analysis and processing of emotions from textual data have become crucial in understanding human communication across different languages and cultures. This study focuses on the detection and classification of emotions across diverse linguistic contexts, spanning regions from South America to East Asia. Our objective is to categorize emotions into key dimensions, namely sadness, anger, fear, disgust, joy, and surprise, while considering cross-lingual variations and linguistic complexities.

To address these challenges, we structure our study into three distinct tracks: (1) Track A involves binary emotion classification, determining whether a given text expresses a particular emotion; (2) Track B measures the intensity of emotions on a scale from 0 to 3, enabling a more granular understanding of emotional expressions; and (3) Track C explores cross-lingual emotion detection, facilitating insights into emotional patterns across different languages.

Understanding emotions based on textual data plays a pivotal role in various applications, including social media analysis, behavioral research, and the study of emotions' influence on social interactions. Our work contributes to the development of robust emotion recognition systems, enabling better comprehension of multilingual emotional expressions and their implications in computational linguistics.

Despite the significant advancements in emotion classification, several challenges persist. Some languages exhibit highly complex grammatical structures, making it difficult to train effective models. Additionally, the classification of emotions in low-resource languages is hindered by data scarcity and syntactic intricacies. Furthermore, certain machine learning models demonstrate suboptimal performance when applied to multilingual emotion classification, necessitating the development of novel techniques to enhance model adaptability and generalization.

To address these limitations, we present a comprehensive analysis of state-of-the-art methodologies and evaluate their effectiveness across multiple languages. Our findings highlight the critical role of innovative preprocessing techniques, domain adaptation strategies, and transfer learning in improving multilingual emotion classification.

All code implementations, including the models and experimental setups employed in this study, are publicly available on GitHub:<sup>1</sup>. This repository provides full documentation of our methodologies, experimental results, and final model architectures.

## 2 Related Work

Multi-label emotion detection has emerged as a significant task in NLP, particularly for low-resource languages. The task is structured in two main output formats: (1) a binary format, which indicates whether an emotion is present in the text, and (2) an intensity scale ranging from 0 to 3, which represents the strength of the emotion in the text.

Given that this task follows a text classification paradigm, various models have been explored to identify the most effective architectures. A considerable amount of research has focused on evaluating different structures to determine the optimal approach. In (Wang et al., 2016), a combination of LSTM networks and CNNs was explored, where various model configurations were compared based on their F1-score performances. These insights were leveraged to identify suitable model structures for developing a custom model tailored to the specific requirements of this task.

For low-resource languages, text preprocessing plays a crucial role in improving model performance. The work presented in (Muhammad et al., 2023) highlighted the effectiveness of multiple preprocessing algorithms specifically designed for African languages. The study demonstrated that well-structured preprocessing pipelines lead to better text representations, ultimately improving classification accuracy.

Moreover, datasets specifically curated for emotion detection in underrepresented languages have been explored. The datasets presented in (Muhammad et al., 2025a) and (Belay et al., 2025) serve as essential resources for training models and evaluating performance in real-world settings. These datasets enable the training of robust models capable of handling linguistic diversity.

To enhance model performance, modifications to existing architectures have been proposed. Based on the insights from (Wang et al., 2016), additional layers were incorporated into custom models to improve the representation of low-resource languages. This ensures that the models can capture intricate linguistic patterns that might otherwise be overlooked.

## 3 System Overview

In this section, we present a comprehensive overview of our system for multi-label text classification, which integrates various deep learning architectures and machine learning classifiers. The system follows a pipeline that includes text preprocessing, feature extraction using neural network models, and classification through different machine learning algorithms.

## 3.1 Preprocessing

The preprocessing pipeline involves several steps to clean and standardize the text data. These include converting text to lowercase, removing unnecessary whitespace, filtering out special characters, URLs, and emojis by replacing with their textual description, normalizing tokens, performing language-specific tokenization, and removing stopwords. These steps ensure the data is consistent and suitable for NLP tasks.

## 3.2 Feature Extraction

To extract features, we employed a diverse range of models, including LSTM networks, MLMs, and LLMs. The LLMs were fine-tuned using LoRA (Hu et al., 2021), a parameter-efficient tuning method that facilitates task-specific adaptation while maintaining computational efficiency.

The extracted feature vectors were derived using two distinct approaches. The first approach utilized the output from the embedding layer of the models, which captures contextual word representations in a lower-dimensional vector space. The second approach involved extracting the final hidden state of the neural network, which encapsulates high-level semantic information of the text.

## 3.3 Classification Approach

Following feature extraction, we applied multiple classification algorithms to perform the multi-label classification task. One of the classifiers used was the MLP, a feedforward artificial neural network capable of modeling complex relationships between the extracted features and the target labels. Additionally, the system employed XGBoost, a gradient boosting framework renowned for its effectiveness in structured data classification (Chen and Guestrin, 2016). Furthermore, SVMs were utilized as a classification method due to their ability to operate effectively in high-dimensional feature spaces by identifying optimal hyperplanes for classification (Cortes and Vapnik, 1995).

For languages with sufficient pretrained models available using MTEB (Muennighoff et al., 2022), we identified the best-performing embedding model and paired it mainly with SVM as the classifier. This approach leverages the strengths of the pretrained embedding models in capturing language-specific nuances, while the SVM classifier ensures robust performance for multi-label classification. On the other hand, for languages with limited pretrained resources, we utilized the multilingual embedding model "Multilingual E5 large instruct" (Wang et al., 2024) in combination with XGBoost as the classifier. The model, designed to generalize across diverse languages, enabled the system to maintain high performance even in resource-constrained settings.

## 4 Experimental Setup

This section outlines the experimental setup, including data splits, preprocessing, hyperparameter tuning, computational resources, and the tools and libraries used, aiming for reproducibility and transparency. All experiments and evaluation protocols in this work are conducted following the guidelines specified in SemEval-2025 Task 11 (Muhammad et al., 2025b), which establishes the framework for text-based emotion detection.

## 4.1 Data Splits and Usage

The dataset(Muhammad et al., 2025a) was divided into three subsets: training, development (validation), and testing. Specifically, 80% of the training dataset was allocated for training, while the remaining 20% was reserved for validation to facilitate model selection. Once the best-performing model was identified during the validation phase, the entire training and development datasets were combined to retrain the final model. This final model was then evaluated on the test dataset, which was held out during the entire training process to ensure an unbiased assessment of the model's generalization performance. This approach adheres to standard practices in machine learning research to prevent data leakage and ensure robust evaluation (Goodfellow et al., 2016).

## 4.2 Preprocessing

Preprocessing of the dataset was performed using the clean-text library. The preprocessing pipeline involved multiple steps to clean and standardize the text data. Initially, all text was converted to lowercase, and unnecessary whitespace was removed to eliminate redundancy. Special characters, URLs, and emojis were filtered out using regular expressions. Emojis were replaced by their corresponding textual descriptions (e.g., ☺→ "smiling face"). Punctuation was also removed, and tokenization was performed using language-specific tokenizers to ensure optimal segmentation, and stopwords were removed to further reduce noise. These steps ensured the data was clean and consistent across all subsets. Preprocessing was applied consistently to the training, validation, and test datasets to avoid introducing biases or inconsistencies. Such preprocessing steps have been shown to improve the performance of NLP models by reducing noise and simplifying the input representations (Zhang and Wang, 2020).

## 4.3 Hyperparameter Tuning

Hyperparameter tuning used Optuna (Akiba et al., 2019) to optimize SVM and XGBoost hyperparameters. Bayesian optimization balanced exploration and exploitation, with configurations assessed on the validation set. The best configuration was selected based on the performance metric.

## 4.4 Model Training and Optimization

The model fine-tuning with LoRA, and the training of the MLP and XGBoost models, utilized Binary Cross-Entropy (BCE) as the loss function for Tracks A and C, and Cross-Entropy for Track B, owing to its appropriateness for classification tasks. Meanwhile, the training of the SVM model employed hinge loss.Using LoRA, we fine-tuned the Q, K, and V matrices for feature extractor transformer models, as shown in Table 3. Given the unbalanced dataset, a weighted loss approach was employed to ensure that the model adequately learned from all classes. Optimization for fine-tuning deep learning models was performed using the AdamW optimizer, which improves upon the standard Adam optimizer by decoupling weight decay and learning rate updates (Loshchilov and Hutter, 2019). To further enhance training stability and convergence, a cosine annealing learning rate scheduler with restarts(Loshchilov and Hutter, 2017) was employed. This scheduling approach helped adaptively reduce the learning rate over time, facilitating better exploration of the loss landscape and improving generalization. The model was trained for a fixed number of epochs, and early stopping was used to terminate training if the validation performance plateaued, thus avoiding overfitting.

p04-01.png

Table 1: Results across Track A, B, and C showing macro-average F1 scores of Our Model, Paraticipants Best Model scores, Task Dataset Best Model with Baseline(Muhammad et al., 2025a) and rankings.

BP*=result of rank 1 BDP**=best result of dataset paper(Muhammad et al., 2025a) pt***=Portuguese The Best result of dataset paper for Track A is identical to that of Track C.

p04-02.png

Figure 1: Confusion matrices for each language across Tracks A, B, and C.

## 4.5 Tools and Libraries

The implementation of the experiments utilized several state-of-the-art tools and libraries. The deep learning models were implemented and trained using PyTorch (Paszke et al., 2019). For data manipulation and evaluation metrics, Scikit-Learn was employed (Pedregosa et al., 2011). Gradient boosting models were benchmarked using XGBoost (Chen and Guestrin, 2016). Pre-trained transformer models were fine-tuned using Hugging Face Transformers (Wolf et al., 2020). Additionally, the Sentence Transformers library was used to load embedding models (Reimers and Gurevych, 2019)(Reimers and Gurevych, 2020a). These tools and libraries are well-regarded in the machine learning community and were chosen for their reliability and performance.

## 4.6 Computational Resources

Experiments used a Kaggle Tesla P100 GPU for efficient model training, evaluation, and hyperparameter tuning, ensuring reproducibility with comparable hardware.

## 5 Results

Extensive experiments were conducted on multiple models to determine the most effective approach for multi-label emotion detection across various languages. The selected model was trained on datasets corresponding to each language, and its performance was analyzed using the test dataset. The evaluation results are presented in Table 1. More detailed results and additional analysis can be found in the Appendix A.

Notably, our approach achieved first rank in the Oromo, Tigrinya, and Kinyarwanda languages in Track-C of the competition. This strong performance highlights the effectiveness of the use of language-specific model embeddings tailored to the linguistic characteristics of each language.

A comparison of our findings with reference studies (Muhammad et al., 2025a) highlights the effectiveness of our approach. By leveraging domain-specific model embeddings, our models were able to bridge the gap in emotion classification for low-resource languages.

Table 2 highlights key limitations in the model's contextual understanding. For instance, the model misidentified fear with sadness in "I'm just numb," due to an oversimplified link between numbness and fear, showing lexical misinterpretation without context. Another example shows the model's failure to recognize temporal contrast in "at the time," missing the current sadness implied by past indifference, indicating a need for deeper semantic processing. In the third example, the model detected sadness and fear in a father's terminal illness revelation but missed anger and surprise embedded contextually, particularly the implicit anger towards "she" who knew about the cancer and the surprise of receiving life-altering news before a significant event, revealing deficiencies in extracting emotional implications from complex narratives.

Figure 1 presents the pooled confusion matrices for Tracks A, B, and C, highlighting the classification performance and misclassifications across different intensity levels and languages.

p05-01.png

Table 2: Error Analysis Table of language English for track A

## 6 Conclusion

This study presented a comprehensive examination of multilingual multi-label emotion detection, addressing binary classification, intensity estimation, and cross-lingual detection tasks. Our findings indicate that language-specific embedding models, when paired with classifiers such as SVM and XGBoost, offer a robust approach to capturing the nuanced linguistic and cultural features inherent in diverse textual data. The experimental results, measured in competitive macro-average F1 scores, underscore the potential of these tailored models to bridge performance gaps, particularly in low-resource languages where data scarcity and complex grammatical structures present significant challenges.

The significance of this research lies in its demonstration that integrating innovative preprocessing techniques with state-of-the-art embedding models can lead to substantial improvements in emotion recognition performance. This has broad implications for applications in social media analysis, behavioral research, and other domains where understanding nuanced emotional expressions is crucial.

Nonetheless, current limitations in multilingual emotion analysis include the lack of annotated data for underrepresented languages and challenges in capturing nuanced emotional expressions, both of which hinder model performance. Future research should prioritize expanding multilingual datasets, improving preprocessing techniques, and developing new architectures to boost model generalization and adaptability. Fine-tuning models for low-resource languages could also enhance emotion detection accuracy, advancing the field and creating more effective, language-aware emotion recognition systems.

## Notes

1 https://github.com/YNWA-PZ/SemEval2025-task11

2 natural language processing

3 Long Short-Term Memory

4 Convolutional Neural Networks

5 Multilingual Language Models

6 Large Language Models

7 Low-Rank Adaptation

8 Multi-Layer Perceptron

9 Massive Text Embedding Benchmark

## References

Amine Abdaoui, Mohamed Berrimi, Mourad Oussalah, and Abdelouahab Moussaoui. 2021. Dziribert: a pre-trained language model for the algerian dialect. arXiv preprint arXiv:2109.12346.

Marah Abdin, Jyoti Aneja, Hany Awadalla, Ahmed Awadallah, Ammar Ahmad Awan, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Jianmin Bao, Harkirat Behl, Alon Benhaim, Misha Bilenko, Johan Bjorck, Sébastien Bubeck, Martin Cai, Qin Cai, Vishrav Chaudhary, Dong Chen, Dongdong Chen, and 110 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. Preprint, arXiv:2404.14219.

David Adelani. 2023a. bert-base-multilingual-cased-finetuned-kinyarwanda. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-kinyarwanda.

David Adelani. 2023b. xlm-roberta-large-finetuned-kinyarwanda. https://huggingface.co/Davlan/xlm-roberta-large-finetuned-kinyarwanda.

Meta AI. 2025. Llama 3.2 1b instruct model. https://github.com/meta/llama.A fine-tuned version of the Llama 3.2 model optimized for instruction-following tasks.

Takuya Akiba, Shotaro Sano, Toshihiko Yanase, Takeru Ohta, and Masanori Koyama. 2019. Optuna: A next-generation hyperparameter optimization framework. Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 2623–2631.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Zakaria Benmounah, Abdennour Boulesnane, Abdeladim Fadheli, and Mustapha Khial. 2023. Sentiment analysis on algerian dialect with transformers. Applied Sciences, 13(20):11157.

José Cañete, Gabriel Chaperon, Rodrigo Fuentes, JouHui Ho, Hojin Kang, and Jorge Pérez. 2020. Spanish pre-trained bert model and evaluation data. In PML4DC at ICLR 2020.

Branden Chan, Stefan Schweter, and Timo Möller. 2020. German's next language model. Preprint, arXiv:2010.10906.

Tianqi Chen and Carlos Guestrin. 2016. Xgboost: A scalable tree boosting system. In Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining, pages 785–794. ACM.

Aaron Chibb. 2023. German_semantic_sts_v2. https://huggingface.co/aari1995/German_Semantic_STS_V2.

Kevin Clark, Minh-Thang Luong, Quoc V Le, and Christopher D Manning. 2020. Electra: Pre-training text encoders as discriminators rather than generators. In International Conference on Learning Representations (ICLR).

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. CoRR, abs/1911.02116.

Corinna Cortes and Vladimir Vapnik. 1995. Supportvector networks. Machine Learning, 20(3):273–297.

Zihang Dai, Guokun Lai, Yiming Yang, and Quoc V. Le. 2020. Funnel-transformer: Filtering out sequential redundancy for efficient language processing. Preprint, arXiv:2006.03236.

Davlan. 2025. Bert base multilingual cased fine-tuned on amharic. https://huggingface.co/Davlan/bert-base-multilingual-cased-finetuned-amharic. Accessed: 2025-02-24.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: pre-training of deep bidirectional transformers for language understanding. CoRR, abs/1810.04805.

Konstantin Dobler and Gerard de Melo. 2023. Focus: Effective embedding initialization for monolingual specialization of multilingual models. Preprint, arXiv:2305.14481.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Languageagnostic bert sentence embedding. Preprint, arXiv:2007.01852.

Ricardo Filho. 2023. bert-base-portuguese-cased-nli-assin-2. https://huggingface.co/ricardo-filho/bert-base-portuguese-cased-nli-assin-2.

Kamel Gaanoun, Abdou Mohamed Naira, Anass Allak, and Imade Benelallam. 2023. Darijabert: a step forward in nlp for the written moroccan dialect.

Ian Goodfellow, Yoshua Bengio, and Aaron Courville. 2016. Deep Learning. MIT Press.

Daniel Heinz. 2023. e5-base-sts-en-de: A bilingual text embedding model for english and german. Hugging Face Model Hub. Accessed: 2025-02-25.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, and Weizhu Chen. 2021. Lora: Low-rank adaptation of large language models. arXiv preprint arXiv:2106.09685. iampanda. 2024. zpoint-large-embedding-zh. https://huggingface.co/iampanda/zpoint_large_embedding_zh.

Ananya Joshi, Aditi Kajale, Janhavi Gadre, Samruddhi Deode, and Raviraj Joshi. 2022. L3cube-mahasbert and hindsbert: Sentence bert models and benchmarking bert sentence representations for hindi and marathi. arXiv preprint arXiv:2211.11187.

Per E Kummervold, Javier De la Rosa, Freddy Wetjen, and Svein Arne Brygfjeld. 2021. Operationalizing a national digital library: The case for a norwegian transformer model. In Proceedings of the 23rd Nordic Conference on Computational Linguistics (NoDaLiDa), pages 20–29, Reykjavik, Iceland (Online). Linköping University Electronic Press, Sweden.

Yurii Laba, Volodymyr Mudryi, Dmytro Chaplynskyi, Mariana Romanyshyn, and Oles Dobosevych. 2023. Contextual embeddings for Ukrainian: A large language model approach to word sense disambiguation. In Proceedings of the Second Ukrainian Natural Language Processing Workshop (UNLP), pages 11–19, Dubrovnik, Croatia. Association for Computational Linguistics.

Chankyu Lee, Rajarshi Roy, Mengyao Xu, Jonathan Raiman, Mohammad Shoeybi, Bryan Catanzaro, and Wei Ping. 2024. Nv-embed: Improved techniques for training llms as generalist embedding models. arXiv preprint arXiv:2405.17428.

Mike Lewis, Yinhan Liu, Naman Goyal, Marjan Ghazvininejad, Abdelrahman Mohamed, Omer Levy, Veselin Stoyanov, and Luke Zettlemoyer. 2019. BART: denoising sequence-to-sequence pre-training for natural language generation, translation, and comprehension. CoRR, abs/1910.13461.

Shiyu Li, Yang Tang, Shizhe Chen, and Xi Chen. 2024. Conan-embedding: General text embedding with more and better negative samples. Preprint, arXiv:2408.15710. lier007. 2023. xiaobu-embedding-v2: A text embedding model. Hugging Face Model Hub. Accessed: 2025-02-25.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692.

Ilya Loshchilov and Frank Hutter. 2017. Sgdr: Stochastic gradient descent with warm restarts. Preprint, arXiv:1608.03983.

Ilya Loshchilov and Frank Hutter. 2019. Decoupled weight decay regularization. International Conference on Learning Representations.

Rui Melo. 2023. bert-large-portuguese-cased-sts. https://huggingface.co/rufimelo/bert-large-portuguese-cased-sts.

Benjamin Minixhofer. 2023. roberta-large-wechsel-ukrainian. https://huggingface.co/benjamin/roberta-large-wechsel-ukrainian.

Isabelle Mohr, Markus Krimmel, Saba Sturua, Mohammad Kalim Akram, Andreas Koukounas, Michael Günther, Georgios Mastrapas, Vinit Ravishankar, Joan Fontanals Martínez, Feng Wang, and 1 others. 2024. Multi-task contrastive learning for 8192-token bilingual text embeddings. arXiv preprint arXiv:2402.17016.

Niklas Muennighoff, Nouamane Tazi, Loïc Magne, and Nils Reimers. 2022. Mteb: Massive text embedding benchmark. arXiv preprint arXiv:2210.07316.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ayele, Saif M Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023. Semeval-2023 task 12: sentiment analysis for african languages (afrisenti-semeval). arXiv preprint arXiv:2304.06845.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, and 29 others. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages. Preprint, arXiv:2502.11926.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, and 2 others. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Jianmo Ni, Gustavo Hernández Ábrego, Noah Constant, Ji Ma, Keith B. Hall, Daniel Cer, and Yinfei Yang. 2021. Sentence-t5: Scalable sentence encoders from pre-trained text-to-text models. Preprint, arXiv:2108.08877.

Rodrigo Nogueira, Wei Yang, Jimmy Lin, and Kyunghyun Cho. 2019. Document expansion by query prediction. Preprint, arXiv:1904.08375.

Finbarrs Oketunji. 2024a. pmmlv2-fine-tuned-hausa. https://huggingface.co/0xnu/pmmlv2-fine-tuned-hausa.

Finbarrs Oketunji. 2024b. pmmlv2-fine-tuned-igbo. https://huggingface.co/0xnu/pmmlv2-fine-tuned-igbo.

Serry Taiseer Sibaee Omer Nacar, Anis Koubaa and Lahouari Ghouti. 2025. Gate: General arabic text embedding for enhanced semantic textual similarity with hybrid loss training. Submitted to COLING 2025.

Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer, James Bradbury, Gregory Chanan, Trevor Killeen, Zeming Lin, Natalia Gimelshein, Luca Antiga, and 1 others. 2019. Pytorch: An imperative style, high-performance deep learning library. Advances in Neural Information Processing Systems, 32.

Fabian Pedregosa, Gaël Varoquaux, Alexandre Gramfort, Vincent Michel, Bertrand Thirion, Olivier Grisel, Mathieu Blondel, Peter Prettenhofer, Ron Weiss, Vincent Dubourg, and 1 others. 2011. Scikit-learn: Machine learning in python. Journal of Machine Learning Research, 12:2825–2830.

Alec Radford, Jeffrey Wu, Rewon Child, David Luan, Dario Amodei, Ilya Sutskever, and 1 others. 2019. Language models are unsupervised multitask learners. OpenAI blog, 1(8):9.

Rasyosef. 2025a. Llama 3.2 1b fine-tuned on amharic. https://huggingface.co/rasyosef/Llama-3.2-1B-Amharic. Accessed: 2025-02-24.

Rasyosef. 2025b. Roberta amharic text embedding (medium). https://huggingface.co/rasyosef/roberta-amharic-text-embedding-medium. Accessed: 2025-02-24.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020a. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020b. Making monolingual sentence embeddings multilingual using knowledge distillation. Preprint, arXiv:2004.09813.

Manuel Romero. 2023. multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e. https://huggingface.co/mrm8488/multilingual-e5-large-ft-sts-spanish-matryoshka-768-64-5e.

Ali Safaya, Moutasem Abdullatif, and Deniz Yuret. 2020. KUISAIL at SemEval-2020 task 12: BERTCNN for offensive speech identification in social media. In Proceedings of the Fourteenth Workshop on Semantic Evaluation, pages 2054–2059, Barcelona (online). International Committee for Computational Linguistics.

Stefan Schweter. 2020. electra-base-ukrainian-cased-discriminator. https://huggingface.co/lang-uk/electra-base-ukrainian-cased-discriminator. sentence transformers. 2024. all-minilm-l12-v2. https://huggingface.co/sentence-transformers/all-MiniLM-L12-v2.

Artem Snegirev, Maria Tikhonova, Anna Maksimova, Alena Fenogenova, and Alexander Abramov. 2025. The russian-focused embedders' exploration: rumteb benchmark and russian embedding model design. Preprint, arXiv:2408.12503.

Fábio Souza, Rodrigo Nogueira, and Roberto Lotufo. 2020. BERTimbau: pretrained BERT models for Brazilian Portuguese. In 9th Brazilian Conference on Intelligent Systems, BRACIS, Rio Grande do Sul, Brazil, October 20-23 (to appear).

Saba Sturua, Isabelle Mohr, Mohammad Kalim Akram, Michael Günther, Bo Wang, Markus Krimmel, Feng Wang, Georgios Mastrapas, Andreas Koukounas, Andreas Koukounas, Nan Wang, and Han Xiao. 2024. jina-embeddings-v3: Multilingual embeddings with task lora. Preprint, arXiv:2409.10173.

Akshita Sukhlecha. 2024. Bhasha-embed-v0. Hugging Face.

Gemma Team. 2024a. Gemma.

Qwen Team. 2024b. Qwen2.5: A party of foundation models.

Jin Wang, Liang-Chih Yu, K Robert Lai, and Xuejie Zhang. 2016. Dimensional sentiment analysis using a regional cnn-lstm model. In Proceedings of the 54th annual meeting of the association for computational linguistics (volume 2: Short papers), pages 225–230.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2023. Improving text embeddings with large language models. arXiv preprint arXiv:2401.00368.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, and 1 others. 2020. Transformers: State-of-the-art natural language processing. Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45.

Rasy Yosef. 2025. Bert amharic text embedding (medium). https://huggingface.co/rasyosef/bert-amharic-text-embedding-medium. Accessed: 2025-02-24.

Dun Zhang, Jiacheng Li, Ziyang Zeng, and Fulong Wang. 2025. Jasper and stella: distillation of sota embedding models. Preprint, arXiv:2412.19048.

Li Zhang and Jun Wang. 2020. A comprehensive guide to text data preprocessing. Journal of Data Science, 12:45–67.

Xin Zhang, Yanzhao Zhang, Wen Xie, Mingxin Li, Ziqi Dai, Dingkun Long, Pengjun Xie, Meishan Zhang, Wenjie Li, and Min Zhang. 2024. Gme: Improving universal multimodal retrieval by multimodal llms. Preprint, arXiv:2412.16855.

## A Model Selection

The training dataset of Track A was utilized for model selection, where it was split into an 80/20 ratio to create a training set and a validation set. Several models were evaluated on this split to identify the optimal model based on performance metrics such as recall, precision, and F1-score. The model that achieved the best balance across these metrics was selected as the final model and applied consistently across all three tracks—A, B, and C. A detailed comparative analysis of the performance of different models for each language is presented in Table 3, where each row corresponds to a specific language and includes results for multiple models, with columns reporting recall, precision, and F1-score for each.

Table 3 provides a comprehensive comparison of the models' performance for each language, aiding in the selection of the final model applied to Tracks A, B, and C.

Table 3: Performance comparison of models for different languages

p10-01.png

Continued from previous page

p11-01.png

Continued from previous page

p12-01.png

Continued from previous page

p13-01.png

Continued from previous page

p14-01.png
