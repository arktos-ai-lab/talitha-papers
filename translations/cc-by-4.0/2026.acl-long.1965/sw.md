> Machine translation (sw) of "The African Languages Lab: A Collaborative Approach to Advancing Low-Resource African NLP" by Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel, https://aclanthology.org/2026.acl-long.1965/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Maabara ya Lugha za Afrika: Mbinu Shirikishi ya Kuendeleza NLP ya Lugha za Afrika zenye Rasilimali Chache

Sheriff Issaka, Keyi Wang, Yinka Ajibola, Oluwatumininu Samuel-Ipaye, Zhaoyi Zhang, Nicte Aguillon Jimenez, Evans Kofi Agyei, Abraham Lin, Rohan Ramachandran, Sadick Abdul Mumin, Faith Nchifor, Mohammed Shuraim Issah, Erick Rosas Gonzalez, Lieqi Liu, Sylvester Kpei, Jemimah Kusi Osei, Carlene Ajeneza, Persis Boateng, Prisca Adwoa Dufie Yeboah, Saadia Gabriel

**Taasisi**  
Sheriff Issaka1  
Keyi Wang2  
Yinka Ajibola3  
Oluwatumininu Samuel-Ipaye3  
Zhaoyi Zhang3  
Nicte Aguillon Jimenez3  
Evans Kofi Agyei4  
Abraham Lin5  
Rohan Ramachandran3  
Sadick Abdul Mumin7  
Faith Nchifor3  
Mohammed Shuraim6  
Erick Rosas Gonzalez1  
Lieqi Liu1  
Sylvester Kpei8  
Jemimah Osei8  
Carlene Ajeneza3  
Persis Boateng9  
Prisca Adwoa Dufie Yeboah10  
Saadia Gabriel1  
1University of California, Los Angeles  
2Georgia Institute of Technology  
3University of Wisconsin - Madison  
4University of Cape Coast  
5Carleton University  
6Stetson University  
7Northwestern University in Qatar  
8Cornell University  
9Soka University of America  
10Columbia University  


## Muhtasari

Licha ya kuwakilisha karibu theluthi moja ya lugha za dunia, lugha za Afrika bado hazihudumiwi vya kutosha na teknolojia za kisasa za NLP, huku 88% zikiorodheshwa kuwa zimepuuzwa sana au hazizingatiwi kabisa katika isimu kompyuta. Tunawasilisha Maabara ya Lugha za Afrika (All Lab), mpango wa utafiti wa kina unaoshughulikia pengo hili la kiteknolojia kupitia ukusanyaji wa data wa kimfumo, uundaji wa modeli, na uchambuzi wa kitaalamu. Michango yetu inajumuisha: (1) mfumo wa ukusanyaji wa data unaodhibitiwa kwa ubora, unaozalisha seti kubwa zaidi ya data iliyothibitishwa ya usemi na maandishi ya multimodal ya Afrika inayojumuisha lugha 40 ikiwa na vipashio msingi vya maandishi bilioni 19 na saa 12,628 za data ya usemi iliyolinganishwa; (2) uthibitisho wa kina wa kimajaribio unaoonyesha kuwa hata modeli za kiwango cha wastani, zinaporekebishwa kwa data ya lugha iliyolengwa, hupata maboresho makubwa juu ya baseline zisizofunzwa, zikipata wastani wa +23.69 ChrF++, +0.33 COMET, na +15.34 BLEU pointi katika lugha 31 zilizotathminiwa; na (3) uchambuzi linganishi dhidi ya Google Translate ambapo modeli yenye vigezo bilioni 1 ililingana au kuzidi mfumo wa kibiashara katika lugha kadhaa zikiwemo Kiyoruba na Kitwi, ikifichua kuwa uhaba wa data, badala ya ukubwa wa modeli, ndio kikwazo kikuu kwa NLP ya lugha yenye rasilimali chache, na kupendekeza kuwa uundaji wa seti za data wa kimfumo unatoa faida kubwa kwa lugha zenye rasilimali chache.

## 1 Utangulizi

Ahadi ya akili unde (AI) na uchakataji wa lugha asilia (NLP) ya kuleta demokrasia katika upatikanaji wa habari bado haijatimizwa kwa mabilioni ya wazungumzaji duniani kote. Miongoni mwa takriban lugha 7,000 zinazozungumzwa duniani, chini ya 20 hupokea uangalizi wa kutosha katika utafiti wa NLP (Magueresse et al., 2020). Kutengwa huku kiteknolojia huathiri hasa lugha zenye rasilimali chache (LRLs). Bila ufafanuzi uliowekwa wazi, LRLs ni lugha zilizopo pembezoni mwa mageuzi ya kidijitali, zikibainishwa na mapungufu matatu muhimu: (1) uhaba wa korasi zinazosomeka kwa mashine, (2) teknolojia chache za kompyuta zilizobinafsishwa na modeli za lugha zilizofunzwa, na (3) uwakilishi duni katika jumuiya za utafiti za kimataifa (Magueresse et al., 2020; Nigatu et al., 2024; Issaka et al., 2026). Ingawa mara nyingi zinahudumia idadi kubwa ya wazungumzaji, lugha hizi zinakabiliwa na changamoto kubwa katika kushiriki kikamilifu katika uchumi wa habari unaoendeshwa na AI.

Kwa Afrika, ukubwa wa mgogoro huu ni wa kushangaza: zaidi ya lugha 2,000 zinazungumzwa kote barani Afrika (karibu theluthi moja ya lugha zote duniani). Hata hivyo, asilimia 88 ya kushangaza ya lugha za Afrika 'haziwakilishwi vya kutosha' au 'zimepuuzwa kabisa' katika isimu ya kikompyuta (Joshi et al., 2020). Kama inavyoonyeshwa katika Kielelezo 1, takriban lugha za Afrika 814 ziko hatarini kutoweka. Nchi kama Nigeria, Kamerun, na Ivory Coast zina lugha 171, 75, na 65 zinazokabiliwa na tishio kubwa. Kutengwa huku kuna madhara makubwa, kuanzia matokeo duni ya kielimu na kiafya hadi kuzuia ushiriki kamili katika uchumi wa kidijitali (Laitin et al., 2019; Gessler na von der Wense, 2024).

Tatizo hili linachangiwa na uwakilishi mdogo sana katika jumuiya ya utafiti ya NLP duniani. Uchambuzi wetu wa kutaja lugha 10 za kimataifa dhidi ya lugha 10 za Afrika katika hifadhidata kuu za kitaaluma unaonyesha ukosefu mkubwa wa usawa. Kwa wastani, kwa kila makala inayojadili lugha za Afrika katika miktadha ya LLM ya lugha nyingi, kuna makala 20 kuhusu lugha za kimataifa katika Google Scholar (GS), 23 katika COnnecting REpositories (CORE), 34 katika arXiv, na 70 katika The Institute of Electrical and Electronics Engineers (IEEE) (Jedwali 1 na Jedwali 4 katika Kiambatisho). Pengo hili la uwakilishi la mara 20-70 huimarisha mzunguko unaojirudia wa kutengwa ambapo umakini mdogo wa utafiti husababisha usaidizi duni wa kiteknolojia, ambao nao hukatisha tamaa uwekezaji zaidi wa utafiti.

Kwa kuchangia juhudi pana za kuziba pengo hili la kimfumo la kiteknolojia, kupitia ukusanyaji wa data wa kimfumo, uundaji wa modeli, na uchambuzi thabiti wa kitaalamu, tunawasilisha African Languages Lab (All Lab), mpango wa utafiti unaoonyesha kwamba kutengwa kiteknolojia kwa lugha za Afrika, ingawa ni kubwa, si sugu. Kazi yetu inatoa michango mitatu ya msingi:

1. Mfumo wa uratibu wa data uliodhibitiwa kwa ubora unaotoa seti ya data ya Afrika ya multimodal iliyothibitishwa na kubwa zaidi kufikia sasa, inayojumuisha lugha 40 ikiwa na vipashio msingi vya maandishi bilioni 19 na saa 12,628 za data ya sauti iliyolinganishwa. Imejengwa kwenye jukwaa letu la "All Voices", suluhisho pekee la kwanza kwa simu ya mkononi lililoundwa mahsusi kwa ukusanyaji wa data wa moja kwa moja wa lugha yenye rasilimali chache bila upatanishi wa Kiingereza. Miundombinu hii inaweka msingi unaoweza kuigwa kwa LRL kwa kiwango kikubwa.

2. Ushahidi wa kitaalamu kwamba uundaji wa seti ya data unaolengwa huchochea mafanikio makubwa ya tafsiri, huku modeli zilizorekebishwa kwa mafunzo zaidi zikifikia maboresho ya wastani ya +23.69 ChrF++, +0.33 COMET, na +15.34 pointi za BLEU katika lugha 31 zilizotathminiwa. Muhimu zaidi, hata lugha zenye uhaba mkubwa wa rasilimali zisizo na uwezo wowote wa awali wa kutafsiri hunufaika kwa kiasi kikubwa kutokana na mbinu hii, ikionyesha kwamba mbinu hiyo inajumlisha katika mandhari mbalimbali ya lugha za Afrika.

3. Uchanganuzi linganishi kati ya modeli zetu na Google Translate ambao unaonyesha kwamba uhaba wa data, badala ya ukubwa wa modeli, ndio kikwazo kikuu kwa NLP ya rasilimali chache. Modeli yenye vigezo bilioni 1 inalingana au kuzidi mfumo wa kibiashara katika lugha kadhaa, ikiwemo Kiyoruba na Kitwi, ikipendekeza kwamba uundaji wa seti ya data kwa utaratibu unatoa faida kubwa hasa pale ambapo hitaji ni kubwa zaidi.

p02-01.png

Kielelezo 1: Idadi ya lugha zilizo hatarini kutoweka katika kila nchi ya Afrika, ambapo kivuli cheusi zaidi kinaonyesha idadi kubwa zaidi ya lugha zilizo hatarini.

## 2 Kazi Zinazohusiana

Mandhari ya utafiti wa NLP ya Kiafrika imeibuka kupitia mikondo mitatu iliyounganishwa: mipango inayoendeshwa na jamii, maendeleo katika uundaji wa modeli ya lugha nyingi, na uundaji wa mifumo ya tathmini. Tunachunguza jinsi juhudi hizi zimeunda uwezo wa sasa na kutambua mapengo ambayo kazi yetu inashughulikia.

## 2.1 Mipango ya Utafiti Inayoendeshwa na Jamii

Uendelezaji wa NLP ya Kiafrika umeundwa na juhudi za kijamii na za kitaasisi zinazosaidiana. Masakhane, shirika linalojumuisha zaidi ya wanachama 3,000 wa Slack, linatoa mfano wa utafiti wenye mafanikio unaoongozwa na jamii na linaonyesha kuwa mbinu shirikishi zinaweza kuzalisha seti za data na modeli za ubora wa juu (Orife et al., 2020). Kukamilisha kazi hii, mradi wa "Breaking the Unwritten Language Barrier" unashughulikia changamoto mahususi kwa lugha zisizoandikwa na zisizo na nyaraka za kutosha (Adda et al., 2016). Kazi yao kuhusu lugha kama vile Basaa, Myene, na Embosi imeanzisha mbinu za kimethodolojia za utambuzi wa usemi katika LRL.

p03-01.png

Jedwali la 1: Uchambuzi wa kiasi cha machapisho ukilinganisha lugha 10 kuu za kimataifa dhidi ya lugha 10 kuu za Afrika katika hifadhidata kuu za kitaaluma (2020-2024). Tofauti hiyo inaonyesha uwakilishi pungufu wa mara 20-70 wa lugha za Afrika katika utafiti wa isimu kompyuta.

Juhudi hizi za kijamii zimeungwa mkono na mipango ya kitaasisi inayotoa miundombinu muhimu. Mfuko wa Lacuna umewezesha uundaji wa seti za data (Rathi et al., 2023), wakati mradi wa Meta wa No Language Left Behind umechangia ubunifu wa kiusanifu kwa modeli za lugha nyingi kwa kiwango kikubwa (Team et al., 2022). Msaada wa ziada wa miundombinu umetoka kwa mradi wa Mozilla wa Common Voice (Ardila et al., 2020) kwa rasilimali za usemi na Mpango wa Lugha za Afrika wa AI4D (Siminyu et al., 2021) kwa uundaji wa vigezo. Deep Learning Indaba imechangia katika ujenzi wa uwezo wa utafiti kupitia mikutano yake, wakati majukwaa kama Lanfrica yameboresha ugunduzi wa rasilimali na ushirikishaji wa utafiti kote barani (Emezue and Dossou, 2020).

## 2.2 Maendeleo katika NLP ya Lugha Nyingi za Afrika

Mageuzi ya LLM za lugha nyingi yameonyesha maendeleo thabiti katika ufunikaji wa lugha na uwezo. Mbinu za awali kama mBERT (Muller et al., 2021) na XLM-R (Conneau et al., 2020) zilianzisha viwango vya awali, zikisaidia takriban lugha 100 kila moja. Maendeleo yaliyofuata yalijumuisha modeli zilizolenga zaidi kama mBART (Liu et al., 2020), mT5 (Xue et al., 2021), na XGLM (Ersoy et al., 2023), ambazo zilibadilishana ufunikaji mpana wa lugha kwa utendaji bora kwenye seti maalum za lugha. Ujio wa LLM kubwa ulipanua zaidi uwezo huu, huku modeli kama GPT-3, mGPT (Shliazhko et al., 2024), na BLOOM (Workshop et al., 2022) zikisaidia idadi tofauti za lugha za Afrika. Pia, Glot500-m (Imani et al., 2023) inapanua usaidizi hadi lugha 511 na modeli za SERENGETI na Cheetah zinasaidia takriban lugha 517 za Afrika (Adebara et al., 2023, 2024). Maendeleo ya ziada yametoka kwa modeli ya Aya, ambayo inaonyesha uwezo wa kufuata maelekezo katika lugha 101 (Üstün et al., 2024), na modeli maalum kama AfroLM, ambayo inalenga lugha 23 za Afrika (Dossou et al., 2022).

Ingawa hazijafunzwa mahususi katika lugha za Afrika, LLM zinazolenga Kiingereza kama GPT-4 (Achiam et al., 2023), Gemini (Team et al., 2023), na Llama (Wendler et al., 2024) zimeonyesha uwezo wa kushughulikia baadhi ya lugha za Afrika (Robinson et al., 2023; Ojo et al., 2024; Zhu et al., 2024; Dong et al., 2024), ingawa utendaji wao kwa ujumla haulingani na ule wa modeli maalum, jambo linalosisitiza hitaji la rasilimali na usanifu maalum.

## 2.3 Vigezo na Mifumo ya Tathmini

Uundaji wa mifumo ya tathmini umewezesha upimaji wa maendeleo wa kimfumo katika NLP ya Afrika katika nyanja mbalimbali za kazi. MasakhaNER hutoa seti za data za NER kwa lugha 10 (Adelani et al., 2021), AfriSenti inatoa vigezo vya uchambuzi wa hisia katika lugha 14 (Muhammad et al., 2023), na AFROMT inaanzisha vigezo sanifu vya tafsiri kwa lugha 8 (Reid et al., 2021). IrokoBench inaunganisha tathmini katika makisio ya lugha asilia, hoja za kihisabati, na QA ya chaguo-nyingi katika lugha 17 za Afrika (Adelani et al., 2025).

Rasilimali za tathmini zenye kulenga zaidi zinajumuisha NaijaSenti kwa lugha za Nigeria (Muhammad et al., 2022) na Kencorpus kwa lugha za Kenya (Wanjawa et al., 2023). Mifumo hii inayolenga Afrika inakamilisha mipango mipana kama vile FLORES200 (Team et al., 2022), Seti ya Data ya Aya (Singh et al., 2024b), na Global-MMLU (Singh et al., 2024a).

Licha ya maendeleo na mafanikio haya, changamoto kubwa zimesalia katika utafiti wa NLP ya Afrika (Adebara and Abdul-Mageed, 2022; Issaka et al., 2024). Kazi yetu inajengwa juu ya misingi hii huku ikishughulikia vikwazo kadhaa muhimu katika mbinu zilizopo, kama vile uratibu thabiti wa timu, uhamishaji wa maarifa kati ya mipango, uondoaji wa marudio ya juhudi, na ukuzaji wa makusudi wa seti za ujuzi.

## 3 Mbinu

## 3.1 Seti za Data

Jukwaa la All Voices Ili kushughulikia changamoto ya msingi ya uhaba wa data katika lugha za Afrika, tulitengeneza All Voices, jukwaa linalotanguliza simu ya mkononi ambalo ndilo suluhisho pekee lililoundwa mahsusi kwa ajili ya ukusanyaji wa data katika LRL yoyote (sio lugha za Afrika pekee). Mbinu bunifu ya jukwaa hili inawezesha tafsiri ya moja kwa moja kati ya LRL bila kuhitaji Kiingereza kama mpatanishi, ikishughulikia pengo muhimu katika miundombinu iliyopo ya ukusanyaji wa data. Aidha, All Voices inajitofautisha kupitia uwezo wake wa kimultimodal, unaosaidia ukusanyaji na uthibitishaji wa data ya maandishi na sauti. Jukwaa hili lina kiolesura angavu na rafiki kwa mtumiaji kinachohimiza ushiriki mpana, kikikamilishwa na vipengele vya mchezo, ikiwemo mfumo wa ubao wa vinara wa kimataifa unaokuza ushiriki wa watumiaji. Muhimu zaidi, All Voices ni wazi na bure kwa kila mtu, ikipatana na dhamira yetu ya kuleta demokrasia katika maendeleo ya teknolojia ya lugha. Wachangiaji wa All Voices wanatoa ridhaa ya kufahamishwa kwa michango yao kutumika kwa madhumuni ya utafiti, ikiwemo uundaji wa seti ya data, mafunzo ya modeli, na usambazaji wa programu huria, kwa uwazi kamili kuhusu matumizi ya data na haki ya kuondoa ridhaa wakati wowote.

Usanifu wa jukwaa, uliojengwa kwa kutumia ReactNative na Firebase, unaunganisha uthibitishaji wa watumiaji na uchanganuzi, usimamizi wa korasi ya tafsiri, na vipengele vya udhibiti wa ubora. Mfumo wetu wa uthibitishaji hutoa uwekaji wasifu wa kina wa mtumiaji, ukifuatilia demografia na utaalamu wa wachangiaji kupitia vipimo vinavyopimika, ikijumuisha tafsiri zilizofaulu na alama za uthibitishaji wa jamii. Mfumo huu unatekeleza uthibitishaji wa OAuth 2.0 na udhibiti wa ufikiaji unaozingatia majukumu ili kuhakikisha uadilifu wa data na faragha ya mtumiaji. Mfumo wa usimamizi wa korasi ya tafsiri huhifadhi kwa pamoja tafsiri za maandishi na sauti pamoja na metadata zake, na hulinda data yote kwa kutumia usimbaji fiche wa AES-256 wakati wa kutotumika na TLS 1.3 wakati wa usafirishaji. Tafsiri hupitia ukaguzi wa wenzao unaohitaji kiwango cha chini cha uthibitishaji chanya (>5 kura za juu) na kiwango cha makosa yanayokubalika (<3 kura za chini) ili kufikia hadhi ya kuthibitishwa. Ubunifu mkuu ni mkondo wetu wa tafsiri unaojirudia: tafsiri zilizothibitishwa huwa nyenzo chanzo inayostahiki kwa tafsiri zinazofuata, na hivyo kusababisha athari ya kuzidisha katika ukusanyaji wa data.

p04-01.png

Kielelezo cha 2: Kiolesura cha jukwaa la All Voices kinachoonyesha utendakazi wake wa aina mbili: tafsiri ya moja kwa moja ya maandishi kutoka Kiingereza hadi Kiyoruba (paneli ya kushoto) na mfumo wa uthibitishaji wa tafsiri unaoendeshwa na jamii (paneli ya kulia). Muundo unaozingatia simu za mkononi huwezesha ushiriki kutoka kwa watumiaji wenye rasilimali chache za kiufundi.

Ukusanyaji na Uchakataji wa Data. Mbinu yetu ya kutengeneza seti ya data inachanganya tafsiri zilizokusanywa na umati kupitia All Voices (Kielelezo cha 2) na korasi za programu huria zilizoratibiwa kwa uangalifu. Tunaunganisha tafsiri zilizothibitishwa kutoka jukwaa letu na seti za data zilizoimarishwa, zikiwemo NLLB (Team et al., 2022), CCMatrix (Wenzek et al., 2019), OpenSubtitles (Tiedemann, 2016), MultiCCAligned (El-Kishky et al., 2020), ParaCrawl (Bañón et al., 2020), XLEnt (El-Kishky et al., 2021), MultiParaCrawl (Bañón et al., 2020), LinguaTools-WikiTitles (Tiedemann, 2012), na CCAligned (El-Kishky et al., 2020). Zaidi ya hayo, tunakusanya seti mpya za data kupitia washirika wetu wa kijamii.

p05-01.png

Kielelezo 3: Mfumo wa usindikaji wa mwanzo hadi mwisho unaoonyesha ujumuishaji wa vyanzo vingi, usindikaji wa awali mahususi kwa lugha, na uthibitishaji wa kitakwimu unaohakikisha ubora wa seti ya data.

Usindikaji wetu wa data unatekeleza mbinu thabiti ya ngazi mbili inayochanganya usawazishaji wa jumla na usindikaji mahususi kwa lugha. Awamu ya usawazishaji wa jumla inashughulikia vizalia vya maandishi vya kawaida kupitia usawazishaji wa Unicode, usanifishaji wa usimbaji wa herufi, na usafishaji wa kimuundo, ikijumuisha uondoaji wa HTML na usanifishaji wa alama. Awamu ya usindikaji mahususi kwa lugha inatekeleza ushughulikiaji maalumu kwa vipengele vya lugha za Kiafrika, ikijumuisha uchanganuzi wa kimofolojia, usawazishaji wa vibadala vya hati, usanifishaji wa alama za toni, na utambuzi wa lugha, pamoja na seti za kanuni maalumu zilizotengenezwa kwa familia mahususi za lugha.

Ifuatayo, mbinu yetu ya uthibitishaji wa tafsiri inatekeleza mfumo thabiti wa kitakwimu wa kutathmini ubora wa tafsiri kupitia uchanganuzi wa kiasi wa usambazaji wa kiwango cha herufi. Kipimo cha uthibitishaji kinatumia uchanganuzi wa uwiano wa herufi kati ya maandishi ya chanzo na lengwa, unaokokotolewa kama uwiano wa urefu wa maandishi lengwa kwa urefu wa maandishi ya chanzo. Tunachanganua uwiano huu kwa kutumia usawazishaji wa alama za z ndani ya usambazaji mahususi wa lugha, hivyo kuwezesha utambuzi wa vighairi vya kitakwimu huku tukizingatia tofauti za kiasili za urefu wa maandishi katika jozi mbalimbali za lugha. Mbinu hii inaimarishwa kwa utambuzi wa mwingiliano wa herufi ili kutambua vizalia vinavyowezekana au uhifadhi usiofaa wa maandishi, jambo ambalo ni muhimu hasa kwa lugha zinazoshiriki vipengele sawa vya tahajia.

Pia, mchakato wa uamuzi wa kizingiti unatekeleza mbinu ya sampuli badilifu. Kwa kila jozi ya lugha, tunaanzisha usambazaji wa msingi kupitia sampuli za awali za jozi 10,000 za tafsiri, kwa kutumia Ukadiriaji wa Msongamano wa Kiini kwa uundaji thabiti wa usambazaji. Mbinu hii inanasa kwa ufanisi sifa zisizo za Kigausi zinazoonekana mara kwa mara katika usambazaji wa herufi kati ya lugha. Vizingiti hukokotolewa kidainamiki kwa kutumia mbinu iliyobadilishwa ya Tukey pamoja na kizidishi kinachobadilika. Utaratibu huu wa kizingiti badilifu hujirekebisha kiotomatiki kulingana na sifa mahususi za lugha, ukitekeleza uchujaji mkali zaidi kwa jozi za lugha zinazoonyesha uwiano thabiti huku ukiruhusu unyumbufu unaofaa kwa jozi zenye tofauti za juu za kiasili. Mfumo wa uthibitishaji unaotokana unatambua na kuchuja kwa ufanisi tafsiri zisizo za kawaida huku ukidumisha usikivu kwa tofauti halali za kiisimu katika familia mbalimbali za lugha za Kiafrika. Seti za data zilizochakatwa zimeundwa kulingana na vipimo vya HuggingFace Dataset, hivyo kuwezesha ujumuishaji usio na mshono wa API.

## 3.2 Uundaji wa Modeli

Ili kutathmini manufaa ya seti yetu ya data na kuweka baseline kwa lugha zetu, tulifanya majaribio na Llama-3.2-1B (Grattafiori et al., 2024). Tulichagua modeli hii kama msingi wetu kwa sababu ya uwezo wake wa lugha nyingi uliodhihirishwa na ukuzaji bora wa vigezo, na kuifanya ifae kwa LRLs. Muhimu zaidi, ingawa ina uwezo wa kutokenisha, modeli hii haijafunzwa kwa uwazi kwa lugha yoyote ya Kiafrika katika seti yetu ya data. Hii inatoa baseline safi zaidi ya kupima manufaa ya seti yetu ya data wakati wa uboreshaji bila hatari ya uchafuzi wa data.

Tulitumia uboreshaji kamili badala ya mbinu za ufanisi wa vigezo, kwani majaribio ya awali na Quantization-aware Low-Rank Adaptation (QLoRA) (Üstün et al., 2024) yalitoa mafanikio duni ya utendaji kwa lugha zetu lengwa. Mfumo wetu wa mafunzo unatumia mafunzo yanayosimamiwa na kiolezo sanifu cha maelekezo: "Tafsiri maandishi yafuatayo ya Kiingereza kwa X:", ambapo X inaashiria lugha lengwa ya Kiafrika.

Mafunzo yalitumia GPU za NVIDIA H100 zikiwa na vigezo vifuatavyo: ukubwa wa kundi wa 64 na mkusanyiko wa gradienti wa hatua 4, urefu wa juu wa mfuatano wa vipashio msingi 1024 kwa pembejeo na matokeo, mafunzo ya kipindi kimoja kwa kutumia data sambamba yote inayopatikana kwa kila lugha, kiwango cha ujifunzaji cha 5.0 × 10<sup>−5</sup> kwa ratiba ya kosini na uwiano wa joto-ongezeko wa 0.15, na ushabaha mchanganyiko wa BF16 kwa ufanisi wa kumbukumbu. Wakati wa makisio, tulidumisha uthabiti kwa ukubwa wa kundi 64 huku tukitumia jotoridi 0.1, top-p 0.95, top-k 50, na urefu wa juu wa matokeo wa vipashio msingi 1024 ili kusawazisha utofauti na ubora na uzalishaji tena.

## 3.3 Vipimo vya Tathmini

Utendaji wa modeli ulitathminiwa kwa kutumia seti kamili ya vipimo: BiLingual Evaluation Understudy (BLEU) (Wieting et al., 2019), ambayo hupima ushabaha wa n-gramu; METEOR (Banerjee na Lavie, 2005), ambayo huzingatia mashina ya maneno na visawe; COMET (Rei et al., 2020), ambayo hutumia upachikaji wa lugha nyingi kutathmini ufanano wa semantiki; na ChrF++ (Wang et al., 2025), ambayo hufanya kazi kwenye n-gramu za kiwango cha herufi ili kunasa vyema tofauti za kimofolojia zinazojitokeza sana katika lugha za Afrika. Zaidi ya hayo, tulitumia Translation Edit Rate (TER) (Snover et al., 2006), ambayo hukadiria idadi ya chini ya marekebisho yanayohitajika kubadilisha matokeo kuwa tafsiri rejea (ambapo alama za chini zinaonyesha ubora bora), na AfriCOMET (Wang et al., 2024), kipimo cha neva kilichofunzwa mahususi kwenye jozi za lugha za Afrika ili kunasa vyema undani wa ubora mahususi kwa lugha.

Kwa pamoja, vipimo hivi vinatathmini kikamilifu ubora wa tafsiri katika vipengele tofauti vya kiisimu, kutoka ulinganifu wa n-gramu wa kiwango cha juujuu hadi uhifadhi wa semantiki na juhudi za uhariri wa baadaye. Tulitumia seti ya data ya FLORES-200 (Team et al., 2022) kama seti yetu sanifu ya majaribio, kuhakikisha uthabiti katika lugha zote na kuwezesha ulinganifu wa moja kwa moja na mifumo mingine ya lugha nyingi.

## 4 Matokeo

Ukusanyaji wetu wa kina wa data ulitoa vipashio msingi bilioni 19 vya maandishi ya lugha moja na saa 12,628 za sauti zilizopangiliwa katika lugha 40 za Afrika (Jedwali 2). Uchambuzi wetu unaonyesha mifumo tofauti ya utabakishaji inayoangazia mgawanyiko wa kidijitali ndani ya lugha za Afrika zenyewe.

Kwa mtazamo wa kimaandishi (unavyopimwa kwa vipashio msingi), tunaona viwango vinne tofauti vya ukuaji:

1. Lugha zenye rasilimali kuu (>vipashio msingi bilioni 2): Kiwango hiki kinajumuisha Kiamhariki (2.94B), Kiarabu (2.40B), Kiyoruba (2.36B), na Kiafrikana (2.30B), ikionyesha juhudi endelevu za uwekaji kidijitali na usaidizi imara wa kitaasisi.

2. Lugha za kidijitali zilizoimarika (~vipashio msingi bilioni 1–2): Lugha kama Kihausa (1.54B) na Kitigrinya (0.92B) zinaonyesha uwepo imara wa kidijitali, pengine kutokana na mipango thabiti ya uhifadhi na uhifadhi wa kumbukumbu.

3. Lugha za kidijitali zinazochipuka (vipashio msingi milioni 250–bilioni 1): Kundi kubwa linalojumuisha Kimalagasi (839.12M), Kisomali (751.13M), Kiswahili (700.39M), na Kixhosa (563.07M), linaonyesha nyayo za kidijitali zinazokua lakini bado ziko nyuma ya viwango vya juu.

4. Lugha zenye uhaba wa rasilimali (<vipashio msingi milioni 250): Lugha nyingi katika seti yetu ya data ziko katika kategoria hii, zikiwemo lugha zinazozungumzwa sana kama Kibambara (109.49M) na Kiganda (121.17M). Kiwango hiki kinaonyesha mapengo makubwa katika upatikanaji wa data za kimaandishi.

Kwa rasilimali za sauti (zinazopimwa kwa saa), mgawanyiko unafuata muundo tofauti, ukionyesha seti tofauti ya lugha zinazoongoza:

1. Lugha za sauti zenye rasilimali nyingi (>saa 1,000): Kinyarwanda (3,839.00h), Kiganda (1,727.80h), Kiswahili (1,115.00h), na Kiarabu (2,721.52h) zinatawala katika upatikanaji wa sauti, mara nyingi kutokana na korasi kubwa za usemi au kumbukumbu za utangazaji.

2. Lugha za sauti zilizoimarika (saa 500–1,000): Kiwango hiki kina upungufu mkubwa, jambo linalosisitiza uhaba wa seti za data za usemi za kiwango cha kati katika lugha za Afrika.

3. Lugha za sauti za wastani (saa 100–500): Inajumuisha Kimalagasi (saa 325.14), Kitwi (saa 227.03), Kibemba (saa 230.30), na Kiewe (saa 147.00), zikiwakilisha mchanganyiko wa lugha zinazozungumzwa sana na zile zenye juhudi za kukusanya usemi zilizolengwa.

4. Lugha za sauti zenye rasilimali chache (<saa 100): Lugha nyingi, zikiwemo Kikongo, Kirundi, Kikanuri, Kiumbundu, na Kifang, zina data ndogo sana au hazina kabisa data za sauti.

Kwa ujumla, uchambuzi wetu unasisitiza migawanyiko miwili sambamba ya kidijitali: mgawanyiko wa kimaandishi, ambapo kundi dogo la lugha linachukua sehemu kubwa ya vipashio msingi, na mgawanyiko wa kisauti, ambapo kundi tofauti lakini dogo vilevile la lugha linatawala. Hasa, lugha tatu za juu kwa kiasi cha maandishi zinachukua sehemu isiyolingana ya vipashio msingi, huku lugha tatu za juu kwa saa za sauti vivyo hivyo zikichukua sehemu kubwa ya usemi uliorekodiwa. Ukosefu huu wa usawa unaangazia hitaji la dharura la maendeleo yaliyolengwa ya rasilimali za kimaandishi na kisauti, hasa kwa lugha zenye idadi kubwa ya wazungumzaji lakini uwepo mdogo wa kidijitali.

p07-01.png

Jedwali la 2: Muundo wa seti ya data katika lugha zetu 40 za Afrika zilizopangwa kwa hesabu ya vipashio msingi, ukionyesha mgawanyo wa vipashio msingi (kwa mamilioni) na saa za data za sauti. Vistari (-) vinaonyesha hakuna data za sauti zinazopatikana.

## 4.1 Uchambuzi wa Utendaji wa Tafsiri

Tathmini yetu ya majaribio katika lugha 31 za Afrika inaonyesha maboresho makubwa na ya kimfumo kupitia uboreshaji, huku mifumo tofauti ikijitokeza katika familia za lugha na viwango vya rasilimali (Jedwali 3). Lugha tisa hazikujumuishwa katika tathmini kutokana na data zoezi zisizotosha au kutokuwemo kwenye kigezo cha FLORES-200.

Utendaji wa Msingi. Modeli ya msingi ya Llama-3.2-1B inaonyesha uwezo mdogo lakini usiopuuzika kwa lugha za Afrika, ikifunua mifumo ya kuvutia ya uhamishaji kati ya lugha. Alama za ChrF++ zinaanzia 2.00 (Kiwolof) hadi 44.76 (Kiafrikana), zikiwa na wastani wa 8.10, ikionyesha uelewa mdogo wa kiwango cha herufi kwa lugha nyingi. Alama za COMET zinakusanyika kati ya 0.16-0.68 (wastani: 0.32), zikipendekeza ufahamu fulani wa semantiki licha ya udhihirisho duni wa juujuu. Hasa, Kiafrikana kinaonyesha utendaji wa kipekee wa msingi (ChrF++ 44.76, BLEU 32.98), kikitumia mizizi yake ya Kijerumani na hati ya Kilatini. Alama za chini sana za msingi za BLEU (wastani: 2.27) katika lugha nyingi huthibitisha kutokuwa na uwezo kwa modeli kuzalisha mfuatano sahihi wa n-gramu bila mafunzo maalum ya lugha.

Athari ya Uboreshaji. Seti yetu ya data huwezesha maboresho yanayoonekana ya utendaji, ikiwa na ongezeko la wastani la +23.69 ChrF++, +0.33 COMET, na +15.34 pointi za BLEU. Ukubwa wa uboreshaji unahusiana kinyume na utendaji wa msingi, ikipendekeza uhamishaji mafunzo wenye ufanisi badala ya kukariri tu. Kiswahili kinaonyesha uboreshaji mkubwa kabisa wa ChrF++ (+63.27 pointi), na kufikia usawa wa karibu na Google Translate (72.27 dhidi ya 75.81). Kisotho kinaonyesha mafanikio ya ajabu katika vipimo vyote (+61.79 ChrF++, +51.16 BLEU), kikidumisha utendaji wa ushindani dhidi ya Google Translate. Lugha zenye baseline ndogo, zikiwemo Kifula, Kiwolof, na Kikongo, zinaonyesha kwamba hata lugha zenye uhaba mkubwa wa rasilimali hunufaika kwa kiasi kikubwa kutokana na uboreshaji unaolengwa, na kufikia uwezo wa utendaji wa tafsiri ambapo haukuwepo hapo awali.

Uhaba wa Data kama Kikwazo Kikuu. Ulinganisho na Google Translate unadhihirisha matokeo yenye athari zinazoonekana kwa nyanja hii. Modeli yenye vigezo bilioni 1, ambayo ni ndogo kwa viwango vingi kuliko mfumo wa kibiashara unaolinganishwa nayo, inalingana au kushinda Google Translate katika Kiyoruba (30.88 vs. 21.05 ChrF++), Kitwi (46.80 vs. 31.48), Kiarabu (31.52 vs. 28.46), na Kiganda (24.91 vs. 23.55), licha ya Google Translate kuwa na rasilimali kubwa zaidi za kikompyuta na kiwango cha mafunzo. Mtindo huu si bahati mbaya. Katika lugha ambazo Google Translate ina faida za wazi, Kinyarwanda (24.65 vs. 70.27) na Kiigbo (33.42 vs. 45.92), matokeo yetu yanapendekeza kuwa kigezo cha maamuzi si ubora wa usanifu bali ni kiasi cha data zoezi. Kinyume chake, mafanikio yetu katika Kiyoruba na Kitwi yanapatikana hasa kwa sababu uundaji wa seti ya data unaolengwa unafidia ukosefu wa kiwango. Pia, inapaswa kuzingatiwa kuwa tunafunza kwenye modeli dhaifu ya lugha nyingi bila uboreshaji wowote wa kina kwa ajili ya utendaji, kama ilivyoelezwa katika sehemu ya 3.2. Kwa pamoja, matokeo haya yanatoa pendekezo la kijarabati kuwa kwa LRL, kikomo cha utendaji kinawekwa na upatikanaji wa data, si uwezo wa modeli. Kupanua modeli bila kwanza kupanua data kwa hiyo ni mgawanyo mbaya wa rasilimali kwa kiwango hiki cha lugha.

p08-01.png

Jedwali la 3: Ulinganisho wa utendaji kati ya modeli msingi ya Llama-3.2-1B (Llama1B), modeli zetu zilizoboreshwa za Llama-3.2-1B (Zetu), na Google Translate (GT) katika vipimo mbalimbali (ChrF++, COMET, BLEU, Africomet, METEOR, na TER). Alama za juu zinaonyesha utendaji bora (isipokuwa kwa TER, ambapo alama za chini ni bora).

Mifumo Mahususi ya Lugha. Wasifu tatu za mwitikio zinaibuka kutoka kwenye uchambuzi wetu. Lugha zenye mwitikio wa juu (Kiswahili, Kisotho, Kihausa) zinaonyesha maboresho makubwa yanayozidi pointi 40 za ChrF++, ikipendekeza ulinganifu bora kati ya sifa za seti yetu ya data na usanifu wa modeli. Zinazoboreka thabiti (Kiigbo, Kishona, Kisomali) zinaonyesha mafanikio thabiti ya pointi 25-30 kwenye metriki, ikionyesha uadapteshaji imara lakini si wa kipekee. Visa vigumu (Kifon, Kiwolof, Kibambara) vinaonyesha uboreshaji mdogo licha ya uboreshaji, na inawezekana kuhitaji utokenishaji maalum au marekebisho ya usanifu ili kushughulikia sifa zao za kipekee za lugha.

Uchambuzi wa Kiwango cha Uhariri wa Tafsiri. Upunguzaji mkubwa wa TER, wastani wa pointi 580.13 chini baada ya uboreshaji, unatoa maarifa muhimu ya kivitendo. Lugha kama Kiswahili zinafikia alama za TER zinazolingana na Google Translate (23.77), ikionyesha ubora ulio tayari kwa uzalishaji unaohitaji uhariri mdogo wa baada ya tafsiri. Hata lugha zenye uboreshaji mdogo wa BLEU zinaonyesha kupungua kwa kiasi kikubwa kwa TER, ikipendekeza kuboreshwa kwa ufasaha na mshikamano ambao metriki za jadi haziwezi kukamata kikamilifu. Mtindo huu una umuhimu wa pekee kwa hali ambapo gharama ya uhariri-baada ya tafsiri huamua uwezekano wa kivitendo.

Uhusiano wa Vipimo Mtambuka Ingawa vipimo vya juu-juu (BLEU, ChrF++) vinaonyesha uhusiano wa juu, tofauti kati ya hivi na vipimo vya neva (COMET, AfriCOMET) hufichua vipimo muhimu vya ubora. Lugha kama Ewe zinaonyesha maboresho madogo ya COMET (0.04) licha ya ongezeko kubwa la ChrF++ (pointi 30.43), ikidokeza maboresho ya kiwango cha herufi bila uimarishaji wa semantiki unaolingana. Kinyume chake, Kiarabu kinaonyesha ongezeko kubwa la COMET (0.33) na maboresho ya kiasi katika ChrF++, ikionyesha uhifadhi wa semantiki licha ya changamoto za kiwango cha juu-juu. Mifumo hii inasisitiza umuhimu wa tathmini ya vipimo vingi kwa lugha za Afrika zenye muundo mbalimbali wa kimofolojia.

## 5 Hitimisho

Tunaonyesha kwamba utendakazi duni unaoendelea wa mifumo ya NLP kwa lugha zenye rasilimali chache si matokeo yasiyoepukika ya utata wa kilugha au vikwazo vya modeli, bali kimsingi ni kielelezo cha uhaba wa data wa kimfumo. Kupitia Maabara ya Lugha za Afrika, tunaonyesha kwamba uundaji wa seti ya data unaolengwa na wenye ubora wa juu, unapounganishwa na ukusanyaji na uthibitishaji makini, unaweza kuziba pengo hili kwa kiasi kikubwa. Katika lugha 40, maboresho thabiti na mara nyingi makubwa ya utendaji yanathibitisha kwamba hata modeli za kiwango cha wastani zinaweza kufikia ubora wa tafsiri shindani zinapopewa data ifaayo, katika baadhi ya matukio zikilingana au kuzidi mifumo ya kibiashara.

Matokeo yetu yanapinga dhana iliyopo katika NLP ya lugha nyingi: kwamba kuongeza ukubwa wa modeli ndiyo njia kuu ya kuboresha utendaji. Badala yake, matokeo yetu yanapendekeza kwamba kwa lugha zenye rasilimali chache, upatikanaji wa data ndio kikwazo kikuu na kwamba uwekezaji katika uundaji wa seti ya data unaleta faida kubwa isiyolingana. Hii inaelekeza upya mazingira ya uboreshaji kwa uga huu, ikipendekeza kwamba maendeleo kwa lugha zisizowakilishwa vya kutosha yanategemea kidogo uvumbuzi wa kiusanifu pekee na zaidi uundaji wa makusudi na wa kiwango kikubwa wa miundombinu ya data.

Zaidi ya michango ya kiufundi, kazi hii inaweka mfumo unaoweza kuigwa unaounganisha ukusanyaji wa data, uthibitishaji, na uundaji wa modeli ndani ya mkondo mmoja wa kazi. Jukwaa letu huria la All Voices na mbinu zinazohusiana zinaonyesha kwamba mikabala inayoweza kupanuka na inayozingatia jamii inaweza kuzalisha rasilimali za ubora wa juu katika miktadha mbalimbali ya kiisimu. Muhimu zaidi, mkabala huu hautoi tu seti za data bali pia unajenga uwezo wa ndani, ukiwaweka wazungumzaji na watafiti kama washiriki hai katika kuunda mustakabali wao wa kiteknolojia.

Kwa pamoja, matokeo yetu yanaonyesha, kwa data na maonyesho, kwamba kutengwa kiteknolojia kwa lugha za Afrika si hali isiyobadilika ya dunia. Ni zao la uwekezaji mdogo, na hujibu, kwa kipimo na kwa kiasi kikubwa, kwa juhudi za kimfumo. Kushughulikia hili kunahitaji uratibu endelevu katika data, miundombinu, na ushirikishwaji wa jamii. Kwa kuonyesha kile kinachoweza kufikiwa kwa juhudi makini, kazi hii inatoa kigezo na mwongozo wa maendeleo ya teknolojia ya lugha yenye usawa, ambao unaweza kupanuliwa zaidi ya Afrika hadi lugha zenye rasilimali chache duniani kote.

## 6 Mapungufu

## 6.1 Usanifu wa Modeli na Vikwazo vya Kiwango

Majaribio yetu yanatumia Llama-3.2-1B kama modeli msingi pekee, ambayo, ingawa inaonyesha manufaa ya seti yetu ya data, inaweza kukadiria chini faida zinazoweza kufikiwa kwa usanifu wa kiwango kikubwa zaidi. Tofauti ya utendaji katika familia za lugha, kutoka uboreshaji wa 63.27 ChrF++ kwa Kiswahili hadi faida ndogo kwa Kifon (-1.10), inapendekeza kwamba uteuzi bora wa modeli huenda unatofautiana kulingana na tipolojia ya lugha. Zaidi ya hayo, tathmini yetu ya lugha 31 kati ya 40 zilizokusanywa inaakisi vikwazo vya ufunikaji vya FLORES-200, ambavyo vinaweza kuficha maarifa kutoka kwa lugha zilizo na upungufu mkubwa zaidi wa rasilimali katika seti yetu ya data.

## 6.2 Ukosefu wa Usawa na Ufunikaji wa Seti ya Data

Licha ya kukusanya vipashio msingi bilioni 19, seti yetu ya data inaonyesha tofauti ya mara 147,000 kati ya lugha yenye rasilimali nyingi zaidi (Kiamhari: vipashio msingi milioni 2,944.95) na yenye rasilimali chache zaidi (Kifang: vipashio msingi milioni 0.02). Ukosefu huu wa usawa unahusiana moja kwa moja na matokeo ya utendaji: lugha zenye zaidi ya vipashio msingi bilioni 1 hupata wastani wa alama za ChrF++ za 45.66, huku zile zenye chini ya vipashio msingi milioni 100 zikiwa na wastani wa 24.31. Aidha, lugha 13 hazina data ya sauti kabisa, jambo linalozuia uundaji wa modeli za multimodal. Mfumo wetu wa uthibitishaji, ingawa una msingi wa kitakwimu, hufanya kazi bila uthibitishaji wa wazungumzaji asilia kwa asilimia 73 ya lugha, huenda ukikosa tofauti za lahaja zinazoathiri asilimia 28 ya tafsiri zilizotathminiwa zikionyesha tofauti ya COMET-ChrF++ inayozidi 0.3.

## 6.3 Jukwaa na Miundombinu

Jukwaa la All Voices, ingawa ni la kibunifu, kwa sasa hufanya kazi hasa kupitia violesura vya simu za mkononi, jambo ambalo linaweza kuzuia ushiriki kutoka kwa jamii zenye mapendeleo tofauti ya teknolojia au mifumo ya ufikiaji. Mifumo ya udhibiti wa ubora ya jukwaa, ingawa ni ya kimfumo, inaweza bila kukusudia kupendelea aina fulani za lugha kuliko zingine.

Kwa ujumla, vikwazo hivi vinaainisha njia kadhaa zilizo wazi za maendeleo. Mwelekeo mmoja ni kuchunguza uboreshaji mahususi wa usanifu kwa lugha zenye mofolojia changamano. Jingine ni kutekeleza mikakati ya ujifunzaji amilifu inayosaidia kushughulikia ukosefu wa usawa wa data. Pia ni muhimu kuunda vipimo vya tathmini ambavyo ni nyeti zaidi kwa tipolojia za lugha za Kiafrika. Vikwazo hivi vinaarifu kazi yetu inayoendelea na kuangazia maeneo muhimu kwa utafiti wa baadaye katika NLP ya Kiafrika.

## 7 Taarifa ya Maadili na Athari za Jumla

Kuendeleza teknolojia za NLP kwa LRLs kunadai ushirikishwaji mkali wa kimaadili, hasa katika mazingira yaliyoundwa na kutengwa kihistoria, ukosefu wa usawa wa kimiundombinu, na kutengwa kwa lugha. Kazi yetu katika All Lab imejikita katika kujitolea kimsingi kwa manufaa ya umma, uwajibikaji kwa jamii, na maendeleo ya kiteknolojia yenye usawa.

## 7.1 Maadili ya Ukusanyaji wa Data

Ukusanyaji wetu wa data kupitia jukwaa la All Voices unafanyika kwa misingi ya ushiriki wa hiari, unaotegemea ridhaa na wenye haki kamili za kubatilisha. Wachangiaji wanafahamishwa haki zao, huku ridhaa ya wazi ikipatikana kwa madhumuni ya utafiti, ikiwa ni pamoja na uundaji wa seti ya data, mafunzo ya modeli, na usambazaji wa programu huria. Jukwaa linatekeleza mifumo iliyojengewa ndani ya kuripoti kwa ajili ya kuashiria maudhui ya kukera au yasiyofaa kiutamaduni, huku wasimamizi waliofunzwa wakipitia mawasilisho ili kudumisha ubora na usikivu wa kitamaduni. Tunatambua kwamba taratibu za uthibitishaji wa kiotomatiki zinaweza kukosa undani wa kilahaja au maana mahususi za kitamaduni, jambo linalohitaji ushirikiano wetu unaoendelea na wazungumzaji asilia na wataalamu wa jamii ili kupanua ufunikaji wa lugha na usikivu wa kitamaduni.

## 7.2 Utawala wa Data.

Usimamizi wetu wa seti ya data unafuata kanuni za usimamizi wa data wenye uwajibikaji na dhamira ya uwazi. Sehemu kubwa ya seti yetu ya data itatolewa hadharani na kufanywa ipatikane kwa uhuru kwa watafiti wote, wasanidi programu, na wanajamii, kwa kuzingatia moja kwa moja dhamira yetu ya kufanya maendeleo ya teknolojia ya lugha kuwa ya kidemokrasia. Tunaamini ufikiaji wazi ni sharti la msingi kwa maendeleo ya usawa katika NLP: rasilimali zilizofungwa au zenye vikwazo bila sababu za msingi huzalisha tena vizuizi vya kimuundo ambavyo kazi yetu inalenga kuvunja. Hata hivyo, baadhi ya vipengele vya data vinasalia chini ya upatanifu na jamii zinazochangia ambao unazuia utoaji kamili kwa umma. Kwa vipengele hivi, tunashikilia mfumo wa ufikiaji uliofungwa ili kuheshimu haki za jamii na makubaliano ya mchangiaji. Data yote iliyotolewa inaambatana na nyaraka za uwazi za asili yake, mbinu za ukusanyaji, na taratibu za uthibitishaji, kuwawezesha watumiaji wa matumizi ya baadaye kushirikiana nayo kwa uwajibikaji. Tunasalia tumejitolea kupanua sehemu inayopatikana kwa uwazi ya seti ya data polepole, kwa mashauriano endelevu na jamii ambazo lugha na sauti zake inawakilisha.

## 7.3 Ujenzi wa Uwezo na Maendeleo ya Utafiti

Mpango wetu uliopangwa wa maendeleo ya utafiti umewashauri watafiti kumi na watano wa hatua za awali za kazi katika taasisi nne kupitia ushauri wa moja kwa moja, msaada wa maendeleo ya mradi, na mabadiliko kuelekea majukumu ya utafiti yaliyopanuliwa. Uwekezaji huu katika uongozi wa utafiti wa ndani unaanzisha uwezo endelevu kwa maendeleo ya NLP ya Kiafrika, kuhakikisha kwamba maendeleo ya kiufundi yanapatana na utaalamu wa kitamaduni na lugha. Kwa kutanguliza ukuzaji wa ujuzi pamoja na uvumbuzi wa kiufundi, tunachangia katika mkondo endelevu wa vipaji unaowawezesha watafiti wa Kiafrika kuongoza maendeleo ya baadaye katika lugha zao.

## 7.4 Athari za Kijamii na Uendelevu

Kazi yetu inaendeleza moja kwa moja Malengo ya Maendeleo Endelevu ya Umoja wa Mataifa katika elimu na upunguzaji wa ukosefu wa usawa kupitia uwakilishaji ulioongezeka wa kidijitali wa lugha zilizotengwa. Jukwaa hili huwezesha uundaji wa maudhui unaoongozwa na jamii na kuwezesha uhamishaji wa maarifa huria, likidemokratisha upatikanaji wa zana za kidijitali huku likihifadhi urithi wa kiisimu na kitamaduni. Huku 88% ya lugha za Afrika zikiwa na uwakilishi mdogo sana au zimepuuzwa kabisa katika isimu ya kikompyuta, na lugha 814 zikikabiliwa na hatari ya kutoweka, mfumo wetu unatoa miundombinu muhimu kwa ajili ya uhifadhi wa lugha.

## 7.5 Mfumo wa Kifalsafa na Dira ya Baadaye

Tukiongozwa na falsafa ya Ubuntu, inayosisitiza ujumuishi, kutegemeana, na uwazi, tunaanzisha mfumo wa maendeleo ya NLP yenye usawa. Ramani yetu ya barabara inajumuisha kupanua ufunikaji wa lugha, kuboresha usanifu wa modeli kwa lugha zenye rasilimali chache, na kuimarisha ushirikiano wa utafiti. Tunakiri changamoto zinazoendelea, ikiwemo uwezo mdogo wa kibiashara kwa baadhi ya teknolojia za LRL na vikwazo vya kimiundombinu, lakini matokeo yetu yanaonyesha kuwa ushirikishwaji wa kijamii wa kimfumo unaweza kukabiliana vilivyo na utengaji wa kiteknolojia. Kupitia mkabala huu mpana unaojumuisha uvumbuzi wa kiufundi, uhifadhi wa kitamaduni, uwezeshaji wa kielimu, na ushirikishwaji wa kiuchumi, tunatoa mifano inayoweza kuigwa kwa ajili ya maendeleo ya teknolojia ya lugha yenye usawa inayoweza kunufaisha mamilioni ya wazungumzaji wa lugha za Afrika huku ikichangia utofauti wa lugha duniani.

## Maelezo

1 Ili kukuza ufikiaji, tunatoa tafsiri za muhtasari huu katika lugha 10 za Afrika katika Kiambatisho C, zilizozalishwa kwa kutumia modeli zetu zilizorekebishwa kwa undani.

2 Seti ya data na modeli zilizofunzwa zinapatikana kwa umma katika https://the-african-languages-lab.github.io/.

3 https://www.ethnologue.com/

4 https://deeplearningindaba.com/

5 Kiungo cha All Voices kitatolewa hapa baada ya kufichua utambulisho

6 https://reactnative.dev/

7 https://firebase.google.com/

8 https://huggingface.co/

## Marejeo

Josh Achiam, Steven Adler, Sandhini Agarwal, Lama Ahmad, Ilge Akkaya, Florencia Leoni Aleman, Diogo Almeida, Janko Altenschmidt, Sam Altman, Shyamal Anadkat, et al. 2023. Gpt-4 technical report. arXiv preprint arXiv:2303.08774.

Gilles Adda, Sebastian Stüker, Martine Adda-Decker, Odette Ambouroue, Laurent Besacier, David Blachon, Hélène Bonneau-Maynard, Pierre Godard, Fatima Hamlaoui, Dmitry Idiatov, Guy-Noël Kouarata, Lori Lamel, Emmanuel-Moselly Makasso, Annie Rialland, Mark Van de Velde, François Yvon, and Sabine Zerbian. 2016. Breaking the unwritten language barrier: The bulb project. Procedia Computer Science, 81:8–14. SLTU-2016 5th Workshop on Spoken Language Technologies for Under-resourced languages 09-12 May 2016 Yogyakarta, Indonesia.

Ife Adebara and Muhammad Abdul-Mageed. 2022. Towards afrocentric nlp for african languages: Where we are and where we can go. Preprint, arXiv:2203.08351.

Ife Adebara, AbdelRahim Elmadany, and Muhammad Abdul-Mageed. 2024. Cheetah: Natural language generation for 517 african languages. Preprint, arXiv:2401.01053.

Ife Adebara, AbdelRahim Elmadany, Muhammad Abdul-Mageed, and Alcides Alcoba Inciarte. 2023. SERENGETI: Massively multilingual language models for Africa. In Findings of the Association for Computational Linguistics: ACL 2023, pages 1498–1537, Toronto, Canada. Association for Computational Linguistics.

David Ifeoluwa Adelani, Jade Abbott, Graham Neubig, Daniel D'souza, Julia Kreutzer, Constantine Lignos, Chester Palen-Michel, Happy Buzaaba, Shruti Rijhwani, Sebastian Ruder, Stephen Mayhew, Israel Abebe Azime, Shamsuddeen H. Muhammad, Chris Chinenye Emezue, Joyce Nakatumba-Nabende, Perez Ogayo, Aremu Anuoluwapo, Catherine Gitau, Derguene Mbaye, Jesujoba Alabi, Seid Muhie Yimam, Tajuddeen Rabiu Gwadabe, Ignatius Ezeani, Rubungo Andre Niyongabo, Jonathan Mukiibi, Verrah Otiende, Iroro Orife, Davis David, Samba Ngom, Tosin Adewumi, Paul Rayson, Mofetoluwa Adeyemi, Gerald Muriuki, Emmanuel Anebi, Chiamaka Chukwuneke, Nkiruka Odu, Eric Peter Wairagala, Samuel Oyerinde, Clemencia Siro, Tobius Saul Bateesa, Temilola Oloyede, Yvonne Wambui, Victor Akinode, Deborah Nabagereka, Maurice Katusiime, Ayodele Awokoya, Mouhamadane MBOUP, Dibora Gebreyohannes, Henok Tilaye, Kelechi Nwaike, Degaga Wolde, Abdoulaye Faye, Blessing Sibanda, Orevaoghene Ahia, Bonaventure F. P. Dossou, Kelechi Ogueji, Thierno Ibrahima DIOP, Abdoulaye Diallo, Adewale Akinfaderin, Tendai Marengereke, and Salomey Osei. 2021. Masakhaner: Named entity recognition for african languages. Transactions of the Association for Computational Linguistics, 9:1116–1131.

David Ifeoluwa Adelani, Jessica Ojo, Israel Abebe Azime, Jian Yun Zhuang, Jesujoba O. Alabi, Xuanli He, Millicent Ochieng, Sara Hooker, Andiswa Bukula, En-Shiun Annie Lee, Chiamaka Chukwuneke, Happy Buzaaba, Blessing Sibanda, Godson Kalipe, Jonathan Mukiibi, Salomon Kabongo, Foutse Yuehgoh, Mmasibidi Setaka, Lolwethu Ndolela, Nkiruka Odu, Rooweither Mabuya, Shamsuddeen Hassan Muhammad, Salomey Osei, Sokhar Samb, Tadesse Kebede Guge, Tombekai Vangoni Sherman, and Pontus Stenetorp. 2025. Irokobench: A new benchmark for african languages in the age of large language models. Preprint, arXiv:2406.03368.

Cynthia Jayne Amol, Everlyn Asiko Chimoto, Rose Delilah Gesicho, Antony M. Gitau, Naome A. Etori, Caringtone Kinyanjui, Steven Ndung'u, Lawrence Moruye, Samson Otieno Ooko, Kavengi Kitonga, Brian Muhia, Catherine Gitau, Antony Ndolo, Lilian D. A. Wanzare, Albert Njoroge Kahira, and Ronald Tombe. 2024. State of nlp in kenya: A survey. Preprint, arXiv:2410.09948.

Rosana Ardila, Megan Branson, Kelly Davis, Michael Kohler, Josh Meyer, Michael Henretty, Reuben Morais, Lindsay Saunders, Francis Tyers, and Gregor Weber. 2020. Common voice: A massively-multilingual speech corpus. In Proceedings of the Twelfth Language Resources and Evaluation Conference, pages 4218–4222, Marseille, France. European Language Resources Association.

Satanjeev Banerjee and Alon Lavie. 2005. METEOR: An automatic metric for MT evaluation with improved correlation with human judgments. In Proceedings of the ACL Workshop on Intrinsic and Extrinsic Evaluation Measures for Machine Translation and/or Summarization, pages 65–72, Ann Arbor, Michigan. Association for Computational Linguistics.

Marta Bañón, Pinzhen Chen, Barry Haddow, Kenneth Heafield, Hieu Hoang, Miquel Esplà-Gomis, Mikel L. Forcada, Amir Kamran, Faheem Kirefu, Philipp Koehn, Sergio Ortiz Rojas, Leopoldo Pla Sempere, Gema Ramírez-Sánchez, Elsa Sarrías, Marek Strelec, Brian Thompson, William Waites, Dion Wiggins, and Jaume Zaragoza. 2020. ParaCrawl: Web-scale acquisition of parallel corpora. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 4555–4567, Online. Association for Computational Linguistics.

Andrew Caines. 2015. The geographic diversity of nlp conferences. MAREK REI, arXiv:1503.06733. Version 2.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451, Online. Association for Computational Linguistics.

Qingxiu Dong, Lei Li, Damai Dai, Ce Zheng, Jingyuan Ma, Rui Li, Heming Xia, Jingjing Xu, Zhiyong Wu, Tianyu Liu, Baobao Chang, Xu Sun, Lei Li, and Zhifang Sui. 2024. A survey on in-context learning. Preprint, arXiv:2301.00234.

Bonaventure F. P. Dossou, Atnafu Lambebo Tonja, Oreen Yousuf, Salomey Osei, Abigail Oppong, Iyanuoluwa Shode, Oluwabusayo Olufunke Awoyomi, and Chris Emezue. 2022. AfroLM: A self-active learning-based multilingual pretrained language model for 23 African languages. In Proceedings of The Third Workshop on Simple and Efficient Natural Language Processing (SustaiNLP), pages 52–64, Abu Dhabi, United Arab Emirates (Hybrid). Association for Computational Linguistics.

Ahmed El-Kishky, Vishrav Chaudhary, Francisco GuzmÃ¡n, and Philipp Koehn. 2020. CCAligned: A massive collection of cross-lingual web-document pairs. In Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing (EMNLP 2020), pages 5960–5969, Online. Association for Computational Linguistics.

Ahmed El-Kishky, Adithya Renduchintala, James Cross, Francisco Guzmán, and Philipp Koehn. 2021. XLEnt: Mining a large cross-lingual entity dataset with lexical-semantic-phonetic word alignment. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 10424–10430, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Chris C. Emezue and Bonaventure F. P. Dossou. 2020. Lanfrica: A participatory approach to documenting machine translation research on african languages. ArXiv, abs/2008.07302.

Chris Chinenye Emezue, Sanchit Gandhi, Lewis Tunstall, Abubakar Abid, Josh Meyer, Quentin Lhoest, Pete Allen, Patrick Von Platen, Douwe Kiela, Yacine Jernite, Julien Chaumond, Merve Noyan, and Omar Sanseviero. 2023. Afrodigits: A community-driven spoken digit dataset for african languages. Preprint, arXiv:2303.12582.

Asım Ersoy, Gerson Vizcarra, Tahsin Mayeesha, and Benjamin Muller. 2023. In what languages are generative language models the most formal? analyzing formality distribution across languages. In Findings of the Association for Computational Linguistics: EMNLP 2023, pages 2650–2666, Singapore. Association for Computational Linguistics.

Luke Gessler and Katharina von der Wense. 2024. NLP for language documentation: Two reasons for the gap between theory and practice. In Proceedings of the 4th Workshop on Natural Language Processing for Indigenous Languages of the Americas (AmericasNLP 2024), pages 1–6, Mexico City, Mexico. Association for Computational Linguistics.

Aaron Grattafiori, Abhimanyu Dubey, Abhinav Jauhri, Abhinav Pandey, Abhishek Kadian, Ahmad Al-Dahle, Aiesha Letman, Akhil Mathur, Alan Schelten, Alex Vaughan, et al. 2024. The llama 3 herd of models. arXiv preprint arXiv:2407.21783.

Ayyoob Imani, Peiqin Lin, Amir Hossein Kargaran, Silvia Severini, Masoud Jalili Sabet, Nora Kassner, Chunlan Ma, Helmut Schmid, André Martins, François Yvon, and Hinrich Schütze. 2023. Glot500: Scaling multilingual corpora and language models to 500 languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 1082–1117, Toronto, Canada. Association for Computational Linguistics.

Sheriff Issaka, Erick Rosas Gonzalez, Lieqi Liu, Evans Kofi Agyei, Lucas Bandarkar, Nanyun Peng, David Ifeoluwa Adelani, Francisco Guzmán, and Saadia Gabriel. 2026. Translation as a scalable proxy for multilingual evaluation. Preprint, arXiv:2601.11778.

Sheriff Issaka, Zhaoyi Zhang, Mihir Heda, Keyi Wang, Yinka Ajibola, Ryan DeMar, and Xuefeng Du. 2024. The ghanaian nlp landscape: A first look. Preprint, arXiv:2405.06818.

Pratik Joshi, Sebastin Santy, Amar Budhiraja, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293, Online. Association for Computational Linguistics.

David D. Laitin, Rajesh Ramachandran, and Stephen L. Walter. 2019. The legacy of colonial language policies and their impact on student learning: Evidence from an experimental program in cameroon. Economic Development and Cultural Change, 68(1):239–272.

Yinhan Liu, Jiatao Gu, Naman Goyal, Xian Li, Sergey Edunov, Marjan Ghazvininejad, Mike Lewis, and Luke Zettlemoyer. 2020. Multilingual denoising pretraining for neural machine translation. Transactions of the Association for Computational Linguistics, 8:726–742.

Alexandre Magueresse, Vincent Carles, and Evan Heetderks. 2020. Low-resource languages: A review of past work and future challenges. Preprint, arXiv:2006.07264.

Shamsuddeen Hassan Muhammad, Idris Abdulmumin, Abinew Ali Ayele, Nedjma Ousidhoum, David Ifeoluwa Adelani, Seid Muhie Yimam, Ibrahim Sa'id Ahmad, Meriem Beloucif, Saif M. Mohammad, Sebastian Ruder, Oumaima Hourrane, Pavel Brazdil, Felermino Dário Mário António Ali, Davis David, Salomey Osei, Bello Shehu Bello, Falalu Ibrahim, Tajuddeen Gwadabe, Samuel Rutunda, Tadesse Belay, Wendimu Baye Messelle, Hailu Beshada Balcha, Sisay Adugna Chala, Hagos Tesfahun Gebremichael, Bernard Opoku, and Steven Arthur. 2023. Afrisenti: A twitter sentiment analysis benchmark for african languages. Preprint, arXiv:2302.08956.

Shamsuddeen Hassan Muhammad, David Ifeoluwa Adelani, Ibrahim Said Ahmad, Idris Abdulmumin, Bello Shehu Bello, Monojit Choudhury, Chris C. Emezue, Anuoluwapo Aremu, Saheed Abdul, and Pavel Brazdil. 2022. Naijasenti: A nigerian twitter sentiment corpus for multilingual sentiment analysis. In International Conference on Language Resources and Evaluation.

Benjamin Muller, Antonios Anastasopoulos, Benoît Sagot, and Djamé Seddah. 2021. When being unseen from mBERT is just the beginning: Handling new languages with multilingual language models. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 448–462, Online. Association for Computational Linguistics.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, Taiwo Fagbohungbe, Solomon Oluwole Akinola, Shamsuddeen Muhammad, Salomon Kabongo Kabenamualu, Salomey Osei, Freshia Sackey, Rubungo Andre Niyongabo, Ricky Macharm, Perez Ogayo, Orevaoghene Ahia, Musie Meressa Berhe, Mofetoluwa Adeyemi, Masabata Mokgesi-Selinga, Lawrence Okegbemi, Laura Martinus, Kolawole Tajudeen, Kevin Degila, Kelechi Ogueji, Kathleen Siminyu, Julia Kreutzer, Jason Webster, Jamiil Toure Ali, Jade Abbott, Iroro Orife, Ignatius Ezeani, Idris Abdulkadir Dangana, Herman Kamper, Hady Elsahar, Goodness Duru, Ghollah Kioko, Murhabazi Espoir, Elan van Biljon, Daniel Whitenack, Christopher Onyefuluchi, Chris Chinenye Emezue, Bonaventure F. P. Dossou, Blessing Sibanda, Blessing Bassey, Ayodele Olabiyi, Arshath Ramkilowan, Alp Öktem, Adewale Akinfaderin, and Abdallah Bashir. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160, Online. Association for Computational Linguistics.

Hellina Hailu Nigatu, Atnafu Lambebo Tonja, Benjamin Rosman, Thamar Solorio, and Monojit Choudhury. 2024. The zeno's paradox of 'low-resource' languages. In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 17753–17774, Miami, Florida, USA. Association for Computational Linguistics.

Jessica Ojo, Kelechi Ogueji, Pontus Stenetorp, and David Ifeoluwa Adelani. 2024. How good are large language models on african languages? Preprint, arXiv:2311.07978.

Iroro Orife, Julia Kreutzer, Blessing Sibanda, Daniel Whitenack, Kathleen Siminyu, Laura Martinus, Jamiil Toure Ali, Jade Abbott, Vukosi Marivate, Salomon Kabongo, Musie Meressa, Espoir Murhabazi, Orevaoghene Ahia, Elan van Biljon, Arshath Ramkilowan, Adewale Akinfaderin, Alp Öktem, Wole Akin, Ghollah Kioko, Kevin Degila, Herman Kamper, Bonaventure Dossou, Chris Emezue, Kelechi Ogueji, and Abdallah Bashir. 2020. Masakhane – machine translation for africa. Preprint, arXiv:2003.11529.

Surangika Ranathunga, En-Shiun Annie Lee, Marjana Prifti Skenduli, Ravi Shekhar, Mehreen Alam, and Rishemjit Kaur. 2023. Neural machine translation for low-resource languages: A survey. ACM Comput. Surv., 55(11).

Shashank Rathi, Siddhesh Pande, Harshwardhan Atkare, Rahul Tangsali, Aditya Vyawahare, and Dipali Kadam. 2023. Trinity at SemEval-2023 task 12: Sentiment analysis for low-resource African languages using Twitter dataset. In Proceedings of the 17th International Workshop on Semantic Evaluation (SemEval-2023), pages 1161–1165, Toronto, Canada. Association for Computational Linguistics.

Ricardo Rei, Craig Stewart, Ana C Farinha, and Alon Lavie. 2020. Comet: A neural framework for mt evaluation. Preprint, arXiv:2009.09025.

Machel Reid, Junjie Hu, Graham Neubig, and Yutaka Matsuo. 2021. AfroMT: Pretraining strategies and reproducible benchmarks for translation of 8 African languages. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing, pages 1306–1320, Online and Punta Cana, Dominican Republic. Association for Computational Linguistics.

Nathaniel R. Robinson, Perez Ogayo, David R. Mortensen, and Graham Neubig. 2023. Chatgpt mt: Competitive for high- (but not low-) resource languages. Preprint, arXiv:2309.07423.

Oleh Shliazhko, Alena Fenogenova, Maria Tikhonova, Anastasia Kozlova, Vladislav Mikhailov, and Tatiana Shavrina. 2024. mGPT: Few-shot learners go multilingual. Transactions of the Association for Computational Linguistics, 12:58–79.

Kathleen Siminyu, Godson Kalipe, Davor Orlic, Jade Abbott, Vukosi Marivate, Sackey Freshia, Prateek Sibal, Bhanu Neupane, David I. Adelani, Amelia Taylor, Jamiil Toure ALI, Kevin Degila, Momboladji Balogoun, Thierno Ibrahima DIOP, Davis David, Chayma Fourati, Hatem Haddad, and Malek Naski. 2021. Ai4d – african language program. Preprint, arXiv:2104.02516.

Shivalika Singh, Angelika Romanou, Clémentine Fourrier, David I. Adelani, Jian Gang Ngui, Daniel Vila-Suero, Peerat Limkonchotiwat, Kelly Marchisio, Wei Qi Leong, Yosephine Susanto, Raymond Ng, Shayne Longpre, Wei-Yin Ko, Madeline Smith, Antoine Bosselut, Alice Oh, Andre F. T. Martins, Leshem Choshen, Daphne Ippolito, Enzo Ferrante, Marzieh Fadaee, Beyza Ermis, and Sara Hooker. 2024a. Global mmlu: Understanding and addressing cultural and linguistic biases in multilingual evaluation. Preprint, arXiv:2412.03304.

Shivalika Singh, Freddie Vargus, Daniel Dsouza, Börje F. Karlsson, Abinaya Mahendiran, Wei-Yin Ko, Herumb Shandilya, Jay Patel, Deividas Mataciunas, Laura OMahony, Mike Zhang, Ramith Hettiarachchi, Joseph Wilson, Marina Machado, Luisa Souza Moura, Dominik Krzemiński, Hakimeh Fadaei, Irem Ergün, Ifeoma Okoh, Aisha Alaagib, Oshan Mudannayake, Zaid Alyafeai, Vu Minh Chien, Sebastian Ruder, Surya Guthikonda, Emad A. Alghamdi, Sebastian Gehrmann, Niklas Muennighoff, Max Bartolo, Julia Kreutzer, Ahmet Üstün, Marzieh Fadaee, and Sara Hooker. 2024b. Aya dataset: An open-access collection for multilingual instruction tuning. Preprint, arXiv:2402.06619.

Matthew Snover, Bonnie Dorr, Rich Schwartz, Linnea Micciulla, and John Makhoul. 2006. A study of translation edit rate with targeted human annotation. In Proceedings of the 7th Conference of the Association for Machine Translation in the Americas: Technical Papers, pages 223–231, Cambridge, Massachusetts, USA. Association for Machine Translation in the Americas.

Gemini Team, Rohan Anil, Sebastian Borgeaud, Jean-Baptiste Alayrac, Jiahui Yu, Radu Soricut, Johan Schalkwyk, Andrew M Dai, Anja Hauth, Katie Millican, et al. 2023. Gemini: a family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

NLLB Team, Marta R. Costa-jussà, James Cross, Onur Çelebi, Maha Elbayad, Kenneth Heafield, Kevin Heffernan, Elahe Kalbassi, Janice Lam, Daniel Licht, Jean Maillard, Anna Sun, Skyler Wang, Guillaume Wenzek, Al Youngblood, Bapi Akula, Loic Barrault, Gabriel Mejia Gonzalez, Prangthip Hansanti, John Hoffman, Semarley Jarrett, Kaushik Ram Sadagopan, Dirk Rowe, Shannon Spruit, Chau Tran, Pierre Andrews, Necip Fazil Ayan, Shruti Bhosale, Sergey Edunov, Angela Fan, Cynthia Gao, Vedanuj Goswami, Francisco Guzmán, Philipp Koehn, Alexandre Mourachko, Christophe Ropers, Safiyyah Saleem, Holger Schwenk, and Jeff Wang. 2022. No language left behind: Scaling human-centered machine translation. Preprint, arXiv:2207.04672.

Jörg Tiedemann. 2016. Finding alternative translations in a large corpus of movie subtitle. In Proceedings of the Tenth International Conference on Language Resources and Evaluation (LREC'16), pages 3518–3522, Portorož, Slovenia. European Language Resources Association (ELRA).

Jörg Tiedemann. 2012. Parallel data, tools and interfaces in opus. In Proceedings of the Eight International Conference on Language Resources and Evaluation (LREC'12), Istanbul, Turkey. European Language Resources Association (ELRA).

Jiayi Wang, David Ifeoluwa Adelani, Sweta Agrawal, Marek Masiak, Ricardo Rei, Eleftheria Briakou, Marine Carpuat, Xuanli He, Sofia Bourhim, Andiswa Bukula, Muhidin Mohamed, Temitayo Olatoye, Tosin Adewumi, Hamam Mokayed, Christine Mwase, Wangui Kimotho, Foutse Yuehgoh, Anuoluwapo Aremu, Jessica Ojo, Shamsuddeen Hassan Muhammad, Salomey Osei, Abdul-Hakeem Omotayo, Chiamaka Chukwuneke, Perez Ogayo, Oumaima Hourrane, Salma El Anigri, Lolwethu Ndolela, Thabiso Mangwana, Shafie Abdi Mohamed, Ayinde Hassan, Oluwabusayo Olufunke Awoyomi, Lama Alkhaled, Sana Al-Azzawi, Naome A. Etori, Millicent Ochieng, Clemencia Siro, Samuel Njoroge, Eric Muchiri, Wangari Kimotho, Lyse Naomi Wamba Momo, Daud Abolade, Simbiat Ajao, Iyanuoluwa Shode, Ricky Macharm, Ruqayya Nasir Iro, Saheed S. Abdullahi, Stephen E. Moore, Bernard Opoku, Zainab Akinjobi, Abeeb Afolabi, Nnaemeka Obiefuna, Onyekachi Raphael Ogbu, Sam Brian, Verrah Akinyi Otiende, Chinedu Emmanuel Mbonu, Sakayo Toadoum Sari, Yao Lu, and Pontus Stenetorp. 2024. Afrimte and africomet: Enhancing comet to embrace under-resourced african languages. Preprint, arXiv:2311.09828.

Ruiqi Wang, Jiyu Guo, Cuiyun Gao, Guodong Fan, Chun Yong Chong, and Xin Xia. 2025. Can llms replace human evaluators? an empirical study of llm-as-a-judge in software engineering. Preprint, arXiv:2502.06193.

Barack Wanjawa, Lilian Wanzare, Florence Indede, Owen McOnyango, Edward Ombui, and Lawrence Muchemi. 2023. Kencorpus: A kenyan language corpus of swahili, dholuo and luhya for natural language processing tasks. Journal for Language Technology and Computational Linguistics, 36(2):1–27.

Chris Wendler, Veniamin Veselovsky, Giovanni Monea, and Robert West. 2024. Do llamas work in English? on the latent language of multilingual transformers. In Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 15366–15394, Bangkok, Thailand. Association for Computational Linguistics.

Guillaume Wenzek, Marie-Anne Lachaux, Alexis Conneau, Vishrav Chaudhary, Francisco Guzmán, Armand Joulin, and Edouard Grave. 2019. Ccnet: Extracting high quality monolingual datasets from web crawl data. Preprint, arXiv:1911.00359.

John Wieting, Taylor Berg-Kirkpatrick, Kevin Gimpel, and Graham Neubig. 2019. Beyond BLEU: Training neural machine translation with semantic similarity. In Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics, pages 4344–4355, Florence, Italy. Association for Computational Linguistics.

BigScience Workshop, Teven Le Scao, Angela Fan, Christopher Akiki, Ellie Pavlick, Suzana Ilić, Daniel Hesslow, Roman Castagné, Alexandra Sasha Luccioni, François Yvon, et al. 2022. Bloom: A 176b-parameter open-access multilingual language model. arXiv preprint arXiv:2211.05100.

Linting Xue, Noah Constant, Adam Roberts, Mihir Kale, Rami Al-Rfou, Aditya Siddhant, Aditya Barua, and Colin Raffel. 2021. mT5: A massively multilingual pre-trained text-to-text transformer. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 483–498, Online. Association for Computational Linguistics.

Wenhao Zhu, Hongyi Liu, Qingxiu Dong, Jingjing Xu, Shujian Huang, Lingpeng Kong, Jiajun Chen, and Lei Li. 2024. Multilingual machine translation with large language models: Empirical results and analysis. Preprint, arXiv:2304.04675.

Ahmet Üstün, Viraat Aryabumi, Zheng-Xin Yong, Wei-Yin Ko, Daniel D'souza, Gbemileke Onilude, Neel Bhandari, Shivalika Singh, Hui-Lee Ooi, Amr Kayid, Freddie Vargus, Phil Blunsom, Shayne Longpre, Niklas Muennighoff, Marzieh Fadaee, Julia Kreutzer, and Sara Hooker. 2024. Aya model: An instruction finetuned open-access multilingual language model. Preprint, arXiv:2402.07827.

## A Mbinu ya Jumla ya Hesabu za Makala

p15-01.png

Jedwali 4: Idadi ya jumla ya makala na uwiano kati ya lugha zenye rasilimali nyingi (HR) na lugha za Afrika (2020-2024). Uwiano unaonyesha tofauti katika uonekanaji wa utafiti, ambapo nambari kubwa zinaashiria ukosefu mkubwa wa usawa katika uwakilishi. Neno la utafutaji: "multilingual" "X" "large language models"

## B Vipimo vya Kina vya Tathmini

Kiambatisho hiki kinatoa ulinganisho zaidi wa tathmini ya ChrF++ kwa kila lugha. Jedwali la 5 linalinganisha modeli yetu iliyorekebishwa kwa kina dhidi ya baseline ya Llama-3.2-1B, Google Translate (GT), na modeli za kisasa za tafsiri (NLLB-Dist-600M na NLLB-1.3B) katika lugha 31 za Afrika.

p16-01.png

Jedwali la 5: Alama za kina za tathmini ya ChrF++ katika lugha 31 za Afrika. Jedwali linalinganisha modeli ya baseline ya Llama-1B, modeli yetu iliyorekebishwa kwa kina (Yetu), Google Translate (GT), na saizi mbili za modeli ya No Language Left Behind (NLLB-Dist-600M na NLLB-1.3B). Vistari (–) vinaonyesha pale ambapo lugha hazikuungwa mkono.

## C Tafsiri za Muhtasari

Ten spyte daarvan dat Afrika-tale byna een derde van die wêreld se tale verteenwoordig, word hulle steeds krities onderbedien deur moderne NLP-tegnologieë, met 88 persent wat as erg onderverteenwoordig of heeltemal geïgnoreer word in rekenaarlinguistiek.

Ons bied die Afrika-tale Lab (All Lab), 'n omvattende navorsingsinisiatief wat hierdie tegnologiese gaping aanspreek deur sistematiese data-insameling, modelontwikkeling en empiriese analise.

Ons bydraes sluit in: (1) 'n kwaliteit-beheerde datainsamelingspyplyn, wat die grootste gevalideerde Afrika-multimodale spraak- en teksdatastel lewer wat strek oor 40 tale met 19 miljard tekstekens en 12,628 uur se belynde spraakdata; 2.

(2) uitgebreide eksperimentele validering wat toon dat selfs beskeie skaalmodelle, wanneer dit op geteikende taaldata ingestel is, aansienlike verbeterings oor onopgeleide basislyne behaal, gemiddeld +23.69 ChrF ++, +0.33 COMET en +15.34 BLEU punte oor 31 geëvalueerde tale;

en (3) 'n vergelykende analise teen Google Translate waarin 'n 1B-parametermodel die kommersiële stelsel in verskeie tale, insluitend Yoruba en Twi, ooreenstem of oortref, wat onthul dat dataskort, eerder as modelskaal, die primêre knelpunt vir NLP met lae hulpbronne vorm, en wat daarop dui dat sistematiese datastelontwikkeling buitensporige opbrengste vir tale met lae hulpbronne lewer.

Kielelezo cha 4: Tafsiri ya Kiafrikana

ምንም እንኳን አንድ ሦስተኛ የሚሆኑት የዓለም ቋንቋዎች ቢወክሉም ፣ የአፍሪካ ቋንቋዎች በዘመናዊ የኤን.

የአፍሪካ ቋንቋዎች ላብራቶሪ (ሁሉም ላብ) ፣ በስልታዊ የመረጃ አሰባሰብ ፣ በሞዴል ልማት እና በተግባራዊ ትንተና ይህንን የቴክኖሎጂ ክፍተት የሚፈታ አጠቃላይ የምርምር ተነሳሽነት እናቀርባለን ።

የእኛ አስተዋፅዖዎች የሚከተሉትን ያካትታሉ- (1) በጥራት ቁጥጥር የሚደረግ የመረጃ አሰባሰብ መስመር ፣ ትልቁን የተረጋገጠ የአፍሪካ ብዝሃ-ሞዳል ንግግርን እና የጽሑፍ የውሂብ ስብስብን በ 40 ቋንቋዎች በ 19 ቢሊዮን የጽሑፍ ምልክቶች እና በ 12,628 ሰዓታት የተስተካከለ የንግግር መረጃ ያሰራጫል ።

(2) ሰፊ የሙከራ ማረጋገጫ በተቀነባበረ ቋንቋ መረጃ ላይ በተቀነባበረ ቋንቋ ሲቀናበሩ መጠነኛ ሞዴሎች እንኳን በተሻሻሉ የባህርይ መለኪያዎች ላይ ከፍተኛ ማሻሻያዎችን እንደሚያገኙ ያሳያል, በአማካይ + 23.69 ChrF ++, + 0.33 COMET እና + 15.34 BLEU በ 31 ቋንቋዎች የተገመገሙ ቋንቋዎች;

እና (3) በ Google ላይ የተነጻጸረ ትንታኔ ትርጉም በዮሩባ እና በትዊ ጨምሮ በበርካታ ቋንቋዎች የንግድ ስርዓቱን የሚያሟላ ወይም የሚበልጥ ሲሆን ይህም የመረጃ እጥረት ከሞዴል ሚዛን ይልቅ የዝቅተኛ ሀብት ኤንፒኤል ዋና ችግር መሆኑን በመግለጽ እና ስልታዊ የውሂብ ስብስብ ልማት ለዝቅተኛ ሀብት ቋንቋዎች ያልተመጣጠነ ውጤት ያስገኛል ።

Kielelezo cha 5: Tafsiri ya Kiamhari

Nangona imele phantse isinye kwisithathu seelwimi zehlabathi, iilwimi zesiNtu zisaxhatshazwa kakhulu zizixhobo zale mihla ze-NLP, kunye ne-88 pesenti echazwa njengezixhaphake kakhulu okanye ezingahoywanga kwaphela kwiilwimi zekhompyutha.

Sibonisa iLebhu yeeLwimi zaseAfrika (Zonke iiLabhu), inyathelo elibanzi lophando elijongana nesi sithuba sobuchwephesha ngokuqokelelwa kwedatha ngokucwangcisiweyo, uphuhliso lwemodeli, kunye nohlalutyo lobungqina.

Igalelo lethu libandakanya: (1) umbhobho wokuqokelela idatha elawulwa ngumgangatho, ovelisa eyona ntetho inkulu yase-Afrika yentetho yeendlela ezininzi kunye nedatha yokubhaliweyo eqala kwiilwimi ezingama-40 ezinamathelwano angama-19 ezigidi kunye neeyure ezili-12,628 zedatha yentetho ehambelanayo;

(2) ukuqinisekiswa okubanzi kokuvavanywa okubonisa ukuba nakwiimodeli ezinomgangatho othobekileyo, xa zilungiswe kakuhle kwidatha yolwimi ekujoliswe kuyo, zifezekisa ukuphuculwa okukhulu ngaphezulu kweziseko ezingafundiswanga, umyinge + 23.69 ChrF++, + 0.33 COMET, kunye + 15.34 amanqaku e-BLEU kwiilwimi ezingama-31 ezivavanyiweyo;

kunye (3) uhlalutyo oluthelekisayo ngokuchasene ne-Google Translate apho imodeli ye-1B-parameter ifaniswe okanye idlule kwinkqubo yorhwebo kwiilwimi ezininzi kubandakanya iYoruba kunye neTwi, ityhila ukuba ukunqongophala kwedatha, endaweni yesikali semodeli, yeyona nto iphambili kwi-NLP yezixhobo eziphantsi, kwaye iphakamisa ukuba uphuhliso lwedatha olucwangcisiweyo luneengxelo ezingalinganiyo kwiilwimi ezisezantsi.

Kielelezo cha 6: Tafsiri ya Kixhosa

Licha ya kuwakilisha karibu theluthi moja ya lugha za ulimwengu, lugha za Kiafrika zinabaki bila kuhudumiwa na teknolojia za kisasa za NLP, na 88 zinawekwa kama zisizowakilishwa sana au kupuuzwa kabisa katika lugha za hesabu.

Tunawasilisha Maabara ya Lugha za Kiafrika (Maabara Yote), mpango kamili wa utafiti ambao unashughulikia pengo hili la kiteknolojia kupitia ukusanyaji wa data, ukuzaji wa modeli, na uchambuzi wa kisayansi.

Michango yetu ni pamoja na: (1) bomba la ukusanyaji wa data linalodhibitiwa na ubora, kutoa hotuba kubwa zaidi iliyohakikishwa ya Kiafrika na dataset ya maandishi inayozunguka lugha 40 na ishara za maandishi bilioni 19 na masaa 12,628 ya data ya hotuba iliyolingana;

(2) uthibitisho wa majaribio ya kina unaonyesha kuwa hata mifano ya kiwango cha chini, wakati imefungwa vizuri kwenye data ya lugha inayolengwa, inafikia maboresho makubwa juu ya msingi usio na mafunzo, wastani + 23.69 ChrF + + 0.33 COMET, na + 15.34 BLEU inaonyesha lugha 31 zilizopimwa;

na (3) uchambuzi wa kulinganisha dhidi ya Google Tafsiri ambayo 1B-kigezo mfano kuendana au kuzidi mfumo wa kibiashara katika lugha kadhaa ikiwa ni pamoja na Yoruba na Twi, akifafanua kuwa data uhaba, badala ya mfano wadogo, hufanya kikwazo kikuu kwa NLP chini rasilimali, na kupendekeza kwamba utaratibu wa maendeleo ya dataset mavuno kubwa anarudi kwa ajili ya lugha chini rasilimali.

Kielelezo cha 7: Tafsiri ya Kiswahili

Kunyangwe ichimiririra chikamu chimwe muzvitatu chemitauro yepasirese, mitauro yeAfrica inoramba isina kunyatsochengetedzwa nehunyanzvi hweNLP hwazvino, iine 88 muzana inoratidzwa zvakanyanya kusarongeka kana kuregeredzwa zvachose mumitauro yekomputa.

Isu tinopa iyo African Languages Lab (All Lab), yakazara yekutsvagisa chirongwa chinotarisana neiyi tekinoroji gwanza kuburikidza nekuunganidzwa kwedata, kusimudzira modhi, uye kuongorora kwesimba.

Mipiro yedu inosanganisira: (1) yepamusoro-yakatarwa data yekuunganidza pombi, ichipa yakakura yakasimbiswa yeAfrica yakawanda-modhi kutaura uye zvinyorwa dhatabhesi inotora mitauro makumi mana ine 19 bhiriyoni zvinyorwa zviratidzo uye maawa gumi nemaviri e data rekutaura data;

(2) yakakura experimental validation ichiratidza kuti kunyange mwero-pamwero yokutevedzera, kana wakanyatsorongwa pamusoro zvakanangwa mutauro Data, vabudirire zvikuru kuvandudzika pamusoro untrained baselines, avhareji + 23.69 ChrF ++, + 0.33 COMET, uye + 15.34 BLEU pfungwa mhiri 31 dzinoongororwa mitauro;

uye (3) kuongorora kuenzanisa kunopesana neGoogle Dudziro umo 1B-paramende modhi yakaenzaniswa kana kupfuura iyo yekutengesa sisitimu mumitauro yakati wandei kusanganisira Yoruba neTwi, ichiratidza kuti kushomeka kwedata, panzvimbo pechimiro chesekondi, kunopa mukana wekutanga wekuburitsa mari yepasi-NLP, uye kuratidza kuti dhizaini dhizaini yekuvandudza inopa zvisingaenzaniswi kudzoka kune yakaderera-sosi mitauro.

Kielelezo 8: Tafsiri ya Kishona

Na dia manakaiky ny ampahatelon'ny fiteny manerantany aza ny fiteny Afrikana, dia mbola tsy voatsinjovin'ny teknolojia NLP maoderina izy ireo, izay 88 isan-jato no sokajiana ho tena tsy voaresaka na tsy noraharahiana tanteraka tamin'ny fiteny kajy.

Manolotra ny African Languages Lab (Lab) izahay, fandraisana andraikitra fikarohana feno izay miresaka ity hantsana ara-teknolojia ity amin'ny alàlan'ny fanangonana angon-drakitra, ny fampandrosoana modely ary ny fanadihadiana momba ny fitiliana.

Ny fandraisana anjara ataonay dia ahitana: (1) fantsona fanangonana tahiry mifehy kalitao, manome ny angon-drakitra afrikanina maro karazana sy lahatsoratra maro izay maharitra amin'ny fiteny 40 miaraka amin'ny famantarana an-tsoratra 19 miliara sy 12,628 ora amin'ny angon-drakitra mifanaraka amin'izany;

(2) fanandramana fanandramana goavana manaporofo fa na dia ny modely maotina aza, rehefa mifanaraka tsara amin'ny angon-drakitra voafaritra, dia mahatratra fanatsarana goavana amin'ny tsy fahampian-tsakafo, averina + 23.69 ChrF ++, + 0.33 COMET, ary + 15.34 BLEU manondro ny 31 amin'ny fiteny valo;

ary (3) fampitahana ny fandikana teny amin'ny Google izay ahitana ny maodely 1B-parametre mifanaraka na mihoatra ny rafitra ara-barotra amin'ny fiteny maro, anisan'izany ny Yoruba sy ny Twi, izay mampiseho fa ny tsy fahampian'ny angon-drakitra, fa tsy ny ambaratongan'ny maodely, no tena fototry ny olana ho an'ny NLP ambany loharano, ary manolo-kevitra fa ny fampandrosoana ny angon-drakitra miverimberina dia miteraka fiverenana tsy mifandanja ho an'ny fiteny ambany loharano.

Kielelezo 9: Tafsiri ya Kimalagasi

N'agbanyeghị na ọ na-anọchite ihe fọrọ nke nta ka ọ bụrụ otu ụzọ n'ụzọ atọ nke asụsụ ụwa, asụsụ ndị Africa ka na-enweghị nkwado teknụzụ NLP nke oge a, na 88 percent nkewa dị ka ndị na-anọchite anya ma ọ bụ na-eleghara anya kpamkpam na asụsụ kọmputa.

Anyị na-ewetara Lab Lab (All Lab), atụmatụ nyocha zuru oke nke na-edozi ọdịiche nkà na ụzụ a site na nchịkọta data, mmepe ihe nlereanya, na nyocha nyocha. Onyinye anyị gụnyere: (1) pipeline nchịkọta data naachịkwa nke ọma, na-enye nkwupụta okwu na ederede ederede nke Africa kachasị ukwuu na ederede ederede 40 na ijeri ederede ederede 19 na oge 12,628 nke data okwu jikọtara;

(2) nkwado nnwale sara mbara nke na-egosi na ọbụna ụdị ndị dị ala, mgbe a na-ege ntị nke ọma na data asụsụ ezubere iche, na-enweta ọganihu dị ukwuu karịa ntọala ndị na-enweghị ọzụzụ, nkezi +23.69 ChrF +, +0.33 COMET, na +15.34 BLEU isi gafee asụsụ 31 a nyochara; na (3) nyocha ntụnyere megide Google Translate nke ụdị 1B-parameter dabara ma ọ bụ karịa usoro azụmahịa n'ọtụtụ asụsụ gụnyere Yoruba na Twi, na-ekpughe na ụkọ data, kama ịbụ ọnụ ọgụgụ nlereanya, bụ isi ihe na-akpata NLP dị ala, ma na-atụ aro na mmepe dataset na-eweta nloghachi na-enweghị atụ maka asụsụ ndị dị ala.

Kielelezo 10: Tafsiri ya Kiigbo

Duk da wakiltar kusan kashi aya bisa uku na harsunan duniya, harsunan Afirka sun kasance masu matukar damuwa da fasahar NLP ta zamani, tare da kashi 88 cikin ari da aka ƙayyade a matsayin masu tsananin rauni ko kuma ba a kula da su gaba aya a cikin ilimin harshe na lissafi.

Muna gabatar da Labaran Harsunan Afirka (All Lab), cikakken shirin bincike wanda ke magance wannan gibin fasaha ta hanyar tattara bayanai na yau da kullun, haaka samfur, da kuma bincike mai zurfi.

Gudummawarmu sun haa da: (1) bututun tattara bayanai mai sarrafa inganci, wanda ke samar da mafi girman ingantaccen magana da rubutu na Afirka da yare 40 tare da alamomin rubutu biliyan 19 da awanni 12,628 na bayanan magana masu daidaitawa;

(2) cikakken ingantaccen gwaji wanda ke nuna cewa ko da ƙananan samfura, idan aka gyara su akan bayanan harshe da aka yi niyya, suna samun ci gaba mai yawa akan tushen da ba a horar da su ba, matsakaicin maki +23.69 ChrF++, +0.33 COMET, da +15.34 BLEU a cikin harsuna 31 da aka kimanta;

da (3) wani bincike na kwatanta da Google Translate wanda a cikinsa 1B-siga model ya dace ko ya zarce tsarin kasuwanci a cikin harsuna da yawa ciki har da Yarbanci da Twi, yana nuna cewa ƙarancin bayanai, maimakon ma'auni na ƙira, ya zama babban abin toshewa don ƙarancin albarkatu NLP, kuma yana ba da shawarar cewa haakar bayanan tsarin yana haifar da dawowar da ba ta dace ba ga harsunan ƙarancin albarkatu.

Kielelezo 11: Tafsiri ya Kihausa

p18-patch01.png

Kielelezo 12: Tafsiri ya Kiarabu

In kasta oo ay matalayaan ku dhowaad saddex-meelood meel ka mid ah luqadaha adduunka, haddana luqadaha Afrika waxay weli yihiin kuwo aan si dhab ah loo adeegsan teknoolojiyadda casriga ah ee NLP, iyada oo 88 boqolkiiba lagu tilmaamay inay yihiin kuwo si aad ah looga maarmay ama gebi ahaanba loo iska indho-tiray luqadaha xisaabta.

Waxaan soo bandhigeynaa Luqadaha Afrika Lab (Dhammaan Lab), oo ah hindise cilmi baaris oo dhameystiran oo wax ka qabanaya farqiga farsamo ee ku yimid xogta nidaamsan, horumarinta moodalka, iyo falanqaynta wax ku oolka ah.

Waxqabadkayagu waxaa ka mid ah: (1) dhuun xog ururin tayo leh oo la xakameeyay, oo soo saaraysa hadalka ugu badan ee la xaqiijiyay ee Afrikaanka ah ee qaabab badan leh iyo xogta qoraalka oo ku baahsan 40 luqadood oo leh astaamaha qoraalka 19 bilyan iyo 12,628 saacadood oo xogta hadalka isku toosan;

(2) ansaxinta tijaabo ballaaran oo muujinaya in xitaa moodooyinka yaryar, marka si wanaagsan loo habeeyo xogta luqadda la beegsaday, ay gaaraan horumarin la taaban karo oo ku saabsan xariiqyada aan la tababbarin, celcelis ahaan + 23.69 ChrF ++, + 0.33 COMET, iyo + 15.34 BLEU dhibcood oo dhan 31 luqadood oo la qiimeeyay;

iyo (3) falanqayn isbarbar dhig ah oo ka dhan ah Google Translate oo ah qaabka 1B-ga oo la jaanqaaday ama ka sarreeyay nidaamka ganacsiga ee luqado dhowr ah oo ay ka mid yihiin Yoruba iyo Twi, iyagoo muujinaya in xogta yaraanta, halkii ay ka ahaan lahayd cabbirka moodalka, ay ka dhigan tahay godadka hoose ee NLP, waxayna soo jeedinayaan in horumarinta xogta nidaamsan ay soo saarto soo celinta aan habboonayn ee luqadaha hoose ee kheyraadka yar.

Kielelezo 13: Tafsiri ya Kisomali
