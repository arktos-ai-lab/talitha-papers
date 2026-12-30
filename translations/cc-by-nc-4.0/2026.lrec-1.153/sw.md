> Machine translation (sw) of "DATASHI: A Parallel English–Tashlhiyt Corpus for Orthography Normalization and Low-Resource Language Processing." by Nasser-Eddine Monir, Zakaria Baou, https://aclanthology.org/2026.lrec-1.153/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## DATASHI: Korasi Sambamba ya Kiingereza–Tashlhiyt kwa Usawazishaji wa Tahajia na Uchakataji wa Lugha yenye Rasilimali Chache.

Nasser-Eddine Monir, Zakaria Baou

**Taasisi**  
Nasser-Eddine Monir1, Zakaria Baou2  
1Université de Lorraine, CNRS, Inria, LORIA, F-54000 Nancy, France  
2ISIMA, Université Clermont Auvergne, 63178 Aubière, France  
, 

## Muhtasari

DATASHI ni korasi mpya sambamba ya Kiingereza–Tashlhiyt inayoziba pengo muhimu katika rasilimali za kikompyuta kwa lugha za Kiamazigh. Ina jozi za sentensi 5,000, ikijumuisha kikundi kidogo cha sentensi 1,500 chenye matoleo yaliyosawazishwa na wataalamu na yaliyozalishwa na watumiaji yasiyo sanifu, kuwezesha uchunguzi wa kimfumo wa utofauti wa tahajia na usawazishaji. Muundo huu wa uwili unasaidia kazi za NLP zinazotegemea maandishi—kama vile utokenishaji, tafsiri, na usawazishaji—na pia hutumika kama msingi wa ukusanyaji wa data ya usemi wa kusoma na upatanishi wa modi nyingi. Tathmini za kina kwa kutumia Modeli Kubwa za Lugha za kisasa (GPT-5, Claude-Sonnet-4.5, Gemini-2.5-Pro, Mistral, Qwen3-Max) zinaonyesha maboresho ya wazi kutoka udokezaji bila mifano hadi udokezaji kwa mifano, huku Gemini-2.5-Pro ikifikia viwango vya chini kabisa vya makosa katika kiwango cha neno na kiwango cha herufi na kuonyesha ujumlishaji imara kati ya lugha. Uchambuzi wa kina wa shughuli za uhariri—ufutaji, ubadilishaji, na uingizaji—katika madaraja ya kifonolojia (geminati, konsonanti za mkazo, konsonanti za kilimi, na konsonanti za koromeo) unaangazia zaidi unyeti mahususi wa modeli kwa vipengele vilivyobainishwa vya Tashlhiyt na hutoa maarifa mapya ya uchunguzi kwa usawazishaji wa tahajia ya Kiamazigh yenye rasilimali chache.

## Maneno Muhimu

Korasi, lugha zenye rasilimali chache, usawazishaji wa tahajia, Tashlhiyt

## 1. Utangulizi

Tashlhiyt—inayojulikana pia katika fasihi kama Tashelhiyt au Shilha—ni mojawapo ya aina kuu tatu za Kiamazigh zinazozungumzwa nchini Morocco, pamoja na Central Atlas Tamazight na Tarifit. Inahusishwa na familia ya lugha ya Kiafroasia na hutumiwa hasa katika mikoa ya kusini ya Morocco, kuanzia Milima ya Atlas ya Juu hadi mkoa wa Sous. Ingawa inazungumzwa na mamilioni ya watu, Tashlhiyt bado haijawakilishwa vya kutosha katika rasilimali za kidijitali na utafiti wa kikompyuta. Kulingana na tafiti za hivi karibuni za teknolojia za lugha za Kiamazigh (Akallouch et al., 2025), usambazaji wa jumla wa seti za data za uchakataji wa lugha asilia (NLP) katika lahaja mbalimbali hauna usawa kwa kiasi kikubwa kwani Tashlhiyt inapata ufunikaji mdogo tu, na hivyo kusababisha pengo la utendaji la 20–25% katika mifumo ya lugha nyingi au ya lahaja mtambuka.

Uundaji wa rasilimali maalum za kikompyuta kwa ajili ya Tashlhiyt ni muhimu kwa kuendeleza teknolojia zinazotegemea maandishi. Seti nyingi za data zilizopo ni ndogo mno, zenye mada finyu, au hazijasanifishwa vya kutosha kusaidia tathmini thabiti na uwezo wa kurudiwa. Korasi ya DATASHI inashughulikia pengo hili kwa kutoa data sambamba ya Kiingereza–Tashlhiyt inayonasa maandishi yasiyo sanifu yanayozalishwa na watumiaji na yale yaliyo sawa yaliyosanifishwa na wataalamu. Uwakilishaji huu wa aina mbili ni muhimu kwa kuunda modeli za usawazishaji na kutathmini jinsi tofauti za tahajia zinavyoathiri kazi za mkondo wa chini za NLP kama vile tafsiri, utokenishaji, na uundaji modeli wa lugha.

Katika kiwango kipana zaidi, korasi zinazosimba kwa uwazi utofauti wa tahajia sio tu zinaboresha uchakataji unaotegemea maandishi, bali pia huwezesha uhamishaji wa kikoa mtambuka hadi teknolojia zinazohusiana na usemi. Usawazishaji thabiti wa maandishi huboresha uundaji wa matamshi, upatanishaji wa kulazimishwa, na ujenzi wa msamiati—vipengele muhimu vya kujenga mifumo ya utambuzi wa usemi au usanisi katika mazingira yenye rasilimali chache. Kwa maana hii, ingawa DATASHI kimsingi ni rasilimali ya kimaandishi, muundo wake sanifu unawezesha upanuzi wa kimfumo kuelekea ukusanyaji wa data wa usemi wa kusoma.

Madhumuni haya mawili yanawiana na juhudi pana zaidi katika uhifadhi wa lugha yenye rasilimali chache, ambapo seti za data za aina nyingi zilizounganishwa zimethibitika kuwa muhimu kwa kuharakisha maendeleo ya uchakataji wa lugha asilia (NLP) na teknolojia za usemi (Adda et al., 2022; Besacier et al., 2014). Mipango ya hivi karibuni ya lugha nyingi kama vile GlobalPhone (Schultz, 2002), CMU Wilderness (Black, 2019), na BABEL (Gales et al., 2014) imeonyesha kuwa kujenga rasilimali zenye uwiano, zenye taarifa za kiisimu katika aina mbalimbali kunaweza kupunguza kwa kiasi kikubwa vikwazo vya uhaba wa data. Hata hivyo, kwa lugha za Kiamazigh—na hasa kwa Tashlhiyt—hakuna rasilimali linganifu inayopatikana kwa sasa inayotoa maandishi safi, yaliyosawazishwa yanayofaa kwa uundaji wa kiwango cha fonimu au upatanishaji wa aina mbalimbali.

Makala yamepangwa kama ifuatavyo. Sehemu ya 2 inapitia kazi za awali na changamoto kuu katika NLP ya Tashlhiyt. Sehemu ya 3 inatanguliza korasi ya DATASHI na muundo wake wa kiisimu. Sehemu ya 4 inaelezea kwa kina mfumo wa usawazishaji wa tahajia. Sehemu ya 5 inaelezea mpangilio wa tathmini, na Sehemu ya 6 inawasilisha matokeo na uchambuzi wa kifonolojia kabla ya kuhitimisha kwa maelekezo ya baadaye katika Sehemu ya 7.

## 2. Usuli

## 2.1. NLP ya Kiamazigh na Kitashlhiyt

Lugha za Kiamazigh cha Moroko (Kiberber) zinasalia kuwa miongoni mwa lugha zenye upungufu mkubwa wa rasilimali katika uchakataji wa lugha asilia. Rasilimali za kidijitali zinazopo ni chache, zimesambazwa kwa usio sawa, na hazina korasi kubwa zilizofafanuliwa au zana za uchakataji zilizosanifiwa (Ataa Allah na Boulaknadel, 2012; Akallouch et al., 2025). Seti za data zilizopo zinalenga hasa uwekaji tagi wa aina za maneno, utambuzi wa huluki zenye majina, na korasi ndogo sambamba, lakini zinasalia kuwa haitoshi kwa mafunzo na tathmini ya modeli kubwa (Maarouf, 2025; Amri na Zenkouar, 2017).

Kazi ya kikompyuta imezalisha idadi ndogo ya vichanganuzi vya mofolojia, mifumo ya OCR kwa Tifinagh, na modeli za majaribio za tafsiri ya mashine, ingawa maendeleo yaliyopo bado ni madogo, yanahusu kikoa mahususi, na mara chache hujumuishwa katika njia za mwisho hadi mwisho za NLP (Akallouch et al., 2025). Tafiti za kina zinatambua mara kwa mara utajiri wa kimofolojia, tofauti za kilahaja, na tofauti za tahajia kama vizuizi vya msingi kwa maendeleo. Zaidi ya hayo, usambazaji wa rasilimali bado haulingani: Kitamazight Sanifu cha Moroko kinanufaika na seti kubwa za data kwa kulinganisha, huku aina za Tashlhiyt na Tarifit zikiwa bado zinawakilishwa vibaya sana (Amri na Zenkouar, 2017).

Kwa Tashlhiyt, uchunguzi wa kiisimu unaandika mofolojia yake changamano hasa, ikijumuisha michakato ya mizizi-na-muundo isiyoambatanisha, matumizi makubwa ya urudufishaji wa konsonanti, na mifumo tata ya upatanifu kwa jinsia na idadi (Ridouane, 2014; Oussou, 2021; Riad, 2022).

Tofauti kubwa ya hati na tahajia ndani ya Tashlhiyt—kutoka hati za Kilatini, Neo-Tifinagh, na Kiarabu hadi tahajia zisizo sanifu zinazozalishwa na watumiaji—hufanya kazi kama vile utokenishaji, upatanishi wa sentensi, na usawazishaji kuwa ngumu zaidi kwa kiasi kikubwa kuliko katika lugha zilizosanifiwa zaidi (Ataa Allah na Boulaknadel, 2012; Chaker na Sellès, 2016).

Aidha, korasi zilizopo zinazoshughulikia Tashlhiyt (au kuzijumuisha) zinasalia kuwa chache sana, na korasi sambamba za ubora wa juu, za kiwango kikubwa zinazopatanisha Tashlhiyt na lugha kuu hazipo kabisa (Akallouch et al., 2025). Kwa hivyo, uundaji wa korasi maalum sambamba na sanifu ni hatua muhimu kuelekea kuwezesha tathmini inayoweza kurudiwa, kuendeleza utafiti wa usawazishaji, na kusaidia uundaji mpana wa rasilimali za NLP kwa Tashlhiyt na aina zinazohusiana za Kiamazighi.

## 2.2. Usawazishaji

Tofauti ya tahajia inayoonekana katika Tashlhiyt inaakisi hali pana ya uandishi wa hati nyingi wa Kiamazighi nchini Moroko. Tangu kupitishwa rasmi kwa alfabeti ya Neo-Tifinagh na Taasisi ya Kifalme ya Utamaduni wa Kiamazighi (IRCAM) mwaka 2003, imetumika kama kiwango cha kitaasisi cha ujuzi wa kusoma na kuandika wa Kiamazighi. Hata hivyo, unukuzi unaotegemea Kilatini unasalia kuwa mkubwa katika utafiti, elimu, na mawasiliano ya kidijitali (Ataa Allah na Boulaknadel, 2012; Chaker na Sellès, 2016).

Katika miktadha isiyo rasmi—hasa kwenye mitandao ya kijamii—watumiaji hutumia hati sanifu ya Kiarabu na, mara nyingi, tahajia za Kilatini zilizorekebishwa kulingana na desturi za mtandaoni. Mfumo huu wa pili unahusisha kutumia tarakimu na vibambo visivyo sanifu (k.m., "3", "7", "9") kuwakilisha fonimu ambazo hazipo katika hati ya Kilatini. (Boulaknadel, 2018). Tahajia hii ya kidijitali iliyochanganywa, pamoja na kuwepo kwa hati hizi mbili pamoja na Tifinagh, huongeza kutopatana katika data iliyoandikwa na kuzuia muundo wa mifumo ya NLP iliyounganishwa. Kama ilivyobainishwa na (Akallouch et al., 2025), utofauti huo wa hati unaleta changamoto za kimuundo kwa usawazishaji wa maandishi, utokenishaji, na upatanishi wa korasi katika mazingira ya Amazigh yenye rasilimali chache.

Usawazishaji wa maandishi—mchakato wa kubadilisha tahajia zisizo sanifu na vibadala vya tahajia kuwa umbo thabiti—ni sehemu muhimu ya mifumo ya NLP kwa lugha zenye rasilimali chache. Kuhusiana na hili, usawazishaji umechunguzwa kwa mapana kama mkakati wa kupunguza kelele ya tahajia na uchache wa msamiati. Utafiti juu ya lahaja za Kiarabu, lugha za Afrika, na lugha za Asia ya Kusini unaonyesha kwamba usawazishaji wa wazi unaboresha kwa kiasi kikubwa utendaji wa kazi zinazofuata katika tafsiri ya mashine, uchakataji wa baada ya ASR, na uwekaji tagi wa kimofolojia (Zhang et al., 2023; Al-Sallab et al., 2018; Haque na Dossou, 2021).

Kwa upande wa Tashlhiyt, fasihi bado inaripoti kazi chache sana zinazoshughulikia usawazishaji wa tahajia, iwe katika kiwango cha neno au sentensi (Akallouch et al., 2025), na hivyo kuacha pengo la wazi la kimbinu na kijarabati ambalo utafiti huu unalenga kuziba.

Utafiti wa hivi karibuni umechunguza modeli kubwa za lugha (LLM) kwa ajili ya usahihishaji wa tahajia na usawazishaji wa tahajia katika lugha mbalimbali. Modeli kama vile GPT-3, mT5, na BLOOM zinaonyesha uwezo wa kuahidi wa ujumlishaji wa hali sifuri na mifano michache kwa usawazishaji, hata katika lugha ambazo hazipo kwenye data zao za mafunzo (Madaan et al., 2023; Anastasopoulos et al., 2023). Vibadala vinavyotegemea ingizo au vilivyorekebishwa kwa maelekezo vimetumika kwa usanifishaji wa lahaja, usawazishaji wa grafimu-kwa-fonimu, na usafishaji wa maandishi katika lugha zisizowakilishwa vya kutosha, mara nyingi zikifanya vizuri zaidi kuliko mifumo midogo inayosimamiwa katika mazingira ya data chache (Madaan et al., 2023).

p03-01.png

Jedwali la 1: Takwimu za Korasi ya DATASHI

p03-02.png

Jedwali la 2: Takwimu za kikundi kidogo cha sentensi 1,500 cha Tashlhiyt cha korasi ya DATASHI, zikilinganisha matoleo yasiyo sanifu na yaliyosanifishwa na wataalamu yanayotumika kwa usawazishaji wa tahajia.

Matokeo haya yanapendekeza kwamba LLM husimba kanuni za tahajia kati ya lugha ambazo zinaweza kutumiwa kwa usawazishaji wa Tashlhiyt, zikitoa msingi wa kimbinu na uchunguzi wa utambuzi kwa ufunikaji wa lugha katika modeli msingi za lugha nyingi.

## 3. Uundaji wa Korasi

## 3.1. Kiingereza na Tashlhiyt isiyo sanifu

Korasi ya DATASHI iliundwa ili kunasa utofauti wa kila siku wa lugha katika Tashlhiyt huku ikidumisha usawa wa kimada na upatanishi sambamba na Kiingereza. Ili kufanikisha hili, tulifafanua vikoa 20 vya kimada—vikijumuisha nyumbani na maisha ya kila siku, chakula, afya na mwili, salamu, pesa, teknolojia, na dini—na tukazalisha sentensi 250 kwa kila kikoa, na hivyo kupata jumla ya sentensi 5,000 za Kiingereza. Sentensi za Kiingereza ziliundwa kwa kutumia utaratibu wa ukusanyaji elekezi uliodhibitiwa kiasi: violezo vya awali viliandaliwa na waandishi na kupanuliwa ili kufunika hali za kawaida za mawasiliano ndani ya kila kikoa, kisha kukaguliwa kwa mikono ili kuhakikisha usahihi wa kisarufi, utofauti wa msamiati, na uasilia. Kila kikoa kilikaguliwa ili kuhakikisha uwakilishi wa miktadha ya mawasiliano ya kila siku na ufunikaji wa anuwai pana ya miundo ya msamiati na mofosintaksia.

Kwa upatanishi sambamba, wazungumzaji 34 wa asili wa Tashlhiyt (wanaume 17, wanawake 17), wenye umri wa miaka 20–50, waliajiriwa. Washiriki hawa walikuwa wasio wataalamu, wasiofahamu mifumo ya uandishi yenye msingi wa Kilatini au Neo-Tifinagh, na walielekezwa kunukuu sentensi 5,000 za Kiingereza kwa kutumia mifumo yao wenyewe ya uandishi isiyo sanifu ya kiasili. Kwa hiyo, nyenzo iliyopatikana inaakisi tofauti halisi katika mazoea ya uandishi wa jamii.

Baadaye, kikundi cha wataalamu saba wa lugha ya Amazigh (wanaume wanne, wanawake watatu), wote wakiwa na umahiri wa juu wa Kiingereza (takriban kiwango cha CEFR C1 au zaidi), kilisanifisha kwa mikono kikundi kidogo cha sentensi 1,500 bila hatua yoyote ya awali ya usanifishaji wa kiotomatiki au nusu-otomatiki. Sehemu hii ndogo inajumuisha marejeleo ya kiwango cha dhahabu kwa majaribio ya usawazishaji yanayowasilishwa baadaye katika utafiti huu.

Jedwali la 1 linafupisha takwimu za kiwango cha korasi kwa seti kamili ya data ya DATASHI. Sehemu ya Kiingereza inajumuisha vipashio msingi 43,654 vyenye urefu wa wastani wa sentensi wa vipashio msingi 8.68 (kati ya 2 hadi 16), huku upande usio sanifu wa Tashlhiyt ukiwa na vipashio msingi 35,714, wastani wa vipashio msingi 7.11 kwa kila sentensi (masafa 2–18). Ukubwa wa msamiati unafikia aina za kipekee 3,160 katika Kiingereza na 7,261 katika Tashlhiyt isiyo sanifu, ikionyesha tofauti kubwa ya msamiati inayosababishwa na tahajia isiyodhibitiwa na desturi za uachaji nafasi ambazo ni kawaida ya uandishi usio rasmi.

## 3.2. Tashlhiyt sanifu na isiyo sanifu

Pamoja na korasi kamili, Jedwali la 2 linaripoti takwimu za kikundi kidogo cha sentensi 1,500 kilichotumika kwa usawazishaji unaotegemea wataalamu. Katika kikundi hiki kidogo, sehemu ya Tashlhiyt isiyo sanifu ina vipashio msingi 10,698 vyenye urefu wa wastani wa sentensi wa vipashio msingi 7.13, huku toleo sanifu likijumuisha vipashio msingi 12,211 na urefu wa wastani wa juu kidogo wa vipashio msingi 8.14. Urefu wa juu zaidi wa sentensi pia huongezeka kutoka vipashio msingi 18 hadi 21 baada ya usawazishaji.

Tofauti katika ukubwa wa msamiati ndani ya kikundi kidogo cha sentensi 1,500—kati ya matoleo sanifu na yasiyo sanifu—ina taarifa hasa. Katika kikundi hiki kidogo, utofauti wa juu wa kimsamiati unaoonekana katika data ya Tashlhiyt isiyo sanifu unatokana hasa na ugawaji wa tahajia usio thabiti. Katika uandishi wa kijamii, wazungumzaji mara nyingi huunganisha au kutenganisha mofimu na klitiki bila kutabirika. Kwa mfano, usemi ɣ akud ann ("Wakati ule") unaweza kuonekana kama ghakudan, ghakudane, gha kudan, au hata rakudan. Tofauti kama hizo huongeza ukubwa unaoonekana wa msamiati kwa kuzalisha maumbo mengi ya tahajia kwa kitengo kilekile cha msamiati. Toleo lililosanifiwa na mtaalamu linapunguza urudufu huu, likipunguza ukubwa wa msamiati kutoka aina za kipekee 4,583 hadi 3,683.

p04-01.png

Jedwali la 3: Idadi ya matukio ya irabu na konsonanti katika korasi ya Tashlhiyt iliyosanifiwa.

p04-02.png

Jedwali la 4: Idadi ya matukio ya konsonanti za koromeo na za kilimi katika korasi ya Tashlhiyt iliyosanifiwa.

p04-03.png

Jedwali la 5: Idadi ya matukio ya konsonanti zenye ulabialishaji (zilizowekwa alama ya ʷ) katika korasi sanifu ya Tashlhiyt.

Jambo linalofanana linazingatiwa katika korasi kamili ya sentensi 5,000, ambapo upande wa Tashlhiyt usio sanifu unafikia aina 7,261 za kipekee. Ufunikaji mpana wa kimada na idadi kubwa ya wachangiaji huongeza utofauti wa tahajia.

Muundo wa kifonimu wa korasi sanifu ya Tashlhiyt umefupishwa katika Majedwali 3–6. Kama inavyoonyeshwa katika Jedwali la 3, konsonanti zinatawala seti ya data, zikiwa na matukio 32,688 ikilinganishwa na irabu 16,101. Wasifu huu wenye konsonanti nyingi ni sifa ya fonotaktiki za Tashlhiyt, ambazo huruhusu vikundi changamano vya konsonanti na hata silabi zisizo na irabu kabisa (Ridouane, 2014). Mwelekeo unaotokana na hilo kuelekea sehemu za konsonanti unaangazia mojawapo ya changamoto kuu za kitipolojia kwa usindikaji wa usemi na maandishi: ugawaji wa silabi, uingizaji wa irabu, na upatanishi wa fonimu ni kazi ngumu zaidi kwa kiasi kikubwa kuliko katika lugha zenye irabu nyingi zaidi.

Jedwali la 4 linaeleza kwa kina usambazaji wa konsonanti za koromeo na za kilimi, ambazo ni sifa muhimu za orodha ya fonimu za Tashlhiyt. Konsonanti ya kusugua ya kilimi cha ndani yenye sauti /ɣ/ ndiyo mshiriki wa mara kwa mara zaidi wa tabaka hili (vipashio msingi 1,193), ikionyesha uzalishaji wake mkubwa wa msamiati na uwepo katika maumbo ya asili na yale yaliyokopwa. Konsonanti ya koromeo yenye sauti /ɛ/ na konsonanti ya koromeo isiyo na sauti /ḥ/ pia hutokea mara kwa mara, ikionyesha uwepo imara wa tofauti za kikoromeo. Sauti hizi ni muhimu kitipolojia na huchangia katika utofauti wa kispekta na wa kimatamshi ambao unaweza kutatiza kazi za ASR na usawazishaji wa maandishi (Ridouane, 2014; Boulaknadel, 2018).

p04-04.png

Jedwali la 6: Idadi ya matukio ya mifumo ya konsonanti yenye ugeminishaji katika korasi sanifu ya Tashlhiyt, zilizoorodheshwa kutoka zinazotokea mara nyingi hadi chache zaidi.

Mifumo ya ulabialishaji, iliyoonyeshwa katika Jedwali la 5, inafichua kwamba konsonanti zilizolabialishwa—hasa gʷ na kʷ—ni nadra kiasi lakini zinathibitishwa kwa utaratibu. Kutokea kwake kunaonyesha kwamba korasi inanasa undani laini wa kifonolojia uliopo katika Tashlhiyt asilia, ambapo matamshi ya pili kama vile ulabialishaji na ukakaaishaji huchangia katika tofauti za msamiati. Kujumuishwa kwa maumbo haya ni muhimu kwa ajili ya kuunda mifumo ya usawazishaji ya tahajia yenye uwezo wa kushughulikia konsonanti zenye alama za diakritiki na notisheni za hati juu (k.m., ʷ).

Hatimaye, Jedwali la 6 linafupisha usambazaji wa mifumo ya konsonanti zenye ugeminishaji. Ugeminishaji umeenea katika mofolojia na fonolojia ya Tashlhiyt, mara nyingi ukiashiria mipaka ya kimofolojia, tofauti za kiaspekti, au utofautishaji wa msamiati. Geminati zinazotokea mara nyingi zaidi—tt, ll, na nn—zinaonyesha mizizi ya kimofolojia na mifumo ya utolezi inayojulikana. Kwa kuvutia, geminati za mkazo na za koromeo (ṭṭ, ṣṣ, ḍḍ, ẓẓ) pia zimewakilishwa vizuri, zikisisitiza ugumu wa kifonolojia ambao modeli yoyote ya usawazishaji au ya kugeuza grafimu kuwa fonimu lazima izingatie. Uchache wa ugeminishaji wa /ɣ/ na /ḥ/ unalingana na vizuizi vya kifonotaksia vilivyoripotiwa katika sarufi za kifafanuzi, ambapo mifumo hiyo kwa kawaida hairuhusiwi au si ya kawaida sana (Ridouane, 2014). Kwa ujumla, takwimu za kiwango cha fonimu zinathibitisha kuwa korasi inahifadhi miundo halisi ya kifonolojia ya Tashlhiyt, na kuifanya ifae kwa uundaji wa modeli za kikompyuta unaoheshimu umaalumu wa lugha hiyo wa kitipolojia na wa kimatamshi.

p05-01.png

Jedwali la 7: Mifano ya kulinganisha maneno ya Tashlhiyt ya Neolojia (Neo.) na ya Kienyeji (Ver.).

## 4. Mbinu

## 4.1. Tahajia

Kusawazisha maandishi ya Tashlhiyt yanayozalishwa na watumiaji ni changamoto kutokana na kukosekana kwa kiwango kimoja cha uandishi kinachotumika kwa wote. Ingawa Tifinagh ni hati rasmi inayokuzwa na IRCAM, ujuzi wa kusoma na kuandika bado ni mdogo (Ait Laaguid na Khaloufi, 2023). Kwa hiyo, wazungumzaji mara nyingi hutumia tahajia zisizo sanifu za Kilatini zinazoathiriwa na mazoea ya mazungumzo ya Kifaransa na Kiarabu, na hivyo kusababisha pengo kati ya uandishi wa kiholela na aina sanifu zinazohitajika kwa NLP.

Tulipitisha hati ya Kilatini ya Kiberber (Nait Zerad, 2011), kwa kufuata mazoea ya IRCAM (Boukhris et al., 2008), kwani inasawazisha ujumuishaji na utumiaji wa kivitendo. Ili kufafanua, zingatia:

Non-standard Tashlhiyt: Irgha l7al ossanad, our ssn7 manikhd kolo sigh ika l7mayad.

Standardized Tashlhiyt: Irɣa lḥal ussan ad, ur ssinɣ mani ɣ d kullu siɣ ikka lḥma ad.

English: It's been hot these days, I don't know where all this heat is coming from.

Usawazishaji hufanya kazi katika ngazi kadhaa. Katika kiwango cha herufi, nambari na digrafu zinazowakilisha fonimu zisizokuwepo (k.m., 7→ḥ, gh→ɣ) huwekwa sanifu (Kessai, 2018). Uwakilishaji wa irabu unaoathiriwa na tahajia ya Kifaransa (o, ou→u) na mipaka ya maneno isiyo thabiti (k.m., ossanad→ussan ad) hurekebishwa kwa utaratibu. Katika kiwango cha kimofosintaksia, tofauti za kidialekta na kisarufi zinahitaji usawazishaji wa lugha. Kwa mfano, ssn7→ur ssinɣ yetu inahusisha (a) kubadilisha kiambishi tamati cha kieneo -ḥ (-7) na -ɣ (Chaker, 2019), na (b) kutekeleza umbo la ukanushi la kitenzi ssinɣ chini ya ur (Bensoukas, 2009).

Hatimaye, michakato ya kifonolojia kama vile uigaji na muunganisho hutatuliwa ili kuhifadhi maumbo ya kikanuni. Kwa mfano, ayt dari→ayddari (uigaji wa ughuna) na tkkst tt→tkksst huonyesha tahajia za kifonetiki zinazohitaji usawazishaji wa kimofofonemia (Boukhris et al., 2008).

p05-02.png

Jedwali la 8: Mifano ya istilahi za kale (Arc.) za Tashlhiyt na visawe vyake vya kisasa (Con.) vinavyotumika katika korasi.

## 4.2. Orodha ya maneno

Changamoto kubwa iko katika kupatanisha msamiati sanifu wa Kiamazigh—mara nyingi wenye mwelekeo wa kuamrisha na wenye neolojia nyingi—na Tashlhiyt ya kisasa inayozungumzwa (Aït Ouguengay na Bouhjar, 2010; Bouhjar, 2008). Korasi nyingi rasmi hutumia istilahi zisizojulikana kwa wazungumzaji wengi (Idhssaine, 2023). Mbinu yetu ni ya kifafanuzi, ikitanguliza uhalisi wa msamiati na matumizi ya kisasa.

Tulitenga neolojia bandia zisizo na upokezi wa jamii, tukihifadhi maneno ya mkopo ya kawaida kutoka Darija, Kifaransa, na Kiingereza, ambayo ni sehemu ya msamiati hai (Soulaimani, 2016). Jedwali la 7 linaonyesha tofauti za kawaida kati ya neolojia na visawe vyake vya kienyeji.

Miundo ya kizamani ilijumuishwa tu pale inapoeleweka bado kwa upana, ikihakikisha kwamba korasi inayotokana inaakisi matumizi halisi ya kimawasiliano badala ya kawaida ya kiisimu ya kidhahania. Mbinu hii inalenga kuunda seti ya data iliyo sahihi kiisimu na inayofaa kivitendo kwa matumizi ya NLP.

## 5. Mpangilio wa Majaribio

## 5.1. Seti ya Data

Kwa tathmini ya modeli kubwa za lugha kuhusu usawazishaji wa tahajia ya Tashlhiyt, tunategemea kikundi kidogo kilichosawazishwa kwa mikono cha jozi 1,500 za sentensi sambamba kutoka korasi ya DATASHI iliyoelezwa katika Sehemu ya 3. Aidha, seti iliyopangwa kwa uangalifu ya sentensi 30 wakilishi—tofauti na kikundi kidogo cha tathmini cha sentensi 1,500—ilichaguliwa kutoka korasi pana zaidi kwa ajili ya udokezaji kwa mifano (angalia Kifungu cha 5.3). Sentensi hizi zilisawazishwa kwa mikono na kuchaguliwa ili kuongeza uanuwai wa tahajia, zikishughulikia wigo mpana wa ulinganifu wa kigrafimu, ubadilishaji wa kiwango cha herufi, na mabadilishano ya kimofofonolojia yanayobainisha uandishi usio sanifu wa Tashlhiyt.

## 5.2. Modeli Kubwa za Lugha

Ili kuweka baseline imara kwa Tashlhiyt, tulitathmini utendaji wa Modeli Kubwa za Lugha (LLMs) kadhaa za kisasa. Lengo lilikuwa kupima uwezo wao wa kiasili wa kushughulikia tofauti changamano za tahajia, kimofolojia, na kifonolojia zilizopo katika seti yetu ya data bila uboreshaji wowote wa modeli.

p06-01.png

Jedwali 9: Wastani wa utendaji wa usawazishaji katika modeli katika mipangilio ya zero-shot na few-shot, ikipimwa kwa kutumia WER na LD.

p06-02.png

Jedwali 10: Jumla ya ufutaji kwa kategoria ya kifonolojia katika modeli. Hesabu za chini zinaonyesha makosa machache ya ufutaji ikilinganishwa na rejeleo.

Uchaguzi wetu wa modeli ulibuniwa kufunika usanifu unaoongoza kutoka kwa maabara makuu ya utafiti wa AI, ukiwakilisha mipaka ya sasa ya uwezo wa uelewa wa lugha na uzalishaji. Modeli tano zifuatazo zilitumika katika majaribio yetu: GPT-5 (OpenAI, 2025), modeli kuu ya modi nyingi ya OpenAI inayojulikana kwa kuweka viwango vya sekta katika hoja na kazi za lugha nyingi; Claude-Sonnet-4.5 (Anthropic, 2025), modeli ya hivi karibuni ya Anthropic inayotambulika kwa kasi yake na utendaji imara katika ufuataji wa maelekezo yenye sheria nyingi; Gemini-2.5-Pro (?), modeli ya kisasa zaidi ya Google inayotofautishwa na dirisha lake kubwa la muktadha na hoja ya juu ya lugha nyingi; Mistral Large 2411 (AI, 2024), modeli ya umiliki wa kiwango cha juu kutoka Mistral AI, inayoheshimiwa sana kwa hoja yake yenye nguvu na ufasaha wa lugha nyingi; na Qwen3 Max (Team, 2025), modeli huria yenye utendaji wa juu kutoka Qwen ambayo imeonyesha uwezo wa kushindana na mifumo inayoongoza ya umiliki.

## 5.3. Udokezaji

Mkakati wetu wa udokezaji ulibuniwa kudhibiti kwa ukali matokeo ya LLM na kuweka msingi wa tabia zao katika sheria za kiisimu zilizowekwa. Ingizo lenyewe lina sura nyingi: linaanza kwa maelekezo ya moja kwa moja ya kusawazisha maandishi yaliyoingizwa, yakifuatiwa mara moja na seti kamili ya herufi (a, b, c, ḍ...) ili kuzuia tahajia batili. Kiini cha ingizo kinaelezea kwa kina sheria mahususi za msingi wa IRCAM za kushughulikia vipengele muhimu vya kifonolojia na kimofolojia vya Tashelhiyt, ikijumuisha ulabialishaji (ʷ), konsonanti za mkazo/koromeo (ṭ, ḍ, ḥ, ɛ), ugeminishaji, na usanifishaji wa irabu. Wakati ingizo hili lilitoa muktadha kamili kwa tathmini ya zero-shot, katika mpangilio wa few-shot liliweka mfumo wa kazi, ikiruhusu modeli kujumlisha kutoka kwa mifano iliyotolewa kulingana na sheria hizi wazi.

## 5.4. Vipimo vya Tathmini

Utendaji wa usawazishaji ulitathminiwa kwa kutumia Kiwango cha Makosa ya Maneno (WER) na umbali wa Levenshtein (LD). WER hutoa kipimo cha kiwango cha kipashio msingi cha makosa ya kuingiza, kufuta, na kubadilisha kati ya sentensi zilizotabiriwa na za kumbukumbu, wakati LD inatoa kipimo cha ziada cha kiwango cha herufi kinachozingatia tofauti ndogo za tahajia za kawaida za Tashlhiyt.

Wakati wa majaribio ya awali, baadhi ya matokeo ya LLM yalileta herufi ambazo hazikujumuishwa katika orodha ya tahajia iliyobainishwa katika ingizo (kwa mfano, č, š). Kesi hizi zilihesabiwa kama makosa ya kuingiza lakini haziripotiwi kando katika uchambuzi.

## 6. Matokeo na Mjadala

## 6.1. Utendaji wa Jumla wa Usawazishaji

Jedwali 9 linaonyesha utendaji wa wastani wa usawazishaji wa modeli zote zilizotathminiwa chini ya mipangilio ya mifano sifuri na mifano michache, kwa kutumia vipimo viwili vya ziada: WER na LD.

Katika mpangilio wa mifano sifuri, Gemini-2.5-Pro ilizidi kwa uwazi modeli nyingine zote, ikipata WER ya chini kabisa (37.8%) na LD (3.94). Claude-Sonnet-4.5 ilifuata kwa matokeo ya wastani (WER 47.5%, Lev. 4.86), wakati GPT-5 na Mistral zilionyesha viwango vya juu vya makosa (WER 51.9% na 58.2%, mtawalia). Qwen3-Max ilionyesha utendaji dhaifu zaidi, ikiwa na WER ya juu zaidi (63.4%) na LD (7.46), ikidokeza ugumu katika kushughulikia tofauti za kimofolojia na za tahajia za korasi wakati hakuna mifano ya awali iliyotolewa.

p07-01.png

Jedwali la 11: Jumla ya hesabu za ufutaji, ubadilishaji, na uingizaji (D, S, I) katika korasi ya Tashlhiyt kwa kila matokeo ya modeli katika mpangilio wa mifano michache.

Katika mpangilio wa mifano michache, unaojumuisha idadi ndogo ya mifano ya maonyesho, modeli zote ziliboreshwa kwa viwango tofauti. Gemini-2.5-Pro ilipata tena utendaji bora zaidi kwa jumla (WER 35.5%, Lev. 3.65), ikithibitisha uthabiti wake na uwezo wa kuzoea kazi ya usawazishaji. Claude-Sonnet-4.5 na GPT-5 pia zilifaidika kutokana na usanidi wa mifano michache, zikipunguza WER zao hadi 43.1% na 48.7%, mtawalia. Mistral na Qwen3-Max zilionyesha maboresho, ingawa nafasi zao za kulinganisha zilibaki bila kubadilika ikilinganishwa na hali ya mifano sifuri. Kwa jumla, matokeo haya yanaangazia Gemini-2.5-Pro kama modeli ya kuaminika zaidi kwa usawazishaji wa Tashlhiyt, katika miktadha ya mifano sifuri na mifano michache. Uboreshaji thabiti katika modeli zote katika usanidi wa mifano michache pia unaonyesha faida ya ujifunzaji katika muktadha kwa kazi za usawazishaji zinazohusisha lugha zenye rasilimali chache au zenye mofolojia tajiri.

## 6.2. Uchambuzi wa Makosa ya Kifonolojia kwa Undani

Katika sehemu hii, tunafanya uchambuzi wa kina wa shughuli za uhariri, zilizogawanywa katika ufutaji, ubadilishaji, na uingizaji, kama inavyofupishwa katika Jedwali 11. Ili kuboresha uchambuzi huu, Majedwali 10–13 yanawasilisha mtengano wa kifonolojia wa shughuli hizi za uhariri, yakionyesha jinsi kila modeli inavyofanya kazi kuhusiana na kategoria maalum za kifonolojia, ambazo ni konsonanti za mkazo, koromeo, kilimi, konsonanti zenye ulabialishaji, na geminati.

## Ufutaji

Kwa ujumla, matokeo yanaonyesha kuwa Gemini-2.5-Pro mara kwa mara hutoa hesabu za chini zaidi za ufutaji katika karibu tabaka zote za kifonolojia, ikithibitisha uthabiti ulioshaonekana katika kiwango cha jumla. Claude-Sonnet-4.5 na GPT-5 zinafuatia kwa karibu, zikionyesha utendaji wa wastani hasa kwenye konsonanti za mkazo na kilimi. Kinyume chake, Mistral na Qwen3-Max zinaonyesha masafa ya juu zaidi ya ufutaji, hasa katika sehemu zenye geminati, ambapo ufutaji ni mara kumi zaidi kuliko katika kategoria nyingine.

Mkusanyiko wa makosa ya ufutaji katika geminati na konsonanti za mkazo unaakisi unyeti wa modeli kwa miundo ya kimofolojia na kimofofonolojia isiyoambatanisha inayobainisha lugha za Kiamazigh. Matokeo haya yanasisitiza umuhimu wa uundaji modeli katika kiwango cha sehemu ndogo ya neno na unaozingatia othografia katika kuboresha usahihi wa usawazishaji, hasa kwa lugha zenye mofolojia tajiri na zenye rasilimali chache kama vile Tashlhiyt.

## Mabadilisho

Makosa ya ubadilishaji kwa ujumla ni ya mara kwa mara zaidi kuliko ufutaji au uingizaji katika modeli zote, ikionyesha kwamba tofauti za usawazishaji huelekea kuhusisha ubadilishaji usio sahihi badala ya kuacha au kuongeza. Kwa ujumla, Gemini-2.5-Pro inaonyesha matukio ya chini zaidi ya ubadilishaji katika tabaka zote za kifonolojia, ikifuatiwa na Claude-Sonnet-4.5 na GPT-5, wakati Mistral na Qwen3-Max zinaonyesha viwango vya juu zaidi kwa kiasi kikubwa.

Uchunguzi wa karibu zaidi kwa kategoria ya kifonolojia (Jedwali 12) unaonyesha kwamba ugeminishaji unatawala makosa ya ubadilishaji kwa modeli zote, huku Mistral na Qwen3-Max zikitoa hesabu kubwa zaidi (4,200 na 4,470, mtawalia). Kinyume chake, Gemini-2.5-Pro inadumisha ubadilishaji wa chini zaidi wa ugeminishaji (2,380), ikionyesha uhifadhi bora wa tofauti za urefu wa konsonanti. Kwa konsonanti za mkazo, makosa ya ubadilishaji yanabaki kuwa thabiti kiasi katika modeli zote, huku thamani za chini zaidi zikionekana kwa Gemini-2.5-Pro (686) na za juu zaidi kwa Qwen3-Max (1,450). Katika kategoria za koromeo na kilimi, Claude-Sonnet-4.5 na Gemini-2.5-Pro zinaonyesha mkanganyiko mdogo, wakati Mistral na GPT-5 zinaonyesha ubadilishaji wa mara kwa mara zaidi, ikipendekeza uthabiti dhaifu katika kushughulikia vipengele vya kifonolojia vilivyotiwa alama.

Matokeo haya yanaonyesha kwamba makosa ya ubadilishaji hayasambazwi kwa usawa bali yamejikita katika sehemu zilizotiwa alama za kifonolojia kama vile za mkazo, koromeo, na ugeminishaji. Wakati Gemini-2.5-Pro inaonyesha tabia yenye uwiano zaidi katika kategoria zote, Mistral na Qwen3-Max huelekea kusawazisha kupita kiasi au kupotosha maumbo haya ya tahajia yenye utata wa kifonolojia, ikionyesha mapungufu yao katika kunasa tofauti za kisegmenti zinazoonekana katika mofolojia na tahajia ya Tashlhiyt.

## Uingizaji

Makosa ya uingizaji kwa ujumla huwa machache kuliko yale ya ufutaji na ubadilishaji, ikionyesha kuwa tofauti za usawazishaji hutokea hasa kutokana na kuachwa au ubadilishaji badala ya sehemu zilizoongezwa.

Katika modeli zote, Mistral inaonyesha hesabu za chini kabisa za uingizaji kwa jumla, ikifuatiwa kwa karibu na Claude-Sonnet-4.5 na Gemini-2.5-Pro, ambazo zote mbili zinaonyesha tabia ya uingizaji iliyodhibitiwa kwa kiasi katika kategoria zote. Kinyume chake, Qwen3-Max inaonyesha viwango vya juu zaidi vya uingizaji, hasa kwa ugeminishaji (4,296) na sehemu za koromeo (109). GPT-5 huzalisha viwango vya wastani vya uingizaji, huku makosa yakijikita katika konsonanti za ugeminishaji na ulabialishaji, ikipendekeza kuwepo kwa kutokuwa thabiti katika kushughulikia urudiaji wa tahajia na uwekaji alama za sehemu.

p08-01.png

Jedwali la 12: Jumla ya ubadilishaji kwa kategoria za kifonolojia katika modeli zote. Hesabu za chini zinaonyesha makosa machache ya ubadilishaji ikilinganishwa na rejeleo.

p08-02.png

Jedwali la 13: Jumla ya uingizaji kwa kategoria za kifonolojia katika modeli zote. Hesabu za chini zinaonyesha makosa machache ya uingizaji ikilinganishwa na rejeleo.

Kutawala kwa uingizaji katika konsonanti zilizo na ugeminishaji kunasisitiza tena uwezo mdogo wa modeli kuhifadhi tofauti za urefu wa konsonanti—kiashiria muhimu cha kimofolojia na tahajia katika Tashlhiyt. Uzalishaji wa kupita kiasi wa mara kwa mara wa konsonanti za koromeo na kilimi katika modeli zenye utendaji wa chini unaweza kuakisi uoanishaji usio thabiti wa sehemu za kifonolojia zilizobainishwa kwa visawe vyao vya tahajia vilivyosawazishwa. Kwa ujumla, mifumo ya uingizaji inathibitisha mienendo iliyozingatiwa kwa ufutaji na ubadilishaji: Mistral, Gemini 2.5, na Claude 4 hudumisha tabia thabiti ya usawazishaji, huku Qwen3-Max ikionyesha urudufu mkubwa zaidi na kutofautiana katika kategoria za kifonolojia.

## 7. Hitimisho

Katika makala haya, tuliwasilisha DATASHI, korasi ya kwanza sambamba ya Kiingereza–Tashlhiyt iliyoundwa kwa ajili ya usawazishaji wa tahajia na maendeleo mapana ya NLP ya Kiamazigh. Kwa kuchanganya maandishi yanayozalishwa na watumiaji na yale yaliyosawazishwa na wataalamu, inanasa tofauti halisi ya tahajia huku ikitoa benchmark thabiti kwa kazi za usawazishaji na tafsiri.

Tathmini kwa kutumia LLM za kisasa ilionyesha kuwa Gemini-2.5-Pro inafikia usahihi bora wa usawazishaji na ufunikaji thabiti zaidi wa kifonolojia, ikithibitisha kuwa modeli za msingi zinaweza kujumlisha kwa mazingira yenye rasilimali chache lakini bado zinakabiliwa na changamoto za ugeminishaji na utofautishaji wa mkazo.

Zaidi ya mchango wake wa kimaandishi, DATASHI inaweka msingi unaoweza kupanuka kwa nyongeza za modi nyingi—hasa upatanishi wa usemi na uundaji wa modeli za matamshi. Kazi ya baadaye itapanua korasi kwa data ya usemi wa kusoma, kuboresha modeli za lugha nyingi kwenye maandishi yaliyosawazishwa, na kuunganisha DATASHI katika benchmark za Kiamazigh mtambuka. Kwa pamoja, hatua hizi zinalenga kuendeleza usawa wa rasilimali na tathmini inayoweza kurudiwa kwa lugha za Kiamazigh.

## 8. Taarifa ya Kimaadili

Washiriki wote walitoa ridhaa ya kufahamishwa kabla ya ushiriki. Ushiriki ulikuwa wa hiari, na wachangiaji walifahamishwa kuhusu malengo ya utafiti kabla ya ukusanyaji wa data. Hakuna data binafsi zilizokusanywa. Korasi inaheshimu faragha ya wazungumzaji, uwakilishaji wa kitamaduni, na anuwai ya lugha. Data na skripti zitatolewa kwa uwazi kwa ajili ya utafiti unaoweza kurudiwa, kwa kufuata Mkataba wa Maadili wa LREC na kuhakikisha maendeleo ya kuwajibika, yanayozingatia jamii ya rasilimali za lugha za Tashlhiyt.

Wakati wa majaribio ya awali, tuliona kwamba LLM kadhaa mara kwa mara zilileta herufi ambazo hazijajumuishwa katika orodha ya tahajia iliyobainishwa katika ingizo, kama vile č au š. Kwa sababu matokeo kama hayo yanakiuka seti ya herufi iliyofafanuliwa wazi na yanaakisi kanuni za tahajia nje ya wigo wa kazi ya usawazishaji, yalitengwa kutoka kwenye uchambuzi wa makosa ulioripotiwa katika makala hii.

## Maelezo

1 Tifinagh ni alfabeti ya asili ya kale ya Amazigh inayotumika kuandika lugha za kisasa za Amazigh, iliyopitishwa rasmi nchini Morocco kwa tahajia sanifu.

2 Rasilimali zote zilizotumika katika utafiti huu—ikiwemo seti kamili ya data (jozi 5,000 za sentensi na kikundi kidogo cha 1,500 kilichosanifishwa), msimbo wa utayarishaji na tathmini, na maandishi kamili ya ingizo—zinapatikana kwa umma katika https://github.com/Nasseredd/datashi ili kusaidia uwazi na uwezo wa kurudiwa.

## 9. Marejeo

Gilles Adda, Laurent Besacier, Sebastian Stüker, and Daan van Esch. 2022. Towards open multimodal corpora for low-resource languages. In Proceedings of the 13th Language Resources and Evaluation Conference (LREC).

Mistral AI. 2024. Mistral-large-instruct-2411 (123b parameters) [model card]. https://huggingface.co/mistralai/Mistral-Large-Instruct-2411. Accessed: 2025-10-25.

Brahim Ait Laaguid and Azeddine Khaloufi. 2023. Amazigh language use on social media: An exploratory study. Jurnal Arbitrer, 10(1):24–34. Accessed: 2025-10-25.

Youssef Aït Ouguengay and Aïcha Bouhjar. 2010. For standardised Amazigh linguistic resources. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Oussama Akallouch, Mohammed Akallouch, and Khalid Fardousse. 2025. Advances in amazigh language technologies: A comprehensive survey across processing domains. Information, 16(7):600.

Ahmad Al-Sallab, Wael Salloum, and Nizar Habash. 2018. Arabic dialect normalization for improved nlp performance. In Proceedings of the LREC 2018 Workshop on Arabic NLP, pages 47–55, Miyazaki, Japan.

Samir Amri and Lahbib Zenkouar. 2017. Coupling an annotated corpus and a lexicon for amazigh pos tagging. Journal of Mobile Multimedia, 13(3&4):222–232.

Antonios Anastasopoulos, Peng Qi, and Graham Neubig. 2023. Large multilingual models for low-resource languages: Capabilities and limitations. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (ACL), pages 10245–10258, Toronto, Canada.

Anthropic. 2025. Introducing claude sonnet 4.5. https://www.anthropic.com/news/claude-sonnet-4-5. Accessed: 2025-10-25.

Fadoua Ataa Allah and Siham Boulaknadel. 2012. Natural language processing for amazigh language: Challenges and future directions. In Workshop on Language Technology for Normalisation of Less-Resourced Languages (SALTMIL8/AfLaT2012), Rabat, Morocco.

Karim Bensoukas. 2009. The loss of negative verb morphology in tashlhit: A variation approach. Asinag, (2):89–110. Accessed: 2025-10-25.

Laurent Besacier, Etienne Barnard, Alexey Karpov, and Tanja Schultz. 2014. Automatic speech recognition for under-resourced languages: A survey. Speech Communication, 56:85–100.

Alan W. Black. 2019. Cmu wilderness multilingual speech dataset. In Proceedings of ICASSP 2019.

Aicha Bouhjar. 2008. Amazigh language terminology in morocco or management of a "multidimensional" variation. In Proceedings of the Sixth International Conference on Language Resources and Evaluation (LREC'08), Marrakech, Morocco. European Language Resources Association (ELRA).

Fatima Boukhris, Abdallah Boumalk, El Houssaïn El Moujahid, and Hamid Souifi. 2008. La nouvelle grammaire de l'amazighe. Institut Royal de la Culture Amazighe, Rabat, Morocco. Accessed: 2025-10-25.

Siham Boulaknadel. 2018. Sociolinguistic patterns and orthographic practices in online amazigh communication. Revue des Études Amazighes, 12:45–59.

Salem Chaker. 2019. Syntaxe. Encyclopédie berbère, 43:7644–7655. Accessed: 2025-10-25.

Salem Chaker and Anissa Sellès. 2016. Writing and rewriting amazigh/berber identity: Orthographies and language ideologies. Writing Systems Research, 8(1):1–18.

Mark Gales, Kate Knill, Anton Ragni, and Santosh Rath. 2014. Speech recognition and keyword spotting for low-resource languages: Babel project overview. In Proceedings of SLTU 2014.

Rezaul Haque and Bonaventure Dossou. 2021. Low-resource text normalization for african languages: A case study on wolof and hausa. In Proceedings of the AfricaNLP Workshop at EACL, pages 120–129.

Abdellah Idhssaine. 2023. A critical review of the sociolinguistics of the amazigh language in morocco: Documentation, teaching, and officialization. Langues et Littératures, 28:179–201.

Fodil Kessai. 2018. Élaboration d'un dictionnaire électronique de berbère. Ph.D. thesis, Institut National des Langues et Civilisations Orientales. Accessed: 2025-10-25.

Otman Maarouf. 2025. Amazigh linguistic dataset: Part-of-speech tagging, named entity recognition, and parallel corpus (tifinagh-english).

Aman Madaan, Abhilasha Suresh, and Graham Neubig. 2023. Prompting Large Language Models for text normalization in low-resource settings. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 13012–13025, Singapore.

Kamal Nait Zerad. 2011. Mémento grammatical et orthographique de berbère : Kabyle – Chleuh - Rifain, 1 edition. Éditions L'Harmattan, Paris. Accessed: 2025-10-25.

OpenAI. 2025. Introducing gpt-5. https://openai.com/index/introducing-gpt-5/. Accessed: 2025-10-25.

Said Oussou. 2021. Amazigh language morphology: Examples from tashlhiyt in ayt hdidou. Lingua. Language and Culture, 1:212–224.

Tomas Riad. 2022. The secret morphology of tashlhiyt berber. Brill's Journal of Afroasiatic Languages and Linguistics, 14(2):273–307.

Rachid Ridouane. 2014. Tashlhiyt berber. Journal of the International Phonetic Association, 44(2):207–221.

Tanja Schultz. 2002. Globalphone: A multilingual speech and text database developed at karlsruhe university. In Proceedings of the International Conference on Spoken Language Processing (ICSLP).

Dris Soulaimani. 2016. Becoming amazigh: Standardisation, purity, and questions of identity. The Journal of North African Studies, 21(3):485–500.

Qwen Team. 2025. Qwen3-max: Just scale it.

Yi Zhang, Rob van der Goot, and Barbara Plank. 2023. Universal text normalization for low-resource languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 12456–12468, Singapore.
