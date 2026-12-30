> Source text of "Translation or Recitation? Calibrating Evaluation Scores for Machine Translation of Extremely Low-Resource Languages" by Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi, https://aclanthology.org/2026.acl-short.29/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Translation or Recitation? Calibrating Evaluation Scores for Machine Translation of Extremely Low-Resource Languages

Danlu Chen, Ka Sing He, Jiahe Tian, Chenghao Xiao, Zhaofeng Wu, Taylor Berg-Kirkpatrick, Freda Shi

**Affiliations**  
Danlu Chen1, Ka Sing He1, Jiahe Tian2, Chenghao Xiao3, Zhaofeng Wu4,  
Taylor Berg-Kirkpatrick1, Freda Shi5,6  
UC San Diego1, New York University2, Durham University3,  
MIT4, University of Waterloo5, Vector Institute6  


## Abstract

The landscape of extremely low-resource machine translation (MT) is characterized by perplexing variability in reported performance, often making results across different language pairs difficult to contextualize. For researchers focused on specific language groups—such as ancient languages—it is nearly impossible to determine if breakthroughs reported in other contexts (e.g., native African or American languages) result from superior methodologies or are merely artifacts of benchmark collection. To address this problem, we introduce the FRED Difficulty Metrics, which include the Fertility Ratio (F), Retrieval Proxy (R), Pre-training Exposure (E), and Corpus Diversity (D) and serve as dataset-intrinsic metrics to contextualize reported scores. These metrics reveal that a significant portion of result variability is explained by train-test overlap and pre-training exposure rather than model capability. Additionally, we identify that some languages — particularly extinct and non-Latin indigenous languages — suffer from poor tokenization coverage (high token fertility), highlighting a fundamental limitation of transferring models from high-resource languages that lack a shared vocabulary. By providing these indices alongside performance scores, we enable more transparent evaluation of cross-lingual transfer and provide a more reliable foundation for the XLR MT community.

## 1 Introduction

Multilingual pre-trained models have significantly advanced machine translation for low-resource languages through cross-lingual transfer learning (NLLB Team et al., 2024). However, performance across extremely low-resource settings exhibits a staggering degree of variation. Recent studies (Haddow et al., 2022) show that while some African and ancient languages can achieve BLEU scores exceeding 40, certain American or South Asian indigenous languages struggle to reach 5 BLEU under similar settings, i.e., translating to a high-resource language with a similar amount of training data.

p01-01.png

Figure 1: Performance distribution of extremely low-resource (XLR) languages in machine translation, shown as scattered outliers. The green line represents the mean performance of mBART when fine-tuned on varying sizes of training data from five high-resource languages (see Table 5 and §2.1 for details), with the shaded region indicating ±1 standard deviation.

This disparity creates a significant barrier for the MT community (Silva et al., 2024). Without a standardized way to provide context for these results, it is difficult to interpret whether a high BLEU score indicates an effective model or a benchmark with unnaturally low complexity. The issue goes beyond metric choices: while BLEU is not suitable enough for morphologically rich languages, we identify a similar trend with ChrF. These observations raise a fundamental question: Is the variability in MT performance due to inherent linguistic properties, or is it an artifact of how benchmark datasets were collected?

To answer this question, we consider a specific category: Extremely Low-Resource (XLR) languages. We characterize XLR languages as those that exist in the "blind spot" of current multilingual models—lacking both the monolingual data required for effective pre-training and the lexical (subword) overlap necessary for efficient transfer learning (Haddow et al., 2022). To establish a performance baseline, we cap high-resource language datasets to extremely low-resource sizes (ranging from 10³ to 10⁶ sentences). As illustrated in Figure 1, we plot the performance of mBART (Tang et al., 2020) on five typologically diverse high-resource languages as a reference region.

We find that the performances of many XLR languages act as significant outliers: some vastly overperform relative to their size, while others achieve scores much lower than the baseline. We hypothesize that train-test data relationships, not just training size or architecture, drive these discrepancies. To verify the hypothesis, we propose Difficulty Metrics—Fertility Ratio (F), Retrieval Proxy (R), Pre-training Exposure (E), and Corpus Diversity (D)—to contextualize MT benchmarks and identify when high scores correlate with low diversity or contamination.

Our contributions are as follows:

We provide a systematic analysis of data quality factors driving result variability in XLR MT, advancing understanding of when and why transfer learning from high-resource languages fails.

We establish high-resource reference baselines by constraining data to XLR sizes (10³-10⁶ sentences), providing controlled performance references.

We introduce the FRED Difficulty Metrics that quantify task complexity independent of model performance, improving transparency of reported gains.

We identify that underperforming outliers suffer from poor lexicon overlap with pre-trained models, highlighting structural limits of transfer learning for non-digitized languages.

## 2 Methods

XLR languages exhibit extreme performance variability (BLEU 5–40+) without interpretable context, making it impossible to distinguish genuine translation capability from benchmark artifacts. We address this through two complementary approaches: (1) establishing controlled reference baselines, and (2) introducing difficulty metrics that quantify dataset characteristics.

p02-01.png

Table 1: Summary of the four core metrics (F, R, E, D) quantify intrinsic task difficulty.

## 2.1 Establishing High-Resource Reference Baselines

A key challenge in evaluating XLR performance is the lack of controlled baselines. To address this, we establish reference baselines by artificially restricting high-resource MT systems to extremely low-resource sizes (training data ranging from 10³ to 10⁶ sentences), providing a "gold standard" for expected behavior under data-constrained conditions.

We select five typologically diverse languages—Finnish (fi), Chinese (zh), Arabic (ar), Japanese (ja), and Hindi (hi)—with details shown in Appendix Table 5 and fine-tune mBART on them. These languages represent distinct language families and writing systems (Alphabetic, Logographic, Abjad, Moraic, and Abugida orthographies), ensuring the baselines account for different morphological and orthographic challenges independent of data availability.

## 2.2 FRED Difficulty Metric Definition

The performance of MT systems is heavily influenced by the underlying data distribution and benchmark characteristics. To move beyond raw performance scores, we propose four Difficulty Metrics that quantify dataset complexity (Table 1).

We describe all metrics below, and refer to appendix E for detailed implementation. By design, these metrics are computationally efficient and nonparametric, with the computational overhead reported in Appendix G.

Token Fertility (F), defined as the ratio of tokens to characters (N<sub>token</sub>/N<sub>char</sub>), which captures the efficiency of tokenization. We calculate the F-score on both the source and target sides and report the larger one. Note that this is not a commonly seen fertility metric in the literature, but we find it is a good indicator of tokenization quality. For example, for extinct languages, there is no unicode code point overlapped with modern pretraining data.

Retrieval Proxy (R). The R score simulates the performance of a perfect retrieval-based system, establishing a ceiling on what can be achieved through memorization alone. For each test sentence, we identify its nearest neighbor in the training set and measure target similarity:

p03-01.png

where j* = arg max<sub>j:(xⱼ,yⱼ)∈Dtr</sub> f(x<sub>i</sub>, x<sub>j</sub>), and f denotes a base metric such as BLEU. Higher R scores indicate that simple nearest-neighbor retrieval without cross-lingual understanding can achieve competitive results, signaling low inherent task difficulty. We adopt R score rather than training a full phrase-based SMT (PBSMT) pipeline because it is substantially more compute-efficient and requires far fewer hyperparameters, while remaining by design similar to SMT performance, as we show in Section 3.5.

Pre-training Exposure (E), which quantifies overlap between evaluation data and the model's pre-training corpus. Let G<sub>te</sub> be the set of unique n-grams in the test set target sentences, and count(g, D<sub>pt</sub>) be the frequency of 4-gram g within the pre-training corpus D<sub>pt</sub>, calculated using infini-gram (Liu et al., 2025):

p03-02.png

A high E score indicates that test data contains phrases frequently seen during pre-training, suggesting the model may rely on memorization rather than cross-lingual transfer.

Corpus Diversity (D). This metric evaluates lexical diversity by measuring similarity between training and test instances, similar to self-BLEU (Zhu et al., 2018). We compute the average pairwise similarity between all training and test instances:

p03-03.png

A high D score indicates similar vocabulary and phrasal patterns between training and test sets (low lexical diversity), which is a common phenomenon in domain-restricted corpora.

p03-04.png

Table 2: Overview of FRED difficulty metrics to measure the data quality of different languages (translating into high-resource direction). The column of Reported scores of high-resource language group are shown here for reference and trained by us and the low-resource pairs from different languages groups are excerpted from corresponding papers (citations are listed in the table). E-Score is calculated on the target side. ∗ For Americas Group, we also reported chrF++ score in parenthesis below BLEU score. For a complete data, refer to Appendix (Table 6).

## 3 Experiments and Analysis

## 3.1 Dataset Collection and Analysis

We surveyed low-resource workshops and papers at *ACL conferences over the past three years. As shown in Appendix Table 4, XLR languages fall into three groups: (1) under-represented languages with substantial speakers but limited digital presence (e.g., African and Indic); (2) endangered languages with small speaker communities (e.g., Formosan and Americas indigenous); and (3) ancient (extinct) languages with fixed corpora (e.g., Ancient Egyptian and Akkadian).

For fair comparison, we report numbers without extra training data, primarily using pre-trained models. Table 2 shows metrics for translation into high-resource direction; the reverse direction is in Appendix Table 6.

## 3.2 Interpreting Metrics Against Baselines

The high-resource group is a synthetic setting where we cap training at 10k parallel sentences to approximate low data volume. This baseline cannot reproduce the full diversity of authentic low-resource conditions—e.g., orthographic and transcription practices, domain shift, and small-community data ecosystems—but it isolates how otherwise high-resource language pairs behave when the only bottleneck is limited supervised training data.

High-resource baselines establish expected ranges. It exhibits mean D-BLEU of 1.37 and R-BLEU of 3.24, indicating relatively high sentence diversity and low train-test overlap. The average E-score of 96.9 shows moderate pre-training exposure. These values provide reference points: XLR languages significantly deviating from these ranges likely have data quality issues rather than inherent linguistic difficulty.

Not all XLR languages can match baseline diversity. For ancient languages like Akkadian (akk) and Ancient Egyptian (egy), R-scores of 32.10 and 23.43 far exceed the baseline range (3.24). This is not an error but a real constraint: with fixed, limited corpora, achieving low train-test similarity is infeasible. The low-resource setting is not realistically fixable for extinct languages, since no new native text can be produced and corpora cannot grow beyond what has been attested. However, these high R-scores explain their unexpectedly high BLEU scores (44.41 and 34.45)–the task is genuinely easier due to memorization opportunities.

## 3.3 Metric Correlation Analysis

p04-01.png

Table 3: Individual R² for Hybrid Regression Model (BLEU/ChrF/chrF++).

We conducted a regression correlation analysis between the proposed metrics, training size, and model performance (details can be found in Appendix A). R-score emerges as the dominant predictor (R² = 0.582), explaining over 58% of performance variance. This confirms our hypothesis that train-test relationships matter more than training size in XLR MT. Additionally, we found E-Score has very little correlation compared to other factors, which suggests in XLR MT, pre-training data contamination is not the most significant issue.

## 3.4 Specific Findings for Language Groups

High performance explained by high R-scores. Ancient languages such as Akkadian and Ancient Egyptian achieve BLEU scores exceeding 40—dramatically above the high-resource baseline (Figure 1). Our metrics reveal the reason: their R-scores (32.10 and 23.43) are 6-10× higher than the baseline (3.24), indicating that even perfect retrieval would achieve strong performance. These languages represent the easiest XLR translation tasks due to limited corpus diversity.

Token fertility reveals structural limits. Formosan and ancient languages show fertility approaching 1.0, meaning nearly every character becomes a separate token, indicating a tokenization failure: the pre-trained model lacks subword units for efficient representation. Compared to Americas languages with better tokenization (fertility 0.40), these languages show marginal improvement over R-score baselines. Formosan neural models average BLEU 8.14, far below the R score of 13.81, suggesting that these models cannot learn from poorly represented data.

Neural models should outperform retrieval baselines. The R score represents a trivial lower bound, i.e., what nearest-neighbor matching achieves without any learning. Yet many XLR MT systems fail to surpass it. For example, Zulu's R-score achieves BLEU 32.85, exceeding the best neural model (21.2). Similarly, some Americas languages, such as Wayuunaiki (guc), peak at ChrF++ 12.58, well below their R-score (23.89). This suggests systematic underfitting or poor hyperparameter tuning (Sennrich and Zhang, 2019), as effective and meaningful neural models should surpass simple retrieval.

Pre-training gaps explain Americas underperformance. Despite comparable D scores and R scores to high-resource baselines, Americas languages achieve lower ChrF. Their E scores (0.24-0.65) are 100× lower than high-resource languages (86-114). Without pre-training coverage, these languages rely on cross-lingual transfer from limited parallel data, validating prior observations about monolingual data importance (Mager et al., 2023).

## 3.5 R-score and SMT correlation

We also plot correlation maps between PBSMT (Koehn et al., 2003; Voita et al., 2019) and R-score (Figure 3). R-score is a more efficient way to obtain PBSMT-aligned signals: it is parameter-free and does not require training or tuning an SMT system, yet tracks PBSMT closely in practice. Figure 3 shows PBSMT versus R-BLEU across languages: the two track each other closely, with Pearson r = 0.592, and removing four outliers from the African and Ancient corpora raises the coefficient to 0.917. Together, these patterns indicate strong agreement between PBSMT and R-BLEU.

p05-01.png

Figure 2: Scores of PBSMT versus R-BLEU by language groups.

## 4 Conclusion

We investigated variability in XLR machine translation performance, establishing that much stems from dataset characteristics rather than linguistic properties or model capabilities. Our analysis reveals clear patterns: overperforming outliers benefit from high train-test similarity or pre-training exposure, while underperforming outliers suffer from poor tokenization and minimal pre-training representation. These findings highlight fundamental limitations: pre-trained multilingual models cannot effectively transfer to languages outside their representation space.

We strongly encourage future XLR MT research to report the proposed FRED Difficulty Metrics alongside standard metrics (BLEU, ChrF, and etc.), enabling reliable cross-study comparisons and helping distinguish genuine methodological advances from benchmark artifacts.

## Limitations

While BLEU or ChrF (and their variants) scores provide a common evaluation metric, their comparability across different languages remains challenging. The automatic FRED difficulty metrics we propose are a step toward better evaluation of extremely low resource languages, but there is room for improvement, particularly in the measurement of lexicon overlap or token fertility.

The performance of mBART on the five high-resource languages, though informative, could be enhanced with more fine-grained approximations. Future work could benefit from more detailed analyses to better distinguish outliers in XLR languages in machine translation.

We wish we have more time to investigate the correlation between the monolingual data and the performance of the models, which we could also apply similar E-score to the monolingual data.

## Ethics Statement

This work highlights the challenges faced by extremely low-resource languages, which we define as those with fewer than 1M training examples and without additional unlabeled resources. By emphasizing this definition, we aim to underscore the need for more effective cross-lingual transfer learning approaches that can operate in data-scarce scenarios.

We have made efforts to ensure that the data we examined in this paper represents languages from diverse regions around the world, promoting inclusivity and comprehensiveness in our analysis.

## Acknowledgements

## Notes

1 https://github.com/taineleau/FRED-loresMT/

2 For non-latin languages, the number of characters is counted by len(str.split()) in Python.

3 Any n-gram size can be used, 4 is out of rule-of-thumb.

4 https://github.com/facebookresearch/fairseq/blob/nllb/examples/nllb/data/download_parallel_corpora.py

## References

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022a. A few thousand translations go a long way! leveraging pre-trained models for african news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation.

Danlu Chen, Freda Shi, Aditi Agarwal, Jacobo Myerston, and Taylor Berg-Krikpatrick. 2024. Logogramnlp: Comparing visual and textual representations of ancient logographic writing systems for nlp. ACL.

Mattia De Cao, Nicola De Cao, Angelo Colonna, and Alessandro Lenci. 2024. Deep learning meets egyptology: a hieroglyphic transformer for translating Ancient Egyptian. In Proceedings of the 1st Workshop on Machine Learning for Ancient Languages (ML4AL 2024), pages 71–86, Hybrid in Bangkok, Thailand and online. Association for Computational Linguistics.

Ona De Gibert, Robert Pugh, Ali Marashian, Raul Vazquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno, Angel Lino, Rolando Coto-Solano, Aldo Alvarez, Marvin AgüeroTorales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, Shruti Rijhwani, Katharina Von Der Wense, and Manuel Mager. 2025. Findings of the AmericasNLP 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the Americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 134–152, Albuquerque, New Mexico. Association for Computational Linguistics.

Abteen Ebrahimi, Ona de Gibert, Raul Vazquez, Rolando Coto-Solano, Pavel Denisov, Robert Pugh, Manuel Mager, Arturo Oncevay, Luis Chiruzzo, Katharina von der Wense, and Shruti Rijhwani. 2024. Findings of the AmericasNLP 2024 shared task on machine translation into indigenous languages. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 236–246, Mexico City, Mexico. Association for Computational Linguistics.

Gideon George, Olubayo Adekanmbi, and Anthony Soronnadi. 2024. Tangalenlp: Building po tangle to english parallel corpora and machine translation of the tangle (tangale) language. In 5th Workshop on African Natural Language Processing.

Barry Haddow, Rachel Bawden, Antonio Valerio Miceli Barone, Jindřich Helcl, and Alexandra Birch. 2022. Survey of low-resource machine translation. Computational Linguistics, 48(3):673–732.

Tom Kocmi, Eleftherios Avramidis, Rachel Bawden, Ondřej Bojar, Anton Dvorkovich, Christian Federmann, Mark Fishel, Markus Freitag, Thamme Gowda, Roman Grundkiewicz, Barry Haddow, Philipp Koehn, Benjamin Marie, Christof Monz, Makoto Morishita, Kenton Murray, Makoto Nagata, Toshiaki Nakazawa, Martin Popel, Maja Popović, and Mariya Shmatova. 2023. Findings of the 2023 conference on machine translation (WMT23): LLMs are here but not quite there yet. In Proceedings of the Eighth Conference on Machine Translation, pages 1–42, Singapore. Association for Computational Linguistics.

Philipp Koehn, Franz Josef Och, and Daniel Marcu. 2003. Statistical phrase-based translation. In Proceedings of the 2003 human language technology conference of the north american chapter of the association for computational linguistics, pages 127–133.

Guillaume Lample, Myle Ott, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. 2018. Phrase-based neural unsupervised machine translation.

Jiacheng Liu, Sewon Min, Luke Zettlemoyer, Yejin Choi, and Hannaneh Hajishirzi. 2025. Infini-gram: Scaling unbounded n-gram language models to a trillion tokens.

Manuel Mager, Rajat Bhatnagar, Graham Neubig, Ngoc Thang Vu, and Katharina Kann. 2023. Neural machine translation for the indigenous languages of the Americas: An introduction. In Proceedings of the Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP), pages 109–133, Toronto, Canada. Association for Computational Linguistics.

Toshiaki Nakazawa, Kazutaka Kinugawa, Hideya Mino, Isao Goto, Raj Dabre, Shohei Higashiyama, Shantipriya Parida, Makoto Morishita, Ondřej Bojar, Akiko Eriguchi, Yusuke Oda, Chenhui Chu, and Sadao Kurohashi. 2023. Overview of the 10th workshop on Asian translation. In Proceedings of the 10th Workshop on Asian Translation, pages 1–28, Macau SAR, China. Asia-Pacific Association for Machine Translation.

NLLB Team et al. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841.

Atul Kr. Ojha, Chao-hong Liu, Ekaterina Vylomova, Flammie Pirinen, Jade Abbott, Jonathan Washington, Nathaniel Oco, Valentin Malykh, Varvara Logacheva, and Xiaobing Zhao, editors. 2023. Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023). Association for Computational Linguistics, Dubrovnik, Croatia.

Santanu Pal, Partha Pakray, Sahinur Rahman Laskar, Lenin Laitonjam, Vanlalmuansangi Khenglawt, Sunita Warjri, Pankaj Kundan Dadure, and Sandeep Kumar Dash. 2023. Findings of the WMT 2023 shared task on low-resource Indic language translation. In Proceedings of the Eighth Conference on Machine Translation, pages 682–694, Singapore. Association for Computational Linguistics.

Matt Post. 2018. A call for clarity in reporting bleu scores.

Jonne Sälevä and Constantine Lignos. 2024. Language model priors and data augmentation strategies for low-resource machine translation: A case study using Finnish to Northern Sámi. In Findings of the Association for Computational Linguistics ACL 2024, pages 12949–12956, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Rico Sennrich and Biao Zhang. 2019. Revisiting low-resource neural machine translation: A case study. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 211–221.

Ana Silva, Nikit Srivastava, Tatiana Moteu Ngoli, Michael Röder, Diego Moussallem, and Axel-Cyrille Ngonga Ngomo. 2024. Benchmarking low-resource machine translation systems. In Proceedings of the Seventh Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2024), pages 175–185, Bangkok, Thailand. Association for Computational Linguistics.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning.

Elena Voita, Rico Senrich, Fedor Ratnikov, and Standa Kuřík. 2019. Moseskit: Train moses phrase-based machine translation without the pain of configuring it. https://github.com/yandexdataschool/moseskit.

Mahshar Yahan and Dr. Mohammad Islam. 2025. Leveraging large language models for Spanish-indigenous language machine translation at AmericasNLP 2025. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), pages 126–133, Albuquerque, New Mexico. Association for Computational Linguistics.

Francis Zheng, Edison Marrese-Taylor, and Yutaka Matsuo. 2024. Improving low-resource machine translation for formosan languages using bilingual lexical resources. In Findings of the Association for Computational Linguistics ACL 2024, pages 11248–11259, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

Zebiao Zhou, Hui Li, Xiangxun Zhu, and Kangzhen Liu. 2025. TranssionMT's submission to the Indic MT shared task in WMT 2025. In Proceedings of the Tenth Conference on Machine Translation, pages 1271–1275, Suzhou, China. Association for Computational Linguistics.

Yaoming Zhu, Sidi Lu, Lei Zheng, Jiaxian Guo, Weinan Zhang, Jun Wang, and Yong Yu. 2018. Texygen: A benchmarking platform for text generation models. The 41st International ACM SIGIR Conference on Research & Development in Information Retrieval.

## Appendix

## A Regression Correlation Analysis

We conducted a regression correlation analysis on the X and Y for language pairs listed in Table 2.

X: N<sub>train</sub>, N<sub>token</sub>, F-score, R-score, E-score, D-score

Y: neural models' performance in BLEU (except for native Americas languages, we use ChrF++ instead of BLEU, the corresponding RED scores are also using ChrF++)

## B Tables

## B.1 Low resource Machine Translation survey

Table 4 shows our survey of venues and publications on XLR languages from the past three years.

## B.2 High resource MT statistics

Table 5 shows the High-resource reference baselines (xx→en). BLEU / ChrF scores with capped training data (number of training sentences). Languages are selected from varied language families and writing systems to represent diverse morphological and orthographic challenges.

## C Full Overview of Automatic Metrics

Table 6 shows the overview of automatic metrics to measure the data quality of different languages from both low-res to hi-res and hi-res to low-res directions.

## D Tables in details for different MT benchmark

## D.1 Metrics Details

For results of Table 7, 8, 9, 10, 11 and 12, we report N<sub>train</sub> by directly counting number of training line pairs in the datasets. D, R scores are calculated on translating into high-resource direction. E scores are calculated by counting on the high-resource side of the language pairs.

## E Implementation Details of Metrics

## E.1 Implementation details on Pretraining Exposure (E)

In our implementation, we utilize the infini-gram engine (Liu et al., 2025) to index the pretraining dataset for fast 4-gram count retrieval. The implementation details are as follows:

1. Dataset retrieval: We retrieved a subset of public bitext which is a part of the pretraining dataset of NLLB from the official NLLB GitHub repository.

2. Indexing: We utilized infini-gram engine to index all the bitext retrieved, using mBART-50 tokenizer (Tang et al., 2020) for gram separation.

3. Counting: For a target test corpus, we tokenized all sentences in target language in the test corpus using the same mBART-50 tokenizer, splited into all possible 4-grams, and used indexed infini-gram engine to retrieve the count of each 4-gram in the pretraining dataset.

4. Report: Take the mean value for all possible 4-grams and report as result.

## E.2 Tokenization policy on PBSMT training and BLEU calculation

To adapt variability in nature of various languages, we define the following policies in our calculation of BLEU scores:

All BLEU scores are average sentence BLEU scores computed using the sentence_bleu implementation from SacreBLEU (Post, 2018). To ensure consistent evaluation, we use the internal default setting of the sentence_bleu method with exponential smoothing except changing the tokenizer for calculating BLEU depends on the nature of different languages.

For most space-separated languages, we utilize the built-in default 13a tokenizer adapted by sacreBLEU, which is also the WMT standard tokenizer and suitable for space-separated languages.

For Chinese languages in both high-resource languages group and Formosan Mandarin group, we utilize the built-in zh tokenizer adapted by sacreBLEU, which does character-wise separation on Chinese characters but preserve word structures on other space-separated languages.

p09-01.png

Table 4: Survey of venues and publications on XLR languages from the past three years.

p09-02.png

Table 5: High-resource reference baselines (xx→en). BLEU / ChrF scores with capped training data (number of training sentences). Languages are selected from varied language families and writing systems to represent diverse morphological and orthographic challenges.

For Japanese in high-resource languages, we use built-in ja-mecab tokenizer adapted by sacreBLEU.

For Akkadian ancient language, we utilize the built-in char tokenizer adapted by sacreBLEU which does character-wise separation.

We also defined the tokenization policy on training phrase-based translation systems:

We used a Docker-powered open-source project called Moseskit (Voita et al., 2019) for running Moses PBSMT (Lample et al., 2018). We keep the tunable configurations default to ensure consistent evaluation, including using 5-gram language model and default tokenizer that does space-separation. To maintain evaluation consistency, we use 13a tokenizer in SacreBLEU to calculate average sentence BLEU between PBSMT prediction and test dataset ground truths.

For non-space-separating languages like Chinese, we use MBart tokenizer (Tang et al., 2020) to separate words for PBSMT training. We have conducted experiments to test the PBSMT performances on whether we use MBart in non-space-separating language side only, or both source and target languages in Formosan language corpus, table 13 shows that PBSMT generally performs better if apply MBart in one side only. We use zh tokenizer for Chinese, ja-mecab tokenizer for Japanese, and char tokenizer for Akkadian in sentence BLEU evaluation for consistency.

The default argument kndiscount for applying Kneser-Ney Discounting on PBSMT may fail when either the dataset length or the lexical diversity (number of unique characters or words) being too small. In this case, we switch to fallback wbdiscount to use Witten-Bell Discounting, and reduce the tuning set size to 50 if the training dataset is small as only a few hundred samples.

## F Correlation between PBSMT and R-Score

We also plot a correlation map between PBSMT and R-score, shown in Figure 3 and Figure 4.

## G Computational Cost

D and R Scores: These metrics run in comparable execution time since they all iterate every possible train-test pairs. For a dataset with approximately 1000 test samples and 15000 training samples, where each sample has an average of 25 tokens, the process runs for roughly 2 minutes with 32 threads, which is 0.9 CPU-hours on two AMD EPYC 7282 16-Core Processors.

p10-01.png

Figure 3: The correlation between PBSMT-BLEU and R-BLEU of different Languages. A clear proportional relationship between PBSMT-BLEU and R-BLEU can be observed with a Pearson correlation coefficient of 0.592. If 4 of the outliers from African and Ancient corpus are removed, the Pearson correlation score rises to 0.917. This shows the high correlation between PBSMT-BLEU and R-BLEU.

PBSMT: In our experiment, the Moses PBSMT training process was configured to run on 24 CPU threads on an AMD Ryzen Threadripper 3960X 24-Core Processor. A training corpus with around 5000 parallel sentences with around 100k total tokens runs in approximately 2 hours.

E-score: Utilizing the infinigram engine (Liu et al., 2025), the indexing process on an approximately 30GB bitext pretraining dataset costs roughly around 3 hours. The indexing process is configured to use 16 threads of two AMD EPYC 7282 16-Core Processors CPU, 32GB of memory, and 524288 open-file limit, with the custom MBart tokenizer with unsigned 32-bit integer token datatype. The final index folder occupies around 60GB of storage space. Calculating E-score for a 3000 lines test dataset with roughly 15000 unique 4 grams cost around 30 seconds.

p10-02.png

Figure 4: The correlation between R-BLEU and R-ChrF of different corpus. A clear proportional relationship between R-BLEU and R-ChrF can be observed with a Pearson correlation coefficient of 0.641. Removing all the data from Formosan gives a Pearson correlation coefficient of 0.939, Formosan itself gives a coefficient of 0.969. This shows the high correlation between R-BLEU and R-chrF.

p11-01.png

Table 6: Overview of automatic metrics to measure the data quality of different languages on both low-to-high and high-to-low directions. The high-resource language (ja, hi, fi, zh, ar) are shown here for reference. N<sub>token</sub>, N<sub>char</sub> and N<sub>token</sub>/N<sub>char</sub> are calculated on the test dataset of the source side, TTR is calculated on the train dataset of the target side, and E-score is calculated on the test dataset on the target side. For Americas languages, ChrF++ scores are reported instead of ChrF in Model column.

p12-01.png

Table 7: Translation Performance Metrics for high-resource language pairs – chrF as similarity function.

p12-02.png

Table 8: Translation Performance Metrics – chrF and chrF++ for Ancient language pairs.

p12-03.png

Table 9: Translation Performance Metrics for Formosan-Chinese (Mandarin) language pairs. Exposure scores are calculated by counting on the high-resource side of the language pairs. The BLEU and chrF scores are taken from Zheng et al. (2024).

p13-01.png

Table 10: Translation Performance Metrics for Americas Indigenous Languages - Spanish Language Pairs from 2025's shared tasks. We use dev set as the test set for the evaluation of this corpus since the test set of the dataset this year is not publicly released. Exposure scores are calculated by counting on the high-resource side of the language pairs. The BLEU and chrF++ scores are taken from the dev set performance of the team Syntax Squad in 2025's competition (Yahan and Islam, 2025).

p13-02.png

Table 11: Translation Performance Metrics for African language pairs. Exposure scores are calculated by counting on the high-resource side of the language pairs. BLEU and chrF scores are taken from the best possible BLEU scores from mBART/mT5/T5 of table 4 of the paper (Adelani et al., 2022b).

p14-01.png

Table 12: Translation Performance Metrics for Indic language pairs. Exposure scores are calculated by counting on the high-resource side of the language pairs. BLEU and chrF scores are taken from the best performance in WMT 2023 shared task(Pal et al., 2023).

p14-02.png

Table 13: PBSMT Scores for Formosan language pairs: translate to high-resource (zh) direction. The two columns shows the performance difference of using MBart as tokenizer on Chinese side only and using MBart on both sides.
