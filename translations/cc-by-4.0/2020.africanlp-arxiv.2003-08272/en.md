> Source text of "Unsupervised Pidgin Text Generation By Pivoting English Data and Self-Training" by Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg, https://arxiv.org/abs/2003.08272, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## UNSUPERVISED PIDGIN TEXT GENERATION BY PIVOTING ENGLISH DATA AND SELF-TRAINING

Ernie Chang, David Ifeoluwa Adelani, Xiaoyu Shen, Vera Demberg

**Affiliations**  
Ernie Chang1, David Ifeoluwa Adelani2, Xiaoyu Shen2 & Vera Demberg1  
1Department of Language Science and Technology, Saarland University, Germany  
2Spoken Language Systems (LSV), Saarland Informatics Campus, Germany  


## ABSTRACT

West African Pidgin English is a language that is significantly spoken in West Africa, consisting of at least 75 million speakers. Nevertheless, proper machine translation systems and relevant NLP datasets for pidgin English are virtually absent. In this work, we develop techniques targeted at bridging the gap between Pidgin English and English in the context of natural language generation. By building upon the previously released monolingual Pidgin English text and parallel English data-to-text corpus, we hope to build a system that can automatically generate Pidgin English descriptions from structured data. We first train a data-to-English text generation system, before employing techniques in unsupervised neural machine translation and self-training to establish the Pidgin-to-English cross-lingual alignment. The human evaluation performed on the generated Pidgin texts shows that, though still far from being practically usable, the pivoting + self-training technique improves both Pidgin text fluency and relevance.

## 1 INTRODUCTION

Pidgin English is one of the the most widely spoken languages in West Africa with roughly 75 million speakers estimated in Nigeria; and over 5 million speakers estimated in Ghana (Ogueji & Ahia, 2019). While there have been recent efforts in popularizing the monolingual Pidgin English as seen in the BBC Pidgin, it remains under-resourced in terms of the available parallel corpus for machine translation. Similarly, this low-resource scenario extends to other domains in natural language generation (NLG) such as summarization, data-to-text and so on (Lebret et al., 2016; Hong et al., 2019; de Souza et al., 2018; Chang et al., 2021b;a) −where Pidgin English generation is largely underexplored. The scarcity is further aggravated when the pipeline language generation system includes other sub-modules that computes semantic textual similarity (Zhuang & Chang, 2017), which exists solely in English.

Previous works on unsupervised neural machine translation for Pidgin English constructed a monolingual corpus (Ogueji & Ahia, 2019), and achieved a BLEU score of 5.18 from English to Pidgin. However, there is an issue of domain mismatch between down-stream NLG tasks and the trained machine translation system. This creates a caveat where the resulting English-to-Pidgin MT systems (trained on the domain of news and the Bible) cannot be directly used to translate out-domain English texts to Pidgin. An example of the English/pidgin text in the restaurant domain (Novikova et al., 2017) is displayed in Table 1.

Nevertheless, we argue that this domain-mismatch problem can be alleviated by using English text in the target-domain as a pivot language (Guo et al., 2019). To this end, we explore this idea on the task of neural data-to-text generation which has been the subject of much recent research. Neural data-to-Pidgin generation is essential in the African continent especially given the fact that many existing data-to-text systems are English-based e.g. Weather reporting systems (Sripada et al., 2002; Belz, 2008). This work aims at bridging the gap between many of these English-based systems and Pidgin by training an in-domain English-to-pidgin MT system in an unsupervised way. By this means, English-based NLG systems can be locally adapted by translating the output English text into pidgin English. We employ the publicly available parallel data-to-text corpus E2E (Novikova et al., 2017) consisting of tabulated data and English descriptions in the restaurant domain. The training of the in-domain MT system is done with a two-step process: (1) We use the target-side English texts as the pivot, and train an unsupervised NMT (model<sub>unsup</sub>) directly between in-domain English text and the available monolingual Pidgin corpus. (2) Next, we employ self-training (He et al., 2019) to create augmented parallel pairs to continue updating the system (model<sub>self</sub> ).

p02-patch01.png

Table 1: Sample parallel English-Pidgin text from the restaurant domain.

p02-01.png

Table 2: PidginUNMT is trained on unparallel, out-domain English and pidgin text. model<sub>unsup</sub> refers to unsupervised NMT trained on in-domain English text and out-domain pidign text. model<sub>self</sub> further augments model<sub>unsup</sub> with pseudo parallel pairs obtained from self-training.

## 2 APPROACH

First phase of the approach requires training of an unsupervised NMT system similar to Ogueji & Ahia (2019) (PidginUNMT). Similar to Ogueji & Ahia (2019), we train the cross-lingual model using FastText Bojanowski et al. (2017) on the combined Pidgin-English corpus. Next, we train an unsupervised NMT similar to Lample et al. (2017); Artetxe et al. (2017); Ogueji & Ahia (2019) between them to obtain model<sub>unsup</sub>. Then we further utilize model<sub>unsup</sub> to construct pseudo parallel corpus by predicting target Pidgin text given the English input. We augment this dataset to the existing monolingual corpus. The self-training step involves further updating model<sub>unsup</sub> on the pseudo parallel corpus and non-parallel monolingual corpus to yield model<sub>self</sub>.

## 3 EXPERIMENTS AND RESULTS

We conduct experiments on the E2E corpus (Novikova et al., 2017) which amounts to roughly 42k samples in the training set. The monolingual Pidgin corpus contains 56,695 sentences and 32,925 unique words. The human evaluation was performed on the test set (630 data instances for E2E) by averaging over scores by 2 native Pidgin speakers on both Relevance (0 or 1 to indicate relevant or not) and Fluency (0, 1, or 2 to indicate readability). Table 2 shows that model<sub>self</sub> outperforms direct translation (PidginUNMT) and unsupervisedly-trained model model<sub>unsup</sub> on relevance and performing on par with PidginUNMT on fluency. We also display relevant sample outputs in Table 3 at all levels of fluency.

p02-02.png

Table 3: Sampled relevant (score of 1) Pidgin outputs from model<sub>self</sub> with various Fluency scores.

## 4 CONCLUSION

In this paper, we have shown that it is possible to improve upon low-resource Pidgin text generation in a demonstrated low-resource scenario. By using non-parallel in-domain English and out-domain Pidgin text along with self-training algorithm, we show that both fluency and relevance can be further improved. This work serves as the starting point for future works on Pidgin NLG in the absence of annotated data. For future works, we will also further utilize phrase-based statistical machine translation to further improve upon current work.

## 5 ACKNOWLEDGEMENTS

This research was funded in part by the SFB 248 "Foundations of Perspicuous Software Systems". We sincerely thank the anonymous reviewers for their insightful comments that helped us to improve this paper.

## Notes

1 Though variants of Pidgin English are abound, the language is fairly uniform across the continent. In this work, we directed our research to the most commonly spoken variant of West African Pidgin English −the Nigerian Pidgin English.

2 https://www.bbc.com/pidgin

## REFERENCES

Mikel Artetxe, Gorka Labaka, Eneko Agirre, and Kyunghyun Cho. Unsupervised neural machine translation. arXiv preprint arXiv:1710.11041, 2017.

Anja Belz. Automatic generation of weather forecast texts using comprehensive probabilistic generation-space models. Natural Language Engineering, 14(4):431–455, 2008.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135–146, 2017. ISSN 2307-387X.

Ernie Chang, Vera Demberg, and Alex Marin. Jointly improving language understanding and generation with quality-weighted weak supervision of automatic labeling. Proceedings of EACL 2021, 2021a.

Ernie Chang, Xiaoyu Shen, Dawei Zhu, Vera Demberg, and Hui. Su. Neural data-to-text generation with lm-based text augmentation. Proceedings of EACL 2021, 2021b.

José GC de Souza, Michael Kozielski, Prashant Mathur, Ernie Chang, Marco Guerini, Matteo Negri, Marco Turchi, and Evgeny Matusov. Generating e-commerce product titles and predicting their quality. In Proceedings of the 11th International Conference on Natural Language Generation, pp. 233–243, 2018.

Yinpeng Guo, Yi Liao, Xin Jiang, Qing Zhang, Yibo Zhang, and Qun Liu. Zero-shot paraphrase generation with multilingual language models. arXiv preprint arXiv:1911.03597, 2019.

Junxian He, Jiatao Gu, Jiajun Shen, and Marc'Aurelio Ranzato. Revisiting self-training for neural sequence generation. arXiv preprint arXiv:1909.13788, 2019.

Xudong Hong, Ernie Chang, and Vera Demberg. Improving language generation from feature-rich tree-structured data with relational graph convolutional encoders. In Proceedings of the 2nd Workshop on Multilingual Surface Realisation (MSR 2019), pp. 75–80, 2019.

Guillaume Lample, Alexis Conneau, Ludovic Denoyer, and Marc'Aurelio Ranzato. Unsupervised machine translation using monolingual corpora only. arXiv preprint arXiv:1711.00043, 2017.

Rémi Lebret, David Grangier, and Michael Auli. Neural text generation from structured data with application to the biography domain. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 1203–1213, 2016.

Jekaterina Novikova, Ondřej Dušek, and Verena Rieser. The e2e dataset: New challenges for end-to-end generation. In Proceedings of the 18th Annual SIGdial Meeting on Discourse and Dialogue, pp. 201–206, 2017.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english. arXiv preprint arXiv:1912.03444, 2019.

Somayajulu Sripada, Ehud Reiter, Jim Hunter, and Jin Yu. Sumtime-meteo: Parallel corpus of naturally occurring forecast texts and weather data. Computing Science Department, University of Aberdeen, Aberdeen, Scotland, Tech. Rep. AUCS/TR0201, 2002.

WenLi Zhuang and Ernie Chang. Neobility at semeval-2017 task 1: An attention-based sentence similarity model. arXiv preprint arXiv:1703.05465, 2017.
