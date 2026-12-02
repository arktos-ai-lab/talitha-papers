> Source text of "Misinformation detection in Luganda-English code-mixed social media text" by Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende, https://arxiv.org/abs/2104.00124, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Misinformation detection in Luganda-English code-mixed social media text

Peter Nabende, David Kabiito, Claire Babirye, Hewitt Tusiime, Joyce Nakatumba-Nabende

**Affiliations**  
Peter Nabende 1, David Kabiito 2, Claire Babirye 2, Hewitt Tusiime 2,  
Joyce Nakatumba-Nabende3  
1Makerere University, Department of Information Systems,  
2Makerere University, Artificial Intelligence Lab,  
3Makerere University, Department of Computer Science.

## Abstract

The increasing occurrence, forms, and negative effects of misinformation on social media platforms has necessitated more misinformation detection tools. Currently, work is being done addressing COVID-19 misinformation however, there are no misinformation detection tools for any of the 40 distinct indigenous Ugandan languages. This paper addresses this gap by presenting basic language resources and a misinformation detection data set based on code-mixed Luganda-English messages sourced from the Facebook and Twitter social media platforms. Several machine learning methods are applied on the misinformation detection data set to develop classification models for detecting whether a code-mixed Luganda-English message contains misinformation or not. A 10-fold cross validation evaluation of the classification methods in an experimental misinformation detection task shows that a Discriminative Multinomial Naïve Bayes (DMNB) method achieves the highest accuracy and F-measure of 78.19% and 77.90% respectively. Also, Support Vector Machine and Bagging ensemble classification models achieve comparable results. These results are promising since the machine learning models are based on n-gram features from only the misinformation detection data set.

## 1 Introduction

The Internet and the World Wide Web have provided a fertile ground to generate huge amounts of information thanks to various advantages and conveniences associated with them. Since the first blogging Web sites in 1999 where people started creating their own weblogs and sharing comments (Siles, 2012), Web and mobile-based social media platforms have become popular, widely adopted, and have overtaken traditional media in facilitating various social interactions and aspects. As a result many social media platforms generate huge amounts of data and information. Various forms of social media content have proved useful in decision support applications in several areas such as business, health, and other services. However, due to the temptation to quickly post information and the lack of moderation (Jain et al., 2016), more forms of social media content have turned out to be invalid, inaccurate, potentially harmful and in some cases intentionally harmful (Shu et al., 2017) to both individuals, groups, societies and other directly and indirectly affected entities. There are now several studies that have sought and continue to look for solutions to detect negative, wrong or undesired forms of information in social media posts. Most recent work has focused on addressing misinformation with regard to the Corona Virus disease 2019 (COVID-19) (Brennen et al., 2020; Pennycook et al., 2020; Serrano et al., 2020).

However, as is the case for several natural language processing (NLP) applications, there are hardly any low resourced languages that are involved in detecting misinformation, especially, in the current COVID-19 era. One major limitation for the lack of involvement of low resource languages are the few or no language resources such as labeled social media text, respective lexicons, and other basic NLP resources for developing misinformation detection models. In East Africa and Uganda in particular, the main effort towards detecting misinformation has focused on the analysis of speech data mined from community radios (WHO, 2020; Pulse, 2020) to detect various forms of interesting information including misinformation. So far, it is mostly English and 'Ugandan English' speech data that is analysed. This is the same case with another recent effort on sentiment classification of Twitter reviews about Ugandan Telecom companies (Kabiito and Nakatumba-Nabende, 2020) where only English and 'Ugandan English' were analysed.

To the best of our knowledge there are no resources and misinformation detection models involving all of Uganda's over 40 distinct indigenous languages. In this paper, we present the first language resources including annotated social media text and pre-processing resources such as a polarity lexicon and other basic NLP resources for use in COVID-19 misinformation detection involving Uganda's most common indigenous language called Luganda. Luganda is also still a very low-resourced language in NLP terms although it has a considerably larger presence on social media platforms such as Twitter and Facebook compared to all other indigenous Ugandan languages. We utilize the Luganda language resources to evaluate various text classification methods for misinformation detection.

## 2 Related Work

Since the onset of the COVID-19 pandemic, several studies have been carried out around the creation of COVID-19 misinformation datasets. Fourati et al. (2020) create a Tunisian Arabizi sentiment analysis dataset. Elhadad et al. (2020) provide an annotated bilingual Arabic to English COVID-19 dataset based on Twitter data. This dataset is useful for detecting misinformation around COVID-19 and is also similar to the work by Al-Zaman et al. (2020) where they develop a COVID-19 social media fake news dataset for India. Memon and Carley (2020) provide a COVID-19 Twitter dataset in English that is classified into informed, misinformed and irrelevant groups. Cui and Lee (2020) creates a COVID-19 health care misinformation dataset that includes fake news on different websites and social media sites.

In order to detect COVID-19 misinformation on social media data, several techniques have been employed including the use of crowd sourcing to check for misinformation (Kim and Walker, 2020), detection using the elaborate likelihood models of persuasion from social media posts (Janze and Risius, 2017) or building machine learning models for COVID-19 misinformation detection (Monti et al., 2019). Patwa et al. (2020) curate an annotated dataset of social media posts and articles of both real and fake news on COVID-19 and they also build four machine learning models (Decision Tree, Logistic Regression, Gradient Boost, and Support Vector Machine) with SVM giving the best model performance. Similarly, Cui and Lee (2020) presents a machine learning model trained on a COVID-19 misinformation dataset which is in English.

The studies mentioned above underscore the potential of developing resources and solutions for identification of misinformation from social media. So far, there is hardly any work involving East African languages in detecting misinformation from social media. As efforts towards covering this gap, this study develops a preliminary misinformation detection dataset involving Luganda (a very low resourced East African language), and explores the application of several machine learning methods on the dataset.

## 3 The Luganda language

Luganda is a Bantu language and is the most widely spoken indigenous language in Uganda. It is primarily spoken in the south eastern Buganda region along the shores of Lake Victoria and up north towards the shores of Lake Kyoga (Nakayiza, 2013; Fagbolu and Wasike, 2019). According to a 2014 language census (Lewis et al., 2013), Luganda has over seven million first and second language speakers. Typologically, it is a highly-agglutinative, tonal language with subject-verb-object word order, and nominative-accusative morphosyntactic alignment (Fagbolu and Wasike, 2019).

Although Luganda is the most widely spoken indigenous language in Uganda, it is considered a low resourced language because of the limited availability of Luganda NLP resources (Nandutu and Mwebaze, 2020). The increased access of Internet subscriptions and internet-enabled phones in several parts of Uganda has led to an increase in the number of the World Wide Web users (Commission, 2020). A growing number of these users utilize social media platforms and usually post messages in Luganda and code-mixed Luganda-English (Ssentumbwe et al., 2020). The ever growing Luganda content on Web-based social media sites such as Twitter and Facebook opens opportunities for sourcing very much needed Luganda text for various text related NLP applications (Nannyonga et al., 2020).

## 4 Luganda-English code-mixed social media data

Initially, the plan was to collect only Luganda text from social media Web sites; however, a manual analysis of a reasonable number of messages from the Web sources showed a lot of code switching between Luganda and English. This observation can be explained by the use of English as the main official language and the main mode of communication throughout the entire Ugandan Education system and Government. The speakers tend to code switch between their indigenous languages and English in informal communications such as messages posted on social media websites. The dataset used in this paper also included code switched Luganda-English text and this also enabled us to significantly increase the size of the dataset. Moreover, it is now established that code switching is very common and acceptable in multilingual communities (Begum et al., 2016). The misinformation data used in this study are obtained from two commonly used social media sources, that is, Twitter and Facebook. During the data collection exercise, toxic or offensive statements that were not related to COVID-19 were dropped. However, toxic/offensive statements that discussed COVID-19 were not dropped and were annotated accordingly depending on whether they were true or false. As an example there were posts that dismissed the existence of COVID-19 in Uganda and called it a money making venture for government officials. Such posts are important because they contain misinformation about the existence of COVID-19; therefore, we included such posts and labeled them as having misinformation.

## 4.1 Twitter data

Using the Twitter API, we entered key words associated with Luganda broadcasting channels, political figures (for example cpmayiga (the Prime Minister of the Buganda kingdom), general public messages (for example those with a hashtag StaySafeUG) to retrieve Luganda and Luganda-English code-mixed tweets. We collected 12,049 raw tweets that had been posted from March 2020 to July 2020. The raw collection was pre-processed by converting all tweets to lowercase and removing the following: all mentions (twitter handle), irrelevant abbreviations (such as rt for retweet), removing unnecessary symbols (such as the ampersand symbol (&)) and all non-ASCII characters. The pre-processing at this stage resulted into a total of 7,136 unlabeled tweets.

## 4.2 Facebook data

Using the Facebook API, we extracted 430,075 posts between March 2020 and July 2020 from Facebook pages that belong to TV and radio broadcasting companies that mainly communicate using Luganda; these include: Bukedde TV, CBS, Spark TV, and Radio Simba. The Ugandan Ministry of Health had the main mandate to provide reliable information and guidance concerning the COVID-19 virus. So we also extracted Facebook posts from Uganda's Ministry of Health Facebook page (which is mainly in English) for the purpose of verifying the correctness of some information in the posts obtained from the Facebook pages of the luganda-based broadcasting companies.

## 4.3 Topic modeling

To gain more insight into the Luganda and Luganda-English code switch terms used in the Facebook and Twitter datasets, we used Latent Dirichlet Allocation (LDA) (Blei et al., 2003) to model topics from the unlabeled datasets. LDA is a well-established topic modeling algorithm that serves to identify topics that may be useful for tasks involving text classification. The dataset was preprocessed to remove stop words, punctuation, URLs, and any email addresses. One main development that arose at this stage was the creation of a list of Luganda stop words; this list was previously non-existent. This research has now developed a list of Luganda stop words that were used for preprocessing of the dataset. The datasets were further converted to lowercase before creating bi-grams and tri-grams that were used to train the LDA unsupervised model. Using the Gensim library, we trained the LDA model with the following set of hyper-parameters; num topics:10, random state:100, chunksize:100, passes:10, alpha:'auto', per word topics:True.

We run the LDA models on the Twitter and Facebook data separately. Due to the high topic variation on the Facebook data, we got a perplexity score of 11.08 while that for twitter data was 9.01. These scores were obtained for 10 topics. When the Facebook and Twitter data was combined and the LDA topic modelling is done, a perplexity score of 13.66 was obtained with 10 topics. The increase in perplexity score is explained by the increase in topic variation introduced by combining the two data sources. With the increased topic variation the model finds it more complex to place the words under each topic.The topics were centered on the number of reported COVID-19 cases, government response to COVID-19, discussions on COVID-19 recommendations from prominent people like the Kabaka "King" of Buganda and Katikiro "Prime Minister", the origin of COVID-19, Presidential address on COVID-19, how the police was enforcing curfew, the pinch of the lockdown. Due to the high topic variation on the Facebook data, we got a perplexity score of 11.08 while the Twitter data gave a perplexity score of 9.01.

Word clouds were determined for both the Twitter and Facebook data to provide a visual representation of the text from each of the platforms. A set of synonyms used to refer to COVID-19 on Facebook and Twitter was also obtained. Figure 1 and 2 show the word clouds associated with Facebook and Twitter datasets respectively. As shown in the word clouds, COVID-19 and corona are the most common words. It is important to note that COVID-19 in the datasets is synonymous with corona, virus, obulwadde, ekilwadde, coronavirus, covid19, kolona, covid, and ssenyiga.

p04-01.png

Figure 1: Facebook word cloud.

p04-02.png

Figure 2: Twitter word cloud.

## 4.4 Labeling for the code-mixed COVID-19 misinformation dataset

Annotation guidelines were used to extract COVID-19 related tweets and posts written involving Luganda. The annotation was carried out by two annotators who were required to label each tweet or post as either "misinformation" or "no-misinformation". The annotators were given the same dataset to annotate during the training process. In case there was a tie, the difference in annotation was discussed with the trainer and subsequently all similar tweets or posts are annotated according to what was agreed on in the discussion. After the training exercise the annotators were given different sets of data to annotate. Each post or tweet had to be in Luganda exclusively or contain a code-mix of Luganda and English. We filtered out all the posts and comments that were entirely in English. After labeling, we had a total of 1,045 COVID-19 posts and tweets with the two class labels. 719 posts were in Luganda entirely while 316 posts were code switched between Luganda and English. As shown in Table 1, 286 labeled entries were from Twitter while 759 were from Facebook. 613 posts were labelled as "misinformation" while 432 posts were labeled as "no-misinformation". 76% of the Facebook posts were labeled as "misinformation" whereas only 12% of the tweets were labeled as "misinformation". However, during the data annotation, we did not indicate a label to show if the comments and posts were in either in Luganda or code-mixed for English-Luganda. Most of the "misinformation" posts were about the nonexistence of COVID-19 in Uganda. The second most popular set of misinformation posts were indicating that Ugandans can not catch the COVID-19 virus.

## 5 Classification methods

Given the Luganda-English code-mixed dataset, we utilized the following categories of methods for learning misinformation classification models: Bayesian methods, linear and non-linear functions, lazy classifiers, decision tree based methods, and meta (or ensemble) methods.

p05-01.png

Table 1: Statistics about the dataset.

## 5.1 Bayesian methods

Naïve Bayes (John and Langley, 2013), Bayesian Logistic Regression (Genkin et al., 2007), and the Discriminative Multinomial Naïve Bayes classifier (Su et al., 2008). The Naïve Bayes method usually serves as a baseline method in many text classification studies. It uses a strong independence assumption which may limit the representation of feature relationships in a dataset. More extended forms of Bayesian networks relax the strong assumption of Naïve Bayes but require more computational resources to be applied on cases with many features. Bayesian Logistic Regression extends classical logistic regression by allowing the use of prior information (or beliefs) to generate posterior distributions. The Discriminative Multinomial Naïve Bayes method uses a simple and efficient discriminative parameter learning method for multinomial Naïve Bayes network.

## 5.2 Non-linear functions

The Luganda-English code-mixed misinformation dataset is nonlinear. So we mainly use Support Vector Machines (SVMs) which are faster to implement and usually lead to competitively high performing classification models. The method of SVMs uses kernel functions (such as polynomial, sigmoid and radial basis) to transform a dataset from a nonlinear domain to a linearly separable domain. We explore various types of SVMs in the Liblinear (Fan et al., 2008) and LibSVM (Chang and Lin, 2011) libraries, in John Platt's Sequential Minimal Optimization algorithm (Platt, 1998), and in the stochastic variant of the Pegasos (Primal Estimated sub-GrAdient SOlver for SVMs) method(Shalev-Shwartz et al., 2011).

## 5.3 Lazy classification methods

Unlike previous methods that estimate a classification model based on training data, lazy classification methods keep the training data and only start to utilize it when they see a new instance for which they have to estimate a similarity with instances in the training data. The lazy classification methods explored here include: k-nearest neighbor (Aha et al., 1991), k-star (Cleary and Trigg, 1995), and locally weighted learning (Atkeson et al., 1997).

## 5.4 Tree classification methods

Tree classifiers are based on the notion of a decision tree where decision making considers different branches or paths to a final decisions in the leaves. By varying the characteristics of the tree branches and leaves, we get different types of trees. In this paper, we explore the following commonly used methods: the C4.5 algorithm (Quinlan, 2014) and its variations (C4.5 Consolidated (Ibarguren et al., 2015) and C4.5 graft (Webb, 1999), logistic model trees (Landwehr et al., 2005), and random forests (Breiman, 2001).

## 6 Misinformation detection experimental setup

## 6.1 Feature generation, cross-validation setup and evaluation metrics

Due to the size of the misinformation detection data set (1,045 instances) is considerably small, we used stratified 10 fold cross validation to evaluate the application of the different types of machine learning methods. The performance of the classification models was measured using accuracy, area under the receiver operating characteristic curve (AUROC), and f-measure. The accuracy is the percentage of correctly classified instances out of the total number of instances in the test set. The AUROC is a measure of the discriminative ability of a classifier. The f-measure is the harmonic mean of precision and recall.

## 6.2 Word n-gram Features

We used the TweetToSparseFeatureVector filter (Kiritchenko et al., 2014) to calculate sparse features based on word n-grams (unigrams, bigrams, and trigrams). CMU's TweetNLP tokenizer was used to map input text into a sparse feature vector based on only the text in the misinformation dataset. Table 2 shows the total number of features for each n-gram setting.

p06-01.png

Table 2: Word n-gram feature sizes.

## 7 Results and Discussion

Table 3 and Table 4 show the results for the uni-gram and bi-gram feature settings respectively in the experimental Luganda-English code mixed misinformation detection task. Only results for the best performing model per method are shown.

The best Liblinear model used an L2-regularized logistic regression (dual) model to achieve significantly higher scores compared to using the other types of SVMs. The best LibSVM model used a regularization parameter γ with the value 0.4, a sigmoid kernel (equation 1), and a degree of 5 for the kernel.

p06-02.png

The best Sequential Minimization Optimization algorithm uses a logistic multinomial regression model with a ridge estimator as a calibrator and a polynomial kernel (equation 2).

p06-03.png

The best SPegasos model used a log-loss function which leads to better evaluation scores than the Hinge loss function. The setting for the best Random forest model included an infinite maximum depth, and 500 iterations. For the ensemble methods (boosting (AdaBoostM1) and bagging), we used the DMNBtext classifier as the base classifier since it had the highest values for the different classification performance metrics. We found the classification performance to decrease with an increase in the number of iterations.

The best performing method in both cases is the DMNBtext classifier. Decision tree methods took longer to train and yet they do not achieve any improvement over the better performing Bayesian and SVM methods. So, we did not consider decision tree methods for both bi-gram and tri-gram settings.

We see no significant differences between misinformation detection results based on the uni-gram (Table 3) and bi-gram (Table 4) feature settings.

The same turned out to be the case for tri-gram feature settings where there was slight decline in performance across all models.

## 7.1 Conclusion

This paper set out to present two main contributions towards addressing the gap of the lack of language resources and solutions for detecting misinformation involving indigenous Ugandan languages. First of all, the paper presented the first carefully labeled misinformation dataset involving Luganda, a very low-resourced indigenous Ugandan language. Secondly, the dataset was used to evaluate several machine learning methods in an experimental Luganda-English code-mixed misinformation detection task. Evaluation results showed the highest and promising classification performances from the Discriminative Multinomial Naïve Bayes, the Support Vector Machine models from the liblinear library, and the ensemble models from the bagging method that used the DMNB and SVM models as base classifiers. In future, we will continue to add more content and language resources into the Luganda misinformation dataset, and investigate the application of more machine learning methods.

## Acknowledgments

The research is funded by a DSA 2020 Research Award to Makerere University.

## Notes

1 https://twitter.com

2 https://facebook.com

3 Annotation guideline: https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/annotation_guidelines.md

4 Dataset:https://github.com/AI-Lab-Makerere/Luganda_misinformation/blob/master/data/covid_facebook_twitter_Luganda.json

p07-01.png

Table 3: Misinformation detection results based on uni-gram features.

p07-02.png

Table 4: Misinformation detection results based on bi-gram features.

## References

David W Aha, Dennis Kibler, and Marc K Albert. 1991. Instance-based learning algorithms. Machine learning, 6(1):37–66.

Md Al-Zaman et al. 2020. Covid-19-related fake news in social media. COVID-19-Related Fake News in Social Media (June 30, 2020).

Christopher G Atkeson, Andrew W Moore, and Stefan Schaal. 1997. Locally weighted learning. In Lazy learning, pages 11–73. Springer.

Rafiya Begum, Kalika Bali, Monojit Choudhury, Koustav Rudra, and Niloy Ganguly. 2016. Functions of code-switching in tweets: An annotation framework and some initial experiments. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1644–1650.

David M Blei, Andrew Y Ng, and Michael I Jordan. 2003. Latent dirichlet allocation. Journal of machine Learning research, 3(Jan):993–1022.

Leo Breiman. 2001. Random forests. Machine learning, 45(1):5–32.

J Scott Brennen, Felix Simon, Philip N Howard, and Rasmus Kleis Nielsen. 2020. Types, sources, and claims of covid-19 misinformation. Reuters Institute, 7:3–1.

Chih-Chung Chang and Chih-Jen Lin. 2011. Libsvm: A library for support vector machines. ACM transactions on intelligent systems and technology (TIST), 2(3):1–27.

John G Cleary and Leonard E Trigg. 1995. K*: An instance-based learner using an entropic distance measure. In Machine Learning Proceedings 1995, pages 108–114. Elsevier.

Uganda Communications Commission. 2020. Uganda communications commission market performance report q1 2020. https://www.ucc.co.ug/wp-content/uploads/2020/08/UCC-Market-Performance-1Q20-Report-FINAL.pdf.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. arXiv preprint arXiv:2006.00885.

Mohamed K Elhadad, Kin Fun Li, and Fayez Gebali. 2020. Covid-19-fakes: a twitter (arabic/english) dataset for detecting misleading information on covid-19. In International Conference on Intelligent Networking and Collaborative Systems, pages 256–268. Springer.

Olutola Olaideα Fagbolu and Azizi Wasike. 2019. Model for translation of english language noun phrases to luganda. London Journal of Research in Computer Science and Technology.

Rong-En Fan, Kai-Wei Chang, Cho-Jui Hsieh, Xiang-Rui Wang, and Chih-Jen Lin. 2008. Liblinear-a library for large linear classification.(2008). The Weka classifier works with version, 1.

Chayma Fourati, Abir Messaoudi, and Hatem Haddad. 2020. Tunizi: a tunisian arabizi sentiment analysis dataset. arXiv preprint arXiv:2004.14303.

Alexander Genkin, David D Lewis, and David Madigan. 2007. Large-scale bayesian logistic regression for text categorization. Technometrics, 49(3):291–304.

Igor Ibarguren, Jesús M Pérez, Javier Muguerza, Ibai Gurrutxaga, and Olatz Arbelaitz. 2015. Coverage-based resampling: Building robust consolidated decision trees. Knowledge-Based Systems, 79:51–67.

S. Jain, V. Sharma, and R. Kaushal. 2016. Towards automated real-time detection of misinformation on twitter. In 2016 International Conference on Advances in Computing, Communications and Informatics (ICACCI), pages 2015–2020.

Christian Janze and Marten Risius. 2017. Automatic detection of fake news on social media platforms. Pacis, 261.

George H John and Pat Langley. 2013. Estimating continuous distributions in bayesian classifiers. arXiv preprint arXiv:1302.4964.

David Kabiito and Joyce Nakatumba-Nabende. 2020. Sentitel: Tabsa for twitter reviews on uganda telecoms. In Proceedings of the The Fourth Widening Natural Language Processing Workshop, pages 55–57.

Hyunuk Kim and Dylan Walker. 2020. Leveraging volunteer fact checking to identify misinformation about covid-19 in social media. Harvard Kennedy School Misinformation Review, 1(3).

Svetlana Kiritchenko, Xiaodan Zhu, and Saif M Mohammad. 2014. Sentiment analysis of short informal texts. Journal of Artificial Intelligence Research, 50:723–762.

Niels Landwehr, Mark Hall, and Eibe Frank. 2005. Logistic model trees. Machine learning, 59(1-2):161–205.

Paul Lewis, Gary Simons, and Charles Fennig. 2013. Ethnologue: Languages of the world, seventeeth edition. SIL International.

Shahan Ali Memon and Kathleen M Carley. 2020. Characterizing covid-19 misinformation communities using a novel twitter dataset. arXiv preprint arXiv:2008.00791.

Federico Monti, Fabrizio Frasca, Davide Eynard, Damon Mannion, and Michael M Bronstein. 2019. Fake news detection on social media using geometric deep learning. arXiv preprint arXiv:1902.06673.

Judith Nakayiza. 2013. The sociolinguistics of multilingualism in Uganda: A case study of the official and non-official language policy, planning and management of Luruuri-Lunyara and Luganda. Ph.D. thesis, SOAS, University of London.

Irene Nandutu and Ernest Mwebaze. 2020. Luganda text-to-speech machine. arXiv preprint arXiv:2005.05447.

Betty Nannyonga, Rhoda Wanyenze, Pontiano Kaleebu, John Ssenkusu, Freddie Sengooba, Tom Lutalo, Willford Kirungi, Fredrick Edward Makumbi, Henry Kyobe Bosa, Vincent Ssembatya, Henry Mwebesa, Diana Atwine, Jane Ruth Aceng, and Yonas Tegegn Woldermariam. 2020. Infodemic: How an epidemic of misinformation could lead to a high number of the novel corona virus disease cases in uganda.

Parth Patwa, Shivam Sharma, Srinivas PYKL, Vineeth Guptha, Gitanjali Kumari, Md Shad Akhtar, Asif Ekbal, Amitava Das, and Tanmoy Chakraborty. 2020. Fighting an infodemic: Covid-19 fake news dataset. arXiv preprint arXiv:2011.03327.

Gordon Pennycook, Jonathon McPhetres, Yunhao Zhang, Jackson G Lu, and David G Rand. 2020. Fighting covid-19 misinformation on social media: Experimental evidence for a scalable accuracy-nudge intervention. Psychological science, 31(7):770–780.

John Platt. 1998. Sequential minimal optimization: A fast algorithm for training support vector machines.

UN Global Pulse. 2020. When old technology meets new: How un global pulse is using radio and ai to leave no voice behind.

John Quinlan. 2014. C4. 5: programs for machine learning. Elsevier.

J.C.M. Serrano, O. PAPAKYRIAKOPOULOS, and S. Hegelich. 2020. Nlp-based feature extraction for the detection of covid-19 misinformation videos on youtube. In Proceedings of the ACL 2020 Workshop on Natural Language Processing for COVID-19 (NLP-COVID), Seattle, CA. Association for Computational Linguistics.

Shai Shalev-Shwartz, Yoram Singer, Nathan Srebro, and Andrew Cotter. 2011. Pegasos: Primal estimated sub-gradient solver for svm. Mathematical programming, 127(1):3–30.

Kai Shu, Amy Sliva, Suhang Wang, Jiliang Tang, and Huan Liu. 2017. Fake news detection on social media: A data mining perspective. SIGKDD Explor. Newsl., 19(1):22–36.

Ignacio Siles. 2012. The rise of blogging: Articulation as a dynamic of technological stabilization. New Media & Society, 14(5):781–797.

Abdul Male Ssentumbwe, YuChul Jung, Hyunah Lee, and Byeong Man Kim. 2020. Low-resource youtube comment encoding for luganda sentiment classification performance. Journal of Digital Contents Society, 21(5):951–958.

Jiang Su, Harry Zhang, Charles X Ling, and Stan Matwin. 2008. Discriminative parameter learning for bayesian networks. In Proceedings of the 25th international conference on Machine learning, pages 1016–1023.

Geoffrey I Webb. 1999. Decision tree grafting from the all-tests-but-one partition. In Ijcai, volume 2, pages 702–707.

WHO. 2020. Immunizing the public against misinformation.
