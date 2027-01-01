> Source text of "UoB-NLP at SemEval-2025 Task 11: Leveraging Adapters for Multilingual and Cross-Lingual Emotion Detection" by Frances Adriana Laureano De Leon, Yixiao Wang, Yue Feng, Mark Lee, https://aclanthology.org/2025.semeval-1.207/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## UoB-NLP at SemEval-2025 Task 11: Leveraging Adapters for Multilingual and Cross-Lingual Emotion Detection

Frances Adriana Laureano De Leon, Yixiao Wang, Yue Feng, Mark Lee

**Affiliations**  
Frances Laureano De Leon and Yixiao Wang and Yue Feng and Mark G. Lee  
University of Birmingham  
Birmingham B15 2TT

## Abstract

Emotion detection in natural language processing is a challenging task due to the complexity of human emotions and linguistic diversity. While significant progress has been made in high-resource languages, emotion detection in low-resource languages remains underexplored. In this work, we address multilingual and cross-lingual emotion detection by leveraging adapter-based fine-tuning with multilingual pre-trained language models. Adapters introduce a small number of trainable parameters while keeping the pre-trained model weights fixed, offering a parameter-efficient approach to adaptation. We experiment with different adapter tuning strategies, including task-only adapters, target-language-ready task adapters, and language-family-based adapters. Our results show that target-language-ready task adapters achieve the best overall performance, particularly for low-resource African languages with our team ranking 7th for Tigrinya, and 8th for Kinyarwanda in Track A. In Track C, our system ranked 3rd for Amharic, and 4th for Oromo, Tigrinya, Kinyarwanda, Hausa, and Igbo. Our approach outperforms large language models in 11 languages and matches their performance in four others, despite our models having significantly fewer parameters. Furthermore, we find that adapter-based models retain cross-linguistic transfer capabilities while requiring fewer computational resources compared to full fine-tuning for each language.

## 1 Introduction

Emotion detection in Natural Language Processing (NLP) remains a challenging task due to the complexity and nuance of human emotions. Language is often used in subtle and intricate ways to express emotion (Wiebe et al., 2005; Mohammad and Kiritchenko, 2018) making emotion detection difficult not only for humans but also for state-of-the-art machine learning models. Accurately identifying emotions in text has broad applications across various fields, including commerce, public health, disaster response, and policymaking (Mohammad et al., 2018), making continued research in this area essential. Emotion detection can take different forms, such as identifying the emotions of the speaker, determining what emotion a piece of text conveys, or detecting emotions evoked in a reader (Mohammad, 2023). While significant progress has been made in high-resource languages like English and Spanish, emotion detection in low-resource languages remains underexplored.

This work focuses on multilingual and cross-lingual emotion detection, in which the goal is to predict the perceived emotions of a speaker based on a given sentence or short text snippet. This task presents several challenges. First, its multilingual and cross-lingual nature complicates emotion detection due to linguistic diversity. This diversity arises not only from the wide range of language families included in the datasets we use, but also from the varied sources used to compile the datasets (Muhammad et al., 2025a). Secondly, emotions are subjective and influenced by cultural norms, making it difficult to standardise emotion labels across languages (Van Woensel and Nevil, 2019). Thirdly, multiple emotions can coexist within a single text, requiring models to handle multi-label classification effectively.

To address these challenges, we leverage adapter-based fine-tuning and multilingual language models. Adapters are parameter-efficient and modular components that introduce a small number of trainable parameters while keeping the pre-trained model weights fixed (Houlsby et al., 2019). We investigate different adapter tuning strategies, incorporating both multilingual and cross-lingual approaches to improve model performance. Our results indicate that target-language-ready task adapters outperform standard fine-tuning methods. Additionally, using adapters with multilingual Pre-trained Language Models (PLMs) yields better performance than Large Language Models (LLMs) for many of the languages (Muhammad et al., 2025a). However, we also recognise challenges in applying the adapter approach to low-resource languages, where PLMs have limited pretraining data, and note its constraints in higher-resource languages.

Our contributions include:

Evaluating different adapter-based approaches for multilingual and cross-lingual emotion detection.

Investigating the impact of language-family-based adapter tuning on model performance.

Our code and trained adapters will be publicly available on GitHub to support further research in this area

## 2 Related Literature

As text-based communication continues to grow, extracting emotions from text has become a key area of research (Maruf et al., 2024). While sentiment analysis has been widely studied, it primarily categorises text into broad classes such as positive, negative, and neutral sentiment (Muhammad et al., 2025a). In contrast, emotion detection aims to identify finer-grained emotions such as anger, fear, joy, and sadness, aligning with discrete emotion models like Ekman's six basic emotions (Ekman, 1992) and Plutchik's Wheel of Emotions (Plutchik, 1980). Most emotion detection research has been conducted in high-resource languages such as English, Spanish, and Arabic (Maruf et al., 2024; Mohammad et al., 2018), with some studies exploring Hindi, Bangla, and code-mixed languages like Hindi-English, Punjabi-English, and Dravidian-English (Maruf et al., 2024). However, challenges remain, particularly for low-resource languages. These include limited dataset availability, the ambiguity of emotional boundaries (necessitating multi-label classification), and the difficulty of detecting emotions from text alone (Deng and Ren, 2023).

To address these challenges, we leverage adapters—lightweight modules that allow for efficient fine-tuning of language models without modifying their original parameters (Houlsby et al., 2019). Adapters are inserted within the layers of a frozen model and trained to learn task-specific representations, making them effective for low-resource and multilingual settings (Houlsby et al., 2019; Pfeiffer et al., 2020b). Previous work has shown that multilingual transformer models such as mBERT and XLM-RoBERTa perform poorly in low-resource languages, but adapters help mitigate these limitations (Pfeiffer et al., 2020b). The standard adapter paradigm involves training Language Adapters (LAs) on unlabelled data with a Masked Language Modelling (MLM) objective, while Task Adapters (TAs) are trained on labelled task-specific data in a source language (Pfeiffer et al., 2020b; Parovic et al., 2023). For cross-lingual transfer, the task adapter is trained on top of a frozen source language adapter and later used for inference by swapping in a target language adapter. This approach enhances transferability but does not fully bridge the performance gaps in low-resource languages. Recent studies have introduced target-language-ready task adapters, which train the task adapter by cycling through multiple language adapters, improving generalisation across languages (Parovic et al., 2023). Another approach, phylogeny-inspired adapter training, incorporates linguistic relationships by structuring adapters according to language families, improving cross-lingual transfer (Faisal and Anastasopoulos, 2022). Phylogeny-based adapter tuning has also been applied to multilingual sentiment analysis in African languages (Alam et al., 2023). Building on these approaches, we explore whether combining target-language-ready task adapters with the idea of training the adapters per language family, enhances emotion detection across diverse languages. We do this because languages within the same family often share structural and lexical similarities, potentially making cross-lingual transfer more effective compared to languages from different families (Faisal and Anastasopoulos, 2022). Based on this, we train task adapters using language-family groupings to leverage these shared features, aiming to enhance knowledge transfer and improve performance within related languages. We evaluate our models on the BRIGHTER (Muhammad et al., 2025a) and EthioEmo (Belay et al., 2025) datasets, which spans a broad set of languages, including many that are underrepresented in NLP research (Muhammad et al., 2025a).

## 3 Experimental Setup

We conduct experiments using the SemEval-2025 Task 11 (Muhammad et al., 2025b) emotion detection datasets (Muhammad et al., 2025a; Belay et al., 2025). The datasets have predefined training, development, and test splits. The development sets are used for hyperparameter tuning and model selection, while the test sets are used for the final evaluation. The development sets are not used for training final models or adapters. SemEval Task 11 consists of three tracks, of which we participate in two: Track A, which focuses on multi-label emotion detection, and Track C, which involves cross-lingual emotion detection. In both tracks, the objective is to determine whether each of six emotions—joy, sadness, fear, anger, surprise, and disgust—is present in the text. (For English and Afrikaans there are only five emotions.) All experiments are conducted using xlm-roberta-base and afro-xlmr-base.

The organisers provide a baseline which we use as a reference. Additionally, we establish our own baseline by fine-tuning xlm-roberta-base and afro-xlmr-base individually for each language. These baselines serve as comparison points, and their results are presented in Table 1. We perform four main experiments. The first experiment follows the original adapter setup, where a task adapter is trained stacked on an LA, where the parameters are frozen. The source language selected for this setup is Spanish. We choose Spanish, rather than English, because it is both one of the most high-resource languages in the dataset, and it contains all 6 emotion labels. Additionally, we utilise the SemEval-2018 Task 1 dataset in Spanish to augment the emotion data for this experiment, ensuring the training of a robust TA. During inference, the TA trained on Spanish emotion data is stacked on a LA corresponding to the target language. The second experiment investigates a task-only setup, where task adapters are trained for emotion detection without LAs. The third experiment involves training target-language-ready task adapters (TLR), following the approach of Parovic et al. (2023), in which a task adapter is trained using all available LAs corresponding to all the languages in the dataset. The fourth experiment focuses on language-family target-language-ready task adapters (lang-fam TLR), where TAs are trained using the previously described TLR cycling method, but only cycling through the LAs of languages within the same family. Figure 1 provides an overview of the language families considered in this work. Figure 2 illustrates the adapter setup within the transformer, which is applied in the TLR, and lang-fam TLR adapter experiments. We use the HuggingFace Transformers and AdapterHub (Pfeiffer et al., 2020a) libraries for model training and evaluation.

p03-01.png

Figure 1: Languages used in this study and their partitioning into language families for adapter training.

## 4 Methodology

Our approach consists of two key stages: LA training and TA training. We use pre-existing LAs for English, Spanish, German, Arabic, Chinese, Swahili, Hindi, and Russian, all available through the AdapterHub library (Pfeiffer et al., 2020a). For most other languages, we train new LAs, except for Romanian and Emakhuwa, due to resource limitations. In total, our experiments involve 27 LAs.

LAs are trained using the OSCAR dataset (Ortiz Su'arez et al., 2020, 2019) for languages such as Portuguese and Amharic, while Wikipedia (Foundation) is used for low-resource African languages. Training follows prior work, with each LA trained for 100 epochs or 100,000 steps. The batch size is set to 8, the learning rate to 1e-5, and the maximum sequence length to 256. For low-resource languages, training is conducted for 30,000 steps. We use a bottleneck size of 16 of the adapters. Task adapters are trained by stacking them on top of the LAs, while keeping the parameters of both the base model and the LA frozen during training. A bottleneck size of 16 is also used, consistent with prior work. For TLR TAs, training is conducted using all LAs relevant to the dataset and experimental setup.

## 5 Results

The best-performing model for emotion detection in our experiments was the TLR-TA, using XLM-RoBERTa-base for non-African languages and Afro-XLMR-base for African languages (see Tables 1 and 2).

p04-01.png

Table 1: Track A results for all languages included in our experiments. Model names ending in target_TA refer to target-language ready adapters. LA_t refers to LA for some target language.

p04-02.png

Table 2: Track C results for all languages included in our experiments. Model names ending in target_TA indicate target-language-ready adapters. We exclude the esp score because we trained the TA using the Spanish language LA.

p05-01.png

Figure 2: Illustration of a multilingual task adapter (TA) with a target language-ready (TLR) module at a single PLM layer. The diagram shows language adapters (LAs) for K target languages alongside the emotion detection TA. This method is from Parovic et al. (2023).

However, performance varied across languages. In Track A, our system ranked 7th for Kinyarwanda, 8th for Tigrinya, 11th for Hausa, 12th for Amharic, and Oromo. In Track C, it ranked 3rd for Amharic, and 4th for Oromo, Tigrinya, Kinyarwanda, Hausa, and Igbo. These results suggest that our approach was particularly effective for low-resource African languages.

While our system showed moderate overall performance, it outperformed LLMs in 11 languages under a few-shot setting. In four additional languages, it achieved performance on par with LLMs, despite being significantly smaller and more computationally efficient (Muhammad et al., 2025a). LLMs are trained on large-scale web data and are considerably larger in size, but they continue to struggle in low-resource settings. This is likely due to the limited presence of many languages in online data, which affects the models' ability to generalise across diverse linguistic contexts. Our use of adapters enables efficient parameter sharing and supports cross-linguistic performance while requiring fewer computational resources compared to full fine-tuning for each language. These results suggest that using adapters with smaller pre-trained language models remains a relevant and effective approach, particularly in low-resource scenarios.

The best model was selected based on development set performance during the competition. However, when evaluated on the test set, some models performed better than expected, while others underperformed. This discrepancy may be due to overfitting to the development set, differences in data distribution between the development and test sets, or varying levels of pretraining exposure to certain languages. Performance also varied depending on the type of adapter used. The task-only adapters performed best for Igbo, Pidgin, Tatar, and Emakhuwa, while the TLR task adapters achieved the highest scores for 14 languages. The Family-based task adapters performed best for two Arabic languages, two Romance languages, and Slavic languages. In our experiments, the traditional TA stacked on an LA for the target language performed poorly, except in the case of Xhosa. In all cases, using TLR adapters performed similarly to or better than fine-tuning a PLM per language while retaining multilingual transfer capabilities.

These results demonstrate that adapters provide a modular and efficient approach to multilingual NLP. A single base model can be adapted for different tasks and languages by inserting lightweight modules, reducing the need for extensive retraining. The findings align with previous research, reinforcing adapters as a flexible and scalable alternative to full-model fine-tuning.

## 6 Conclusion

Adapters offer a parameter-efficient method for training models in multiple languages for a given task. They are lightweight and allow language models to be applied to different tasks and languages without altering the original model weights. This approach is effective for cross-lingual transfer, outperforming the baseline in 28 languages and achieving strong results in multilingual emotion detection across 16 languages. Furthermore, using adapters with pre-trained language models continues to improve performance over LLMs in mid- and low-resource languages. Future research will examine the use of prompt tuning methods with LLMs to assess their potential for specialised tasks and low-resource languages.

## 7 Ethical considerations

Adapters enhance multilingual performance, but rely on pre-trained models that may introduce biases. These biases can affect specific languages, dialects, or groups, which requires further evaluation and mitigation. Although adapters are effective for medium- and low-resource languages, performance gaps persist compared to high-resource languages, requiring improvement without reinforcing digital inequalities. This study covers a limited set of languages, leaving many low-resource languages underrepresented.

## Acknowledgments

The computations described in this paper were performed using the University of Birmingham's BEAR Cloud service, which provides flexible resource for intensive computational work to the University's research community. See http://www.birmingham.ac.uk/bear for more details.

## Notes

1 https://github.com/francesita/Adapters-EmoDetection-SemEval2025

2 https://huggingface.co/

3 https://adapterhub.ml/

## References

Md Mahfuz Ibn Alam, Ruoyu Xie, Fahim Faisal, and Antonios Anastasopoulos. 2023. GMNLP at SemEval-2023 Task 12: Sentiment Analysis with Phylogeny-Based Adapters. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1172–1182, Toronto, Canada. Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the Capabilities of Large Language Models for Multi-label Emotion Understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Jiawen Deng and Fuji Ren. 2023. A Survey of Textual Emotion Recognition and Its Challenges. IEEE Transactions on Affective Computing, 14(1):49–67.

Paul Ekman. 1992. An argument for basic emotions. Cognition and Emotion, 6(3-4):169–200.

Fahim Faisal and Antonios Anastasopoulos. 2022. Phylogeny-Inspired Adaptation of Multilingual Models to New Languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 434–452, Online only. Association for Computational Linguistics.

Wikimedia Foundation. Wikimedia Downloads.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin de Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-Efficient Transfer Learning for NLP. ArXiv, abs/1902.00751.

Abdullah Al Maruf, Fahima Khanam, Md. Mahmudul Haque, Zakaria Masud Jiyad, Muhammad Firoz Mridha, and Zeyar Aung. 2024. Challenges and Opportunities of Text-Based Emotion Detection: A Survey. IEEE Access, 12:18416–18450.

Saif Mohammad. 2023. Best Practices in the Creation and Use of Emotion Lexicons. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1825–1836, Dubrovnik, Croatia. Association for Computational Linguistics.

Saif Mohammad, Felipe Bravo-Marquez, Mohammad Salameh, and Svetlana Kiritchenko. 2018. SemEval-2018 Task 1: Affect in Tweets. In Proceedings of the 12th International Workshop on Semantic Evaluation, pages 1–17, New Orleans, Louisiana. Association for Computational Linguistics.

Saif Mohammad and Svetlana Kiritchenko. 2018. Understanding Emotions: A Dataset of Tweets to Study Interactions between Affect Categories. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D M A Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M Mohammad. 2025a. BRIGHTER: BRIdging the Gap in Human-Annotated Textual Emotion Recognition Datasets for 28 Languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat,

Alexander Panchenko, Yi Zhou, and Saif M Mohammad. 2025b. SemEval Task 11: Bridging the Gap in Text-Based Emotion Detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Pedro Javier Ortiz Su'arez, Laurent Romary, and Benoit Sagot. 2020. A Monolingual Approach to Contextualized Word Embeddings for Mid-Resource Languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1703–1714, Online. Association for Computational Linguistics.

Pedro Javier Ortiz Su'arez, Benoit Sagot, and Laurent Romary. 2019. Asynchronous pipelines for processing huge corpora on medium to low resource infrastructures. Proceedings of the Workshop on Challenges in the Management of Large Corpora (CMLC-7) 2019. Cardiff, 22nd July 2019, page 9 – 16, Mannheim. Leibniz-Institut f"ur Deutsche Sprache.

Marinela Parovic, Alan Ansell, Ivan Vulić, and Anna Korhonen. 2023. Cross-Lingual Transfer with Target Language-Ready Task Adapters. In Findings of the Association for Computational Linguistics: ACL 2023, pages 176–193, Toronto, Canada. Association for Computational Linguistics.

Jonas Pfeiffer, Andreas Rücklé, Clifton Poth, Aishwarya Kamath, Ivan Vulić, Sebastian Ruder, Kyunghyun Cho, and Iryna Gurevych. 2020a. AdapterHub: A Framework for Adapting Transformers. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 46–54, Online. Association for Computational Linguistics.

Jonas Pfeiffer, Ivan Vulić, Iryna Gurevych, and Sebastian Ruder. 2020b. MAD-X: An Adapter-Based Framework for Multi-Task Cross-Lingual Transfer. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 7654–7673, Online. Association for Computational Linguistics.

Robert Plutchik. 1980. Chapter 1 - A GENERAL PSYCHOEVOLUTIONARY THEORY OF EMOTION. In Robert Plutchik and Henry Kellerman, editors, Theories of Emotion, pages 3–33. Academic Press.

Lieve Van Woensel and Nissy Nevil. 2019. What if your emotions were tracked to spy on you? Technical report, European Parliamentary Research Service.

Janyce Wiebe, Theresa Wilson, and Claire Cardie. 2005. Annotating Expressions of Opinions and Emotions in Language. Language Resources and Evaluation, 39:165–210.
