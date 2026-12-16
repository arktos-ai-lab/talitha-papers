> Source text of "Developing an English–Efik Corpus and Machine Translation System for Digitization Inclusion" by Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey, https://aclanthology.org/2026.africanlp-main.6/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Developing an English-Efik Corpus and Machine Translation System for Digitization Inclusion

Offiong Bassey Edet, Mbuotidem Sunday Awak, Emmanuel Oyo-Ita, Benjamin Okon Nyong, Ita Etim Bassey

**Affiliations**  
Offiong Bassey Edet1,2, Mbuotidem Sunday Awak2, Emmanuel Oyo-Ita1,  
Benjamin Okon Nyong3, Ita Etim Bassey4,  
1University of Cross River River State, 2ML Collective, 3Arthur Jarvis University,  
4University of Calabar,  
, , ,  
, 

## Abstract

Low-resource languages serve as invaluable repositories of human history, preserving cultural and intellectual diversity. Despite their significance, they remain largely absent from modern natural language processing systems. While progress has been made for widely spoken African languages such as Swahili, Yoruba, and Amharic, smaller indigenous languages like Efik continue to be underrepresented in machine translation research. This study evaluates the effectiveness of state-of-the-art multilingual neural machine translation models for English-Efik translation, leveraging a small-scale, community-curated parallel corpus of 13,865 sentence pairs. We fine-tuned both the mT5 multilingual model and the NLLB-200 model on this dataset. NLLB-200 outperformed mT5, achieving BLEU scores of 26.64 for English-Efik and 31.21 for Efik-English, with corresponding chrF scores of 51.04 and 47.92, indicating improved fluency and semantic fidelity. Our findings demonstrate the feasibility of developing practical machine translation tools for low-resource languages and highlight the importance of inclusive data practices and culturally grounded evaluation in advancing equitable NLP.

## 1 Introduction

The rapid advancement in Artificial Intelligence (AI), especially in the field of Natural Language Processing (NLP), has significantly enhanced the ability to translate languages accurately (Vaswani et al., 2017; Fan et al., 2021). However, not all languages have equally benefited from these technological improvements. Many indigenous languages, particularly those classified as "low-resource," lack sufficient linguistic datasets and digital tools needed for developing effective translation systems (Joshi et al., 2020; Nekoto et al., 2020). One such language is Efik, spoken primarily in the southern part of Cross River State, Nigeria; particularly Calabar South, Calabar Municipality, Odukpani, Akpabuyo, Bakassi and parts of Akamkpa. Efik is also spoken in some parts of Akwa Ibom State in Nigeria and northwestern Cameroon (Mensah and Dzokoto, 2023; Offiong and Ansa, 2013; Mensah and Mensah, 2014).

Effective translation technologies that bridge English and Efik could therefore have substantial socio-economic and cultural benefits, enhancing communication, fostering inclusion and preserving cultural identity.

Lack of data remains a critical problem in developing neural machine translation systems for African low-resource languages. Most available web data are small and of poor quality (Adelani et al., 2022). Existing systems often fail to translate idiomatic expressions, cultural nuances, and linguistically complex structures accurately, which affects overall translation quality. The primary challenge is the severe scarcity of parallel corpora (sets of sentences paired in English and Efik), which are essential for training AI translation models (Agić and Vulić, 2019). Recent shared tasks such as the AmericasNLP 2025 challenge have shown that MT for Indigenous low-resource languages remains extremely difficult due to severe data scarcity and domain-specific linguistic complexity (Gibert et al., 2025).

Given these challenges, this study evaluates the effectiveness of state-of-the-art multilingual machine translation models, specifically mT5 and NLLB-200, fine-tuned for English-to-Efik translation.

## 2 Overview of Efik

Efik is the indigenous language of the Efik people, whose major settlements lie in the southern part of Cross River State in Southeastern Nigeria (Mensah and Dzokoto, 2023). Efik is one of the first languages in Nigeria to be written and systematically studied. Its early prestige led missionaries to develop the orthography, grammar, lexicon, and a substantial body of literature (Offiong and Ansa, 2013).

The language functions as a lingua franca in southern Cross River State and is widely used in radio and television programs, markets, churches, and political activities such as campaigns and rallies. It is also taught in most public primary and secondary schools in the region, as well as in the Linguistics departments of the University of Calabar and the Cross River University of Technology. Several church denominations, including The Apostolic Church Nigeria, Mount Zion Church, and The Presbyterian Church, use Efik during services, often alongside real-time interpretation into English.

Efik was the first Nigerian language to be reduced to writing (Noah, 2004) and the second to receive a full Bible translation after Yoruba (Offiong and Ansa, 2013).

## 2.1 Decline and Revitalization Efforts

## 2.1.1 Decline

Efik once featured prominently in national and regional broadcasting, including Radio Nigeria's news programs in the late 1960s through the early 1980s. Today, however, it is no longer used in national broadcast media. The language was also dropped at one point by the West African Examinations Council (WAEC), despite its long history as a written language. Several factors contribute to its declining use: limited technological support, insufficient institutional encouragement, and decreasing intergenerational transmission. Few new materials have been developed in recent decades compared with earlier periods. In addition, many families now prioritize English over Efik. In numerous households and neighborhoods, English is used in everyday communication, often due to the misconception that fluency in English is a marker of intelligence. As a result, many parents discourage children from learning or speaking Efik, a trend that threatens the vitality of the language in future generations (Offiong and Ansa, 2013).

## 2.1.2 Revitalization Efforts

Historically, various attempts have been made to expand Efik orthography and vocabulary, though many did not achieve widespread adoption. The long-standing reliance on English loanwords continues to create challenges in developing a robust, fully standardized writing system (Offiong and Ansa, 2013).

Community tools such as the online Tete Dictionary have emerged to support Efik literacy and vocabulary access for learners (Odey et al., 2025).

## 3 Related Works

Earlier research by Arikpo and Dickson (2018) focused on the development of an automated English-Efik machine translation system using a rule-based approach rather than modern Neural Machine Translation (NMT). The system relied on a small bilingual dictionary containing 500 English-Efik words and manually defined transfer rules to perform translations. While it produced reasonable results for simple sentences, its performance degraded significantly on complex or composite sentences, highlighting the limitations of rule-based methods in handling diverse syntactic structures, morphological inflections, and idiomatic expressions. The study represents an early attempt to automate translation for Efik but was constrained by the limited dictionary size, absence of robust evaluation metrics, and inability to generalize beyond the manually encoded rules. Despite these limitations, it remains a notable first effort in English-Efik machine translation and underscores the need for larger, data-driven corpora and modern NLP techniques to improve translation quality for low-resource languages.

The JW300 parallel corpus, first collected by Agić and Vulić (2019), provided a large-scale set of English-Efik Bible verse pairs and became foundational for early translation research. Building on this, the Masakhane community initiative (Nekoto et al., 2020) demonstrated the effectiveness of crowdsourced data: volunteers across Africa aligned Efik text, and their Transformerbased machine translation model achieved BLEU scores of 33.48 for English-Efik and 33.68 for Efik-English, demonstrating strong translation performance and contributing open evaluation protocols.

More recently, Kalejaiye et al. (2025) introduced the Ibom NLP dataset, covering several Akwa Ibom languages, including Efik. Their work demonstrates the effectiveness of fine-tuning massively multilingual models, such as M2M-100 and NLLB-200 (NLLB Team et al., 2022), for low-resource Nigerian languages. On English-Efik translation, the models achieved BLEU scores up to 36, while for Efik-English the best BLEU score reached 34.6, highlighting the potential of cross-lingual transfer even with limited data.

While previous works such as Nekoto et al. (2020) report higher BLEU scores on JW300-based English-Efik data, these results are largely domain-specific (religion-bible). In contrast, our corpus introduces more diverse, natural data across multiple domains, including daily conversation, family and relationships, agriculture, environment, health, and education, emphasizing generalization rather than domain memorization.

## 4 Methodology

## 4.1 Dataset Creation

All English sentences were translated by six native Efik speakers and two trained Efik linguists, and independently verified by two additional linguists. All annotators are fluent in both English and Efik. We initially translated 14,000 English sentences into Efik. After removing duplicate entries, incomplete translations, and noisy sentence pairs during data cleaning, the final dataset contains 13,865 high-quality English-Efik parallel pairs. The dataset is stored in UTF-8 encoded JSONL format for efficient preprocessing and reproducibility.

Each sentence was assigned to one primary translator, who produced a single Efik translation. The translation was then independently reviewed by at least two different annotators who did not produce the original translation. Where disagreements occurred, a linguist reviewer performed final adjudication and correction.

## 4.1.1 Data Collection

English source sentences were created through a combination of controlled large language model (LLM) generation across multiple domains, manually written sentences by Efik-English bilingual linguists and native speakers and example sentences drawn from a printed Efik-English dictionary. The LLM prompts were designed to generate short, domain-diverse sentences covering areas such as daily conversation, food, narratives, religion, and general knowledge. Dictionary examples were manually selected, digitized, and verified to ensure correctness and contemporary usage.

Annotators were instructed to preserve semantic meaning while ensuring natural Efik phrasing rather than literal word-for-word translation. The Learner's Dictionary of the Efik Language (Aye, 1991) was used as a reference resource to resolve lexical ambiguity, verify word meanings, and confirm orthographic conventions, particularly for less frequent or older vocabulary. Each translated sentence was reviewed by at least two independent annotators to ensure grammatical correctness, semantic fidelity, and naturalness.

## 4.1.2 Domain Coverage

Table 1 shows the domain distribution of the collected English sentences before final cleaning.

The dataset covers a diverse range of domains, with the largest portion coming from daily conversation (7,245 sentences), followed by family and relationships (1,885) and food and agriculture (1,237). Smaller categories include nature and environment, religion, time and number, health, education, and greetings. Sentences that did not clearly fit into any of these categories were grouped under "others" (872), ensuring that all source material was accounted for while maintaining meaningful domain classification.

p03-01.png

Table 1: Domain distribution of sentences.

## 4.1.3 Data Extraction

Each parallel pair was stored as a JSON object using the following structure:

{ "eng": "my sister is brushing her hair before going to school.",

"efi": "eyeneka mi ke asari idet esie mbemiso enye aka ufọkñwed." }

Each line in the JSONL file represents one English-Efik sentence pair, making the dataset easy to preprocess and compatible with standard NLP toolkits such as HuggingFace Transformers, OpenNMT, and Fairseq.

## 4.2 Data Preprocessing

## 4.2.1 Data Cleaning

The dataset underwent cleaning steps including removal of duplicates, eliminating extra spaces and standardizing text encoding to UTF-8. Sentences with incomplete or inconsistent translations were discarded.

## 4.2.2 Dataset Splitting

After cleaning and normalization, the English-Efik parallel corpus containing 13,865 sentence pairs was split into 10,398 for training, 1,387 for validation and 2,080 for testing, as summarized in Table 2.

p04-01.png

Table 2: Dataset Split.

## 4.3 Dataset Statistics and Analysis

## 4.3.1 Qualitative Overview

The dataset contains 13,865 English-Efik parallel entries, spanning a wide range of everyday communication.

It includes both sentence-level translations and word or phrase-level entries, particularly for culturally specific terms that require contextual explanation. Lexically, the corpus contains 11,080 unique English word types with 103,734 tokens, and 11,218 unique Efik word types with 100,458 tokens.

Both English and Efik share the same longest sentence in the dataset, consisting of 57 words, while the shortest entries are single-word translations. This distribution reflects a mixture of conversational exchanges, domain-general expressions, and longer narrative or didactic passages.

## 4.3.2 Sentence Length Distribution

English sentences have an average length of approximately 6 words, with most sentences falling between 2 and 12 words. Efik sentences have an average length of approximately 5 words, with most entries ranging between 2 and 10 words.

In summary, the corpus exhibits a wide variety of sentence lengths, which is important for training a translation model that must handle both short conversational utterances and longer, structurally complex sentences. Short sentences typically include greetings, responses, exclamations, and simple conversational turns, while longer sentences commonly originate from educational, descriptive, or religious content.

p04-02.png

p04-03.png

Figure 1: Sentence length distributions for English and Efik.

## 4.3.3 Vocabulary Frequency

p04-04.png

Table 3: Top 10 most frequent words in English and Efik along with their counts.

From Table 3, it can be seen that certain Efik function words appear with very high frequency compared to English, reflecting the language's morphological and syntactic patterns. Overall, the distribution underscores common challenges in low-resource, morphologically rich languages, including sparse lexical diversity, high repetition of grammatical markers, and increased rates of out-of-vocabulary tokens, which motivates the use of subword tokenization and larger, more diverse corpora to improve translation quality.

## 4.4 Model Training

## 4.4.1 Training Setup

We adopted a transfer-learning approach by fine-tuning two massively multilingual models: mT5-small (Xue et al., 2021), a text-to-text Transformer pre-trained on 101 languages, and NLLB-200 (NLLB Team et al., 2022), a sequence-to-sequence model covering over 200 languages. Transfer learning has been shown to be more effective for low-resource languages than training models from scratch (Downey et al., 2024).

Both models were selected for their efficiency, generalizability, and suitability for multilingual adaptation. Training was conducted using the Hugging Face Transformers library with structured optimization and hyperparameter settings tuned for low-resource English-Efik translation.

p05-01.png

Table 4: Final hyperparameters used for mT5 and NLLB models.

## 4.5 Evaluation Methodology

Translation quality was assessed using both automatic metrics and qualitative error analysis.

## 4.5.1 Automatic Evaluation

We computed BLEU (Papineni et al., 2002) and chrF (Popović, 2015) using the Hugging Face Evaluate library. BLEU measures n-gram overlap, while chrF, a character n-gram-based metric, captures morphological and orthographic patterns, which is particularly important for languages with tone and inflectional complexity.

Table 5 summarizes the BLEU and chrF scores for zero-shot and fine-tuned mT5 and NLLB models on English-Efik translation in both directions. The gray-shaded cells indicate the best-performing results for each metric and direction. Both models perform poorly in zero-shot mode, with mT5 largely unable to generate meaningful translations and NLLB producing semantically weak outputs. Fine-tuning substantially improves performance: mT5-FT achieves moderate gains, while NLLBFT attains the highest scores across all directions and metrics, demonstrating superior handling of semantic meaning and fluency.

p05-02.png

Table 5: BLEU and chrF scores for zero-shot and fine-tuned mT5 and NLLB models on English-Efik translation.

## 4.5.2 Qualitative Error Analysis

We conducted a qualitative error analysis on a sample of test sentences for both mT5-FT and NLLBFT models. Each translation was carefully inspected for substitutions, omissions, and partially correct words. Errors are highlighted in red and omitted content is indicated using italicized red brackets. This analysis provides additional insights into the strengths and weaknesses of each model, complementing the automatic evaluation metrics (Table 5).

Table 6 presents selected examples of English-to-Efik translations. In the first example, the mT5 model omits the repeated phrase eti eti, while NLLB correctly preserves it. In the second example, NLLB produces a more fluent and semantically accurate translation than mT5, which fails from the beginning by introducing spurious content and incorrect word choices. In the English-to-Efik examples, while NLLB preserves most of the meaning, it does miss some contextual nuances at the end of the sentence (e.g., translating "fancy").

Table 7 presents selected Efik-to-English translations. NLLB maintains the overall semantic meaning of the source sentences, even when the translation is not strictly word-for-word, which is typical and desirable in natural translation. In contrast, mT5 often produces incorrect lexical choices, alters the meaning of domain-specific terms, and fails to correctly translate named entities, such as "Otu".

p06-01.png

Table 6: Qualitative comparison of English to Efik translations produced by mT5 and NLLB.

p06-02.png

Table 7: Qualitative comparison of Efik to English translations produced by mT5 and NLLB.

Overall, NLLB demonstrates higher fidelity, fluency and robust handling of culturally specific content compared to mT5 in Efik-to-English translation.

## 5 Results and Discussion

Translating between English and Efik remains challenging despite the use of multilingual transfer-learning models. Both mT5 and NLLB perform well on high-frequency words and simple sentences, but they often struggle with idiomatic expressions, morphological inflections, and longer or more complex structures.

Qualitative analysis reveals that mT5 frequently produces incorrect lexical choices, alters domain-specific meanings and sometimes fails to translate named entities correctly. NLLB, in contrast, generally preserves the overall semantic meaning, even when translations are not strictly word-for-word, demonstrating higher fidelity, fluency, and better handling of culturally specific content.

These limitations are partly due to the scarcity of parallel data, the absence of direct Efik equivalents for certain English terms and less commonly used vocabulary. Overall, the results highlight the potential of current multilingual fine-tuning approaches for low-resource languages while emphasizing the need for additional data and broader domain coverage to improve translation quality and coverage.

## 6 Conclusion

This study presents fine-tuned multilingual translation systems for English-Efik, using both mT5-small and NLLB-200 models on a manually curated parallel corpus of 13,865 sentence pairs. The results demonstrate that, even with limited data, NLLB produces translations that better preserve semantic meaning, handle culturally specific content, and maintain fluency compared to mT5, which struggles with lexical accuracy and named entities. Both models, however, face challenges with idiomatic expressions, complex sentence structures, and less common or older vocabulary, reflecting the intrinsic difficulties of low-resource language translation.

Our work contributes a community-curated English-Efik dataset and a reproducible pipeline for fine-tuning multilingual models, providing a foundation for future NLP research on underrepresented African languages. The findings highlight the importance of increasing the volume and diversity of parallel data to improve translation fidelity and coverage. Techniques such as back-translation, data augmentation, and crowdsourced annotation could help bridge current gaps in linguistic representation.

Finally, this study highlights the potential of large and specialized multilingual translation models, as demonstrated by mT5 and NLLB-200, for bidirectional English-Efik machine translation. By combining high-quality parallel data with effective full-parameter fine-tuning, future work can further improve both automatic evaluation metrics and human-perceived translation quality. Overall, this research represents a step toward more inclusive NLP, supporting the development of robust and linguistically informed translation systems for Efik and other low-resource African languages.

## 7 Limitations

Despite promising results, our study has several limitations. The dataset size (13.8K sentence pairs) restricts exposure to idiomatic expressions and domain-specific language. Orthographic variation, particularly in tone marking and dialectal differences within Efik may reduce translation consistency. While BLEU and chrF (Papineni et al., 2002; Popović, 2015) provide useful quantitative insights, they do not fully capture human judgments of fluency or cultural appropriateness (Kreutzer et al., 2022). Additionally, our human evaluation was limited in scale due to resource constraints. Future work should expand the dataset, apply phonological normalization, and involve community-driven annotation to better capture linguistic diversity and cultural nuances (Joshi et al., 2020).

## 8 Acknowledgments

We would like to thank Prof. Eyo Mensah, Dr. David Adelani, Dr. Orok Duke, Dr. Enoima Umoh, Gideon George, Abraham Owodunni, Steven Kolawole, Luel Hagos and Saheed Azeez for their invaluable feedback and support throughout this work. We also extend our sincere appreciation to Archibong Archibong, Andrew Nkpanam, Pst. Praize Aye, Mr. Archibong Effiong, Mrs. Edung, Elder Edem Mensah, Mrs. Ansa Edem, Mr. Felix Effiom, Sylvia Edem Mensah, and other native Efik speakers, linguists, and community contributors for their translations and validation efforts. Their linguistic and cultural expertise made this project possible.

We further acknowledge Chief E. U. Aye for his foundational contribution to Efik language documentation through A Learner's Dictionary of the Efik Language, which served as an important reference during dataset development.

We also acknowledge the Africa NLP open-source community, particularly Masakhane, for fostering a collaborative research environment that enabled reproducible research. Finally, we thank the Machine Learning Collective, a community of machine learning researchers, for their support and guidance.

## References

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen R. Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Chinenye Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for african news translation. arXiv preprint. ArXiv:2205.02022.

Željko Agić and Ivan Vulić. 2019. Jw300: A widecoverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the ACL, Florence, Italy.

Iwara Arikpo and Iniobong Dickson. 2018. Development of an automated english-to-local-language translator using natural language processing. International Journal of Scientific and Engineering Research, 9.

E. U. Aye. 1991. A Learner's Dictionary of the Efik Language, volume 1. Evans Brothers (Nigeria Publishers) Limited.

C.M. Downey, Terra Blevins, Dhwani Serai, Dwija Parikh, and Shane Steinert-Threlkeld. 2024. Targeted multilingual adaptation for low-resource language families. In Findings of the Association for Computational Linguistics: EMNLP 2024, page 15647-15663.

Angela Fan, Shruti Bhosale, Holger Schwen, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goya, Tom Birch Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. JMLR, pages 1-48.

Ona de Gibert, Robert Pugh, Ali Marashian, Raúl Vázquez, Abteen Ebrahimi, Pavel Denisov, Enora Rice, Edward Gow-Smith, Juan C. Prieto, Melissa Robles, Rubén Manrique, Oscar Moreno Veliz, Ángel Lino Campos, Rolando Coto-Solano, Aldo Alvarez, Marvin Agüero-Torales, John E. Ortega, Luis Chiruzzo, Arturo Oncevay, and 3 others. 2025. Findings of the americasnlp 2025 shared tasks on machine translation, creation of educational material, and translation metrics for indigenous languages of the americas. In Proceedings of the Fifth Workshop on NLP for Indigenous Languages of the Americas (AmericasNLP), page 134-152.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the nlp world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282-6293.

Oluwadara Kalejaiye, Luel Hagos Beyene, David Ifeoluwa Adelani, Mmekut-Mfon Gabriel Edet, Aniefon Daniel Akpan, Eno-Abasi Urua, and Anietie Andy. 2025. Ibom nlp: A step toward inclusive natural language processing for nigeria's minority languages. arXiv preprint arXiv:2511.06531.

Julia Kreutzer, Isaac Caswell, Lisa Wang3, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb1, Benoît Sagot1, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, and 33 others. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, Volume 10, page 50-72.

Eyo Mensah and Eyamba Mensah. 2014. The adaptation of english consonants by efik learners of english. English Language Teaching, 7(3).

Eyo O. Mensah and Vivian Afi Dzokoto. 2023. Melting intestines, red hearts, and scattering eyes: exploring embodiment in the efik feeling lexica.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Tajudeen Kolawole, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddee Hassan Muhammad, Salomon Kabongo, Salomey Osei, Sackey Freshia, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo1, Orevaoghene Ahia, Musie Meressa, Mofe Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, and 29 others. 2020. Participatory research for low-resourced machine translation: A case study in african languages. In Findings of the Association for Computational Linguistics: EMNLP 2020.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

P. Noah. 2004. Toward a more phonemic efik orthography. In O. Ndimele, editor, Language and Culture in Nigeria. A Festschrift for Okon Essien, pages 587-594. Emhai Press, Port Harcourt.

Elizabeth Akpanke Odey, Emmanuel E. Etta, Louis Ajom Edet, Ikike I. Ufford, Columba Apeh Apeh, James Ajang Aboh, Essien Udoka Edem, Alex Abang Ebu, Eni Eja Alobo, Miebaka Nabiebu, and Gabriel Etim-Ben Inyang. 2025. Efik cultural context in language acquisition: A comparative study of immersion versus traditional methods. Forum for Linguistic Studies, 7.

Offiong Ani Offiong and Stella Ansa. 2013. The efik language: A historical profile. Research in Humanities and Social Sciences, 3(6).

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, page 311-318.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, page 392-395.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. arXiv preprint arXiv:1706.03762.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mt5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, page 483-498. Association for Computational Linguistics.
