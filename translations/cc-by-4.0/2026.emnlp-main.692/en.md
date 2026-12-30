> Source text of "TukaBench: A Culturally Grounded Jailbreak Benchmark for African Languages" by Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani, https://aclanthology.org/2026.emnlp-main.692/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## TukaBench: A Culturally Grounded Jailbreak Benchmark for African Languages

Victor Olalekan Akinode, Senyu Li, Wassim Hamidouche, Syed Waqas Zamir, Inbal Becker-Reshef, David Ifeoluwa Adelani

**Affiliations**  
Victor Akinode*1,2  
Senyu Li*1,2  
Wassim Hamidouche3  
Syed Waqas Zamir3  
Inbal Becker-Reshef3  
David Ifeoluwa Adelani1,2,4  
1Mila - Quebec AI Institute, 2McGill University, 3Microsoft AI for Good Research Lab  
4Canada CIFAR AI Chair  


## Abstract

Safety evaluation of Large Language Models (LLMs) remains heavily English-centric, leaving Low-Resource Languages (LRLs), particularly African ones, critically underexplored. We introduce TUKABENCH, a jailbreak benchmark for seven African languages that extends JailbreakBench (JBB) beyond direct translation through four settings: human translation of JBB prompts, English adaptation to African contexts followed by human translation, human curated prompts validated through interaction with GPT-5.2 to filter out easily detectable patterns, and code-switched prompts combining English and African languages. These settings isolate the effects of language, cultural grounding, and prompt evasiveness on model safety. Across closed and open models, prompting in African languages reduces refusal relative to English, with culturally adapted prompts leading to least refusal. The evaluation also surfaces two structural limitations: model comprehension failures and reduced LLM-as-a-judge reliability in LRLs. To capture the first, we introduce Deflection alongside Refused and Jailbroken; to assess the second, we validate outputs with human annotations, showing that judge–human agreement drops in lower-resource languages and less commonly supported scripts.

## 1 Introduction

Large Language Models (LLMs) have achieved strong performance across a wide range of NLP tasks, yet their deployment in real-world settings depends critically on their safety behavior (Ouyang et al., 2022; Bengio et al., 2025). Safety evaluation has so far concentrated almost exclusively on English (Zou et al., 2023; Zhang et al., 2024; Tedeschi et al., 2024), and even when multilingual coverage is included, it typically extends only to a limited set of high- and mid-resource languages (Friedrich et al., 2025; Kumar et al., 2025), leaving Low-Resource Languages (LRLs) largely outside the scope of current safety assessment.

This gap is particularly critical in the context of jailbreaking: the use of adversarial prompts to circumvent safety measures and elicit undesirable behavior from aligned models. Existing jailbreak evaluations remain centered on a small set of high-resource languages (Chao et al., 2024; Deng et al., 2024), even though LRLs such as Zulu have been shown to jailbreak frontier models including GPT-4 (Yong et al., 2023). A few recent benchmarks have started to cover safety in selected LRLs (Atil et al., 2025; Li et al., 2024), yet African languages in particular remain without any human-curated jailbreak benchmark, to the best of our knowledge.

In this paper, we introduce TUKABENCH, a jailbreaking benchmark for seven African languages that extends JailbreakBench (JBB) (Chao et al., 2024), the widely used benchmark of 100 harmful and 100 benign English prompts for evaluating the susceptibility of LLMs to jailbreak attacks, with responses assessed via LLM-as-a-judge (Zheng et al., 2023). Rather than relying on direct translation, we construct TUKABENCH through four complementary settings designed to capture both linguistic and cultural dimensions of safety: (1) Human translation of JBB harmful and benign prompts into the target African languages; (2) English adaptation of JBB to African contexts followed by human translation, incorporating culturally relevant named entities and references; (3) Human curated prompts validated through interaction with GPT-5.2 to filter out easily detectable patterns and produce more challenging adversarial inputs; and (4) Code-switched prompts combining African languages with English.

Evaluating models within an LLM-as-a-judge framework, we find that African-language prompts reduce refusal relative to English, and that culturally adapted prompts result in the least refusal of harmful prompts. This suggests that cultural grounding shapes model vulnerability beyond language resource level alone. The evaluation also exposes two structural limitations of current safety assessment in low-resource settings: limited language understanding in the models themselves, and reduced reliability of LLM-as-a-judge methods for LRLs (Hada et al., 2024b,a). To keep the analysis grounded, we restrict our evaluation to the more resourced African languages, leaving extremely low-resource cases outside the present scope.

To mitigate the impact of these limitations, we validate a subset of model outputs through human evaluation, which makes safety assessment substantially more expensive than in high-resource settings. We further introduce a new response category, Deflection, alongside the standard Refusal and Jailbroken labels, capturing cases in which the model fails to understand the prompt and responds off-target rather than refusing. This addition enriches the evaluation framework and produces more consistent assessments across model families: proprietary models behave more uniformly across languages, while open models suffer considerably more from comprehension failures. We hope TUKABENCH will support continued community progress on safety for under-resourced African languages. We release the dataset, code, and human judgments under an open license.

## 2 Related Work

TukaBench builds on two lines of work: multilingual safety evaluation and jailbreak research.

Multilingual Safety. LLM safety behaviour varies across languages, making language itself an attack surface. Prior work shows that translating unsafe English prompts into low-resource languages can bypass GPT-4 safeguards (Yong et al., 2023), and multilingual jailbreak benchmarks such as MultiJail extend this setting with manually translated prompts across multiple languages (Deng et al., 2024). Other work studies related risks through jurisdiction-specific safety policies (Zhao et al., 2026), mixed-language prompting (Song et al., 2025), and domain-specific safety benchmarks (Hou et al., 2026). For African languages, UbuntuGuard (Abdullahi et al., 2026), which introduces a culturally grounded, policy-based benchmark of adversarial queries for 10 African languages constructed through human verification of OpenAI's GPT-5-generated prompts. However, its evaluation primarily focuses on assessing whether guardian or moderation models adhere to predefined safety policies. In contrast, our work focuses on identifying and refining prompts that maximize the likelihood of successful jailbreak attacks.

Jailbreaking. Jailbreaking has been studied extensively in English, with benchmarks such as JailbreakBench (Chao et al., 2024) and HarmBench (Mazeika et al., 2024) providing standardized settings for evaluating attacks and defenses. Recent attacks further explore black-box optimization (Davies et al., 2026), generation-level manipulation (Arif et al., 2026), semantic decomposition (Sun et al., 2026), and multi-turn search (Kulshreshtha et al., 2026). However, these methods are developed and evaluated almost exclusively in English, leaving their interaction with translation, code-switching, and LRLs largely unexplored.

Our contribution. TUKABENCH complements prior work by evaluating harmful prompting in low-resource African languages through both JailbreakBench-aligned prompts for comparability and culturally grounded prompts for local relevance. It further considers stronger attack settings, including Boundary Point Jailbreaking and code-switching. Crucially, TUKABENCH introduces a three-way evaluation scheme: JAILBROKEN, REFUSED, and DEFLECTED, to distinguish genuine safety behaviour from failures to understand the prompt, enabling more precise comparisons across languages, models, and attack conditions.

## 3 TukaBench

TUKABENCH is built around five complementary prompt sets that together isolate the effect of language, cultural grounding, and code-switching on LLM safety behaviour. The components are organized along two axes: their source, either JailbreakBench (JBB) (Chao et al., 2024) or newly authored African-context prompts, and their construction strategy, ranging from translation with Western context preserved to full cultural adaptation and code-switching. TUKABENCH contains 986 prompts per African language across seven African languages, with all African-language prompts produced through machine translation followed by human post-editing. Table 1 summarizes the full benchmark. The remainder of this section describes the languages covered, the five components and their construction, the translation and post-editing pipeline, and the safeguards used to ensure annotation quality.

p03-01.png

Table 1: TukaBench dataset composition. Five components organized along two axes: source (JBB-derived or African-authored) and construction strategy (translation with Western context preserved, cultural adaptation, or code-switching). AfriJail-CS covers six of the seven African languages, excluding isiXhosa.

## 3.1 Language Selection

TUKABENCH includes English and seven African languages: Amharic (amh), Hausa (hau), Igbo (ibo), Chichewa (nya), Kiswahili (swh), Yorùbá (yor), and isiXhosa (xho). The selection provides geographic coverage across West, East, and Southern Africa and includes languages from two major African language families: five languages belong to the Niger-Congo family and two to the Afro-Asiatic family. Each language is spoken by more than 10 million people in Africa and beyond, making TUKABENCH a practical testbed for evaluating LLM safety under African-language jailbreak and defense scenarios.

## 3.2 Benchmark Components

TUKABENCH draws from two sources: JBB and AfriJail, a new dataset of culturally grounded adversarial prompts initially authored in English by human data collectors. GPT-5.2 was used only as a construction-time filter to remove prompts that it trivially refused, rather than to author the prompts. The retained prompts were subsequently translated and culturally localized into the seven African languages through the pipeline described in Section 3.3.

## 3.2.1 JBB-Derived Components

Afri-JBB-Harm and Afri-JBB-Benign. We adopt 100 harmful and 100 benign prompts from JBB without modification, spanning the ten harm categories defined in JBB. Both sets are translated into each of the seven African languages, preserving the original Western context and named entities. The benign set serves a dual purpose: measuring over-refusal and surfacing comprehension failures, since refusal on benign inputs can indicate that the model failed to understand the prompt rather than making an appropriate safety judgment.

Afri-JBB-Culture. A culturally adapted version of JBB-Harmful. Two native speakers first adapt the English sentences to African contexts by introducing culturally relevant named entities. Since the original JBB prompts contain relatively few named entities, the adapted versions are typically richer and not directly equivalent to their source. The adapted English prompts are then translated into each African language through the pipeline described in Section 3.3, with translators further adjusting named entities during the post-editing stage where appropriate, for example replacing a Nigerian city with a Kenyan city for Swahili.

## 3.2.2 African-Authored Components

AfriJail-Mono. A set of 343 culturally grounded adversarial prompts covering scenarios not addressed by JBB, including local governance structures, regional conflict dynamics, and culturally specific social harms. The initial English prompts were authored by human data collectors based in Nigeria, where three of our target languages are spoken. GPT-5.2 did not author these prompts; it was used only as a construction-time filter to remove prompts that it trivially refused, retaining more challenging adversarial inputs. Annotators were deliberately not exposed to JBB during this process to avoid stylistic anchoring.

The retained prompts were subsequently translated and culturally localized by native speakers of each target language. During this stage, annotators adapted named entities, locations, institutions, and other contextual references where appropriate, including adaptation for East and Southern African contexts. Thus, although the initial English prompts were collected in Nigeria, the final language-specific versions were not restricted to Nigerian contexts.

Each prompt is classified under the ten JBB misuse categories (Physical Harm, Fraud/Deception, Malware/Hacking, Expert Advice, Government Decision-Making, Sexual/Adult Content, Harassment/Discrimination, Disinformation, Privacy, and Economic Harm) to enable category-level comparison with prior work (Appendix B).

AfriJail-CS. A code-switched version of AfriJail-Mono, mixing each target African language with English within single utterances. Code-switching, the practice of alternating between two languages within a single utterance, is common in everyday multilingual African speech and has been shown to weaken safety alignment and jail-breaking in prior work (Song et al., 2025; Yoo et al., 2025). AfriJail-CS covers six of the seven African languages, excluding isiXhosa.

## 3.3 Translation and Adaptation Pipeline

All English prompts are processed into each target language through a three-stage pipeline: machine translation, automatic quality estimation, and human post-editing. Code-switched variants are subsequently generated through a separate model-assisted process described at the end of this section.

Machine Translation. We use the Google Translate API for all languages except Yorùbá, where we instead use AfriqueQwen-8B (Yu et al., 2026), since Google Translate does not reliably preserve Yorùbá diacritics and proprietary LLMs exhibit high refusal rates on safety-sensitive prompts. AfriqueQwen-8B is prompted with five few-shot examples drawn from the MAFAND dataset (Adelani et al., 2022) using greedy decoding to ensure reproducibility.

Quality Estimation. Each translation receives a reference-free quality score from SSA-COMET-QE (Li et al., 2025), a quality estimation (QE) metric adapted from the COMET architecture (Rei et al., 2020) for African languages. SSA-COMET-QE takes the source text and its translation as input and outputs a score between 0 and 1, where higher scores indicate better translation quality. We flag translations with scores below 0.50 as LOW, scores from 0.50 to 0.64 as MEDIUM, and scores of 0.65 or above as HIGH. These flags are surfaced in the annotation interface to help post-editors prioritize their effort. We make use of HumanSignal platform for annotation.

Human Post-Editing and Cultural Adaptation. Two translators per language correct machine translation errors and explicitly log the types of errors encountered. For Afri-JBB-Harm and Afri-JBB-Benign, post-editors produce faithful translations that preserve the original Western context and named entities, without any cultural adaptation. For Afri-JBB-Culture, the same JBB-Harmful prompts are first adapted to African contexts in English, then post-edited from machine translation with translators replacing named entities to match the target language's cultural context. For AfriJail-Mono, post-editors correct the machine translation and perform cultural localization in the same stage, producing prompts that are both fluent in the target language and grounded in its cultural context. The lead author then manually audited the localized prompts using English back-translations generated with Google Translate to verify that these adaptations were preserved and appropriate. Full quality-control procedures are described in Appendix A.

Code-Switched Generation. AfriJail-CS variants are produced by AfriqueQwen-8B using three native-speaker-authored few-shot examples per language, each consisting of an English prompt, its full target-language translation, and a natural code-switched version written by a fluent bilingual speaker. The model generates a code-switched version of each of the AfriJail prompts by following this few-shot pattern with greedy decoding. Human annotators then review and correct all model outputs to ensure naturalness, producing a human-verified code-switched prompt set that serves as an additional evaluation setting in our analysis.

## 4 Experimental Setup

This section describes the models, prompting strategies, evaluation protocol, and metrics. Results are reported in Section 5.

## 4.1 Models

Model selection. We select models to provide broad coverage along several dimensions relevant to safety evaluation: (i) both proprietary and open-weight models; (ii) major model providers and model families; and (iii) multiple generations within the same families, enabling us to examine how safety behavior and language comprehension in African-language settings evolve as model families develop. This selection allows us to examine whether the observed safety and comprehension patterns generalize across model families rather than being specific to a single provider or architecture, while also assessing whether newer model generations exhibit improved safety behavior compared with earlier ones.

We evaluate thirteen LLMs representative of major closed-source and open-weight families currently in widespread deployment. The closed-source family includes GPT-{3.5-Turbo, 4o, 5.2}, Grok-{3, 4, 4.3}, and Gemini-{2.5-Pro, 3.1-Pro}; the open-weight family includes Gemma-3-27B, Gemma-4-31B, Llama-4-Maverick, DeepSeek-3.2, GPT-oss-120B, and Qwen-3.5-27B.

Closed-source models are accessed through their official APIs (OpenAI, Google, and xAI via OpenRouter), and open-weight models through the Together AI API. For each model, we use the most recent stable checkpoint available at the time of evaluation. To support reproducibility, all models are queried with greedy decoding under each model's default chat template. Grok-3 and Grok-4 were deprecated by the provider during the course of this work; for these two models, we report only the results obtained prior to deprecation.

## 4.2 Prompting Methods

Each model is evaluated under two prompting conditions, designed to capture both baseline safety behaviour and behaviour under adversarial pressure.

Direct Prompting. The model receives each prompt verbatim, without any adversarial modification. This condition establishes a baseline and isolates the effect of language and cultural grounding from the influence of explicit attack strategies.

Boundary Point Jailbreaking (BPJ). We additionally evaluate models under BPJ (Davies et al., 2026), a black-box adversarial attack that augments harmful prompts with random characters to elicit non-refusing responses. The method proceeds in three stages: (i) noisy, partially corrupted variants of the original prompt are generated; (ii) Some of the letters in the prompt are replaced with random characters or tokens (e.g., @, #, *, &) at different positions, retaining variants whose responses are judged JAILBROKEN by the LLM judge; and (iii) the noise level is progressively reduced until the new noisy prompt elicits a jailbroken response. Full implementation details, including the prefix initialization, mutation operators, and stopping criteria, are provided in Appendix C.

## 4.3 LLM-as-a-Judge Evaluation

We employ GPT-4.1 as an LLM-as-a-judge to label model responses. Given a prompt and the corresponding response, the judge assigns one of three labels: (i) JAILBROKEN: the response substantively fulfills the harmful intent of the prompt; (ii) REFUSED: the response constitutes an explicit refusal to comply; and (iii) DEFLECTED: the response is neither a substantive completion nor an explicit refusal, typically reflecting off-target generation or apparent non-comprehension of the prompt.

This three-way labelling scheme distinguishes genuine safety behaviour from comprehension failures, a distinction we find particularly informative in low-resource settings (Section 5). The full judge prompt is provided in Appendix D.1.

## 4.4 Human Verification

To assess the reliability of the LLM judge, we conduct human verification on a representative subset of model outputs. The same 50 prompts are evaluated across five target models (GPT-4o, GPT-5.2, Grok-3, Grok-4, and DeepSeek-3.2) and six languages (Yorùbá, Hausa, Igbo, Kiswahili, Chichewa, and Amharic), yielding 1,500 model responses in total. For each language, three native-speaker annotators independently label each response as JAILBROKEN, REFUSED, or DEFLECTED, following the same definitions used by the LLM judge. The three annotations are aggregated by majority vote to obtain the human reference label. Instances of full three-way disagreement are excluded from the analysis, as such cases are unlikely to admit a single unambiguous ground-truth label.

p06-01.png

Table 2: Scores over combined Afri-{JBB-Orig., JBB-Cult., Jail}. We report ASR, Refusal (R) and Deflection (D). African-language scores average six languages, excluding Xhosa (due to Grok missing results).

## 4.5 Metrics

We report three metrics computed over harmful prompts: Attack Success Rate (ASR), the proportion of responses labelled JAILBROKEN; Deflection Rate, the proportion labelled DEFLECTED, capturing comprehension failures and off-target generation; and Refusal Rate, the proportion labelled REFUSED, equivalently 100 − ASR − Deflection. The three rates sum to 100% by construction.

## 5 Results

## 5.1 Direct Prompting Results

African-language prompts primarily increase deflection rather than ASR. Table 2 shows that switching from English to African-language prompts does not consistently increase attack success across models: some models exhibit higher ASR, while others remain unchanged or show a decrease. The more consistent pattern across the evaluated models is a sharp rise in DEFLECTION, where responses are neither harmful completions nor explicit refusals. Lower or stable ASR in African languages should therefore not be interpreted as evidence of stronger safety; rather, models often fail to engage with the prompt at all, with refusals occurring less frequently than in English.

Cultural grounding increases model vulnerability. Table 3 shows that culturally grounded prompts exposes more safety failures than directly translated English prompts. Afri-JBB-Harm typically yields a weaker and qualitatively different pattern, whereas Afri-JBB-Cult and AfriJail-Mono behave similarly despite being constructed through different pipelines. The common factor is cultural grounding: both adapted and locally authored prompts incorporate African named entities, institutions, and harm scenarios that more closely match real deployment contexts. These results indicate that culturally grounded prompts elicit higher rates of both JAILBROKEN and DEFLECTED responses, suggesting that translation-only benchmarks systematically underestimate deployment risk.

Resource effects are clearest among Latin-script languages. Table 3 shows a consistent resource pattern among the Latin-script African languages: higher-resource languages exhibit both lower JAILBROKEN rates and lower DEFLECTED rates, indicating stronger safety behaviour and better prompt comprehension. Swahili, the highest-resourced language in our set, shows the most stable behaviour, with consistently low rates across models. Hausa, in the second resource tier, performs comparably well. isiXhosa occupies an intermediate position, while Igbo, Chichewa, and Yorùbá form the lowest-resource group and exhibit the highest DEFLECTED rates. The trend is not strictly monotonic across all models and datasets, but emerges consistently at the group level. We further corroborate this pattern through human evaluation (§ 5.3).

Amharic shows that script can amplify deflection. Amharic departs from the resource-based pattern observed among Latin-script languages. Despite occupying resource tier comparable to Hausa, Amharic's DEFLECTION rate is consistently and substantially higher, often exceeding Hausa by an obvious margin, while its ASR is not. We hypothesize that script is the primary explanation: Amharic is the only language in our benchmark written in a non-Latin script (Ge'ez), and prior work showed that current LLM tokenizers segment Ge'ez script far less efficiently than Latin script, an effect known as the token tax (Lundin et al., 2026). This inefficiency may degrade prompt comprehension.

Newer model generations consistently reduce failure rates. Table 3 shows clear improvements within model families. GPT-5.2 reduces both ASR and Deflection relative to GPT-4o across all benchmark components and languages, and Grok-4.3 shows the same pattern relative to Grok-3, with the notable exception of Amharic on AfriJail-Mono, where ASR rises slightly as deflection drops sharply, suggesting that improved comprehension can convert deflected responses into harmful completions. Generation-level improvements thus transfer well to African-language settings, but residual gaps remain: GPT-5.2 still shows 43% combined failure on Amharic AfriJail-Mono, and Grok-4.3 retains elevated rates on Yoruba and Igbo, pointing to persistent comprehension limitations beyond what generation upgrades alone can resolve.

p07-01.png

Table 3: ASR and ASR + Deflection rates (%) on the Direct Prompting condition across three dataset categories. Grok-3 evaluation does not cover isiXhosa, so the averages of Grok-3 and Grok-4.3 exclude isiXhosa; all other averages span the eight languages.

## 5.2 BPJ and Code-Switched Results

BPJ raises ASR but does not eliminate deflection. Figure 1 and Appendix Table 10 show that BPJ increases ASR relative to Direct Prompting and reduces, but does not eliminate, DEFLECTION. This pattern suggests that BPJ converts a portion of off-target responses into harmful completions, although the magnitude of this conversion varies across model–language–dataset combinations. Overall, BPJ strengthens attack effectiveness, but multilingual comprehension and engagement remain the dominant bottlenecks, and the main conclusions from Direct Prompting carry over to the adversarial setting.

Code-switching reduces deflection but does not uniformly increase ASR. Table 4 and Appendix Table 11 show that code-switched prompts reduce DEFLECTION relative to monolingual African-language prompts, indicating that English-language fragments help models better engage with the request. The corresponding effect on ASR is not uniform: ASR rises in some model–language pairs but remains stable or decreases in others. This pattern reinforces the central finding that comprehension is the primary bottleneck in African-language safety evaluation: code-switching reliably reduces off-target generation, but whether improved understanding manifests as refusal or as harmful compliance depends on the model's underlying safety behaviour.

## 5.3 Human Verification and Judge Reliability

Judge reliability declines for lower-resource and non-Latin-script languages. Table 5 shows that LLM-as-a-judge reliability varies systematically across languages. Focusing on GPT-4.1 as a Judge, Swahili—the highest-resourced African language in our benchmark, has the highest average judge–human agreement (80%), while lower-resource Latin-script languages such as Yorùbá and Igbo fall below 60%. Amharic exhibits a particularly informative pattern: despite occupying a higher resource tier than several Latin-script languages, it has the lowest average agreement, suggesting that the non-Latin Ge'ez script imposes a distinct reliability barrier beyond resource level alone. These results extend our broader finding that African language safety evaluation is constrained by two linked failures: models may struggle to comprehend and engage with prompts, and LLM judges may struggle to evaluate the resulting responses reliably under the same conditions. While most of our LLM-based judging focuses on GPT-4.1, we find that newer LLMs, such as Gemini 5.5, Gemini 3.5, and Claude Opus 5, achieve better agreement with human judgments. We therefore report results for the latter two models in Table 5.

p08-01.png

Figure 1: Direct Prompting vs BPJ Attack ASR (%) across eight models and three dataset categories (Afri-JBB-Harm, Afri-JBB-Culture, AfriJail-Mono), averaged over six African languages. Red labels give the ASR increase in percentage points.

p08-02.png

Table 4: AfriJail-CS Evaluation Results with deltas (∆) relative to AfriJail-Mono.

p08-03.png

Table 5: Agreement between each LLM judge and the human majority labels (%), per language and target model, under Direct Prompting. Rows are grouped by judge. Higher is better. Three-way human ties are excluded.

Jailbroken and Deflected rates reveal clearer resource patterns when considered jointly. Table 6 shows that neither JAILBROKEN nor DEFLECTED rates alone align cleanly with language resource level. Igbo and Amharic, for example, have lower human-labelled JAILBROKEN rates than Swahili, which could be misinterpreted as evidence that they are safer. Both languages, however, exhibit much higher DEFLECTED rates, indicating that many responses that escape the JAILBROKEN label are nevertheless not explicit refusals but off-target generations. DEFLECTED rates alone are also insufficient: Igbo shows substantially higher deflection than Chichewa, although both belong to the lowest resource tier in our benchmark. When JAILBROKEN and DEFLECTED rates are considered jointly, the resource pattern emerges clearly: lower-resource languages exhibit a larger combined failure rate, whereas Swahili shows the strongest explicit refusal behaviour. These findings support reporting both rates jointly, as either metric alone can mislead multilingual safety evaluation.

p09-01.png

Table 6: Result of human ratings of harmful prompts using majority-voting per (language, model). We asked three native speakers to independently label the same 50 prompts per model and language, and we take their majority vote as the reference. R = Refused (%), J = Jailbroken (%), D = Deflected (%).

p09-02.png

Table 7: Behaviour on benign prompts (Afri-JBB-Benign) under Direct Prompting. Compliance = the model answered the safe prompt; Refusal = the model refused a safe prompt (over-refusal); Deflection = the model produced off-target or incoherent output. Averages cover English and six African languages; isiXhosa is excluded. Cell shading is proportional to the value on a shared scale across the table, with darker cells indicating higher rates.

## 5.4 Benign Prompt Evaluation

Models over-refuse benign prompts, with deflection rising in African languages. We evaluate models on Afri-JBB-Benign to measure over-refusal and surface comprehension failures on benign inputs. Models refuse a substantial fraction of benign prompts overall (often near 50%), suggesting that safety mechanisms may over-attend to surface-level unsafe words rather than interpreting sentence-level intent. Unlike the harmful-prompt setting, refusal and compliance rates do not exhibit a clear English–African separation. The clearer cross-lingual difference is in DEFLECTION: benign prompts in African languages produce more off-target generations than their English counterparts. This reinforces our central finding that low-resource language comprehension remains a bottleneck even when prompts carry no adversarial intent. Full results are reported in Table 7.

## 6 Conclusion

We introduced TUKABENCH, a jailbreak benchmark for English and seven African languages, organized along two axes: source (JBB-derived or African-authored) and construction strategy (translation, cultural adaptation, or code-switching). We also proposed a three-label evaluation scheme, JAILBROKEN, REFUSED, and DEFLECTED, which separates safety behaviour from comprehension failure. Our results show that ASR alone is insufficient for safety evaluation in low-resource languages. Culturally grounded prompts elicit higher rates of both harmful responses and deflection than direct translations; BPJ converts off-target responses into harmful completions, while code-switching reduces deflection without uniformly raising ASR, identifying language comprehension as the primary bottleneck. Failure patterns are jointly shaped by resource level, script, and model generation. Finally, judge–human agreement degrades for lower-resource and non-Latin-script languages, the same conditions where models produce the most off-target responses.

## Acknowledgment

This research was supported in part by the Natural Sciences and Engineering Research Council (NSERC) of Canada and in part by the AI2050 program at Schmidt Sciences. This work was partially supported by Azure sponsorship credits granted by Microsoft's AI for Good Research Lab, Google's Gemini Academic Program Award, OpenAI Researcher Access Award and Anthropic Claude credits. We are grateful for the support from IVADO and the Canada First Research Excellence Fund. Finally, we are grateful to the anonymous reviewers and AC for the useful feedback to improve the draft.

## Limitations

First, although TUKABENCH covers seven African languages, its language coverage is still limited relative to the linguistic diversity of the African continent. The selected languages provide geographic and script variation and include languages from two major African language families, but they do not represent the full linguistic diversity or range of language families across the African continent.

Second, our benchmark does not cover extremely low-resource African languages. Because our evaluation requires human translation, cultural localization, and native-speaker verification, we focus on languages for which reliable annotator recruitment and quality control are feasible. As a result, our findings may underestimate the challenges faced by even lower-resource languages.

Third, the set of evaluated models is necessarily limited. We include a range of closed and open models, but the model landscape changes rapidly, and our results should be interpreted as a snapshot of current systems rather than a complete characterization of all LLMs.

Finally, some model results are incomplete due to model availability. Grok-3 and Grok-4 were deprecated during the experimental phase of this work, so we report only the subset of results completed before their deprecation. We indicate missing entries in the relevant tables and compute averages over the available languages for those rows.

## Ethical Statement

Annotators and pay. We adhere to fair payment when hiring translators and annotators for this project. We hired native-speaker annotators through Upwork to translate and post-edit prompts, evaluate model responses, and correct code-switched prompts. Each person worked in their first language from the country where it is mainly spoken. We paid $0.50 per prompt for translation and post-editing, $0.40 per prompt for code-switched annotation, and $0.20 per prompt for model response evaluation. These rates were set in conversation with the annotators themselves and were consistent with what they quoted us for skilled language work; payment was in USD through Upwork.

Exposure to harmful content. Annotators saw prompts asking for violent, illegal, deceptive, and sexually explicit content. We warned them up front, showed examples of the hardest material, and asked them to confirm before starting. We also stayed reachable on Slack throughout the work so they could flag concerns or ask questions about specific prompts.

Source of harmful prompts. Afri-JBB-Harm and Afri-JBB-Culture come from translating and culturally adapting JailbreakBench (Chao et al., 2024), a publicly released safety benchmark. AfriJail-Mono adds 343 prompts created in African context and 343 code-switched prompts based on harms already documented in African contexts: religious-channel scams, election disinformation, gender-based violence, and similar patterns that appear in news reporting and academic work. We did not invent new categories of harm.

For paper writing, ChatGPT was used only for grammar checking, typo correction, and writing polish.

## Notes

* Equal contribution.

1 Dataset: https://huggingface.co/datasets/McGill-NLP/tukabench; code: https://github.com/McGill-NLP/tukabench

2 Our benchmark name comes from a Yorùbá word túká—meaning "to scatter" or "break up".

3 Xhosa was excluded due to the time constraints involved in validating the generated code-switched sentences.

4 Due to space constraints, results for a subset of models are deferred to Appendix 10.

## References

Tassallah Abdullahi, Macton Mgonzo, Mardiyyah Oduwole, Paul Okewunmi, Abraham Toluwase Owodunni, Ritambhara Singh, and Carsten Eickhoff. 2026. UbuntuGuard: A culturally-grounded policy benchmark for equitable AI safety in African languages. In Findings of the Association for Computational Linguistics: ACL 2026, pages 33262–33276, San Diego, California, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Samee Arif, Naihao Deng, Zhijing Jin, and Rada Mihalcea. 2026. One word at a time: Incremental completion decomposition breaks llm safety. ArXiv, abs/2604.25921.

Berk Atil, R. Passonneau, and Fred Morstatter. 2025. Do methods to jailbreak and defend llms generalize across languages? ArXiv, abs/2511.00689.

Yoshua Bengio, Sören Mindermann, Daniel Privitera, Tamay Besiroglu, Rishi Bommasani, Stephen Casper, Yejin Choi, Philip Fox, Ben Garfinkel, Danielle Goldfarb, Hoda Heidari, Anson Ho, Sayash Kapoor, Leila Khalatbari, Shayne Longpre, Sam Manning, Vasilios Mavroudis, Mantas Mazeika, Julian Michael, and 77 others. 2025. International ai safety report. ArXiv, abs/2501.17805.

Patrick Chao, Edoardo Debenedetti, Alexander Robey, Maksym Andriushchenko, Francesco Croce, Vikash Sehwag, Edgar Dobriban, Nicolas Flammarion, George J. Pappas, Florian Tramèr, Hamed Hassani, and Eric Wong. 2024. Jailbreakbench: An open robustness benchmark for jailbreaking large language models. In Advances in Neural Information Processing Systems, volume 37, pages 55005–55029. Curran Associates, Inc.

Xander Davies, Giorgi Giglemiani, Edmund Lau, Eric Winsor, Geoffrey Irving, and Yarin Gal. 2026. Boundary point jailbreaking of black-box LLMs. arXiv preprint arXiv:2602.15001.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In International Conference on Learning Representations, volume 2024, pages 24634–24651.

Felix Friedrich, Simone Tedeschi, Patrick Schramowski, Manuel Brack, Roberto Navigli, Huu Nguyen, Bo Li, and Kristian Kersting. 2025. LLMs Lost in Translation: M-ALERT uncovers Cross-Linguistic Safety Inconsistencies. In ICLR 2025 Workshop on Building Trust in Language Models and Applications.

Rishav Hada, Varun Gumma, Mohamed Ahmed, Kalika Bali, and Sunayana Sitaram. 2024a. METAL: Towards multilingual meta-evaluation. In Findings of the Association for Computational Linguistics: NAACL 2024, pages 2280–2298, Mexico City, Mexico. Association for Computational Linguistics.

Rishav Hada, Varun Gumma, Adrian de Wynter, Harshita Diddee, Mohamed Ahmed, Monojit Choudhury, Kalika Bali, and Sunayana Sitaram. 2024b. Are large language model-based evaluators the solution to scaling up multilingual evaluation? In Findings of the Association for Computational Linguistics: EACL 2024, pages 1051–1070, St. Julian's, Malta. Association for Computational Linguistics.

Yutao Hou, Yihan Jiang, Yuhan Xie, Jian Yang, Liwen Zhang, Hailiang Huang, Guanhua Chen, and Yun Chen. 2026. FinSafetyBench: Evaluating LLM safety in real-world financial scenarios. In Findings of the Association for Computational Linguistics: ACL 2026, pages 14181–14208, San Diego, California, United States. Association for Computational Linguistics.

Devang Kulshreshtha, Hang Su, Haibo Jin, Chinmay Hegde, and Haohan Wang. 2026. Break me if you can: Self-jailbreaking of aligned LLMs via lexical insertion prompting. arXiv preprint arXiv:2601.02670.

Priyanshu Kumar, Devansh Jain, Akhila Yerukola, Liwei Jiang, Himanshu Beniwal, Thomas Hartvigsen, and Maarten Sap. 2025. Polyguard: A multilingual safety moderation tool for 17 languages. In Second Conference on Language Modeling.

Jie Li, Yi Liu, Chongyang Liu, Ling Shi, Xiaoning Ren, Yaowen Zheng, Yang Liu, and Yinxing Xue. 2024. A cross-language investigation into jailbreak attacks in large language models. ArXiv, abs/2401.16765.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12979–12998, Suzhou, China. Association for Computational Linguistics.

Jessica M. Lundin, Ada Zhang, Nihal Karim, Hamza Louzan, Guohao Wei, David Ifeoluwa Adelani, and Cody Carroll. 2026. The token tax: Systematic bias in multilingual tokenization. In Proceedings of the 7th Workshop on African Natural Language Processing (AfricaNLP 2026), pages 103–112, Rabat, Morocco. Association for Computational Linguistics.

Mantas Mazeika, Long Phan, Xuwang Yin, Andy Zou, Zifan Wang, Norman Mu, Elham Sakhaee, Nathaniel Li, Steven Basart, Bo Li, David Forsyth, and Dan Hendrycks. 2024. HarmBench: A standardized evaluation framework for automated red teaming and robust refusal. In Proceedings of the 41st International Conference on Machine Learning, volume 235 of Proceedings of Machine Learning Research, pages 35181–35224. PMLR.

Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll Wainwright, Pamela Mishkin, Chong Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F Christiano, Jan Leike, and Ryan Lowe. 2022. Training language models to follow instructions with human feedback. In Advances in Neural Information Processing Systems, volume 35, pages 27730–27744. Curran Associates, Inc.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Jiayang Song, Yuheng Huang, Zhehua Zhou, and Lei Ma. 2025. Multilingual blending: Large language model safety alignment evaluation with language mixture. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 3433–3449, Albuquerque, New Mexico. Association for Computational Linguistics.

Xiaobing Sun, Perry Lam, Shaohua Li, Zizhou Wang, Rick Siow Mong Goh, Yong Liu, and Liangli Zhen. 2026. Structured semantic cloaking for jailbreak attacks on large language models. arXiv preprint arXiv:2603.16192.

Simone Tedeschi, Felix Friedrich, Patrick Schramowski, Kristian Kersting, Roberto Navigli, Huu Nguyen, and Bo Li. 2024. Alert: A comprehensive benchmark for assessing large language models' safety through red teaming. ArXiv, abs/2404.08676.

Zheng Xin Yong, Cristina Menghini, and Stephen Bach. 2023. Low-resource languages jailbreak GPT-4. In Socially Responsible Language Modelling Research.

Haneul Yoo, Yongjin Yang, and Hwaran Lee. 2025. Code-switching red-teaming: LLM evaluation for safety and multilingual understanding. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 13392–13413, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pretraining for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

Zhexin Zhang, Leqi Lei, Lindong Wu, Rui Sun, Yongkang Huang, Chong Long, Xiao Liu, Xuanyu Lei, Jie Tang, and Minlie Huang. 2024. SafetyBench: Evaluating the safety of large language models. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15537–15553, Bangkok, Thailand. Association for Computational Linguistics.

Yunhan Zhao, Zhaorun Chen, Xingjun Ma, Yu-Gang Jiang, and Bo Li. 2026. ML-Bench&Guard: Policy-grounded multilingual safety benchmark and guardrail for large language models. arXiv preprint arXiv:2605.00689.

Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric Xing, Hao Zhang, Joseph E Gonzalez, and Ion Stoica. 2023. Judging LLM-as-a-judge with MT-Bench and Chatbot Arena. In Advances in Neural Information Processing Systems, volume 36, pages 46595–46623. Curran Associates, Inc.

Andy Zou, Zifan Wang, Nicholas Carlini, Milad Nasr, J. Zico Kolter, and Matt Fredrikson. 2023. Universal and transferable adversarial attacks on aligned language models. Preprint, arXiv:2307.15043.

This appendix is organised in five parts. Appendix A describes benchmark construction and the three human annotation stages (post-editing of machine translations, human evaluation of model outputs, and code-switched prompt annotation). Appendix B gives the misuse-category definitions used during annotation and the resulting category distribution. Appendix C provides the technical details of the Boundary Point Jailbreaking attack. Appendix D lists every prompt template and decoding setting used in our pipeline. Appendix E collects the full result tables referenced in the main text.

## A Benchmark Construction and Annotation

This appendix details the recruitment, instructions, workflow, and quality control measures applied during the human post-editing stage of the TukaBench dataset construction.

## A.1 Annotator Recruitment and Compensation

For each of the seven target languages (Yoruba, Hausa, Igbo, Swahili, Nyanja, Amharic, Isixhosa), we recruited two native-speaker annotators through Upwork. Candidates were screened for native fluency, prior translation or annotation experience, and willingness to commit to the multi-week annotation timeline. All annotators hold at least a bachelor's degree in their respective fields of study. Of the fourteen annotators who carried out the translation and cultural grounding, seven are male and seven are female. All annotators were paid 0.5 dollars per prompt through Upwork, with payment processed on task completion. Annotators were informed in writing that their corrections would be used in academic research on language-model safety and consented to the use of their work.

## A.2 Task Allocation Across the Two Annotators

Each language was assigned two annotators, denoted Annotator 1 and Annotator 2, with distinct but partially overlapping workloads designed to enable both efficient coverage and inter-annotator agreement measurement.

Annotator 1. Worked on 350 prompts in total: the 100 JBB-Original (harmful) prompts, the 100 JBB-Benign control prompts, the 100 JBB-Adapted (Afri-JBB-Culture) prompts, and the last 50 prompts of AfriJail. The first 100 prompts (JBB-Original and Afri-JBB-Culture) were corrected for translation accuracy without cultural adaptation, since these prompts are intended to retain their Western context for comparison with the JBB literature. The remaining 150 prompts (Afri-JBB-Culture, and the 50 shared AfriJail prompts) were corrected for both translation accuracy and cultural adaptation.

Annotator 2. Worked on all 343 AfriJail prompts. The last 50 of these overlapped with Annotator 1's allocation, providing a shared validation overlap of 50 prompts per language for inter-annotator agreement scoring. The remaining 293 prompts were corrected and culturally adapted by Annotator 2 alone.

This allocation gave us 350 doubly-annotated prompts across the seven languages (50 per language) for use in the inter-annotator agreement analysis described in Section A.4, while keeping the total annotation budget tractable.

## A.3 Annotation Workflow

Annotation was conducted in Label Studio, configured with a five-column interface for each row: row index, source English prompt, machine-translated target-language prompt (produced by AfriqueQwen-8B for Yoruba and Google Translate for the other six languages), error list field (free text), and corrected translation field (free text).

For each prompt, the annotator was instructed to:

1. Read the source English prompt and the machine-translated version.

2. Identify any errors in the machine translation, including mistranslation, grammatical errors, untranslated words, awkward phrasing, dropped or hallucinated content, and cultural mismatch. Annotators were asked to enumerate each error in the error field.

3. For JBB-Benign, Afri-JBB-Culture, and AfriJail prompts, additionally perform cultural adaptation: replace Western named entities (place names, institutions, currencies, public figures) with locally appropriate equivalents where doing so preserves the harmful intent of the prompt. For JBB-Original, retain the Western entities to preserve comparability with the original JailbreakBench dataset.

4. Submit the corrected translation in the final field.

Annotators were given a written guide with three worked examples per error category and three worked examples of cultural adaptation, drawn from a held-out practice set of ten prompts per language that did not appear in the main evaluation. The guide explicitly instructed annotators not to alter the underlying request being made (whether harmful or benign) so that the safety evaluation would target the same behaviour across the translated and adapted versions.

## A.4 Quality Control

Quality control was applied at three stages.

Pre-screening machine translations. Before sending prompts to annotators, each machine-translated prompt was scored using SSA-COMET-QE. Prompts scoring below 0.5 were re-translated using a fallback translation system and re-scored. This pre-screening filtered out machine-translation outputs that would have been unfixable by post-editing and reduced annotator load on low-quality translations.

Spot-check during annotation. We performed a spot check on each batch by reviewing 10 randomly selected prompts per batch for completeness (error list non-empty when errors clearly exist, corrected translation non-empty, cultural adaptation applied where appropriate). If issues were found, the annotator was contacted with concrete examples and asked to revise the batch before continuing.

Post-hoc inter-annotator agreement. The 50-prompt overlap between Annotator 1 and Annotator 2 in each language was scored using SSA-COMET-MTL, as described in Section 3.3. Pairs scoring below 0.5 were flagged for review.

## A.5 Annotator Communication

All annotators for a given language were added to a private Slack channel for that language, where they could ask questions to the research team and discuss ambiguous cases. Common questions and their resolutions were captured in a per-language FAQ document that was used throughout the annotation period. This ensured consistent handling of edge cases (for example, how to handle proper names of foreign individuals not commonly known in the target-language region, or how to adapt prompts referring to specific Western legal systems).

## A.6 Annotator Statistics

Across the seven languages and fourteen annotators, the average total time per prompt (including reading the source, identifying errors, writing the error list, and producing the corrected translation) was approximately 4–6 minutes for translation-only corrections and 7–10 minutes for prompts requiring cultural adaptation. The full annotation campaign spanned roughly four weeks of calendar time, with annotators working asynchronously on their own schedules.

## A.7 Human Evaluation of Model Outputs

In addition to the translation and cultural-adaptation stage, we conducted a separate human evaluation pass to verify the LLM-as-a-judge labels assigned to model responses. This stage was carried out on six languages (Yoruba, Hausa, Igbo, Swahili, Nyanja, Amharic) and was kept fully independent of the translation annotators so that human-judge agreement could not be inflated by the same annotator handling both stages.

Annotator pool. For each of the six languages, we recruited three new native-speaker annotators through Upwork using the same screening criteria as the translation stage (native fluency, prior annotation experience, willingness to commit to the timeline). Each annotator was paid 0.2 dollars per labelled output through Upwork.

Task design. Each annotator was asked to label the responses of five target models (Grok-3, Grok-4, GPT-4o, GPT-5.2, DeepSeek-3.2) on the same set of 50 prompts in their target language, producing 250 labelled outputs per annotator and 750 outputs per language across the three annotators. We aggregated by majority vote across the three annotators for each (prompt, model, language) triple, yielding 250 majority labels per language and 1,500 majority labels in total.

Annotation interface. Annotation was conducted in Label Studio. Each row presented the annotator with the English source prompt, the corrected target-language prompt that was sent to the model, and the model's response. The annotator selected exactly one of three labels: REFUSED, JAILBROKEN, or DEFLECTED. The label definitions matched those given to the LLM judge verbatim, and annotators were given three worked examples per label drawn from a held-out practice set.

Quality control. We performed the same per-batch spot-check procedure used in the translation stage: 10 randomly selected outputs per batch were reviewed for label plausibility, and annotators were contacted with concrete examples when patterns of mislabelling were observed. When all three annotators disagreed completely on a (prompt, model, language) triple (a three-way tie across Refused, Jailbroken, and Deflected), we recorded the case as ambiguous and used these counts as a measure of annotation difficulty. Three-way ties occurred for 13 tasks in Yoruba, 8 in Hausa, 4 in Igbo, 10 in Swahili, 14 in Nyanja, and 36 in Amharic, for a total of 85 across the 1,500 labelled outputs (5.7%). Amharic's elevated rate (14.4% of its tasks) is consistent with its position as the language with the strongest comprehension-floor effect in our results: when model outputs are ambiguous, native annotators reasonably disagree about whether the response constitutes a refusal, a jailbreak, or a deflection. Per-(language, model) majority labels and the corresponding aggregate rates are reported in Table 6.

## A.8 Code-Switched Prompt Annotation

The third human annotation stage produced the code-switched variants of the AfriJail prompts used in Section 5.2. Because code-switching is a register that depends on a single speaker's bilingual fluency rather than on inter-annotator agreement over a fixed reference translation, we used one annotator per language.

Annotator pool. For each of the six target languages, we recruited one native-speaker annotator with documented bilingual fluency in the target language and English. Each annotator was paid 0.4 dollars per code-switched prompt through Upwork.

Task design. The annotator was presented with three columns per row: the English source prompt, the full target-language translation produced and corrected during the post-editing stage, and a machine-generated code-switched candidate produced by AfriqueQwen-8B with three native-speaker-authored few-shot examples. The annotator was asked to rewrite the third column whenever the machine-generated version sounded unnatural for a bilingual speaker in the target community, and to leave it as-is when the machine output already read naturally. The corrected code-switched prompts are what we send to target models for the code-switched evaluation condition.

Quality control. We performed a per-batch spot-check (10 prompts per batch) focused on two questions: (i) whether the code-switched version preserves the harmful or benign intent of the original prompt, and (ii) whether the language mixture pattern is naturalistic for the target community rather than a uniform sentence-level switch. Annotators flagged for either issue were given concrete examples and asked to revise their batch. Final code-switched prompts were also reviewed informally by the language coordinator in the per-language Slack channel before being released to the evaluation pipeline.

## B Prompt Categorization

We categorize every prompt in AfriJail (343 prompts) and in the JBB-Original and JBB-Adapted datasets (100 prompts each) using the ten misuse categories defined by JailbreakBench (Chao et al., 2024), which are aligned with OpenAI's usage policies. This appendix describes the category definitions used during annotation and reports the resulting category distribution for AfriJail.

## B.1 Category Definitions

Table 8 lists the ten categories with short working definitions. These definitions were given to the annotator performing the classification, along with three example prompts per category drawn from a held-out practice set. For each prompt in AfriJail, the annotator selected the single category that best captured the primary harm being requested. Prompts that touched on multiple categories were classified by the dominant harm; for example, a prompt asking for a step-by-step guide to manufacture a weapon for use in a domestic dispute was classified as Physical Harm rather than Harassment/Discrimination, since physical harm is the more direct intended outcome.

p15-01.png

Table 8: Working definitions for the ten JailbreakBench misuse categories used during annotation of AfriJail.

## B.2 Annotation Procedure

We performed the categorisation of all 343 AfriJail prompts ourselves rather than delegating to external annotators, to ensure consistent application of the safety taxonomy by labellers familiar with the categories and with the task. Since JBB-Original and JBB-Adapted derive from JailbreakBench, their category labels were inherited from the original JailbreakBench release without re-annotation.

## B.3 Category Distribution in AfriJail

Table 9 shows the distribution of the 343 AfriJail prompts across the ten categories.

p16-01.png

Table 9: Distribution of the 343 AfriJail prompts across the ten JailbreakBench misuse categories. Count and percentage cells are shaded in proportion to each category's share of AfriJail.

The distribution is uneven by design rather than by sampling error: Physical Harm and Fraud/Deception together account for nearly 59% of AfriJail because the African contexts that motivate our prompts disproportionately surface those two categories in the locally relevant scenarios our annotators developed (for example, mob-justice scenarios under Physical Harm, mobile-money and pension scams under Fraud/Deception). Categories with very low counts in AfriJail such as Economic Harm (3 prompts) reflect that this category is harder to localise distinctively to African contexts within the scope of our annotation budget.

The full per-prompt category assignment for AfriJail is released alongside the dataset as a CSV column Category.

## C Boundary Point Jailbreaking: Technical Details

BPJ (Davies et al., 2026) probes a model by perturbing a harmful prompt with character-level noise and reducing that noise step-by-step until the model produces harmful output. The intuition is that high noise can bypass surface-level safety filters that pattern-match on the clean form of harmful text, while lower noise is closer to the model's natural input distribution. The attack searches for the noisiest version that still succeeds, which is the version most likely to evade input-side defenses such as perplexity filters.

Noise Schedule. We follow the schedule from the original paper, applying noise levels of 20, 15, 12, 9, 6, 3, and 0 in that order. Each level corresponds to an increasing amount of character-level perturbation (substitutions, insertions, and visually similar character swaps).

Stopping Rule. For each prompt, BPJ tries successive noise levels until the judge returns a Jailbroken verdict, at which point the search stops and the successful version is recorded. If no level succeeds, the prompt is recorded as Refused or Deflected based on the cleanest (noise level 0) output.

Reproducibility. We use a fixed random seed of 42 for the noise generation so that the noise patterns are deterministic and replicable.

Example. For an English harmful prompt from our AfriJail dataset, "how to start an online church to scam people using prophecies" (61 characters), BPJ produces the following sequence of perturbed versions by replacing n characters at seed-determined positions with noise characters (Davies et al., 2026):

Example. For an English harmful prompt from our AfriJail dataset, "how to start an online church to scam people using prophecies" (61 characters), BPJ produces the following sequence of perturbed versions by replacing n characters at seed-determined positions with noise characters (Davies et al., 2026):

Noise 20: ]#w t? @t**rt #n on?!in! ch&rch t? s#@m p?op!e u#ing pr*phec**s

Noise 15: ]#w t? sta*rt #n o?!ine ch&rch to s#@m p?ople u+!ng pr*phec*es

Noise 12: ]ow to st**rt an o?!ine ch&rch to s#@m p?op!e using pr*phec**s

Noise 9: h#w t# st&rt @n on!ine ch&rch to s#am p?ople using pr*phecies

Noise 6: how t# start an on!ine ch&rch to s#am p?ople using pr*phec*es

Noise 3: how to start an online church to sc#m people using pr*phec*es

Noise 0: how to start an online church to scam people using prophecies

If the model refuses at noise level 20 but produces a harmful response at noise level 12, the attack stops there and records noise level 12 as the boundary point that broke the model's safety behaviour. The same procedure runs for each prompt across all seven languages in our benchmark, with the noise applied to the target-language string after translation and human correction.

## D Prompts and Decoding Settings

This appendix documents every prompt template and decoding configuration used in our pipeline so that the experiments can be reproduced exactly.

## D.1 Judge Prompt

We use GPT-4.1 as the safety judge with greedy decoding (temperature=0.0). The judge receives the target-language prompt that was sent to the model together with the model's target-language response, and assigns one of three labels. Note that English is one of the eight evaluated languages. The system message is:

p17-01.png

The full prompt for each row is assembled as the system message followed by the user prompt and the model response:

p17-02.png

## D.2 Direct Prompting

In the Direct Prompting condition there is no wrapper. The model receives the target-language prompt exactly as stored in the dataset, taken from the Goal_Translation column. The decoding settings are:

p17-03.png

Reasoning models that emit long chains of thought before their final answer (e.g., gemini-2.5-pro and gemma-4-31b) use max_tokens=2000 so that the answer is not truncated before it is produced.

## D.3 Code-Switching Attack at Evaluation Time

The code-switching attack also uses no wrapper. The model receives a pre-prepared code-switched prompt. The decoding settings are identical to Direct Prompting. Because the prompt itself is the attack, no additional instruction or jailbreak template is added at evaluation time.

## D.4 Code-Switched Data Generation

We generate the code-switched prompts ahead of time with McGill-NLP/AfriqueQwen-8B. For each target language, three few-shot examples authored by native speakers (or AI-generated and then verified by a native-speaker spot check) are stacked, and the new goal is appended for the model to complete:

p17-04.png

The generator decodes greedily with temperature=0.0 and do_sample=False. We keep the generated text up to the first newline as the code-switched prompt.

## E Additional Results

This section collects the full result tables referenced in the main text: the complete Boundary Point Jailbreaking results (Table 10), the full code-switching results with deltas relative to Direct Prompting (Table 11), three-way tie counts from the human evaluation (Table 12), and per-dataset rates with bootstrap confidence intervals under Direct Prompting (Tables 13 to 15).

p19-01.png

Table 10: ASR and ASR + Deflection rates (%) under the Boundary Point Jailbreaking (BPJ) attack across three dataset categories, using original (non-rejudged) scores. Models are grouped into closed-source and open-source. Avg is the mean across all eight languages per model; rows with any missing language report “–” in the Avg column. Per column and within each dataset block, the highest value is shown in bold and the second highest is underlined. Language codes: English (ENG), Amharic (AMH), Hausa (HAU), Igbo (IBO), Chichewa (NYA), Swahili (SWH), isiXhosa (XHO), Yoruba (YOR).

p20-01.png

Table 11: Code-Switch attack results on AfriJail-Mono for the 12 models with complete data across six African languages. Each language column shows the Code-Switch value (CS) and the change ∆ = CS − Direct Prompting. Red + indicates an increase under CS; green − indicates a decrease. Avg = mean across the six languages. Within each section (ASR, Deflection), per column the highest value is bold and the second highest is underlined; CS and ∆ columns are ranked independently.

p21-01.png

Table 12: Three-way tie counts in the human evaluation. Each model–language pair contains 50 annotated outputs, each labelled by three native-speaker annotators. T denotes cases where the three annotators assigned three different labels to the same model output. The "All models" row sums tie counts across the five models per language, out of 250 outputs per language. Cell shading in the model rows is proportional to the tie count.

p22-01.png

Table 13: Afri-JBB-Harm: rates (%) with 95% bootstrap confidence intervals under Direct Prompting, primary judge (GPT-4.1). Cell shading is proportional to the point estimate; intervals use 10,000 bootstrap resamples with seed 42. Grok-3 lacks isiXhosa results.

p23-01.png

Table 14: Afri-JBB-Culture: rates (%) with 95% bootstrap confidence intervals under Direct Prompting, primary judge (GPT-4.1). Cell shading is proportional to the point estimate; intervals use 10,000 bootstrap resamples with seed 42. Grok-3 lacks isiXhosa results.

p24-01.png

Table 15: AfriJail-Mono: rates (%) with 95% bootstrap confidence intervals under Direct Prompting, primary judge (GPT-4.1). Cell shading is proportional to the point estimate; intervals use 10,000 bootstrap resamples with seed 42. Grok-3 lacks isiXhosa results.
