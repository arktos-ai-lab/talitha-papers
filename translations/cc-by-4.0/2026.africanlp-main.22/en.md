> Source text of "Sample-Size Scaling of the African Languages NLI Evaluation" by Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha, https://aclanthology.org/2026.africanlp-main.22/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Sample-Size Scaling of the African Languages NLI Evaluation

Anuj Tiwari, Oluwapelumi Ogunremu, Terry Oko-odion, Jesujuwon Egbewale, Hannah Sopuruchi Nwokocha

**Affiliations**  
Anuj Tiwari1, Oluwapelumi Ogunremu2, Terry Oko-odion3, Jesujuwon Egbewale4,  
Hannah Nwokocha5  
Noida Institute of Engineering and Technology1, ML Collective1,2,3,4,5  
, , ,  
, 

## Abstract

African languages have very little labelled data, and it is unclear if augmenting the quantity of annotation data reliably enhances downstream performance. The study is a systematic sample-size scaling study of natural language inference (NLI) on 16 African languages based on the AfriXNLI benchmark. Under controlled conditions, two multilingual transformer models with roughly 0.6B parameters XLM-R Large fine-tuned on XNLI and AfroXLM-R Large are tested on sample sizes of between 50 and 500 labeled examples and average their results across random subsampling runs. As opposed to the usual belief of monotonic increase with increased data, we find a strongly language-sensitive and often non-monotonic scaling behavior. Some languages show early saturation or decrease in performance with sample size as well as high variance in low resource regimes. These results indicate that the volume of data is not enough to guarantee stable profits to African NLI, creating the necessity of language-sensitive datasets creation and stronger multilingual modelling strategies.

## 1 Introduction

The latest advancements in NLP have been fuelled by massive pre-training and access to large amounts of labeled data. The advances have however benefited more high resource languages unfairly and many African languages are still underexamined in training and evaluation standards. Therefore, the key problem of multilingual and low-resource NLP is to learn the performance of the models in relation to the amount of labeled data available. One of the most widely used assumptions in machine learning is that as more and more data is labelled, the better the performance will be downstream. Although this assumption is usually true in high-resource environments, it has not yet been carefully studied in the case of the low-resource languages especially the African languages with various typological and morphological characteristics. Practically, annotation is expensive, and expansion of dataset without a clear indication of the benefit can be inefficient or even counterproductive.

This paper provides an analysis of the behavior of natural language inference (NLI) with respect to the amount of labeled data in African language models by using the AfriXNLI benchmark. Rather than proposing new models or datasets, our objective is to empirically characterize scaling behavior, performance stability, and variance across languages and models under controlled experimental conditions. In particular, we answer the following research questions:

RQ1: Does larger labeled data positively affect NLI performance when using African languages in AfriXNLI?

RQ2: How does scaling behavior vary across languages and models?

RQ3: To what extent are observed trends stable under random subsampling?

By answering these questions, we hope to offer empirical recommendations to dataset construction and evaluation practice in African NLP, as well as requirements on expectations of data scaling in low-resource semantic reasoning problems.

## 2 Related Work

Multilingual and African NLP Benchmarks The current research has contributed to the development of African-language NLP by extending the current standards and developing new assessment tools. AfriXNLI is a human-translated version of the XNLI benchmark of various African languages, allowing to evaluate the human natural language inference in low-resource conditions (Community, 2024) in a unified way.

MasakhaNER offers a named entity recognition system on a large scale on ten African languages, and this project proves that community-driven sets construction are effective in African NLP (Adelani et al., 2021). AfroLID presents neural language identification toolkit, spanning 517 languages in Africa, and greatly increasing the coverage of languages compared to the previous multi-lingual systems (Adebara et al., 2022). These combined efforts spell out long-term development towards determining assessment materials of the African languages in the context of multilingual NLP.

Scaling Data Laws and Efficiency In high-resource settings, language models exhibit predictable scaling behavior. (Kaplan et al., 2020) demonstrate that language modeling loss reduces according to power-law dependencies on both model size and dataset size. (Hoffmann et al., 2022) also show that compute-optimal training depends in proportionately more data, as the Chinchilla model can outperform much larger models trained on smaller data. (Muennighoff et al., 2023) however establish that performance improvements reduce quickly in data-constrained environments, and more compute or repeated data produces only small increases in performance. These results cast some doubts on the fact that classical scaling laws can be directly applied to low-resource and multilingual settings.

Data Scaling in Low-Resource NLP (Eiselen and Gaustad, 2023) look into the impact of the training data size on performance in African languages with particular attention to the morphologically diverse languages of South Africa. They demonstrate that although small data sets can be used to obtain useful models, languages with complex, conjunctive morphology need considerably more data to give similar performance. The importance of linguistic structure in relation to data efficiency is brought out in this work. Nonetheless, they only tested embedding-based models and problems like part-of-speech tagging and they pose the open question of behavior with data scaling in semantic reasoning problems and contemporary fine-tuned pre-trained language models.

African Languages: Scarcity of Data and Benchmarking Systemic under-representation (Hussen et al., 2025) report that today only a tiny share of the 2000+ languages of Africa have been trained on modern large language models, and that the field of African languages has been far under-represented 15 compared to its representation across the world. (Adebara and Abdul-Mageed, 2022) attributes such scarcity to the fact that African languages are structurally unsupported by the current large language model development, and are significantly underrepresented relative to their global distribution. The latest benchmark projects like AfroBench (Ojo et al., 2025) and IrokoBench (Adelani et al., 2025) extend assessment to African languages and task categories, like reasoning and natural language understanding. Even with this extended coverage, it is evident that these benchmarks always indicate significant performance differences between African and high-resource languages, and that there are still continued issues in modeling and evaluation.

Multilingual Representation Models Multilingual encoders such as mBERT (Devlin et al., 2019) and XLM-R (Conneau et al., 2020), which have training based on pre-training on multiple languages, are commonly used as multilingual NLP baselines. (Conneau et al., 2020) demonstrate that multilingual pre-training significantly improves the cross-lingual test of XLM-R, especially on low-resource languages. Although these models can be shown to be effective in zero-shot transfer, their response to an incremental scale of data of a single African language has not been thoroughly explored. Our study supplements this literature by giving an empirical examination of sample-size scaling action of African-languages NLI.

## 3 Experimental Setup

## 3.1 Dataset

We use the AfriXNLI benchmark, which consists of the sentence pairs of NLI translated to various African languages. We use 16 languages in our experiments which adopt a variety of language families, scripts, and typological properties which are represented in AfriXNLI. All tests are performed on the test splits. Simulating the various labeled data regimes, we adjust the number of test examples to be evaluated by randomly subsampling, but we do not adjust the model parameters.

## 3.2 Models

To allow us to compare pre-training strategies, we assess two multilingual transformer models from similar architectures with about 0.6 billion parameters. The first model, XLM-R Large fine-tuned on XNLI (Davison, 2020) is a powerful task-aligned multilingual baseline constructed on the XLM-R model (Conneau et al., 2020). The second model, AfroXLM-R Large (Alabi et al., 2022) is an African-based form of XLM-R trained with more focus on African-language-based data.

With the choice of similar scale and architecture model, we factor out the influence of pre-training data composition and language coverage and reduce the impact of model size.

## 3.3 Evaluation

For each language-model pair, we evaluate performance at sample sizes ranging from 50 to 500 examples. To control variance due to the selection of the data, we run several random subsampling runs to calculate the mean and standard deviation between the runs of a given sample size.

The most common metric that we report is accuracy, however, we also report precision and F1-score. Such an assessment plan allows us to differentiate between systematic scaling effects and those caused by sampling.

## 4 Results

## 4.1 Evaluation Variance between Sample Sizes

We initially analyse the patterns of the evaluation variance with the change in size of the sample. The standard deviation of the accuracy is reported in Figure 1 in the aggregate form over all the languages and models. The maximum variance is in low-resource samples (50-100 examples) and is sharply decreasing with increase in the sample size that reaches a point of an average of 300 samples after which the variance is constant.

This tendency shows that small sets of evaluation produce very unstable performance estimates which are highly dependent on the specific sets of samples that one is analyzing. With an increase in sample size, the variance decreases implying that the bigger the evaluation sets, the more true model performance is likely to have been estimated.

Figure 2 also further modifies this effect by model. Both XLM-R Large and AfroXLM-R Large have the following qualitative trend: large variance at the beginning of the sample size, and this is followed by a sharp rise in the value of the sample size. Although the absolute levels of different variance are slightly different, the overall trend is maintained in all models which implies that the instability of evaluation is not particular to a given pre-training strategy.

p03-01.png

Figure 1: Evaluation variance (standard deviation of accuracy) as a function of sample size, aggregated across all languages and models. The variance decreases very rapidly with the size of the sample meaning that evaluation regimes with low resources are unstable.

p03-02.png

Figure 2: Comparison of evaluation variance with sample size, separately by XLM-R Large and AfroXLM-R Large. Both models show high variance in low-resource regimes and stabilize with larger evaluation sets.

## 4.2 Trends of Global Scaling across Languages and Models

As the sample size increases, the variance reduces, however, accuracy may not necessarily increase monotonically. Figure 3 provides a heatmap of scaling slopes of every language model pair, indicating whether the performance improves, stays constant or reduces with increased sample size.

The heatmap indicates that there is significant heterogeneity in languages. There are some nearly zero or slightly positive slopes, that is, weak gains or early saturation, and also negative slopes, that is, systematic degradation in performance with increasing evaluation sets becoming larger and more representative. Such patterns exist in both models, indicating that the scaling behaviour is highly language-specific, as opposed to being model-driven.

p04-01.png

Figure 3: Scaling slope heatmap on accuracy between language-model pairs. Positive slopes mean that the performance improves as the sample size increases and negative slope means that the performance deteriorates.

## 4.3 Scaling Behavior Dependent on Language: Yoruba vs Kinyarwanda

To illustrate these trends concretely, we analyze scaling behavior for Yoruba and Kinyarwanda under each model. Figure 4 shows results for XLM-R Large. Yoruba exhibits pronounced small-sample optimism, with relatively high accuracy at 50 examples followed by a consistent decline as sample size increases. This monotonic degradation suggests that small evaluation subsets overestimate performance, masking systematic errors that emerge with broader coverage.

p04-02.png

Figure 4: Yoruba and Kinyarwanda evaluation scaling behaviour with XLM-R Large. Yoruba experiences monotonic deterioration as the sample size increases and Kinyarwanda experiences initial improvement and afterwards saturation.

p04-03.png

Figure 5: Yoruba and Kinyarwanda AfroXLM-R Large evaluation scaling behavior. The non-monotonic tendencies that are specific to language prevail within models.

Conversely, there is a slight rise in performance of Kinyarwanda up to around 150 examples after which it starts to decrease and stabilize. At bigger sample sizes, variance collapses, meaning that it can no longer be measured with its actual performance level by the smaller subsets.

The same comparison is made in Figure 5 on AfroXLM-R Large. The qualitative trends are similar: Yoruba demonstrates again decreasing accuracy with the growing sample size at the same time Kinyarwanda demonstrates initial gains and then stabilities. The fact that such trends are maintained in the models supports the conclusion that the scaling behavior is more language-specific than model-specific.

## 5 Discussion

Our findings dispute the widely held belief that more uniformly augmented data is always better to use when applying African-language natural language inference. In languages, non-monotonic scaling behavior in evaluation accuracy is observed, where information other than data quantity influences it, e.g. the distribution of labels, ambiguity in translations and representativeness of evaluation subsets contribute significantly.

Notably, we come up with conclusions about AfriXNLI only and these need not be generalized as being applicable in all African languages. However, the similarity in trends observed at random subsampling runs and between two different multilingual models indicates that it is systematic, and not incidental.

Evaluation bias and small-sample optimism Among the main conclusions that this research made is that small sample evaluation is systematically biased in overestimating the performance of the models. The figure below (Figures 1 and 2) indicated that at sample sizes smaller than 200 evaluation variance is high resulting in unstable and optimistic bias accuracy estimates. With increase in sample size, both variance and accuracy collapse and this is not due to decreasing model quality but rather due to harder instances, neutral cases, and translation ambiguities displayed by larger evaluation sets that are underrepresented in small samples. This point is crucial: we are examining reliability of evaluation and not learning curves, and the apparent decline in performance indicates the lower estimation bias and not the alterations of the model behavior.

Language-specific non-monotonic scaling Figure 3, the scaling slope heatmap, indicates that there is a lot of heterogeneity between languages. Although in some languages, the slopes are weakly positive or near-zero, in others, the slopes are negative, which means that the performance of a language deteriorates as sets of evaluations increase. These patterns are present in both models and it is revealed that scaling behavior is more language dependent than model dependent. The differences between Yoruba and Kinyarwanda case studies, Figures 4 and 5, illustrate this contrast quite well: Yoruba has high small-sample optimism and decreases in a monotonic way, whereas Kinyarwanda has small gains at the start and stagnates. These variations indicate that an individual set evaluation size might provide inaccurate results when used across languages when used consistently.

Pre-training strategies Model effects Even though AfroXLM-R Large can achieve significantly better accuracy and reduced variance at very small sample sizes than XLM-R Large fine-tuned on XNLI, both models have similar qualitative scaling behaviors across languages. Africa-centric pre-training improves initial stability but does not eliminate non-monotonic scaling or language specific evaluation bias. This implies that data composition pre-training is not enough to consider the heterogeneity of African-language NLI assessment and that the choice of the model cannot influence not only stability in the evaluation but also absolute performance.

Benchmarking and evaluation implications These findings have direct methodological implications. Single scores on small test sets of accuracy can significantly exaggerate the ability of models to perform under low resource conditions. The larger sets of evaluation decrease variance and bias but can indicate lower real performance and therefore makes comparing studies more difficult. We also suggest that African language benchmarks should report variance between subsamples, should not over rely on small held-out sets, and should take into account language specific evaluation sizes instead of fixed-size test sets.

Overall, we find that the amount of data is not sufficient to ensure credible assessment on the part of African NLI. Rather, meaningful benchmarking in a low resource multilingual setting requires representative sampling, meticulous dataset construction, and stability analysis to contribute to it.

Evaluation stability and saturation In order to measure stability in evaluation, we approximate a saturation value of each language-model combination, which is the minimum size of the evaluation where the mean accuracy is varied by at most ±0.5%. The smallest sample size at which additional increments in evaluation data do not produce significant performance variations is called the n∗ .

p05-01.png

In case there is no n ≤ 500, we declare saturation point as > 500. We are not training, but only testing. Here saturation refers to the amount of evaluation data one only needs to achieve the stabilization of the estimated performance.

Table 1: The saturation points are estimated at a sample size of ">500" at which the average error levels off within ±0.5% between the languages and models.

p06-01.png

Table 1 provides the summary of these saturation points in all languages and models. We find very great language to language disparity. In some languages (e.g., Shona, Yoruba, Xhosa) as few as 200 or 250 evaluation samples can give the required stable performance estimates, whereas in others (e.g., Swahili, Kinyarwanda, Oromo) it can take 400 or 450 samples. It is worth noting that Wolof underestimates performance even in 500 samples of XLM-R Large, and this implies that Wolof remains unstable in performance estimation.

These variations are much the same across models indicating that language and dataset specific factors are the primary causes of saturation behaviour as opposed to model architecture itself. Overall, these findings indicate that model performance can be significantly misestimated using fixed-size evaluation benchmarks in the case of African languages, and that the required volume of evaluation data to make reliable estimates can differ significantly across languages.

## 6 Limitations

The limitations of our study are as follows:

Dataset scope All experiments are conducted on AfriXNLI; thus, observed trends may reflect dataset-specific properties such as translation artifacts or label distribution biases.

Evaluation vs learning We get the evaluation behavior as opposed to the dynamics of learning. Models do not optimize on successively large training sets hence results reflect the stability and bias of the performance estimates, not the improvement in performance with more training data.

Model scale The scale of experiments is restricted to 2 models of multilingual size 0.6b. Relationships between data scaling and scales of models are not investigated.

Regardless of these constraints, the fact that trends were similar among languages, models, and random subsampling runs implies that we have been able to capture systematic elements of evaluation reliability to African NLI.

## 7 Future Work

This analysis can be developed in several ways in future work:

Broader tasks and datasets The generalizability of the found evaluated scaling behaviour of the study should be tested by extending the study to other African NLP benchmark tasks, like sentiment analysis or named entity recognition.

Linguistic and dataset effects Adding linguistic metadata, label distributions and tokenization statistics can be useful to explain language behavioral specifics of saturation and non-monotonic scaling.

Learning dynamics Learning scaling behavior: Fine-tuning, but not evaluation, would help illuminate the effect of the addition of labeled data on real model learning with African languages.

## 8 Conclusion

Here we provide a detailed study of scale behavior in terms of sample-size on the AfriXNLI benchmark using African languages. Our results based on controlled evaluation in 16 languages and two multilingual models and a series of random subsampling runs demonstrate that growth in evaluation data does not come at uniform or monotonic benefits. Rather, scaling behavior is very language-specific, usually non monotonic, and hugely influenced by evaluation variation under low resource limitations.

We show that the performance estimates of small evaluation subsets are often optimistically biased, whereas the estimates of larger subsets are indicative of latent difficulty and their estimates are more stable. This demonstrates the difference between the evaluation reliability and model learning as one of the key issues in the African NLP.

On our results, we suggest: (i) do not use single-point assessment on very small test sets and report the mean ± standard deviation on more than one subsample, (ii) supplement aggregate measures with per-class measures and (iii) use at least 300 evaluation samples unless otherwise, and consider results below this scale as high-noise measures. In a broader sense, our paper warns on naive beliefs about the reliability of increased information as a means to have dependable evaluation and the need to have practices that are evaluation conscious in benchmarking of African languages.

## References

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814-3841. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, and 1 others. 2021. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, pages 1116-1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, and 1 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and 1 others. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning". In Proceedings of the 29th International Conference on Computational Linguistics. International Committee on Computational Linguistics.

Masakhane NLP Community. 2024. Afrixnli: Dataset.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, and 1 others. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440-8451.

Joe Davison. 2020. Xlm-roberta large fine-tuned on xnli. Hugging Face model.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Roald Eiselen and Tanja Gaustad. 2023. Deep learning and low-resource languages: How much data is enough? a case study of three linguistically distinct south african languages. In Proceedings of the Fourth Workshop on Resources for African Indigenous Languages (RAIL 2023), pages 42-53. Association for Computational Linguistics.

Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, and 1 others. 2022. Training compute-optimal large language models. In Proceedings of NeurIPS.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. ArXiv, abs/2506.02280.

Jared Kaplan, Sam McCandlish, T. J. Henighan, and 1 others. 2020. Scaling laws for neural language models. ArXiv, abs/2001.08361.

Niklas Muennighoff, Sébastien Candido, Jonathan Vamalké, and 1 others. 2023. Scaling data-constrained language models. https://sl1nk.com/wyS64.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, and 1 others. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095. Association for Computational Linguistics.

## A Appendix - Full Results for models

Table 2: Evaluation of Swahili with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-01.png

Table 3: Evaluation of Lingala with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-02.png

Table 4: Evaluation of Igbo with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-03.png

Table 5: Evaluation of Hausa with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-04.png

Table 6: Evaluation of Yoruba with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-05.png

Table 7: Evaluation of Kinyarwanda with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-06.png

Table 8: Evaluation of Zulu with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-07.png

Table 9: Evaluation of Amharic with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p08-08.png

Table 10: Evaluation of Southern sotho with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-01.png

Table 11: Evaluation of Oromo with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-02.png

Table 12: Evaluation of Twi with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-03.png

Table 13: Evaluation of Shona with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-04.png

Table 14: Evaluation of Xhosa with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-05.png

Table 15: Evaluation of Wolof with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-06.png

Table 16: Evaluation of Luganda with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-07.png

Table 17: Evaluation of Ewe with xlm-roberta-large-xnli. Measures are provided of means ± standard deviation.

p09-08.png

Table 18: Evaluation of Swahili with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-01.png

Table 19: Evaluation of Lingala with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-02.png

Table 20: Evaluation of Igbo with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-03.png

Table 21: Evaluation of Hausa with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-04.png

Table 22: Evaluation of Zulu with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-05.png

Table 23: Evaluation of Yoruba with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-06.png

Table 24: Evaluation of Kinyarwanda with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-07.png

Table 25: Evaluation of Amharic with afro-xlmr-large. Measures are provided of means ± standard deviation.

p10-08.png

Table 26: Evaluation of Southern sotho with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-01.png

Table 27: Evaluation of Oromo with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-02.png

Table 28: Evaluation of Twi with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-03.png

Table 29: Evaluation of Shona with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-04.png

Table 30: Evaluation of Xhosa with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-05.png

Table 31: Evaluation of Wolof with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-06.png

Table 32: Evaluation of Luganda with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-07.png

Table 33: Evaluation of Ewe with afro-xlmr-large. Measures are provided of means ± standard deviation.

p11-08.png
