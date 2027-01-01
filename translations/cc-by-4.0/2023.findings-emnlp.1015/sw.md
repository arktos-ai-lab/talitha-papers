> Machine translation (sw) of "T-Projection: High Quality Annotation Projection for Sequence Labeling Tasks" by Iker García-Ferrero, Rodrigo Agerri, German Rigau, https://aclanthology.org/2023.findings-emnlp.1015/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## T-Projection: Makadirio ya Ufafanuzi wa Ubora wa Juu kwa Kazi za Kuweka Lebo za Mfuatano

Iker García-Ferrero, Rodrigo Agerri, German Rigau

**Taasisi**  
Iker García-Ferrero  
Rodrigo Agerri  
German Rigau  
HiTZ Center - Ixa, University of the Basque Country UPV/EHU  


## Muhtasari

Kwa kukosekana kwa data iliyo na lebo inayopatikana kwa urahisi kwa kazi na lugha fulani ya kuweka lebo za mfuatano, makadirio ya ufafanuzi yamependekezwa kama mojawapo ya mikakati inayowezekana ya kuzalisha data iliyofafanuliwa kiotomatiki. Makadirio ya ufafanuzi mara nyingi yamefafanuliwa kama kazi ya kuhamisha, kwenye korasi sambamba, lebo zinazohusiana na kipindi fulani katika lugha chanzo hadi kwenye kipindi chake sambamba katika lugha lengwa. Katika makala hii tunawasilisha T-Projection, mbinu mpya ya makadirio ya ufafanuzi inayotumia modeli kubwa za lugha zilizofunzwa awali za maandishi-kwa-maandishi na teknolojia ya kisasa ya tafsiri ya mashine. T-Projection inagawanya kazi ya makadirio ya lebo katika kazi ndogo mbili: (i) Hatua ya uzalishaji wa wagombea, ambapo seti ya wagombea wa makadirio kwa kutumia modeli ya T5 ya lugha nyingi inazalishwa na, (ii) hatua ya uteuzi wa wagombea, ambapo wagombea waliozalishwa wanaorodheshwa kulingana na uwezekano wa tafsiri. Tulifanya majaribio kwenye kazi za ndani na za nje katika lugha 5 za Kihindi-Kiulaya na lugha 8 za Afrika zenye rasilimali chache. Tunaonyesha kwamba T-projection inazidi mbinu za awali za makadirio ya ufafanuzi kwa kiasi kikubwa. Tunaamini kwamba T-Projection inaweza kusaidia kupunguza kiotomatiki ukosefu wa data zoezi za ubora wa juu kwa kazi za kuweka lebo za mfuatano. Msimbo na data zinapatikana kwa umma.

## 1 Utangulizi

Utendaji wa mbinu za ujifunzaji wa mashine zinazosimamiwa kwa Uchakataji wa Lugha Asilia, zikiwemo modeli za kina za neva za hali ya juu (Devlin et al., 2019; Conneau et al., 2020; Xue et al., 2021; Zhang et al., 2022), unategemea sana upatikanaji wa data zoezi zilizofafanuliwa kwa mikono. Aidha, modeli zinazosimamiwa zinaonyesha kupungua kwa kiasi kikubwa kwa utendaji zinapotathminiwa katika mazingira ya nje ya kikoa (Liu et al., 2021). Hii ina maana kwamba kupata matokeo bora kungehitaji kuzalisha kwa mikono data zilizofafanuliwa kwa kila kikoa cha matumizi na lugha, kazi isiyowezekana kwa gharama ya kifedha na juhudi za kibinadamu. Kwa matokeo hayo, kwa lugha nyingi duniani kiasi cha data zilizofafanuliwa kwa mikono kwa kazi nyingi za mkondo wa chini hakipo kabisa (Joshi et al., 2020).

p01-01.png

Kielelezo cha 1: Mbinu ya hatua mbili ya T-Projection ya kukadiria ufafanuzi wa kuweka lebo za mfuatano kati ya lugha.

Kuibuka kwa modeli za lugha ya lugha nyingi (Devlin et al., 2019; Conneau et al., 2020) kunaruhusu uhamishaji wa kati ya lugha bila mifano ya mafunzo. Modeli iliyofanyiwa urekebishaji mzuri kwa lugha moja, kwa kawaida Kiingereza, inaweza kutumika moja kwa moja kwa lugha nyingine lengwa. Hata hivyo, matokeo bora yanaweza kupatikana kwa kutafsiri kwa mashine data zoezi kutoka Kiingereza hadi lugha lengwa au, kinyume chake, kutafsiri data za majaribio kutoka lugha lengwa hadi Kiingereza (Hu et al., 2020; Artetxe et al., 2023).

Kazi za kuweka lebo kwa mfuatano, ambazo zinahusisha ufafanuzi wa kiwango cha kipindi, zinahitaji hatua ya ziada inayoitwa makadirio ya ufafanuzi. Hatua hii inahusisha kutambua, katika sentensi iliyotafsiriwa, mlolongo wa maneno unaolingana na vipindi vilivyowekewa lebo katika maandishi ya chanzo (Yarowsky et al., 2001; Ehrmann et al., 2011). Kazi nyingi zilizochapishwa hapo awali kwenye mstari huu wa utafiti zinachunguza matumizi ya upatanishi wa maneno (Ehrmann et al., 2011). Hata hivyo, mbinu za makadirio zinazotegemea upatanishi wa maneno zimepata matokeo mchanganyiko kwani mara nyingi hutoa makadirio ya ufafanuzi yasiyo kamili, yasiyo sahihi au yanayokosekana (García-Ferrero et al., 2022). Hii inatokana na ukweli kwamba upatanishi wa maneno unakokotolewa kwa msingi wa neno kwa neno kwa kutumia matukio ya pamoja ya maneno au ufanano kati ya uwakilishi wa vekta za maneno. Yaani, bila kuzingatia vipindi vilivyowekewa lebo au kategoria zinazopaswa kukadiriwa. Mbinu nyingine pia zimependekezwa, kama vile uboreshaji wa modeli za lugha katika kazi ya makadirio ya vipindi (Li et al., 2021), kutafsiri vipindi vilivyowekwa lebo kwa kujitegemea na sentensi (Zhou et al., 2022) au kujumuisha vialamisho wakati wa hatua ya tafsiri ya mashine (Chen et al., 2023). Hata hivyo, makadirio ya ufafanuzi kiotomatiki bado ni changamoto ya wazi na ngumu.

Katika makala hii tunawasilisha T-Projection, mbinu mpya ya kukadiria kiotomatiki ufafanuzi wa kuweka lebo za mfuatano kati ya lugha. Mbinu yetu inaonyeshwa na Kielelezo 1. Tunagawanya kazi ya makadirio ya ufafanuzi katika hatua mbili. Kwanza, tunatumia modeli ya maandishi-kwa-maandishi ya mT5 (Xue et al., 2021) kuzalisha seti ya wagombea wa makadirio katika sentensi lengwa kwa kila kategoria iliyowekwa lebo katika sentensi chanzi. Hatua hii inatumia kategoria zilizowekwa lebo pamoja na uwezo wa kati ya lugha wa modeli kubwa za lugha nyingi zilizofunzwa awali. Pili, tunapanga wagombea kulingana na uwezekano wa kuzalishwa kama tafsiri ya vipindi chanzi. Tunatumia modeli za MT za hali ya juu za M2M100 (Fan et al., 2021) na NLLB200 (Costa-jussà et al., 2022) kukokotoa uwezekano wa tafsiri (Vamvas na Sennrich, 2022).

Tunafanya tathmini ya ndani kwenye kazi tatu tofauti, Uchimbaji wa Malengo ya Maoni (OTE), Utambuzi wa Huluki zenye Majina (NER) na Uchimbaji wa Hoja (AM), na lugha lengwa tano tofauti (Kifaransa, Kijerumani, Kiitaliano, Kirusi na Kihispania). Katika tathmini hii tunalinganisha makadirio ya lebo yanayozalishwa na mifumo mbalimbali na ufafanuzi uliokadiriwa kwa mikono. Kwa wastani, T-Projection inaboresha mbinu za sasa za hali ya juu za ukadiriaji wa ufafanuzi kwa zaidi ya pointi 8 katika alama ya F1, jambo ambalo linawakilisha mruko mkubwa wa ubora juu ya mbinu za awali za ukadiriaji wa lebo. Zaidi ya hayo, tulifanya tathmini ya kazi halisi ya NER ikihusisha lugha nane za Afrika zenye rasilimali chache. Katika tathmini hii ya kazi ya mtiririko wa chini, T-Projection ilizidi mbinu nyingine za ukadiriaji wa ufafanuzi kwa pointi 3.6 katika alama ya F1.

## 2 Usuli

Ingawa mbinu nyingi za awali za ukadiriaji wa ufafanuzi zinategemea matumizi ya upatanishi wa maneno, mbinu nyingine pia zimechunguzwa.

## 2.1 Mbinu za upatanishi wa maneno

Ehrmann et al. (2011) wanatumia upatanishaji wa kitakwimu wa virai ili kukadiria lebo za Kiingereza za korasi yenye ulinganifu mwingi katika lugha lengwa. Badala ya kutumia lebo za kipekee, Wang na Manning (2014) wanakadiria matarajio ya modeli kwa lengo la kuwezesha uhamishaji wa kutokuwa na uhakika wa modeli katika lugha mbalimbali. Ni et al. (2017) wanalenga kuchuja data ya ubora mzuri iliyokadiriwa kwa lebo kutoka kwa datataka kwa kupendekeza seti ya heuristiki. Kazi nyingine zimependekeza kutumia upatanishaji wa maneno unaozalishwa na Giza++ (Och na Ney, 2003) ili kukadiria data yenye lebo inayolingana kutoka lugha nyingi hadi katika lugha lengwa moja (Agerri et al., 2018). Fei et al. (2020) wanatumia uwezekano wa upatanishaji wa neno uliokokotolewa na FastAlign (Dyer et al., 2013) na usambazaji wa tagi za POS za maneno ya chanzo na lengwa ili kukadiria kutoka korasi chanzo hadi katika korasi iliyotafsiriwa kwa mashine ya lugha lengwa. Hatimaye, García-Ferrero et al. (2022) wanapendekeza mbinu ya kukadiria ufafanuzi inayotegemea tafsiri ya mashine na upatanishaji wa maneno unaotegemea Transformer, AWESOME (Dou na Neubig, 2021), ili kukadiria seti za data kiotomatiki kutoka Kiingereza hadi lugha nyingine.

## 2.2 Mbinu nyingine za kukadiria

Kuhusiana na mbinu za kukadiria ambazo hazitumii upatanishaji wa maneno, Jain et al. (2019) kwanza wanazalisha orodha ya wagombea wa kukadiriwa kwa kutumia ufanano wa tahajia na kifonetiki. Wanachagua mgombea anayelingana vyema zaidi kulingana na takwimu za usambazaji zinazotokana na seti ya data. Xie et al. (2018) wanapendekeza mbinu ya kutafuta tafsiri za maneno kulingana na upachikaji wa maneno wa lugha mbili. Li et al. (2021) wanatumia modeli ya XLM-RoBERTa (Conneau et al., 2020) iliyofunzwa kwa sehemu ya chanzo iliyowekewa lebo ya korasi sambamba ili kuweka lebo kwenye sehemu lengwa ya korasi. Kisha wanafunza modeli mpya iliyoboreshwa kwa sehemu zote mbili zilizowekewa lebo. Zhou et al. (2022) kwanza wanabadilisha mfuatano uliowekewa lebo kwa kipashio msingi cha kishikilia nafasi katika sentensi ya chanzo. Pili, wanatafsiri kando sentensi yenye vishikilia nafasi na vipindi vilivyowekewa lebo kuwa sentensi lengwa. Mwishowe, wanabadilisha vishikilia nafasi katika sentensi iliyotafsiriwa kwa tafsiri ya vipindi vilivyowekewa lebo. Chen et al. (2023) kwa pamoja wanafanya tafsiri na makadirio kwa kuingiza alama maalum kuzunguka vipindi vilivyowekewa lebo katika sentensi ya chanzo. Ili kuboresha usahihi wa tafsiri na kupunguza vizalia vya tafsiri, wanarekebisha kwa kina modeli ya tafsiri kwa kutumia seti ya data sintetiki ya ulinzi wa lebo.

Kwa muhtasari, kazi za awali hazitumii taarifa zote zinazopatikana wakati wa kufanya makadirio ya ufafanuzi. Kwa mfano, modeli za upatanishaji wa maneno hazizingatii vipindi vilivyo na lebo na kategoria zake wakati wa uzalishaji wa upatanishaji. Badala yake, wanategemea tu taarifa kuhusu matukio ya pamoja ya maneno au ufanano kati ya uwakilishi wa maneno. Mbinu hizo zinazotegemea MT kuzalisha sehemu lengwa ya korasi sambamba zinapuuza maarifa ya ziada ambayo modeli ya MT huiweka katika msimbo. Zaidi ya hayo, mbinu zinazotumia modeli za MT kwa tafsiri na makadirio mara nyingi huleta vizalia vya tafsiri, ambavyo vinaweza kuathiri ubora na usahihi wa makadirio. Kinyume chake, mbinu yetu ya T-Projection hutumia vipindi vilivyo na lebo na kategoria zake pamoja na uwezekano wa tafsiri ili kutoa makadirio ya ufafanuzi ya ubora wa juu.

## 3 T-Projection

Kwa kuzingatia sentensi chanzo ambamo tuna mfuatano wa maneno yaliyo na lebo ya darasa, na sentensi yake sambamba katika lugha lengwa, tunataka kukadiria lebo kutoka chanzo hadi lengwa. Kama inavyoonyeshwa katika Kielelezo 1, T-Projection inatekeleza hatua kuu mbili. Kwanza, seti ya wagombea wa makadirio katika sentensi lengwa inatolewa kwa kila mfuatano ulio na lebo katika sentensi chanzi. Pili, kila mgombea wa makadirio anapangwa kwa kutumia modeli ya tafsiri ya mashine. Kwa usahihi zaidi, wagombea wanapimwa kwa kuzingatia uwezekano wa kuzalishwa kama tafsiri ya mifuatano yenye lebo ya chanzo. Wakati hatua ya uzalishaji wa wagombea inatumia vipindi vyenye lebo na kategoria zake katika sentensi chanzi pamoja na uwezo wa kati ya lugha wa zero-shot wa modeli kubwa za lugha nyingi zilizofunzwa awali, hatua ya uteuzi wa wagombea inatumia teknolojia ya kisasa ya MT kutafuta wagombea hao wa makadirio wanaounda tafsiri bora kwa kila kipindi chenye lebo cha chanzo. Kama inavyoonyeshwa na tathmini yetu ya kitaalamu katika Sehemu za 5 na 6, tunaamini kwamba mbinu hizi mbili zinatumia taarifa na maarifa yaliyopo kutoka kwa maandishi yaliyo na ufafanuzi na modeli za lugha, hivyo kutuwezesha kupata makadirio bora ya ufafanuzi. Hatua hizi mbili zinaelezewa kwa kina katika vifungu vidogo viwili vifuatavyo.

p03-01.png

Kielelezo 2: Kielelezo cha hatua ya uzalishaji wa wagombea. Kwa kila lebo, tunazalisha seti ya wagombea wanaowezekana.

## 3.1 Uzalishaji wa Wagombea

Wakati wa kujaribu kukadiria mfuatano wenye lebo kutoka kwa baadhi ya data chanzi hadi kwenye seti yake ya data lengwa sambamba, tungetarajia chanzi na lengwa zote ziwe na idadi sawa ya mfuatano wenye lebo ya kategoria ileile. Kwa mfano, tukiwa na sentensi chanzi ya Kiingereza "<Person>Obama</Person> went to <Location>New York</Location>" na sentensi yake lengwa sambamba ya Kihispania isiyo na lebo "Obama fue a Nueva York", tungetarajia kupata huluki zilezile mbili (mtu na eneo) katika sentensi lengwa. Ili kutatua kazi ya uzalishaji wa wagombea, tunafanyia marekebisho laini modeli ya mT5 ya maandishi-kwa-maandishi (Xue et al., 2021) kwa kutumia kiolezo cha ingizo cha mtindo wa tagi ya HTML (Huang et al., 2022). Kama inavyoonyeshwa na Kielelezo 2, ingizo linajumuisha kuunganisha sentensi isiyo na lebo ikifuatiwa na orodha ya tagi ("<Category>None</Category>") zenye kategoria ya kila kipindi chenye lebo ambacho tunatarajia kupata katika sentensi. Ikiwa vipindi viwili au zaidi vinashiriki kategoria ileile basi tunaongeza tagi mara nyingi kadiri vipindi vinavyotarajiwa kuwa na kategoria hiyo.

Tofauti na Huang et al. (2022), hatusimbi tagi kwa kila kategoria kama vipashio msingi maalum. Badala yake, tunazieleza kwa maneno kategoria (yaani PER->Person) na kutumia uwakilishi wa vipashio msingi ambao tayari upo kwenye modeli. Tunatarajia kwamba, kutokana na mafunzo ya awali ya uundaji wa lugha, T5 itakuwa na uwakilishi mzuri wa semantiki wa kategoria kama vile Mtu, Mahali, Dai, n.k.

p04-01.png

Kielelezo 3: Uteuzi wa wagombea: wagombea wanapimwa alama kulingana na uwezekano wa kuzalishwa kama tafsiri ya mifuatano iliyowekwa lebo awali.

Kama Kielelezo 2 kinavyoonyesha, tunaboresha mT5 kwa seti ya data ya chanzo iliyo na lebo. Tunafunza modeli kuchukua nafasi ya kipashio msingi None kwa mfuatano wa maneno katika sentensi ya ingizo inayolingana na kategoria hiyo. Tunatumia hasara ya Msalaba-Entropi kwa mafunzo.

Wakati wa makisio, tunaweka lebo kwenye sentensi lengwa ambazo ni tafsiri sambamba za sentensi za chanzo. Kwa vile chanzo kinatuambia ni vipindi vingapi vilivyo na lebo tunapaswa kupata katika lengwa, tunatumia lebo za sentensi ya chanzo inayolingana ili kuunda maingizo. Kwa maneno mengine, lengo letu ni kuweka lebo kwenye tafsiri sambamba za sentensi tulizotumia kwa mafunzo. Tunachukua fursa ya uwezo wa kati ya lugha wa mT5 wa bila mifano ili kuhamisha lebo kutoka sentensi ya chanzo kwenda sentensi ya lengo. Vipashio msingi vya matokeo vinazalishwa kwa namna ya kujirejelea. Tunatumia usimbuaji wa utafutaji wa boriti kwa mihimili 100 ili kuzalisha wagombea 100 kwa kila tagi ya pembejeo.

## 3.2 Uteuzi wa Wagombea

Kama inavyoonyeshwa katika Kielelezo 3, wagombea wote waliozalishwa wamepangwa kwa kategoria. Kwa maneno mengine, ikiwa hatua ya awali imezalisha vipindi vingi vilivyo na kategoria sawa (yaani, maeneo mawili katika sentensi) basi wagombea wote wamejumuishwa katika seti moja. Zaidi ya hayo, wagombea wote ambao si mfuatano mdogo wa sentensi ya pembejeo huchujwa na kuondolewa.

Kwa kila kipindi chenye lebo katika sentensi chanzi, tunapanga wagombea wote wa makadirio wanaoshiriki kategoria sawa na kipindi chanzi kwa kutumia uwezekano wao wa tafsiri (unaojulikana pia kama usawa wa tafsiri) ambao umepatikana kwa kutumia modeli za MT za M2M100 (Fan et al., 2021) au NLLB200 (Costa-jussà et al., 2022) zilizofunzwa awali na maktaba ya NMTScore (Vamvas na Sennrich, 2022). Hivyo, kwa kuzingatia kipindi cha chanzo A na mgombea B, uwezekano wa tafsiri unakokotolewa kama ifuatavyo (Vamvas na Sennrich, 2022):

p04-02.png

Uwezekano wa tafsiri umesanifishwa:

p04-03.png

Kwa vile uwezekano wa tafsiri unatofautiana kulingana na mwelekeo wa tafsiri, alama zinalinganishwa kwa kukokotoa alama za pande zote mbili za tafsiri na kuzipatia wastani:

p04-04.png

Hatimaye, kwa kila kipindi kilichowekwa lebo katika sentensi ya chanzo, tunachagua mgombea katika lengwa mwenye uwezekano mkubwa zaidi wa tafsiri. Mara tu mgombea anapochaguliwa, mgombea huyo, na mwingine yeyote anayepishana naye, huondolewa kutoka kwenye seti ya wagombea wanaowezekana. Kwa njia hii tunazuia kumpa mgombea yuleyule katika lengwa kwa vipindi viwili tofauti katika chanzo.

## 4 Mpangilio wa Majaribio

Ili kutathmini mbinu yetu, tunafanya tathmini za ndani na za nje.

Tathmini ya ndani: Tunachagua seti kadhaa za data ambazo zimepangwa kwa mikono kutoka Kiingereza hadi lugha mbalimbali lengwa. Ufafanuzi wa kwa mikono unatumika kutathmini na kulinganisha T-Projection kuhusiana na modeli za awali za kisasa za makadirio ya lebo. Matokeo yanaripotiwa kwa kukokotoa alama ya F1 ya kawaida inayotumika kwa uwekaji lebo kwenye mfuatano (Tjong Kim Sang, 2002) kwa lengo la kutathmini ubora wa makadirio yaliyozalishwa kiotomatiki kuhusiana na yale ya kwa mikono.

Tathmini ya nje: Katika tathmini hii tunapima uwezo wa T-Projection kuzalisha data zoezi kiotomatiki kwa kazi za uwekaji lebo kwenye mfuatano, NER katika kisa hiki hususa. Mchakato unaanza kwa kutumia mfumo wa tafsiri ya mashine NLLB200 (Costa-jussà et al., 2022) kutafsiri data kutoka Kiingereza hadi lugha 8 za Afrika zenye rasilimali chache. Kisha tunakadiria lebo kutoka Kiingereza hadi kwenye lugha lengwa husika. Seti za data zilizozalishwa kiotomatiki kisha zinatumika kufunza modeli za NER, ambazo zinatathminiwa kwa kutumia seti ndogo ya majaribio iliyofafanuliwa kwa mikono. Utaratibu huo huo unafanywa na modeli nyingine za kisasa za makadirio ya lebo. Ulinganisho wa matokeo yaliyopatikana unaripotiwa kwa mujibu wa alama ya F1.

p05-01.png

Kielelezo 4: Kazi za kuweka lebo za mfuatano katika majaribio yetu

## 4.1 Seti za Data

Seti za data zilizotumika zinalingana na kazi tatu za kuweka lebo za mfuatano ambazo zinaonyeshwa na Kielelezo 4.

Uchimbaji wa Lengo la Maoni (OTE) Kwa kuzingatia mapitio, kazi ni kugundua usemi wa kiisimu unaotumika kurejelea huluki iliyopitiwa. Tunatumia seti za data za Kiingereza za SemEval 2016 za Uchambuzi wa Hisia unaozingatia Kipengele (ABSA) (Pontiki et al., 2014). Zaidi ya hayo, kwa tathmini pia tulitumia matoleo sambamba ya Kihispania, Kifaransa na Kirusi yaliyozalishwa kupitia tafsiri ya mashine na makadirio ya mwongozo ya lebo (García-Ferrero et al., 2022).

Utambuzi wa Huluki zenye Majina (NER) Kazi ya NER inahusisha kugundua huluki zenye majina na kuziainisha kulingana na baadhi ya kategoria zilizofafanuliwa awali. Tunatumia seti ya data sambamba ya NER ya Kiingereza, Kihispania, Kijerumani, na Kitaliano (Agerri et al., 2018) inayotokana na data ya Europarl (Koehn, 2005). Ufafanuzi wa mwongozo kwa lugha 4 ulitolewa kwa kufuata miongozo ya CoNLL 2003 (Tjong Kim Sang, 2002). Katika tathmini ya nje, tunatumia MasakhaNER 2.0 (Adelani et al., 2022), seti ya data ya NER iliyofafanuliwa na binadamu kwa lugha 20 za Afrika.

Uchimbaji wa Hoja (AM) Katika seti ya data ya Kiingereza ya AbstRCT aina mbili za vipengele vya hoja, Madai na Misingi ya hoja, zimefafanuliwa kwenye maandiko ya kimatibabu na kisayansi yaliyokusanywa kutoka hifadhidata ya MEDLINE (Mayer et al., 2020). Kwa tathmini tulitumia kisawe chake sambamba cha Kihispania ambacho kilizalishwa kufuatia toleo lililorekebishwa la mbinu iliyoelezwa hapo juu kwa OTE (Yeginbergenova na Agerri, 2023). Tofauti na NER na OTE, mfuatano katika kazi ya AM unajumuisha vipindi virefu sana vya maneno, mara nyingi vikijumuisha sentensi nzima. Tunatumia mgawanyo wa Neoplasm.

## 4.2 Misingi ya Ulinganisho

Tunafanya majaribio na mifumo 4 tofauti ya upatanishi wa maneno. Mifumo miwili ya kitakwimu, Giza++ (Och na Ney, 2003) na FastAlign (Dyer et al., 2013), inayotumika sana katika uwanja huu. Pia tunatathmini mifumo miwili inayotegemea Transformer, SimAlign (Jalili Sabet et al., 2020) na AWESOME (Dou na Neubig, 2021), ambayo hutumia modeli za lugha nyingi zilizofunzwa awali kuzalisha upatanishi. Kama waandishi wanavyopendekeza, tunatumia BERT ya lugha nyingi (mBERT) (Devlin et al., 2019) kama uti wa mgongo. Tulifanya majaribio ya modeli tofauti kama uti wa mgongo bila uboreshaji wa utendaji (tazama Kiambatisho C). Tunatumia mifumo hii minne kukokotoa upatanishi wa maneno kati ya sentensi chanzi na sentensi lengwa na kuzalisha makadirio ya lebo kwa kutumia algoriti iliyochapishwa na García-Ferrero et al. (2022).

Pia tunafanya majaribio na EasyProject (Chen et al., 2023), mfumo ambao kwa pamoja hufanya tafsiri na makadirio kwa kuingiza vialamisho maalum kuzunguka vipindi vilivyowekwa lebo katika sentensi chanzi. Kwa kuwa modeli hii inazalisha tafsiri zake yenyewe, kwa hiyo haifai kwa tathmini ya ndani, ndiyo sababu tuliitumia tu kwa tathmini ya nje.

Tulitekeleza misingi miwili ya ziada ya ulinganisho. Katika msingi wa kwanza, kwa kuchochewa na Li et al. (2021), tunatumia modeli ya XLM-RoBERTa (Conneau et al., 2020) yenye vigezo bilioni 3 (idadi sawa ya vigezo kama modeli ya mT5 tunayotumia katika T-Projection) ikiwa na safu ya uainishaji wa kipashio msingi (safu ya mstari) juu ya kila uwakilishi wa kipashio msingi. Tunafunza modeli katika seti ya data ya chanzo iliyowekewa lebo na tunabashiri huluki katika sentensi lengwa zilizotafsiriwa. Msingi wa pili unatumia mbinu ya tafsiri ya kipindi iliyochochewa na Zhou et al. (2022). Tunatafsiri vipindi vilivyowekewa lebo katika sentensi ya chanzo kwa kutumia modeli ya M2M100 yenye vigezo bilioni 12 iliyofunzwa awali na tunavilinganisha na kipindi kinacholingana katika sentensi lengwa. Kwa mfano, tukiwa na sentensi ya chanzo iliyowekewa lebo "I love <Location> New York </Location>." na sentensi lengwa "Me encanta Nueva York", tunatafsiri kipindi New York katika lugha lengwa, na kusababisha kipindi kilichotafsiriwa Nueva York ambacho kisha kinalinganishwa katika sentensi lengwa. Tunatumia utafutaji wa boriti kuzalisha tafsiri 100 zinazowezekana, na tunachagua ile inayowezekana zaidi inayolingana na sentensi lengwa.

## 4.3 Mpangilio wa Modeli

Tunatumia mT5 yenye vigezo bilioni 3 iliyofunzwa awali (Xue et al., 2021) kwa hatua ya uzalishaji wa wagombea huku wagombea wakichaguliwa kwa kutumia modeli ya tafsiri ya mashine ya M2M100 yenye vigezo bilioni 12 (Fan et al., 2021). Katika kesi ya MasakhaNER, kwa kuwa si lugha zote zimejumuishwa katika M2M100, tuliamua kutumia modeli ya NLLB200 (Costa-jussà et al., 2022) yenye vigezo bilioni 3 badala yake, ambayo pia ilitumiwa na mbinu ya EasyProject (Chen et al., 2023). Modeli zote mbili za MT zinaonyesha utendaji unaolinganishwa. Kwa maelezo ya kina ya vigezo vya juu, ulinganisho wa utendaji wa T-Projection kwa kutumia modeli za ukubwa tofauti, na ulinganisho kati ya utendaji wa T-Projection kwa kutumia M2M100 na NLLB200, tafadhali rejea Kiambatisho.

## 5 Tathmini ya Ndani

Katika sehemu hii tunawasilisha seti ya majaribio ya kutathmini T-Projection kuhusiana na mbinu za kisasa za makadirio ya ufafanuzi. Pia tunachambua kando utendaji wa hatua za uzalishaji wa mgombea na uteuzi wa mgombea.

Kwa kazi ya OTE tunafunza T-Projection na XLM-RoBERTa kwa seti ya mafunzo ya Kiingereza ya ABSA 2016. Pia tunafunza mifumo minne ya upatanishi wa neno (bila kujumuisha SimAlign ambayo ni njia isiyosimamiwa) kwa kutumia seti ya mafunzo ya Kiingereza pamoja na tafsiri husika kama korasi sambamba. Tunaongeza data sambamba kwa sentensi 50,000 sambamba za nasibu kutoka ParaCrawl v8 (Esplà et al., 2019). Modeli zinatathminiwa kuhusiana na makadirio ya lebo yaliyofanywa kwa mikono yaliyozalishwa na García-Ferrero et al. (2022). Kwa kuwa seti ya data ya NER inayotegemea Europarl (Agerri et al., 2018) inatoa data ya majaribio pekee kwa kila lugha, T-Projection na XLM-RoBERTa zinafunzwa kwa kutumia seti kamili ya data ya Kiingereza ya CoNLL 2003 (Tjong Kim Sang, 2002) pamoja na data ya majaribio ya Europarl ya Kiingereza iliyo na lebo. Modeli za upatanishaji wa maneno nazo zinafunzwa kwa sentensi sambamba kutoka kwa data ya NER inayotegemea Europarl pamoja na sentensi sambamba 50,000 zilizotolewa kutoka Europarl v8 (Koehn, 2005). Tunatathmini modeli kwa kuzingatia ufafanuzi wa mikono uliotolewa na Agerri et al. (2018). Kuhusu Uchimbaji wa Hoja, tunatumia seti ya mafunzo ya Neoplasm kutoka seti ya data ya AbstRCT kufunza T-Projection na XLM-RoBERTa, tukiongeza tafsiri yake ya Kihispania kama korasi sambamba kwa mifumo ya upatanishaji wa maneno. Kwa kuwa hii ni korasi ya maandishi ya kimatibabu, korasi sambamba inakamilishwa kwa sentensi sambamba 50,000 kutoka WMT19 Biomedical Translation Task (Bawden et al., 2019). Tunatathmini modeli kwa kuzingatia lebo zilizokadiriwa kwa mikono na Yeginbergenova na Agerri (2023).

## 5.1 Ubora wa Ukadiriaji wa Ufafanuzi

Jedwali la 1 linaripoti matokeo ya seti za data zilizokadiriwa kiotomatiki zilizozalishwa na kila mbinu ya ukadiriaji kwa kuzingatia matoleo yaliyokadiriwa na binadamu ya seti hizo za data. Mifumo inayotegemea upatanishi wa maneno hupata matokeo mazuri kwa ujumla, hasa zile zinazotumia modeli za lugha, yaani, SimAlign na AWESOME. Hasa, AWESOME hupata matokeo mazuri kwa OTE na NER lakini duni sana katika AM. Ukaguzi wa mikono wa makadirio uligundua kuwa AWESOME inatatizika kupatanisha vibainishi na vihusishi ambavyo vimejumuishwa katika mfuatano mrefu.

XLM-RoBERTa-xl inaonyesha utendaji imara wa kati ya lugha bila mifano. Hata hivyo, seti za data zilizozalishwa zina ubora wa chini kuliko zile zilizozalishwa na mifumo ya upatanishi wa maneno. Matokeo ya mkabala wa Tafsiri ya Vipindi ni ya kukatisha tamaa kabisa, hasa wakati wa kushughulikia mfuatano mrefu wa kazi ya AM. Kutafsiri vipindi vilivyowekwa lebo kwa kujitegemea huzalisha tafsiri ambazo, katika hali nyingi, haziwezi kupatikana katika sentensi lengwa.

Mbinu yetu ya T-Projection inapata matokeo bora zaidi kwa kila kazi na lugha. Katika OTE, inashinda kila mbinu nyingine kwa zaidi ya pointi 2 katika alama ya F1 ikikokotolewa wastani katika lugha hizo tatu. Hii inapendekeza kwamba T-Projection inakadiria kwa uthabiti vipindi vilivyowekewa lebo kwenye data iliyotafsiriwa kwa mashine. Tathmini ya NER ni tofauti kidogo kwa sababu data sambamba ilitafsiriwa na wataalamu binadamu. Katika mazingira haya, T-Projection inaboresha kwa uwazi matokeo ya AWESOME kwa pointi 4.7, jambo ambalo linajumuisha mruko mkubwa katika ubora wa seti za data zilizozalishwa.

Licha ya ukweli kwamba mifumo ya upatanishi wa maneno imefunzwa kwa kutumia data mahususi ya kikoa cha Europarl, na kwamba data zoezi nyingi zilizotumika kwa T-Projection zinatoka kwenye seti ya data ya CoNLL-2003 (kikoa cha habari) pamoja na sentensi chache sana zilizo na maelezo (699) kutoka Europarl, T-Projection bado inapata kwa uwazi matokeo bora zaidi katika ukadiriaji wa lebo za NER. Hii inapendekeza kwamba mfumo wetu unaweza pia kutumika katika mazingira ya nje ya kikoa.

Mwishowe, T-Projection inapata alama za juu zaidi kwa jumla kwa Uchimbaji wa Hoja, jambo ambalo linamaanisha kwamba mbinu yetu ni nzuri hasa katika kukadiria mifuatano mirefu. Kwa hivyo, T-Projection inashinda modeli ya pili bora kwa pointi 9.4 katika alama ya F1. Kwa hakika, matokeo ya 96.0 ya F1 yaliyopatikana yanaonyesha kuwa T-Projection inakaribia kukadiria kwa usahihi mifano yote katika seti ya data.

p07-01.png

Jedwali 1: Alama za F1 za makadirio ya ufafanuzi katika kazi za OTE, NER na Uchimbaji wa Hoja.

Tukiangalia wastani katika kazi hizo tatu na lugha 5, T-Projection inaboresha kwa pointi 8.6 katika alama ya F1 matokeo ya mfumo wa pili bora, SimAlign. Matokeo haya yanawakilisha uboreshaji mkubwa juu ya mbinu zote za awali za makadirio ya ufafanuzi. Kwa ufahamu wetu wote, haya ni matokeo bora zaidi ya makadirio ya ufafanuzi yaliyochapishwa kwa uwekaji lebo wa mfuatano, kwa tofauti kubwa.

## 5.2 Jukumu la Wagombea

p07-02.png

Jedwali 2: Alama za F1 kwa mbinu tofauti za uzalishaji wa wagombea na uteuzi wa wagombea.

Tunafanya seti ya majaribio ili kupima umuhimu na utendaji wa kazi za uzalishaji wa wagombea na uteuzi wa wagombea. Kwanza, tunabadilisha mT5 na mbinu ya uzalishaji wa wagombea inayotegemea ngram. Tunazingatia kama vipindi vya wagombea kila ngram inayowezekana yenye ukubwa 1..urefu_wa_sentensi (yaani "Serves", "really", "good", "sushi", "Serves really"...). Jedwali la 2 linaonyesha kuwa mbinu hii inasababisha utendaji wa chini ikilinganishwa na mbinu yetu inayotumia mT5. Ngram zina kelele nyingi zaidi kuliko wagombea wanaozalishwa na mT5, nyingi zao zinafanana sana, na hii inafanya uteuzi wa mgombea sahihi kuwa kazi yenye changamoto zaidi. Hivyo, jaribio hili linathibitisha kuwa mbinu yetu ya uzalishaji wa wagombea wa mT5 ni muhimu ili kupata utendaji mzuri.

Pia tunabadilisha mbinu ya uteuzi wa mgombea na mgombea anayewezekana zaidi. Kwa maneno mengine, tunatumia tu boriti inayowezekana zaidi iliyozalishwa na mT5 kuweka lebo kwenye sentensi lengwa. Wakati wa kutumia mT5 peke yake, inapata matokeo ya ushindani, karibu na yale ya mifumo ya upatanishi wa maneno katika Jedwali la 1. Hata hivyo, utendaji wa wastani hushuka kwa pointi 9.2. Hii inathibitisha zaidi kwamba hatua zote za uzalishaji wa wagombea na uteuzi ni muhimu kwa mbinu ya T-Projection.

Katika jaribio la mwisho tunafafanua kikomo cha juu cha uteuzi wa wagombea kinachojumuisha kudhani kwamba modeli yetu itachagua kila mara makadirio sahihi yaliyomo miongoni mwa wagombea waliozalishwa. Kikomo cha juu kinafikia alama ya wastani ya F1 ya 98. Matokeo haya yanathibitisha kwa uwezekano mkubwa sana kwamba mgombea sahihi yuko karibu kila mara miongoni mwa wagombea 100 waliozalishwa na mT5.

## 6 Tathmini ya Nje

Katika sehemu hii tunatathmini T-projection katika hali halisi ya rasilimali chache, yaani, Utambuzi wa Huluki Zenye Majina katika Lugha za Afrika. Tunalinganisha matokeo yaliyopatikana kwa kufunza kwenye seti ya data ya NER iliyozalishwa kiotomatiki na T-Projection kuhusiana na yale yaliyokadiriwa kiotomatiki kwa kutumia mifumo miwili ya kisasa ya ukadiriaji wa lebo: AWESOME (Mfumo wa pili bora wa NER katika Jedwali 1) na EasyProject. Tunatumia mipangilio sawa kabisa na Chen et al. (2023). Kwa kila lugha lengwa katika MasakhaNER2.0, kwanza tunatafsiri seti ya data ya Kiingereza ya CoNLL kwa kutumia modeli ya NLLB-200 yenye vigezo bilioni 3. Ifuatayo, tunakadiria lebo za Kiingereza kwenye lugha lengwa. Inapaswa kuzingatiwa kuwa EasyProject hufanya michakato yote miwili hii katika hatua moja. Baadaye, tunafunza modeli ya mDebertaV3 (He et al., 2021) kwa kutumia seti za data zilizozalishwa kiotomatiki kwa kila lugha lengwa. Hatimaye, modeli hii inatathminiwa katika data ya majaribio ya dhahabu ya MasakhaNER2.0. Tunatathmini tu lugha 8 katika MasakhaNER2.0 zinazoungwa mkono na mT5. Tunazingatia huluki zenye majina zinazorejelea Mtu, Mahali na Shirika.

p08-01.png

Jedwali la 3: Alama za F1 kwenye MasakhaNER2.0 kwa mDebertaV3 iliyofunzwa kwa ufafanuzi uliokadiriwa kutoka kwa mifumo tofauti. "+EN" inaashiria muunganisho wa seti ya data ya lugha lengwa iliyozalishwa kiotomatiki na seti ya data ya Kiingereza chanzi.

Jedwali la 3 linawasilisha matokeo ya modeli zilizotathminiwa kwenye seti za majaribio za dhahabu za MasakhaNER2.0. Kwa T-projection, tunawasilisha matokeo ya mafunzo kwa data iliyozalishwa kiotomatiki kwa lugha lengwa pekee, na pia kwa kuongeza data asili ya Kiingereza ya CoNLL iliyounganishwa na data iliyozalishwa kiotomatiki kwa kila lugha lengwa. Kuhusu mifumo mingine, tunaonyesha tu matokeo ya aina ya kwanza, kwani ndiyo kipimo pekee kilichoripotiwa na kazi za awali. Ili kufunza na kutathmini modeli za NER tunatumia mipangilio ya vigezo vya juu na msimbo sawa na waandishi wa EasyProject.

Matokeo yanaonyesha kwamba T-projection inafikia utendaji bora kwa lugha saba kati ya nane. Modeli yetu inaonyesha tofauti ya utendaji iliyojitokeza zaidi katika lugha ambatizi kama vile Igbo na Shona. Kama ilivyoainishwa katika Sehemu ya 5, modeli yetu inazalisha upatanishi bora ikilinganishwa na AWESOME. Kwa upande mwingine, tuligundua kuwa EasyProject, ambayo hutumia vialamisho kwa tafsiri na makadirio ya wakati mmoja, huanzisha vizalia vya tafsiri vinavyozuia utendaji wa modeli ya kazi ya chini ya mkondo. Vizalia hivi vinaonekana hasa katika lugha ambatizi, kwani EasyProject ina mwelekeo wa kutenganisha maneno. Kwa mfano, kuhusu Kishona, zingatia sentensi ya Kiingereza "[Germany]'s representative to the [European Union]'s veterinary committee [Werner Zwingmann]". Mfumo wetu unazalisha sentensi ya Kishona "Mumiriri [weGermany] kukomiti yemhuka [yeEuropean Union] [Werner Zwingmann]", huku EasyProject ikizalisha "Mumiriri we [Germany] ku [European Union] komiti yezvokurapa mhuka [Werner Zwingmann]". Wakati wa kufunza mDebertaV3 kwa data iliyozalishwa na T-projection, ambayo huhifadhi maneno yaliyoambatanishwa, tunapata matokeo bora ikilinganishwa na EasyProject ambayo huanzisha vizalia kwa kutenganisha maneno yaliyoambatanishwa wakati wa tafsiri na makadirio. Mfumo wetu ni duni tu katika lugha ya Kizulu; hata hivyo, kwa wastani, tunaboresha matokeo kwa pointi 3.6 za F1. Tofauti na kazi za awali, majaribio yetu yalifunua kuwa kuunganisha data ya Kiingereza na iliyotafsiriwa hakukuzaa matokeo bora, pengine kutokana na ubora wa juu wa data iliyozalishwa na T-Projection.

Kwa ufahamu wetu wote, haya ni matokeo bora zaidi ya zero-shot yaliyopatikana kwa MasakhaNER2.0, yakisisitiza faida kubwa za T-projection kwa kazi za NLP katika lugha zenye rasilimali chache.

## 7 Maneno ya Kuhitimisha

Katika makala hii tunatanguliza T-Projection, mbinu mpya ya makadirio ya ufafanuzi inayotumia modeli kubwa za lugha nyingi zilizofunzwa awali za maandishi-kwa-maandishi na mifumo ya kisasa ya tafsiri ya mashine. Tulifanya majaribio kwenye kazi za ndani na za nje katika lugha 5 za Kihindi-Kiulaya na lugha 8 za Afrika. T-projection inazishinda kwa uwazi mbinu za awali za makadirio ya ufafanuzi, ikipata matokeo mapya ya kisasa kwa kazi hii.

Uchambuzi wa kina unaonyesha kuwa hatua zote mbili za uzalishaji wa wagombea na uteuzi wa wagombea zinachangia kwa kiasi kikubwa utendaji wa mwisho wa T-Projection. Kazi ya baadaye inajumuisha kuongeza kazi na lugha zaidi, hasa zile zenye ugawaji tofauti kama vile Kijapani au Kichina. Tofauti na mifumo ya upatanishi wa maneno, T-Projection haihitaji kugawa maneno ili kufanya makadirio, ndiyo sababu tunafikiri kuwa modeli yetu inaweza pia kuwa na ushindani wa kukadiria ufafanuzi kwa jozi nyingi za lugha.

## Mapungufu

Tunatathmini utendaji wa T-Projection kukadiria lebo katika kazi za kuweka lebo za mfuatano kutoka Kiingereza hadi seti ya lugha 5 za Kihindi-Kiulaya na lugha 8 za Afrika. Ingekuwa ya kuvutia kutathmini utendaji kwa familia nyingine za lugha, jambo ambalo tunaliachia kwa kazi ya baadaye. Modeli yetu inahitaji kufunza modeli ya mT5 yenye vigezo 3B. Ingawa kufunza modeli ya 3B ni ghali kimahesabu na kunahitaji GPU yenye angalau 48GB ya VRAM, kuzalisha seti ya data kiotomatiki ni juhudi ya mara moja inayosababisha seti ya data inayoweza kutumika kwa matukio na matumizi mengi, na ni nafuu zaidi kuliko ufafanuzi wa kibinadamu. Zaidi ya hayo, tunaamini kwamba faida kubwa zilizopatikana na T-Projection zinahalalisha mahitaji ya kimahesabu. Kwa vyovyote vile, tunatarajia kwamba, kutokana na maendeleo ya haraka ya vifaa vya kompyuta, gharama ya T-Projection itapunguzwa katika siku za usoni. Kwa mtazamo wa programu, maendeleo ya hivi karibuni kama vile ukwantishaji wa biti 4 / biti 8 (Dettmers et al., 2022b,a; Frantar et al., 2022) na Low Rank Adaptation (Hu et al., 2022) yana uwezo wa kupunguza mahitaji ya vifaa vya T-Projection.

## Shukrani

Kazi hii imeungwa mkono kwa sehemu na kituo cha HiTZ na Serikali ya Basque (Ufadhili wa kikundi cha utafiti IT-1805-22). Pia tunatambua ufadhili kutoka kwa miradi ifuatayo: (i) DeepKnowledge (PID2021-127777OB-C21) MCIN/AEI/10.13039/501100011033 na ERDF A way of making Europe; (ii) Disargue (TED2021-130810B-C21), MCIN/AEI/10.13039/501100011033 na Umoja wa Ulaya NextGenerationEU/PRTR (iii) Antidote (PCI2020-120717-2), MCIN/AEI/10.13039/501100011033 na kwa Umoja wa Ulaya NextGenerationEU/PRTR; (iv) DeepR3 (TED2021-130295B-C31) kwa MCIN/AEI/10.13039/501100011033 na mpango wa EU NextGeneration EU/PRTR. Rodrigo Agerri kwa sasa anashikilia ushirika wa RYC-2017-23647 (MCIN/AEI/10.13039/501100011033 na ESF Investing in your future). Iker García-Ferrero anasaidiwa na ruzuku ya udaktari kutoka Serikali ya Basque (PRE_2022_2_0208).

## Maelezo

1 https://github.com/ikergarcia1996/T-Projection

2 https://github.com/ZurichNLP/nmtscore

3 https://github.com/ikergarcia1996/Easy-Label-Projection

4 https://huggingface.co/google/mt5-xl

5 https://huggingface.co/facebook/m2m100-12B-last-ckpt

6 https://github.com/masakhane-io/masakhane-ner/blob/main/MasakhaNER2.0/scripts/mdeberta.sh

## Marejeo

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh M. Bamba Dione, Andiswa Bukula, Rooweither Mabuya, Bonaventure F. P. Dossou, Blessing Sibanda, Happy Buzaaba, Jonathan Mukiibi, Godson Kalipe, Derguene Mbaye, Amelia Taylor, Fatoumata Kabore, Chris Chinenye Emezue, Anuoluwapo Aremu, Perez Ogayo, Catherine Gitau, Edwin Munkoh-Buabeng, Victoire Memdjokam Koagne, Allahsera Auguste Tapo, Tebogo Macucwa, Vukosi Marivate, Mboning Tchiaze Elvis, Tajuddeen Gwadabe, Tosin Adewumi, Orevaoghene Ahia, Joyce Nakatumba-Nabende, Neo Lerato Mokono, Ignatius Ezeani, Chiamaka Chukwuneke, Mofetoluwa Oluwaseun Adeyemi, Gilles Quentin Hacheme, Idris Abdulmumin, Odunayo Ogundepo, Oreen Yousuf, Tatiana Moteu, and Dietrich Klakow. 2022. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 4488–4508, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Rodrigo Agerri, Yiling Chung, Itziar Aldabe, Nora Aranberri, Gorka Labaka, and German Rigau. 2018. Building named entity recognition taggers via parallel corpora. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Mikel Artetxe, Vedanuj Goswami, Shruti Bhosale, Angela Fan, and Luke Zettlemoyer. 2023. Revisiting machine translation for cross-lingual classification. CoRR, abs/2305.14240.

Mikel Artetxe and Holger Schwenk. 2019. Massively multilingual sentence embeddings for zero-shot cross-lingual transfer and beyond. Transactions of the Association for Computational Linguistics, 7:597–610.

Rachel Bawden, Kevin Bretonnel Cohen, Cristian Grozea, Antonio Jimeno Yepes, Madeleine Kittner, Martin Krallinger, Nancy Mah, Aurelie Neveol, Mariana Neves, Felipe Soares, Amy Siu, Karin Verspoor, and Maika Vicente Navarro. 2019. Findings of the WMT 2019 biomedical translation shared task: Evaluation for MEDLINE abstracts and biomedical terminologies. In Proceedings of the Fourth Conference on Machine Translation (Volume 3: Shared Task Papers, Day 2), pages 29–53, Florence, Italy. Association for Computational Linguistics.

Yang Chen, Chao Jiang, Alan Ritter, and Wei Xu. 2023. Frustratingly easy label projection for cross-lingual transfer. In Findings of the Association for Computational Linguistics: ACL 2023, Toronto, Canada, July 9-14, 2023, pages 5775–5796. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loïc Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. CoRR, abs/2207.04672.

Tim Dettmers, Mike Lewis, Younes Belkada, and Luke Zettlemoyer. 2022a. Llm.int8(): 8-bit matrix multiplication for transformers at scale. CoRR, abs/2208.07339.

Tim Dettmers, Mike Lewis, Sam Shleifer, and Luke Zettlemoyer. 2022b. 8-bit optimizers via block-wise quantization. In The Tenth International Conference on Learning Representations, ICLR 2022, Virtual Event, April 25-29, 2022. OpenReview.net.

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Zi-Yi Dou and Graham Neubig. 2021. Word alignment by fine-tuning embeddings on parallel corpora. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 2112–2128, Online. Association for Computational Linguistics.

Chris Dyer, Victor Chahuneau, and Noah A. Smith. 2013. A simple, fast, and effective reparameterization of IBM model 2. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 644–648, Atlanta, Georgia. Association for Computational Linguistics.

Maud Ehrmann, Marco Turchi, and Ralf Steinberger. 2011. Building a multilingual named entity-annotated corpus using annotation projection. In Proceedings of the International Conference Recent Advances in Natural Language Processing 2011, pages 118–124, Hissar, Bulgaria. Association for Computational Linguistics.

Miquel Esplà, Mikel Forcada, Gema Ramírez-Sánchez, and Hieu Hoang. 2019. ParaCrawl: Web-scale parallel corpora for the languages of the EU. In Proceedings of Machine Translation Summit XVII: Translator, Project and User Tracks, pages 118–119, Dublin, Ireland. European Association for Machine Translation.

Angela Fan, Shruti Bhosale, Holger Schwenk, Zhiyi Ma, Ahmed El-Kishky, Siddharth Goyal, Mandeep Baines, Onur Celebi, Guillaume Wenzek, Vishrav Chaudhary, Naman Goyal, Tom Birch, Vitaliy Liptchinsky, Sergey Edunov, Michael Auli, and Armand Joulin. 2021. Beyond english-centric multilingual machine translation. J. Mach. Learn. Res., 22:107:1–107:48.

Hao Fei, Meishan Zhang, and Donghong Ji. 2020. Cross-lingual semantic role labeling with high-quality translated training corpus. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7014–7026, Online. Association for Computational Linguistics.

Elias Frantar, Saleh Ashkboos, Torsten Hoefler, and Dan Alistarh. 2022. GPTQ: accurate post-training quantization for generative pre-trained transformers. CoRR, abs/2210.17323.

Iker García-Ferrero, Rodrigo Agerri, and German Rigau. 2022. Model and data transfer for cross-lingual sequence labelling in zero-resource settings. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 6403—-6416, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Pengcheng He, Xiaodong Liu, Jianfeng Gao, and Weizhu Chen. 2021. Deberta: decoding-enhanced bert with disentangled attention. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. 2022. Lora: Low-rank adaptation of large language models. In The Tenth International Conference on Learning Representations, ICLR 2022, Virtual Event, April 25-29, 2022. OpenReview.net.

Junjie Hu, Sebastian Ruder, Aditya Siddhant, Graham Neubig, Orhan Firat, and Melvin Johnson. 2020. XTREME: A massively multilingual multitask benchmark for evaluating cross-lingual generalisation. In Proceedings of the 37th International Conference on Machine Learning, ICML 2020, 13-18 July 2020, Virtual Event, volume 119 of Proceedings of Machine Learning Research, pages 4411–4421. PMLR.

Kuan-Hao Huang, I-Hung Hsu, Prem Natarajan, Kai-Wei Chang, and Nanyun Peng. 2022. Multilingual generative language models for zero-shot cross-lingual event argument extraction. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4633–4646, Dublin, Ireland. Association for Computational Linguistics.

Alankar Jain, Bhargavi Paranjape, and Zachary C. Lipton. 2019. Entity projection via machine translation for cross-lingual NER. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1083–1092, Hong Kong, China. Association for Computational Linguistics.

Masoud Jalili Sabet, Philipp Dufter, François Yvon, and Hinrich Schütze. 2020. SimAlign: High quality word alignments without parallel training data using static and contextualized embeddings. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 1627–1643, Online. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Philipp Koehn. 2005. Europarl: A parallel corpus for statistical machine translation. In Proceedings of Machine Translation Summit X: Papers, pages 79–86, Phuket, Thailand.

Bing Li, Yujie He, and Wenjin Xu. 2021. Cross-lingual named entity recognition using parallel corpus: A new approach using xlm-roberta alignment. ArXiv preprint, abs/2101.11112.

Zihan Liu, Yan Xu, Tiezheng Yu, Wenliang Dai, Ziwei Ji, Samuel Cahyawijaya, Andrea Madotto, and Pascale Fung. 2021. Crossner: Evaluating cross-domain named entity recognition. In Thirty-Fifth AAAI Conference on Artificial Intelligence, AAAI 2021, Thirty-Third Conference on Innovative Applications of Artificial Intelligence, IAAI 2021, The Eleventh Symposium on Educational Advances in Artificial Intelligence, EAAI 2021, Virtual Event, February 2-9, 2021, pages 13452–13460. AAAI Press.

Tobias Mayer, Elena Cabrio, and Serena Villata. 2020. Transformer-based argument mining for healthcare applications. In ECAI 2020 - 24th European Conference on Artificial Intelligence, 29 August-8 September 2020, Santiago de Compostela, Spain, August 29 - September 8, 2020 - Including 10th Conference on Prestigious Applications of Artificial Intelligence (PAIS 2020), volume 325 of Frontiers in Artificial Intelligence and Applications, pages 2108–2115. IOS Press.

Jian Ni, Georgiana Dinu, and Radu Florian. 2017. Weakly supervised cross-lingual named entity recognition via effective annotation and representation projection. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1470–1480, Vancouver, Canada. Association for Computational Linguistics.

Franz Josef Och and Hermann Ney. 2003. A systematic comparison of various statistical alignment models. Computational Linguistics, 29(1):19–51.

Maria Pontiki, Dimitris Galanis, John Pavlopoulos, Harris Papageorgiou, Ion Androutsopoulos, and Suresh Manandhar. 2014. SemEval-2014 task 4: Aspect based sentiment analysis. In Proceedings of the 8th International Workshop on Semantic Evaluation (SemEval 2014), pages 27–35, Dublin, Ireland. Association for Computational Linguistics.

Noam Shazeer and Mitchell Stern. 2018. Adafactor: Adaptive learning rates with sublinear memory cost. In Proceedings of the 35th International Conference on Machine Learning, ICML 2018, Stockholmsmässan, Stockholm, Sweden, July 10-15, 2018, volume 80 of Proceedings of Machine Learning Research, pages 4603–4611. PMLR.

Brian Thompson and Matt Post. 2020. Automatic machine translation evaluation in many languages via zero-shot paraphrasing. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 90–121, Online. Association for Computational Linguistics.

Erik F. Tjong Kim Sang. 2002. Introduction to the CoNLL-2002 shared task: Language-independent named entity recognition. In COLING-02: The 6th Conference on Natural Language Learning 2002 (CoNLL-2002).

Jannis Vamvas and Rico Sennrich. 2022. NMTScore: A multilingual analysis of translation-based text similarity measures. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 198–213, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Mengqiu Wang and Christopher D. Manning. 2014. Cross-lingual projected expectation regularization for weakly supervised learning. Transactions of the Association for Computational Linguistics, 2:55–66.

Thomas Wolf, Lysandre Debut, Victor Sanh, Julien Chaumond, Clement Delangue, Anthony Moi, Pierric Cistac, Tim Rault, Rémi Louf, Morgan Funtowicz, and Jamie Brew. 2019. Huggingface's transformers: State-of-the-art natural language processing. ArXiv preprint, abs/1910.03771.

Jiateng Xie, Zhilin Yang, Graham Neubig, Noah A. Smith, and Jaime Carbonell. 2018. Neural cross-lingual named entity recognition with minimal resources. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 369–379, Brussels, Belgium. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

David Yarowsky, Grace Ngai, and Richard Wicentowski. 2001. Inducing multilingual text analysis tools via robust projection across aligned corpora. In Proceedings of the First International Conference on Human Language Technology Research.

Anar Yeginbergenova and Rodrigo Agerri. 2023. Cross-lingual argument mining in the medical domain. CoRR, abs/2301.10527.

Susan Zhang, Stephen Roller, Naman Goyal, Mikel Artetxe, Moya Chen, Shuohui Chen, Christopher Dewan, Mona T. Diab, Xian Li, Xi Victoria Lin, Todor Mihaylov, Myle Ott, Sam Shleifer, Kurt Shuster, Daniel Simig, Punit Singh Koura, Anjali Sridhar, Tianlu Wang, and Luke Zettlemoyer. 2022. OPT: open pre-trained transformer language models. CoRR, abs/2205.01068.

Ran Zhou, Xin Li, Lidong Bing, Erik Cambria, Luo Si, and Chunyan Miao. 2022. Conner: Consistency training for cross-lingual named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, EMNLP 2022, Abu Dhabi, United Arab Emirates, December 7-11, 2022, pages 8438–8449. Association for Computational Linguistics.

## A Je, tunahitaji wagombea wangapi?

Kutengeneza wagombea ni gharama kubwa. Idadi ya flops na matumizi ya kumbukumbu huongezeka kwa uwiano wa moja kwa moja na idadi ya mihimili iliyokokotolewa. Kuzalisha wagombea 20 ni ghali mara mbili ya kuzalisha wagombea 10. Pia tunahitaji kuongeza mzigo wa kazi wa kukokotoa ufanano kati ya wagombea wengi zaidi. Kielelezo cha 5 kinaonyesha wastani wa alama ya F1 kwa kila kazi wakati wa kuzalisha idadi tofauti ya wagombea. Kwa OTE na NER maboresho madogo yanapatikana wakati wa kuzalisha zaidi ya wagombea 25. Hata hivyo, katika Uchimbaji wa Hoja kutumia idadi kubwa ya wagombea kunadhuru utendaji wa T-Projection, ambao hufanya kazi kikamilifu kwa wagombea 10 tu. Ingawa matokeo yaliyoripotiwa yamepatikana kwa kuzalisha wagombea 100, jambo ambalo ni ghali sana kimahesabu, uchambuzi huu unaonyesha kuwa tunaweza kutumia idadi ndogo zaidi ya wagombea na bado kufikia matokeo sawa au hata bora zaidi.

p13-01.png

Kielelezo cha 5: Alama ya F1 wakati wa kuzalisha idadi tofauti ya wagombea.

## B Ukubwa wa modeli dhidi ya Utendaji

p13-02.png

Jedwali la 4: Alama za F1 za T-Projection wakati wa kutumia modeli za tafsiri na mT5 za ukubwa tofauti

Tunachambua utendaji wa T-Projection wakati wa kutumia modeli ya mT5 na mfumo wa tafsiri wenye idadi tofauti ya vigezo. Jedwali 4 linaonyesha utendaji wa wastani wa F1 katika kazi na lugha zote. Kwanza, tunafanya majaribio na modeli za M2M100 za ukubwa tofauti. Matokeo yanaonyesha kuwa ukubwa wa modeli ya tafsiri hauna athari kubwa kwenye utendaji wa T-Projection.

Hata hivyo, ukubwa wa modeli ya mT5 inayotumika una athari kubwa kwenye utendaji wa mwisho wa mfumo. Ingawa kwa OTE na NER kubadili kutoka modeli ya mT5 yenye vigezo 3B hadi 738M kunatoa matokeo shindani, hii sivyo ilivyo inapotumika kwa AM. Mwelekeo wa jumla ni kwamba wakati idadi ya vigezo inapungua, matokeo yanaendelea kupungua. Kwa muhtasari, ili kufikia utendaji shindani kwa kila kazi, T-Projection inahitaji modeli ya mT5 yenye vigezo 3B, ingawa modeli yenye vigezo 738M bado ni shindani kwa OTE na NER.

## C Kurekebisha Mifumo ya Upatanishi wa Maneno

Ili kuthibitisha matokeo yetu na kuonyesha zaidi utendaji wa T-Projection, tunafanya seti ya majaribio ambayo yanatathmini utendaji wa mifumo ya upatanishi wa maneno chini ya mipangilio tofauti. Kwanza tunalinganisha utendaji wa makadirio ya ufafanuzi wakati wa kutumia na kutotumia sentensi 50,000 sambamba kama ujalizaji data kwa ajili ya kufundisha vipatanishi vya maneno. Kumbuka kwamba katika Sehemu ya 5 matokeo yote tunayoonyesha yanahusiana na kutumia sentensi 50,000 za ziada sambamba kwa ajili ya kufundisha mifumo ya upatanishi wa maneno. Kama Jedwali la 5 linavyoonyesha, kutumia seti ya data iliyoongezwa kunafikia utendaji bora zaidi. SimAlign (Dou na Neubig, 2021) na AWESOME (Dou na Neubig, 2021) wanapendekeza kutumia mifumo yao pamoja na multilingual-bert-cased (Devlin et al., 2019) kama uti wa mgongo. Hata hivyo, pia tunajaribu modeli ya XLM-RoBERTa-xl (Conneau et al., 2020) yenye vigezo bilioni 3 na SimAlign na modeli ya XLM-RoBERTa-large (vigezo 355M) na AWESOME (Msimbo wa AWESOME uliotolewa wakati wa kuandika makala hii hauungi mkono XLM-RoBERTa-xl). Kutumia XLM-RoBERTa kunatoa matokeo mabaya zaidi kuliko kutumia mBERT. Majaribio haya yanaonyesha kwamba tunatumia mifumo ya upatanishi wa maneno katika mipangilio yake yenye utendaji bora zaidi.

## D Modeli za MT dhidi ya Laser

Tulifanya majaribio kwa kutumia M2M100-12B (Fan et al., 2021), NLLB200-3B (Costa-jussà et al., 2022) na prism (Thompson and Post, 2020) kama modeli ya kukokotoa uwezekano wa tafsiri. Pia tunafanya majaribio kwa kutumia uwakilishi wa sentensi wa LASER 2.0 (Artetxe and Schwenk, 2019) badala ya uwezekano wa tafsiri wa NMTscore. Tunasimba eneo la chanzo pamoja na wagombea wote wa makadirio kwa kutumia kisimbaji cha LASER. Kisha tunawapanga kwa kutumia ufanano wa kosine. Jedwali la 6 linaonyesha matokeo. LASER2.0 ina ushindani inaposhughulikia mfuatano mfupi ulio na lebo katika kazi ya OTE na NER. Lakini utendaji hupungua wakati wa kushughulika na mlolongo mkubwa katika kazi ya AM. M2M100, NLLB200, na Prism zinaonyesha utendaji unaolingana, huku baadhi yao zikipata matokeo bora katika lugha mahususi, lakini kwa ujumla, utendaji wao wa wastani unafanana sana.

p14-01.png

Jedwali 5: Matokeo ya mifumo tofauti ya upatanishaji wa maneno tunapofunza kwa kutumia na bila kutumia korasi ya ujalizaji data na modeli tofauti za uti wa mgongo

p14-02.png

Jedwali 6: Matokeo ya T-Projection wakati wa kuchagua wagombea kwa kutumia alama za uwezekano wa tafsiri na mifumo tofauti ya MT dhidi ya kutumia ufanano wa kosine wa uwakilishi wa vekta ya lugha nyingi wa wagombea uliokokotolewa kwa kutumia LASER 2.0

## E Maelezo ya mafunzo

Tunafunza utekelezaji wa HuggingFace (Wolf et al., 2019) wa mT5 (modeli ya vigezo bilioni 3) katika hatua ya uzalishaji wa wagombea kwa kutumia vigezo-hiperi vifuatavyo: Ukubwa wa kundi wa 8, kiwango cha kujifunza cha 0.0001, urefu wa mfuatano wa vipashio msingi 256, kiratibu cha cosine chenye hatua 500 za kupasha joto na bila uozo wa uzani. Tunatumia kiboreshaji cha AdaFactor (Shazeer na Stern, 2018). Tunafunza modeli kwa epoka 10 katika kazi ya OTE, na epoka 4 kwa kazi za NER na AM. Katika hatua ya uteuzi wa wagombea, tunatumia pia utekelezaji wa HuggingFace wa M2M100, na tunatumia hifadhi ya modeli ya m2m100-12B-last-ckpt ya M2M100 iliyotolewa na waandishi. Tunatumia kitendaji cha tafsiri moja kwa moja cha maktaba ya NMTscore kuhesabu uwezekano wa tafsiri. Kwa MasakhaNER2.0 tunatumia hati ya mafunzo na hati ya tathmini zilizotengenezwa na waandishi na mpangilio uleule wa vigezo vya juu kama Chen et al. (2023).

## F Maelezo ya seti ya data

Tunaorodhesha ukubwa (idadi ya sentensi) wa seti ya data tunayotumia katika Jedwali 7. Kumbuka kwamba seti zote za data tunazotumia zinalingana katika lugha zote, na idadi ya sentensi ni sawa kwa lugha zote.

p15-01.png

Jedwali 7: Ukubwa (Idadi ya sentensi) wa seti ya data tunayotumia kufunza na kutathmini mifumo yetu.

Kwa OTE, tunatumia seti ya data ya SemEval-2016 Task 5 Aspect Based Sentiment Analysis (ABSA) (Pontiki et al., 2014). Tunafunza T-Projection kwa kuunganisha sehemu za mafunzo na majaribio za Kiingereza. Tunatathmini mifumo yote kwa kukadiria mgawanyiko wa mafunzo. Kwa NER tunatumia seti ya data sambamba ya europarl ya Kiingereza, Kihispania, Kijerumani, Kitaliano kutoka (Agerri et al., 2018). Tunafunza T-Projection kwa muunganisho wa seti ya data ya europarl ya Kiingereza na mgawanyiko wa mafunzo, maendeleo, na majaribio wa seti ya data ya Kiingereza ya CoNLL 2003 (Tjong Kim Sang, 2002). Tunatathmini mifumo kwa kukadiria migawanyiko ya majaribio ya europarl ya NER ya Kiingereza. Kwa Uchimbaji wa Hoja, tunatumia seti ya data ya Kiingereza ya AbstRCT Neoplasm (Mayer et al., 2020) na korasi ya Kihispania ya AbsRCT iliyozalishwa kwa kutafsiri kwa mashine korasi ya Kiingereza ya AbstRCT kwa DeepL na kukadiria lebo kwa mikono. Tunafunza T-Projection ya muunganisho wa mgawanyiko wa mafunzo, maendeleo na majaribio wa Kiingereza wa Neoplasm. Tunatathmini mifumo kwa kukadiria mgawanyiko wa mafunzo wa Kiingereza wa Neoplasm.

## G Vifaa vilivyotumika

Tunafanya majaribio yetu yote kwa kutumia GPU moja ya NVIDIA A100 yenye kumbukumbu ya 80GB. Mashine iliyotumika ina vichakataji viwili vya AMD EPYC 7513 32-Core na RAM ya 512GB.
