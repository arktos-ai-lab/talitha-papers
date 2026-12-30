> Machine translation (sw) of "Thesis Proposal: Self-Adaptive and Epistemic Uncertainty-Guided ASR of Dense Intra-Sentential Code-Switched Speech for African Low-Resource Languages" by Umar Baba Umar, Sulaimon Adebayo Bashir, Abdulmalik Danlami Mohammed, Amina Gogo Tafida, https://aclanthology.org/2026.acl-srw.67/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Pendekezo la Tasnifu: ASR Inayojirekebisha na Inayoelekezwa na Kutokuwa na Uhakika wa Kiepistemolojia ya Hotuba Mnene Inayobadilishana Lugha ndani ya Sentensi kwa Lugha za Kiafrika Zenye Rasilimali Chache

Umar Baba Umar, Sulaimon Adebayo Bashir, Abdulmalik Danlami Mohammed, Amina Gogo Tafida

**Taasisi**  
Umar Baba Umar  
Sulaimon Adebayo Bashir  
Abdulmalik Danlami Mohammed  
Amina Gogo Tafida  
Federal University of Technology Minna, Nigeria  


## Muhtasari

Utambuzi wa Usemi wa Kiotomatiki (ASR) umepata utendaji imara kwa lugha zenye rasilimali nyingi, lakini usemi mzito wa kubadilisha msimbo ndani ya sentensi katika mazingira ya Kiafrika yenye rasilimali chache bado haujachunguzwa vya kutosha. Mifumo ya ASR ya lugha nyingi na iliyofunzwa awali huboresha usahihi wa utambuzi wa jumla, lakini bado ni dhaifu katika maeneo ya kubadili msimbo, ni nyeti kwa kukosekana kwa usawa wa lugha wakati wa urekebishaji, na kwa kawaida hutathminiwa kwa vipimo vinavyoficha makosa mahususi ya ubadilishaji msimbo. Tasnifu hii inapendekeza mfumo unaojirekebisha na unaoongozwa na kutokuwa na uhakika wa kiepistemolojia kwa ajili ya ASR ya Kiafrika yenye rasilimali chache inayoshughulikia usemi uliobadilishana msimbo, ikichukua Kihausa–Kiingereza (Engausa) na Kihausa–Kiyoruba kama mifano. Kazi hii inachunguza maswali matatu yaliyounganishwa: (1) jinsi ya kubuni korasi ya kubadilisha msimbo inayofahamishwa kiisimu yenye ufafanuzi dhahiri wa eneo la ubadilishaji na sehemu zilizowekwa lebo/zisizowekwa lebo kwa ajili ya kujifunza kwa urekebishaji, (2) kama kutokuwa na uhakika wa kimaarifa kunainuliwa kwa utaratibu karibu na maeneo ya ubadilishaji na kunaweza kuongoza uteuzi wa lebo-bandia katika mafunzo ya nusu-kusimamiwa, na (3) kama urekebishaji unaofahamu ubadilishaji kwa kutumia utambuzi wa lugha saidizi na usimamizi wa mipaka unaweza kupunguza makosa ya utambuzi bila kuongeza usahaulifu wa maafa. Lengo la muda mrefu ni kuunda mifumo ya ASR inayoweza kupanuka na yenye ufanisi wa data ambayo inaiga ubadilishaji msimbo kama jambo la kiisimu lenye muundo badala ya kelele katika usemi wa Kiafrika wa lugha nyingi.

## 1 Utangulizi

Utambuzi wa Usemi wa Kiotomatiki (ASR) umekuwa sehemu ya msingi ya Uchakataji wa Lugha Asilia wa kisasa, ukiwezesha mashine kunakili na kutafsiri lugha ya mazungumzo kwa kiwango kikubwa. Maendeleo katika kujifunza kwa kina, mafunzo ya awali ya kujisimamia, na uhamishaji wa lugha nyingi yameboresha kwa kiasi kikubwa utendaji wa ASR kwa lugha zenye rasilimali nyingi, yakisaidia matumizi kama vile wasaidizi wa sauti, unukuzi wa mikutano, na mifumo ya manukuu (Radford et al., 2022; Pratap et al., 2024). Modeli kubwa za lugha nyingi kama vile Whisper (Radford et al., 2022) na Massively Multilingual Speech (MMS) (Pratap et al., 2024) huonyesha uhamishaji imara kati ya lugha katika mamia ya lugha.

p01-01.png

Kielelezo 1: Mfano wa ubadilishaji msimbo mnene ndani ya sentensi katika usemi wa Kihausa–Kiingereza. Usemi huo una mabadiliko mengi ya lugha ndani ya sentensi moja, yanayoakisi mifumo ya asili ya mawasiliano ya lugha mbili.

Hata hivyo, mazingira ya usemi wa ulimwengu halisi si ya lugha moja kwa usawa. Katika jamii za lugha nyingi, wazungumzaji mara nyingi hubadilishana lugha ndani ya mazungumzo au hata ndani ya usemi mmoja, jambo linalojulikana kama ubadilishaji msimbo (Poplack, 1980; Myers-Scotton, 1997). Ubadilishaji msimbo mnene ndani ya sentensi ni mgumu hasa kwa ASR kwa sababu huleta mabadiliko ya ghafla ya kifonolojia, ya msamiati, na kisintaksia ndani ya sentensi moja. Mabadiliko haya huongeza utata wa kisauti, huvuruga mwendelezo wa lugha, na mara nyingi hukusanya makosa ya utambuzi karibu na maeneo ya ubadilishaji.

Ili kuonyesha ubadilishaji msimbo mnene ndani ya sentensi katika mazingira ya lugha nyingi za Kiafrika, zingatia mfano katika Kielelezo 1, ambapo mzungumzaji hubadilisha Kihausa na Kiingereza mara nyingi ndani ya usemi mmoja.

Changamoto hii ni muhimu hasa katika mazingira ya lugha nyingi za Kiafrika. Nchini Nigeria, lugha za kiasili zinaishi pamoja na Kiingereza katika elimu, vyombo vya habari, biashara, utawala, na mawasiliano ya kila siku, na kufanya matamshi ya lugha mbili na ya lugha nyingi kuwa jambo la kawaida sana. Katika mazingira kama hayo, wazungumzaji wanaweza kubadilishana kati ya Kiingereza na lugha za kienyeji kwa ajili ya msisitizo, msamiati wa kiufundi, mabadiliko ya mada, utambulisho wa kijamii, na ufanisi wa mawasiliano. Hata hivyo, utafiti wa ASR wenye mchanganyiko wa lugha umejikita kwa kiasi kikubwa kwenye jozi zenye rasilimali nyingi au zilizofanyiwa utafiti wa kutosha kama vile Mandarin–Kiingereza na Kiarabu–Kiingereza (Lyu et al., 2010; Ali and Aldarmaki, 2024). Mistari hii ya kazi ni muhimu, lakini haisuluhishi mchanganyiko mahususi wa rasilimali chache za lugha mbili, ukosefu wa uwiano wa lugha, na urekebishaji wa rasilimali chache unaobainisha ASR ya Kiafrika yenye mchanganyiko wa lugha.

Usomaji wa kina wa fasihi zilizopo unapendekeza kuwa tatizo ni pana zaidi ya uhaba rahisi wa data. Kwanza, korasi nyingi zilizopo kwa kiasi kikubwa ni za lugha moja au zimefafanuliwa kwa udhaifu kwa ajili ya ubadilishaji. Pili, mifumo ya sasa ya ASR ya lugha nyingi kwa ujumla inachukulia ubadilishaji kama matokeo ya ziada yasiyo wazi ya mafunzo ya lugha nyingi badala ya kuwa lengo la uundaji wa modeli linalosimamiwa. Tatu, mbinu za kujifunza za kurekebisha na za nusu-simamiwa zinaendelea kuwa hatarini kwa kelele za lebo-bandia, upendeleo wa lugha kuu, na usahaulifu wa ghafla. Hatimaye, vipimo vya kawaida vya tathmini kama vile Kiwango cha Makosa ya Maneno (WER) mara nyingi huficha makosa mahususi ambayo ni muhimu zaidi katika usemi uliobadilishaji msimbo, hasa kushindwa katika maeneo ya mpaka na ukosefu wa usawa wa lugha.

Tasnifu hii inashughulikia matatizo haya kupitia programu ya utafiti iliyounganishwa inayolenga ASR mnene ya ndani ya sentensi ya Kiafrika iliyobadilisha msimbo, ikitumia Kihausa–Kiingereza (Engausa) na Kihausa–Kiyorùbá kama vifani. Kazi hii inaongozwa na maswali matatu ya utafiti:

RQ1: Je, korasi ya usemi ya Kiafrika iliyobadilisha msimbo inayozingatia kiisimu inawezaje kubuniwa ili kunasa maeneo ya ubadilishaji, kutofautisha mikopo kutoka kwa matukio halisi ya ubadilishaji, na kusaidia mafunzo ya ASR yanayosimamiwa na yasiyosimamiwa kwa kiasi?

RQ2: Je, kutokuwa na uhakika wa kiepistemolojia ni kwa utaratibu juu zaidi katika maeneo ya kubadilisha msimbo kuliko katika maeneo ya lugha moja, na je, kutokuwa na uhakika kwa kuzingatia mipaka kunaweza kuboresha uteuzi wa lebo bandia katika ASR ya kubadilisha msimbo iliyosimamiwa nusu?

RQ3: Je, urekebishaji unaofahamu ubadilishaji unaochanganya utambuzi wa lugha saidizi, usimamizi wa eneo la mpaka, na upimaji unaoongozwa na kutokuwa na uhakika unaweza kuboresha ASR mnene ya ndani ya sentensi iliyobadilisha msimbo huku ukipunguza usahaulifu wa janga katika lugha zote?

Kwa pamoja, maswali haya yanafafanua mfumo wa kuchukulia ubadilishaji msimbo si kama kelele, bali kama jambo la kiisimu lililopangwa linalohitaji muundo dhahiri wa korasi, ujifunzaji urekebishaji, na tathmini inayofahamu ubadilishaji.

## 2 Usuli

## 2.1 Utambuzi wa Otomatiki wa Usemi Unaobadilishana Lugha

Ubadilishaji msimbo unarejelea ubadilishanaji kati ya lugha mbili au zaidi ndani ya mazungumzo au ndani ya tamko moja (Poplack, 1980). Katika jamii za lugha nyingi, ubadilishaji wa ndani ya sentensi ni changamoto hasa kwa ASR kwa sababu huleta mikatiko ya kimaeneo ya kusikika na ya msamiati. Mifumo ya jadi ya ASR ya lugha moja huchukulia mgawanyo thabiti wa kusikika na misamiati ndani ya tamko, ilhali ASR ya msimbo uliobadilishwa lazima ishughulikie unukuzi na utofautishaji wa lugha usio wazi karibu na mabadiliko ya lugha.

Mifumo ya awali ya ASR ya msimbo uliobadilishwa mara nyingi ilitumia mikakati ya mfuatano iliyounganisha utambuzi wa lugha na usimbuaji wa lugha moja (Lyu na Lyu, 2008). Ingawa mifumo hiyo iliboresha ugawaji katika mazingira yaliyodhibitiwa, mara nyingi ilikumbwa na uenezaji wa makosa na utambuzi usio thabiti kwenye sehemu za ubadilishaji. Kazi za baadaye zilianzisha korasi za mazungumzo za msimbo uliobadilishwa kama vile SEAME kwa ASR ya Mandarin–Kiingereza (Lyu et al., 2010) na modeli za akustika za lugha nyingi kwa utambuzi wa lugha mchanganyiko (Yılmaz et al., 2018). Mbinu za hivi karibuni zaidi hutumia Transformers za lugha nyingi, modeli za usemi zilizofunzwa awali, na uboreshaji unaotegemea adapta (Radford et al., 2022; Pratap et al., 2024; Kulkarni et al., 2023). Hata hivyo fasihi inaripoti mara kwa mara kwamba maeneo ya ubadilishaji yanabaki kuwa magumu na kwamba maboresho ya jumla ya WER hayamaanishi kwa lazima ushughulikiaji thabiti wa ubadilishaji mzito wa ndani ya sentensi.

## 2.2 Usemi wa Kiafrika wenye Rasilimali Chache na Usanifu wa Korasi

Mipango ya hivi karibuni imeboresha rasilimali za usemi za Kiafrika zenye rasilimali chache, ikiwemo OkwuGbé (Dossou na Emezue, 2021), juhudi zinazohusiana na Masakha (Adelani na wenzake, 2021), NaijaVoices (Emezue na wenzake, 2025), na WAXAL (Diack na wenzake, 2026). Seti hizi za data ni muhimu kwa ASR ya lugha nyingi, lakini nyingi ziko katika lugha moja na hazitoi ufafanuzi mnene wa mabadiliko ya msimbo ndani ya sentensi. Mapitio yanayozingatia data pia yanaonyesha kuwa nyongeza sintetiki inaweza kupanua seti za mafunzo zilizobadilisha msimbo, lakini usemi sintetiki mara nyingi hukosa utofauti wa mazungumzo na tabia halisi ya mipaka ya mabadiliko (Sharma na wenzake, 2020; Nguyen na wenzake, 2022; Yu na wenzake, 2023; Hussein na wenzake, 2023; Liang na wenzake, 2023). Kikwazo kikuu cha data kwa hiyo ni cha kimuundo badala ya kuwa cha kiasi tu.

## 2.3 Mafunzo Yanayobadilika na Ukadiriaji wa Kutokuwa na Uhakika

Mbinu za ASR zinazobadilika na zisizo na usimamizi kamili zinalenga kupunguza utegemezi kwa usemi ulio na lebo kwa kuboresha modeli zilizofunzwa awali za lugha nyingi au kwa kutumia usemi usio na lebo kupitia uwekaji lebo bandia (Zhang et al., 2020; Khurana et al., 2021; Radford et al., 2022; Pratap et al., 2024). Ingawa mbinu hizi huboresha ufanisi wa data, bado zinaweza kuathiriwa kwa urahisi na kelele za lebo-bandia, ukosefu wa usawaziko wa lugha, na kusahau kimsiba (Lugosch et al., 2022; Babatunde et al., 2025a). Ukadiriaji wa Bayesian kama vile Monte Carlo Dropout hutoa njia ya vitendo ya kukadiria kutokuwa na uhakika wa kiepistemolojia (Gal and Ghahramani, 2016). Hata hivyo, katika ASR yenye mchanganyiko wa msimbo, kutokuwa na uhakika kumekuwa kukichambuliwa mara chache kama ishara iliyopangwa inayohusishwa na maeneo ya ubadilishaji.

## 2.4 Changamoto za Tathmini katika ASR yenye Mchanganyiko wa Msimbo

WER inasalia kuwa kipimo cha tathmini kikuu katika ASR, lakini kazi inayozingatia tathmini inaonyesha kuwa WER ya jumla mara nyingi huficha kushindwa kwa maeneo ya mpaka na ukosefu wa usawa wa lugha katika usemi wenye mchanganyiko wa msimbo (Sitaram et al., 2019; Winata et al., 2023). Katika usemi wa lugha mbili, mfumo unaweza kufikia WER ya jumla ya chini huku bado ukifanya vibaya kwenye sehemu za lugha iliyopachikwa au karibu na maeneo ya ubadilishaji. Hii inapendekeza kuwa tathmini thabiti ya ASR yenye mchanganyiko wa msimbo inahitaji vipimo vingi vya ziada, ikiwa ni pamoja na WER mahususi ya lugha na uchambuzi wa makosa ya eneo la ubadilishaji.

## 2.5 Pengo la Utafiti

Fasihi inaonyesha mapengo manne yaliyounganishwa:

1. Pengo la data: Korasi za Afrika zinazobadilishana lugha bado ni chache, dhaifu kimuundo, au zina alama dhaifu kwa maeneo ya kubadilishana lugha.

2. Pengo la uundaji modeli: Mifumo ya ASR ya lugha nyingi iliyopo haichukui kwa uwazi maeneo ya kubadilisha msimbo kama malengo ya uundaji modeli yenye usimamizi.

3. Pengo la kujifunza linalobadilika: Mbinu za nusu-angalizi na uboreshaji bado hazina uthabiti chini ya kelele za lebo bandia na kutokuwa na uwiano wa lugha.

4. Pengo la tathmini: WER ya jumla mara nyingi huficha mapungufu maalum ya mipaka na maalum ya lugha yanayofafanua ASR yenye kubadilishana lugha ndani ya sentensi iliyo mnene.

## 3 Mbinu

## 3.1 RQ1: Usanifu wa Korasi kwa ASR Mnene ya Mchanganyiko wa Msimbo wa Kiafrika

Swali la Utafiti. Je, korasi ya usemi ya Kiafrika yenye mchanganyiko wa msimbo inayozingatia isimu inawezaje kusanifiwa ili kunasa maeneo ya mabadiliko, kutofautisha mikopo kutoka kwa matukio halisi ya mabadiliko, na kusaidia mafunzo ya ASR yanayosimamiwa na ya nusu-kusimamiwa?

Kazi Husika na Kizuizi. Korasi zilizopo za mchanganyiko wa msimbo kama vile SEAME ziliboresha kwa kiasi kikubwa utafiti kuhusu ASR ya Mandarin–Kiingereza (Lyu et al., 2010), na seti za data za Kiafrika za lugha nyingi zimepanua ufunikaji wa usemi wa rasilimali chache (Dossou and Emezue, 2021; Emezue et al., 2025; Diack et al., 2026). Hata hivyo, rasilimali hizi hazikidhi kikamilifu mahitaji ya ASR mnene ya mchanganyiko wa msimbo ndani ya sentensi za Kiafrika. Seti nyingi za data zinasalia kuwa za lugha moja, zikiwa na ufafanuzi hafifu kwa mchanganyiko wa msimbo, au zisizofaa kimuundo kwa ajili ya ujifunzaji wa nusu-kusimamiwa.

Mbinu za nyongeza sintetiki zimependekezwa ili kupunguza uhaba wa data (Sharma et al., 2020; Yu et al., 2023; Hussein et al., 2023). Ingawa mbinu hizi zinaongeza kiasi cha data, mara nyingi zinashindwa kunasa tabia halisi ya mipaka ya mabadiliko, athari za utamkaji-shirikishi, na mifumo ya kijamiiisimu ya usemi wa asili. Vivyo hivyo, mbinu za uzalishaji wa maandishi zinazoongozwa na isimu (Pratapa et al., 2018) zinaboresha uhalali wa kisarufi lakini mara chache huunganishwa na uigaji wa kiwango cha usemi katika mazingira ya Kiafrika yenye rasilimali chache.

Kikwazo kikuu kwa hiyo si tu uhaba wa data, bali ni ukosefu wa seti za data zinazofaa kimuundo ambazo zinawakilisha kwa uwazi maeneo ya mabadiliko, zinasaidia mwingiliano wa lugha mbili, na kuwezesha ujifunzaji unaobadilika.

Mbinu Iliyopendekezwa. Tasnifu hii itaunda korasi ya Kiafrika iliyobadilishiwa msimbo iliyoarifiwa kiisimu, inayojikita katika Kihausa–Kiingereza na Kihausa–Kiyorùbá. Acha sehemu iliyo na lebo iashiriwe kwa

p03-01.png

ambapo X<sub>i</sub> ni ishara ya usemi, Y<sub>i</sub> ni unukuzi, L<sub>i</sub> ni mfuatano wa lebo za lugha katika kiwango cha tokeni, na B<sub>i</sub> ni seti ya lebo za eneo la ubadilishaji. Sehemu isiyo na lebo ni

p04-01.png

Badala ya kulazimisha fremu moja kamili ya ubadilishaji, itifaki ya ufafanuzi inafafanua eneo la ubadilishaji kama dirisha fupi la muda lililowekwa katikati ya mpito wa lugha katika kiwango cha tokeni. Eneo la ubadilishaji kwa usemi i linafafanuliwa kama

p04-02.png

ambapo T<sub>i</sub><sup>switch</sup> inaashiria nyakati za ubadilishaji zilizopangiliwa na δ inadhibiti upana wa dirisha la mpaka. Uundaji huu unashughulikia kwa uwazi utata katika upangiliaji wa mipaka, ikijumuisha mapumziko, utamkaji-shirikishi, na mipito ya taratibu, kama ilivyoangaziwa na changamoto za awali za ASR.

Ili kuboresha zaidi uhalisia na uwezo wa kupanuka, seti ya data itachanganya ukusanyaji wa data asilia na uongezaji sintetiki uliozuiliwa kiisimu. Kikundi kidogo cha sentensi zilizokusanywa kiasilia kitatumika kama data ya msingi kwa ajili ya kuzalisha maandishi ya ziada ya mchanganyiko wa msimbo ndani ya sentensi kwa kutumia modeli kubwa za lugha (LLMs). Mchakato wa uzalishaji utaongozwa na nadharia za kiisimu zilizoimarika, ikiwemo Nadharia ya Kizuizi cha Usawa (Equivalence Constraint Theory) (Poplack, 1980) na Muundo wa Mfumo wa Lugha Matriki (Matrix Language Frame Model) (Myers-Scotton, 1997). Miundo hii inahakikisha kwamba sentensi zinazozalishwa zinahifadhi uthabiti wa kisarufi, kudumisha muundo wa lugha matriki, na kuakisi mifumo halisi ya ubadilishaji inayoonekana katika usemi wa lugha mbili.

Maandishi yaliyozalishwa yatabadilishwa kuwa usemi kwa kutumia mifumo ya maandishi-kwa-usemi ya lugha nyingi, ikitoa sauti sintetiki inayokamilisha rekodi asilia huku ikidumisha uwezekano wa kiisimu. Mbinu hii mseto inawezesha upanuzi unaodhibitiwa wa mifano ya ubadilishaji huku ikihifadhi utofauti wa kisauti wa usemi wa ulimwengu halisi.

Itifaki ya ufafanuzi pia itatofautisha kwa uwazi ukopaji ya msamiati na matukio halisi ya ubadilishaji. Vipashio msingi ambavyo vimekuwa vya kawaida ndani ya lugha matriki vitawekewa lebo ipasavyo, huku vipindi vya lugha iliyopachikwa vinavyohifadhi utambulisho wa msamiati vikifafanuliwa kama maeneo ya ubadilishaji. Tofauti hii ni muhimu kwa kuepuka ukadiriaji wa kupita kiasi wa marudio ya ubadilishaji na kuhakikisha uundaji sahihi wa tabia ya usemi ya lugha mbili.

Mchango Unaotarajiwa. RQ1 inachangia rasilimali ya usemi ya Kiafrika yenye muundo wa kubadilisha msimbo na:

ufafanuzi wazi wa eneo la ubadilishaji,

lebo za lugha mbili za kiwango cha tokeni,

sehemu zilizowekwa lebo na zisizowekwa lebo kwa ajili ya ujifunzaji wa nusu-kusimamiwa,

Uongezaji wa sintetiki wenye msingi wa kiisimu unaoongozwa na Poplack na MLFM.

Hii inashughulikia moja kwa moja pengo la data ya kimuundo katika usemi mnene wa Kiafrika uliobadilishwa msimbo ndani ya sentensi na kutoa msingi wa uundaji unaozingatia mipaka na ujifunzaji unaobadilika.

## 3.2 RQ2: Kutokuwa na Uhakika wa Kiepistemolojia kwa Kuzingatia Mipaka kwa Ajili ya Kujifunza kwa Nusu-Usimamizi

Swali la utafiti. Je, ukosefu wa uhakika wa kiepistemolojia ni mkubwa zaidi kimfumo katika maeneo ya kubadilisha msimbo kuliko katika maeneo ya lugha moja, na je, ukosefu wa uhakika unaozingatia mipaka unaweza kuboresha uteuzi wa lebo bandia katika ASR ya kubadilisha msimbo iliyosimamiwa nusu?

Kazi Husika na Kizuizi. Kujifunza kwa nusu-simamia na kujifundisha kwa lebo-bandia kumeboresha ASR ya rasilimali chache kwa kutumia usemi usio na lebo (Zhang et al., 2020). Mbinu za uchujaji zinazozingatia kutokuwa na uhakika kama vile DUST huboresha ubora wa lebo-bandia kwa kutenga utabiri usioaminika (Khurana et al., 2021), na Monte Carlo Dropout inatoa ukadiriaji wa kivitendo wa kutokuwa na uhakika wa kiepistemolojia (Gal and Ghahramani, 2016). Hata hivyo, mbinu nyingi zilizopo zinakadiria kutokuwa na uhakika katika kiwango cha usemi na hazijaribu kama kutokuwa na uhakika kumejikita hasa katika maeneo ya mabadiliko. Mapitio ya urekebishaji yanaonyesha zaidi kwamba ubora wa lebo-bandia mara nyingi hushuka chini ya upendeleo wa lugha kuu katika mazingira ya lugha nyingi (Lugosch et al., 2022). Pengo kuu kwa hiyo ni kutokuwepo kwa uundaji wa modeli za kutokuwa na uhakika unaozingatia mipaka katika ASR yenye mabadiliko ya msimbo.

Msukumo wa Kiempiriki. Uchunguzi wa awali na tafiti za awali zinaonyesha kwamba makosa ya utambuzi katika ASR yenye mabadiliko ya msimbo yanajilimbikizia kwa kiasi kikubwa karibu na sehemu za mpito wa lugha (Yılmaz et al., 2018; Winata et al., 2023). Maeneo haya huleta mabadiliko ya ghafla katika fonolojia, msamiati, na muktadha wa lugha, ambayo yanakiuka dhana za uthabiti ambazo kwa kawaida hujifunzwa na modeli za ASR. Kwa sababu hiyo, usambazaji wa nyuma wa modeli unakuwa na uhakika mdogo, na kusababisha entropy ya juu ya utabiri karibu na mipaka ya mabadiliko.

Ili kuthibitisha dhana hii, tunafanya uchambuzi wa awali kwa kutumia modeli ya ASR ya lugha nyingi yenye Monte Carlo Dropout. Kutokuwa na uhakika kwa kila fremu kunakokotolewa katika matamshi yenye mabadiliko ya msimbo, na matokeo yanaonyesha miinuko thabiti ya entropy ya utabiri karibu na maeneo ya mabadiliko yaliyoandikwa ikilinganishwa na sehemu za karibu za lugha moja. Mwelekeo huu unaonyesha kwamba kutokuwa na uhakika wa kiepistemolojia hakusambazwi kwa usawa katika tamshi lote, bali badala yake kunainuliwa kwa utaratibu karibu na mipito ya lugha.

Uchunguzi huu unatoa usaidizi wa kijarabati kwa kuchukulia kutokuwa na uhakika wa mpaka kama ishara iliyopangwa, ikichochea matumizi yake kwa uteuzi wa lebo-bandia unaozingatia ubadilishaji na ujifunzaji unaobadilika katika ASR ya msimbo-uliochanganywa yenye rasilimali chache.

Mbinu Iliyopendekezwa. Acha modeli ya ASR yenye vigezo θ ifafanue usambazaji wa masharti

p05-01.png

Kwa kutumia Monte Carlo Dropout, M pitio za mbele za kistokastiki zinafanywa, zikitoa

p05-02.png

ambapo θ<sub>m</sub> inaashiria thamani ya kigezo iliyochukuliwa sampuli katika pitio m. Entropia ya utabiri katika kiwango cha tokeni inafafanuliwa kama

p05-03.png

ambapo V ni msamiati wa matokeo.

Tasnifu hii kwanza inachukulia kutokuwa na uhakika ulioinuka wa mpaka kama dhana inayoweza kujaribiwa, si dhana iliyokubaliwa bila uthibitisho. Wastani wa kutokuwa na uhakika katika maeneo ya mabadiliko utalinganishwa na wastani wa kutokuwa na uhakika katika maeneo ya lugha moja:

p05-04.png

p05-05.png

ambapo M<sub>i</sub> inaashiria maeneo ya lugha moja yasiyo ya mpaka. Swali la uchunguzi ni kama

p05-06.png

hudumu daima.

Kwa ujifunzaji wa nusu-kusimamiwa, lebo-bandia hutolewa kama

p05-07.png

Kutokuwa na uhakika katika kiwango cha tamko ni

p05-08.png

lakini mbinu inayopendekezwa pia inakokotoa kutokuwa na uhakika katika kiwango cha eneo karibu na madirisha ya mabadiliko:

p05-09.png

Badala ya kutupilia mbali tamko zima lenye mabadiliko mengi, mfumo utaweka uzani kwenye maeneo yenye kutokuwa na uhakika. Lengo la nusu-simamiwa ni

p05-10.png

ambapo

p05-11.png

inaashiria hasara ya ASR iliyosimamiwa inayokokotolewa kwenye usemi wenye lebo, na w<sub>j</sub> ni uzani unaozingatia kutokuwa na uhakika unaotokana na kutokuwa na uhakika wa kiwango cha tamko na eneo.

Ili kufanya uzani wa kutokuwa na uhakika uwe wazi, uzani wa kujiamini wa lebo-bandia unafafanuliwa kama

p05-12.png

ambapo U(X<sub>j</sub>) inaashiria kutokuwa na uhakika wa kiwango cha tamko, U<sub>bnd</sub>(X<sub>j</sub>) inaashiria kutokuwa na uhakika wa mpaka wa mabadiliko, na η, λ<sub>u</sub>, na λ<sub>b</sub> ni vigezo vya juu vya kuongeza ukubwa vinavyodhibiti ushawishi wa kutokuwa na uhakika wakati wa kujifunza kwa lebo-bandia. Tasnifu hii kwanza inachukulia kutokuwa na uhakika kwa mpaka ulioinuka kama dhana inayoweza kujaribiwa, si dhana iliyokubaliwa. Ili kufanya dhana hii iwe wazi, Kielelezo 2 kinaonyesha tabia inayotarajiwa ya kutokuwa na uhakika kwa kila fremu katika tamko, ambapo kutokuwa na uhakika kunafikia kilele karibu na maeneo ya mabadiliko ikilinganishwa na vipindi vya karibu vya lugha moja.

Wastani wa kutokuwa na uhakika katika maeneo ya mabadiliko utalinganishwa dhidi ya wastani wa kutokuwa na uhakika katika maeneo ya lugha moja:

p06-01.png

Kielelezo 2: Mchoro wa kutokuwa na uhakika wa kiepistemolojia kwa kila fremu katika tamko lenye mchanganyiko wa msimbo. Kutokuwa na uhakika kunatarajiwa kuongezeka karibu na maeneo ya mabadiliko na kubaki kwa kiwango cha chini katika sehemu za karibu za lugha moja. Maeneo yenye kivuli yanaonyesha madirisha ya mabadiliko yaliyofafanuliwa badala ya fremu moja kamili ya mpaka.

Mchango Unaotarajiwa. RQ2 inachangia mfumo wa kutokuwa na uhakika unaozingatia mipaka kwa ASR yenye mchanganyiko wa msimbo. Kwanza, inajaribu kwa majaribio ikiwa kutokuwa na uhakika wa kiepistemolojia kunainuliwa kwa utaratibu karibu na maeneo ya mabadiliko. Pili, inatumia kutokuwa na uhakika huo kuongoza uteuzi wa lebo-bandia na uzani katika ujifunzaji wa nusu-simamiwa, kwa lengo la kuboresha ufanisi wa data bila kutupilia mbali usemi wenye mabadiliko mengi ya kuelimisha.

## 3.3 RQ3: Urekebishaji Unaozingatia Mabadiliko na Usahaulifu wa Maafa

Swali la Utafiti. Je, urekebishaji unaozingatia mabadiliko unaochanganya utambuzi wa lugha saidizi, usimamizi wa eneo la mpaka, na uzani unaoongozwa na kutokuwa na uhakika unaweza kuboresha ASR mnene ya mchanganyiko wa msimbo ndani ya sentensi huku ukipunguza usahaulifu wa maafa katika lugha zote?

Kazi Husika na Kizuizi. Modeli za sasa za ASR za lugha nyingi huboresha wastani wa usahihi wa utambuzi lakini hubakia si thabiti katika maeneo ya mabadiliko (Yılmaz et al., 2018; Radford et al., 2022; Pratap et al., 2024). Utambuzi wa lugha (LID) umetumika kama uchakataji wa awali, usimamizi saidizi, au taarifa za uelekezaji (Lyu and Lyu, 2008; Shan et al., 2019; Zeng et al., 2019; Seki et al., 2018), lakini mara chache huunganishwa na usimamizi dhahiri wa eneo la mabadiliko katika mazingira ya ASR ya kisimbuzi–kisimbuaji. Mbinu zenye msingi wa adapta hupunguza uingiliaji lakini bado hutegemea data yenye lebo ya mchanganyiko wa lugha na mara nyingi hazitatui usahau wa ghafla (Kulkarni et al., 2023). Tafiti za urekebishaji wa lugha mbili za Kiafrika vilevile huripoti ukosefu wa usawa wa lugha na uharibifu baina ya lugha wakati wa uboreshaji (Babatunde et al., 2025b,a,c). Pengo kuu kwa hiyo ni kukosekana kwa lengo la urekebishaji linalozingatia ubadilishaji ambalo hulenga kwa dhahiri maeneo ya mpito na usawa baina ya lugha.

Mbinu Iliyopendekezwa. Kisimbuzi–kisimbuaji cha lugha nyingi au modeli ya ASR ya lugha nyingi iliyofunzwa awali itatumika kama kitambua msingi cha usemi. Badala ya kubadilisha lengo la kisimbuaji, kichwa saidizi cha LID kitaambatishwa kwenye uwakilishi wa kisimbuzi. Acha hasara ya kawaida ya ASR iwe

p06-02.png

Acha hasara saidizi ya utambuzi wa lugha iwe

p06-03.png

ambapo h<sub>u</sub> inaashiria uwakilishi wa kisimbuzi katika hatua ya muda au kipashio msingi u, ℓ<sub>u,c</sub> ni lebo sahihi ya lugha, na C ni seti ya madarasa ya lugha.

Lengo la pamoja basi ni

p06-04.png

ambapo λ inadhibiti nguvu ya usimamizi unaozingatia lugha. Ili kusisitiza maeneo ya ubadilishaji, kijenzi cha uzani kinachozingatia mipaka kinaongezwa:

p06-05.png

ambapo

p06-06.png

Lengo kamili la urekebishaji linakuwa

p06-07.png

ambapo γ inadhibiti mchango wa nusu-simamiwa.

Mchango Unaotarajiwa. RQ3 inachangia mkakati wa urekebishaji unaotambua ubadilishaji kwa ajili ya ASR ya Kiafrika yenye ubadilishaji msimbo mwingi wa ndani ya sentensi. Matokeo yanayotarajiwa si tu WER ya chini kwa ujumla, bali pia usawa wa lugha ulioboreshwa, hitilafu iliyopunguzwa ya eneo la mpaka, na usahaulifu mdogo wa ghafla wakati wa urekebishaji wa lugha mbili.

## 3.4 Mpango wa Ukusanyaji wa Data na Ufafanuzi

Tasnifu hii itaunda korasi za usemi zenye mchanganyiko wa msimbo za kujitokea na zenye muundo nusu kwa ajili ya Kihausa–Kiingereza na Kihausa–Kiyoruba chini ya idhini ya taarifa kutoka kwa wasemaji wa kujitolea. Lengo kuu litakuwa kwenye usemi wa mazungumzo ya kujitokea ili kunasa mifumo halisi ya mwingiliano wa lugha mbili, ingawa sehemu ndogo ya uchochezi iliyodhibitiwa inaweza kujumuishwa ili kuhakikisha ufunikaji wa kutosha wa miundo ya mabadiliko inayolengwa.

Kwa sababu mabadiliko mnene ya ndani ya sentensi yanayotokea kiasili yanaweza kuwa magumu kuchochewa kwa uthabiti, wasemaji watashiriki katika hali za mazungumzo zilizoongozwa zinazohusisha majadiliano yasiyo rasmi, usimuliaji hadithi, mazungumzo yanayolenga kazi, na maingizo ya mada ya lugha mbili yaliyoundwa kuhimiza tabia ya asili ya mabadiliko huku yakihifadhi kujitokea kwa mazungumzo.

Ukubwa wa lengo. Lengo la awali ni:

Saa 10 za hotuba iliyobadilishwa msimbo iliyonakiliwa kwa mkono na kuwekewa lebo kwa kila jozi ya lugha,

Saa 20+ za rekodi za kujitokea zisizo na lebo kwa kila jozi ya lugha.

Ingawa ukubwa wa korasi unaopendekezwa ni mdogo ikilinganishwa na seti kubwa sana za data za ASR za lugha nyingi, lengo la tasnifu hii si utendaji wa kigezo kikubwa pekee, bali ni uchunguzi wa modeli ya eneo la ubadilishaji, ujifunzaji unaobadilika, na mafunzo ya nusu-kusimamiwa yanayoongozwa na kutokuwa na uhakika chini ya hali halisi za rasilimali chache. Mchanganyiko wa hotuba yenye lebo, hotuba isiyo na lebo, na uongezaji sintetiki uliowekewa vikwazo vya kiisimu unatarajiwa kuboresha ufunikaji bora wa data zaidi ya kikundi kidogo kilichonakiliwa kwa mkono pekee.

Utofauti wa wazungumzaji. Washiriki watasawazishwa katika jinsia, vikundi vya umri, na asili za lahaja ili kunasa tofauti halisi katika hotuba ya lugha mbili.

Unukuzi na ufafanuzi wa mabadiliko. Hotuba iliyowekewa lebo itanakiliwa kwa mikono na wafafanuzi wa lugha mbili. Lebo za lugha kwa kiwango cha kipashio zitatolewa, na maeneo ya mabadiliko yatapangiliwa kwa hotuba. Mwongozo utatofautisha ukopaji wa msamiati na matukio halisi ya ubadilishaji. Kikundi kidogo cha data kitafafanuliwa mara mbili ili kukadiria upatanifu baina ya wafafanuzi.

Mwongozo wa ufafanuzi pia utashughulikia utata wa lugha na mwingiliano wa msamiati kati ya lugha. Katika hali ambapo kipashio msingi kinaweza kumilikiwa na lugha zote mbili, wafafanuzi watazingatia matamshi, dhima ya kisintaksia, muktadha wa mazungumzo, na nia ya mzungumzaji kabla ya kuweka lebo. Vipengele vyenye utata vinaweza kupokea ufafanuzi wa mapitio mawili wakati wa udhibiti wa ubora.

Itifaki itatofautisha zaidi ukopaji wa msamiati na matukio halisi ya ubadilishaji msimbo. Maumbo yaliyokopwa ambayo yameunganishwa kifonolojia au kileksika katika lugha msingi hayatachukuliwa moja kwa moja kama matukio ya ubadilishaji, hivyo kupunguza mfumuko bandia wa makadirio ya msongamano wa ubadilishaji.

Mgawanyo wa seti ya data. Korasi itagawanywa katika seti za mafunzo, uthibitishaji, na majaribio kwa utenganishaji wa wazungumzaji na msongamano wa ubadilishaji uliosawazishwa.

## 3.5 Masuala ya Kimaadili

Washiriki wote watatoa ridhaa ya kufahamishwa. Data zitafanywa bila majina, kuhifadhiwa kwa usalama, na kutumika kwa ajili ya utafiti pekee. Rekodi nyeti zitashughulikiwa kwa ulinzi wa ziada wa faragha, na taarifa zinazoweza kumtambulisha mtu binafsi zitaondolewa kutoka kwa data na metadata zilizotolewa.

## 4 Mpangilio wa Majaribio na Misingi

## 4.1 Mifumo ya Msingi

Ili kutenga mchango wa kila kipengele kilichopendekezwa, majaribio yatalinganisha dhidi ya:

Msingi wa lugha nyingi usio na urekebishaji. Modeli ya ASR ya lugha nyingi iliyofunzwa awali inayotathminiwa moja kwa moja kwenye Kihausa–Kiingereza na Kihausa–Kiyoruba bila uboreshaji.

Msingi wa uboreshaji wa kawaida. Uboreshaji kamili unaosimamiwa kwenye korasi iliyo na lebo za mchanganyiko wa msimbo kwa kutumia Eq. 16.

Msingi wa kujifundisha rahisi. Kujifundisha kwa lebo-bandia kwa kutumia usemi usio na lebo bila uteuzi au uzani unaozingatia kutokuwa na uhakika.

Msingi wa pamoja wa ASR + LID. Modeli ya kazi nyingi iliyofunzwa kwa Eq. 18 lakini bila uzani unaozingatia mipaka.

## 4.2 Vibadala Vilivyopendekezwa

Mfumo uliopendekezwa utatathminiwa kwa nyongeza:

kujifundisha kwa kuongozwa na kutokuwa na uhakika,

uchujaji wa kutokuwa na uhakika unaozingatia mipaka,

mafunzo ya pamoja yanayozingatia ubadilishaji na LID saidizi,

modeli kamili inayochanganya ujifunzaji wa nusu-simamiwa unaozingatia mipaka na urekebishaji unaozingatia ubadilishaji.

## 4.3 Vipimo vya Tathmini

Utendaji utapimwa kwa kutumia vipimo saidizi:

Kiwango cha Makosa ya Maneno (WER). WER ya jumla inafafanuliwa kama

p08-01.png

ambapo S, D, na I zinaashiria hesabu za ubadilishaji, ufutaji, na uingizaji, na N ni idadi ya maneno ya marejeleo.

WER ya eneo la ubadilishaji. Ili kutathmini utendaji mahususi wa mpito, WER ya eneo la ubadilishaji itakokotolewa kwa vipashio msingi vilivyopangiliwa na madirisha ya mipaka.

WER mahususi ya lugha. WER tofauti itahesabiwa kwa sehemu za Hausa, Kiingereza, na Yorùbá. Ukosefu wa usawa wa lugha utafupishwa kama

p08-02.png

Uwekaji viwango. Hitilafu ya Usawazishaji Inayotarajiwa (ECE) itatumika kutathmini jinsi uaminifu wa modeli unavyolingana na usahihi wa kijarabati.

Mfumo huu wa vipimo vingi umechochewa na kazi ya tathmini iliyotangulia inayoonyesha kwamba WER ya jumla peke yake mara nyingi huficha ukosefu wa uwiano wa lugha na kushindwa kwa mipaka ya eneo.

## Mapungufu

Vikwazo kadhaa vinapaswa kutambuliwa. Kwanza, korasi inayopendekezwa itabaki kuwa ndogo ikilinganishwa na seti kubwa sana za data za lugha nyingi. Pili, tasnifu inaangazia Hausa–Kiingereza na Hausa–Yorùbá kama tafiti kifani, hivyo ujumlishaji mpana kwa jozi nyingine za lugha za Kiafrika utahitaji uthibitisho wa baadaye. Tatu, ufafanuzi wa eneo la kubadilisha unabaki kuwa mgumu katika hali za mkopo, mwingiliano, au mpito wa polepole. Nne, kutokuwa na uhakika wa kiepistemolojia utakadiriwa kwa kutumia Monte Carlo Dropout, ambayo ni ya vitendo lakini si njia kamili ya Bayesian. Aidha, mifumo ya maandishi-hadi-sauti ya lugha nyingi huenda isitoe kikamilifu sifa za kifonetiki na kiimbo za usemi wa kubadilisha msimbo wa Kiafrika unaotokea kiasili. Kwa hiyo, uongezaji sintetiki utachukuliwa hasa kama nyenzo saidizi badala ya mbadala wa usemi wa lugha mbili uliokusanywa kiasili.

Hatimaye, vikomo vya kikokotozi vinaweza kuzuia idadi ya pasi za mbele za kistokastiki na kiwango cha majaribio ya uondoaji vipengele.

## 5 Hitimisho

Tasnifu hii inapendekeza mfumo wa kujirekebisha na unaoongozwa na kutokuwa na uhakika wa kiepistemolojia kwa ajili ya ASR ya Kiafrika yenye rasilimali chache na yenye mchanganyiko mwingi wa ndani ya sentensi uliobadilishwa msimbo, ikitumia Hausa–Kiingereza na Hausa–Yorùbá kama tafiti kifani. Kwa kuchanganya muundo wa korasi ulio na muundo, uchanganuzi wa kutokuwa na uhakika unaozingatia mipaka, na urekebishaji wa lugha nyingi unaozingatia ubadilishaji, kazi hii inalenga kuboresha uthabiti wa utambuzi katika mazingira ambapo mifumo ya sasa ya ASR bado ni dhaifu. Kwa mapana zaidi, tasnifu hii inaweka usemi wa lugha nyingi wa Kiafrika kama uwanja mkali wa majaribio kwa ajili ya kuunda mifumo ya ASR yenye ufanisi wa data na msingi wa kilugha.

## Marejeo

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel Preoţiuc-Pietro, and 1 others. 2021. MasakhaNER: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

Maryam Al Ali and Hanan Aldarmaki. 2024. Mixat: A data set of bilingual emirati-english speech. In Proceedings of the 11th Workshop on Spoken Language Technologies for Under-Resourced Languages (SIGUL 2024). Used here as the cited 2024 Arabic–English code-switching dataset paper.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025a. Beyond monolingual limits: Fine-tuning monolingual ASR for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025b. Beyond monolingual limits: Fine-tuning monolingual asr for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25. Association for Computational Linguistics.

Oreoluwa Babatunde, Victor Olufemi, Emmanuel Bolarinwa, Kausar Moshood, and Chris Chinenye Emezue. 2025c. Beyond monolingual limits: Fine-tuning monolingual ASR for yoruba-english code-switching. In Proceedings of the Seventh Workshop on Computational Approaches to Linguistic Code-Switching, pages 18–25. Alias key retained to match manuscript.

Abdoulaye Diack, Patrick Nelson, Kossi Agbesi, and 1 others. 2026. WAXAL: A large-scale multilingual african language speech corpus. arXiv preprint arXiv:2602.02734.

Bonaventure F. P. Dossou and Chris Chinenye Emezue. 2021. OkwuGbé: End-to-end speech recognition for fon and igbo. In Proceedings of the Fifth Workshop on Widening Natural Language Processing, pages 1–4, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Chris Chinenye Emezue, Bonaventure Dossou, Abdoulaye Diallo, David Ifeoluwa Adelani, and 1 others. 2025. The NaijaVoices dataset: Cultivating large-scale, high-quality, culturally-rich speech data for african languages. arXiv preprint arXiv:2505.20564.

Yarin Gal and Zoubin Ghahramani. 2016. Dropout as a Bayesian approximation: Representing model uncertainty in deep learning. Proceedings of the 33rd International Conference on Machine Learning, 48:1050–1059.

Amir Hussein, Abhijit Biswas, Emre Yılmaz, and Henk van den Heuvel. 2023. Speech collage: Code-switching data augmentation without TTS. arXiv preprint arXiv:2309.15674.

Sameer Khurana, Niko Moritz, Takaaki Hori, and Jonathan Le Roux. 2021. Unsupervised domain adaptation for speech recognition via uncertainty driven self-training. In ICASSP 2021 – 2021 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6553–6557. IEEE.

Atharva Kulkarni, Maryam Al Ali, and Hanan Aldarmaki. 2023. Code-switched speech recognition using transformer code switching and post adapter code switching with massively multilingual speech models. arXiv preprint arXiv:2310.07423.

Yue Liang, Zhenhua Chen, and Haizhou Li. 2023. Speech editing for code-switching speech data augmentation. arXiv preprint arXiv:2306.08588.

Loren Lugosch, Tatiana Likhomanenko, Gabriel Synnaeve, and Ronan Collobert. 2022. Pseudo-labeling for massively multilingual speech recognition. In ICASSP 2022 – 2022 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 7687–7691. IEEE.

Dau-Cheng Lyu and Ren-Yuan Lyu. 2008. Language identification on code-switching utterances using multiple cues. In Proceedings of Interspeech 2008, pages 2506–2509. ISCA.

Dau-Cheng Lyu, Tien-Ping Tan, Eng-Siong Chng, and Haizhou Li. 2010. SEAME: A mandarin-english code-switching speech corpus in south-east asia. In Proceedings of Interspeech 2010, pages 1986–1989. ISCA.

Carol Myers-Scotton. 1997. Duelling Languages: Grammatical Structure in Code-Switching. Oxford University Press, Oxford.

Tuan Nguyen, Xiang Li, and Pascale Fung. 2022. Synthetic code-switched text generation for semi-supervised bilingual ASR. arXiv preprint arXiv:2210.12214.

Shana Poplack. 1980. Sometimes i'll start a sentence in spanish y termino en español: Toward a typology of code-switching. Linguistics, 18(7-8):581-618.

Vineel Pratap, Andros Tjandra, Bowen Shi, Paden Tomasello, Arun Babu, Sayani Kundu, Ali Elkahky, Zhaoheng Ni, Apoorv Vyas, Maryam Fazel-Zarandi, Alexei Baevski, Yossi Adi, Xiaohui Zhang, Wei-Ning Hsu, Alexis Conneau, and Michael Auli. 2024. Scaling speech technology to 1,000+ languages. Journal of Machine Learning Research, 25(97):1–52.

Adithya Pratapa, Monojit Choudhury, and Sunayana Sitaram. 2018. Language modeling for code-mixing: The role of linguistic theory based synthetic data. In Proceedings of the 56th Annual Meeting of the Association for Computational Linguistics (ACL), pages 1543–1553.

Alec Radford, Jong Wook Kim, Tao Xu, Greg Brockman, Christine McLeavey, and Ilya Sutskever. 2022. Robust speech recognition via large-scale weak supervision. arXiv preprint arXiv:2212.04356.

Hiroshi Seki, Shinji Watanabe, Takaaki Hori, Jonathan Le Roux, and John R. Hershey. 2018. An end-to-end language-tracking speech recognizer for mixed-language speech. In ICASSP 2018 – 2018 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 4919–4923. IEEE.

Changhao Shan, Chao Weng, Guangsen Wang, Dan Su, and Dong Yu. 2019. Investigating end-to-end speech recognition for mandarin-english code-switching. In ICASSP 2019 – 2019 IEEE International Conference on Acoustics, Speech and Signal Processing, pages 6056–6060. IEEE.

Prashant Sharma, Emre Yılmaz, Henk van den Heuvel, and David A. van Leeuwen. 2020. Improving low-resource code-switched ASR using synthetic data augmentation. In Proceedings of Interspeech 2020.

Sunayana Sitaram, Monojit Choudhury, Kalika Bali, Yulan He, Sudha Rao, and Alan W. Black. 2019. A survey of code-switched speech and language processing. Computer Speech & Language, 54:28–44.

Genta Indra Winata, Andrea Madotto, Zhaojiang Lin, and Pascale Fung. 2023. Code-switching in speech and language processing: A survey. IEEE/ACM Transactions on Audio, Speech, and Language Processing, 31:146–166.

Emre Yılmaz, Henk van den Heuvel, and David A. van Leeuwen. 2018. Acoustic and language modelling for code-switching speech recognition. Speech Communication, 105:1–12.

Jiatong Yu, Bohan Li, Shuo Zhang, and Helen Meng. 2023. Synthetic code-switching data augmentation for end-to-end speech recognition. arXiv preprint arXiv:2303.10949.

Zhiping Zeng, Yerbolat Khassanov, Van Tung Pham, Haihua Xu, Eng Siong Chng, and Haizhou Li. 2019. On the end-to-end solution to mandarin-english code-switching speech recognition. In Proceedings of Interspeech 2019, pages 2165–2169. ISCA.

Yu Zhang, James Qin, Daniel S. Park, Wei Han, Chung-Cheng Chiu, Ruoming Pang, Quoc V. Le, and Yonghui Wu. 2020. Pushing the limits of semi-supervised learning for automatic speech recognition. arXiv preprint arXiv:2010.10504.
