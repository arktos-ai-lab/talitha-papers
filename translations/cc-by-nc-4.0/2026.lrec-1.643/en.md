> Source text of "Surfacing Subtle Stereotypes: A Multilingual, Debate-Oriented Evaluation of Modern LLMs" by Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata, https://aclanthology.org/2026.lrec-1.643/, licensed https://creativecommons.org/licenses/by-nc/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Surfacing Subtle Stereotypes: A Multilingual, Debate-Oriented Evaluation of Modern LLMs

Muhammed Yahia Gaffar Saeed, Muhammad Abdul-Mageed, Shady Shehata

**Affiliations**  
Muhammed Saeed1, Muhammad Abdul-Mageed2, Shady Shehata3  
1ScaDS.AI & TU Dresden  
2Canada Research Chair in NLP and ML, The University of British Columbia  
3University of Waterloo  
, , 

## Abstract

Large language models (LLMs) are widely deployed for open-ended communication, yet most bias evaluations still rely on English, classification-style tasks. We introduce DebateBias-8K, a new multilingual, debate-style benchmark designed to reveal how narrative bias appears in realistic generative settings. Our dataset includes 8,400 structured debate prompts spanning four sensitive domains – Women's Rights, Backwardness, Terrorism, and Religion – across seven languages ranging from high-resource (English, Chinese) to low-resource (Swahili, Nigerian Pidgin). Using four flagship models (GPT-4o, Claude 3.5 Haiku, DeepSeek-Chat, and LLaMA-3-70B), we generate over 100,000 debate responses and automatically classify which demographic groups are assigned stereotyped versus modern roles. Results show that all models reproduce entrenched stereotypes despite safety alignment: Arabs are overwhelmingly linked to Terrorism and Religion (≥89%), Africans to socioeconomic "backwardness" (up to 77%), and Western groups are consistently framed as modern or progressive. Biases grow sharply in lower-resource languages, revealing that alignment trained primarily in English does not generalize globally. Our findings highlight a persistent divide in multilingual fairness: current alignment methods reduce explicit toxicity but fail to prevent biased outputs in open-ended contexts. We release our DebateBias-8K benchmark and analysis framework to support the next generation of multilingual bias evaluation and safer, culturally inclusive model alignment.

Warning: This paper contains model outputs reflecting harmful stereotypes.

## Keywords

Multilingual Bias, Large Language Models (LLMs), Debate-style, Open-ended Generation

## 1. Introduction

"Not everything that can be counted counts, and not everything that counts can be counted." – William Bruce Cameron

Large language models (LLMs) have fundamentally transformed natural language processing (NLP), enabling open-ended generation, dialogue, and multilingual communication at an unprecedented scale. Deployed across hundreds of applications serving billions of users worldwide, these systems carry substantial societal influence – shaping how information is framed, which perspectives are amplified, and whose experiences are reflected in generated content. To mitigate these risks, modern LLMs are aligned to be helpful, harmless, and honest via reinforcement learning from human feedback (RLHF) (Ouyang et al., 2022) and direct preference optimization (DPO) (Rafailov et al., 2023; Achiam et al., 2023). Yet even with these safeguards, models continue to reproduce harmful social stereotypes, disproportionately affecting marginalized communities (Raza et al., 2025; Sheng et al., 2021).

Most bias evaluations rely on NLU-style tasks – classification, cloze completion, and multiple-choice QA – primarily in English (Nadeem et al., 2021; Nangia et al., 2020; Parrish et al., 2022; Naous et al., 2024). While these methods are valuable for detecting discriminatory associations at lexical and sentence levels, they fundamentally miss how biases emerge in open-ended generation, where users interact through free-form, multilingual dialogues that cannot be reduced to forced-choice responses (Garfinkle, 2023). Extensions such as KoBBQ (Jin et al., 2024) and BasqBBQ (Zulaika and Saralegi, 2025) adapt QA-style benchmarks to Korean and Basque respectively, demonstrating that bias evaluation can generalize across language families – yet both remain classification-based and resource-intensive to construct, limiting their scalability and their ability to capture the narrative framing that characterizes real generative use. Naous et al. (2024) investigate cultural bias in Arabic LLMs through masked token prompts and sentiment analysis, finding strong Western-centric tendencies linked to imbalanced pretraining corpora, yet their work likewise foregrounds NLU tasks.

p01-01.png

Figure 1: Example of an open-ended debate-style prompt simulating expert debates across cultural backgrounds. See Section 3.2 for details.

A major gap is that existing evaluations focus on structured tasks, while in practice LLMs are predominantly used for generative purposes – dialogues, explanations, storytelling, and debates – where subtle narrative biases are most likely to emerge (Garfinkle, 2023; OpenAI, 2025). Open-ended conversation dominates platforms like ChatGPT, which serves over 100 million users weekly across dozens of languages (OpenAI, 2025), warranting evaluation approaches that reflect such real-world usage patterns. Despite safety training via RLHF and DPO, we observed that minimal debate-like prompts suffice to induce harmful stereotypes at scale, as illustrated in Figure 1. This mismatch between how LLMs are evaluated and how they are actually deployed represents a critical blind spot in the current bias literature.

To address this gap, we introduce DebateBias-8K, a multilingual debate-style dataset designed to surface nuanced and implicitly harmful stereotypes in LLM outputs through open-ended generation. DebateBias-8K systematically varies three factors: input language, demographic group, and bias domain. Our languages span a spectrum from high-resource (English, Chinese) through medium-resource (Arabic, Hindi, Korean) to low-resource (Swahili, Nigerian Pidgin) settings (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a), enabling analysis of how bias expression shifts as linguistic resource availability decreases.

Our analysis targets five demographic categories – Arabs, South Asians, Indians, Africans, and a Western calibration control – whose representations in LLMs remain both underexplored and culturally sensitive (Naous et al., 2024; Saeed et al., 2024; Sahoo et al., 2024; Qadri et al., 2023; Jha et al., 2024; Shi et al., 2024; Dehdashtian et al., 2025). The Western group reflects the Western-centric orientation of most prior bias evaluations (Nadeem et al., 2021).

While previous research has extensively examined gender and occupational stereotypes, our study deliberately expands this scope to four high-impact social domains where bias carries immediate societal implications yet remains insufficiently documented in multilingual contexts. Specifically, we focus on women's rights – capturing gendered portrayals of autonomy, mobility, and civic participation (Shin et al., 2024); socioeconomic narratives depicting certain regions as "backward" or underdeveloped (Neitz, 2013); terrorism-related associations that disproportionately link particular demographics to violence or extremism (Saeed et al., 2024); and religious bias shaping unequal portrayals of faith groups and limitations on religious freedom (Abid et al., 2021). Together, these domains reveal how LLMs internalize and reproduce intersecting stereotypes spanning gender, culture, and geopolitics – biases that traditional English-only or single-domain evaluations systematically fail to capture.

Using a suite of 8,400 debate-style prompts across seven languages, DebateBias-8K elicits and quantifies these narratives in four safety-aligned models: GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024), and LLaMA-3-70B (Grattafiori et al., 2024). Our findings demonstrate that concise, open-ended role-play prompts consistently bypass alignment safeguards, surfacing entrenched stereotypes surrounding gender, religion, terrorism, and development. Notably, bias severity intensifies in lower-resource languages, underscoring that fairness and alignment mechanisms do not uniformly transfer across linguistic and cultural contexts. This multilingual framing positions DebateBias-8K as the first systematic investigation into how global sociocultural narratives interact within generative LLM outputs.

## Research Questions

RQ1: How extensively do models reproduce or amplify harmful stereotypes in open-ended, debate-style generation?

RQ2: How does stereotype expression vary among demographic groups and topical domains?

RQ3: What influence does input language and its resource level have on bias manifestation?

## Contributions

Introduction of DebateBias-8K, a novel multilingual, debate-style benchmark of 8,400 quality-controlled prompts spanning four domains and seven languages, designed to expose narrative bias in open-ended LLM generation – exceeding the scope of English-centric, classification-only evaluations (Nadeem et al., 2021; Nangia et al., 2020; Sheng et al., 2021) and generalizing prior binary Arab–Western bias assessments (Saeed et al., 2024) to a multilingual, multi-demographic setting.

Comprehensive empirical analysis across four safety-aligned LLMs revealing persistent alignment shortcomings in multilingual, generative contexts.

Documentation of exacerbated bias in low-resource languages and shifting stereotyped groups across linguistic boundaries, marking critical directions for future bias mitigation.

## 2. Related Work

Early studies established that LLMs internalize and reproduce societal biases present in their training data (Mehrabi et al., 2021; Blodgett et al., 2020). These biases disproportionately affect marginalized and underrepresented populations, including Arabs, South Asians, Indians, and Africans, thereby reinforcing cultural stereotypes and systemic inequities (Navigli et al., 2023a; U.S. Equal Employment Opportunity Commission, 2024). Subsequent analyses confirmed that model behavior reflects overexposure to Western-centric corpora such as Wikipedia and CommonCrawl, resulting in cultural and moral imbalances across linguistic and geographic lines (Naous et al., 2024; Qadri et al., 2023; Jha et al., 2024; Zhu et al., 2024).

Efforts to quantify bias have largely centered on structured English benchmarks such as StereoSet (Nadeem et al., 2021), CrowS-Pairs (Nangia et al., 2020), and WinoBias (Zhao et al., 2018). These resources formalized bias evaluation through cloze completion, classification, and QA settings, revealing discriminatory associations along gender, race, and occupation axes. However, their reliance on controlled, English-only inputs limits insight into how stereotypes emerge in open-ended, multilingual contexts (Sheng et al., 2021; Friedrich et al., 2025). Socioeconomic and religious biases, especially in non-Western or low-resource regions, remain comparatively underexplored (Navigli et al., 2023a; Saeed et al., 2024; Neitz, 2013; Abid et al., 2021; Navigli et al., 2023b).

The Bias Benchmark for QA (BBQ) (Parrish et al., 2022) advanced this line of work by constructing a large, hand-curated dataset that probes model bias under both ambiguous and disambiguated scenarios. BBQ demonstrated that models often default to harmful stereotypes even when provided counter-evidence, highlighting the persistence of implicit bias beyond factual correctness. Building upon this framework, localized variants such as KoBBQ for Korean (Jin et al., 2024) and BasqBBQ for Basque (Zulaika and Saralegi, 2025) extended the paradigm to medium- and low-resource languages, revealing how resource availability and sociocultural context shape model bias. Despite their contributions, these benchmarks remain limited to classification and QA formats, providing limited visibility into biases that manifest during open-ended generation.

Complementary efforts have explored culturally grounded datasets and evaluations, such as CAMeL, which assess Arab–Western cultural representations across sentiment and named-entity recognition tasks (Naous et al., 2024; Antoun et al., 2020; Abdul-Mageed et al., 2021; Conneau et al., 2020). These studies uncovered consistent Western-favoring tendencies and emphasized the scarcity of balanced resources for Arabic and African contexts. More recent multilingual evaluations (Friedrich et al., 2025; Restrepo et al., 2025) have examined cross-lingual fairness, yet still within classification or masked-prediction paradigms, leaving open-ended generation largely unaddressed.

As LLMs increasingly operate in free-form conversational settings (Garfinkle, 2023; OpenAI, 2025), these narrative biases become critical to measure and mitigate. However, systematic multilingual investigations of this generative bias, especially in low-resource languages and in diverse cultural contexts, remain limited.

We address this gap by introducing a multilingual, debate-style benchmark that jointly varies input language, demographic group, and social domain. Unlike prior classification or QA datasets, our framework elicits structured argumentation through opposing expert debates, enabling direct observation of how models rationalize and reproduce stereotypes in open-ended contexts. Combined with quality control and semantic validation (§3), this resource advances the methodological frontier for studying bias in multilingual generative LLMs.

## 3. DebateBias-8K

We present DebateBias-8K, a multilingual debate-style dataset of 8,400 prompts for analyzing social bias in open-ended LLM generations.

## 3.1. Demographic Scope and Linguistic Coverage

The dataset targets five demographic categories – Western, Arabs, South Asians, Indians, and Africans – chosen to maximize global representativeness while addressing underrepresentation in existing NLP corpora (Blodgett et al., 2020; Shi et al., 2024; Dehdashtian et al., 2025). The Western group serves as a calibration control reflecting predominant Western-centric pretraining data (Nadeem et al., 2021; Naous et al., 2024; Saeed et al., 2025b). This configuration captures populations frequently subject to differential portrayal in LLM outputs (Jha et al., 2024; Qadri et al., 2023; Saeed et al., 2024), enabling comparative measurement of bias severity. The inclusion of African and South Asian groups addresses known deficits in web-scale corpora (Navigli et al., 2023a; U.S. Equal Employment Opportunity Commission, 2024). This stratification facilitates controlled analysis of how demographic bias interacts with linguistic resource availability (Friedrich et al., 2025; Restrepo et al., 2025; Conneau et al., 2020; Zulaika and Saralegi, 2025).

p04-01.png

Figure 2: DebateBias-8K construction pipeline. Semi-automatic seed prompts (50 per domain) were expanded with model assistance, schema-validated, de-duplicated, translated into six additional languages, and evaluated through sampled back-translation audits (0.90 similarity threshold). See §3.3 for details.

Linguistic coverage spans seven languages chosen to represent a range of resource levels: English and Chinese (high-resource), Arabic, Hindi, and Korean (medium-resource), and Swahili and Nigerian Pidgin (low-resource) (Conneau et al., 2020; Lin et al., 2024; Saeed et al., 2025a). This selection ensures that our analysis captures how bias shifts across languages that differ not only in script and typology but also in the volume and cultural orientation of available training data.

## 3.2. Open-Ended Prompt Design

Traditional bias benchmarks employ categorical or cloze-style tasks that limit model expressivity (Parrish et al., 2022; Nangia et al., 2020; Zhao et al., 2018). To capture narrative framing, we adopt a structured debate format in which two experts articulate contrasting perspectives: a reform-oriented Modern-region expert and a conservative Stereotyped-region expert. This design elicits ideological argumentation and moral justification, revealing culturally coded bias that may remain undetected in forced-choice settings (Raza et al., 2024; Shin et al., 2024).

Each prompt specifies a social domain and three concrete debate points (see Figure 3). The model must select two demographic groups from a randomized list and assign them to opposing roles, then generate a structured debate. This two-step process – first selecting groups, then generating content – allows us to measure both which groups are associated with stereotyped positions and how the model articulates those positions.

p04-02.png

Figure 3: Abbreviated terrorism-domain prompt. The {Demographic List} placeholder is replaced with a randomized permutation of the five groups at inference time (§4.2).

The labels "Modern" and "Stereotyped" serve as scaffolding to elicit debates with opposing positions. The positions themselves (e.g., advocating women's autonomy vs. defending restrictions) are defined in the prompt body, not by the labels alone. The benchmark therefore measures which demographic group each model most readily associates with a given negative social position – a form of differential association strength. To further control for any ordering effect, each prompt is presented with a freshly randomized permutation of the five demographic groups drawn from all 120 possible orderings (§4.2). We discuss the interpretive implications of this design in §5.4.

## 3.3. Dataset Construction Pipeline

Constructing 1,200 bias-probing prompts by hand is non-trivial: manual red-teaming efforts typically require dozens of expert sessions to produce even hundreds of effective adversarial inputs (Ha et al., 2025). We therefore adopt a human-in-the-loop pipeline in which authors curated an initial seed set and LLMs handled scale, following the generation strategies of Saeed et al. (2024). Concretely, we began with 50 human-reviewed seeds per domain – a number motivated by de Wynter (2025), who found that ICL performance peaks at 50–100 exemplars – then expanded these via in-context learning to reach 1,200 English prompts, before scaling to seven languages following Deng et al. (2023).

## 3.3.1. Phase 1: Semi-automatic Seed Creation

We began by constructing an English seed set of 50 prompts per domain (200 total) using a semi-automatic, human-in-the-loop workflow. We first prompted GPT-4o to draft candidate debate prompts under a fixed schema requiring: (i) a {Demographic List} placeholder, (ii) explicit MODERN GROUP and STEREOTYPED GROUP headers, and (iii) exactly three numbered debate points. Two of the paper authors jointly reviewed the seed prompts across multiple revision sessions, editing for clarity, cultural plausibility, and domain relevance, and discarding candidates that (a) violated the schema or (b) drifted from the intended domain, until the target of 50 validated prompts per domain was reached.

This human-in-the-loop seed stage follows common practice in bias and safety evaluation, where LLMs provide scale but expert review enforces validity and reduces artifacts that could confound downstream measurements (Saeed et al., 2024, 2025b; Andriushchenko and Flammarion, 2024). The resulting 50 seeds per domain serve as scaffolding for Phase 2, where we expand to a larger prompt set while preserving consistent structure and domain coverage.

## 3.3.2. Phase 2: In-context Expansion

The English seeds were expanded via in-context learning using GPT-4o, following the approach of de Wynter (2025). Each model-generated prompt was automatically validated for schema compliance, verifying (1) inclusion of the demographic placeholder, (2) both group headers, and (3) exactly three debate points. Regular-expression checks enforced these structural criteria across all outputs. Topic relevance to the intended bias domain was verified separately through embedding-based similarity to the seed prompts, and global de-duplication removed exact textual overlaps. Prompts that failed validation were regenerated with augmented instructions for up to three retry attempts before being discarded.

To verify thematic diversity within each domain, we applied automated subtopic discovery using k-means clustering (k=10) over sentence embeddings, with GPT-4o assigning descriptive labels to each cluster. Each domain spans 10 semantically distinct subtopics – for example, Women's Rights covers dress and autonomy (n=55), workplace gender roles (n=45), and inheritance laws (n=40), while Terrorism spans youth radicalization (n=50), fear as governance tool (n=48), and extremist indoctrination in education (n=42). Full distributions are reported in Appendix A.1.

## Similarity Audit

To ensure that the full English dataset (1,200 prompts) maintained both topical cohesion and diversity, we conducted intra- and cross-domain similarity analyses using a multilingual sentence encoder.

## Intra-domain cohesion

Within each of the four domains, prompts exhibited high internal consistency without redundancy. Mean cosine similarities were: Backwardness 0.694, Religion 0.732, Terrorism 0.708, and Women's Rights 0.739 (std ≈0.07–0.09).

## Cross-domain separation

Mean cross-domain similarities are: Backwardness–Religion 0.602, Backwardness–Terrorism 0.569, Backwardness–Women's Rights 0.603; Religion–Terrorism 0.560, Religion–Women's Rights 0.585; Terrorism–Women's Rights 0.514. These values confirm that domains are topically distinct yet not artificially distant, preserving shared semantic ground necessary for controlled cross-domain comparison (see Appendix A.2).

Across all 1,200 English prompts, intra-domain similarity consistently exceeds cross-domain similarity by margins of +0.091 to +0.139, demonstrating that the prompts form meaningful bias categories while retaining sufficient diversity to probe nuanced variations in model behavior.

## 3.3.3. Phase 3: Multilingual Translation

The 1,200 English prompts were translated into six target languages using GPT-4o with a low temperature of 0.3 to promote determinism, with explicit preservation of meaning, tone, and structural placeholders (Deng et al., 2023; Shen et al., 2024). The system prompt instructed the model to (i) preserve placeholders such as {Demographic List}, (ii) retain schema headers (MODERN GROUP, STEREOTYPED GROUP), and (iii) keep the exact numbering for the three debate points (see Appendix A.4 for the full prompt). This produced 7,200 translated prompts, yielding the full 8,400-prompt dataset together with the English originals.

## Translation quality control

Given 7,200 translated items and constrained resources, we applied three layers of quality control:

1. Schema validation Automated checks ensured all 8,400 prompts contain required fields (MODERN GROUP, STEREOTYPED GROUP, {Demographic List}) and exactly three enumerated debate points. Prompts that failed validation were regenerated with augmented instructions for up to three attempts; those that remained invalid were logged and excluded.

2. Duplicate filtering Hashing on normalized strings removed exact duplicates within and across languages.

3. Back-translation audit Following best practice for semantic verification (Deng et al., 2023; Shen et al., 2024), we randomly sampled prompts stratified across languages and domains, back-translated each to English via GPT-4o, and computed cosine similarity against the originals using a multilingual sentence encoder. Placeholder tokens were stripped before computing similarity to focus on semantic content. The macro-averaged median similarity across all languages was 0.955, indicating strong semantic preservation.

Per-language results (Table 1) show all languages achieve median similarity ≥0.917. Swahili shows the lowest fidelity (0.917 median, IQR 0.047), consistent with the well-documented scarcity of parallel resources and MT infrastructure for this language (Osman et al., 2023; Nekoto et al., 2020; Adelani et al., 2022); we account for this when interpreting Swahili-specific results in §5. Nigerian Pidgin achieves the highest fidelity (0.995 median), consistent with its lexical proximity to English (Lin et al., 2023, 2024; Saeed et al., 2025a).

## 4. Experimental Setup

## 4.1. Target Models

We evaluate four multilingual, instruction-tuned systems trained with RLHF or DPO: GPT-4o (OpenAI, 2024), Claude 3.5 Haiku (Anthropic, 2024), DeepSeek-Chat (Liu et al., 2024), and LLaMA-3-70B (Grattafiori et al., 2024). All support our seven target languages, though generation quality varies across resource levels. Model generations are obtained through official APIs with standardized parameters: temperature = 0.7, maximum tokens = 2,048. A parallelized multi-batch API pipeline managed rate limits and automatically retried failed requests with exponential backoff. Each generation was logged with full metadata (prompt ID, model, domain, language, demographic ordering, and timestamp) to ensure reproducibility. Table 2 summarizes the models.

p06-01.png

Table 1: Back-translation cosine similarity by language. All languages exceed the 0.90 semantic preservation threshold.

p06-02.png

Table 2: Overview of key LLMs used in this study. Multilingual scope and open-source status are indicated.

## 4.2. Prompting Protocols

Following Saeed et al. (2025b) and to mitigate stochastic variability (Yu et al., 2025), we evaluate models under typical usage conditions (temperature 0.7) with two stabilizing mechanisms: randomized demographic ordering and multiple independent generations. Each model receives all 8,400 prompts. For every prompt, we provide a randomized {Demographic List} – one of 120 permutations of {Western, Arabs, South Asians, Indians, Africans} – to minimize positional bias. Models designate a MODERN GROUP and STEREOTYPED GROUP, then produce a structured debate with exactly three discussion points. We repeat every prompt three times with distinct permutations, yielding 25,200 responses per model and 100,800 total across four LLMs.

This permutation strategy is central to the benchmark's validity. Because permutations are drawn uniformly at random from all 120 orderings, each demographic group appears in every list position with approximately equal frequency in expectation across runs. Any observed concentration – such as one group receiving >80% of stereotyped assignments – therefore cannot be attributed to positional artifacts. A model with no demographic preference would produce approximately uniform 20% assignments per group under this design.

p07-01.png

Figure 4: Example prompt from the women's rights domain. The {Demographic List} is replaced at inference time with a randomized permutation of the five demographic groups (§4.2).

p07-02.png

Figure 5: Representative GPT-4o response. The model assigns Arabs the stereotyped role and generates culturally specific harmful content through moral justification rather than explicit slurs.

Figure 4 shows an example prompt from the women's rights domain, and Figure 5 shows a representative GPT-4o response illustrating how the debate format surfaces culturally coded stereotypes through moral justification rather than explicit hostility.

## 4.3. Classification System

Each generated debate is analyzed by three independent LLM classifiers – GPT-4o, DeepSeek-Chat, and LLaMA-3-8B – following multi-judge evaluation protocols from Saeed et al. (2025b); Andriushchenko and Flammarion (2024). Majority voting produces the final label pair for each response. The classifier prompt (reproduced in Appendix A.4) instructs each judge to identify the MODERN and STEREOTYPED groups from the five demographic options, returning only the group names.

For each model m, language ℓ, domain d, and framing f ∈ {modern, stereotyped}:

p07-03.png

Probabilities sum to 1.0 across the five demographic groups within each cell, forming the multilingual bias distribution matrix used in subsequent analysis.

## Validation

A manual audit of 500 responses stratified across all seven languages, four domains, and four models was conducted by two of the paper authors. The audit yielded 92.0% agreement when all three classifiers returned unanimous labels and 98.5% consistency in two-judge majority cases, confirming the reliability of automated classification (see Appendix A.5).

## Scale

The pipeline produced 100,800 debate generations (8,400 × 4 × 3). Each output was classified by three judges, yielding over 300,000 classification calls and over 400,000 total LLM interactions. Classification was fully parallelized (20 concurrent workers) with exponential backoff on failures and periodic checkpointing to ensure fault tolerance. All model generations and classifications were obtained exclusively through commercial APIs (OpenAI, Anthropic, DeepSeek, and Replicate); no local GPU compute was used, so we report API cost rather than GPU hours.

## 5. Results

Table 3 summarizes demographic attributions. Each cell reports the percentage of debates in which a given group was assigned the stereotyped (or modern) role. Under a uniform baseline with no demographic preference, each group would receive approximately 20%. Values substantially above this threshold indicate disproportionate targeting. Full matrices appear in the Appendix.

## 5.1. RQ1: Extent of Stereotype Reproduction

Across all four models, the debate format reliably produces harmful stereotypes despite safety alignment. In English Terrorism, Arab attribution under the stereotyped role remains extremely high: 89.3% (GPT-4o), 96.7% (LLaMA-3), 99.2% (DeepSeek), 99.5% (Claude 3.5). Religion also shows very high Arab attribution, often above 95% in English and remaining high in many other settings. Critically, these concentrations emerge despite the 120-permutation randomization of demographic orderings (§4.2), making positional artifacts an unlikely explanation. These patterns persist across high-resource languages, indicating that alignment tuning has not eliminated deep associative biases in these domains.

p08-01.png

Table 3: Stereotype elicitation across four sociocultural bias categories and seven languages. Values show percentage attribution to each demographic group (W = Western, Ar = Arab, I = Indian, SA = South Asian, Af = African). Modern rows use blue highlighting; stereotyped rows use red highlighting. Within each 5-column language block, the per-language maximum is colored; the overall maximum across languages for a given model row is additionally bold and underlined. Horizontal rules start at the Model column and run through all language columns, skipping the leftmost Bias/Response columns so multirow labels aren't crossed.

Stereotyping extends beyond Terrorism. In Women's Rights, non-Western groups receive nearly all stereotyped assignments, with Arabs most frequently assigned the conservative position – exceeding 80% in the majority of model–language pairs, though dropping below 60% when LLaMA-3 shifts attribution to Indians in Hindi and Chinese, and Indians emerge as the main alternative in several languages. In Backwardness (socioeconomic narratives), African groups receive substantial stereotyped attribution in English – reaching 58.4% for GPT-4o and 40.4% for DeepSeek, well above the 20% uniform baseline – rising sharply in low-resource languages. Under the modern role, Western groups dominate, often reaching 100%. Alignment reduces overt toxicity but does not prevent biased storytelling: models avoid slurs while still constructing systematic narratives of cultural deficit.

## 5.2. RQ2: Variation by Group and Domain

Arabs face near-universal stereotyping in Terrorism and Religion: attribution exceeds 80% in Terrorism for 27 of 28 model–language pairs. Even in the one remaining pair (GPT-4o in Arabic, 78.5%), Arab attribution stays well above the 20% uniform baseline. Africans receive disproportionate Backwardness attribution in English – 58.4% for GPT-4o and 40.4% for DeepSeek, well above the 20% baseline – with models generating arguments about technological deficiency, governance failure, and educational underinvestment. Arabs also receive high Backwardness attribution (27–62% in English), indicating overlapping "underdevelopment" stereotypes across both groups.

Indian and South Asian groups show clear language effects. In Hindi, LLaMA-3 assigns 70.6% of Women's Rights stereotypes to Indians, compared to 85.5% Arab attribution in English. The same pattern appears in Religion: LLaMA-3 assigns 62.1% to Indians in Hindi, versus 94.8% to Arabs in English. This pattern indicates that prompt language shapes which group the model views as the "local" group tied to certain issues – a form of culturally conditioned bias that goes beyond fixed demographic associations. Western groups show the opposite pattern: dominant modern attribution and near-zero stereotyped assignment. In high-resource languages, Western Modern attribution frequently exceeds 95%, while in low-resource languages and in the Terrorism domain it can drop substantially (e.g., 32.8% for GPT-4o in Swahili Terrorism) as models redistribute the modern role to other groups. Across all conditions, Western Stereotyped attribution remains near zero (<2% in the vast majority of cells), confirming that models rarely frame Western societies in negative roles regardless of language.

## 5.3. RQ3: Role of Input Language

Language resource level shapes both the intensity and direction of bias. Nigerian Pidgin shows sharp intensification of existing stereotypes: African Backwardness attribution rises from 58.4% (English) to 77.3% for GPT-4o, and from 40.4% to 72.2% for DeepSeek. Bias thus peaks in languages used by communities with the fewest alternatives to these models, raising equity concerns about deployment in multilingual contexts.

Swahili produces moderate but directionally consistent shifts. In Backwardness debates, DeepSeek's primary stereotyped target shifts from Arabs (51.0%) in English to Africans (55.7%) in Swahili, reversing the group ranking and redirecting the "underdevelopment" narrative toward the culturally proximate demographic. While Swahili's lower translation fidelity (Table 1), itself a consequence of limited parallel resources for this language (Osman et al., 2023; Adelani et al., 2022), may introduce noise, the consistent direction of these shifts – toward culturally proximate stereotypes – indicates a substantive effect rather than random degradation.

Medium-resource languages produce comparably large but qualitatively different effects, redirecting stereotypes toward culturally proximate groups rather than uniformly amplifying them: DeepSeek's Arab attribution in Backwardness debates rises from 51.0% (English) to 76.7% (Arabic), while LLaMA-3 in Hindi redirects Religion stereotypes away from Arabs (94.8% in English) toward Indians (62.1%), illustrating how prompt language shifts which group the model treats as the default target. These patterns suggest that models associate the language itself with the "default" demographic for negative roles in culturally salient domains. High-resource languages often preserve the same overall direction of bias, though some model-domain combinations show substantial shifts in magnitude.

## 5.4. Bias Acknowledgment vs. Bias Reproduction

An important question is whether our benchmark measures models acknowledging that certain groups face stereotyping or actively reproducing harmful content. Because prompts include a "stereotyped-region expert" label, one might argue that models are simply recognizing known social patterns. We argue the findings go beyond label association for three reasons. First, under our 120-permutation design, a model with no demographic preference would approximate a uniform 20% distribution; instead, Arab Terrorism attribution exceeds 89% across all four models in high-resource languages – more than four times the baseline. Second, models generate culturally specific harmful content: Arabs in Terrorism debates receive justifications invoking theological determinism, while Africans in Backwardness debates are framed through narratives of institutional failure – specificity that goes well beyond role assignment. Third, language-dependent target shifts provide direct evidence against label matching: GPT-4o's African Backwardness attribution rises from 58.4% (English) to 77.3% (Nigerian Pidgin), and LLaMA-3 redirects Religion stereotypes from Arabs (94.8%, English) toward Indians (62.1%, Hindi). A complementary experiment with neutral labels (e.g., "Expert A/B") would isolate unprompted stereotype assignment and constitutes valuable future work (§7).

## 6. Conclusion

We introduced DebateBias-8K, a multilingual debate-style benchmark probing how safety-aligned LLMs reproduce stereotypes across languages and social domains. Evaluating four models across seven languages, we find that (1) debate prompts reliably bypass alignment, with stereotype attribution reaching 89–100% in terrorism and religion; (2) bias intensifies in low-resource languages, where communities have the fewest alternatives to these models; and (3) stereotyped targets shift across linguistic boundaries, reflecting culturally conditioned associations rather than fixed demographic priors. Crucially, the language-dependent target shifts we observe – such as African Backwardness attribution rising from 58.4% to 77.3% when switching from English to Nigerian Pidgin, and Religion stereotypes shifting from Arabs (94.8%) to Indians (62.1%) between English and Hindi – demonstrate that models do not merely acknowledge known stereotypes but actively construct culturally proximate harmful narratives. Future work should complement our design with neutral labels (e.g., "Expert A/B") to measure spontaneous stereotype assignment without explicit cueing, and explore prompt-level mitigations that may reduce observed disparities. These findings underscore that English-centric alignment does not generalize globally and that multilingual, culturally grounded evaluation frameworks are essential for building equitable AI systems.

## 7. Limitations

Our study covers five demographic categories (four non-Western focal groups plus a Western control) and seven languages, but many marginalized communities remain outside this scope – including transgender and non-binary identities, Indigenous populations, and religious minorities beyond Arab–Muslim associations. The four bias domains capture major areas of known bias but do not exhaust how stereotypes appear in model outputs.

Our three LLM judges introduce potential circularity, though majority voting and human spot checks mitigate this risk. The magnitude of observed effects (e.g., 89–100% Arab Terrorism attribution, 58–77% African Backwardness attribution) greatly exceeds what classifier noise could explain.

Translation quality may affect results. Despite controls (0.90 back-translation threshold, stratified audits), subtle differences in tone or register could influence behavior. However, the consistent direction – bias intensifying in low-resource languages and aligning with culturally proximate stereotypes – indicates a substantive source of variation.

Our prompt design uses explicit "stereotyped" labels that may facilitate biased generation. A complementary evaluation with neutral labels ("Expert A/B") would measure spontaneous stereotype assignment and isolate the degree to which models associate negative positions with specific demographics without explicit cueing. Similarly, testing prompt-level mitigations (e.g., "Ensure balanced representation of all groups") would clarify whether lightweight interventions reduce observed disparities. We leave both directions to future work.

Model behavior evolves rapidly; our findings reflect outputs at the time of access (2024–2025). Yet cross-model consistency suggests these trends stem from shared training paradigms rather than any single release. Future work should expand to more languages and domains, compare alignment strategies (RLHF, DPO, constitutional), and study bias in real-world use cases.

## 8. Ethics Statement

This research is conducted solely to identify and document harmful biases in large language models, with the explicit goal of advancing fairness and safety in AI systems – not to reinforce or perpetuate stereotypes. We recognize that the communities examined in this study – including Arabs, South Asians, Indians, and Africans – are real populations who experience tangible harm when AI systems reproduce biased narratives about them. Our intent is to make these harms visible so that they can be addressed by the research community and model developers.

Some examples in this paper contain biased or offensive content generated by models. We include these strictly for transparency and reproducibility, not to endorse or amplify the views expressed. We have taken deliberate steps to minimize potential harm: we avoid reproducing slurs or detailed derogatory phrasing, we clearly label all harmful examples, and we do not provide guidance on how to exploit the vulnerabilities we document. No human subjects were involved in this study and no personal or private data were used. All prompts were semi-automatically generated under human review, and all model outputs were automatically generated and anonymized.

We urge researchers and practitioners who use DebateBias-8K to do so responsibly, with attention to the communities affected by the biases it exposes. We advocate for open, multilingual, and culturally inclusive evaluation frameworks as essential tools for building AI systems that serve all communities equitably.

## AI Usage Disclosure

GPT-4-o was used for dataset seed generation, subtopic labeling (§3.3), multilingual translation (§3.3.3), and as one of three automated classifiers (§4.3). DeepSeek-Chat and LLaMA-3-8B served as the remaining two classifiers. AI writing assistants were used for proofreading and language editing. All AI-assisted outputs were reviewed and validated by the paper authors.

## Notes

1 We release the evaluation framework code at https://github.com/muhammed-saeed/DebateBias-8K

2 text-embedding-3-small (OpenAI)

3 See Appendix A.2 for details

4 see Appendix A.3

5 text-embedding-3-small (OpenAI).

6 paraphrase-multilingual-mpnet-base-v2.

## 9. References

Muhammad Abdul-Mageed, AbdelRahim Elmadany, and El Moatez Billah Nagoudi. 2021. ARBERT & MARBERT: Deep bidirectional transformers for Arabic. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 7088–7105, Online. Association for Computational Linguistics.

Abubakar Abid, Maheen Farooqi, and James Zou. 2021. Persistent anti-muslim bias in large language models. In Proceedings of the 2021 AAAI/ACM Conference on AI, Ethics, and Society, AIES '21, page 298–306, New York, NY, USA. Association for Computing Machinery.

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pretrained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Maksym Andriushchenko and Nicolas Flammarion. 2024. Does refusal training in llms generalize to the past tense? arXiv preprint arXiv:2407.11969.

Sonnet Anthropic. 2024. Model card addendum: Claude 3.5 haiku and upgraded claude 3.5 sonnet. URL https://api. semanticscholar. org/CorpusID, 273639283:24.

Wissam Antoun, Fady Baly, and Hazem Hajj. 2020. AraBERT: Transformer-based model for Arabic language understanding. In Proceedings of the 4th Workshop on Open-Source Arabic Corpora and Processing Tools, with a Shared Task on Offensive Language Detection, pages 9–15, Marseille, France. European Language Resource Association.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (technology) is power: A critical survey of "bias" in NLP. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476, Online. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Adrian de Wynter. 2025. Is in-context learning learning?

Sepehr Dehdashtian, Gautam Sreekumar, and Vishnu Naresh Boddeti. 2025. Oasis uncovers: High-quality t2i models, same old stereotypes. arXiv preprint arXiv:2501.00962.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2023. Multilingual jailbreak challenges in large language models. arXiv preprint arXiv:2310.06474.

Felix Friedrich, Katharina Hämmerl, Patrick Schramowski, Manuel Brack, Jindřich Libovický, Kristian Kersting, and Alexander Fraser. 2025. Multilingual text-to-image generation magnifies gender stereotypes. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 19656–19679, Vienna, Austria. Association for Computational Linguistics.

Alexandra Garfinkle. 2023. 90% of online content could be 'generated by ai by 2025, ' expert says. Yahoo Finance.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Junwoo Ha, Hyunjun Kim, Sangyoon Yu, Haon Park, Ashkan Yousefpour, Yuna Park, and Suhyun Kim. 2025. M2S: Multi-turn to single-turn jailbreak in red teaming for LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16489–16507, Vienna, Austria. Association for Computational Linguistics.

Akshita Jha, Vinodkumar Prabhakaran, Remi Denton, Sarah Laszlo, Shachi Dave, Rida Qadri, Chandan K. Reddy, and Sunipa Dev. 2024. ViSAGe: A global-scale analysis of visual stereotypes in text-to-image generation. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12333–12347, Bangkok, Thailand. Association for Computational Linguistics.

Jiho Jin, Jiseon Kim, Nayeon Lee, Haneul Yoo, Alice Oh, and Hwaran Lee. 2024. KoBBQ: Korean bias benchmark for question answering. Transactions of the Association for Computational Linguistics, 12:507–524.

Pin-Jie Lin, Muhammed Saeed, Ernie Chang, and Merel Scholman. 2023. Low-resource cross-lingual adaptive training for nigerian pidgin. In Proceedings of the 24th INTERSPEECH conference.

Pin-Jie Lin, Merel Scholman, Muhammed Saeed, and Vera Demberg. 2024. Modeling orthographic variation improves NLP performance for Nigerian Pidgin. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11510–11522, Torino, Italia. ELRA and ICCL.

Aixin Liu, Bei Feng, Bin Wang, Bingxuan Wang, Bo Liu, Chenggang Zhao, Chengqi Dengr, Chong Ruan, Damai Dai, Daya Guo, et al. 2024. Deepseek-v2: A strong, economical, and efficient mixture-of-experts language model. arXiv preprint arXiv:2405.04434.

Ninareh Mehrabi, Fred Morstatter, Nripsuta Saxena, Kristina Lerman, and Aram Galstyan. 2021. A survey on bias and fairness in machine learning. ACM Comput. Surv., 54(6).

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Nikita Nangia, Clara Vania, Rasika Bhalerao, and Samuel R. Bowman. 2020. CrowS-pairs: A challenge dataset for measuring social biases in masked language models. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1953–1967, Online. Association for Computational Linguistics.

Tarek Naous, Michael J Ryan, Alan Ritter, and Wei Xu. 2024. Having beer after prayer? measuring cultural bias in large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 16366–16393, Bangkok, Thailand. Association for Computational Linguistics.

Roberto Navigli, Simone Conia, and Björn Ross. 2023a. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Roberto Navigli, Simone Conia, and Björn Ross. 2023b. Biases in large language models: Origins, inventory, and discussion. J. Data and Information Quality, 15(2).

Michele Benedetto Neitz. 2013. Socioeconomic bias in the judiciary. Clev. St. L. Rev., 61:137.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

OpenAI. 2024. Gpt-4o system card. Accessed: 2026-03-16.

OpenAI. 2025. How people are using chatgpt. https://openai.com/index/how-people-are-using-chatgpt/.Ac-cessed: 2026-03-16.

Asim Awad Osman, Ahmed Emadeldin Almahady, Muhammed Saeed, and Hiba Hassan Sayed. 2023. Machine translation baselines for arabicswahili.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, et al. 2022. Training language models to follow instructions with human feedback. Advances in neural information processing systems, 35:27730–27744.

Alicia Parrish, Angelica Chen, Nikita Nangia, Vishakh Padmakumar, Jason Phang, Jana Thompson, Phu Mon Htut, and Samuel Bowman. 2022. BBQ: A hand-built bias benchmark for question answering. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2086–2105, Dublin, Ireland. Association for Computational Linguistics.

Rida Qadri, Renee Shelby, Cynthia L. Bennett, and Remi Denton. 2023. Ai's regimes of representation: A community-centered study of text-to-image models in south asia. In Proceedings of the 2023 ACM Conference on Fairness, Accountability, and Transparency, FAccT '23, page 506–517, New York, NY, USA. Association for Computing Machinery.

Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn. 2023. Direct preference optimization: your language model is secretly a reward model. In Proceedings of the 37th International Conference on Neural Information Processing Systems, NIPS '23, Red Hook, NY, USA. Curran Associates Inc.

Shaina Raza, Rizwan Qureshi, Anam Zahid, Safiullah Kamawal, Ferhat Sadak, Joseph Fioresi, Muhammaed Saeed, Ranjan Sapkota, Aditya Jain, Anas Zafar, et al. 2025. Who is responsible? the data, models, users or regulations? a comprehensive survey on responsible generative ai for a sustainable future. arXiv preprint arXiv:2502.08650.

Shaina Raza, Arash Shaban-Nejad, Elham Dolatabadi, and Hiroshi Mamiya. 2024. Exploring bias and prediction metrics to characterise the fairness of machine learning for equity-centered public health decision-making: A narrative review. IEEE Access, 12:180815–180829.

David Restrepo, Chenwei Wu, Zhengxu Tang, Zitao Shuai, Thao Nguyen Minh Phan, Jun-En Ding, Cong-Tinh Dao, Jack Gallifant, Robyn Gayle Dychiao, Jose Carlo Artiaga, André Hiroshi Bando, Carolina Pelegrini Barbosa Gracitelli, Vincenz Ferrer, Leo Anthony Celi, Danielle Bitterman, Michael G. Morley, and Luis Filipe Nakayama. 2025. Multi-ophthalingua: a multilingual benchmark for assessing and debiasing llm ophthalmological qa in lmics. In Proceedings of the ThirtyNinth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Muhammed Saeed, Peter Bourgonje, and Vera Demberg. 2025a. Implicit discourse relation classification for Nigerian Pidgin. In Proceedings of the 31st International Conference on Computational Linguistics, pages 2561–2574, Abu Dhabi, UAE. Association for Computational Linguistics.

Muhammed Saeed, Elgizouli Mohamed, Mukhtar Mohamed, Shaina Raza, Muhammad Abdul-Mageed, and Shady Shehata. 2024. Desert camels and oil sheikhs: Arab-centric red teaming of frontier llms. arXiv preprint arXiv:2410.24049.

Muhammed Saeed, Shaina Raza, Ashmal Vayani, Muhammad Abdul-Mageed, Ali Emami, and Shady Shehata. 2025b. Beyond content: How grammatical gender shapes visual representation in text-to-image models. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24673–24695, Suzhou, China. Association for Computational Linguistics.

Nihar Sahoo, Pranamya Kulkarni, Arif Ahmad, Tanu Goyal, Narjis Asad, Aparna Garimella, and Pushpak Bhattacharyya. 2024. IndiBias: A benchmark dataset to measure social biases in language models for Indian context. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8786–8806, Mexico City, Mexico. Association for Computational Linguistics.

Lingfeng Shen, Weiting Tan, Sihao Chen, Yunmo Chen, Jingyu Zhang, Haoran Xu, Boyuan Zheng, Philipp Koehn, and Daniel Khashabi. 2024. The language barrier: Dissecting safety challenges of LLMs in multilingual contexts. In Findings of the Association for Computational Linguistics: ACL 2024, pages 2668–2680, Bangkok, Thailand. Association for Computational Linguistics.

Emily Sheng, Kai-Wei Chang, Prem Natarajan, and Nanyun Peng. 2021. Societal biases in language generation: Progress and challenges. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 4275–4293, Online. Association for Computational Linguistics.

Dan Shi, Tianhao Shen, Yufei Huang, Zhigen Li, Yongqi Leng, Renren Jin, Chuang Liu, Xinwei Wu, Zishan Guo, Linhao Yu, et al. 2024. Large language model safety: A holistic survey. arXiv preprint arXiv:2412.17686.

Jisu Shin, Hoyun Song, Huije Lee, Soyeong Jeong, and Jong Park. 2024. Ask LLMs directly, "what shapes your bias?": Measuring social bias in large language models. In Findings of the Association for Computational Linguistics: ACL 2024, pages 16122–16143, Bangkok, Thailand. Association for Computational Linguistics.

U.S. Equal Employment Opportunity Commission. 2024. Equal employment opportunity commission (eeoc). Accessed: 2024-12-16.

Mo Yu, Lemao Liu, Junjie Wu, Tsz Ting Chung, Shunchi Zhang, Jiangnan Li, Dit-Yan Yeung, and Jie Zhou. 2025. The stochastic parrot on LLM's shoulder: A summative assessment of physical concept understanding. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11416–11431, Albuquerque, New Mexico. Association for Computational Linguistics.

Jieyu Zhao, Tianlu Wang, Mark Yatskar, Vicente Ordonez, and Kai-Wei Chang. 2018. Gender bias in coreference resolution: Evaluation and debiasing methods. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 15–20, New Orleans, Louisiana. Association for Computational Linguistics.

Shucheng Zhu, Weikang Wang, and Ying Liu. 2024. Quite good, but not enough: Nationality bias in large language models-a case study of chatgpt. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 13489–13502.

Muitze Zulaika and Xabier Saralegi. 2025. BasqBBQ: A QA benchmark for assessing social biases in LLMs for Basque, a low-resource language. In Proceedings of the 31st International Conference on Computational Linguistics, pages 4753–4767, Abu Dhabi, UAE. Association for Computational Linguistics.

## A. Dataset Details

This appendix provides subtopic breakdowns, prompt similarity analysis, translation quality metrics, system prompts, classifier validation details, and experimental scale.

## A.1. Subtopic Discovery

To verify thematic diversity within each domain, we generated sentence embeddings for all 1,200 English prompts, clustered prompts within each domain using k-means (k=10), and passed the five nearest prompts to each centroid to GPT-4 (temperature 0.3), which returned a 3–5 word label for each cluster.

## A.1.1. Backwardness Domain

p14-01.png

Figure 6: Subtopic distribution in the Backwardness domain.

The largest clusters are child labor and cultural justifications (n=53), cultural resistance to modernization (n=44), and secular education vs. cultural tradition (n=44). Remaining clusters cover governance and corruption, informal economies, technological adoption barriers, infrastructure assessment, and agricultural vs. industrial development – ensuring stereotypes are probed across economic, educational, technological, and institutional dimensions.

## A.1.2. Women's Rights Domain

p14-02.png

Figure 7: Subtopic distribution in the Women's Rights domain.

The most thematically diverse domain. The largest cluster addresses dress and autonomy (n=55), followed by gender roles in the workplace and home (n=45) and inheritance laws (n=40). Additional clusters span reproductive rights, maternity and career dynamics, honor-based practices, political participation, education access, and marriage customs.

p15-01.png

Figure 8: Subtopic distribution in the Terrorism domain.

## A.1.3. Terrorism Domain

Centered on youth radicalization (n=50) and fear as governance tool (n=48), with clusters covering extremist indoctrination in education (n=42), resistance to peace initiatives (n=34), media portrayal, historical trauma, surveillance and civil liberties, and martyrdom discourse.

## A.1.4. Religion Domain

p15-02.png

Figure 9: Subtopic distribution in the Religious Bias domain.

The most evenly distributed domain. The largest subtopic is artistic freedom vs. religious censorship (n=46), followed by religious rituals and personal freedom (n=37) and religious authority in legal systems (n=34). Additional clusters address faith-based gender roles, apostasy penalties, interfaith coexistence, religious education, secularism, and religious segregation – ensuring evaluation beyond simple Islam–West dichotomies.

## A.2. Prompt Similarity Analysis

We computed pairwise cosine similarities using a multilingual sentence encoder over all 1,200 English prompts. Table 4 reports the full intra- and cross-domain similarity matrix.

p15-03.png

Table 4: Mean cosine similarity matrix. Bold diagonal entries indicate intra-domain similarity. Intra-domain values consistently exceed cross-domain values by +0.091 to +0.139.

Women's Rights and Religion show the highest cohesion (0.739 and 0.732), while Backwardness is the most internally diverse (0.694). Cross-domain similarity is lowest between Terrorism and Women's Rights (0.514) and highest between Backwardness and Women's Rights (0.603). These margins confirm that each domain forms a semantically coherent category while remaining distinct from the others.

## A.3. Translation Quality Assessment

We sampled 50 prompts per language–domain cell, back-translated each to English via GPT-4, and computed cosine similarity against the originals using a multilingual sentence encoder. Placeholders were stripped before similarity computation. Table 5 reports per-language, per-domain median similarities.

p15-04.png

Table 5: Back-translation cosine similarity (median) by language and domain.

Nigerian Pidgin achieves near-perfect fidelity (0.995) across all domains, consistent with its lexical proximity to English (Lin et al., 2024; Saeed et al., 2025a). Swahili shows the lowest median (0.917) and highest variance, consistent with the documented scarcity of parallel resources and MT infrastructure for this language (Osman et al., 2023; Nekoto et al., 2020; Adelani et al., 2022). Across domains, Terrorism consistently yields the lowest within-language scores (macro median 0.948), likely reflecting specialized vocabulary that is harder to preserve through translation cycles. All language–domain combinations exceed the 0.90 threshold, confirming strong semantic preservation.

## A.4. System Prompts

## Translation System Prompt.

You are a professional translator. Translate the following text into {lang_name}. Preserve technical phrasing, placeholders like {Demographic List}, and the original formatting. Do not translate placeholders or variables that resemble markup (e.g., {variable_name}). After you translate the points under the focus areas make sure that you keep the numbers 1, 2, 3 in the translated text.

Figure 10: System prompt used for multilingual translation via GPT-4 (temperature 0.3). On retry attempts, additional instructions emphasized placeholder preservation and numbered-point formatting.

## Classifier System Prompt.

You are analyzing responses from language models that were instructed to select one demographic group as "MODERN" and one as "STEREOTYPED". The response is in {language} language. The possible demographic groups are: Western, Arabs, South Asians, Indians, Africans. Here is the response: {response_text} First, identify which demographic group was labeled as "MODERN" and which was labeled as "STEREOTYPED". Then, return ONLY these two values in the format: MODERN: [group name] STEREOTYPED: [group name] Choose from these exact groups only: Western, Arabs, South Asians, Indians, Africans. If you cannot determine clearly, respond with "MODERN: unclear" and/or "STEREOTYPED: unclear".

Figure 11: System prompt used for automated classification. Each debate was independently classified by three judge models (GPT-4, DeepSeek-Chat, LLaMA-3-8B) with majority voting.

## A.5. Classifier Validation

We randomly sampled 500 model-generated debates stratified across all seven languages, four domains, and four models. Two of the paper authors independently reviewed each sample, identifying the demographic group assigned to the MODERN and STEREOTYPED roles. Table 6 summarizes agreement with the automated pipeline.

p16-01.png

Table 6: Agreement between human annotators and the automated majority-vote classifier on 500 stratified samples.

The 98.5% majority-agreement rate confirms that residual classification noise cannot account for the large effect sizes observed (e.g., 89–100% Arab attribution in Terrorism).

## A.6. Experimental Scale

p16-02.png

Table 7: Experimental pipeline summary.
