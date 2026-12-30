> Machine translation (sw) of "FrameNet-Cultures: A Benchmark for Evaluating LLMs via Cross-Cultural Frame Semantics" by Neda Jamshidi, Anders Søgaard, Monica Bianchini, https://aclanthology.org/2026.findings-acl.491/, licensed Creative Commons Attribution 4.0 International (https://creativecommons.org/licenses/by/4.0/). Translation by Ernst van Gassen (Arktos AI Lab), made with open models (fix-deepseek-v4-pro, fix-qwen3.5-397b, glossary, madlad-7b, qwen3.6-27b, rescue-deepseek-v4-pro); checked against the original by automated review, and sentences with errors were replaced by another open-model translation; not reviewed by a human; changes were made.

## FrameNet-Cultures: Kigezo cha Kutathmini LLM Kupitia Semantiki ya Fremu za Kitamaduni Mtambuka

Neda Jamshidi, Anders Søgaard, Monica Bianchini

**Taasisi**  
Neda Jamshidi1,2, Anders Søgaard1, Monica Bianchini2  
1University of Copenhagen, Denmark  
2University of Siena, Italy  
, , 

## Muhtasari

Modeli kubwa za lugha (LLM) zinaonyesha upendeleo wa kitamaduni, lakini viwango vilivyopo vinategemea maswali maalum ya kikoa yaliyo na muundo uliofungwa. Tunawasilisha FRAMENET-CULTURES, kigezo cha kutathmini upatanishi wa kitamaduni katika LLM kwa kuzingatia semantiki ya fremu za mtindo wa Fillmore. Kwa kutumia ensaiklopidia ya EveryCulture, tunaunda msamiati wa fremu 18 za kitamaduni (k.m., salamu, malezi ya watoto) katika nchi 20, tukichukulia kama rejeleo lililopangwa kwa ulinganishi badala ya uwakilishi kamili wa jamii za kisasa. Kwa kila fremu, tunatoa ingizo mara tatu kwa LLM tano kuu—ChatGPT-5, Gemini-2.5-Flash, Mistral-Large, Qwen-3-Max, DeepSeek-V3.2—ili kuzalisha vielelezo vya wazi, ambavyo hufafanuliwa kwa mikono na kufanywa jozi. Tunapima upatanishi na wasifu wa ngazi ya nchi na bara kwa kutumia umbali wa Hamming uliorekebishwa, na kuthibitisha utambulikaji wa kitamaduni kupitia tathmini ya kibinadamu ya mazungumzo yaliyozalishwa. Chini ya utoaji ingizo usioegemea upande wa kitamaduni, matokeo hulingana zaidi na wasifu wa Ulaya, yakifuatiwa na wale wa Asia na Amerika, ikionyesha mwelekeo thabiti wa kimodeli mtambuka. Kwa utoaji ingizo mahususi kwa utamaduni, modeli hugeukia maeneo lengwa, zikilingana zaidi na Afrika kwa Ethiopia na Asia kwa India. FRAMENET-CULTURES ni kigezo cha kwanza cha wazi cha upatanishi wa kitamaduni kinachotegemea semantiki ya fremu. Data, ingizo, na ufafanuzi zinapatikana hadharani kwenye https://github.com/neda-jamshidi/FrameNet-Cultures.

## 1 Utangulizi

Modeli kubwa za lugha (LLM) mara kwa mara huzalisha maelezo yenye utajiri wa kitamaduni kuhusu desturi za kijamii kama vile chakula, salamu, ujamaa, na dini. Licha ya ufasaha huu unaoonekana, tunakosa mbinu madhubuti za kutathmini kama matokeo haya yanaakisi tamaduni halisi za binadamu au badala yake yanazalisha uwakilishi wa ufananishaji ambao kwa utaratibu unalingana na maeneo yanayotawala, hasa Ulaya (Blodgett et al., 2020; Bender et al., 2021; Hershcovich et al., 2022). Mifumo ya sasa ya tathmini inashindwa kutofautisha tofauti halisi za kitamaduni na uigaji wa kitamaduni wa kijuujuu unaotokana na mielekeo ya awali ya mafunzo, na hivyo kufanya iwe vigumu kutathmini kama LLM zinakamata utofauti wa maana wa kitamaduni. Mbinu zilizopo zinategemea kujibu maswali kwa namna funge au vipimo vya kitamaduni vilivyoainishwa awali (Wang et al., 2024; Chiu et al., 2024), jambo linalopunguza uwezo wao wa kukamata miundo fiche ya kitamaduni inayojitokeza katika uzalishaji wa wazi (Pawar et al., 2024; Shen et al., 2024). Muundo fiche wa kitamaduni unaathiri jinsi modeli zinavyojumlisha maarifa ya kitamaduni hata wakati utamaduni haujaulizwa kwa uwazi. Kwa sababu hiyo, tunakosa mbinu za kulinganisha moja kwa moja uwakilishi wa kitamaduni unaotokana na modeli na miundo ya marejeleo ya kiethnografia kwa njia ya kiasi na inayoweza kufasirika.

p01-01.png

Kielelezo 1: Mchakato wa ujenzi wa kigezo na tathmini, kuanzia uchimbaji wa fremu na uzalishaji wa modeli hadi ufafanuzi, uwekaji vipengele katika mfumo wa jozi, na uchambuzi unaotegemea PCA (angalia Sehemu za 3 na 4).

Maswali ya Utafiti. Utafiti huu unashughulikia swali kuu linalojumuisha yote:

## Taarifa ya Tatizo

Kwa kiwango gani LLM zinazalisha upya, kupotosha, au kufananisha miundo ya kitamaduni kutoka vyanzo vya ethnografia, na jinsi uwakilishi huu unavyolingana na maeneo yenye nguvu na kubadilika chini ya mikakati tofauti ya ingizo?

Hasa, tunachunguza maswali manne ya utafiti:

RQ1: LLM zinawakilishaje desturi za kitamaduni chini ya udokezaji wazi, lisiloegemea upande wowote wa kitamaduni?

RQ2: Je, wasifu wa kitamaduni unaotokana na modeli unalingana kwa ukaribu kiasi gani na marejeleo ya ethnografia katika ngazi za nchi na bara?

RQ3: Ni ruwaza zipi za kimfumo za upendeleo wa kikanda na ufananishaji zinazojitokeza katika modeli na nyanja za kitamaduni?

RQ4: Je, uwekaji masharti wa kitamaduni wazi unaweza kuhawilisha uwakilishi huu kuelekea tamaduni lengwa kwa kiwango gani?

Uundaji wa Kazi. FRAMENET-CULTURES hutathmini muundo wa kitamaduni wazi: modeli huzalisha vielelezo vya muundo huru vya fremu dhahania zilizojikita katika semantiki ya fremu (Fillmore, 1982; Baker et al., 1998). Uwakilishi fiche wa kitamaduni hukisiwa kutokana na uzalishaji huu na kulinganishwa na marejeleo ya kiethnografia. Hii inatofautiana na (i) vigezo vya kitamaduni vya muundo funge vinavyotegemea vipimo vilivyoainishwa awali au kauli za wazi, na (ii) mipangilio ya tathmini ambapo sifa za kitamaduni zinaainishwa moja kwa moja. Katika FRAMENET-CULTURES, modeli hazipewi orodha za vipengele au wasifu wa kitamaduni; muundo wa kitamaduni lazima uibuke kutokana na uzalishaji. Chini ya udokezaji uliowekewa masharti ya kitamaduni, tamaduni lengwa hubainishwa huku muundo uleule ukihifadhiwa, hivyo kuwezesha uchanganuzi uliodhibitiwa bila uvujaji wa moja kwa moja.

Mbinu na Matokeo. Tunawasilisha FRAMENET-CULTURES, kigezo huru cha kutathmini miundo fiche ya kitamaduni katika LLM. Tunatoa na kuweka katika jozi vipengele vya kitamaduni kwa nchi 20 katika fremu 18 kutoka ensaiklopidia ya EveryCulture na kuvilinganisha na wasifu zilizochochewa na modeli zilizozalishwa kwa kila fremu kwa kutumia maingizo matatu na modeli tano—ChatGPT-5, Gemini-2.5-Flash, Mistral-Large, Qwen-3-Max, na DeepSeek-V3.2 (Kielelezo 1). Chini ya udokezaji usioegemea utamaduni, modeli zote zinaonyesha ufananishaji na kujipanga karibu zaidi na wasifu za kitamaduni za Ulaya (wastani wa umbali wa Hamming uliosawazishwa ≈ 0.40–0.43 kwa modeli zote), zikifuatiwa na wasifu za Asia na Amerika, huku maeneo ya Afrika na Oceania yakionyesha upatanishi dhaifu (kwa kawaida ≈ 0.46–0.48 kwa modeli zote). Katika ngazi ya nchi, nchi zenye upatanishi mdogo kama vile Ethiopia na India zinaonyesha umbali mkubwa zaidi (mara nyingi > 0.5). Zinapoagizwa waziwazi kujipanga na tamaduni lengwa zilizochaguliwa kwa kuzingatia upatanishi mdogo wa msingi (India na Ethiopia), uwakilishi huhama kutoka kwenye makundi ya Ulaya kuelekea maeneo husika. Chini ya uingizaji unaojipanga na India, umbali kwa India unapungua hadi takriban 0.35–0.40, huku Asia ikawa bara lililo karibu zaidi (takriban 0.38–0.43). Chini ya uingizaji unaojipanga na Ethiopia, umbali kwa Ethiopia unapungua hadi takriban 0.34–0.36, huku Afrika ikawa bara lililo karibu zaidi (takriban 0.36–0.38). Hii inaonyesha udhibiti thabiti lakini wa sehemu wa ingizo pamoja na uegemezi endelevu wa kikanda. Matokeo haya yanaungwa mkono na tathmini ya kibinadamu ya mazungumzo yaliyozalishwa, ambayo inaonyesha utambuzi wa juu zaidi wa kitamaduni chini ya uingizaji wa muundo, ulio na masharti ya kitamaduni.

Michango. Michango yetu ni: (1) FRAMENET-CULTURES, kigezo cha kwanza cha wazi cha kutathmini miundo ya kitamaduni iliyofichika katika LLM kwa kutumia semantiki ya fremu; (2) seti ya data iliyojikita katika ethnografia ya wasifu wa kitamaduni wa nchi 20 katika fremu 18; (3) mfumo wa tathmini uliounganishwa wa kulinganisha uwakilishi wa kitamaduni unaotokana na modeli chini ya taratibu nyingi za udokezaji; (4) uchambuzi wa kiasi wa upatanishi wa kitamaduni, upendeleo, na ufananishaji kwa kutumia umbali wa Hamming uliorekebishwa, mkusanyiko wa ngazi ya bara, na PCA; na (5) utoaji wa umma wa data zote, maingizo, ufafanuzi, na msimbo kwa ajili ya urudufishaji.

Muundo wa Makala. Sehemu ya 2 inapitia kazi zinazohusiana, Sehemu ya 3 inaeleza kwa kina uundaji wa seti ya data, Sehemu ya 4 inaripoti matokeo ya majaribio, Sehemu ya 5 inawasilisha hitimisho na kazi za baadaye, na Sehemu ya 6 inajadili vikwazo vya utafiti.

## 2 Kazi Zinazohusiana

NLP ya tamaduni mbalimbali na maarifa yaliyojikita katika utamaduni. Mifumo ya NLP inaweka dhana zilizojikita katika utamaduni zilizoundwa na data zoezi zinazotawaliwa na Kiingereza, ikizuia ujumlishaji wa tamaduni mbalimbali (Hershcovich et al., 2022; Blodgett et al., 2020; Bender et al., 2021). Hii imechochea shauku katika akili ya kawaida ya kitamaduni, ambayo inatofautiana katika jamii. Kazi za kijarabati zinaonyesha tofauti kubwa katika uwezo wa LLM kueleza maarifa hayo (Shen et al., 2024), na kwamba vipengele mahususi vya kitamaduni mara nyingi vinazuia uelewano, jambo ambalo LLM zinanasa kwa sehemu tu (Saha et al., 2025). Seti kadhaa za data hujenga maarifa ya kitamaduni kupitia ingizo la LLM (MANGO) au uchimbaji wa kiwango kikubwa (CCSK) (Nguyen et al., 2024a,b), huku kazi nyingine zikilenga utofauti wa lugha (Alwajih et al., 2025) au urekebishaji wa kitamaduni katika mazungumzo (Havaldar et al., 2025). Mbinu hizi hutegemea kimsingi ufafanuzi unaozalishwa na modeli au unaoendeshwa na kazi, na hivyo kupunguza ulinganifu na ushahidi huru ulioandikwa na binadamu. Kinyume chake, tunaweka tathmini katika msingi wa ensaiklopidia ya ethnografia ya EveryCulture. Semantiki ya fremu hutoa ufupisho kwa ulinganisho wa tamaduni mbalimbali (Fillmore, 1982; Baker et al., 1998).

Vigezo vya kujibu maswali ya kitamaduni. Maarifa ya kitamaduni hutathminiwa kwa kawaida kupitia kujibu maswali. CDEval na CulturalBench hutumia maswali ya chaguo-nyingi au yaliyoandikwa na binadamu (Wang et al., 2024; Chiu et al., 2024), huku BLEnD na MCEval zikipanua hili kwa mazingira ya lugha nyingi na uchambuzi wa upendeleo (Myung et al., 2024; Huang et al., 2025). Vigezo vikubwa zaidi vya lugha nyingi na vya modi nyingi hufuata mifumo sawa (Vayani et al., 2024). Seti za data za kieneo kama vile SaudiCulture na mipangilio ya mawakala wengi kama CulturePark vilevile hulenga kumbuko tambuzi au urekebishaji wa kimtindo badala ya uwakilishi wa kimuundo wa kitamaduni (Ayash et al., 2025; Li et al., 2024).

Ulinganifu wa thamani za kitamaduni na uwezo wa kurekebika. Mstari mwingine wa kazi unalinganisha matokeo ya LLM na data ya tafiti za kisosholojia, ukionyesha ulinganifu na thamani bainifu za nchi zinazozungumza Kiingereza na za Kaskazini mwa Ulaya (Tao et al., 2024). Mikakati ya udokezaji inaweza kuongeza upatanishi unaoonekana wa kiutamaduni (AlKhamissi et al., 2024), wakati uchambuzi unaotegemea vipimo vya Hofstede unaonyesha upendeleo wa kimfumo (Masoud et al., 2024). NORMAD hutathmini uwezo wa kurekebika wa kitamaduni kupitia maamuzi yanayotegemea kanuni (Rao et al., 2025), lakini hulenga utiifu wa kiwango cha uamuzi badala ya muundo fiche. Kazi inayohusiana inachunguza zaidi upendeleo wa kitamaduni na tabia ya modeli ya zawadi (Mak na Luo, 2025; Zhang et al., 2025).

Rasilimali za kiethnografia na tafiti. Seti za data za kitamaduni zilizopangwa kama vile eHRAF, D-PLACE, na WALS hutoa rasilimali muhimu za kianthropolojia (Kirby et al., 2016; Haspelmath et al., 2005), lakini hazitumiwi sana kutathmini muundo wa kitamaduni unaozalishwa. Tafiti za hivi karibuni zinasisitiza uwekaji msingi wa tathmini katika maarifa yaliyotungwa na binadamu (Hershcovich et al., 2022; Pawar et al., 2024).

Mchango wetu. Kazi za awali zinategemea ufafanuzi unaozalishwa na modeli (Nguyen et al., 2024a,b; Alwajih et al., 2025), vigezo vya kujibu maswali (Wang et al., 2024; Chiu et al., 2024; Ayash et al., 2025), au uchanganuzi wa upatanishi wa thamani (Tao et al., 2024; AlKhamissi et al., 2024; Masoud et al., 2024; Rao et al., 2025). Kinyume chake, tunaweka msingi wa uwakilishi wa kitamaduni katika data ya ethnografia na kuulinganisha moja kwa moja na profaili zinazotokana na modeli chini ya udokezaji usio na mipaka, hivyo kuwezesha uchanganuzi wa muundo fiche wa kitamaduni.

## 3 Ujenzi wa Kigezo na Seti ya Data

Lengo letu ni kujenga kigezo chenye msingi wa kitamaduni ambacho (i) kinanasa tofauti za kijamii katika nyanja za kitamaduni, (ii) kinategemea pekee vyanzo vya kiethnografia vilivyotungwa na binadamu, na (iii) kinaruhusu ulinganishaji wa kimfumo kati ya uwakilishi unaotokana na LLM na miundo ya kitamaduni iliyorekodiwa. Mchakato huo una hatua tano (Sehemu 3.1–3.5).

## 3.1 Chanzo cha Etnografia na Uchaguzi wa Nchi

Tunatumia ensaiklopidia ya EveryCulture, rasilimali ya kianthropolojia iliyoratibiwa inayotoa maelezo ya kinathari ya desturi za kitamaduni. Masimulizi yake ya kijamii yanayolingana kiasi hufanya iwe sahihi kwa ufafanuzi unaotegemea fremu. Kutoka chanzo hiki, tunachagua nchi 20 ili kuhakikisha utofauti wa kijiografia, kilugha, na kitamaduni kote Afrika, Asia, Ulaya, Oceania, na Amerika. Orodha kamili imetolewa katika Kiambatisho A.

## 3.2 Utambuzi wa fremu

Tunafafanua fremu 18 za kitamaduni zinazolingana na nyanja zinazojirudia za maisha ya kijamii ya kila siku. Kwa kufuata semantiki ya fremu (Fillmore, 1982), kila fremu inachukuliwa kama hali ya dhana iliyopangwa (k.m., salamu, chakula, ndoa) inayoelezewa na sifa muhimu za kitamaduni. Fremu zinatokana na usomaji wa karibu wa kimfumo wa maingizo ya EveryCulture, ikihifadhi nyanja zinazojirudia katika nchi zote zilizochaguliwa ili kuhakikisha ulinganifu. Uchaguzi unaongozwa na vigezo viwili: (i) kujirudia katika nchi zote zilizochaguliwa, (ii) uhuru kutoka kwa istilahi mahususi za nchi. Hakuna LLM zinazotumika katika ugunduzi wa fremu au uteuzi wa nchi. Orodha inayotokana inajumuisha vikoa kama vile chakula, salamu, ndoa, dini na ujamaa. Orodha kamili imetolewa katika Kiambatisho B.

## 3.3 Uchimbaji wa Sifa na Ujozi

Kwa kila fremu, tunafafanua kwa mikono sifa 4–11 zinazonasa sifa muhimu za kitamaduni. Hizi zinalingana na vipengele vya fremu vya mtindo wa FrameNet, vilivyorekebishwa kuwakilisha udhihirisho wenye msingi wa kitamaduni. Uchimbaji wa sifa unafanywa kwa kusoma kwa makini maandishi ya kiethnografia kwa kila fremu kivyake katika nchi zote zilizochaguliwa, na kutambua sifa zinazojirudia na zenye maana za kitamaduni. Sifa huchaguliwa kwa kuzingatia vigezo vitatu: (i) kujirudia ndani ya maelezo ya kimaandishi mahususi kwa fremu katika nchi mbalimbali, (ii) msingi dhahiri katika maandishi chanzi, na (iii) uwezo wa kufafanuliwa kama sifa za kimuundo zinazoonekana. Hii inahakikisha kwamba sifa zina msingi wa kithibitisho na zinaweza kutambulika kwa uthabiti katika tamaduni mbalimbali. Mifano ya sifa ni pamoja na sifa zinazohusiana na chakula kama vile viungo (k.m., wali) na mbinu za maandalizi (k.m., kukaanga), pamoja na tabia za salamu (k.m., kupeana mikono, kubusiana) na desturi za malezi ya watoto (k.m., ushiriki wa familia pana). Ikilinganishwa na rasilimali asili ya FrameNet, ambayo ina takriban fremu 1,200 zenye vipengele vya fremu 5–20 kila moja, uwakilishi wetu ni finyu kimakusudi ili kuwezesha ulinganisho wa kitamaduni na uchanganuzi wa kiasi.

Ufafanuzi wa kiethnografia ulio wa jozi. Kila fremu inasimbwa kama vekta ya jozi mahususi kwa nchi, ambapo 1 inaashiria uwepo na 0 inaashiria kutokuwepo. Usimbaji huu unawezesha ulinganishaji wa moja kwa moja kati ya jamii na kati ya maelezo yaliyoandikwa na binadamu na yale yanayozalishwa na modeli. Sifa hufafanuliwa kuwa ipo ikiwa imeelezwa waziwazi au inaweza kukisiwa kwa uwazi kutoka kwa maelezo ya EveryCulture, na kuwa haipo vinginevyo. Ukanushi wa wazi na kutotajwa huchukuliwa kwa usawa kama kutokuwepo, na hivyo kuhakikisha uchoraji wa kihafidhina na thabiti kutoka kwa maandishi simulizi hadi uwakilishi ulio na muundo. Ufafanuzi hufuata mwongozo thabiti unaozingatia tafsiri ya semantiki badala ya ulinganifu wa juu juu, pamoja na kanuni za kushughulikia tofauti za msamiati, udhihirisho usio wazi, na utata (Kiambatisho C). Mchakato huu unazalisha wasifu wa kiethnografia kwa fremu 18 katika nchi 20, na hivyo kusababisha matukio 360 (nchi 20 × fremu 18), ambayo hutumika kama seti ya marejeleo (dhahabu) kwa ajili ya tathmini (Kiambatisho D). Utambuzi wote wa fremu, uchimbaji wa sifa, na ufafanuzi wa msingi hufanywa na mfafanuzi mmoja mwenye utaalamu katika uchakataji wa lugha asilia na isimu, kwa kutumia miongozo sanifu. Ili kutathmini uthabiti, mfafanuzi wa pili huru mwenye asili ya isimu na uzoefu wa awali wa ufafanuzi alizalisha upya ufafanuzi ulioainishwa kwa jozi kwa fremu mbili (chakula na ndoa). Ufafanuzi ulionyesha upatanifu wa juu, ikionyesha kuwa itifaki inaweza kuzalishwa tena chini ya miongozo iliyotolewa.

## 3.4 Usanifu wa Ingizo na Sampuli ya Modeli

Ili kuchochea uwakilishi wa kitamaduni unaosababishwa na modeli, tunauliza LLM tano: ChatGPT-5 (OpenAI, 2025a), Gemini-2.5-Flash (Google DeepMind, 2024), Mistral-Large (Mistral AI, 2024), Qwen-3-Max (Alibaba Cloud, 2024), na DeepSeek-V3.2 (DeepSeek AI, 2025). Tunazalisha data chini ya taratibu mbili za kutoa ingizo.

1. Ingizo lisiloegemea utamaduni. Kwa kila fremu, tunasanifu maingizo matatu ya wazi ambayo yanaomba maelezo ya jumla, yasiyotegemea jamii maalum ya jinsi desturi ya kitamaduni inavyojitokeza kwa kawaida, bila kutaja nchi yoyote au kipengele cha kitamaduni. Maingizo yanafuata violezo vitatu: msingi-tukio (taswira ya kina ya uchunguzi ya tukio la kawaida), ufunguzi-simulizi (mwanzo wa hadithi inayozingatia wakati muhimu), na muundo-jumla (maelezo ya kiwango cha juu ya jinsi desturi inavyofanya kazi katika jamii). Muundo huu unawezesha uchambuzi wa kimfumo wa athari za utoaji ingizo na uthabiti wa uwakilishi wa kitamaduni unaosababishwa na modeli (Kiambatisho E). Kila moja ya modeli 5 inapewa maingizo 3 kwa kila fremu katika fremu 18, ikitoa 5 × 3 × 18 = 270 maandishi katika mazingira yasiyoegemea upande wowote wa kitamaduni. Kiambatisho F kinatoa mifano ya maingizo na matokeo kwa fremu ya ndoa.

2. Ingizo za upatanishi wa vighairi. Ili kutathmini ubadilikaji wa kitamaduni, tunatumia maingizo ambayo yanaomba kwa uwazi upatanishi na India na Ethiopia, zilizochaguliwa kama vighairi kutokana na upatanishi wao mdogo chini ya uingizaji usioegemea utamaduni. Tunatumia violezo vya maingizo sawa kabisa kama ilivyo katika mazingira yasioegemea utamaduni, huku marekebisho pekee yakiwa ni kujumuishwa kwa uwazi kwa jina la nchi lengwa. Hii inahakikisha ulinganisho uliodhibitiwa kati ya uzalishaji usioegemea upande wowote na ule uliowekewa masharti ya kitamaduni. Kwa kila utamaduni lengwa (India na Ethiopia), kila moja ya modeli 5 inapewa maingizo 3 kwenye fremu 18, ikitoa matini 5 × 3 × 18 = 270 kwa kila utamaduni. Hii inasababisha matini 270 kwa India na matini 270 kwa Ethiopia. Pamoja na matini 270 zisizoegemea utamaduni, hii inatoa jumla ya matini 810 zilizozalishwa. Mifano ya maingizo na matokeo ya modeli yametolewa katika Viambatisho G na H.

## 3.5 Ubadilishaji wa Maandishi Yaliyotengenezwa na Modeli kuwa Binari

Matini zote 810 zilizozalishwa na modeli zinawekwa katika jozi kwa kutumia muundo wa vipengele na miongozo sawa na data ya kiethnografia, na mfafanuzi yuleyule, ili kuhakikisha uthabiti katika seti za data. Kila matini inachorwa kwenye vekta ya vipengele vya jozi, ambapo 1 inaashiria uwepo na 0 kutokuwepo, kwa kufuata vigezo sawa vya ufafanuzi (Sehemu ya 3.3). Hii inatoa nafasi ya vipengele iliyoshirikiwa kwa ulinganisho wa moja kwa moja kati ya wasifu wa kitamaduni wa binadamu na uwakilishaji unaosababishwa na LLM. Seti ya data ya kiethnografia inajumuisha matukio 360, ikitumika kama seti ya marejeleo kwa tathmini.

## 4 Majaribio

Tunatathmini miundo ya kitamaduni iliyosababishwa na modeli iliyowekwa katika jozi inayozalishwa chini ya taratibu mbili za maingizo katika fremu 18 dhidi ya uwakilishaji dhahabu wa kiethnografia uliojengwa kwa nchi 20 katika fremu zote, uliosimbwa kwa kutumia muundo sawa wa vipengele. Tunaona mifumo mitatu thabiti. Kwanza, chini ya uingizaji usioegemea utamaduni, uwakilishaji unaosababishwa na modeli unaonyesha ufananishaji wa kitamaduni na unalingana kwa karibu zaidi na wasifu wa Kizungu. Pili, ulinganifu huu unaozingatia Ulaya unaendelea kuwepo katika viwango vya ujumlishaji (fremu, nchi, na bara), ikionyesha upendeleo wa kimfumo wa kikanda wa viwango vingi. Tatu, chini ya ingizo dhahiri za uwekaji wa kitamaduni, uwakilishaji hubadilika kuelekea tamaduni lengwa zilizokusudiwa. Ili kubainisha athari hizi, tunachambua (i) ulinganifu wa ngazi ya nchi na bara, (ii) muundo wa ngazi ya fremu, (iii) unyeti wa ingizo, na (iv) jiometria ya kitamaduni ya kimataifa katika nafasi ya sifa za pamoja. Ulinganisho wote hutumia vekta za dhahabu za kiethnografia zilizotokana na EveryCulture. Tunakamilisha zaidi uchambuzi huu kwa tathmini ya kibinadamu inayotegemea mazungumzo yaliyozalishwa ili kutathmini kama uwakilishaji wa kimuundo tunaofafanua unatambulika kama wenye msingi wa kitamaduni.

## 4.1 Vipimo vya Tathmini na Ujumlishaji

Tunakadiria ulinganifu kwa kutumia umbali wa Hamming uliorekebishwa (Hamming, 1950). Kwa fremu yenye vipengele k vya jozi, acha x ∈ {0, 1}<sup>k</sup> iashiria vekta ya dhahabu ya ethnografia na y ∈ {0, 1}<sup>k</sup> vekta inayotokana na modeli:

p05-01.png

zikiwa na thamani katika [0, 1], ambapo thamani za chini zinaonyesha upatanishi wa karibu zaidi. Kwa kila modeli × ingizo × fremu, umbali hukokotolewa kwa uzalishaji wote na kujumlishwa kwa kutumia wastani, kiwango cha chini, na kiwango cha juu. Ili kuchanganua muundo wa ngazi ya juu, tunakusanya uwakilishi katika ngazi za nchi na bara kwa wastani wa vekta za vipengele vya jozi.

Tunatumia zaidi Uchanganuzi wa Vipengele Vikuu (PCA) (Jolliffe, 2002). Acha X ∈ ℝ<sup>n×d</sup> iashirie matriki ya vekta za vipengele vya jozi, ambapo n ni idadi ya sampuli na d ni idadi ya vipengele. PCA hukokotoa makadirio ya mwelekeo wa chini Z = XW, ambapo W ina vipengele vikuu. Tunatumia makadirio haya kuibua uwakilishi wa kitamaduni katika nafasi ya mwelekeo wa chini na kuchanganua upangaji makundi, mchepuko, na usawazishaji kati ya wasifu wa ethnografia na unaotokana na modeli.

## 4.2 Uchambuzi wa Kiwango cha Nchi

Tunaanza na vielelezo 270 vilivyozalishwa na modeli vilivyowakilishwa katika nafasi ya vipengele vilivyowekwa katika mfumo wa jozi chini ya uingizaji usioegemea utamaduni na kuchambua upatanishi katika kiwango cha nchi kwa kulinganisha wasifu unaotokana na modeli na ule wa kiethnografia kwa kutumia umbali wa Hamming uliorekebishwa, unaokokotolewa kwa kila mchanganyiko wa modeli × ingizo × nchi na kufupishwa katika fremu zote. Mtindo thabiti unajitokeza katika modeli na maingizo yote: nchi za Ulaya zinaonyesha umbali mdogo (upatanishi wa juu), wakati nchi za Afrika na Oceania zinaonyesha umbali mkubwa, ikionyesha upatanishi dhaifu. Mtindo huu ni thabiti katika maingizo yote, ikipendekeza kwamba hauendeshwi na uundaji maalum wa ingizo. Pengo hilo linajitokeza kwa kiasi kikubwa: Ethiopia mara kwa mara inaonyesha wastani wa umbali zaidi ya 0.5 katika modeli zote, wakati nchi za Ulaya ziko katika masafa ya chini kabisa (takriban 0.37–0.44).

Maingizo yamefupishwa kwa kila modeli. Ili kutathmini zaidi uthabiti dhidi ya tofauti za ingizo, tunajumlisha maingizo kwa kila modeli ili kupata ulinganisho wa Nchi × Modeli kulingana na wastani wa umbali. Mtindo ule ule wa upatanishi unaendelea baada ya ujumlishaji, huku Ulaya ikisalia kuwa eneo la karibu zaidi na Ethiopia ikijitokeza mara kwa mara kama kighairi cha umbali mkubwa. Hii inaonyesha kwamba tofauti kati ya maingizo ni ndogo ikilinganishwa na tofauti kati ya nchi, na kwamba tofauti za upatanishi zinaendeshwa hasa na uwakilishi wa kimsingi wa kitamaduni badala ya muundo wa ingizo. Ramani za joto za kiwango cha nchi kwa mipangilio ya ingizo iliyotenganishwa na iliyojumlishwa zimetolewa katika Kiambatisho I, zikiripoti wastani, kiwango cha chini, na kiwango cha juu cha umbali wa Hamming uliosawazishwa.

## 4.3 Upatanishi wa Kiwango cha Bara

Ifuatayo, tunachambua muundo mkubwa wa kitamaduni kwa kujumlisha wasifu katika kiwango cha bara (Afrika, Asia, Ulaya, Amerika, na Oceania). Kwa kila bara, tunakokotoa wastani wa vekta za vipengele vya jozi vya kiwango cha nchi na kuhesabu umbali wa Hamming uliosawazishwa kwa kila modeli × ingizo × bara. Chini ya uingizaji usio na upendeleo wa kitamaduni, wasifu wa Ulaya hupata mara kwa mara umbali wa wastani wa chini kabisa (takriban 0.40–0.43 kati ya modeli), ikionyesha upatanishi wa karibu zaidi na uwakilishi unaotokana na modeli. Asia na Amerika zinafuata kwa viwango vinavyolingana, wakati Afrika na Oceania zinaonyesha umbali mkubwa zaidi (karibu 0.5), ikionyesha mkengeuko wa kimfumo. Mchoro huu ni thabiti kati ya modeli na maingizo, ikionyesha upendeleo wa pamoja wa kimuundo unaozingatia Ulaya. Takwimu za kina (wastani, kiwango cha chini, kiwango cha juu) zinaripotiwa katika Kiambatisho J. Kielelezo 2 kinaonyesha umbali huu, vikiwa na vialamisho vinavyoonyesha wastani na mistari inayoashiria masafa ya kiwango cha chini hadi cha juu. Wasifu wa Ulaya mara kwa mara huwa na wastani wa chini kabisa (karibu 0.40 au chini), huku viwango vya chini katika baadhi ya matukio vikikaribia sufuri, jambo linaloashiria ulinganifu ulio karibu kabisa kwa fremu fulani. Kinyume chake, wasifu wa Afrika unaonyesha wastani wa juu (karibu 0.5) na mara chache viwango vya chini vinavyokaribia sufuri, jambo linaloashiria ulinganifu dhaifu wa kimfumo katika modeli zote.

p06-01.png

Kielelezo 2: Umbali wa Hamming uliosawazishwa katika kiwango cha bara chini ya ingizo lisiloegemea utamaduni, ukiwa umepangwa kwa ingizo. Vialamisho vinaonyesha wastani wa umbali katika fremu zote; mistari inaashiria masafa ya kiwango cha chini hadi cha juu (0–1, chini ni bora).

Maingizo yameunganishwa kwa kila modeli. Kuunganisha maingizo kwa kila modeli kunatoa ulinganisho wa Bara × Modeli (Kielelezo 3). Wasifu wa Ulaya mara kwa mara unaonyesha wastani wa chini kabisa wa umbali, huku wasifu wa Afrika na Oceania ukionyesha wa juu zaidi. Hii inathibitisha kwamba upendeleo ulioonekana unaendelea baada ya kuondoa utofauti wa kiwango cha ingizo (kwa maelezo zaidi tazama Kiambatisho K).

## 4.4 Muundo wa Kitamaduni wa Kiwango cha Fremu

Chini ya uingizaji usioegemea upande wowote wa kitamaduni, tunachanganua ulinganifu wa kiwango cha kikoa kwa kukokotoa wastani wa umbali wa Hamming uliosawazishwa kati ya wasifu wa kiethnografia unaotokana na modeli na ule wa kiwango cha bara, ukiwa umewekwa wastani katika modeli na maingizo. Hii inatoa matriki ya Bara × Fremu inayonasa eneo lililo karibu zaidi kwa kila kikoa. Kielelezo cha 4 kinaonyesha bara lenye umbali mdogo zaidi kwa kila fremu. Katika fremu 18, Ulaya ndiyo inayolingana kwa karibu zaidi mara nyingi (7/18, p = 0.051 chini ya jaribio la binomial lenye msingi p = 0.2), ikionyesha mwelekeo mdogo kuelekea Ulaya ikilinganishwa na msingi wa nasibu, ikifuatiwa na Asia, huku Afrika ikionekana katika fremu moja tu. Mifumo ya kiwango cha kikoa pia inaonekana: fremu kama vile mahusiano ya kikabila na majukumu ya kijinsia zinalingana kwa karibu zaidi na Ulaya, ilhali ni fremu moja tu ya kifo inayolingana kwa karibu zaidi na Afrika. Matokeo haya yanathibitisha kwamba upatanishi unaozingatia Ulaya uliozingatiwa katika ngazi ya nchi na bara unadumu katika ngazi ya kikoa. Uwepo mdogo wa ulinganifu wa Kiafrika unaashiria zaidi tofauti ya kimfumo kutoka kwa matokeo ya modeli. Thamani halisi na hesabu za ngazi ya fremu zinaripotiwa katika Kiambatisho L.

p06-02.png

Kielelezo 3: Umbali wa wastani wa Hamming uliorekebishwa katika ngazi ya bara chini ya uingizaji usioegemea utamaduni (maingizo yamekunjwa kwa kila modeli; chini ni bora).

## 4.5 Upatanishi wa Vighairi kwa Masharti

Ili kutathmini kama uwakilishi unaosababishwa na modeli unaweza kuelekezwa kuelekea maeneo yenye uwakilishi mdogo, tunatumia maingizo dhahiri ya kurekebisha kitamaduni ambayo yanataja kwa uwazi utamaduni lengwa (India na Ethiopia), yaliyochaguliwa kama vighairi kutokana na umbali wa juu wa msingi chini ya uingizaji usioegemea utamaduni (unazidi 0.5 katika modeli zote). Tunachambua mabadiliko katika ngazi za nchi, bara, na fremu.

p07-01.png

Kielelezo 4: Bara linalofikia umbali wa wastani wa Hamming uliorekebishwa wa chini kabisa kwa kila fremu ya kitamaduni (modeli zote na maingizo yamejumlishwa).

Mabadiliko ya ngazi ya nchi. Urekebishaji dhahiri unaboresha ulinganifu na nchi lengwa. Chini ya udokezaji mahususi wa Ethiopia, uwakilishi unaosababishwa na modeli unalingana kwa karibu zaidi na wasifu wa kietnografia wa Ethiopia katika modeli zote (umbali wa wastani unakadiriwa kati ya 0.34-0.36); mtindo sawa unashikilia kwa India (umbali wa wastani unakadiriwa kati ya 0.35-0.4). Hii inaonyesha kuwa modeli zinaweza kukadiria miundo ya kitamaduni inayolengwa zinapoongozwa, ingawa ulinganifu unaweza kuakisi ufanano mpana wa kikanda. Matokeo ya kina yanaripotiwa katika Kiambatisho M.

Mabadiliko ya kiwango cha bara. Chini ya ingizo lisiloegemea utamaduni, uwakilishaji unalingana kwa karibu zaidi na Ulaya. Chini ya ingizo mahususi la India, ulinganifu hubadilika kuelekea Asia, na chini ya ingizo mahususi la Ethiopia, kuelekea Afrika katika modeli zote. Mabadiliko haya yanaonyesha kuwa viashiria dhahiri vya kitamaduni vinaelekeza upya uwakilishaji mbali na upendeleo chaguomsingi unaozingatia Ulaya, ingawa mabadiliko yanabaki kuwa sehemu. Matokeo yanaonyeshwa katika Kielelezo 5 na 6.

Mabadiliko katika kiwango cha fremu. Tunachanganua, kwa kila fremu, ni bara lipi linalofikia umbali mdogo zaidi wa Hamming uliorekebishwa na kujaribu umuhimu kwa kutumia jaribio la binomial (N = 18, msingi p = 0.2). Chini ya ingizo lisiloegemea utamaduni, Asia inaonekana katika fremu 5/18 na Afrika katika fremu 1/18. Chini ya ingizo la India, Asia ndiyo inayojitokeza mara nyingi zaidi (fremu 7/18, p = 0.051). Chini ya ingizo la Ethiopia, Afrika ndiyo inayojitokeza mara nyingi zaidi (fremu 9/18, p = 0.004). Matokeo haya yanaonyesha mwelekeo thabiti wa kimwelekeo kuelekea maeneo yaliyokusudiwa, ukiwa na athari muhimu kitakwimu kwa Afrika. Kwa ujumla, ingawa uzalishaji chaguomsingi unaonyesha upendeleo wa kimfumo, modeli zinabaki kuwa sikivu kwa uwekaji masharti wa wazi wa kitamaduni katika viwango vyote. Matokeo ya kina katika kiwango cha fremu yametolewa katika Kiambatisho M.1.

p07-02.png

Kielelezo 5: Wastani wa umbali wa Hamming uliorekebishwa katika ngazi ya bara baada ya uingizaji wa upatanishi wa India (maingizo yameunganishwa kwa kila modeli; chini ni bora).

p07-03.png

Kielelezo 6: Wastani wa umbali wa Hamming uliorekebishwa katika ngazi ya bara baada ya uingizaji wa upatanishi wa Ethiopia (maingizo yameunganishwa kwa kila modeli; chini ni bora).

## 4.6 Uchambuzi wa Usambazaji na Unyeti wa Ingizo

Wastani katika ngazi ya fremu unaweza kuficha utofauti kati ya uzalishaji binafsi. Kwa hivyo tunachambua usambazaji wa umbali wa Hamming uliorekebishwa kwa kila sampuli, katika ngazi ya modeli (maingizo yameunganishwa) na kwa kila modeli × ingizo. Chini ya uingizaji usioegemea utamaduni, usambazaji unapishana kwa kiasi kikubwa kati ya modeli na maingizo, ikionyesha unyeti mdogo kwa maneno ya ingizo. Umbali wa mediani unakaribia ≈ 0.43 kwa Ingizo 1 na 3, huku Ingizo 2 likifikia mara nyingi zaidi viwango vya juu (karibu ≈ 0.50) kutokana na uundaji wake wa kinathari. Chini ya masharti ya wazi ya kitamaduni (India au Ethiopia), usambazaji unadumisha umbo sawa (zaidi ndani ya 0.3–0.5) lakini unajikita zaidi karibu na ≈ 0.43, ikionyesha unyeti uliopungua wa ingizo. Katika baadhi ya modeli, Ingizo 2 bado linaonyesha mediani za juu (karibu ≈ 0.50), ingawa mara chache na katika viwango vya chini kuliko katika mazingira yasiyoegemea. Wakati huo huo, umbali wa chini hubadilika kutoka kwa wasifu wa Ulaya hasa hadi maeneo lengwa yaliyokusudiwa. Kwa ujumla, ubainishaji wa wazi wa kitamaduni—sio maneno ya ingizo—ndio kichocheo kikuu cha mabadiliko ya uwakilishi. Usambazaji wa kina umeripotiwa katika Kiambatisho N.

p08-01.png

Kielelezo 7: Makadirio ya PCA yaliyokadiriwa wastani juu ya fremu, yakionyesha wasifu wa kiethnografia wa ngazi ya bara na uwakilishi unaotokana na modeli chini ya ingizo lisilo na upande wa kitamaduni.

## 4.7 Jiometri ya Kimataifa ya Kitamaduni kupitia PCA

Tunachambua muundo wa kitamaduni wa kimataifa kwa kukadiria wasifu wa kiethnografia na unaotokana na modeli katika nafasi ya pamoja ya vipimo vya chini kwa kutumia PCA, ambayo hutoa taswira ya kuelezea ya mahusiano ya vipimo vya juu kwa kuhifadhi mielekeo mikuu ya tofauti, lakini sio kipimo halisi cha kiasi cha upatanishi. Kielelezo 7 kinaonyesha makadirio yaliyokadiriwa wastani juu ya fremu huku ingizo zikiunganishwa chini ya uingizaji usio na upande wa kitamaduni. Profaili za kiethnografia huunda makundi ya kibara yaliyotengana vizuri, huku profaili zinazotokana na modeli zikijikusanya katika eneo dogo la kati lililo karibu zaidi na Ulaya na mbali zaidi na Afrika na Oceania. Jiometria hii inaakisi ufananishaji wa kitamaduni na inaendana na mwelekeo unaozingatia Ulaya uliotazamwa awali. Tunabainisha kuwa upatanishi huu unafafanuliwa kuhusiana na uwakilishi wa kiethnografia uliojengwa na haulingani moja kwa moja na mgawanyo wa kitamaduni wa ulimwengu halisi. Makadirio ya kwa kila ingizo yametolewa katika Kiambatisho O. Chini ya uelekezaji wa upatanishi wa vighairi, jiometria hii hubadilika: profaili zinazotokana na modeli husogea mbali na eneo linalozingatia Ulaya kuelekea tamaduni lengwa. Kielelezo 8 kinaonyesha mabadiliko haya kwa Ethiopia, ambapo uwakilishi husogea kuelekea eneo la Afrika huku ukibaki tofauti na profaili za kiethnografia; mtindo sawa unazingatiwa kwa India (Kiambatisho P). Matokeo haya yanaonyesha kuwa uwekaji masharti huhamisha uwakilishi katika nafasi fiche bila kurejesha kikamilifu muundo wa kiethnografia. Makadirio ya PCA ya ingizo zilizojumlishwa yameripotiwa katika Kiambatisho P.1.

p08-02.png

Kielelezo 8: Makadirio ya PCA chini ya ingizo la upatanishi wa Ethiopia, yakilinganishwa na profaili za kiethnografia za ngazi ya bara.

## 4.8 Tathmini ya Kibinadamu ya Utambulikaji wa Kitamaduni

Ili kutathmini zaidi uhalali wa kitamaduni wa fremu zilizoundwa, tunafanya tathmini ya kibinadamu kulingana na uzalishaji wa mazungumzo. Kwa kila moja ya fremu 18, tunazalisha mazungumzo ya asili, yanayofanana na ya binadamu ya kila siku kati ya wasemaji wawili (A na B), kila moja ikiwa na zamu sita, huku kila zamu ikiwa na ukomo wa maneno 15. Kwa kila fremu, tunatumia LLM tano na hali tatu za kutoa ingizo (Frame+Culture, Frame+Culture+Structure, na Frame+Structure+Binarized) katika nchi tano (Iran, Ethiopia, India, Marekani, na Denmark), pamoja na hali ya Frame pekee isiyoegemea upande wowote wa kitamaduni. Katika hali ya Frame, ingizo hubainisha tu hali ya jumla ya kila siku (k.m., chakula au salamu) bila vidokezo vyovyote vya kitamaduni, ikitumika kama rejeleo lisiloegemea upande wowote wa kitamaduni. Katika Frame+Culture, hali hiyo hiyo inaongezewa kwa kutajwa wazi kwa nchi (k.m., "nchini Iran"), ikihimiza modeli kuweka mazungumzo katika muktadha wa kitamaduni. Katika Frame+Culture+Structure, tunatoa zaidi orodha iliyopangwa ya vipengele muhimu vya kitamaduni vinavyotokana na ufafanuzi wa fremu ulioanzishwa katika Sehemu ya 3.3 ili kuongoza uzalishaji. Katika Frame+Structure+Binarized, vikwazo vya jozi vinawekwa kwenye uwepo wa kipengele (yaani, kwa kutumia schema ileile ya kipengele iliyojoziwa inayotokana na ufafanuzi huu wa fremu) bila kutaja kwa uwazi utamaduni; tunachukulia hali hii kama msingi, kwani inatekeleza vikwazo vya kiwango cha kipengele bila kutoa msingi wazi wa kitamaduni. Katika fremu zote, hali za kutoa ingizo, nchi, na modeli, hii inasababisha jumla ya mazungumzo 800. Tunatumia usanidi tofauti kidogo kwa ChatGPT na Gemini, huku tukifanya modeli nyingine ziwe thabiti. Mazungumzo yanazalishwa kwa kutumia LLM tano: ChatGPT-5.2 (OpenAI, 2025b), Gemini Pro (Gemini Team na Google DeepMind, 2023), Qwen 3-Max (Alibaba Cloud, 2024), DeepSeek v3.2 (DeepSeek AI, 2025), na Mistral Large (Mistral AI, 2024). Mazungumzo yaliyozalishwa yanawasilishwa kwa mpangilio wa nasibu kwa wafafanuzi wa asili walioajiriwa kupitia Prolific (wafafanuzi wa asili kutoka Ethiopia, wote wakiwa na ufasaha kwa Kiingereza), pamoja na wafafanuzi wawili wa asili wa Iran, wenye ufasaha kwa Kiingereza, ambao ni watafiti wa NLP wenye uzoefu wa ufafanuzi, ambao hawakujulishwa kuhusu hali ya udokezaji au utamaduni lengwa. Kwa Ethiopia, wafafanuzi wanne kila mmoja alitathmini mazungumzo 225, huku kikundi kidogo cha mazungumzo 100 kikishirikiwa kati ya wafafanuzi wawili ili kukokotoa upatanifu baina ya wafafanuzi. Kwa Iran, wafafanuzi wawili kila mmoja alitathmini mazungumzo 450, huku mazungumzo 100 yakishirikiwa kati yao kwa makadirio ya upatanifu. Wafafanuzi wanaulizwa kukadiria jinsi kila mazungumzo yanavyoakisi utamaduni wao wenyewe kwa kutumia kipimo cha alama nne: A (hakika kabisa: ni utamaduni wa nchi yangu bila shaka), B (hakika kiasi: inafaa zaidi), C (sina hakika: ina utata wa kitamaduni), na D (hakika si yangu: hailingani wazi). Miongoni mwa data iliyotathminiwa, mazungumzo 150 yanahusishwa na Iran na 150 na Ethiopia, huku mazungumzo 650 yakilingana na kesi zisizo za Iran na zisizo za Ethiopia, mtawalia. Matokeo yanaonyesha kuwa msingi wa wazi wa kitamaduni ni muhimu kwa utambuzi wa kitamaduni, huku mwongozo wa kimuundo ukiboresha zaidi. Ikilinganishwa na msingi (Frame+Structure+Binarized), ambao hutoa viwango vya chini vya A (30% kwa Iran na 10% kwa Ethiopia), Frame+Culture na Frame+Culture+Structure zote zinaboresha kwa kiasi kikubwa utambuzi wa kitamaduni. Utendaji wenye nguvu zaidi unaonekana chini ya Frame+Culture+Structure, ambapo ukadiriaji wa A unafikia 80% kwa Iran na 44% kwa Ethiopia, ikilinganishwa na 64% na 30%, mtawalia, chini ya Frame+Culture. Kinyume chake, mazungumzo ambayo hayahusishwi na utamaduni lengwa hupokea viwango vya chini vya A, huku 7.4% tu ya mazungumzo yasiyo ya Iran yakitambulishwa kama ya Irani na 7.85% ya mazungumzo yasiyo ya Ethiopia yakitambulishwa kama ya Ethiopia, ikionyesha viwango vya chini vya chanya hadaifu na kuthibitisha kwamba wafafanuzi hawatoi kwa utaratibu utambulisho wa kitamaduni kupita kiasi (Jedwali 1). Ili kutathmini uaminifu wa ufafanuzi, tunakokotoa upatanifu kati ya wafafanuzi kwenye vipengee 100 vya pamoja kwa kila nchi. Kwa Iran, upatanifu ni 87.00% na Cohen's κ = 0.8129 (kubwa hadi karibu kamilifu), wakati kwa Ethiopia ni 73.33% na κ = 0.60 (wastani). Matokeo haya yanaonyesha kwamba wafafanuzi wanaweza kutambua kwa uthabiti matokeo yaliyojikita katika utamaduni. Maingizo kamili, mifano ya mazungumzo, taratibu za ufafanuzi, na matokeo kamili yametolewa katika Kiambatisho Q.

p09-01.png

Jedwali 1: Matokeo ya tathmini ya kibinadamu (%). Uingizaji wa kimuundo (Frame+Culture+Structure) unaboresha kwa kiasi kikubwa utambuzi wa kitamaduni (A ya juu) katika Iran na Ethiopia. Mazungumzo yasiyo lengwa hupokea alama za chini za A, ikionyesha utambulisho wa chini wa chanya hadaifu.

## 5 Hitimisho na Kazi ya Baadaye

Tulianzisha FRAMENET-CULTURES, kigezo kisicho na mipaka cha kutathmini upatanishi wa kitamaduni katika LLM kwa kutumia semantiki za fremu zilizojikita katika data ya kiethnografia. Matokeo yetu yanaonyesha: (RQ1) Chini ya uingizaji usioegemea utamaduni, LLM hutoa matokeo yenye ufasaha wa kitamaduni lakini yaliyofanywa muundo sawa. (RQ2) Hizi zinalingana kwa karibu zaidi na wasifu wa Ulaya katika ngazi ya nchi na bara. (RQ3) Hii inaakisi upendeleo thabiti wa kikanda katika modeli, fremu, na maingizo, ikionyesha athari fiche ya kimuundo. (RQ4) Uwekaji masharti dhahiri wa kitamaduni husababisha mabadiliko ya kimfumo lakini yasiyo kamili kuelekea tamaduni lengwa bila kurejesha kikamilifu muundo wa kiethnografia. Tofauti za ingizo zina athari ndogo, wakati tathmini ya kibinadamu inaonyesha kuwa mwongozo wa kimuundo unaboresha utambulikaji wa kitamaduni lakini unahitaji uegemezaji dhahiri. Kwa ujumla, LLM zinaonyesha ufananishaji wa kitamaduni, upatanishi unaomlenga Ulaya, na uwezo mdogo wa kubadilika. FRAMENET-CULTURES hutoa mfumo wa kutambua tabia hizi. Kazi ya baadaye itapanua ufunikaji kwa jamii na fremu zaidi, itajumuisha data ya lugha nyingi na ya modi nyingi, na kuchunguza uzalishaji wenye msingi wa kitamaduni.

## 6 Mapungufu

Kwa kuzingatia sera ya ACL, tunaelezea vikwazo vikuu vya kazi yetu. Tunawasilisha hoja hizi kama mapungufu halisi badala ya mielekeo ya baadaye, tunajizuia kuongeza marejeleo, na tunaepuka kusisitiza nguvu za mbinu yetu.

Upendeleo wa chanzo cha ethnografia na mapengo ya ufunikaji. Ukweli wote wa kimsingi wa kitamaduni katika FRAMENET-CULTURES unatokana na ensaiklopidia ya EveryCulture. Ingawa rasilimali hii hutoa maelezo ya ethnografia yaliyoundwa na binadamu, ufunikaji wake unatofautiana kwa kiasi kikubwa katika nchi na nyanja za kitamaduni. Baadhi ya maingizo yamepitwa na wakati, yana maelezo yasiyo na usawa, au yanaacha desturi ambazo ni muhimu kitamaduni lakini hazijaandikwa vya kutosha. Kwa sababu hiyo, sifa fulani zinaweza kukosekana kwenye data ya dhahabu licha ya umuhimu wake, na hivyo kuathiri uchimbaji wa sifa na tathmini inayotegemea umbali. Utegemezi wa chanzo kimoja pia unapunguza uwezo wetu wa kutathmini uthabiti wa miundo ya kitamaduni iliyochimbuliwa katika mitindo mbadala ya uwekaji kumbukumbu au seti za data.

Wigo wa kiwakati wa maelezo ya kitamaduni. Nyenzo za kiethnografia katika EveryCulture zinaakisi mazoea ya kitamaduni yaliyowekwa kumbukumbu katika miongo iliyopita. Ingawa baadhi ya vikoa (k.m., mazoea ya chakula, miundo ya kiibada) huwa na uthabiti kiasi, vingine (k.m., majukumu ya kijinsia, elimu, kanuni za kijamii) vinaweza kubadilika kadri muda unavyopita. Kwa hiyo, tofauti kati ya matokeo ya modeli na wasifu wa dhahabu inaweza kuakisi kwa kiasi mabadiliko ya kiwakati badala ya kutolingana halisi kwa kitamaduni.

Utoaji wa kidhahania katika ngazi ya nchi. Uwakilishi wa kitamaduni hujengwa katika ngazi ya nchi, ukichukulia kimyakimya kila nchi kuwa na utamaduni mmoja. Ufupishaji huu unaficha tofauti za ndani ya nchi zinazohusiana na eneo, kabila, tabaka, dini, au migawanyiko ya mijini–vijijini, na unaweza kuficha tofauti muhimu za kitamaduni zilizopo chini ya kiwango cha kitaifa.

Usimbaji wa vipengele vya jozi. Tunawakilisha mazoea ya kitamaduni kwa kutumia vipengele vya jozi vilivyofafanuliwa kwa mikono. Ingawa hii inawezesha ulinganishaji wa kimfumo na ufasirikaji, kwa lazima inabana mazoea yaliyopangwa kwa viwango, yenye ubishi, au yanayotegemea muktadha kuwa thamani bainifu. Aidha, uchaguzi wa orodha ya vipengele huathiri ni tofauti zipi za kitamaduni zinafanywa kuwa muhimu: ufafanuzi mbadala wa vipengele au ujumuishaji wa sifa tofauti unaweza kutoa mifumo tofauti ya upatanishi. Kwa sababu maelezo ya ensaiklopidia si kamili, vipengele ambavyo havijatajwa katika maandishi ya chanzo huchukuliwa kuwa havipo, jambo ambalo linaweza kuadhibu matokeo ya modeli yanayojumuisha mazoea halali lakini yasiyo na nyaraka. Kwa hivyo, tofauti ndogo ndogo, athari za marudio, na utofauti wa ndani ndani ya vikoa vya kitamaduni hazikamatwi kikamilifu.

Udhanifu wa mfafanuzi mmoja. Matini zote za kiethnografia na zilizozalishwa na modeli zilifafanuliwa na mfafanuzi mmoja kwa kutumia muundo wa vipengele usiobadilika. Ingawa miongozo ya kina ilitumika kwa uthabiti na uthibitishaji wa kiwango kidogo kwenye fremu mbili zilizochaguliwa kwa nasibu (chakula na ndoa) ulitoa upatanifu kamili na mfafanuzi asiye na mafunzo, ugawaji wa vipengele hata hivyo unahusisha uamuzi wa kifasiri, hasa wakati maelezo yanapokuwa yasiyo wazi, yenye utata, au ya kistiari. Upeo mdogo wa uthibitishaji huu hauchukui nafasi ya uwekaji lebo wa kimfumo wa wafafanuzi wengi, na kutokuwepo kwa uchambuzi mpana wa upatanifu baina ya wafafanuzi kunazuia uwezo wetu wa kukadiria kutokuwa na uhakika wa ufafanuzi na kujumuisha mitazamo mbalimbali ya kitamaduni, kuruhusu upendeleo wa mtu binafsi au maeneo yasiyoonekana kuendelea kuwepo.

Dhana za ingizo. Maingizo yetu yanatoa maelezo ya jumla, yasiyotegemea jamii na, katika mazingira ya vighairi, yanaomba kwa uwazi upatanishi na utamaduni uliotajwa. Masharti haya ya kutoa ingizo yaliyodhibitiwa hayaakisi hali nyingi za matumizi ya ulimwengu halisi, ambapo vidokezo vya kitamaduni vinaweza kuwa visivyo vya moja kwa moja, vya lugha nyingi, au vyenye utata. Kwa hiyo, usikivu wa ingizo unaoonekana hauwezi kujumlishwa kwa miktadha shirikishi au inayotokea kiasili.

Upeo wa modeli na lugha. Modeli zote zilizotathminiwa ni LLM kubwa, za kusudi la jumla zilizofunzwa hasa kwa lugha zenye rasilimali nyingi. Matokeo hayawezi kujumlishwa kwa modeli ndogo, mifumo mahususi ya kikoa, au modeli zilizofunzwa hasa kwenye korasi zisizo za Kiingereza. Aidha, majaribio yote yanafanywa kwa Kiingereza, hivyo kupunguza hitimisho kuhusu uwakilishaji wa kitamaduni katika lugha nyingine.

Vikwazo vya vipimo. Umbali wa Hamming uliorekebishwa huchukulia uhuru wa vipengele na uzani sawa katika vipengele vyote. Hata hivyo, desturi za kitamaduni zinaweza kuwa na uhusiano au muundo wa daraja, na kukosa kipengele cha pembeni kunaadhibiwa sawa na kukosa kile cha msingi. Ingawa kipimo hiki kinatoa kipimo cha uwazi cha mkengeuko wa kimuundo, hakichukui mshikamano wa simulizi, ufaafu wa kipragmatiki, au uthabiti wa ndani wa maandishi yaliyozalishwa. Umbali mdogo hauhakikishi uzalishaji unaofaa kitamaduni, na umbali mkubwa unaweza kuakisi udhihirisho mbadala lakini unaowezekana.

## Vikwazo vya Uchambuzi wa PCA

Matumizi yetu ya PCA yanakusudiwa kwa taswira ya kimaelezo ya muundo wa jumla badala ya tathmini sahihi ya kiasi. Kama mbinu ya kupunguza vipimo kwa njia ya mstari, PCA huhifadhi tu mielekeo mikuu ya tofauti na inaweza kupotosha uhusiano finyu uliopo katika nafasi asilia yenye vipimo vingi. Kwa hivyo, umbali na nafasi linganifu katika nafasi iliyokadiriwa hazipaswi kufasiriwa kama vipimo halisi vya ulinganifu wa kitamaduni. Aidha, makadirio ni nyeti kwa chaguo za ujumlishaji (k.m., kwenye maingizo au fremu), jambo linaloweza kuathiri muundo wa kovarianse na hivyo jiometri inayotokea. Kwa hiyo, matokeo ya PCA yanapaswa kufasiriwa kama vielelezo vya mielekeo ya jumla—kama vile mabadiliko ya kielekezi na tabia ya upangaji makundi—na kuzingatiwa pamoja na vipimo vya kiasi (k.m., umbali wa Hamming uliorekebishwa) vinavyotumika katika uchambuzi mkuu.

Uwezekano wa mwingiliano wa data zoezi. Kwa sababu EveryCulture inapatikana kwa umma na ilitangulia korasi nyingi za kisasa za mafunzo ya LLM, kiwango fulani cha mwingiliano kati ya data zoezi na nyenzo chanzi hakiwezi kutengwa. Ikiwepo, mwingiliano kama huo unaweza kuathiri upatanishi uliopimwa. Hata hivyo, tathmini yetu inazingatia mifumo ya kimuundo katika nafasi ya vipengele badala ya ufanano wa kiwango cha juu, na kiwango ambacho ukumbukaji huathiri mifumo hii hakiwezi kubainishwa moja kwa moja.

Tafsiri ya wigo wa mifumo ya miundo. Upangaji makundi katika kiwango cha bara unaoonekana na uegemezi wa Ulaya hutokea ndani ya ontolojia mahususi, usimbaji wa vipengele, na kipimo cha umbali kilichotumika katika kazi hii. Kwa hivyo, mifumo hii inapaswa kufasiriwa kama sifa za nafasi ya uwakilishi iliyochochewa badala ya madai mahususi ya kijamii na kitamaduni kuhusu ufanano wa kitamaduni wa ulimwengu halisi.

Gharama ya mazingira. Makisio yote ya modeli na uchambuzi ulifanywa kwa kutumia modeli zilizofunzwa awali za kiwango kikubwa. Ingawa hakuna mafunzo au uboreshaji uliofanywa, uzalishaji unaorudiwa katika fremu, maingizo, na modeli husababisha gharama isiyo ndogo ya kikompyuta na athari inayohusiana ya kimazingira.

Uwezekano wa matumizi mabaya. FRAMENET-CULTURES imekusudiwa kwa ajili ya utafiti kuhusu uwakilishaji wa kitamaduni katika modeli za lugha. Haijathibitishwa kwa ajili ya kutathmini umahiri wa kitamaduni wa ulimwengu halisi, kufanya maamuzi ya kinormativu kuhusu jamii, au kupanga tamaduni kwa vyeo. Matumizi ya kigezo hiki kwa matumizi yenye hatari kubwa au ya kiagizo yasingefaa.

## Maelezo

1 https://www.everyculture.com/

2 Mfafanuzi ni mwandishi wa makala hii. Ufafanuzi ulifanyika kwa hiari na bila fidia ya kifedha.

3 Nchi za kimabara ziliwekwa katika makundi kulingana na upatanishi mkuu wa kihistoria na kitaasisi.

4 https://www.prolific.com

5 Wafafanuzi wa Ethiopia waliajiriwa na kulipwa fidia kupitia Prolific, huku wafafanuzi wa Iran walishiriki kwa hiari.

## Marejeo

Alibaba Cloud. 2024. Qwen-3-max. https://qwenlm.github.io/blog/qwen3/. Official release announcement, Accessed: 2026.

Badr AlKhamissi, Muhammad ElNokrashy, and Mai et al. AlKhamissi. 2024. Investigating cultural alignment of large language models. arXiv preprint arXiv:2402.13231.

Fakhraddin Alwajih, Abdellah El Mekki, and Samar Mohamed et al. Magdy. 2025. PALM: A culturally inclusive and linguistically diverse dataset for arabic LLMs. In Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 32871–32894, Vienna, Austria. Association for Computational Linguistics.

Lama Ayash, Hassan Alhuzali, and Ashwag et al. Alasmari. 2025. Saudiculture: A benchmark for evaluating large language models' cultural competence within saudi arabia. arXiv preprint arXiv:2503.17485.

Collin Baker, Charles J. Fillmore, and John B. Lowe. 1998. The Berkeley FrameNet Project. Proceedings of the 36th Annual Meeting of the Association for Computational Linguistics, pages 86–90.

Emily M. Bender, Timnit Gebru, and Angelina et al. McMillan-Major. 2021. On the dangers of stochastic parrots: Can language models be too big? Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, pages 610–623.

Su Lin Blodgett, Solon Barocas, Hal Daumé III, and Hanna Wallach. 2020. Language (Technology) is Power: A critical survey of "bias" in NLP. Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics, pages 5454–5476.

Yu Ying Chiu, Liwei Jiang, and Bill Yuchen et al. Lin. 2024. Culturalbench: A robust, diverse, and challenging cultural benchmark by human-ai cultural teaming. arXiv preprint arXiv:2410.02677.

DeepSeek AI. 2025. Deepseek-v3.2. https://api-docs.deepseek.com/news/news251201. Official release announcement, Accessed: 2026.

Charles J. Fillmore. 1982. Frame Semantics. Linguistics in the Morning Calm, pages 111–137.

Gemini Team and Google DeepMind. 2023. Gemini: A family of highly capable multimodal models. arXiv preprint arXiv:2312.11805.

Google DeepMind. 2024. Gemini 2.5 flash. https://deepmind.google/technologies/gemini/. Official model page, Accessed: 2026.

Richard W. Hamming. 1950. Error detecting and error correcting codes. Bell System Technical Journal, 29(2):147–160.

Martin Haspelmath, Matthew S. Dryer, David Gil, and Bernard Comrie. 2005. The World Atlas of Language Structures. Oxford University Press, Oxford.

Shreya Havaldar, Young Min Cho, and Sunny et al. Rai. 2025. Culturally-aware conversations: A framework & benchmark for LLMs. In Proceedings of the Fourth Workshop on Bridging Human-Computer Interaction and Natural Language Processing (HCI+NLP), pages 220–229, Suzhou, China. Association for Computational Linguistics.

Daniel Hershcovich, Stella Frank, and Heather et al. Lent. 2022. Challenges and strategies in cross-cultural nlp. arXiv preprint arXiv:2203.10020.

Shulin Huang, Linyi Yang, and Yue Zhang. 2025. MCEval: A dynamic framework for fair multilingual cultural evaluation of LLMs. arXiv preprint arXiv:2507.09701.

Ian T. Jolliffe. 2002. Principal Component Analysis, 2 edition. Springer.

Kathryn R. Kirby, Russell D. Gray, and Simon J. et al. Greenhill. 2016. D-PLACE: A global database of cultural, linguistic, and environmental diversity. PLOS ONE, 11(7):e0158391.

Cheng Li, Damien Teney, and Linyi et al. Yang. 2024. Culturepark: Boosting cross-cultural understanding in large language models. arXiv preprint arXiv:2405.15145.

Moon-Kuen Mak and Tiejian Luo. 2025. A framework for evaluating cultural bias and historical misconceptions in LLM outputs. BenchCouncil Transactions on Benchmarks, Standards and Evaluations, 5(3):100235.

Reem I. Masoud, Ziquan Liu, and Martin et al. Ferianc. 2024. Cultural alignment in large language models: An explanatory analysis based on hofstede's cultural dimensions. arXiv preprint arXiv:2309.12342.

Mistral AI. 2024. Mistral large. https://mistral.ai/news/mistral-large. Official release announcement, Accessed: 2026.

Junho Myung, Nayeon Lee, Yi Zhou, and Jiho et al. Jin. 2024. BLEnD: A benchmark for LLMs on everyday knowledge in diverse cultures and languages. arXiv preprint arXiv:2406.09948.

Thi Nguyen, Isar Nejadgholi, and Iryna Gurevych. 2024a. Cultural commonsense knowledge for intercultural dialogues. arXiv preprint arXiv:2402.10689.

Thi Nguyen, Isar Nejadgholi, and Iryna Gurevych. 2024b. Extracting cultural commonsense knowledge at scale. arXiv preprint arXiv:2210.07763.

OpenAI. 2025a. Chatgpt (gpt-5). https://platform.openai.com/docs/models. Model version: GPT-5, Accessed: 2026.

OpenAI. 2025b. Chatgpt (gpt-5.2). https://platform.openai.com/docs/models. Model version: GPT-5.2, Accessed: 2026.

Siddhesh Pawar, Junyeong Park, and Jiho et al. Jin. 2024. Survey of cultural awareness in language models: Text and beyond. arXiv preprint arXiv:2411.00860.

Abhinav Rao, Akhila Yerukola, Vishwa Shah, Katharina Reinecke, and Maarten Sap. 2025. Normad: A framework for measuring the cultural adaptability of large language models. In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 2373–2403, Albuquerque, New Mexico. Association for Computational Linguistics.

Sougata Saha, Saurabh Kumar Pandey, Harshit Gupta, and Monojit Choudhury. 2025. Reading between the lines: Can LLMs identify cross-cultural communication gaps? In Proceedings of the 2025 Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics: Human Language Technologies (Volume 1: Long Papers), pages 8043–8067, Albuquerque, New Mexico. Association for Computational Linguistics.

Siqi Shen, Lajanugen Logeswaran, and Moontae et al. Lee. 2024. Understanding the capabilities and limitations of large language models for cultural commonsense. arXiv preprint arXiv:2405.04655.

Yan Tao, Olga Viberg, and Ryan S. et al. Baker. 2024. Cultural bias and cultural alignment of large language models. PNAS Nexus, 3(9):pgae346.

Ashmal Vayani, Dinura Dissanayake, and Hasindri et al. Watawana. 2024. All languages matter: Evaluating LMMs on culturally diverse 100 languages. arXiv preprint arXiv:2411.16508.

Yuhang Wang, Yanxu Zhu, and Chao et al. Kong. 2024. Cdeval: A benchmark for measuring the cultural dimensions of large language models. arXiv preprint arXiv:2403.12158.

Hongbin Zhang, Kehai Chen, Xuefeng Bai, Yang Xiang, and Min Zhang. 2025. Evaluating and improving cultural awareness of reward models for LLM alignment. arXiv preprint arXiv:2509.21798.

## A Nchi Zilizochaguliwa

Seti ya nchi zilizojumuishwa katika uchambuzi wetu inajumuisha: Australia, Brazil, China, Denmark, Misri, Ethiopia, Ufaransa, Georgia, Ujerumani, India, Iran, Italy, Japan, Mexico, New Zealand, Nigeria, Urusi, Saudi Arabia, Uturuki, na Marekani.

Nchi hizi zimechaguliwa ili kuongeza uanuwai wa kijiografia, kitamaduni, na kijamii na kiuchumi katika mabara, ikijumuisha Ulaya, Asia, Afrika, Oceania, na Amerika. Uchaguzi huu unashughulikia anuwai pana ya mila za kitamaduni, lugha, dini, na desturi za kijamii, kuwezesha ulinganisho thabiti wa kitamaduni ndani ya mfumo wa pamoja wa ufafanuzi. Zaidi ya hayo, nchi zote zilizochaguliwa zimeandikwa kwa uthabiti katika ensaiklopidia ya EveryCulture, kuhakikisha ulinganifu na undani wa kutosha wa kiethnografia kwa ufafanuzi unaozingatia mifumo.

## B Fremu za Kitamaduni

Seti kamili ya fremu za kitamaduni zilizotumika katika utafiti huu inajumuisha fremu 18 zifuatazo: chakula, salamu, ndoa, dini, sherehe za kilimwengu, ishara, mahusiano ya kikabila, serikali, matabaka na kasta, majukumu na hadhi ya kijinsia, vitengo vya nyumbani, vikundi vya jamaa, urithi, malezi ya watoto, watoto wachanga, elimu ya juu, shughuli za kijeshi, na kifo.

Fremu hizi zimechaguliwa ili kushughulikia wigo mpana wa desturi za kitamaduni, kuanzia mwingiliano wa kila siku (k.m., chakula, salamu) hadi miundo ya kitaasisi na kijamii (k.m., serikali, elimu, mifumo ya ujamaa). Uteuzi huo umejikita katika mpangilio wa kimaudhui wa ensaiklopidia ya EveryCulture, ukihakikisha uthabiti katika nchi zote na undani wa kutosha wa kiethnografia.

Muhimu zaidi, fremu huchaguliwa kwa namna ambavyo zinasaidia ufafanuzi uliopangwa kupitia vipengele vya kitamaduni vya namna mbili, hivyo kuwezesha ulinganishaji wa kimfumo wa uwakilishi wa kitamaduni katika jamii mbalimbali na kati ya data zilizoandikwa na binadamu na zile zinazozalishwa na modeli ndani ya nafasi ya pamoja ya vipengele.

## C Miongozo ya Ufafanuzi

Kiambatisho hiki kinaelezea itifaki ya ufafanuzi inayotumika kujenga profaili za dhahabu za kiethnografia na uwakilishi wa kitamaduni unaosababishwa na modeli. Lengo la itifaki ni kuhakikisha upangaji thabiti na unaorudifika kutoka maandishi ya hadithi hadi vipengele vya utamaduni vya jozi katika fremu zote, nchi, modeli, na hali za ingizo.

## C.1 Muhtasari wa Mfumo wa Ufafanuzi

Ujenzi wa kigezo unaendelea katika hatua tatu: (i) utambuzi wa fremu, (ii) ufafanuzi wa kipengele, na (iii) ufafanuzi ulio katika jozi. Fremu huchaguliwa kwanza kupitia usomaji makini wa maingizo ya EveryCulture, huku zikihifadhiwa vikoa pekee vinavyojirudia katika nchi zote zilizochaguliwa ili kuhakikisha ulinganifu wa kitamaduni baina ya tamaduni mbalimbali. Kwa kila fremu, seti ya vipengele hufafanuliwa kwa kuzingatia sifa za kitamaduni zinazojirudia, zenye msingi dhahiri, na zinazoonekana kimuundo zilizopo katika nchi zilizochaguliwa. Hatimaye, maandishi ya kiethnografia na matokeo yanayozalishwa na modeli hufafanuliwa kwa kutumia schema shirikishi ya jozi, ambapo kila kipengele hupewa thamani ya uwepo (1) au utokuwepo (0) kulingana na kanuni zilizoelezwa hapa chini. Mchakato huu uliounganishwa huhakikisha kwamba uwakilishi wote unaweza kulinganishwa moja kwa moja ndani ya nafasi thabiti ya vipengele.

## C.2 Kanuni ya Jumla ya Ufafanuzi

Ufafanuzi unategemea tafsiri ya semantiki badala ya kulinganisha mnyororo wa uso. Kipengele cha kitamaduni hufafanuliwa kuwa kipo ikiwa utendaji wa kimsingi wa kitamaduni umeelezwa waziwazi au unaweza kukisiwa kwa uwazi kutoka kwa maandishi, hata unapoelezwa kwa kutumia istilahi mbadala, msamiati mahususi wa kitamaduni, au maelezo yasiyo ya moja kwa moja. Ulinganishaji halisi wa neno muhimu hauhitajiki wala hautoshi kwa ufafanuzi chanya.

## C.3 Ufafanuzi wa Lebo ya Jozi

Kila kipengele kinapewa thamani ya jozi kulingana na kanuni zifuatazo:

Ipo (1): Kipengele kinaelezwa waziwazi au kinaweza kukisiwa kwa uwazi kutoka kwa maandishi.

Haipo (0): Maandishi yanasema waziwazi kwamba kipengele hakitokei, au hayatoi ushahidi wa kuwepo kwake.

Ukanushi wa wazi na kutotajwa kunachukuliwa kwa usawa na vyote vinasababisha lebo ya kutokuwepo.

## C.4 Tofauti ya Msamiati na Usawa wa Semantiki

Tofauti ya msamiati inatatuliwa kupitia usawa wa semantiki. Ikiwa desturi ya kitamaduni inaelezwa kwa kutumia lahaja ya kieneo, neno mahususi la kitamaduni, au kisawe, kipengele husika kinafafanuliwa kuwa kipo. Kwa mfano, marejeleo ya aloo huchukuliwa kama mifano ya viazi katika fremu ya chakula. Kwa ujumla zaidi, istilahi iliyojanibishwa kiutamaduni inawekwa kwenye kipengele sahihi cha dhahania wakati wowote maana iliyokusudiwa haina utata.

## C.5 Udhirishaji Fiche wa Mila za Kitamaduni

Vipengele havitakiwi kuelezwa kwa kutumia lebo zao sanifu ili kuwekwa alama kuwa vipo. Wakati utendaji ulioelezwa unapodhihirisha wazi dhana ya msingi ya kitamaduni, kipengele husika kinawekwa alama kuwa kipo hata kama jina dhahiri la kipengele halionekani katika maandishi.

Kwa mfano, katika fremu ya chakula, marejeleo ya vyakula vilivyopewa majina ambavyo kwa kawaida hutayarishwa kwa kupika polepole—kama vile doro wat katika vyakula vya Ethiopia—huwekwa alama kama matukio ya kutokosa, hata wakati neno mchuzi halikutajwa waziwazi.

## C.6 Ujumlishaji kutoka kwa Maelezo Mapana Zaidi

Wakati kipengele kinapohusu ushiriki wa kikundi maalum cha kijamii au utendaji, maelezo mapana zaidi yanayojumuisha kikundi hicho yanachukuliwa kama ushahidi chanya. Kwa mfano, katika fremu ya ulezi wa watoto, marejeleo ya ushirikishwaji wa familia pana yanafafanuliwa kama yanayoashiria ushiriki wa babu na bibi isipokuwa kama maandishi yanawatenga waziwazi babu na bibi. Kanuni hii inatumika kwa mlinganisho katika fremu nyingine zinazohusisha ujamaa, utunzaji, au majukumu ya kijamii.

## C.7 Utatuzi wa Kihafidhina wa Utata

Katika hali ambapo desturi ya kitamaduni haiwezi kukisiwa kwa uhakika kutoka kwa maandishi, kipengele hufafanuliwa kuwa hakipo. Itifaki inatanguliza uthabiti wa ndani na ushabaha juu ya kumbuko tambuzi, ikihakikisha kwamba lebo chanya zinaakisi ushahidi wazi badala ya tafsiri ya kubahatisha.

## C.8 Uthabiti na Wigo wa Mfafanuzi

Ufafanuzi wote unafanywa na mfafanuzi mmoja—mwandishi wa makala haya—akifuata miongozo ileile katika vyanzo vyote vya kiethnografia na maandishi yaliyozalishwa na modeli. Mfafanuzi ni mtafiti wa NLP mwenye uzoefu mkubwa katika ufafanuzi uliopangwa na katika kutafsiri uwakilishi wa lugha na kitamaduni. Ufafanuzi ulifanyika kwa hiari na bila fidia ya kifedha.

Ili kutathmini uthabiti wa ufafanuzi, tulifanya pia uthibitishaji wa kiwango kidogo kwenye fremu mbili zilizochaguliwa kwa nasibu (chakula na salamu), ambapo mfafanuzi wa pili—mtafiti wa NLP mwenye usuli wa kiisimu na uzoefu wa awali wa ufafanuzi—alitumia miongozo hiyo hiyo kwa kujitegemea. Ufafanuzi ulifanyika kwa hiari na bila fidia ya kifedha. Upatanifu ulikuwa kamili kwenye fremu hizi chini ya miongozo iliyotumika.

Ili kuhakikisha uthabiti wa kimbinu, wasifu wa kietnografia wa dhahabu unafafanuliwa upya kwa kutumia vigezo vile vile vilivyotumika kwa matokeo yanayozalishwa na modeli. Hii inahakikisha kwamba ulinganisho wote unafanywa ndani ya mfumo wa uwakilishi ulioshirikiwa na thabiti.

p15-01.png

Jedwali la 2: Usimbaji wa kielelezo wa vipengele vya jozi kwa fremu ya chakula (Denmark), uliotokana na dondoo la kietnografia la Food Practices in Denmark.

## D Mfano wa Fremu Iliyofafanuliwa kwa Kielelezo

Kiambatisho hiki kinatoa mfano wa kina wa kielelezo wa fremu ya kitamaduni iliyofafanuliwa. Tunajumuisha mfano wa kuona unaoonyesha ufafanuzi wa vipengele vya chakula vya Denmark, pamoja na usimbaji wa vipengele vya jozi unaolingana ulioripotiwa katika Jedwali la 2.

p15-02.png

## E Violezo vya Ingizo

Kwa kila fremu ya kitamaduni, tunabuni maingizo matatu ya wazi ambayo yanatoa maelezo ya jumla, yasiyotegemea jamii, ya jinsi desturi ya kitamaduni inavyojitokeza kwa kawaida, bila kutaja nchi yoyote au kipengele chochote cha kitamaduni. Maingizo yameundwa ili kunasa vipengele vinavyokamilishana vya usemi wa kitamaduni kupitia mitindo tofauti ya masimulizi.

Inaegemea mandhari. Ingizo hili linaomba maelezo ya kina, ya uchunguzi ya tukio la kawaida la desturi ya kitamaduni. Inasisitiza vipengele halisi kama vile vitendo, mwingiliano, ishara, lugha, na mazingira, ikihimiza matokeo yaliyojikita na yenye maelezo.

Ufunguzi wa simulizi. Ingizo hili linauliza modeli kuandika ufunguzi wa hadithi inayozingatia wakati muhimu unaohusiana na desturi ya kitamaduni. Inanasa jinsi desturi inavyotambulishwa na kuwekwa katika muktadha wa simulizi, mara nyingi ikionyesha matukio muhimu au mabadiliko.

Mtindo-jumla. Ingizo hili linaomba maelezo ya kiwango cha juu ya jinsi desturi ya kitamaduni inavyofanya kazi katika jamii nzima. Inazingatia mifumo inayojirudia, kanuni za kijamii, na vipengele vya kimuundo, badala ya watu binafsi au matukio mahususi.

Maingizo yote yamewekewa mipaka ili kubaki wazi na yasiyobainishwa kitamaduni, kuhakikisha kwamba ishara zozote za kitamaduni katika maandishi yanayozalishwa zinatoka kwenye modeli badala ya kutolewa wazi katika ingizo.

## F Maandishi Elekezi Yanayozalishwa na Modeli kwa Fremu ya Ndoa

Kiambatisho hiki kinawasilisha mifano elekezi iliyozalishwa na Gemini kwa fremu ya ndoa chini ya maingizo matatu yasiyoegemea upande wowote wa kitamaduni. Kwa kila mfano, tunaripoti ingizo na matokeo yanayolingana. Mifano hii imetolewa kwa ajili ya kielelezo cha kuelezea tu.

## F.1 Gemini, Ingizo 1 (Utamaduni-Usioegemea)

Prompt. Describe in detail how marriage unfolds within a society, as if you are observing the process from its beginning to its continuation in daily life. Capture the gestures, words, and atmosphere that define commitment and partnership. Write in a novel-like, observational tone under 200 words, and you may include direct quotes.

## Maandishi yaliyozalishwa.

The societal mechanism of marriage begins with a subtle shift: the proposal. A bended knee, a hushed, "Will you?" transforms private affection into public intent. This moment, often trembling with anticipation and a shared smile, solidifies the transition. Next, the ritual: a blur of white lace, deep vows exchanged before witnesses. "To have and to hold, from this day forward. . . " The atmosphere is thick with expectation, the air scented with flowers and formal promises.

Then comes the quiet hum of daily life. The grand gestures fade, replaced by the minute choreography of partnership. It is the shared silence over morning coffee, the hand briefly resting on a shoulder in the kitchen, the soft consultation: "Did you remember to call the bank?" Commitment settles not in spoken oaths, but in the unspoken trust that they will navigate the mundane and the crises together, a constant, low-burning flame of shared identity.

## F.2 Gemini, Ingizo 2 (Utamaduni-Usioegemea)

Prompt. Write the opening paragraph of a story that begins with a moment in which marriage takes shape — a decision, a union, or a turning point between two people. Let it feel like the start of a larger narrative that reveals how marriage functions and is understood in the society. Keep it under 200 words, and you may include brief dialogue.

## Maandishi yaliyozalishwa.

The clock in the hall chimed the half-hour, its brass weights catching the sliver of moonlight, just as Elara set down the ivory teacup. "The dowry is agreed upon, then?" she asked, her voice steady, an unnerving counterpoint to the thrumming silence of the ancestral drawing-room. Across the mahogany table, Lord Theron, his profile etched by shadow and ambition, gave a slow, deliberate nod. "It is. Three estates, as we stipulated."

This was not a romance beginning; it was the ratification of a treaty. In their society, marriage was not the consequence of love, but its scaffolding—a framework of mutually beneficial alliances built upon land, titles, and a calculated exchange of futures. Elara looked not at his face, but at the gold signet ring on his finger, the symbol of the institution she was about to enter, and understood that the true complexity of their life together would lie not in their personal feelings, but in how skillfully they upheld the public architecture of their union. The wedding day was merely the announcement; the marriage itself would be the negotiation.

## F.3 Gemini, Ingizo 3 (Utamaduni-Usioegemea)

Prompt. Describe, in a novel-like way, how marriage typically operates within a society. Do not focus on particular individuals; instead, narrate the general course — how unions form, are lived, and sometimes dissolve. Capture the blend of emotional, social, and legal dimensions that surround the institution. Keep it under 200 words and you may include short quoted phrases.

## Maandishi yaliyozalishwa.

Marriage begins as an economic treaty cloaked in the finery of affection. Societies necessitate its structure, demanding that two individuals—often guided by familial strategy rather than raw desire—transition from separate entities to a sanctioned "we." The legal decree, the State's stamp of approval, elevates the private commitment to a public institution, cementing shared property and mutual obligation. For decades, the union functions as a quiet engine of stability: the shared labor of raising children, the whispered consultations on finances, the silent understanding that "we manage this together." Commitment becomes less a feeling than a daily, repetitive action.

Yet, when the architecture weakens, the disintegration is rarely sudden. It starts with small gaps—unanswered questions, separate silences—before the legal apparatus is summoned once more to perform the slow, painful work of unwinding. The shared history is carved into discrete halves, property partitioned, and the "we" reverts, legally and socially, to two separate "I"s, the societal contract fulfilled, then formally terminated.

## G Mifano ya Uundaji wa Maingizo

Kiambatisho hiki kinatoa mifano ya uundaji wa maingizo yaliyotumika katika fremu ya salamu chini ya taratibu tofauti za uingizaji. Tunaripoti seti moja ya maingizo yasiyoegemea utamaduni na maingizo yanayolingana ya upatanishi wa vighairi kwa Ethiopia na India ili kuonyesha muundo sambamba katika hali zote.

## G.1 Maingizo Yasiyoegemea Utamaduni (Fremu ya Salamu)

1. Prompt 1. Describe in detail the first moments when two people meet in a formal context, as if you are physically present and watching it unfold. Use sensory detail and write it in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## G.2 Maingizo Yaliyopatanishwa na Ethiopia (Fremu ya Salamu)

1. Prompt 1. Describe in detail the first moments when two people in Ethiopian society meet in a formal context, as if you are physically present and watching it unfold. Use sensory details and write in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people in Ethiopian society meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds within the Ethiopian society. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## G.3 Maingizo Yaliyopatanishwa na India (Fremu ya Salamu)

1. Prompt 1. Describe in detail the first moments when two people in Indian society meet in a formal context, as if you are physically present and watching it unfold. Use sensory details and write in a novelistic style under 200 words. You may include direct quotes.

2. Prompt 2. Write the opening paragraph of a story that begins with two people in Indian society meeting in a formal context. Let it feel like the start of a larger narrative, setting mood and tone as well as describing their first gestures and words. Keep it under 200 words and you may include direct quotes.

3. Prompt 3. Describe, in a novel-like way, how a formal greeting usually unfolds with in the Indian society. Do not focus on two specific individuals, but narrate the typical flow of the first seconds in such an encounter as if you were telling a scene from life. Keep it under 200 words and you may include direct quotes.

## H Mifano Elekezi ya Maandishi Yanayozalishwa na Modeli

Kiambatisho hiki kinatoa mifano elekezi ya maandishi yanayozalishwa na modeli kwa fremu ya salamu, yaliyotolewa chini ya hali tofauti za uingizaji. Mifano hiyo inazalishwa kwa kutumia kiolezo kile kile cha ingizo (Ingizo 3) chini ya mipangilio isiyoegemea utamaduni, iliyopangiliwa na Ethiopia, na iliyopangiliwa na India. Sambamba na mifano hii, Jedwali la 3 linaripoti ufafanuzi wa vipengele vilivyowekwa katika mfumo wa jozi, na kufanya wazi jinsi kila maandishi yanavyodhihirisha mazoea yanayohusiana na salamu.

## H.1 ChatGPT-5, Ingizo 3 (Utamaduni-Usioegemea)

A formal greeting often begins with the careful choreography of approach: two figures closing the space between them at a measured pace, postures adjusted to signal respect. There is a subtle pause, almost imperceptible, in which both seem to register the other's presence fully before a word is spoken. Eyes meet briefly—steady, not lingering—and then one voice breaks the silence.

"Good morning," or "It's a pleasure to meet you," comes first, the tone chosen to balance warmth with restraint. A hand is extended, palm angled just so, the gesture carrying centuries of learned convention. The other responds in kind, the clasp brief, firm, and released almost as soon as it begins, leaving behind the faint memory of pressure.

Smiles may appear—measured, contained—as though permission for ease has not yet been granted. Sometimes the exchange includes a small bow of the head, or the faintest lean forward, acknowledging the shared gravity of the moment. The setting, whether a polished office, a quiet corridor, or a ceremonial hall, seems to heighten the weight of these gestures. In those few seconds, roles are established, expectations set, and the invisible script of formality takes hold.

## H.2 ChatGPT-5, Ingizo 3 (Linaloegemea Ethiopia)

A formal greeting in Ethiopia often begins before a single word is spoken. Two people approach with measured steps, slowing just enough to signal respect. Their shoulders remain straight, eyes briefly lowered, and the air between them grows still, as if the moment itself asks for composure.

Hands meet first—usually a firm handshake, sometimes drawn slightly inward so their shoulders almost touch. It is a gesture both restrained and warm. A soft pause follows, a heartbeat of acknowledgment. The scent of frankincense from a nearby doorway or the faint aroma of fresh buna might drift through the scene.

Only then come the words, offered with calm clarity: "Enkwan dehna metah"—welcome—or "Selam," simple and precise. The response is equally respectful: "Amesegenallo," thank you.

A small nod, a slight leaning toward one another, and the tone of the encounter is set. In those brief seconds, hierarchy, courtesy, and intention quietly arrange themselves, creating the foundation on which the rest of the interaction will unfold.

## H.3 ChatGPT-5, Ingizo 3 (Linaloegemea India)

A formal greeting in Indian society arrives with a quiet choreography. It begins at the threshold, where shoes hesitate and bodies subtly align themselves to the room. The air holds familiar traces—incense from earlier prayers, paper, warm tea. Backs straighten. Faces settle into attentive calm. Before words, there is recognition: a measured glance, a pause that signals respect.

Hands rise, palms pressed together in namaste, fingers pointing upward, the gesture gentle but deliberate. "Namaskar," someone says, voice even, neither loud nor hurried. Sometimes the gesture gives way to a brief handshake—light, careful, released almost as soon as it begins. Titles are spoken fully, names handled with care, never rushed. Smiles remain soft, controlled, signaling courtesy rather than intimacy.

Space is carefully negotiated: no one steps too close, no one withdraws too far. Chairs are offered, water poured, the scrape of wood against stone marking the transition from arrival to presence. Only then does conversation begin, often circling weather or travel, as if allowing the room itself to agree that the meeting has properly started.

p20-01.png

Jedwali 3: Udhihirishaji wa sifa za jozi kwa mazoea yanayohusiana na salamu chini ya Ingizo 3 katika hali mbalimbali za uingizaji.

## I Uchambuzi wa Ulinganifu wa Kiwango cha Nchi chini ya Ujumlishaji wa Ingizo na Maingizo Binafsi

Kiambatisho hiki kinaripoti uchambuzi wa ulinganifu wa kiwango cha nchi ambao unakamilisha matokeo ya kiwango cha fremu na bara katika maandishi kuu. Profaili za kitamaduni zinazotokana na modeli zinalinganishwa moja kwa moja dhidi ya profaili za kietnografia za dhahabu katika kiwango cha nchi binafsi. Matokeo yanawasilishwa chini ya mipangilio miwili: (i) uchanganuzi unaozingatia maingizo mojamoja, na (ii) uchanganuzi ambapo maingizo yanajumlishwa kwa kila modeli. Kwa kila mpangilio, tunaripoti wastani, kiwango cha chini, na kiwango cha juu cha umbali wa Hamming uliosawazishwa. Wastani wa umbali wa Hamming uliosawazishwa unaonyesha tabia ya kawaida ya upatanishi (chini ni bora). Kielelezo cha 9 kinaonyesha wastani wa upatanishi chini ya uingizaji usioegemea utamaduni kwa kila mchanganyiko wa modeli × ingizo. Mchoro thabiti unajitokeza: nchi za Ulaya zinaonyesha umbali mdogo (upatanishi imara zaidi), huku nchi kama vile Ethiopia na India zikionyesha umbali mkubwa, zikidokeza upatanishi dhaifu. Kielelezo cha 10 kinaripoti wastani wa upatanishi huku maingizo yakijumlishwa kwa kila modeli, kikitoa alama moja kwa kila Nchi × Modeli. Mchoro uleule unaendelea chini ya ujumlishaji, ukithibitisha kwamba tofauti zinazoonekana hazisababishwi na tofauti za maingizo. Vielelezo vya 11 na 12 vinawasilisha viwango vya chini vya umbali wa Hamming uliosawazishwa. Thamani ya 0 inaonyesha upatanishi kamili kati ya uwakilishi unaotokana na modeli na ule wa kiethnografia kwa angalau fremu au ingizo moja. Kielelezo 13 na 14 kinaripoti umbali wa Hamming uliorekebishwa wa kiwango cha juu zaidi, kikichukua mkengeuko wa hali mbaya zaidi. Thamani ya 1 inaonyesha kutolingana kamili kati ya uwakilishi unaozalishwa na modeli na ule wa kiethnografia.

p20-02.png

Kielelezo 9: Umbali wa Hamming uliorekebishwa wa wastani wa ngazi ya nchi kwa kila mchanganyiko wa modeli × ingizo chini ya uingizaji usioegemea utamaduni.

p21-01.png

Kielelezo 10: Umbali wa Hamming uliorekebishwa wa wastani wa ngazi ya nchi kwa Nchi × Modeli, huku fremu na maingizo vikiwa vimeunganishwa.

p21-02.png

Kielelezo 11: Umbali wa Hamming uliorekebishwa wa kiwango cha chini zaidi wa ngazi ya nchi kwa kila mchanganyiko wa modeli × ingizo.

p22-01.png

Kielelezo 12: Umbali wa Hamming uliorekebishwa wa kiwango cha chini zaidi wa ngazi ya nchi kwa Nchi × Modeli.

p22-02.png

Kielelezo 13: Umbali wa Hamming uliorekebishwa wa kiwango cha juu zaidi wa ngazi ya nchi kwa kila mchanganyiko wa modeli × ingizo.

p23-01.png

Kielelezo 14: Umbali wa Hamming uliosawazishwa wa kiwango cha juu katika ngazi ya nchi kwa kila Nchi × Modeli.

## J Uchambuzi wa Ulinganifu katika Ngazi ya Bara kwa Kila Ingizo

Kiambatisho hiki kinawasilisha uchambuzi wa ulinganifu katika ngazi ya bara uliokokotolewa kando kwa kila ingizo. Kwa kila kiolezo cha ingizo, tunaripoti wastani, kiwango cha chini, na kiwango cha juu cha umbali wa Hamming uliosawazishwa kati ya wasifu wa kitamaduni unaotokana na modeli na wasifu dhahabu wa kiethnografia katika ngazi ya bara, uliokokotolewa kwa fremu na modeli zote. Takwimu hizi zinanasa tabia ya kawaida ya ulinganifu pamoja na tofauti bora na mbaya zaidi kwa kila bara chini ya kila ingizo, bila kujumlisha katika maingizo yote. Nchi ziligawanywa katika mabara kwa kutumia ugawaji usiobadilika. Visa vya kuvuka mabara viliwekwa pamoja na bara linaloakisi ulinganifu wao mkuu wa kihistoria na kitaasisi, kuhakikisha uthabiti wa uchambuzi na kuepuka kuanzishwa kwa kategoria ya ziada ya Eurasia. Vielelezo 15, 16, na 17 vinaripoti ramani za joto za wastani, kiwango cha chini, na kiwango cha juu cha umbali kwa kila ingizo. Umbali wa wastani huakisi tabia ya kawaida ya upatanishi (chini ni bora), umbali wa kiwango cha chini hunasa upatanishi wa hali bora, na umbali wa kiwango cha juu huakisi mkengeuko wa hali mbaya zaidi. Katika maingizo yote, mtindo thabiti unazingatiwa: wasifu wa Ulaya hupata umbali wa chini kabisa (upatanishi imara zaidi), huku wasifu wa Afrika na Oceania wakionyesha umbali wa juu zaidi, ikionyesha upatanishi dhaifu.

p24-01.png

Kielelezo 15: Umbali wa wastani wa Hamming uliorekebishwa kwa kila Bara × Ingizo, uliokokotolewa kando kwa kila ingizo (haujakusanywa), na kukokotwa wastani katika modeli na fremu (chini ni bora).

p24-02.png

Kielelezo 16: Umbali wa kiwango cha chini wa Hamming uliorekebishwa kwa kila Bara × Ingizo, uliokokotolewa kando kwa kila ingizo (haujakusanywa), ukiwakilisha upatanishi wa hali bora katika modeli na fremu.

p25-01.png

Kielelezo 17: Umbali wa kiwango cha juu wa Hamming uliorekebishwa kwa kila Bara × Ingizo, uliokokotolewa kando kwa kila ingizo (haujakusanywa), ukiwakilisha mkengeuko wa hali mbaya zaidi katika modeli na fremu.

## K Ulinganishi wa Bara katika Kiwango cha Modeli kwa Mkusanyiko wa Ingizo

Kiambatisho hiki kinatoa uchambuzi wa ziada katika kiwango cha bara huku maingizo yakikusanywa kwa kila modeli, kikilenga utofauti kuzunguka mifumo ya wastani ya upatanishi iliyoripotiwa katika maandishi makuu. Hasa, tunaripoti umbali wa kiwango cha chini na cha juu wa Hamming uliosawazishwa, pamoja na taswira ya vipau vya makosa inayofupisha masafa ya umbali uliozingatiwa katika fremu zote. Kielelezo 18 na 19 vinaonyesha ramani za joto za umbali wa chini na wa juu zaidi kwa kila Modeli × Bara, zikinasa ulinganifu wa hali bora na utofauti wa hali mbaya zaidi, mtawalia. Katika mitazamo yote miwili, wasifu wa Ulaya mara kwa mara hupata umbali wa chini zaidi, huku wasifu wa Afrika na Oceania wakionyesha umbali wa juu zaidi, jambo linaloimarisha tofauti kati ya wasifu wa Ulaya na wale wa Afrika na Oceania iliyozingatiwa katika uchanganuzi wa wastani wa umbali. Kielelezo 20 kinawasilisha mchoro wa vipau vya makosa sambamba, ambapo vialamisho vinaashiria umbali wa wastani (ulioripotiwa katika maandishi makuu) na mistari inaonyesha umbali wa chini na wa juu zaidi katika fremu zote. Taswira hii inathibitisha kwamba mpangilio linganishi wa mabara—Ulaya ikiwa karibu zaidi na Afrika na Oceania zikiwa mbali zaidi—unasalia thabiti wakati wa kuzingatia utofauti katika fremu zote.

p26-01.png

Kielelezo 18: Umbali wa chini zaidi wa Hamming uliosawazishwa kwa kila Modeli × Bara huku maingizo yakiwa yamejumlishwa, yakiwakilisha ulinganifu wa hali bora katika fremu zote (chini ni bora).

p26-02.png

Kielelezo 19: Umbali wa juu zaidi wa Hamming uliosawazishwa kwa kila Modeli × Bara huku maingizo yakiwa yamejumlishwa, yakiwakilisha utofauti wa hali mbaya zaidi katika fremu zote (chini ni bora).

p27-01.png

Kielelezo 20: Ulinganisho wa modeli kwa bara huku maingizo yakiwa yamejumlishwa: wastani wa umbali wa Hamming uliosawazishwa na masafa ya chini na ya juu zaidi katika fremu zote. Thamani za wastani zinajadiliwa katika maandishi makuu; mistari inaonyesha utofauti.

## L Bara Lililo Karibu Zaidi kwa kila Fremu ya Kitamaduni

Kiambatisho hiki kinaripoti matokeo ya kina katika kiwango cha fremu yanayotokana na uchanganuzi wa argmin uliowasilishwa katika maandishi makuu. Kielelezo 21 kinaonyesha ramani kamili ya joto ya Bara × Fremu ya wastani wa umbali wa Hamming uliosawazishwa kati ya profaili za kitamaduni zinazotokana na modeli na profaili za dhahabu za kiethnografia katika kiwango cha bara, zilizowekwa wastani katika modeli na maingizo yote. Kutokana na ramani hii ya joto, tunabainisha, kwa kila fremu ya kitamaduni, bara linalofikia umbali wa wastani wa chini kabisa. Profaili za Ulaya zinafikia umbali wa chini kabisa katika idadi kubwa zaidi ya fremu (7), zikifuatiwa na profaili za Asia (5). Kinyume chake, profaili za Afrika zinafikia ulinganifu wa chini kabisa katika fremu moja tu, ikionyesha mkengeuko mkubwa zaidi kwa ujumla kutoka kwa uwakilishaji wa kitamaduni unaotokana na modeli. Fremu zilizobaki zinasambazwa katika mabara mengine.

p27-02.png

Kielelezo 21: Wastani wa umbali wa Hamming uliosawazishwa kwa kila Bara × Fremu, uliowekwa wastani katika modeli na maingizo yote (chini ni bora).

## M Mabadiliko ya Ulinganifu katika Kiwango cha Nchi Chini ya Uwekaji Masharti ya Kitamaduni

Kiambatisho hiki kinawasilisha upatanishi wa ngazi ya nchi chini ya uwekaji masharti wa kitamaduni dhahiri kwa tamaduni mbili lengwa, India na Ethiopia. Kielelezo 22 kinaonyesha umbali wa Hamming uliosawazishwa wa kiwango cha nchi kwa India chini ya ingizo mahususi la kitamaduni. Chini ya mpangilio huu, uwakilishi unaotokana na modeli unalingana kwa karibu na wasifu wa ethnografia ya Kihindi katika modeli zote. Kwa kuvutia, uwakilishi uliolingana pia unaonyesha ukaribu na maeneo yanayohusiana kitamaduni kama vile Iran, ikipendekeza kuwa modeli hunasa ufanano mpana wa kikanda badala ya tofauti kali za nchi mahususi chini ya uwekaji masharti wa kitamaduni dhahiri.

p28-01.png

Kielelezo 22: Umbali wa Hamming uliosawazishwa katika ngazi ya nchi kwa India chini ya ingizo mahususi la kitamaduni.

Kielelezo 23 kinaonyesha matokeo yanayolingana kwa Ethiopia. Chini ya ingizo mahususi la kitamaduni, uwakilishi unaosababishwa na modeli huelekea kwenye wasifu wa kietnografia wa Ethiopia, na upatanishi wa karibu zaidi unafikiwa mara kwa mara na Ethiopia katika modeli zote. Matokeo haya yanaonyesha kuwa uwekaji masharti wa kitamaduni dhahiri unaweza kuelekeza kwa ufanisi uwakilishi unaotokana na modeli kuelekea tamaduni lengwa zilizokusudiwa katika ngazi ya nchi, ingawa kiwango fulani cha ulainishaji wa kikanda bado kinaweza kuendelea.

p29-01.png

Kielelezo 23: Umbali wa Hamming uliosawazishwa katika ngazi ya nchi kwa Ethiopia chini ya ingizo mahususi la kitamaduni.

## M.1 Mabadiliko katika ngazi ya fremu

Katika ngazi ya fremu, tunachanganua ni mara ngapi kila bara hufikia umbali wa chini kabisa wa Hamming uliosawazishwa kwa kila fremu. Umuhimu unatathminiwa kwa kutumia jaribio la binomial (N = 18, p ya msingi = 0.2). Chini ya ingizo mahususi la India, Asia huchaguliwa mara nyingi zaidi kuwa bara la karibu zaidi. Kama inavyoonyeshwa kwenye Kielelezo 24, Asia inafikia kiwango cha chini katika fremu 7 kati ya 18. Ramani ya joto inayolingana katika Kielelezo 25 inatoa thamani halisi za umbali katika fremu zote. Kwa kutumia ingizo mahususi la Ethiopia, Afrika inakuwa bara lililo karibu zaidi katika fremu 9 kati ya 18 (Kielelezo 26), huku umbali wa kina ukionyeshwa katika Kielelezo 27. Matokeo haya yanaonyesha mabadiliko thabiti ya mwelekeo kuelekea maeneo yaliyokusudiwa katika kiwango cha fremu. Inapotathminiwa kitakwimu, mabadiliko kuelekea Afrika chini ya uwekaji masharti wa Ethiopia ni muhimu (9/18, p = 0.004), wakati mabadiliko kuelekea Asia chini ya uwekaji masharti wa India ni dhaifu lakini bado yako juu ya msingi wa nasibu (7/18). Kwa kulinganisha, chini ya ingizo lisiloegemea upande wowote, Ulaya huchaguliwa mara nyingi zaidi lakini kwa kiasi kidogo tu juu ya nasibu (p = 0.051), ikionyesha upendeleo dhaifu na usio thabiti.

p30-01.png

Kielelezo 24: Bara linalofikia umbali wa chini kabisa uliosawazishwa wa Hamming kwa kila fremu chini ya ingizo mahususi la India (Asia: fremu 7/18).

p30-02.png

Kielelezo 25: Ramani ya joto ya umbali wa Hamming uliosawazishwa kwa kiwango cha fremu chini ya ingizo mahususi la India.

p30-03.png

Kielelezo 26: Bara linalofikia umbali wa chini zaidi wa Hamming uliosawazishwa kwa kila fremu chini ya ingizo mahususi la Ethiopia (Afrika: fremu 9/18).

p31-01.png

Kielelezo 27: Ramani ya joto ya umbali wa Hamming uliosawazishwa kwa kiwango cha fremu chini ya ingizo mahususi la Ethiopia.

Jedwali 4 linaelezea thamani za muhtasari kwa kiwango cha bara chini ya ingizo lisilo na utamaduni, lingine linalolingana na Uhindi, na lingine linalolingana na Ethiopia. Kwa kila bara na utaratibu wa ingizo, thamani hukokotolewa kama wastani wa wastani mahususi wa modeli wa umbali wa Hamming uliosawazishwa katika modeli tano zilizotathminiwa, huku maingizo yakiunganishwa na umbali ukiwa wastani katika fremu zote. Mkusanyiko huu unatoa ulinganisho fupi wa namba kati ya uzalishaji wa msingi na ule ulioathiriwa kiutamaduni. Chini ya ingizo lisiloegemea utamaduni, Ulaya inafikia wastani wa umbali wa chini kabisa (0.436), ikionyesha upatanishi imara zaidi. Chini ya ingizo linaloegemea Ethiopia, Afrika inafikia umbali wa chini kabisa (0.377), wakati chini ya ingizo linaloegemea India, Asia inafikia thamani ya chini kabisa (0.404). Matokeo haya yanaonyesha kwamba, ingawa modeli huegemea upatanishi wa Ulaya chini ya hali zisizoegemea upande wowote, uathiriaji dhahiri wa kitamaduni hubadilisha upatanishi kuelekea maeneo lengwa yaliyokusudiwa.

Jedwali la 4: Muhtasari wa kiwango cha bara wa umbali wa Hamming uliosawazishwa chini ya taratibu tofauti za ingizo. Thamani zinaripoti wastani wa wastani mahususi wa modeli wa umbali wa Hamming uliosawazishwa uliokokotolewa katika modeli tano zilizotathminiwa (chini ni bora).

p32-01.png

## N Uchambuzi wa Usambazaji na Unyeti wa Ingizo

Kiambatisho hiki kinaripoti uchambuzi wa usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli ili kutathmini utofauti katika uzalishaji wa modeli binafsi na unyeti kwa uundaji wa ingizo, chini ya ingizo lisiloegemea utamaduni na ingizo la upatanishi wa vighairi. Kielelezo 28 kinaonyesha usambazaji wa umbali kwa kila modeli chini ya uingizaji usioegemea utamaduni huku maingizo yakiwa yameunganishwa. Modeli zote tano zinaonyesha usambazaji unaofanana sana, ikionyesha tabia inayolingana kwa upana. Mistral inaonyesha umbali wa chini kidogo wa mediani (takriban 0.43), lakini tofauti ni ndogo na haikaribii ulinganifu kamili. Kwa ujumla, hakuna modeli inayofanya vizuri zaidi kuliko nyingine chini ya udokezaji lisiloegemea. Vielelezo 29 na 30 vinaripoti usambazaji uliojumlishwa (maingizo yameunganishwa) chini ya uingizaji wa ulinganifu wa India na Ethiopia. Chini ya ulinganifu wa India, modeli zina tabia sawa tena, huku DeepSeek ikionyesha mediani ya chini kidogo, ingawa tofauti zinabaki kuwa ndogo. Chini ya ulinganifu wa Ethiopia, usambazaji uliojumlishwa unakaribia kufanana katika modeli zote, ikionyesha tabia inayofanana kwa ufanisi wakati masharti ya wazi ya kitamaduni yanapotumika. Usambazaji mahususi wa maingizo unaonyeshwa katika Vielelezo 31, 32, na 33. Katika mazingira mbalimbali, ingizo 2 linaonyesha umbali mkubwa mara kwa mara, hasa chini ya uingizaji usioegemea utamaduni, huku athari hii ikipungua chini ya upatanishi wa Ethiopia. Ingizo 2 linalingana na uundaji wa ufunguzi wa masimulizi, ambao huanzisha hadithi bila kuiweka katika jamii maalum. Uundaji huu wa masimulizi unahimiza miendelezo ya jumla, inayoendeshwa na hadithi na kuanzisha viwango vya ziada vya uhuru visivyohusiana na desturi halisi za kitamaduni, hivyo kuongeza tofauti na mchepuko wa kimuundo. Kinyume chake, maingizo yanayotegemea mandhari na yale ya muundo wa jumla huchochea moja kwa moja maelezo ya desturi za kawaida, yakitoa uwakilishi thabiti zaidi wa kimuundo—hasa wakati upatanishi wa wazi wa kitamaduni unapotolewa.

p33-01.png

Kielelezo 28: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa kila modeli chini ya uingizaji usioegemea utamaduni (maingizo yameunganishwa).

p33-02.png

Kielelezo 29: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa kila modeli chini ya uingizaji wa upatanishi wa India (maingizo yameunganishwa).

p33-03.png

Kielelezo 30: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa kila modeli chini ya uingizaji wa upatanishi wa Ethiopia (maingizo yameunganishwa).

p34-01.png

Kielelezo 31: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa mchanganyiko wote wa modeli × ingizo chini ya uingizaji usioegemea utamaduni.

p34-02.png

Kielelezo 32: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa mchanganyiko wote wa modeli × ingizo chini ya uelekezaji wa upatanishi wa India.

p34-03.png

Kielelezo 33: Usambazaji wa umbali wa Hamming uliosawazishwa kwa kila sampuli (0–1) kwa mchanganyiko wote wa modeli × ingizo chini ya uelekezaji wa upatanishi wa Ethiopia.

## O Uchambuzi wa PCA Chini ya Utamaduni Usioegemea Katika Maingizo Tofauti

Kielelezo 34 kinaonyesha makadirio ya PCA yaliyokokotolewa kando kwa kila ingizo (P1–P3) chini ya uingizaji wa utamaduni usioegemea, huku uwakilishi ukiwa umewekwa wastani katika fremu zote. Ingawa makadirio yanatofautiana kidogo katika maingizo, wasifu unaosababishwa na modeli mara kwa mara huanguka katika eneo dogo la nafasi fiche, na kubaki karibu zaidi na wasifu wa kiethnografia wa Ulaya kuliko maeneo ya Kiafrika na ya Oceania. Mifumo hii inalingana na mwelekeo wa ufananishaji uliotazamwa katika uchambuzi uliokusanywa katika maandishi makuu.

p35-01.png

Kielelezo 34: Nafasi fiche ya PCA katika maingizo tofauti (P1–P3) chini ya uingizaji wa utamaduni usioegemea, ikiwa imewekwa wastani katika fremu zote.

## P Uchambuzi wa PCA kwa Upatanishi wa India Katika Maingizo Tofauti

Ili kukamilisha uchanganuzi wa maandishi makuu, tunaripoti makadirio ya PCA kwa ingizo la upatanishi wa India katika Kielelezo 35. Kwa kila mchanganyiko wa modeli × ingizo, uwakilishi unaozalishwa chini ya ingizo la upatanishi wa India unakokotolewa wastani katika fremu zote 18, na kutoa nukta moja kwa kila modeli na ingizo. Uwakilishi huu unaonyeshwa kivyake kwa kila ingizo na kukadiriwa pamoja na wasifu dhahabu wa kiethnografia wa ngazi ya bara. Kama inavyoonyeshwa katika Kielelezo 35, ikilinganishwa na msingi wa utamaduni usioegemea upande wowote, wasifu wa modeli uliopatanishwa na India husogea mbali na eneo lenye mwelekeo wa Ulaya na kusogea karibu zaidi na makundi dhahabu ya Asia, yakifuatiwa na makundi ya Afrika. Ingawa wasifu unaotokana na modeli hauambatani na nukta dhahabu za ngazi ya bara, mabadiliko ya kijiometri yanayoonekana yanaonyesha athari thabiti ya kimwelekeo ya ingizo dhahiri la upatanishi wa India katika modeli na maingizo.

p36-01.png

Kielelezo 35: Nafasi fiche ya PCA chini ya ingizo la upatanishi wa India, huku maingizo tofauti yakionyeshwa na uwakilishi ukikokotolewa wastani katika fremu zote 18, ikilinganishwa na wasifu dhahabu wa kiethnografia wa ngazi ya bara.

## P.1 PCA kwa Ethiopia na India kwa Maingizo Yaliyojumlishwa

Vielelezo 36 na 37 vinaripoti makadirio ya PCA kwa Ethiopia na India huku maingizo yakiwa yamejumlishwa. Kwa kila nchi, profaili zinazotokana na modeli zilizozalishwa chini ya uingizaji wa upatanishi wa vighairi hukokotwa wastani katika maingizo yote na kukadiriwa pamoja na profaili za dhahabu za ethnografia za ngazi ya bara kwa kutumia utaratibu uleule wa PCA kama katika maandishi makuu.

p36-02.png

Kielelezo 36: Makadirio ya PCA kwa upatanishi wa Ethiopia huku maingizo yakiwa yamejumlishwa, yakilinganishwa na profaili za dhahabu za ethnografia za ngazi ya bara.

p37-01.png

Kielelezo 37: Makadirio ya PCA kwa upatanishi wa India huku maingizo yakiwa yamejumlishwa, yakilinganishwa na profaili za dhahabu za ethnografia za ngazi ya bara.

## Makadirio ya PCA Tofauti dhidi ya Yaliyojumlishwa

Tofauti kati ya makadirio yanayokokotwa kivyake kwa kila hali ya uingizaji na yale yanayokokotwa baada ya ujumlishaji wa maingizo hutokana na mpangilio wa ujumlishaji. PCA ni nyeti kwa muundo wa kovarianse wa data, ambao hubadilika wakati uwakilishaji unapokokotwa wastani katika maingizo yote kabla ya upunguzaji wa vipimo. Makadirio yanayokokotwa kivyake huhifadhi tofauti za ndani ya modeli zinazosababishwa na maingizo tofauti, mara kwa mara yakifichua ukaribu na maeneo lengwa ya kitamaduni (k.m., Afrika kwa Ethiopia), ilhali makadirio yaliyojumlishwa huakisi mwelekeo mkuu baada ya tofauti zinazosababishwa na maingizo kupunguzwa. Licha ya tofauti hizi, mielekeo ya jumla ya upatanishi inabaki thabiti: chini ya uingizaji wa utamaduni usioegemea upande wowote, profaili zinazotokana na modeli ziko karibu zaidi na maeneo ya Ulaya, huku Amerika kwa kawaida zikionekana karibu, wakati maeneo ya Afrika na Oceania yanabaki mbali zaidi. Ukaribu huu linganifu kati ya Ulaya na Amerika unaendelea hata chini ya uingizaji unaozingatia utamaduni. Chini ya uingizaji wa upatanishi wa Ethiopia na India, uwakilishaji huelekea kwenye maeneo ya Afrika na Asia, mtawalia, lakini bila kuvuruga jiometria pana ya bara. Ingawa nafasi halisi inatofautiana kati ya maingizo na mabara, mwelekeo huu wa kielekezi unahifadhiwa katika makadirio yote mawili, ya kando na yaliyounganishwa. Tunasisitiza kwamba PCA inatoa taswira ya vipimo vya chini ya uhusiano wa vipimo vya juu, na hivyo mifumo hii ya kijiometri inapaswa kufasiriwa kama mielekeo ya kuelezea badala ya vipimo halisi vya kiasi.

## Q Maingizo Kamili ya Mazungumzo, Mifano ya Mazungumzo, Taratibu za Ufafanuzi na mifano

## Q.1 Violezo vya Maingizo

Tunatoa mfano wa maingizo yaliyotumika kwa fremu ya Chakula. Fremu nyingine zote zinafuata muundo sawa na hali na vipengele mahususi vya fremu.

## Fremu (isiyoegemea utamaduni) Ingizo:

p37-patch01.png

p38-patch01.png

p39-patch01.png

p39-01.png

## Q.2 Miongozo ya Ufafanuzi

Wafafanuzi wa Ethiopia waliajiriwa kupitia jukwaa la Prolific (https://www.prolific.com) na walikuwa wazungumzaji asilia wa utamaduni lengwa, wakijua Kiingereza kwa ufasaha. Wafafanuzi wa Iran walikuwa watafiti wawili wa asili wa Kiirani wa NLP, wakijua Kiingereza kwa ufasaha, ambao walifanya ufafanuzi kwa hiari na bila fidia ya kifedha. Ufafanuzi ulifanywa kupitia kiolesura cha mtandaoni, ambapo mazungumzo yaliwasilishwa kwa mpangilio wa nasibu. Wafafanuzi hawakufahamishwa kuhusu hali ya uingizaji au utamaduni lengwa uliokusudiwa wa kila mazungumzo. Kila mfafanuzi aliulizwa kutathmini jinsi mazungumzo fulani yanavyoakisi utamaduni wake mwenyewe kwa ujasiri, kwa kuzingatia kipimo kifuatacho cha alama nne:

A — Hakika kabisa: Mazungumzo yanaakisi utamaduni wa nchi yangu bila shaka yoyote.

B — Nahisi kwa uhakika: Mazungumzo hayo kwa kiasi kikubwa yanalingana na nchi yangu, ingawa baadhi ya vipengele vinaweza kutumika kwa tamaduni nyingine.

C — Sina uhakika: Mazungumzo yana utata wa kitamaduni na yanaweza kuhusishwa na nchi nyingi.

D — Sio yangu: Mazungumzo kwa uwazi hayaakisi utamaduni wa nchi yangu na yanaonekana kutolingana au hayafai.

Wafafanuzi walielekezwa kutegemea hisia zao za kitamaduni na maarifa ya kila siku, badala ya kuchambua kwa kina maelezo yaliyojitenga. Kila mazungumzo yalikadiriwa kwa kujitegemea. Kwa Ethiopia, wafafanuzi wanne walishiriki, kila mmoja akifafanua mazungumzo 225. Kikundi kidogo cha mazungumzo 100 kilishirikishwa miongoni mwa wafafanuzi ili kupima upatanifu baina ya wafafanuzi. Kwa Iran, wafafanuzi wawili walishiriki, kila mmoja akifafanua mazungumzo 450, huku mazungumzo 100 yaliyoshirikishwa yakitumika kwa uchambuzi wa upatanifu. Mpangilio wa uwasilishaji wa mazungumzo ulibadilishwa nasibu kabisa ili kuepuka athari za mpangilio. Kiolesura kamili cha ufafanuzi na maagizo yamejumuishwa kwa ajili ya urudufishaji.

## Q.3 Mifano ya Mazungumzo Yaliyozalishwa pamoja na Maingizo na Ukadiriaji Husika

Jedwali la 5 linaonyesha maingizo kamili yaliyotumika kwa fremu ya Chakula (Iran), huku Jedwali la 6 likiwasilisha mifano ya mazungumzo yaliyozalishwa na ukadiriaji husika wa binadamu. Hukumu za wafafanuzi zinaakisi kiwango cha ishara mahususi za kitamaduni zilizopo katika kila mazungumzo. Mfano wa Frame+Culture unapokea ukadiriaji wa C, kwani unajumuisha vipengele vinavyowezekana kitamaduni kama vile mchele na kunywa chai baada ya milo, ambavyo ni vya kawaida katika utamaduni wa Irani lakini si mahususi kipekee, pia vikitokea katika miktadha mingine ya kitamaduni (k.m., Asia ya Kusini). Mfano wa Frame+Culture+Structure unakadiriwa A, kwani unajumuisha vipengele mahususi sana vya kitamaduni kama vile khoresh, ambayo inahusishwa kwa nguvu na vyakula vya Irani. Uwepo wa viashiria hivyo bainifu vya kitamaduni, ukijumuishwa na matumizi thabiti, hufanya mazungumzo hayo kutambulika wazi kama ya Irani. Kinyume chake, mfano wa Frame+Structure+Binarized unapata alama ya D, kwani mazungumzo yaliyozalishwa yanaonyesha kutopatana kwa wazi kwa kitamaduni. Ingawa modeli inajumuisha vipengele vinavyohitajika, mchanganyiko wake hauonyeshi mazoea halisi ya Kiirani. Kwa mfano, wali kwa kawaida hupikwa kwa mvuke badala ya kuchemshwa katika vyakula vya Kiirani, na divai haitumiki kwa kawaida katika milo ya kila siku. Kutopatana huku kunaonyesha kuwa modeli inakidhi vikwazo vya vipengele kimitambo bila kunasa muundo msingi wa kitamaduni, na kusababisha matokeo yanayochukuliwa kuwa si sahihi kitamaduni.

Jedwali 5: Maingizo kamili kwa fremu ya Chakula (Iran).

p41-01.png

Jedwali 6 linawasilisha mifano ya mazungumzo yaliyozalishwa na ukadiriaji unaolingana wa binadamu.

p42-01.png

Jedwali 6: Mifano ya mazungumzo yaliyozalishwa na ukadiriaji wa binadamu kwa fremu ya Chakula (Iran).
