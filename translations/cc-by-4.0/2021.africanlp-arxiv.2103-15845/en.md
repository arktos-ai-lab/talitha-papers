> Source text of "Text Normalization for Low-Resource Languages of Africa" by Andrew Zupon, Evan Crew, Sandy Ritchie, https://arxiv.org/abs/2103.15845, licensed https://creativecommons.org/licenses/by/4.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## Text Normalization for Low-Resource Languages of Africa

Andrew Zupon, Evan Crew, Sandy Ritchie

**Affiliations**  
Andrew Zupon∗  
Evan Crew  
Sandy Ritchie  
University of Arizona  
Google  
Google  
  
  


## Abstract

Training data for machine learning models can come from many different sources, which can be of dubious quality. For resource-rich languages like English, there is a lot of data available, so we can afford to throw out the dubious data. For low-resource languages where there is much less data available, we can't necessarily afford to throw out the dubious data, in case we end up with a training set which is too small to train a model. In this study, we examine the effects of text normalization and data set quality for a set of low-resource languages of Africa—Afrikaans, Amharic, Hausa, Igbo, Malagasy, Somali, Swahili, and Zulu. We describe our text normalizer which we built in the Pynini framework, a Python library for finite state transducers, and our experiments in training language models for African languages using the Natural Language Toolkit (NLTK), an open-source Python library for NLP.

## 1 Introduction

The goals of this project are to study the effects of text normalization and the quality of existing open source data sets for a set of low-resource languages of Africa. This involves building a text normalizer using Pynini (Gorman, 2016), an open-source Python library for finite-state grammars, and training a language model using the Natural Language Toolkit (NLTK), an open-source Python library for NLP. To reach these goals, we perform experiments with this text normalizer to answer two main questions:

Q1. How does the inclusion of language-specific rewrite rules to the text normalizer affect the perplexity of the language model?

Q2. Can we evaluate the quality of a data set by using the proportion of sentences rejected by the text normalizer as a proxy?

The impact of this project is multifold. The languages chosen for this project have over 300 million native speakers, many of whom are coming online now and in the next few years. Their ability to communicate and access information online may be limited if their native languages are not supported in the applications which they use to access this information. This presents a double edged sword for both developers and users; the lack of representation online for these languages and many others means that there is a lack of natural language data available. Much of what exists online for these low-resource languages is not representative of everyday language use either: instead it primarily consists of news and Wikipedia articles, religious texts, etc. Additionally, many low-resource languages have conflicting orthographic standards from historical script changes, to new national standards. By spending some time to understand the specific linguistic and historical situations of these languages, we can more effectively develop technology to support them.

## 2 Text Normalization

Text normalization is the process of transforming text into a single canonical form. Normalization can be used to combine words with variable diacritics (<résumé> vs <resume>), capitalization (<John> vs <john>), or spelling convention (U.S. <color> vs U.K. <colour>) into a single form.

In addition, normalization can be used to separate or remove punctuation marks that may not be relevant to the task. For example, for training a simple part of speech tagger, we would likely want to not distinguish between the sequence <John arrived.> and <John arrived>, even though the former has a <.> attached to the second token.

This is also useful for applications including text-to-speech, where non-word text can be pronounced differently depending on the language or context. For example, the text string <$200> can be pronounced as "two hundred dollars" in English but "deux cents dollars" in French. Normalizing this text to the appropriate canonical form based on the language can help the system yield the correct pronunciation when it encounters both <$200> and <two hundred dollars>.

## 3 Related Work

There is previous work on text normalization in general and some work on text normalization for African languages in particular.

The text normalizer in this work is based loosely on (Chua et al., 2018), which implements a text normalization system in Thrax, a different open-source library for finite-state grammars.

In addition to general work on text normalization, there has been work on African languages in particular. This work includes work on individual languages, such as Yoruba (Asahiah et al., 2017), Swahili (Hurskainen, 2004), and Zulu (Pretorius and Bosch, 2003), as well as some crosslinguistic (Peche et al., 2009). However, much of the crosslinguistic work focuses on languages of South Africa, which ignores many of the languages we are interested in.

## 4 Languages

This project considers eight low-resource languages of Africa. The languages come from different language families and different geographical regions. Table 1 provides information about these languages, including language family, number of speakers, and the countries they are primarily spoken in.

## 5 Data

For any NLP task, the source of the data plays an important role. One could use existing corpora or create a new data set specific to the project. Since one of the goals of this project is to evaluate the quality of existing data sets, we do not create any new corpora.

For this project, we looked for data sets that would (1) benefit from normalization and (2) likely be useful for training a language model. For these reasons, we excluded corpora that were too clean/manicured—not needing normalization—and corpora that were simply lists of words—not useful for a language model.

The sources we chose are Universal Dependencies (UD), the Leipzig Corpora Collection (LCC), the OSCAR corpus (OSCAR), and the An Crúbadán corpus (AC). We initially also considered UniMorph, but due to the data being exceptionally clean and consisting of single words/lemmas, we chose to exclude it from our experiments.

Table 2 summarizes the availability of data for each language considered from each source. With the exception of An Crúbadán, no source covers all languages. Only Afrikaans and Amharic are covered by all sources we chose to include.

The Universal Dependencies data consists of sentences from various sources annotated with morphosyntactic information including lemma, part of speech, and dependency relations.

Because the Universal Dependencies data is (usually) annotated by hand, these data sets are often much smaller than data sets from the other sources (which are mostly unannotated).

The Leipzig Corpora Collection is a collection of corpora from various sources on the web, including Wikipedia, newswire, and other web sources. The downloadable corpora are often available in different sizes and come from different sources. Only Afrikaans has a data set from each genre, and Swahili is split into two categories: Swahili (individual language) and Swahili (macrolanguage). The size of available corpora also varies greatly from 10K sentences (Swahili Newscrawl) to 1M sentences (Afrikaans Web and Mixed).

The OSCAR corpus is a multilingual corpus of data obtained by language classification and filtering of the Common Crawl corpus. The downloadable data is available in "original" and "deduplicated" versions.

An Crúbadán is crawled from various sources on the web, including Wikipedia, Bible translations, blogs, and Twitter. The downloadable data consists of two files: one file is a list of words in the language sorted by frequency, the second file is a list of word bigrams in the language sorted by frequency.

p03-01.png

Table 1: Languages chosen for this project, including their (approximate) language family, approximate total number of speakers, and the primary countries they are spoken in.

p03-02.png

Table 2: Data available from Universal Dependencies (UD), Leipzig Corpora Collection (LCC), OSCAR (OSCAR), and An Crúbadán (AC).

## 6 Project Pipeline

The pipeline of this project consists of two primary components: the text normalizer and the language model.

## 6.1 Text Normalizer

The text normalizer is written using Pynini, an open-source Python library for finite-state grammars (Gorman, 2016). The text normalizer applies the following six steps from (Chua et al., 2018):

1. Language-agnostic preprocessing

2. Invalid token filtering

3. Applying language-specific rules

4. Detaching punctuation

5. Deleting freestanding punctuation

6. Deleting extra whitespace

Table 3 shows an example derivation demonstrating how the text normalizer applies these six steps to a sample sentence of Malagasy with a single Russian word thrown in. Note that in Malagasy, <@> is a common abbreviation for <amin'ny> 'with the'.

## 6.2 Language Model

The language model is written using the Natural Language Toolkit (NLTK), an open-source Python library for natural-language processing (Bird et al., 2009). The language model reads in the output of the normalizer, partitions the data into training and testing partitions (an 80-20 split), fits a language model to the data, and calculates the average perplexity across ngrams.

p04-01.png

Table 3: Sample application of text normalizer to a sentence of Malagasy. The initial and final < and > indicate the boundaries of the text and are not actually part of the string. These illustrate the extra whitespace at the end of the string in step 5.

Perplexity (PP) is the inverse of the probability of a test set, normalized by the number of words. For a test set W with a bigram language model:

p04-02.png

The lower the perplexity, the better the probability distribution is at predicting the sample. We chose language modeling as the task and perplexity as the evaluation metric here based on the data available. Other tasks such as parsing or text-to-speech require labeled text or audio data. Language modeling does not require any labeled data, which makes it possible given the data we have to work with for these languages. Even so, perplexity has its drawbacks. One way to guarantee lower perplexity would be to replace all consonants and vowels with <C> and <V>, respectively, or replace every word with <uh>. This would necessarily reduce the perplexity, but would lose important and useful distinctions in the language. While our experiments use perplexity as one evaluation metric, a decrease in perplexity is not necessarily an improvement in the model. Rather, it provides a cue as to if our language-specific rules are being used, which can inform us which data sets to include later in the pipeline.

Our language model uses bigrams and unigrams. With sentence-based filtering—Step 2 of the text normalizer, where whole sentences containing invalid tokens are replaced by a placeholder token—the rejected sentences are filtered out before partitioning the data. To deal with unseen tokens and ngrams, the language model uses Laplace (or add-one) smoothing (Manning et al., 2008). Other smoothing approaches were not considered. In the end, we calculate the average perplexity across ngrams in the testing partition.

## 7 Experiments

As discussed in Section 1, our experiments are designed to answer two questions:

Q1. How does the inclusion of language-specific rewrite rules to the text normalizer affect the perplexity of the language model?

Q2. Can we evaluate the quality of a data set by using the proportion of sentences rejected by the text normalizer as a proxy?

To answer Q1, we compare a base normalizer—one that includes only the language-agnostic steps—with an experiment normalizer—one that adds the language-specific rules.

If the perplexity decreases between the base and experiment normalizers, then the language-specific rules had an effect. Based on preliminary results, perplexity appears to be roughly linear with respect to the number of ngrams, these experiments also consider the relative decrease in perplexity. This allows us to compare experiments across languages and data sets, even when the size of those data sets varies. We can then compare this relative change with our other experiments to see which language-specific rules or data sets yielded a greater contribution.

To answer Q2, we consider the number of sentences accepted and rejected by the normalizer.

That is, we count how many sentences Step 2 of the sentence-based text normalizer rejects. The higher the proportion of rejected sentences, the noisier the data set is likely to be. One caveat is that this proportion is a reflection of how we define valid/invalid sequences. For example, we chose to cap the length of digit sequences to disallow extremely long numbers. This is not a perfect solution, but it allows to limit the space of valid sequences for experimental purposes. Given the proportion of rejected sentences, we can evaluate which languages and corpora have data that might be more useful for a future task.

The following sections discuss the language-specific experiments we ran, followed by a discussion of results for the language-specific experiments and the quality of the data sets.

## 7.1 Amharic Overdifferentiation

Amharic is the only language of our set that does not primarily use a Latin-based orthography, instead the Ge'ez abugida is used (Comrie, 2009). Amharic inherited this orthography from the Ge'ez language—a closely-related South Semitic language still used as a liturgical language.

p05-01.png

p05-patch01.png

For the present experiment, we reduce the overdifferentiation of Amharic graphemes by collapsing the different grapheme series for /h/, /ts/, and /ʔ/ to one series each. This experiment chooses the most preferred variant based on Menuta's surveys. The different grapheme series for each of these phonemes and the preferred variant are given in Table 4. Future work could consider instead the more commonly used variant based on textual analysis.

p05-02.png

Table 4: Amharic phonemes with the preferred grapheme series and other grapheme series, based on surveys by Menuta (2016).

## 7.2 Zulu Hyphenation

As a Bantu language, Zulu has a rich system of noun classes and accompanying noun classifiers. Noun classifiers are typically written attached to the following word, as in <isiZulu> 'Zulu language'. In contrast, with vowel-initial loanwords, a hyphen is sometimes inserted between the classifier and the noun, as in <i-Afrika> 'Africa'. However, the use of a hyphen here is inconsistent. For example, the Zulu language Wikipedia page for Africa is titled <i-Afrika>, without a hyphen, but includes <i-Afrika> in the body of the text. Our experiment looks to unify these forms by removing hyphens between noun classifiers and vowel-initial words.

## 7.3 Malagasy Substitution & Abbreviation

Our Malagasy experiments evaluate the normalization of two distinct phenomena. First, the official Malagasy orthography includes the grapheme <n̈> (Biddulph, 1997). Due to the rarity of this grapheme, it is not frequently available on computer or mobile phone keyboards. Instead, Malagasy speakers will substitute <ñ>, which is much more commonly available. Second, Malagasy speakers often use the abbreviation <@> for the common word <amin'ny> 'with the'.

For our experiments, we replace all instances of <ñ> with <n̈> and replace all instances of standalone <@>—that is, not part of email addresses and such—with the full form <amin'ny>.

## 7.4 Afrikaans Contractions

Afrikaans has three apostrophe-initial words <'n>, <'t>, and <'k>. <'n> is the indefinite article and does not have a longer form. <'t> and <'k> are contractions of the words <het> 'it' and <ek> 'I'. Having both contracted and uncontracted forms in the data could increase the perplexity of the language model. This experiment looks at expanding the contractions <'t> and <'k> into their full forms <het> and <ek>.

## 7.5 Hausa & Igbo Orthographic Standards

Hausa and Igbo both have multiple orthographic standards, so we perform the same type of experiment on both languages.

p06-patch01.png

Igbo officially uses the Ọnwụ alphabet, developed in the early 1960s (Awde and Wambu, 1999). Due to apparent shortcomings in the Ọnwụ alphabet for notating tone marking diacritics on type-writers and computers, the New Standard Alphabet was developed in 1976 (Oluikpe, 2014). The New Standard Alphabet replaces Ọnwụ <ọ> with <ö>, <ụ> with <ü>, and <ṅ> with <ñ>.

Our experiments for these two languages involve normalizing each language to its two respective standards, either normalizing everything to the Niger/Nigeria standard for Hausa or to the Ọnwụ/New Standard Alphabet standard for Igbo. The end result will be a data set that uniformly follows one or the other standard, for each language.

## 7.6 Somali & Swahili Data Set Quality

Not every language we consider has language-specific rewrite rules. Somali and Swahili have relatively straightforward orthographies, and our research at this time does not suggest any obvious normalization experiments for these languages. In this case, we are still interested in the quality of the data sets available for Somali and Swahili and so still run the text normalizer over them.

## 8 Language-Specific Rule Results

Table 5 shows the results of our language-specific rule experiments on the perplexity of the language model. The patterns observed for the language-specific rules are the following:

Amharic Reducing grapheme overdifferentiation reduces perplexity for all data sets tested.

Zulu Removing hyphens between noun classifiers and vowel-initial loanwords reduces perplexity for all data sets tested.

Malagasy No change in perplexity for LCC-wiki corpus (no occurrences of standalone <@> and only three of <ñ> in rejected sentences). Decrease in perplexity in LCC-web and OSCAR corpora.

This variability could be due to the informal nature of the phenomena we looked at. Informal abbreviations like <@> may not show up on Wikipedia, but they may be more likely in the miscellaneous sources found in the LCC-web and OSCAR corpora.

Afrikaans No change in perplexity for the UD, LCC-mixed-10K, LCC-web-10K, and LCC-wiki-10K corpora. Once we increase to 30K for those LCC corpora, we do see a small decrease in perplexity. We observe a decrease in perplexity for the OSCAR, LCC-news, and LCC-newscrawl corpora, even for the 10K corpora.

Similar to Malagasy, some of these differences could be due to the nature of the Afrikaans contractions and the domains of the data sets. The Afrikaans UD data set is composed of legal documents. If the contractions are informal, it should be no surprise that we don't encounter them in the UD data. We find contractions in the 10K news and newscrawl corpora, but not in the 10K web corpus. If news is written in more formal language and web sources are less formal, we would expect the opposite pattern.

p06-patch02.png

Lastly, we observe each experiment's relative perplexity difference from the median. This value can tell us which experiments are doing more work compared to others. We find that our Amharic, Zulu, and Malagasy experiments tend to have a greater relative decrease in perplexity than the median, and Afrikaans, Hausa, and Igbo have less of a relative decrease in perplexity than the median.

p07-01.png

Table 5: Results of normalization experiments on perplexity. Bold values for Data Source indicate conditions where the relative decrease in perplexity was greater than the median decrease in perplexity. Italic values for Data Source indicate conditions where there was no decrease in perplexity.

## 9 Data Set Quality Results

Table 6 shows the results of our experiments on data set quality for each experimental condition. Table 7 shows a summary of these results grouped by data source.

The patterns observed for each data source are the following. UD shows a very low proportion of sentences rejected. This is likely because UD is very clean data. LCC shows a higher proportion of sentences rejected, varying by genre. The LCC newscrawl data has the lowest proportion of rejections out of the LCC genres, and the LCC wiki data has the highest proportion. OSCAR has a higher, variable proportion of sentences rejected. The Somali OSCAR corpus had highest proportion of rejected sentences out of any data sets we looked at (95.53%). AC was only used for Hausa & Igbo, so statistics might not be very informative.

However, the AC data seems to have a higher proportion of rejections than all of the other data sources except for OSCAR and LCC-wiki.

We also observe variability within each data source. For example, we saw that the LCC wiki data had the most rejections of the LCC genres. When we look at each language, however, we see that the Afrikaans, Somali, and Swahili LCC wiki results are in the low to mid teens. The Yoruba, Amharic, and Malagasy LCC wiki results—all above 29% rejected—bring the average and median for LCC wiki up. Similarly, the Malagasy and Afrikaans OSCAR results are also in the low teens, with Yoruba and Somali bringing up the overall OSCAR average and median.

## 10 Future Work & Conclusion

Based on our results, several areas for future work can be identified.

First, we observe that some data sets did not show any change in perplexity between the base and experiment condition, while other data sets for the same language do (e.g. Afrikaans). Looking deeper, we see that the genre or style of the data and the type of change we are making play an important role. For Afrikaans, the contractions <'t> and <'k> are informal. Thus, we should not expect to find many occurrences of them in a corpus of legal documents, which is exactly what we see with the Afrikaans UD data. Taking the genre/domain of the data into account can help inform whether language-specific changes will be effective in normalizing the data.

p08-01.png

Table 6: Kept and rejected sentences from each data source for each language. For Amharic, Malagasy, and Afrikaans, only a subset of the OSCAR data was used due to computational constraints. The OSCAR data was limited to 10,000 lines, with each line consisting of one or more sentences.

p08-02.png

Table 7: Average and median percentage of rejected sentences from each data source.

Second, we saw no change in perplexity for the Hausa or Igbo experiments. Again, this comes down to the data sources. For both of these languages, we only used the An Crúbadán data. However, both languages do have a Wikipedia, so future work could use that to potentially create a more representative data set. However, one goal of this project was to investigate existing data sets, which is why we did not use Wikipedia to make our own Hausa or Igbo corpora in the first place.

Third, while we knew that using perplexity to evaluate the language model here was precarious, our findings suggest a new use case. Even if we are unsure if the change in perplexity is actually better or worse, we can still use it to determine if our changes have applied or not. Recall the Hausa and Igbo cases, where our language-specific rules—no matter how well-intentioned they were—did nothing. This metric can be used as a first step in evaluating the usefulness of a data set for a downstream task. If the goal is to replicate how speakers of a language actually type, then perhaps using legal documents or religious texts as training data will not yield the desired results.

In conclusion, this paper reports on three main topics. First, text normalization is important, especially for low-resource languages with millions of speakers. Second, linguistic analysis is an important part of text normalization. Without it, we could not implement the language-specific normalization rules described above. This is particularly important for African languages, which have complexities not commonly found in the more-studied languages of e.g. Europe, such as multiple standard orthographies. Third, existing open source data sets can help inform design decisions for low-resource language technology.

## Notes

* Work performed as an intern at Google.

1 Graphemes and text strings are represented here between <angled brackets>.

2 Though our results on some languages suggest that would be a good next step.

3 https://universaldependencies.org/

4 https://wortschatz.uni-leipzig.de/en/

5 OSCAR-corpus.com

6 crubadan.org

7 https://unimorph.github.io/

8 Version 2.6, released 02020.05.15.

9 OSCAR is constantly expanding. The data used for this project was downloaded on 2020.09.09.

10 The code for this project can be found at https://github.com/googleinterns/text-norm-for-low-resource-languages.

11 This step lowercases text, applies Unicode NFC normalization, and applies language-universal rules (e.g. replacing all apostrophe-like characters with APOSTROPHE).

Unicode NFC (Normalization Form C) is Canonical Decomposition followed by Canonical Composition. This will take a grapheme like <ó>, decompose it into <o>+< ´>, and then recombine it into <ó>. This is useful because some graphemes are one Unicode character and other identical-looking graphemes are multiple composed Unicode characters, so <ó> ̸= <ó> every time.

12 This step rejects entire sentences that contain tokens not valid for the language. Valid tokens consist of optional initial punctuation, followed by alphanumeric characters, followed by final punctuation, as well as some limited times, large numbers, and web/email addresses. This approach is subjective, and will undoubtedly miss some valid tokens, but we want to be conservative in what we allow.

13 Notably we keep APOSTROPHE (') and HYPHEN (-), which can be counted as graphemes in some languages.

14 More than one single space between tokens

15 For example, perplexity the LCC 30K data sets is roughly twice as high as for the LCC 10K data sets. We want to be able to compare these even with this raw difference.

16 In our case, we allow up to six digits (with digit separators) followed by up to four decimal places.

17 (Menuta, 2016) mentions textual analysis for the case of [ts], but does not provide sufficient details overall to use it here.

18 https://zu.wikipedia.org/wiki/IAfrika, as of 02020.09.10

19 The grapheme <n̈> is only found in about seven languages and the name of the band Spın̈al Tap.

20 The full and contracted forms may have differences in register or semantics, similar to English "it is" versus "it's".

## References

Franklin Oladiipo Asahiah, Odetunji Ajadi Odejobi, and Emmanuel Rotimi Adagunodo. 2017. Restoring tone-marks in standard Yorùbá electronic text: improved model. Computer Science, 18.

Nicholas Awde and Onyekachi Wambu. 1999. Igbo-English, English-Igbo Dictionary and Phrasebook. Hippocrene Books.

Joseph Biddulph. 1997. An Introduction to Malagasy: The Language of Madagascar. J. Biddulph.

Steven Bird, Ewan Klein, and Edward Loper. 2009. Natural language processing with Python: analyzing text with the natural language toolkit. " O'Reilly Media, Inc.".

Mason Chua, Daan van Esch, Noah Coccaro, Eunjoon Cho, Sujeet Bhandari, and Libin Jia. 2018. Text normalization infrastructure that scales to hundreds of language varieties. In Proceedings of the 11th edition of the Language Resources and Evaluation Conference.

Bernard Comrie. 2009. The world's major languages. Routledge.

Florian Coulmas. 1999. The Blackwell encyclopedia of writing systems. Wiley-Blackwell.

Kyle Gorman. 2016. Pynini: A Python library for weighted finite-state grammar compilation. In Proceedings of the SIGFSM Workshop on Statistical NLP and Weighted Automata, pages 75–80, Berlin, Germany. Association for Computational Linguistics.

Arvi Hurskainen. 2004. Swahili language manager: A storehouse for developing multiple computational applications. Nordic Journal of African Studies, 13(3):363–397.

Christopher D Manning, Hinrich Schütze, and Prabhakar Raghavan. 2008. Introduction to information retrieval. Cambridge university press.

Fekede Menuta. 2016. Over-differentiation in Amharic orthography and attitude towards reform. The Ethiopian Journal of Social Sciences and Language Studies (EJSSLS), 3(1):3–32.

Esther N Oluikpe. 2014. Igbo language research: Yesterday and today. Language Matters, 45(1):110–126.

M Peche, MH Davel, and E Barnard. 2009. Development of a spoken language identification system for South African languages. SAIEE Africa Research Journal, 100(4):97–103.

Laurette Pretorius and Sonja E Bosch. 2003. Computational aids for Zulu natural language processing. Southern African Linguistics and Applied Language Studies, 21(4):267–282.
