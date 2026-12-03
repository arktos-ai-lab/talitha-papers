> Source text of "Evaluating the Robustness of Machine Reading Comprehension Models to Low Resource Entity Renaming" by Clemencia Siro, Tunde Oluwaseyi Ajayi, https://arxiv.org/abs/2304.03145, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## EVALUATING THE ROBUSTNESS OF MACHINE READING COMPREHENSION MODELS TO LOW RESOURCE ENTITY RENAMING

Clemencia Siro, Tunde Oluwaseyi Ajayi

**Affiliations**  
Clemencia Siro  
University of Amsterdam  
Amsterdam, The Netherlands  
  
Tunde Oluwaseyi Ajayi  
Insight Centre for Data Analytics  
University of Galway  
Galway, Ireland  


## ABSTRACT

Question answering (QA) models have shown compelling results in the task of Machine Reading Comprehension (MRC). Recently these systems have proved to perform better than humans on held-out test sets of datasets e.g. SQuAD, but their robustness is not guaranteed. The QA model's brittleness is exposed when evaluated on adversarial generated examples by a performance drop. In this study, we explore the robustness of MRC models to entity renaming, with entities from low resource regions such as Africa. We propose EntSwap, a method for test-time perturbations, to create a test set whose entities have been renamed. In particular, we rename entities of type: country, person, nationality, location, organization and city, to create AfriSQuAD2. Using the perturbed test set, we evaluate the robustness of three popular MRC models. We find that compared to base models, large models perform well comparatively on novel entities. Furthermore, our analysis indicate that person, as an entity type, highly challenges the model performance.

## 1 INTRODUCTION

Machine Reading Comprehension (MRC) is a question-answering task over unstructured text with the aim of examining the understanding and reasoning capability of a model. Over the past few years, there has been growing interest in this task due to the availability of large-scale datasets such as SQuAD (Rajpurkar et al., 2016), MS MARCO (Nguyen et al., 2016). Furthermore, the advent of deep learning techniques and frameworks (Sukhbaatar et al., 2015; Vaswani et al., 2017; Devlin et al., 2019) has improved the performance of MRC models as shown in some model performance on some specific tasks as compared to humans (Rajpurkar et al., 2016).

Despite the impressive performance, these models show poor performance on adversarial attacks compared to humans. Given the results in recent works, the MRC models are still not robust to adversarial attacks on all natural language understanding (NLU) tasks (Jia & Liang, 2017; Belinkov & Bisk, 2018) and out-of-distribution examples (Talmor & Berant, 2019; McCoy et al., 2020). Several works have proposed investigating the robustness of MRC models to test-time perturbations by creating adversarial examples (Jia & Liang, 2017). One of the earlier works by (Jia & Liang, 2017) appended semantically irrelevant sentences containing a fake answer that resembles the question syntactically to the context to confuse the model. The authors show how fragile SQuAD models are with the introduction of out-of-distribution phenomena whereby perturbing the test set yields close to a 50% drop in generalization performance.

The notion of MRC robustness has been investigated in several different settings (Jin et al., 2020; Si et al., 2021; Liu et al., 2022). Recently Yan et al. (2022) created adversarial examples by renaming entity names in several datasets with novel entities. The authors proved there is a discrepancy in model performance between entities in the answers observed during training and novel answers. Our work builds on this idea to investigate the robustness of MRC models in renaming English entities with African-based entities. We leverage the method of entity swapping to create a test dataset. In particular, we investigate the distribution shift at test-time caused by entities (e.g., country and city) with names from African region. Using existing MRC datasets, SQuAD2.0 (Rajpurkar et al., 2018) we create adversarial examples to evaluate the robustness of span-based MRC models to test-time perturbations.

A robust model, even though it has observed a small subset of all possible entity names available, should be able to generalize to novel entities. Though simple and understudied, entity swapping tests the model's capability to generalize to novel entities due to a large number of possible entities. In addition, an entity name has world knowledge associated with it and this may change at any given time. Thus, MRC models should not overly rely on specific entities as this would lead to poor generalization on novel entities. Therefore in this study, we first investigate the distribution of entity names from both the train and dev set of SQuAD2.0. We show that the most common entity names are from high-resourced regions (e.g., Europe, America, etc.) compared to Africa. As such, we investigate the robustness of MRC models in answering questions and extracting answers with entity names from Africa.

Our key contributions are as follows: 1) We propose a method to create adversarial examples with entities from low-resource regions such as Africa. Since most of these regions have fewer digitized articles on Wikipedia, this method can be used to ensure a fair representation of regions during dataset creation. 2) We provide a detailed analysis on the robustness of MRC models to entity names from Africa. We show that although large models generalize comparatively well to novel entities, there is still a performance drop. 3) In our error analysis, we highlight the factors affecting the model's performance, thereby limiting its robustness to entity renaming, which we believe will foster future research towards more robust MRC models.

## 2 RELATED WORKS

The use of adversarial examples to evaluate and improve the robustness of machine learning models has a long-standing history (Holmstrom et al., 1992; Wager et al., 2013). In the field of NLP, one of the early works by Jia & Liang (2017) showed that despite existing neural network QA systems proving their success when evaluated on standard metrics, they perform poorly when evaluated on adversarial examples. In their work, they propose the creation of adversarial examples for SQuAD v1.1 using the AddSent and AddAny algorithms. In AddSent, a distractor sentence is appended at the end of each context. For the AddAny algorithm, a random sequence of grammatical and ungrammatical words are appended to each context. They retrained the BIDAF model (Seo et al., 2017) on these generated adversarial examples to test its robustness. AddSent algorithm swaps named-entities and numbers in the question with the nearest word in GloVe word vector space (Manning et al., 2014). Our method, EntSwap, slightly differs from AddSent. We replace named-entities, while leaving numbers unchanged. Unlike AddSent, which replaces entities in the question, appends distracting sentences to the context, and leaves the answers unchanged, EntSwap replaces all detected named-entities for the questions, context, and answers to create an altered SQuAD2.0 dev set.

Although the BIDAF model (Seo et al., 2017) was retrained on adversarial examples, there is no guarantee of its robustness when evaluated on adversarial examples generated differently. Wang and Bansal (Wang & Bansal, 2018) generated slightly different adversarial examples for SQuAD using the AddSentMod algorithm by prepending the distractor sentences to the context instead of appending them and also used a different set of fake answers from ADD-SENT. The authors show that the pre-trained BiDAF model (Seo et al., 2017) is not robust to this set of adversarial examples as the model's F1-score drops by 30%. While both works use distractor sentences to create adversarial examples, our study randomly swaps English named-entities with entity names of African origin.

Similar to our work, Yan et al. (2022), creates adversarial examples by renaming entity names in several datasets, including SQuAD, with novel entities. The authors' perturbation involved detecting an entity in the answer span and then swapping all the occurrences of that entity in the passage for the categories: person names, organizations, and geopolitical entities. Our work differs from (Yan et al., 2022) in the following ways: we swap six categories of entity types: person, city, country, organization, nationality, and location. Every entity swapped in the context is swapped in the question, answer, and article's title to create a test set composed of entity names of African-origin.

## 3 METHODS

## 3.1 DATA

We leverage existing extractive MRC dataset, SQuAD2.0 (Rajpurkar et al., 2018), where we apply our perturbation method on the dev set to create a perturbed dev set that we name AfriSQuAD2. We choose to conduct our evaluation on SQuAD2.0 because 1) SQuAD2.0 is an extractive QA dataset, i.e the answers are short and are spans from the passage. 2) Questions or answers are composed of named-entities. This allows us to test the model's capability to answer a question on a novel entity or extract a novel entity as an answer.

## 3.2 HOW REPRESENTATIVE ARE THE ENTITY NAMES IN MRC DATASETS?

To understand how representative are the entity names in MRC datasets such as SQuAD, we analyze the entity types city and country in SQuAD2.0. We select the most frequent 14 entities in the train and dev set and map them to their relations in Wikidata, especially their geo-political representation. Figure 1 shows the top 14 entities in the train and dev set for entity type city in Figures 1a and 1b respectively, and entity type country in Figures 1c and 1d.

We note that 90% of the entity names are from either Europe or American continent, thus showing how most articles in the SQuAD2.0 and other MRC datasets in general are not representative of low resource regions. In order to create datasets, researchers mostly rely on Wikipedia as a data source. The data collected is also influenced by the number of articles available in a particular region. In addition, low-resource regions often have a lower proportion of digital resources compared to high-resource regions. This implies that there are less text data available for training MRC models for such low-resource regions. This can result in less robust models and datasets that do not reflect how diverse the world is. In general we note that there is a skewed representation of named entities towards high resource regions compared to Africa in the SQuAD dataset. Motivated by this, we thus propose to study the robustness of MRC models to entity renaming at test time. Specifically we focus on entity names with African origin. In Section 4 we describe the creation of the perturbed dev set (AfriSQuAD2) and the experiments conducted.

## 3.3 MRC MODELS

We experiment with three pretrained language models, which have shown comparative performance on the popular SQuAD2.0 benchmark with base and large variations of the models. BERT (Devlin et al., 2019), a pretrained deep directional encoder trained on English Wikipedia and BookCorpus, with masked language modeling (MLM) and next sentence prediction (NSP) as the pretraining objective. Unlike BERT, RoBERTa (Liu et al., 2019) has shown better performance using only the MLM training objective and pretraining on a large diverse corpus. Compared to BERT and RoBERTa, DeBERTa (He et al., 2021) uses a much larger model size and training corpus, which allows it to capture more complex relationships between words and sentences in a language.

For model evaluation, we use the models fine-tuned on the original SQuAD2.0 training data from Deepset, publicly available on Huggingface (Wolf et al., 2020). For BERT and RoBERTa, we use the uncased and distilled versions respectively.

p04-01.png

Figure 1: Distribution of top 14 named-entities occurring for city category in (a) train set and (b) dev set, and for country category in (c) train set and (d) dev set.

## 4 SWAPPING ENTITY NAMES

In this section, we describe EntSwap, our method for perturbing an MRC dev set, by renaming entities with named-entities of African origin. We also describe how we generate collections of entity names for substituting the six categories, with the aim to study the model's robustness.

## 4.1 PERTURBATION METHOD

Previous works create adversarial examples using different techniques such as perturbing by text paraphrasing (Iyyer et al., 2018), character-level typos insertion (Belinkov & Bisk, 2018), appending distractors to the input Jia & Liang (2017), and replacing occurrence of certain words in the text with corresponding words (Alzantot et al., 2018). In our work, we create adversarial examples for SQuAD2.0 by randomly swapping specific entities. We use the EntSwap algorithm to create an altered SQuAD2.0 dev set, with a large percentage of entities with Africa-origin. Figure 2, shows the perturbation steps.

Step1: Named Entity Recognition. In order to identify entities to swap, we run a named-entity recognizer with the Stanza version of the Stanford CoreNLP tool (Qi et al., 2020) on the context, questions, answers, and titles. Named-Entity Recognition (NER) has proven to be a core component in question-answering tasks, especially extractive question-answering. We use the Stanford CoreNLP tool because of its ability to identify individual GPE entities (i.e., country and city) unlike other tools which have entities country and city categorized as GPE tag. In this work, we identify six entity types: Person, Country, City, Location, Organization and Nationality. We mainly focus on these entity types because of their frequent appearances in the question or answer and high possibility of containing valid names.

p05-01.png

Figure 2: The perturbation method for swapping entity names in an MRC dataset. Per, Cty and Ctry represent Person, City and Country respectively.

p05-02.png

Table 1: Distribution of named-entities by categories in the train and dev sets of the experimental dataset

Step2: Span Identification. The span of an answer in SQuAD2.0 dataset has a start and end position. To identify the span of an entity name to be swapped, we assign the start and end positions of the identified entity. With these positions, we ensure the entity is swapped with another entity of equal length. The number of perturbable spans is shown in Table 1, for the train and dev sets. We only swap entities in the dev set.

Step3: Entity sampling and swapping. After the NER tool has identified the entity span to be swapped, we obtain the entity name to be swapped from a collection of entities of the same entity type. The entity name is randomly sampled from a set of entity names from the collection of the same entity type.

Given a candidate entity name for each pertubable span, we do a string match on the context, question, answer, and title. If an entity occurs more than once in the same context, it is replaced by the same entity name in all instances. An entity name appearing in more than one context may or may not be replaced with the same entity name. To cater for entities that are inflections of another entity, we string-match the main entity and maintain the inflection. For example, normans is an inflection of norman, so we substitute norman with aremu and normans with aremus.

For person, to ensure most of the selected names are of African origin, we select the second name or second and third names. This is because we aim to evaluate our chosen models on novel (African) entities. Most first names are English names, making them not suitable for selection.

## 4.2 COLLECTION OF ENTITY NAMES

Using the pre-defined categories in subsection 4.1, we curated named entities from the Wikidata knowledge graph (Vrandecic & Krötzsch, 2014) of African origin. We create the collections by extracting canonical names (e.g. Kenya, Abidemi, Tripoli) of six different named-entities. We use SPARQL queries to search Wikidata for named-entities of each category type using relations such as: 'COUNTRIES IN AFRICA', 'CITY OF A COUNTRY, A COUNTRY IN AFRICA', and 'PERSON BORN IN A CITY, A CITY IN A COUNTRY, A COUNTRY IN AFRICA'.

To ensure that there are no duplicate entries, we removed all entities with the same Qid occurring more than once. All entities represented with Qids inplace of an entity-name are also manually deleted. We collected a total of six categories and save each entity type into a separate csv file.

## 4.3 ENTITY SWAPPING QUALITY

The performance of the MRC models is dependent on the quality of our perturbation method. We therefore randomly sample 50 contexts from the dev set and manually check for the quality of the perturbed spans. We evaluate the accuracy of step 2 and 3, that is identifying the perturbable span and swapping the span with the novel entity for categories Person, Country and City. Results reported in Table 2, show that our method gets acceptable accuracy, thus confirming the quality of the perturbed example.

p06-01.png

Table 2: Accuracy of the two key steps in our perturbation method on 50 randomly sampled contexts from AfriSQuAD2. We report the percentage accuracy.

## 5 RESULTS AND ANALYSIS

In this section we report the results of our experiments and provide an in-depth analysis to understand which entity types pose a challenge to robustness of the MRC models. We report the automatic metrics of our evaluation i.e. F1-score and exact match (EM).

## 5.1 HOW ROBUST ARE MRC MODELS TO ENTITY RENAMING?

We conduct evaluation on the SQuAD2.0 and AfriSQUAD2 dev sets.

p06-02.png

Table 3: Performance comparison of several MRC models on the SQuAD2.0 and AfriSQuAD2 dev set. We report the F1-score and exact match for both datasets. We represent the difference between the performance of the models on the two datasets with △. We boldface models with the greatest performance drop.

We report the performance of several models on AfriSQuAD2 and SQuAD2.0 dev set in Tables 3 and 4. From the results, we note that: 1) All models show performance drop on AfriSQuAD2 as compared to the original dev set of SQuAD2.0. 2) BERT-base is the most vulnerable model to AfriSQuAD2 with respect to both metrics. This indicates that models that have high performance on the original dev set also tend to perform better on adversarial examples. 3) Large models suffer less from adversarial attacks compare to base models. This is due to their increased size and capacity. Thus, they have the ability to capture more complex patterns and relationships in a data, such as identifying an answer span with a novel entity name, which in turn improves their accuracy.

p07-01.png

Table 4: Performance comparison of different MRC model sizes. EM scores for the LARGE/BASE variants of models on SQuAD2.0 and AfriSQuAD2.

p07-02.png

Table 5: Comparison of BERT-large performance on different entity types in the AfriSQuAD2 dev set.

## 5.2 WHICH ENTITY TYPES POSE A CHALLENGE TO THE MRC MODELS?

Although BERT models do not perform well in the MRC task compared to their counterparts, they show a minimal performance drop when evaluated on AfriSQuAD2. In Table 5, we present the performance of the BERT-large model on a different combination of entity types. AfriSQuAD2-w/o-L, where L represents the entity type implies that we replaced all the other five entity types except entity type L. For example, AfriSQuAD2-w/o-city means we swapped all other entity types except city. Swapping entity types Per, Org and Loc prove to be challenging to the MRC models' robustness performance. We note that when these entity types are not present in the AfriSQuAD2 dev set the model performs as close as the AfriSQuAD2 dataset. This indicates that renaming these entity types poses a challenge to the robustness of MRC models. This is likely because for person names, we select an entity name from its second entity and avoid the first entity since in most cases it is an English name. This way we ensure most of the names are of African-origin and the models may not have been exposed to during training. This also applies to Organization and Location entity types, most of the organizations in the collection are small, local organizations within individual countries, which the model did not have access to during training. In the train and dev set of SQuAD2.0, we note that these entity types are the most frequent in the dataset with 50k Person names, 27k Organization names, and 22k Location names. Thus many of these entities are swapped in the dataset compared to CITY, COUNTRY, and NATIONALITY entity types.

## 5.3 ANALYSIS

We do an analysis based on the BERT model to understand the model's performance towards AfriSQuAD2 examples. We focus on examples where the models originally predicted the correct answer span but failed on the altered examples. We also focus on cases where the model had a low confidence score compared to the original dataset, even when the model extracts the correct answer span.

p08-01.png

Table 6: EM score of BERT-large on questions with answers (HasAns) and unaswerable questions (NoAns).

Error analysis. Table6 shows the EM score of BERT-large on HasAns and NoAns questions. Compared to SQuAD2.0, the performance of BERT on AfriSQuAD2 for HasAns is low in comparison to NoAns (15.56% drop). This shows that the model is able to predict with high accuracy when a question is unanswerable, unlike a question with answers. Hence, we seek to understand why the performance of BERT drops on HasAns questions on AfriSQuAD2. We randomly sample 100 questions and classify them into HasAns (56%) and NoAns (44%) based on the ground truth. We note that 40% of the HasAns questions were wrongly predicted as NoAns questions. This is mostly the case when either the question or answer was about a novel entity. In particular for person entity type, an entity-name fully of African-origin accounts for most of the drop in the model's performance.

Model success and failure. Language models such as BERT are pre-trained on large unstructured text corpora with diverse named-entities. They leverage being exposed to a diverse set of named entities. This is why the performance BERT on AfriSQuAD2 does not drop drastically. We cannot guarantee the same performance for non-transformer based models, especially those not trained on large corpora with diverse named-entities.

Although we report over 80% accuracy in detecting the span and swapping an entity in the dev set, we can not quantify the role of data quality in the model performance, and thus some of the performance drops may be attributed to data quality.

## 6 CONCLUSION

In this work, we study the robustness of MRC models when entities are swapped to create test time adversarial examples. In particular, we propose EntSwap, a method for swapping entity names from the original dataset along with collections of entities of six different categories of African origin. With this method, we create AfriSQuAD2, by renaming entity names in the original SQuAD2.0 dev set with ones from our collections. We experiment with three popular MRC models using SQuAD2.0 dev set and AfriSQuAD2. Although the original SQuAD format was maintained, we find that the AfriSQuAD2 examples challenge the capability of MRC models to extract the correct answer span when the question is about a novel entity. Swapping of entity types: Person, Organization, and location poses the greatest challenge to MRC models. The drop in performance of the models can be attributed to the over reliance of MRC models on real-world entity knowledge. In addition, we observe that most entity names are from high-resource regions,thus, these models may have not been exposed to a subsample of entities in our collections.

For future work, we would like to extend this study to more datasets created from different sources. For example, we would like to see how these models will perform on a perturbed test set of a dataset created via distant supervision compared to a human-created dataset like SQuAD2.0.

## ACKNOWLEDGMENTS

We thank our reviewers for the valuable feedback. This research was partly supported by the Dreams Lab, a collaboration between Huawei, the University of Amsterdam, and the Vrije Universiteit Amsterdam, and the Science Foundation Ireland (SFI) under Grant Number SFI/12/RC/2289 P2, co-funded by the European Regional Development Fund.

All content represents the opinion of the authors, which are not necessarily shared or endorsed by their respective employers and/or sponsors.

## Notes

1 https://github.com/

2 https://www.deepset.ai/

3 https://www.sfi.ie/

## REFERENCES

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pp. 2890–2896, Brussels, Belgium, October-November 2018. Association for Computational Linguistics. doi: 10.18653/v1/ D18-1316. URL https://www.aclweb.org/anthology/D18-1316.

Yonatan Belinkov and Yonatan Bisk. Synthetic and natural noise both break neural machine translation. In 6th International Conference on Learning Representations, ICLR 2018, Vancouver, BC, Canada, April 30 - May 3, 2018, Conference Track Proceedings. OpenReview.net, 2018. URL https://openreview.net/forum?id=BJ8vJebC-.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pp. 4171–4186, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-1423. URL https://www.aclweb.org/anthology/N19-1423.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. Deberta: decoding-enhanced bert with disentangled attention. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net, 2021. URL https://openreview.net/forum?id=XPZIaotutsD.

Lasse Holmstrom, Petri Koistinen, et al. Using additive noise in back-propagation training. IEEE transactions on neural networks, 3(1):24–38, 1992.

Mohit Iyyer, John Wieting, Kevin Gimpel, and Luke Zettlemoyer. Adversarial example generation with syntactically controlled paraphrase networks. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pp. 1875–1885, New Orleans, Louisiana, June 2018. Association for Computational Linguistics. doi: 10.18653/v1/N18-1170. URL https://www.aclweb.org/anthology/N18-1170.

Robin Jia and Percy Liang. Adversarial examples for evaluating reading comprehension systems. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pp. 2021–2031, Copenhagen, Denmark, September 2017. Association for Computational Linguistics. doi: 10.18653/v1/D17-1215. URL https://www.aclweb.org/anthology/D17-1215.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. Is BERT really robust? A strong baseline for natural language attack on text classification and entailment. In The Thirty-Fourth AAAI Conference on Artificial Intelligence, AAAI 2020, The Thirty-Second Innovative Applications of Artificial Intelligence Conference, IAAI 2020, The Tenth AAAI Symposium on Educational Advances in Artificial Intelligence, EAAI 2020, New York, NY, USA, February 7-12, 2020, pp. 8018–8025. AAAI Press, 2020. URL https://ojs.aaai.org/index.php/AAAI/article/view/6311.

Linqing Liu, Patrick S. H. Lewis, Sebastian Riedel, and Pontus Stenetorp. Challenges in generalization in open domain question answering. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Findings of the Association for Computational Linguistics: NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 2014–2029. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.findings-naacl.155. URL https://doi.org/10.18653/v1/2022.findings-naacl.155.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. Roberta: A robustly optimized BERT pretraining approach. CoRR, abs/1907.11692, 2019. URL http://arxiv.org/abs/1907.11692.

Christopher D Manning, Mihai Surdeanu, John Bauer, Jenny Finkel, Steven J Bethard, and David McClosky. The {Stanford} {CoreNLP} Natural Language Processing Toolkit. In Association for Computational Linguistics (ACL) System Demonstrations, pp. 55–60, 2014. URL http://www.aclweb.org/anthology/P/P14/P14-5010.

R. Thomas McCoy, Junghyun Min, and Tal Linzen. Berts of a feather do not generalize together: Large variability in generalization across models with similar test set performance. In Afra Alishahi, Yonatan Belinkov, Grzegorz Chrupala, Dieuwke Hupkes, Yuval Pinter, and Hassan Sajjad (eds.), Proceedings of the Third BlackboxNLP Workshop on Analyzing and Interpreting Neural Networks for NLP, BlackboxNLP@EMNLP 2020, Online, November 2020, pp. 217–227. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.blackboxnlp-1.21. URL https://doi.org/10.18653/v1/2020.blackboxnlp-1.21.

Tri Nguyen, Mir Rosenberg, Xia Song, Jianfeng Gao, Saurabh Tiwary, Rangan Majumder, and Li Deng. MS MARCO: A human generated machine reading comprehension dataset. In Tarek Richard Besold, Antoine Bordes, Artur S. d'Avila Garcez, and Greg Wayne (eds.), Proceedings of the Workshop on Cognitive Computation: Integrating neural and symbolic approaches 2016 co-located with the 30th Annual Conference on Neural Information Processing Systems (NIPS 2016), Barcelona, Spain, December 9, 2016, volume 1773 of CEUR Workshop Proceedings. CEUR-WS.org, 2016. URL http://ceur-ws.org/Vol-1773/CoCoNIPS_2016_paper9.pdf.

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. Stanza: A python natural language processing toolkit for many human languages. In Asli Celikyilmaz and Tsung-Hsien Wen (eds.), Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, ACL 2020, Online, July 5-10, 2020, pp. 101–108. Association for Computational Linguistics, 2020. doi: 10.18653/v1/2020.acl-demos.14. URL https://doi.org/10.18653/v1/2020.acl-demos.14.

Pranav Rajpurkar, Jian Zhang, Konstantin Lopyrev, and Percy Liang. SQuAD: 100,000+ questions for machine comprehension of text. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 2383–2392, Austin, Texas, November 2016. Association for Computational Linguistics. doi: 10.18653/v1/D16-1264. URL https://www.aclweb.org/anthology/D16-1264.

Pranav Rajpurkar, Robin Jia, and Percy Liang. Know what you don't know: Unanswerable questions for SQuAD. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 784–789, Melbourne, Australia, July 2018. Association for Computational Linguistics. doi: 10.18653/v1/P18-2124. URL https://aclanthology.org/P18-2124.

Min Joon Seo, Aniruddha Kembhavi, Ali Farhadi, and Hannaneh Hajishirzi. Bidirectional attention flow for machine comprehension. In 5th International Conference on Learning Representations, ICLR 2017, Toulon, France, April 24-26, 2017, Conference Track Proceedings. OpenReview.net, 2017. URL https://openreview.net/forum?id=HJ0UKP9ge.

Chenglei Si, Ziqing Yang, Yiming Cui, Wentao Ma, Ting Liu, and Shijin Wang. Benchmarking robustness of machine reading comprehension models. In Chengqing Zong, Fei Xia, Wenjie Li, and Roberto Navigli (eds.), Findings of the Association for Computational Linguistics: ACL/IJCNLP 2021, Online Event, August 1-6, 2021, volume ACL/IJCNLP 2021 of Findings of ACL, pp. 634–644. Association for Computational Linguistics, 2021. doi: 10.18653/v1/2021.findings-acl.56. URL https://doi.org/10.18653/v1/2021.findings-acl.56.

Sainbayar Sukhbaatar, arthur szlam, Jason Weston, and Rob Fergus. End-to-end memory networks. In C. Cortes, N. Lawrence, D. Lee, M. Sugiyama, and R. Garnett (eds.), Advances in Neural Information Processing Systems, volume 28, pp. 2440–2448. Curran Associates, Inc., 2015. URL https://proceedings.neurips.cc/paper/2015/file/8fb21ee7a2207526da55a679f0332de2-Paper.pdf.

Alon Talmor and Jonathan Berant. Multiqa: An empirical investigation of generalization and transfer in reading comprehension. In Anna Korhonen, David R. Traum, and Lluís Màrquez (eds.), Proceedings of the 57th Conference of the Association for Computational Linguistics,

ACL 2019, Florence, Italy, July 28- August 2, 2019, Volume 1: Long Papers, pp. 4911–4921. Association for Computational Linguistics, 2019. doi: 10.18653/v1/p19-1485. URL https://doi.org/10.18653/v1/p19-1485.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Isabelle Guyon, Ulrike von Luxburg, Samy Bengio, Hanna M. Wallach, Rob Fergus, S. V. N. Vishwanathan, and Roman Garnett (eds.), Advances in Neural Information Processing Systems 30: Annual Conference on Neural Information Processing Systems 2017, December 4-9, 2017, Long Beach, CA, USA, pp. 5998–6008, 2017. URL https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html.

Denny Vrandecic and Markus Krötzsch. Wikidata: a free collaborative knowledgebase. Commun. ACM, 57(10):78–85, 2014. doi: 10.1145/2629489. URL https://doi.org/10.1145/2629489.

Stefan Wager, Sida Wang, and Percy Liang. Dropout training as adaptive regularization. In Christopher J. C. Burges, Léon Bottou, Zoubin Ghahramani, and Kilian Q. Weinberger (eds.), Advances in Neural Information Processing Systems 26: 27th Annual Conference on Neural Information Processing Systems 2013. Proceedings of a meeting held December 5-8, 2013, Lake Tahoe, Nevada, United States, pp. 351–359, 2013. URL https://proceedings.neurips.cc/paper/2013/hash/38db3aed920cf82ab059bfccbd02be6a-Abstract.html.

Yicheng Wang and Mohit Bansal. Robust machine comprehension models via adversarial training. In Marilyn A. Walker, Heng Ji, and Amanda Stent (eds.), Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT, New Orleans, Louisiana, USA, June 1-6, 2018, Volume 2 (Short Papers), pp. 575–581. Association for Computational Linguistics, 2018. doi: 10.18653/v1/n18-2091. URL https://doi.org/10.18653/v1/n18-2091.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, Mariama Drame, Quentin Lhoest, and Alexander M. Rush. Huggingface's transformers: State-of-the-art natural language processing, 2020.

Jun Yan, Yang Xiao, Sagnik Mukherjee, Bill Yuchen Lin, Robin Jia, and Xiang Ren. On the robustness of reading comprehension models to entity renaming. In Marine Carpuat, Marie-Catherine de Marneffe, and Iván Vladimir Meza Ruíz (eds.), Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL 2022, Seattle, WA, United States, July 10-15, 2022, pp. 508–520. Association for Computational Linguistics, 2022. doi: 10.18653/v1/2022.naacl-main.37. URL https://doi.org/10.18653/v1/2022.naacl-main.37.
