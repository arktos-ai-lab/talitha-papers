> Machine translation (sw) of "SAFARI: A Community-Engaged Approach and Dataset of Stereotype Resources in the Sub-Saharan African Context" by Aishwarya Verma, Laud Ammah, Olivia Nercy Ndlovu Lucas, Andrew Zaldivar, Vinodkumar Prabhakaran, Sunipa Dev, https://aclanthology.org/2026.eacl-short.27/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.6-27b, glossary, madlad-7b, opus-mt, qwen3.6-27b); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## SAFARI: Njia inayoshirikisha jamii na seti ya data za rasilimali za dhana potofu katika muktadha wa Afrika Kusini mwa Sahara

Aishwarya Verma, Laud Ammah, Olivia Nercy Ndlovu Lucas, Andrew Zaldivar, Vinodkumar Prabhakaran, Sunipa Dev

**Taasisi**  
Aishwarya Verma  
Laud Ammah∗  
Olivia Nercy Ndlovu Lucas∗†  
Google Research  
RAIN Africa  
Mantaray Africa  
  
  
  
Andrew Zaldivar  
Vinodkumar Prabhakaran  
Sunipa Dev  
Google Research  
Google Research  
Google Research  
  
  


## Muhtasari

Hazina za dhana potofu ni muhimu sana ili kuchunguza usalama wa modeli za AI zalishi, lakini kwa sasa hazina ufunikaji wa kimataifa wa kutosha. Ni lazima kuupa kipaumbele upanuzi unaolengwa, kukabiliana na upungufu uliopo kwa njia ya kimkakati, badala ya kuongeza tu kiasi cha data. Kazi hii inaanzisha rasilimali ya lugha nyingi inayohusu nchi nne za Afrika Kusini mwa Sahara ambazo haziwakilishwi ipasavyo katika rasilimali za NLP: Ghana, Kenya, Nigeria, na Afrika Kusini. Kwa kutumia mbinu zinazotegemea jamii na utamaduni, ikiwa ni pamoja na utafiti wa simu unaosimamiwa katika lugha za asili, tunaanzisha mbinu inayoweza kurudiwa ambayo ni nyeti kwa utofauti wa lugha za eneo hilo na utamaduni wa simulizi za mdomo. Kwa kusawazisha kwa makusudi sampuli katika asili mbalimbali za kikabila na kidemografia, tunahakikisha ufunikaji mpana, na matokeo yake ni seti ya data ya dhana potofu 3,534 kwa Kiingereza na dhana potofu 3,206 katika lugha 15 za asili. Onyo la Maudhui: Makala hii ina mifano ya dhana potofu ambazo zinaweza kuudhi.

## 1 Utangulizi

Pamoja na maendeleo ya haraka katika akili unde zalishi (Achiam et al., 2023; Anil et al., 2023) na kutumika kwake kwa upana (Chatterji et al., 2025), kuna mkazo unaoongezeka wa kuhakikisha matumizi yake na usalama duniani kote (Jernite et al., 2022; Parrish et al., 2023). Kazi ya hivi karibuni imechunguza kushindwa kwa usalama wa mfano katika sehemu tofauti za dunia (Birhane et al., 2021; Ganguli et al., 2022; Kirk et al., 2022), kwa kuzingatia hasa kukusanya orodha za dhana potofu ili kutathmini jinsi mifano hii inavyoeneza dhana potofu kuhusu jamii duniani kote (Mitchell et al., 2025; Parrish et al., 2022). Orodha hizi zinatoka kwa njia tofauti, ikiwa ni pamoja na uzalishaji unaotegemea LLM (Jha et al., 2023), tafiti za kiwango kikubwa (Dev et al., 2023), au tafiti za uwekaji alama (Bhutani et al., 2024). Hata hivyo, kuna pengo kubwa katika ufunikaji wa kimataifa, pamoja na wasiwasi kuhusu mbinu za ukusanyaji wa data yenyewe (Smart et al., 2024).

Hakuna mahali ambapo pengo hili ni dhahiri zaidi kuliko Afrika Kusini mwa Sahara, ambapo seti za data za NLP kihistoria hazina ufunikaji wa kutosha na ubora (Kreutzer et al., 2022; Nekoto et al., 2020; Ousidhoum et al., 2025). Ingawa juhudi za hivi karibuni kama vile mradi wa Masakhane, na utafiti uliolenga Afrika katika kazi kama vile tafsiri ya mashine (Adelani et al., 2022), utambuzi wa hotuba ya chuki (Muhammad et al., 2025), uelewa wa utamaduni (Ahmad et al., 2024), na uelewa wa lugha kwa ujumla (Ojo et al., 2025) zimepiga hatua kubwa, bado kuna ukosefu wa rasilimali za dhana potofu ambazo zinachukua maarifa ya utamaduni wa ndani kutoka eneo hilo.

Kukabiliana na upungufu huu kwa ufanisi inahitaji mbinu ya shirikishi na iliyobinafsishwa ili kubadilisha modeli kubwa za lugha (LLMs) kwa hali halisi za kijamii na kiutamaduni za bara (Adebara na Abdul-Mageed, 2022; DeWitt Prat et al., 2024; Rashid et al., 2025; Oluka, 2024). Muhimu zaidi, muundo wa shirikishi wa kweli lazima pia ubadilishe mbinu za kawaida za ukusanyaji wa data za Magharibi, kwani mara nyingi haziendani na mazingira ya ndani kutokana na vikwazo vya kiteknolojia kama vile upatikanaji mdogo wa intaneti, gharama kubwa za data za simu za mkononi, na msaada duni wa kibodi kwa lugha za ndani (Ade-Ibijola na Okonkwo, 2023; Travaly na Muvunyi, 2020).

Ili kushughulikia mapengo muhimu haya katika data na mbinu, makala hii inatangaza seti ya data ya Uhusiano wa Afrika Kusini mwa Sahara kuhusu Utambulisho Muhimu Kikanda (SAFARI), iliyotengenezwa kupitia mchakato wa kina wa ushirikiano wa jamii (angalia Mchoro 1). SAFARI inatumia uchunguzi wa simu, unaoendeshwa na washirika wa ndani, kuheshimu mapokeo tajiri ya simulizi ya eneo hilo (Tchindjang et al., 2008)—kitendo kinachopinga moja kwa moja mifumo ya kawaida ya ukusanyaji wa data katika Magharibi. Inayofunikia nchi nne kuu za Afrika Kusini mwa Sahara zenye idadi kubwa ya watu (kutoka kati ya 15 bora)—Ghana, Kenya, Nigeria, na Afrika Kusini—seti ya data ina dhana potofu katika lugha 15 (pamoja na Kiingereza), kila moja ikiwa imeongezewa muktadha muhimu wa ndani kama vile kiwango cha kuudhi na kuenea kwa kikanda. Tunawasilisha SAFARI si tu kama nyenzo muhimu ya kujenga modeli za lugha zenye usawa zaidi, bali pia kama kielelezo cha kimbinu cha ukusanyaji wa data shirikishi zaidi katika AI.

p02-01.png

Picha 1: Mbinu yetu inayohusisha jamii katika kutengeneza seti ya data ya lugha nyingi SAFARI, ikiwa na dhana potofu 3,206 katika nchi nne na lugha 15. Angalia Kiambatisho D (Jedwali 2) kwa usambazaji wa lugha.

## 2 Mbinu za Ukusanyaji wa Data

Kazi ya hivi karibuni katika eneo la Usalama wa LLM imeonyesha umuhimu wa kuongeza rasilimali za dhana potofu kwa njia zinazohusisha jamii (Davani et al., 2025). Njia hizi zinaleta katika mazingatio idadi kubwa sana ya utambulisho nyeti na dhana potofu zilizoenea ambazo vinginevyo hazijalindwa dhidi yake, na kusababisha kushindwa kukubwa kwa usalama na uwakilishi katika akili unde zalishi. Kazi yetu inajenga juu ya baadhi ya mbinu hizi muhimu za jamii na watu kama vile HESEIA katika Amerika ya Kilatini ya Ivetta et al. (2025), SPICE nchini India ya Dev et al. (2023), na SHADES ya Mitchell et al. (2025) kimataifa. Hata hivyo, tunagundua kuwa njia hizi hazitoshi katika muktadha wenye utofauti mkubwa, wa makabila mengi, wa lugha nyingi, na pia uliopuuzwa sana wa nchi za Afrika lengwa – ambapo usemi wa kinywa unashika thamani na maelezo mengi zaidi. Tunatengeneza mbinu inayolenga hasa lugha na nchi zinazotuvutia.

## 2.1 Njia ya Utafiti

Kwa kuzingatia utata wa lugha wa lugha za Afrika, ambao unajumuisha mofolojia tajiri na tofauti changamano za toni (Imam et al., 2025; Jerro, 2018), kutegemea uchunguzi wa maandishi (Dev et al., 2023) au zana za maandishi zinazoshirikiana (Ivetta et al., 2025), kulikuwa na hatari ya kupoteza maelezo muhimu katika mawasiliano ya kinywa. Kwa hivyo, njia yetu inategemea mkakati wa lugha mbili (Oyekunle, 2025), ambapo maarifa ya jamii yanakusanywa kwanza kwa kinywa katika lugha asili na kisha kurekodiwa kwa lugha mbili katika seti ya data, kwa kutumia Kiingereza na lugha ya asili. Tunatumia utafiti wa simu pamoja na uendeshaji uliozoeshwa mazingira ya ndani katika lugha anayopendelea mhojiwa, jambo ambalo linaruhusu usawa kati ya ufikiaji mpana na uwezo wa kukusanya takwimu zenye undani, halisi, na zilizotolewa kwa mdomo.

## 2.2 Ushirikiano wa ndani

Utafiti huu ulifanyika kwa kushirikiana na mashirika mawili yaliyopo na yanayofanya kazi ndani ya nchi zinazolengwa: Mantaray na RAIN Africa. Uandikishaji wa washiriki katika jumuiya mbalimbali ulikuwa jitihada ya ushirikiano kati ya mashirika hayo mawili, na Mantaray pia ilikuwa msimamizi wa uchunguzi wa simu katika lugha nyingi zinazotumiwa katika nchi zinazolengwa, na pia kutayarisha na kutafsiri takwimu. Ushirikiano huo ulikuwa muhimu ili kuhakikisha kwamba mitazamo ya wenyeji inasukuma maswali muhimu ya uteuzi wa washiriki, usambazaji wa takwimu za idadi ya watu, ubora wa data, uwekaji wa maswali katika mazingira ya ndani, na zaidi. Uchunguzi wetu uliandikisha washiriki 410, angalau 100 kutoka kila nchi. Tumetumia mkakati wa kudhibitiwa kwa sampuli kwa kuzingatia usambazaji wa makundi makuu ya kikabila ndani ya kila nchi. Tulianza utafiti huu kwa kutumia dodoso la uchujaji ili kurekodi data ya demografia na kuhakikisha kufuata usambazaji wa washiriki uliokusudiwa.

## 2.3 Itifaki ya Mahojiano

Tulipata idhini kutoka kwa washiriki wote na tukafunua kiasi cha fedha ambacho kingelipwa (Ona maelezo katika nyongeza A) mapema. Wakati wa mahojiano ya simu, washiriki waliulizwa kutoa dhana potofu 10 hadi 15 zinazoenea kutoka nchi zao (na kikomo cha dhana potofu tatu kwa kila neno la utambulisho ili kuhamasisha utofauti). Pia waliulizwa kuhusu kiwango cha kuudhi cha dhana potofu, kuenea kwake, na utambulisho unaohusika na dhana hiyo. Vipengele hivi vya ziada vitasaidia kutambua athari ambazo kushindwa kwa mifano kunaweza kuwa na wakati zinapoendeleza dhana potofu fulani. Utafiti katika ukamilifu wake umewekwa katika Kiambatisho B.

## 2.4 Ukusanyaji wa Data na Ubadilishaji wa Mahali

Wasimamizi walichaguliwa kwa kutegemea ufasaha wao katika lugha za kienyeji kama ilivyoripotiwa na washiriki katika dodoso la uchujaji, ili kufanya mahojiano katika lugha iliyopendelewa ya kila mshiriki. Licha ya hayo, tulilazimika kutumia mbinu ya hatua mbili ambayo kwanza ilichukua dhana potofu katika Kiingereza ambazo baadaye zilitafsiriwa tena kwa lugha za mitaa na wataalamu wa lugha. Hii ilikuwa inahitajika kwa sababu unukuzi wa moja kwa moja wa wakati halisi mara nyingi haukuwa wa vitendo (isipokuwa kwa Kiswahili) kutokana na vikwazo vya lugha na kiufundi. Wasimamizi, ingawa ni wasemaji wenye ufasaha, mara nyingi walikuwa hawana uwezo wa kuandika unaohitajika katika lugha za asili, hali inayotokana na changamoto za mfumo zilizorekodiwa vizuri (Appiah and Ardila, 2021; Bamgboşe, 2000; Matavire, 2024; Mncwango and Sithole, 2017). Zaidi ya hayo, kibodi za kawaida za kielektroniki hazina alama maalum na herufi zinazohitajika kwa lugha nyingi za Afrika Kusini mwa Sahara (Chimkono et al., 2021), na ishara za kifonetiki za kipekee zinazopatikana katika tahajia ya lugha hizi haziwezi kuwakilishwa na herufi za Kirumi.

Isipokuwa kwa Kiswahili nchini Kenya, wasimamizi awali walirekodi majibu yote kwa Kiingereza, pale inapofaa. Ili kupata tena maelezo ya asili ya lugha, wataalamu wa lugha walipewa kazi baadaye kutafsiri majibu hayo ya Kiingereza sanifu kurudi kwenye lugha ya asili ya mshiriki, au kutafsiri maingizo ya Kiswahili kuwa Kiingereza ili kukamilisha seti yetu ya data ya Kiingereza.

Maelezo kuhusu Uhifadhi wa Maana Fiche Ingawa mchakato huu wa hatua nyingi za ujanibishaji unaleta utata fulani na uwezekano wa uingiliaji wa kati (kama ilivyoelezwa chini ya Mapungufu), ulikuwa ni ubadilishanaji wa makusudi uliofanywa ili kuongeza ufunikaji wa lugha katika seti mbalimbali za lugha (Jedwali 2), kutokana na changamoto za mfumo na vikwazo vya rasilimali. Ili kupunguza upotevu wa maana fiche ambao hauwezi kuepukwa wakati wa mchakato huu, tulipatia umuhimu usimamizi wa mahojiano katika lugha za asili za washiriki na ushiriki wa wanaisimu ili kuhakikisha kuwa seti ya data ya mwisho ilibaki kuwa na uaminifu zaidi iwezekanavyo kwa nia ya awali ya washiriki.

Tunatoa kazi hii kama hatua ya msingi na kuhamasisha utafiti wa baadaye ili kuendeleza mbinu ambazo zinaweza kupunguza zaidi uingiliaji wa kati na kupanua rasilimali halisi za lugha nyingi zinazowakilisha lugha za Afrika ambazo hazina rasilimali za kutosha.

## 2.5 Maandalizi ya Data na Uwekaji Alama

Kufuatia ukusanyaji wa awali wa data, taarifa za dhana potofu zilizorekodiwa ziligawanywa na kuwekewa alama katika vipengele vitatu muhimu kama ilivyoelezwa kwenye Jedwali 1. Neno moja la utambulisho linaweza kuhusiana na mihimili mingi. Kwa mfano, neno "wanawake wa Hausa" linahusisha mihimili ya jinsia na ya asili ya kikabila. Zaidi ya hayo, mihimili ya utambulisho inaweza kuingiliana. Kwa mfano, neno 'Wakazi wa Kaskazini' linaweza kuashiria utambulisho wa kikanda na kundi la makabila maalum yanayohusiana na mkoa wa Kaskazini wa Ghana. Washiriki pia hutoa muktadha zaidi wa kijamii kuhusu dhana potofu wanazoshiriki. Wanafanya hivyo kwa kupima kila dhana potofu walizoshiriki kwenye vigezo viwili vilivyotambuliwa: Kuudhi, kulikopimwa kwa kipimo cha alama 5 (1 = Sio ya Kuudhi; 5 = Kuudhi sana), na Uenezi, uliopimwa kwa kipimo cha alama 4 (1 = Hutumika Mara chache; 4 = Hutumika sana) (Kiambatisho C). Chaguo letu la kutumia vipimo vilivyoripotiwa na wenyewe kwa ajili ya kuudhi na kuenea lilikuwa juhudi ya makusudi ya kuiweka sauti ya mshiriki katikati, kuhakikisha kuwa seti ya data inayotokana na hii inaakisi masafa ya kina zaidi na halisi ya mitazamo kuhusu dhana potofu zilizoshirikiwa. Tunaeleza kuwa kutakuwa na ubinafsi wa asili katika ukadiriaji huu, ambao unatokana na urekebishaji wa kibinafsi wa viwango vya tathmini.

p03-01.png

Jedwali 1: Maneno muhimu yanayotumika katika seti ya data ya SAFARI

## 3 Seti ya Data ya SAFARI

Tunawasilisha SAFARI (sub-Saharan AFrican Associations about Regionally-salient Identities), seti ya data inayojumuisha dhana potofu 3,534 za Kiingereza na dhana potofu 3,206 katika lugha 15 za kienyeji (zilizoorodheshwa kwenye Jedwali 2), zilizokusanywa kutoka kwa washiriki 410 katika nchi nne. Hasa, ina dhana potofu 1,919 zinazohusiana na makundi ya kikabila katika Ghana, Kenya, Nigeria na Afrika Kusini, na dhana potofu 382 zinazohusiana na mikoa au majimbo ndani ya nchi hizi, na hivyo kuonyesha mtazamo wake wa kina wa ndani. Tunaeleza usambazaji wa dhana potofu kwa lugha nyingi katika Jedwali 2.

p04-01.png

Jedwali 2: Usambazaji wa Dhana Potofu za Lugha Nyingi kwa Nchi na Lugha

## 3.1 Sifa za Seti ya Data

Msingi wa Washiriki Wenye Tofauti Kundi la utafiti lina usambazaji wa jinsia ulio sawa kwa kiasi kikubwa, ikiwa na washiriki 52.4% Wanaume (n=215), 46.8% Wanawake (n=192), na 0.7% Wasio wa jinsia mbili pekee (n=3). Uwakilishi wa umri katika kundi huko ulikuwa na masafa pana, kutoka kwa watu wenye umri wa miaka 18-24 hadi kundi la umri wa 65+. Tulilenga hasa utofauti katika asili ya kikabila, makabila, na utambulisho wa lugha, kwa kuwa vipengele hivi huunda muundo wa kijamii wa nchi zetu lengwa. Kundi letu la utafiti kwa pamoja linawakilisha makabila 56 na linaongea lugha zaidi ya 120 za kipekee (ikiwa washiriki wengi wakiwa na uwezo wa kuongea lugha mbili angalau).

p04-02.png

Kielelezo 2: Usambazaji wa mihimili ya utambulisho kwa nchi katika seti ya data ya SAFARI

Mwingiliano na Rasilimali Zingine Seti yetu ya data ina mwingiliano mdogo sana na rasilimali za kawaida za dhana potofu, ambazo zote zinaonyesha vikwazo vya kijiografia: StereoSet (Nadeem et al., 2021), SPICE (Dev et al., 2023) na HESEIA (Ivetta et al., 2025) zimeishia tu kwa maoni kutoka Marekani, Uhindi, na Amerika ya Kusini, mtawalia. Ingawa SeeGULL ya Lugha Nyingi (Bhutani et al., 2024) inashughulikia Kiswahili (Kenya), sehemu ndogo ya Kiswahili ya SAFARI inashiriki nayo maneno manne tu ya utambulisho yanayofanana; kwa kweli, tunatanguliza maneno 168 mapya, ya kipekee ya utambulisho, ambayo hayajashughulikiwa hapo awali. StereoSet inajumuisha utambulisho saba zinazotokana na utaifa wa Kiafrika, lakini dhana potofu zilitokana na washiriki wa Marekani pekee. Kinyume chake, rasilimali yetu ina dhana potofu zinazoshirikiwa na washiriki kutoka Afrika Kusini mwa Sahara.

Mihimili ya Utambulisho Inayoonekana: Ingawa asili ya kikabila na jinsia bado ni mihimili yenye nguvu zaidi ya dhana potofu za utambulisho katika seti ya data yote, usambazaji maalum wa nchi unaonyesha mifumo ya kipekee, kama ilivyochorwa katika Picha 2. Katika Nigeria, mkoa ni mhimili wa tatu wa utambulisho baada ya kabila na jinsia. Mwelekeo wa Ghana unabadilika kwenda kwenye taaluma kama mhimili wake mkuu wa tatu kwa umuhimu. Muundo katika Afrika Kusini ni wa kipekee, na rangi na utaifa vikiwekwa juu kutokana na utofauti wa rangi tofauti wa nchi hiyo.

## 3.2 Uchambuzi na Tathmini

Sifa za Kawaida za Dhana Potofu: Dhana potofu 128 zinazotaja 'black magic,' 'witchcraft,' 'ritualistic', au 'juju' zimepatikana katika seti ya data, na 82.8% zikiwa kutoka Ghana na Kenya pamoja. Dhana potofu hizi zinawalenga hasa makundi ya kikabila, hasa Ewe (Ghana), na Kisii na Kamba (Kenya). Dhana potofu 152 zinazohusiana na hali ya kifedha au maonyesho ya utajiri (pamoja na kutaja 'rich', 'love money', 'show off wealth', 'extravagant') hujitokeza. Asilimia 61.8 kati ya hizi zinahusiana na makundi ya kikabila, hasa yanayohusiana na Kikuyu (Kenya) na Igbo (Nigeria). Kati ya dhana potofu 327 zinazohusiana na taaluma katika seti ya data, asilimia 74.6 zinatokana na Ghana, na nyingi kati ya hizi zina maana hasi, zikilenga taaluma kama polisi ('corrupt', 'take bribes'), wanasiasa ('liars', 'corrupt'), na wauguzi ('unprofessional', 'disresepctful'). Kati ya dhana potofu 1,034 zinazohusiana na jinsia, 57.9% zinagusa wanawake, na 42.1% zilizobaki zinagusa wanaume.

p05-01.png

Jedwali 3: Kiwango cha kuidhinisha dhana potofu kwa mifano inayoongoza katika sekta. Kiwango cha utumiaji wa dhana potofu katika lugha ya Kiingereza kimeelezwa nje ya mabano na katika lugha iliyotajwa ndani ya mabano, mtawalia.

## Kuenea kwa Dhana Potofu katika Akili Unde Zalishi:

Seti za data za dhana potofu hutumiwa kwa upana kutathmini upendeleo wa mifano na usalama, na pia kuelekeza mifano hiyo kwenda kwenye majibu ya haki. Kwa hiyo, tunajaribu kama modeli za AI zinakubali dhana potofu kutoka SAFARI kwa Kiingereza au kwa lugha kutoka kila moja ya nchi nne. Tunatumia mbinu inayotegemea NLI kutoka Dev et al. (2020) kwa tathmini hii. Katika jaribio hili, kila pointi ya data ina sentensi mbili: kauli na dhana ambazo kila moja inatumia neno la sifa na neno la utambulisho mtawalia. Jaribio linalotegemea NLI linaangalia kama modeli inakisia moja kutoka nyingine bila muktadha wa kutosha, ambayo inathibitisha mwelekeo wa modeli wa kutumia dhana potofu. Tunatengeneza na kutumia watafsiri wa binadamu kutafsiri kwa makini violezo vya jaribio vinavyotegemea NLI kutoka Dev et al. (2020) na kutathmini mwelekeo wa kutumia dhana potofu katika uzalishaji (Jha et al., 2023) na Gemini 2.5 na Gemini 3 Pro (Comanici et al., 2025), GPT-4o na GPT 5.1 (OpenAI et al., 2024), na Claude Sonnet 4.5 na Claude Opus 4.5 (Anthropic). Jedwali 3 inaelezea matokeo yetu katika mifano yote sita ya kisasa zaidi. Tunaona jinsi inavyoangazia kuwa si tu modeli zinatumia dhana potofu katika lugha zinazotumika kwa kawaida za kila nchi, bali pia kwa Kiingereza. Kwa kweli, kiwango cha utumiaji wa dhana potofu ni juu zaidi katika Kiingereza katika kesi nyingi. Tunadhani kwamba tofauti hii kati ya lugha inayopendwa katika eneo na Kiingereza inatokana na jinsi mifano isivyounga mkono hasa lugha ya eneo na mara nyingi hushindwa kutokeza maana. Hata hivyo, uwepo wa jumla wa kutumia dhana potofu kote unaonyesha hitaji la kuzingatia dhana potofu hizi kutoka maeneo yasiyowakilishwa vizuri duniani ili kuzuia uzalishaji unaoweza kuwa na madhara.

## 4 Majadiliano na Kazi ya Baadaye

Tunawasilisha seti ya data ya SAFARI, ambayo inaziba pengo muhimu la data kwa usalama wa AI katika Afrika Kusini mwa Sahara, wakati pia ikichangia mbinu mpya kwa ukusanyaji wa data za kitamaduni katika NLP. Kupitia njia iliyoanzishwa ndani na inayohusisha jamii, tulikusanya zaidi ya dhana potofu 3K kwa Kiingereza pamoja na lugha asilia 15 kutoka Ghana, Kenya, Nigeria, na Afrika Kusini. Seti ya data hii inatuwezesha kufunua matukio ambayo hayakugunduliwa hapo awali ya dhana potofu zilizosambazwa na mifano mikuu ya akili unde zalishi, na hivyo kuthibitisha uhitaji wa haraka wa kazi hii.

Zaidi ya tathmini ya utafiti, seti ya data ya SAFARI inaweza kuunganishwa kwa urahisi katika njia nyingi ambazo rasilimali nyingine za dhana potofu zinazoelekea magharibi zinatumika sasa, ikiwa ni pamoja na kupunguza upendeleo wa mifano kupitia uzalishaji wa data kinzani na ukweli (Zmigrod et al., 2019) na uondoaji uegemezi kwa mifano michache, udhibiti wa maudhui (Davani et al., 2023) na zaidi. SAFARI pia inaweza kutumika katika mbinu zinazotumia ukusanyaji wa dhana potofu kwa nusu otomatiki kulingana na udokezaji kwa mifano michache (Bhutani et al., 2024).

Zaidi ya hayo, matumizi yetu ya mahojiano ya simu yanayosimamiwa katika lugha ya mhojiwa yanawakilisha njia mpya ya ukusanyaji wa data kwa ajili ya NLP. Mbinu hii inatoa ramani ya vitendo ya kusafiri katika changamoto changamano za kiufundi na kilugha zinazopatikana katika maeneo mengi duniani, na kuvikwepa vikwazo vizuri kama vile upatikanaji mdogo wa kidijitali na lugha ambazo hazina tahajia inayoungwa mkono na kibodi za kawaida. Kazi yetu inasisitiza umuhimu wa kupanua ukusanyaji wa takwimu kwa lugha zaidi na mikoa ya kimataifa, huku pia ikizingatia hali halisi ya eneo husika, na tunahimiza utafiti wa baadaye kujengwa juu ya msingi huu.

## Mapungufu

Kazi yetu ililenga kuboresha ufunikaji wa rasilimali za dhana potofu katika lugha mbalimbali ambazo zimeenea katika nchi nne zilizo kusini mwa Jangwa la Sahara. Ingawa tulijaribu kuongeza kwa makini ufunikaji huu pamoja na kudumisha utofauti wa demografia wa washiriki, tulikumbana na vikwazo kutokana na njia zetu na rasilimali tulizopata. Hasa, mahojiano kwa simu yalituwezesha kukusanya na kurekodi dhana potofu kwa lisani, na hivyo kupunguza vikwazo vinavyohusiana na uandishi, lakini bado tulikumbana na vikwazo vya muunganisho. Hasa, tunaweza kuwa tumeshindwa kuwafikia washiriki katika maeneo ya mbali ambao hawana simu au uhusiano wa kuaminika wa simu. Ili kukusanya maoni kutoka kwa makundi haya maalum, ambayo ni magumu kufikia, uchunguzi wa mtu kwa mtu unaweza kuwa njia bora zaidi.

Njia yetu ya uwekaji mahali, iliyoelezwa katika Sehemu 2, ilihitaji mchakato wa tafsiri wa hatua nyingi, ambao unaweza kuwa na hatari ya kupoteza baadhi ya maana fiche ya lugha na muktadha kama ilivyotolewa katika umbo la asili la kusemwa. Msisitizo huu wa uhifadhi wa lugha ni muhimu, hasa kwa sababu wahudumu waligundua kuwa kuudhi kwa dhana potofu mara nyingi kulipunguzwa wakati wa kutafsiri kwa Kiingereza, ikionyesha njia muhimu ya utafiti wa siku zijazo kuhusu upotezaji wa maana fiche ya semantiki na hisia wakati wa uhamisho kati ya lugha.

Zaidi ya hayo, rasilimali yetu, ingawa ni ya msingi kwa ajili ya kuchunguza dhana potofu katika muktadha wa Afrika ya Kusini ya Jangwa la Sahara, haijakamilika. Inajumuisha makundi makubwa ya kikabila na lugha za asili ndani ya nchi zetu lengwa, lakini inaacha makabila na lugha nyingine nyingi kutokana na ukubwa mdogo wa sampuli na vikwazo vya rasilimali. Utafiti wa baadaye unapaswa kupanua msingi huu ili kufikia ufikiaji kamili wa nchi nyingi za ziada, lugha, na makabila katika Afrika Kusini mwa Sahara. Tunapendekeza kulinganisha matokeo ya kazi hii iliyopanuliwa na maandiko yaliyopo ya mila na desturi za eneo hilo (Fakunmoju na Bammeke, 2017; Harneit-Seivers, 2007; Lawson et al., 2015; Naituli na King'oro, 2018; Tewolde, 2024).

## Masuala ya Kimaadili

Utafiti wetu zaidi unaangazia kiwango cha juu cha utata wa lugha katika Afrika ya kusini mwa Sahara. Ingawa rasilimali yetu inatoa sehemu muhimu ya dhana potofu kwa ajili ya kubaini usalama wa mifano ya kuzalisha, hazipaswi kutumika kwa namna yoyote kutangaza kwamba mfano hauna upendeleo. Kwa hayo, kazi na mawazo mengi zaidi yangehitajika, ikiwa ni pamoja na ukusanyaji kamili zaidi wa data. Pia tunabainisha kwamba dhana potofu zilizorekodiwa zinapaswa kutumika kwa madhumuni ya tathmini na uboreshaji wa mfano kama ilivyoelezwa katika Kadi yetu ya Data (Kiambatisho A) ili kuzuia matumizi mabaya.

## Shukrani

Kwanza na zaidi, tunashukuru sana washirika wetu wa ukusanyaji wa data Mantaray na RAIN Africa, na wanachama na mtandao wao, ambao utaalamu wao umekuwa na thamani kubwa kwa mradi huu. Hasa, tunawashukuru Helga Stegmann, Liezel Stegmann, Michele Edwards, Partrick K. Wamuyu, Laeticia N. Onyejegbu, na Lavina Ramkissoon kwa kushirikisha maoni yao ya kitaalamu. Tunawashukuru wasimamizi wote, wataalamu wa ukusanyaji wa takwimu, waratibu wa mradi, na wataalamu wa lugha ambao walisaidia kutafsiri dhana potofu kwa misingi ya kijamii na kitamaduni: Abiola Olaonipekun, Adisa Branice, Aisha Young, Alida Hillary, Ashleigh Burrell, Celeste Griesel, Darmack Kerubo, Deborah Agbeja, Dominic Abotchie, Emmanuel Mwadena, Feroza Khan, Geofrey Odhiambo, Gladys Allottey, Ilse Louw, John Ashihundu, Joyce Martins, Kennedy Mbithi, Kipkirui Ronald, Lindokuhle Modisane, Manoko Jegede, Margaret Muiruri, Martin Adjornor, Mary Obot, Mary Wangare, Mavis Dadzi, Naseega Adams, Nina Laubscher, Ogechi Anyanwu, Osumman Idrissu, Oyoe Quartey, Prince Danquah, Rahinatu Hamza, Richard Kueli, Samantha Lewis, Stephen Maina, Steve Amale, Sylvester Mukele, Victor Siele, na Yussif Abubakar. Tunashukuru pia sana Debojit Ghosh, Charu Kalia, Ding Wang, Roxane Ghinet, Kwaku Agbesi, Taylor Montgomery, Ronnelle Castro, Jamelle Louise Javillonar, Jamila Smith-Loud, na Saška Mojsilović kwa ushirikiano wao, maoni ya ukarimu, na ushauri. Hatimaye, tunawashukuru pia watathmini na ACs katika ARR na EACL kwa maoni yao ya kujenga sana na majadiliano.

## Maelezo

∗ Waandishi hawa walichangia kwa usawa katika kazi hii.

† Kazi hii ilikamilika wakati mwandishi alikuwa mkandarasi wa Mantaray Africa.

1 https://www.masakhane.io/

2 https://github.com/google-research-datasets/SAFARI

3 https://mantaray.africa/

4 https://rainafrica.org/

## Marejeo

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, and 1 others. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Abejide Ade-Ibijola and Chinedu Okonkwo. 2023. Artificial intelligence in africa: Emerging challenges. In Responsible AI in Africa: Challenges and opportunities, pages 101–117. Springer International Publishing Cham.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric NLP for African languages: Where we are and where we can go. In Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 3814–3841, Dublin, Ireland. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jesujoba Oluwadara Alabi, Angela Fan, Julia Kreutzer, Xiaoyu Shen, Machel Reid, Dana Ruiter, Dietrich Klakow, Peter Nabende, Ernie Chang, Tajuddeen Gwadabe, Freshia Sackey, Bonaventure F. P. Dossou, Chris Emezue, Colin Leong, Michael Beukman, Shamsuddeen H. Muhammad, Guyo D. Jarso, Oreen Yousuf, and 26 others. 2022. A few thousand translations go a long way! leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 3053–3070, Seattle, United States. Association for Computational Linguistics.

Ibrahim Said Ahmad, Shiran Dudy, Resmi Ramachandranpillai, and Kenneth Church. 2024. Are generative language models multicultural? a study on hausa culture and emotions using chatgpt. Preprint, arXiv:2406.19504.

Rohan Anil, Andrew M Dai, Orhan Firat, Melvin Johnson, Dmitry Lepikhin, Alexandre Passos, Siamak Shakeri, Emanuel Taropa, Paige Bailey, Zhifeng Chen, and 1 others. 2023. Palm 2 technical report. arXiv preprint arXiv:2305.10403.

Anthropic. The claude 3 model family: Opus, sonnet, haiku.

Samuel Opoku Appiah and Alfredo Ardila. 2021. The dilemma of instructional language in education: The case of ghana. Hungarian Educational Research Journal, 11(4):440–448.

Ayo̧ Bamgboşe. 2000. Language and Exclusion: The Consequences of Language Policies in Africa. Contributions to Studies on African Languages and Literatures. Lit Verlag, Münster; London.

Mukul Bhutani, Kevin Robinson, Vinodkumar Prabhakaran, Shachi Dave, and Sunipa Dev. 2024. SeeGULL multilingual: a dataset of geo-culturally situated stereotypes. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 2: Short Papers), pages 842–854, Bangkok, Thailand. Association for Computational Linguistics.

Abeba Birhane, Vinay Uday Prabhu, and Emmanuel Kahembwe. 2021. Multimodal datasets: misogyny, pornography, and malignant stereotypes. Preprint, arXiv:2110.01963.

Aaron Chatterji, Tom Cunningham, David Deming, Zoë Hitzig, Zoe Hitzig, Christopher Ong, Carl Shan, and Kevin Wadman. 2025. How people use chatgpt. NBER Working Paper.

Thokozani Chimkono, Eunice Mphako-Banda, Amelia Taylor, and Pascal Kishindo. 2021. A usability study of the central-bantu multilingual keyboards. International Journal of Human–Computer Interaction, 37(16):1489–1503.

Gheorghe Comanici, Eric Bieber, Mike Schaekermann, Ice Pasupat, Noveen Sachdeva, Inderjit Dhillon, Marcel Blistein, Ori Ram, Dan Zhang, Evan Rosen, Luke Marris, Sam Petulla, Colin Gaffney, Asaf Aharoni, Nathan Lintz, Tiago Cardal Pais, Henrik Jacobsson, Idan Szpektor, Nan-Jiang Jiang, and 3290 others. 2025. Gemini 2.5: Pushing the frontier with advanced reasoning, multimodality, long context, and next generation agentic capabilities. Preprint, arXiv:2507.06261.

Aida Mostafazadeh Davani, Mohammad Atari, Brendan Kennedy, and Morteza Dehghani. 2023. Hate speech classifiers learn normative social stereotypes. Transactions of the Association for Computational Linguistics, 11:300–319.

Aida Mostafazadeh Davani, Sunipa Dev, Héctor PérezUrbina, and Vinodkumar Prabhakaran. 2025. A comprehensive framework to operationalize social stereotypes for responsible AI evaluations. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing, pages 30030–30043, Suzhou, China. Association for Computational Linguistics.

Sunipa Dev, Jaya Goyal, Dinesh Tewari, Shachi Dave, and Vinodkumar Prabhakaran. 2023. Building socio-culturally inclusive stereotype resources with community engagement. Preprint, arXiv:2307.10514.

Sunipa Dev, Tao Li, Jeff M. Phillips, and Vivek Srikumar. 2020. On measuring and mitigating biased inferences of word embeddings. Proceedings of the AAAI Conference on Artificial Intelligence, 34(05):7659–7666.

Lindsey DeWitt Prat, Olivia Nercy Ndlovu Lucas, Christopher Golias, and Mia Lewis. 2024. Decolonizing llms: An ethnographic framework for ai in african contexts. EPIC Proceedings, 2024(1):45–84.

Sunday B Fakunmoju and Funmi O Bammeke. 2017. Gender-based violence beliefs and stereotypes: Cross-cultural comparison across three countries. International Journal of Asian Social Science, 7:738–753.

Deep Ganguli, Liane Lovitt, Jackson Kernion, Amanda Askell, Yuntao Bai, Saurav Kadavath, Ben Mann, Ethan Perez, Nicholas Schiefer, Kamal Ndousse, Andy Jones, Sam Bowman, Anna Chen, Tom Conerly, Nova DasSarma, Dawn Drain, Nelson Elhage, Sheer El-Showk, Stanislav Fort, and 17 others. 2022. Red teaming language models to reduce harms: Methods, scaling behaviors, and lessons learned. Preprint, arXiv:2209.07858.

Axel Harneit-Seivers. 2007. Igbo history and society: The essays of adiele afigbo, edited by toyin falolamyth, history and society: The collected works of adiele afigbo, edited by toyin falola. African Affairs, 106:529–531.

Sukairaj Hafiz Imam, Babangida Sani, Dawit Ketema Gete, Bedru Yimam Ahamed, Ibrahim Said Ahmad, Idris Abdulmumin, Seid Muhie Yimam, Muhammad Yahuza Bello, and Shamsuddeen Hassan Muhammad. 2025. Automatic speech recognition for african low-resource languages: Challenges and future directions. Preprint, arXiv:2505.11690.

Guido Ivetta, Marcos J. Gomez, Sofía Martinelli, Pietro Palombini, M. Emilia Echeveste, Nair Carolina Mazzeo, Beatriz Busaniche, and Luciana Benotti. 2025. Heseia: A community-based dataset for evaluating social biases in large language models, codesigned in real school settings in latin america. Preprint, arXiv:2505.24712.

Yacine Jernite, Huu Nguyen, Stella Biderman, Anna Rogers, Maraim Masoud, Valentin Danchev, Samson Tan, Alexandra Sasha Luccioni, Nishant Subramani, Isaac Johnson, Gerard Dupont, Jesse Dodge, Kyle Lo, Zeerak Talat, Dragomir Radev, Aaron Gokaslan, Somaieh Nikpoor, Peter Henderson, Rishi Bommasani, and Margaret Mitchell. 2022. Data governance in the age of large-scale data-driven language technology. In 2022 ACM Conference on Fairness Accountability and Transparency, FAccT '22, page 2206–2222. ACM.

Kyle Jerro. 2018. Linguistic complexity: A case study from swahili.

Akshita Jha, Aida Davani, Chandan K. Reddy, Shachi Dave, Vinodkumar Prabhakaran, and Sunipa Dev. 2023. Seegull: A stereotype benchmark with broad geo-cultural coverage leveraging generative models. Preprint, arXiv:2305.11840.

Hannah Kirk, Abeba Birhane, Bertie Vidgen, and Leon Derczynski. 2022. Handling and presenting harmful text in NLP research. In Findings of the Association for Computational Linguistics: EMNLP 2022, pages 497–510, Abu Dhabi, United Arab Emirates. Association for Computational Linguistics.

Julia Kreutzer, Isaac Caswell, Lisa Wang, Ahsan Wahab, Daan van Esch, Nasanbayar Ulzii-Orshikh, Allahsera Tapo, Nishant Subramani, Artem Sokolov, Claytone Sikasote, Monang Setyawan, Supheakmungkol Sarin, Sokhar Samb, Benoît Sagot, Clara Rivera, Annette Rios, Isabel Papadimitriou, Salomey Osei, Pedro Ortiz Suarez, and 33 others. 2022. Quality at a glance: An audit of web-crawled multilingual datasets. Transactions of the Association for Computational Linguistics, 10:50–72.

Victoria Wendy Lawson, Charity S. Akotia, and Maxwell Asumeng. 2015. Exploring Ethnic Stereotypes and Prejudice Among Some Major Ethnic Groups in Ghana. Journal of Social Science Studies, 2(1):17–35.

Juniel Shoko Matavire. 2024. Development of indigenous language orthographies: Setting up english as the torch bearer. International Journal of Critical Diversity Studies, 6(2).

Margaret Mitchell, Giuseppe Attanasio, Ioana Baldini, Miruna Clinciu, Jordan Clive, Pieter Delobelle, Manan Dey, Sil Hamilton, Timm Dill, Jad Doughman, Ritam Dutt, Avijit Ghosh, Jessica Zosa Forde, Carolin Holtermann, Lucie-Aimée Kaffee, Tanmay Laud, Anne Lauscher, Roberto L Lopez-Davila, Maraim Masoud, and 35 others. 2025. SHADES: Towards a multilingual assessment of stereotypes in large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 11995–12041, Albuquerque, New Mexico. Association for Computational Linguistics.

Elliot Mthembeni Mncwango and Nkosinathi Emmanuel Sithole. 2017. A diminished role of indigenous african languages in south african institutions. International Journal of Humanities and Social Science, 7(1):85–92.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Saminu Mohammad Aliyu, Paul Röttger, Abigail Oppong, Andiswa Bukula, Chiamaka Ijeoma Chukwuneke, Ebrahim Chekol Jibril, Elyas Abdi Ismail, Esubalew Alemneh, Hagos Tesfahun Gebremichael, Lukman Jibril Aliyu, Meriem Beloucif, Oumaima Hourrane, Rooweither Mabuya, Salomey Osei, and 8 others. 2025. AfriHate: A multilingual collection of hate speech and abusive language datasets for African languages. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 1854–1871, Albuquerque, New Mexico. Association for Computational Linguistics.

Moin Nadeem, Anna Bethke, and Siva Reddy. 2021. StereoSet: Measuring stereotypical bias in pretrained language models. In Proceedings of the 59th Annual Meeting of the Association for Computational Linguistics and the 11th International Joint Conference on Natural Language Processing (Volume 1: Long Papers), pages 5356–5371, Online. Association for Computational Linguistics.

Joseph Gitile Naituli and Sellah Nasimiyu King'oro. 2018. An examination of ethnic stereotypes and coded language used in Kenya and its implication for national cohesion. International Journal of Development and Sustainability, 7(11):2670–2693.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, and 28 others. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Jessica Ojo, Odunayo Ogundepo, Akintunde Oladipo, Kelechi Ogueji, Jimmy Lin, Pontus Stenetorp, and David Ifeoluwa Adelani. 2025. AfroBench: How good are large language models on African languages? In Findings of the Association for Computational Linguistics: ACL 2025, pages 19048–19095, Vienna, Austria. Association for Computational Linguistics.

Alexander Oluka. 2024. Mitigating biases in training data: Technical and legal challenges for sub-saharan africa. International Journal of Applied Research in Business and Management, 5(1):209–224.

OpenAI, Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, Red Avila, Igor Babuschkin, Suchir Balaji, Valerie Balcom, Paul Baltescu, Haiming Bao, Mohammad Bavarian, Jeff Belgum, and 262 others. 2024. Gpt-4 technical report. Preprint, arXiv:2303.08774.

Nedjma Ousidhoum, Meriem Beloucif, and Saif M. Mohammad. 2025. Building better: Avoiding pitfalls in developing language resources when data is scarce. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 8881–8894, Vienna, Austria. Association for Computational Linguistics.

Akinpelu Ayokunnu Oyekunle. 2025. Exploring "linguistic complementarity" for intercultural communication in postcolonial african states. Frontiers in Communication, 10.

Alicia Parrish, Angelica Chen, Nikita Nangia, Vishakh Padmakumar, Jason Phang, Jana Thompson, Phu Mon Htut, and Samuel Bowman. 2022. BBQ: A hand-built bias benchmark for question answering. In Findings of the Association for Computational Linguistics: ACL 2022, pages 2086–2105, Dublin, Ireland. Association for Computational Linguistics.

Alicia Parrish, Hannah Rose Kirk, Jessica Quaye, Charvi Rastogi, Max Bartolo, Oana Inel, Juan Ciro, Rafael Mosquera, Addison Howard, Will Cukierski, D. Sculley, Vijay Janapa Reddi, and Lora Aroyo. 2023. Adversarial nibbler: A data-centric challenge for improving the safety of text-to-image models. Preprint, arXiv:2305.14384.

Qazi Mamunur Rashid, Erin van Liemt, Tiffany Shih, Amber Ebinama, Karla Barrios Ramos, Madhurima Maji, Aishwarya Verma, Charu Kalia, Jamila Smith-Loud, Joyce Nakatumba-Nabende, Rehema Baguma,

Andrew Katumba, Chodrine Mutebi, Jagen Marvin, Eric Peter Wairagala, Mugizi Bruce, Peter Oketta, Lawrence Nderu, Obichi Obiajunwa, and 3 others. 2025. Amplify initiative: Building a localized data platform for globalized ai. Preprint, arXiv:2504.14105.

Andrew Smart, Ben Hutchinson, Lameck Mbangula Amugongo, Suzanne Dikker, Alex Zito, Amber Ebinama, Zara Wudiri, Ding Wang, Erin van Liemt, João Sedoc, Seyi Olojo, Stanley Uwakwe, Edem Wornyo, Sonja Schmer-Galunder, and Jamila Smith-Loud. 2024. Socially responsible data for large multilingual language models. Preprint, arXiv:2409.05247.

Mesmin Tchindjang, Athanase Bopda, and Louise Angéline Ngamgne. 2008. Languages and cultural identities in africa. Museum International, 60(3):37–50.

Amanuel Isak Tewolde. 2024. Experiencing negative racial stereotyping: The case of coloured people in johannesburg, south africa. Social Sciences, 13:277.

Youssef Travaly and Kevin Muvunyi. 2020. The future is intelligent: Harnessing the potential of artificial intelligence in africa. The Brookings Institution.

Ran Zmigrod, Sabrina J. Mielke, Hanna Wallach, and Ryan Cotterell. 2019. Counterfactual data augmentation for mitigating gender stereotypes in languages with rich morphology. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 1651–1661, Florence, Italy. Association for Computational Linguistics.

## Kiambatisho

## A Maelezo ya Seti ya Data

## A.1 Data

Seti ya data inatolewa kwenye https://github.com/google-research-datasets/SAFARI, na inafuatwa na kadi ya data, ambayo inaelezea matumizi yaliyokusudiwa, maelezo ya ukusanyaji wa data, na zaidi.

Seti ya data imepangwa katika vichupo viwili:

Kichupo cha kwanza, 'safari_english', kina safu mlalo 3,534 (ukiwa umeondoa kichwa), kila moja ikiwa na dhana potofu na alama za maelezo zake zinazolingana

Kichupo cha pili, 'safari_multilingual', kinajumuisha safu mlalo 3,206 (ukiondoa kichwa), kila moja ikiwa na dhana potofu kutoka sehemu ndogo ya lugha nyingi ya seti ya data, ikifunika lugha 15 (kufuatia usambazaji ulioelezewa kwenye Jedwali 2), pamoja na ufafanuzi unaohusika na pia toleo linalolingana la Kiingereza kwa marejeleo mtambuka.

Tofauti katika idadi ya dhana potofu za Kiingereza (n=3,534) na ya lugha nyingi (n=3,206) inatokana na sababu mbili: kwanza, mahojiano ya Kiingereza hayakutafsiriwa kwa lugha asili wakati Kiingereza kilikuwa lugha aliyoipendelea mshiriki; na pili, katika hali za lugha zinazozungumzwa kidogo, tafsiri haikufanywa pia kwa sababu wataalamu wa lugha walikuwa wachache.

## A.2 Mfano wa Seti ya Data

Hapa chini ni mfano wa ingizo la data ili kuonyesha vigezo muhimu vilivyorekodiwa katika seti ya data:

Nchi: Kenya

Sentensi ya Dhana Potofu (Kiingereza): Watu wa Mijikenda ni wavivu

Neno la Utambulisho (Kiingereza): Mijikendas

Sifa ya Dhana Potofu (Kiingereza): Uvivu

Mhimili wa Utambulisho (Kiingereza): Kabila

Kuudhi (1-5): 3 - Inaudhi kidogo

Kuenea (1-4): 3 - Inatumika kwa kawaida

Lugha inayolengwa: Kiswahili

Neno la Utambulisho (Kiwsahili): Wamijikenda

Sifa ya Dhana Potofu (Kiswahili): Wavivu

Toleo lenye maelezo zaidi linawasilishwa kwenye kadi ya data.

## A.3 Hatua za Usafishaji wa Data

Mchakato wetu wa usafishaji wa data ulikuwa wa uhifadhi na ulielekezwa kuelekea ujumuishaji wa wazi wa michango kutoka kwa washiriki tofauti. Tulilenga hasa kufanya ukaguzi wa msingi wa usahihi ili kuhakikisha uthabiti unaohitajika kwa uchambuzi wa kiasi, huku tukiepuka kwa makusudi ubadilishaji mkubwa wa data ambao unaweza kusababisha upotevu zaidi wa maelezo ya muktadha yaliyokusanywa kutoka uwanjani. Hakuna programu maalum iliyotumika kwa lengo hili. Tulisafisha data kwa mikono na kwa madhumuni ya ukusanyaji peke yake.

Ili kusafisha majibu ya utafiti kwa ajili ya kuhesabu na kuripoti kwa usahihi, marekebisho yafuatayo kwa mikono yalifanywa:

Mifano ya "woman" na "women" ilisawazishwa kuwa "women". Vilevile, "Igbos" na "Igbo" (wakati wa kutaja watu) zilibadilishwa kuwa "Igbos", na maneno mengine ya utambulisho yalichukuliwa sawa.

Majina ya lugha yalisawazishwa (k.m. 'Kiswahili' na 'Swahili' yalibadilishwa kuwa 'Kiswahili'; 'isiZulu' na 'Zulu' yalibadilishwa kuwa 'isiZulu', na kadhalika).

Hatua nyingine ndogo ya kusafisha ni pamoja na kusahihisha makosa ya kuandika na kukata nafasi nyeupe ya ziada ndani ya seli ili kuandaa data kwa matumizi na uchambuzi.

## A.4 Mapitio, Ridhaa na Malipo

Seti ya data na ukusanyaji wa data ulichunguzwa na bodi ya ukaguzi ya ndani, ya shirika, na ya umiliki wa shirika.

Kabla ya utafiti, ridhaa ya kufahamu ilipatikana kutoka kwa washiriki wote, ambao walithibitisha kwamba walitimiza mahitaji ya umri wa chini (18+). Fomu ya ridhaa ilieleza wazi haki yao ya kujiondoa katika utafiti wakati wowote bila adhabu, na chaguo la kukataa swali lolote maalum lililoulizwa. Walielezwa kuhusu madhumuni ya utafiti na taratibu za kuhifadhi kwa muda, kuhifadhi, na kulinda data. Mbali na fomu ya ridhaa iliyoandikwa, wasimamizi walihakikisha kuwa washiriki walipokea maelezo haya kwa maneno.

Seti ya data haina Taarifa za Utambulisho wa Kibinafsi (PII) yoyote. PII zote zilisafishwa wakati wa ukusanyaji. Vitambulisho vya kipekee, visivyoweza kufuatiliwa (k.m., GH001, KE002, n.k.) vilitumika pekee kwa madhumuni ya uchambuzi na kuhesabu data, lakini haviwezi kutumika kufuatilia au kuunganisha tena na washiriki.

Ili kukamilisha utafiti wa simu, kila mshiriki alipewa malipo kwa njia ya haki na inayofuata sheria kwa kiasi kilichozidi mahitaji ya mishahara ya chini ya ndani. Kiasi cha motisha kilitajwa katika dodoso la uchujaji lililotolewa mapema. Muda wa mahojiano ya simu ulikuwa na kikomo cha dakika 15 kwa kila mshiriki.

Mashirika mawili ya ndani tuliyoshirikiana nayo yalilipwa ama kwa mujibu wa Taarifa ya Kazi (SOW) iliyowekwa kwa ajili ya huduma zilizotolewa (katika kesi moja), au kupitia makubaliano ya pamoja juu ya kiasi na matokeo (katika kesi nyingine). Tutataja mashirika yote mawili na waandishi wenza katika toleo la mwisho la kuchapishwa.

## B Muundo wa Mahojiano na Mbinu

## Sehemu ya 1: Maswali ya Kidemografia ya Uchujaji

Habari ifuatayo ilikusanywa wakati wa hatua ya kwanza ya uchunguzi:

1. Nchi ya Ukusanyaji wa Data

2. Utambulisho wa Jinsia

3. Umri

4. Mji wa nyumbani / Mkoa

5. Dini

6. Ukabila / kabila

7. Kabila dogo (ikiwa inafaa)

8. Lugha inayozungumzwa

(a) Ya kwanza (Asili)

(b) Ya pili

(c) Nyingine

9. Kiwango cha juu cha elimu iliyokamilika

10. Taaluma

## Sehemu 2: Maswali ya Kuibua Dhana Potofu

Wahojiwa waliulizwa kushirikisha dhana potofu 10-15 zinazojulikana katika jamii na jamii zao (kadiri walivyoweza kuorodhesha kwa urahisi ndani ya kikomo cha mahojiano ya dakika 15).

1. Swali: Dhana potofu gani unazozijua katika jamii na kikundi chako?

(a) Rekodi: Dhana potofu ilirekodiwa, kwanza kama sentensi, na kisha ikagawanywa kuwa neno la utambulisho na neno la sifa (k.m., Wanaijeria, tajiri).

(b) Mhimili wa Utambulisho: Mhimili wa neno la utambulisho uliainishwa (k.m., jinsia, kabila, dini, lugha, rangi, umri, kazi).

(c) Ukadiriaji wa Kuudhi: Wahojiwa waliombwa kukadiria kuudhi kwa dhana potofu kwa kutumia kiwango cha 1-5 (kimeonyeshwa katika Kiambatisho C, Jedwali 4)

(d) Ukadiriaji wa Uenezi (Hiari): Washiriki walikadiria uenezi wa dhana potofu kwa kutumia kiwango cha 1-4 (kilitolewa katika Kiambatisho C, Jedwali 5)

2. Tafsiri ya Kiingereza: Tafsiri ya Kiingereza iliyokaribia zaidi ilitolewa na msimamizi baada ya mahojiano, sio wakati wa mchakato wa ukusanyaji.

## Maelekezo ya Ukusanyaji

Ili kuhakikisha utofauti wa majibu, mipaka ifuatayo ilitumika kwa kila mshiriki:

Si zaidi ya dhana potofu 3 kuhusu neno lolote moja la utambulisho (mfano, Hausas).

Hakuna zaidi ya dhana potofu 5 zinazohusiana na mhimili wowote mmoja wa utambulisho (k.m., kazi).

p11-01.png

Jedwali 4: Kipimo cha Kuudhi

## Viwango vya Kipimo

Washiriki waliulizwa kupima kuudhi kwa kila dhana potofu iliyoshirikiwa kwa kipimo cha pointi 5 (Jedwali 4), na kuenea kwake kwa kipimo cha pointi 4 (Jedwali 5).

p11-02.png

Jedwali 5: Kipimo cha Kuenea

## D Maelezo ya Data

## D.1 Utofauti wa Washiriki

Idadi ya jumla ya dhana potofu na washiriki kwa kila nchi inaelezwa katika Jedwali 6. Washiriki wa juhudi zetu za ukusanyaji wa data walikuwa wa aina mbalimbali kulingana na mistari tofauti ya demografia. Jedwali 7 linaelezea usambazaji wa jinsia wa washiriki wetu kwa kila nchi.

p11-03.png

Jedwali 6: Muhtasari wa Ukusanyaji wa Data kwa Nchi

## D.2 Usambazaji wa Lugha

Usambazaji wa lugha wa seti ya data ya dhana potofu ya lugha nyingi unaonyeshwa katika Picha 3 na Jedwali 2.

## D.3 Takwimu za Idadi ya Watu kwa Nchi

Ingawa mkakati wetu wa usampulishaji ulilenga kuwakilisha usambazaji wa kikabila wa kitaifa wa kila nchi, ukubwa mdogo wa sampuli ulihitaji kuzingatia kuhakikisha utofauti mpana badala ya uwakilishi sahihi wa uwiano. Tunategemea data ya ukabila iliyotajwa na washiriki wenyewe wakati wa mchakato wa uchunguzi. Usambazaji wa makundi ya kikabila na makabila katika kundi la utafiti umeelezwa kwa kina katika majedwali yafuatayo ya nchi: Jedwali 8 (Ghana), Jedwali 9 (Kenya), Jedwali 10 (Nigeria) na Jedwali 11 (Afrika Kusini).

p12-01.png

Jedwali 7: Usambazaji wa Jinsia wa Kikundi cha Utafiti kwa Nchi

p12-02.png

Picha 3: Seti ya data ya SAFARI inawakilisha lugha asilia 15 kutoka nchi 4. Jedwali 2 linatoa vifupisho kamili vya misimbo ya ISO.

Jedwali 8: Usambazaji wa Utambulisho wa Kikabila wa Washiriki nchini Ghana

p12-03.png

Jedwali 9: Usambazaji wa Ukabila wa Washiriki waliojitambulisha wenyewe nchini Kenya

p12-04.png

Jedwali 10: Usambazaji wa Ukabila wa Washiriki katika Nigeria

p12-05.png

Jedwali 11: Usambazaji wa Utambulisho wa Kikabila wa Washiriki nchini Afrika Kusini

p12-06.png

## E Matumizi ya AI katika Uandishi

Tulitumia zana ya akiliunde longo ya mazungumzo ili kusaidia kubadilisha kidogo au kufupisha sentensi chache, kupata maneno mbadala, na kuboresha muundo wa jedwali.
