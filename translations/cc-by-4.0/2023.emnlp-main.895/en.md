> Source text of "LIMIT: Language Identification, Misidentification, and Translation using Hierarchical Models in 350+ Languages" by Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, https://aclanthology.org/2023.emnlp-main.895/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## LIMIT: Language Identification, Misidentification, and Translation using Hierarchical Models in 350+ Languages

Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos

**Affiliations**  
Milind Agarwal  
Md Mahfuz Ibn Alam  
Antonios Anastasopoulos  
Department of Computer Science, George Mason University  


## Abstract

Knowing the language of an input text/audio is a necessary first step for using almost every NLP tool such as taggers, parsers, or translation systems. Language identification is a well-studied problem, sometimes even considered solved; in reality, due to lack of data and computational challenges, current systems cannot accurately identify most of the world's 7000 languages. To tackle this bottleneck, we first compile a corpus, MCS-350, of 50K multilingual and parallel children's stories in 350+ languages. MCS-350 can serve as a benchmark for language identification of short texts and for 1400+ new translation directions in low-resource Indian and African languages. Second, we propose a novel misprediction-resolution hierarchical model, LIMIT, for language identification that reduces error by 55% (from 0.71 to 0.32) on our compiled children's stories dataset and by 40% (from 0.23 to 0.14) on the FLORES-200 benchmark. Our method can expand language identification coverage into low-resource languages by relying solely on systemic misprediction patterns, bypassing the need to retrain large models from scratch.

## 1 Introduction

Building natural language processing (NLP) tools like machine translation, language identification, part of speech (POS) taggers, etc. increasingly requires more and more data and computational resources. To attain good performance on a large number of languages, model complexity and data quantity must be increased. However, for a majority of the world's 7000 languages, large amounts of data are often unavailable which creates a high barrier of entry (Blasi et al., 2022; Joshi et al., 2020; Khanuja et al., 2023). Increasing model complexity for large-scale models also requires disproportionate amount of computational resources, further disincentivizing researchers to work towards including these languages in modern NLP systems.

p01-01.png

Figure 1: Most languages in our dataset are from the Indian Subcontinent and Sub-Saharan Africa, with significant minorities from Europe (primarily in the role of the high-resource language parallel translation available for each story). Color broadly indicates continent or region (North America, South America, Africa, Europe, Asia, Oceania) and size indicates number of languages per country in our dataset.

A popular data collection approach is large-scale web mining (Tiedemann and Nygaard, 2004; Bañón et al., 2020; Schwenk et al., 2021b), where large parts of the internet are scoured to find training data for data-hungry NLP algorithms. When faced with a sentence or phrase, such algorithms must know how to reliably sort this text into the appropriate language bucket. Since the web is replete with content in a variety of languages, a model needs to recognize text in a sufficiently large number of these languages with high accuracy. Identifying parallel bitext is even more demanding as a machine translation system must also be available to correctly identify and align parallel data (Vegi et al., 2022; Kunchukuttan et al., 2018). This data-collection paradigm becomes inaccessible for low-resource languages because high-quality translation models usually require substantial amounts of parallel data for training, which is often unavailable. Without high-quality language identification and translation system, it becomes practically impossible to mine the internet for relevant text during such collection efforts. Additionally, mispredictions by language identification and data collection algorithms can increase inter-class noise, reducing the crawled data's quality, and harming performance in downstream tasks without strong quality evaluation metrics (Kocyigit et al., 2022).

How can we address these challenges and build high-quality identification and translation for low-resource languages?

Resource Creation Highlighting the need for resource creation in low-resource languages, we first share a new parallel children's stories dataset, MCS-350, created using two resources: African Storybooks Initiative and Indian non-profit publishing outfit Pratham Books' digital repository Storyweaver (available under permissive Creative Commons licenses). The combined dataset includes original and human-translated parallel stories in over 350 languages (visualized in Figure 1) and we merge, preprocess, and structure it so it is easily utilizable by NLP researchers for training and benchmarking (§2).

Machine Translation Armed with parallel stories in many low-resource African and Indian languages, we tackle machine translation in resource-constrained situations next. If we aim to collect parallel data in low-resource languages, language identification itself is insufficient and we need high-quality translation models as well. We utilize a pre-trained multilingual translation model (Alam and Anastasopoulos, 2022) and explore training with hierarchical language-level and language family-level adapter units to translate children's stories at the page level (§3).

Language Identification Finally, we take on the biggest bottleneck in low-resource language data collection efforts - language identification. We propose LIMIT - a misidentification-based hierarchical modeling approach for language identification, that utilizes data and computational resources efficiently and shows cross-domain generalization. The proposed approach is exciting because unlike previously published language identification models like AfroLID (Adebara et al., 2022), CLD3 (Salcianu et al., 2020) and Franc, LIMIT avoids training large multilingual models for a new set of languages and still outperforms existing systems. Large multilingual models often require thousands of sentences for training, ex. AfroLID (Adebara et al., 2022) collects and trains on over 4000 sentences per language. On the other hand, for many low-resource languages in India and Africa, we may not even be able to collect 1000 sentences at first 2. Also, in contrast with other recent work in hierarchical language identification (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019), our work stands out because it accounts for mispredictions made by existing trained models. Unlike other work, it does not predict a group/language family first, but rather directly learns confusion relationships between language pairs (which may not be from the same language family). By leveraging hierarchically organized units on top of a root model, we avoid complete retraining, saving computational resources, while increasing coverage into many new and understudied languages and language pairs (especially those between two low-resource languages) (§4).

p02-01.png

Table 1: Our compiled dataset MCS-350 contains stories from a diverse set of languages families, mostly coming from Africa and India. Prominent language families with with 20K+ sentences across languages shown.

To summarize, our main contributions are:

1. We compile MCS-350, a dataset of 50K+ parallel children's stories from African Storybooks Initiative and Storyweaver in 350+ languages (§2).

2. We share a machine translation benchmark enabling translation evaluation in more than 1400 new translation directions (§3).

3. We propose LIMIT, a misidentification-based hierarchical model, that can use limited data to better identify low-resource languages (§4).

p03-01.png

Table 2: MCS-350 enables MT evaluation between 1400+ new pairs compared to existing benchmarks.

## 2 MCS-350 Data Curation

We identify two large-scale parallel repositories - African Storybooks Initiative and Pratham Books' Storyweaver, both under permissive Creative Commons Licenses, with their storybooks available for non-commercial and research use. African Storybooks Initiative hosts parallel translated and human-verified children's stories in over 200 African languages. Pratham Books is a non-profit Indian publisher that aims to increase literacy of children and adults alike in Indian languages. Their digital repository, Storyweaver, publishes parallel translated stories in 300+ languages. This includes not only Indian languages but also African, European, and Indigenous languages from the Americas.

## 2.1 Parallel Dataset

We collect stories through a mix of web scraping and public APIs, preprocess them to remove mismatched/incorrect text, extract monolingual text for language identification and parallel text for machine translation. We maintain metadata about authors, translators, illustrators, reading level, parallel translations, and copyrights for each story. We remove stories that are either empty or those from non-English languages that have over 50% pages containing majority English text with 90% confidence using langdetect (Nakatani, 2010). This leaves us with ∼52K stories. Note that both African Storybooks Initiative and Pratham Storyweaver human verify stories and language. However, there are several abandoned translation projects and completed but unverified stories that need automated checking. Therefore, our preprocessing is meant for unverified stories, and may introduce noise in the collected data. By improving the preprocessing filters, we can likely further improve the quality of the unverified stories in the corpus. Collected stories in the pre-merge stage are available with their associated metadata in the repository.

p03-02.png

Table 3: Our dataset contains stories in many writing systems other than Latin, especially those from the Indian Subcontinent. Prominent non-Latin writing systems in MCS-350 are shown above.

## 2.2 Multilingual Documents

MCS-350 contains multilingual stories with language identifiers denoted by L<sub>1</sub>_L<sub>2</sub> for a story multilingual in L<sub>1</sub> and L<sub>2</sub>. Such stories include text in multiple languages within the same page. Text may be code-mixed or consecutively presented. To extract as many parallel sentences as possible to support vulnerable languages and also create new translation directions, we employ string-similarity based matching to identify the segments corresponding to the high-resource language in the pair, and therefore automatically generating parallel sentences from 10K pages across 52 languages. E.g., through this process, we extracted 1000+ sentences in Kui (0 sentences pre-extraction), a minority Dravidian language with about 900K native speakers. We manually verified all extracted monolingual text after using string matching on multilingual stories.

## 2.3 Language Varieties/Lects

We attempt to separate language varieties/lects into unique prediction classes if there is sufficient training data for them (≥ 1000 sentences). If an ISO code is unavailable for the lect, we assign a class name with the ISO code and the subdivision specified as: ISO_SUBDIVISION. For instance, we separated Gondi's South Bastar lect (GON_BASTAR, 4000+ sentences) from the generic language code for Gondi (GON). For fair evaluation and comparison, we provide manual mappings for any non-standard identifiers from the output space of various language identification tools. Lects with too little data are merged into their parent language, e.g., "Bangla (Bangladesh)" merged into "Bengali".

## 2.4 Data Overview

MCS-350 covers over 350 languages from a diverse pool of language families. In Table 1, we share the number of languages and the number of sentences in each language family in the dataset. The data is roughly evenly split between stories from the large Niger-Congo and Indo-European language families, with a sizeable minority in other language families like Nilo-Saharan, Sino-Tibetan, Austronesian, Dravidian, Creole, etc. About 70% of the dataset's languages use the Latin script or its extended variants with diacritics. However, the data is still quite typographically rich, and stories with non-Latin scripts are in abundance, enumerated in Table 3.

p04-01.png

Table 4: spBLEU across 176 translation directions involving African languages, we see that including phylogenetic information helps in translation, with the family-based F-Fine model showing the best performance, on average. Avg AFRI→AFRI denotes the overall average spBLEU of translation between two African languages. Avg X/Y→ENG/FRA and Avg ENG/FRA→X/Y denote translating into and out of English/French respectively. Parentheses below the averages represent standard deviations. Baseline refers to a DeltaLM model finetuned on 26 languages without adapters. We can see that it is harder to translate out of English than into English.

p04-02.png

Table 5: Despite MCS-350 and FLORES-200 having widely different domains, several translation directions see cross-domain improvements. ∆ indicates spBLEU improvements in the F-Fine model over the Baseline

Compared to highly multilingual translation benchmarks like NTREX (parallel data of 128 languages; Federmann et al., 2022), FLORES-200 (n-way, 200 languages; NLLB Team et al., 2022), or OPUS-100 (parallel data for 99 languages to/from English; Aharoni et al., 2019), our benchmark introduces up to 82 new languages leading to more than 1400 new language pairs (see Table 2).

## 3 Machine Translation Benchmark

While it is true that resource creation in low-resource languages requires fine-grained and high-quality language identification, collecting parallel data additionally requires high-quality MT (§1). In this section, we explore phylogeny-based hierarchical adapter units to improve translation quality between two African languages, and between African languages and English/French.

## 3.1 Data

We exploit the parallel nature of children's stories in MCS-350 and ensure that all training stories are separate from test (1000 pages) stories. This is done to get a more realistic estimate of translation quality on new stories. For languages with < 1000 pages across stories, we use 500-page test sets.

## 3.2 Experimental Settings

As our baseline, we used the model from Alam and Anastasopoulos (2022), which is the best-performing publicly available model from the WMT Shared Task on Large Scale Evaluation for African Languages (Adelani et al., 2022). They first fine-tuned the DeltaLM model (Ma et al., 2021) in 26 languages. After that, they added lightweight language-specific adapter layers (Pfeiffer et al., 2022) and fine-tuned only the adapters in those 26 languages. We can either use a single adapter per language (L-Fine) or organize the adapters in a phylogenetically-informed hierarchy (F-Fine) so that similar languages share language-family and genus-level adapters (Faisal and Anastasopoulos, 2022). We perform both L-Fine and F-Fine experiments using the publicly available code and also share an additional baseline by finetuning the DeltaLM model without adapters. Details on phylogenetic trees and reproducibility are in Appendix §A.3.

p05-01.png

Table 6: This table shows different popular language identification ssytems, their F<sub>1</sub> scores on MCS-350, supported languages, common languages, and total coverage with LIMIT. Franc, trained on UDHR data, outperforms other systems both on performance and coverage, and will serve as the root model for our experiments. Macro F<sub>1</sub> score is computed across all 355+ languages to identify a system with the best overall coverage and accuracy.

## 3.3 Evaluation

In Table 4, we show the performance of our L-Fine and F-Fine models compared to the baseline on our test set. We evaluate using three well-known MT metrics: BLEU (Papineni et al., 2002), CHRF++ (Popović, 2017), and spBLEU (NLLB Team et al., 2022). For spBLEU, we use the FLORES200 SPM model to create subwords.

Based on all three metrics, our L-Fine model outperforms the Baseline model consistently by 4.0-11.5 spBLEU points by just fine-tuning with language-specific adapters. Our F-Fine model outperforms the L-Fine model by 5.0-7.5 spBLEu points by fine-tuning only some shared parameters among languages and language-specific adapters. We also test our models on a public benchmark, FLORES200 (Appendix §B), and observe that due to the domain shift, L-Fine and F-Fine models under-perform the Baseline.

Despite this domain shift, several low-resource language pairs benefit from adapter fine-tuning across domains. We report these language pairs and their respective spBLEU gains for the F-Fine model in Table 5. We get the highest gains for English-Xhosa (20.1 points) and English-Hausa (18.8 points) across domains, both of which had poor performance from the Baseline model with spBLEU of 3.5 and 4.5, respectively. We also notice cross-domain improvement in some translation directions involving two African languages such as Ganda-Kinyarwanda (2.9 points) and Northern Sotho-Ganda (3.0 points). Exhaustive results for other language pairs can be found in Appendix §B.

## 4 Language (Mis)Identification Benchmark

Language identification (LID) affects low-resource language resource creation efforts severely (Jauhiainen et al., 2019; Schwenk et al., 2021a) because to collect data, we need accurate language identifiers that themselves need high-quality data to train(Burchell et al., 2023), creating a vicious cycle. Low-quality systems often make mispredictions which increases inter-class noise and reduces the crawled data's quality (Kocyigit et al., 2022; Burchell et al., 2023) both for the predicted language and the true language. To correct mispredictions and improve accuracy in supported languages with limited data, we propose a hierarchical modeling approach.

Hierarchical modeling is an extremely popular choice for a wide variety of algorithmic tasks and it has been explored for language identification as well (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). However, previous work has focused on predicting language group/family first, followed by finer-grained predictions with a smaller set of classes. Our work departs from this paradigm in two ways - first, we bring focus onto expanding language identification coverage in pre-trained or off-the-shelf systems without retraining, and second, we predict a prior and posterior language based on confusion and misprediction patterns of the model directly (without predicting language family/group first).

Under our technique, we first choose a well-performing root model with high-coverage that provides us with the base/prior prediction. Such base predictions are obtained for a sample of MCS-350's training set, allowing us to identify systemic confusion patterns embedded within the model using a confusion matrix. Based on the identified misprediction patterns (which may or may not be between languages in the same family), we train lightweight confusion-resolution subunits that can be attached onto the root model to make the posterior prediction. Our results show that, with this architecture, a small sample of data is sufficient to investigate pretrained, off-the-shelf, or blackbox commercial models and identify systemic misprediction patterns across domains.

p06-01.png

Figure 2: Subset of the multilingual root model's confusion matrix (6 languages). Using the confusion matrix, clusters of highly confused languages are identified and confusion-resolution units trained according to the tree shown on the right. The tree, for demonstration purposes, is a subset of the entire tree which has 9 confusion-resolution units

## 4.1 Experimental Settings

Wide-Coverage root Model To pick an appropriate root model to test our misidentification-based hierarchical approach, we compare several state-of-the-art pre-trained models (§4.2) and choose the system with the highest macro-F<sub>1</sub> score, giving equal importance to all languages in MCS-350.

Traditional Hierarchical group-first Model Classical hierarchical models predict language family/group first, followed by the specific language (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). These groups often have phylogenetic backing and are not learned through the output distribution of the root model. For benchmarking, we train this traditional hierarchical group model as well (Table 7).

N-Way Multilingual multi Model To contrast our work with typical large multilingual modeling where there is no architectural class hierarchy, we train a large fastText multilingual model with all 350+ languages (multi). With a large number of classes, we know that low-resource languages suffer due to class imbalance, even with upsampling. But, we still include performance results from multi in Table 7 to compare it with the two hierarchical approaches.

LIMIT's Confusion-resolution Units We use fastText (Joulin et al., 2017) to train small models that will specialize in distinguishing between 2-3 highly-confused languages each. Up to 1000 sentences/language are used for training, and 100 randomly selected sentences across stories are reserved as the final test set. We train our own embeddings because existing multilingual embeddings (Devlin et al., 2019) are not trained on sufficiently wide low-resource language data.

Evaluation Metric To select a root model, performance is compared based on aggregated macro-F1 scores across languages (Table 6). To compare the performance of the root model and LIMIT (our proposed approach) on MCS-350, our benchmark dataset, and the existing FLORES-200 benchmark, we report language-level F<sub>1</sub> scores (Table 7).

p07-01.png

Table 7: LIMIT improves F<sub>1</sub> scores over the root, multi, and group models on both our children's stories dataset and out-of-domain FLORES-200. The traditional hierarchical approach group underperforms the multilingual model multi on both MCS-350 and FLORES-200. Empty entries indicate unsupported languages and bolded entries indicate noteworthy differences in F<sub>1</sub> scores. Nested languages are misidentified as the parent in root. Note that for FLORES-200, the root model gets 0 F<sub>1</sub> score on ASM and YUE but both languages are covered by the dataset.

## 4.2 Pre-trained root Models

In Table 6, we show macro-F<sub>1</sub> scores across all 350+ languages for popular pretrained identification systems like Google's CLD3, Langid.py, Franc, fastText (Joulin et al., 2017), and HeLI-OTS (Jauhiainen et al., 2022a). Franc, built using the Universal Declaration of Human Rights (UDHR) data, comes out with the best macro-F<sub>1</sub>, covering 30% of our languages (105/356 languages). It is derived from guess-language which uses a mix of writing system detection and character-level trigrams. Hence, we use Franc as the root system for our misprediction-based hierarchical modeling experiments. The overall low scores on human-written sentences in MCS-350 (all systems achieve an F<sub>1</sub> score < 0.20) are worth noting, and indicate that off-the-shelf systems ultimately tend to perform really well only on some languages, despite officially supporting hundreds of languages.

## 4.3 Language (Mis)identification

Next, we inspect the best-performing root model's confusion matrix on MCS-350's training set (a representative example is shown in Figure 2) to understand and identify misprediction patterns. For each test language, we divide the root model's predictions by the total number of tested examples giving us a hit ratio for each pair. E.g., (Gujarati, Kutchi) would represent the ratio of Kutchi sentences that were misidentified as Gujarati. Upon inspection of the confusion matrix, we identified the following 9 clusters with a high confusion ratio (> 0.7). According to our experimental approach outlined in §4.1, we train a lean fastText classifier for each of these clusters, that will specialize in differentiating between these highly-confused languages:

1. Gujarati, Kutchi, Bhilori

2. Amharic, Tigrinya, Silt'e

3. Koda, Bengali, Assamese

4. Mandarin, Yue Chinese

5. Konda, Telugu

6. Kodava, Kannada

7. Tsonga, Tswa

8. Dagaare, Mumuye

9. Bats, Georgian

## 4.4 Expanded Language Coverage

We report F<sub>1</sub> scores for each of the 9 highly confused clusters' languages (Table 7) and observe that languages in each cluster share writing systems and are often phylogenetically related. Our misidentification-based model, LIMIT, is successful at improving F<sub>1</sub> scores on both our newly collected MCS-350 dataset as well as the public benchmark, FLORES-200. On MCS-350, LIMIT improves F<sub>1</sub> scores from 0.29 to 0.68, a 55% error reduction. Of the multidomain data available in FLORES-200 (11/21 languages), LIMIT improves F<sub>1</sub> from 0.77 to 0.86, a 40% error reduction, demonstrating that our method's utility is not restricted to the training data's domain.

Note that hierarchical modeling could be viewed as further complicating a simple root model, but we contend that this is valuable when retraining is not an option due to lack of data, closed-source code, etc (Section 5). This simple extension allows us to extend a high-coverage root model to newer languages or domains that have small amounts of training data, while maintaining high-quality predictions. Furthermore, our hierarchical method LIMIT also outperforms a system multi that is trained on all the languages in the test set.

## 4.5 Sentence Length and Domain

For several languages like Gujarati, Amharic, Bengali, and Mandarin, low F<sub>1</sub> scores for MCS-350 compared to high F<sub>1</sub> scores on FLORES-200 indicate that shorter texts in the children's stories domain are much harder to identify. This is expected due to limited feature signals in shorter texts but it is worth noting that that is the opposite of our findings in the machine translation task (§3.3), where translating shorter texts in MCS-350 proved easier than translating FLORES-200 data. Our misprediction-based hierarchical is not only easier to train with limited data, but also brings valuable cross-domain language identification improvements.

## 5 Related Work

## 5.1 Parallel Datasets

Language identification models tend to use popular training datasets like UDHR (Vatanen et al., 2010), Blodgett et al. (2017) for social media, King and Abney (2013) (web-crawl in 30 languages), FLORES-200, JW-300 (Agić and Vulić, 2019) (multilingual articles from Jehovah's Witness' website) etc.

A recently published dataset, BLOOM (Leong et al., 2022), leverages text and audio in children's stories from similar sources (African Storybooks, The Asia Foundation, Little Zebra Books etc.) to create benchmarks for image captioning and speech recognition. However, their data is monolingual, unaligned, and cannot be used for machine translation. We leveraged the highly parallel nature of the collected storybooks, five times the number of stories in BLOOM, and created test sets and baselines for understudied translation directions.

It is also important to us to avoid representation washing (Caswell et al., 2020) and we clearly highlight the sources of noise from unverified stories in our merged dataset. With stricter preprocessing filters applied at the pre-merge stage, a 'cleaner' dataset could be produced, like in Burchell et al. (2023). We provide access to our data at all such timesteps in the preprocessing pipeline so researchers are not required to use the final dataset, but may use an earlier raw version and preprocess it themselves according to their needs.

## 5.2 Machine Translation

Thousands of languages are spoken worldwide, so representing them with bilingual models would require thousands of models. Neither scalability nor adaptability makes this an ideal solution. Through various training methods (Aharoni et al., 2019; Wang et al., 2020), model structures (Wang et al., 2018; Zhang et al., 2021), and data augmentation (Tan et al., 2019; Pan et al., 2021) a variety of research has attempted to improve multilingual translation models. Adapter units were initially proposed for light-weight domain adaptation (Vilar, 2018) and then also for extending large pre-trained models to a downstream tasks and using bilinugal adapters (Houlsby et al., 2019; Bapna and Firat, 2019).

## 5.3 Language Identification

Text-based language identification is usually modelled as a classification task. By increasing the number of languages a classifier must predict, average accuracy generally tends to decrease (Jauhiainen et al., 2017), a problem we propose to tackle by leveraging a misprediction-based hierarchical approach. To distinguish between closely related languages, a lot of exciting research has been published at various editions of VarDial - The Workshop on NLP for Similar Languages, Varieties and Dialects (Aepli et al., 2022; Scherrer et al., 2022; Chakravarthi et al., 2021; Zampieri et al., 2020, 2014).

Over the last 3 iterations of VarDial from 2019-2022, many new datasets and techniques to identify Romance languages (Jauhiainen et al., 2022b; Zaharia et al., 2021), Nordic languages (Haas and Derczynski, 2021), Uralic languages (Jauhiainen et al., 2020), German lects (Mihaela et al., 2021; Siewert et al., 2020), and the Slavic language continuum (Popović et al., 2020; Abdullah et al., 2020) were published. In contrast, we see only a handful papers and tasks on Indian languages at the venue with 2 focusing on Indo-Aryan and 2 focusing on Dravidian languages (Nath et al., 2022; Bhatia et al., 2021; Jauhiainen et al., 2021; Chakravarthi et al., 2020), and no papers or tasks, to our knowledge, on African languages. Outside the venue, recently published models like AfroLID (Adebara et al., 2022) for language identification and IndicTrans2 (AI4Bharat et al., 2023) for Indic-language translation are great large-scale efforts in the low-resource language space.

Brown (2014), a notable technique, trains richer embeddings with non-linear mappings and achieves substantial improvements in downstream language identification on 1400+ languages. However, we do not benchmark with this technique because the paper does not contain any experiments in low-resource training setups. Training data is about 2.5 million bytes/language, while we are working with <50K bytes/language. Therefore, exploring non-linear embedding mappings in low-resource settings (Brown, 2014) is left for future work.

## 5.4 Hierarchical Modeling

Hierarchical approaches have proved successful in solving a myriad of computational problems, and have proved useful in language identification previously. The widely used approach first predicts a preliminary language group/family, and then another fine-tuned prediction from a smaller set of output classes contained within the language group/family (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). In contrast, our work extends architecture to account for mispredictions made by existing trained models, and does not predict a group/language family first, but rather directly learns confusion relationships between language pairs. Then, similar to Bestgen (2017); Goutte et al. (2014), we train smaller classifiers for a fine-tuned posterior prediction. However, our approach departs from their paradigm in that our classifiers may also distinguish between highly-confused languages which belong to different language families.

## 6 Conclusion

In this work, we tackle the lack of resources for many of the world's languages and release a large, massively parallel children's stories dataset, MCS-350, covering languages from diverse language families, writing systems, and reading levels. Since translation is crucial for parallel resource creation, we explore adapter-based networks fine-tuned on a phylogenetic architecture, and utilize MCS-350 to create new translation benchmarks for vulnerable and low-resource languages. We demonstrate large improvements in the children's story domain and cross-domain improvement for several language pairs (on the FLORES benchmark dataset). On the algorithmic front, we introduce LIMIT, a hierarchical, misprediction-based approach to counter the inaccuracies of pre-trained language identification systems. Our method increases language coverage and prediction accuracy bypassing complete retraining, and shows cross-domain generalization despite being trained on our MCS-350 dataset.

In the future, we hope to further investigate misprediction-based hierarchical language identification across more datasets, with more configurations, and extensions such as probabilistic branching, automated constructions etc. As a natural next step, we will utilize LIMIT in a web-crawl to find and collect more low-resource language data.

## Limitations

Our dataset covers 350+ text-based languages. However, out of the 7000 languages in the world, many are primarily spoken languages and do not have a presence in the form of articles, textbooks, stories etc. Therefore, language identification for speech is crucial and we plan on extending our text-based work to speech in future work.

While our proposed method LIMIT shows cross-domain improvements, we acknowledge that our system, like other language identification systems, is not perfect and may still make classification errors on new domains, text lengths, or orthographies. We encourage researchers to keep this in mind when applying our proposed method to their work.

## Ethics Statement

Data used, compiled, and preprocessed in this project is freely available online under Creative Commons licenses (CC BY 4.0). Stories from the African Storybooks Initiative (ASI) are openly licensed, can be used without asking for permission, and without paying any fees. We acknowledge the writers, authors, translators, illustrators of each of the books and the ASI team for creating such a valuable repository of parallel storybooks in African languages. Stories from the Pratham Storybooks' Storyweaver portal are available under open licensing as well, and we preserve metadata for the author, illustrator, translator (where applicable), publisher, copyright information, and donor/funder for each book, in accordance with Storyweaver's guidelines. Since stories hosted on African Storybooks Initiative and Pratham Books' Storyweaver are intended for children and most of them are vetted or human-verified we do not explicitly check for offensive content.

Our language identification models, by design, are meant to provide an alternative to training resource-hungry large-scale multilingual models that require a lot of training data. Such models are inaccessible to many researchers since they require access to specialized computing hardware. Our models are built with sustainability and equity in mind, and can be trained in a matter of minutes on CPU on standard laptops.

## Acknowledgments

This work was generously supported by the National Endowment for the Humanities under award PR-276810-21, by the National Science Foundation under award IIS-2125466, and by a Sponsored Research Award from Meta. Computational resources for experiments were provided by the Office of Research Computing at George Mason University (URL: https://orc.gmu.edu) and funded in part by grants from the National Science Foundation (Awards Number 1625039 and 2018631).

## Notes

1 Data, code, and models are publicly available on GitHub under permissive licenses. Repository: https://github.com/magarw/limit

2 https://www.africanstorybook.org/

3 https://storyweaver.org.in/

4 https://github.com/wooorm/franc/

6 Ranked third in the Shared Task. Top two systems were industry submissions that are not publicly available.

7 https://aka.ms/deltalm

8 https://github.com/mahfuzibnalam/large-scale_MT_African_languages

9 embedding dim= 100, learning rate= 0.5, loss= negative sampling. We explored several starting learning rates and settled on lr=0.5 due to optimal performance on a small sampled dev set. FastText's lrUpdate parameter, by default, reduces the starting learning rate gradually over epochs. We don't optimize for embedding dimension and use fastText's default, 100, for supervised training.

10 https://github.com/kent37/guess-language

## References

Badr M. Abdullah, Jacek Kudera, Tania Avgustinova, Bernd Möbius, and Dietrich Klakow. 2020. Rediscovering the Slavic continuum in representations emerging from neural models of spoken language identification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 128–139, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussá, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022. Findings of the wmt'22 shared task on large-scale machine translation evaluation for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 773–800, Abu Dhabi. Association for Computational Linguistics.

Noëmi Aepli, Antonios Anastasopoulos, Adrian-Gabriel Chifu, William Domingues, Fahim Faisal, Mihaela Gaman, Radu Tudor Ionescu, and Yves Scherrer. 2022. Findings of the VarDial evaluation campaign 2022. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–13, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

AI4Bharat, Jay Gala, Pranjal A. Chitale, Raghavan AK, Sumanth Doddapaneni, Varun Gumma, Aswanth Kumar, Janki Nawale, Anupama Sujatha, Ratish Puduppully, Vivek Raghavan, Pratyush Kumar, Mitesh M. Khapra, Raj Dabre, and Anoop Kunchukuttan. 2023. Indictrans2: Towards high-quality and accessible machine translation models for all 22 scheduled indian languages.

Md Mahfuz Ibn Alam and Antonios Anastasopoulos. 2022. Language adapters for large-scale mt: The gmu system for the wmt 2022 large-scale machine translation evaluation for african languages shared task. In Proceedings of the Seventh Conference on Machine Translation, pages 1015–1033, Abu Dhabi. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Ankur Bapna and Orhan Firat. 2019. Simple, scalable adaptation for neural machine translation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1538–1548, Hong Kong, China. Association for Computational Linguistics.

Yves Bestgen. 2017. Improving the character ngram model for the DSL task with BM25 weighting and less frequently used feature sets. In Proceedings of the Fourth Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial), pages 115–123, Valencia, Spain. Association for Computational Linguistics.

Kushagra Bhatia, Divyanshu Aggarwal, and Ashwini Vaidya. 2021. Fine-tuning distributional semantic models for closely-related languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 60–66, Kiyv, Ukraine. Association for Computational Linguistics.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett, Johnny Wei, and Brendan O'Connor. 2017. A dataset and classifier for recognizing social media English. In Proceedings of the 3rd Workshop on Noisy User-generated Text, pages 56–61, Copenhagen, Denmark. Association for Computational Linguistics.

Ralf Brown. 2014. Non-linear mapping for improved identification of 1300+ languages. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 627–632, Doha, Qatar. Association for Computational Linguistics.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Bharathi Raja Chakravarthi, Gaman Mihaela, Radu Tudor Ionescu, Heidi Jauhiainen, Tommi Jauhiainen, Krister Lindén, Nikola Ljubešić, Niko Partanen, Ruba Priyadharshini, Christoph Purschke, Eswari Rajagopal, Yves Scherrer, and Marcos Zampieri. 2021. Findings of the VarDial evaluation campaign 2021. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–11, Kiyv, Ukraine. Association for Computational Linguistics.

Bharathi Raja Chakravarthi, Navaneethan Rajasekaran, Mihael Arcan, Kevin McGuinness, Noel E. O'Connor, and John P. McCrae. 2020. Bilingual lexicon induction across orthographically-distinct under-resourced Dravidian languages. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 57–69, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal and Antonios Anastasopoulos. 2022. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 434–452, Online only. Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Cyril Goutte, Serge Léger, and Marine Carpuat. 2014. The NRC system for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 139–145, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

René Haas and Leon Derczynski. 2021. Discriminating between similar Nordic languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 67–75, Kiyv, Ukraine. Association for Computational Linguistics.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for NLP. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 2790–2799. PMLR.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022a. HeLI-OTS, off-the-shelf language identifier for text. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 3912–3922, Marseille, France. European Language Resources Association.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022b. Italian language and dialect identification and regional French variety detection using adaptive naive Bayes. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 119–129, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Tommi Jauhiainen, Heidi Jauhiainen, Niko Partanen, and Krister Lindén. 2020. Uralic language identification (ULI) 2020 shared task dataset and the wanca 2017 corpora. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 173–185, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Tommi Jauhiainen, Krister Lindén, and Heidi Jauhiainen. 2017. Evaluation of language identification methods using 285 languages. In Proceedings of the 21st Nordic Conference on Computational Linguistics, pages 183–191, Gothenburg, Sweden. Association for Computational Linguistics.

Tommi Jauhiainen, Marco Lui, Marcos Zampieri, Timothy Baldwin, and Krister Lindén. 2019. Automatic language identification in texts: A survey. J. Artif. Int. Res., 65(1):675–682.

Tommi Jauhiainen, Tharindu Ranasinghe, and Marcos Zampieri. 2021. Comparing approaches to Dravidian language identification. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 120–127, Kiyv, Ukraine. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Simran Khanuja, Sebastian Ruder, and Partha Talukdar. 2023. Evaluating the diversity, equity, and inclusion of NLP technology: A case study for Indian languages. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1763–1777, Dubrovnik, Croatia. Association for Computational Linguistics.

Ben King and Steven Abney. 2013. Labeling the languages of words in mixed-language documents using weakly supervised methods. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1110–1119, Atlanta, Georgia. Association for Computational Linguistics.

Muhammed Kocyigit, Jiho Lee, and Derry Wijaya. 2022. Better quality estimation for low resource corpus mining. In Findings of the Association for Computational Linguistics: ACL 2022, pages 533–543, Dublin, Ireland. Association for Computational Linguistics.

Anoop Kunchukuttan, Pratik Mehta, and Pushpak Bhattacharyya. 2018. The IIT Bombay English-Hindi parallel corpus. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Colin Leong, Joshua Nemecek, Jacob Mansdorfer, Anna Filighera, Abraham Owodunni, and Daniel Whitenack. 2022. Bloom library: Multimodal datasets in 300+ languages for a variety of downstream tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8608–8621, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Marco Lui and Timothy Baldwin. 2012. langid.py: An off-the-shelf language identification tool. In Proceedings of the ACL 2012 System Demonstrations, pages 25–30, Jeju Island, Korea. Association for Computational Linguistics.

Marco Lui, Ned Letcher, Oliver Adams, Long Duong, Paul Cook, and Timothy Baldwin. 2014. Exploring methods and resources for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 129–138, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

Shuming Ma, Li Dong, Shaohan Huang, Dongdong Zhang, Alexandre Muzio, Saksham Singhal, Hany Hassan Awadalla, Xia Song, and Furu Wei. 2021. Deltalm: Encoder-decoder pre-training for language generation and translation by augmenting pretrained multilingual encoders. CoRR, abs/2106.13736.

Gaman Mihaela, Sebastian Cojocariu, and Radu Tudor Ionescu. 2021. UnibucKernel: Geolocating Swiss German jodels using ensemble learning. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 84–95, Kiyv, Ukraine. Association for Computational Linguistics.

Shuyo Nakatani. 2010. Language detection library for java. GitHub repository. Last accessed: 2023-06-23.

Abhijnan Nath, Rahul Ghosh, and Nikhil Krishnaswamy. 2022. Phonetic, semantic, and articulatory features in Assamese-Bengali cognate detection. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 41–53, Gyeongju, Republic of Korea. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussá, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Xiao Pan, Mingxuan Wang, Liwei Wu, and Lei Li. 2021. Contrastive learning for many-to-many multilingual neural machine translation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 244–258, Online. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Jonas Pfeiffer, Naman Goyal, Xi Lin, Xian Li, James Cross, Sebastian Riedel, and Mikel Artetxe. 2022. Lifting the curse of multilinguality by pre-training modular transformers. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3479–3495, Seattle, United States. Association for Computational Linguistics.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Maja Popović, Alberto Poncelas, Marija Brkic, and Andy Way. 2020. Neural machine translation for translating into Croatian and Serbian. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 102–113, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Alex Salcianu, Andy Golding, Anton Bakalov, Chris Alberti, Daniel Andor, David Weiss, Emily Pitler, Greg Coppola, Jason Riesa, Kuzman Ganchev, Michael Ringgaard, Nan Hua, Ryan McDonald, Slav Petrov, Stefan Istrate, and Terry Koo. 2020. Compact language detector v3 (cld3). Last accessed: 2023-06-23.

Yves Scherrer, Tommi Jauhiainen, Nikola Ljubešić, Preslav Nakov, Jörg Tiedemann, and Marcos Zampieri, editors. 2022. Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects. Association for Computational Linguistics, Gyeongju, Republic of Korea.

Holger Schwenk, Vishrav Chaudhary, Shuo Sun, Hongyu Gong, and Francisco Guzmán. 2021a. WikiMatrix: Mining 135M parallel sentences in 1620 language pairs from Wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361, Online. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021b. CCMatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500, Online. Association for Computational Linguistics.

Janine Siewert, Yves Scherrer, Martijn Wieling, and Jörg Tiedemann. 2020. LSDC - a comprehensive dataset for Low Saxon dialect classification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 25–35, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Xu Tan, Yi Ren, Di He, Tao Qin, Zhou Zhao, and Tie-Yan Liu. 2019. Multilingual neural machine translation with knowledge distillation. In 7th International Conference on Learning Representations, ICLR 2019, New Orleans, LA, USA, May 6-9, 2019. OpenReview.net.

Jörg Tiedemann and Lars Nygaard. 2004. The OPUS corpus - parallel and free: http://logos.uio.no/opus. In Proceedings of the Fourth International Conference on Language Resources and Evaluation (LREC'04), Lisbon, Portugal. European Language Resources Association (ELRA).

Tommi Vatanen, Jaakko J. Väyrynen, and Sami Virpioja. 2010. Language identification of short text segments with n-gram models. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Pavanpankaj Vegi, Sivabhavani J, Biswajit Paul, Abhinav Mishra, Prashant Banjare, Prasanna Kumar K R, and Chitra Viswanathan. 2022. Webcrawl african : A multilingual parallel corpora for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 1076–1089, Abu Dhabi. Association for Computational Linguistics.

David Vilar. 2018. Learning hidden unit contribution for adapting neural machine translation models. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 500–505, New Orleans, Louisiana. Association for Computational Linguistics.

Xinyi Wang, Yulia Tsvetkov, and Graham Neubig. 2020. Balancing training for multilingual neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8526–8537, Online. Association for Computational Linguistics.

Yining Wang, Jiajun Zhang, Feifei Zhai, Jingfang Xu, and Chengqing Zong. 2018. Three strategies to improve one-to-many multilingual translation. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2955- 2960, Brussels, Belgium. Association for Computational Linguistics.

George-Eduard Zaharia, Andrei-Marius Avram, Dumitru-Clementin Cercel, and Traian Rebedea. 2021. Dialect identification through adversarial learning and knowledge distillation on Romanian BERT. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 113–119, Kiyv, Ukraine. Association for Computational Linguistics.

Marcos Zampieri, Preslav Nakov, Nikola Ljubešić, Jörg Tiedemann, and Yves Scherrer, editors. 2020. Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects. International Committee on Computational Linguistics (ICCL), Barcelona, Spain (Online).

Marcos Zampieri, Liling Tan, Nikola Ljubešić, and Jörg Tiedemann, editors. 2014. Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects. Association for Computational Linguistics and Dublin City University, Dublin, Ireland.

Biao Zhang, Ankur Bapna, Rico Sennrich, and Orhan Firat. 2021. Share or not? learning to schedule language-specific capacity for multilingual translation. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

## A Reproducibility

In this section, we outline how to reproduce the different aspects our work. Data collection, data preprocessing, machine translation experiments and evaluation, and language identification experiments have been completed in a manner that is fully reproducible.

## A.1 Data Curation

All data can be replicated and reproduced through code/data-collection. Intermediate preprocessing steps can be applied through code/preprocessing, merged through code/merging, and summary statistics be produced through code/summary-stats. Data paths are set up so that any retrieved, preprocessed, merged data is located in data/.

## A.2 Language ID

code/language-id/ contains the relveant scripts to replicate all language identification experiments, training, model architecture, and results. Relevant language identification data is decoupled from the code directory and is located in data/language-id.

## A.3 Machine Translation

Our machine translation experiments are performed using publicly available code from https://github.com/mahfuzibnalam/large-scale_MT_African_languages. To produce results regarding novel translation directions enabled by our data, please refer to code/new_lang_pairs. Table A.1 shows the phylogeny configuration we use to fine-tune the MT system.

## B Supplementary Machine Translation Benchmarks

On the following pages, we report the aggregate evaluation results of our MT models on the FLORES200 devtest of 176 languages (BLEU, CHRF++, spBLEU). We also report BLEU, CHRF++, and spBLEU for baseline, language-fine, and family-fine scores for all language pairs we perform machine translation experiments for (African focus languages from the WMT tasks' focus languages)

p15-01.png

Table A.1: This table highlights the three-tiered phylogeny-informed tree structure we use for L-Fine and F-Fine models. Other than the high-resource languages English, Afrikaans, and French, all other evaluated languages are from Africa and cover 5 different language families.

p16-01.png

Table B.1: Evaluation results on our test set of 176 language directions. Avg X→ENG denotes the average score of directions between other languages and English. Avg ENG→X denotes the average score of directions between English and other languages. Avg AFRICAN→AFRICAN denotes the average score of directions between African languages to other African languages. Avg Y→FRA denotes the average score of directions between other languages and French. Avg FRA→Y denotes the average score of directions between French and other languages. Avg<sub>ALL</sub> denotes the average result of all translation directions.

p16-02.png

Table B.2: Evaluation results on FLORES200 devtest of 176 language directions. Avg X→ENG denotes the average score of directions between other languages and English. Avg ENG→X denotes the average score of directions between English and other languages. Avg AFRICAN→AFRICAN denotes the average score of directions between African languages to other African languages. Avg Y→FRA denotes the average score of directions between other languages and French. Avg FRA→Y denotes the average score of directions between French and other languages. Avg<sub>ALL</sub> denotes the average result of all translation directions.

p17-01.png

p18-01.png

p19-01.png

p20-01.png

Table B.3: Results of all language pairs on our test set

p21-01.png

Table B.4: Results of all language pairs on our test set

p22-01.png

p23-01.png

p24-01.png

Table B.5: Results of all language pairs on FLORES200 devtest
