> Source text of "AfriVEC: Word Embedding Models for African Languages. Case Study of Fon and Nobiin" by Bonaventure F. P. Dossou, Mohammed Sabry, https://arxiv.org/abs/2103.05132, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## AfriVEC: Word Embedding Models for African Languages. Case Study of Fon and Nobiin

Bonaventure F. P. Dossou, Mohammed Sabry

**Affiliations**  
Bonaventure F. P. Dossou  
Jacobs University Bremen  
Mohammed Sabry  
University of Khartoum  
  


## Abstract

From Word2Vec to GloVe, word embedding models have played key roles in the current state-of-the-art results achieved in Natural Language Processing. Designed to give significant and unique vectorized representations of words and entities, those models have proven to efficiently extract similarities and establish relationships reflecting semantic and contextual meaning among words and entities. African Languages, representing more than 31% of the worldwide spoken languages, have recently been subject to lots of research. However, to the best of our knowledge, there are currently very few to none word embedding models for those languages words and entities, and none for the languages under study in this paper. After describing Glove, Word2Vec, and Poincaré embeddings functionalities, we build Word2Vec and Poincaré word embedding models for Fon and Nobiin, which show promising results. We test the applicability of transfer learning between these models as a landmark for African Languages to jointly involve in mitigating the scarcity of their resources, and attempt to provide linguistic and social interpretations of our results. Our main contribution is to arouse more interest in creating word embedding models proper to African Languages, ready for use, and that can significantly improve the performances of Natural Language Processing downstream tasks on them. The official repository and implementation is at: https://github.com/bonaventuredossou/afrivec

## 1 Introduction

Word Embedding models are very useful in Natural Language Processing downstream tasks and got modernized usage with learning paradigms like zero-shot learning (Xian et al., 2017), addressing labels representation problems in both image and text classification tasks (Norouzi et al., 2014; Sappadla et al., 2016). This makes it for the sake of scientific research on African Languages very important to consider, because of their scarse data resources. Throughout this paper, our main contribution is to provide standardization and evaluation guidelines to any research on the space, through our methods and experiments.

Fon, and Nobiin are the two African Indigenous Languages (ALs) chosen for this study. Fon is a native language of Benin Republic, spoken in average by more than 2.2 million people in Benin, in Nigeria, and Togo. Nobiin is native to Northern Sudan and Southern Egypt, spoken in average by a million of people. Both languages cover a wide differential range of cultures as the speakers are from Western and Northern Africa.

Fon alphabet is based on the latin alphabet, with the addition of the letters so ɔ, ɗ, ɛ, and the digraphs gb, hw, kp, ny, and xw. There are 10 vowel phonemes in Fon: 6 said to be closed [i, u, ĩ, ũ], and 4 said to be opened [(ɛ, ɔ, a, ã]. There are 22 consonants (m, b, n, ɗ, p, t, d, c, j, k, g, kp, gb, f, v, s, z, x, h, xw, hw, w).

Nobiin alphabet is primarily based on greek alphabet with some meroitic characters, but in most of the resources and modern usage of the language, it uses the following schema of 28 letters: there are 10 vowels: 5 are opened: (a, e, i, o, u) and 5 are closed: (â, ê, î, ô, û). There are 18 consonants: (b, d, f, g, h, j, k, m, n, r, s, t, w, y, sh, ch, gn, ġ).

Word Embedding (WE) modeling is an approach that provides a dense vector representation of words and captures something about their meaning. The goal of embedding methods is to organize symbolic objects (words, entities, concepts etc.) in a way such that their similarities in the embedding space reflects their semantic or functional similarities. WEs models are improvements of naive bag-of-word (BOW) modeling that relies on statistics like word counts and frequencies to create large sparse vectors, describing documents but not the meaning of the words.

WEs work by using an algorithm to train a set of fixed-length dense and continuous-valued vectors based on a large corpus of text. Each word is represented by a point in the embedding space and these points are learned and moved around based on the words that surround the target word. Their massive use in text representations is one of the key methods that led to breakthrough performances in many fields of natural language processing like machine translation, and named entity recognition, just to mention a few. The most famous WEs are GloVe (Pennington et al., 2014), Word2Vec (Mikolov et al., 2013), and Poincaré Embeddings (Nickel and Kiela, 2017).

Additionally, we would also like to highlight BERT embeddings (Devlin et al., 2018) from Transformers, which are ubiquitous nowadays in Natural Language Processing, and have improved systems performances. However, transformer-based architectures require a lot of computing power and data, and as such they may not be suitable for small datasets (which is the case in the current paper) or to researchers that do not have access to GPUs, whereas Word2vec and Poincare and Glove are not computationally expensive.

## 2 Word Embeddings: Related Works

## 2.1 GloVe

GloVe, or Global Vectors for Word Representation, is an approach to capture the meaning of one word embedding towards the corpus (set of documents - a document is a sentence). The GloVe model trains on global co-occurrence counts of words and makes a sufficient use of statistics by minimizing least-squares error. This produces a word vector space with meaningful substructure, that sufficiently preserves words similarities with vector distance. The probability that word at a given index t′ occurs in the context of a word t is defined as:

p02-01.png

where A is the words co-occurrence matrix. Each entry of A, is the number of times word t′ occurs in the context of word t. The function F, encoding the information about the ratio co-occurrence between two vectors is defined as:

p02-02.png

where v<sub>t</sub>, vt′ are word vectors with indices t and t′ , and v̂k a context vector with index k. The left arguments of F are vectors and the right side is a scalar. Since F could be taken as a complicated parameterized function like a neural network for instance, doing so would obfuscate the linear structure we are trying to capture. To avoid this issue, we can first take the dot product of the arguments, preventing F from mixing the vector dimensions in undesirable ways. The equation (2) becomes then:

p02-03.png

Since in the word-word co-occurrence matrix, the distinction between context words and standard words is arbitrary, probabilities ratio are replaced and the equation (3) becomes:

p02-04.png

In the original paper, Pennington et al. (2014) set the equation (5) and solved it for F being the exponential function:

p02-05.png

The final solution of the equation (5) is:

p02-06.png

where b<sub>t</sub> and b̂k are respective bias for v<sub>t</sub> and v̂k, added to restore symmetry.

Finally the loss function to minimize is hence a linear regression function defined as:

p02-07.png

with V being the size of the WE's vocabulary. f(A<sub>tt</sub>′) is a pre-defined weighting function, that should be continuous, non-decreasing and relatively small for large values of the argument. Obviously, there are infinite functions that could be constructed to satisfy these criterias. The authors Pennington et al. (2014) used the function f defined as:

p02-08.png

## 2.2 Word2Vec

There are 3 different types of Word2Vec parameter learning, and all of them are based on neural network models (Mikolov et al., 2013).

## 2.2.1 One-Word Context

This approach is known as Continuous Bag-Of-Word (CBOW). The main idea is the consideration of a single word per context i.e. we have to predict one word given only one word. The input of the neural network in this context is a one-hot encoded vector of size (V,) followed by a hidden layer of size N with an input hidden layer weights matrix W of size V×N, and an output layer weights matrix W' of size N×V, with softmax activation function. The objective here is to compute as probability, the vector representation of the word with index i:

p03-01.png

Let a be our input vector filled with zeros, and a single 1 at the position t. The hidden vector h is computed with the formula below:

p03-02.png

where z is the output vector of the word w. We can look at h as the «input vector» of the word a. At the next step, we take the vector h and apply a matrix multiplication similar to the previous one:

p03-03.png

where z′ is the output vector of the word w<sub>j</sub> with. This multiplication is performed for every entry o with index j. The softmax activation is defined as followed:

p03-04.png

## 2.2.2 Multi-Word Context

The concept of Multi-word Context is very similar to the concept of CBOW. The only difference is that we want to capture the relationship between our target word and other words from the corpus. The probability distribution is then defined as:

p03-05.png

obtained by changing the hidden layer function to:

p03-06.png

The optimization function becomes then:

p03-07.png

## 2.2.3 Skip-Gram Model

The concept of Skip-Gram Model is opposite to the Multi-Word Model: the task is to predict c context words having one target word on the input. The process of Skip-Gram is the reverse procedure of the Multi-Word Context (Mikolov et al., 2013). The optimization function is then defined as followed:

p03-08.png

-c and c are limits of the context window and w<sub>t</sub> is a word at index t. T is the total number number of words in the vocabulary. The hidden vector h is computed the same way as in the case of CBOW and Multi-Word Context. The output layer is computed with:

p03-09.png

and the activation function is defined as followed:

p03-10.png

## 2.3 Poincaré Embeddings

The concept of Poincaré Embeddings uses hyperbolic geometry to capture hierarchical complexities (Ravasz and Barabási, 2003) and properties of the words that can not be captured directly in Euclidean space. There is a need to use such kind of geometry together with Poincaré ball to capture the fact that distance from the root of the tree to its leaves grows exponentially with every new child, and hyperbolic geometry is able to represent this property. Hyperbolic geometry studies non-Euclidean spaces of constant negative curvature. Its main 2 axioms and theorems are:

∀ line a and ∀ point p ̸∈ a, there are at least two distinct parallels passing through p.

all triangles have angles sum less than 180 degrees.

For 2-dimensional hyperbolic space, both the area s and length l of a circle, grow exponentially. The are defined with the following formulas:

p03-11.png

where r denotes the radius. The Poincaré Ball is defined then as:

p03-12.png

The distance measure between 2 WEs t and t′ is defined as:

p03-13.png

Nickel and Kiela (2017) argued that, this measure allows not only to capture effectively the similarity between the two WEs but also preserves their hierarchy (through their norm).

Relevant word embeddings works on African Languages: In this regard, very few explorations have been done, to the best of our knowledge. However it worths mentioning the work of Alabi et al. (2019) which introduced massive and curative embeddings for Yoruba and Twi, two other low-resourced African Languages. The contextual word embeddings obtained have been used to evaluate multilingual BERT on a named entity recognition task. Alternatively, van der Westhuizen and Niesler (2017) albeit on a very small monolingual English web text corpus, explored the use of word embeddings in the synthesis of isiZulu-to-English code-switch bigrams used to augment sparse language model training data.

## 3 Creation of our Word Embedding: Case Study of Fon and Nobiin Languages

## 3.1 Contextualization

A lookup at Google's Word2Vec model, can allow us to define queen as followed: queen = (king −man) + woman. Woman and Man are genders, while queen and king could be referred as titles. However, this equation, gives a meaningful and unique representation to the word queen, and its similarities with the words king, man and woman.

In the context of ALs, to the best of our knowledge, there are no such models capable of capturing high-level relation between words and entities. Alabi et al. (2019) also highlighted the difficulty of the evaluation on low-resourced languages, of several architectures that are capable to learn semantic representations from unannotated data, more suitable to high-resourced languages, that have a smorgasbord of tasks and test sets to evaluate on.

In general, this lack of research is coupled with the scarcity of the data and the morphological richness of ALs. Many studies including (Orife, 2018; Dossou and Emezue, 2020), regarding the way to handle the textual data of African languages, have showed the importance of diacritics in the challenging task of creating effective and robust neural machine translation systems, and Natural Language Processing (NLP) tools for ALs. Therefore, during the preprocessing of the data used for this study, we made sure to keep the words diacritics, in order to not lose any meaningful information.

We aim to investigate the possibilities of creating proper word embedding models for a better and meaningful representations of ALs words and entities; models that could capture exclusive relation between words of the same language. Moreover, the results of our work, could be an effort to creating or improving Named Entity Recognition (NER) models for ALs. For each of the languages selected (Fon and Nobiin), we tried the following:

p04-01.png

Figure 1: Visualization of Fon Word2Vec Embedding Space

create a word2vec embedding model, and test its capacity to establish relationships or similarities among words.

build a Poincaré WE model and use it to predict the types of entities.

To promote reproducibility, and further improvements as well as the use of our findings in NLP tasks on ALs. The datasets, and models source code will be open-sourced, and contributions are welcome.

## 3.2 Fon and Nobiin Word2Vec Embedding Models

For investigating how well a Word2Vec model architecture could give provide vectorized representations of the words of our dataset, as well as establish the relationship between them, we created a basic Word2Vec embedding model using the library gensim. In our context we used the CBOW as training algorithm, which is a feed-forward Neural Network Language Model, where the non-linear hidden layer is removed and the projection layer is shared for all words. This ensures that the continuous distributed representations of words in their respective contexts are used.

## 3.2.1 Word2Vec for Fon

For Fon, as a starting point, we chose to focus on the family domain (context) where words are dad, mum, sister, brother, son, daughter. From the FFR parallel dataset (Dossou and Emezue, 2020; Dossou et al., 2021), we filtered and extracted, and manually cleaned Fon sentences containing the keywords mentioned above. The resultant dataset contains 739 sentences, with an average of 8 words per sentence. The following parameters have been used to create and train the Word2Vec model for Fon:

p05-01.png

Figure 2: Visualization of Nobiin Word2Vec Embedding Space

size: the number of dimensions of the embedding, set to 100.

min_count: the minimum count of words to consider when training the model, set to 5.

α: the learning rate set to 0.5.

window: the maximum distance between a target word and words around the target word, set to 5.

workers: the number of threads to use while training, set to 3.

sg: the training algorithm; 0 for CBOW.

The source code pipeline has been inspired from «Chapter 11: The Word Embedding Model» from (Brownlee, 2017).

Figure 1, shows the visualization of Fon Word Embedding Space. We can see that words like tɔ (father) clusters close to fofó (big brother). We can also see the word fofó (big brother) clusters close to sunnu (boy, man), while the word yɔnnúvi (girl, little girl) clusters close to nɔ (mother). We used the Fon Word2Vec to get the most similar words given positve references (see Table 1).

One limitation of the Word2Vec is its restriction to the input corpora vocabulary. This makes the model, in case of very small corpora, very sensitive to out of vocabulary words, as similar representations can not be found or derived.

p05-03.png

Figure 3: Fon Poincare Hierarchy Graph with constant negative curvature c = 10

p05-04.png

Figure 4: Fon Poincare Hierarchy Graph with constant negative curvature c = 15

However, these examples show that the model is able to correlate words among themselves taking into account their contexts. This proves the concept and importance of building WEs models for ALs words and entities, that could make easier NLP tasks on them.

## 3.2.2 Word2Vec for Nobiin

For Nobiin, we focus on the context of daily life style of family members, this to some extend reflects the culture in the geographic areas of this language. Our dataset contains nearly 40 sentences, with 7-50 words per sentence, reflecting the daily lifestyle contexts of Nobians. We use word2Vec with the following hyperparameters:

p06-01.png

Table 1: Examples of most similiar representations in the Fon word2vec embedding space, given as input, positive references.

size: the number of dimensions of the embedding, set to 200.

min_count: the minimum count of words to consider when training the model, set to 1.

α: the learning rate set to 0.025.

window: the maximum distance between a target word and words around the target word, set to 15.

workers: the number of threads to use while training, set to 3.

sg: the training algorithm; 0 for CBOW.

Figure 2, shows how the model represents relationships between different words along with their contexts. As we can see, the words (abô, anên, annenga, annessi) which are respectively defined as (father, mother, brother, sister) are clustered close to one another with the words (Hassan, Umar, Nabra, Munâ) which are also personal names. We see also that words like (shây, fatûr) translated respectively as (tea, breakfast), very close to each other, and words like (tâjir, girish, dukkân) standing for (merchant, money, supermarket) clusters are close as well. The same remark is also applicable to other words like (semâ, masha, unatti, winji) meaning respectively (sky, sun, moon, stars).

## 4 Fon and Nobiin Poincaré Embedding Models

We also used genism to implement Poincaré Embedding. To evaluate the model, we used the following criteria: the mean_rank (MR), and the Mean Average Precision (MAP). The evaluation is done at two levels:

reconstruction which is defined as the capability of the observed data to reconstruct from the embedding. Nickel and Kiela (2017) defined it as a measure to evaluate the model's representation capacity.

link prediction to test generalization performance.

Also the following modifications have been made to the source code of the model :

the parameter encoding = "utf-8" has been added as parameter to the csv reader object, used for the Link Prediction and Reconstruction file reading, to help them handle the diacritics (non-ascii characters).

the function find_matching_terms() to bring best possibilities in the model's vocabulary close to the input word, instead of considering only vocabulary words starting by the input word (as in the original code source), leading to KeyError error.

Pull requests have been made to the official repository, and a repository containing the new version has been created too. The updated Poincaré model is available at: https://github.com/bonaventuredossou/poincare_glove/blob/patch-3/gensim/models/poincare.py.

## 4.1 Poincaré Embedding Model for Fon

We implement Fon Poincaré Embedding on a dataset of names (boys, and girls or mixed names), benin cities, body parts, and date components (months of the year, days of the week). Mixed names stand for names that could be attributed to both boys and girls. The dataset consists of a single unique relation among two different entities on each line following the HyperLex (Vulić et al., 2016) format, and contains 642 data samples. The dataset has been splitted into train (572 samples), validation (25 samples) and test (45 samples). Along the training dataset, we have 218 boy names, 192 girl names, 67 mixed names, 43 benin cities, 12 months of the year and 7 days of the week. All information and data entry of each entity, has been scraped respectively from external websites, and from crowd-sourcing through Google Form Surveys. For a better, understandable visualization and interpretation, we trained first the Fon Poincaré models with embedding space size set to 2. We believe that the concept could still be applied to higher dimensions that would however offer less understanding and interpretability. We tried also different constant negative curvatures (10, 15). All the models have been trained on 2000 epochs. The figures 3, and 4 show different embedding spaces depending of the value of the constant negative curvature. We can notice clearly three different types of entities: boy_name, girl_name and mixed_name. The benin_city and body_part entities components are all clustered together and really closed: elements of each group are, based on the graphs practically not distinguishable. Considering the figures 3, and 4 we can see that there are normal connections between boy_name and mixed_name, as well as between girl_name and mixed_name. However, on each figure, there exist incorrect or not normal connections between boy_name and girl_name because both are not supposed to tie together, unless in case of mixed_names. We conclude that the constant negative curvature does not impact how groups intersect together but instead, impacts on the distance between elements among and across groups.

p07-01.png

Table 2: Mean Rank and Mean Average Precision for Reconstruction and Link Prediction for Fon

p07-02.png

Table 3: Mean Rank and Mean Average Precision for Reconstruction and Link Prediction for Nobiin

We choose the best model among the two described above, which is the one with constant negative curvature c = 15. We also tried many other dimension size (5, 10, 15) and evaluated them. The results of the evaluations can be seen in table 2. From these results, we can conclude that the higher the dimension, the better are the model reproducibility and generalization capacities.

We continued the experiments on with Fon using as dimension size d = 15. Next, we used the model to predict entities types using the score_function() function, that computes the predicted score; extent to which a word a is of entity type b. For the predictions, we chose to focus on the entities: boy_name, girl_name, body_part, benin_city. The entities body_part and benin_city ended up being predicted only either as boy_name or girl_name, but more as boy_name than girl_name. Therefore, we decided to drop them and only consider names (boy_name and girl_name) entities. The model achieved an accuracy of 49%. A closer look at the classification report (see table 4), shows that the current model is better at predicting boy names than girl ones.

p07-03.png

Table 4: Classification Report of the Predictions of Fon model on the Fon Testing Dataset

p07-04.png

Table 5: Classification Report of the Predictions of Nobiin model on the Nobiin Testing Dataset

p07-05.png

Table 6: Classification Report of the Predictions of Nobiin model on the Fon Testing Dataset

Collecting more data on various entities types, training on more epochs, with higher constant negative curvature, or on higher dimensions could improve the model's performance and prediction capacity. Nickel and Kiela (2017) also showed that Poincaré embeddings are very successful in the embedding of large taxonomies, with regard to their representation capacity and their generalization performance.

p07-06.png

Table 7: Classification Report of the Predictions of Fon model on the Nobiin Testing Dataset

p08-01.png

Figure 5: Nobiin Poincare Hierarchy Graph with constant negative curvature c = 15

## 4.2 Poincaré Embedding Model for Nobiin

For Nobiin, we implement a Poincaré embedding model with different constant negative curvatures (10, 15, 20, 25, 30) on a small dataset of nobian names (boys and girls). The dataset is a single level relationship among entities in each line following the HyperLex format (Vulić et al., 2016). It consists of 108 data samples (training samples: 84 and test samples: 24). All the models have been trained on 2000 epochs.

We evaluated these models using the criteria described at the beginning of this section 4. We found that the best representations have been obtained for the models with constant negative curvature 15 and 20 (see figures 5 and 6). To continue the experiments with Nobiin, we used the model with constant negative curvature c = 20.

The Table 3 shows the results of link prediction and reconstruction for the all trained models. The best results are already achieved from dimension size d = 5. For all further experiments with Nobiin, we choose as dimension size d = 10.

The Table 5 shows the classification report, with a global accuracy of 50% of the best model built with constant negative curvature c = 20, and dimension size d = 10.

## 4.3 Transfer Learning of Poincaré Embedding Models

Incentivized by the performance of transfer learning and its contribution to the state-of-the-art on a wide range of NLP tasks, we tested the Fon Poincaré Embedding model on 45 Nobian names, and the Nobiin Poincaré Embedding model on 45 Fon names.

p08-02.png

Figure 6: Nobiin Poincare Hierarchy Graph with constant negative curvature c = 20

In another words, we want to investigate how good, the information learned by the Fon and Nobiin Poincaré models, would be to improve the prediction of the Fon and Nobiin entities. To that extend, we evaluated the Nobiin Poincaré model on the Fon testing dataset: we got 62% as global accuracy: the model predicted well most of boy_name and some of girl_name (see Table 6).

Next, we evaluated the Fon Poincaré model on the Nobiin testing dataset. As reported on Table 7, the Fon Poincaré model achieved an overall accuracy of 51.11%. We can also see from that the Fon model predicted well the Nobian boy_name and some of girl_name.

Despite the very small size of the datasets, one important remark here is the improvement of the classification accuracy after transfer learning: the accuracy of classification of the Fon Poincaré model improved on the Nobiin test dataset, and likewise for the Nobiin Poincaré model on the Fon dataset. However, there is a need of building larger and contextualized corpora, to check on a more extended scale, the veracity of these promising results, for the African and low-resourced languages NLP research communities.

Thinking about reproducibility, transfer learning, and accompanied by will and hope, that the findings of this study could be extended to as many African Languages as possible, we can say that the information the models respectively and solely learned about the Fon and Nobiin data, helped them to predict averagely well boy_name and girl_name in the other language: both models used properties learned about the data they have been trained on, and extended it to the other language, to get the entities types right.

p09-01.png

Figure 7: Visualization of Biased in one of Nobiin Word2Vec Embedding Models

## 5 An Approach to Linguistic and Social Interpretations

Unlike the boy_name, we noticed a low Recall of girl_name in the Poincaré models. As those results could infer some disparities, we tried to look for some linguistic, social interpretations. We found a plausible explanation could be that indigenous girl names share a lot similarities with indigenous boy names (mainly derivated from them), like the names ahɔví (prince) and ahɔssí (princesse), sharing the same root.

WEs models can illustrate semantic and syntactic relationships between words, but they are not without flaws. The Figure 7 shows one of our models clustering words of housekeeping activities: (floor-sweeping: tôyi), (washing: shûkki), (utensils: dâddi), (cooking: okke) close to the word mother (anên). We mitigated this bias by fine-tuning the maximum distance between the current and predicted words within a sentence, in the model of section 3.2.2, which clustered words mother with father (abô), sister (annessi), brother (annenga), and housekeeping activities words with the word house (nôg).

Bolukbasi et al. (2016), also demonstrated in their study how WEs reinforced gender stereotypes at an alarming rate. They tested how Google would translate sentences from Turkish, which uses gender neutral pronouns, to English. Mostly, when a sentence contained descriptors stereotypically attributed to women (cook, teacher, nurse), the Turkish gender-neutral pronoun o was translated to she. Conversely, sentences with terms such as hard working, lawyer, and engineer saw the pronoun translated as he.

Bolukbasi et al. (2016) and Manzini et al. (2019) (inspired by (Bolukbasi et al., 2016)), proposed efficient debiasing methods (hard and soft debiasing) respectively for binary class (eg. male, female) and for multiclass (gender, race, religion etc.) settings.

We want to precise that our point is not to blame Google but instead to emphasize that algorithms are based on a corpus of human words containing billions of data points. So WEs are merely reflecting already existing biases in societies. As our African open source WE models evolve, working on reducing disparities and inequalities would be a great future work pathway.

## 6 Conclusion and Future Work

In this paper we showed the possibilities and importance of building proper word embedding models for African Languages words and entities. We created Word2Vec and Poincaré Embedding models, for Fon and Nobiin, and showed that they can successfully represent similarities and relationships among those words and entities. We also presented promising transfer learning results, from the models accross the languages. The models we proposed, albeit on very small datasets, can further highly be improved, since some of the relationships have not been well generalized. Nevertheless, we believe that our findings are headrooms to developing better words embedding models, which could highly ease downstream NLP tasks and challenges on African Languages.

## 7 Acknowledgments

Authors would like to thank all contributors that helped gathering the data needed for the current study, especially Fabroni Bill Yoclunon, Ricardo Ahounvlame, and Nerry Koukoui.

## Notes

1 https://radimrehurek.com/gensim/models/word2vec.html

2 https://radimrehurek.com/gensim/models/poincare.html

3 https://github.com/alextifrea/poincare_glove/blob/master/gensim/models/poincare.py

## References

Jesujoba O. Alabi, Kwabena Amponsah-Kaakyire, David I. Adelani, and Cristina España-Bonet. 2019. Massive vs. curated word embeddings for low-resourced languages. the case of yorùbá and twi.

Tolga Bolukbasi, Kai-Wei Chang, James Zou, Venkatesh Saligrama, and Adam Kalai. 2016. Man is to computer programmer as woman is to homemaker? debiasing word embeddings.

Jason Brownlee. 2017. Deep Learning for Natural Language Processing. Machine Learning Mastery.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding.

Bonaventure F. P. Dossou and Chris C. Emezue. 2020. Ffr v1.1: Fon-french neural machine translation.

Bonaventure F. P. Dossou, Fabroni Yoclounon, Ricardo Ahounvlamè, and Chris Emezue. 2021. Fon french daily dialogues parallel data.

Thomas Manzini, Yao Chong Lim, Yulia Tsvetkov, and Alan W Black. 2019. Black is to criminal as caucasian is to police: Detecting and removing multiclass bias in word embeddings.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. 2013. Efficient estimation of word representations in vector space.

Maximilian Nickel and Douwe Kiela. 2017. Poincaré embeddings for learning hierarchical representations.

Mohammad Norouzi, Tomas Mikolov, Samy Bengio, Yoram Singer, Jonathon Shlens, Andrea Frome, Greg S. Corrado, and Jeffrey Dean. 2014. Zero-shot learning by convex combination of semantic embeddings.

Iroro Orife. 2018. Attentive sequence-to-sequence learning for diacritic restoration of yorùbá language text.

Jeffrey Pennington, Richard Socher, and Christopher Manning. 2014. GloVe: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1532–1543, Doha, Qatar. Association for Computational Linguistics.

Erzsébet Ravasz and Albert-László Barabási. 2003. Hierarchical organization in complex networks. Phys. Rev. E, 67:026112.

Prateek Veeranna Sappadla, Jinseok Nam, Eneldo Loza Mencía, and Johannes Fürnkranz. 2016. Using semantic similarity for multi-label zero-shot classification of text documents. In Proceedings of the 23rd European Symposium on Artificial Neural Networks, Computational Intelligence and Machine Learning (ESANN-16), Bruges, Belgium. d-side publications.

Ivan Vulić, Daniela Gerz, Douwe Kiela, Felix Hill, and Anna Korhonen. 2016. Hyperlex: A large-scale evaluation of graded lexical entailment.

Ewald van der Westhuizen and Thomas Niesler. 2017. Synthesising isizulu-english code-switch bigrams using word embeddings.

Yongqin Xian, Christoph H. Lampert, Bernt Schiele, and Zeynep Akata. 2017. Zero-shot learning – a comprehensive evaluation of the good, the bad and the ugly.
