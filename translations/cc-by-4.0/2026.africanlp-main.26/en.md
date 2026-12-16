> Source text of "Where Are We at with Automatic Speech Recognition for the Bambara Language?" by Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara, https://aclanthology.org/2026.africanlp-main.26/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Where Are We at with Automatic Speech Recognition for the Bambara Language?

Seydou Diallo, Yacouba Diarra, Mamadou K. Keita, Panga Azazia Kamaté, Adam Bouno Kampo, Aboubacar Ouattara

**Affiliations**  
Seydou Diallo1,4,5, Yacouba Diarra1,2, Mamadou K. KEITA1,3,  
Panga Azazia Kamaté1,2, Adam Bouno Kampo1, Aboubacar Ouattara4  
1MALIBA-AI  
2RobotsMali AI4D Lab  
3Rochester Institute of Technology  
4DJELIA  
5Dakar American University of Science and Technology

## Abstract

This paper introduces the first standardized benchmark for evaluating Automatic Speech Recognition (ASR) in the Bambara language, utilizing one hour of professionally recorded Malian constitutional text. Designed as a controlled reference set under near-optimal acoustic and linguistic conditions, the benchmark was used to evaluate 37 models, ranging from Bambara-trained systems to large-scale commercial models. Our findings reveal that current ASR performance remains significantly below deployment standards in a narrow formal domain; the top-performing system in terms of Word Error Rate (WER) achieved 46.76% and the best Character Error Rate (CER) of 13.00% was set by another model, while several prominent multilingual models exceeded 100% WER. These results suggest that multilingual pre-training and model scaling alone are insufficient for underrepresented languages. Furthermore, because this dataset represents a best-case scenario of the most simplified and formal form of spoken Bambara, these figures are yet to be tested against practical, real-world settings. We provide the benchmark and an accompanying public leaderboard to facilitate transparent evaluation and future research in Bambara speech technology.

## 1 Introduction

Automatic Speech Recognition (ASR) for Bambara has seen growing interest in the past three years. Since the 2022 release of Jeli-ASR (Diarra et al., 2022), the first open ASR dataset for the language, numerous models and datasets have emerged from both research labs and community initiatives. However, this rapid growth raises concerns about quality and usability, concerns that cannot be addressed without standardized evaluation.

Quality, when it comes to low resource African languages, is the object of strong debates among the African NLP community due to the variety of dialects, writing systems, and standards (Hussen et al., 2025), but also the complexity of the contact phenomenon between African languages and western languages, namely code switching.

As the Word Error Rate (WER) is only relevant when we have already defined and assessed the quality of the evaluation set, Whatever quality means for one, some researchers recommend defaulting to human evaluation by native speakers (Lau et al., 2025; Tall, 2025). However, this process is time consuming and expensive, furthermore edit distance metrics like WER or Character Error Rate (CER) remain insightful on a curated and standardized benchmark.

However, no such benchmark existed for evaluating Bambara ASR models, most openly released models report values for WER and CER on internal test sets. To address this issue and offer a reference test set, we publish the first Bambara ASR benchmark and leaderboard backed with experts validated transcriptions.

As more data collection initiatives for African languages emerge, often with strict rules to capture simplified language and context, such as no slang, no code-switching, no background noise etc, we have designed this first benchmark to represent an equally "pure" version of the Bambara language. Relatively poor evaluation results of models trained on more modern and accessible Bambara (see section 3) raise questions about the representativeness and usability of simplified language for real-world applications where natural data often include noise, informal terms, and code-switching. Therefore, we anticipate that this benchmark will be among the most difficult test sets for current Bambara ASR systems, covering a specialized and highly formal domain, and we argue for its interpretation as a reference test set for pure Bambara.

p02-01.png

Figure 1: Models combined performance on Bambara Benchmark. Lower is better.

## 2 Characteristics of the Benchmark

This first version of the evaluation set consists of a 1 hour recording of a professionally translated version of the Malian constitution, translated and recorded by the Direction Nationale de l'Education Non Formelle et des Langues Nationales (DNENF-LN) under studio conditions, featuring one unique adult male voice.

With the premier legal text of Mali as topic, the dataset features a highly formal and diverse vocabulary that unpacks many aspects of the organization of Malian society, laws, institutions, rights and responsibilities, all written in the Bambara latin script using standard orthography and without code switching. The dataset also has an important representation of numbers, as the constitution contains 191 articles as of July 2023, 160 of which are clearly spelled out in the recording, specifically in ordinal forms.

We ran manual segmentation and audio-text alignment using the Audacity software (Audacity Team, 2024). Then we performed a final quality assurance step wherein the aligned utterances were reviewed to correct divergences resulting from the corpus' read speech (READ) nature, specifically addressing instances where the speaker paraphrased or interpreted the text rather than providing a literal recital. This process resulted in 500 variable-length audio utterances ranging from 600 ms to 46 seconds, with a mean duration of 7.57 seconds. With this variability the benchmark aims to test models' capabilities on both short and long form transcription.

We calculated Signal-to-noise Ratio (SNR) as an estimate of the acoustic purity of the benchmark (a higher value is best). We used the same Voiceactivity-detection based implementation and classification thresholds as Diarra et al. but we calculated SNR on the segmented utterances, because the original recording features transition music and longer silences that would hinder the accuracy of the estimation as any non-speech segment is considered for estimating the Noise Power in this implementation (Diarra et al., 2025; Vondrasek and Pollák, 2005). Note that we still kept 8 of these silent/music segments in the final benchmark to test the robustness of the models, especially the tendency to "hallucinate" tokens as the silence becomes lengthy when there is in fact no speech. Table 1 shows the SNR distribution the 492 remaining speech segments.

p03-01.png

Table 1: Distribution of Audio utterances by Signal-to-noise Ratio Category.

We note that 99% of the utterances are classified as relatively noise-free. This is an important point for interpreting our results: this benchmark represents near-optimal acoustic conditions. Any production deployment would face significantly more challenging audio quality, so these results should be interpreted with caution given the specialized and nature of the reference test set and its acoustic purity.

## 3 Leaderboard and Results of Open Bambara ASR Models

We evaluated 37 publicly available ASR models on our benchmark, including monolingual ASR models, multilingual models with Bambara support, and large-scale commercial ASR systems. Table 2 presents the complete leaderboard ranked by a weighted average score of WER and CER (50% WER + 50% CER). This equal weighting reflects a neutral stance that does not privilege either word-level or character-level accuracy, treating both as equally informative for assessing transcription quality. We acknowledge that optimal weighting may depend on downstream application requirements for instance, applications sensitive to semantic accuracy may prioritize WER, while those tolerant of word boundary errors may favor CER. To address this, our public leaderboard allows users to adjust these weights according to their specific needs, and we report sensitivity analysis under alternative weightings in Table 5. All evaluations were conducted using normalized text (lowercase, no punctuation & consecutive whitespace) to ensure fair comparison between models.

## 3.1 Assessment

The main finding of this evaluation is that current Bambara ASR systems do not yet meet the commonly accepted production-readiness thresholds in the narrow domain represented in our test set. Under our combined evaluation metric, the highest-ranked model attains a Word Error Rate of 47.50%, indicating that nearly half of all words are incorrectly transcribed.

For context, production-grade ASR systems for well-resourced languages typically achieve Word Error Rates in the 5-15% range (Nahabwe et al., 2025). Current Bambara ASR performance therefore remains approximately 30-40 percentage points below these levels, suggesting a substantial gap that will require significant advances in data, modeling, and evaluation to close.

Real-world Bambara speech introduces additional challenges: phone-quality or ambient recordings, multiple speakers with varying accents and dialects, ubiquitous French code-switching, informal vocabulary, variable recording equipment, and background noise. Therefore, this benchmark gives little insight into the performance of these models with truly naturalistic speech.

## 3.2 Model-Specific Findings

We find that specialized fine-tunes from Djelia and RobotsMali substantially outperform their base version (parakeet, whisper) and all the other models from large multilingual initiatives.

Multilingual models exhibit high error rates. All evaluated OpenAI Whisper variants exhibit WER exceeding 100%, indicating that models generate more tokens than present in the reference audio, a hallucination phenomenon. This pattern is consistent across model sizes: whisper-tiny (112.72%), whisper-small (109.97%), whisper-medium (123.18%), whisper-large-v2 (106.84%), and whisper-large-v3 (121.06%). NVIDIA's Parakeet-tdt-0.6b-v3 (100.06% WER) and Canary-1b-v2 (111.64% WER) show similar behavior.

These results are consistent with findings that off-the-shelf multilingual ASR models require language-specific adaptation to perform well in underrepresented languages (Nahabwe et al., 2025). It is important to note that, while multilingual, the base versions of Whisper and Canary, along with Nvidia's monolingual Parakeet models, included in this study, did not include Bambara in respective their training sets. However, evaluating them allowed us to rule out the hypothesis that massive multilingualism may translate to better performance on unseen, underrepresented African languages like Bambara through transfer learning. On the other end, remarkably better performance from Meta's Omnilingual ASR and MMS models shows that even a negligible amount of Bambara data in the training set can drastically change these figures.

p04-01.png

Table 2: Bambara ASR Benchmark Leaderboard. Combined Score = 0.5 × WER + 0.5 × CER. Lower scores indicate better performance.

Model scale does not compensate for data scarcity. Meta's omniASR family provides insight into scaling effects. The 7B parameter CTC model (74.65% WER) performs worse than the 300M LLM variant (63.32% WER), and both lag behind the 114M parameter monolingual soloni models (48.32% WER).

Character-level accuracy exceeds word-level accuracy. CER results are notably better than WER across all models, with the best achieving 13.00% (djelia/asr-v1). This suggests that models capture phonetic patterns more successfully than word boundaries and vocabulary, a pattern consistent with the challenges of morphologically rich languages where compound words and agglutination are frequent.

## 3.3 Qualitative Error Analysis

To better illustrate model failure modes, we present representative examples from our evaluation.

Hallucination in multilingual models. Table 3 shows severe hallucination in Whisper models, where the output contains scripts entirely unrelated to Bambara.

p05-01.png

Table 3: Hallucination in multilingual models: generate tokens from a different, unrelated language.

Word boundary errors and morphological complexity. Table 4 illustrates cases where character-level accuracy is high but word-level accuracy is low. This pattern reflects challenges with Bambara's agglutinative morphology, where compound words are common.

p05-02.png

Table 4: Word boundary errors: low CER but high WER due to compound word segmentation.

For example, in utterance 125, the reference contains the compound yɛrɛmahɔrɔya ("Sovereignty/Independence"), which the MMS model segments as yɛrɛma hɔrɔya nearly identical at the character level but counted as two word errors. Similarly, utterance 450 contains the compound: kiritigɛfanga ("judicial power") becomes kiritigɛ fanga. These segmentation differences account for the large gap between CER (5.9%) and WER (85.7%).

This pattern where models capture phonetic sequences more accurately than word boundaries is consistent with the challenges posed by morphologically rich languages, where agglutination and compounding are frequent.

## 3.4 Sensitivity to Metric Weighting

To understand how metric choice affects ranking and interpretations, we analyzed performance under different weightings of WER & CER (Table 5). While relative rankings shift modestly, the fundamental finding is consistent.

p05-03.png

Table 5: Best model performance under different WER/CER weightings.

## 4 Discussion

## 4.1 The Gap to Production Readiness

Our results indicate that Bambara ASR is not yet ready for production deployment. To contextualize this gap, consider typical production requirements across different applications:

Transcription services (podcasts, meetings, legal proceedings) typically require WER below 10%. Current Bambara systems are 35-40 percentage points above this threshold.

Voice assistants and interactive systems typically require a WER below 15% to achieve an acceptable user experience. Current systems would result in nearly one in two words being misrecognized.

Accessibility applications (captioning, hearing assistance) have stringent accuracy requirements that current systems cannot meet.

Voice-to-text input requires near-perfect transcription for practical utility. At 47% WER, correction effort may exceed that of manual typing.

These comparisons suggest that Bambara ASR currently requires significant further development before deployment in user-facing applications.

## 4.2 Contributing Factors

Several factors contribute to current performance levels, consistent with the challenges identified in recent systematic reviews of ASR in African language (Imam et al., 2025):

Limited training data. Bambara remains a low-resource language in terms of labeled speech corpora. Although recent data collection initiatives have expanded data availability (Diarra et al., 2025), the total amount of Bambara speech data remains much lower the scale typically needed for high-performance ASR systems. By contrast, large multilingual models such as Whisper, which benefit from extensive multilingual training data, show catastrophic performance with unseen, underrepresented languages as we demonstrate in 3.2. Benchmarking studies indicate that competitive ASR performance generally requires substantial volumes of labeled data (Nahabwe et al., 2025).

Domain mismatch. Most available Bambara speech datasets consist of over-simplified spontaneous speech with limited vocabulary, recorded under controlled conditions (Diarra et al., 2025; Diarra et al., 2022). This creates distribution mismatch when models encounter highly formal or inversely very informal registers, specialized vocabulary, or challenging acoustic conditions (Tall, 2025). Our benchmark also exposes this gap through its legal/constitutional domain.

Orthographic and dialectal variation. Standardizing written Bambara is a recent research (Konta and Vydrin, 2014; Vydrin, 2022), despite the creation of a dedicated institution -the Académie Malienne des Langues (AMALAN)- the most recent orthography is not universally adopted, and dialectal variation across regions introduces additional complexity (Imam et al., 2025). Additionally, Bambara text available on the internet often features inconsistencies, old and mixed standards, models trained on one variant may struggle with others, fragmenting an already limited data pool.

Morphological complexity. Bambara's agglutinative morphology makes word boundary detection inherently challenging. The gap between CER and WER across models reflects this difficulty phonetic patterns are captured more successfully than word structure.

## 4.3 Implications for Research and Development

Our findings have several implications:

Standardized benchmarking supports progress. The field benefits from rigorous evaluation against common benchmarks. We encourage researchers to report results on standardized test sets in addition to internal evaluations.

Data collection should prioritize diversity. Current data collection efforts, while valuable, may not adequately prepare models for real-world deployment. Future efforts should consider naturalistic speech, code-switching, dialectal variation, and varied acoustic conditions.

Architecture research may be needed. The consistent underperformance of scaled multilingual models suggests that existing architectures may not be optimally suited to low-resource scenarios. Research into architectures designed for data-scarce settings may prove valuable.

Multilingual transfer has limits. The poor performance of Whisper and similar systems demonstrates that multilingual pre-training does not automatically transfer to underrepresented languages. The dominance of RobotsMali's monolingual models suggests that, for Bambara and similar languages, targeted development appears more effective than relying on transfer from massive multilingual training.

## 4.4 Directions for Progress

Despite current limitations, our results suggest promising directions:

The success of smaller, Bambara-specific models (114M-600M parameters) over massive multilingual systems indicates that focused development yields better results than scale alone. The narrowing gap between proprietary and open-source solutions suggests that community-driven development can produce competitive systems. The reasonable CER performance (13-15% for top models) indicates that phonetic modeling is more tractable than word-level transcription, suggesting that improvements in language modeling and vocabulary handling through post-processing could yield significant gains.

Closing the gap to production readiness will require sustained investment in data collection, architecture research, and evaluation infrastructure at scales that do not currently exist for Bambara and similar languages.

## 5 Conclusion

We present the first standardized benchmark for evaluating Bambara Automatic Speech Recognition systems and provide an empirical answer to the question posed in our title: current Bambara ASR systems are not yet ready for production deployment.

Our evaluation of 37 ASR models on a one-hour, studio-quality benchmark reveals that:

The best-performing model on our benchmark is djelia/asr-v2, achieving a Combined Score of 29.73 (WER 47.50%, CER 13.56%) under ideal conditions.

No evaluated system reaches the 5-15% WER range typical of production-ready ASR systems.

All OpenAI Whisper variants and commercial multilingual systems (not trained on Bambara) exhibit catastrophic failure, with WER exceeding 100%, worse than how a randomly initialized model would perform. Suggesting that transfer learning fails where similarity between the target language and training languages stops.

These results should inform expectations for Bambara ASR deployment. Current systems may be suitable for research and development purposes, but deployment in production applications where users depend on accurate transcription should be approached with caution.

The benchmark and leaderboard are publicly available to support continued development and enable rigorous comparison of future systems. We hope this resource contributes to honest assessment of progress and motivates the sustained investment necessary to achieve production-ready Bambara ASR.

## 6 Limitations

This benchmark has several limitations:

Simplified evaluation conditions. Our benchmark represents near-ideal acoustic conditions: studio recording, professional speaker, high SNR, standardized orthography. Although we do speculate that the metrics reported here likely represent upper bounds on real-world performance, this assertion may not hold if some of the models that we evaluate have been trained on more naturalistic data. In other terms, the inverse assertion that models trained on natural data may experience more struggle on this benchmark may also be a valid interpretation.

Single speaker and domain. The current version features recordings from a single adult male speaker reading constitutional text. This limits assessment of speaker and domain variability, though it also provides a consistent and controlled evaluation environment.

Limited size. One hour of audio is a minimal benchmark. However, consistent patterns across 37 models suggest findings would generalize to larger evaluations.

Metric limitations. WER and CER may not optimally capture transcription quality for morphologically rich languages. Future work could explore morpheme-level metrics or semantic similarity measures.

Normalization sensitivity. Our evaluation applied minimal text normalization (lowercase, punctuation removal, whitespace normalization) to ensure fair comparison. However, Bambara orthography permits substantial valid variation that our normalization does not fully address. Contractions such as b'a versus bɛ a, or the ambiguous k'a which can legitimately expand to ka a, kɛ a, or ko a depending on grammatical context, represent equivalent transcriptions that would be penalized as errors under standard WER computation. Similarly, compound word segmentation (yɛrɛmahɔrɔnya versus yɛrɛma hɔrɔnya) and legacy orthographic variants (è/ɛ, ny/ɲ) introduce scoring artifacts unrelated to recognition accuracy. A more sophisticated normalization framework that accounts for these linguistic equivalences could yield different and potentially more meaningful error rates. Future work should investigate normalization strategies that distinguish genuine recognition errors from valid or outdated orthographic variation.

Code-switching. Real Bambara speech frequently incorporates French, particularly in urban context but also formal settings, quite frequently. However, this first benchmark does not inform on a model ability to handle code-switching as this feature is deliberately absent from the data.

We view this benchmark as a foundation for continued development, with future versions incorporating speaker diversity, domain variation, naturalistic speech, and code-switching.

## Data and Code Availability

The benchmark dataset, evaluation code, and public leaderboard are available to support reproducibility and future research:

Benchmark Dataset :

https://huggingface.co/datasets/MALIBA-AI/bambara-asr-benchmark

## Public Leaderboard :

https://huggingface.co/spaces/MALIBA-AI/bambara-asr-leaderboard

https://github.com/MALIBA-AI/bambara-asr-leaderboard

We encourage researchers to submit their model results to the leaderboard and to report performance on this benchmark in future publications.

## Notes

1 hf.co/facebook; facebookresearch/omnilingual-asr; hf.co/asr-africa; hf.co/MALIBA-AI; hf.co/RobotsMali; hf.co/djelia

2 DNENF-LN is the government founded organization in charge of literacy training and official documents translation in all the 13 national languages of Mali: https://dnenfln.ml/

3 In future versions, we will collect data in various domains under different recording conditions, trying to maximize diversity and real world representativeness instead of purity

## References

Audacity Team. 2024. Audacity(r). Free software distributed under the terms of the GNU General Public License (GPL). Accessed: February, 2025.

Sebastien Diarra, Michael Leventhal, and Allahsera Auguste Tapo. 2022. Robotsmali griots speech dataset, and asr. https://github.com/robotsmali-ai/jeli-asr/.

Yacouba Diarra, Nouhoum Souleymane Coulibaly, Panga Azazia Kamaté, Madani Amadou Tall, Emmanuel Élisé Koné, Aymane Dembélé, and Michael Leventhal. 2025. Dealing with the hard facts of low-resource african nlp. Preprint, arXiv:2511.18557.

Kedir Yassin Hussen, Walelign Tewabe Sewunetie, Abinew Ali Ayele, Sukairaj Hafiz Imam, Shamsuddeen Hassan Muhammad, and Seid Muhie Yimam. 2025. The state of large language models for african languages: Progress and challenges. Preprint, arXiv:2506.02280.

Sukairaj Hafiz Imam and 1 others. 2025. Automatic speech recognition (asr) for african low-resource languages: A systematic literature review. arXiv preprint arXiv:2510.01145.

Mamadou Konta and Valentin Vydrin. 2014. Propositions pour l'orthographe du bamanankan. Mandenkan, (52):3-38.

Mingfei Lau, Qian Chen, Yeming Fang, Tingting Xu, Tongzhou Chen, and Pavel Golik. 2025. Data quality issues in multilingual speech datasets: The need for sociolinguistic awareness and proactive language planning. Preprint, arXiv:2506.17525.

Alvin Nahabwe and 1 others. 2025. Benchmarking automatic speech recognition models for african languages. arXiv preprint arXiv:2512.10968.

Madani Amadou Tall. 2025. Analyse comparative humaine des modèles asr bambara de robotsmali.

Martin Vondrasek and Petr Pollák. 2005. Methods for speech snr estimation: Evaluation tool and analysis of vad dependency. Radioengineering, 14.

Valentin Feodosievich Vydrin. 2022. Vers un dictionnaire orthographique bambara. Mandenkan : Bulletin Semestriel d'Études Linguistiques Mandé, (68):59-82.
