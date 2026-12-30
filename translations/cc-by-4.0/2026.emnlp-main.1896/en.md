> Source text of "AfriSUD: A Dependency Treebank Collection for Evaluating Models on African Languages" by Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum, https://aclanthology.org/2026.emnlp-main.1896/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriSUD: A Dependency Treebank Collection for Evaluating Models on African Languages

Happy Buzaaba, Cheikh Mouhamadou Bamba Dione, David Ifeoluwa Adelani, Sylvain Kahane, Bruno Guillaume, Kim Gerdes, Shamsuddeen Hassan Muhammad, Kevin Guan, Anuoluwapo Aremu, Naome A Etori, Utitofon Inyang, Peter Nabende, David Sabiiti Bamutura, Andiswa Bukula, Idris Akinade, Chinedu Uchechukwu, Rooweither Mabuya, Christiane Fellbaum

**Affiliations**  
Happy Buzaaba1,2, Cheikh Mouhamadou Bamba Dione3, David Ifeoluwa Adelani4,  
Sylvain Kahane5, Kim Gerdes6, Bruno Guillaume7, Shamsuddeen Hassan Muhammad8,  
Kevin Guan1, Aremu Anuoluwapo9, Naome A. Etori10, Utitofon Inyang11, Peter Nabende12,  
David Sabiiti Bamutura14, Andiswa Bukula13, Chinedu Uchechukwu16,  
Rooweither Mabuya17, Idris Akinade15, Christiane Fellbaum1  
1Princeton University  
2Princeton Language and Intelligence  
3Gaston Berger University  
4Mila, McGill University & Canada CIFAR AI Chair  
5Paris Nanterre University  
6Paris-Saclay University  
7CNRS, Inria, LORIA & Université de Lorraine  
8Imperial College London, UK  
9University of Trento  
10University of Minnesota–Twin Cities  
11Binghamton University  
12Makerere University  
13Penn State University  
14Mbarara University of Science and Technology & Chalmers University of Technology  
15University of Ibadan  
16Nnamdi Azikiwe University  
17South African Centre for Digital Language Resources  
Correspondence: 

## Abstract

Despite their linguistic diversity and global significance, African languages remain underrepresented in research and resources to support NLP. We aim to bridge this gap by introducing AfriSUD, the first multilingual collection of syntactically annotated treebanks for nine diverse African languages spanning major language families and regions across Sub-Saharan Africa. Using the Surface-Syntactic Universal Dependencies (SUD) framework, our community-led effort provides high-quality, native-speaker verified data that capture typological key features such as agglutination and tone. We evaluate a range of models on AfriSUD for part-of-speech tagging and dependency parsing including non-transformer baselines, multilingual pretrained encoders, and LLMs. Our results reveal a significant syntax gap, where models still show clear limitations across the nine languages, suggesting that existing architectures may not fully capture the structural diversity of African-language syntax.

## 1 Introduction

African languages account for nearly a third of the world's linguistic diversity, yet they remain disproportionately underrepresented in NLP research. Despite the foundational role of dependency parsing in tasks such as machine translation (Duan et al., 2023; Li et al., 2023) and information extraction (Joshi and Rekik, 2025; Fei et al., 2023), most African languages lack the gold-standard treebanks required for developing and evaluating syntactic models. While large-scale efforts like Universal Dependencies (UD) (Nivre et al., 2016) have made significant progress, their coverage of African languages remains limited. Of the 186 languages documented in UD v2.17 (Nivre et al., 2020), less than 15 are African languages or African-based. This limited syntactic coverage presents a barrier to building grammar-aware tools, conducting cross-lingual transfer, and performing evaluations of state-of-the-art multilingual models in low-resource settings.

Developing syntactic resources for African languages poses significant challenges, as many languages in the Niger-Congo and Afro-Asiatic families exhibit complex morphological and phonological features, notably agglutination (concatenation of roots and grammatical morphemes), extensive noun class systems, and tonal distinctions affecting part-of-speech membership, which are poorly supported by standard NLP pipelines and underrepresented in existing annotated corpora (Alabi et al., 2025). While recent community-driven initiatives have established benchmarks for machine translation (Adelani et al., 2022a), named entity recognition (Adelani et al., 2022b), and part-of-speech tagging (Dione et al., 2023), comprehensive syntactic resources for African languages remain largely absent.

In this work, we introduce AfriSUD, the first coordinated, community-driven effort to bridge this gap. We present a collection of syntactically annotated treebanks for nine diverse African languages spanning multiple geographic regions and language families, serving as lingua francas for millions of first- and second-language speakers. Our work is grounded in the Surface-Syntactic Universal Dependencies (SUD) framework (Gerdes et al., 2018, 2021), which we argue is particularly suitable for many African languages. In particular, SUD differs from UD in how it represents grammatical markers, UD generally attaches them to lexical heads, whereas SUD more often represents them as syntactic heads. This distinction is especially relevant for independent Tense–Aspect–Mood (TAM) markers in many Bantu languages, whose structural role can be represented directly in SUD. Importantly, SUD can be deterministically converted to and from UD, ensuring interoperability between the two schemes. To evaluate AfriSUD as a benchmark for African language syntactic NLP, we compare a diverse set of models including supervised parsers, multilingual pretrained models, Africa-centric encoders and large language models (LLMs) on part-of-speech tagging and dependency parsing across nine African languages. Our results reveal a persistent gap between structure and labeling: models are better at identifying dependency attachments (as between a determiner and a noun head) than dependency relations (as between a verb and an object), especially for language-specific relations.

To summarize, we introduce AfriSUD, a multilingual SUD treebank collection for African languages, annotated and verified by native-language linguists. We also document key annotation challenges under the SUD (Gerdes et al., 2018) framework, including the treatment of clitics and bound morphemes, syntactic and lexical ambiguity, and language-specific relation choices. We benchmark a range of models including supervised parsers, multilingual and Africa-centric encoders, and LLMs, finding a consistent gap between head prediction and relation labeling. Finally, we provide a construction-level analysis showing that labeling errors often concentrate in serial verb constructions, Tense-Aspect-Mood (TAM) auxiliaries, and possessives. We release AfriSUD and annotation guidelines under academic license or CC BY-NC 4.0 on HuggingFace. Efik is excluded from public release due to restrictions on its source data (see Appendix A).

## 2 Related work

Recent efforts have expanded African-language NLP resources, but syntactic annotation remains comparatively low. Existing dependency treebanks have generally produced individual language resources, as for Bambara (Aplonova and Tyers, 2017), Amharic (Seyoum et al., 2018), Naija (Nigerian Pidgin) (Caron et al., 2019), Wolof (Dione, 2019), Yorùbá (Ishola and Zeman, 2020), Beja (Kahane et al., 2021), Khoekhoe (Tulchynska et al., 2025), and Gbaya (Roulon-Doko et al., 2025). The resulting coverage is limited and spotty, making it difficult to evaluate parsers systematically across African languages. In parallel, community-led initiatives that have produced benchmark datasets for NLP tasks such as named-entity recognition, part-of-speech tagging, and language understanding, include MasakhaNER (Adelani et al., 2021a), MasakhaPOS (Dione et al., 2023), IrokoBench (Adelani et al., 2025), and INJONG (Yu et al., 2025). Recent Africa-centric models such as AfriBERTa (Ogueji et al., 2021) and AfroXLMR (Alabi et al., 2022; Adelani et al., 2024), Lugha-Llama (Buzaaba et al., 2025), and AfriqueLLM (Yu et al., 2026) further show the value of adapting models to African-language data. AfriSUD complements these efforts by providing a coordinated dependency treebank collection designed for syntactic evaluation across typologically diverse African languages.

## 3 AfriSUD Dataset

The AfriSUD dataset contains treebanks for nine African languages spanning West, East, and Southern Africa and representing three linguistic families: Niger-Congo, Afroasiatic and English-based creoles. Within Niger–Congo, four languages (Swahili, Kinyarwanda, Runyankore, and IsiXhosa) belong to the Bantu subgroup, Wolof is a member of the Senegambian subgroup, while Yorùbá and Efik belong to the Volta–Niger and Cross River subgroups, respectively (Nurse and Philippson, 2003). Hausa belongs to the Chadic branch of the Afroasiatic family, while Naija is an English-based creole. This geographic, genealogical, and typological coverage reflects the linguistic diversity of the African continent and is in line with recent efforts to build multilingual benchmarks for African languages (Adelani et al., 2021a; Dione et al., 2023; Adelani et al., 2025).

The languages in the dataset differ substantially with regard to morphosyntax. Most of them are agglutinative, particularly the Bantu languages, where complex verbal morphology can encode multiple grammatical categories within a single word. In contrast, languages such as Yorùbá and Naija are isolating, relying primarily on word order and particles to express grammatical relations, while Hausa exhibits fusional morphology, where roots and morphemes are not clearly separated as in agglutinative languages. These differences affect how syntactic information is distributed across tokens and pose known challenges for dependency parsing and multilingual modeling (Ogueji et al., 2021; Adebara and Abdul-Mageed, 2022). Hausa, Yorùbá, Efik, Kinyarwanda, and IsiXhosa use lexical tones to differentiate meanings on an otherwise identical form, and this may affect the part-of-speech assignment. Bantu languages distinguish between ten and twenty different noun classes, which govern agreement between heads and dependents (Katamba et al., 2003; Babou and Loporcaro, 2016) and interact with verbal and nominal morphology (Dione et al., 2023), affecting syntactic structure. Together, these properties make the AfriSUD languages a useful testbed for evaluating syntactic models across typologically diverse African languages.

p03-01.png

Table 1: AfriSUD language and corpus statistics. We report corpus source, genre, morphological type (Iso = isolating, Agg = agglutinative, Fus = fusional), tone, and treebank statistics after quality assurance, including annotated sentences (Ann. Sents.), and tokens. Tokens refer to orthographic word tokens used for syntactic annotation. A full CoNLL-U/SUD annotation example for Wolof is provided in Appendix Table 6

Table 1 reports AfriSUD treebank statistics after quality assurance, including the source and genre of the corpus. All corpora consist of written text. Seven languages contain data from MasakhaPOS (Dione et al., 2023), a widely used African-language benchmark covering news and general-domain text. Yorùbá includes additional data from Menyo-20k (Adelani et al., 2021b), a general-domain machine translation corpus. The Efik corpus comes from written school primers, while the Runyankore corpus comes from SALT-MT translated text (Akera et al., 2022). Beyond corpus size, treebanks also vary in their structural properties. The number of distinct dependency relations ranges from 29 in Wolof to 69 in IsiXhosa, while the proportion of non-projective arcs ranges from 0.01% in Hausa to 3.63% in IsiXhosa. SUD-distinctive constructions are highly language-specific: comp:poss occurs mainly in Kinyarwanda, while comp:cleft is largely restricted to IsiXhosa. The underspecified udep relation ranges from 0.0 to 186.9 occurrences per 1,000 tokens. More statistics on relation distributions, rare labels, tree depth, dependency length, non-projectivity, and construction frequencies are reported in the Appendix C.

## 3.1 Annotation Methodology

AfriSUD annotation follows the Surface-Syntactic Universal Dependencies (SUD) framework (Gerdes et al., 2018), which represents syntactic relations close to surface structure. This proves useful for the target languages where auxiliaries and other functional elements often encode tense, aspect, mood, and agreement information. The annotation pipeline includes lemmatization, Universal part-of-speech (UPOS) tagging, dependency head annotation, and dependency relation labeling, as illustrated with a Wolof example in Figure 1. We use the 17 standard UPOS tags (Petrov et al., 2012) and an SUD relation set covering core relations such as subjects, complements, and modifiers, as well as constructions such as auxiliary complements (comp:aux), predicative complements (comp:pred), and serial verb constructions (compound:svc). Appendix Table 11 provides the full set of POS tags and dependency relations used in our annotation, along with their definitions.

Annotation was conducted using ArboratorGrew (Guibon et al., 2020) and AfriSUD languages with existing treebanks for Naija, Wolof, and Yorùbá. We used the integrated parser interface in ArboratorGrew, based on BertForDeprel (Guiller, 2020) to generate initial pre-annotations from the available data. The pre-annotations were reviewed and manually corrected by annotators, while the remaining languages were annotated from scratch. Across all languages, annotation follows SUD conventions: auxiliaries are treated as syntactic heads, noun class information is encoded as UFeats, serial verb constructions are annotated with compound:svc, and underspecified relations are marked with udep when necessary.

p04-01.png

Figure 1: Example annotation of a Wolof sentence in AfriSUD ("The people must demand that Karaa be called in before the team goes under."), each token shows the word form, lemma in italics, morpheme gloss in red, and POS tags in a coloured box. The arcs indicate dependency heads and relation labels.

## 3.2 Quality Control

Each language was annotated by three native-speakers: a coordinator and two annotators. All annotators completed training sessions on dependency grammar, the SUD framework, language-specific guidelines, and a pilot annotation exercise of ten sentences per language. Since dependency annotation requires interdependent decisions about tokenization, heads, and relation labels, standard Inter-Annotator Agreement metrics such as Fleiss's Kappa could not be straightforwardly computed or interpreted. Following prior African-language annotation work (Dione et al., 2023) we adopt a consensus-based adjudication procedure to resolve disagreements. Nonetheless, in Table 2 we report inter-annotator agreement for Efik, Runyankore, Kinyarwanda, and Yorùbá for which a sufficiently large set of sentences was independently annotated by both annotators. Overlap was too limited for reliable estimates in the remaining languages. As shown in Table 2, agreement is high across the four languages, with κ<sub>UPOS</sub> ranging from 0.88 in Kinyarwanda to 0.96 in Runyankore, consistent with the verb-morphology ambiguity discussed in §3.3.2. LAS is consistently lower than UAS, consistent with the gap between head attachment and relation labeling observed in model predictions (§5,§6) and suggesting that relation labeling is more challenging than identifying the correct head.

p04-02.png

Table 2: Inter-annotator agreement for languages with sufficient annotation overlap. Sents and Tok. denote the number of sentences and tokens independently annotated by both annotators. UPOS is raw agreement, κ<sub>U</sub> Cohen's kappa for UPOS, UAS/LAS attachment agreement, and κ<sub>d</sub> Cohen's kappa for dependency labels.

The language coordinators supervised the annotation and held regular discussions with the annotators to resolve ambiguous cases and disagreements so as to ensure consistency with the SUD guidelines across languages. After adjudication, each sentence received a single final annotation agreed upon by the language team. We then applied automatic validation checks to detect malformed dependency structures, including missing part-of-speech or Dependency relation values, absent or multiple roots, root-label/head mismatches, and cycles in the dependency graph. Annotators and coordinators were compensated for their work.

## 3.3 Annotation Challenges

This section analyzes the annotation challenges encountered when applying the SUD formalism to our African languages. The analysis is structured around three major issues: (i) clitics and morphological binding, (ii) ambiguity resolution, (iii) language-specific challenges and SUD relations.

## 3.3.1 Clitics and morphological binding

A central difficulty arises from the rich morphological structure where grammatical information is encoded in affixes or clitic-like elements that are tightly bound to lexical stems. Agglutination is repeatedly identified as a critical issue in most of the languages. Two distinct methodologies emerged from the data: morphological decomposition (considering roots and the attached morphemes separately) vs. single-token preservation. The Efik, Yorùbá, and Kinyarwanda teams opted to segment orthographic words into syntactic components. Efik, for instance, is an agglutinating language, reflecting a one-to-one correspondence of morpheme to meaning, with these morphemes often arranged in a specific linear order. For example, the verb emetem ("You had cooked it") is decomposed into the second-person pronoun e-, the past tense marker me-, and the verb root tem. Likewise, in Yoruba, fused prepositional constructions such as 'sílé' and 'níta' were restored to their base forms 'sí ilé' (in house) and 'ní ìta' (in outside).

Conversely, IsiXhosa, Swahili, and Hausa maintained lexical integrity. In IsiXhosa, complex verbs containing subject markers (ndi-, u-) and tense markers (ya-) are treated as single tokens. The Hausa team treated derived nouns, such as ma'aurata,"married couple" (from aure, "marry"), as a single unit rather than splitting off the nominalizing prefix ma-. This decision aligns with the surface-oriented approach of SUD. In practice, morphological information is encoded through features rather than syntactic dependencies, thereby preserving structural consistency while avoiding over-segmentation.

## 3.3.2 Syntactic and Lexical Ambiguities

Ambiguity is a pervasive issue across the dataset on multiple levels, including lexical, morphological, and syntactic ambiguity. The dominant strategy for ambiguity resolution relied heavily on context-driven analysis and established team-level annotation conventions. Annotators consistently favor interpretations that are semantically plausible and structurally coherent.

For instance, in Yorùbá, the morpheme ní is multifunctional (copula, main verb, or conjunction). If ní follows a subject, it is annotated as a verb; if it heads a subordinate clause, it is treated as a subordinating conjunction. In Kinyarwanda, ambiguity is especially prominent in verb morphology, where a single form may encode multiple grammatical functions. Words like gukora can be a verb ("to do") or a noun ("the act of doing"), requiring the examination of surrounding tense markers to determine the correct part of speech. In Efik, ambiguity arises in complex sentence structures involving modifier clauses, cleft sentences, and multiple embedded subjects and objects. Having recognized the relevant patterns, annotation often required identifying the presence of similar features in each successive sentence and annotating accordingly. The annotators here relied on shared guidelines to ensure consistency and a uniform annotation pattern across the corpus.

## 3.3.3 Language-Specific Challenges and SUD Relations

Beyond shared challenges, each language presents unique difficulties that impact the annotation process. In addition, several SUD relations prove difficult to apply consistently across languages, particularly in contexts involving complex syntax or rich morphology.

Some of the problems can be described as follows. Head (or root) selection in a language like Yorùbá is not always easy as the language employs multiple auxiliaries (e.g., aspectual markers ti and ǹ, or future markers yóò). The convention among the annotators was to establish a hierarchy for the auxiliaries and to select the one that precedes the others as the rightful head. In an isolating language like Yorùbá where pluralization is not derived through inflection, the marker àwọn is added before a noun to mark plural. Annotating this syntactic relationship in SUD was not straightforward. Annotators decided to use the relationship "compound:prt" which seems to be closely related to the syntactic relationship found between nouns and the plural marker. Furthermore, problems arose with the underspecified udep relation, which covers both comp and mod in cases where a dependent cannot be clearly classified as an argument or a modifier, or be specified as comp or mod. Some languages show copula constructions without an overt copula verb like English "to be". For instance, in IsiXhosa, the absence of copula constructions led to the treatment of the predicate as the head and the marker as a copula.

In summary, while the SUD framework provides a useful baseline for cross-linguistic annotation, its application to morphologically rich and under-resourced African languages requires careful adaptation. Common challenges include the treatment of bound morphemes, pervasive ambiguity, and structural mismatches between linguistic phenomena and formal annotation schemes. Addressing these challenges requires a combination of theoretical flexibility, empirical observation, and collaborative annotation practices. Annotators must adopt a combination of normalization procedures and language-specific adaptations of SUD guidelines. Iterative annotation and validation cycles were frequently used to refine decisions. In some cases, annotators explicitly acknowledged the need to deviate slightly from standard guidelines to better reflect the linguistic reality of the language.

## 4 Experiments Setup

## 4.1 Baseline Models

Stanza We use Stanza (Qi et al., 2020), a neural dependency parsing pipeline, as a strong non-transformer baseline. We initialize the parser with pretrained fastText embeddings (Grave et al., 2018) when available. For Runyankore (nyn) and Efik(efi), which are not covered by the pretrained embeddings, we train new embeddings from publicly available corpora using SALT (Akera et al., 2022) for nyn and MT560 (Gowda et al., 2021) together with SIB-200 Ibom (Kalejaiye et al., 2025) for efi.

Multilingual encoders For the transformer baselines, we fine-tune an end-to-end biaffine dependency parser (Dozat and Manning, 2016) with pretrained encoders: (1) general multilingual models mBERT (Devlin et al., 2019) and XLM-RoBERTa Large (Conneau et al., 2020) and (2) Africa-centric models AfriBERTa-large (Ogueji et al., 2021), AfroXLMR-large (Alabi et al., 2022), and AfroXLMR-large-76L (Adelani et al., 2024). In the experiments, each treebank is split into 70/10/20 for train/dev/test partitions. We report unlabeled attachment score (UAS) and labeled attachment score (LAS), which measure correct head assignment and correct head-plus-label prediction, respectively. All transformer-based models are fine-tuned with HuggingFace Transformers (Wolf et al., 2020), using a maximum sequence length of 512, batch size 16, gradient accumulation 2, learning rate 5 × 10<sup>−5</sup>, and 50 epochs on a single A100 NVIDIA GPU.

## 4.2 LLM Prompting

We evaluate widely used LLMs: Gemini-3.1-Pro (Gemini Team, Google DeepMind, 2026), GPT-5.2, GPT-4o (Hurst et al., 2024), and Gemma-3-12B-IT/27B-IT (Team et al., 2025). All models are evaluated with deterministic decoding by setting the temperature to τ = 0. For open-weight models, we use greedy decoding and set the maximum number of generated tokens to 2,048. In our experiments, the task is formulated as structured generation: given the raw sentence text and pre-segmented tokens (id and surface form), the model predicts each token's lemma, UPOS tag, syntactic head, and dependency relation. A single prompt template is used across all models and languages to ensure fair comparison. The complete prompt and output schema are provided in Figure 7. We perform zero-shot and few-shot prompting with K ∈ {0, 1, 5} demonstrations. Few-shot examples are sampled from a held-out pool comprising 10% of each language's data, which is reserved exclusively for demonstrations and excluded from evaluation. For both 1-shot and 5-shot settings, we use five different demonstration sets sampled with seeds 13–17 and report the mean and standard deviation across runs.

In addition, we performed supervised fine-tuning using gemma-3-12B for 5 epochs using a learning rate of 1 × 10<sup>−5</sup>. The SFT dataset was obtained by aggregating training samples from all nine AfriSUD languages. Each example is formatted as a prompt–completion pair, mapping a raw sentence to its gold CoNLL-U/SUD annotation. We use a fixed random seed (42) to assign an instruction template to each training sentence. All instruction templates used are provided in Appendix 12.

## 4.3 Cross-lingual Transfer

Cross-lingual transfer depends on several factors, including model choice, transfer strategy, and selection of an appropriate source language. Previous work on cross-lingual dependency parsing shows that in the zero-shot setting, the choice of the source language is important, especially when the source and target languages are typologically distant (Tran and Bisazza, 2019; Agić, 2017). Although English is commonly used as the transfer source due to resource availability, evidence from cross-lingual syntactic transfer indicates that better transfer can often be obtained from sources that are structurally closer to the target language (Duong et al., 2015). In addition, studies in cross-lingual syntax indicate that transfer performance depends in part on the relationship between source and target languages, including their typological similarity and broader structural proximity (Litschko et al., 2020; Fisch et al., 2019).

We consider seven source languages for cross-lingual syntactic transfer: English (eng), French (fra), Afrikaans (afr), Arabic (ara), Romanian (ron), Naija (pcm), and Wolof (wol). These source languages were selected based on supervised SUD treebank availability and typological diversity, including variation in word order and the relative order of syntactic heads and their dependents, which are known to affect cross-lingual dependency parsing (Scholivet et al., 2019; Liu et al., 2020). For Wolof and Naija, we further evaluate augmented variants, denoted +wtb and +nsc, respectively. In these settings, the source-language training data are supplemented with pre-existing SUD treebanks from the SUD release:  and . Romanian is included in light of previous work showing that the choice of source language can substantially affect cross-lingual transfer performance in dependency parsing (Agić, 2017; Dione et al., 2023).

## 5 Results

## 5.1 Baseline results

Table 3 shows that transformer-based encoders improve part-of-speech tagging, with AfroXLMR-large-76L achieving the best macro-average accuracy of 90.6 compared to 88.4 for Stanza. However, for dependency parsing, Stanza remains a competitive baseline with the highest average UAS score of 84.4 and the highest average LAS of 77.5. Among encoder-based models, Africa-centric models outperform general multilingual encoders overall with AfroXLMR-large-76L reaching 83.1 UAS and 73.9 LAS while also achieving the top LAS scores for several languages, including Hausa and Yorùbá.

Across all models, LAS is consistently lower than UAS, indicating that relation labeling remains more difficult than identifying dependency heads. Overall, Africa-centric encoders provide the best transformer-based results, particularly for part-of-speech tagging, but Stanza still achieves the best average dependency parsing performance, including the highest LAS, possibly reflecting the stability of parser-specific architectures for relation labeling in low-resource settings.

## 5.2 LLMs Prompting results

Table 4 reports the average scores for UPOS, UAS, and LAS in the nine languages. In-context demonstrations consistently improve performance across all models and metrics, with the largest gains observed for LAS. The gains are particularly clear for models with lower zero-shot LAS, i.e., GPT-5.2 improves from 16.5 to 52.5 LAS, while Gemma-3-12B rises from 2.9 to 33.9. The gains extend beyond LAS, additional demonstrations also improve UAS and UPOS accuracy across models. The results show a performance gap between closed and open models. Under 5-shot setting, Gemini-3.1-Pro performs best overall, reaching 86.7 UPOS, 73.0 UAS, and 59.2 LAS followed by GPT-5.2, while GPT-4o and the open-weight Gemma models perform lower particularly on LAS. Across models, the consistent UAS–LAS gap indicates that models identify syntactic heads more reliably than they assign SUD relation labels.

A similar trend is observed in the language-level breakdown, Gemini-3.1-Pro achieves the best 5-shot performance across all languages, with Wolof, Nyankore, Swahili, and Yoruba among the best-performing languages while Efik and Xhosa remain the most challenging. Overall, part-of-speech tagging achieves higher scores than dependency parsing, while SUD relation labeling remains more challenging. Detailed results per-language are provided in the Appendix Table 10.

Few-shot prompting vs. supervised fine-tuning (SFT) for dependency parsing: Although LLMs generally improve with additional shots, a large gap remains between few-shot prompting and SFT. Compared with a 5-shot Gemma-3-12B, SFT improves performance by +14.3 UPOS, +18.7 UAS, +24.1 LAS. Despite being based on a much smaller model, SFT Gemma-3-12B reduces the gap to 5-shot Gemini-3.1-Pro, with a remaining difference of 1.2 LAS points. We report the complete results per-language in Table 10 of the Appendix.

## 5.3 Cross-lingual Transfer results

Figure 2 summarizes the 0-shot transfer with AfroXLMR-large-76L across source–target pairs. pcm+nsc performs best overall, while ron is the best among non-African sources. Among targets, swa is consistently easier, while xho and efi remain more difficult. Results for all-shot settings are included in Appendix D. Figure 4, breaks the results down by relation, and Appendix D.1 shows relation confusions and typological effects in Figure 6 and Table 9 respectively.

p08-01.png

Table 3: UPOS tagging and dependency parsing performance on AfriSUD. Scores are averaged over five runs; Avg reports the macro-average across languages with mean per-language standard deviation. Bold indicates the best result for each language and metric.

p08-02.png

Figure 2: Zero-shot cross-lingual transfer performance of AfroXLMR-large-76L on AfriSUD. Rows denote the source language used for transfer and columns denote the target language.

p08-03.png

Figure 3: Error breakdown for Gemini-3.1 Pro (0-shot) on four SUD-distinctive relations. Bars separate fully correct predictions, label-only errors, and head-plus-label errors.

## 6 Analysis

Where Do Models Fail? Although Gemini-3.1 Pro achieves the best overall prompting scores, the aggregate metrics do not show which constructions remain difficult. To better characterize these errors, we aggregated its 0-shot predictions across all nine African languages in AfriSUD and analyze four SUD-distinctive relations: serial-verb constructions (comp:svc), possessive constructions (comp:poss), underspecified dependencies (udep), and Tense-Aspect-Mood (TAM) auxiliaries (comp:aux). These four relations are also the most unevenly distributed across the collection (Table 7): comp:poss reaches 63.0 arcs per 1K tokens in Kinyarwanda and below 4 elsewhere, and comp:svc is concentrated in Kinyarwanda, Runyankore, and Efik, so a model is unlikely to recover them through cross-lingual generalization. Figure 3 reveals a clear head–label mismatch; Gemini obtains 0% LAS for comp:svc and comp:poss, but predicts the correct head (UAS) in 46% and 65% of cases respectively. For udep, LAS scores remains low despite the 49% UAS of the head. The model does not produce comp:svc or comp:poss in these cases, but instead assigns broader labels such as mod and comp:obj. mod accounts for 45% of comp:svc errors and 14% of comp:poss errors, while comp:obj accounts for 23% and 42%, respectively. On the other hand, comp:aux errors are more structural, head accuracy drops to 39%, and multi-token TAM chains are often flattened. For example, Naija auxiliary chains such as don . . . dey . . . fit . . . go are predicted as flat comp:obj attachments rather than cascading comp:aux dependencies. Yoruba constructions involving the focus marker ni show a similar pattern: the model promotes the main verb to root rather than attaching it to ni as comp:aux. These errors indicate difficulty with TAM constructions beyond SUD label selection alone. Few-shot prompting reduces some labeling errors: comp:poss LAS rises from 0% to 6.8% with one example and 7.5% with five, while udep improves from 4.0% to 11.3% and 18.2%. However, structurally complex relations such as comp:aux remain more challenging.

p09-01.png

Table 4: Average POS accuracy, UAS, and LAS across AfriSUD languages. Scores are percentages averaged over five runs, the best result for each metric is shown in bold.

A similar gap appears in cross-lingual transfer. The UAS–LAS gap observed with LLM prompting, also appears in supervised cross-lingual transfer Figure 4. Relations such as root, subj, and comp:obj show comparable UAS and LAS, whereas several SUD-specific relations exhibit a much larger gap. For example, comp:poss and compound:prt exceed 70% UAS but score 0% LAS, with similar behavior for comp:svc and compound. This suggests that the main difficulty is to transfer relation labels rather than identify heads.

p09-02.png

Figure 4: AfroXLMR-large-76L UAS versus LAS accuracy for each SUD relation across 0-shot cross-lingual source→target pairs. Point size indicates the number of gold tokens, relations far below the diagonal show a large UAS - LAS gap, indicating that the correct attachment is often identified but the dependency relation is mislabeled.

## 7 Conclusion

We introduced AfriSUD, a coordinated SUD resource for nine African languages, and provide baseline parsers using Stanza and fine-tuned multilingual Pretrained Language Models. The results show that supervised parsers remain strong: Stanza achieves the best overall LAS, while Africa-centric PLMs such as AfroXLMR are competitive with general multilingual encoders. LLMs improve with in-context examples, but their performance remains lower than supervised parsers, especially on LAS. The persistent UAS–LAS gap shows that LLMs recover syntactic heads more reliably than SUD relation labels. Overall, AfriSUD provides a foundation for more linguistically grounded evaluation and syntactic modeling of African languages. Future work should increase annotation coverage, broaden the set of languages, constructions, and models evaluated, and extend independent double annotation across all AfriSUD languages.

## Limitations

Our work illustrates some of the significant challenges of the annotation task, and the data cover a limited number of examples for some dependency relations. Annotation guidelines need to be refined, especially in light of some underspecified relations. Our LLM experiments are restricted to selected models and prompting settings; closed models may change over time, making the exact reproducibility difficult. Finally, the error analysis focuses on selected SUD-particular relations and the best-performing prompting model.

## Ethics Statement or Broader Impact

Our work is intended to support syntactic NLP research for African languages through the new AfriSUD treebanks. Most of the data come from publicly available sources except the Efik data which comes from a closed source and is therefore excluded from the public release. We do not anticipate significant privacy risks, since the released materials are based on public texts. The evaluated LLMs are used only for research purposes, and the resources we release are intended to support reproducible and inclusive NLP research.

## Use of AI Assistants

We used Claude Code (Anthropic) for debugging and developing parts of the experimental codebase. All scientific claims, experimental design, results, and conclusions were produced and verified by the authors.

## Acknowledgments

This work was supported by the Princeton Language and Intelligence (PLI) Seed Grant Program. The authors thank the Princeton Center for Digital Humanities for its support in preparing the grant application, and the Princeton Laboratory for Artificial Intelligence for providing compute resources. We also thank the Masakhane Research Foundation for handling payments to annotators based in different parts of the world. We are grateful to Joakim Nivre and Dan Zeman for leading the initial workshop-style session on dependency relations, which helped launch the annotation training process and to Khensa Amani Daoudi for her extensive support in resolving issues with the annotation tool. Happy Buzaaba is supported by the Program in African Studies and the Africa World Initiative at Princeton. David Adelani acknowledges the support of Natural Sciences and Engineering Research Council (NSERC) of Canada, IVADO and the Canada First Research Excellence Fund, and in part by the AI2050 program at Schmidt Sciences.

## Notes

1 https://huggingface.co/datasets/Lugha-Models/AfriSUD

2 https://arborator.grew.fr

3 Each annotator was paid US$750.

4 It should be noted that SUD is based on distributional criteria and treats function words as heads, unlike UD. For instance, adpositions (ADP) are heads of adpositional phrases, auxiliaries (AUX) are heads of complex verbal forms, and subordinating conjunctions (SCONJ) are heads of subordinated clauses.

5 https://developers.openai.com/api/docs/models/gpt-5.2

6 https://surfacesyntacticud.org/data/

p14-01.png

Table 5: AfriSUD release status. License, and public release status for each treebank, see Table 1 for corpus source. Efik is excluded from the public release due to closed-source restrictions.

## References

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, and 42 others. 2021a. MasakhaNER: Named entity recognition for African languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022a. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

David Ifeoluwa Adelani, Hannah Liu, Xiaoyu Shen, Nikita Vassilyev, Jesujoba O. Alabi, Yanke Mao, Haonan Gao, and En-Shiun Annie Lee. 2024. SIB-200: A simple, inclusive, and big evaluation dataset for topic classification in 200+ languages and dialects. In Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers), pages 226–245, St. Julian's, Malta. Association for Computational Linguistics.

David Ifeoluwa Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba O. Alabi, Shamsuddeen H. Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, and 26 others. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Ijeoma Chukwuneke, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, and 8 others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732–2757, Albuquerque, New Mexico. Association for Computational Linguistics.

David Ifeoluwa Adelani, Dana Ruiter, Jesujoba O. Alabi, Damilola Adebonojo, Adesina Ayeni, Mofe Adeyemi, Ayodele Esther Awokoya, and Cristina España-Bonet. 2021b. The effect of domain and diacritics in Yoruba–English neural machine translation. In Proceedings of Machine Translation Summit XVIII: Research Track, pages 61–75, Virtual. Association for Machine Translation in the Americas.

Željko Agić. 2017. Cross-lingual parser selection for low-resource languages. In Proceedings of the NoDaLiDa 2017 Workshop on Universal Dependencies (UDW 2017), pages 1–10, Gothenburg, Sweden. Association for Computational Linguistics.

Benjamin Akera, Jonathan Mukiibi, Lydia Sanyu Naggayi, Claire Babirye, Isaac Owomugisha, Solomon Nsumba, Joyce Nakatumba-Nabende, Engineer Bainomugisha, Ernest Mwebaze, and John Quinn. 2022. Machine translation for african languages: Community creation of datasets and models in uganda. In 3rd Workshop on African Natural Language Processing.

Jesujoba O. Alabi, David Ifeoluwa Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pretrained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics, pages 4336–4349, Gyeongju, Republic of Korea. International Committee on Computational Linguistics.

Jesujoba Oluwadara Alabi, Michael A. Hedderich, David Ifeoluwa Adelani, and Dietrich Klakow. 2025. Charting the landscape of African NLP: Mapping progress and shaping the road ahead. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 27807–27841, Suzhou, China. Association for Computational Linguistics.

Ekaterina Aplonova and Francis M. Tyers. 2017. Towards a dependency-annotated treebank for Bambara.

In Proceedings of the 16th International Workshop on Treebanks and Linguistic Theories, pages 138–145, Prague, Czech Republic.

Cheikh Anta Babou and Michele Loporcaro. 2016. Noun classes and grammatical gender in wolof. Journal of African Languages and Linguistics, 37(1):1–57.

Happy Buzaaba, Alexander Wettig, David Ifeoluwa Adelani, and Christiane Fellbaum. 2025. Lugha-llama: Adapting large language models for african languages. ArXiv, abs/2504.06536.

Bernard Caron, Marine Courtin, Kim Gerdes, and Sylvain Kahane. 2019. A surface-syntactic ud treebank for naija. In Proceedings of the 18th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest 2019), pages 13–24.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Cheikh M Bamba Dione. 2019. Developing universal dependencies for wolof. In Proceedings of the Third Workshop on Universal Dependencies (UDW, SyntaxFest 2019), pages 12–23.

Cheikh M. Bamba Dione, David Ifeoluwa Adelani, Peter Nabende, Jesujoba Alabi, Thapelo Sindane, Happy Buzaaba, Shamsuddeen Hassan Muhammad, Chris Chinenye Emezue, Perez Ogayo, Anuoluwapo Aremu, Catherine Gitau, Derguene Mbaye, Jonathan Mukiibi, Blessing Sibanda, Bonaventure F. P. Dossou, Andiswa Bukula, Rooweither Mabuya, Allahsera Auguste Tapo, Edwin Munkoh-Buabeng, and 25 others. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 10883–10900, Toronto, Canada. Association for Computational Linguistics.

Timothy Dozat and Christopher D. Manning. 2016. Deep biaffine attention for neural dependency parsing. ArXiv, abs/1611.01734.

Sufeng Duan, Hai Zhao, and Dongdong Zhang. 2023. Syntax-aware data augmentation for neural machine translation. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 31:2988–2999.

Long Duong, Trevor Cohn, Steven Bird, and Paul Cook. 2015. Cross-lingual transfer for unsupervised dependency parsing without parallel data. In Proceedings of the Nineteenth Conference on Computational Natural Language Learning, pages 113–122, Beijing, China. Association for Computational Linguistics.

Hao Fei, Meishan Zhang, Min Zhang, and Tat-Seng Chua. 2023. Constructing code-mixed Universal Dependency forest for unbiased cross-lingual relation extraction. In Findings of the Association for Computational Linguistics: ACL 2023, pages 9395–9408, Toronto, Canada. Association for Computational Linguistics.

Adam Fisch, Jiang Guo, and Regina Barzilay. 2019. Working hard or hardly working: Challenges of integrating typology into neural dependency parsers. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 5714–5720, Hong Kong, China. Association for Computational Linguistics.

Gemini Team, Google DeepMind. 2026. Gemini 3.1 pro: Technical report and model card. Technical report, Google DeepMind. Accessed: 2026-05-16.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2018. SUD or surface-syntactic Universal Dependencies: An annotation scheme near-isomorphic to UD. In Proceedings of the Second Workshop on Universal Dependencies (UDW 2018), pages 66–74, Brussels, Belgium. Association for Computational Linguistics.

Kim Gerdes, Bruno Guillaume, Sylvain Kahane, and Guy Perrier. 2021. Starting a new treebank? go sud! In Proceedings of the sixth international conference on dependency linguistics (depling, syntaxfest 2021), pages 35–46.

Thamme Gowda, Zhao Zhang, Chris Mattmann, and Jonathan May. 2021. Many-to-English machine translation tools, data, and pretrained models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing: System Demonstrations, pages 306–316, Online. Association for Computational Linguistics.

Edouard Grave, Piotr Bojanowski, Prakhar Gupta, Armand Joulin, and Tomas Mikolov. 2018. Learning word vectors for 157 languages. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gaël Guibon, Marine Courtin, Kim Gerdes, and Bruno Guillaume. 2020. When collaborative treebank curation meets graph grammars. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5291–5300, Marseille, France. European Language Resources Association.

Kirian Guiller. 2020. Analyse syntaxique automatique du pidgin-créole du nigeria à l'aide d'un transformer (BERT) : Méthodes et résultats. Master's thesis, Sorbonne Nouvelle.

OpenAI Aaron Hurst, Adam Lerer, Adam P. Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, Aleksander Mkadry, Alex Baker-Whitcomb, Alex Beutel, Alex Borzunov, Alex Carney, Alex Chow, Alexander Kirillov, Alex Nichol, Alex Paino, and 397 others. 2024. GPT-4o System Card.

Olájídé Ishola and Daniel Zeman. 2020. Yorùbá dependency treebank (YTB). In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 5178–5186, Marseille, France. European Language Resources Association.

Devvrat Joshi and Islem Rekik. 2025. Dependency parsing-based syntactic enhancement of relation extraction in scientific texts. In Findings of the Association for Computational Linguistics: EMNLP 2025, pages 24888–24897, Suzhou, China. Association for Computational Linguistics.

Sylvain Kahane, Martine Vanhove, Rayan Ziane, and Bruno Guillaume. 2021. A morph-based and a word-based treebank for beja. In Proceedings of the 20th International Workshop on Treebanks and Linguistic Theories (TLT, SyntaxFest), pages 48–60.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom NLP: A step toward inclusive natural language processing for Nigeria's minority languages. In Proceedings of the 14th International Joint Conference on Natural Language Processing and the 4th Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics, pages 372–382, Mumbai, India. The Asian Federation of Natural Language Processing and The Association for Computational Linguistics.

Francis Katamba and 1 others. 2003. Bantu nominal morphology. The bantu languages, 103:120.

Lei Li, Kai Fan, Ling Yang, Hongjian Li, and Chun Yuan. 2023. Neural machine translation with dynamic graph convolutional decoder. ArXiv, abs/2305.17698.

Robert Litschko, Ivan Vulić, Željko Agić, and Goran Glavaš. 2020. Towards instance-level parser selection for cross-lingual transfer of dependency parsers. In Proceedings of the 28th International Conference on Computational Linguistics, pages 3886–3898, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Lu Liu, Yi Zhou, Jianhan Xu, Xiaoqing Zheng, Kai-Wei Chang, and Xuanjing Huang. 2020. Cross-lingual dependency parsing by POS-guided word reordering. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2938–2948, Online. Association for Computational Linguistics.

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Yoav Goldberg, Jan Hajič, Christopher D. Manning, Ryan McDonald, Slav Petrov, Sampo Pyysalo, Natalia Silveira, Reut Tsarfaty, and Daniel Zeman. 2016. Universal Dependencies v1: A multilingual treebank collection. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 1659–1666, Portorož, Slovenia. European Language Resources Association (ELRA).

Joakim Nivre, Marie-Catherine de Marneffe, Filip Ginter, Jan Hajič, Christopher D. Manning, Sampo Pyysalo, Sebastian Schuster, Francis Tyers, and Daniel Zeman. 2020. Universal Dependencies v2: An evergrowing multilingual treebank collection. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4034–4043, Marseille, France. European Language Resources Association.

Derek Nurse and Gérard Philippson. 2003. Towards a historical classification of the bantu languages. The Bantu Languages, pages 164–181.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? no problem! exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning, pages 116–126, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Slav Petrov, Dipanjan Das, and Ryan McDonald. 2012. A universal part-of-speech tagset. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2089–2096, Istanbul, Turkey. European Language Resources Association (ELRA).

Peng Qi, Yuhao Zhang, Yuhui Zhang, Jason Bolton, and Christopher D. Manning. 2020. Stanza: A python natural language processing toolkit for many human languages. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 101–108, Online. Association for Computational Linguistics.

Paulette Roulon-Doko, Sylvain Kahane, and Bruno Guillaume. 2025. A morpheme-based treebank for gbaya, an ubanguian language of central africa. In Proceedings of the Eighth International Conference on Dependency Linguistics (Depling, SyntaxFest), pages 93–102.

Manon Scholivet, Franck Dary, Alexis Nasr, Benoit Favre, and Carlos Ramisch. 2019. Typological features for multilingual delexicalised dependency parsing. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3919–3930, Minneapolis, Minnesota. Association for Computational Linguistics.

Binyam Ephrem Seyoum, Yusuke Miyao, and Baye Yimam Mekonnen. 2018. Universal Dependencies for Amharic. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Gemma Team, Aishwarya Kamath, Johan Ferret, Shreya Pathak, Nino Vieillard, Ramona Merhej, Sarah Perrin, Tatiana Matejovicova, Alexandre Ramé, Morgane Rivière, Louis Rouillard, Thomas Mesnard, Geoffrey Cideron, Jean bastien Grill, Sabela Ramos, Edouard Yvinec, Michelle Casbon, Etienne Pot, Ivo Penchev, and 197 others. 2025. Gemma 3 technical report. Preprint, arXiv:2503.19786.

Ke Tran and Arianna Bisazza. 2019. Zero-shot dependency parsing with pre-trained multilingual sentence representations. In Proceedings of the 2nd Workshop on Deep Learning Approaches for Low-Resource NLP (DeepLo 2019), pages 281–288, Hong Kong, China. Association for Computational Linguistics.

Kira Tulchynska, Sylvanus Job, and Alena Witzlack-Makarevich. 2025. Universal Dependencies treebank for Khoekhoe (KDT). In Proceedings of the Eighth Workshop on Universal Dependencies (UDW, SyntaxFest 2025), pages 119–128, Ljubljana, Slovenia. Association for Computational Linguistics.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, Morgan Funtowicz, Joe Davison, Sam Shleifer, Patrick von Platen, Clara Ma, Yacine Jernite, Julien Plu, Canwen Xu, Teven Le Scao, Sylvain Gugger, and 3 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38–45, Online. Association for Computational Linguistics.

Hao Yu, Jesujoba Oluwadara Alabi, Andiswa Bukula, Jian Yun Zhuang, En-Shiun Annie Lee, Tadesse Kebede Guge, Israel Abebe Azime, Happy Buzaaba, Blessing Kudzaishe Sibanda, Godson Koffi Kalipe, Jonathan Mukiibi, Salomon Kabongo Kabenamualu, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, and 2 others. 2025. INJONGO: A multicultural intent detection and slot-filling dataset for 16 African languages. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9429–9452, Vienna, Austria. Association for Computational Linguistics.

Hao Yu, Tianyi Xu, Michael A. Hedderich, Wassim Hamidouche, Syed Waqas Zamir, and David Ifeoluwa Adelani. 2026. AfriqueLLM: How data mixing and model architecture impact continued pre-training for African languages. In Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5909–5928, San Diego, California, United States. Association for Computational Linguistics.

## 8 Appendix

## A AfriSUD Treebank Release and Licensing Information

Table 5 summarizes the release and licensing information for the AfriSUD treebanks. All treebanks except Efik are publicly available with annotation guidelines and benchmark code. Efik is included in our experiments but cannot be redistributed due to restrictions on its source data. Researchers may contact the authors regarding non-commercial research access.

## B An example CoNLL-U SUD annotation

Table 6 shows the CoNLL-U format of the annotated Wolof sentence. The token counts in Table1 include only regular CoNLL-U syntactic tokens, i.e., lines with integer IDs in Appendix Table6. Multiword-token lines, empty nodes, comments, and blank lines are excluded. Thus, counts reflect the decomposed tokens used for dependency annotation rather than undecomposed surface forms.

## C Dependency Structure and Relation Distributions

Several sources of variation not captured by corpus size are highlighted in Table 7, IsiXhosa has 69 relation labels over 7.9K tokens, compared with 29 over 19.4K tokens in Wolof and 51 over 33.3K tokens in Kinyarwanda. More importantly, 46 IsiXhosa labels and 38 Naija labels occur at most ten times, whereas only 9 Wolof labels fall into this range. This long tail of infrequent labels may make relation prediction more difficult, particularly for IsiXhosa and Efik, which show the lowest LAS across the models in Table 3.

The proportion of non-projective arcs ranges from 0.01% in Hausa to 3.63% in IsiXhosa. IsiXhosa also has the greatest mean dependency length (3.36 tokens) and the highest proportion of long arcs, with 16.0% spanning at least seven tokens. In contrast, Kinyarwanda has the deepest trees (12.9), but relatively short dependencies (2.11 tokens) and almost no non-projectivity. These differences show that tree depth and dependency length capture distinct aspects of structural complexity.

Following the structural differences above, selected SUD relations also show strong language-specific patterns. Serial verb relations occur at 64.6 arcs per 1,000 tokens in Kinyarwanda but only 0.2 in Wolof. Likewise, comp:poss occurs at 63.0 in Kinyarwanda and below 4.0 elsewhere, while comp:cleft reaches 108.9 in IsiXhosa and remains below 3.5 in the other treebanks, consistent with the copula less constructions discussed in §3.3.3. Some variation also reflects annotation conventions. In Swahili, for example, udep occurs at 186.9 per 1,000 tokens, whereas it does not occur in Yorùbá, and determination is represented with mod and udep rather than det. A transferred parser may therefore recover the correct heads in Swahili while still receiving lower LAS because its relation labels do not match the target annotation scheme.

## D Cross-lingual transfer across all source–target pairs

Table 8 extends the 0-shot results in Figure 2 with 1- and 5-shot transfer for AfroXLMR-large-76L across all source–target pairs. pcm+nsc achieves the highest average UAS at all shot levels (63.3/65.4/70.8 UAS at 0/1/5-shot), while few-shot examples improve typologically distant pairs for example LAS increases from 26.8 at 0-shot to 60.4 at 5-shot for wol→nyn pair. swa remains the easiest target language and efi the hardest across all settings. Figure 5 shows the corresponding average UAS and LAS per source language across shot settings.

p15-01.png

Table 6: CoNLL-U/SUD annotation for the Wolof sentence "Askan wi dañoo war a sàkku ñu woo Karaa bala ñoo diig". ('The people must demand that Karaa be called in before the team goes under.') UPOS tag colours are consistent with the dependency tree visualizations throughout the paper.

## D.1 Relation Confusions and Typological Effects

Cross-lingual labeling errors are concentrated in a small set of relations rather than being uniformly distributed. As shown in Figure 6, comp:aux and comp:svc are frequently predicted as comp:obj (29% and 53%, respectively), while compound is often confused with mod (32%).

Table 9 shows that African-language sources help some relations but not others. They improve comp:aux (+9.7) and comp:obj (+5.5), but substantially reduce accuracy on udep (−20.6), whose frequency is more closely tied to target-language annotation conventions.

## E POS, UAS, and LAS score for LLMS across all languages

Table 10 reports the complete breakdown per-language. Gemini-3.1-Pro performs better at every shot level and in nearly every language. Despite its far smaller size, the fine-tuned Gemma-3-12B achieves the best UAS and LAS in four of the nine languages (efi, hau, kin, xho).

## F POS Tags and Dependency relations

Table 11 shows the part-of-speech tags and dependency relations used in the annotation.

## G LLM evaluation protocol

We formulate Surface-Syntactic Universal Dependencies (SUD) annotation as a constrained JSON generation task. Given a target-language sentence and its gold token list (token id and surface form only), the model outputs a single JSON object containing LEMMA, UPOS, HEAD, and DEPREL for each token. No English translation or interlinear gloss is provided. Figure 7 shows the exact prompts used for LLM parsing.

p16-01.png

Table 7: Structural profile of the AfriSUD treebanks. The upper panel summarizes relation inventories and dependency structure statistics, the lower panel reports selected SUD relation frequencies measured as dependency arcs per 1,000 tokens. |R|: distinct dependency labels, R<sub>≤10</sub>: labels occurring at most 10 times, Dep: mean tree depth, MDL: mean dependency length, % ≥ 7: percentage of arcs spanning at least seven tokens, %NP<sub>arcs</sub> and %NP<sub>trees</sub>: non-projective arcs and trees. Column headers in the lower panel abbreviate the corresponding SUD relation labels: aux (comp:aux), poss (comp:poss), cleft (comp:cleft), udep, det, and pred (comp:pred). The svc column combines comp:svc and compound:svc, reflecting differences in annotation choices across language teams

p17-01.png

Table 8: UAS and LAS for cross-lingual transfer across all source–target pairs using the base model. Scores are percentages. Avg reports the macro-average across languages with mean per-language standard deviation. Bold indicates the best result per metric and target language.

p18-01.png

Figure 5: Cross-lingual transfer across shot settings. Average UAS and LAS of AfroXLMR-large-76L across source languages under 0-, 1-, and 5-shot transfer.

p18-02.png

Figure 6: Relation confusion matrix, 0-shot cross-lingual transfer, row-normalized.

p18-03.png

Table 9: LAS per relation, African-source vs. non-African-source transfer, 0-shot AfroXLMR-large-76L. ∆ = African − non-African.

p19-01.png

Table 10: Few-shot POS tagging and dependency parsing performance of LLMs across AfriSUD languages. POS tagging accuracy, UAS, and LAS are reported for prompting models (0/1/5-shot) and a supervised fine-tuned model (FT). Each prompted cell is the mean over 5 runs, FT results are the mean over 5 prompt templates. Bold indicates the best result per language and metric.

p20-01.png

Table 11: Annotation labels used in AfriSUD, including UPOS tags and SUD dependency relations.

System Prompt

You are an expert linguist producing Surface-Syntactic Universal Dependencies (SUD) annotations. Return strict JSON only. Do not use markdown. Do not add extra text.

p21-01.png

Figure 7: Prompt template used for LLM-based SUD annotation.

p22-01.png

Table 12: Instruction templates used for SFT training. All templates request token-level CoNLL-U output with no metadata.
