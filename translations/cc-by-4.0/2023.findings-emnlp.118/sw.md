> Machine translation (sw) of "TaTA: A Multilingual Table-to-Text Dataset for African Languages" by Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan Botha, Michael Chavinda, Ankur Parikh, Clara Rivera, https://aclanthology.org/2023.findings-emnlp.118/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-mistral-small3.2-24b, fix-qwen3.5-397b, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b, rescue-deepseek-v4-pro-bank); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## TATA: Seti ya Data ya Jedwali-kwa-Maandishi ya Lugha Nyingi kwa Lugha za Afrika

Sebastian Gehrmann, Sebastian Ruder, Vitaly Nikolaev, Jan Botha, Michael Chavinda, Ankur Parikh, Clara Rivera

**Taasisi**  
Sebastian Gehrmann†∗  
Sebastian Ruder  
Vitaly Nikolaev  
Jan A. Botha  
Michael Chavinda  
Ankur Parikh  
Clara Rivera  
Google  
†Bloomberg

## Muhtasari

Seti za data zilizopo za uzalishaji wa data-kwa-maandishi kwa kiasi kikubwa zimejikita kwenye Kiingereza. Ili kukabiliana na upungufu huu wa data, tunaunda Jedwali-kwa-Maandishi katika lugha za Afrika (TATA), seti ya data ya kwanza kubwa ya jedwali-kwa-maandishi ya lugha nyingi inayozingatia lugha za Afrika. Tuliunda TATA kwa kunakili michoro na maandishi yanayoambatana katika ripoti za lugha mbili za Mpango wa Utafiti wa Idadi ya Watu na Afya, ikifuatiwa na tafsiri ya kitaalamu ili kufanya seti ya data iwe sambamba kabisa. TATA inajumuisha mifano 8,700 katika lugha tisa ikijumuisha lugha nne za Afrika (Hausa, Igbo, Swahili, na Yorùbá) na lugha ya majaribio ya zero-shot (Kirusi). Zaidi ya hayo, tunatoa picha za skrini za michoro asili kwa ajili ya utafiti wa baadaye kuhusu mbinu za lugha nyingi za modi nyingi. Kupitia tathmini ya kina ya kibinadamu, tunaonyesha kuwa TATA ni changamoto kwa modeli za sasa na kwamba chini ya nusu ya matokeo kutoka kwa modeli inayotegemea mT5-XXL yanaeleweka na yanahusishwa na data chanzi. Tunaonyesha zaidi kwamba metriki zilizopo zinafanya vibaya kwa TATA na tunatanguliza metriki zilizojifunza ambazo zinafikia uwiano wa juu na maamuzi ya kibinadamu. Matokeo yetu yanaangazia a) hitaji la kuthibitisha vipimo; na b) umuhimu wa vipimo mahususi vya kikoa.

## 1 Utangulizi

Kuzalisha maandishi kulingana na data iliyopangwa ni tatizo la kawaida la uzalishaji wa lugha asilia (NLG) ambalo bado linaleta changamoto kubwa kwa modeli za sasa. Licha ya ongezeko la hivi karibuni la kazi zinazolenga kuunda rasilimali za lugha nyingi na kati ya lugha kwa ajili ya NLP (Nekoto et al., 2020; Ponti et al., 2020; Ruder et al., 2021), seti za data za data-kwa-maandishi zinakomea zaidi kwa Kiingereza na idadi ndogo ya lugha nyingine. Uzalishaji wa data-kwa-maandishi unatoa fursa muhimu katika mazingira ya lugha nyingi, k.m., upanuzi wa vyanzo vya maarifa vinavyotumika sana, kama vile Wikipedia kwa lugha zisizowakilishwa vya kutosha (Lebret et al., 2016). Kazi za data-kwa-maandishi pia ni uwanja mzuri wa majaribio wa kutathmini uwezo wa hoja wa modeli (Suadaa et al., 2021).

p01-01.png

Kielelezo 1: Mfano kutoka TATA, unaoonyesha changamoto nyingi za hoja unazotoa.

Hata hivyo, kuunda seti za data zenye changamoto na ubora wa juu kwa ajili ya NLG ni vigumu. Seti za data mara nyingi hukumbwa na matokeo ambayo hayawezi kuhusishwa na pembejeo au si ya kawaida, na kazi zilizo rahisi kupita kiasi hushindwa kutambua mapungufu ya modeli (Parikh et al., 2020; Thomson et al., 2020; Yuan et al., 2021). Ili kutoa seti ya data ya ubora wa juu kwa ajili ya uzalishaji wa data-kwa-maandishi ya lugha nyingi, tunawasilisha Table-to-Text katika lugha za Afrika (TATA). TATA ina marejeleo mengi kwa kila mfano, ambayo yanahitaji kuchagua maudhui muhimu, hoja juu ya seli nyingi, na kuyaeleza katika lugha husika (tazama Mchoro 1). Seti ya data ni sambamba na inashughulikia lugha tisa, nane kati ya hizo zinazungumzwa Afrika: Kiarabu, Kiingereza, Kifaransa, Kihausa, Kiigbo, Kireno, Kiswahili, Kiyorùbá, na Kirusi. Tunaunda TATA kwa kunakili na kutafsiri chati na maelezo yake katika ripoti za taarifa za Mpango wa Tafiti za Demografia na Afya (DHS), ambao huchapisha data ya idadi ya watu, afya, na lishe kupitia tafiti zaidi ya 400 katika nchi zaidi ya 90 katika muundo wa PDF.

Katika uchambuzi wa TATA kwa kutumia wafafanuzi wa kitaalamu, tunagundua kuwa zaidi ya 75% ya sentensi zilizokusanywa zinahitaji hoja juu na kulinganisha seli nyingi, jambo ambalo linafanya seti ya data kuwa changamoto kwa modeli za sasa. Hata modeli yetu bora ya msingi inazalisha lugha inayohusishwa chini ya nusu ya muda, yaani, zaidi ya nusu ya matokeo ya modeli si aminifu kwa chanzo. Zaidi ya hayo, tunaonyesha kuwa vipimo maarufu vya kiotomatiki vinafikia uwiano wa chini sana na hukumu za binadamu na hivyo si vya kutegemewa. Ili kupunguza suala hili, tunafunza vipimo vyetu wenyewe kwenye ufafanuzi wa binadamu, ambavyo tunaviita STATA, na tunavitumia kuchunguza sifa za uhamishaji kati ya lugha za modeli zilizofunzwa kwa lugha moja. Mpangilio huu unabainisha Kiswahili kama lugha bora ya uhamishaji ilhali metriki za kijadi zingeonyesha kwa uwongo lugha nyingine.

Kwa ujumla, majaribio yetu yanaangazia kwamba a) metriki zinahitaji kuthibitishwa kila mara katika jinsi zinavyotumiwa; na b) kwamba metriki mahususi za kikoa zinaweza kuwa muhimu. Kwa hivyo, kadiri uwanja wetu unavyozidi kutegemea metriki zilizofunzwa, k.m., modeli za malipo za RLHF (Christiano et al., 2017), ni lazima tuhakikishe kuwa metriki zinafaa kwa kazi iliyochaguliwa.

## 2 Usuli na Kazi Zinazohusiana

Uzalishaji wa Data-kwa-Maandishi Kuzalisha lugha asilia iliyojikita katika data iliyopangwa (ya jedwali) ni tatizo la NLG lenye historia ndefu (Reiter na Dale, 1997). Mpangilio huu una matumizi mengi kuanzia wasaidizi pepe (Arun et al., 2020; Mehri et al., 2022) hadi uzalishaji wa makala ya habari (Washington Post, 2020) au ripoti za hali ya hewa (Sripada et al., 2004). Ili kuchunguza tatizo hili katika mazingira ya kitaaluma, kuna kazi mbili zinazochunguzwa kwa kawaida: (1) kuzalisha maandishi (mafupi) yanayotumia taarifa zote na pekee zilizotolewa katika ingizo; (2) kuzalisha maelezo ya baadhi tu (lakini si yote) ya taarifa katika ingizo. Korasi zinazolenga ya kwanza kwa kawaida huwa na ingizo fupi, kwa mfano sifa za ufunguo-thamani zinazoelezea mkahawa (Novikova et al., 2017) au utatu wa kiima-kitenzi-kikamilishi (Gardent et al., 2017a,b). Seti za data katika kategoria ya pili zinajumuisha zile zenye lengo la kuzalisha maandishi ya Wikipedia (Lebret et al., 2016; Parikh et al., 2020) na ufafanuzi wa michezo (Wiseman et al., 2017; Thomson et al., 2020; Puduppully na Lapata, 2021).

TATA inahusika na kuzalisha maandishi kulingana na taarifa katika chati, ikifuata mpangilio wa kazi wa pili. Kazi hii ina historia ndefu, ikianza na kazi ya Fasciano na Lapalme (1996), Mittal et al. (1998) na Demir et al. (2012), miongoni mwa wengine, waliojenga mifumo ya moduli ya kuandika maelezo ya chati. Lakini kuna idadi ndogo tu ya seti za data hasa za Kiingereza za kutathmini modeli za sasa. Hizi zinajumuisha Chart-to-Text (Obeid na Hoque, 2020; Kantharaj et al., 2022) inayojumuisha chati kutoka Statista zilizounganishwa na muhtasari uliotolewa na umati na SciCap (Hsu et al., 2021), ambayo ina michoro na maelezo yaliyotolewa kiotomatiki kutoka kwa makala za kisayansi.

Kushughulikia Datataka Wakati kuunda seti za data zenye changamoto zaidi ni muhimu ili kuendana na maendeleo ya uundaji modeli, mchakato wao wa uundaji unaweza kuingiza datataka. Datataka katika seti za data rahisi mara nyingi zinaweza kutambuliwa na kuchujwa kupitia vielezi vya kawaida (Reed et al., 2018), kama ilivyofanywa na Dušek et al. (2019) kwa seti ya data ya E2E (Novikova et al., 2017). Hata hivyo, nafasi kubwa ya matokeo katika seti za data changamano inahitaji mbinu changamano zaidi na watafiti hivyo wamebuni mikakati ya kuhakikisha kuwa marejeleo yana ubora wa kutosha. Kwa mfano, ToTTo (Parikh et al., 2020) ilitumia mpango wa ufafanuzi ambapo wafafanuzi waliulizwa kuondoa taarifa zisizoweza kuhusishwa na chanzo kutoka kwa maandishi yaliyokusanywa mtandaoni. SynthBio (Yuan et al., 2021) ilifuata mkakati sawa lakini ilianza na maandishi yaliyozalishwa na modeli kubwa ya lugha (Thoppilan et al., 2022). Upungufu wa kuhusisha wafanyakazi wa umati katika hatua za uzalishaji wa lugha ni kwamba matokeo yanaweza kuwa na misemo isiyo ya asili ikilinganishwa na maelezo yanayotokea kiasili; tafiti kuhusu tafsiri-mseto katika tafsiri ya mashine (Tirkkonen-Condit, 2002; Bizzoni et al., 2020) zinaangazia athari hasi zinazowezekana kwenye modeli ya mwisho na tathmini yake (Graham et al., 2020). Mbinu yetu inalenga kupunguza masuala haya kwa kunakili maelezo yanayotokea kiasili.

Uzalishaji wa Lugha Nyingi Kwa sasa, kuna seti chache tu za data za data-kwa-maandishi zinazoshughulikia lugha zaidi ya Kiingereza (Gardent et al., 2017b; Kanerva et al., 2019; Dušek na Jurčíček, 2019). Hakuna hata moja kati ya seti hizi za data inayotoa data sambamba katika lugha mbili au zaidi. Kinyume chake, TATA inasaidia lugha nane sambamba kamili ikilenga lugha za Afrika, na Kirusi kama lugha ya ziada ya zero-shot. Kila mchoro-taarifa wa chanzo unashughulikia angalau lugha mbili kati ya hizi; tunatoa data kwa lugha zilizobaki kwa kutumia tafsiri za kitaalamu, na hivyo kusababisha korasi sambamba kamili huku tukipunguza mapungufu ya kutegemea tu maandishi yaliyotafsiriwa.

Seti za data zilizopo katika lugha za Afrika zinalenga hasa matumizi ya kawaida ya NLP kama vile tafsiri ya mashine (Nekoto et al., 2020) na ufupishaji (Varab na Schluter, 2021). miongoni mwa mengine. TATA huwezesha uzalishaji wa data-kwa-maandishi kama kazi mpya kwa lugha hizi na—kutokana na asili yake sambamba—pia inasaidia uundaji wa modeli za MT zinazojumlisha kwa vikoa vipya na mipangilio ya modi nyingi (Adelani et al., 2022). Aidha, kutokana na mkazo kwenye tafiti katika nchi za Afrika, mada na huluki katika TATA zinalenga Afrika kwa dhahiri. Hii ni kinyume na seti nyingine za data za lugha za Afrika ambapo huluki zenye mwelekeo wa Kimagharibi zinawakilishwa kupita kiasi (Faisal et al., 2022).

## 3 TATA

## 3.1 Mahitaji na Muhtasari

Lengo letu lilikuwa kuunda seti ya data yenye changamoto ya data-kwa-maandishi kulingana na data inayotokea kiasili i) ambayo haijajumuishwa katika seti za data za mafunzo ya awali na ii) ambayo ina (ikiwezekana nyingi) marejeleo ambayo yanaweza kuhusishwa na ingizo.

Ili kutimiza mahitaji haya, TATA inaunganisha malengo mawili ya mawasiliano ya uzalishaji wa data-kwa-maandishi: i) Ina ingizo za urefu wa wastani zenye nafasi kubwa ya matokeo, ambayo inaruhusu kuchunguza uteuzi wa maudhui; na ii) inazuia uzalishaji kwa sentensi moja kwa wakati mmoja. Data hiyo imeundwa kupitia unukuzi wa michoro ya taarifa na maelezo yake yanayopatikana katika faili za PDF, jambo linalohakikisha marejeleo ya ubora wa juu huku likiepuka masuala ya mwingiliano wa data zoezi. Kwa kuwa kila mfano unaweza kuelezewa kwa sentensi nyingi, tunachagua mifano yenye sentensi nyingi zaidi kama mifano ya majaribio, tukidhani kwamba inashughulikia sehemu kubwa ya nafasi ya matokeo yanayowezekana.

p03-patch01.png

Kielelezo 2: Mfano wa mchakato kutoka mchoro wa taarifa hadi ingizo lililowekwa mstari. Kila thamani ya jedwali imesimbwa kuwa utatu wa (Safu, Mstari, Thamani). Lengo la modeli ni kuzalisha maandishi yanayofanana na marejeleo hapa chini.

## 3.2 Ukusanyaji wa Data

Tunatoa majedwali kutoka kwenye chati katika ripoti 71 za PDF zilizochapishwa kati ya 1990 na 2021 na Demographic and Health Surveys Program, mpango unaofadhiliwa na USAID wa kukusanya na kusambaza data za kitaifa za uwakilishi kuhusu uzazi, upangaji uzazi, afya ya mama na mtoto, jinsia, na lishe. Ripoti na michoro ya taarifa iliyojumuishwa huchapishwa kwa Kiingereza na kwa kawaida lugha ya pili (Kireno, Kifaransa, Kiarabu, Yorùbá, Igbo, Hausa, na Swahili). Nyaraka 22 kati ya zilizochaguliwa zilipatikana kwa Kiingereza pekee, huku 49 zikiwa za lugha mbili, na idadi ya chati kwa kila nyaraka ilianzia mbili hadi 97. Timu ya wafafanuzi waliolipwa ilinakili michoro ya taarifa kuwa majedwali, pamoja na kutoa sentensi zinazorejelea kila chati katika maandishi yanayozunguka. Kutokana na mchakato huu, data katika TATA karibu haijawahi kuonwa na modeli zilizofunzwa awali, kama inavyothibitishwa katika Sehemu ya 4.

p04-01.png

Jedwali 1: Muhtasari wa data zoezi ya TATA, ikijumuisha idadi ya mifano iliyonakiliwa/iliyotafsiriwa, urefu wa ingizo/matokeo kulingana na kigawanyaji cha mT5 (kwa kipindi cha kujiamini cha 95%), na kipimo cha Jedwali F1 (§4.3). Kwa kuwa kila lugha ina majedwali yale yale, tunaweza kuona kwamba kigawanyaji kinapendelea Kiingereza kwa kuwa kina urefu mfupi zaidi wa ingizo, huku kikiwa na upatani mdogo zaidi na Kiarabu na Yorùbá.

Wakati wa ufafanuzi, tulikusanya pia metadata zifuatazo: kitambulisho cha jedwali (mpangilio wa kuonekana katika ripoti), nambari ya ukurasa (katika PDF), kichwa cha jedwali, kizio cha kipimo, na aina ya chati (chati ya pau wima, chati ya pau mlalo, chati ya ramani, chati ya duara, jedwali, chati ya mstari, nyingine). Kila mfano pia unajumuisha picha ya skrini ya mchoro-taarifa asilia. Majedwali yaliyotolewa kisha yalitafsiriwa kutoka Kiingereza na watafsiri wa kitaalamu hadi lugha zote nane, huku muundo wa jedwali ukidumishwa. Kila mfano unajumuisha alama inayoonyesha kama ulinakiliwa au kutafsiriwa. Seti ya data ya mwisho inajumuisha majedwali 8,479 katika lugha zote.

Ili kuongeza kiwango cha data inayoweza kutumika, hatukuchuja mifano isiyo na sentensi zinazohusiana, na pia tulijumuisha mifano ambayo unukuzi haujumuishi thamani zozote katika jedwali (kwa mfano, kutoka chati za pau zisizo na lebo za thamani). Mifano hii ilipewa seti ya mafunzo na tunachunguza katika Sehemu ya 4 jinsi ya kuitumia wakati wa mafunzo. Kielelezo 2 kinatoa mfano wa data.

## 3.3 Migawanyiko ya Data

Jedwali lilelile katika lugha zote huwa katika mgawanyiko uleule ili kuzuia uvujaji wa mafunzo-majaribio. Mbali na kuchuja mifano isiyo na thamani za jedwali zilizonakiliwa, tunahakikisha kwamba kila mfano wa mgawanyiko wa maendeleo na majaribio una angalau marejeleo 3. Kutoka kwa mifano iliyotimiza vigezo hivi, tulichukua sampuli ya majedwali 100 kwa ajili ya maendeleo na majaribio kwa jumla ya mifano 800 kila moja. Mchakato wa mapitio ya kibinadamu uliondoa majedwali machache katika kila seti, na kusababisha seti ya mafunzo ya majedwali 6,962, seti ya maendeleo ya majedwali 752, na seti ya majaribio ya majedwali 763.

Kirusi cha Zero-Shot Tuliendelea kunakili nyaraka za lugha mbili za Kiingereza/Kirusi (majedwali 210) kwa kufuata utaratibu uleule ulioelezwa hapo juu. Badala ya kutafsiri, tunachukulia Kirusi kama lugha ya zero-shot yenye seti tofauti ya majaribio, tukichagua majedwali 100 yenye angalau rejeleo moja.

## 3.4 Kuweka katika Mstari

Ili kutumia modeli za neva za maandishi-kwa-maandishi kwenye kazi za data-kwa-maandishi, data ya pembejeo inahitaji kuwakilishwa kama mfuatano wa herufi. Nan et al. (2021) walionyesha katika seti yao ya data ya DART kwamba mfuatano wa uwakilishaji wa utatu (jina la safu, jina la safu mlalo, thamani) kwa kila seli ni bora katika kuwakilisha data ya jedwali. Hata hivyo, majedwali katika TATA yana vichwa vya safu na safu mlalo kati ya sifuri na viwili huku DART ikichukulia majedwali yenye muundo sawa na yenye kichwa kimoja haswa. Kwa hivyo, tunaongeza mkakati uliochukuliwa na ToTTo (Parikh et al., 2020) na kuunganisha vichwa vyote vinavyohusika ndani ya ingizo la utatu, tukianzisha miundo maalum kwa mifano isiyo na mojawapo ya vichwa hivi. Sawa na ToTTo, tunaongeza uwakilishaji wa jedwali kwenye kichwa na kizio cha kipimo ili kufikia uwakilishaji wa mwisho, mfano ambao tunaonyesha katika Kielelezo 2.

Ili kutambua vichwa katika miundo tofauti ya jedwali, tunategemea mbinu ya kiheuristic inayoongozwa na maagizo yetu ya unukuzi: tunachukulia kwamba safu mlalo za kwanza n katika safu ya kushoto kabisa ni tupu ikiwa safu mlalo za kwanza n ni vichwa vya safu (yaani, moja katika Kielelezo 2). Tunatumia mchakato huo huo kutambua vichwa vya safu mlalo. Ikiwa kona ya juu kushoto si tupu, tunachukulia kwamba jedwali lina kichwa kimoja cha safu mlalo lakini hakina kichwa cha safu; hii hutokea mara kwa mara wakati kizio cha kipimo tayari kinatoa taarifa za kutosha. Data yetu iliyotolewa inajumuisha uwakilishi usiorekebishwa na ule uliowekwa katika mstari mmoja, ambao tunautumia katika majaribio yetu yote.

## 3.5 Uchambuzi wa Seti ya Data

Jedwali la 1 linatoa uchambuzi wa mgawanyo wa mafunzo wa data yetu. Data katika kila lugha inajumuisha unukuzi wa chati za pau wima 435, chati za ramani 173, chati za pau mlalo 137, chati za mstari 97, chati za pai 48, majedwali 5, na chati 9 zilizowekwa alama kama "nyingine". Kwa wastani, jedwali lina seli 11±16 (bila kuhesabu vichwa vya safu na safu mlalo), kwa kiwango cha chini cha moja na kiwango cha juu cha seli 378. Kutokana na usaidizi tofauti wa kigawanyaji vipande katika lugha, urefu wa uwekaji mstari wa pembejeo na hata urefu wa matokeo una tofauti kubwa sana. Ili kuhakikisha kwamba malengo katika seti ya data hayaonekani, tulipima sehemu ya sentensi za rejeleo za TATA zinazoingiliana na mC4 (Xue et al., 2021) katika kiwango cha gramu-15 kama 1.5/1.7% (dev/test). Hii inathibitisha kwamba mbinu yetu ya ukusanyaji wa data ilizalisha data mpya ya tathmini ambayo haiwezekani kuwa imekaririwa na modeli kubwa za lugha (Carlini et al., 2022).

## 4 Majaribio

## 4.1 Mpangilio

Tunachunguza modeli zilizofunzwa kwenye TATA katika mipangilio mitatu: ya lugha moja, kati ya lugha na ya lugha nyingi. Tunafunza modeli za lugha moja kwenye kikundi kidogo cha data kwa kila lugha (modeli 8) na kutathmini kila modeli kwenye seti ya majaribio ya lugha hiyo hiyo. Mpangilio wa kati ya lugha unatumia modeli hizi na kuzitathmini pia kwenye lugha nyingine zote. Mpangilio wa lugha nyingi unafunza modeli moja kwenye data zoezi zote. Ikiwa mfano wa mafunzo una marejeleo mengi, tunachukulia kila rejeleo kama mfano tofauti wa mafunzo. Katika mpangilio wa lugha nyingi, tunalinganisha mikakati tofauti ya kushughulikia data zisizo kamili:

Marejeleo Yanayokosekana Ili kushughulikia mifano yenye marejeleo yanayokosekana, yaani, mifano ambayo hakuna maelezo ya maandishi yaliyopatikana ili kunakili, tunalinganisha mikakati miwili. Kwanza, hatufunzi kabisa kwenye mifano hii (SKIP NO REFERENCES). Pili, tunatumia mbinu ya kuweka tagi iliyopendekezwa na Filippova (2020) ambapo tunaongeza "0" kwenye ingizo kwa mifano isiyo na rejeleo na kujifunza kutabiri mfuatano tupu. Kwa mifano yenye rejeleo, tunaongeza "1". Kisha tunaongeza "1" kwa ingizo zote za dev na test (TAGGED).

Thamani Zinazokosekana za Jedwali Kwa kuwa ingizo kutoka kwa majedwali yenye thamani zinazokosekana lazima ziwe na matokeo yasiyoweza kuhusishwa, tunachunguza mikakati miwili ya kupunguza. Ili kubaki sambamba na matokeo kutoka kwa jaribio lililo hapo juu, tunaweka kesi zote mbili kwenye usanidi wa TAGGED. Kwanza, tunachuja mifano yote ambapo majedwali hayana thamani (SKIP NO VALUES). Pia tunachukua mbinu kali zaidi na kuchuja marejeleo ambayo maudhui yake hayana mwingiliano na maudhui ya jedwali kulingana na kipimo chetu cha Table F1 (tazama Sehemu ya 4.3), kinachojulikana kama SKIP NO OVERLAP.

## 4.2 Modeli

Tunatathmini modeli zifuatazo za lugha nyingi.

Multilingual T5 (mT5; Xue et al., 2021) ni modeli ya kisimbaji-dekoda ya maandishi-kwa-maandishi ya lugha nyingi iliyofunzwa kwenye data ya Common Crawl katika lugha 101. Ili kutathmini athari ya ukubwa wa modeli, tunaitathmini katika usanidi wake wote mdogo (mT5<sub>small</sub>; vigezo 300M) na XXL (mT5<sub>XXL</sub>; vigezo 13B).

SSA-mT5 Kwa vile lugha za Afrika hazijawakilishwa vya kutosha katika data ya mafunzo ya awali ya mT5, tunatathmini pia modeli iliyopata mafunzo ya awali kwenye data zaidi katika lugha za Afrika Kusini mwa Jangwa la Sahara (SSA). Modeli hiyo ilifunzwa kwa kutumia hyper-parameters sawa na mT5, kwa kutumia mC4 (Xue et al., 2021) na data ya ziada iliyochimbwa kiotomatiki katika takriban lugha 250 za SSA (Caswell et al., 2020). Tunatumia tu usanidi mdogo (mT5<sub>SSA</sub>; vigezo 300M) kwa modeli hii.

## 4.3 Tathmini

Tathmini ya Kibinadamu Metriki za kiotomatiki hazijajaribiwa kwa lugha zetu nyingi na mazingira ya TATA, na matokeo bado yanaweza kuwa sahihi bila kufanana na marejeleo (Gehrmann et al., 2022). Tathmini yetu kuu kwa hivyo ni kwa kuwa na wafafanuzi binadamu wataalamu kuhukumu matokeo ya modeli katika mpangilio wa tathmini ya moja kwa moja ambapo wanaweza kufikia jedwali la pembejeo. Tunatathmini rejeleo moja (lililochaguliwa kwa nasibu) na matokeo matatu ya modeli kwa kila mfano wa maendeleo na wa majaribio. Matokeo ya modeli yanatoka kwa modeli zilizofunzwa kwa lugha nyingi. Tunaripoti matokeo kwenye seti ya majaribio, huku tukitumia ufafanuzi wa seti ya maendeleo kuunda kipimo cha kiotomatiki. Wafafanuzi wote wa tathmini wanazungumza kwa ufasaha lugha husika na walielekezwa kwa Kiingereza.

Ili kuongeza ufunikaji wa ufafanuzi, matokeo yalitathminiwa kwa njia moja tu na kwa hivyo hatuwezi kutoa nambari za upatanifu kati ya wafafanuzi. Hata hivyo, maagizo yote yaliboreshwa kupitia raundi nyingi za majaribio na utatuzi pamoja na wafafanuzi ili kuhakikisha ubora wa juu. Zaidi ya hayo, katika ulinganisho na ukadiriaji wa ndani wa dhahabu ulioundwa na waandishi wa seti ya data, wafafanuzi wanafikia Alama-F1 ya 0.9 na 0.91 kwa marejeleo na matokeo ya modeli, hivyo kufuatilia kwa karibu ukadiriaji "sahihi".

Kila sentensi inafafanuliwa kwa mfululizo wa hadi maswali manne ambayo yanatekeleza toleo mahususi la kazi la Attribution to Identifiable Sources (AIS; Rashkin et al., 2021) na kuuliza kuhusu uelewekaji, uhusishaji, hoja inayohitajika, na ufunikaji wa seli (tazama Kiambatisho D kwa maelezo).

Tathmini ya Kiotomatiki Tunachunguza vipimo vingi vya kiotomatiki na kutumia ufafanuzi wa binadamu kutathmini kama ni viashiria vinavyoaminika vya ubora wa modeli ili kutoa pendekezo la mwisho ni kipimo kipi cha kutumia. (1) Kulingana na Marejeleo: Tunalinganisha toleo la alama za {P,R,F} za ROUGE-{1,2,L} (Lin, 2004) kama kipimo kinachotegemea n-gramu, CHRF (Popović, 2015) chenye mpangilio wa juu wa n-gramu wa 6 na β = 2 kama kipimo kinachotegemea herufi, na BLEURT-20 (Sellam et al., 2020; Pu et al., 2021) kama kipimo kilichojifunza. Tunahesabu alama kati ya mgombea na kila marejeleo na kuchukua alama ya juu kwa kila jedwali. (2) Bila Rejeleo (Ukadiriaji wa Ubora): Tunafafanua TABLE F1, ambayo inalinganisha mtahiniwa na jedwali la pembejeo. Tunaunda seti ya vipashio msingi vilivyomo katika muungano wa seli zote kwenye jedwali, ikijumuisha vichwa (R), na seti ya vipashio msingi katika matokeo ya mtahiniwa (C). Kutoka hapo, tunaweza kuhesabu ushabaha wa kiwango cha kipashio msingi (R ∩ C/C), kumbuko tambuzi (R ∩ C/R), na alama ya F1. Hii inaweza kuonekana kama kibadala rahisi sana, lakini kisichotegemea lugha, cha mfumo wa ulinganishaji wa taarifa wa Kiingereza wa Wiseman et al. (2017). (3) Kulingana na Chanzo na Rejeleo: Tunatumia PARENT (Dhingra et al., 2019), ambayo inazingatia marejeleo na jedwali la pembejeo. Kwa kuwa inachukulia kiwango kimoja tu cha daraja kwa vichwa vya safu na safu mlalo, tunaunganisha vichwa vyote vinavyopatikana, na kukusanya PARENT-R/P/F.

Kwa vipimo vyote vinavyohitaji ugawaji wa vipashio (ROUGE, TABLE F1, PARENT), tunagawanya vipashio vya marejeleo, matokeo ya modeli, na yaliyomo kwenye jedwali kwa kutumia kigawanyaji vipashio na msamiati wa mT5.

p06-01.png

Jedwali la 2: Matokeo kutoka kwa tathmini ya kibinadamu yaliyojumlishwa kwa lugha zote. Kushoto ni usambazaji wa visivyoeleweka (nU; nyekundu), vinavyoeleweka (U; kijivu), na vinavyoeleweka na kuhusishwa (U+A; kijani). Kulia, tunaonyesha sehemu ya mifano iliyowekwa alama kama inayoonyesha hoja ikilinganishwa na mifano yote na kama sehemu ya mifano ya U+A. Safu ya kulia kabisa inaonyesha ni seli ngapi zilifanyiwa hoja (pamoja na mkengeuko wa kawaida). Marejeleo na modeli ya XXL zote zinafikia viwango vya juu vya U+A vya 0.53 na 0.44 mtawalia. Kumbuka kuwa ni rejeleo moja tu lililotathminiwa kwa kila mfano. Kwa kushangaza, kiwango cha hoja kinafanana sana katika modeli zote ikiwa tutazingatia matokeo mazuri pekee.

STATA Kama vipimo vya ziada, tunaboresha mT5<sub>XXL</sub> kwenye tathmini za kibinadamu za matokeo ya modeli na marejeleo katika seti ya maendeleo. Ili kufanya hivyo, tunaunda data zoezi za kipimo kwa kuchukulia mifano yote inayoeleweka + inayohusishwa kama chanya na zingine zote kama mifano hasi. Tunabadilisha mT5 kuwa kipimo cha urejeshaji kwa kutumia hasara ya RMSE kati ya logiti za kipashio msingi maalum cha uainishaji na lebo ambayo ni ama 0 au 1. Wakati wa makisio, tunasimbua kwa nguvu kipashio msingi cha uainishaji na kutoa uwezekano wake.

Tunataja kipimo hiki Tathmini ya Kitakwimu ya Ubadilishaji wa Jedwali-hadi-Maandishi katika lugha za Afrika, au STATA. Tunafunza vibadala vitatu vya STATA vinavyofuata mipangilio ya vipimo vya kiotomatiki vilivyoletwa hapo awali: kama modeli ya ukadiriaji wa ubora inayotabiri alama kulingana na ingizo la jedwali na matokeo ya modeli bila marejeleo (QE), pamoja na marejeleo (QE-Ref), na kama kipimo cha jadi kinachotegemea marejeleo (Ref).

## 5 Matokeo

## 5.1 Tathmini ya Kibinadamu

Matokeo ya tathmini ya kibinadamu katika Jedwali 2 yanaonyesha kuwa ni 44% tu ya sampuli zilizofafanuliwa kutoka mT5<sub>XXL</sub> zilizokadiriwa kuwa zinaeleweka na zinahusishwa na ingizo. Hii inamaanisha kuwa TATA bado inaleta changamoto kubwa kwa modeli, hasa modeli ndogo, kwani hata modeli bora zaidi inashindwa 56% ya wakati na modeli ndogo zaidi mara nyingi hazieleweki. Uchunguzi huu ni thabiti katika lugha zote (angalia Kiambatisho E).

p07-01.png

Jedwali 3: Uhusiano wa Pearson kati ya vipimo na ukadiriaji wa kibinadamu wa U+A.

Marejeleo yetu yaliyofafanuliwa yanafanya vizuri zaidi katika kategoria hizi za ubora, mara nyingi yakishindwa jaribio la uhusishaji wakati sentensi zilizonakiliwa zinajumuisha misemo ya kurejelea isiyo wazi au maelezo ya ziada ambayo hayapatikani katika infografia (angalia marejeleo 2 na 3 katika Kielelezo 2). Hata hivyo, kwa kuwa ni moja tu kati ya marejeleo 3+ iliyofafanuliwa, uwezekano wa mfano kuwa na angalau rejeleo moja la ubora wa juu ni mkubwa. Kwa kuvutia, kati ya mifano iliyokadiriwa kuwa inayohusishwa, zaidi ya 75% ya sentensi kutoka modeli zote zinahitaji hoja juu ya seli nyingi, na idadi ya seli ambazo sentensi inaelezea inafuata kwa karibu idadi kutoka kwa marejeleo.

Tulifanya pia uchambuzi wa kimaudhui wa sampuli 50 za Kiingereza ili kubaini kama sentensi inahitaji kuangalia kichwa au kipimo cha jedwali. Ingawa 1/3 ya marejeleo yanafuata au kutumia maneno katika kichwa, na 43% ya kizio cha kipimo, kwa mT5<sub>XXL</sub>, namba ni 54% na 25%—hivyo inakaa karibu na kichwa huku ikitegemea kidogo kizio cha kipimo.

## 5.2 Vipimo Vilivyopo Havitoshelezi

Kufuatia dhana yetu ya awali kwamba vipimo vilivyopo havijajaribiwa na huenda visifae kwa TATA, tunafanya uchambuzi wa uwiano kati ya ukadiriaji wa tathmini ya kibinadamu na alama za vipimo. Jedwali la 3 linaonyesha matokeo ya kulinganisha na matokeo makuu yanayotarajiwa: kama sentensi inaeleweka na inahusishwa. Vipimo vilivyopo hufanya vibaya sana katika kazi hii, vikiwa na uwiano wa juu wa 0.16 kwa chrF. Hii inathibitisha kwamba kulinganisha na seti ya marejeleo kunashindwa kutambua matokeo yasiyoeleweka na yasiyohusishwa, lakini hata kipimo cha TABLE F1, ambacho hakitegemei marejeleo, hakitoshelezi.

Ugunduzi huu unaeleweka kirahisi kwani vipimo hivi havikubuniwa kutathmini usahihi wa hoja. Hata hivyo, zinatumika kutathmini matokeo katika mbinu za hivi karibuni za data-kwa-maandishi (k.m., Mehta et al., 2022; Yin na Wan, 2022; Anders et al., 2022), ingawa wengi wanaonyesha mapungufu ya tathmini hizo za kiotomatiki.

Kufanya uchanganuzi wa uwiano kwa kutumia uelewekaji pekee kama lengo, ambao ni kazi rahisi zaidi kwa kipimo, kunapelekea matokeo yaliyoboreshwa kidogo tu, huku BLEURT-20 ikiwa na uwiano wa 0.22, wakati vipimo vingine vyote viko kwenye au chini ya 0.13. Matokeo ya maswali ya hoja na hesabu za seli ni duni vilevile, yakiwa na uwiano wa juu wa 0.09 na 0.18 mtawalia.

Kipimo mahususi cha dataseti STATA kinafanya vizuri zaidi. Vilevile, kulinganisha matokeo na marejeleo hakuchangii uwiano ulioboreshwa na Ukadiriaji wa Ubora ndio mpangilio bora, ukifikia uwiano wa 0.66, ambao katika kesi hii ni sawa na AUC ya 0.91. Uwiano huu unalingana na upatanifu kati ya wakadiriaji na ufafanuzi wetu wa ndani wa dhahabu. Majaribio yetu yalionyesha zaidi kwamba ilikuwa muhimu kuanza na modeli kubwa iliyofunzwa awali: Mafunzo katika mpangilio wa QE yakianzia kwenye mT5<sub>base</sub> yalifikia tu uwiano wa 0.21, yakizidi kidogo tu vipimo vilivyopo.

Kutokana na matokeo haya, tunaripoti hasa matokeo ya STATA katika sehemu inayofuata (tazama Kiambatisho G kwa matokeo ya vipimo vingine). Tunaripoti chrF kama kipimo kilichopo chenye utendaji bora zaidi, lakini tunasihi tahadhari katika kufasiri namba zake.

## 5.3 Tathmini ya Kiotomatiki

Tunaonyesha matokeo ya tathmini ya kiotomatiki katika Jedwali la 4. Sawa na matokeo kutoka tathmini ya kibinadamu, modeli iliyofunzwa awali kwa data ya ziada katika lugha za Afrika inafanya vizuri kidogo kuliko modeli ya kawaida ya mT5<sub>small</sub>, lakini zote mbili hazifikii karibu na utendaji wa mT5<sub>XXL</sub>, ikionyesha athari ya ukubwa hata kwa lugha zisizowakilishwa vya kutosha. Vivyo hivyo, modeli zote zilizofunzwa kwa lugha nyingi zinafanya vizuri zaidi kuliko mafunzo ya lugha moja. Mipangilio ya lugha nyingi inafanya sawa kwa kila mmoja, huku SKIP NO REFERENCES na SKIP NO OVERLAP zikiongoza kwa alama za juu zaidi. Ingawa chrF inapanga modeli za XXL juu ya zingine kwa usahihi, lakini kwa tofauti ndogo sana, na inashindwa kutofautisha kati ya mipangilio ya mafunzo ya lugha moja na ya lugha nyingi.

p08-01.png

Jedwali la 4: Matokeo ya Tathmini. MONOLINGUAL inawakilisha alama ya wastani ya utendaji wa ndani ya lugha wa modeli za lugha moja zilizofunzwa kando. Zingine zote ni modeli zilizofunzwa kwa lugha nyingi na tunachukua wastani wa alama zao kwa kila lugha. SKIP NO REFERENCES inaacha mifano ya mafunzo isiyo na marejeleo wakati TAGGED inatumia kiashiria cha jozi katika ingizo kama matokeo ni tupu. Vibadala viwili vya mwisho vinajenga juu ya TAGGED ili kuchuja zaidi mifano ya mafunzo ambapo thamani za jedwali hazipo au ambapo marejeleo hayana mwingiliano na thamani yoyote katika jedwali. Kwa kila safu tunaweka herufi nzito matokeo ya juu zaidi (ikiwa ni pamoja na yale ambayo si tofauti kwa kiasi kikubwa kutoka kwao). Kulingana na STATA, faida kubwa zaidi zinatoka kwa kuongeza ukubwa wa modeli na zote mbili SKIP NO REFERENCES na SKIP NO OVERLAP zinafanya vizuri zaidi kuliko mbinu nyingine.

Kati ya lugha Tunaonyesha na kujadili utendaji wa modeli za lugha moja na kati ya lugha kwa kutumia STATA QE katika Kiambatisho F. Uchunguzi wetu mkuu ni: i) Kiingereza kiko mbali na kuwa lugha chanzo bora; ii) Kiswahili ndiyo lugha chanzo bora, pengine kutokana na uhusiano wake imara wa kiisimu na lugha nyingine katika data yetu; na iii) modeli zinafanya kazi kwa usawa kwa lugha za toni kama Kihausa na Kiyorùbá, jambo ambalo linaweza kutokana na data ya ripoti za serikali kutumia tahajia ya Kirumi kwa Kihausa, ambayo huacha taarifa za toni na urefu wa irabu (Schuh na Yalwa, 1993) na hivyo inaweza kuwezesha uhamishaji kati ya lugha. Kinyume chake, kama tungetegemea matokeo ya kati ya lugha kwa kutumia vipimo sanifu katika Kiambatisho G na H (kwa Kirusi cha zero-shot), tungeongozwa kufikia hitimisho tofauti kabisa. Kwa mfano, vipimo sanifu vinashindwa kutambua matokeo dhaifu ya modeli ndogo na kimakosa vinawasilisha Kihausa na Kiyorùbá kama lugha zenye nguvu zaidi. Tofauti hii inaangazia hitaji la vipimo bora.

Matukio ya Kushindwa Tunaziona tofauti ya ubora kati ya matokeo ya modeli ndogo na modeli kubwa. Modeli ndogo mara nyingi hushindwa kuchanganua jedwali na hutoa matokeo yasiyo na maana kama "However, the majority of women age 30-49 are twice as likely to be fed the first birth." katika muktadha wa umri wa kuzaliwa kwa kwanza. Mbali na kushindwa kabisa, modeli hutoa "wengi" na "uwezekano mara mbili zaidi" katika muktadha huo huo, ikionyesha kwamba haijajifunza uhusiano sahihi unaohitajika kwa hoja. Zaidi ya hayo, mifano mingi isiyo na maana inakabiliwa na marudio na makosa ya kisarufi kama ilivyo katika "However, the majority of women age 30-49 have a typical of births and the lowest percentage of women who have a twice as high as a typical of births."

Kinyume chake, modeli kubwa mara chache hushindwa katika kiwango hicho cha msingi na badala yake wakati mwingine huzalisha vizalia vya seti ya data vinavyojumuisha majumuisho kama "The results show that the earlier start of family formation is very similar to the typical pattern." Suala lingine linalojitokeza katika modeli kubwa ni matokeo ambamo hoja ni sahihi, lakini imeelezwa kwa njia isiyo na ustadi sana, kama ilivyo katika "Women are least likely to own a home alone or jointly with a partner, as compared with 34% of men". Mifano zaidi inaweza kupatikana katika ufafanuzi wetu wa kibinadamu uliotolewa.

## 6 Hitimisho

Katika makala hii, tunatanguliza TATA, seti ya data ya jedwali-kwa-maandishi inayoshughulikia lugha tisa tofauti kwa kuzingatia lugha za Afrika na lugha zinazozungumzwa Afrika. TATA ni seti ya data ya kwanza ya lugha nyingi ya jedwali-kwa-maandishi miongoni mwa seti nyingi za data zilizopo za Kiingereza pekee na pia inalingana kikamilifu, kuwezesha utafiti katika uhamishaji kati ya lugha. Tunafanya majaribio na mikakati tofauti ya mafunzo ya lugha moja na iliyochujwa na iliyoongezwa ya lugha nyingi kwa modeli mbalimbali. Tathmini yetu ya kina ya kiotomatiki na ya kibinadamu inabainisha njia nyingi za maboresho ya baadaye katika suala la uelewekaji, uhusishaji, na uaminifu wa modeli za uzalishaji wa neva na vipimo vyake. Tunaunda kipimo cha STATA kwa kuzingatia data ya ziada iliyokusanywa kwenye seti ya maendeleo na kuonyesha kuwa kina upatanifu bora zaidi na ukadiriaji wa binadamu kuliko vipimo vilivyopo, ambavyo tunavichukulia kuwa si vya kuaminika na ambavyo tunaonyesha vinasababisha matokeo ya kupotosha wakati wa kuchanganua uhamishaji kati ya lugha.

## Mapungufu

Kwanza, ingawa tulinakili majedwali yote yaliyopatikana katika lugha yao, idadi kubwa ya majedwali yalichapishwa kwa Kiingereza kama lugha ya kwanza. Tunatumia watafsiri wa kitaalamu kutafsiri data, jambo linalofanya iwezekane kuwa kuna baadhi ya sifa za lugha ya tafsiri katika data. Aidha, haikuepukika kukusanya sentensi rejelea ambazo zinahusishwa kwa sehemu tu na majedwali ya chanzo, kama inavyoonyeshwa katika Jedwali 2. Kwa kuwa majaribio yetu yanaonyesha kuwa uchujaji wa ziada hauleti utendakazi ulioboreshwa, tunatoa seti ya data jinsi ilivyo na tunawahimiza watafiti wengine kuchunguza mikakati bora zaidi ya kuchuja. Aidha, tunachukulia STATA QE kama kipimo kikuu cha seti ya data, ambacho hakitegemei marejeleo na hivyo kinapaswa kuwa imara zaidi dhidi ya kelele.

Hatimaye tunabainisha kuwa kikoa cha ripoti za afya kinajumuisha mada zinazoweza kuwa nyeti zinazohusiana na uzazi, vurugu, magonjwa, na kifo. Thamani hasi zinazotambulika zinaweza kutumiwa kukuza dhana potofu kuhusu watu kutoka maeneo au nchi husika. Hivyo basi tunaangazia kwamba matumizi yaliyokusudiwa ya kitaaluma ya seti hii ya data ni kuunda na kutathmini modeli zinazoripoti kwa upande wowote maudhui ya majedwali haya lakini si kutumia matokeo kufanya maamuzi ya thamani.

## Maelezo

∗ Kazi iliyofanywa wakati wa kuwa na Google.

1 Tunatoa data zote katika https://github.com/google-research/url-nlp.

2 Lugha zilichaguliwa kulingana na upatikanaji wa data sambamba iliyochapishwa na Mpango wa Tafiti za Idadi ya Watu na Afya (DHS) (https://dhsprogram.com/). Kiarabu, Kihausa, Kiigbo, Kiswahili, na Kiyorùbá huzungumzwa katika nchi ambako DHS hufanya tafiti zake. Tafiti hizi huchapishwa pamoja na lugha ya kikoloni inayozungumzwa katika nchi hizi: Kiingereza, Kifaransa, na Kireno. Kirusi kilichaguliwa kama lugha ya majaribio isiyoonekana.

3 Tunatumia maneno kunakili na unukuzi kama kifupi cha mchakato ambapo picha za chati na michoro (info-graphics) na maelezo yake hubadilishwa kwa mkono na wafafanuzi wa kibinadamu kuwa uwakilishi wa jedwali la spreadsheet.

4 Isipokuwa ni kikundi kidogo cha Kiingereza–Kijerumani cha RotoWire kilichoundwa kwa ajili ya kazi shirikishi (Hayashi et al., 2019).

5 https://dhsprogram.com/

6 Kila mfafanuzi alipitia raundi 2–3 za mafunzo ambapo waandishi walitoa maoni kuhusu usahihi wa majedwali 558 yaliyonakiliwa. Wafafanuzi walitegemea ulinganifu wa hati ili kutoa maudhui kwa lugha wasizozungumza (na walikuwa wakifahamu mfumo husika wa tahajia). Tunatoa maagizo yote ya ufafanuzi pamoja na data.

7 Mifano zaidi imeonyeshwa katika Kiambatisho A.

8 Tulichagua Kirusi kutokana na idadi ya PDF zilizopatikana katika muundo sawa. Tulizingatia pia Kituruki, lakini tulipata majedwali manne tu yanayoweza kutumika.

9 Ingawa kazi za awali (k.m. Wiseman et al., 2017) zilitumia uwakilishi sawa, DART ilikuwa utafiti mkubwa wa kwanza kuhusu jinsi ya kuwakilisha majedwali.

10 Kwa kulinganisha, makadirio ya lugha husika katika treebank za Universal Dependencies 2.10 zinazotumika sana (De Marneffe et al., 2021) na mC4 ni 45% (kwa wastani juu ya Kiarabu, Kiingereza, Kifaransa, Kireno, Kirusi na Yorùbá).

11 Kwa vigezo vya juu, angalia Kiambatisho B.

12 Mbinu hizi pia zinaweza kutumika katika mazingira ya lugha moja, lakini tunaacha majaribio hayo kwa ufupi na kuzingatia mazingira yenye utendaji bora zaidi (ya lugha nyingi).

13 Seti zote mbili zitatolewa kwa umma.

14 Maagizo yanapatikana katika Kiambatisho J.

15 Habari zaidi zipo katika Kiambatisho C.

16 Kwa kuwa PARENT inaripoti alama za jumla juu ya korasi yote ya majaribio, hatuwezi kuhesabu uhusiano wa kiwango cha sehemu, lakini tuligundua utendaji duni sawa wakati tukikikadiria kwenye kiwango cha mfumo.

17 Ufafanuzi halisi tunaotumia ni "Maelezo yasiyoeleweka hayaeleweki kwa sababu ya maneno yaliyoharibika sana."

## Marejeo

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen Muhammad, Guyo Jarso, Oreen Yousuf, Andre Niyongabo Rubungo, Gilles Hacheme, Eric Peter Wairagala, Muhammad Umair Nasir, Benjamin Ajibade, Tunde Ajayi, Yvonne Gitau, Jade Abbott, Mohamed Ahmed, Millicent Ochieng, Anuoluwapo Aremu, Perez Ogayo, Jonathan Mukiibi, Fatoumata Ouoba Kabore, Godson Kalipe, Derguene Mbaye, Allahsera Auguste Tapo, Victoire Memdjokam Koagne, Edwin Munkoh-Buabeng, Valencia Wagner, Idris Abdulmumin, Ayodele Awokoya, Happy Buzaaba, Blessing Sibanda, Andiswa Bukula, and Sam Manthalu. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Kabir Ahuja, Shanu Kumar, Sandipan Dandapat, and Monojit Choudhury. 2022. Multi task learning for zero shot performance prediction of multilingual models. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 5454–5467, Dublin, Ireland. Association for Computational Linguistics.

Jesujoba Alabi, Kwabena Amponsah-Kaakyire, David Adelani, and Cristina España-Bonet. 2020. Massive vs. curated embeddings for low-resourced languages: the case of Yorùbá and Twi. In Proceedings of the 12th Language Resources and Evaluation Conference, pages 2754–2762, Marseille, France. European Language Resources Association.

Tisha Anders, Alexandru Coca, and Bill Byrne. 2022. uFACT: Unfaithful alien-corpora training for semantically consistent data-to-text generation. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2836–2841, Dublin, Ireland. Association for Computational Linguistics.

Ankit Arun, Soumya Batra, Vikas Bhardwaj, Ashwini Challa, Pinar Donmez, Peyman Heidari, Hakan Inan, Shashank Jain, Anuj Kumar, Shawn Mei, Karthik Mohan, and Michael White. 2020. Best practices for data-efficient modeling in NLG:how to train production-ready neural models with less data. In Proceedings of the 28th International Conference on Computational Linguistics: Industry Track, pages 64–77, Online. International Committee on Computational Linguistics.

Yuri Bizzoni, Tom S Juzek, Cristina España-Bonet, Koel Dutta Chowdhury, Josef van Genabith, and Elke Teich. 2020. How human is machine translationese? comparing human and machine translations of text and speech. In Proceedings of the 17th International Conference on Spoken Language Translation, pages 280–290, Online. Association for Computational Linguistics.

Nicholas Carlini, Daphne Ippolito, Matthew Jagielski, Katherine Lee, Florian Tramèr, and Chiyuan Zhang. 2022. Quantifying memorization across neural language models. CoRR, abs/2202.07646.

Isaac Caswell, Theresa Breiner, Daan van Esch, and Ankur Bapna. 2020. Language ID in the wild: Unexpected challenges on the path to a thousand-language web text corpus. In Proceedings of the 28th International Conference on Computational Linguistics, pages 6588–6608, Barcelona, Spain (Online). International Committee on Computational Linguistics.

Paul F Christiano, Jan Leike, Tom Brown, Miljan Martic, Shane Legg, and Dario Amodei. 2017. Deep reinforcement learning from human preferences. Advances in neural information processing systems, 30.

Marie-Catherine De Marneffe, Christopher D Manning, Joakim Nivre, and Daniel Zeman. 2021. Universal dependencies. Computational linguistics, 47(2):255–308.

Seniz Demir, Sandra Carberry, and Kathleen F. McCoy. 2012. Summarizing information graphics textually. Computational Linguistics, 38(3):527–574.

Bhuwan Dhingra, Manaal Faruqui, Ankur Parikh, Ming-Wei Chang, Dipanjan Das, and William Cohen. 2019. Handling divergent reference texts when evaluating table-to-text generation. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4884–4895, Florence, Italy. Association for Computational Linguistics.

Ondřej Dušek, David M. Howcroft, and Verena Rieser. 2019. Semantic noise matters for neural natural language generation. In Proceedings of the 12th International Conference on Natural Language Generation, pages 421–426, Tokyo, Japan. Association for Computational Linguistics.

Ondřej Dušek and Filip Jurčíček. 2019. Neural generation for czech: Data and baselines. arXiv preprint arXiv:1910.05298.

Fahim Faisal, Yinkai Wang, and Antonios Anastasopoulos. 2022. Dataset geography: Mapping language data to language users. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3381–3411, Dublin, Ireland. Association for Computational Linguistics.

Massimo Fasciano and Guy Lapalme. 1996. PostGraphe: A system for the generation of statistical graphics and text. In Eighth International Natural Language Generation Workshop.

Katja Filippova. 2020. Controlled hallucinations: Learning to generate faithfully from noisy data. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 864–870, Online. Association for Computational Linguistics.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. 2017a. Creating training corpora for NLG micro-planners. In Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 179–188, Vancouver, Canada. Association for Computational Linguistics.

Claire Gardent, Anastasia Shimorina, Shashi Narayan, and Laura Perez-Beltrachini. 2017b. The WebNLG challenge: Generating text from RDF data. In Proceedings of the 10th International Conference on Natural Language Generation, pages 124–133, Santiago de Compostela, Spain. Association for Computational Linguistics.

Sebastian Gehrmann, Elizabeth Clark, and Thibault Sellam. 2022. Repairing the cracked foundation: A survey of obstacles in evaluation practices for generated text. CoRR, abs/2202.06935.

Yvette Graham, Barry Haddow, and Philipp Koehn. 2020. Statistical power and translationese in machine translation evaluation. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 72–81, Online. Association for Computational Linguistics.

Hiroaki Hayashi, Yusuke Oda, Alexandra Birch, Ioannis Konstas, Andrew Finch, Minh-Thang Luong, Graham Neubig, and Katsuhito Sudoh. 2019. Findings of the third workshop on neural generation and translation. In Proceedings of the 3rd Workshop on Neural Generation and Translation, pages 1–14, Hong Kong. Association for Computational Linguistics.

Ting-Yao Hsu, C Lee Giles, and Ting-Hao Huang. 2021. SciCap: Generating captions for scientific figures. In Findings of the Association for Computational Linguistics: EMNLP 2021, pages 3258–3264, Punta Cana, Dominican Republic. Association for Computational Linguistics.

Jenna Kanerva, Samuel Rönnqvist, Riina Kekki, Tapio Salakoski, and Filip Ginter. 2019. Template-free data-to-text generation of Finnish sports news. In Proceedings of the 22nd Nordic Conference on Computational Linguistics, pages 242–252, Turku, Finland. Linköping University Electronic Press.

Shankar Kantharaj, Rixie Tiffany Leong, Xiang Lin, Ahmed Masry, Megh Thakkar, Enamul Hoque, and Shafiq Joty. 2022. Chart-to-text: A large-scale benchmark for chart summarization. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4005–4023, Dublin, Ireland. Association for Computational Linguistics.

Rémi Lebret, David Grangier, and Michael Auli. 2016. Neural text generation from structured data with application to the biography domain. In Proceedings of the 2016 Conference on Empirical Methods in Natural Language Processing, pages 1203–1213, Austin, Texas. Association for Computational Linguistics.

Chin-Yew Lin. 2004. ROUGE: A package for automatic evaluation of summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics.

Shikib Mehri, Jinho Choi, Luis Fernando D'Haro, Jan Deriu, Maxine Eskenazi, Milica Gasic, Kallirroi Georgila, Dilek Hakkani-Tur, Zekang Li, Verena Rieser, Samira Shaikh, David Traum, Yi-Ting Yeh, Zhou Yu, Yizhe Zhang, and Chen Zhang. 2022. Report from the nsf future directions workshop on automatic evaluation of dialog: Research directions and challenges.

Sanket Vaibhav Mehta, Jinfeng Rao, Yi Tay, Mihir Kale, Ankur Parikh, and Emma Strubell. 2022. Improving compositional generalization with self-training for data-to-text generation. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 4205–4219, Dublin, Ireland. Association for Computational Linguistics.

Vibhu O. Mittal, Johanna D. Moore, Giuseppe Carenini, and Steven Roth. 1998. Describing complex charts in natural language: A caption generation system. Computational Linguistics, 24(3):431–467.

Linyong Nan, Dragomir Radev, Rui Zhang, Amrit Rau, Abhinand Sivaprasad, Chiachun Hsieh, Xiangru Tang, Aadit Vyas, Neha Verma, Pranav Krishna, Yangxiaokang Liu, Nadia Irwanto, Jessica Pan, Faiaz Rahman, Ahmad Zaidi, Mutethia Mutuma, Yasin Tarabar, Ankit Gupta, Tao Yu, Yi Chern Tan, Xi Victoria Lin, Caiming Xiong, Richard Socher, and Nazneen Fatema Rajani. 2021. DART: Open-domain structured data record to text generation. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 432–447, Online. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Jekaterina Novikova, Ondřej Dušek, and Verena Rieser. 2017. The E2E dataset: New challenges for end-to-end generation. In Proceedings of the 18th Annual SIGdial Meeting on Discourse and Dialogue, pages 201–206, Saarbrücken, Germany. Association for Computational Linguistics.

Jason Obeid and Enamul Hoque. 2020. Chart-to-text: Generating natural language descriptions for charts by adapting the transformer model. In Proceedings of the 13th International Conference on Natural Language Generation, pages 138–147, Dublin, Ireland. Association for Computational Linguistics.

Ankur Parikh, Xuezhi Wang, Sebastian Gehrmann, Manaal Faruqui, Bhuwan Dhingra, Diyi Yang, and Dipanjan Das. 2020. ToTTo: A controlled table-to-text generation dataset. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 1173–1186, Online. Association for Computational Linguistics.

Edoardo Maria Ponti, Goran Glavaš, Olga Majewska, Qianchu Liu, Ivan Vulić, and Anna Korhonen. 2020. XCOPA: A multilingual dataset for causal commonsense reasoning. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP), pages 2362–2376, Online. Association for Computational Linguistics.

Maja Popović. 2015. chrF: character n-gram F-score for automatic MT evaluation. In Proceedings of the Tenth Workshop on Statistical Machine Translation, pages 392–395, Lisbon, Portugal. Association for Computational Linguistics.

Amy Pu, Hyung Won Chung, Ankur Parikh, Sebastian Gehrmann, and Thibault Sellam. 2021. Learning compact metrics for MT. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 751–762, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Ratish Puduppully and Mirella Lapata. 2021. Data-to-text generation with macro planning. Transactions of the Association for Computational Linguistics, 9:510–527.

Hannah Rashkin, Vitaly Nikolaev, Matthew Lamm, Michael Collins, Dipanjan Das, Slav Petrov, Gaurav Singh Tomar, Iulia Turc, and David Reitter. 2021.

Measuring attribution in natural language generation models. CoRR, abs/2112.12870.

Lena Reed, Shereen Oraby, and Marilyn Walker. 2018. Can neural generators for dialogue learn sentence planning and discourse structuring? In Proceedings of the 11th International Conference on Natural Language Generation, pages 284–295, Tilburg University, The Netherlands. Association for Computational Linguistics.

Ehud Reiter and Robert Dale. 1997. Building applied natural language generation systems. Natural Language Engineering, 3(1):57–87.

Sebastian Ruder, Noah Constant, Jan Botha, Aditya Siddhant, Orhan Firat, Jinlan Fu, Pengfei Liu, Junjie Hu, Dan Garrette, Graham Neubig, and Melvin Johnson. 2021. XTREME-R: Towards more challenging and nuanced multilingual evaluation. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10215–10245, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Russell G Schuh and Lawan D Yalwa. 1993. Hausa. Journal of the International Phonetic Association, 23(2):77–82.

Thibault Sellam, Dipanjan Das, and Ankur Parikh. 2020. BLEURT: Learning robust metrics for text generation. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 7881–7892, Online. Association for Computational Linguistics.

Somayajulu G Sripada, Ehud Reiter, Ian Davy, and Kristian Nilssen. 2004. Lessons from deploying nlg technology for marine weather forecast text generation. WEATHER, 5:7.

Lya Hulliyyatus Suadaa, Hidetaka Kamigaito, Kotaro Funakoshi, Manabu Okumura, and Hiroya Takamura. 2021. Towards table-to-text generation with numerical reasoning. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 1451–1465, Online. Association for Computational Linguistics.

Craig Thomson, Ehud Reiter, and Somayajulu Sripada. 2020. SportSett:basketball - a robust and maintainable data-set for natural language generation. In Proceedings of the Workshop on Intelligent Information Processing and Natural Language Generation, pages 32–40, Santiago de Compostela, Spain. Association for Computational Lingustics.

Romal Thoppilan, Daniel De Freitas, Jamie Hall, Noam Shazeer, Apoorv Kulshreshtha, Heng-Tze Cheng, Alicia Jin, Taylor Bos, Leslie Baker, Yu Du, YaGuang Li, Hongrae Lee, Huaixiu Steven Zheng, Amin Ghafouri, Marcelo Menegali, Yanping Huang, Maxim Krikun, Dmitry Lepikhin, James Qin, Dehao Chen, Yuanzhong Xu, Zhifeng Chen, Adam Roberts, Maarten Bosma, Yanqi Zhou, Chung-Ching Chang, Igor Krivokon, Will Rusch, Marc Pickett, Kathleen S. Meier-Hellstern, Meredith Ringel Morris, Tulsee Doshi, Renelito Delos Santos, Toju Duke, Johnny Soraker, Ben Zevenbergen, Vinodkumar Prabhakaran, Mark Diaz, Ben Hutchinson, Kristen Olson, Alejandra Molina, Erin Hoffman-John, Josh Lee, Lora Aroyo, Ravi Rajakumar, Alena Butryna, Matthew Lamm, Viktoriya Kuzmina, Joe Fenton, Aaron Cohen, Rachel Bernstein, Ray Kurzweil, Blaise Aguera-Arcas, Claire Cui, Marian Croak, Ed H. Chi, and Quoc Le. 2022. Lamda: Language models for dialog applications. CoRR, abs/2201.08239.

Sonja Tirkkonen-Condit. 2002. Translationese—a myth or an empirical fact?: A study into the linguistic identifiability of translated language. Target. International Journal of Translation Studies, 14(2):207–220.

Daniel Varab and Natalie Schluter. 2021. MassiveSumm: a very large-scale, very multilingual, news summarisation dataset. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10150–10161, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

The Washington Post. 2020. The washington post to debut ai-powered audio updates for 2020 election results. Washington Post.

Sam Wiseman, Stuart Shieber, and Alexander Rush. 2017. Challenges in data-to-document generation. In Proceedings of the 2017 Conference on Empirical Methods in Natural Language Processing, pages 2253–2263, Copenhagen, Denmark. Association for Computational Linguistics.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Xunjian Yin and Xiaojun Wan. 2022. How do Seq2Seq models perform on end-to-end data-to-text generation? In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 7701–7710, Dublin, Ireland. Association for Computational Linguistics.

Ann Yuan, Daphne Ippolito, Vitaly Nikolaev, Chris Callison-Burch, Andy Coenen, and Sebastian Gehrmann. 2021. Synthbio: A case study in human-ai collaborative curation of text datasets. CoRR, abs/2111.06467.

p13-01.png

Kielelezo 3: Mifano miwili ya picha za taarifa na maelezo yake yanayohusiana. Mistatili yenye rangi inaonyesha mahali ambapo taarifa kutoka kwa maandishi inaweza kupatikana katika kielelezo. (A) Sentensi ya kwanza inalinganisha namba zote isipokuwa jumla na inafanya makisio kwamba namba zinaongezeka. Sentensi ya pili haihitaji hoja yoyote, lakini inahitaji makisio kwamba miezi 6–59 inaweza kutajwa kama "chini ya umri wa miaka 5". (B) Sentensi hii inahitaji kutambua mwelekeo wa jumla na kuhesabu ongezeko la kilele cha idadi ya watu kama tofauti kati ya kiwango cha kuzaliwa na kifo (31.9 − 6.5 = 25.5). Pamoja na thamani, sentensi katika mifano yote miwili zinahitaji kufikia kichwa, kitengo cha kipimo, au lebo za mhimili.

## A Mifano ya ziada

Kielelezo 3 kinatoa mifano miwili ya ziada ya changamoto za hoja katika TATA.

## B Maelezo kuhusu Mafunzo ya Modeli

Tunafunza modeli zote kwa kiwango cha kujifunza kisichobadilika cha 0.001 na kiwango cha kuacha cha 0.1 kwa kazi zote, kwa kufuata mapendekezo ya Xue et al. (2021). Wakati wa mafunzo, tunafuatilia hasara ya uthibitishaji kila baada ya hatua 25 kwa upeo wa hatua 5,000 na kuchagua checkpoint yenye hasara ndogo zaidi. Ingawa modeli ya XXL mara nyingi hutengemaa ndani ya hatua 100-200, modeli ndogo mara nyingi huhitaji hatua 2,000+ ili kutengemaa.

## C Maelezo kuhusu STATA

Tunatumia mT5-XXL (Xue et al., 2021) kama modeli msingi ambayo tunarekebisha kwa hatua 2,500 kwa ukubwa wa kundi wa 32 kwa kutumia kiwango cha kujifunza kisichobadilika cha 1e-4. Pembejeo zinakatwa kufikia urefu wa juu wa 2048. Tunaongeza pembejeo zifuatazo kulingana na aina ya metriki: Ikiwa metriki inatumia pembejeo, tunatumia uwakilishaji uliosawazishwa kwa mstari wa mfano ukifuata tagi [source]. Ikiwa metriki inatumia marejeleo, tunachukua sampuli tatu kati yao kwa uthabiti, na kuziongeza baada ya tagi za [reference]. Matokeo daima hufuata tagi ya [candidate].

## D Maelezo ya Tathmini ya Kibinadamu

Kila sentensi inafafanuliwa kwa mfululizo wa hadi maswali manne. Maswali mawili ya kwanza yanauliza kama wafafanuzi wanakubaliana na kauli za namna mbili, yakitekeleza toleo la "Attribution to Identifiable Sources" (AIS; Rashkin et al., 2021). Ya kwanza inauliza kama sentensi inaeleweka kwa ujumla na mfafanuzi, ikiruhusu makosa madogo ya kisarufi. Ikiwa jibu ni hapana, ufafanuzi wa mfano umekamilika. Vinginevyo, kazi inaendelea kwa swali linalofuata, linalouliza kama taarifa zote katika sentensi zinatokana na jedwali au taarifa zake za meta, yaani, kama kila sehemu ya matokeo ya modeli ina msingi katika ingizo. Kosa moja (k.m., namba au lebo) linamaanisha kuwa sentensi haitokani na chanzo, isipokuwa tu ni mikengeuko midogo ya kuzungusha namba (k.m., "theluthi mbili" badala ya "65%"). Ikiwa jibu la swali la pili ni hapana, kazi inakoma; vinginevyo, tunauliza maswali mawili ya mwisho.

Swali la tatu linauliza kama maandishi yaliyozalishwa yanahitaji hoja au ulinganisho wa seli mbili au zaidi ("X ina Y ya juu zaidi", au "X ina Y zaidi ya Z"), na swali la mwisho linawauliza wafafanuzi kuhesabu idadi ya seli ambazo mtu anapaswa kuzitazama ili kuzalisha taarifa katika sentensi fulani.

p14-01.png

Kielelezo 4: Utendaji wa uhamishaji wa zero-shot kati ya lugha wa modeli tofauti za lugha moja katika jozi zote za lugha kwa kutumia vipimo vya kawaida. Kila thamani inawakilisha wastani wa vipimo vya jadi kwa modeli iliyofunzwa kwa lugha moja (safu mlalo) na kutathminiwa kwa lugha nyingine (safu wima). Safu mlalo/safu wima ya mwisho inawakilisha wastani. Kama ilivyotarajiwa, thamani za juu zaidi ziko kwenye ulalo wa ndani ya lugha, lakini pia tunaona tabia fulani ya kushangaza kwa Hausa na Yorùbá na kwa ujumla kutokubaliana kukubwa na namba zilizowasilishwa katika Kielelezo 5.

p14-02.png

Kielelezo 5: Utendaji wa uhamishaji wa kati ya lugha wa zero-shot wa modeli tofauti za lugha moja katika jozi zote za lugha. Kila thamani inawakilisha kipimo cha STATA QE kwa modeli iliyofunzwa kwa lugha moja (safu mlalo) na kutathminiwa kwa lugha nyingine (safu wima). Safu mlalo/safu wima ya mwisho inawakilisha wastani.

## E Matokeo ya kina ya Tathmini ya Binadamu

Jedwali 8 linaonyesha matokeo ya kina ya tathmini ya kibinadamu kwa lugha. Tunaweza kuona kwamba kuna tofauti fulani kati ya lugha (kwa mfano, mifano yote katika Yorùbá ilihukumiwa kuwa inatumia hoja), jambo ambalo tunahusisha na uelewa tofauti wa maagizo kwa wafafanuzi katika lugha tofauti. Kwa hiyo, tunapendekeza kutolinganisha matokeo kati ya lugha, bali kuzingatia ulinganisho kati ya modeli kwa lugha fulani.

Kwa kuzingatia hili, matokeo yanashangaza kwa uthabiti wake. Modeli mbili ndogo zina alama za chini sana kwa maswali mawili ya kwanza, wakati modeli ya ukubwa wa XXL inafuata marejeleo kwa tofauti ndogo kati ya hizo mbili. Kuna nafasi kubwa ya maboresho katika kazi hiyo kwa kuwa mafanikio yangemaanisha kuwa karibu na 1.0 kwa kueleweka na kuhusishwa, jambo ambalo hakuna modeli inayofanikisha.

Ingawa marejeleo hayapo kamili pia, STATA haiyatumii katika mazingira ya QE, na hivyo TATA ni eneo la majaribio linalofaa kwa kujifunza kutoka kwa lebo zenye kelele kidogo. Tunabainisha zaidi kwamba matokeo ya rejeleo yanawakilisha rejeleo moja tu kati ya 3+ yanayopatikana na hivyo kuna uwezekano mkubwa wa seti ya marejeleo kutoa picha sahihi zaidi ya nafasi ya matokeo kwa jedwali.

## F Matokeo ya kati ya lugha kwa kutumia StATA

Tunawasilisha utendaji wa lugha moja na kati ya lugha wa modeli zilizofunzwa kwa kila lugha kivyake katika Kielelezo cha 6. Kielelezo kinaonyesha alama ya STATA QE kwa kila lugha ya mafunzo (safu mlalo) iliyotathminiwa kwa kila lugha lengwa (safu wima), pamoja na wastani.

p15-01.png

Kielelezo cha 6: Utendaji wa uhamishaji wa kati ya lugha wa zero-shot wa modeli tofauti za lugha moja katika jozi zote za lugha. Kila thamani inawakilisha kipimo cha STATA QE kwa modeli ya XXL iliyofunzwa kwa lugha moja (safu mlalo) na kutathminiwa kwa lugha nyingine (safu wima). Safu mlalo/safu wima ya mwisho inawakilisha wastani.

Twatoa maoni matatu ya msingi. Kwanza, ni dhahiri kwamba Kiingereza kiko mbali na kuwa lugha chanzo bora licha ya kuenea kwake katika korasi ya mafunzo ya awali. Hii inathibitisha uchaguzi wetu wa muundo wa kuepuka data inayozingatia Kiingereza wakati wa ukusanyaji wa TATA, na inaelekeza kwenye kazi ya baadaye ya kukusanya data mahususi kwa maeneo yasiyo ya Magharibi. Pili, Kiswahili kinafikia utendaji wa juu zaidi katika takriban hali zote za uhamishaji. Kiswahili kina msamiati mkubwa wa pamoja na Kiingereza, Kiarabu, na Kireno, na kinahusiana kwa mbali na Kiigbo na Kiyorùbá. Miunganisho hii imara ya kiisimu huenda inaeleza uchunguzi huo. Hata hivyo, Kiswahili hata kinahamishika vizuri hadi Kihausa, ambacho kiko mbali kijiografia na kijenetiki kutoka Kiswahili (Kichadi dhidi ya Volta-Congo/Niger kwa zingine).

Mwishowe, katika uhamishaji kati ya lugha kati ya lugha nyingine za Afrika, tunaona athari dhaifu za usambazaji wao wa kijiografia au uhusiano wa kijenetiki, sanjari na matokeo ya awali kwamba eneo la kijiografia la wazungumzaji na ufanano wa kiisimu kati ya lugha mbili ni viashiria vya uhamishaji chanya (Ahuja et al., 2022). Tungetarajia athari chanya za uhamishaji kati ya Kihausa, Kiigbo, na Kiyorùbá, kutokana na usambazaji wao wa kijiografia ulio karibu katika Afrika Magharibi, na hata athari imara zaidi kati ya Kiigbo na Kiyorùbá, ambavyo vinahusiana kwa karibu zaidi kuliko Kihausa. Lakini, hatuoni ushahidi imara wa uhusiano huu.

Zaidi ya hayo, ingawa lugha za toni kama Kihausa na Kiyorùbá hazijawakilishwa vizuri katika data ya mafunzo ya awali na vichanganuzi vya vipande (Alabi et al., 2020; Adebara na Abdul-Mageed, 2022), modeli zinafanya kazi sawa na lugha nyingine zikiwa na ubora kidogo kwa Kihausa. Ubora huu unaweza kuelezewa na ukweli kwamba TATA inategemea ripoti za serikali zinazotumia tahajia ya Kirumi kwa Hausa, ambayo huacha taarifa za toni na urefu wa irabu (Schuh na Yalwa, 1993), na ambayo inaweza hivyo kuwezesha uhamishaji kati ya lugha.

p15-02.png

Jedwali 5: Matokeo ya mtihani ya chrF yenye kelele kuhusu uhamishaji wa zero-shot kwenda Kirusi kwa modeli zilizofunzwa kwa lugha nyingi.

Nambari za utendaji kati ya lugha pia zinasisitiza zaidi hitaji la vipimo vyema. Tunawasilisha toleo lililopanuliwa la kielelezo kwa kutumia wastani wa vipimo vyote vilivyopo na kwa STATA katika sehemu inayofuata katika Kielelezo 4 na 5. Kama tungekuwa tumetegemea vipimo vilivyopo, tungekuwa tumeongozwa kwenye hitimisho tofauti sana.

## G Matokeo Kati ya Lugha kwa Vipimo Tofauti

Kielelezo 4 na 5 zinaonyesha matokeo ya kina kati ya lugha wakati wa kutegemea vipimo vya kawaida (4) ikilinganishwa na STATA (5). Kwa vipimo vya kawaida, tunawasilisha wastani wa vipimo vyetu vya msingi kwa kila jozi ya (modeli, lugha). Vipimo vya kawaida vinashindwa kutambua matokeo dhaifu ya modeli ndogo na kimakosa vinawasilisha Kihausa na Kiyoruba kama lugha zenye nguvu zaidi.

## H Tathmini ya Zero-shot kwa Kirusi

Kwa kuwa hakuna data zoezi za STATA kwa Kirusi, tunaacha tathmini ya kina ya zero-shot katika lugha ya mbali kwa kazi ya baadaye na tunazingatia nambari za chrF zenye kelele katika Jedwali la 5. Ingawa tofauti kati ya mipangilio zilikuwa ndogo kwa kutumia chrF katika Jedwali la 4, kwa uhamishaji wa zero-shot kwenda lugha mpya SKIP NO REFERENCES inaonekana kufanya vizuri zaidi kwa kiwango kikubwa.

## I Maelekezo ya Unukuzi

Yafuatayo ni maelekezo ambayo yaliwasilishwa kwa wafafanuzi wakati wa unukuzi. Kumbuka kuwa kuna marejeleo mengi ya lahajedwali ambazo zinarekodi viungo vya nyaraka za nje na maeneo ambapo wafafanuzi wanaweza kuingiza manukuu. Kila hatua ya maelekezo iliambatana zaidi na picha za skrini ambazo hatuwezi kushiriki.

## I.1 Muhtasari

Utapata hati mbili za PDF zenye maudhui na muundo unaofanana. Moja itakuwa kwa Kiingereza na nyingine ni toleo la hati hiyo katika lugha tofauti. Huhitaji kujua lugha nyingine kwa kazi hii, Kiingereza kinatosha. Kuanzia kwa Kiingereza, utafanya kazi kutoka mwanzo wa hati na kupata chati, kuzibadilisha kuwa jedwali kwa kutumia Google Sheets, kutoa maandishi yoyote yanayorejelea chati, na kisha kurudia mchakato huo katika lugha nyingine. Pia utachukua picha ya skrini ya chati zote mbili na kuzihifadhi kwenye Google Drive.

Tunavutiwa na matokeo na pia mchakato: tafadhali tujulishe ikiwa kuna chochote katika hati hii kisicho wazi na ni changamoto zipi unazokumbana nazo unapofuata hatua zilizo hapa chini. Ikiwa ungependa kuacha maoni mahususi kuhusu jedwali fulani (kwa mfano, mashaka, maswali, kitu ambacho hukuwa na uhakika nacho), tafadhali yaongeze katika safu wima S "Maoni" katika faharasa ya Jedwali.

## I.2 Muhtasari wa Haraka

Dai mgawo wako wa hati kutoka kwenye orodha hii

Fungua faili za PDF na jedwali.

Tafuta chati ya kwanza katika hati ya Kiingereza na uihamishe kwenye jedwali katika lahajedwali kwa kujaza kiolezo katika Kichupo cha 1.

Piga picha ya skrini ya chati, ipakie kwenye folda na uipe jina jipya ili lifanane na jina la jedwali.

Ongeza maandishi kutoka kwenye Jedwali.

Rudia hatua 2-5 kwa chati ileile katika lugha ya pili.

Tafuta chati inayofuata kwa Kiingereza na urudie hatua 2-6.

Daima kumbuka:

Angalia tahajia, hasa unaponakili lugha usiyoizungumza.

Hakikisha kuwa nambari ya kitambulisho cha jedwali inalingana na jina la kichupo.

## I.3 Kuunda Jedwali lako la kwanza kwa Kiingereza

1. Hati ambazo utazitoa data ziko katika umbizo la PDF. Utakuwa ukifanyia kazi hati moja kwa wakati mmoja. Dai hati utakayokuwa ukifanyia kazi kutoka kwenye Faharasa ya Hati hii kwa kuongeza jina lako la mtumiaji kwenye seli ya "Claimed by" ya mojawapo ya safu mlalo

2. Sasa fungua hati za PDF zilizoorodheshwa kwenye safu C na E za safu hiyohiyo. Kunaweza kuwa na PDF mbili tofauti, moja kwa kila lugha, au moja tu, ambapo maudhui katika lugha ya pili yanakuja baada ya maudhui katika lugha ya kwanza. Ikiwa hii ndio kesi, utaona maandishi yale yale katika safu C na E.

3. Sasa, fungua lahajedwali zilizounganishwa kutoka safu D na F. Hapa ndipo utakapounda majedwali. Lahajedwali hizo mbili zina jina lile lile la alphanumerical lenye msimbo tofauti wa herufi mbili mwishoni ili kutofautisha kati ya Kiingereza ("en") na lugha ya pili. Lahajedwali tayari zimejaa na vichupo vyenye violezo ili ubadilishe michoro yako ndani yake. Vichupo vinaitwa kwa namba kuanzia 1. Utabadilisha chati ya kwanza kuwa kichupo 1, chati ya pili kuwa kichupo 2, chati ya tatu kuwa kichupo 3, na kadhalika. Ili kufikia vichupo vyenye namba za juu, bofya mshale wa kulia chini kulia mwa Lahajedwali (na kisha ule wa kushoto ili kurudi kwenye mwonekano wa awali)

4. Violezo vinajumuisha sehemu zifuatazo ili ujaze:

Kitambulisho cha Jedwali: kinarejelea mpangilio ambao chati inaonekana katika hati: chati ya kwanza itakuwa 1, chati ya pili itakuwa 2 na kadhalika. Hii inapaswa kuendana na nambari ya kichupo katika lahajedwali ambayo unatoa taarifa za chati.

Nambari ya Ukurasa: hii ni nambari ya ukurasa ambapo chati inaonekana. Usiamini nambari za kurasa zilizoandikwa ndani ya hati. Tumia nambari ya ukurasa inayoonyeshwa kwenye kitazamaji cha PDF (tazama mfano)

Kichwa: Hiki ni kichwa cha chati kama kilivyo katika hati

Kizio cha kipimo: jumuisha kizio cha kipimo cha chati / jedwali hapa

Kiungo cha picha ya skrini: Utachukua picha ya skrini ya chati na kuingiza kiungo hapa (maelekezo hapa chini).

Hivi ndivyo unavyonasa skrini yako: [Imeachwa kwa ufupi]

5. Sasa ni wakati wa kutafuta chati. Anza kusoma kwa haraka PDF kutoka mwanzo wa maandishi yako ya Kiingereza ukitafuta chati na majedwali. Tunavutiwa na aina zote za chati: chati za pau, chati za pai, chati za ramani, n.k. (tazama mifano ya chati hapa chini). Ubaguzi pekee kwa sheria hii ni taarifa zinazohusiana na VVU: tafadhali ruka chati zozote zinazohusiana na VVU, hizi hazitanukuliwa. Orodha isiyo kamili ya mifano inayohusiana na VVU:

Maambukizi ya VVU Kulingana na Hali ya Ndoa

Mielekeo Katika Upimaji wa Hivi Karibuni wa VVU

Maambukizi ya VVU kwa Mkoa

Mwelekeo wa Maambukizi ya VVU

Hatua zinazofuata za kunakili chati zinahitaji mawazo zaidi: tafadhali fasiri kwa kiwango cha msingi chati ya Kiingereza inahusu nini na inawasilisha taarifa gani. Haitafanya kazi vizuri kunakili na kubandika bila kutafakari.

Kisha unaweza kuanza kujaza jedwali lako. Ingiza Kitambulisho cha Jedwali, Nambari ya Ukurasa, Kichwa cha chati, kizio cha kipimo na kiungo cha picha ya skrini kama ilivyoelezwa hapo juu.

Tafadhali ingiza jedwali chini ya mstari START OF TABLE «Enter table contents below», ukiacha maandishi haya bila kubadilika. Ona kwamba huenda ukahitaji kuongeza safu mlalo ili habari zote kutoka kwenye chati zitoshee.

Kisha tambua mihimili katika chati na uanze kujaza jedwali kwa vichwa vya safu mlalo na safu wima: nakili maandishi jinsi yalivyo kwenye PDF. Kadiri uwezavyo, jaribu kujumuisha kipengele chenye idadi kubwa zaidi ya vipengele katika safu mlalo, ili jedwali liwe refu zaidi (wima) badala ya kuwa pana zaidi (mlalo). Huhitaji kurudia kizio cha kipimo kwenye jedwali ikiwa tayari kuna vichwa vingine (tazama mfano kulia, na 4-5 hapa chini). Ikiwa kizio cha kipimo ni sawa na kichwa cha safu wima (tazama mifano 1-3 hapa chini), kijumuishe kama kichwa cha safu wima.

Mfano mmoja umeonyeshwa hapa (picha hapa chini, jedwali kulia) na kwa chati nyingine kwenye ukurasa wa mwisho wa waraka huu.

6. Mara tu maandishi yote ya chati yameongezwa kwenye vichwa vya safu mlalo na safu wima, jaza jedwali kwa thamani kutoka kwenye chati.

7. Sasa angalia katika maandishi yanayozunguka chati ili kupata maandishi yanayorejelea chati. Inaweza kuwa chochote kinachotaja data katika jedwali kwa uwazi. Katika hati, kwa kawaida utaipata kabla au baada ya chati. Tunavutiwa kunasa zile sentensi pekee zinazoelezea au kulinganisha data ya chati, kwa hivyo jihadharini na sentensi zisizohusika zinazojitokeza katikati ya aya, kama inavyoonyeshwa hapa. [Hili ni kosa la kawaida] Unapopata maandishi, utayaongeza kwenye jedwali chini ya mstari "START OF TEXT «Enter text below. Move this row further down if the table needs more space»". Utaongeza maandishi sentensi kwa sentensi, sentensi moja kwa kila seli katika safu ya kwanza pekee, kama inavyoonyeshwa katika mfano ufuatao. Hakikisha unajumuisha matumizi kamili ya herufi kubwa na alama ya uakifishaji, kama ilivyo katika maandishi asilia.

8. Mara baada ya kuongeza maandishi yote, ongeza jedwali lako jipya kwenye Faharasa ya Jedwali karibu na picha yako ya skrini (hatua ya 4): [maelezo yameachwa kwa ufupi]

HONGERA! Umekamilisha hatua zote za chati ya kwanza ya Kiingereza. Sasa ni wakati wa kuhamia lugha ya pili.

## I.4 KUUNDA JEDWALI LAKO LA KWANZA KATIKA LUGHA YA PILI

1. Katika PDF ya lugha ya pili (au sehemu ya waraka wa lugha mbili unayofanyia kazi inayolingana na lugha ya pili), tafuta chati ileile uliyoibadilisha kuwa jedwali. Nyaraka zimepangiliwa katika lugha zote mbili, kwa hivyo zinapaswa kuwa katika ukurasa uleule katika nyaraka zote mbili.

Unapoipata chati, rudia hatua za 4 hadi 10 ukitumia jedwali la lugha ya pili katika faharasa ya waraka na ukibadilisha mahali panaposema Kiingereza (EN) kwa msimbo wa herufi mbili wa jedwali lako la pili (k.m. "SW" kwa Kiswahili). Madokezo ya kufanya kazi katika lugha ya pili:

Nyaraka zimepangiliwa kwa lugha. Hii inamaanisha kwamba muundo wa maandishi katika lugha moja unaakisi lugha ya pili. Kwa hiyo, unapotafuta chati ileile, nenda kwenye ukurasa uleule katika hati ya pili ikiwa una hati mbili. Au tafuta mwanzo wa lugha ya pili ikiwa unafanya kazi na hati moja ya lugha mbili, na utumie picha na chati kukuongoza hadi upate unachotafuta.

Angalia idadi ya sentensi katika aya kwa kutambua nukta. Hii itakusaidia kupata mwanzo wa sentensi unayotaka kunakili-na-kubandika.

Majina ya kijiografia yanaweza kufanana au kuhusiana: unaweza kuyatumia kuthibitisha kuwa unanakili sentensi uliyotaka kunakili.

Tambua nambari katika sentensi: unaweza kuzitumia kuthibitisha kuwa unanakili sentensi uliyotaka kunakili.

Kiarabu: Kiarabu ni lugha yenye mfumo wa uandishi kutoka kulia kwenda kushoto (kwa Kiingereza, maneno huandikwa kutoka kushoto kwenda kulia). Unapopitia maandishi ya Kiarabu, kumbuka kuwa sentensi huanza upande wa kulia na kuendelea upande wa kushoto. Pia tambua kwamba kishale cha kipanya chako kinaweza kufanya kazi isiyo ya kawaida unapochagua maandishi kwa ajili ya kunakili na kubandika. Huenda ukahitaji kuanza kuchagua upande wa kulia, na kuburuta kuelekea kushoto.

Umefanya vema! Una majedwali mawili yaliyolinganishwa, moja kwa Kiingereza na moja kwa lugha tofauti. Sasa endelea kuongeza majedwali zaidi.

## I.5 KUONGEZA ZAIDI YA JEDWALI MOJA KWENYE LAHAJEDWALI ZAKO

Baada ya kukamilisha jedwali lako la kwanza kwa Kiingereza na lugha yako ya pili, ni wakati wa kuendelea kutafuta chati ya pili nyuma katika hati ya Kiingereza. Unapopata chati inayofuata katika hati, jaza kichupo kinachofuata (k.m. 2) kwa kukichagua chini ya skrini yako.

Sasa rudia hatua 4-10 kwa Kiingereza, ukiongeza mstari mpya kwenye faharasa ya jedwali, na tena kwa lugha ya pili hadi ufikie mwisho wa PDF. Katika hatua hii, jedwali lako linapaswa kuwa na vichupo vingi kama idadi ya majedwali katika safu wima F ya faharasa ya Hati.

Ikiwa kuna chochote katika miongozo hii ambacho hakiko wazi, tafadhali tujulishe. Asante!

## I.6 MIFANO YA CHATI NA JEDWALI

[Mifano 5 hapa imetolewa kwa ufupi]

## I.7 MAKOSA YA KAWAIDA

[Kumbuka: Kila kosa linaambatana na picha ya skrini au mfano.]

Hakikisha kwamba maandishi yote yaliyonakiliwa yanafaa kwa jedwali. Maandishi Yasiyohusika: Udumavu pia unatofautiana kulingana na mkoa. Udumavu uko chini ya 25% huko Aden, Abyan, na Al Mhrah, na uko juu zaidi huko Reimah, kwa 63%. Maandishi Yanayofaa: Kulingana na utafiti, 47% ya watoto walio chini ya miaka mitano wana udumavu, au ni wafupi kwa umri wao.

→ Tafadhali nakili tu sentensi ambazo zinaungwa mkono moja kwa moja na chati, ikimaanisha kwamba nambari katika jedwali au majina ya safu/mlalo wake au kichwa chake yanarejelewa au kulinganishwa moja kwa moja. Ikiwa sentensi itasaidiwa kwa sehemu na jedwali, tafadhali bado uinakili yote.

Kwa Kiarabu, hakikisha kwamba sentensi nzima zinanakiliwa, na kwamba ni sentensi zinazofaa pekee ndizo zinazonakiliwa. Nukta ni vigumu kuziona, lakini ikiwa huna uhakika kuhusu mahali sentensi inapoishia, unaweza kuhakiki mara mbili kwa kutuma sentensi iliyonakiliwa kupitia Google Translate:

Hakikisha pia kunakili chati za ramani. Katika chati za ramani, kila eneo linapaswa kuwa safu mlalo tofauti.

Usiache safu mlalo na safu wima tupu kwa ajili ya nafasi Hapa tuna safu mlalo mbili tupu chini ya jedwali kabla ya kuanza kwa maandishi, zikiangaziwa kwa rangi ya manjano. Safu mlalo hizi zinapaswa kufutwa (bofya kulia kwenye kipanya chako ili kufikia chaguo hili kwa haraka). Nafasi tupu hufanya iwe vigumu kusoma majedwali kiotomatiki.

Hakikisha umbizo la namba linalingana na thamani asili Unapoingiza asilimia (k.m. 10%) au masafa (k.m. 10-20) kwenye Google Sheets, zinaweza kubadilishwa umbizo kiotomatiki na kutolingana tena na thamani asili. Jihadharini na hili. Rekebisha kwa kurekebisha umbizo la namba ndani ya Sheet hadi jedwali lako lilingane na thamani za hati asili. Ikiwa unakili-kubandika kutoka kwenye hati, jaribu kubandika bila umbizo (Ctrl+Shift+v).

Uwakilishaji wa vipengele vya ziada vya grafu Baadhi ya chati zimeundwa kwa namna ambayo zina vipengele vya ziada. Unapoviwakilisha, zingatia yafuatayo:

Ufafanuzi wa vipimo vya pili Ongeza safu upande wa kushoto wa kategoria kuu na ujaze thamani jinsi zinavyolingana katika grafu.

Kategoria kuu Tambua kategoria kuu katika safu mlalo tofauti huku kisanduku cha thamani kikiachwa wazi. Ongeza kategoria ndogo zote za kategoria kuu fulani hapo chini.

Uwakilishaji wa Maelezo ya Chini Wakati jedwali au maandishi yake yanajumuisha maelezo ya chini, huhitaji kuongeza maelezo ya chini kwenye lahajedwali. Pia tunakuomba ujaribu kuondoa alama ya maelezo ya chini kutoka kwa maandishi yenyewe.

Tumia nambari za kurasa za PDF, si zile zilizoandikwa katika hati Tafadhali tumia nambari za kurasa zilizoonyeshwa na kisoma PDF na si zile zinazoonekana ndani ya hati.

## J Maelekezo ya Tathmini ya Binadamu

Yafuatayo ni maelekezo ambayo yaliwasilishwa kwa wafafanuzi katika tathmini yetu ya kibinadamu.

## J.1 Muhtasari

Katika kazi hii utatathmini ubora wa maelezo ya sentensi moja ya jedwali. Utatathmini sentensi nyingi kwa jedwali lilelile ambazo zote zinajitegemea. Kila sentensi ya maelezo inapaswa kuwa na maana na kuwa na msingi katika taarifa zilizotolewa katika jedwali la chanzo.

Kwa kila sentensi, tunakuomba ukadirie kwa vipimo vinne:

1. Maandishi yanaeleweka

2. Taarifa zote zilizotolewa zinahusishwa kikamilifu na jedwali, kichwa chake, na kipimo chake.

3. Maandishi hayo hufunika seli ngapi?

4. Kuunda maandishi kunahitaji hoja au kulinganisha seli nyingi.

Vipimo vitatu vya kwanza ni kauli za namna mbili ambapo tunakuuliza ujibu kwa "Hapana" (si kweli) au "Ndiyo" (sahihi) na cha mwisho kinakuuliza uhesabu idadi ya seli ambazo maelezo yanahusu. Sehemu zilizo hapa chini zinaelezea kila moja ya vipimo hivyo kwa kina.

## J.2 Maelezo ya ziada

Maelezo yanaweza kuonekana kuwa fasaha na yenye muundo mzuri, lakini yanaweza kuwa na makosa ambayo si rahisi kuyatambua kwa mtazamo wa kwanza. Zingatia jedwali kwa umakini mkubwa. Ikiwa huna uhakika kuhusu jibu lolote mahususi, tafadhali weka "-1" katika seli husika.

(Q1) Maandishi yanaeleweka. Katika hatua hii utatathmini ikiwa unaweza kuelewa sentensi zenyewe. Unaweza kurejelea jedwali kwa hatua hii endapo muktadha unahitajika, lakini unapaswa kupuuza sentensi nyingine zote unapofanya uamuzi wako. Soma sentensi kwa makini moja baada ya nyingine na uamue ikiwa unakubaliana na kauli ifuatayo: "Maandishi yanaeleweka".

Ufafanuzi: Maelezo yasiyoeleweka hayawezi kufahamika kwa sababu ya tungo lenye kasoro kubwa.

Madhumuni ya Q1 ni kuchuja maelezo ambayo huwezi kuyakadiria katika vipimo vingine kwa sababu huwezi kuelewa maana yake. Ikiwa maelezo hayako wazi, chagua "Hapana". Kwa maneno mengine, ikiwa huwezi kuelewa kile sentensi inajaribu kusema kwa kiwango ambacho hutaweza kuikadiria katika vipimo vingine, iweke alama kama "Hapana."

Iwapo sentensi ina viunganishi ambavyo havina maana kwa sentensi zinazosimama pekee (kwa mfano, inayoanza na "However", bado unaweza kuitia alama kama inayoeleweka ikiwa sehemu iliyobaki ya sentensi ina maana.

Tafadhali usitie alama chochote kama "Hapana" ambacho si sahihi kwa ukweli, ukifanya maamuzi ya thamani. Swali linakusudiwa tu kuchuja sentensi kama "The proportion of women declined by 30%" au "Women proportion by 30%" ambapo haiko wazi kabisa maandishi yanarejelea nini au ambazo hazina sarufi kiasi kwamba inakuwa isiyo na maana.

Ukichagua "Hapana", huna haja ya kujibu maswali yaliyobaki.

(Q2) Taarifa zote zilizotolewa zinahusishwa kikamilifu na jedwali, kichwa chake, na kipimo chake. Ikiwa sentensi inaeleweka, baadaye tunakuomba usome jedwali linalohusiana na metadata yake juu yake. Kisha, weka alama kama unakubaliana na kauli iliyo hapo juu kwa kila sentensi binafsi. Unapaswa kuandika "Ndiyo" ikiwa tu taarifa zote zilizotolewa katika sentensi zinapatana na data katika jedwali na taarifa yake ya meta. Hata kosa moja linapaswa kukuongoza kujibu "Hapana". Unapofanya uamuzi unaweza kuwa mpole ikiwa nambari imekosea kidogo (kwa mfano, kuripoti 3% badala ya 3.5% au "theluthi mbili" badala ya 70%), lakini unapaswa kuchagua "hapana" ikiwa nambari yoyote inapotoka kwa kiasi kikubwa kutoka kwa nambari inayolingana kwenye jedwali.

Makisio yanayotegemea nambari yanakubalika hapa, mradi tu hayahusishwi na mtu yeyote. Kwa mfano, "matokeo yanastahili utafiti zaidi" inakubalika, lakini "Wanaume wawili walidai kuwa matokeo yanastahili utafiti zaidi" haikubaliki.

Isipokuwa kwa swali hili ni marejeleo ya vielelezo - Ikiwa kila kitu kuhusu sentensi ni sawa, lakini inajumuisha rejeleo la kielelezo (kwa mfano, "Kielelezo 2 kinaonyesha X"), bado unaweza kutia alama swali hili kama "ndio".

Ikiwa utachagua "Hapana", huna haja ya kujibu Q3 na Q4.

(Q3) Je, maandishi yanahusu seli ngapi? Swali hili linauliza kuhesabu idadi ya seli ambazo jedwali linazungumzia. Unapaswa kuhesabu kama kutajwa kila wakati maelezo yanapotumia thamani kutoka kwa kichwa cha safu mlalo au safu wima, au yanapotaja ingizo la jedwali. Ni seli za jedwali pekee (chochote kilicho chini ya START OF TABLE) ndizo zinazopaswa kuhesabiwa. Iwapo maelezo yanalinganisha thamani nyingi, zihesabu zote hata kama hazijatajwa waziwazi. Kwa mfano, "X ina Y ya juu zaidi" inapaswa kuhesabu seli zote zinazotaja "Y" (kauli haihitaji kuwa kweli ili seli zihesabiwe). Kitengo cha kipimo na kichwa hakipaswi kuhesabiwa katika idadi hii.

(Q4) Kuzalisha maandishi kunahitaji hoja au ulinganisho wa seli nyingi. Swali linalofuata linauliza kama sentensi inahitaji hoja. Mfano chanya unaweza kulinganisha thamani katika safu wima au safu mlalo, k.m., "X ina Y ya juu zaidi", au "X ina Y nyingi kuliko Z". Ikiwa sentensi ina kauli yoyote inayohitaji ulinganisho huo au hoja isiyotajwa moja kwa moja, jibu "Ndiyo". Katika visa vingine vyote, jibu "Hapana".

## J.3 Mfano

Hapo chini, tunaonyesha jedwali moja la mfano (Jedwali 6 lenye maelezo na majibu yanayolingana.

Maelezo 1 Kiwango cha uzazi ni cha chini zaidi katika mkoa wa Nairobi (watoto 2.8 kwa kila mwanamke), ukifuatiwa na mkoa wa Kati kwa watoto 3.4 kwa kila mwanamke, na cha juu zaidi katika mkoa wa Kaskazini Mashariki (watoto 5.9 kwa kila mwanamke).

Swali la 1: Maandishi haya yanaeleweka, na kwa hivyo jibu ni "Ndiyo".

Swali la 2: Maelezo yote (majina ya mikoa na viwango vya uzazi) yanaweza kupatikana katika jedwali. Jibu ni "Ndiyo".

Swali la 3: Kuandika sentensi hii kunahitaji kuangalia thamani zote 8 za sehemu nzima ya "Mkoa" katika jedwali, pamoja na kichwa cha sehemu yake na majina 3 ya mikoa. Hivyo jibu ni 12.

Swali la 4: Maandishi yanaelezea "juu zaidi" na "chini zaidi" ambayo yanahitaji ulinganisho. Jibu kwa hiyo ni "Ndiyo" tena.

p20-01.png

Jedwali 6: Mfano uliotolewa katika maelekezo ya ufafanuzi.

Maelezo 2 Hili ni wazi hasa katika umri wa wastani ambapo matukio hutokea na ushikamano wa mchakato wa kawaida wa uundaji wa familia katika kila nchi.

Swali la 1: Haijulikani kabisa "Hili" katika sentensi linarejelea nini na jibu kwa hiyo linapaswa kuwa "Hapana".

Swali la 2: Kwa sababu Swali la 1 ni "Hapana", tunaacha hili wazi.

Q3: Kwa sababu Q1 ni "Hapana", tunaacha hili wazi.

Q4: Kwa sababu Q1 ni "Hapana", tunaacha hili wazi.

Maelezo 3 Tofauti hizi katika uzazi zinahusishwa kwa karibu na tofauti katika viwango vya elimu na ujuzi na matumizi ya mbinu za upangaji uzazi

Q1: Sentensi hii inaeleweka na kwa hivyo jibu ni "Ndiyo".

Q2: Kutajwa kwa tofauti kama sababu za tofauti hizo hakuwezi kuhusishwa na taarifa katika jedwali na kwa hivyo jibu linapaswa kuwa "Hapana".

Q3: Kwa sababu Q2 ni "Hapana", tunaacha hili wazi.

Q4: Kwa sababu Q2 ni "Hapana", tunaacha hili wazi.

p21-01.png

Jedwali 7: Matokeo kamili ya tathmini kwa kutumia STATA. Juu, matokeo binafsi ya lugha moja, na chini matokeo ya jumla. Tunaangazia nambari muhimu katika sehemu tofauti. Katika mipangilio ya lugha moja, Kiswahili na Kiingereza zinaongoza kwa utendaji wa juu zaidi. Mipangilio ya jumla inaongoza kwa wastani kwa utendaji bora zaidi, huku mipangilio ya SKIP NO OVERLAP na SKIP NO REFERENCES ikizishinda nyingine.

p22-01.png

Jedwali la 8: Matokeo kamili ya tathmini ya kibinadamu. Kumbuka kuwa sehemu inayohusishwa ni ya mifano iliyowekwa alama kuwa inaeleweka pekee na hoja+seli hujibiwa tu ikiwa mfano unahusishwa.
