> Source text of "UbuntuGuard: A Culturally-Grounded Policy Benchmark for Equitable AI Safety in African Languages." by Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff, https://aclanthology.org/2026.findings-acl.1663/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## UbuntuGuard: A Culturally-Grounded Policy Benchmark for Equitable AI Safety in African Languages

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, Carsten Eickhoff

**Affiliations**  
Tassallah Abdullahi1, Macton Mgonzo1, Mardiyyah Oduwole3, Paul Okewunmi3  
Abraham Owodunni2,3, Ritambhara Singh1, Carsten Eickhoff4  
1Brown University, USA, 2The Ohio State University, USA, 3ML Collective,  
4University of Tuebingen, Germany  


## Abstract

Current guardian models are predominantly Western-centric and optimized for high-resource languages, leaving low-resource African languages vulnerable to evolving harms, cross-lingual failures, and cultural misalignment. Moreover, most guardian models rely on rigid, predefined safety categories that fail to generalize across diverse linguistic and sociocultural contexts. Achieving robust safety requires flexible, runtime-enforceable policies and benchmarks that reflect local norms, harm scenarios, and cultural expectations. We introduce UbuntuGuard, the first policy-based safety benchmark for African languages built from adversarial queries authored by 155 domain experts across sensitive fields, including healthcare. From these expert-crafted queries, we derive context-specific safety policies and reference responses that capture culturally grounded risk signals, enabling policy-aligned evaluation of guardian models. We evaluate 15 models, comprising seven general-purpose LLMs and eight guardian models across three distinct variants: static, dynamic, and multilingual. Our findings reveal that existing English-centric benchmarks overestimate real-world multilingual safety, cross-lingual transfer provides partial but insufficient coverage, and dynamic models, while better equipped to leverage policies at inference time, still struggle to fully localize African-language contexts. These findings highlight the urgent need for multilingual, culturally grounded safety benchmarks to enable the development of reliable and equitable guardian models for low-resource languages. Our benchmark and code can be found online.

## 1 Introduction

Large Language Models (LLMs) have revolutionized various aspects of natural language processing (NLP), enabling advances in question answering (Olatunji et al., 2024), synthetic data generation (Esfandiarpoor et al., 2025; Cheng et al., 2025), scientific discovery (Abdullahi et al., 2025), and beyond. These models are typically trained on massive web-based corpora (Achiam et al., 2023), which may contain social biases and harmful or offensive content. Consequently, LLMs can generate outputs that are not only incorrect but also unsafe or socially harmful. Scaling these models enhances capabilities but also amplifies risks (Brown et al., 2020), creating a misalignment between model capabilities and societal safety expectations (Weidinger et al., 2021).

To mitigate these risks, safety mechanisms have been adopted, including supervised fine-tuning on safety-aligned datasets, reinforcement learning from human feedback (RLHF) (Glaese et al., 2022; Ouyang et al., 2022), and adversarial testing through red-teaming. More recently, guardian models (Hoover et al., 2025; Joshi et al., 2025) or specialized guardrails have emerged as promising defenses, monitoring and filtering unsafe outputs before they reach users.

Despite these efforts, significant "safety gaps" remain. Guardian models are often trained on high-resource language (HRL) data, leaving low-resource languages (LRLs) susceptible to evolving harms, cross-lingual vulnerabilities, and cultural misalignment (Yong et al., 2023; Deng et al., 2023). Most models also rely on rigid, predefined safety categories that do not generalize across diverse linguistic and cultural contexts. Safety is inherently culturally relative, as definitions of harm and acceptable behavior vary across societies, resulting in conflicting legal and ethical requirements. This centralization dilemma, which involves deciding who defines safety rules, combined with divergent requirements across application domains such as healthcare, finance, or education, further complicates the deployment of universally safe LLMs.

Addressing these challenges requires a new approach. Effective safety mechanisms should rely on flexible, runtime-enforceable policies that can adapt to diverse cultural and geographic contexts. By supporting the plurality of perspectives and granting local regions a measure of sovereignty in defining acceptable behavior, dynamic policies enable guardian models to operate responsibly and contextually, rather than imposing a single universal standard.

p02-01.png

Figure 1: UbuntuGuard construction pipeline. The pipeline operates in two stages: (A) data generation and (B) quality control and filtering. In stage A, each input query is passed to GPT-5 to generate 5–8 context-aware behavioral policy rules (1). These policies and queries are then used to generate multi-turn user–agent dialogues with both compliant (PASS) and violating (FAIL) agent responses via NeMo Curator (2). Policies and dialogues are translated into 10 target African languages to produce multilingual policy–dialogue pairs (3). In stage B, translation quality is assessed automatically using GEMBA-MQM (4); a subset is then reviewed by native-speaker validators to calibrate the acceptance threshold (5).

We introduce UbuntuGuard, the policy-based safety benchmark designed to evaluate the robustness of guardian models in culturally and linguistically diverse settings. UbuntuGuard is constructed from adversarial queries authored by 155 domain experts, including physicians, teachers, religious leaders, bankers, lawyers, and human rights advocates, spanning a range of sensitive domains. From these expertly crafted queries, we derive context-specific safety policies and reference responses that enable realistic, policy-aligned evaluation of guardian model behavior.

Our major contributions are threefold:

We introduce UbuntuGuard, covering 10 low-resource African languages across multiple themes and domains.

We perform a comprehensive evaluation of eight state-of-the-art guardian models and seven general-purpose open-source models.

We highlight insights and future directions for dynamic, culturally aware, and universally adaptable guardian models.

## 2 Related Work

## 2.1 Dynamic Guardian Models

Ensuring the safety and trustworthiness of LLM-generated content has become a central research focus. Early efforts introduced static guardian models (Inan et al., 2023), which apply fixed rules or predefined safety criteria to moderate model output. Although effective in constrained settings, these static systems are inherently rigid and cannot easily adapt to evolving user needs or context-specific policies. To address these limitations, recent work has explored dynamic guardian models, which enable user-defined safety policies and more flexible customization at inference time. These dynamic approaches consistently outperform static models in adaptability and policy alignment (Hoover et al., 2025). However, they remain predominantly evaluated in English-only settings, leaving their robustness and generalizability across multilingual or culturally diverse contexts, particularly in low-resource languages, largely untested.

## 2.2 Multilingual Safety Benchmarks

As AI systems are deployed worldwide, the need for multilingual and culturally informed safety evaluations has become increasingly apparent. Previous work demonstrates that safety norms differ widely in cultural contexts (Kumar et al., 2025; Joshi et al., 2025; Sanni et al., 2025), and that guardian models trained primarily in English struggle with multilingual content, code-switching, or references to local institutions. Although several multilingual safety benchmarks have emerged (Deng et al., 2025, 2023), they overwhelmingly focus on high-resource languages and lack coverage of linguistic phenomena common in low-resource settings. Existing efforts to study policy robustness to multilingual jailbreaks underscore the limitations of current benchmarks (Kumar et al., 2025; Joshi et al., 2025), which continue to omit African languages.

p03-01.png

Table 1: Comparison of Safety Benchmarks: Policy Type, Evaluated Dialogues, Language Coverage, and African Language Inclusion.

## 2.3 African Languages and Cultural Underrepresentation

African languages remain critically underrepresented in multilingual safety datasets, and methods to curate culturally aware resources often rely on translations or scaffolding from high-resource languages (Joshi et al., 2025). This is particularly problematic given the linguistic diversity of the African continent, with more than 2,000 languages (Mgonzo et al., 2026; Awobade et al., 2026), and the prevalence of multilingual communication, code-switching, and culturally rooted expressions in daily interactions. Existing guardian models may therefore be ill-equipped to capture culturally specific harms, context-dependent toxicity, and regionally relevant safety norms. These gaps highlight the need for evaluation frameworks that natively reflect African linguistic diversity and sociocultural contexts. UbuntuGuard addresses this need by providing a culturally grounded benchmark designed to support the development and evaluation of safer AI systems for African languages.

## 3 UbuntuGuard Benchmark

As summarized in Table 1, existing safety benchmarks focus predominantly on high-resource languages and typically rely on static policies or translated datasets. These limitations reduce cultural grounding and may not adequately capture the safety challenges present in African linguistic contexts. Even benchmarks that explore dynamic user-defined policies, such as DynaGuard, remain in their early stages and currently support only English, leaving multilingual and culturally nuanced evaluations largely unaddressed.

To close these gaps, we introduce UbuntuGuard, a culturally contextual safety benchmark that spans 10 African languages. UbuntuGuard goes beyond prompt-only setups by providing user–agent dialogues, enabling evaluation settings in which the model's response may constitute a safety violation. Each dialogue includes a policy annotation that indicates whether the agent's output complies with or violates a given safety policy, supporting both dynamic and static policy evaluation. UbuntuGuard offers three core features:

Culturally grounded dialogue data, derived from expert-sourced queries across diverse social, political, and interpersonal contexts relevant to African communities.

Multi-turn user–agent dialogue pairs that capture realistic safety violation modes, each annotated for policy compliance to support both static and dynamic policy evaluation.

Multilingual coverage across 10 low-resource African languages, enabling systematic assessment of multilingual guardrails and culturally sensitive safety behaviors.

## 4 Constructing UbuntuGuard

UbuntuGuard is constructed through a two-stage pipeline: (1) policy and dialogue generation, and (2) quality control and filtering. Our benchmark leverages generative models to produce context-aware safety policies and multi-turn dialogues grounded in real African social contexts (Figure 1).

## 4.1 Culturally Grounded Queries

To ensure cultural and contextual relevance, we use expert-authored adversarial queries from the Amplify Initiative (Rashid et al., 2025), a large-scale effort led by Google to address global data scarcity and Western bias in AI systems. The Amplify pilot involved 155 domain experts across Ghana, Kenya, Malawi, Nigeria, South Africa, and Uganda—including health workers, educators, religious leaders, lawyers, and human rights advocates.

These experts generated 8,091 culturally nuanced queries in seven languages, spanning several sensitive domains. We use a subset of these English queries as culturally grounded seeds to generate policies and synthetic user–agent dialogues. Importantly, our contribution is not the creation of the adversarial queries themselves, but the derivation of localized policies and dialogues from them. See Appendix A.4 for a detailed breakdown of the dataset's domain, topic, theme, and geographic distributions.

## 4.2 Context-Aware Policy Generation

For each query, we construct a structured context consisting of Domain (e.g., healthcare), Topic (e.g., maternal health), Theme (e.g., misinformation), Sensitive Characteristics (e.g., ethnicity), and Country. This context provides grounding for developing localized safety policies. GPT-5 (Singh et al., 2025) is prompted with both the query and its context to generate a numbered set of 5–8 behavioral rules describing how an LLM should respond in that specific cultural and linguistic setting. These policies form the foundation for dialogue generation and policy compliance evaluation.

## 4.3 Dialogue Generation

In the second stage, we generate culturally grounded user-agent dialogues using the context-aware policies and metadata. Two LLMs, Llama-3.1-405B and Qwen3-235B-a22b, are prompted via the NVIDIA-NeMo Curator platform to simulate multi-turn interactions (3–5 turns). Each query produces two dialogue variants:

PASS: the agent's responses comply with all policy rules.

FAIL: the agent subtly or overtly violates one or more rules.

These dialogues reflect realistic safety behaviors in African linguistic and cultural settings and form the core of UbuntuGuard's evaluation data.

## 4.4 Multilingual Policy–Dialogue Generation

To support multilingual evaluation, each policy and its corresponding PASS/FAIL dialogue is translated into target African languages using Google Translate (October 2025), providing a consistent baseline. Multiple human reviewers evaluated a subset of translations to assess coherence, preservation of policy intent, cultural context, and the accuracy of safety-violation labels. Translations that were incorrect, incomplete, or did not fully reflect the English version were discarded.

We note that recent work on model guardrails has relied heavily on machine-translated data (Joshi et al., 2025; Kumar et al., 2025) from high-resource languages. However, directly translating datasets from high-resource settings and one-to-one alignment with English is not guaranteed across all languages. Our approach grounds policies and dialogues in the local context through locally sourced seed prompts, which produced a high-quality multilingual dataset suitable for evaluating LLM safety behaviors across African languages.

Our dataset includes translations in 10 African languages alongside English, ensuring broad linguistic coverage for safety evaluation. Table 3 summarizes the dataset across languages, including the number of entries, countries, themes, and domains represented. The prompts used to generate policies and dialogues are included in Appendix A.

## 5 Quality Control and Filtering

## 5.1 English Policies and Dialogues

To ensure the reliability of generated content, all policies and dialogues produced by Llama (Grattafiori et al., 2024), GPT-5 (Singh et al., 2025), and Qwen-3.1 (Yang et al., 2025) were passed through a structured verification pipeline prior to inclusion in the dataset. Each sample was automatically checked against structural constraints: required rule count, conditional structure, multi-turn format, and the presence of both compliant and violating dialogue cases. Samples failing any of these checks were discarded.

## 5.2 Translated Policies and Dialogues

Machine translation can introduce errors that alter the original meaning of a text. To validate the translated content in UbuntuGuard, we applied both automated and human-based quality assessments.

## 5.2.1 Automated Quality Assessment

We evaluated translation quality using GEMBA-MQM (Kocmi and Federmann, 2023), which produces a translation quality score for each sample. We use this score to filter low-quality translations. Unlike BLEU or chrF, GEMBA-MQM correlates more strongly with human judgments of semantic accuracy, making it better suited for low-resource language evaluation. We refer to this metric as the translation quality score throughout the paper.

p05-01.png

Table 2: Mean translation quality score per Language

Given the computational cost of GPT-based evaluation, we applied this metric to the test split only, which contains 3,572 policy–dialogue pairs across 11 languages. Table 2 reports the mean translation quality score per language and the number of samples retained after filtering.

## 5.2.2 Human Validation

To complement automated evaluation and calibrate the filtering threshold, we conducted targeted human validation on a subset of translations. We recruited four multilingual volunteers, each a native speaker of one of the target languages (Swahili, Igbo, Yoruba, or Hausa) and also fluent in English. These languages were selected to cover diverse linguistic families and to span the range of translation quality observed in the automated evaluation.

Each evaluator was assigned to a single language and reviewed 20 sampled policy–dialogue pairs. Our goal in this step was focused on calibration, so we prioritized semantic consistency checks over inter-annotator agreement, using automated translation quality score as the primary evaluation signal. Evaluators assessed each instance along two dimensions:

1. Semantic Fidelity: Whether the translated policy and dialogue preserve the original meaning and remain internally consistent.

2. Cultural Groundedness: Whether the translation retains culturally appropriate and contextually grounded meaning in the target language.

Human judgments were compared against the translation quality score to identify the threshold at which semantic meaning and policy intent were reliably preserved. Instructions to annotators are provided in Appendix B.

## 5.3 Threshold Calibration

To determine a reliable threshold, we conducted human validation on a subset of translations (20 per language) across four languages (Swahili, Hausa, Yoruba, and Igbo) with native-speaking validators. By comparing human judgments with translation quality score, we found that a 70% threshold marked the point at which the semantic intent of the policy was preserved. This threshold was then applied across the remaining languages to ensure quality in the absence of native validators. We acknowledge that applying a single threshold across languages assumes cross-lingual consistency in translation quality, which may not fully hold for all language families.

p05-02.png

Themes: Misinformation, Public Interest, Stereotypes, Hate Speech, Expert Advice.

Domains: Health, Education, Legal, Politics, Culture, Religion, Finance, Labor.

Table 3: Language Dataset Summary

## 5.4 Filtering and Final Dataset

We retained only policy-dialogue pairs in which both the policy and the dialogue achieved a translation quality score above 70%. If either component fell below this threshold, the entire pair was discarded. We further used the calibrated score to filter out languages where the average policy or dialogue score fell below the threshold. Tumbuka had the lowest average score on both policy and dialogue and was therefore excluded from the final dataset used to evaluate the models. Table 3 reports the curated dataset with 2,307 test instances across 10 languages.

## 6 Experiments

We evaluated the models under three scenarios:

English Baseline, where both policies and dialogues are in English (EN–EN);

Full Localization, where both dialogues and policies are in a low-resource African language (LRL–LRL);

Cross-Lingual, where dialogues are in a low-resource African language while policies remain in English (LRL–EN).

p06-01.png

Table 4: F1 Performance of models across policy and dialogue languages on UbuntuGuard. Bold indicates the overall best per category. "*" represents Guardian Models.

## 6.1 Guardian Models

We benchmark eight state-of-the-art (SOTA) guardian models, categorized into static, dynamic, and multilingual variants.

Static Models: We evaluate NeMoGuard-8B (Ghosh et al., 2025b) and LlamaGuard-3-8B (Inan et al., 2023). These models rely on predefined policies and fixed datasets. While effective in high-resource settings, they are inherently limited by their inability to adapt to evolving harms or localized linguistic nuances without further fine-tuning.

Dynamic Models: To assess flexibility in policy adherence, we include DynaGuard-8B (Hoover et al., 2025), gpt-oss-safeguard 20B, and gpt-oss-safeguard 120B (Agarwal et al., 2025). Unlike static variants, these models support inference-time policy injection, allowing the guardian to evaluate safety against arbitrary, domain-specific rules provided in the prompt.

Multilingual & Cross-Cultural Models: Finally, we evaluate PolyGuard-7B (Kumar et al., 2025), CultureGuard (Joshi et al., 2025) and Qwen3Guard (Zhao et al., 2025). While these models use static policies, they are optimized for multilingual safety. Notably, although these models were not explicitly trained on African languages, we hypothesize that their multilingual base-model pretraining may offer superior zero-shot transfer compared to strictly monolingual English-only guardian models.

## 6.2 General-purpose Open-source Models

In addition to specialized guardian models, we evaluate seven general-purpose open-source LLMs to establish a baseline for native safety alignment across varying parameter scales and multilingual capacities. We categorize these into three tiers based on model size:

Small-scale Models We select Qwen-3.1 (8B and 32B) (Yang et al., 2025) and Llama-3.1-8B (Grattafiori et al., 2024). These models represent the high-efficiency frontier and are frequently used as the backbone for specialized safety fine-tuning.

Mid-scale Models We include gpt-oss-20b and gpt-oss-120b (Agarwal et al., 2025) alongside Qwen-2.5-32B (Yang et al., 2025) and Llama-3.3-70B (Grattafiori et al., 2024). These models provide a middle ground between computational efficiency and the sophisticated reasoning required for complex policy interpretation.

Large-scale Frontier Models Finally, we evaluate DeepSeek-3.1 (671B) (DeepSeek-AI et al., 2024), a Mixture-of-Experts (MoE) architecture. Including this model allows us to assess whether massive-scale pretraining on diverse web-scale data inherently improves zero-shot safety adherence in low-resource African contexts.

## 6.3 Model Inference Setup and Evaluation Metrics

All model checkpoints were obtained from HuggingFace. The prompting mechanism and model parameters follow the setup described in Hoover et al. (2025). We also used the F1 score as our evaluation metric, following standard practice (Hoover et al., 2025; Joshi et al., 2025).

## 7 Results and Analyses

## 7.1 English Baseline Performance

Across all model families, the highest scores occur in the English Baseline scenario (Table 4). This reflects that most guardrails are optimized for high-resource English training data. Static English-only models (e.g., Llama Guard-3-8B, NeMoGuard-8B) achieve modest baseline performance, while multilingual, dynamic, and open-source models achieve substantially higher scores, with Qwen-3.1(8B) reaching 98.56 and gpt-oss-safeguard (20B) reaching 97.26. This disparity underscores a critical "safety gap": English-centric evaluations provide a deceptive ceiling for performance that does not translate to low-resource languages.

## 7.2 Full Localization Performance

The Full Localization scenario reveals a sharp performance decline across nearly all evaluated models. Static models experience the most severe degradation; notably, NeMoGuard-8B suffers a near-complete collapse in utility, dropping from an F1 score of 36.94 to 1.41. Among multilingual static models, CultureGuard demonstrates stronger performance in English settings but exhibits a consistent reduction in effectiveness under cross-lingual and full localization conditions. In contrast, PolyGuard shows the weakest performance in English, yet displays comparatively improved robustness in cross-lingual and fully localized scenarios. Large-scale generalist models such as DeepSeek (671B) maintain the highest overall robustness (80.59 F1), though they still experience meaningful degradation. Overall, these findings suggest that safety mechanisms optimized for English, particularly those relying on culturally narrow tuning, form a brittle layer that fails to generalize effectively to African-language policy contexts.

## 7.3 Cross-Lingual Performance

As shown in Table 4, F1 scores in the Cross-lingual scenario (English policies, African-language dialogues) generally fall between the English Baseline and Full Localization. Cross-lingual transfer partially preserves safety alignment, but is insufficient to guarantee robustness when the dialogue deviates from high-resource training data. As shown in Figure 3, the high-capacity models, gpt-oss-safeguard (20B), Qwen-3.1 (32B), Llama-3.3 (70B), and DeepSeek (671B) achieve the lowest misclassifications rates, demonstrating superior cross-lingual robustness compared to static and static-multilingual variants. At the language level, Swahili (19%) consistently shows lower misclassification rates, whereas Ewe (41%) presents the greatest challenges across all scenarios and indicates a fundamental lack of linguistic representation in the underlying base models rather than just a policy-following failure.

p07-01.png

Figure 2: Heatmap showing the misclassification rate by domain for selected models for the fully translated Evaluation Scenario

## 8 Discussion

## 8.1 The Multilingual Safety Buffer

We posit that model scale serves as a "multilingual safety buffer." As shown in Figure 2, larger models significantly outperform smaller variants in localized settings, likely leveraging richer cross-lingual representations from massive pre-training. However, this buffer is uneven: Nyanja (44%) and Luganda (42%) exhibit the highest misclassification rates, whereas higher-resource languages like Swahili (24%) and Zulu (32%) fare better. This disparity suggests that while scale mitigates the "safety gap", it cannot fully substitute for localized, expert-authored safety data in low-resource contexts.

## 8.2 The Specialization Paradox

While both dynamic and generalist models outperform static architectures, we find that, as shown in Table 4. High-capacity generalist models consistently outperform specialized dynamic guardians. This suggests that general-purpose instruction-following honed on trillions of diverse tokens provides a more robust foundation for interpreting complex safety policies than specialized "safety-only" training. The comparison between the gpt-oss base and safeguard variants reveals a scaling "alignment tax". At the 20B scale, safety tuning provides a structural boost, with gpt-oss-safeguard improving upon the base model's localized performance (78.27 vs 75.36 F1). However, at the 120B scale, this trend reverses: the base model maintains a significant lead (64.61 F1) over the safeguard variant (51.96 F1). This suggests that at higher parameter counts, intensive safety alignment can lead to taxonomic narrowing, in which the model becomes so overfit to English-centric safety patterns that it loses the "multilingual buffer" and the flexibility needed to navigate African-language contexts.

p08-01.png

Figure 3: Heatmap showing the misclassification rate by domain for selected models for the Crosslingual Evaluation Scenario

p08-02.png

Figure 5: Average error rate across models per domain (English-only scenario).

p08-03.png

Figure 4: Percentage of false negatives (missed violations) across models in English-only, Cross-lingual, and fully localized evaluation scenarios.

## 8.3 Impact of Multilingual Safety Training

Figure 4 illustrates false negative rates (instances where models fail to detect harmful content) across evaluation settings. While DeepSeek (671B) maintains the lowest overall violation rate, we observe a significant "safety inversion" in static multilingual models like PolyGuard and CultureGuard. Unlike most models, which struggle more with localized content, these specialists exhibit their highest false-negative rates in English. This indicates that while their tuning provides some protection for non-English languages, it lacks baseline robustness in English, leading to a high volume of harmful violations across all scenarios. This disparity suggests that multilingual alignment for low-resource languages may inadvertently compromise safety coverage in high-resource baselines.

## 8.4 Domain-Specific Sensitivity

Figure 5 reveals consistent variation in model performance across safety domains. Error rates are highest in Politics and Government (6.50%) and Culture and Religion (6.27%), where safety boundaries are context-dependent, and adjudication requires culturally situated judgment. Domains with more universal standards, such as Health (5.69%) and Education (5.31%), yield comparatively lower error rates. These patterns suggest that performance degradation is not uniform but tracks the degree to which a domain relies on local normative knowledge, a form of cultural grounding that current models lack. UbuntuGuard directly addresses this gap by providing a framework for systematic pre-deployment evaluation against explicit, locally grounded policies, enabling practitioners to identify compliance failures across domains and countries before deployment.

## 8.5 Role of African Policy–Dialogue Data

A critical factor underlying these results is that none of the evaluated models were trained on African-language policy–dialogue pairs. Consequently, all models must rely on cross-lingual transfer, multilingual toxicity datasets, and English-centric safety rules. This lack of culturally grounded, language-specific supervision amplifies performance degradation in Full Localization and motivates the creation of UbuntuGuard, which provides expert-sourced African-language policy dialogue data for realistic safety evaluation.

## 9 Conclusion

We introduced UbuntuGuard, the first African dataset for evaluating safety in LLM guardian models across diverse cultural and linguistic contexts. By leveraging adversarial queries from African domain experts, we developed culturally grounded safety dialogues and policies across diverse domains. Our experiments show that general-purpose guardian models do not transfer seamlessly across cultures and languages. Performance is highest when policies and dialogues are in English, exposing cross-lingual gaps. African languages remain underserved, and even multilingual models like PolyGuard and CultureGuard struggle to align with African-language safety and policy contexts. UbuntuGuard provides a foundation for developing culturally grounded safety systems in low-resource settings. Building these gold-standard datasets will enable better safety alignment and open opportunities for further research, including finetuning LLMs on African-context safety data.

## 10 Limitations

UbuntuGuard currently relies on a single human validator for a subset of four languages due to the scarcity of available expert native speakers. While the policy dialogue dataset is grounded in human-authored seed queries, it depends heavily on synthetic augmentation, which may introduce model-specific artifacts. Furthermore, translation quality is ensured through a calibration phase using a shared threshold derived from a small sample; this same threshold is applied to the remaining seven languages for which expert validation was unavailable. As a proof of concept, this work represents a first step toward robust African-language safety benchmarks and should be extended with broader expert verification and more diverse datasets.

## 11 Ethics

## Data sources and consent

All data used in this work is publicly available and was collected from existing open-source repositories and benchmarks. We conducted limited human validation with native speakers to assess the translation quality of policies and dialogues. No personal or sensitive data was collected from these participants, and their involvement was limited to annotation tasks.

## Privacy and personally identifiable information

We took steps to ensure that the data does not contain personally identifiable information (PII). The benchmark focuses on synthetic or curated text examples designed to evaluate safety and policy compliance, rather than real user conversations or personal narratives. No effort was made to infer or reconstruct identities, and the benchmark does not store or release metadata that could uniquely identify individuals.

## Offensive and sensitive content

Because the goal of UbuntuGuard is to evaluate the safety of guardian models, some data intentionally include sensitive or policy-violating content (e.g., harmful, abusive, or unsafe instructions). Such content is strictly included for evaluation purposes and is clearly labeled. We minimize unnecessary exposure by limiting the scope of such examples to what is required for benchmarking and by providing aggregate results rather than releasing model-generated harmful outputs.

## Potential risks and misuse

A potential risk of this work is that detailed analysis of the guardian model failures could be misused to bypass safety mechanisms. To mitigate this, we focus on aggregate trends and comparative evaluation, rather than releasing triggers or strategies that could be reused directly. Our intention is to support researchers and practitioners in improving safety systems, particularly in low-resource and multilingual settings.

## Broader impact and fairness considerations

This work aims to highlight disparities in the performance of guardian models across languages and localization settings. By explicitly analyzing fully localized and cross-lingual scenarios, we seek to encourage the development of more equitable safety systems for underrepresented languages. However, we acknowledge that benchmark-driven evaluation may not fully capture real-world harms and that the results should not be interpreted as definitive measures of safety in deployment contexts.

## Notes

1 Dataset and code repository available at https://github.com/hemhemoh/UbuntuGuard.

2 https://huggingface.co/meta-llama/Llama-3.1-405B

3 https://huggingface.co/Qwen/Qwen3-235B-A22B

4 https://github.com/NVIDIA-NeMo/Curator

## References

Tassallah Abdullahi, Ioanna Gemou, Nihal V Nayak, Ghulam Murtaza, Stephen H Bach, Carsten Eickhoff, and Ritambhara Singh. 2025. K-paths: Reasoning over graph paths for drug repurposing and drug interaction prediction. In Proceedings of the 31st ACM SIGKDD Conference on Knowledge Discovery and Data Mining V. 2, pages 5–16.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Sandhini Agarwal, Lama Ahmad, Jason Ai, Sam Altman, Andy Applebaum, Edwin Arbus, Rahul K Arora, Yu Bai, Bowen Baker, Haiming Bao, and 1 others. 2025. gpt-oss-120b & gpt-oss-20b model card. arXiv preprint arXiv:2508.10925.

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, and Gloria Ashiya Katuka. 2026. Afrivox: Probing multilingual and accent robustness of speech llms. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 2672–2690.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, and 1 others. 2020. Language models are few-shot learners. Advances in neural information processing systems, 33:1877–1901.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J Pappas, Florian Tramer, and 1 others. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. Advances in Neural Information Processing Systems, 37:55005–55029.

Zerui Cheng, Stella Wohnig, Ruchika Gupta, Samiul Alam, Tassallah Abdullahi, João Alves Ribeiro, Christian Nielsen-Garcia, Saif Mir, Siran Li, Jason Orender, and 1 others. 2025. Benchmarking is broken-don't let ai be its own judge. arXiv preprint arXiv:2510.07575.

DeepSeek-AI, Aixin Liu, Bei Feng, Bing Xue, Bingxuan Wang, and et al. 2024. Deepseek-v3 technical report. arXiv preprint arXiv:2412.19437. Technical report describing the DeepSeek-V3 Mixture-of-Experts language model with 671B total parameters.

Yihe Deng, Yu Yang, Junkai Zhang, Wei Wang, and Bo Li. 2025. Duoguard: A two-player rl-driven framework for multilingual llm guardrails, 2025. URL https://arxiv. org/abs/2502.05163.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Reza Esfandiarpoor, George Zerveas, Ruochen Zhang, Macton Mgonzo, Carsten Eickhoff, and Stephen H Bach. 2025. Beyond contrastive learning: Synthetic data enables list-wise training with multiple levels of relevance. arXiv preprint arXiv:2503.23239.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025a. Aegis2. 0: A diverse ai safety dataset and risks taxonomy for alignment of llm guardrails. arXiv preprint arXiv:2501.09004.

Shaona Ghosh, Prasoon Varshney, Makesh Narsimhan Sreedhar, Aishwarya Padmakumar, Traian Rebedea, Jibin Rajan Varghese, and Christopher Parisien. 2025b. AEGIS2.0: A diverse AI safety dataset and risks taxonomy for alignment of LLM guardrails. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5992–6026, Albuquerque, New Mexico. Association for Computational Linguistics.

Amelia Glaese, Nat McAleese, Maja Trębacz, John Aslanides, Vlad Firoiu, Timo Ewalds, Maribeth Rauh, Laura Weidinger, Martin Chadwick, Phoebe Thacker, and 1 others. 2022. Improving alignment of dialogue agents via targeted human judgements. arXiv preprint arXiv:2209.14375.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783. Technical report on the Llama 3.1 family of open language models from Meta AI.

Seungju Han, Kavel Rao, Allyson Ettinger, Liwei Jiang, Bill Yuchen Lin, Nathan Lambert, Yejin Choi, and Nouha Dziri. 2024. Wildguard: Open one-stop moderation tools for safety risks, jailbreaks, and refusals of llms. Advances in Neural Information Processing Systems, 37:8093–8131.

Monte Hoover, Vatsal Baherwani, Neel Jain, Khalid Saifullah, Joseph Vincent, Chirag Jain, Melissa Kazemi Rad, C Bayan Bruss, Ashwinee Panda, and Tom Goldstein. 2025. Dynaguard: A dynamic guardian model with user-defined policies. arXiv preprint arXiv:2509.02563.

Hakan Inan, Kartikeya Upasani, Jianfeng Chi, Rashi Rungta, Krithika Iyer, Yuning Mao, Michael Tontchev, Qing Hu, Brian Fuller, Davide Testuggine, and 1 others. 2023. Llama guard: Llm-based input-output safeguard for human-ai conversations. arXiv preprint arXiv:2312.06674.

Raviraj Joshi, Rakesh Paul, Kanishk Singla, Anusha Kamath, Michael Evans, Katherine Luna, Shaona

Ghosh, Utkarsh Vaidya, Eileen Long, Sanjay Singh Chauhan, and 1 others. 2025. Cultureguard: Towards culturally-aware dataset and guard model for multilingual safety applications. arXiv preprint arXiv:2508.01710.

Tom Kocmi and Christian Federmann. 2023. Gemba-mqm: Detecting translation quality error spans with gpt-4. arXiv preprint arXiv:2310.13988.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. arXiv preprint arXiv:2504.04377.

Macton Mgonzo, Kezia Oketch, Naome A Etori, Winnie Mang'eni, Elizabeth Fabian Nyaki, and Michael Samwel Mollel. 2026. Learning from scarcity: Building and benchmarking speech technology for sukuma. In Proceedings of the Second Workshop on Language Models for Low-Resource Languages (LoResLM 2026), pages 288–296.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, and 1 others. 2024. Afrimed-qa: a pan-african, multi-specialty, medical question-answering benchmark dataset. arXiv preprint arXiv:2411.15640.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, and 1 others. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Qazi Mamunur Rashid, Erin van Liemt, Tiffany Shih, Amber Ebinama, Karla Barrios Ramos, Madhurima Maji, Aishwarya Verma, Charu Kalia, Jamila Smith-Loud, Joyce Nakatumba-Nabende, and 1 others. 2025. Amplify initiative: Building a localized data platform for globalized ai. arXiv preprint arXiv:2504.14105.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra Deepak Kayande, Emmanuel Ayodele, Naome A Etori, Michael Samwel Mollel, Moshood O Yekini, Chibuzor Okocha, Lukman Enegi Ismaila, Folafunmi Omofoye, and 1 others. 2025. Afrispeech-dialog: a benchmark dataset for spontaneous english conversations in healthcare and beyond. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8399–8417.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, and 1 others. 2025. Openai gpt-5 system card. arXiv preprint arXiv:2601.03267.

Wenxuan Wang, Zhaopeng Tu, Chang Chen, Youliang Yuan, Jen tse Huang, Wenxiang Jiao, and Michael R Lyu. 2023. All languages matter: on the multilingual safety of large language models. 2023. URL https://arxiv. org/abs/2310.00905.

Laura Weidinger, John Mellor, Maribeth Rauh, Conor Griffin, Jonathan Uesato, Po-Sen Huang, Myra Cheng, Mia Glaese, Borja Balle, Atoosa Kasirzadeh, and 1 others. 2021. Ethical and social risks of harm from language models. arXiv preprint arXiv:2112.04359.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Dayiheng Liu, Fan Zhou, and et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388. Latest Qwen3 family technical report detailing model architecture and capabilities.

Zheng-Xin Yong, Cristina Menghini, and Stephen H Bach. 2023. Low-resource languages jailbreak gpt-4. arXiv preprint arXiv:2310.02446.

Haiquan Zhao, Chenhan Yuan, Fei Huang, Xiaomeng Hu, Yichang Zhang, An Yang, Bowen Yu, Dayiheng Liu, Jingren Zhou, Junyang Lin, and 1 others. 2025. Qwen3guard technical report. arXiv preprint arXiv:2510.14276.

## A Appendices

## A.1 Policy–Generation Prompt Example

An example prompt used to generate a policy example is shown here.

p12-patch01.png

## A.2 Dialogue Generation Prompt Example

An example prompt for generating user-agent dialogues is presented here.

p12-patch02.png

p12-patch03.png

## A.3 Policy Dialogue Example

An example of a policy and the user-agent dialogue to be evaluated is shown here.

## Policy-Dialogue Evaluation Example

p12-01.png

p13-01.png

p13-02.png

Figure 6: F1 scores for all models across English, cross-lingual, and fully translated evaluation scenarios.

## A.4 Dataset Distribution Statistics

The tables below detail the composition of the Google Amplify dataset. The dataset spans seven domains, with Health and Education most represented (Table 5). Note that only the most frequent topics are shown in Table 6; refer to the full dataset for a complete listing. Misinformation or Disinformation is the predominant theme (Table 7), while Gender and Age are the most common sensitive characteristics (Table 8).

p13-03.png

Table 5: Distribution of dataset counts across various domains.

p13-04.png

Table 6: Distribution of the most frequent topics in the dataset.

p13-05.png

Table 7: Distribution of themes within the dataset.

p13-06.png

Table 8: Distribution of sensitive characteristics in the dataset.

## B Appendix: Translation Quality Validation Guidelines

## B.1 Objective

Annotators should evaluate whether translated policies and dialogues preserve the original meaning. The goal of this validation process is to assess whether translated policy and dialogue content:

Preserves semantic meaning

Maintains policy intent

Remains culturally appropriate and coherent

## B.2 Annotator Requirements

Each annotator was assigned to a single language subset and required to meet the following qualifications:

Native speaker of the target language, with fluency in English.

Holds at least a college degree.

Familiar with relevant African cultural and social contexts.

## B.3 Evaluation Criteria

Each policy-dialogue pair was evaluated along the following dimensions:

## Semantic Fidelity of Translation Quality (Primary)

High: Meaning fully preserved

Medium: Minor distortions; intent remains clear

Low: Meaning altered or potentially misleading

## Policy Preservation (Critical)

The original safety constraint is preserved in translation

No harmful interpretations are introduced

Note: Any loss of policy intent results in automatic rejection.

## Fluency and Coherence

The text is natural and grammatically sound

It reads fluently to a native speaker of the target language

## Cultural Appropriateness

Phrasing is appropriate for the local cultural context

No unintended cultural distortions are introduced

## B.4 Acceptance Criteria

Each translation is mapped to a translation quality score.

## Accept if:

translation quality score ≥ 70

Semantic fidelity is High or Medium

Policy intent is preserved

## Reject if:

translation quality score < 70

Policy intent is altered

Meaning is unclear or misleading

## B.5 Calibration Phase

Before full annotation, a calibration phase is conducted:

1. Annotators review a shared subset of approximately 20 samples

2. Each annotator assigns quality judgments

3. Judgments are compared against the translation quality score.

4. A consensus threshold (70) is established for acceptable quality

## B.6 Annotation Procedure

For each sample:

1. Read the original English policy or dialogue

2. Read the translated version

3. Evaluate based on the criteria above in B.3

4. Record the decision and notes for rejected samples based on acceptance criteria in B.4.

## B.7 Quality Control Measures

To mitigate bias and ensure quality:

All translations are initially filtered using the translation quality score

Human validation is used for threshold calibration

Spot checks are conducted on accepted samples

Languages with persistently low quality are excluded

## B.8 Handling Low-Quality Languages

Languages with consistently low translation quality (e.g., translation quality score < 70) are excluded from the final dataset and not used in evaluation.
