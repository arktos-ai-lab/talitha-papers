> Source text of "AfriScience-MT: Towards Decolonizing Science in Africa through Text Translation" by Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate, https://aclanthology.org/2026.emnlp-main.757/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriScience-MT: Towards Decolonizing Science in Africa through Text Translation

Idris Abdulmumin, Tajuddeen Gwadabe, Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Nomonde Khalo, Ibrahim Said Ahmad, Abiodun Modupe, Anina Mumm, Sibusiso Biyela, Michelle Rabie, Johanna Havemann, Marek Rei, Jade Abbott, Vukosi Marivate

**Affiliations**  
Idris Abdulmumin1, Tajuddeen Gwadabe2, Shamsuddeen Hassan Muhammad3,  
David Ifeoluwa Adelani4,5, Nomonde Khalo6, Ibrahim Said Ahmad7, Abiodun Modupe1,  
Anina Mumm8, Sibusiso Biyela9, Michelle Rabie10, Johanna Havemann11, Marek Rei3,  
Jade Abbott12, Vukosi Marivate1,12  
1Data Science for Social Impact, University of Pretoria, 2Masakhane Research Foundation, 3Imperial College London,  
4Mila, McGill University, 5Canada CIFAR AI Chair, 6University of Cape Town, 7University of Wisconsin - Stevens Point,  
8Independent Consultant, 9University of South Africa, 10Independent Researcher, 11Access 2 Perspectives, 12Lelapa AI  
Contact: , 

## Abstract

The dominance of colonial languages in African education and scientific communication limits how hundreds of millions of speakers of African languages access and produce scientific knowledge. A core obstacle is the lack of established scientific terminology in these languages. We introduce AfriScience-MT, a parallel corpus covering six African languages (Amharic, Hausa, Luganda, Northern Sotho, Yorùbá, and isiZulu) across 11 scientific domains. Professional translators, working with expert science communicators, translated plain-language summaries of scientific papers into each target language and created new terms where none existed. We benchmark machine translation systems and large language models in zero-shot, few-shot, and fine-tuned settings. Our results show that closed-source models outperform all open-source models at both the sentence and document levels: GPT-5.4 and Gemini-3.1-Flash-Lite lead with average sentence-level COMET scores of 68.3 and 68.0, respectively, and tie at an average document-level COMET of 48.3. Among open systems, fine-tuned NLLB-1.3B reaches 67.3 at the sentence level, and TranslateGemma-12B reaches 44.0 at the document level with 1-shot in-context learning. We release AfriScience-MT to support benchmarking and document-level scientific African MT.

## 1 Introduction

Without literacy in the languages of the masses, science and technology cannot be culturally-owned by Africans – (wa Thiong'o, 1986)

In many African countries, colonial languages such as English, French, and Portuguese serve as the official languages of education and scientific communication (Bamgbose, 2000), excluding millions of indigenous-language speakers from accessing scientific knowledge. Translation has emerged as a decolonial practice to bridge this gap (Mazrui et al., 1998), with documented success in fields such as medicine and agriculture (Bamgbose, 2000; Alabi et al., 2025). However, the lack of standardized scientific terminology in African languages impedes accurate translation of scientific concepts. For example, Nekoto et al. (2020) reported difficulties translating COVID-19 surveys due to the absence of established scientific terminology in African languages.

To bridge this gap, we introduce AfriScience-MT, a parallel corpus developed with expert science communicators and professional translators that aims to decolonize science in Africa by translating scientific articles into six African languages from West (Hausa, Yorùbá), East (Amharic, Luganda), and Southern (Northern Sotho, isiZulu) Africa. The science communicators first develop summaries of 230 open-access papers, and the professional translators then translate these summaries while co-developing scientific terminology in these languages.

We describe the AfriScience-MT dataset and the terminology creation process and benchmark translation quality across several settings, including sequence-to-sequence and decoder-only LLMs (open- and closed-source) under zero-shot, in-context learning, and fine-tuning. We find that a fine-tuned NLLB, an encoder-decoder model, lands within 1 COMET of GPT-5.4 and Gemini-3.1-Flash-Lite at the sentence level and surpasses every fine-tuned open-weight LLM. For document-level translation, the newer proprietary models lead, and the best open-weight LLMs overtake the older GPT-4o and Gemini-1.5-Flash models. We also find that domain-specific data is essential and that artificial domain balancing hurts more than it helps. We release AfriScience-MT and the co-developed bilingual scientific glossaries, which we believe will help accelerate the decolonization of science in African languages.

## 2 Related Works

African datasets for machine translation: Building parallel corpora for African languages has long been a central challenge in low-resource MT, with early efforts relying on web mining and automatic alignment, e.g., ParaCrawl (Bañón et al., 2020) and CCAligned (El-Kishky et al., 2020). These resources advanced African MT, though noisy alignments and other quality issues (Kreutzer et al., 2022). Abdulmumin et al. (2024) identified inconsistencies and inaccuracies in the FLORES evaluation benchmark that can compromise the integrity of downstream evaluation.

Recent efforts emphasize manual translation for higher quality. Adelani et al. (2022a) created MAFAND-MT, a manually curated parallel corpus covering 21 African languages in the news domain. Elmadany et al. (2024) created Toucan with the AfroLingu-MT benchmark covering 43 African languages across 156 language pairs, enabling many-to-many translation between African languages. Closest to our work, Alabi et al. (2025) released AfriDoc-MT, a document-level corpus for five African languages (Amharic, Hausa, Swahili, Yorùbá, isiZulu) in the health and IT news domains, with over 10,000 parallel sentences per language pair. AfriScience-MT complements rather than supersedes AfriDoc-MT: we cover six African languages across 11 STEM domains, aligned at both the sentence and document level, and release the bilingual scientific glossaries the translators built during the work. Community efforts by Masakhane, like Nekoto et al. (2020) and Adelani et al. (2022b), have further advanced the field. Large-scale multilingual models have also improved coverage, with NLLB-200 (NLLB Team, 2024) supporting 55 African languages.

Scientific Translation in African Languages: Most existing MT resources for African languages focus on general-purpose or religious texts (Akhbardeh et al., 2021; Kreutzer et al., 2022), and no publicly available multi-domain STEM corpus for African languages exists at the coverage we target. This gap has tangible consequences: during COVID-19, rural healthcare workers struggled with untranslated medical guidelines (Nekoto et al., 2020), and STEM students face comprehension challenges when instruction relies solely on colonial languages (Prah, 2018). We address this by introducing the AfriScience-MT dataset, a multilingual corpus for scientific translation across eleven scientific disciplines in African languages, including co-developed terminology for concepts lacking standardized translations.

African-language coverage in the evaluated models Zero-shot numbers across Tables 2, 3, and 5 entangle model scale with pretraining exposure to African languages. Publicly disclosed coverage varies: NLLB-200 supports 55 African languages by design (NLLB Team, 2024); the Aya-family checkpoints target 101 languages, all six of ours included (Salamanca et al., 2026); AfriqueLLM is post-trained on African data explicitly (Yu et al., 2026); TranslateGemma is a translation-specialised Gemma release (Google Translate Research Team et al., 2026; Team et al., 2024b). The general-purpose open decoders (Llama-3 (Grattafiori et al., 2024), Gemma-2 (Team et al., 2024b)) do not disclose their African-language mix, and the closed models disclose neither the presence nor the volume of any African pretraining data. The closed-model zero-shot lead in Tables 3 and 5 therefore reflects both scale and undisclosed exposure, not scale alone.

## 3 AfriScience-MT Dataset

## 3.1 Languages and Data Source

The AfriScience-MT dataset covers six African languages representing major regions and language families of sub-Saharan Africa: Hausa and Yoruba (West Africa, Niger-Congo), Luganda (East Africa, Niger-Congo), Amharic (East Africa, Afro-Asiatic), and Zulu and Northern Sotho (Southern Africa, Niger-Congo). These languages are spoken by over 200 million native speakers across 15 countries ( Eberhard et al., 2025).

We selected 230 open-access English-language papers from three platforms: AfricArXiv, Zenodo, and Lens.org, spanning 11 scientific domains: Agriculture, Biochemistry, Biology, Chemistry, Computer Science, Engineering, Geography, Health, Indigenous Knowledge, Sociology, and Statistics. Two principles guided paper selection.

p03-01.png

Figure 1: Pipeline for constructing the AfriScience MT corpus: (1) paper selection across 11 domains, (2) layperson summarization by science communicators, and (3) translation into 6 African languages by professional translators, producing a multi-parallel corpus of 7,605 aligned English sentences.

Topic relevance We prioritized papers that introduce new scientific terminology and support undergraduate science education and communication, allocating 70% of selections to core natural sciences (biology, physics, medicine, and chemistry) to address terminology gaps in basic STEM concepts.

Author demographics We applied decolonial principles by prioritizing papers with African first authors, ensuring diversity of author nationalities across African regions, and gender representation.

## 3.2 Scientific Translation Methodology

We initially proposed full-text translation of scientific papers and conducted a collaborative workshop to train professional translators in processing technical academic content. However, post-training evaluation revealed that scientific translation required significantly more time than general-domain translation, with professional translators reporting up to a 10× increase in processing time. To address this, we adopted a two-stage process: expert summarization followed by professional translation (Figure 1).

Expert summarization A domain-expert science communicator first produced an expert-written structured summary (250–350 words) of each paper, preserving the technical terminology while simplifying sentence structure. The expert summaries allowed for professional translators (linguistically qualified but not domain specialists across the 11 STEM fields) to translate the unaltered abstracts and to coin the glossary terms selected by the science communicators. A glossary of scientific terms accompanied each summary; the per-language distribution is shown in Table 1.

Professional translation A professional translator then translated the expert summary, unaltered abstract, terminology, and definitions from English into the target African language. Finally, we aligned all translations across languages to ensure a high-quality multi-parallel corpus through a double-annotation protocol, which we enforced in weekly science-communicator/lead translator meetings.

## 3.3 Quality Control

We implemented multiple quality control measures across all stages of dataset creation. We selected peer-reviewed, open-access scientific publications as source texts and validated each lay summary for completeness and clarity. For each target language, the lead translator reviewed all translations to verify accuracy and maintain terminological consistency. Finally, we verified sentence- and document-level alignment between each translation and the source.

## 3.4 Dataset Statistics

The AfriScience-MT corpus comprises 230 scientific papers and 7,605 English sentences, each translated into the six African target languages (Table 1). The 11 scientific domains are not balanced: Health dominates with 2,605 sentences in the training split alone (cf. Table 14 in the Appendix), followed by Sociology, Biochemistry, and Biology (each 600–700 sentences). Further, token counts vary substantially across target languages, reflecting morphological and orthographic differences: Northern Sotho is the most token-rich at 256,464 tokens, Amharic and isiZulu are the most compact at ≈139k, and the English source has 179,517 tokens. Table 1 reports the bilingual scientific glossaries co-developed during translation and range from just over 100 to about 600 entries per language. The largest glossary is for Yorùbá.

p04-01.png

Table 1: AfriScience-MT data statistics and splits for machine translation experiments

## 4 Experimental Setup

To establish baselines on AfriScience-MT, we run machine translation experiments across all six languages. Our experiments focus on English→Target, reflecting the primary use case of translating scientific content from English into African languages. We also evaluate Target→English to assess bidirectional capability. We evaluate performance along four axes:

Directionality: English→Target (primary) and Target→English, plus a zero-shot African↔African (n-to-n) probe.

Models: seq2seq and decoder-only LLMs (open- and closed-source) under zero-shot, in-context learning (ICL), and fine-tuning.

Training scope: bilingual vs. multilingual.

Granularity: sentence- vs. document-level translation.

Table 1 shows the 80/10/10 dataset split for training, validation, and testing. Splits are made at the document level within each domain, so that every split contains documents from every domain and no within-paper sentences leak across splits.

Evaluation Metrics We report SSA-COMET (Li et al., 2025), the African-language-tuned variant of COMET (Rei et al., 2020), as our primary metric and chrF (Popović, 2015) as a surface-level secondary metric; we refer to SSA-COMET simply as COMET. We surface chrF in the body only when it changes a ranking or exposes a degeneration signal (a large COMET–chrF gap indicates fluent but off-target generation; Table 12 and Figure 2 in the Appendix); full per-pair chrF for every table is in Appendix E.5, and the rationale for using both metrics is provided in Appendix C.2. For document-level evaluation, we additionally use two LLM judges (GPT-5.5 and Gemini-3.1-Flash-Lite) for accuracy, fluency, and lexical/grammatical cohesion, following Sun et al. (2025) and Alabi et al. (2025); prompts are in Templates 3–5.

Fine-tuned baselines We fine-tune four seq2seq models: M2M100-418M and 1.2B (Fan et al., 2021), NLLB-600M and 1.3B (NLLB Team et al., 2022); and six open-weight LLMs: Llama3-8B (Grattafiori et al., 2024), Gemma2-9B (Team et al., 2024b), AfriqueLlama-8B and AfriqueQwen-8B (Yu et al., 2026), and the two Cohere Aya variants Tiny-Aya-Earth and Tiny-Aya-Global (Salamanca et al., 2026). LLM fine-tuning uses QLoRA in 4-bit NF4 with ranks r∈{4, 64}. Additionally, we used r∈{8, 16, 32,128} for Gemma2-9B and Llama3-8B in the multilingual-vs-bilingual analysis (Table 16 in the Appendix). We evaluate TranslateGemma-12B (Google Translate Research Team et al., 2026) in zero-shot and ICL only. Unless a size is given, NLLB and M2M100 refer to the larger NLLB-1.3B and M2M100-1.2B.

Zero- and few-shot evaluation We evaluate all eleven LLMs (seven open; four closed: GPT-4o (OpenAI et al., 2024), Gemini-1.5-Flash (Team et al., 2024a), GPT-5.4 (Singh et al., 2026), Gemini-3.1-Flash-Lite (Team, 2026)) in zero-shot and ICL.

p05-01.png

Table 2: Sentence-level zero-shot vs. fine-tuned performance (COMET). The four seq2seq models (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) and six open-source LLMs appear in both major groups; LLMs in the Fine-tuned group use per-pair LoRA r=64. Bold: best performance across zero-shot or Fine-tuned; italic: best performance within seq2seq or LLM model group. Note on Yorùbá chrF: tone marks penalise chrF disproportionately, since a single missing diacritic can wipe out most character n-gram matches for a word even when the translation itself is fine. Read the Yorùbá chrF numbers alongside COMET (Section C.2).

Unless a version is given, GPT and Gemini denote the newer GPT-5.4 and Gemini-3.1-Flash-Lite. At the sentence level, we use one shared configuration for all models – template5, 10-shot, T =0, with randomly sampled exemplars; at the document level, where inputs are long, we cap exemplars at one and report zero-shot and 1-shot ICL at T =0. Configuration justification, the semantic-vs-random retrieval and temperature ablations, and decoding controls are provided in Appendix C.1.

## 5 Results

Table 8 in the Appendix presents a language family-level view of the model performances.

## 5.1 Sentence-Level Performance

Effectiveness of supervised fine-tuning: Table 2 reports sentence-level COMET for both zero-shot and fine-tuned models across the 12 directional pairs. Fine-tuning proves beneficial across every model family. The strongest system overall is NLLB-1.3B fine-tuned on AfriScience-MT, averaging 67.3 COMET across all 12 pairs and reaching 70.7 on English→Northern Sotho. The smaller NLLB-600M follows at 66.7 avg – only 0.6 COMET behind despite being less than half the size, a strong efficiency result for African MT. The two M2M100 baselines fall further behind (62.6 / 62.1), confirming that NLLB's massively multilingual pre-training does the heavy lifting. Among the seven open LLMs (per-pair LoRA r=64), Tiny-Aya-Global leads at 64.9 avg, but its lead is suspect: in Target→English its COMET is unusually high while its chrF is well below the comparable open LLMs. This indicates a potentially fluent but off-target output that COMET rewards, whereas chrF does not (Table 12 in the Appendix). We therefore treat Gemma2-9B (57.9 avg) as the better-behaved best open reference for the rest of the paper. Appendix D reports a LoRA rank ablation (r=4 vs r=64, six open LLMs) and a bilingual vs. multilingual training-scope ablation across NLLB, Llama, and Gemma families.

p06-01.png

Table 3: Open vs. closed-source LLMs at sentence-level in-context learning (COMET), all rows at the uniform template5, 10-shot configuration (see Table 13 in the Appendix for the template/shot ablation that selected this config). Best open in the zero-shot block is the per-cell maximum across the seven open LLMs in Table 2. AfriqueLlama-8B, AfriqueQwen-8B, and TranslateGemma-12B degenerate at this prompt (visible as COMET ≫ ChrF in their rows); see Table 12 in the Appendix for their vanilla-prompt baseline. Bold: best performance across zero-shot and ICL; italic: best performance within open or closed model group. Note on Yorùbá chrF: tone marks penalise chrF disproportionately, since a single missing diacritic can wipe out most character n-gram matches for a word even when the translation itself is fine. Read the Yorùbá chrF numbers alongside COMET (Section C.2).

Directional asymmetry Across both seq2seq and LLMs, Target→English consistently outperforms English→Target, by 1 to 3 COMET on average for the strongest models and by much wider margins for weaker open LLMs. This reflects both the models' stronger English representations and the inherent difficulty of generating morphologically complex African target languages and is consistent across our zero-shot, ICL, and fine-tuned settings.

African↔African transfer Zero-shot NLLB-1.3B translates between our African languages without an English pivot (Figure 6 in the Appendix). The strongest results land in the Bantu targets Northern Sotho, Luganda, and isiZulu regardless of source (zul→nso 66.7 COMET, hau→nso 65.0, nso→lug 63.0); Yorùbá is uniformly weakest as both source and target. Pan-African communication within the Bantu family therefore need not route through English.

## 5.2 Zero- and Few-Shot LLM Prompting

Table 3 presents all eleven LLMs under our shared ICL configuration (template 5, 10-shot, T =0). GPT and Gemini (GPT-5.4 and Gemini-3.1-Flash-Lite) lead the sentence-level ICL average at 68.3 and 68.0, with GPT-4o at 65.4 and Gemini-1.5-Flash at 65.9. The remaining gap from several open LLMs to the leading closed models looks small in the COMET column but is partly misleading: three open LLMs, AfriqueLlama-8B, AfriqueQwen-8B, and TranslateGemma-12B, degenerate at this prompt, with COMET ≫ chrF in the companion Table 12 in the Appendix, also indicating fluent but off-target output that COMET tolerates and chrF penalizes. The two clean open models at this prompt, Llama3-8B and Gemma2-9B-IT, come within a few COMET of GPT-4o and Gemini-1.5-Flash and beat them on several Target→English pairs. Crucially, every open LLM is dominated by fine-tuned NLLB-1.3B (Table 2; per-domain breakdown in Figure 5 in the Appendix), so prompting is not a substitute for fine-tuning when domain-specific data is available.

For the open LLMs, almost all of the vanilla-to-templated gain is attributable to the prompt template rather than the shot count (Section E); for the three degenerate models above, the same template move drives a large negative ∆ chrF that is invisible to COMET. On the closed models, neither retrieval strategy (semantic vs. random) nor decoding temperature (T =0 vs. T =0.6) matters much at the adopted configuration: prompt template choice dominates both (Appendix E.4, and Figures 3 and 4 in the Appendix).

## 5.3 Cross-Domain Data Transfer

Table 4 evaluates whether out-of-domain African-language data (MAFAND-MT, primarily news) can substitute for or augment AfriScience-MT for scientific translation on the four MAFAND-supported pairs. Training NLLB-1.3B on AfriScience-MT alone outperforms training on MAFAND-MT alone by 5–10 COMET on average in both directions, with a substantial gap of 7.1 COMET (62.8 vs. 55.7) on English→Hausa. Combining the two corpora (+MF) does not help on COMET and slightly hurts the AS-MT-only score on some pairs: the in-domain signal is strong enough that mixing in news-domain data dilutes rather than augments it. chrF tells a more mixed story. On seven of the eight pairs adding MAFAND-MT matches or slightly beats AS-MT (largest gain 1.1 chrF on eng→hau), while COMET consistently favours AS-MT by 3–10 points. We treat this as a case where a small character-overlap gain from a broader corpus does not translate into a semantic gain, and defer to the semantic metric. This provides the clearest evidence in the paper that AfriScience-MT cannot be substituted for a generic news corpus.

At constant training volume, sampling-weight balancing within AfriScience-MT does not help: the natural distribution outperforms uniform sampling (τ=∞) by up to 8.3 chrF on English→Hausa, with data-rich domains hurt and only the smallest few helped (Table 14 and Figure 7 in the Appendix; full ablation in Appendix D.3).

## 5.4 Document Level Performance

Table 5 reports document-level COMET for all eleven LLMs at zero-shot and 1-shot ICL. GPT and Gemini lead the document-level average, both reaching 48.3 COMET, with the best open LLM (TranslateGemma-12B) at 44.0 and AfriqueLlama-8B at 42.0. GPT-4o and Gemini-1.5-Flash sit at 32–35, below both TranslateGemma-12B and AfriqueLlama-8B in both directions and both shot counts. The two-judge breakdown across accuracy, fluency, and lexical/grammatical mistakes, and the per-direction error-type distributions, are in Figure 8 (see Appendix F). Notably, the best open-weight model (TranslateGemma-12B) lands within 4.3 COMET of GPT-5.4 and Gemini-3.1-Flash-Lite and well above the older GPT-4o and Gemini-1.5-Flash, showing that competitive document-level scientific translation is attainable with a fully self-hostable model.

p07-01.png

Table 4: Cross-domain transfer for NLLB-1.3B fine-tuned on AfriScience-MT (AS-MT), MAFAND-MT (MF), or their union (+MF); COMET and ChrF on the four MAFAND-supported language pairs in both directions. Note on Yorùbá chrF: tone marks penalise chrF disproportionately, since a single missing diacritic can wipe out most character n-gram matches for a word even when the translation itself is fine. Read the Yorùbá chrF numbers alongside COMET (Section C.2).

## 5.5 Terminology Coverage

COMET reports overall adequacy but does not say whether the specialised terms actually made it into the output. Section 6 pins wrong translation of specialised terms as the dominant document-level failure, and we probe it at the sentence level using the released glossaries: for every test-split source sentence whose English side contains a glossary entry (whole-word match), we check whether the aligned target term appears in the model's output. Translators frequently used inflected or near-synonymous forms rather than the canonical dictionary entry, so the canonical form appears in only 42.0% of eligible references overall; we therefore report a raw hit-rate (over all eligible source occurrences) and a reference-conditional hit-rate restricted to sentences where the reference itself uses the canonical form. The full per-system, per-language table is in Appendix C.4.

Fine-tuning on AfriScience-MT raises NLLB-1.3B's terminology coverage by 9.8 raw and 17.2 reference-conditional points (23.7→33.5 raw; 49.0→66.2 reference-conditional): the fine-tuning gain visible in Table 2 sits precisely on the terminology axis. GPT-5.4 (80.8% raw / 95.3% reference-conditional) and Gemini-3.1-Flash-Lite (74.2% / 94.0%) over-produce the canonical dictionary form relative to the professional translations, while fine-tuned NLLB tracks the translator's register (33.5% raw against the 42.0% reference rate). GPT-4o (23.1% / 46.4%) does no better than zero-shot NLLB (23.7% / 49.0%) on either rate, mirroring the older-versus-newer closed-model gap already visible at document level. Yorùbá is hardest across every system, consistent with the tone-diacritic effect on character-level metrics noted in Tables 2–5.

p08-01.png

Table 5: Document-level zero-shot vs. 1-shot in-context learning (COMET). Two major groups, each with closed- and open-LLM models. Bold: per-language best performance across Zero-shot and 1-shot setups; italic: per-setup best performance (closed or open). Note on Yorùbá chrF: tone marks penalise chrF disproportionately, since a single missing diacritic can wipe out most character n-gram matches for a word even when the translation itself is fine. Read the Yorùbá chrF numbers alongside COMET (Section C.2).

## 6 Discussion

Among models we can fine-tune, in-domain data outweighs scale Among the models we can fine-tune, a 1.3B-parameter encoder-decoder trained on AfriScience-MT is stronger than every fine-tuned open-weight LLM in the paper and lands within 1 COMET of GPT-5.4 and Gemini-3.1-Flash-Lite at the sentence level (Tables 2 and 3), despite being orders of magnitude smaller. Scientific translation turns on terminology, register, and rhetorical structure that general-purpose pretraining underrepresents, and a small amount of in-domain parallel data supplies these directly. Breadth is not a substitute in this regime: adding general-domain news through MAFAND does not help, and flattening the natural domain distribution actively hurts (Tables 4 and 14 in the Appendix). Closed models with undisclosed pretraining exposure still hold a 0.7–1.0 COMET sentence-level lead and a 4.3 COMET document-level lead; the case for a self-hostable NLLB-1.3B is that it lands close enough to make on-premise African deployment viable (Section G).

The right tool depends on granularity The sentence- and document-level results point to different choices. For sentence-level scientific translation, the fine-tuned seq2seq model is the strongest open option and is competitive with GPT and Gemini, outperforming their older versions. By contrast, the open-vs-closed gap narrows at document level, with TranslateGemma-12B and AfriqueLlama-8B overtaking the older GPT-4o and Gemini-1.5-Flash (Table 5). Two mechanisms plausibly drive the shift: (i) a long source supplies enough in-context signal that broad general-purpose competence matters less when the input carries its own context, and (ii) prompt templating carries most of the open-LLM gain at the sentence level but has little room to help at document scale, where the closed models produce flat performance across templates (Table 17 in the Appendix). Model selection should therefore be driven by granularity rather than one best system.

An evaluation lesson Our main results survived the choice of metrics, but that was not automatic. SSA-COMET, like other learned metrics, can reward texts that are fluent but off-target: three open models produced high COMET at the templated prompt while their chrF collapses (Table 12 in the Appendix), and a multilingual NLLB checkpoint shows COMET and chrF disagreeing on which languages are hardest (Figure 2 in the Appendix). Reporting a surface metric alongside the semantic one turned these failures into a visible signal (a large COMET–chrF gap) rather than a silent inflation of scores. We therefore treat the two metrics as complementary by design and recommend the pairing for low-resource MT evaluation, where references are few and degeneration is easy to miss.

Terminology is the dominant failure mode Across both directions and all four closed models, mistranslated content (Wrong Translation) accounts for 77–80% of the document-level accuracy errors flagged by our judges, far outweighing omissions (13–17%) and hallucinated additions (5–7%; Figure 8 in the Appendix). For scientific text, a mistranslation is most often a specialized term rendered with a generic or incorrect equivalent. Lexical mistakes remain a substantial, persistent error type even for the newer models (Table 18 in the Appendix). This is precisely the gap our co-developed bilingual glossaries target (Table 1), which are largest for Yorùbá (587 entries). Getting specialized terminology right, rather than avoiding omissions or hallucinations, is therefore what most creates strong scientific translation in these languages.

## 7 Conclusion

We introduced AfriScience-MT, a parallel corpus for scientific translation covering six African languages across 11 scientific domains, comprising 230 papers and 7,605 parallel sentences co-developed with science communicators and professional translators. Alongside the corpus, we will release the bilingual glossaries built during translation and the full set of predictions, evaluations, and trained adapter weights.

Our main empirical result is that a fine-tuned NLLB-1.3B model reaches an average of 67.3 SSA-COMET across the 12 directional pairs, outperforming GPT-4o (65.4) and Gemini-1.5-Flash (65.9) and every fine-tuned open-weight LLM at sentence level (Tables 2 and 3). GPT and Gemini (GPT-5.4, Gemini-3.1-Flash-Lite) marginally outperform it, by 0.7–1.0 COMET (68.3 and 68.0). The bilingual fine-tuning advantage holds for both seq2seq and Gemma LoRA families; Llama-3.1-8B-Instruct LoRA is the exception where bilingual and multilingual training tie. At document level, GPT and Gemini lead at 48.3 average COMET, ahead of the best open-weight LLM (TranslateGemma-12B at 44.0) and of GPT-4o and Gemini-1.5-Flash (32–35). Domain-specific data is essential: substituting general-domain MAFAND-MT underperforms by 5–10 COMET, and forced domain balance hurts more than it helps. The directional asymmetry favouring Target→English over English→Target persists across setups. We discuss accessibility implications in Appendix G.

We provide a replicable template for decolonizing science in Africa by demonstrating that high-quality scientific translation into African languages is achievable with modest, openly available resources. Our open-source dataset, glossaries, and trained models enable researchers, educators, and policymakers to expand access to scientific knowledge in indigenous African languages. Future work will (i) expand to full-text translation rather than expert summarization, (ii) develop morphology-aware models to close the persistent English→Target gap, (iii) establish pan-African terminology standardization with community input, and (iv) extend coverage to additional languages and scientific domains.

## Acknowledgment

Idris Abdulmumin acknowledges the support of the ABSA UP Chair of Data Science. David Adelani acknowledges the support of Natural Sciences and Engineering Research Council (NSERC) of Canada, IVADO, and the Canada First Research Excellence Fund, and in part by the AI2050 program at Schmidt Sciences. Vukosi Marivate acknowledges the Data Science for Social Impact (DSFSI) Lab, supported by the ABSA Chair of Data Science and the African Institute of Data Science and AI (AfriDSAI). Vukosi Marivate was supported by the AI4D Africa Program (African Languages Lab), funded by the International Development Research Centre (IDRC), Canada and Foreign, Commonwealth & Development Office (FCDO), UK.

## Limitations

Coverage AfriScience-MT covers six African languages spoken by about 200M people but excludes the vast majority of the more than 2,000 languages spoken on the continent. The 11 scientific domains span our existing partner translators' interests rather than a representative sample of African scientific output; Chemistry (N=46 test sentences), Indigenous Knowledge (N=92), and Engineering (N=93) are underrepresented relative to Health (N=2,605). Results may not generalize to other languages, underrepresented domains, or resource regimes where the domain-specific signal is weaker than ours.

Evaluation We rely on SSA-COMET, chrF, and two LLM judges (GPT-5.5 and Gemini-3.1-Flash-Lite) rather than systematic human MQM by native bilingual domain experts. Three factors limit the risk this introduces. First, SSA-COMET is fine-tuned on human MT-quality judgments for sub-Saharan African languages and is the strongest learned metric reported for them, and we pair it with chrF precisely to expose the fluent-but-off-target failures a semantic metric can reward (Table 12 in the Appendix). Second, our main rankings hold under both metrics, so they are not metric artefacts. Third, the corpus itself was produced and verified by professional translators with per-language lead review, so human quality control sits in the data even where it is absent from system scoring. We additionally report inter-judge agreement (Table 19 in the Appendix) and treat absolute error counts as judge-dependent. Systematic expert evaluation of system outputs remains future work.

Modelling We compare a fixed set of M2M100, NLLB, and open-weight LLM families and do not study retrieval-augmented translation, post-editing, or chain-of-thought prompting; our LoRA sweep covers ranks 4, 8, 16, 32, 64,128 but fixes the remaining adapter choices (α=r, 4-bit NF4, one target-module set). These choices keep the comparison controlled and matched across systems, which is what our claims require: our conclusions concern the data and the deployment setting – in-domain data is decisive, and the best system depends on granularity – not a specific fine-tuning recipe, and the rank sweep already covers the main capacity axis. Stronger per-system engineering would likely raise absolute scores but is orthogonal to these conclusions.

Closed-model coverage Our closed baselines are two families at two generations each (GPT-4o, GPT-5.4; Gemini-1.5-Flash, Gemini-3.1-Flash-Lite); we did not evaluate other proprietary systems or higher-capacity tiers. We therefore make no claim that these are the strongest LLMs available; all comparisons are limited to the named models. Because our central result is that a small fine-tuned model is competitive with much larger proprietary ones, broader closed-model coverage would strengthen rather than overturn the argument.

## Ethical Considerations

This work engages with the decolonization of scientific knowledge in Africa. Translation is a pragmatic bridge but not a substitute for the broader project of valuing African languages in research, supporting African researchers, and recognising indigenous knowledge systems as sources of scientific authority. Terminology development decisions affect how concepts are understood and integrated into knowledge systems, and our translator-led approach may not reflect every community's preferences; we present the glossaries as contributions to ongoing conversations rather than authoritative standards.

Our trained models are research prototypes and are unsuitable for high-stakes deployment (medical, educational, or legal) without additional validation. Translation errors could cause patient harm, teach incorrect concepts, or affect rights. Users should validate quality with native speakers before deployment and engage African language communities as partners, not data sources.

Professional translators were fairly compensated. Compensation terms were discussed transparently and mutually agreed upon after translators were informed about the nature and intended use of the work. We acknowledge that this compensation is a one-time payment, not an ongoing benefit. AfriScience-MT will be openly released; the openness brings risks of commercial exploitation, low-quality redeployment, and surveillance. Users are encouraged to respect community preferences, acknowledge translator labour, and explore equitable benefit-sharing in future work. Training over 100 models for this paper consumed considerable computational resources with associated environmental cost.

Use of AI assistants We used a large-language-model assistant for grammar checks and plotting scripts. All scientific claims, experiments, and analyses are the authors' own.

## Notes

1 https://huggingface.co/datasets/masakhane/afriscience_mt

2 AfricArxiv (https://africarxiv.ubuntunet.net); Lens.org (https://www.lens.org); Zenodo (https://zenodo.org)

3 https://github.com/facebookresearch/fairseq/tree/main/examples/multilingual

4 This error was also reported by other users on the Hugging Face forums: https://discuss.huggingface.co/t/inconsistent-bleu-score-between-test-metrics-test-bleu-and-written-to-file-test-metric-predictions/6352

## References

Idris Abdulmumin, Sthembiso Mkhwanazi, Mahlatse Mbooi, Shamsuddeen Hassan Muhammad, Ibrahim Said Ahmad, Neo Putini, Miehleketo Mathebula, Matimba Shingange, Tajuddeen Gwadabe, and Vukosi Marivate. 2024. Correcting FLORES evaluation dataset for four African languages. In Proceedings of the Ninth Conference on Machine Translation, pages 570–578, Miami, Florida, USA. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, Andre N. Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin A. Ajibade, Tunde Oluwaseyi Ajayi, Yvonne Wambui Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Koffi Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire M. Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussà, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022b. Findings of the WMT'22 shared task on large-scale machine translation evaluation for African languages. In Proceedings of the Seventh Conference on Machine Translation (WMT), pages 773–800, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Farhad Akhbardeh, Arkady Arkhangorodsky, Magdalena Biesialska, Ondřej Bojar, Rajen Chatterjee, Vishrav Chaudhary, Marta R. Costa-jussa, Cristina España-Bonet, Angela Fan, Christian Federmann, Markus Freitag, Yvette Graham, Roman Grundkiewicz, Barry Haddow, Leonie Harter, Kenneth Heafield, Christopher Homan, Matthias Huck, Kwabena Amponsah-Kaakyire, Jungo Kasai, Daniel Khashabi, Kevin Knight, Tom Kocmi, Philipp Koehn, Nicholas Lourie, Christof Monz, Makoto Morishita, Masaaki Nagata, Ajay Nagesh, Toshiaki Nakazawa, Matteo Negri, Santanu Pal, Allahsera Auguste Tapo, Marco Turchi, Valentin Vydrin, and Marcos Zampieri. 2021. Findings of the 2021 conference on machine translation (WMT21). In Proceedings of the Sixth Conference on Machine Translation, pages 1–88, Online. Association for Computational Linguistics.

Jesujoba O. Alabi, Israel Abebe Azime, Miaoran Zhang, Cristina España-Bonet, Rachel Bawden, Dawei Zhu, David Ifeoluwa Adelani, Clement Oyeleke Odoje, Idris Akinade, Iffat Maab, Davis David, Shamsuddeen Hassan Muhammad, Neo Putini, David O. Ademuyiwa, Andrew Caines, and Dietrich Klakow. 2025. Afridoc-mt: Document-level mt corpus for african languages.

Ayo Bamgbose. 2000. Language and Exclusion: The Consequences of Language Policies in Africa. LIT Verlag Münster.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig. 2025. Ethnologue: Languages of the World, 28 edition. SIL International, Dallas, Texas.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzmán, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 5960–5969, Online. Association for Computational Linguistics.

AbdelRahim Elmadany, Ife Adebara, and Muhammad Abdul-Mageed. 2024. Toucan: Many-to-many translation for 150 African language pairs. In Findings of the Association for Computational Linguistics: ACL 2024, pages 13189–13206, Bangkok, Thailand. Association for Computational Linguistics.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. J. Mach. Learn. Res., 22(1).

Google Translate Research Team, Mara Finkelstein, Isaac Caswell, Tobias Domhan, Jan-Thorsten Peter, Juraj Juraska, Parker Riley, Daniel Deutsch, Cole Dilanni, Colin Cherry, Eleftheria Briakou, Elizabeth Nielsen, Jiaming Luo, Sweta Agrawal, Wenda Xu, Erin Kats, Stephane Jaskiewicz, Markus Freitag, and David Vilar. 2026. TranslateGemma Technical Report.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, Amy Yang, Angela Fan, Anirudh Goyal, Anthony Hartshorn, Aobo Yang, Archi Mitra, Archie Sravankumar, Artem Korenev, Arthur Hinsvark, Arun Rao, Aston Zhang, Aurelien Rodriguez, Austen Gregerson, Ava Spataru, Baptiste Roziere, Bethany Biron, Binh Tang, Bobbie Chern, Charlotte Caucheteux, Chaya Nayak, Chloe Bi, Chris Marra, Chris McConnell, et al. 2024. The llama 3 herd of models.

Tom Kocmi, Christian Federmann, Roman Grundkiewicz, Marcin Junczys-Dowmunt, Hitokazu Matsushita, and Arul Menezes. 2021. To ship or not to ship: An extensive evaluation of automatic metrics for machine translation. In Proceedings of the Sixth Conference on Machine Translation, pages 478–494, Online. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, Iroro Orife, Kelechi Ogueji, Andre Niyongabo Rubungo, Toan Q. Nguyen, Mathias Müller, André Müller, Shamsuddeen Hassan Muhammad, Nanda Muhammad, Ayanda Mnyakeni, Jamshidbek Mirzakhalov, Tapiwanashe Matangira, Colin Leong, Nze Lawson, Sneha Kudugunta, Yacine Jernite, Mathias Jenny, Orhan Firat, Bonaventure F. P. Dossou, Sakhile Dlamini, Nisansa de Silva, Sakine Çabuk Ballı, Stella Biderman, Alessia Battisti, Ahmed Baruwa, Ankur Bapna, Pallavi Baljekar, Israel Abebe Azime, Ayodele Awokoya, Duygu Ataman, Orevaoghene Ahia, Oghenefego Ahia, Sweta Agrawal, and Mofetoluwa Adeyemi. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

Senyu Li, Jiayi Wang, Felermino D. M. A. Ali, Colin Cherry, Daniel Deutsch, Eleftheria Briakou, Rui Sousa-Silva, Henrique Lopes Cardoso, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. SSA-COMET: Do LLMs outperform learned metrics in evaluating MT for under-resourced African languages? In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 12990–13009, Suzhou, China. Association for Computational Linguistics.

Ali Al'Amin Mazrui, Alamin M Mazrui, and Alamin Mazrui. 1998. The Power of Babel: language and governance in the African experience. University of Chicago Press.

Arvind Neelakantan, Tao Xu, Raul Puri, Alec Radford, Jesse Michael Han, Jerry Tworek, Qiming Yuan, Nikolas Tezak, Jong Wook Kim, Chris Hallacy, Johannes Heidecke, Pranav Shyam, Boris Power, Tyna Eloundou Nekoul, Girish Sastry, Gretchen Krueger, David Schnurr, Felipe Petroski Such, Kenny Hsu, Madeleine Thompson, Tabarak Khan, Toki Sherbakov, Joanne Jang, Peter Welinder, and Lilian Weng. 2022. Text and code embeddings by contrastive pre-training.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

NLLB Team. 2024. Scaling neural machine translation to 200 languages. Nature, 630(8018):841–846.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

OpenAI, :, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, Alex Paino, Alex Renzin, Alex Tachard Passos, Alexander Kirillov, Alexi Christakis, Alexis Conneau, Ali Kamali, Allan Jabri, Allison Moyer, Allison Tam, Amadou Crookes, Amin Tootoochian, Amin Tootoonchian, Ananya Kumar, Andrea Vallone, Andrej Karpathy, Andrew Braunstein, Andrew Cann, et al. 2024. Gpt-4o system card.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Kwesi Kwaa Prah. 2018. The challenge of language in post-apartheid south africa. Retrieved July, 19:2023.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A neural framework for MT evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685–2702, Online. Association for Computational Linguistics.

Alejandro R. Salamanca, Diana Abagyan, Daniel D'souza, Ammar Khairi, David Mora, Saurabh Dash, Viraat Aryabumi, Sara Rajaee, Mehrnaz Mofakhami, Ananya Sahu, Thomas Euyang, Brittawnya Prince, Madeline Smith, Hangyu Lin, Acyr Locatelli, Sara Hooker, Tom Kocmi, Aidan Gomez, Ivan Zhang, Phil Blunsom, Nick Frosst, Joelle Pineau, Beyza Ermis, Ahmet Üstün, Julia Kreutzer, and Marzieh Fadaee. 2026. Tiny aya: Bridging scale and multilingual depth.

Aaditya Singh, Adam Fry, Adam Perelman, Adam Tart, Adi Ganesh, Ahmed El-Kishky, Aidan McLaughlin, Aiden Low, AJ Ostrow, Akhila Ananthram, Akshay Nathan, Alan Luo, Alec Helyar, Aleksander Madry, Aleksandr Efremov, Aleksandra Spyra, Alex Baker-Whitcomb, Alex Beutel, Alex Karpenko, Alex Makelov, Alex Neitz, Alex Wei, Alexandra Barr, Alexandre Kirchmeyer, Alexey Ivanov, Alexi Christakis, Alistair Gillespie, Allison Tam, Ally Bennett, Alvin Wan, Alyssa Huang, Amy McDonald Sandjideh, et al. 2026. Openai gpt-5 system card.

Yirong Sun, Dawei Zhu, Yanjun Chen, Erjia Xiao, Xinghao Chen, and Xiaoyu Shen. 2025. Fine-grained and multi-dimensional metrics for document-level machine translation.

Yuqing Tang, Chau Tran, Xian Li, Peng-Jen Chen, Naman Goyal, Vishrav Chaudhary, Jiatao Gu, and Angela Fan. 2021. Multilingual translation from denoising pre-training. In Findings of the Association for Computational Linguistics: ACL-IJCNLP 2021, pages 3450–3466, Online. Association for Computational Linguistics.

Gemini Team, Petko Georgiev, Ving Ian Lei, Ryan Burnell, Libin Bai, Anmol Gulati, Garrett Tanzer, Damien Vincent, Zhufeng Pan, Shibo Wang, et al. 2024a. Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context. arXiv preprint arXiv:2403.05530.

Gemma Team, Morgane Riviere, Shreya Pathak, Pier Giuseppe Sessa, Cassidy Hardin, Surya Bhupatiraju, Léonard Hussenot, Thomas Mesnard, Bobak Shahriari, Alexandre Ramé, et al. 2024b. Gemma 2: Improving open language models at a practical size. arXiv preprint arXiv:2408.00118.

The Gemini Team. 2026. Gemini 3.1 flash-lite: Built for intelligence at scale.

Ngũgĩ wa Thiong'o. 1986. Decolonising the Mind: The Politics of Language in African Literature. Heinemann, Portsmouth, NH. Discusses how colonial languages dominate institutional frameworks and academic templates.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. Afriquellm: How data mixing and model architecture impact continued pre-training for african languages.

## A Data processing

## A.1 Translation cleaning

We applied a rigorous data-cleaning procedure to ensure translation quality. First, we removed untranslated sentences: cases where English text appeared unchanged in the target-language columns or vice versa (typically section names such as Abstract or Introduction). Second, we filtered out single-word sentences, which were often section headers (e.g., "Title," "Abstract," "Introduction") that provided little or no useful training signal even when translated. For sentence-level translation, we deduplicated English sentences while retaining their first occurrence and corresponding translations across all target languages to prevent the model from memorizing repeated content. At the document level, we retained such repetitions to preserve the natural flow and coherence of the document structure.

## A.2 Glossary normalization

Scientific terminology glossaries underwent preprocessing to facilitate consistent terminology matching during translation. We removed extraneous whitespace and converted all entries to lowercase, enabling case-insensitive matching between glossary terms and their occurrences in translated texts. This normalization proved essential for accurately identifying and evaluating scientific terminology usage across languages.

## A.3 Data splits

All models used identical 80/10/10 splits for training, validation, and test sets. Critically, splitting was performed at the domain level rather than randomly: we allocated complete papers (with all their sentences) to each split while ensuring every split contained at least one document from each of the 11 scientific domains. This domain-stratified approach maintains domain diversity across splits and prevents domain-specific overfitting, enabling robust evaluation of cross-domain generalization. Table 1 provides detailed statistics for each split, showing sentence and document counts per domain.

## B Fine-tuning details

## B.1 NLLB multilingual model

We fine-tuned the NLLB-200-distilled-600M model using Fairseq with multilingual training across all 12 language-pair directions simultaneously (eng→xxx and xxx→eng). The model was initialized from a pretrained checkpoint (facebook/nllb-200-distilled-600M) and fine-tuned using the default configuration provided in Tang et al. (2021). The default configuration uses a temperature sampling (τ = 1.5), source-side encoder language tokens with decoder language tokens, label smoothing (0.2), Adam optimizer (β<sub>1</sub> = 0.9, β<sub>2</sub> = 0.98, ϵ = 1e−06), inverse square root learning rate schedule with initial LR of 3e−05, 2,500 warmup updates, maximum 40,000 updates, dropout (0.3), attention dropout (0.1), weight decay (0.0), maximum tokens per batch (1,024), and gradient accumulation (update-freq=2). We saved checkpoints every 5,000 updates, retaining the last 10 checkpoints, and used seed 222 for reproducibility. The training employed encoder and decoder layer normalization before sublayers with embedding layer normalization.

## B.2 Bilingual M2M100 and NLLB models

We finetuned M2M100 (418M and 1.2B) and NLLB (600M and 1.3B) models using the Hugging Face Transformers library with finetuning script provided in Adelani et al. (2022a), using default configuration. We maintained consistent hyperparameters across models: batch size per device (16), gradient accumulation steps (2), learning rate (5e−05), 10 training epochs with early stopping (patience=3), AdamW optimizer, linear learning rate scheduler with 500 warmup steps, and evaluation at each epoch. Models used fp16 mixed precision training and were saved based on best validation loss.

## B.3 Open-source LLMs

In addition to the rank r=64 fine-tuned models, we additionally train r=4 for the rank ablation in Table 15. LoRA targets the standard q,k,v,o and gate,up,down projections. The training uses max sequence length 2048, batch size 4 per device, gradient accumulation 4, AdamW 8-bit, linear schedule with 5 warm-up steps, learning rate 2×10<sup>−4</sup>, weight decay 0.01, max 10 epochs with patience-2 early stopping, bf16 (fp16 fallback), seed 3407. Instruction-tuned models use their native chat template and we mask the loss to the assistant span.

## C Evaluation

All models were evaluated using a unified external evaluation script rather than relying on built-in evaluation metrics from training frameworks. During preliminary experiments, we observed systematic discrepancies between training-framework evaluations and standardized metric implementations, particularly in Adelani et al. (2022a). These inconsistencies could misreport translation quality and render cross-model comparisons unreliable. By decoupling evaluation from training, we ensured consistent and comparable metrics across all experimental conditions.

## C.1 Translation generation

Fine-tuned seq2seq models After training completion, we generated predictions for all test sets using each model's best checkpoint (selected by validation loss). Predictions were decoded using beam search with a beam size of 5 and a maximum length of 200 tokens.

Fine-tuned LLMs For fine-tuned open-weight LLMs, we used vLLM with greedy decoding, a maximum of 512 new tokens, repetition penalty 1.08, and the model's chat-template stop tokens. We added the repetition penalty and explicit stop tokens after the Tiny-Aya-Global degeneration.

Zero- and few-shot LLMs For closed models (GPT-4o, Gemini-1.5-Flash, GPT-5.4, Gemini-3.1-Flash-Lite), we accessed the APIs with temperature set to 0 for deterministic outputs and maximum tokens set to 512. For the seven open-weight LLMs (Llama3-8B, Gemma2-9B-IT, AfriqueLlama-8B, AfriqueQwen-8B, Tiny-Aya-Earth, Tiny-Aya-Global, TranslateGemma-12B), we used greedy decoding with temperature 0 and a maximum generation length of 512 tokens. Few-shot examples (when applicable) were selected from the training set either randomly or using semantic similarity search based on OpenAI embeddings (Neelakantan et al., 2022). All examples were formatted consistently across models using the prompt templates described in Templates 1 and 2.

Document-level translation For document-level experiments, we increased maximum generation length to 1024 tokens for LLMs to accommodate longer translations. Seq2seq models maintained beam search with a beam size of 5.

Decoding controls and manual inspection All fine-tuned LLM inference runs greedy decoding with the model's chat-template end-of-turn tokens as explicit stop conditions and a mild repetition penalty (1.08). We adopted these controls after a routine spot-check caught one adapter (Tiny-Aya-Global) generating sentence-doubled outputs (<sent>.<sent>) on the six →English pairs. The duplication halved COMET while leaving chrF essentially flat: on lug→eng, for instance, COMET fell from 63.9 to 21.9, but chrF moved only from 47.0 to 44.9. N-gram overlap survives duplication, so a surface-form metric did not flag the failure. The lesson is broader than one bug: we recommend pairing scalar metrics with a quick manual look at a sample of generations and treating large inter-metric (COMET vs. chrF here) gaps as a cheap degeneration signal in their own right. We document the same pattern at inference for three open LLMs in Table 12.

ICL setup All seven open LLMs and four closed models (GPT-4o, Gemini-1.5-Flash, and the newer GPT-5.4 and Gemini-3.1-Flash-Lite) are evaluated in zero-shot and ICL. At the sentence level we adopt a single configuration across all eleven LLMs – template 5, 10-shot, T =0 – for a fair open-vs-closed comparison; we justify each component below. At the document level, where source inputs are long, we cap in-context examples at one and report zero-shot and 1-shot ICL with a vanilla prompt at T =0 (Table 5); the document-level template/shot ablation (templates 1–3, {0,1}-shot) is in Table 17.

We ran inference on the open LLMs using vLLM (Kwon et al., 2023) with greedy decoding (T =0) and a uniform set of anti-degeneration controls – repetition penalty 1.08, the chat-template's native stop tokens, and standard EOS handling – which removed the worst-case fluency-without-meaning loops seen in early runs without measurably hurting the well-behaved models. We selected ICL exemplars from the training split by random sampling or semantic similarity over OpenAI embeddings (Neelakantan et al., 2022); the random-retrieval baseline is the vanilla 5-shot column in Table 12. For the closed models we additionally run retrieval and temperature ablations (Table 10). Templates and a sample 5-shot prompt are in Templates 1, 2 and Example 1.

Configuration justification We justify the three components of the sentence-level configuration below.

Why template 5: Across the five prompt templates we trialled, template 5 ties or leads on the majority of directional pairs for GPT-4o and Gemini-1.5-Flash (Figures 3 and 4) and is within 0.5 COMET of every per-row maximum across the six reference models in Table 13; templates 3 and 5 dominate the alternatives (1–3 COMET spread) over templates 1, 2, 4, making template 5 both the best and the most reliable choice across providers.

Why 10-shot: At fixed template 5, moving from 5- to 10-shot buys at most 1.4 COMET (on Llama3-8B) and at most 0.2 COMET for the four closed models; 10→20-shot buys at most 0.2 COMET on any reference model, below the 1-COMET threshold we set for a higher shot count.

Why T =0: Replaying each closed model's main configuration at T =0.6 moves the average by at most ±0.7 COMET (Table 10); we default to T =0 (greedy) for reproducibility.

## C.2 Metrics

Reporting Policy We report a hierarchy of three automatic metrics with the following policy:

1. SSA-COMET (Li et al., 2025) is the primary metric in every body table. It is the African-language-tuned variant of COMET and is the only metric that operates at the semantic level for these languages. Bold/italic highlights and the textual claims in the body track SSA-COMET unless explicitly stated.

2. chrF (Popović, 2015) is reported side-by-side with SSA-COMET when (a) the COMET vs. chrF ranking diverges on a finding worth surfacing, or (b) the divergence itself is the finding (degeneration – COMET ≫ chrF). Otherwise, we omit chrF from the body to keep tables compact.

3. BLEU is computed for every prediction set and will be released alongside the code and predictions, but is not reported in the paper.

This policy follows the lessons drawn from the metric divergence on the multilingual NLLB-600M experiment (Figure 2, where COMET and chrF disagree on which languages are hardest) and on the open-LLM degeneration diagnosed via large COMET − chrF gaps in Table 12.

Why SSA-COMET and chrF Learned metrics such as COMET (Rei et al., 2020) correlate substantially better with human judgment than surface-overlap metrics (Kocmi et al., 2021), but COMET is trained largely on European-language judgments and underperforms on African languages, which motivated African-tuned variants. SSA-COMET (Li et al., 2025) is fine-tuned on human MT-quality annotations spanning 14 African language pairs and is the strongest learned metric reported for sub-Saharan African MT, surpassing earlier African-tuned metrics and rivaling much larger LLM judges; we adopt it as our primary, semantic-level metric. We retain chrF (Popović, 2015) as a surface check: character n-gram overlap is tokenization-independent and correlates better than BLEU for morphologically rich languages, and a surface metric complements a neural one, since a large COMET–chrF gap exposes fluent but off-target generation that COMET tolerates. BLEU is computed for every prediction set and released with the code, but not reported, being the least reliable of the three here.

Computation All predictions and references were processed through our standardized evaluation script, which computes chrF (Popović, 2015) and SSA-COMET (Li et al., 2025) scores. For sentence-level evaluation, we computed metrics on individual sentence pairs. For document-level evaluation, we computed metrics on complete document translations (concatenated sentences). This single-script approach eliminates implementation-specific variations and ensures that performance differences reflect true model capabilities rather than evaluation inconsistencies.

LLM-as-judge setup For document-level translation quality assessment, we additionally employed two LLM judges, GPT-5.5 and Gemini-3.1-Flash-Lite, with temperature 0 and consistent prompts across all models and language pairs, following the methodology of Sun et al. (2025) and Alabi et al. (2025). Each judge scored four dimensions: fluency (1–5, higher is better), accuracy errors, lexical mistakes, and grammatical mistakes (counts, lower is better). The scores reported in Table 18 are per-judge means; inter-judge agreement is analysed in Section F. The evaluation prompts are presented in Templates 3–5.

## C.3 Closed-model ablation setup

The closed-model ablation is reported on English→Target only (Table 10). The four blocks are constructed so vanilla and templated numbers are never compared inside the same block.

Reported, vanilla Vanilla zero-shot vs. vanilla 5-shot at T =0. Vanilla 5-shot is available only for GPT-5.4 and Gemini-3.1-Flash-Lite; GPT-4o and Gemini-1.5-Flash appear as zero-shot only.

Reported, templated Templated zero-shot vs. templated 10-shot at T =0. Templated zero-shot is the per-pair mean of the three 0-shot paper templates (1, 2, 4). Templated 10-shot is each model's best configuration: template 5 for Gemini-1.5-Flash, GPT-5.4, and Gemini-3.1-Flash-Lite; template 3 for GPT-4o.

Retrieval ablation The same templated 10-shot run as in the previous block, contrasted against semantic-similarity 10-shot exemplars at T =0.

Temperature ablation T =0 vs. T =0.6 at the two templated configurations comparable across all four closed models: templated zero-shot (mean of templates 1, 2, 4 at 0-shot) and each model's best templated 10-shot. Vanilla 0-shot at T =0.6 is excluded for comparability.

Highlighting Bold marks the per-column maximum within a block. Italic marks the per-language best across the rows of one model version (e.g. ICL vs. zero-shot within the same prompt-style class for that model); italic is suppressed when only one row in the model's group has data for that column.

## C.4 Terminology coverage: raw and reference-conditional term-hit-rate

For each glossary entry (e, t) per target language and each system, we scan every test-split source sentence whose lowercase English side contains e as a whole word, and check whether t appears anywhere in the model's lowercase prediction. Whole-word matching on the source side lets us pin the eligible sentences precisely; on the target side we allow substring matching to tolerate morphological inflection and to avoid the script mismatch a Latin word-boundary regex would create for Amharic. The raw hit-rate takes all such eligible occurrences as denominator, while the reference-conditional hit-rate restricts to those where the professional reference itself contains t (this rate averages 42.0% across languages, because translators frequently rendered a glossary entry via inflected or near-synonymous forms rather than the canonical dictionary form). Table 6 gives both rates on English→Target for eight systems drawn from Tables 2–5; the support columns count eligible (sentence, glossary-term) pairs under each denominator.

## D Fine-tuning: LoRA rank, bilingual vs. multilingual

## D.1 LoRA rank

Table 15 compares LoRA r=4 against r=64 for the six fine-tuned open LLMs. At r=4, AfriqueLlama-8B is the strongest model on Amharic→English (67.6 COMET, the table-wide maximum); its African pre-training already provides a starting point that low-rank adapters quickly tune. At r=64, Tiny-Aya-G dominates 9 of 12 results, showing that larger adapters unlock its capacity for the other languages. AfriqueQwen-8B trails the other open LLMs at both ranks, suggesting that LoRA fine-tuning alone is not enough to bring it up to the same level on this task.

## D.2 Bilingual vs. multilingual fine-tuning

Table 16 compares bilingual fine-tuning against multilingual for three model families. For NLLB, bilingual fine-tuning is stronger than the (short, early-stage) multilingual NLLB-600M checkpoints (67.2 vs 39.8 avg COMET at the final checkpoint). For Gemma-2-9B LoRA, bilingual leads multilingual by about 3.7 COMET or 5 chrF at the best matching rank. Llama-3.1-8B is the exception among the three families we tested: bilingual and multilingual LoRA end up essentially tied at about 57 COMET across matching ranks. The r=64 Llama bilingual row is also an outlier in the opposite direction – its chrF is higher than neighbouring ranks but with lower COMET, suggesting that it is matching surface character patterns of the reference without preserving meaning, and it should be cited cautiously. Overall, the bilingual advantage is robust on seq2seq and Gemma, with Llama as a caveat that we discuss in Section 6.

p18-01.png

Table 6: Term-hit-rate on the released bilingual glossaries, English→Target, test split. Raw: prediction contains the canonical target term when the source contains the English term (whole-word match). Reference-conditional: prediction contains the target term on the subset of eligible source sentences where the reference itself also contains the canonical form (the reference-conditional rate averages 42.0% across languages, i.e. translators used inflected or near-synonymous variants on the majority of eligible sentences). Support columns count eligible (sentence, glossary-term) pairs; the closed-model rows have double support because their main-config predictions were logged from both retrieval variants at inference. Fine-tuning gains NLLB-1.3B 9.8 raw / 17.2 reference-conditional points; GPT-4o performs no better than zero-shot NLLB on either metric, while GPT-5.4 and Gemini-3.1-Flash-Lite over-produce the canonical form relative to the reference.

## D.3 Domain balance and the "less balance is more" result

Furthermore, Table 14 ablates the within-AfriScience-MT sampling distribution at constant total training volume (5,792 sentences). Three setups were compared: τ=1 (natural domain proportions), τ=2 (sqrt smoothing), and τ=∞ (uniform across all 11 domains). Sampling-weight balancing keeps every training sentence available and only changes how often each is drawn, which lets us isolate the effect of distribution from the effect of data volume – unlike hard subsetting, which would also discard usable training signal from the larger domains. We found that forced uniformity hurts: at the per-domain level, the deltas relative to natural sampling are predominantly red (down) on medium and large domains and only scattered blue (up) on the smallest ones (visualized in Figure 7a). The largest single-domain drop is 8.3 chrF on English→Hausa. Figure 7b re-orders the per-domain ∆ chrF (τ=∞−τ=1) by training-set size, showing that the uniform regime helps only the smallest few domains and hurts the data-rich ones. The takeaway is that fine-tuning benefits more from naturally distributed, abundant data – where the largest domains supply disproportionate signal – than from artificial domain balance, even when the artificial distribution "protects" the smallest domains. Both chrF and COMET agree on this ranking, with COMET showing a slightly weaker effect.

## E LLM ICL

## E.1 Prompt template vs. shot count

Table 12 separates the prompt-template effect from the shot-count effect on the open LLMs by reporting vanilla 0-shot, vanilla 5-shot, templated 5-shot, and templated 10-shot side-by-side. For the two clean models, almost the entire vanilla-to-templated gain (about 5–10 COMET) is attributable to the template, not to the shot count: ∆ from 5-shot to 10-shot at fixed template 5 is at most 1.5 COMET / 2.4 chrF. For the three degenerate open models, templating produces a large positive ∆ COMET paired with a large negative ∆ chrF (−21.7, −5.9, −23.9 respectively), confirming the degeneration. The vanilla baseline is therefore the more honest reading for those three models, and we recommend treating their templated numbers as upper bounds on adequacy rather than faithful translations.

TranslateGemma-12B is a telling case: as a translation-specialized model it is sensitive to prompt format, and the templated 10-shot prompt pushes it off-distribution into fluent off-target output (chrF drops from 32.9 at the vanilla prompt to 12.2 when templated). The same model is the strongest open system at the document level (Table 5), where the simpler vanilla 0/1-shot prompt keeps it faithful, so its weak sentence-level ICL numbers reflect prompt-format mismatch rather than an inability to translate.

## E.2 Isolated glossary contribution at ICL

Template 5 layers source-relevant glossary entries on top of the few-shot examples that template 3 already provides, so the difference between the two isolates the glossary contribution beyond the examples. Averaged across the 12 directional pairs at 10-shot, that glossary-only ∆ is small for every ICL system: Gemini-1.5-Flash +0.09 COMET / +1.03 chrF, Gemini-3.1-Flash-Lite −0.26 / +0.25, GPT-4o +0.02 / +0.50, GPT-5.4 −0.18 / -0.51, Gemma2-9B-IT +0.90 / +1.19, Llama3-8B +0.63 / +0.33. The closed-model sentence-level lead in Table 3 therefore sits mostly in the few-shot examples rather than in the retrieved glossary block; the glossary passes through for the two clean open references (about 1 COMET) but not for the closed models. This does not undercut the glossary contribution overall (Section 5.5 shows large canonical-term-recall gaps): it says the extra glossary block on top of examples is redundant for the closed models. Training-time glossary integration for the open LLMs remains future work.

## E.3 Older vs. newer closed models

Table 11 compares each closed-model family (Gemini, GPT) between its older and newer releases at the two main configurations: sentence-level ICL (template 5, 10-shot, T =0) and document-level vanilla 0-shot. Both families improve in both directions on COMET; the document-level gain (+13–16 COMET) is substantially larger than the sentence-level gain (+2–3 COMET). chrF moves in the same direction, with the largest gain concentrated on English→Target at document level (+9–20 chrF).

## E.4 Closed-model ablations

Table 10 shows that at the adopted templated 10-shot configuration, neither retrieval strategy (template-fixed semantic examples vs. random) nor decoding temperature (T =0 vs. T =0.6) shifts the average by more than 1 COMET for any of the four closed models. The closed-model rows of Table 13 give the full template×shot grid at T =0; for GPT-4o and Gemini-1.5-Flash, Figures 3 and 4 visualise the same grid. The template choice contributes a 1–3 COMET spread, which motivated adopting template 5 in the main results. For closed models, prompt template choice dominates both retrieval and temperature.

## E.5 Full chrF results

For transparency, we report the chrF counterpart of every COMET table in the paper, so that every COMET-based result can be cross-checked against the surface metric. At the sentence level, Table 20 mirrors the zero-shot and fine-tuned comparison of Table 2, Table 21 the open-vs-closed ICL comparison of Table 3, and Table 23 the LoRA rank ablation of Table 15. At the document level, Table 22 mirrors Table 5. For the closed-model configuration ablations, Table 24, Table 25, and Table 26 mirror Table 10, Table 13, and Table 17.

## F Document-level LLM-judge results

Table 18 reports the per-judge mean of two LLM judges (GPT-5.5 and Gemini-3.1-Flash-Lite) for the four closed models across six document-level configurations and four dimensions: fluency (1–5, higher is better), accuracy errors, lexical mistakes, and grammatical mistakes (counts, lower is better). On English→Target, GPT-5.4 and Gemini-3.1-Flash-Lite more than halve the per-judge accuracy-error count of GPT-4o and Gemini-1.5-Flash, to 1.5 from 3.1–3.4 errors, and similarly cut lexical mistakes to 1.5 from 2.2–2.4. Fluency follows the same ordering: the two newer models average 3.8/5 against 2.6/5. On Target→English, fluency saturates near 4.0/5 across all four models, accuracy errors drop relative to English→Target, and the two newer models retain a clear lead on accuracy. The directional asymmetry holds across all four models, with English→Target consistently harder.

Figure 8 aggregates accuracy errors by category (Wrong Translation, Omission, Addition, Others) across both judges, both directions, and the six configurations. Wrong Translation and Omission account for the bulk of errors in every model and direction; Addition is consistently small. This reduction in accuracy errors is concentrated in Wrong Translation and Omission on English→Target.

Inter-judge agreement The two judges agree closely on fluency (Pearson 0.84 across 288 paired observations; Table 19) but interpret the error-count scale differently: the Gemini-3.1-Flash-Lite judge reports 7–11 times more accuracy, lexical, and grammatical errors than the GPT-5.5 judge, and the two judges show near-zero or negative correlation on the count-based metrics. The qualitative finding that drives the main result – GPT-5.4 and Gemini-3.1-Flash-Lite more than halve the per-judge accuracy-error count of GPT-4o and Gemini-1.5-Flash on English→Target – holds for both judges (GPT-5.5: a 25-fold reduction, 0.47 to 0.02; Gemini-3.1-Flash-Lite: a 2-fold reduction, 6.02 to 2.95). The lexical and grammatical-error reductions on the same direction hold for the GPT-5.5 judge but are smaller for the Gemini-3.1-Flash-Lite judge (33% and 23%). We therefore report the per-judge mean in Table 18 for transparency and treat the absolute counts as judge-dependent.

Per-model Pearson correlations between the two judges follow the aggregate pattern: fluency correlates strongly for every subject except Gemini-3.1-Flash-Lite (0.96 Gemini-1.5, 0.93 GPT-4o, 0.67 GPT-5.4, 0.34 Gemini-3.1), while accuracy hovers around zero (-0.43 to +0.22) and lexical/grammatical are consistently negative (–0.19 to –0.85). The Gemini-3.1 subject is the outlier on fluency agreement.

Judge–subject split (Gemini-3.1-Flash-Lite as both judge and subject) Because Gemini-3.1-Flash-Lite appears both as a judge and as an evaluated model, we re-aggregate Table 18 using only the non-conflicting judge for each subject: for Gemini-3.1 subjects we take only the GPT-5.5 verdict, for GPT subjects we take only the Gemini-3.1 verdict, and for the two non-judge subjects (Gemini-1.5-Flash, GPT-4o) we keep the two-judge mean. Under this split, GPT-5.4 vs. GPT-4o still gains substantially on eng→xxx accuracy (5.97→2.67, a 55% reduction under the Gemini-only judge), matching the direction if not the magnitude of the paper's two-judge aggregate. The Gemini-1.5→Gemini-3.1 improvement, however, is essentially neutralised on eng→xxx accuracy when Gemini is no longer judging itself (0.07→0.18 under GPT-5.5 alone, vs. 3.07→1.43 under the two-judge mean). The comparable xxx→eng column follows the same pattern (1.10→0.93 under GPT-5.5 alone). Fluency ordering is unchanged. We therefore keep the two-judge means in Table 18 for the older-versus-newer GPT contrast, and avoid attributing the Gemini generational improvement on error counts to a single judge.

## G Implications for accessibility

A fine-tuned NLLB-1.3B can be run on a single mid-range GPU, retrained inexpensively, hosted by African institutions, and audited end-to-end. By contrast, the closed models that lead at sentence level are charged per token and cannot be deployed offline. NLLB-1.3B is within 1 COMET of GPT-5.4 in 8 of 12 directional pairs, ties on eng→nso, and outperforms Gemini-3.1-Flash-Lite on eng→nso and eng→zul; it also dominates every fine-tuned open-weight LLM. The case for open, fine-tuned seq2seq models for African scientific translation is therefore also a case for accessibility: a model within reach of the leading proprietary systems is also the cheapest to run, the most auditable, and the most amenable to community ownership. Closed models remain useful as benchmarks and as a fallback for languages where parallel data does not yet exist, but they should not anchor the deployment story.

Why we did not fine-tune TranslateGemma-12B Fine-tuning it under our LoRA sweep would roughly triple the wall-clock relative to the 8–9B open LLMs, and since it is already the strongest open zero-shot document-level system in our comparison, we chose to spend the compute budget on the direct open-vs-closed comparison instead.

## G.1 Deployment cost and memory

Table 9 reports peak GPU memory and throughput for the two open systems that anchor our sentence- and document-level results, alongside the published per-token cost for the two leading closed models. The benchmark set is 970 English sentences from the AfriScience-MT test split (mean 21 words), matching the deployment scenario rather than a general-domain newswire.

Two facts carry the accessibility argument. NLLB-1.3B's 6.1 GB fp16 footprint fits comfortably on a consumer 12 GB card; TranslateGemma-12B at 26.3 GB bf16 does not, and needs an A6000, an RTX 4090 with careful memory management, or better. The self-hosting break-even also shifts by an order of magnitude with the closed baseline: GPT-5.4 is 10× Gemini-3.1-Flash-Lite on both input and output pricing, so we report both rather than cite the more expensive one. Throughput numbers are for the A6000 host available during the revision; the NLLB-to-TranslateGemma ratio should hold across similar Ampere cards, but absolute figures do not extrapolate to consumer GPUs without re-measurement.

p21-01.png

Table 7: Out-of-domain generalisation of the AS-MT fine-tune. Per-benchmark averages across pairs; FLORES-200 uses 1,012 sentences per pair, MAFAND-MT test 998–1,558 sentences per pair. Positive ∆ COMET means the AS-MT fine-tune outperforms the vanilla NLLB-1.3B baseline on that out-of-domain benchmark. The MAFAND columns include the five languages MAFAND covers (amh, hau, lug, yor, zul) in both directions; the FLORES columns include all six target languages in both directions.

p21-02.png

Table 8: Best-in-family SSA-COMET summary. Each cell is the per-language-pair maximum across systems in the family, averaged over six pairs in that direction. Bold: per-direction column maximum. Fine-tuned seq2seq (NLLB-1.3B) lands within 1 COMET of closed ICL on sentence-level eng→xxx and 1.3 COMET on →eng; closed ICL leads the document level by 4.7 and 2.1 COMET.

## G.2 Out-of-domain generalisation of the AS-MT fine-tune

Does AS-MT fine-tuning cost NLLB-1.3B its general-domain competence? We run vanilla NLLB-1.3B (facebook/nllb-200-1.3B) and the per-direction AS-MT-fine-tuned NLLB-1.3B checkpoints on two out-of-domain benchmarks: MAFAND-MT test (news domain, 10 pairs covering our five overlap languages both directions) and FLORES-200 devtest (general-domain, 12 pairs across all six target languages). Table 7 reports the paired deltas. The fine-tune does not degrade either benchmark and gains marginally: +0.95 COMET on FLORES-200 (positive on 10 of 12 pairs) and +0.50 COMET on MAFAND-MT (positive on 7 of 10 pairs). The largest per-direction gain is eng→yor (+5.32 COMET on FLORES, +3.18 on MAFAND), where vanilla NLLB was weakest and the AS-MT signal transfers. The largest per-direction loss is 0.78 COMET on FLORES eng→nso, within noise. The self-hostable checkpoint that lands within 1 COMET of GPT-5.4 on scientific translation therefore does not regress on news or general-domain benchmarks.

p21-03.png

Table 9: Deployment metrics. Self-hosted peak memory and throughput measured on a single NVIDIA RTX A6000 (Ampere, 48 GB); NLLB-1.3B decodes with beam search (num_beams=5); TranslateGemma-12B decodes greedily (do_sample=False), chosen for a deterministic measurement. TranslateGemma-12B's "fp16" row is bfloat16 because the checkpoint ships bf16 and overflows in float16; both are 2 bytes per parameter, so peak memory transfers across hardware, but throughput does not. int8 is reported for completeness and is a poor operating point on this Ampere host: memory falls modestly while throughput drops 3–3.5×. Closed-model prices are the published rates from the pricing pages, checked 2026-08; distinct source sentences do not hit the cached-input discount, so the two headline cost columns are input and output.

p23-01.png

Table 10: Closed-model ablations on eng→xxx (COMET) for the four closed models (older: GPT-4o, Gemini-1.5-Flash; newer: GPT-5.4, Gemini-3.1-Flash-Lite). Four blocks: vanilla ZS vs ICL; templated ZS vs ICL; retrieval (templated vs semantic 10-shot); and temperature (T =0 vs T =0.6, all templated). Bold: per-block column maximum. Italic: per-version best across that model's rows. See Section C.3 for the full setup and the rationale behind each block.

p24-01.png

Table 11: Closed models evolution, grouped by family (Gemini, GPT) with older → newer top-to-bottom and a ∆ row reporting (newer − older) per column. Two blocks: the main sentence-level configuration (template5_10shot, T =0) and the main document-level configuration (vanilla doc_0shot). Per-direction averages over the six target languages, plus an overall Avg. The ∆ rows make the closed-model generation-over-generation improvement visible at a glance; both families improve on COMET in both directions, with the doc-level COMET gain (+13–16) much larger than the sentence-level gain (+2–3). Bold: column maximum within each block.

p24-02.png

Table 12: Vanilla vs. templated ICL on the two newer closed models (top: Gemini-3.1-Flash-Lite, GPT-5.4) and the seven open LLMs (bottom), bidirectional avg over the 12 eng↔xxx pairs at T =0, COMET and chrF side-by-side. V<sub>0</sub>: vanilla 0-shot (basic); V<sub>5</sub>: vanilla 5-shot (few_shot, random retrieval); T<sub>10</sub>: template5_10shot (the locked body configuration); ∆<sub>V→T</sub>=T<sub>10</sub>−V<sub>5</sub> is the main gain from vanilla to templated; ∆<sub>Ts: 5→10</sub>=T<sub>s=10</sub>−T<sub>s=5</sub> isolates the shot-count effect (template fixed at template5). Within each group, models with all columns populated are listed above the within-group divider (Gemma2-9B-IT, Llama3-8B for open; Gemini-3.1, GPT-5.4 for closed); the remaining open LLMs render “–” for T<sub>5</sub>-derived entries. The COMET ≫ chrF divergence on AfriqueLlama-8B, AfriqueQwen-8B, and TranslateGemma-12B exposes a degeneration signal: large positive ∆<sub>V→T</sub> COMET paired with large negative ∆<sub>V→T</sub> chrF (−21.7 / −5.9 / −23.9), indicating fluent off-target generations rather than real translations. Bold: column maximum across all 9 models.

p25-01.png

p26-01.png

Table 13: Template/shot ablation at T =0 for the six reference models: two open (Llama3-8B, Gemma2-9B-IT) and four closed models (older: GPT-4o, Gemini-1.5-Flash; newer: GPT-5.4, Gemini-3.1-Flash-Lite) (COMET). Each row is a (template, shot-count) configuration (template number first, shot count as subscript s); the underlined row 5<sub>s=10</sub> is the configuration used throughout the paper. Bold: per-language column maximum within each model block. The bottom avg row of each block reports the per-language average across configurations. Shot counts are capped at 20; the 10→20-shot gain is negligible.

p27-01.png

p27-02.png

Table 14: Domain-level performance of NLLB-1.3B on eng→xxx translation under uniform temperature sampling (τ=∞). Numbers in parentheses are the change relative to the natural-distribution baseline (τ=1); blue = improvement, red = decrease. Total training volume is held at 5,792 sentences across both conditions; only the per-example sampling weight changes.

p28-01.png

Figure 2: Multilingual NLLB-600M performance as a function of training updates (40k, 80k, 200k, 400k); each language is plotted as its own bar group with an in-group trend line. COMET and ChrF disagree substantially on which languages are hardest.

p28-02.png

Table 15: LoRA fine-tuning of six open-source LLMs at two ranks (COMET). Each cell is one (language, direction) pair; each model is fine-tuned bilingually per pair for 10 epochs with early stopping. Comparing r=4 (low-rank, parameter-efficient) against r=64 (the headline rank used elsewhere in the paper) isolates the effect of adapter capacity. Bold: best score for that (language, direction) pair across both ranks; italic: best score for that pair within a single rank block.

p29-01.png

Figure 3: GPT-4o vs. Gemini-1.5-Flash on eng→xxx, across five prompt templates and shot counts ∈ {0, 5, 10, 20}

p30-01.png

Figure 4: GPT-4o vs. Gemini-1.5-Flash on xxx→eng, across five prompt templates and shot counts ∈ {0, 5, 10, 20}

p31-01.png

Figure 5: Per-domain performance for the 12 directional language pairs, grouped by language. Each pair compares the best system from each of the three model families: NLLB-1.3B (fine-tuned), Gemma2-9B-IT (LoRA r=64), and GPT-5.4 (template5_10shot, T =0) across the 11 scientific domains.

p32-01.png

Figure 6: Zero-shot African↔African translation. Each cell is one source→target pair (rows = source, columns = target; diagonals omitted). Top row: NLLB-1.3B; bottom row: M2M100-1.2B. Left column: ChrF; right column: COMET.

p32-02.png

(a) Per-domain chrF for τ∈{1, 2, ∞} on eng→xxx, averaged over the six target languages. Each row is one sampling regime; each column is one domain. Darker shading indicates higher chrF.

p32-03.png

(b) Per-domain ∆ chrF (τ=∞−τ=1), ordered by training-set domain size (ascending). Negative bars indicate domains where uniform sampling underperforms the natural distribution; positive bars indicate domains where it helps.

Figure 7: Domain-balance ablation visualised: the heatmap (left) shows that uniform sampling (τ=∞) is broadly worse than natural sampling (τ=1) across most (regime, domain) combinations; the size-ordered ∆ chrF view (right) shows that the uniform regime helps only the smallest few domains and hurts the data-rich ones, with the largest single-domain drop on Health (N=2,605). Companion to Table 14.

p33-01.png

Table 16: Bilingual vs. multilingual fine-tuning on eng→xxx (chrF and COMET side-by-side). Three model families: NLLB-600M (multilingual checkpoint sweep against NLLB-600M and 1.3B bilingual fine-tunes); Llama-3.1-8B-Instruct (same instruct model on both sides); Gemma-2-9B non-instruct base. For NLLB, bilingual fine-tuning is substantially stronger than the multilingual checkpoints. For Gemma LoRA, bilingual leads by ∼3.7 COMET / ∼5 chrF at the best rank. For Llama LoRA, bilingual and multilingual end up essentially tied at COMET (∼57). Bold: best score for that target language (or Avg) within each metric, across all rows of the table.

p34-01.png

Figure 8: Document-level accuracy error distribution for the four closed models, broken down by error category (Wrong Translation, Omission, Addition, Others). Each pie aggregates errors across the six template configurations common to the older and newer models and the six language pairs in that direction; categories are summed across two LLM judges (GPT-5.5 and Gemini-3.1-Flash-Lite). The n in each pie title is the mean number of accuracy errors per judge. Wrong Translation (mistranslated content) and Omission (missing content) account for the bulk of errors in every model and direction; Addition (hallucinated content not in the source) is consistently small. The newer pair (GPT-5.4, Gemini-3.1-Flash-Lite) more than halves the per-judge mean error count of the older pair on eng→xxx.

p35-01.png

Table 17: Document-level template/shot ablation for the four closed models (older: GPT-4o, Gemini-1.5-Flash; newer: GPT-5.4, Gemini-3.1-Flash-Lite) across the 3-template × 2-shot grid (COMET). Each row is a (template, shot-count) configuration for that model (template number first, shot count as subscript s). Open LLMs use a single doc-level configuration each (no template variants); see Table 5 for the open-vs-closed doc-level comparison. Bold: per-language column maximum within each model block. The bottom avg row of each block reports the per-language average across configurations.

p36-01.png

Table 18: LLM-judge evaluation of the four closed models' document-level translations on the six template configurations common to the older and newer models. Scores are the per-pair mean of two judges (GPT-5.5 and Gemini-3.1-Flash-Lite). Higher fluency is better; lower accuracy / lexical / grammatical mistake counts are better.

p36-02.png

Table 19: Inter-judge agreement on the four document-level evaluation dimensions. Each row pools 288 paired observations (four closed models × six template configurations × six target languages × two directions). The two judges agree closely on fluency but interpret the absolute error count scale differently, with the Gemini-3.1-Flash-Lite judge reporting 7–11 times more errors than the GPT-5.5 judge, and the count-based metrics showing near-zero or negative correlation.

p37-01.png

(a) Template 0: Vanilla Template

p37-02.png

(b) Template 1: Basic translation

p37-03.png

(c) Template 2: Scientific translation

p37-04.png

(d) Template 3: Translation with examples

Prompt Template 1: Sentence-level prompt templates for translation evaluation (continued on next page)

p38-01.png

(e) Template 4: Translation with glossary

p38-02.png

(f) Template 5: Translation with examples and glossary

Prompt Template 1: Sentence-level prompt templates for translation evaluation. Templates vary in the amount of context provided: basic instruction (1), scientific focus (2), with examples (3), with glossary (4), and with both examples and glossary (5).

p39-01.png

(a) Template 1: Basic document translation

p39-patch01.png

(b) Template 2: Domain-specific document translation

p39-02.png

(c) Template 3: Simplified document translation

p39-03.png

(d) Few-shot example format

Prompt Template 2: Document-level prompt templates for translation generation. The «shots» placeholder in templates 1-3 is replaced with the few-shot format (d) when n > 0. Few-shot examples are randomly sampled from the training set, matching the target document's domain.

p40-01.png

Prompt Template 3: Fluency evaluation for document-level translation evaluation

p41-01.png

Prompt Template 4: Accuracy evaluation for document-level translation evaluation

p42-01.png

Prompt Template 5: Cohesion evaluation for document-level translation evaluation

p43-patch01.png

Prompt Example 1: Example of a generated prompt for English→Hausa translation using sentence-level template 5 (Prompt Template 1f) with glossary terms and 5-shot examples. The system input combines the template instruction with domain-matched examples and terminology, followed by the source text to be translated.

p44-01.png

Table 20: Sentence-level zero-shot vs. fine-tuned performance (chrF). The four seq2seq models (M2M100-418M, NLLB-600M, M2M100-1.2B, NLLB-1.3B) and six open-source LLMs appear in both major groups; the Zero-shot group additionally includes TranslateGemma-12B (evaluated but not fine-tuned). LLMs in the Fine-tuned group use per-pair LoRA r=64. Models are alphabetically sorted within each sub-block. Bold: column maximum within the major group (Zero-shot or Fine-tuned); italic: column maximum within the sub-block (seq2seq or LLM).

p45-01.png

Table 21: Open vs. closed-source LLMs at sentence-level in-context learning (chrF), all rows at the uniform template5_10shot configuration (see Table 25 for the template/shot ablation that selected this config). Best open in the zero-shot block is the per-pair maximum across the seven open LLMs in Table 20. AfriqueLlama-8B, AfriqueQwen-8B, and TranslateGemma-12B degenerate at this prompt (visible as COMET ≫ chrF in their rows); see Table 12 for their vanilla-prompt baseline. Bold: best performance across zero-shot and ICL; italic: best performance within open or closed model group.

p46-01.png

Table 22: Document-level zero-shot vs. 1-shot in-context learning (chrF). Two major groups; each has closed-model and open-LLM sub-blocks. Models alphabetically sorted within each sub-block. Bold: column maximum within the major group (Zero-shot or 1-shot); italic: column maximum within the sub-block (closed or open).

p46-02.png

Table 23: LoRA fine-tuning of six open-source LLMs at two ranks (chrF). Each cell is one (language, direction) pair; each model is fine-tuned bilingually per pair for 10 epochs with early stopping. Comparing r=4 (low-rank, parameter-efficient) against r=64 (the main rank used elsewhere in the paper) isolates the effect of adapter capacity. Bold: best score for that (language, direction) pair across both ranks; italic: best score for that pair within a single rank block.

p47-01.png

Table 24: Closed-API ablations on eng→xxx (chrF) for the four closed models (older: GPT-4o, Gemini-1.5-Flash; newer: GPT-5.4, Gemini-3.1-Flash-Lite). Four blocks: vanilla ZS vs ICL; templated ZS vs ICL; retrieval (templated vs semantic 10-shot); and temperature (T =0 vs T =0.6, all templated). Bold: per-block column maximum. Italic: per-version best across that model's rows. See Section C.3 for the full setup and the rationale behind each block.

p48-01.png

p49-01.png

Table 25: Template/shot ablation at T =0 for two open reference models (Llama3-8B, Gemma2-9B-IT) and the four closed models (chrF). Rows are (template, shot-count) configurations (template number first, shot count as subscript s); the underlined row 5<sub>s=10</sub> is the configuration used in the main results. Bold: per-language column maximum within each model block; avg: mean across configurations. Shot counts are capped at 20 (10→20 gain is negligible).

p50-01.png

Table 26: Document-level template/shot ablation for the four closed models (older: GPT-4o, Gemini-1.5-Flash; newer: GPT-5.4, Gemini-3.1-Flash-Lite) across the 3-template × 2-shot grid (chrF). Each row is a (template, shot-count) configuration for that model (template number first, shot count as subscript s). Open LLMs use a single doc-level configuration each (no template variants); see Table 22 for the open-vs-closed doc-level comparison. Bold: per-language column maximum within each model block. The bottom avg row of each block reports the per-language average across configurations.
