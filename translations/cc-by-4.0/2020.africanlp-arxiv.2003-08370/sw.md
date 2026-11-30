> Machine translation (sw) of "Distant Supervision and Noisy Label Learning for Low Resource Named Entity Recognition: A Study on Hausa and Yorùbá" by David Ifeoluwa Adelani, Michael A. Hedderich, Dawei Zhu, Esther van den Berg, Dietrich Klakow, https://arxiv.org/abs/2003.08370, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## USIMAMIZI WA MBALI NA UJIFUNZAJI WA LEBO ZENYE KELELE KWA UTAMBUZI WA VYOMBO VYA MAJINA KWA RASILIMALI CHACHE: UCHUNGUZI KUHUSU HAUSA NA YORÙBÁ

David Ifeoluwa Adelani, Michael A. Hedderich, Dawei Zhu, Esther van den Berg, Dietrich Klakow

**Taasisi**  
David I. Adelani1 ∗, Michael A. Hedderich1 ∗, Dawei Zhu1 ∗, Esther van den Berg2, Dietrich Klakow1  
1Spoken Language Systems (LSV), Saarland University, Saarland Informatics Campus, Germany  
2Institute for Computational Linguistics, Heidelberg University, Germany  


## MUHTASARI

Ukosefu wa data zoezi iliyolebelwa umezuia uundaji wa zana za uchakataji wa lugha asilia, kama vile utambuzi wa huluki zenye majina, kwa lugha nyingi zinazozungumzwa katika nchi zinazoendelea. Mbinu kama vile usimamizi mbali na dhaifu zinaweza kutumika kuunda data iliyolebelwa kwa njia ya (nusu-) otomatiki. Zaidi ya hayo, ili kupunguza baadhi ya athari hasi za makosa katika ufafanuzi wa otomatiki, mbinu za kushughulikia kelele zinaweza kuunganishwa. Upachikaji wa maneno uliofunzwa awali ni sehemu nyingine muhimu ya viainishaji vingi vya neva vya huluki zenye majina. Pamoja na ujio wa upachikaji wa maneno wa kimuktadha changamano zaidi, maelewano ya kuvutia kati ya ukubwa wa mfano na utendaji hutokea. Ingawa mbinu hizi zimeonyeshwa kufanya kazi vizuri katika mazingira yenye rasilimali nyingi, tunataka kuchunguza jinsi zinavyofanya kazi katika hali zenye rasilimali chache. Katika kazi hii, tunafanya utambuzi wa vyombo vya majina kwa Kihausa na Kiyorùbá, lugha mbili zinazozungumzwa sana katika nchi kadhaa zinazoendelea. Tunatathmini mbinu tofauti za upachikaji na kuonyesha kuwa usimamizi wa mbali unaweza kutumika kwa mafanikio katika hali halisi yenye rasilimali chache ambapo unaweza kuongeza zaidi ya mara mbili utendaji wa kiainishaji.

## 1 UTANGULIZI

Utambuzi wa huluki zenye majina (NER) ni kazi ya uainishaji inayotambua maneno katika maandishi yanayorejelea huluki zenye majina (kama vile tarehe, majina ya watu, mashirika na maeneo). Ni kazi ya msingi ya usindikaji wa lugha asilia na sehemu ya maombi mengi ya chini kama vile injini za utafutaji, grafu za maarifa na wasaidizi wa kibinafsi. Kwa lugha zenye rasilimali nyingi kama Kiingereza, hili ni tatizo lililochunguzwa vizuri na mifumo migumu ya hali ya juu inayofikia karibu au zaidi ya asilimia 90 ya alama za F1 kwenye seti za data za kawaida CoNLL03 (Baevski et al., 2019) na Ontonotes (Akbik et al., 2018). Katika miaka ya hivi karibuni, utafiti umepanuliwa kwa idadi kubwa ya lugha ikiwa ni pamoja na zile za nchi zinazoendelea (Christianson et al., 2018; Zhang et al., 2018; Mayhew et al., 2019; Cao et al., 2019). Kwa mara nyingi, kwa lugha hizi (kama Hausa na Yorùbá zinazochunguzwa hapa), kuna idadi kubwa ya watu wenye ufikiaji wa vifaa vya kidijitali na intaneti (na hivyo maandishi ya kidijitali), lakini zana za uchakataji wa lugha asilia (NLP) hazizisaidii.

Moja ya sababu kuu ni ukosefu wa data ya mafunzo yenye lebo zinazohitajika kufunza mifumo hii. Ingawa data ya kiwango cha dhahabu iliyowekewa lebo kwa mkono mara nyingi hupatikana kwa kiasi kidogo tu, ni rahisi zaidi kupata kiasi kikubwa cha maandishi yasiyo na lebo. Njia za usimamizi wa mbali na dhaifu zinaweza kisha kutumika kuunda data yenye lebo kwa njia ya (nusu-) otomatiki. Kutumia muktadha (Mahajan et al., 2018; Wang et al., 2019), maarifa na rasilimali za nje (Li et al., 2017; Pan et al., 2017), sheria za wataalamu (Ratner et al., 2016; 2019) au mafunzo ya kujitegemea (Chen et al., 2018; Paul et al., 2019), korasi au seti ya data inaweza kuwekwa lebo kwa haraka na kwa bei nafuu. Zaidi ya hayo, aina mbalimbali za mbinu za kushughulikia kelele zimependekezwa ili kukwepa athari hasi ambazo makosa katika ufafanuzi huu wa kiotomatiki yanaweza kuwa nayo kwenye utendaji wa kiainishaji cha ujifunzaji wa mashine.

Katika kazi hii, tunachunguza njia mbili za usimamizi wa mbali kwa NER: kanuni za kiotomatiki za ufafanuzi na ulinganisho wa orodha za huluki zenye majina kutoka chanzo cha nje cha maarifa. Ingawa usimamizi wa mbali umetumika kwa mafanikio kwa lugha zenye rasilimali nyingi, si wazi kwamba hizi pia zinafanya kazi katika mazingira ya rasilimali chache ambapo kiasi cha habari za nje zinazopatikana kinaweza kuwa chini sana. Grafu ya maarifa ya Wikidata k.m. ina majina ya watu milioni 4 katika Kiingereza huku majina elfu 32 tu kama hayo yakipatikana katika Yorùbá, mengi yakiwa majina ya Magharibi.

Bila kutegemea usimamizi wa mbali, mafunzo ya awali ya upachikaji wa maneno ni sehemu muhimu ya kufunza mifano mingi ya NLP ya neva. Uwakilishi wa vekta kwa maneno hujengwa kwa njia isiyo na usimamizi, yaani kwenye maandishi yasiyo na lebo. Mbinu za kawaida za upachikaji zinajumuisha Word2Vec (Mikolov et al., 2013), GloVe (Pennington et al., 2014) na FastText (Bojanowski et al., 2016). Katika miaka miwili iliyopita, upachikaji wa maneno vya kimuktadha umependekezwa (Peters et al., 2018; Radford et al., 2019; Devlin et al., 2019). Kwa gharama ya kuwa na ukubwa wa mfano mkubwa zaidi, uwakilishi huu wa vekta huzingatia muktadha wa maneno na umeonyeshwa kushinda upachikaji mwingine katika kazi nyingi. Katika utafiti huu, tunatathmini aina zote mbili za uwakilishi.

Maswali muhimu tunayovutiwa nayo katika makala hii ni: Je, mifumo ya NER inafanya kazi vipi kwa Kihausa na Kiyorùbá, lugha mbili kutoka nchi zinazoendelea? Je, mbinu za usimamizi wa mbali zinazotegemea taarifa za nje pia ni faida katika mazingira ya rasilimali ndogo? Je, upachikaji wa maneno rahisi na vya kimuktadha unabadilishana vipi katika ukubwa wa mfano na utendaji?

## 2 USULI & MBINU

## 2.1 LUGHA

Lugha ya Kihausa ndiyo lugha ya pili inayozungumzwa zaidi barani Afrika ikiwa na wazungumzaji asilia zaidi ya milioni 40 (Eberhard et al., 2019), na moja kati ya lugha tatu kuu nchini Nigeria, pamoja na Igbo na Yorùbá. Lugha hiyo ni asili ya sehemu ya Kaskazini mwa Nigeria na sehemu ya kusini ya Niger, na inazungumzwa sana katika Afrika Magharibi na ya Kati kama lugha ya biashara katika nchi nyingine nane: Benin, Ghana, Kamerun, Togo, Cte d'Ivoire, Chad, Burkina Faso, na Sudan. Hausa ina lahaja kadhaa lakini ile inayotazamiwa kama Hausa sanifu ni Kananci inayozungumzwa katika mji wa kale wa Kano Nigeria. Kananci ni lahaja inayotumika sana katika vyombo vingi vya habari za ndani (k.mf. VON news) na vya kimataifa kama BBC, VOA, DW na Radio France Internationale. Hausa ni lugha ya toni lakini toni mara nyingi hupuuzwa katika maandishi, lugha hiyo inaandikwa kwa herufi za Kilatini zilizobadilishwa. Licha ya umaarufu wa lugha ya Hausa kama lugha muhimu ya kikanda katika Afrika na umaarufu wake katika vyombo vya habari, ina data kidogo sana au hakuna data iliyoandikwa kwa kazi za kawaida za NLP kama vile uainishaji wa maandishi, utambuzi wa jina na kujibu maswali.

Lugha ya Yorùbá ndiyo lugha ya tatu ya kiasili inayozungumzwa zaidi barani Afrika baada ya Kiswahili na Kihausa, ikiwa na wazungumzaji asilia zaidi ya milioni 35 (Eberhard et al., 2019). Lugha hiyo ni ya asili katika sehemu ya Kusini-Magharibi mwa Nigeria na sehemu ya Kusini mwa Benin, na pia inazungumzwa katika nchi nyingine kama vile Jamhuri ya Togo, Ghana, Cote d'Ivoire, Sierra Leone, Kuba na Brazili. Yorùbá ina lahaja kadhaa lakini lugha ya maandishi imesanifishwa na Kamati ya Pamoja ya Mashauriano ya Elimu ya 1974 (Asahiah et al., 2017), ina herufi 25 bila herufi za Kilatini (c, q, v, x na z) na kwa herufi za ziada (ẹ, gb, ṣ , ọ). Yorùbá ni lugha ya toni na toni zinawakilishwa kama alama za diacritics katika maandishi, kuna toni tatu katika Yorùbá yaani chini ( \), katikati ("-") na juu (/). Toni ya katikati kwa kawaida hupuuzwa katika maandishi. Mara nyingi makala zilizoandikwa mtandaoni, ikiwa ni pamoja na makala ya habari kama vile BBC na VON, hupuuza alama za diacritic. Kutozingatia alama za diacritic hufanya iwe vigumu kutambua au kutamka maneno isipokuwa katika muktadha fulani. Kwa mfano, owó (pesa), ọwọ̀ (ufagio), òwò (biashara), ọ̀wọ̀ (heshima), ọwọ́ (mkono), na ọ̀wọ́ (kundi) vitabadilishwa kuwa owo bila alama za diakriti. Sawa na lugha ya Hausa, kuna data chache sana zilizotiwa kibandiko kwa ajili ya shughuli za NLP.

## 2.2 SETI ZA DATA & UPACHIKAJI

Data za Kihausa zinazotumiwa katika makala hii ni sehemu ya kifurushi cha lugha cha LORELEI. Inajumuisha data ya Tafsiri ya Lugha ya Kiutendaji kwa Mapana (BOLT) iliyokusanywa kutoka tovuti za habari, majukwaa, weblogs, makala za Wikipedia na ujumbe wa Twitter. Tunatumia mgawanyiko wa 10k wa mafunzo na 1k ya matukio ya majaribio. Kwa sababu data ya Hausa haipatikani kwa umma wakati wa kuandika, tunaweza kufanya seti ndogo tu ya majaribio juu yake.

Data ya NER ya Yorùbá iliyotumika katika kazi hii ni korasi yenye ufafanuzi ya makala ya habari za Global Voices iliyotolewa hivi karibuni na Alabi et al. (2020). Seti ya data hii ina sentensi 1,101 (tokeni 26k) zilizogawanywa kuwa sentensi 709 za mafunzo, sentensi 113 za uthibitisho na sentensi 279 za majaribio kulingana na uwiano wa mgawanyiko wa 65%/10%/25%. Huluki zenye majina katika seti ya data ni majina ya watu (PER), mashirika (ORG), mahali (LOC) na tarehe na wakati (DATE). Tokeni zingine zote zimepewa lebo ya "O".

Kwa mafunzo ya NER ya Kiyorùbá, tunatumia upachikaji wa FastText wa Kiyorùbá (Alabi et al., 2020) na BERT ya lugha nyingi ambayo ilifunzwa kwa lugha 104 zikiwemo Kiyorùbá. Badala ya upachikaji wa awali wa FastText wa Bojanowski et al. (2016), tulichagua upachikaji wa FastText uliofunzwa kwenye seti ya data ya vikoa vingi na ya ubora wa juu (Alabi et al., 2020) kwa sababu ilitoa alama bora za ufanano wa maneno.

## 2.3 USIMAMIZI WA MBALI NA DHAIFU

Katika kazi hii, twategemea vyanzo viwili vya usimamizi wa mbali vilivyochaguliwa kwa ajili ya urahisi wa matumizi yake:

Kanuni huruhusu kutumia maarifa ya wataalamu wa kikoa bila juhudi za kibinafsi za kuweka lebo kwa kila mfano. Zinafaa hasa kwa vitu vinavyofuata muundo maalum, kama vile maneno ya wakati katika maandishi (angalia pia Strötgen et al. (2018)). Tunazitumia kwa aina ya huluki ya DATE. Katika Kiyoruba, maneno ya tarehe yanandikwa kwa maneno muhimu ya "ọjọ́" (siku), "oṣù" (mwezi), na "ọdụ́n" (mwaka). Vilevile, maneno ya wakati yanandikwa kwa maneno muhimu kama vile "wákàt" (saa), "ìṣẹ́jú (dakika) na "ìṣẹ́jú-aaya (sekunde). Maneno ya tarehe na wakati yanayohusiana pia yanandikwa kwa maneno muhimu "ḷodụ́n" (katika mwaka), "loṣù" (katika mwezi), "lọsẹ̀" (katika wiki), "lọjọ́" (katika siku). Mfano mmoja wa maneno ya tarehe ni:

"8 Desemba, 2018" kwa Yorùbá inatafsiriwa kuwa "ọjọ́ 8 oṣù Ọpẹ̀, ọdún 2018"

Orodha za Huluki zinaweza kupatikana kutoka vyanzo mbalimbali kama vile vitabu vya kijiografia, kamusi, vitabu vya simu, takwimu za sensa na makundi ya Wikipedia (Ratinov & Roth, 2009). Katika miaka ya hivi karibuni, hifadhidata za maarifa kama vile Freebase na Wikidata zimekuwa chaguo lingine la kupata orodha za vitu kwa njia iliyopangwa. Orodha ya vitu hutengenezwa kwa kuchukua majina yote ya aina hiyo kutoka kwenye chanzo cha maarifa (k.m. majina yote ya watu kutoka Wikidata). Ikiwa neno au tokeni kutoka kwenye maandishi yasiyo na lebo yanalingana na ingizo katika orodha ya huluki, inapewa lebo inayolingana. Wataalamu wanaweza kuongeza kanuni elekezi kwenye uwekaji lebo huu wa kiotomatiki ambao huboresha ulinganishaji (Dembowski et al., 2017). Hizi zinajumuisha k.m. kurekebisha umbo la kisarufi la maneno au kuchuja chanya za uongo zinazojirudia.

Njia nyingine maarufu kwa NER ya rasilimali ndogo ni matumizi ya taarifa kati ya lugha (Rahimi et al., 2019). Njia mbadala za usimamizi wa mbali ni ukusanyaji wa data kwa umati (Rehbein & Ruppenhofer, 2017) na ufafanuzi usio wa kitaalamu (Mayhew & Roth, 2018).

## 2.4 KUJIFUNZA KWA KUTUMIA LEBO ZENYE KELELE

Lebo zinazopatikana kupitia mbinu za usimamizi wa mbali na dhaifu huwa na kiasi kikubwa cha makosa. Katika seti ya data ya Food101N (Lee et al., 2018), takriban 20% ya lebo zilizopatikana kiotomatiki si sahihi, wakati kwa Clothing1M (Xiao et al., 2015), kiwango cha kelele ni zaidi ya 60%. Kujifunza kwa kutumia data hii ya ziada yenye lebo za kelele kunaweza kusababisha utendaji wa chini wa uainishaji ikilinganishwa na kufanya mafunzo tu kwenye seti ndogo ya lebo safi (kulinganisha, kwa mfano, Fang & Cohn (2016)). Mbinu mbalimbali zimependekezwa kudhibiti kelele ya lebo kama vile kuiga mchakato wa msingi wa kelele (Lange et al., 2019) na kuchuja matukio yenye kelele (Yang et al., 2018; Nguyen et al., 2020). Frenay & Verleysen (2014) hutoa utangulizi wa kina katika uwanja huu na Algan & Ulusoy (2019) huchunguza mbinu za hivi karibuni zaidi, kwa kuzingatia uwanja wa maono.

Katika kazi hii, sisi hujaribu mbinu tatu za kushughulikia kelele. Njia ya Bekker & Goldberger (2016) inakadiria chaneli ya kelele kwa kutumia algoriti ya EM. Inachukulia lebo zote kuwa zinaweza kuwa na kelele na haitofautishi kati ya sehemu safi na sehemu yenye kelele ya data. Kinyume chake, mbinu ya Hedderich & Klakow (2018) inatumia uwepo wa seti ndogo ya lebo za kiwango cha dhahabu, kitu ambacho - kulingana na uzoefu wetu - mara nyingi hupatikana hata katika mazingira ya rasilimali ndogo. Kuwa na seti ndogo kama hiyo ya lebo safi ni faida kwa modeli kuu yenyewe pamoja na kwa mbinu ya usimamizi wa kelele.

(a) Utendaji wa Bi-LSTM kwenye Kihausa (PER pekee) (b) Ubora wa Usimamizi wa Mbali (kwenye jaribio) (c) Usimamizi wa Mbali: Ufikiaji wa Wikidata kwa majina ya watu (kwenye mafunzo)

p04-01.png

Mbinu zote mbili zinaiga uhusiano kati ya lebo safi na zenye kelele kwa kutumia matriki ya mkanganyiko. Hii inaruhusu kurekebisha usambazaji wa lebo zenye kelele ili liendane na ule wa lebo safi wakati wa mafunzo. Kwa mpangilio wenye lebo 5, inahitaji tu vigezo 5² = 25 vya ziada kukadiria jambo ambalo linaweza kuwa na manufaa wakati data chache tu za mafunzo zinapatikana. Mbinu ya Veit et al. (2017) (iliyorekebishwa kwa NER na Hedderich & Klakow (2018)) hufunza mtandao wa neva tata zaidi ili kusafisha lebo zenye kelele kabla ya kufunza kwa kutumia lebo hizo. Pia huzingatia vipengele wakati wa kusafisha kelele na kwa hiyo, inaweza kuwa na uwezo wa kuiga michakato changamano zaidi ya kelele. Mbinu zote tatu zinaweza kuongezwa kwa urahisi kwenye usanifu wa kawaida wa mtandao wa neva uliopo kwa ajili ya NER.

## 3 MIFANO NA MAZINGIRA YA MAJARIBIO

Hausa Usimamizi wa mbali kwa Kihausa ulifanywa kwa kutumia orodha za majina ya watu zilizotolewa kutoka kwenye data ya Wikipedia. Kwa kuwa tulikuwa na ufikiaji mdogo wa data, tulijaribu mpangilio rahisi wa uwekaji tagi wa NER wa namna mbili (lebo za PERSON pekee). Kama mfano wa msingi, tulitumia mfano wa Bi-LSTM uliotengenezwa kwa ajili ya tagging ya Part-of-Speech (Plank et al., 2016). Kwa ajili ya usimamizi wa kelele, tunatumia mfano wa Kituo cha Kelele na Bekker & Goldberger (2016).

Yorùbá Kwa Kiyorùbá, orodha za entiti ziliundwa kwa kutoa entiti za watu, maeneo na mashirika kutoka Wikidata kwa Kiingereza na Kiyorùbá. Aidha, orodha ya majina ya watu nchini Nigeria ilipatikana kutoka tovuti ya Yorùbá Name 6 (majina 8,365) na orodha ya watu maarufu wa Hausa, Igbo, Fulani na Yorùbá kwenye Wikipedia (jumla ya majina 9,241). Kama kanuni elekezi ya mkono, urefu wa chini wa jina wa 2 uliwekwa kwa ajili ya uchimbaji wa PER (isipokuwa kwa majina ya Nigeria), LOC na ORG. Majina ya Nigeria yaliwekwa ili kujumuisha majina yenye urefu usiopungua 3. Kwa lebo ya DATE, mzungumzaji asilia wa Kiyorùbá aliandika baadhi ya kanuni za ufafanuzi kwa kutumia "maneno muhimu ya tarehe" 11 ("ọjọ́", "ọsẹ̀", "osụ̀", "ọdụ́n", "wákàt", "ḷodụ́n", "ḷodụ́n-un", "ọdụ́n-un", "lọsẹ̀", "lọjọ́", "aago") kwa kufuata vigezo hivi viwili: (1) Tokeni ni neno muhimu la tarehe au inafuata neno muhimu la tarehe katika mfuatano. (2) Tokeni ni namba. Kwa Yorùbá, tunapima mipangilio minne na kiasi tofauti cha data safi, yaani 1k, 2k, 4k na dataset kamili. Kama data iliyosimamiwa mbali yenye lebo za kelele, seti kamili ya data inatumika. Aidha, maneno 19,559 kutoka makala 18 za Global News Corpus (tofauti na makala katika korasi ya mafunzo) yalifafanuliwa kiotomatiki.

Mfumo wa Bi-LSTM unajumuisha tabaka la Bi-LSTM linalofuatiwa na tabaka la mstari ili kutoa vipengele vya ingizo. Safu ya Bi-LSTM ina hali iliyofichika ya vipimo 300 kwa kila mwelekeo. Kwa uainishaji wa mwisho, tabaka la ziada la mstari linaongezwa ili kutoa usambazaji wa madarasa yaliyotabiriwa. Kwa kushughulikia kelele, tunafanya majaribio kwa kutumia modeli ya Confusion Matrix ya Hedderich & Klakow (2018) na modeli ya Cleaning ya Veit et al. (2017). Tunarudia majaribio yote ya Bi-LSTM mara 20 na kutoa wastani wa alama ya F1 (kufuata njia ya Tjong Kim Sang & De Meulder (2003)) na makosa ya kawaida.

Mfano wa BERT unapatikana kwa uboreshaji modeli wa upachikaji wa BERT uliofunzwa awali kwenye data ya NER pamoja na kiainishi cha ziada cha CRF kisichofunzwa. Tulirekebisha kwa makini vigezo vyote vya BERT ikiwemo hicho cha CRF kutoka mwanzo hadi mwisho. Hili limeonyeshwa kutoa utendaji bora zaidi kuliko kutumia vipengele vya maneno vilivyotolewa kutoka BERT kufunza kiainishi (Devlin et al., 2019). Matokeo ya tathmini hupatikana kama wastani wa marudio 5, tunaripoti alama ya F1 na kosa sanifu katika sehemu ya matokeo.

p05-01.png

Picha 1: Matokeo ya F1 na makosa ya kawaida kwa Yorùbá.

## 4 MATOKEO

Matokeo kwa ajili ya Hausa yametolewa katika Jedwali 1a. Mafunzo kwa mchanganyiko wa data safi 50% na data iliyosimamiwa kwa mbali 50% hufanya kazi chini ya pointi 15 za alama ya F1 ikilinganishwa na kutumia data safi yote ya 100%, jambo ambalo linatarajiwa kutokana na ubora mdogo wa lebo zilizosimamiwa kwa mbali. Kutumia Kituo cha kelele hufunga nusu ya pengo hili. Kutokana na upatikanaji mdogo wa seti ya data, hatukuweza kufanya uchunguzi zaidi kwa bahati mbaya, lakini tayari inaonyesha faida zinazowezekana kupitia usimamizi wa kelele.

Tathmini ya usimamizi wa mbali kwa ajili ya Yorùbá imetolewa katika Jedwali 1b. Ubora wa lebo zilizofafanuliwa kiotomatiki unatofautiana kati ya madarasa. Maeneo hufanya vizuri kuliko majina ya watu na mashirika, labda kutokana na maeneo kuwa na tofauti ndogo na kujumuishwa vizuri katika Wikidata. Kwa sheria rahisi za tarehe, tunapata tayari alama ya F1 ya 48%. Hii inaonyesha umuhimu wa kutumia maarifa ya wazungumzaji asilia katika ufafanuzi wa otomatiki. Kwa ujumla, ufafanuzi mzuri unaweza kupatikana kwa usimamizi wa mbali na hata unashinda baadhi ya mifano halisi ya ujifunzaji wa mashine katika mazingira ya rasilimali ndogo. Jedwali 1c linalinganisha matumizi ya Wikidata pekee kama chanzo cha data dhidi ya kuongeza orodha za ziada za majina ya watu zilizopatikana kwa mikono. Wakati kuongeza orodha ya majina ya Yorùbá huboresha kumbukumbu kidogo, ujumuishaji wa majina ya Nigeria husaidia kuongeza kumbukumbu kwa pointi 13.

Matokeo ya majaribio kwa Yorùbá yamepewa katika Picha 1. Mipangilio inatofautiana na majaribio na Hausa kwa kuwa kuna seti ndogo safi ya mafunzo na data ya ziada, iliyosimamiwa kwa mbali. Kwa muundo wa Bi-LSTM, kuongeza lebo zinazosimamiwa kwa mbali daima husaidia. Katika mipangilio ya rasilimali ndogo yenye data yenye lebo 1k na 2k, huongeza utendaji zaidi ya mara mbili. Kushughulikia kelele katika usimamizi wa mbali kunaweza kusababisha uboreshaji mdogo. Mbinu ya kusafisha kelele inakumbwa na ugumu kiasi huku usanifu wa matrix ya mchanganyiko ukitoa matokeo bora katika hali nyingi. Kufunza kwenye data 5k iliyo na lebo pamoja na data iliyo na usimamizi wa mbali na ushughulikiaji wa kelele, mtu anaweza kupata utendaji unaokaribia kutumia tokeni zote 17k zilizo na lebo za mikono.

Mfano wa Bi-LSTM una vigezo milioni 1.50 (vigezo milioni 1.53 kwa ajili ya mfano wa kusafisha), huku BERT ikiwa na vigezo milioni 110. Kuna uwiano wa kutoa-na-kuchukua kati ya ukubwa wa mfano na utendaji. Mfano wa BERT ni mkubwa mara 70 na hupata matokeo bora mara kwa mara kutokana na upachikaji wake changamano zaidi, wa kimuktadha uliofunzwa awali kwenye data zaidi. Hata hivyo, alama ya F1 pia hupungua karibu nusu kwa mfano wa BERT katika mazingira ya 1k ikilinganishwa na seti kamili ya data. Kwa data iliyo na alama 1k na 2k, usimamizi wa mbali husaidia kuboresha utendaji wa mfano. Hata hivyo, punde tu mfano uliofunzwa kwenye data safi pekee unapofikia alama ya juu ya F1 kuliko mbinu ya usimamizi wa mbali, mfano uliofunzwa kwenye data safi na yenye usimamizi wa mbali huharibika. Hili ladokeza kwamba mfano wa BERT huzoea kelele kupita kiasi katika usimamizi wa mbali.

## 5 HITIMISHO

Katika utafiti huu, tulichambua mbinu za usimamizi wa mbali na usimamizi wa kelele za lebo kwa NER katika lugha ya Hausa na Yorùbá, lugha mbili kutoka nchi zinazoendelea. Tulionyesha kuwa zinaweza kutumika kwa mafanikio katika hali halisi ya rasilimali ndogo ili kuzidisha mara mbili utendaji wa kiainishi. Ikiwa ukubwa wa mfano si kikwazo, mfano wa BERT wenye utata zaidi hufanya vizuri zaidi kuliko muundo mdogo wa Bi-LSTM. Hata hivyo, bado kuna pengo kubwa kati ya modeli bora zaidi kwenye Kiyorùbá yenye alama ya F1 ya 66 na kilele cha utendaji katika Kiingereza karibu 90.

Tunaona hatua kadhaa za kufuatilia zinazovutia kwa tathmini hizi. Katika siku zijazo, tunataka kutathmini ikiwa mbinu za kushughulikia kelele zinaweza pia kuruhusu muundo tata zaidi wa BERT kunufaika na usimamizi wa mbali. Kuhusu ugumu wa muundo, ingekuwa ya kuvutia kujaribu na miundo midogo zaidi kama DistilBERT (Sanh et al., 2019) inayofikia utendaji sawa kwa ukubwa mdogo wa muundo katika mipangilio ya rasilimali nyingi. Kwa ujumla, tunataka kuchunguza kwa kina zaidi usawa kati ya ugumu wa muundo na uwezo wa kufunzwa katika hali za rasilimali chache.

## SHUKRANI

Majaribio ya lugha ya Hausa yaliwezekana kutokana na ushirikiano na Florian Metze na CMU kama sehemu ya mradi wa LORELEI. Imefadhiliwa na Deutsche Forschungsgemeinschaft (DFG, German Research Foundation) kitambulisho cha mradi 232722074 SFB 1102, miradi ya Horizon 2020 inayofadhiliwa na EU ya ROXANNE chini ya makubaliano ya ruzuku Na. 833635 na COMPRISE (http://www.compriseh2020.eu/) chini ya makubaliano ya ruzuku Na. 3081705.

## Maelezo

∗ Mchango sawa.

1 https://www.von.gov.ng/hausa/

2 https://www.von.gov.ng/yoruba/, and https://www.bbc.com/yoruba

3 https://www.darpa.mil/program/low-resource-languages-for-emergent-incidents

4 https://yo.globalvoices.org/

5 https://github.com/google-research/bert/blob/master/multilingual.md

6 http://www.yorubaname.com/

## MAREJEO

Alan Akbik, Duncan Blythe, and Roland Vollgraf. Contextual string embeddings for sequence labeling. In Proceedings of the 27th International Conference on Computational Linguistics, pp. 1638–1649, Santa Fe, New Mexico, USA, August 2018. Association for Computational Linguistics. URL https://www.aclweb.org/anthology/C18-1139.

Jesujoba O Alabi, Kwabena Amponsah-Kaakyire, David I Adelani, and Cristina España-Bonet. Massive vs. curated word embeddings for low-resourced languages. the case of Yor\ub\'a and Twi. In LREC, 2020.

Görkem Algan and Ilkay Ulusoy. Image classification with deep learning in the presence of noisy labels: A survey. CoRR, abs/1912.05170, 2019.

F. O. Asahiah, O. A. Odejobi, and E. R. Adagunodo. Restoring tone-marks in standard yoruba electronic text: Improved model. Computer Science, 18(3):301–315, 2017.

Alexei Baevski, Sergey Edunov, Yinhan Liu, Luke Zettlemoyer, and Michael Auli. Cloze-driven pretraining of self-attention networks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, Hong Kong, China, November 3-7, 2019, pp. 5359–5368, 2019. doi: 10.18653/v1/D19-1539. URL https://doi.org/10.18653/v1/D19-1539.

Alan Joseph Bekker and Jacob Goldberger. Training deep neural-networks based on unreliable labels. In 2016 IEEE International Conference on Acoustics, Speech and Signal Processing, ICASSP 2016, Shanghai, China, March 20-25, 2016, pp. 2682–2686, 2016. doi: 10.1109/ICASSP.2016.7472164. URL https://doi.org/10.1109/ICASSP.2016.7472164.

Piotr Bojanowski, Edouard Grave, Armand Joulin, and Tomas Mikolov. Enriching word vectors with subword information. arXiv preprint arXiv:1607.04606, 2016.

Yixin Cao, Zikun Hu, Tat-Seng Chua, Zhiyuan Liu, and Heng Ji. Low-resource name tagging learned with weakly labeled data. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, Hong Kong, China, November 3-7, 2019, pp. 261–270, 2019. doi: 10.18653/v1/D19-1025. URL https://doi.org/10.18653/v1/D19-1025.

Chenhua Chen, Yue Zhang, and Yuze Gao. Learning how to self-learn: Enhancing self-training using neural reinforcement learning. In 2018 International Conference on Asian Language Processing, IALP 2018, Bandung, Indonesia, November 15-17, 2018, pp. 25–30, 2018. doi: 10.1109/IALP. 2018.8629107. URL https://doi.org/10.1109/IALP.2018.8629107.

Caitlin Christianson, Jason Duncan, and Boyan A. Onyshkevych. Overview of the DARPA LORELEI program. Machine Translation, 32(1-2):3–9, 2018. doi: 10.1007/s10590-017-9212-4. URL https://doi.org/10.1007/s10590-017-9212-4.

Julia Dembowski, Michael Wiegand, and Dietrich Klakow. Language independent named entity recognition using distant supervision. In Proceedings of Language and Technology Conference, 2017.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. BERT: pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2019, Minneapolis, MN, USA, June 2-7, 2019, Volume 1 (Long and Short Papers), pp. 4171–4186, 2019. doi: 10.18653/v1/n19-1423. URL https://doi.org/10.18653/v1/n19-1423.

David M. Eberhard, Gary F. Simons, and Charles D. Fennig (eds.). Ethnologue: Languages of the world. twenty-second edition., 2019. URL http://www.ethnologue.com.

Meng Fang and Trevor Cohn. Learning when to trust distant supervision: An application to low-resource pos tagging using cross-lingual projection. In Proceedings of the 20th SIGNLL Conference on Computational Natural Language Learning, 2016. doi: 10.18653/v1/K16-1018.

B. Frenay and M. Verleysen. Classification in the presence of label noise: A survey. IEEE Transactions on Neural Networks and Learning Systems, 25(5):845–869, 2014. doi: 10.1109/TNNLS. 2013.2292894.

Michael A. Hedderich and Dietrich Klakow. Training a neural network in a low-resource setting on automatically annotated noisy data. In Proceedings of the Workshop on Deep Learning Approaches for Low-Resource NLP. Association for Computational Linguistics, July 2018.

Lukas Lange, Michael A. Hedderich, and Dietrich Klakow. Feature-dependent confusion matrices for low-resource ner labeling with noisy labels. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pp. 3545–3550. Association for Computational Linguistics, 2019. doi: 10.18653/v1/D19-1362.

Kuang-Huei Lee, Xiaodong He, Lei Zhang, and Linjun Yang. Cleannet: Transfer learning for scalable image classifier training with label noise. In 2018 IEEE Conference on Computer Vision and Pattern Recognition, CVPR 2018, Salt Lake City, UT, USA, June 18-22, 2018, pp. 5447–5456, 2018. doi: 10.1109/CVPR.2018.00571.

Wen Li, Limin Wang, Wei Li, Eirikur Agustsson, and Luc Van Gool. Webvision database: Visual learning and understanding from web data. CoRR, abs/1708.02862, 2017.

Dhruv Mahajan, Ross Girshick, Vignesh Ramanathan, Kaiming He, Manohar Paluri, Yixuan Li, Ashwin Bharambe, and Laurens van der Maaten. Exploring the limits of weakly supervised pretraining. In Vittorio Ferrari, Martial Hebert, Cristian Sminchisescu, and Yair Weiss (eds.), Computer Vision – ECCV 2018, pp. 185–201. Springer International Publishing, 2018.

Stephen Mayhew and Dan Roth. Talen: Tool for annotation of low-resource entities. In Proceedings of ACL 2018: System Demonstrations, 2018. URL http://aclweb.org/anthology/P18-4014.

Stephen Mayhew, Snigdha Chaturvedi, Chen-Tse Tsai, and Dan Roth. Named entity recognition with partially annotated training data. In Proceedings of the 23rd Conference on Computational Natural Language Learning (CoNLL), pp. 645–655, Hong Kong, China, November 2019. Association for Computational Linguistics. doi: 10.18653/v1/K19-1060. URL https://www.aclweb.org/anthology/K19-1060.

Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean. Efficient estimation of word representations in vector space. In 1st International Conference on Learning Representations, ICLR 2013, Scottsdale, Arizona, USA, May 2-4, 2013, Workshop Track Proceedings, 2013. URL http://arxiv.org/abs/1301.3781.

T. Nguyen, C. K. Mummadi, T. P. N. Ngo, T. H. P. Nguyen, L. Beggel, and T. Brox. Self: learning to filter noisy labels with self-ensembling. In International Conference on Learning Representations (ICLR), 2020.

Xiaoman Pan, Boliang Zhang, Jonathan May, Joel Nothman, Kevin Knight, and Heng Ji. Cross-lingual name tagging and linking for 282 languages. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 1946–1958, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1178. URL https://www.aclweb.org/anthology/P17-1178.

Debjit Paul, Mittul Singh, Michael A. Hedderich, and Dietrich Klakow. Handling noisy labels for robustly learning from self-training data for low-resource sequence labeling. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Student Research Workshop, pp. 29–34, Minneapolis, Minnesota, June 2019. Association for Computational Linguistics. doi: 10.18653/v1/N19-3005.

Jeffrey Pennington, Richard Socher, and Christopher D. Manning. Glove: Global vectors for word representation. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing, EMNLP 2014, October 25-29, 2014, Doha, Qatar, A meeting of SIGDAT, a Special Interest Group of the ACL, pp. 1532–1543, 2014. doi: 10.3115/v1/d14-1162. URL https://doi.org/10.3115/v1/d14-1162.

Matthew E. Peters, Mark Neumann, Mohit Iyyer, Matt Gardner, Christopher Clark, Kenton Lee, and Luke Zettlemoyer. Deep contextualized word representations. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, NAACL-HLT 2018, New Orleans, Louisiana, USA, June 1-6, 2018, Volume 1 (Long Papers), pp. 2227–2237, 2018. doi: 10.18653/v1/n18-1202. URL https://doi.org/10.18653/v1/n18-1202.

Barbara Plank, Anders Søgaard, and Yoav Goldberg. Multilingual part-of-speech tagging with bidirectional long short-term memory models and auxiliary loss. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pp. 412–418, Berlin, Germany, August 2016. Association for Computational Linguistics. doi: 10.18653/v1/P16-2067. URL https://www.aclweb.org/anthology/P16-2067.

Alec Radford, Jeff Wu, Rewon Child, David Luan, Dario Amodei, and Ilya Sutskever. Language models are unsupervised multitask learners. 2019.

Afshin Rahimi, Yuan Li, and Trevor Cohn. Massively multilingual transfer for NER. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pp. 151–164, Florence, Italy, July 2019. Association for Computational Linguistics. doi: 10.18653/v1/P19-1015. URL https://www.aclweb.org/anthology/P19-1015.

Lev Ratinov and Dan Roth. Design challenges and misconceptions in named entity recognition. In Proceedings of the SIGNLL Conference on Computational Natural Language Learning (CoNLL 2009), 2009.

Alexander Ratner, Stephen H. Bach, Henry Ehrenberg, Jason Fries, Sen Wu, and Christopher Ré. Snorkel: rapid training data creation with weak supervision. The VLDB Journal, Jul 2019. ISSN 0949-877X. doi: 10.1007/s00778-019-00552-1. URL https://doi.org/10.1007/s00778-019-00552-1.

Alexander J Ratner, Christopher M De Sa, Sen Wu, Daniel Selsam, and Christopher Ré. Data programming: Creating large training sets, quickly. In D. D. Lee, M. Sugiyama, U. V. Luxburg, I. Guyon, and R. Garnett (eds.), Advances in Neural Information Processing Systems 29, pp. 3567–3575. Curran Associates, Inc., 2016.

Ines Rehbein and Josef Ruppenhofer. Detecting annotation noise in automatically labelled data. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pp. 1160–1170, Vancouver, Canada, July 2017. Association for Computational Linguistics. doi: 10.18653/v1/P17-1107. URL https://www.aclweb.org/anthology/P17-1107.

Victor Sanh, Lysandre Debut, Julien Chaumond, and Thomas Wolf. Distilbert, a distilled version of BERT: smaller, faster, cheaper and lighter. CoRR, abs/1910.01108, 2019. URL http://arxiv.org/abs/1910.01108.

Jannik Strötgen, Michael Gertz, Graeme Hirst, and Ruihong Huang. Domain-sensitive temporal tagging. Computational Linguistics, 44(2), 2018.

Erik F. Tjong Kim Sang and Fien De Meulder. Introduction to the CoNLL-2003 shared task: Language-independent named entity recognition. In Proceedings of the Seventh Conference on Natural Language Learning at HLT-NAACL 2003, pp. 142–147, 2003.

Andreas Veit, Neil Alldrin, Gal Chechik, Ivan Krasin, Abhinav Gupta, and Serge J. Belongie. Learning from noisy large-scale datasets with minimal supervision. In Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition (CVPR), 2017. doi: 10.1109/CVPR.2015. 7298885.

Hao Wang, Bing Liu, Chaozhuo Li, Yan Yang, and Tianrui Li. Learning with noisy labels for sentence-level sentiment classification. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing, EMNLP-IJCNLP 2019, pp. 6285–6291, 2019. doi: 10.18653/v1/ D19-1655.

Tong Xiao, Tian Xia, Yi Yang, Chang Huang, and Xiaogang Wang. Learning from massive noisy labeled data for image classification. In Proceedings of the IEEE conference on computer vision and pattern recognition, pp. 2691–2699, 2015. doi: 10.1109/CVPR.2015.7298885.

Yaosheng Yang, Wenliang Chen, Zhenghua Li, Zhengqiu He, and Min Zhang. Distantly supervised ner with partial annotation learning and reinforcement learning. In Proceedings of COLING 2018, 2018. URL https://www.aclweb.org/anthology/C18-1183.

Boliang Zhang, Ying Lin, Xiaoman Pan, Di Lu, Jonathan May, Kevin Knight, and Heng Ji. Elisa-edl: A cross-lingual entity extraction, linking and localization system. In Proceedings of NAACL-HLT 2018: Demonstrations, 2018. doi: 10.18653/v1/N18-5009. URL http://aclweb.org/anthology/N18-5009.
