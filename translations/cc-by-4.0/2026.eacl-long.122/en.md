> Source text of "AfriVox: Probing Multilingual and Accent Robustness of Speech LLMs" by Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka, https://aclanthology.org/2026.eacl-long.122/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriVox: Probing Multilingual and Accent Robustness of Speech LLMs

Busayo Awobade, Mardhiyah Sanni, Tassallah Abdullahi, Chibuzor Okocha, Kelechi Ezema, Devendra Deepak Kayande, Lukman Enegi Ismaila, Tobi Olatunji, Gloria Ashiya Katuka

**Affiliations**  
Busayo Awobade1,9, Mardhiyah Sanni1,7,9, Tassallah Abdullahi2,9, Chibuzor Okocha3,9,  
Kelechi Ezema4,9, Devendra Deepak Kayande5,9, Lukman E. Ismaila6,9, Tobi Olatunji 1,8,9,  
Gloria Ashiya Katuka9  
1Intron, 2Brown University, 3University of Florida, 4University of Colorado Boulder,  
5IIIT Allahabad, 6John Hopkins University,  
7University of Edinburgh, 8Georgia Tech, 9BioRAMP.  
, 

## Abstract

Recent advances in multimodal and speech-native large language models (LLMs) have delivered impressive speech recognition, translation, understanding, and question-answering capabilities for high-resource languages. However, African languages and non-native French or English accents remain dramatically underrepresented in benchmarks limiting the understanding and applicability of leading LLMs for millions of francophone and anglophone users in low-resource settings. We present AfriVox, an open-source benchmark (including novel domain-specific and unscripted datasets) across 20 African languages, African-accented French, Arabic, and 100+ African English accents, contrasting leading multimodal speech LLMs with traditional unimodal automatic speech transcription (ASR) and translation (AST) models. Our analysis reveals significant language coverage variation, surprising LLM translation performance gains (e.g. Gemini), robustness concerns with unscripted speech, and substantial performance disparities for "supported" African languages. We profile the strengths, limitations, and language support of each model, and conduct the first targeted fine-tuning of a modern speech LLM (Qwen2.5-Omni) for three Nigerian languages, exceeding SOTA, and achieving up to 54% relative WER reduction and significant BLEU gains, offering practical guidance for implementers seeking to serve local language users.

## 1 Introduction

The transformative impact of LLMs in global technology—especially speech-enabled and multimodal LLMs—has opened new frontiers for human-computer interaction (AlSaad et al., 2024). Major recent breakthroughs, such as OpenAI's GPT-4o (Hurst et al., 2024), Google Gemini (Google DeepMind, 2024), and Meta's SeamlessM4T (Barrault et al., 2023), have enabled voice-based applications that promise to make information and services more accessible, especially in regions where text literacy and high-resource language proficiency may be limiting factors (Peng et al., 2025).

Across Africa, LLM-powered systems are already being deployed in sectors like health, agriculture, and financial inclusion, operating in large languages via text interfaces (Olatunji et al., 2023; Nazi and Peng, 2024; Al-Garadi et al., 2025). However, as voice-native and multilingual LLMs have rapidly improved (Bai et al., 2024; Google DeepMind, 2024), technology implementers across Africa are eager to shift towards more natural, relatable, and intuitive speech-driven interfaces that truly reflect users' language preferences and linguistic diversity (Sanni et al., 2025).

Despite this demand, no comprehensive benchmark exists that systematically evaluates modern speech LLMs on African languages and accents (Adelani et al., 2025; Ojo et al., 2025). Existing benchmarks such as MLS, mSTEB, NaijaVoices, and ML-SUPERB 2.0 include very limited African language coverage and lack recent domain-specific, real-world unscripted speech, especially for emerging LLM architectures (Pratap et al., 2020a; Beyene et al., 2025; Emezue et al., 2025; Shi et al., 2024). Most performance claims are based on high-resource languages, providing little actionable guidance to African technology teams deciding whether to trust LLMs for local deployment (Reid et al., 2021).

To bridge this gap, we introduce AfriVox, a unified benchmark suite aggregating and extending multiple African speech datasets and releasing two novel datasets under a CC-BY-NC-SA license including (1) Afrispeech-Parliamentary–parliamentary speech from 4 countries, and (2) Afrivox-Medical–health-focused conversations in 20 African languages. Additionally, we conduct the first systematic, reproducible evaluation of state-of-the-art speech LLMs and unimodal models across 20 languages and 100+ English, French, and Arabic accents.

We use AfriVox to answer two critical questions for implementers: (1) Which speech LLMs reliably support certain African languages and (2) How do leading multimodal LLMs compare with traditional leading ASR/AST models on understanding realistic African speech? Should implementers switch from unimodal ASR models to LLMs? Additionally, we provide detailed error analysis and practical guidance, including fine-tuning experiments with Qwen2.5-Omni on major Nigerian languages using only moderate data.

## 2 Related works

Recent years have seen remarkable progress in speech and multimodal large language models (LLMs) (Yu et al.), driven by advances in self-supervised learning, scaling laws, and reinforcement learning techniques (Ghosh et al., 2024). However, these improvements have disproportionately benefited high-resource languages, with African languages still underrepresented in both model training and evaluation (Adelani et al., 2025; Ojo et al., 2025).

Multilingual Speech Benchmarks: Benchmarks such as MLS (Multilingual LibriSpeech) (Pratap et al., 2020a), mSTEB (Beyene et al., 2025), and ML-SUPERB 2.0 (Shi et al., 2024) have provided valuable evaluation resources, but offer limited coverage of African languages, and their data is primarily read speech or synthetic in nature. ML-SUPERB 2.0 and mSTEB in particular have improved multilingual evaluation rigor, yet it covers only a handful of African languages and lacks representation of diverse accents and real-world conversational domains (Pratap et al., 2020a). Our benchmark, AfriVox, addresses these gaps by including (a) a broader and more granular set of African languages and accents, (b) domain-specific, real-world audio (e.g., parliamentary sessions, healthcare dialogues), and (c) explicit evaluation of both unimodal and state-of-the-art multimodal LLMs.

Speech and Multimodal LLMs: Large-scale unimodal models such as Whisper (Radford et al., 2023a), MMS (Denisov and Vu, 2024), and Parakeet (Galvez et al., 2024) have demonstrated robust speech recognition performance in high-resource settings, but their reliability in African language tasks remains largely anecdotal (Ojo et al., 2025). Recent multimodal models—including Google AudioPaLM (Rubenstein et al., 2023), Meta SeamlessM4T (Barrault et al., 2023), Qwen-Audio (Chu et al., 2024), and Gemini (Google DeepMind, 2024)—promise to unify speech, text, and translation tasks, but have yet to be systematically benchmarked on African data (Adelani et al., 2025).

Parameter-Efficient Fine-Tuning (PEFT): Scaling LLMs for downstream tasks in low-resource settings can be prohibitively expensive. PEFT approaches such as LoRA (Karimi Mahabadi et al., 2021), Adapters (Han et al., 2024), and QLoRA (Dettmers et al., 2023) enable practical model adaptation by training only a small subset of parameters. However, most prior studies have focused on high-resource or Asian languages (Bai et al., 2024); little is known about their impact on speech LLMs for African contexts (Emezue et al., 2025).

African Speech Datasets: Public African speech corpora including NCHLT (Barnard et al., 2014), CommonVoice (Ardila et al., 2020), and FLEURS (Conneau et al., 2023) have played a vital role, but coverage, accent diversity, and domain relevance remain limited. Recent datasets such as AfriSpeech (Olatunji et al., 2025) and NaijaVoices (Emezue et al., 2025) have begun to address these challenges. Our work builds on and expands these efforts, contributing new datasets and a unified benchmark for comprehensive, reproducible evaluation.

To our knowledge, Afrivox is the first to aggregate and compare both unimodal and multimodal speech LLMs across 20+ African languages and 100+ English accents providing practical, data-driven guidance for implementers on the suitability of LLMs vs. traditional ASR for local deployment

## 3 Methodology

p02-01.png

Table 1: Summary of African-accented English speech datasets.

p03-01.png

Table 2: Summary of multilingual speech datasets.

p03-02.png

Table 3: Multilingual Speech Datasets: Language, region, family, and number of speakers.

## 3.1 Benchmark Design and Datasets

We design the AfriVox benchmark to evaluate speech LLMs and ASR/AST models on realistic African language and accent use-cases. This benchmark unifies and expands existing corpora, incorporating both new and public datasets to maximize coverage and relevance.

## 3.1.1 African-Accented English Speech (AES)

Afrivox-AES combines NCHLT (Barnard et al., 2014), AfriSpeech-200 (Olatunji et al., 2025), Common Voice 17 (Ardila et al., 2020)(filtered for African accents), and a newly-curated AfriSpeech-Parl dataset comprised of human transcribed Parliamentary Proceedings (publicly available) from 4 African countries (Ghana, Kenya, Nigeria, and South Africa). Speech was transcribed by native speakers. AES is over 63 hours, with 2,000+ speakers from 12 countries, and 108 distinct African English accents (Table 1).

Curation and Quality Control: Common Voice was filtered for African accents using available speaker metadata and manual accent validation. Transcribed Parliamentary recordings were quality-controlled by graduate-level native speakers. Similarly to Common Voice (Ardila et al., 2020), the reviewers listened to the audio and verified that the transcripts were accurate and gave a positive (thumbs up) or negative (thumbs down) rating per pair of audio-transcripts. The reviewers manually rated 10-20% of the clips per contributor, strictly rejecting samples for language mismatch, content errors, or unintelligibility. Only contributors with a validated accuracy rate exceeding 80% from reviewers were included in this release to ensure benchmark reliability.

## 3.1.2 Multilingual African Speech (MLS)

Afrivox-MLS comprises existing open source transcription datasets–NCHLT, Common Voice 17 (filtered for African languages), FLEURS (Conneau et al., 2023), OpenSLR, BibleTTS (Meyer et al., 2022), FISD (Asamoah Owusu and Omane Boateng, 2022), NaijaVoices(Emezue et al., 2025)–and newly-created AfriVox-Medical, a health-related read-speech multilingual translation and transcription dataset of simulated text conversations across 20 languages).

To create Afrivox-Medical we extracted over 40,000 utterances from popular open source TEXTUAL doctor-patient conversation datasets (Korfiatis et al., 2022; Fareez et al., 2022; He et al., 2020), and had bilingual native speakers translate them to African languages and read out the text translation in their native language, creating a parallel dataset of English text, local language text, and local language voice, providing both transcription and translation data.

For translation, we include FLEURS (Conneau et al., 2023), CoVoST (Wang et al., 2020), NaijaVoices (Emezue et al., 2025), IWSLT-LRST (Cettolo et al., 2017), and AfriVox-Medical.

MLS represents 20 languages across 8 datasets, 3,000+ speakers, 81.5 hours of audio (Tables 3 and 2). Coverage includes both high-population and low-resource languages, and features diverse linguistic families (Niger-Congo, Afro-Asiatic, etc.). Details on the number of hours per language are included in Appendix Table 9.

## Postprocessing, Ethics and Quality Control:

All audio files are mono-channel WAV at 16kHz. All data is either open-source or collected with explicit consent. Using the same platform and process described for Afrispeech Parl above, QC for Afrivox-Medical was performed by native speakers, and ONLY contributors with 80% correct translations and recordings were included in the final dataset. All contributors and reviewers were fairly compensated via a crowdsourcing platform.

Annotator characteristics and instructions are included in Appendix section A.1.

## 3.2 Models Evaluated

We benchmarked a mix of unimodal and multimodal models: Unimodal ASR: Canary (Puvvada et al., 2024), Parakeet (NeMo and Suno.ai, 2023), Whisper (Medium/Large) (Radford et al., 2023b), MMS (with/without language adapters) (Pratap et al., 2024), Sahara-v2* (research-preview model). Unimodal AST [X->En]: Whisper, MMS. Multimodal LLMs: Google Gemini-2.0-Flash(Google DeepMind, 2024), Google Gemini-3.0-Flash, OpenAI GPT-4o (OpenAI et al., 2024), Alibaba Qwen2.5-Omni (Chu et al., 2024), Meta SeamlessM4T (Aharoni et al., 2019), Meta Omnilingual ASR (team et al., 2025), all meeting the LLM criteria (Wikipedia contributors, 2025)–characterized by (a) text generation, (b) vast training data, (c) large parameter size–and supporting at least one additional modality (e.g. speech, images) beyond text.

Languages supported for each model are presented in Table 6. "Covered languages" are defined either by the model's documentation of supported languages (e.g. MMS, Whisper), prior work (Beyene et al., 2025; Adelani et al., 2025), or manual testing for text generation and question-answering in local languages (e.g. GPT-4, Gemini) where LLMs show clear understanding of the local language and can chat fluently in African languages (e.g. Yoruba, Kinyarwanda, Swahili, etc) as shown in (Beyene et al., 2025; Adelani et al., 2025).

Models were chosen for their reported state-of-the-art performance, public availability, language coverage (supporting one or more African languages), or relevance to real-world deployment in Africa. All were used in their pre-trained, off-the-shelf forms unless otherwise specified.

## 3.3 Fine-Tuning

To demonstrate the utility of localized datasets for adapting speech LLMs to African languages we fine-tuned Qwen2.5-Omni (Chu et al., 2024) on the NaijaVoices dataset–1,800 hours, 5,000+ speakers, balanced by gender and age, spanning 3 Nigerian languages– Hausa, Igbo, and Yoruba. Qwen2.5-Omni is a 10B multimodal and multilingual LLM selected for PEFT due to its open-source availability, multilingual support, and relatively small size (compute limitations).

Fine-tuning: We fine-tuned on four NVIDIA 3090 GPUs with approximately 280 hours of speech per language, using LoRA (rank 8, alpha 32) applied to all linear layers while freezing the vision encoder. We trained for three epochs using a learning rate of 1e-4 and a warmup ratio of 0.05 with bfloat16 precision, with a batch size of 256. Prompt formatting details are included in the Appendix A

## 3.4 Evaluation

Tasks include (1) Automatic Speech Recognition (ASR) where audio was transcribed into native script, (2) Automatic Speech Translation (AST), and translating local language audio into English text.

All models were tested with consistent, standardized prompts (zero-shot and few-shot) for fairness and reproducibility (see Appendix A for details). Model outputs were normalized for punctuation, casing, and removing diacritics to ensure comparability.

All code, model configurations, and new data will be open-sourced; results are reported for single runs.

## 3.4.1 Metrics and Human Evaluation

Transcriptions were evaluated using Word Error Rate (WER), while translations were evaluated using BLEU (Papineni et al., 2002), chrF (Popović, 2015), and AfriCOMET-STL (Wang et al., 2023).

Human evaluation of translations is a very expensive and time-consuming process. Since prior work has established the effectiveness of more recent automated metrics like COMET (Rei et al., 2020; Wang et al., 2023), our goal was to determine if such published SOTA automated metrics were reliable for our analysis. Graduate-level native-speakers manually reviewed and scored 50 randomly sampled model translations per language for Fluency and Adequacy. We hypothesize that metrics are reliable where, per language, correlation is moderately to strongly positive (Appendix Table 19).

## 3.4.2 Addressing Benchmark Contamination

We note and analyze the potential for older public datasets to appear in model pretraining, and explicitly distinguish between "old" (NCHLT, CommonVoice) and "new" (AfriSpeech-200, Afrispeech-Parl) data in analysis to measure true generalization.

## 4 Results and Analysis

p05-01.png

Table 4: Word Error Rates (WER) across African-accented English speech data sources and Librispeech test-clean [Lib] (Panayotov et al., 2015). Af: Afrispeech, NC: NCHLT, CV: Common Voice, Parl: Parliamentary Proceedings. Models in the top section are unimodal ASRs while those below are multimodal LLMs.

Tables 4 and 5 present the transcription results on the African-Accented English Speech and Multilingual African Speech datasets. Results presented are for single runs. The results indicate that, in most cases, unimodal models outperformed the multimodal models. While Table 6 shows multimodal models edges over unimodal models on the speech translation task. Additionally, Table 8 shows the comparison between the results of the base and fine-tuned Qwen 2.5 Omni model. A detailed breakdown of results by individual languages is provided in Appendix A. We provide the following analysis based on the findings from our experimental results:

## 4.1 Widespread Variation in African Language and Accent Performance and Support

Table 4 and 5 reveal that, despite recent advances and better coverage of African languages, both unimodal and multimodal speech models exhibit substantial performance gaps on African languages and non-native English accents when compared with large languages and native accents (Multilingual Librispeech). Wide variation within models exist, most evident with Seamless and Whisper for supported languages. Consistent with multilingual claims in its documentation, Gemini outperforms GPT-4o by a wide margin sometimes with 2-4x better WER.

Unusually High Error Rates for Supported Languages: On African-accented English, state-of-the-art unimodal ASR models (e.g., Whisper Large-v3) display a 10–15x increase in Word Error Rate (WER) compared to standard benchmarks—for example, WER rises from 2.0% (LibriSpeech) to 26–38% (AfriSpeech, NCHLT) (Table 4). For African languages, WERs routinely exceed 50% and, for some languages (e.g., Yoruba, Hausa, Swahili), surpass 100%, despite self-reported "support" for these languages (Table 5), indicating nearly unintelligible output. These results suggest that simply including African data in pretraining does not provide performance guaranties.

Potential Benchmark Contamination: As shown in Table 4, performance on "New" datasets significantly lags "Old" suggesting potential exposure of such models to existing benchmarks.

Multimodal Model Language Coverage: Multimodal LLMs (e.g., Gemini, SeamlessM4T, GPT-4o) support more African languages than most unimodal ASR/AST models and can be prompted without explicit language labels, but their accuracy often lags behind unimodal models for transcription. SeamlessM4Tv2, for example, shows particularly strong results for Southern and Eastern African languages, providing clues about the language distribution in its training data.

## 4.2 Transcription vs. Translation: Unimodal and Multimodal Model Trends

Transcription (ASR): As shown in Table 5, unimodal models, especially Sahara v2* and the Omni-ASR model, outperform multimodal LLMs for exact transcription in most African languages. Gemini stands out, outperforming both models across 4 languages, indicating progress towards more inclusive multimodal LLMs. However, with WERs still over 20% for several languages and accented speech, top ASR models and LLMs still struggle with accent/language diversity and noisy or spontaneous speech.

p06-01.png

Table 5: WER (%) by model and language on the Multilingual African Speech transcription dataset. Bold values mark the lowest (best) WER for each language. "-" indicates no available result. The first section of the table shows baseline performance on Multilingual LibriSpeech (Pratap et al., 2020b)

p06-02.png

Figure 1: WER for Best Performing Models on Multilingual African Speech Dataset

Translation (AST): Multimodal models (Table 6), especially Gemini and SeamlessM4T, significantly outperform unimodal baselines on low-resource African language audio-to-English translation. They achieve higher BLEU and AfriCOMET-STL scores, and provide more semantically faithful translations, particularly on longer, context-rich utterances. Appendix Table 19 shows AfriCOMET-STL's correlation with human evaluation.

p07-01.png

Table 6: AfriComet-STL scores across the languages for each model. "–" means the language is not supported by the model. The highlighted scores are the best score per language

p07-02.png

Table 7: Transcription WER % for each model–language pair on the NaijaVoices subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p07-03.png

Table 8: Qwen-Omni2 ASR (WER score) and AST (AfriComet-STL) Performance Before and After Fine-Tuning

## 4.3 Robustness to Real-World Speech

Realistic Noisy Conditions: As shown in Table 4 When compared with "Old" datasets, all models perform 7-70% worse on the parliamentary proceedings dataset, which contains high ambient noise, overlapping speakers, and real-world accented spontaneous speech. Here, WERs for even the best models double relative to clean, read speech. MMS is most notable in this regard, with a 5x collapse in WER, likely demonstrating an overreliance on clean/read speech during training.

Accent and Dialect Variability: As shown in clean (Afrispeech) and noisy (Parl) settings (4), accented English speech transcription is still an unsolved problem. Prior work (Radford et al., 2023a; Galvez et al., 2024; Puvvada et al., 2024) and public leaderboards (Srivastav et al., 2023) show that the selected models perform up to 50% better on noisy native English speech, e.g. Vox-populi (Parliamentary) (Wang et al., 2021), AMI (meetings) (von Platen et al., 2019), and Earnings-21 (Del Rio et al., 2021).

Accented French (Table 5) further reinforces the observation that performance degrades for underrepresented accents and dialects even beyond English. Inclusion of accent-diverse data exposes weaknesses in nearly all models, with WER dropping by roughly 2x.

## 4.4 Fine-Tuning Unlocks Substantial Gains

Parameter-Efficient Fine-Tuning (PEFT): Table ?? zooms in on model performance for the 3 languages selected for fine-tuning. Although all 3 languages were unsupported by Qwen2.5-Omni, Table 8 shows that fine-tuning on just 280 hours per language from NaijaVoices yields a 54% reduction in WER and up to 21-point gains in BLEU for Igbo, Hausa, and Yoruba, exceeding SOTA (MMS) on Igbo. Although results appear expected, this is one of the first open-source multimodal LLMs to support these 3 African languages. AfriCOMET-STL (translation performance) more than doubles for all three languages, exceeding SOTA (Gemini) on Igbo. These results demonstrate that, even with moderate in-domain data, open-source speech LLMs can be rapidly adapted for African languages using PEFT, offering a viable path for local teams.

## 4.5 Error Analysis

Verbatim vs. Paraphrase: Multimodal models frequently paraphrase or summarize rather than provide exact transcriptions (Figure 2), which is unsuitable for many ASR use cases. In contrast, unimodal ASR models are more likely to attempt verbatim output, albeit with higher rates of insertion and substitution errors on low-resource languages.

p08-01.png

Figure 2: Examples of paraphrasing and audio description.

Hallucinations: Similar to findings in (Barański et al., 2025; Serai et al., 2022; Koenecke et al., 2024) on hallucinations in neural speech recognition models, both Whisper and Canary sometimes hallucinate content—repeating text (Oscillations (Frieske and Shi, 2024)) or filling silent segments with unrelated words as shown in Figure 3. Multimodal models are prone to "helpful" completions (Figure 3), such as generating plausible answers to questions not present in the audio.

p08-02.png

Figure 3: Examples of oscillations, hallucination, word substitutions, and language mismatch in ASR outputs from unimodal and multimodal models.

p08-03.png

Figure 4: Examples of altered meaning AST outputs from unimodal and multimodal models.

Contextual Mistranslations: In AST tasks, multimodal models occasionally substitute synonyms or miss important words (Figure 4), producing contextually plausible but non-literal translations—highlighted by AfriCOMET-STL (Table 6, which better captures adequacy than BLEU alone.

Noise Sensitivity: All models suffer from degraded output under overlapping speech and real-world noise, with frequent failures to segment speakers or filter background sounds, indicating model's failure to adequately generalize to real-world spontaneous speech.

## 4.6 Implications for Inclusive Voice Technology

Our findings have clear implications for implementers, researchers, and product teams:

Model Selection: For applications requiring exact transcription—such as legal or medical records—unimodal ASR models remain preferable where they support the target language. However, for conversational interfaces or translation tasks, recent multimodal LLMs (e.g. Gemini) offer broader language coverage and better semantic translation, even in low-resource settings.

Fine-Tuning Value: The dramatic improvements achieved with PEFT fine-tuning on Qwen2.5-Omni (Table 8) highlight a promising pathway for African NLP practitioners. Moderate, domain-specific datasets can unlock substantial gains, making open-source LLMs much more practical for local deployment.

Benchmark Relevance: Our analysis underscores the need for modern, representative benchmarks like AfriVox. Results on older datasets (e.g., CommonVoice, NCHLT) often overestimate model performance due to likely benchmark contamination; newer, more challenging datasets like AfriSpeech-200 and Afrispeech-Parliamentary expose the true generalization gap.

Language and Accent Prioritization: Error patterns suggest that models benefit from balanced, accent-diverse training and evaluation data. Developers should prioritize expanding coverage of dialects and spontaneous speech, not just major languages.

## 5 Conclusion

This work introduces AfriVox, the first comprehensive benchmark designed to evaluate both unimodal and multimodal speech LLMs on African languages and accented English, directly addressing the urgent need for evidence-based guidance as voice-driven AI proliferates across Africa. Our systematic comparison of state-of-the-art models reveals that, despite recent advances, major gaps persist in model accuracy, language support, and robustness—particularly for spontaneous speech, diverse dialects, and real-world conditions.

## Limitations

While AfriVox makes an important step toward rigorous, inclusive benchmarking for African speech technologies, several methodological constraints should be noted:

Dataset Representation: Although AfriVox covers more African languages and accents than prior work, many of Africa's 2,000+ languages remain unrepresented or covered by small sample sizes. Dialectal and spontaneous speech diversity is still far from exhaustive.

Benchmark Contamination: Some older public datasets (e.g., CommonVoice, NCHLT) may overlap with pretraining data for popular models, possibly inflating apparent model performance relative to unseen, truly out-of-domain audio. Our results on newly-curated datasets are more reliable but still limited by size and scope.

Evaluation Scope: Most evaluations focus on transcription and direct audio-to-English translation. We do not benchmark the full range of speech LLM multimodal abilities (e.g., dialog, spoken question answering), nor do we exhaustively test different prompting strategies or task configurations due to compute constraints.

Fine-Tuning Experiments: Our parameter-efficient fine-tuning is limited to three Nigerian languages, using moderate (not minimal) amounts of labeled data. Results may not generalize to ultra-low-resource languages or domains with dramatically less data available.

Noise and Real-World Testing: While AfriVox includes challenging real-world audio, our robustness analysis is not exhaustive. Further work should explore adversarial noise, code-switching, and multi-speaker dialog in more depth.

Despite these constraints, AfriVox establishes a practical and extensible blueprint for ongoing evaluation and improvement of speech and text LLMs in Africa. We hope this work will catalyze further open data sharing, community-driven evaluation, and development of voice AI systems that genuinely serve Africa's linguistic diversity.

## Notes

1 https://huggingface.co/datasets/naijavoices/naijavoices-dataset

2 https://github.com/Ashesi-Org/Financial-Inclusion-Speech-Dataset

3 https://huggingface.co/datasets/intronhealth/afrivox

4 https://huggingface.co/datasets/intronhealth/afrispeech-parliament

5 https://speech.intron.health/

6 https://www.intron.io/

7 https://gemini.google.com/app

## References

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A New Benchmark for African Languages in the Age of Large Language Models. arXiv preprint. ArXiv:2406.03368 [cs].

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

Mohammed Al-Garadi, Tushar Mungle, Abdulaziz Ahmed, Abeed Sarker, Zhuqi Miao, and Michael E. Matheny. 2025. Large Language Models in Healthcare. arXiv preprint. ArXiv:2503.04748 [cs].

Rawan AlSaad, Alaa Abd-alrazaq, Sabri Boughorbel, Arfan Ahmed, Max-Antoine Renault, Rafat Damseh, and Javaid Sheikh. 2024. Multimodal Large Language Models in Health Care: Applications, Challenges, and Future Outlook. Journal of Medical Internet Research, 26(1):e59505. Company: Journal of Medical Internet Research Distributor: Journal of Medical Internet Research Institution: Journal of Medical Internet Research Label: Journal of Medical Internet Research Publisher: JMIR Publications Inc., Toronto, Canada.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Korsah A. Quartey B. Nwolley Jnr. S. Sampah D. Adjepon-Yamoah D. Asamoah Owusu, D. and L. Omane Boateng. 2022. GitHub - AshesiOrg/Financial-Inclusion-Speech-Dataset: A speech dataset to support financial inclusion created by Ashesi University and Nokwary Technologies with funding from Lacuna Fund. [link].

Ye Bai, Jingping Chen, Jitong Chen, Wei Chen, Zhuo Chen, Chuang Ding, Linhao Dong, Qianqian Dong, Yujiao Du, Kepan Gao, and 1 others. 2024. Seedasr: Understanding diverse speech and contexts with llm-based speech recognition. arXiv preprint arXiv:2407.04675.

Mateusz Barański, Jan Jasiński, Julitta Bartolewska, Stanisław Kacprzak, Marcin Witkowski, and Konrad Kowalczyk. 2025. Investigation of whisper asr hallucinations induced by non-speech audio. In ICASSP 2025-2025 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 1–5. IEEE.

Etienne Barnard, Marelie H. Davel, Charl van Heerden, Febe de Wet, and Jaco Badenhorst. 2014. The nchlt speech corpus of the south african languages. In 4th Workshop on Spoken Language Technologies for Under-Resourced Languages (SLTU 2014), pages 194–200.

Loïc Barrault, Yu-An Chung, Mariano Cora Meglioli, David Dale, Ning Dong, Paul-Ambroise Duquenne, Hady Elsahar, Hongyu Gong, Kevin Heffernan, John Hoffman, and 1 others. 2023. Seamlessm4tmassively multilingual & multimodal machine translation. arXiv preprint arXiv:2308.11596.

Luel Hagos Beyene, Vivek Verma, Min Ma, Jesujoba O Alabi, Fabian David Schmidt, Joyce Nakatumba-Nabende, and David Ifeoluwa Adelani. 2025. msteb: Massively multilingual evaluation of llms on speech and text tasks. arXiv preprint arXiv:2506.08400.

Mauro Cettolo, Marcello Federico, Luisa Bentivogli, Jan Niehues, Sebastian Stüker, Katsuhito Sudoh, Koichiro Yoshino, and Christian Federmann. 2017. Overview of the IWSLT 2017 evaluation campaign. In Proceedings of the 14th International Conference on Spoken Language Translation, pages 2–14, Tokyo, Japan. International Workshop on Spoken Language Translation.

Yunfei Chu, Jin Xu, Qian Yang, Haojie Wei, Xipin Wei, Zhifang Guo, Yichong Leng, Yuanjun Lv, Jinzheng He, Junyang Lin, Chang Zhou, and Jingren Zhou. 2024. Qwen2-audio technical report. Preprint, arXiv:2407.10759.

Alexis Conneau, Min Ma, Simran Khanuja, Yu Zhang, Vera Axelrod, Siddharth Dalmia, Jason Riesa, Clara Rivera, and Ankur Bapna. 2023. Fleurs: Few-shot learning evaluation of universal representations of speech. In 2022 IEEE Spoken Language Technology Workshop (SLT), pages 798–805. IEEE.

Miguel Del Rio, Natalie Delworth, Ryan Westerman, Michelle Huang, Nishchal Bhandari, Joseph Palakapilly, Quinten McNamara, Joshua Dong, Piotr Zelasko, and Miguel Jetté. 2021. Earnings-21: A practical benchmark for asr in the wild. arXiv preprint arXiv:2104.11348.

Pavel Denisov and Ngoc Thang Vu. 2024. Teaching a multilingual large language model to understand multilingual speech via multi-instructional training. arXiv preprint arXiv:2404.10922.

Tim Dettmers, Artidoro Pagnoni, Ari Holtzman, and Luke Zettlemoyer. 2023. Qlora: Efficient finetuning of quantized llms. Advances in neural information processing systems, 36:10088–10115.

Chris Emezue, NaijaVoices Community, Busayo Awobade, Abraham Owodunni, Sewade Ogun, Handel Emezue, Gloria Monica Tobechukwu Emezue, Nefertiti Nneoma Emezue, Bunmi Akinremi, David Adelani, and Chris Pal. 2025. The naijavoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages.

Faiha Fareez, Tishya Parikh, Christopher Wavell, Saba Shahab, Meghan Chevalier, Scott Good, Isabella De Blasi, Rafik Rhouma, Christopher McMahon, Jean-Paul Lam, and 1 others. 2022. A dataset of simulated patient-physician medical interviews with a focus on respiratory cases. Scientific Data, 9(1):313.

Rita Frieske and Bertram E Shi. 2024. Hallucinations in neural automatic speech recognition: Identifying errors and hallucinatory models. arXiv preprint arXiv:2401.01572.

Daniel Galvez, Vladimir Bataev, Hainan Xu, and Tim Kaldewey. 2024. Speed of light exact greedy decoding for rnn-t speech recognition models on gpu. arXiv preprint arXiv:2406.03791.

Sreyan Ghosh, Sonal Kumar, Ashish Seth, Chandra Kiran Reddy Evuru, Utkarsh Tyagi, S. Sakshi, Oriol Nieto, Ramani Duraiswami, and Dinesh Manocha. 2024. GAMA: A Large Audio-Language Model with Advanced Audio Understanding and Complex Reasoning Abilities. arXiv preprint. ArXiv:2406.11768 [cs].

Google DeepMind. 2024. Gemini 2.0 flash: Built for the agentic era.

Zeyu Han, Chao Gao, Jinyang Liu, Jeff Zhang, and Sai Qian Zhang. 2024. Parameter-efficient fine-tuning for large models: A comprehensive survey. arXiv preprint arXiv:2403.14608.

Xuehai He, Shu Chen, Zeqian Ju, Xiangyu Dong, Hongchao Fang, Sicheng Wang, Yue Yang, Jiaqi Zeng, Ruisi Zhang, Ruoyu Zhang, and 1 others. 2020. Meddialog: Two large-scale medical dialogue datasets. arXiv preprint arXiv:2004.03329.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv preprint arXiv:2410.21276.

Rabeeh Karimi Mahabadi, James Henderson, and Sebastian Ruder. 2021. Compacter: Efficient low-rank hypercomplex adapter layers. Advances in Neural Information Processing Systems, 34:1022–1035.

Allison Koenecke, Anna Seo Gyeong Choi, Katelyn X Mei, Hilke Schellmann, and Mona Sloane. 2024. Careless whisper: Speech-to-text hallucination harms. In Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency, pages 1672–1681.

Alex Papadopoulos Korfiatis, Francesco Moramarco, Radmila Sarac, and Aleksandar Savkov. 2022. Primock57: A dataset of primary care mock consultations. arXiv preprint arXiv:2204.00333.

Josh Meyer, David Ifeoluwa Adelani, Edresson Casanova, Alp Öktem, Daniel Whitenack Julian Weber, Salomon Kabongo, Elizabeth Salesky, Iroro Orife, Colin Leong, Perez Ogayo, and 1 others. 2022. Bibletts: a large, high-fidelity, multilingual, and uniquely african speech corpus. arXiv preprint arXiv:2207.03546.

Zabir Al Nazi and Wei Peng. 2024. Large language models in healthcare and medical domain: A review. In Informatics, volume 11, page 57. MDPI. Issue: 3.

NVIDIA NeMo and Suno.ai. 2023. Parakeet tdt 1.1b: An asr model with fastconformer and tdt decoder.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How Good are Large Language Models on African Languages? arXiv preprint. ArXiv:2311.07978 [cs].

Tobi Olatunji, Tejumade Afonja, Aditya Yadavalli, Chris Chinenye Emezue, Sahib Singh, Bonaventure F. P. Dossou, Joanne Osuchukwu, Salomey Osei, Atnafu Lambebo Tonja, Naome Etori, and Clinton Mbataku. 2023. AfriSpeech-200: Pan-African accented speech dataset for clinical and general domain ASR. Transactions of the Association for Computational Linguistics, 11:1669–1685.

Tobi Olatunji, Charles Nimo, Abraham Owodunni, Tassallah Abdullahi, Emmanuel Ayodele, Mardhiyah Sanni, Chinemelu Aka, Folafunmi Omofoye, Foutse Yuehgoh, Timothy Faniran, Bonaventure F. P. Dossou, Moshood Yekini, Jonas Kemp, Katherine Heller, Jude Chidubem Omeke, Chidi Asuzu MD, Naome A. Etori, Aimérou Ndiaye, Ifeoma Okoh, and 7 others. 2025. AfriMed-QA: A Pan-African, Multi-Specialty, Medical Question-Answering Benchmark Dataset. arXiv preprint. ArXiv:2411.15640 [cs].

OpenAI, Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, A. J. Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander M ądry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alex Kirillov, Alex Nichol, and 400 others. 2024. GPT-4o System Card. arXiv preprint. ArXiv:2410.21276 [cs].

Vassil Panayotov, Guoguo Chen, Daniel Povey, and Sanjeev Khudanpur. 2015. Librispeech: An asr corpus based on public domain audio books. In 2015 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pages 5206–5210.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Jing Peng, Yucheng Wang, Yu Xi, Xu Li, Xizhuo Zhang, and Kai Yu. 2025. A Survey on Speech Large Language Models. arXiv preprint. ArXiv:2410.18908 [eess] version: 3.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020a. MLS: A Large-Scale Multilingual Dataset for Speech Research. ArXiv:2012.03411 [eess].

Vineel Pratap, Qiantong Xu, Anuroop Sriram, Gabriel Synnaeve, and Ronan Collobert. 2020b. Mls: A large-scale multilingual dataset for speech research. In Interspeech 2020, pages 2757–2761.

Krishna C. Puvvada, Piotr Żelasko, He Huang, Oleksii Hrinchuk, Nithin Rao Koluguri, Kunal Dhawan, Somshubra Majumdar, Elena Rastorgueva, Zhehuai Chen, Vitaly Lavrukhin, Jagadeesh Balam, and Boris Ginsburg. 2024. Less is more: Accurate speech recognition & translation without web-scale data. In Interspeech 2024, pages 3964–3968.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023a. Robust speech recognition via large-scale weak supervision. In International conference on machine learning, pages 28492–28518. PMLR.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2023b. Robust speech recognition via large-scale weak supervision. In Proceedings of the 40th International Conference on Machine Learning, ICML'23. JMLR.org.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. arXiv preprint arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining Strategies and Reproducible Benchmarks for Translation of 8 African Languages. arXiv preprint. ArXiv:2109.04715 [cs].

Paul K Rubenstein, Chulayuth Asawaroengchai, Duc Dung Nguyen, Ankur Bapna, Zalán Borsos, Félix de Chaumont Quitry, Peter Chen, Dalia El Badawy, Wei Han, Eugene Kharitonov, and 1 others. 2023. Audiopalm: A large language model that can speak and listen. arXiv preprint arXiv:2306.12925.

Mardhiyah Sanni, Tassallah Abdullahi, Devendra D. Kayande, Emmanuel Ayodele, Naome A. Etori, Michael S. Mollel, Moshood Yekini, Chibuzor Okocha, Lukman E. Ismaila, Folafunmi Omofoye, Boluwatife A. Adewale, and Tobi Olatunji. 2025. Afrispeech-Dialog: A Benchmark Dataset for Spontaneous English Conversations in Healthcare and Beyond. arXiv preprint. ArXiv:2502.03945 [cs].

Prashant Serai, Vishal Sunder, and Eric Fosler-Lussier. 2022. Hallucination of speech recognition errors with sequence to sequence learning. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 30:890–900.

Jiatong Shi, Shih-Heng Wang, William Chen, Martijn Bartelds, Vanya Bannihatti Kumar, Jinchuan Tian, Xuankai Chang, Dan Jurafsky, Karen Livescu, Hung-yi Lee, and Shinji Watanabe. 2024. ML-SUPERB 2.0: Benchmarking Multilingual Speech Models Across Modeling Constraints, Languages, and Datasets. arXiv preprint. ArXiv:2406.08641 [cs].

Vaibhav Srivastav, Somshubra Majumdar, Nithin Koluguri, Adel Moumen, Sanchit Gandhi, and 1 others. 2023. Open automatic speech recognition leaderboard. https://huggingface.co/spaces/hf-audio/open_asr_leaderboard.

Omnilingual ASR team, Gil Keren, Artyom Kozhevnikov, Yen Meng, Christophe Ropers, Matthew Setzler, Skyler Wang, Ife Adebara, Michael Auli, Can Balioglu, Kevin Chan, Chierh Cheng, Joe Chuang, Caley Droof, Mark Duppenthaler, Paul-Ambroise Duquenne, Alexander Erben, Cynthia Gao, Gabriel Mejia Gonzalez, and 14 others. 2025. Omnilingual asr: Open-source multilingual speech recognition for 1600+ languages. Preprint, arXiv:2511.09690.

Patrick von Platen, Chao Zhang, and Philip Woodland. 2019. Multi-span acoustic modelling using raw waveform signals. arXiv preprint arXiv:1906.11047.

Changhan Wang, Juan Pino, Anne Wu, and Jiatao Gu. 2020. Covost: A diverse multilingual speech-to-text translation corpus. arXiv preprint arXiv:2002.01320.

Changhan Wang, Morgane Riviere, Ann Lee, Anne Wu, Chaitanya Talnikar, Daniel Haziza, Mary Williamson, Juan Pino, and Emmanuel Dupoux. 2021. Vox-populi: A large-scale multilingual speech corpus for representation learning, semi-supervised learning and interpretation. arXiv preprint arXiv:2101.00390.

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, and 1 others. 2023. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. arXiv preprint arXiv:2311.09828.

Wikipedia contributors. 2025. Large language model - Wikipedia, the free encyclopedia. [Online; accessed 6-October-2025].

Wenyi Yu, Siyin Wang, Xiaoyu Yang, Xianzhao Chen, Xiaohai Tian, Jun Zhang, Guangzhi Sun, Lu Lu, Yuxuan Wang, and Chao Zhang. Salmonn-omni: A speech understanding and generation llm in a codecfree full-duplex framework.

## A Appendix

## A.1 Annotator Characteristics and Instruction

Annotators were graduate-level native speakers between 22-40 years of age located in respective countries e.g. Nigeria, Ghana, Kenya, South Africa.

Transcription annotators were instructed to transcribe audio files verbatim paying attention to named entities and other domain specific terms, adding speaker tags where multiple speakers exists, and ignoring segments with indistinguishable or overlapping speech, ignoring disfluencies and filler words.

Table 9: Dataset Summary by Language and Domain

p13-01.png

Translators were instructed to translate to the best of their ability including incomplete or unintelligble segments, refraining from adding to the meaning of the source text. Code switched or nonexistent words in the target language were to be used in the source form. Numbers, dates, and other non-text expressions were to be translated to the nearest form in the target language.

## A.2 Automatic Speech Recognition

## A.2.1 ASR Prompts

For automatic speech recognition (ASR), we evaluate three prompting strategies. The first employs a simple instruction: "Transcribe this audio." The second includes language specificity: "Transcribe the entire audio in {source_language}." The third is a few-shot variant of the second prompt, which provides two audio-transcription exemplars as demonstrations to guide the model's output.

## A.3 Automatic Speech Translation

## A.3.1 AST Prompting Strategies

We evaluate three AST prompting strategies:

1. Zero-shot translation:

"Given audio in {source_language}, translate to English."

2. Zero-shot transcriptiontranslation:

"Given audio in {source_language}, first transcribe the speech, then translate the transcript into English."

3. Few-shot variants:

For each of the above prompts, we prepend two example audio–translation pairs to provide in-context demonstrations of the desired behavior.

We found the Zero-shot transcriptiontranslation gives the best result as it encourages the model to understand the audio by first transcribing, before attempting to translate.

## A.3.2 Performance Across Sources

p14-01.png

Table 10: WER % for each model–language pair on the FLEURS subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p14-02.png

Table 11: WER % for each model–language pair on the Intron-AfriVox subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p14-03.png

Table 12: WER % for each model–language pair on the ALFFA subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p14-04.png

Table 13: WER % for each model–language pair on the OpenSLR subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p15-01.png

Table 14: WER % for each model–language pair on the Ashesi Financial Inclusion subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p15-02.png

Table 15: WER % for each model–language pair on the Common Voice subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p15-03.png

Table 16: WER % for each model–language pair on the NCHLT subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p15-04.png

Table 17: WER % for each model–language pair on the NaijaVoices subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p15-05.png

Table 18: WER % for each model–language pair on the BibleTTS subset of the Multilingual African Speech transcription dataset; the lowest (best) WER per language is shown in bold. "-" indicates the language is not supported by the model.

p16-01.png

Table 19: Pearson correlations (r) between automatic metrics and human evaluations of fluency and adequacy for automatic speech translation.

p16-02.png

Table 20: BLEU scores for each model–language pair on the Multilingual African Speech translation dataset; the highest (best) BLEU score per language is shown in bold. "-" indicates the language is not supported by the model.

p17-01.png

Table 21: CHrF scores for each model–language pair on the Multilingual African Speech translation dataset; the highest (best) CHrF score per language is shown in bold. "-" indicates the language is not supported by the model.

p17-02.png

Table 22: BLEU & CHrF scores for each model–language pair on the FLEURS subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.

p18-01.png

Table 23: BLEU & CHrF scores for each model–language pair on the Intron-AfriVox subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.

p18-02.png

Table 23: BLEU & CHrF scores for each model–language pair on the Intron-AfriVox subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.

p18-03.png

Table 24: BLEU and ChrF scores for each model–language pair on the NaijaVoices subset of the Multilingual African Speech Translation dataset. The highest (best) BLEU and ChrF score per language is shown in bold, with the ChrF score further underlined. “–” indicates the language is not supported by the model.

p19-01.png

Table 25: BLEU & CHrF scores for each model–language pair on the IWSLT_LRST subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.

p19-02.png

Table 26: BLEU & CHrF scores for each model–language pair on the Covost subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.

p19-03.png

Table 26: BLEU & CHrF scores for each model–language pair on the Covost subset of the Multilingual African Speech translation dataset; the highest (best) BLEU & CHrF score per language is shown in bold with the CHrF score further underlined. "-" indicates the language is not supported by the model.
