> Source text of "AfrIFact: Cultural Information Retrieval, Evidence Extraction And Fact Checking for African Languages" by Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow, https://aclanthology.org/2026.emnlp-main.133/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfrIFact: Cultural Information Retrieval, Evidence Extraction And Fact Checking for African Languages

Israel Abebe Azime, Jesujoba Oluwadara Alabi, Crystina Zhang, Iffat Maab, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Folasade Peace Alabi, Salomey Osei, Saminu Mohammad Aliyu, Nkechinyere Faith Aguobi, Bontu Fufa Balcha, Blessing Kudzaishe Sibanda, Davis David, Mouhamadane Mboup, Daud Abolade, Neo Putini, Philipp Slusallek, David Ifeoluwa Adelani, Dietrich Klakow

**Affiliations**  
Israel Abebe Azime1,†, Jesujoba O. Alabi1,†, Crystina Zhang2, Iffat Maab3,  
Atnafu Lambebo Tonja4,†, Tadesse Destaw Belay5,†, Folasade Alabi6,†, Salomey osei7,†,  
Saminu Muhammad Aliyu8, Nkechinyere Faith Aguobi9,†, Bontu Fufa Balcha11,†,  
Blessing Sibanda†, Davis David10, Mouhamadane Mboup12,†, Daud Abolade†,  
Neo Putini†, Philipp Slusallek1, David Ifeoluwa Adelani13, Dietrich Klakow1  
†Masakhane NLP,1 Saarland University, Saarland Informatic Campus, Germany2 University of Waterloo, Canada  
3National Institute of Informatics, Japan4 University College London, UK5 Instituto Politécnico Nacional, Maxico,  
6University of Ilorin, Nigeria7 Universidad de Deusto, Spain,8 Bayero University, Nigeria9 University of Lagos, Nigeria  
10Black Swan,11 Addis Ababa University, Ethiopia12 Universite Alioune Diop, Senegal  
13McGill University, Mila-Quebec AI Institute & Canada CIFAR AI Chair  
Corresponding author: []

## Abstract

Assessing the veracity of a claim made online is a complex and important task with real-world implications. When these claims are directed at communities with limited access to information and the content concerns issues such as healthcare and culture, the consequences intensify, especially in low-resource languages. In this work, we introduce AfrIFact, a dataset that covers the necessary steps for automatic fact-checking (i.e., information retrieval, evidence extraction, and fact checking), in ten African languages and English. Our evaluation results show that even the best embedding models lack cross-lingual retrieval capabilities, and that cultural and news documents are easier to retrieve than healthcare-domain documents, both in large corpora and in single documents. We show that LLMs lack robust multilingual fact-verification capabilities in African languages, while few-shot prompting improves performance by up to 43% in AfriqueQwen-14B, and task-specific finetuning further improves fact-checking accuracy by up to 26%. These findings, along with our release of the AfrIFact dataset, encourage work on low-resource information retrieval, evidence retrieval, and fact checking.

## 1 Introduction

Information poverty, defined as the lack of equitable access to information, presents a significant global challenge that disproportionately impacts marginalized communities and regions where low-resource languages are spoken (Gebremichael and Jackson, 2006). With the advent of Large Language Models (LLMs) capable of generating, rewriting, and summarizing information, ensuring the validity and correctness of their outputs remains a critical concern. This issue is especially acute in linguistically diverse contexts, as most current systems are primarily engineered for English-speaking populations (Liu et al., 2025). Therefore, effectively addressing access to reliable and factual information requires not only improving access but also developing accurate and equitable language technologies, including extracting valuable information from online sources, identifying valid evidence from given documents, and verifying claims with substantiating evidence (Bender et al., 2021).

p01-01.png

Figure 1: Three steps for verifying factual claims are covered by our dataset. (A) information retrieval to find documents related to a claim, (B) extraction of sentence-level evidence supporting or refuting the claim, and (C) fact-checking using the claim, retrieved document, and extracted evidence with LLMs.

Fact-checking and evidence retrieval (Thorne et al., 2018; Schlichtkrull et al., 2023) aim to verify the truthfulness of claims using reliable sources. In practice, claims made by individuals or organizations cannot be classified as true or false without supporting evidence. Consequently, real-life fact-checking typically involves three steps: identifying relevant documents or web resources related to a claim, extracting specific sections that support or refute the claim, and classifying the claim as either supported or refuted by the evidence.

p02-01.png

Table 1: Comparison of multilingual fact-checking datasets. We report the number of supported languages, number of African languages, domain coverage, and task types. AfrIFact focuses on African languages and introduces multilingual information retrieval, evidence extraction and claim verification across culturally grounded domains.

In real-world settings, claims disseminated through social media can significantly influence public health decisions, social behaviors, and cultural perspectives. As a result, the ability to reliably evaluate and verify the veracity of such claims is increasingly essential. Furthermore, current systems are rarely evaluated across diverse cultural and linguistic contexts, such as those in Africa, which may undermine reliable access to information by allowing unreliable information to proliferate.

In this work, inspired by the fact-checking process shown in Figure 1, we introduce AfrIFact, a multilingual benchmark containing more than 18,000 claims in 10 African languages and English to assess the capability of embedding models and LLMs to answer the following research questions: First, to investigate the capability in extracting relevant documents from large-scale resources, we ask (RQ1) What is the effectiveness of embedding models in performing information retrieval for under-resourced African languages? Secondly, to identify and select the specific sentences or passages that support or refute a claim, assessing the quality and reliability of their evidence extraction, we explore (RQ2) How precisely can embedding models identify and extract relevant evidence from single document for claim verification? Finally, we ask (RQ3) To what extent can current LLMs correctly verify the factuality of claims? by asking LLMs to classify claims as SUPPORTED, REFUTED, or, when the available evidence is insufficient to draw a reliable conclusion, NOT_ENOUGH_INFORMATION. To answer this question, this work makes the following contributions:

We introduce AfrIFact, a multilingual information retrieval, evidence retrieval and fact checking benchmark covering healthcare, culturally grounded content, with the aim of creating a large-scale evaluation.

We investigate both monolingual and multilingual information retrieval performance using multilingual embedding models.

We assess the document-level evidence extraction abilities of embedding models in monolingual, culturally grounded single document settings.

We evaluate the fact-checking capabilities of LLMs across 10 African languages through claim classification, both with and without labeled evidence spans, and examine methods for improvement, such as few-shot prompting and fine-tuning.

## 2 Related Work

Automated Fact Checking (AFC) has become an important research area with the goal of combating misinformation by verifying factual claims using computational methods (Vlachos and Riedel, 2014; Thorne et al., 2018; Schlichtkrull et al., 2023). Existing research typically model AFC as a multi-stage pipeline that includes claim detection, evidence retrieval, and claim verification (Guo et al., 2022). Prior work has explored identifying check-worthy claims in several discourse (Hassan et al., 2015), as well as retrieving evidence from large knowledge sources such as Wikipedia (Thorne et al., 2018; Augenstein et al., 2019) and reasoning over them to verify claims (Nakashole and Mitchell, 2014; Thorne et al., 2018; Potthast et al., 2018).

Table 1 summarizes widely used fact-checking benchmarks, their language coverage, their domains and tasks they can be used for. However, most existing datasets and approaches focus primarily on English, and relatively little work has explored AFC for African languages. MultiClaim (Panchendrarajan et al., 2025) is multilingual on a scale, but includes limited African language coverage with one language i.e., primarily Sudanese. In contrast, AfrIFact focuses explicitly on African languages and supports culturally grounded domains, enabling multilingual fact verification with evidence extraction and retrieval.

Information Retrieval (IR) Classical evidence retrieval (ER) in AFC courses on retrieving evidence that directly refutes a specific claim (Zheng et al., 2024a). In contrast, IR is a broader task that aims to retrieve relevant documents for downstream applications, not limited to claim verification. For African languages, several research efforts have focused on information retrieval, including the development of IR datasets such as CLIRMatrix (Sun and Duh, 2020), AfriCLIRMatrix (Ogundepo et al., 2022), MIRACL (Zhang et al., 2023), CIRAL (Adeyemi et al., 2024); however, these datasets are often limited in scale or domain coverage, and not designed for fact checking purpose. In this work, we repurpose AfrIFact for IR, enabling benchmarking of embedding models in monolingual and multilingual IR.

## 3 AfrIFact Dataset

AfrIFact covers two domains, health and culture-news, covering ten African languages. These domains were selected because of their high societal impact, their susceptibility to misinformation, and the availability of seed data for dataset curation.

Language Coverage: Included languages are Amharic, Hausa, Igbo, Oromo, Shona, Swahili, Twi, Wolof, Yorùbá, and isiZulu. The selection of these languages was influenced by the number of speakers, the availability of web resources, typological diversity, geographical diversity (West, East and Southern Africa), the coverage in previous datasets, and the availability of annotators. For each selected language, native-speaking annotators were recruited through an African AI community. Language coordinators, who are also native speakers, were recruited to oversee the annotators. Linguists were prioritized and, when unavailable, annotators with prior experience in similar projects were prioritized. More details about the languages and annotators are provided in Appendix A.

p03-01.png

Figure 2: Illustration of the data construction process for AfrIFact-Health on shared health-data approach for lack of structured native health documents and AfrIFact-Culture-News culturally grounded, natively sourced data approach

Figure 2 shows the data curation pipeline for both domains in AfrIFact. In the following sections, we describe the steps in detail.

## 3.1 AfrIFact-Health

To create AfrIFact-Health, which focuses on the factuality of healthcare information, particularly common diseases, recurrent outbreaks, and public health concerns, we build on the health split of the AfriDocMT (Alabi et al., 2025). This dataset is a document-level human-translated machine translation (MT) corpus containing 334 articles from the World Health Organization (WHO) website. The articles are translated from English into five African languages, all of which are included in this project. In AfrIFact-Health, claim generation, evidence extraction, and factuality labeling are conducted in English. These annotations are then projected to the corresponding African language data through a translation and alignment process.

Manual Filtering: We manually filtered 93 documents from AfriDocMT for use in this work. The selection process was guided by three criteria: cultural relevance and temporal validity. To support temporal validity, we excluded time-dependent materials, such as short-term reports, and retained only documents whose content is expected to remain relevant over extended periods. These 93 documents, totaling 2,600 sentences, are translated into five additional African languages not covered by AfriDocMT. The translations are done by human expert translators using the same guidelines as in the AfriDocMT dataset.

p04-01.png

Table 2: Dataset statistics (train, validation, test) for AfrIFact-Health and AfrIFact-Culture-News across 11 languages. Detail data distribution in Appendix A.

Claim Generation and Evidence Extraction: Following the AVeriTeC framework (Schlichtkrull et al., 2023), which guides claim generation via question answering, and considering that AfrIFact-Health is a multiparallel dataset translated from English, as well as the strong performance of recent LLMs on English tasks, we first generated questions to steer the claim generation process using GPT-4.1. Given the generated questions, annotators, under the supervision of language coordinators, created three supporting, three refuting, and three unrelated (insufficient information) claims per document. The questions helped them focus on important topics and ensure that each claim was relevant and coherent. To support or refute claims, annotators also identified evidence spans within the source documents, where evidence is restricted to the sentence level and consists of one or more contiguous full sentences. In total, this process produced 848 claims.

Claim Labeling: Three annotators followed the three-class annotation schema (Thorne et al., 2018) for AFC to label the generated claims, and to verify the associated evidence spans.

Manual Claim Translation: At this stage, we have the English documents, generated claims and their labels, corresponding evidence spans. To construct the claims across African languages, we performed manual translation with native speakers for each of the ten target languages.

Translation Quality: To verify the quality of the human translations of documents and claims from English into the ten target languages, we employed SSA-COMET (Li et al., 2025). Following prior work (Azime et al., 2025; Alabi et al., 2025), we filtered out translations with scores below 0.6 and engaged language coordinators and translators to either revise them or flag them as low-quality. While SSA-COMET occasionally produced false positives as identified by language coordinators, we found that the metric served as a useful quality-assistance tool for identifying and improving suboptimal translations.

Evidence Alignment: Given the sentence-level parallelism provided within AfriDocMT, we leveraged evidence spans annotated and verified in English to construct multilingual evidence for the AfrIFact-Health split. This heuristic approach enables a reliable transfer of evidence, as all evidence spans are defined at the sentence level. Subsequently, we involved language coordinators to verify the evidence extracted in each target language and to ensure alignment with the corresponding English evidence.

## 3.2 AfrIFact-Culture-News

For AfrIFact-Culture-News, which focuses on the factuality of information related to cultural knowledge and news, we manually curated Wikipedia articles covering Africa-centric topics inspired by Thorne et al. (2018); Chang et al. (2023). We collected Wikipedia articles in the ten target languages covering locally relevant topics, including political leaders, food, regions, languages, historical events, sports, religion, currencies, and tourism. To further expand regionally relevant content, we added the News domain dataset, which comprises news articles written in the study languages and reporting on regional events. We sourced these articles from XL-Sum (Hasan et al., 2021), a large-scale news summarization dataset, and retained documents after filtering for document length and safety considerations.

Manual Filtering: We prioritized culturally focused Wikipedia articles and supplemented them with news documents where cultural coverage was limited, resulting in 200 documents per language, each containing more than 400 sentences and culturally and linguistically authentic documents.

Claim Generation and Evidence Extraction: To accommodate the diversity of documents, annotators were tasked with generating two SUPPORTS, two REFUTES, and two NOT_ENOUGH_INFORMATION claims for each document based on selected evidence, each accompanied by annotated evidence sentences. Annotators were also responsible for verifying document quality and validity; if a document contained missing information or did not meet regional relevance criteria, they were instructed to skip it without generating claims.

p05-01.png

Table 3: Agreement scores for English AfrIFact-Health and averaged per language for AfrIFact-Culture-News split. Detailed result found in the Appendix A.

Claim Labeling and Evidence Validation: Following the same claim labeling procedure used in the health data collection, annotators worked with native-language claims, evidence spans, and source documents to assign of three labels: SUPPORTS, REFUTES, or NOT_ENOUGH_INFORMATION.

Agreement Scores For both AfrIFact-Health and AfrIFact-Culture-News splits, each claim was independently labeled as SUPPORTS, REFUTES, or NOT_ENOUGH_INFORMATION using three annotators. To assess the reliability of the annotations, we computed Cohen's kappa (Cohen, 1960), Fleiss' kappa (Fleiss, 1971), Krippendorff's alpha (Krippendorff, 2011) alpha as inter-annotator agreement measures. As shown in Table 3, the dataset achieves substantial agreement across all metrics, indicating high annotation quality and supporting its reliability for evaluating the factuality of large language models.

## 4 Methodology

Given AfrIFact, we address our research questions and detail the experimental setup used in this study.

Information Retrieval Documents: Our main evaluation setting uses a universal multilingual multi-domain corpus for all types of queries, which covers health, news, and Wikipedia articles from all languages. This design is to simplify cross-lingual cross-task results comparison on our benchmark.

As data on AfrIFact-Health are parallel across languages, we evaluate it on both monolingual and multilingual settings: where the monolingual setting evaluates retrieval results on only the relevant documents from query's language, and the multilingual setting evaluates retrieval results using relevant documents in all languages.

Information Retrieval & Evidence Extraction Evaluation: In both extraction tasks, we identify the subset of textual units within a document or collection of documents that provide supporting or refuting evidence for a given claim. In our setting, the system retrieves the top-k ranked segments as candidate evidence. These extracted evidence segments are subsequently used by a downstream fact verification model to determine whether the claim is SUPPORTS, REFUTES, or NOT_ENOUGH_INFORMATION.

For information retrieval following prior literature (Enevoldsen et al., 2025; Uemura et al., 2025), we use nDCG@10 as the primary metric and also report Recall@100 in the Appendix for reference. Similarly, for Evidence extraction, we reported nDCG@3 as the primary metric and also reported Recall@3 in the Appendix, given the reduced search space for this task.

Claim Labeling Evaluation: The claim-labeling task asks LLMs to label each document pair and its associated claims as SUPPORTS, REFUTES, or NOT_ENOUGH_INFORMATION. In this work, this evaluation is extended by presenting labeled evidence or balanced few-shot examples. For evidence-based evaluations, we have modified a prompt to guide the LLM to focus on the evidence text extracted from the document, and for few-shot examples, we present three distinct examples with different labels. Evaluation details and reproducibility are explained in Appendix G.

Language Models: In this work, we evaluate a diverse set of both embedding-based and lexical retrieval models. For information and evidence extraction, we use models that generate semantically meaningful sentence embeddings. These embeddings can be compared using similarity measures, such as cosine similarity, to rank candidate sentences with respect to a given claim (Reimers and Gurevych, 2019).

For embedding-based retrieval, we evaluate several multilingual and instruction-tuned models, including Qwen3-Embedding models ({0.6B, 4B, 8B}) (Zhang et al., 2025b), multilingual-e5-large (Wang et al., 2024), and AfriE5-Large-instruct (Uemura et al., 2025).

p06-01.png

Figure 3: nDCG@10 scores on the Health domain when retrieving from different corpora and evaluated on relevant documents in mono- or multi-languages. "A. Avg" shows the average score on African languages. Scores with label "mono" indicate that we only consider relevant documents from the same language as the query during evaluation.

p06-02.png

Table 4: nDCG@10 of Information Retrieval Scores on Multilingual Corpus; A-Avg. column shows average score on African languages (i.e., excluding English); ∆ column shows the score gap between A-Avg. English scores. gray marks on best A-Avg. scores.

For the task of claim classification, we evaluate several LLMs from multiple model families, including Gemma (Team, 2025a) (Gemma-3-12B & 27B-it), Qwen (Team, 2025b) (Qwen-3-14B), Cohere(Command R v01, Tiny-Aya-Global (Salamanca et al., 2026)), and AfriqueLLM (Yu et al., 2026) (AfriqueGemma-12B, AfriqueQwen-14B). Almost all models in the main work, with the exception of Tiny-Aya-Global, have more than 128k context length to eliminate the effect of context size on performance. Additional models are included in the Appendix with lower context sizes. In addition, we include the closed-source model GPT-5.2 for comparison. Appendix includes more model coverage, while the main paper focuses on a small subset.

Few-shot and Fine-tuning Settings: For zero-shot settings, we evaluated open LLMs using 3 different prompts, as shown in the appendix, and reported the average scores. For GPT-5.2, we used a single prompt to reduce cost.

For a few-shot experiment, we selected 3 random shots from the validation set, each with a balanced class label. We limited the number of shots to 3, given the evaluation size and the context length.

For the Finetuning experiment, we created an alpaca-style (Taori et al., 2023) version of our training dataset by converting it to an instruction input-output format, and we have both evidence- and no-evidence versions to double our dataset size. We worked on LoRA (Hu et al., 2022), QLoRA (Dettmers et al., 2023), and full finetuning settings on AfriqueQwen-14B for reasons discussed in the results section. Details of reproducibility are explored under Appendix G.

## 5 Results and Analysis

## 5.1 Information Retrieval Capability

## 5.1.1 Analysis on AfrIFact-Health

Figure 3 presents results on AfrIFact-Health queries, under different corpus construction and evaluation settings. As AfrIFact-Health provides all-way parallel claims (i.e., query), evidence (i.e., document), and corpus across languages, it enables a controlled comparison across both query languages and target evidence languages.

p07-01.png

Table 5: nDCG@3 evidence extraction performances across languages and domains in AfrIFact. A-Avg. The column shows the average score on African languages (i.e., excluding English); ∆ column shows the score gap between A-Avg. English scores. gray shows the best A-Avg. scores.

Query Languages: In Figure 3, green bars denote results on English, whereas orange bars denote the average across the 10 African languages. Although the subfigures differ in retrieval settings that we will discuss shortly, a substantial gap between English and African languages is consistently observed across all embedding models. This suggests considerable room for improving retrieval effectiveness for African languages.

Document Languages: Subfigure (a) serves as the basic retrieval scenario, where each query retrieves from documents in the same language only, i.e., monolingual retrieval; In subfigure (b), we expand the corpus to include documents from all languages, resulting in a multilingual retrieval setting. Subfigure (c) further expands the multilingual corpus by adding documents from the Culture-News domain.

As all documents are parallel, each query has relevant documents available in every language when retrieving from the multilingual corpus. On one hand, this helps to evaluate models "strong-alignment" capability (Roy et al., 2020), namely, whether it can rank relevant documents in other languages above non-relevant documents in the query language. On the other hand, this is confounded with the impact of corpus size, and how retrieval is affected by enlarging the corpus with non-relevant documents.

To disentangle these two factors, we report two evaluation variants on subfigures (b) and (c), the solid bars correspond to the standard multilingual setting, which requires retrieving relevant documents from all languages. The shaded bars show scores when excluding relevant documents not in the same language as the query (labelled as "mono"), which keeps the corpus size almost unchanged but effectively reduces the evaluation criterion back to monolingual evaluation.

Comparing the "mono" setting across three subfigures, we observe that increasing corpus size with non-relevant documents indeed brings certain levels of effectiveness degradation, especially moving from subfigure (a) to (b), where the corpus grows by 11 times. This indicates that embedding models are not particularly robust to a large amount of noisy information. However, their limitation in retrieving relevant documents across languages is even more severe, as reflected in the large gap between the shaded and solid bars: across query languages, performance drops sharply by roughly 50–70%.

## 5.1.2 Main Benchmark

While the above analysis shows that embedding models are vulnerable in the multilingual retrieval settings, we also find that their relative ranking remains broadly consistent across corpus constructions and evaluation conditions. Based on this observation, we adopt a unified benchmark corpus that merges documents from all languages and domains, which not only increases task difficulty but also provides a simpler, more holistic evaluation setup.

Table 4 reports our main information retrieval results, AfrIFact-Health is evaluated on multilingual settings, and AfrIFact-Culture-News is evaluated on monolingual settings as it is not parallel across languages. Comparing the scores, we found that embedding models have different behavior across domains. where e5-based embeddings (i.e., top-3 rows) are better on AfrIFact-Culture-News, and Qwen3-based embeddings (bottom-3 rows) are better on AfrIFact-Health.

p08-01.png

Figure 4: Average accuracy scores on African languages of different language models on the AfrIFact fact-checking task under zero-shot and three-shot settings, with and without evidence. Left: AfrIFact-Health Right: AfrIFact-Culture-News

## 5.2 Evidence Extraction Capability

In Table 5, we present evidence extraction scores and nDCG scores using the top 3 pieces of evidence extracted from a single document presented. We observe a large gap between English and African languages, except in the case of Shona, for the health domain, with around 0.76 nDCG@3 scores.

English African Language evidence retrieval gap is larger on health compared to culture-news. The Evidence extraction gap between English and African languages is particularly pronounced in the Health domain compared to the Culture and News domains. In AfrIFact-Health, the top-performing English score reaches 0.79, whereas the best-performing African language, Swahili, achieves only 0.52, indicating a substantial disparity. In contrast, the gap narrows in AfrIFact-Culture-News, where English attains 0.76, and Shona reaches 0.80, even slightly surpassing English. This can be attributed not only to the availability of Wikipedia and cultural domains on the web, but also to a lack of cultural data (i.e., the motivation behind our various dataset-creation strategies). Evidence extraction tasks achieves better performances in AfrIFact-Culture-News (0.52-0.56 nDCG@3) compared to results in AfrIFact-Health (0.39-0.44 nDCG@3).

Increasing embedding model size is not as important as language coverage. Despite the substantial parameter differences between models such as Qwen3-Embedding-0.6B and Qwen3-Embedding-8B, the evidence extraction scores remain very similar. In contrast, AfriE5-Large-instruct performs well on AfrIFact-Health, while BM25 achieves the highest African-language average on AfrIFact-Culture-News(0.542), outperforming all embedding models. This highlights the effectiveness of lexical matching for culturally grounded evidence extraction. Performance ranges only from 0.39 to 0.41 in the health domain and from 0.52 to 0.53 in the culture domain. This suggests that scaling model size alone yields limited gains, and that performance differences are more likely driven by dataset characteristics than by model capacity.

## 5.3 Fact Checking Capability

In Figure 4, we report African language average scores for models covered. We present document+ claim, or document + claim + evidence evaluations. Additionally, we show variants of both evaluations by pre-setting 3 balanced few-shot examples aligned with the evaluations. Finally, we include the closed-source model GPT-5.2 as a closed-source comparison. Details in language scores are shown in Appendix E.

Zero-shot fact verification remains extremely challenging across languages. Midsize open models show near-random fact checking capability. While larger models like Gemma-3-27B-it score close to 60% accuracy, most models achieve around 33% average accuracy on African languages in zero-shot evaluations. Large models such as Gemma-3-27B-it and Llama-3-70B-instruct achieve strong average scores among open-source models. However, improvements from increased model size are often modest compared to gains from few-shot prompting.

p09-01.png

Table 6: AfrIFact-Culture-News and AfrIFact-Culture-News without-evidence/with-evidence finetuning experiments on Baseline( AfriqueQwen-14B) finetuned for mixed culture and health data processed for with and without setup. Training approaches include LoRA, QLoRA and full-finetuning

Few-shot dominates evidence effects. Across both health and culture-news domains, few-shot examples help improve models´ fact-checking capability. models like AfriqueQwen-14B, Command R v01, and Tiny-Aya-Global show improved results in few-shot compared to zero-shot. We see significant improvement with few-shot examples, with the biggest being by 43% from 34% to 77% accuracy for AfriqueQwen-14B.

Providing evidence does not consistently improve fact-checking accuracy. Across many models, the difference between with-evidence and without-evidence settings is small or inconsistent, suggesting that models often rely more on their internal knowledge than on explicitly provided evidence.

Looking at Table 6 AfriqueQwen-14B baseline scores, we see the model has near-random fact-verification performance. This near random performance, which is improved by three shot examples as shown in Appendix E.

A small scale dataset, coupled with parameter efficient finetuning, can help improve the performance of models. Table 6 shows usage of our multilingual training dataset on a promising model(AfriqueQwen-14B), given its few-shot performance, and we wanted to improve its performance using our small scale dataset. All training configurations except full finetuning seem to boost fact-checking classification. Specifically, QLoRA 8-bit fine-tuning shows the biggest improvement for the AfrIFact-Health domain, with a 26% average accuracy improvement across African languages.

Low-rank finetuned models learn to use evidence, shown by all LoRA and QLoRA with evidence models surpassing those without. In our benchmarking experiments, we show that average African language scores with and without evidence are either very similar or that evidence reduces performance, but all LoRA and QLoRA finetuning show that models learn to use the provided evidence span and improve scores with evidence present. QLoRA 8-bit quantization shows the best improvement, with evidence of a 12.84% improvement in the model. Providing evidence substantially improves fact verification in the Health domain but has mixed effects in culture–news, while QLoRA-8 consistently outperforms other adaptation strategies, reaching 58.77% in the culture-news domain and 65.57% in the health domain in some languages. Given the consistent performance trends across all languages in model training with a fixed 3-epoch setup and similar hyperparameters, this demonstrates the effectiveness of our multilingual data.

## 6 Conclusion and Future Works

In this work, we introduce AfrIFact, a dataset for information retrieval, evidence retrieval, and fact-checking, comprising more than 18,000 human-generated claims, along with annotated source documents and evidence spans across 10 African languages. Our results show a large gap between information retrieval and evidence extraction scores, even when relevant evidence is found in other languages (i.e., the AfrIFact-Health multilingual experiment), and work done to create Afri-centric models shows promising results. Additionally, we show that open models lack 0-shot fact-verification capabilities, which can be improved with a few-shot examples or dedicated fine-tuning.

We believe this benchmark reveals systematic gaps and challenges in culture-specific information retrieval, evidence retrieval, and fact verification, and encourages researchers to address each of the three problems by expanding dataset coverage and creating robust systems that aim to eliminate misinformation.

## Limitations

Language inclusion in this dataset was guided by several factors, including the number of speakers, availability of web resources, typological and geographical diversity, coverage in prior datasets, and the availability of annotators.

AfrIFact focuses on the health and culture-news domains because of their societal importance and exposure to misinformation. However, the need for fact-checking extends far, beyond these areas, expanding AfrIFact to cover other additional domains would offer a more comprehensive assessment of multilingual fact-checking capabilities.

Although the paper discusses a full pipeline for verifying claims by searching documents, extracting evidence spans, and classifying veracity, we treat each step as a standalone section and evaluate it on our dataset. This design allows us to isolate the challenges of each task, which are often studied as separate research problems. Future work can explore end-to-end pipelines that integrate all stages and evaluate their joint performance.

The focus of this work is on creating a substantially larger test set to support robust, high-quality, human-generated, and cross-lingual evaluation, and to accommodate automated fact-checking training datasets. This design choice forced us to create a smaller training and validation set. We intentionally made this choice due to resource constraints and to leave a research gap of fine-tuning better fact verification and extraction models for other works.

Fine-tuning experiments in this work overlook crucial steps such as hyperparameter optimization, data augmentation, and in-depth analysis of trained models, as the scope of this paper is limited to the introduction of dataset creation and benchmarking.

## 7 Ethical Consideration

All annotators, language coordinators, and meta-annotators were compensated fairly in accordance with the agreement(Appendix B). Annotators signed contracts specifying the purpose of the data collection and their compensation. We ensured that working conditions were fair and that annotators could skip documents they found unsuitable without penalty.

The source data for AfrIFact is collected from publicly available resources: AfriDocMT (health documents), Wikipedia (cultural content), and XL-Sum (news articles). No private or personally identifiable information has been collected. The claims were generated by annotators from public data.

## Acknowledgments

This dataset was created with support from Lacuna Fund and Google.org. The views expressed herein do not necessarily represent those of Lacuna Fund, its Steering Committee, its funders, Meridian Institute or CENIA'

Israel Abebe Azime is funded by the German Federal Ministry of Education and Research and the German federal states (http://www.nhr-verein.de/en/our-partners) as part of the National High-Performance Computing (NHR) joint funding program.

Also, we would like to express our appreciation to annotators and translators listed below:

Amharic: Hana Mekonen, Biniam Asmelash, Bereket Tilahun

Twi: Bernard Opoku, Richmond Opoku, Stephen Arthur

Hausa: Ruqayya Nasir Iro, Maryam Abubakar, Muhammad Abubakar Yaro

Igbo: Kelvin Francis Obitube, Onyinyechi Favour Chibueze, Onyinyechukwu Jane Anowi

Oromo: Dibora Taye, Diribe Kenea, Tadesse Kebede

Shona: Ester Chimhenga, Brian Mupini, Hazel Chamboko

Swahili: Mohamed Mwinyimkuu, Baraka Karuli, Nancy Shao

Wolof: Maimouna Diallo, Sidi Moctar Ndao, Rokhaya Diagne

Yoruba: Simbiat Ajao, Babátúndé Pópóòłá, Omolade Dorcas

isiZulu: Busisiwe Pakade, Esther Ntuli, Rooweither Mabuya

## Notes

1 Dataset: https://huggingface.co/collections/masakhane/afrifact Repository: https://github.com/IsraelAbebe/AfriFact

2 In detail, we include documents from AfriDocMT, XL-Sum news, and manually collected, language-specific Wikipedia articles. In addition, we create language-specific retrieval collections using documents exclusively drawn from each corresponding language.

3 relevant documents that are not in the same language as query are removed from both the retrieval results and labels during evaluation.

4 Meanwhile, Appendix C provides more evaluation results when retrieving from a corpus containing documents from a single language or a single domain.

5 corresponding to the non-mono setting in Figure 3-(c).

## References

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Mofetoluwa Adeyemi, Akintunde Oladipo, Xinyu Zhang, David Alfonso-Hermelo, Mehdi Rezagholizadeh, Boxing Chen, and Jimmy Lin. 2024. CIRAL at FIRE 2023: Cross-Lingual Information Retrieval for African Languages. In Proceedings of the 15th Annual Meeting of the Forum for Information Retrieval Evaluation, FIRE '23, page 4–6, New York, NY, USA. Association for Computing Machinery.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27770–27806, Suzhou, China.

Isabelle Augenstein, Christina Lioma, Dongsheng Wang, Lucas Chaves Lima, Casper Hansen, Christian Hansen, and Jakob Grue Simonsen. 2019. MultiFC: A real-world multi-domain dataset for evidence-based fact checking of claims. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 4685–4697, Hong Kong, China.

Israel Abebe Azime, Tadesse Destaw Belay, Dietrich Klakow, Philipp Slusallek, and Anshuman Chhabra. 2025. Bridging the Culture Gap: A Framework for LLM-Driven Socio-Cultural Localization of Math Word Problems in Low-Resource Languages. arXiv preprint arXiv:2508.14913.

Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610–623, New York, NY, USA. Association for Computing Machinery.

Yi-Chen Chang, Canasai Kruengkrai, and Junichi Yamagishi. 2023. XFEVER: Exploring fact verification across languages. In Proceedings of the 35th Conference on Computational Linguistics and Speech Processing (ROCLING 2023), pages 1–11, Taipei City, Taiwan. The Association for Computational Linguistics and Chinese Language Processing (ACLCLP).

Jacob Cohen. 1960. A coefficient of agreement for nominal scales. Educational and psychological measurement, 20(1):37–46.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, Genta Indra Winata, Saba Sturua, Saiteja Utpala, Mathieu Ciancone, Marion Schaeffer, Diganta Misra, Shreeya Dhakal, Jonathan Rystrøm, Roman Solomatin, Ömer Veysel Çağatan, and 63 others. 2025. MMTEB: Massive multilingual text embedding benchmark. In The Thirteenth International Conference on Learning Representations.

Joseph L Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. The language model evaluation harness.

Meseret D. Gebremichael and Jason W. Jackson. 2006. Bridging the gap in Sub-Saharan Africa: A holistic look at information poverty and the region's digital divide. Government Information Quarterly, 23(2):267–280.

Zhijiang Guo, Michael Schlichtkrull, and Andreas Vlachos. 2022. A survey on automated fact-checking. Transactions of the Association for Computational Linguistics, 10:178–206.

Ashim Gupta and Vivek Srikumar. 2021. X-fact: A new benchmark dataset for multilingual fact checking. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 2: Short Papers), pages 675–682, Online.

Tahmid Hasan, Abhik Bhattacharjee, Md. Saiful Islam, Kazi Mubasshir, Yuan-Fang Li, Yong-Bin Kang, M. Sohel Rahman, and Rifat Shahriyar. 2021. XL-sum: Large-scale multilingual abstractive summarization for 44 languages. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 4693–4703, Online.

Naeemul Hassan, Chengkai Li, and Mark Tremayne. 2015. Detecting check-worthy factual claims in presidential debates. Proceedings of the 24th ACM International on Conference on Information and Knowledge Management.

Edward J Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Liang Wang, Weizhu Chen, and 1 others. 2022. Lora: Low-rank adaptation of large language models. Iclr, 1(2):3.

Klaus Krippendorff. 2011. Computing Krippendorff's alpha-reliability.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China.

Shuliang Liu, Hongyi Liu, Aiwei Liu, Duan Bingchen, Zheng Qi, Yibo Yan, He Geng, Peijie Jiang, Jia Liu, and Xuming Hu. 2025. A survey on proactive defense strategies against misinformation in large language models. In Findings of the Association for Computational Linguistics: ACL 2025, pages 18144–18155, Vienna, Austria. Association for Computational Linguistics.

Ndapandula Nakashole and Tom M. Mitchell. 2014. Language-aware truth assessment of fact candidates. In Proceedings of the 52nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1009–1019, Baltimore, Maryland.

Odunayo Ogundepo, Xinyu Zhang, Shuo Sun, Kevin Duh, and Jimmy Lin. 2022. AfriCLIRMatrix: Enabling cross-lingual information retrieval for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8721–8728, Abu Dhabi, United Arab Emirates.

Rrubaa Panchendrarajan, Rubén Míguez Pérez, and Arkaitz Zubiaga. 2025. MultiClaimNet: A massively multilingual dataset of fact-checked claim clusters. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 11203–11215, Suzhou, China.

Martin Potthast, Johannes Kiesel, Kevin Reinartz, Janek Bevendorff, and Benno Stein. 2018. A stylometric inquiry into hyperpartisan and fake news. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 231–240, Melbourne, Australia.

Nils Reimers and Iryna Gurevych. 2019. Sentence-BERT: Sentence embeddings using Siamese BERT-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982–3992, Hong Kong, China.

Uma Roy, Noah Constant, Rami Al-Rfou, Aditya Barua, Aaron Phillips, and Yinfei Yang. 2020. LAReQA: Language-agnostic answer retrieval from a multilingual pool. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5919–5930, Online.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, and 1 others. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Michael Sejr Schlichtkrull, Zhijiang Guo, and Andreas Vlachos. 2023. AVeriTeC: A Dataset for Real-world Claim Verification with Evidence from the Web. In Thirty-seventh Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Shuo Sun and Kevin Duh. 2020. CLIRMatrix: A massively large collection of bilingual and multilingual datasets for cross-lingual information retrieval. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4160–4170, Online.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemma Team. 2025a. Gemma 3.

Qwen Team. 2025b. Qwen3 Technical Report. Preprint, arXiv:2505.09388.

James Thorne, Andreas Vlachos, Christos Christodoulopoulos, and Arpit Mittal. 2018. FEVER: a large-scale dataset for fact extraction and VERification. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long Papers), pages 809–819, New Orleans, Louisiana.

Kosei Uemura, Miaoran Zhang, and David Ifeoluwa Adelani. 2025. Afrimteb and afrie5: Benchmarking and adapting text embedding models for african languages. arXiv preprint arXiv:2510.23896.

Andreas Vlachos and Sebastian Riedel. 2014. Fact checking: Task definition and dataset construction. In Proceedings of the ACL 2014 Workshop on Language Technologies and Computational Social Science, pages 18–22, Baltimore, MD, USA.

Liang Wang, Nan Yang, Xiaolong Huang, Linjun Yang, Rangan Majumder, and Furu Wei. 2024. Multilingual e5 text embeddings: A technical report. arXiv preprint arXiv:2402.05672.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages. Preprint, arXiv:2601.06395.

Hanzhi Zhang, Sumera Anjum, Heng Fan, Weijian Zheng, Yan Huang, and Yunhe Feng. 2025a. Polyfever: a multilingual fact verification benchmark for hallucination detection in large language models. arXiv preprint arXiv:2503.16541.

Xinyu Zhang, Nandan Thakur, Odunayo Ogundepo, Ehsan Kamalloo, David Alfonso-Hermelo, Xiaoguang Li, Qun Liu, Mehdi Rezagholizadeh, and Jimmy Lin. 2023. MIRACL: A multilingual retrieval dataset covering 18 diverse languages. Transactions of the Association for Computational Linguistics, 11:1114–1131.

Yanzhao Zhang, Mingxin Li, Dingkun Long, Xin Zhang, Huan Lin, Baosong Yang, Pengjun Xie, An Yang, Dayiheng Liu, Junyang Lin, Fei Huang, and Jingren Zhou. 2025b. Qwen3 embedding: Advancing text embedding and reranking through foundation models. arXiv preprint arXiv:2506.05176.

Liwen Zheng, Chaozhuo Li, Xi Zhang, Yu-Ming Shang, Feiran Huang, and Haoran Jia. 2024a. Evidence retrieval is almost all you need for fact verification. In Findings of the Association for Computational Linguistics: ACL 2024, pages 9274–9281, Bangkok, Thailand.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, and Zheyan Luo. 2024b. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd annual meeting of the association for computational linguistics (volume 3: system demonstrations), pages 400–410.

## A Data Statistics

AfrIFact maintains balanced training and validation sizes per language, while the test split is substantially larger to support robust, high-quality, human-generated, and cross-lingual evaluation, and to accommodate automated fact-checking training datasets. The languages included are Amharic (Ethiopia), Twi (Ghana), Hausa (Nigeria, Niger, Chad, Cameroon, and Benin), Igbo (Nigeria), Oromo (Ethiopia and Kenya), Shona (Zimbabwe and Mozambique), Swahili (East Africa and the Democratic Republic of Congo), Wolof (Senegal, Gambia, and Mauritania), Yoruba (Nigeria, Benin, and Togo), and isiZulu (South Africa, Lesotho, and Eswatini)

## B Annotators, Structure, Recruitment And Payment

The annotation team consists of 30 annotators, 10 language coordinators, 3 meta-annotators, and 2 administrative assistants. For each language, three native speakers serve as annotators under the supervision of a dedicated language coordinator. The language coordinators have prior experience in data annotation and research and are responsible for guiding the annotation process and ensuring alignment and consistency of the outputs. The recruitment process involved appointing language coordinators based on prior experience in similar projects. Annotators signed contracts specifying the purpose of the data collection and the compensation provided. Everyone involved in the work received training in fact-checking and verification, along with video and textual guidelines for using the tools at each stage of the data annotation process. Before full participation, annotators completed trial tasks that were reviewed and verified by the language coordinators to ensure quality. Appropriate compensation was provided to all contributors involved in the project in accordance with international wage standards.

## C Information Retrieval Results

Table 11 presents additional evaluation results on the AfrIFact-Health dataset as complement to Table 4. Specifically:

1. Monolingual Corpus on Health: Queries from each language only search for relevant documents from documents in the same language under the health domain, e.g., Amharic queries are only searched against Amharic documents.

2. Multilingual Corpus on Health: Queries in each language are searched against documents in all 11 languages. As documents are parallel across languages, now each query has 11 copies of relevant documents, which all contribute to the evaluation of retrieval results. All documents are still from the health domain.

3. Multilingual Corpus on Health and Culture-News: [in main table] Queries in each language are additionally searched against documents in all languages from culture-news domains. Evaluations stays the same as Multilingual Corpus on Health.

4. Multilingual Corpus on Health and Culture-News (eval on monolingual ground-truth : [in main table] Identical corpus as above, but exclude relevant documents from non-query-language in retrieval results and ground-truth during evaluation.

In the above settings, the retrieval corpus gradually moved from monolingual mono-domain to multilingual multi-domain, where settings 3 and 4 are used as the main evaluation reported in Table 4 so as to achieve a unified corpus with culture-news domains.

Comparing results from the above 4 settings, we have two major observations: First, embedding models struggle with placing relevant documents from non-query languages on top of non-relevant documents from query languages: Moving from setting 1 to 2, i.e., monolingual-health to multilingual-health, scores of models are at least cut by half if not smaller, and it is not better when using English queries.

Second, embedding models are overall robust to additional non-relevant documents from other languages or domains. Moving from 1 to 4 (corpus includes more non-relevant documents from other languages and domains), while some embeddings are heavily impacted (e.g., multilingual-e5-large), the scale is smaller than when introducing relevant documents from other languages as mentioned above. Moreover, some embedding models are barely affected by the "noise" document — multilingual-e5-large-inst. maintains the same effectiveness overall on both English and African languages (i.e., 0.629 v.s. 0.614 on English, 0.424 v.s. 0.421 on average on African languages). The same observation is made moving from 2 to 3 (a multilingual corpus includes more non-relevant documents from other domains), where the overall scores are not impacted.

p15-01.png

Table 7: Detailed distribution of annotated examples in the AfrIFact dataset across languages, domains, and verification labels. The table reports the number of instances labeled as SUPPORTS, REFUTES, and NOT_ENOUGH_INFORMATION (Not Enough Information) for each language in the AfrIFact-Health and AfrIFact-Culture-News domains.

p15-02.png

Table 8: Inter-Annotator Agreement Metrics by Language and Category for AfrIFact-Culture-News, showing substantial to great agreement score.

## D Evidence Extraction Detailed Metrics

Table 13 shows recall@3 alternative metric scores for evidence retrieval from a single document.

p16-01.png

Table 9: Languages represented in AfrIFact dataset. The table reports the language family and branch, geographic region, countries where the language is widely spoken, and the approximate number of speakers.

p16-02.png

Table 10: Summary of annotator teams involved in the creation of the AfriFact dataset. For each language, we report the country context, gender of the language coordinator (LC), gender distribution of the three annotators, a summary of annotator qualifications, and whether annotators reside in the corresponding language region.

## E Fact Classification Detailed Scores

In Table 15, we observe that providing labeled evidence does not consistently improve fact-checking accuracy. Many models collapse to near-random performance in the zero-shot setting, indicating difficulty in understanding the task without demonstrations. Few-shot examples often yield dramatic improvements of up to 43 points for models such as AfriqueQwen-14B. Increasing model size generally improves performance, but gains plateau beyond mid-scale models. English consistently achieves higher scores than African languages, highlighting a persistent multilingual performance gap. Languages such as Wolof, Twi, and Yoruba show lower scores across most models, while GPT-5.2 demonstrates substantially higher performance across all evaluation settings.

## F Translation Verification Tasks

In AfrIFact-Health, all claim generation, evidence extraction, and labeling are performed in English. This design choice offers three main advantages. First, it ensures that new annotators can more easily understand and perform the task. Second, given the availability of sentence-level translations in AfriDocMT, evidence spans annotated in English can be directly translated into other languages, significantly reducing the human effort required to transfer evidence across languages and helping us cover the healthcare domain, which lacks sufficient native resources. Figure 7 shows translation qualities and modifications and corrections made by translators.

## G Setup and Reproducibility

## G.1 Evaluation

We conducted all evaluations using EleutherAI's open-source Language Model Evaluation Harness (lm-eval) (Gao et al., 2024). The framework supports multiple evaluation strategies, including log-likelihood, with experiments configured and managed via configuration files. For open-source models, we employed log-likelihood and generation-based evaluation for multiple-choice tasks as shown in (Adelani et al., 2025). In multiple-choice, each candidate option is appended to the corresponding question prompt, after which the log-likelihood is computed. Model accuracy is then reported based on the option with the highest log-likelihood score. For the GPT-5.2 model, we created the same prompts and used batched API generation to reduce costs by selecting only the best prompt. Evaluation costs are close to 400 USD for GPT models across all variants. All experiments use temperature=0, top_p=1.

Figure 5: Why is evidence not helping improve accuracy? Evidence introduces a conservative shift in model predictions: in Health, it reduces hallucinated SUPPORTS but increases NOT_ENOUGH_INFORMATION predictions, while in Culture, it significantly improves NEI detection by reducing false SUPPORTS classifications. In the Health domain NOT_ENOUGH_INFORMATION and SUPPORTS improve while in the culture domain, the model tends to be good at identifying NOT_ENOUGH_INFORMATION when evidence is provided. In both domains, the model confusion between SUPPORTS and REFUTES improves with evidence provided.

p17-01.png

Figure 6: Distribution of COMET scores for claim and document translations across African languages. The upper grid shows histograms of COMET scores for claim translations across ten languages, while the lower grid presents score distributions for document translations in five languages (Igbo, Oromo, Shona, Twi, and Wolof). This fixed or false alarm percentages items that has below 0.6 COMET scores colored red and addressed by annotators.

p17-02.png

p18-01.png

Table 11: AfrIFact-Health nDCG@10 scores when retrieving queries from different corpus and evaluated on corresponding qrels.

Figure 7: Distribution of COMET scores for document translations across African languages. This fixed or false alarm percentages items that has below 0.6 COMET scores colored red and addressed by annotators.

p18-02.png

## G.2 Finetuning

To fine-tune LLLMs, we leveraged LLaMA-Factory (Zheng et al., 2024b), an open-source framework that supports efficient fine-tuning through parameter-efficient methods and scalable training pipelines. We performed LoRA-based supervised fine-tuning on our dataset using one H100 GPU. Our Training split was converted to the Alpaca instruction format and will be shared as part of our released resources. Training was conducted for three epochs using a LoRA rank of 8 and an effective batch size of 8 via gradient accumulation. For the QLoRA trainings we did, we kept the same hyper parameters with LORA and modified it to have 8 and 4-bit bits and bytes quantization. For full finetuning, we leveraged LLaMA-Factory, configurations with the same 3 epochs across 4 H100 GPUs. Detailed training configuration will be released in our GitHub training code examples. A systematic exploration and optimization of hyper parameters, including LoRA configuration and training dynamics, is left for future work.

p19-01.png

Table 12: AfrIFact-Health nDCG@10 scores when retrieving queries from different corpora and evaluated on corresponding qrels. Table 11 reports results per-language.

## H Without Evidence and With Evidence Prompt Examples

We worked on prompts that focus on docment + claim for without evidence and document + evidence + claim for with evidence span. Given the log-likelihood eval we used for open models, we make the claim and evidence closer together.

p19-patch02.png

p19-patch01.png

p19-02.png

p20-01.png

p20-05.png

p21-patch03.png

Table 13: AfrIFact Recall@3 Evidence Extraction Scores.

p20-02.png

Table 14: AfrIFact-Health 0-shot/3-shot Accuracy Scores. The best open source models are Bold, and the best overall models are grayed.

p20-03.png

Table 15: AfrIFact-Culture-News 0-shot/3-shot Accuracy Scores. The best open source models are Bold, and the best overall models are grayed.

p20-04.png

p21-01.png

Table 16: Zero-shot fact-checking accuracy prompt sensetivity scores for selected models for with and without evidence experiments across African languages in AfrIFact-Culture-Newsand AfrIFact-Health. Values are reported as mean ± standard deviation.

p21-patch02.png

p21-patch01.png

p22-02.png

p22-01.png

Figure 8: Example interface of the customized tool used for claim generation, showing an Amharic example.

## I Annotation Tool Examples

Figures 8 and 9 show screenshots of tools used for claim generation and claim labeling tasks.

p22-03.png

Figure 9: Example of the customized annotation interface used for labeling claims in the claim labeling, showing an English example.

## J Annotation Guide

Due to multiple tasks and multiple platforms used in our task, we leveraged several guides, including video, textual, and similar practices on how to perform the tasks, followed by tests and back-and-forth with language coordinators to verify the validity of the tasks.

## AfriFact Annotation Guidelines

## Task 1: Claim Generation

Claim Definition: A claim is a single sentence expressing information about one target entity.

## Requirements

Must reference the main entity directly (no pronouns).

Avoid vague expressions (e.g., "may be", "it is reported").

Claims must be derivable from the source sentence and dictionary.

Include temporal context when facts may change.

## Evidence Labels

SUPPORTED: Evidence agrees with the claim.

REFUTED: Evidence contradicts the claim.

NOT ENOUGH INFO: Evidence insufficient to determine truth.

## Task 2: Claim Labeling

Objective: Label claims and select the minimal evidence needed.

## Procedure

1. Read the claim and candidate evidence sentences.

2. Determine if evidence supports or refutes the claim.

3. Combine multiple sentences if needed.

4. If no sufficient evidence exists, label NOT ENOUGH INFO.

## Rule of Thumb

If only the selected evidence is given, can the claim be verified as true or false? If not, label NOT ENOUGH INFO.

## Edge Case Rules

Avoid ambiguous claims (e.g., many, several, popular).

Distinguish between actors and fictional characters.

Filmographies and lists are not exhaustive evidence.

Be time-aware when verifying roles or titles.

## Skipping Rules

Claim cannot be verified from Wikipedia.

Claim is vague or personal.

Claim contains major grammatical errors.
