> Source text of "AFROSCOPE: A Framework for Studying the Linguistic Landscape of Africa" by Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed, https://aclanthology.org/2026.findings-emnlp.1308/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

Sang Yun Kwon, AbdelRahim A. Elmadany, Muhammad Abdul-Mageed

**Affiliations**  
AFROSCOPE:  
A Framework for Studying the Linguistic Landscape of Africa  
Sang Yun Kwonξ  
AbdelRahim Elmadanyξ  
Muhammad Abdul-Mageedξ,λ  
ξThe University of British Columbia  
λCanada Research Chair in NLP and ML  
{skwon01@mail.,a.elmadany@,muhammad.mageed@}ubc.ca

p01-02.png

Figure 1: Overview of the AFROSCOPE framework. Dataset & Coverage constructs AFROSCOPE-DATA by aggregating multilingual datasets and metadata on language families, scripts, and domains, while applying contamination analysis to support clean evaluation. Model & Analysis fine-tunes baseline models to produce AFROSCOPE-MODELS, introduces AFROSCOPE-MIRROR for hierarchical disambiguation of closely related languages, and studies cross-lingual transfer and robustness across African languages.

## Abstract

Language Identification (LID), the task of determining the language of a given text, is a fundamental preprocessing step that shapes the reliability of downstream NLP applications. While recent work has expanded African LID, existing systems remain limited in both language coverage and fine-grained discrimination among closely related languages and varieties. We introduce AFROSCOPE, a unified framework for African LID that includes AFROSCOPE-DATA, a dataset covering 640 languages, and AFROSCOPE-MODELS, a suite of strong LID models with broad African language coverage. To address persistent confusions among closely related languages, we propose a hierarchical classification approach that leverages AFROSCOPE-MIRROR, a specialized embedding model for targeted disambiguation. This approach improves macro-F<sub>1</sub> by 1.57 points on the confusable subset compared to our best base model. We further analyze cross-lingual transfer and domain effects, showing how language-family structure, script compatibility, and domain coverage shape LID performance. We position African LID as an enabling technology for large-scale measurement of Africa's linguistic landscape in digital text and release AFROSCOPE-DATA and AFROSCOPE-MODELS online.

## 1 Introduction

Language Identification (LID), the task of determining the language of a given text, is a foundational step in curating multilingual corpora from web crawls (Penedo et al., 2025; Foroutan et al., 2026). LID errors propagate to downstream stages such as tokenization (Duvenhage et al., 2017), filtering (Grattafiori et al., 2024; Li et al., 2024), and data scheduling for multilingual pretraining (Conneau et al., 2020; de Gibert et al., 2024; Laurençon et al., 2022). Crucially, LID systems determine not only how reliably each language is predicted but also the scope of identifiable languages. If a language is out of scope, its text is either dropped or misattributed to an in-scope language, distorting corpus composition and downstream evaluation (Costa-Jussà et al., 2022; Adebara et al., 2022).

Although LID is often treated as largely solved (McNamee, 2005; Blodgett and O'Connor, 2017), recent evaluations show that performance remains uneven across languages and domains (Ojo et al., 2025; Suarez et al., 2026). LID for African languages remains especially challenging. Existing benchmarks cover only a small fraction of the continent's languages, and even within this limited coverage, performance often lags behind that of higher-resource languages. At the same time, major web-crawled corpora for African languages suffer from systematic quality issues (Kreutzer et al., 2022), including noisy or unusable text, misattributed documents (Alabi et al., 2020), and heavy concentration in religious or translated material that does not adequately reflect everyday language use (Kargaran et al., 2023). These artifacts degrade downstream performance and inflate apparent coverage—a form of representation washing (Burchell et al., 2023) that reinforces disparities in language technology (Blasi et al., 2022). Recent LID systems (Kargaran et al., 2023; Foroutan et al., 2026), including African-focused models (Adebara et al., 2022), have made important progress. However, two central gaps remain: scope, i.e., the set of African languages that can be reliably identified, and granularity, i.e., the ability to distinguish closely related languages and varieties. We address these gaps with AFROSCOPE, a unified framework for African LID. As shown in Figure 1, AFROSCOPE consists of three main contributions:

(i) Coverage-oriented data and models. We introduce AFROSCOPE-DATA, a large-scale multilingual dataset curated to expand both language and domain coverage for African LID. AFROSCOPE-DATA spans 640 languages across multiple orthographies and domains (§3), enabling a more comprehensive assessment of African LID performance, including fine-grained analysis across domains. Using AFROSCOPE-DATA, we train AFROSCOPE-MODELS, a family of LID models that outperform prior African LID baselines across our evaluation setting (§4).

(ii) Hierarchical disambiguation of closely related languages. We show that genetically related and geographically proximate languages are a major source of false positives, especially when labels correspond to closely related varieties or macrolanguage members. To address this, we introduce AFROSCOPE-MIRROR, a lightweight contrastive embedding model specialized for frequently confused language groups, and use it in a hierarchical inference procedure that performs targeted disambiguation only when fine-grained separation is needed (§6.1.1). This design improves discrimination among closely related languages while preserving broad-coverage LID.

(iii) Transfer and robustness analysis. Leveraging AFROSCOPE-DATA, we analyze LID performance by coverage and domain (§5), and study multilingual transfer effects—including positive transfer and negative interference—as a function of language family structure and script overlap (§6.2). These analyses provide practical guidance for building, evaluating, and curating robust African LID systems.

## 2 Related Works

Linguistic diversity in Africa. Africa is among the most linguistically diverse regions, spanning many language families and typological profiles (Heine and Nurse, 2000; Eberhard et al., 2021). For NLP systems, this diversity manifests in phenomena that directly stress corpus curation and LID, including rich morphology, orthographic variation, and pervasive multilingual practices such as code-switching (Ojo et al., 2025; Hussen et al., 2025). In addition, language varieties with fluid boundaries complicate labeling and evaluation (Abdulmumin et al., 2024; Alabi et al., 2025), particularly for diglossic African languages like Arabic. Recent work has responded with new resources, benchmarks, and African-focused models, which we discuss—along with related challenges—in Appendix A.1.

Data authenticity and corpus quality. Large multilingual corpora frequently contain misattributed text, ambiguous language codes, and other quality issues that disproportionately affect low-resource settings (Kreutzer et al., 2022). Prior studies of widely used multilingual resources and pipelines document systematic noise and labeling errors (Bañón et al., 2020; Schwenk et al., 2021; Xue et al., 2021), and emphasize the role of LID quality and preprocessing in mitigating such artifacts (Agarwal et al., 2023). Improving authenticity is therefore central to building reliable and culturally representative language technologies (Ojo et al., 2023; Zhong et al., 2024; Alhanai et al., 2025), motivating dataset construction that explicitly controls for coverage, domain diversity, and contamination.

p03-01.png

Figure 2: Language-resource and domain distributions for GlotLID-C, AfroLID, and AFROSCOPE-DATA. Each pair of plots shows the language distribution of sentence counts across languages (left) and the corresponding domain composition (right). AFROSCOPE-DATA reduces language imbalance and domain concentration relative to the source corpora. Domains accounting for less than 3% of a dataset are grouped under Other.

## Progress in African language identification.

Recent evaluations show that LID coverage for African languages remains narrow and performance lags substantially (Suarez et al., 2026). Despite progress from FastText-based systems (Joulin et al., 2017; Kargaran et al., 2023; Burchell et al., 2023) to African-focused transformer-based models (Adebara et al., 2022, 2023, 2024), as well as methodological advances through contrastive learning (Foroutan et al., 2026) and hierarchical approaches (Agarwal et al., 2023), targeted efforts for African LID remain necessary to address problems specific to African languages, such as domain variation and closely related varieties (Salamanca et al., 2026).

## 3 Addressing Coverage and Domain Skew: AFROSCOPE-DATA

Building robust LID systems for African languages requires data that is broad across two axes: language coverage and domain coverage. Existing resources cover only a small subset of African languages, leaving many underrepresented or entirely absent and making it difficult to measure true progress. Even among covered languages, sentence counts are highly concentrated in a small number of relatively high-resource languages (Figure 2a). Domain coverage is similarly skewed: religious texts, predominantly Bible translations, account for 73.10% and 94.70% of sentences in GlotLID (Figure 2a) and AfroLID (Figure 2b), respectively. This narrow distribution limits generalization to heterogeneous digital text, including web text, administrative documents, and transcribed speech.

To address these challenges, we curate AFROSCOPE-DATA (Figure 2c) using a strategy guided by two objectives: (i) maximizing language coverage to reduce out-of-model cousin errors (Caswell et al., 2020; Kreutzer et al., 2022), where text from an unsupported language is misattributed to the closest supported relative; and (ii) increasing domain diversity to mitigate the narrow domain concentration in available African language data.

AFROSCOPE-DATA (Table 1) spans 640 African languages across eight language families, seven scripts, and eight domains. To the best of our knowledge, AFROSCOPE-DATA provides the broadest publicly described coverage for African LID in terms of the joint number of African language labels and domain categories.

## 3.1 Data Curation and Sampling

We compile AFROSCOPE-DATA from publicly described sources, prioritizing datasets that provide sufficient provenance metadata for assigning coarse domain labels. To maximize coverage, we use GlotLID-C (Kargaran et al., 2023), AfroLID (Adebara et al., 2022), and SimbaText (Elmadany et al., 2025) as training sources, given their breadth and metadata availability (Table 1).

To mitigate language imbalance, we sample a fixed-size training corpus using temperature smoothing, following prior multilingual practice (Arivazhagan et al., 2019; Costa-Jussà et al., 2022; Burchell et al., 2023). For a language l with corpus fraction p<sub>l</sub>, we sample proportional to p<sub>l</sub><sup>α</sup>, where α = 0.3. We apply the same smoothing hierarchically at the domain level: within each language's budget, a domain d with intra-language fraction p<sub>d</sub> is sampled proportional to p<sub>d</sub><sup>α</sup>. This reduces the dominance of high-frequency domains, such as religious texts, and increases the representation of lower-frequency ones.

Through this sampling strategy, AFROSCOPE-DATA mitigates imbalance along both axes (Figure 2c). The top-10 languages account for only 9% of sentences, down from 29% in GlotLID-C. Bible-derived content is reduced to 53.5%, compared to 73.1% and 94.7% in GlotLID-C and AfroLID, respectively. We provide more details regarding data curation and sampling in Appendix B.

p04-01.png

Table 1: Summary statistics for the datasets used to construct and evaluate AFROSCOPE-DATA. We report the number of sentences (Sent.), language labels (Lang.), high-level language-family groupings (Family), scripts (Script), and domains (Domain). Colored squares show the domain categories represented in each source. Details on source composition and domain mapping are provided in Appendix B.2.

## 3.2 Family, Script, and Domain Coverage

Language family. AFROSCOPE-DATA spans eight high-level groupings: Afro-Asiatic, Austronesian, Creole, Indo-European, Khoe-Kwadi, Mixed language, Niger-Congo, and Nilo-Saharan. This diversity reduces reliance on cues from dominant families such as Niger-Congo and supports evaluation of cross-family generalization. We use this hierarchy in our transfer analyses (§6.2).

Script. We include seven writing systems: Latin (Latn), Arabic (Arab), Ge'ez (Ethi), N'Ko (Nkoo), Tifinagh (Tfng), Coptic (Copt), and Vai (Vaii). We explicitly label scripts for each language (language_script), as individual languages may employ multiple writing systems (e.g., gof, ttq), enabling script-aware evaluation and analysis of orthographic variation.

Domain. To analyze domain effects, we first adopt the source-domain categorization from GlotLID (Kargaran et al., 2023), which groups sources into coarse categories such as bible, news, web, government, and social text. We extend this mapping to sources absent from the original GlotLID taxonomy, using the origin metadata each dataset provides. This yields a compact set of domains: Speech, Human Rights, Crowdsourcing, News, Bible, Web, Government, and Other. We assign each sentence a domain label through this source-level mapping and use the labels for controlled evaluation by domain; we discuss domain effects in detail in §5.

## 4 Experimental Setup

Evaluation data. We evaluate on six external EVALUATION sets spanning diverse domains and language coverage: FLORES+ (NLLB Team et al., 2024), UDHR (Kargaran et al., 2023), MAFAND (Adelani et al., 2022), SmolSent (Caswell et al., 2025), MCS-350 (Agarwal et al., 2023), and CommonLID (Suarez et al., 2026). We also evaluate on a held-out AFROSCOPE-DATA test split. Together, these benchmarks allow us to assess broad-coverage African LID and robustness across domains.

Contamination analysis. Because several African LID resources are derived from overlapping public sources, we explicitly measure residual overlap between TRAIN and EVALUATION data. We use a strict 4-gram contamination criterion: a test sentence is marked as contaminated if all of its 4-grams appear within a single training sentence. Table 3 reports contamination rates across three training corpora and the six external evaluation sets. AFROSCOPE-DATA exhibits no detected contamination on any of the EVALUATION sets under this criterion, whereas the AfroSimba and GlotLID-C corpora show non-trivial overlap, particularly on MCS-350 (14.15% with GlotLID-C) and MAFAND (8.13% with GlotLID-C). We return to the relationship between contamination and downstream model performance in §5.

p05-01.png

Table 2: Language identification performance across seven evaluation benchmarks, where n denotes the number of African languages in each benchmark. We report macro-F<sub>1</sub> and false positive rate (FPR), with higher macro-F<sub>1</sub> and lower FPR indicating better performance. Subscripts denote the fine-tuning corpus: <sub>GL</sub> = GlotLID, <sub>AS</sub> = AfroSimba, and <sub>AF</sub> = AFROSCOPE. + Mirror adds AFROSCOPE-MIRROR for targeted disambiguation. Red underlines indicate benchmark results affected by high training–evaluation contamination, and bold denotes the best macro-F<sub>1</sub> score for each benchmark.

p05-02.png

Table 3: Training–evaluation contamination across external benchmarks. We report the percentage of contaminated evaluation sentences (Cont.) and the number of affected languages (Lang.) per training corpus. Highest contamination rates are bolded.

## 4.1 Evaluation Protocol and Metrics

Following (Kargaran et al., 2023), we evaluate each model on the full benchmark rather than filtering examples to the model's supported language set, i.e., the languages in its training label space. This setting reflects more realistic LID deployment conditions, where systems encounter text in languages outside their training label space and must avoid incorrectly assigning such text to an in-scope language. It also makes coverage differences visible: models with narrower label spaces are penalized when they force unsupported languages into related or superficially similar supported labels.

We report Macro-F<sub>1</sub>, which averages performance across languages, together with False Positive Rate (FPR), defined as: FPR = FP/(FP+TN), where FP is the number of false positives and TN is the number of true negatives. Macro-F<sub>1</sub> measures average per-language identification quality, while FPR captures how often a model falsely attributes text to a language it does not belong to. This distinction is important for African LID, where unsupported or closely related languages can otherwise be misclassified as higher-resource relatives.

## 4.2 Baselines

We compare against a diverse set of LID systems, ranging from FastText-based classifiers to transformer-based African language models.

FastText models. We evaluate three existing FastText-based LID systems: GlotLID-M (Kargaran et al., 2023), OpenLID (Burchell et al., 2023) and ConLID (Foroutan et al., 2026). ConLID incorporates supervised contrastive learning to improve robustness on out-of-domain data.

Neural models. We evaluate three transformer-based models developed for African languages: AfroLID (Adebara et al., 2022), Serengeti (Adebara et al., 2023), and Cheetah (Adebara et al., 2024). To isolate the effect of training data, we fine-tune these models on each TRAIN source where applicable, and refer to the resulting models collectively as AFROSCOPE-MODELS. Because SimbaText is substantially smaller than the other training sources, we merge it with AfroLID to form a combined training source, AfroSimba. Fine-tuning hyperparameters are provided in Appendix C.

## 5 Results

Table 2 reports macro-F<sub>1</sub> and FPR across all external EVALUATION sets for the full set of baselines and AFROSCOPE-MODELS variants. AFROSCOPE-MODELS achieve the strongest overall performance, leading on five of seven benchmarks, with the largest gains appearing on benchmarks with broader language coverage. The strongest improvements occur on the two broadest evaluation sets, AFROSCOPE-DATA Test (640 languages) and UDHR (117 languages), where the best Serengeti<sub>AF+ Mirror</sub> variant obtains 97.87 and 77.91 macro-F<sub>1</sub>, respectively, with FPRs of 0.0000 and 0.0006. Datasets with narrower language coverage, such as FLORES+, CommonLID, and SmolSent, show the same general pattern but with smaller margins. GlotLID-M and ConLID, both trained on the GlotLID-C corpus, achieve the strongest results only on MAFAND (90.87 and 90.65 macro-F<sub>1</sub>) and MCS-350 (77.56 macro-F<sub>1</sub>). These are also the evaluation datasets for which the GlotLID-C corpus exhibits the highest contamination, suggesting that evaluation overlap may contribute to their advantage on these benchmarks rather than reflecting broader generalization.

Performance and coverage. Coverage is a major driver of performance differences across evaluation sets. Languages absent from a model's training label space are vulnerable to forced misattributions, where the model assigns them to a related or superficially similar supported language, thereby inflating FPR. Across the seven evaluation sets, the GlotLID-C corpus label space lacks coverage for 171 evaluation-language entries while AFROSCOPE-DATA covers all but 31. On datasets where both corpora cover nearly all evaluation languages, such as FLORES+, MAFAND, and SmolSent, model performance clusters within a relatively narrow macro-F<sub>1</sub> range. In contrast, on broader evaluation sets with larger coverage gaps, such as UDHR and MCS-350, AFROSCOPE-MODELS variants achieve an average macro-F<sub>1</sub> of 75.25 compared to 67.25 for non-AFROSCOPE-DATA baselines, while average FPR decreases from 0.00101 to 0.00067.

Performance by domain. Figure 3 shows that model performance is strongly shaped by the amount and distribution of domain-specific training data. High-resource domains such as Bible, News, Crowdsourcing, and Government generally achieve strong per-language macro-F<sub>1</sub> scores, with most languages clustered near the top of the distribution. In contrast, lower-resource or more heterogeneous domains exhibit weaker and less stable behavior. Human Rights contains only a few training examples across 60 languages, and its per-language results include a severe lower tail, with several languages receiving near-zero macro-F<sub>1</sub>. This pattern helps explain the relatively low performance on UDHR, a human-rights benchmark. Similarly, the Web domain has moderate training coverage but noticeably weaker lower-tail performance, suggesting that domain diversity and text heterogeneity also affect robustness beyond raw example count alone. Overall, these results show that LID performance depends on both language coverage and domain coverage: domains that are well represented in training generalize more reliably, while sparse or unevenly distributed domains produce brittle performance for some languages.

p06-01.png

Table 4: Comparison of dedicated LID systems and frontier LLMs on AFROSCOPE Test.

p06-02.png

Figure 3: Per-language macro-F<sub>1</sub> scores across domains. Bubble size corresponds to training examples.

Comparison with frontier LLMs. Given that LLMs now set the state of the art across many NLP tasks, we evaluate three frontier LLMs on AFROSCOPE-DATA test: Gemini-Pro, Claude-4.7-OPUS, and GPT-5.4-mini. Prompt templates, candidate-label formatting, and other evaluation details are provided in Appendix D. As shown in Table 4, all three LLMs lag substantially behind dedicated LID systems: the strongest, Claude-4.7-OPUS, reaches only 47.40 F<sub>1</sub> (FPR 0.0041), compared to 69.08 for GlotLID-M and 97.71 for AFROSCOPE-MODELS. This gap suggests that despite their broad multilingual capabilities, general-purpose LLMs are not a substitute for purpose-built LID models on African languages.

## 6 Analysis

In this section, we analyze the patterns behind the aggregate results in Table 2. We focus primarily on AFROSCOPE-DATA test because it has the broadest language coverage, while using external evaluation sets to test whether the same patterns recur across domains and benchmarks. Our analysis addresses two questions: (i) how does confusability among closely related languages affect performance? and (ii) which languages synergize or interfere most with one another, and how do language family relationships and script compatibility shape these effects?

## 6.1 Confusability in related languages

We find that label confusability is a primary failure mode: the repeated false-positive assignment between a focus language and a small set of related or geographically proximate labels. Table 5 previews representative confusion patterns identified across the evaluation sets. Such cases are especially common across ISO macrolanguage groupings and closely related languages or varieties that share substantial lexical and orthographic overlap. We find that these confusions recur in at least four of six evaluation sets, indicating the errors are stable across datasets rather than isolated benchmark artifacts. Among macrolanguage varieties, Arabic (ara: aeb, ary, arz) and Fulah (ful: fub, fuf, fuv) are representative. High-confusion pairs are often genetically related and geographically proximate, such as Lamnso (lns) and Tikar (tik) in Cameroon, and Anii (blo) and Lukpa (dop) in Togo. These groupings account for a disproportionate share of false positives, suggesting that models struggle to discriminate fine-grained varieties. Together, these patterns indicate that many errors reflect genuine linguistic similarity and label granularity rather than random noise. We provide further examples in Appendix E.1.

p07-01.png

Table 5: Representative false-positive patterns for highly confusable languages. We group cases into macrolanguage-related confusions and other high-confusion language groups. FP reports the false positive rate (%), FC reports the false positive count, and TC lists the most frequent target labels to which the focus language is incorrectly assigned.

## 6.1.1 AFROSCOPE-MIRROR Disambiguation

To address these systematic confusions, we introduce AFROSCOPE-MIRROR, a lightweight contrastive embedding model used inside a hierarchical inference procedure. The base LID model first produces a broad-coverage prediction. When the prediction falls within a predefined confusable group and the model's confidence is below a threshold τ, AFROSCOPE-MIRROR performs a group-specific disambiguation step using specialized embeddings. We build AFROSCOPE-MIRROR on top of AfroLID<sub>AF</sub> and Serengeti<sub>AF</sub>, our strongest base models on the external evaluation sets, and train it with Mirror-BERT (Liu et al., 2021), an unsupervised contrastive learning objective that pulls semantically similar representations together while pushing unrelated ones apart. Detailed training procedures and hyperparameters are in Appendix E.1.

Figure 4 compares the embedding spaces produced by Serengeti<sub>AF</sub> and Serengeti<sub>AF + Mirror</sub>, visually illustrating clearer separation among confusable labels and tighter within-label clustering after specialization.

We evaluate this strategy on the 30 confusable languages in Table E.2, including focus languages and their top confusion partners, across confidence thresholds. On the full set, the average macro-F<sub>1</sub> gain is +1.57 points. As shown in Table 2, adding AFROSCOPE-MIRROR yields consistent gains across the external benchmarks: Serengeti<sub>AF + Mirror</sub> improves over its base model on all seven evaluation sets (e.g., +2.40 on FLORES+, +3.28 on UDHR, +2.47 on Mafand), and AfroLID<sub>AF + Mirror</sub> improves on five of seven datasets. At the language level (Table 6), we observe improvements for closely related varieties within macro-language groupings, such as Arabic (ara) varieties aeb, arq, and ary, which improve by +0.63, +0.79, and +0.31, respectively, as well as Swahili (swa) variety swc (+0.55). We also observe improvements for confusable regional pairs, including Kinyarwanda (kin) and run (+0.71). However, a small number of languages decline, including niq (-0.10) and kbp (-0.14), suggesting that hierarchical routing can introduce unnecessary complexity when the base model is already reliable for a given label.

p08-01.png

Figure 4: UMAP visualization comparing base Serengeti<sub>AF</sub> (top) and Serengeti<sub>AF + Mirror</sub> (bottom) embedding spaces. We visualize four groups: two macro-languages, Arabic (ara) and Dinka (din), and two confusion groups Anii (blo) and Kinyarwanda (kin). Specialized embeddings show improved separation between closely related language varieties.

p08-02.png

Table 6: Sample hierarchical classification results using AFROSCOPE-MIRROR embeddings across confidence thresholds τ. Baseline F<sub>1</sub> shows base Serengeti performance; ∆ columns show improvement in F<sub>1</sub> over baseline. Bold indicates the best F<sub>1</sub> per language. Full results are provided in Appendix E.2

## 6.2 Transfer Synergy and Interference

Given limited and skewed resources, effective African LID depends on cross-lingual transfer. We investigate which languages synergize or interfere most, and how language family and script compatibility shape these effects. To quantify this, we adapt the Bilingual Transfer Score (BTS) (Longpre et al., 2025) to language identification. For a source language s and target t, we compare a monolingual model trained on target data D<sub>t</sub> against a bilingual model trained on D<sub>t</sub> ∪ D<sub>s</sub>, evaluated on a held-out target test set. For cross-entropy loss, where lower is better, we define:

p08-03.png

so that positive values indicate improvement. Analogously, for macro-F<sub>1</sub>, where higher is better, we define:

p08-04.png

We compute both scores across 30 representative African languages spanning five family clusters.

Figure 5 shows that cross-lingual transfer in African LID is governed by shared script and fine-grained language relatedness rather than coarse family membership. Co-training yields the largest F1 gains for low-resource targets with weak monolingual baselines (e.g., fuv, dyu, bam; F<sub>1</sub> BTS up to +0.22), consistent with baseline rescue rather than family-specific transfer. Critically, the closest relationships are not uniformly beneficial: mutually intelligible varieties such as the Arabic cluster (arz, ary, aeb) and Mande pair bam–dyu improve F<sub>1</sub> but degrade probability calibration, with loss-based BTS as low as -0.24. A regression across all pairs confirms that script and this confusable-cousin relationship—not language family—are the dominant predictors of transfer; family membership alone is not significant. This accuracy–calibration trade-off motivates hierarchical disambiguation. We report full per-family analysis in Appendix E.2.

p09-01.png

Figure 5: Pairwise transfer effects across African languages, measured by (a) F<sub>1</sub>-BTS (accuracy) and (b) loss-BTS (calibration). Rows indicate target languages and columns indicate source languages used for co-training; cell values show the transfer score, with warmer colors indicating positive transfer and cooler colors indicating negative transfer. Color bars along the axes indicate high-level language-family groupings. Dashed boxes highlight selected within-family or same-script clusters where transfer is especially structured, such as Arabic varieties, Southern Bantu languages, Mande languages, and Fulah varieties. Both panels share a common symmetric color scale; note that F<sub>1</sub>-BTS and loss-BTS are distinct quantities, so the same pair may gain accuracy in (a) while losing calibration in (b).

## 7 Conclusion

We introduce AFROSCOPE, a unified framework for African LID that combines broad-coverage data, strong LID models, targeted disambiguation, and linguistic analysis. We present AFROSCOPE-DATA, a large-scale dataset spanning 640 language labels, which we use to train AFROSCOPE-MODELS, a family of African LID models that outperform prior African-focused baselines across internal and external evaluations.

To address persistent confusions among closely related languages and varieties, we propose a hierarchical inference approach based on AFROSCOPE-MIRROR, a specialized embedding model for frequently confused language groups. On the full set of identified confusion groups, this approach improves macro-F<sub>1</sub> by +1.57 points on average.

Finally, our transfer analysis shows that African LID transfer is shaped by script, fine-grained family relatedness and confusability than by coarse family membership. These relationships can improve low-resource performance while degrading calibration, motivating targeted disambiguation with AFROSCOPE-MIRROR. We hope AFROSCOPE, AFROSCOPE-DATA, and AFROSCOPE-MODELS support reliable African NLP and future work on fine-grained varieties, domain shifts, and mixed-language text.

## Limitations

We note several limitations of the current study.

1. Mixed-language and code-switched text. Our formulation treats each instance as belonging to a single language label. This does not fully capture important phenomena in Africa's linguistic landscape, including code-switching, mixed-language documents, translanguaging practices, and contact varieties such as pidgins and creoles. Extending AFROSCOPE to multi-label, document-level, or span-level language identification is an important direction for future work. Relatedly, the granularity at which languages are annotated is uneven across our data sources, and in some cases closely related varieties or distinct languages may be conflated under a single label. A more careful audit of these labeling decisions, ensuring that language distinctions are drawn consistently and appropriately, is needed but lies beyond the scope of this work.

2. Language metadata and classification choices. AFROSCOPE-DATA relies on external catalogs, primarily Ethnologue, to assign language identifiers, genealogical groupings, and script metadata. Alternative resources, such as Glottolog, may differ in classification, naming, macrolanguage treatment, and family hierarchy. These choices may affect analyses that depend on genealogical proximity or script compatibility. Future work should evaluate sensitivity to alternative metadata sources and provide mappings across catalog standards.

3. Confidence-based routing and calibration. Our hierarchical disambiguation method relies on model confidence to decide when to invoke the group-specific refinement step. While this improves performance on many confusable labels, gains are not uniform across languages or thresholds, and some cases exhibit degradation. Improving probability calibration and learning a routing policy, rather than relying on fixed confidence thresholds, may further increase robustness.

4. Domain and source imbalance. Although AFROSCOPE-DATA improves domain diversity relative to prior African LID resources, some domains remain substantially smaller or more heterogeneous than others. As a result, performance may still be brittle for domains with limited training data or high internal variation, such as web text, human-rights documents, or informal user-generated content. Future work should expand naturally occurring data in underrepresented domains and evaluate robustness under domain shift.

## Acknowledgments

We acknowledge support from Canada Research Chairs (CRC), CLEAR Global for funding from the Gates Foundation, the Natural Sciences and Engineering Research Council of Canada (NSERC; RGPIN-2026-07098), the Social Sciences and Humanities Research Council of Canada (SSHRC; 895-2020-1004), Canadian Foundation for Innovation (CFI; 37771), Digital Research Alliance of Canada, and UBC ARC-Sockeye. The findings and conclusions contained within this work are those of the authors and do not necessarily reflect positions or policies of any supporters.

## Notes

1 https://github.com/UBC-NLP/AfroScope

† We downsample to 100 examples per language to reduce inference cost.

3 https://alliancecan.ca

4 https://arc.ubc.ca/ubc-arc-sockeye

5 https://github.com/cambridgeltl/mirror-bert

## References

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 African languages. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 12798–12823, Bangkok, Thailand. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Ife Adebara, Hawau Olamide Toyin, Nahom Tesfu Ghebremichael, AbdelRahim A. Elmadany, and Muhammad Abdul-Mageed. 2025. Where are we? evaluating LLM performance on African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32704–32731, Vienna, Austria. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Salomey Osei, Shamsuddeen Hassan Muhammad, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Milind Agarwal, Md Mahfuz Ibn Alam, and Antonios Anastasopoulos. 2023. LIMIT: Language identification, misidentification, and translation using hierarchical models in 350+ languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 14496–14519, Singapore. Association for Computational Linguistics.

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Tuka Alhanai, Adam Kasumovic, Mohammad M Ghassemi, Aven Zitzelberger, Jessica M Lundin, and Guillaume Chabot-Couture. 2025. Bridging the gap: enhancing llm performance for low-resource african languages with new benchmarks, fine-tuning, and cultural adjustments. In Proceedings of the AAAI Conference on Artificial Intelligence, volume 39, pages 27802–27812.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, et al. 2019. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. Paracrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett and Brendan O'Connor. 2017. Racial disparity in natural language processing: A case study of social media african-american english. arXiv preprint arXiv:1707.00061.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, Djibrila Diane, Solo Farabado Cissé, Koulako Moussa Doumbouya, Edoardo Ferrante, Alessandro Guasoni, Christopher Homan, Mamadou K. Keita, Sudhamoy DebBarma, Ali Kuzhuget, David Anugraha, Muhammad Ravi Shulthan Habibi, Sina Ahmadi, Anthony Munthali, Jonathan Mingfei Liu, and Jonathan Eng. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. In Proceedings of the Tenth Conference on Machine Translation, pages 1103–1123, Suzhou, China. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Ona de Gibert, Graeme Nail, Nikolay Arefyev, Marta Bañón, Jelmer van der Linde, Shaoxiong Ji, Jaume Zaragoza-Bernabeu, Mikko Aulamo, Gema Ramírez-Sánchez, Andrey Kutuzov, Sampo Pyysalo, Stephan Oepen, and Jörg Tiedemann. 2024. A new massive multilingual dataset for high-performance language technologies. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 1116–1128, Torino, Italia. ELRA and ICCL.

Bernardt Duvenhage, Mfundo Ntini, and Phala Ramonyai. 2017. Improved text language identification for the south african languages. In 2017 Pattern Recognition Association of South Africa and Robotics and Mechatronics (PRASA-RobMech), pages 214–218. IEEE.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig, editors. 2021. Ethnologue: Languages of the World, 24th edition. SIL International, Dallas, Texas.

AbdelRahim A. Elmadany, Sang Yun Kwon, Hawau Olamide Toyin, Alcides Alcoba Inciarte, Hanan Aldarmaki, and Muhammad Abdul-Mageed. 2025. Voice of a continent: Mapping Africa's speech technology frontier. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 11028–11050, Suzhou, China. Association for Computational Linguistics.

Negar Foroutan, Jakhongir Saydaliev, Grace Kim, and Antoine Bosselut. 2026. ConLID: Supervised contrastive learning for low-resource language identification. In Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 6693–6708, Rabat, Morocco. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

B. Heine and D. Nurse. 2000. African Languages: An Introduction. Cambridge University Press.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. arXiv preprint arXiv:2506.02280.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schuetze. 2023. GlotLID: Language identification for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 6155–6218, Singapore. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Alex Wang, Abdul Wahab, Naman Goyal, Noah Constant, Xinying Chen, Guillaume Wenzek, Vishrav Chaudhary, Francisco Guzmán, Philipp Koehn, Ondřej Bojar, Christian Federmann, Nizar Habash, Yulia Tsvetkov, Holger Schwenk, and Alexis Conneau. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 6825–6843.

Hugo Laurençon, Lucile Saulnier, Thomas Wang, Christopher Akiki, Albert Villanova del Moral, Teven Le Scao, Leandro Von Werra, Chenghao Mou, Eduardo González Ponferrada, Huu Nguyen, Jörg Frohberg, Mario Šaško, Quentin Lhoest, Angelina McMillan-Major, Gerard Dupont, Stella Biderman, Anna Rogers, Loubna Ben allal, Francesco De Toni, Giada Pistilli, Olivier Nguyen, Somaieh Nikpoor, Maraim Masoud, Pierre Colombo, Javier de la Rosa, Paulo Villegas, Tristan Thrush, Shayne Longpre, Sebastian Nagel, Leon Weber, Manuel Muñoz, Jian Zhu, Daniel Van Strien, Zaid Alyafeai, Khalid Almubarak, Minh Chien Vu, Itziar Gonzalez-Dios, Aitor Soroa, Kyle Lo, Manan Dey, Pedro Ortiz Suarez, Aaron Gokaslan, Shamik Bose, David Adelani, Long Phan, Hieu Tran, Ian Yu, Suhas Pai, Jenny Chim, Violette Lepercq, Suzana Ilic, Margaret Mitchell, Sasha Alexandra Luccioni, and Yacine Jernite. 2022. The bigscience roots corpus: A 1.6tb composite multilingual dataset. In Advances in Neural Information Processing Systems, volume 35, pages 31809–31826. Curran Associates, Inc.

Jeffrey Li, Alex Fang, Georgios Smyrnis, Maor Ivgi, Matt Jordan, Samir Gadre, Hritik Bansal, Etash Guha, Sedrick Keh, Kushal Arora, Saurabh Garg, Rui Xin, Niklas Muennighoff, Reinhard Heckel, Jean Mercat, Mayee Chen, Suchin Gururangan, Mitchell Wortsman, Alon Albalak, Yonatan Bitton, Marianna Nezhurina, Amro Abbas, Cheng-Yu Hsieh, Dhruba Ghosh, Josh Gardner, Maciej Kilian, Hanlin Zhang, Rulin Shao, Sarah Pratt, Sunny Sanyal, Gabriel Ilharco, Giannis Daras, Kalyani Marathe, Aaron Gokaslan, Jieyu Zhang, Khyathi Chandu, Thao Nguyen, Igor Vasiljevic, Sham Kakade, Shuran Song, Sujay Sanghavi, Fartash Faghri, Sewoong Oh, Luke Zettlemoyer, Kyle Lo, Alaaeldin El-Nouby, Hadi Pouransari, Alexander Toshev, Stephanie Wang, Dirk Groeneveld, Luca Soldaini, Pang Wei Koh, Jenia Jitsev, Thomas Kollar, Alexandros G. Dimakis, Yair Carmon, Achal Dav, Ludwig Schmidt, and Vaishaal Shankar. 2024. Datacomp-lm: in search of the next generation of training sets for language models. In Proceedings of the 38th International Conference on Neural Information Processing Systems, NIPS '24, Red Hook, NY, USA. Curran Associates Inc.

Fangyu Liu, Ivan Vulić, Anna Korhonen, and Nigel Collier. 2021. Fast, effective, and self-supervised: Transforming masked language models into universal lexical and sentence encoders. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1442–1459, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Shayne Longpre, Sneha Kudugunta, Niklas Muennighoff, I Hsu, Isaac Caswell, Alex Pentland, Sercan Arik, Chen-Yu Lee, Sayna Ebrahimi, et al. 2025. Atlas: Adaptive transfer scaling laws for multilingual pretraining, finetuning, and decoding the curse of multilinguality. arXiv preprint arXiv:2510.22037.

Paul McNamee. 2005. Language identification: a solved problem suitable for undergraduate instruction. J. Comput. Sci. Coll., 20(3):94–101.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

Tolúlp Ògúnrmí, Christopher D. Manning, and Dan Jurafsky. 2023. Multilingual self-supervised speech representations improve the speech recognition of low-resource African languages with code-switching. In Proceedings of the 6th Workshop on Computational Approaches to Linguistic Code-Switching, pages 83–88, Singapore. Association for Computational Linguistics.

Jessica Ojo, Zina Kamel, and David Ifeoluwa Adelani. 2025. Divers-bench: Evaluating language identification across domain shifts and code-switching. arXiv preprint arXiv:2509.17768.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. How good are large language models on african languages? arXiv preprint arXiv:2311.07978.

Kayode Olaleye, Arturo Oncevay, Mathieu Sibue, Nombuyiselo Zondi, Michelle Terblanche, Sibongile Mapikitla, Richard Lastrucci, Charese Smiley, and Vukosi Marivate. 2025. AfroCS-xs: Creating a compact, high-quality, human-validated code-switched dataset for African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33391–33410, Vienna, Austria. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Alejandro R Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, et al. 2026. Tiny aya: Bridging scale and multilingual depth. arXiv preprint arXiv:2603.11510.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2021. Wikimatrix: Mining 135m parallel sentences in 1620 language pairs from wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361.

Pedro Ortiz Suarez, Laurie Burchell, Catherine Arnett, Rafael Mosquera, Sara Hincapié Monsalve, Thom Vaughan, Damian Stewart, Malte Ostendorff, Idris Abdulmumin, Vukosi Marivate, Shamsuddeen Hassan Muhammad, Atnafu Lambebo Tonja, Hend Al-Khalifa, Nadia Ghezaiel Hammouda, Verrah Akinyi Otiende, Tack Hwa Wong, Jakhongir Saydaliev, Melika Nobakhtian, Muhammad Ravi Shulthan Habibi, Chalamalasetti Kranti, Carol Muchemi, Khang Nguyen, Faisal Muhammad Adam, Luis Frentzen Salim, Reem Alqifari, Cynthia Jayne Amol, Joseph Marvin Imperial, Ilker Kesen, Ahmad Mustafid, Pavel Stepachev, Leshem Choshen, David Anugraha, Hamada Nayel, Seid Muhie Yimam, Vallerie Alexandra Putra, My Chiffon Nguyen, Azmine Toushik Wasi, Gouthami Vadithya, Rob van der Goot, Lanwenn ar C'horr, Karan Dua, Andrew Yates, Mithil Bangera, Yeshil Bangera, Hitesh Laxmichand Patel, Shu Okabe, Fenal Ashokbhai Ilasariya, Dmitry Gaynullin, Genta Indra Winata, Yiyuan Li, Juan Pablo Martínez, Amit Agarwal, Ikhlasul Akmal Hanif, Raia Abu Ahmad, Esther Adenuga, Filbert Aurelian Tjiaranata, Weerayut Buaphet, Michael Anugraha, Sowmya Vajjala, Benjamin L Rice, Azril Hafizi Amirudin, Jesujoba Oluwadara Alabi, Srikant Panda, Yassine Toughrai, Bruhan Kyomuhendo, Daniel Ruffinelli, Akshata, Manuel Goulão, Ej Zhou, Ingrid Gabriela Franco Ramirez, Cristina Aggazzotti, Konstantin Dobler, Jun Kevin, Quentin Pagès, Nicholas Andrews, Nuhu Ibrahim, Mattes Ruckdeschel, Amr Keleg, Mike Zhang, Casper Rufaro Muziri, Saron Samuel, Sotaro Takeshita, Kun Kerdthaisong, Luca Foppiano, Rasul Dent, Tommaso Green, Ahmad Mustapha Wali, Kamohelo Makaaka, Vicky Feliren, Inshirah Idris, Hande Celikkanat, Abdulhamid Abubakar, Jean Maillard, Benoît Sagot, Thibault Clérice, Kenton Murray, and Sarah K. K. Luger. 2026. CommonLID: Re-evaluating state-of-the-art language identification performance on web data. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 33063–33080, San Diego, California, United States. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Ansari Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498.

Tianyang Zhong, Zhenyuan Yang, Zhengliang Liu, Ruidong Zhang, Yiheng Liu, Haiyang Sun, Yi Pan, Yiwei Li, Yifan Zhou, Hanqi Jiang, et al. 2024. Opportunities and challenges of large language models for low-resource languages in humanities research. arXiv preprint arXiv:2412.04497.

## Appendices

The following appendices provide comprehensive supplementary material supporting the main findings of this work. We include an expanded literature review, detailed descriptions of the datasets and models, a more in-depth discussion of the experimental setup, and additional analyses and discussions.

§A: More in depth literature review

§B: Data Curation & Preprocessing

§C: Baseline Models

§E: Discussions

## A Literature Review

## A.1 Linguistic Diversity of Africa.

Many African languages are agglutinative (e.g., Swahili, Zulu), complicating tokenization and parsing (Abdulmumin et al., 2024; Hussen et al., 2025), while everyday communication often involves code-switching with English and other languages (Ògúnrmí et al., 2023).

Datasets like AfroCS-xs demonstrate that small, high-quality resources can boost LLM performance on code-switched tasks (Olaleye et al., 2025). Models such as Afrolid, SERENGETI and Cheetah show the feasibility of massively multilingual modeling for African languages (Adebara et al., 2022, 2023, 2024). Benchmarks including Sahara (Adebara et al., 2025), SimbaBench (Elmadany et al., 2025), IrokoBench (Adelani et al., 2025), and AfroBench (Ojo et al., 2023).

## A.2 Data Authenticity.

Studies of multilingual corpora such as ParaCrawl (Bañón et al., 2020), WikiMatrix (Schwenk et al., 2021), and mC4 (Xue et al., 2021) reveal widespread errors, mislabeled data, and ambiguous language codes (Kreutzer et al., 2022). For instance, Alabi et al. (2020) showed that many FastText embeddings were heavily mislabeled with words from other languages. Poor data authenticity directly undermines cultural representation, as inaccurate or mislabeled data fails to capture the nuanced linguistic and cultural contexts inherent in low-resource languages (Zhong et al., 2024). Addressing these quality issues is essential for building reliable language technologies (Alhanai et al., 2025; Ojo et al., 2023).

## B Data Curation and Sampling

## B.1 Data Curation

We deduplicate sentences across all sources to ensure that each example appears at most once in AFROSCOPE-DATA. We then partition the data into train, dev, and test splits, performing deduplication prior to splitting so that no sentence is shared across splits. We ensure that each sentence is written in the correct script, based on the writing system databases of Ethnologue (Eberhard et al., 2021). When temperature sampling we set the maximum sentences to 10M sentences. The resulting splits contain 5,952,573 sentences for train, 463,875 for dev, and 232,563 for test. The full list of languages supported by AFROSCOPE, together with the number of sentences per language, is provided in Tables E.5–E.8.

Below, we describe the sources used to construct AFROSCOPE-DATA.

## Train Corpus

GlotLID-C. We extract 523 African languages from GlotLID-C, a collection spanning 2,099 languages globally (Kargaran et al., 2023).

AfroLID. A manually curated multi-domain web dataset covering 513 African languages (Adebara et al., 2022).

SimbaText. Speech-derived text data spanning 103 African languages, originally collected for speech and language identification (Elmadany et al., 2025).

## Evaluation Datasets

FLORES+. Professionally translated sentences across 200 languages, providing a clean and standardized benchmark, particularly for low-resource languages (NLLB Team et al., 2024).

MAFAND. Manually audited data from news, Wikipedia, and religious texts across 55 African languages (Adelani et al., 2022).

SMOL. Multilingual benchmark dataset consisting of professionally translated sentence- and document-level data for 115 LRLs (Caswell et al., 2025).

MCS-350. Parallel children's stories across 151 African languages, drawn from a multilingual collection of 50k texts in over 350 languages (Agarwal et al., 2023).

UDHR. The Universal Declaration of Human Rights, translated into a wide range of languages (Kargaran et al., 2023).

CommonLID. Professionally translated parallel data for 115 under-represented languages (Suarez et al., 2026).

## B.2 Domain classification.

We assign domains by matching keywords found in the metadata associated with each sentence, following the categorization scheme from (Kargaran et al., 2023). Table B.2 lists the specific keyword mappings.

p16-01.png

Table B.1: Examples of sentence-level metadata identifiers used for domain attribution.

## C Training Hyperparameters for Baseline Models

To isolate the effect of training data, we train or fine-tune comparable model architectures on each TRAIN source where applicable. This allows us to evaluate whether the gains come from the model architecture, the training corpus, or their interaction. Because SimbaText is substantially smaller than the other training sources, we merge it with AfroLID to form a combined training source, AfroSimba. AfroLID and Serengeti are XLM-RoBERTa variants, and Cheetah is a T5-based model.

## C.1 Neural Models

We use the hyperparameters in Table D.1 for AfroLID (Adebara et al., 2022) and Serengeti (Adebara et al., 2023) (both XLM-R variants), and Table D.2 for Cheetah (Adebara et al., 2024).

p16-02.png

Table B.2: Keywords extracted from dataset metadata to map sources into domain categories.

## D Evaluating Open-Srouce LLMs

## D.1 Prompts for Open-Source Models

Figure D.1 shows the prompt template used to elicit language predictions from the LLMs. We provide the candidate ISO 639-3 labels in the prompt and instruct the model to return only the language code. To reduce inference cost we downsample each language examples to 100 examples per language.

p16-03.png

Table D.1: Training hyperparameters for Afrolid and Serengeti.

p16-04.png

Table D.2: Training hyperparameters for the Cheetah model.

## E Discussions

## E.1 Confusability in related languages

To investigate languages with high FPR, we isolate languages with scores below F<sub>1</sub> 90 across all evaluation datasets—and identify the top three most frequent misclassifications for each to form confusion groups. This analysis yields 13 distinct groups comprising 30 languages in total. We find that these confusions primarily stem from either macrolanguage structures (e.g., ful vs. fub) or geographic proximity (e.g., bsq vs. bas). Table E.2 details the composition of all confusion groups, and we report the corresponding performance improvements for each individual language.

p17-01.png

Figure D.1: Prompt template used for LLM-based language identification.

Mirror-BERT training procedure We follow the procedures from the official github repository for Mirror-BERT. We use Serengeti<sub>AF</sub> for this experiment as it being our best performing model. Table E.1 shows the hyperparamerters we use to train AFROSCOPE-MIRROR. We see in Figure 4 that the label spaces of Serengeti<sub>AF + Mirror</sub> shows much better separation in the embedding spaces than Serengeti<sub>AF</sub>.

p17-02.png

Table E.1: Training hyperparameters for the Mirror-BERT model.

## E.2 Transfer Synergy and Interference

We adapt the Bilingual Transfer Score (BTS) (Longpre et al., 2025) to language identification. For a source s and target t, we compare a monolingual model trained on target data D<sub>t</sub> against a bilingual model trained on D<sub>t</sub> ∪ D<sub>s</sub>, evaluated on a held-out target test set. For cross-entropy loss, where lower is better, we define:

p17-03.png

so that positive values indicate improvement. For macro-F<sub>1</sub>, where higher is better, we define:

p17-04.png

## E.2.1 Language selection

We select 30 languages spanning five clusters. To populate a range of genealogical distances, we group eligible languages (those with at least 10,000 sentences) by their shared family hierarchy and retain clusters that contain documented confusable pairs, drawn from our false-positive analysis (Appendix E.1). This yields clusters of mutually intelligible varieties—the Arabic dialects (arz, ary, aeb), Fula varieties (fub, fuv, fuh, fuq, fue), and the Mande pair (bam, dyu)—alongside more distant same-family languages and unrelated outgroups (plt, afr, sag). Figure E.1 shows the fine-grained relatedness of the selected languages across the family hierarchy.

## E.2.2 Experimental setup

Each language contributes 1,000 target sentences and a held-out test set; bilingual models receive 200 background sentences from every other language so all models share one label space. We fine-tune Serengeti<sub>AF</sub> for the 30 monolingual baselines (median over three seeds) and the 435 language pairs (one seed), yielding a 30 X 30 directional transfer matrix per metric.

F<sub>1</sub> gains track headroom. The largest F<sub>1</sub>-BTS values occur for the weakest baselines—fuv (0.62), fuq (0.53), dyu (0.69), bam (0.73)—which improve from nearly any source (bam→dyu = +0.22, fub→fuv = +0.16; Table E.3). F<sub>1</sub>-BTS correlates with target headroom (r = 0.60), indicating low-resource rescue rather than family-specific transfer; strong baselines (kin, xho, tso, tsn, all > 0.98) show near-zero BTS.

Cousins degrade calibration. The clearest signal is in loss-BTS. The Arabic varieties form a block of negative loss-BTS (aeb→ary = -0.24, aeb→arz = -0.18, ary→aeb = -0.15), and the Mande pair replicates this (dyu→bam = -0.17). All show positive F<sub>1</sub>-BTS: co-training mutually intelligible varieties picks the right label but spreads probability mass across the cousin, raising cross-entropy. This trade-off is visible in Figure E.2, where cousin pairs sit in the mutual-gain region under F<sub>1</sub> but the mutual-loss region under cross-entropy. Bambara (bam) and Jula (dyu) are adjacent Manding varieties spoken across Mali, Côte d'Ivoire, and Burkina Faso (Eberhard et al., 2021), so this interference is expected.

Script gates transfer. Substantial transfer is confined to same-script pairs: 78% of F<sub>1</sub> changes with |BTS| ≥ 0.05 and all calibration changes with |BTS| ≥ 0.10 occur within a script (Table E.4). Controlling for headroom and cousin status, shared script independently predicts larger F<sub>1</sub>-transfer magnitude (β = +0.005). The exception is low-resource rescue, where weak Fula targets improve from any source. Distinctive scripts with strong baselines, like the Ethiopic pair amh–tir (> 0.99), show negligible transfer (mean |BTS<sup>L</sup>| = 0.006), as orthographic distinctiveness leaves no confusion to resolve.

Distance gates the effect. Different-family pairs show loss-BTS near zero (distance-5 mean = +0.002, n = 472). Regressing loss-BTS on genealogical distance d and d<sup>2</sup> yields a significant inverted-U (β<sub>d</sub> = +0.015, β<sub>d²</sub> = −0.002): distance-0 cousins are uniquely negative (mean = -0.029), all greater distances near zero. F<sub>1</sub>-BTS shows no distance pattern, masked by ceiling saturation.

p19-01.png

Table E.2: Hierarchical classification results using AFROSCOPE-MIRROR embeddings across available confidence thresholds (τ = 0.75, 0.85, 0.95). Baseline F<sub>1</sub> shows base Serengeti performance; ∆ columns show improvement over baseline. Bold indicates best performance per language.

p20-01.png

Figure E.1: Distribution of languages across major language groupings, intermediate sub-families, and finer-grained groupings, capturing their genetic relationships.

p20-02.png

Figure E.2: Directional transfer symmetry for (a) F<sub>1</sub>-BTS and (b) loss-BTS. Each point is a language pair; axes show BTS in each direction, and the dashed line marks perfect symmetry. Confusable cousins (circled) sit in the mutual-gain (upper-right) region under F<sub>1</sub> but the mutual-loss (lower-left) region under cross-entropy, illustrating the accuracy–calibration trade-off; off-diagonal points indicate asymmetric transfer.

p21-01.png

Table E.3: Largest F<sub>1</sub> transfer events. Confusable cousins improve F<sub>1</sub> while degrading calibration (negative BTS<sup>L</sup>).

p21-02.png

Table E.4: Mean transfer magnitude by script pair. Within-script pairs (bold) dominate; the within-Arabic block carries the largest calibration effects.

p22-01.png

Table E.5: Languages covered in AFROSCOPE-DATA– Part I.

p23-01.png

Table E.6: Languages covered in AFROSCOPE-DATA– Part II.

p24-01.png

Table E.7: Languages covered in AFROSCOPE-DATA– Part III.

p25-01.png

Table E.8: Languages covered in AFROSCOPE-DATA– Part IV.

p26-01.png

Table E.9: Languages covered in AFROSCOPE-DATA– Part V.
