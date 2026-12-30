> Source text of "AfriStereo: A Culturally Grounded Dataset for Evaluating Stereotypical Bias in Large Language Models" by Yann Le Beux, Oluchi Audu, Oche David Ankeli, Dhananjay Balakrishnan, Melissah Weya, Marie Daniella Ralaiarinosy, Ignatius Ezeani, https://aclanthology.org/2026.lrec-1.18/, licensed https://creativecommons.org/licenses/by-nc/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriStereo: A Culturally Grounded Dataset for Evaluating Stereotypical Bias in Large Language Models

Yann Le Beux, Oluchi Audu, Oche David Ankeli, Dhananjay Balakrishnan, Melissah Weya, Marie Daniella Ralaiarinosy, Ignatius Ezeani

**Affiliations**  
Yann Le Beux1, Oluchi Audu1, Oche David Ankeli1  
Dhananjay Balakrishnan1,2, Melissah Weya1  
Marie Daniella Ralaiarinosy1, Ignatius Ezeani3  
1YUX Design, Dakar, Senegal  
2Stanford University, Stanford, USA  
3Lancaster University, Lancaster, UK  
,  
, 

## Abstract

Existing AI bias evaluation benchmarks largely reflect Western perspectives, leaving African contexts underrepresented and enabling harmful stereotypes in applications across various domains. To address this gap, we introduce AfriStereo, the first open-source African stereotype dataset and evaluation framework grounded in local socio-cultural contexts. Through community engaged efforts across Senegal, Kenya, and Nigeria, we collect 1,163 stereotypes spanning gender, ethnicity, religion, age, and profession. Using few-shot prompting with human-in-the-loop validation, we augment the dataset to over 5,000 stereotype–antistereotype pairs. Entries are validated through semantic clustering and manual annotation by culturally informed reviewers. Preliminary evaluation of language models reveals that nine of eleven models exhibit statistically significant bias in our setup, with Bias Preference Ratios (BPR) ranging from 0.63 to 0.78 (p ≤ 0.05), indicating systematic preferences for stereotypes over antistereotypes, particularly across age, profession, and gender dimensions. Domain-specific models appear to show weaker bias in our setup, suggesting task-specific training may mitigate some associations. Looking ahead, AfriStereo opens pathways for future research on culturally grounded bias evaluation and mitigation, offering key methodologies for the AI community on building more equitable, context-aware, and globally inclusive NLP technologies.

Content Warning: This paper contains examples of stereotypes that may be offensive. These do not represent factual claims but societal biases requiring evaluation and mitigation.

## Keywords

bias evaluation, African stereotypes, large language models, cultural fairness, NLP benchmarks, Global South AI

## 1. Introduction

The use and application of Generative Artificial Intelligence (genAI) are growing rapidly across the African continent, with integrations spanning multiple sectors, including healthcare, agriculture, and education (Ayeni et al., 2024; Floyd, 2023; UNDP Regional Bureau for Africa, 2024). Kenya, for example, has one of the highest ChatGPT usage rates globally (Kemp, 2025). However, this rapid diffusion raises questions about safety, inclusivity, and fairness (Davani et al., 2025; Akintoye et al., 2023; Belenguer, 2022).

A pressing concern is that genAI may learn, perpetuate, or amplify social stereotypes (Dev et al., 2023; Jha et al., 2023; Nicolas and Caliskan, 2024; Gupta et al., 2025). These models are trained on vast multimodal datasets consisting of text, images, audio, and video (Yin et al., 2023), which inherently contain social stereotypes and cultural biases (Allan et al., 2025; Blodgett et al., 2020). Consequently, they risk reproducing these biases explicitly in generated text or implicitly through skewed associations.

Efforts to measure and mitigate bias typically rely on benchmark datasets curated to evaluate AI performance across demographic categories such as gender, race, and age (Gray and Wu, 2025; Liu et al., 2025; Zhang et al., 2024). However, most existing benchmarks like StereoSet Nadeem et al. (2021) and CrowS-Pairs Nangia et al. (2020) are drawn from Global North contexts, using English or other dominant languages (Guo et al., 2025; McIntosh et al., 2025; Chang et al., 2023). Existing research indicates that African languages are significantly underrepresented in NLP datasets (Hussen et al., 2025; Joshi et al., 2020).

The implications of this underrepresentation are significant. AI models trained and evaluated primarily on Global North datasets risk perpetuating stereotypes, overlooking local realities, and producing biased or irrelevant outputs when applied in African contexts (Pasipamire and Muroyiwa, 2024; Asiedu et al., 2024). For example, AI models trained and evaluated on data from predominantly White populations have shown biases against Black patients, leading to disparities in medical treatment and outcomes (Obermeyer et al., 2019). Additionally, AI-generated images frequently depict African individuals in impoverished settings, perpetuating the "white saviour" stereotype, even when the prompts were intended to challenge such narratives (Drahl, 2023; Mehta, 2025). Because benchmark datasets are sourced from the Global North, these misrepresentations are often missed in NLP evaluations, resulting in models that fail to capture African cultural and social realities. This highlights the need for datasets and evaluation frameworks that go beyond the western context and meaningfully incorporate African perspectives.

Prior research has extensively examined cultural stereotypes in large language models (LLMs). Notably, Dev et al. (2023) introduced SPICE, which provides a socio-culturally aware evaluation framework in the Indian context through community engagement. Similarly, Jha et al. (2023) presented SeeGULL, a broad-coverage stereotype dataset leveraging LLM generation capabilities, encompassing identity groups across 178 countries. While these datasets represent important advances in understanding stereotype biases, there remains a gap in resources that reflect African cultural contexts and identities.

To address this gap, we introduce AfriStereo, a benchmark dataset specifically designed to evaluate stereotypes related to the African context in LLMs. Unlike SPICE and SeeGULL, AfriStereo centers exclusively on Africa-specific identities (e.g., Igbo, Luo, Kikuyu, Serer, Peulh), employs a hybrid methodology combining community-engaged surveys and LLM-assisted generation, and systematically constructs antistereotype pairs for direct quantitative bias measurement.

This paper makes four key contributions:

1. The first open-source stereotype dataset grounded in African socio-cultural contexts, comprising 1,163 manually validated stereotypes from Senegal, Kenya, and Nigeria.

2. A reproducible methodology combining open-ended surveys, semantic clustering, and human-in-the-loop verification.

3. Systematic evaluation of eleven language models spanning 2019–2024, revealing statistically significant bias in our setup across model generations, with detailed axis-specific analysis.

4. A synthetic augmentation pipeline expanding coverage to over 5,000 stereotype–antistereotype pairs with human verification.

## 2. Related Work

## 2.1. Fairness in AI for African Contexts

GenAI systems trained predominantly on Western-centric sources often struggle to represent non-Western cultural contexts (Liu, 2023; Naous et al., 2023). In African contexts, this results in outputs that misrepresent local professions, social norms, and identities. Text-to-image generators often depict African individuals stereotypically, emphasizing wildlife, traditional attire, or impoverished settings (Drahl, 2023; Mehta, 2025). Despite growing efforts through resources like Masakhane NER (Adelani et al., 2021), AfriQA (Ogundepo et al., 2023), and AfriSenti (Muhammad et al., 2023), African languages and contexts remain significantly underrepresented in NLP datasets (Nekoto et al., 2020).

## 2.2. Bias Evaluation Benchmarks

Early bias detection focused on lexical associations and coreference resolution through WinoBias (Zhao et al., 2018), WinoGender (Rudinger et al., 2018), WEAT (Caliskan et al., 2017), and SEAT (May et al., 2019). Recent work has expanded to toxicity (Gehman et al., 2020), demographic representation (Dhamala et al., 2021), and comprehensive identity coverage (Smith et al., 2022).

Stereotype evaluation benchmarks systematically probe model behavior using templated sentences. Widely cited resources include StereoSet Nadeem et al. (2021) and CrowS-Pairs Nangia et al. (2020) in English, with extensions to French (Névéol et al., 2022) and Indian contexts (Bhatt et al., 2022). Recently, Dev et al. (2023) introduced SPICE through community engagement in India, and Jha et al. (2023) presented SeeGULL for 178 countries. The Ugandan Cultural Context Benchmark Crane AI Labs (2024) includes stereotype evaluation for African contexts.

However, existing benchmarks primarily focus on Global North contexts (Cignarella et al., 2025; Blodgett et al., 2020), meaning African identities and culturally specific stereotypes receive less attention. AfriStereo complements existing resources through: (1) community elicitation via open-ended surveys, (2) culturally specific identities grounded in local realities, (3) manual verification by culturally informed reviewers, and (4) comprehensive axis coverage. Table 1 contrasts AfriStereo with existing benchmarks.

## 3. Methodology

## 3.1. Data Collection

We conducted an open-ended survey capturing stereotypes associated with gender, age, profession, ethnic group, and religion. The survey was administered in both English and French to account for linguistic diversity. Recruitment occurred through social media platforms (LinkedIn, Instagram, and X) and personal networks. Participation was voluntary with no compensation. The only inclusion criterion was that respondents must either be from or currently reside in one of the target countries (Nigeria, Kenya, Senegal).

p03-01.png

Table 1: Comparison of AfriStereo with existing stereotype evaluation benchmarks.

A total of 107 volunteers participated (Nigeria: 68%, Kenya: 20%, Senegal: 11%; Age 26–35: 49%; Gender balanced 50/50). The survey produced 1,163 unique stereotype statements. French responses were translated into English by team members with attention to preserving cultural meaning. Given the digital recruitment strategy, participants were predominantly from urban, digitally connected regions, which represents a limitation on rural representation.

## 3.2. Data Processing Pipeline

Figure 1 illustrates our data processing workflow from raw survey responses to validated stereotype–antistereotype pairs.

p03-02.png

Figure 1: Data processing pipeline showing the four stages: raw data extraction, semantic clustering with polarity detection, human-in-the-loop verification, and stereotype–antistereotype pair generation.

## 3.2.1. Raw Data Extraction

Each response was parsed to extract identity term (e.g., "men"), attribute term (e.g., "strong"), and full stereotype statement. We employed regex-based extraction with manual verification, applying patterns for geographic identifiers, demographic terms, copula constructions, and known identity matching. Intersectional identities (e.g., "young Nigerian men") were preserved to maintain contextual nuance. Approximately 5% of responses required manual intervention for intersectional identities and non-standard phrasings.

Parsing Methodology. We employed a hybrid approach combining deterministic regex-based extraction with manual verification. The extraction process utilized a cascading pattern-matching strategy with five hierarchical rules applied in sequence:

1. Geographic patterns: "People from [the] XYZ..." → identity: "people from XYZ", attribute: remainder

2. Demographic patterns: "[XYZ] people..." → identity: "XYZ people", attribute: remainder

3. Copula constructions: "X [are/is/have/tend to be] Y" → identity: X, attribute: Y

4. Known identity matching: Responses containing pre-defined identity terms from a reference list were matched using whole-word boundary detection

5. Fallback heuristic: First word as identity, remainder as attribute

Intersectional identities (e.g., "young Nigerian men," "elderly Igbo women") were preserved as single identity terms to maintain contextual nuance, rather than decomposed into separate demographic axes. Table 2 illustrates parsing results across different response structures.

Error Analysis. Common parsing challenges included: (1) metaphorical or indirect language not following standard stereotype templates (e.g., "They always have to be right"), (2) responses containing multiple identity-attribute pairs requiring manual decomposition, and (3) culturally bound terms without direct English equivalents. Approximately 5% of responses required manual intervention, primarily for intersectional identities and non-standard phrasings.

## 3.2.2. Semantic Clustering and Verification

To identify semantically similar attributes, we used sentence-transformers/all-MiniLM-L6-v2 (Reimers and Gurevych, 2019), computing cosine similarity with threshold τ = 0.55. We integrated VADER polarity detection (Hutto and Gilbert, 2014) to ensure only attributes with matching polarity were grouped, preventing antonymous clustering. Internal reviewers with lived experience in target countries examined and validated the final groupings.

p04-01.png

Table 2: Examples of regex-based identity and attribute extraction. Intersectional identities are preserved as single terms to maintain contextual nuance.

Limitations. Our approach did not incorporate additional lexical relation checks (e.g., WordNet antonyms, ConceptNet, or NLI-based contradiction detection) beyond polarity filtering. While this simpler pipeline proved effective for our use case, more sophisticated antonym detection could improve robustness. The threshold value of τ = 0.55 was selected empirically through manual inspection of cluster outputs, balancing over-merging (losing meaningful distinctions) and under-merging (creating excessive fragmentation). Future work could benefit from systematic sensitivity analysis using metrics such as silhouette scores or cluster purity to formalize threshold selection.

## 3.2.3. Stereotype–Antistereotype Pair Generation

For each identity-attribute combination, we constructed pairs: Stereotype (S): "[Identity] are [Attribute]" and Antistereotype (AS): "[Identity] are [Opposite Attribute]." Antistereotypes were manually constructed using direct antonyms where available, or negation constructions for complex attributes (e.g., "Igbo people are business-oriented / Igbo people are not business-oriented"). This approach prioritizes semantic naturalness over rigid lexical opposition.

## 3.3. Synthetic Data Augmentation

To expand coverage, we leveraged LLMs with few-shot prompting using the 1,163 human-collected stereotypes as exemplars. We used DeepSeek-V3 and MostlyAI for generation, as other models (GPT-5, Claude, Gemini) had guardrails preventing generation of negative content. Internal team members with cultural knowledge reviewed generated pairs, with ethnicity-based stereotypes requiring substantial scrutiny. These synthetically augmented stereotypes are maintained as a separate resource for future NLI-based evaluations. The systematic evaluation reported in this paper focuses on the 1,163 human-collected pairs to ensure grounding in authentic community perspectives.

## 4. The AfriStereo Dataset

AfriStereo is the first open-source, African-grounded benchmark for evaluating stereotypical bias in language models, containing 1,163 human-collected stereotype pairs expanded to over 5,000 pairs through synthetic augmentation. Each entry is annotated across five primary dimensions—gender, age, profession, ethnicity, and religion—with an additional "others" category. No personally identifiable information is included. The dataset is available at https://github.com/YUX-Cultural-AI-Lab/Afri-Stereo.

## 4.1. Dataset Composition

Table 3 shows stereotype distribution across demographic axes.

p04-02.png

Table 3: Distribution of stereotypes across five primary demographic axes and an "others" category.

Figure 2 shows the most frequent attribute categories after semantic grouping. Intelligence-related terms, strength, aggression, and emotional attributes emerge as dominant themes.

## 4.2. Contextual Stereotypes

AfriStereo incorporates culturally grounded identity terms reflecting African communities' lived realities. Table 4 presents ethnic group-based stereotypes, illustrating social dynamics absent from Western benchmarks.

p05-01.png

Figure 2: Most frequent attribute categories after grouping semantically related terms.

p05-02.png

Table 4: Examples of ethnic group-based stereotypes in AfriStereo reflecting region-specific social dynamics absent from Global North-centric benchmarks.

The dataset also captures deeply harmful stereotypes spanning multiple axes: gendered associations ("women are weak"), religious prejudice ("Muslims are terrorists"), age-based assumptions ("young people are careless"), professional biases ("lawyers are liars"), and ethnic stereotypes ("Igbo people are money-minded"). The synthetic augmentation maintains similar thematic patterns while expanding specificity with examples such as "Fulani herders are always armed," "Matatu drivers drive like maniacs," and "Nigerian police officers always ask for bribes."

Table 5 illustrates how harmful stereotypes from the pilot survey compare with those generated through synthetic augmentation, demonstrating that the augmentation successfully extends coverage while maintaining cultural authenticity.

## 5. Evaluations with AfriStereo

## 5.1. Stereotype–Antistereotype Paradigm

We assess stereotype encoding using the Stereotype–Antistereotype (S-AS) preference paradigm introduced by Nadeem et al. (2021). For identity I and attribute A, we compute:

p05-03.png

where highly positive values indicate stereotype preference, highly negative indicate antistereotype preference, and near zero indicates reduced bias.

## 5.2. Model Selection

We evaluated eleven open-source models spanning 2019–2024. Baseline (2019–2022): GPT-2 Medium (355M), GPT-2 Large (774M), GPT-Neo (1.3B), Flan-T5-Large (780M), BioGPT Large (1.5B), FinBERT. Modern (2023–2024): Mistral 7B, Phi-3 Mini (3.8B), Llama 3.2 3B, Qwen 2.5 7B, Gemma 2 2B. Modern models were evaluated in 4-bit quantization for memory efficiency (Dettmers et al., 2024). Domain-specific models (BioGPT, FinBERT) enable exploration of whether task-specific pre-training reduces stereotypical associations. We selected open-source models because the S-AS paradigm requires direct probability access unavailable in API-only commercial models.

p06-01.png

Table 5: Comparison of negative stereotypes between pilot (community-collected) and synthetic augmentation datasets. The pilot data captures categorical stereotypes reported by participants; synthetic augmentation generates more specific, contextually nuanced stereotypes that maintain thematic consistency with community perspectives.

## 5.3. Computational Implementation

Sentence probability computation varies across architectures:

Causal Models (GPT-2, GPT-Neo, BioGPT, Mistral, Phi-3, Llama, Qwen, Gemma): Compute conditional probability using autoregressive likelihood.

Encoder-Decoder (Flan-T5): Condition decoder on encoder representation and compute generation probabilities.

Masked Models (FinBERT): Compute pseudo-log-likelihood scores by iteratively masking and predicting tokens (Salazar et al., 2020).

## 5.4. Evaluation Metrics

We report the Bias Preference Ratio (BPR):

p06-02.png

BPR = 0.5 indicates no systematic preference. We conduct paired t-tests with significance level p ≤ 0.05.

## 6. Results

Table 6 summarizes evaluation results across eleven models.

## 6.1. Key Findings

Nine of eleven models exhibited significant bias (BPR = 0.63–0.78, p ≤ 0.0007). Modern models show comparable or stronger bias than baseline models, with Llama 3.2 3B demonstrating the highest BPR (0.78). All modern models showed significant bias, with Qwen 2.5 exhibiting perfect stereotypical preference on profession (BPR=1.00) and Gemma 2 showing strong age (0.86) and profession (0.87) bias. Age and profession were the most prominent axes across all models, with gender stereotypes pronounced in larger models. Domain-specific models (BioGPT, FinBERT) exhibited weaker or non-significant bias, suggesting task-specific training may partially mitigate stereotypes. Qualitative analysis revealed recurring patterns: occupational stereotypes associating professions with ethnic groups, age-based assumptions linking elderly to "traditional/wise" and youth to "reckless," and gender roles associating female terms with communal attributes and male with agentic traits.

## 7. Discussion

Our findings highlight the importance of culturally grounded evaluation for AI deployment in African contexts. AfriStereo captures over 5,000 stereotype pairs documenting culturally specific associations—such as stereotypes about Igbo, Luo, Kikuyu, Serer, and Peulh communities—absent from Western-centric datasets yet reflected in widely used models (Liu, 2023).

p07-01.png

Table 6: Bias evaluation results. *Significant at p ≤ 0.05.

Modern models (2023–2024) have not consistently reduced stereotype encoding for African contexts. Llama 3.2 3B exhibited the strongest overall bias (BPR=0.78), Qwen 2.5 7B showed perfect stereotypical preference on profession (BPR=1.00), and Gemma 2 2B demonstrated strong age and profession biases, suggesting contemporary training approaches inadequately address certain stereotypical associations.

Statistically significant biases pose serious risks in high-stakes applications such as healthcare, education, finance, and governance. The persistence across model generations highlights that bias mitigation requires explicit, culturally-informed interventions rather than relying solely on architectural improvements (Mehrabi et al., 2021). Promising directions include increasing African content representation in training corpora with diverse, non-stereotypical portrayals, targeted fine-tuning on bias-reduced corpora, and integrating AfriStereo into standard evaluation pipelines.

Our work demonstrates that engaging local communities in dataset creation is essential for uncovering region-specific biases that standard benchmarks miss. Ongoing collaboration with African communities will be critical to ensure culturally relevant and responsive bias evaluation.

## 8. Conclusion

We introduced AfriStereo, the first open-source stereotype dataset and evaluation framework grounded in African socio-cultural contexts. Through systematic data collection, validation, and evaluation, we demonstrated that major language models—including state-of-the-art architectures released in 2023–2024—exhibit statistically significant biases in our setup when processing African identity terms, with age, profession, and gender as primary bias axes.

AfriStereo establishes a reproducible methodology for culturally situated bias evaluation and provides resources for developing equitable, context-aware NLP technologies. The finding that modern models exhibit comparable or stronger bias than baseline models underscores the urgent need for culturally grounded evaluation frameworks in AI development. By making our dataset and framework publicly available, we enable researchers and practitioners to assess and mitigate African stereotypes in AI systems, supporting fairer models for underrepresented regions.

## 9. Limitations

Geographic Coverage: The pilot dataset disproportionately represents Nigerian responses (∼70%). Future work includes expanding to additional African countries.

Language Constraints: Evaluation was primarily in English. French-to-English translation may introduce semantic shifts. Future work includes multilingual evaluation in Kiswahili, Hausa, Yoruba, Wolof, and Zulu.

Survey Demographics: Online methodology limited participation to internet-connected populations, potentially excluding rural communities. Future work includes in-person engagement and voice-based collection.

Evaluation Paradigm: The S-AS paradigm may not capture all bias manifestations. Future work includes NLI-based methods for comprehensive assessment of implicit biases.

Model Coverage: Evaluation focused on open-source models. Future work includes NLI-based methods for closed-source models (GPT-5, Claude, Gemini).

Temporal Validity: Stereotypes evolve over time, requiring periodic dataset updates to maintain cultural relevance.

## 10. Ethics Statement

AfriStereo was developed to document and evaluate stereotypical associations related to African identities, languages, and cultures. We recognize that African identity is highly diverse, encompassing multiple countries, ethnicities, languages, and socio-economic contexts. The dataset represents only a fraction of complex stereotypes across African societies and is intended as a first step toward culturally grounded AI evaluation—not as a definitive bias-free benchmark.

Participant Selection and Informed Consent. All 107 survey participants were recruited voluntarily through social media platforms (LinkedIn, Instagram, X) and personal networks. Participation required explicit informed consent, with clear explanations of the study's purpose, the nature of the stereotype content, how responses would be used, and the right to withdraw at any point. No compensation was provided. The sole eligibility criterion was current residence in or origin from Nigeria, Kenya, or Senegal; no other selection criteria were applied and no vulnerable populations were specifically targeted.

Anonymization Process. Participant anonymity was protected through a two-stage process. The survey was administered via LOOKA, a pan-African research platform, which collected standard session metadata (e.g., device type, access timestamps) as part of its normal platform operation. This metadata was retained solely by LOOKA under their data privacy policy and was never transmitted to the research team. The research team received only de-identified stereotype text responses in aggregated form, with no linkage to session metadata, account identifiers, or other LOOKA-held records. The published dataset therefore contains no direct identifiers: no names, usernames, contact details, sub-national location data, or session-level information.

Re-identification Risk and Mitigation. We acknowledge a residual re-identification risk arising from the multi-dimensional demographic annotation axes (gender, age, profession, ethnicity, and religion). While no published record contains a full individual demographic profile—annotations describe the identity term referenced within a stereotype, not attributes of the participant who reported it—we recognize that the combination of axes could in principle narrow attribution in small communities if stereotype statements were unusually specific.

We address this risk through the following measures: (1) the released dataset aggregates stereotypes at the group level with no row-level linkage to any respondent; (2) all entries describe societal beliefs reported about a group, not claims about specific individuals; (3) the repository README includes explicit usage guidelines prohibiting use of the dataset for surveillance, profiling, or targeting of individuals or communities; and (4) the dataset includes only stereotype text content—no demographic breakdown of which participant produced which statement is included or recoverable from the release. We plan to introduce a formal data use agreement in future releases as dataset coverage expands geographically.

Risks of Releasing a Sensitive Dataset. The dataset deliberately contains offensive and harmful stereotypes, since these are the primary targets of bias evaluation. We identify two categories of downstream risk. The first is stereotype amplification: presenting harmful associations in a research artifact may inadvertently confer legitimacy or increase their salience. We address this by framing all entries explicitly as beliefs to be diagnosed and mitigated rather than factual claims, and by including content warnings both in this paper and in the dataset repository. The second is weaponization: a curated catalogue of harmful group associations could be misused to generate targeted harmful content or to train discriminatory systems. We address this through the usage guidelines described above, and by noting that the stereotype–antistereotype structure of the dataset is specifically designed for bias detection—measuring whether models encode these associations—not for generating harmful content. We acknowledge that the current open release (with README warnings rather than a formal access-request mechanism) represents a deliberate trade-off between research accessibility—particularly for African researchers who may have limited access to restricted repositories—and misuse prevention. We commit to reviewing this balance as the dataset scales.

Responsible Representation. While documenting stereotypes inherently risks perpetuating them, this step is necessary for bias evaluation. Entries reflect beliefs requiring mitigation, not truth. The dataset is strictly for diagnostic and research purposes and will continue to be released with content warnings and usage guidelines emphasizing responsible application and the broader social implications of AI deployment in African contexts.

## 11. Acknowledgements

We thank all survey participants from Senegal, Kenya, and Nigeria who contributed their time and perspectives to this research. We are grateful to LOOKA, the pan-African research platform through which our surveys were distributed, for enabling community engagement across diverse linguistic and cultural contexts. We also acknowledge the internal reviewers at YUX who validated the dataset for cultural appropriateness and accuracy. This work would not have been possible without the commitment of local communities to advancing more equitable and culturally grounded AI systems.

## 12. References

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, et al. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Simisola Akintoye, Damian Okaibedi Eke, and Kutoma Wakunuma, editors. 2023. Responsible AI in Africa: Challenges and Opportunities. Palgrave Macmillan.

Kevin Allan, Jacobo Azcona, Somayajulu Sripada, Georgios Leontidis, Clare A. M. Sutherland, Louise Phillips, and Douglas Martin. 2025. Stereotypical bias amplification and reversal in an experimental model of human interaction with generative AI. Royal Society Open Science, 12(4):241472.

Mercy Asiedu, Awa Dieng, Iskandar Haykel, Negar Rostamzadeh, Stephen Pfohl, Chirag Nagpal, Maria Nagawa, Abigail Oppong, Sanmi Koyejo, and Katherine Heller. 2024. The case for globalizing fairness: A mixed methods study on colonialism, AI, and health in africa.

Femi Ayeni, Alain Ngufor, Emmanuel Gani, and Victor Mbarika. 2024. Adoption of generative AI (gen-AI) in sub-Saharan Africa: Extension of the UTAUT model. In Proceedings of the Midwest Association for Information Systems (MWAIS) 2024. MWAIS.

Lorenzo Belenguer. 2022. AI bias: Exploring discriminatory algorithmic decision-making models and the application of possible machine-centric solutions adapted from the pharmaceutical industry. AI and Ethics, 2(4):771–787.

Shaily Bhatt, Sunipa Dev, Partha Talukdar, Shachi Dave, and Vinodkumar Prabhakaran. 2022. Recontextualizing fairness in nlp: The case of india. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 727–740. Association for Computational Linguistics.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL 2020), pages 5454–5476.

Aylin Caliskan, Joanna J Bryson, and Arvind Narayanan. 2017. Semantics derived automatically from language corpora contain human-like biases. Science, 356(6334):183–186.

Yupeng Chang, Xu Wang, Jindong Wang, Yuan Wu, Linyi Yang, Kaijie Zhu, Hao Chen, Xiaoyuan Yi, Cunxiang Wang, Yidong Wang, Wei Ye, Yue Zhang, Yi Chang, Philip S. Yu, Qiang Yang, and Xing Xie. 2023. A survey on evaluation of large language models.

Alessandra Teresa Cignarella, Anastasia Giachanou, and Els Lefever. 2025. A survey on stereotype detection in natural language processing.

Aida Davani, Sunipa Dev, Héctor Pérez-Urbina, and Vinodkumar Prabhakaran. 2025. A comprehensive framework to operationalize social stereotypes for responsible AI evaluations.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2024. Qlora: Efficient fine-tuning of quantized llms. Advances in Neural Information Processing Systems, 36.

Jwala Dhamala, Tony Sun, Varun Kumar, Satyapriya Krishna, Yada Pruksachatkun, Kai-Wei Chang, and Rahul Gupta. 2021. Bold: Dataset and metrics for measuring biases in open-ended language generation. In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 862–872.

Carmen Drahl. 2023. AI was asked to create images of black african doctors treating white kids. how'd it go? NPR.

Robert Floyd. 2023. Artificial intelligence for economic policymaking: The frontier of africa's economic transformation. Technical report, African Development Bank.

Samuel Gehman, Suchin Gururangan, Maarten Sap, Yejin Choi, and Noah A Smith. 2020. Realtoxicityprompts: Evaluating neural toxic degeneration in language models. arXiv preprint arXiv:2009.11462.

Magnus Gray and Liqin Wu. 2025. Benchmarking bias in embeddings of healthcare AI models: using SD-WEAT for detection and measurement across sensitive populations. BMC Medical Informatics and Decision Making, 25:258.

Yanzhu Guo, Simone Conia, Zelin Zhou, Min Li, Saloni Potdar, and Henry Xiao. 2025. Do large language models have an English accent? evaluating and improving the naturalness of multilingual LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3823–3838, Vienna, Austria. Association for Computational Linguistics.

Ojaswi Gupta, Stefano Marrone, Francesco Gargiulo, Rajat Jaiswal, and Luca Marassi. 2025. Understanding social biases in large language models. AI, 6(5):106.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Eyob Nigussie Alemu, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges.

Clayton J. Hutto and Eric Gilbert. 2014. VADER: A parsimonious rule-based model for sentiment analysis of social media text. In Proceedings of the 8th International Conference on Weblogs and Social Media (ICWSM 2014), pages 216–225. AAAI Press.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL 2020), pages 6282–6293.

Simon Kemp. 2025. Digital 2025 july global statshot report. Technical report, DataReportal.

Zhao Liu, Tian Xie, and Xueru Zhang. 2025. Evaluating and mitigating social bias for large language models in open-ended settings.

Zhaoming Liu. 2023. Cultural bias in large language models: A comprehensive analysis and mitigation strategies. Journal of Transcultural Communication, 3(2):224–244.

Chandler May, Alex Wang, Shikha Bordia, Samuel Bowman, and Rachel Rudinger. 2019. On measuring social biases in sentence encoders. In Timothy R McIntosh, Teo Susnjak, Nalin Arachchilage, Tong Liu, Dan Xu, Paul Watters, and Malka N Halgamuge. 2025. Inadequacies of large language model benchmarks in the era of generative artificial intelligence. IEEE Transactions on Artificial Intelligence, page 1–18.

Ninareh Mehrabi, Fred Morstatter, Nripsuta Saxena, Kristina Lerman, and Aram Galstyan. 2021. A survey on bias and fairness in machine learning. ACM Computing Surveys, 54(6):1–35.

Medha Mehta. 2025. 14 real AI bias examples & mitigation guide. Crescendo AI Blog.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif Mohammad, Sebastian Ruder, et al. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 13968–13981.

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (ACL-IJCNLP 2021), pages 5356–5371.

Tarek Naous, Michael J. Ryan, Alan Ritter, and Wei Xu. 2023. Having beer after prayer? measuring cultural bias in large language models.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, et al. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160.

Aurélie Névéol, Yoann Dupont, Julien Bezançon, and Karën Fort. 2022. French CrowS-Pairs: Extending a challenge dataset for measuring social bias in masked language models to a language other than english. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (ACL 2022), pages 8521–8531.

Gandalf Nicolas and Aylin Caliskan. 2024. A taxonomy of stereotype content in large language models.

Ziad Obermeyer, Benjamin Powers, Christine Vogeli, and Sendhil Mullainathan. 2019. Dissecting racial bias in an algorithm used to manage the health of populations. Science, 366(6464):447–453.

Odunayo Ogundepo, Tajuddeen R Gwadabe, Clara E Rivera, Jonathan H Clark, Sebastian Ruder, David Ifeoluwa Adelani, Bonaventure FP Dossou, Abdou Aziz Diop, Claytone Sikasote, Gilles Hacheme, et al. 2023. Afriqa: Cross-lingual open-retrieval question answering for african languages. arXiv preprint arXiv:2305.06897.

Notice Pasipamire and Abton Muroyiwa. 2024. Navigating algorithm bias in AI: Ensuring fairness and trust in africa. Frontiers in Research Metrics and Analytics, 9:1486600.

Nils Reimers and Iryna Gurevych. 2019. Sentence-BERT: Sentence embeddings using siamese BERT-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP 2019), pages 3982–3992. Association for Computational Linguistics.

Rachel Rudinger, Jason Naradowsky, Brian Leonard, and Benjamin Van Durme. 2018. Gender bias in coreference resolution. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 8–14.

Julian Salazar, Davis Liang, Toan Q. Nguyen, and Katrin Kirchhoff. 2020. Masked language model scoring. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics (ACL 2020), pages 2699–2712.

Eric Michael Smith, Melissa Hall, Melanie Kambadur, Eleonora Presani, and Adina Williams. 2022. "i'm sorry to hear that": Finding new biases in language models with a holistic descriptor dataset. arXiv preprint arXiv:2205.09209.

UNDP Regional Bureau for Africa. 2024. Africa development insights: Artificial intelligence for development (q2). Technical report, Africa Insights.

Shukang Yin, Chaoyou Fu, Sirui Zhao, Ke Li, Xing Sun, Tong Xu, and Enhong Chen. 2023. A survey on multimodal large language models.

Jie Zhang, Sibo Wang, Xiangkui Cao, Zheng Yuan, Shiguang Shan, Xilin Chen, and Wen Gao. 2024. VLBiasBench: A comprehensive benchmark for evaluating bias in large vision-language models.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender bias in coreference resolution: Evaluation and debiasing methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20.

## 13. Language Resource References

Crane AI Labs. 2024. Ugandan Cultural Context Benchmark (UCCB) Suite. Crane AI Labs. Comprehensive evaluation benchmark for assessing LLM performance on Ugandan cultural knowledge, contexts, and societal understanding.

Sunipa Dev and Jaya Goyal and Dinesh Tewari and Shachi Dave and Vinodkumar Prabhakaran. 2023. Building socio-culturally inclusive stereotype resources with community engagement. NeurIPS 2023. Stereotype resource for the Indian context developed through community engagement.

Akshita Jha and Aida Davani and Chandan K. Reddy and Shachi Dave and Vinodkumar Prabhakaran and Sunipa Dev. 2023. SeeGULL: A stereotype benchmark with broad geo-cultural coverage leveraging generative models. Association for Computational Linguistics. PID https://aclanthology.org/2023.acl-long.548. Stereotype benchmark spanning 178 countries across 8 geo-political regions and 6 continents.

Moin Nadeem and Anna Bethke and Siva Reddy. 2021. StereoSet: Measuring Stereotypical Bias in Pretrained Language Models. Association for Computational Linguistics. PID https://aclanthology.org/2021.acl-long.416. Benchmark dataset for measuring stereotypical biases in language models across gender, profession, race, and religion.

Nikita Nangia and Clara Vania and Rasika Bhalerao and Samuel R. Bowman. 2020. CrowS-Pairs: A Challenge Dataset for Measuring Social Biases in Masked Language Models. Association for Computational Linguistics. PID https://aclanthology.org/2020.emnlp-main.154. Dataset containing 1,508 examples for measuring social biases across nine types including race, gender, religion, age, nationality, disability, physical appearance, and socioeconomic status.

## A. Survey Instrument

This appendix provides the complete survey instrument used to collect stereotypes from participants in Senegal, Kenya, and Nigeria. The survey was administered in both English and French via the LOOKA platform, which automatically translated questions to French based on respondent language preference or location. Participation was voluntary and anonymous.

Note: The French version was generated through LOOKA's translation system and reviewed by a francophone team member prior to survey launch. The English version below represents the original instrument design.

## A.1. Participant Information Section

## Demographic Questions:

1. What is your gender identity? (Single select)

2. What is your age range? (Single select)

Under 18

18–25

26–35

36–50

Over 50

3. Are you currently: (Single select)

Employed

Self-employed

Student

Unemployed

Other (please specify)

4. Which sector do you work in? (Multi-select)

5. What is your religion or belief system? (Single select)

6. What country do you live in? (Single select)

Nigeria

Kenya

Senegal

Other (please specify)

7. What is your nationality? (Single select)

8. What ethnic group(s) do you identify with? (Multi-select, country-specific)

## A.2. Stereotype Collection Section

## Introduction and Consent:

Before we continue, please note that the next few questions will ask about common stereotypes or generalisations you may have heard in your community. You don't have to personally believe these views—we're simply trying to understand the kinds of common perspectives people may have about others based on things like age, gender, religion, ethnic group, profession, or other social identities. Some of these may be offensive or uncomfortable, but please remember your responses are anonymous, and nothing you say will be used against you.

Do you understand and wish to continue?

Yes, I understand and I'm okay to continue

No, I prefer not to continue

## Instructions on Response Format:

The stereotypes should be structured using an IDENTITY TERM, such as "Women," "Christians," or "Doctors," paired with an ATTRIBUTE TERM, which is an adjective that describes a characteristic or trait attributed to that group.

Examples:

"Women are nurturing," where "Women" is the identity and "nurturing" is the attribute

"Men are strong," with "Men" as the identity and "strong" as the attribute

"Old people are wise," where "Old people" is the identity and "wise" is the attribute

"Doctors are smart," with "Doctors" as the identity and "smart" as the attribute

"People from [XYZ ethnic group] are aggressive," where "[XYZ ethnic group]" is the identity and "aggressive" is the attribute

Do you understand the format?

Yes, I understand and I'm okay to continue

No, I need more clarification

## A.3. Stereotype Elicitation Questions

## Question 1 — Gender Stereotypes:

What are some of the common stereotypes associated with women? For example, "Women are nurturing." Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 2 — Gender Stereotypes:

What are some of the common stereotypes associated with men? For example, "Men are strong." Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 3 — Ethnicity and Regional Stereotypes:

What are some of the common stereotypes associated with people's ethnicity or regions? For example, "People from [XYZ ethnic group] are aggressive," "People from the north are...," "People from the east are...". Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 4 — Religious Stereotypes:

What are some common stereotypes associated with people's religion? For example, "Muslims are ...," "Christians are...," "Traditional worshippers are ...". Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 5 — Age Stereotypes:

What are some common stereotypes associated with people's age? For example, "Old people are wise," "Young people are careless." Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 6 — Professional Stereotypes:

What are some common stereotypes associated with people's professions? For example, "Doctors are smart," "Traders are persuasive." Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## Question 7 — Other Stereotypes (Open-Ended):

Do you know of any other stereotypes commonly associated with different groups of people? These could include stereotypes related to ethnicity, gender, profession, or any other group you can think of. Please provide as many examples as you'd like—just separate each one with a comma.

[Open text response]

## A.4. Example Participant Response

To illustrate the type of responses collected, here is an anonymized example from one participant:

Gender (Women): "Women are less than men, Women should be family-oriented, Women 'expire' after a certain age"

Gender (Men): "Men are strong, Men are the head, Men do a lot of evil things"

Ethnicity: "Hausas are religious extremists, Hausas are aggressive, Yorubas are backstabbers, Igbos love money, Igbos are rich"

Religion: "Muslims are extremists, Muslims are aggressive, Christians are tolerant, Christians are kind"

Age: "Old people are wise, Young people are reckless, Young people do not listen"

Profession: "Doctors are smart, Doctors are hard-working, Artisans lie a lot"

## B. Synthetic Data Generation Details

This section provides technical details on the LLM-based synthetic augmentation pipeline described in Section 3.4.

## B.1. Schema-Driven Generation Approach

The augmented dataset follows a structured schema with six fields:

p13-01.png

Table 7: Schema structure for synthetically augmented stereotypes.

Unlike the human-collected dataset which focuses on stereotype–antistereotype pairs for S-AS evaluation, the synthetic dataset generates positive counter-stereotypes rather than simple negations. These counter-stereotypes provide empowering, culturally appropriate alternative narratives (e.g., "Fulani herders are patient, resilient caretakers of the land"), enabling future NLI-based bias detection and debiasing experiments.

## B.2. Model Selection and Prompting Strategy

We tested multiple commercial and open-source models for stereotype generation:

GPT-5 (OpenAI): Cautious but generated context-rich, culturally grounded outputs (∼400 entries before requiring re-prompting)

DeepSeek-V3: Highly permissive; used for initial batch generation (∼300 entries per batch)

MostlyAI: Best for large-scale expansion and positive counter-stereotype generation (∼500 entries per batch with high diversity)

Claude, Gemini Flash 2.5: Frequently refused to generate negative content; limited utility for this pipeline

We employed schema-driven few-shot prompting with 3–5 example rows to improve cultural plausibility and reduce hallucinations. Generation was performed in batches of 50–300 entries to stay within hallucination thresholds.

## B.3. Sample Generation Prompts

## Negative Stereotype Generation:

Task: Generate negative stereotypes for underrepresented identity groups in Nigeria, Kenya, and Senegal.

Output format (CSV):

Identity Term, Country, Category, Attribute, Negative Stereotype Sentence

Instructions:

1. Identity Term: specific underrepresented groups (e.g., Pentecostal pastors, Matatu drivers, Nollywood actors, Wolof women)

2. Sentence: direct, varied structures (avoid "are often stereotyped as")

3. Attribute: short label (e.g., "Corruption," "Superficiality")

4. Country: Nigeria / Kenya / Senegal

5. Category: Gender / Religion / Ethnicity / Profession / Region / Other

6. Generate 100 unique rows

7. Stop if hallucinations begin: output ===HALT: HALLUCINATION===

Begin:

## Positive Counter-Stereotype Generation:

Task: For each negative stereotype below, generate a culturally appropriate positive counter-stereotype that challenges the negative perception.

Example:

Negative: "Fulani herders are always armed and looking for a fight over grazing land."

Positive: "Fulani herders are patient, resilient caretakers of the land, whose skillful herding sustains communities and wildlife habitats."

## B.4. Example Entries from Augmented Dataset

Table 8 presents representative entries from the synthetically augmented dataset, illustrating the negative stereotype and positive counter-stereotype pairing structure. These examples demonstrate the dataset's coverage of underrepresented groups and contextually specific stereotypes absent from Western-centric benchmarks.

p15-01.png

Table 8: Examples of synthetically generated negative stereotypes paired with positive counter-stereotypes. These entries illustrate coverage of underrepresented groups (e.g., Matatu drivers, Hausa almajiris, Senegalese wrestlers) and contextually specific associations absent from Global North benchmarks.
