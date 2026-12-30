> Source text of "The African Languages Lab: A Collaborative Approach to Advancing Low-Resource African NLP" by Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel, https://aclanthology.org/2026.acl-long.1965/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## The African Languages Lab: A Collaborative Approach to Advancing Low-Resource African NLP

Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel

**Affiliations**  
Sheriff Issaka1  
Keyi Wang2  
Yinka Ajibola3  
Oluwatumininu Samuel-Ipaye3  
Zhaoyi Zhang3  
Nicte Aguillon Jimenez3  
Evans Kofi Agyei4  
Abraham Lin5  
Rohan Ramachandran3  
Sadick Abdul Mumin7  
Faith Nchifor3  
Mohammed Shuraim6  
Erick Rosas Gonzalez1  
Lieqi Liu1  
Sylvester Kpei8  
Jemimah Osei8  
Carlene Ajeneza3  
Persis Boateng9  
Prisca Adwoa Dufie Yeboah10  
Saadia Gabriel1  
1University of California, Los Angeles  
2Georgia Institute of Technology  
3University of Wisconsin - Madison  
4University of Cape Coast  
5Carleton University  
6Stetson University  
7Northwestern University in Qatar  
8Cornell University  
9Soka University of America  
10Columbia University  


## Abstract

Despite representing nearly one-third of the world's languages, African languages remain critically underserved by modern NLP technologies, with 88% classified as severely underrepresented or completely ignored in computational linguistics. We present the African Languages Lab (All Lab), a comprehensive research initiative that addresses this technological gap through systematic data collection, model development, and empirical analysis. Our contributions include: (1) a quality-controlled data collection pipeline, yielding the largest validated African multi-modal speech and text dataset spanning 40 languages with 19 billion text tokens and 12,628 hours of aligned speech data; (2) extensive experimental validation demonstrating that even modest-scale models, when fine-tuned on targeted language data, achieve substantial improvements over untrained baselines, averaging +23.69 ChrF++, +0.33 COMET, and +15.34 BLEU points across 31 evaluated languages; and (3) a comparative analysis against Google Translate in which a 1B-parameter model matched or surpassed the commercial system in several languages including Yoruba and Twi, revealing that data scarcity, rather than model scale, constitutes the primary bottleneck for low-resource NLP, and suggesting that systematic dataset development yields disproportionate returns for low-resource languages.

## 1 Introduction

The promise of artificial intelligence (AI) and natural language processing (NLP) to democratize information access remains unfulfilled for billions of speakers worldwide. Among the approximately 7,000 languages spoken globally, fewer than 20 receive substantial attention in NLP research (Magueresse et al., 2020). This technological marginalization particularly affects low-resource languages (LRLs). Without a clearly established definition, LRLs are languages that exist at the periphery of the digital transformation, characterized by three critical deficits: (1) a scarcity of machine-readable corpora, (2) limited personalized computational technologies and trained language models, and (3) insufficient representation in global research communities (Magueresse et al., 2020; Nigatu et al., 2024; Issaka et al., 2026). While often serving substantial speaker populations, these languages face significant challenges in participating fully in the AI-driven information economy.

For Africa, the scale of this crisis is staggering: over 2,000 languages are spoken across Africa (nearly one-third of all languages worldwide). Yet, a stunning 88% of African languages are "severely underrepresented" or "completely ignored" in computational linguistics (Joshi et al., 2020). As illustrated in Figure 1, approximately 814 African languages are in danger of extinction. Countries like Nigeria, Cameroon, and the Ivory Coast have 171, 75, and 65 languages facing the most severe threats, respectively. This exclusion has far-reaching consequences, from poor educational and healthcare outcomes to preventing full participation in the digital economy (Laitin et al., 2019; Gessler and von der Wense, 2024).

This problem is compounded by a severe underrepresentation in the global NLP research community. Our analysis of mentions of the top 10 global languages versus the top 10 African languages across major academic databases reveals a stark imbalance. On average, for every paper discussing African languages in multilingual LLM contexts, there are 20 papers on global languages in Google Scholar (GS), 23 in COnnecting REpositories (CORE), 34 in arXiv, and 70 in The Institute of Electrical and Electronics Engineers (IEEE) (Table 1 and Table 4 in the Appendix). This 20-70x representation gap reinforces a self-perpetuating cycle of marginalization where limited research attention leads to poor technological support, which in turn discourages further research investment.

Contributing to broader efforts to bridge this systemic technological gap, through systematic data collection, model development, and rigorous empirical analysis, we present the African Languages Lab (All Lab), a research initiative that demonstrates the technological marginalization of African languages, while severe, is not intractable. Our work makes three core contributions:

1. A quality-controlled data curation pipeline yielding the largest validated African multimodal dataset to date, spanning 40 languages with 19 billion text tokens and 12,628 hours of aligned speech data. Built on our "All Voices" platform, the only mobile-first solution designed specifically for direct low-resource language data collection without English intermediation. This infrastructure establishes a replicable foundation for LRLs at scale.

2. Empirical evidence that targeted dataset development drives substantial translation gains, with fine-tuned models achieving average improvements of +23.69 ChrF++, +0.33 COMET, and +15.34 BLEU points across 31 evaluated languages. Critically, even severely under-resourced languages with no prior translation capability benefit substantially from this approach, demonstrating that the methodology generalizes across Africa's diverse linguistic landscape.

3. A comparative analysis between our models and Google Translate which reveals that data scarcity, rather than model scale, constitutes the primary bottleneck for low-resource NLP. A 1B-parameter model matches or surpasses the commercial system in several languages, including Yoruba and Twi, suggesting that systematic dataset development yields disproportionate returns precisely where the need is greatest.

p02-01.png

Figure 1: Number of endangered languages in each African country, where darker shading indicates a higher number of endangered languages.

## 2 Related Work

The landscape of African NLP research has evolved through three interconnected streams: community-driven initiatives, advances in multilingual modeling, and the development of evaluation frameworks. We examine how these efforts have shaped current capabilities and identify gaps our work addresses.

## 2.1 Community-Driven Research Initiatives

The development of African NLP has been shaped by complementary community and institutional efforts. Masakhane, an organization comprising over 3,000 Slack members, exemplifies successful community-driven research and demonstrates that participatory approaches can produce high-quality datasets and models (Orife et al., 2020). Complementing this work, the "Breaking the Unwritten Language Barrier" project addresses challenges specific to unwritten and under-documented languages (Adda et al., 2016). Their work on languages like Basaa, Myene, and Embosi has established methodological approaches for speech recognition in LRLs.

p03-01.png

Table 1: Publication volume analysis comparing top 10 global languages versus top 10 African languages across major academic databases (2020-2024). The disparity reveals a 20-70× underrepresentation of African languages in computational linguistics research.

These community efforts have been supported by institutional initiatives providing essential infrastructure. The Lacuna Fund has enabled dataset development (Rathi et al., 2023), while Meta's No Language Left Behind project has contributed architectural innovations for massively multilingual models (Team et al., 2022). Additional infrastructure support has come from Mozilla's Common Voice project (Ardila et al., 2020) for speech resources and the AI4D African Language Program (Siminyu et al., 2021) for benchmark development. The Deep Learning Indaba has contributed to research capacity building through its convenings, while platforms like Lanfrica have improved resource discoverability and research sharing across the continent (Emezue and Dossou, 2020).

## 2.2 Advances in African Multilingual NLP

The evolution of multilingual LLMs has shown steady progress in language coverage and capabilities. Early approaches like mBERT (Muller et al., 2021) and XLM-R (Conneau et al., 2020) established initial benchmarks, supporting approximately 100 languages each. Subsequent developments included more focused models like mBART (Liu et al., 2020), mT5 (Xue et al., 2021), and XGLM (Ersoy et al., 2023), which traded broader language coverage for improved performance on specific language sets. The advent of massive LLMs further expanded these capabilities, with models like GPT-3, mGPT (Shliazhko et al., 2024), and BLOOM (Workshop et al., 2022) supporting varying numbers of African languages. Also, Glot500-m (Imani et al., 2023) extends support to 511 languages and the SERENGETI and Cheetah models support about 517 African languages (Adebara et al., 2023, 2024). Additional progress has come from the Aya model, which demonstrates instruction-following capabilities across 101 languages (Üstün et al., 2024), and specialized models like AfroLM, which focuses on 23 African languages (Dossou et al., 2022).

While not specifically trained in African languages, English-centric LLMs such as GPT-4 (Achiam et al., 2023), Gemini (Team et al., 2023), and Llama (Wendler et al., 2024) have shown capability in handling some African languages (Robinson et al., 2023; Ojo et al., 2024; Zhu et al., 2024; Dong et al., 2024), though their performance generally does not match that of specialized models, underscoring the need for dedicated resources and architectures.

## 2.3 Benchmarks and Evaluation Frameworks

The development of evaluation frameworks has enabled systematic progress measurement in African NLP across diverse task domains. MasakhaNER provides NER datasets for 10 languages (Adelani et al., 2021), AfriSenti offers sentiment analysis benchmarks in 14 languages (Muhammad et al., 2023), and AFROMT establishes standardized translation benchmarks for 8 languages (Reid et al., 2021). IrokoBench unifies evaluation across natural language inference, mathematical reasoning, and multiple-choice QA in 17 African languages (Adelani et al., 2025).

More targeted evaluation resources include NaijaSenti for Nigerian languages (Muhammad et al., 2022) and Kencorpus for Kenyan languages (Wanjawa et al., 2023). These Africa-focused frameworks complement broader initiatives like FLORES200 (Team et al., 2022), the Aya Dataset (Singh et al., 2024b), and Global-MMLU (Singh et al., 2024a).

Despite these developments and advances, significant challenges remain in African NLP research (Adebara and Abdul-Mageed, 2022; Issaka et al., 2024). Our work builds upon these foundations while addressing several key limitations in existing approaches, such as robust team coordination, cross-initiative knowledge transfer, deduplication of efforts, and intentional skill set development.

## 3 Methodology

## 3.1 Datasets

All Voices Platform. To address the fundamental challenge of data scarcity in African languages, we developed All Voices, a mobile-first platform that stands as the only solution specifically designed for data collection in any LRL (not just African languages). The platform's innovative approach enables direct translation between LRLs without requiring English as an intermediary, addressing a critical gap in the existing data collection infrastructure. In addition, All Voices distinguishes itself through its multimodal capabilities, which support the collection and validation of text and audio data. The platform features an intuitive, user-friendly interface that encourages broad participation, complemented by gamification elements, including a global leaderboard system that promotes user engagement. Importantly, All Voices is open and free to everyone, aligning with our mission to democratize language technology development. All Voices contributors provide informed consent for their contributions to be used for research purposes, including dataset creation, model training, and open-source distribution, with full transparency regarding data usage and the right to withdraw consent at any time.

The platform's architecture, built using ReactNative and Firebase, integrates user authentication and analytics, translation corpus management, and quality control components. Our authentication system provides comprehensive user profiling, tracking contributor demographics and expertise through quantifiable metrics, including successful translations and community validation scores. This system implements OAuth 2.0 authentication and role-based access control to ensure data integrity and user privacy. The translation corpus management system centrally stores both text and audio translations along with their metadata, and protects all data using AES-256 encryption at rest and TLS 1.3 during transmission. Translations undergo peer review requiring both a minimum threshold of positive validation (>5 upvotes) and an acceptable error margin (<3 downvotes) to achieve verified status. A key innovation is our recursive translation pipeline: verified translations become eligible source material for subsequent translations, creating a multiplicative effect in data collection.

p04-01.png

Figure 2: The All Voices platform interface demonstrating its dual functionality: direct text translation from English to Yoruba (left panel) and community-driven translation validation system (right panel). The mobile-first design enables participation from users with limited technical resources.

Data Collection and Processing. Our dataset development methodology combines crowd-sourced translations through All Voices (Figure 2) with carefully curated open-source corpora. We integrate validated translations from our platform with established datasets, including NLLB (Team et al., 2022), CCMatrix (Wenzek et al., 2019), OpenSubtitles (Tiedemann, 2016), MultiCCAligned (El-Kishky et al., 2020), ParaCrawl (Bañón et al., 2020), XLEnt (El-Kishky et al., 2021), MultiParaCrawl (Bañón et al., 2020), LinguaTools-WikiTitles (Tiedemann, 2012), and CCAligned (El-Kishky et al., 2020). Additionally, we collect new datasets through our community partners.

p05-01.png

Figure 3: End-to-end processing pipeline showing multi-source integration, language-specific preprocessing, and statistical validation ensuring dataset quality.

Our data processing implements a robust two-tier approach combining general normalization with language-specific processing. The general normalization phase addresses universal text artifacts through Unicode normalization, character encoding standardization, and structural cleaning, including HTML removal and symbol standardization. The language-specific processing phase implements specialized handling for African language features, including morphological analysis, script variant normalization, tone mark standardization, and language identification, with custom rule sets developed for specific language families.

Next, our translation validation methodology implements a robust statistical framework for assessing translation quality through quantitative analysis of character-level distributions. The validation metric employs character ratio analysis between source and target texts, computed as the ratio of target text length to source text length. We analyze these ratios using z-score normalization within language-specific distribution, enabling the detection of statistical outliers while accounting for natural variations in text length across different language pairs. This approach is augmented with character overlap detection to identify potential artifacts or inappropriate text preservation, particularly crucial for languages sharing similar orthographic features.

Also, the threshold determination process implements an adaptive sampling methodology. For each language pair, we establish baseline distributions through initial sampling of 10,000 translation pairs, employing Kernel Density Estimation for robust distribution modeling. This approach effectively captures the non-Gaussian characteristics frequently observed in cross-lingual character distributions. Thresholds are dynamically computed using a modified Tukey method with an adaptive multiplier. This adaptive threshold mechanism automatically calibrates to language-specific characteristics, implementing more stringent filtering for language pairs that exhibit consistent ratios while allowing appropriate flexibility for pairs with inherently higher variability. The resulting validation framework effectively identifies and filters anomalous translations while maintaining sensitivity to legitimate linguistic variations across diverse African language families. The processed data sets are structured according to HuggingFace Dataset specifications, enabling seamless API integration.

## 3.2 Model Development

To evaluate the utility of our dataset and establish baselines for our languages, we experimented with Llama-3.2-1B (Grattafiori et al., 2024). We chose this model as our base because of its demonstrated multilingual capabilities and efficient parameter scaling, making it suitable for LRLs. Critically, while capable of tokenizing, this model has not been explicitly trained on any African language in our dataset. This provides a cleaner baseline for measuring the utility of our dataset during fine-tuning without risk of data contamination.

We employed full fine-tuning rather than parameter-efficient methods, as preliminary experiments with Quantization-aware Low-Rank Adaptation (QLoRA) (Üstün et al., 2024) yielded insufficient performance gains for our target languages. Our training pipeline uses supervised learning with a standardized instruction template: "Translate the following English text to X:", where X denotes the target African language.

Training leveraged NVIDIA H100 GPUs with the following parameters: batch size of 64 with 4-step gradient accumulation, maximum sequence length of 1024 tokens for both input and output, single epoch training using all available parallel data per language, learning rate of 5.0 × 10<sup>−5</sup> with cosine scheduling and 0.15 warm-up ratio, and BF16 mixed precision for memory efficiency. During inference, we maintained consistency with batch size 64 while using temperature 0.1, top-p 0.95, top-k 50, and maximum output length of 1024 tokens to balance diversity with quality and reproducibility.

## 3.3 Evaluation Metrics

Model performance was evaluated using a complementary set of metrics: BiLingual Evaluation Understudy (BLEU) (Wieting et al., 2019), which measures n-gram precision; METEOR (Banerjee and Lavie, 2005), which accounts for word stems and synonyms; COMET (Rei et al., 2020), which leverages multilingual embeddings to assess semantic similarity; and ChrF++ (Wang et al., 2025), which operates on character-level n-grams to better capture morphological variations common in African languages. Additionally, we employed Translation Edit Rate (TER) (Snover et al., 2006), which quantifies the minimum number of edits required to transform the hypothesis into the reference translation (where lower scores indicate better quality), and AfriCOMET (Wang et al., 2024), a neural metric specifically trained on African language pairs to better capture language-specific quality nuances.

Together, these metrics comprehensively assess translation quality across different linguistic aspects, from surface-level n-gram matching to semantic preservation and post-editing effort. We utilized the FLORES-200 dataset (Team et al., 2022) as our standardized test set, ensuring consistency across all languages and enabling direct comparison with other multilingual systems.

## 4 Results

Our comprehensive data collection yielded 19 billion tokens of monolingual text and 12,628 hours of aligned audio across 40 African languages (Table 2). Our analysis reveals distinct stratification patterns highlighting the digital divide within African languages themselves.

From a text perspective (measured in tokens), we observe four distinct scaling tiers:

1. Primary resource languages (>2B tokens): This tier includes Amharic (2.94B), Arabic (2.40B), Yoruba (2.36B), and Afrikaans (2.30B), reflecting sustained digitization efforts and strong institutional support.

2. Established digital languages (∼1–2B tokens): Languages such as Hausa (1.54B) and Tigrinya (0.92B) demonstrate robust digital presence, likely owing to consistent documentation and preservation initiatives.

3. Emerging digital languages (250M–1B tokens): A substantial group including Malagasy (839.12M), Somali (751.13M), Swahili (700.39M), and Xhosa (563.07M), show growing digital footprints but still lagging behind the top tiers.

4. Resource-constrained languages (<250M tokens): The majority of languages in our dataset fall into this category, including widely spoken languages such as Bambara (109.49M) and Luganda (121.17M). This tier reflects substantial gaps in textual data availability.

For audio resources (measured in hours), the stratification follows a different pattern, highlighting a distinct set of leading languages:

1. High-resource audio languages (>1,000 hours): Kinyarwanda (3,839.00h), Luganda (1,727.80h), Swahili (1,115.00h), and Arabic (2,721.52h) dominate in audio availability, often due to large-scale speech corpora or broadcast archives.

2. Established audio languages (500–1,000 hours): This tier is notably sparse, underscoring the scarcity of mid-scale speech datasets in African languages.

3. Moderate audio languages (100–500 hours): Includes Malagasy (325.14h), Twi (227.03h), Bemba (230.30h), and Ewe (147.00h), representing a mix of widely spoken languages and those with targeted speech collection efforts.

4. Low-resource audio languages (<100 hours): Many languages, including Kikongo, Rundi, Kanuri, Umbundu, and Fang, have either minimal or no audio data.

Overall, our analysis underscores two parallel digital divides: a textual divide, where a small set of languages capture the majority of tokens, and an audio divide, where a different but equally narrow set of languages dominate. Notably, the top three languages by text volume account for a disproportionate share of tokens, while the top three by audio hours similarly capture the bulk of recorded speech. This imbalance highlights the urgent need for targeted development of both textual and audio resources, particularly for languages with substantial speaker populations but limited digital presence.

p07-01.png

Table 2: Dataset composition across our 40 African languages sorted by token count, showing the distribution of tokens (in millions) and hours of audio data. Dashes (-) indicate no audio data available.

## 4.1 Translation Performance Analysis

Our experimental evaluation across 31 African languages reveals substantial and systematic improvements through fine-tuning, with distinct patterns emerging across language families and resource levels (Table 3). Nine languages were excluded from evaluation due to insufficient training data or absence from the FLORES-200 benchmark.

Baseline Performance. The base Llama-3.2-1B model demonstrates limited but non-trivial capability for African languages, revealing interesting patterns of cross-lingual transfer. ChrF++ scores range from 2.00 (Wolof) to 44.76 (Afrikaans), with a mean of 8.10, indicating minimal character-level understanding for most languages. COMET scores cluster between 0.16-0.68 (mean: 0.32), suggesting some semantic comprehension despite poor surface realization. Notably, Afrikaans shows exceptional baseline performance (ChrF++ 44.76, BLEU 32.98), leveraging its Germanic roots and Latin script. The extremely low baseline BLEU scores (mean: 2.27) across most languages confirm the model's inability to produce accurate n-gram sequences without language-specific training.

Fine-tuning Impact. Our dataset enables noticeable performance improvements, with average gains of +23.69 ChrF++, +0.33 COMET, and +15.34 BLEU points. The magnitude of improvement correlates inversely with baseline performance, suggesting effective transfer learning rather than simple memorization. Swahili exhibits the largest absolute ChrF++ improvement (+63.27 points), achieving near-parity with Google Translate (72.27 vs 75.81). Sesotho shows remarkable gains across all metrics (+61.79 ChrF++, +51.16 BLEU), while maintaining competitive performance against Google Translate. Languages with minimal baselines, including Fula, Wolof, and Kikongo, demonstrate that even severely under-resourced languages benefit substantially from targeted fine-tuning, achieving functional translation capability where none existed before.

Data Scarcity as the Primary Bottleneck. The comparison with Google Translate surfaces a finding with noticeable implications for the field. A 1B-parameter model, orders of magnitude smaller than the commercial system it is being compared against, matches or surpasses Google Translate in Yoruba (30.88 vs. 21.05 ChrF++), Twi (46.80 vs. 31.48), Arabic (31.52 vs. 28.46), and Luganda (24.91 vs. 23.55), despite Google Translate's vastly superior computational resources and training scale. This pattern is not incidental. In languages where Google Translate holds clear advantages, Kinyarwanda (24.65 vs. 70.27) and Igbo (33.42 vs. 45.92), our findings suggest the decisive factor is not architectural sophistication but training data volume. Conversely, our gains in Yoruba and Twi are achieved precisely because targeted dataset development compensates for scale. Also, it should be noted that we train on a relatively weak multilingual model without any extensive optimization for performance, as explained in section 3.2. Taken together, these results constitute an empirical suggestion that for LRLs, the ceiling on performance is set by data availability, not model capacity. Scaling models without first scaling data is therefore a misallocation of resources for this language tier.

p08-01.png

Table 3: Performance comparison between base Llama-3.2-1B (Llama1B), our Finetuned Llama-3.2-1B models (Ours), and Google Translate (GT) across different metrics (ChrF++, COMET, BLEU, Africomet, METEOR, and TER). Higher scores indicate better performance (except for TER, where lower scores are better).

Language-Specific Patterns. Three response profiles emerge from our analysis. High-responder languages (Swahili, Sesotho, Hausa) show dramatic improvements exceeding 40 ChrF++ points, suggesting optimal alignment between our dataset characteristics and model architecture. Steady improvers (Igbo, Shona, Somali) demonstrate consistent gains of 25-30 points across metrics, indicating robust but not exceptional adaptation. Challenging cases (Fon, Wolof, Bambara) show limited improvements despite fine-tuning, likely requiring specialized tokenization or architectural modifications to address their unique linguistic features.

Translation Edit Rate Analysis. The dramatic TER reductions, averaging 580.13 points lower after fine-tuning, provide crucial practical insights. Languages like Swahili achieve TER scores comparable to Google Translate (23.77), indicating production-ready quality requiring minimal post-editing. Even languages with modest BLEU improvements show substantial TER reductions, suggesting improved fluency and coherence that traditional metrics may not fully capture. This pattern holds particular significance for scenarios where post-editing cost determines practical viability.

Cross-Metric Correlations. While surface metrics (BLEU, ChrF++) show high correlation, the divergence between these and neural metrics (COMET, AfriCOMET) reveals important quality dimensions. Languages like Ewe show minimal COMET improvement (0.04) despite substantial ChrF++ gains (30.43 points), suggesting character-level improvements without the corresponding semantic enhancement. In contrast, Arabic shows strong COMET gains (0.33) with modest improvement in ChrF++, indicating semantic preservation despite surface-level challenges. These patterns underscore the importance of multi-metric evaluation for morphologically diverse African languages.

## 5 Conclusion

We demonstrate that the persistent underperformance of NLP systems for low-resourced languages is not an inevitable consequence of linguistic complexity or model limitations, but primarily a reflection of systemic data scarcity. Through the African Languages Lab, we show that targeted, high-quality dataset development, when coupled with rigorous collection and validation, can substantially close this gap. Across 40 languages, consistent and often large performance gains confirm that even modest-scale models can achieve competitive translation quality when provided with appropriate data, in some cases matching or surpassing commercial systems.

Our findings challenge a prevailing assumption in multilingual NLP: that scaling model size is the dominant pathway to improved performance. Instead, our results suggest that for low-resourced languages, data availability is the primary bottleneck and that investments in dataset creation yield disproportionately high returns. This reorients the optimization landscape for the field, suggesting that progress for underrepresented languages depends less on architectural innovation alone and more on deliberate, large-scale data infrastructure development.

Beyond technical contributions, this work establishes a replicable framework that integrates data collection, validation, and model development within a unified pipeline. Our open All Voices platform and associated methodologies demonstrate that scalable, community-centered approaches can generate high-quality resources across diverse linguistic contexts. Crucially, this approach not only produces datasets but also builds local capacity, positioning speakers and researchers as active participants in shaping their technological futures.

Taken together, our results indicate, with both data and demonstration, that the technological marginalization of African languages is not a fixed condition of the world. It is the product of underinvestment, and it responds, measurably and substantially, to systematic effort. Addressing it requires sustained coordination across data, infrastructure, and community engagement. By showing what is achievable with focused effort, this work provides both a benchmark and a blueprint for equitable language technology development, one that is extensible beyond Africa to low-resourced languages globally.

## 6 Limitations

## 6.1 Model Architecture and Scale Constraints

Our experiments utilize Llama-3.2-1B as the sole base model, which, while demonstrating the utility of our dataset, may underestimate potential gains achievable with larger-scale architectures. The performance variance across language families, from 63.27 ChrF++ improvement for Swahili to minimal gains for Fon (-1.10), suggests that optimal model selection likely varies by linguistic typology. Additionally, our evaluation of 31 of 40 collected languages reflects FLORES-200 coverage limitations, potentially obscuring insights from the most critically under-resourced languages in our dataset.

## 6.2 Dataset Imbalance and Coverage

Despite assembling 19 billion tokens, our dataset exhibits a 147,000× disparity between the highest-resourced (Amharic: 2,944.95M tokens) and lowest-resourced (Fang: 0.02M tokens) languages. This imbalance directly correlates with performance outcomes: languages with >1B tokens achieve average ChrF++ scores of 45.66, while those with <100M tokens average 24.31. Furthermore, 13 languages lack audio data entirely, limiting multimodal model development. Our validation pipeline, while statistically grounded, operates without native speaker verification for 73% of languages, potentially missing dialectal variations that affect 28% of evaluated translations showing COMET-ChrF++ divergence exceeding 0.3.

## 6.3 Platform and Infrastructure

The All Voices platform, while innovative, currently operates primarily through mobile interfaces, which may limit participation from communities with different technology preferences or access patterns. The platform's quality control mechanisms, while systematic, may inadvertently favor certain linguistic varieties over others.

Overall, these constraints delineate several clear pathways for advancement. One direction is to explore architecture-specific optimizations for morphologically complex languages. Another is to implement active learning strategies that help address data imbalances. It is also important to develop evaluation metrics that are more sensitive to African language typologies. These limitations inform our ongoing work and highlight key areas for future research in African NLP.

## 7 Ethics Statement and Broader Impacts

Developing NLP technologies for LRLs demands rigorous ethical engagement, particularly in contexts shaped by historical exclusion, infrastructural inequities, and linguistic marginalization. Our work at the All Lab is grounded in a principled commitment to the public good, community accountability, and equitable technological development.

## 7.1 Data Collection Ethics

Our data collection through the All Voices platform operates on principles of voluntary, consent-based participation with full revocability rights. Contributors are informed of their rights, with explicit consent obtained for research purposes, including dataset creation, model training, and open-source distribution. The platform implements embedded reporting mechanisms for flagging offensive or culturally inappropriate content, with trained moderators reviewing submissions to maintain quality and cultural sensitivity. We acknowledge that automated validation procedures may miss dialectal nuances or culturally specific meanings, necessitating our ongoing collaboration with native speakers and community experts to expand linguistic coverage and cultural sensitivity.

## 7.2 Data Governance.

Our dataset management follows principles of responsible data stewardship and a commitment to openness. The majority of our dataset will be released publicly and made freely accessible to all researchers, developers, and community members, in direct alignment with our mission to democratize language technology development. We believe open access is a prerequisite for equitable progress in NLP: unnecessarily closed or gated resources reproduce the same structural barriers our work seeks to dismantle. However, certain data components remain subject to agreements with contributing communities that preclude full public release. For these components, we maintain a closed access framework to respect community rights and contributor agreements. All released data is accompanied by transparent documentation of its provenance, collection methodology, and validation procedures, enabling downstream users to engage with it responsibly. We remain committed to expanding the openly available portion of the dataset over time, in ongoing consultation with the communities whose languages and voices it represents.

## 7.3 Capacity Building and Research Development

Our structured research development program has mentored fifteen early-career researchers across four institutions through one-on-one mentorship, project development support, and transitions into extended research roles. This investment in local research leadership establishes sustainable capacity for African NLP development, ensuring that technical advancement aligns with cultural and linguistic expertise. By prioritizing skill development alongside technical innovation, we contribute to a sustainable talent pipeline that positions African researchers to lead future developments in their languages.

## 7.4 Societal Impact and Sustainability

Our work directly advances United Nations Sustainable Development Goals in education and inequality reduction through increased digital representation of marginalized languages. The platform enables community-led content creation and facilitates open knowledge transfer, democratizing access to digital tools while preserving linguistic and cultural heritage. With 88% of African languages severely underrepresented or completely ignored in computational linguistics, and 814 languages facing extinction risk, our framework provides critical infrastructure for language preservation.

## 7.5 Philosophical Framework and Future Vision

Guided by Ubuntu philosophy, emphasizing inclusivity, interdependence, and openness, we establish a framework for equitable NLP development. Our roadmap encompasses expanding language coverage, optimizing model architectures for low-resource languages, and deepening research collaborations. We acknowledge persistent challenges, including limited commercial viability for some LRL technologies and infrastructural constraints, yet our results demonstrate that systematic community engagement can effectively address technological marginalization. Through this comprehensive approach integrating technical innovation, cultural preservation, educational empowerment, and economic inclusion, we provide replicable models for equitable language technology development that can benefit millions of African language speakers while contributing to global linguistic diversity.

## Notes

1 To promote accessibility, we provide translations of this abstract in 10 African languages in Appendix C, generated using our fine-tuned models.

2 The dataset and trained models are publicly available at https://the-african-languages-lab.github.io/.

3 https://www.ethnologue.com/

4 https://deeplearningindaba.com/

5 A link to All Voices will be provided here after deanonymization

6 https://reactnative.dev/

7 https://firebase.google.com/

8 https://huggingface.co/

## References

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Gilles Adda, Sebastian Stüker, Martine Adda-Decker, Odette Ambouroue, Laurent Besacier, David Blachon, Hélène Bonneau-Maynard, Pierre Godard, Fatima Hamlaoui, Dmitry Idiatov, Guy-Noël Kouarata, Lori Lamel, Emmanuel-Moselly Makasso, Annie Rialland, Mark Van de Velde, François Yvon, and Sabine Zerbian. 2016. Breaking the unwritten language barrier: The bulb project. Procedia Computer Science, 81:8–14. SLTU-2016 5th Workshop on Spoken Language Technologies for Under-resourced languages 09-12 May 2016 Yogyakarta, Indonesia.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric nlp for african languages: Where we are and where we can go. Preprint, arXiv:2203.08351.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. Preprint, arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. Preprint, arXiv:2406.03368.

Cynthia Jayne Amol, Everlyn Asiko Chimoto, Rose Delilah Gesicho, Antony M. Gitau, Naome A. Etori, Caringtone Kinyanjui, Steven Ndung'u, Lawrence Moruye, Samson Otieno Ooko, Kavengi Kitonga, Brian Muhia, Catherine Gitau, Antony Ndolo, Lilian D. A. Wanzare, Albert Njoroge Kahira, and Ronald Tombe. 2024. State of nlp in kenya: A survey. Preprint, arXiv:2410.09948.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Andrew Caines. 2015. The geographic diversity of nlp conferences. MAREK REI, arXiv:1503.06733. Version 2.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Qingxiu Dong, Lei Li, Damai Dai, Ce Zheng, Jingyuan Ma, Rui Li, Heming Xia, Jingjing Xu, Zhiyong Wu, Tianyu Liu, Baobao Chang, Xu Sun, Lei Li, and Zhifang Sui. 2024. A survey on in-context learning. Preprint, arXiv:2301.00234.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco GuzmÃ¡n, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020), pages 5960–5969, Online. Association for Computational Linguistics.

Ahmed El-Kishky, Adithya Renduchintala, James Cross, Francisco Guzmán, and Philipp Koehn. 2021. XLEnt: Mining a large cross-lingual entity dataset with lexical-semantic-phonetic word alignment. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10424–10430, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2020. Lanfrica: A participatory approach to documenting machine translation research on african languages. ArXiv, abs/2008.07302.

Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, and Omar Sanseviero. 2023. Afrodigits: A community-driven spoken digit dataset for african languages. Preprint, arXiv:2303.12582.

Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, and Benjamin Muller. 2023. In what languages are generative language models the most formal? analyzing formality distribution across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 2650–2666, Singapore. Association for Computational Linguistics.

Luke Gessler and Katharina von der Wense. 2024. NLP for language documentation: Two reasons for the gap between theory and practice. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 1–6, Mexico City, Mexico. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Ayyoob Imani, Peiqin Lin, Amir Hossein Kargaran, Silvia Severini, Masoud Jalili Sabet, Nora Kassner, Chunlan Ma, Helmut Schmid, André Martins, François Yvon, and Hinrich Schütze. 2023. Glot500: Scaling multilingual corpora and language models to 500 languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1082–1117, Toronto, Canada. Association for Computational Linguistics.

Sheriff Issaka, Erick Rosas Gonzalez, Lieqi Liu, Evans Kofi Agyei, Lucas Bandarkar, Nanyun Peng, David Ifeoluwa Adelani, Francisco Guzmán, and Saadia Gabriel. 2026. Translation as a scalable proxy for multilingual evaluation. Preprint, arXiv:2601.11778.

Sheriff Issaka, Zhaoyi Zhang, Mihir Heda, Keyi Wang, Yinka Ajibola, Ryan DeMar, and Xuefeng Du. 2024. The ghanaian nlp landscape: A first look. Preprint, arXiv:2405.06818.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

David D. Laitin, Rajesh Ramachandran, and Stephen L. Walter. 2019. The legacy of colonial language policies and their impact on student learning: Evidence from an experimental program in cameroon. Economic Development and Cultural Change, 68(1):239–272.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris C. Emezue, Anuoluwapo Aremu, Saheed Abdul, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. In International Conference on Language Resources and Evaluation.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Benjamin Rosman, Thamar Solorio, and Monojit Choudhury. 2024. The zeno's paradox of 'low-resource' languages. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 17753–17774, Miami, Florida, USA. Association for Computational Linguistics.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2024. How good are large language models on african languages? Preprint, arXiv:2311.07978.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – machine translation for africa. Preprint, arXiv:2003.11529.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. 2023. Neural machine translation for low-resource languages: A survey. ACM Comput. Surv., 55(11).

Shashank Rathi, Siddhesh Pande, Harshwardhan Atkare, Rahul Tangsali, Aditya Vyawahare, and Dipali Kadam. 2023. Trinity at SemEval-2023 task 12: Sentiment analysis for low-resource African languages using Twitter dataset. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1161–1165, Toronto, Canada. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. Preprint, arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 African languages. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1306–1320, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Nathaniel R. Robinson, Perez Ogayo, David R. Mortensen, and Graham Neubig. 2023. Chatgpt mt: Competitive for high- (but not low-) resource languages. Preprint, arXiv:2309.07423.

Oleh Shliazhko, Alena Fenogenova, Maria Tikhonova, Anastasia Kozlova, Vladislav Mikhailov, and Tatiana Shavrina. 2024. mGPT: Few-shot learners go multilingual. Transactions of the Association for Computational Linguistics, 12:58–79.

Kathleen Siminyu, Godson Kalipe, Davor Orlic, Jade Abbott, Vukosi Marivate, Sackey Freshia, Prateek Sibal, Bhanu Neupane, David I. Adelani, Amelia Taylor, Jamiil Toure ALI, Kevin Degila, Momboladji Balogoun, Thierno Ibrahima DIOP, Davis David, Chayma Fourati, Hatem Haddad, and Malek Naski. 2021. Ai4d – african language program. Preprint, arXiv:2104.02516.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, Daphne Ippolito, Enzo Ferrante, Marzieh Fadaee, Beyza Ermis, and Sara Hooker. 2024a. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. Preprint, arXiv:2412.03304.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. 2024b. Aya dataset: An open-access collection for multilingual instruction tuning. Preprint, arXiv:2402.06619.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Jörg Tiedemann. 2016. Finding alternative translations in a large corpus of movie subtitle. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3518–3522, Portorož, Slovenia. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in opus. In Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12), Istanbul, Turkey. European Language Resources Association (ELRA).

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Ayinde Hassan, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-Azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Samuel Njoroge, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Brian, Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. Preprint, arXiv:2311.09828.

Ruiqi Wang, Jiyu Guo, Cuiyun Gao, Guodong Fan, Chun Yong Chong, and Xin Xia. 2025. Can llms replace human evaluators? an empirical study of llm-as-a-judge in software engineering. Preprint, arXiv:2502.06193.

Barack Wanjawa, Lilian Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2023. Kencorpus: A kenyan language corpus of swahili, dholuo and luhya for natural language processing tasks. Journal for Language Technology and Computational Linguistics, 36(2):1–27.

Chris Wendler, Veniamin Veselovsky, Giovanni Monea, and Robert West. 2024. Do llamas work in English? on the latent language of multilingual transformers. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15366–15394, Bangkok, Thailand. Association for Computational Linguistics.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Edouard Grave. 2019. Ccnet: Extracting high quality monolingual datasets from web crawl data. Preprint, arXiv:1911.00359.

John Wieting, Taylor Berg-Kirkpatrick, Kevin Gimpel, and Graham Neubig. 2019. Beyond BLEU: Training neural machine translation with semantic similarity. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4344–4355, Florence, Italy. Association for Computational Linguistics.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. Preprint, arXiv:2304.04675.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. Preprint, arXiv:2402.07827.

## A Aggregated Paper Count Approach

p15-01.png

Table 4: Aggregate paper counts and ratios between high-resourced (HR) and African languages (2020-2024). The ratio shows the disparity in research visibility, with higher numbers indicating greater inequality in representation. Search term: "multilingual" "X" "large language models"

## B Detailed Evaluation Metrics

This appendix provides more per-language ChrF++ evaluation comparison. Table 5 compares our fine-tuned model against the Llama-3.2-1B baseline, Google Translate (GT), and state-of-the-art translation models (NLLB-Dist-600M and NLLB-1.3B) across 31 African languages.

p16-01.png

Table 5: Detailed ChrF++ evaluation scores across 31 African languages. The table compares the baseline Llama-1B model, our fine-tuned model (Ours), Google Translate (GT), and two sizes of the No Language Left Behind model (NLLB-Dist-600M and NLLB-1.3B). Dashes (–) indicate where languages we not supported.

## C Abstract Translations

Ten spyte daarvan dat Afrika-tale byna een derde van die wêreld se tale verteenwoordig, word hulle steeds krities onderbedien deur moderne NLP-tegnologieë, met 88 persent wat as erg onderverteenwoordig of heeltemal geïgnoreer word in rekenaarlinguistiek.

Ons bied die Afrika-tale Lab (All Lab), 'n omvattende navorsingsinisiatief wat hierdie tegnologiese gaping aanspreek deur sistematiese data-insameling, modelontwikkeling en empiriese analise.

Ons bydraes sluit in: (1) 'n kwaliteit-beheerde datainsamelingspyplyn, wat die grootste gevalideerde Afrika-multimodale spraak- en teksdatastel lewer wat strek oor 40 tale met 19 miljard tekstekens en 12,628 uur se belynde spraakdata; 2.

(2) uitgebreide eksperimentele validering wat toon dat selfs beskeie skaalmodelle, wanneer dit op geteikende taaldata ingestel is, aansienlike verbeterings oor onopgeleide basislyne behaal, gemiddeld +23.69 ChrF ++, +0.33 COMET en +15.34 BLEU punte oor 31 geëvalueerde tale;

en (3) 'n vergelykende analise teen Google Translate waarin 'n 1B-parametermodel die kommersiële stelsel in verskeie tale, insluitend Yoruba en Twi, ooreenstem of oortref, wat onthul dat dataskort, eerder as modelskaal, die primêre knelpunt vir NLP met lae hulpbronne vorm, en wat daarop dui dat sistematiese datastelontwikkeling buitensporige opbrengste vir tale met lae hulpbronne lewer.

Figure 4: Afrikaans Translation

ምንም እንኳን አንድ ሦስተኛ የሚሆኑት የዓለም ቋንቋዎች ቢወክሉም ፣ የአፍሪካ ቋንቋዎች በዘመናዊ የኤን.

የአፍሪካ ቋንቋዎች ላብራቶሪ (ሁሉም ላብ) ፣ በስልታዊ የመረጃ አሰባሰብ ፣ በሞዴል ልማት እና በተግባራዊ ትንተና ይህንን የቴክኖሎጂ ክፍተት የሚፈታ አጠቃላይ የምርምር ተነሳሽነት እናቀርባለን ።

የእኛ አስተዋፅዖዎች የሚከተሉትን ያካትታሉ- (1) በጥራት ቁጥጥር የሚደረግ የመረጃ አሰባሰብ መስመር ፣ ትልቁን የተረጋገጠ የአፍሪካ ብዝሃ-ሞዳል ንግግርን እና የጽሑፍ የውሂብ ስብስብን በ 40 ቋንቋዎች በ 19 ቢሊዮን የጽሑፍ ምልክቶች እና በ 12,628 ሰዓታት የተስተካከለ የንግግር መረጃ ያሰራጫል ።

(2) ሰፊ የሙከራ ማረጋገጫ በተቀነባበረ ቋንቋ መረጃ ላይ በተቀነባበረ ቋንቋ ሲቀናበሩ መጠነኛ ሞዴሎች እንኳን በተሻሻሉ የባህርይ መለኪያዎች ላይ ከፍተኛ ማሻሻያዎችን እንደሚያገኙ ያሳያል, በአማካይ + 23.69 ChrF ++, + 0.33 COMET እና + 15.34 BLEU በ 31 ቋንቋዎች የተገመገሙ ቋንቋዎች;

እና (3) በ Google ላይ የተነጻጸረ ትንታኔ ትርጉም በዮሩባ እና በትዊ ጨምሮ በበርካታ ቋንቋዎች የንግድ ስርዓቱን የሚያሟላ ወይም የሚበልጥ ሲሆን ይህም የመረጃ እጥረት ከሞዴል ሚዛን ይልቅ የዝቅተኛ ሀብት ኤንፒኤል ዋና ችግር መሆኑን በመግለጽ እና ስልታዊ የውሂብ ስብስብ ልማት ለዝቅተኛ ሀብት ቋንቋዎች ያልተመጣጠነ ውጤት ያስገኛል ።

Figure 5: Amharic Translation

Nangona imele phantse isinye kwisithathu seelwimi zehlabathi, iilwimi zesiNtu zisaxhatshazwa kakhulu zizixhobo zale mihla ze-NLP, kunye ne-88 pesenti echazwa njengezixhaphake kakhulu okanye ezingahoywanga kwaphela kwiilwimi zekhompyutha.

Sibonisa iLebhu yeeLwimi zaseAfrika (Zonke iiLabhu), inyathelo elibanzi lophando elijongana nesi sithuba sobuchwephesha ngokuqokelelwa kwedatha ngokucwangcisiweyo, uphuhliso lwemodeli, kunye nohlalutyo lobungqina.

Igalelo lethu libandakanya: (1) umbhobho wokuqokelela idatha elawulwa ngumgangatho, ovelisa eyona ntetho inkulu yase-Afrika yentetho yeendlela ezininzi kunye nedatha yokubhaliweyo eqala kwiilwimi ezingama-40 ezinamathelwano angama-19 ezigidi kunye neeyure ezili-12,628 zedatha yentetho ehambelanayo;

(2) ukuqinisekiswa okubanzi kokuvavanywa okubonisa ukuba nakwiimodeli ezinomgangatho othobekileyo, xa zilungiswe kakuhle kwidatha yolwimi ekujoliswe kuyo, zifezekisa ukuphuculwa okukhulu ngaphezulu kweziseko ezingafundiswanga, umyinge + 23.69 ChrF++, + 0.33 COMET, kunye + 15.34 amanqaku e-BLEU kwiilwimi ezingama-31 ezivavanyiweyo;

kunye (3) uhlalutyo oluthelekisayo ngokuchasene ne-Google Translate apho imodeli ye-1B-parameter ifaniswe okanye idlule kwinkqubo yorhwebo kwiilwimi ezininzi kubandakanya iYoruba kunye neTwi, ityhila ukuba ukunqongophala kwedatha, endaweni yesikali semodeli, yeyona nto iphambili kwi-NLP yezixhobo eziphantsi, kwaye iphakamisa ukuba uphuhliso lwedatha olucwangcisiweyo luneengxelo ezingalinganiyo kwiilwimi ezisezantsi.

Figure 6: Xhosa Translation

Licha ya kuwakilisha karibu theluthi moja ya lugha za ulimwengu, lugha za Kiafrika zinabaki bila kuhudumiwa na teknolojia za kisasa za NLP, na 88 zinawekwa kama zisizowakilishwa sana au kupuuzwa kabisa katika lugha za hesabu.

Tunawasilisha Maabara ya Lugha za Kiafrika (Maabara Yote), mpango kamili wa utafiti ambao unashughulikia pengo hili la kiteknolojia kupitia ukusanyaji wa data, ukuzaji wa modeli, na uchambuzi wa kisayansi.

Michango yetu ni pamoja na: (1) bomba la ukusanyaji wa data linalodhibitiwa na ubora, kutoa hotuba kubwa zaidi iliyohakikishwa ya Kiafrika na dataset ya maandishi inayozunguka lugha 40 na ishara za maandishi bilioni 19 na masaa 12,628 ya data ya hotuba iliyolingana;

(2) uthibitisho wa majaribio ya kina unaonyesha kuwa hata mifano ya kiwango cha chini, wakati imefungwa vizuri kwenye data ya lugha inayolengwa, inafikia maboresho makubwa juu ya msingi usio na mafunzo, wastani + 23.69 ChrF + + 0.33 COMET, na + 15.34 BLEU inaonyesha lugha 31 zilizopimwa;

na (3) uchambuzi wa kulinganisha dhidi ya Google Tafsiri ambayo 1B-kigezo mfano kuendana au kuzidi mfumo wa kibiashara katika lugha kadhaa ikiwa ni pamoja na Yoruba na Twi, akifafanua kuwa data uhaba, badala ya mfano wadogo, hufanya kikwazo kikuu kwa NLP chini rasilimali, na kupendekeza kwamba utaratibu wa maendeleo ya dataset mavuno kubwa anarudi kwa ajili ya lugha chini rasilimali.

Figure 7: Swahili Translation

Kunyangwe ichimiririra chikamu chimwe muzvitatu chemitauro yepasirese, mitauro yeAfrica inoramba isina kunyatsochengetedzwa nehunyanzvi hweNLP hwazvino, iine 88 muzana inoratidzwa zvakanyanya kusarongeka kana kuregeredzwa zvachose mumitauro yekomputa.

Isu tinopa iyo African Languages Lab (All Lab), yakazara yekutsvagisa chirongwa chinotarisana neiyi tekinoroji gwanza kuburikidza nekuunganidzwa kwedata, kusimudzira modhi, uye kuongorora kwesimba.

Mipiro yedu inosanganisira: (1) yepamusoro-yakatarwa data yekuunganidza pombi, ichipa yakakura yakasimbiswa yeAfrica yakawanda-modhi kutaura uye zvinyorwa dhatabhesi inotora mitauro makumi mana ine 19 bhiriyoni zvinyorwa zviratidzo uye maawa gumi nemaviri e data rekutaura data;

(2) yakakura experimental validation ichiratidza kuti kunyange mwero-pamwero yokutevedzera, kana wakanyatsorongwa pamusoro zvakanangwa mutauro Data, vabudirire zvikuru kuvandudzika pamusoro untrained baselines, avhareji + 23.69 ChrF ++, + 0.33 COMET, uye + 15.34 BLEU pfungwa mhiri 31 dzinoongororwa mitauro;

uye (3) kuongorora kuenzanisa kunopesana neGoogle Dudziro umo 1B-paramende modhi yakaenzaniswa kana kupfuura iyo yekutengesa sisitimu mumitauro yakati wandei kusanganisira Yoruba neTwi, ichiratidza kuti kushomeka kwedata, panzvimbo pechimiro chesekondi, kunopa mukana wekutanga wekuburitsa mari yepasi-NLP, uye kuratidza kuti dhizaini dhizaini yekuvandudza inopa zvisingaenzaniswi kudzoka kune yakaderera-sosi mitauro.

Figure 8: Shona Translation

Na dia manakaiky ny ampahatelon'ny fiteny manerantany aza ny fiteny Afrikana, dia mbola tsy voatsinjovin'ny teknolojia NLP maoderina izy ireo, izay 88 isan-jato no sokajiana ho tena tsy voaresaka na tsy noraharahiana tanteraka tamin'ny fiteny kajy.

Manolotra ny African Languages Lab (Lab) izahay, fandraisana andraikitra fikarohana feno izay miresaka ity hantsana ara-teknolojia ity amin'ny alàlan'ny fanangonana angon-drakitra, ny fampandrosoana modely ary ny fanadihadiana momba ny fitiliana.

Ny fandraisana anjara ataonay dia ahitana: (1) fantsona fanangonana tahiry mifehy kalitao, manome ny angon-drakitra afrikanina maro karazana sy lahatsoratra maro izay maharitra amin'ny fiteny 40 miaraka amin'ny famantarana an-tsoratra 19 miliara sy 12,628 ora amin'ny angon-drakitra mifanaraka amin'izany;

(2) fanandramana fanandramana goavana manaporofo fa na dia ny modely maotina aza, rehefa mifanaraka tsara amin'ny angon-drakitra voafaritra, dia mahatratra fanatsarana goavana amin'ny tsy fahampian-tsakafo, averina + 23.69 ChrF ++, + 0.33 COMET, ary + 15.34 BLEU manondro ny 31 amin'ny fiteny valo;

ary (3) fampitahana ny fandikana teny amin'ny Google izay ahitana ny maodely 1B-parametre mifanaraka na mihoatra ny rafitra ara-barotra amin'ny fiteny maro, anisan'izany ny Yoruba sy ny Twi, izay mampiseho fa ny tsy fahampian'ny angon-drakitra, fa tsy ny ambaratongan'ny maodely, no tena fototry ny olana ho an'ny NLP ambany loharano, ary manolo-kevitra fa ny fampandrosoana ny angon-drakitra miverimberina dia miteraka fiverenana tsy mifandanja ho an'ny fiteny ambany loharano.

Figure 9: Malagasy Translation

N'agbanyeghị na ọ na-anọchite ihe fọrọ nke nta ka ọ bụrụ otu ụzọ n'ụzọ atọ nke asụsụ ụwa, asụsụ ndị Africa ka na-enweghị nkwado teknụzụ NLP nke oge a, na 88 percent nkewa dị ka ndị na-anọchite anya ma ọ bụ na-eleghara anya kpamkpam na asụsụ kọmputa.

Anyị na-ewetara Lab Lab (All Lab), atụmatụ nyocha zuru oke nke na-edozi ọdịiche nkà na ụzụ a site na nchịkọta data, mmepe ihe nlereanya, na nyocha nyocha. Onyinye anyị gụnyere: (1) pipeline nchịkọta data naachịkwa nke ọma, na-enye nkwupụta okwu na ederede ederede nke Africa kachasị ukwuu na ederede ederede 40 na ijeri ederede ederede 19 na oge 12,628 nke data okwu jikọtara;

(2) nkwado nnwale sara mbara nke na-egosi na ọbụna ụdị ndị dị ala, mgbe a na-ege ntị nke ọma na data asụsụ ezubere iche, na-enweta ọganihu dị ukwuu karịa ntọala ndị na-enweghị ọzụzụ, nkezi +23.69 ChrF +, +0.33 COMET, na +15.34 BLEU isi gafee asụsụ 31 a nyochara; na (3) nyocha ntụnyere megide Google Translate nke ụdị 1B-parameter dabara ma ọ bụ karịa usoro azụmahịa n'ọtụtụ asụsụ gụnyere Yoruba na Twi, na-ekpughe na ụkọ data, kama ịbụ ọnụ ọgụgụ nlereanya, bụ isi ihe na-akpata NLP dị ala, ma na-atụ aro na mmepe dataset na-eweta nloghachi na-enweghị atụ maka asụsụ ndị dị ala.

Figure 10: Igbo Translation

Duk da wakiltar kusan kashi aya bisa uku na harsunan duniya, harsunan Afirka sun kasance masu matukar damuwa da fasahar NLP ta zamani, tare da kashi 88 cikin ari da aka ƙayyade a matsayin masu tsananin rauni ko kuma ba a kula da su gaba aya a cikin ilimin harshe na lissafi.

Muna gabatar da Labaran Harsunan Afirka (All Lab), cikakken shirin bincike wanda ke magance wannan gibin fasaha ta hanyar tattara bayanai na yau da kullun, haaka samfur, da kuma bincike mai zurfi.

Gudummawarmu sun haa da: (1) bututun tattara bayanai mai sarrafa inganci, wanda ke samar da mafi girman ingantaccen magana da rubutu na Afirka da yare 40 tare da alamomin rubutu biliyan 19 da awanni 12,628 na bayanan magana masu daidaitawa;

(2) cikakken ingantaccen gwaji wanda ke nuna cewa ko da ƙananan samfura, idan aka gyara su akan bayanan harshe da aka yi niyya, suna samun ci gaba mai yawa akan tushen da ba a horar da su ba, matsakaicin maki +23.69 ChrF++, +0.33 COMET, da +15.34 BLEU a cikin harsuna 31 da aka kimanta;

da (3) wani bincike na kwatanta da Google Translate wanda a cikinsa 1B-siga model ya dace ko ya zarce tsarin kasuwanci a cikin harsuna da yawa ciki har da Yarbanci da Twi, yana nuna cewa ƙarancin bayanai, maimakon ma'auni na ƙira, ya zama babban abin toshewa don ƙarancin albarkatu NLP, kuma yana ba da shawarar cewa haakar bayanan tsarin yana haifar da dawowar da ba ta dace ba ga harsunan ƙarancin albarkatu.

Figure 11: Hausa Translation

p18-patch01.png

Figure 12: Arabic Translation

In kasta oo ay matalayaan ku dhowaad saddex-meelood meel ka mid ah luqadaha adduunka, haddana luqadaha Afrika waxay weli yihiin kuwo aan si dhab ah loo adeegsan teknoolojiyadda casriga ah ee NLP, iyada oo 88 boqolkiiba lagu tilmaamay inay yihiin kuwo si aad ah looga maarmay ama gebi ahaanba loo iska indho-tiray luqadaha xisaabta.

Waxaan soo bandhigeynaa Luqadaha Afrika Lab (Dhammaan Lab), oo ah hindise cilmi baaris oo dhameystiran oo wax ka qabanaya farqiga farsamo ee ku yimid xogta nidaamsan, horumarinta moodalka, iyo falanqaynta wax ku oolka ah.

Waxqabadkayagu waxaa ka mid ah: (1) dhuun xog ururin tayo leh oo la xakameeyay, oo soo saaraysa hadalka ugu badan ee la xaqiijiyay ee Afrikaanka ah ee qaabab badan leh iyo xogta qoraalka oo ku baahsan 40 luqadood oo leh astaamaha qoraalka 19 bilyan iyo 12,628 saacadood oo xogta hadalka isku toosan;

(2) ansaxinta tijaabo ballaaran oo muujinaya in xitaa moodooyinka yaryar, marka si wanaagsan loo habeeyo xogta luqadda la beegsaday, ay gaaraan horumarin la taaban karo oo ku saabsan xariiqyada aan la tababbarin, celcelis ahaan + 23.69 ChrF ++, + 0.33 COMET, iyo + 15.34 BLEU dhibcood oo dhan 31 luqadood oo la qiimeeyay;

iyo (3) falanqayn isbarbar dhig ah oo ka dhan ah Google Translate oo ah qaabka 1B-ga oo la jaanqaaday ama ka sarreeyay nidaamka ganacsiga ee luqado dhowr ah oo ay ka mid yihiin Yoruba iyo Twi, iyagoo muujinaya in xogta yaraanta, halkii ay ka ahaan lahayd cabbirka moodalka, ay ka dhigan tahay godadka hoose ee NLP, waxayna soo jeedinayaan in horumarinta xogta nidaamsan ay soo saarto soo celinta aan habboonayn ee luqadaha hoose ee kheyraadka yar.

Figure 13: Somali Translation
