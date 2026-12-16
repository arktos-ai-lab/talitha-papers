> Source text of "AfriCaption: Establishing a New Paradigm for Image Captioning in African Languages" by Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova, https://aclanthology.org/2026.africanlp-main.5/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AFRICAPTION: Establishing a New Paradigm for Image Captioning in African Languages

Mardiyyah Oduwole, Prince Mireku, Fatimo Adebanjo, Oluwatosin Olajide, Mahi Aminu Aliyu, Jekaterina Novikova

**Affiliations**  
Mardiyyah Oduwole1*  
Prince Mireku1,2*  
Fatimo Adebanjo1†  
Oluwatosin Olajide1† Mahi Aminu Aliyu1,3  
Jekaterina Novikova1‡  
1ML Collective  
2Ashesi University  
3Abubakar Tafawa Balewa University  


## Abstract

Multimodal AI research has overwhelmingly focused on high-resource languages, hindering the democratization of advancements in the field. To address this, we present AfriCaption, a comprehensive framework for multilingual image captioning in 20 African languages and our contributions are threefold: (i) a curated dataset built on Flickr8k, featuring semantically aligned captions generated via a context-aware selection and translation process; (ii) a dynamic, context-preserving pipeline that ensures ongoing quality through model ensembling and adaptive substitution; and (iii) the AfriCaption model, a 0.5B parameter vision-to-text architecture that integrates SigLIP and NLLB200 for caption generation across underrepresented languages. This unified framework ensures ongoing data quality and establishes the first scalable image-captioning resource for under-represented African languages, laying the groundwork for truly inclusive multimodal AI.

## 1 Introduction

The digital divide in multimodal AI is starkly evident, with most advancements centered around a selected few Western languages, leaving non-Western languages, especially African languages, underrepresented (Longpre et al., 2024). This under-representation perpetuates a cycle of exclusion, where machine learning systems fail to generalize to global contexts and perform poorly for speakers of low-resource languages, creating a barrier to inclusive AI development.

Datasets and models have both been two strong pillars of machine learning since its inception, where the performance of a good model stems not only from its architecture or training hyperparameters but also from the foundational dataset on which it is trained.

Early benchmark datasets such as ImageNet (Deng et al., 2009) revolutionized computer vision by providing large-scale annotated images, enabling the development of deep learning models. Similarly, MS COCO (Lin et al., 2014), Flickr8k (Hodosh et al., 2013), and Visual Genome (Krishna et al., 2016) provided diverse image-text pairings, facilitating advancements in vision-language tasks like image captioning and visual question-answering. However, these datasets are overwhelmingly monolingual, primarily in English, reflecting an inherent bias in AI research (Gebru et al., 2018). The consequence of this linguistic homogeneity is a failure to generalize AI models across non-Western contexts, limiting their usability and fairness (Bender et al., 2021).

To this end, we introduce AFRICAPTION: an image captioning model and dataset for African languages. AFRICAPTION provides an image-text pair dataset and an image captioning model that, in addition to English, covers 20 African languages, spanning across several language families and regions. To the best of our knowledge, this is the first image captioning model and curated caption corpus of this scale built for African languages. The key contributions of our work include:

The AFRICAPTION dataset containing diversified multilingual captions: We create a corpus of human-readable captions in linguistically diverse African languages, including Igbo, Hausa, Ewe, Yoruba, Luganda, Kinyarwanda, and others spanning Afro-Asiatic, Niger-Congo, and Nilo-Saharan families. AFRICAPTION addresses the lack of coverage for low-resource African languages, creating opportunities to train and evaluate models while ensuring linguistic AI representation (Section 5).

p02-01.png

Figure 1: The context-preserving adaptive pipeline, ensuring continuous improvement and high data quality.

Context-preserving pipeline: We present a novel caption translation process to ensure the African language captions remain faithful to the image semantics (Figure 1 and Section 4).

The AFRICAPTION image captioning model: We introduce the first image captioning model designed to generate captions in a wide range of African languages. It is the first to support image captioning for the majority of the 20 African languages covered in our dataset. The model aligns a vision encoder (SIGLIP) with a multilingual text decoder (NLLB) to produce captions across these languages (Section 6).

With this work, we hope to broaden the scope of research and democratise AI, ensuring that cutting-edge technologies benefit a global community rather than just speakers of high-resource languages.

## 2 Related Work

Recent efforts have sought to address the under-representation of diverse languages in multimodal AI. A prime example is OpenAI's CLIP model (Radford et al., 2021), which aligns text and images using large-scale datasets primarily in high-resource languages such as english. While CLIP has demonstrated impressive zero-shot learning capabilities, it struggles to generalize across diverse linguistic contexts, particularly for underrepresented languages, such as those spoken across Africa. Similarly, multilingual models such as mBERT (Devlin et al., 2019), XLM-R (Conneau et al., 2020), and M2M-100 (Fan et al., 2020; Schwenk et al., 2019; El-Kishky et al., 2019) have demonstrated the feasibility of training AI systems across multiple languages, but their reliance on textual corpora that often exclude low-resource languages results in suboptimal performance for African languages (Kakwani et al., 2020).

One of the more recent efforts to bridge this gap is AViLaMa (Team, 2024), a large open-source text-vision alignment pre-training model specifically targeting African languages. AViLaMa integrates supervision from several African languages, including Swahili, Hausa, Yoruba, Igbo, Zulu, Shona, Arabic, and Amharic, alongside Western languages, such as English, French, and Portuguese.

Despite these advancements, a key limitation remains: many of these datasets and models focus heavily on a small subset of widely spoken African languages, often neglecting lower-resource languages that are equally important for the democratization of AI. Additionally, many multimodal models primarily focus on text-vision alignment without addressing the full spectrum of African linguistic diversity in image captioning and other multimodal settings. Although datasets like Multi30k (Elliott et al., 2016) and the CrissCrossed Captions Dataset (CxC) (Parekh et al., 2020) have expanded multilingual representation, they still lack sufficient African language inclusion.

In our work, we aim to contribute to the inclusion of African languages in the advances in the multimodal domain by introducing AFRICAPTION, the first image captioning model and dataset that broadens the linguistic spectrum and includes 20 African languages. This ensures a wider representation, particularly for under-represented languages. Unlike previous efforts that focus solely on text-vision alignment, our dataset integrates both text and image pairs from the well-known Flickr8k dataset (Hodosh et al., 2013), and our model integrates SigLIP's (Zhai et al., 2023) vision encoder with NLLB's decoder (Costa-Jussà et al., 2022), providing a richer multimodal resource. We also prioritize and linguistic inclusivity by ensuring captions are contextually relevant to each language, fostering nuanced interactions with diverse linguistic groups. We aim to facilitate research in multilingual multimodal AI for low-resource languages and enable models to generalize better across different languages, contributing to a more inclusive global AI landscape.

## 3 Background

Africa is one of the most linguistically diverse regions in the world. Estimates suggest that the continent is home to between 1,500 and 2,000 distinct languages (Simons and Fennig, 2022)<sup>1</sup>. These languages span several major families, including Niger-Congo, Afro-Asiatic, Nilo-Saharan, and Khoisan, and exhibit a wide range of morphological structures. In many African languages, particularly within the Afro-Asiatic and Niger-Congo families, the morphology can be highly complex.

Many African languages remain absent from the corpora despite being spoken by tens of millions and this has led to the challenge of the significant gap in machine learning (ML) resources. For example, while languages like Yoruba, Hausa, and Igbo, which collectively have speaker populations ranging from approximately 20 to 50 million, are included in some ML datasets, the vast majority of Africa's languages receive little or no attention (Toure, 2025; EqualyzAI, 2025).

## 3.1 Harms of Misrepresentation

The under-representation of African languages in ML datasets and models has significant technical and societal consequences. From a technical perspective, models trained predominantly on high-resource languages fail to generalize to the unique grammatical structures and contexts inherent to many African languages. This can lead to degraded performance, misinterpretation of idiomatic expressions, and ultimately, erroneous outputs when these models are applied in real-world settings. The issue is compounded by the morphological complexity of many African languages, which demands tailored linguistic models that can capture inflectional nuances and tonal variations (Kandybowicz et al., 2018). The harms, however, extend far beyond technical inadequacies. When languages spoken by millions are marginalized in AI research, speakers of these languages are effectively excluded from the benefits of modern technology.

## 4 Context-Preserving Pipeline

A dedicated and reliable system for obtaining quality data in the context of African NLP is a rarely explored topic. This is a result of some MTs performing better in some languages and poorly in others. To this end, we develop a simple and effective pipeline (Figure 1) that ensures data quality and continual updates through a method of model ensembling and substitution.

We start by using the Flickr8k dataset (Hodosh et al., 2013) as input to several publicly available machine translation (MT) models and build a cascade of ensembles where each model is capable of translating at least one African language. We generate and evaluate similarities between embeddings using language-agnostic BERT (LaBSE)(Feng et al., 2020), compared to other methods like back-translation from the target language to English, eliminates the need for computationally expensive resources.

For languages supported by multiple models, we measure the cosine similarity between their translations and retain the version with the highest score in the final dataset. To ensure ongoing quality, we introduce a dynamic replacement mechanism: when newer models outperform previous ones, that is, yielding higher similarity scores, the corresponding translations are updated accordingly. The novelty of our approach lies in the flexibility of our framework, which allows swapping target language translations when better-performing models become available, ensuring continuous improvement without compromising data integrity.

As a final step to ensure the quality of the dataset, we used heuristic filters to filter out suspicious translations. Inspired by the prior work on unified text-to-text transformer (Raffel et al., 2020) and work on developing heuristic filters through data inspection (Penedo et al., 2025), we devise a mechanism to select close to accurate translations.We implement a method of manually inspecting and eliminating translations that fall below a set threshold. From observation in translated languages, manual human evaluation in a sample revealed translations that adequately describe an image without loss of context, had cosine similarity scores above 0.53. We then used this as the threshold to select quality translations.

p04-01.png

Table 1: Comparison of multilingual image-text datasets with respect to African language coverage. AFRICAPTION (Ours) is the only dataset to explicitly support 20 African languages, providing broader coverage than existing benchmarks.

For our dataset, the final collection D consists of translations t such that the similarity score d(t) lies in the interval [0.53, 0.98]:

p04-02.png

This method allows for data quality assurance even for languages with limited access to human evaluators, which is crucial for creating datasets of under-represented languages with low resources.

## 5 AFRICAPTION Dataset

## 5.1 Data Selection and Translation

The Flickr8k dataset, which consists of 8,000 images, each accompanied by five human-generated captions, was chosen particularly for its dense captions upon human review of a few samples.

Caption Selection To compress the dataset to as minimal as possible, a single caption had to be selected among the five to represent a single image. We assume that the best captions will have semantic similarities when compared with each other. We compute a cosine similarity score between all the pairs of captions, and the caption with the highest score is selected in order to avoid potential biases inherent in any singular selection method. In order to ensure preservation of context, which is vital for multilingual tasks, we utilize the pre-trained Sentence-BERT model from the sentence transformer (Reimers and Gurevych, 2019) to generate vector representations of the captions.

Translation Process Leveraging the individual translation capability of multiple machine translators, we experimented with SoTA models that support African languages, proven by literature to have a par performance. Our experiment utilized NLLB200 (Team et al., 2022), M2M100 (Fan et al., 2020) and Azure Translate (Microsoft, 2023), of which the first two are publicly available models.

## 5.2 Quality Assurance

To assess the quality of translations in AFRICAPTION, we adopted a two-pronged approach: (1) an automated similarity evaluation using a back-translation method and (2) a human evaluation to ensure contextual fidelity.

Automatic Evaluation The automatic process leveraged a back-translation strategy using the NLLB200 (Team et al., 2022) MT model. We translated captions from English to target languages and then back to English. The cosine similarity score between the original caption and the back-translated caption was calculated between the embeddings of both the original and translated captions. To preserve context, embeddings were generated using the Sentence-BERT model as described in our caption selection process 5.1.

Human Evaluation To complement automatic evaluation, we conducted a human evaluation study on four languages: Yoruba, Igbo, Hausa, and Ewe. We chose these languages based on proximity to communities where these languages are spoken and to cover a mix of high vs. low-resource scenarios. Yoruba and Hausa are widely spoken and have relatively better MT support (we used Azure and NLLB for Yoruba, NLLB for Hausa), whereas Igbo and Ewe are less supported (both used NLLB; Ewe is especially low-resource).

We gathered responses from native speakers of these languages. In total, 102 Yoruba, 38 Igbo, 37 Hausa, and 2 Ewe ratings were collected. We removed a small number of responses that were obviously invalid (e.g., respondents giving all 1's or all 10's without variation, which we suspected was not genuine).

## 5.3 Results

Table 2 shows our effort to evaluate automatic translations using BLEU, which are commonly applied metrics in MTs (Papineni et al., 2002; Popović, 2015). Although these metrics capture broad quality trends, we observe considerable variance in translation quality across languages when evaluated using BLEU (some languages score relatively high while others remain lower). A key factor is that many MT systems perform better in the forward direction (Eng → target) than in reverse (target → Eng). Consequently, our back-translation approach may yield artificially low scores, especially for morphologically complex or extremely low-resource languages (Graham et al., 2019). We therefore complement BLEU with semantic similarity checks and human evaluations for a more robust quality assessment.

p05-01.png

Table 2: BLEU scores for the AfriCaption dataset across 20 African languages. Language codes follow ISO 639-3 standards.

Analysis on Human Evaluation We found Yoruba to have the highest quality of translation based on human evaluation, Hausa being the worst, and Igbo and Ewe intermediate (Figure 3, left). The standard deviation of scores was about 2.5-3.0 for all, showing quite a spread of opinions or varying quality across different captions.

Yoruba demonstrated the highest consistency, with an average ICC of 0.68 (moderate agreement). Igbo and Hausa showed lower agreement, with ICCs of 0.52 and 0.41, respectively. Categorical agreement mirrored ICC trends. Yoruba achieved Fleiss' kappa κ = 0.32 (moderate), while Igbo and Hausa scored κ = 0.32 and κ = 0.32, respectively.

The moderate agreement for Yoruba aligns with its relatively robust machine translation (MT) pipelines (NLLB and Azure Translate) and syntactic simplicity. For instance, the phrase "red-seated swing" translated smoothly as "ìyípadà ìjókòó pupa" (Yoruba), receiving 78% excellent ratings. In contrast, Hausa's low agreement correlates with grammatical errors (e.g., "kayaks" mistranslated as "teku," a general term for "sea") and limited MT training data (Costa-Jussa et al., 2022). Igbo's bimodal scores likely stem from inconsistent handling of idiomatic phrases, such as "taking a swing" translated literally as "ewere swing" (Igbo), which 41% of raters deemed Poor.

Yoruba translation misinterpreted "taking a swing"; a tricky idiom, leading to confusion. Similarly in Hausa, "Three people participate in rock climbing." received a low 4.4 average; the Hausa translation apparently lost the idea of "rock climbing" (perhaps translating literally in a strange way). On the other hand, Hausa raters gave 8.6 on average to "Women walking down the street.", indicating that simple captions were handled well. Igbo showed a polarized trend: several captions were rated very high (∼8.0-8.3) but a few were low (∼4.6-5.4). This suggests the Igbo MT sometimes produced excellent results and sometimes failed, perhaps due to inconsistent training data coverage for certain vocabulary. Ewe data is too sparse to draw strong conclusions, but interestingly, the two Ewe evaluators disagreed on many items (one gave much lower scores than the other), reflecting subjectivity or possibly differences in dialec. The human evaluation performed validates that AFRICAPTION machine-translated captions are generally understandable and contextually relevant, though not flawless. They provide a realistic testbed: models trained on or evaluated against these captions will encounter some "noise" or errors as evidenced in our model's output.

## 6 AFRICAPTION Model

AFRICAPTION model is a vision-encoder-textdecoder model that integrates a pre-trained vision encoder with a pre-trained sequence-to-sequence language model's decoder (Figure 2), designed specifically for multilingual image captioning in low-resource African languages. Given an input image and a designated language code, AFRICAPTION generates captions autoregressively, producing text in the specified target language. Our model is capable of generating captions in up to 20 African languages listed in Section 5, thereby addressing a critical gap in image captioning for low-resource languages. AFRICAPTION consists of three components: SigLIP's Vision Encoder, NLLB Decoder and a linear projector.

## 6.1 Encoder

For our vision encoder, we use the publicly available multilingual variant of SigLIP's (Zhai et al., 2023) image encoder, which is tailored to support multiple languages. This model employs sigmoid loss instead of softmax loss for contrastive pre-training of image-text pairs, demonstrating state-of-the-art performance, particularly given its small size

p06-01.png

Table 3: Translation quality across languages measured by BLEU and ChrF++ scores. Language codes (e.g., amh for Amharic, afr for Afrikaans, etc.) follow ISO 639-3 standards. Full language definitions are provided in Appendix 6.

p06-02.png

Figure 2: AFRICAPTION model architecture.

## 6.2 Decoder

For our text decoder, we use the publicly available NLLB (Costa-Jussà et al., 2022) checkpoint, which covers 200 of the world's spoken languages (20 of which AFRICAPTION focuses on). In our setup, the NLLB decoder generates a sequence of wordpiece tokens conditioned on the visual features extracted by the SigLIP encoder. The NLLB decoder produces output sequentially and employs an attention masking mechanism that restricts each generated token to attend only to previously generated tokens, thereby ensuring an autoregressive generation process. NLLB's tokenizer handles language-specific tokenization.

## 6.3 Vision-Encoder-Text-Decoder Integration

The image encoder and text decoder are integrated using a modified version of Hugging Face's VisionEncoderDecoderModel class. The visual features produced by the encoder are projected to match the decoder's hidden size, ensuring compatibility when performing encoder-decoder cross-attention. During training, the model prepares the decoder's input by shifting the target sequence to the right-ensuring that each output token only attends to preceding tokens, as required in sequence-to-sequence learning. Finally, an lm_head linear layer is applied to project the decoder's hidden states to the size of the vocabulary, and a softmax function produces the probability distribution over the target tokens. This design allows for seamless encoder-decoder cross-attention and end-to-end training, and it is relevant for our task of choosing, image captioning.

## 6.4 Training

The training of AFRICAPTION follows a two-stage fine-tuning training technique, which we detail in this section.

Stage 0: Selective layer pre-training Firstly, we take the publicly available checkpoints of the pre-trained models off-the-shelf and integrate them using a custom Hugging Face Vision-Encoder-TextDecoder class to include an LM Head at the final layer of the NLLB decoder (Costa-Jussà et al., 2022). We train the last layer of the vision encoder model along with the linear projection layer with the aim of aligning the image and text modalities. SigLIP (Zhai et al., 2023) traditionally uses an encoder language model; however, most language models with African language translation capabilities are either decoder-only transformers or encoder-decoder language models. We opt for the NLLB decoder, as it has decent African language translation capabilities compared to other multilingual language models. We train for 40 epochs, using an lr of 2.0e-5 and a batch size of 16 on an L4 GPU.

Stage 1: Multimodal Pre-training In this stage, we pretrain the resulting model from Stage 1 for the image captioning task. The goal is to have a model that has acquired image captioning skills and be able to generate correct image captions in 20 African languages. We do not freeze any layer in our models like we did in the first stage. It is common practice to keep the image encoder frozen during this stage due to findings in LiT [132], reporting multimodal tuning of pre-trained image encoders degrading their representations. Studies like CapPa (Tschannen et al., 2023) and (Wan et al., 2024) have shown that captioning tasks can provide valuable signals to image encoders, allowing them to learn spatial and relational understanding capabilities that contrastive models like CLIP or SigLIP typically lack. Hence, we do not freeze the image encoder. We use a slow linear warm-up for our learning rate and an inverse root decay after the warm-up phase, which helps to first stabilize training (via warm-up) and then maintain a slowly decreasing learning rate to allow the model to train its parameters over time. We train for 30 epochs using an lr of 2.0e-5 and a batch size of 16 on an L4 GPU.

## 6.5 Results and Analysis

The model demonstrated steady improvement across training epochs, as evidenced by the progressive reduction in both training loss and validation loss, indicating an overall improvement in model confidence and generalization.

p07-01.png

Table 4: Performance Comparison between Pangea and AFRICAPTION per language.

Table 4 presents a performance comparison between the AFRICAPTION model and Pangea model, a state-of-the-art, open-weight, multilingual multimodal model across BLEU, CIDEr, and SPICE metrics. Table 5 shows our models' output and it effectively captures the context of the images and generates complete sentences. In some instances, it produces words that are semantically similar to those in the ground truth captions, while in others, it omits one or two words within the caption. For the English translations, we highlight missed or unrelated words in red, indicating that they do not align with the image or the ground truth caption. Words that are contextually similar such as verb tense variations (e.g., a present-tense verb in the ground truth appearing in past tense in the model's output) are marked in yellow to reflect their near-equivalence in meaning.

## 7 Discussion

Our results show that the model is capable of generating image captions in a variety of African languages, achieving high-quality outputs in some cases while facing challenges in others. It consistently outperforms the Pangea model across the two overlapping languages; see the detailed table in Table 4. However, performance still varies, revealing broader limitations in existing tools for African language processing. These findings underscore the ongoing need for more robust multilingual AI systems, particularly for low-resource settings.

A key factor contributing to this disparity is the uneven representation of African languages in current "massively multilingual" MT models. Languages like Hausa and Yoruba, which have a relatively stronger digital presence and were likely better represented in training data, yielded better results compared to languages like Ewe or Dinka. This suggests that not all African languages benefit equally from such models, reinforcing the need for more inclusive and balanced training datasets. This raises an important question: can we bootstrap better translations by leveraging closely related languages? For example, the strong performance in Luganda, a Bantu language, suggests the potential to improve captions for other Bantu languages like Zulu or Xhosa if extended to those languages. Our dataset provides a benchmark for such explorations, offering a foundation for testing fine-tuned MT models on captioning tasks across diverse African languages.

## 8 Conclusion

We introduced AFRICAPTION, a family of the multilingual multimodal model that generates image captions in 20 African languages and the dataset that consists of 8k image-text samples in 20 African languages and English. Together, the model and dataset address the problem of exclusion of African languages in the vision-language domain, laying the foundation for broader inclusivity in multimodal AI. AfriCaption serves as a foundation for future research in multilingual image captioning and multimodal learning. We make our dataset and model available publicly on hugging face and we hope this spurs the development of more inclusive AI models that can understand and caption images in the languages spoken by the different communities in Africa.

Moving forward, we plan to adopt a participatory approach, similar to Masakhane, to refine and validate captions. We also advocate incorporating culturally specific imagery and descriptions to ensure models resonate with diverse African contexts. Ultimately, AFRICaption is a pivotal step toward bridging the multimodal resource gap and fostering equitable, multilingual AI systems.

## 9 Limitations

While AFRICAPTION significantly advances multilingual AI inclusivity, it also highlights systemic gaps in low-resource language research. Translation quality remains uneven, for example, Yoruba outperforms languages like Hausa, Ewe, or Dinka due to richer digital representation, and standard back-translation evaluation metrics (e.g., BLEU) often miss semantic nuances in morphologically complex languages. Furthermore, limited community involvement in human evaluation may overlook subtle, culturally nuanced errors.

Beyond these methodological gaps, this work also lacks cultural awareness. While our dataset and models represent a step toward enabling image captioning in African languages for basic daily conversations, they do not yet capture the deeper cultural context embedded in language use, such as idiomatic expressions, social norms, or culturally specific references. Future iterations of this work would benefit from stronger integration of cultural perspectives, ensuring that captions reflect not only linguistic accuracy but also the lived realities of African communities.

## Notes

* Equal contribution.

† Equal contribution.

‡ Supervisor.

1 The Ethnologue reports a similar range, though numbers vary with new surveys.

## References

Emily M. Bender, Timnit Gebru, Angelina McMillanMajor, and Shmargaret Shmitchell. 2021. On the dangers of stochastic parrots: Can language models be too big? . In Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, FAccT '21, page 610-623, New York, NY, USA. Association for Computing Machinery.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. Preprint, arXiv:1911.02116.

Marta R Costa-Jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, and 1 others. 2022. No language left behind: Scaling human-centered machine translation. arXiv preprint arXiv:2207.04672.

Jia Deng, Wei Dong, Richard Socher, Li-Jia Li, Kai Li, and Li Fei-Fei. 2009. Imagenet: A large-scale hierarchical image database. In 2009 IEEE Conference on Computer Vision and Pattern Recognition, pages 248-255.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171-4186. Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco Guzman, and Philipp Koehn. 2019. A massive collection of cross-lingual web-document pairs. arXiv preprint arXiv:1911.06154.

Desmond Elliott, Stella Frank, Khalil Sima'an, and Lucia Specia. 2016. Multi30k: Multilingual english-german image descriptions. CoRR, abs/1605.00459.

EqualyzAI. 2025. Training language models (llms) for low-resource african languages.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Edouard Grave, Michael Auli, and Armand Joulin. 2020. Beyond english-centric multilingual machine translation. Preprint, arXiv:2010.11125.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2020. Language-agnostic bert sentence embedding. arXiv preprint arXiv:2007.01852.

Timnit Gebru, Jamie Morgenstern, Briana Vecchione, Jennifer Wortman Vaughan, Hanna M. Wallach, Hal Daumé III, and Kate Crawford. 2018. Datasheets for datasets. CoRR, abs/1803.09010.

Yvette Graham, Barry Haddow, and Philipp Koehn. 2019. Translationese in machine translation evaluation. Preprint, arXiv:1906.09833.

Micah Hodosh, Peter Young, and Julia Hockenmaier. 2013. Framing image description as a ranking task: Data, models and evaluation metrics. Journal of Artificial Intelligence Research, 47:853-899.

Divyanshu Kakwani, Anoop Kunchukuttan, Satish Golla, Gokul N.C., Avik Bhattacharyya, Mitesh M. Khapra, and Pratyush Kumar. 2020. Indicnlpsuite: Monolingual corpora, evaluation benchmarks and pre-trained multilingual language models for indian languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 4948-4961, Online. Association for Computational Linguistics.

Jason Kandybowicz, Travis Major, Harold Torrence, and Philip T Duncan. 2018. African linguistics on the prairie: Selected papers from the 45th Annual Conference on African Linguistics. Language Science Press.

Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen, Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. 2016. Visual genome: Connecting language and vision using crowdsourced dense image annotations. CoRR, abs/1602.07332.

Xirong Li, Chaoxi Xu, Xiaoxu Wang, Weiyu Lan, Zhengxiong Jia, Gang Yang, and Jieping Xu. 2019. Coco-cn for cross-lingual image tagging, captioning and retrieval. Preprint, arXiv:1805.08661.

Tsung-Yi Lin, Michael Maire, Serge J. Belongie, Lubomir D. Bourdev, Ross B. Girshick, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár, and C. Lawrence Zitnick. 2014. Microsoft COCO: common objects in context. CoRR, abs/1405.0312.

Shayne Longpre, Nikhil Singh, Manuel Cherep, Kushagra Tiwary, Joanna Materzynska, William Brannon, Robert Mahari, Naana Obeng-Marnu, Manan Dey, Mohammed Hamdy, and 1 others. 2024. Bridging the data provenance gap across text, speech and video. arXiv preprint arXiv:2412.17847.

Microsoft. 2023. Azure translator. Accessed: 2024-03-22.

Youssef Mohamed, Runjia Li, Ibrahim Said Ahmad, Kilichbek Haydarov, Philip Torr, Kenneth Ward Church, and Mohamed Elhoseiny. 2024. No culture left behind: Artelingo-28, a benchmark of wikiart with captions in 28 languages. Preprint, arXiv:2411.03769.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Annual Meeting of the Association for Computational Linguistics.

Zarana Parekh, Jason Baldridge, Daniel Cer, Austin Waters, and Yinfei Yang. 2020. Crisscrossed captions: Extended intramodal and intermodal semantic similarity judgments for MS-COCO. CoRR, abs/2004.15020.

Guilherme Penedo, Hynek Kydlíček, Anton Lozhkov, Margaret Mitchell, Colin A Raffel, Leandro Von Werra, Thomas Wolf, and 1 others. 2025. The fineweb datasets: Decanting the web for the finest text data at scale. Advances in Neural Information Processing Systems, 37:30811-30849.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392-395, Lisbon, Portugal. Association for Computational Linguistics.

Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. 2021. Learning transferable visual models from natural language supervision. CoRR, abs/2103.00020.

Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, Sharan Narang, Michael Matena, Yanqi Zhou, Wei Li, and Peter J Liu. 2020. Exploring the limits of transfer learning with a unified text-to-text transformer. Journal of machine learning research, 21(140):1-67.

Nils Reimers and Iryna Gurevych. 2019. Sentence-bert: Sentence embeddings using siamese bert-networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, and Armand Joulin. 2019. Ccmatrix: Mining billions of high-quality parallel sentences on the web. arXiv preprint arXiv:1911.04944.

Gary F. Simons and Charles D. Fennig, editors. 2022. Ethnologue: Languages of the World (25th ed.). SIL International, Dallas, TX.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, and 1 others. 2024. Aya dataset: An open-access collection for multilingual instruction tuning. arXiv preprint arXiv:2402.06619.

Krishna Srinivasan, Karthik Raman, Jiecao Chen, Michael Bendersky, and Marc Najork. 2021. Wit: Wikipedia-based image text dataset for multimodal multilingual machine learning. Preprint, arXiv:2103.01913.

NLLB Team, Marta R. Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, and 20 others. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Sartify LLC Research Team. 2024. Avilama: Learning visual concepts directly from african languages supervision. To be inserted.

Ashish V. Thapliyal, Jordi Pont-Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. Preprint, arXiv:2205.12522.

Matene Toure. 2025. AI for the world, or just the West? How researchers are tackling Big Tech's global gaps - zdnet.com. [Accessed 27-03-2025].

Michael Tschannen, Manoj Kumar, Andreas Steiner, Xiaohua Zhai, Neil Houlsby, and Lucas Beyer. 2023. Image captioners are scalable vision learners too. Advances in Neural Information Processing Systems, 36:46830-46855.

Bo Wan, Michael Tschannen, Yongqin Xian, Filip Pavetic, Ibrahim M Alabdulmohsin, Xiao Wang, André Susano Pinto, Andreas Steiner, Lucas Beyer, and Xiaohua Zhai. 2024. Locca: Visual pre-training with location-aware captioners. Advances in Neural Information Processing Systems, 37:116355-116387.

Xiaohua Zhai, Basil Mustafa, Alexander Kolesnikov, and Lucas Beyer. 2023. Sigmoid loss for language image pre-training. In Proceedings of the IEEE/CVF international conference on computer vision, pages 11975-11986.

## A Appendix

## Survey on Dataset - Human Evaluation

p10-01.png

Figure 3: A plot of the average human score per language with error bars denoting standard deviation.

We created evaluation surveys where native speakers were presented with the original English caption and the translated caption in their language. For each caption pair, we asked evaluators to rate the translation's adequacy on a scale from 1 to 10, with instructions that 1 means "completely wrong translation," 5 means "understandable gist but with errors," and 10 means "perfect translation that preserves the full meaning." We also asked them to flag any catastrophic errors, like when the translation says something entirely different from the original caption.

Perceived Data Quality vs. Average Length: Figure 5 compares the average word count per language caption in our dataset. It shows that our dataset achieves a reasonable balance in caption length across 20 African languages, with the English captions providing a baseline. The consistent average word counts suggest that the translations are neither too brief nor overly verbose, preserving the essential information while ensuring readability. According to previous studies (Singh et al., 2024), balanced caption length is a key feature in preventing model bias in and improving interpretability. This characteristic makes our dataset well-suited for training models that need to generalize across diverse linguistic contexts.

p10-02.png

Figure 5: Average word count per language in the AFRICaption dataset. The plot highlights variations in caption lengths across different languages.

p11-01.png

Table 5: Comparison of the groundtruth translations and our model's output for 3 African Languages

p11-02.png

Figure 4: Score distributions for Yoruba, Igbo, and Hausa. We observe that over 50% of Yoruba ratings were 8 or above, and ∼20% were perfect 10s. Hausa's distribution is flatter, with a mode around 10 (16% of scores were 10) but also a substantial portion of low scores (1-4 ratings made up ∼35% of Hausa responses, compared to only ∼18% for Yoruba). Igbo's distribution is bimodal - it has a high incidence of 9-10 scores (about one-third of Igbo ratings were 9 or 10, similar to Yoruba) and a noticeable chunk of very low scores (1's, 2's, 3's accounted for ∼21% in Igbo, versus ∼9% in Yoruba). This bimodality aligns with the earlier observation of Igbo translations being hit-or-miss

p12-01.png

Table 6: Languages and their definitions.

p12-02.png

Table 7: Statistical overview of language characteristics. Language codes: afr (Afrikaans), amh (Amharic), bem (Bemba), cjk (Chokwe), dik (Dinka), dyu (Dyula), ewe (Ewe), fuv (Fulfulde), hau (Hausa), ibo (Igbo), kik (Kikuyu), kab (Kabyle), kam (Kamba), kon (Kongo), kmb (Kimbundu), lua (Luba-Katanga), lug (Luganda), lin (Lingala), kin (Kinyarwanda), yor (Yoruba).
