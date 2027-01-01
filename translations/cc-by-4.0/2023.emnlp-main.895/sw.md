> Machine translation (sw) of "LIMIT: Language Identification, Misidentification, and Translation using Hierarchical Models in 350+ Languages" by Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, https://aclanthology.org/2023.emnlp-main.895/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## LIMIT: Utambuzi wa Lugha, Utambuzi Mbaya, na Tafsiri kwa Kutumia Modeli za Kihierarkia katika Lugha 350+

Milind Agarwal, Md Mahfuz Ibn Alam, Antonios Anastasopoulos

**Taasisi**  
Milind Agarwal  
Md Mahfuz Ibn Alam  
Antonios Anastasopoulos  
Department of Computer Science, George Mason University  


## Muhtasari

Kujua lugha ya maandishi/sauti ya pembejeo ni hatua ya kwanza muhimu kwa kutumia karibu kila zana ya NLP kama vile viwekaji lebo, vichanganuzi, au mifumo ya tafsiri. Utambuzi wa lugha ni tatizo lililofanyiwa utafiti wa kina, wakati mwingine hata kuchukuliwa kuwa limetatuliwa; kihalisi, kutokana na ukosefu wa data na changamoto za kikompyuta, mifumo ya sasa haiwezi kutambua kwa usahihi lugha nyingi kati ya lugha 7000 za dunia. Ili kukabiliana na kikwazo hiki, kwanza tunakusanya korasi, MCS-350, ya hadithi za watoto za lugha nyingi na sambamba 50K katika lugha 350+. MCS-350 inaweza kutumika kama kigezo cha utambuzi wa lugha wa maandishi mafupi na kwa mielekeo mipya ya tafsiri 1400+ katika lugha za India na za Afrika zenye rasilimali chache. Pili, tunapendekeza modeli mpya ya kihierarkia ya utatuzi wa utabiri mbaya, LIMIT, kwa ajili ya utambuzi wa lugha ambayo inapunguza makosa kwa 55% (kutoka 0.71 hadi 0.32) kwenye seti yetu ya data ya hadithi za watoto iliyokusanywa na kwa 40% (kutoka 0.23 hadi 0.14) kwenye kigezo cha FLORES-200. Mbinu yetu inaweza kupanua ufunikaji wa utambuzi wa lugha katika lugha zenye rasilimali chache kwa kutegemea tu mifumo ya utabiri mbaya wa kimfumo, ikiepuka hitaji la kufunza upya modeli kubwa kutoka mwanzo.

## 1 Utangulizi

Kujenga zana za uchakataji wa lugha asilia (NLP) kama vile tafsiri ya mashine, utambuzi wa lugha, viwekaji lebo vya aina za maneno (POS), n.k. kunazidi kuhitaji data na rasilimali za kikompyuta zaidi na zaidi. Ili kupata utendaji mzuri kwenye idadi kubwa ya lugha, uchangamano wa modeli na wingi wa data lazima viongezwe. Hata hivyo, kwa wingi wa lugha 7000 za dunia, kiasi kikubwa cha data mara nyingi hakipatikani jambo ambalo linaunda kizuizi kikubwa cha kuingia (Blasi et al., 2022; Joshi et al., 2020; Khanuja et al., 2023). Kuongeza uchangamano wa modeli kwa modeli za kiwango kikubwa pia kunahitaji kiasi kikubwa kisicholingana cha rasilimali za kikokotozi, jambo linalozidi kuwakatisha tamaa watafiti kufanya kazi kuelekea kujumuisha lugha hizi katika mifumo ya kisasa ya NLP.

p01-01.png

Kielelezo 1: Lugha nyingi katika seti yetu ya data zinatoka Bara Ndogo ya India na Afrika Kusini mwa Jangwa la Sahara, pamoja na wachache muhimu kutoka Ulaya (hasa katika nafasi ya tafsiri sambamba ya lugha yenye rasilimali nyingi inayopatikana kwa kila hadithi). Rangi kwa upana inaonyesha bara au eneo (Amerika Kaskazini, Amerika Kusini, Afrika, Ulaya, Asia, Oceania) na ukubwa unaonyesha idadi ya lugha kwa kila nchi katika seti yetu ya data.

Mbinu maarufu ya ukusanyaji wa data ni uchimbaji wa wavuti kwa kiwango kikubwa (Tiedemann and Nygaard, 2004; Bañón et al., 2020; Schwenk et al., 2021b), ambapo sehemu kubwa za mtandao huchunguzwa ili kupata data zoezi kwa algoriti za NLP zinazohitaji data nyingi. Wakati zinapokabiliwa na sentensi au kishazi, algoriti kama hizo lazima zijue jinsi ya kupanga kwa uhakika maandishi haya katika kikundi sahihi cha lugha. Kwa kuwa wavuti imejaa maudhui katika lugha mbalimbali, modeli inahitaji kutambua maandishi katika idadi kubwa ya kutosha ya lugha hizi kwa usahihi wa juu. Kutambua maandishi sambamba ya lugha mbili ni jambo linalohitaji hata zaidi kwani mfumo wa tafsiri ya mashine lazima pia upatikane ili kutambua na kupanga kwa usahihi data sambamba (Vegi et al., 2022; Kunchukuttan et al., 2018). Mbinu hii ya ukusanyaji wa data inakuwa isiyoweza kufikiwa kwa lugha zenye rasilimali chache kwa sababu modeli za tafsiri za ubora wa juu kwa kawaida zinahitaji kiasi kikubwa cha data sambamba kwa mafunzo, ambayo mara nyingi haipatikani. Bila utambuzi wa lugha wa ubora wa juu na mfumo wa tafsiri, inakuwa vigumu kivitendo kuchimba mtandao kwa ajili ya maandishi muhimu wakati wa juhudi hizo za ukusanyaji. Zaidi ya hayo, utabiri usio sahihi wa algoriti za utambuzi wa lugha na ukusanyaji wa data unaweza kuongeza kelele baina ya madarasa, ukipunguza ubora wa data iliyovunwa, na kudhuru utendaji katika kazi za mtiririko wa chini bila vipimo imara vya tathmini ya ubora (Kocyigit et al., 2022).

Tunawezaje kushughulikia changamoto hizi na kujenga utambuzi na tafsiri ya ubora wa juu kwa lugha zenye rasilimali chache?

Uundaji wa Rasilimali Kwa kuangazia hitaji la uundaji wa rasilimali katika lugha zenye rasilimali chache, kwanza tunashiriki seti mpya ya data sambamba ya hadithi za watoto, MCS-350, iliyoundwa kwa kutumia rasilimali mbili: African Storybooks Initiative na hazina ya kidijitali ya shirika lisilo la faida la Kihindi la Pratham Books, Storyweaver (inayopatikana chini ya leseni ruhusu za Creative Commons). Seti ya data iliyounganishwa inajumuisha hadithi sambamba za awali na zilizotafsiriwa na binadamu katika lugha zaidi ya 350 (zilizoonyeshwa kwenye Mchoro 1) na tunaziunganisha, kuzichakata kabla, na kuzipanga ili ziweze kutumiwa kwa urahisi na watafiti wa NLP kwa mafunzo na upimaji (§2).

Tafsiri ya Mashine Tukiwa na hadithi sambamba katika lugha nyingi za Kiafrika na za India zenye rasilimali chache, tunashughulikia tafsiri ya mashine katika hali zenye vikwazo vya rasilimali baadaye. Ikiwa tunalenga kukusanya data sambamba katika lugha zenye rasilimali chache, utambuzi wa lugha wenyewe hautoshi na tunahitaji pia modeli za tafsiri za ubora wa juu. Tunatumia modeli ya tafsiri ya lugha nyingi iliyofunzwa awali (Alam na Anastasopoulos, 2022) na kuchunguza mafunzo kwa vitengo vya adapta vya ngazi ya lugha na ngazi ya familia ya lugha kwa mpangilio wa daraja ili kutafsiri hadithi za watoto katika ngazi ya ukurasa (§3).

Utambuzi wa Lugha Hatimaye, tunashughulikia kizuizi kikubwa zaidi katika juhudi za ukusanyaji wa data za lugha yenye rasilimali chache - utambuzi wa lugha. Tunapendekeza LIMIT - mbinu ya uundaji modeli wa daraja yenye msingi wa utambuzi potofu kwa ajili ya utambuzi wa lugha, ambayo hutumia data na rasilimali za kikokotozi kwa ufanisi na kuonyesha ujumlishaji wa kikoa mtambuka. Mbinu iliyopendekezwa inasisimua kwa sababu tofauti na modeli za utambuzi wa lugha zilizochapishwa awali kama AfroLID (Adebara et al., 2022), CLD3 (Salcianu et al., 2020) na Franc, LIMIT huepuka kufunza modeli kubwa za lugha nyingi kwa seti mpya ya lugha na bado inazishinda mifumo iliyopo. Modeli kubwa za lugha nyingi mara nyingi huhitaji maelfu ya sentensi kwa mafunzo, kwa mfano. AfroLID (Adebara et al., 2022) hukusanya na kufunza kwa zaidi ya sentensi 4000 kwa kila lugha. Kwa upande mwingine, kwa lugha nyingi zenye rasilimali chache nchini India na Afrika, huenda tusiweze hata kukusanya sentensi 1000 mwanzoni 2. Pia, tofauti na kazi nyingine za hivi karibuni katika utambuzi wa lugha wa daraja (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019), kazi yetu inajitokeza kwa sababu inazingatia utabiri potofu unaofanywa na modeli zilizofunzwa zilizopo. Tofauti na kazi nyingine, haitabiri kikundi/familia ya lugha kwanza, bali hujifunza moja kwa moja uhusiano wa mkanganyiko kati ya jozi za lugha (ambazo huenda zisitoke familia moja ya lugha). Kwa kutumia vitengo vilivyopangwa kihierarkia juu ya modeli ya mzizi, tunaepuka kufunza upya kabisa, na hivyo kuokoa rasilimali za kikokotozi, huku tukiongeza ufunikaji katika lugha nyingi mpya na zisizofanyiwa utafiti wa kutosha na jozi za lugha (hasa zile kati ya lugha mbili zenye rasilimali chache) (§4).

p02-01.png

Jedwali la 1: Seti yetu ya data iliyokusanywa ya MCS-350 ina hadithi kutoka seti mbalimbali za familia za lugha, nyingi zikitoka Afrika na India. Familia za lugha maarufu zenye sentensi 20K+ katika lugha mbalimbali zimeonyeshwa.

Kwa muhtasari, michango yetu mikuu ni:

1. Tunakusanya MCS-350, seti ya data ya hadithi za watoto sambamba za 50K+ kutoka African Storybooks Initiative na Storyweaver katika lugha 350+ (§2).

2. Tunashiriki kigezo cha tafsiri ya mashine kinachowezesha tathmini ya tafsiri katika mielekeo mipya zaidi ya 1400 ya tafsiri (§3).

3. Tunapendekeza LIMIT, modeli ya kihierarkia inayotegemea utambuzi potofu, inayoweza kutumia data chache ili kutambua vyema lugha zenye rasilimali chache (§4).

p03-01.png

Jedwali la 2: MCS-350 inawezesha tathmini ya MT kati ya jozi mpya 1400+ ikilinganishwa na vigezo vilivyopo.

## 2 Ukusanyaji wa Data wa MCS-350

Tunabainisha hazina mbili kubwa za sambamba - African Storybooks Initiative na Storyweaver ya Pratham Books, zote zikiwa chini ya Leseni za Creative Commons zinazoruhusu, huku vitabu vyao vya hadithi vikipatikana kwa matumizi yasiyo ya kibiashara na ya utafiti. African Storybooks Initiative hupangisha hadithi za watoto zilizotafsiriwa kwa sambamba na kuthibitishwa na binadamu katika lugha zaidi ya 200 za Afrika. Pratham Books ni mchapishaji wa India asiye wa kibiashara ambaye lengo lake ni kuongeza ujuzi wa kusoma na kuandika wa watoto na watu wazima sawa katika lugha za India. Hazina yao ya kidijitali, Storyweaver, huchapisha hadithi zilizotafsiriwa kwa sambamba katika lugha 300+. Hii inajumuisha sio tu lugha za India bali pia lugha za Afrika, Ulaya, na za Asili kutoka Amerika.

## 2.1 Seti ya Data Sambamba

Tunakusanya hadithi kupitia mchanganyiko wa uvunaji wa data mtandaoni na API za umma, kuzichakata awali ili kuondoa maandishi yasiyolingana/siyo sahihi, kutoa maandishi ya lugha moja kwa ajili ya utambuzi wa lugha na maandishi sambamba kwa ajili ya tafsiri ya mashine. Tunadumisha metadata kuhusu waandishi, watafsiri, wachoraji, kiwango cha usomaji, tafsiri sambamba, na hakimiliki kwa kila hadithi. Tunaondoa hadithi ambazo ni tupu au zile kutoka lugha zisizo za Kiingereza ambazo zina zaidi ya 50% ya kurasa zenye maandishi mengi ya Kiingereza kwa uhakika wa 90% kwa kutumia langdetect (Nakatani, 2010). Hii inatuacha na hadithi takriban 52K. Kumbuka kwamba African Storybooks Initiative na Pratham Storyweaver zote zinathibitisha hadithi na lugha kwa binadamu. Hata hivyo, kuna miradi kadhaa ya tafsiri iliyoachwa na hadithi zilizokamilishwa lakini ambazo hazijathibitishwa zinazohitaji ukaguzi wa kiotomatiki. Kwa hiyo, uchakataji wetu wa awali unakusudiwa kwa hadithi ambazo hazijathibitishwa, na unaweza kuingiza kelele katika data iliyokusanywa. Kwa kuboresha vichujio vya uchakataji wa awali, kuna uwezekano kwamba tunaweza kuboresha zaidi ubora wa hadithi ambazo hazijathibitishwa katika korasi. Hadithi zilizokusanywa katika hatua ya kabla ya kuunganishwa zinapatikana pamoja na metadata zake zinazohusiana katika hazina.

p03-02.png

Jedwali la 3: Seti yetu ya data ina hadithi katika mifumo mingi ya uandishi isiyokuwa ya Kilatini, hasa zile kutoka Bara Ndogo la India. Mifumo mashuhuri ya uandishi isiyo ya Kilatini katika MCS-350 imeonyeshwa hapo juu.

## 2.2 Nyaraka za lugha nyingi

MCS-350 ina hadithi za lugha nyingi zenye vitambulishi vya lugha vinavyoashiriwa na L<sub>1</sub>_L<sub>2</sub> kwa hadithi ya lugha nyingi katika L<sub>1</sub> na L<sub>2</sub>. Hadithi kama hizo zinajumuisha maandishi katika lugha nyingi ndani ya ukurasa mmoja. Maandishi yanaweza kuwa yamechanganywa msimbo au yamewasilishwa kwa mfululizo. Ili kutoa sentensi sambamba nyingi iwezekanavyo kusaidia lugha zilizo hatarini na pia kuunda mielekeo mipya ya tafsiri, tunatumia ulinganishaji unaotegemea ufanano wa mifuatano ya herufi kutambua sehemu zinazolingana na lugha yenye rasilimali nyingi katika jozi, na hivyo kuzalisha kiotomatiki sentensi sambamba kutoka kurasa 10K katika lugha 52. Kwa mfano, kupitia mchakato huu, tulitoa sentensi 1000+ katika Kui (sentensi 0 kabla ya utoaji), lugha ya Kidravidi ya wachache yenye takriban wazungumzaji asilia 900K. Tulithibitisha kwa mikono maandishi yote ya lugha moja yaliyotolewa baada ya kutumia ulinganishaji wa mifuatano ya herufi kwenye hadithi za lugha nyingi.

## 2.3 Aina/Lahaja za Lugha

Tunajaribu kutenganisha aina/lahaja za lugha katika madarasa ya kipekee ya utabiri ikiwa kuna data zoezi za kutosha kwao (≥ sentensi 1000). Ikiwa msimbo wa ISO haupatikani kwa lahaja hiyo, tunapeana jina la darasa lenye msimbo wa ISO na mgawanyo uliobainishwa kama: ISO_SUBDIVISION. Kwa mfano, tulitenganisha lahaja ya South Bastar ya Gondi (GON_BASTAR, sentensi 4000+) kutoka kwa msimbo wa lugha ya jumla ya Gondi (GON). Kwa tathmini na ulinganishaji wa haki, tunatoa ulinganishaji wa mikono kwa vitambulishi vyovyote visivyo vya kawaida kutoka kwa nafasi ya matokeo ya zana mbalimbali za utambuzi wa lugha. Lahaja zenye data chache sana zinaunganishwa katika lugha yao kuu, k.m., "Bangla (Bangladesh)" imeunganishwa katika "Bengali".

## 2.4 Muhtasari wa Data

MCS-350 inashughulikia zaidi ya lugha 350 kutoka kwa kundi mbalimbali la familia za lugha. Katika Jedwali 1, tunashiriki idadi ya lugha na idadi ya sentensi katika kila familia ya lugha katika seti ya data. Data imegawanywa takriban kwa usawa kati ya hadithi kutoka familia kubwa za lugha za Kiniger-Kongo na Kiindo-Ulaya, pamoja na kundi dogo lenye ukubwa fulani katika familia nyingine za lugha kama vile Nilo-Saharan, Sino-Tibetan, Austronesian, Dravidian, Creole, n.k. Takriban 70% ya lugha za seti ya data hutumia hati ya Kilatini au vibadala vyake vilivyopanuliwa vyenye alama za matamshi. Hata hivyo, data bado ni tajiri kimaandishi, na hadithi zenye hati zisizo za Kilatini ziko kwa wingi, zilizoorodheshwa katika Jedwali 3.

p04-01.png

Jedwali 4: spBLEU katika mielekeo 176 ya tafsiri inayohusisha lugha za Afrika, tunaona kwamba kujumuisha taarifa za kifilojenetiki husaidia katika tafsiri, huku modeli ya F-Fine inayotegemea familia ikionyesha utendaji bora, kwa wastani. Avg AFRI→AFRI inaashiria wastani wa jumla wa spBLEU wa tafsiri kati ya lugha mbili za Afrika. Avg X/Y→ENG/FRA na Avg ENG/FRA→X/Y zinaashiria kutafsiri kuingia na kutoka Kiingereza/Kifaransa mtawalia. Mabano chini ya wastani yanawakilisha mkengeuko sanifu. Msingi unarejelea modeli ya DeltaLM iliyoboreshwa kwenye lugha 26 bila adapta. Tunaweza kuona kwamba ni vigumu zaidi kutafsiri kutoka Kiingereza kuliko kuingia Kiingereza.

p04-02.png

Jedwali 5: Licha ya MCS-350 na FLORES-200 kuwa na vikoa tofauti sana, mielekeo kadhaa ya tafsiri inaona maboresho ya kuvuka vikoa. ∆ inaashiria maboresho ya spBLEU katika modeli ya F-Fine juu ya Msingi

Ikilinganishwa na vigezo vya tafsiri ya lugha nyingi kama vile NTREX (data sambamba ya lugha 128; Federmann et al., 2022), FLORES-200 (n-way, lugha 200; NLLB Team et al., 2022), au OPUS-100 (data sambamba kwa lugha 99 kwenda/kutoka Kiingereza; Aharoni et al., 2019), kigezo chetu kinaleta hadi lugha 82 mpya na kusababisha zaidi ya jozi za lugha 1400 mpya (angalia Jedwali 2).

## 3 Kigezo cha Tafsiri ya Mashine

Ingawa ni kweli kwamba uundaji wa rasilimali katika lugha zenye rasilimali chache unahitaji utambuzi wa lugha wa kina na wa ubora wa juu, kukusanya data sambamba kunahitaji pia MT ya ubora wa juu (§1). Katika sehemu hii, tunachunguza vitengo vya adapta vya ngazi mbalimbali vinavyotegemea filojenia ili kuboresha ubora wa tafsiri kati ya lugha mbili za Afrika, na kati ya lugha za Afrika na Kiingereza/Kifaransa.

## 3.1 Data

Tunatumia asili sambamba ya hadithi za watoto katika MCS-350 na kuhakikisha kuwa hadithi zote za mafunzo zinatengwa na hadithi za majaribio (kurasa 1000). Hili linafanywa ili kupata makadirio halisi zaidi ya ubora wa tafsiri kwenye hadithi mpya. Kwa lugha zenye < kurasa 1000 katika hadithi zote, tunatumia seti za majaribio za kurasa 500.

## 3.2 Mipangilio ya Majaribio

Kama msingi wetu, tulitumia modeli kutoka kwa Alam na Anastasopoulos (2022), ambayo ni modeli inayopatikana kwa umma yenye utendaji bora zaidi kutoka kwa WMT Shared Task on Large Scale Evaluation for African Languages (Adelani et al., 2022). Kwanza walifanyia modeli ya DeltaLM (Ma et al., 2021) mafunzo ya kurekebisha katika lugha 26. Baada ya hapo, waliongeza tabaka za adapta nyepesi zinazotegemea lugha (Pfeiffer et al., 2022) na kurekebisha vizuri adapta pekee katika lugha hizo 26. Tunaweza ama kutumia adapta moja kwa kila lugha (L-Fine) au kupanga adapta katika daraja inayotokana na filojenetiki (F-Fine) ili lugha zinazofanana zishiriki adapta za familia ya lugha na za kiwango cha jenasi (Faisal and Anastasopoulos, 2022). Tunafanya majaribio ya L-Fine na F-Fine kwa kutumia msimbo unaopatikana kwa umma na pia tunashiriki msingi wa ziada kwa kurekebisha vizuri modeli ya DeltaLM bila adapta. Maelezo kuhusu miti ya filojeni na uzalishaji tena yanapatikana katika Kiambatisho §A.3.

p05-01.png

Jedwali la 6: Jedwali hili linaonyesha mifumo tofauti maarufu ya utambuzi wa lugha, alama zao za F<sub>1</sub> kwenye MCS-350, lugha zinazoungwa mkono, lugha za kawaida, na ufunikaji jumla kwa LIMIT. Franc, iliyofunzwa kwenye data ya UDHR, inazishinda mifumo mingine katika utendaji na ufunikaji, na itatumika kama modeli ya mzizi kwa majaribio yetu. Alama ya Jumla ya F<sub>1</sub> inakokotolewa katika lugha zote 355+ ili kutambua mfumo wenye ufunikaji na usahihi bora kwa jumla.

## 3.3 Tathmini

Katika Jedwali la 4, tunaonyesha utendaji wa modeli zetu za L-Fine na F-Fine ikilinganishwa na msingi kwenye seti yetu ya majaribio. Tunatathmini kwa kutumia vipimo vitatu vinavyojulikana vya MT: BLEU (Papineni et al., 2002), CHRF++ (Popović, 2017), na spBLEU (NLLB Team et al., 2022). Kwa spBLEU, tunatumia modeli ya SPM ya FLORES200 kuunda visehemu vya maneno.

Kulingana na metriki zote tatu, modeli yetu ya L-Fine inafanya vizuri zaidi kuliko modeli ya Msingi kwa uthabiti kwa pointi 4.0-11.5 za spBLEU kwa kufanya tu uboreshaji na adapta mahususi za lugha. Modeli yetu ya F-Fine inafanya vizuri zaidi kuliko modeli ya L-Fine kwa pointi 5.0-7.5 za spBLEu kwa kuboresha tu baadhi ya vigezo vinavyoshirikiwa miongoni mwa lugha na adapta mahususi za lugha. Pia tunajaribu modeli zetu kwenye kigezo cha umma, FLORES200 (Kiambatisho §B), na tunaona kwamba kutokana na mabadiliko ya kikoa, modeli za L-Fine na F-Fine zinafanya vibaya zaidi kuliko Msingi.

Licha ya mabadiliko haya ya kikoa, jozi kadhaa za lugha zenye rasilimali chache zinanufaika kutokana na uboreshaji wa adapta katika vikoa mbalimbali. Tunaripoti jozi hizi za lugha na faida zake husika za spBLEU kwa modeli ya F-Fine katika Jedwali la 5. Tunapata mafanikio ya juu zaidi kwa Kiingereza-Xhosa (pointi 20.1) na Kiingereza-Hausa (pointi 18.8) katika vikoa vyote, vyote viwili vikiwa na utendaji duni kutoka kwa modeli ya Msingi ikiwa na spBLEU ya 3.5 na 4.5, mtawalia. Pia tunaona uboreshaji wa kuvuka kikoa katika baadhi ya mielekeo ya utafsiri inayohusisha lugha mbili za Afrika kama vile Kiganda-Kinyarwanda (pointi 2.9) na Kisotho cha Kaskazini-Kiganda (pointi 3.0). Matokeo kamili kwa jozi nyingine za lugha yanaweza kupatikana katika Kiambatisho §B.

## 4 Kigezo cha Utambuzi (Potofu) wa Lugha

Utambuzi wa lugha (LID) huathiri vikali juhudi za kuunda rasilimali za lugha yenye rasilimali chache (Jauhiainen et al., 2019; Schwenk et al., 2021a) kwa sababu ili kukusanya data, tunahitaji vitambuzi sahihi vya lugha ambavyo vyenyewe vinahitaji data ya ubora wa juu ili kufunzwa (Burchell et al., 2023), na hivyo kuunda mzunguko mbaya. Mifumo ya ubora wa chini mara nyingi hufanya utabiri mbaya ambao huongeza kelele baina ya madarasa na kupunguza ubora wa data iliyovunwa (Kocyigit et al., 2022; Burchell et al., 2023) kwa lugha iliyotabiriwa na lugha halisi. Ili kurekebisha utabiri mbaya na kuboresha usahihi katika lugha zinazoungwa mkono zenye data chache, tunapendekeza mbinu ya uundaji wa kimadaraja.

Uundaji wa kimadaraja ni chaguo maarufu sana kwa aina mbalimbali za kazi za kialgorithm na umechunguzwa pia kwa utambuzi wa lugha (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). Hata hivyo, kazi za awali zimelenga kutabiri kikundi/familia ya lugha kwanza, ikifuatiwa na utabiri wa kina zaidi kwa seti ndogo ya madarasa. Kazi yetu inaondoka kwenye dhana hii kwa njia mbili - kwanza, tunaleta mwelekeo katika kupanua ufunikaji wa utambuzi wa lugha katika mifumo iliyofunzwa awali au iliyo tayari bila kufunzwa upya, na pili, tunatabiri lugha ya awali na ya baadaye kulingana na mifumo ya mkanganyiko na utabiri mbaya wa modeli moja kwa moja (bila kutabiri familia/kikundi cha lugha kwanza).

Chini ya mbinu yetu, kwanza tunachagua modeli ya mzizi inayofanya vizuri yenye ufunikaji wa juu ambayo hutupatia utabiri wa msingi/wa awali. Utabiri huo wa msingi hupatikana kwa sampuli ya seti ya mafunzo ya MCS-350, ikituruhusu kutambua mifumo ya kimfumo ya mkanganyiko iliyopachikwa ndani ya modeli kwa kutumia matrix ya mkanganyiko. Kulingana na mifumo ya utabiri potofu iliyotambuliwa (ambayo inaweza kuwa au isiwe kati ya lugha katika familia moja), tunafunza vitengo vidogo vyepesi vya utatuzi wa mkanganyiko vinavyoweza kuambatishwa kwenye modeli mzizi ili kufanya utabiri wa baadaye. Matokeo yetu yanaonyesha kuwa, kwa usanifu huu, sampuli ndogo ya data inatosha kuchunguza modeli zilizofunzwa awali, zilizo tayari kutumika, au za kibiashara za kisanduku cheusi na kutambua mifumo ya kimfumo ya utabiri potofu katika vikoa mbalimbali.

p06-01.png

Kielelezo 2: Sehemu ndogo ya matrix ya mkanganyiko ya modeli mzizi ya lugha nyingi (lugha 6). Kwa kutumia matrix ya mkanganyiko, makundi ya lugha zilizochanganyikiwa sana yanatambuliwa na vitengo vya utatuzi wa mkanganyiko vinafunzwa kulingana na mti ulioonyeshwa kulia. Mti huo, kwa madhumuni ya maonyesho, ni sehemu ndogo ya mti mzima ambao una vitengo 9 vya utatuzi wa mkanganyiko

## 4.1 Mipangilio ya Majaribio

Modeli Mzizi ya Ufunikaji Mpana Ili kuchagua modeli mzizi ifaayo kujaribu mbinu yetu ya ngazi za daraja inayotegemea utambuzi potofu, tunalinganisha modeli kadhaa za kisasa zilizofunzwa awali (§4.2) na kuchagua mfumo wenye alama ya juu zaidi ya macro-F<sub>1</sub>, tukitoa umuhimu sawa kwa lugha zote katika MCS-350.

Modeli ya Jadi ya Daraja ya Kundi-Kwanza Modeli za jadi za daraja hutabiri familia/kundi la lugha kwanza, ikifuatiwa na lugha mahususi (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). Makundi haya mara nyingi yana uungwaji mkono wa kifilojenetiki na hayafunzwi kupitia usambazaji wa matokeo ya modeli mzizi. Kwa kuweka alama za ulinganishi, tunafunza modeli hii ya jadi ya kikundi cha daraja pia (Jedwali 7).

Modeli ya N-Way Multilingual multi Ili kulinganisha kazi yetu na uundaji wa kawaida wa modeli kubwa ya lugha nyingi ambapo hakuna daraja la darasa la usanifu, tunafunza modeli kubwa ya fastText ya lugha nyingi yenye lugha zote 350+ (multi). Kwa idadi kubwa ya madarasa, tunajua kwamba lugha zenye rasilimali chache zinakabiliwa na tatizo kutokana na ukosefu wa usawa wa darasa, hata kwa kuongeza sampuli. Lakini, bado tunajumuisha matokeo ya utendaji kutoka kwa multi katika Jedwali 7 ili kulinganisha na mbinu mbili za daraja.

Vitengo vya Utatuzi wa Mkanganyiko vya LIMIT Tunatumia fastText (Joulin et al., 2017) kufunza modeli ndogo ambazo zitabobea katika kutofautisha kati ya lugha 2-3 zenye mkanganyiko mkubwa kila moja. Hadi sentensi 1000 kwa kila lugha zinatumika kwa mafunzo, na sentensi 100 zilizochaguliwa kwa nasibu katika hadithi zimehifadhiwa kama seti ya mwisho ya majaribio. Tunafunza upachikaji wetu wenyewe kwa sababu upachikaji uliopo wa lugha nyingi (Devlin et al., 2019) haujafunzwa kwenye data pana ya kutosha ya lugha yenye rasilimali chache.

Kipimo cha Tathmini Ili kuchagua modeli mzizi, utendaji unalinganishwa kulingana na alama za jumla za macro-F1 katika lugha zote (Jedwali 6). Ili kulinganisha utendaji wa modeli mzizi na LIMIT (mbinu yetu tunayopendekeza) kwenye MCS-350, seti yetu ya data ya kigezo, na kigezo kilichopo cha FLORES-200, tunaripoti alama za F<sub>1</sub> za kiwango cha lugha (Jedwali 7).

p07-01.png

Jedwali 7: LIMIT inaboresha alama za F<sub>1</sub> juu ya modeli za mzizi, multi, na group kwenye seti yetu ya data ya hadithi za watoto na FLORES-200 ya nje ya kikoa. Mbinu ya jadi ya ngazi group inafanya vibaya kuliko modeli ya lugha nyingi multi kwenye MCS-350 na FLORES-200. Maingizo matupu yanaonyesha lugha zisizoungwa mkono na maingizo yaliyokozeshwa yanaonyesha tofauti muhimu katika alama za F<sub>1</sub>. Lugha zilizowekwa ndani zinatambuliwa kimakosa kama mzazi katika mzizi. Kumbuka kuwa kwa FLORES-200, modeli mzizi inapata alama 0 ya F<sub>1</sub> kwenye ASM na YUE lakini lugha zote mbili zimefunikwa na seti ya data.

## 4.2 Modeli za Mzizi Zilizofunzwa Awali

Katika Jedwali 6, tunaonyesha alama za macro-F<sub>1</sub> katika lugha zote 350+ kwa mifumo maarufu ya utambulisho iliyofunzwa awali kama vile CLD3 ya Google, Langid.py, Franc, fastText (Joulin et al., 2017), na HeLI-OTS (Jauhiainen et al., 2022a). Franc, iliyojengwa kwa kutumia data ya Azimio la Kimataifa la Haki za Binadamu (UDHR), inatoka na macro-F<sub>1</sub> bora, ikifunika 30% ya lugha zetu (lugha 105/356). Inatokana na guess-language ambayo inatumia mchanganyiko wa utambuzi wa mfumo wa uandishi na trigramu za kiwango cha herufi. Kwa hivyo, tunatumia Franc kama mfumo mzizi kwa majaribio yetu ya uundaji modeli wa ngazi kulingana na utabiri mbaya. Alama za chini kwa jumla kwenye sentensi zilizoandikwa na binadamu katika MCS-350 (mifumo yote inafikia alama ya F<sub>1</sub> < 0.20) zinafaa kuzingatiwa, na zinaonyesha kuwa mifumo ya kawaida hatimaye inaelekea kufanya vizuri sana kwenye baadhi ya lugha tu, licha ya kusaidia rasmi mamia ya lugha.

## 4.3 Utambuzi (Usio sahihi) wa Lugha

Kisha, tunakagua matrix ya mkanganyiko ya modeli bora ya mzizi kwenye seti ya mafunzo ya MCS-350 (mfano wakilishi unaonyeshwa kwenye Kielelezo 2) ili kuelewa na kutambua mifumo ya utabiri usio sahihi. Kwa kila lugha ya majaribio, tunagawanya utabiri wa modeli ya mzizi kwa jumla ya idadi ya mifano iliyojaribiwa, na hivyo kutupatia uwiano wa mafanikio kwa kila jozi. Kwa mfano, (Gujarati, Kutchi) ingewakilisha uwiano wa sentensi za Kutchi ambazo zilitambuliwa kimakosa kama Gujarati. Baada ya kukagua matrix ya mkanganyiko, tulitambua makundi 9 yafuatayo yenye uwiano wa juu wa mkanganyiko (> 0.7). Kulingana na mbinu yetu ya majaribio iliyoelezwa katika §4.1, tunafunza kiainishaji chepesi cha fastText kwa kila moja ya makundi haya, ambacho kitabobea katika kutofautisha kati ya lugha hizi zenye mkanganyiko mkubwa:

1. Gujarati, Kutchi, Bhilori

2. Amhariki, Tigrinya, Silt'e

3. Koda, Kibengali, Kiassamese

4. Mandarin, Kichina cha Yue

5. Konda, Telugu

6. Kodava, Kannada

7. Tsonga, Tswa

8. Kidagaare, Kimumuye

9. Bats, Kijojia

## 4.4 Ufunikaji wa Lugha Uliopanuliwa

Tunaripoti alama za F<sub>1</sub> kwa kila moja ya lugha za makundi 9 yenye mkanganyiko mkubwa (Jedwali 7) na tunaona kwamba lugha katika kila kundi zinashiriki mifumo ya uandishi na mara nyingi zinahusiana kifilojenetiki. Modeli yetu inayotegemea utambuzi potofu, LIMIT, inafanikiwa kuboresha alama za F<sub>1</sub> kwenye seti yetu mpya ya data ya MCS-350 na pia kwenye kigezo cha umma, FLORES-200. Kwenye MCS-350, LIMIT inaboresha alama za F<sub>1</sub> kutoka 0.29 hadi 0.68, punguzo la makosa la 55%. Kati ya data za vikoa vingi zinazopatikana katika FLORES-200 (lugha 11/21), LIMIT inaboresha F<sub>1</sub> kutoka 0.77 hadi 0.86, punguzo la makosa la 40%, ikionyesha kwamba manufaa ya mbinu yetu hayazuiliwi kwenye kikoa cha data zoezi.

Kumbuka kwamba uundaji modeli wa kihierarkia unaweza kuonekana kama unachanganya zaidi modeli rahisi ya mzizi, lakini tunasisitiza kwamba hii ni muhimu wakati mafunzo upya si chaguo kutokana na ukosefu wa data, msimbo wa chanzo funge, n.k. (Sehemu ya 5). Upanuzi huu rahisi unaturuhusu kupanua modeli ya mzizi yenye ufunikaji mkubwa kwa lugha mpya au vikoa vyenye kiasi kidogo cha data zoezi, huku tukidumisha utabiri wa ubora wa juu. Zaidi ya hayo, mbinu yetu ya kihierarkia LIMIT pia inashinda mfumo wa multi ambao umefunzwa kwa lugha zote katika seti ya majaribio.

## 4.5 Urefu wa Sentensi na Kikoa

Kwa lugha kadhaa kama vile Gujarati, Amharic, Bengali, na Mandarin, alama za chini za F<sub>1</sub> kwa MCS-350 ikilinganishwa na alama za juu za F<sub>1</sub> kwenye FLORES-200 zinaonyesha kwamba maandishi mafupi katika kikoa cha hadithi za watoto ni vigumu zaidi kuyatambua. Hili linatarajiwa kutokana na ishara finyu za vipengele katika maandishi mafupi lakini inafaa kutaja kwamba hilo ni kinyume cha matokeo yetu katika kazi ya tafsiri ya mashine (§3.3), ambapo kutafsiri maandishi mafupi katika MCS-350 kulionekana kuwa rahisi kuliko kutafsiri data ya FLORES-200. Mbinu yetu ya kihierarkia inayotegemea utabiri potofu si rahisi tu kufunzwa kwa data finyu, bali pia inaleta maboresho muhimu ya utambuzi wa lugha kati ya vikoa.

## 5 Kazi Zinazohusiana

## 5.1 Seti za Data Sambamba

Modeli za utambuzi wa lugha huwa zinatumia seti za data maarufu za mafunzo kama vile UDHR (Vatanen et al., 2010), Blodgett et al. (2017) kwa mitandao ya kijamii, King na Abney (2013) (utambazaji wa wavuti katika lugha 30), FLORES-200, JW-300 (Agić na Vulić, 2019) (makala za lugha nyingi kutoka tovuti ya Mashahidi wa Yehova) n.k.

Seti ya data iliyochapishwa hivi karibuni, BLOOM (Leong et al., 2022), inatumia maandishi na sauti katika hadithi za watoto kutoka vyanzo sawa (African Storybooks, The Asia Foundation, Little Zebra Books n.k.) ili kuunda vigezo vya kutathmini kwa uwekaji maelezo wa picha na utambuzi wa usemi. Hata hivyo, data yao ni ya lugha moja, haijapangwa sambamba, na haiwezi kutumika kwa tafsiri ya mashine. Tulitumia hali ya usambamba wa kiwango cha juu wa vitabu vya hadithi vilivyokusanywa, mara tano ya idadi ya hadithi katika BLOOM, na tukaunda seti za majaribio na misingi ya kulinganisha kwa mielekeo ya utafsiri isiyofanyiwa utafiti wa kutosha.

Pia ni muhimu kwetu kuepuka uoshaji wa uwakilishi (Caswell et al., 2020) na tunaangazia kwa uwazi vyanzo vya kelele kutoka kwa hadithi ambazo hazijathibitishwa katika seti yetu ya data iliyounganishwa. Kwa vichujio vikali zaidi vya uchakataji awali vinavyotumika katika hatua ya kabla ya kuunganishwa, seti ya data 'safi zaidi' inaweza kuzalishwa, kama ilivyo katika Burchell et al. (2023). Tunatoa ufikiaji wa data yetu katika hatua zote za wakati kama hizo katika mfumo wa uchakataji awali ili watafiti wasilazimike kutumia seti ya data ya mwisho, bali waweze kutumia toleo la awali ghafi na kulichakata wenyewe kulingana na mahitaji yao.

## 5.2 Utafsiri wa Mashine

Maelfu ya lugha huzungumzwa duniani kote, kwa hivyo kuziwakilisha kwa modeli za lugha mbili kungehitaji maelfu ya modeli. Si uwezo wa kupanuka wala uwezo wa kubadilika unaofanya hili kuwa suluhisho bora. Kupitia mbinu mbalimbali za mafunzo (Aharoni et al., 2019; Wang et al., 2020), miundo ya modeli (Wang et al., 2018; Zhang et al., 2021), na ujalizaji data (Tan et al., 2019; Pan et al., 2021) aina mbalimbali za utafiti zimejaribu kuboresha modeli za tafsiri za lugha nyingi. Vitengo vya adapta vilipendekezwa awali kwa ajili ya urekebishaji wa kikoa wenye uzito mwepesi (Vilar, 2018) na kisha pia kwa kupanua modeli kubwa zilizofunzwa awali kwa kazi za mkondo wa chini na kutumia adapta za lugha mbili (Houlsby et al., 2019; Bapna and Firat, 2019).

## 5.3 Utambuzi wa Lugha

Utambuzi wa lugha unaotegemea maandishi kwa kawaida huundwa kama kazi ya uainishaji. Kwa kuongeza idadi ya lugha ambazo kiainishaji lazima kitabiri, wastani wa usahihi kwa ujumla huelekea kupungua (Jauhiainen et al., 2017), tatizo ambalo tunapendekeza kulishughulikia kwa kutumia mbinu ya ngazi za daraja inayotegemea utabiri mbaya. Ili kutofautisha kati ya lugha zinazohusiana kwa karibu, utafiti mwingi wa kusisimua umechapishwa katika matoleo mbalimbali ya VarDial - Warsha ya NLP kwa Lugha Zinazofanana, Aina na Lahaja (Aepli et al., 2022; Scherrer et al., 2022; Chakravarthi et al., 2021; Zampieri et al., 2020, 2014).

Katika marudio 3 ya mwisho ya VarDial kuanzia 2019-2022, seti nyingi mpya za data na mbinu za kutambua lugha za Kiromania (Jauhiainen et al., 2022b; Zaharia et al., 2021), lugha za Kinordic (Haas and Derczynski, 2021), lugha za Kiuralic (Jauhiainen et al., 2020), lekti za Kijerumani (Mihaela et al., 2021; Siewert et al., 2020), na mwendelezo wa lugha za Kislavoni (Popović et al., 2020; Abdullah et al., 2020) zilichapishwa. Kinyume chake, tunaona makala na kazi chache tu kuhusu lugha za India katika ukumbi huo, zikiwa 2 zinalenga lugha za Kiindo-Aryan na 2 zinalenga lugha za Kidravidian (Nath et al., 2022; Bhatia et al., 2021; Jauhiainen et al., 2021; Chakravarthi et al., 2020), na hakuna makala au kazi, kwa ufahamu wetu, kuhusu lugha za Afrika. Nje ya ukumbi huo, modeli zilizochapishwa hivi karibuni kama AfroLID (Adebara et al., 2022) kwa ajili ya utambuzi wa lugha na IndicTrans2 (AI4Bharat et al., 2023) kwa ajili ya tafsiri ya lugha za India ni juhudi kubwa za kiwango kikubwa katika nafasi ya lugha yenye rasilimali chache.

Brown (2014), mbinu maarufu, hufundisha upachikaji wenye utajiri zaidi kwa kutumia ramani zisizo za mstari na hufikia uboreshaji mkubwa katika kazi ya mkondo wa chini ya utambuzi wa lugha kwa lugha zaidi ya 1400. Hata hivyo, hatulinganishi na mbinu hii kwa sababu makala haina majaribio yoyote katika mipangilio ya mafunzo yenye rasilimali chache. Data zoezi ni takriban baiti milioni 2.5/kwa lugha, wakati tunafanya kazi na <baiti 50K/kwa lugha. Kwa hivyo, kuchunguza ramani za upachikaji zisizo za mstari katika mazingira yenye rasilimali chache (Brown, 2014) kumeachwa kwa kazi ya baadaye.

## 5.4 Uundaji wa Modeli kwa Ngazi

Mbinu za kihierarkia zimethibitisha kufanikiwa katika kutatua maelfu ya matatizo ya kikompyuta, na zimethibitisha kuwa muhimu katika utambuzi wa lugha hapo awali. Mbinu inayotumika sana kwanza inatabiri kundi/familia ya lugha ya awali, na kisha utabiri mwingine uliorekebishwa vizuri kutoka kwa seti ndogo ya aina za matokeo zilizomo ndani ya kundi/familia ya lugha (Goutte et al., 2014; Lui et al., 2014; Bestgen, 2017; Jauhiainen et al., 2019). Kinyume chake, kazi yetu inapanua usanifu ili kuzingatia utabiri mbaya uliofanywa na modeli zilizopo zilizofunzwa, na haitabiri kundi/familia ya lugha kwanza, bali inajifunza moja kwa moja mahusiano ya mkanganyiko kati ya jozi za lugha. Kisha, sawa na Bestgen (2017); Goutte et al. (2014), tunafunza viainishaji vidogo kwa utabiri wa nyuma uliorekebishwa vizuri. Hata hivyo, mbinu yetu inaachana na dhana yao kwa kuwa waainishaji wetu wanaweza pia kutofautisha kati ya lugha zinazochanganywa sana ambazo zinatoka katika familia tofauti za lugha.

## 6 Hitimisho

Katika kazi hii, tunashughulikia ukosefu wa rasilimali kwa lugha nyingi za dunia na kutoa seti kubwa ya data ya hadithi za watoto iliyosambamba kwa wingi, MCS-350, inayojumuisha lugha kutoka familia mbalimbali za lugha, mifumo ya uandishi, na viwango vya usomaji. Kwa kuwa tafsiri ni muhimu kwa uundaji wa rasilimali sambamba, tunachunguza mitandao yenye msingi wa adapta iliyorekebishwa vizuri kwenye usanifu wa kifilojenetiki, na kutumia MCS-350 kuunda vigezo vipya vya tafsiri kwa lugha zilizo hatarini na zenye rasilimali chache. Tunaonyesha maboresho makubwa katika kikoa cha hadithi za watoto na uboreshaji wa kikoa mtambuka kwa jozi kadhaa za lugha (kwenye seti ya data ya kigezo cha FLORES). Kwa upande wa kialgorithmu, tunatanguliza LIMIT, mbinu ya kihierarkia yenye msingi wa utabiri potofu ili kukabiliana na makosa ya mifumo ya utambuzi wa lugha iliyofunzwa awali. Mbinu yetu huongeza ufunikaji wa lugha na usahihi wa utabiri bila kupita mafunzo kamili upya, na huonyesha ujumlishaji wa kikoa mtambuka licha ya kufunzwa kwenye seti yetu ya data ya MCS-350.

Katika siku zijazo, tunatumai kuchunguza zaidi utambuzi wa lugha wa kihierarkia wenye msingi wa utabiri potofu katika seti zaidi za data, kwa mipangilio zaidi, na viendelezi kama vile matawi ya kiuwezekano, ujenzi wa kiotomatiki n.k. Kama hatua inayofuata ya asili, tutatumia LIMIT katika utambazaji wa wavuti kupata na kukusanya data zaidi ya lugha zenye rasilimali chache.

## Mapungufu

Seti yetu ya data inashughulikia lugha 350+ zenye msingi wa maandishi. Hata hivyo, kati ya lugha 7000 duniani, nyingi kimsingi ni lugha za mazungumzo na hazina uwepo katika mfumo wa makala, vitabu vya kiada, hadithi n.k. Kwa hiyo, utambuzi wa lugha kwa ajili ya usemi ni muhimu na tunapanga kupanua kazi yetu yenye msingi wa maandishi hadi kwenye usemi katika kazi ya baadaye.

Ingawa mbinu yetu iliyopendekezwa ya LIMIT inaonyesha maboresho ya vikoa mtambuka, tunakiri kwamba mfumo wetu, kama mifumo mingine ya utambuzi wa lugha, si mkamilifu na bado unaweza kufanya makosa ya uainishaji kwenye vikoa vipya, urefu wa maandishi, au othografia. Tunawahimiza watafiti kuzingatia hili wanapotumia mbinu yetu iliyopendekezwa kwenye kazi zao.

## Taarifa ya Maadili

Data iliyotumika, kukusanywa, na kuchakatwa awali katika mradi huu inapatikana bure mtandaoni chini ya leseni za Creative Commons (CC BY 4.0). Hadithi kutoka kwa African Storybooks Initiative (ASI) zina leseni ya wazi, zinaweza kutumika bila kuomba ruhusa, na bila kulipa ada yoyote. Tunawashukuru waandishi, watunzi, watafsiri, wachoraji wa kila kitabu na timu ya ASI kwa kuunda hazina hiyo muhimu ya vitabu vya hadithi sambamba katika lugha za Afrika. Hadithi kutoka kwenye tovuti ya Storyweaver ya Pratham Storybooks zinapatikana pia chini ya leseni huria, na tunahifadhi metadata kwa ajili ya mwandishi, mchoraji, mtafsiri (inapohusika), mchapishaji, taarifa za hakimiliki, na mfadhili/mfadhili wa fedha kwa kila kitabu, kwa mujibu wa miongozo ya Storyweaver. Kwa kuwa hadithi zinazopangishwa kwenye African Storybooks Initiative na Storyweaver ya Pratham Books zinalenga watoto na nyingi kati yake zimekaguliwa au zimethibitishwa na binadamu, hatukagui kwa uwazi maudhui ya kuudhi.

Modeli zetu za utambuzi wa lugha, kwa muundo wake, zinakusudiwa kutoa mbadala wa kuzoeza modeli kubwa za lugha nyingi zinazohitaji rasilimali nyingi na zinazohitaji data zoezi nyingi. Modeli kama hizo haziwezi kufikiwa na watafiti wengi kwa kuwa zinahitaji ufikiaji wa vifaa maalum vya kompyuta. Modeli zetu zimejengwa kwa kuzingatia uendelevu na usawa, na zinaweza kuzoezwa kwa muda wa dakika chache kwenye CPU kwenye kompyuta ndogo za kawaida.

## Shukrani

Kazi hii iliungwa mkono kwa ukarimu na National Endowment for the Humanities chini ya tuzo PR-276810-21, na National Science Foundation chini ya tuzo IIS-2125466, na kwa Tuzo ya Utafiti Iliyofadhiliwa kutoka Meta. Rasilimali za kikompyuta kwa ajili ya majaribio zilitolewa na Ofisi ya Utafiti wa Kikompyuta katika Chuo Kikuu cha George Mason (URL: https://orc.gmu.edu) na kufadhiliwa kwa sehemu na ruzuku kutoka National Science Foundation (Nambari za Tuzo 1625039 na 2018631).

## Maelezo

1 Data, msimbo, na modeli zinapatikana kwa umma kwenye GitHub chini ya leseni zinazoruhusu. Hazina: https://github.com/magarw/limit

2 https://www.africanstorybook.org/

3 https://storyweaver.org.in/

4 https://github.com/wooorm/franc/

6 Iliorodheshwa ya tatu katika Kazi ya Pamoja. Mifumo miwili ya juu ilikuwa mawasilisho ya viwanda ambayo haipatikani hadharani.

7 https://aka.ms/deltalm

8 https://github.com/mahfuzibnalam/large-scale_MT_African_languages

9 kipimo cha upachikaji= 100, kiwango cha kujifunza= 0.5, hasara= sampuli hasi. Tulichunguza viwango kadhaa vya kuanzia vya kujifunza na tukakaa kwenye lr=0.5 kutokana na utendaji bora kwenye seti ndogo ya maendeleo iliyochukuliwa kwa sampuli. Kigezo cha lrUpdate cha FastText, kwa chaguo-msingi, hupunguza kiwango cha kuanzia cha kujifunza hatua kwa hatua katika vipindi vyote. Hatuboreshi kipimo cha upachikaji na tunatumia chaguo-msingi cha fastText, 100, kwa mafunzo yaliyosimamiwa.

10 https://github.com/kent37/guess-language

## Marejeo

Badr M. Abdullah, Jacek Kudera, Tania Avgustinova, Bernd Möbius, and Dietrich Klakow. 2020. Rediscovering the Slavic continuum in representations emerging from neural models of spoken language identification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 128–139, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Inciarte. 2022. AfroLID: A neural language identification tool for African languages. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 1958–1981, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

David Adelani, Md Mahfuz Ibn Alam, Antonios Anastasopoulos, Akshita Bhagia, Marta R. Costa-jussá, Jesse Dodge, Fahim Faisal, Christian Federmann, Natalia Fedorova, Francisco Guzmán, Sergey Koshelev, Jean Maillard, Vukosi Marivate, Jonathan Mbuya, Alexandre Mourachko, Safiyyah Saleem, Holger Schwenk, and Guillaume Wenzek. 2022. Findings of the wmt'22 shared task on large-scale machine translation evaluation for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 773–800, Abu Dhabi. Association for Computational Linguistics.

Noëmi Aepli, Antonios Anastasopoulos, Adrian-Gabriel Chifu, William Domingues, Fahim Faisal, Mihaela Gaman, Radu Tudor Ionescu, and Yves Scherrer. 2022. Findings of the VarDial evaluation campaign 2022. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–13, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Željko Agić and Ivan Vulić. 2019. JW300: A wide-coverage parallel corpus for low-resource languages. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 3204–3210, Florence, Italy. Association for Computational Linguistics.

Roee Aharoni, Melvin Johnson, and Orhan Firat. 2019. Massively multilingual neural machine translation. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 3874–3884, Minneapolis, Minnesota. Association for Computational Linguistics.

AI4Bharat, Jay Gala, Pranjal A. Chitale, Raghavan AK, Sumanth Doddapaneni, Varun Gumma, Aswanth Kumar, Janki Nawale, Anupama Sujatha, Ratish Puduppully, Vivek Raghavan, Pratyush Kumar, Mitesh M. Khapra, Raj Dabre, and Anoop Kunchukuttan. 2023. Indictrans2: Towards high-quality and accessible machine translation models for all 22 scheduled indian languages.

Md Mahfuz Ibn Alam and Antonios Anastasopoulos. 2022. Language adapters for large-scale mt: The gmu system for the wmt 2022 large-scale machine translation evaluation for african languages shared task. In Proceedings of the Seventh Conference on Machine Translation, pages 1015–1033, Abu Dhabi. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Ankur Bapna and Orhan Firat. 2019. Simple, scalable adaptation for neural machine translation. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP), pages 1538–1548, Hong Kong, China. Association for Computational Linguistics.

Yves Bestgen. 2017. Improving the character ngram model for the DSL task with BM25 weighting and less frequently used feature sets. In Proceedings of the Fourth Workshop on NLP for Similar Languages, Varieties and Dialects (VarDial), pages 115–123, Valencia, Spain. Association for Computational Linguistics.

Kushagra Bhatia, Divyanshu Aggarwal, and Ashwini Vaidya. 2021. Fine-tuning distributional semantic models for closely-related languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 60–66, Kiyv, Ukraine. Association for Computational Linguistics.

Damian Blasi, Antonios Anastasopoulos, and Graham Neubig. 2022. Systematic inequalities in language technology performance across the world's languages. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5486–5505, Dublin, Ireland. Association for Computational Linguistics.

Su Lin Blodgett, Johnny Wei, and Brendan O'Connor. 2017. A dataset and classifier for recognizing social media English. In Proceedings of the 3rd Workshop on Noisy User-generated Text, pages 56–61, Copenhagen, Denmark. Association for Computational Linguistics.

Ralf Brown. 2014. Non-linear mapping for improved identification of 1300+ languages. In Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 627–632, Doha, Qatar. Association for Computational Linguistics.

Laurie Burchell, Alexandra Birch, Nikolay Bogoychev, and Kenneth Heafield. 2023. An open dataset and model for language identification. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 865–879, Toronto, Canada. Association for Computational Linguistics.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Bharathi Raja Chakravarthi, Gaman Mihaela, Radu Tudor Ionescu, Heidi Jauhiainen, Tommi Jauhiainen, Krister Lindén, Nikola Ljubešić, Niko Partanen, Ruba Priyadharshini, Christoph Purschke, Eswari Rajagopal, Yves Scherrer, and Marcos Zampieri. 2021. Findings of the VarDial evaluation campaign 2021. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 1–11, Kiyv, Ukraine. Association for Computational Linguistics.

Bharathi Raja Chakravarthi, Navaneethan Rajasekaran, Mihael Arcan, Kevin McGuinness, Noel E. O'Connor, and John P. McCrae. 2020. Bilingual lexicon induction across orthographically-distinct under-resourced Dravidian languages. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 57–69, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Jacob Devlin, Ming-Wei Chang, Kenton Lee, and Kristina Toutanova. 2019. BERT: Pre-training of deep bidirectional transformers for language understanding. In Proceedings of the 2019 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 1 (Long and Short Papers), pages 4171–4186, Minneapolis, Minnesota. Association for Computational Linguistics.

Fahim Faisal and Antonios Anastasopoulos. 2022. Phylogeny-inspired adaptation of multilingual models to new languages. In Proceedings of the 2nd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics and the 12th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 434–452, Online only. Association for Computational Linguistics.

Christian Federmann, Tom Kocmi, and Ying Xin. 2022. NTREX-128 – news test references for MT evaluation of 128 languages. In Proceedings of the First Workshop on Scaling Up Multilingual Evaluation, pages 21–24, Online. Association for Computational Linguistics.

Cyril Goutte, Serge Léger, and Marine Carpuat. 2014. The NRC system for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 139–145, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

René Haas and Leon Derczynski. 2021. Discriminating between similar Nordic languages. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 67–75, Kiyv, Ukraine. Association for Computational Linguistics.

Neil Houlsby, Andrei Giurgiu, Stanislaw Jastrzebski, Bruna Morrone, Quentin De Laroussilhe, Andrea Gesmundo, Mona Attariyan, and Sylvain Gelly. 2019. Parameter-efficient transfer learning for NLP. In Proceedings of the 36th International Conference on Machine Learning, volume 97 of Proceedings of Machine Learning Research, pages 2790–2799. PMLR.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022a. HeLI-OTS, off-the-shelf language identifier for text. In Proceedings of the Thirteenth Language Resources and Evaluation Conference, pages 3912–3922, Marseille, France. European Language Resources Association.

Tommi Jauhiainen, Heidi Jauhiainen, and Krister Lindén. 2022b. Italian language and dialect identification and regional French variety detection using adaptive naive Bayes. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 119–129, Gyeongju, Republic of Korea. Association for Computational Linguistics.

Tommi Jauhiainen, Heidi Jauhiainen, Niko Partanen, and Krister Lindén. 2020. Uralic language identification (ULI) 2020 shared task dataset and the wanca 2017 corpora. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 173–185, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Tommi Jauhiainen, Krister Lindén, and Heidi Jauhiainen. 2017. Evaluation of language identification methods using 285 languages. In Proceedings of the 21st Nordic Conference on Computational Linguistics, pages 183–191, Gothenburg, Sweden. Association for Computational Linguistics.

Tommi Jauhiainen, Marco Lui, Marcos Zampieri, Timothy Baldwin, and Krister Lindén. 2019. Automatic language identification in texts: A survey. J. Artif. Int. Res., 65(1):675–682.

Tommi Jauhiainen, Tharindu Ranasinghe, and Marcos Zampieri. 2021. Comparing approaches to Dravidian language identification. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 120–127, Kiyv, Ukraine. Association for Computational Linguistics.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

Armand Joulin, Edouard Grave, Piotr Bojanowski, and Tomas Mikolov. 2017. Bag of tricks for efficient text classification. In Proceedings of the 15th Conference of the European Chapter of the Association for Computational Linguistics: Volume 2, Short Papers, pages 427–431, Valencia, Spain. Association for Computational Linguistics.

Simran Khanuja, Sebastian Ruder, and Partha Talukdar. 2023. Evaluating the diversity, equity, and inclusion of NLP technology: A case study for Indian languages. In Findings of the Association for Computational Linguistics: EACL 2023, pages 1763–1777, Dubrovnik, Croatia. Association for Computational Linguistics.

Ben King and Steven Abney. 2013. Labeling the languages of words in mixed-language documents using weakly supervised methods. In Proceedings of the 2013 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 1110–1119, Atlanta, Georgia. Association for Computational Linguistics.

Muhammed Kocyigit, Jiho Lee, and Derry Wijaya. 2022. Better quality estimation for low resource corpus mining. In Findings of the Association for Computational Linguistics: ACL 2022, pages 533–543, Dublin, Ireland. Association for Computational Linguistics.

Anoop Kunchukuttan, Pratik Mehta, and Pushpak Bhattacharyya. 2018. The IIT Bombay English-Hindi parallel corpus. In Proceedings of the Eleventh International Conference on Language Resources and Evaluation (LREC 2018), Miyazaki, Japan. European Language Resources Association (ELRA).

Colin Leong, Joshua Nemecek, Jacob Mansdorfer, Anna Filighera, Abraham Owodunni, and Daniel Whitenack. 2022. Bloom library: Multimodal datasets in 300+ languages for a variety of downstream tasks. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing, pages 8608–8621, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Marco Lui and Timothy Baldwin. 2012. langid.py: An off-the-shelf language identification tool. In Proceedings of the ACL 2012 System Demonstrations, pages 25–30, Jeju Island, Korea. Association for Computational Linguistics.

Marco Lui, Ned Letcher, Oliver Adams, Long Duong, Paul Cook, and Timothy Baldwin. 2014. Exploring methods and resources for discriminating similar languages. In Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects, pages 129–138, Dublin, Ireland. Association for Computational Linguistics and Dublin City University.

Shuming Ma, Li Dong, Shaohan Huang, Dongdong Zhang, Alexandre Muzio, Saksham Singhal, Hany Hassan Awadalla, Xia Song, and Furu Wei. 2021. Deltalm: Encoder-decoder pre-training for language generation and translation by augmenting pretrained multilingual encoders. CoRR, abs/2106.13736.

Gaman Mihaela, Sebastian Cojocariu, and Radu Tudor Ionescu. 2021. UnibucKernel: Geolocating Swiss German jodels using ensemble learning. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 84–95, Kiyv, Ukraine. Association for Computational Linguistics.

Shuyo Nakatani. 2010. Language detection library for java. GitHub repository. Last accessed: 2023-06-23.

Abhijnan Nath, Rahul Ghosh, and Nikhil Krishnaswamy. 2022. Phonetic, semantic, and articulatory features in Assamese-Bengali cognate detection. In Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 41–53, Gyeongju, Republic of Korea. Association for Computational Linguistics.

NLLB Team, Marta R. Costa-jussá, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation.

Xiao Pan, Mingxuan Wang, Liwei Wu, and Lei Li. 2021. Contrastive learning for many-to-many multilingual neural machine translation. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 244–258, Online. Association for Computational Linguistics.

Kishore Papineni, Salim Roukos, Todd Ward, and Wei-Jing Zhu. 2002. Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th Annual Meeting of the Association for Computational Linguistics, pages 311–318, Philadelphia, Pennsylvania, USA. Association for Computational Linguistics.

Jonas Pfeiffer, Naman Goyal, Xi Lin, Xian Li, James Cross, Sebastian Riedel, and Mikel Artetxe. 2022. Lifting the curse of multilinguality by pre-training modular transformers. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3479–3495, Seattle, United States. Association for Computational Linguistics.

Maja Popović. 2017. chrF++: words helping character n-grams. In Proceedings of the Second Conference on Machine Translation, pages 612–618, Copenhagen, Denmark. Association for Computational Linguistics.

Maja Popović, Alberto Poncelas, Marija Brkic, and Andy Way. 2020. Neural machine translation for translating into Croatian and Serbian. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 102–113, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Alex Salcianu, Andy Golding, Anton Bakalov, Chris Alberti, Daniel Andor, David Weiss, Emily Pitler, Greg Coppola, Jason Riesa, Kuzman Ganchev, Michael Ringgaard, Nan Hua, Ryan McDonald, Slav Petrov, Stefan Istrate, and Terry Koo. 2020. Compact language detector v3 (cld3). Last accessed: 2023-06-23.

Yves Scherrer, Tommi Jauhiainen, Nikola Ljubešić, Preslav Nakov, Jörg Tiedemann, and Marcos Zampieri, editors. 2022. Proceedings of the Ninth Workshop on NLP for Similar Languages, Varieties and Dialects. Association for Computational Linguistics, Gyeongju, Republic of Korea.

Holger Schwenk, Vishrav Chaudhary, Shuo Sun, Hongyu Gong, and Francisco Guzmán. 2021a. WikiMatrix: Mining 135M parallel sentences in 1620 language pairs from Wikipedia. In Proceedings of the 16th Conference of the European Chapter of the Association for Computational Linguistics: Main Volume, pages 1351–1361, Online. Association for Computational Linguistics.

Holger Schwenk, Guillaume Wenzek, Sergey Edunov, Edouard Grave, Armand Joulin, and Angela Fan. 2021b. CCMatrix: Mining billions of high-quality parallel sentences on the web. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 6490–6500, Online. Association for Computational Linguistics.

Janine Siewert, Yves Scherrer, Martijn Wieling, and Jörg Tiedemann. 2020. LSDC - a comprehensive dataset for Low Saxon dialect classification. In Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects, pages 25–35, Barcelona, Spain (Online). International Committee on Computational Linguistics (ICCL).

Xu Tan, Yi Ren, Di He, Tao Qin, Zhou Zhao, and Tie-Yan Liu. 2019. Multilingual neural machine translation with knowledge distillation. In 7th International Conference on Learning Representations, ICLR 2019, New Orleans, LA, USA, May 6-9, 2019. OpenReview.net.

Jörg Tiedemann and Lars Nygaard. 2004. The OPUS corpus - parallel and free: http://logos.uio.no/opus. In Proceedings of the Fourth International Conference on Language Resources and Evaluation (LREC'04), Lisbon, Portugal. European Language Resources Association (ELRA).

Tommi Vatanen, Jaakko J. Väyrynen, and Sami Virpioja. 2010. Language identification of short text segments with n-gram models. In Proceedings of the Seventh International Conference on Language Resources and Evaluation (LREC'10), Valletta, Malta. European Language Resources Association (ELRA).

Pavanpankaj Vegi, Sivabhavani J, Biswajit Paul, Abhinav Mishra, Prashant Banjare, Prasanna Kumar K R, and Chitra Viswanathan. 2022. Webcrawl african : A multilingual parallel corpora for african languages. In Proceedings of the Seventh Conference on Machine Translation, pages 1076–1089, Abu Dhabi. Association for Computational Linguistics.

David Vilar. 2018. Learning hidden unit contribution for adapting neural machine translation models. In Proceedings of the 2018 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, Volume 2 (Short Papers), pages 500–505, New Orleans, Louisiana. Association for Computational Linguistics.

Xinyi Wang, Yulia Tsvetkov, and Graham Neubig. 2020. Balancing training for multilingual neural machine translation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8526–8537, Online. Association for Computational Linguistics.

Yining Wang, Jiajun Zhang, Feifei Zhai, Jingfang Xu, and Chengqing Zong. 2018. Three strategies to improve one-to-many multilingual translation. In Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing, pages 2955- 2960, Brussels, Belgium. Association for Computational Linguistics.

George-Eduard Zaharia, Andrei-Marius Avram, Dumitru-Clementin Cercel, and Traian Rebedea. 2021. Dialect identification through adversarial learning and knowledge distillation on Romanian BERT. In Proceedings of the Eighth Workshop on NLP for Similar Languages, Varieties and Dialects, pages 113–119, Kiyv, Ukraine. Association for Computational Linguistics.

Marcos Zampieri, Preslav Nakov, Nikola Ljubešić, Jörg Tiedemann, and Yves Scherrer, editors. 2020. Proceedings of the 7th Workshop on NLP for Similar Languages, Varieties and Dialects. International Committee on Computational Linguistics (ICCL), Barcelona, Spain (Online).

Marcos Zampieri, Liling Tan, Nikola Ljubešić, and Jörg Tiedemann, editors. 2014. Proceedings of the First Workshop on Applying NLP Tools to Similar Languages, Varieties and Dialects. Association for Computational Linguistics and Dublin City University, Dublin, Ireland.

Biao Zhang, Ankur Bapna, Rico Sennrich, and Orhan Firat. 2021. Share or not? learning to schedule language-specific capacity for multilingual translation. In 9th International Conference on Learning Representations, ICLR 2021, Virtual Event, Austria, May 3-7, 2021. OpenReview.net.

## A Uzalishaji Upya

Katika sehemu hii, tunaelezea jinsi ya kuzalisha upya vipengele mbalimbali vya kazi yetu. Ukusanyaji wa data, uchakataji wa awali wa data, majaribio na tathmini ya tafsiri ya mashine, na majaribio ya utambuzi wa lugha yamekamilishwa kwa namna inayoweza kuzalishwa tena kikamilifu.

## A.1 Ukusanyaji wa Data

Data zote zinaweza kurudiwa na kuzalishwa tena kupitia code/data-collection. Hatua za kati za uchakataji wa awali zinaweza kutekelezwa kupitia code/preprocessing, kuunganishwa kupitia code/merging, na takwimu za muhtasari zitolewe kupitia code/summary-stats. Njia za data zimewekwa ili data yoyote iliyopatikana, iliyochakatwa awali, au iliyounganishwa iwekwe kwenye data/.

## A.2 Utambuzi wa Lugha

code/language-id/ ina programu husika za kurudia majaribio yote ya utambuzi wa lugha, mafunzo, usanifu wa modeli, na matokeo. Data husika ya utambuzi wa lugha imetenganishwa na saraka ya msimbo na iko kwenye data/language-id.

## A.3 Utafsiri wa Mashine

Majaribio yetu ya tafsiri ya mashine yanafanywa kwa kutumia msimbo unaopatikana kwa umma kutoka https://github.com/mahfuzibnalam/large-scale_MT_African_languages. Ili kutoa matokeo kuhusu mielekeo mipya ya tafsiri inayowezeshwa na data yetu, tafadhali rejelea code/new_lang_pairs. Jedwali A.1 linaonyesha usanidi wa filojeni tunaotumia kuboresha mfumo wa MT.

## B Vigezo vya Ziada vya Tafsiri ya Mashine

Katika kurasa zifuatazo, tunaripoti matokeo ya jumla ya tathmini ya modeli zetu za MT kwenye devtest ya FLORES200 ya lugha 176 (BLEU, CHRF++, spBLEU). Tunaripoti pia BLEU, CHRF++, na spBLEU kwa alama za msingi, language-fine, na family-fine kwa jozi zote za lugha tunazofanyia majaribio ya tafsiri ya mashine (lugha za Kiafrika zinazopewa kipaumbele kutoka lugha zinazopewa kipaumbele za kazi za WMT)

p15-01.png

Jedwali A.1: Jedwali hili linaangazia muundo wa mti wa ngazi tatu unaotokana na filojeni tunaotumia kwa modeli za L-Fine na F-Fine. Isipokuwa lugha zenye rasilimali nyingi za Kiingereza, Kiafrikana, na Kifaransa, lugha nyingine zote zilizotathminiwa zinatoka Afrika na zinahusisha familia 5 tofauti za lugha.

p16-01.png

Jedwali B.1: Matokeo ya tathmini kwenye seti yetu ya majaribio ya mielekeo 176 ya lugha. Avg X→ENG inaashiria wastani wa alama ya mielekeo kati ya lugha nyingine na Kiingereza. Avg ENG→X inaashiria wastani wa alama ya mielekeo kati ya Kiingereza na lugha nyingine. Avg AFRICAN→AFRICAN inaashiria wastani wa alama ya mielekeo kati ya lugha za Afrika hadi lugha nyingine za Afrika. Avg Y→FRA inaashiria wastani wa alama ya mielekeo kati ya lugha nyingine na Kifaransa. Avg FRA→Y inaashiria wastani wa alama ya mielekeo kati ya Kifaransa na lugha nyingine. Avg<sub>ALL</sub> inaashiria matokeo ya wastani ya mielekeo yote ya tafsiri.

p16-02.png

Jedwali B.2: Matokeo ya tathmini kwenye FLORES200 devtest ya mielekeo 176 ya lugha. Avg X→ENG inaashiria wastani wa alama ya mielekeo kati ya lugha nyingine na Kiingereza. Avg ENG→X inaashiria wastani wa alama ya mielekeo kati ya Kiingereza na lugha nyingine. Avg AFRICAN→AFRICAN inaashiria wastani wa alama ya mielekeo kati ya lugha za Afrika hadi lugha nyingine za Afrika. Avg Y→FRA inaashiria wastani wa alama ya mielekeo kati ya lugha nyingine na Kifaransa. Avg FRA→Y inaashiria wastani wa alama ya mielekeo kati ya Kifaransa na lugha nyingine. Avg<sub>ALL</sub> inaashiria matokeo ya wastani ya mielekeo yote ya tafsiri.

p17-01.png

p18-01.png

p19-01.png

p20-01.png

Jedwali B.3: Matokeo ya jozi zote za lugha kwenye seti yetu ya majaribio

p21-01.png

Jedwali B.4: Matokeo ya jozi zote za lugha kwenye seti yetu ya majaribio

p22-01.png

p23-01.png

p24-01.png

Jedwali B.5: Matokeo ya jozi zote za lugha kwenye FLORES200 devtest
