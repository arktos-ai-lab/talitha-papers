> Machine translation (sw) of "Low Resource Neural Machine Translation: A Benchmark for Five African Languages" by Surafel M. Lakew, Matteo Negri, Marco Turchi, https://arxiv.org/abs/2003.14402, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TAFSIRI YA MASHINE YA NEVA YA RASILIMALI NDOGO: BENCHMARK KWA LUGHA TANO ZA AFRIKA

Surafel M. Lakew, Matteo Negri, Marco Turchi

**Taasisi**  
Surafel M. Lakew†+, Matteo Negri+ & Marco Turchi+  
†University of Trento, Trento, Italy  
+Fondazione Bruno Kessler, Trento, Italy  
†,+

## MUHTASARI

Maendeleo ya hivi karibuni katika tafsiri ya mashine ya neva (NMT) yameonyesha uboreshaji katika kazi za tafsiri za lugha yenye rasilimali chache (LRL). Katika kazi hii, tunapima NMT kati ya Kiingereza na jozi tano za lugha za Afrika LRL (Kiswahili, Kiamhari, Kitigrinya, Kioromo, Kisomali [SATOS]). Tulikusanya rasilimali zinazopatikana za lugha za SATOS ili kutathmini hali ya sasa ya NMT kwa LRLs. Tathmini yetu, ikilinganisha mfumo wa msingi wa NMT wa jozi moja ya lugha na ujifunzaji wa nusu-ufundishaji, ujifunzaji hamishi, na ujenzi wa mfumo wa lugha nyingi, inaonyesha uboreshaji mkubwa wa utendaji katika mwelekeo wa En → LRL na LRL → En. Katika suala la alama ya wastani ya BLEU, mbinu ya lugha nyingi inaonyesha faida kubwa, hadi pointi +5, katika njia sita kati ya kumi za tafsiri. Ili kuonyesha uwezo wa ujumla wa kila mfano, tunaripoti pia matokeo kwenye seti za majaribio za vikoa vingi. Tunatoa data za majaribio zilizowekwa viwango na seti za majaribio kwa kazi za siku zijazo zinazoshughulikia changamoto za NMT katika mazingira yasiyo na rasilimali za kutosha, hasa kwa lugha za SATOS.

## 1 UTANGULIZI

Tangu kuanzishwa kwa mitandao ya neva ya kujirudia (Sutskever et al., 2014; Cho et al., 2014; Bahdanau et al., 2014) na hivi karibuni kwa matumizi mapana ya mfano wa Transformer (Vaswani et al., 2017), NMT imeonyesha ubora wa tafsiri unaozidi kuimarika (Bentivogli et al., 2018). Licha ya maendeleo haya, dhana ya NMT inahitaji data nyingi na bado inaonyesha vikwazo wakati mifano inapofunzwa kwa korasi ndogo sambamba (Koehn & Knowles, 2017). Kwa bahati mbaya, idadi kubwa ya lugha 7,000+ na aina za lugha zinazozungumzwa duniani kote kwa sasa zinakabiliwa na hali hii ya uhaba wa rasilimali. Kwa lugha hizi, ukosefu wa mifano ya NMT inayoweza kutumiwa, huunda kizuizi katika vipimo vya kijamii, kiuchumi na kisiasa vinavyoongezeka. Ili kushinda kizuizi hiki, kujenga mifano madhubuti ya NMT kutoka kwa seti ndogo za mafunzo imekuwa changamoto kuu katika utafiti wa MT.

Maendeleo ya hivi karibuni, hata hivyo, yameonyesha uwezekano wa kujifunza mifano bora hata katika hali ngumu hii. Mbinu zinazoahidi zinategemea ujifunzaji wa nusu-usimamizi (Sennrich et al., 2016), ujifunzaji hamishi (Zoph et al., 2016) na suluhisho za NMT za lugha nyingi (Johnson et al., 2017; Ha et al., 2016). Hata hivyo, kutokana na masuala ya upatikanaji wa rasilimali na kipaumbele kilichotolewa kwa vigezo vya tathmini vilivyowekwa vizuri, lugha na eneo la kijiografia la NMT bado halijafikia viwango vipya. Hii inahitaji uchunguzi zaidi wa hali ya sasa ya NMT kwa kutumia lugha mpya, hasa wakati ambapo kubadilishana kwa ufanisi na usawa wa habari katika mipaka na tamaduni ni muhimu zaidi kwa wengi.

Kwa hivyo, malengo ya kazi hii ni: i) kupima na kupanua mipaka ya sasa ya NMT katika lugha tano maarufu zinazotumika katika eneo la Afrika Mashariki (yaani Kiswahili, Kiamhari, Kitigrinya, Kioromo, na Kisomali), ambazo hazijachunguzwa kwa kina bado ndani ya dhana ya NMT, ii) kuchunguza nguvu na udhaifu wa NMT inayotumika kwa LRLs na kufafanua matatizo ya wazi, iii) kutoa seti sanifu ya data ya mafunzo kwa LRLs tano, pamoja na seti za majaribio za vikoa vingi kwa mielekeo hadi 20, ili kuhamasisha utafiti wa baadaye katika tafsiri ya zero-shot na isiyosimamiwa kati ya LRLs.

## 2 MIPANGILIO YA MAJARIBIO

## 2.1 SETI YA DATA NA UCHAKATAJI WA AWALI

Kwa lugha tano zilizolinganishwa na Kiingereza, tunakusanya data sambamba zote zinazopatikana kutoka kwenye korasi ya Opus (Tiedemann, 2012), ikiwa ni pamoja na JW300 (Agić & Vulić, 2019), Biblia (Christodouloupoulos & Steedman, 2015), Tanzil, na mazungumzo ya Ted (Cettolo et al., 2012). Kwa mafunzo ya awali ya modeli kubwa ya lugha nyingi kwa majaribio yetu ya ujifunzaji hamishi (TL), tunatumia korasi ya mazungumzo ya Ted ya Qi et al. (2018), ambayo ina data sambamba zilizolinganishwa na Kiingereza kwa lugha 58 lakini hazijumuishi zile za SATOS. Data za lugha moja kwa kila lugha ya SATOS zinatolewa kutoka kwenye dampu za Wikipedia na korasi ya Habit (Rychlỳ & Suchomel, 2016). Kumbuka kuwa, ikizingatiwa hali ya upungufu wa data zinazobainisha lugha za SATOS, lengo letu ni kukusanya korasi zote zinazopatikana kwa lugha hizi, ili mwishowe tuweke seti ya data sanifu inayojumuisha viwango vya majaribio vya maeneo mengi vinavyorahisisha utafiti wa siku zijazo. Jedwali 3 na 4 zinaonyesha kiasi cha data zilizokusanywa katika mazingira sambamba na ya lugha moja.

Wakati wa usindikaji wa awali, data inagawanywa katika seti za mafunzo, maendeleo na majaribio. Ili kuepuka upendeleo kwa nyanja maalum, seti za maendeleo na seti za majaribio zilizosawazishwa zimejengwa kwa kuchagua kwa nasibu hadi sehemu 5K. Nyenzo zilizobaki zinaachwa kama data ya mafunzo, baada ya kuchuja sehemu zinazofanana na zile zilizomo katika seti za maendeleo na majaribio ili kuepuka mwingiliano unaowezekana. Kisha, data sanifu inagawanywa katika vitengo vya nusu-neno kwa kutumia SentencePiece (Kudo & Richardson, 2018). Kanuni za ugawaji zimewekwa kuwa 16K kwa modeli zote, isipokuwa modeli zenye lugha nyingi zinazotumia maneno madogo 32K. Inapohitajika, hasa kwa tathmini, zana ya Moses Koehn et al. (2007) inatumika kutenganisha/kuunganisha sehemu. Isipokuwa kama ilivyobainishwa vinginevyo, tunatumia hatua hizo hizi za usindikaji wa awali kufunza modeli zote.

## 2.2 AINA ZA MODELI NA TATHAMINI

Ili kutathmini mbinu tofauti za NMT kwenye lugha za rasilimali ndogo (LRL), tunafunza aina zifuatazo za modeli:

i. S-NMT: jumla ya mifano 10 ya jozi ya lugha moja iliyofundishwa kwa kila jozi ya SATOS ↔En.

ii. SS-NMT: mifano ya nusu-ufundishaji iliyofundishwa kwa kutumia data sambamba asilia ya mfano wa S-NMT na data ya uigaji iliyotengenezwa kwa kutumia tafsiri nyuma kwa kila jozi ya lugha.

iii. TL: mfano wa mtoto uliobadilishwa kwa kila jozi ya lugha ya data sambamba kutoka kwa mfano wa mzazi wa lugha nyingi (M-NMT116).

iv. M-NMT: mfano mmoja wa lugha nyingi uliofunzwa kwa kukusanya data zote za SATOS ↔En.

Miundo hii ya NMT inatathminiwa kwenye seti za majaribio za vikoa vingi zinapopatikana; vinginevyo, seti ya majaribio ya ndani ya kikoa hicho pekee ndiyo hutumika. BLEU (Papineni et al., 2002) hutumika kupima utendaji wa mifumo. Wakati En ni lugha lengwa, alama za BLEU zinahesabiwa kwenye jozi za (hypothesis, reference) zisizo na ugawaji wa tokeni (detokenized). Ikiwa shabaha ni LRL, twaripoti BLEU ya tokeni. Maelezo zaidi kuhusu aina za mifano ya NMT zilizochukuliwa katika tathmini yetu yanatolewa katika Kiambatisho A.3.

## 2.3 MIPANGILIO YA MODELI

Miundo yote imefunzwa kwa kutumia utekelezaji wa OpenNMT (Klein et al., 2017) wa Transformer (Vaswani et al., 2017). Vigezo vya muundo vimewekwa kuwa vitengo 512 vilivyofichwa na kipimo cha upachikaji, tabaka 4 za kisimbuzi-kifumbuzi cha uangalizi binafsi chenye vichwa 8. Wakati wa mafunzo, tunatumia ukubwa wa kundi la ngazi ya tokeni ya 4,096 na urefu wa juu wa sentensi wa 100. Kwa inferensi, tunabaki na ukubwa wa kundi wa kiwango cha mfano 32, na upana wa utafutaji wa boriti wa 5. LazyAdam (Kingma & Ba, 2014) inatumika katika mikakati yote ikiwa na kiwango cha awali cha kujifunza kisichobadilika chenye thamani ya 2. Kwa kuzingatia uchache wa data, dropout (Srivastava et al., 2014) imewekwa kuwa 0.3. Mifano ya lugha nyingi (M-NMT na M-NMT116) huendeshwa kwa hatua 1M, wakati S-NMT, SS-NMT, na hatua za marekebisho ya mbinu ya TL hutofautiana kulingana na kiasi cha data inayotumika. Katika uendeshaji wote, muunganiko wa mifano unakaguliwa kulingana na hasara ya uthibitisho.

Jedwali 1: Alama za BLEU kwa mwelekeo wa SATOS ↔ En, matokeo bora zaidi yanayotegemea uwanja yameangaziwa kwa kila mwelekeo, wakati herufi nzito inaonyesha bora kabisa kwa ujumla kwa suala la alama ya AVG.

p03-01.png

## 3 MATOKEO NA MJADALA

Jedwali 1 linaonyesha utendaji wa vigezo tofauti vya uundaji wa LRL kwa seti za majaribio za vikoa vingi. Kutazama mifano ya NMT ya jozi moja (S-NMT), tunaona kuwa katika nyanja zote za majaribio zinapungua ufanisi ikilinganishwa na mifano ya SS-NMT, TL, au M-NMT kwa suala la alama za wastani (AVG) za BLEU. Hasa kwa kila eneo, mifano ya S-NMT inafanya kazi vizuri kwenye seti za majaribio za ndani ya eneo, wakati, kwa seti ya majaribio ya Ted ya nje ya eneo, mara nyingi tunaona upungufu mkubwa zaidi. Kwa mfano, katika seti za majaribio ya Sw/Am/So-En Ted, kuna kushuka kwa ufanisi wa mara kwa mara katika mwelekeo wa tafsiri ya LRL ↔ En. Kushuka kwa ufanisi na seti za majaribio zenye mabadiliko ya nyanja ikilinganishwa na data ya mafunzo kunaonyesha uwezo wa NMT kupatwa na matatizo katika hali ya mafunzo ya rasilimali ndogo. Tunatarajia kwamba utendaji wa mfano wa S-NMT unaweza kuboreshwa na mifano thabiti zaidi iliyoelezwa katika Sek. A.3.

Kwa kweli, alama za AVG BLEU za mifano ya SS-NMT, TL, na M-NMT zinaonyesha utendaji bora katika kesi nyingi ikilinganishwa na mfano wa S-NMT. Hasa, M-NMT hupata matokeo ya juu katika njia sita kati ya kumi. Kwa kushangaza, isipokuwa kwa En→Om/So, uboreshaji wote wa M-NMT hutokea wakati wa kutafsiri hadi En, hizi ni: mwelekeo wa Am/Ti/Om/So→En. Uboreshaji huu unahusiana sana na ukweli kwamba LRL zote zimefungamana na En, kuongeza usambazaji wa data ya En pande zote za encoder na decoder. M-NMT pia inaonyesha kushuka kwa kiasi kikubwa zaidi ikilinganishwa na mifano yote mingine. Kushuka huku hutokea hasa kwa jozi ya Sw-En, na kupungua kwa -1.82 na -3.67 mtawalia ikilinganishwa na njia bora zinazofanya kazi (TL, SS-NMT). Vilevile, kuna upungufu mdogo unaoonekana katika mwelekeo wa En→Am/Ti. Uchunguzi wetu ni kwamba Sw-En inaweza kutumia kiasi kikubwa zaidi cha data sambamba, ikifuatiwa na Am-En na Ti-En. Hii inaonyesha kwamba jozi zenye rasilimali chache (Om-En na So-En) hufaidika zaidi kutokana na muundo wa M-NMT. Zaidi ya hayo, ni rahisi kugundua kwamba kushuka kwa utendaji mwingi hutokea wakati wa kutafsiri hadi LRL.

Kwa mbinu za SS-NMT na TL, majaribio yetu yanaonyesha utendaji sawa katika mwelekeo mwingi wa tafsiri. Njia zote mbili zinashinda M-NMT katika jumla ya mielekeo minne: SS-NMT katika En→Sw/Am, huku TL ikiwa katika Sw→En na En→Ti. Tofauti kati ya SS-NMT na TL, mbinu ya pili inaonyesha utendaji unaolingana au bora. Hasa, kwa jozi za Om/So-En zenye rasilimali chache, njia ya TL inaboresha SS-NMT. Kweli, ulinganishi huu unategemea sana mambo kadhaa: aina ya data ya mafunzo (data ya lugha moja kwa SS-NMT, na korasi sambamba kwa TL), ukubwa na usambazaji wa data, na kutolingana kwa kikoa kati ya data ya lugha moja na data sambamba. Kwa mfano, kwa jozi ya So-En, SS-NMT inaonyesha kushuka hata kama kuna data zaidi ya mafunzo kutoka hatua ya tafsiri ya nyuma. Labda, pamoja na ubora duni wa tafsiri-nyuma, kushuka kunaweza kuhusishwa na kutofautiana kwa data ya lugha moja ya lugha lengwa kutoka kwa korasi asilia sambamba.

Zaidi ya hayo, utendaji wa ngazi ya uwanja wa mifano ya SS-NMT, TL na M-NMT unaonyesha muundo sawa na ule wa S-NMT. Kipengele cha kuvutia ni kwamba utendaji katika seti ya majaribio ya nje ya uwanja (Ted∗ ) unaonyesha pengo kubwa la uboreshaji kuliko seti za majaribio ya ndani ya uwanja, ambapo utendaji bora unatokana na mifano ya TL na M-NMT. Kwa mfano, TL huboresha Sw→En hadi 19.74 BLEU kutoka kwenye S-NMT ya msingi iliyo na 16.63 na En→Sw hadi 14.81 kutoka 11.92. Kumbuka kuwa uboreshaji huu unaweza kuhusishwa na ufanano wa eneo kati ya mfano wa M-NMT116 ambao umefundishwa kwa kutumia data ya mazungumzo ya Ted na kutumika katika hatua za TL. Hata hivyo, kwa kutumia jozi zote za SATOS, mfano wa M-NMT huboresha kesi zote za majaribio ya nje ya eneo, ikiwa ni pamoja na faida kubwa katika jozi zenye rasilimali ndogo sana (Om/So-En). Kwa ujumla, kwa kutumia data zote tulizonazo tunaweza kuonyesha uboreshaji juu ya mifano ya msingi ya S-NMT. Muhtasari wa matatizo ya wazi kwa LRL NMT yenye msingi wa magunduzi ya kazi hii unatolewa katika Sehemu ya A.4.

## 4 HITIMISHO

Katika kazi hii, tulichambua hali ya mbinu za NMT kwa kutumia lugha tano zenye rasilimali chache. Uchunguzi wetu unaonyesha kwamba mfano wa msingi wa jozi moja unaweza kuboreshwa kwa kiasi kikubwa na mbinu thabiti zaidi za ujifunzaji wa nusu-usimamizi, ujifunzaji hamishi, na uundaji wa mfano wa lugha nyingi. Hata hivyo, jaribio la data ya nje ya eneo linaonyesha utendaji duni wa mbinu zote. Kazi hii inatarajiwa kuweka msingi wa utafiti zaidi juu ya uundaji wa mfano wa NMT wa rasilimali ndogo. Data, mifano, na hati za programu zinapatikana kwenye https://github.com/surafelml/Afro-NMT. Kwa ajili ya matatizo ya wazi yaliyoonwa katika kazi hii ona Sehemu ya A.4.

## Maelezo

1 Data, mifano na hati za programu zinapatikana kwenye https://github.com/surafelml/Afro-NMT

2 Wikipedia: https://dumps.wikimedia.org/

3 Habit: http://habit-project.eu/wiki/SetOfEthiopianWebCorpora.

4 Kwa kuzingatia eneo la kijiografia kuna zaidi ya lugha 100 katika Pembe ya Afrika ambazo tunapanga kuzichunguza katika kazi ya baadaye.

5 SentencePiece: https://github.com/google/sentencepiece

6 Zana ya Moses: http://www.statmt.org/moses

7 OpenNMT: http://opennmt.net/

## MAREJEO

Željko Agić and Ivan Vulić. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 3204–3210, Florence, Italy, July 2019. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/P19-1310.

Naveen Arivazhagan, Ankur Bapna, Orhan Firat, Dmitry Lepikhin, Melvin Johnson, Maxim Krikun, Mia Xu Chen, Yuan Cao, George Foster, Colin Cherry, et al. Massively multilingual neural machine translation in the wild: Findings and challenges. arXiv preprint arXiv:1907.05019, 2019.

Mikel Artetxe, Gorka Labaka, and Eneko Agirre. Unsupervised statistical machine translation. arXiv preprint arXiv:1809.01272, 2018.

Dzmitry Bahdanau, Kyunghyun Cho, and Yoshua Bengio. Neural machine translation by jointly learning to align and translate. arXiv preprint arXiv:1409.0473, 2014.

Luisa Bentivogli, Arianna Bisazza, Mauro Cettolo, and Marcello Federico. Neural versus phrase-based mt quality: An in-depth analysis on english-german and english-french. Computer Speech & Language, 49:52–70, 2018.

Nicola Bertoldi and Marcello Federico. Domain adaptation for statistical machine translation with monolingual resources. In Proceedings of the fourth workshop on statistical machine translation, pp. 182–189. Association for Computational Linguistics, 2009.

Isaac Caswell, Ciprian Chelba, and David Grangier. Tagged back-translation. arXiv preprint arXiv:1906.06442, 2019.

Mauro Cettolo, Christian Girardi, and Marcello Federico. Wit3: Web inventory of transcribed and translated talks. In Proceedings of the 16th Conference of the European Association for Machine Translation (EAMT), volume 261, pp. 268, 2012.

Kyunghyun Cho, Bart Van Merriënboer, Caglar Gulcehre, Dzmitry Bahdanau, Fethi Bougares, Holger Schwenk, and Yoshua Bengio. Learning phrase representations using rnn encoder-decoder for statistical machine translation. arXiv preprint arXiv:1406.1078, 2014.

Christos Christodouloupoulos and Mark Steedman. A massively parallel corpus: the bible in 100 languages. Language resources and evaluation, 49(2):375–395, 2015.

Daxiang Dong, Hua Wu, Wei He, Dianhai Yu, and Haifeng Wang. Multi-task learning for multiple language translation. In ACL (1), pp. 1723–1732, 2015.

Sergey Edunov, Myle Ott, Michael Auli, and David Grangier. Understanding back-translation at scale. arXiv preprint arXiv:1808.09381, 2018.

Orhan Firat, Kyunghyun Cho, and Yoshua Bengio. Multi-way, multilingual neural machine translation with a shared attention mechanism. arXiv preprint arXiv:1601.01073, 2016.

Jonas Gehring, Michael Auli, David Grangier, Denis Yarats, and Yann N Dauphin. Convolutional sequence to sequence learning. In Proceedings of the 34th International Conference on Machine Learning-Volume 70, pp. 1243–1252. JMLR. org, 2017.

Jiatao Gu, Yong Wang, Kyunghyun Cho, and Victor OK Li. Improved zero-shot neural machine translation via ignoring spurious correlations. arXiv preprint arXiv:1906.01181, 2019.

Francisco Guzmán, Peng-Jen Chen, Myle Ott, Juan Pino, Guillaume Lample, Philipp Koehn, Vishrav Chaudhary, and Marc'Aurelio Ranzato. Two new evaluation datasets for low-resource machine translation: Nepali-english and sinhala-english. arXiv preprint arXiv:1902.01382, 2019.

Thanh-Le Ha, Jan Niehues, and Alexander Waibel. Toward multilingual neural machine translation with universal encoder and decoder. arXiv preprint arXiv:1611.04798, 2016.

Melvin Johnson, Mike Schuster, Quoc V Le, Maxim Krikun, Yonghui Wu, Zhifeng Chen, Nikhil Thorat, Fernanda Viégas, Martin Wattenberg, Greg Corrado, Macduff Hughes, and Jeffrey Dean. Google's multilingual neural machine translation system: Enabling zero-shot translation. Transactions of the Association for Computational Linguistic, 5:339–351, 2017. URL https://aclweb.org/anthology/Q/Q17/Q17-1024.pdf.

Nal Kalchbrenner and Phil Blunsom. Recurrent continuous translation models. In Proceedings of the 2013 Conference on Empirical Methods in Natural Language Processing, pp. 1700–1709, 2013.

Diederik Kingma and Jimmy Ba. Adam: A method for stochastic optimization. arXiv preprint arXiv:1412.6980, 2014.

Guillaume Klein, Yoon Kim, Yuntian Deng, Jean Senellart, and Alexander M Rush. Opennmt: Open-source toolkit for neural machine translation. arXiv preprint arXiv:1701.02810, 2017.

Tom Kocmi and Ondřej Bojar. Trivial transfer learning for low-resource neural machine translation. arXiv preprint arXiv:1809.00357, 2018.

Philipp Koehn and Rebecca Knowles. Six challenges for neural machine translation. arXiv preprint arXiv:1706.03872, 2017.

Philipp Koehn, Hieu Hoang, Alexandra Birch, Chris Callison-Burch, et al. Moses: Open source toolkit for statistical machine translation. In Proc. of ACL, 2007.

Taku Kudo and John Richardson. Sentencepiece: A simple and language independent subword tokenizer and detokenizer for neural text processing. arXiv preprint arXiv:1808.06226, 2018.

Surafel M Lakew, Quintino F Lotito, Negri Matteo, Turchi Marco, and Federico Marcello. Improving zero-shot translation of low-resource languages. In 14th International Workshop on Spoken Language Translation, 2017a.

Surafel Melaku Lakew, Mattia Antonino Di Gangi, and Marcello Federico. "Multilingual Neural Machine Translation for Low Resource Languages". In Proceedings of the 4th Italian Conference on Computational Linguistics (CLiC-IT), Rome, Italy, 2017b.

Surafel Melaku Lakew, Aliia Erofeeva, Matteo Negri, Marcello Federico, and Marco Turchi. "Transfer Learning in Multilingual Neural Machine Translation with Dynamic Vocabulary". In 15th International Workshop on Spoken Language Translation (IWSLT), Bruges, Belgium, 2018.

Guillaume Lample, Ludovic Denoyer, and Marc'Aurelio Ranzato. Unsupervised machine translation using monolingual corpora only. In Proceedings of the 6th International Conference on Learning Representations, 2018.

Graham Neubig and Junjie Hu. Rapid adaptation of neural machine translation to new languages. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pp. 875–880. Association for Computational Linguistics, 2018. URL https://aclweb.org/anthology/D18-1103.

Toan Q Nguyen and David Chiang. Transfer learning across low-resource, related languages for neural machine translation. arXiv preprint arXiv:1708.09803, 2017.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting on association for computational linguistics, pp. 311–318. Association for Computational Linguistics, 2002.

Ye Qi, Devendra Singh Sachan, Matthieu Felix, Sarguna Janani Padmanabhan, and Graham Neubig. When and why are pre-trained word embeddings useful for neural machine translation? In Proceedings of NAACL-HLT 2018, pp. 529–535. Association for Computational Linguistics, 2018. URL https://aclweb.org/anthology/N18-2084.

Pavel Rychlỳ and Vít Suchomel. Annotated amharic corpora. In International Conference on Text, Speech, and Dialogue, pp. 295–302. Springer, 2016.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Improving neural machine translation models with monolingual data. arXiv preprint arXiv:1511.06709, 2015.

Rico Sennrich, Barry Haddow, and Alexandra Birch. Neural machine translation of rare words with subword units. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics, pp. 1715–1725. Association for Computational Linguistics (ACL), 8 2016. ISBN 978-1-945626-03-6. doi: 10.18653/v1/P16-1162.

Nitish Srivastava, Geoffrey E Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov. Dropout: a simple way to prevent neural networks from overfitting. Journal of machine learning research, 15(1):1929–1958, 2014.

Ilya Sutskever, Oriol Vinyals, and Quoc V Le. Sequence to sequence learning with neural networks. In Advances in neural information processing systems, pp. 3104–3112, 2014.

Martha Yifiru Tachbelie, Solomon Teferra Abate, and Wolfgang Menzel. Morpheme-based language modeling for amharic speech recognition. In Human Language Technology. Challenges for Computer Science and Linguistics. Citeseer, 2009.

Jörg Tiedemann. Parallel data, tools and interfaces in opus. In Proceedings of Language Resources and Evaluation (LREC), 2012.

Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N Gomez, Łukasz Kaiser, and Illia Polosukhin. Attention is all you need. In Advances in Neural Information Processing Systems, pp. 6000–6010, 2017.

Barret Zoph, Deniz Yuret, Jonathan May, and Kevin Knight. Transfer learning for low-resource neural machine translation. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pp. 1568–1575. Association for Computational Linguistics, 2016. URL https://aclweb.org/anthology/D16-1163.

## A KIAMBATISHO

## A.1 LUGHA ZENYE RASILIMALI CHACHE (SATOS)

Jedwali 2: Maelezo ya usuli kuhusu lugha za SATOS zinazochukuliwa katika kazi hii. Idadi ya wasemaji inafuata makadirio yaliyotolewa na https://www.ethnologue.com (2015).

p07-01.png

## A.2 DATA NA TAKWIMU

Jedwali 3: Takwimu za data kwa idadi ya mifano kwa kila jozi ya lugha za SATOS zilizopangwa pamoja na Kiingereza, katika nyanja nne.

p07-02.png

Jedwali 4: Ukubwa wa data ya lugha moja ya lugha za SATOS zilizokusanywa kutoka Wiki dump na mradi wa Habit (Rychlỳ & Suchomel, 2016). Kumbuka, upande wa lugha moja wa En ni kutoka Wiki tu na umechaguliwa kwa uwiano na kila data ya lugha moja ya LRL.

p07-03.png

Kielelezo 1: Uundaji wa mifano ya NMT, kutoka kushoto kwenda kulia: jozi moja, nusu-usimamizi, ya lugha nyingi, na mikakati ya ujifunzaji hamishi.

p08-01.png

## A.3 MBINU ZA NMT KWA LUGHA ZENYE RASILIMALI CHACHE

## A.3.1 TAFSIRI YA MASHINE YA NEVA

MT ni kazi ya kutafsiri mfuatano wa lugha chanzo X = x<sub>1</sub>, x<sub>2</sub>, . . . , x<sub>Lx</sub> kuwa lugha lengwa Y = y<sub>1</sub>, y<sub>2</sub>. . . , y<sub>LY</sub>, ambapo L<sub>x</sub> na L<sub>y</sub> vinaweza kutofautiana. Aina kadhaa za usanifu zimependekezwa kwa ajili ya kuunda NMT: Recurrent (Kalchbrenner & Blunsom, 2013; Sutskever et al., 2014; Cho et al., 2014; Bahdanau et al., 2014), Convolutional (Gehring et al., 2017), na hivi karibuni Transformer (TNN) na Vaswani et al. (2017) ambazo zimeonyesha utendaji bora na usindikaji mzuri wa tokeni za ingizo kwa namna ya wakati mmoja. Ingawa kuna utaratibu tofauti wa NMT kwa uwakilishi wa mlolongo, kanuni ya msingi ya kawaida ni kujifunza mfano katika mtindo wa mwisho hadi mwisho. Kwa ujumla, mtandao wa encoder unasoma mlolongo wa pembejeo (X) na huunda uwakilishi wa siri wa hilo, wakati mtandao wa decoder hujifunza jinsi ya kuzalisha mlolongo wa matokeo (Y ). Katika kazi hii, tunatumia TNN kwa ajili ya kutengeneza mifumo ya NMT.

TNN imejengwa kwa kutumia utaratibu uitwao self-attention, ambao huhesabu mahusiano kati ya nafasi tofauti za mpangilio uliotolewa ili kuzalisha uwakilishi wa siri. Encoder na decoder zote mbili za TNN huunda mrundiko wa tabaka za self-attention zikifuatiwa na tabaka za feed-forward zilizounganishwa kikamilifu (FNN). Encoder imeundwa na idadi ya N ya tabaka zinazofanana. Kila moja ya tabaka N lina sub-tabaka mbili. Tabaka ndogo ya kwanza ni multi-headed self-attention, wakati ya pili ni FNN. Upande wa kifumbuzi ni sawa na wa kisimbuzi, isipokuwa tabaka ya tatu ya multi-head self-attention imeongezwa, ili kuelekeza umakini hasa kwenye uwakilishi wa kisimbuzi. Kwa kila hatua ya utabiri wa tokeni lengwa, uwezekano wa masharti huhesabiwa kwa kutumia tokeni iliyofumbuliwa hapo awali na mfuatano wa chanzo (X):

p08-04.png

Mtandao huo hufunzwa kutoka mwanzo hadi mwisho ili kupata vigezo ˆ θ vinavyoongeza uwezekano wa log wa seti ya mafunzo {(x<sub>t</sub>, y<sub>t</sub>) : t = 1, . . . , L<sub>y</sub>} :

p08-05.png

Mafunzo ya kawaida ya NMT (S-NMT) yanahitaji upatikanaji wa korasi sambamba iliyolinganishwa kutoka lugha chanzo hadi lugha lengwa. Kwa hiyo, kazi ya lengo ni kwa urahisi kujifunza ramani kutoka kwa mifano ya mafunzo ya chanzo na lengo. Zaidi ya hayo, malengo kadhaa ya mafunzo yamependekezwa kwa mafunzo ya NMT, kama ilivyoonyeshwa katika Kielelezo 1, ambayo tutajadili katika sehemu zifuatazo.

## A.3.2 NMT YA NUSU-USIMAMIZI

Katika NMT ya nusu-usimamizi (SS-NMT), data ya lugha moja hutumika kuboresha zaidi ya mfano wa S-NMT. Njia kuu ya kufikia SS-NMT inajulikana kama tafsiri nyuma (Bertoldi & Federico, 2009; Sennrich et al., 2015). Kwa hivyo, ili kuboresha mfano wa Chanzo → Lengo kwa kutumia data ya lugha moja ya lugha lengwa, SS-NMT inaweza kurasimishwa katika hatua tatu: i) kufunza mfano wa Lengo → Chanzo kwa kugeuza data sambamba, ii) kutafsiri data ya lugha moja ya lengo kwa kutumia mfano uliogeuzwa, na iii) kufunza mfano wa Chanzo → Lengo kwa kuchanganya data asilia na data sambamba sintetiki iliyozalishwa upya.

Matarajio ni kwamba, kwa kutumia data iliyoongezwa, utendaji wa tafsiri kutoka Chanzo → Lengo unaweza kuboreshwa zaidi. Kuna aina nyingine za SS-NMT zinazotegemea tafsiri ya nyuma (Edunov et al., 2018; Caswell et al., 2019), hata hivyo, kwa kazi hii tunazingatia hatua tatu zilizotajwa hapo juu kufuatia Sennrich et al. (2015).

## A.3.3 NMT INAYOTEGEMEA UJIFUNZAJI HAMISHI

Zoph et al. (2016) walipendekeza mfumo wa TL, ambapo mfano uliofunzwa kwa kutumia jozi yenye rasilimali nyingi (mzazi) hutumika kuanzisha mafunzo ya mfano kwa ajili ya jozi ya LRL (mtoto). Baadaye mbinu ya TL imeboreshwa kwa kujumuisha lugha zinazohusiana katika mpangilio wa uhamisho wa mzazi-mtoto (Nguyen & Chiang, 2017; Kocmi & Bojar, 2018). Mzazi pia anaweza kufundishwa na data kubwa ya lugha nyingi (Neubig & Hu, 2018) na kubadilishwa kwa jozi ya LRL. Zaidi ya hayo, kwa kurekebisha msamiati wa mzazi na vigezo vinavyohusiana na mfano kwa jozi mpya/ya mtoto ya LRL, (Lakew et al., 2017b) wameonyesha TL chanya bora zaidi, pia inayojulikana kama TL ya kidinamiki.

Kwa kuzingatia utofauti wa lugha na mifumo ya uandishi, katika kazi hii, tunatumia utaratibu wa kidinamiki wa TL kufuatia usanidi wa majaribio katika Lakew et al. (2018). Kwa maneno mengine, ukichukulia mfano wa mzazi uliofunzwa awali kwa data kubwa ya lugha nyingi, lakini si lugha za SATOS, hatua ya TL lazima ijumuisha ubinafsishaji kwa jozi ya LRL. Lengo letu ni kuchunguza jinsi mfano uliojifunza awali unavyosaidia kuboresha jozi mpya ya LRL kuliko kulinganisha njia tofauti za TL.

## A.3.4 NMT YA LUGHA NYINGI

M-NMT inaweza kuchukuliwa chini ya mwavuli wa mbinu ya TL, hata hivyo, ndani ya mfano mmoja (mzazi) ambao unakusanya data zote za sambamba za jozi N za lugha. Kwa hivyo, TL inaweza kutokea kwa njia isiyo dhahiri, kwa kuzingatia dhana kwamba mchanganyiko wa data zote za jozi zilizopo huleta utofauti zaidi kwenye korasi ya mafunzo ya modeli. Ingawa kuna mbinu kadhaa za kutengeneza mifano ya M-NMT (Dong et al., 2015; Firat et al., 2016), tunafuata mbinu moja ya encoder-decoder (Johnson et al., 2017; Ha et al., 2016), ambayo hufanya kazi kwa kuongeza bendera ya lugha ya lengo mwanzoni mwa kila mfano wa lugha ya chanzo. Lengo letu ni kutathmini kwa kulinganisha umuhimu wa mfumo wa M-NMT unaoitumia mkusanyiko wa data zote za lugha za SATOS.

## A.4 MATATIZO YA WAZI

Matokeo yaliyoripotiwa katika Jedwali 1, na mjadala huo unathibitisha kile ambacho kimeripotiwa katika fasihi ya tafsiri ya nyuma, ujifunzaji hamishi, na uundaji wa mifano ya lugha nyingi ili kuboresha kazi za tafsiri za LRL. Hata hivyo, bado kuna matatizo ya wazi yanayohitaji uchunguzi zaidi kuhusu lugha za SATOS na lugha nyingine zenye data ndogo ya mafunzo:

Lugha na Data: Kama inavyoonyeshwa katika Jedwali 2, tulichunguza lugha tano ambazo zina rasilimali chache, na pia ni tofauti sana. Ambapo sifa tofauti za lugha hizi zinaweza kuweka changamoto mpya, hasa katika mazingira ya NMT ya rasilimali ndogo. Maana yake, kila lugha inaweza kuonyesha sifa zake ambazo zinaweza kuhitaji vigezo maalum vya uigaji. Kwa mfano, Am na Ti ni lugha zenye mofolojia changamano (Tachbelie et al., 2009), ambazo zinaweza kuboreshwa kwa kutumia mbinu mbadala za kuunda miundo ya pembejeo kuliko mbinu ya ugawaji (Kudo & Richardson, 2018) tuliyoitumia katika kazi hii. Zaidi ya hayo, upatikanaji wa rasilimali za mafunzo ya mfano zote katika muundo wa sambamba na wa lugha moja ni mdogo. Kwa hivyo, mbinu za uzalishaji wa data ambazo zinaweza kutofautisha mifano iliyopo inaweza kuwa kiungo muhimu cha kuboresha zaidi utendaji wa mfano wa sasa. Katika mwelekeo huu, Arivazhagan et al. (2019) walionyesha umuhimu wa kutengeneza algoriti na njia za kujifunza zenye ufanisi wa sampuli na ambazo zinaweza kutumia faida kutoka kwa aina nyingine za data, kama vile sauti na picha.

Mabadiliko ya Kikoa: yanaweza kubainishwa na hali kama vile kutokuwa na usawaziko wa kikoa ndani ya data ya mafunzo au kutolingana kwa kikoa kati ya data sambamba na data ya lugha moja. Utendaji duni wa kila aina ya muundo kwenye mazungumzo ya Ted ni ishara nzuri ya kutambua kwa urahisi na kutathmini udhaifu wa NMT, zaidi katika mazingira ya rasilimali chache. Zaidi ya hayo, utendaji duni wa SS-NMT ni mfano mwingine ambapo tafsiri nyuma pia inaweza kuharibu utendaji wa mfano wa awali (S-NMT) ikiwa data ya lugha moja iko mbali sana na data ya ndani ya eneo. Kwa hiyo, kwa kutokuwepo kwa vifaa vya kutosha vya mafunzo, kujifunza mfano bora wa tafsiri kwa kutumia vikoa vyote vinavyopatikana ni kigezo muhimu. Uelekeo huu unahitaji mfano ambao unaweza kujumlisha vizuri katika maeneo mbalimbali huku ukipunguza athari mbaya kama ilivyoonekana katika kesi ya SS-NMT.

Lugha zisizo na rasilimali: Kama tulivyotaja katika Sehemu 1, lugha nyingi za dunia hazina nyenzo za mafunzo sambamba. Kwa hiyo, kwa jozi za lugha zenye data ya lugha moja tu (k.mf., lugha zenye rasilimali sifuri), mikakati mbadala ya uundaji wa mifano inahitajika. Tunangazia kipengele hiki, tukizingatia kuwa uigaji wa NMT wa rasilimali ndogo halisi unapaswa kuwa na lengo la kuruhusu na kuboresha tafsiri kati ya jozi za LRL. Kweli, maendeleo ya hivi karibuni katika zero-shot Johnson et al. (2017); Ha et al. (2016) na mbinu zisizo na usimamizi Artetxe et al. (2018); Lample et al. (2018) bado ni chaguo kuu za kuchunguza. Hata hivyo, katika mwanga wa masomo ya hivi karibuni (Neubig & Hu, 2018; Guzmán et al., 2019), ambayo inaonyesha udhaifu wa mbinu za rasilimali sifuri, uchunguzi zaidi unahitajika kwa lugha kama vile SATOS. Kwa maneno mengine, baadhi ya LRL hushiriki mfanano mdogo (k.m. Am Vs. Sw), na kwa kutokuwepo kwa data ya lugha moja inayolingana na kwa wingi, mazingira ya NMT yasiyo na rasilimali huwa changamoto kubwa. Katika aina hii ya mazingira ya uhaba wa rasilimali, labda kujifunza kwa hatua na kuboresha maelekezo ya rasilimali sifuri kutoka kwa data ya lugha moja kwa kutumia mfano wa lugha nyingi (Lakew et al., 2017a; Gu et al., 2019) inaweza kuwa njia mbadala yenye matumaini ya kuchunguza.
