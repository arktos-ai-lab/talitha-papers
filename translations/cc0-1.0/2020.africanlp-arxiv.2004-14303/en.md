> Source text of "TUNIZI: a Tunisian Arabizi sentiment analysis Dataset" by Chayma Fourati, Abir Messaoudi, Hatem Haddad, https://arxiv.org/abs/2004.14303, licensed https://creativecommons.org/publicdomain/zero/1.0/. Segmented for translation; layout, figures and tables are not reproduced. The original PDF is the reference version.

## TUNIZI: A TUNISIAN ARABIZI SENTIMENT ANALYSIS DATASET

Chayma Fourati, Abir Messaoudi, Hatem Haddad

**Affiliations**  
Chayma Fourati  
iCompass  
49, Street of Marseille, Tunisia  
  
Abir Messaoudi  
iCompass  
49, Street of Marseille, Tunisia  
  
Hatem Haddad  
iCompass  
49, Street of Marseille, Tunisia  


## ABSTRACT

On social media, Arabic people tend to express themselves in their own local dialects. More particularly, Tunisians use the informal way called "Tunisian Arabizi". Analytical studies seek to explore and recognize online opinions aiming to exploit them for planning and prediction purposes such as measuring the customer satisfaction and establishing sales and marketing strategies.

However, analytical studies based on Deep Learning are data hungry. On the other hand, African languages and dialects are considered low resource languages. For instance, to the best of our knowledge, no annotated Tunisian Arabizi dataset exists. In this paper, we introduce TUNIZI a sentiment analysis Tunisian Arabizi Dataset, collected from social networks, preprocessed for analytical studies and annotated manually by Tunisian native speakers.

## 1 TUNISIAN ARABIZI

Tunisian Arabizi represents the Tunisian arabic text written using Latin characters and numerals rather than Arabic letters. To illustrate more, some examples of Tunisian Arabizi words with the translation to MSA and to English are presented in Table 1.

Table 1: Examples of Tunisian Arabizi common words translated to MSA and English

p01-01.png

In Younes et al. (2018), a survey was conducted to address the availability of Tunisian Dialect datasets. The authors concluded that all the existing Tunisian datasets are using Arabic letters and that there is a lack of Tunisian Arabizi annotated datasets.

Bouamor et al. (2014) presented a multidialectal parallel corpus of five Arabic dialects: Egyptian, Tunisian, Jordanian, Palestinian and Syrian in order to identify similarities and possible differences among them. The Overlap Coefficient results, representing the percentage of lexical overlap between the dialects, revealed that the Tunisian dialect has the least overlap with all other Arabic dialects.

These results highlight the problem that the Tunisian Dialect is a low resource language and there is a need to create Tunisian datasets for analytical studies.

In this paper, we present TUNIZI, a Tunisian Arabizi dataset for sentiment analysis studies.

## 2 TUNIZI DATASET

TUNIZI includes more than 9k Tunisian sentences written only in Tunisian Arabizi. TUNIZI is collected from comments on Youtube social network. The chosen videos included sports, politics, comedy, TV shows, TV series, arts and Tunisian music videos such that the dataset is representative and contains different types of ages, background, writing, etc. A script was written by iCompass Team and used in all web scrapping activities. After collecting the comments, another script was written to remove comments written in French and english. The choice of French and English was made by iCompass team because they represent the most used languages by Tunisians. However, not all non-Tunisian Arabizi comments were removed so a manual process was conducted in order to make sure the dataset contains only Tunisian Arabizi comments.

Table 2: Tunisian Arabizi comments translated to MSA and English

p02-01.png

Table 2 presents examples of comments with the translation to Romanized MSA and English where the first comment was annotated as positive and the second as negative.

TUNIZI was preprocessed by removing links, emoji symbols and punctuation. The annotation task was divided equally on five Tunisian native speakers who annotated the comments as positive or negative. The three males and two females annotators are at a higher education level (Master/PhD). Two males PhD holders, aged 43 and 42; one female and one male, both aged 25 working as research and development engineers at iCompass and one female aged 23, software engineering student. An evaluation of the annotation was then performed by the two females in order to make sure annotation was right.

As a result, the dataset is balanced, containing 47% of positive comments and 53% negative comments. Thus, statistics, after preprocessing, including the total number of comments, number of positive comments, number of negative comments, number of words and number of unique words are stated in Table 3.

Table 3: Dataset Statistics

p02-02.png

## 3 CONCLUSION

We presented TUNIZI, the first Tunisian Arabizi Dataset including more than 9K sentences covering different topics, preprocessed and having a balanced sentiment polarity annotation. In order to help the African NLP community in further research activities, the dataset is publicly available on the Github link: https://github.com/chaymafourati/TUNIZI-Sentiment-Analysis-Tunisian-Arabizi-Dataset.

As the interest in Natural Language Processing, particularly for African languages, is growing, a natural future step would involve building Arabizi datasets for other underrepresented North African dialects such as Algerian and Moroccan.

## Notes

1 Modern Standard Arabic

## REFERENCES

Houda Bouamor, Kemal Oflazer, and Nizar Habash. A multidialectal parallel corpus of arabic. Ninth International Conference on Language Resources and Evaluation (LREC-2014), pp. 1240-1245, 2014.

Jihene Younes, Hadhemi Achour, Emna Souissi, and Ahmed Ferchichi. Survey on corpora availability for the tunisian dialect automatic processing. Joint International Conference on ICT in Education and Training, International Conference on Computing in Arabic, and International Conference on Geocomputing (JCCO: TICET-ICCA-GECO), pp. 1-7, 2018.
