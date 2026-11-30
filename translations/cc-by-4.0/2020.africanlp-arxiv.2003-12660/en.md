> Source text of "Towards Supervised and Unsupervised Neural Machine Translation Baselines for Nigerian Pidgin" by Orevaoghene Ahia, Kelechi Ogueji, https://arxiv.org/abs/2003.12660, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## TOWARDS SUPERVISED AND UNSUPERVISED NEURAL MACHINE TRANSLATION BASELINES FOR NIGERIAN PIDGIN

Orevaoghene Ahia, Kelechi Ogueji

**Affiliations**  
Orevaoghene Ahia∗  
Kelechi Ogueji∗  
InstaDeep  
InstaDeep  
  


## ABSTRACT

Nigerian Pidgin is arguably the most widely spoken language in Nigeria. Variants of this language are also spoken across West and Central Africa, making it a very important language. This work aims to establish supervised and unsupervised neural machine translation (NMT) baselines between English and Nigerian Pidgin. We implement and compare NMT models with different tokenization methods, creating a solid foundation for future works.

## 1 INTRODUCTION

Over 500 languages are spoken in Nigeria, but Nigerian Pidgin is the uniting language in the country. Between three and five million people are estimated to use this language as a first language in performing their daily activities. Nigerian Pidgin is also considered a second language to up to 75 million people in Nigeria, accounting for about half of the country's population according to BBC (2017).

The language is considered an informal lingua franca and offers several benefits to the country. In 2020, 65% of Nigeria's population is estimated to have access to the internet according to Statista (2019). However, over 58.4% of the internet's content is in English language, while Nigerian languages, such as Igbo, Yoruba and Hausa, account for less than 0.1% of internet content according to W3Techs (2020). For Nigerians to truly harness the advantages the internet offers, it is imperative that English content is able to be translated to Nigerian languages, and vice versa.

This work is a first attempt towards using contemporary neural machine translation (NMT) techniques to perform machine translation for Nigerian Pidgin, establishing solid baselines that will ease and spur future work. We evaluate the performance of supervised and unsupervised neural machine translation models using word-level and the subword-level tokenization of Sennrich et al. (2015).

## 2 RELATED WORK

Some work has been done on developing neural machine translation baselines for African languages. Abbott & Martinus (2018) implemented a transformer model which significantly outperformed existing statistical machine translation architectures from English to South-African Setswana. Also, Martinus & Abbott (2019) went further, to train neural machine translation models from English to five South African languages using two different architectures - convolutional sequence-to-sequence and transformer. Their results showed that neural machine translation models are very promising for African languages.

The only known natural language processing work done on any variant of Pidgin English is by Ogueji & Ahia (2019). The authors provided the largest known Nigerian Pidgin English corpus and trained the first ever translation models between both languages via unsupervised neural machine translation due to the absence of parallel training data at the time.

## 3 METHODOLOGY

All baseline models were trained using the Transformer architecture of Vaswani et al. (2017). We experiment with both word-level and Byte Pair Encoding (BPE) subword-level tokenization methods for the supervised models. We learned 4000 byte pair encoding tokens, following the findings of Martinus & Abbott (2019). For the unuspervised model, we experiment with only word-level tokenization.

## 3.1 DATASET

The dataset used for the supervised was obtained from the JW300 large-scale, parallel corpus for Machine Translation (MT) by Agić & Vulić (2019). The train set contained 20214 sentence pairs, while the validation contained 1000 sentence pairs. Both the supervised and unsupervised models were evaluated on a test set of 2101 sentences preprocessed by the Masakhane group. The model with the highest test BLEU score is selected as the best.

## 3.2 MODELS

Unsupervised model training followed Ogueji & Ahia (2019) which used a Transformer of 4 encoder and 4 decoder layers with 10 attention heads. Embedding dimension was set to 300.

Supervised model training was performed with the open-source machine translation toolkit JoeyNMT by Kreutzer et al. (2019). For the byte pair encoding, embedding dimension was set to 256, while the embedding dimension was set to 300 for the word-level tokenization. The Transformer used for the byte pair encoding model had 6 encoder and 6 decoder layers, with 4 attention heads. For word-level, the encoder and decoder each had 4 layers with 10 attention heads for fair comparison to the unsupervised model. The models were each trained for 200 epochs on an Amazon EC2 p3.2xlarge instance.

## 4 RESULTS

## 4.1 QUANTITATIVE

## English to Pidgin:

Table 1: BLEU Scores (English to Pidgin)

p02-01.png

Table 2: BLEU Scores (Pidgin to English)

p02-02.png

For the word-level tokenization English to Pidgin models, the supervised model outperforms the unsupervised model, achieving a BLEU score of 17.73 in comparison to the BLEU score of 5.18 achieved by the unsupervised model. The supervised model trained with byte pair encoding tokenization outperforms both word-level tokenization models, achieving a BLEU score of 24.29.

## Pidgin to English:

Taking a look at the results from the word-level tokenization Pidgin to English models, the supervised model outperforms the unsupervised model, achieving a BLEU score of 24.67 in comparison to the BLEU score of 7.93 achieved by the unsupervised model. The supervised model trained with byte pair encoding tokenization achieved a BLEU score of 13.00. One thing that is worthy of note is that word-level tokenization methods seem to perform better on Pidgin to English translation models, in comparison to English to Pidgin translation models.

## 4.2 QUALITATIVE

When analyzed by L1 speakers, the translation qualities were rated very well. In particular, the unsupervised model makes many translations that did not exactly match the reference translation, but conveyed the same meaning. More analysis and translation examples are in the Appendix.

## 5 CONCLUSION

There is an increasing need to use neural machine translation techniques for African languages. Due to the low-resourced nature of these languages, these techniques can help build useful translation models that could hopefully help with the preservation and discoverability of these languages.

Future works include establishing qualitative metrics and the use of pre-trained models to bolster these translation models.

Code, data, trained models and result translations are available here - https://github.com/orevaoghene/pidgin-baseline

## ACKNOWLEDGMENTS

Special thanks to the Masakhane group for catalysing this work.

## Notes

∗ Equal Contribution

1 https://github.com/masakhane-io/masakhane/tree/master/jw300_utils/test/

## REFERENCES

Jade Z Abbott and Laura Martinus. Towards neural machine translation for african languages. NeurIPS Workshop on Machine Learning for the Developing World, 2018.

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, Florence, Italy, 2019. doi: 10.18653/v1/P19-1310. URL https://www.aclweb.org/anthology/P19-1310.

BBC. Bbc starts pidgin digital service for west africa audiences. https://www.bbc.com/news/world-africa-40975399, 2017.

Julia Kreutzer, Joost Bastings, and Stefan Riezler. Joey NMT: A minimalist NMT toolkit for novices. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP): System Demonstrations, Hong Kong, China, 2019.

Laura Martinus and Jade Z Abbott. A focus on neural machine translation for african languages. ArviX Preprint, 2019.

Kelechi Ogueji and Orevaoghene Ahia. Pidginunmt: Unsupervised neural machine translation from west african pidgin to english, 2019.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Neural machine translation of rare words with subword units. arXiv preprint arXiv:1508.07909, 2015.

Statista. Internet user penetration in nigeria from 2017 to 2023. https://www.statista.com/statistics/484918/internet-user-reach-nigeria/, 2019.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Advances in Neural Information Processing Systems, pp. 5998–6008, 2017.

W3Techs. Usage of content languages for websites. https://w3techs.com/technologies/overview/content_2020.

## A APPENDIX

## A.1 ENGLISH TO PIDGIN TRANSLATIONS

## Unsupervised (Word-Level):

p05-01.png

Table 3: Unsupervised (Word-Level) Results from English to Nigerian Pidgin

## Supervised (Word-Level):

p05-02.png

Table 4: Supervised (Word-Level) Results from English to Nigerian Pidgin

## Supervised (Byte Pair Encoding):

p05-03.png

Table 5: Supervised (Byte Pair Encoding) Results from English to Nigerian Pidgin

Discussions: The following insights can be drawn from the example translations shown in the tables above:

1. The unsupervised model performed poorly at some simple translation examples, such as the first translation example.

2. For all translation models, the model makes hypothesis that are grammatically and qualitatively correct, but do not exactly match the reference translation, such as the second translation example.

3. Surprisingly, the unsupervised model performs better at some relatively simple translation examples than both supervised models. The third example is a typical such case.

4. The supervised translation models seem to perform better at longer example translations than the unsupervised example.

## A.2 PIDGIN TO ENGLISH TRANSLATIONS

## Unsupervised (Word-Level):

p06-01.png

Table 6: Unsupervised (Word-Level) Results from English to Nigerian Pidgin

## Supervised (Word-Level):

p06-02.png

Table 7: Supervised (Word-Level) Results from English to Nigerian Pidgin

## Supervised (Byte Pair Encoding):

p06-03.png

Table 8: Supervised (Byte Pair Encoding) Results from English to Nigerian Pidgin
