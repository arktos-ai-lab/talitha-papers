> Machine translation (sw) of "Investigating an approach for low resource language dataset creation, curation and classification: Setswana and Sepedi" by Vukosi Marivate, Tshephisho Sefara, Vongani Chabalala, Keamogetswe Makhaya, Tumisho Mokgonyane, Rethabile Mokoena, Abiodun Modupe, https://arxiv.org/abs/2003.04986, licensed Creative Commons Attribution-ShareAlike 4.0 International (https://creativecommons.org/licenses/by-sa/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kuchunguza njia ya uundaji, usimamizi na uainishaji wa seti ya data ya lugha yenye rasilimali chache: Setswana na Sepedi

Vukosi Marivate, Tshephisho Sefara, Vongani Chabalala, Keamogetswe Makhaya, Tumisho Mokgonyane, Rethabile Mokoena, Abiodun Modupe

**Taasisi**  
Vukosi Marivate1,2, Tshephisho Sefara2, Vongani Chabalala3, Keamogetswe Makhaya4,  
Tumisho Mokgonyane5, Rethabile Mokoena6, Abiodun Modupe7,1  
University of Pretoria1, CSIR2, University of Zululand3, University of Cape Town4,  
University of Limpopo5, North-West University6, University of the Witwatersrand7  
, 

## Muhtasari

Maendeleo ya hivi karibuni katika usindikaji wa lugha asilia yamekuwa baraka kwa lugha zilizowakilishwa vizuri katika suala la kupatikana kwa data na rasilimali za utafiti. Mojawapo ya changamoto kwa lugha zenye rasilimali chache ni mwongozo wa wazi kuhusu ukusanyaji, usimamizi na maandalizi ya seti za data kwa matumizi tofauti. Katika kazi hii, tunachukua jukumu la uundaji wa seti mbili za data ambazo zinalenga kwenye vichwa vya habari (yaani maandishi mafupi) kwa Setswana na Sepedi na uundaji wa kazi ya uainishaji wa mada za habari. Tunarekodi kazi yetu na pia tunatoa msingi wa uainishaji. Tunachunguza njia ya kuongeza data, inayofaa zaidi kwa lugha zenye rasilimali chini, ili kuboresha utendaji wa viainishaji.

## 1. Utangulizi

Tatizo la msingi zaidi lenye lugha za rasilimali ndogo ni la upungufu wa rasilimali za lugha. Katika utafiti huu, tunatangaza uchunguzi wa lugha ya rasilimali ndogo ambayo inatoa muundo wa kiotomatiki na ubinafsishaji wa uwezo mpya kutoka kwa ule uliopo. Ingawa kuna lugha zaidi ya elfu sita zisemwazo duniani pote, uwazi wa mali kwa kila lugha hauna usawaziko sana (Nettle, 1998). Kwa mfano, ikiwa tutazingatia rasilimali za lugha zenye ufafanuzi katika eneo la umma, hadi Novemba 2019, korasi ya AG ilitoa takriban makala 496,835 za habari kwa lugha za Kiingereza pekee kutoka zaidi ya vyanzo 200, Seti ya Data ya Habari za Reuters (Lewis, 1997) inajumuisha takriban maandishi 10,788 yenye ufafanuzi kutoka kwenye mtandao wa habari za kifedha wa Reuters. The New York Times Annotated Corpus (Sandhaus, 2008) ina zaidi ya makala milioni 1.8, na hakuna tokeni zenye ufafanuzi za kawaida katika lugha yenye rasilimali chache. Google Translate inasaidia lugha 100 tu (Johnson et al., 2017). Idadi kubwa ya vipande vya maarifa hulenga idadi ndogo ya lugha na kuzipuuza asilimia 17 za lugha za ulimwengu zinazotambuliwa kama lugha zenye rasilimali chache (Strassel na Tracey, 2016), jambo ambalo hufanya iwe vigumu kuendeleza mbinu mbalimbali za Usindikaji wa Lugha asilia (NLP). Katika Afrika Kusini tovuti kadhaa za habari (za faragha na za umma) huchapishwa katika Kiingereza, hata ingawa kuna lugha 11 rasmi (kutia ndani Kiingereza). Tunaorodhesha magazeti ya juu kwa kuchapishwa kwa mujibu wa robo ya kwanza ya 2019 (Bureau of Circulations, 2019) katika Jedwali 1. Hatuna mkusanyiko maalum wa anuwai ya lugha na sehemu kubwa ya data iliyotangazwa kama ilivyokuwa iko kwa Kiingereza, Afrikaans na isiZulu. Katika kazi hii, lengo letu ni kutoa muundo wa jumla unaotuwezesha kuunda rasilimali ya lugha iliyo na maelezo kwa ajili ya vichwa vya habari vya Setswana na Sepedi. Tunatumia vyanzo vya data za kichwa cha habari kutoka kwa Kampuni ya Kutangaza ya Afrika Kusini (SABC), mitandao yao ya kijamii na habari chache za sauti. Kwa bahati mbaya, hatuna upatikanaji wowote wa moja kwa moja wa ripoti za habari, kwa hivyo tunatarajia utafiti huu utakuza ushirikiano kati ya mtangazaji wa kitaifa na watafiti wa NLP.

Jedwali 1: Gazeti kubwa zaidi nchini Afrika Kusini na lugha zao

p01-01.png

Kazi iliyobaki imepangwa kama ifuatavyo. Sehemu ya 2. inazungumzia kazi iliyotangulia ambayo imetumika katika ujenzi wa korasi za ndani nchini Afrika Kusini na jinsi zilivyotumika. Sehemu ya 3. inataja mbinu iliyopendekezwa ya kujenga korasi za habari za ndani na kuweka alama za korasi hizo kwa makundi. Kutoka hapa, tunazingatia njia za kukusanya data kwa ajili ya ubadilishaji kuwa vekta na kujenga upachikaji wa maneno (ikihitaji korasi iliyopanuliwa). Pia tunatoa na kutengeneza upachikaji wa maneno uliofunzwa awali kwa lugha 2 za kienyeji kama sehemu ya kazi hii (Marivate na Sefara, 2020a). Sehemu ya 4. kuchunguza ujenzi wa mifano ya uainishaji wa habari kwa lugha ya Setswana na Sepedi na kuboresha mifano hiyo kwa kutumia mbinu ya kuongeza hatua 2 iliyotokana na kazi ya mifano ya lugha ya ngazi (Yu et al., 2019). Hatimaye, Sehemu ya 5. inahitimisha na kupendekeza njia ya mbele kwa ajili ya kazi hii.

## 2. Kazi za Awali

Kuunda rasilimali za lugha zenye ukubwa wa kutosha kwa lugha zenye rasilimali chache ni muhimu katika kuboresha data inayopatikana kwa ajili ya utafiti (Zoph et al., 2016) na uhifadhi wa utamaduni. Ikiwa tutalenga umakini wetu barani Afrika, tunaona kuwa kuna seti chache za data zilizochorwa ambazo zinapatikana kwa wazi kwa ajili ya kazi kama vile uainishaji. Katika Afrika Kusini, Kituo cha Afrika Kusini cha Rasilimali za Lugha za Kidigitali (SADILAR) kimefanya kazi ya kuratibu seti za data za lugha za Afrika Kusini. Bado kuna mapengo kama vile kufikia korasi kubwa na data kutoka vyanzo kama vile watangazaji na mashirika ya habari kwani wana katalogi kubwa ambazo bado hazijafika katika uwanja wa umma. Katika kazi hii, tunafanya kazi ili kujaza pengo kama hilo kwa kukusanya, kufafanua na kufunza mifano ya uainishaji kwa kichwa cha habari katika Setswana na Sepedi. Kwa kuwa data ambayo tunapata kwa umma bado ni ndogo, pia tunapaswa kukabiliana na changamoto za ujifunzaji wa mashine kwenye data ndogo.

Mifumo ya kujifunza kwa mashine hufanya kazi vibaya katika uwepo wa seti ndogo za mafunzo kutokana na kuzidi kufaa. Ili kuepuka tatizo hilo, ongezeko la data laweza kutumiwa. Mbinu hii inajulikana vizuri katika uwanja wa usindikaji wa picha (Cubuk et al., 2019). Uongezaji wa data unarejelea uongezaji wa seti ya mafunzo kwa mfano wa mafunzo wa kisanisi, uliotengenezwa. Ufundi huu hautumiwi mara nyingi katika NLP lakini uchunguzi kadhaa ulitumia uongezaji wa data.

Silfverberg et al. (2017) hutumia ujalizaji data ili kukabiliana na kufaa kupita kiasi ambapo kisimbaji-kisimbuaji cha mtandao wa neva wa kurudia (RNN) kinatekelezwa kwa namna maalum iliyoelekezwa kwa mazingira ya rasilimali ndogo. Wandishi wanatumia ujalizaji data kwa kutafuta maneno yanayoshiriki shina la neno, kwa mfano fizzle na fizzling vinashiriki fizzl. Kisha waandishi wanabadilisha mzizi na mnyororo mwingine.

Zhang et al. (2015) hutumia upanuzi wa data kwa kutumia maneno yanayofanana kama maneno mbadala kwa maneno ya awali. Hata hivyo, Kobayashi (2018) anaeleza kwamba maana-sawa ni chache sana na kuongeza maana-sawa haiwezi kuzalisha mifano mingi tofauti kutoka kwa maandishi ya awali. Kwa hiyo, Kobayashi (2018) anapendekeza uongezaji wa data ya muktadha kwa kubadilisha maneno yanayotabiriwa na modeli ya lugha ikizingatiwa muktadha unaozunguka maneno asilia yanayotakiwa kuongezwa.

Kama Wei na Zou (2019) inasema kwamba mbinu hizi ni halali, mara nyingi hazitumiwi katika mazoezi kwa sababu zina gharama kubwa ya utekelezaji ikilinganishwa na faida ya utendaji. Wao hupendekeza uongezeji wa data ulio rahisi kuwa njia za kuongeza utendaji katika kazi za kuainisha maandishi. Mbinu hizi zinajumuisha kubadilisha sinonimu, kuweka kwa nasibu, kubadilishana kwa nasibu, na kufuta neno kwa nasibu. Waandishi waliona utendaji mzuri wanapotumia kisehemu cha seti ya data (%):1, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90,100, kadiri ukubwa wa data unavyoongezeka, usahihi pia huongezeka kwa data iliyoongezwa na data asilia. Data asilia ilipata usahihi wa juu wa 88.3% kwa ukubwa wa data wa 100% wakati data iliyoboreshwa ilipata usahihi wa 88.6% kwa ukubwa wa data wa 50%.

Katika kazi hii, tunachunguza maendeleo ya mbinu ya kuongeza maandishi ya hatua 2 ili kuboresha mifano ya uainishaji kwa Setswana na Sepedi. Ili kufanya hivyo, tulihitaji kwanza kutambua chanzo kinachofaa cha habari. Kusanya data hizo, kisha weka habari hizo katika vikundi vya habari. Baada ya data kukusanywa na kufafanuliwa, tulifanya kazi kuunda mifano ya uainishaji kutoka kwa data kama ilivyo na kisha kutumia mbinu ya kuongeza upachikaji wa maneno na upachikaji wa hati.

## 3. Kuunda mifano ya uainishaji wa habari kwa Setswana na Sepedi

Hapa tunajadili jinsi data ilivyokusanywa pamoja na njia tunayotumia kujenga mifano ya uainishaji.

## 3.1. Ukusanyaji, Usafishaji na Ufafanuzi wa Data

Kabla ya kufunza mifumo ya uainishaji, kwanza tunapaswa kukusanya data kwa mchakato 2 tofauti. Kwanza, tunawasilisha seti yetu ya data ya habari iliyokusanywa pamoja na ufafanuzi wake. Kisha tunajadili jinsi tulivyokusanya seti za data kubwa zaidi kwa ajili ya ubadilishaji bora kuwa vekta.

## 3.1.1. Ukusanyaji wa data ya habari na ufafanuzi

Data ya habari tuliyokusanya ni kutoka kwa kurasa za Facebook za SABC. SABC ni mtangazaji wa umma wa Afrika Kusini. Hasa, data ilikusanywa kutoka kwa Thobela FM (Kituo cha redio cha SABC cha Sepedi) na Motsweding FM (Kituo cha redio cha SABC cha Setswana). Tulichuja mada za habari zinazochapishwa kama machapisho kwenye kurasa zote mbili za Facebook. Hatudai hakimiliki yoyote kwa maudhui lakini tumetumia data kwa madhumuni ya utafiti. Tunafupisha seti za data katika Jedwali 2. Tunaonyesha kwa taswira usambazaji wa tokeni katika Sepedi na Setswana katika Picha 1 na 2 mtawalia.

Jedwali 2: Seti za Data za Habari

p02-01.png

p02-02.png

Picha 1: Wingu la maneno la Setswana

Kama inavyoonekana, seti za data ni ndogo kwa kiasi na hivyo, tunapaswa kutazama njia nyingine za kujenga vigeuzi vya vekta ambavyo vinaweza kujumlisha vyema zaidi kwa sababu utofauti wa tokeni za maneno utakuwa wa chini sana.

Tulifafanua seti za data kwa kuainisha vichwa vya habari katika: Sheria, Habari za Jumla, Michezo, Nyingine, Siasa, Habari za Trafiki, Shughuli za Jamii, Uhalifu, Biashara na Mambo ya Nje. Ufafanuzi ulifanywa baada ya kusoma vichwa vya habari na kutengeneza makundi yanayofaa seti zote mbili za data. Tunawasilisha usambazaji wa lebo katika data zote mbili za Setswana na Sepedi katika Picha 3 na 4 mtawalia. Kwa kazi hii, tunachunguza tu uainishaji wa lebo moja kwa kila makala. Inabaki kuwa kazi ya siku zijazo kuchunguza hali ya lebo nyingi. Kwa hivyo, kuna uwezekano wa kuwepo kwa kelele fulani katika lebo. Mifano kutoka korasi ya habari yenye ufafanuzi ya Sepedi inaonyeshwa hapa chini:

p03-01.png

Kielelezo 2: Wingu la maneno la Sepedi

Tsela ya N1 ka Borwa kgauswi le Mantsole Weighbridge ka mo Limpopo ebe e tswaletswe lebakanyana ka morago ga kotsi yeo e hlagilego. Traffic

Tona ya toka Michael Masutha,ore bahlankedi ba kgoro ya ditirelo tsa tshokollo ya bagolegwa bao ba tateditswego dithieeletsong tsa khomisene ya go nyakisisa mabarebare a go gogwa ga mmuso ka nko,ba swanetse go hlalosa gore ke ka lebaka la eng ba sa swanelwa go fegwa mesomong Legal

p03-02.png

Picha 3: Usambazaji wa makundi ya kichwa cha habari za Setswana

Seti kamili ya data inapatikana mtandaoni (Marivate na Sefara, 2020b) kwa matumizi ya utafiti zaidi na maboresho ya ufafanuzi. Kama ilivyojadiliwa hapo awali, tulitumia korasi kubwa zaidi ili kuunda vigeuzi vya vekta vya lugha kwa ajili ya kazi za NLP za hatua zinazofuata. Tutajadili hili ifuatayo.

p03-03.png

Picha 4: Usambazaji wa kategoria ya kichwa cha habari la Sepedi

## 3.1.2. Vigeuzi vya vekta

Kabla ya kuingia kwenye seti ya data yenye ufafanuzi, tulihitaji kuunda vigeuzi vya vekta vilivyofunzwa awali ili tuweze kujenga viainishaji zaidi vinavyojumlisha vyema zaidi baadaye. Kwa sababu hii tulikusanya korasi tofauti kwa kila lugha kwa njia ambayo tunaweza kuunda vigeuzi vya vekta vya Mfuko wa Maneno, TFIDF, Word2Vec (Mikolov et al., 2013) na FastText (Bojanowski et al., 2017) (Jedwali 3). Pia tunafanya vigeuzi hivi vya vekta vipatikane kwa watafiti wengine kuvitumia.

Jedwali 3: Ukubwa wa korasi za vigeuzi vya vekta katika idadi ya mistari (idadi ya tokeni)

p03-04.png

## 3.2. Mifano ya Uainishaji wa Habari

Tunachunguza matumizi ya algoriti chache za uainishaji ili kufunza mifumo ya uainishaji wa habari. Hasa tunafunza

Regresi ya Logistiki,

Uainishaji wa Vekta za Usaidizi,

XGBoost, na

Mtandao wa neva wa MLP.

Ili kukabiliana na changamoto ya kuwa na kiasi kidogo cha data juu ya maandishi mafupi, tunatumia mbinu za ujalizaji data, hasa uongezaji unaotegemea upachikaji wa maneno (Wang na Yang, 2015), mbinu ambayo imeonyeshwa kufanya kazi vizuri kwenye maandishi mafupi (Marivate na Sefara, 2019). Tunatumia mbinu hii kwa sababu hatuwezi kutumia mbinu zingine za kuongeza data kama vile zile zinazotegemea visawe (zinahitaji Synsets za WordNet zilizoendelezwa (Kobayashi, 2018)), modeli za lugha (zinahitaji korasi kubwa zaidi kwa mafunzo) na tafsiri ya kurudisha (haipatikani kwa urahisi kwa lugha za Afrika Kusini). Tunatengeneza na kuwasilisha matumizi ya upachikaji wa maneno na hati (kama ukaguzi wa ubora wa kuongeza data) iliyochochewa na mbinu ya kihierarkia ya kuongeza data (Yu et al., 2019).

## 4. Majaribio na Matokeo

Sehemu hii inataja majaribio na matokeo. Kwa kuwa hii bado ni kazi inayoendelea, tunaonyesha njia kadhaa zilizochunguzwa katika mafunzo ya viainishaji na kuyathibitisha kwa ajili ya kazi ya kuainisha mada za habari kwa Setswana na Sepedi.

## 4.1. Mpangilio wa Majaribio

Kwa kila tatizo la uainishaji, tunafanya uthibitishaji mtambuka wa mara 5. Kwa vigeuzi vya vekta vya mfuko wa maneno na TFIDF, tunatumia ukubwa wa juu wa tokeni wa 20,000. Kwa upachikaji wa maneno na upachikaji wa lugha tunatumia ukubwa wa 50. Vigeuzi vyote vya vekta vilifunzwa kwenye korasi kubwa zilizowasilishwa awali.

## 4.1.1. Majaribio ya Msingi

Tunafanya majaribio ya msingi na data asilia kwa kutumia uthibitishaji mtambuka wa mara 5. Tunawasilisha utendaji (kulingana na alama ya F1 iliyopimwa) katika Picha 5 na 6. Tunaonyesha matokeo ya msingi kama orig. Kwa njia zote mbili za Bag-of-Words (TF) na TFIDF, MLP inafanya vizuri sana ikilinganishwa na njia nyingine. Kwa ujumla, TFIDF inafanya vizuri zaidi.

p04-01.png

Picha 5: Ufanisi wa mfano wa msingi wa uainishaji kwa kugawanya kichwa cha habari za Setswana

p04-02.png

Picha 6: Ufanisi wa mfano wa msingi wa uainishaji kwa kugawanya habari za Sepedi katika makundi

## 4.1.2. Ongezeko

Tulitumia uongezaji kwa njia tofauti. Kwanza kwa upachikaji wa maneno wa Sepedi na Setswana (word2vec), tunatumia uongezaji unaotegemea upachikaji wa maneno. Tunaongeza kila seti ya data mara 20 kwenye data ya mafunzo huku data ya uthibitishaji ikiachwa bila kubadilishwa ili iweze kulinganishwa na viwango vya msingi vya awali. Tunaonyesha athari ya uongezaji katika Picha 5 na 6 (utendaji uliowekewa lebo aug

Ongezeko la maneno la muktadha linalotegemea word2vec huboresha utendaji wa viainishaji vingi. Ikiwa sasa tukianzisha ukaguzi wa ubora kwa kutumia doc2vec (Algoriti 1), pia tunaona athari kwenye utendaji wa Sepedi (Picha 6 aug qual). Hatukuweza kumaliza majaribio na Setswana kwa ongezeka la muktadho lenye ukaguzi wa ubora, lakini tutaelekeza kazi zaidi ili kuelewa vizuri athari ya algoriti kama hiyo kwa ujumla. Kwa mfano, bado kuna kazi ya kuchunguza athari za viwango tofauti vya ufanano kwa algoriti kwenye utendaji wa jumla, jinsi algoriti kama hiyo inavyofanya kazi kwenye lugha zenye rasilimali nyingi dhidi ya lugha zenye rasilimali chache, jinsi tunavyoweza kufanya algoriti iwe na ufanisi n.k.

Pia inavutia kutazama jinsi utendaji wa viainishaji vilivyofunzwa kwa sifa za word2vec pekee ungefanya. Mitandao ya neva ya kina haiatumiki katika kazi hii ya sasa na hivyo hatukutumia mitandao ya neva ya kurudiwa, lakini tunaweza kuunda vipengele vya sentensi kutoka kwa word2vec kwa kutumia: wastani wa vekta zote za maneno katika sentensi, katikati ya vekta zote za maneno katika sentensi au wastani wa nguvu zilizounganishwa (Rücklé et al., 2018). Tunaonyesha utendaji wa kutumia mbinu hii na viainishaji vilivyotumika kwa Mfuko wa Maneno na TFIDF mapema katika Picha 12.

p05-01.png

p05-02.png

Kielelezo 7: Utendaji unaotegemea sifa za Word2Vec kwa uainishaji wa vichwa vya habari

Utendaji wa njia hii ni mbaya kidogo, na matokeo bora zaidi kwa uainishaji wa kichwa cha habari cha Sepedi yakiwa na XGBoost kwenye data iliyoboreshwa. Tunatumaini kuboresha utendaji huu kwa kutumia vekta za sifa za word2vec kwa kutumia mitandao ya neva ya kurudia, lakini kwa sasa tuna maoni kwamba kuongeza ukubwa wa korasi na utofauti wa korasi kwa upachikaji wa maneno uliofunzwa awali kunaweza kutoa matokeo bora zaidi.

Hatimaye, tunaonyesha matriksi ya mchanganio wa mfano bora zaidi katika Sepedi kwenye seti ya majaribio katika Picha 8. Kiainishaji huainisha vichwa vya habari vya Habari za Jumla, Siasa na Sheria vizuri zaidi. Kwa wengine huko kuna makosa zaidi. Inahitaji seti ya data kubwa zaidi ya kichwa cha habari na utendaji wa uainishaji pia utahitaji kulinganishwa na mifano iliyofundishwa kwenye data kamili ya habari (ikiwa na mwili wa makala). Kwa viainishaji vya Setswana, matriksi ya mkanganyiko inaonyesha kuwa upotofu wa data unasababisha mifano ambayo kwa kiasi kikubwa inaweza kuainisha kati ya makundi ya Habari za Jumla na Nyingine. Tunahitaji kuchunguza mbinu za upya-sampuli ili kuboresha utendaji huu pamoja na kuongeza ukubwa wa seti ya data ya awali.

p05-03.png

Picha 8: Matriksi ya Mkanganyiko ya Mifano ya Uainishaji wa Vichwa vya Habari

## 5. Hitimisho na Kazi za Baadaye

Kazi hii ilianzisha ukusanyaji na ufafanuzi wa data ya vichwa vya habari vya Setswana na Sepedi. Inabaki kuwa changamoto kwamba katika Afrika Kusini, lugha 9 kati ya 11 rasmi zina data ndogo kama hii inayopatikana kwa watafiti ili kujenga mifano ya hatua zinazofuata inayoweza kutumika katika matumizi tofauti. Kupitia kazi hii tunatumaini kutoa mfano wa kile kinachoweza kuwezekana hata tunapokuwa na seti ndogo ya data yenye ufafanuzi. Tunatumia upatikanaji wa data nyingine ya maandishi huru katika Setswana na Sepedi ili kujenga vigeuzi vya vekta vilivyofunzwa awali kwa lugha hizo (ambazo zinatolewa kama sehemu ya kazi hii) na kisha kufunza mifano ya uainishaji kwa makundi ya habari.

Inabaki kuwa kazi ya baadaye kukusanya habari zaidi za lugha za mitaa na maandishi ili kufundisha mifano zaidi. Tumetambua vyanzo vingine vya habari vya serikali vinavyoweza kutumiwa. Kuhusu mafunzo ya modeli za upachikaji kwa kutumia data tuliyokusanya, ni lazima kufanya utafiti zaidi ili kuchunguza jinsi uongezaji wa data kwa kutumia modeli za upachikaji unavyoboresha ubora wa uongezaji wa data.

## Maelezo

1 http://groups.di.unipi.it/˜gulli

2 http://www.sabc.co.za/

3 www.sadilar.org

4 http://www.sabc.co.za/

5 https://www.facebook.com/thobelafmyaka/

6 https://www.facebook.com/MotswedingFM/

7 https://zenodo.org/record/3668495

## 6. Marejeo

Bojanowski, P., Grave, E., Joulin, A., and Mikolov, T. (2017). Enriching word vectors with subword information. Transactions of the Association for Computational Linguistics, 5:135-146.

Bureau of Circulations, A. (2019). Newspaper circulation statistics for the period january-march 2019 (abc q1 2019).

Cubuk, E. D., Zoph, B., Mane, D., Vasudevan, V., and Le, Q. V. (2019). Autoaugment: Learning augmentation strategies from data. In Proceedings of the IEEE conference on computer vision and pattern recognition, pages 113-123.

Johnson, M., Schuster, M., Le, Q. V., Krikun, M., Wu, Y., Chen, Z., Thorat, N., Viégas, F., Wattenberg, M., Corrado, G., et al. (2017). Google's multilingual neural machine translation system: Enabling zero-shot translation. Transactions of the Association for Computational Linguistics, 5:339-351.

Kobayashi, S. (2018). Contextual augmentation: Data augmentation by words with paradigmatic relations. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), volume 2, pages 452-457.

Lewis, D. D. (1997). Reuters-21578 text categorization collection data set.

Marivate, V. and Sefara, T. (2019). Improving short text classification through global augmentation methods. arXiv preprint arXiv:1907.03752.

Marivate, V. and Sefara, T. (2020a). African embeddings [nlp]. https://doi.org/10.5281/zenodo.3668481, February.

Marivate, V. and Sefara, T. (2020b). South African news data dataset. https://doi.org/10.5281/zenodo.3668489.

Mikolov, T., Sutskever, I., Chen, K., Corrado, G. S., and Dean, J. (2013). Distributed representations of words and phrases and their compositionality. In Advances in neural information processing systems, pages 3111-3119.

Nettle, D. (1998). Explaining global patterns of language diversity. Journal of anthropological archaeology, 17(4):354-374.

Rücklé, A., Eger, S., Peyrard, M., and Gurevych, I. (2018). Concatenated power mean word embeddings as universal cross-lingual sentence representations. arXiv preprint arXiv:1803.01400.

Sandhaus, E. (2008). The new york times annotated corpus. Linguistic Data Consortium, Philadelphia, 6(12):e26752.

Silfverberg, M., Wiemerslage, A., Liu, L., and Mao, L. J. (2017). Data augmentation for morphological reinflection. In Proceedings of the CoNLL SIGMORPHON 2017 Shared Task: Universal Morphological Reinflection, pages 90-99.

Strassel, S. and Tracey, J. (2016). Lorelei language packs: Data, tools, and resources for technology development in low resource languages. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3273-3280.

Wang, W. Y. and Yang, D. (2015). That's so annoying!!!: A lexical and frame-semantic embedding based data augmentation approach to automatic categorization of annoying behaviors using# petpeeve tweets. In Proceedings of the 2015 Conference on Empirical Methods in Natural Language Processing, pages 2557-2563.

Wei, J. and Zou, K. (2019). Eda: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 6383-6389.

Yu, S., Yang, J., Liu, D., Li, R., Zhang, Y., and Zhao, S. (2019). Hierarchical data augmentation and the application in text classification. IEEE Access, 7:185476-185485.

Zhang, X., Zhao, J., and LeCun, Y. (2015). Character-level convolutional networks for text classification. In Advances in neural information processing systems, pages 649-657.

Zoph, B., Yuret, D., May, J., and Knight, K. (2016). Transfer learning for low-resource neural machine translation. arXiv preprint arXiv:1604.02201.
