> Source text of "Pretraining Strategies using Monolingual and Parallel Data for Low-Resource Machine Translation" by Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo, https://aclanthology.org/2025.africanlp-1.6/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Pretraining Strategies using Monolingual and Parallel Data for Low-Resource Machine Translation

Idriss Nguepi Nguefack, Mara Finkelstein, Toadoum Sari Sakayo

**Affiliations**  
Idriss Nguepi Nguefack  
Mara Finkelstein  
Toadoum Sari Sakayo  
AIMS Senegal  
Google  
AIMS Senegal  
  
  


## Abstract

This research article examines the effectiveness of various pretraining strategies for developing machine translation models tailored to low-resource languages. Although this work considers several low-resource languages, including Afrikaans, Swahili, and Zulu, the translation model is specifically developed for Lingala, an under-resourced African language, building upon the pretraining approach introduced by Reid and Artetxe (2021), originally designed for high-resource languages. Through a series of comprehensive experiments, we explore different pretraining methodologies, including the integration of multiple languages and the use of both monolingual and parallel data during the pretraining phase. Our findings indicate that pretraining on multiple languages and leveraging both monolingual and parallel data significantly enhance translation quality. This study offers valuable insights into effective pretraining strategies for low-resource machine translation, helping to bridge the performance gap between high-resource and low-resource languages. The results contribute to the broader goal of developing more inclusive and accurate NLP models for marginalized communities and underrepresented populations. The code and datasets used in this study are publicly available to facilitate further research and ensure reproducibility, with the exception of certain data that may no longer be accessible due to changes in public availability.

## 1 Introduction

In recent years, pretraining techniques have gained significant popularity and transformed the field of natural language processing (NLP). Pretraining involves training a language model on a large corpus of text data, enabling it to learn general linguistic patterns and representations. The pretrained model can then be fine-tuned for specific downstream tasks, such as sentiment analysis, named entity recognition, or machine translation, leading to substantial performance improvements. While pretraining has shown remarkable success in high-resource languages like English, Spanish, and Chinese, applying these techniques to low-resource languages poses significant challenges. These languages often lack the extensive datasets required for effective pretraining, limiting the performance of NLP models.

Despite these challenges, researchers have actively explored various pretraining techniques tailored to low-resource languages (Costa-Jussà et al., 2022). These approaches include unsupervised and semi-supervised learning, transfer learning, and cross-lingual pretraining (Khoboko et al., 2025). Unsupervised methods leverage large amounts of unlabeled data to learn meaningful representations, while semi-supervised techniques enhance model performance by combining limited labeled data with abundant unlabeled data. Transfer learning involves pretraining a model on a high-resource language and fine-tuning it on a low-resource language, exploiting linguistic similarities (Zheng et al., 2021). Cross-lingual pretraining extends this concept by training models on multiple languages simultaneously, enabling them to learn shared representations.

These techniques hold great promise for advancing NLP in low-resource languages, which are often spoken by marginalized and underrepresented communities. Developing more effective pretraining strategies can help mitigate data scarcity and contribute to more accurate, inclusive, and culturally sensitive NLP models (Adebara et al., 2024). Ensuring that NLP technologies benefit all languages and communities, regardless of available resources, is a crucial step toward linguistic inclusivity (Okolo and Tano, 2024).

In this work, we evaluate the effectiveness of various pretraining techniques for low-resource languages, with a particular focus on Lingala, an under-resourced African language. To this end, we combined monolingual and parallel data, hypothesizing that this approach would yield the best results. We pretrained multiple models using methods described in Reid et al. (2021) and Reid and Artetxe (2021), which differ in the types of data used for pretraining. Specifically, we examine the impact of incorporating multiple languages and leveraging both monolingual and parallel data during pretraining. Finally, we evaluated these pretrained models by fine-tuning them on an English-Lingala sequence-to-sequence machine translation task. Our findings offer valuable insights into effective pretraining strategies for low-resource machine translation and contribute to the broader goal of developing more inclusive NLP technologies.

## 2 Related Work

Most previous studies on multilingual pretraining have primarily relied on monolingual data (Reid et al., 2021; Pires et al., 2019; Song et al., 2019; Liu et al., 2020). While foundational, this approach does not fully exploit the potential of parallel data. Several proposals have attempted to incorporate parallel data into encoder-only models by training two models simultaneously: one encoder-only model trained on the source language and one decoder-only model trained on the target language. During training, the encoder-only model generates hidden representations of the source sentences, which are then used to train the decoder-only model to generate target sentences (Lample and Conneau, 2019; Hu et al., 2020). Some approaches replace words based on a bilingual dictionary, similar to the dictionary denoising objective (Wu et al., 2019), while others use multilingual dictionaries but focus only on high-resource languages (Reid and Artetxe, 2021).

However, these methods often fail to effectively leverage the rich information in parallel data, particularly for low-resource languages. In contrast, sequence-to-sequence models provide a more flexible and natural way to integrate parallel data. Building on the work of Reid and Artetxe (2021), we incorporated parallel corpora into sequence-to-sequence pretraining by feeding concatenated parallel sentences to the encoder and applying different masking strategies. Unlike Reid and Artetxe (2021), our approach specifically targets low-resource languages while maintaining a similar methodology.

Recent advancements in multilingual pretraining have further improved the performance of NLP models for low-resource languages. For example, (Pires et al., 2019) demonstrated that multilingual BERT (mBERT) effectively captures cross-lingual representations, though their study primarily focused on high-resource languages. Similarly, (Song et al., 2019) introduced the MASS framework, which employs a masked sequence-to-sequence pretraining objective to enhance machine translation models. However, these studies did not extensively explore the integration of parallel data for low-resource languages.

Additionally, (Liu et al., 2020) proposed multilingual denoising pretraining for neural machine translation, highlighting the benefits of training on multiple languages. Their work underscored the importance of leveraging both monolingual and parallel data to improve translation quality. Building on these insights, our study extends these pretraining strategies to low-resource languages.

By integrating both monolingual and parallel data during pretraining, we aim to overcome the limitations of existing approaches and develop more effective strategies for low-resource machine translation. Our work contributes to the growing body of research on multilingual pretraining and provides valuable insights into the development of inclusive and accurate NLP models for underrepresented languages.

## 3 Problem

Despite significant advancements in natural language processing (NLP) and machine translation, the benefits of these technologies are not evenly distributed across all languages. High-resource languages, such as English, Spanish, and Chinese, have seen substantial improvements in translation quality and NLP applications due to the availability of large datasets and extensive research. However, low-resource languages, which are often spoken by marginalized communities and underrepresented populations, continue to lag behind (Costa-Jussà et al., 2022). This disparity poses significant challenges in various domains, including education, healthcare, and digital communication.

In the context of education, the lack of effective machine translation tools for low-resource languages creates a barrier to accessing educational materials and resources. Students and educators in regions where these languages are spoken often rely on materials in high-resource languages, which can hinder comprehension and learning outcomes. Enhancing machine translation for low-resource languages can facilitate the creation and dissemination of educational content in native languages (Steigerwald et al., 2022), thereby improving educational accessibility and effectiveness.

Moreover, in healthcare settings (Al Shamsi et al., 2020), accurate communication is crucial for diagnosing and treating patients. Language barriers can lead to miscommunication, misdiagnosis, and inadequate treatment. Machine translation tools tailored to low-resource languages can help bridge these gaps, ensuring that healthcare providers can effectively communicate with patients who speak these languages.

Additionally, the digital divide is exacerbated by the lack of support for low-resource languages in web-centric applications and technologies (Kreienbrinck et al., 2024). Users who speak these languages often face difficulties in accessing and interacting with digital content, which limits their participation in the global digital economy. By improving machine translation for low-resource languages, we can make digital platforms more inclusive and accessible to a broader range of users (Bella et al., 2023).

This research aims to address these challenges by exploring effective pre-training strategies for machine translation models tailored to low-resource languages. Specifically, we focus on Lingala, an under-resourced African language, and investigate the impact of incorporating multiple languages and both monolingual and parallel data during the pretraining phase. Our goal is to develop more accurate and inclusive NLP models that can enhance communication, education, and digital accessibility for speakers of low-resource languages. By doing so, we hope to contribute to the broader goal of reducing linguistic disparities and promoting equitable access to information and services.

## 4 Dataset

We utilized various datasets in our pretraining process for different models, including monolingual datasets (English, Lingala, Afrikaans, Swahili, and Zulu), as well as parallel datasets for fine-tuning. To provide a comprehensive summary of the data used for each language, please refer to Table 1 below. It should be noted that we use both monolingual and parallel data for pretraining, while for fine-tuning, only parallel data is used.

## 4.1 Data Source

We used both parallel and monolingual datasets in our study. Specifically, the parallel datasets were obtained from AfroMT (Reid et al., 2021), a comprehensive benchmark for African language translation. The monolingual datasets Afrikaans, English, Lingala, Swahili, and Zulu were sourced from the open-source CC-100 dataset, which provides a diverse collection of monolingual corpora for various languages. It is worth noting that some of this data may no longer be publicly available. The datasets originate from different sources and vary in size and the number of sentences per language, as detailed in Table 1.

## 4.2 Data Quality and Preprocessing

To ensure the robustness of our models, we applied several preprocessing steps to clean and augment the data. These steps included tokenization, normalization, and duplicate removal. Additionally, we addressed data imbalance, particularly for low-resource languages like Lingala, by employing techniques such as data augmentation and oversampling. These preprocessing steps were essential for improving the quality and consistency of the datasets used in our experiments.

## 4.3 Data Split

Based on the number of sentences per language shown in Table 1, we allocated 3,000 sentences each for testing and validation in the parallel data, with the remaining sentences used for training during both pretraining and fine-tuning. For the monolingual data, we designated 10% for testing, 10% for validation, and the remaining 80% for training in each language, but only during the pretraining phase. This data-splitting strategy ensured a balanced and representative dataset for both the pretraining and fine-tuning phases.

## 5 Models and Methods

This section presents the models and methodologies used in our study, with a focus on the pretraining and fine-tuning processes (see Figure 1). Our goal is to assess the effectiveness of various pretraining techniques and compare their impact on the performance of machine translation models for low-resource languages. Specifically, we pretrain our models on four African languages (Lingala, Afrikaans, Swahili, Zulu) and evaluate them on English-Lingala machine translation tasks.

p04-01.png

Table 1: Dataset Description

p04-02.png

Figure 1: Flowchart from pretraining to finetuning

## 5.1 Model Architectures

## 5.1.1 mBART Architecture

The mBART model (Liu et al., 2020) is a sequence-to-sequence denoising autoencoder pretrained on large-scale monolingual corpora spanning 25 languages. It employs a standard Transformer architecture with 12 encoder layers and 12 decoder layers, each featuring a hidden dimension of 1024 and 16 attention heads. The model is trained using a denoising objective, in which the input is corrupted by masking, deleting, or permuting tokens, and the model learns to reconstruct the original sequence. mBART has demonstrated strong performance in multilingual machine translation tasks, particularly in zero-shot and few-shot scenarios.

## 5.1.2 AfroBART Architecture

The AfroBART model (Reid et al., 2021) is a variant of the BART model specifically designed for African languages. It is pretrained on a combination of monolingual and parallel data from eight African languages, including Lingala. AfroBART employs a Transformer architecture similar to mBART but is adapted to the unique characteristics and data constraints of African languages. The model seeks to address the challenges of low-resource languages by leveraging multilingual pretraining and transfer learning techniques.

## 6 Hardware and Schedule

We pre-trained our models on a single machine equipped with two NVIDIA T4 GPUs, 32 vCPUs, and 120 GB of RAM, with each pretraining run taking approximately four days. Fine-tuning was conducted on a machine with one NVIDIA T4 GPU, 32 vCPUs, and 60 GB of RAM, requiring about one day to complete.

The computational resources used in this study were sufficient to efficiently handle both pretraining and fine-tuning. The NVIDIA T4 GPUs accelerated the training processes, enabling us to run multiple experiments within a reasonable time frame. Additionally, the ample RAM and vCPUs facilitated smooth execution, allowing us to process large datasets and train complex models without significant bottlenecks.

Pretraining was the most time-intensive phase, requiring up to five days for some experiments, particularly those involving multiple languages and large datasets. In contrast, fine-tuning was relatively faster, taking approximately one day to complete. This efficient use of computational resources and careful time management enabled a thorough evaluation of various pretraining strategies and their impact on machine translation performance for low-resource languages.

## 6.1 Pretraining

To better understand the impact of different data types on the pretraining strategy, we conducted multiple pretraining sessions, making minor modifications such as altering the type of data or the denoising task used. The details of these pretraining approaches are provided in the following sections.

## 6.1.1 First Pretraining

For the first experiment, we used only monolingual Lingala data from the AfroMT repository (Reid et al., 2021) (see the dataset description in Table 1). We tokenized all the data using SentencePiece (Kudo and Richardson, 2018), employing a multilingual vocabulary of 80k subwords.

We utilized the mBART implementation and the simple denoising task from the fairseq library (Ott et al., 2019) to train our models. Our setup included a Transformer-base architecture with a hidden dimension of 768, a feed forward size of 3072, and 6 layers for both the encoder and decoder. The maximum sequence length was set to 1024, and we trained our models with a batch size of 1024 for 100k iterations on a single NVIDIA T4 GPU, with 32 vCPUs and 60 GB of RAM. The training process lasted approximately 24 hours.

## 6.1.2 Second Pretraining

For this experiment, we used both the monolingual data of all languages, except English, for the denoising task and the parallel data of all languages for the translation task. This approach combined two tasks (denoising and translation) on two different types of data. While this method was proposed in (Reid and Artetxe, 2021), it focused primarily on high-resource languages; we applied the same approach but focused on low-resource languages.

Regarding the hyper-parameters, we used SentencePiece (Kudo and Richardson, 2018) to tokenize all the data, employing a multilingual vocabulary of 80K sub-words. We also used the mBART implementation from the fairseq2 (Ott et al., 2019) library to train our model. Our configuration included a Transformer-based architecture with a hidden dimension of 768, a feed forward size of 3072, and 6 layers for both the encoder and decoder. The maximum sequence length was set to 1024, and we trained our model with a batch size of 1024 for 100K iterations. The model contained approximately 162 million parameters and the training lasted 4 days.

## 6.1.3 Third Pretraining

For this experiment, we used monolingual data from all languages (Afrikaans, English, Lingala, Swahili and Zulu) for the denoising task, as well as parallel data from all languages (English-Lingala, English-Afrikaans, English-Swahili, and English-Zulu) for the translation task. This experiment combined two pretraining tasks (denoising and translation) using two different types of data (monolingual and parallel). It is worth noting that we selected a random sample of 10MB of monolingual data from the English language. By incorporating all languages in this phase, we aimed to achieve a more permanent model.

Regarding the hyper-parameters, we used the same configuration as in the previous experiment. The model had approximately 162 million parameters, and training lasted for 5 days. We later resumed this experiment with the same configuration but increased the English data from 10MB to 112MB.

## 6.1.4 Fourth Pretraining

We conducted a fourth experiment in which we used only the parallel and monolingual data of two languages, English and Lingala. It should be noted that we used the same tasks and hyper-parameters as in the previous experiment. Regarding pre-training time, it took about two days.

## 6.2 Finetuning

This section summarizes the various fine-tuning experiments we conducted on existing models, including those we pre-trained ourselves. We utilized the parallel data described in Table 1 to fine-tune all pre-trained models, with a primary focus on machine translation between English and Lingala.

As a baseline, we started by fine-tuning the mBART (Liu et al., 2020) model, which is pretrained on 25 high-resource languages but does not include Lingala. Next, we fine-tuned the AfroBART (Reid et al., 2021) model, which is pretrained solely on low-resource monolingual data, including Lingala. Finally, we proceeded to fine-tune our own pre-trained models.

We evaluated the system outputs using two automatic evaluation metrics: detokenized BLEU (Papineni et al., 2002) and chrF (Popović, 2015). While BLEU is a standard metric for machine translation, we use chrF to measure performance at the character level, given the morphological richness of the languages in the AfroMT benchmark. Both metrics were calculated using the SacreBLEU library.

## 7 Results and Discussion

As shown in Table 2, we performed fine-tuning on five pretrained models with highly varied structures. We used the mBART and AfroBART models as starting points to train an automatic translation model from English to Lingala. Evaluation of this model showed that AfroBART outperforms mBART in terms of both BLEU and chrF scores. This can be explained by the fact that the monolingual data used to pretrain AfroBART includes Lingala, the target language of the translation, whereas mBART is pretrained only on high-resource languages.

The BLEU and chrF scores of Experiment 1 are significantly lower than those of mBART and AfroBART. This can be attributed to the fact that the data used to pretrain our experimental model consisted solely of monolingual data from a single language (Lingala), while mBART is pretrained on 25 languages, and AfroBART is trained on 8 African languages, including Lingala. Therefore, we can reasonably conclude that pretraining on multiple languages positively impacts the performance of the resulting translation model.

The scores obtained from the evaluation of the model in Experiment 1 led us to consider another approach that involved using both monolingual and parallel data during the pretraining phase. This approach resulted in a gain of 2 BLEU points and 2 chrF points compared to Experiment 1. Therefore, we can confidently state that the strategy used in this experiment is more beneficial in terms of both BLEU and chrF scores compared to Experiment 1.

We conducted an additional experiment in which we introduced a 10 MB random sample of monolingual English data. This resulted in notably low scores, as shown in Table 2. Subsequently, we increased the size of the English monolingual data to 112 MB, which led to a gain of 4 BLEU points and 3 chrF points.

Finally, we conducted a final experiment using only the parallel and monolingual data of English and Lingala. We observed a significant decrease in both the BLEU and chrF scores, as shown in Table 2. From this, we can affirm that pretraining a model that includes other African languages is more effective than pretraining a model solely on the source and target languages.

## 8 Conclusion

In conclusion, our study aimed to investigate pretraining strategies for machine translation models using low-resource languages. We conducted a series of experiments, gradually introducing monolingual and parallel data to pretrained models.

We first fine-tuned a pretrained model using only parallel data from the source and target languages. Next, we added monolingual data to the pretraining process, which resulted in a significant improvement in the model's BLEU and chrF scores.

Then, we introduced a random sample of English monolingual data, which led to very low scores. However, when we increased the size of the English monolingual data, we observed a notable improvement in the model's translation performance.

Finally, we conducted an experiment using parallel and monolingual data from both English and Lingala. We observed a decrease in BLEU and chrF scores. However, when we pretrained the model using multiple African languages, including the low-resource language, we saw a positive impact on translation performance. Our study underscores the importance of considering pretraining strategies for low-resource languages in machine translation.

It is worth noting that the pretraining approach we used was introduced by Reid and Artetxe (2021), but it originally focused solely on high-resource languages. Our study demonstrates that this approach can also be beneficial for low-resource languages. Interestingly, mBART, which was not pretrained on any African languages, still outperformed our multilingual pretraining setup in some cases. While the scores were close, mBART performed slightly better, which may be attributed to its larger model size, more extensive pretraining on high-quality data, or architectural advantages. This suggests that pretraining on high-resource languages may still offer transferable benefits to low-resource scenarios. Future research in this area can explore different pretraining techniques and incorporate more linguistic knowledge to further improve the performance of machine translation models for low-resource languages.

p07-01.png

Table 2: Finetuning on top of English and Lingala

## Limitations

Despite the valuable insights gained from this study, there are several limitations to consider. The availability and quality of data for low-resource languages, such as Lingala, significantly impact the effectiveness of the pretraining strategies. Additionally, the findings may not generalize to all low-resource languages due to linguistic differences. Computational resources required for pretraining and fine-tuning can also be prohibitive, and the reliance on BLEU and chrF scores may not fully capture translation quality, especially for morphologically rich languages. Future work should explore more diverse data sources and evaluation methods, such as human evaluation, to better address these challenges.

## 9 Acknowledgments

We would like to extend our heartfelt appreciation to the African Institute for Mathematical Sciences (AIMS) and the African Master's of Machine Intelligence (AMMI) program. Their unwavering support and provision of top-notch machine learning training have been instrumental in the success of our project. We are truly grateful for their guidance and assistance throughout this endeavor.

In addition, we would like to express our deep gratitude to Google for generously granting us access to the Google Cloud Platform (GCP). This invaluable resource enabled us to conduct our experiments with utmost efficiency and effectiveness. We recognize the significant contribution that this grant has made to our research.

Furthermore, we would like to extend a special acknowledgment to the dedicated AMMI staff. Their exceptional assistance and unwavering support have been invaluable to us. Their expertise and commitment have played a crucial role in the development and execution of our project.

## Notes

1 https://github.com/nguepigit2020/Project1.git

2 https://github.com/facebookresearch/fairseq

## References

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. arXiv preprint arXiv:2401.01053.

Hilal Al Shamsi, Abdullah G Almutairi, Sulaiman Al Mashrafi, and Talib Al Kalbani. 2020. Implications of language barriers for healthcare: a systematic review. Oman medical journal, 35(2):e122.

Gábor Bella, Paula Helm, Gertraud Koch, and Fausto Giunchiglia. 2023. Towards bridging the digital language divide. arXiv preprint arXiv:2307.13405.

Marta R Costa-Jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, et al. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Junjie Hu, Melvin Johnson, Orhan Firat, Aditya Siddhant, and Graham Neubig. 2020. Explicit alignment objectives for multilingual bidirectional encoders. arXiv preprint arXiv:2010.07972.

Pitso Walter Khoboko, Vukosi Marivate, and Joseph Sefara. 2025. Optimizing translation for low-resource languages: Efficient fine-tuning with custom prompt engineering in large language models. Machine Learning with Applications, page 100649.

Annika Kreienbrinck, Saskia Hanft-Robert, and Mike Mösko. 2024. Usability of technological tools to overcome language barriers in health care: a scoping review protocol. BMJ open, 14(3):e079814.

Taku Kudo and John Richardson. 2018. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226.

Guillaume Lample and Alexis Conneau. 2019. Cross-lingual language model pretraining. arXiv preprint arXiv:1901.07291.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Chinasa T Okolo and Marie Tano. 2024. Closing the gap: A call for more inclusive language technologies.

Myle Ott, Sergey Edunov, Alexei Baevski, Angela Fan, Sam Gross, Nathan Ng, David Grangier, and Michael Auli. 2019. fairseq: A fast, extensible toolkit for sequence modeling. arXiv preprint arXiv:1904.01038.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics, pages 311–318.

Telmo Pires, Eva Schlinger, and Dan Garrette. 2019. How multilingual is multilingual bert? arXiv preprint arXiv:1906.01502.

Maja Popović. 2015. chrf: character n-gram f-score for automatic mt evaluation. In Proceedings of the tenth workshop on statistical machine translation, pages 392–395.

Machel Reid and Mikel Artetxe. 2021. Paradise: Exploiting parallel data for multilingual sequence-to-sequence pretraining. arXiv preprint arXiv:2108.01887.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. Afromt: Pretraining strategies and reproducible benchmarks for translation of 8 african languages. arXiv preprint arXiv:2109.04715.

Kaitao Song, Xu Tan, Tao Qin, Jianfeng Lu, and Tie-Yan Liu. 2019. Mass: Masked sequence to sequence pre-training for language generation. arXiv preprint arXiv:1905.02450.

Emma Steigerwald, Valeria Ramírez-Castañeda, Débora YC Brandt, András Báldi, Julie Teresa Shapiro, Lynne Bowker, and Rebecca D Tarvin. 2022. Overcoming language barriers in academia: Machine translation tools and a vision for a multilingual future. BioScience, 72(10):988–998.

Shijie Wu, Alexis Conneau, Haoran Li, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Emerging cross-lingual structure in pretrained language models. arXiv preprint arXiv:1911.01464.

Francis Zheng, Machel Reid, Edison Marrese-Taylor, and Yutaka Matsuo. 2021. Low-resource machine translation using cross-lingual language model pretraining. In Proceedings of the First Workshop on Natural Language Processing for Indigenous Languages of the Americas, pages 234–240.
