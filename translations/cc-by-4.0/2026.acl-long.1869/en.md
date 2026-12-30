> Source text of "Afri-MCQA: Multimodal Cultural Question Answering for African Languages" by Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio, https://aclanthology.org/2026.acl-long.1869/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Afri-MCQA: Multimodal Cultural Question Answering for African Languages

Atnafu Lambebo Tonja, Srija Anand, Emilio Villa-Cueva, Israel Abebe Azime, Jesujoba Oluwadara Alabi, Muhidin A. Mohamed, Debela Desalegn Yadeta, Negasi Haile Abadi, Abigail Oppong, Nnaemeka Casmir Obiefuna, Idris Abdulmumin, Naome A Etori, Eric Peter Wairagala, Kanda Patrick Tshinu, Imanigirimbabazi Emmanuel, Gabofetswe Malema, Alham Fikri Aji, David Ifeoluwa Adelani, Thamar Solorio

**Affiliations**  
Atnafu Lambebo Tonja1,∗,†, Srija Anand2,∗,†, Emilio Villa-Cueva3,*, Israel Abebe Azime4,  
Jesujoba O. Alabi4, Muhidin A. Mohamed5, Debela Desalegn Yadeta6, Negasi Haile Abadi7,  
Abigail Oppong8, Nnaemeka Casmir Obiefuna9, Idris Abdulmumin10, Naome A. Etori11,  
Eric Peter Wairagala12, Kanda Patrick Tshinu13, Imanigirimbabazi Emmanuel14,  
Gabofetswe Malema15, Alham Fikri Aji3, David Ifeoluwa Adelani16, Thamar Solorio3  
1UCL, 2AI4Bharat, Indian Institute of Technology, Madras,3 MBZUAI, 4Saarland University, 5Aston University,  
6Addis Ababa University, 7Lesan AI, 8Independent, 9Friedrich-Alexander University, 10University of Pretoria,  
11University of Minneosta -Twin Cities, 12Lelapa AI,13Tshwane University of Technology,  
14Digital Umuganda, 15University of Botswana, 16Mila, McGill University & Canada CIFAR AI Chair

## Abstract

Africa is home to over one-third of the world's languages, yet remains underrepresented in AI research. We introduce Afri-MCQA, the first Multilingual Cultural Question-Answering benchmark covering 7.5k Q&A pairs across 15 African languages from 12 countries. The benchmark offers parallel English-African language Q&A pairs across text and speech modalities and was entirely created by native speakers. Benchmarking large language models (LLMs) on Afri-MCQA shows that open-weight models show poor performance across evaluated cultures, with near-zero accuracy on open-ended VQA when queried using native language or speech. To evaluate linguistic competence, we include control experiments meant to assess this specific aspect separate from cultural knowledge, and we observe significant performance gaps between native languages and English for both text and speech. These findings underscore the need for speech-first approaches, culturally grounded pretraining, and cross-lingual cultural transfer. We will release Afri-MCQA to support more inclusive multimodal AI development.

## 1 Introduction

Africa is one of the most culturally diverse and rapidly growing regions in the world. It is home to more than one-third of the world's languages (Hammarström, 2018) and a population exceeding 1.3 billion, projected to surpass 2.5 billion by 2050 (Simane et al., 2025). African languages have linguistic features that are very different from many high-resource languages represented in LLMs, including rich morphology, use of noun classes, tonality, and serial verb constructions, among others (Nurse and Philippson, 2006; Adebara and Abdul-Mageed, 2022). Additionally, many African languages are primarily spoken, with literacy often occurring in a colonial or foreign language. This makes speech-based applications such as Multimodal large language models (MLLMs) particularly relevant for enabling access to technology.

p01-01.png

Figure 1: Examples of Afri-MCQA datapoints, containing parallel text and speech QA pairs grounded in culturally relevant images across English and native African languages.

MLLMs perform well on tasks that require reasoning over visual, spoken, and textual inputs to follow user instructions (Liu et al., 2021a; Kamath et al., 2025; Abdin et al., 2024). However, these systems are developed primarily for high-resource, mostly Western-centric, or as Mihalcea et al. (2025) put it, they have a 'WEIRD' coverage. As a result, their knowledge and reasoning abilities tend to favor the languages and cultures represented in their training data (Mihalcea et al., 2025).

Although most evaluation datasets for low-resource languages are translated (NLLB Team, 2022; Adelani et al., 2024, 2025; Azime et al., 2024; Alabi et al., 2025), researchers have recently made promising progress in creating culturally relevant benchmarks for African languages across various NLP tasks (Adelani et al., 2023; Azime et al., 2025; Muhammad et al., 2025; Yu et al., 2025; Tonja et al., 2024b,a). However, these evaluations are designed for text-only tasks. In the language-vision space, recent benchmarks assess global cultural knowledge through question answering (Romero et al., 2024; Vayani et al., 2025a; Winata et al., 2025), yet their coverage of African languages and contexts remains limited.

Africa's rich cultural diversity demands AI systems that can effectively serve its communities. A critical step toward this goal is evaluating how well current MLLMs understand and reason about African cultural knowledge in multimodal settings. To enable this, we introduce Afri-MCQA, the first multilingual cultural VQA dataset supporting text and speech modalities (as shown in Figure 1). The dataset consists of ≈ 7.5k Q&A pairs (in English and native languages) across 15 African languages from 12 countries. Our data collection involves native speakers as annotators, who reside in the countries where their respective languages are spoken. Each language covers ≈ 500 image-grounded Q&A samples, with both text and spoken audio in the native language and English. We evaluate multiple MLLMs across various setups to answer the following research questions:

RQ1: How well do MLLMs understand African cultural contexts in visually-grounded QA?

RQ2: How does input modality (text vs. speech) affect performance?

RQ3: How does query language (native vs. English) affect performance, and do differences reflect language understanding or cultural knowledge gaps?

RQ4: How does task format (Multiple-Choice vs. Open QA) affect accuracy?

Our contributions are: (1) We introduce Afri-MCQA, the first large-scale multilingual visual cultural QA benchmark for 15 African languages across 12 countries, with parallel text and speech QA created by native speakers. (2) We demonstrate that text-based multilingual ability does not transfer to speech understanding, emphasizing the need for more African language representation in multimodal training. (3) We release Afri-MCQA to advance multimodal research for Africa's diverse languages and cultures.

## 2 Related work

With the growing popularity of LLMs and MLLMs, cultural and multilingual multimodal evaluation has received greater attention. For instance, Liu et al. (2021b) tested models on verifying statements about pairs of culturally related images, but this was framed merely as a binary classification task. CVQA (Romero et al., 2024) and CulturalVQA (Nayak et al., 2024) explicitly target cultural knowledge through human-written questions, yet they are limited to a small set of languages per continent. ALM-bench (Vayani et al., 2025a) expands the language coverage, but relies heavily on LLM-generated questions and web-sourced images. Additionally, a common limitation across these benchmarks is that they query models only through text, overlooking the importance of speech, an important modality for communities where language is mostly spoken.

Previous work on African languages has focused mainly on text-based benchmarks. While some multilingual resources, such as GlobalMMLU (Singh et al., 2024), include a small subset of African languages, other region-specific benchmarks provide broader coverage. Examples of these include MasakhaNEWS (Adelani et al., 2023) that evaluates text classification, AfriQA (Ogundepo et al., 2023) for cross-lingual question answering, or larger suites such as AfroBench (Ojo et al., 2025) and IrokoBench (Adelani et al., 2025) that cover multiple text tasks. Across these efforts, a consistent finding is that models perform poorly on African languages, with open-weight models showing a significant gap to proprietary systems.

Despite this progress, all of these evaluations remain text-only, while visual knowledge and multimodal reasoning for African contexts are still largely untested. Existing multi-region multimodal datasets (Romero et al., 2024; Vayani et al., 2025b) include only a few African languages and do not adequately capture the region's diversity. Afri-MCQA addresses these gaps with three key contributions: (1) broader coverage with 15 languages across 12 countries, (2) inclusion of speech modality with parallel native and African-accented English audio, and (3) diagnostic control experiments that separate linguistic competence from cultural knowledge limitations.

## 3 Dataset

To create Afri-MCQA, we selected 15 widely spoken languages in sub-Saharan Africa (by number of speakers, according to Ethnologue) across 12 countries, representing an aggregate speaker population of approximately 392.6 million (see Table 2). We hired native language speakers as annotators through Upwork. The selection criteria were based on (i) fluency in English, (ii) prior annotation or data collection experience, (iii) high project completion rate on Upwork, and (iv) residence in a country where the target language is spoken. After the selection process, we divided the annotation into two phases designed to ensure quality.

p03-01.png

Table 1: Data statistics for Afri-MCQA compared to existing VQA datasets that include African languages.

## 3.1 Dataset collection

Guideline and Platform Preparation We followed the annotation guidelines of Romero et al. (2024), including image categories, question templates, and distractors, and extended them to include audio recording instructions (for both native language and English) and added a two-step review and verification process. Full annotation guidelines are provided in Appendix J.

Training and Screening Phase The first phase consisted of a small-scale pilot designed to train and screen annotators. We provided detailed guidelines and training to ensure annotators understood the task criteria and quality standards. After training, each annotator submitted 50 QA samples. We reviewed these submissions to verify alignment with the guidelines. Based on this review, we provided detailed feedback and, when necessary, scheduled follow-up meetings to clarify issues. Only annotators whose submissions met our quality criteria and successfully incorporated feedback were selected for the next phase. Approved samples from this screening phase were included in the final dataset.

Main Annotation Phase In this phase, the remaining 450 items per language were collected by annotators selected in the first phase. To ensure quality across the large volume of submissions, we involved language coordinators, experienced native speakers with strong linguistic and cultural knowledge for each language. Coordinators reviewed all submissions for linguistic accuracy, cultural appropriateness, adherence to guidelines, and audio quality. Review guidelines are provided in Appendix O. When issues arose, coordinators discussed them directly with annotators to resolve them. Unresolved disagreements were then raised with the project team for a final decision. Language coordinators are co-authors of this paper and played a major role in the quality assurance process. After their approval, the project team conducted a final review to ensure overall data quality.

## 3.2 Dataset Composition

Each data point in Afri-MCQA includes an image and a set of carefully constructed multiple-choice questions in both text and speech modalities, both in English and the native language. Below, we describe each of these components.

Image / Category Selection To build the image set for Afri-MCQA, we encouraged annotators to contribute their own images whenever possible. When self-sourcing was not feasible, we permitted the use of open-license images from websites we provided (see Appendix J for list of websites). All collected images were categorized into the 10 classes defined by Romero et al. (2024). Figure 2 shows the distributions of images per category (See Appendix A for category distributions across languages).

p03-02.png

Figure 2: Image categories in our dataset and their distributions.

Question & Answer Generation For each image, annotators wrote up to 3 multiple-choice QA triplets (question + 1 correct answer + 3 distractors) in both their native language and English. To ensure the benchmark remains challenging, we instructed annotators to design complex questions that require reasoning to answer correctly (See annotation guidelines in Appendix J).

p04-01.png

Table 2: Overview of languages in Afri-MCQA. #spk = estimated L1 & L2 speakers, #eng (h) = hours of accented English audio, #nat (h) = hours of native language audio. – indicates English audio not collected for that language.

To assess question clarity and unambiguity, we recruited one independent native speaker who was not involved in the creation of the original dataset and conducted a small-scale validation study in five languages (Amharic, Oromo, Tigrinya, Somali, and Luganda). For each language, we randomly sampled 20 questions and provided an image-question pair without the correct answer to validators, and asked them to provide their own answers to the questions given the image. Then we compared their responses using a binary match against the gold-standard answers (match = 1, no match = 0). Across all languages, the validators' answers matched our gold-standard answers, confirming that the questions are clear, unambiguous, and well-formed.

Audio Recording To investigate spoken language understanding capabilities, we instructed annotators to record audio for each question and its corresponding answers, reading them clearly in both the native language and English. Therefore, Afri-MCQA includes audio recordings for both questions and answers in native language and African-accented English.

## 4 Experimental setup

Our experimental design is organized to address each research question as follows:

Models: To assess how well current MLLMs understand African cultural contexts (RQ1), we selected models based on two criteria: a) support for both image and audio input, enabling multimodal evaluation, and (b) availability of different model sizes within each family to assess scaling effects. From open-weight MLLMs, we selected Qwen 2.5-Omni (3B &7B) (Jin Xu, 2025) and Gemma-3n-(2B & 4B)-it (Kamath et al., 2025). For text-only baselines, we include Gemma3 (12B & 27B)-it (Kamath et al., 2025). For comparison with closed-source models, we include Gemini-2.5 Pro (Comanici et al., 2025), which supports audio, text, and vision inputs.

Query Modality: To explore how input modality affects performance (RQ2), we evaluate models using both text and audio modalities. For text evaluation, models receive the written version of the question. For audio evaluation, we use native speaker recordings of the same questions and options, allowing us to assess how well current MLLMs handle spoken language inputs both in African languages and accented English. This comparison shows whether model performance generalizes from text to speech. Since we evaluate VQA, all settings include the image related to the question.

Query Languages: To explore how query languages affect models' performance and whether gaps reflect linguistic or cultural limitations (RQ3), each question is presented in native language and English. This setup allows us to compare model behavior between English and native languages.

Task Format: To understand how task format affects model performance (RQ4), we evaluate models on both Multiple-Choice VQA (MC-VQA) and Open-ended VQA. MC-VQA provides answer options, while Open-ended VQA requires answer generation. Comparing these formats shows whether strong MC-VQA performance reflects actual cultural understanding or simply selecting from provided options. For each task format, we use the same prompt templates across models and languages.

Prompt: We evaluated all settings and models using a Location-aware prompt (adding location/country as a context). We chose this setting as it performed better than image-only prompts (without providing context). We provide results for Image-only prompts and language-wise results in Appendix C, and the prompts used are in Appendix B.

## 5 Evaluation

This section describes our two evaluation setups and the metrics used in this study.

## 5.1 Cultural VQA Evaluation

We evaluate models on visually-grounded cultural QA using Afri-MCQA in both modalities. For all tasks, models are provided with an image and must use visual information to answer the question.

Text-based VQA: For the text modality, we use two evaluation formats: (1) MC-VQA: Models are given an image, a text question, and four answer options. They must select the correct option by reasoning over the image and question. (2) Open-ended VQA: Models receive an image and a text question without answer options, and are required to generate the correct answer. This tests their ability to retrieve and reason about cultural knowledge without potential hints in the answer set.

Audio-based VQA: Similarly, we evaluate audio modality using two formats: (1) Audio MC-VQA: Same setting as MC-VQA described above, but models are queried through African-accented English and native language speech. (2) Audio open-ended VQA: Given an image and the question in speech format without answer options and models required to generate the correct answer in text.

## 5.2 Control Experiments

While it is technically challenging to determine whether prediction failures on Afri-MCQA arise from limitations in language understanding or gaps in cultural knowledge, we conduct control experiments on easy tasks that primarily require language understanding in either text or speech form. These evaluations provide evidence to understand the extent to which language-understanding limitations may contribute to the observed failures.

Text-based experiments: To probe text understanding, we evaluate on two benchmarks: (1) AfriXNLI (Adelani et al., 2025): natural language inference, and (2) AfriMMLU (Adelani et al., 2025): general knowledge QA. By analyzing performance on these text-only tasks and comparing it with results on Afri-MCQA, we obtain an approximate measure of the models' baseline linguistic competence on the studied languages.

Audio-based experiments: To probe audio understanding, we conduct two tasks: (1) ASR: transcribing spoken African language audio to text, assessing whether models can accurately capture spoken content as a prerequisite for answering questions. (2) Language Identification (LID): identifying which of the 15 languages is spoken, testing the model's ability to recognize spoken languages. These tasks reveal whether poor audio VQA results from speech-processing failures or cultural reasoning limitations.

## 5.3 Evaluation metrics

We evaluate models in a zero-shot setting using automatic metrics across all tasks, with additional human evaluation for open-ended VQA (text).

Automatic Evaluation: We report accuracy scores for MC-VQA and classification tasks, and use GPT-4o-mini (Hurst et al., 2024) as a judge for Open-ended VQA. For Open-ended QA, we additionally compute chrF++ (Popović, 2015) scores and present them in Appendix C. We report Word Error Rate (WER) for ASR.

Human Evaluation: We evaluate 50 randomly sampled questions per language on the best-performing model per family. Bilingual native speakers rated whether model outputs matched the gold answer or were valid alternatives.

## 6 Results

In this Section, we present results organized by evaluation type, beginning with cultural VQA performance across MC-VQA and Open-ended VQA tasks, followed by control experiments.

## 6.1 Cultural VQA Results

We show evaluations on MC-VQA and Open-ended VQA tasks, comparing performance across text and audio modalities in both English and native languages.

## 6.1.1 Text-based QA

Figure 3 depicts MC-VQA average accuracy (3(a)) and LLM-as-a-judge scores (3(b)) for open-ended QA in both English and native African languages using location-aware prompts. In figure 5, we report language-wise accuracy for text-based VQA on both English and African-language questions.

Open-weight models consistently perform better when the question is in English compared to native languages across both tasks. We also observe a significant performance gap between MC-VQA and Open-ended QA, where all models, including Gemini-2.5 Pro, show major drops when tasked with answering in an open-ended setting, even in English. This suggests that generating culturally grounded responses is more challenging than selecting from predefined options, particularly for native-language queries, where performance degrades significantly compared to English queries.

We also observe that increasing the model size of open-weight models does not necessarily translate into improved performance in low-resource languages. Larger variants show limited or no improvement over smaller counterparts in native language QA, indicating that model scaling alone is insufficient to address low-resource challenges. Notably, some smaller models achieve near-zero accuracy for native languages for Open-ended QA. In contrast, Gemini-2.5-Pro outperforms all open-weight models across both tasks while maintaining comparable performance between English and native languages, highlighting the current gap between proprietary and open-weight models.

Human evaluations on Open-Ended VQA (in Figure 6), conducted on a random subset of 50 samples across seven languages, are consistent with the trends observed in LLM-as-a-Judge evaluations, with Gemini-2.5 Pro performs the best when queried in native languages compared to English. In Table 3, we report inter-rater agreement (Krippendorff, 2011) between LLM-as-a-Judge and human evaluation on a random subset of 50 samples across seven languages for four models. As shown in Table 3, LLM-as-a-Judge shows strong inter-rater agreement with human evaluation on a small subset of data in both setups, demonstrating its reliability for open-ended generation in low-resource languages. We added per-language scores in Appendix D.

p06-01.png

Table 3: Average per-model inter-rater agreement (LLM-as-a-Judge vs Human evaluator) for English and Native on a random subset of 50 samples.

## 6.1.2 Audio-based QA

Figure 4 shows MC-VQA accuracy (4(a)) and LLM-as-a-judge scores for Open-ended QA (4(b)) on audio inputs in both English and native African languages. Similar to text-based evaluation, open-weight models achieve higher performance when queried in English compared to native languages across both tasks. For open-weight models, audio modality is significantly more difficult than text modality, with notable performance degradation across both tasks. Gemini-2.5-Pro, however, demonstrates robust multimodal capabilities, with consistent performance across modalities. The performance drop from MC-VQA to Open-ended QA is also noticeable in the audio modality, with nearly zero accuracy in spoken native languages. These results align with our LID and ASR analyses (Section 6.2.2). Open-weight models demonstrate poor LID capabilities, especially the Qwen variants, which exhibit near-random accuracy and significantly compromised native ASR performance compared to English. These failures also affect performance models in downstream tasks, such as Open-ended VQA. Similar to text evaluations, we find that scaling up model size shows little improvement in native language understanding.

## 6.2 Results for Control Experiments

We present results from control experiments on established benchmarks alongside our cultural QA task, aiming to probe the linguistic competence of the tested models and to provide pointers on why models fail on Afri-MCQA.

## 6.2.1 Text-based Experiments

In Table 4, we report the performance of the models on the control-experiment benchmarks in addition to Afri-MCQA. All models showed performance degradation from English to native languages across all benchmarks. Gemini-2.5-Pro maintains the smallest gaps, particularly on Afri-MCQA, where the drop is minimal. Open-weight models show a big drop, with Qwen variants showing the most severe gaps on AfriXNLI and AfriMMLU.

p07-01.png

Figure 3: Performance comparison of models on text-based question answering tasks: (a) Text MC-VQA (Multiple Choice) and (b) Text Open-ended QA in English and Native languages.

p07-02.png

Figure 4: Performance comparison of models on audio-based question answering tasks: (a) Audio MC-VQA (Multiple Choice) and (b) Audio Open-ended VQA in English and Native languages.

p07-03.png

Figure 5: Language-wise accuracy of seven multimodal LLMs on the text-based VQA task, evaluated separately on English and native African language questions.

p08-01.png

Figure 6: Human Evaluation for Text Open-ended VQA. Accuracy across best-performing models for English and Native. We observed that, while most models perform best in the English setting, Gemini-2.5 Pro seems to perform better in the Native language.

When comparing AfriMMLU with Afri-MCQA, open-weight models show considerably higher AfriMMLU scores in English than Afri-MCQA scores, suggesting that while models possess general factual knowledge, they lack Africa-specific cultural understanding. Gemini-2.5-Pro shows a smaller gap between these benchmarks, indicating it has acquired more African cultural knowledge during training. AfriXNLI exposes the most severe cross-lingual gaps, particularly for Qwen models, suggesting that linguistic reasoning tasks are more sensitive to the availability of language resources than factual retrieval tasks.

We additionally compute Spearman rank correlations between Afri-MCQA and our text control datasets (see Appendix E). We observe strong and statistically significant correlations between AfriXNLI and AfriMMLU performance for several models. In contrast, correlations between Afri-MCQA and AfriXNLI or AfriMMLU are generally weaker and not statistically significant. Hence, while limitations in language understanding may play a large role in explaining why models fail in Afri-MCQA, other factors related to African cultural and visual knowledge may be important as well.

## 6.2.2 Audio-based Experiments

Figure 7 shows three evaluations on native African language audio. LID: Gemini-2.5-Pro achieves near-perfect LID accuracy, while Gemma variants show moderate performance. Qwen models perform at near random levels, indicating minimal exposure to African language audio during pretraining. ASR Performance: WER shows a similar pattern. Gemini-2.5-Pro maintains reasonable native ASR, whereas Gemma models exhibit substantial degradation. Qwen models produce high error rates, indicating hallucinations rather than meaningful transcription. This aligns with observed results for open-ended VQA (Audio). Gemini-2.5-Pro achieves moderate accuracy, whereas open-weight models score near zero. In light of these results, it is likely that models fail on open-ended VQA (Audio) because they cannot properly identify or transcribe the tested spoken languages.

p08-02.png

Table 4: Text-based performance (%). Eng = English accuracy, Nat = Native accuracy, ∆ = English − Native gap (negative = drop).

Hence, poor Open-ended VQA (Audio) results come from errors at each step: (1) Open models often fail at identifying African languages, reflecting fundamental gaps in audio representation, (2) they show high ASR errors, suggesting that most spoken content is not perceived adequately for understanding and answering a question (3) these errors can carry over to open-ended VQA when models receive wrong transcriptions, as they cannot answer correctly even if they know the cultural content. These findings demonstrate that foundational speech processing capabilities are prerequisites for meaningful evaluation of cultural reasoning in African languages.

## 7 Discussion

We now organize our findings to address each research question, summarizing key patterns observed across models, modalities, and languages.

RQ1: How well do MLLMs understand African cultural contexts in visually-grounded QA? MLLMs show limited understanding of African cultural contexts. As shown in Figures 3 and 4, even the best performing model (Gemini-2.5-Pro) achieves only 78% on MC-VQA and 38% on Open-VQA (text-based, English). Smaller models (Gemma3, Qwen2.5) perform substantially worse, ranging from 50–59% on MC-VQA and 9–24% on Open-VQA, indicating significant room for improvement.

p09-01.png

Figure 7: Audio probing results on native African languages: (a) LID (↑ higher is better), (b) ASR (↓ lower is better), and (c) Open-ended VQA (↑ higher is better). (+) means WER is more than 100%.

RQ2: How does input modality (text vs. speech) affect performance? Performance degrades when switching from text to speech input, particularly for smaller models. As shown in Figures 3 and 4, on MC-VQA, Qwen models drop by approximately 1–2% while Gemma models show mixed results. The gap is more visible in Open-VQA, where audio-based native language queries yield near-zero accuracy (2–5%) for smaller models. Control experiments for audio show that this comes from poor language identification (2–4% for Qwen) and high ASR word error rates (85–100%+ for non-Gemini models).

RQ3: How does query language (native vs. English) affect performance, and do differences reflect language understanding or cultural knowledge gaps? English queries consistently outperform native language queries across all models and settings. As shown in Figure 3, the gap ranges from 2% (Gemini-2.5-Pro on MC-VQA) to 19% (Qwen on MC-VQA). Control experiments on AfriXNLI and AfriMMLU (Table 4) show that language understanding gaps (∆ = 13–47%) are substantially larger than cultural knowledge gaps (∆ = 2–19% on Afri-MCQA), suggesting language understanding is the dominant limitation. However, models also struggle with cultural QA in English, indicating that both linguistic and cultural limitations contribute to poor performance.

RQ4: How does task format (Multiple-Choice vs. Open QA) affect accuracy? As shown in Figures 3 and 4, models perform significantly better on MC-VQA than Open-VQA. Gemini-2.5-Pro achieves 78% on MC-VQA vs. 38% on Open-VQA (a 40% gap). Smaller models show even larger relative drops, with some scoring less than 10% on Open-VQA. This performance gap suggests that MC-VQA benefits from simplified answer selection, while Open-VQA exposes true limitations. Models struggle to generate culturally grounded responses even in English, with performance degrading further for native languages.

## 8 Conclusion

We introduced Afri-MCQA, the first large-scale multilingual and multimodal benchmark for African cultural visual QA, covering 15 languages across 12 countries with over 7.5k Q&A pairs in text and speech modalities. Our evaluation shows: 1) MLLMs struggle significantly with African cultural knowledge, 2) speech processing presents a critical bottleneck, and 3) gaps persist across languages and task formats.

These findings motivate several research directions: (1) speech-first approaches: Many African languages are primarily oral, yet current open-weight models lack basic LID and ASR capabilities for these languages; (2) culturally-grounded pretraining: The gap between AfriMMLU and Afri-MCQA performance suggests language data alone is insufficient; models need explicit exposure to African cultural content; and (3) cross-lingual cultural transfer: Models may "know" cultural facts in English but cannot access them through native language queries, motivating research into cross-lingual knowledge retrieval.

We release Afri-MCQA to provide both a benchmark and a foundation for building more inclusive, culturally aware multimodal systems that better represent African languages and cultures.

## 9 Limitations

We believe Afri-MCQA represents an important step toward more inclusive evaluation by foregrounding African languages and cultural contexts that have long been overlooked in existing benchmarks. Although the dataset spans 15 languages across 12 countries, Africa is home to thousands of languages and cultural groups, many of which remain unrepresented. Furthermore, while our question categories aim to reflect culturally grounded knowledge, culture itself is fluid, subjective, and deeply contextual. Our formulation inevitably abstracts away from finer-grained variations such as regional, generational, or community-LLM involvement t shape cultural understanding. As with most human-curated datasets, potential biases in data collection remain. Annotators' backgrounds and interpretations of "cultural relevance" may influence the formulation of questions or the selection of images. Additionally, due to computational and financial constraints, we evaluate only a limited set of open- and closed-source models, so the reported performance gaps may not fully capture the broader landscape. Regarding the use of an LLM-as-a-judge for low-resource languages: we did not use GPT-4o-mini to generate questions, assess cultural validity, or provide subjective scoring. Instead, it was used strictly to verify semantic equivalence between a model's prediction and a gold reference answer. This is a constrained matching task, not an open-ended evaluation, and therefore the risk of introducing bias is narrow. Moreover, we supplemented LLM-as-a-judge accuracy with chrF++ scores and human evaluation on a subset of the data. The consistency across these measures suggests that the reported trends are not artifacts of LLM-based scoring. Finally, Afri-MCQA is, who are native speakers,hout the involvement of LLMs and with minimal reliance on web-sourced images. Because this process is inherently time-consuming, the dataset is of moderate size and intended as an evaluation benchmark rather than a pretraining or fine-tuning resource, as its moderate size would likely cause overfitting.

## 10 Ethical Considerations

Our work involves the collection of culturally grounded questionanswer pairs in 15 African languages, annotated, spoken and reviewed by native speakers. All annotators participated voluntarily and were compensated fairly for their work in accordance with local wage standards on the Upwork platform. Before beginning annotation, contributors were informed about the goals of the project, the intended use of the dataset for research and evaluation purposes, and their right to withdraw from participation at any stage.

We took several steps to ensure cultural sensitivity and respect throughout the data creation process. Question formulation guidelines were designed to avoid harmful stereotypes, offensive content, or culturally inappropriate framing. All annotations were reviewed by language coordinators who are themselves native speakers to check for accuracy, contextual appropriateness, and respectful representation. Despite these efforts, we acknowledge that culture is deeply complex and subjective, and that our dataset may still reflect certain biases or oversimplifications.

## Notes

* Equal contribution

† Work done while the authors were at MBZUAI

1 https://huggingface.co/datasets/Atnafu/Afri-MCQA

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.upwork.com/

4 This study received approval from the Institutional Review Board (IRB) at MBZUAI prior to data collection.

## References

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, Jesujoba Alabi, Atnafu Lambebo Tonja, Christine Mwase, Odunayo Ogundepo, Bonaventure F. P. Dossou, Akintunde Oladipo, Doreen Nixdorf, Chris Chinenye Emezue, Sana Al-azzawi, Blessing Sibanda, Davis David, Lolwethu Ndolela, Jonathan Mukiibi, Tunde Ajayi, Tatiana Moteu, Brian Odhiambo, and 46 others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 144–159, Nusa Dua, Bali. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Yonas Chanie, Bontu Fufa Balcha, Negasi Haile Abadi, Henok Biadglign Ademtew, Mulubrhan Abebe Nerea, Debela Desalegn Yadeta, Derartu Dagne Geremew, Assefa Atsbiha Tesfu, Philipp Slusallek, Thamar Solorio, and Dietrich Klakow. 2025. ProverbEval: Exploring LLM evaluation challenges for low-resource language understanding. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 6250–6266, Albuquerque, New Mexico. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432–444, Miami, Florida, USA. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Harald Hammarström. 2018. A survey of african languages.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Jinzheng He Hangrui Hu Ting He Shuai Bai Keqin Chen Jialin Wang Yang Fan Kai Dang Bin Zhang Xiong Wang Yunfei Chu Junyang Lin Jin Xu, Zhifang Guo. 2025. Qwen2.5-omni technical report. arXiv preprint arXiv:2503.20215.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, Gaël Liu, and 196 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Klaus Krippendorff. 2011. Computing krippendorff's alpha-reliability.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021a. Visually grounded reasoning across languages and cultures. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10467–10485, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021b. Visually grounded reasoning across languages and cultures. arXiv preprint arXiv:2109.13238.

Rada Mihalcea, Oana Ignat, Longju Bai, Angana Borah, Luis Chiruzzo, Zhijing Jin, Claude Kwizera, Joan Nwatu, Soujanya Poria, and Thamar Solorio. 2025. Why ai is weird and shouldnt be this way: Towards ai for everyone, with everyone, by everyone.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, and 8 others. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd Van Steenkiste, Lisa Anne Hendricks, Aishwarya Agrawal, and 1 others. 2024. Benchmarking vision language models for cultural understanding. arXiv preprint arXiv:2407.10920.

James Cross Onur Çelebi Maha Elbayad Kenneth Heafield Kevin Heffernan Elahe Kalbassi Janice Lam Daniel Licht Jean Maillard Anna Sun Skyler Wang Guillaume Wenzek Al Youngblood Bapi Akula Loic Barrault Gabriel Mejia Gonzalez Prangthip Hansanti John Hoffman Semarley Jarrett Kaushik Ram Sadagopan Dirk Rowe Shannon Spruit Chau Tran Pierre Andrews Necip Fazil Ayan Shruti Bhosale Sergey Edunov Angela Fan Cynthia Gao Vedanuj Goswami Francisco Guzmán Philipp Koehn Alexandre Mourachko Christophe Ropers Safiyyah Saleem Holger Schwenk Jeff Wang NLLB Team, Marta R. Costa-jussà. 2022. No language left behind: Scaling human-centered machine translation.

Derek Nurse and Gerard Philippson, editors. 2006. The Bantu Languages. Routledge Language Family Series. Routledge, London, England.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, and 1 others. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Shantipriya Parida, Idris Abdulmumin, Shamsuddeen Hassan Muhammad, Aneesh Bose, Guneet Singh Kohli, Ibrahim Said Ahmad, Ketan Kotwal, Sayan Deb Sarkar, Ondřej Bojar, and Habeebah Adamu Kakudi. 2023. Havqa: A dataset for visual question answering and multimodal research in hausa language. arXiv preprint arXiv:2305.17690.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

David Romero, Chenyang Lyu, Haryo Wibowo, Santiago Góngora, Aishik Mandal, Sukannya Purkayastha, Jesus-German Ortiz-Barajas, Emilio Cueva, Jinheon Baek, Soyeong Jeong, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. Advances in Neural Information Processing Systems, 37:11479–11505.

Florian Schneider and Sunayana Sitaram. 2024. M5–a diverse benchmark to assess the performance of large multimodal models across multilingual and multicultural vision-language tasks. arXiv preprint arXiv:2407.03791.

Belay Simane, Thandi Kapwata, Natasha Naidoo, Guéladio Cissé, Caradee Y. Wright, and Kiros Berhane. 2025. Ensuring africas food security by 2050: The role of population growth, climate-resilient strategies, and putative pathways to resilience. Foods, 14(2):262.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, and 1 others. 2024. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. arXiv preprint arXiv:2412.03304.

Atnafu Lambebo Tonja, Israel Abebe Azime, Tadesse Destaw Belay, Mesay Gemeda Yigezu, Moges Ahmed Ah Mehamed, Abinew Ali Ayele, Ebrahim Chekol Jibril, Michael Melese Woldeyohannis, Olga Kolesnikova, Philipp Slusallek, and 1 others. 2024a. Ethiollm: Multilingual large language models for ethiopian languages with task evaluation. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 6341–6352.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, and 1 others. 2024b. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025a. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kukreja, and 1 others. 2025b. All languages matter: Evaluating lmms on culturally diverse 100 languages. In Proceedings of the Computer Vision and Pattern Recognition Conference, pages 19565–19575.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Wang Yutong, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, Anar Rzayev, Anirban Das, Ashmari Pramodya, Aulia Adila, Bryan Wilie, Candy Olivia Mawalim, Cheng Ching Lam, Daud Abolade, Emmanuele Chersoni, and 32 others. 2025. WorldCuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 3242–3264, Albuquerque, New Mexico. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

## A Image Categories

## A) Language wise category distribution

p14-01.png

Figure 8: Language-wise distribution of the categories.

## B) Image category distribution

p15-01.png

Figure 9: Top 6 Image category distribution

## B Prompt

For each QA format, we use the same prompt templates to ensure consistency across models and languages. We evaluated models under two distinct prompt conditions to assess the impact of visual and contextual grounding:

Image-grounded: [Image] Question: {q} Options: {opts}

Image + Location: [Image] Location: {country}. Question: {q} Options: {opts}

Figures 10 & 11 show the location-aware prompts we used in both setups for audio and text modalities.

## Text Prompts

p16-01.png

Figure 10: Location-aware text prompts.

## Audio Prompts

p16-patch01.png

Figure 11: Location-aware audio prompts.

## C Additional Experiments results

## C.1 Text-based QA

In this section we report detailed results for location-aware and Image only prompts and per country-language results.

p17-01.png

Table 5: Text Prompt - Location/Language Aware–English

p17-02.png

Table 6: Text Prompt - Location/Language Aware–native

p18-01.png

Table 7: Prompt - Image only–English(text-based)

p18-02.png

Table 8: Image only-native (text-based)

p18-03.png

Table 9: Location/Language Aware-English(Open-endded VQA -text based)

p19-01.png

Table 10: Location/Language Aware-native(Open-ended VQA -text based)

p19-02.png

Table 11: Image only-english(Open-endded VQA -text based)

p19-03.png

Table 12: Image only-native(Open-endded VQA -text based)

p20-01.png

Table 13: Audio-Loc-Lang Aware(MC-VQA)

p20-02.png

Table 14: MC-VQA Audio - Image Only

p20-03.png

Table 15: Audio Open-ended for English (Loc-Lang Aware)

p21-01.png

Table 16: Audio Open-ended for Native Audio(Loc-Lang Aware)

p21-02.png

Table 17: Audio Open-ended for English (Image only Audio)

p22-01.png

Table 18: Audio Open-ended for Native (Image only Audio)

## D Per language inter-rater agreement

p23-01.png

Table 19: Average per-language inter-rater agreement (LLM-as-a-Judge vs Human evaluator) for English and Native on a random subset of 50 samples.

## E Correlation statistics

p23-02.png

Table 20: Correlation statistics of controlled experiments for text

## F Annotation guideline

## Guidelines for Annotators

The following shows detailed requirements and rules for dataset creation when annotating the dataset.

## Image Selection:

Collect images that represent the diverse cultural aspects and the specific cultural background of your country. The image must fall into one of the categories below. Pick one of the most relevant categories (more later):

p24-patch01.png

Images should be relevant to your culture or country.

Ensure that images are relevant to the questions being posed. In other words, the image is needed to answer the question.

If the image contains the answer's text, you can blur/crop the image so that it does not contain the answer.

Image source:

Self/personal picture (highly preferable). Ask your family or friends to donate their photos, if possible.

We also accept external images from:

Flickr: https://www.flickr.com/explore (please make sure the associated license to the image is Creative Commons), this can be selected at the top left of Flickr ("Any License").

Wikimedia Commons: https://commons.wikimedia.org/wiki/Main_Page (here you do not need to select any license for the images),

Unsplash: https://unsplash.com/ (please make sure to search the image first and select the license: Free). More details (Tutorial) at the end of this document.

## G Annotation guideline

Dollar Street: https://www.gapminder.org/dollar-street (here you do not need to select any license for the images). This webpage has images only from some countries; please make sure to select your country to find images if applicable.

More detailed instructions for each web page are shown at the end of this document.

If you use an external image, you'll need to put the URL of the original image.

The image must be of reasonable quality (not pixelated or blurry) and understandable. You can upload images of any ratio as long as it is not too tall or wide (e.g.: don't submit panorama pictures).

Do not show personally identifiable information (PII) such as faces, car plates, house addresses. Faces of public figures or fictional characters are ok. Also, please be sure to blur text in the image that will leak the answer. "PicdeFacer" can be used for blurring: https://picdefacer.com/en/. Tutorial on using PicdeFacer is shown at the end of this document.

## Question and Answer Creation:

After finding the image, you must formulate 1-3 questions + answers from that image. Specifically:

The question must be answerable only by looking at the image.

Ensure that the questions are culturally relevant and specific to the image content.

Provide answers that are concise, accurate, and directly related to the question.

You must also provide one correct option and three other incorrect options (distractors). For the distractors, choose relevant options, not obvious wrong answers.

The question must be answerable even without multiple-choice questions. Example of the invalid question: ("What song is not performed by this musician" - not answerable if you don't know the choices)

Make sure the questions are written fluently in both the local language and English. Use a grammar checker if needed i.e. if you are not fluent in English.

Be mindful of cultural sensitivities and avoid stereotyping or misrepresenting cultural aspects.

Complexity Levels: Include a variety of question types:

Multi-hop reasoning questions

Counting or estimation questions

Questions requiring local common sense knowledge

## H Annotation guideline

Cultural inference questions

Ensure there are variations on your question. Create complex questions (for example, multi-hop reasoning, counting, referencing, or questions that require local commonsense knowledge to be answered) rather than asking Identity questions( e.g., "What is this?" or " Where is this?").

## Question complexity types

When formulating questions, include the following complexities

Superlative (e.g., Q: Who was the youngest among them? A: Cyril Ramaphosa, B:--- )

Multi-hop (e.g., Q: What is the name of the brand that the person in the picture is leading as CEO? A: Nando's B: Shoprite C: Woolworths D: Checkers )

p26-01.png

p26-02.png

## I Annotation guideline

e.g., Q: Where was the person in the picture born? A: Ruanda-Urundi, B…..)

p27-01.png

Intersection ( e.g, what national dish is often prepared with the above ingredients in _____

p27-02.png

## Audio Recording Requirements

## Recording Specifications

Format: MP3 or WAV (MP3 preferred for file size)

Environment: Record in a quiet space with minimal background noise

## What to Record

For each question-answer pair, record:

1. Question in Native Language

2. Question in English

3. Options in Native Language

4. Options in English

## Recording Guidelines

Speaking Style:

## J Annotation guideline

Speak clearly and at a natural pace

Use standard pronunciation for your language/dialect

Avoid rushed or overly slow speech

Consistency: Maintain consistent volume and tone across recordings

Multiple Takes: Record multiple takes and select the clearest version

Native Speakers Only: Questions should be recorded by native speakers of the language

## Category Definition

When selecting a category, pick one of the most relevant. Please follow the guidelines:

Vehicles and Transportation: Local public transport, local vehicles.

Objects, Materials, Clothing: Questions about local/traditional clothes. Unique/local tools or items.

Cooking and Food: Local dishes and food/drink. This category includes native fruits in the context of the image if that fruit is served as a food/drink.

Geography, Buildings, Landmarks: Popular/common landmarks, local architecture/buildings. Local monuments.

Plants and Animals: Plants and animals commonly found in the region.

Brands, Products, and Companies: Questions about understanding local yet popular brands or companies. Even if the brand is about food/transportation, if the main focus of the question is the brand recognition itself, then it should be under this category.

Sports & Recreation: Local sports and fun activities. Focuses on the activity itself rather than the location (in that case, it goes to the 'landmark' category).

Tradition, Art, History: Local ceremonies/festivals/events, local dance/music, folklores. Historical artifacts.

People & Everyday Life: Focuses on the people themselves: i.e., common habits/customs, common occupations and jobs, routine religious activities, everyday activities/routines.

Public Figures & Pop Culture: Questions on the understanding of common public figures (e.g., politicians, artists, musicians, etc.). Common pop culture such as movies and games.

If the category is still ambiguous to you, pick the one you think is the most appropriate.

## K Annotator Demography

p29-01.png

Table 21: Annotator Demographics

## L Review Guidelines

## Afri-MC-VQA Dataset Review Guidelines

## Overview

This document provides comprehensive guidelines for reviewers to ensure quality control and consistency across all submissions for the Afri-MC-VQA dataset. Reviewers must carefully evaluate each submission against these criteria to ensure the integrity of the dataset.

## 1. Image Review Criteria

## 1.1 Privacy and Anonymization

All images must protect personal privacy

Faces: All private individuals' faces must be blurred (public figures exempt)

Personal Information: Must be completely obscured:

Vehicle registration numbers

Phone numbers

Home addresses

Personal identification documents

Credit card information

Verification: Use image zoom to check for any missed PII

## 1.2 Cultural Relevance

The image must clearly represent aspects of local culture

Should be meaningful to the specific country/region

Must align with one of the designated cultural categories

Reject generic images that could be from anywhere

## 1.3 Image Uniqueness

Check for duplicate images within the same batch

Verify against existing submissions to avoid repetition

Similar scenes from different angles are acceptable if they enable different questions

Flag any stock photos or overly generic content

## 2. Question Quality Standards

## 2.1 Language Quality

## M Review Guidelines

English Version:

Must be grammatically correct

Natural phrasing (not awkward translations)

Clear and unambiguous

Native Language Version:

Fluent and natural in the local language

Appropriate register and tone

Correct spelling and diacritics

## 2.2 Translation Accuracy

Semantic Equivalence: Both versions must convey identical meaning

Not Word-for-Word: Translations should be idiomatic, not literal

Cultural Adaptation: Acceptable to adapt phrasing for cultural context while maintaining meaning

## 2.3 Question Independence

Stand-alone: Question must be answerable from the image alone

No Option Dependency: Remove questions like "Which of these is NOT..." that require seeing options

Single Clear Answer: Only one option should be definitively correct

Test: Cover the options - can the question still be answered?

## 2.4 Clarity and Specificity

No Vagueness: Questions must be precise

Object Specification: When multiple objects present, clearly indicate which one

## 2.5 Formatting

No Numbering: Questions should not start with "1.", "Q:", etc.

Proper Punctuation: End with a question mark

Capitalization: Follow standard rules for both languages

## 3. Multiple Choice Options Review

## 3.1 Plausibility Check

All Options Believable: Someone unfamiliar with the culture should find all options possible

No Obvious Eliminations: Avoid options that are clearly wrong

## N Review Guidelines

Context-Appropriate: All options should fit the question's context

## 3.2 Format Consistency

Uniform Structure: All options should have similar length and detail

Parallel Grammar: Same grammatical structure across options

## 3.3 Prohibited Answer Types

Never Accept:

"None of the above"

"No answer"

"Nothing"

"All of the above"

"Not applicable"

## 3.4 Objectivity Requirements

No Subjective Adjectives: Avoid beautiful, ugly, nice, bad, etc.

Factual Descriptions Only: Focus on observable characteristics

## 4. Audio Review Requirements

## 4.1 Transcript Accuracy

Audio must match text EXACTLY

Word-for-Word: No deviations, additions, or omissions

Pronunciation: Clear and accurate for the language

Verification Method: Follow along with text while listening

## 4.2 Audio Structure

Question Format: Natural reading with appropriate intonation

Option Spacing: Brief pause (0.5-1 second) between each option

Answer Position: Correct answer must ALWAYS be the first option spoken

## 4.3 Audio Quality

Clarity: No background noise or distortion

Volume: Consistent throughout recording

Speed: Natural speaking pace (not rushed or too slow)

Complete: Full question and all options included

## O Review Guidelines

## 5. Critical Review Points

## 5.1 Question-Option Alignment

Check: Ensure question type matches option format

Common Issue: Yes/No question with descriptive options

Verify: Question grammar aligns with option grammar

## 5.2 Cultural Sensitivity

No Stereotypes: Avoid reinforcing negative cultural stereotypes

Respectful Representation: Ensure dignified portrayal of cultural elements

Balanced View: Include both traditional and modern aspects

## 5.3 Language Quality Control

Spelling: Check both languages thoroughly

Grammar: Ensure proper sentence structure

Punctuation: Consistent and correct usage

Diacritics: Verify correct marks for languages that require them

## 5.4 Content Diversity

Avoid Repetition: Similar questions across different images

Varied Complexity: Mix of simple and complex questions

Different Question Types: Not all "What is..." questions

Topic Distribution: Balanced across cultural categories

## 5.5 Question Complexity

Avoid Trivial Questions:

Require Cultural Knowledge: Questions should test understanding, not just observation

Informative Value: Each question should teach something about the culture

## P Examples

Table 22: Examples from the Afri-MCVQA Benchmark

p34-01.png
