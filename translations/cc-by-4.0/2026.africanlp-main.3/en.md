> Source text of "InstructLR: A Scalable Approach to Create Instruction Dataset for Under-Resourced Languages" by Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo, https://aclanthology.org/2026.africanlp-main.3/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## InstructLR: A Scalable Approach to Create Instruction Dataset for Under-Resourced Languages

Mamadou K. Keita, Sebastien Diarra, Christopher Homan, Seydou Diallo

**Affiliations**  
Mamadou K. KEITA1, Sebastien Diarra2, Christopher Homan1, Seydou Diallo3  
1Rochester Institute of Technology, 2RobotsMali 3MALIBA-AI

## Abstract

Effective text generation and chat interfaces for low-resource languages (LRLs) remain a challenge for state-of-the-art large language models (LLMs) to support. This is mainly due to the difficulty of curating high-quality instruction datasets for LRLs, a limitation prevalent in the languages spoken across the African continent and other regions. Current approaches, such as automated translation and synthetic data generation, frequently yield outputs that lack fluency or even orthographic consistency. In this paper, we introduce InstructLR, a novel framework designed to generate high-quality instruction datasets for LRLs. Our approach integrates LLM-driven text generation with a dual-layer quality filtering mechanism: an automated filtering layer based on retrieval-augmented-generation (RAG)-based n-shot prompting, and a human-in-the-loop validation layer. Drawing inspiration from benchmarks such as MMLU in task definition, InstructLR has facilitated the creation of three multi-domain instruction benchmarks: ZarmaInstruct-50k, BambaraInstruct-50k, and FulfuldeInstruct-50k.

## 1 Introduction

Large language models (LLMs) are proficient in many tasks, with recent models sometimes outperforming humans, depending on the language. They tend to perform substantially worse on low-resource languages (LRLs), such as those spoken across Africa and other regions, than on higher-resource languages. This performance gap is evidently due to the limited representation of these languages in pre-training and fine-tuning datasets. Although LLMs such as GPT-4 (OpenAI et al., 2024) and Gemini (Team et al., 2024) have made progress in multilingual capabilities, many LRLs remain poorly, if at all, supported.

Existing approaches to address this gap also face major limitations. Machine translation (MT) of fine-tuning datasets from higher-resourced languages into LRLs often produces unnatural text that fails to capture language-specific nuances (Zhu et al., 2024). Synthetic data generation frequently results in hallucinated content and a lack of cultural awareness (Guo and Chen, 2024). The relatively high cost of creating human-annotated instruction data for LRLs worsens the situation.

We introduce InstructLR, a novel framework designed to produce high-quality instruction tuning datasets for LRLs through a combined approach that balances automation with human-in-the-loop validation. Unlike direct translation approaches that often produce unnatural outputs, InstructLR uses translation at the instruction response generation stage, where instructions-initially in a high-resource language (e.g., French)-are translated to the target LRL along with the other output components. This allows the model to generate contextually appropriate responses directly in the target language (since the high resource and low resource instructions will be both embedded during the responses generation)-rather than translating complete instruction-response pairs. Our contributions are as follows:

We propose InstructLR, a scalable pipeline that integrates LLM generation, RAG-based correction, and human-in-the-loop validation to produce high-quality instruction data for LRLs.

We use this framework to create three 50k-scale, multi-domain instruction benchmarks: ZarmaInstruct-50k, BambaraInstruct-50k, and FulfuldeInstruct-50k-all under a CC-BY-SA 4.0 license— with links available at: https://huggingface.co/datasets/27Group/InstructLR_Generate_Datasets.

We conduct experiments comparing three training approaches: zero-shot baseline (no fine-tuning), MT-Seed baseline (fine-tuning on machine-translated instructions), and InstructLR (fine-tuning on our framework's output). This comparison aims to isolate the effectiveness of our framewok versus direct translation methods.

Our evaluation addresses three research questions: (RQ1) How do open-source LLMs perform on instruction-following tasks for these LRLs without fine-tuning? (RQ2) How much does fine-tuning on InstructLR datasets improve performance compared to MT baselines? (RQ3) How well do InstructLR-trained models generalize to downstream tasks?

Our study demonstrates that InstructLR enables effective instruction-following in previously unsupported languages, by achieving BLEU scores of 22.8 (Zarma), 30.1 (Bambara), and 28.9 (Fulfulde) compared to near-zero baseline performance. Furthermore, the framework reduces dataset creation costs by 88% through automated quality filtering while maintaining good linguistic quality, as validated by native speakers who preferred InstructLR outputs over machine-translation baselines in 78-84% of comparisons.

## 2 InstructLR

We designed InstructLR (Figure 1) to assist in creating domain-specific instruction datasets for LRLs.

InstructLR consists of multiple stages— including: seed instruction, instruction-response-pair creation, automated quality checking, human validation, and the final dataset-organized as a pipeline. In this section, we describe each stage and show how they work together to produce clean instruction data.

## 2.1 Seed Instruction

Topic Selection To ensure the final dataset is comprehensive and useful for training models, InstructLR starts by curating a diverse set of topics. We draw inspiration from established multitask benchmarks like MMLU (Hendrycks et al., 2021) because they provide a structured framework of knowledge domains and reasoning skills. Our selection process targets a balanced distribution across a wide range of areas. These include STEM fields (e.g., Physics, Mathematics, Computer Science), humanities (e.g., History, Law, Philosophy), and social sciences. The goal is to create a dataset that supports not only knowledge recall but also the development of complex reasoning abilities.

Seed Instruction Generation After gathering the topic list, seed instructions are generated in a high-resource language. This approach is a necessary adaptation of the self-instruct method (Wang et al., 2023) for the LRL context. The standard self-instruct loop is technically infeasible here, as it requires a teacher model with strong generative capabilities in the target language to create novel instructions-a prerequisite that current models do not meet for languages like Zarma. Our method circumvents this by using the LLM for the task it can perform well (ideation in French). The choice of the high-resource language depends on its presence in the region where the target LRL is used-e.g., French-speaking countries will use French.

The seed generation process uses a modified self-instruct method, where we design an instruction generation prompt template (see Section I.1) to produce diverse, domain-appropriate instructions. We incorporate two quality control mechanisms within the prompt: (1) We add instruction diversity by using different directive verbs-e.g., explain, describe, analyze-to prevent repetitive instructions. (2) The prompt includes guidelines to avoid output that contains hallucinations, sensitive content, or falls outside the target domain.

The output is structured in a JSONL format, where each instruction is based on one topic.

## 2.2 Instruction-Response Pairs

Once the curated set of seed instructions is prepared, the next step is generating instruction-response pairs in the target LRL. This is done using an LLM with some baseline capability-ability to generate mediocre, yet acceptable outputs-to generate content in the target LRL.

The LLM is prompted using a structured prompt template-(see Section I.2)-with specific guidelines to handle edge cases often encountered during translation between the higher-resource language and the target LRL, and other specifications such as the response length. The seed instructions enable the model to translate the instructions to the LRL and generate responses directly in the LRL, informed by both the high-resource and LRL instructions-unlike MT approaches that translate pre-existing aligned segments..The template includes explicit constraints addressing: (1) Word adaptation: rules for handling technical terms, proper nouns, and domain-specific vocabulary that might not have direct equivalents in the target LRL. (2) Prioritize understandability: guidelines to prioritize understandability and fidelity over word-for-word translation. (3) Language specific constraints: language specific guidelines that cannot be generalized.

p03-01.png

Figure 1: The InstructLR pipeline for creating high-quality instruction-tuning datasets for LRLs. The pipeline starts by the topic curation and finishes by final output.

For reasoning tasks, the prompt additionally requests a chain-of-thought (CoT) component in the target LRL and ensures that the generated responses include explicit reasoning steps in the LRL.

This stage outputs drafts structured by key metadata fields, as shown in Table 11. Each draft includes the original instruction in the high-resource language, the translated instruction in the target LRL, the generated response in the target LRL, and, for reasoning tasks, the CoT explanation-in case of reasoning tasks-in the target LRL.

## 2.3 Dual-Layer Quality Filtering

Raw drafts produced by an LLM often contain domain inconsistencies, fluency issues, and factual errors-particularly for LRLs with limited coverage in pre-training data. To deliver a dataset with a minimized error rate while keeping human effort affordable, we implemented a dual-layer quality pipeline that combines automated and human-driven quality assessment.

Layer 1: Automated Quality Check An automated Retrieval-Augmented Generation (RAG) checker processes the drafts using a knowledge base of clean sentences, grammar rules, and glossaries of the LRL. To ground the automated quality assessment, the RAG checker retrieves relevant information to guide the LLM's correction suggestions, and ensures that every correction adheres to lingustic rules of the LRL. With an elaborated n-shot prompting, it suggests corrections or flags drafts for human review. When the RAG successfully corrects a draft, it is marked as "low priority" for human review. If the RAG flags a draft as problematic but can not propose a correction, it is marked as "top priority" for human review. Drafts with no detected issues are accepted as is.

The RAG component is convenient when the LLM used for checking has moderate proficiency in the LRL. For LRLs with "no" LLM support, alternative strategies for the automated layer would be needed; and for LRLs where LLMs are already highly proficient, simpler prompting might suffice for the automated check.

Layer 2: Human Validation A team of native speakers checks drafts flagged or corrected by the RAG system. The human validation protocol varies depending on the language. However, the main objective is to assess the grammar, orthography, and fluency. All corrected and validated drafts are then formatted as JSONL.

InstructLR is designed to be language-agnostic, requiring only minimal adaptation to target a new LRL. The framework's modularity allows components to be improved or replaced depending on the context.

## 3 Dataset Creation and Analysis

To demonstrate the effectiveness of InstructLR for generating instruction datasets, we report on our use of it to create a dataset in Zarma, a West African language spoken by over six million people (Keita et al., 2024).

## 3.1 Seed Instruction Creation

For this stage, we selected 20 topics-listed with descriptions in Table 10-and proceeded with instruction generation. Since Zarma coexists with French in everyday usage (Keita et al., 2024), we chose French as the primary language for generating seed instructions, and a suitable model for French: the Mistral 7b model (Jiang et al., 2023). We then generated French instructions per topic and equally split across the topics (≈ 5% per topic).

## 3.2 Draft Generation

Once we had the curated set of French seed instructions and their associated topics, we moved on to generating the first drafts of instruction-response pairs in Zarma. To achieve this, we tested several models-Gemini 2.5 Pro, GPT 4.o, and Llama 3.3 (Grattafiori et al., 2024)-to determine which one demonstrated a relatively acceptable understanding of Zarma.

We selected Gemini 2.5 Pro due to its basic understanding of Zarma. While not perfect, it outperformed other models in generating coherent Zarma texts with fewer hallucinations.

We adjusted the prompt template (see Section I.2) for Gemini and included the following specific guidelines to handle edge cases that may happen during translation between French and Zarma. These included:

Handling of nouns and loanwords: We instructed the model not to change proper nouns. For example, names of people, cities like Niamey, or countries like Niger should remain as they are, rendered in the target language's phonetic script. Similarly, for common French loanwords already understood in Zarma, the model was prompted to keep the existing commonly used form.

Scientific or technical terms: If the input text contained scientific or technical terms that do not have a direct, commonly known equivalent in Zarma-e.g., a term like "photosynthesis" or "algorithm"-the instruction was to keep the original term unchanged. The same rules apply to things like book titles, etc. The goal was to avoid the model inventing new words that would not be understood.

Managing unknown French words: For French words in the input that the model needed to use in the output but might not have a standard equivalent or common borrowing in the target language, we allowed a process of phonetic adaptation. This means the model could "Frenchize" the word-writing it out in the target language's phonetic script based on its French pronunciation. A good example of this might be the French word "politique," which could be written as "politik" in Zarma or Bambara, if that matches how such words are typically borrowed and written phonetically. This was preferred over omitting the concept or making a potentially incorrect direct translation.

## 3.3 Quality Assessment

Knowledge base construction: Our RAG checker used a knowledge base of 3,000 clean sentences from the Feriji dataset (Keita et al., 2024), 20 Zarma grammar rules each followed by examples, and bilingual glossaries, all encoded with a FAISS dense index (Douze et al., 2025). This knowledge base enabled the system to contextualize and evaluate drafts with high precision.

Base model: We relied on the Gemini 2.0 flash model for our RAG. Similarly to the reason of selecting Gemini 2.5 Pro for drafts generation, the choice of the model is guided by the fact that the model already has a basics understanding of the language.

The full detail of our RAG checker is explained in Section C.

After processing the 50,000-draft dataset, 4,563 drafts were flagged as top priority-a ratio of 9.126% of the dataset-while 2,535 were successfully corrected by the RAG, considered low priority (5.07%). The remaining 42,902 drafts were accepted without correction.

## 3.3.1 Human Evaluation

Annotator pool: We recruited five volunteers-all native Zarma speakers with prior experience reading and writing in the language. Before starting work, annotators underwent a short training session covering: the annotation task itself, how to use the tools, and what types of corrections are acceptable. Additionally, we assessed the inter-annotator agreement using Krippendorff's Alpha, and obtained a score of 0.793 on 351 samples from the annotated sets. The results of the evaluation are presented in Table 1.

Evaluation outcomes: As shown in Table 1, among the 4,563 top-priority flagged samples, the primary issues detected were fluency problems (56.40%), followed by suffix misuse errors (24.14%) and tense consistency errors (19.46%). In the 2,535 low-priority samples, 1978 (78.028%) were already correct despite being flagged by the automated system, with the remaining 557 (21.97%) requiring only minor typographic adjustments that did not affect comprehensibility.

## 3.4 ZarmaInstruct-50k Dataset

Following the InstructLR pipeline, we created ZarmaInstruct-50k, the first multi-domain instruction benchmark in the Zarma language. The dataset is composed of 50,000 instruction-response pairs covering 20 different topics (as shown in Table 10). Table 1 presents statistics of ZarmaInstruct-50k.

## 3.5 Generalization to Bambara and Fulfulde

To validate the language-agnostic nature and scalability of our framework, we applied the full InstructLR pipeline to two additional West African LRLs: Bambara and Fulfulde. We maintained the core methodology used for Zarma, generating 50,000 instruction-response pairs for each language using the same seed topics and French as the high-resource language. The objective was to confirm that the framework could be effectively redeployed with minimal adaptation.

The process yielded two new large-scale benchmarks: BambaraInstruct-50k and FulfuldeInstruct-50k. Initial raw drafts generated by Gemini 2.5 Pro showed error patterns comparable to those observed in Zarma-including minor fluency issues and occasional word-level hallucinations, which highlights the need for the dual-layer quality filtering mechanism to address these errors.

More details about the generation process, raw output quality assessment, and full dataset statistics for both Bambara and Fulfulde are provided in Section D.

## 4 Experiments

We evaluate InstructLR through systematic experiments that assess both output quality and downstream task performance.

Experiment Setups We evaluate six open-source models across different parameter scales: Gemma-3-270M, Gemma-3-1B, Gemma-3-4B (Team et al., 2025), Llama-3.1-8B (Grattafiori et al., 2024), Mistral-7B-Instruct-v0.3, and Phi-4 (Abdin et al., 2024). For each language, we split our 50k datasets into 49,000 training pairs and 1,000 held-out test pairs for evaluation.

For the baselines, We compare against two baselines; Zero-Shot Baseline: Each base model evaluated on test sets without fine-tuning. MT-Seed Baseline: To isolate the effect of our generation pipeline, we create a controlled comparison using direct MT of our French seed instructions. We fine-tune Llama-3.1-8B (our best model across all the languages experimented before the MT one)on datasets created by translating the same 50,000 French seed instructions using MADLAD-400 (Kudugunta et al., 2023)-because MADLAD is the only known model (untill this date) that supports all the three languages of this experiment. This approach avoids confusion caused by culture-specific instructions in existing datasets such as Alpaca (Taori et al., 2023).

We use unsloth (Daniel Han and team, 2023) with QLoRA (Dettmers et al., 2023) for efficient fine-tuning. Training parameters include: learning rate 2e-5, 3 epochs, with CoT responses included as supervised targets. We ensure no overlap between training and test sets.

Automatic Evaluation Table 2 presents results on held-out test sets using BLEU (Papineni et al., 2002), ROUGE-L (Lin, 2004), and METEOR (Banerjee and Lavie, 2005) metrics. Zero-shot performance demonstrates limitations of current LLMs for these languages, with scores near zero across all models-which confirms that Zarma, Bambara, and Fulfulde are minimally or not covered by the models used for the trainings.

Fine-tuning on InstructLR datasets produces important improvements. The best-performing model (Llama-3.1-8B with InstructLR) achieves 22.8 BLEU on Zarma, 30.1 on Bambara, and 28.9 on Fulfulde. These results demonstrate that our framework enables effective instruction-following capabilities in previously unsupported to their inability to generate coherent responses in these languages. MT-Seed baselines achieve moderate scores (2.1-3.3 range) but fall short of InstructLR's performance. InstructLR achieves strong scores across languages, with Bambara and Fulfulde showing particularly high ratings (4.0-4.2 range). The slightly lower Zarma scores (2.9-3.7 range) reflect the more complex grammatical structure and our evaluation criteria during the human validation process.

Table 1: ZarmaInstruct-50k Dataset Characteristics and Quality Assessment. * Percentage of top priority drafts (4,563). † Percentage of low priority drafts (2,535).

p06-01.png

## 4.1 Downstream Task Evaluation

To assess practical utility beyond instruction-following, we evaluate models on Named Entity Recognition (NER). We created 1,000-statement NER datasets per language with annotations for person, location, and organization entities. Models were prompted to extract entities using zero-shot prompting without task-specific fine-tuning. We evaluate using exact match accuracy and macroaveraged F1 scores.

Table 4 shows that InstructLR-trained models demonstrate strong generalization to downstream tasks. InstructLR achieves exact match scores of 41.2% (Zarma), 54.4% (Bambara), and 50.6% (Fulfulde), outperforming both zero-shot baselines (9-13% range) and MT-Seed baselines (27-37% range).

The improvements over MT-Seed baselines (13-17 percentage point gains) confirm that our quality filtering approach produces more reliable training data that enables better task generalization.

## 5 Discussion

Our experimental results demonstrate that InstructLR successfully creates useful instruction datasets for under-resourced languages. The experiments confirm that models fine-tuned on our languages.

The MT-Seed baseline underperforms InstructLR across all languages. On Zarma, InstructLR outperforms MT-Seed by 9.3 BLEU points (22.8 vs 13.5).

Human Evaluation We conduct comprehensive human evaluation with native speakers using our best-performing model (Llama-3.1-8B with InstructLR) across three evaluation protocols.

Pairwise Preference Evaluation Two native speakers per language independently compared system outputs on 500 randomly selected prompts from our test sets. Evaluators chose between system outputs or marked ties when outputs were equivalent in quality.

Table 3 shows strong preference for InstructLR across all languages. Against zero-shot baselines, InstructLR wins in 89.2% of Zarma comparisons, 94.0% of Bambara comparisons, and 91.8% of Fulfulde comparisons. The high tie rates with zero-shot baselines (4-6%) reflect cases where both systems produced minimal or no valid output. When compared to MT-Seed baselines, InstructLR maintains advantages with win rates of 78.4% (Zarma), 83.6% (Bambara), and 80.8% (Fulfulde). The lower margins against MT-Seed reflect that both systems produce fluent output, but InstructLR demonstrates higher linguistic quality and appropriateness.

Quality Evaluation Native speakers rated 500 responses per protocol on three quality aspects using 5-point scales: fluency, correctness, and relevance.

Table 4 demonstrates quality advantages for InstructLR across all aspects and languages. Zero-shot baselines score poorly (1.1-1.6 range) due data achieve important improvements over both zero-shot and MT baselines. Furthermore, the performance gains across three different languages— Zarma, Bambara, and Fulfulde-prove the framework's language-agnostic design.

p07-01.png

Table 2: Results of the metric-based experiments. G = Gemma-3, L = Llama-3.1-8B, R-L = ROUGE-L, MTR = METEOR.

An important component behind the framework's effectiveness is its dual-layer quality filtering mechanism. The automated RAG-based layer processes the majority of the data (85.8%) without human input, which directly enables the 88% cost reduction compared to full human annotation (see Section F). This balance makes large-scale dataset creation economically feasible. The quality of the resulting data is confirmed by the high performance on automatic metrics-where fine-tuning yields BLEU scores as high as 22.8 (Zarma), 30.1 (Bambara), and 28.9 (Fulfulde) from near-zero baselines.

Human evaluation further emphasizes these findings. Native speakers showed a strong preference for InstructLR outputs over baselines in 78-94% of comparison. Also, the model trained on ZarmaInstruct achieves a 41.2% exact match score on a zero-shot NER task, a considerable improvement over the baselines. These findings suggests the datasets from InstructLR can serve as foundational resources for real-world applications.

p07-02.png

Table 3: Results of the human preferences experiment. Human evaluation and MT-Seed were carried out with our best-performing model (Llama-3.1-8B with InstructLR).

In sum, these findings position InstructLR as an efficient and economically friendly framework in creating multi-domain instructions dataset for LRLs, and thus opening more research opportunities for these languages.

## 6 Conclusion & Future Work

This paper introduces InstructLR, a framework for generating high-quality instruction datasets for low-resource languages. Our work addresses the critical data gap that limits LLM performance in these languages. Using this pipeline, we created three 50k-scale benchmarks: ZarmaInstruct-50k, BambaraInstruct-50k, and FulfuldeInstruct-50k. The framework's dual-layer quality filter, which combines RAG-based checking with human validation, effectively corrects errors while managing costs. Our experiments demonstrate that fine-tuning on these datasets enables open-source models to follow instructions in the target languages, showing significant improvements over both zero-shot and machine-translation baselines.

Future work will focus on several key areas. We aim to reduce the framework's dependency on commercial LLMs to increase its accessibility. Also, we plan to extend InstructLR to 12 new languages, including those with different high-resource contact languages and those with no existing LLM coverage. Finally, we will work to develop more sophisticated automated quality assessment techniques. These enhancements will target complex grammatical rules and aim to improve the detection of factual or cultural inconsistencies.

Table 4: Human quality ratings and downstream NER. The NER experiment was conducted with our best model from the automatic evaluation: (Llama-3.1-8B with InstructLR) (see Table 2)

(a) Human quality ratings.

p08-01.png

## Notes

1 This phase only works if the chosen LLM has indeed a baseline ability to generate in the target LRL. Otherwise, the produced content would be hallucinated outputs.

2 All 50,000 instructions were processed, and a snapshot of the outputs is shown in Table 11.

(b) NER (exact match & macro-F1).

p08-02.png

## References

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report. Preprint, arXiv:2412.08905.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen Muhammad, Chris Chinenye Emezue, Joyce NakatumbaNabende, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, and 42 others. 2021. Masakhaner: Named entity recognition for african languages. Preprint, arXiv:2103.11811.

Tuka Alhanai, Adam Kasumovic, Mohammad Ghassemi, Aven Zitzelberger, Jessica Lundin, and Guillaume Chabot-Couture. 2024. Bridging the gap: Enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. Preprint, arXiv:2412.12417.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65-72, Ann Arbor, Michigan. Association for Computational Linguistics.

Pinzhen Chen, Shaoxiong Ji, Nikolay Bogoychev, Andrey Kutuzov, Barry Haddow, and Kenneth Heafield. 2024. Monolingual or multilingual instruction tuning: Which makes a better alpaca. In Findings of the Association for Computational Linguistics: EACL 2024, pages 1347-1356, St. Julian's, Malta. Association for Computational Linguistics.

Michael Han Daniel Han and Unsloth team. 2023. Unsloth.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, Bochao Wu, Chengda Lu, Chenggang Zhao, Chengqi Deng, Chenyu Zhang, Chong Ruan, Damai Dai, Daya Guo, Dejian Yang, Deli Chen, Dongjie Ji, Erhang Li, Fangyun Lin, Fucong Dai, and 181 others. 2025. Deepseek-v3 technical report. Preprint, arXiv:2412.19437.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient fine-tuning of quantized llms. Preprint, arXiv:2305.14314.

Matthijs Douze, Alexandr Guzhva, Chengqi Deng, Jeff Johnson, Gergely Szilvasy, Pierre-Emmanuel Mazaré, Maria Lomeli, Lucas Hosseini, and Hervé Jégou. 2025. The faiss library. Preprint, arXiv:2401.08281.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad AlDahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, and 542 others. 2024. The llama 3 herd of models. Preprint, arXiv:2407.21783.

Xu Guo and Yiqiang Chen. 2024. Generative ai for synthetic data generation: Methods, challenges and the future. Preprint, arXiv:2403.04190.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. Preprint, arXiv:2009.03300.

Albert Q. Jiang, Alexandre Sablayrolles, Arthur Mensch, Chris Bamford, Devendra Singh Chaplot, Diego de las Casas, Florian Bressand, Gianna Lengyel, Guillaume Lample, Lucile Saulnier, Lélio Renard Lavaud, Marie-Anne Lachaux, Pierre Stock, Teven Le Scao, Thibaut Lavril, Thomas Wang, Timothée Lacroix, and William El Sayed. 2023. Mistral 7b. Preprint, arXiv:2310.06825.

Mamadou Keita, Elysabhete Ibrahim, Habibatou Alfari, and Christopher Homan. 2024. Feriji: A FrenchZarma parallel corpus, glossary & translator. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 4: Student Research Workshop), pages 1-9, Bangkok, Thailand. Association for Computational Linguistics.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74-81, Barcelona, Spain. Association for Computational Linguistics.

Youmi Ma, Sakae Mizuki, Kazuki Fujii, Taishi Nakamura, Masanari Ohi, Hinari Shimada, Taihei Shiotani, Koshiro Saito, Koki Maeda, Kakeru Hattori, Takumi Okamoto, Shigeki Ishida, Rio Yokota, Hiroya Takamura, and Naoaki Okazaki. 2025. Building instruction-tuning datasets from human-written instructions with open-weight large language models. Preprint, arXiv:2503.23714.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng Xin Yong, Hailey Schoelkopf, Xiangru Tang, Dragomir Radev, Alham Fikri Aji, Khalid Almubarak, Samuel Albanie, Zaid Alyafeai, Albert Webson, Edward Raff, and Colin Raffel. 2023. Cross-lingual generalization through multitask fine-tuning. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15991-16111, Toronto, Canada. Association for Computational Linguistics.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, and 262 others. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Victor Sanh, Albert Webson, Colin Raffel, Stephen H. Bach, Lintang Sutawika, Zaid Alyafeai, Antoine Chaffin, Arnaud Stiegler, Teven Le Scao, Arun Raja, Manan Dey, M Saiful Bari, Canwen Xu, Urmish Thakker, Shanya Sharma Sharma, Eliza Szczechla, Taewoon Kim, Gunjan Chhablani, Nihal Nayak, and 22 others. 2022. Multitask prompted training enables zero-shot task generalization. Preprint, arXiv:2110.08207.

Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang, and Tatsunori B. Hashimoto. 2023. Stanford alpaca: An instruction-following llama model. https://github.com/tatsu-lab/stanford_alpaca.

Gemini Team, Rohan Anil, Sebastian Borgeaud, JeanBaptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M. Dai, Anja Hauth, Katie Millican, David Silver, Melvin Johnson, Ioannis Antonoglou, Julian Schrittwieser, Amelia Glaese, Jilin Chen, Emily Pitler, Timothy Lillicrap, Angeliki Lazaridou, and 1331 others. 2024. Gemini: A family of highly capable multimodal models. Preprint, arXiv:2312.11805.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024. AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571-13585, Miami, Florida, USA. Association for Computational Linguistics.

Alex Wang, Yada Pruksachatkun, Nikita Nangia, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2020. Superglue: A stickier benchmark for general-purpose language understanding systems. Preprint, arXiv:1905.00537.

Alex Wang, Amanpreet Singh, Julian Michael, Felix Hill, Omer Levy, and Samuel R. Bowman. 2019. Glue: A multi-task benchmark and analysis platform for natural language understanding. Preprint, arXiv:1804.07461.

Yizhong Wang, Yeganeh Kordi, Swaroop Mishra, Alisa Liu, Noah A. Smith, Daniel Khashabi, and Hannaneh Hajishirzi. 2023. Self-instruct: Aligning language models with self-generated instructions. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13484-13508, Toronto, Canada. Association for Computational Linguistics.

Yubo Wang, Xueguang Ma, Ge Zhang, Yuansheng Ni, Abhranil Chandra, Shiguang Guo, Weiming Ren, Aaran Arulraj, Xuan He, Ziyan Jiang, Tianle Li, Max Ku, Kai Wang, Alex Zhuang, Rongqi Fan, Xiang Yue, and Wenhu Chen. 2024. Mmlu-pro: A more robust and challenging multi-task language understanding benchmark. Preprint, arXiv:2406.01574.

Jason Wei, Maarten Bosma, Vincent Y. Zhao, Kelvin Guu, Adams Wei Yu, Brian Lester, Nan Du, Andrew M. Dai, and Quoc V. Le. 2022. Fine-tuned language models are zero-shot learners. Preprint, arXiv:2109.01652.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2765-2781, Mexico City, Mexico. Association for Computational Linguistics.

## A Limitations

While InstructLR provides a robust framework for generating instruction datasets for LRLs, we acknowledge several limitations that impact its current effectiveness and scalability.

First, our framework currently relies on commercial LLMs for the initial draft generation, as these are often the only models with even a basic capability in many LRLs. This dependency introduces a cost factor that may be a challenge for researchers. Additionally, the InstructLR pipeline requires that the target LRL is at least minimally covered by an existing LLM. For languages with no current LLM support, the framework is inapplicable without significant adaptations.

Another limitation concerns the demonstrated scope of our framework. While we successfully applied it to three distinct West African languages, all three share French as a high-resource contact language. Consequently, further work is needed to validate its effectiveness for languages with different features or writing systems.

The scope of our quality assessment also presents a limitation. The automated quality assessment and human validation layers focus primarily on grammatical correctness and fluency, not on factual accuracy. Errors in the source LLM's knowledge could therefore propagate into the final datasets. Furthermore, the reliance on French seed instructions, even on general topics inspired by MMLU, could introduce a cultural bias toward Western or francophone perspectives. Finally, our human validation relies on small annotator pools, which may not capture the full dialectal variation within the language communities.

## B Related Work

## Instruction tuning for Low-Resource Languages

Instruction tuning aligns LLMs with user needs by fine-tuning on task instruction data (Ma et al., 2025). Benchmarks-like FLAN, T0, etc-provide instruction datasets for LLMs to be trained on (Wei et al., 2022; Sanh et al., 2022; Wang et al., 2024; Hendrycks et al., 2021; Wang et al., 2020, 2019). However, these advances are centered on higher-resource languages-leaving LRLs with marginal coverage. This is particularly true for many African languages, due to the lack of task-specific data and the affordability of creating data. Recent work addresses this gap through multilingual instruction tuning. Muennighoff et al. (2023) showed that fine-tuning a multilingual model on English tasks can enable zero-shot instruction-following in other languages present only in pre-training data. Moreover, adding a small portion of multilingual data during fine-tuning yields further improvements on the target-language tasks (Muennighoff et al., 2023). Nevertheless, "severely" LRLs— particularly African languages-still lag behind, as the current benchmarks cover only relatively better-represented languages-such as Hausa or Swahili.

Several works provide instruction data specifically for African languages. For instance, Masakhane has produced datasets for tasks such as machine translation (MT) or named entity recognition (e.g., MasakhaNER supports 10 African languages (Adelani et al., 2021)). AfriInstruct integrates translation data (FLORES, MAFAND-MT for 16 languages), topic classification and summarization data (XL-Sum, etc), sentiment corpora (AfriSenti and NollySenti), and Masakhane benchmarks (NER, POS tagging) into a unified training set (Uemura et al., 2024). Yet, these are limited to a few African languages-not even half of the total languages present in the region. Our work addresses the need for scale-appropriate tools for building instruction datasets for LRL.

Synthetic Instructions Due to the lack of human-written instruction data in most LRLs, a popular alternative is synthetic instruction generation. The self-instruct framework proposed by Wang et al. (2023) demonstrated that one can create an instruction dataset by prompting a language model with a handful of seed tasks to produce new instruction-response pairs. Following this, researchers have explored extending self-instruction to other languages. For example, Chen et al. (2024) translates the Alpaca English instructions into eight languages to compare multilingual vs. monolingual instruction tuning, and finds that even machine-translated instructions can provide cross-lingual benefits.

Also, it is important to mention the recent trend of using LLMs as annotators to reduce the cost of creating LRL data. For instance, Alhanai et al. (2024) leverage GPT-4o to automate parts of their quality assessment process by having the model score generated text on metrics such as fluency and factual consistency.

However, purely synthetic data approaches are not fully reliable in terms of quality. Modelgenerated instructions may contain errors, nonfluent phrasing, or cultural inappropriateness in the target LRL. Recent work highlights the need for careful control of LLM-synthesized data using strategies like rewriting the generated instructions or having multiple LLMs chat with each other to stimulate feedback dialog (Ma et al., 2025). Despite these solutions, this limitation still remains, and proves the need of human-in-the-loop approaches within these processes.

InstructLR leverages these previous approaches and combines their strengths into a unified framework for generating quality synthetic instruction data for LRLs with minimal human intervention. While self-instruction and translation approaches offer scalability, they often lack quality for LRLs. InstructLR addresses this limitation by integrating a robust LRL-aware dual-layer quality filtering process that includes RAG-based checks and human-in-the-loop validation to ensure higher fidelity and fluency.

## C RAG-Based Checker Details

In this section, we provide an overview of the Retrieval-Augmented Generation (RAG) checker developed for quality assessment of Zarma text. Our system combines dense retrieval with language-model analysis to detect and correct grammatical errors and to improve textual fluency.

## C.1 System Architecture

The RAG checker integrates two primary components: a retrieval module and a generation/assessment module. The retrieval module uses a knowledge base comprising 3,000 clean Zarma sentences from the Feriji dataset (Keita et al., 2024), 20 Zarma grammar rules with examples, and bilingual glossaries. These resources were encoded with a FAISS dense index (Douze et al., 2025) for efficient semantic retrieval.

For the generation component, we used the Gemini 2.0 Flash model, selected for its understanding of Zarma linguistic structures. This model processes retrieved contextual information alongside input text to perform grammar checking and correction.

p11-01.png

Table 5: Performance metrics of the RAG-based checker on 300 Zarma test sentences

The system operates through the following workflow:

1. Input text is analyzed to identify potential error patterns.

2. Relevant grammar rules, example sentences, and vocabulary entries are retrieved from the knowledge base.

3. Retrieved context is incorporated into a prompt that guides the LLM to analyze and, if necessary, correct the text.

4. The system produces a structured assessment, including error identification and correction suggestions.

Our prompt design was important to ensure reliable performance. The prompt included instructions for recognizing proper nouns, maintaining linguistic coherence, and providing explicit reasoning for any corrections.

## C.2 Evaluation Protocols

To evaluate the RAG checker, we designed a controlled test set of 300 Zarma sentences. The test set comprised 200 sentences with injected grammatical errors, created by prompting the DeepSeek v3 (DeepSeek-AI et al., 2025) LLM to break specific Zarma grammar rules, and 100 unaltered sentences that served as a gold standard for measuring false-positive rates. Each sentence was processed through the RAG analyzer, and the system's assessments and corrections were compared with the gold references.

## C.3 Evaluation Results

Table 5 presents the quantitative results of the controlled test. The average GLEU score (0.8978) reflects close n-gram alignment with the gold corrections. The M 2 accuracy of 0.3400 indicates that at least one suggestion matched the gold correction exactly for 34 % of the error sentences. No false positives were recorded across the 100 correct sentences. In addition, 2 native Zarma speakers rated the outputs' fluency at 4.3/5.

## C.4 Prompt Configuration

The checker uses the following core prompt:

p12-01.png

Figure 2: Prompt used for RAG-based analysis and evaluation.

## C.5 Example Analysis

p12-02.png

Figure 3: Example of RAG analysis output for a single sentence.

## D Generalizability: Adapting InstructLR to Bambara and Fulfulde

To validate the adaptability and scalability of InstructLR across different languages, we applied the framework to two additional West African languages: Bambara and Fulfulde.

## Experimental Setup

For these experiments, we maintained the core pipeline structure used in the Zarma implementation. We generated 50,000 instruction-response pairs for both Bambara and Fulfulde using Gemini 2.5 Pro, the same model used for Zarma, with instructions spread randomly across the 20 topics. The objective was to evaluate whether the framework could transfer to other LRLs with minimal modifications.

To assess the raw output quality and better understand the necessity of the automated filtering stage, we implemented a simplified version of the pipeline by excluding the dual-layer quality filtering mechanism. Instead, we provided a random sample of 300 draft instruction-response pairs for each language to native speakers for manual quality assessment.

## Evaluation Results

For Bambara, the native speaker evaluation revealed that approximately 26% of samples had minor fluency problems. These issues did not significantly impact comprehension but indicated the need for better phrasing. A more significant problem was the detection of hallucinated words in 2% of samples-one instance with a Hindi word and another containing a Russian word. Despite these issues, the remaining 72% of the samples were considered correct and understandable.

For Fulfulde, the evaluation showed a similar pattern, with approximately 17% of samples containing fluency errors and 1% containing hallucinated words. The errors in Fulfulde often related to its complex noun class system-something that our RAG checker could handle.

For both languages, evaluators noted that the content was easily accessible to bilingual speakers. This accessibility stems from the framework's approach to technical terminology, which remained unchanged or was adapted from French. While this ensures comprehension for bilingual speakers, monolingual speakers might face challenges with these technical concepts.

These scaled experiments with Bambara and Fulfulde demonstrate that the core instruction-response generation component of InstructLR transfers well across linguistically diverse LRLs. The presence of fluency issues and hallucinations underscores the importance of the dual-layer quality filtering approach to produce high-fidelity datasets at scale.

## E Annotator Protocol and Quality Assurance

The integrity of the final datasets relies partially on the quality and consistency of the human validation layer. To ensure a high standard of accuracy, we designed and implemented a structured protocol for annotator recruitment, training, and workflow management. This section provides a detailed account of that process.

## E.1 Recruitment and Training

We recruited a team of native speakers for each target language. The primary validation effort for ZarmaInstruct-50k was conducted by a team of five annotators. For the initial quality assessments of Bambara and Fulfulde, we worked with two native speakers for each language. All participants are graduate students with a formal background in Computer Science and are fluent in both their native language and French. While none had prior formal experience in linguistic annotation, their technical background facilitated a quick adoption of the structured task requirements.

Before starting the main annotation task, all participants underwent a mandatory 40-minute training session. The session covered:

1. Project Goals: An overview of the project's objective to create high-quality instruction datasets and the role of human validation in correcting the nuanced errors that automated systems miss.

2. Tooling: A practical walkthrough of the annotation interface, which was implemented in Google Sheets for its accessibility and realtime collaboration features.

3. Linguistic Guidelines: A detailed review of the annotation guidelines (see Section E.3), with a focus on distinguishing between different error types.

Following the training, annotators participated in a calibration phase. During this phase, all annotators independently evaluated a common set of 50 drafts. Afterward, the team convened to discuss their decisions and resolve any disagreements.

## E.2 Annotation Workflow and Tooling

The annotation task was managed entirely within a shared Google Sheets environment. Each language had a dedicated workbook, and drafts were assigned to annotators in batches of 200. The sheet was structured with the following columns to create a clear and efficient workflow:

draft_id: A unique identifier for each instruction-response pair.

instruction_lrl: The original, uncorrected instruction in the target LRL, as generated by the LLM. This field was locked.

response_lrl: The original, uncorrected response in the target LRL. This field was locked.

rag_status: The status assigned by the automated checker (e.g., 'top_priority', 'low_priority').

is_correct: A dropdown menu with two options ('Yes', 'No'). Annotators selected 'Yes' if the draft was entirely free of errors.

corrected_instruction: An editable field where the annotator would provide the corrected version of the instruction, if necessary.

corrected_response: An editable field for the corrected version of the response.

error_category: A dropdown menu with predefined error categories (e.g., 'Fluency', 'Suffix Misuse', 'Tense Inconsistency', 'Orthography'). This structured data was essential for our error analysis.

comments: An optional text field for the annotator to leave notes about ambiguous cases or complex corrections.

Annotators were instructed to first assess the draft and set the is _correct flag. If they selected 'No', they were then required to provide corrections in the corresponding 'corrected_' fields and select the primary error category.

## E.3 Annotation Guidelines

To maintain consistency, all annotators adhered to a defined set of guidelines:

Table 6: BambaraInstruct-50k Dataset Statistics.

p14-01.png

Table 7: FulfuldeInstruct-50k Dataset Statistics.

p14-02.png

1. Preserve Semantic Intent: The primary rule was to correct linguistic errors without altering the core meaning or intent of the original French instruction. The goal was to fix the language, not the content.

2. Prioritize Fluency and Naturalness: Corrections should result in text that sounds natural to a native speaker. This often involved rephrasing sentences that were grammatically correct but idiomatically awkward due to literal translation.

3. Correct All Linguistic Errors: Annotators were tasked with identifying and fixing all grammatical, orthographic (spelling), and syntactic errors. This included issues with tense, noun-verb agreement, and the misuse of function words or suffixes.

4. Ensure Consistent Handling of Loanwords: Annotators followed the same rules provided to the LLM: technical terms from French were to be preserved, and other non-translatable words were to be rendered using phonetic adaptation.

## E.4 Common Error Categories and Correction Examples

During the human validation phase, several recurrent error patterns emerged. Table 8 provides illustrative examples of these common errors and the corrections applied by the annotators for the Zarma language.

## E.5 Inter-Annotator Agreement (IAA)

To validate the consistency of our annotation process and the clarity of our guidelines, we measured Inter-Annotator Agreement (IAA). We calculated Krippendorff's Alpha (α). For the Zarma dataset, a randomly selected sample of 351 drafts was annotated by all five annotators. For Bambara and Fulfulde, a smaller sample of 50 drafts was cross-annotated to validate the initial quality assessment task.

Table 8: Examples of Common Errors and Applied Corrections in Zarma.

p15-01.png

The results, presented in Table 9, show a high level of agreement for the primary Zarma annotation task and agreement for the initial assessments of Bambara and Fulfulde.

The pretty high alpha score for Zarma (α = 0.793) indicates that the guidelines were effective and the annotators applied them. An analysis of disagreements revealed two primary sources:

Subjectivity in Fluency: The most frequent source of disagreement arose from the subjective nature of fluency. One annotator might accept a phrasing as adequate, while another would suggest an alternative phrasing.

Dialectal Variation: Minor disagreements occasionally rose from regional variations in vocabulary or preferred sentence structures.

In all cases of disagreement, the final version included in the dataset was determined through a majority vote. If no majority existed, a final decision was made by the lead author in consultation with the annotators.

## F Cost Comparison

To quantify the economic efficiency of our framework, we provide a detailed cost comparison for building a 50,000-pair LRL instruction dataset under three distinct scenarios: LLM Only (No QC), Full Human Correction, and our proposed InstructLR (RAG + Human) pipeline. The analysis, summarized in Figure 4, covers both commercial API models and self-hosted open-source models, factoring in their per-token costs and estimated baseline error rates-the proportion of generated pairs requiring correction before any filtering.

Our cost model is based on the following up-to-date estimates:

LLM Costs: We use an average of 75 tokens per instruction-response pair, totaling approximately 3.75 million tokens for the entire dataset. Commercial API prices are estimated at $12/1M tokens for Gemini 2.5 Pro and $10/1M tokens for GPT-4o. Self-hosted open-source models have a negligible compute cost, estimated at under $0.01/1M tokens on a single consumer GPU.

Human Annotation Cost: We assume a professional annotator can review and correct a generated pair at a cost of $0.40 per pair. This rate was chosen based on similar study conducted in the past.

Baseline Error Rates: Based on our initial experiments, we use the following error rates for raw generated drafts: Gemini 2.5 Pro (15%), DeepSeek-V3 (25%), GPT-4o (70%), and Llama-3-8B (95%).

The results show cost differences driven primarily by the human labor required. In a Full Human Correction scenario, every one of the 50,000 drafts is reviewed. This fixes the human labor cost at a substantial $20,000 (50,000 pairs × $0.40/pair) which makes the initial LLM API cost ($45 for Gemini) almost irrelevant to the total project budget. This high cost makes large-scale dataset creation "VERY CHALLENGING" for many research teams.

Table 9: Inter-Annotator Agreement Scores

p16-01.png

The InstructLR pipeline aims to address this challenge. Our dual-layer filtering process reduces the number of pairs requiring human review by approximately 88%, meaning validators only need to inspect the 6,000 pairs flagged as "top priority" or corrected by the RAG system. This slashes the human validation cost from $20,000 to just $2,400 (6,000 pairs × $0.40/pair).

This efficiency gain has several implications. For a high-performing commercial model like Gemini 2.5 Pro, InstructLR reduces the total project cost from $20,045 (Full Correction) to $2,445-a saving of nearly 88%. The framework makes even models with very high error rates economically viable; a self-hosted Llama-3-8B model, despite its 95% error rate, can be used to produce a high-quality dataset for a total cost of approximately $2,400, as the automated RAG filter handles the vast majority of errors.

These results highlight that the "primary" value of InstructLR lies in its targeted reduction of human labor. By mergining scalable LLM generation with an efficient, automated quality filter, our framework makes the creation of large-scale, high-quality instruction datasets for LRLs financially practical.

## G Zarma Grammar Rules

We drafted the rules below based on linguistic documentation and observations from multiple sources. The rules are not limited to these ones; however, this constitutes a baseline for future work.

## Rule 1: Pronouns - Personal Pronouns

Personal pronouns in Zarma are invariable across nominative, objective, and possessive cases.

ay - I, me, my

ni - you, your (singular)

a (nga) - he, she, it; his, her, its

iri (ir) - we, us, our

p16-02.png

i (ngey, ey) - they, them, their

## Rule 2: Pronouns - Demonstrative Pronouns

Demonstrative pronouns indicate specific items; a din suffix can be added to nouns for specificity.

wo - this, that

wey - these, those

## Rule 3: Pronouns - Indefinite Pronouns

Indefinite pronouns refer to non-specific entities.

boro - someone, one (person)

hay kulu - everything

hay fo - something

## Rule 4: Nouns - Definite Article

Definite articles are expressed by adding "a" or "o" to the noun based on its ending.

## Patterns:

Ending "a": add "a" (e.g. zanka → zankaa); exceptions: pre-1999 texts may not change.

Ending "o": change to "a" or add "a" (e.g. wayboro → waybora).

p17-01.png

Figure 4: Estimated total project cost for producing 50,000 instruction-response pairs under three quality-control scenarios. Each bar shows the combined LLM compute/API cost and any required human annotation.

Ending "ko": change to "kwa" (e.g. darbayko → darbaykwa).

Ending "e, i, u, consonant": change to "o" or add "o" (e.g. wande → wando).

Ending "ay": change "ay" to "a" or add "o" (e.g. farkay → farka or farkayo).

## Examples:

zanka → zankaa - a child → the child

wayboro → waybora - a woman → the woman

darbayko → darbaykwa - a fisherman → the fisherman

hansi → hanso - a dog → the dog

farkay → farka - a donkey → the donkey

## Rule 5: Nouns - Definite Plural

Definite plural is formed by replacing the definite singular vowel with "ey".

Replace final vowel with "ey" (e.g. zankaa → zankey).

zankaa → zankey - the child → the children

hanso → hansey - the dog → the dogs

farka → farkey - the donkey → the donkeys

## Rule 6: Nouns - Indefinite Article

No explicit indefinite article; "fo" (one) is used to specify "a certain" or "one".

Add "fo" after noun for specificity (e.g. musu → musu fo).

musu - a cat

musu fo - a (certain) cat, one cat

## Rule 7: Nouns - Gender

No grammatical gender; specific words indicate male/female for living beings.

alboro - man

wayboro - woman

## Rule 8: Verbs - Completed Action (Past Tense)

Verbs without auxiliaries indicate completed actions (past tense).

Subject + Verb (e.g. ay neera).

ay neera - I sold

a neera - he/she sold

zankaa kani - the child went to bed

## Rule 9: Verbs - Uncompleted Action (Future Tense)

Future tense uses the auxiliary "ga" before the verb.

Subject + ga + Verb (e.g. ay ga neera).

ay ga neera - I will sell

i ga neera - they will sell

## Rule 10: Verbs - Continuous Aspect

Continuous aspect uses "go no ga" before the verb for ongoing actions.

Subject + go no ga + Verb (e.g. ay go no ga neera).

ay go no ga neera - I am selling

a go no ga neera - he/she is selling

## Rule 11: Verbs - Subjunctive

Subjunctive uses "ma" to indicate possible actions.

Subject + ma + Verb (e.g. ay ma neera).

ay ma neera - I should sell

ni ma neera - you should sell

## Rule 12: Verbs - Imperative

Imperative uses "ma" or 'wa" before the verb, or just the verb alone.

p18-01.png

p18-02.png

p18-03.png

p18-04.png

## Rule 13: Verbs - To Be

The verb "to be" varies by context: "go", "ya ... no", or "ga ti".

A go fu - He/she is at home

Ay ya alfa no - I am a teacher

Nga ga ti wayboro - She is a woman

## Rule 14: Verbs - Irregular Verbs

Some verbs place objects unusually (e.g. direct object before verb without "na").

Ay di a - I saw him/her

A ne ay se - He/she said to me

## Rule 15: Adjectives - Qualifying Adjectives

Adjectives follow the noun they modify.

fu beeri - a big house

hansi kayna - a small dog

## Rule 16: Sentence Structure - Basic Order

Basic sentence order is Subject-Verb-Object (SVO).

Ay neera bari - I sold a horse

## Rule 17: Sentence Structure - Direct Object

Direct object before the verb requires "na" in the past positive.

Ay na bari neera - I sold a horse

## Rule 18: Sentence Structure - Indirect Object

Indirect object is marked with "se" after the object.

Ay no bari wayboro se - I gave a horse to the woman

## Rule 19: Negation - Past Negative

Past negative uses "mana" after the subject.

Ay mana neera - I did not sell

## Rule 20: Negation - Present/Future Negative

Present/future negative uses "si" instead of "ga".

Ay si neera - I do not / will not sell

## H Topics Selected

In this section, we provide the list of topics-and a short description for each-we used for dataset creation throughout this paper.

## I Prompt Templates

In this section, we show all the different prompt templates used in the InstructLR framework.

## I.1 Seed Instructions Prompt Template

## I.2 Instruction-Response Prompt Template

We fed the Gemini model with the prompt below to obtain an LRL instruction-response pair from a French input.

## J Generated Datasets Snapshots

Table 10: List of the 20 topics used for dataset generation.

p19-01.png

p19-02.png

Figure 5: Prompt used for generating seed instructions from a specific domain.

p19-03.png

Figure 6: Prompt configuration for generating Low-Resource Language (LRL) instruction pairs.

Table 11: Snapshot of 20 instruction-response pairs from ZarmaInstruct-50k. Snapshot of the Generated Drafts. Columns represent: instr_fr = French instruction, instr_lrl = Instruction in target LRL, resp_lrl = Response in LRL, CoT_lrl = Chain of Thoughts in response generation in LRL (N/A for non-reasoning topic), topic_fr = Topic name in French, lang = Language code.

p20-01.png
