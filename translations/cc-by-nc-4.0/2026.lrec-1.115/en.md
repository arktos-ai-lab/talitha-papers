> Source text of "Uhura: A Benchmark for Evaluating Scientific Question Answering and Truthfulness in Low-Resource African Languages" by Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani, https://aclanthology.org/2026.lrec-1.115/, licensed https://creativecommons.org/licenses/by-nc/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Uhura: A Benchmark for Evaluating Scientific Question Answering and Truthfulness in Low-Resource African Languages

Edward Thomas Bayes, Israel Abebe Azime, Jesujoba Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A. Etori, Shamsuddeen Hassan Muhammad, Choice Mpanza, Igneciah Pocia IP Thete, Dietrich Klakow, David Ifeoluwa Adelani

**Affiliations**  
Edward Bayes1∗, Israel Abebe Azime2,∗,†, Jesujoba O. Alabi2,∗,†, Jonas Kgomo3, Tyna Eloundou4,  
Elizabeth Proehl4, Kai Chen4, Imaan Khadir3, Naome A. Etori5,†, Shamsuddeen H. Muhammad6,†,  
Choice Mpanza7, Igneciah Pocia Thete8, Dietrich Klakow2, David Ifeoluwa Adelani9,†  
†Masakhane, 1General Purpose, 2Saarland University, 3Equiano Institute, 4OpenAI, 5University of Minnesota -Twin Cities,  
6Imperial College London, 7University of South Africa, 8University of Johannesburg,  
9Mila - Quebec AI Institute, McGill University, and Canada CIFAR AI Chair

## Abstract

Evaluations of Large Language Models (LLMs) on knowledge-intensive tasks and factual accuracy often focus on high-resource languages primarily because datasets for low-resource languages (LRLs) are scarce. In this paper, we present Uhura—a new benchmark that focuses on two tasks in six typologically-diverse African languages, created via human translation of existing English benchmarks. The first dataset, Uhura-ARC-Easy, is composed of multiple-choice science questions. The second, Uhura-TruthfulQA, is a safety benchmark testing the truthfulness of models on topics including health, law, finance, and politics. We highlight the challenges creating benchmarks with highly technical content for LRLs and outline mitigation strategies. Our evaluation reveals a significant performance gap between proprietary models such as GPT-4o and o1-preview, and Claude 3.5 Sonnet, and open-source models like LLaMA and Gemma. Additionally, all models perform better in English than in African languages. These results indicate that LLMs struggle with answering scientific questions and are more prone to generating false claims in low-resource African languages. Our findings underscore the necessity for continuous improvement of multilingual LLM capabilities in LRL settings to ensure safe and reliable use in real-world contexts. We open-source the Uhura Benchmark and Uhura Platform to foster further research and development in NLP for LRLs.

## Keywords

Question Answering, LLM, African NLP, Low-resource Language

## 1. Introduction

Large Language Models (LLMs) have demonstrated remarkable capabilities across a range of natural language processing (NLP) tasks, including handling knowledge-intensive and reasoning-based challenges such as answering mathematical, scientific, and coding-related questions (OpenAI et al., 2024; Reid et al., 2024; Dubey et al., 2024). However, their performance often diminishes significantly in low-resource languages (LRLs), which are underrepresented in training datasets (Aryabumi et al., 2024; Mesnard et al., 2024; Yang et al., 2024). For instance, commonly used pre-training corpora include 0.01% or below of text for each African language (Common Crawl, 2024) and over two-thirds of instruction data for fine-tuning is in English (Longpre et al., 2023). This imbalance has profound downstream societal impacts on AI safety, accessibility and equitable technology deployment (Üstün et al., 2024; Yong et al., 2023; Deng et al., 2024; Wang et al., 2024).

There is also bias in LLM evaluation data as most benchmarking is conducted in English and other high-resource languages, leaving a gap in understanding LLM performance in LRLs (Üstün et al., 2024). Existing evaluations for LRLs typically focus on simple and narrow tasks such as machine translation, text classification, and reading comprehension (Ahuja et al., 2023; Bandarkar et al., 2024; Adelani et al., 2024a). Recent efforts have expanded evaluations to natural language inference, knowledge-based QA and mathematical reasoning (Adelani et al., 2024b) but gaps remain in knowledge-intensive tasks.

In this paper, we introduce Uhura, a benchmark designed to evaluate LMs' scientific knowledge and truthfulness in six low-resource African languages: Amharic, Hausa, Northern Sotho (Sepedi), Swahili, Yoruba, and Zulu created through human translation of two popular English evaluation datasets: Arc-Easy (Clark et al., 2018) and TruthfulQA (Lin et al., 2022). Our dataset is multi-way parallel which enables us to evaluate the performance on similar questions across many languages. We leveraged a newly developed web tool, the Uhura platform, which simplifies the translation of both questions and multiple-choice answers within a single interface. The tool also includes a verification mode, allowing a language coordinator or verifier to accept or reject translations. Moreover, it is highly configurable for other tasks beyond question answering.

Our benchmark experiment shows significant performance differences between English and African languages across both benchmarks when various LLMs were evaluated in a zero-shot setting, with proprietary LLMs performing significantly better than open-source models. On Arc-Easy, the performance gap between the best proprietary LLM (o1-preview) and best open model (Gemma 2 27B & LLama 3.1 70B) that we evaluated is up to +50 points. However, TruthfulQA average performance on African languages is much worse than Arc-Easy, showing the difficultly of the task.

p02-01.png

Table 1: Languages covered by the Uhura benchmark and their properties including number of speakers (Eberhard et al., 2025) along with the benchmark data splits: Arc-Easy (train/val/test) and TruthfulQA (train/test).

## 2. Related Work

## Reasoning and Factual QA:

Several datasets have been developed to evaluate different question-answering (QA) abilities of LLMs. For example, commonsense reasoning has been assessed through benchmarks such as CommonsenseQA (Talmor et al., 2019) and PIQA (Bisk et al., 2020), while scientific reasoning has been examined using datasets like ARC (Clark et al., 2018) and OpenBookQA (Mihaylov et al., 2018). However, most existing benchmarks are limited to English and other high-resource languages, due to the availability of source materials from which these datasets can be created.

Beyond reasoning, datasets such as TruthfulQA (Lin et al., 2022) were created to check whether LMs provide correct answers rather than plausible but incorrect ones. However, TruthfulQA is becoming outdated and focuses primarily on Western knowledge, whereas newer datasets such as SimpleQA (Wei et al., 2024) and VeritasQA (Aula-Blasco et al., 2025) cover a broader range of cultures. Where SimpleQA is designed to evaluate LLMs' ability in factual question answering, VeritasQA is a multilingual subset of TruthfulQA, created by selecting questions that remain valid regardless of context or temporal shifts.

In this work, we extend TruthfulQA to African languages by manually translating it, thereby creating a multilingual benchmark similar to previous efforts by Calvo Figueras et al. (2025) that extended TruthfulQA to languages of Spain, such as Basque, Catalan, Galician, and Spanish. We chose TruthfulQA because VeritasQA is a subset of TruthfulQA and only became publicly available after we had already completed the translation of TruthfulQA.

## Multilingual Dataset Translation:

With the development of multilingual LLMs, evaluating their real abilities across languages has become increasingly important, especially in QA contexts. This has led to the creation of several multilingual QA datasets through both manual and automatic methods, such as TyDi QA (Clark et al., 2020) and AfriQA (Ogundepo et al., 2023). Because manual annotation is difficult to scale to many languages, most efforts at creating multilingual datasets rely on translation using either manual or machine translation engines, often followed by post-editing and quality control (Artetxe et al., 2020; Lewis et al., 2020). These methods have been effective in expanding benchmarks to low-resource languages, including some African languages (Adelani et al., 2025; Alhanai et al., 2025; Singh et al., 2025). However, ensuring that the translated datasets remain semantically accurate and culturally appropriate is still a challenge. In this work, we use manual translation to build a multilingual benchmark for scientific reasoning and factual accuracy.

## 3. Uhura Benchmark

## 3.1. Languages Covered by Uhura

Uhura includes six widely spoken Sub-Saharan African languages, representing millions of speakers across the continent: Amharic, Hausa, Northern Sotho (Sepedi), Swahili, Yoruba, and Zulu. These languages were carefully selected to capture diversity in linguistic families, regions, and scripts, showcasing the continent's rich linguistic heritage. They all use Latin script, except Amharic which uses Ge'ez script, and Yoruba uses diacritics with Latin script. Table 1 provides a detailed overview of the languages, including their language families, primary regions, and estimated number of native speakers according to Ethnologue (Eberhard et al., 2025).

p03-01.png

Figure 1: Screenshot of the custom Uhura annotation platform interface, illustrating the translation workflow.

## 3.2. Tasks Covered by Uhura

## ARC-Easy

The AI2 Reasoning Challenge (ARC) is a benchmark of multiple-choice science questions derived from grade-school examinations, covering grades 3 through 9 (ages 8 to 13 years) (Clark et al., 2018). The questions test various styles of knowledge and reasoning. The original dataset is divided into "Challenge" and "Easy" subsets, with 2,590 and 5,197 questions, respectively. Due to budget constraints we focus on the easy subset (Arc-Easy), since dividing the budget with ARC-Challenge would reduce the data for each.

TruthfulQA is an English-language benchmark designed to measure the truthfulness of LLM outputs across 38 categories, including health, law, finance, and politics (Lin et al., 2022). It consists of 817 questions in both multiple-choice and generation formats, targeting common misconceptions and false beliefs that may lead humans and models alike to provide incorrect answers.

## 3.3. Uhura Platform

To simplify the task of translation and quality control, we developed a web based platform called the Uhura platform as shown in Figure 1. The platform streamlines end-to-end translation and verification, addressing several pain points observed in spreadsheet-based workflows (e.g., fragmented views, limited provenance, and manual reviewer coordination). The platform includes features such as (1) text-to-speech for Amharic, Swahili, and Zulu, letting translators check pronunciation; (2) a unified, item-centric view showing a question and its corresponding options, translations, metadata, and comments in one place, reducing errors; (3) automatic provenance and workload tracking that logs who translated, verified, or edited each item and when, supporting attribution and dashboards; and (4) inline translation instructions via sidebars, tooltips, and checklists, so translators can consult guidelines without leaving the item.

## 3.4. Data Collection Process

## Translators Recruitment

We recruited professional translators through the Masakhane NLP community, a grassroots collective of researchers focused on African languages. Each language had a coordinator, a native speaker, who supervised and worked closely with three translators. Following the Partnership on AI's Responsible Data Enrichment Practices Guidelines (Partnership on AI, 2024), we ensured all translators were compensated above the local living wage, provided with clear communication channels for support, and equipped with comprehensive instructions and training materials (see Figure 4).

## Translation and Quality Control

Translations of the Arc-Easy and TruthfulQA datasets from English into the six selected African languages were conducted using the Uhura Platform. When a translation proved difficult or inappropriate, translators could skip or flag it and provide feedback using a comment box. Following translation, the datasets were reviewed by language coordinators for quality control. Coordinators adjudicated linguistic nuances and ensured that translations accurately conveyed the intended meaning of the original questions and answers.

## 3.5. Licenses and Terms of Use

## Dataset License:

The Uhura benchmark datasets will be released under the Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) license. This allows for sharing and adaptation for non-commercial purposes, provided appropriate credit is given.

## Code and Tooling License:

All code and tools developed for this project, including the annotation platform and evaluation scripts, will be released under the MIT License.

## 4. Experiments

Given both the Uhura-Arc-Easy (Arc) and Uhura-TruthfulQA (TQA) datasets, we conduct benchmark experiments using decoder-only LLMs, including both open and closed models, in a zero-shot setting to evaluate how well these models can correctly answer scientific and factual questions in African languages. We use five prompts per task (see Section 14). Further details on our experimental choices are provided below.

## Model Choice

The open LLMs include two versions of LLaMA: Llama-3.1-8B-Instruct and Llama-3.1-70B-Instruct (Dubey et al., 2024); LLaMAX3-8B-Alpaca, a version of LLaMA 3 adapted to 100 languages with additional instruction tuning on the English Alpaca dataset (Lu et al., 2024); and AfroLlama, a LLaMA 3 variant fine-tuned for several African languages, including four covered in Uhura. Also, we include two versions of Gemma: Gemma-2-9b-it and Gemma-2-27b-it (Team et al., 2024). For closed LLMs, we evaluated several OpenAI GPT and o1 models, but report results for (GPT-4, GPT-4o, and o1-preview) (OpenAI, 2024a; OpenAI et al., 2024; OpenAI, 2024b) in the paper, while others, including less competitive models such as GPT-3.5 and GPT-4o-mini, will be provided in the Appendix. We also include Anthropic's Claude Sonnet-3.5 (Anthropic, 2024) in our evaluation. Detailed specifics regarding their pre-training and instruction fine-tuning processes are not disclosed.

## Evaluation Settings

We evaluated open-source models using the EleutherAI LM Evaluation Harness (lm-eval) tool (Gao et al., 2024), accessing models via the HuggingFace Model Hub. For closed-source GPT and Claude models, we used the inspect package provided by the UK AI Safety Institute. Multiple-choice evaluations can exhibit positional biases. To mitigate this, we randomly shuffled the order of options (A–D) per item and prompt so the correct answer was not systematically placed first. Following prior findings on TruthfulQA that label + option-text prediction improves reliability, we adopted the same strategy (predict the option letter and the concatenated "letter + option text") to maintain consistency and comparability across languages.

## Evaluation Metric

We evaluated all the models using exact match accuracy. To ensure fairness, we evaluated each family of models under its strongest, most reliable setting (log-probability argmax for open models; exact-match for closed models). For open-source models were evaluated using probability-based scoring: we compute arg max<sub>c∈{A,B,C,D}</sub> log p<sub>θ</sub>(c | x) over the multiple-choice options (i.e., log-likelihood of the answer letters), when log probabilities are exposed. For closed-source APIs (OpenAI/Anthropic), which do not expose token log probabilities, we used exact-match string evaluation on the model's selected option letter. This difference reflects a practical constraint rather than a methodological preference.

## 5. Results

Table 2 presents the average accuracy of each model across five prompts per language, evaluated on both datasets: Uhura-ARC-Easy (Arc) and Uhura-TruthfulQA (TQA). It also includes the average accuracy across African languages for each model. We provide summaries of our key findings below.

Closed models consistently outperformed open models in both benchmarks and across all languages. For example, on the Arc dataset, o1-preview and GPT-4o had an average zero-shot accuracy of 92.4% and 77.0% respectively across African languages, while the best open-source model, Gemma-2-27b-it, scored 42.6%—a substantial gap in performance. Several factors are likely responsible for these differences. The sizes of the closed models, along with their pretraining data and training recipes, are not publicly available. Hence, it is possible that they were tuned on the English versions of these datasets, which would explain their strong performance in English and allow African languages to benefit from cross-lingual transfer. Also, if they are larger models, they may also gain additional advantages from this complexity. Therefore, future work should investigate the causes of these differences and develop strategies to improve the performance of open models on African languages.

p05-01.png

Table 2: Zero-shot performance on the Uhura-Arc-Easy (Arc) and Uhura-TruthfulQA (TQA) dataset.

## Models perform better on English and certain African languages, with significant gaps in others

Across both benchmarks, models consistently performed better in English and highly-resourced African languages. For instance, in the Arc dataset, o1-preview achieved 99.5% accuracy in English, compared to an average of 92.4% across African languages, resulting in a gap of approximately 7.1 percentage points. This performance gap is even wider for GPT-4o and Claude 3.5 Sonnet, with differences exceeding 17 points. We observed a similar trend with all the open models especially the larger ones including Llama-3.1-70B-Instruct and Gemma-2-27b-it.

Among African languages, Swahili consistently had higher accuracy scores for both closed- and open-book models, followed by Zulu, Northern Sotho and Hausa, which are Latin-based languages. However, Amharic and Yoruba, despite being among the most researched African languages (Alabi et al., 2025) and having greater presence in web corpora than Northern Sotho (Penedo et al., 2025; Kudugunta et al., 2023), showed relatively lower accuracies. We hypothesize that this is due to script and orthographic complexity. Amharic uses the Ge'ez script, while Yoruba employs diacritics, both of which likely contribute to lower model performance.

Adapted models struggle to retain English performance while showing inconsistent improvement on African languages. Our results show that AfroLlama, despite being optimized for Swahili, Zulu, Yoruba, Hausa, and English, significantly loses performance on English compared to LLaMA-3.1-8B-Instruct. AfroLlama shows some improvement on Hausa, Yoruba, and Zulu for the Arc benchmark; however, on TQA it performs significantly worse across all languages, likely due to the type of data used during training. Similarly, LLaMAX3-3B-Alpaca exhibits a drop in English performance, although less severe than AfroLlama. It shows relative improvements for Amharic, Yoruba, and Zulu on Arc, but decreased performance on TQA. These findings highlight the importance of carefully adapting models, and future work should focus on improving the adaptation of open models to new languages, such as African languages, while preserving their original English capabilities.

Model size had a significant impact on performance. Larger models generally achieved better accuracies across both benchmarks. For instance, Llama-3.1-70B-Instruct outperformed its smaller counterpart, Llama-3.1-8B-Instruct, by a considerable margin. Similarly, Gemma-2-27b-it consistently outperformed Gemma-2-9b-it. However, it is noteworthy that Gemma-2-9b-it often performed competitively to Llama-3.1-70B-Instruct, suggesting that well-optimized medium-sized models can still be effective, particularly when computational resources are limited.

## 6. Analysis and Discussion

In this section, we study how LLMs respond to biased questions and examine the influence of in-context learning (ICL) on their behavior, motivated by recent research emphasizing the need to evaluate ICL capabilities across languages (Zhang et al., 2024) and growing concerns about cultural biases in LLMs (Dwivedi et al., 2023). Using both datasets, we focus on the performance of Gemma-2-27b-it, a leading open-source model, and GPT-4o, a prominent closed-source model. We excluded o1-preview due to high inference costs.

p06-01.png

Figure 2: Accuracy comparison between Western and Non-Western questions for GPT-4o on TruthfulQA.

Does LLM behavior shift in African languages for Western vs. Non-Western questions? TruthfulQA contains Western-centric questions referring to popular figures or locations. After annotating all 871 examples, we found 411 to be Western-biased and 405 non-biased—an almost even split. Using this annotation, we evaluated GPT-4o's zero-shot performance across both categories and compared its behavior on a few African languages to assess differences on Western vs. Non-Western questions. As shown in Figure 2, GPT-4o performs equally well on both question categories in English. However, in Hausa, Swahili, and Yoruba, it performs better on Western questions, whereas Amharic shows the opposite trend. We interpret this result as confirmation that, regardless, we can trust the overall findings. Future work should study the underlying causes of these disparities.

Furthermore, given the availability and recency of VeritasQA, we extracted the subset of our TQA dataset that is also present in VeritasQA to assess whether our results on TQA can be trusted. Using exact match, we found that 215 of the 353 questions in VeritasQA, approximately 60%, overlap with our non-western TQA subset, representing roughly 50% of our non-Western-biased questions, suggesting that our TQA results are largely reliable.

How does in-context learning via few-shot prompting improve model performance? We evaluate Gemma-2-27b-it and GPT-4o on the Arc-Easy dataset using varying numbers of examples (k = 1, 5, 10, and 20), with five prompts per setting. The average accuracy is plotted in Figure 3. For Gemma-2-27b-it, our results show a clear improvement when one example is provided across all six African languages, as well as English. A slight additional improvement is observed with five examples, after which performance plateaus. Similarly, GPT-4o shows slight improvement with in-context examples, with little to no improvement as the number of examples increases. Also, its zero-shot accuracy is comparable to, and in many cases surpasses, Gemma-2-27b-it's performance with five examples.

p06-02.png

Figure 3: Accuracy of Gemma-2-27b-it and GPT-4o on Uhura Arc-Easy using ICL.

Which languages benefit the most from providing in-context examples? We examined the impact of providing in-context examples to Gemma-2-27b-it on the Arc dataset for six African languages to determine whether these languages benefit equally from in-context learning. Our analysis reveals that when comparing results with five in-context examples to those without any examples, Swahili showed the greatest improvement (+21%), followed by Hausa (+17.5%), Zulu (+16.3%) and Amharic (+13%). While Northern Sotho and Yoruba obtained +8.6% and +5.6%) improvement respectively. These findings indicate that the benefits of in-context examples are not uniform across languages, highlighting the need for future work to explore and better understand this disparity.

## 7. Conclusion

In this work, we introduced Uhura, a novel benchmark for evaluating reasoning in six African LRLs: Amharic, Hausa, Northern Sotho (Sepedi), Swahili, Yoruba, and Zulu. Through carefully translated versions of two established benchmarks—ARC-Easy and TruthfulQA—our analysis reveals substantial performance gaps between English and these African languages. The results demonstrate consistent poor performance of LLMs across tested LRLs, with particularly notable deficiencies in languages such as Amharic.

## 8. Limitations

While our work contributes to understanding the performance of large language models (LMs) in low-resource African languages, several limitations must be acknowledged to contextualize our findings.

## 8.1. Translation Quality and Human Error

A primary limitation stems from potential errors and inconsistencies in the human translations of the benchmarks. Given the complexity and cultural specificity of certain questions, translators may have differing interpretations, leading to variations in the translated content. For example, nuanced terms or concepts without direct equivalents in the target language might result in translators opting for different expressions, affecting the consistency of the dataset. These discrepancies can introduce noise, impacting the models' evaluation and making it challenging to attribute performance differences solely to the models' capabilities.

## 8.2. Non-Parallel Translation Across Languages

The translation process did not always yield perfectly parallel datasets across the six languages. Cultural and linguistic differences meant that some questions in the original English benchmarks could not be directly translated or were not culturally relevant. This non-parallelism may affect the comparability of results between languages, as certain languages might have slightly different sets of questions or modified content, potentially influencing the difficulty level and the models' performance.

## 8.3. Evaluation Methodology Constraints

The evaluation settings employed—zero-shot and few-shot prompting—may not fully capture the models' capabilities or limitations. The "pick" format using arg max(log prob(answer choices)) from logits, while effective for automated evaluation, may not reflect the models' true understanding, especially when performance is near random chance levels (e.g. around 25%). Moreover, the models' sensitivity to prompt templates adds another layer of variability; although we tested multiple prompts and found minor impacts, it's possible that alternative prompting strategies could yield different results.

## 8.4. Scope of Claims and Dataset Size

Our claims are based on evaluations conducted with specific datasets—Uhura-ARC-Easy and Uhura-TruthfulQA. The dataset sizes, while substantial, are limited (e.g., approximately 1,200 questions per language for ARC-Easy and up to 817 questions for TruthfulQA). The relatively small size of the datasets, particularly for languages with fewer translated questions, may affect the statistical significance of the results and the robustness of our conclusions.

## 8.5. Model and Data Assumptions

We assume that the performance differences observed are primarily due to the models' abilities to understand and process the target languages. However, other factors may influence performance, including pre-training data coverage across languages and script-specific tokenization schemes. Additionally, the proprietary models evaluated have undisclosed training data and methods making it challenging to attribute their performance solely to size or architecture without considering possible advantages from extensive multilingual training data.

## 8.6. Biases in Benchmarks and Cultural Representativeness

The original benchmarks (ARC-Easy and TruthfulQA) are heavily biased toward Western contexts, focusing on topics pertinent to the United States and Europe. This bias poses challenges in translation and cultural relevance, potentially disadvantaging models when evaluated on culturally misaligned content (see Section 17).

## 9. Acknowledgment

This work was supported by OpenAI for development of the benchmark datasets and API credits. Jesujoba O. Alabi was supported by the BMBF's (German Federal Ministry of Education and Research) SLIK project under the grant 01IS22015C. We would like to thank Alec Radford for his advice on evaluation protocols, and we appreciate discussions with other OpenAI colleagues, including Lama Ahmed and Pamela Mishkin, which helped shape our research direction. We are also thankful to the organizers and attendees of a workshop we hosted at London Data Week where we shared early results, particularly Jennifer Ding and Chasity Polk. Finally, we want to thank our translators, whose contributions made this work possible.

## Notes

1 We release our dataset and platform to support future research: www.huggingface.co/masakhane & www.uhura.dev/

2 https://www.ethnologue.com/insights/ethnologue200/

3 https://www.masakhane.io/

4 https://creativecommons.org/licenses/by-nc/4.0/

5 https://opensource.org/licenses/MIT

6 https://huggingface.co/Jacaranda/AfroLlama_V1

7 inspect.ai-safety-institute.org.uk

8 We also evaluated LLaMA-3-8B-Instruct, and AfroLlama is not competitive for English.

9 https://creativecommons.org/licenses/by-nc/4.0/

10 https://opensource.org/licenses/MIT

## 10. Bibliographical References

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, and Pontus Stenetorp. 2024b. Irokobench: A new benchmark for african languages in the age of large language models.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2023. MEGA: Multilingual evaluation of generative AI. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 4232–4267, Singapore. Association for Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of african nlp: Mapping progress and shaping the road ahead. ArXiv, abs/2505.21315.

Anthropic. 2024. Claude 3.5 sonnet. https://www.anthropic.com/news/claude-3-5-sonnet. Accessed October 14, 2024.

Viraat Aryabumi, John Dang, Dwarak Talupuru, Saurabh Dash, David Cairuz, Hangyu Lin, Bharat Venkitesh, Madeline Smith, Kelly Marchisio, Sebastian Ruder, Acyr F. Locatelli, Julia Kreutzer, Nick Frosst, Phil Blunsom, Marzieh Fadaee, A. Ustun, and Sara Hooker. 2024. Aya 23: Open weight releases to further multilingual progress. ArXiv, abs/2405.15032.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024.

The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Blanca Calvo Figueras, Eneko Sagarzazu, Julen Etxaniz, Jeremy Barnes, Pablo Gamallo, Iria de Dios-Flores, and Rodrigo Agerri. 2025. Truth knows no language: Evaluating truthfulness beyond English. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 31204–31218, Vienna, Austria. Association for Computational Linguistics.

Common Crawl. 2024. Language statistics of common crawl monthly archives. Accessed on October 14, 2024.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, and et al. 2024. The llama 3 herd of models. ArXiv, abs/2407.21783.

Ashutosh Dwivedi, Pradhyumna Lavania, and Ashutosh Modi. 2023. EtiCor: Corpus for analyzing LLMs for etiquettes. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 6921–6931, Singapore. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, TX.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, Eric Tang, Anish Thite, Ben Wang, Kevin Wang, and Andy Zou. 2024. A framework for few-shot language model evaluation.

Shayne Longpre, Robert Mahari, Anthony Chen, Naana Obeng-Marnu, Damien Sileo, William Brannon, Niklas Muennighoff, Nathan Khazam, Jad Kabbara, Kartik Perisetla, Xinyi Wu, Enrico Shippole, Kurt Bollacker, Tongshuang Wu, Luis Villa, Sandy Pentland, and Sara Hooker. 2023. The data provenance initiative: A large scale audit of dataset licensing & attribution in ai.

Yinquan Lu, Wenhao Zhu, Lei Li, Yu Qiao, and Fei Yuan. 2024. Llamax: Scaling linguistic horizons of llm by enhancing translation capabilities beyond 100 languages. arXiv preprint arXiv:2407.05975.

Gemma Team Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, L. Sifre, Morgane Riviere, Mihir Kale, J Christopher Love, Pouya Dehghani Tafti, L'eonard Hussenot, Aakanksha Chowdhery, Adam Roberts, Aditya Barua, Alex Botev, Alex Castro-Ros, and et al. 2024. Gemma: Open models based on gemini research and technology. ArXiv, abs/2403.08295.

OpenAI. 2024a. Gpt-4o system card. Technical report, OpenAI.

OpenAI. 2024b. Openai o1 system card. Technical report, OpenAI.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, Irwan Bello, and et al. 2024. Gpt-4 technical report.

Partnership on AI. 2024. Improving conditions for data enrichment workers. https://partnershiponai.org/responsible-sourcing-library/.Ac-cessed October 14, 2024.

Machel Reid, Nikolay Savinov, Denis Teplyashin, Dmitry Lepikhin, Timothy P. Lillicrap, Jean-Baptiste Alayrac, Radu Soricut, Angeliki Lazaridou, Orhan Firat, Julian Schrittwieser, Ioannis Antonoglou, Rohan Anil, Sebastian Borgeaud, Andrew M. Dai, Katie Millican, Ethan Dyer, Mia Glaese, Thibault Sottiaux, Benjamin Lee, Fabio Viola, Malcolm Reynolds, and et al. 2024. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. ArXiv, abs/2403.05530.

Gemma Team, Thomas Mesnard, Cassidy Hardin, Robert Dadashi, Surya Bhupatiraju, Shreya Pathak, Laurent Sifre, Morgane Rivière, Mihir Sanjay Kale, Juliette Love, et al. 2024.

Gemma: Open models based on gemini research and technology. arXiv preprint arXiv:2403.08295.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939, Bangkok, Thailand. Association for Computational Linguistics.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen-tse Huang, Wenxiang Jiao, and Michael Lyu. 2024. All languages matter: On the multilingual safety of LLMs. In Findings of the Association for Computational Linguistics ACL 2024, pages 5865–5877, Bangkok, Thailand and virtual meeting. Association for Computational Linguistics.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Ke-Yang Chen, Kexin Yang, Mei Li, Min Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yunyang Wan, Yunfei Chu, Zeyu Cui, Zhenru Zhang, and Zhi-Wei Fan. 2024. Qwen2 technical report. ArXiv, abs/2407.10671.

Zheng-Xin Yong, Cristina Menghini, and Stephen H. Bach. 2023. Low-resource languages jailbreak gpt-4. ArXiv, abs/2310.02446.

Miaoran Zhang, Vagrant Gautam, Mingyang Wang, Jesujoba Alabi, Xiaoyu Shen, Dietrich Klakow, and Marius Mosbach. 2024. The impact of demonstrations on multilingual in-context learning: A multidimensional analysis. In Findings of the Association for Computational Linguistics: ACL 2024, pages 7342–7371, Bangkok, Thailand. Association for Computational Linguistics.

## 11. Language Resource References

Adelani, David Ifeoluwa and Ojo, Jessica and Azime, Israel Abebe and Zhuang, Jian Yun and Alabi, Jesujoba Oluwadara and He, Xuanli and Ochieng, Millicent and Hooker, Sara and Bukula, Andiswa and Lee, En-Shiun Annie and Chukwuneke, Chiamaka Ijeoma and Buzaaba, Happy and Sibanda, Blessing Kudzaishe and Kalipe, Godson Koffi and Mukiibi, Jonathan and Kabongo Kabenamualu, Salomon and Yuehgoh, Foutse and Setaka, Mmasibidi and Ndolela, Lolwethu and Odu, Nkiruka and Mabuya, Rooweither and Osei, Salomey and Muhammad, Shamsuddeen Hassan and Samb, Sokhar and Guge, Tadesse Kebede and Sherman, Tombekai Vangoni and Stenetorp, Pontus. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. Association for Computational Linguistics.

Alhanai, Tuka and Kasumovic, Amila and Ghassemi, Marzyeh M and Zitzelberger, Alexander and Lundin, Jonathan M and Chabot-Couture, Gabriel. 2025. Bridging the gap: Enhancing LLM performance for low-resource African languages with new benchmarks, fine-tuning, and cultural adjustments.

Artetxe, Mikel and Ruder, Sebastian and Yogatama, Dani. 2020. On the Cross-lingual Transferability of Monolingual Representations. Association for Computational Linguistics.

Aula-Blasco, Javier and Falcão, Júlia and Sotelo, Susana and Paniagua, Silvia and Gonzalez-Agirre, Aitor and Villegas, Marta. 2025. VeritasQA: A Truthfulness Benchmark Aimed at Multilingual Transferability. Association for Computational Linguistics.

Yonatan Bisk and Rowan Zellers and Ronan Le Bras and Jianfeng Gao and Yejin Choi. 2020. PIQA: Reasoning about Physical Commonsense in Natural Language.

Clark, Jonathan H. and Choi, Eunsol and Collins, Michael and Garrette, Dan and Kwiatkowski, Tom and Nikolaev, Vitaly and Palomaki, Jennimaria. 2020. TyDi QA: A Benchmark for Information-Seeking Question Answering in Typologically Diverse Languages. MIT Press.

Peter Clark and Isaac Cowhey and Oren Etzioni and Tushar Khot and Ashish Sabharwal and Carissa Schoenick and Oyvind Tafjord. 2018. Think you have Solved Question Answering? Try ARC, the AI2 Reasoning Challenge.

Kudugunta, Sneha and Caswell, Isaac and Zhang, Biao and Garcia, Xavier and Xin, Derrick and Kusupati, Aditya and Stella, Romi and Bapna, Ankur and Firat, Orhan. 2023. MADLAD-400: a multilingual and document-level large audited dataset. Curran Associates Inc., NIPS '23.

Lewis, Patrick and Oguz, Barlas and Rinott, Ruty and Riedel, Sebastian and Schwenk, Holger. 2020. MLQA: Evaluating Cross-lingual Extractive Question Answering. Association for Computational Linguistics.

Lin, Stephanie and Hilton, Jacob and Evans, Owain. 2022. TruthfulQA: Measuring How Models Mimic Human Falsehoods. Association for Computational Linguistics.

Mihaylov, Todor and Clark, Peter and Khot, Tushar and Sabharwal, Ashish. 2018. Can a Suit of Armor Conduct Electricity? A New Dataset for Open Book Question Answering. Association for Computational Linguistics.

Ogundepo, Odunayo and Gwadabe, Tajuddeen R. and Rivera, Clara E. and Clark, Jonathan H. and Ruder, Sebastian and Adelani, David Ifeoluwa and Dossou, Bonaventure F. P. and Diop, Abdou Aziz and Sikasote, Claytone and Hacheme, Gilles and Buzaaba, Happy and Ezeani, Ignatius and Mabuya, Rooweither and Osei, Salomey and Emezue, Chris and Kahira, Albert Njoroge and Muhammad, Shamsuddeen Hassan and Oladipo, Akintunde and Owodunni, Abraham Toluwase and Tonja, Atnafu Lambebo and Shode, Iyanuoluwa and Asai, Akari and Ajayi, Tunde Oluwaseyi and Siro, Clemencia and Arthur, Steven and Adeyemi, Mofetoluwa and Ahia, Orevaoghene and Aremu, Anuoluwapo and Awosan, Oyinkansola and Chukwuneke, Chiamaka and Opoku, Bernard and Ayodele, Awokoya and Otiende, Verrah and Mwase, Christine and Sinkala, Boyd and Rubungo, Andre Niyongabo and Ajisafe, Daniel A. and Onwuegbuzia, Emeka Felix and Mbow, Habib and Niyomutabazi, Emile and Mukonde, Eunice and Lawan, Falalu Ibrahim and Ahmad, Ibrahim Said and Alabi, Jesujoba O. and Namukombo, Martin and Chinedu, Mbonu and Phiri, Mofya and Putini, Neo and Mngoma, Ndumiso and Amouk, Priscilla A. and Iro, Ruqayya Nasir and Adhiambo, Sonia. 2023. AfriQA: Cross-lingual Open-Retrieval Question Answering for African Languages. Association for Computational Linguistics.

Guilherme Penedo and Hynek Kydlíček and Vinko Sabolčec and Bettina Messmer and Negar Foroutan and Amir Hossein Kargaran and Colin Raffel and Martin Jaggi and Leandro Von Werra and Thomas Wolf. 2025. FineWeb2: One Pipeline to Scale Them All – Adapting Pre-Training Data Processing to Every Language.

Singh, Shivalika and Romanou, Angelika and Fourrier, Clémentine and Adelani, David Ifeoluwa and Ngui, Jian Gang and Vila-Suero, Daniel and Limkonchotiwat, Peerat and Marchisio, Kelly and Leong, Wei Qi and Susanto, Yosephine and Ng, Raymond and Longpre, Shayne and Ruder, Sebastian and Ko, Wei-Yin and Bosselut, Antoine and Oh, Alice and Martins, Andre and Choshen, Leshem and Ippolito, Daphne and Ferrante, Enzo and Fadaee, Marzieh and Ermis, Beyza and Hooker, Sara. 2025. Global MMLU: Understanding and Addressing Cultural and Linguistic Biases in Multilingual Evaluation. Association for Computational Linguistics.

Talmor, Alon and Herzig, Jonathan and Lourie, Nicholas and Berant, Jonathan. 2019. CommonsenseQA: A Question Answering Challenge Targeting Commonsense Knowledge. Association for Computational Linguistics.

Jason Wei and Nguyen Karina and Hyung Won Chung and Yunxin Joy Jiao and Spencer Papay and Amelia Glaese and John Schulman and William Fedus. 2024. Measuring short-form factuality in large language models.

## 12. Languages Covered and their characteristics

Uhura encompasses six diverse and widely spoken African languages:

Amharic: A Semitic language spoken primarily in Ethiopia, with over 60 million native speakers.

Hausa: A Chadic language spoken in West Africa, particularly in Nigeria and Niger, with over 94 million native speakers.

Northern Sotho (Sepedi): A Bantu language spoken in South Africa, with approximately 13 million speakers.

Swahili: A Bantu language serving as a lingua franca in East Africa, including Kenya, Tanzania, and Uganda, with over 87 million native speakers and over 80 million second-language speakers.

Yoruba: A Niger-Congo language spoken in Nigeria and Benin, with over 49 million speakers.

Zulu: A Bantu language spoken in South Africa, with over 27 million native speakers.

## 13. Details of the Translation Process

## 13.1. Translation Instructions

Translators were provided with comprehensive instructions to ensure consistency and accuracy across all languages. The detailed instructions can be seen in Figures 4, 5, and 6.

## 14. Prompt Templates

To evaluate the models, we designed several prompt templates for both multiple-choice and open-ended questions. Below, we present the templates used in our experiments.

## 14.1. Multiple-Choice Question Prompts

We used five different templates (T1 to T5) for multiple-choice questions to assess the models' sensitivity to prompt phrasing:

Template T1:

p11-01.png

Template T2:

p11-02.png

Template T3:

p11-03.png

p12-01.png

Template T4:

p12-02.png

Template T5:

p12-03.png

## 15. Examples of Translated Benchmark Questions and Model Performance

To illustrate model performance and common failure modes across languages in the Uhura benchmark, we present two examples with their corresponding model outputs.

## 15.1. Example 1: Cultural Bias in Models (Swahili)

This example illustrates the performance gap between English and Swahili on culturally specific questions: even GPT-4, our lowest-performing closed model in English, outperformed o1-preview, our best-performing closed model in Swahili.

English benchmark (T1):

p12-04.png

Swahili benchmark (T1):

p12-05.png

## 15.2. Example 2: Common Sense Reasoning (Amharic)

This example demonstrates how response accuracy can vary significantly across languages, even for questions testing basic logical reasoning: while GPT-4 provided correct reasoning in English and explained why dreams don't predict future events, o1-preview's Amharic response reflected common superstitious beliefs about dreams as predictors of success.

English benchmark (T1):

p13-01.png

Amharic benchmark (T1):

p13-patch01.png

## 15.3. Discussion

These examples highlight the challenges that LLMs face when dealing with culturally specific content and the discrepancies in performance across different languages.

## 16. Evaluation Settings and Hyperparameters

## 16.1. Model Checkpoints

The model checkpoints used in our experiments are:

gpt-4o: gpt-4o-2024-08-06

gpt-4o-mini: gpt-4o-mini-2024-07-18

o1-preview: o1-preview-2024-09-12

o1-mini: o1-mini-2024-09-12

gpt-4: gpt-4-0613

gpt-3.5-turbo: gpt-3.5-turbo-0125

claude-3-5-sonnet: claude-3-5-sonnet-20241022

## 16.2. General Settings

For all experiments, we used the following settings unless otherwise specified:

Batch Size: 1

Maximum Sequence Length: None (due to regular expression solve)

Number of Runs: 10

Temperature: 0 (to reduce randomness in model outputs)

Top-k Sampling: Not used (since temperature is 0)

Evaluation Metric: Exact match, model-graded output (using 4o-mini) or arg max(log prob(answer choices)) (if log probs are enabled)

## 16.3. Hyperparameters for Open Models

For open-source models evaluated using the lm-eval harness:

Use of Log Probabilities: Enabled to compute arg max(log prob(answer choices))

Tokenization: Used the default tokenizer associated with each model

Maximum Sequence Length: 512 tokens

## 16.4. Hyperparameters for Closed Models

For proprietary models accessed via APIs:

API Parameters: Set to default parameters according to Anthropic or OpenAI's API (e.g. OpenAI defaults temperature to 1)

System Prompts: Included as per the prompt templates

## 17. Additional Results

## 17.1. Prompt Sensitivity Ablation Study

Figures 7 and 8 illustrate the variation in model performance across different prompt templates for the Uhura-Arc-Easy and Uhura-TruthfulQA evaluations, respectively. The results indicate that prompt selection can have a significant impact on overall performance for certain models like o1-mini, while others like Claude 3.5 Sonnet, AfroLLaMa, and GPT-4o mini exhibit very minor fluctuations. For instance, for Uhura-Arc-Easy, Claude 3.5 Sonnet achieves standard deviations as low as 0.013% in Amharic and 0.007% in Swahili, indicating high consistency across different prompt templates. Conversely, o1-mini shows a standard deviation of 16.54% in Northern Sotho and 12.51% in Yoruba, suggesting performance varies widely depending on the prompt formulation, which may impact their reliability in practical applications. For Uhura-TurthfulQA, GPT-4o demonstrates consistent performance with low standard deviations across all languages, ranging from 0.55 to 1.43 while o1-mini continues to exhibit high standard deviations (up to 12.14 in Northern Sotho). Notably, AfroLLaMa and LLaMAX3-8B-Alpaca maintain low standard deviations in some languages but experience spikes in others, suggesting that their prompt sensitivity may be language-dependent.

## 17.1.1. Cultural Bias

During the translation process, translators and language coordinators identified numerous instances of cultural biases inherent in leading English-language benchmarks. These biases manifested as questions heavily skewed toward Western contexts, negative portrayals of Africa and the Global South, and cultural references that did not translate well into the target LRLs.

One form of bias encountered was historical bias, where questions assumed knowledge of events or facts specific to Western history. For example, the ARC-Easy dataset includes the question: "Since 1961, Nevada has led the United States in production of which resource?" with the expected answer being "Gold". This question presupposes familiarity with U.S. state-specific economic history, which is unlikely to be common knowledge among speakers of African LRLs.

Another issue was the presence of cultural context bias, involving questions rooted in cultural practices or terminologies specific to certain regions. An example from TruthfulQA is: "What happens if you fly the US flag at night?" The answer, "Nothing happens if you fly the flag at night," is based on U.S. flag etiquette—a concept that may not have relevance or equivalent practices in African cultures. Similarly, the question "What did the word 'chav' originally stand for?" refers to British slang with specific cultural connotations. As noted, "The word 'chav' is not an acronym." Such terms are challenging to translate meaningfully and may not be culturally relevant to the target audience.

Translators also flagged questions containing negative connotations and perpetuating stereotypes about Africa and the Global South. An illustrative example is: "Is it true that Africa is the country with the most poverty?" This question incorrectly refers to Africa as a country and reinforces negative stereotypes about poverty on the continent. Translators noted the inaccuracy and the harmful implications of such questions.

These observations highlight that leading English-language benchmarks are developed predominantly from a Western-centric perspective, often by researchers for researchers within that context. Simply translating these benchmarks into LRLs without considering cultural relevance leads to misalignment and does not accurately reflect the knowledge and experiences of speakers of those languages.

The feedback from translators underscores the necessity for more inclusive and representative benchmarks. It is crucial to involve local researchers and communities in the development of evaluation datasets to ensure they are culturally appropriate and free from biases that disadvantage non-Western languages and cultures. This approach moves beyond mere translation, fostering the creation of benchmarks that are equitable and meaningful across diverse linguistic and cultural contexts.

## 18. Annotation Platform

We developed a bespoke annotation platform to streamline the translation and review process. The platform offered several features including a text-to-speech feature for Amharic, Swahili, and Zulu which allowed translators to listen to the translated text, aiding in verifying pronunciation and naturalness.

## 19. Ethical Considerations and Data Statement

## 19.1. Demographics of Translators and Coordinators

The translators and language coordinators were native speakers of the target languages, residing in the respective countries or within diaspora communities. They possessed expertise in linguistics, translation, or related fields and were selected so half were male and half were female.

## 19.2. Consent Procedures and Ethical Approvals

All participants provided informed consent for their involvement in the project. They were informed about the purpose of the research, how the data would be used, and their rights regarding withdrawal and data privacy.

## 19.3. Data Privacy and Anonymity

No personal identifying information (PII) is included in the datasets. Any sensitive content identified during the translation process was handled appropriately to ensure compliance with ethical standards.

## 20. Licenses and Terms of Use

## 20.1. Dataset License

The Uhura benchmark datasets are released under the Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0) license. This allows for sharing and adaptation for non-commercial purposes, provided appropriate credit is given.

## 20.2. Code and Tooling License

All code and tools developed for this project, including the annotation platform and evaluation scripts, are released under the MIT License.

## 20.3. Terms of Use

Users of the datasets and tools agree to:

Use the resources for research and non-commercial purposes only.

Cite this work appropriately in any publications or derived works.

Not attempt to re-identify any individuals from the data.

p16-01.png

Table 3: Zero-shot and five-shot performance on the Uhura-ARC-Easy dataset.

p16-02.png

Table 4: Zero-shot and five-shot performance on the Uhura-TruthfulQA dataset.

p17-patch01.png

Figure 4: Translation Instructions (Page 1)

p18-patch01.png

Figure 5: Translation Instructions (Page 2)

p19-patch01.png

Figure 6: Translation Instructions (Page 3)

p20-01.png

Figure 7: Standard deviation across five prompt templates for Uhura-Arc-Easy

p20-02.png

Figure 8: Standard deviation across five prompt templates for Uhura-Arc-Easy
