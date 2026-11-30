> Source text of "Improving Yorùbá Diacritic Restoration" by Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún, https://arxiv.org/abs/2003.10564, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## IMPROVING YORÙBÁ DIACRITIC RESTORATION

Iroro Fred Ọ̀nọ̀mẹ̀ Orife, David I. Adélani, Timi Fasubaa, Victor Williamson, Wuraola Fisayo Oyewusi, Ọlámílékan Wahab, Kólá Túbọ̀sún

**Affiliations**  
Iroro Fred Ọ̀nọ̀mẹ̀ Orife  
Niger-Volta LTI  
David I. Adélaní  
Saarland University, Niger-Volta LTI  
Timi Fasubaa  
Niger-Volta LTI  
Victor Williamson  
University of Wisconsin-Milwaukee  
Wuraola Fisayo Oyewusi  
Data Science Nigeria  
Ọlámilékan Wahab  
Niger-Volta LTI  
Kọ́lá Túbọ̀sún  
Yorùbá Name  
,   
,   
, , 

## 1 INTRODUCTION

Yorùbá is a tonal language spoken by more than 40 Million people in the countries of Nigeria, Benin and Togo in West Africa. The phonology is comprised of eighteen consonants, seven oral vowel and five nasal vowel phonemes with three kinds of tones realized on all vowels and syllabic nasal consonants (Akinlabi, 2004). Yorùbá orthography makes notable use of tonal diacritics, known as amí ohùn, to designate tonal patterns, and orthographic diacritics like underdots for various language sounds (Adegbola & Odilinye, 2012; Wells, 2000).

Diacritics provide morphological information, are crucial for lexical disambiguation and pronunciation, and are vital for any computational Speech or Natural Language Processing (NLP) task. To build a robust ecosystem of Yorùbá-first language technologies, Yorùbá text must be correctly represented in computing environments. The ultimate objective of automatic diacritic restoration (ADR) systems is to facilitate text entry and text correction that encourages the correct orthography and promotes quotidian usage of the language in electronic media.

## 1.1 AMBIGUITY IN NON-DIACRITIZED TEXT

The main challenge in non-diacritized text is that it is very ambiguous (Orife, 2018; Asahiah et al., 2017; Adegbola & Odilinye, 2012; De Pauw et al., 2007). ADR attempts to decode the ambiguity present in undiacritized text. Adegbola et al. assert that for ADR the "prevailing error factor is the number of valid alternative arrangements of the diacritical marks that can be applied to the vowels and syllabic nasals within the words" (Adegbola & Odilinye, 2012).

Table 1: Diacritic characters with their non-diacritic forms

p01-01.png

## 1.2 IMPROVING GENERALIZATION PERFORMANCE

To make the first open-sourced ADR models available to a wider audience, we tested extensively on colloquial and conversational text. These soft-attention seq2seq models (Orife, 2018), trained on the first three sources in Table 2, suffered from domain-mismatch generalization errors and appeared particularly weak when presented with contractions, loan words or variants of common phrases. Because they were trained on majority Biblical text, we attributed these errors to low-diversity of sources and an insufficient number of training examples. To remedy this problem, we aggregated text from a variety of online public-domain sources as well as actual books. After scanning physical books from personal libraries, we successfully employed commercial Optical Character Recognition (OCR) software to concurrently use English, Romanian and Vietnamese characters, forming an approximative superset of the Yorùbá character set. Text with inconsistent quality was put into a special queue for subsequent human supervision and manual correction. The post-OCR correction of Háà Ènìyàn, a work of fiction of some 20,038 words, took a single expert two weeks of part-time work by to review and correct. Overall, the new data sources comprised varied text from conversational, various literary and religious sources as well as news magazines, a book of proverbs and a Human Rights declaration.

## 2 METHODOLOGY

Experimental setup Data preprocessing, parallel text preparation and training hyper-parameters are the same as in (Orife, 2018). Experiments included evaluations of the effect of the various texts, notably for JW300, which is a disproportionately large contributor to the dataset. We also evaluated models trained with pre-trained FastText embeddings to understand the boost in performance possible with word embeddings (Alabi et al., 2020; Bojanowski et al., 2017). Our training hardware configuration was an AWS EC2 p3.2xlarge instance with OpenNMT-py (Klein et al., 2017).

Table 2: Data sources, prevalence and category of text

p02-01.png

A new, modern multi-purpose evaluation dataset To make ADR productive for users, our research experiments needed to be guided by a test set based around modern, colloquial and not exclusively literary text. After much review, we selected Global Voices, a corpus of journalistic news text from a multilingual community of journalists, translators, bloggers, academics and human rights activists (Global Voices, 2005).

## 3 RESULTS

We evaluated the ADR models by computing a single-reference BLEU score using the Moses multi-bleu.perl scoring script, the predicted perplexity of the model's own predictions and the Word Error Rate (WER). All models with additional data improved over the 3-corpus soft-attention baseline, with JW300 providing a {33%, 11%} boost in BLEU and absolute WER respectively. Error analyses revealed that the Transformer was robust to receiving digits, rare or code-switched words as input and degraded ADR performance gracefully. In many cases, this meant the model predicted the undiacritized word form or a related word from the context, but continued to correctly predict subsequent words in the sequence. The FastText embedding provided a small boost in performance for the Transformer, but was mixed across metrics for the soft-attention models.

Table 3: BLEU, predicted perplexity & WER on the Global Voices testset

p03-01.png

## 4 CONCLUSIONS AND FUTURE WORK

Promising next steps include further automation of our human-in-the-middle data-cleaning tools, further research on contextualized word embeddings for Yorùbá and serving or deploying the improved ADR models in user-facing applications and devices.

## Notes

1 https://github.com/Niger-Volta-LTI/yoruba-adr

2 https://github.com/Niger-Volta-LTI/yoruba-text

## REFERENCES

Tunde Adegbola and Lydia Uchechukwu Odilinye. Quantifying the effect of corpus size on the quality of automatic diacritization of Yorùbá texts. In Spoken Language Technologies for Under-Resourced Languages, pp. 48–53, 2012.

Akinbiyi Akinlabi. The sound system of Yorùbá. Lawal, N. Sadisu, MNO & Dopamu, A (Eds.) Understanding Yoruba life and culture. Trento: Africa World Press Inc, pp. 453–468, 2004.

Jesujoba O Alabi, Kwabena Amponsah-Kaakyire, David I Adelani, and Cristina España-Bonet. Massive vs. Curated Word Embeddings for Low-Resourced Languages. The Case of Yorùbá and Twi. In LREC, 2020.

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18(3):301–315, 2017. ISSN 2300-7036. URL https://journals.agh.edu.pl/csci/article/view/2128.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching Word Vectors with Subword Information. Transactions of the Association for Computational Linguistics, 5: 135–146, 2017. ISSN 2307-387X.

Guy De Pauw, Peter W Wagacha, and Gilles-Maurice De Schryver. Automatic Diacritic Restoration for Resource-Scarce Languages. In International Conference on Text, Speech and Dialogue, pp. 170–179. Springer, 2007.

Stichting Global Voices. Global Voices. https://yo.globalvoices.org, 2005. Accessed: 2020-02-12.

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander M. Rush. OpenNMT: Open-Source Toolkit for Neural Machine Translation. In Proc. ACL, 2017. doi: 10.18653/v1/ P17-4012. URL https://doi.org/10.18653/v1/P17-4012.

Iroro Fred Ọ̀nọ̀mẹ̀ Orife. Sequence-to-Sequence Learning for Automatic Yorùbá Diacritic Restoration. In Proceedings of the Interspeech, pp. 27–35, 2018.

JC Wells. Orthographic diacritics and multilingual computing. Language Problems and Language Planning, 24(3):249–272, 2000.

## A APPENDIX

Table 4: The best performing Transformer model trained with the FastText embedding was used to generate predictions. The Baseline model is the 3-corpus soft-attention model. ADR errors are in red, robust predictions of rare, loan words or digits in green.

p04-01.png
