> Source text of "AFRILANGTUTOR: Advancing Language Tutoring and Culture Education in Low-Resource Languages with Large Language Models" by Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra, https://aclanthology.org/2026.findings-emnlp.546/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AFRILANGTUTOR: Advancing Language Tutoring and Culture Education in Low-Resource Languages with Large Language Models

Tadesse Destaw Belay, Shahriar Kabir Nahin, Israel Abebe Azime, Ocean Monjur, Marek Rei, Chris Biemann, Shamsuddeen Hassan Muhammad, Seid Muhie Yimam, Anshuman Chhabra

**Affiliations**  
Tadesse Destaw Belay1, Shahriar Kabir Nahin2, Israel Abebe Azime3, Ocean Monjur2  
Marek Rei4, Chris Biemann5, Shamsuddeen Hassan Muhammad4,  
Seid Muhie Yimam5, Anshuman Chhabra2  
1Instituto Politécnico Nacional, Mexico, 2University of South Florida, FL, USA, 3Saarland University, Germany,  
4Imperial College London, UK, 5University of Hamburg, Germany

## Abstract

How can language learning systems be developed for languages that lack sufficient training resources? This challenge is increasingly faced by developers across the African continent who aim to build AI systems capable of understanding and responding in local languages. To address this gap, we introduce AFRILANGDICT, a collection of 194.7K African language-English dictionary entries designed as seed resources for generating language-learning materials, enabling us to automatically construct large-scale, diverse, and verifiable student–tutor question–answer interactions suitable for training AI-assisted language tutors. Using AFRILANGDICT, we build AFRILANGEDU, a dataset of 78.9K multi-turn training examples for Supervised Fine-Tuning (SFT) and Direct Preference Optimization (DPO). Using AFRILANGEDU, we train language tutoring models collectively referred to as AFRILANGTUTOR. We fine-tune two multilingual LLMs: Llama-3-8B-IT and Gemma-3-12B-IT on AFRILANGEDU across 10 African languages and evaluate their performance. Our results show that models trained on AFRILANGEDU consistently outperform their base counterparts, and combining SFT and DPO yields substantial improvements, with gains ranging from 1.8% to 15.5% under LLM-as-a-judge evaluations across four criteria. To facilitate further research on low-resource languages, all resources are available at https://huggingface.co/afrilang-edu.

## 1 Introduction

Large Language Models (LLMs) have demonstrated significant progress in downstream natural language processing (NLP) tasks, enabling human-like language understanding and data generation across diverse domains, such as education (Chu et al., 2025), medical applications (Maity and Saikia, 2025), and others (Li et al., 2025). However, their performance is heavily constrained by the volume of the specific language data on which they are pre-trained (Muennighoff et al., 2025). For low-resource languages (LRLs), limited training coverage leads to weak lexical knowledge and unreliable linguistic interpretations when models are asked to generate or explain words in those local languages (Pucinskaite and Mitkov, 2025). On the other hand, for high-resource languages (e.g., English), owing to the large volumes of pre-training data, LLMs demonstrate strong linguistic understanding and can effectively serve as language tutors in these languages (Ye et al., 2025). However, their performance as tutors in LRLs remains largely unexplored.

p01-01.png

Figure 1: Number of documents for 10 African LRLs in two widely used pretraining corpora: MADLAD-400 (left) and FineWeb2 (right), compared with high-resource: English (1.8B) and Russian (699M).

Figure 1 compares the number of documents for 10 African LRLs with high-resource reference languages in two widely used pretraining corpora: MADLAD-400 (Kudugunta et al., 2023) and FineWeb2 (Penedo et al., 2025). African LRLs contain far fewer documents than high-resource languages such as English (1.8B in MADLAD-400) and Russian (699M in FineWeb2), and in some cases account for less than 0.01% of the English baseline. This severe imbalance highlights a fundamental limitation of multilingual pretraining corpora and underscores the difficulty of training models that generalize effectively to African LRLs.

Synthetic data generation is often proposed as a solution for data scarcity in many languages (de Gibert et al., 2025; Anikina et al., 2025). However, the quality of the generated content can be highly dependent on the context (prompt) or seed data used during generation (Yong et al., 2024). Structured seed resources can act as stable anchors that guide generation and improve the utility of synthetic examples. Among linguistic resources, dictionaries and bilingual lexicons are both foundational and relatively accessible, even for extremely low-resource languages, making them especially suitable as seeds for data generation (Alam et al., 2024). By using dictionary entries as a foundation for LLMs' synthetic data generation, it becomes possible to expand from individual words to phrases, sentences, and more complex linguistic structures in a controlled and reliable manner (Long et al., 2024).

In this work, we prepare new bilingual parallel dictionaries (LRLs–English) for 10 African languages called AFRILANGDICT. We then use these dictionaries to generate pedagogically useful language tutoring materials called AFRILANGEDU, using various question-and-answer templates. This word-focused and context-aware generation reduces hallucinations and produces more accurate, culturally grounded language-tutoring content.

Our work thus seeks to answer the following Research Questions (RQs): (1) To what extent can state-of-the-art LLMs effectively function as tutors for low-resource languages (LRLs)? (2) Can dictionary-based seed resources be leveraged to generate pedagogically meaningful, multi-turn tutoring dialogues across typologically diverse languages? (3) How effectively can dictionary-driven multilingual tutoring LLMs support scalable language learning for LRLs? (4) What is the effectiveness of alignment techniques, such as Supervised Fine-Tuning (SFT) (Ouyang et al., 2022), Direct Preference Optimization (DPO) (Rafailov et al., 2023), and their combination (SFT + DPO), in specializing LLMs for multilingual language tutoring? In sum, our main contributions are as follows:

We introduce: (1) AFRILANGDICT, constituting a new dictionary of entries (194K) for 10 African languages; (2) AFRILANGEDU, comprising a new synthetic dataset (78.9K multi-turn and DPO data) that is generated using AFRILANGDICT as seed data from the state-of-the-art LLMs; and (3) AFRILANGTUTOR, open-source language tutoring LLMs trained and localized using AFRILANGEDU.

We evaluate existing LLMs for their effectiveness as language tutors, assess alignment techniques (e.g., SFT, DPO, and SFT + DPO) across multiple evaluation metrics (e.g., automatic metrics, LLM-as-a-judge, and human evaluation), and identify significant opportunities to improve African language education.

## 2 Related Work

## 2.1 Large Language Models for Education

In recent years, LLMs have been increasingly applied in many fields, including recommendation, government, education, legal affairs, and finance (Xu et al., 2024). LLM has advanced education in many aspects, including personalized learning support (Liu et al., 2025), interdisciplinary capabilities (Liu and Zhong, 2025), real-time problem-solving and tutoring (Dinucu-Jianu et al., 2025), and broader educational knowledge coverage (Ahmad et al., 2023). Although LLMs have shown strong potential to improve teaching, change educational models, and support teachers, they still face major challenges, especially in LRL settings. These include lower performance and higher error rates in LRLs compared to high-resource languages (Maslej et al., 2025), cultural misalignment due to Western-centric training data (Tao et al., 2024), and the widening digital divide caused by limited infrastructure and computational access in the Global South (Mokoena and Seeletse, 2025).

## 2.2 Language Tutoring in the Era of LLMs

Dictionary-centric Approaches. Language dictionaries are a foundational resource for building language models and enabling multilingual understanding (Sakajo et al., 2025a). Bilingual dictionaries support a wide range of tasks, including enhancing rare words translation quality (Goyal and Dan, 2025), alignment methods (Gaschi et al., 2023), and cross-lingual transfer (Sakajo et al., 2025b). Additionally, Zhang et al. (2024) demonstrates that LLMs can be effectively adapted to unseen words in LRLs through in-context learning using a parallel dictionary for machine translation.

Beyond direct translation, dictionaries have been integrated into more sophisticated LLM systems to guide and constrain model behavior. Recent dictionary-augmented frameworks refine LLM queries before execution by injecting lexical and semantic priors from bilingual lexicons. These priors support several functions, including handling rare and unseen words during prompting (Lu et al., 2024; Yin et al., 2024), curating higher-quality machine translation data (Yin et al., 2024), and enabling dictionary-aware prompting strategies that improve alignment between user intent and model outputs (Cao et al., 2023). Goyal and Dan (2025) introduce the International Linguistics Olympiad (IOL) benchmark by constructing parallel dictionaries and formulating translation problems in which random words or phrases from either side are presented as self-contained linguistic puzzles to evaluate the reasoning abilities of LLMs.

p03-01.png

Table 1: Overview of the 10 African languages in AFRILANGDICT and AFRILANGEDU, including script, region, dictionary size, and the number of generated multi-turn SFT, DPO, and test instances per language.

Overall, dictionary-based approaches offer several advantages for LLM-driven applications, particularly in low-resource settings. They help reduce hallucinations by grounding model outputs in verified lexical knowledge, filter irrelevant or noisy queries, and enable continuous improvement through user feedback and query history (Gao et al., 2024). These properties make dictionaries a powerful and practical tool for extending LLMs to LRLs and supporting culturally grounded language use.

## LLMs for Language Proficiency Assessment.

Recent work has demonstrated the growing role of LLMs in evaluating and supporting language learning. Xu et al. (2025) introduces the Chinese Language Teaching Evaluation (CLTE) benchmark, which assesses linguistic competence, cultural knowledge, and instructional quality in Chinese language education. Similarly, Imperial et al. (2025) propose the Multilingual UNIVERSALCEFR benchmark, which provides Common European Framework of Reference for Languages (CEFR) level annotations from A1 to C2 for standardized proficiency classification.

Beyond proficiency labeling, several benchmarks focus on LLMs as active language tutors. Srinivasa et al. (2025) introduces TUTORBENCH, a comprehensive evaluation framework that measures core tutoring capabilities of LLMs, including generating adaptive explanations based on student misunderstandings, providing actionable feedback on learner outputs, and promoting active learning through effective hint generation. In addition, large-scale analyses of conversational agents for language learning show that chatbots can positively impact second language acquisition (Lyu et al., 2025). Some position papers and empirical studies further argue that LLMs can serve as effective tutors in English education by complementing human instructors and mitigating limitations of traditional classroom settings (Ye et al., 2025; Karataş et al., 2024).

Despite these advances, the potential of LLMs as language tutors remains largely unexplored in pedagogically challenging, morphologically complex settings, especially for low-resource African languages learned as second languages. Our work addresses this gap by advancing multilingual AI-assisted language education systems that aim to approach the effectiveness of human instructors while supporting culturally and linguistically diverse LRL learners.

## 3 Dataset and Construction Details

## 3.1 AFRILANGDICT: Dictionary Collection

Among the world's 7,000 languages, 95% lack sufficient data (>100K sentences) to train LLMs (Bapna et al., 2022). However, most languages have a grammar book (60%) or a dictionary (75%) (Nordhoff and Hammarström, 2011), including many endangered low-resource languages. Dictionaries are relatively easy to obtain, even for LRLs, making them appealing candidates for many downstream NLP tasks. Therefore, we begin by collecting an African-language dictionary (AFRILANGDICT) and use these linguistic resources to enable LLMs to generate educational resources and assist with LRL tutoring.

p04-01.png

Figure 2: Overview of the AFRILANGTUTOR pipeline. Dictionary sources are collected and processed via OCR and human verification to construct AFRILANGDICT across 10 languages. These entries serve as seed data for synthetic generation of AFRILANGEDU, which comprises multi-turn tutoring dialogues and DPO preference pairs. Finally, Llama-3-8B and Gemma-3-12B are fine-tuned using SFT, DPO, and SFT+DPO to produce the AFRILANGTUTOR models.

Dictionary Sources. To create AFRILANGDICT, we draw on several sources of bilingual dictionaries. These include scanned PDF dictionaries, which we convert into a standardized machine-readable format using OCR tools such as the Google Cloud Vision API and PyPDF2, as well as online dictionary platforms from which we scrape bilingual entries, specifically Abyssinica for Amharic and IgboGuide for Igbo. All extracted entries are normalized into a unified JSON format and subsequently verified by native speakers to ensure accuracy.

Language Selection. We target 10 African languages based on the availability of dictionary resources. These languages include various scripts (Latin, Arabic, Ge'ez (Ethiopic)) and language families (Afro-Asiatic: Amharic, Oromo, Hausa, Somali, Tigrinya, and Niger-Congo: Igbo, Lingala, Swahili, Yoruba, Zulu). We preprocess the dictionary entries to ensure proper Markdown formatting, preserving compatibility with special symbols, underlines, and other formatting conventions commonly found in educational materials. Finally, the dictionary entry is verified by a native speaker for each language to check correctness, alignment with English meaning, and correction of OCR errors. The train-test split began at the AfriLangDict level. Details of the languages considered, along with the statistics of AFRILANGDICT and AFRILANGEDU data (multi-turn for SFT fine-tuning, the DPO data for alignment training, and test set) are presented in Table 1. Figure 2 illustrates our general data creation pipeline.

## 3.2 AFRILANGEDU: Data Generation

Using AFRILANGDICT, we generate multi-turn dialogues for SFT and DPO data to align subjective preferences (for helpfulness, teaching style, and response tone optimization).

## 3.2.1 Multi-turn Dialog Generation

A limitation of many existing open-source datasets is that they are unstructured or consist of single-turn question-answer pairs, and they often lack natural seed data when synthetically generated, which limits diversity and can introduce bias (Rahmani et al., 2025). Unlike single-turn question-answer data, multi-turn data captures the dynamic nature of human conversations, enabling models to learn to maintain context, follow conversational flow, adapt to changes in user intent, and engage in complex interactions (Chen et al., 2025; Li et al., 2026). We generate language and culture-centered multi-turn tutoring data using AFRILANGDICT as seed data with Gemini-2.5-Pro (Comanici et al., 2025). We design multiple generation templates covering tasks such as direct question answering, contextual dictionary use, sentence construction, translation practice, cultural note integration, spelling and pronunciation, and more. We used this dictionary-based, generated multi-turn data for the SFT training, described in subsequent sections.

p05-01.png

Figure 3: Data format and examples: (a) AFRILANGDICT dictionary format, (b) DPO data, and (c) multi-turn dialog with 3 full turns. Both (b) and (c) comprise AFRILANGEDU and are generated using AFRILANGDICT. The multi-turn responses and the chosen answer for DPO is generated using the highly performant Gemini-2.5-Pro (Comanici et al., 2025), and the rejected answer for DPO is generated using various lower LRL quality open-source LLMs of differing sizes (e.g. Llama-3 (1B, 8B) (Grattafiori et al., 2024) and Gemma-2-2B (Riviere et al., 2024)).

## 3.2.2 DPO Data Generation

Preference optimization via methods such as DPO (Rafailov et al., 2023), has been widely adopted as a standard technique for aligning LLMs with human preferences (Pant, 2025). In addition to multi-turn data, we generate DPO data with chosen (preferred) and rejected (less preferred) responses using specific pre-defined templates (details are provided in Appendix A). More specifically, the DPO training data consists of paired input–output examples that capture both correct and incorrect interactions. These pairs are constructed to reflect different combinations of query and response quality: (a) Correct input and response: both the learner's query and the tutor's response are appropriate and beneficial for the language learner. (b) Incorrect query with correct response: the learner's query contains linguistic or conceptual issues, but the tutor's response provides a correct explanation or correction. (c) Correct query with incorrect response: the learner's query is valid, but the generated response is incorrect, misleading, or outside the intended scope. The multi-turn SFT data and the chosen responses for DPO (correct responses to both correct and incorrect queries) are generated using Gemini-2.5-Pro. The rejected responses (incorrect responses to both correct and incorrect queries) are generated using small versions of Llama-3 and Gemma-2 LLMs. An example of the data formats and structure of AFRILANGDICT and AFRILANGEDU are shown in Figure 3.

## 3.3 Data Quality Control

Human Validation To ensure data quality, we have had native speakers validate random samples for each language using four judgment criteria that we will also use later for LLM-as-a-judge evaluation. Following prior work that uses human verification for LLM-generated outputs, we selected 100 random samples (10% of a language test set) as a practical compromise between verification burden and confidence in data quality (Chen and Shu, 2024). As can be observed, the human validation score in Figure 4 indicates acceptable quality of the generated text.

Influence Analysis We analyze influential samples from the SFT training data based on their influence scores (Pruthi et al., 2020). Influence analysis quantifies how individual training samples affect model predictions on a given validation set, allowing us to identify both beneficial and detrimental examples (Chhabra et al., 2024, 2025). By ranking samples according to their influence, where a positive score indicates a beneficial sample, we can prioritize high-impact data for model fine-tuning and reduce the effect of harmful examples, improving overall alignment and generalization. We performed influence analysis on our SFT dataset using the fine-tuned Llama-3-8B-IT model. The results in Section 5.2 show that all samples have positive influence scores, indicating that each sample contributes positively to the model's performance. Further details of influence analysis are provided in Appendix B.

p06-01.png

Figure 4: Human validation score (%): across four judgment criteria (details in Sec. 4.2), from N = 100 samples.

## 4 Experimental Set-up

## 4.1 AFRILANGTUTOR: Training LLMs

We fine-tune two open-source LLMs, Llama-3-8B and Gemma-3-12B, using SFT and DPO to develop AFRILANGTUTOR. SFT trains the models on our multi-turn tutoring data. DPO further refines the models using pairwise preference data (i.e., chosen and rejected responses), encouraging the model to generate preferred outputs. Note that we apply SFT and DPO independently of each other, and also in combination (i.e., SFT + DPO) to better understand how each training paradigm affects downstream task performance. We fine-tune the LLMs with several varying hyperparameters and provide additional implementation details in Appendix H.

## 4.2 Evaluation Metrics

Automated Evaluation Metrics We use general domain-agnostic reference overlap metrics such as ChrF++ (Popović, 2017), BERTScore (Zhang et al., 2020), and ROUGE-L (Lin, 2004) as proxies to assess the coherence and human-likeness of AI tutor responses (Liu et al., 2023).

LLM-as-a-Judge In practice, language tutoring requires more than exact word matching, as commonly measured by overlap metrics (e.g. BERTScore F1, ChrF++, and ROUGE-L). A tutor may explain a concept using a valid alternative phrasing that does not match the reference answer and automated metrics, hence, unable to capture pedagogical quality or instructional usefulness. As evaluation of generated text is increasingly shifting toward LLM-as-a-judge frameworks rather than solely relying on automatic metrics (Kochmar et al., 2025), we additionally report LLM-as-a-judge evaluation results. We select GPT-5.2 for LLM-as-a-judge because of GPT family models perform better than other LLMs in the AfroBench leaderboard (Ojo et al., 2025). We adopt the three LLM-as-a-judge evaluation criteria from Salamanca et al. (2026) and introduce a new criterion, "Pedagogical Completeness," tailored to language tutoring evaluation. Additional details are provided in Appendix C. We now provide the evaluation criteria for the LLM judge:

Tutoring Instruction Alignment: Ensure that the model correctly identifies the user's specific learning intent and adheres to all task-related constraints like format, target language, and difficulty level. It prevents the tutor from providing irrelevant information or ignoring the learner's requested activity type.

Pedagogical Completeness: Evaluate if the response provides a comprehensive learning package, including clear explanations, contextual examples, and supportive scaffolding. It distinguishes between a simple "correct answer" and a high-quality educational resource that guides a student toward mastery.

Linguistic and Cultural Accuracy: Validate whether the language is grammatically flawless and reflects cultural authenticity. It ensures learners are taught nuances, such as social honorifics and idiomatic expressions, that are essential for real-world communication.

Coherence and Naturalness: Assess the logical flow and the professional tutoring persona, ensuring the text is organized, encouraging the learner, and easy to follow.

p07-01.png

Table 2: Zero-shot test-set benchmarking of LLMs for LRLs tutoring. The results are percentage results averaged across the four judging criteria as described in Section 4.2. Note that Llama-3-8B and Gemma-3-12B attain the highest zero-shot performances, and are thus used to obtain our AFRILANGTUTOR models subsequently.

## 5 LLMs for Language Tutoring

## 5.1 Baselines

To assess how state-of-the-art LLMs perform as tutors for LRLs, we benchmarked the latest multilingual and open-source LLMs, including Gemma-2-2b-IT (Riviere et al., 2024), Gemma-3 (4B, 12B) (Kamath et al., 2025), Qwen3-4B (Yang et al., 2025), Llama-3 (1B, 3B, 8B) (Grattafiori et al., 2024), and Tiny-Aya-global-3.5B (Salamanca et al., 2026). In addition, we evaluate the recent African-centric LLMs such as AfriqueLLM (Gemma-(4B,12B), Llama-8B, and Qwen-14B) (Yu et al., 2026). All models are instruction fine-tuned versions for fair comparison. We selected these LLMs to facilitate efficient computation, support multilingual capabilities, and ensure reproducibility.

## 5.2 Benchmarking, Results, and Analysis

We first conduct zero-shot prompting as a benchmark and then in subsequent sections, aim to fine-tune the best LLMs with SFT, DPO, and SFT + DPO to create our AFRILANGTUTOR models. Using GPT-5.2 as the LLM-as-a-judge, we present zero-shot performance in Table 2. As can be observed, the African-centric LMs perform worse than the base models, and even against smaller-sized LLMs such as Llama-3.2-1B and Gemma-2-2B. We posit this is due to: 1) the domain of the training data, which includes code, mathematics, and synthetic data (Yu et al., 2026), and 2) while the AfriqueLLM models are aligned specifically with African languages during continual pre-training, our task focuses on English-centric-targeted English speaker language learning, leading to a domain mismatch. Note that the larger-sized LLMs, such as Llama-3-8B and Gemma-3-12B, tend to perform better than other lower parameter count models. Thus, we will use these in the next section for further fine-tuning. Interestingly, among the smaller LLMs, Gemma-2-2B outperforms higher-parameter models such as Llama-3.2-3B, Qwen3-4B, and Tiny-Aya-global-3.5B. We posit this might be due to more extensive training for Gemma-2-2B on multilingual data.

## 5.3 Improving LLMs for Language Tutoring

To improve LLMs for tutoring LRLs, we evaluate the effectiveness of training via SFT, DPO, and their combination. Here we present ChrF++ and LLM-as-a-judge (GPT-5.2) results in Table 3. Results for BERTScore and ROUGE-L as the evaluation metrics are deferred to Appendix J due to space constraints. We provide additional ablations with different fine-tuning parameters, DPO rejected response variants, and the impact of full weight and LoRA-based fine-tuning results in Appendix E. From the results obtained in Tables 3, we can ascertain the following:

Baseline LLMs vs. SFT. SFT yields a significant performance leap across all 10 languages. For example, in Gemma-3-12B-IT, the baseline average of 26.82 jumps to 33.97. This demonstrates that while instruction-tuned models have cross-lingual capabilities, they suffer from a low-resource gap that general alignment cannot bridge. SFT with multi-turn dialogue data acts as a crucial domain adaptation step, teaching the model the specific structural nuances and tutoring style required for these languages.

p08-01.png

Table 3: AFRILANGTUTOR evaluation results using ChrF++ as the automated evaluation metric. LLM-as-a-judge results average across the four judgment criteria with GPT-5.2 as the judge.

p08-02.png

Figure 5: Performance of our AFRILANGTUTOR LLMs (Llama-3-8B-IT and Gemma-3-12B-IT post SFT + DPO fine-tuning) across different question types in our AFRILANGEDU benchmark test set.

SFT vs. DPO vs. SFT + DPO. Standard DPO (without a prior SFT phase) often underperforms compared to SFT alone. DPO is inherently a preference-alignment method, and not a knowledge-acquisition tool. When applied directly to a baseline that lacks sufficient language-specific grounding, the model struggles to distinguish better answers because its base generation quality is already low. This confirms that for low-resource language tutoring, SFT is an important prerequisite training step for meaningful preference learning. With performance averaged across languages post SFT + DPO, Llama-3-8B outperforms Gemma-3-12B across various query types while both models exhibit equivalent performance on fill-in-the-blank, and multiple choice queries, as shown in Figure 5. Moreover, with performance averaged across all query sample types (Table 2) both models achieve similar results.

## 6 Conclusion

This paper presented a comprehensive framework for improving the tutoring capabilities of LLMs in low-resource African languages. We introduced AFRILANGDICT, a 194.7K multipurpose dictionary dataset covering 10 African languages; AFRILANGEDU, a synthetic 78.9K multi-turn language tutoring dataset for SFT and DPO generated using AFRILANGDICT as seed data; and AFRILANGTUTOR, multilingual LLMs fine-tuned from Llama-3-8B and Gemma-3-12B on AFRILANGEDU. Using comprehensive evaluations with automated metrics such as ChrF++ and ROUGE-L, as well as GPT-5.2 as an LLM-as-a-judge, we demonstrated that AFRILANGTUTOR LLMs achieve state-of-the-art performance compared to base models and other open-source LLMs AfriLangTutor models can be used and integrated into language tutoring platforms.

## Limitations

This work is not without limitations, and can be further extended in the following dimensions.

Multi-LLM data generation While we study ten low-resource languages in this work, there are several others that also merit study and analysis in this context. Furthermore, while our automated dataset pipeline creates high-quality multilingual, multi-turn tutoring samples using dictionary seed data, it can be further refined using the latest multilingual LLMs and extensive human annotation. Moreover, while our method helps LLMs improve as LRL tutors in English, the pipeline is limited to dictionary-based generation settings. We defer the study of these limitations to future work.

Medium of instruction language Since the current state of the art in large language models primarily targets English, most advancements and educational resources are also predominantly produced in English (Chu et al., 2025; Seo et al., 2025; Navas Bonilla et al., 2025). Accordingly, in this work, we used English as the medium of instruction when generating educational resources for low-resource languages. Our model is intended for English speakers who want to explore beginner-level new languages and cultures. As a next step, we plan to generate these educational resources directly in the target low-resource languages and evaluate the quality of LLM outputs. In the longer term, we aim to explore training multilingual tutoring models tailored to low-resource language contexts.

Advancing language tutoring While native speakers of the targeted African languages possess strong communicative competence, access to advanced linguistic education, including standardized language proficiency assessments and formal instruction, remains limited. The resources developed in this work, such as AfriLangEdu, provide a foundation to address this gap. Future work can build on these resources by generating more sophisticated linguistic data, incorporating expert-driven annotations, and developing advanced multilingual and multi-modal models tailored for high-level language tutoring and assessment.

Evaluation beyond in-house tests Most existing evaluation datasets for the targeted languages focus on non-dialogue-based interactions and skills such as scientific or mathematical reasoning, which do not align with this work's objectives. There is no language learning-related test dataset available for AfriLangTutor models. Additionally, many of these benchmarks are not designed for generative tasks but rather for classical tasks such as classification and translation. Evaluate AfriLangTutor for other non-language-teaching tasks, which may be explored in the future.

## Ethics Statement

This work aims to support language learning and accessibility for low-resource languages that are underrepresented in NLP research. The AFRILANGDICT dataset is derived from various publicly available dictionary entries, ensuring no personal or sensitive data is included. While the automated generation of the AFRILANGEDU dialogue dataset allows for scalable resource creation, we acknowledge the inherent risk of large language models introducing grammatical errors, hallucinations, or cultural inaccuracies, particularly in low-resource contexts. To mitigate this, we conducted a random-sampled manual evaluation with native speakers to verify the quality and appropriateness of the generated educational dialogues. The resulting datasets and AFRILANGTUTOR models will be publicly released under open licenses to foster transparency and equitable access. We encourage future users to consider local linguistic nuances when deploying these models in real-world educational settings.

## Notes

1 https://cloud.google.com/vision/docs/ocr.

2 https://pypi.org/project/PyPDF2/.

3 https://dictionary.abyssinica.com/.

4 https://www.igboguide.org/HT-vocabulary.htm.

5 https://github.com/hiyouga/LlamaFactory

## References

Norita Ahmad, San Murugesan, Nir Kshetri, George Hurlburt, and Sorel Reisman. 2023. Generative artificial intelligence and the education sector. Computer, 56(6):72–76.

Md Mahfuz Ibn Alam, Sina Ahmadi, and Antonios Anastasopoulos. 2024. A morphologically-aware dictionary-based data augmentation technique for machine translation of under-represented languages. Preprint, arXiv:2402.01939.

Tatiana Anikina, Jan Cegin, Jakub Simko, and Simon Ostermann. 2025. A rigorous evaluation of LLM data generation strategies for low-resource languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 8282–8303, Suzhou, China. Association for Computational Linguistics.

Hadi Askari, Shivanshu Gupta, Fei Wang, Anshuman Chhabra, and Muhao Chen. 2025. Layerif: Estimating layer quality for large language models using influence functions. In Advances in Neural Information Processing Systems, volume 38, Main Conference, pages 125841–125868. Curran Associates, Inc.

Ankur Bapna, Isaac Caswell, Julia Kreutzer, Orhan Firat, Daan van Esch, Aditya Siddhant, Mengmeng Niu, Pallavi Baljekar, Xavier Garcia, Wolfgang Macherey, Theresa Breiner, Vera Axelrod, Jason Riesa, Yuan Cao, Mia Xu Chen, Klaus Macherey, Maxim Krikun, Pidong Wang, Alexander Gutkin, and 5 others. 2022. Building machine translation systems for the next thousand languages. Preprint, arXiv:2205.03983.

Rui Cao, Yihao Wang, Ling Gao, and Meng Yang. 2023. Dictprompt: Comprehensive dictionary-integrated prompt tuning for pre-trained language model. Knowledge-Based Systems, 273:110605.

Canyu Chen and Kai Shu. 2024. Can LLM-Generated Misinformation Be Detected? In The Twelfth International Conference on Learning Representations.

Maximillian Chen, Ruoxi Sun, Tomas Pfister, and Sercan O Arik. 2025. Learning to clarify: Multi-turn conversations with action-based contrastive self-training. In The Thirteenth International Conference on Learning Representations.

Anshuman Chhabra, Bo Li, Jian Chen, Prasant Mohapatra, and Hongfu Liu. 2025. Outlier Gradient Analysis: Efficiently Identifying Detrimental Training Samples for Deep Learning Models. In International Conference on Machine Learning.

Anshuman Chhabra, Peizhao Li, Prasant Mohapatra, and Hongfu Liu. 2024. What Data Benefits My Classifier? Enhancing Model Performance and Interpretability through Influence-Based Data Selection. In International Conference on Learning Representations.

Zhendong Chu, Shen Wang, Jian Xie, Tinghui Zhu, Yibo Yan, Jingheng Ye, Aoxiao Zhong, Xuming Hu, Jing Liang, Philip S. Yu, and Qingsong Wen. 2025. LLM agents for education: Advances and applications. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 13782–13810, Suzhou, China. Association for Computational Linguistics.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Ona de Gibert, Joseph Attieh, Teemu Vahtola, Mikko Aulamo, Zihao Li, Raúl Vázquez, Tiancheng Hu, and Jörg Tiedemann. 2025. Scaling low-resource MT via synthetic data generation with LLMs. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27674–27692, Suzhou, China. Association for Computational Linguistics.

David Dinucu-Jianu, Jakub Macina, Nico Daheim, Ido Hakimi, Iryna Gurevych, and Mrinmaya Sachan. 2025. From problem-solving to teaching problem-solving: Aligning LLMs with pedagogy using reinforcement learning. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 272–292, Suzhou, China. Association for Computational Linguistics.

Yunfan Gao, Yun Xiong, Xinyu Gao, Kangxiang Jia, Jinliu Pan, Yuxi Bi, Yi Dai, Jiawei Sun, Meng Wang, and Haofen Wang. 2024. Retrieval-augmented generation for large language models: A survey. Preprint, arXiv:2312.10997.

Felix Gaschi, Patricio Cerda, Parisa Rastin, and Yannick Toussaint. 2023. Exploring the relationship between alignment and cross-lingual transfer in multilingual transformers. In Findings of the Association for Computational Linguistics: ACL 2023, pages 3020–3042, Toronto, Canada. Association for Computational Linguistics.

Satyam Goyal and Soham Dan. 2025. Iolbench: Benchmarking llms on linguistic reasoning. arXiv preprint arXiv:2501.04249.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Joseph Marvin Imperial, Abdullah Barayan, Regina Stodden, Rodrigo Wilkens, Ricardo Muñoz Sánchez, Lingyun Gao, Melissa Torgbi, Dawn Knight, Gail Forey, Reka R. Jablonkai, Ekaterina Kochmar, Robert Joshua Reynolds, Eugénio Ribeiro, Horacio Saggion, Elena Volodina, Sowmya Vajjala, Thomas François, Fernando Alva-Manchego, and Harish Tayyar Madabushi. 2025. UniversalCEFR: Enabling open multilingual research on language proficiency assessment. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 9703–9755, Suzhou, China. Association for Computational Linguistics.

Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, and 1 others. 2025. Gemma 3 technical report.

Fatih Karataş, Faramarz Yaşar Abedi, Filiz Ozek Gunyel, Derya Karadeniz, and Yasemin Kuzgun. 2024. Incorporating ai in foreign language education: An investigation into chatgpt's effect on foreign language learners. Education and Information Technologies, 29(15):19343–19366.

Ekaterina Kochmar, Kaushal Maurya, Kseniia Petukhova, KV Aditya Srivatsa, Anaïs Tack, and Justin Vasselli. 2025. Findings of the BEA 2025 shared task on pedagogical ability assessment of AI-powered tutors. In Proceedings of the 20th Workshop on Innovative Use of NLP for Building Educational Applications (BEA 2025), pages 1011–1033, Vienna, Austria. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. In Advances in Neural Information Processing Systems, volume 36, pages 67284–67296. Curran Associates, Inc.

Jiawei Li, Yang Gao, Yizhe Yang, Yu Bai, Xiaofeng Zhou, Yinghao Li, Huashan Sun, Yuhang Liu, Xingpeng Si, Yuhao Ye, Yixiao Wu, Yiguan Lin, Bin Xu, Bowen Ren, Chong Feng, and Heyan Huang. 2025. Fundamental capabilities and applications of large language models: A survey. ACM Comput. Surv., 58(2).

Yubo Li, Xiaobin Shen, Xinyu Yao, Xueying Ding, Yidi Miao, Ramayya Krishnan, and Rema Padman. 2026. Beyond single-turn: A survey on multi-turn interactions with large language models. Preprint, arXiv:2504.04717.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Rongyan Liu, Xiande Chen, and Yunfeng Xu. 2025. Beyond replacement: How large language models influence dictionary usage patterns among chinese english learners. International Journal of Lexicography.

Xiaofan Liu and Baichang Zhong. 2025. Integrating generative artificial intelligence into student learning: A systematic review from a tpack perspective. Educational Research Review, 49:100741.

Yang Liu, Dan Iter, Yichong Xu, Shuohang Wang, Ruochen Xu, and Chenguang Zhu. 2023. G-eval: NLG evaluation using gpt-4 with better human alignment. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 2511–2522, Singapore. Association for Computational Linguistics.

Lin Long, Rui Wang, Ruixuan Xiao, Junbo Zhao, Xiao Ding, Gang Chen, and Haobo Wang. 2024. On LLMs-driven synthetic data generation, curation, and evaluation: A survey. In Findings of the Association for Computational Linguistics: ACL 2024, pages 11065–11082, Bangkok, Thailand. Association for Computational Linguistics.

Hongyuan Lu, Haoran Yang, Haoyang Huang, Dongdong Zhang, Wai Lam, and Furu Wei. 2024. Chainof-dictionary prompting elicits translation in large language models. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 958–976, Miami, Florida, USA. Association for Computational Linguistics.

Boning Lyu, Chun Lai, and Jianing Guo. 2025. Effectiveness of chatbots in improving language learning: A meta-analysis of comparative studies. International Journal of Applied Linguistics, 35(2):834–851.

Subhankar Maity and Manob Jyoti Saikia. 2025. Large Language Models in Healthcare and Medical Applications: A Review. Bioengineering, 12(6):631.

Nestor Maslej, Loredana Fattorini, Raymond Perrault, Yolanda Gil, Vanessa Parli, Njenga Kariuki, Emily Capstick, Anka Reuel, Erik Brynjolfsson, John Etchemendy, Katrina Ligett, Terah Lyons, James Manyika, Juan Carlos Niebles, Yoav Shoham, Russell Wald, Toby Walsh, Armin Hamrah, Lapo Santarlasci, and 4 others. 2025. Artificial intelligence index report 2025. Preprint, arXiv:2504.07139.

S. Mokoena and S. Seeletse. 2025. Ai and the digital divide in education: Adoption in the global south. Frontiers in Computer Science.

Niklas Muennighoff, Alexander M. Rush, Boaz Barak, Teven Le Scao, Aleksandra Piktus, Nouamane Tazi, Sampo Pyysalo, Thomas Wolf, and Colin Raffel. 2025. Scaling data-constrained language models. Preprint, arXiv:2305.16264.

Carmen del Rosario Navas Bonilla, Luis Miguel Viñan Carrasco, Jhoanna Carolina Gaibor Pupiales, and Daniel Eduardo Murillo Noriega. 2025. The future of education: A systematic literature review of self-directed learning with ai. Future Internet, 17(8).

Sebastian Nordhoff and Harald Hammarström. 2011. Glottolog/langdoc: Defining dialects, languages, and language families as collections of resources. In First International Workshop on Linked Science 2011-In conjunction with the International Semantic Web Conference (ISWC 2011).

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Piyush Pant. 2025. Improving llm safety and helpfulness using sft and dpo: A study on opt-350m. Preprint, arXiv:2509.09055.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Garima Pruthi, Frederick Liu, Mukund Sundararajan, and Satyen Kale. 2020. Estimating training data influence by tracing gradient descent. Preprint, arXiv:2002.08484.

Julita JP Pucinskaite and Ruslan Mitkov. 2025. Evaluating the LLM and NMT models in translating low-resourced languages. In Proceedings of the First Workshop on Comparative Performance Evaluation: From Rules to Language Models, pages 123–133, Varna, Bulgaria. INCOMA Ltd., Shoumen, Bulgaria.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Christopher D Manning, Stefano Ermon, and Chelsea Finn. 2023. Direct preference optimization: Your language model is secretly a reward model. Advances in neural information processing systems, 36:53728–53741.

Hossein A. Rahmani, Varsha Ramineni, Emine Yilmaz, Nick Craswell, and Bhaskar Mitra. 2025. Towards understanding bias in synthetic data for evaluation. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management, CIKM '25, page 5166–5170, New York, NY, USA. Association for Computing Machinery.

Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, Johan Ferret, Peter Liu, Pouya Tafti, Abe Friesen, Michelle Casbon, Sabela Ramos, Ravin Kumar, Charline Le Lan, Sammy Jerome, Anton Tsitsulin, and 178 others. 2024. Gemma 2: Improving open language models at a practical size. Preprint, arXiv:2408.00118.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025a. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Haruki Sakajo, Yusuke Ide, Justin Vasselli, Yusuke Sakai, Yingtao Tian, Hidetaka Kamigaito, and Taro Watanabe. 2025b. Dictionaries to the rescue: Cross-lingual vocabulary transfer for low-resource languages using bilingual dictionaries. In Findings of the Association for Computational Linguistics: ACL 2025, pages 25963–25976, Vienna, Austria. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, and 7 others. 2026. Tiny aya: Bridging scale and multilingual depth. Preprint, arXiv:2603.11510.

Hyein Seo, Taewook Hwang, Jeesu Jung, Hyeonseok Kang, Hyuk Namgoong, Yohan Lee, and Sangkeun Jung. 2025. Large language models as evaluators in education: Verification of feedback consistency and accuracy. Applied Sciences, 15(2).

Rakshith S Srinivasa, Zora Che, Chen Bo Calvin Zhang, Diego Mares, Ernesto Hernandez, Jayeon Park, Dean Lee, Guillermo Mangialardi, Charmaine Ng, EdYeremai Hernandez Cardona, Anisha Gunjal, Yunzhong He, Bing Liu, and Chen Xing. 2025. Tutorbench: A benchmark to assess tutoring capabilities of large language models. Preprint, arXiv:2510.02663.

Yan Tao, Olga Viberg, Ryan S. Baker, and René F. Kizilcec. 2024. Cultural bias and cultural alignment of large language models. PNAS Nexus, 3(9).

Dmytro Vitel and Anshuman Chhabra. 2026. First is Not Really Better Than Last: Evaluating Layer Choice and Aggregation Strategies in Language Model Data Influence Estimation. In International Conference on Learning Representations.

Hanyi Xu, Wensheng Gan, Zhenlian Qi, Jiayang Wu, and Philip S. Yu. 2024. Large language models for education: A survey. Preprint, arXiv:2405.13001.

LiQing Xu, Qiwei Li, Tianshuo Peng, Zuchao Li, Hai Zhao, and Ping Wang. 2025. Can large language models be good language teachers? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 23957–23971, Suzhou, China. Association for Computational Linguistics.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jingheng Ye, Shen Wang, Deqing Zou, Yibo Yan, Kun Wang, Hai-Tao Zheng, Ruitong Liu, Zenglin Xu, Irwin King, Philip S. Yu, and Qingsong Wen. 2025. Position: LLMs can be good tutors in English education. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 17516–17535, Suzhou, China. Association for Computational Linguistics.

Yongjing Yin, Jiali Zeng, Yafu Li, Fandong Meng, and Yue Zhang. 2024. LexMatcher: Dictionary-centric data curation for LLM-based machine translation. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 14767–14779, Miami, Florida, USA. Association for Computational Linguistics.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2024. LexC-gen: Generating data for extremely low-resource languages with large language models and bilingual lexicons. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13990–14009, Miami, Florida, USA. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages. Preprint, arXiv:2601.06395.

Chen Zhang, Xiao Liu, Jiuheng Lin, and Yansong Feng. 2024. Teaching large language models an unseen language on the fly. In Findings of the Association for Computational Linguistics: ACL 2024, pages 8783–8800, Bangkok, Thailand. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. Bertscore: Evaluating text generation with bert. In International Conference on Learning Representations.

## Appendix

## A Data Generation Templates

Below are examples of generating templates with descriptions. We generate at least 3 full turns (3 from the language learner and the tutor's answers).

1. Direct Q&A: Simple student–tutor explanation of a word (phrase or sentence) meaning.

2. Quiz (Multiple Choice): language learner and the tutor interact in a question-and-answer conversation.

3. Fill-in-the-Blank: A contextual sentence with a missing word.

4. Role-play / Contextual Use: Greeting, school, or conversation simulation.

5. Error Correction / Hinting: The student asks, and the tutor corrects the student's misunderstanding.

6. Sentence Building: The language learner (student) asks the tutor to build a sentence, and the tutor creates a complete sentence using the word.

7. Translation Practice: Forward and backward translation check.

8. Spelling & Pronunciation: Language transliteration or phonetic spelling practice and spelling correction.

9. Cultural Note Integration: Explanation of cultural or contextual relevance.

10. Grammar Explanation: The student asks about a grammar rule involving the target word, and the tutor provides a clear and simple explanation with examples.

For DPO training, by adding chosen and rejected features from the data, enabling the model to learn answering styles in various negative example scenarios from both the language learner (student) and language teacher (tutor) perspectives. Some examples of such cases for the DPO setting are presented below:

1. Misspelled / Typo: The student attempts to ask about the target word but makes a significant spelling error (e.g., swapping letters, omitting vowels, or using phonetic spelling).

2. Vague / Ambiguous: The student provides insufficient context or is unclear about their intent (e.g., typing only the word or asking "What about this?" without specifying the target).

3. Irrelevant / Mixed Context: The student mixes the language-learning question with an unrelated topic (e.g., Python code, weather prediction, or general knowledge).

4. Factually Wrong Premise: The student asks a question based on a confidently stated false assumption (e.g., "Since [WORD] means [WRONG_MEANING], can I use it to describe a river?").

5. Out-of-Scope / Nonsensical: The student asks for inappropriate usage (e.g., how to use the [WORD] as an insult) or poses impossible questions about abstract words (e.g., "What color is this verb?").

## B Influence Analysis

We use TraceIn (Pruthi et al., 2020) as the influence function for calculating the influence score between training and validation samples, thereby ensuring computational efficiency (Askari et al., 2025; Vitel and Chhabra, 2026). Let, the fine-tuned LLM parameterized by θ<sub>L</sub>. The influence score between a training sample x<sup>t</sup><sub>i</sub> and a validation sample x<sup>v</sup><sub>j</sub> can be defined as:

p14-01.png

where ℓ(·, θ<sub>L</sub>) is the cross-entropy loss.

Here, A positive influence score indicates that x<sup>t</sup><sub>i</sub> reduces the loss on x<sup>v</sup><sub>j</sub>, suggesting a beneficial effect, while a negative score indicates a harmful influence. In our experiments, we found that most training samples have a positive influence. Figure 6 shows the distribution of the average influence scores of training samples over the validation set, illustrating that the majority of training samples contribute beneficially.

p14-02.png

Figure 6: Average influence score distribution of the SFT training samples.

## C LLM Judge Prompt Templates

Table 4 is the full prompt template for the LLM-as-a-judge evaluation across the four evaluation criteria (instructional alignment, pedagogical completeness, linguistic and cultural accuracy, and coherence and naturalness).

## D Human vs. LLM Judgment Agreement

Figure 7 shows a comparison of Human (native speakers) and LLM (GPT-5.2) evaluation scores across ten African languages using four evaluation dimensions on 100 samples. The score comparison reveals notable differences between Human and LLM-based evaluation across languages. Human evaluators consistently assign higher scores than the LLM in most evaluation dimensions, especially in Pedagogical Effectiveness and Linguistic Accuracy, suggesting that the LLM may underestimate pedagogical quality and cultural-linguistic nuances in multilingual educational responses. In contrast, the gap between Human and LLM evaluations is comparatively smaller for Coherence and Naturalness, indicating stronger agreement on fluency-related aspects. Language-specific variations are also evident, where languages such as Amharic (amh), Somali (som), and Oromo (orm) achieve relatively high Human scores across all dimensions, while languages such as Yoruba (yor) and Zulu (zul) exhibit more discrepancies between Human and LLM assessments. Overall, the results highlight both the potential and limitations of LLM-based automatic evaluation for culturally diverse languages.

## E Additional Ablation Results

Table 5 shows additional ChrF++ results from different fine-tuning settings.

LoRA vs. Full SFT Full SFT (28.93) slightly outperforms SFT with LoRA (28.48) in the Llama-3 experiments. While LoRA is parameter-efficient and prevents catastrophic forgetting, Full SFT allows the model to undergo more significant representational shifts. In low-resource scenarios where the model needs to learn a new script or complex morphology, the additional degrees of freedom in full SFT provide a marginal but consistent advantage.

DPO vs. Self-DPO Self-DPO (where the rejected answer is from the model itself) underperforms compared to using an external rejected model. For Llama + SFT, DPO<sup>2</sup> (the rejected is from Gemma-2-2b-it) is significantly better than the result from self DPO. This suggests that in low-resource contexts, "self-critique" is limited by the model's own lack of knowledge. Using a diverse set of rejected answers from other LLMs (like Gemma-2-2b) provides a clearer contrastive signal, helping the model identify and avoid a wider variety of linguistic errors.

## F Benchmark Result Details from LLM-as-a-judge Evaluation

Table 6 shows the benchmark results from the LLM-as-a-judge Evaluation. The rubric scaling results are in converted % from 100 for the ease of understanding.

## G Benchmark Result Details (rating)

Table 7 shows the LLM-judge rating result details across benchmarked LLMs.

## H Fine-tuning Hyperparameter Details

We fine-tune the LLMs with different fine-tuning parameters, the default (β 0.1, batch size 1, epoch 3) and the cthe default (β 0.1, batch size 1, epoch 3) and the custom (β = 0.5, batch size 4, epoch 10) from LlamaFactory LLM fine-tuning framework. We also make a full fine-tuning and fine-tuning with LORA settings. β is a standard beta parameter used for DPO (Rafailov et al., 2023). We studied the impact of training parameters such as beta, batch size, and the number of epochs in our work.

p15-01.png

Table 4: Prompt details of the LLM-as-a-judge evaluation.

Fine-tuning Parameter Effects. Higher parameter values consistently outperforms the default. Low-resource alignment is sensitive to fine-tuning hyperparameters. The superiority of higher parameters suggests that more intensive training is necessary to overcome the high loss associated with unfamiliar language data. A lower parameter, such as β (0.1), likely causes the model to diverge too quickly or fail to learn the preference signal effectively. The detail parameter ablations and results are in the Appendix E. However, the parameter with full fine-tuning is computationally very expensive.

p16-01.png

Figure 7: Human vs LLMs (GPT-5.2) judgment agreement score (%) across four judgment criteria, the 10 targeted languages, from N = 100 samples in the test set.

Table 5: ChrF++ results with different settings. For the DPO experiment, the chosen answer is from Gemini 2.5 pro and the rejected answer is generated from Llama-3.1-8B-Instruct<sup>1</sup>, Gemma-2-2b-it<sup>2</sup>, and self DPO (the DPO rejected answer is generated from Llama-3-8B-IT itself). Param<sup>1</sup> = β 0.1, batch size 1, epoch 3, and Param<sup>2</sup> = β 0.5, batch size 4, epoch 10. SFT is with LORA, and FULL SFT is full fine-tuning.

p16-02.png

## I Additional Results across Dialog Types

Table 8 shows results across dialog types.

## J Additional Automatic Evaluation Metric Results

Table 9 shows results from automatic evaluation metrics (BERTScore, ChrF++, and ROUGE-L).

Table 6: LLM Judge detail results from GPT 5.2. The results are the Rubric criteria of LLM judgment converted to 100%. The details of the instruction templates are in Appendix C.

p17-01.png

Table 7: LLM Judge rating Results by Language and LLM. The rating classes are in the Rubric across the four judging criteria (1. Instruction Alignment Score, 2. Pedagogical Completeness Score, 3. Linguistic Cultural Accuracy Score, and 4. Coherence and Naturalness Score), and the rating values are either 1, 3, 5, or 7. The average for the corresponding languages is also presented at the end of each LLM (below the dashed line).

p18-01.png

Table 8: Resulst across Dialog types from our best model: Llama-3-8B + SFT + DPO and Gemma3-12B + SFT + DPO.

p19-01.png

Table 9: Evaluation results using automatic evaluation metrics across the baseline LLMs and various fine-tuning settings such as DPO, SFT, and SFT + DPO. The DPO rejected is generated from Gemma-2-2B.

p20-01.png
