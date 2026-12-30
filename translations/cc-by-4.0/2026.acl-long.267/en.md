> Source text of "AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages" by Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani, https://aclanthology.org/2026.acl-long.267/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriqueLLM: How Data Mixing and Model Architecture Impact Continued Pre-training for African Languages

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, David Ifeoluwa Adelani

**Affiliations**  
Hao Yu1,2, Tianyi Xu1,2, Michael A. Hedderich3,  
Wassim Hamidouche4, Syed Waqas Zamir4, David Ifeoluwa Adelani1,2,5  
1McGill University, Canada, 2Mila-Quebec AI Institute, Canada,  
3LMU Munich & Munich Center for Machine Learning, Germany,  
4Microsoft AI for Good Research Lab, 5Canada CIFAR AI Chair  
Correspondence: , 

## Abstract

Large language models (LLMs) are increasingly multilingual, yet open models continue to underperform relative to proprietary systems, with the gap most pronounced for African languages. Continued pre-training (CPT) offers a practical route to language adaptation, but improvements on demanding capabilities such as mathematical reasoning often remain limited. This limitation is driven in part by the uneven domain coverage and missing task-relevant knowledge that characterize many low-resource language corpora. We present AfriqueLLM, a suite of open LLMs adapted to 20 African languages through CPT on 26B tokens. We perform a comprehensive empirical study across five base models spanning sizes and architectures, including Llama 3.1, Gemma 3, and Qwen 3, and systematically analyze how CPT data composition shapes downstream performance. In particular, we vary mixtures that include math, code, and synthetic translated data, and evaluate the resulting models on a range of multilingual benchmarks. Our results identify data composition as the primary driver of CPT gains. Adding math, code, and synthetic translated data yields consistent improvements, including on reasoning-oriented evaluations. Within a fixed architecture, larger models typically improve performance, but architectural choices dominate scale when comparing across model families. Moreover, strong multilingual performance in the base model does not reliably predict post-CPT outcomes; robust architectures coupled with task-aligned data provide a more dependable recipe. Finally, our best models improve long-context performance, including document-level translation. Models have been released on Huggingface.

## 1 Introduction

Large language models (LLMs) are becoming increasingly multilingual, with proprietary models pre-trained on hundreds of languages (Jaech et al., 2024; Comanici et al., 2025). Open models follow a similar trend, but the performance gap with proprietary LLMs is often larger for low-resource languages, particularly African languages (Adelani et al., 2025; Adebara et al., 2025). This gap highlights an opportunity to develop language- or region-specific LLMs for these languages.

Since the advent of pretrained language models such as BERT (Devlin et al., 2019), continued pre-training has become a standard approach for adapting models to new domains and languages (Gururangan et al., 2020a; Chau and Smith, 2021; Alabi et al., 2022a), and has recently been scaled to modern LLMs (Nguyen et al., 2024; Ji et al., 2025a; Buzaaba et al., 2025a). While CPT often yields significant improvements for natural language understanding (NLU) and translation tasks, gains on more challenging tasks, such as mathematical reasoning or knowledge-based QA (e.g., MMLU (Hendrycks et al., 2021)), remain limited due to uneven knowledge coverage across languages, with low-resource languages often spanning fewer domains (Buzaaba et al., 2025a).

To further improve downstream performance, LLMs are increasingly trained on heterogeneous data sources such as math, code, and other knowledge-rich corpora. These sources are often scarce in low-resource languages, yet they can substantially boost performance across a wide range of downstream tasks (Aryabumi et al., 2024; Bakouch et al., 2025; Li et al., 2025b). Recent work also shows that multilingual capability can be improved by training on machine-translated English data covering diverse domains, achieving competitive results even without adding monolingual data in the target languages (Wang et al., 2025b). Despite these advances, we still lack a comprehensive empirical understanding of how incorporating heterogeneous sources affects CPT outcomes for low-resource languages. In this work, we address this gap by systematically studying CPT data mixtures and analyzing how base-model architecture and prior language coverage influence downstream performance after adaptation.

We introduce AfriqueLLM, a suite of open language models adapted to 20 African languages via efficient continued pre-training (CPT) on 26B tokens. We perform CPT on several base model spanning different architectures and scales, including Llama 3.1 8B, Gemma 3 (4B and 12B), and Qwen 3 (4B, 8B, and 14B). Across these backbones, we systematically vary the CPT data mixture to quantify its impact on downstream performance. AfriqueLLM achieves strong results on multilingual benchmarks for models with fewer than 15B parameters, while largely preserving English performance.

Our evaluation leads to four main findings. (1) The CPT data mixture is the strongest determinant of gains. Adding math, code, and synthetic translated data consistently improves performance. (2) Within a fixed architecture, larger models generally perform better. Across architectures, however, scale alone is not predictive; for example, CPT-adapted Qwen 3 8B is competitive with Gemma 3 12B. (3) Strong multilingual proficiency of the base model does not reliably translate into better post-CPT results. Instead, architectural choices and task-aligned data are more predictive. (4) Our best models, Qwen 3 (8B and 14B), better preserve performance in high-resource languages after CPT and achieve strong results on long-context tasks such as document-level translation.

We hope these findings inform more effective adaptation of LLMs to low-resource languages. To support future work, we will publicly release our CPT-adapted AfriqueLLMs.

## 2 Related Work

The landscape of LLMs has undergone a paradigm shift from model-centric architectures to data-centric methodologies. While early foundational work focused on scaling parameters and compute (Kaplan et al., 2020; Brown et al., 2020), recent advancements in 2024 and 2025 have demonstrated that data quality, mixture ratios, and curriculum learning are the primary drivers of performance (Team, 2024; Yang et al., 2025a; Bakouch et al., 2025; Olmo et al., 2025; NVIDIA et al., 2025). This section focuses on two important aspects of pre-training: (1) Data mixture and (2) Continued pre-training for low-resource languages.

## 2.1 Data Quality, Mixture, and Synthetic Data

Data Quality and Curation. Recent efforts have focused on improving the quality of web collected data such as FineWeb (Penedo et al., 2024) dataset in the English setting. In multilingual settings, FineWeb2 (Penedo et al., 2025) extends these pipelines to scale pre-training data processing to over 1,000 languages. In the African context, this focus on quality has led to the creation of specialized datasets, such as WURA (Oladipo et al., 2023) and MADLAD-400 (Kudugunta et al., 2023).

Data Mixture and Ratios The importance of dynamic data mixtures is exemplified by the training recipes of recent models like SmolLM2 (allal et al., 2025a) and SmolLM3 (Bakouch et al., 2025), which utilize multi-stage training curricula that adjust the ratio of web, code, and math data over time. OLMo2 and OLMo3 OLMo et al. (2025); Olmo et al. (2025) further validate this approach by introducing specialized data mixes (e.g., Dolmino Mix) during the annealing phase. The scarcity of high-quality natural text for reasoning and low-resource languages has driven the adoption of synthetic data. Joshi et al. (2024) and NVIDIA (2024) demonstrate that synthetic data can effectively bridge the gap in model alignment and pre-training. Phi-4 (Abdin et al., 2024) relies heavily on synthetic data for reasoning capabilities. In the context of multilingual pre-training, Wang et al. (2025a) and Ji et al. (2025b) show that machine-translated data from high-resource languages can significantly enhance multilingual pre-training, effectively transferring missing knowledge to low-resource languages.

## 2.2 Continued Pre-training

The release of powerful open-weight models has broadened access to state-of-the-art language technology. Recent families such as Llama 3.1 (Team, 2024), Qwen 3 (Yang et al., 2025a), and Gemma 3 (Team et al., 2025a) provide strong foundations for downstream adaptation. For languages and domains that are underrepresented during initial pre-training, CPT remains a primary adaptation approach (Gururangan et al., 2020b). CPT has been used to build some of the strongest BERT-based models for African languages, including the AfroXLMR series (Alabi et al., 2022b; Adelani et al., 2024a; Li et al., 2025a).

In the LLM setting, recent work has studied more efficient CPT strategies, such as learning-rate re-warming (Gupta et al., 2023a) and replay buffers (Ibrahim et al., 2024), to reduce catastrophic forgetting. Building on these ideas, Uemura et al. (2024) and Buzaaba et al. (2025b) adapt open LLMs to African languages, releasing AfriInstruct and Lugha-Llama and showing that CPT can yield substantial gains without training from scratch.

Our work builds on CPT and explores new CPT data mixtures to develop AfriqueLLM, a suite of models adapted to the linguistic and cultural diversity of Africa.

## 3 AfriqueLLM: Data & Training Recipe

## 3.1 Dataset Curation

High-quality and diverse training data is essential for effective language modeling. To mitigate data scarcity for African languages, we curate a 26B-token corpus designed for continued pre-training (CPT). Our corpus combines monolingual text with code, mathematics, and domain-specific synthetic data to better cover the knowledge and skill distributions needed for downstream tasks. We describe the resulting data pipeline below.

African Monolingual Data. We collect text for the 20 most resource-rich African languages by combining three complementary sources (Table 1): FineWeb2 (Penedo et al., 2025), WURA (Oladipo et al., 2023), and MADLAD-400 (Kudugunta et al., 2023). FineWeb2 provides the backbone of our corpus due to its scale and strong filtering. We add document-level data from WURA to increase contextual diversity and longer-range coherence, and we use MADLAD-400 to improve coverage for the lower-resource languages in our set. To mitigate catastrophic forgetting during CPT, we include four high-resource languages, English, French, Portuguese, and Arabic, capped at 1B tokens per language, following Oladipo et al. (2023). Detailed corpus statistics appear in Table 8 in Appendix A.

Sampling Strategy. African-language corpora are highly imbalanced, which can cause high-resource languages to dominate training. To mitigate this, we use UniMax sampling (Chung et al., 2023), which caps each high-resource language at approximately 1B tokens and upsamples lower-resource languages for up to five epochs. This produces a more balanced sampling distribution and increases coverage of underrepresented languages (see the UniMax column in Table 1).

p03-01.png

Table 1: Token distribution for the 24 languages pretrained. High-resource languages are capped at 1B tokens. Syn. denotes synthetic data.

Code (C) and Mathematics (M) Reasoning and logical abilities are often weaker in models adapted to low-resource languages. To strengthen these skills, we incorporate approximately 1B tokens of Python code from CornStack (Suresh et al., 2025) and approximately 1B tokens of educational mathematics content from FineMath-4+ (Allal et al., 2025). We also hypothesize that such structured data acts as a cognitive anchor during CPT. Maintaining a substantial fraction of code and math may help preserve internal consistency and reduce the loss of previously acquired capabilities that can occur when adaptation data is dominated by noisy monolingual web text (Yang et al., 2025a; Bakouch et al., 2025; allal et al., 2025a).

Synthetic Data (S) We enrich our training corpus with 324M tokens of machine-translated content drawn from diverse web domains and mathematical reasoning questions to increase topical coverage. Following the domain-centric curation framework of Wettig et al. (2025), we select 10 domains from Web Organizer (Wettig et al., 2025), which span 20 topics. This design serves two goals. First, it introduces high-quality lexical and conceptual coverage for domains that are sparse in many African-language corpora. Second, it functions as a form of distributional replay buffer (Gupta et al., 2023a): translating high-quality English sources into the target languages helps preserve broad, general-purpose knowledge and stabilizes continued pre-training by keeping the training distribution closer to that of high-resource pre-training.

We use GPT-4.1 for translation due to its strong performance on AfroBench. We translate the selected documents into 17 African languages, excluding Arabic dialects because they are already well represented in our corpus. The resulting translated dataset spans the 10 domains of Food and Dining, Health, History, Industrial, Politics, Science and Technology, Software Development, Travel, Education and Jobs, and Entertainment. In addition, we translate mathematical reasoning questions, thinking traces and solutions from OpenMathReasoning (Moshkov et al., 2025) (the cot split) and include them as an eleventh domain.

Translation Data (P) To refine cross-lingual alignment, we explored the integration of parallel data from the NLLB project (NLLB Team et al., 2022). Although we initially collected 1B bilingual pairs, quality control was paramount. We applied a rigorous filtering threshold of 0.7 using SSA-COMET (Li et al., 2025a)—a regression model for machine translation (MT) quality estimation (QE) specifically optimized for African languages. This process yielded a high-quality subset of 4M samples (approx. 456M tokens), ensuring that only the most reliable translation pairs contributed to the model's multilingual capabilities.

Overall, our curation process yields several dataset mixtures, like CMS and CMSP, totaling 25.2B and 25.6B tokens respectively, with the detailed per-language distribution across all 24 training languages presented in Table 1 and further elaborated in Appendix D.

## 3.2 Training Setup

Experiments were conducted using the LLaMA-Factory (Zheng et al., 2024) framework on a high-performance cluster (up to 16 nodes, 64 NVIDIA H100 GPUs). We maximized training throughput and memory efficiency by employing sequence packing, DeepSpeed ZeRO-1/ZeRO-2 (Rasley et al., 2020), Flash Attention 3 (Shah et al., 2024), and Liger Kernel (Hsu et al., 2025).

Hyperparameter Tuning Following the continual pre-training strategies of Gupta et al. (2023b) and Bakouch et al. (2025), we performed an extensive ablation study to tailor hyperparameters for the African language context. Our search yielded three key insights based on the gemma-3-4b/12b-pt:

1. Learning Rate: A sweep from 1e-6 to 2e-4 revealed that 5e-5 optimally balances the retention of prior knowledge with the acquisition of new linguistic features.

2. Context Length: Evaluating window sizes of 4k, 16k, and 32k tokens, we found that the 16k sequence length provided the best performance on reasoning tasks such as AfriMGSM.

3. Learning Rate Scheduler: We fine-tuned the cosine scheduler, setting a minimum learning rate ratio of 0.01 and a warmup ratio of 0.001 to ensure training stability.

We maintained a global batch size of 4M tokens across all runs, dynamically adjusting gradient accumulation steps to accommodate varying hardware configurations. Full configuration details and grid search results are available in Appendix B.2.

## 4 Evaluation Setting

We use a comprehensive evaluation suite to assess model performance across Africa's diverse linguistic landscape. Our primary benchmark is AfroBench (Ojo et al., 2025), which covers 64 languages across 15 tasks.

AfroBench-Lite To facilitate efficient yet comprehensive evaluation, we focus on the AfroBench-Lite subset, which selects 7 representative tasks/datasets covering key capabilities: AfriMGSM (Math), AfriMMLU (Knowledge), AfriXNLI (natural language inference) (Adelani et al., 2024c), Belebele (Reading Comprehension) (Bandarkar et al., 2024), Flores (Translation) (Goyal et al., 2022), Injongo (Intent Classification) (Yu et al., 2025), and SIB (topic classification) (Adelani et al., 2024b). While the original AfroBench-Lite evaluated on only 14 languages, we expanded the coverage of our evaluation to all African languages covered in each dataset/task.

Metrics We strictly adhere to the lm-eval (Gao et al., 2024) tasks established by AfroBench to ensure comparability. Note that as our models are pretrained checkpoints without any instruction tuning, we report few-shot (5-shots) results for all tasks except AfriMGSM (where the default setting is 8-shots). For translation tasks (Flores), we utilize SSA-COMET (Li et al., 2025a) rather than lexical overlap metrics like ChrF++ (Popović, 2017) from the official AfroBench since recent studies indicate that SSA-COMET correlates significantly better with human judgment for African languages, offering a more accurate assessment of semantic quality (Li et al., 2025a). All evaluations utilize the Hugging Face or vLLM backend (Kwon et al., 2023) with "do_sample=False".

Baseline Models To evaluate the effectiveness of our data mixture and scaling laws, we selected several state-of-the-art open-weight models as baselines: the Google Gemma 3 series (Team et al., 2025b), Meta Llama 3.1 series (Team, 2024), and Alibaba Qwen 3 series (Yang et al., 2025b). Gemma 3 is renowned for its extensive multilingual support, while Llama 3.1 represents a highly optimized predecessor in the open-source landscape. We included the Qwen 3 series due to its strong performance in mathematical reasoning, despite its limited native support for African languages. Our experimental pipeline first validates the data mixture using Gemma 3 (4B and 12B) and subsequently scales these findings to Llama 3.1 (8B) and Qwen 3 (4B, 8B and 14B) base models.

## 5 Experiments Results

## 5.1 Data Mixture Ablation

To identify the optimal recipe for African language adaptation, we perform an ablation study on Gemma 3 (4B and 12B), evaluating four benchmarks: Flores (MT), AfriXNLI (NLI), AfriMGSM (Math), and AfriMMLU (QA). Results are shown in Table 2.

The Monolingual Trade-off Adding only monolingual data (22B tokens) yields substantial gains on non-reasoning tasks, with MT (Flores) and NLI (AfriXNLI) improving by over 10% relative to the base model. However, for the 12B model, challenging reasoning datasets (AFRIMGSM and AFRIMMLU) decline slightly (e.g., 24.1 → 23.8 on AfriMGSM and 48.2 → 46.7 on AfriMMLU). We attribute this to catastrophic forgetting of reasoning priors when exposed to large volumes of raw web text that are less heterogeneous for low-resource languages.

p05-01.png

Table 2: Ablation of CPT Data mixture. We report result on African languages covered in CPT. C = Code, M = Math, S = Synthetic, P = Parallel. Best results among adapted models are in bold, and our final configurations are highlighted in green. Compare to base model: improvement with ↑ and degradation with ↓.

Performance Recovery via Code and Math Integrating additional 2B tokens of Code and Math (CM) reverses this trend. For the 4B model, CM improves performance across all tasks compared to monolingual data only. For the 12B model, all configurations that include code and math (CMP, CMS, CMSP) similarly recover reasoning performance, demonstrating the importance of adding datasets with structured reasoning such as Code. This finding aligns with prior work showing that CM enhances generalization to other tasks (allal et al., 2025b; Aryabumi et al., 2025).

Data Quality vs. Scale At 12B scale, we observe a divergence regarding parallel data (P). While NLLB parallel data (CMP) provides marginal gains for the 4B model, it becomes detrimental for the 12B model compared to CMS. Specifically, CMS (Monolingual + Code/Math + Synthetic) achieves the highest scores on MGSM (30.9) and Flores (66.2), whereas adding parallel data (CMSP) causes performance reduction.

Drawing from mid-training recipes in Zheng et al. (2025); Bakouch et al. (2025), we hypothesize that larger models are more sensitive to data quality: noisy parallel corpora like NLLB, even when filtered, benefit smaller models but harm larger ones. Accordingly, we adopt CMS as our primary recipe.

p06-01.png

Table 3: Task-level performance comparison between Base models and our Continued Pre-Trained (CPT) models. Best results are bolded, second-best are underlined. ∆Abs and ∆Rel show absolute and relative improvements over base models, with purple highlighting Qwen's superior gains.

## ▷ Takeaway 1: The Quality-Scale Sensitivity

Leveraging synthetic data and datasets with structured reasoning such as Math & Code improves CPT generalization. For larger models (12B+), high-quality synthetic data is a more effective bridge than noisy parallel corpora.

## 5.2 Impact of Model Selection and Scaling

Table 3 shows the result of leveraging the CMS recipe across various model architectures and model sizes.

"Zero-to-Hero" Effect in Qwen 3 The most striking finding is the performance jump in the Qwen 3 series, with relative improvements of 74.4% (4B), 76.5% (8B) and 57.8% (14B) over their respective base models, while the Gemma 3 series achieved 18.8% (4B) and 7.3% (12B) relative improvement. We term this the "Zero-to-Hero" effect. Despite minimal official support for African languages and the weakest baseline performance (Qwen 3 8B avg.: 33.47), AfriqueQwen exhibits the highest relative gains, outperforming similarly-sized AfriqueGemma variants on all tasks except translation (Flores), where Gemma's native multilingual pre-training provides an expected advantage. We extend this analysis to the broader 4B Qwen family in Section 5.5. And even notably, AfriqueQwen-14B (63.58) outperforms Gemma 3 27B (60.71) by +2.87 points overall, with significant advantages on AfriMGSM (+9.64) and Flores (+15.36), despite being less than half the size.

These results suggest that Qwen 3 models largely preserve their High-Resource Languages (HRLs) performance when adapted to Low-Resource Languages (LRLs) via CPT. Consistent with the Qwen 3 technical report, Qwen 3 14B outperforms Gemma 3 12B on HRLs. We hypothesize that Qwen 3 benefits from stronger latent fast adaptation capabilities that are more effectively unlocked through CPT, highlighting that a strong HRL base model priors are more critical for cross-lingual adaptation than prior language familiarity.

Comparison with Other CPT African LLMs Compared to Lugha-Llama-8B-wura (Buzaaba et al., 2025b), adapted using only WURA monolingual data (Oladipo et al., 2023) on the same Llama 3.1 8B base, AfriqueLlama shows close score to Lugha, and outperforms it in 4 of 7 tasks, particularly reasoning (MGSM: 17.51 vs. 9.46) and translation (Flores: 63.60 vs. 49.90).

Marginal Effects of Model Size As expected, relative improvement from CPT decreases with model size (Gemma 4B: +18.8% vs. 12B: +7.3%) with the same training data mixture, consistent with scaling laws in prior work (Ye et al., 2024; He et al., 2024). However, even at 14B parameters, Qwen shows substantial gains (+57.8%), indicating significant headroom for African language adaptation.

p07-01.png

Figure 1: Performance comparison across language groups: High-Resource PT (English), African PT, and African Non-PT. We report the average score across all benchmarks excluding Flores. Hatched bars represent base models, while solid bars represent their Afrique-adapted counterparts. Values above the bars indicate the absolute improvement (∆) after adaptation.

p07-02.png

Table 4: High-Resource Language (HRL) performance comparison between base models and Afrique-adapted models. Red values indicate performance drops, highlighting the trade-off when adapting models for African languages. ∆% denotes relative difference.

## ▷ Takeaway 2: Foundation Ability Matters

A base model's "strong ability" is a more potent starting point for CPT than its "language coverage." Strong foundation ability priors can be effectively mapped to new languages with high-quality data mixture.

## 5.3 Language-wise Analysis

Here, we analyze the impact of CPT across three language resource levels (Figure 1): High-Resource Pre-Trained (HRL-PT) language — English that is well-represented in base model pre-training; African Pre-Trained (Afr-PT) languages included in our CPT corpus (e.g., Swahili, Amharic); and African Non-Pre-Trained (Afr-NPT) languages absent from both base and CPT training (e.g., Ewe, Lingala). Figure 1 reveals three key findings: (1) Targeted gains on Afr-PT languages. All models show substantial improvements on CPT-covered African languages, with Qwen 3 8B achieving the highest gain (+24.9 points). (2) Minimal transfer to unseen languages. Performance on Afr-NPT languages remains largely unchanged for most models, indicating that CPT primarily benefits explicitly covered languages. Interestingly, AfriqueQwens show modest positive transfer (+4.4, +2.7), suggesting that the CPT models leverage cross-lingual transfer from related languages from same family e.g. Lingala could benefit from other Bantu languages (like Swahili & Kinyarwanda) even when not covered. (3) Less catastrophic forgetting for HRLs While most models exhibit HRL decline, Qwen 3 8B maintains near-parity (+0.2), demonstrating that with a strong HRL base, CPT can enhance low-resource languages without sacrificing too much high-resource performance. This is further supported by AfriqueQwen-14B's +10.6 gain on Afr-PT languages with only -3.2 loss on HRL. Overall, the mixture of prior model capability and CPT data composition allows for balancing improvements in LRLs while controlling degradation in HRLs.

## ▷ Takeaway 3: Language Transfer Limits

"CPT favours seen languages in data mixtures." Including HRLs in the CPT data mixture mitigates catastrophic forgetting on HRLs, but yields limited transfer to unseen languages.

HRL degradation across models Table 4 quantifies catastrophic forgetting on English and French. Compared to the massive African language gains (up to +76.5% in Table 3), HRL performance drops are contained but noteworthy. Llama 3.1 8B shows the steepest average decline (-10.2% relative), followed by Gemma 3 models (-5.6% to -6.2%). In contrast, the Qwen 3 series exhibits the smallest average HRL degradation (-1.6% for 8B, -3.8% for 14B), showing they are slightly better in preventing catastrophic forgetting.

p08-01.png

Table 5: Language-wise average performance improvement across all benchmarks on CPT covered languages. Green values indicate gains after Afrique adaptation. Bold and underline denote the best and second-best improvements per language.

Granular Analysis on Afr-PT Languages Table 5 provides a detailed breakdown across 11 CPT-covered African languages, averaged across tasks. Gains are consistent across all languages and models, with many low-resource languages benefiting most: Oromo (orm) and Yoruba (yor) show the highest deltas (e.g., +16.1 and +17.2 for AfriqueGemma-4B). In contrast, Swahili (swa) shows more modest gains (+1.7 to +20.8). For Qwen 3, improvements are even more astounding: AfriqueQwen-8B exceeds +25 absolute points in 10 of 11 languages, peaking at +37.1 in Hausa. This confirms our hypothesis that previously underrepresented languages benefit most from our data mixture. The more detailed results across all languages and tasks are presented in Appendix D.

## 5.4 Document-Level Translation

To evaluate whether our models with 16K tokens sequence length improve long-context translation, we benchmark on AFRIDOC-MT (Alabi et al., 2025) (health domain), a document-level parallel corpus covering English and five African languages (Amharic, Hausa, Swahili, Yoruba, Zulu). We use pseudo-documents with k = 10 sentences and report document-level chrF (d-chrF) scores with 3-shot prompting. Table 6 shows that all AfriqueLLMs excel at document-level translation despite never seeing AFRIDOC-MT training data during CPT. We compare performance to Llama 3.1 SFT₁₀ baseline that was instruction fine-tuned on 4,060 health documents (812 per language pair).

p08-02.png

Table 6: Document-level translation (d-chrF, k = 10) on AFRIDOC-MT health domain with 3-shot prompting. Baseline: Llama 3.1 8B SFT₁₀—fine-tuned on 4K documents from AFRIDOC-MT (Alabi et al., 2025).

For eng→xx, AfriqueGemma-12B achieves the best average (60.2), outperforming the task-specific SFT model (47.8) by +12.4 points. AfriqueQwen-14B (59.2) and AfriqueLlama-8B (58.5) also substantially exceed the SFT baseline, demonstrating that CPT provides robust long-context translation capabilities.

For xx→eng, AfriqueQwen-14B leads with 73.5, closely followed by AfriqueGemma-12B (73.3). Notably, both surpass the task-specific SFT₁₀ model (68.0), showing that CPT's general-purpose training can even exceed in-domain fine-tuning for certain translation directions.

p09-01.png

Table 7: Qwen3 Family. Overall is the 7-task average (all benchmarks from Table 3). ∆ and ∆% denote absolute and relative gains over the corresponding base model. Bold marks the best among 4B Qwen Afrique variants. †Relative to AfriqueQwen3.5-4B (with 5B+5B tokens of Code/Math replaced original 1B+1B tokens of Code/Math).

## 5.5 Qwen3 Family: From Limited Multilingual to Multilingual Base Model

To investigate the interplay between base-model multilingual coverage and data-mixture composition at smaller scale, the Qwen 3 and 3.5 series provide an ideal comparison, as they share the same architecture but differ in multilingual pre-training scope. Table 7 compares Qwen 3 4B (limited multilingual coverage) with Qwen 3.5 4B (expanded language support).

Switching from Qwen 3 4B to the more multilingual Qwen 3.5 4B base substantially raises the starting point (31.49 → 46.01), which translates to a higher absolute post-CPT score (AfriqueQwen3.5-4B: 57.12 vs. AfriqueQwen-4B: 54.94) but a smaller relative gain (+24.2% vs. +74.4%). The stronger multilingual prior improves translation (Flores: 63.55 vs. 59.82) and language understanding tasks (AfriMMLU: 43.66 vs. 43.04), yet slightly weakens math-focused AfriMGSM (30.47 vs. 33.09). Increasing the Code and Math budget from 1B+1B tokens to 5B+5B tokens (EXTENDEDCM) largely recovers this gap on AfriMGSM (30.47 → 34.17) while also yielding consistent gains on AfriMMLU (43.66 → 45.26) and AfriXNLI (41.05 → 41.94), pushing the overall score to 58.26—comparable to AfriqueGemma-12B (58.82) at one-third the parameter count.

This confirms that strong multilingual priors primarily benefit language-knowledge-intensive tasks such as translation—a pattern observed in both the Gemma 3 series and Qwen 3.5 4B. Meanwhile, the drop in math reasoning can be recovered by adding more domain-specific data. Notably, EXTENDEDCM improves most metrics while incurring only a negligible decrease on Flores, demonstrating that Code and Math data remain broadly beneficial across tasks, consistent with the findings from our data mixture ablation (Section 5.1).

## 6 Conclusion

We introduce AfriqueLLM, a suite of LLMs adapted for 20 African languages via efficient CPT on 26B tokens. Our key findings are: (1) data mixture matters most—combining monolingual text with code, math, and synthetic data (CMS) yields state-of-the-art results while preserving reasoning; (2) base model strong capability trumps multilingual coverage—Qwen 3, despite minimal African language support, achieves the highest performance after CPT, with AfriqueQwen-14B (63.58) outperforming Gemma 3 27B (60.71) at less than half the size; and (3) high-quality synthetic data provides a scalable bridge for low-resource languages, with AfriqueQwen-14B surpassing the 54B NLLB-MoE on translation. We will release our models to advance African language AI research.

As a future work, we plan to conduct a more comprehensive exploration and analysis on why Qwen 3 series models provides such a strong improvement after CPT, than similar architectures such as Gemma 3.

## 7 Limitations

Scope Constraints. Our study has several coverage limitations: (1) Language coverage: We cover 20 African languages, leaving hundreds unsupported—languages with minimal digital presence remain challenging. (2) Model scale: Resource constraints limited experiments to 14B parameters; larger models (30B+) may exhibit different adaptation dynamics and potential better performance, like "Qwen3-30B-A3B-Base" and "Gemma 3 27b PT" and potential better performance, like "Qwen3-30B-A3B-Base" and "Gemma 3 27b PT". (3) Training stage: We focus on base model CPT without instruction tuning—the scarcity of high-quality instruction data for African languages remains a bottleneck for downstream deployment. (4) Hyperparameters: Scaling to 12B+ prevents exhaustive search; we relied on heuristics from smaller model, which may not be optimal across architectures.

Training Stability and Efficiency. We observed intermittent gradient norm spikes during training, suggesting latent optimization instabilities. While these did not cause divergence, future work could explore matrix optimizers like Muon (Liu et al., 2025) for improved stability. Our framework achieves 31–34% Model FLOPs Utilization (Appendix B.3), competitive for general-purpose setups but leaving room for improvement via specialized frameworks like Megatron-LM (Shoeybi et al., 2019).

## 8 Acknowledgment

This research was supported in part by the Natural Sciences and Engineering Research Council (NSERC) of Canada. This work was partially supported by Azure sponsorship credits granted by Microsoft's AI for Good Research Lab. We are grateful for the support from IVADO and the Canada First Research Excellence Fund.

## Notes

1 AfriqueLLM Collection https://huggingface.co/collections/McGill-NLP/afriquellm

2 All token counts reported in this paper are computed using the Gemma 3 tokenizer.

4 For the data mixture ablation study, we use the HuggingFace backend with lm-eval for accuracy, while all other benchmarks use vLLM to reduce computation cost. As a result, relative trends are consistent, but absolute scores may differ between Table 2 and Table 3.

3 Qwen 3 supported languages https://qwenlm.github.io/blog/qwen3/#key-features

5 Probably because it was pre-trained on 119 languages

## References

Marah Abdin, Jyoti Aneja, Harkirat Behl, Sébastien Bubeck, Ronen Eldan, Suriya Gunasekar, Michael Harrison, Russell J. Hewett, Mojan Javaheripi, Piero Kauffmann, James R. Lee, Yin Tat Lee, Yuanzhi Li, Weishung Liu, Caio C. T. Mendes, Anh Nguyen, Eric Price, Gustavo de Rosa, Olli Saarikivi, and 8 others. 2024. Phi-4 technical report.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024a. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba Alabi, Yanke Mao, Haonan Gao, and En-Shiun Lee. 2024b. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Zhuang Yun Jian, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, and 1 others. 2024c. Irokobench: A new benchmark for african languages in the age of large language models. ArXiv, abs/2406.03368.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022a. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022b. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025a. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben allal, Anton Lozhkov, Elie Bakouch, Gabriel Martin Blazquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Agustín Piqueres Lajarín, Hynek Kydlíček, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan Son NGUYEN, Ben Burtenshaw, Clémentine Fourrier, Haojun Zhao, Hugo Larcher, Mathieu Morlon, Cyril Zakka, and 3 others. 2025b. SmolLM2: When smol goes big - data-centric training of a fully open small language model. In Second Conference on Language Modeling.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, and 3 others. 2025. Smollm2: When smol goes big - data-centric training of a small language model. Preprint, arXiv:2502.02737.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2024. To code, or not to code? exploring impact of code in pre-training. arXiv preprint arXiv:2408.10914.

Viraat Aryabumi, Yixuan Su, Raymond Ma, Adrien Morisot, Ivan Zhang, Acyr Locatelli, Marzieh Fadaee, Ahmet Üstün, and Sara Hooker. 2025. To code or not to code? exploring impact of code in pre-training. In The Thirteenth International Conference on Learning Representations.

Elie Bakouch, Loubna Ben Allal, Anton Lozhkov, Nouamane Tazi, Lewis Tunstall, Carlos Miguel Patiño, Edward Beeching, Aymeric Roucher, Aksel Joonas Reedi, Quentin Gallouédec, Kashif Rasul, Nathan Habib, Clémentine Fourrier, Hynek Kydlicek, Guilherme Penedo, Hugo Larcher, Mathieu Morlon, Vaibhav Srivastav, Joshua Lochner, and 4 others. 2025. SmolLM3: smol, multilingual, long-context reasoner. https://huggingface.co/blog/smollm3.

Lucas Bandarkar, Davis Liang, Benjamin Muller, Mikel Artetxe, Satya Narayan Shukla, Donald Husa, Naman Goyal, Abhinandan Krishnan, Luke Zettlemoyer, and Madian Khabsa. 2024. The belebele benchmark: a parallel reading comprehension dataset in 122 language variants. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 749–775, Bangkok, Thailand. Association for Computational Linguistics.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss,

Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, and 12 others. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025a. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025b. Lugha-llama: Adapting large language models for african languages.

Ethan C. Chau and Noah A. Smith. 2021. Specializing multilingual language models: An empirical study. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 51–61, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Hyung Won Chung, Xavier Garcia, Adam Roberts, Yi Tay, Orhan Firat, Sharan Narang, and Noah Constant. 2023. Unimax: Fairer and more effective language sampling for large-scale multilingual pretraining. In The Eleventh International Conference on Learning Representations.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, and 1 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Leo Gao, Jonathan Tow, Baber Abbasi, Stella Biderman, Sid Black, Anthony DiPofi, Charles Foster, Laurence Golding, Jeffrey Hsu, Alain Le Noac'h, Haonan Li, Kyle McDonell, Niklas Muennighoff, Chris Ociepa, Jason Phang, Laria Reynolds, Hailey Schoelkopf, Aviya Skowron, Lintang Sutawika, and 5 others. 2024. A framework for few-shot language model evaluation.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The Flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023a. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Kshitij Gupta, Benjamin Thérien, Adam Ibrahim, Mats Leon Richter, Quentin Gregory Anthony, Eugene Belilovsky, Irina Rish, and Timothée Lesort. 2023b. Continual pre-training of large language models: How to re-warm your model? In Workshop on Efficient Systems for Foundation Models @ ICML2023.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020a. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Suchin Gururangan, Ana Marasović, Swabha Swayamdipta, Kyle Lo, Iz Beltagy, Doug Downey, and Noah A. Smith. 2020b. Don't stop pretraining: Adapt language models to domains and tasks. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8342–8360, Online. Association for Computational Linguistics.

Yifei He, Alon Benhaim, Barun Patra, Praneetha Vaddamanu, Sanchit Ahuja, Parul Chopra, Vishrav Chaudhary, Han Zhao, and Xia Song. 2024. Scaling laws for multilingual language models.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2021. Measuring massive multitask language understanding. In International Conference on Learning Representations.

Pin-Lun Hsu, Yun Dai, Vignesh Kothapalli, Qingquan Song, Shao Tang, Siyu Zhu, Steven Shimizu, Shivam Sahni, Haowen Ning, Yanning Chen, and Zhipeng Wang. 2025. Liger-kernel: Efficient triton kernels for LLM training. In Championing Open-source DEvelopment in ML Workshop @ ICML25.

Adam Ibrahim, Benjamin Thérien, Kshitij Gupta, Mats L. Richter, Quentin Anthony, Timothée Lesort, Eugene Belilovsky, and Irina Rish. 2024. Simple and scalable strategies to continually pre-train large language models.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, and 1 others. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025a. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Shaoxiong Ji, Zihao Li, Jaakko Paavola, Indraneil Paul, Hengyu Luo, and Jörg Tiedemann. 2025b. Massively multilingual adaptation of large language models using bilingual translation data. arXiv preprint arXiv:2506.00469.

Raviraj Joshi, Kanishk Singla, Anusha Kamath, Raunak Kalani, Rakesh Paul, Utkarsh Vaidya, Sanjay Singh Chauhan, Niranjan Wartikar, and Eileen Long. 2024. Adapting multilingual llms to low-resource languages using continued pre-training and synthetic corpus. arXiv preprint arXiv:2410.14815.

Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei. 2020. Scaling laws for neural language models. CoRR, abs/2001.08361.

Sneha Kudugunta, Isaac Caswell, Biao Zhang, Xavier Garcia, Christopher A. Choquette-Choo, Katherine Lee, Derrick Xin, Aditya Kusupati, Romi Stella, Ankur Bapna, and Orhan Firat. 2023. Madlad-400: A multilingual and document-level large audited dataset. Preprint, arXiv:2309.04662.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025a. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Zihao Li, Shaoxiong Ji, Hengyu Luo, and Jörg Tiedemann. 2025b. Rethinking multilingual continual pre-training: Data mixing for adapting LLMs across languages and resources. In Second Conference on Language Modeling.

Jingyuan Liu, Jianlin Su, Xingcheng Yao, Zhejun Jiang, Guokun Lai, Yulun Du, Yidao Qin, Weixin Xu, Enzhe Lu, Junjie Yan, Yanru Chen, Huabin Zheng, Yibo Liu, Shaowei Liu, Bohong Yin, Weiran He, Han Zhu, Yuzhi Wang, Jianzhou Wang, and 9 others. 2025. Muon is scalable for llm training.

Ivan Moshkov, Darragh Hanley, Ivan Sorokin, Shubham Toshniwal, Christof Henkel, Benedikt Schifferer, Wei Du, and Igor Gitman. 2025. Aimo-2 winning solution: Building state-of-the-art mathematical reasoning models with openmathreasoning dataset. arXiv preprint arXiv:2504.16891.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, Hang Zhang, and Lidong Bing. 2024. SeaLLMs - large language models for Southeast Asia. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), pages 294–304, Bangkok, Thailand. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation.

NVIDIA, :, Aaron Blakeman, Aaron Grattafiori, Aarti Basant, Abhibha Gupta, Abhinav Khattar, Adi Renduchintala, Aditya Vavre, Akanksha Shukla, Akhiad Bercovich, Aleksander Ficek, Aleksandr Shaposhnikov, Alex Kondratenko, Alexander Bukharin, Alexandre Milesi, Ali Taghibakhshi, Alisa Liu, Amelia Barton, and 340 others. 2025. Nvidia nemotron 3: Efficient and open intelligence.

NVIDIA. 2024. Nemotron-4 340b technical report. arXiv preprint arXiv:2406.11704.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for African languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168, Singapore. Association for Computational Linguistics.

Team Olmo, :, Allyson Ettinger, Amanda Bertsch, Bailey Kuehl, David Graham, David Heineman, Dirk Groeneveld, Faeze Brahman, Finbarr Timbers, Hamish Ivison, Jacob Morrison, Jake Poznanski, Kyle Lo, Luca Soldaini, Matt Jordan, Mayee Chen, Michael Noukhovitch, Nathan Lambert, and 50 others. 2025. Olmo 3.

Team OLMo, Pete Walsh, Luca Soldaini, Dirk Groeneveld, Kyle Lo, Shane Arora, Akshita Bhagia, Yuling Gu, Shengyi Huang, Matt Jordan, Nathan Lambert, Dustin Schwenk, Oyvind Tafjord, Taira Anderson, David Atkinson, Faeze Brahman, Christopher Clark, Pradeep Dasigi, Nouha Dziri, and 24 others. 2025. 2 olmo 2 furious.

Guilherme Penedo, Hynek Kydlíček, Loubna Ben allal, Anton Lozhkov, Margaret Mitchell, Colin Raffel, Leandro Von Werra, and Thomas Wolf. 2024. The fineweb datasets: Decanting the web for the finest text data at scale. In The Thirty-eight Conference on Neural Information Processing Systems Datasets and Benchmarks Track.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all – adapting pre-training data processing to every language. Preprint, arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Jeff Rasley, Samyam Rajbhandari, Olatunji Ruwase, and Yuxiong He. 2020. Deepspeed: System optimizations enable training deep learning models with over 100 billion parameters. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '20, page 3505–3506, New York, NY, USA. Association for Computing Machinery.

Jay Shah, Ganesh Bikshandi, Ying Zhang, Vijay Thakkar, Pradeep Ramani, and Tri Dao. 2024. Flashattention-3: fast and accurate attention with asynchrony and low-precision. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Mohammad Shoeybi, Mostofa Patwary, Raul Puri, Patrick LeGresley, Jared Casper, and Bryan Catanzaro. 2019. Megatron-lm: Training multi-billion parameter language models using model parallelism. arXiv preprint arXiv:1909.08053.

Tarun Suresh, Revanth Gangi Reddy, Yifei Xu, Zach Nussbaum, Andriy Mulyar, Brandon Duderstadt, and Heng Ji. 2025. Cornstack: High-quality contrastive data for better code retrieval and reranking. In The Thirteenth International Conference on Learning Representations.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025a. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, and 1 others. 2025b. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

Llama3 Team. 2024. The llama 3 herd of models.

Kosei Uemura, Mahe Chen, Alex Pejovic, Chika Maduabuchi, Yifei Sun, and En-Shiun Annie Lee. 2024.

AfriInstruct: Instruction tuning of African languages for diverse tasks. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 13571–13585, Miami, Florida, USA. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025a. Multilingual language model pretraining using machine-translated data.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Ifeoluwa Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025b. Multilingual language model pretraining using machine-translated data. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 28075–28095, Suzhou, China. Association for Computational Linguistics.

Alexander Wettig, Kyle Lo, Sewon Min, Hannaneh Hajishirzi, Danqi Chen, and Luca Soldaini. 2025. Organize the web: Constructing domains enhances pre-training data curation.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, Chujie Zheng, Dayiheng Liu, Fan Zhou, Fei Huang, Feng Hu, Hao Ge, Haoran Wei, Huan Lin, Jialong Tang, and 41 others. 2025a. Qwen3 technical report.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, and 1 others. 2025b. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

Jiasheng Ye, Peiju Liu, Tianxiang Sun, Jun Zhan, Yunhua Zhou, and Xipeng Qiu. 2024. Data mixing laws: Optimizing data mixtures by predicting language modeling performance.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Zhuang Yun Jian, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing K. Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Bridget Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 3 others. 2025. Injongo: A multicultural intent detection and slot-filling dataset for 16 african languages. ArXiv, abs/2502.09814.

Mao Zheng, Zheng Li, Bingxin Qu, Mingyang Song, Yang Du, Mingrui Sun, and Di Wang. 2025. Hunyuan-mt technical report.

Yaowei Zheng, Richong Zhang, Junhao Zhang, Yanhan Ye, Zheyan Luo, Zhangchi Feng, and Yongqiang Ma. 2024. Llamafactory: Unified efficient fine-tuning of 100+ language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations), Bangkok, Thailand. Association for Computational Linguistics.

## A Data Details

## A.1 Language Selection and Statistics

Table 8 provides a comprehensive overview of the language selection process and the final token counts for each language across our primary data sources: FineWeb2, WURA, and MADLAD-400. We applied a selection threshold of 90M tokens to ensure sufficient data for meaningful linguistic adaptation.

## A.2 Synthetic Data and Translation Prompts

Table 9 details the distribution of synthetic data across 11 domains. The translation process was guided by the prompts shown in Section A.2.

p14-01.png

p15-01.png

Table 8: Complete dataset collection and language selection for training. This table presents all 60+ African and high-resource languages collected from FineWeb2, Wura, and Madlad400 sources, along with the selection criteria applied. Languages with ≥90M tokens are included in the final training set (24 languages, 22.8B tokens). The "Rep." column indicates the upsampling factor applied via UniMax to balance low-resource languages. Grayed rows indicate excluded languages due to insufficient data.

p16-01.png

Table 9: Synthetic Data domain distribution. Math data is sourced from (Moshkov et al., 2025), while other domains are from (Wettig et al., 2025).

## B Training Details

## B.1 Hyperparameter Search

We conducted an extensive ablation study to identify the optimal hyperparameters for continued pre-training on African languages.

Learning Rate We performed a learning rate sweep on the Gemma 3 4B PT model with rates ranging from 1e-6 to 2e-4. Table 10 identifies 5e-5 as the optimal rate based on average scores across low-resource languages.

p16-02.png

Table 10: Ablation on learning rate. Results are reported for the Gemma 3 4B pretrained model with a fixed 16k context length. We report average scores for AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), and Translation (SSA-COMET) excluding English and French.

Context Size Using the optimal learning rate (5e-5), we evaluated context lengths of 4k, 16k, and 32k. Table 11 shows that a 16k context window yields the best performance on AfriMGSM.

Cosine Scheduler We explored the impact of the minimum learning rate (min lr) and warmup steps. Table 12 presents the results using the Gemma 3 4B pretrained model with a fixed context size of 16k.

p16-03.png

Table 11: Ablation on context length. Results are reported for the Gemma 3 4B pretrained model with a fixed 5e-5 learning rate. We report average scores for AfriMGSM (8-shot CoT), excluding English and French.

p16-04.png

Table 12: Ablation on cosine scheduler hyperparameters. Results are reported for the Gemma 3 4B pretrained model with a 16k context window. We report average scores for AfriMGSM (8-shot CoT), AfriXNLI (Direct), AfriMMLU (Direct), and Translation (SSA-COMET) excluding English and French.

## B.2 Training Configuration

The following YAML configuration was used for the continued pre-training of the AfriqueLLM models using the LLaMA-Factory framework.

p16-05.png

p17-01.png

## B.3 Training Efficiency Analysis

Table 13 summarizes the computational metrics for our continued pre-training process.

p17-02.png

Table 13: Training efficiency metrics for Continued Pre-Training (CPT) on H100 GPUs. FLOPs indicates total floating-point operations. Loss refers to the final step training loss.

## C Evaluation Details

## C.1 Benchmark Language Coverage

Table 14 lists the languages covered in each task of the AfroBench-Lite suite.

p17-03.png

Table 14: Languages included in each benchmark task. ∗: High-resource pretrained (4) †: Pretrained African (20)

## D Detailed Experimental Results

p18-01.png

Table 15: 8-shot performance on the AfriMGSM benchmark for multilingual grade school math. (Math)

p18-02.png

Table 16: 5-shot performance on the AfriMMLU benchmark for massive multilingual language understanding. (MMLU)

p18-03.png

Table 17: 5-shot performance on the AfriXNLI benchmark for cross-lingual natural language inference. (NLI)

p18-04.png

Table 18: 5-shot performance on the Belebele reading comprehension benchmark. (RC)

p19-01.png

Table 19: Translation performance (SSA COMET score) from English to African languages on the FLORES-200 benchmark. (MT eng2xx)

p19-02.png

Table 20: Translation performance (SSA COMET score) from African languages to English on the FLORES-200 benchmark. (xx2eng)

p19-03.png

Table 21: Translation performance (chrF++ score) from English to African languages on the FLORES-200 benchmark. (eng2xx)

p19-04.png

Table 22: Translation performance (chrF++ score) from African languages to English on the FLORES-200 benchmark. (xx2eng)

p20-01.png

Table 23: 5-shot performance on the Injongo Intent Classification benchmark. (Intent)

p20-02.png

Table 24: 5-shot performance on the SIB-200 topic classification benchmark. (Topic)
