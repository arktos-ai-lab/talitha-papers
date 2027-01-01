> Machine translation (sw) of "Domain_adaptation at SemEval-2025 Task 11: Adversarial Domain Adaptation for Text-based Emotion Recognition" by Mikhail Lepekhin, Serge Sharoff, https://aclanthology.org/2025.semeval-1.8/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Domain_adaptation katika SemEval-2025 Task 11: Urekebishaji wa Kikoa kwa Upinzani kwa Utambuzi wa Hisia unaotegemea Maandishi

Mikhail Lepekhin, Serge Sharoff

**Taasisi**  
Mikhail Lepekhin  
Serge Sharoff  
MIPT / Moscow  
University of Leeds / UK  
  


## Muhtasari

Tunaripoti ushiriki wetu katika kazi ya pamoja ya SemEval-2025 ya uainishaji wa hisia na tunaelezea suluhu zetu kwa kutumia modeli zinazotegemea BERT na marekebisho yake. Tunashiriki katika mikondo A na B. Tunatumia na kulinganisha XLM-RoBERTa ya msingi, Urekebishaji wa Kikoa kwa Upinzani (ADA) kwenye XLM-RoBERTa kwa urefu wa maandishi kama kipengele cha upinzani. Kama msingi rahisi, tunatumia pia Regresheni ya Logistiki inayotegemea vipengele vya tf-idf. Tunaonyesha kwamba kutumia ADA huongeza alama ya f1 macro katika lugha zenye rasilimali chache na katika maandishi mafupi. Zaidi ya hayo, tunaelezea mkabala wetu kwa mkondo A ambapo tunatumia ADA na lugha ya maandishi kama kichanganyaji. Tunaonyesha kwamba kwa baadhi ya lugha inasaidia kuboresha alama ya f1. Katika mikondo yote, tunafanya kazi na lugha zifuatazo: Kirusi, Kiamhara, Kiarabu cha Algeria, Kijerumani, Kiingereza, Kihispania, Kihausa, Kireno cha Brazil, Kiromania, Kiukreni.

## 1 Utangulizi

Uainishaji wa maandishi usio wa mada unajumuisha aina mbalimbali za kazi zinazolenga kutabiri sifa ya maandishi ambayo haihusiani moja kwa moja na mada ya maandishi. Kwa mfano, kutabiri mtindo wa maandishi, adabu, kiwango cha ugumu, umri au lugha ya kwanza ya mwandishi wake, n.k. Inatumika katika maeneo mengi kama vile utafutaji wa habari, ufundishaji wa lugha, au utafiti wa kiisimu. (Devlin et al., 2018) walianzisha BERT – (Bidirectional Encoder Representations from Transformers), modeli bora ya uwakilishaji wa lugha inayotegemea usanifu wa Transformer (Vaswani et al., 2017). Inafikia matokeo ya hali ya juu kwa kazi mbalimbali za NLP, ikiwa ni pamoja na uainishaji wa maandishi. XLM-RoBERTa (Conneau et al., 2019) ni toleo lililoboreshwa la BERT. Ina usanifu unaofanana lakini inatumia korasi kubwa na yenye aina mbalimbali zaidi za maandishi inayotegemea Common Crawl (badala ya Wikipedia kwa BERT ya lugha nyingi). Kwa hiyo, tunachagua XLM-RoBERTa kama kiainishaji kwa majaribio katika utafiti wetu.

Mojawapo ya matatizo muhimu zaidi katika uainishaji wa maandishi ni mabadiliko ya usambazaji, kama vile mabadiliko ya mada, mabadiliko katika urefu wa maandishi, au usambazaji wa lugha. Kwa mfano, (Petrenz na Webber, 2010) inaonyesha athari za mabadiliko ya mada kwa uainishaji wa aina. Iwapo mada inapatikana mara nyingi zaidi katika korasi ya mafunzo kwa darasa lengwa fulani, basi kiainishaji huelekea kutabiri darasa lengwa kwa maneno muhimu ya mada hiyo. Hii husababisha makosa mengi yasiyo na msingi katika uainishaji wa maandishi.

Mojawapo ya algoriti ambazo zinaweza kusaidia kupunguza mabadiliko ya mada ni Urekebishaji wa Kikoa kwa Upinzani (ADA) (Ganin et al., 2016). Inatumia hasara ya upinzani kufanya vipengele vya uainishaji vitegemee kidogo kikoa cha data zoezi. Inadhania mafunzo ya kichotolea vipengele, kitofautishaji kikoa, na kiainishaji lengwa. Kichotolea vipengele na kiainishaji lengwa hufunzwa kufikia usahihi wa juu kwa uainishaji wa darasa lengwa na wakati huo huo kudanganya kitofautishaji kikoa ili kufanya isiwezekane kutofautisha vikoa viwili. Kinyume chake, kitofautishaji kikoa kinakusudia kuainisha kikoa cha maandishi kwa usahihi.

Kulikuwa na utafiti mwingi kuhusu uainishaji wa hisia unaotokana na maandishi katika miaka ya hivi karibuni. Baadhi yao hutumia mbinu za kawaida za ML. Kwa mfano, (Liu et al., 2023) wanarekebisha kiainishaji cha Multi-label K-Nearest Neighbors (MLkNN) ili kuruhusu marekebisho ya kurudia ya uainishaji wa hisia wenye lebo nyingi.

Katika utafiti huu, tunaripoti ushiriki wetu katika kazi ya 11 ya SemEval 2025 (Muhammad et al., 2025b). Tunafunza XLM-RoBERTa base na kujaribu kuboresha utendaji wake kwa kuongeza Urekebishaji wa Kikoa kwa Upinzani (Ganin et al., 2016).

## 2 Kazi Zinazohusiana

Uainishaji wa maandishi yasiyo ya mada si kazi mpya. Kwa mfano, majaribio mengi yamejitokeza ya kujenga kiainishaji sahihi cha aina za maandishi kulingana na usanifu mbalimbali kutoka kwa utofautishaji wa mstari (Karlgren and Cutting, 1994) hadi SVM (Sharoff et al., 2010) na mitandao ya neva ya kurudia (Kunilovskaya and Sharoff, 2019).

p02-01.png

Jedwali la 1: Mikondo A na C. Asilimia ya mifano chanya kwa kila hisia katika data zoezi

Matokeo mengi ya kisasa katika kikoa cha NLP yalipatikana kwa usanifu unaotegemea transfoma. (Sun et al., 2019a) inatoa ushauri muhimu kuhusu jinsi ya kutumia usanifu wa BERT kwa kazi ya uainishaji wa maandishi. Tunatumia viwango vilivyopendekezwa vya kiwango cha kujifunza na idadi ya epoka katika utafiti wetu.

Kazi ya uainishaji wa hisia pia inajulikana na imefanyiwa utafiti kwa upana. Kwa mfano, katika (Rasouli and Kiani, 2023) waandishi wanatumia mbinu ya kuhamisha mafunzo inayotegemea BERT ili kufikia usahihi wa juu kwenye maandishi mafupi ya Kiajemi. Hata hivyo, utafiti wao haujumuishi matumizi na uchambuzi wa mbinu pinzani tofauti na wetu.

(Zou et al., 2021) wanarekebisha Urekebishaji wa Kikoa Pinzani (ADA) na kuwasilisha mbinu mpya ya urekebishaji wa kikoa. Mbinu hizo zinatekelezwa na kulinganishwa kwenye kazi za uchambuzi wa hisia na ujibizaji wa maswali ya ndiyo-hapana. Ingawa matokeo yao yanazidi mbinu nyingine zilizolinganishwa katika utafiti wao, waandishi mara nyingi hufanya kazi na maandishi marefu zaidi kuliko tunavyofanya katika utafiti wetu. Kuhusiana na ufupi wa maandishi yaliyotolewa katika kazi ya pamoja ya 11 ya SemEval 2025, haiwezi kuhakikishwa kuwa mbinu mpya zinaweza kuzidi kwa kiasi kikubwa zile rahisi zaidi.

## 3 Uchambuzi wa Data

Kabla ya kufanya majaribio yoyote, tunaangalia data iliyotolewa ili kutaja baadhi ya mifumo ambayo inaweza kusaidia kujenga viainishi imara.

Data yote tunayotumia katika utafiti wetu imetolewa na waandaaji wa kazi ya pamoja ya 11 ya SemEval 2025 (Muhammad et al., 2025a). Data za maendeleo na majaribio zina aina mbalimbali za lugha ikiwa ni pamoja na zile adimu. Kwa mfano, ina lugha za Ethiopia (Kiamhari, Kioromo, Kisomali, na Kitigrinya) (Belay et al., 2025).

p02-02.png

Jedwali la 2: Mkondo B. Usambazaji wa ukali kwa kila hisia katika data zoezi

p02-03.png

Jedwali la 3: Mkondo A. Idadi ya maneno kwa kila maandishi kulingana na lugha. Wastani, wastani wa kati (au asilimia 50), asilimia 25 na 75.

Jedwali 1 linawakilisha usambazaji wa hisia katika seti za data za mafunzo kwa lugha zote. Inaweza kuonekana kuwa seti ya data ya mafunzo ni haba kwa sababu ina mifano chanya chini ya 20% kwa jozi nyingi (lugha, hisia). Zaidi ya hayo, Jedwali la 1 linaonyesha kuwa lugha ni tofauti kabisa kwa upande wa hisia zinazotolewa kwao katika seti ya data zoezi.

Jedwali la 2 linaonyesha kuwa usambazaji wa kategoria katika mafunzo kwa mkondo B ni haba zaidi kuliko ule wa mikondo A na C.

Katika Jedwali la 3, tunalinganisha lugha kwa upande wa usambazaji wa urefu. Inaweza kuonekana kuwa urefu wa maandishi unategemea kwa kiasi kikubwa lugha inayotoka. Zaidi ya hayo, inaweza kuhitimishwa kuwa maandishi katika seti za data za mafunzo na majaribio ni mafupi kiasi na mara chache huwa na sentensi zaidi ya 1-3. Hii inaleta changamoto ya ziada kuunda kiainishaji cha kuaminika kinachotegemea maandishi.

Jedwali la 3 linaonyesha kuwa usambazaji wa urefu kwa mafunzo na majaribio unatofautiana kwa kiasi kinachoonekana kitakwimu. Tunafanya jaribio la t na kupata kwamba kwa Kihispania tofauti hii ni muhimu kitakwimu. Zaidi ya hayo, lugha hizo ni tofauti kwa upande wa usambazaji wa urefu. Hii inaweza kulazimisha viainishaji kujifunza uhusiano wa kubahatisha kati ya urefu wa maandishi na lebo ya hisia.

## 4 Majaribio

## 4.1 Mbinu

Mbinu ya ADA ni ya Marekebisho ya Kikoa Bila Usimamizi (Ramponi na Plank, 2020). Inaonyesha utendaji wenye matumaini katika kazi nyingi za NLP katika miaka ya hivi karibuni (Ganin et al., 2016).

Kwa kawaida huwa na kichotolea vipengele cha pamoja f = G<sub>f</sub> (x), kitabiri lebo y = G<sub>y</sub>(x) na kitofautishaji kikoa d = G<sub>d</sub>(x). Mbali na mchakato wa kawaida wa ujifunzaji wa usimamiaji kamili katika kikoa chanzi, mchezo wa minimax unabuniwa kati ya kichotolea vipengele f na kitofautishaji kikoa d. Kitofautishaji kikoa d kinalenga kutofautisha lebo ya kikoa kati ya chanzo na lengwa, huku kichotolea vipengele f kinafunzwa kudanganya kitofautishaji kikoa d. Mchakato huu wa mafunzo ya kishindani unaweza kutengenezwa kama

p03-01.png

ambapo L<sub>y</sub> ni hasara ya msalaba-entropi kwa uainishaji wa lebo lengwa (katika utafiti wetu, ni jinsia ya mwandishi wa maandishi). L<sub>f</sub> ni hasara ya kichotolea vipengele. Inaashiria msalaba-entropi wa uainishaji wa chanzo cha maandishi. Zote L<sub>y</sub> na L<sub>f</sub> zinahesabiwa na kuboreshwa kwa kugandisha uzito wa kitofautishaji kikoa. L<sub>d</sub> ni sawa na L<sub>f</sub>. Hata hivyo, inapohesabiwa na kuboreshwa, uzani wa kichotolea vipengele na kitabiri lebo umefungwa.

Katika utafiti wetu, tunatumia vitofautishaji rahisi na vichotolea vipengele vinavyojumuisha tabaka moja za mstari zenye uamilishaji.

## 4.2 Maelezo

Tunafunza viainishaji 3: Logistic Regression, XLM-RoBERTa, XLM-RoBERTa pamoja na Adversarial Domain Adaptation (ADA). Majaribio yote yalifanywa kwenye Google Colab.

Tunatumia XLM-RoBERTa yenye usanidi wa msingi (tabaka 12, 768-hidden, vichwa 12, vigezo 125M, xlm-roberta-base katika HuggingFace) kama msingi wa majaribio yote. Katika majaribio yetu yote, tunafunza modeli za XLM-RoBERTa kwa epoka 3 kwa kiwango cha ujifunzaji=10<sup>−5</sup>, kwa kuwa thamani hizi zinapendekezwa katika (Sun et al., 2019b).

Logistic Regression inatumika kama msingi rahisi. Tunaifunza kwenye vipengele vya tf-idf vinavyolingana na gramu 1-3. Tunachukua gramu n 16000 muhimu zaidi kulingana na takwimu za chi2 (sklearn.feature_selection.SelectKBest).

p03-02.png

Jedwali 4: Mkondo A. Alama ya f1 macro ya XLM-R, XLM-R + ADA kwenye seti za data za maendeleo na majaribio

p03-03.png

Jedwali 5: Mkondo B. Alama ya f1 macro ya XLM-R kwenye seti za data za maendeleo na majaribio

Kwa kuwa seti za data za mafunzo ni ndogo kwa kila lugha, tunafunza kila modeli kwenye lugha zote zinazopatikana katika seti ya data ya mafunzo kwa wakati mmoja.

Aidha, kutokana na uchache wa data, tunafanya upandishaji sampuli kwa kila kiainishaji cha Regresheni ya Logistiki tunachofunza. Upandishaji sampuli si suluhisho kamili. Hata hivyo, Logistic Regression huelekea kuporomoka na kuwa kiainishaji kinachotabiri sifuri kila mara bila hiyo. Zaidi ya hayo, tunazoeza Logistic Regression tofauti kwa kila hisia.

## 4.3 Matokeo

Jedwali la 4 linaonyesha matokeo ya majaribio yetu. Tunaweza kuona kwamba kwa lugha nyingi kubwa (Kiingereza, Kirusi, Kichina, Kiukraini, Kijerumani, Kihispania, Kireno), XLM-R bila urekebishaji wa kikoa hupata alama ya juu ya f1 macro. Hata hivyo, mbinu ya urekebishaji wa kikoa pinzani yenye urefu wa maandishi kama kichanganyaji husaidia kupata vipimo bora zaidi kwa lugha ndogo. Kwa mfano, inaweza kuonekana kwa Kiamhara na Kihausa.

p04-01.png

Kielelezo cha 1: Utegemezi wa alama ya f1 macro ya XLM-RoBERTa msingi na XLM-RoBERTa yenye ADA kwenye urefu wa maandishi.

Baada ya tarehe ya mwisho rasmi ya shindano, tunajaribu pia kutumia lugha kama kichanganyaji. Dhana yetu ni kwamba inasaidia kufanya mchakato wa mafunzo usitegemee lugha zaidi. Jedwali la 4 linaonyesha kuwa mbinu hii inafanikiwa kushinda XLM-RoBERTa msingi kwenye lugha nyingi ambazo data zoezi zinapatikana. Katika mkondo B Jedwali 5, tunatumia XLM-RoBERTa ya msingi na Logistic Regression kulingana na vipengele vya tf-idf. Tunaonyesha kuwa Regresheni ya Logistiki inafanya vizuri zaidi kwenye lugha nyingi kwenye seti ya data ya maendeleo, wakati XLM-RoBERTa inapata alama ya juu ya f1 kwa lugha nyingi kwenye seti ya data ya majaribio. Tunadhani inasababishwa na aina fulani ya mabadiliko ya usambazaji kati ya seti za data za maendeleo na majaribio.

Zaidi ya hayo, mbinu ya kishindani inaonyesha ongezeko kubwa katika alama ya f1 macro kwenye maandishi ya urefu mfupi zaidi kama ilivyoonyeshwa kwenye Kielelezo 1. Inaonyesha utumikaji wa mbinu pinzani na uthabiti wake katika kesi ya mabadiliko ya usambazaji wa urefu.

## 5 Hitimisho na utafiti wa baadaye

Tunaonyesha kuwa:

Kutumia hasara ya kishindani kunaboresha kwa kiasi kikubwa alama ya f1 macro kwa lugha zenye rasilimali chache

2. Hasara ya kishindani inasaidia kuboresha alama ya f1 kwenye maandishi yenye urefu mfupi zaidi.

3. Vipimo vya regresheni ya logistiki vinaweza kulinganishwa na vile vya modeli za XLM-RoBERTa.

Mbinu za kishindani zinaweza kusaidia kufikia ubora wa juu katika anuwai ya kazi na kupambana na mabadiliko mbalimbali ya usambazaji, ikiwa ni pamoja na uainishaji wa hisia. Hata hivyo, ili kutumia uwezo mzima wa mbinu za kishindani, itakuwa muhimu kutumia modeli zenye idadi kubwa zaidi ya vigezo. Kwa mfano, matokeo bora katika shindano la SemEval-2025 Task11 (Muhammad et al., 2025b) yalipatikana kwa kutumia LLM. Hata hivyo, kutokana na rasilimali chache za kompyuta, hatukuwa na fursa ya kuboresha modeli kubwa za lugha kwa kutumia mbinu za kishindani.

Kwa hivyo, bado kuna nafasi ya kuboresha. Katika siku zijazo, kutumia ADA pamoja na modeli kubwa za lugha kunaweza kufanya iwezekane kupata viainishaji sahihi zaidi na vya kutegemewa. Aidha, inaweza kuwa muhimu kujaribu mbinu za kisasa zaidi za ushindani za urekebishaji wa kikoa, kama vile Energy-based Adversarial Domain Adaptation (EADA).

## Marejeo

Tadesse Destaw Belay, Israel Abebe Azime, Abinew Ali Ayele, Grigori Sidorov, Dietrich Klakow, Philip Slusallek, Olga Kolesnikova, and Seid Muhie Yimam. 2025. Evaluating the capabilities of large language models for multi-label emotion understanding. In Proceedings of the 31st International Conference on Computational Linguistics, pages 3523–3540, Abu Dhabi, UAE. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Chaudhary Vishrav, Guillaume Wenzek, Edouard Grave Francisco Guzman´, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2019. Unsupervised cross-lingual representation learning at scale. arXiv, arXiv: 1911.02116.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2018. Bert: Pre-training of deep bidirectional transformers for language understanding. arXiv preprint arXiv:1810.04805.

Yaroslav Ganin, Evgeniya Ustinova, Hana Ajakan, Pascal Germain, Hugo Larochelle, François Laviolette, Mario Marchand, and Victor Lempitsky. 2016. Domain-adversarial training of neural networks. Journal of Machine Learning Research 17 (2016) 1-35.

Jussi Karlgren and Douglass Cutting. 1994. Recognizing text genres with simple metrics using discriminant analysis. In COLING '94: Proc. of the 15th. International Conference on Computational Linguistics, pages 1071 – 1075, Kyoto, Japan.

Maria Kunilovskaya and Serge Sharoff. 2019. Building functionally similar corpus resources for translation studies. In Proc RANLP, Varna.

Xuan Liu, Tianyi Shi, Guohui Zhou, and Mingzhe Liu. 2023. Emotion classification for short texts: an improved multi-label method. Humanities and Social Sciences Communications.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine de Kock, Nirmal Surange, Daniela Teodorescu, Ibrahim Said Ahmad, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino D. M. A. Ali, Ilseyar Alimova, Vladimir Araujo, Nikolay Babakov, Naomi Baes, Ana-Maria Bucur, Andiswa Bukula, Guanqun Cao, Rodrigo Tufino Cardenas, Rendi Chevi, Chiamaka Ijeoma Chukwuneke, Alexandra Ciobotaru, Daryna Dementieva, Murja Sani Gadanya, Robert Geislinger, Bela Gipp, Oumaima Hourrane, Oana Ignat, Falalu Ibrahim Lawan, Rooweither Mabuya, Rahmad Mahendra, Vukosi Marivate, Andrew Piper, Alexander Panchenko, Charles Henrique Porto Ferreira, Vitaly Protasov, Samuel Rutunda, Manish Shrivastava, Aura Cristina Udrea, Lilian Diana Awuor Wanzare, Sophie Wu, Florian Valentin Wunderlich, Hanif Muhammad Zhafran, Tianhui Zhang, Yi Zhou, and Saif M. Mohammad. 2025a. Brighter: Bridging the gap in human-annotated textual emotion recognition datasets for 28 languages.

Shamsuddeen Hassan Muhammad, Nedjma Ousidhoum, Idris Abdulmumin, Seid Muhie Yimam, Jan Philip Wahle, Terry Ruas, Meriem Beloucif, Christine De Kock, Tadesse Destaw Belay, Ibrahim Said Ahmad, Nirmal Surange, Daniela Teodorescu, David Ifeoluwa Adelani, Alham Fikri Aji, Felermino Ali, Vladimir Araujo, Abinew Ali Ayele, Oana Ignat, Alexander Panchenko, Yi Zhou, and Saif M. Mohammad. 2025b. SemEval task 11: Bridging the gap in text-based emotion detection. In Proceedings of the 19th International Workshop on Semantic Evaluation (SemEval-2025), Vienna, Austria. Association for Computational Linguistics.

Philipp Petrenz and Bonnie Webber. 2010. Stable classification of text genres. Computational Linguistics, 34(4):285–293.

Alan Ramponi and Barbara Plank. 2020. Neural unsupervised domain adaptation in nlp—a survey. Coling.

Mahdi Rasouli and Vahid Kiani. 2023. Investigating shallow and deep learning techniques for emotion classification in short persian texts. Journal of AI and Data Mining.

Serge Sharoff, Zhili Wu, and Katja Markert. 2010. The Web library of Babel: evaluating genre collections. In Proc Seventh Language Resources and Evaluation Conference, LREC, Malta.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019a. How to fine-tune BERT for text classification? arXiv preprint arXiv:1905.05583.

Chi Sun, Xipeng Qiu, Yige Xu, and Xuanjing Huang. 2019b. How to fine-tune bert for text classification? arXiv preprint arXiv:1905.05583.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz Kaiser, and Illia Polosukhin. 2017. Attention is all you need. arXiv preprint arXiv:1706.03762.

Han Zou, Jianfei Yang, and Xiaojian Wu. 2021. Unsupervised energy-based adversarial domain adaptation for cross-domain text classification. ACL 2021.
