> Source text of "Towards A Sign Language Gloss Representation Of Modern Standard Arabic" by Salma El Anigri, Mohammed Majid Himmi, Abdelhak Mahmoudi, https://arxiv.org/abs/2005.01497, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## TOWARDS A SIGN LANGUAGE GLOSS REPRESENTATION OF MODERN STANDARD ARABIC

Salma El Anigri, Mohammed Majid Himmi, Abdelhak Mahmoudi

**Affiliations**  
Salma El Anigri & M. Majid Himmi  
LIMIARF Laboratory  
Faculty of Sciences  
Mohammed V University  
Rabat, Morocco  
Abdelhak Mahmoudi  
LIMIARF Laboratory  
Ecole Normale Supérieure  
Mohammed V University  
Rabat, Morocco  
  
  


## ABSTRACT

Over 5% of the world's population (466 million people) has disabling hearing loss. 4 million are children. They can be hard of hearing or deaf. Deaf people mostly have profound hearing loss, which implies very little or no hearing. Over the world, deaf people often communicate using a sign language with gestures of both hands and facial expressions. The Sign Language is a full-fledged natural language with its own grammar and lexicon. Therefore, there is a need for translation models from and to sign languages. In this work, we are interested in the translation of Modern Standard Arabic (MSAr) into Sign Language. We generated a gloss representation from MSAr that extracts the features mandatory for the generation of animation signs. Our approach locates the most pertinent features that maintain the meaning of the input Arabic sentence.

## 1 INTRODUCTION

The main impacts of deaf is on the individual's ability to communicate with others in addition to the emotional feelings of loneliness and isolation in society. Consequently, they can not equally access public services, mostly education and health and have not equal rights in participating at the active and democratic life. This leads to a negative impact in their lives and the lives of the people surrounding them.

Over the world, deaf people often communicate using a sign language with gestures of both hands and facial expressions. The Sign Language is a full-fledged natural language with its own grammar and lexicon. However, sign languages are not universal where each natural language have its corresponding sign language. As research in machine translation from one language to another increased in recent years; mainly due to advances in deep learning field; research in translation from and to sign languages increased as well.

Typically, a machine translation system from an input language to a sign language can be divided into two stages. The first stage consists of finding a mapping between the text of the input language and a sign representation. In the second stage, the sign representation is matched to a visual sign using an animated avatar (Fig. 1). The representation of the sign could be textual; one talk about the gloss representation; or symbolic such as Hamburg representation Hanke (2004).

In the literature, in the best of our knowledge, there is very few research on the translation of Modern Standard Arabic (MSAr) into Sign Language. This is mainly due to the morphological and grammatical complexity of the MSAr and to the lack of data. In this work, we aim to generate a gloss representation from MSAr that extracts the features mandatory for the generation of the animation signs.

p02-01.png

Figure 1: Translation of a natural language to a sign animation.

## 2 PROBLEM STATEMENT

Unlike the majority of the natural languages, the Modern Standard Arabic Language is written from right to left. Furthermore, it contains ambiguities in many aspects, such as problems to identify the right function or meaning of a word, the absence of capital letters which complicates the differentiation between proper nouns, adjectives, nouns, abbreviations and acronyms Farghaly & Shaalan (2009). In statistical Arabic translation systems, dealing with those ambiguities were shown to have significant effects Oudah et al. (2019). This observation remains true when one want to translate from MSAr to a sign language gloss representation Rayner et al. (2016); Aouiti & Jemni (2018); Luqman & Mahmoud (2019). In this work, we want to generate gloss representation from MSAr while taking into consideration both the pre-processing phase and the usability of such a representation in the animation stage.

## 3 APPROACH AND RESULTS

This study aims to extract a set of relevant features while preserving the meaning of the input phrase, to perform understandable sign animations by the deaf.

This can be achieved by extracting phrase tense and forms using the lemmas and the part of speech tags of each token. Furthermore, words expressing emphasis like ”very (جدا)” and ”often (مرارا)” have to be recognised. On one side, depending on the part of speech tags, one can capture the past, present or future tense of the phrase. By default, a verb is always in its past tense. In the case where it begins with (س), it switches to the future tense. Otherwise, if it begins with ت، ن، ي، أ, the verb can be considered to be in the present tense. On the other side, a phrase form could be negative, interrogative or conditional. In the case of negative form, the tense can be captured using particles. Indeed, the negative particle ”la (لا)” and ”layssa (ليس)” indicates the present tense, ”lan (لن)”, indicates the future tense and ”lam (لم” indicates the past tense. In addition, usually, interrogative forms can be detected using the question mark (?) punctuation. Each interrogative form could be labeled depending the associated adverb (”is (هل)”, ”who (من)”, ”where (أين)”, ”when (متى), ”what (ماذا)” and ”how (كيف)). Lastly, phrases in the conditional form contain the ”if” token (”if (إذا) and ”if (لو)”.

For the extraction of features we were based on the work of Aouiti & Jemni (2018), especially the way they introduced the glossing rules by analogy to the ASL gloss in Aouiti et al. (2015). Our contribution can be seen in the way we extracted each feature; we combined more grammar rules of the Arabic language. Such as, To detect the future tense, we see if the part of speech tags contains a future particle sin ” (س )”, or the particle lan ” (لن )” is identified. Figure 2 shows two gloss representations based on those established rules.

## 4 CONCLUSION AND PERSPECTIVES

In this work, we were interested in the first stage of the translation from Modern Standard Arabic to sign language animation that is generating a sign gloss representation. We identified a set of rules mandatory for the sign language animation stage and performed the generation taking into account the pre-processing proven to have significant effects on the translation systems. The presented results are promising but far from well satisfying all the mandatory rules. For example, the gloss representation we proposed don't take into account the pronouns to express genders, plurals or singulars.

Furthermore, the named entities expressing locations, people or times are not included. In upcoming work, we aim to tackle these problems.

p03-01.png

Figure 2: Two examples of the gloss representation of two Arabic sentences. Top, interrogative form and down, negative form.

## ACKNOWLEDGMENTS

This work has been funded by Artificial Intelligence 4 Development (AI4D) programme as part of the 1st Call for Project Proposals on Artificial Intelligence 4 Development Technologies.

## REFERENCES

Nadia Aouiti and Mohamed Jemni. Translation System from Arabic Text to Arabic Sign Language. Journal of Applied Intelligent System, 3:57–70, 2018.

Nadia Aouiti, Mohamed Jemni, and Sameer Semreen. Arab gloss annotation system for Arabic Sign Language. In 2015 5th International Conference on Information & Communication Technology and Accessibility (ICTA), pp. 1–6. IEEE, 2015.

Ali Farghaly and Khaled Shaalan. Arabic natural language processing: Challenges and solutions. ACM Transactions on Asian Language Information Processing (TALIP), 8(4), December 2009. ISSN 1530-0226. doi: 10.1145/1644879.1644881. URL https://doi.org/10.1145/1644879.1644881.

T. Hanke. Hamnosys - representing sign language data in language resources and language processing contexts. In Workshop proceedings : Representation and processing of sign languages, pp. 1–6. IEEE, 2004.

Hamzah Luqman and Sabri A. Mahmoud. Automatic translation of Arabic text-to-Arabic sign language. Univ Access Inf Soc, 18:939–951, 2019.

Mai Oudah, Amjad Almahairi, and Nizar Habash. The impact of preprocessing on Arabic-English statistical and neural machine translation. In Proceedings of Machine Translation Summit XVII Volume 1: Research Track, pp. 214–221, Dublin, Ireland, August 2019. European Association for Machine Translation. URL https://www.aclweb.org/anthology/W19-6621.

Manny Rayner, Alejandro Armando, Pierrette Bouillon, Sarah Ebling, Johanna Gerlach, Sonia Halimi, Irene Strasly, and Nikos Tsourakis. Helping domain experts build phrasal speech translation systems. In José F. Quesada, Francisco-Jesús Martín Mateos, and Teresa Lopez-Soto (eds.), Future and Emergent Trends in Language Technology, pp. 41–52, Cham, 2016. Springer International Publishing. ISBN 978-3-319-33500-1.
