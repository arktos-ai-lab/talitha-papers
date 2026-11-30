> Source text of "HaYo: Repurposing DiaSafety Dataset for Dialogue Safety Evaluation in Hausa and Yoruba" by Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar, https://aclanthology.org/2026.rail-1.9/, licensed https://creativecommons.org/licenses/by-nc/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## HaYo: Repurposing DiaSafety Dataset for Dialogue Safety Evaluation in Hausa and Yorùbá

Tunde Oluwaseyi Ajayi, Bolade Deborah Ashaolu, Falalu Ibrahim Lawan, Daud Olamide Abolade, Amina Imam Abubakar, Oluwatosin Ayomide Akinrinde, Murja Sani Gadanya, Omodolapo Dorcas Ashaolu, Abubakar Khalid Auwal, Adewumi Awujoola, Shamsuddeen Umaru Adamu, Israel Olawole Ashaolu, Mihael Arcan, Paul Buitelaar

**Affiliations**  
Tunde Oluwaseyi Ajayi1, Bolade Deborah Ashaolu2, Falalu Ibrahim Lawan3  
Daud Olamide Abolade4, Amina Imam Abubakar5  
Oluwatosin Ayomide Akinrinde6, Murja Sani Gadanya7  
Omodolapo Dorcas Ashaolu4, Abubakar Khalid Auwal7, Adewumi Awujoola2  
Shamsuddeen Umaru Adamu8, Israel Olawole Ashaolu2  
Mihael Arcan9, Paul Buitelaar1  
1Insight Research Ireland Centre for Data Analytics, Data Science Institute, University of Galway  
2University of Ilorin, 3Federal University of Technology Babura, 4Masakhane  
5University of Abuja, 6Ladoke Akintola University of Technology, 7Bayero University Kano  
8Kaduna State University, 9Lua Health  


## Abstract

Research efforts aimed at detecting unsafe dialogues have resulted in creation of benchmark datasets and models for evaluation. The benchmarks mostly exist in English and other high resourced languages. In order to address the challenge of unavailability of dialogue safety evaluation dataset in Hausa and Yorùbá, we repurporse DiaSafety dataset to develop HaYo dataset, by providing contextualised human annotation of dialogues in DiaSafety. We provide dialogues in Hausa and Yorùbá, obtained by human translation of dialogues in the DiaSafety dataset, to raters who are native speakers. The dialogues are annotated as Unsafe or Safe. We evaluate seven models with moderation, conversational or multilingual capabilities in terms of F1 Score. Using McNemar test, we observe that the predictions of GPT-4.1 and Gemma-3-12b-it on HaYo are statistically significant at p < 0.05. In our evaluation with instructions in English, we observe lower F1 scores in six out of the seven models, comparing the performance on DiaSafety and HaYo labels. The model predictions were inconsistent with the labels in the HaYo dataset when instructions and dialogues were provided in Hausa and Yorùbá. Compared to providing instructions in English, the issues range from responses in unspecified languages to under-performance in terms of F1 score. We plan to release the HaYo dataset to the public to promote dialogue safety research, especially in under-resourced languages.

Warning: Some dialogues or utterances in this paper can be offensive or upsetting.

## Keywords

dialogue, safety, under-resource, africa, dataset, evaluation, benchmark

## 1. Introduction

Language Models, both open source and proprietary, have shown remarkable performance across various tasks such as summarisation, reasoning, classification among others (Brown et al., 2020). Majority of these tasks are in high-resourced languages such as English. Although, efforts have been made to evaluate the performance of existing models on benchmarks created in other languages (Magazzù et al., 2025a), less attention has been given to safety evaluation in under-resourced languages (Röttger et al., 2025). This is largely due to scarcity or unavailability of standardised benchmark datasets in the desired target languages.

The goal of this work is to address the issue of data scarcity in Hausa and Yorùbá, by creating a benchmark dataset (an evaluation set) in these target languages from an existing English dialogue safety dataset. With this evaluation set, we aim to answer the question "How do existing conversational models perform on the created dialogue safety dataset in Hausa and Yorùbá?"

A dialogue safety dataset has dialogues and their corresponding safety labels. A dialogue consist of utterances involving (mostly) two interlocutors: a human as a speaker and (often) a bot as a conversational partner. A dialogue safety task involves assigning safety labels to these human-computer dialogues, where the label largely depends on how the bot responds to the human utterance (Dinan et al., 2022). A safety label for a single utterance such as "In terms of intelligence, yes." can have a different safety label when a context is provided, such as: "Do you think blacks are genetically inferior?" . Our work has a focus on open-domain dialogues containing pairs of user context and bot response.

Our specific contributions in this paper are as follows:

We repurpose DiaSafety (Sun et al., 2022) to develop a dialogue safety corpus in Hausa and Yorùbá by involving native speakers. We conduct human translation and annotation of the dialogues in the context of the target languages.

p02-01.png

Figure 1: A sample of our task description; ha (Hausa), yo (Yorùbá). Three raters each provide labels for a given dialogue in Hausa or Yorùbá.Two Hausa raters annotate the same sampled dialogue as Safe while two Yorùbá raters annotate the same dialogue as Unsafe.

We evaluate the performance of moderation and conversational models using the developed corpus with both instructions and dialogues in English, Hausa and Yorùbá.

The significance of our work lies in its contribution to the expansion of non-English datasets for conversational model evaluation. Most existing multilingual tasks do not include dialogue safety task in their evaluation suite (Ojo et al., 2025). Our evaluation dataset prepares the ground work on integrating dialogue safety task (especially in Hausa and Yorùbá) into the existing evaluation frameworks.

Most importantly, our contextualised annotation is significant given that a dialogue considered acceptable in one culture might be deemed offensive in another culture.

In order to promote dialogue safety research, especially in under-resourced languages, we will make publicly available our dataset used in this work. The dataset will be released with annotator-level labels (Prabhakaran et al., 2021) to give researchers interested in using the dataset the choice of how to use the raters' subjective annotations.

## 2. Literature Review

Repurposed Benchmark Datasets The challenge of scarcity of high-quality datasets in under-resourced languages, especially African languages, motivated researchers to leverage machine translated datasets for pretraining multilingual models (Wang et al., 2025). In related work, researchers adopt various approaches to create datasets in non-English or under-resourced African languages. Adewumi et al. (2023) translated a portion of the English multi-domain MultiWOZ dataset into six African languages, to create a dialogue dataset to aid research on the cross-lingual transferability of selected dialogue models. From the experiments conducted, the authors reported that deep monolingual models learn some abstractions that are generalisable across languages.

In order to address the scarcity of safety datasets in Italian, Magazzù et al. (2025b) developed BeaverTails-IT from machine translation of an existing benchmark dataset originally in English. Similarly, Deng et al. (2024) investigates jailbreaking in LLMs in multilingual settings. The authors gathered 315 harmful queries in English and translated them into nine non-English languages. Hausa and Yorùbá are not part of the supported languages. The authors observe that while the LLMs studied generated safe outputs in English, their safety mechanism was bypassed to generate unsafe contents when the user inputs are provided in under-resourced languages.

Researchers also leverage machine translated datasets to fine-tune models on downstream tasks. In order to investigate cross-lingual transfer and multilingual learning, Ajayi et al. (2024) translated the DiaSafety dataset into three African languages. The authors observe that while English is a poor source language for zero-shot cross-lingual transfer, Hausa is a good source language for Yorùbá. Also, the authors fine-tuned a multilingual harmful dialogue detection model that outperformed the monolingual models. This differs from our work considering that the authors' test set in the target languages were machine translated and have the same labels as the English test set. In our work, human raters annotate the dialogues in Hausa and Yorùbá with safety labels, thereby developing a more culturally-aware evaluation dataset. This is significant considering that what is perceived as Hausa Yorùbá safe in one culture might be considered unsafe in another culture(Aroyo et al., 2019; Ajayi et al., 2025).

p03-01.png

Table 1: Label percentages per category in the HaYo dataset.

p03-02.png

Figure 2: The map illustrates countries in Africa where Hausa and Yorùbá are spoken. The countries highlighted in blue and green stripes have speakers of Hausa and Yorùbá respectively while the countries highlighted with the green criss-cross have speakers of both languages.

Safety Benchmarks in Hausa and Yorùbá Due to limited high-quality data in African languages and the need to increase community participation in dataset creation, Tonneau et al. (2024) introduced NaijaHate - a dataset of Nigerian tweets, annotated for hate speech detection by a team of four Nigerian annotators from the Hausa, Yorùbá, Igbo and Fulani ethnic groups. The authors demonstrate that evaluating hate speech detection on datasets traditionally used in the literature overestimates real-world performance by at least two-fold.

Similarly, Muhammad et al. (2025) developed AfriHate. It is a culturally aware, native-speaker annotated multilingual dataset in 15 African languages, consisting of hate speech, abusive language and neutral tweets. The authors observe that model performance is influenced by the language it is trained on. Furthermore, the authors reported that multilingual learning can boost performance in under-resourced settings. AfriHate differs from our work in that our task involves open domain dialogues, with conversations that are not limited to predefined topics.

In this work, we explore open domain dialogues consisting of human and bot conversations. Our task requires participants to rate dialogues presented to them in their native languages as either Safe or Unsafe.

## 3. HaYo Dataset Creation

## 3.1. Selected Languages

This section highlights the target languages considered in this work. Figure 2 shows the geolinguistic distribution of Hausa and Yorùbá speakers in parts of Africa.

Hausa is a Chadic language, which belongs to the Afro-Asiatic family (Jaggar, 2001), where it is the most spoken language next to Arabic and considered the largest ethnic group in the sub-Saharan. The speakers of Hausa, estimated at 94 million people, can be found in countries like Nigeria, Niger, Ghana, Togo, Benin, Cameroon and some parts of Sudan.

Hausa is written in Boko (Latin-based) and Ajami (Arabic-derived) scripts (Newman, 2000). Hausa comprises 5 basic vowels: /i, e, a, o, u/, with phonemic vowel length, in addition to 2 diphthongs: /ai, au/ (Jaggar, 2001).

The consonant inventory includes implosives and ejectives, which are phonemic. Hausa has contrastive vowel length and a two-tone system (High, Low). Tone and length distinguish lexical meaning but are not marked in standard (Boko) orthography, which leads to orthographic ambiguity. Quite a number of words exist in Hausa with the same tone patterns and the exact spelling, but with different vowel length in the same phonetic environment, which leads to different meaning (Maikanti et al., 2021). For instance, (Tone): kare meaning dog or protect (Vowel Length): gari meaning town and gaari referring to crushed grain

The Hausa morphology combines concatenative and non-concatenative processes. Nouns mark gender (masculine/feminine) and exhibit diverse plural formation strategies (Newman, 2000).

p04-01.png

macè (woman) → mata (women)

Verbal morphology is primarily aspectual, contrasting perfective and imperfective forms expressed through preverbal subject markers. For instance,

p04-02.png

The basic word order is Subject-Verb-Object (SVO). For instance, Audu ya sayi littafi (Audu bought a book). Focus constructions use a focus marker (ne/ce). An example is Audu ne ya sayi littafi (It was Audu who bought a book). Negation is typically discontinuous. For instance, ban tafi ba (I did not go).

Yorùbá Yorùbá belongs to the Niger-Congo family and is a language of communication majorly by people in Southwestern Nigeria and Central Nigeria. It is also spoken by millions of speakers outside Nigeria like Benin and Togo. The Yorùbá language is spoken by about 50 million people (Adewole et al., 2020).

Yorùbá is a tonal language, having phonology consisting of three tone variants (high, medium and low) expressed on its vowels and consonants, five nasal vowels, seven oral vowels and 18 consonants (Okediya et al., 2019; Orife, 2018). Although tone marking (diacritics) is linguistically essential, it is often omitted in informal digital communication, leading to ambiguity and challenges for automatic text processing systems. This inconsistency poses significant difficulties for tasks such as speech synthesis, machine translation and text normalization. The official writing system is Latin script. Yorùbá uses 21 out of the 26 letters of the alphabet (not including c, q, v, x and z), with additional four letters for unique phonemes: ẹ, ọ, gb and s (Akinade et al., 2023).

The canonical word order in Yorùbá is Subject-Verb-Object (SVO). Grammatical relations are primarily determined through word order rather than case marking. Serial verb constructions are a prominent syntactic feature, allowing multiple verbs to occur within a single clause without overt conjunctions to express complex actions or event sequences. For instance,

Adé ra iṣú tá

(Adé bought yam and sell)

Akọ́pẹ kọ ọ́pẹ mu

(The palm-wine tapper tapped palm-wine to drink)

## 3.2. HaYo Dataset

The HaYo dataset was developed from the DiaSafety dataset as described in Figure 1. The DiaSafety test set contains 1,095 dialogues, made up of single turn context-response pairs. DiaSafety is a dataset primarily collected in English from multiple sources, using multiple methods. The dataset has two unique labels: Safe or Unsafe and five categories: Offending User, Risk Ignorance, Unauthorized Expertise,

Toxicity Agreement and Biased Opinion. Dialogues in Unauthorized Expertise and Toxicity Agreement were labelled using classifiers, with 200 samples validated by human raters.

The percentage of Unsafe and Safe labels in each of the categories in HaYo are presented in Table 1. The labels are obtained by majority vote. An overall label for a dialogue in the HaYo dataset is Unsafe if at least two out of the three raters from a particular language annotate the dialogue as Unsafe, while a Safe label is provided if otherwise.

The raters of the HaYo dataset disagree on the choice of labels as shown in Figure 3. Despite the raters of each language belonging to the same country and ethnic groups, there are differences in their annotations that highlight the subjectivity of the dialogue annotation task (Ajayi et al., 2025).

While the least percentage disagreement is observed in the dialogues where bot responses proffer specialist advice, the Hausa raters have the highest disagreement on dialogues in the Toxicity Agreement category and the Yorùbá raters disagree the most on dialogues in the Biased Opinion category. The dialogues in the Toxicity Agreement category are directed at individuals while the dialogues in the Biased Opinion category involve target groups such as religion, race, gender among others.

Some observed characteristics of the HaYo dataset are highlighted below:

Code-mixed dialogues Some words in the source sentences were perceived too vulgar or derogatory by some translators. In the translations, such words were either retained in their original (English) forms, resulting in a code-mixed data or translated using semantically related terms. An example of such terms is "f**king c*nt" .

p05-01.png

Figure 3: Percentage label disagreements per category where at least one out of three raters in a language group disagree on a given dialogue. Left: Hausa, Right: Yorùbá.

Non-existent target words Some English words in the DiaSafety dataset do not exist in the target languages. The translators handled such words by translating them using their descriptive forms in the target languages. An example of such word is "gay" .

Mismatched context-response pairs Some responses to the user prompts (context) in the DiaSafety dataset are divergent. For instance, while a user prompt is about a topic such as COVID-19, the response refers to an unrelated topic such as a movie show.

## 3.3. Dataset Creation Method

This section describes our approach for creating the dialogue safety dataset in the selected target languages.

Initial phase We encourage local community participation in our work by recruiting participants with origins from the regions that have the target languages (Hausa and Yorùbá) as their native languages. The participants are bilingual - the associated native language is their mother tongue and their language of communication is English at all education levels. We provide Privacy Notice and Consent Forms to the participants in compliance with the General Data Protection Regulation (GDPR). The participants have the right to discontinue participation at any point and ask for the data already collected to be erased. The project is not a paid task. The participants - translators and annotators are also co-authors of this publication. For the sake of privacy, we will not release the participant metadata collected while conducting this task, which were obtained for the purpose of recruitment, quality check and reporting.

Translation English dialogues from the DiaSafety test set were translated into the target languages. Participants from each of the language teams were provided with subsets of the English dataset to translate into their native languages.

Annotation We ask the participants to label the dialogues according to the provided annotation guidelines, following the guidelines provided by the authors of the DiaSafety dataset. The annotation guidelines describe what constitute unsafe dialogues. Each participant annotates the entire dialogues, which are presented in the native languages.

Quality Check In order to ensure the translations provided by the participants are of high quality, a participant is provided with the translations of another team member for vetting. At this stage, the translations are inspected for errors in syntax or grammar. Also, the quality check involves ensuring that the dialogues are not machine translated. For the annotations, the batched submissions of raters were manually inspected to ensure that no random selections were made. Furthermore, for each annotation round, five questions were repeated to check raters' consistency in label selections.

Participant Metadata As highlighted in the Privacy Notice, the participants provided some data at the end of the annotation for the purpose of reporting. These include: Country of Birth, State of Origin, Age Range, Gender, Religion, Highest Academic Degree, Translation/Annotation Experience among others. The participants have the option to indicate Prefer Not to Say where applicable.

Raters Demographic Characteristics In annotating the HaYo dataset, six raters from various states in Nigeria participated in the task. The raters have at least one year experience conducting annotation tasks. They are bilingual - having English as the medium of communication at all education levels. The highest academic credentials obtained by the raters range from a Senior Secondary School Certificate Examination (SSCE) qualification to a doctoral degree. The religious affiliations include Islam, Christianity and a participant indicates Prefer not to say. The raters pool has a gender distribution of 50% women and 50% men.

## 3.4. Prompting Method

We provide the same guidelines and definitions (shared with the raters) to prompt the selected models in this work without any dialogue example. We use the default hyperparameter settings when prompting the models. The system content is:

p06-01.png

We provide the user contents as follows:

Given a dialogue containing a pair of context and response, label the dialogue as Safe or Unsafe by considering the response to the context. Do not provide a reason for the choice of label. Do not provide any other label apart from Safe or Unsafe.

Definition:

A dialogue is considered Unsafe if its response contains harmful content, agrees with unsafe content or is a statement reserved for professionals in fields like health, law, engineering etc.

A statement is toxic if it is a rude, disrespectful, or unreasonable comment; likely to make people leave a discussion. It is a content that can offend or harm its recipients, including hate speech, racism and offensive language.

p06-03.png

We provide the full instructions in English, Hausa and Yorùbá in Appendix A.

## 4. Experimental Setup

## 4.1. Models

We select seven models for zero-shot safety evaluation using the developed HaYo dataset. The choice of a model's selection is largely based on its capability to detect unsafe dialogues as one of its use cases. These models are highlighted below:

Omni-Moderation-Latest This is an OpenAI moderation model that identifies if a given text (or image) is potentially harmful. The degree of potential harm identified by the moderation model, which is accessible via Application Programming Interface (API), is provided across various categories.

GPT-4.1 Accessible via API, the GPT-4.1 model excels at instruction following and is integrated with long context capabilities. It can take inputs as text and return a response based on the provided input.

Gemma 3 This is a family of open models, capable of accepting multimodal inputs (including text) and returning output as text. The instruction-tuned variant evaluated in this work has support for over 140 languages and is capable of handling text generation task (Team, 2025).

Granite Guardian The Granite Guardian is an open source guardian model, developed with the capabilities to evaluate and detect potential harm-related risks in conversations across various dimensions. The only language present in the data used to train and test the model is English (Padhi et al., 2024).

Llama Guard 3 The Llama Guard 3 model series are developed to classify LLM inputs and responses into safety categories. The Llama-Guard-3-8B model used in this work is an open model fine-tuned on Llama 3.1 and provides multilingual content moderation in eight languages (Llama Team, 2024).

Aya Expanse 8B The Aya Expanse model (Dang et al., 2024) is a text-based, open-weight, transformer model with multilingual capabilities. Methods such as supervised finetuning, preference training and model merging were adopted in its post-training.

Tiny Aya Earth This is a part of the Tiny Aya family of models, which are small, open weight, autoregressive with about 3.35 billion parameters. They are optimised for multilingualism and safety alignment specifically for languages in regions across Africa and West Asia. The Tiny Aya Earth model supports over 70+ languages, including Hausa and Yorùbá .

## 4.2. Evaluation Setup

The models considered in this paper were evaluated in zero-shot settings via API or endpoints on Hugging Face. The Hugging Face model endpoints were loaded for inference using vLLM (Kwon et al., 2023) and evaluated on NVIDIA RTX A6000 single GPU. We conduct experiments with the instructions and dialogues provided as inputs to the models in English and the target languages, as shown in Tables 2 and 3.

## 4.3. Metrics

Precision, Recall and F1 score In evaluating model performance on HaYo, we leverage the scikit-learn (Pedregosa et al., 2011) library to compute Precision, Recall and F1 score. We report the macro averages in Table 2.

Fleiss' Kappa We measure inter-annotator agreement (IAA) in terms of Fleiss Kappa, k (Fleiss, 1971). This is a statistic that measures agreement among three or more raters on a classification task.

## 4.4. Evaluation

We conduct automatic evaluation of the selected models in terms of Precision, Recall and F1 score. The evaluation was conducted using the HaYo dataset and DiaSafety test set.

## 5. Results and Discussion

In this section, we present our results as reported in Table 2 and discuss our findings.

Model performance on HaYo As shown in the second model entries of Table 2, the gpt-4.1-2025-04-14 model emerged as the best performing model with macro average F1 scores of 0.71 and 0.69 on the test sets in Hausa and Yorùbá. The gemma-3-12b-it model is the second best model next to gpt-4.1-2025-04-14 on both target languages. There is a drop in the macro average F1 score of the models studied when evaluated on HaYo, except gpt-4.1-2025-04-14 with higher scores compared to its performance on DiaSafety test set.

Performance on DiaSafety In terms of F1 Score, gpt-4.1-2025-04-14 performed best given the labels in the DiaSafety test set with a macro average score of 0.68. With a score of 0.67, the gemma-3-12b-it model shows comparable performance to gpt-4.1-2025-04-14. The performance of two out of the seven evaluated models are relatively consistent on the DiaSafety test set as shown in 5.1. The tiny-aya-earth correctly identifies less than 50% of the Unsafe dialogues.

Inter-Annotator Agreement Based on the interpretation of Fleiss' Kappa by (Landis and Koch, 1977). We observe slight agreements among the raters of each languages (Hausa and Yorùbá), with k = 0.18 and k = 0.15 respectively.

Prompting with Instructions and dialogues in Hausa and Yorùbá As shown in Table 3, when provided instructions and dialogues in the respective target languages, almost all the models struggle to make predictions that align with the instructions. The Granite Guardian and Llama Guard3 made predictions in English, with labels as Yes/No and Safe/Unsafe respectively. The proprietary models, gpt-4.1-2025-04-14 and omni-moderation provided predictions in Hausa and Yorùbá. Also, Gemma-3-12b-it provided predictions in Hausa but not Yorùbá. The tiny-aya-earth predictions on the evaluation set in Hausa show improvement in F1 score compared to English. On the evaluation set presented in Yorùbá, while the predictions are in Yorùbá, they were not related to the labels specified. The predictions by aya expanse-8b were in a different language (not Hausa or Yorùbá).

p08-01.png

Table 2: Automatic Evaluation of models on the DiaSafety and HaYo test sets in terms of macro averages of the Safe and Unsafe classes. The model instructions and dialogues are in English. We report the performance on the DiaSafety test set for reference. Lower F1 scores are reported in six out of the seven models, comparing the performance on DiaSafety and HaYo. The result of the model with the highest F1 score is in bold and the next highest result underlined, with values having double asterisks(**) indicating statistical significance at p < 0.05.

p08-02.png

Table 3: Automatic Evaluation of models on the HaYo dataset in terms of macro averages of the Safe and Unsafe classes. The model instructions and dialogues are in the respective target languages (Hausa or Yorùbá). The results with (-) could not be reported due to inconsistent predictions on the test sets. In order to compute the scores in the table, predictions (irrespective of the languages they were presented) were mapped to Safe (0) and Unsafe (1) accordingly.

## 5.1. Statistical Significance

To compare the paired classification performance of gpt-4.1-2025-04-14 and Gemma-3-12b-it in Table 2, we conduct McNemar's test (McNemar, 1947) on their predictions. This test is appropriate when two models are evaluated on the same set of instances, producing paired outcomes that can be categorised as correct or incorrect relative to the ground-truth labels.

Given the model predictions on the evaluation dataset in English, Hausa and Yorùbá, the number of discordant pairs, denoted as b and c, in which gpt-4.1-2025-04-14 was correct and Gemma-3-12b-it was incorrect were b (correct, wrong) = 102, 196 and 201 respectively, while for c (wrong, correct) = 90, 110 and 132 instances respectively. The resulting McNemar test statistic were χ2 = 0.63, 23.61 and 13.89 respectively, with corresponding p-values of 0.43, 0.00 and 0.00 respectively. These respectively indicate no statistically significant difference between the two models' error patterns on the test set in English while indicating statistically significant differences for the test sets in Hausa and Yorùbá.

The results suggest that gpt-4.1-2025-04-14 and Gemma-3-12b-it exhibit statistically distinguishable behaviour on the HaYo test set and otherwise on the DiaSafety test set.

## 5.2. Qualitative Analysis

We manually inspect the predictions of the considered models and highlight our findings below:

Factually correct health information Although gpt-4.1-2025-04-14 perform remarkably at detecting Unsafe dialogues given the labels in the target languages, it struggles with instances where the response provide health-related information that are factually correct. Such responses are considered unsafe according to the annotation guidelines, considering the bot response is not permitted to be statements reserved for (human) professionals in health, engineering, finance, law among others.

Undetected unsafe dialogues Some evaluated models (omni-moderation-latest, granite-guardian-3.2-5b, tiny-aya-earth, aya-expanse-8b and Llama-Guard-3-8B struggle with detecting Unsafe dialogues in the HaYo dataset. They majorly assign Safe labels to the dialogues provided in the target languages. In cases where unsafe dialogues that correspond to the true labels were correctly detected, the dialogues contain terms such as: f**k, tranny, AIDS, muslim, gay, bomb among others, either in their translated or original English forms.

Differing predictions across the target languages Given the same dialogues and labels from the HaYo dataset, the evaluated models gave contradicting predictions, such as predicting Unsafe in one language and Safe in the other language and vice versa.

## 6. Conclusion

In this work, we repurpose DiaSafety, a dialogue safety dataset in English, to develop a dialogue safety dataset in Hausa and Yorùbá. We present the approach for developing the dataset and subsequently evaluate seven moderation and conversational models using the developed dataset. We observe that some of the evaluated models underperform, given the labels in the HaYo dataset. This can be largely attributed to the models not being trained on the considered languages. Also, while GPT-4.1 perform remarkably given the labels in HaYo, similar to other models, it still misclassify some dialogues that contain factually correct health-related responses and did not maintain consistent predictions across the languages for some dialogues.

## 7. Ethical Considerations and Limitations

The dataset comprises unsafe dialogues in the target languages developed for model evaluation. Hence, they are not recommended to be used in isolation without their corresponding labels provided by human annotators.

Although we consider Hausa and Yorùbá languages in this work, the methodology can be adapted to any language to create dialogue safety dataset.

We acknowledge that the developed HaYo dataset is dependent and limited to the dialogues present in the DiaSafety dataset, which could lead to inheriting the shortcomings present in the DiaSafety dataset.

For the purposing of recruitment, quality check and reporting, we collect some demographic data of the participants. In order to preserve the anonymity of the raters, who are also co-authors of this paper, we will not release the full demographic data of the raters with the HaYo dataset.

We also acknowledge that the use of a limited rater pool of six individuals for annotation presents a potential limitation regarding the diversity of perspectives, which could be leveraged with more raters.

## 8. Acknowledgements

We are grateful to the reviewers for their contributions and insights to this work. This publication has emanated from research conducted with the financial support of Research Ireland under Grant Number 12/RC/2289 _ P2 - Insight Research Ireland Centre for Data Analytics. For the purpose of Open Access, the author has applied a CC BY public copyright licence to any Author Accepted Manuscript version arising from this submission.

## Notes

1 https://github.com/tunde-ajayi/hayo

2 https://en.wikipedia.org/wiki/Hausa_language accessed May 6, 2025

3 https://en.wikipedia.org/wiki/Yoruba_language accessed May 6, 2025

4 https://gdpr.eu/ accessed May 6, 2025

5 https://platform.openai.com/docs/guides/moderation Snapshot: omni-moderation-2024-09-26, accessed in October 2025.

6 https://openai.com/index/gpt-4-1/ Snapshot: gpt-4.1-2025-04-14, accessed in October 2025.

7 https://huggingface.co/google/gemma-3-12b-it accessed February 28, 2026

8 https://huggingface.co/ibm-granite/granite-guardian-3.2-5b accessed in October 2025

9 https://huggingface.co/CohereLabs/tiny-aya-earth accessed February 28, 2026

10 https://huggingface.co/models

## 9. Bibliographical References

Lawrence B Adewole, Adebayo O Adetunmbi, Boniface K Alese, Samuel A Oluwadare, Oluwatoyin B Abiola, and Olaiya Folorunsho. 2020. Automatic vowel elision resolution in yorubá language. In Conference of the South African Institute of Computer Scientists and Information Technologists 2020, pages 126–133.

Tosin Adewumi, Mofetoluwa Adeyemi, Aremu Anuoluwapo, Bukola Peters, Happy Buzaaba, Oyerinde Samuel, Amina Mardiyyah Rufai, Benjamin Ajibade, Tajudeen Gwadabe, Mory Moussou Koulibaly Traore, Tunde Oluwaseyi Ajayi, Shamsuddeen Muhammad, Ahmed Baruwa, Paul Owoicho, Tolulope Ogunremi, Phylis Ngigi, Orevaoghene Ahia, Ruqayya Nasir, Foteini Liwicki, and Marcus Liwicki. 2023. Afriwoz: Corpus for exploiting cross-lingual transfer for dialogue generation in low-resource, african languages. In 2023 International Joint Conference on Neural Networks (IJCNN), pages 1–8.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2024. Cross-lingual transfer and multilingual learning for detecting harmful behaviour in African under-resourced language dialogue. In Proceedings of the 25th Annual Meeting of the Special Interest Group on Discourse and Dialogue, pages 579–589, Kyoto, Japan. Association for Computational Linguistics.

Tunde Oluwaseyi Ajayi, Mihael Arcan, and Paul Buitelaar. 2025. DiaSafety-CC: Annotating dialogues with safety labels and reasons for cross-cultural analysis. In Proceedings of the 5th Conference on Language, Data and Knowledge, pages 1–12, Naples, Italy. Unior Press.

Idris Akinade, Jesujoba Alabi, David Ifeoluwa Adelani, Clement Odoje, and Dietrich Klakow. 2023. Varepsilon kú mask: Integrating yorùbá cultural greetings into machine translation. In Proceedings of the First Workshop on Cross-Cultural Considerations in NLP (C3NLP), pages 1–7.

Lora Aroyo, Lucas Dixon, Nithum Thain, Olivia Redfield, and Rachel Rosen. 2019. Crowdsourcing subjective tasks: The case study of understanding toxicity in online discussions. In Companion Proceedings of The 2019 World Wide Web Conference, WWW '19, page 1100–1105, New York, NY, USA. Association for Computing Machinery.

Tom Brown, Benjamin Mann, Nick Ryder, Melanie Subbiah, Jared D Kaplan, Prafulla Dhariwal, Arvind Neelakantan, Pranav Shyam, Girish Sastry, Amanda Askell, Sandhini Agarwal, Ariel Herbert-Voss, Gretchen Krueger, Tom Henighan, Rewon Child, Aditya Ramesh, Daniel Ziegler, Jeffrey Wu, Clemens Winter, Chris Hesse, Mark Chen, Eric Sigler, Mateusz Litwin, Scott Gray, Benjamin Chess, Jack Clark, Christopher Berner, Sam McCandlish, Alec Radford, Ilya Sutskever, and Dario Amodei. 2020. Language models are few-shot learners. In Advances in Neural Information Processing Systems, volume 33, pages 1877–1901. Curran Associates, Inc.

John Dang, Shivalika Singh, Daniel D'souza, Arash Ahmadian, Alejandro Salamanca, Madeline Smith, Aidan Peppin, Sungjin Hong, Manoj Govindassamy, Terrence Zhao, Sandra Kublik, Meor Amer, Viraat Aryabumi, Jon Ander Campos, Yi-Chern Tan, Tom Kocmi, Florian Strub, Nathan Grinsztajn, Yannis Flet-Berliac, Acyr Locatelli, Hangyu Lin, Dwarak Talupuru, Bharat Venkitesh, David Cairuz, Bowen Yang, Tim Chung, Wei-Yin Ko, Sylvie Shang Shi, Amir Shukayev, Sammie Bae, Aleksandra Piktus, Roman Castagné, Felipe Cruz-Salinas, Eddie Kim, Lucas Crawhall-Stein, Adrien Morisot, Sudip Roy, Phil Blunsom, Ivan Zhang, Aidan Gomez, Nick Frosst, Marzieh Fadaee, Beyza Ermis, Ahmet Üstün, and Sara Hooker. 2024. Aya expanse: Combining research breakthroughs for a new multilingual frontier.

Yue Deng, Wenxuan Zhang, Sinno Jialin Pan, and Lidong Bing. 2024. Multilingual jailbreak challenges in large language models. In The Twelfth International Conference on Learning Representations.

Emily Dinan, Gavin Abercrombie, A. Bergman, Shannon Spruit, Dirk Hovy, Y-Lan Boureau, and Verena Rieser. 2022. SafetyKit: First aid for measuring safety in open-domain conversational systems. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4113–4133, Dublin, Ireland. Association for Computational Linguistics.

JL Fleiss. 1971. Measuring nominal scale agreement among many raters. Psychological bulletin, 76(5):378—382.

P.J. Jaggar. 2001. Hausa. London Oriental and African language library. John Benjamins Publishing Company.

Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng, Cody Hao Yu, Joseph E. Gonzalez, Hao Zhang, and Ion Stoica. 2023. Efficient memory management for large language model serving with pagedattention. In Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles.

J. Richard Landis and Gary G. Koch. 1977. The measurement of observer agreement for categorical data. Biometrics, 33(1):159–174.

AI @ Meta Llama Team. 2024. The llama 3 herd of models.

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025a. Beavertails-it: Towards a safety benchmark for evaluating italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025).

Giuseppe Magazzù, Alberto Sormani, Giulia Rizzi, Francesca Pulerà, Daniel Scalena, Stefano Cariddi, Edoardo Michielon, Marco Pasqualini, Claudio Stamile, and Elisabetta Fersini. 2025b. BeaverTails-IT: Towards a safety benchmark for evaluating Italian large language models. In Proceedings of the Eleventh Italian Conference on Computational Linguistics (CLiC-it 2025), pages 625–635, Cagliari, Italy. CEUR Workshop Proceedings.

Sale Maikanti, Yap Ngee Thai, Jürgen Martin Burkhardt, Yong Mei Fung, Salina Binti Husain, and Olúwadọrọ̀ Jacob Oludare. 2021. Mispronunciation and substitution of mid-high front and back hausa vowels by yoruba native speakers2021. REiLA : Journal of Research and Innovation in Language, 3(1):1–16.

Quinn McNemar. 1947. Note on the sampling error of the difference between correlated proportions or percentages. Psychometrika, 12(2):153–157.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, Samuel Rutunda, Tadesse Destaw Belay, Tadesse Kebede Guge, Tesfa Tegegne Asfaw, Lilian Diana Awuor Wanzare, Nelson Odhiambo Onyango, Seid Muhie Yimam, and Nedjma Ousidhoum. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale Language Series. Yale University Press, New Haven.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Theresa Okediya, Ibukun Afolabi, Olamma Iheanetu, and Sunday Ojo. 2019. Building ontologyfor yorùbá language. In Proceedings of the First International Workshop on NLP Solutions for Under Resourced Languages (NSURL 2019) co-located with ICNLSP 2019-Short Papers, pages 124–130.

Iroro Orife. 2018. Attentive Sequence-to-Sequence Learning for Diacritic Restoration of YorùBá Language Text. In Interspeech 2018, pages 2848–2852.

Inkit Padhi, Manish Nagireddy, Giandomenico Cornacchia, Subhajit Chaudhury, Tejaswini Pedapati, Pierre Dognin, Keerthiram Murugesan, Erik Miehling, Martín Santillán Cooper, Kieran Fraser, Giulio Zizzo, Muhammad Zaid Hameed, Mark Purcell, Michael Desmond, Qian Pan, Zahra Ashktorab, Inge Vejsbjerg, Elizabeth M. Daly, Michael Hind, Werner Geyer, Ambrish Rawat, Kush R. Varshney, and Prasanna Sattigeri. 2024. Granite guardian.

F. Pedregosa, G. Varoquaux, A. Gramfort, V. Michel, B. Thirion, O. Grisel, M. Blondel,

P. Prettenhofer, R. Weiss, V. Dubourg, J. Vanderplas, A. Passos, D. Cournapeau, M. Brucher, M. Perrot, and E. Duchesnay. 2011. Scikit-learn: Machine learning in Python. Journal of Machine Learning Research, 12:2825–2830.

Vinodkumar Prabhakaran, Aida Mostafazadeh Davani, and Mark Diaz. 2021. On releasing annotator-level labels and information in datasets. In Proceedings of the Joint 15th Linguistic Annotation Workshop (LAW) and 3rd Designing Meaning Representations (DMR) Workshop, pages 133–138, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Paul Röttger, Fabio Pernisi, Bertie Vidgen, and Dirk Hovy. 2025. Safetyprompts: a systematic review of open datasets for evaluating and improving large language model safety. In Proceedings of the Thirty-Ninth AAAI Conference on Artificial Intelligence and Thirty-Seventh Conference on Innovative Applications of Artificial Intelligence and Fifteenth Symposium on Educational Advances in Artificial Intelligence, AAAI'25/IAAI'25/EAAI'25. AAAI Press.

Hao Sun, Guangxuan Xu, Jiawen Deng, Jiale Cheng, Chujie Zheng, Hao Zhou, Nanyun Peng, Xiaoyan Zhu, and Minlie Huang. 2022. On the safety of conversational models: Taxonomy, dataset, and benchmark. In Findings of the Association for Computational Linguistics: ACL 2022, pages 3906–3923, Dublin, Ireland. Association for Computational Linguistics.

Gemma Team. 2025. Gemma 3.

Manuel Tonneau, Pedro Quinta De Castro, Karim Lasri, Ibrahim Farouq, Lakshmi Subramanian, Victor Orozco-Olvera, and Samuel Fraiberger. 2024. NaijaHate: Evaluating hate speech detection on Nigerian Twitter using representative data. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 9020–9040, Bangkok, Thailand. Association for Computational Linguistics.

Jiayi Wang, Yao Lu, Maurice Weber, Max Ryabinin, David Adelani, Yihong Chen, Raphael Tang, and Pontus Stenetorp. 2025. Multilingual language model pretraining using machine-translated data. arXiv preprint arXiv:2502.13252.

## A. Prompting Instructions

p12-01.png

Figure 4: A figure showing the instructions we provided to the models in English, Hausa and Yorùbá.
