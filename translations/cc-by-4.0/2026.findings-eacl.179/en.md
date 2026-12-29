> Source text of "AfriMMT-EA: Multi-domain Machine Translation for Low-Resource East African Languages" by Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini, https://aclanthology.org/2026.findings-eacl.179/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriMMT-EA: Multi-domain Machine Translation for Low-Resource East African Languages

Naome A Etori, Kelechi Ezema, Nathaniel Romney Robinson, Davis David, Alfred Malengo Kondoro, Elisha Ondieki Makori, Michael Samwel Mollel, Maria Gini

**Affiliations**  
Naome A. Etori1∗†, Kelechi Ezema2, Nathaniel R. Robinson3, Davis David4,  
Alfred Malengo Kondoro5, Elisha Ondieki Makori6, Michael S. Mollel7∗, Maria L. Gini1†  
1University of Minnesota – Twin Cities, USA; 2University of Colorado Boulder, USA;  
3Johns Hopkins University, USA; 4Black Swan, Tanzania; 5Hanyang University, South Korea;  
6University of Nairobi, Kenya; 7Sartify Company Limited, Tanzania  


## Abstract

Despite impressive performance and expanded language coverage in recent multilingual machine translation (MMT) systems, most African, and particularly East African, languages remain severely underrepresented in natural language processing (NLP) benchmarks, corpora, and state-of-the-art models (SOTA). With more than 2,000 languages spoken across Africa, current MT resources targets only a small fraction, leaving many languages underserved. To address this gap, we introduce AfriMMT-EA, the first large-scale multilingual MT dataset covering 53 East African languages across diverse domains. We expand low resource coverage by providing high-quality parallel data for many languages with no prior digital presence, including 23 new Kenyan and Tanzanian language pairs. We fine-tune Gemma-3-270M and Gemma-3-1B, to create our regionally adapted models Safari-270M and Safari-1B observing consistent translation quality improvements over strong off-the-shelf baselines, with the 1B model consistently outperforming the 270M variant across most languages. We release the dataset, trained models, and tools to lower barriers for researchers and communities, supporting more inclusive, robust, and culturally grounded MT research. All artifacts are publicly available at¹

## 1 Introduction

The pursuit of eliminating global language barriers has positioned machine translation (MT) at the forefront of NLP research. Recent progress in multilingual MT has been driven by large language models such as GPT-4 (Hurst et al., 2024; Achiam et al., 2023; OpenAI, 2023), o1 (Jaech et al., 2024) LLaMA (Touvron et al., 2023; Dubey et al., 2024), Mistral (Chaplot, 2023), Qwen3 (Yang et al., 2025), Gemma (Team et al., 2025), BLOOM (Le Scao et al., 2023), and expanding multilingual corpora for low-resource languages (LRLs) (Adelani et al., 2022b; Etori et al., 2025). These models demonstrate strong cross-lingual capabilities and are now widely adapted for translation tasks (Guo et al., 2024; Li et al., 2024). However, benefits from these advances remain unevenly distributed (Emezue and Dossou, 2022a; Orife et al., 2020a; Adebara et al., 2023). Despite rising interest in African MT, most existing systems still prioritize high-resource languages (Costa-Jussà et al., 2022), providing limited support for East African languages (Akera et al., 2022a; Martinus and Abbott, 2019). See Table 1.

p01-01.png

Figure 1: Safari: Multilingual MT for 53 East African Languages fine-tuned on AfriMMT-EA²

Over the past decade, African MT research has progressed through new models (Elmadany et al., 2024a; Costa-Jussà et al., 2022; Üstün et al., 2024; Conneau, 2019; Adelani et al., 2021; Tonja et al., 2024a; Buzaaba et al., 2025), benchmarks (Adelani et al., 2022b; Goyal et al., 2022; Reid et al., 2021a), and evaluation frameworks such as AfriCOMET (Wang et al., 2024). To date, East Africa continues to have limited language coverage, and existing pan-African benchmarks reinforce this gap by relying on a subset of commonly used languages, leaving many others, such as Tanzania dialects, entirely overlooked.

Recent research have explored regional-focused model approach as an alternative approach to global multilingual coverage. SEA-LION (Ng et al., 2025), SeaLLM (Nguyen et al., 2023), Sailor (Dou et al., 2024) demonstrate the effectiveness of such models for Southeast Asian (SEA) languages by extending multilingual open models LLaMA (Touvron et al., 2023) and Qwen (Bai et al., 2023). In Africa, InkubaLM (Tonja et al., 2024a) and Sunflower (Akera et al., 2025) extend this, showing the potential of localized modeling.

p02-01.png

Table 1: Comparison of East African coverage in existing MT datasets and models.

To address this gap, we adopt a region-focused localized modeling approach for East African languages, we introduce AfriMMT-EA, a large scale multilingual, multi domain MT benchmark covering 53 languages across Kenya, Uganda, Tanzania, Rwanda, and Ethiopia. We fine tune Gemma-3-(270M and 1B) (Team, 2025a) on all 714,490 translation pairs across 66 uni-directions (43M+ tokens). Our models achieve SOTA performance compared to the base model. We evaluate our models against the Open LLM Leaderboard³ We summarize the contribution of our paper as follows:

We introduce AfriMMT-EA, the first large-scale region-focused, multi-domain MT dataset for East Africa. Covering 53 local languages curated from diverse sources and partially translated by native speakers. Detailed breakdown of our contributions in terms of token counts, translation pairs, and domain coverage, in table 9

We expand MT research language coverage by introducing 11 Kenyan and 12 Tanzanian local languages into mainstream MT landscape, including one endangered language, one extinct language, and one language with no prior digital NLP support

We fine-tune Gemma-3-270M and Gemma-3-1B, release our models, dubbed as Safari-270M and Safari-1B, on AfriMMT-EA and providing a comprehensive evaluation across all 53 languages, where our regionally adapted safari models consistently outperform their Gemma base models and strong open multilingual off-the-shelf baselines.

## 2 Related Work

## 2.1 Multilingual MT for African Languages

MT research has historically prioritized high-resource languages (Reid et al., 2021a; Robinson et al., 2024; Workshop et al., 2022), leaving African languages underrepresented due to limited training and evaluation data (Adelani et al., 2022a; Etori and Gini, 2024; Ojo et al., 2023), with many still lacking reliable MT systems (Akera et al., 2022a). Despite broader coverage efforts (Nekoto et al., 2020; Bayes et al., 2024), substantial resource gaps persist. Existing tools such as Google Translate, Masakhane MT (Orife et al., 2020b) and prior multilingual corpora (Agic and Vulic, 2019) offer only partial support, with Swahili remaining the most developed East African language for MT (De Pauw et al., 2009). Recent multilingual LLMs (Achiam et al., 2023; Team et al., 2023; Cui et al., 2025) still underserve many East African languages (e.g., Bena, Hehe, Suba). This gap has motivated African-centered benchmarks and models such as IrokoBench (Adelani et al., 2024), AfroBench (Ojo et al., 2023), AfriMTE and AfriCOMET (Wang et al., 2023), InkubaLM (Tonja et al., 2024a), SALT (Akera et al., 2022b), Sunflower (Akera et al., 2025), Lugha-Llama (Buzaaba et al., 2025), Toucan (Elmadany et al., 2024a; Reid et al., 2021b), AfroLingu-MT (Elmadany et al., 2024b), AfroXLM-R (Alabi et al., 2022), and AfroXLMR-Social. Regionally focused trends, including Sunflower (Akera et al., 2025), SEA-LION (Ng et al., 2025), and SeaLLM (Nguyen et al., 2023), further emphasize localized modeling. Our work advances this direction by explicitly targeting East African languages such as Tanzanian dialects, which remain absent in prior MT research.

p03-01.png

Figure 2: Token distribution across AfriMMT-EA. Blue bars show total token counts per language on a log scale, using ISO codes. The orange line indicates the cumulative share of tokens across languages.

p03-02.png

Figure 3: Domain categories in our dataset and their distributions.

## 3 Methodology and Dataset

Our curation pipeline emphasizes data quality (Oladipo et al., 2023) through careful examination and selection of existing sources.

## 3.1 Language selection criteria

We selected languages from five East African countries, as outlined in §1, guided by four motivations. First, our team includes five native speakers from the region, specifically three from Tanzania and two from Kenya, whose linguistic expertise informed the selection. Second, as noted in §2, LRL data collection, annotation and alignment are resource-intensive, and training data-hungry models is costly. We therefore prioritized languages with available datasets, with collectors using their best judgment in sourcing materials. Third, current LLMs and benchmarks include only a few African languages such as Swahili, Hausa, Yoruba, and Amharic (Akera et al., 2025). AfriMMT-EA instead follows a region-first, language-centric strategy that centers East African languages as core research focus. Fourth, the five countries share English, Swahili, and many indigenous languages, which aligns with our uni-direction translation setup. Because our benchmark includes limited English→local data but far more Swahili→local pairs, Swahili serves as a strong pivot for cross-lingual transfer

## 3.2 Language characteristics

Most languages in AfriMMT-EA use Latin-based orthographies, ranging from standard Latin script such as Kikuyu, Suba, Luganda to Latin Extended and modified Latin scripts with long vowels, prenasalized consonants, diacritics, and glottal marking such as Tharaka, Marakwet, Borana, Samburu, Maasai. Tigrinya is written in the Ethiopic Ge'ez script and our dataset preserve that.

## 3.3 Data sources and composition

Regional Data Sources: We curated from multiple sources, initially we classified our data into five primary categories: (i) existing digital corpora, (ii) digitized physical or printed materials, (iii) specialized linguistic resources such as dictionaries, cultural narratives (dictionaries, glossaries, and cultural narratives); (iv) community and locally developed documents, such as native-speaker translations of existing texts; and (v) directly curated datasets, collected and annotated through our data curator platform shown in Figure 6.

## 3.4 Domain Composition and Distribution

Our corpus spans multiple domains, as summarized in Figure 3,Table 2 and Table 7. Kenya contributes the widest domain coverage, including politics, religion, short stories, cultural narratives, agriculture, folklore, African literature, lexical resources, education, and healthcare. Asubstantial portion is drawn from religious corpora, primarily sourced from Bible Translation & Literacy (BTL) and Bible.com. The data are complemented by digitized books, PDFs, and cultural archives processed through a Gemini-GUI, and by publicly available publications and research corpora (Mbogho et al., 2025; Wanjawa et al., 2022a; Adelani et al., 2022b; Team et al., 2022; Tiedemann, 2012). Tanzania. As shown in Table 2, Tanzanian data constitute 14.4% of the corpus and are drawn primarily from religious, lexical, and crowdsourced. The crowdsourced portion was collected through a controlled web-based translation interface, where native speakers submitted and validated translations As shown in Figure 6.

## 3.5 Data collection

We divided our data collection methodology into three main steps: searching and gathering, extraction and alignment. We then followed a structured data collection procedure. (i) First we found existing resources by querying research databases and search engines. Specifically,we searched for the language name in the ACL Anthology and used combinations of keywords such as "[language name] machine translation", "[language name] NLP", "[language name] Translation", and "[language name] African MT" on Google Scholar. We widen search for parallel corpora using the Lanfrica database and general Google search engine. Given the large number of query results, we focused on the most relevant entries. (ii) Second, we searched online for books, PDFs offering translations or supplementary language resources, including the Internet Archive. (iii) Third, we contacted researchers and community members from the languages' communities to identify potential data sources such as BTL⁷ While response rates were low, these contacts enabled us to obtain some otherwise unavailable datasets. (iv) Fourth, we engaged native speakers by posting calls for contributions to translation tasks on social media such as Facebook and LinkedIn. This yielded some additional data, though many participants were unable to complete the translations fully. (v) Fifth, we established a web-based platform, Argilla, that enables East Africans native speakers to voluntarily contribute to MT data for their own languages¹⁷. As shown in Figure 6 and Figure 8. Complete URLs for all external resources mentioned in this section are listed in Appendix J.

Data Extraction: After data gathering, we categorized the resources into seven types: (i) previously published parallel datasets, (ii) web sources with pre-aligned parallel sentences, (iii) web sources containing full-text articles accompanied by translations, (iv) PDFs with aligned parallel sentences, (v) human-translated data generated via the Argilla platform or native speaker contributors, (vi) Bible parallel translations, and (vii) other PDF sources. Previously published parallel datasets were combined at the beginning of the extraction process, including single-language resources such as KenTrans (Wanzare et al., 2022), Kencorpus (Wanjawa et al., 2022b), Lumasaba (Nabende et al., 2023), (Mbogho et al., 2025) and (Wanjawa et al., 2022a). We customized extraction procedures for PDFs, websites, and other sources, leveraging Gemini 2.5 Flash (Comanici et al., 2025)¹⁰, with prompt-driven workflows followed by human-in-the-loop quality assurance (See Fig. 4.). The extraction and annotations team included two Kenyan native speakers, three Tanzanian native speakers, and one Nigerian collaborator with linguistic familiarity in Ugandan languages. Although this did not cover all included languages, the annotators' knowledge of related regional languages ensured accuracy, supported by careful quality control.

Data Alignment: The alignment process was crucial for transforming raw bilingual data into structured parallel data suitable for our downstream MT task. For web and document-based sources containing unsegmented text and their translations, we employed LLM-assisted segmentation and alignment with human verification. First, we copied text from the target languages directly from the original source text pair into the Gemini 2.5 Flash (Comanici et al., 2025) user interface, prompting it to identify and align corresponding sentence boundaries across source and target languages. The model segmented text based on punctuation, paragraph boundaries, and translation cues such as repetition or discourse markers. Next came our human validation phase. Annotators manually inspected the aligned segments to correct mismatches, missing sentences, or partial alignments. After verification, all aligned sentence pairs were organized and cleaned using Excel or Google Sheets and stored in comma-separated values (CSV) format.

## 3.6 Data preprocessing pipeline

Our Preprocessing pipeline was developed to construct a high-quality parallel multilingual translation dataset. The pipeline follows a systematic sequence of steps: (i) data ingestion from heterogeneous CSV sources with automatic encoding detection, (ii) comprehensive text cleaning to remove encoding artifacts, normalize whitespace and punctuation, and filter empty or invalid entries, (iii) de-duplication of exact translation pairs, (iv) tokenization and metadata enrichment, (v) concurrent processing for efficient handling of multiple languages, (vi) deterministic train-test splitting per language pair, (vii) quality assurance and statistical validation, and (viii) dataset export and publication, including a comprehensive README with statistics and language coverage for reproducibility.

Data Organization and Ingestion: The raw dataset was organized hierarchically by country and language, with each language pair stored in separate CSV files. We employed automatic encoding detection to handle files with varying character encodings UTF-8, UTF-8-BOM, Latin-1, CP1252, ISO-8859-1, ensuring proper text extraction regardless of original file format. This multi-encoding support was critical given the diverse sources and historical nature of some texts. Files with missing orcontent were logged for inspection.

Text Cleaning: To address common data quality issues in our corpora, each sentence was processed in a multi-stage cleaning procedure. The cleaning process began with systematic removal of encoding artifacts/erroneous UTF-8 symbols (e.g. √, ¬, ó)), byte-order marks, non-breaking spaces, and zero-width character artifacts from file format conversions and digitization processes. Regular expressions were used to identify and remove patterns such as unique accented characters, negation artifacts, and malformed Unicode sequences. Next, we normalized whitespace and punctuation, removed standalone accents, converted ASCII, and removed translation pairs shorter than 3 characters or consisting solely of punctuation marks. We counted tokens using the Gemma-3 tokenizer to track source and translation token counts for each pair, enabling analysis of translation length ratios and informing model training decisions.

p05-01.png

Table 2: Geographic Distribution of translation pairs by country. Kenya and Uganda dominate the dataset, together accounting for over 80% of the total data.

Deduplication and Dataset Splitting: To prevent data leakage and ensure model generalization, we implemented rigorous de-duplication. We removed translation pairs with identical source and translation text, and logged duplicate entries for inspection. The de-duplication process was applied globally across all languages to eliminate cross-contamination between language pairs. For dataset splitting, we employed a stratified approach that maintains the distribution of language pairs in both training and test sets. Each language pair was independently shuffled using a fixed random seed (42) for reproducibility, then split using an 80/20 ratio. A similar approach that maximizes data coverages was employed for languages with fewer pairs. This stratified splitting ensures every language pair is adequately represented in both splits while maintaining evaluation integrity. The final dataset structure has source language, target language, country of origin, token counts, processing timestamp, and processor version for traceability. Statistical validation confirmed zero remaining duplicates post-processing and verified the 80/20 split ratio across all language pairs.

## 4 Experimental Setup

We leverage pretrained instruction-tuned language models as our starting point, hypothesising that their inherent instruction-following capabilities will facilitate effective transfer learning for machine translation tasks. Our model selection strategy prioritises inference efficiency suitable for edge deployment and multilingual capabilities inherent in the tokenizer. Consequently, we focused on lightweight models, primarily targeting the sub-1B parameter range while including select compact models for comparison. The candidate models include the Gemma (270M and 1B) (Team, 2025a), Llama 3.2 (1B) (Grattafiori et al., 2024), Qwen 2.5 (0.5B) (Team, 2024; Yang et al., 2024), Phi-4-mini (3.8B) (Xu et al., 2025), and SmolLM2-Instruct (1.7B) (Allal et al., 2025). Given that our methodology relies strictly on Supervised Fine-Tuning (SFT) rather than pre-training, we assessed the models' tokenization efficiency using two metrics: Fertility (average tokens per word) and Proportion of Continued Words (fragmentation rate) (Penedo et al., 2025). As shown in Table 4, these metrics guided our final selection. Due to computational constraints preventing a full training/evaluation of all candidates, we proceeded with the Gemma family as it offered the optimal balance of tokenizer efficiency and model size.

p06-01.png

Table 3: ISO Language Codes, Names, Language Families, Regions (where the languages are spoken in Africa), Speaker Estimates, Vitality, and Digital Language Support, per Ethnologue (https://www.ethnologue.com).

p07-01.png

Figure 4: Data Collection Pipeline. Our framework integrates resource search, text extraction, and dual alignment (crowdsourced + Gemini-assisted) to produce validated East African multilingual data.

p07-02.png

Table 4: Comparison of tokenizer efficiency metrics (Fertility and PCW) across candidate base models, aggregated across all target languages.

## 4.1 Task Overview

We formulate AfriMMT–EA as a supervised MT task, where the model learns from parallel sentence pairs (x, y) drawn from the Swahili→local and English→local translation directions. Each training example is converted into a structured three-turn conversation following the Gemma-3 chat template: (1) a system instruction describing the translation task, (2) a user message specifying the translation direction and source text, and (3) an assistant response containing the target translation, see prompting strategy at Appendix I. Because every instance includes explicit source_language and translated_language fields, the model never needs to infer the target language. During fine-tuning, we use response-only training, applying loss exclusively to the assistant turn and masking all system and user tokens. At inference time, the model receives the same two-turn (system + user) prompt and must produce the target translation without access to the reference.

## 4.2 Baseline and Evaluation Models

We employ Gemma-3-(270M and 1B) (Team, 2025a) as baseline models, chosen for their strong multilingual,vocabulary capacity and lightweight design, which allows full fine-tuning and deployment in low-resource environments. To contextualize the performance of our fine-tuned models, we evaluate against open LLMs, including Meta-Llama-3.3 1B (Dubey and et al., 2024), Qwen3 family ( 0.6B and 1.7B) (Team, 2025b). All models are decoder-only that have demonstrated strong multilingual performance.

## 4.3 Evaluation Metrics

Evaluation uses the test split from the same dataset, filtered to match the trained language direction. We compute three complementary metrics: BLEU (Papineni et al., 2001), chrF++ (Popović, 2017), and TER (Snover et al., 2006), following common MT practice. All metrics are calculated using the sacrebleu library (Post et al., 2025) with international tokenization. Results are aggregated at the level of individual language pairs, and weighted by the number of test examples to compute overall averages. We record precision breakdowns, brevity penalty, and average system versus reference lengths.

## 4.4 Prompting Strategy

As explained in §4.1. We use a fixed ChatML template consisting of: (i) a system instruction defining the task, (ii) a user message containing the source, and target language, input sentence, (iii) the assistant translation. (See §I).

## 4.5 Hyperparameter optimization

The model was configured with a maximum sequence length of 2,048 tokens to accommodate longer translations. Hyperparameter optimization was conducted using Weights & Biases sweeps to identify optimal training configurations. The training process used the AdamW 8-bit optimizer for memory efficiency, with batch sizes and gradient accumulation steps varied across experiments. We employed a linear learning rate schedule with 5 warmup steps. The learning rate, weight decay, number of training epochs, and effective batch size (product of per-device batch size and gradient accumulation steps) were treated as hyperparameters subject to optimization. All experiments used gradient checkpointing via the Unsloth framework (Han et al., 2023) to reduce memory consumption during training. Translations were generated using greedy decoding (temperature=0.0) with a maximum length of 128 tokens. We employed batch inference with a batch size of 256 to accelerate evaluation, processing the entire test set efficiently.

## 4.6 Supervised fine-tuning

We perform supervised fine-tuning (SFT) on two base models, Gemma-3-270M and Gemma-3-1B (Team, 2025a) described in §4.2, to specialize them for AfriMMT-EA language in 66 language directions. Each model is trained using a chat-formatted parallel corpus with sentence alignment.

## 4.7 Inference Setting

At evaluation time, the model is switched to eval mode and queried using the same chat-style prompting schema as in training. For each test instance, we construct a prompt that specifies the translation direction along with the source text. Translations are generated using greedy decoding (temperature = 0.0) with a maximum of 128 new tokens. To improve throughput, we perform batched inference: prompts are grouped into mini-batches of size 16, tokenized, and decoded on device. For each output, the generated tokens following the prompt span are extracted and detokenized to obtain the hypothesized translation.

## 4.8 Logging and Artifact Reproducibility

All scores are saved to disk and logged to Weights & Biases. Aggregated predictions and metrics per language pair are stored as W&B artifacts for reproducibility.

## 5 Results and discussion

## 5.1 Impact of Regional Fine-Tuning

Figure 5 summarizes chrF++ and BLEU performance across 66 English→local and Swahili→local translation directions, comparing the base Gemma models with their regionally fine-tuned Safari variants and other open-source baselines. Regional fine-tuning achieves large improvements over the base Gemma models across nearly all language pairs. Both Safari-270M and Safari-1B substantially outperform their base counterparts, with Safari-1B achieving the best performance and consistent improvement overall. In particular, for Swahili→local translation, Safari-1B achieves chrF++ scores above 35 for the majority of language pairs, and exceeds 50 chrF++ for several high-performing directions such as Swahili→Luganda, Swahili→Giriama, Swahili→English, and Swahili→Kakwa. In contrast, the Gemma base models achieve chrF++ scores below 20 for over 80% of Swahili→local directions, with a substantial fraction remaining in the single-digit range.

## 5.2 Language Directional Asymmetry

Figure 5 shows a clear and consistent directional asymmetry between English→local and Swahili→local translation, with Swahili→local translation substantially outperforming English→local translation across languages. This pattern should be interpreted in light of the training data distribution: the models are exposed to substantially more Swahili→local parallel data than English→local, biasing learning toward Swahili as a more effective source pivot. Even under this constraint, the magnitude of the asymmetry is pronounced. For example, Swahili→English achieves 55.26 chrF++ / 33.14 BLEU (Safari-1B), whereas English→Swahili remains far weaker at 15.28 / 0.50, indicating that the model is significantly better at generating English given Swahili than the reverse. Luhya shows near-zero performance in the English direction (En→Luy: 2.43 chrF++, 0.03 BLEU) but performs better from Swahili (Sw→Luy: 37.40 / 14.66). Similar directional disparities appear for Giriama (25.84 / 3.44 vs. 53.95 / 28.25) and Luo (32.84 / 10.03 vs. 42.04 / 18.94). Among En→local directions, languages with better training coverage (e.g., En→Lug, En→Kik) achieve comparatively higher scores.

p09-01.png

Figure 5: chrF++ and BLEU models scores for English→local and Swahili→local across 66 language direction.

## 5.3 Model size comparison

Across the 66 translation directions in Figure 10 and Figure 11 Safari-1B model has the best performance, followed by Gemma-3-270M-FT, both of which exceed the Qwen baselines by wide margins in BLEU and chrF++. Specifically, Safari-1B attains a mean chrF++ of 33.65 compared to 26.17 for Safari-270M, and the same ordering holds for BLEU (mean 12.06 vs. 6.44). Llama-3-1B consistently outperforms both Qwen3-0.6B and Qwen3-1.7B, with the largest gaps appearing on "high-resource". For instance, in En↔Sw, Llama-3-1B yields substantially higher BLEU and chrF++ than either Qwen model, and the same pattern holds for other higher-test-sample directions such as Kikuyu↔English and Swahili→Giriama. Qwen3-1.7B reliably improves over Qwen3-0.6B, but these gains remain modest and do not close the large quality gap to Llama-3-1B.

## 6 Conclusion

Despite Africa's large population and rich linguistic diversity, multilingual models continue to offer limited coverage and uneven support for many African languages. In this work, we introduced AfriMMT-EA, a large-scale multi-domain MT dataset covering 53 East African languages across 66 translation directions. Using AfriMMT-EA, we fine-tuned GEMMA 3-270M and 3-1B models to produce East African regionally focused models, which we release as Safari-270M and Safari-1B, establishing strong MT baselines for East African languages. Our results demonstrate that region-specific data curation and fine-tuning substantially improve translation quality over base multilingual models, particularly for Swahili→local directions and common regional dialects. Our Safari models and datasets are publicly released to support Machine Translation Research for Low Resource languages. We underscore the need to expand LRL data for region-focused datasets, both as evaluation benchmarks and as finetuning resources for culturally inclusive MT systems.

## Limitations and Future Work

1. Our study covers 53 languages from five East African countries (Kenya, Uganda, Tanzania, Ethiopia, and Rwanda). Expansion to additional countries was constrained by data availability and curation resources, positioning AfriMMT-EA as a foundational step for future regional MT extensions.

2. Model training was limited by computational and financial resources. As a result, we fine-tuned only two Gemma-3 models and evaluated open-source systems, meaning observed performance gaps may not capture the full multilingual MT landscape. Broader model comparisons and ablations remain key future directions.

3. Although we rely on publicly released datasets under CC BY licenses with proper attribution, AfriMMT-EA includes more Swahili→local than English→local data, leading to directional performance asymmetries. Future work will expand English→local coverage to reduce this imbalance.

4. We acknowledge that BLEU and chrF may be unreliable for morphologically rich, LR East African languages, and thus may underrepresent true translation quality. Future work should incorporate human evaluations and semantic metrics to provide a more accurate assessment.

## Ethics Consideration

East African languages have long been marginalized in linguistic research and digital technologies. Our work aims to promote equitable representation in multilingual NLP while acknowledging the complex sociocultural histories that shape language use in the region. We recognize that some communities may hold differing views on the value of MT and language modeling. While some may welcome these tools for education, digital access, and language preservation, others may be concerned about data misuse, cultural commodification, or dilution of linguistic identity. We believe the potential social benefits outweigh these risks, particularly in supporting LRLs development.

Our dataset includes cultural, religious, and historical texts that may reflect outdated or sensitive viewpoints. We do not endorse these perspectives but preserve them to maintain linguistic authenticity. All data were either publicly accessible or shared with consent. Although our collection represents many languages, it may not capture full dialectal or community variation, potentially introducing bias.

We encourage continued evaluation across dialects and domains and emphasize that these resources should not be used for harmful purposes. Finally, AI tools such as ChatGPT, Gemini were used to assist documentation; all outputs were reviewed to ensure accuracy, cultural respect, and compliance with the ACL Code of Ethics.

## Acknowledgments

We would like to thank Sartify Company Limited and PAWA-AI for providing logistical support for data collection and access to computational resources. We also thank all volunteers, data contributors, annotators, and publishers for their support and for granting access to the materials used in this research.

## Notes

1 Project repository: https://github.com/NEtori21/Multilingual-Machine-Translation-for-East-Africa

3 https://github.com/hiyouga/LlamaFactory.

4 Language classification and vitality information were obtained from https://www.ethnologue.com/.

5 https://translate.google.com

6 https://www.masakhane.io/

7 Source URLs: btlkenya.org, bible.com, hf.co/datasets/allandclive/UgandaLex2

8 Source URLs: https://aclanthology.org, https://scholar.google.com, https://lanfrica.com/

9 https://archive.org/

10 https://wandb.ai/site/

11 https://github.com/AAUThematic4LT

## References

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively Multilingual Language Models for Africa. ArXiv:2212.10785 [cs].

David I Adelani, Dana Ruiter, Jesujoba O Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Awokoya, and Cristina España-Bonet. 2021. The effect of domain and diacritics in yor\ub\'a-english neural machine translation. arXiv preprint arXiv:2103.08647.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen Hassan Muhammad, Guyo Dub Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ayoade Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A Few Thousand Translations Go a Long Way! Leveraging Pre-trained Models for African News Translation. ArXiv:2205.02022 [cs].

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, et al. 2022b. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint arXiv:2205.02022.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, et al. 2024. Irokobench: A new benchmark for african languages in the age of large language models. arXiv preprint arXiv:2406.03368.

Zeljko Agic and Ivan Vulic. 2019. Jw300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics. Available at: https://scholar.google.com/scholar?cluster=8239399398272024687&hl=en&as_sdt=0,24.

Kabir Ahuja, Harshita Diddee, Rishav Hada, Millicent Ochieng, Krithika Ramesh, Prachi Jain, Akshay Nambi, Tanuja Ganu, Sameer Segal, Maxamed Axmed, et al. 2023. Mega: Multilingual evaluation of generative ai. arXiv preprint arXiv:2303.12528.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022a. Machine Translation For African Languages: Community Creation Of Datasets And Models In Uganda.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022b. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Benjamin Akera, Evelyn Nafula Ouma, Gilbert Yiga, Patrick Walukagga, Phionah Natukunda, Trevor Saaka, Solomon Nsumba, Lilian Teddy Nabukeera, Joel Muhanguzi, Imran Sekalala, et al. 2025. Sunflower: A new approach to expanding coverage of african languages in large language models. arXiv preprint arXiv:2510.07203.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Loubna Ben Allal, Anton Lozhkov, Elie Bakouch, Gabriel Martín Blázquez, Guilherme Penedo, Lewis Tunstall, Andrés Marafioti, Hynek Kydlíček, Agustín Piqueres Lajarín, Vaibhav Srivastav, Joshua Lochner, Caleb Fahlgren, Xuan-Son Nguyen, Clémentine Fourrier, Ben Burtenshaw, Hugo Larcher, Haojun Zhao, Cyril Zakka, Mathieu Morlon, Colin Raffel, Leandro von Werra, and Thomas Wolf. 2025. Smollm2: When smol goes big – data-centric training of a small language model.

Jinze Bai, Shuai Bai, Yunfei Chu, Zeyu Cui, Kai Dang, Xiaodong Deng, Yang Fan, Wenbin Ge, Yu Han, Fei Huang, et al. 2023. Qwen technical report. arXiv preprint arXiv:2309.16609.

Edward Bayes, Israel Abebe Azime, Jesujoba O Alabi, Jonas Kgomo, Tyna Eloundou, Elizabeth Proehl, Kai Chen, Imaan Khadir, Naome A Etori, Shamsuddeen Hassan Muhammad, et al. 2024. Uhura: A benchmark for evaluating scientific question answering and truthfulness in low-resource african languages. arXiv preprint arXiv:2412.00948.

Peter F Brown, John Cocke, Stephen A Della Pietra, Vincent J Della Pietra, Frederick Jelinek, John D Lafferty, Robert L Mercer, and Paul S Roossin. 1990. A statistical approach to machine translation. Computational Linguistics, 16(2):79–85.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. arXiv preprint arXiv:2504.06536.

Devendra Singh Chaplot. 2023. Albert q. jiang, alexandre sablayrolles, arthur mensch, chris bamford, devendra singh chaplot, diego de las casas, florian bressand, gianna lengyel, guillaume lample, lucile saulnier, lélio renard lavaud, marie-anne lachaux, pierre stock, teven le scao, thibaut lavril, thomas wang, timothée lacroix, william el sayed. arXiv preprint arXiv:2310.06825, 3.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, et al. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. arXiv preprint arXiv:2507.06261.

A Conneau. 2019. Unsupervised cross-lingual representation learning at scale. arXiv preprint arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Menglong Cui, Pengzhi Gao, Wei Liu, Jian Luan, and Bin Wang. 2025. Multilingual machine translation with open large language models at practical scale: An empirical study. arXiv preprint arXiv:2502.02481.

Guy De Pauw, Peter Waiganjo Wagacha, and Gilles-Maurice de Schryver. 2009. The sawa corpus: a parallel corpus english-swahili. In Proceedings of the First Workshop on Language Technologies for African Languages, pages 9–16.

Longxu Dou, Qian Liu, Guangtao Zeng, Jia Guo, Jiahui Zhou, Wei Lu, and Min Lin. 2024. Sailor: Open language models for south-east asia. arXiv preprint arXiv:2404.03608.

Abhimanyu Dubey and et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.12345.

Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Amy Yang, Angela Fan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Kevin Duh, Paul McNamee, Matt Post, and Brian Thompson. 2020. Benchmarking neural and statistical machine translation on low-resource african languages. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 2667–2675.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. Ccaligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024a. Toucan: Many-to-many translation for 150 african language pairs. arXiv preprint arXiv:2407.04796.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024b. Toucan: Many-to-Many Translation for 150 African Language Pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2022a. MMTAfrica: Multilingual Machine Translation for African Languages. ArXiv:2204.04306 [cs].

Chris C Emezue and Bonaventure FP Dossou. 2022b. Mmtafrica: Multilingual machine translation for african languages. arXiv preprint arXiv:2204.04306.

Naome Etori and Maria Gini. 2024. Rideke: Leveraging low-resource twitter user-generated content for sentiment and emotion detection on code-switched rhs dataset. In Proceedings of the 14th Workshop on Computational Approaches to Subjectivity, Sentiment, & Social Media Analysis, pages 234–249.

Naome A Etori, Kevin Lu, Randu Karisa, and Arturs Kanepajs. 2025. Lag-mmlu: Benchmarking frontier llm understanding in latvian and giriama. arXiv preprint arXiv:2503.11911.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-english machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316.

Naman Goyal, Cynthia Gao, Vishrav Chaudhary, Peng-Jen Chen, Guillaume Wenzek, Da Ju, Sanjana Krishnan, Marc'Aurelio Ranzato, Francisco Guzmán, and Angela Fan. 2022. The flores-101 evaluation benchmark for low-resource and multilingual machine translation. Transactions of the Association for Computational Linguistics, 10:522–538.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Jiaxin Guo, Hao Yang, Zongyao Li, Daimeng Wei, Hengchao Shang, and Xiaoyu Chen. 2024. A novel paradigm boosting translation capabilities of large language models. arXiv preprint arXiv:2403.11430.

Mandy Guo, Qinlan Shen, Yinfei Yang, Heming Ge, Daniel Cer, Gustavo Hernandez Abrego, Keith Stevens, Noah Constant, Yun-Hsuan Sung, Brian Strope, et al. 2018. Effective parallel corpus mining using bilingual sentence embeddings. arXiv preprint arXiv:1807.11906.

Daniel Han, Michael Han, and Unsloth team. 2023. Unsloth.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. Xtreme: A massively multilingual multi-task benchmark for evaluating cross-lingual generalisation. In International conference on machine learning, pages 4411–4421. PMLR.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, et al. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Aaron Jaech, Adam Kalai, Adam Lerer, Adam Richardson, Ahmed El-Kishky, Aiden Low, Alec Helyar, Aleksander Madry, Alex Beutel, Alex Carney, et al. 2024. Openai o1 system card. arXiv preprint arXiv:2412.16720.

Huda Khayrallah and Philipp Koehn. 2018. On the impact of various types of noise on neural machine translation. arXiv preprint arXiv:1805.12282.

Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagnè, Alexandra Sasha Luccioni, François Yvon, and Matthias Gallé. 2023. Bloom: A 176b-parameter open-access multilingual language model. Preprint. Available at https://inria.hal.science/hal-03850124/.

Jiahuan Li, Hao Zhou, Shujian Huang, Shanbo Cheng, and Jiajun Chen. 2024. Eliciting the translation ability of large language models via multilingual finetuning with translation instructions. Transactions of the Association for Computational Linguistics, 12:576-592.

Edwin A. Locke and Gary P. Latham. 2002. Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9):705–717.

Laura Martinus and Jade Z. Abbott. 2019. A Focus on Neural Machine Translation for African Languages. ArXiv:1906.05685 [cs].

Audrey Mbogho, Quin Awuor, Andrew Kipkebut, Lilian Wanzare, and Vivian Oloo. 2025. Building low-resource african language corpora: A case study of kidawida, kalenjin and dholuo. arXiv preprint arXiv:2501.11003.

Niklas Muennighoff, Thomas Wang, Lintang Sutawika, Adam Roberts, Stella Biderman, Teven Le Scao, M Saiful Bari, Sheng Shen, Zheng-Xin Yong, Hailey Schoelkopf, et al. 2022. Crosslingual generalization through multitask finetuning. arXiv preprint arXiv:2211.01786.

Peter Nabende, Naomi Muzaki, Claire Babirye, Jonathan Mukiibi, Jeremy Tusubira, Joyce Nakatumba-Nabende, and Andrew Katumba. 2023. Lumasaba Monolingual Corpus.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Jane Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkabir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Espoir Murhabazi, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Emezue, Bonaventure Dossou, Blessing Sibanda, Blessing Itoro Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages. ArXiv:2010.02353 [cs].

Raymond Ng, Thanh Ngan Nguyen, Yuli Huang, Ngee Chia Tai, Wai Yi Leong, Wei Qi Leong, Xianbin Yong, Jian Gang Ngui, Yosephine Susanto, Nicholas Cheng, et al. 2025. Sea-lion: Southeast asian languages in one network. arXiv preprint arXiv:2504.05747.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Zhiqiang Hu, Chenhui Shen, Yew Ken Chia, Xingxuan Li, Jianyu Wang, Qingyu Tan, et al. 2023. Seallms–large language models for southeast asia. arXiv preprint arXiv:2312.00738.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2023. Afrobench: How good are large language models on african languages. In 18th International Workshop on Semantic Evaluation (SemEval-2024), pages 1963–1978.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. Afrobench: how good are large language models on african languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095.

Akintunde Oladipo, Mofetoluwa Adeyemi, Orevaoghene Ahia, Abraham Owodunni, Odunayo Ogundepo, David Adelani, and Jimmy Lin. 2023. Better quality pre-training data and t5 models for african languages. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing, pages 158–168.

OpenAI. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020a. Masakhane – Machine Translation For Africa. ArXiv:2003.11529 [cs].

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, et al. 2020b. Masakhane–machine translation for africa. arXiv preprint arXiv:2003.11529.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2001. BLEU: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting on Association for Computational Linguistics - ACL '02, page 311, Philadelphia, Pennsylvania. Association for Computational Linguistics.

Guilherme Penedo, Hynek Kydlíček, Vinko Sabolčec, Bettina Messmer, Negar Foroutan, Amir Hossein Kargaran, Colin Raffel, Martin Jaggi, Leandro Von Werra, and Thomas Wolf. 2025. Fineweb2: One pipeline to scale them all–adapting pre-training data processing to every language. arXiv preprint arXiv:2506.20920.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post, Martin Popel, and Ozan Caglayan. 2025. Sacrebleu. Version 2.5.1.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021a. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021b. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. ArXiv:2109.04715 [cs].

Nathaniel R Robinson, Raj Dabre, Ammon Shurtz, Rasul Dent, Onenamiyi Onesi, Claire Bizon Monroc, Loïc Grobol, Hasan Muhammad, Ashi Garg, Naome A Etori, et al. 2024. Krey\ol-mt: Building mt for latin american, caribbean and colonial african creole languages. arXiv preprint arXiv:2405.05376.

Sebastian Ruder, Noah Constant, Jan Botha, Aditya Siddhant, Orhan Firat, Jinlan Fu, Pengfei Liu, Junjie Hu, Dan Garrette, Graham Neubig, et al. 2021. Xtreme-r: Towards more challenging and nuanced multilingual evaluation. arXiv preprint arXiv:2104.07412.

Felipe Sánchez-Martínez, Víctor M Sánchez-Cartagena, Juan Antonio Pérez-Ortiz, Mikel L Forcada, Miquel Espla-Gomis, Andrew Secker, Susie Coleman, and Julie Wall. 2020. An english-swahili parallel corpus and its use for neural machine translation in the news domain. In Proceedings of the 22nd Annual Conference of the European Association for Machine Translation, pages 299–308.

Edoardo Signoroni and Pavel Rychlỳ. 2023. Evaluating sentence alignment methods in a low-resource setting: An english-yorùbá study case. In Proceedings of the Sixth Workshop on Technologies for Machine Translation of Low-Resource Languages (LoResMT 2023), pages 123–129.

Steve Sloto, Brian Thompson, Huda Khayrallah, Tobias Domhan, Thamme Gowda, and Philipp Koehn. 2023. Findings of the wmt 2023 shared task on parallel data curation. In Proceedings of the Eighth Conference on Machine Translation, pages 95–102.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2020. Multilingual translation with extensible multilingual pretraining and finetuning. arXiv preprint arXiv:2008.00401.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Gemma Team. 2025a. Gemma 3.

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, et al. 2025. Gemma 3 technical report. arXiv preprint arXiv:2503.19786.

NLLB Team, Marta R. Costa-jussà, James Cross andOnur Çelebiand Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang anf Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Qwen Team. 2024. Qwen2.5: A party of foundation models.

Qwen Team. 2025b. Qwen3 technical report.

Jörg Tiedemann. 2012. OPUS – an open source parallel corpus. In Proceedings of LREC 2012, pages 2214–2218.

Atnafu Lambebo Tonja, Bonaventure FP Dossou, Jessica Ojo, Jenalea Rajab, Fadel Thior, Eric Peter Wairagala, Anuoluwapo Aremu, Pelonomi Moiloa, Jade Abbott, Vukosi Marivate, et al. 2024a. Inkubalm: A small language model for low-resource african languages. arXiv preprint arXiv:2408.17024.

Atnafu Lambebo Tonja, Olga Kolesnikova, Alexander Gelbukh, and Jugal Kalita. 2024b. Ethiomt: Parallel corpus for low-resource ethiopian languages. arXiv preprint arXiv:2403.19365.

Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, et al. 2023. Llama: Open and efficient foundation language models. arXiv preprint arXiv:2302.13971.

Ahmet Üstün, Viraat Aryabumi, Zheng Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, et al. 2024. Aya model: An instruction finetuned open-access multilingual language model. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15894–15939.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, et al. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997–6023.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022a. Kencorpus: Kenyan languages corpus.

Barack Wanjawa, Lilian D.A. Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2022b. Kencorpus: Kenyan Languages Corpus.

Lilian D.A Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, Barack Wanjawa, and Lawrence Muchemi. 2022. KenTrans: A Parallel Corpora for Swahili and local Kenyan Languages.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Haoran Xu, Baolin Peng, Hany Awadalla, Dongdong Chen, Yen-Chun Chen, Mei Gao, Young Jin Kim, Yunsheng Li, Liliang Ren, Yelong Shen, et al. 2025. Phi-4-mini-reasoning: Exploring the limits of small reasoning language models in math. arXiv preprint arXiv:2504.21233.

An Yang, Anfeng Li, Baosong Yang, Beichen Zhang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Gao, Chengen Huang, Chenxu Lv, et al. 2025. Qwen3 technical report. arXiv preprint arXiv:2505.09388.

An Yang, Baosong Yang, Binyuan Hui, Bo Zheng, Bowen Yu, Chang Zhou, Chengpeng Li, Chengyuan Li, Dayiheng Liu, Fei Huang, Guanting Dong, Haoran Wei, Huan Lin, Jialong Tang, Jialin Wang, Jian Yang, Jianhong Tu, Jianwei Zhang, Jianxin Ma, Jin Xu, Jingren Zhou, Jinze Bai, Jinzheng He, Junyang Lin, Kai Dang, Keming Lu, Keqin Chen, Kexin Yang, Mei Li, Mingfeng Xue, Na Ni, Pei Zhang, Peng Wang, Ru Peng, Rui Men, Ruize Gao, Runji Lin, Shijie Wang, Shuai Bai, Sinan Tan, Tianhang Zhu, Tianhao Li, Tianyu Liu, Wenbin Ge, Xiaodong Deng, Xiaohuan Zhou, Xingzhang Ren, Xinyu Zhang, Xipin Wei, Xuancheng Ren, Yang Fan, Yang Yao, Yichang Zhang, Yu Wan, Yunfei Chu, Yuqiong Liu, Zeyu Cui, Zhenru Zhang, and Zhihao Fan. 2024. Qwen2 technical report. arXiv preprint arXiv:2407.10671.

## A Literature Review

## B Evaluation Benchmarks, Dataset Creation, and MT Resources

Multilingual evaluation benchmarks such as MEGA (Ahuja et al., 2023), XTREME (Hu et al., 2020), FLORES-101 (Goyal et al., 2022), FLORES-200 (Team et al., 2022), XTREME-R (Ruder et al., 2021), and COMET (Rei et al., 2020) cover only a small set of African languages, limiting their utility for assessing MT quality in low-resource settings. Yet an MT system is only as good as its training data (Sloto et al., 2023): high-quality parallel corpora remain the gold standard, providing the aligned bilingual signal required for robust translation learning (Signoroni and Rychlỳ, 2023; Sánchez-Martínez et al., 2020; Duh et al., 2020; Locke and Latham, 2002; Brown et al., 1990). Acquiring clean bitexts, however, is one of MT's most persistent challenges, especially for LRLs (Guo et al., 2018), where noise from misalignment, untranslated segments, or incorrect translations can significantly degrade performance (Khayrallah and Koehn, 2018). Parallel data are typically created through document alignment, sentence alignment, or extraction from comparable corpora (Sloto et al., 2023), and we leverage all these approaches to produce clean bitexts (Signoroni and Rychlỳ, 2023). Several initiatives have advanced African MT—including Masakhane (Orife et al., 2020b), MAFAND-MT (Adelani et al., 2022b), AfroBench (Ojo et al., 2025), Cheetah (Adebara et al., 2024), MMTAfrica (Emezue and Dossou, 2022b), and EthioMT (Tonja et al., 2024b). AfriMMT-EA extends this line of work by introducing large-scale, multi-domain parallel corpora for 53 East African languages.

## C Domain Composition

## C.1 Uganda

Uganda. Ugandan languages form the second largest share of the corpus (35.5%; Table 2). Most data come from UgandaLex2⁷, a Bible-based parallel dataset for 24 languages, complemented by smaller web and community contributions. We further expand domain coverage using Luganda resources, such as Luganda010224, Luganda_Sci-Math-Bio_Translations, Crowd-Validated-Paths, and luganda_test_select—covering educational, scientific, and community-curated (Appendix J

## C.2 Ethiopia and Rwanda

Ethiopia and Rwanda regions contributes 0.5% and 0.9% of the corpus respectively, shown in Table 2, primarily sourced from publicly available published materials, composed of mixed and religious domain. Table 7 details the distribution of translation pairs, token counts, and language representation, while Table 3 provides ISO codes, language families, regions spoken for each language.

## D Language and Translation Directions

AfriMMT-EA covers 53 languages from five East African countries: 24 in Kenya, 15 in Uganda, 11 in Tanzania, 1 in Rwanda, and 2 in Ethiopia. These languages fall within the Niger–Congo, Nilo–Saharan, and Afro–Asiatic families. The benchmark includes 11 Tanzanian and 12 Kenyan languages with no prior MT coverage. Swahili and English serve as pivot languages (Table 2). We provide 66 translation directions: 19 English→local and 47 Swahili→local. Of these, 13 languages include both English→X and Swahili→X (26 directions). The remaining 6 English only and 34 Swahili only directions show available data (Table 11).

## E Data Format

Table 6 presents the CSV schema used for the aligned dataset. The collection contains a total of 714,490 translation pairs, each stored as a structured row specifying the source and target languages, the original text, its tokenized representation, the translated segment, and the corresponding translation token. The schema also includes country information to support geographic attribution and dialect sensitive analysis. Metadata fields such as the processing timestamp and the pipeline version provide full traceability of data creation and enable reproducibility across preprocessing and alignment stages.

Quality metrics computed over the full dataset show that the average source text length is 86.1 characters, and the average translation length is 90.5 characters, reflecting the overall balance and consistency of the aligned segments. This standardized format facilitates reliable parsing, multilingual analyses, and seamless integration with downstream training and evaluation pipelines.

## F Argilla Web-based Translation Interface

p17-01.png

Figure 6: Argilla web-based translation interface. Each contributor is provided with a unique username and password for the specific language they wish to contribute to, allowing controlled access to submit translation data.

## G Instruction to Volunteers

## H Gemini Data Extraction Interface

p17-02.png

Figure 9: Gemini Data Extraction Interface. Internal interface used to automatically segment text data or bible chapter text into verse-aligned or parallel units, validate ordering and consistency, and export structured data for downstream annotation and MT pipelines.

## I Prompt for Each Model

p18-01.png

Figure 7: Annotation interface for Kihehe parallel data showing the Swahili source sentence and target translation input workflow. This is what a translator sees after logging in the Argilla web-based interface shown in Figure 6.

Listing 1: ChatML prompt template used for training and evaluation.

p18-02.png

## J External Resources and Dataset URLs

## K Data Format

Data Format: Our aligned datasets were stored in CSV format using a schema shown in Table 6 below. Each record represents a single translation pair with metadata describing its source, processing stage, and origin.

p19-01.png

Figure 8: Community engagement post announcing the AfriMMT-EA initiative. The campaign invited volunteers, researchers, and institutions across East Africa to contribute translation data for low-resource languages, promoting inclusive participation and grassroots dataset creation.

## L Language Distribution

As shown in Table 7 Our datasets comprises translation pairs across 53 East African languages from five countries: Uganda, Kenya, Tanzania, Rwanda, and Ethiopia. Table 7 presents the distribution of translation pairs, token counts, and language representation across the dataset. The distribution of languages in the dataset is uneven. Luganda (Uganda) dominates, accounting for 22.7% of the corpus with 162,446 translation pairs and over 8 million tokens. Kikuyu (Kenya) is the second most represented language at 14.0%, followed by Taita (Kenya) at 8.2% and English (Kenya) at 7.6%. Collectively, these four languages constitute more than half of the dataset.

The majority of languages (37 out of 52) represent less than 1% of the dataset each, highlighting the long-tail distribution typical of low-resource language collections. Kenya contributes the most languages to the dataset (21 languages), followed by Uganda (17 languages) and Tanzania (11 languages). Rwanda and Ethiopia contribute one and two languages respectively. Token counts vary significantly across languages, with source tokens ranging from 408 (Tigrinya) to 3,079,301 (Luganda), and translation tokens ranging from 90 (Tigrinya) to 5,061,186 (Luganda). This variation reflects both the different dataset sizes and the morphological characteristics of each language.

p20-01.png

Table 5: External resources and dataset URLs referenced in this work.

p20-02.png

Table 6: Schema of the aligned dataset stored in CSV format.

## M Experiments Results

## N Fertility Analysis and Sequence Length Distribution

To characterize structural variation across the languages in our corpus, we compute two standard corpus-level statistics used in machine translation: average sequence length and fertility. For each language ℓ, given Nℓ translation pairs with Sℓ total source tokens and Tℓ total target tokens, we define:

p20-patch01.png

Average sequence lengths quantify the typical sentence or segment length associated with each language, while fertility captures the degree of translation length expansion. High fertility values (> 1) indicate that target translations tend to be longer than their corresponding sources, often reflecting richer inflectional or agglutinative morphology. Lower fertility values (< 1) suggest more analytic structures or more compact surface forms.

Across the corpus, we observe substantial variation in both metrics. Many Bantu languages (e.g., Luganda, Kikuyu, Suba, Zanaki) exhibit fertility values in the 1.2–1.6 range and longer average target sequences, consistent with their complex agreement morphology and noun-class systems. Nilotic languages such as Luo, Pokot and English pairs show fertility closer to 1.0 or below, reflecting more analytic morphology. Tanzanian Bantu languages such as Gogo, Makonde, and Zanaki show some of the longest sequences in the dataset (40–60 tokens on average), whereas languages like Taita, Samburu, and Chonyi exhibit much shorter average lengths (< 15 tokens). The results highlight the significant typological diversity of East African languages and underscore the importance of adapting MT models to handle wide variation in morphological richness, sequence length, and translation length divergence As shown in Table 12.

Table 7: Language Statistics by Country

p21-01.png

p22-01.png

Figure 10: chrF++and BLEU scores for English→local and Swahili→local across 66 language pairs for models

## O Open Models Analysis

## P Instruction to Translators using Argilla Platform

p23-01.png

Figure 11: chrF++and BLEU scores for English→local and Swahili→local across 66 language pairs for models.

p24-patch01.png

Table 8: Specific token and translation pair contributions for the 53 East African Languages considered

p25-01.png

Table 9: Specific token and translation pair contributions for the 53 East African Languages considered. The New Tokens column highlights, in bold, our newly collected and curated datasets contributed by this paper, while the Old Tokens column reflects previously available resources.

p26-01.png

Table 10: chrF++, BLEU, and TER scores for fine-tuned models in 66 East African language pairs across different model sizes. Higher is better for BLEU/chrF++; lower is better for TER.

p27-01.png

Table 11: Zero-shot chrF++, BLEU, and TER scores for Gemma-3-270M and Gemma-3-1B base models (before any fine-tuning) on 66 East African language directions. For each direction and metric, the better score is in bold (higher is better for BLEU and chrF++; lower is better for TER).

p28-01.png

Table 12: Token-level fertility statistics across 53 East African languages, categorized into high (>1.5), medium (1.0–<1.5), and low fertility (<1.0). We compute fertility as a token-level ratio that measures how much a target-language translation expands or compresses the content of the source sentence.

p29-01.png

Table 13: Sequence length and fertility statistics for all languages.

p30-01.png

Table 14: Bidirectional BLEU and ChrF++ scores for Llama-3-1B, Qwen-3-0.6B, and Qwen-3-1.7B on AfriMMT–EA language pairs. X→Y and Y→X denote source and reverse translation directions for each language pair.

p31-01.png

Table 15: BLEU and ChrF++ for Llama-3-1B on bidirectional AfriMMT-EA language pairs. L<sub>1</sub> → L<sub>2</sub> and L<sub>2</sub> → L<sub>1</sub> share the same #samples within each pair.

p32-01.png

Table 16: BLEU and ChrF++ for Qwen-3-0.6B on bidirectional AfriMMT-EA language pairs.

p33-01.png

Table 17: BLEU and ChrF++ for Qwen-3-1.7B on bidirectional AfriMMT-EA language pairs.

## Translation Annotation Guidelines

## Task Description

Volunteers translate text between Swahili (source) and Kihehe (target).

## Instructions

1. Read the Swahili source text carefully.

2. Provide an accurate and complete translation in Kihehe.

3. Click outside the translation box or press Tab to save your entry.

4. Rate the translation quality using the provided scale.

## Important Notes

Your translation syncs automatically with the Final Translation field.

The sync indicator shows if both fields match.

If you edit the Final Translation directly, click Sync to update your translation.

## Quality Guidelines

Preserve the meaning of the source text.

Use natural, fluent Kihehe.

Maintain tone and style when appropriate.

Keep terminology consistent across translations.

Figure 12: Sample Volunteer Translation Annotation Guidelines for Swahili–Kihehe. These guidelines are found inside Argilla web-based interface shown in Figure 7
