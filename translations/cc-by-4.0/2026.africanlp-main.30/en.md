> Source text of "AfriNLLB: Efficient Translation Models for African Languages" by Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe, https://aclanthology.org/2026.africanlp-main.30/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriNLLB: Efficient Translation Models for African Languages

Yasmin Moslem, Aman Kassahun Wassie, Amanuel Gizachew Abebe

**Affiliations**  
Yasmin Moslem*  
Aman Kassahun Wassie*  
Amanuel Gizachew Abebe*  
ADAPT Centre  
African Institute for  
Shaggar Institute of  
Trinity College Dublin  
Mathematical Sciences (AIMS)  
Technology (SIT)  
Dublin, Ireland  
Addis Ababa, Ethiopia  
Shaggar city, Ethiopia  
  
  


## Abstract

In this work, we present AfriNLLB, a series of lightweight models for efficient translation from and into African languages. AfriNLLB supports 15 language pairs (30 translation directions), including Swahili, Hausa, Yoruba, Amharic, Somali, Zulu, Lingala, Afrikaans, Wolof, and Egyptian Arabic, as well as other African Union official languages such as Arabic (MSA), French, Portuguese, and Spanish. Our training data covers bidirectional translation between English and 13 languages, and between French and two languages (Lingala and Wolof).

AfriNLLB models are based on NLLB-200 600M, which we compress using iterative layer pruning and quantization. We fine-tune the pruned models on parallel corpora we curated for African languages, employing knowledge distillation from a larger teacher model. Our work aims at enabling efficient deployment of translation models for African languages in resource-constrained settings.

Our evaluation results demonstrate that AfriNLLB models achieve performance comparable to the baseline while being significantly faster. We release two versions of the AfriNLLB models, a Transformers version that allows further fine-tuning and a CTranslate2 version for efficient inference. Moreover, we release all the training data that we used for fine-tuning the baseline and pruned models to facilitate further research.

## 1 AfriNLLB: Background & Motivation

Africa is a linguistically rich continent, with over 2,000 native languages (Grimes, 1996; Heine and Nurse, 2000). Although African languages have millions of native speakers, most of them are low-resource languages (Azime et al., 2024; Wassie, 2024; Adelani et al., 2025b; Farouq et al., 2025; Ojo et al., 2025). This results in a scarcity of African datasets and models for diverse natural language processing tasks, including machine translation (MT). Since MT resources for African languages are scattered across multiple sources, gathering these resources for fine-tuning open-source models is costly and time-consuming. Moreover, providing translation support for speakers of these low-resource languages in governmental and health sectors remains a significant challenge (Anastasopoulos et al., 2020; Wassie et al., 2025).

AfriNLLB seeks to bridge this gap by delivering efficient translation models and curated training data.<sup>1,2</sup> Language selection for AfriNLLB considered several factors, including the number of native speakers in Africa and dataset availability. The AfriNLLB models are based on NLLB-200 (Costa-jussà et al., 2022), and support 15 language pairs (30 translation directions), including 10 native African languages: Swahili, Hausa, Yoruba, Amharic, Somali, Zulu, Lingala, Afrikaans, Wolof, and Egyptian Arabic (cf. Table 1). Additionally, we include 5 of the official languages of the African Union, namely Arabic (MSA), English, French, Portuguese, and Spanish. Since several African languages share some lexicon with these languages due to historical contact, multilingual models can leverage this linguistic overlap through transfer learning from high-resource languages to enhance the performance of low-resource languages (Liu et al., 2020; Fan et al., 2021).

AfriNLLB is a series of efficient multilingual open-source models for African languages, motivated by multiple goals:

Gathering and curating bilingual training datasets for African languages

Building lightweight MT models specialized in translating African languages, utilizing compression approaches such as pruning and quantization

p02-01.png

Table 1: African Languages in AfriNLLB

p02-02.png

Table 2: Non-Native Languages in AfriNLLB

Open-sourcing the code, training data, and models we have created

Sharing our approaches and lessons learned to facilitate future work in this area

## 2 Data

We employ multi-stage fine-tuning before and after model pruning. First, we fine-tune the baseline NLLB-200 600M to improve the performance for African languages. Afterwards, we fine-tune the pruned models again to restore the translation performance. For this purpose, we collect datasets primarily in African languages (Swahili, Hausa, Yoruba, Amharic, Somali, Zulu, Lingala, Afrikaans, Wolof, and Egyptian Arabic) and a few relevant high-resource languages (Arabic (MSA), French, Spanish, Portuguese).

## 2.1 Data Sources

We mainly collect the datasets from OPUS (Tiedemann, 2012) and Hugging Face (Lhoest et al., 2021), with additional data from GitHub and other publicly available online sources. This results in a total of 1.2M samples for 11 African language pairs (9 from/into English, and 2 from/into French). For high-resource languages (Arabic, French, Spanish, Portuguese), we focus on collecting only 1.5M for processing, filter the data, and then sample 200k from each language pair for training. Table 3 summarizes data before and after filtering, while Table 6 elaborates on data sources.

## 2.2 Data Processing

To ensure the quality of data, we process the datasets in a four-stage pipeline: (i) rule-based filtering, (ii) language detection, (iii) semantic filtering, and (iv) quality estimation. While rule-based filtering uses predefined rules, the other pipeline stages employ a model to generate scores and filter the data based on a threshold. We experimented with different threshold values and found 0.6 to be a reasonable choice.

Rule-based filtering involves deduplication, dropping empty segments, and removing HTML tags. We also filter out sentence pairs with lengths less than 3 or greater than 200 characters. Moreover, to avoid misaligned segments, we remove translation pairs exceeding the 2x source-target length ratio.

Language detection discards segments that are unlikely to be in the expected language. We use two language detector models, AfroLID (Adebara et al., 2022) for the African languages and fastText (Joulin et al., 2017) for the rest of the languages.

Semantic filtering evaluates the translation pairs with cosine similarity scores derived from sentence embedding models, using the SentenceTransformers library (Reimers and Gurevych, 2019). To handle all the languages, we employ different embedding models based on language support. We use DistilUSE (Reimers and Gurevych, 2020; Yang et al., 2020) for all high-resource language pairs and LaBSE (Feng et al., 2022) for African languages. We apply semantic filtering for all languages except Lingala as we could not find an embedding model that supports it.

Quality estimation is the final stage of the filtering pipeline, in which we apply reference-free evaluation of the translation and exclude segments that are lower than the threshold. We use COMET (Rei et al., 2020) for high-resource language pairs, and Masakhane's model AfriCOMET-QE-STL (Wang et al., 2024) for African languages.

After thoroughly processing the dataset, we merge the datasets and deduplicate the combined dataset to avoid repetition from different sources. We ended up with a total of 6.4M. However, to mitigate data imbalance, we downsampled the high-resource languages to only 200k per language pair. This results in a total of 1.6M samples (3.2M bidirectional samples, after reversing the dataset), which we use for training. The dataset size for each language direction is presented in Table 3, and elaborated in Table 6.

## 2.3 Validation and Test Data

We use Flores200<sup>3</sup> (Costa-jussà et al., 2022) for validation and test, as it covers all the languages in our experiments. We use the dev split (997 segments) of Flores200 for validation during training, and for layer importance evaluation as part of iterative layer pruning (cf. Section 3), and use the devtest split (1,012 segments) for testing and evaluation of our models.

p03-01.png

Table 3: Parallel corpus sizes before and after processing from and into English and French. Since all data is reversed to create the opposite translation direction, the final dataset size is effectively doubled.

## 3 Methodology

In our experiments, we apply iterative layer pruning to the NLLB-200 600M model after fine-tuning it on the training dataset. This approach incrementally identifies and removes layers with minimal contribution to translation quality, one layer at a time. The pruned models resulting from this process are then fine-tuned again to restore most of the translation quality of the baseline model. The resulting models are smaller and faster while retaining or outperforming the quality of the baseline. The following points elaborate on the process.

Layer importance evaluation: We conduct layer importance evaluation by measuring translation performance without each layer. In this greedy layer pruning approach (Peer et al., 2022; Rostami and Dousti, 2024; Moslem et al., 2025; Moslem, 2025), to prune n + 1 layers, only a single optimal layer to prune must be added to the already known solution for pruning n layers. After identifying and removing the least critical layer, we repeat the layer importance evaluation on the remaining layers until reaching our n pruning target. We observe that while removing certain layers of the model (e.g. the first or last layer) substantially degrades translation performance, others result in minimal performance drops. Following Moslem (2025), we use the chrF++ metric for layer importance evaluation for both better efficiency and quality. We use the dev split of the Flores200 dataset, mainly where African languages are the target, to improve their translation quality. In the future, we plan to experiment with using both directions.

Layer pruning: We iteratively prune one decoder layer at a time, selecting the layer whose removal has the least negative impact on translation quality, measured by chrF++ scores. At each iteration, we evaluate the translation performance of the pruned model on the dev split of the Flores200 dataset, after removing each candidate layer. The layer whose removal yields the best performance is eventually pruned. This process continues until a predefined number of layers (4, 6, or 8 layers) have been removed. By iteratively removing the least important layers, this performance-guided method produces a more compact model that can be fine-tuned further to recover the translation quality of the original model. We also experimented with middle layer pruning and found that iterative layer pruning yields better results (cf. Section 4.1).

p04-01.png

Table 4: Average Performance by Translation Direction. The category en ↔ xx includes 13 language pairs (26 translation directions), while the category fr ↔ xx includes 2 language pairs for Lingala and Wolof (4 translation directions). The pruned models are up to 20% faster than the baseline without quantization, and 57% faster with float16 quantization. While more efficient, the translation quality of the compressed models is comparable with the fine-tuned NLLB-200 model. Table 5 elaborates on the experimental results.

Fine-tuning: We employ multi-stage fine-tuning. First, we fine-tune the baseline NLLB-200 model on the training dataset to improve its quality for African languages. Since pruning the fine-tuned models results in performance degradation, the pruning step is followed by fine-tuning the pruned model for 1 epoch using the training dataset (cf. Section 2). During training, we use a learning rate of 5e-5, a batch size of 8, gradient accumulation steps of 4, and early stopping with a patience value of 10 evaluation runs. The evaluation takes place every 1000 training steps. The final saved model is the best model based on the evaluation loss score. The training is conducted on one A40 48GB GPU. We use the Transformers framework<sup>4</sup> (Wolf et al., 2020) for training. As illustrated by Table 4, this fine-tuning step successfully recovers the translation quality of the baseline model.

Knowledge distillation: To improve the quality of our models, we employ sequence-level knowledge distillation (Kim and Rush, 2016; Crego and Senellart, 2016; Gandhi et al., 2023), where the student model is fine-tuned on a combination of authentic data and synthetic data generated by the teacher model for the same training dataset. In this case, the teacher model is the NLLB-200 3.3B baseline while the students are the NLLB-200 600M baseline and then the pruned models based on our fine-tuned version. After generating the data, we filter it by removing duplicates (exact matches in the target side of the authentic data), and we follow the filtering pipeline we use for processing the original training data (cf. Section 2). The knowledge distillation data after filtering is 568k segments for African languages.

## 4 Evaluation and Results

For inference, we use CTranslate2<sup>5</sup> (Klein et al., 2020), with beam size of 3 and batch size of 1024 tokens, on a A40 48GB GPU.

To evaluate our systems, we calculated BLEU (Papineni et al., 2002), chrF++ (Popović, 2017), as implemented in the sacreBLEU library<sup>6</sup> (Post, 2018). For semantic evaluation, we use AfriCOMET (Wang et al., 2024) for African languages, and COMET (Rei et al., 2020) for Arabic and European languages.<sup>7</sup>

The process of iterative layer pruning of 4 decoder layers created a 548M model that is 23% faster in average than the baseline. Moreover, the quality degradation caused by pruning has been mitigated through fine-tuning and knowledge distillation. As demonstrated by Table 4 and elaborated by Table 7, by the end of the process, the pruned model could recover most of the translation quality of the baseline model. Moreover, quantization (float16) of the pruned model further enhanced the inference performance, making the model 57% faster than the baseline.

## 4.1 Ablation Study

In this ablation study, we compare three scenarios: (i) removing middle layers<sup>8</sup> instead of iteratively determining the layers to remove based on layer importance evaluation (cf. Section 3), (ii) pruning both encoder and decoder layers instead of pruning decoder layers only, and (iii) pruning various values of the decoder layers, namely 4, 6, and 8 layers.

We observe that iterative layer pruning clearly outperforms middle layer pruning in both cases of removing decoder layers only or both encoder and decoder layers. Fine-tuning after pruning is crucial in all cases, as it mitigates the effect of pruning on performance. Figure 1 illustrates four pruned models, both before and after fine-tuning:

Middle pruning, 4 decoder layers (Mid 548M)

Middle pruning, 4 encoder layers and 4 decoder layers (Mid 498M)

Iterative pruning, 4 decoder layers (Iter 548M)

Iterative pruning, 4 encoder layers and 4 decoder layers (Iter 498M)

When it comes to removing encoder layers in addition to decoder layers, it is not clear to what extent this affects the quality. Obviously, removing encoder layers reduces the size of the model further, which can cause performance degradation. Keeping encoder layers intact was recommended by previous work on speech (Gandhi et al., 2023; Moslem, 2025), which poses the question whether the same concept applies to text-based encoder-decoder models such as NLLB-200. We intend to investigate this further in future work.

Furthermore, we thoroughly studied the effect of keeping all 12 encoder layers intact while iteratively removing different numbers of decoder layers. We experimented with three pruning configurations, removing 4, 6, or 8 decoder layers, resulting in models with 12 encoder layers and 8, 6, or 4 decoder layers, respectively. As illustrated in Figure 2 and Figure 3, the effect of the number of decoder layers removed varies across language pairs, although removing up to 6 layers (50%) yields similar or better performance compared to the NLLB-200 600M baseline, thanks to fine-tuning before and after pruning. Table 5 elaborates further on the performance results in terms of both translation quality and inference speed.

p05-01.png

Figure 1: Quality-Efficiency Comparison. The iterative-pruned models demonstrate a superior balance of speed and quality compared to the middle-pruned variants. The 548M models include 12 encoder layers and 8 decoder layers (i.e. 4 decoder layers are pruned), while the 498M models include 8 encoder layers and 8 decoder layers (i.e. 8 layers are pruned, 4 from the encoder and 4 from the decoder). The chart reports the average chrF++ scores across all language pairs before and after fine-tuning the pruned models.

## 5 Conclusions and Future Work

In this work, we presented AfriNLLB, lightweight models for African languages, that achieve over 20–50% inference performance gains compared to their baseline NLLB-200 600M. We release models with various sizes to match different needs.

We have demonstrated that iterative layer pruning is an effective approach for model compression while retaining translation quality. The method relies on layer importance evaluation, followed by fine-tuning on a medium-sized dataset. This iterative layer pruning process reduces the model size and accelerates inference. We are open-sourcing AfriNLLB models and data. In addition, to ensure reproducibility, we are making all the processing and training code publicly available.

In future versions of AfriNLLB, we plan to add more languages. Research directions include investigating data augmentation approaches besides knowledge distillation, such as back-translation. Moreover, we plan to expand our approach to other architectures, such as autoregressive large language models and encoder-only models.

We hope that by releasing AfriNLLB models, training data, and code, we facilitate further research on African languages, and support the African community worldwide.

## Notes

1 https://github.com/AfriNLP/AfriNLLB

2 https://hf.co/collections/AfriNLP/afrinllb

* Equal contribution

3 https://hf.co/datasets/facebook/flores

4 https://github.com/huggingface/transformers

5 https://github.com/OpenNMT/CTranslate2

6 https://github.com/mjpost/sacrebleu

7 In particular, we used the "africomet-mtl" model for AfriCOMET and the "wmt22-comet-da" model for COMET.

8 For middle layer pruning, we remove layers 4 to 7 inclusively.

p09-01.png

p09-02.png

Figure 2: Translation performance (chrF++) from English/French to African languages.

p09-03.png

p09-04.png

Figure 3: Translation performance (chrF++) from African languages to English/French.

p10-01.png

Table 5: Comprehensive performance evaluation across translation directions. AfriNLLB models use various encoder-decoder layer configurations (12-8, 12-6, 12-4, 8-8) with and without float16 quantization.

p11-01.png

Table 6: Dataset statistics for all language pairs. Values shown as Original/Final (K=thousand, M=million), and "-" indicates dataset not used.

p12-01.png

Table 7: Detailed evaluation of AfriNLLB models for each language direction. Overall, the compressed models achieve comparable or improved translation quality while yielding significant inference throughput gains over the baseline NLLB-200 600M.

## References

Idris Abdulmumin, Satya Ranjan Dash, Musa Abdullahi Dawud, Shantipriya Parida, Shamsuddeen Muhammad, Ibrahim Sa'id Ahmad, Subhadarshi Panda, Ondřej Bojar, Bashir Shehu Galadanci, and Bello Shehu Bello. 2022. Hausa visual genome: A dataset for multi-modal English to Hausa machine translation. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 6471-6479, Marseille, France. European Language Resources Association.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958-1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, and 14 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053-3070. Association for Computational Linguistics.

David Adelani, Dana Ruiter, Jesujoba Alabi, Damilola Adebonojo, Adesina Ayeni, Mofetoluwa Adeyemi, Ayodele Awokoya, and Cristina Espa na-Bonet. 2021. MENYO-20k: A multi-domain English-Yor'ub'a corpus for machine translation and domain adaptation. In Proceedings of the Second Workshop on African Natural Language Processing, pages 27-34. Association for Computational Linguistics.

David Ifeoluwa Adelani, Alison Chi, Simbiat Aderibigbe, Butoyi Beatrice, Tumaini Balikwisha, Barkwende Hugues Diallo, Tunde Oluwaseyi Ajayi, Joseph K. O. Oaminu, Ruqayya Nasir Iro, and 12 others. 2025a. AFRIDOC-MT: Document-level MT Corpus for African Languages. arXiv preprint arXiv:2501.06374.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba Oluwadara Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, and 18 others. 2025b. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2732-2757, Albuquerque, New Mexico. Association for Computational Linguistics.

Rania Al-Sabbagh. 2024. Arzen-multigenre: An aligned parallel dataset of egyptian arabic song lyrics, novels, and subtitles, with english translations. Data in Brief, 54:110271.

Duarte Miguel Alves, Jose Pombal, Nuno M. Guerreiro, Pedro Henrique Martins, Joao Alves, Amin Farajian, Ben Peters, Ricardo Rei, Patrick Fernandes, and 4 others. 2025. WMT24++: Expanding the Language Coverage of WMT24 to 55 Languages & Dialects. arXiv preprint arXiv:2502.12404.

Antonios Anastasopoulos, Alessandro Cattelan, ZiYi Dou, Marcello Federico, Christian Federmann, Dmitriy Genzel, Franscisco Guzmán, Junjie Hu, Macduff Hughes, and 9 others. 2020. TICO-19: the Translation Initiative for COvid-19. In Proceedings of the 1st Workshop on NLP for COVID-19 (Part 2) at EMNLP 2020, Online. Association for Computational Linguistics.

Israel Abebe Azime, Atnafu Lambebo Tonja, Tadesse Destaw Belay, Mitiku Yohannes Fuge, Aman Kassahun Wassie, Eyasu Shiferaw Jada, Yonas Chanie, Walelign Tewabe Sewunetie, and Seid Muhie Yimam. 2024. Walia-LLM: Enhancing Amharic-LLaMA by integrating task-specific and generative datasets. In Findings of the Association for Computational Linguistics: EMNLP 2024, pages 432-444, Miami, Florida, USA. Association for Computational Linguistics.

Isaac Caswell, Elizabeth Nielsen, Jiaming Luo, Colin Cherry, Geza Kovacs, Hadar Shemtov, Partha Talukdar, Dinesh Tewari, Baba Mamadi Diane, and 13 others. 2025. SMOL: Professionally translated parallel data for 115 under-represented languages. arXiv preprint arXiv:2502.12301.

Mauro Cettolo, Christian Girardi, and Marcello Federico. 2012. WIT3: Web inventory of transcribed and translated talks. In Proceedings of the 16th Annual Conference of the European Association for Machine Translation, pages 261-268. European Association for Machine Translation.

Christos Christodouloupoulos and Mark Steedman. 2015. A massively parallel corpus: the bible in 100 languages. Language Resources and Evaluation, 49(2):375-395.

Marta R Costa-jussà, James Cross, OnurÇelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, and 29 others. 2022. No Language Left Behind: Scaling human-centered machine translation. arXiv [cs.CL].

Josep Crego and Jean Senellart. 2016. Neural Machine Translation from Simplified Translations. arXiv [cs.CL].

Andreas Eisele and Yu Chen. 2010. MultiUN: A multilingual corpus from united nation documents. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10). European Language Resources Association (ELRA).

Kenneth Enevoldsen, Isaac Chung, Imene Kerboua, Márton Kardos, Ashwin Mathur, David Stap, Jay Gala, Wissam Siblini, Dominik Krzemiński, and 77 others. 2025. Mmteb: Massive multilingual text embedding benchmark. arXiv preprint arXiv:2502.13595.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, and 7 others. 2021. Beyond English-Centric Multilingual Machine Translation. Journal of Machine Learning Research, 22(107):1-48.

Muhammad Hazim Al Farouq, Aman Kassahun Wassie, and Yasmin Moslem. 2025. Bemba Speech Translation: Exploring a Low-Resource African Language. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 354-359, Vienna, Austria (in-person and online). Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 - a benchmark for evaluating machine translation performance. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21-24. Association for Computational Linguistics.

Fangxiaoyu Feng, Yinfei Yang, Daniel Cer, Naveen Arivazhagan, and Wei Wang. 2022. Language-agnostic BERT sentence embedding. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 878-891, Stroudsburg, PA, USA. Association for Computational Linguistics.

Sanchit Gandhi, Patrick von Platen, and Alexander M Rush. 2023. Distil-Whisper: Robust knowledge distillation via large-scale pseudo labelling. arXiv [cs.CL].

Barbara F. Grimes. 1996. Ethnologue: Languages of the World, 13th edition. SIL International, Dallas, TX. Summer Institute of Linguistics.

Bernd Heine and Derek Nurse, editors. 2000. African Languages: An Introduction. Cambridge University Press, Cambridge.

Andreea Iana, Goran Glavoči'c, and Heiko Paulheim. 2023. News without borders: Domain adaptation of multilingual sentence embeddings for cross-lingual news recommendation. In Proceedings of the 17th ACM Conference on Recommender Systems. ACM.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of Tricks for Efficient Text Classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427-431, Valencia, Spain. Association for Computational Linguistics.

Yoon Kim and Alexander M Rush. 2016. Sequence-Level Knowledge Distillation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1317-1327, Austin, Texas. Association for Computational Linguistics.

Guillaume Klein, Dakun Zhang, Clément Chouteau, Josep Crego, and Jean Senellart. 2020. Efficient and high-quality neural machine translation with OpenNMT. In Proceedings of the Fourth Workshop on Neural Generation and Translation, pages 211-217, Stroudsburg, PA, USA. Association for Computational Linguistics.

Laban Kumbuga, Joyce Nakatumba-Nabende, Jonathan Mukiibi, and Andrew Katumba. 2024. SALT: Sunbird African language translation corpus. In Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), pages 5462-5472. ELRA and ICCL.

Quentin Lhoest, Albert Villanova del Moral, Yacine Jernite, Abhishek Thakur, Patrick von Platen, Suraj Patil, Julien Chaumond, Mariama Drame, Julien Plu, and 23 others. 2021. Datasets: A community library for natural language processing. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 175-184, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual Denoising Pre-training for Neural Machine Translation. Transactions of the Association for Computational Linguistics, 8:726-742.

Yasmin Moslem. 2025. Efficient speech translation through model compression and knowledge distillation. In Proceedings of the 22nd International Conference on Spoken Language Translation (IWSLT 2025), pages 379-388, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yasmin Moslem, Muhammad Hazim Al Farouq, and John Kelleher. 2025. Iterative layer pruning for efficient translation inference. In Proceedings of the Tenth Conference on Machine Translation, pages 1022-1027, Suzhou, China. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048-19095, Vienna, Austria. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and WeiJing Zhu. 2002. Bleu: a Method for Automatic Evaluation of Machine Translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311-318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

David Peer, Sebastian Stabinger, Stefan Engl, and Antonio Rodríguez-Sánchez. 2022. Greedy-layer pruning: Speeding up transformer models for natural language processing. Pattern Recognit. Lett., 157:76-82.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612-618, Copenhagen, Denmark. Association for Computational Linguistics.

Matt Post. 2018. A Call for Clarity in Reporting BLEU Scores. In Proceedings of the Third Conference on Machine Translation: Research Papers, pages 186-191, Brussels, Belgium. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. COMET: A Neural Framework for MT Evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2685-2702, Online. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2019. SentenceBERT: Sentence Embeddings using Siamese BERT-Networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 3982-3992, Hong Kong, China. Association for Computational Linguistics.

Nils Reimers and Iryna Gurevych. 2020. Making monolingual sentence embeddings multilingual using knowledge distillation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 4512-4525, Stroudsburg, PA, USA. Association for Computational Linguistics.

Pedram Rostami and Mohammad Javad Dousti. 2024. CULL-MT: Compression using language and layer pruning for machine translation. arXiv [cs.CL].

Ralf Steinberger, Bruno Pouliquen, Anna Widiger, Camelia Ignat, Tomaž Erjavec, Dan Tufiş, and Dániel Varga. 2006. The JRC-Acquis: A multilingual aligned parallel corpus with 20+ languages. In Proceedings of the Fifth International Conference on Language Resources and Evaluation (LREC'06), Genoa, Italy. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel Data, Tools and Interfaces in OPUS. In Proceedings of the Eighth International Conference on Language Resources and Evaluation (LREC'12), pages 2214-2218, Istanbul, Turkey. European Language Resources Association (ELRA).

Jörg Tiedemann. 2020. The Tatoeba Translation Challenge - Realistic Data Sets for Low Resource and Multilingual MT. In Proceedings of the Fifth Conference on Machine Translation, pages 1174-1182, Online. Association for Computational Linguistics.

Jiayi Wang, David Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, and 49 others. 2024. AfriMTE and AfriCOMET: Enhancing COMET to embrace under-resourced African languages. In Proceedings of the 2024 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 5997-6023, Stroudsburg, PA, USA. Association for Computational Linguistics.

Aman Kassahun Wassie. 2024. Machine translation for ge'ez language. arXiv preprint arXiv:2311.14530, arXiv:2311.14530.

Aman Kassahun Wassie, Mahdi Molaei, and Yasmin Moslem. 2025. Domain-specific translation with open-source large language models: Resourceoriented analysis. arXiv preprint arXiv:2412.05862, arXiv:2412.05862.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Remi Louf, and 13 others. 2020. Transformers: State-of-the-art natural language processing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing: System Demonstrations, pages 38-45, Stroudsburg, PA, USA. Association for Computational Linguistics.

Yinfei Yang, Daniel Cer, Amin Ahmad, Mandy Guo, Jax Law, Noah Constant, Gustavo Hernandez Abrego, Steve Yuan, Chris Tar, and 3 others. 2020. Multilingual Universal Sentence Encoder for Semantic Retrieval. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics: System Demonstrations, pages 87-94, Online. Association for Computational Linguistics.

Biao Zhang, Philip Williams, Ivan Titov, and Rico Sennrich. 2020. Improving massively multilingual neural machine translation and zero-shot translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 1628-1639. Association for Computational Linguistics.
