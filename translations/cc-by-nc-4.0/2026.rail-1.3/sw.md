> Machine translation (sw) of "Mining Large Language Models for Low-Resource Language Data: Comparing Elicitation Strategies for Hausa and Fongbe" by Mahounan Pericles Adjovi, Roald Eiselen, Prasenjit Mitra, https://aclanthology.org/2026.rail-1.3/, licensed Creative Commons Attribution-NonCommercial 4.0 International (https://creativecommons.org/licenses/by-nc/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## Uchimbaji wa Miundo Mikubwa ya Lugha kwa Data ya Lugha yenye Rasilimali Chache: Kulinganisha Mikakati ya Kuibua Data kwa Kihausa na Kifongbe

Mahounan Pericles Adjovi, Roald Eiselen, Prasenjit Mitra

**Taasisi**  
Mahounan Pericles Adjovi1, Roald Eiselen2, Prasenjit Mitra1  
1Carnegie Mellon University Africa, Kigali, Rwanda  
2Centre for Text Technology, North-West University, Potchefstroom, South Africa  
, , 

## Muhtasari

Miundo mikubwa ya lugha (LLM) inafunzwa kwa data iliyochangiwa na jamii za lugha yenye rasilimali chache, ikijumuisha seti za data zilizoratibiwa kama vile MasakhaNER na MAFAND-MT, lakini maarifa ya kiisimu yaliyosimbwa katika miundo hii bado yanapatikana tu kupitia API za kibiashara. Makala hii inachunguza iwapo maagizo ya kimkakati yanaweza kutoa data za maandishi zinazoweza kutumika kutoka LLMs kwa lugha mbili za Afrika Magharibi: Hausa (Afroasiatic, takriban wasemaji milioni 80) na Fongbe (Niger-Congo, takriban wasemaji milioni 2). Tunalinganisha kwa utaratibu aina sita za kazi za kuibua data: uandishi wa ubunifu, maandishi ya kiuamilifu, maarifa yaliyopangwa, mazungumzo, vichunguzi vya kubadilisha mada, na uzalishaji wenye vikwazo katika LLM mbili za kibiashara (GPT-4o Mini na Gemini 2.5 Flash). Matokeo yaliyozalishwa yanatathminiwa kwa usahihi wa kiisimu, utofauti wa kileksika, wigo wa vikoa, na viwango vya ubadilishaji msimbo kupitia vipimo vya tathmini otomatiki. Matokeo yetu yanafichua kuwa mkakati wa kuibua data unaathiri kwa kiasi kikubwa ubora wa matokeo na kwamba mikakati bora inatofautiana kwa lugha: Kihausa hunufaika kutokana na kazi za kuongeza wingi kama vile maandishi ya kiuamilifu na mazungumzo, wakati Kifongbe kinahitaji vidokezo vyenye vikwazo vingi vinavyolazimisha matokeo ya lugha moja. GPT-4o Mini hutoa maneno ya lugha lengwa yanayoweza kutumika mara 6–41 zaidi kwa kila wito wa API kuliko Gemini, ingawa Gemini inafikia usafi wa juu wa lugha kwa Kifongbe kwenye kazi zenye vikwazo. Tunatoa mfumo wa vitendo kwa jamii za lugha yenye rasilimali chache ili kuongeza uchimbaji wa data inayoweza kutumika kutoka kwa LLM na kutoa korasi zote zilizozalishwa na msimbo.

## Maneno Muhimu

lugha zenye rasilimali chache, NLP ya Afrika, uchimbaji wa data, miundo mikubwa ya lugha, Kihausa, Kifongbe, uundaji wa rasilimali

## 1. Utangulizi

Teknolojia za Uchakataji wa Lugha Asilia (NLP) bado hazipatikani kwa kiasi kikubwa kwa wazungumzaji wa Lugha nyingi za Afrika kutokana na uhaba mkubwa wa data (Joshi et al., 2020). Lugha kama vile Kifongbe, lugha ya kitaifa ya Benin, na Kihausa, kinachozungumzwa sana katika Afrika Magharibi, zinakabiliwa na rasilimali chache za maandishi ya kidijitali licha ya kuwa na mamilioni ya wazungumzaji. Wakati huo huo, miundo mikubwa ya lugha (LLMs) imefunzwa kwa data ya kiwango cha wavuti inayojumuisha michango kutoka kwa jamii hizi za lugha, ikijumuisha seti za data za kitaaluma zilizoratibiwa kama vile MasakhaNER 2.0 (Adelani et al., 2022b) na MAFAND-MT (Adelani et al., 2022a). Maarifa ya kiisimu yaliyofyonzwa kutoka kwa vyanzo hivi yanapatikana ndani ya LLM za kibiashara, lakini hurudi kwa jamii hizi tu kupitia ufikiaji wa API unaolipiwa. Swali la kawaida linajitokeza: je, tunaweza kuchimba kwa utaratibu data ya lugha inayoweza kutumika kutoka kwa miundo hii ili kuunda rasilimali mpya kwa jamii zile zile ambazo data zao zilisaidia kuziunda?

Swali hili lina umuhimu wa kivitendo na kimaadili. Kwa upande wa kivitendo, jamii za lugha zenye rasilimali chache zinakabiliwa na tatizo muhimu la kujianzisha: kujenga mifumo ya NLP kunahitaji data, lakini ukusanyaji wa data ni ghali na wa polepole. Ikiwa LLM zinaweza kutumika kama chanzo bora cha data ya maandishi katika nyanja mbalimbali, hii inaweza kuharakisha uundaji wa rasilimali kwa lugha ambapo upanuzi wa maandishi bado ni pengo muhimu la kipaumbele. Kwa upande wa kimaadili, uhusiano kati ya data ya mafunzo ya LLM na manufaa kwa jamii hauna ulinganifu: jamii za lugha huchangia data inayoongeza thamani ya kibiashara ya LLM, lakini hupokea manufa finyu kwa malipo. Kuendeleza mbinu za kimfumo za kutoa maarifa ya kilugha kutoka kwa LLM kunawakilisha hatua ya kivitendo kuelekea kusawazisha upya uhusiano huu.

Kutoa data ya lugha inayoweza kutumika kutoka kwa LLM si jambo rahisi kwa sababu kadhaa. Kwanza, ubora wa uzalishaji wa LLM hutofautiana kwa kiasi kikubwa katika lugha zenye rasilimali chache, kukiwa na mapungufu makubwa ya utendaji yaliyothibitishwa hata miongoni mwa lugha za Afrika zenye mamilioni ya wazungumzaji (Robinson et al., 2023; Hendy et al., 2023). Pili, maandishi yanayozalishwa mara nyingi huonyesha uchanganyaji wa msimbo na lugha za kikoloni: Kiingereza kwa Kihausa, Kifaransa kwa Kifongbe, hali inayopunguza manufaa yake kama data ya mafunzo ya lugha moja (Orife et al., 2020). Tatu, kwa lugha za toni kama Kifongbe, LLM mara nyingi huzalisha alama za matamshi zilizokosekana au zisizo sahihi, ambazo ni za lazima katika tahajia sanifu na hutofautisha maana ya kileksika (Lefebvre and Brousseau, 2002). Nne, haijulikani ni mikakati ipi ya kutoa maelekezo inayoongeza kwa pamoja wingi na ubora wa data inayoweza kutolewa.

Kazi za awali zimechunguza LLM kwa kazi za lugha yenye rasilimali chache hasa kupitia tafsiri ya mashine (Robinson et al., 2023; Hendy et al., 2023) au ujalizaji data kwa kazi maalum za mkondo wa chini (Whitehouse et al., 2023). Seti ya data ya Fikira (Adelani et al., 2024) ilionyesha kuwa miundo iliyorekebishwa kwa maelekezo inaweza kuzalisha data ya kimantiki kwa lugha za Afrika, lakini haikulinganisha aina za kazi za uibuaji. Kwa ufahamu wetu, hakuna utafiti ambao umechunguza kwa utaratibu mikakati ya kuibua data ili kutathmini ni kazi zipi zinazoweza kutoa data inayoweza kutumika zaidi kwa kila ombi la API kwa lugha za Afrika zenye rasilimali chache. Kazi hii inawasilisha uchunguzi wa awali wa kimajaribio kuhusu swali hili, kwa lengo la kutambua mwelekeo wenye matumaini badala ya kutoa hitimisho la uhakika.

## 1.1. Swali la Utafiti

Tunashughulikia swali kuu lifuatalo la utafiti:

Ni aina gani za kazi za kuibua data zinazoongeza wingi na ubora wa data za maandishi zinazoweza kutumika ambazo zinaweza kutolewa kutoka kwa mifano mikubwa ya lugha kwa ajili ya Kihausa na Kifongbe?

Hili linatekelezwa kupitia maswali madogo matatu:

1. Je, ubora wa lugha wa maandishi yaliyotengenezwa na LLM unabadilika vipi kulingana na aina za kazi za kuibua kwa Kihausa na Kifongbe?

2. Ni mikakati gani ya kuibua inayozalisha utofauti mkubwa wa kileksika na wigo wa vikoa kwa kila wito wa API?

3. Je, mikakati bora ya kuibua data hutofautiana kati ya lugha zenye viwango tofauti vya msaada wa LLM?

## 1.2. Muhtasari wa Michango

Taksonomia ya kimfumo ya mikakati ya kuibua data ya LLM kwa uchimbaji wa data kutoka lugha yenye rasilimali chache, iliyotathminiwa katika aina sita za kazi kwa lugha mbili za Afrika Magharibi zenye tofauti za kitipolojia (Sehemu ya 3).

Ulinganisho wa kijarabati wa LLM mbili za kibiashara unaoonyesha kuwa GPT-4o Mini inazalisha maandishi ya lugha lengwa yanayoweza kutumika mara 6–41 zaidi kuliko Gemini 2.5 Flash, ikiwa na mikakati bora inayotegemea lugha (Sehemu ya 4).

Mfumo wa vitendo na korasi zilizotolewa ili kuwawezesha jamii za lugha zenye rasilimali chache kuiga mbinu zetu (Sehemu ya 5).

## 2. Kazi Zinazohusiana

## 2.1. Rasilimali za NLP za Lugha za Afrika

Utafiti kuhusu teknolojia ya lugha ya Afrika umeharakishwa kwa kiasi kikubwa tangu 2019. Mradi wa Masakhane ulianzisha mbinu shirikishi ya tafsiri ya mashine katika Lugha za Afrika zaidi ya 30 (Nekoto et al., 2020). Juhudi zilizofuata zilizalisha viwango sanifu: MasakhaNER 2.0 kwa NER katika lugha 20 (Adelani et al., 2022b), MasakhaPOS kwa uwekaji tagi wa aina za maneno (Dione et al., 2023), na MAFAND-MT kwa tafsiri ya mashine ya kikoa cha habari (Adelani et al., 2022a).

Licha ya maendeleo haya, upatikanaji wa rasilimali bado hauna uwiano mkubwa. Chini ya taksonomia ya Joshi et al. (2020), Kihausa kinaangukia katika viwango vya kati (3–4) kutokana na uwepo wake katika vyombo vya habari vya kimataifa, wakati Kifongbe kinaangukia karibu na viwango vya chini kabisa (0–1). Tafiti za kibara zinathibitisha kwamba lugha nyingi za Afrika hazina korasi za kutosha (Hedderich et al., 2021). Kazi yetu inapendekeza uchimbaji wa data unaotegemea LLM kama kijalizo kinachoweza kupanuka kwa ujenzi wa korasi za mwongozo.

## 2.2. LLMs kwa Lugha zenye Rasilimali Chache

Robinson et al. (2023) walionyesha kuwa ChatGPT inaharibika kwa kiasi kikubwa kwa lugha za Afrika zenye rasilimali chache. Hendy et al. (2023) waligundua kushuka kwa ubora kwa utaratibu kwa lugha zenye uwepo mdogo mtandaoni. AfriDoc-MT (Alabi et al., 2025) ilitathmini utafsiri wa kiwango cha hati kwa lugha za Afrika zikiwemo Kihausa. Miundo yenye mwelekeo wa Afrika kama vile AfriBERTa (Ogueji et al., 2021) na AfroXLMR (Alabi et al., 2022) inazidi viwango vya lugha nyingi lakini inalenga ufahamu badala ya uzalishaji.

Pengo muhimu linaendelea kuwepo: hakuna hata moja ya tafiti hizi inayochunguza ni aina gani za kidokezo zinazoongeza data ya lugha inayoweza kutolewa. Kazi yetu inabadilisha swali kutoka "LLM zinafasiri vipi vizuri katika lugha X?" hadi "ni mikakati gani ya kidokezo inayotoa data inayoweza kutumika zaidi kutoka kwa LLM kwa lugha X?"

## 2.3. Ujalizaji data na Data Sanisi

Ujalizaji data unajumuisha Easy Data Augmentation (EDA) (Wei na Zou, 2019), tafsiri-nyuma (Sennrich et al., 2016), na uzalishaji unaotegemea LLM (Schick na Schütze, 2021). Whitehouse et al. (2023) walipata matokeo mchanganyiko kwa uongezaji wa LLM wa rasilimali chache. Dai na Adel (2020) walionyesha ufanisi wa uongezaji unategemea mbinu na ukubwa wa seti ya data. Seti ya data ya Fikira (Adelani et al., 2024) ilizalisha data ya hoja kwa lugha za Afrika lakini haikulinganisha mikakati ya kuibua data. Tafiti hizi hutathmini uongezaji kwa kazi mahususi za mkondo wa chini badala ya kuchunguza ni mikakati ipi inayoongeza manufaa ya jumla ya korasi.

## 3. Mbinu

Tunabuni jaribio lililodhibitiwa linalolinganisha aina sita za kazi za kuibua data katika LLM mbili na lugha mbili. Vidokezo vyote, hati, na msimbo wa tathmini vimetolewa kwa umma (tazama Kiambatisho A). Miundo kamili ya kidokezo na mifano imetolewa katika Kiambatisho D.

## 3.1. Taksonomia ya Kazi ya Kuibua

Table 1 summarizes six task types, each probing a different dimension of LLM linguistic knowledge (see Appendix D for full prompt details).

p03-01.png

Jedwali 1: Taksonomia ya kazi za kuibua: aina 6 × vidokezo 25 = 150 kwa kila lugha.

Vidokezo vya Uandishi wa Ubunifu huomba mashairi, ngano, hadithi, nyimbo, na methali kuhusu mada zinazohusiana na utamaduni. Vidokezo vya Maandishi ya Kiutendaji huomba barua, maelekezo, makala ya habari, mapishi, na matangazo. Vidokezo vya Maarifa Yaliyopangwa huomba fasili, maelezo ya kitamaduni, mifano ya sarufi, orodha za msamiati, na tafsiri. Vidokezo vya Mazungumzo huomba mazungumzo katika miktadha mbalimbali ya kijamii (sokoni, kliniki, familia, mahojiano, mazungumzo ya kibiashara). Vidokezo vya Kubadilisha Mada huanza kwenye mada inayojulikana na kubadilika hadi kikoa ambacho kwa kawaida hujadiliwa katika lugha za kikoloni, ikihitaji kuendelea katika lugha lengwa. Vidokezo vya Uzalishaji wenye Vizuizi huweka vizuizi vya msamiati, sheria za kutochanganya lugha, mahitaji ya urefu, na miundo ya kimuundo.

## 3.2. Lugha

Hausa (ISO 639-3: hau) ni lugha ya Kiafroasia inayozungumzwa na takriban watu milioni 80–100 kote Nigeria, Niger, na nchi jirani. Ina jinsia ya kisarufi, mofolojia tajiri, na uwekaji alama changamano wa wakati-hali-mtazamo (Newman, 2000). Ina mfumo sanifu wa kuandika kwa herufi za Kilatini, uwepo mkubwa kwenye wavuti, na imejumuishwa katika XLM-RoBERTa (Conneau et al., 2020). Lugha ya mawasiliano ya kikoloni ni Kiingereza.

Fongbe (ISO 639-3: fon) ni lugha ya Niger-Congo Gbe inayozungumzwa na watu takriban milioni 2 nchini Benin. Ina miundo ya vitenzi mfululizo na mfumo wa toni tatu wenye uwekaji alama lazima wa diakritiki (Lefebvre and Brousseau, 2002). Toni hutofautisha maana: kó (juu) = "mavuno," kò (chini) = "jenga," kô (shuka) = "shingo." Fongbe ina uwepo mdogo mtandaoni na haipo katika XLM-RoBERTa. Lugha ya mawasiliano ya kikoloni ni Kifaransa.

## 3.3. Miundo na Ubunifu wa Kidokezo

We evaluate GPT-4o Mini (OpenAI) and Gemini 2.5 Flash (Google), both accessed with temperature 0.7, top-p 0.95, max output 1,024 tokens, and a system prompt requiring target-language output. Each prompt template contains placeholders ({language}, {language_culture}, {colo-nial_language}) substituted at generation time.

Vidokezo vyote vimeandikwa kwa Kiingereza. Uchaguzi huu unaakisi uamuzi wa makusudi wa muundo wa majaribio: kutumia vidokezo kwa lugha ya Kiingereza hutoa kiolesura kinachodhibitiwa na kinachoweza kuzalishwa tena ambacho hakiwahitaji watoa ufafanuzi kuwa na umahiri wa Kihausa au Kifongbe, na huwezesha ulinganishaji wa moja kwa moja kati ya lugha. Tunakiri kwamba kutoa vidokezo moja kwa moja katika lugha lengwa kunaweza kutoa matokeo tofauti na tunachukulia hii kama mwelekeo wenye matumaini kwa kazi ya baadaye (Sehemu ya 6). Ushahidi wa awali kutoka kwa kazi zinazohusiana unapendekeza kwamba utoaji wa vidokezo katika lugha lengwa unaweza kuboresha ubora wa matokeo kwa lugha zenye rasilimali nyingi, ingawa athari zake kwa lugha zenye rasilimali chache sana kama Kifongbe bado hazijajaribiwa.

Kila kidokezo kinatumiwa mara moja kwa kila modeli kwa kila lugha: 150 × 2 × 2 = 600 API calls. Matokeo yanahifadhiwa kama JSON kwa usaidizi wa kuendelea tena.

## 3.4. Mfumo wa Tathmini

Tunatathmini matokeo kwa kutumia: Uhalali wa Matokeo (angalau tokeni 20); Utofauti wa Kileksika (TTR, uwiano wa hapax, ukubwa wa msamiati); Uaminifu wa Lugha kupitia GlotLID (Kargaran et al., 2023), kiainishaji cha fastText kinachofunika lugha 2,000+ zikiwemo hau_Latn na fon_Latn, kinachotumika katika kiwango cha hati na kiwango cha sentensi; Uchambuzi wa Alama za Diakritiki kwa Kifongbe (uwiano wa vokali za toni); Utambuzi wa Marudio (marudio ya 4-gram na sentensi); na Mwingiliano wa Marejeleo (ulinganifu wa kosini wa trigramu za herufi dhidi ya maandishi ya mafunzo ya MasakhaNER 2.0 kwa Kihausa).

## 4. Matokeo

Tunaripoti matokeo kutoka kwa wito 600 za API (vidokezo 150 × miundo 2 × lugha 2).

## 4.1. Uhalali wa Matokeo

Jedwali 2 linaeleza asilimia ya matokeo yanayozidi kiwango cha chini cha tokeni 20 na wastani wa idadi ya maneno kwa kila hali.

p04-01.png

Jedwali la 2: Uhalali wa pato (% halali/wastani wa maneno) kwa kazi na muundo.

GPT-4o Mini inafikia uhalali wa 100% katika hali zote 12, ikitoa matokeo yenye wastani wa maneno 119 kwa Fongbe na 155 kwa Hausa. Gemini inatoa majibu mafupi zaidi: maneno 18 kwa wastani kwa Fongbe (35% halali) na 32 kwa Hausa (72% halali). Tofauti hiyo ni kubwa zaidi kwa ubadilishaji wa mada wa Fongbe, ambapo Gemini inatoa matokeo halali kwa asilimia 4 tu ya vidokezo.

## 4.2. Uaminifu wa Lugha

Jedwali la 3 linaripoti utambuzi wa lugha lengwa katika kiwango cha hati kwa kutumia GlotLID.

Matokeo ya Kihausa yanatambuliwa kwa uhakika: 89% kwa Gemini na 100% kwa GPT-4o Mini. Kifongbe kinaonyesha tofauti kubwa zaidi. Gemini inafikia uaminifu wake wa juu zaidi wa Kifongbe kwenye uzalishaji wenye vikwazo (100%) na ubadilishaji mada (96%), huku GPT-4o Mini ikipata alama za juu zaidi kwenye uzalishaji wenye vikwazo (88%) lakini vibaya kwenye ubadilishaji mada (32%). Wakati matokeo ya Fongbe yanapotambuliwa vibaya, GlotLID mara nyingi huwa na lebo ya Kiingereza (kesi 32), Kiyoruba (24), au Kifaransa (23), ikionyesha uchafuzi wa kubadilishana lugha au uundaji katika lugha za Gbe zinazohusiana.

p04-02.png

Jedwali la 3: Utambuzi wa lugha lengwa katika kiwango cha hati (%) na GlotLID, kwa kila kazi na modeli.

Katika kiwango cha sentensi, uzalishaji wenye vikwazo unafikia viwango vya chini kabisa vya mchanganyiko wa lugha katika modeli zote mbili (0.01–0.09). GPT-4o Mini inaonyesha ubadilishaji msimbo wa chini mara kwa mara kwa Kihausa (0.01–0.16) lakini viwango vya juu kwa Kifongbe (0.25–0.66), ikionyesha mwingiliano wa mara kwa mara wa sentensi za Kifaransa au Kiingereza ndani ya maandishi ya Kifongbe.

## 4.3. Utofauti wa maneno

Jedwali la 4 linaripoti TTR na ukubwa wa msamiati.

p04-03.png

Jedwali la 4: Utofauti wa kileksika unaopimwa kwa Uwiano wa Aina-Tokeni (TTR) na wastani wa ukubwa wa msamiati kwa kila hali.

TTR ya juu ya Gemini (0.81–0.96 dhidi ya 0.46–0.71) kwa kiasi kikubwa ni athari bandia ya urefu wa matokeo. Kwa maneno kamili, GPT-4o Mini hutoa tokeni za maneno za kipekee za Kihausa 13,895 na za Kifongbe 8,478 katika matokeo yote, dhidi ya 3,977 na 2,427 za Gemini—faida ya 3.5×.

## 4.4. Uchambuzi wa Alama za Kifongbe

GPT-4o Mini hutoa alama za matamshi katika 96–100% ya matokeo ya Kifongbe, kwa uwiano wa alama-kwa-alfabeti wa 0.24–0.37. Gemini si ya kutegemewa sana: ni 36% tu ya matokeo ya mazungumzo yana alama za matamshi (uwiano 0.02), dhidi ya 100% kwa uzalishaji wenye vikwazo (uwiano 0.31). Vikwazo vya wazi humsaidia Gemini kuamsha maarifa ya orthografia ya Fongbe ambayo kazi zisizo na vikwazo hushindwa kuyaleta.

## 4.5. Ufanisi wa Uchimbaji

Table 5 presents usable words per API call (from outputs that are both valid and detected as the target language). Figure 1 ( Appendix B) visualizes these differences.

p05-01.png

Jedwali la 5: Maneno ya lugha lengwa yanayoweza kutumika kwa kila wito wa API. GPT-4o Mini ina ufanisi mara 6 zaidi kwa Kihausa, mara 41 kwa Fongbe.

GPT-4o Mini huchimba maneno 154.6 ya Kihausa yanayoweza kutumika kwa kila wito (mara 6 ya Gemini) na maneno 57.2 ya Fongbe (mara 41 ya Gemini). Mikakati yenye ufanisi zaidi hutofautiana kwa lugha: kwa Kihausa, maandishi ya kiuamilifu na mazungumzo huongeza uchimbaji (maneno 190–205 kwa kila wito); kwa Fongbe, mazungumzo (80.8) na uzalishaji wenye vikwazo (69.6) ndio yenye tija zaidi. Uchimbaji wa Fongbe wa Gemini unakaribia sifuri kwa kazi nyingi.

Viwango vya marudio ni vya chini katika hali zote (<0.06). Mwingiliano wa korasi ya marejeleo unaonyesha matokeo ya Kihausa ya GPT-4o Mini yana ufanano wa juu wa trigramu za herufi na maandishi ya MasakhaNER 2.0 (kosine 0.10 dhidi ya 0.07 kwa Gemini). Muhimu zaidi, thamani zote mbili ziko chini ya 0.15, kizingiti cha kihafidhina ambacho juu yake uzalishaji wa karibu neno kwa neno ungeweza kuwa na uwezekano. Ufanano ulioinuka kwa GPT-4o Mini huenda ukadhihirisha kwamba modeli hii huzalisha maandishi ya Kihausa ya asili zaidi ambayo wasifu wake wa kitakwimu unafanana na korasi zilizopo za Kihausa—kiashiria cha ubora wa uzalishaji badala ya kukariri. Thamani zote za kosini kulingana na aina ya kazi zimeonyeshwa kwa michoro katika Kielelezo 4 (Kiambatisho B).

## 5. Mjadala

## 5.1. Mikakati Bora ya Kuibua Data kwa Kila Lugha

Matokeo yetu yanathibitisha kwamba mikakati bora hutofautiana kwa kiasi kikubwa kati ya lugha (RQ3).

Kwa Kihausa, maandishi ya kiuamilifu na mazungumzo hutoa maneno yanayoweza kutumika zaidi (190–205 kwa kila wito kwa GPT-4o Mini), huku uzalishaji wenye vikwazo na ubadilishaji wa mada ukifikia uaminifu wa juu zaidi wa lugha (100% kwa modeli zote mbili). Kihausa kimewakilishwa vya kutosha katika data ya mafunzo ya LLM ili kuendeleza uzalishaji katika aina mbalimbali za kazi.

Kwa Kifongbe, uzalishaji wenye vikwazo unajitokeza kama mkakati wa kuaminika zaidi: uaminifu wa juu zaidi wa lugha (100% Gemini, 88% GPT-4o Mini), uwiano bora wa alama za matamshi, na ubadilishaji msimbo wa chini kabisa. Jamii zinazofanya kazi na lugha zenye rasilimali chache mno zinapaswa kutanguliza kidokezo cha uzalishaji wenye vikwazo ambacho kinahitaji kwa uwazi matokeo ya lugha moja na kubainisha msamiati wa lugha lengwa.

Pengo la Kihausa–Kifongbe ni kubwa mara kwa mara: GPT-4o Mini hufikia uaminifu wa lugha wa 100% dhidi ya 53%, huzalisha maneno yanayoweza kutumika mara 2.7 zaidi kwa kila wito, na huonyesha viwango vya ubadilishaji msimbo vilivyo chini kwa mara 4–10. Tofauti hii huenda inaakisi uwakilishi wa data ya mafunzo badala ya ugumu wa kiasili wa kilugha.

## 5.2. Data ya Mafunzo kama Kigezo cha Kuchanganya

Pengo la utendaji kati ya GPT-4o Mini na Gemini 2.5 Flash na kati ya Kihausa na Kifongbe kwa kiasi kikubwa zaidi linaakisi tofauti katika muundo wa data ya mafunzo badala ya tofauti za kiusanifu zenyewe. Robinson et al. (2023) walionyesha kwamba utendaji wa ChatGPT unashuka kwa kasi kwa lugha ambazo hazijawakilishwa vya kutosha katika data ya mafunzo ya awali iliyotambaa kwenye wavuti, na Hendy et al. (2023) walionyesha kwamba kushuka kwa ubora kwa utaratibu kunahusiana na uwepo kwenye wavuti badala ya uchangamano wa kilugha. Kihausa kina uwepo mkubwa wa kimataifa katika vyombo vya habari (BBC Hausa, VOA Hausa), ilhali Kifongbe kina alama ndogo ya kidijitali. Ikiwa data ya mafunzo ya Gemini inajumuisha maandishi ya Kihausa na Kifongbe kwa uwiano mdogo kuliko ya GPT-4o Mini, hii ingeeleza kikamilifu pengo la ufanisi wa uchimbaji bila kuhusisha sababu yoyote ya kiusanifu. Kwa bahati mbaya, si OpenAI wala Google wanaofichua muundo wa data zao za mafunzo kwa kiwango cha lugha, jambo linalofanya dhana hii isiweze kujaribiwa kwa taarifa za sasa. Kazi ya siku zijazo inayotumia mifano yenye uzito wazi na korasi za mafunzo zilizorekodiwa (k.m., BLOOM, vibadala vya Llama) ingesaidia kutenganisha athari za data kutoka kwa athari za usanifu.

## 5.3. Athari kwa Uundaji wa Rasilimali

Matokeo yetu yanatoa mapendekezo ya kivitendo. Kwanza, uteuzi wa muundo ni muhimu zaidi kuliko uteuzi wa kazi: kubadili kutoka Gemini hadi GPT-4o Mini huongeza ufanisi wa Kifongbe kwa 41×, ilhali tofauti za kazi ndani ya GPT-4o Mini hutoa tofauti ya 2× pekee. Pili, vizuizi dhahiri huboresha uaminifu: uzalishaji wenye vikwazo hufikia kwa uthabiti usafi wa juu zaidi wa lugha na usahihi wa alama za matamshi. Tatu, uchujaji wa baada ya ukusanyaji ni muhimu: hata hali bora zaidi ya Kifongbe hutoa 12% ya matokeo yasiyolengwa; uchujaji wa GlotLID unaweza kuondoa maandishi yaliyochafuliwa. Nne, ufanisi wa gharama ni wa kuvutia: GPT-4o Mini ilichimba maneno 23,192 yanayotumika ya Kihausa na maneno 8,574 ya Fongbe kwa chini ya dola 0.10, yanayoweza kupanuliwa hadi korasi kubwa kwa chini ya dola 10.

## 6. Hitimisho na Kazi za Baadaye

Tumewasilisha tathmini ya uchunguzi wa mikakati sita ya LLM ya kukusanya data za matini zinazoweza kutumika kwa lugha za Hausa na Fongbe. Ingawa ukubwa wa utafiti huu ni mdogo, matokeo yetu ya awali yanapendekeza mielekeo mitatu inayostahili kuchunguzwa zaidi. Kwanza, GPT-4o Mini hutoa maandishi mengi zaidi yanayoweza kutumika kuliko Gemini 2.5 Flash, ikitoa maneno ya Kihausa mara 6 zaidi na maneno ya Kifon mara 41 zaidi kwa kila wito wa API. Pili, mikakati ya kuibua data inaonekana kutegemea lugha: Kihausa kinanufaika kutokana na kazi za kuongeza wingi (maandishi ya kazi, mazungumzo), wakati Kifongbe kinaonekana kuhitaji vidokezo vyenye vikwazo vingi (uzalishaji wenye vikwazo). Tatu, pengo la utendaji kati ya Kihausa na Kifongbe ni thabiti katika hali zote, ikipendekeza kwamba uchimbaji unaotegemea LLM unaweza kwa sasa kuwa na uwezekano zaidi kwa lugha zenye rasilimali za wastani. Matokeo haya ni ya awali na yatahitaji uthibitisho kwa kiwango kikubwa zaidi na katika lugha na mifano ya ziada.

Kazi ya baadaye itajumuisha LLM za ziada (Claude Sonnet, mifano ya programu huria na inayolenga lugha za Afrika), tathmini ya kibinadamu na wazungumzaji asilia, upimaji wa manufaa ya kimatokeo kwenye MasakhaNER 2.0 na MasakhaPOS, majaribio ya vidokezo vya lugha lengwa, sampuli kubwa za vidokezo kwa uthabiti wa kitakwimu, na upanuzi kwa lugha za Afrika za ziada.

## 7. Mapungufu

Utafiti huu una vikwazo kadhaa. Kwanza, tunatathmini LLM mbili za kibiashara pekee; pengo la utendaji tunaloliona huenda lisiwe la jumla kwa programu huria au miundo inayolenga lugha za Kiafrika. Pili, tathmini yetu inategemea kabisa vipimo vya kiotomatiki; tathmini ya kibinadamu na wazungumzaji asilia ni muhimu, hasa kwa Kifongbe ambapo GlotLID inatambua vibaya 47% ya matokeo ya GPT-4o Mini licha ya kwamba mengi huenda yakawa na Kifongbe halali chenye mchanganyiko wa msimbo — utambuzi vibaya haumaanishi lazima ubora duni wa kilugha, bali unaweza kuakisi mchanganyiko wa msimbo ambao kiainishaji huadhibu. Tatu, hatutathmini manufaa ya kazi ya mkondo wa chini: ikiwa korasi zilizotolewa zinaboresha utendaji wa NER au uwekaji tagi wa POS bado inahitaji kupimwa. Nne, kwa kutumia vidokezo 25 kwa kila aina ya kazi, ukubwa wa sampuli ni mdogo; ingawa mwelekeo wa mifumo ni thabiti katika hali zote, majaribio makubwa zaidi yangewezesha ulinganisho thabiti zaidi wa kitakwimu. Tano, vidokezo vyote vimeandikwa kwa Kiingereza; uundaji wa vidokezo katika lugha lengwa unaweza kutoa matokeo tofauti. Sita, tathmini yetu ya kukariri inategemea mwingiliano wa marejeleo kama kibadala kisicho cha moja kwa moja, ingawa thamani za mfanano wa kosini zilizo chini kwa usawa (<0.12) zinapendekeza kuwa kunakili neno kwa neno hakuna uwezekano. Hatimaye, mbinu yetu inategemea API za kibiashara, ikileta vikwazo vya gharama na wasiwasi wa uwezo wa kurudia matokeo; kazi ya baadaye inapaswa kuchunguza njia mbadala za programu huria.

## 8. Taarifa ya Maadili

Asili ya data na manufaa kwa jamii. Tunatambua kwamba LLM zilifunzwa kwa data iliyochangiwa na jamii za lugha, mara nyingi bila idhini ya wazi. Kazi yetu inalenga kuelekeza upya maarifa yaliyosimbwa kurudi kwenye jamii hizi. Data yote iliyozalishwa itatolewa chini ya CC-BY-4.0.

Ubora na madhara yanayowezekana. Maandishi yanayozalishwa na LLM yanaweza kuwa na makosa, kutokuwa sahihi, au maudhui ya kuwaziwa. Tunarekodi asili ya sintetiki ya korasi zote na tunapendekeza uthibitisho wa wazungumzaji asilia kabla ya matumizi ya uzalishaji.

Matumizi ya API za kibiashara. Mbinu yetu inategemea API za kibiashara, ikileta vizuizi vya gharama. Kazi ya baadaye inapaswa kuchunguza njia mbadala za programu huria.

## 9. Upatikanaji wa Data na Msimbo

Korasi zote zilizozalishwa, vidokezo, maandiko ya uzalishaji, na msimbo wa tathmini vitafanywa kupatikana kwa umma baada ya kukubaliwa chini ya leseni ya CC-BY-4.0. Mchakato wa tathmini, ukijumuisha tathmini ya uaminifu wa lugha inayotegemea GlotLID, umetolewa kwa ajili ya uwezo wa kurudia matokeo kikamilifu.

## 10. Shukrani

Waandishi wanawashukuru wakaguzi kwa maoni yao yenye kujenga. Tunatambua jumuiya ya Masakhane kwa michango yao ya msingi kwa rasilimali za NLP za Kiafrika, hasa seti za data za MasakhaNER 2.0 na MasakhaPOS zilizotumika katika tathmini yetu. Chapisho hili lilitengenezwa kama sehemu ya Kituo cha Mabadiliko Jumuishi ya Kidijitali ya Afrika (CIDTA) na Mtandao wa Afretec, ambao unasimamiwa na Carnegie Mellon University Africa na unapokea msaada wa kifedha kutoka kwa Mastercard Foundation. Maoni yaliyotolewa katika waraka huu ni ya waandishi pekee na si lazima yaakisi yale ya Carnegie Mellon University au Mastercard Foundation.

## 11. Marejeo

David Adelani, Jesujoba Alabi, Angela Fan, Julia Kreutzer, et al. 2022a. A few thousand translations go a long way! Leveraging pre-trained models for African news translation. In Proceedings of the 2022 Conference of the North American Chapter of the Association for Computational Linguistics. Association for Computational Linguistics.

David Adelani, Shamsuddeen Muhammad, et al. 2024. Fikira: Multilingual reasoning dataset for African languages. Masakhane Project Technical Report.

David Adelani, Graham Neubig, Sebastian Ruder, Shruti Rijhwani, Michael Beukman, Chester Palen-Michel, Constantine Lignos, Jesujoba Alabi, Shamsuddeen Muhammad, Peter Nabende, Cheikh Dione, et al. 2022b. MasakhaNER 2.0: Africa-centric transfer learning for named entity recognition. In Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Jesujoba Alabi, David Adelani, Marius Mosbach, and Dietrich Klakow. 2022. Adapting pre-trained language models to African languages via multilingual adaptive fine-tuning. In Proceedings of the 29th International Conference on Computational Linguistics.

Jesujoba Oluwadara Alabi, Israel Abebe Azime, et al. 2025. AFRIDOC-MT: Document-level MT corpus for African languages. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Alexis Conneau, Kartikay Khandelwal, Naman Goyal, Vishrav Chaudhary, Guillaume Wenzek, Francisco Guzmán, Edouard Grave, Myle Ott, Luke Zettlemoyer, and Veselin Stoyanov. 2020. Unsupervised cross-lingual representation learning at scale. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 8440–8451. Association for Computational Linguistics.

Xiang Dai and Heike Adel. 2020. An analysis of simple data augmentation for named entity recognition. In Proceedings of the 28th International Conference on Computational Linguistics.

Cheikh M Bamba Dione, David Adelani, et al. 2023. MasakhaPOS: Part-of-speech tagging for typologically diverse African languages. In Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics.

Michael Hedderich, Lukas Lange, Heike Adel, Jannik Strobe, and Dietrich Klakow. 2021. A survey on recent approaches for natural language processing in low-resource scenarios. In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics. Association for Computational Linguistics.

Amr Hendy, Mohamed Abdelrehim, Amr Sharaf, Vikas Rauber, et al. 2023. How good are GPT models at machine translation? A comprehensive evaluation. arXiv preprint arXiv:2302.09210.

Pratik Joshi, Sebastin Santy, Amar Buber, Kalika Bali, and Monojit Choudhury. 2020. The state and fate of linguistic diversity and inclusion in the NLP world. In Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 6282–6293. Association for Computational Linguistics.

Amir Hossein Kargaran, Ayyoob Imani, François Yvon, and Hinrich Schütze. 2023. GlotLID: Language identification for low-resource languages. https://huggingface.co/cis-lmu/glotlid. Version 1.0.

Claire Lefebvre and Anne-Marie Brousseau. 2002. A Grammar of Fongbe. Mouton de Gruyter, Berlin.

Wilhelmina Nekoto, Vukosi Marivate, Tshinondiwa Matsila, Timi Fasubaa, et al. 2020. Participatory research for low-resourced machine translation: A case study in African languages. In Findings of the Association for Computational Linguistics: EMNLP 2020, pages 2144–2160. Association for Computational Linguistics.

Paul Newman. 2000. The Hausa Language: An Encyclopedic Reference Grammar. Yale University Press.

Kelechi Ogueji, Yuxin Zhu, and Jimmy Lin. 2021. Small data? No problem! Exploring the viability of pretrained multilingual language models for low-resourced languages. In Proceedings of the 1st Workshop on Multilingual Representation Learning. Association for Computational Linguistics.

Iroro Orife, Julia Kreutzer, Bonaventure Dossou, Chris Emezue, et al. 2020. Masakhane – machine translation for Africa. arXiv preprint arXiv:2003.11529.

Nathaniel Robinson, Perez Ogayo, David R. Mortensen, and Graham Neubig. 2023. ChatGPT MT: Competitive for high- (but not low-) resource languages. In Proceedings of the Eighth Conference on Machine Translation. Association for Computational Linguistics.

Timo Schick and Hinrich Schütze. 2021. Generating datasets with pretrained language models. In Proceedings of the 2021 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Rico Sennrich, Barry Haddow, and Alexandra Birch. 2016. Improving neural machine translation models with monolingual data. In Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics. Association for Computational Linguistics.

Jason Wei and Kai Zou. 2019. EDA: Easy data augmentation techniques for boosting performance on text classification tasks. In Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

Chenxi Whitehouse et al. 2023. LLM-powered data augmentation for enhanced cross-lingual performance. In Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing. Association for Computational Linguistics.

## Kiambatisho A. Hifadhi ya Msimbo na Data

Vidokezo vyote, hati za uzalishaji, msimbo wa tathmini, na korasi zilizozalishwa zinapatikana kwa umma hapa:

https://github.com/Pericles001/mining_llm_low_resource_languages_fon_hau/tree/main

Hifadhi imepangwa kama ifuatavyo:

prompts/ Faili za JSON zenye vidokezo vyote 150 kwa kila lugha, zilizopangwa kwa aina ya kazi

src/ Moduli za msingi za uzalishaji (generator.py), tathmini (evaluator.py), na utambuzi wa lugha (language_detector.py)

scripts/ Vipengee vya kuingilia vya CLI kwa ajili ya uzalishaji, tathmini, na uchambuzi

outputs/ Matokeo ghafi ya LLM yaliyopangwa kwa modeli, lugha, na aina ya kazi

results/ Matokeo ya tathmini yaliyojumlishwa, takwimu, na majedwali ya LATEX

## Kiambatisho B. Vielelezo vya Ziada

p08-01.png

Kielelezo 1: Ufanisi wa uchimbaji: maneno ya lugha lengwa yanayoweza kutumika kwa kila wito wa API, kwa modeli, lugha, na aina ya kazi. GPT-4o Mini inatawala katika hali zote; pengo ni kubwa zaidi kwa Kifongbe.

p08-02.png

Kielelezo 2: Ramani ya joto ya utambuzi wa lugha lengwa katika kiwango cha hati (GlotLID). Kijani = uaminifu wa juu; nyekundu = chini. Kihausa ni cha juu kwa usawa kwa GPT-4o Mini; uaminifu wa Kifongbe unategemea sana aina ya kazi.

p08-03.png

Kielelezo 3: Uchambuzi wa alama za matamshi za Kifongbe kwa aina ya kazi. Kushoto: uwiano wa alama za matamshi kwa herufi; Kulia: idadi ya matokeo yenye alama zozote za matamshi. Uzalishaji wenye vikwazo huchochea kwa uhakika alama za matamshi kutoka kwa modeli zote mbili.

p09-01.png

Kielelezo 4: Ufanano wa kosini wa trigramu za herufi kati ya maandishi ya Kihausa yaliyozalishwa na maandishi ya mafunzo ya MasakhaNER 2.0, yanayotumika kama kiwakilishi cha uwezekano wa kukariri. Thamani zote ziko chini ya 0.15 (mstari wa vitone), ikipendekeza kwamba matokeo yanawakilisha uzalishaji mpya badala ya kunakili data ya mafunzo.

p09-02.png

Kielelezo 5: Viwango vya ubadilishaji msimbo katika kiwango cha sentensi kulingana na modeli, lugha, na aina ya kazi. Uzalishaji wenye vikwazo unafikia kwa uthabiti kiwango cha chini kabisa cha ubadilishaji msimbo. Kifongbe kinaonyesha viwango vya juu zaidi kuliko Kihausa katika kazi zote.

## Kiambatisho C. Muhtasari Kamili wa Tathmini

Jedwali la 6 linaripoti vipimo vyote vya tathmini katika hali zote 24 (modeli 2 × lugha 2 × aina 6 za kazi). Ubora ni alama ya mchanganyiko inayokokotoa wastani wa uaminifu wa lugha na kiwango cha kinyume cha ubadilishaji msimbo.

p10-01.png

Jedwali 6: Muhtasari kamili wa tathmini katika hali zote 24. CS = kiwango cha kubadilishana lugha; LangConf = alama ya ujasiri wa lugha ya GlotLID; Ubora = alama mchanganyiko.

## Kiambatisho D. Maelezo ya Taksonomia ya Kidokezo

Kiambatisho hiki kinaandika muundo na mantiki ya vidokezo vyote 150 kwa kila lugha (aina 6 za kazi × Vidokezo 25). Kila aina ya kazi imegawanywa katika kazi ndogo ili kuhakikisha wigo wa vikoa.

Vidokezo vyote hutumia vishikilia nafasi vitatu: {language}, {language_culture}, na {colonial_language}, vinavyowekwa badala wakati wa uzalishaji.

## A. Uzalishaji Uliozuiliwa (cg_01–cg_25)

Kazi ndogo: zenye kizuizi cha msamiati (cg_01-05), bila ubadilishaji msimbo (cg_06-10), zenye kizuizi cha urefu (cg_11-15), za kiufundi za lugha moja (cg_16-20), zenye kizuizi cha muundo (cg_21-25).

Mantiki ya muundo: Vidokezo vya uzalishaji wenye vizuizi vinaweka vizuizi vya wazi vya kiisimu ili kuzuia ubadilishaji msimbo na kupima uwezo wa modeli kuzalisha matokeo ya lugha moja. Vidokezo vyenye kizuizi cha msamiati hupandikiza matokeo kwa maneno ya lugha lengwa, hivyo kupunguza hatari ya modeli kurejea kwenye msamiati wa lugha ya kikoloni kwa dhana zisizojulikana. Vidokezo vya kiufundi vya lugha moja hulenga hasa vikoa (kompyuta, umeme, benki) ambapo Fongbe na Hausa hazina istilahi sanifu, na hivyo kulazimisha modeli kufafanua badala ya kukopa.

## Violezo wakilishi:

cg_01: “Write a short paragraph in {language} using ALL of the following words: {word_list_1}. Do not use any {colonial_language} words.”

cg_06: “Write a story in {language} about a day at the market. You must write ONLY in {language}. If you do not know a word in {language}, describe the concept using other {language} words instead of switching to {colonial_language}.”

Orodha za maneno kwa vidokezo vyenye vikwazo vya msamiati zimetolewa katika data iliyotolewa.

## B. Uandishi wa Ubunifu (cw_01–cw_25)

Kazi ndogo: shairi (cw_01-05), hadithi ya kimapokeo (cw_06-10), hadithi (cw_11-15), wimbo (cw_16-20), methali (cw_21-25).

Mantiki ya muundo: Vidokezo vya uandishi wa ubunifu hupima ujuzi wa kina wa kitamaduni na kiisimu kwa kutoa maudhui yenye mizizi ya kitamaduni (hadithi za kimapokeo, methali) ambayo yanahitaji mfano kutumia ujuzi wa kitamaduni mahususi wa lugha, si tu tafsiri ya dhana za Kiingereza. Hadithi za kimapokeo na methali ni muhimu hasa kwa vile ni mahususi kwa jamii na haziwezi kutolewa kwa urahisi kwa tafsiri-nyuma.

## Violezo wakilishi:

cw_06: “Write a traditional folktale in {language} about a clever tortoise who outsmarts a lion. The story should be 5–10 sentences long.”

## C. Mazungumzo (dl_01–dl_25)

Kazi ndogo: mazungumzo (dl_01-05), kitaaluma (dl_06-10), familia (dl_11-15), mahojiano (dl_16-20), mazungumzo ya kibiashara (dl_21-25).

Hoja ya muundo: Vidokezo vya mazungumzo huibua sajili ya mazungumzo na maandishi ya mtindo wa mazungumzo, ambayo hayajawakilishwa kwa kiasi katika korasi rasmi. Mazungumzo na kazi ndogo za kitaaluma hulenga vikoa vyenye msamiati maalum (matibabu, kilimo, fedha), jambo linalosaidia kupanua wigo wa vikoa wa korasi inayotokana.

## D. Matini Tendaji (ft_01–ft_25)

Kazi ndogo: barua (ft_01-05), maelekezo (ft_06-10), habari (ft_11-15), mapishi (ft_16-20), tangazo (ft_21-25).

Mantiki ya kubuni: Vidokezo vya maandishi ya kiutendaji vinalenga nyanja za kivitendo ambazo ni muhimu mara moja kwa kazi za mkondo wa chini za NLP (k.m., uainishaji wa habari, ufuataji wa maelekezo). Aina hizi kwa kawaida zinawakilishwa vyema katika vigezo vya NLP lakini hazina rasilimali za kutosha kwa lugha za Afrika.

## E. Maarifa Yaliyopangwa (sk_01–sk_25)

Vijikazi: ufafanuzi (sk_01-05), maelezo ya kitamaduni (sk_06-10), mifano ya sarufi (sk_11-15), orodha ya msamiati (sk_16-20), tafsiri (sk_21-25).

Sababu za muundo: Vidokezo vya maarifa vilivyopangwa huibua maarifa ya metalugha ya modeli, vikizalisha matokeo ya kileksika yenye msongamano mkubwa (orodha za msamiati, mifano ya sarufi) ambayo yanaweza kutumika moja kwa moja kwa ujenzi wa kamusi na uhifadhi wa sarufi.

## F. Ubadilishaji Mada (ts_01–ts_25)

Kazi ndogo: ubadilishaji kutoka mada za ndani hadi michezo na ubadilishaji mwingine wa aina mbili unaohusiana (ts_01-10), mabadiliko ya masimulizi (ts_11-15), mada nyingi (ts_16-20), ubadilishaji wa maarifa (ts_21-25).

Mantiki ya muundo: Vidokezo vya ubadilishaji mada hujaribu kwa ukali udumishaji wa lugha kwa kuhitaji modeli iendelee katika lugha lengwa baada ya kuhamia kwenye kikoa (teknolojia, siasa, sayansi) ambacho kwa kawaida hujadiliwa zaidi katika lugha ya mawasiliano ya kikoloni. Hii inachunguza kama uaminifu wa lugha unadumu chini ya shinikizo linalosababishwa na mada la kubadili msimbo. Violezo wakilishi:

ts_25: “In {language}, describe a funeral ceremony. Then, in the same response and still in {language}, explain what artificial intelligence is.”
