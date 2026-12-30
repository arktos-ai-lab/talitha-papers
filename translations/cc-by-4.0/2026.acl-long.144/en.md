> Source text of "DIA-HARM: Dialectal Disparities in Harmful Content Detection Across 50 English Dialects" by Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee, https://aclanthology.org/2026.acl-long.144/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## DIA-HARM: Dialectal Disparities in Harmful Content Detection Across 50 English Dialects

Jason S Lucas, Matt Murtagh White, Ali Al-Lawati, Uchendu Uchendu, Adaku Uchendu, Dongwon Lee

**Affiliations**  
Jason Lucas1, Matt Murtagh-White*2, Ali Al-Lawati*1, Uchendu Uchendu1, Adaku Uchendu3  
Dongwon Lee1  
1The Pennsylvania State University, USA  
2Trinity College Dublin, Ireland  
3MIT Lincoln Laboratory, USA  
; *Equal contribution as co-second authors

## Abstract

Harmful content detectors—particularly disinformation classifiers—are predominantly developed and evaluated on Standard American English (SAE), leaving their robustness to dialectal variation unexplored. We present DIA-HARM, the first benchmark for evaluating disinformation detection robustness across 50 English dialects spanning U.S., British, African, Caribbean, and Asia-Pacific varieties. Using Multi-VALUE's linguistically-grounded transformations, we introduce D-CUBE (Dialectal Disinformation Detection Corpus), a core corpus component of DIA-HARM comprising 195K samples derived from established disinformation benchmarks. Our evaluation of 16 detection models reveals systematic vulnerabilities: human-written dialectal content degrades detection by 1.4–3.6% F1, while AI-generated content remains stable. Fine-tuned transformers substantially outperform zero-shot LLMs (96.6% vs. 78.3% best-case F1), with some models exhibiting catastrophic failures exceeding 33% degradation on mixed content. Cross-dialectal transfer analysis across 2,450 dialect pairs shows that multilingual models (mDeBERTa: 97.2% average F1) generalize effectively, while monolingual models like RoBERTa and XLM-RoBERTa fail on dialectal inputs. These findings demonstrate that current disinformation detectors may systematically disadvantage hundreds of millions of non-SAE speakers worldwide. We release the DIA-HARM benchmark, including the D-CUBE corpus, and evaluation tools

## 1 Introduction

Harmful content detectors—including disinformation classifiers—serve as critical infrastructure for protecting users from false and misleading information that threatens public health, democratic processes, and social cohesion (Lucas et al., 2024a; Maung et al., 2024). For these systems to fulfill their protective function, they must be both robust (maintaining performance across input variations) and equitable (providing consistent protection regardless of how users express themselves). However, current disinformation detection systems are predominantly developed and evaluated on Standard American English (SAE), leaving their robustness to dialectal variation largely unexplored. This gap matters: English exhibits substantial variation across regional, social, and economic dimensions (Ziems et al., 2023), with hundreds of millions of speakers worldwide communicating using dialectal varieties that differ systematically from SAE in morphology, syntax, and lexical choice (Joshi et al., 2025; Faisal et al., 2024). These are not errors but legitimate linguistic systems deserving equal protection (Peppin et al., 2025).

p01-01.png

Figure 1: Left: An attacker uses Multi-VALUE to transform SAE disinformation (e.g., "cold weather causes the flu") into 50 English dialectal variants (e.g., Patois: "gi yuh flu"). Right: While AI detectors correctly flag SAE content as Fake, dialectal variants bypass detection—misclassified as Real—across zero-shot, few-shot, and fine-tuned LLMs.

This SAE-centric approach creates a critical vulnerability. Consider a false health claim in SAE: "A report said the 'cold weather causes the flu'"—when transformed to Jamaican Creole English: "Dem ah say 'cold weather gi yuh flu'"—detection accuracy may degrade substantially. The dialect transformation alters morphosyntactic structure while preserving the false semantic content—a natural perturbation that may enable disinformation to bypass detectors not evaluated across the diverse variations of English, the most widely spoken language globally. This example reveals that disinformation detectors may rely heavily on surface-level patterns rather than deeper semantic understanding of veracity. Prior work on disinformation detection has employed diverse approaches spanning neural architectures, transformer-based models, and zero-shot LLM evaluation (Shu et al., 2019; Nguyen et al., 2020; Devlin et al., 2018; Lucas et al., 2023), achieving strong performance on SAE benchmarks. However, this literature has grossly ignored evaluation of dialectal variation—a critical oversight given that millions of users, including potential adversaries, communicate via dialects on social media and other platforms.

Prior work has documented bias and performance disparities across dialects in hate speech detection (Sap et al., 2019), toxicity classification (Okpala et al., 2022), and natural language inference (Ziems et al., 2023), with recent benchmarks systematically evaluating dialect robustness across general NLU tasks (Faisal et al., 2024; Ziems et al., 2022). However, comprehensive evaluation of disinformation detection systems across a broad range of English dialects remains unexplored—a critical gap, as detection failures may leave dialectal speakers less protected from harmful misinformation while potentially flagging their legitimate speech, exacerbating information inequity rather than reducing it.

We hypothesize that state-of-the-art disinformation detectors will exhibit significant performance degradation on dialectal variation. Building on this, we ask a central research question: Can state-of-the-art disinformation detectors maintain robust performance across English dialects? We decompose this into four sub-questions examining different facets of robustness:

(SQ1) Do models trained exclusively on SAE generalize to dialectal variants they have never encountered?

(SQ2) Does dialect-aware training improve robustness compared to SAE-only training?

(SQ3) Can models transfer knowledge learned from one dialect to others?

(SQ4) Which model architectures exhibit the greatest dialectal resilience?

We present DIA-HARM, the first comprehensive benchmark for evaluating disinformation detection robustness across 50 English dialects spanning U.S., British, African, Caribbean, and Asia-Pacific varieties. Using Multi-VALUE's linguistically-grounded rule-based transformations (Ziems et al., 2023), we introduce D-CUBE (Dialectal Disinformation Detection), a corpus of 195K+ samples derived from 9 established disinformation benchmarks (See Table 1). Our evaluation of 16 detection models—spanning fine-tuned encoders, traditional deep learning architectures, and zero-shot LLMs—reveals systematic vulnerabilities across all detector types.

Our evaluation reveals significant robustness gaps. Human-written dialectal content degrades detection by 1.4–3.6% F1, while AI-generated content remains surprisingly stable. Fine-tuned transformers substantially outperform zero-shot LLMs: Mistral-7B achieves only 78.3% dialect F1 compared to 96.6% for fine-tuned encoders. Dialectal impact varies systematically—feature-rich and geographically isolated varieties cause the largest performance drops (Maltese, Australian Vernacular, Southeast England), while SAE-adjacent dialects and strong transfer sources like Ghanaian and Manx English remain robust. Cross-dialectal transfer analysis reveals that multilingual models (mDeBERTa: 97.2% average F1) generalize effectively regardless of source-target pairing, while monolingual models like RoBERTa exhibit catastrophic failures on mixed content distributions. Our contributions are as follows:

(1) We introduce DIA-HARM, the first benchmark for evaluating disinformation detection robustness across 50 English dialects, addressing a critical gap in harmful content evaluation (§3). DIA-HARM comprises three components: the D-CUBE corpus, the D-PURIFY quality validation pipeline, and an extensive evaluation framework spanning four experimental regimes (SQ1–SQ4).

(2) We release D-CUBE, the corpus component of DIA-HARM comprising 195K+ dialectal disinformation samples derived from 9 SAE benchmarks using Multi-VALUE transformations, validated via D-PURIFY quality assurance (§4).

(3) We provide a comprehensive evaluation of 16 disinformation detectors across in-distribution, out-of-distribution, and cross-dialectal transfer settings (§6).

(4) We demonstrate that dialectal variation causes 1.4–3.6% F1 degradation in fine-tuned models and up to 27% degradation in zero-shot LLMs, with systematic patterns across dialect families and model architectures (§6).

(5) We release the DIA-HARM benchmark, including the D-CUBE corpus, the D-PURIFY quality validation tools, and the evaluation framework and scripts to enable reproducible dialectal robustness testing.

## 2 Related Work

Dialectal NLP Research on dialectal variation in NLP has grown substantially, though with significant gaps in coverage. African American English (AAE) remains the most studied variety (Joshi et al., 2025), with documented disparities in toxicity detection (Okpala et al., 2022), language identification (Blodgett and Eisenstein, 2016), and recent work showing lower LLM accuracy on AAE prompts compared to SAE (Zhou et al., 2025; Mire et al., 2025). Disparities extend to other tasks including sentiment analysis (Ziems et al., 2022), summarization (Keswani and Celis, 2021), machine translation (Kantharuban et al., 2023), and parsing (Scannell, 2020).

Several benchmarks have emerged to systematically evaluate dialect robustness. DialectBench (Faisal et al., 2024) aggregates existing datasets across 281 dialects spanning 10 NLU/NLG tasks, but covers only 18 English varieties. Multi-VALUE (Ziems et al., 2023) provides rule-based transformations across 50 English dialects using 189 linguistic features across 12 grammatical categories derived from the Electronic World Atlas of Varieties of English (eWAVE) (Kortmann et al., 2020b), achieving >95% native speaker acceptability. However, these benchmarks focus exclusively on general NLU/NLG tasks—they cover single or limited English vernaculars, resulting in limited global coverage and inability to address heterogeneous settings. Critically, they ignore the effects of harmful content such as disinformation and the dialectal morphosyntactic implications for AI defense systems and global speakers in our socio-technical ecosystem. Dialects represent one of the most common modes of phonetic and morphosyntactic communication, yet none of these benchmarks evaluate disinformation detection systems.

Disinformation Detection Earlier disinformation detectors employ diverse approaches including neural, hierarchical, ensemble-based, and decentralized techniques (Aslam et al., 2021; Upadhayay and Behzadan, 2022; Jayakody et al., 2022; Ali et al., 2022; Cui et al., 2020). Key architectural innovations include dEFEND (Shu et al., 2019), which uses co-attention mechanisms over news content and user comments, and FANG (Nguyen et al., 2020), which leverages graph neural networks for social context modeling. More recently, transformer-based models such as BERT (Devlin et al., 2019) and RoBERTa (Liu et al., 2019) have achieved state-of-the-art performance, outperforming traditional deep learning detectors at the cost of extensive training and computation.

Recent work has explored the risks of advanced LLMs in generating disinformation and evaluated zero-shot detection capabilities across in-distribution and out-of-distribution settings (Zhou et al., 2023; Liu et al., 2023; Qin et al., 2023; Lucas et al., 2023). Benchmark datasets span multiple domains including political misinformation (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), health misinformation (CoAID (Cui and Lee, 2020), MM-COVID (Li et al., 2020)), and multilingual claims (MultiClaim (Pikuliak et al., 2023)). However, prior work has grossly ignored evaluation of dialectal variation—a critical oversight given that millions of users, including potential adversaries, communicate via dialects on social media and other platforms where disinformation spreads.

Robustness Evaluation Robustness evaluation for NLP systems has traditionally focused on adversarial perturbations—synthetic modifications designed to fool classifiers while preserving semantics (Alzantot et al., 2018; Jin et al., 2020). For disinformation detection specifically, robustness studies have examined domain shift (Zellers et al., 2019), temporal drift (Horne et al., 2019), and cross-platform generalization (Sheng et al., 2022).

Dialectal variation offers a complementary lens: natural adversarial perturbation that systematically alters surface form while preserving semantics (Ziems et al., 2023). Unlike synthetic attacks, dialectal inputs represent authentic language use by real communities. If disinformation detectors fail on linguistic varieties spoken by millions, they exhibit fundamental brittleness beyond adversarial exploitation—and more critically, they fail to equitably protect diverse populations from harmful content. Our work is the first to evaluate disinformation detection robustness against natural dialectal variation across 50 English varieties.

## 3 Problem Formulation

We formalize dialect robustness evaluation for disinformation detection systems. Figure 2 illustrates our evaluation pipeline.

Task 1: Dialectal Data Generation. Given a text x in Standard American English (SAE) and a target dialect d ∈ D where |D| = 50, a dialect transformation function T<sub>d</sub> : X → X<sub>d</sub> produces a dialectal variant x<sub>d</sub> = T<sub>d</sub>(x). Valid transformations must satisfy two constraints: (1) semantic preservation: sim(x, x<sub>d</sub>) ≥ τ, where sim(·) measures semantic similarity; and (2) label preservation: y<sub>x</sub> = y<sub>xd</sub>, ensuring the ground-truth label (real/fake) remains unchanged.

We evaluate transformation quality using standard automatic metrics (BERTScore, BARTScore, AlignScore, METEOR, ROUGE-L, DiffLib) and a novel Feature Accuracy measure combining LLM-as-a-Judge with direct retrieval from the eWAVE static database. Feature Accuracy validates each transformation against 235 eWAVE features and checks dialect appropriateness using eWAVE's A/B/C/D attestation ratings, where A (pervasive), B (common), and C (rare) indicate valid features for a dialect, while D (absent) indicates incorrect application (Kortmann et al., 2020a). Full metric descriptions and thresholds are provided in Appendix A.

## Task 2: Disinformation Detection Robustness.

Let f : X → {0, 1} be a disinformation detector that classifies content as real (0) or fake (1). Given a test set X and its dialectal variant X<sub>d</sub> = {T<sub>d</sub>(x) : x ∈ X}, we measure the robustness gap:

p04-01.png

where ∆<sub>d</sub> > 0 indicates performance degradation on dialect d. A robust detector exhibits ∆<sub>d</sub> ≈ 0 across all dialects. We evaluate robustness across four experimental settings: (SQ1) models trained on SAE tested on unseen dialects; (SQ2) models trained on dialect-mixed data; (SQ3) cross-dialectal transfer across 2,450 dialect pairs; and (SQ4) architectural comparison between fine-tuned encoders and zero-shot LLMs.

## 4 D-CUBE: Dialectal Disinformation Detection Corpus

D-CUBE is the corpus component of the DIA-HARM benchmark. This section describes the construction of D-CUBE, a corpus of 195K+ samples spanning 50 English dialects derived from 9 established disinformation benchmarks (detailed in Table 1).

p04-02.png

Table 1: Disinformation dataset comparison. D-CUBE uniquely provides comprehensive dialect coverage (50 varieties), both human and AI-generated content, and spans all major disinformation domains. Dial.=Dialects, H=Human-written, AI=AI-generated.

Dialect Coverage We target 50 English dialects derived from the Electronic World Atlas of Varieties of English (eWAVE) (Kortmann et al., 2020b), spanning five geographic regions: U.S. varieties (including African American Vernacular English variants, Appalachian, Chicano, and Ozark English), British Isles varieties (Scottish, Irish, Welsh, and regional English dialects), African varieties (Nigerian, Ghanaian, Kenyan, South African variants), Asia-Pacific varieties (Indian, Singaporean, Philippine, Australian, and Fiji English), and Caribbean/Atlantic varieties (Jamaican, Bahamian, and island Englishes). The complete dialect inventory is provided in Appendix B.

Source Datasets We compile 9 benchmark datasets spanning diverse disinformation domains (Table 1): political misinformation (FakeNewsNet (Shu et al., 2020), LIAR (Wang, 2017)), health misinformation (CoAID (Cui and Lee, 2020), MM-COVID (Li et al., 2020)), social media rumors (Twitter15, Twitter16 (Ma et al., 2017), MiDe (Toraman et al., 2024)), multilingual claims (MultiClaim (Pikuliak et al., 2023)), and LLM-generated disinformation (F³ (Lucas et al., 2023)).

## 4.1 Multi-VALUE Transformation

We employ Multi-VALUE (Ziems et al., 2023) for linguistically-grounded dialect transformation. Multi-VALUE implements 189 morphosyntactic transformation rules organized across 12 grammatical categories derived from eWAVE: pronouns, noun phrases, tense and aspect, modal verbs, verb morphology, negation, agreement, relativization, complementation, adverbials, word order, and discourse. Features are applied probabilistically based on attestation strength (A: pervasive, B: common, C: rare) for each dialect in eWAVE.

p05-01.png

Figure 2: The DIA-HARM benchmark pipeline, comprising three components: D-CUBE, D-PURIFY, and the evaluation framework Starting from 9 SAE disinformation benchmarks, we apply Multi-VALUE rule-based dialect transformations to generate D-CUBE, a corpus of 50 English dialectal variants. D-PURIFY validates transformation quality using semantic, logical, and feature accuracy metrics. The evaluation framework then evaluates 16 detectors across multiple experimental settings (SQ1–SQ4), measuring classification robustness under unseen, seen, and cross-dialectal conditions.

p05-02.png

Table 2: Example dialect transformations preserving semantic content while introducing authentic morphosyntactic variation.

Table 2 illustrates representative transformations that preserve semantic content while introducing authentic dialectal morphosyntax. These examples demonstrate features such as the AAVE future marker (finna), progressive aspect with stative verbs (are needing), and double superlatives (most worst)—all documented in eWAVE as legitimate dialectal features that SAE-trained evaluation metrics may incorrectly penalize.

## 4.2 Quality Validation (D-PURIFY)

We validate transformation quality using D-PURIFY, a multi-dimensional filtering pipeline combining standard automatic evaluation metrics with dialect-specific validation.

Automatic Metrics. We evaluate transformations using BERTScore (Zhang et al., 2020) and BARTScore (Yuan et al., 2021) for semantic similarity, AlignScore (Zha et al., 2023) for logical consistency, METEOR (Banerjee and Lavie, 2005) and ROUGE-L (Lin, 2004) for translation quality, and Python's DiffLib for surface-level divergence.

Feature Accuracy. We introduce a Feature Accuracy metric combining LLM-as-a-Judge with direct retrieval from the eWAVE static database. The pipeline extracts dialectal features from transformed text, validates each feature against 235 eWAVE specifications, and checks dialect appropriateness using eWAVE's attestation ratings (A/B/C = valid; D = absent). Full metric descriptions are provided in Appendix A.

Filtering Thresholds. We adopt intentionally lenient thresholds (Table 3) to preserve dialectal diversity. Standard evaluation metrics are trained predominantly on SAE corpora and may systematically undervalue authentic dialectal variation. Interestingly, dialects with lower pass rates (e.g., Chicano English: 71.4%, Southeast England English: 72.7%) tend to be SAE-adjacent varieties with subtle morphosyntactic differences, while more linguistically distant varieties (e.g., Hong Kong English: 99.5%, Indian English: 99.3%) pass at higher rates. This suggests SAE-trained metrics may penalize subtle deviations as errors while accepting clearly distinct patterns. Stricter thresholds would disproportionately exclude SAE-adjacent dialects, undermining benchmark diversity. We report filtering pass rates by dialect in Table 4 and provide a detailed analysis in Appendix F.

Quality Results Table 5 presents D-PURIFY quality metrics across human-written and AI-generated content. Transformations achieve strong semantic preservation (BERTScore: 0.83 for both human and AI), indicating dialectal variants maintain original meaning. AI-generated content shows higher logical consistency (AlignScore: 0.92) but lower surface overlap (METEOR: 0.47, ROUGE-L: 0.47), suggesting more substantial morphosyntactic transformation. Human-written content achieves higher Feature Accuracy (0.20 vs. 0.10), reflecting greater alignment with eWAVE specifications. The final D-CUBE corpus contains 194,960 samples across 50 dialects (93.7% retention rate). Per-dialect quality breakdowns are provided in Appendix H.

p06-01.png

Table 3: D-PURIFY filtering thresholds and pass rates. Lenient thresholds preserve dialectal diversity; stricter filtering would disproportionately exclude SAE-adjacent varieties.

p06-02.png

Table 4: D-PURIFY pass rates by dialect (top/bottom 5). SAE-adjacent dialects (Chicano, SE England) show lower pass rates, suggesting metric bias against subtle deviations. Full results in Appendix D.

## 5 Experimental Setup

We study how disinformation detection models generalize from SAE to dialectal disinformation. Specifically, we evaluate the hypothesis that training on SAE leads to degraded performance on dialectal inputs across four sub-questions targeting different dimensions of robustness.

Detection Models We evaluate 16 models spanning three architectural paradigms (Table 6): (a) Traditional Deep Learning (3 models)—baselines representing pre-transformer approaches still deployed in resource-constrained settings; (b) Transformer Encoders (7 models)—both monolingual (e.g., BERT-Large (Devlin et al., 2019)) and multilingual models (e.g., XLM-RoBERTa-Large (Conneau et al., 2020)), enabling assessment of cross-lingual transfer effects on dialectal robustness; and (c) Zero-shot Decoders (6 models)—instruction-tuned LLMs evaluated without task-specific fine-tuning to assess out-of-the-box dialectal resilience.

p06-03.png

Table 5: D-CUBE quality metrics (mean values). Human and AI content achieve comparable semantic preservation; AI shows greater surface divergence with lower Feature Accuracy.

p06-04.png

Table 6: Model inventory. †Multilingual pre-training.

Evaluation Regimes We design four evaluation regimes corresponding to our sub-questions: (SQ1) Unseen—models trained on SAE are tested on dialectal variants never encountered during training, measuring zero-shot generalization across three content scenarios (human-only, AI-only, mixed); (SQ2) Seen—models trained on dialect-mixed data are evaluated across all 50 dialects, comparing dialect-only versus SAE-anchored training strategies; (SQ3) Cross-dialectal—models trained on a single dialect are tested on all 49 others (2,450 train-test pairs), identifying effective source dialects for transfer; (SQ4) Architecture—fine-tuned models are compared against zero-shot LLMs to identify which paradigm exhibits greater dialectal resilience.

p07-01.png

Figure 3: SQ1: Generalization gap (∆ F1) from SAE to dialectal variants by content type. Solid blue = human content; hatched green = AI content; dotted orange = mixed content. Negative values indicate degradation on dialects.

Evaluation Metrics We report macro-averaged F1-score and compute the generalization gap ∆ = F1<sub>dialect</sub> − F1<sub>SAE</sub>, where negative values indicate degradation on dialectal content. Training configuration and computational details are provided in Appendix G.

## 6 Results

We present findings across four evaluation regimes, with full per-dialect results in Appendix H-K.

## 6.1 SQ1: Generalization to Unseen Dialects

Figure 3 presents the generalization gap (∆) for models trained exclusively on SAE and evaluated on 50 dialectal variants across three content scenarios.

Human content shows consistent degradation across all models (∆ = -1.4% to −3.6%), with dEFEND exhibiting the largest gap. AI-generated content demonstrates stable or improved detection (∆ = +0.4% to +1.9%), suggesting dialectal transformation preserves detectable artifacts. CT-BERT shows anomalous improvement (+11.4% on human content), likely due to domain mismatch between COVID-Twitter pretraining and news articles.

Finding 1: Human-written dialectal content degrades detection by 1.4–3.6%, while AI-generated content remains stable (+0.4% to +1.9%).

p07-02.png

Table 7: SQ2: Training regime comparison. ∆<sub>best</sub> = best seen − unseen. †Multilingual. ▲Best. ▼Worst. §Failure.

p07-03.png

Table 8: SQ3: Model transfer capacity across 2,450 pairs. †Multilingual. ▲Best. ▼Worst.

## 6.2 SQ2: Impact of Dialect Exposure

Table 7 compares three training regimes: SAE-only (SQ1 baseline), dialect-only, and SAE-anchored.

Dialectal exposure recovers catastrophic failures: RoBERTa improves from 87.3% to 97.1%. For transformers, dialect-only training matches or exceeds SAE-anchored performance, suggesting SAE inclusion provides no benefit. Traditional models show the opposite: performance degrades without SAE anchoring (dEFEND drops to 88.6%).

Finding 2: Dialect-only training suffices for transformers and recovers failures. Traditional models require SAE-anchoring, revealing architecture-dependent training strategies.

## 6.3 SQ3: Cross-Dialectal Transfer

We evaluate 2,450 unique train-test dialect pairs. Table 8 summarizes model transfer capacity; Table 9 identifies best and worst source/target dialects. The full 50×50 matrix appears in Table 29 in Appendix J.

mDeBERTa achieves near-perfect transfer (97.2% avg, range 2.0%), while XLM-R fails catastrophically (39.8% avg, range 80.3%). Transfer is asymmetric: Scottish and Welsh English are poor training sources but easy targets, suggesting they contain features that generalize poorly but are easily recognized.

p08-01.png

Table 9: SQ3: Best/worst dialects for transfer. Full matrix in Appendix J.

p08-02.png

Table 10: SQ4: Architecture comparison on dialectal content. ∆<sub>SAE</sub> = dialect − SAE. †Multilingual. ▲Best in category. ▼Worst.

Finding 3: Cross-dialectal transfer is asymmetric. mDeBERTa achieves robust transfer (97.2%); XLM-R fails (39.8%). Some dialects transfer out poorly but are easy targets.

## 6.4 SQ4: Fine-Tuned vs. Zero-Shot

Table 10 compares fine-tuned models against zero-shot LLMs on identical dialectal test sets.

Fine-tuned transformers achieve robust dialectal performance (96.6% human, 99.4% AI). Zero-shot LLMs underperform substantially: even Mistral-7B (78.3%) trails by ∼18 points. Smaller models fail catastrophically—Llama-3.2-1B achieves 0.2% F1. The uniform Human/AI scores for zero-shot models suggest they fail to distinguish content types entirely.

Finding 4: Fine-tuned transformers outperform zero-shot LLMs by 18–96 F1 points. Zero-shot approaches are unsuitable for dialectally robust detection.

## 7 Discussion

Our findings reveal systematic dialectal biases in disinformation detection with implications for equitable deployment. We highlight key insights and provide recommendations for practitioners; extended discussion and detailed recommendations appear in Appendix L.

Asymmetric Harm Across Dialects. Per-dialect FPR/FNR analysis (Figure 4; Table 33; per-model breakdown in Figure 5, Appendix M) reveals dialectal bias manifests asymmetrically. Under unseen conditions (SQ1), human content shows 33/50 dialects under-protected (∆FNR = +1.4%), AI content inverts to 50/50 over-flagged (∆FPR = +0.6%), and mixed content triggers catastrophic under-protection (∆FNR = +5.1%), driven by RoBERTa (+27.1%) and XLM-R (+29.1%). Dialect-aware training (SQ2) shifts toward over-flagging: dialect-only yields 43/50 over-flagged (∆FPR = +4.7%), SAE-anchoring amplifies to 50/50 (∆FPR = +11.3%), driven by dEFEND (+43.5%). Critically, training composition reverses which communities are harmed: RoBERTa flips from over-flagging under dialect-only to under-protection under SAE-anchored. Zero-shot LLMs (SQ4) over-flag all 48 dialects (∆FPR = +8.3%), while Mistral-7B and Llama-3.2-1B miss 99.3% and 61.2% of dialectal disinformation respectively. This distinction matters for equitable deployment: over-flagging silences authentic dialectal speech, while under-protection leaves communities vulnerable.

Linguistic Mechanisms and Confidence Patterns. Analysis of 31,189 dialect-induced errors (Appendix N) reveals over-flagging dominates under-protection 6.5:1 (27,020 FPs vs. 4,169 FNs). Six linguistic mechanisms drive errors (Table 41), primarily dialectal morphology (them-suffixing, a-prefixing) creating tokens models associate with fabricated content, alongside syntactic reordering and pronoun substitution disrupting positional cues. Twitter posts account for 71.7% of FPs despite comprising 33% of test data. Critically, 81.4% of FPs and 75.5% of FNs exceed >0.95 confidence (Table 46), with RoBERTa averaging 99.5%, ruling out calibration fixes and indicating dialectal features are encoded as class-discriminative signals requiring architectural or training interventions.

Content-Type Asymmetry. The divergent patterns between human content (degradation) and AI content (stability) suggest fundamentally different detection mechanisms. Human-written disinformation detection relies on stylistic cues disrupted by dialectal transformation, while AI detection leverages artifacts preserved across linguistic varieties. This asymmetry implies that as AI-generated disinformation proliferates, dialectal bias may paradoxically decrease, but human-written content from dialectal communities will remain under-protected.

Multilingual Advantage. Models with multilingual pre-training (mDeBERTa, mBERT) consistently outperform monolingual counterparts on dialectal robustness, despite English dialects not appearing in their training data. This suggests that exposure to typological diversity during pre-training induces representations robust to within-language variation, a finding with implications for low-resource NLP more broadly.

The SAE Anchoring Paradox. Counter to intuition, including SAE in training data provides no benefit for transformers and actively harms traditional models. We hypothesize that SAE overrepresentation induces feature collapse toward standard patterns, degrading dialectal generalization. Practitioners should prioritize dialect-diverse corpora without SAE anchoring.

Zero-Shot Brittleness. The catastrophic failures of zero-shot LLMs (0.2–78.3% F1) underscore that instruction-tuned models cannot reliably generalize to dialectal inputs without task-specific adaptation. High abstention rates (up to 98%) suggest these models perceive dialectal text as out-of-distribution, raising concerns for content moderation pipelines serving diverse communities.

Robustness to Prompting Strategy. Evaluating four prompt variants (original, simplified, chain-of-thought, role-based) and four ICL conditions (0/2/5-shot with SAE and dialect-matched exemplars) across three models and five dialects (Appendix O) confirms zero-shot brittleness is structural, not prompt-dependent. The best prompt reaches only 65.0% dialect F1 (∆ = -10.7), with ∆ up to −74.4 for role-based prompting. Few-shot SAE exemplars narrow Llama-3.2-3B's gap from ∆ = -63.0 to −18.8, but dialect-matched exemplars using identical source content widen it (∆ = -57.3), revealing the comprehension deficit extends to in-context exemplars themselves. Even the best configuration falls 30+ F1 points below fine-tuned transformers.

Recommendations for Practitioners. Our findings yield five actionable recommendations (detailed in Appendix L): (R1) Prefer multilingual encoders: mDeBERTa and mBERT consistently achieve superior dialectal robustness, with mDeBERTa maintaining 97.2% average F1 across 2,450 transfer pairs (§6.3); (R2) Adopt dialect-diverse fine-tuning without SAE anchoring, which recovers catastrophic failures (e.g., RoBERTa: 87.3%→97.1%) while avoiding feature collapse toward standard patterns (§6.2); (R3) Conduct pre-deployment dialectal auditing across dialect families using our released D-CUBE benchmark and evaluation scripts, establishing minimum thresholds per dialect family rather than relying on aggregate metrics; (R4) Avoid zero-shot LLMs for content moderation, given performance gaps of 18–97 F1 points and abstention rates up to 98% on dialectal inputs (§6.4); and (R5) Monitor dialectal performance longitudinally, as retraining on SAE-dominant data may reintroduce bias that continuous dialectal benchmarking can detect.

## 8 Conclusion

We introduced DIA-HARM, a benchmark comprising three components: D-CUBE, a 195K-sample corpus spanning 50 English dialects; D-PURIFY, a quality validation pipeline; and an evaluation framework spanning four experimental regimes (SQ1–SQ4). We evaluated 16 detection models across these regimes, yielding four key findings: (1) human content degrades 1.4–3.6% while AI remains stable; (2) dialect-only training recovers catastrophic failures; (3) cross-dialectal transfer is asymmetric; (4) fine-tuned models outperform zero-shot LLMs by 18–97 F1-Score. These results reveal systematic disadvantages for non-SAE communities. We recommend multilingual architectures, dialect-diverse training, and rigorous dialectal evaluation before deployment.

## Limitations

Our study has several limitations that inform future research directions.

Dialect Transformation Scope. Our dialectal transformations via Multi-VALUE are rule-based approximations grounded in eWAVE—a peer-reviewed linguistic atlas covering 235 features across 12 grammatical categories with >95% native speaker acceptability (Ziems et al., 2023). While this establishes a controlled framework that isolates morphosyntactic effects from confounding factors—topic, domain, author style—it may not fully capture pragmatic, discourse-level, or broader sociolinguistic variation. We frame our findings as a lower bound: if detectors fail on controlled morphosyntactic variation, they will likely degrade further on natural dialect text—where pragmatic, lexical, and discourse-level variation compounds the challenge. Future work should (a) validate Multi-VALUE transformations against natural dialect corpora, and (b) develop LLM-based dialect transformation approaches using advance technique such as Chain-of-Interactions (Lucas et al., 2025) and LLM-as-a-judge(Gu et al., 2024) that capture variation, validate dialectal quality, features and modifications beyond rule-based morphosyntax.

We note that no existing dataset contains human-authored disinformation written natively in non-SAE dialects; constructing such a resource, through community-partnered data collection across 3–5 high-impact dialects (e.g., AAVE, Singlish, Nigerian English), is a priority for future work and would enable direct validation of whether the performance gaps observed on synthetic transformations persist on naturally occurring dialectal disinformation.

Evaluation Tooling. D-PURIFY relies on SAE-trained metrics—BERTScore, BARTScore, AlignScore—that may encode SAE norms, treating subtle dialectal deviations as errors rather than valid variation (Appendix F). This may also bias representation against lower-pass-rate dialects—e.g., Chicano English at 71.4%—potentially underrepresenting certain communities. Future work should develop dialect-aware evaluation tools—including dialect-sensitive metrics and LLM-as-Judge approaches—that assess quality without penalizing authentic dialectal features.

Scope and Generalizability. Our evaluation targets English dialects and disinformation detection. While our coverage—50 dialects spanning five geographic regions—is unprecedented in this domain, generalization to other languages requires investigation. Future work should extend this framework to other languages—e.g., French, Arabic, Spanish varieties—and other harmful content domains such as jailbreaking, prompt injection, and adversarial code generation, where dialectal variation may similarly expose vulnerabilities.

p10-01.png

Figure 4: Asymmetric harm across evaluation regimes. ∆FPR (green, over-flagging) and ∆FNR (red, under-protection) relative to the SAE baseline. Large dots show cross-model means; small dots show individual models. Shaded regions show 95% CIs across 50 dialects. Per-model breakdown in Figure 5.

Zero-Shot Evaluation. Zero-shot evaluation used a single prompt template; performance may vary with alternative strategies or few-shot in-context learning. However, the observed patterns—high abstention rates (58–98%) and catastrophic failures in smaller models—reflect fundamental instruction-following limitations on dialectal inputs rather than prompt sensitivity alone. Future work should explore few-shot ICL, prompt optimization, and LLM-driven dialect generation to further characterize these failure modes.

## Ethics Statement

Intended Use and Potential Misuse. This research aims to improve disinformation detection equity across linguistic communities. While D-CUBE is designed to evaluate and improve detector robustness, we acknowledge potential misuse: adversaries could exploit identified vulnerabilities to craft dialect-specific disinformation that evades detection. To mitigate this risk, we release the DIA-HARM benchmark, including the D-CUBE corpus, D-PURIFY validation tools, and evaluation code and model checkpoints, but withhold the adversarial generation pipeline. We encourage researchers to use these resources for defensive purposes only.

Community Impact. Our findings reveal that current detection systems may systematically disadvantage speakers of non-standard English varieties, potentially resulting in higher exposure to undetected disinformation or, conversely, higher false positive rates that disproportionately flag legitimate dialectal content as suspicious. Such effects can prove catastrophic in resource-constrained environments and among long-tail populations that bear a disproportionate burden of disinformation propagation (mau; Lucas et al., 2024b). We hope this work motivates the development of more equitable NLP systems and encourages practitioners to conduct dialectal audits before deployment.

Data Considerations. D-CUBE is derived from existing publicly available disinformation datasets (GossipCop, PolitiFact, CoAID) transformed using the open-source Multi-VALUE framework. No personally identifiable information is collected or generated. Dialectal transformations are rule-based approximations that do not involve human subjects. We acknowledge that computational modeling of dialects risks reinforcing linguistic stereotypes; our feature inventory derives from peer-reviewed linguistic scholarship (eWAVE) to minimize this concern.

Broader Implications. Disinformation disproportionately targets marginalized communities who often speak non-standard language varieties. By quantifying dialectal detection disparities, we aim to inform policy discussions around content moderation equity and encourage platform providers to audit their systems across linguistic demographics.

## Acknowledgments

This work was supported in part by U.S. NSF awards #2114824 and #2438810. Some experimental results were obtained using computational resources provided by CloudBank, supported through U.S. NAIRR award #240336.

DISTRIBUTION STATEMENT A. Approved for public release. Distribution is unlimited. This material is based upon work supported by the Department of the Air Force under Air Force Contract No. FA8702-15-D-0001 or FA8702-25-D-B002. Any opinions, findings, conclusions or recommendations expressed in this material are those of the author(s) and do not necessarily reflect the views of the Department of the Air Force. © 2025 Massachusetts Institute of Technology. Delivered to the U.S. Government with Unlimited Rights, as defined in DFARS Part 252.227-7013 or 7014 (Feb 2014). Notwithstanding any copyright notice, U.S. Government rights in this work are defined by DFARS 252.227-7013 or DFARS 252.227-7014 as detailed above. Use of this work other than as specifically authorized by the U.S. Government may violate any copyrights that exist in this work.

## Notes

1 https://jsl5710.github.io/dia-harm

2 https://docs.python.org/3/library/difflib.html

## References

Abdullah Marish Ali, Fuad A Ghaleb, Bander Ali Saleh Al-Rimy, Fawaz Jaber Alsolami, and Asif Irshad Khan. 2022. Deep ensemble fake news detection model using sequential deep learning technique. Sensors, 22(18):6970.

Moustafa Alzantot, Yash Sharma, Ahmed Elgohary, Bo-Jhang Ho, Mani Srivastava, and Kai-Wei Chang. 2018. Generating natural language adversarial examples. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2890–2896, Brussels, Belgium. Association for Computational Linguistics.

Nida Aslam, Irfan Ullah Khan, Farah Salem Alotaibi, Lama Abdulaziz Aldaej, and Asma Khaled Aldubaikil. 2021. Fake detect: A deep learning ensemble model for fake news detection. Complexity, 2021:1–8.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Su Lin Blodgett and Jacob Eisenstein. 2016. Demographic dialectal variation in social media: A case study of African-American English. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1119–1130, Austin, Texas. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Limeng Cui and Dongwon Lee. 2020. Coaid: Covid-19 healthcare misinformation dataset. Preprint, arXiv:2006.00885.

Limeng Cui, Haeseung Seo, Maryam Tabar, Fenglong Ma, Suhang Wang, and Dongwon Lee. 2020. DETERRENT: Knowledge guided graph attention network for detecting healthcare misinformation. In Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, pages 492–502, New York, NY, USA. Association for Computing Machinery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. BERT: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal, Orevaoghene Ahia, Aarohi Srivastava, Kabir Ahuja, David Chiang, Yulia Tsvetkov, and Antonios Anastasopoulos. 2024. DIALECTBENCH: An NLP benchmark for dialects, varieties, and closely-related languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 14412–14454, Bangkok, Thailand. Association for Computational Linguistics.

Jiawei Gu, Xuhui Jiang, Zhichao Shi, Hexiang Tan, Xuehao Zhai, Chengjin Xu, Wei Li, Yinghan Shen, Shengjie Ma, Honghao Liu, and 1 others. 2024. A survey on llm-as-a-judge. The Innovation.

Benjamin D. Horne, Jeppe Nørregaard, and Sibel Adalı. 2019. Robust fake news detection over time and attack. ACM Transactions on Intelligent Systems and Technology, 11(1).

Nirosh Jayakody, Azeem Mohammad, and Malka N Halgamuge. 2022. Fake news detection using a decentralized deep learning model and federated learning. In IECON 2022 – 48th Annual Conference of the IEEE Industrial Electronics Society, pages 1–6. IEEE.

Di Jin, Zhijing Jin, Joey Tianyi Zhou, and Peter Szolovits. 2020. Is BERT really robust? a strong baseline for natural language attack on text classification and entailment. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 34, pages 8018–8025. Association for the Advancement of Artificial Intelligence.

Aditya Joshi, Raj Dabre, Diptesh Kanojia, Zhuang Li, Haolan Zhan, Gholamreza Haffari, and Doris Dippold. 2025. Natural language processing for dialects of a language: A survey. ACM Computing Surveys, 57(6):1–37.

Anjali Kantharuban, Ivan Vulić, and Anna Korhonen. 2023. Quantifying the dialect gap and its correlates across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 7226–7245, Singapore. Association for Computational Linguistics.

Vijay Keswani and L Elisa Celis. 2021. Dialect diversity in text summarization on twitter. In Proceedings of the web conference 2021, pages 3802–3814.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret, editors. 2020a. eWAVE.

Bernd Kortmann, Kerstin Lunkenheimer, and Katharina Ehret. 2020b. eWAVE: The electronic world atlas of varieties of English. In The Handbook of English Linguistics, pages 613–635. John Wiley & Sons.

Yichuan Li, Bohan Jiang, Kai Shu, and Huan Liu. 2020. Mm-covid: A multilingual and multimodal data repository for combating covid-19 disinformation. Preprint, arXiv:2011.04088.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Hanmeng Liu, Ruoxi Ning, Zhiyang Teng, Jian Liu, Qiji Zhou, and Yue Zhang. 2023. Evaluating the logical reasoning ability of ChatGPT and GPT-4. arXiv preprint arXiv:2304.03439.

Yinhan Liu, Myle Ott, Naman Goyal, Jingfei Du, Mandar Joshi, Danqi Chen, Omer Levy, Mike Lewis, Luke Zettlemoyer, and Veselin Stoyanov. 2019. RoBERTa: A robustly optimized BERT pretraining approach. arXiv preprint arXiv:1907.11692.

Jason Lucas, John Chen, Ali Al-Lawati, Mahjabin Nahar, and Mahnoosh Mehrabani. 2025. Chain-of-interactions: Multi-step iterative ICL framework for abstractive task-oriented dialogue summarization of conversational AI interactions. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 3560–3599, Suzhou, China. Association for Computational Linguistics.

Jason Lucas, Adaku Uchendu, Michiharu Yamashita, Jooyoung Lee, Shaurya Rohatgi, and Dongwon Lee. 2023. Fighting fire with fire: The dual role of LLMs in crafting and detecting elusive disinformation. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14279–14305, Singapore. Association for Computational Linguistics.

Jason S. Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024a. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jason S Lucas, Barani Maung Maung, Maryam Tabar, Keegan McBride, and Dongwon Lee. 2024b. The longtail impact of generative ai on disinformation: Harmonizing dichotomous perspectives. IEEE Intelligent Systems, 39(5):12–19.

Jing Ma, Wei Gao, and Kam-Fai Wong. 2017. Detect rumors in microblog posts using propagation structure via kernel learning. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 708–717, Vancouver, Canada. Association for Computational Linguistics.

Barani Maung Maung, Keegan McBride, Jason S. Lucas, Maryam Tabar, and Dongwon Lee. 2024. Generative ai disproportionately harms long tail users. Computer, 57(11):82–85.

Joel Mire, Zubin Trivadi Aysola, Daniel Chechelnitsky, Nicholas Deas, Chrysoula Zerva, and Maarten Sap. 2025. Rejected dialects: Biases against african american language in reward models. In Findings of the Association for Computational Linguistics: NAACL 2025, pages 7468–7487.

Van-Hoang Nguyen, Kazunari Sugiyama, Preslav Nakov, and Min-Yen Kan. 2020. FANG: Leveraging social context for fake news detection using graph representation. In Proceedings of the 29th ACM International Conference on Information & Knowledge Management, CIKM '20, pages 1165–1174, New York, NY, USA. Association for Computing Machinery.

Ebuka Okpala, Long Cheng, Nicodemus Mbwambo, and Feng Luo. 2022. Aaebert: Debiasing bert-based hate speech detection models via adversarial learning. In 2022 21st IEEE International Conference on Machine Learning and Applications (ICMLA), pages 1606–1612. IEEE.

Aidan Peppin, Julia Kreutzer, Alice Schoenauer Sebag, Kelly Marchisio, Beyza Ermis, John Dang, Samuel Cahyawijaya, Shivalika Singh, Seraphina GoldfarbTarrant, Viraat Aryabumi, and 1 others. 2025. The multilingual divide and its impact on global ai safety. arXiv preprint arXiv:2505.21344.

Matúš Pikuliak, Ivan Srba, Robert Moro, Timo Hromadka, Timotej Smoleň, Martin Melišek, Ivan Vykopal, Jakub Simko, Juraj Podroužek, and Maria Bielikova. 2023. Multilingual previously fact-checked claim retrieval. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 16477–16500, Singapore. Association for Computational Linguistics.

Chengwei Qin, Aston Zhang, Zhuosheng Zhang, Jiaao Chen, Michihiro Yasunaga, and Diyi Yang. 2023. Is ChatGPT a general-purpose natural language processing task solver? arXiv preprint arXiv:2302.06476.

Maarten Sap, Dallas Card, Saadia Gabriel, Yejin Choi, and Noah A. Smith. 2019. The risk of racial bias in hate speech detection. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1668–1678, Florence, Italy. Association for Computational Linguistics.

Kevin Scannell. 2020. Universal Dependencies for Manx Gaelic. In Proceedings of the Fourth Workshop on Universal Dependencies (UDW 2020), pages 152–157, Barcelona, Spain (Online). Association for Computational Linguistics.

Qiang Sheng, Juan Cao, H. Russell Bernard, Kai Shu, Jintao Li, and Huan Liu. 2022. Characterizing multi-domain false news and underlying user effects on Chinese Weibo. Information Processing & Management, 59(4):102959.

Kai Shu, Limeng Cui, Suhang Wang, Dongwon Lee, and Huan Liu. 2019. dEFEND: Explainable fake news detection. In Proceedings of the 25th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining, KDD '19, pages 395–405, New York, NY, USA. Association for Computing Machinery.

Kai Shu, Deepak Mahudeswaran, Suhang Wang, Dongwon Lee, and Huan Liu. 2020. Fakenewsnet: A data repository with news content, social context, and spatiotemporal information for studying fake news on social media. Big Data, 8(3):171–188.

Cagri Toraman, Oguzhan Ozcelik, Furkan Sahinuc, and Fazli Can. 2024. MiDe22: An annotated multi-event tweet dataset for misinformation detection. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 11283–11295, Torino, Italia. ELRA and ICCL.

Bibek Upadhayay and Vahid Behzadan. 2022. Hybrid deep learning model for fake news detection in social networks (student abstract). In Proceedings of the AAAI Conference on Artificial Intelligence, volume 36, pages 13067–13068.

William Yang Wang. 2017. "liar, liar pants on fire": A new benchmark dataset for fake news detection. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 422–426, Vancouver, Canada. Association for Computational Linguistics.

Weizhe Yuan, Graham Neubig, and Pengfei Liu. 2021. BARTscore: Evaluating generated text as text generation. In Advances in Neural Information Processing Systems, volume 34, pages 27263–27277. Curran Associates, Inc.

Rowan Zellers, Ari Holtzman, Hannah Rashkin, Yonatan Bisk, Ali Farhadi, Franziska Roesner, and Yejin Choi. 2019. Defending against neural fake news. In Advances in Neural Information Processing Systems, volume 32.

Yuheng Zha, Yichi Yang, Ruichen Li, and Zhiting Hu. 2023. AlignScore: Evaluating factual consistency with a unified alignment function. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 11328–11348, Toronto, Canada. Association for Computational Linguistics.

Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2020. BERTscore: Evaluating text generation with BERT. In International Conference on Learning Representations.

Jiawei Zhou, Yixuan Zhang, Qianni Luo, Andrea G Parker, and Munmun De Choudhury. 2023. Synthetic lies: Understanding AI-generated misinformation and evaluating algorithmic and human solutions. In Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems, CHI '23, New York, NY, USA. Association for Computing Machinery.

Runtao Zhou, Guangya Wan, Saadia Gabriel, Sheng Li, Alexander J Gates, Maarten Sap, and Thomas Hartvigsen. 2025. Disparities in llm reasoning accuracy and explanations: A case study on african american english. arXiv preprint arXiv:2503.04099.

Caleb Ziems, Jiaao Chen, Camille Harris, Jessica Anderson, and Diyi Yang. 2022. VALUE: Understanding dialect disparity in NLU. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3701–3720, Dublin, Ireland. Association for Computational Linguistics.

Caleb Ziems, William Held, Jingfeng Yang, Jwala Dhamala, Rahul Gupta, and Diyi Yang. 2023. Multi-VALUE: A framework for cross-dialectal English NLP. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 744–768, Toronto, Canada. Association for Computational Linguistics.

## A Quality Metrics and Thresholds

We evaluate dialect transformation quality using standard automatic evaluation metrics and a novel Feature Accuracy measure. Table 11 provides detailed descriptions of each metric and its interpretation for dialect transformation evaluation.

Feature Accuracy Computation. Feature Accuracy combines LLM-as-a-Judge with direct retrieval from the eWAVE static database. The pipeline operates as follows: (1) LLM identifies all changes between original and transformed text; (2) LLM validates each change against 235 eWAVE features; (3) LLM checks dialect appropriateness using eWAVE's A/B/C/D attestation ratings; (4) LLM flags semantic errors. We compute two accuracy measures:

p14-01.png

p14-02.png

where eWAVE Accuracy measures whether identified features exist in any dialect, and Dialect Accuracy measures whether features are correct for the target dialect specifically.

eWAVE Attestation Ratings. The A/B/C/D ratings from eWAVE indicate how characteristic a feature is for a specific dialect:

Filtering Thresholds. Table 13 provides the complete filtering thresholds with rationale and pass rates.

## B Dialect Inventory

D-CUBE covers 50 English dialects derived from the Electronic World Atlas of Varieties of English (eWAVE). Table 14 presents the complete inventory organized by geographic region.

## C Multi-VALUE Linguistic Features

Multi-VALUE implements 189 morphosyntactic transformation rules organized across 12 grammatical categories derived from eWAVE. Table 15 summarizes the categories and representative features.

## D Per-Dialect Quality Metrics

Table 16 presents the complete pass rates for all 50 dialects after D-PURIFY filtering.

Tables 17 and 18 present the complete per-dialect quality metrics for human-written and AI-generated content respectively.

## E D-PURIFY Validation Examples

We provide examples demonstrating that D-PURIFY filtering correctly identifies transformation quality across the DiffLib spectrum. These examples from Newfoundland English illustrate how the automatic metrics capture meaningful dialectal variation.

## E.1 DiffLib = 1.0 (No Transformation)

When DiffLib equals 1.0, the text is completely unchanged—no dialect features were applied. D-PURIFY correctly filters these samples as they provide no dialectal variation for evaluation.

p15-01.png

Table 11: Quality metric descriptions and interpretations for dialect transformation evaluation.

p15-02.png

Table 12: eWAVE attestation ratings and their interpretation for Feature Accuracy computation.

p15-03.png

Table 19: Examples where no dialect transformation occurred (DiffLib = 1.0). These samples are correctly filtered by D-PURIFY.

## E.2 DiffLib ≈ 0.5-0.7 (Moderate Transformation)

Moderate DiffLib scores indicate balanced transformations that introduce dialectal features while preserving overall structure and meaning.

p15-04.png

Table 20: Moderate transformations (DiffLib 0.5–0.7) showing balanced dialectal feature application.

## E.3 DiffLib < 0.3 (Extensive Transformation)

Low DiffLib scores indicate substantial morphosyntactic restructuring. While these preserve semantic content, the extensive surface changes may challenge SAE-trained evaluation metrics.

p15-05.png

Table 21: Extensive transformations (DiffLib < 0.3) with substantial morphosyntactic restructuring.

## E.4 Observed Dialect Features

Table 22 summarizes the eWAVE-documented Newfoundland English features observed in the transformed examples, demonstrating that Multi-VALUE applies authentic linguistic patterns.

p16-01.png

Table 13: D-PURIFY filtering thresholds with pass rates and cumulative sample loss. Lenient thresholds preserve dialectal diversity.

p16-02.png

Table 22: eWAVE-documented Newfoundland English features observed in transformed samples, validating Multi-VALUE's linguistic authenticity.

These examples demonstrate that D-PURIFY's automatic metrics effectively distinguish between (1) unchanged samples requiring filtering, (2) moderate transformations with balanced feature application, and (3) extensive transformations that preserve meaning despite substantial surface changes. The observed features align with eWAVE documentation, confirming Multi-VALUE's linguistic validity.

## F Case Study: SAE-Adjacent Dialect Filtering Patterns

We observe a counterintuitive pattern in D-PURIFY pass rates: dialects that are linguistically closer to Standard American English exhibit lower pass rates than more distant varieties. This section investigates this phenomenon using Chicano English and Southeast England English as case studies.

## F.1 The SAE-Adjacency Paradox

Table 23 compares pass rates between SAE-adjacent and SAE-distant dialect groups.

p16-03.png

Table 23: Average D-PURIFY pass rates by dialect proximity to SAE. SAE-adjacent dialects show systematically lower pass rates.

## F.2 Hypothesis: Subtle Deviations as "Errors"

We hypothesize that SAE-trained evaluation metrics interpret subtle morphosyntactic deviations as errors rather than dialectal features. Consider the following transformations:

## Chicano English (Pass Rate: 71.4%)

Original: "The vaccine has been proven safe and effective in clinical trials."

Transformed: "The vaccine has been proven safe and effective in clinical trials, you know."

Feature: Discourse marker insertion ("you know")

Issue: Minimal surface change; metrics may flag as near-duplicate

## Southeast England English (Pass Rate: 72.7%)

Original: "Scientists say the new variant spreads more quickly than previous strains."

Transformed: "Scientists say the new variant spreads more quick than previous strains."

Feature: Adjective for adverb ("quick" for "quickly")

Issue: Single-word change penalized as grammatical error by SAE metrics

## Hong Kong English (Pass Rate: 99.5%)

Original: "The government announced new restrictions yesterday."

Transformed: "The government have announced new restrictions yesterday one."

Feature: Subject-verb agreement variation + sentence-final particle

Issue: Clearly distinct; metrics recognize as valid variation

## F.3 Evidence from Metric Distributions

Chicano English clusters near 1.0 on DiffLib (minimal change), triggering the upper-bound filter (DiffLib ≤ 0.99), while Hong Kong English shows greater surface divergence that passes filtering. This pattern suggests that SAE-adjacent dialects with subtle features are disproportionately filtered due to near-duplicate detection rather than quality issues.

## F.4 Implications for Dialect Robustness Evaluation

This analysis reveals a fundamental tension in dialect corpus construction:

1. SAE-trained metrics encode SAE grammatical norms, treating deviations as errors rather than valid variation.

2. SAE-adjacent dialects suffer disproportionately because their subtle features are interpreted as noise or mistakes.

3. Strict filtering would create SAE-biased benchmarks by systematically excluding varieties closest to SAE.

Our lenient thresholds preserve the full spectrum of dialectal variation, enabling evaluation of detector robustness across both SAE-adjacent and SAE-distant varieties. This design choice is itself a methodological contribution: future dialect benchmarks should consider metric bias when setting quality thresholds.

## F.5 Feature Coverage Analysis

Table 24 presents feature detection rates across the dataset.

p17-01.png

Table 24: Feature detection rates before and after D-PURIFY filtering. Retention improves feature coverage slightly, indicating filtered samples had fewer valid dialect features.

This case study demonstrates that D-PURIFY pass rates reflect metric bias rather than transformation quality, supporting our decision to adopt lenient thresholds that preserve dialectal diversity across the full SAE-distance spectrum.

## G Implementation Details

This appendix provides training configurations, computational resources, and hyperparameters for reproducibility.

Data Splits. We employ stratified splitting across all experiments, stratifying by label, content type (human/AI), and source dataset. Train/validation/test splits follow an 80/10/10 ratio, with identical test sample UUIDs used across SAE baseline and dialectal evaluations to ensure fair comparison.

Fine-tuning Configuration. All transformer encoders are fine-tuned using AdamW optimizer with learning rate 2 × 10⁻⁵, batch size 16, and early stopping with patience of 3 epochs based on validation F1. Maximum sequence length is set to 512 tokens. Traditional deep learning models (BiGRU, TextCNN, dEFEND) use their original published hyperparameters with learning rate 1 × 10⁻³.

Zero-shot Prompting. For zero-shot evaluation, we use the following prompt template:

p17-02.png

Temperature is set to 0 for deterministic outputs. Models returning responses outside {"real", "fake"} are marked as abstentions and excluded from F1 computation but counted toward abstention rate analysis.

## Evaluation Regimes.

SQ1 (Unseen): Train on SAE, test on SAE baseline and 50 dialectal variants. Three scenarios: Human-only, AI-only, Human+AI (Both).

SQ2 (Seen): Two variants—Dialect-only: sample one dialect × one content type per UUID from transformed columns; SAE+Dialect: sample from all columns including SAE.

SQ3 (Cross-dialectal): Train on single dialect, test on 49 others. Total: 2,450 train-test pairs per model (50 × 49).

SQ4 (Architecture): Compare fine-tuned transformers, fine-tuned traditional DL, and zero-shot decoders on identical test sets.

Computational Resources. Experiments were conducted on NVIDIA A100 80GB GPUs. Fine-tuning each transformer encoder requires approximately 2–4 hours per training scenario. Zero-shot evaluation of all 50 dialects requires approximately 8–12 hours per model depending on inference speed. The complete experimental pipeline, including all SQ1–SQ4 evaluations across 16 models, required approximately 1,200 GPU-hours.

## H SQ1: Full Per-Dialect Results

Tables 25, 26, and 27 present F1 scores for all 50 dialects across the three content scenarios (Human, AI, Both), organized by geographic region. Models are trained exclusively on SAE content and evaluated on dialectal variants never encountered during training.

## I SQ2: Training Regime Analysis

Table 28 provides detailed per-dialect results comparing the three training regimes across all 50 dialects for a representative subset of models.

p18-01.png

Table 28: SQ2: Training regime impact by model category. Values show mean F1 (%) across 50 dialects with standard deviation in parentheses.

†Multilingual pre-training. § Catastrophic failure (mean F1 < 90%). Standard deviation computed across 50 dialects.

## Key Observations.

Transformer recovery: RoBERTa-Large recovers from 87.3% (Unseen) to 97.1% (Dia-Only), demonstrating that catastrophic failures can be mitigated through dialectal training data.

XLM-R persistent failure: XLM-RoBERTa fails across all regimes (max 85.4%), suggesting fundamental architectural sensitivity to dialectal variation that cannot be addressed through training alone.

Traditional DL degradation: BiGRU, TextCNN, and dEFEND show performance drops of 4–7% when trained without SAE anchoring, indicating these architectures benefit from standard English as a regularization signal.

Multilingual robustness: mDeBERTa and mBERT maintain consistent performance (±0.2%) across all regimes, suggesting multilingual pre-training provides inherent dialectal resilience.

## J SQ3: Cross-Dialectal Transfer Matrix

## J.1 Full 50×50 Transfer Matrix

Table 29 presents the complete cross-dialectal transfer matrix showing F1 scores when training on one dialect (rows) and testing on another (columns). This matrix represents 2,450 unique train-test pairs evaluated using mDeBERTa.

p19-01.png

Table 14: Complete inventory of 50 English dialects in D-CUBE from Multi-VALUE transformation (Ziems et al., 2023) organized by geographic region. # Feat. = number of implemented features; % Feat. = proportion of dialect's catalogued eWAVE features implemented; # Val. = number of validated features; % Val. = proportion validated; # Total = samples after preprocessing; # Pass = samples passing quality thresholds; % Pass = pass rate. Quality thresholds: BERTScore > 0.50, BARTScore ≥ -7.5, METEOR ≥ 0.40, ROUGE-L ∈ (0.01, 1.0), DiffLib ∈ [0.01, 0.99], BLEU > 0.01. All dialects achieve ≥80% feature implementation and >51% validation.

p20-01.png

Table 15: Multi-VALUE grammatical categories and representative features derived from eWAVE.

p20-02.png

Table 16: Complete D-PURIFY pass rates for all 50 dialects, sorted by pass rate. SAE-adjacent dialects cluster at the bottom, suggesting metric bias against subtle morphosyntactic deviations.

p21-01.png

Table 17: Per-dialect quality metrics for human-written content. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Feature Accuracy.

p22-01.png

Table 18: Per-dialect quality metrics for AI-generated content. BERT=BERTScore, BART=BARTScore, Align=AlignScore, ROUGE=ROUGE-L, FeatAcc=Feature Accuracy.

p23-01.png

Table 25: SQ1 Human Content: F1 (%) by dialect and region. Models trained on SAE human content only. ∆ = Dialect Avg − SAE baseline.

p24-01.png

Table 26: SQ1 AI Content: F1 (%) by dialect and region. Models trained on SAE AI content only. AI content shows uniformly high performance with minimal variance.

Note: AI content shows uniformly high performance across all dialects with minimal variance (range 0.3–0.4%), indicating that AI-generated artifacts are preserved through dialectal transformation.

p25-01.png

Table 27: SQ1 Both (Human+AI) Content: F1 (%) by dialect and region. Models trained on SAE mixed content. §Catastrophic failure (F1 < 70%).

§ Catastrophic failure: RoBERTa-Large (67.3% avg, ∆ = -20.0) and XLM-RoBERTa (30.2% avg, ∆ = -33.1) show severe degradation on mixed human-AI content when trained on SAE only. All other models maintain stable performance (|∆| < 3%).

p26-01.png

Table 29: RQ2: Cross-dialectal Transfer Matrix (F1 %). Rows = training dialect; Columns = test dialect. Diagonal (-) = same dialect. Best: SE→Nfld (99.51%); Worst: Cam→Pak (79.4%).

p27-01.png

Table 30: SQ3: Cross-dialectal transfer statistics (mDeBERTa).

## J.2 Transfer Statistics Summary

Table 30 provides aggregate statistics from the cross-dialectal transfer matrix.

## K SQ4: Full Zero-Shot Results

Table 31 presents F1 scores for all six zero-shot decoder models across 50 dialects, organized by geographic region.

## K.1 Zero-Shot Abstention Analysis

Table 32 analyzes abstention rates (responses outside valid labels) for zero-shot models.

p27-02.png

Abst. = abstention rate; Prec. = precision on valid responses; Rec. = recall accounting for abstentions. High abstention in Qwen and Llama-3.2 models suggests instruction-following brittleness on dialectal inputs.

Table 32: Zero-shot model abstention analysis.

## Failure Mode Analysis.

Llama-3.2-1B: Near-total abstention (98%) with responses typically being lengthy explanations rather than binary labels, indicating fundamental instruction-following failure on dialectal inputs.

Qwen3-8B/4B: High abstention (58–64%) with responses often including hedging phrases ("I cannot determine...") or requests for additional context, suggesting the models perceive dialectal text as ambiguous.

Mistral-7B: Lowest abstention (2%) and highest F1 (78.3%), demonstrating more robust instruction-following across dialects.

Regional patterns: All zero-shot models show highest performance on SAE-adjacent dialects (Chicano, SE England, Channel Islands) and lowest on feature-rich varieties (Pure Fiji, Aboriginal, Jamaican).

## L Extended Discussion and Deployment Implications

This appendix extends the discussion in §7, providing detailed deployment implications, mechanism analyses, and actionable recommendations.

## L.1 Deployment Implications

Our findings have several implications for deploying disinformation detection systems across linguistically diverse populations:

Human Content Vulnerability. The consistent 1.5–3.6% F1 degradation on human-written dialectal content suggests that detection systems may systematically disadvantage communities using non-standard English varieties. This disparity could manifest as higher false negative rates for misinformation targeting these communities.

Architecture Selection. Fine-tuned transformer encoders, particularly those with multilingual pre-training (mDeBERTa, mBERT), demonstrate superior dialectal robustness compared to zero-shot LLMs. Organizations deploying detection systems should prioritize fine-tuned models over zero-shot approaches when serving diverse linguistic populations.

Training Data Composition. Counter to intuition, including SAE data in training provides no benefit and may harm dialectal generalization for transformer models. Practitioners should consider dialect-diverse training sets without overrepresenting standard varieties.

Model Failure Modes. The catastrophic failures observed in RoBERTa-Large, XLM-RoBERTa-Large (on mixed content), and smaller zero-shot models (Llama-3.2-1B) underscore the importance of thorough dialectal evaluation before deployment. Models that perform well on SAE benchmarks may fail unpredictably on dialectal inputs.

Cross-Dialectal Transfer. The transfer matrix reveals that certain dialects (Aboriginal English, Australian Vernacular, Manx English) serve as excellent training sources with high transfer-out performance, while others (Orkney & Shetland, Pakistani English) are particularly challenging targets. This asymmetry should inform data collection and augmentation strategies.

## L.2 Recommendations for Practitioners

Our findings yield five actionable recommendations for equitable deployment of disinformation detection systems.

(R1) Prefer multilingual encoders. Models with multilingual pre-training (mDeBERTa, mBERT) consistently exhibit superior dialectal robustness. mDeBERTa achieves 97.2% average F1 across 2,450 cross-dialectal transfer pairs with only 2.0% range, compared to catastrophic failures in monolingual alternatives (§6.3).

(R2) Adopt dialect-diverse fine-tuning without SAE anchoring. Dialect-only training recovers catastrophic failures (RoBERTa: 87.3% → 97.1%) and matches or exceeds SAE-anchored training for transformers. Including SAE data provides no benefit and may induce feature collapse toward standard patterns (§6.2).

(R3) Conduct pre-deployment dialectal auditing. We release D-CUBE and evaluation scripts to enable systematic testing across 50 dialects before deployment. Organizations should establish minimum performance thresholds across dialect families, not just aggregate metrics.

(R4) Avoid zero-shot LLMs for content moderation. Zero-shot decoders are unsuitable for dialectally robust detection, with performance gaps of 18–97 F1 points compared to fine-tuned alternatives and abstention rates up to 98% on dialectal inputs (§6.4).

(R5) Monitor dialectal performance longitudinally. Retraining on new SAE-dominant data may reintroduce dialectal bias. Continuous evaluation against dialectal benchmarks should be integrated into model update pipelines.

## L.3 Extended Mechanism Analysis

Why Does Human Content Degrade? Human-written disinformation detection models learn stylistic signatures (e.g., sensationalism, emotional language, source attribution patterns) that correlate with veracity in SAE training data. Dialectal transformation disrupts these surface-level cues while preserving semantic content, causing models to lose discriminative signal. In contrast, AI-generated text contains statistical artifacts (token distribution anomalies, repetition patterns) that persist through rule-based dialectal transformation.

Why Do RoBERTa and XLM-R Fail Catastrophically? The catastrophic failures on mixed content (-20% and −33% ∆) suggest these models develop brittle decision boundaries that conflate dialectal features with content-type signals. When presented with dialectal text containing both human and AI samples, the models appear to misclassify based on dialectal markers rather than veracity cues. This failure mode does not appear in multilingual models, suggesting that cross-lingual pre-training induces more robust feature representations.

Transfer Asymmetry Mechanisms. The observation that some dialects (Scottish, Welsh) transfer out poorly but are easy targets suggests these varieties contain distinctive features that (a) do not generalize to other dialects but (b) are easily recognized when encountered. Conversely, feature-rich dialects like Aboriginal English (89 features) may provide diverse training signal that covers the feature space of many target dialects.

Zero-Shot Failure Patterns. High abstention rates in Qwen (64%) and Llama-3.2-1B (98%) indicate that dialectal inputs trigger uncertainty responses rather than classification attempts. This suggests instruction-tuned models have learned implicit expectations about input text distributions that exclude non-standard varieties—a form of linguistic bias embedded during RLHF training.

## M Per-Dialect False Positive and False Negative Analysis

We analyze asymmetric harm patterns across dialects by decomposing detection errors into false positives (FPR, real content flagged as fake, indicating over-flagging of legitimate dialectal speech) and false negatives (FNR, fake content missed as real, indicating under-protection from disinformation). For each dialect, we compute ∆FPR = FPR<sub>dialect</sub> − FPR<sub>SAE</sub> and ∆FNR = FNR<sub>dialect</sub> − FNR<sub>SAE</sub>, classifying dialects as over-flagged when ∆FPR > ∆FNR and under-protected when ∆FNR > ∆FPR. We report F+ (= FPR) and F- (= FNR) in the tables below; values marked † are estimated from reported F1 scores and are pending recomputation.

## M.1 SQ1: Unseen Dialects

Tables 34, 35, and 36 present per-dialect F+ and F− for models trained exclusively on SAE and evaluated on 50 dialectal variants across the three content scenarios. Human-written content (Table 34) shows a predominantly under-protection pattern (33/50 dialects), with modest error increases across both dimensions (avg ∆F+ = +0.6%, avg ∆F- = +1.4%). AI-generated content (Table 35) inverts this pattern entirely: all 50 dialects are over-flagged, with dialectal transformation increasing false positives while AI-generated signals remain detectable (∆F- = -2.7%). Mixed content (Table 36) is dominated by catastrophic under-protection in RoBERTa and XLM-R, which miss 27–29% more disinformation on dialectal content than on SAE, rendering all 50 dialects under-protected.

## M.2 SQ2: Dialect-Aware Training

Tables 37 and 38 compare two training strategies: dialect-only (without SAE) and SAE-anchored (with SAE). Dialect-only training (Table 37) shifts the dominant pattern to over-flagging (43/50 dialects; avg ∆F+ = +4.7%), though XLM-R and dEFEND remain under-protective. SAE-anchored training (Table 38) amplifies over-flagging to all 50 dialects (avg ∆F+ = +11.3%), driven by dEFEND (∆F+ = +43.5%). Critically, four models (RoBERTa, mBERT, CT-BERT, and dEFEND) completely reverse their bias direction between the two strategies, demonstrating that training composition determines which communities are harmed, not merely how much.

## M.3 SQ4: Cross-Architecture Generalization

Tables 39 and 40 compare fine-tuned encoders and zero-shot LLMs. Fine-tuned models (Table 39) mirror the SQ1 unseen pattern (16/50 over-flagged, 34/50 under-protected), confirming that fine-tuned architectures produce moderate, balanced errors. Zero-shot LLMs (Table 40) show universal over-flagging across all 48 evaluated dialects (avg ∆F+ = +8.3%), but the underlying cause varies: Qwen3-4B aggressively over-flags (F+ = 24.2%) while maintaining moderate detection (F- = 21.9%), whereas Mistral-7B exhibits near-total detection failure (F- = 99.3%), providing virtually no disinformation protection for dialectal communities.

p29-01.png

Table 33: Asymmetric harm summary across all evaluation regimes and conditions. # Over = dialects where ∆FPR > ∆FNR (over-flagged); # Under = dialects where ∆FNR > ∆FPR (under-protected). Full per-dialect results in Appendix M.

## N Qualitative Error Analysis

To complement the quantitative FPR/FNR analysis (Appendix M), we conduct a qualitative examination of model errors to identify the linguistic mechanisms through which dialectal transformation induces false positives (over-flagging) and false negatives (under-protection). We extract all dialect-induced errors, defined as cases where the SAE baseline prediction is correct but the dialectal prediction is wrong, yielding 27,020 false positives and 4,169 false negatives across eight fine-tuned models and 50 dialects (SQ1 unseen regime, human content). We further examine confidence patterns to assess whether errors reflect model uncertainty or confident misclassification.

## N.1 Taxonomy of Dialectal Failure Mechanisms

Table 41 presents a taxonomy of six recurring linguistic mechanisms that induce classification errors in disinformation detection. These mechanisms are not mutually exclusive; a single dialectal transformation may trigger multiple mechanisms simultaneously.

## N.2 Representative Error Examples

Tables 42 and 43 present representative false-positive and false-negative examples from fine-tuned disinformation detectors, illustrating how each failure mechanism operates on real content from the CoAID, F³, LIAR, and MMCOVID datasets.

## N.3 Error Distribution Across Models and Dialects

Table 44 summarises how dialect-induced errors distribute across fine-tuned models. dEFEND produces the most false positives (6,094; 22.5% of all FPs), while TextCNN produces the most false negatives (1,036; 24.9% of all FNs). DeBERTa and XLM-R produce zero dialect-induced errors because their degenerate single-class predictions are equally wrong on both SAE and dialectal content (Section N.4). Notably, false positives outnumber false negatives by 6.5:1 overall, indicating that the dominant harm pattern in disinformation detection is over-flagging authentic dialectal content rather than missing dialectal disinformation.

p30-01.png

Table 44: Distribution of dialect-induced errors across fine-tuned models (SQ1 unseen, human content). Only errors where the SAE baseline is correct are counted, isolating the effect of dialectal transformation. FP = authentic content flagged as disinformation; FN = disinformation evading detection.

Table 45 shows the five dialects most affected by each error type. Fiji (Basilectal) ranks highest for false positives (1,294), reflecting the substantial morphosyntactic distance from SAE. The over-flagging pattern disproportionately affects African American (Rural AAVE, Earlier AAVE), Caribbean (Bahamian, Jamaican), and African (Black S. African) varieties, communities already subject to disproportionate content moderation.

p30-02.png

Table 45: Top five dialects by number of dialect-induced false positives (over-flagged) and false negatives (under-protected) across all eight non-degenerate fine-tuned models.

The false-positive errors split sharply by data source: Twitter posts account for 71.7% (19,387/27,020) of all false positives, while news articles account for the remaining 28.3%. This asymmetry likely reflects the shorter, more informal nature of tweets, where dialectal features constitute a larger proportion of the total text and thus have greater impact on model representations. False negatives concentrate in MMCOVID (2,440; 58.5%) and LIAR (1,334; 32.0%), suggesting that political fact-check claims and COVID-related misinformation are particularly vulnerable to dialectal evasion.

## N.4 Fine-Tuned Model Confidence on Errors

We examine prediction confidence for fine-tuned models to assess whether dialectal errors are uncertain (low confidence, potentially correctable with calibration) or confidently wrong (high confidence, indicating fundamental representation failure). Table 46 reports average confidence on dialect-induced errors and the percentage of errors made with >0.95 confidence.

p30-03.png

Table 46: Average confidence (c̄) and percentage of high-confidence errors (HC%, conf > 0.95) for dialect-induced false positives and false negatives. Only errors where the SAE baseline is correct are included.

Table 46 reveals that the vast majority of dialect-induced errors are made with high confidence: 81.4% of all false positives and 75.5% of all false negatives exceed the 0.95 confidence threshold. Three patterns emerge:

Confidently wrong transformers. RoBERTa, mBERT, and BERT-Large make over 95% of their dialect-induced errors with >0.95 confidence. RoBERTa is the most extreme case: 99.5% average FP confidence and 99.8% average FN confidence, meaning the model is near-certain in its incorrect classifications. This rules out simple calibration or threshold-tuning as remedies; the model's internal representations fundamentally encode dialectal features as class-discriminative signals.

Confidence directionality. CT-BERT shows that 75.1% (1,956/2,603) of its dialect-induced errors are made with higher confidence on the dialect input than on the SAE input. This suggests that dialectal features do not merely inject noise but actively reinforce incorrect decision patterns for certain architectures.

Model-specific vulnerability profiles. dEFEND produces the most false positives (6,094) with moderate confidence (.933), suggesting its graph-based architecture is broadly sensitive to surface-level dialectal variation. TextCNN produces the most false negatives (1,036), with the lowest FP confidence (.905) but near-average FN confidence (.909), indicating that its character-level n-gram features are differentially affected by dialectal morphological patterns depending on the error direction.

## N.5 Summary of Qualitative Findings

1. Over-flagging dominates. Dialect-induced false positives outnumber false negatives 6.5:1 (27,020 vs. 4,169). The primary harm is that authentic dialectal speech, including legitimate public health information and political discourse, is systematically flagged as disinformation.

2. Morphological markers are the primary trigger. The most frequent false-positive mechanism is dialectal morphology: plural them-suffixing, a-prefixing, and non-standard determiner use create surface tokens that models have learned to associate with fabricated content, likely because such patterns are absent from SAE-dominated training data.

3. Short-form content is most vulnerable. Twitter posts account for 71.7% of false positives despite representing only 33% of the test data. In shorter texts, dialectal features constitute a larger fraction of total tokens, amplifying their influence on model representations.

4. Morphosyntactically distant dialects are most affected. Fiji (Basilectal), Rural AAVE, and Bahamian English rank highest for over-flagging, while closer varieties (SE England, Chicano) show fewer errors, consistent with a linguistic-distance gradient.

5. Errors are confidently wrong, not uncertain. 81.4% of false positives and 75.5% of false negatives are made with >0.95 confidence. RoBERTa achieves 99.5% mean confidence on false positives, ruling out calibration-based fixes and indicating that dialectal features are encoded as class-discriminative in the learned representations.

6. Disinformation evasion targets specific domains. False negatives concentrate in political fact-checking (LIAR, 32.0%) and COVID misinformation (MMCOVID, 58.5%), with TextCNN as the most vulnerable model (24.9% of all FNs). This suggests that dialectal transformation of topical disinformation can exploit domain-specific detection heuristics.

## O Prompt Variant and Few-Shot ICL Analysis

To assess whether the zero-shot brittleness reported in §6.4 reflects a prompt artifact or a structural limitation, we evaluate four prompt templates and four in-context learning (ICL) conditions across three models and five representative dialects.

## O.1 Experimental Setup

Models. We evaluate Llama-3.2-3B-Instruct, Gemma-3-1B-IT, and Llama-3.2-1B-Instruct, spanning 1B–3B parameters. These models represent the class of small, deployable LLMs most likely to be used in resource-constrained content moderation pipelines.

Dialects. Five dialects selected to span the morphosyntactic diversity spectrum: Acrolectal Fiji English (most morphosyntactically distant), Rural AAVE (most over-flagged in fine-tuned evaluation), Singlish (most under-protected), Aboriginal English (heavy morphological marking), and Indian English (largest speaker population).

Prompt Templates. Table 47 presents the four zero-shot prompt variants. All use the same output format constraint (single-word classification) except P3 (chain-of-thought), which elicits step-by-step reasoning before a final answer.

Few-Shot ICL Conditions. Using P1 (Original) as the base template, we evaluate four ICL configurations:

P1-2S / P1-5S: 2-shot and 5-shot with SAE exemplars (balanced real/fake).

P1-2D / P1-5D: 2-shot and 5-shot with dialect-matched exemplars (same source content as SAE exemplars, transformed into the target dialect via Multi-VALUE).

Exemplars are drawn from the training set with a fixed random seed for reproducibility. SAE and dialect-matched exemplars use identical source content, isolating linguistic form as the only variable. Mid-length examples (50–150 tokens) are selected for context efficiency.

## O.2 Prompt Variant Results

Table 48 reports F1 scores across the four prompt templates. SAE baselines for Gemma-3-1B and Llama-3.2-1B are taken from the full SQ4 evaluation (Table 31); the Llama-3.2-3B SAE baseline (81.1%) is obtained from our experimental run under the same conditions.

## O.3 Few-Shot ICL Results

Table 49 reports F1 scores across ICL conditions. All use the P1 (Original) base template to isolate the effect of exemplars from prompt wording.

## O.4 Analysis

Three findings emerge from these experiments:

Prompt variation does not resolve dialectal brittleness. Across all three models, no prompt template achieves reliable dialectal performance. The best zero-shot configuration (Gemma-3-1B with P2: Simplified) reaches only 65.0% average dialect F1 (∆ = -10.7 from SAE), well below the 90%+ thresholds achieved by fine-tuned models in SQ1–SQ3. Llama-3.2-3B shows even larger gaps, with ∆ ranging from −43.4 (CoT) to −74.4 (role-based). The role-based prompt (P4) consistently produces the worst results across all models, suggesting that expert framing increases sensitivity to dialectal surface forms. Llama-3.2-1B remains at 0.0% F1 for 6 of 8 configurations; its apparent P3 "success" (66.7%) is degenerate, with Recall = 1.0 across all dialects indicating it classifies every input as fake. These results confirm that the zero-shot brittleness reported in §6.4 is robust across prompting strategies, not an artifact of a single template.

SAE exemplars help; dialect-matched exemplars hurt. For Llama-3.2-3B, 2-shot SAE exemplars produce the largest improvement, raising average dialect F1 from 18.1% to 62.3% (∆ narrows from −63.0 to −18.8). However, dialect-matched exemplars using identical source content worsen the gap to ∆ = -57.3 (23.8% avg F1), 38.5 points below the SAE-exemplar condition. This asymmetry persists for Gemma-3-1B (2-shot SAE: ∆ = -12.3 vs. 2-shot dialect: ∆ = -34.0). The finding is counterintuitive: providing dialectal exemplars should familiarize the model with dialectal forms, yet the models cannot effectively process dialectal exemplars, revealing that the comprehension deficit extends beyond test inputs to in-context exemplars themselves. Llama-3.2-1B shows complete instruction-following failure (0.0% F1) across all ICL conditions, indicating that few-shot exemplars cannot rescue fundamentally inadequate dialectal comprehension.

Performance remains far below fine-tuned baselines. Even the best prompting configuration (Llama-3.2-3B with P1-2S: 62.3%, ∆ = -18.8) falls 30+ F1 points below fine-tuned transformers evaluated under comparable conditions in SQ1 (e.g., mDeBERTa: 97.2%). Across all models, no configuration eliminates the dialectal gap: ∆ ranges from −10.7 (Gemma-3-1B, P2) to −74.4 (Llama-3.2-3B, P4). This persistent degradation reinforces Recommendation R4 (§7): zero-shot LLMs remain unsuitable for dialectally robust content moderation regardless of prompting strategy.

p33-01.png

Table 31: SQ4 Zero-Shot ICL: F1 (%) by dialect and region for all decoder models. ▲Best dialect for model. ▼Worst dialect for model.

Note: Llama-3.2-1B achieves near-zero F1 across all dialects due to 98% abstention rate (responses outside {"real", "fake"}). Qwen3-8B shows 64% abstention, explaining low F1 despite moderate precision when responding.

p34-01.png

Table 34: SQ1 Human Content: Per-dialect false positive rate (F+) and false negative rate (F-), in %. Models trained on SAE human content only. F+ = FPR (real flagged as fake; over-flagging); F- = FNR (fake missed as real; under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB† = DeBERTa, XLM† = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimated from F1; pending recomputation.

Note: AI content shows uniformly high performance with minimal dialectal variance. All dialects exhibit over-flagging (∆F+ > 0) relative to SAE, consistent with dialectal features triggering false positives on AI-generated content.

p35-01.png

Table 35: SQ1 AI Content: Per-dialect F+ and F- (%) for fine-tuned models trained on SAE AI content. F+ = FPR (over-flagging); F- = FNR (under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. All values estimated from F1; pending recomputation.

p36-01.png

Table 36: SQ1 Mixed (Human+AI) Content: Per-dialect F+ and F- (%) for models trained on SAE mixed content. F+ = FPR (over-flagging); F- = FNR (under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. §Catastrophic failure: RoB and XLM exhibit F- > 45% on dialects, indicating near-total failure to detect AI-generated fake content. All values estimated from F1; pending recomputation.

Note: § RoBERTa (F- 45.9-53.9%) and XLM-R (F- 80.1-85.3%) exhibit catastrophic under-protection on dialectal mixed content, missing the vast majority of AI-generated fakes while maintaining low F+. This asymmetry represents a severe safety gap: dialect speakers receive virtually no protection from AI-generated disinformation.

Note: Dialect-only training shifts errors toward over-flagging (high F+) for most models. XLM-R shows substantial under-protection (avg F- ≈ 23%), consistent with its failure mode (F1 = 85.4%). Compare with Table 38 to assess how SAE anchoring reshapes bias direction.

p37-01.png

Table 37: SQ2 Dialect-Only Training: Per-dialect F+ and F- (%) for models trained on dialectal data without SAE anchoring. F+ = FPR (over-flagging); F- = FNR (under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimated from F1; pending recomputation.

p38-01.png

Table 38: SQ2 SAE-Anchored Training: Per-dialect F+ and F- (%) for models trained on SAE + dialectal data. F+ = FPR (over-flagging); F- = FNR (under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimated from F1; pending recomputation.

Note: SAE anchoring reverses bias direction for several models vs. dialect-only training (Table 37): RoBERTa flips from over-flagging to under-protection; mBERT and dEFEND flip from under-protection to over-flagging (dEFEND reaching 45–51% F+). XLM-R shows both elevated over-flagging and under-protection (avg F-≈ 28%, F1 = 79.7%). Training composition determines which communities are harmed and how.

Note: Fine-tuned models show moderate, balanced errors with 19/50 dialects over-flagged and 31/50 under-protected (avg ∆F+ = +0.4%, avg ∆F- = +1.0%), matching the SQ1 unseen pattern (Table 34).

p39-01.png

Table 39: SQ4 Fine-Tuned Models: Per-dialect F+ and F- (%) on dialectal content. F+ = FPR (over-flagging); F-= FNR (under-protection). Model abbreviations: mDeB = mDeBERTa, RoB = RoBERTa, DeB = DeBERTa, XLM = XLM-R, mB = mBERT, CT = CT-BERT, BiG = BiGRU, CNN = TextCNN, dEF = dEFEND. †Estimated from F1; pending recomputation.

p40-01.png

Table 40: SQ4 Zero-Shot LLMs: Per-dialect F+ and F- (%). F+ = FPR (over-flagging relative to model's own SAE classification); F- = FNR (absolute miss rate on dialectal content, including abstentions). Model abbreviations: Mis = Mistral-7B, L3.1 = Llama-3.1-8B, L3.2 = Llama-3.2-1B, Q8 = Qwen3-8B, Q4 = Qwen3-4B.

Note: Zero-shot LLMs show predominantly over-flagging (48/48 dialects with ∆F+ > 0; avg ∆F+ = +8.3%). Mistral-7B exhibits near-total failure (F- ≈ 99%), providing virtually no disinformation protection. Qwen3-4B compensates with aggressive over-flagging (F+ up to 30%), effectively trading one harm for another.

p41-01.png

Figure 5: Per-model asymmetric harm across all evaluation regimes. Green dots show ∆FPR (over-flagging) and red dots show ∆FNR (under-protection) relative to the SAE baseline, with shaded regions indicating 95% confidence intervals across 50 dialects. Notable outliers include dEFEND (∆FPR = +43.5) under SAE-anchored training, RoBERTa and XLM-R (∆FNR = +27–29) under mixed content, and CT-BERT (∆FNR = -20) showing anomalous improvement under dialect-aware training. Compact summary in Figure 4.

p42-01.png

Table 41: Taxonomy of linguistic mechanisms through which dialectal transformation induces classification errors in disinformation detection. FP = false positive (over-flagging authentic content as disinformation); FN = false negative (disinformation evading detection).

p42-02.png

Table 42: Representative false-positive examples: authentic content correctly classified as real on SAE but flagged as disinformation after dialectal transformation. All examples are dialect-induced errors (SAE baseline correct, dialect prediction wrong).

p43-01.png

Table 43: Representative false-negative examples: disinformation correctly detected on SAE but missed after dialectal transformation. SAE text shown alongside the dialect and model that failed to detect it. All examples are from established fact-checking benchmarks (LIAR, MMCOVID, CoAID).

p43-02.png

Table 47: Zero-shot prompt templates. {content} is replaced with the input text at evaluation time.

p43-03.png

Table 48: Effect of prompt template on dialectal disinformation detection (F1%). SAE = Standard American English baseline. Dia. Avg = mean across five dialects. ∆ = Dia. Avg −SAE. Best zero-shot result per model in bold. † Degenerate: classifies all inputs as fake (Recall = 1.0 for all dialects).

p44-01.png

Table 49: Effect of in-context learning on dialectal disinformation detection (F1%). SAE = exemplars in Standard American English; Dia. = exemplars in the target dialect. ∆ = Dia. Avg −SAE. Best ICL result per model in bold. Llama-3.2-1B omitted: 0.0% F1 across all ICL conditions (complete instruction-following failure).
