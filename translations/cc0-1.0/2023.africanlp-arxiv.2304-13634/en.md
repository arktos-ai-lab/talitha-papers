> Source text of "HausaNLP at SemEval-2023 Task 12: Leveraging African Low Resource TweetData for Sentiment Analysis" by Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh, https://arxiv.org/abs/2304.13634, licensed https://creativecommons.org/publicdomain/zero/1.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## HausaNLP at SemEval-2023 Task 12: Leveraging African Low Resource TweetData for Sentiment Analysis

Saheed Abdullahi Salahudeen, Falalu Ibrahim Lawan, Ahmad Mustapha Wali, Amina Abubakar Imam, Aliyu Rabiu Shuaibu, Aliyu Yusuf, Nur Bala Rabiu, Musa Bello, Shamsuddeen Umaru Adamu, Saminu Mohammad Aliyu, Murja Sani Gadanya, Sanah Abdullahi Muaz, Mahmoud Said Ahmad, Abdulkadir Abdullahi, Abdulmalik Yusuf Jamoh

**Affiliations**  
Saheed Abdullahi Salahudeen1, Falalu Ibrahim Lawan1, Ahmad Mustapha Wali2,  
Amina Abubakar Imam3, Aliyu Rabiu Shuaibu4, Aliyu Yusuf5, Nur Bala Rabiu6,  
Musa Bello1, Shamsuddeen Umaru Adamu1, Saminu Mohammad Aliyu6,  
Murja Sani Gadanya6, Sanah Abdullahi Muaz6, Mahmoud Said Ahmad,  
Abdulkadir Abdullahi7, Abdulmalik Yusuf Jamoh8  
∀HausaNLP, 1Kaduna State University, 2University of Bucharest, 3University of Abuja,  
4Nile University, 5Universiti Teknologi PETRONAS, 6Bayero University Kano,  
7Shehu Shagari College of Education, 8Ahmadu Bello University, Zaria  


## Abstract

We present the findings of SemEval-2023 Task 12, a shared task on sentiment analysis for low-resource African languages using Twitter dataset. The task featured three subtasks; subtask A is monolingual sentiment classification with 12 tracks which are all monolingual languages, subtask B is multilingual sentiment classification using the tracks in subtask A and subtask C is a zero-shot sentiment classification. We present the results and findings of subtask A, subtask B and subtask C. We also release the code on github. Our goal is to leverage low-resource tweet data using pretrained Afro-xlmr-large, AfriBERTa-Large, Bert-base-arabic-camelbert-da-sentiment (Arabic-camelbert), Multilingual-BERT (mBERT) and BERT models for sentiment analysis of 14 African languages. The datasets for these subtasks consists of a gold standard multi-class labeled Twitter datasets from these languages. Our results demonstrate that Afro-xlmr-large model performed better compared to the other models in most of the languages datasets. Similarly, Nigerian languages: Hausa, Igbo, and Yoruba achieved better performance compared to other languages and this can be attributed to the higher volume of data present in the languages.

## 1 Introduction

Social media offers an opinionated platform of data content on many topics of interest, such as product reviews, feedback on purchases or services, political interest, etc., that is dynamically created by users in different languages. Sentiment analysis in many languages is required due to the need for effective classification of these contents. However, the majority of research on sentiment analysis has been done in high-resource languages (Jha et al., 2016; Vilares et al., 2016; Heikal et al., 2018; Elhadad et al., 2019; Abdullahi et al., 2021; Carvalho and Plastino, 2021) while several low-resource African languages receive little attention in Natural Language Processing (NLP) application due to insufficient of publicly available data. Although, recently, some considerable efforts are made for the development of sentiment analysis for some low-resource African languages (Devlin et al., 2018; Yimam et al., 2020; Ogueji et al., 2021; Abubakar et al., 2021; Muhammad et al., 2022), nonetheless, sentiment analysis for low-resourced African languages still is a misrepresented research area.

The AfriSenti shared task 12 (Muhammad et al., 2023b) aims at building sentiment analysis for 14 low-resource African languages using a Twitter dataset which include Hausa, Yoruba, Igbo, Nigerian Pidgin from Nigeria, Amharic, Tigrinya, and Oromo from Ethiopia, Swahili from Kenya and Tanzania, Algerian Arabic dialect from Algeria, Kinyarwanda from Rwanda, Twi from Ghana, Mozambique Portuguese from Mozambique and Moroccan Arabic/Darija from Morocco. The task featured the following subtasks: Subtask A (Monolingual Sentiment Classification): Given a training document, analyze the sentiment classification of 12 individual African languages. Subtask B (Multilingual Sentiment Classification): Given a training document, analyze the sentiment classification of multiple languages using the languages in task A. Subtask C (Zero-Shot Sentiment Classification): Given evaluation data only, analyze the sentiment classification of only two African languages.

In this paper, we demonstrate our approach to tackling the concerns raised in SemEval Task 12 as well as the obstacles posed by low-resource languages (Muhammad et al., 2023a). We used the Bert, AfriBERTa_large and Afro-xlmr-large model to facilitate the classification of tweets using a monolingual, multilingual and zero shot approach. The rest of the paper is organized as follows. Section 2 is the related works. Section 3 describes the proposed approach. Experimentation and evaluation are discussed in section 4, while section 5 draws some conclusions and discusses some directions for future work.

## 2 Related Work

Sentiment Analysis is the process of generating positive or negative sentiment from data using computational techniques, and to some extent is capable of predicting and classifying tempers such as excitement, anger, and sadness(Fortin and Chaib-Draa, 2019). Sentiment and emotion are considered to be related, (Akhtar et al., 2019)therefore, the process of assigning polarity to text and emotion among others has become a prevalent task in NLP. (Moore and Barnes, 2020). Hence, sentiment analysis is to generate opinions based on a given input provided by users (McCann et al., 2018), the current campaign in NLP is that sentiment analysis is extensively adopted for opinion mining to collect information about users from different fields of a particular aspect.

(Abubakar et al., 2021) authors use a machine learning approach to combine English and Hausa features to measure classification performance and create a more precise sentiment classification process. (Yimam et al., 2020; Ogueji et al., 2021) demonstrated that training is feasible with less than 1GB of text to build a competitive multilingual language model. Their results show that "smalldata" technique which uses languages that are similar to one another may occasionally be more effective than combined training on big datasets with high-resource languages.

Although sentiment analysis has been extensively used in many high-resource languages like English and French just to mention a few, little attention is paid to African low-resource languages. (Muhammad et al., 2022) presented the first extensive human-annotated Twitter sentiment dataset for the Hausa, Igbo, Nigerian-Pidgin, and Yoruba languages—the four most widely spoken in Nigeria—consisting of roughly 30,000 annotated tweets per language (and 14,000 for Nigerian-Pidgin) and a sizable portion of code-mixed tweets. For these low-resource languages, they suggested text collecting, filtering, processing, and labeling techniques that let us build datasets. They used a variety of pre-trained models and transfer methods. They discovered that the most effective methods are language-specific models and language-adaptive fine-tuning.

## 3 Shared Task Description

The AfriSenti-SemEval Shared Task 12 is based on a collection of Twitter datasets in 14 African languages for sentiment classification. Participants are provided with a training dataset and are required to make a prediction using multiclass sentiment classification. It consists of three sub-tasks: Monolingual sentiment classification, multilingual sentiment classification, and zero-shot sentiment classification. In this paper, we concentrate on all the three subtasks with a total of 14 languages.

## 3.1 Subtask A: Monolingual Sentiment Classification

For this subtask, we used a single language for sentiment classification. Given training data in a target language, we determine the polarity of a tweet in the target language (positive, negative, or neutral). If a tweet conveys both a positive and negative sentiment, whichever is the stronger sentiment should be chosen. This subtask consists of 12 African languages: Hausa, Yoruba, Igbo, Nigerian-Pidgin, Amharic, Algerian Arabic, Moroccan Arabic/Darija, Swahili, Kinyarwanda, Twi, Mozambican Portuguese, Xitsonga (Mozambique dialect). For this subtask, the dataset is split into 70% training and 30% validation. We select an individual language, fine-tune the models with the provided training data, and fine-tune several hyper-parameters to obtain the optimal performances using only 2 models: Afro-xlmr-large and Bert-base-arabic-camelbert-da-sentiment. Afro-xlmr-large is used in all the languages with the exception of Darija and Algerian Arabic and this is because Afro-xlmr-large model was not trained using the two languages, therefore, we used the Bert-base-arabic-camelbert-da-sentiment for these 2 languages.

## 3.2 Subtask B: Multilingual Sentiment Classification

Given combined training data from Subtask-A (Track 1 to 12), we determine the polarity of a tweet in the target language (positive, negative, or neutral). For this subtask, the multilingual dataset is split into three parts: 90% training, 5% each for validation and test set. The three-part split allows for a more robust evaluation of the model, avoids overfitting, and produces a better estimate of the model's generalization performance. We implemented only 1 model for this subtask: Afroxlmr-large-ner-masakhaner-1.0-2.0 and this is because the model was trained using almost all the African languages.

## 3.3 Subtask C: Zero Shot Classification

Zero-shot learning is a type of machine learning that allows a model to perform a task on a new data point without having been trained on any data points from that class. As given in Subtask C, working with languages that have limited resources. Zero-shot learning can be used to classify the sentiment of text in two non-labelled African languages, Tigrinya and Oromo. The implementation of zero-shot learning for sentiment analysis is to use a multilingual language model like AfroXLM-R, which has been pre-trained on a large corpus of text from multiple African languages. The pre-trained language model, would learn to understand the underlying patterns in language across the different languages and use this knowledge to classify text in the 2 new languages.

However, limitations such as the reliance on language similarity and the assumption that the learned representations can transferable across languages might cause it to underperform due to the fact that the target language can be significantly different from the languages in the pre-training corpus (Wang and Jiang, 2021)

## 3.4 Dataset Description

The AfriSenti dataset is a collection of Twitter datasets for sentiment analysis of African languages. The dataset used for the AfriSenti-SemEval 2023 shared task 12 consists of 14 languages: Hausa, Yoruba, Igbo, Nigerian-Pidgin, Amharic, Algerian Arabic, Moroccan Arabic/Darija, Swahili, Kinyarwanda, Twi, Mozambican Portuguese, Setswana, isiZulu, Tigrinya, Xitsonga, and Oromo. The datasets are gold standard with multi-class labels (positive, negative, and neutral). Each tweet is annotated by three annotators following the annotation guidelines in (Mohammad, 2016) as shown in Table 1 and Figure 1. Table 1 shows the distribution of the languages datasets, sentiment labels, and sizes.

## 4 Proposed Approach

In this section, we describe our proposed approach for the SemEval shared task i.e leveraging low-resource tweet data for sentiment analysis of African languages. Our goal is to identify the sentiment classification of low-resource African languages using AfriBERTa-large, BERT-base-multilingual-cased and Afro-xlmr-large models. We have also shared the code on github.

## 4.1 Models Description

## 4.1.1 Afro-xlmr-large

Afro-xlmr-large (Alabi et al., 2022) was created by Masked Language Modelling (MLM) adaptation of XLM-R-large model on 17 African languages (Afrikaans, Amharic, Hausa, Igbo, Malagasy, Chichewa, Oromo, Nigerian Pidgin, Kinyarwanda, Kirundi, Shona, Somali, Sesotho, Swahili, isiXhosa, Yoruba and isiZulu), covering the major African language families and 3 high resource languages (Arabic, French, and English). Afro-xlmr-large is used to facilitate sentiment classification of tweets in the low-resource African languages included in the AfriSenti shared task 12. The motivation behind using Afro-xlmr-large is that it is a multilingual model that is adapted to cover a wide range of African languages, including low-resource ones. The multilingual model was created to help overcome the challenge of insufficient data in low-resource languages. However, one potential weakness of Afro-xlmr-large is that it may not perform as well in sentiment analysis tasks for languages that are not included in the model and the model usually requires large amounts of computational resources which is a limiting factor.

## 4.1.2 BERT

Bert language model (Bidirectional Encoder Representations from Transformers) was introduced by researchers from Google in 2018 and has become a popular and effective approach in natural language processing tasks such as sentiment analysis, named entity recognition and question-answering (Devlin et al., 2018). Bert has achieved state-of-the-art performance in various benchmarks, and its pre-training on large corpora of text has shown to be effective in capturing contextual information of words. However, one limitation of Bert is its computational cost and memory requirements. The model architecture is complex, and training on large amounts of data can be computationally expensive and time-consuming. Another limitation is its vulnerability to adversarial attacks, where small perturbations in the input text can lead to significant changes in the output prediction. Bert has shown to be effective in capturing the nuances and complexities of language, especially in languages with rich morphology and syntax. (Inoue et al., 2021) used Bert-based models trained on Arabic text data and achieved state-of-the-art performance on Arabic sentiment analysis benchmarks. Similarly, Afro-XLMR-large (Alabi et al., 2022) and MasakhaNER-1.0/2.0 (Adelani et al., 2021) used Bert-based models for named entity recognition and achieved high accuracy on African language datasets. We experiment with multiple pre-trained BERT based models to competitively select the best across the datasets:

p04-01.png

Table 1: Distribution of tweets across Languages. Showing the balance distribution of various tweets across the 14 languages for Monolingual Subtask A, Multilingual Subtask B and Zero Shot Subtask C

p04-02.png

Figure 1: Distribution of Tweets Across Languages. We show the graphical comparison of the various tweets across the 12 Languages for Monolingual Subtask A

Bert-base-arabic-camelbert-da-sentiment : Bert-base-arabic-camelbert-da-sentiment (Inoue et al., 2021) is a collection of BERT models pre-trained on Arabic texts with different sizes and variants. Arabic Sentiment Tweet Dataset (ASTD) (Nabil et al., 2015), an Arabic Speech-Act and Sentiment Corpus of Tweets (ArSAS) (Elmadany et al., 2018) and SemEval datasets are used for fine-tuning the model.

Afroxlmr-large-ner-masakhaner-1.0-2.0 : masakhane/afroxlmr-large-ner-masakhaner-1.0-2.0 (Adelani et al., 2021) is a Named Entity Recognition (NER) model for 21 African languages. Specifically, this model is a Davlan/afro-xlmr-large model that was fine-tuned on an aggregation of African language datasets obtained from two versions of MasakhaNER dataset i.e. MasakhaNER 1.0 and MasakhaNER 2.0. One major advantage of using this model is that it has been trained on a wide range of African languages and has been fine-tuned on datasets specific to those languages. This means that it is well-suited for analysing sentiment in African languages, which can be challenging for other models as Bert is trained on Arabic language and Afroxmlr-large does not cover 5 other languages.

Multilingual Bert (mBERT) : mBERT (Devlin et al., 2018) is a multilingual version of BERT pretrained on top 104 large language dataset from Wikipedia. It uses Masked Language Modeling (MLM).

AfriBERTa-Large : The AfriBERTa-Large (Ogueji et al., 2021) is trained on mBERT using 11 African languages namely, Afaan Oromoo (also called Oromo), Amharic, Gahuza (a mixed language containing Kinyarwanda and Kirundi), Hausa, Igbo, Nigerian Pidgin, Somali, Swahili, Tigrinya and Yorùbá. It outperformed mBERT and XLM-R on several languages and is very competitive overall.

p05-01.png

Table 2: Subtasks Hyper-Parameter Set

Table 3 reports the results of the Large Language Models (LLMs) using Weighted F1 metric. Extensive experiments were carried out before selecting the best across the datasets and subtasks. Afro-XLMR-Large Performed best in most of the languages. Also Notably is Bert-base-arabic-camelbert-da-sentiment performance in arabic based datasets.

## 5 Experiment and Evaluation

This section describes the experimental and evaluation settings for our proposed approach for the SemEval- 2023 Task 12.

## 5.1 Experimental Settings

The 3 subtasks use different training and testing size. We fine-tune the models with the provided training data and tune several hyper-parameters to obtain the optimal performances as shown in Table 2. Subtask C uses the same hyper parameters as Subtask A.

All subtasks will be evaluated using standard evaluation metric of weighted F1.

## 6 Results and Discussion

Table 3 represents the performance of the 14 African languages evaluated by the weighted F1 metric.

For the monolingual subtask, the best dataset performance across the Pre-trained models is the Hausa language with an Average of 74.50%, followed by Igbo and Yoruba with 71.32% and 64.55.% respectively. In terms of model performance, each of the pre-trained model performed best in at least one of the monolingual dataset. However, Afro-xlmr-Large ranked highest in best performances in 7 monolingual datasets, followed by AfriBERTa-Large and Arabic-Camelbert with 3 and 2 best performances respectively. BERT and mBERT with least best performances of 1 each.

p06-01.png

Table 3: Sentiment Classification Performance for the Three Subtasks. Subtask A - Monolingual, Subtask B - Multilingual and Subtask C - Zero Shot. *Afroxlmr-large-ner-masakhaner-1.0-2.0 version of Afroxlmr is used for the Multilingual Dataset. **Bert-base-arabic-camelbert-da-sentiment

It is noteworthy that Arabic-Camelbert pre-trained model performed best in Darija and Moroccan Arabic due to the fact that it was originally trained in Arabic datasets. Likewise for Afro-xlmr-Large and AfriBERTa-Large which were largely trained in several Afro-centric datasets.

For multilingual subtask, Afro-xlmr-Large also performed best. This is much expected since the dataset is composed of all the 12 languages in the Monolingual subtask. The impressive 69.50% performance is also attributed to the large volume of dataset. AfriBERTa-Large performance was also impressive with 69.30% just 0.20% difference. This performance shows that there's a potential for building a cross-lingual model for a more advanced NLP system.

For zero shot subtask, with two datsets, AfriBERTa-Large and Afro-xlmr-Large share the top spots with each emerging best in 1 of the tracks. AfriBERTa-Large dominated the Tigrinya zero shot track with an impressive 62.50% performance. While Afro-xlmr-Large still claim another excellent performance on Oromo dataset track with 46.20% as the best score.

Lastly, to average the performance across all the three subtasks, Afro-xlmr-Large came top with overall top score of 62.26%. It was trailed behind by AfriBERTa-Large with 60.53%. mBERT, Arabic-CamelBERT and BERT coming distant third with 59.53.00%, fourth with 56.35% and fifth with 53.12% respectively.

## 6.1 Ablation Study

We further perform an ablation study to attribute the reason for the performance across the datasets and subtasks. For Monolingual, the Xitsonga language achieved the least best performance with a weighted F1 of 50.3%. While Hausa achieved the best of the bests performance with 81.00%.

As shown in Table 1, the Xitsonga language has a smaller volume of data of just 804 training size and thus the lower performance. While Hausa has 14172 and achieved a superior performance across all the five pre-trained models. Therefore, we are of the opinion that there is a correlation between performance and volume of data for a given language. There is better performance when implemented in languages with larger datasets than in smaller dataset.

## 7 Conclusion and Future Work

In this paper, we presented our system description for the SemEval shared task on sentiment analysis for low-resource African languages using Twitter dataset. The task consists of three sub-tasks: Monolingual, Multilingual, and Zero-Shot. Several pretrained LLMs were used for fine-tuning. Afro-xlmr-large performed relatively best across the three subtasks coming top in 9 out of 15. AfriBERTa came top in 4, while Bert-base-arabic-camelbert-da-sentiment performed best in arabic datasets of Darija and Algerian Arabic. BERT and mBERT also manage to came top in 1 task each. Experimental results demonstrated that Nigerian languages: Hausa, Igbo and Yoruba achieved better performance compared to other languages due to the higher volume of data present in the languages. Our results indicate that deep learning are effective in sentiment classification in the African language given the right data, model and training. For future work, to incorporate other data sources such as moview reviews or news articles for generalizability. We also recommend fine tuning for specific individual languages to incorporate linguistic features specific to each language, such as idioms or colloquialisms.

## Acknowledgements

We would like to acknowledge the support of HausaNLP Management for providing us with the Google Colab GPU Premium Version.

## Notes

1 https://github.com/afrisenti-semeval

2 https://github.com/ahmadmwali/SemEval-AfriSenti

## References

Saheed Salahudeen Abdullahi, Sun Yiming, Shamsuddeen Hassan Muhammad, Abdulrasheed Mustapha, Ahmad Muhammad Aminu, Abdulkadir Abdullahi, Musa Bello, and Saminu Mohammad Aliyu. 2021. Deep sequence models for text classification tasks. In 2021 International Conference on Electrical, Communication, and Computer Engineering (ICECCE), pages 1–6. IEEE.

Amina Imam Abubakar, Abubakar Roko, Aminu Muhammad Bui, and Ibrahim Saidu. 2021. An enhanced feature acquisition for sentiment analysis of english and hausa tweets. International Journal of Advanced Computer Science and Applications, 12(9).

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. MasakhaNER: Named Entity Recognition for African Languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Md Shad Akhtar, Dushyant Singh Chauhan, Deepanway Ghosal, Soujanya Poria, Asif Ekbal, and Pushpak Bhattacharyya. 2019. Multi-task learning for multi-modal emotion recognition and sentiment analysis. arXiv preprint arXiv:1905.05812.

Jesujoba O Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to african languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349.

Jonnathan Carvalho and Alexandre Plastino. 2021. On the evaluation and combination of state-of-the-art features in twitter sentiment analysis. Artificial Intelligence Review, 54:1887–1936.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2019. Sentiment analysis of arabic and english tweets. In Web, Artificial Intelligence and Network Applications: Proceedings of the Workshops of the 33rd International Conference on Advanced Information Networking and Applications (WAINA-2019) 33, pages 334–348. Springer.

A Elmadany, Hamdy Mubarak, and Walid Magdy. 2018. Arsas: An arabic speech-act and sentiment corpus of tweets. OSACT, 3:20.

Mathieu Pagé Fortin and Brahim Chaib-Draa. 2019. Multimodal sentiment analysis: A multitask learning approach. In ICPRAM, pages 368–376.

Maha Heikal, Marwan Torki, and Nagwa El-Makky. 2018. Sentiment analysis of arabic tweets using deep learning. Procedia Computer Science, 142:114–122.

Go Inoue, Bashar Alhafni, Nurpeiis Baimukan, Houda Bouamor, and Nizar Habash. 2021. The interplay of variant, size, and task type in arabic pre-trained language models. arXiv preprint arXiv:2103.06678.

Vandana Jha, GR Shreedevi, P Deepa Shenoy, and KR Venugopal. 2016. Generating multilingual subjectivity resources using english language. Int. J. Comput. Appl, 152(9):41–47.

Bryan McCann, Nitish Shirish Keskar, Caiming Xiong, and Richard Socher. 2018. The natural language decathlon: Multitask learning as question answering. arXiv preprint arXiv:1806.08730.

Saif Mohammad. 2016. A practical guide to sentiment annotation: Challenges and solutions. In Proceedings of the 7th workshop on computational approaches to subjectivity, sentiment and social media analysis, pages 174–179.

Andrew Moore and Jeremy Barnes. 2020. Multitask learning of negation and speculation for targeted sentiment classification. arXiv preprint arXiv:2010.08318.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023a. AfriSenti: A Twitter Sentiment Analysis Benchmark for African Languages.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Seid Muhie Yimam, David Ifeoluwa Adelani, Ibrahim Sa'id Ahmad, Nedjma Ousidhoum, Abinew Ali Ayele, Saif M. Mohammad, Meriem Beloucif, and Sebastian Ruder. 2023b. SemEval-2023 Task 12: Sentiment Analysis for African Languages (AfriSenti-SemEval). In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023). Association for Computational Linguistics.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Sebastian Ruder, Ibrahim Sa'id Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris Chinenye Emezue, Saheed Salahudeen Abdullahi, Anuoluwapo Aremu, Alípio Jorge, and Pavel Brazdil. 2022. NaijaSenti: A Nigerian Twitter sentiment corpus for multilingual sentiment analysis. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 590–602, Marseille, France. European Language Resources Association.

Mahmoud Nabil, Mohamed Aly, and Amir Atiya. 2015. Astd: Arabic sentiment tweets dataset. In Proceedings of the 2015 conference on empirical methods in natural language processing, pages 2515–2519.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126.

David Vilares, Miguel A Alonso, and Carlos Gómez-Rodríguez. 2016. En-es-cs: An english-spanish code-switching twitter corpus for multilingual sentiment analysis. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 4149–4153.

Jinghua Wang and Jianmin Jiang. 2021. Learning across tasks for zero-shot domain adaptation from a single source domain. IEEE Transactions on Pattern Analysis and Machine Intelligence, 44(10):6264–6279.

Seid Muhie Yimam, Hizkiel Mitiku Alemayehu, Abinew Ayele, and Chris Biemann. 2020. Exploring amharic sentiment analysis from social media texts: Building annotation tools and classification models. In Proceedings of the 28th International Conference on Computational Linguistics, pages 1048–1060.
