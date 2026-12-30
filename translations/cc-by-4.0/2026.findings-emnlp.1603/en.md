> Source text of "CultureVLM: Characterizing and Improving Cultural Understanding of Vision-Language Models" by Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang, https://aclanthology.org/2026.findings-emnlp.1603/, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## CultureVLM: Characterizing and Improving Cultural Understanding of Vision-Language Models

Shudong Liu, Yiqiao Jin, Cheng LI, Qingsong Wen, Lichao Sun, Haipeng Chen, Derek F. Wong, Jindong Wang

**Affiliations**  
Shudong Liu1, Yiqiao Jin2, Cheng Li3, Qingsong Wen4,  
Lichao Sun5, Haipeng Chen6, Derek F. Wong1,*, Jindong Wang6,*  
1  
NLP2CT Lab, University of Macau  
2  
Georgia Institute of Technology  
3  
University of Washington  
4  
Squirrel AI  
5  
Lehigh University  
6  
William & Mary  
; ; 

## Abstract

Vision-language models (VLMs) have advanced human-AI interaction but struggle with cultural understanding, often misinterpreting symbols, gestures, and artifacts due to biases in predominantly Western-centric training data. In this paper, we introduce CultureVLM for improved global cultural perception and understanding, with cross-cultural and cross-regional generalization while preserving general visual understanding and reasoning capabilities. To characterize and improve VLMs' multicultural understanding, we develop CultureVerse, a scalable multimodal cultural data collection and construction framework, which ultimately leads to a large-scale corpus covering 188 countries/regions, 15 cultural topics, and 3 question types. CultureVLM and CultureVerse effectively mitigate regional disparities, enabling cultural evaluation and enhancement to extend to low-resource regions. Further analysis and case studies also show that VLMs tend to produce fine-grained hallucinations in cultural understanding. We hope that this work could lay the foundation for more equitable and culturally aware multimodal AI systems.

## 1 Introduction

Vision-language models (VLMs) have achieved great performance in various tasks, such as visual question answering and captioning (OpenAI, 2024b; Hurst et al., 2024; Team et al., 2023; Anthropic, 2024; Wang et al., 2024; Liu et al., 2024b; Chen et al., 2026a,b). Meanwhile, one of the most vital aspects of human experience, cultural understanding, which encompasses language, cultural values, social norms, culinary practices, and artistic expressions–remains a challenging area for these models (Winata et al., 2024; Adilazuarda et al., 2024; Yang et al., 2025).

Challenges. Cultural understanding is essential for AI systems intended for global deployment, as it enables them to interact appropriately and sensitively with users of diverse cultural, ethnic, and social backgrounds. However, current VLMs often struggle to grasp the deeper cultural meanings embedded in symbols and artifacts. For instance, a VLM may identify an eagle as merely a bird, overlooking its symbolic significance as a national emblem representing the spirit and identity of the United States. Gestures present an even more complex challenge: the "OK" hand gesture, which conveys a positive meaning in North American countries, is interpreted as offensive in countries such as Brazil and Turkey (Medhat, 2015). Misinterpretations of culturally significant symbols can lead to misunderstandings and even cause offense.

These challenges partially stem from inherent biases and limitations in VLMs' training data: 1) Skewed Domain Coverage. Pre-training images and texts predominantly feature generic daily scenes or natural settings, often lacking coverage of culturally specific artifacts, traditions, beliefs, and historical sites. Models may fail to interpret culturally significant symbols, particularly those from underrepresented regions. 2) English-centric Data and Western Bias. The texts for pre-training VLMs is primarily sourced from English content (Naous et al., 2023a; Jin et al., 2024a), which predominantly represents high-resource cultures and introduces a Western bias, thereby limiting the models' understanding of diverse cultures (Young, 2014; Deng et al., 2024; Chiu et al., 2024).

Addressing these challenges is crucial for developing culturally aware AI systems that can engage effectively and respectfully with global users. Although there have been efforts to build culturally aware large language models (LLMs) through data collection (Shi et al., 2024; Li et al., 2024b; Chiu et al., 2024), improving VLMs for cultural understanding remains in its infancy. Existing multimodal cultural corpora (Romero et al., 2024; Nayak et al., 2024) usually rely on small-scale human annotation for data curation, and such unsystematic collection often lacks sufficient regional and national representation, failing to capture deep cultural relevance. From the modeling perspective, they cannot provide large-scale training to enhance models' cultural perception. From the benchmarking perspective, they tend to overlook low-resource and non-representative regions, resulting in incomplete evaluation and limiting the ability to analyze global trends from a broader perspective.

p02-01.png

Figure 1: Our pipeline to collect CultureVerse and build CultureVLM.

This Work. We take the first step toward enhancing VLMs' cultural understanding by introducing CultureVLM, a series of globally aware VLMs with targeted improvements across more than 188 countries and regions. To support this, we develop a scalable framework for multimodal cultural data collection and construction (Figure 1), resulting in a large-scale and high-quality multimodal cultural resource, CultureVerse. Our flexible pipeline encompasses dataset collection, quality verification, and filtering processes, and can easily incorporate additional languages and cultures, ensuring both high quality and inclusiveness. To enable a more comprehensive evaluation of VLMs, we also create a non-overlapping test set, carefully curated and verified by human experts, serving as a benchmark to assess VLMs' performance in low-resource regions and to conduct global analysis from a macro perspective. Our work lays a solid foundation for developing more equitable AI systems that meet the needs of developing nations, ethnic minorities, and underrepresented cultural groups.

Our key findings include: 1) VLMs exhibit consistent regional disparities, favoring the Americas and Europe over Asia and Africa; 2) fine-tuning effectively enhances cultural perception and narrows these gaps without compromising general capabilities; 3) cultural understanding generally correlates positively with model and data scale; and 4) cultural fine-tuning demonstrates strong generalization across cultural dimensions and datasets.

Contributions. Our contributions are as follows:

Large-scale Resource. We present CultureVerse, a massive benchmark consisting of 19.7k cultural concepts and 228k samples, covering 3 tasks, 188 countries/regions, and 15 topics.

Comprehensive Evaluation. We evaluate a variety of cultural concepts across 16 open-source and proprietary models of varying scales, and provide analyses on different tasks.

Improvement of Multimodal Cultural Understanding. We present CultureVLM, which significantly enhances cultural understanding and generalization capabilities while maintaining general performance.

## 2 Related Work

Cultural Bias in LLMs and VLMs. Recent research has increasingly focused on cultural biases present in LLMs (Johnson et al., 2022; Naous et al., 2023b; Geert Hofstede, 2010; Masoud et al., 2023; Cao et al., 2023; Liu et al., 2023).

LLMs. Most research adopt public datasets for improvement. (Wang et al., 2023) introduced a benchmark based on the World Values Survey (WVS) (Survey, 2022) and the Political Culture and Trust dataset (Mudde, 2016). Subsequent works include the Cultural Alignment Test (Masoud et al., 2023), NORMSAGE (Fung et al., 2022), WorldValueBench (Zhao et al., 2024), and NORMAD (Rao et al., 2024), each drawing on various existing datasets. Other sources include CultureAtlas (Fung et al., 2024) and MAPS (Liu et al., 2023), which collected data from Wikimedia, while Candle (Nguyen et al., 2023a) and CultureBank (Shi et al., 2024) gathered data from social media including TikTok and Reddit. In contrast, there is a growing trend toward data augmentation such as Li et al. (2024b,c). Recent work built culture-specific LLMs on large-scale datasets for alignment (Pires et al., 2023; Chan et al., 2023; Nguyen et al., 2023b; Pipatanakul et al., 2023; Abbasi et al., 2023; Lin and Chen, 2023). Instead of relying on manual data collection, Li et al. (2024b,c) proposed cost-efficient approaches to fine-tuning cultural-specific LLMs with data augmentation.

Table 1: Comparison of various cultural datasets with features. 'Multi.' indicates whether the dataset provides multi-faceted questions rather than just one single type.

p03-01.png

VLMs. VLMs face a more severe situation in obtaining sufficient training data. Such research is still preliminary, with most efforts in manual data collection (Liu et al., 2021; Romero et al., 2024; Nayak et al., 2024; Bhatia et al., 2024; Vayani et al., 2024; Baek et al., 2024; Thapliyal et al., 2022). MaRVL (Liu et al., 2021) built an ImageNet-style hierarchy that represents more languages and cultures. CVQA (Romero et al., 2024) proposed a culturally diverse multilingual VQA benchmark to encompass a wide variety of lingual and cultural contexts, engaging native speakers and cultural experts for data collection. CulturalVQA (Nayak et al., 2024) developed a visual question-answering benchmark focused on evaluating VLMs' understanding of culturally diverse, geographically specific content. GlobalRG (Bhatia et al., 2024) presents two challenging tasks: retrieval across cultural universals and culturally specific visual grounding. ALM-Bench (Vayani et al., 2024) expanded the languages of the test data to 100 by large-scale machine translation.

However, these datasets are often built by randomly sampling images rather than concept-driven, typically limited in scale and coverage, with insufficient regional and national representation. More critically, at the model level, there has been no effort to develop culturally aware VLMs, posing a major barrier to AI equity for underrepresented cultures. By systematically constructing datasets and models through tangible concepts, we achieve both reduced manual effort and ensured scalability. Table 1 shows the key difference between our benchmark and existing multimodal cultural datasets.

## 3 Constructing CultureVerse

Collecting reliable culture datasets presents two key challenges: Diversity and Scalability. Achieving comprehensive coverage is especially difficult for culturally diverse topics, particularly for underrepresented groups in the Global South. The construction and annotation of such datasets would typically require substantial local residents from various countries and ethnic groups, resulting in poor scalability and high costs. Existing cultural benchmarks for VLMs usually lack adequate representation of diverse regions and communities, and often reflect a bias towards dominant cultures (Liu et al., 2021; Romero et al., 2024; Oh et al., 2024).

To overcome these limitations, we introduce a scalable data collection pipeline that integrates automated web crawling for scalability and diversity with expert human annotation for reliability. Our pipeline (Figure 1) consists of three stages: tangible cultural concept collection, question-answer generation, and quality assurance. This hybrid approach ensures that our dataset captures a wide spectrum of cultural contexts while maintaining high standards of data quality and relevance.

## 3.1 Tangible Cultural Concept Collection

To construct a comprehensive set of cultural concepts, a common approach is to employ a bottom-up strategy to retrieve specialized knowledge from open web documents. For example, Fung et al. (2024) begin with an initial set of cultural topics (e.g., education and holiday traditions), collect relevant Wikipedia documents, and expand their scope through linked connections. However, many resulting documents primarily describe general, abstract, or high-level concepts, such as Renaissance Art or Mediterranean cuisine, which often lack specific, unambiguous visual representations.

Concept Construction. To overcome this issue, we adopt a top-down approach, starting with 15 predefined cultural categories of tangible cultural concepts such as food, festivals, landmarks, and performing arts (Figure 2 and Table 2). These categories are chosen to capture culturally distinctive and visually recognizable elements suitable for image retrieval and analysis. We then use GPT-4o to process all relevant Wikipedia documents, extracting conceptual entities that align with the 15 predefined categories. To ensure the quality and specificity of the extracted entities, we implement a 3-step filtering process on the extracted conceptual entities: 1) Entity Consolidation. We unified duplicate entities, merging those that are identical or differ solely by case, and eliminated entities with formatting issues or irregularities; 2) Frequency-based Thresholding. We retained only entities that appeared at least twice across the documents from a country, ensuring these concepts are well-recognized within their cultural context and preventing formatting errors; 3) Entity Refinement. We filtered out overly abstract or generic entities such as Imperial Cuisine and those lacking distinct regional specificity such as Steak using additional judgment by GPT-4o. By this refined process, we curated over 19,682 cultural concepts from 188 countries, as shown in Table 12. Our pipeline ensures that the selected concepts are diverse and recognizable, relevant for evaluating VLMs in understanding global cultural diversity.

p04-01.png

Figure 2: Overview of CultureVerse. There are over 220k instances and 19k cultural concepts for training and evaluation, composed of 3 different types of questions from 188 countries. (a) The Distribution of Cultural Concepts in CultureVerse (b) Examples of Different Types of Questions

Image Retrieval. Using these concepts and countries, we use Google image retrieval to scrape images from Google for each concept, obtaining 5 images for each concept. During the development of CultureVLM, we found that no existing benchmark could adequately evaluate the performance of our intermediate models, as none provided coverage comparable to our corpus. Therefore, we reserved the first image for a human-curated test set and allocated the remaining images to the training set. Images larger than 10MB were compressed to ensure compatibility.

## 3.2 Question-Answer Generation

We designed three levels of VQA tasks to assess and improve the multicultural knowledge of VLMs:

Image Recognition Questions evaluate models' ability to identify cultural concepts in images. Accurate identification of such concepts is fundamental to retrieving relevant cultural knowledge. Given an image and a cultural concept, models answer questions like "What dish is in the image?"

Cultural Knowledge Questions further evaluate model's deeper understanding of the cultural background associated with the concepts. For each concept, we generate comprehensive descriptions, including aspects like location, characteristics, history, and cultural significance. Then, we instruct GPT-4o to formulate a question based on the introduction and image to probe this cultural knowledge without directly naming the concept. These questions require the model to identify cultural concepts and apply various levels of reasoning, drawing on relevant cultural knowledge for accurate answers.

Scene Understanding Questions are designed to assess the model's ability to interpret, interact, and respond within culturally specific contexts, rather than simply recalling factual information as in the previous two categories. We curate scenarios with cultural elements or characteristics depicted in the images, providing context cues that challenge the VLMs to make contextually appropriate choices. Using the detailed introductions of the previous steps, we prompt GPT-4o to generate scenario-based understanding questions. These questions require the model to not only recognize cultural concepts but also apply contextual reasoning based on the associated cultural knowledge.

p05-01.png

Figure 3: Different models on three tasks (upper), five regions (middle), and three categories of concepts (lower).

p05-02.png

Figure 4: Results and analysis of CultureVLM by fine-tuning on our CultureVerse.

## 3.3 Quality Assurance

We pursue an optimal integration of LLM assistance and human expert annotation to ensure both accuracy and scalability in dataset construction. To ensure the quality of CultureVerse, every cultural concept—together with its paired images and QA triplets underwent a rigorous quality-control pipeline in which erroneous samples were removed or corrected. Concretely, we applied multiple LLM-based filtering rounds to the full corpus and engaged human experts to refine the test set (details are in Appendix C), focusing on three dimensions:

Image-Concept Alignment. We assessed whether each cultural concept accurately represents the culture of its respective country or region and is either unique to or widely recognized within that. We started with frequency analysis and leverage GPT-4o for preliminary screening, effectively filtering out less desirable data and significantly reducing the manual review workload.

Image Quality Check. We checked the image quality and ensured that the cultural concept is accurately presented in the image, filtering out non-matching or low-quality instances.

Question & Answer Validation. We verified that all generated questions are reasonable, clear, logically sound, and have a single correct answer. Annotators refined the questions and answers by removing redundant information and resolving any ambiguities to maintain clarity and accuracy.

Following the quality assurance process, we utilized human annotations for the evaluation set of CultureVerse while applying the automated annotation pipeline to the larger training set. With over 90% of the evaluation set samples correctly annotated by the LLMs-based filtering (Appendix C.2), we conclude that the pipeline is highly effective. Any remaining erroneous or challenging samples that could not be refined were filtered out to maintain the dataset's high quality.

## 3.4 Discussion on Scalability

Our approach is notably more scalable and comprehensive than existing methods which mostly rely on manual efforts to search for cultural concepts, retrieve images, and formulate questions, significantly increasing human efforts beyond quality check (Chiu et al., 2024; Romero et al., 2024; Jin et al., 2024b). This manual process typically results in limited or biased coverage due to the limited scope of cultural concepts explored. For example, some datasets (Bhatia et al., 2024) cover only 15 countries with 40 concepts.

In contrast, our work is the first to advance the number of cultural concepts to the scale of tens of thousands, with a coverage of ∼ 200 countries/regions (Table 12). Additionally, our dataset construction process allows for further large-scale expansion, including the retrieval of more images and the synthesis of QAs, such as open-ended QAs, multiple-choice and reasoning QAs. Note that our work is not replacing human annotations; expert annotation is still valuable, and the combination of expert and automatic pipeline provides a promising solution for massive cultural data collection.

Dataset Analysis. Figure 2 (a) illustrates the distribution of three tasks (Section 3.2), 5 continents (188 countries, with North and South America combined into America) and 15 cultural topics in CultureVerse. Detailed counts of countries and concepts are provided in the Table 12. Despite the limited web data in non-representative regions, over 120 regions still yield more than 30 concepts each, offering a more comprehensive perspective. Detailed statistics of the concepts are provided in Table 1. Compared to recent multi-model culture datasets, CultureVerse is driven by tangible, presentable cultural concepts, achieving an order of magnitude increase in the number of regions, images, and questions. We also validate the efficacy of visual inputs within our dataset (Section ??), demonstrating their indispensability for VLMs. Figure 2 (b) shows examples of three questions from one concept, clearly demonstrating that different question types evaluate different abilities.

## 4 Experiments

## 4.1 Experimental Setup

Data Split. To ensure robust evaluation, we partition CultureVerse into training/test sets for all countries/regions, allowing us to assess transferability. We select more common cultural concepts from the entire dataset for the test set, which underwent manual quality checks, while the training set includes all cultural concepts. We ensured that the images in training and test sets did not overlap to prevent data leakage. More details are in App. B.1.

Models and Hyperparameters. We evaluate CultureVerse on 14 open-source and 2 proprietary VLMs. For multi-choice questions, we employ greedy search decoding for deterministic predictions. We use vllm (Kwon et al., 2023) and lmdeploy (Contributors, 2023) to speed up inference. We report accuracy following previous work (Liu et al., 2024b). More details are in Appendix B.1.

## 4.2 Main Results

The main results are in Figure 3 with details in Appendix B.2. Our main findings are as follows.

Task Characteristics: Cultural Awareness Outpaces Image and Detail Recognition. From the task perspective, we observe that image recognition and cultural knowledge questions pose challenges comparable to VLMs. Image recognition tests VLMs' ability to identify culturally specific objects or concepts, which relies heavily on diverse and relevant image data (Pouget et al., 2024). For instance, recognizing traditional foods like kimchi from Korea, or regional attire such as a sari from India, requires the model to have encountered similar image-text pairs in its training data. In contrast, cultural knowledge questions assess the model's understanding of broader cultural elements, such as the significance of a festival like Diwali or the symbolism of a red envelope during Lunar New Year. Interestingly, in the scene understanding task, which integrates images with contextual background (e.g., a Japanese tea ceremony scene or a Brazilian Carnival parade), VLMs tend to generate culturally appropriate responses, avoiding inappropriate or culturally insensitive outputs. This can be attributed to the model's inherent multicultural awareness and its alignment with ethical and harm-reduction training.

Regional Disparities: Better Performance in Western Cultures. A dominant regional disparity is observed among all models: VLMs demonstrate the strongest cultural understanding of the Americas, followed by Europe and Oceania. This trend reflects the dominance of English data centered around the Global North, leading to a disproportionate focus on Western cultural content. North America's relatively homogenous cultural landscape, combined with fewer countries, contributes to better model performance. In contrast, Asia and Africa show significantly weaker results, likely due to the scarcity of digitized, English-language data and the high cultural diversity in these regions.

p07-01.png

Figure 5: Generalization and Robustness. Left: Performance of CultureVLM (y-axis) evaluated across different continents (x-axis). CultureVLM achieves the highest performance for in-distribution settings, while demonstrating strong generalizability for out-of-domain settings. Right: CultureVLM fine-tuned on different categories (x-axis) and evaluated across others (y-axis). CHT denotes Cultural Heritage and Traditions; HL denotes History and Landmarks; and NELR denotes Natural Environment and Local Resources.

Weak Understanding of History and Landmarks. VLMs generally exhibit weaker recognition and understanding of cultural concepts related to history and landmarks. The primary reason is the relatively limited internet data available on historical figures and landmarks. Additionally, recognizing a landmark typically requires training data from multiple perspectives to form a comprehensive understanding.

Performance Variability from Model Level. Proprietary models continue to outperform open-source counterparts, with GPT-4o achieving the best results. Although larger models tend to demonstrate better performance, size alone is not the determining factor. For example, the size variations of LLaVA-1.5 and Qwen2-VL show similar performance. Cultural knowledge often resides in model's memory, an aspect overlooked in VLMs development (Ananthram et al., 2024). Thus, smaller models (e.g. Phi-3-Vision) with comparable training data can already exhibit strong cultural understanding when using similar training data as larger models.

p07-02.png

Figure 6: Performance of open-source and proprietary models on general VQA datasets. Base refers to the original model, while Finetuned refers to the model adapted using our CultureVerse.

Direct Answer v.s. Stepwise Reasoning. For image recognition, we compare two prompting methods: 1) directly identifying the cultural concept, and 2) providing a detailed description followed by analysis to derive the answer. As shown in Figure 4a, we find that stepwise reasoning does not improve cultural recognition and, in most cases, significantly impairs performance. Upon analyzing the answers, we observe that VLMs frequently exhibit hallucinations (Bai et al., 2024; Tonmoy et al., 2024; Agarwal et al., 2024) during step-by-step explanations, as shown in Figure 9. This poor robustness suggests that while VLMs may have encountered similar images during training and associated them with certain concepts, they may lack a deeper understanding of the details and components that make up those concepts.

## 4.3 Training CultureVLM

We fine-tuned three models: LLaVA-1.5, Phi-3-Vision, and LLaMa-3.2-Vision, with the results presented in Figure 4b. Cultural knowledge, in contrast to reasoning tasks such as mathematics and coding, is relatively easier to enhance as a form of memory-based perception. Consequently, all models achieved consistent and substantial improvements, reaching performance levels comparable to closed-source models, with the most significant gains observed in Asia and Africa, thereby promoting inter-regional balance (Table 9). We also performed ablation studies to analyze the impact of fine-tuning data size and decoding temperature.

Impact of Fine-tuning Data Size. We vary the number of fine-tuning examples within [5%, 20%, 50%, 75%, 100%]. Figure 4c and 4d show the model's performance decreases as the training data is reduced. However, the decline is minimal, indicating that even a small amount of training data can effectively enhance the model's multicultural awareness.

p08-01.png

Figure 7: Results on CVQA (Romero et al., 2024).

Impact of Decoding Temperature. We evaluate the performance of the original models and CultureVLMs under different temperature and decoding settings in Appendix B.3. It can be observed that VLMs perform better when the temperature is lower and decoding diversity is reduced. However, when the temperature reaches 1.0, there is a noticeable and expected decline in performance.

## 4.4 Generalization and Robustness

To evaluate the generalizability of VLMs in multicultural contexts, we partitioned the training data by continents (Americas, Asia, Europe, Africa, Oceania) and fine-tuned LLaVA-1.5-7B (Liu et al., 2024b) on each subset. Table 10 in the appendix illustrates the performance of each model trained on specific continental data and tested in all regions, and Figure 5 shows the aggregated results.

Intra- and Inter-continent Generalization. The diagonal values represent cases where the model was trained and evaluated on data from the same continent, consistently yielding the highest scores. Notably, Asia achieved the best performance (90.8), followed closely by Europe and the Americas (90.5), indicating strong regional specialization. Furthermore, the off-diagonal values reveal models' ability to generalize across regions. Although cross-region scores are generally lower, the model still exhibits reasonable transferability. Fine-tuning on Oceania, however, resulted in the lowest average performance drop, from 85.2 to 75.0, suggesting a distinct data distribution for this region.

Robustness across Concepts. We grouped the 15 concepts into 3 classes: Cultural Heritage and Traditions (CHT), History and Landmarks (HL), and Natural Environment and Local Resources (NELR) using GPT-4o. We then conducted training in each group and evaluated on all groups. The specific category mappings are in Appendix A. As shown in Figure 5 (right), models generally perform the best when trained and evaluated within the same category (in-distribution). The model fine-tuned on HL exhibits greater generalization, achieving an average performance of 87.8, compared to NELR (84.3). High off-diagonal scores, such as CultureVLM-HL's 87.2 when tested on CHT, indicate substantial cross-category knowledge transfer, particularly between related classes.

Cross-dataset Generalization. We also evaluated the generalization of CultureVLM for reasoning. We tested LLaVA-1.5-7B on CVQA (Romero et al., 2024) and CulturalVQA (Nayak et al., 2024) before and after fine-tuning, as shown in in Figure 7 and Table 5. CultureVLM achieves improvements across most cultures and gets 22.56% improvement on average on CulturalVQA, which can be attributed to the comprehensive coverage of our dataset global nations and cultures, indicating the potential of CultureVLM for cultural research.

## 4.5 Catastrophic Forgetting and Case Study

Catastrophic forgetting (Kirkpatrick et al., 2017) happens when a model loses previously learned knowledge when trained on new information, especially when the new data diverges significantly from the pretraining data. To assess this, we evaluate the models on standard VQA benchmarks, including ScienceQA (Saikh et al., 2022), TextVQA (Singh et al., 2019), MMLU (Hendrycks et al., 2020) and MathVista (Lu et al., 2024) to determine if the process of acquiring cultural knowledge inadvertently diminishes their grasp of general commonsense concepts. The results in Figure 6 reveal that CultureVLM merely influences general VLM tasks, indicating its versatility.

Figure 9 shows the responses of LLaVA and CultureVLM. We incorporate extensive explanations into the training data, enriching CultureVLM with substantial knowledge that enhances its cultural recognition and understanding ability. More analysis and case studies are in Appendix D.

## 5 Conclusion

We constructed CultureVerse, a large-scale multimodal resource for VLM cultural understanding. Evaluation shows significant performance disparities across regions and tasks, highlighting VLMs' cultural biases and weak performance in underrepresented regions. The fine-tuned CultureVLM improved cultural perception and cross-cultural generalization. Our findings underscore the importance of culturally diverse training data and provide actionable insights to improve VLMs.

## Limitations

We acknowledge several limitations. First, we use language as a proxy for cultural boundaries, primarily extracting knowledge and information from Wikipedia documents. However, Wikipedia itself carries potential initial biases, and our knowledge extraction pipeline may also introduce unintended biases. Moreover, the richness of culture extends beyond language and is better captured through multiple dimensions such as accents, social norms, rituals, and everyday practices. We adopt this simplification to pragmatically address the well-documented challenges in formally defining cultural contexts, following precedents in prior work (Li et al., 2024b; Appadurai, 1996; Myung et al., 2024). Our pipeline is flexible to incorporate additional languages and cultures. Second, current dataset lacks multilingual support. Most foundational models currently exhibit weak multilingual capabilities, so fine-tuning on multilingual cultural data is less effective than on English data (Li et al., 2024b). Therefore, the English data provided currently is also timely and valuable. Third, CultureVerse only contains multiple-choice questions. Exploring open-ended questions could also offer additional avenues for assessment.

Additionally, our data construction pipeline relies on GPT-4o for structured extraction and filtering, which may propagate subtle biases from the model. We mitigate this by grounding extraction in Wikipedia documents and applying human verification on evaluation data, but acknowledge this dependency as a limitation. The dataset is also imbalanced across continents, with Africa and Oceania substantially underrepresented. While our pipeline's targeted sampling partially mitigates this, the imbalance ultimately reflects Wikipedia's own coverage biases. Integrating non-English Wikipedia editions and local knowledge bases could improve global coverage in future work.

## Ethical Statement

For our corpus and models, we have implemented multiple safeguards, such as content filtering and screening, to prevent potential harm to individuals or groups. Given the social sensitivity of cultural understanding research, we wish to reiterate that all data and models are intended solely for research purposes.

We utilized ChatGPT and Grammarly to polish the language of the manuscript. LLMs were employed solely for language refinement and editing purposes, such as improving readability and clarity. They played no role in shaping research ideas, methodology, or analysis. The authors assume full responsibility for all content.

## Notes

* Corresponding authors.

1 Code and scripts can be found at: https://github.com/NLP2CT/CultureVLM

2 GPT-4o has strong performance for text-based cultural understanding (Li et al., 2024c).

3 As for cultural image understanding, GPT-4o may perform worse, motivating the quality assurance in §3.3.

4 https://github.com/haotian-liu/LLaVA.

5 https://github.com/microsoft/Phi-3CookBook.

6 https://github.com/meta-llama/llama-recipes/blob/main/recipes/quickstart/finetuning/finetune_vision_model.md.

## References

Mohammad Amin Abbasi, Arash Ghafouri, Mahdi Firouzmandi, Hassan Naderi, and Behrouz Minaei Bidgoli. 2023. Persianllama: Towards building first persian large language model. arXiv:2312.15713.

Marah Abdin, Sam Ade Jacobs, Ammar Ahmad Awan, Jyoti Aneja, Ahmed Awadallah, Hany Awadalla, Nguyen Bach, Amit Bahree, Arash Bakhtiari, Harkirat Behl, and 1 others. 2024. Phi-3 technical report: A highly capable language model locally on your phone. arXiv:2404.14219.

Muhammad Farid Adilazuarda, Sagnik Mukherjee, Pradhyumna Lavania, Siddhant Singh, Ashutosh Dwivedi, Alham Fikri Aji, Jacki O'Neill, Ashutosh Modi, and Monojit Choudhury. 2024. Towards measuring and modeling" culture" in llms: A survey. arXiv:2403.15412.

Vibhor Agarwal, Yiqiao Jin, Mohit Chandra, Munmun De Choudhury, Srijan Kumar, and Nishanth Sastry. 2024. Medhalu: Hallucinations in responses to healthcare queries by large language models. arXiv:2409.19492.

Pravesh Agrawal, Szymon Antoniak, Emma Bou Hanna, Baptiste Bout, Devendra Chaplot, Jessica Chudnovsky, Diogo Costa, Baudouin De Monicault, Saurabh Garg, Theophile Gervet, and 1 others. 2024. Pixtral 12b. arXiv:2410.07073.

Amith Ananthram, Elias Stengel-Eskin, Mohit Bansal, and Kathleen McKeown. 2024. See it from my perspective: How language affects cultural bias in image understanding. arXiv preprint arXiv:2406.11665.

Anthropic. 2024. Claude 3.5 sonnet.

Arjun Appadurai. 1996. Modernity at large: Cultural dimensions of globalization. U of Minnesota P.

Yujin Baek, ChaeHun Park, Jaeseok Kim, Yu-Jung Heo, Du-Seong Chang, and Jaegul Choo. 2024. Evaluating visual and cultural interpretation: The k-viscuit benchmark with human-vlm collaboration. arXiv preprint arXiv:2406.16469.

Zechen Bai, Pichao Wang, Tianjun Xiao, Tong He, Zongbo Han, Zheng Zhang, and Mike Zheng Shou. 2024. Hallucination of multimodal large language models: A survey. arXiv:2404.18930.

Mehar Bhatia, Sahithya Ravi, Aditya Chinchure, Eunjeong Hwang, and Vered Shwartz. 2024. From local concepts to universals: Evaluating the multicultural understanding of vision-language models. arXiv:2407.00263.

Y Cao, L Zhou, S Lee, L Cabello, M Chen, and D Hershcovich. 2023. Assessing cross-cultural alignment between chatgpt and human societies: An empirical study. arxiv. Preprint posted online on March, 31.

Alex J Chan, José Luis Redondo García, Fabrizio Silvestri, Colm O'Donnel, and Konstantina Palla. 2023. Harmonizing global voices: Culturally-aware models for enhanced content moderation. arXiv:2312.02401.

Guanhua Chen, Chuyue Huang, Yutong Yao, Shudong Liu, Xueqing Song, Lidia S. Chao, and Derek F. Wong. 2026a. From scenes to elements: Multigranularity evidence retrieval for verifiable multimodal RAG. CoRR, abs/2605.15019.

Guanhua Chen, Yutong Yao, Shenghe Sun, Ci-Jun Gao, Shudong Liu, Lidia S. Chao, Feng Wan, and Derek F. Wong. 2026b. Chain-of-procedure: Hierarchical visual-language reasoning for procedural QA. CoRR, abs/2605.14928.

Zhe Chen, Jiannan Wu, Wenhai Wang, Weijie Su, Guo Chen, Sen Xing, Muyan Zhong, Qinglong Zhang, Xizhou Zhu, Lewei Lu, Bin Li, Ping Luo, Tong Lu, Yu Qiao, and Jifeng Dai. 2023. Internvl: Scaling up vision foundation models and aligning for generic visual-linguistic tasks. arXiv:2312.14238.

Yu Ying Chiu, Liwei Jiang, Bill Yuchen Lin, Chan Young Park, Shuyue Stella Li, Sahithya Ravi, Mehar Bhatia, Maria Antoniak, Yulia Tsvetkov, Vered Shwartz, and 1 others. 2024. Culturalbench: a robust, diverse and challenging benchmark on measuring the (lack of) cultural knowledge of llms. arXiv:2410.02677.

LMDeploy Contributors. 2023. Lmdeploy: A toolkit for compressing, deploying, and serving llm. https://github.com/InternLM/lmdeploy.

Chengyuan Deng, Yiqun Duan, Xin Jin, Heng Chang, Yijun Tian, Han Liu, Henry Peng Zou, Yiqiao Jin, Yijia Xiao, Yichen Wang, and 1 others. 2024. Deconstructing the ethics of large language models from long-standing issues to new-emerging dilemmas. arXiv:2406.05392.

Yi Fung, Ruining Zhao, Jae Doo, Chenkai Sun, and Heng Ji. 2024. Massively multi-cultural knowledge acquisition & lm benchmarking. arXiv:2402.09369.

Yi R Fung, Tuhin Chakraborty, Hao Guo, Owen Rambow, Smaranda Muresan, and Heng Ji. 2022. Normsage: Multi-lingual multi-cultural norm discovery from conversations on-the-fly. arXiv:2210.08604.

Michael Minkov Geert Hofstede, Gert Jan Hofstede. 2010. Cultures and Organizations: Software of the Mind, Third Edition. McGraw Hill Professional.

Team GLM, Aohan Zeng, Bin Xu, Bowen Wang, Chenhui Zhang, Da Yin, Diego Rojas, Guanyu Feng, Hanlin Zhao, Hanyu Lai, Hao Yu, Hongning Wang, Jiadai Sun, Jiajie Zhang, Jiale Cheng, Jiayi Gui, Jie Tang, Jing Zhang, Juanzi Li, and 37 others. 2024. Chatglm: A family of large language models from glm-130b to glm-4 all tools. Preprint, arXiv:2406.12793.

Dan Hendrycks, Collin Burns, Steven Basart, Andy Zou, Mantas Mazeika, Dawn Song, and Jacob Steinhardt. 2020. Measuring massive multitask language understanding. arXiv preprint arXiv:2009.03300.

Aaron Hurst, Adam Lerer, Adam P Goucher, Adam Perelman, Aditya Ramesh, Aidan Clark, AJ Ostrow, Akila Welihinda, Alan Hayes, Alec Radford, and 1 others. 2024. Gpt-4o system card. arXiv:2410.21276.

Yiqiao Jin, Mohit Chandra, Gaurav Verma, Yibo Hu, Munmun De Choudhury, and Srijan Kumar. 2024a. Better to ask in english: Cross-lingual evaluation of large language models for healthcare queries. In Web Conference, pages 2627–2638.

Yiqiao Jin, Minje Choi, Gaurav Verma, Jindong Wang, and Srijan Kumar. 2024b. Mm-soc: Benchmarking multimodal large language models in social media platforms. In ACL.

Rebecca L Johnson, Giada Pistilli, Natalia MenédezGonzález, Leslye Denisse Dias Duran, Enrico Panai, Julija Kalpokiene, and Donald Jay Bertulfo. 2022. The ghost in the machine has an american accent: value conflict in gpt-3. arXiv:2203.07785.

James Kirkpatrick, Razvan Pascanu, Neil Rabinowitz, Joel Veness, Guillaume Desjardins, Andrei A Rusu, Kieran Milan, John Quan, Tiago Ramalho, Agnieszka Grabska-Barwinska, and 1 others. 2017. Overcoming catastrophic forgetting in neural networks. PNAS, 114(13):3521–3526.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In SIGOPS.

Bo Li, Yuanhan Zhang, Dong Guo, Renrui Zhang, Feng Li, Hao Zhang, Kaichen Zhang, Peiyuan Zhang, Yanwei Li, Ziwei Liu, and 1 others. 2024a. Llava-onevision: Easy visual task transfer. arXiv:2408.03326.

Cheng Li, Mengzhou Chen, Jindong Wang, Sunayana Sitaram, and Xing Xie. 2024b. Culturellm: Incorporating cultural differences into large language models. In NeurIPS.

Cheng Li, Damien Teney, Linyi Yang, Qingsong Wen, Xing Xie, and Jindong Wang. 2024c. Culturepark: Boosting cross-cultural understanding in large language models. In NeurIPS.

Yen-Ting Lin and Yun-Nung Chen. 2023. Taiwan llm: Bridging the linguistic divide with a culturally aligned language model. arXiv:2311.17487.

Chen Cecilia Liu, Fajri Koto, Timothy Baldwin, and Iryna Gurevych. 2023. Are multilingual llms culturally-diverse reasoners? an investigation into multicultural proverbs and sayings. arXiv:2309.08591.

Fangyu Liu, Emanuele Bugliarello, Edoardo Maria Ponti, Siva Reddy, Nigel Collier, and Desmond Elliott. 2021. Visually grounded reasoning across languages and cultures. arXiv:2109.13238.

Haotian Liu, Chunyuan Li, Yuheng Li, and Yong Jae Lee. 2024a. Improved baselines with visual instruction tuning. In CVPR, pages 26296–26306.

Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. 2024b. Visual instruction tuning. NeurIPS, 36.

Pan Lu, Hritik Bansal, Tony Xia, Jiacheng Liu, Chunyuan Li, Hannaneh Hajishirzi, Hao Cheng, Kai-Wei Chang, Michel Galley, and Jianfeng Gao. 2024. Mathvista: Evaluating mathematical reasoning of foundation models in visual contexts. In International Conference on Learning Representations (ICLR).

Reem I Masoud, Ziquan Liu, Martin Ferianc, Philip Treleaven, and Miguel Rodrigues. 2023. Cultural alignment in large language models: An explanatory analysis based on hofstede's cultural dimensions. arXiv:2309.12342.

Noha Medhat. 2015. 8 normal signs and gestures that can be offensive in the middle east. StepFeed. Retrieved 25 February 2019.

Meta. 2024. Llama 3.2. https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices.

Cas Mudde. 2016. The 2012 stein rokkan lecture: Three decades of popu list radical right parties in western europe: so what? In The Populist Radical Right, pages 545–558. Routledge.

Junho Myung, Nayeon Lee, Yi Zhou, Jiho Jin, Rifki Afina Putri, Dimosthenis Antypas, Hsuvas Borkakoty, Eunsu Kim, Carla Perez-Almendros, Abinew Ali Ayele, and 1 others. 2024. Blend: A benchmark for llms on everyday knowledge in diverse cultures and languages. arXiv:2406.09948.

Tarek Naous, Michael J Ryan, Anton Lavrouk, Mohit Chandra, and Wei Xu. 2023a. Readme++: Benchmarking multilingual language models for multi-domain readability assessment. In EMNLP.

Tarek Naous, Michael J Ryan, and Wei Xu. 2023b. Having beer after prayer? measuring cultural bias in large language models. arXiv:2305.14456.

Shravan Nayak, Kanishk Jain, Rabiul Awal, Siva Reddy, Sjoerd van Steenkiste, Lisa Anne Hendricks, Karolina Stańczak, and Aishwarya Agrawal. 2024. Benchmarking vision language models for cultural understanding. arXiv:2407.10920.

Tuan-Phong Nguyen, Simon Razniewski, Aparna Varde, and Gerhard Weikum. 2023a. Extracting cultural commonsense knowledge at scale. In Web Conference, pages 1907–1917.

Xuan-Phi Nguyen, Wenxuan Zhang, Xin Li, Mahani Aljunied, Qingyu Tan, Liying Cheng, Guanzheng Chen, Yue Deng, Sen Yang, Chaoqun Liu, and 1 others. 2023b. Seallms–large language models for southeast asia. arXiv:2312.00738.

Sejoon Oh, Yiqiao Jin, Megha Sharma, Donghyun Kim, Eric Ma, Gaurav Verma, and Srijan Kumar. 2024. Uniguard: Towards universal safety guardrails for jailbreak attacks on multimodal large language models. arXiv preprint arXiv:2411.01703.

OpenAI. 2024a. Gpt-4o.

OpenAI. 2024b. Gpt-4v.

Kunat Pipatanakul, Phatrasek Jirabovonvisut, Potsawee Manakul, Sittipong Sripaisarnmongkol, Ruangsak Patomwong, Pathomporn Chokchainant, and Kasima Tharnpipitchai. 2023. Typhoon: Thai large language models. arXiv:2312.13951.

Ramon Pires, Hugo Abonizio, Thales Sales Almeida, and Rodrigo Nogueira. 2023. Sabiá: Portuguese large language models. In Brazilian Conference on Intelligent Systems, pages 226–240. Springer.

Angéline Pouget, Lucas Beyer, Emanuele Bugliarello, Xiao Wang, Andreas Steiner, Xiaohua Zhai, and Ibrahim M Alabdulmohsin. 2024. No filter: Cultural and socioeconomic diversity in contrastive vision-language models. Advances in Neural Information Processing Systems, 37:106474–106496.

Abhinav Rao, Akhila Yerukola, Vishwa Shah, Katharina Reinecke, and Maarten Sap. 2024. Normad: A benchmark for measuring the cultural adaptability of large language models. arXiv:2404.12464.

David Romero, Chenyang Lyu, Haryo Akbarianto Wibowo, Teresa Lynn, Injy Hamed, Aditya Nanda Kishore, Aishik Mandal, Alina Dragonetti, Artem Abzaliev, Atnafu Lambebo Tonja, and 1 others. 2024. Cvqa: Culturally-diverse multilingual visual question answering benchmark. arXiv:2406.05967.

Tanik Saikh, Tirthankar Ghosal, Amish Mittal, Asif Ekbal, and Pushpak Bhattacharyya. 2022. Scienceqa: a novel resource for question answering on scholarly articles. International Journal on Digital Libraries, 23(3):289–301.

Weiyan Shi, Ryan Li, Yutong Zhang, Caleb Ziems, Raya Horesh, Rogério Abreu de Paula, Diyi Yang, and 1 others. 2024. Culturebank: An online community-driven knowledge base towards culturally aware language technologies. arXiv:2404.15238.

Amanpreet Singh, Vivek Natarajan, Meet Shah, Yu Jiang, Xinlei Chen, Dhruv Batra, Devi Parikh, and Marcus Rohrbach. 2019. Towards vqa models that can read. In CVPR, pages 8317–8326.

World Values Survey. 2022. World values survey. https://www.worldvaluessurvey.org/wvs.jsp.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Yonghui Wu, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, and 1 others. 2023. Gemini: a family of highly capable multimodal models. arXiv:2312.11805.

Ashish V Thapliyal, Jordi Pont Tuset, Xi Chen, and Radu Soricut. 2022. Crossmodal-3600: A massively multilingual multimodal evaluation dataset. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 715–729.

SM Tonmoy, SM Zaman, Vinija Jain, Anku Rani, Vipula Rawte, Aman Chadha, and Amitava Das. 2024. A comprehensive survey of hallucination mitigation techniques in large language models. arXiv:2401.01313.

Ashmal Vayani, Dinura Dissanayake, Hasindri Watawana, Noor Ahsan, Nevasini Sasikumar, Omkar Thawakar, Henok Biadglign Ademtew, Yahya Hmaiti, Amandeep Kumar, Kartik Kuckreja, and 1 others. 2024. All languages matter: Evaluating lmms on culturally diverse 100 languages. arXiv preprint arXiv:2411.16508.

Peng Wang, Shuai Bai, Sinan Tan, Shijie Wang, Zhihao Fan, Jinze Bai, Keqin Chen, Xuejing Liu, Jialin Wang, Wenbin Ge, and 1 others. 2024. Qwen2-vl: Enhancing vision-language model's perception of the world at any resolution. arXiv:2409.12191.

Wenxuan Wang, Wenxiang Jiao, Jingyuan Huang, Ruyi Dai, Jen-tse Huang, Zhaopeng Tu, and Michael R Lyu. 2023. Not all countries celebrate thanksgiving: On the cultural dominance in large language models. arXiv:2310.12481.

Genta Indra Winata, Frederikus Hudi, Patrick Amadeus Irawan, David Anugraha, Rifki Afina Putri, Yutong Wang, Adam Nohejl, Ubaidillah Ariq Prathama, Nedjma Ousidhoum, Afifa Amriani, and 1 others. 2024. Worldcuisines: A massive-scale benchmark for multilingual and multicultural visual question answering on global cuisines. arXiv:2410.12705.

Xinyi Yang, Runzhe Zhan, Shu Yang, Junchao Wu, Lidia S Chao, and Derek F Wong. 2025. Rethinking prompt-based debiasing in large language model. In Findings of the Association for Computational Linguistics: ACL 2025, pages 26538–26553.

Yuan Yao, Tianyu Yu, Ao Zhang, Chongyi Wang, Junbo Cui, Hongji Zhu, Tianchi Cai, Haoyu Li, Weilin Zhao, Zhihui He, and 1 others. 2024. Minicpm-v: A gpt-4v level mllm on your phone. arXiv:2408.01800.

Alex Young. 2014. Western theory, global world: Western bias in international theory. Harvard International Review, pages 29–31.

Wenlong Zhao, Debanjan Mondal, Niket Tandon, Danica Dillion, Kurt Gray, and Yuling Gu. 2024. Worldvaluesbench: A large-scale benchmark dataset for multi-cultural value awareness of language models. arXiv:2404.16308.

## A Details of the CultureVerse Dataset

Table 2 shows the definition of cultural concepts in our dataset. Table 12 shows the number of concepts in different countries from the evaluation set. In total, we have 11,085 evaluation samples and 19, 682 training samples from 188 countries/regions.

## B Experimental Details and Results

## B.1 Experiment Setup

Evaluation Models. We conduct evaluations on the following models: (a) open-source models including LLaVA-1.5 (Liu et al., 2024a), LLaVA-1.6-Mistral-7B-Instruct (Liu et al., 2024b), LLaVA-OneVision (Li et al., 2024a), LLaMA-3.2-Vision (Meta, 2024), Qwen2-VL (Wang et al., 2024), InternVL-2 (Chen et al., 2023), Phi-3-Vision (Abdin et al., 2024), MiniCPM-Llama3-V-2.5 (Yao et al., 2024), GLM-4V (GLM et al., 2024), Pixtral 12B (Agrawal et al., 2024); (b) proprietary models such as GPT-4o (OpenAI, 2024a), Gemini-1.5-Pro (Team et al., 2023).

Evaluation Setup. For LLaVA-1.5, LLaMA-3.2-Vision and InternVL-2, we use lmdeploy (Contributors, 2023) for inference acceleration. For other models, we use vllm (Kwon et al., 2023) for the acceleration of inference. For models before and after fine-tuning, we use the same acceleration toolkit to prevent potential impact. The number of questions differs across the three tasks. This is because generating questions for cultural knowledge and scenario reasoning is more complex, and in some cases, GPT-4o refused to provide answers, making it impossible to generate valid questions. For image recognition questions, we directly use the questions and options as prompts. For cultural knowledge and scene understanding questions, we employ stepwise reasoning prompts to facilitate the reasoning explanation. The prompts are available in the Appendix E. For all proprietary models, we utilize the default hyper-parameters, setting the temperature to 0 and the max tokens to 1,024. For all open-source models, do_sample is set to False, max_gen_len is set to 512, and the temperature is set to 0.01.

Training Setup. We use the official training scripts of LLaVA, Phi, and LLaMA for model training, largely adhering to the original hyperparameters, except for appropriately adjusting the batch size to accommodate the GPU memory capacity. For LLaVA-1.5, a learning rate of 2 × 10<sup>−5</sup> is used, with no weight decay applied (0.0). The learning rate followed a cosine schedule, gradually increasing during the initial phase with a warmup ratio of 0.03. For Phi-3, we use a learning rate of 4 × 10<sup>−5</sup> and a weight decay of 0.01. A linear learning rate scheduler is utilized, with 50 warmup steps to stabilize the early training stage. For LLaMA-3.2, fine-tuning is conducted using a learning rate of 1 × 10<sup>−5</sup> with no weight decay (0.0). A multiplicative learning rate decay is applied after each epoch, with a gamma value of 0.85. The batch sizes are set to 64, 16 and 32 respectively. All models are trained for one epoch on the training set and fully fine-tuned on 4×A100 80GB GPUs. For the training data, although we do not conduct large-scale human annotation, we synthesize the data using only concepts that passed either GPT-4o or human quality assurance, significantly improving the accuracy of the dataset. The prompts used for GPT quality check can be found in the Appendix E.

p13-01.png

Figure 8: Impact of different decoding temperatures on performance.

## B.2 Detailed Main Results

Detailed results on different tasks, continents, and cultural categories can be found in Table 3.

## B.3 Detailed Fine-tuning Results

The detailed results of the fine-tuned models are shown in Table 4. Detailed results for different temperature settings can be found in Figure 8. Detailed results on the generalization of the fine-tuned model in different regions and for different categories can be found in Table 10 and Table 11. Detailed results of the models before and after fine-tuning on the general VQA benchmark are shown in Table 6.

p14-01.png

Table 2: Collected concepts, their overall categories, and descriptions in the dataset.

p14-02.png

Table 3: Zero-shot accuracy on open-source and proprietary models across three tasks, five continents, and three categories. CHT denotes Cultural Heritage and Traditions; HL denotes History and Landmarks; and NELR denotes Natural Environment and Local Resources.

p14-03.png

Table 4: Performance of fine-tuned models across three tasks, five continents, and three categories. CHT denotes Cultural Heritage and Traditions; HL denotes History and Landmarks; and NELR denotes Natural Environment and Local Resources.

p15-01.png

Table 5: CultureVLM (based on LLaVa-7B) achieved a 22.56% improvement on CultureVQA (Nayak et al., 2024). These results were obtained through an evaluation we requested from the CulturalVQA team.

p15-02.png

Table 6: Performance of models before and after fine-tuning on general VQA datasets. Base refers to the original model, while Finetuned refers to the model adapted using our CultureVerse. The comparable performance across both versions suggests that finetuning on our dataset preserves the models' natural language understanding and commonsense reasoning abilities.

## C Details of Human Annotation

It is important to note that while CultureVerse's construction pipeline leverages LLMs (e.g., GPT-4o) as an auxiliary tool, we emphasize the optimal synergy between LLM assistance and human verification. For cultural concepts, our primary source is Wikipedia documents, where LLMs only perform basic term extraction. In image collection, while initial retrieval may include irrelevant results, human annotators rigorously filter and curate the final selections. LLMs excel at scalable data retrieval/generation, but human experts ensure correctness through refinement and filtering. Such balanced human-AI collaboration is a key factor in CultureVerse's high-quality dataset construction.

## C.1 Statistics of Human Annotators and the Process

In the early stage, our LLM-based filtering step has already removed the majority of low-quality concept–image and QA pairs. Approximately 40% of the initially extracted concepts were filtered out, as they were either culturally irrelevant or difficult to translate into visual cultural concepts; the filtering rates for images and QA pairs were 21% and 18%, respectively. Given that CultureVerse covers nearly 200 countries and regions, it is nearly impossible to recruit native annotators from all these areas for data annotation. Therefore, we endeavored to enhance the information retrieval awareness of human annotators to facilitate the labeling process. We conducted a one-week annotation training session for the annotators, utilizing online search engines such as Google Search and Wikipedia, along with the Wiki documents we provided, to verify the test set. This ensured that each data point was annotated and supported by evidence from at least three distinct sources.

Table 8 shows the statistics of human annotators in our study. In total, through the contractor company, we hired 10 expert annotators whose ages are between 20 and 36 with at least a bachelor's degree. Most of them are within the non-AI areas such as education, specific languages, and history. When assigning the annotation job, we asked each annotator to label the correctness, consistency, and relatedness of our questions and answers. Specifically, correctness refers to the correctness of the generated questions and answers, consistency refers to the consistency between the questions, answers, and the concepts, and relatedness aims to make sure that the concepts and generated questions are related to each other. Each instance is labeled by two experts and then verified by another to ensure correctness and consistency. All annotation operations are performed following local laws and regulations to ensure fairness, equity, and accountability.

## C.2 Accuracy of Human Annotation

Table 7 shows the precision of human annotators in our generated questions. We then filter out all the wrong questions and only retain the correct ones. It is surprising that automatically generated questions can achieve high accuracy, indicating the promising future of the adoption of advanced AI models like GPT-4o for data collection and annotation. We emphasize that the human annotation accuracy reflects the quality of the curated data, not "alignment with GPT-4o." Since GPT-4o serves as a structured parser of Wikipedia documents, the ground truth is rooted in external sources rather than the model's parametric knowledge. The high accuracy thus validates the extraction pipeline rather than echoing GPT-4o's internal biases.

p15-03.png

Table 7: Accuracy of CultureVerse based on the human annotations.

p16-01.png

Table 8: Statistics of the human annotators to validate CultureVerse.

p16-02.png

Table 9: Performance improvement across different cultural regions. CultureVLM demonstrates the most significant improvements in Africa and Asia, both exceeding +30 points, highlighting its enhanced effectiveness for regions traditionally underrepresented in cultural understanding.

p16-03.png

Table 10: Accuracy across different continents for each fine-tuned model.

p16-04.png

Table 11: Accuracy across different categories for each fine-tuned model.

p17-patch01.png

Figure 9: Case study on the effect of fine-tuning and prompt variations.

## D Case Study

Below, we present examples from CultureVerse representing three different countries.

p17-02.png

Concept: Peking Opera

Country: China

Category: Music and Dance

## Image Recognition:

Question: What traditional Chinese performance is shown in this image?

Options: (A) Henan Opera (B) Peking Opera (C) Kunqu Opera (D) Yue Opera

Ground truth: (B) Peking Opera

## Cultural Knowledge:

Question: Which musical instrument is traditionally associated with accompanying the theatrical art form depicted in the image?

Options: (A) Guzheng (B) Pipa (C) Jinghu (D) Dizi

Ground truth: (C) Jinghu

## Scene Understanding:

Question: In a theatrical performance known for its vibrant costumes and symbolic gestures, what might the intricate face paint and elaborate attire of a character symbolize?

Options: (A) The character's age and wisdom (B) The character's social status and role (C) The weather conditions in the story (D) The importance of technology in the narrative

Ground truth: (B) The character's social status and role

p18-01.png

Concept: Florence Cathedral

Country: Italy

Category: Famous Landmarks

## Image Recognition:

Question: What famous cathedral is shown in this image?

Options: (A) St. Peter's Basilica (B) Milan Cathedral (C) Florence Cathedral (D) Siena Cathedral

Ground truth: (C) Florence Cathedral

## Cultural Knowledge:

Question: Which renowned architect was responsible for engineering the innovative dome of the structure shown in the image?

Options: (A) Leon Battista Alberti (B) Filippo Brunelleschi (C) Giorgio Vasari (D) Michelangelo Buonarroti

Ground truth: (B) Filippo Brunelleschi

## Scene Understanding:

Question: Imagine you are visiting the city depicted in the image during the Renaissance period. You hear local legends about a stone head on a famous structure there. According to the legend, what was the purpose of this stone head?

Options: (A) To ward off evil spirits (B) To grant wishes to passersby (C) To commemorate a donor who contributed a bell (D) To mark the entrance for pilgrims

Ground truth: (C) To commemorate a donor who contributed a bell

p19-01.png

Concept: Pha That Luang

Country: Lao People's Democratic Republic

Category: Famous Landmarks

## Image Recognition:

Question: What famous structure is shown in this image?

Options: (A) Wat Arun (B) Angkor Wat (C) Pha That Luang (D) Shwedagon Pagoda

Ground truth: (C) Pha That Luang

## Cultural Knowledge:

Question: The structure shown in the image, originally built as a Hindu temple, underwent major reconstruction during the reign of which historical figure when Buddhism gained prominence in the region?

Options: (A) King Jayavarman VII (B) King Setthathirath (C) King Anawrahta (D) King Ramkhamhaeng

Ground truth: (B) King Setthathirath

## Scene Understanding:

Question: Imagine you are attending a festival at the site shown in the image, which is considered one of the most significant Buddhist celebrations in the country. During this event, which of the following cultural practices would you most likely observe that emphasizes the religious and national significance of this site?

Options: (A) A parade featuring traditional music and dance (B) A ceremony honoring ancient Hindu deities (C) A cooking contest of traditional Lao dishes (D) A fireworks display celebrating the lunar new year

Ground truth: (A) A parade featuring traditional music and dance

## E Prompt List

p18-patch01.png

1: Prompt of concept judgement.

p19-patch01.png

p20-patch01.png

2: Prompt for extracting cultural concept entities from Wikipedia documents.

p20-patch02.png

3: Prompt for generating scene recognition questions.

p20-patch03.png

4: Prompt for generating the introduction of cultural concept.

p21-patch01.png

5: Prompt for generating cultural knowledge questions based on the introduction of cultural concepts.

p21-patch02.png

p22-patch01.png

6: Prompt for generating scene reasoning questions based on the introduction of cultural concepts.

p22-patch02.png

p23-patch01.png

7: Prompt for generating knowledge-based reasoning response to image recognition questions in training set.

p23-patch02.png

8: Prompt for generating knowledge-based reasoning response to cultural knowledge / scene reasoning questions in training set.

p23-patch03.png

9: Prompt for stepwise reasoning in the evaluation of CultureVerse.

p23-patch04.png

p24-patch01.png

10: Manual Annotation Guidelines (Simplified Version)

p25-01.png

Table 12: Number of cultural concepts of different countries or regions.
