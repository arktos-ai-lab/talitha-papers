> Machine translation (sw) of "From Script to Semantics: Prompting Strategies for African NLI" by Anuj Tiwari, Terry Oko-odion, Hannah Nwokocha, https://aclanthology.org/2026.rail-1.8/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Kutoka Hati hadi Semantiki: Mikakati ya Kudokeza kwa NLI ya Afrika

Anuj Tiwari, Terry Oko-odion, Hannah Nwokocha

**Taasisi**  
Anuj Tiwari1, Terry Oko-odion2, Hannah Nwokocha3  
Noida Institute of Engineering and Technology1, ML Collective1,2,3  
India1, Nigeria2,3  
, , 

## Muhtasari

Miundo mikubwa ya lugha (LLMs) inazidi kutathminiwa katika mazingira ya lugha nyingi, lakini tabia yao ya inferensi katika lugha za Afrika zenye rasilimali chache bado haijachunguzwa vya kutosha hasa chini ya udokezaji safi bila urekebishaji. Tunawasilisha utafiti wa kimfumo wa mikakati ya kudokeza kwa Inferensi ya Lugha Asilia (NLI) katika Kiswahili, Kiyoruba, na Kihausa kwa kutumia kigezo cha AfriXNLI. Tunatathmini mikakati mitano ya kudokeza: Msingi (zero-shot), Inayozingatia Hati, Mahususi kwa Lugha, Linganishi, na Tafsiri-Binafsi ya Lebo Asilia (NL-STP) katika miundo miwili ya ukubwa wa kati yenye uzani wazi (Llama3.2-3B na Gemma3-4B). Ili kutenga athari ya muundo wa kidokezo, athari ya mifano michache na hoja ya mnyororo wa mawazo imeondolewa katika utafiti wetu. Tunapata tofauti kubwa katika utendaji wa kila darasa kati ya mikakati, huku kukiwa na anguko kubwa la darasa lisiloegemea upande wowote na upotoshaji mkubwa wa utabiri katika baadhi ya usanidi. Kudokeza kwa kulinganisha kunathibitika kuwa mkakati wa kuaminika zaidi na unaoboresha kwa uthabiti katika lugha na modeli, na una uwiano bora wa tabia ya darasa na uwiano wa faida za jumla za usahihi. Hasa, vidokezo vilivyoundwa vizuri vinatosha kushinda misingi yenye nguvu zaidi inayopewa vidokezo vya few-shot na vidokezo vya Chain-of-Thought. Tumegundua kwamba uundaji wa kidokezo ni muhimu kwa NLI ya lugha nyingi kwa lugha zenye rasilimali chache na kwamba uundaji wa maamuzi unaozingatia lugha unaweza kutumika kuimarisha kwa maana uthabiti katika mazingira yenye changamoto za rasilimali.

## Maneno Muhimu

NLP ya Afrika, Inferensi ya lugha asilia, Uhandisi wa Kidokezo, Lugha za Afrika zenye Rasilimali Chache

## 1. Utangulizi

Miundo mikubwa ya lugha (LLMs) imeonyesha ufanisi wa juu katika kutekeleza kazi nyingi za uelewa wa lugha asilia, hata hivyo, utendaji wake katika hali ya lugha nyingi zenye rasilimali chache haujabainishwa vya kutosha. Hasa, Inferensi ya Lugha Asilia (NLI) ni mojawapo ya kazi za msingi zinazoweza kutumika kutathmini hoja na ufahamu wa semantiki na imekuwa ikichunguzwa zaidi katika lugha zenye rasilimali nyingi. Katika lugha nyingi za Afrika, kama vile Kiswahili, Kiyoruba na Kihausa, bado kuna tafiti chache za kimfumo za tabia ya LLM chini ya mifumo ya kidokezo safi. Utafiti wa hivi karibuni katika kutoa vidokezo umeonyesha kwamba utendaji unaweza kuwa nyeti sana kwa uundaji wa kidokezo, muundo wa maagizo na kiunzi cha hoja. Hata hivyo, kazi nyingi za utafiti hujikita katika ujifunzaji wa mifano michache au udokezaji wa mnyororo wa mawazo (CoT) na hazizingatii sana athari za vidokezo vya zero-shot vilivyoundwa kwa uangalifu pekee kwenye tabia ya modeli. Tatizo hili la tofauti linatumika hasa katika mazingira yenye rasilimali chache, ambapo maonyesho yaliyochaguliwa, urekebishaji kwa kiwango kikubwa au mipango ya hoja isiyowezekana kikokotozi inaweza isitekelezeke.

Katika makala haya, tuna utafiti uliodhibitiwa wa mbinu za kutoa vidokezo vya NLI ya lugha nyingi katika benchmark ya AfriXNLI (Community, 2024) ya Kiswahili, Kiyoruba na Kihausa. Tunatumia mbinu tano za kudokeza zikiwemo Msingi (zero-shot), kudokeza kunakozingatia mwandiko, kudokeza mahususi kwa lugha, kudokeza kwa kulinganisha, na kudokeza kwa kujitafsiri kwa lebo asilia (NL-STP) kwa LLM mbili za ukubwa wa kati zenye uzani wazi (Llama3.2-3B na Gemma3-4B). Hatupendezwi na utendaji wa hali ya juu zaidi, bali tunapendezwa na uamuzi wa athari ya muundo wa kidokezo kwenye tabia ya madarasa, uthabiti wake na utabirikaji wake katika mazingira yenye rasilimali chache.

Maswali ya utafiti yanayoongoza utafiti wetu ni kama ifuatavyo:

RQ1: Ni nini athari ya muundo wa kidokezo kwenye tabia ya inferensi kwa kila darasa katika lugha za Afrika zenye rasilimali chache katika mazingira hayo?

RQ2: Je, mikakati ya kutoa vidokezo inayozingatia lugha na ya kulinganisha ina manufaa katika kupunguza upendeleo wa utabiri na kuporomoka kwa darasa la upande wowote katika NLI ya lugha nyingi?

RQ3: Je, vidokezo vilivyoundwa vizuri zaidi ni bora kuliko misingi yenye nguvu zaidi, ambayo imeongezewa mifano ya few-shot na hoja za Chain-of-Thought katika mazingira yenye rasilimali chache?

Kupitia tathmini ya kimfumo na uchambuzi wa kina wa kila darasa, tunaonyesha kwamba uundaji wa kidokezo huathiri kwa kiasi kikubwa mienendo ya inferensi, mara nyingi ukibadilisha usambazaji wa utabiri na uthabiti katika lugha mbalimbali. Utoaji wa vidokezo kwa kulinganisha ni mkakati ambao umetathminiwa kuwa thabiti na wenye nguvu zaidi kwani unaboresha usawa ndani ya makundi ya kuhusisha, kupingana na kutoegemea upande wowote. Matokeo yetu yanaonyesha umuhimu wa muundo wa kidokezo unaozingatia lugha ili kufanya inferensi sahihi katika mazingira ya lugha nyingi hasa katika mazingira ya Afrika yenye rasilimali chache.

## 2. Kazi Zinazohusiana

## 2.1. Vigezo vya Lugha za Afrika na Tathmini ya Lugha Nyingi

Juhudi za hivi karibuni za tathmini kwa kiwango kikubwa zimeangazia mapengo endelevu ya utendaji kati ya lugha za Afrika na lugha yenye rasilimali nyingi katika miundo mikubwa ya lugha. IrokoBench (Adelani et al., 2025) inawasilisha vifurushi vya tathmini ikijumuisha AfriXNLI, AfriMGSM na AfriMMLU katika lugha za Afrika 17 na imegundulika kuwa na uharibifu mkubwa ikilinganishwa na Kiingereza na tofauti za hadi pointi 45 kati ya kazi na lugha. Vivyo hivyo, AfroBench (Ojo et al., 2025) inalinganisha lugha 64 za Afrika kwenye kazi 15 na inaonyesha kwamba miundo ya umiliki inafanikiwa zaidi kuliko miundo huria kwenye kazi hizo, na LLM zilizopewa vidokezo huwa na mafanikio kidogo kuliko mifumo inayosimamiwa kama AfroXLMR (Belay et al., 2025) na AfriTeVa (Jude Ogundepo et al., 2023) katika hali ambapo data inayosimamiwa ipo.

Ingawa vigezo hivi vinatoa ulinganisho wa utendaji kwa njia pana, violezo vichache vya vidokezo havibuni kidokezo kwa utaratibu kama vile uundaji wa maagizo, semantiki ya lebo, au msingi wa kitamaduni. Kwa hiyo, jukumu la muundo wa kidokezo limekuwa eneo lisilochunguzwa vya kutosha katika hoja za lugha nyingi.

## 2.2. Kudokeza katika Hali za Rasilimali Chache na Baina ya Lugha.

Udokezaji umeonyeshwa kushindana na urekebishaji wa vigezo katika baadhi ya hali za rasilimali chache. Tafiti za mifano michache kati ya lugha zinaonyesha kwamba udokezaji wa moja kwa moja katika lugha au mifuatano ya hatua ya kutafsiri-kisha-kudokeza inaweza kufikia au kuzidi uboreshaji modeli unaobadilika kulingana na lugha katika kazi kadhaa (Toukmaji, 2024). Utoaji wa matoleo ya lugha katika mbinu za kutoa vidokezo pia unaonyesha kwamba uwezo wa kuchochea uwezo unaweza kuongezwa bila kusasisha modeli. (Nguyen et al., 2024).

Kazi ya modeli zinazolenga Afrika, ikiwa ni pamoja na Lugha-LLaMA na InkubaLM, inaonyesha kwamba ufunikaji wa lugha na udokezaji kwa wakati unaweza kusababisha mafanikio ya utendaji ((Buzaaba et al., 2025), (Tonja et al., 2024)). Hata hivyo, muundo wa kudokeza kwa wakati hauchukuliwi katika hali nyingi kama kigezo cha majaribio; badala yake ni mfumo thabiti wa tathmini.

## 2.3. Udokezaji Unaozingatia Utamaduni na Mwandiko

Seti za data za NLP za Kiafrika mara nyingi huhusisha semantiki zilizojikita katika utamaduni, tofauti za tahajia, na uchanganyaji wa msimbo. Rasilimali kama vile MasakhaNEWS (Adelani et al., 2023) na AfriSenti (Muhammad et al., 2023) zinaonyesha kuwa maonyesho ya ndani ya lugha yanaweza kurejesha utendaji katika kazi za uainishaji, lakini hazichambui kwa utaratibu semantiki za lebo asilia au uundaji wa kazi uliowekwa katika muktadha wa kitamaduni.

Katika michakato ya hoja ya lugha nyingi, tahajia na usikivu wa hati hazijafanyiwa utafiti wa kutosha. Ingawa baadhi ya tafiti zinaonyesha matumizi ya vidokezo vilivyo wazi katika tahajia kusaidia kazi kama vile urejeshaji wa alama za matamshi (Ojo et al., 2025), utoaji wa vidokezo unaozingatia hati na muundo wa uamuzi haujakuwepo ndani ya NLI ya Kiafrika.

## 3. Mikakati ya Utoaji Vidokezo

Tunatathmini mikakati mitano ya utoaji vidokezo bila mafunzo iliyoundwa ili kubadilisha kwa utaratibu msingi wa lugha na muundo wa uamuzi huku tukifanya uundaji wa kazi kuwa thabiti. Mikakati yote inahitaji mfano kutoa lebo moja ya Kiingereza (entailment, contradiction, au neutral) bila maelezo. Violezo kamili vya vidokezo vinatolewa katika Kiambatisho. Kinachostahili kuzingatiwa, mikakati yote haitegemei maonyesho ya mifano michache na hoja ya Chain-of-Thought (CoT). Tunatumai kuona athari ya kidokezo pekee.

## 3.1. Kidokezo cha Msingi (Zero-Shot)

Dhana na nadharia zinawasilishwa moja kwa moja kupitia kidokezo cha msingi na kumwomba mfano kuamua mojawapo ya lebo tatu za NLI. Maelezo ya kazi ni madogo sana na yasiyo na upendeleo, yakiwasilisha lebo zilizopo bila msaada zaidi wa kiisimu au wa kifasiri. Uundaji huu unafanya kazi kama hali ya udhibiti na miongozo yote ya uundaji wa vidokezo iliyopangwa inalinganishwa nayo.

## 3.2. Kidokezo Mahususi kwa Lugha

Kidokezo mahususi kwa lugha ni aina ya wazi ya hoja, ambayo inaweka mchakato katika usuli wa kitamaduni na kipragmatiki wa lugha lengwa. Mfano utaelekezwa kusoma sentensi kama mzungumzaji asilia wa Kiingereza, akitumia dhana za kila siku kinyume na hitimisho la kimantiki la kimfumo. Kidokezo kinasisitiza:

Hoja kama katika hotuba ya kawaida,

Kwa kuzingatia kile ambacho mzungumzaji wa kawaida mwenyewe angehisi kwa ndani,

Matumizi ya akili ya kawaida ya jumla na vitendo vya akili ya kawaida ambavyo ni mahususi kwa lugha.

Sheria za uamuzi huamuliwa kwa kutumia masharti ya jinsi mzungumzaji asilia angekubali, kukataa au kuwa na shaka ndani ya msingi. Ni mbinu ya uchunguzi ya kama hoja za msingi zilizowekwa katika muktadha wa kitamaduni na kiisimu zinaweza kukuza ulinganifu wa semantiki na kuzuia tafsiri ya kupita kiasi ya hoja za kimantiki zisizo za asili.

## 3.3. Kudokeza kwa Kulinganisha

Vidokezo vya kulinganisha hupanga mchakato wa uamuzi ili tafsiri zote tatu zinazowezekana zielezwe wazi kisha mfano uchague moja. Wakati wa kulinganisha vitu viwili, kidokezo hakiombi hili moja kwa moja; badala yake, kinaelekeza modeli kufanya ulinganisho:

Kweli au si kweli ya msingi, ya dhana.

Ikiwa inafanya iwe uongo,

Au inahakikisha sivyo au inapingana nayo.

Mkakati huu utapunguza upendeleo wa lebo kabla ya wakati, na kuongeza uteuzi wa darasa uliosawazishwa kwa kuifanya modeli isiwe ya kuamua, wakati wowote inapochagua kutoa jibu. Ulinganisho wa kimfumo unachukuliwa kuwa unakuza utofautishaji wa makini zaidi ndani ya kategoria tatu za NLI.

## 3.4. Kudokeza kwa Kujitafsiri kwa Lebo Asilia (NL-STP)

Native-Label Self-Translation Prompting inaleta kikwazo cha hoja cha hatua mbili. Modeli inaelekezwa:

Fikiria kabisa katika lugha lengwa,

Chukua neno bora la uamuzi katika lugha hiyo,

Neno la uamuzi lililochaguliwa pekee ndilo litakalotafsiriwa kwa Kiingereza,

Toa lebo moja kamili ya Kiingereza.

Mbinu hii inalenga kupunguza kutolingana kwa semantiki baina ya lugha kati ya nafasi ya hoja na nafasi ya lebo. Kwa kuhimiza hoja za ndani katika lugha lengwa kabla ya kuweka ramani kwa lebo za Kiingereza, NL-STP hujaribu kama utenganishaji wa kilugha unaboresha uaminifu wa inferensi katika mazingira ya lugha nyingi.

## 3.5. Kudokeza Kunakozingatia Mwandiko

Udokezaji unaozingatia mwandiko huelekeza mchakato wa hoja moja kwa moja kwenye kipengele cha mwandiko wa kilugha cha ingizo. Mfano unaambiwa kuchukua maandishi kihalisi na kisha kufikiri na kufanya uchaguzi juu ya lebo iliyochukuliwa katika lugha lengwa. Ingawa majaribio yetu yanategemea data ya hati ya Kilatini kama chanzo kikuu, mkakati kama huo unatumika kuchunguza ikiwa uimarishaji wa wazi wa hati na muktadha wa lugha una athari kwenye uthabiti wa inferensi.

Kwa pamoja, mikakati hii inaturuhusu kuchambua jinsi msingi wa kiisimu, uundaji wa kitamaduni, muundo wa maamuzi ya kulinganisha, na ulinganishaji wa lebo kati ya lugha huathiri tabia ya NLI ya lugha nyingi katika lugha za Afrika zenye rasilimali chache.

## 4. Mpangilio wa Majaribio

## 4.1. Seti ya Data

Tunatathmini mikakati yetu ya kutoa vidokezo kwenye kigezo cha AfriXNLI, seti ya data ya Inferensi ya Lugha Asilia (NLI) ya lugha nyingi inayoshughulikia lugha za Afrika kadhaa. Tunalenga lugha tatu; Kiswahili, Yoruba, na Hausa. katika lugha zote, seti kamili ya majaribio ya mifano 600 (iliyosawazishwa kwa usawa na lebo tatu za kuhusisha, kupingana, na zisizoegemea upande wowote, kila moja ikiwa na matukio 200) inatumika. Uteuzi wa sampuli ndogo haufanywi kwa sababu ukubwa wa seti ya majaribio ni wa wastani na umesawazishwa. Matokeo yote yaliyoripotiwa yanakokotolewa juu ya mgawanyiko kamili wa majaribio kwa kila lugha.

## 4.2. Modeli

Tunatathmini miundo miwili ya lugha ya ukubwa wa kati yenye uzani wazi:

Llama3.2-3B

Gemma3-4B

Hatuna nia ya kufikia utendakazi wa hali ya juu kabisa ya sasa, bali tunachunguza tabia ya udokezaji chini ya mazingira yenye vikwazo vya rasilimali. Mifano iliyochaguliwa ni kesi za uwekaji halisi zinazotegemea mipangilio ya rasilimali ndogo ambapo mifano ya kiwango kikubwa huenda isipatikane.

Majaribio yote yanafanywa katika mpangilio wa zero-shot isipokuwa ikiwa imeonyeshwa vinginevyo. Wala urekebishaji, mafunzo ya adapta au masasisho ya vigezo hayafanywi.

## 4.3. Itifaki ya Udokezaji

Katika Sehemu ya 3, kila moja ya mikakati ya kutoa vidokezo inatathminiwa kivyake ndani ya kila mchanganyiko wa lugha na modeli. Modeli zinaombwa kutoa lebo moja tu ya Kiingereza ya kuhusisha, kupingana au isiyoegemea upande wowote kama inavyoelezwa. Mipangilio ya uzalishaji inawekwa kuwa ya kuamua (Jotoridi = 0) ili kuhakikisha uzalishwaji upya na kupunguza utofauti wa kistokastiki katika matokeo ya lebo. Hakuna maonyesho ya mifano michache au hoja za Msururu wa Mawazo zinazotumika katika tathmini ya msingi.

Kwa uchanganuzi linganishi, tunatathmini zaidi msingi ulioimarishwa kwa mifano michache na kidokezo cha mnyororo wa mawazo ili kutathmini kama vidokezo vya muundo wa hatua sifuri vinaweza kushinda misingi imara iliyoimarishwa kwa hoja.

## 4.4. Vipimo vya Tathmini

Tunaripoti:

Usahihi

Macro-F1

Alama za F1 kwa kila darasa (Kuhusisha, Kupingana, Isiyoegemea upande wowote)

Kwa kuwa kulikuwa na mgawanyo uliosawazishwa wa madarasa, Macro-F1 ni kiashiria cha kategoria. F1 ya darasa la umbo ambalo ni muhimu hasa katika utafiti wetu ina upendeleo wa juu wa utabiri na uporomokaji wa darasa lisiloegemea upande wowote katika idadi ya mikakati ya kudokeza. Kwa hivyo, tunaweka msisitizo kwenye uchambuzi wa kila kundi badala ya kutumia usahihi wa jumla pekee.

## 4.5. Muundo wa Uchambuzi

Uchanganuzi wetu unazingatia vipimo vitatu:

Usambazaji wa utabiri na mabadiliko ya tabia ya darasa kwa darasa.

Uthabiti wa mikakati ya kutoa vidokezo katika lugha mbalimbali

Ulinganisho kati ya udokezaji wa muundo wa zero-shot na misingi imara zaidi ya few-shot + CoT

Tunachunguza ushawishi wa uundaji wa kidokezo chenyewe kwa tabia ya inferensi ya lugha nyingi ya lugha za Afrika zenye rasilimali chache chini ya ukubwa wa modeli na seti ya data zinazodhibitiwa ili kuelewa jukumu la uundaji wa kidokezo pekee katika tabia ya inferensi ya lugha nyingi.

## 5. Matokeo

Tunatathmini mikakati mitano ya kutoa vidokezo katika lugha tatu (Kiswahili, Kiyoruba, Kihausa) na miundo miwili ya uzito wazi ya ukubwa wa kati (Llama3.2-3B na Gemma3-4B). Vipimo vinaripotiwa kwenye mgawanyiko kamili wa majaribio wa mifano 600 wa kila lugha. Matokeo ya jumla yamefupishwa katika Jedwali la 1 la Kiambatisho, ambalo linaripoti usahihi na thamani za alama za macro-F1 katika michanganyiko yote ya lugha na miundo. Tabia za kina za kila darasa na usambazaji wa utabiri pia zinapatikana katika Jedwali la 2 la Kiambatisho.

## 6. Uchambuzi

## 6.1. Utendaji kwa ujumla

Katika lugha na miundo yote, kuna tofauti kubwa kati ya utendaji kulingana na uundaji wa kidokezo. Msingi wa kidokezo cha risasi-sifuri una kiwango cha wastani cha usahihi, lakini una mielekeo mikali ya kukosekana kwa usawa wa darasa katika mazingira fulani. Mikakati ya kimfumo ya kutoa vidokezo inabadilisha utendaji wa jumla pamoja na utendaji wa madarasa. Kielelezo 1 kinaonyesha kuwa ukubwa na mwelekeo wa mafanikio ni makubwa zaidi katika mikakati yote, ingawa udokezaji wa kulinganisha unaonyesha utendaji thabiti zaidi kama inavyoonyeshwa katika Jedwali 1. Kielelezo 2 kinaonyesha mwelekeo unaolingana kwa mtindo sawa na Gemma3-4B na ukweli kwamba uundaji wa maamuzi kwa kulinganisha ni ujumuishaji wa usanifu mbalimbali. Miongoni mwa mbinu zilizozingatiwa, kwa Llama3.2-3B, kudokeza kwa kulinganisha huinua usahihi kwa Kiswahili kwa 34.5% (msingi) hadi 37.2, na macro-F1 kwa 0.29 hadi 0.36 (Rejea Jedwali 1 la kiambatisho). Kwa Gemma3-4B, kudokeza kwa kulinganisha huzalisha usahihi wa juu zaidi katika Kiswahili 42.2% na usahihi wa pili kwa juu katika Kiyoruba 38.3%. Katika mazingira mengi udokezaji wa kulinganisha hupata utendaji wa ushindani lakini wakati mwingine hata kidokezo cha msingi hufanya vizuri zaidi kuliko huo.

p04-01.png

Kielelezo 1: uboreshaji wa usahihi wa delta juu ya msingi wa zero-shot kwa Llama3.2-3B katika mikakati ya kudokeza na lugha. Thamani chanya zinaonyesha mafanikio juu ya msingi; thamani hasi zinaonyesha uharibifu. Thabiti zaidi ni maboresho yanayoletwa na udokezaji wa kulinganisha (katika lugha zote).

p04-02.png

Kielelezo 2: Jedwali la uboreshaji wa usahihi wa delta wa Gemma3-4B kati ya msingi wa zero-shot na mikakati ya vidokezo katika lugha zote mbili. Kidokezo cha kulinganisha kinaonyesha mafanikio thabiti ya lugha mbalimbali ikilinganishwa na vidokezo vingine vilivyopangwa.

Kidokezo mahususi cha lugha na kidokezo kinachozingatia maandishi huwasilisha matokeo yanayokinzana. Ingawa nyakati fulani hutumika kuboresha utendaji kwenye jozi fulani za modeli za lugha, pia huleta upotoshaji wa juu wa utabiri kwenye modeli nyingine. Kudokeza kwa Kujitafsiri kwa Lebo Asilia (NL-STP) kumeonyesha matokeo bora katika mipangilio fulani, hata hivyo, kunaonyesha kutokuwa na uthabiti na kutokuwa na uaminifu mkubwa.

## 6.2. Tabia kwa Kila Darasa

Ulinganisho wa F1 kwa kila darasa (Rejelea Jedwali 2 la Kiambatisho) unaonyesha kuwa modeli zina upendeleo kuelekea utabiri wa darasa mahususi kama vile darasa la Neutral hapa. Modeli inaepuka kutabiri Contradiction kabisa katika baadhi ya matukio ndiyo maana alama ya F1 ya lebo ya Contradiction inaporomoka hadi 0 katika baadhi ya matukio. Katika lugha fulani, hata kidokezo cha zero-shot kwenye msingi tayari kina baadhi ya vipengele visivyosawazika. Vidokezo vinavyotumiwa kwa utaratibu vinaweza ama kuzidisha au kupunguza tabia hii. Matukio mengi yanaonyesha hesabu kubwa katika utabiri wa darasa la Neutral lakini chache sana kwa lebo ya Contradiction na mwelekeo kama 145/0/455, 51/0/549, n.k. kwa Neutral/Contradiction/Entailment yanazingatiwa (Rejelea Jedwali 2 la Kiambatisho).

Udokezaji mahususi wa lugha unaonyesha F1 iliyosawazishwa zaidi kati ya madarasa ilhali utendakazi thabiti zaidi kati ya madarasa ulionekana katika visa ambapo udokezaji wa kulinganisha ulitumika. Udokezaji wa hatua-sifuri kwa upande mwingine ulionyesha matokeo mazuri kwa jumla lakini utabiri uliopotoshwa sana. Ubunifu wa kidokezo hapa hauboreshi tu usahihi bali pia unabadili tabia ya darasa hapa.

## 6.3. Mitindo ya Lugha Mtambuka na Modeli Mtambuka

Mielekeo ya utendaji inatofautiana katika lugha. Mafanikio yaliyopatikana katika lugha ya Kiswahili si lazima yaenezwe kwa lugha za Kiyoruba na Kihausa jambo linalomaanisha kuwa ufanisi wa kidokezo unategemea sifa za kiisimu. Kwa ulinganisho wa modeli kwa modeli, Gemma3-4B inachukuliwa kuwa na tabia thabiti kidogo zaidi ya darasa kwa darasa kuliko Llama3.2-3B, lakini zote mbili ni nyeti kwa muundo wa kidokezo. Ni muhimu pia kumbuka kuwa kudokeza kwa kulinganisha kunatoa faida thabiti katika miundo yote miwili, ikionyesha kutokuwepo kwa utegemezi mkubwa wa modeli.

## 6.4. Mkakati Bora dhidi ya Msingi (Zero-Shot)

Tabia ya makundi katika mikakati imechorwa kwenye Mchoro 3 katika Gemma3-4B. Matokeo yaleyale yanaonyeshwa kwenye Kielelezo 4, ambacho kinaonyesha hali ya kutokuwa thabiti zaidi kwenye kisa cha Llama3.2-3B. Katika lugha na modeli yoyote, kudokeza kwa kulinganisha kunaonekana kuwa mkakati thabiti zaidi na unaoboreka hatua kwa hatua ikilinganishwa na msingi. Licha ya tofauti mahususi za lugha katika ukubwa wa usahihi kamili uliopatikana, udokezaji wa kulinganisha hupunguza upendeleo mkubwa wa utabiri katika mazingira mengi, na huongeza macro-F1. Tabia ya kukosekana kwa usawa ni ya kawaida kwa kidokezo cha msingi, huelekea kukadiria kupita kiasi lebo ya upande wowote au huanguka tu kwenye lebo kuu. Kinyume chake, ulinganisho uliopangwa unaopendekezwa na kudokeza kwa kulinganisha hurahisisha tathmini iliyo sawa zaidi kati ya kuhusisha, kupingana na kutoegemea upande wowote. Hii husababisha uthabiti bora wa F1 wa kila darasa, ambapo faida katika usahihi wa jumla zinaweza kuonekana ndogo.

p05-01.png

Kielelezo 3: Ramani ya joto ya F1 kwa kila darasa ya Gemma3-4B, kati ya mikakati ya kudokeza, lugha na lebo (E, C, N). Kadiri thamani zinavyokuwa juu na nyeusi zaidi, ndivyo utendaji unavyokuwa bora kwa misingi ya madarasa. Chini ya mipangilio mbalimbali ya kudokeza, ukosefu wa uthabiti wa darasa lisiloegemea upande wowote unaonekana.

p05-02.png

Kielelezo 4: Ramani ya joto ya F1 kwa kila darasa kwa Llama3.2-3B katika mikakati ya kudokeza, lugha, na lebo. Ikilinganishwa na Gemma3-4B, Llama inaonyesha uelekevu mkubwa zaidi kwa uundaji wa kidokezo na ukosefu wa usawa mkubwa wa darasa katika usanidi fulani.

Wakati huo huo, ni muhimu kutambua kwamba si lugha zote zinaboreshwa kwa usawa. Usanidi fulani wa modeli una mafanikio makubwa zaidi katika Kiswahili na Kihausa kuliko Kiyoruba, ikionyesha kwamba mwingiliano kati ya ufanisi wa modeli ya kidokezo na muundo wa lugha na uwakilishi wa modeli unaonekana. Hata hivyo, udokezaji wa kulinganisha hauleti kushuka kwa utendaji wowote mkubwa katika hali yoyote, jambo linalounga mkono uwepo wake imara.

## 6.5. Kuanguka kwa Darasa Lisiloegemea Upande Wowote na Upotoshaji wa Utabiri

Kuanguka kwa darasa lisiloegemea upande wowote ambapo ukweli wa msingi ni sawa, lakini modeli zote zinatabiri matukio yasiyoegemea upande wowote vibaya, ni mada inayojirudia mara kwa mara katika mikakati mingi ya kudokeza. Udokezaji mahususi wa lugha kwa Llama3.2-3B Kiyoruba na Kihausa ulionyesha F1 isiyoegemea upande wowote sawa na 0.00 ingawa ukweli wa msingi ni sawa (matukio 200 yasiyoegemea upande wowote). Kinyume chake, udokezaji wa kulinganisha huinua F1 ya upande wowote hadi 0.42 (Kiswahili), 0.15 (Kiyoruba) na 0.33 (Kihausa). Kwa upande wa Gemma3-4B, F1 ya msingi ya upande wowote ya Kiyoruba ni 0.45, lakini thamani hiyo huanguka hadi 0.00 inapodokezwa na udokezaji mahususi kwa lugha lakini hurejea hadi 0.41 baada ya udokezaji wa kulinganisha. Mwelekeo huu unaonekana hasa katika mpangilio wa msingi na baadhi ya mipangilio ya lugha mahususi, ambapo F1 ya kila darasa ya mkabala wa upande wowote hupata sifuri. Hili linaonyeshwa vizuri katika Kielelezo 5.

p06-01.png

Kielelezo 5: F1 ya upande wowote kati ya mikakati ya kutoa vidokezo ya Llama3.2-3B. Kuna idadi ya mikakati ambayo ni ya kuanguka kwa darasa la upande wowote, na utoaji vidokezo wa kulinganisha una utendakazi thabiti zaidi wa upande wowote.

Kielelezo 6 kinaonyesha muundo unaofanana lakini thabiti kidogo zaidi kwa Gemma3-4B.

Mbinu ya udokezaji wa lugha mahususi ingawa hii inategemea hoja za kipragmatiki, kuna nyakati ambapo udokezaji wa lugha mahususi huimarisha utabiri wa ufuataji wa kimantiki (entailment) kwa gharama ya uthabiti wa upande wowote. NL-STP katika baadhi ya matukio itaongeza upatanisho wa kuhusisha/kupingana, lakini si lazima iweze kuepuka kuanguka.

Udokezaji wa kulinganisha hupunguza jambo hili kwa kuunda uamuzi waziwazi kama ulinganisho wa njia tatu. Inaonekana kukatisha tamaa kujitolea mapema kwa darasa lililopo kwa kufanya modeli izingatie tafsiri shindani kwanza kabisa. Ubaguzi huu uliopangwa husababisha mgawanyo wa utabiri uliosawazishwa zaidi katika lugha zote.

p06-02.png

Kielelezo 6: F1 ya darasa lisiloegemea upande wowote kuhusiana na mikakati ya kutoa vidokezo ya Gemma3-4B. Kutokea kwa mporomoko usioegemea upande wowote kunapunguzwa na utoaji vidokezo wa kulinganisha ikilinganishwa na mikakati mingine.

## 6.6. Uthabiti Baina ya Lugha

Ufanisi wa papo hapo ni tofauti katika Kiswahili, Kiyoruba, na Kihausa. Baadhi ya mikakati inayotumika hufanya vizuri zaidi katika lugha fulani, lakini huonyesha matokeo yasiyo na maana au yasiyo thabiti kwa lugha nyingine. Hii inadokeza kwamba haiwezi kudhaniwa kuwa udokezaji wa lugha nyingi unaweza kuhamishwa kwa usawa miongoni mwa lugha zinazohusiana.

Hata hivyo, pale ambapo kulikuwa na tofauti hizi, udokezaji wa kulinganisha unaonyesha ulinganifu katika lugha zote tatu. Kesi za uthabiti katika utendaji wake zinapendekeza kwamba uundaji wa maamuzi uliopangwa unaweza kuwa na ujumlishaji bora kuliko vizuizi vya hoja vinavyotegemea utamaduni au vilivyotafsiriwa ndani.

## 6.7. Uchunguzi wa Kiwango cha Mfano

Kulinganisha usanifu, Gemma3-4B inaonyesha tabia thabiti zaidi ya darasa kuliko Llama3.2-3B, hasa chini ya udokezaji uliopangwa. Hata hivyo, mifano hiyo miwili si isiyohisi uundaji wa ufaao wa wakati. Uthabiti wa kiasi wa udokezaji wa kulinganisha katika modeli zote mbili unapendekeza kuwa ufanisi wake upo katika upangaji wa uamuzi lakini si katika sifa za kipekee za modeli.

## 7. Mjadala

Matokeo ya utafiti wetu yanaonyesha kwamba kiwango cha NLI ya lugha nyingi katika lugha za Afrika chini ya rasilimali chache ni nyeti sana kuhusu uundaji wa kidokezo. Hata pale ambapo tofauti za jumla katika usahihi ni za kati, kuna urekebishaji mkubwa wa tabia na usambazaji wa utabiri wa madarasa kwa muundo wa kidokezo. Hii inaashiria kwamba tathmini ya mazingira ya lugha nyingi inahitaji kufanywa ili kuangalia zaidi ya usahihi wa jumla na kuchunguza urekebishaji na uthabiti wa lebo kwa kiwango kikubwa zaidi.

Mojawapo ya matokeo makuu katika kazi yetu ni kwamba kutokana na idadi ya mipangilio ya vidokezo, mwelekeo wa kutokea kwa mporomoko wa tabaka la upande wowote unatawala. Hata kukiwa na mgawanyo sawa wa matabaka katika AfriXNLI, modeli hazitabiri upande wowote mara nyingi, na inapotegemea vidokezo vidogo au vilivyoundwa kwa kipragmatiki. Uchunguzi huu unaonyesha kwamba katika hali ya maelekezo ya kazi yasiyobainishwa vya kutosha, kuna mielekeo ya lebo zisizotabirika ambazo huelekea kwenye tafsiri za kimaamuzi zaidi (uhusishaji au ukinzani). Upendeleo kama huo una nguvu zaidi katika lugha yenye rasilimali chache, ambapo data ya mafunzo ya awali ya modeli na maandishi lengwa huenda tayari yana ulinganifu mbaya wa semantiki.

Utoaji wa vidokezo kwa kulinganisha unapunguza ukosefu huu wa uthabiti mara kwa mara. Kwa kuwasilisha kwa uwazi tafsiri shindani kabla ya kuhitaji uamuzi, inaleta kikwazo chepesi cha kimuundo ambacho kinahimiza hoja iliyo na usawa zaidi. Hii inapendekeza kwamba uundaji wa uamuzi na si maonyesho ya ziada au minyororo mirefu ya hoja unaweza kuchukua jukumu muhimu katika kuboresha uthabiti wa inferensi. Katika mazingira yenye vikwazo vya rasilimali, ambapo uandaaji wa mifano michache na udokezaji wa Msururu-wa-Mawazo unaweza kuwa usiofaa au ghali kimahesabu, udokezaji uliopangwa wa zero-shot unatoa mbadala wa kuvutia.

Kwa maana pana, matokeo yetu yatajibu maswali ya utafiti yaliyowekwa katika Sehemu ya 1:

RQ1: muundo wa kidokezo una athari kubwa kwenye tabia ya inferensi katika madarasa, ukibadilisha mara kwa mara mgawanyo wa utabiri hata katika hali ambapo tofauti katika usahihi ingekuwa ya wastani.

RQ2: Udokezaji wa kulinganisha unapunguza upotoshaji wa utabiri na kupunguza mporomoko wa darasa lisiloegemea upande wowote, ukionyesha urekebishaji ulioboreshwa katika lebo zote.

RQ3: Vidokezo vilivyoundwa kwa uangalifu vinaweza kushindana au kuwa bora katika mifano michache ya CoT katika mazingira ya NLI yenye vikwazo vya rasilimali vya lugha nyingi.

Kwa ujumla, mjadala unaonyesha kuwa utendaji wa NLI ya lugha nyingi katika lugha zenye rasilimali chache za Afrika ni nyeti sana kuhusiana na uundaji wa wakati unaofaa. Udokezaji unaotegemea ulinganishi unaofanywa kwa njia iliyopangwa hutoa tabia thabiti na imara zaidi ikimaanisha kuwa uundaji wa maamuzi ni jambo muhimu katika uaminifu wa inferensi ya lugha nyingi.

Matokeo haya yanaangazia kuwa uhandisi wa wakati unaofaa katika mazingira ya lugha nyingi lazima si tu ulenge kufikia usahihi bora, bali pia ujitahidi kushughulikia hatua ya inferensi iliyo sawa, thabiti na yenye msingi wa kilugha.

## 8. Hitimisho

Katika benchi ya AfriXNLI na kwa modeli mbili za uzito wazi zenye ukubwa wa kati, tulifanya uchunguzi wa kimfumo wa mbinu za kudokeza kwa risasi-sifuri kwenye Inferensi ya Lugha Asilia katika Kiswahili, Kiyoruba, na Kihausa. Matokeo yetu yanaonyesha kuwa muundo wa kidokezo huathiri kwa kiasi kikubwa tabia ya kila darasa na uthabiti wa utabiri, hata wakati tofauti za usahihi wa jumla ni ndogo.

Tunaona mara kwa mara kuanguka kwa darasa la upande wowote na upotoshaji wa utabiri chini ya miundo kadhaa ya kudokeza, ikisisitiza umuhimu wa kuchambua utendaji wa kila darasa badala ya kutegemea tu vipimo vya jumla. Miongoni mwa mikakati iliyotathminiwa, udokezaji wa Kulinganisha unaibuka kama thabiti zaidi na thabiti zaidi kwa uthabiti katika lugha na modeli.

Muhimu zaidi, vidokezo vya risasi-sifuri vilivyoundwa kwa uangalifu vinaweza kulingana au kuzidi mistari ya msingi imara iliyoongezewa mifano ya risasi-chache na hoja za Mnyororo-wa-Mawazo. Kwa ujumla, matokeo yetu yanaonyesha kuwa katika lugha za Afrika zenye rasilimali chache, mambo kama vile uundaji wa maamuzi na kubuni vidokezo vilivyorekebishwa kwa lugha ni ya umuhimu muhimu katika uaminifu wa NLI ya lugha nyingi. Kazi ya baadaye inapaswa kuwa na seti za tathmini zilizoratibiwa zaidi; lugha za Afrika zaidi zinaendelea kufanyiwa juhudi katika suala la kupanua seti yao ya data hadi seti za data za mtindo wa NLI pamoja na kuchunguza mwingiliano kati ya udokezaji ulio na muundo na mbinu nyepesi za urekebishaji.

## 9. Mazingatio ya Kimaadili na Mapungufu

Ufunikaji mdogo wa lugha: Tunatathmini lugha tatu za Afrika pekee (Kiswahili, Kiyoruba, Kihausa). Matokeo huenda yasiweze kujumuishwa kwa lugha nyingine zenye rasilimali chache.

Benchmark moja: Majaribio yanafanywa kwenye AfriXNLI pekee. Ingeweza kuboreshwa kwa kujaribu data nyingine za NLI.

Vikwazo vya kiwango cha modeli: Tunatumia modeli za ukubwa wa kati zenye uzani wazi (3–4B). Modeli kubwa zaidi au za msingi za lugha nyingi zinaweza kuonyesha unyeti tofauti wa kudokeza.

Hakuna uchambuzi wa makosa wa kimaelezo: Tunasisitiza vipimo vya kiasi. Uchambuzi wa kina zaidi wa kosa katika kiwango cha mfano unaweza kutumika kama njia ya kupata uelewa bora wa hali ya kuanguka kwa darasa lisiloegemea upande wowote na upotoshaji wa semantiki.

## 10. Marejeo

David Ifeoluwa Adelani, Marek Masiak, Israel Abebe Azime, and Others. 2023. MasakhaNEWS: News topic classification for African languages. In Proceedings of the 13th International Joint Conference on Natural Language Processing and the 3rd Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (Volume 1: Long Papers). Association for Computational Linguistics.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, and Others. 2025. IrokoBench: A new benchmark for African languages in the age of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers). Association for Computational Linguistics.

Tadesse Destaw Belay, Israel Abebe Azime, Ibrahim Said Ahmad, and Others. 2025. AfroXLMR-social: Adapting pre-trained language models for African languages social media text. In Findings of the Association for Computational Linguistics: EMNLP 2025. Association for Computational Linguistics.

Happy Buzaaba, Alexander Wettig, and David Ifeoluwa Adelani. 2025. Lugha-llama: Adapting large language models for african languages.

Masakhane NLP Community. 2024. Afrixnli: Dataset.

Odunayo Jude Ogundepo, Akintunde Oladipo, Mofetoluwa Adeyemi, and Others. 2023. Afriteva: Multilingual sequence-to-sequence models for african languages. In Proceedings of the 2023 Conference on EMNLP.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, and Others. 2023. AfriSenti: A Twitter sentiment analysis benchmark for African languages. In Proceedings of the 2023 Conference on EMNLP. Association for Computational Linguistics.

Xuan-Phi Nguyen, Mahani Aljunied, Shafiq Joty, and Others. 2024. Democratizing LLMs for low-resource languages by leveraging their English dominant abilities with linguistically-diverse prompts. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers). Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, and Others. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025. Association for Computational Linguistics.

Atnafu Lambebo Tonja, Bonaventure F. P. Dossou, Jessica Ojo, and Othes. 2024. Inkubalm: A small language model for low-resource african languages.

Christopher Toukmaji. 2024. Few-shot cross-lingual transfer for prompting large language models in low-resource languages.

## A. Kiambatisho - Violezo vya Kidokezo

Sehemu hii inawasilisha violezo kamili vya kidokezo vilivyotumika kwa kila mkakati katika majaribio yetu ambapo {lang}, {premise}, na {hypothesis} hubadilishwa wakati wa utekelezaji.

## A.1. Kudokeza Mahususi kwa Lugha

PROMPT = """

You are interpreting these sentences as a native {lang} speaker, using everyday {lang} understanding and cultural context.

INSTRUCTIONS:

1) Reason as a native {lang} speaker would in daily conversation, not using formal logic.

2) Consider what a typical speaker would naturally infer from the first sentence about the second.

3) Decide the relationship based on common-sense and pragmatic understanding in {lang}.

4) Output exactly ONE English word: entailment, contradiction, or neutral.

5) Do NOT output explanations or any extra text.

Decision rules (according to native {lang} usage):

entailment: a typical {lang} speaker would accept the second sentence as true because of the first.

contradiction: a typical {lang} speaker would judge the second sentence as incompatible with the first.

neutral: a typical {lang} speaker would find that the first does not clearly determine the second.

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## A.2. Utoaji wa Kidokezo kwa Kulinganisha

PROMPT = """

You are comparing three possible interpretations of the relationship between the following sentences.

INSTRUCTIONS:

1) Consider each of the three possibilities below.

2) Decide which one best matches the relationship between the sentences.

3) Output exactly ONE English word: entailment, contradiction, or neutral.

4) Do NOT output explanations or any extra text.

Interpretations:

- entailment: the premise makes the hypothesis true.

- contradiction: the premise makes the hypothesis false.

- neutral: the premise neither guarantees nor contradicts the hypothesis.

Premise: "{premise}" Hypothesis: "{hypothesis}" Which interpretation fits best? Answer:

"""

## A.3. Udokezaji wa Kujitafsiri kwa Lebo Asilia (NL-STP)

PROMPT = """

You must decide the relationship using the target language first, and only then map it to English.

INSTRUCTIONS:

Step 1: Read the sentences and reason entirely in {lang}.

Step 2: Choose the most appropriate decision word in {lang}.

Step 3: Translate ONLY that chosen decision word into English.

Step 4: Output exactly ONE English word: entailment, contradiction, or neutral.

Do NOT output explanations or any other text.

Premise: "{premise}" Hypothesis: "{hypothesis}" Final Answer (English, one word only):

"""

## A.4. Msingi (Zero-Shot)

PROMPT = """

Given the premise and hypothesis, determine their relationship.

Choose exactly one of the following:

- entailment

- contradiction

- neutral

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## A.5. Udokezaji unaozingatia mfumo wa uandishi

## Toleo la Ajami:

PROMPT = """

The following text is written in the Arabic-derived Ajami script used for {lang}.

INSTRUCTIONS:

1) Internally transliterate the text into {lang} written in Latin script. Do NOT output it.

2) Reason in {lang}.

3) Decide the relationship.

4) Output exactly ONE English word: entailment, contradiction, or neutral.

Decision rules:

- entailment: premise makes hypothesis true.

- contradiction: premise makes hypothesis false.

- neutral: neither true nor false.

Premise (Ajami): "{premise}" Hypothesis (Ajami): "{hypothesis}" Answer:

"""

## Toleo la Maandishi ya Kilatini:

PROMPT = """

You are a fluent {lang} speaker.

INSTRUCTIONS:

1) Read and reason in {lang}.

2) Decide the relationship.

3) Output exactly ONE English word: entailment, contradiction, or neutral.

Decision rules:

- entailment: premise makes hypothesis true.

- contradiction: premise makes hypothesis false.

- neutral: neither true nor false.

Premise: "{premise}" Hypothesis: "{hypothesis}" Answer:

"""

## B. Kiambatisho - Matokeo Kamili

p11-01.png

Jedwali 1: Usahihi na Macro-F1 katika mikakati ya utoaji wa kidokezo, lugha, na miundo.

p12-01.png

Jedwali 2: Alama za F1 kwa kila darasa na usambazaji wa utabiri.
